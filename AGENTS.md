# Vibe to Prod — idea-to-production guide for vibe coders

Codename "Vibe to Prod"; repo `solo-vibe`. Plan: docs/PLAN.md. Current release plan: docs/V0.1.md.
Current state: docs/STATUS.md.
Best practices: docs/BEST_PRACTICES.md. Content rules: docs/CONTENT_STYLE.md.
Read docs/decisions/ before changing the content model, build step, engine or plugin formats.
Packages and apps with rules of their own have an AGENTS.md; read it before editing there.

## Architecture in one breath
- `content/` (Markdown + frontmatter) is the single source of truth. Contributors edit only Markdown.
- `packages/schema` (Zod) validates every content type; `packages/engine` holds picker rules and
  the check runner as pure TypeScript; `packages/build` compiles content into the web site,
  `plugin/skills/` and the MCP index.
- `apps/web` (Astro + React islands + Tailwind) and `apps/mcp` (read-only MCP server) only read
  build output or call the engine. They never hold business rules.
- `plugin/skills/` is generated. Never hand-edit it; change `content/` or `packages/build`.

## Rules
- One plan step per session. Only touch the packages the step names.
- Business logic lives in `packages/engine`. Web, MCP and plugin scripts only call it.
- No new dependency without saying why; prefer what the workspace already has.
- Every change ships with tests (Vitest for packages, Playwright for web flows).
- Every content file passes its Zod schema and has `last_reviewed`. Every check links to a
  concept; every concept ends with "Tell your agent".
- No backend, accounts or telemetry in v0.x. MCP tools are read-only.
- When you create a package with rules of its own, add an AGENTS.md there.
- No `any`, no non-null `!` outside tests. Strict TypeScript.
- Any new thing should be reviewed by the tech-lead, and after fixing the tech lead's findings,
  always ask the tech lead for re-reviewing until the verdict is approved.

## API keys and secrets
- When a step needs an API key or credential for any integration (Cloudflare, npm, analytics),
  stop and ask me first. Say which key, what it's for, and the smallest scope that works.
- I add keys myself, to .env.local (gitignored) or the OS keychain.
  Don't ask me to paste a key into the chat.
- Never invent, hard-code, commit, log or print a key. Tests use fixtures and fakes, never real keys.

## Commands
- `pnpm install`
- `pnpm check` — typecheck, lint, test and content validation across the workspace (Turborepo)
- `pnpm test` — all Vitest suites; single test: `pnpm --filter <pkg> exec vitest run <file> -t "<name>"`
- `pnpm build` — compile content, then the web site and plugin
- `pnpm --filter web dev` — local site; `pnpm --filter web test:e2e` — Playwright

## Agents
Defined in `.claude/agents/`: `backend-dev` (opus), `frontend-dev` (sonnet), `qa` (sonnet),
`tech-lead` (opus, read-only reviewer). Each owns its folders; see the agent file.

# Rules for agents

1. Never add a Co-Authored-By line, or any other AI attribution, to a commit message.
2. Always use impeccable skill or plugin for UI or UX work.
3. Always add local dotfiles and dot-folders (`.*`) to `.gitignore`. Shared config that must be
   versioned (`.github/`, `.changeset/`, `.claude/agents/`, `.claude-plugin/`, `plugin/.claude-plugin/`) is the exception.
4. Always say which skills and plugins you are using during the session.
5. Don't tell the user what not to commit. They already know.
6. Before committing, list the changed files and wait for the user's approval.
7. Never force push, `--force-with-lease` included. Try every proper way first.
8. Before a cherry-pick, tell the user which commits will be picked.
9. Always be lazy: work in ponytail mode (the `ponytail:ponytail` skill).
10. Always talk straight to the issue and the current work: use Caveman (the caveman plugin).
11. Always check that ponytail, CodeGraph, Graphify and Caveman are on for the session, and use them. If one is off, tell the user.
12. This project uses GitHub (origin `https://github.com/jeremy2789/solo-vibe.git`), not Bitbucket.
    CI is GitHub Actions. Ask before every push.
13. v0.1 exception to rules 6 and 12 (user decision): once the tech lead approves a milestone in
    docs/V0.1.md, the orchestrator commits and pushes it without asking. Subagents still never commit.
14. Whenever you need anything (a decision, a key, an account), ask the user.

## CodeGraph

This repo is indexed by CodeGraph (`.codegraph/`). Reach for `codegraph_explore` (MCP) or
`codegraph explore "<symbols or question>"` before grep/find or reading files. Run
`codegraph sync` after large changes.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
