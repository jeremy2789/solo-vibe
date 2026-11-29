# 0001: Stack and repo tooling

- Status: accepted
- Date: 2026-11-29

## Question
What should the repo be built with, so one content folder can feed a website, an agent plugin and
an MCP server, and contributors can work on it cheaply?

## Decision
- **Monorepo:** pnpm 10 workspaces (`packages/*`, `apps/*`) + Turborepo for task order and
  caching + Changesets for versions and release notes. Node.js 22.
- **Language:** TypeScript 7 (the native compiler), strict, plus `noUncheckedIndexedAccess` and
  `exactOptionalPropertyTypes`. Each package compiles with `tsc` to `dist/`; no bundler.
- **Lint:** Biome, linter only. One dev dependency, no plugins, and it enforces the two
  AGENTS.md rules `tsc` cannot: no `any` (`noExplicitAny`) and no non-null `!`
  (`noNonNullAssertion`). ESLint + typescript-eslint would need three packages and a config for
  the same result. Formatting is not enforced yet.
- **Tests:** Vitest in every package.
- **Content validation:** Zod 4 schemas in `packages/schema`. Frontmatter is split with a small
  regex and parsed by the `yaml` package. We did not use gray-matter: it pulls in an old js-yaml
  that turns `2026-11-29` into a `Date`, while `yaml`'s core schema keeps dates as strings.
- **Build outputs:** `packages/build` writes `dist/data/content.json` (web),
  `dist/data/mcp-index.json` (MCP) and `plugin/skills/` (generated, committed so agents can
  install from GitHub).
- **Check scripts:** the engine has no runtime dependencies, so its compiled files are copied
  into the review skill as-is and run with plain `node`. Nothing needs installing on the user's
  machine.
- **MCP:** official TypeScript MCP SDK over stdio, run with `npx`. Read-only tools.
- **CI:** GitHub Actions runs install, `pnpm check` and `pnpm build`.

## Safe default and trade-offs
- No bundler keeps the build simple. If the MCP package must ship without workspace packages
  on npm, add a bundler for `apps/mcp` only.
- Biome does not check type-aware rules. Add typescript-eslint later only if a real bug class
  needs it.
- TypeScript 7 is new. If a tool (for example Astro's checker) needs the TypeScript 5/6 API,
  that package pins its own version.

## When to revisit
When the site (apps/web) lands, when the MCP server is published to npm, or when CI time passes
5 minutes.
