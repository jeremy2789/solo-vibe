import { describe, expect, it } from "vitest";
import { health, healthBand, maxReportLength } from "./health.js";

const data = {
  checks: [
    { id: "check/low-one", severity: "low", title: "Low one" },
    { id: "check/crit-a", severity: "critical", title: "Crit A" },
    { id: "check/med", severity: "medium", title: "Med" },
    { id: "check/high", severity: "high", title: "High" },
    { id: "check/crit-b", severity: "critical", title: "Crit B" },
  ],
  concepts: [
    { id: "concept/backups", title: "Backups" },
    { id: "concept/secrets", title: "Secrets" },
  ],
} as const;
const score = (text: string) => health(text, data).score;

describe("health: score", () => {
  it("empty or id-free text scores 100, in good shape, with nothing to do", () => {
    for (const text of ["", "All good, nothing found.\n"]) {
      expect(health(text, data)).toEqual({ score: 100, band: "good", label: "In good shape", found: [], steps: [], readNext: [] });
    }
  });

  it.each([
    ["critical", "check/crit-a", 60],
    ["high", "check/high", 80],
    ["medium", "check/med", 90],
    ["low", "check/low-one", 95],
  ])("a %s check takes off its points", (_, id, want) => {
    expect(score(`1. ${id}`)).toBe(want);
  });

  it("adds up every check found and never goes below 0", () => {
    expect(score("check/high check/med check/low-one")).toBe(65);
    expect(score("check/crit-a check/crit-b check/high check/med check/low-one")).toBe(0);
  });

  it("counts each id once, however often it appears", () => {
    expect(score("check/crit-a, check/crit-a and `check/crit-a` again")).toBe(60);
    expect(health("concept/secrets check/med concept/secrets check/med", data).found).toEqual(["concept/secrets", "check/med"]);
  });

  it("ignores unknown ids, longer slugs and ids inside other words or paths", () => {
    expect(health("check/nope concept/nope check/crit-a-2 precheck/high src/check/high Check/high check/HIGH", data).found).toEqual([]);
  });

  it("finds ids next to punctuation, backticks, brackets and a trailing hyphen", () => {
    expect(health("(check/crit-a). `check/high`, [check/med] check/low-one- end", data).found).toEqual(["check/crit-a", "check/high", "check/med", "check/low-one"]);
  });

  it("scores checks only; a concept costs nothing and is listed to read next, in data order", () => {
    const r = health("Learn more: concept/secrets and concept/backups", data);
    expect(r.score).toBe(100);
    expect(r.steps).toEqual([]);
    expect(r.readNext).toEqual([data.concepts[0], data.concepts[1]]);
  });
});

describe("health: bands", () => {
  it.each([
    [0, "needs-work"],
    [49, "needs-work"],
    [50, "getting-there"],
    [79, "getting-there"],
    [80, "good"],
    [100, "good"],
  ] as const)("score %i is %s", (n, band) => {
    expect(healthBand(n)).toBe(band);
  });

  it("labels each band on real scores", () => {
    expect(health("check/crit-a check/high", data)).toMatchObject({ score: 40, band: "needs-work", label: "Needs work now" });
    expect(health("check/crit-a check/med", data)).toMatchObject({ score: 50, band: "getting-there", label: "Getting there" });
    expect(health("check/high", data)).toMatchObject({ score: 80, band: "good", label: "In good shape" });
  });
});

describe("health: next steps", () => {
  it("lists found checks worst first, data order within a severity, with points, a line and every extra field", () => {
    const r = health("check/low-one check/crit-b check/med check/high check/crit-a", data);
    expect(r.steps.map((s) => s.id)).toEqual(["check/crit-a", "check/crit-b", "check/high", "check/med", "check/low-one"]);
    expect(r.steps[0]).toEqual({ id: "check/crit-a", severity: "critical", title: "Crit A", points: 40, line: "Critical: fix this first, before anything else." });
    expect(r.steps.map((s) => s.points)).toEqual([40, 40, 20, 10, 5]);
  });

  it("same text, same result", () => {
    const text = "check/med concept/backups check/crit-b";
    expect(health(text, data)).toEqual(health(text, data));
  });
});

describe("health: untrusted text", () => {
  it(`reads only the first ${maxReportLength} characters`, () => {
    const pad = "x ".repeat(maxReportLength / 2);
    expect(score(`check/high ${pad}`)).toBe(80);
    expect(score(`${pad}check/high`)).toBe(100);
  });

  it("stays fast on huge and hostile input", () => {
    const start = performance.now();
    for (const text of [`check/${"-".repeat(5_000_000)}x`, "check/".repeat(1_000_000), `concept/${"a-".repeat(2_000_000)}`]) {
      expect(score(text)).toBe(100);
    }
    expect(performance.now() - start).toBeLessThan(2000);
  });

  it("treats HTML and script text as plain text", () => {
    expect(health('<script>alert("check/high")</script><img src=x onerror="check/med">', data).found).toEqual(["check/high", "check/med"]);
  });

  it("rejects malformed data or a non-string report", () => {
    expect(() => health("", { checks: [{ id: "check/x", severity: "scary" }], concepts: [] } as never)).toThrow();
    expect(() => health("", { checks: [], concepts: [{ id: "check/x" }] })).toThrow();
    expect(() => health(42 as unknown as string, data)).toThrow(TypeError);
  });
});
