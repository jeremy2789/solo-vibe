# @vibe-to-prod/mcp

Read-only MCP server (stdio) for Vibe to Prod: lessons, checks, checklists, the system design
picker and the task-fit check. It reads only its bundled data, never your files or the network.

Run it from any MCP client config: `npx -y @vibe-to-prod/mcp` (Node.js 22+).

Tools: `search_lessons`, `get_check`, `list_checks`, `get_checklist`, `run_picker`, `task_fit`.

## Hosted endpoint

The same server also runs on Cloudflare Workers, so you can use it without installing anything.

`https://vibe-to-prod-mcp.jeremy2789.workers.dev/mcp`

Point any MCP client that speaks Streamable HTTP at that URL. For Claude Code:
`claude mcp add --transport http vibe-to-prod https://vibe-to-prod-mcp.jeremy2789.workers.dev/mcp`.
Open the root URL in a browser to see the exact endpoint.

It has the same 6 read-only tools and reads only its bundled data. No accounts, no cookies,
nothing stored, nothing logged about you. Requests over 64 KB are refused.

Cost: it is meant for Cloudflare's free Workers plan. Over the free daily request limit it
returns errors until the next day; it never runs up a bill. That daily limit is shared by every
Worker on the account, so a flood of requests here can pause your other Workers until the next
day. Use a separate Cloudflare account if that matters. If you deploy it on a paid plan, set a
billing alert in Cloudflare first.

Run it locally with `pnpm --filter @vibe-to-prod/mcp dev:worker` (after `pnpm build`).

### Deploying (maintainers)

CI job `deploy-mcp` deploys on a push to `main` after `check` passes, and only after you approve
it. It runs only when the push changes what the server serves: `content/`, `packages/`, the
server (`apps/mcp/src/`, `wrangler.jsonc`, `package.json`, `build.mjs`, `tsconfig.json`), or the
root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` or `tsconfig.base.json`. Doc-only
pushes skip it. A rejected or failed deploy is not retried by the next doc-only push: use
"Re-run jobs" on that run.

One-time setup:

1. Cloudflare: open Workers & Pages once and claim your workers.dev subdomain. CI can't do this
   step; without it the deploy fails.
2. Cloudflare: create an API token with one permission, Account, Workers Scripts, Edit. Set
   Account Resources to "Include" your one account, not all accounts, and give it an expiry date.
3. GitHub Environments: create `cloudflare`, add yourself as required reviewer, limit it to
   `main`. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as secrets of that environment,
   not as repository secrets. Then GitHub only hands the token to a deploy you approved. Delete
   any repository copies.
4. GitHub Actions, General: set fork pull request workflows to "Require approval for all external
   contributors".

If the first deploy fails with an authorization error, create a Worker named `vibe-to-prod-mcp`
once in the Cloudflare dashboard, then re-run the deploy.

The website deploys the same way (CI job `deploy-web`, worker `vibe-to-prod`), with the same
environment and token. If its first deploy fails the same way, create a Worker named
`vibe-to-prod` once.

All content is still a draft that no person has checked yet.

Source, docs and the agent plugin: https://github.com/jeremy2789/solo-vibe
