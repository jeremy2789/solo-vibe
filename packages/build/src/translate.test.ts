import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { pick } from "@vibe-to-prod/engine/picker";
import { type Section, viHeadings } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { compile, type Loaded, loadContent } from "./index.js";
import { linkErrors, maxViSyllables, viReadingErrors } from "./lint.js";
import { loadTranslations, nonTextErrors, ownFields, sectionErrors, textFields, viContent, viLinks } from "./translate.js";

const contentDir = fileURLToPath(new URL("../../../content", import.meta.url));
const pagesDir = fileURLToPath(new URL("../../../apps/web/src/pages", import.meta.url));
const pages = readdirSync(pagesDir, { recursive: true, encoding: "utf8" }).filter((p) => p.endsWith(".astro"));
const { items } = loadContent(contentDir);
const vi = loadTranslations(contentDir, items);

const find = (file: string, list: Loaded[] = items) => {
  const i = list.find((x) => x.file === file);
  if (!i) throw new Error(`no ${file}`);
  return i;
};
/** Leaf paths of a frontmatter value, with list positions as `[]`. */
const leaves = (v: unknown, path = ""): [string, unknown][] =>
  Array.isArray(v)
    ? v.flatMap((x) => leaves(x, `${path}[]`))
    : v !== null && typeof v === "object"
      ? Object.entries(v).flatMap(([k, x]) => leaves(x, path ? `${path}.${k}` : k))
      : [[path, v]];

describe("content/vi/ (the translation step of pnpm build)", () => {
  it("has no translation, link or sentence-length errors", () => {
    expect([...vi.errors, ...linkErrors(items, pages, vi.items), ...viReadingErrors(vi.items)]).toEqual([]);
  });

  it("has the pilot: one file of each type, plus the picker rules", () => {
    expect(new Set(vi.items.map((i) => i.type))).toEqual(new Set(["concept", "check", "stage", "playbook", "archetype", "level", "domain", "checklist", "decision", "story", "picker"]));
    for (const i of vi.items) expect(i.data.review).toBe("draft");
  });
});

describe("textFields", () => {
  it("names only fields that exist, and every prose field in English content", () => {
    for (const [type, fields] of Object.entries(textFields)) {
      const seen = new Set(items.filter((i) => i.type === type).flatMap((i) => leaves(i.data).map(([p]) => p)));
      for (const f of fields) expect(seen, `${type}: ${f}`).toContain(f);
    }
    // A string with a space is prose; if a new prose field appears, add it to textFields or here.
    const keep = new Set(["detect.script", "vendors[].name"]); // a script path and product names stay as they are
    for (const i of items) {
      for (const [p, v] of leaves(i.data)) {
        if (typeof v === "string" && /\s/.test(v) && !keep.has(p)) expect(textFields[i.type], `${i.file}: ${p}`).toContain(p);
      }
    }
  });

  it("gives every English heading a Vietnamese label", () => {
    for (const i of items) for (const s of i.sections) expect(viHeadings, `${i.file}: ## ${s.heading}`).toHaveProperty([s.heading]);
  });
});

describe("nonTextErrors", () => {
  const archetype = find("archetypes/static-site.md");
  const data = archetype.data as Record<string, unknown> & { match: { when: object; points: number; because: string }[]; stack_tiers: { simplest: { parts: { what: string; examples: string[] }[] } } };

  it("accepts changed text and own fields", () => {
    const t = structuredClone(data);
    t.title = "Trang web tĩnh";
    t.review = "reviewed";
    t.last_reviewed = "2030-01-01";
    for (const m of t.match) m.because = "lý do";
    for (const p of t.stack_tiers.simplest.parts) p.what = "phần";
    expect(nonTextErrors("archetype", data, t)).toEqual([]);
    expect(ownFields).toEqual(["review", "last_reviewed"]);
  });

  it("names each changed id, number, vendor id, list length and key", () => {
    const t = structuredClone(data);
    t.id = "archetype/trang-tinh";
    (t.match[0] as { points: number }).points = 9;
    t.stack_tiers.simplest.parts[0] = { what: "x", examples: ["vendor/other", "vendor/github-pages"] };
    t.match.pop();
    t.extra = "x";
    delete t.order;
    expect(nonTextErrors("archetype", data, t)).toEqual([
      'id must stay "archetype/static-site" as in the English file (only text is translated); found "archetype/trang-tinh"',
      "order is missing; copy it from the English file",
      `match must have ${data.match.length} entries, like the English file`,
      'stack_tiers.simplest.parts[0].examples[0] must stay "vendor/netlify" as in the English file (only text is translated); found "vendor/other"',
      "extra is not in the English file; remove it",
    ]);
  });

  it("checks a text list's length but not its words", () => {
    const level = find("levels/ask.md").data as { risks: string[] };
    expect(nonTextErrors("level", level, { ...level, risks: level.risks.map(() => "rủi ro") })).toEqual([]);
    expect(nonTextErrors("level", level, { ...level, risks: ["một"] })).toEqual([`risks must have ${level.risks.length} entries, like the English file`]);
  });
});

describe("sectionErrors", () => {
  const en: Section[] = [{ heading: "In plain words", markdown: "See [the list](/checklists/pre-launch) and `.env`, `concept/secrets`." }];
  const ok = "Xem [danh sách](/checklists/pre-launch), `concept/secrets` và `.env`.";

  it("accepts translated words with the same headings, links and backticked text in any order", () => {
    expect(sectionErrors(en, [{ heading: "In plain words", markdown: ok }])).toEqual([]);
  });

  it("names a translated or moved heading", () => {
    expect(sectionErrors(en, [{ heading: "Nói đơn giản", markdown: ok }])).toEqual([expect.stringContaining('keep the English "## " headings in the same order: "## In plain words"; found: "## Nói đơn giản"')]);
  });

  it("names a changed link target and changed backticked text", () => {
    expect(sectionErrors(en, [{ heading: "In plain words", markdown: "Xem [danh sách](/vi/checklists/pre-launch), `concept/secrets` và `.env.local`." }])).toEqual([
      'section "## In plain words": keep every link target from the English file; missing "/checklists/pre-launch"',
      'section "## In plain words": link target "/vi/checklists/pre-launch" is not in the English file',
      'section "## In plain words": keep every text in backticks from the English file; missing "`.env`"',
      'section "## In plain words": text in backticks "`.env.local`" is not in the English file',
    ]);
  });

  it("names a heading with no Vietnamese label", () => {
    const s = [{ heading: "Fun facts", markdown: "x" }];
    expect(sectionErrors(s, s)).toEqual(['heading "## Fun facts" has no Vietnamese label; add it to viHeadings in packages/schema']);
  });
});

describe("loadTranslations", () => {
  const dir = mkdtempSync(join(tmpdir(), "vi-"));
  mkdirSync(join(dir, "vi/concepts"), { recursive: true });
  mkdirSync(join(dir, "vi/concept"));
  const secrets = readFileSync(join(contentDir, "vi/concepts/secrets.md"), "utf8");
  writeFileSync(join(dir, "vi/concepts/nope.md"), secrets.replace("id: concept/secrets", "id: concept/nope"));
  writeFileSync(join(dir, "vi/concepts/secrets.md"), secrets.replace("level: beginner", "level: advanced"));
  const rules = readFileSync(join(contentDir, "vi/picker-rules.yaml"), "utf8");
  writeFileSync(join(dir, "vi/picker-rules.yaml"), rules.replace("label: một dịch vụ đăng nhập có sẵn (managed authentication)", "label: đăng nhập có sẵn"));
  const { items: got, errors } = loadTranslations(dir, items);

  it("names an unknown folder, a file with no English match, a changed value and a split label", () => {
    expect(errors).toEqual([
      expect.stringMatching(/^content\/vi\/concept: not a content folder or data file/),
      "content/vi/concepts/nope.md: there is no English file content/concepts/nope.md; a translation keeps the English file name",
      'content/vi/concepts/secrets.md: level must stay "beginner" as in the English file (only text is translated); found "advanced"',
      expect.stringMatching(/^content\/vi\/picker-rules.yaml: constraint "managed-auth" has two labels/),
    ]);
    expect(got.map((i) => i.file)).toEqual(["vi/concepts/secrets.md", "vi/picker-rules.yaml"]);
  });

  it("returns nothing when there is no content/vi/", () => {
    expect(loadTranslations(mkdtempSync(join(tmpdir(), "en-")), items)).toEqual({ items: [], errors: [] });
  });
});

describe("Vietnamese sentence length", () => {
  const base = find("vi/concepts/secrets.md", vi.items);
  const card = (markdown: string) => ({ ...base, sections: [{ heading: "In plain words", markdown }] }) as Loaded;
  const words = (n: number) => Array.from({ length: n }, () => "đã").join(" ");

  it(`allows ${maxViSyllables} syllables and names a longer sentence, counting words with no ASCII letter`, () => {
    expect(viReadingErrors([card(`${words(maxViSyllables)}.`)])).toEqual([]);
    expect(viReadingErrors([card(`${words(maxViSyllables + 1)}. Ngắn.`)])).toEqual([expect.stringContaining(`content/vi/concepts/secrets.md: sentence has ${maxViSyllables + 1} syllables (max ${maxViSyllables})`)]);
  });

  it("checks Vietnamese links against the English pages", () => {
    expect(linkErrors(items, pages, [card("Xem [trang](/concepts/nope).")])).toEqual(['content/vi/concepts/secrets.md: link "/concepts/nope" points to /concepts/nope, which is not a page on the site']);
  });
});

describe("viContent (content.vi.json)", () => {
  const before = JSON.stringify(compile(items, {}, "").web);
  const out = viContent(items, vi.items);
  const web = compile(items, {}, "").web;

  it("keeps content.json as it was", () => {
    expect(JSON.stringify(web)).toBe(before);
    expect(JSON.stringify(compile(items, {}, "").web)).not.toContain('"lang"');
  });

  it("has every English entry, tagged vi when translated and en otherwise", () => {
    for (const k of Object.keys(web) as (keyof typeof web)[]) expect(out[k].map((x) => x.id)).toEqual(web[k].map((x) => x.id));
    expect(out.concepts.find((c) => c.id === "concept/secrets")).toMatchObject({ lang: "vi", title: "Thông tin bí mật (khóa API và mật khẩu)" });
    // Concepts are all translated today, so drop one to check the English fallback.
    const partial = viContent(items, vi.items.filter((i) => i.type === "vendors" || i.type === "picker" || i.data.id !== "concept/backups"));
    expect(partial.concepts.find((c) => c.id === "concept/backups")).toMatchObject({ lang: "en", title: web.concepts.find((c) => c.id === "concept/backups")?.title });
    expect(new Set(out.constraints.map((c) => c.lang))).toEqual(new Set(["vi"]));
    expect(new Set(out.vendors.map((c) => c.lang))).toEqual(new Set(["en"]));
    expect(out.headings).toEqual(viHeadings);
  });

  it("resolves checklists and costs from the Vietnamese text, with /vi/ links", () => {
    const list = out.checklists.find((c) => c.id === "checklist/pre-launch");
    expect(list?.title).toBe("Trước khi ra mắt");
    expect(list?.items[0]).toMatchObject({ id: "check/secrets-in-repo", title: "Thông tin bí mật nằm trong code, hoặc tệp .env bị lưu vào git", severity: "critical", href: "/vi/checks/secrets-in-repo" });
    expect(out.archetypes.find((a) => a.id === "archetype/static-site")?.monthly_cost).toEqual(web.archetypes.find((a) => a.id === "archetype/static-site")?.monthly_cost);
    expect(out.stages.find((s) => s.id === "stage/ship")?.sections[0]?.markdown).toContain("](/vi/checklists/pre-launch)");
  });

  it("rewrites site links only, outside code", () => {
    expect(viLinks("[a](/concepts/x) [b](../checks/y) [c](https://x.dev) [d](/) `[e](/f)`")).toBe("[a](/vi/concepts/x) [b](../checks/y) [c](https://x.dev) [d](/vi/) `[e](/f)`");
  });

  it("gives the picker the same answer in both languages, with Vietnamese reasons", () => {
    const answers = { audience: "public", login: "none", data: "personal", region: "eu-uk" } as const;
    const en = pick(answers, web);
    const v = pick(answers, out, "vi");
    expect([v.best?.id, v.best?.score, v.constraints.map((c) => c.id)]).toEqual([en.best?.id, en.best?.score, en.constraints.map((c) => c.id)]);
    expect(v.constraints[0]?.reasons[0]).toMatch(/^Chúng tôi gợi ý .+ vì .+\.$/);
  });
});

describe("sectionErrors: fenced code", () => {
  it("rejects a translation that changes a command inside a code fence", () => {
    const fenced = (cmd: string) => [{ heading: "Tell your agent", markdown: `Chạy lệnh này:\n\n\`\`\`\n${cmd}\n\`\`\`` }];
    expect(sectionErrors(fenced("npm audit"), fenced("npm audit"))).toEqual([]);
    expect(sectionErrors(fenced("npm audit"), fenced("npm audit fix --force")).length).toBeGreaterThan(0);
  });
});
