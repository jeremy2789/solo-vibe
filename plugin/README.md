# plugin/

The Vibe to Prod agent plugin. One skills folder, thin manifests for each agent format.

- `skills/` is **generated** by `packages/build` from `content/`. Never edit it by hand: change
  `content/` or `packages/build`, then run `pnpm build`. It is committed so agents can install
  the plugin straight from GitHub.
- `plugin.json`: Agent Plugins 1.0 manifest.
- `.claude-plugin/plugin.json`: Claude Code manifest. The repo-root `.claude-plugin/marketplace.json`
  lists this folder, so `claude plugin marketplace add jeremy2789/solo-vibe` works.
- No MCP entry in the manifests until `@vibe-to-prod/mcp` is published to npm. Then add it back
  (`npx -y @vibe-to-prod/mcp`) to `.claude-plugin/plugin.json` and a new `mcp.json`. Until then, build it
  locally and point your MCP client at `node apps/mcp/dist/index.js`.

Install in Claude Code: `/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe`.
Try it locally: `pnpm build`, then `claude --plugin-dir ./plugin`.
