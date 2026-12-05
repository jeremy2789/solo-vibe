import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

type Item = { id: string; title: string; concept?: string; review?: "draft" | "reviewed" };
const data = JSON.parse(readFileSync(new URL("../../../packages/build/dist/data/content.json", import.meta.url), "utf8")) as {
	concepts: Item[];
	checks: Item[];
	playbooks: Item[];
};
const slugOf = (id: string) => id.split("/")[1];
const pages = [
	...data.concepts.map((c) => ({ ...c, path: `/concepts/${slugOf(c.id)}` })),
	...data.checks.map((c) => ({ ...c, path: `/checks/${slugOf(c.id)}` })),
	...data.playbooks.map((c) => ({ ...c, path: `/playbooks/${slugOf(c.id)}` })),
];
const allPaths = ["/", "/build-something", "/daily-work", ...pages.map((p) => p.path)];

test("home shows the fork and each choice navigates", async ({ page }) => {
	for (const [name, url] of [
		["Build something", "/start/build"],
		["Make my daily work easier with AI", "/start/work"],
	]) {
		await page.goto("/");
		await expect(page.getByRole("heading", { level: 1, name: "What brings you here?" })).toBeVisible();
		await page.getByRole("main").getByRole("link", { name: new RegExp(name) }).click();
		await expect(page).toHaveURL(url);
		await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
	}
});

test("header nav marks the exact page and the section", async ({ page }) => {
	const nav = page.getByRole("banner").getByRole("link", { name: "Build something" });
	await page.goto("/build-something");
	await expect(nav).toHaveAttribute("aria-current", "page");
	await page.goto(`/concepts/${slugOf(data.concepts[0].id)}`);
	await expect(nav).toHaveAttribute("aria-current", "true");
});

test("content data is non-empty", () => {
	expect(data.concepts.length).toBeGreaterThan(0);
	expect(data.checks.length).toBeGreaterThan(0);
	expect(data.playbooks.length).toBeGreaterThan(0);
});

for (const p of pages) {
	test(`renders ${p.path}`, async ({ page }) => {
		const res = await page.goto(p.path);
		expect(res?.status()).toBe(200);
		await expect(page.getByRole("heading", { level: 1 })).toContainText(p.title.split(" (")[0]);
	});
}

for (const c of data.checks) {
	test(`${c.id} links to its concept`, async ({ page }) => {
		const concept = data.concepts.find((x) => x.id === c.concept);
		if (!concept) throw new Error(`${c.id}: concept ${c.concept} missing from content.json`);
		await page.goto(`/checks/${slugOf(c.id)}`);
		await page.getByRole("main").getByRole("link", { name: concept.title.split(" (")[0] }).first().click();
		await expect(page).toHaveURL(`/concepts/${slugOf(concept.id)}`);
	});
}

for (const path of allPaths) {
	test(`${path} ends with "What to do next" and has footer disclaimer`, async ({ page }) => {
		await page.goto(path);
		await expect(page.locator("main h2").last()).toHaveText("What to do next");
		await expect(page.getByRole("contentinfo")).toContainText("not a security audit or legal advice");
	});
}

test("Tell your agent copies the prompt and announces status", async ({ page }) => {
	await page.goto(`/checks/${slugOf(data.checks[0].id)}`);
	const shown = (await page.locator("[data-copy-text]").innerText()).trim();
	expect(shown.length).toBeGreaterThan(0);
	await page.getByRole("button", { name: "Copy prompt" }).click();
	await expect(page.getByRole("status")).toHaveText(/^Copied\./);
	expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(shown);
});

test("no horizontal scroll at 375px", async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 800 });
	for (const path of allPaths) {
		await page.goto(path);
		const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
		expect(over, path).toBeLessThanOrEqual(0);
	}
});

test("keyboard: skip link works and focus is visible", async ({ page }) => {
	await page.goto("/");
	await page.keyboard.press("Tab");
	const skip = page.getByRole("link", { name: "Skip to content" });
	await expect(skip).toBeFocused();
	await expect(skip).toBeInViewport();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/#main$/);
	await page.keyboard.press("Tab");
	const o = await page.evaluate(() => {
		const s = getComputedStyle(document.activeElement ?? document.body);
		return { w: parseFloat(s.outlineWidth), style: s.outlineStyle, shadow: s.boxShadow };
	});
	expect((o.style !== "none" && o.w > 0) || o.shadow !== "none").toBe(true);
});

// axe: one small dep (@axe-core/playwright) catches contrast/label/landmark bugs the other tests can't see.
for (const path of allPaths) {
	test(`axe: ${path}`, async ({ page }) => {
		await page.goto(path);
		const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
	});
}

const draftLabel = "Draft: not yet checked by a person";
for (const p of pages) {
	test(`${p.path} review label matches review state`, async ({ page }) => {
		await page.goto(p.path);
		const label = page.locator('[data-review="draft"]');
		if (p.review === "draft") {
			await expect(label.first()).toContainText(draftLabel);
		} else {
			// Draft label must not appear on reviewed pages. (No reviewed content exists yet, so this half is dormant.)
			await expect(page.getByText(draftLabel)).toHaveCount(0);
		}
	});
}

for (const [pre, health, door1, door2] of [["", "Health check", "Build something", "Make my daily work easier with AI"], ["/vi", "Kiểm tra sức khỏe", "Xây dựng sản phẩm", "Làm việc hằng ngày nhẹ nhàng hơn với AI"]] as const) {
	test(`pilot fixes ${pre || "en"}: nav has Health check, home has one start per door`, async ({ page }) => {
		await page.goto(`${pre}/`);
		const nav = page.locator("#nav-links").getByRole("link", { name: health, exact: true });
		if (await page.locator("#menu-btn").isVisible()) await page.locator("#menu-btn").click();
		await nav.click();
		await expect(page).toHaveURL(`${pre}/health`);
		await page.goto(`${pre}/`);
		const main = page.locator("main");
		await expect(main.getByRole("link", { name: door1 })).toHaveAttribute("href", `${pre}/start/build`);
		await expect(main.getByRole("link", { name: door2 })).toHaveAttribute("href", `${pre}/start/work`);
		await expect(main.getByText(/after you pick a door|sau khi chọn một cửa/)).toHaveCount(0);
		await expect(main.locator('a[href$="/health"]')).toHaveCount(1);
	});
}

test("pilot fixes: level labels say which fact they show", async ({ page }) => {
	await page.goto("/daily-work");
	await expect(page.getByText(/Works as: .+ \(step \d of 6\)/).first()).toBeVisible();
	await expect(page.getByText("AI level:")).toHaveCount(0);
	await page.goto("/vi/daily-work");
	await expect(page.getByText(/Dùng ở bậc: .+ \(bậc \d trên 6\)/).first()).toBeVisible();
});

test("pilot fixes: favicon links resolve, no 404", async ({ page, request }) => {
	const bad: string[] = [];
	page.on("response", (r) => { if (r.status() >= 400) bad.push(r.url()); });
	await page.goto("/");
	const href = await page.locator('link[rel="icon"]').getAttribute("href");
	expect((await request.get(href ?? "/none")).status()).toBe(200);
	expect((await request.get("/favicon.ico")).status()).toBe(200);
	expect(bad).toEqual([]);
});

test("menu groups are lists, the second one named More", async ({ page }) => {
	for (const [path, more] of [["/", "More"], ["/vi", "Thêm"]] as const) {
		await page.goto(path);
		const lists = page.locator("#nav-links > ul");
		await expect(lists).toHaveCount(2);
		await expect(lists.nth(0).getByRole("listitem")).toHaveCount(5);
		await expect(lists.nth(1).getByRole("listitem")).toHaveCount(4);
		const label = (await page.locator("#nav-more").innerText()).trim();
		expect(label.toLowerCase()).toBe(more.toLowerCase());
		await expect(page.getByRole("list", { name: label })).toHaveCount(1);
	}
});
