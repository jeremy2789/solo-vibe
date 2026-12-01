// The health score for a pasted review or ship-check report (decision 0008). Type imports only, so
// the compiled file has no imports; health.ts adds the Zod check for web and MCP.
import type { Lang } from "@vibe-to-prod/schema";

export const healthSeverities = ["critical", "high", "medium", "low"] as const;
export type HealthSeverity = (typeof healthSeverities)[number];
export type HealthBand = "needs-work" | "getting-there" | "good";

/** A check the score knows. Extra fields (title, href…) pass through to the step. */
export interface HealthCheck {
  id: string;
  severity: HealthSeverity;
}
/** A concept the report may name. It costs no points; it is listed to read next. */
export interface HealthConcept {
  id: string;
}

export interface HealthData<C extends HealthCheck = HealthCheck, K extends HealthConcept = HealthConcept> {
  checks: readonly C[];
  concepts: readonly K[];
}

export interface HealthResult<C extends HealthCheck = HealthCheck, K extends HealthConcept = HealthConcept> {
  /** 0 to 100: 100 minus the points of every check found, never below 0. */
  score: number;
  band: HealthBand;
  /** The band in words, in `lang`. */
  label: string;
  /** Every known id found, each once, in the order it first appears in the text. */
  found: string[];
  /** Found checks, worst first; data order within a severity. */
  steps: (C & { points: number; line: string })[];
  /** Found concepts, in data order. */
  readNext: K[];
}

/** Points off per check found. Same table as decision 0008. */
export const healthPoints: Record<HealthSeverity, number> = { critical: 40, high: 20, medium: 10, low: 5 };
/** Longest text read; the rest is ignored, so a huge paste cannot freeze the page. */
export const maxReportLength = 100_000;

const phrases: Record<Lang, { band: Record<HealthBand, string>; line: Record<HealthSeverity, string> }> = {
  en: {
    band: { "needs-work": "Needs work now", "getting-there": "Getting there", good: "In good shape" },
    line: {
      critical: "Critical: fix this first, before anything else.",
      high: "High: fix this before you launch.",
      medium: "Medium: fix this soon.",
      low: "Low: fix this when you can.",
    },
  },
  vi: {
    band: { "needs-work": "Cần sửa ngay", "getting-there": "Sắp ổn rồi", good: "Đang ổn" },
    line: {
      critical: "Nghiêm trọng: hãy sửa mục này trước tiên.",
      high: "Cao: hãy sửa mục này trước khi ra mắt.",
      medium: "Trung bình: hãy sửa mục này sớm.",
      low: "Thấp: hãy sửa mục này khi có thể.",
    },
  },
};

// One flat character class, no nesting: linear time on any input. The lookbehind skips a match
// inside a longer word or path ("precheck/x", "src/check/x").
const idPattern = /(?<![A-Za-z0-9/_-])(?:check|concept)\/[a-z0-9-]+/g;

/** Band for a score: needs work under 50, getting there 50 to 79, good from 80. */
export function healthBand(score: number): HealthBand {
  return score < 50 ? "needs-work" : score < 80 ? "getting-there" : "good";
}

/**
 * Same text and data, same result. The text is untrusted: only its first `maxReportLength`
 * characters are read, it is only matched against known ids and never run or rendered.
 * Unknown ids are ignored; each known id counts once. Only checks cost points.
 */
export function healthChecked<C extends HealthCheck, K extends HealthConcept>(text: string, data: HealthData<C, K>, lang: Lang = "en"): HealthResult<C, K> {
  const known = new Set([...data.checks, ...data.concepts].map((x) => x.id));
  const found = new Set<string>();
  for (const m of text.slice(0, maxReportLength).matchAll(idPattern)) {
    // Trim trailing hyphens ("check/x-") with an index loop: a regex here could go quadratic.
    let end = m[0].length;
    while (m[0][end - 1] === "-") end--;
    const id = m[0].slice(0, end);
    if (known.has(id)) found.add(id);
  }
  const p = phrases[lang];
  const steps = data.checks
    .filter((c) => found.has(c.id))
    .map((c) => ({ ...c, points: healthPoints[c.severity], line: p.line[c.severity] }))
    .sort((a, b) => healthSeverities.indexOf(a.severity) - healthSeverities.indexOf(b.severity)); // stable: keeps data order
  const score = Math.max(0, 100 - steps.reduce((n, s) => n + s.points, 0));
  const band = healthBand(score);
  return { score, band, label: p.band[band], found: [...found], steps, readNext: data.concepts.filter((k) => found.has(k.id)) };
}
