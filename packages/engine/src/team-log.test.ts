import { TeamLogEntry } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { teamTotalsChecked, toCsvChecked } from "./team-log-core.js";
import { isLogEntry, type LogEntry, maxEntries, parseLog, teamTotals, toCsv } from "./team-log.js";

const known = ["playbook/a", "playbook/b", "playbook/c"];
const e = (playbook: string, date: string, minutes: number): LogEntry => ({ playbook, date, minutes });

// Every case the stored log can hold; the hand check and the Zod schema must agree on each.
const good: unknown[] = [
  e("playbook/a", "2026-12-01", 1),
  e("playbook/a", "2026-12-01", 1440),
  e("playbook/some-long-name", "2024-02-29", 30),
  e("playbook/a", "2000-02-29", 5),
  { ...e("playbook/a", "2026-01-31", 5), note: "extra fields are dropped" },
];
const bad: unknown[] = [
  e("playbook/a", "2026-02-30", 5),
  e("playbook/a", "2026-02-29", 5),
  e("playbook/a", "1900-02-29", 5),
  e("playbook/a", "2026-04-31", 5),
  e("playbook/a", "2026-13-01", 5),
  e("playbook/a", "2026-00-10", 5),
  e("playbook/a", "2026-01-00", 5),
  e("playbook/a", "2026-1-01", 5),
  e("playbook/a", " 2026-01-01", 5),
  e("playbook/a", "2026-01-01T00:00:00Z", 5),
  e("playbook/a", "2026-12-01", 0),
  e("playbook/a", "2026-12-01", -30),
  e("playbook/a", "2026-12-01", 1441),
  e("playbook/a", "2026-12-01", 1e9),
  e("playbook/a", "2026-12-01", 2.5),
  e("playbook/a", "2026-12-01", Number.NaN),
  e("playbook/a", "2026-12-01", Number.POSITIVE_INFINITY),
  { playbook: "playbook/a", date: "2026-12-01", minutes: "30" },
  e("=HYPERLINK(\"x\")", "2026-12-01", 5),
  e("playbook/a,evil", "2026-12-01", 5),
  e("check/secrets-in-repo", "2026-12-01", 5),
  e("playbook/A", "2026-12-01", 5),
  { playbook: "playbook/a", date: "2026-12-01" },
  null,
  "playbook/a,2026-12-01,5",
  42,
  [],
];

describe("team log: what counts as a valid entry", () => {
  it.each(good.map((x) => [JSON.stringify(x), x]))("accepts %s", (_, x) => {
    expect(isLogEntry(x)).toBe(true);
    expect(TeamLogEntry.safeParse(x).success).toBe(true);
  });
  it.each(bad.map((x) => [String(JSON.stringify(x)), x]))("rejects %s", (_, x) => {
    expect(isLogEntry(x)).toBe(false);
    expect(TeamLogEntry.safeParse(x).success).toBe(false);
  });
});

describe("parseLog: reading the stored log", () => {
  it("keeps only valid entries, as plain copies", () => {
    const plain = good.map((x) => {
      const { playbook, date, minutes } = x as LogEntry;
      return e(playbook, date, minutes);
    });
    expect(parseLog([...good, ...bad])).toEqual(plain);
  });
  it("reads a raw JSON string too", () => {
    expect(parseLog(JSON.stringify([e("playbook/a", "2026-12-01", 5), e("playbook/a", "2026-02-30", 5)]))).toEqual([e("playbook/a", "2026-12-01", 5)]);
  });
  it.each([["not json"], [null], [undefined], [{}], ['{"a":1}'], [42]])("gives [] for %s", (x) => {
    expect(parseLog(x)).toEqual([]);
  });
  it("caps the log at 10,000 entries, the first ones kept", () => {
    const many = Array.from({ length: maxEntries + 5 }, (_, i) => e("playbook/a", "2026-12-01", (i % 1440) + 1));
    const out = parseLog([e("playbook/a", "2026-02-30", 5), ...many]);
    expect(out).toHaveLength(maxEntries);
    expect(out[0]).toEqual(many[0]);
  });
});

describe("teamTotals", () => {
  const log = [
    e("playbook/b", "2026-11-03", 30),
    e("playbook/a", "2026-12-01", 20),
    e("playbook/a", "2026-10-15", 40),
    e("playbook/c", "2026-12-20", 60),
    e("playbook/b", "2026-12-02", 30),
  ];

  it("totals per playbook (most minutes first, then id) and per month (newest first)", () => {
    expect(teamTotals(log, known)).toEqual({
      total: 180,
      byPlaybook: [
        { id: "playbook/a", minutes: 60, runs: 2 },
        { id: "playbook/b", minutes: 60, runs: 2 },
        { id: "playbook/c", minutes: 60, runs: 1 },
      ],
      byMonth: [
        { month: "2026-12", minutes: 110 },
        { month: "2026-11", minutes: 30 },
        { month: "2026-10", minutes: 40 },
      ],
    });
  });

  it("orders by minutes before id", () => {
    const t = teamTotals([e("playbook/a", "2026-12-01", 10), e("playbook/c", "2026-12-01", 90)], known);
    expect(t.byPlaybook.map((p) => p.id)).toEqual(["playbook/c", "playbook/a"]);
  });

  it("drops unknown playbook ids and invalid entries", () => {
    const t = teamTotals([...log, e("playbook/gone", "2026-12-01", 500), ...(bad as LogEntry[])], known);
    expect(t.total).toBe(180);
    expect(t.byPlaybook.map((p) => p.id)).not.toContain("playbook/gone");
  });

  it("is empty for an empty log or no known playbooks", () => {
    const empty = { total: 0, byPlaybook: [], byMonth: [] };
    expect(teamTotals([], known)).toEqual(empty);
    expect(teamTotals(log, [])).toEqual(empty);
  });

  it("counts at most 10,000 entries", () => {
    const many = Array.from({ length: maxEntries + 100 }, () => e("playbook/a", "2026-12-01", 1));
    expect(teamTotals(many, known).total).toBe(maxEntries);
  });

  it("throws when the known ids are not playbook ids", () => {
    expect(() => teamTotals(log, ["check/x"])).toThrow();
  });

  it("the core checks entries by hand too", () => {
    expect(teamTotalsChecked([...log, ...(bad as LogEntry[])], known).total).toBe(180);
  });
});

describe("toCsv", () => {
  it("writes the header and one row per valid entry, CRLF line ends", () => {
    expect(toCsv([e("playbook/a", "2026-12-01", 20), ...(bad as LogEntry[]), e("playbook/b", "2024-02-29", 1440)])).toBe(
      "playbook,date,minutes\r\nplaybook/a,2026-12-01,20\r\nplaybook/b,2024-02-29,1440\r\n",
    );
  });
  it("is the header alone for an empty log", () => {
    expect(toCsv([])).toBe("playbook,date,minutes\r\n");
  });
  it("never holds a formula, quote or extra comma", () => {
    const csv = toCsvChecked(bad as LogEntry[]);
    expect(csv).toBe("playbook,date,minutes\r\n");
    for (const line of toCsv(good as LogEntry[]).trim().split("\r\n")) {
      expect(line.split(",")).toHaveLength(3);
      expect(line).toMatch(/^[a-z0-9/,-]+$/);
    }
  });
});
