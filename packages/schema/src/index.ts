import { parse as parseYaml } from "yaml";
import { z } from "zod";

const slug = "[a-z0-9]+(?:-[a-z0-9]+)*";
const ref = (type: string) =>
  z.string().regex(new RegExp(`^${type}/${slug}$`), `must look like "${type}/some-name"`);

export const stageSlugs = [
  "idea",
  "requirements",
  "system-design",
  "setup",
  "build",
  "ship",
  "operate",
  "evolve",
] as const;
export const StageSlug = z.enum(stageSlugs);
export const Severity = z.enum(["critical", "high", "medium", "low"]);

const base = {
  title: z.string().min(1),
  last_reviewed: z.iso.date(),
};

export const Concept = z.strictObject({
  id: ref("concept"),
  ...base,
  summary: z.string().min(1).max(200),
  stage: StageSlug,
  level: z.enum(["beginner", "intermediate", "advanced"]),
  related: z.array(ref("concept")).default([]),
});

export const Check = z.strictObject({
  id: ref("check"),
  ...base,
  severity: Severity,
  stage: StageSlug,
  // A bundled script detects it exactly, or the agent follows the "How to tell" notes.
  detect: z.union([
    z.strictObject({ script: z.string().min(1) }),
    z.strictObject({ guidance: z.literal(true) }),
  ]),
  concept: ref("concept"),
});

export const Stage = z.strictObject({
  id: ref("stage"),
  ...base,
  number: z.int().min(1).max(8),
  question: z.string().min(1),
  concepts: z.array(ref("concept")),
  decisions: z.array(ref("decision")),
  checklist: z.array(ref("check")),
});

export const Archetype = z.strictObject({
  id: ref("archetype"),
  ...base,
  summary: z.string().min(1),
  match: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.array(z.string())])),
  stack_tiers: z
    .array(z.strictObject({ name: z.string(), stack: z.array(z.string()).min(1), monthly_cost: z.string() }))
    .min(1),
  cost_range: z.string().min(1),
  outgrow_signals: z.array(z.string()).min(1),
});

export const Playbook = z.strictObject({
  id: ref("playbook"),
  ...base,
  summary: z.string().min(1).max(200),
  domain: ref("domain"),
  role: z.string().min(1),
  task: z.string().min(1),
  ladder_level: z.int().min(1).max(6),
  inputs: z.array(z.string()).min(1),
  tools_needed: z.array(z.string()),
  time_saved: z.string().min(1),
});

export type Concept = z.infer<typeof Concept>;
export type Check = z.infer<typeof Check>;
export type Stage = z.infer<typeof Stage>;
export type Archetype = z.infer<typeof Archetype>;
export type Playbook = z.infer<typeof Playbook>;

export interface Section {
  heading: string;
  markdown: string;
}

export type ContentItem =
  | { type: "concept"; data: Concept; sections: Section[] }
  | { type: "check"; data: Check; sections: Section[] }
  | { type: "stage"; data: Stage; sections: Section[] }
  | { type: "archetype"; data: Archetype; sections: Section[] }
  | { type: "playbook"; data: Playbook; sections: Section[] };

export type ContentType = ContentItem["type"];

/** Body headings each type must have, in this exact order. Null means free-form body. */
export function requiredSections(item: ContentItem): string[] | null {
  switch (item.type) {
    case "concept":
      return ["In plain words", "Why it matters", "What goes wrong without it", "Your decision", "Tell your agent"];
    case "check":
      return "guidance" in item.data.detect
        ? ["What's wrong", "How to tell", "Why it matters", "How to fix", "Tell your agent"]
        : ["What's wrong", "Why it matters", "How to fix", "Tell your agent"];
    case "playbook":
      // "Tell your agent" is the copy-paste prompt for assistants without skills; the human check stays last.
      return ["When to use", "Steps", "Output format", "Review checklist", "Data rules", "Tell your agent", "Last step: human check"];
    default:
      return null;
  }
}

export class ContentError extends Error {}

/** Splits a Markdown file into YAML frontmatter and body. */
export function splitFrontmatter(raw: string): { data: unknown; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(raw);
  if (!m) throw new ContentError("missing frontmatter: the file must start with a --- block");
  // yaml's default core schema keeps dates as strings, which is what the schemas expect.
  return { data: parseYaml(m[1] ?? ""), body: (m[2] ?? "").trim() };
}

/** Splits a body into its "## " sections. Text before the first heading is not allowed. */
// shortcut: any ``` or ~~~ line toggles a fence (marker type and length are not matched).
export function splitSections(body: string): Section[] {
  const parts = [""];
  let fenced = false;
  for (const line of body.split("\n")) {
    if (/^ {0,3}(?:```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && /^## /.test(line)) parts.push(`${line.replace(/^## +/, "")}\n`);
    else parts[parts.length - 1] += `${line}\n`;
  }
  if ((parts[0] ?? "").trim() !== "") throw new ContentError("text found before the first ## heading");
  return parts.slice(1).map((part) => {
    const nl = part.indexOf("\n");
    const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
    return { heading, markdown: nl === -1 ? "" : part.slice(nl + 1).trim() };
  });
}

function validate<T>(schema: z.ZodType<T>, data: unknown): T {
  const r = schema.safeParse(data);
  if (!r.success) throw new ContentError(z.prettifyError(r.error));
  return r.data;
}

/** Parses and validates one content file. Throws ContentError with a readable message. */
export function parseContent(raw: string): ContentItem {
  const { data, body } = splitFrontmatter(raw);
  const id = typeof data === "object" && data !== null && "id" in data ? String(data.id) : "";
  const sections = splitSections(body);
  const type = id.split("/")[0];
  let item: ContentItem;
  switch (type) {
    case "concept":
      item = { type, data: validate(Concept, data), sections };
      break;
    case "check":
      item = { type, data: validate(Check, data), sections };
      break;
    case "stage":
      item = { type, data: validate(Stage, data), sections };
      break;
    case "archetype":
      item = { type, data: validate(Archetype, data), sections };
      break;
    case "playbook":
      item = { type, data: validate(Playbook, data), sections };
      break;
    default:
      throw new ContentError(`unknown or missing id "${id}"`);
  }
  const want = requiredSections(item);
  const got = sections.map((s) => s.heading);
  if (want && got.join("|") !== want.join("|")) {
    throw new ContentError(`sections must be exactly: ${want.map((h) => `"## ${h}"`).join(", ")}; found: ${got.join(", ") || "none"}`);
  }
  const empty = sections.find((s) => s.markdown === "");
  if (empty) throw new ContentError(`section "## ${empty.heading}" is empty`);
  return item;
}
