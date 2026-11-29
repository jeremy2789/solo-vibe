# apps/mcp

- Read-only MCP server (stdio). Tools: `search_lessons`, `get_check`, `list_checks`.
- Data comes only from `@vibe-to-prod/build/mcp-index.json`, copied to `dist/mcp-index.json` at
  build time. Never read the user's files or the network here.
- Validate every tool input with the Zod schemas in `src/tools.ts`. Keep handlers pure and test
  them directly (`src/tools.test.ts`); `src/server.ts` only wires them to the SDK.
- Run locally: `pnpm build`, then `node apps/mcp/dist/index.js` from any MCP client config.
