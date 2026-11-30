import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import pkg from "../package.json" with { type: "json" };
import app from "./worker.js";

const post = (body: string) =>
  app.request("/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body,
  });
const rpc = async (id: number, method: string, params?: object) => {
  const res = await post(JSON.stringify({ jsonrpc: "2.0", id, method, params }));
  expect(res.status).toBe(200);
  return (await res.json()) as { result: Record<string, unknown> };
};

describe("hosted MCP worker", () => {
  it("initializes and reports the package version", async () => {
    const { result } = await rpc(1, "initialize", {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test", version: "0.0.0" },
    });
    expect(result.serverInfo).toEqual({ name: "vibe-to-prod", version: pkg.version });
  });

  it("lists the 6 tools, all read-only", async () => {
    const { result } = await rpc(2, "tools/list");
    const tools = result.tools as { name: string; annotations: { readOnlyHint: boolean } }[];
    expect(tools.map((t) => t.name).sort()).toEqual(["get_check", "get_checklist", "list_checks", "run_picker", "search_lessons", "task_fit"]);
    expect(tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
  });

  it("answers search_lessons from the bundled index", async () => {
    const { result } = await rpc(3, "tools/call", { name: "search_lessons", arguments: { query: "api key" } });
    expect(result.isError).toBeFalsy();
    const [first] = result.content as { text: string }[];
    expect(JSON.parse(first?.text ?? "[]").length).toBeGreaterThan(0);
  });

  it("refuses a body over 64 KB with 413", async () => {
    const res = await post(`{"pad":"${"a".repeat(64 * 1024)}"}`);
    expect(res.status).toBe(413);
  });

  it("answers bad JSON with a JSON-RPC parse error, not a 500", async () => {
    const res = await post("{bad");
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ jsonrpc: "2.0", error: { code: -32700 } });
  });

  it("refuses GET on /mcp: stateless, no SSE stream", async () => {
    const res = await app.request("/mcp");
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toBe("POST");
  });

  it("serves a plain-text page at / with security headers and no cookie", async () => {
    const res = await app.request("https://mcp.example/");
    expect(res.headers.get("content-type")).toMatch(/^text\/plain/);
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("set-cookie")).toBeNull();
    const text = await res.text();
    expect(text).toContain("https://mcp.example/mcp");
    expect(text).toContain("https://github.com/jeremy2789/solo-vibe");
    expect(text).toContain("Read-only, no accounts, nothing stored.");
  });
});

// Proves wrangler can bundle the worker for Workers (no credentials, no network for a dry run).
describe("wrangler bundle", () => {
  const dir = mkdtempSync(join(tmpdir(), "vibe-mcp-worker-"));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("bundles with wrangler deploy --dry-run", () => {
    execFileSync("pnpm", ["exec", "wrangler", "deploy", "--dry-run", "--outdir", dir], {
      cwd: new URL("..", import.meta.url),
      env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
      stdio: "pipe",
    });
    expect(statSync(join(dir, "worker.js")).size).toBeGreaterThan(0);
  }, 60_000);
});
