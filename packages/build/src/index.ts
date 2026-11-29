import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { scriptedChecks } from "@vibe-to-prod/engine";
import {
  type Archetype,
  type Check,
  type Concept,
  ContentError,
  type ContentItem,
  type ContentType,
  type Playbook,
  parseContent,
  type Section,
  type Stage,
} from "@vibe-to-prod/schema";
import { skillFiles } from "./skills.js";

export type Entry<T> = T & { sections: Section[] };

/** Shape of dist/data/content.json, the file the web app imports. Every list is sorted by id. */
export interface WebContent {
  concepts: Entry<Concept>[];
  checks: Entry<Check>[];
  playbooks: Entry<Playbook>[];
  stages: Entry<Stage>[];
  archetypes: Entry<Archetype>[];
}

export interface Lesson {
  id: string;
  type: "concept" | "check" | "playbook";
  title: string;
  summary: string;
  markdown: string;
}

/** Shape of dist/data/mcp-index.json, read by apps/mcp. */
export interface McpIndex {
  lessons: Lesson[];
  checks: Entry<Check>[];
}

export const folders: Record<ContentType, string> = {
  concept: "concepts",
  check: "checks",
  stage: "stages",
  archetype: "archetypes",
  playbook: "playbooks",
};

/** Scripts the review skill ships; a check's detect.script must name one of the runnable ones. */
export const shippedScripts = ["scripts/vibe-scan.js"] as const;

export type Loaded = ContentItem & { file: string };

/** Reads and validates every Markdown file in the known content folders. */
export function loadContent(dir: string): { items: Loaded[]; errors: string[] } {
  const items: Loaded[] = [];
  const errors: string[] = [];
  for (const folder of Object.values(folders)) {
    const path = join(dir, folder);
    if (!existsSync(path)) continue;
    for (const name of readdirSync(path).filter((n) => n.endsWith(".md")).sort()) {
      const file = `${folder}/${name}`;
      try {
        const item = parseContent(readFileSync(join(path, name), "utf8"));
        if (folders[item.type] !== folder) throw new ContentError(`a ${item.type} belongs in content/${folders[item.type]}/`);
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
  return { items, errors: [...errors, ...crossCheck(items)] };
}

/** Skill folder names the build writes itself; a playbook with one of these slugs would overwrite it. */
export const coreSkills = ["explain", "review"] as const;

/** Rules that span files: links that point at real files, scripts that exist, free skill names. */
export function crossCheck(items: Loaded[]): string[] {
  const errors: string[] = [];
  // Ids are unique because loadContent requires id = folder type + file name.
  const ids = new Set(items.map((i) => i.data.id));
  const need = (i: Loaded, ref: string) => {
    if (!ids.has(ref)) errors.push(`content/${i.file}: links to "${ref}", which does not exist`);
  };
  for (const i of items) {
    if (i.type === "concept") for (const r of i.data.related) need(i, r);
    const slug = i.data.id.slice(i.data.id.indexOf("/") + 1);
    if (i.type === "playbook" && (coreSkills as readonly string[]).includes(slug)) {
      errors.push(`content/${i.file}: playbook "${slug}" would overwrite the core ${slug} skill; pick another file name`);
    }
    if (i.type === "stage") for (const r of [...i.data.concepts, ...i.data.checklist]) need(i, r);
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
  return errors;
}

/** Files reviewed more than a year before `now` (YYYY-MM-DD). */
export function staleFiles(items: Loaded[], now: string): string[] {
  const cutoff = `${Number(now.slice(0, 4)) - 1}${now.slice(4)}`;
  return items.filter((i) => i.data.last_reviewed < cutoff).map((i) => `content/${i.file}`);
}

const entry = <T>(data: T, sections: Section[]): Entry<T> => ({ ...data, sections });
const byId = <T extends { id: string }>(a: T, b: T) => a.id.localeCompare(b.id);
const firstParagraph = (sections: Section[]) => (sections[0]?.markdown ?? "").split(/\n\s*\n/)[0] ?? "";
const toMarkdown = (sections: Section[]) => sections.map((s) => `## ${s.heading}\n\n${s.markdown}`).join("\n\n");

/** Pure: turns validated content into every build output. Skill paths are relative to plugin/skills/. */
export function compile(items: Loaded[], scripts: Record<string, string>) {
  const web: WebContent = { concepts: [], checks: [], playbooks: [], stages: [], archetypes: [] };
  for (const i of items) {
    if (i.type === "concept") web.concepts.push(entry(i.data, i.sections));
    if (i.type === "check") web.checks.push(entry(i.data, i.sections));
    if (i.type === "playbook") web.playbooks.push(entry(i.data, i.sections));
    if (i.type === "stage") web.stages.push(entry(i.data, i.sections));
    if (i.type === "archetype") web.archetypes.push(entry(i.data, i.sections));
  }
  web.concepts.sort(byId);
  web.checks.sort(byId);
  web.playbooks.sort(byId);
  web.stages.sort(byId);
  web.archetypes.sort(byId);

  const lessons: Lesson[] = [
    ...web.concepts.map((c) => ({ id: c.id, type: "concept" as const, title: c.title, summary: c.summary, markdown: toMarkdown(c.sections) })),
    ...web.checks.map((c) => ({ id: c.id, type: "check" as const, title: c.title, summary: firstParagraph(c.sections), markdown: toMarkdown(c.sections) })),
    ...web.playbooks.map((p) => ({ id: p.id, type: "playbook" as const, title: p.title, summary: p.summary, markdown: toMarkdown(p.sections) })),
  ];
  const mcp: McpIndex = { lessons, checks: web.checks };
  return { web, mcp, skills: skillFiles(web, scripts, toMarkdown) };
}
