import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { readFileSync } from "node:fs";

// V0.3: /health, /stories, /teams. Needs `pnpm build` first (reads the build output like the other specs).
const dataDir = new URL("../../../packages/build/dist/data/", import.meta.url);
type Item = { id: string; title: string; checks?: string[] };
type Content = { checks: Item[]; stories: Item[]; playbooks: Item[]; concepts: Item[] };
const data = JSON.parse(readFileSync(new URL("content.json", dataDir), "utf8")) as Content;
const slugOf = (id: string) => id.split("/")[1];
const viPath = (p: string) => (p === "/" ? "/vi" : `/vi${p}`);
const story = data.stories[0];
const paths = ["/health", "/stories", `/stories/${slugOf(story.id)}`, "/teams"];
const nextHeading = { en: "What to do next", vi: "Bước tiếp theo" };

async function switcher(page: Page, name: "English" | "Tiếng Việt") {
	const link = page.getByRole("banner").getByRole("link", { name });
	if (!(await link.isVisible())) await page.getByRole("button", { name: /Menu/ }).click();
	return link;
}

for (const lang of ["en", "vi"] as const) {
	for (const p of paths) {
		const url = lang === "vi" ? viPath(p) : p;
		test(`${lang} ${p}: 200, lang, axe, next steps, no h-scroll, switcher`, async ({ page }) => {
			await page.setViewportSize({ width: 375, height: 800 });
			const res = await page.goto(url);
			expect(res?.status()).toBe(200);
			await expect(page.locator("html")).toHaveAttribute("lang", lang);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			await expect(page.locator("main h2").last()).toHaveText(nextHeading[lang]);
			expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
			const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
			expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
			await (await switcher(page, lang === "vi" ? "English" : "Tiếng Việt")).click();
			await expect(page.locator("html")).toHaveAttribute("lang", lang === "vi" ? "en" : "vi");
			expect(new URL(page.url()).pathname.replace(/(.)\/$/, "$1")).toBe(lang === "vi" ? p : viPath(p));
		});
	}
}

test("a story shows its label, sections, prompt, related checks and the draft tag", async ({ page }) => {
	await page.goto(`/stories/${slugOf(story.id)}`);
	await expect(page.locator("[data-story-label]")).toHaveText("Example built from common cases, not one real event");
	await expect(page.getByRole("heading", { name: "Tell your agent" })).toBeVisible();
	await expect(page.getByRole("button", { name: "Copy prompt" })).toBeVisible();
	const check = data.checks.find((c) => c.id === story.checks?.[0]);
	await expect(page.getByRole("main").getByRole("link", { name: check?.title ?? "" }).first()).toBeVisible();
	await expect(page.locator("[data-review=draft]").first()).toBeVisible();
});

test("a Vietnamese story page without a translation says so and marks English text", async ({ page }) => {
	await page.goto(viPath(`/stories/${slugOf(story.id)}`));
	const untranslated = await page.locator("[data-not-translated]").count();
	const enText = await page.locator("article[lang=en]").count();
	expect(untranslated).toBe(enText);
});

test("each check page lists the stories that name it", async ({ page }) => {
	for (const lang of ["en", "vi"] as const) {
		for (const s of data.stories) {
			for (const c of s.checks ?? []) {
				await page.goto((lang === "vi" ? "/vi" : "") + `/checks/${slugOf(c)}`);
				await expect(page.locator(`[data-check-stories] a[href$="/stories/${slugOf(s.id)}"], [data-check-stories] a[href$="/stories/${slugOf(s.id)}/"]`).first()).toBeVisible();
			}
		}
	}
});

test("a check with no story has no stories section", async ({ page }) => {
	const linked = new Set(data.stories.flatMap((s) => s.checks ?? []));
	const lone = data.checks.find((c) => !linked.has(c.id));
	test.skip(!lone, "every check has a story");
	await page.goto(`/checks/${slugOf(lone?.id ?? "")}`);
	await expect(page.locator("[data-check-stories]")).toHaveCount(0);
});

const leakStory = data.stories.find((x) => x.checks?.includes("check/secrets-in-repo"));
const report = [
	"## Ship check report",
	"- FAIL `check/secrets-in-repo` (critical)",
	"- FAIL `check/no-backups` (high)",
	"- WARN `check/no-error-tracking`",
	"- ask: `concept/secrets`",
	"- `check/not-a-real-check` and `check/secrets-in-repo` again",
	'<img src=x onerror="window.__pwn=1"> <script>window.__pwn=1</script>',
].join("\n");

test("health: scores a pasted report, links the steps, keeps the text private", async ({ page }) => {
	await page.goto("/health");
	await expect(page.getByText("stays in this browser")).toBeVisible();
	await page.getByRole("button", { name: "Check my report" }).click();
	await expect(page.getByText("Paste a report first.")).toBeVisible();
	await page.getByLabel("Your report").fill(report);
	await page.getByRole("button", { name: "Check my report" }).click();
	// 100 - 40 (critical) - 20 (high) - 10 (medium); the repeated id and the made-up id cost nothing.
	await expect(page.locator("[data-score]")).toHaveText("30");
	await expect(page.locator("[data-band]")).toHaveText("Needs work now");
	await expect(page.getByText("rough guide, not a security audit")).toBeVisible();
	const steps = page.locator("[data-step]");
	await expect(steps).toHaveCount(3);
	await expect(steps.first()).toHaveAttribute("data-step", "check/secrets-in-repo");
	await expect(steps.first().getByText("Critical", { exact: true })).toBeVisible();
	await expect(steps.first().getByRole("link").first()).toHaveAttribute("href", "/checks/secrets-in-repo");
	await expect(steps.first().getByRole("link", { name: leakStory?.title ?? "" })).toBeVisible();
	await expect(page.getByRole("link", { name: /secrets/i }).last()).toHaveAttribute("href", "/concepts/secrets");
	// Hostile text stays text: no image, no script run, nothing stored, nothing in the address.
	expect(await page.evaluate(() => (window as unknown as { __pwn?: number }).__pwn)).toBeUndefined();
	await expect(page.locator("main img")).toHaveCount(0);
	expect(new URL(page.url()).search).toBe("");
	expect(page.url()).not.toContain("secrets-in-repo");
	expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]) + document.cookie)).not.toContain("secrets");
	expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
	const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
	expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
});

test("health: a report that names only a known lesson shows no score, and still lists the lesson to read", async ({ page }) => {
	const concept = data.concepts[0];
	await page.goto("/health");
	await page.getByLabel("Your report").fill(`Notes: see ${concept.id}`);
	await page.getByRole("button", { name: "Check my report" }).click();
	await expect(page.locator("[data-no-match]")).toBeVisible();
	await expect(page.locator("[data-score]")).toHaveCount(0);
	await expect(page.getByRole("heading", { name: "Read next" })).toBeVisible();
	await expect(page.locator(`main a[href$="/concepts/${concept.id.slice(concept.id.indexOf("/") + 1)}"]`).first()).toBeVisible();
});

test("health: a report with no known ids shows 'No known checks found', no score and no band", async ({ page }) => {
	await page.goto("/health");
	await page.getByLabel("Your report").fill("All good, nothing to report. check/made-up");
	await page.getByRole("button", { name: "Check my report" }).click();
	await expect(page.getByRole("heading", { name: "No known checks found" })).toBeVisible();
	await expect(page.locator("[data-no-match]")).toBeVisible();
	await expect(page.locator("[data-no-match]").getByText("Where did I go wrong?")).toBeVisible();
	await expect(page.locator("[data-score]")).toHaveCount(0);
	await expect(page.locator("[data-band]")).toHaveCount(0);
	await expect(page.locator("[data-step]")).toHaveCount(0);
});

test("health: Vietnamese band label and lines", async ({ page }) => {
	await page.goto("/vi/health");
	await page.getByLabel("Báo cáo của bạn").fill(report);
	await page.getByRole("button", { name: "Kiểm tra báo cáo của tôi" }).click();
	await expect(page.locator("[data-score]")).toHaveText("30");
	await expect(page.locator("[data-band]")).toHaveText("Cần sửa ngay");
	await expect(page.locator("[data-step]").first().getByRole("link").first()).toHaveAttribute("href", "/vi/checks/secrets-in-repo");
});

test("health is linked from the build page, the ship stage and the pre-launch checklist", async ({ page }) => {
	for (const p of ["/build-something", "/stages/ship", "/checklists/pre-launch", "/vi/build-something"]) {
		await page.goto(p);
		await expect(page.getByRole("main").getByRole("link", { name: /health|sức khỏe/i }).first()).toBeVisible();
	}
});

const [a, b] = data.playbooks;
const idOf = (s: string) => `playbook/${s}`;
const teamsUrl = `/teams?p=${slugOf(b.id)},${slugOf(a.id)},nope,${slugOf(a.id)}`;

test("teams: the bundle round-trips through the URL and drops unknown slugs", async ({ page }) => {
	await page.goto(teamsUrl);
	await expect(page.locator("[data-bundle-item]")).toHaveCount(2);
	await expect(page.getByRole("checkbox", { name: new RegExp(a.title) })).toBeChecked();
	await expect(page.locator(`[data-bundle-item="${slugOf(a.id)}"]`)).toContainText(slugOf(a.id));
	await expect(page.locator(`[data-bundle-item="${slugOf(a.id)}"]`).getByRole("button", { name: "Copy prompt" })).toBeVisible();
	await expect(page.getByText("/plugin install vibe-to-prod")).toBeVisible();
	await page.getByRole("checkbox", { name: new RegExp(a.title) }).uncheck();
	await expect(page.locator("[data-bundle-item]")).toHaveCount(1);
	expect(new URL(page.url()).search).toBe(`?p=${slugOf(b.id)}`);
	await page.reload();
	await expect(page.locator("[data-bundle-item]")).toHaveCount(1);
	await page.goto("/teams");
	await expect(page.locator("[data-bundle-item]")).toHaveCount(0);
	await expect(page.getByText("Pick at least one playbook")).toBeVisible();
});

test("teams: log a run, see totals, export CSV, clear", async ({ page }) => {
	await page.goto(`/teams?p=${slugOf(a.id)},${slugOf(b.id)}`);
	await expect(page.locator("[data-log-totals]")).toHaveCount(0);
	await page.locator("main select").selectOption(slugOf(a.id));
	await page.getByLabel("Date", { exact: true }).fill("2026-11-05");
	await page.getByLabel("Minutes saved", { exact: true }).fill("30");
	await page.getByRole("button", { name: "Add to log" }).click();
	await page.getByLabel("Date", { exact: true }).fill("2026-12-02");
	await page.getByLabel("Minutes saved", { exact: true }).fill("45");
	await page.getByRole("button", { name: "Add to log" }).click();
	await expect(page.locator("[data-total]")).toHaveText("75 min");
	await expect(page.locator(`[data-by-playbook="${idOf(slugOf(a.id))}"]`)).toContainText("2 runs, 75 min");
	await expect(page.locator('[data-by-month="2026-11"]')).toContainText("30 min");
	await expect(page.locator('[data-by-month="2026-12"]')).toContainText("45 min");
	expect(await page.evaluate(() => localStorage.getItem("vtp-team-log"))).toBe(
		JSON.stringify([
			{ playbook: idOf(slugOf(a.id)), date: "2026-11-05", minutes: 30 },
			{ playbook: idOf(slugOf(a.id)), date: "2026-12-02", minutes: 45 },
		]),
	);
	// A bad minutes value is refused with a message, not stored.
	await page.getByLabel("Minutes saved", { exact: true }).fill("0");
	await page.getByRole("button", { name: "Add to log" }).click();
	await expect(page.locator("[data-log-status]")).toContainText("whole number of minutes");
	await expect(page.locator("[data-total]")).toHaveText("75 min");

	const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Export CSV" }).click()]);
	expect(download.suggestedFilename()).toMatch(/\.csv$/);
	const csv = readFileSync((await download.path()) ?? "", "utf8");
	expect(csv).toContain("playbook,date,minutes");
	expect(csv).toContain(`${idOf(slugOf(a.id))},2026-11-05,30`);

	await page.reload();
	await expect(page.locator("[data-total]")).toHaveText("75 min");
	// Cancel (button, then Escape) keeps the log.
	await page.getByRole("button", { name: "Clear log" }).click();
	await expect(page.getByText("Clear the whole log? Export it first if you want to keep it.")).toBeVisible();
	await expect(page.locator("[data-clear-cancel]")).toBeFocused();
	await page.getByRole("button", { name: "Cancel" }).click();
	await expect(page.locator("[data-clear-confirm]")).toHaveCount(0);
	await expect(page.locator("[data-total]")).toHaveText("75 min");
	await page.getByRole("button", { name: "Clear log" }).click();
	await expect(page.locator("[data-clear-cancel]")).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(page.locator("[data-clear-confirm]")).toHaveCount(0);
	expect(await page.evaluate(() => localStorage.getItem("vtp-team-log"))).not.toBeNull();
	await page.getByRole("button", { name: "Clear log" }).click();
	await page.getByRole("button", { name: "Yes, clear the log" }).click();
	await expect(page.locator("[data-log-status]")).toHaveText("Log cleared.");
	await expect(page.getByText("Nothing logged yet.")).toBeVisible();
	expect(await page.evaluate(() => localStorage.getItem("vtp-team-log"))).toBeNull();
});

test("teams: junk in storage is ignored, valid entries are kept", async ({ page }) => {
	await page.addInitScript(([id]) => {
		localStorage.setItem("vtp-team-log", JSON.stringify([{ playbook: "<img>", date: "2026-02-31", minutes: 5 }, "x", 7, { playbook: id, date: "2026-11-05", minutes: 20.5 }, { playbook: id, date: "2026-11-06", minutes: 20 }]));
	}, [idOf(slugOf(a.id))]);
	await page.goto(`/teams?p=${slugOf(a.id)}`);
	await expect(page.locator("[data-total]")).toHaveText("20 min");
});

test("teams: a log that is not JSON is ignored", async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem("vtp-team-log", "{not json"));
	await page.goto(`/teams?p=${slugOf(a.id)}`);
	await expect(page.getByText("Nothing logged yet.")).toBeVisible();
});

test("teams is linked from daily work", async ({ page }) => {
	await page.goto("/daily-work");
	await expect(page.getByRole("main").getByRole("link", { name: "Set up playbooks for a team" })).toBeVisible();
});

test("teams: a full log refuses a new run and says so", async ({ page }) => {
	await page.addInitScript(([id]) => {
		localStorage.setItem("vtp-team-log", JSON.stringify(Array.from({ length: 10_000 }, () => ({ playbook: id, date: "2026-11-05", minutes: 1 }))));
	}, [idOf(slugOf(a.id))]);
	await page.goto(`/teams?p=${slugOf(a.id)}`);
	await page.getByLabel("Minutes saved", { exact: true }).fill("5");
	await page.getByRole("button", { name: "Add to log" }).click();
	await expect(page.locator("[data-log-status]")).toContainText("The log is full");
	await expect(page.locator("[data-total]")).toHaveText("10000 min");
});
