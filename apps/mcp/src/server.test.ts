import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import type { McpIndex } from "@vibe-to-prod/build";
import index from "@vibe-to-prod/build/mcp-index.json" with { type: "json" };
import { describe, expect, it } from "vitest";
import { createServer } from "./server.js";

async function connect() {
  const [a, b] = InMemoryTransport.createLinkedPair();
  await createServer(index as McpIndex).connect(a);
  const client = new Client({ name: "test", version: "0.0.0" });
  await client.connect(b);
  return client;
}

describe("MCP server", () => {
  // A raw shape made the SDK drop unknown keys, so a typo like "shoe" gave best: null instead of an error.
  it.each([
    ["run_picker", { audience: "public", shoe: "x" }],
    ["task_fit", { frequency: "weekly", minutes: 30, harm: "low", owner: "me" }],
    ["search_lessons", { query: "api key", page: 2 }],
    ["get_check", { id: "secrets-in-repo", extra: true }],
    ["get_checklist", { id: "pre-launch", extra: true }],
  ])("%s refuses unknown keys", async (name, args) => {
    const r = await (await connect()).callTool({ name, arguments: args });
    expect(r.isError).toBe(true);
    expect(JSON.stringify(r.content)).toMatch(/Unrecognized key/i);
  });

  it("get_checklist returns a checklist, or a plain error naming the ones that exist", async () => {
    const client = await connect();
    const ok = await client.callTool({ name: "get_checklist", arguments: { id: "security" } });
    expect(ok.isError).toBeFalsy();
    expect(JSON.stringify(ok.content)).toContain("checklist/security");
    const missing = await client.callTool({ name: "get_checklist", arguments: { id: "nope" } });
    expect(missing.isError).toBe(true);
    expect(JSON.stringify(missing.content)).toContain("checklist/pre-launch");
  });

  it("still answers a valid call", async () => {
    const r = await (await connect()).callTool({ name: "run_picker", arguments: { audience: "public", login: "none" } });
    expect(r.isError).toBeFalsy();
  });
});
