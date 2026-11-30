import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

type Item = { id: string; ask?: string };
const data = JSON.parse(readFileSync(new URL("../../../packages/build/dist/data/content.json", import.meta.url), "utf8")) as {
	checklists: { id: string; title: string; review: string; items: Item[] }[];
};
const slugOf = (id: string) => id.split("/")[1];
const paths = ["/checklists", ...data.checklists.map((c) => `/checklists/${slugOf(c.id)}`)];

test("there are four checklists and the index lists them all", async ({ page }) => {
	expect(data.checklists).toHaveLength(4);
	await page.goto("/checklists");
	for (const c of data.checklists) await expect(page.locator(`main a[href="/checklists/${slugOf(c.id)}"]`).first()).toBeVisible();
});

for (const p of paths) {
	test(`${p}: renders, ends with next, axe, no h-scroll`, async ({ page }) => {
		const res = await page.goto(p);
		expect(res?.status()).toBe(200);
		await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
		await expect(page.locator("main h2").last()).toHaveText("What to do next");
		const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
		await page.setViewportSize({ width: 375, height: 800 });
		await page.goto(p);
		expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
	});
}

for (const c of data.checklists) {
	test(`${c.id}: items in order, links work, severity text, draft label`, async ({ page, request }) => {
		await page.goto(`/checklists/${slugOf(c.id)}`);
		const rows = page.locator("li[data-item]");
		expect(await rows.evaluateAll((els) => els.map((e) => e.getAttribute("data-item")))).toEqual(c.items.map((i) => i.id));
		for (const sev of await rows.locator("[data-severity]").allInnerTexts()) expect(sev).toMatch(/^(Critical|High|Medium|Low)$/);
		for (const i of c.items.filter((x) => x.ask)) await expect(page.getByText(i.ask ?? "")).toBeVisible();
		const hrefs = await rows.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
		expect(hrefs).toHaveLength(c.items.length);
		for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
		if (c.review === "draft") await expect(page.locator('[data-review="draft"]').first()).toContainText("Draft: not yet checked by a person");
	});
}

test("pre-launch shows the ship-check hint", async ({ page }) => {
	await page.goto("/checklists/pre-launch");
	await expect(page.getByText("Can I launch?").first()).toBeVisible();
	await expect(page.getByText("/plugin install vibe-to-prod")).toBeVisible();
});

test("ticks persist across reload, by keyboard, ids only; count updates", async ({ page }) => {
	const c = data.checklists[0];
	await page.goto(`/checklists/${slugOf(c.id)}`);
	await expect(page.locator("[data-stage-count]")).toHaveText(`0 of ${c.items.length} done`);
	const box = page.locator(`input[data-progress-id="${c.id}:${c.items[0].id}"]`);
	await box.focus();
	await expect(box).toBeFocused();
	await page.keyboard.press("Space");
	await expect(box).toBeChecked();
	await expect(page.locator("[data-stage-count]")).toHaveText(`1 of ${c.items.length} done`);
	await page.reload();
	await expect(box).toBeChecked();
	expect(JSON.parse((await page.evaluate(() => localStorage.getItem("vtp-progress"))) ?? "null")).toEqual([`${c.id}:${c.items[0].id}`]);
});

test("ship stage links to the pre-launch checklist", async ({ page }) => {
	await page.goto("/stages/ship");
	await page.locator('main .prose a[href="/checklists/pre-launch"]').first().click();
	await expect(page).toHaveURL(/\/checklists\/pre-launch$/);
});

test("nav has a Checklists link that marks the section", async ({ page }) => {
	await page.goto("/checklists/pre-launch");
	await expect(page.getByRole("banner").getByRole("link", { name: "Checklists" })).toHaveAttribute("aria-current", "true");
});

test("ticks are per list: same id on another list or the ship stage stays unticked", async ({ page }) => {
	const [a, b] = data.checklists.filter((x) => x.id !== "checklist/pre-launch");
	const shared = a.items.find((i) => b.items.some((j) => j.id === i.id))?.id;
	if (!shared) throw new Error("no shared item id between two lists");
	await page.goto(`/checklists/${slugOf(a.id)}`);
	await page.locator(`input[data-progress-id="${a.id}:${shared}"]`).check();
	expect(JSON.parse((await page.evaluate(() => localStorage.getItem("vtp-progress"))) ?? "null")).toEqual([`${a.id}:${shared}`]);
	await page.goto(`/checklists/${slugOf(b.id)}`);
	await expect(page.locator(`input[data-progress-id="${b.id}:${shared}"]`)).not.toBeChecked();
	// A stage-page tick of a check on pre-launch does not tick it there either.
	await page.goto("/stages/ship");
	await page.locator('input[data-progress-id="check/no-privacy-policy"]').check();
	await page.goto("/checklists/pre-launch");
	await expect(page.locator('input[data-progress-id="checklist/pre-launch:check/no-privacy-policy"]')).not.toBeChecked();
});
