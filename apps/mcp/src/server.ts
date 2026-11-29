import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { McpIndex } from "@vibe-to-prod/build";
import { getCheck, getCheckInput, listChecks, searchInput, searchLessons } from "./tools.js";

const json = (value: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] });
const readOnly = { readOnlyHint: true, openWorldHint: false };

/** Every tool is read-only: it only reads the bundled index built from content/. */
export function createServer(index: McpIndex): McpServer {
  const server = new McpServer({ name: "vibe-to-prod", version: "0.0.0" });

  server.registerTool(
    "search_lessons",
    {
      description: "Search Vibe to Prod lessons (concept cards, checks, playbooks) by keywords.",
      inputSchema: searchInput.shape,
      annotations: readOnly,
    },
    async (args) => json(searchLessons(index, args)),
  );

  server.registerTool(
    "get_check",
    {
      description: "Get one check: what's wrong, how to tell, why it matters, how to fix, and a prompt for your agent.",
      inputSchema: getCheckInput.shape,
      annotations: readOnly,
    },
    async (args) => {
      const check = getCheck(index, args);
      return check ? json(check) : { ...json({ error: `No check "${args.id}". Use list_checks.` }), isError: true };
    },
  );

  server.registerTool(
    "list_checks",
    { description: "List every check with its severity, stage and how it is detected.", annotations: readOnly },
    async () => json(listChecks(index)),
  );

  return server;
}
