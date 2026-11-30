// Start Here: question wording, URL encoding and small display helpers. Rules (picker, task-fit) stay in the engine.
import type { TaskFitResult } from "@vibe-to-prod/engine/task-fit";
import { dataTools, type entryPoints, harmLevels, type PickerAnswers, type PickerQuestion, pickerQuestions, taskFrequencies } from "@vibe-to-prod/schema";

export type Where = (typeof entryPoints)[number];
export const wheres: { id: Where; label: string; note: string }[] = [
	{ id: "idea", label: "Just an idea", note: "Nothing is built yet." },
	{ id: "prototype", label: "A prototype", note: "It works on my computer or in a builder tool." },
	{ id: "live", label: "Already live", note: "Real people use it today." },
];

type Q = { id: PickerQuestion; ask: string; options: Record<string, string> };
/** The 9 questions we ask, in everyday words. Not asked: connects, budget, maintainer. */
export const builderQuestions: Q[] = [
	{ id: "audience", ask: "Who will use it?", options: { "just-me": "Just me", "my-team": "My team or company", public: "Anyone on the internet" } },
	{ id: "users", ask: "How many people at the start?", options: { "under-100": "Fewer than 100", hundreds: "A few hundred", thousands: "Thousands" } },
	{ id: "login", ask: "Do people sign in?", options: { none: "No", "one-role": "Yes, and everyone sees the same things", roles: "Yes, and different people see different things" } },
	{ id: "money", ask: "Will it take money?", options: { none: "No", "one-off": "Yes, one-off payments", subscriptions: "Yes, monthly or yearly plans", payouts: "Yes, and I pay other people out" } },
	{ id: "data", ask: "What information will it hold?", options: { public: "Only things anyone can see", personal: "Names, emails or addresses", sensitive: "Health, money or ID details" } },
	{ id: "region", ask: "Where are your users?", options: { "eu-uk": "Europe or the UK", us: "The United States", other: "Somewhere else", worldwide: "All over the world" } },
	{ id: "phone", ask: "How will people open it?", options: { website: "In a web browser", "app-store": "As an app from an app store", offline: "As an app that works offline" } },
	{ id: "live", ask: "Does anything need to update live, like chat or a shared board?", options: { no: "No", yes: "Yes" } },
	{ id: "ai", ask: "Does AI do part of the work inside it?", options: { none: "No", "call-model": "Yes, it writes or answers", "search-docs": "Yes, it answers from my own documents", acts: "Yes, it takes actions for people" } },
];

export const examples = ["a booking app for my salon", "a tool to track my team's tasks", "a store for my handmade candles", "a chat helper that answers customer questions"];

export interface BuilderProfile { where?: Where; answers: PickerAnswers }

export function encodeBuilder(p: BuilderProfile): string {
	const u = new URLSearchParams();
	if (p.where) u.set("s", p.where);
	for (const [k, v] of Object.entries(p.answers)) if (typeof v === "string") u.set(k, v);
	return u.toString();
}
/** Unknown keys and values are dropped, never trusted. */
export function decodeBuilder(search: string): BuilderProfile {
	const u = new URLSearchParams(search);
	const s = u.get("s");
	const answers: Record<string, string> = {};
	for (const q of builderQuestions) {
		const v = u.get(q.id);
		if (v && (pickerQuestions[q.id] as readonly string[]).includes(v)) answers[q.id] = v;
	}
	return { where: wheres.find((w) => w.id === s)?.id, answers: answers as PickerAnswers };
}

export type Frequency = (typeof taskFrequencies)[number];
export type Harm = (typeof harmLevels)[number];
export type Tool = (typeof dataTools)[number];
export interface WorkTask { i: number; frequency: Frequency; minutes: number; harm: Harm; tools: Tool[] }
export interface WorkProfile { domain?: string; tasks: WorkTask[] }

export const frequencyLabel: Record<Frequency, string> = { daily: "Every day", weekly: "Every week", monthly: "Every month", rarely: "Now and then" };
export const harmLabel: Record<Harm, string> = { low: "Easy to fix", medium: "Annoying, takes work to fix", high: "Costly or hard to undo" };
export const toolLabel: Record<Tool, string> = { email: "Email", calendar: "Calendar", documents: "Documents", spreadsheets: "Spreadsheets", crm: "Customer records (CRM)", helpdesk: "Help desk", chat: "Team chat", other: "Something else" };
export const minutesLabel = (m: number): string => (m >= 60 && m % 60 === 0 ? `${m / 60} hour${m === 60 ? "" : "s"}` : `${m} min`);

/** Profile in the URL: `d=<domain slug>` and one `t=<task index>~<frequency>~<minutes>~<harm>~<tool,tool>` per ticked task. No free text. */
export function encodeWork(p: WorkProfile): string {
	const u = new URLSearchParams();
	if (p.domain) u.set("d", p.domain);
	for (const t of p.tasks) u.append("t", [t.i, t.frequency, t.minutes, t.harm, t.tools.join(",")].join("~"));
	return u.toString();
}
export function decodeWork(search: string, taskCount: number): WorkProfile {
	const u = new URLSearchParams(search);
	const tasks: WorkTask[] = [];
	for (const raw of u.getAll("t")) {
		const [i, frequency, minutes, harm, tools = ""] = raw.split("~");
		const idx = Number(i);
		const min = Number(minutes);
		if (!Number.isInteger(idx) || idx < 0 || idx >= taskCount || tasks.some((t) => t.i === idx)) continue;
		if (!(taskFrequencies as readonly string[]).includes(frequency) || !(harmLevels as readonly string[]).includes(harm)) continue;
		if (!(Number.isInteger(min) && min > 0 && min <= 1440)) continue;
		const ts = tools.split(",").filter((x): x is Tool => (dataTools as readonly string[]).includes(x));
		tasks.push({ i: idx, frequency: frequency as Frequency, minutes: min, harm: harm as Harm, tools: [...new Set(ts)] });
	}
	return { domain: u.get("d") ?? undefined, tasks };
}

/** Quadrant names on the Work result and job map (decision 0003 names) and one plain line each. */
export const quadrantHeading: Record<TaskFitResult["quadrant"], { title: string; note: string }> = {
	"start-here": { title: "Start here", note: "Often done, safe to hand over. The biggest win." },
	"add-checks": { title: "Add checks", note: "Worth handing over, but look at every result first." },
	"nice-to-have": { title: "Nice to have", note: "Safe, but it does not take much of your time." },
	"keep-it-yours": { title: "Keep it yours", note: "Risky or rare. Keep these in your own hands for now." },
};

export const costRange = (c: { min_usd: number; max_usd: number }): string => `$${c.min_usd} to $${c.max_usd} a month`;
export const COST_NOTE = "rough range, check current prices";

export const INSTALL = "/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe";
