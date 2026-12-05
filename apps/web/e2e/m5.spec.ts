import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { readFileSync } from "node:fs";

// M5 web: start flows, archetypes, journey, search. Behaviour only; content comes from content.json.
type Row = { id: string; title: string; review?: string; [k: string]: unknown };
const data = JSON.parse(readFileSync(new URL("../../../packages/build/dist/data/content.json", import.meta.url), "utf8")) as {
	concepts: Row[]; playbooks: (Row & { domain: string; task: string })[]; stages: (Row & { concepts: string[]; checklist: string[] })[];
	archetypes: Row[]; levels: (Row & { order: number })[]; domains: (Row & { tasks: { task: string }[] })[];
};
const slugOf = (id: string) => id.split("/")[1];
const short = (t: string) => t.split(" (")[0];
const NOTE = "rough range, check current prices";
const IDEA = "zebra-candle-shop-7731";

const paths = ["/start/build", "/start/work", "/start/work/map", "/archetypes", "/journey", "/glossary", "/ai-ladder", "/search",
	...data.archetypes.map((a) => `/archetypes/${slugOf(a.id)}`), ...data.stages.map((s) => `/stages/${slugOf(s.id)}`)];

for (const p of paths) {
	test(`M5 ${p}: renders, ends with next, axe, no h-scroll`, async ({ page }) => {
		const res = await page.goto(p);
		expect(res?.status()).toBe(200);
		await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
		await expect(page.locator("main h2").last()).toHaveText("What to do next");
		const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
		await page.setViewportSize({ width: 375, height: 800 });
		await page.goto(p);
		expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), p).toBeLessThanOrEqual(0);
	});
}

const hydrated = (page: Page) => page.locator("astro-island:not([ssr])").first().waitFor({ state: "attached" });
const btn = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const next = (page: Page) => page.getByRole("button", { name: /^(Next|Show my path)$/ }).click();

// The quiz asks "where are you now" and 7 core questions. Audience, region and the idea text are
// "Improve this suggestion" answers on the result page.
const CORE_SAAS = ["A few hundred", "Yes, and different people see different things", "Yes, monthly or yearly plans", "Names, emails or addresses", "In a web browser", "No", "No"];
async function saasQuiz(page: Page) {
	await page.goto("/start/build");
	await hydrated(page);
	await btn(page, "Just an idea Nothing is built yet.").click();
	await next(page);
	for (const a of CORE_SAAS) {
		await btn(page, a).click();
		await next(page);
	}
	await expect(page.getByRole("heading", { name: "Improve this suggestion" })).toBeVisible();
	for (const a of ["Anyone on the internet", "The United States"]) await btn(page, a).click();
	await page.getByLabel("What do you want to build?").fill(IDEA);
}

test("builder: SaaS answers give a shape, reasons, constraints, cost with note and draft label; URL reload keeps it; idea stays private", async ({ page }) => {
	await saasQuiz(page);
	await expect(page.getByRole("heading", { name: "The shape that fits" })).toBeVisible();
	const card = page.locator("a:has([data-cost])").first();
	const title = (await card.locator("span.t").first().innerText()).trim().replace(/\s*Draft$/, "");
	const arch = data.archetypes.find((a) => a.title === title);
	expect(arch, `shape "${title}" is a real archetype`).toBeTruthy();
	await expect(card.locator("[data-cost]")).toContainText(NOTE);
	if (arch?.review === "draft") await expect(card.locator('[data-review="draft"]')).toBeVisible();
	await expect(page.locator("#shape-h ~ div ul").first().locator("li").first()).toBeVisible(); // reasons
	await expect(page.getByRole("heading", { name: "Things to add" })).toBeVisible(); // constraints (login+money+personal data)
	await expect(page.getByText(IDEA)).toBeVisible(); // shown on screen only

	const url = page.url();
	expect(url).not.toContain(IDEA);
	expect(url).not.toContain("zebra");
	const store = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }));
	expect(store).not.toContain("zebra");

	await page.goto(url);
	await hydrated(page);
	await expect(page.locator("a:has([data-cost]) span.t").first()).toContainText(title);
	await expect(page.locator("a:has([data-cost]) [data-cost]").first()).toContainText(NOTE);
	await expect(page.getByText(IDEA)).toHaveCount(0);
	const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
});

test("builder: no answers gives an honest no-shape message", async ({ page }) => {
	await page.goto("/start/build");
	await hydrated(page);
	await next(page);
	await page.getByRole("button", { name: "Show my path now" }).click();
	await expect(page.getByText(/cannot suggest a shape yet/i)).toBeVisible();
	await expect(page.getByText(/answer (a few )?more/i)).toBeVisible();
	await expect(page.locator("[data-cost]")).toHaveCount(0);
});

test("builder: keyboard only completes the quiz", async ({ page }) => {
	await page.goto("/start/build");
	await hydrated(page);
	const tabTo = async (label: string) => {
		for (let i = 0; i < 40; i++) {
			await page.keyboard.press("Tab");
			const t = await page.evaluate(() => (document.activeElement as HTMLElement)?.innerText ?? "");
			if (t.replace("✓ ", "").split("\n")[0].trim() === label) return;
		}
		throw new Error(`could not Tab to "${label}"`);
	};
	await page.keyboard.press("Tab"); // skip link
	await tabTo("Just an idea");
	await page.keyboard.press("Space");
	await tabTo("Next");
	await page.keyboard.press("Enter");
	for (const a of ["Fewer than 100", "No", "Yes, monthly or yearly plans", "Names, emails or addresses", "In a web browser", "No"]) {
		await tabTo(a);
		await page.keyboard.press("Space");
		await tabTo("Next");
		await page.keyboard.press("Enter");
	}
	await tabTo("Skip"); // last question: skip by keyboard, then finish
	await page.keyboard.press("Enter");
	await expect(page.getByRole("heading", { name: "Your path" })).toBeVisible();
	await expect(page.locator("[data-cost]").first()).toContainText(NOTE);
});

const levelTitles = data.levels.map((l) => l.title);
test("worker: pick a domain, tick 2 tasks, get reasons with titled AI levels and a working playbook link", async ({ page, request }) => {
	const pb = data.playbooks[0];
	const dom = data.domains.find((d) => d.id === pb.domain);
	if (!dom) throw new Error("playbook domain missing");
	const other = dom.tasks.find((t) => t.task !== pb.task) ?? dom.tasks[0];
	await page.goto("/start/work");
	await hydrated(page);
	await btn(page, new RegExp(`^${dom.title}`) as unknown as string).click().catch(async () => page.getByRole("button", { name: dom.title }).first().click());
	await page.getByRole("button", { name: "Next" }).click();
	for (const t of [pb.task, other.task]) await page.getByRole("button", { name: t, exact: true }).click();
	await page.getByRole("button", { name: "Next" }).click(); // to task 1 detail
	await page.getByRole("button", { name: "Next" }).click(); // to task 2 detail
	await page.getByRole("button", { name: "Show my tasks" }).click();
	const items = page.locator("[data-task-fit]");
	await expect(items.first()).toBeVisible();
	expect(await items.count()).toBeGreaterThanOrEqual(1);
	for (const el of await items.all()) {
		const txt = await el.innerText();
		const m = txt.match(/Highest AI level that fits this task: (.+?) \(step (\d) of 6\)/);
		expect(m, `titled level in: ${txt}`).toBeTruthy();
		expect(levelTitles).toContain(m?.[1]);
		expect(await el.locator("[data-level-title]").innerText()).not.toMatch(/\blevel \d\b/i);
		expect((await el.locator("p").nth(1).innerText()).length).toBeGreaterThan(10); // engine reason
	}
	const links = await page.locator('main a[href^="/playbooks/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
	expect(links.length, "at least one playbook link").toBeGreaterThan(0);
	for (const h of links) expect((await request.get(h as string)).status()).toBe(200);
	const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
});

test("worker: result URL reopens the same result", async ({ page }) => {
	const d = data.domains[0];
	await page.goto(`/start/work?d=${slugOf(d.id)}&t=0~daily~60~low~email&t=1~weekly~30~medium~`);
	await expect(page.locator("[data-task-fit]").first()).toBeVisible();
	await expect(page.locator("[data-task-fit] h3").first()).toBeVisible();
});

const junk = ["/start/build?s=zzz&audience=%3Cscript%3E&money=lol&users=99&ai=", "/start/build?s=&audience&audience=just-me&audience=x", "/start/work?d=nope&t=99~x~y~z",
	`/start/work?d=${slugOf(data.domains[0].id)}&t=abc&t=0~bad~0~worse~nope&t=-1~daily~5~low~&t=0~daily~99999~low~`, "/start/work?t=0~daily~60~low~email"];
for (const j of junk) {
	test(`junk params ignored: ${j}`, async ({ page }) => {
		const errs: string[] = [];
		page.on("pageerror", (e) => errs.push(e.message));
		const res = await page.goto(j);
		expect(res?.status()).toBe(200);
		await hydrated(page);
		await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
		const body = await page.locator("main").innerText();
		expect(body).not.toMatch(/undefined|NaN|\[object/);
		expect(errs).toEqual([]);
	});
}

for (const a of data.archetypes) {
	test(`archetype ${a.id}: every cost has the note; draft label shown`, async ({ page }) => {
		await page.goto(`/archetypes/${slugOf(a.id)}`);
		const costs = page.locator("[data-cost]");
		expect(await costs.count()).toBeGreaterThan(1);
		for (const c of await costs.all()) await expect(c).toContainText(NOTE);
		await expect(c0(page)).toContainText(/\$\d/);
		if (a.review === "draft") await expect(page.locator('article [data-review="draft"]').first()).toBeVisible();
	});
}
const c0 = (page: Page) => page.locator("[data-cost]").first();

test("archetypes index: every cost has the note", async ({ page }) => {
	await page.goto("/archetypes");
	const costs = page.locator("[data-cost]");
	expect(await costs.count()).toBe(data.archetypes.length);
	for (const c of await costs.all()) await expect(c).toContainText(NOTE);
});

test("journey: tick a lesson, reload, still ticked; counts update; storage holds only ids", async ({ page }) => {
	const s = data.stages.find((x) => x.concepts.length > 0);
	if (!s) throw new Error("no stage with lessons");
	const total = s.concepts.length + s.checklist.length;
	await page.goto("/journey");
	const row = page.locator("li[data-stage-ids]").filter({ hasText: s.title }).first();
	await expect(row.locator("[data-stage-count]")).toHaveText(`0 of ${total} done`);
	await page.goto(`/stages/${slugOf(s.id)}`);
	const box = page.locator(`input[data-progress-id="${s.concepts[0]}"]`);
	await box.check();
	await expect(page.locator("[data-stage-count]")).toHaveText(`1 of ${total} done`);
	await page.reload();
	await expect(box).toBeChecked();
	await page.goto("/journey");
	await expect(row.locator("[data-stage-count]")).toHaveText(`1 of ${total} done`);
	const raw = await page.evaluate(() => localStorage.getItem("vtp-progress"));
	const val = JSON.parse(raw ?? "null") as unknown;
	expect(val).toEqual([s.concepts[0]]);
	await page.goto(`/stages/${slugOf(s.id)}`);
	await box.uncheck();
	expect(JSON.parse((await page.evaluate(() => localStorage.getItem("vtp-progress"))) ?? "null")).toEqual([]);
});

test("search: a concept title returns a result link (built site)", async ({ page }) => {
	const c = data.concepts[0];
	await page.goto("/search");
	await page.getByLabel("Search lessons, checks and playbooks").fill(short(c.title));
	await expect(page.locator(`#results a[href*="/concepts/${slugOf(c.id)}"]`).first()).toBeVisible();
	await page.getByLabel("Search lessons, checks and playbooks").fill("qqzzxxnothing");
	await expect(page.getByRole("status").filter({ hasText: /Nothing found/ })).toBeVisible();
});

test("builder: focus moves to the new question heading after Next", async ({ page }) => {
	await page.goto("/start/build");
	await hydrated(page);
	await next(page);
	await expect(page.getByRole("heading", { name: "How many people at the start?" })).toBeFocused({ timeout: 1500 });
});

for (const u of ["/start/work?d=customer-support&t=0~daily~60~low~email", "/start/build?s=idea&audience=public&money=subscriptions"]) {
	test(`result URL hydrates without console errors: ${u}`, async ({ page }) => {
		const errs: string[] = [];
		page.on("pageerror", (e) => errs.push(e.message));
		await page.goto(u);
		await hydrated(page);
		await page.waitForTimeout(500);
		expect(errs).toEqual([]);
	});
}

// ---- M5 review-fix regressions ----
const constraintsAll = (data as unknown as { constraints: { id: string; label: string; because: string }[] }).constraints;
const realtime = constraintsAll.find((c) => c.id === "realtime-service");
const stagesAll = data.stages as unknown as (Row & { order: number; entry_for?: string[] })[];

for (const s of ["live", "idea", "prototype"]) {
	for (const extra of ["", "&audience=public&login=roles&money=subscriptions"]) {
		test(`builder s=${s}${extra}: no realtime constraint; entry stage matches entry_for`, async ({ page }) => {
			await page.goto(`/start/build?s=${s}${extra}`);
			await expect(page.getByRole("heading", { name: "The shape that fits" })).toBeVisible();
			if (!realtime) throw new Error("realtime constraint missing from content.json");
			const body = await page.locator("main").innerText();
			expect(body).not.toContain(realtime.because);
			expect(body).not.toContain(realtime.label);
			const entry = stagesAll.find((st) => st.entry_for?.includes(s));
			if (!entry) throw new Error(`no stage has entry_for "${s}"`);
			await expect(page.locator("#steps-h + p")).toContainText(`You start at stage ${entry.order}: ${entry.title}`);
		});
	}
}

test("builder: every cost (best and runner-up) has the note; draft label in the same card when draft", async ({ page }) => {
	await page.goto("/start/build?s=idea&audience=public&users=hundreds&login=roles&money=subscriptions&data=personal&region=us&phone=website&ai=none");
	const costs = page.locator("[data-cost]");
	await expect(costs.first()).toBeVisible();
	expect(await costs.count()).toBeGreaterThanOrEqual(2); // best + runner-up
	for (const c of await costs.all()) await expect(c).toContainText(NOTE);
	// best: label inside the same card link; runner-up: label right after the runner-up paragraph's link
	const best = page.locator("a:has([data-cost])").first();
	const title = (await best.locator("span.t").first().innerText()).trim().replace(/\s*Draft$/, "");
	if (data.archetypes.find((a) => a.title === title)?.review === "draft") await expect(best.locator('[data-review="draft"]')).toBeVisible();
	const runner = page.locator("p:has(> a):has([data-cost])").first();
	const rTitle = (await runner.locator("a").first().innerText()).trim();
	if (data.archetypes.find((a) => a.title === rTitle)?.review === "draft") await expect(runner.locator('[data-review="draft"]')).toBeVisible();
});

test("worker: playbook card shows Draft label only for draft playbooks", async ({ page }) => {
	await page.goto("/start/work?d=customer-support&t=0~daily~60~low~email");
	const card = page.locator('a[href^="/playbooks/"]').first();
	await expect(card).toBeVisible();
	const href = await card.getAttribute("href");
	if (!href) throw new Error("playbook card has no href");
	const pb = data.playbooks.find((p) => slugOf(p.id) === href.split("/")[2]);
	if (!pb) throw new Error(`no playbook for ${href}`);
	// The other half (non-draft playbook => no label) cannot run until a reviewed playbook exists.
	if (pb.review === "draft") await expect(card.locator('[data-review="draft"]')).toBeVisible();
	else await expect(card.locator('[data-review="draft"]')).toHaveCount(0);
});

test("builder: skipping the last question drops its answer from URL and result", async ({ page }) => {
	await saasQuiz(page); // last answer given here is ai "No"; redo and skip it
	await page.goto("/start/build");
	await hydrated(page);
	await btn(page, "Just an idea Nothing is built yet.").click();
	await next(page);
	for (const a of ["A few hundred", "Yes, and different people see different things", "Yes, monthly or yearly plans", "Names, emails or addresses", "In a web browser", "No"]) {
		await btn(page, a).click();
		await next(page);
	}
	await btn(page, "Yes, it takes actions for people").click();
	await page.getByRole("button", { name: "Skip", exact: true }).click();
	await expect(page.getByRole("heading", { name: "The shape that fits" })).toBeVisible();
	expect(page.url()).not.toContain("ai=");
	expect(page.url()).toContain("phone=website");
	await page.getByRole("button", { name: "Change my answers" }).click();
	await expect(page.getByText("Yes, it takes actions for people")).toHaveCount(0);
});

test.describe("mobile menu", () => {
	test.use({ viewport: { width: 375, height: 800 } });
	const open = async (page: Page) => {
		await page.goto("/glossary");
		const m = page.locator("#menu-btn");
		await expect(m).toBeVisible();
		return m;
	};

	test("toggles, links visible only when open, Escape closes and refocuses button", async ({ page }) => {
		const m = await open(page);
		const link = page.locator("#nav-links a").first();
		await expect(m).toHaveAttribute("aria-expanded", "false");
		await expect(link).toBeHidden();
		await m.click();
		await expect(m).toHaveAttribute("aria-expanded", "true");
		await expect(link).toBeVisible();
		// Escape with focus inside the links
		await link.focus();
		await page.keyboard.press("Escape");
		await expect(m).toHaveAttribute("aria-expanded", "false");
		await expect(m).toBeFocused();
		await expect(link).toBeHidden();
		// Escape with focus on the button
		await m.click();
		await expect(m).toHaveAttribute("aria-expanded", "true");
		await m.focus();
		await page.keyboard.press("Escape");
		await expect(m).toHaveAttribute("aria-expanded", "false");
		await expect(m).toBeFocused();
	});

	test("keyboard Tab reaches nav links only when open", async ({ page }) => {
		const m = await open(page);
		await m.focus();
		await page.keyboard.press("Tab");
		expect(await page.evaluate(() => !!document.activeElement?.closest("#nav-links"))).toBe(false);
		await m.focus();
		await page.keyboard.press("Enter");
		await expect(m).toHaveAttribute("aria-expanded", "true");
		await page.keyboard.press("Tab");
		expect(await page.evaluate(() => !!document.activeElement?.closest("#nav-links"))).toBe(true);
	});

	test("axe passes with the menu open", async ({ page }) => {
		const m = await open(page);
		await m.click();
		await expect(page.locator("#nav-links a").first()).toBeVisible();
		const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
	});
});

test("no JS: all nav links visible at 375px, menu button hidden", async ({ browser }) => {
	const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
	const page = await ctx.newPage();
	await page.goto("/glossary");
	await expect(page.locator("#menu-btn")).toBeHidden();
	const links = page.locator("#nav-links a");
	expect(await links.count()).toBeGreaterThan(5);
	for (const l of await links.all()) await expect(l).toBeVisible();
	await ctx.close();
});

test("search: two quick queries leave results for the last query only", async ({ page, browser }) => {
	const q1 = "kubernetes", q2 = data.concepts[0].title;
	await page.goto("/search");
	const input = page.locator("#q");
	await input.fill(q1);
	await input.fill(q2);
	await expect(page.locator("#status")).toContainText(/result|Nothing/);
	await page.waitForTimeout(500);
	const hrefs = () => page.locator("#results a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
	const fast = await hrefs();
	const p2 = await browser.newPage({ baseURL: "http://127.0.0.1:4321" });
	await p2.goto("/search");
	await p2.locator("#q").fill(q2);
	await expect(p2.locator("#status")).toContainText(/result|Nothing/);
	await p2.waitForTimeout(500);
	const alone = await p2.locator("#results a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
	await p2.close();
	expect(alone.length).toBeGreaterThan(0);
	expect(fast).toEqual(alone);
});

test("stage page without JS: progress checkboxes are not visible", async ({ browser }) => {
	const ctx = await browser.newContext({ javaScriptEnabled: false });
	const page = await ctx.newPage();
	await page.goto(`/stages/${slugOf(data.stages[0].id)}`);
	const boxes = page.locator("input[data-progress-id]");
	expect(await boxes.count()).toBeGreaterThan(0);
	for (const b of await boxes.all()) await expect(b).toBeHidden();
	await ctx.close();
});

test("worker: fractional minutes in the URL are rejected", async ({ page }) => {
	await page.goto("/start/work?d=customer-support&t=0~daily~0.5~low~email");
	await hydrated(page);
	await expect(page.getByText("0.5 min")).toHaveCount(0);
	await expect(page.getByText(/0\.5/)).toHaveCount(0);
});

// ---- job map + live question ----
test("builder: the live question is asked and its answer reaches the URL", async ({ page }) => {
	await page.goto("/start/build");
	await hydrated(page);
	await btn(page, "Just an idea Nothing is built yet.").click();
	await next(page);
	for (const a of ["A few hundred", "No", "No", "Only things anyone can see", "In a web browser"]) {
		await btn(page, a).click();
		await next(page);
	}
	await expect(page.getByRole("heading", { name: "Does anything need to update live, like chat or a shared board?" })).toBeVisible();
	await btn(page, "Yes").click();
	await next(page);
	await expect(page.getByRole("heading", { name: "Does AI do part of the work inside it?" })).toBeVisible();
	await btn(page, "No").click();
	await next(page);
	await expect(page.getByRole("heading", { name: "The shape that fits" })).toBeVisible();
	expect(page.url()).toContain("live=yes");
});

const quadHeads: Record<string, string> = { "start-here": "Start here", "add-checks": "Add checks", "nice-to-have": "Nice to have", "keep-it-yours": "Keep it yours" };
const bigDom = data.domains.reduce((a, b) => (b.tasks.length > a.tasks.length ? b : a));
// Every task, with extremes so tasks land in different quadrants.
const mapUrl = `/start/work/map?d=${slugOf(bigDom.id)}&` + bigDom.tasks.map((_, i) => `t=${i}~${i % 2 ? "daily~240~low" : "rarely~15~high"}~`).join("&");

test("job map: every ticked task shown, grouped, level title next to reason, playbook link, axe, 375px", async ({ page, request }) => {
	await page.goto(mapUrl);
	await expect(page.getByRole("heading", { level: 1, name: "Your job map" })).toBeVisible();
	await expect(page.locator("[data-task-fit]")).toHaveCount(bigDom.tasks.length);
	const quads = await page.locator("section[data-quadrant]").evaluateAll((e) => e.map((x) => x.getAttribute("data-quadrant") ?? ""));
	expect(quads.length).toBeGreaterThanOrEqual(2);
	for (const q of quads) await expect(page.getByRole("heading", { level: 2, name: quadHeads[q] })).toBeVisible();
	for (const el of await page.locator("[data-task-fit]").all()) {
		const m = (await el.locator("[data-level-title]").innerText()).match(/Highest AI level that fits this task: (.+?) \(step (\d) of 6\)/);
		expect(levelTitles).toContain(m?.[1]);
		expect((await el.locator("[data-reason]").innerText()).length).toBeGreaterThan(10);
	}
	const links = await page.locator('main a[href^="/playbooks/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
	for (const h of links) expect((await request.get(h as string)).status()).toBe(200);
	await expect(page.locator("main h2").last()).toHaveText("What to do next");
	const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
	await page.setViewportSize({ width: 375, height: 800 });
	await page.goto(mapUrl);
	expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

test("job map: reached by click from the Work result and from /daily-work", async ({ page }) => {
	const dom = bigDom;
	await page.goto("/start/work");
	await hydrated(page);
	await page.getByRole("button", { name: dom.title }).first().click();
	await page.getByRole("button", { name: "Next" }).click();
	await page.getByRole("button", { name: dom.tasks[0].task, exact: true }).click();
	await page.getByRole("button", { name: "Next" }).click();
	await page.getByRole("button", { name: "Show my tasks" }).click();
	await page.getByRole("link", { name: "See your full job map" }).click();
	await expect(page.getByRole("heading", { level: 1, name: "Your job map" })).toBeVisible();
	await expect(page.locator("[data-task-fit]")).toHaveCount(1);
	await page.goto("/daily-work");
	await page.getByRole("link", { name: /See your full job map/ }).click();
	await expect(page).toHaveURL(/\/start\/work\/map$/);
});

test("job map: keyboard can reach the link from the Work result", async ({ page }) => {
	await page.goto(`/start/work?d=${slugOf(bigDom.id)}&t=0~daily~60~low~email`);
	await hydrated(page);
	const link = page.getByRole("link", { name: "See your full job map" });
	await expect(link).toBeVisible();
	for (let i = 0; i < 60; i++) {
		await page.keyboard.press("Tab");
		if (await link.evaluate((a) => a === document.activeElement)) break;
	}
	await expect(link).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("heading", { level: 1, name: "Your job map" })).toBeVisible();
});

for (const u of ["/start/work/map", "/start/work/map?d=nope&t=99~x~y~z", `/start/work/map?d=${slugOf(bigDom.id)}&t=abc&t=0~bad~0~worse~nope`]) {
	test(`job map: empty or invalid profile asks for the quiz: ${u}`, async ({ page }) => {
		await page.goto(u);
		await expect(page.getByText("Take the quiz first")).toBeVisible();
		await page.getByRole("link", { name: "Take the quiz" }).click();
		await expect(page).toHaveURL(/\/start\/work$/);
	});
}

// ---- workbook rework ----
test("builder: 7 core answers reach a shape; refine answers re-run the picker in place and update the URL", async ({ page }) => {
	await page.goto("/start/build?users=thousands&login=none&money=none&data=personal&phone=website&live=no&ai=none");
	await hydrated(page);
	await expect(page.locator("a:has([data-cost]) span.t").first()).toBeVisible();
	await expect(page.getByRole("heading", { name: "Improve this suggestion" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Things to add" })).toBeVisible(); // personal data (a core answer) adds constraints
	await btn(page, "Europe or the UK").click();
	await expect(page.getByText("Answered. The suggestion is updated.")).toBeVisible();
	expect(page.url()).toContain("region=eu-uk");
	await page.getByRole("button", { name: /Europe or the UK/ }).click(); // tap again clears
	expect(page.url()).not.toContain("region=");
});

test("check page: severity and lesson link are separated by spaces", async ({ page }) => {
	await page.goto("/checks/no-backups");
	await expect(page.locator("article")).toContainText(/How serious: \w+\. Part of the lesson \S/);
});
