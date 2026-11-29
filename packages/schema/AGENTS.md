# packages/schema

- One Zod schema per content type (`Concept`, `Check`, `Stage`, `Archetype`, `Playbook`), all
  strict: unknown frontmatter keys fail.
- `parseContent(raw)` picks the schema from the `id` prefix, then checks the body's `## `
  sections against `requiredSections` (exact names, exact order, none empty).
- Changing a schema or the required sections changes the content format: update
  docs/CONTENT_STYLE.md, the content files and a decision record in the same change.
- Every schema keeps one valid and one invalid fixture in `src/index.test.ts`.
