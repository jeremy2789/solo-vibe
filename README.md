# Vibe to Prod

**From idea to production, in plain words.** A free, open-source guide for people who build
software with AI agents but never trained as developers, and for anyone who wants AI to take
over parts of their daily work safely.

Website: https://vibe-to-prod.jeremy2789.workers.dev (English; Vietnamese at `/vi`).

## What it does

- **Build track.** Start Here asks a few questions about your idea and gives you first steps and
  a suggested app shape. Then: a journey map of 8 stages, 40 one-screen lessons, 10 app shapes
  with rough costs, and 10 checks for common mistakes.
- **Work track.** Find the tasks in your job an AI can take (task-fit check), pick the right
  level of AI help (AI ladder), and run one of 40 ready playbooks in 8 areas.
- **Agent plugin.** Your coding agent becomes a patient senior engineer: `start` (idea to plan),
  `plan` (next small steps), `review` (finds common mistakes), `explain` (plain words),
  `find-tasks`, `ship-check` ("Can I launch?"), `maintain` ("Monthly check-up"), `handoff` ("I'm
  hiring a developer"), `make-playbook` (turns a task you do well into
  your own skill), and one skill per playbook. It adds no tracking and sends nothing of its own;
  your AI helper still sends what it reads to its AI company, and `review`, `ship-check` and `maintain` ask
  before going online.
- **MCP server.** Read-only lookups for any MCP client: lessons, checks, checklists, the picker,
  task fit. Run it with `npx -y @vibe-to-prod/mcp`, or use the hosted endpoint
  (https://vibe-to-prod-mcp.jeremy2789.workers.dev/mcp). The Claude Code plugin starts it for you.

One knowledge base in `content/` feeds the website, the plugin and the MCP server, so they always
give the same answer. All content is still a draft that no person has checked yet.

## Status

Version 0.3.0. Release notes: [docs/releases/0.3.0.md](docs/releases/0.3.0.md) (earlier:
[0.2.0](docs/releases/0.2.0.md), [0.1.0](docs/releases/0.1.0.md)). The website is in English and Vietnamese (`/vi/`).
Progress and known limits: [docs/STATUS.md](docs/STATUS.md). Plan: [docs/PLAN.md](docs/PLAN.md).

## Install the plugin (Claude Code)

```sh
/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe
```

Other agents: see [plugin/README.md](plugin/README.md).

## Run it locally

Needs Node.js 22 and pnpm 10.

```sh
pnpm install
pnpm check              # lint, typecheck, tests, content validation
pnpm build              # compile content, then the plugin, MCP server and site
pnpm --filter web dev   # the website at http://localhost:4321
node apps/mcp/dist/index.js   # the MCP server over stdio (point your MCP client at it)
```

## Contribute

The easiest way to help is to write or improve one concept card. Start with
[CONTRIBUTING.md](CONTRIBUTING.md) and [docs/CONTENT_STYLE.md](docs/CONTENT_STYLE.md).

## Licence

Code: [MIT](LICENSE). Content in `content/`: [CC BY 4.0](LICENSE-CONTENT).
Everything here is education, not a security audit or legal advice.
