import { describe, expect, it } from "vitest";
import { ContentError, parseContent, splitFrontmatter, splitSections } from "./index.js";

const md = (front: string, body: string) => `---\n${front.trim()}\n---\n${body}`;
const sections = (...h: string[]) => h.map((x) => `## ${x}\nSome text.\n`).join("\n");

const valid = {
  concept: md(
    `
id: concept/secrets
title: Secrets
summary: Passwords and keys your app uses.
stage: setup
level: beginner
last_reviewed: 2026-11-29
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
last_reviewed: 2026-11-29
`,
    sections("What's wrong", "Why it matters", "How to fix", "Tell your agent"),
  ),
  stage: md(
    `
id: stage/setup
title: Setup
number: 4
question: How do I set up so I never lose work?
concepts: [concept/version-control]
decisions: []
checklist: [check/no-gitignore]
last_reviewed: 2026-11-29
`,
    "## Anything\nFree text.",
  ),
  archetype: md(
    `
id: archetype/subscription-saas
title: Subscription app
summary: Users pay monthly for an online tool.
match: { payments: true, users: many }
stack_tiers:
  - name: simple
    stack: [Astro, Supabase]
    monthly_cost: $0-25
cost_range: $0-100 a month
outgrow_signals: [More than 10,000 users]
last_reviewed: 2026-11-29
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
last_reviewed: 2026-11-29
`,
    sections("When to use", "Steps", "Output format", "Review checklist", "Data rules", "Tell your agent", "Last step: human check"),
  ),
};

const invalid: Record<keyof typeof valid, string> = {
  // last section is not "Tell your agent"
  concept: valid.concept.replace("## Tell your agent", "## Extra"),
  // unknown severity
  check: valid.check.replace("severity: critical", "severity: scary"),
  // stage number out of range
  stage: valid.stage.replace("number: 4", "number: 9"),
  // needs at least one stack tier
  archetype: valid.archetype.replace(/stack_tiers:[\s\S]*?cost_range/, "stack_tiers: []\ncost_range"),
  // missing human check as the last step
  playbook: valid.playbook.replace("## Last step: human check\nSome text.\n", ""),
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
