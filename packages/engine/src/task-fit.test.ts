import { describe, expect, it } from "vitest";
import type { TaskFitInput } from "@vibe-to-prod/schema";
import { rankTasks, taskFit } from "./task-fit.js";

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

  it("medium harm tops out at an agent you approve without a cap", () => {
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

describe("taskFit reason", () => {
  it("keeps a weekly, short, high-harm task yours and gives the level as a ceiling", () => {
    const r = taskFit({ frequency: "weekly", minutes: 10, harm: "high" });
    expect(r).toMatchObject({ quadrant: "keep-it-yours", level: 3 });
    expect(r.reason).toBe("It saves little time and a mistake is costly, so it is fine to keep doing it yourself. If you hand it over, stop at level 3.");
    expect(r.why).not.toMatch(/\bsave the steps\b/);
  });

  it.each([
    [{ frequency: "daily", minutes: 10, harm: "low" }, "start-here", /saves real time and a mistake is easy to fix.* level 3 fits\.$/],
    [{ frequency: "daily", minutes: 10, harm: "medium" }, "add-checks", /saves real time but a mistake is costly.* stop at level 3 and check each result\.$/],
    [{ frequency: "monthly", minutes: 10, harm: "low" }, "nice-to-have", /saves little time and a mistake is easy to fix.* level 1 is enough\.$/],
  ] satisfies [TaskFitInput, string, RegExp][])("%o → %s", (input, quadrant, line) => {
    const r = taskFit(input);
    expect(r.quadrant).toBe(quadrant);
    expect(r.reason).toMatch(line);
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
  it("gives one fixed reason line per quadrant, naming the result's level", () => {
    const lines = new Map<string, Set<string>>();
    for (const i of all) {
      const r = taskFit(i);
      expect(r.reason, JSON.stringify(i)).toContain(`level ${r.level}`);
      lines.set(r.quadrant, (lines.get(r.quadrant) ?? new Set()).add(r.reason.replace(/level \d/, "level N")));
    }
    expect([...lines.values()].map((s) => s.size)).toEqual([1, 1, 1, 1]);
    expect(new Set([...lines.values()].flatMap((s) => [...s])).size).toBe(4);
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

describe("rankTasks", () => {
  const r = (id: string, quadrant: "start-here" | "add-checks" | "nice-to-have" | "keep-it-yours", minutesPerMonth: number) => ({ id, quadrant, minutesPerMonth });
  const tasks = [r("keep", "keep-it-yours", 900), r("nice", "nice-to-have", 50), r("checks", "add-checks", 400), r("small", "start-here", 60), r("big", "start-here", 600)];

  it("puts Start here first, then Add checks, Nice to have, Keep it yours; more minutes first inside one", () => {
    expect(rankTasks(tasks).map((t) => t.id)).toEqual(["big", "small", "checks", "nice", "keep"]);
  });

  it("keeps input order on a tie and leaves the input alone", () => {
    const tie = [r("a", "add-checks", 100), r("b", "add-checks", 100), r("c", "add-checks", 100)];
    expect(rankTasks(tie).map((t) => t.id)).toEqual(["a", "b", "c"]);
    expect(rankTasks([...tie].reverse()).map((t) => t.id)).toEqual(["c", "b", "a"]);
    const before = tasks.map((t) => t.id);
    rankTasks(tasks, 2);
    expect(tasks.map((t) => t.id)).toEqual(before);
  });

  it.each([[0, []], [2, ["big", "small"]], [99, ["big", "small", "checks", "nice", "keep"]], [-1, []]] as const)("n = %s returns the top %o", (n, ids) => {
    expect(rankTasks(tasks, n).map((t) => t.id)).toEqual(ids);
  });

  it("ranks real taskFit results and passes extra fields through", () => {
    const fits = [
      { name: "rare", ...taskFit({ frequency: "monthly", minutes: 10, harm: "high" }) },
      { name: "daily", ...taskFit({ frequency: "daily", minutes: 30, harm: "low" }) },
    ];
    expect(rankTasks(fits, 1)).toEqual([fits[1]]);
  });
});
