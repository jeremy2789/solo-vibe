// Task-fit rules on input that is already checked. Type imports only, so the compiled file has no
// imports at all: the build copies it into the plugin's find-tasks skill as is.
import type { levelSlugs as schemaLevelSlugs, TaskFitInput } from "@vibe-to-prod/schema";

/** Working days and weeks in a month; "rarely" is about once a quarter. */
export const runsPerMonth = { daily: 20, weekly: 4, monthly: 1, rarely: 0.25 } as const;
/** An hour a month or more counts as a real time saving. */
export const highTimeMinutes = 60;
// A copy, since this file can't import values; `satisfies` fails the typecheck if it drifts from the schema.
const levelSlugs = ["ask", "assist-with-files", "playbook", "agent-that-acts", "scheduled-agent", "build-a-tool"] as const satisfies typeof schemaLevelSlugs;

export type Quadrant = "start-here" | "add-checks" | "nice-to-have" | "keep-it-yours";
export type LadderLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface TaskFitResult {
  minutesPerMonth: number;
  timeSaved: "high" | "low";
  quadrant: Quadrant;
  /** The highest level that fits; for a risky task it is a ceiling, not a target. */
  level: LadderLevel;
  levelId: `level/${(typeof levelSlugs)[number]}`;
  /** One plain line per quadrant: what handing it over costs, choice left to you. Web and plugin show this. */
  reason: string;
  /** One plain line on what that level gives this task. */
  why: string;
}

const reason: Record<Quadrant, (level: LadderLevel) => string> = {
  "start-here": (n) => `It saves real time and a mistake is easy to fix, so it is a good first task to hand over. If you do, level ${n} fits.`,
  "add-checks": (n) => `It saves real time but a mistake is costly, so hand it over only with checks in place. If you do, stop at level ${n} and check each result.`,
  "nice-to-have": (n) => `It saves little time and a mistake is easy to fix, so handing it over is a small win, not a must. If you do, level ${n} is enough.`,
  "keep-it-yours": (n) => `It saves little time and a mistake is costly, so it is fine to keep doing it yourself. If you hand it over, stop at level ${n}.`,
};

// Describes the level, never tells you to use it: the quadrant reason decides whether to hand over.
const why: Record<LadderLevel, string> = {
  1: "It doesn't repeat often and you can paste in what it needs, so a chat assistant is enough.",
  2: "It doesn't repeat often but the data sits in your tools, so an assistant that reads your files is enough.",
  3: "It repeats, so a saved playbook gives the same result each time.",
  4: "It repeats and pulls from several tools, so an agent can do the steps while you approve each one.",
  5: "It repeats, uses your tools and mistakes are cheap, so it can run by itself on a schedule.",
  6: "It takes an hour or more every day, so a small tool made for the job will serve you better.",
};
/** High harm stops at a playbook. Medium harm needs no cap: its rule branch tops out at 4. */
const highHarmCap = 3;
const capWhy = "A mistake here is costly, so go no further than a playbook: the AI drafts and you check every result.";

/** `taskFit` without the Zod check: the caller has already validated `t`. */
export function taskFitChecked(t: TaskFitInput): TaskFitResult {
  const minutesPerMonth = t.minutes * runsPerMonth[t.frequency];
  const timeSaved = minutesPerMonth >= highTimeMinutes ? "high" : "low";
  const risky = t.harm !== "low";
  const quadrant: Quadrant =
    timeSaved === "high" ? (risky ? "add-checks" : "start-here") : risky ? "keep-it-yours" : "nice-to-have";

  const repeats = t.frequency === "daily" || t.frequency === "weekly";
  const tools = t.data_tools?.length ?? 0;
  let level: LadderLevel;
  if (!repeats) level = tools > 0 ? 2 : 1;
  else if (tools === 0) level = 3;
  else if (t.harm === "low") level = t.frequency === "daily" && t.minutes >= 60 ? 6 : 5;
  else level = tools >= 2 ? 4 : 3;

  let line = why[level];
  if (t.harm === "high" && level > highHarmCap) {
    level = highHarmCap;
    line = capWhy;
  }
  return {
    minutesPerMonth,
    timeSaved,
    quadrant,
    level,
    levelId: `level/${levelSlugs[level - 1] ?? "ask"}`,
    reason: reason[quadrant](level),
    why: line,
  };
}

const quadrantOrder: Record<Quadrant, number> = { "start-here": 0, "add-checks": 1, "nice-to-have": 2, "keep-it-yours": 3 };

/**
 * Best tasks to hand over first: Start here, then Add checks, Nice to have, Keep it yours; inside a
 * quadrant, more minutes a month first. Ties keep input order (the sort is stable). Returns at most
 * `n`; extra fields on each item pass through, so callers can carry their own task data.
 */
export function rankTasks<T extends Pick<TaskFitResult, "quadrant" | "minutesPerMonth">>(results: readonly T[], n = results.length): T[] {
  return [...results]
    .sort((a, b) => quadrantOrder[a.quadrant] - quadrantOrder[b.quadrant] || b.minutesPerMonth - a.minutesPerMonth)
    .slice(0, Math.max(0, n));
}
