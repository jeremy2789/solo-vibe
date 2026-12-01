// Writes every build output. Exits 1 on any content error so a broken file never ships.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, draftFiles, loadContent, staleFiles } from "./index.js";
import { linkErrors, readingErrors, viReadingErrors } from "./lint.js";
import { loadTranslations, viContent } from "./translate.js";

const pkg = join(dirname(fileURLToPath(import.meta.url)), "..");
const root = join(pkg, "../..");

const { items, errors: schemaErrors } = loadContent(join(root, "content"));
const vi = loadTranslations(join(root, "content"), items);
// Links in content must match a web page; the page files are the list of routes.
const pages = readdirSync(join(root, "apps/web/src/pages"), { recursive: true, encoding: "utf8" }).filter((p) => p.endsWith(".astro")).map((p) => p.replaceAll("\\", "/"));
const errors = [
  ...schemaErrors,
  ...linkErrors(items, pages),
  ...readingErrors(items),
  // Vietnamese links use the English targets (the build adds /vi/), so they resolve against the English pages.
  ...vi.errors,
  ...linkErrors(items, pages, vi.items),
  ...viReadingErrors(vi.items),
];
if (errors.length > 0) {
  console.error(`Content has ${errors.length} error(s):\n${errors.map((e) => `  ${e}`).join("\n")}`);
  process.exit(1);
}
for (const f of staleFiles(items, new Date().toISOString().slice(0, 10))) {
  console.warn(`warning: ${f} was last reviewed over a year ago`);
}

const engineDist = dirname(fileURLToPath(import.meta.resolve("@vibe-to-prod/engine")));
// Each skill folder gets its own copy, so a skill installed alone still runs.
const scriptsBySkill = {
  review: ["vibe-scan.js", "scan.js", "read-repo.js"],
  start: ["vibe-pick.js", "picker-core.js", "script-input.js"],
  "find-tasks": ["vibe-task-fit.js", "task-fit-core.js", "script-input.js"],
  // ship-check reuses the review scanner (its own copy, built from the same engine files).
  "ship-check": ["vibe-ship.js", "ship-check-core.js", "script-input.js", "vibe-scan.js", "scan.js", "read-repo.js"],
  // maintain runs the same ship-check rule on the monthly list: vibe-maintain.js is vibe-ship.js renamed.
  maintain: ["vibe-maintain.js", "ship-check-core.js", "script-input.js", "vibe-scan.js", "scan.js", "read-repo.js"],
};
const sourceOf: Record<string, string> = { "vibe-maintain.js": "vibe-ship.js" };
const scripts = Object.fromEntries(
  Object.entries(scriptsBySkill).flatMap(([skill, names]) =>
    names.map((n) => [`${skill}/scripts/${n}`, readFileSync(join(engineDist, sourceOf[n] ?? n), "utf8").replace(/\n\/\/# sourceMappingURL=.*\n?$/, "\n")]),
  ),
);

const out = compile(items, scripts, readFileSync(join(root, "templates/AGENTS.md"), "utf8"));
const write = (path: string, text: string) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};
write(join(pkg, "dist/data/content.json"), `${JSON.stringify(out.web, null, 2)}\n`);
write(join(pkg, "dist/data/content.vi.json"), `${JSON.stringify(viContent(items, vi.items), null, 2)}\n`);
write(join(pkg, "dist/data/mcp-index.json"), `${JSON.stringify(out.mcp)}\n`);

const skillsDir = join(root, "plugin/skills");
rmSync(skillsDir, { recursive: true, force: true });
for (const [path, text] of Object.entries(out.skills)) write(join(skillsDir, path), text);

console.log(`Built ${items.length} content files and ${Object.keys(out.skills).length} skill files.`);
console.log(`${vi.items.length} Vietnamese translations; ${draftFiles(vi.items).length} still draft.`);
console.log(`${draftFiles(items).length} files still draft (review: draft). Only a person marks a file reviewed.`);
