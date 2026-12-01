import { parse as parseYaml } from "yaml";
import { z } from "zod";

// No `new Function` probe: the site's CSP allows no eval, and the data is small enough without the fast path.
z.config({ jitless: true });

const slug = "[a-z0-9]+(?:-[a-z0-9]+)*";
const ref = (type: string) =>
  z.string().regex(new RegExp(`^${type}/${slug}$`), `must look like "${type}/some-name"`);
const text = z.string().min(1);
const list = z.array(text).min(1);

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
/** Where a builder can be when they arrive; each one is marked on exactly one stage (`entry_for`). */
export const entryPoints = ["idea", "prototype", "live"] as const;

/** AI ladder rungs, lowest first; a level's `order` is its position here plus one. */
export const levelSlugs = ["ask", "assist-with-files", "playbook", "agent-that-acts", "scheduled-agent", "build-a-tool"] as const;

/** Agents write "draft"; only a person changes a file to "reviewed". */
export const Review = z.enum(["draft", "reviewed"]);

const base = {
  title: text,
  review: Review,
  last_reviewed: z.iso.date(),
};

/** `id` must be `<type>/<slug>` with the slug at position `order - 1` of `slugs`. */
const fixedOrder =
  (slugs: readonly string[]) =>
  (v: { id: string; order: number }): boolean =>
    slugs.indexOf(v.id.slice(v.id.indexOf("/") + 1)) + 1 === v.order;
const orderMessage = (type: string, slugs: readonly string[]) => ({
  message: `id and order must be one of: ${slugs.map((s, i) => `${type}/${s} = ${i + 1}`).join(", ")}`,
  path: ["order"],
});

// ---- System design picker: the 12 questions (docs/PLAN.md) and the answers each one allows.

export const pickerQuestions = {
  audience: ["just-me", "my-team", "public"],
  users: ["under-100", "hundreds", "thousands"],
  login: ["none", "one-role", "roles"],
  money: ["none", "one-off", "subscriptions", "payouts"],
  data: ["public", "personal", "sensitive"],
  region: ["eu-uk", "us", "other", "worldwide"],
  phone: ["website", "app-store", "offline"],
  live: ["no", "yes"],
  ai: ["none", "call-model", "search-docs", "acts"],
  connects: ["email", "calendar", "payments", "crm", "spreadsheets", "other"],
  budget: ["free", "under-25", "under-100", "over-100"],
  maintainer: ["me", "developer", "agency"],
} as const;
export type PickerQuestion = keyof typeof pickerQuestions;
const q = pickerQuestions;

/** Answers to the picker. Every question is optional (short intakes skip some); `connects` is multi-choice. */
export const PickerAnswers = z.strictObject({
  audience: z.enum(q.audience).optional(),
  users: z.enum(q.users).optional(),
  login: z.enum(q.login).optional(),
  money: z.enum(q.money).optional(),
  data: z.enum(q.data).optional(),
  region: z.enum(q.region).optional(),
  phone: z.enum(q.phone).optional(),
  live: z.enum(q.live).optional(),
  ai: z.enum(q.ai).optional(),
  connects: z.array(z.enum(q.connects)).optional(),
  budget: z.enum(q.budget).optional(),
  maintainer: z.enum(q.maintainer).optional(),
});

const any = <T extends readonly [string, ...string[]]>(values: T) => z.array(z.enum(values)).min(1).optional();
/** A rule fires when, for every question named, the answer is one of the listed values (AND of ORs). */
export const When = z
  .strictObject({
    audience: any(q.audience),
    users: any(q.users),
    login: any(q.login),
    money: any(q.money),
    data: any(q.data),
    region: any(q.region),
    phone: any(q.phone),
    live: any(q.live),
    ai: any(q.ai),
    connects: any(q.connects),
    budget: any(q.budget),
    maintainer: any(q.maintainer),
  })
  .refine((w) => Object.keys(w).length > 0, "name at least one question");

/** Points an archetype gains (or loses, if negative) when `when` fires. `because` finishes "Fits because …". */
export const MatchRule = z.strictObject({
  when: When,
  points: z
    .int()
    .min(-100)
    .max(100)
    .refine((n) => n !== 0, "points must not be 0"),
  because: text,
});

/** content/picker-rules.yaml: answers that add a constraint, such as managed sign-in. */
export const PickerRules = z.strictObject({
  review: Review,
  last_reviewed: z.iso.date(),
  constraints: z
    .array(
      z.strictObject({
        id: z.string().regex(new RegExp(`^${slug}$`), "must be lowercase words joined by -"),
        label: text,
        when: When,
        because: text,
      }),
    )
    .min(1),
});

/** content/vendors.yaml: the only place product names live. Other files point at `vendor/<slug>` ids. */
export const VendorFile = z.strictObject({
  review: Review,
  last_reviewed: z.iso.date(),
  vendors: z
    .array(
      z.strictObject({
        id: ref("vendor"),
        name: text,
        url: z.url({ protocol: /^https$/ }),
        what: text,
        // Per check id: names in dependency files (package.json, requirements.txt, …) that show this
        // vendor is in use. The bundled scanner reads them; a name ending in "/" is a scope prefix.
        packages: z.record(ref("check"), list).optional(),
      }),
    )
    .min(1)
    .refine((v) => new Set(v.map((x) => x.id)).size === v.length, "vendor ids must be unique"),
});

// ---- Task-fit check (Work track).

export const taskFrequencies = ["daily", "weekly", "monthly", "rarely"] as const;
export const TaskFrequency = z.enum(taskFrequencies);
export const harmLevels = ["low", "medium", "high"] as const;
export const dataTools = ["email", "calendar", "documents", "spreadsheets", "crm", "helpdesk", "chat", "other"] as const;

/** One task in the task-fit check. `data_tools` empty means you paste everything in yourself. */
export const TaskFitInput = z.strictObject({
  task: z.string().max(200).optional(),
  frequency: TaskFrequency,
  minutes: z.number().positive().max(1440),
  harm: z.enum(harmLevels),
  data_tools: z
    .array(z.enum(dataTools))
    .refine((t) => new Set(t).size === t.length, "list each tool once")
    .default([]),
});

// ---- Content types (one Markdown file each).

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

export const Stage = z
  .strictObject({
    id: ref("stage"),
    ...base,
    order: z.int().min(1).max(8),
    question: text,
    concepts: z.array(ref("concept")),
    decisions: z.array(ref("decision")),
    checklist: z.array(ref("check")),
    output: text,
    entry_for: z.array(z.enum(entryPoints)).min(1).optional(),
  })
  .refine(fixedOrder(stageSlugs), orderMessage("stage", stageSlugs));

export const Decision = z.strictObject({
  id: ref("decision"),
  ...base,
  stage: StageSlug,
  question: text,
  options: z.array(z.strictObject({ name: text, good_for: text, watch_out: text })).min(2),
  criteria: list,
  safe_default: text,
  revisit_when: list,
});

const Cost = z
  .strictObject({ min_usd: z.number().min(0), max_usd: z.number().min(0) })
  .refine((c) => c.min_usd <= c.max_usd, "min_usd must not be above max_usd");
const Tier = z.strictObject({
  summary: text,
  parts: z.array(z.strictObject({ what: text, examples: z.array(ref("vendor")) })).min(1),
  monthly_cost: Cost,
});

export const Archetype = z.strictObject({
  id: ref("archetype"),
  ...base,
  summary: z.string().min(1).max(200),
  example: text,
  // Breaks a tie in the picker: the lower number (the simpler shape) wins.
  order: z.int().min(1),
  match: z.array(MatchRule).min(1),
  // No top-level monthly_cost: the build derives it from the simplest and standard tiers.
  stack_tiers: z.strictObject({ simplest: Tier, standard: Tier, custom: Tier }),
  outgrow_signals: list,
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

export const Domain = z.strictObject({
  id: ref("domain"),
  ...base,
  summary: z.string().min(1).max(200),
  roles: list,
  // `playbook`: the playbook that does this task, in this domain (the build checks both).
  tasks: z.array(z.strictObject({ task: text, frequency: TaskFrequency, minutes: z.int().min(1).max(1440), playbook: ref("playbook").optional() })).min(1),
  data_cautions: list,
  // Placeholder until a practising expert signs the domain off.
  expert_reviewer: text.nullable(),
});

// One checklist item: a check (severity and "How to tell" come from the check card), or a concept
// with a yes/no `ask` (yes means done) and its own severity. Concept-only until decision pages exist.
export const ChecklistItem = z.union([
  z.strictObject({ id: ref("check") }),
  z.strictObject({
    id: ref("concept"),
    ask: text,
    severity: Severity,
  }),
]);

export const Checklist = z.strictObject({
  id: ref("checklist"),
  ...base,
  summary: z.string().min(1).max(200),
  when: text,
  items: z
    .array(ChecklistItem)
    .min(1)
    .refine((v) => new Set(v.map((x) => x.id)).size === v.length, "list each item once"),
});

// ---- Ship check: the answer per checklist item that the go/no-go rule reads.

export const shipStatuses = ["pass", "fail", "unsure"] as const;
/** Checklist item id → pass, fail or unsure. Which ids it must hold depends on the checklist (engine). */
export const ShipAnswers = z.record(
  z.string().regex(new RegExp(`^(?:check|concept)/${slug}$`), 'keys must be item ids, like "check/secrets-in-repo"'),
  z.enum(shipStatuses),
);

// ---- Team time-saved log: one logged run of a playbook, as kept in browser storage (V0.3 Step 4).
// Ids, real calendar dates and whole minutes only, so a CSV export never holds free text.
export const TeamLogEntry = z.object({
  playbook: ref("playbook"),
  date: z.iso.date(),
  minutes: z.number().int().min(1).max(1440),
});
/** The playbook ids a team log may count (from the build). */
export const TeamPlaybooks = z.array(ref("playbook"));

// A failure story: an illustrative composite of a common incident, never a named real case.
// `checks` must name at least one check, so every story points at a fix.
export const Story = z.strictObject({
  id: ref("story"),
  ...base,
  summary: z.string().min(1).max(200),
  checks: z.array(ref("check")).min(1),
  concepts: z.array(ref("concept")).default([]),
});

// ---- Health score: the known checks and concepts a pasted report is matched against (our data, not the user's).

/** Extra fields (title, href…) are allowed and pass through to the result. */
export const HealthData = z.strictObject({
  checks: z.array(z.looseObject({ id: ref("check"), severity: Severity })),
  concepts: z.array(z.looseObject({ id: ref("concept") })),
});

export const Level = z
  .strictObject({
    id: ref("level"),
    ...base,
    order: z.int().min(1).max(6),
    what_it_is: text,
    good_for: text,
    example: text,
    risks: list,
    tools: z.array(ref("vendor")),
  })
  .refine(fixedOrder(levelSlugs), orderMessage("level", levelSlugs));

export type Concept = z.infer<typeof Concept>;
export type Check = z.infer<typeof Check>;
export type Stage = z.infer<typeof Stage>;
export type Decision = z.infer<typeof Decision>;
export type Archetype = z.infer<typeof Archetype>;
export type Playbook = z.infer<typeof Playbook>;
export type Domain = z.infer<typeof Domain>;
export type Level = z.infer<typeof Level>;
export type ChecklistItem = z.infer<typeof ChecklistItem>;
export type Checklist = z.infer<typeof Checklist>;
export type Story = z.infer<typeof Story>;
export type ShipAnswers = z.infer<typeof ShipAnswers>;
export type TeamLogEntry = z.infer<typeof TeamLogEntry>;
export type PickerAnswers = z.infer<typeof PickerAnswers>;
export type When = z.infer<typeof When>;
export type MatchRule = z.infer<typeof MatchRule>;
export type PickerRules = z.infer<typeof PickerRules>;
export type ConstraintRule = PickerRules["constraints"][number];
export type VendorFile = z.infer<typeof VendorFile>;
export type Vendor = VendorFile["vendors"][number];
export type TaskFitInput = z.input<typeof TaskFitInput>;

export interface Section {
  heading: string;
  markdown: string;
}

export type ContentItem =
  | { type: "concept"; data: Concept; sections: Section[] }
  | { type: "check"; data: Check; sections: Section[] }
  | { type: "stage"; data: Stage; sections: Section[] }
  | { type: "decision"; data: Decision; sections: Section[] }
  | { type: "archetype"; data: Archetype; sections: Section[] }
  | { type: "playbook"; data: Playbook; sections: Section[] }
  | { type: "domain"; data: Domain; sections: Section[] }
  | { type: "level"; data: Level; sections: Section[] }
  | { type: "checklist"; data: Checklist; sections: Section[] }
  | { type: "story"; data: Story; sections: Section[] };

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
    case "checklist":
      return ["In plain words"];
    case "story":
      return ["What happened", "What it cost", "The lesson", "Tell your agent"];
    default:
      return null;
  }
}

/** Site languages. English is the source; a Vietnamese file translates one English file (decision 0007). */
export const langs = ["en", "vi"] as const;
export type Lang = (typeof langs)[number];

/**
 * Vietnamese label for every fixed `## ` heading. Translations keep the English heading (the data
 * key); the site shows this label. A heading in a Vietnamese file must be listed here.
 */
export const viHeadings: Record<string, string> = {
  "In plain words": "Nói đơn giản",
  "Why it matters": "Vì sao quan trọng",
  "What goes wrong without it": "Thiếu nó thì sao",
  "Your decision": "Quyết định của bạn",
  "Tell your agent": "Dặn trợ lý AI của bạn",
  "What's wrong": "Có gì sai",
  "How to tell": "Cách nhận biết",
  "How to fix": "Cách sửa",
  "When to use": "Khi nào dùng",
  Steps: "Các bước",
  "Output format": "Kết quả trông thế nào",
  "Review checklist": "Danh sách kiểm tra lại",
  "Data rules": "Quy tắc về dữ liệu",
  "Last step: human check": "Bước cuối: người kiểm tra",
  "Trade-offs": "Được và mất",
  "What happened": "Chuyện gì đã xảy ra",
  "What it cost": "Cái giá phải trả",
  "The lesson": "Bài học",
};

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

/** Parses and validates a plain YAML data file (vendors.yaml, picker-rules.yaml). */
export function parseYamlFile<T>(schema: z.ZodType<T>, raw: string): T {
  return validate(schema, parseYaml(raw));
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
    case "decision":
      item = { type, data: validate(Decision, data), sections };
      break;
    case "domain":
      item = { type, data: validate(Domain, data), sections };
      break;
    case "level":
      item = { type, data: validate(Level, data), sections };
      break;
    case "checklist":
      item = { type, data: validate(Checklist, data), sections };
      break;
    case "story":
      item = { type, data: validate(Story, data), sections };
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
