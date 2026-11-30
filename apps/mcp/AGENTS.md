# apps/mcp

- Read-only MCP server (stdio). Tools: `search_lessons`, `get_check`, `list_checks`, `run_picker`,
  `task_fit`.
- Data comes only from `@vibe-to-prod/build/mcp-index.json`, copied to `dist/mcp-index.json` at
  build time. Never read the user's files or the network here.
- `run_picker` and `task_fit` call the engine's Zod-validated `pick` and `taskFit`; never copy a
  rule here. `task_fit` adds `levelTitle`, so a client never shows a bare level number.
- Validate every tool input with the Zod schemas in `src/tools.ts`. Keep handlers pure and test
  them directly (`src/tools.test.ts`); `src/server.ts` only wires them to the SDK.
- Published as one npm package. `build.mjs` bundles `engine` and `schema` into `dist/index.js` with
  esbuild; only `dependencies` (MCP SDK, zod, yaml) stay external. Keep engine, schema and build in
  `devDependencies`: a workspace package in `dependencies` breaks the published package.
- `src/pack.test.ts` packs the package, unpacks it in an empty temp folder, links in only its
  declared `dependencies` from the workspace (offline, no registry) and calls `list_checks`
  through its bin. It needs `pnpm build` first; turbo runs it before `test`.
- Publish with `changeset publish` or `pnpm publish`, never `npm publish`: npm keeps `workspace:*`
  in `devDependencies`.
- Run locally: `pnpm build`, then `node apps/mcp/dist/index.js` from any MCP client config.
