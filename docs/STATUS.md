# Status

Last updated: 2026-12-01. Plan: [PLAN.md](PLAN.md); release plan: [V0.3.md](V0.3.md) (earlier: [V0.2.md](V0.2.md), [V0.1.md](V0.1.md)).

## v0.3 progress
- Step 1 `maintain` ("Monthly check-up") and `handoff` ("I'm hiring a developer") skills.
  `maintain` runs `monthly-maintenance` through its own scanner copy and `vibe-maintain.js` (the
  ship-check script and rule, unchanged): Fix now / Fix soon / Healthy, plus a restore test and a
  cost review. `handoff` has no script: drafts README.md, docs/ARCHITECTURE.md and setup steps
  with the file tool, key names only, and ends with the accounts to keep in the user's name.
- Step 2 backend (decision 0008, accepted): `Story` content type (`content/stories/`, sections
  What happened, What it cost, The lesson, Tell your agent; at least one check each). Six draft
  stories, each labelled an example built from common cases. Build: `web.stories`, links
  checked, MCP `search_lessons` returns them (type `story`). Engine: `health(text, data, lang?)`
  (pure core `health-core.ts`): checks found in a pasted report score from 100 (critical 40,
  high 20, medium 10, low 5, floor 0), band, next steps worst first, concepts as read next.
  Web: `/health` and the story pages are live.
- Step 3 content: `domain/teaching-and-training` and `domain/small-business-and-retail`, 5
  playbooks each (8 domains, 40 playbooks in all), English and Vietnamese, all `review: draft`,
  `expert_reviewer: null`. Learner data stays out (placeholders, teacher decides every grade);
  prices, orders, refunds and review replies stay with a person. New terms in the word list.
- Step 2 Vietnamese: the six stories in `content/vi/stories/`, `review: draft`.
- Step 4 backend: engine `@vibe-to-prod/engine/team-log` (pure core `team-log-core.ts`, schema
  `TeamLogEntry`): `teamTotals` (total, per playbook most minutes first, per month newest
  first), `toCsv` (`playbook,date,minutes`) and `parseLog` for the browser-stored log. Unknown
  playbook ids, impossible dates and minutes outside 1..1440 are dropped; 10,000 entries at most.
  Web: `/teams` page is live.

- Release prep 0.3.0: MCP changeset and CHANGELOG, plugin manifests and marketplace at 0.3.0,
  docs/releases/0.3.0.md. Usability: tester kit in docs/usability/; an AI pilot walk-through ran
  and is labelled as a pilot, not the gate. Pilot fixes: Health check in the nav, home doors go
  straight to their quizzes, level labels say which fact they show, favicon, and the review,
  ship-check and maintain reports point to the Health check page. 0.3.0 is released without the
  5-tester round, by user decision (2026-12-01); the round is owed before v0.4 starts.
- Website hosting: `apps/web` on Cloudflare Workers static assets (worker `vibe-to-prod`,
  `apps/web/wrangler.jsonc`), address https://vibe-to-prod.jeremy2789.workers.dev. CSP as a
  per-page `<meta>` with Astro's script and style hashes (`security.csp`), other headers in
  `public/_headers`, 404 page in both languages. CI job `deploy-web` deploys like `deploy-mcp`:
  push to `main` after `check`, only when the site changes, waiting for approval in the
  `cloudflare` environment. Live since 2026-12-01 (first deploy approved by the user). The
  review, ship-check and maintain reports now give the Health check address.

## v0.2 progress
- Step 1 archetypes: 4 more (`marketplace`, `mobile-app`, `realtime-app`, `content-site`), 10 in
  all, `review: draft`. `order` renumbered so simpler shapes win ties (content site 2, after the
  static site). A `packages/build` test pins one full web-intake answer set per archetype (each
  wins outright) the two ties settled by
  `order`, and app-store + live, where the phone answer decides.
- Step 1 Work domains: `domain/sales`, `domain/hr-and-recruiting` and
  `domain/finance-and-accounting`, 5 playbooks each (6 domains, 30 playbooks in all). All
  `review: draft` with `expert_reviewer: null`. HR and finance playbooks draft only: people decide
  hiring, pay, ratings, approvals and payments. No code change: web, MCP and `find-tasks` read
  the domains from the build.
- Step 1 job map: `/start/work/map` shows every ticked task by quadrant, from the same URL
  profile as `/start/work`. The builder quiz now asks the `live` question, so the
  realtime app shape can win. (2026-12-05: the quiz asks 7 core questions plus "where you are"; audience and region are optional refine answers on the result page. All 9 answers still work in old links.)

- Step 2 hosted MCP: `apps/mcp/src/worker.ts` (Hono on Cloudflare Workers, worker
  `vibe-to-prod-mcp`) serves the same 5 read-only tools over stateless Streamable HTTP at `/mcp`;
  `GET /` is a plain-text page. 64 KB body cap, JSON-RPC errors, security headers, no logging,
  no telemetry. npm package unchanged. CI job `deploy-mcp` deploys on push to `main` after
  `check`, waiting for approval in the `cloudflare` environment; its actions are SHA-pinned. Live
  since 2026-11-30 at https://vibe-to-prod-mcp.jeremy2789.workers.dev/mcp (first deploy approved by
  the user; smoke test: initialize, 5 tools, search, picker, 413, parse error, security headers).
  User steps left: move both secrets into the `cloudflare` environment and delete the repository
  copies; limit the environment to `main`.
- Step 3 `make-playbook` skill: interviews the user, writes their own playbook skill (7 sections,
  file tool only, asks before overwriting, placeholders for personal data); template, example and
  AI ladder references generated from content.

- Step 3 checklists and `ship-check` (web pages `/checklists` and `/checklists/<slug>`, ticks stored per list):
  `Checklist` content type (`content/checklists/`, decision 0006, accepted): `pre-launch` (12
  items), `security` (8), `before-handoff` (9), `monthly-maintenance` (8), all `review: draft`.
  The build checks every item id exists, every check is on a checklist and `pre-launch` exists.
  Engine: `shipVerdict` (pure core `ship-check-core.ts`): Not yet / Go, after these fixes / Go.
  Plugin: `ship-check` ("Can I launch?") runs its own copy of the scanner, asks before going
  online, and passes the answers to `vibe-ship.js`. MCP: read-only `get_checklist` (6 tools).

- Step 4 Vietnamese (decision 0007): the whole website at `/vi/…` with a language switcher (URL
  only, nothing stored). 116 content files in `content/vi/`, agent-translated, all `review: draft`,
  terms unified in the word list (docs/CONTENT_STYLE.md). The build checks every non-text value,
  heading, link, backticked text and code fence against English; Vietnamese sentences are capped at
  40 syllables. `content.vi.json` falls back to English per item. Engine reason lines in Vietnamese
  (same results). Plugin and MCP stay English. Start-again button on each checklist.
- Release prep: 0.2.0 (MCP changeset and CHANGELOG, plugin manifests, docs/releases/0.2.0.md).
  Expert-review issue drafts in docs/expert-review.md, waiting for the user's approval.

## v0.1 progress
- M1 content model and engine: done and committed, including the tech-lead fix round, decision
  0003 accepted.
  - Schemas: `review: draft | reviewed` on every type; new stage, decision, domain and AI level
    types; archetype gets match rules, three stack tiers, cost ranges and outgrow signals; vendor
    and picker-rule data files. Glossary comes from concept cards, not a new type.
  - Content: 8 stages, 6 AI levels, 3 domains, 6 archetypes, 1 decision guide, `vendors.yaml`,
    `picker-rules.yaml`. All 36 files are `review: draft`.
  - Engine: `pick` (system design picker) and `taskFit` (task-fit check), rule-based and
    deterministic; see decision 0003.
  - Build: content.json gains `decisions`, `levels`, `domains`, `vendors`, `constraints` and
    filled `stages` and `archetypes`; the build prints how many files are still draft.
  - Web: the Draft label on pages; QA done.
- M2 and M3 (content and checks): done and committed.
  - Fix round: the scanner's regexes and `.gitignore` matcher no longer slow down on hostile input
    (1 MB lines scan in milliseconds; time-bound tests). `no-error-tracking` skips static sites
    with no server code and frameworks with their own error log (listed in `vendors.yaml`);
    `no-auth-payment-tests` skips `public/`, `static/` and `.min.js` files. No product names in
    content text; playbook and concept sentences are 25 words or fewer.
  - Evals: 18 of 18 seeded mistakes caught, 0 false alarms on 7 clean controls (static site,
    Rails-style and Django-style apps added; before the fix they raised 4).

- M4 agent plugin skills: done and committed. Decision 0005 accepted.
  - New skills `start` (brief, requirement profile, picker, decision record with costs as "rough
    range, check current prices" and the archetype's draft state, AGENTS.md; asks before
    overwriting), `plan` and `find-tasks` (job map, task-fit per task with the level title next
    to every reason, playbook per task). `review` reports severity first with what, why, how
    bad, how to fix, concept card and the disclaimer; critical money, health or children's data
    findings say to get a professional.
  - Playbooks stay flat skills (names unchanged) with `metadata.domain`; `find-tasks` lists them
    per domain.
  - Engine: picker and task-fit split into a pure core (no imports) and the Zod wrapper. The
    plugin's `vibe-pick.js` and `vibe-task-fit.js` run the copied core on generated data and
    check the agent's JSON by hand; tests pin them to the engine's output and the Zod rules.
  - MCP: read-only `run_picker` and `task_fit`.
  - Live plugin run: done. QA installed the plugin in headless Claude Code 2.1.332; `review`,
    `explain`, `find-tasks` and `start` passed.
  - Review fixes: `find-tasks` leaves the free-text task name out of its shell command (a test
    keeps user free text out of every skill command); `review` runs the scanner with no folder
    argument; `start` writes files with the agent's file tool and takes the next free decision
    number; `explain` ends with the card id and "This is education, not professional advice";
    MCP tools refuse unknown keys.
- M5 web platform: done and committed.
  - Start Here quizzes `/start/build` and `/start/work` (React islands, client-only) run the
    engine's `pick`, `taskFit` and `rankTasks` in the browser. The profile lives in the URL with
    no free text; idea text stays in memory. Where a builder starts comes from the stages'
    `entry_for` (already live starts at Ship). Each top task shows its linked playbook.
  - Pages: archetypes (cost with "rough range, check current prices" and the Draft label),
    journey map and stage pages (progress in localStorage, ids only), glossary, AI ladder,
    Pagefind search, playbook library by domain, compact mobile menu.
  - e2e: 341 tests, including both quizzes by click and keyboard, privacy of the idea text, the
    cost labels, the mobile menu and search.
- M6 release gate (part A, content checks): `pnpm build` and `pnpm check` fail on a content file
  above reading grade 9 (target 8), any sentence over 25 words, or a broken internal link or id.
- M6 release gate (part B, release): `@vibe-to-prod/mcp` bundled with esbuild and no longer
  private; pack test passes. Changesets bumped it to 0.1.0 (the only package Changesets versions;
  `web` and the internal packages are private). Plugin manifests and the marketplace are 0.1.0 by
  hand. Release notes for non-technical users: [releases/0.1.0.md](releases/0.1.0.md).
- M6 release gate (part C, evals): 23 of 23 seeded mistakes caught across all 10 checks; scripted
  checks 0 false alarms on 8 controls, guidance checks run live in headless Claude Code (one run
  per sample). Details and the re-run script: [../evals/README.md](../evals/README.md).

## Done
- Repo files: LICENSE (MIT), LICENSE-CONTENT (CC BY 4.0), README, CONTRIBUTING,
  CODE_OF_CONDUCT (Contributor Covenant 2.1), SECURITY, content style guide, decision 0001.
- Monorepo: pnpm workspaces, Turborepo, Changesets, Vitest, TypeScript strict, Biome lint,
  GitHub Actions CI.
- `packages/schema`: Zod schemas for concept, stage, check, archetype, playbook; frontmatter
  and section parser.
- `content/`: 5 concept cards, 3 checks, 2 playbooks.
- `packages/engine`: check runner for `secrets-in-repo` and `no-gitignore`, plus a read-only
  repo reader; tested on `evals/samples`.
- `packages/build`: content to web JSON, MCP index and generated skills (`explain`, `review`,
  2 playbooks).
- `plugin/`: Agent Plugins and Claude Code manifests; marketplace file at the repo root. The MCP
  server entry was out of the manifests until `@vibe-to-prod/mcp` was published to npm (done in 0.3.0).
- `apps/mcp`: read-only MCP server with `search_lessons`, `get_check`, `list_checks` (M4 adds
  `run_picker` and `task_fit`).
- `templates/AGENTS.md`: rules file the `start` skill will write.
- `apps/web`: Astro static site, 13 pages, 44 Playwright tests.
- Scanner hardening: catches `DB_PASSWORD = "…"`-style names, skips only whole-value
  placeholders, counts unreadable folders as `skipped` instead of crashing. Evals: 8 seeded
  mistakes caught, 0 false alarms on 3 controls.

## Next
- Test the 2 playbooks as skills in ChatGPT and Claude.
- npm: done. `@vibe-to-prod/mcp` 0.3.0 is published (npm org `vibe-to-prod`, staged publish
  approved by the user, 2026-12-01). The Claude Code manifest starts it with
  `npx -y @vibe-to-prod/mcp@<plugin version>`; a test keeps the pin in step. Release order is in
  plugin/README.md "Versions": publish to npm before pushing the version bump to `main`.
- Release 0.1.0: versions bumped and release notes ready in [releases/0.1.0.md](releases/0.1.0.md);
  the git tag and GitHub release are the user's step.
- Turn on GitHub private vulnerability reporting; set a private Code of Conduct contact.
- Recruit 5 testers; open 10 good-first-issue topics for concept cards.

## Known limits
- The scanner reads the working folder, not git history, and only the root `.gitignore`. A `.env`
  committed before it was ignored reports clean; the `secrets-in-repo` card covers the fix.
- `open-database` is a judgement check: the agent follows its "How to tell" notes.
- `no-error-tracking` stays quiet on static sites (browser errors are missed) and on frameworks
  that keep their own error log; it does not check that anyone reads that log.
