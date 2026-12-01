import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { McpIndex } from "@vibe-to-prod/build";
import { checkTaskFit, getCheck, getCheckInput, getChecklist, getChecklistInput, listChecks, pickerInput, runPicker, searchInput, searchLessons, taskFitInput } from "./tools.js";

const json = (value: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] });
const readOnly = { readOnlyHint: true, openWorldHint: false };

/** Every tool is read-only: it only reads the bundled index built from content/. */
export function createServer(index: McpIndex, version = "0.0.0"): McpServer {
  const server = new McpServer({ name: "vibe-to-prod", version });

  server.registerTool(
    "search_lessons",
    {
      description: "Search Vibe to Prod lessons (concept cards, checks, playbooks, failure stories) by keywords.",
      inputSchema: searchInput,
      annotations: readOnly,
    },
    async (args) => json(searchLessons(index, args)),
  );

  server.registerTool(
    "get_check",
    {
      description: "Get one check: what's wrong, how to tell, why it matters, how to fix, and a prompt for your agent.",
      inputSchema: getCheckInput,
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

  server.registerTool(
    "get_checklist",
    {
      description: `Get one checklist (${index.checklists.map((c) => c.id.slice(10)).join(", ")}): when to run it and its items in order, each with its title and severity. Check items link to get_check; the others carry a yes/no question (yes means done).`,
      inputSchema: getChecklistInput,
      annotations: readOnly,
    },
    async (args) => {
      const list = getChecklist(index, args);
      return list ? json(list) : { ...json({ error: `No checklist "${args.id}". Use one of: ${index.checklists.map((c) => c.id).join(", ")}.` }), isError: true };
    },
  );

  server.registerTool(
    "run_picker",
    {
      description:
        "Run the system design picker: answers about an app (who uses it, logins, money, data…) give the best-fitting shape, a runner-up and the constraints, each with its reasons. Same answers, same result. best is null when no shape fits yet: ask more questions.",
      inputSchema: pickerInput,
      annotations: readOnly,
    },
    async (args) => json(runPicker(index, args)),
  );

  server.registerTool(
    "task_fit",
    {
      description:
        "Run the task-fit check on one work task: how often, minutes each time, harm if the AI gets it wrong, and the tools its data lives in. Returns the quadrant, a reason line to show as is, and the highest AI level that fits, with its title.",
      inputSchema: taskFitInput,
      annotations: readOnly,
    },
    async (args) => json(checkTaskFit(index, args)),
  );

  return server;
}
