# plugin/

The Vibe to Prod agent plugin. One skills folder, thin manifests for each agent format.

- `skills/` is **generated** by `packages/build` from `content/`. Never edit it by hand: change
  `content/` or `packages/build`, then run `pnpm build`. It is committed so agents can install
  the plugin straight from GitHub.
- Skills: `start` ("I have an idea": brief, requirement profile, picker, decision record,
  AGENTS.md), `plan` ("What's next?"), `review` ("Where did I go wrong?"), `explain` ("What is
  this?"), `find-tasks` ("What can AI do for my job?"), `ship-check` ("Can I launch?": the
  pre-launch checklist, the bundled scanner and a go/no-go verdict), `maintain` ("Monthly
  check-up": the monthly upkeep list, same scanner and rule, Fix now / Fix soon / Healthy),
  `handoff` ("I'm hiring a developer": drafts README.md and docs/ARCHITECTURE.md with the file
  tool, no script), `make-playbook` ("Turn this
  into a routine": writes the user's own playbook skill with the file tool, no script), plus one
  skill per work playbook.
- Playbook packs: each playbook is its own flat folder (`skills/<slug>/`), so its name never
  changes; its domain is in the SKILL.md `metadata.domain` and in `find-tasks`'s list per domain.
  Agents only find skills one folder deep, so there are no domain folders (decision 0005).
- Scripts (`review`, `start`, `find-tasks`, `ship-check`, `maintain`) use Node.js 22+ built-ins only and read their own data
  file. They never run anything from the user's project.
- `plugin.json`: Agent Plugins 1.0 manifest.
- `.claude-plugin/plugin.json`: Claude Code manifest. The repo-root `.claude-plugin/marketplace.json`
  lists this folder, so `claude plugin marketplace add jeremy2789/solo-vibe` works.
- MCP: `.claude-plugin/plugin.json` starts the read-only server with `npx -y @vibe-to-prod/mcp@<version>`,
  pinned to the plugin's own version so a later npm publish can't change what you run (a test keeps the
  two in step). The Agent Plugins 1.0 manifest has no MCP field: in other agents, add the server from
  apps/mcp/README.md, or use the hosted endpoint.
- Versions: Changesets bumps only `package.json` files. On each release, set `version` in both
  manifests and the `mcpServers` pin in `.claude-plugin/plugin.json` by hand to match
  `apps/mcp/package.json` (a test checks all of them). The marketplace serves this folder from
  `main`, so a version bump pushed to `main` is a plugin release: publish `@vibe-to-prod/mcp@X` to
  npm first, then push the bump.

Install in Claude Code: `/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe`.
Try it locally: `pnpm build`, then `claude --plugin-dir ./plugin`.
