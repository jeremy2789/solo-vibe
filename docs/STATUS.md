# Status

Last updated: 2026-11-29. Plan: [PLAN.md](PLAN.md), "First two weeks".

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
- `apps/mcp`: read-only MCP server with `search_lessons`, `get_check`, `list_checks`.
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
- Turn on GitHub private vulnerability reporting; set a private Code of Conduct contact.
- Reading-level and link checks in CI.
- Recruit 5 testers; open 10 good-first-issue topics for concept cards.

## Known limits
- The scanner reads the working folder, not git history, and only the root `.gitignore`. A `.env`
  committed before it was ignored reports clean; the `secrets-in-repo` card covers the fix.
- `open-database` is a judgement check: the agent follows its "How to tell" notes.
