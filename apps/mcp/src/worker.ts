import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import type { McpIndex } from "@vibe-to-prod/build";
import index from "@vibe-to-prod/build/mcp-index.json" with { type: "json" };
import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import pkg from "../package.json" with { type: "json" };
import { createServer } from "./server.js";

// Hosted, read-only MCP endpoint (Cloudflare Workers). Reads only the index wrangler bundles in:
// no fetch, no storage, no secrets, no cookies, no logging of bodies or IPs.
// shortcut: no rate limiting beyond Cloudflare's defaults; add a rate-limit binding if abuse shows up.
const MAX_BODY = 64 * 1024;
const REPO = "https://github.com/jeremy2789/solo-vibe";

const app = new Hono();

app.use(secureHeaders({ contentSecurityPolicy: { defaultSrc: ["'none'"] } }));

app.get("/", (c) => {
  const endpoint = new URL("/mcp", c.req.url).href;
  return c.text(
    `Vibe to Prod MCP server, version ${pkg.version}

Lessons, checks, the system design picker and the task-fit check for your AI agent.

MCP endpoint (Streamable HTTP): ${endpoint}
Source and docs: ${REPO}

Read-only, no accounts, nothing stored.
`,
  );
});

// Stateless: a fresh server and transport per request, plain JSON responses, no session.
// The transport answers 413 over MAX_BODY before parsing, and a JSON-RPC parse error for bad JSON.
app.post("/mcp", async (c) => {
  // No sessionIdGenerator means stateless (exactOptionalPropertyTypes refuses an explicit undefined).
  const transport = new WebStandardStreamableHTTPServerTransport({
    enableJsonResponse: true,
    maxRequestBodySize: MAX_BODY,
  });
  await createServer(index as McpIndex, pkg.version).connect(transport);
  return transport.handleRequest(c.req.raw);
});

// No standalone SSE stream and no session to delete in stateless mode.
app.all("/mcp", (c) => c.json({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed." }, id: null }, 405, { Allow: "POST" }));

// Never leak a stack trace, and log nothing that could hold a request body.
app.onError((_err, c) => c.json({ jsonrpc: "2.0", error: { code: -32603, message: "Internal error" }, id: null }, 500));

export default app;
