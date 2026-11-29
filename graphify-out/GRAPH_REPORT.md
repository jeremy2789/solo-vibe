# Graph Report - solo-vibe  (2026-11-29)

## Corpus Check
- 108 files · ~28,333 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .example 2, .css 1)

## Summary
- 702 nodes · 775 edges · 74 communities (55 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Development plan: idea-to-production guide for vibe coders
- Vibe to Prod — idea-to-production guide for vibe coders
- scan.ts
- schema/src/index.ts
- package.json
- mcp/package.json
- server.ts
- steps
- schema/package.json
- biome.json
- engine/package.json
- compilerOptions
- Contributor Covenant Code of Conduct
- tasks
- Meeting notes to action items
- Reply to a customer in our tone
- plugin.json
- mcp/tsconfig.json
- engine/tsconfig.json
- schema/tsconfig.json
- meeting-notes-to-action-items.md
- reply-to-customer-in-our-tone.md
- Login and access rules (authentication and authorization)
- Backups and restore
- Deployment (putting your app online)
- Version control (Git)
- Database or API open to anyone
- mcp/tsconfig.check.json
- checks/open-database.md
- concepts/authentication.md
- concepts/backups.md
- concepts/deployment.md
- concepts/version-control.md
- 0001: Stack and repo tooling
- engine/tsconfig.check.json
- schema/tsconfig.check.json
- No version control or no .gitignore
- Secrets in your code or a .env file saved to git
- checks/no-gitignore.md
- checks/secrets-in-repo.md
- Explain
- Review
- Security
- templates/AGENTS.md
- clean-app/package.json
- leaky-app/package.json
- billing.js
- clean-app/config.js
- leaky-app/config.js
- scripts/package.json
- mcp/AGENTS.md
- evals/README.md
- clean-app/db.js
- leaky-app/db.js
- engine/AGENTS.md
- plugin/README.md
- pnpm-workspace.yaml
- web/package.json
- content.ts
- Best practices
- Product
- Design
- web/tsconfig.json
- 0002: Copy-paste prompt on every playbook
- clean-lookalikes/package.json
- leaky-nested/package.json
- client.js
- web/AGENTS.md
- auth.js

## God Nodes (most connected - your core abstractions)
1. `Development plan: idea-to-production guide for vibe coders` - 20 edges
2. `compilerOptions` - 15 edges
3. `Meeting notes to action items` - 11 edges
4. `Reply to a customer in our tone` - 11 edges
5. `slug()` - 9 edges
6. `Best practices` - 9 edges
7. `Contributor Covenant Code of Conduct` - 8 edges
8. `Product` - 8 edges
9. `Content style guide` - 8 edges
10. `scripts` - 7 edges

## Surprising Connections (you probably didn't know these)
- `packages/schema` --references--> `Concept`  [INFERRED]
  packages/schema/AGENTS.md → packages/schema/src/index.ts
- `packages/schema` --references--> `Check`  [INFERRED]
  packages/schema/AGENTS.md → packages/schema/src/index.ts
- `packages/schema` --references--> `Stage`  [INFERRED]
  packages/schema/AGENTS.md → packages/schema/src/index.ts
- `packages/schema` --references--> `Archetype`  [INFERRED]
  packages/schema/AGENTS.md → packages/schema/src/index.ts
- `packages/schema` --references--> `Playbook`  [INFERRED]
  packages/schema/AGENTS.md → packages/schema/src/index.ts

## Import Cycles
- None detected.

## Communities (74 total, 19 thin omitted)

### Community 0 - "Development plan: idea-to-production guide for vibe coders"
Cohesion: 0.10
Nodes (20): Agent plugin, Build track: 8 stages from idea to long-run operation, Content model, Decisions before starting, Development plan: idea-to-production guide for vibe coders, First two weeks, How it fits together, Open-source setup (+12 more)

### Community 1 - "Vibe to Prod — idea-to-production guide for vibe coders"
Cohesion: 0.20
Nodes (9): Agents, API keys and secrets, Architecture in one breath, CodeGraph, Commands, graphify, Rules, Rules for agents (+1 more)

### Community 2 - "scan.ts"
Cohesion: 0.08
Nodes (27): cases, root, hasGitAbove(), readRepo(), skipDirs, Finding, isIgnored(), RepoFile (+19 more)

### Community 3 - "schema/src/index.ts"
Cohesion: 0.12
Nodes (21): packages/schema, Archetype, base, Check, Concept, ContentError, ContentItem, ContentType (+13 more)

### Community 4 - "package.json"
Cohesion: 0.10
Nodes (24): devDependencies, @biomejs/biome@2.6.9, @changesets/cli@3.1.0, turbo@2.11.13, @types/node@^22.0.0, typescript@7.0.2, vitest@5.1.2, engines (+16 more)

### Community 5 - "mcp/package.json"
Cohesion: 0.11
Nodes (20): bin, vibe-to-prod-mcp, dependencies, @modelcontextprotocol/sdk@1.32.2, zod@4.6.7, description, devDependencies, @vibe-to-prod/build@workspace:* (+12 more)

### Community 6 - "server.ts"
Cohesion: 0.22
Nodes (11): index, createServer(), json(), readOnly, count(), getCheck(), getCheckInput, listChecks() (+3 more)

### Community 7 - "steps"
Cohesion: 0.10
Nodes (19): runs-on, steps, env, ASTRO_TELEMETRY_DISABLED, jobs, check, name, permissions (+11 more)

### Community 8 - "schema/package.json"
Cohesion: 0.12
Nodes (17): dependencies, yaml@2.9.1, zod@4.6.7, description, exports, files, zod, license (+9 more)

### Community 9 - "biome.json"
Cohesion: 0.11
Nodes (18): assist, enabled, css, parser, files, includes, formatter, enabled (+10 more)

### Community 10 - "engine/package.json"
Cohesion: 0.12
Nodes (15): description, exports, ./read-repo, files, license, name, private, default (+7 more)

### Community 11 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, exactOptionalPropertyTypes, module, moduleResolution, noUncheckedIndexedAccess, noUnusedLocals, noUnusedParameters (+7 more)

### Community 12 - "Contributor Covenant Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 13 - "tasks"
Cohesion: 0.10
Nodes (19): dependsOn, inputs, outputs, globalPassThroughEnv, $schema, tasks, build, test (+11 more)

### Community 14 - "Meeting notes to action items"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Meeting notes to action items, Output format, Review checklist, Safety, Steps (+3 more)

### Community 15 - "Reply to a customer in our tone"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Reply to a customer in our tone, Review checklist, Safety, Steps (+3 more)

### Community 16 - "plugin.json"
Cohesion: 0.20
Nodes (9): author, name, description, keywords, license, name, repository, $schema (+1 more)

### Community 17 - "mcp/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 18 - "engine/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 19 - "schema/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 20 - "meeting-notes-to-action-items.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 21 - "reply-to-customer-in-our-tone.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 22 - "Login and access rules (authentication and authorization)"
Cohesion: 0.29
Nodes (6): In plain words, Login and access rules (authentication and authorization), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 23 - "Backups and restore"
Cohesion: 0.29
Nodes (6): Backups and restore, In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 24 - "Deployment (putting your app online)"
Cohesion: 0.29
Nodes (6): Deployment (putting your app online), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 25 - "Version control (Git)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, Version control (Git), What goes wrong without it, Why it matters, Your decision

### Community 26 - "Database or API open to anyone"
Cohesion: 0.29
Nodes (6): Database or API open to anyone, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 27 - "mcp/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 28 - "checks/open-database.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 29 - "concepts/authentication.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 30 - "concepts/backups.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 31 - "concepts/deployment.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 32 - "concepts/version-control.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 33 - "0001: Stack and repo tooling"
Cohesion: 0.33
Nodes (5): 0001: Stack and repo tooling, Decision, Question, Safe default and trade-offs, When to revisit

### Community 34 - "engine/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 35 - "schema/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 36 - "No version control or no .gitignore"
Cohesion: 0.33
Nodes (5): How to fix, No version control or no .gitignore, Tell your agent, What's wrong, Why it matters

### Community 37 - "Secrets in your code or a .env file saved to git"
Cohesion: 0.33
Nodes (5): How to fix, Secrets in your code or a .env file saved to git, Tell your agent, What's wrong, Why it matters

### Community 38 - "checks/no-gitignore.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 39 - "checks/secrets-in-repo.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 40 - "Explain"
Cohesion: 0.40
Nodes (4): Cards, Explain, How to explain, Safety

### Community 41 - "Review"
Cohesion: 0.40
Nodes (4): Checks, Review, Safety, Steps

### Community 42 - "Security"
Cohesion: 0.40
Nodes (4): Reporting a problem, Security, What we promise, Wrong security advice

### Community 43 - "templates/AGENTS.md"
Cohesion: 0.40
Nodes (3): About this project, Commands, Rules

### Community 44 - "clean-app/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

### Community 45 - "leaky-app/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (39): allPaths, data, Item, pages, dependencies, astro@6.4.8, marked@18.3.0, tailwindcss@4.3.5 (+31 more)

### Community 62 - "content.ts"
Cohesion: 0.08
Nodes (32): paras, Props, Props, cur(), on(), Props, conceptByCheck(), data (+24 more)

### Community 63 - "Best practices"
Cohesion: 0.05
Nodes (33): Contributing, Pull requests, Ways to help, Writing code, Writing content, 1. Token-saving toolchain (every session, every agent), 2. One source, three outputs, 3. Content (+25 more)

### Community 64 - "Product"
Cohesion: 0.22
Nodes (8): Anti-references, Principles (from docs/PLAN.md), Product, Product purpose, Register, Tone, Users, UX rules

### Community 65 - "Design"
Cohesion: 0.29
Nodes (6): Color (apps/web/src/styles/global.css), Components, Design, Focus and motion, Layout, Type

### Community 67 - "web/tsconfig.json"
Cohesion: 0.40
Nodes (4): exclude, extends, include, astro/tsconfigs/strict

### Community 68 - "0002: Copy-paste prompt on every playbook"
Cohesion: 0.33
Nodes (5): 0002: Copy-paste prompt on every playbook, Decision, Question, Revisit when, Trade-offs

### Community 69 - "clean-lookalikes/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

### Community 70 - "leaky-nested/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

## Knowledge Gaps
- **7 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `astro/tsconfigs/strict`, `./tsconfig.json`, `../../tsconfig.base.json` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 463 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `marked` connect `web/package.json` to `content.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `astro/tsconfigs/strict` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Development plan: idea-to-production guide for vibe coders` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `@modelcontextprotocol/sdk` connect `mcp/package.json` to `server.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `scan.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07505285412262157 - nodes in this community are weakly interconnected._
- **Why does `yaml` connect `schema/package.json` to `schema/src/index.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `schema/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._