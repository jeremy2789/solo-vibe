// System design picker: rules, not an AI guess. Pure and deterministic: same answers, same result.
// The rules live in picker-core.ts (no imports, shipped in the plugin); this file adds the Zod check.
import { type Lang, PickerAnswers } from "@vibe-to-prod/schema";
import { type PickerData, type PickerResult, pickChecked } from "./picker-core.js";

export { type ArchetypeMatch, type Constraint, fires, type PickerData, type PickerResult } from "./picker-core.js";

/**
 * Picks the best archetype and a runner-up, and lists the constraints the answers add.
 * Ties: higher score, then lower `order` (the simpler shape), then id. Throws on invalid answers.
 * `best` is null when the top score is 0 or less, so an empty intake never suggests a shape.
 * `lang` picks the language of the reason lines (pass Vietnamese `data` with "vi"); the result is the same.
 */
export function pick(answers: PickerAnswers, data: PickerData, lang: Lang = "en"): PickerResult {
  return pickChecked(PickerAnswers.parse(answers), data, lang);
}
