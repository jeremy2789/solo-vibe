# packages/build

Compiles `content/` into every output. `pnpm build` (or `pnpm --filter @vibe-to-prod/build build`)
runs `tsc`, then `node dist/cli.js`, which exits 1 on any content error.

## Outputs

| Output | Path | Read by |
| --- | --- | --- |
| Web content | `packages/build/dist/data/content.json` | `apps/web` |
| Vietnamese web content | `packages/build/dist/data/content.vi.json` | `apps/web` (`/vi/`) |
| MCP index (lessons incl. stories, checks, checklists, picker data, level titles) | `packages/build/dist/data/mcp-index.json` | `apps/mcp` |
| Skills | `plugin/skills/` (wiped and rewritten each build) | agents |

Do not hand-edit any of them. `dist/` is gitignored; `plugin/skills/` is committed and CI fails
if it is out of date.

## Web content (for apps/web)

Add `"@vibe-to-prod/build": "workspace:*"` to the web app's dependencies (Turborepo then builds
content first), and import:

```ts
import type { WebContent } from "@vibe-to-prod/build";
import content from "@vibe-to-prod/build/content.json" with { type: "json" };
const data = content as WebContent;
```

Shape (`WebContent` in `src/index.ts`; lists sorted by `id`, except `stages` and `levels` sorted by
`order` and `constraints` in file order; dates are `YYYY-MM-DD` strings). Every entry from a
Markdown file also carries `review: "draft" | "reviewed"` (shown as `Review` below); show the Draft
label when it is `"draft"`:

```ts
{
  concepts: Array<{
    id: "concept/secrets"; title: string; review: Review; summary: string; stage: StageSlug;
    level: "beginner" | "intermediate" | "advanced"; related: string[]; last_reviewed: string;
    sections: { heading: string; markdown: string }[];   // In plain words … Tell your agent
  }>;
  checks: Array<{
    id: "check/secrets-in-repo"; title: string; review: Review; severity: "critical" | "high" | "medium" | "low";
    stage: StageSlug; detect: { script: string } | { guidance: true }; concept: string;
    last_reviewed: string; sections: Section[];          // What's wrong … Tell your agent
  }>;
  playbooks: Array<{
    id: "playbook/…"; title: string; review: Review; summary: string; domain: string; role: string; task: string;
    ladder_level: 1-6; inputs: string[]; tools_needed: string[]; time_saved: string;
    last_reviewed: string; sections: Section[];          // When to use … Tell your agent, Last step: human check
  }>;
  stages: Array<{   // 8, sorted by order 1-8; id is stage/<StageSlug>
    id: "stage/setup"; title: string; review: Review; last_reviewed: string; order: number;
    question: string; output: string; concepts: string[]; decisions: string[]; checklist: string[];
    entry_for?: ("idea" | "prototype" | "live")[];      // where a builder starts; each value on exactly one stage
    sections: Section[];                                 // free-form (today: "In plain words")
  }>;
  archetypes: Array<{
    id: "archetype/static-site"; title: string; review: Review; last_reviewed: string;
    summary: string; example: string; order: number;     // order breaks picker ties (lower wins)
    match: Array<{ when: Partial<Record<PickerQuestion, string[]>>; points: number; because: string }>;
    stack_tiers: Record<"simplest" | "standard" | "custom", {
      summary: string; parts: Array<{ what: string; examples: string[] }>;  // examples: vendor ids
      monthly_cost: { min_usd: number; max_usd: number };
    }>;
    monthly_cost: { min_usd: number; max_usd: number };  // derived: simplest-to-standard range, not in content
    outgrow_signals: string[]; sections: Section[];
  }>;
  decisions: Array<{
    id: "decision/…"; title: string; review: Review; last_reviewed: string; stage: StageSlug;
    question: string; options: Array<{ name: string; good_for: string; watch_out: string }>;
    criteria: string[]; safe_default: string; revisit_when: string[]; sections: Section[];
  }>;
  levels: Array<{   // AI ladder, 6, sorted by order 1-6
    id: "level/ask"; title: string; review: Review; last_reviewed: string; order: number;
    what_it_is: string; good_for: string; example: string; risks: string[];
    tools: string[];                                     // vendor ids
    sections: Section[];
  }>;
  domains: Array<{
    id: "domain/customer-support"; title: string; review: Review; last_reviewed: string;
    summary: string; roles: string[];
    tasks: Array<{ task: string; frequency: "daily" | "weekly" | "monthly" | "rarely"; minutes: number; playbook?: "playbook/…" }>;
    data_cautions: string[]; expert_reviewer: string | null; sections: Section[];
  }>;
  checklists: Array<{
    id: "checklist/pre-launch"; title: string; review: Review; last_reviewed: string;
    summary: string; when: string;                       // when: one sentence, when to run it
    items: Array<{ id: "check/…" | "concept/…"; title: string; severity: Severity; ask?: string; href: string }>;
    sections: Section[];                                 // In plain words
  }>;  // resolved once in the build: items in file order; a check item's severity comes from its check;
       // `ask` only on concept items (concept-only until decision pages exist); href: /checks/… or /concepts/…
  vendors: Array<{ id: "vendor/stripe"; name: string; url: string; what: string }>;  // content/vendors.yaml
  stories: Array<{   // failure stories: illustrative composites, never a named real case; label them so
    id: "story/leaked-api-key"; title: string; review: Review; last_reviewed: string;
    summary: string; checks: string[]; concepts: string[];  // checks: 1+ check ids; concepts: read next
    sections: Section[];                                 // What happened, What it cost, The lesson, Tell your agent
  }>;
  constraints: Array<{ id: string; label: string; when: When; because: string }>; // content/picker-rules.yaml
}
```

## Vietnamese content (for apps/web, decision 0007)

```ts
import type { WebContentVi } from "@vibe-to-prod/build";
import vi from "@vibe-to-prod/build/content.vi.json" with { type: "json" };
const data = vi as WebContentVi;
```

`WebContentVi` is the `WebContent` shape plus `headings`. Every entry has every English entry's
fields and `lang: "vi" | "en"`: `"en"` means not translated yet, so the entry is the English one
(show the "Not translated yet" note). `review` is the Vietnamese file's own (show the Vietnamese
Draft label when `"draft"`). Lists hold the same ids in the same order as `content.json`.
Checklists, archetype costs and the glossary already use Vietnamese text where it exists. Site
links in section Markdown and checklist `href`s already point under `/vi/` (relative links stay
relative). Section `heading` stays English; show `headings[heading]` (English heading →
Vietnamese label, from `viHeadings` in `@vibe-to-prod/schema`), falling back to the heading.
Engine reason lines in Vietnamese: pass `"vi"` as the last argument to `pick` (with this file's
`{ archetypes, constraints }`), `taskFit` and `shipVerdict`.

Glossary: there is no glossary type. Build it from `concepts` (`title` + `summary`).
Picker and task-fit: `pick(answers, data)` from `@vibe-to-prod/engine/picker` takes `data` as is
(it reads `archetypes` and `constraints`) and returns `best: null` when no archetype scores above
0 (show "answer more questions", not a shape); `taskFit(task)` from `@vibe-to-prod/engine/task-fit`
returns a `levelId` that matches a `levels[].id` and a `reason` line to show as is. Show every
cost as a "rough range, check current prices". Look up vendor ids in `vendors`.
Health score: `health(report, { checks: data.checks, concepts: data.concepts }, lang)` from
`@vibe-to-prod/engine/health` (entries pass through whole, so each step keeps its `title`). Run it
in the browser only; never send, store or render the pasted report.

`StageSlug` is one of `idea, requirements, system-design, setup, build, ship, operate, evolve`.
Section `markdown` is raw Markdown (lists, tables, inline code); the web app renders it.
The URL slug of an item is the part of `id` after `/`.
Every concept, check and playbook has a `Tell your agent` section: the copy-ready prompt, wrapped
in quote marks, paragraphs split by a blank line (single line breaks are source wraps). For a
playbook it is the copy-paste version for assistants without skills, and it sits just before
`Last step: human check`, so find it by heading, not by position.

## Rules
- Keep `compile()` pure; file I/O stays in `loadContent` and `cli.ts`.
- Per-file rules (schema, folder matches type, id matches file name, so ids are unique) live in
  `loadContent`; it also reads the two YAML data files `content/vendors.yaml` and
  `content/picker-rules.yaml`. Cross-file rules (links resolve, including playbook domains, story checks and concepts, stage
  decisions and every `vendor/…` id; a starter task's `playbook` is in the same domain; scripted checks exist; playbook slugs do not take a core
  skill name; one picker constraint id has one label; each stage entry point `idea`, `prototype`,
  `live` is on exactly one stage; every checklist item exists, every check is on a checklist and
  `checklist/pre-launch`, `monthly-maintenance` and `before-handoff` exist) live in `crossCheck`. Each rule has a test.
- Content lint lives in `src/lint.ts` (pure; `cli.ts` passes the web page files from
  `apps/web/src/pages`, so turbo lists that folder as a build input): `readingErrors` (Flesch-Kincaid
  grade per Markdown file over `maxGrade` = 9, any sentence over `maxWords` = 25) and `linkErrors`
  (body links must match a page route or be https; an id in backticks, `` `concept/secrets` ``, must exist; external links are never
  fetched). The CLI fails on them like schema errors; `lint.test.ts` runs them on real content.
- Translations live in `src/translate.ts`: `loadTranslations` reads `content/vi/` with the same
  `readFiles` as English, then per file `nonTextErrors` (every value outside `textFields[type]`
  and `ownFields` equals the English file) and `sectionErrors` (same `## ` headings in order, same
  link targets and backticked text per section, every heading has a `viHeadings` label), and the
  cross-file rules on the merged set. `viContent` builds `content.vi.json`. Vietnamese lint:
  `viReadingErrors` (no sentence over `maxViSyllables` = 40) and `linkErrors(items, pages, vi)`
  against the English pages; no Flesch-Kincaid. `translate.test.ts` covers each rule.
- The CLI prints "N files still draft". Only a person changes `review: draft` to `reviewed`.
- Skill text templates live in `src/skills.ts`; every generated `.md` and `.js` carries the GENERATED marker.
- Core skills: `explain`, `review`, `start`, `plan`, `find-tasks`, `ship-check`, `maintain`, `handoff`, `make-playbook` (`coreSkills`; a playbook can't
  take these names). Playbooks stay flat, one skill per slug, with `metadata.domain` (decision 0005).
- `compile(items, scripts, agentsTemplate)`: `scripts` are engine `dist/` files keyed by their path
  under `plugin/skills/` (`cli.ts` lists them per skill; each skill folder gets its own copy and a
  `package.json`); `agentsTemplate` is `templates/AGENTS.md`, wrapped into `start/references/`.
- `make-playbook` has no script: it writes the user's skill with the agent's file tool. Its
  references (AI ladder, template, an example built from `playbook/write-an-sop`) come from content.
- Checklist skills share `checklistFiles` in `skills.ts` (the list and its check cards per folder).
  `maintain` runs `checklist/monthly-maintenance` with its own scanner copy and `vibe-maintain.js`,
  which `cli.ts` copies from the engine's `vibe-ship.js` (same rule, no new script), reading its
  own `maintain/scripts/ship-data.json`. `handoff` uses `checklist/before-handoff` as a reference
  only: no script, file tool only. Both copy the concept cards they point at from `explain`.
- Data files beside the scripts: `review/scripts/scan-data.json`, `start/scripts/picker-data.json`
  (questions, archetype rules, constraints), `find-tasks/scripts/task-fit-data.json` (allowed
  inputs, level titles), `ship-check/scripts/ship-data.json` (pre-launch items with title and
  severity, statuses) plus its own `scan-data.json`. `resolveChecklist` resolves each checklist once in `compile` (titles,
  severities, card links); the web, MCP and `ship-data.json` all read `web.checklists`. `plugin.test.ts` runs the generated scripts and expects the engine's output.
- Every cost a skill shows says "rough range, check current prices" (`costNote`), and every level
  number the build writes has its title next to it.
