# UI rework: audit and directions (phase 1, no code changed)

> Decision 2026-12-05: the user chose direction **B. Workbook**, system fonts only. Built in phase 2; see DESIGN.md.
Method: taste-skill (`design-taste-frontend`), used as a method only. It is written for marketing sites
(photos, shader effects, hero dealers, a gate script). This site is a learning tool with quizzes, so I did
not run the dealers or the gate. I kept its rules that fit: one system, one idea per screen, equal edges,
real hover/press answers, one or two small "moments", no stock photos, no invented UI.
Audit run on `astro preview`, Chromium, 1280 and 375. Screenshots: `scratchpad/ui-audit/` (see end).
axe-core found 0 violations on all 17 pages tested at both sizes; the problems below are design and
copy-wiring, not automated a11y failures.

## Audit, ranked

1. **Nav wraps to 2 rows at 1280** (10 links + language, `Base.astro`). It eats ~100px, the brand sits alone
   above, and "Get my path" is first although it is a quiz, not a page. No hierarchy between main
   links and rarely-used ones (Glossary, AI ladder, Search).
2. **Wrong active nav state on the work track.** `/start/work` and `/start/work/map` highlight "Get my
   path" (build quiz) because the prefix `/start` is matched.
3. **Result page stacks badly** (`/start/build` result). Quiz title and intro stay above the result, "Your
   path" h2 touches them with no gap, and an empty result ("We cannot suggest a shape yet") has no button
   back to the questions (only far below, "Change my answers").
4. **Health result: severity pill sits inline with the title and wraps with it** (confirms the pilot
   note); every severity looks the same (grey-green pill), so Critical and Low read alike. The score is
   shown twice ("0" and "0 out of 100") and the box is the same calm green at score 0 as at 100.
5. **Health with unmatched text shows "100, In good shape"** when no known check was found. That is false
   reassurance for a worried user. The result needs a "we found nothing we know" state before a score.
   (Copy/engine band decision: needs your say, not only styling.)
6. **Builder quiz feels long and the shortcut is lost.** 11 steps; "Show my path now" is a third-rank
   ghost button under Back/Skip/Next, wraps to its own row at 375, and looks like the others. Step 1
   (free text) is a blank field with example pills that look like tags, not buttons. Step 1 idea text is
   not used in the result (pilot note).
7. **Missing spaces on check pages**: "How serious: High.Part of the lessonBackups and restore." Astro
   fragment strips the leading space in `pages/checks/[slug].astro` line 29. Real bug, visible on every
   check page, both languages.
8. **Every card looks the same.** Lesson lists, stages (8 identical white cards), next steps, checklist
   items. One card style, one weight, so nothing says "start here". "Draft" pill is repeated on every
   list card (noise); it should be one note per list plus the page-level label.
9. **Long pages have no wayfinding.** `/build-something` (9400px), `/daily-work` (10000px), playbooks
   (8000px): no section index, no sticky "next", no grouping header density. Checklists: 4 paragraphs of
   intro before the list, checkboxes (24px visual) drift left of cards and are not aligned to the first line.
10. **Tap targets are 44px, rule is 48px** (nav links `min-h-11`; Copy line / Back / Skip use 48 but
    inline links in cards do not). Mobile menu: links are tight, the active underline spans full width.
11. Focus ring is good (3px teal) but on the white card + teal border it merges with the hover border
    (hover and focus look the same). Hover states are border-colour only, no press feedback.
12. Contrast is fine (muted #4d5566 on #faf7f2 ~7:1; accent #0b5d56 ~8:1). Only risk: `text-sm` Draft pill
    (14px) on tint; fine today, watch it when colours change.
13. Typography: system font renders fine, but h1 text-4xl vs h2 text-3xl/2xl vs body 18px is the only
    scale; stage and step numbers have no visual weight. Vietnamese looks the same quality (system font
    covers it).
14. Empty states: job map ("Take the quiz first") is a boxed card with a text link, not a button.
    Search page is a bare input.
15. Footer: one disclaimer line; privacy note lives per page (good). No language switcher in the footer
    on phone (it is in the menu only).

## Constraints all directions meet

System font stack or a self-hosted OFL font with a Vietnamese subset; no CDN, no external images, no
photos (nothing honest to show; the product is text and tools); no inline `style=` in server HTML (colours
via Tailwind theme tokens, widths via classes; islands keep CSSOM styles); AA contrast; 48px targets;
`prefers-reduced-motion` kills the moments; Draft label, privacy notes, language switcher, "What to do
next" kept; copy changes plain, EN and VI via `i18n/*.ts`; no new dependency.

## Directions

Mocks (both screens per direction, annotated): `scratchpad/mock-A.png`, `mock-B.png`, `mock-C.png`
(+ `.html` source). They are layout mocks at reduced width with system fonts, not pixel specs.

### A. Calm Guide (recommended)
Keeps the locked look (warm paper, one teal, light only; DESIGN.md) and fixes structure.
- **Type:** system stack today. Optional, user decision: self-host Inter variable (OFL 1.1; the
  `latin` + `vietnamese` woff2 subsets, ~90KB) for tighter numerals and headings. Scale: 40/28/20/18.
- **Palette:** existing tokens plus a 4-step severity set (Critical #8f1d1d on #fbe3e3, High #7a4300 on
  #fdecd2, Medium #5a4d00 on #f4efc4, Low #3b4a5a on #eef1f4; all >= 7:1) shown as word + colour, not colour alone.
- **Layout:** one column, max-w-3xl for reading; 1 wider shell (max-w-5xl) for app screens (quiz,
  health, teams). Header: brand + 4 links (Get my path, Build, Daily work, Checklists) + "More" disclosure
  (Journey, Glossary, AI ladder, Health check, Search) + language pill; one row at 1280; Menu at <640.
- **Components:** Card (3 weights: plain, link, feature), Chip (severity, draft), StepCard for quiz,
  Stepper (11 dots, aria-current), ScoreRing, SectionIndex for long pages (in-page "On this page" list,
  no JS), Primary / Secondary / Quiet buttons with press state (translateY 1px).
- **Moments (CSS only, reduced-motion safe):** (1) quiz step slides 8px + fades in, progress dots fill;
  (2) health score ring draws once when the result appears.
- **Cost:** low to medium, no content change, no dependency.

### B. Workbook
A printed-guide feel: serif headings, rust accent, numbered stages, left rail on desktop.
- **Type:** headings Source Serif 4 variable (OFL, has Vietnamese; self-host latin + vietnamese ~120KB), body system.
- **Palette:** paper #f6f1e7, ink #231f1a, rust #7a2e12, rules instead of boxes.
- **Layout:** left rail (sections) on desktop, top bar on phone; checklist as ruled rows.
- **Moments:** stage numbers "stamp" in; score as a ruled report card.
- **Cost:** high. New nav pattern, every page template changes, and it changes the look the user locked.
  Warmer, more distinctive, but a bigger bet for a "calm" audience; serif at Vietnamese sizes needs checking.

### C. Toolkit
Modern app shell: icon rail, cool grey-blue, denser cards, status chips, quiz as two panes (question + live path preview).
- **Type:** system stack, tabular numerals.
- **Palette:** #f3f6f8 / #0a5d86 blue accent.
- **Layout:** sidebar on desktop, bottom/top bar on phone; tabs for Build/Daily track.
- **Moments:** live path preview updates as you answer; health bar fills.
- **Cost:** high. Feels like software, which can scare the worried non-developer; icons need a self-hosted set (more assets).
  Overrides the locked colour direction.

### Pick: A
It fixes issues 1-11 without changing what users already trust, is the smallest scope, and keeps every
hard constraint easy. B or C can still be layered later on A's component set.

## Rough scope for A
- `src/layouts/Base.astro`: header (4 + More disclosure with `<details>`, no JS needed), active-state fix
  (issue 2), footer language link, sticky top, 48px targets.
- `src/styles/global.css`: tokens (severity, radius, shadow-less elevation), type scale, press state, moments.
- `src/islands/ui.tsx`: Choice, Primary/Ghost/Quiet, Progress -> Stepper, Card variants, Chip (severity).
- `src/islands/BuilderStart.tsx`, `WorkStart.tsx`, `WorkMap.tsx`: step card layout, sticky action bar,
  "Show my path now" promoted (top-right link-button), result layout and empty result (issue 3, 6, 14).
- `src/islands/HealthCheck.tsx`: ScoreRing, severity chip on own line, no-match state (issue 4, 5).
- `src/components/`: Next.astro, LinkCard.astro, DraftLabel.astro (one per list), new Chip, SectionIndex.
- `src/pages/checks/[slug].astro` line 29 space bug (issue 7); checklists, build-something, daily-work,
  playbooks, concepts: list/section templates (issues 8, 9).
- `src/i18n/en.ts` + `vi.ts`: any new label ("More", "On this page", no-match text), typed.
- Tests: `apps/web/e2e/` is QA's: selectors on nav (10 links) and `data-*` hooks must stay; flag to QA.
- `DESIGN.md` updated at the end (tech-lead review per AGENTS.md).

## Needs your decision
1. Direction (A recommended).
2. Self-hosted font: keep system stack (no decision) or add Inter variable (OFL 1.1, free to self-host and
   redistribute, keep the licence file in `public/fonts/`). B would need Source Serif 4 (OFL 1.1).
3. Health "100 / In good shape" when nothing matched (issue 5): a score band/copy change touches
   `packages/engine` (health-core.ts) or can be handled in the page by showing "no known checks found"
   instead of a score. I prefer the page-level fix; say if the engine should change.
4. Quiz length: shorten 11 steps (content/engine change, not mine) or keep 11 and fix the UI only.
5. Whether to update the locked DESIGN.md (only needed for B/C or a new font).

## Screenshots
`scratchpad/ui-audit/*-d.png` (1280) and `*-m.png` (375): home, build, quiz1/quiz4/quizresult, work, workmap,
build-something, daily, concept, check, playbook, prelaunch, health (+ -empty, -result), stories, teams, journey,
search, vihome, viconcept; extra crops: `menu-open-m.png`, `buildsomething-top-m.png`, `prelaunch-top-m.png`.
Scratchpad = `/private/tmp/claude-501/-Users-jeremy-Projects-solo-vibe/4d2c6848-018e-4e19-a6f0-29384548f8bc/scratchpad/`.
