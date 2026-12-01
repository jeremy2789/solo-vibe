# packages/schema

- One Zod schema per content type (`Concept`, `Check`, `Stage`, `Decision`, `Archetype`,
  `Playbook`, `Domain`, `Level`, `Checklist`, `Story`), all strict: unknown frontmatter keys fail. Every type requires
  `review: draft | reviewed`; agents only ever write `draft`.
- Data files: `VendorFile` (content/vendors.yaml) and `PickerRules` (content/picker-rules.yaml),
  parsed with `parseYamlFile`. Engine inputs live here too: `HealthData` (known checks with severity and concepts; extra fields pass), `PickerAnswers` (the 12 questions in
  `pickerQuestions`), `When`, `TaskFitInput`, `ShipAnswers` (item id → `pass | fail | unsure`). Archetype match rules and picker rules use `When`,
  so a typo in a question or answer fails the build.
- `parseContent(raw)` picks the schema from the `id` prefix, then checks the body's `## `
  sections against `requiredSections` (exact names, exact order, none empty).
- Translations (decision 0007) use the same schemas. `langs`/`Lang` and `viHeadings` (the
  Vietnamese label for every fixed `## ` heading) live here; a new heading in English content
  needs a label (a build test checks).
- Changing a schema or the required sections changes the content format: update
  docs/CONTENT_STYLE.md, the content files and a decision record in the same change.
- Every schema keeps one valid and one invalid fixture in `src/index.test.ts`.
