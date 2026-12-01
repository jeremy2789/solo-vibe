import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import { siteUrl } from "@vibe-to-prod/build";

const dataDir = new URL("../../../packages/build/dist/data/", import.meta.url);
type Item = { id: string; title: string; review?: string; lang?: string };
type Content = { concepts: Item[]; checks: Item[]; playbooks: Item[]; stages: Item[]; archetypes: Item[]; checklists: Item[] };
const en = JSON.parse(readFileSync(new URL("content.json", dataDir), "utf8")) as Content;
const viUrl = new URL("content.vi.json", dataDir);
const vi = existsSync(viUrl) ? (JSON.parse(readFileSync(viUrl, "utf8")) as Content) : undefined;
const slugOf = (id: string) => id.split("/")[1];

const staticPaths = ["/", "/start/build", "/start/work", "/start/work/map", "/build-something", "/daily-work", "/journey", "/checklists", "/archetypes", "/glossary", "/ai-ladder", "/search"];
const dynamicPaths = [
	`/concepts/${slugOf(en.concepts[0].id)}`,
	`/checks/${slugOf(en.checks[0].id)}`,
	`/playbooks/${slugOf(en.playbooks[0].id)}`,
	`/stages/${slugOf(en.stages[0].id)}`,
	`/archetypes/${slugOf(en.archetypes[0].id)}`,
	`/checklists/${slugOf(en.checklists[0].id)}`,
];
const viPath = (p: string) => (p === "/" ? "/vi" : `/vi${p}`);

/** The language link lives in the nav; on phones it sits behind the Menu button. */
async function switcher(page: Page, name: "English" | "Tiếng Việt") {
	const link = page.getByRole("banner").getByRole("link", { name });
	if (!(await link.isVisible())) await page.getByRole("button", { name: /Menu/ }).click();
	return link;
}

for (const p of [...staticPaths, ...dynamicPaths]) {
	test(`vi ${p}: 200, lang, alternates, switcher round trip, axe, no h-scroll`, async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 800 });
		const res = await page.goto(viPath(p));
		expect(res?.status()).toBe(200);
		await expect(page.locator("html")).toHaveAttribute("lang", "vi");
		await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
		await expect(page.locator("main h2").last()).toHaveText("Bước tiếp theo");
		// Alternates and canonical are absolute (astro.config.mjs `site`), without a trailing slash.
		const abs = (path: string) => `${siteUrl}${path.replace(/(.)\/$/, "$1")}`;
		await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", abs(p));
		await expect(page.locator('link[rel="alternate"][hreflang="vi"]')).toHaveAttribute("href", abs(viPath(p)));
		await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", abs(p));
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", abs(viPath(p)));
		expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
		const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);

		await (await switcher(page, "English")).click();
		await expect(page.locator("html")).toHaveAttribute("lang", "en");
		expect(new URL(page.url()).pathname.replace(/(.)\/$/, "$1")).toBe(p);
		await (await switcher(page, "Tiếng Việt")).click();
		await expect(page.locator("html")).toHaveAttribute("lang", "vi");
		expect(new URL(page.url()).pathname.replace(/(.)\/$/, "$1")).toBe(viPath(p).replace(/(.)\/$/, "$1"));
	});
}

test("English pages keep lang en and offer the Vietnamese switcher", async ({ page }) => {
	await page.goto("/journey");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await expect(page.getByRole("banner").getByRole("link", { name: "Tiếng Việt" })).toHaveAttribute("hreflang", "vi");
});

test("Vietnamese nav links stay under /vi", async ({ page }) => {
	await page.goto("/vi/journey");
	const hrefs = await page.getByRole("banner").locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
	expect(hrefs.filter((h) => h && !h.startsWith("/vi") && !h.startsWith("/journey"))).toEqual([]);
	await expect(page.getByRole("banner").getByRole("link", { name: "Hành trình" })).toHaveAttribute("aria-current", "page");
});

test("Draft label is Vietnamese on Vietnamese pages", async ({ page }) => {
	const draft = en.concepts.find((c) => c.review === "draft");
	test.skip(!draft, "no draft concept in content");
	if (!draft) return;
	await page.goto(`/vi/concepts/${slugOf(draft.id)}`);
	await expect(page.locator("article [data-review='draft']").first()).toHaveText("Bản nháp: chưa có người kiểm tra");
	await page.goto("/vi/build-something");
	await expect(page.locator("[data-review='draft']").first()).toHaveText("Bản nháp");
});

test("an English item on a Vietnamese page shows the not-translated note", async ({ page }) => {
	const untranslated = vi ? vi.concepts.find((c) => c.lang === "en") : en.concepts[0];
	test.skip(!untranslated, "every concept is translated");
	if (!untranslated) return;
	await page.goto(`/vi/concepts/${slugOf(untranslated.id)}`);
	await expect(page.locator("[data-not-translated]")).toContainText("Chưa được dịch");
	await expect(page.locator("article")).toHaveAttribute("lang", "en");
});

for (const base of ["/checklists", "/vi/checklists"]) {
	test(`${base}: start again clears only this list`, async ({ page }) => {
		const [a, b] = en.checklists;
		await page.goto(`${base}/${slugOf(a.id)}`);
		const boxes = page.locator("input[data-progress-id]");
		await boxes.nth(0).check();
		await boxes.nth(1).check();
		const total = await boxes.count();
		await expect(page.locator("[data-stage-count]")).toHaveText(base === "/checklists" ? `2 of ${total} done` : `Đã xong 2 trên ${total}`);
		// another list's tick must survive
		await page.goto(`${base}/${slugOf(b.id)}`);
		await page.locator("input[data-progress-id]").first().check();
		await page.goto(`${base}/${slugOf(a.id)}`);
		await expect(boxes.nth(0)).toBeChecked();
		const dialogs: string[] = [];
		page.on("dialog", (d) => { dialogs.push(d.message()); void d.dismiss(); });
		await page.getByRole("button", { name: base === "/checklists" ? "Start this list again" : "Làm lại danh sách này từ đầu" }).click();
		expect(dialogs).toEqual([]);
		await expect(page.locator("[data-stage-count]")).toHaveText(base === "/checklists" ? `0 of ${total} done` : `Đã xong 0 trên ${total}`);
		await expect(page.locator("input[data-progress-id]:checked")).toHaveCount(0);
		await expect(page.locator("[data-reset-status]")).not.toBeEmpty();
		await page.goto(`${base}/${slugOf(b.id)}`);
		await expect(page.locator("input[data-progress-id]").first()).toBeChecked();
		const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("vtp-progress") ?? "[]") as string[]);
		expect(stored.some((id) => id.startsWith(`${a.id}:`))).toBe(false);
		expect(stored.some((id) => id.startsWith(`${b.id}:`))).toBe(true);
	});
}

test("vi builder quiz works by click and links stay under /vi", async ({ page }) => {
	await page.goto("/vi/start/build");
	await expect(page.getByRole("heading", { name: "Bạn muốn xây dựng gì?" })).toBeVisible();
	await page.getByRole("button", { name: "Tiếp", exact: true }).click();
	await page.getByRole("button", { name: "Mới chỉ là ý tưởng" }).click();
	await page.getByRole("button", { name: "Xem lộ trình của tôi ngay" }).click();
	await expect(page.getByRole("heading", { name: "Lộ trình của bạn" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "3 bước đầu tiên của bạn" })).toBeVisible();
	const hrefs = await page.locator("main a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
	expect(hrefs.filter((h) => h.startsWith("/concepts") || h.startsWith("/stages") || h.startsWith("/archetypes"))).toEqual([]);
	await page.getByRole("button", { name: "Đổi câu trả lời của tôi" }).click();
	await expect(page.getByRole("heading", { name: "Bạn muốn xây dựng gì?" })).toBeVisible();
});

test("vi work quiz works by click and reaches the job map", async ({ page }) => {
	await page.goto("/vi/start/work");
	await page.getByRole("main").locator("button[aria-pressed]").first().click();
	await page.getByRole("button", { name: "Tiếp", exact: true }).click();
	await page.getByRole("main").locator("button[aria-pressed]").first().click();
	await page.getByRole("button", { name: "Tiếp", exact: true }).click();
	await page.getByRole("button", { name: "Xem các việc của tôi" }).click();
	await expect(page.getByRole("heading", { name: "Những việc nên giao cho AI" })).toBeVisible();
	await page.getByRole("link", { name: "Xem bản đồ công việc đầy đủ" }).click();
	await expect(page).toHaveURL(/\/vi\/start\/work\/map\?/);
	await expect(page.getByRole("heading", { level: 1, name: "Bản đồ công việc của bạn" })).toBeVisible();
	await expect(page.locator("[data-quadrant]").first()).toBeVisible();
});

test("vi search page finds Vietnamese pages", async ({ page }) => {
	await page.goto("/vi/search");
	await page.getByLabel("Tìm bài học, mục kiểm tra và quy trình mẫu").fill((vi ?? en).concepts[0].title.split(" (")[0]);
	await expect(page.locator("#results a").first()).toBeVisible();
	const urls = await page.locator("#results a").evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
	expect(urls.every((u) => u.startsWith("/vi/"))).toBe(true);
});
