import { describe, expect, it } from "vitest";
import type { TaskFitInput } from "@vibe-to-prod/schema";
import { taskFit } from "./task-fit.js";

describe("taskFit quadrant", () => {
  it.each([
    [{ frequency: "weekly", minutes: 15, harm: "low" }, 60, "high", "start-here"],
    [{ frequency: "weekly", minutes: 14, harm: "low" }, 56, "low", "nice-to-have"],
    [{ frequency: "daily", minutes: 10, harm: "medium" }, 200, "high", "add-checks"],
    [{ frequency: "monthly", minutes: 30, harm: "high" }, 30, "low", "keep-it-yours"],
    [{ frequency: "rarely", minutes: 240, harm: "low" }, 60, "high", "start-here"],
  ] as const)("%o → %s min/month, %s, %s", (input, minutes, time, quadrant) => {
    expect(taskFit(input)).toMatchObject({ minutesPerMonth: minutes, timeSaved: time, quadrant });
  });
});

describe("taskFit ladder level", () => {
  it.each([
    ["rare, pasted in", { frequency: "monthly", minutes: 30, harm: "low" }, 1, "level/ask"],
    ["rare, data in tools", { frequency: "rarely", minutes: 30, harm: "high", data_tools: ["documents"] }, 2, "level/assist-with-files"],
    ["repeats, pasted in", { frequency: "weekly", minutes: 30, harm: "high" }, 3, "level/playbook"],
    ["repeats, one tool, medium harm", { frequency: "weekly", minutes: 30, harm: "medium", data_tools: ["email"] }, 3, "level/playbook"],
    ["repeats, two tools, medium harm", { frequency: "daily", minutes: 30, harm: "medium", data_tools: ["email", "crm"] }, 4, "level/agent-that-acts"],
    ["repeats, tools, low harm", { frequency: "weekly", minutes: 90, harm: "low", data_tools: ["spreadsheets"] }, 5, "level/scheduled-agent"],
    ["daily, short, low harm", { frequency: "daily", minutes: 59, harm: "low", data_tools: ["helpdesk"] }, 5, "level/scheduled-agent"],
    ["daily, an hour, low harm", { frequency: "daily", minutes: 60, harm: "low", data_tools: ["helpdesk"] }, 6, "level/build-a-tool"],
  ] satisfies [string, TaskFitInput, number, string][])("%s → level %s", (_, input, level, levelId) => {
    const r = taskFit(input);
    expect(r).toMatchObject({ level, levelId });
    expect(r.why).toMatch(/\.$/);
  });

  it("caps high harm at a playbook and says why", () => {
    const r = taskFit({ frequency: "daily", minutes: 120, harm: "high", data_tools: ["email", "crm"] });
    expect(r).toMatchObject({ level: 3, levelId: "level/playbook", quadrant: "add-checks" });
    expect(r.why).toMatch(/costly/);
  });

  it("caps medium harm at an agent you approve", () => {
    const r = taskFit({ frequency: "daily", minutes: 120, harm: "medium", data_tools: ["email", "crm"] });
    expect(r).toMatchObject({ level: 4 });
    expect(r.why).toMatch(/several tools/);
  });

  it("is deterministic and rejects bad input", () => {
    const input: TaskFitInput = { frequency: "weekly", minutes: 20, harm: "low", data_tools: ["email"] };
    expect(taskFit(input)).toEqual(taskFit({ ...input }));
    expect(() => taskFit({ frequency: "hourly", minutes: 20, harm: "low" } as never)).toThrow();
    expect(() => taskFit({ frequency: "weekly", minutes: -1, harm: "low" })).toThrow();
    expect(() => taskFit({ frequency: "weekly", minutes: 20, harm: "low", data_tools: ["fax"] } as never)).toThrow();
  });
});

describe("taskFit exhaustive", () => {
  const freqs = ["daily", "weekly", "monthly", "rarely"] as const;
  const harms = ["low", "medium", "high"] as const;
  const tools = [[], ["email"], ["email", "crm"]] as const;
  const cap = { low: 6, medium: 4, high: 3 };
  const all = freqs.flatMap((frequency) =>
    harms.flatMap((harm) => tools.flatMap((data_tools) => [5, 30, 60, 600].map((minutes) => ({ frequency, harm, data_tools: [...data_tools], minutes })))),
  );

  it("harm never lets the level pass its cap, for every combination", () => {
    for (const i of all) expect(taskFit(i).level, JSON.stringify(i)).toBeLessThanOrEqual(cap[i.harm]);
  });
  it("reaches all four quadrants and is deterministic", () => {
    expect(new Set(all.map((i) => taskFit(i).quadrant)).size).toBe(4);
    for (const i of all) expect(taskFit(i)).toEqual(taskFit({ ...i }));
  });
  it("persona tasks", () => {
    // Shop owner weekly stock check, personal data in a sheet: fine to automate with approval.
    expect(taskFit({ frequency: "weekly", minutes: 60, harm: "medium", data_tools: ["spreadsheets"] })).toMatchObject({ quadrant: "add-checks", level: 3 });
    // Form to spreadsheet, daily, low harm.
    expect(taskFit({ frequency: "daily", minutes: 10, harm: "low", data_tools: ["spreadsheets"] })).toMatchObject({ quadrant: "start-here", level: 5 });
  });
});
