// Health score: turns a pasted review or ship-check report into a rough score and next steps.
// The rule lives in health-core.ts (no imports); this file adds the Zod check (decision 0008).
import { HealthData as HealthDataSchema, type Lang, type Severity } from "@vibe-to-prod/schema";
import { type HealthCheck, type HealthConcept, type HealthData, type HealthResult, type HealthSeverity, healthChecked } from "./health-core.js";

export { type HealthBand, type HealthCheck, type HealthConcept, type HealthData, type HealthResult, type HealthSeverity, healthBand, healthPoints, healthSeverities, maxReportLength } from "./health-core.js";

// The core keeps its own copy of the severity list; this fails the typecheck if it drifts from the schema.
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const inStep: Same<HealthSeverity, (typeof Severity)["options"][number]> = true;
void inStep;

/**
 * Pure and deterministic. Throws a TypeError when `text` is not a string and a ZodError when `data` is malformed.
 * `data` is our own content (check ids, severities, titles), never the user's text.
 * `lang` only changes the band label and step lines; the score and order are the same.
 */
export function health<C extends HealthCheck, K extends HealthConcept>(text: string, data: HealthData<C, K>, lang: Lang = "en"): HealthResult<C, K> {
  if (typeof text !== "string") throw new TypeError("the report must be text");
  HealthDataSchema.parse(data);
  return healthChecked(text, data, lang);
}
