import { dataTools, harmLevels, PickerAnswers, pickerQuestions, ShipAnswers, shipStatuses, TaskFitInput, taskFrequencies } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { checkAnswers, checkShipAnswers, checkTask } from "./script-input.js";

// The hand checks must accept and reject exactly what the Zod schemas do, with the same output.
const same = (hand: () => unknown, zod: { success: boolean; data?: unknown }) => {
  if (zod.success) expect(hand()).toEqual(zod.data);
  else expect(hand).toThrow();
};

describe("checkAnswers mirrors PickerAnswers", () => {
  it.each([
    {},
    { audience: "public", login: "one-role", data: "personal", money: "one-off" },
    { connects: ["email", "email", "crm"] },
    { connects: [] },
    { audience: "everyone" },
    { shoe: "big" },
    { connects: "email" },
    { connects: ["fax"] },
    { audience: ["public"] },
    { users: 100 },
    [],
    null,
    "public",
  ])("%j", (raw) => {
    same(() => checkAnswers(raw, pickerQuestions), PickerAnswers.safeParse(raw));
  });

  it("refuses a __proto__ key from JSON", () => {
    expect(() => checkAnswers(JSON.parse('{"__proto__":"x"}'), pickerQuestions)).toThrow(/unknown question/);
  });
});

describe("checkTask mirrors TaskFitInput", () => {
  const allowed = { frequency: taskFrequencies, harm: harmLevels, data_tools: dataTools };
  it.each([
    { frequency: "weekly", minutes: 30, harm: "low" },
    { task: "Write the digest", frequency: "daily", minutes: 1440, harm: "high", data_tools: ["email", "crm"] },
    { task: "", frequency: "rarely", minutes: 0.5, harm: "medium", data_tools: [] },
    { frequency: "weekly", minutes: 0, harm: "low" },
    { frequency: "weekly", minutes: 1441, harm: "low" },
    { frequency: "weekly", minutes: "30", harm: "low" },
    { frequency: "hourly", minutes: 30, harm: "low" },
    { frequency: "weekly", minutes: 30, harm: "none" },
    { frequency: "weekly", minutes: 30 },
    { frequency: "weekly", minutes: 30, harm: "low", data_tools: ["email", "email"] },
    { frequency: "weekly", minutes: 30, harm: "low", data_tools: ["fax"] },
    { frequency: "weekly", minutes: 30, harm: "low", data_tools: "email" },
    { frequency: "weekly", minutes: 30, harm: "low", owner: "me" },
    { task: "x".repeat(201), frequency: "weekly", minutes: 30, harm: "low" },
    { task: 7, frequency: "weekly", minutes: 30, harm: "low" },
    [],
    null,
  ])("%j", (raw) => {
    same(() => checkTask(raw, allowed), TaskFitInput.safeParse(raw));
  });

  it("names the task that is wrong", () => {
    expect(() => checkTask({ frequency: "weekly", minutes: 30, harm: "none" }, allowed, "task 2")).toThrow(/^task 2: harm must be one of: low, medium, high$/);
  });
});

describe("checkShipAnswers mirrors ShipAnswers", () => {
  it.each([
    {},
    { "check/secrets-in-repo": "pass", "concept/backups": "fail", "concept/hosting": "unsure" },
    { "decision/choose-stack-tier": "pass" },
    { "check/secrets-in-repo": "yes" },
    { "check/secrets-in-repo": true },
    { "stage/ship": "pass" },
    { "check/Secrets": "pass" },
    { "check/": "pass" },
    { "secrets-in-repo": "pass" },
    { "check/a--b": "pass" },
    ["check/secrets-in-repo"],
    null,
    "pass",
  ])("%j", (raw) => {
    same(() => checkShipAnswers(raw, shipStatuses), ShipAnswers.safeParse(raw));
  });

  it("refuses a __proto__ key from JSON", () => {
    expect(() => checkShipAnswers(JSON.parse('{"__proto__":"pass"}'), shipStatuses)).toThrow(/not an item id/);
  });
});
