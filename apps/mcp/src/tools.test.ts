import type { McpIndex } from "@vibe-to-prod/build";
import index from "@vibe-to-prod/build/mcp-index.json" with { type: "json" };
import { describe, expect, it } from "vitest";
import { pick } from "@vibe-to-prod/engine/picker";
import { checkTaskFit, getCheck, getChecklist, listChecks, runPicker, searchLessons } from "./tools.js";

// The real index built from content/, so these tests also catch a broken build.
const idx = index as McpIndex;

describe("MCP tools", () => {
  it("search_lessons ranks the secrets card first for 'api key'", () => {
    const r = searchLessons(idx, { query: "API key" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.length).toBeLessThanOrEqual(5);
    expect(r[0]?.id).toMatch(/secrets/);
  });

  it("search_lessons finds failure stories, typed as story", () => {
    expect(searchLessons(idx, { query: "bill overnight bot" }).find((r) => r.id === "story/surprise-cloud-bill")).toMatchObject({ type: "story" });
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

  it("get_checklist accepts a full or short id, keeps item order, and returns null when missing", () => {
    const pre = getChecklist(idx, { id: "pre-launch" });
    expect(getChecklist(idx, { id: "checklist/pre-launch" })).toEqual(pre);
    expect(pre?.items[0]).toEqual({ id: "check/secrets-in-repo", title: getCheck(idx, { id: "secrets-in-repo" })?.title, severity: "critical" });
    const ask = pre?.items.find((i) => i.id.startsWith("concept/"));
    expect(ask).toEqual({ id: expect.any(String), title: expect.any(String), severity: expect.any(String), ask: expect.stringMatching(/\?/) });
    for (const id of ["security", "before-handoff", "monthly-maintenance"]) expect(getChecklist(idx, { id })?.items.length).toBeGreaterThan(5);
    expect(getChecklist(idx, { id: "nope" })).toBeNull();
    expect(() => getChecklist(idx, { id: "../etc/passwd" })).toThrow();
    expect(() => getChecklist(idx, { id: "pre-launch", extra: 1 } as never)).toThrow();
  });

  it("list_checks lists every check with how it is detected", () => {
    const rows = listChecks(idx).map((c) => `${c.id} ${c.detection}`);
    expect(rows.length).toBeGreaterThanOrEqual(10);
    expect(rows).toEqual(expect.arrayContaining(["check/no-gitignore bundled script", "check/open-database guidance", "check/secrets-in-repo bundled script"]));
  });

  it("run_picker gives the engine's result on the bundled content, and null when no shape fits", () => {
    const salon = { audience: "public", users: "hundreds", login: "one-role", data: "personal", money: "one-off" } as const;
    const r = runPicker(idx, salon);
    expect(r.best?.id).toBe("archetype/standard-web-app");
    expect(r.constraints.map((c) => c.id)).toContain("managed-auth");
    expect(r).toEqual(pick(salon, idx.picker));
    expect(runPicker(idx, {})).toMatchObject({ best: null, runnerUp: null });
  });

  it("run_picker rejects bad input", () => {
    expect(() => runPicker(idx, { audience: "everyone" } as never)).toThrow();
    expect(() => runPicker(idx, { shoe: "big" } as never)).toThrow();
    expect(() => runPicker(idx, { connects: "email" } as never)).toThrow();
  });

  it("task_fit returns the reason with the level title", () => {
    const r = checkTaskFit(idx, { task: "Weekly digest", frequency: "weekly", minutes: 30, harm: "high" });
    expect(r).toMatchObject({ quadrant: "add-checks", level: 3, levelId: "level/playbook", levelTitle: "Playbook" });
    expect(r.reason).toMatch(/level 3/);
  });

  it("task_fit rejects bad input", () => {
    expect(() => checkTaskFit(idx, { frequency: "hourly", minutes: 30, harm: "low" } as never)).toThrow();
    expect(() => checkTaskFit(idx, { frequency: "weekly", minutes: 0, harm: "low" })).toThrow();
    expect(() => checkTaskFit(idx, { frequency: "weekly", minutes: 30, harm: "low", data_tools: ["email", "email"] })).toThrow();
    expect(() => checkTaskFit(idx, { frequency: "weekly", minutes: 30, harm: "low", owner: "me" } as never)).toThrow();
  });
});
