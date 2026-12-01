// Vietnamese translations (decision 0007): read content/vi/, check each file against its English
// file, and build content.vi.json. loadTranslations does the file I/O; the rest is pure.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { type Lang, type Section, viHeadings } from "@vibe-to-prod/schema";
import { crossCheck, dataFiles, folders, type Loaded, readFiles, type WebContent, webContent } from "./index.js";
import { refsOf } from "./lint.js";

const tiers = ["simplest", "standard", "custom"] as const;

/**
 * Per type, the frontmatter fields a translator translates (`[]`: every entry of a list). Every
 * other value (ids, enums, numbers, vendor ids, URLs, list lengths) must equal the English file.
 */
export const textFields: Record<Loaded["type"], readonly string[]> = {
  concept: ["title", "summary"],
  check: ["title"],
  stage: ["title", "question", "output"],
  decision: ["title", "question", "options[].name", "options[].good_for", "options[].watch_out", "criteria[]", "safe_default", "revisit_when[]"],
  archetype: ["title", "summary", "example", "match[].because", "outgrow_signals[]", ...tiers.flatMap((t) => [`stack_tiers.${t}.summary`, `stack_tiers.${t}.parts[].what`])],
  playbook: ["title", "summary", "role", "task", "inputs[]", "tools_needed[]", "time_saved"],
  domain: ["title", "summary", "roles[]", "tasks[].task", "data_cautions[]"],
  level: ["title", "what_it_is", "good_for", "example", "risks[]"],
  checklist: ["title", "summary", "when", "items[].ask"],
  story: ["title", "summary"],
  vendors: ["vendors[].what"],
  picker: ["constraints[].label", "constraints[].because"],
};
/** Each translation has its own review state and date. */
export const ownFields = ["review", "last_reviewed"] as const;

/** Every non-text value of `vi` that differs from `en`, as "field: what to do" lines. */
export function nonTextErrors(type: Loaded["type"], en: unknown, vi: unknown): string[] {
  const skip = new Set<string>([...textFields[type], ...ownFields]);
  const out: string[] = [];
  const walk = (a: unknown, b: unknown, path: string) => {
    if (skip.has(path.replace(/\[\d+\]/g, "[]"))) return;
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || b.length !== a.length) out.push(`${path} must have ${a.length} entries, like the English file`);
      else for (const [n, x] of a.entries()) walk(x, b[n], `${path}[${n}]`);
      return;
    }
    if (a !== null && typeof a === "object") {
      if (b === null || typeof b !== "object" || Array.isArray(b)) {
        out.push(`${path} must keep the shape of the English file`);
        return;
      }
      const ao = a as Record<string, unknown>;
      const bo = b as Record<string, unknown>;
      for (const k of new Set([...Object.keys(ao), ...Object.keys(bo)])) {
        const p = path ? `${path}.${k}` : k;
        if (!Object.hasOwn(ao, k)) out.push(`${p} is not in the English file; remove it`);
        else if (!Object.hasOwn(bo, k)) out.push(`${p} is missing; copy it from the English file`);
        else walk(ao[k], bo[k], p);
      }
      return;
    }
    if (a !== b) out.push(`${path} must stay ${JSON.stringify(a)} as in the English file (only text is translated); found ${JSON.stringify(b)}`);
  };
  walk(en, vi, "");
  return out;
}

/** Entries of `a` not in `b`, counting repeats. */
const minus = (a: string[], b: string[]) => {
  const left = [...b];
  return a.filter((x) => {
    const n = left.indexOf(x);
    if (n === -1) return true;
    left.splice(n, 1);
    return false;
  });
};

/** Body rules: same `## ` headings in the same order (in English), and per section the same link targets and backticked text. */
export function sectionErrors(en: Section[], vi: Section[]): string[] {
  const want = en.map((s) => s.heading);
  const got = vi.map((s) => s.heading);
  if (want.join("|") !== got.join("|")) {
    return [`keep the English "## " headings in the same order: ${want.map((h) => `"## ${h}"`).join(", ")}; found: ${got.map((h) => `"## ${h}"`).join(", ") || "none"}`];
  }
  const out: string[] = [];
  const list = (xs: string[]) => xs.map((x) => `"${x}"`).join(", ");
  en.forEach((s, n) => {
    const a = refsOf(s.markdown);
    const b = refsOf(vi[n]?.markdown ?? "");
    for (const [what, x, y] of [["link target", a.hrefs, b.hrefs], ["text in backticks", a.code, b.code]] as const) {
      const missing = minus(x, y);
      const extra = minus(y, x);
      if (missing.length) out.push(`section "## ${s.heading}": keep every ${what} from the English file; missing ${list(missing)}`);
      if (extra.length) out.push(`section "## ${s.heading}": ${what} ${list(extra)} is not in the English file`);
    }
  });
  for (const h of got) if (!Object.hasOwn(viHeadings, h)) out.push(`heading "## ${h}" has no Vietnamese label; add it to viHeadings in packages/schema`);
  return out;
}

/** The English items with each translated one swapped in. */
export function merge(en: Loaded[], vi: Loaded[]): Loaded[] {
  const byFile = new Map(vi.map((i) => [i.file, i]));
  return en.map((i) => byFile.get(`vi/${i.file}`) ?? i);
}

/** Reads content/vi/ and checks every file against the English file of the same name. */
export function loadTranslations(dir: string, en: Loaded[]): { items: Loaded[]; errors: string[] } {
  if (!existsSync(join(dir, "vi"))) return { items: [], errors: [] };
  const known = [...Object.values(folders), ...Object.values(dataFiles)];
  const errors = readdirSync(join(dir, "vi"))
    .filter((n) => !n.startsWith(".") && !known.includes(n))
    .map((n) => `content/vi/${n}: not a content folder or data file; use one of ${known.join(", ")}`);
  const { items, errors: fileErrors } = readFiles(dir, "vi/");
  errors.push(...fileErrors);
  const english = new Map(en.map((i) => [i.file, i]));
  const matched: Loaded[] = [];
  for (const v of items) {
    const e = english.get(v.file.slice("vi/".length));
    if (!e) {
      errors.push(`content/${v.file}: there is no English file content/${v.file.slice(3)}; a translation keeps the English file name`);
      continue;
    }
    // Same folder and file name, so same type and id (readFiles checks the id against the name).
    errors.push(...[...nonTextErrors(v.type, e.data, v.data), ...sectionErrors(e.sections, v.sections)].map((m) => `content/${v.file}: ${m}`));
    matched.push(v);
  }
  // Cross-file rules on the Vietnamese set, e.g. a picker constraint keeps one label.
  errors.push(...crossCheck(merge(en, matched)).filter((m) => m.startsWith("content/vi/")));
  return { items: matched, errors };
}

/** Shape of dist/data/content.vi.json: the WebContent shape, every entry tagged with its language. */
export type WebContentVi = { [K in keyof WebContent]: (WebContent[K][number] & { lang: Lang })[] } & {
  /** English `## ` heading → Vietnamese label. Section `heading` stays English; show this label. */
  headings: Record<string, string>;
};

// shortcut: a fence must close with the same marker, and reference-style links ([a]: /x) are not
// rewritten (content uses neither); move to a Markdown parser if either shows up.
/** Points every site link at the Vietnamese pages: "](/concepts/x" → "](/vi/concepts/x". Relative links already stay under /vi/. */
export const viLinks = (md: string) => md.replace(/^ {0,3}(```|~~~)[\s\S]*?^ {0,3}\1.*$|`[^`\n]+`|\]\(\s*<?\//gm, (m) => (m.startsWith("]") ? `${m}vi/` : m));

/**
 * Pure: content.vi.json. Translated items carry `lang: "vi"`; the rest fall back to English with
 * `lang: "en"`. Checklists, archetype costs and the glossary are built from the merged items, so
 * they use Vietnamese text wherever it exists. Every site link points under /vi/.
 */
export function viContent(en: Loaded[], vi: Loaded[]): WebContentVi {
  const w = webContent(merge(en, vi));
  const done = new Set(vi.map((i) => (i.type === "vendors" || i.type === "picker" ? i.type : i.data.id)));
  const lang = (id: string): Lang => (done.has(id) ? "vi" : "en");
  const card = <T extends { id: string; sections: Section[] }>(x: T) => ({
    ...x,
    lang: lang(x.id),
    sections: x.sections.map((s) => ({ ...s, markdown: viLinks(s.markdown) })),
  });
  return {
    concepts: w.concepts.map(card),
    checks: w.checks.map(card),
    playbooks: w.playbooks.map(card),
    stages: w.stages.map(card),
    archetypes: w.archetypes.map(card),
    decisions: w.decisions.map(card),
    levels: w.levels.map(card),
    domains: w.domains.map(card),
    checklists: w.checklists.map((c) => ({ ...card(c), items: c.items.map((it) => ({ ...it, href: `/vi${it.href}` })) })),
    stories: w.stories.map(card),
    vendors: w.vendors.map((v) => ({ ...v, lang: lang("vendors") })),
    constraints: w.constraints.map((c) => ({ ...c, lang: lang("picker") })),
    headings: viHeadings,
  };
}
