import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { pick } from "@vibe-to-prod/engine/picker";
import { taskFit } from "@vibe-to-prod/engine/task-fit";
import { type PickerAnswers, requiredSections } from "@vibe-to-prod/schema";
import { compile, crossCheck, draftFiles, type Loaded, loadContent, staleFiles } from "./index.js";

const contentDir = fileURLToPath(new URL("../../../content", import.meta.url));

describe("content/", () => {
  // This is the content validation step of `pnpm check`.
  const { items, errors } = loadContent(contentDir);

  it("has no schema or link errors", () => {
    expect(errors).toEqual([]);
  });

  it("has at least the week-2 slice", () => {
    const count = (t: string) => items.filter((i) => i.type === t).length;
    expect(count("concept")).toBeGreaterThanOrEqual(5);
    expect(count("check")).toBeGreaterThanOrEqual(3);
    expect(count("playbook")).toBeGreaterThanOrEqual(2);
  });

  it("has the M1 slice plus v0.2: 8 stages, 6 levels, 8 domains, 10 archetypes, 4 checklists, vendors and picker rules", () => {
    const count = (t: string) => items.filter((i) => i.type === t).length;
    expect([count("stage"), count("level"), count("domain"), count("archetype"), count("checklist")]).toEqual([8, 6, 8, 10, 4]);
    expect([count("vendors"), count("picker")]).toEqual([1, 1]);
  });

  it("names a link to a missing domain, decision or vendor", () => {
    const by = (t: string) => {
      const i = items.find((x) => x.type === t);
      if (!i) throw new Error(`no ${t} in content/`);
      return i;
    };
    const p = by("playbook");
    const s = by("stage");
    const l = by("level");
    const bad = [
      { ...p, data: { ...p.data, domain: "domain/nope" } },
      { ...s, data: { ...s.data, decisions: ["decision/nope"] } },
      { ...l, data: { ...l.data, tools: ["vendor/nope"] } },
    ] as Loaded[];
    const errors = crossCheck([...items.filter((i) => !bad.some((b) => b.file === i.file)), ...bad]);
    for (const ref of ["domain/nope", "decision/nope", "vendor/nope"]) expect(errors.some((e) => e.includes(`"${ref}"`))).toBe(true);
  });

  it("rejects a playbook that takes a core skill name", () => {
    const p = items.find((i) => i.type === "playbook");
    if (!p) throw new Error("no playbook in content/");
    const clash = { ...p, file: "playbooks/review.md", data: { ...p.data, id: "playbook/review" } } as Loaded;
    expect(crossCheck([...items, clash])).toEqual([expect.stringContaining('content/playbooks/review.md: playbook "review" would overwrite')]);
  });
});

describe("crossCheck stage entry points", () => {
  const { items } = loadContent(contentDir);
  const stages = items.filter((i) => i.type === "stage");

  it("marks idea, prototype and live on exactly one stage each: idea, requirements, ship", () => {
    const at = (e: string) => stages.filter((i) => i.type === "stage" && i.data.entry_for?.includes(e as never)).map((i) => i.data.id);
    expect([at("idea"), at("prototype"), at("live")]).toEqual([["stage/idea"], ["stage/requirements"], ["stage/ship"]]);
  });

  it("rejects an entry point on two stages or on none", () => {
    const ship = stages.find((i) => i.data.id === "stage/ship");
    const operate = stages.find((i) => i.data.id === "stage/operate");
    if (ship?.type !== "stage" || operate?.type !== "stage") throw new Error("no ship or operate stage");
    const twice = { ...operate, data: { ...operate.data, entry_for: ["live"] } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== operate), twice])).toEqual([
      'content/stages/: entry_for "live" must be on exactly one stage, found 2 (content/stages/ship.md, content/stages/operate.md)',
    ]);
    const none = { ...ship, data: { ...ship.data, entry_for: undefined } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== ship), none])).toEqual(['content/stages/: entry_for "live" must be on exactly one stage, found 0']);
  });
});

describe("crossCheck checklists", () => {
  const { items } = loadContent(contentDir);
  const lists = items.filter((i) => i.type === "checklist");

  it("puts every check on at least one checklist", () => {
    const listed = new Set(lists.flatMap((l) => (l.type === "checklist" ? l.data.items.map((it) => it.id) : [])));
    const checks = items.flatMap((i) => (i.type === "check" ? [i.data.id] : []));
    expect(checks).toHaveLength(10);
    for (const c of checks) expect(listed, c).toContain(c);
  });

  it("rejects a missing item, a check on no checklist and a missing pre-launch list", () => {
    const pre = lists.find((l) => l.data.id === "checklist/pre-launch");
    if (pre?.type !== "checklist") throw new Error("no pre-launch checklist");
    // no-privacy-policy is only on the pre-launch list.
    const others = items.filter((i) => i !== pre);
    const onlyPre = { ...pre, data: { ...pre.data, items: [...pre.data.items.filter((it) => it.id !== "check/no-privacy-policy"), { id: "concept/nope", ask: "Done?", severity: "low" }] } } as Loaded;
    expect(crossCheck([...others, onlyPre])).toEqual([
      'content/checklists/pre-launch.md: links to "concept/nope", which does not exist',
      "content/checks/no-privacy-policy.md: check/no-privacy-policy is on no checklist; add it to one in content/checklists/",
    ]);
    expect(crossCheck(items.filter((i) => i !== pre))).toEqual([
      "content/checks/no-privacy-policy.md: check/no-privacy-policy is on no checklist; add it to one in content/checklists/",
      "content/checklists/: checklist/pre-launch is missing; the ship-check skill runs it",
    ]);
  });

  it("rejects a missing monthly or before-handoff list, which maintain and handoff run", () => {
    const gone = ["checklist/monthly-maintenance", "checklist/before-handoff"];
    const errors = crossCheck(items.filter((i) => !(i.type === "checklist" && gone.includes(i.data.id))));
    expect(errors).toContain("content/checklists/: checklist/monthly-maintenance is missing; the maintain skill runs it");
    expect(errors).toContain("content/checklists/: checklist/before-handoff is missing; the handoff skill runs it");
  });
});

describe("stories", () => {
  const { items } = loadContent(contentDir);
  const stories = items.filter((i) => i.type === "story");

  it("has the six V0.3 stories, each labelled as an example, linking a check, sorted by id on the web", () => {
    const ids = ["story/deleted-database", "story/leaked-api-key", "story/no-backup-no-restore", "story/open-database", "story/surprise-cloud-bill", "story/tested-on-live"];
    expect(compile(items, {}, "").web.stories.map((s) => s.id)).toEqual(ids);
    for (const s of stories) {
      if (s.type !== "story") continue;
      expect(s.data.summary, s.file).toMatch(/^An example built from common cases, not one real event\./);
      expect(s.data.checks.length, s.file).toBeGreaterThan(0);
      expect(s.sections.at(-1)?.heading).toBe("Tell your agent");
    }
  });

  it("rejects a story that links a missing check or concept", () => {
    const s = stories[0];
    if (s?.type !== "story") throw new Error("no story in content/");
    const bad = { ...s, data: { ...s.data, checks: ["check/nope"], concepts: ["concept/nope"] } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== s), bad])).toEqual([
      `content/${s.file}: links to "check/nope", which does not exist`,
      `content/${s.file}: links to "concept/nope", which does not exist`,
    ]);
  });
});

describe("crossCheck picker rules", () => {
  const { items } = loadContent(contentDir);
  it("rejects one constraint id with two labels", () => {
    const p = items.find((i) => i.type === "picker");
    if (p?.type !== "picker") throw new Error("no picker-rules.yaml in content/");
    const first = p.data.constraints[0];
    if (!first) throw new Error("no constraints");
    const bad = { ...p, data: { ...p.data, constraints: [...p.data.constraints, { ...first, label: "another name" }] } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== p), bad])).toEqual([
      `content/picker-rules.yaml: constraint "${first.id}" has two labels, "${first.label}" and "another name"; use one`,
    ]);
  });
});

describe("crossCheck task playbooks", () => {
  const { items } = loadContent(contentDir);
  const domains = items.filter((i) => i.type === "domain");

  it("links every playbook from exactly one starter task in its own domain", () => {
    const linked = domains.flatMap((d) => (d.type === "domain" ? d.data.tasks.flatMap((t) => (t.playbook ? [t.playbook] : [])) : []));
    const playbooks = items.flatMap((i) => (i.type === "playbook" ? [i.data.id] : []));
    expect([...linked].sort()).toEqual([...playbooks].sort());
  });

  it("rejects a task linked to a missing playbook or one from another domain", () => {
    const [a, b] = domains;
    if (a?.type !== "domain" || b?.type !== "domain") throw new Error("need two domains in content/");
    const other = b.data.tasks.find((t) => t.playbook)?.playbook;
    if (!other) throw new Error("no linked task");
    const [t0, t1] = a.data.tasks;
    const bad = { ...a, data: { ...a.data, tasks: [{ ...t0, playbook: "playbook/nope" }, { ...t1, playbook: other }, ...a.data.tasks.slice(2)] } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== a), bad])).toEqual([
      `content/${a.file}: links to "playbook/nope", which does not exist`,
      `content/${a.file}: task "${t1?.task}" links to ${other}, which belongs to ${b.data.id}`,
    ]);
  });
});

describe("crossCheck vendor packages", () => {
  const { items } = loadContent(contentDir);
  it("rejects packages listed for a check the script does not run", () => {
    const v = items.find((i) => i.type === "vendors");
    if (v?.type !== "vendors") throw new Error("no vendors.yaml in content/");
    const first = v.data.vendors[0];
    if (!first) throw new Error("no vendors");
    const bad = { ...v, data: { ...v.data, vendors: [{ ...first, packages: { "check/open-database": ["x"] } }, ...v.data.vendors.slice(1)] } } as Loaded;
    expect(crossCheck([...items.filter((i) => i !== v), bad])).toEqual([
      `content/vendors.yaml: ${first.id} lists packages for "check/open-database", which the bundled script does not check`,
    ]);
  });
});

describe("loadContent errors", () => {
  const dir = mkdtempSync(join(tmpdir(), "vtp-content-"));
  mkdirSync(join(dir, "checks"));
  mkdirSync(join(dir, "concepts"));
  const check = (id: string, extra = "") =>
    `---\nid: ${id}\ntitle: T\nseverity: high\nstage: setup\ndetect:\n  script: scripts/vibe-scan.js\nconcept: concept/missing\nreview: draft\nlast_reviewed: 2026-11-29\n${extra}---\n## What's wrong\nx\n## Why it matters\nx\n## How to fix\nx\n## Tell your agent\nx\n`;
  writeFileSync(join(dir, "checks/a.md"), check("check/a"));
  writeFileSync(join(dir, "checks/b.md"), check("check/other"));
  writeFileSync(join(dir, "concepts/c.md"), check("check/c"));
  writeFileSync(join(dir, "checks/d.md"), check("check/d", "colour: red\n"));
  const { errors } = loadContent(dir);

  it.each([
    ["checks/a.md", 'links to "concept/missing"'],
    ["checks/a.md", 'no rule for "check/a"'],
    ["checks/b.md", "must match the file name"],
    ["concepts/c.md", "belongs in content/checks/"],
    ["checks/d.md", "colour"],
  ])("reports %s: %s", (file, msg) => {
    expect(errors.some((e) => e.startsWith(`content/${file}:`) && e.includes(msg))).toBe(true);
  });
});

describe("compile", () => {
  const { items } = loadContent(contentDir);
  const out = compile(items, { "review/scripts/vibe-scan.js": "// scanner" }, "# AGENTS.md\n- What it does: <one sentence>\n");

  it("sorts web content by id and keeps sections", () => {
    const ids = out.web.concepts.map((c) => c.id);
    expect(ids).toEqual([...ids].sort());
    expect(out.web.concepts[0]?.sections.at(-1)?.heading).toBe("Tell your agent");
    for (const p of out.web.playbooks) expect(p.sections.map((s) => s.heading).slice(-2)).toEqual(["Tell your agent", "Last step: human check"]);
  });

  it("derives each archetype's monthly cost from its simplest and standard tiers", () => {
    const site = out.web.archetypes.find((a) => a.id === "archetype/static-site");
    expect(site?.monthly_cost).toEqual({ min_usd: 0, max_usd: 20 });
    for (const a of out.web.archetypes) {
      const { simplest, standard } = a.stack_tiers;
      expect(a.monthly_cost.min_usd).toBe(Math.min(simplest.monthly_cost.min_usd, standard.monthly_cost.min_usd));
      expect(a.monthly_cost.max_usd).toBe(Math.max(simplest.monthly_cost.max_usd, standard.monthly_cost.max_usd));
    }
  });

  it("indexes every concept, check, playbook and story for MCP", () => {
    expect(out.mcp.lessons).toHaveLength(items.filter((i) => ["concept", "check", "playbook", "story"].includes(i.type)).length);
    expect(out.mcp.lessons.find((l) => l.id === "story/leaked-api-key")).toMatchObject({ type: "story", summary: expect.stringContaining("not one real event") });
    expect(out.mcp.checks.map((c) => c.id)).toContain("check/open-database");
  });

  it("indexes checklists for MCP with titles and severities; a check item takes both from its check", () => {
    expect(out.mcp.checklists.map((c) => c.id)).toEqual(["checklist/before-handoff", "checklist/monthly-maintenance", "checklist/pre-launch", "checklist/security"]);
    const pre = out.mcp.checklists.find((c) => c.id === "checklist/pre-launch");
    const raw = out.web.checklists.find((c) => c.id === "checklist/pre-launch");
    expect(pre?.items.map((it) => it.id)).toEqual(raw?.items.map((it) => it.id));
    expect(pre?.items[0]).toEqual({ id: "check/secrets-in-repo", title: out.web.checks.find((c) => c.id === "check/secrets-in-repo")?.title, severity: "critical" });
    for (const c of out.mcp.checklists) for (const it of c.items) expect(it.title, it.id).not.toBe(it.id);
    expect(pre?.items.find((it) => it.id === "concept/payments")).toMatchObject({ severity: "high", ask: expect.stringMatching(/\?/) });
    // The web gets the same resolved list plus card links and its intro; MCP gets neither.
    expect(raw?.items.find((it) => it.id === "check/secrets-in-repo")?.href).toBe("/checks/secrets-in-repo");
    expect(raw?.items.find((it) => it.id === "concept/payments")?.href).toBe("/concepts/payments");
    expect(raw?.sections.length).toBeGreaterThan(0);
    expect(pre).not.toHaveProperty("sections");
    expect(pre).not.toHaveProperty("last_reviewed");
  });

  it("generates the explain, review and playbook skills, marked as generated", () => {
    const paths = Object.keys(out.skills);
    for (const p of [
      "explain/SKILL.md",
      "explain/references/secrets.md",
      "review/SKILL.md",
      "review/references/open-database.md",
      "review/scripts/vibe-scan.js",
      "review/scripts/package.json",
      "review/scripts/scan-data.json",
      "meeting-notes-to-action-items/SKILL.md",
      "reply-to-customer-in-our-tone/SKILL.md",
    ]) {
      expect(paths).toContain(p);
    }
    for (const [p, text] of Object.entries(out.skills)) {
      if (/\.(?:md|js)$/.test(p)) expect(text).toContain("GENERATED by packages/build");
    }
    expect(out.skills["review/SKILL.md"]).toMatch(/^---\nname: review\ndescription: "/);
    expect(out.skills["review/SKILL.md"]).toContain(`for ${out.web.checks.length} common mistakes`);
    // Agent Skills cap a description at 1024 characters; the explain one grows with every concept card.
    for (const [p, text] of Object.entries(out.skills)) {
      if (p.endsWith("SKILL.md")) expect(JSON.parse(/^description: (.*)$/m.exec(text)?.[1] ?? '""').length, p).toBeLessThanOrEqual(1024);
    }
    expect(out.skills["meeting-notes-to-action-items/SKILL.md"]).toMatch(/## Tell your agent\n\n"[\s\S]*## Last step: human check[\s\S]*## Safety/);
  });

  it("puts no user free text in a shell command: only the skill folder and JSON of fixed choices", () => {
    // The two JSON arguments are checked by the scripts to hold only allowed answers (script-input.ts).
    // ship-check's answers JSON holds only item ids and pass / fail / unsure (checkShipAnswers).
    const allowed = new Set(["<this skill's folder>", "<answers as JSON>", "<tasks as a JSON list>"]);
    let commands = 0;
    for (const [p, text] of Object.entries(out.skills).filter(([p]) => p.endsWith("SKILL.md"))) {
      for (const [cmd] of text.matchAll(/`(?:node|npx|bash|sh|python3?)\s[^`]*`/g)) {
        commands++;
        for (const [ph] of cmd.matchAll(/<[^>]*>/g)) expect(allowed, `${p}: ${cmd}`).toContain(ph);
      }
    }
    // review 1, start 1, find-tasks 1, ship-check 2, maintain 2 (scanner and verdict; the answers JSON is checked like ship-check's).
    expect(commands).toBe(7);
    // The task name is free text: the example task JSON must not carry it.
    expect(out.skills["find-tasks/SKILL.md"]).not.toContain('"task":');
    // make-playbook and handoff handle the most free text of all, so they run no command and write with the file tool.
    for (const name of ["make-playbook", "handoff"]) {
      const text = out.skills[`${name}/SKILL.md`] ?? "";
      expect(text, name).toMatch(/^---\nname: /);
      expect(text, name).not.toMatch(/`(?:node|npx|bash|sh|python3?)\s/);
      expect(text, name).toContain("file-writing tool, never with shell commands");
      expect(text, name).toContain("Never put the user's words in a shell command.");
    }
  });

  describe("make-playbook", () => {
    const make = out.skills["make-playbook/SKILL.md"] ?? "";
    const playbook = items.find((i) => i.type === "playbook");
    const sections = (playbook && requiredSections(playbook)) ?? [];

    it("is a core skill with a plain name, a description that triggers on routine words, and its references", () => {
      expect(make).toMatch(/^---\nname: make-playbook\ndescription: "[^"\n]+"\n---\n/);
      for (const words of ["turn this into a routine", "make a playbook", "save this as a skill", "I do this every week"]) expect(make).toContain(words);
      for (const p of ["make-playbook/references/ai-ladder.md", "make-playbook/references/playbook-template.md", "make-playbook/references/example-playbook.md"]) {
        expect(out.skills[p], p).toContain("GENERATED by packages/build");
      }
    });

    it("template: both blocks hold the 7 playbook sections in the schema's order", () => {
      expect(sections).toHaveLength(7);
      const blocks = (out.skills["make-playbook/references/playbook-template.md"] ?? "").split("````markdown").slice(1).map((b) => b.split("\n````")[0] ?? "");
      expect(blocks).toHaveLength(2);
      for (const b of blocks) expect([...b.matchAll(/^## (.+)$/gm)].map((m) => m[1])).toEqual(sections);
      expect(blocks[0]).toMatch(/^\n---\nname: <kebab-name>\ndescription: "/);
      expect(blocks[1]).toContain("id: playbook/<kebab-name>\n");
      expect(blocks[1]).toContain("review: draft\n");
    });

    it("builds the example and the AI ladder from content", () => {
      const ex = out.web.playbooks.find((p) => p.id === "playbook/write-an-sop");
      const example = out.skills["make-playbook/references/example-playbook.md"] ?? "";
      expect(example).toContain(`name: write-an-sop\ndescription: "${ex?.summary}`);
      expect([...example.matchAll(/^## (.+)$/gm)].map((m) => m[1])).toEqual(sections);
      const ladder = out.skills["make-playbook/references/ai-ladder.md"] ?? "";
      expect(out.web.levels).toHaveLength(6);
      for (const l of out.web.levels) expect(ladder).toContain(`## Level ${l.order} (${l.title})\n${l.what_it_is}`);
    });

    it("asks before overwriting, keeps secrets and personal data out, and leaves people, money and law to a person", () => {
      expect(make).toContain("`.claude/skills/<kebab-name>/SKILL.md`");
      expect(make).toContain("Agent Skills");
      expect(make).toContain("ask before you overwrite it");
      expect(make).toMatch(/Never write a password, key, token, or a real name, email,\s+phone number or customer detail/);
      expect(make).toMatch(/money\s+\(payments[\s\S]*only drafts[\s\S]*a person decides/);
      expect(make).toContain("CONTRIBUTING.md");
      expect(make).toMatch(/Never open a pull\s+request or run git/);
      for (const h of sections) expect(make).toContain(h);
    });
  });

  it("generates the start, plan and find-tasks skills with their references and data", () => {
    const paths = Object.keys(out.skills);
    for (const p of [
      "start/SKILL.md",
      "start/references/brief-template.md",
      "start/references/decision-record-template.md",
      "start/references/agents-md-template.md",
      "start/scripts/picker-data.json",
      ...out.web.archetypes.map((a) => `start/references/archetypes/${a.id.slice(10)}.md`),
      "plan/SKILL.md",
      "plan/references/stages.md",
      "find-tasks/SKILL.md",
      "find-tasks/references/domains.md",
      "find-tasks/scripts/task-fit-data.json",
    ]) {
      expect(paths).toContain(p);
    }
    expect(out.skills["start/references/agents-md-template.md"]).toContain("- What it does: <one sentence>");
    const data = JSON.parse(out.skills["start/scripts/picker-data.json"] ?? "{}");
    expect(data.archetypes).toHaveLength(out.web.archetypes.length);
    expect(data.constraints).toEqual(out.web.constraints);
    expect(Object.keys(data.questions)).toHaveLength(12);
  });

  it("plan: begins at the stage content marks for the user's situation", () => {
    expect(out.skills["plan/references/stages.md"]).toContain(
      "## Where to begin\n- Just an idea: start at Idea (stage 1).\n- A prototype: start at Requirements (stage 2).\n- Already live: start at Ship (stage 6).",
    );
    expect(out.skills["plan/SKILL.md"]).toContain("Already live? Start at Ship (stage 6): is it safe to put in front of real users?");
  });

  it("start: the decision record carries rough costs and the archetype's draft state (M4 done when)", () => {
    for (const a of out.web.archetypes) {
      const ref = out.skills[`start/references/archetypes/${a.id.slice(10)}.md`] ?? "";
      for (const tier of ["Simplest", "Standard", "Custom"]) expect(ref).toMatch(new RegExp(`- ${tier}: \\$\\d+( to \\$\\d+)? a month \\(rough range, check current prices\\)\\.`));
      expect(ref).toContain(a.review === "draft" ? "Draft: no person has checked" : "Checked by a person");
    }
    const template = out.skills["start/references/decision-record-template.md"] ?? "";
    for (const h of ["## Decision", "## Constraints", "## Stack tier", "## Monthly cost", "## When to revisit", "## Review state"]) expect(template).toContain(h);
    const start = out.skills["start/SKILL.md"] ?? "";
    expect(start).toContain("Copy the cost lines and the review line from the archetype file");
    expect(start).toContain("**If `best` is null**");
    expect(start).toContain("ask before you\noverwrite it");
    expect(start).toContain("use the next free number");
    expect(start).toContain("file-writing tool, never with shell commands");
    expect(out.skills["explain/SKILL.md"]).toContain('"Learn more: <card title> (`<card id>`)"');
    expect(out.skills["explain/SKILL.md"]).toContain('"This is education, not professional advice."');
  });

  it("find-tasks: shows the level title next to every reason, never a bare level number (M4 done when)", () => {
    const skill = out.skills["find-tasks/SKILL.md"] ?? "";
    expect(skill).toContain("<reason> (Level <level>: <levelTitle>)");
    for (const l of out.web.levels) expect(skill).toContain(`| ${l.order} | ${l.title} |`);
    const data = JSON.parse(out.skills["find-tasks/scripts/task-fit-data.json"] ?? "{}");
    expect(data.levelTitles).toEqual(Object.fromEntries(out.web.levels.map((l) => [l.id, l.title])));
    // Wherever the build itself names a level by number, its title follows (content prose is the writers' call).
    for (const [p, text] of Object.entries(out.skills).filter(([p]) => p.startsWith("find-tasks/") || p.startsWith("make-playbook/"))) {
      for (const m of text.matchAll(/\blevel:? ([1-6])\b(.{0,2})/gi)) expect(m[2], `${p}: ${m[0]}`).toMatch(/^ \(/);
    }
    for (const p of out.web.playbooks) expect(out.skills[`${p.id.slice(9)}/SKILL.md`]).toMatch(/AI level: [1-6] \([A-Z][^)]+\)\./);
  });

  it("ship-check: pre-launch items, the scanner, asks before going online, verdict, fixes and the disclaimer", () => {
    const skill = out.skills["ship-check/SKILL.md"] ?? "";
    expect(skill).toMatch(/^---\nname: ship-check\ndescription: "Answers \\"Can I launch\?\\"/);
    expect(skill).toContain("`node <this skill's folder>/scripts/vibe-scan.js`");
    expect(skill).toContain("`node <this skill's folder>/scripts/vibe-ship.js '<answers as JSON>'`");
    expect(skill).toMatch(/goes online[\s\S]*Ask the user before you run it/);
    expect(skill).toContain("Verdict: <Not yet | Go, after these fixes | Go>");
    expect(skill).toContain("Fixes, in order:");
    expect(skill).toContain('Always end with: "This is education, not a security audit."');
    const data = JSON.parse(out.skills["ship-check/scripts/ship-data.json"] ?? "{}");
    const pre = out.mcp.checklists.find((c) => c.id === "checklist/pre-launch");
    expect(data).toMatchObject({ checklist: "checklist/pre-launch", statuses: ["pass", "fail", "unsure"] });
    expect(data.items).toEqual(pre?.items.map(({ id, title, severity }) => ({ id, title, severity })));
    const ref = out.skills["ship-check/references/pre-launch.md"] ?? "";
    for (const it of pre?.items ?? []) {
      expect(ref).toContain(`| \`${it.id}\` |`);
      if (it.id.startsWith("check/")) expect(out.skills[`ship-check/references/${it.id.slice(6)}.md`]).toBe(out.skills[`review/references/${it.id.slice(6)}.md`]);
      else expect(ref).toContain(`Ask: "${it.ask}"`);
    }
    expect(out.skills["ship-check/scripts/scan-data.json"]).toBe(out.skills["review/scripts/scan-data.json"]);
  });

  it("maintain: the monthly list, the scanner, a restore test, a cost review, Fix now / Fix soon / Healthy and the disclaimer", () => {
    const skill = out.skills["maintain/SKILL.md"] ?? "";
    expect(skill).toMatch(/^---\nname: maintain\ndescription: "Runs a monthly check-up[^"\n]+"\n---\n/);
    for (const words of ["monthly check-up", "keep their app healthy", "maintenance"]) expect(skill).toContain(words);
    expect(skill).toContain("`node <this skill's folder>/scripts/vibe-scan.js`");
    expect(skill).toContain("`node <this skill's folder>/scripts/vibe-maintain.js '<answers as JSON>'`");
    expect(skill).toMatch(/goes online[\s\S]*Ask the user before you run it/);
    expect(skill).toContain("If the scanner can't run or errors, answer `unsure` for every scanner item. Never `pass`.");
    expect(skill).toContain("Never work out or change the result yourself.");
    expect(skill).toContain("`not-yet` (Fix now), `go-after-fixes` (Fix soon) or `go` (Healthy)");
    expect(skill).toMatch(/Backup restore test[\s\S]*`references\/backups\.md`/);
    expect(skill).toMatch(/Cost review[\s\S]*`references\/costs\.md`[\s\S]*rough range, check current prices/);
    expect(skill).toContain('Always end with: "This is education, not a security audit."');
    const data = JSON.parse(out.skills["maintain/scripts/ship-data.json"] ?? "{}");
    const monthly = out.mcp.checklists.find((c) => c.id === "checklist/monthly-maintenance");
    expect(data).toMatchObject({ checklist: "checklist/monthly-maintenance", statuses: ["pass", "fail", "unsure"] });
    expect(data.items).toEqual(monthly?.items.map(({ id, title, severity }) => ({ id, title, severity })));
    const ref = out.skills["maintain/references/monthly-maintenance.md"] ?? "";
    for (const it of monthly?.items ?? []) {
      expect(ref).toContain(`| \`${it.id}\` |`);
      if (it.id.startsWith("check/")) expect(out.skills[`maintain/references/${it.id.slice(6)}.md`]).toBe(out.skills[`review/references/${it.id.slice(6)}.md`]);
      else expect(ref).toContain(`Ask: "${it.ask}"`);
    }
    for (const c of ["backups", "costs"]) expect(out.skills[`maintain/references/${c}.md`], c).toBe(out.skills[`explain/references/${c}.md`]);
    expect(out.skills["maintain/scripts/scan-data.json"]).toBe(out.skills["review/scripts/scan-data.json"]);
  });

  it("handoff: before-handoff list, drafts with the file tool, asks before overwriting, key names only, ends with the accounts", () => {
    const skill = out.skills["handoff/SKILL.md"] ?? "";
    expect(skill).toMatch(/^---\nname: handoff\ndescription: "[^"\n]+"\n---\n/);
    for (const words of ["hand over to a developer", "hire a developer", "onboard a developer"]) expect(skill).toContain(words);
    expect(skill).toContain("If `docs/decisions/`\n   exists, read every record");
    expect(skill).toContain("ask before you overwrite it");
    expect(skill).toContain("Never write a secret value");
    expect(skill).toContain("Write each key by its name only");
    expect(skill).toMatch(/Accounts to keep in your own name:[\s\S]*Add the developer as a member[\s\S]*Always end with the accounts list\./);
    expect(skill).toContain("`references/developer-handoff.md`");
    // No script: nothing to run, no data files.
    expect(Object.keys(out.skills).filter((p) => p.startsWith("handoff/scripts/"))).toEqual([]);
    const list = out.mcp.checklists.find((c) => c.id === "checklist/before-handoff");
    const ref = out.skills["handoff/references/before-handoff.md"] ?? "";
    expect(ref).toContain("GENERATED by packages/build");
    expect(ref).not.toContain("bundled scanner");
    for (const it of list?.items ?? []) {
      expect(ref).toContain(`| \`${it.id}\` |`);
      if (it.id.startsWith("check/")) expect(out.skills[`handoff/references/${it.id.slice(6)}.md`]).toBe(out.skills[`review/references/${it.id.slice(6)}.md`]);
    }
    expect(out.skills["handoff/references/developer-handoff.md"]).toBe(out.skills["explain/references/developer-handoff.md"]);
    const templates = out.skills["handoff/references/doc-templates.md"] ?? "";
    for (const h of ["# Architecture", "## How to run it", "## Setup", "## The parts", "## How they connect"]) expect(templates).toContain(h);
    expect(templates).toContain("Key names only, never values.");
  });

  it("review: severity first, the full finding block, a professional for critical money, health or children's data, and the disclaimer", () => {
    const skill = out.skills["review/SKILL.md"] ?? "";
    expect(skill).toContain("most severe first: critical, high, medium, then low");
    for (const line of ["- What:", "- Why it matters:", "- How bad:", "- How to fix:", "- Learn more:"]) expect(skill).toContain(line);
    expect(skill).toMatch(/critical and the app handles money, health data or children's data[\s\S]*Get a professional/);
    expect(skill).toContain('"This review is education, not a security audit or legal advice."');
  });

  it("groups playbooks by domain in metadata and lists them per domain in find-tasks, keeping flat skill names", () => {
    for (const p of out.web.playbooks) {
      const slug = p.id.slice(9);
      expect(out.skills[`${slug}/SKILL.md`]).toMatch(new RegExp(`^---\\nname: ${slug}\\ndescription: ".*"\\nmetadata:\\n  domain: "${p.domain.slice(7)}"\\n---\\n`));
      expect(out.skills["find-tasks/references/domains.md"]).toContain(`\`${slug}\``);
    }
    for (const t of out.web.domains.flatMap((d) => d.tasks)) {
      expect(out.skills["find-tasks/references/domains.md"]).toContain(`- ${t.task} (${t.frequency}, about ${t.minutes} minutes). Playbook: ${t.playbook ? `\`${t.playbook.slice(9)}\`` : "none yet"}.`);
    }
  });
});

describe("data files", () => {
  const dir = mkdtempSync(join(tmpdir(), "vtp-data-"));
  writeFileSync(join(dir, "vendors.yaml"), "review: draft\nlast_reviewed: 2026-11-29\nvendors: []\n");
  writeFileSync(join(dir, "picker-rules.yaml"), "review: draft\nlast_reviewed: 2026-11-29\nconstraints:\n  - { id: x, label: y, when: { shoe: [big] }, because: z }\n");
  const { errors } = loadContent(dir);

  it("names a broken vendors.yaml or picker-rules.yaml", () => {
    expect(errors.some((e) => e.startsWith("content/vendors.yaml:"))).toBe(true);
    expect(errors.some((e) => e.startsWith("content/picker-rules.yaml:") && e.includes("shoe"))).toBe(true);
  });
});

describe("draftFiles", () => {
  it("lists only files still marked draft", () => {
    const item = (file: string, review: string) => ({ file, data: { review } }) as Loaded;
    expect(draftFiles([item("concepts/a.md", "draft"), item("concepts/b.md", "reviewed")])).toEqual(["content/concepts/a.md"]);
  });
});

describe("picker and task-fit on real content", () => {
  const { items } = loadContent(contentDir);
  const { web } = compile(items, {}, "");
  const best = (answers: PickerAnswers) => pick(answers, web).best?.id;

  it("orders stages and levels by number and exposes picker data", () => {
    expect(web.stages.map((s) => s.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(web.levels.map((l) => l.order)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(web.constraints.length).toBeGreaterThan(0);
    expect(web.vendors.map((v) => v.id)).toContain("vendor/stripe");
  });

  it.each([
    ["a landing page", { audience: "public", login: "none", data: "public", money: "none" }, "archetype/static-site"],
    ["form to sheet to email", { audience: "just-me", login: "none", connects: ["spreadsheets", "email"] }, "archetype/automation"],
    ["a shop stock tracker", { audience: "my-team", users: "under-100", login: "one-role", data: "personal", money: "none" }, "archetype/internal-tool"],
    ["a salon booking app", { audience: "public", users: "hundreds", login: "one-role", data: "personal", money: "one-off" }, "archetype/standard-web-app"],
    ["a B2B reporting tool", { audience: "public", login: "roles", data: "personal", money: "subscriptions" }, "archetype/subscription-saas"],
    ["a chatbot over your docs", { audience: "public", login: "none", data: "public", ai: "search-docs" }, "archetype/ai-assistant"],
  ] satisfies [string, PickerAnswers, string][])("%s → %s", (_, answers, id) => {
    expect(best(answers)).toBe(id);
  });

  it("solo founder SaaS with payments → subscription SaaS; same answers twice → deep equal", () => {
    const saas: PickerAnswers = { audience: "public", users: "hundreds", login: "one-role", data: "personal", money: "subscriptions" };
    expect(best(saas)).toBe("archetype/subscription-saas");
    expect(pick(saas, web)).toEqual(pick({ ...saas }, web));
  });

  // Every archetype wins for one answer set the web intake can give. The quiz asks 7 core questions (users, login, money,
  // data, phone, live, ai); audience and region are optional "Improve this suggestion" answers on the result page. Each set
  // below uses core answers only, so NO archetype needs a refine answer. Keep this list in step with coreQuestionIds
  // in apps/web/src/lib/start.ts. The simpler shapes use "public" data ("personal" would tie for static, content and internal).
  const core = (users: string, login: string, money: string, data: string, phone: string, live: string, ai: string) =>
    ({ users, login, money, data, phone, live, ai }) as PickerAnswers;
  const reachable: [string, PickerAnswers][] = [
    ["archetype/static-site", core("under-100", "none", "none", "public", "website", "no", "none")],
    ["archetype/content-site", core("thousands", "none", "none", "public", "website", "no", "none")],
    ["archetype/automation", core("hundreds", "none", "none", "public", "website", "no", "acts")],
    ["archetype/internal-tool", core("under-100", "one-role", "none", "public", "website", "no", "none")],
    ["archetype/ai-assistant", core("hundreds", "none", "none", "public", "website", "no", "search-docs")],
    ["archetype/standard-web-app", core("hundreds", "one-role", "one-off", "personal", "website", "no", "none")],
    ["archetype/subscription-saas", core("hundreds", "roles", "subscriptions", "personal", "website", "no", "none")],
    ["archetype/realtime-app", core("hundreds", "one-role", "none", "personal", "website", "yes", "none")],
    ["archetype/mobile-app", core("thousands", "one-role", "none", "personal", "app-store", "no", "none")],
    ["archetype/marketplace", core("hundreds", "roles", "payouts", "personal", "website", "no", "none")],
  ];
  const intake = (audience: string, users: string, login: string, money: string, data: string, region: string, phone: string, ai: string, live: string) =>
    ({ audience, users, login, money, data, region, phone, ai, live }) as PickerAnswers;
  // Old links carry all 9 answers; the full intake must still reach every archetype too.
  const full: [string, PickerAnswers][] = [
    ["archetype/static-site", intake("public", "under-100", "none", "none", "public", "worldwide", "website", "none", "no")],
    ["archetype/content-site", intake("public", "thousands", "none", "none", "public", "worldwide", "website", "none", "no")],
    ["archetype/automation", intake("my-team", "hundreds", "none", "none", "personal", "eu-uk", "website", "acts", "no")],
    ["archetype/internal-tool", intake("my-team", "under-100", "one-role", "none", "personal", "us", "website", "none", "no")],
    ["archetype/ai-assistant", intake("public", "hundreds", "none", "none", "public", "worldwide", "website", "search-docs", "no")],
    ["archetype/standard-web-app", intake("public", "hundreds", "one-role", "one-off", "personal", "us", "website", "none", "no")],
    ["archetype/subscription-saas", intake("public", "hundreds", "roles", "subscriptions", "personal", "us", "website", "none", "no")],
    ["archetype/realtime-app", intake("my-team", "hundreds", "one-role", "none", "personal", "eu-uk", "website", "none", "yes")],
    ["archetype/mobile-app", intake("public", "thousands", "one-role", "none", "personal", "worldwide", "app-store", "none", "no")],
    ["archetype/marketplace", intake("public", "hundreds", "roles", "payouts", "personal", "us", "website", "none", "no")],
  ];


  it.each(reachable)("the 7 core quiz answers reach %s, and win outright (not on a tie)", (id, answers) => {
    const r = pick(answers, web);
    expect(r.best?.id).toBe(id);
    expect(r.best?.score ?? 0).toBeGreaterThan(r.runnerUp?.score ?? 0);
  });

  it.each(full)("the full 9-answer intake (old links) still reaches %s, and wins outright", (id, answers) => {
    const r = pick(answers, web);
    expect(r.best?.id).toBe(id);
    expect(r.best?.score ?? 0).toBeGreaterThan(r.runnerUp?.score ?? 0);
  });

  // Two ties settled by `order` (v0.2 step 1 review; the extra need still shows as constraint and runner-up), plus app-store + live, where the phone answer decides.
  it.each([
    ["app-store + live: the phone answer decides", "archetype/mobile-app", "archetype/realtime-app", intake("public", "hundreds", "one-role", "none", "personal", "us", "app-store", "none", "yes")],
    ["live + subscriptions + roles: SaaS on order", "archetype/subscription-saas", "archetype/realtime-app", intake("public", "hundreds", "roles", "subscriptions", "personal", "us", "website", "none", "yes")],
    ["live + payouts: realtime on order", "archetype/realtime-app", "archetype/marketplace", intake("public", "hundreds", "roles", "payouts", "personal", "us", "website", "none", "yes")],
  ])("%s", (_name, best, runnerUp, answers) => {
    const r = pick(answers, web);
    expect([r.best?.id, r.runnerUp?.id]).toEqual([best, runnerUp]);
  });

  it("every archetype is reachable from the web intake", () => {
    expect(reachable.map(([id]) => id).sort()).toEqual(web.archetypes.map((a) => a.id).sort());
  });

  it("no answers suggest no archetype", () => {
    expect(pick({}, web)).toMatchObject({ best: null, runnerUp: null, constraints: [] });
  });

  it("salon booking with personal data suggests managed sign-in", () => {
    const r = pick({ audience: "public", login: "one-role", data: "personal", money: "one-off" }, web);
    expect(r.constraints.map((c) => c.id)).toContain("managed-auth");
  });

  it("explains constraints for sensitive data in the EU", () => {
    const r = pick({ login: "roles", data: "sensitive", region: "eu-uk" }, web);
    const ids = r.constraints.map((c) => c.id);
    for (const id of ["managed-auth", "encryption", "backups", "data-region"]) expect(ids).toContain(id);
    expect(r.constraints.find((c) => c.id === "managed-auth")?.reasons).toContain(
      "We suggest a ready-made sign-in service (managed authentication) because you said you store sensitive data, such as health, money or children's details.",
    );
  });

  it("every domain starter task gets a ladder level that exists", () => {
    const levelIds = new Set(web.levels.map((l) => l.id));
    for (const d of web.domains) {
      for (const t of d.tasks) expect(levelIds.has(taskFit({ frequency: t.frequency, minutes: t.minutes, harm: "medium" }).levelId)).toBe(true);
    }
  });
});

describe("staleFiles", () => {
  it("flags files reviewed more than a year ago", () => {
    const item = (file: string, last_reviewed: string) => ({ file, data: { last_reviewed } }) as Loaded;
    const items = [item("concepts/old.md", "2025-11-28"), item("concepts/edge.md", "2025-11-29"), item("concepts/new.md", "2026-11-29")];
    expect(staleFiles(items, "2026-11-29")).toEqual(["content/concepts/old.md"]);
    expect(staleFiles(items, "2027-11-30")).toHaveLength(3);
  });
});

describe("skillFiles scan data", () => {
  it("writes every vendor's error-tracking package names for the scanner", () => {
    const { items } = loadContent(contentDir);
    const data = JSON.parse(compile(items, {}, "").skills["review/scripts/scan-data.json"] ?? "{}");
    expect(data.packages["check/no-error-tracking"]).toEqual(expect.arrayContaining(["@sentry/", "sentry-sdk"]));
  });
});

describe("skillFiles scripts", () => {
  it("puts the GENERATED marker after a shebang", () => {
    const out = compile([], { "review/scripts/vibe-scan.js": "#!/usr/bin/env node\nrun();\n", "start/scripts/picker-core.js": "x();\n" }, "");
    expect(out.skills["review/scripts/vibe-scan.js"]).toMatch(/^#!\/usr\/bin\/env node\n\/\/ GENERATED by packages\/build[^\n]*\nrun\(\);\n$/);
    expect(out.skills["start/scripts/picker-core.js"]).toMatch(/^\/\/ GENERATED by packages\/build[^\n]*\nx\(\);\n$/);
  });

  it("gives every scripts folder a package.json that makes .js files ES modules", () => {
    const out = compile([], { "review/scripts/a.js": "", "start/scripts/b.js": "", "start/scripts/c.js": "" }, "");
    for (const d of ["review", "start"]) expect(JSON.parse(out.skills[`${d}/scripts/package.json`] ?? "{}")).toEqual({ type: "module", private: true });
    expect(out.skills["find-tasks/scripts/package.json"]).toBeUndefined();
  });
});

describe("loadContent: build must fail clearly", () => {
  const dir = mkdtempSync(join(tmpdir(), "vtp-edge-"));
  mkdirSync(join(dir, "concepts"));
  const concept = (id: string, opts: { reviewed?: boolean; related?: string } = {}) =>
    `---\nid: ${id}\ntitle: T\nsummary: S\nstage: setup\nlevel: beginner\nrelated: [${opts.related ?? ""}]\nreview: draft\n${opts.reviewed === false ? "" : "last_reviewed: 2026-11-29\n"}---\n## In plain words\nx\n## Why it matters\nx\n## What goes wrong without it\nx\n## Your decision\nx\n## Tell your agent\nx\n`;
  writeFileSync(join(dir, "concepts/ok.md"), concept("concept/ok"));
  writeFileSync(join(dir, "concepts/broken.md"), concept("concept/broken", { related: "concept/nope" }));
  writeFileSync(join(dir, "concepts/old.md"), concept("concept/old", { reviewed: false }));
  const { errors } = loadContent(dir);

  it("names a broken concept link", () => {
    expect(errors.some((e) => e.startsWith("content/concepts/broken.md:") && e.includes('"concept/nope"'))).toBe(true);
  });
  it("names a missing last_reviewed", () => {
    expect(errors.some((e) => e.startsWith("content/concepts/old.md:") && e.includes("last_reviewed"))).toBe(true);
  });
  it("does not blame the good file", () => {
    expect(errors.some((e) => e.includes("concepts/ok.md"))).toBe(false);
  });
});
