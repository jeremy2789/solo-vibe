// Vietnamese reason lines (decision 0007): same answers give the same result in both languages,
// and English stays the default.
import { dataTools, harmLevels, taskFrequencies, type TaskFitInput } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { health } from "./health.js";
import { type PickerData, pick } from "./picker.js";
import { type ShipItem, type ShipStatus, shipVerdict } from "./ship-check.js";
import { taskFit } from "./task-fit.js";

const noReasons = <T extends object>(x: T) => JSON.parse(JSON.stringify(x, (k, v) => (k === "reason" || k === "reasons" || k === "why" ? undefined : v)));
const english = /\b(?:because|Fits|suggest|level|It saves|Not done|Not sure|Done|launch|repeat)\b/;

describe("picker in Vietnamese", () => {
  const data: PickerData = {
    archetypes: [
      { id: "archetype/a", title: "A", order: 1, match: [{ when: { login: ["none"] }, points: 3, because: "không ai đăng nhập" }, { when: { login: ["roles"] }, points: -4, because: "có người đăng nhập" }] },
      { id: "archetype/b", title: "B", order: 2, match: [{ when: { login: ["roles"] }, points: 2, because: "có người đăng nhập" }] },
    ],
    constraints: [{ id: "managed-auth", label: "một dịch vụ đăng nhập có sẵn", when: { login: ["roles"] }, because: "có người đăng nhập" }],
  };

  it.each([{}, { login: "none" }, { login: "roles" }] as const)("gives the same ids and scores for %o", (answers) => {
    expect(noReasons(pick(answers, data, "vi"))).toEqual(noReasons(pick(answers, data)));
  });

  it("writes plain Vietnamese reason lines around the content text", () => {
    const r = pick({ login: "roles" }, data, "vi");
    expect(r.best?.reasons).toEqual(["Phù hợp vì có người đăng nhập."]);
    expect(r.runnerUp?.reasons).toEqual(["Kém phù hợp hơn vì có người đăng nhập."]);
    expect(r.constraints[0]?.reasons).toEqual(["Chúng tôi gợi ý một dịch vụ đăng nhập có sẵn vì có người đăng nhập."]);
  });

  it("keeps English as the default", () => {
    expect(pick({ login: "roles" }, data).best?.reasons).toEqual(["Fits because có người đăng nhập."]);
    expect(pick({ login: "roles" }, data, "en")).toEqual(pick({ login: "roles" }, data));
  });
});

describe("task fit in Vietnamese", () => {
  // Every frequency x harm x a few minute and tool counts: covers each quadrant, level and the cap.
  const inputs: TaskFitInput[] = taskFrequencies.flatMap((frequency) =>
    harmLevels.flatMap((harm) => [5, 60, 240].flatMap((minutes) => [[], [dataTools[0]], [dataTools[0], dataTools[1]]].map((data_tools) => ({ frequency, harm, minutes, data_tools })))),
  );

  it("gives the same quadrant and level for every input", () => {
    for (const t of inputs) expect(noReasons(taskFit(t, "vi"))).toEqual(noReasons(taskFit(t)));
  });

  it("writes every reason and why line in Vietnamese, with the level number", () => {
    const lines = (lang: "en" | "vi") => new Set(inputs.flatMap((t) => [taskFit(t, lang).reason, taskFit(t, lang).why]));
    // One Vietnamese line for each English one, and none of them left in English.
    expect(lines("vi").size).toBe(lines("en").size);
    for (const l of lines("vi")) expect(l).not.toMatch(english);
    const r = taskFit({ frequency: "weekly", minutes: 30, harm: "low" }, "vi");
    expect(r.reason).toContain(`bậc ${r.level}`);
  });
});

describe("ship check in Vietnamese", () => {
  const items: ShipItem[] = (["critical", "high", "medium", "low"] as const).map((severity) => ({ id: `check/${severity}`, severity }));
  const statuses: ShipStatus[] = ["pass", "fail", "unsure"];

  it("gives the same verdict and order for every answer mix", () => {
    for (const s of statuses) {
      for (const t of statuses) {
        const answers = Object.fromEntries(items.map((i, n) => [i.id, n % 2 ? s : t]));
        expect(noReasons(shipVerdict(answers, items, "vi"))).toEqual(noReasons(shipVerdict(answers, items)));
      }
    }
  });

  it("writes every reason line in Vietnamese", () => {
    const lines = new Set(statuses.flatMap((s) => shipVerdict(Object.fromEntries(items.map((i) => [i.id, s])), items, "vi").items.map((i) => i.reason)));
    expect([...lines].sort()).toEqual(
      [
        "Đã xong.",
        "Chưa xong, và mức độ là nghiêm trọng: hãy sửa trước khi ra mắt.",
        "Chưa xong, và mức độ là cao: hãy sửa trước khi ra mắt.",
        "Chưa xong: hãy sửa sớm. Mục này không chặn việc ra mắt.",
        "Chưa chắc, và mức độ là nghiêm trọng: hãy tìm hiểu rõ trước khi ra mắt.",
        "Chưa chắc: hãy tìm hiểu rõ trước khi ra mắt. Nếu chưa xong, hãy sửa trước.",
        "Chưa chắc: hãy kiểm tra khi có thể. Mục này không chặn việc ra mắt.",
      ].sort(),
    );
  });
});

describe("health score in Vietnamese", () => {
  const data = {
    checks: [
      { id: "check/crit-a", severity: "critical" },
      { id: "check/crit-b", severity: "critical" },
      { id: "check/low-one", severity: "low" },
    ],
    concepts: [{ id: "concept/backups" }],
  } as const;

  it("gives the same score, found ids and order; only the band label and step lines change", () => {
    const text = "check/crit-a check/low-one concept/backups";
    const en = health(text, data);
    const vi = health(text, data, "vi");
    expect(vi.label).toBe("Sắp ổn rồi");
    expect([health("check/crit-a check/crit-b", data, "vi").label, health("", data, "vi").label]).toEqual(["Cần sửa ngay", "Đang ổn"]);
    expect(vi.steps.map((s) => s.line)).toEqual(["Nghiêm trọng: hãy sửa mục này trước tiên.", "Thấp: hãy sửa mục này khi có thể."]);
    const strip = (r: typeof en) => ({ ...r, label: "", steps: r.steps.map((s) => ({ ...s, line: "" })) });
    expect(strip(vi)).toEqual(strip(en));
  });
});
