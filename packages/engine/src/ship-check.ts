// Ship check: turns pass / fail / unsure answers on a checklist into a go/no-go verdict.
// The rule lives in ship-check-core.ts (no imports, shipped in the plugin); this file adds the Zod check.
import { type Lang, type Severity, ShipAnswers, type shipStatuses } from "@vibe-to-prod/schema";
import { type ShipItem, type ShipResult, type ShipSeverity, type ShipStatus, shipVerdictChecked } from "./ship-check-core.js";

export { severities, type ShipItem, type ShipResult, type ShipResultItem, type ShipSeverity, type ShipStatus, type ShipVerdict } from "./ship-check-core.js";

// The core keeps its own copies of these types; this fails the typecheck if they drift from the schema.
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const inStep: [Same<ShipSeverity, (typeof Severity)["options"][number]>, Same<ShipStatus, (typeof shipStatuses)[number]>] = [true, true];
void inStep;

/**
 * Pure and deterministic. Throws a ZodError on invalid answers, and an Error when they don't cover exactly the items.
 * `lang` only changes the reason lines; the verdict and order are the same.
 */
export function shipVerdict<T extends ShipItem>(answers: ShipAnswers, items: readonly T[], lang: Lang = "en"): ShipResult<T> {
  return shipVerdictChecked(ShipAnswers.parse(answers), items, lang);
}
