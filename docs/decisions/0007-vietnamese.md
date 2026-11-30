# 0007: Vietnamese

- Status: accepted (approved by the user and the tech lead, 2026-12-01)
- Date: 2026-11-30

## Question
V0.2 Step 4 puts the whole website in Vietnamese. How are translations stored and checked, and
how does Vietnamese reach the pages and the engine's reason lines without changing English?

## Decision
- **URLs.** English stays at `/`. Vietnamese is at `/vi/` plus the same path
  (`/vi/concepts/secrets`). Slugs stay English, so a page and its translation share one id.
- **Files.** `content/vi/<type folder>/<same file name>.md`, plus `content/vi/picker-rules.yaml`
  (and `vendors.yaml` if vendor descriptions are ever translated). A translation is a copy of the
  English file. Any other file or folder in `content/vi/` fails the build.
- **What translators change.** Only the text fields listed per type in `textFields`
  (`packages/build/src/translate.ts`), such as `title`, `summary`, `options[].good_for`,
  `items[].ask`, and the body prose, the "Tell your agent" prompt included. Each file also has its
  own `review` and `last_reviewed`.
- **What they keep.** Every other value must equal the English file: ids, enums, numbers,
  booleans, vendor ids, URLs, list lengths and keys. In the body: the `## ` headings (names and
  order, in English), every link target, every `` `backticked` `` text and every fenced code
  block, verbatim, in each section.
  The build compares the two files field by field and names the file and field that differ.
  An explicit field list is easy to test; a test fails if a new prose field is not on it.
- **Lint.** Flesch-Kincaid is English-only, so it is not run on Vietnamese. Instead no sentence
  may have more than 40 syllables (space-separated tokens; Vietnamese writes one syllable per
  token). A 25-word English sentence comes out at about 35 to 40 Vietnamese syllables, so this
  keeps the English ceiling. Links and backticked ids must resolve, as in English.
- **Output.** `content.json` is unchanged. `content.vi.json` has the same shape
  (`WebContentVi`); every entry has `lang: "vi"` or, when it is not translated yet, the English
  entry with `lang: "en"` (the page shows a "Not translated yet" note). Checklists, archetype
  costs and the glossary are built from the merged set, so they use Vietnamese text wherever it
  exists. Site links in bodies and checklist `href`s point under `/vi/`; translators keep the
  English targets and the build rewrites them. `headings` maps each fixed English `## ` heading
  to its Vietnamese label (`viHeadings` in `packages/schema`); section data keeps the English
  heading, so code that finds "Tell your agent" by name still works.
- **Engine text.** `pick`, `taskFit` and `shipVerdict` (and their `…Checked` cores) take an
  optional last argument `lang`, `"en"` by default. Only the reason lines change; ids, scores,
  levels and verdicts are the same in both languages, and English output is byte-identical.
  The phrase tables sit in the import-free core files, so the plugin's copied scripts still run
  with no imports and keep printing English.
- **Plugin and MCP stay English** (user decision). Agents read English well, skill names and
  prompts are tuned in English, and one language keeps the plugin small. A Vietnamese reader can
  still ask their agent to answer in Vietnamese.
- **Draft label.** Every translation starts as `review: draft`. The site shows a Vietnamese Draft
  label on a Vietnamese page until a Vietnamese speaker checks it and a person sets `reviewed`.
- **Web routing.** One page file serves both languages: a small integration in
  `apps/web/astro.config.mjs` adds every page again at `/vi/…` (`injectRoute`), and the page reads its
  language from the URL. No copied pages, and the language choice is never stored.

## Why not
- **Translating ids or slugs:** two ids for one page breaks links, ticks and the engine.
- **Translating headings in the file:** the schema and the web find sections by English name.
- **A translation service at build time:** needs a key and gives text no person checked.
