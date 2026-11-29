// System design picker: rules, not an AI guess. Pure and deterministic: same answers, same result.
import { type Archetype, type ConstraintRule, PickerAnswers, type When } from "@vibe-to-prod/schema";

export interface PickerData {
  archetypes: Pick<Archetype, "id" | "title" | "order" | "match">[];
  constraints: ConstraintRule[];
}

export interface ArchetypeMatch {
  id: string;
  title: string;
  score: number;
  /** One sentence per rule that fired, biggest effect first. */
  reasons: string[];
}

export interface Constraint {
  id: string;
  label: string;
  /** "We suggest <label> because <why>." One per rule that added it. */
  reasons: string[];
}

export interface PickerResult {
  /** null when no archetype scores above 0 (no answers, or no rule fired): ask more questions. */
  best: ArchetypeMatch | null;
  /** null when `best` is null or there is only one archetype. */
  runnerUp: ArchetypeMatch | null;
  /** In the order the rules file lists them. */
  constraints: Constraint[];
}

/** True when, for every question `when` names, the answer is one of its values. Unanswered never matches. */
export function fires(when: When, answers: PickerAnswers): boolean {
  const got = answers as Record<string, string | string[] | undefined>;
  return Object.entries(when).every(([question, values]) => {
    const answer = got[question];
    if (answer === undefined || values === undefined) return false;
    return (Array.isArray(answer) ? answer : [answer]).some((a) => (values as readonly string[]).includes(a));
  });
}

function score(a: PickerData["archetypes"][number], answers: PickerAnswers): ArchetypeMatch {
  // Stable sort keeps content order among rules with the same weight.
  const hit = a.match.filter((r) => fires(r.when, answers)).sort((x, y) => Math.abs(y.points) - Math.abs(x.points));
  return {
    id: a.id,
    title: a.title,
    score: hit.reduce((sum, r) => sum + r.points, 0),
    reasons: hit.map((r) => `${r.points > 0 ? "Fits" : "Fits less well"} because ${r.because}.`),
  };
}

/**
 * Picks the best archetype and a runner-up, and lists the constraints the answers add.
 * Ties: higher score, then lower `order` (the simpler shape), then id. Throws on invalid answers.
 * `best` is null when the top score is 0 or less, so an empty intake never suggests a shape.
 */
export function pick(answers: PickerAnswers, data: PickerData): PickerResult {
  const a = PickerAnswers.parse(answers);
  if (data.archetypes.length === 0) throw new Error("pick needs at least one archetype");
  const order = new Map(data.archetypes.map((x) => [x.id, x.order]));
  const ranked = data.archetypes
    .map((x) => score(x, a))
    .sort((x, y) => y.score - x.score || (order.get(x.id) ?? 0) - (order.get(y.id) ?? 0) || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  const constraints = new Map<string, Constraint>();
  for (const r of data.constraints) {
    if (!fires(r.when, a)) continue;
    const c = constraints.get(r.id) ?? { id: r.id, label: r.label, reasons: [] };
    const reason = `We suggest ${r.label} because ${r.because}.`;
    if (!c.reasons.includes(reason)) c.reasons.push(reason);
    constraints.set(r.id, c);
  }
  const top = ranked[0];
  const fit = top !== undefined && top.score > 0;
  return { best: fit ? top : null, runnerUp: fit ? (ranked[1] ?? null) : null, constraints: [...constraints.values()] };
}
