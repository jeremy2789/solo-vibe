// System design picker rules on answers that are already checked. Type imports only, so the compiled
// file has no imports at all: the build copies it into the plugin's start skill as is.
import type { Archetype, ConstraintRule, Lang, PickerAnswers, When } from "@vibe-to-prod/schema";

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

// Reason lines per language. `because` and `label` come from content in the same language.
const phrases: Record<Lang, { fits: (because: string) => string; fitsLess: (because: string) => string; suggest: (label: string, because: string) => string }> = {
  en: {
    fits: (b) => `Fits because ${b}.`,
    fitsLess: (b) => `Fits less well because ${b}.`,
    suggest: (l, b) => `We suggest ${l} because ${b}.`,
  },
  vi: {
    fits: (b) => `Phù hợp vì ${b}.`,
    fitsLess: (b) => `Kém phù hợp hơn vì ${b}.`,
    suggest: (l, b) => `Chúng tôi gợi ý ${l} vì ${b}.`,
  },
};

function score(a: PickerData["archetypes"][number], answers: PickerAnswers, lang: Lang): ArchetypeMatch {
  // Stable sort keeps content order among rules with the same weight.
  const hit = a.match.filter((r) => fires(r.when, answers)).sort((x, y) => Math.abs(y.points) - Math.abs(x.points));
  return {
    id: a.id,
    title: a.title,
    score: hit.reduce((sum, r) => sum + r.points, 0),
    reasons: hit.map((r) => (r.points > 0 ? phrases[lang].fits(r.because) : phrases[lang].fitsLess(r.because))),
  };
}

/** `pick` without the Zod check: the caller has already validated `answers`. `lang` only changes the reason lines. */
export function pickChecked(a: PickerAnswers, data: PickerData, lang: Lang = "en"): PickerResult {
  if (data.archetypes.length === 0) throw new Error("pick needs at least one archetype");
  const order = new Map(data.archetypes.map((x) => [x.id, x.order]));
  const ranked = data.archetypes
    .map((x) => score(x, a, lang))
    .sort((x, y) => y.score - x.score || (order.get(x.id) ?? 0) - (order.get(y.id) ?? 0) || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  const constraints = new Map<string, Constraint>();
  for (const r of data.constraints) {
    if (!fires(r.when, a)) continue;
    const c = constraints.get(r.id) ?? { id: r.id, label: r.label, reasons: [] };
    const reason = phrases[lang].suggest(r.label, r.because);
    if (!c.reasons.includes(reason)) c.reasons.push(reason);
    constraints.set(r.id, c);
  }
  const top = ranked[0];
  const fit = top !== undefined && top.score > 0;
  return { best: fit ? top : null, runnerUp: fit ? (ranked[1] ?? null) : null, constraints: [...constraints.values()] };
}
