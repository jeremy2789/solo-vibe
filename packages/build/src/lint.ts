// Content lint: reading level and links. Pure functions; cli.ts and the tests pass in the data.
import { folders, type Loaded } from "./index.js";

/** Highest Flesch-Kincaid grade a file may have. Style target is 8; v0.1 content tops out at 7.5, and 1 grade of slack covers the syllable shortcut. */
export const maxGrade = 9;
/** CONTENT_STYLE: sentences around 15 words, never over 25. */
export const maxWords = 25;
/**
 * Vietnamese sentence limit in syllables (space-separated tokens; Vietnamese writes one syllable per
 * token). A 25-word English sentence comes out at about 35 to 40 Vietnamese syllables, so 40 keeps
 * the same ceiling. Flesch-Kincaid is English-only, so it is not run on Vietnamese (decision 0007).
 */
export const maxViSyllables = 40;

// shortcut: vowel-group count with a silent-e rule, off by about one on some words
// (e.g. "create", "every"). Good enough for a per-file average; use a dictionary (CMUdict) if a per-word count matters.
export function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w === "") return 1; // numbers and symbols read as one beat
  if (w.length <= 3) return 1;
  const groups = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]+/g);
  return Math.max(1, groups?.length ?? 0);
}

/** Markdown to plain prose units: one per paragraph, list item, table cell or heading. Code, URLs and markup go. */
export function proseUnits(markdown: string): string[] {
  const text = markdown
    .replace(/^ {0,3}(```|~~~)[\s\S]*?^ {0,3}\1.*$/gm, "") // fenced code blocks
    .replace(/`[^`\n]+`/g, "code") // inline code still counts as one short word
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // links and images keep their text
    .replace(/<https?:[^>]+>|https?:\/\/\S+/g, "link");
  const units: string[] = [];
  for (const block of text.split(/\n\s*\n/)) {
    let para: string[] = [];
    const flush = () => {
      if (para.length) units.push(para.join(" "));
      para = [];
    };
    for (const raw of block.split("\n")) {
      const line = raw.replace(/^\s*>\s?/, "").trim();
      if (/^\|?[\s:|-]+\|?$/.test(line) && line.includes("-")) continue; // table divider
      if (line.startsWith("|") || /^#{1,6}\s/.test(line)) {
        flush();
        units.push(...line.replace(/^#+\s*/, "").split("|"));
      } else if (/^(?:[-*+]|\d+[.)])\s/.test(line)) {
        flush();
        para = [line.replace(/^(?:[-*+]|\d+[.)])\s+/, "")];
      } else para.push(line); // a paragraph or a list item's wrapped line
    }
    flush();
  }
  return units.map((u) => u.replace(/[*_~]+/g, "").trim()).filter((u) => /[A-Za-z]/.test(u));
}

/** Splits prose into sentences; each sentence is its list of words (tokens that have a character matching `word`). */
export function sentences(units: string[], word = /[A-Za-z0-9]/): string[][] {
  return units.flatMap((u) =>
    u
      .replace(/\b(e\.g|i\.e|etc|vs)\./gi, "$1")
      .split(/(?<=[.!?]["”')]*)\s+/)
      .map((s) => s.split(/\s+/).filter((w) => word.test(w)))
      .filter((s) => s.length > 0),
  );
}

/** Flesch-Kincaid grade level. */
export function grade(sents: string[][]): number {
  const words = sents.flat();
  if (words.length === 0) return 0;
  const syl = words.reduce((n, w) => n + syllables(w), 0);
  return 0.39 * (words.length / sents.length) + 11.8 * (syl / words.length) - 15.59;
}

/** Frontmatter strings a reader sees: anything with a space, so ids, enums, dates and URLs are skipped. */
function frontmatterText(value: unknown): string[] {
  if (typeof value === "string") return /\s/.test(value.trim()) && !/^https?:/.test(value) ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(frontmatterText);
  if (value && typeof value === "object") return Object.values(value).flatMap(frontmatterText);
  return [];
}

/**
 * The prose a reader reads in one file: frontmatter text and every section, "Tell your agent"
 * prompts included (people read and paste them; on v0.1 content they grade close to the rest).
 * Section headings are left out: most are the fixed card headings and would pull every grade down.
 */
export function fileSentences(i: Loaded, word?: RegExp): string[][] {
  return sentences([...frontmatterText(i.data), ...i.sections.map((s) => s.markdown)].flatMap(proseUnits), word);
}

/** Markdown cards: every content item except the YAML data files. */
const isCard = (i: Loaded): i is Exclude<Loaded, { type: "vendors" | "picker" }> => i.type !== "vendors" && i.type !== "picker";

/** Grade per Markdown file, for the report and the threshold. */
export function fileGrades(items: Loaded[]): { file: string; grade: number }[] {
  return items.filter(isCard).map((i) => ({ file: `content/${i.file}`, grade: grade(fileSentences(i)) }));
}

/** Files above `maxGrade` (with their 3 hardest sentences) and sentences over `maxWords`. */
export function readingErrors(items: Loaded[]): string[] {
  const errors: string[] = [];
  for (const i of items.filter(isCard)) {
    const sents = fileSentences(i);
    const g = grade(sents);
    if (g > maxGrade) {
      const hard = (s: string[]) => 0.39 * s.length + 11.8 * (s.reduce((n, w) => n + syllables(w), 0) / s.length);
      const worst = [...sents].sort((a, b) => hard(b) - hard(a)).slice(0, 3);
      errors.push(`content/${i.file}: reading grade ${g.toFixed(1)} is over ${maxGrade}. Hardest sentences:\n${worst.map((s) => `      "${s.join(" ")}"`).join("\n")}`);
    }
    for (const s of sents) {
      if (s.length > maxWords) errors.push(`content/${i.file}: sentence has ${s.length} words (max ${maxWords}): "${s.join(" ")}"`);
    }
  }
  return errors;
}

/** Vietnamese files: any sentence over `maxViSyllables` (any letter counts, so "ở" and "đã" are syllables too). */
export function viReadingErrors(items: Loaded[]): string[] {
  return items.filter(isCard).flatMap((i) =>
    fileSentences(i, /[\p{L}\p{N}]/u)
      .filter((s) => s.length > maxViSyllables)
      .map((s) => `content/${i.file}: sentence has ${s.length} syllables (max ${maxViSyllables}): "${s.join(" ")}"`),
  );
}

/** Link targets (in order), inline code spans and whole fenced code blocks of one Markdown text; code is never a link. */
export function refsOf(markdown: string): { hrefs: string[]; code: string[] } {
  const fence = /^ {0,3}(```|~~~)[\s\S]*?^ {0,3}\1.*$/gm;
  const text = markdown.replace(fence, "");
  const prose = text.replace(/`[^`\n]+`/g, "");
  return {
    hrefs: [...prose.matchAll(/\]\(\s*<?([^)\s>]*)>?(?:\s+"[^"]*")?\s*\)/g), ...prose.matchAll(/<([a-z][a-z0-9+.-]*:[^>\s]*)>/gi)].map((m) => m[1] ?? ""),
    // Fenced blocks count whole, so a translation can't quietly change a command inside one.
    code: [...text.matchAll(/`[^`\n]+`/g)].map((m) => m[0]).concat([...markdown.matchAll(fence)].map((m) => m[0])),
  };
}

// Only a code span that is exactly `<type>/<kebab-slug>` counts as an id: bare prose like
// "a domain/hosting plan" or "a level/stage" is ordinary English.
const idRef = new RegExp(`\`((?:${Object.keys(folders).join("|")}|vendor)/[a-z0-9]+(?:-[a-z0-9]+)*)\``, "g");

/**
 * Every link and id in a Markdown file resolves. `pages` are the web app's page files relative to
 * apps/web/src/pages (`concepts/[slug].astro`, `glossary.astro`); a `[slug]` page serves every id of
 * the type stored in that folder. External links must be https; they are not fetched (flaky in CI).
 */
export function linkErrors(items: Loaded[], pages: string[], check: Loaded[] = items): string[] {
  const ids = new Set(items.flatMap((i) => (i.type === "vendors" ? i.data.vendors.map((v) => v.id) : i.type === "picker" ? [] : [i.data.id])));
  const routes = new Set<string>();
  for (const p of pages) {
    const path = `/${p.replace(/\.astro$/, "").replace(/(?:^|\/)index$/, "")}`;
    const dyn = /^\/([a-z-]+)\/\[slug\]$/.exec(path);
    if (!dyn) routes.add(path);
    else for (const i of items) if (isCard(i) && folders[i.type] === dyn[1]) routes.add(`/${dyn[1]}/${i.data.id.slice(i.data.id.indexOf("/") + 1)}`);
  }
  const errors: string[] = [];
  for (const i of check.filter(isCard)) {
    const self = `https://site/${folders[i.type]}/${i.data.id.slice(i.data.id.indexOf("/") + 1)}`;
    const md = [...frontmatterText(i.data), ...i.sections.map((s) => s.markdown)].join("\n\n");
    const refs = refsOf(md);
    const bad = (href: string, why: string) => errors.push(`content/${i.file}: link "${href}" ${why}`);
    for (const href of refs.hrefs) {
      if (/^https:\/\/[^/\s]+/.test(href) || /^mailto:\S+@\S+$/.test(href) || /^#\S+$/.test(href)) continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        bad(href, "must be an https:// URL");
        continue;
      }
      if (!/^(?:\/|\.\.?\/)/.test(href)) {
        bad(href, 'must start with "/", "./", "../" or "https://"');
        continue;
      }
      const path = new URL(href, self).pathname.replace(/\/$/, "") || "/";
      if (!routes.has(path)) bad(href, `points to ${path}, which is not a page on the site`);
    }
    for (const m of refs.code.join(" ").matchAll(idRef)) {
      if (!ids.has(`${m[1]}`)) errors.push(`content/${i.file}: mentions "${m[1]}", which does not exist`);
    }
  }
  return errors;
}
