import { describe, expect, it } from "vitest";
import {
  ContentError,
  PickerAnswers,
  PickerRules,
  parseContent,
  parseYamlFile,
  ShipAnswers,
  splitFrontmatter,
  splitSections,
  TaskFitInput,
  VendorFile,
  When,
} from "./index.js";

const md = (front: string, body: string) => `---\n${front.trim()}\nreview: draft\nlast_reviewed: 2026-11-29\n---\n${body}`;
const sections = (...h: string[]) => h.map((x) => `## ${x}\nSome text.\n`).join("\n");
const tier = `
    summary: Managed backend
    parts:
      - what: Database and sign-in
        examples: [vendor/supabase]
    monthly_cost: { min_usd: 0, max_usd: 25 }`;

const valid = {
  concept: md(
    `
id: concept/secrets
title: Secrets
summary: Passwords and keys your app uses.
stage: setup
level: beginner
`,
    sections("In plain words", "Why it matters", "What goes wrong without it", "Your decision", "Tell your agent"),
  ),
  check: md(
    `
id: check/secrets-in-repo
title: Secrets in your code
severity: critical
stage: setup
detect:
  script: scripts/scan.js
concept: concept/secrets
`,
    sections("What's wrong", "Why it matters", "How to fix", "Tell your agent"),
  ),
  stage: md(
    `
id: stage/setup
title: Setup
order: 4
question: How do I set up so I never lose work?
concepts: [concept/version-control]
decisions: []
checklist: [check/no-gitignore]
output: A repo with a rules file
entry_for: [prototype]
`,
    "## Anything\nFree text.",
  ),
  decision: md(
    `
id: decision/choose-database
title: Choose a database
stage: system-design
question: Where will your data live?
options:
  - { name: Managed Postgres, good_for: Most apps, watch_out: Costs grow with data }
  - { name: Spreadsheet, good_for: Tiny internal tools, watch_out: No access rules }
criteria: [How much data you keep]
safe_default: Managed Postgres
revisit_when: [You pass 10 GB]
`,
    "",
  ),
  archetype: md(
    `
id: archetype/subscription-saas
title: Subscription app
summary: Users pay monthly for an online tool.
example: A reporting tool for small firms
order: 6
match:
  - when: { money: [subscriptions] }
    points: 6
    because: people pay a monthly fee
stack_tiers:
  simplest:${tier}
  standard:${tier}
  custom:${tier}
outgrow_signals: [More than 10,000 users]
`,
    "",
  ),
  playbook: md(
    `
id: playbook/notes-to-actions
title: Notes to action items
summary: Turn meeting notes into a task list.
domain: domain/operations
role: Anyone who runs meetings
task: Write action items after a meeting
ladder_level: 1
inputs: [Meeting notes]
tools_needed: [A chat assistant]
time_saved: 15 minutes a meeting
`,
    sections("When to use", "Steps", "Output format", "Review checklist", "Data rules", "Tell your agent", "Last step: human check"),
  ),
  domain: md(
    `
id: domain/customer-support
title: Customer support
summary: Answering customers.
roles: [Support agent]
tasks:
  - { task: Draft replies, frequency: daily, minutes: 60 }
data_cautions: [No card numbers]
expert_reviewer: null
`,
    "",
  ),
  level: md(
    `
id: level/playbook
title: Playbook
order: 3
what_it_is: A saved skill
good_for: Weekly tasks
example: Monthly report
risks: [It repeats a wrong step every time]
tools: [vendor/claude]
`,
    "",
  ),
  checklist: md(
    `
id: checklist/pre-launch
title: Before you launch
summary: What to check before real people use your app.
when: Run it the week before launch.
items:
  - id: check/secrets-in-repo
  - { id: concept/backups, ask: Have you restored a backup once?, severity: high }
  - { id: concept/hosting, ask: Did you pick a host?, severity: low }
`,
    sections("In plain words"),
  ),
  story: md(
    `
id: story/leaked-api-key
title: The key that leaked
summary: An example of a common mistake, not a real case.
checks: [check/secrets-in-repo]
concepts: [concept/secrets]
`,
    sections("What happened", "What it cost", "The lesson", "Tell your agent"),
  ),
};

const invalid: Record<keyof typeof valid, string> = {
  // last section is not "Tell your agent"
  concept: valid.concept.replace("## Tell your agent", "## Extra"),
  // unknown severity
  check: valid.check.replace("severity: critical", "severity: scary"),
  // order does not match the stage id
  stage: valid.stage.replace("order: 4", "order: 5"),
  // a decision needs at least two options
  decision: valid.decision.replace(/ {2}- \{ name: Spreadsheet.*\n/, ""),
  // match rule names a question that does not exist
  archetype: valid.archetype.replace("money: [subscriptions]", "colour: [red]"),
  // missing human check as the last step
  playbook: valid.playbook.replace("## Last step: human check\nSome text.\n", ""),
  // unknown frequency
  domain: valid.domain.replace("frequency: daily", "frequency: hourly"),
  // vendor refs must be vendor/<slug>
  level: valid.level.replace("vendor/claude", "Claude"),
  // a check item takes its severity from the check card
  checklist: valid.checklist.replace("- id: check/secrets-in-repo", "- { id: check/secrets-in-repo, severity: low }"),
  // every story links at least one check
  story: valid.story.replace("checks: [check/secrets-in-repo]", "checks: []"),
};

describe("parseContent", () => {
  for (const type of Object.keys(valid) as (keyof typeof valid)[]) {
    it(`accepts a valid ${type}`, () => {
      expect(parseContent(valid[type]).type).toBe(type);
    });
    it(`rejects an invalid ${type}`, () => {
      expect(() => parseContent(invalid[type])).toThrow(ContentError);
    });
  }

  it("keeps last_reviewed as a string and fills related", () => {
    const item = parseContent(valid.concept);
    expect(item.type === "concept" && item.data).toMatchObject({ last_reviewed: "2026-11-29", related: [] });
  });

  it("rejects a guidance check without How to tell", () => {
    const raw = valid.check.replace("script: scripts/scan.js", "guidance: true");
    expect(() => parseContent(raw)).toThrow(/How to tell/);
  });

  it("rejects a playbook without its copy-paste prompt, or with the prompt after the human check", () => {
    expect(() => parseContent(valid.playbook.replace("## Tell your agent\nSome text.\n", ""))).toThrow(/Tell your agent/);
    const moved = `${valid.playbook.replace("## Tell your agent\nSome text.\n", "")}\n## Tell your agent\nSome text.\n`;
    expect(() => parseContent(moved)).toThrow(ContentError);
  });

  it("ignores ## lines inside fenced code blocks", () => {
    const body = "## Steps\n```md\n## Not a heading\n```\n~~~\n## Nor this\n~~~\n## Output format\nx";
    expect(splitSections(body).map((s) => s.heading)).toEqual(["Steps", "Output format"]);
    expect(splitSections(body)[0]?.markdown).toContain("## Not a heading");
  });

  it("rejects an empty section and a missing frontmatter", () => {
    expect(() => parseContent(valid.concept.replace("## Why it matters\nSome text.", "## Why it matters\n"))).toThrow(
      /empty/,
    );
    expect(() => splitFrontmatter("# no frontmatter")).toThrow(ContentError);
  });
});

describe("review state", () => {
  it("is required and only draft or reviewed", () => {
    expect(() => parseContent(valid.concept.replace("review: draft\n", ""))).toThrow(/review/);
    expect(() => parseContent(valid.concept.replace("review: draft", "review: done"))).toThrow(/review/);
    expect(parseContent(valid.concept.replace("review: draft", "review: reviewed")).data.review).toBe("reviewed");
  });

  it("level id must match its order", () => {
    expect(() => parseContent(valid.level.replace("order: 3", "order: 2"))).toThrow(/level\/playbook = 3/);
    expect(() => parseContent(valid.stage.replace("stage/setup", "stage/unknown"))).toThrow(ContentError);
  });

  it("stage entry_for only takes idea, prototype or live, and is optional", () => {
    expect(() => parseContent(valid.stage.replace("entry_for: [prototype]", "entry_for: [launched]"))).toThrow(/entry_for/);
    expect(() => parseContent(valid.stage.replace("entry_for: [prototype]", "entry_for: []"))).toThrow(/entry_for/);
    const item = parseContent(valid.stage.replace("entry_for: [prototype]\n", ""));
    expect(item.type === "stage" && item.data.entry_for).toBeUndefined();
  });

  it("archetype costs need min <= max and a nonzero rule", () => {
    expect(() => parseContent(valid.archetype.replace("max_usd: 25", "max_usd: -1"))).toThrow(ContentError);
    expect(() => parseContent(valid.archetype.replace("min_usd: 0, max_usd: 25", "min_usd: 200, max_usd: 25"))).toThrow(/min_usd/);
    // The build derives the top-level range from the tiers, so content may not set it.
    expect(() => parseContent(valid.archetype.replace("outgrow_signals:", "monthly_cost: { min_usd: 0, max_usd: 9 }\noutgrow_signals:"))).toThrow(/monthly_cost/);
    expect(() => parseContent(valid.archetype.replace("points: 6", "points: 0"))).toThrow(/points/);
  });
});

describe("story", () => {
  it("needs its four sections in order and check ids, and fills concepts", () => {
    expect(() => parseContent(valid.story.replace("## The lesson", "## Moral"))).toThrow(/sections must be exactly/);
    expect(() => parseContent(valid.story.replace("checks: [check/secrets-in-repo]", "checks: [concept/secrets]"))).toThrow(ContentError);
    const item = parseContent(valid.story.replace("concepts: [concept/secrets]\n", ""));
    expect(item.type === "story" && item.data.concepts).toEqual([]);
  });
});

describe("checklist items", () => {
  const items = (list: string) => valid.checklist.replace(/items:\n[\s\S]*?\n---/, `items:\n${list}\n---`);
  it.each([
    ["an ask on a check", "  - { id: check/a, ask: Done?, severity: high }"],
    ["a concept without ask", "  - { id: concept/a, severity: high }"],
    ["a concept without severity", "  - { id: concept/a, ask: Done? }"],
    ["a stage id", "  - { id: stage/ship, ask: Done?, severity: high }"],
    ["a decision id (no decision pages yet)", "  - { id: decision/a, ask: Done?, severity: high }"],
    ["the same item twice", "  - id: check/a\n  - id: check/a"],
    ["no items", "  []"],
  ])("rejects %s", (_, list) => {
    expect(() => parseContent(items(list))).toThrow(ContentError);
  });

  it("keeps item order", () => {
    const item = parseContent(valid.checklist);
    expect(item.type === "checklist" && item.data.items.map((i) => i.id)).toEqual(["check/secrets-in-repo", "concept/backups", "concept/hosting"]);
  });
});

describe("ShipAnswers", () => {
  it("takes item ids with pass, fail or unsure", () => {
    expect(ShipAnswers.safeParse({ "check/a": "pass", "concept/b": "fail", "concept/c": "unsure" }).success).toBe(true);
    for (const bad of [{ "check/a": "yes" }, { "stage/a": "pass" }, { "decision/a": "pass" }, { a: "pass" }, ["check/a"], null]) expect(ShipAnswers.safeParse(bad).success).toBe(false);
  });
});

describe("picker inputs", () => {
  it("accepts partial answers and rejects unknown questions or values", () => {
    expect(PickerAnswers.parse({})).toEqual({});
    expect(PickerAnswers.parse({ login: "roles", connects: ["email"] })).toEqual({ login: "roles", connects: ["email"] });
    expect(PickerAnswers.safeParse({ colour: "red" }).success).toBe(false);
    expect(PickerAnswers.safeParse({ login: "maybe" }).success).toBe(false);
    expect(PickerAnswers.safeParse({ connects: "email" }).success).toBe(false);
  });

  it("When needs at least one question with at least one value", () => {
    expect(When.safeParse({}).success).toBe(false);
    expect(When.safeParse({ data: [] }).success).toBe(false);
    expect(When.safeParse({ data: ["sensitive"], region: ["eu-uk"] }).success).toBe(true);
  });

  it("parses picker rules and vendor YAML", () => {
    const rules = "review: draft\nlast_reviewed: 2026-11-29\nconstraints:\n  - id: managed-auth\n    label: a sign-in service\n    when: { login: [roles] }\n    because: people log in\n";
    expect(parseYamlFile(PickerRules, rules).constraints[0]?.id).toBe("managed-auth");
    expect(() => parseYamlFile(PickerRules, rules.replace("managed-auth", "Managed Auth"))).toThrow(ContentError);
    const vendors = "review: draft\nlast_reviewed: 2026-11-29\nvendors:\n  - { id: vendor/stripe, name: Stripe, url: https://stripe.com, what: Payments }\n";
    expect(parseYamlFile(VendorFile, vendors).vendors).toHaveLength(1);
    expect(() => parseYamlFile(VendorFile, vendors.replace("https://", "http://"))).toThrow(ContentError);
    const dup = `${vendors}  - { id: vendor/stripe, name: Stripe 2, url: https://stripe.com, what: Payments }\n`;
    expect(() => parseYamlFile(VendorFile, dup)).toThrow(/unique/);
    const pk = vendors.replace("what: Payments }", 'what: Payments, packages: { check/x: ["@stripe/"] } }');
    expect(parseYamlFile(VendorFile, pk).vendors[0]?.packages).toEqual({ "check/x": ["@stripe/"] });
    expect(() => parseYamlFile(VendorFile, pk.replace("check/x", "x"))).toThrow(ContentError);
    expect(() => parseYamlFile(VendorFile, pk.replace('["@stripe/"]', "[]"))).toThrow(ContentError);
  });
});

describe("TaskFitInput", () => {
  it("fills data_tools and rejects bad values", () => {
    expect(TaskFitInput.parse({ frequency: "weekly", minutes: 30, harm: "low" }).data_tools).toEqual([]);
    for (const bad of [
      { frequency: "hourly", minutes: 30, harm: "low" },
      { frequency: "weekly", minutes: 0, harm: "low" },
      { frequency: "weekly", minutes: 1441, harm: "low" },
      { frequency: "weekly", minutes: 30, harm: "fatal" },
      { frequency: "weekly", minutes: 30, harm: "low", data_tools: ["email", "email"] },
      { frequency: "weekly", minutes: 30, harm: "low", extra: 1 },
    ]) {
      expect(TaskFitInput.safeParse(bad).success).toBe(false);
    }
  });
});
