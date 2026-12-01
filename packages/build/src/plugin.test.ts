// Runs the generated plugin scripts. turbo.json makes this package's test wait for its own build,
// which rewrites plugin/skills/, so the script under test is never half-written.
import { execFileSync, spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { pick } from "@vibe-to-prod/engine/picker";
import { shipVerdict } from "@vibe-to-prod/engine/ship-check";
import { rankTasks, taskFit } from "@vibe-to-prod/engine/task-fit";
import { harmLevels, type PickerAnswers, type TaskFitInput } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { compile, loadContent } from "./index.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const skills = join(root, "plugin/skills");
const sample = (name: string) => join(root, "evals/samples", name);
const script = join(skills, "review/scripts/vibe-scan.js");
const run = (dir: string) =>
  JSON.parse(execFileSync("node", [script, dir], { encoding: "utf8" })) as {
    findings: { check: string; file?: string }[];
    skipped: number;
  };
const node = (path: string, arg?: string) => spawnSync("node", arg === undefined ? [join(skills, path)] : [join(skills, path), arg], { encoding: "utf8" });
const { web, mcp } = compile(loadContent(join(root, "content")).items, {}, "");

describe("generated plugin script: node vibe-scan.js", () => {
  it("flags leaky-app and prints no secret value", () => {
    const out = run(sample("leaky-app"));
    expect(out.findings.map((f) => `${f.check} ${f.file}`).sort()).toEqual([
      "check/no-error-tracking package.json",
      "check/no-gitignore .gitignore",
      "check/secrets-in-repo config.js",
      "check/secrets-in-repo db.js",
      "check/secrets-in-repo settings.py",
    ]);
    expect(out.skipped).toBe(0);
    for (const v of ["AKIAIOSFODNN7EXAMPLE", "Tr0ub4dor", "fake-test-pw-0000"]) expect(JSON.stringify(out)).not.toContain(v);
  });

  it("reports nothing on clean-app", () => {
    expect(run(sample("clean-app")).findings).toEqual([]);
  });
});

describe("plugin scripts stay dependency-free", () => {
  it("import only node: built-ins and files beside them", () => {
    for (const dir of ["review", "start", "find-tasks", "ship-check", "maintain"]) {
      const folder = join(skills, dir, "scripts");
      for (const f of readdirSync(folder).filter((n) => n.endsWith(".js"))) {
        const text = readFileSync(join(folder, f), "utf8");
        // Dynamic loads could take any specifier, so none are allowed.
        expect(text, `${dir}/scripts/${f}`).not.toMatch(/\bimport\(|\brequire\(/);
        for (const m of text.matchAll(/^\s*(?:(?:import|export)\b[^;]*?from\s+|import\s+)["']([^"']+)["']/gm)) {
          expect(m[1], `${dir}/scripts/${f}`).toMatch(/^(?:node:|\.\/)/);
          if (m[1]?.startsWith("./")) expect(readdirSync(folder), `${dir}/scripts/${f}`).toContain(m[1].slice(2));
        }
      }
    }
  });
});

// The six persona answers that pin one archetype each (index.test.ts), plus edge cases.
const personas: [string, PickerAnswers][] = [
  ["a landing page", { audience: "public", login: "none", data: "public", money: "none" }],
  ["form to sheet to email", { audience: "just-me", login: "none", connects: ["spreadsheets", "email"] }],
  ["a shop stock tracker", { audience: "my-team", users: "under-100", login: "one-role", data: "personal", money: "none" }],
  ["a salon booking app", { audience: "public", users: "hundreds", login: "one-role", data: "personal", money: "one-off" }],
  ["a B2B reporting tool", { audience: "public", login: "roles", data: "personal", money: "subscriptions" }],
  ["a chatbot over your docs", { audience: "public", login: "none", data: "public", ai: "search-docs" }],
  ["solo founder SaaS", { audience: "public", users: "hundreds", login: "one-role", data: "personal", money: "subscriptions" }],
  ["sensitive data in the EU", { login: "roles", data: "sensitive", region: "eu-uk" }],
  ["no answers", {}],
];

describe("generated plugin script: node vibe-pick.js", () => {
  it.each(personas)("%s: same result as the engine", (_, answers) => {
    const r = node("start/scripts/vibe-pick.js", JSON.stringify(answers));
    expect(r.status, r.stderr).toBe(0);
    expect(JSON.parse(r.stdout)).toEqual(pick(answers, web));
  });

  it.each([
    ["no argument", undefined, /pass the answers as one JSON argument/],
    ["broken JSON", "{audience:", /not valid JSON/],
    ["a list", "[]", /must be a JSON object/],
    ["an unknown question", '{"shoe":"big"}', /unknown question "shoe"/],
    ["an unknown answer", '{"audience":"everyone"}', /audience must be one of: just-me, my-team, public/],
    ["a single connects", '{"connects":"email"}', /connects must be a list/],
  ])("refuses %s with a plain error and exit 1", (_, arg, message) => {
    const r = node("start/scripts/vibe-pick.js", arg);
    expect(r.status).toBe(1);
    expect(r.stdout).toBe("");
    expect(r.stderr).toMatch(message);
  });
});

describe("generated plugin script: node vibe-task-fit.js", () => {
  const tasks: TaskFitInput[] = web.domains.flatMap((d) =>
    d.tasks.flatMap((t) => harmLevels.map((harm) => ({ task: t.task, frequency: t.frequency, minutes: t.minutes, harm, data_tools: harm === "low" ? ["email", "crm"] : [] }))),
  );

  it("gives every domain starter task the engine's result and rank, plus its level title", () => {
    const r = node("find-tasks/scripts/vibe-task-fit.js", JSON.stringify(tasks));
    expect(r.status, r.stderr).toBe(0);
    const titles = new Map(web.levels.map((l) => [l.id, l.title]));
    const out = JSON.parse(r.stdout) as Record<string, unknown>[];
    const rank = new Map(rankTasks(tasks.map((t, i) => ({ i, ...taskFit(t) }))).map((f, n) => [f.i, n + 1]));
    expect(out).toEqual(tasks.map((t, i) => ({ task: t.task, ...taskFit(t), levelTitle: titles.get(taskFit(t).levelId), rank: rank.get(i) })));
    for (const row of out) expect(row.levelTitle).toEqual(expect.any(String));
  });

  it("takes one task without a list or tools", () => {
    const r = node("find-tasks/scripts/vibe-task-fit.js", '{"frequency":"weekly","minutes":30,"harm":"low"}');
    expect(JSON.parse(r.stdout)).toEqual([{ task: null, ...taskFit({ frequency: "weekly", minutes: 30, harm: "low" }), levelTitle: "Playbook", rank: 1 }]);
  });

  it.each([
    ["no argument", undefined, /pass the tasks as one JSON argument/],
    ["bad minutes", '[{"frequency":"weekly","minutes":-5,"harm":"low"}]', /task 1: minutes must be a number above 0/],
    ["an unknown tool", '[{"frequency":"weekly","minutes":30,"harm":"low"},{"frequency":"weekly","minutes":30,"harm":"low","data_tools":["fax"]}]', /task 2: data_tools must be one of/],
    ["an extra field", '{"frequency":"weekly","minutes":30,"harm":"low","owner":"Ann"}', /unknown field "owner"/],
  ])("refuses %s with a plain error and exit 1", (_, arg, message) => {
    const r = node("find-tasks/scripts/vibe-task-fit.js", arg);
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(message);
  });
});

describe("generated plugin script: node vibe-ship.js", () => {
  const items = mcp.checklists.find((c) => c.id === "checklist/pre-launch")?.items.map(({ id, title, severity }) => ({ id, title, severity })) ?? [];
  const all = (status: string) => Object.fromEntries(items.map((i) => [i.id, status]));
  const one = (severity: string, status: string) => {
    const it = items.find((i) => i.severity === severity);
    if (!it) throw new Error(`no ${severity} item on the pre-launch list`);
    return { ...all("pass"), [it.id]: status };
  };

  it("ships the same scanner as the review skill", () => {
    for (const f of ["vibe-scan.js", "scan.js", "read-repo.js", "scan-data.json"]) {
      expect(readFileSync(join(skills, "ship-check/scripts", f), "utf8"), f).toBe(readFileSync(join(skills, "review/scripts", f), "utf8"));
    }
  });

  it.each([
    ["all done", all("pass"), "go"],
    ["all unsure", all("unsure"), "not-yet"],
    ["a critical unsure", one("critical", "unsure"), "not-yet"],
    ["a high fail", one("high", "fail"), "not-yet"],
    ["a high unsure", one("high", "unsure"), "go-after-fixes"],
    ["a medium fail", one("medium", "fail"), "go-after-fixes"],
    ["a low fail", one("low", "fail"), "go-after-fixes"],
  ])("%s: the engine's verdict and items", (_, answers, verdict) => {
    const r = node("ship-check/scripts/vibe-ship.js", JSON.stringify(answers));
    expect(r.status, r.stderr).toBe(0);
    expect(JSON.parse(r.stdout)).toEqual({ checklist: "checklist/pre-launch", ...shipVerdict(answers as never, items) });
    expect(JSON.parse(r.stdout).verdict).toBe(verdict);
  });

  it.each([
    ["no argument", undefined, /pass the answers as one JSON argument/],
    ["a list", "[]", /must be a JSON object/],
    ["a bad status", '{"check/secrets-in-repo":"yes"}', /check\/secrets-in-repo must be one of: pass, fail, unsure/],
    ["a key that is not an id", '{"secrets":"pass"}', /"secrets" is not an item id/],
    ["a missing item", '{"check/secrets-in-repo":"pass"}', /answer every item; missing: check\/open-database/],
    ["an item from another list", JSON.stringify({ ...all("pass"), "check/single-environment": "pass" }), /not on this checklist: check\/single-environment/],
  ])("refuses %s with a plain error and exit 1", (_, arg, message) => {
    const r = node("ship-check/scripts/vibe-ship.js", arg);
    expect(r.status).toBe(1);
    expect(r.stdout).toBe("");
    expect(r.stderr).toMatch(message);
  });
});

describe("generated plugin script: node vibe-maintain.js", () => {
  const items = mcp.checklists.find((c) => c.id === "checklist/monthly-maintenance")?.items.map(({ id, title, severity }) => ({ id, title, severity })) ?? [];
  const all = (status: string) => Object.fromEntries(items.map((i) => [i.id, status]));
  const one = (severity: string, status: string) => {
    const it = items.find((i) => i.severity === severity);
    if (!it) throw new Error(`no ${severity} item on the monthly list`);
    return { ...all("pass"), [it.id]: status };
  };

  it("ships the same scanner as the review skill and the same go/no-go script as ship-check", () => {
    for (const f of ["vibe-scan.js", "scan.js", "read-repo.js", "scan-data.json"]) {
      expect(readFileSync(join(skills, "maintain/scripts", f), "utf8"), f).toBe(readFileSync(join(skills, "review/scripts", f), "utf8"));
    }
    for (const [mine, theirs] of [["vibe-maintain.js", "vibe-ship.js"], ["ship-check-core.js", "ship-check-core.js"], ["script-input.js", "script-input.js"]] as const) {
      expect(readFileSync(join(skills, "maintain/scripts", mine), "utf8"), mine).toBe(readFileSync(join(skills, "ship-check/scripts", theirs), "utf8"));
    }
  });

  it.each([
    ["all done", all("pass"), "go"],
    ["all unsure", all("unsure"), "go-after-fixes"],
    ["a high fail", one("high", "fail"), "not-yet"],
    ["a high unsure", one("high", "unsure"), "go-after-fixes"],
    ["a medium fail", one("medium", "fail"), "go-after-fixes"],
    ["a low unsure", one("low", "unsure"), "go-after-fixes"],
  ])("%s: the engine's verdict and items", (_, answers, verdict) => {
    const r = node("maintain/scripts/vibe-maintain.js", JSON.stringify(answers));
    expect(r.status, r.stderr).toBe(0);
    expect(JSON.parse(r.stdout)).toEqual({ checklist: "checklist/monthly-maintenance", ...shipVerdict(answers as never, items) });
    expect(JSON.parse(r.stdout).verdict).toBe(verdict);
  });

  it.each([
    ["no argument", undefined, /pass the answers as one JSON argument/],
    ["a missing item", '{"check/no-backups":"pass"}', /answer every item; missing: check\/vulnerable-dependencies/],
    ["an item from the pre-launch list", JSON.stringify({ ...all("pass"), "check/secrets-in-repo": "pass" }), /not on this checklist: check\/secrets-in-repo/],
  ])("refuses %s with a plain error and exit 1", (_, arg, message) => {
    const r = node("maintain/scripts/vibe-maintain.js", arg);
    expect(r.status).toBe(1);
    expect(r.stdout).toBe("");
    expect(r.stderr).toMatch(message);
  });
});

describe("plugin manifests", () => {
  const json = (path: string) => JSON.parse(readFileSync(join(root, path), "utf8"));

  it("start the MCP server pinned to the same version", () => {
    const { version } = json("apps/mcp/package.json");
    expect(json("plugin/.claude-plugin/plugin.json").mcpServers).toEqual({ "vibe-to-prod": { command: "npx", args: ["-y", `@vibe-to-prod/mcp@${version}`] } });
  });

  it("carry the same version as apps/mcp/package.json", () => {
    const { version } = json("apps/mcp/package.json");
    expect([json("plugin/.claude-plugin/plugin.json").version, json("plugin/plugin.json").version, json(".claude-plugin/marketplace.json").metadata.version]).toEqual([version, version, version]);
  });
});

describe("clean reports name no passing check id (the /health score counts every known id)", () => {
  const skill = (dir: string) => readFileSync(join(skills, dir, "SKILL.md"), "utf8");
  const rule = "rint an id only for an item that is still open (not done or not sure); name passing items by title only, if at all.";

  it("review names the checks it ran by title only", () => {
    expect(skill("review")).toContain("No findings: say which checks you ran, by title only (no ids), and that it found nothing they cover.");
  });

  it("ship-check, maintain and handoff print ids only for open items", () => {
    for (const dir of ["ship-check", "maintain"]) expect(skill(dir), dir).toContain(`P${rule}`);
    expect(skill("handoff")).toContain(`In the checklist summary: p${rule}`);
  });

  it("handoff opens no secret files and maintain asks for no statement", () => {
    expect(skill("handoff")).toMatch(/Never open any `\.env\*` file except `\.env\.example`, nor\s+`\.dev\.vars`/);
    expect(skill("maintain")).toContain("Don't paste the statement or card numbers here.");
  });

  it("review, ship-check and maintain point the user to the Health check page", () => {
    for (const dir of ["review", "ship-check", "maintain"]) expect(skill(dir), dir).toContain("paste this report into the Health check page on the Vibe to Prod website: https://vibe-to-prod.jeremy2789.workers.dev/health");
  });
});
