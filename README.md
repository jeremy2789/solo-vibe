# Vibe to Prod

**From idea to production, in plain words.** A free, open-source guide for people who build
software with AI agents but never trained as developers, and for anyone who wants AI to take
over parts of their daily work safely.

> Codename. The name may change before v0.1.

## What it does

- **Build track.** Eight stages from idea to a running product. Each stage asks one plain
  question, teaches the few concepts you need, and ends with a decision and a safe default.
- **Work track.** Find the tasks in your job an AI can take, hand them over safely, check the
  result, and save what works as a reusable playbook.
- **Agent plugin.** Your own coding agent becomes a patient senior engineer: it explains terms
  (`explain`), reviews your project for common mistakes (`review`), and runs work playbooks.
  It runs locally and sends nothing.

One knowledge base in `content/` feeds the website, the plugin and a read-only MCP server, so
they always give the same answer.

## Status

Early work (pre-v0.1). See [docs/STATUS.md](docs/STATUS.md) and the plan in
[docs/PLAN.md](docs/PLAN.md).

## Try the plugin (Claude Code)

```sh
/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe
```

## Develop

Needs Node.js 22 and pnpm 10.

```sh
pnpm install
pnpm check   # lint, typecheck, tests, content validation
pnpm build   # compile content, then the plugin, MCP server and site
```

## Contribute

The easiest way to help is to write or improve one concept card. Start with
[CONTRIBUTING.md](CONTRIBUTING.md) and [docs/CONTENT_STYLE.md](docs/CONTENT_STYLE.md).

## Licence

Code: [MIT](LICENSE). Content in `content/`: [CC BY 4.0](LICENSE-CONTENT).
Everything here is education, not a security audit or legal advice.
