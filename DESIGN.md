# Design

Direction: **Workbook**. Chosen by the user on 2026-12-05 (replaces the earlier locked "keep the current look"). A printed-guide feel: serif headings, rust accent, a left rail, ruled rows. Light only. System fonts only: no font files, no CDN. Rationale and the other options: docs/ui/rework-directions.md.

## Color (apps/web/src/styles/global.css)
- paper #f6f1e7 page; card #fffdf8; ink #231f1a text; muted #51493f secondary text
- line #d9cfbd rules and borders; accent #7a2e12 rust (links, primary buttons, focus ring, active nav spine); tint #f0e3d2 (hover, selected, notes); press #e6d3b8 (pressed)
- Severity chips (word + colour, never colour alone): critical #8f1d1d on #fbe3e3, high #7a3d00 on #fde8c8, medium #5a4d00 on #f3edbd, low #33414f on #e6ebef
- Health bands: needs work #8f1d1d on #fbe3e3, getting there #7a3d00 on #fde8c8, good #1d5c2e on #e2f0e4
- No dark mode. All pairs are AA (axe runs in e2e on every page).

## Type
- Headings: system serif stack `ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Noto Serif", Georgia, "Times New Roman", serif`. Each face covers Vietnamese letters with stacked marks (checked on macOS; Windows and Android rely on Palatino Linotype, Georgia and Noto Serif, which include Vietnamese).
- Body and UI: system sans stack. Body 1.125rem, line-height 1.6. Headings bold, balanced, line-height 1.2 (h1 1.25 for Vietnamese marks). h1 text-4xl, h2 text-2xl. Prose max 65ch.

## Layout
- From 1024px: a 17rem left rail (the `<header>`, sticky, full height) holds the brand, five main links, a "More" label with four lesser links under it (two lists; "More" is the visible name of the second list for screen readers, not a disclosure: every link is always visible), and the language link. Content column max-w-3xl.
- Under 1024px: a top bar with the brand and a Menu button; the same links open below it. Without JavaScript every link stays visible.
- Lists of links are ruled rows (`.rows` + `.link-card`): a rule between rows, tint on hover, no box per item. Boxed things are for one thing: `.feature` (full rust border: primary choices), `.box` (forms, results), `.note` (Draft note).
- Link and button targets are at least 48px tall. Nothing sets inline `style`.

## Components
- Next (components/Next.astro): "What to do next", ruled rows under a heavy rule; closes every content page.
- PageIndex: "On this page" jump links on long pages (lessons, playbooks, daily work, build something).
- DraftLabel: `tag` is a quiet inline "Draft" marker in list rows; without `tag` it is the full page-level note. Both are words.
- CopyPrompt: "Tell your agent" `.feature` box with a primary copy button and a polite status line.
- Quiz (islands/ui.tsx): Choice (border + tint + check mark), segmented progress (one segment per step), Primary / Ghost / Quiet buttons, Sev chip.
- Builder quiz: "where are you" plus 7 core questions (users, login, money, data, phone, live, ai); audience, region and the idea text are "Improve this suggestion" on the result and re-run the picker in place.
- Health: score ring plus band words, severity chip on its own line above each step; no score when no known check was found.

## Focus and motion
- 3px rust focus ring with 3px offset. Hover fills with tint, press nudges 1px and darkens, focus is the ring: three different cues.
- Two small moments, both off under `prefers-reduced-motion`: a quiz step slides in 8px; the health ring draws once.
