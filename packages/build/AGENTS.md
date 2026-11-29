# packages/build

Compiles `content/` into every output. `pnpm build` (or `pnpm --filter @vibe-to-prod/build build`)
runs `tsc`, then `node dist/cli.js`, which exits 1 on any content error.

## Outputs

| Output | Path | Read by |
| --- | --- | --- |
| Web content | `packages/build/dist/data/content.json` | `apps/web` |
| MCP index | `packages/build/dist/data/mcp-index.json` | `apps/mcp` |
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

Shape (`WebContent` in `src/index.ts`; every list sorted by `id`; dates are `YYYY-MM-DD` strings):

```ts
{
  concepts: Array<{
    id: "concept/secrets"; title: string; summary: string; stage: StageSlug;
    level: "beginner" | "intermediate" | "advanced"; related: string[]; last_reviewed: string;
    sections: { heading: string; markdown: string }[];   // In plain words … Tell your agent
  }>;
  checks: Array<{
    id: "check/secrets-in-repo"; title: string; severity: "critical" | "high" | "medium" | "low";
    stage: StageSlug; detect: { script: string } | { guidance: true }; concept: string;
    last_reviewed: string; sections: Section[];          // What's wrong … Tell your agent
  }>;
  playbooks: Array<{
    id: "playbook/…"; title: string; summary: string; domain: string; role: string; task: string;
    ladder_level: 1-6; inputs: string[]; tools_needed: string[]; time_saved: string;
    last_reviewed: string; sections: Section[];          // When to use … Tell your agent, Last step: human check
  }>;
  stages: [];       // schema ready, no content yet
  archetypes: [];   // schema ready, no content yet
}
```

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
  `loadContent`. Cross-file rules (links resolve, scripted checks exist, playbook slugs do not
  take a core skill name) live in `crossCheck`. Each rule has a test.
- Skill text templates live in `src/skills.ts`; every generated `.md` and `.js` carries the GENERATED marker.
