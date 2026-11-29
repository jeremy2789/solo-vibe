// Task-fit check: places a work task by time saved vs harm if wrong, and suggests an AI ladder level.
import { levelSlugs, TaskFitInput } from "@vibe-to-prod/schema";

/** Working days and weeks in a month; "rarely" is about once a quarter. */
export const runsPerMonth = { daily: 20, weekly: 4, monthly: 1, rarely: 0.25 } as const;
/** An hour a month or more counts as a real time saving. */
export const highTimeMinutes = 60;

export type Quadrant = "start-here" | "add-checks" | "nice-to-have" | "keep-it-yours";
export type LadderLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface TaskFitResult {
  minutesPerMonth: number;
  timeSaved: "high" | "low";
  quadrant: Quadrant;
  level: LadderLevel;
  levelId: `level/${(typeof levelSlugs)[number]}`;
  /** One plain line on why this level. */
  why: string;
}

const why: Record<LadderLevel, string> = {
  1: "It happens rarely and you can paste in what it needs, so a chat assistant is enough.",
  2: "It happens rarely but the data sits in your tools, so connect the assistant to your files.",
  3: "It repeats, so save the steps as a playbook and get the same result each time.",
  4: "It repeats and pulls from several tools, so an agent can do the steps while you approve them.",
  5: "It repeats, uses your tools and mistakes are cheap, so it can run by itself on a schedule.",
  6: "It takes an hour or more every day, so a small tool made for the job will serve you better.",
};
const capWhy = {
  high: "A mistake here is costly, so stop at a playbook: the AI drafts and you check every result.",
  medium: "A mistake here reaches other people, so keep approving each step yourself.",
} as const;
const cap = { low: 6, medium: 4, high: 3 } as const;

/** Pure and deterministic. Throws a ZodError on invalid input. */
export function taskFit(input: TaskFitInput): TaskFitResult {
  const t = TaskFitInput.parse(input);
  const minutesPerMonth = t.minutes * runsPerMonth[t.frequency];
  const timeSaved = minutesPerMonth >= highTimeMinutes ? "high" : "low";
  const risky = t.harm !== "low";
  const quadrant: Quadrant =
    timeSaved === "high" ? (risky ? "add-checks" : "start-here") : risky ? "keep-it-yours" : "nice-to-have";

  const repeats = t.frequency === "daily" || t.frequency === "weekly";
  const tools = t.data_tools.length;
  let level: LadderLevel;
  if (!repeats) level = tools > 0 ? 2 : 1;
  else if (tools === 0) level = 3;
  else if (t.harm === "low") level = t.frequency === "daily" && t.minutes >= 60 ? 6 : 5;
  else level = tools >= 2 ? 4 : 3;

  let line = why[level];
  if (t.harm !== "low" && level > cap[t.harm]) {
    level = cap[t.harm];
    line = capWhy[t.harm];
  }
  return { minutesPerMonth, timeSaved, quadrant, level, levelId: `level/${levelSlugs[level - 1] ?? "ask"}`, why: line };
}
