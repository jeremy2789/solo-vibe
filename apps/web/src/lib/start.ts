// Start Here: question wording, URL encoding and small display helpers. Rules (picker, task-fit) stay in the engine.
import type { Dict } from "../i18n";
import { dataTools, type entryPoints, harmLevels, type PickerAnswers, type PickerQuestion, pickerQuestions, taskFrequencies } from "@vibe-to-prod/schema";

export type Where = (typeof entryPoints)[number];
export const whereIds: Where[] = ["idea", "prototype", "live"];
export const wheres = (t: Dict): { id: Where; label: string; note: string }[] => whereIds.map((id) => ({ id, ...t.builder.wheres[id] }));

/**
 * The 9 questions we know, in everyday words. Not asked: connects, budget, maintainer. Wording lives in the dictionaries.
 * Old links carry all 9 answers, so decoding reads all 9.
 */
export const builderQuestionIds: PickerQuestion[] = ["audience", "users", "login", "money", "data", "region", "phone", "live", "ai"];
/**
 * The quiz asks 7 core questions. They are enough for every archetype to win (packages/build/src/index.test.ts pins it),
 * and "data" is core because it drives the encryption, privacy, data-region, backup and sign-in constraints.
 * The other 2 (audience, region) sit on the result page under "Improve this suggestion".
 */
export const coreQuestionIds: PickerQuestion[] = ["users", "login", "money", "data", "phone", "live", "ai"];
export const refineQuestionIds: PickerQuestion[] = builderQuestionIds.filter((id) => !coreQuestionIds.includes(id));
export const builderQuestions = (t: Dict, ids: PickerQuestion[] = builderQuestionIds): { id: PickerQuestion; ask: string; options: Record<string, string> }[] =>
	ids.map((id) => ({ id, ...t.builder.questions[id as keyof Dict["builder"]["questions"]] }));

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
	for (const id of builderQuestionIds) {
		const v = u.get(id);
		if (v && (pickerQuestions[id] as readonly string[]).includes(v)) answers[id] = v;
	}
	return { where: whereIds.find((w) => w === s), answers: answers as PickerAnswers };
}

export type Frequency = (typeof taskFrequencies)[number];
export type Harm = (typeof harmLevels)[number];
export type Tool = (typeof dataTools)[number];
export interface WorkTask { i: number; frequency: Frequency; minutes: number; harm: Harm; tools: Tool[] }
export interface WorkProfile { domain?: string; tasks: WorkTask[] }

export const minutesLabel = (m: number, t: Dict): string => (m >= 60 && m % 60 === 0 ? t.minutes.hours(m / 60) : t.minutes.min(m));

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

export const costRange = (c: { min_usd: number; max_usd: number }, t: Dict): string => t.cost.range(c.min_usd, c.max_usd);

export const INSTALL = "/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe";
