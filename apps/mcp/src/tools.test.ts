import type { McpIndex } from "@vibe-to-prod/build";
import index from "@vibe-to-prod/build/mcp-index.json" with { type: "json" };
import { describe, expect, it } from "vitest";
import { getCheck, listChecks, searchLessons } from "./tools.js";

// The real index built from content/, so these tests also catch a broken build.
const idx = index as McpIndex;

describe("MCP tools", () => {
  it("search_lessons ranks the secrets card first for 'api key'", () => {
    const r = searchLessons(idx, { query: "API key" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.length).toBeLessThanOrEqual(5);
    expect(r[0]?.id).toMatch(/secrets/);
  });

  it("search_lessons rejects bad input", () => {
    expect(() => searchLessons(idx, { query: "" })).toThrow();
    expect(() => searchLessons(idx, { query: "x", limit: 99 })).toThrow();
  });

  it("get_check accepts a full or short id and returns null when missing", () => {
    expect(getCheck(idx, { id: "check/open-database" })?.severity).toBe("critical");
    expect(getCheck(idx, { id: "no-gitignore" })?.concept).toBe("concept/version-control");
    expect(getCheck(idx, { id: "nope" })).toBeNull();
    expect(() => getCheck(idx, { id: "../etc/passwd" })).toThrow();
  });

  it("list_checks lists every check with how it is detected", () => {
    const rows = listChecks(idx).map((c) => `${c.id} ${c.detection}`);
    expect(rows.length).toBeGreaterThanOrEqual(10);
    expect(rows).toEqual(expect.arrayContaining(["check/no-gitignore bundled script", "check/open-database guidance", "check/secrets-in-repo bundled script"]));
  });
});
