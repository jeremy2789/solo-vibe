import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { type Loaded, loadContent } from "./index.js";
import { fileGrades, grade, linkErrors, maxGrade, proseUnits, readingErrors, sentences, syllables } from "./lint.js";

const contentDir = fileURLToPath(new URL("../../../content", import.meta.url));
const pagesDir = fileURLToPath(new URL("../../../apps/web/src/pages", import.meta.url));
const pages = readdirSync(pagesDir, { recursive: true, encoding: "utf8" }).filter((p) => p.endsWith(".astro"));
const { items } = loadContent(contentDir);

const base = items.find((i) => i.type === "concept");
if (!base) throw new Error("no concept in content/");
/** A real concept with its body replaced by one section. */
const card = (markdown: string, summary = "A short plain line."): Loaded =>
  ({ ...base, file: "concepts/fixture.md", data: { ...base.data, summary }, sections: [{ heading: "In plain words", markdown }] }) as Loaded;

describe("content/ (the reading-level and link step of pnpm check)", () => {
  it("has no reading-level or link errors", () => {
    expect([...linkErrors(items, pages), ...readingErrors(items)]).toEqual([]);
  });

  it(`grades every Markdown file at or under ${maxGrade}`, () => {
    const grades = fileGrades(items);
    expect(grades.length).toBeGreaterThan(80);
    expect(Math.max(...grades.map((g) => g.grade))).toBeLessThanOrEqual(maxGrade);
  });
});

describe("reading level", () => {
  it("counts syllables close enough", () => {
    expect(["the", "people", "database", "environment", "authorization", "minutes", "42"].map(syllables)).toEqual([1, 2, 3, 4, 5, 2, 1]);
  });

  it("drops code, URLs and link targets, and splits list items and table cells", () => {
    const units = proseUnits(
      "Run `git status` now. See [the guide](https://example.com/a-very-long-path) or https://x.dev.\n\n```\nconst authorization = 1;\n```\n\n- One item\n- Two\n\n| A | B |\n| --- | --- |\n| cell one | cell two |",
    );
    expect(units).toEqual(["Run code now. See the guide or link", "One item", "Two", " A ", " B ", " cell one ", " cell two "].map((u) => u.trim()));
  });

  it("splits sentences on . ! ? but not on e.g.", () => {
    expect(sentences(["Keep it short, e.g. ten words. Done! Why?"]).map((s) => s.length)).toEqual([6, 1, 1]);
  });

  it("grades plain words low and long Latin words high", () => {
    expect(grade(sentences(["The cat sat on the mat."]))).toBeLessThan(1);
    expect(grade(sentences(["Organizational authorization necessitates comprehensive infrastructural documentation."]))).toBeGreaterThan(16);
  });

  it("passes a plain card", () => {
    expect(readingErrors([card("Keep your keys out of the code. Put them in a safe place.")])).toEqual([]);
  });

  it("fails a hard card with file, grade and its hardest sentences", () => {
    const hard = "Organizational authorization necessitates comprehensive infrastructural documentation. Use it.";
    const [e] = readingErrors([card(hard)]);
    expect(e).toMatch(/^content\/concepts\/fixture\.md: reading grade \d+\.\d is over 9\. Hardest sentences:/);
    expect(e).toContain('"Organizational authorization necessitates comprehensive infrastructural documentation."');
  });

  it("allows 25 words in a sentence, not 26, in the body or the frontmatter", () => {
    const words = (n: number) => `${Array.from({ length: n }, () => "go").join(" ")}.`;
    expect(readingErrors([card(words(25))])).toEqual([]);
    expect(readingErrors([card(words(26))])).toEqual([expect.stringMatching(/fixture\.md: sentence has 26 words \(max 25\): "go go/)]);
    expect(readingErrors([card("Fine.", words(26))])).toHaveLength(1);
  });
});

describe("linkErrors", () => {
  const errs = (md: string) => linkErrors([...items, card(md)], pages).map((e) => e.replace(/^content\/concepts\/fixture\.md: /, ""));

  it("accepts real pages, relative links, anchors, https and mailto", () => {
    const ok = [
      "[a](/concepts/secrets)",
      "[b](../checks/secrets-in-repo)",
      "[c](./backups)",
      "[d](/glossary)",
      "[e](/archetypes/)",
      "[f](/)",
      "[g](/start/build)",
      "[h](#why)",
      "[i](https://example.com/x)",
      "<https://example.com>",
      "[j](mailto:hi@example.com)",
      "See `concept/secrets` and `vendor/stripe`.",
      "Buy a domain/hosting plan. Pick a level/stage. Read concept/nope as prose.",
      "`[k](/nope)` and `run concept/nope` are code.",
      "```\n[l](/nope)\n```",
    ];
    expect(errs(ok.join("\n\n"))).toEqual([]);
  });

  it.each([
    ["[a](/concepts/nope)", 'link "/concepts/nope" points to /concepts/nope, which is not a page on the site'],
    ["[a](./nope)", 'link "./nope" points to /concepts/nope'],
    ["[a](/decisions/choose-stack-tier)", "not a page on the site"],
    ["[a](http://example.com)", 'link "http://example.com" must be an https:// URL'],
    ["[a](javascript:alert(1))", "must be an https:// URL"],
    ["<ftp://example.com>", "must be an https:// URL"],
    ["[a](checks/secrets-in-repo)", 'must start with "/", "./", "../" or "https://"'],
    ["Read `concept/nope` first.", 'mentions "concept/nope", which does not exist'],
  ])("rejects %s", (md, msg) => {
    const e = errs(md);
    expect(e).toHaveLength(1);
    expect(e[0]).toContain(msg);
  });
});
