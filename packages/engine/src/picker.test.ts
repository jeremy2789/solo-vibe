import { describe, expect, it } from "vitest";
import { fires, type PickerData, pick } from "./picker.js";

const arch = (id: string, order: number, match: PickerData["archetypes"][number]["match"]) => ({ id, title: id, order, match });
const data: PickerData = {
  archetypes: [
    arch("archetype/static", 1, [
      { when: { login: ["none"] }, points: 3, because: "nobody logs in" },
      { when: { login: ["one-role", "roles"] }, points: -6, because: "people log in" },
    ]),
    arch("archetype/app", 2, [
      { when: { login: ["one-role", "roles"] }, points: 2, because: "people log in" },
      { when: { money: ["one-off"] }, points: 4, because: "it takes payments" },
    ]),
  ],
  constraints: [
    { id: "managed-auth", label: "managed sign-in", when: { login: ["one-role", "roles"] }, because: "people log in" },
    { id: "encryption", label: "encryption", when: { data: ["sensitive"] }, because: "you store sensitive data" },
    { id: "managed-auth", label: "managed sign-in", when: { data: ["sensitive"] }, because: "you store sensitive data" },
    { id: "data-region", label: "a data region", when: { data: ["personal", "sensitive"], region: ["eu-uk"] }, because: "GDPR applies" },
  ],
};

describe("fires", () => {
  it("matches any listed value and ANDs the questions", () => {
    expect(fires({ login: ["none", "roles"] }, { login: "roles" })).toBe(true);
    expect(fires({ data: ["sensitive"], region: ["eu-uk"] }, { data: "sensitive", region: "us" })).toBe(false);
    expect(fires({ data: ["sensitive"], region: ["eu-uk"] }, { data: "sensitive", region: "eu-uk" })).toBe(true);
  });
  it("never matches an unanswered question", () => {
    expect(fires({ login: ["none"] }, {})).toBe(false);
  });
  it("matches a multi-choice answer on any overlap, and an empty answer on nothing", () => {
    expect(fires({ connects: ["crm", "email"] }, { connects: ["spreadsheets", "email"] })).toBe(true);
    expect(fires({ connects: ["crm"] }, { connects: ["email"] })).toBe(false);
    expect(fires({ connects: ["crm"] }, { connects: [] })).toBe(false);
  });
});

describe("pick", () => {
  it("scores archetypes and explains the winner", () => {
    const r = pick({ login: "none" }, data);
    expect(r.best).toEqual({ id: "archetype/static", title: "archetype/static", score: 3, reasons: ["Fits because nobody logs in."] });
    expect(r.runnerUp).toMatchObject({ id: "archetype/app", score: 0, reasons: [] });
    expect(r.constraints).toEqual([]);
  });

  it("lists negative rules as 'fits less well', biggest effect first", () => {
    const r = pick({ login: "roles", money: "one-off" }, data);
    expect(r.best).toMatchObject({ id: "archetype/app", score: 6, reasons: ["Fits because it takes payments.", "Fits because people log in."] });
    expect(r.runnerUp).toMatchObject({ id: "archetype/static", score: -6, reasons: ["Fits less well because people log in."] });
  });

  it("breaks a tie by lower order, then by id", () => {
    const rule = [{ when: { login: ["none"] }, points: 1, because: "nobody logs in" }] satisfies PickerData["archetypes"][number]["match"];
    const tie = { ...data, archetypes: [arch("archetype/later", 2, rule), arch("archetype/first", 1, rule)] };
    expect(pick({ login: "none" }, tie).best?.id).toBe("archetype/first");
    const same = { ...data, archetypes: [arch("archetype/b", 1, rule), arch("archetype/a", 1, rule)] };
    expect(pick({ login: "none" }, same).best?.id).toBe("archetype/a");
    expect(pick({ login: "none" }, { ...same, archetypes: [...same.archetypes].reverse() }).best?.id).toBe("archetype/a");
  });

  it("suggests nothing when no archetype scores above 0", () => {
    expect(pick({}, data)).toMatchObject({ best: null, runnerUp: null });
    const onlyMinus = { ...data, archetypes: data.archetypes.slice(0, 1) };
    expect(pick({ login: "roles", data: "sensitive" }, onlyMinus)).toMatchObject({ best: null, runnerUp: null });
    // Constraints still apply without a shape.
    expect(pick({ login: "roles", data: "sensitive" }, onlyMinus).constraints.map((c) => c.id)).toEqual(["managed-auth", "encryption"]);
  });

  it("merges constraints by id in rules-file order, with one reason per rule", () => {
    const r = pick({ login: "roles", data: "sensitive", region: "eu-uk" }, data);
    expect(r.constraints).toEqual([
      { id: "managed-auth", label: "managed sign-in", reasons: ["We suggest managed sign-in because people log in.", "We suggest managed sign-in because you store sensitive data."] },
      { id: "encryption", label: "encryption", reasons: ["We suggest encryption because you store sensitive data."] },
      { id: "data-region", label: "a data region", reasons: ["We suggest a data region because GDPR applies."] },
    ]);
  });

  it("drops a duplicate reason", () => {
    const dup = { ...data, constraints: [data.constraints[1], data.constraints[1]].filter((c) => c !== undefined) };
    expect(pick({ data: "sensitive" }, dup).constraints[0]?.reasons).toHaveLength(1);
  });

  it("gives the same result for the same answers", () => {
    const a = { login: "roles", money: "one-off", data: "sensitive", region: "eu-uk" } as const;
    expect(pick(a, data)).toEqual(pick({ ...a }, data));
  });

  it("returns no runner-up with one archetype", () => {
    const r = pick({ login: "none" }, { ...data, archetypes: data.archetypes.slice(0, 1) });
    expect(r.best?.id).toBe("archetype/static");
    expect(r.runnerUp).toBeNull();
  });

  it("rejects invalid answers and empty archetype lists", () => {
    expect(() => pick({ login: "maybe" } as never, data)).toThrow();
    expect(() => pick({ colour: "red" } as never, data)).toThrow();
    expect(() => pick({}, { ...data, archetypes: [] })).toThrow(/at least one archetype/);
  });
});
