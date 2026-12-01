import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { scriptedChecks } from "@vibe-to-prod/engine";
import type { PickerData } from "@vibe-to-prod/engine/picker";
import {
  type Archetype,
  type Check,
  type Checklist,
  type Concept,
  type ConstraintRule,
  ContentError,
  type ContentItem,
  type ContentType,
  type Decision,
  type Domain,
  entryPoints,
  type Level,
  type Playbook,
  PickerRules,
  parseContent,
  parseYamlFile,
  type Section,
  type Stage,
  type Story,
  type Vendor,
  VendorFile,
} from "@vibe-to-prod/schema";
import { type ChecklistEntry, resolveChecklist, skillFiles, type WebChecklist } from "./skills.js";

export type { ChecklistEntry, WebChecklist } from "./skills.js";
export type { WebContentVi } from "./translate.js";
export { siteUrl } from "./skills.js";

export type Entry<T> = T & { sections: Section[] };

/** Shape of dist/data/content.json, the file the web app imports. Lists are sorted by id; stages and levels by order. */
export interface WebContent {
  concepts: Entry<Concept>[];
  checks: Entry<Check>[];
  playbooks: Entry<Playbook>[];
  stages: Entry<Stage>[];
  /** `monthly_cost` is derived: the lowest to the highest cost of the simplest and standard tiers. */
  archetypes: (Entry<Archetype> & { monthly_cost: Cost })[];
  decisions: Entry<Decision>[];
  levels: Entry<Level>[];
  domains: Entry<Domain>[];
  /** Resolved once, here: items keep their file order, with title, severity (a check item's from its check), ask and card link. */
  checklists: WebChecklist[];
  /** Failure stories: illustrative composites of common incidents, never a named real case. */
  stories: Entry<Story>[];
  /** From content/vendors.yaml; every `vendor/…` id in other content resolves here. */
  vendors: Vendor[];
  /** From content/picker-rules.yaml, in file order. `{ archetypes, constraints }` is the picker's data. */
  constraints: ConstraintRule[];
}

type Cost = Archetype["stack_tiers"]["simplest"]["monthly_cost"];

export interface Lesson {
  id: string;
  type: "concept" | "check" | "playbook" | "story";
  title: string;
  summary: string;
  markdown: string;
}

/** Shape of dist/data/mcp-index.json, read by apps/mcp. */
export interface McpIndex {
  lessons: Lesson[];
  checks: Entry<Check>[];
  /** What `pick` reads: archetype match rules and picker constraints. */
  picker: PickerData;
  /** AI ladder titles, so a task-fit level is never shown as a bare number. */
  levels: { id: string; title: string }[];
  /** Every checklist with each item's title and severity filled in (from its check for check items). */
  checklists: ChecklistEntry[];
}

export const folders: Record<ContentType, string> = {
  concept: "concepts",
  check: "checks",
  stage: "stages",
  decision: "decisions",
  archetype: "archetypes",
  playbook: "playbooks",
  domain: "domains",
  level: "levels",
  checklist: "checklists",
  story: "stories",
};

/** Plain YAML data files at the top of content/. */
export const dataFiles = { vendors: "vendors.yaml", picker: "picker-rules.yaml" } as const;

/** Scripts the review skill ships; a check's detect.script must name one of the runnable ones. */
export const shippedScripts = ["scripts/vibe-scan.js"] as const;

export type Loaded = (
  | ContentItem
  | { type: "vendors"; data: VendorFile; sections: Section[] }
  | { type: "picker"; data: PickerRules; sections: Section[] }
) & { file: string };

/** Reads and validates every Markdown file in the known content folders. */
export function loadContent(dir: string): { items: Loaded[]; errors: string[] } {
  const { items, errors } = readFiles(dir, "");
  return { items, errors: [...errors, ...crossCheck(items)] };
}

/**
 * Per-file rules only: each file under `dir/sub` (sub is "" for English, "vi/" for translations)
 * passes its schema, sits in its type's folder and has an id that matches its file name.
 */
export function readFiles(dir: string, sub: "" | "vi/"): { items: Loaded[]; errors: string[] } {
  const items: Loaded[] = [];
  const errors: string[] = [];
  for (const folder of Object.values(folders)) {
    const path = join(dir, sub, folder);
    if (!existsSync(path)) continue;
    for (const name of readdirSync(path).filter((n) => n.endsWith(".md")).sort()) {
      const file = `${sub}${folder}/${name}`;
      try {
        const item = parseContent(readFileSync(join(path, name), "utf8"));
        if (folders[item.type] !== folder) throw new ContentError(`a ${item.type} belongs in content/${sub}${folders[item.type]}/`);
        if (item.data.id !== `${item.type}/${basename(name, ".md")}`) {
          throw new ContentError(`id "${item.data.id}" must match the file name`);
        }
        items.push({ ...item, file });
      } catch (e) {
        if (!(e instanceof Error)) throw e;
        errors.push(`content/${file}: ${e.message}`);
      }
    }
  }
  const read = (file: string) => (existsSync(join(dir, file)) ? readFileSync(join(dir, file), "utf8") : null);
  const vendors = `${sub}${dataFiles.vendors}`;
  try {
    const raw = read(vendors);
    if (raw !== null) items.push({ type: "vendors", data: parseYamlFile(VendorFile, raw), sections: [], file: vendors });
  } catch (e) {
    if (!(e instanceof Error)) throw e;
    errors.push(`content/${vendors}: ${e.message}`);
  }
  const picker = `${sub}${dataFiles.picker}`;
  try {
    const raw = read(picker);
    if (raw !== null) items.push({ type: "picker", data: parseYamlFile(PickerRules, raw), sections: [], file: picker });
  } catch (e) {
    if (!(e instanceof Error)) throw e;
    errors.push(`content/${picker}: ${e.message}`);
  }
  return { items, errors };
}

/** Skill folder names the build writes itself; a playbook with one of these slugs would overwrite it. */
export const coreSkills = ["explain", "review", "start", "plan", "find-tasks", "ship-check", "maintain", "handoff", "make-playbook"] as const;

/** Rules that span files: links that point at real files, scripts that exist, free skill names. */
export function crossCheck(items: Loaded[]): string[] {
  const errors: string[] = [];
  // Ids are unique because loadContent requires id = folder type + file name.
  // Vendor ids are unique inside vendors.yaml (schema rule).
  const ids = new Set(
    items.flatMap((i) => (i.type === "vendors" ? i.data.vendors.map((v) => v.id) : i.type === "picker" ? [] : [i.data.id])),
  );
  const need = (i: Loaded, ref: string) => {
    if (!ids.has(ref)) errors.push(`content/${i.file}: links to "${ref}", which does not exist`);
  };
  const playbookDomain = new Map(items.flatMap((i) => (i.type === "playbook" ? [[i.data.id, i.data.domain] as const] : [])));
  for (const i of items) {
    if (i.type === "concept") for (const r of i.data.related) need(i, r);
    if (i.type === "domain") {
      for (const t of i.data.tasks) {
        if (!t.playbook) continue;
        need(i, t.playbook);
        const d = playbookDomain.get(t.playbook);
        if (d && d !== i.data.id) errors.push(`content/${i.file}: task "${t.task}" links to ${t.playbook}, which belongs to ${d}`);
      }
    }
    if (i.type === "playbook") {
      need(i, i.data.domain);
      const slug = i.data.id.slice(i.data.id.indexOf("/") + 1);
      if ((coreSkills as readonly string[]).includes(slug)) {
        errors.push(`content/${i.file}: playbook "${slug}" would overwrite the core ${slug} skill; pick another file name`);
      }
    }
    if (i.type === "stage") for (const r of [...i.data.concepts, ...i.data.decisions, ...i.data.checklist]) need(i, r);
    if (i.type === "level") for (const r of i.data.tools) need(i, r);
    if (i.type === "checklist") for (const it of i.data.items) need(i, it.id);
    if (i.type === "story") for (const r of [...i.data.checks, ...i.data.concepts]) need(i, r);
    if (i.type === "vendors") {
      for (const v of i.data.vendors) {
        for (const c of Object.keys(v.packages ?? {})) {
          if (!(scriptedChecks as readonly string[]).includes(c)) errors.push(`content/${i.file}: ${v.id} lists packages for "${c}", which the bundled script does not check`);
        }
      }
    }
    if (i.type === "picker") {
      const labels = new Map<string, string>();
      for (const c of i.data.constraints) {
        const seen = labels.get(c.id) ?? c.label;
        if (seen !== c.label) errors.push(`content/${i.file}: constraint "${c.id}" has two labels, "${seen}" and "${c.label}"; use one`);
        labels.set(c.id, seen);
      }
    }
    if (i.type === "archetype") {
      const t = i.data.stack_tiers;
      for (const r of [t.simplest, t.standard, t.custom].flatMap((x) => x.parts.flatMap((p) => p.examples))) need(i, r);
    }
    if (i.type === "check") {
      need(i, i.data.concept);
      const d = i.data.detect;
      if ("script" in d) {
        if (!(shippedScripts as readonly string[]).includes(d.script)) {
          errors.push(`content/${i.file}: detect.script must be one of ${shippedScripts.join(", ")}`);
        }
        if (!(scriptedChecks as readonly string[]).includes(i.data.id)) {
          errors.push(`content/${i.file}: the bundled script has no rule for "${i.data.id}"`);
        }
      }
    }
  }
  // Every check sits on some checklist, so the web and ship-check never leave one out.
  const listed = new Set(items.flatMap((i) => (i.type === "checklist" ? i.data.items.map((it) => it.id) : [])));
  for (const i of items) if (i.type === "check" && !listed.has(i.data.id)) errors.push(`content/${i.file}: ${i.data.id} is on no checklist; add it to one in content/checklists/`);
  for (const [list, skill] of [["pre-launch", "ship-check"], ["monthly-maintenance", "maintain"], ["before-handoff", "handoff"]]) {
    if (!ids.has(`checklist/${list}`)) errors.push(`content/checklists/: checklist/${list} is missing; the ${skill} skill runs it`);
  }
  // Web and plugin read the start stage from here, so each situation needs exactly one stage.
  for (const e of entryPoints) {
    const marked = items.flatMap((i) => (i.type === "stage" && i.data.entry_for?.includes(e) ? [`content/${i.file}`] : []));
    if (marked.length !== 1) errors.push(`content/stages/: entry_for "${e}" must be on exactly one stage, found ${marked.length}${marked.length ? ` (${marked.join(", ")})` : ""}`);
  }
  return errors;
}

/** Files no person has checked yet (`review: draft`). */
export function draftFiles(items: Loaded[]): string[] {
  return items.filter((i) => i.data.review === "draft").map((i) => `content/${i.file}`);
}

/** Files reviewed more than a year before `now` (YYYY-MM-DD). */
export function staleFiles(items: Loaded[], now: string): string[] {
  const cutoff = `${Number(now.slice(0, 4)) - 1}${now.slice(4)}`;
  return items.filter((i) => i.data.last_reviewed < cutoff).map((i) => `content/${i.file}`);
}

const entry = <T>(data: T, sections: Section[]): Entry<T> => ({ ...data, sections });
const byId = <T extends { id: string }>(a: T, b: T) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;
const firstParagraph = (sections: Section[]) => (sections[0]?.markdown ?? "").split(/\n\s*\n/)[0] ?? "";
const toMarkdown = (sections: Section[]) => sections.map((s) => `## ${s.heading}\n\n${s.markdown}`).join("\n\n");

/** Pure: the web content for one set of items (English, or English with translations swapped in). */
export function webContent(items: Loaded[]): WebContent {
  const web: WebContent = {
    concepts: [],
    checks: [],
    playbooks: [],
    stages: [],
    archetypes: [],
    decisions: [],
    levels: [],
    domains: [],
    checklists: [],
    stories: [],
    vendors: [],
    constraints: [],
  };
  const lists: Entry<Checklist>[] = [];
  for (const i of items) {
    if (i.type === "concept") web.concepts.push(entry(i.data, i.sections));
    if (i.type === "check") web.checks.push(entry(i.data, i.sections));
    if (i.type === "playbook") web.playbooks.push(entry(i.data, i.sections));
    if (i.type === "stage") web.stages.push(entry(i.data, i.sections));
    if (i.type === "archetype") {
      const { simplest, standard } = i.data.stack_tiers;
      const monthly_cost = {
        min_usd: Math.min(simplest.monthly_cost.min_usd, standard.monthly_cost.min_usd),
        max_usd: Math.max(simplest.monthly_cost.max_usd, standard.monthly_cost.max_usd),
      };
      web.archetypes.push(entry({ ...i.data, monthly_cost }, i.sections));
    }
    if (i.type === "decision") web.decisions.push(entry(i.data, i.sections));
    if (i.type === "level") web.levels.push(entry(i.data, i.sections));
    if (i.type === "domain") web.domains.push(entry(i.data, i.sections));
    if (i.type === "checklist") lists.push(entry(i.data, i.sections));
    if (i.type === "story") web.stories.push(entry(i.data, i.sections));
    if (i.type === "vendors") web.vendors.push(...i.data.vendors);
    if (i.type === "picker") web.constraints.push(...i.data.constraints);
  }
  for (const list of [web.concepts, web.checks, web.playbooks, web.archetypes, web.decisions, web.domains, web.stories, web.vendors]) list.sort(byId);
  web.stages.sort(byOrder);
  web.levels.sort(byOrder);
  // After the loop, so every check and concept a list names is already in `web`.
  web.checklists = lists.sort(byId).map((c) => resolveChecklist(web, c));
  return web;
}

/**
 * Pure: turns validated content into every build output. Skill paths are relative to plugin/skills/.
 * `scripts` are engine files keyed by their path there (`review/scripts/scan.js`); `agentsTemplate` is templates/AGENTS.md.
 */
export function compile(items: Loaded[], scripts: Record<string, string>, agentsTemplate: string) {
  const web = webContent(items);
  const lessons: Lesson[] = [
    ...web.concepts.map((c) => ({ id: c.id, type: "concept" as const, title: c.title, summary: c.summary, markdown: toMarkdown(c.sections) })),
    ...web.checks.map((c) => ({ id: c.id, type: "check" as const, title: c.title, summary: firstParagraph(c.sections), markdown: toMarkdown(c.sections) })),
    ...web.playbooks.map((p) => ({ id: p.id, type: "playbook" as const, title: p.title, summary: p.summary, markdown: toMarkdown(p.sections) })),
    ...web.stories.map((s) => ({ id: s.id, type: "story" as const, title: s.title, summary: s.summary, markdown: toMarkdown(s.sections) })),
  ];
  const mcp: McpIndex = {
    lessons,
    checks: web.checks,
    picker: { archetypes: web.archetypes.map(({ id, title, order, match }) => ({ id, title, order, match })), constraints: web.constraints },
    levels: web.levels.map(({ id, title }) => ({ id, title })),
    checklists: web.checklists.map(({ sections, last_reviewed, ...c }) => ({ ...c, items: c.items.map(({ href, ...it }) => it) })),
  };
  return { web, mcp, skills: skillFiles(web, scripts, toMarkdown, agentsTemplate) };
}
