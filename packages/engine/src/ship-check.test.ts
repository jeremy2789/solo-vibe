import { describe, expect, it } from "vitest";
import { type ShipItem, type ShipStatus, shipVerdict } from "./ship-check.js";

const items: ShipItem[] = [
  { id: "concept/low", severity: "low" },
  { id: "check/crit", severity: "critical" },
  { id: "check/med", severity: "medium" },
  { id: "check/high", severity: "high" },
  { id: "check/crit-2", severity: "critical" },
];
const allPass = Object.fromEntries(items.map((i) => [i.id, "pass"])) as Record<string, ShipStatus>;
const verdict = (changes: Record<string, ShipStatus>) => shipVerdict({ ...allPass, ...changes }, items).verdict;

describe("shipVerdict: the go/no-go rule", () => {
  it.each([
    ["everything done", {}, "go"],
    ["a failed critical item", { "check/crit": "fail" }, "not-yet"],
    ["a failed high item", { "check/high": "fail" }, "not-yet"],
    ["an unsure critical item", { "check/crit-2": "unsure" }, "not-yet"],
    ["an unsure high item", { "check/high": "unsure" }, "go-after-fixes"],
    ["a failed medium item", { "check/med": "fail" }, "go-after-fixes"],
    ["a failed low item", { "concept/low": "fail" }, "go-after-fixes"],
    ["an unsure medium item", { "check/med": "unsure" }, "go-after-fixes"],
    ["an unsure low item", { "concept/low": "unsure" }, "go-after-fixes"],
    ["every medium and low item failed", { "check/med": "fail", "concept/low": "fail" }, "go-after-fixes"],
    ["a blocker among small fixes", { "check/med": "fail", "check/crit": "unsure" }, "not-yet"],
  ] satisfies [string, Record<string, ShipStatus>, string][])("%s: %s", (_, changes, want) => {
    expect(verdict(changes)).toBe(want);
  });

  it("lists every item by severity, keeping checklist order within one, with a reason line", () => {
    const r = shipVerdict({ ...allPass, "check/crit-2": "unsure", "check/high": "fail", "check/med": "unsure" }, items);
    expect(r.items).toEqual([
      { id: "check/crit", severity: "critical", status: "pass", reason: "Done." },
      { id: "check/crit-2", severity: "critical", status: "unsure", reason: "Not sure, and it is critical: find out before you launch." },
      { id: "check/high", severity: "high", status: "fail", reason: "Not done, and it is high: fix it before you launch." },
      { id: "check/med", severity: "medium", status: "unsure", reason: "Not sure: check it when you can. It does not block launch." },
      { id: "concept/low", severity: "low", status: "pass", reason: "Done." },
    ]);
  });

  it.each([
    [{ id: "check/a", severity: "high" }, "unsure", "Not sure: find out before you launch. If it is not done, fix it first."],
    [{ id: "check/a", severity: "medium" }, "fail", "Not done: fix it soon. It does not block launch."],
    [{ id: "check/a", severity: "critical" }, "fail", "Not done, and it is critical: fix it before you launch."],
  ] satisfies [ShipItem, ShipStatus, string][])("%j %s → %s", (item, status, reason) => {
    expect(shipVerdict({ [item.id]: status }, [item]).items[0]?.reason).toBe(reason);
  });

  it("keeps extra item fields, such as the title", () => {
    expect(shipVerdict({ "check/a": "pass" }, [{ id: "check/a", severity: "low", title: "A" }]).items[0]?.title).toBe("A");
  });

  it("is deterministic", () => {
    const answers = { ...allPass, "check/med": "fail" as const };
    expect(shipVerdict(answers, items)).toEqual(shipVerdict(answers, items));
  });

  it("refuses a missing answer, an item not on the list and a bad status", () => {
    const { "check/high": _, ...short } = allPass;
    expect(() => shipVerdict(short, items)).toThrow("answer every item; missing: check/high");
    expect(() => shipVerdict({ ...allPass, "check/nope": "pass" }, items)).toThrow("not on this checklist: check/nope");
    expect(() => shipVerdict({ ...allPass, "check/high": "yes" } as never, items)).toThrow();
  });
});
