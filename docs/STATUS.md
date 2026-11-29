# Status

Last updated: 2026-11-30. Plan: [PLAN.md](PLAN.md); release plan: [V0.1.md](V0.1.md).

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
- M2 and M3 (content and checks): built, tech-lead fix round done, waiting for re-review.
  - Fix round: the scanner's regexes and `.gitignore` matcher no longer slow down on hostile input
    (1 MB lines scan in milliseconds; time-bound tests). `no-error-tracking` skips static sites
    with no server code and frameworks with their own error log (listed in `vendors.yaml`);
    `no-auth-payment-tests` skips `public/`, `static/` and `.min.js` files. No product names in
    content text; playbook and concept sentences are 25 words or fewer.
  - Evals: 18 of 18 seeded mistakes caught, 0 false alarms on 7 clean controls (static site,
    Rails-style and Django-style apps added; before the fix they raised 4).

- M4 agent plugin skills: built, waiting for QA and tech-lead review. Decision 0005 proposed.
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
  server entry is out of the manifests until `@vibe-to-prod/mcp` is published to npm.
- `apps/mcp`: read-only MCP server with `search_lessons`, `get_check`, `list_checks` (M4 adds
  `run_picker` and `task_fit`).
- `templates/AGENTS.md`: rules file the `start` skill will write.
- `apps/web`: Astro static site, 13 pages, 44 Playwright tests.
- Scanner hardening: catches `DB_PASSWORD = "…"`-style names, skips only whole-value
  placeholders, counts unreadable folders as `skipped` instead of crashing. Evals: 8 seeded
  mistakes caught, 0 false alarms on 3 controls.

## Next
- Install the plugin locally in Claude Code and run `review` on `evals/samples/leaky-app`
  (not done yet).
- Test the 2 playbooks as skills in ChatGPT and Claude.
- Reserve the npm scope `@vibe-to-prod`, then publish `@vibe-to-prod/mcp` so `npx` works, and
  add the MCP entry back to the plugin manifests.
  `@vibe-to-prod/mcp` now depends on the private `engine` and `schema` packages: bundle them in
  (or publish them) before it goes to npm.
- Turn on GitHub private vulnerability reporting; set a private Code of Conduct contact.
- Reading-level and link checks in CI.
- Recruit 5 testers; open 10 good-first-issue topics for concept cards.

## Known limits
- The scanner reads the working folder, not git history, and only the root `.gitignore`. A `.env`
  committed before it was ignored reports clean; the `secrets-in-repo` card covers the fix.
- `open-database` is a judgement check: the agent follows its "How to tell" notes.
- `no-error-tracking` stays quiet on static sites (browser errors are missed) and on frameworks
  that keep their own error log; it does not check that anyone reads that log.
