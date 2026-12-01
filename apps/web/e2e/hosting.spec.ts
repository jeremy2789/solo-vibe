import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

test("unknown path: 404 page, kept out of search engines and the site search", async ({ page, request }) => {
	const res = await request.get("/no-such-page");
	expect(res.status()).toBe(404);
	await page.goto("/no-such-page");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
	await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1);
	await expect(page.locator("[data-pagefind-body]")).toHaveCount(0);
});

// astro preview can't serve the nearest 404 under /vi/ (Cloudflare does), so test the file itself.
test("Vietnamese 404 page", async ({ page }) => {
	await page.goto("/vi/404.html");
	await expect(page.locator("html")).toHaveAttribute("lang", "vi");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Không tìm thấy trang");
	await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1);
	const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
	expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
});

// The CSP <meta> (astro.config.mjs security.csp) must not block anything the site runs.
async function cspViolations(page: Page, path: string, act: () => Promise<void>) {
	await page.addInitScript(() => {
		const w = window as unknown as { csp: string[] };
		w.csp = [];
		document.addEventListener("securitypolicyviolation", (e) => w.csp.push(`${e.violatedDirective} ${e.blockedURI}`));
	});
	await page.goto(path);
	await act();
	return page.evaluate(() => (window as unknown as { csp: string[] }).csp);
}

test("CSP: the builder quiz island runs without violations", async ({ page }) => {
	// A result URL runs the engine (and Zod) in the browser.
	const v = await cspViolations(page, "/start/build?s=idea&audience=public&users=hundreds&login=roles&money=subscriptions&data=personal&region=us&phone=website&ai=none", async () => {
		await expect(page.locator("[data-cost]").first()).toBeVisible();
	});
	expect(v).toEqual([]);
});

test("CSP: search (Pagefind, WebAssembly) runs without violations", async ({ page }) => {
	const v = await cspViolations(page, "/search", async () => {
		await page.locator("#q").fill("secret");
		await expect(page.locator("#results li").first()).toBeVisible();
	});
	expect(v).toEqual([]);
});
