// Writes every build output. Exits 1 on any content error so a broken file never ships.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, draftFiles, loadContent, staleFiles } from "./index.js";

const pkg = join(dirname(fileURLToPath(import.meta.url)), "..");
const root = join(pkg, "../..");

const { items, errors } = loadContent(join(root, "content"));
if (errors.length > 0) {
  console.error(`Content has ${errors.length} error(s):\n${errors.map((e) => `  ${e}`).join("\n")}`);
  process.exit(1);
}
for (const f of staleFiles(items, new Date().toISOString().slice(0, 10))) {
  console.warn(`warning: ${f} was last reviewed over a year ago`);
}

const engineDist = dirname(fileURLToPath(import.meta.resolve("@vibe-to-prod/engine")));
const scripts = Object.fromEntries(
  ["vibe-scan.js", "scan.js", "read-repo.js"].map((n) => [
    n,
    readFileSync(join(engineDist, n), "utf8").replace(/\n\/\/# sourceMappingURL=.*\n?$/, "\n"),
  ]),
);

const out = compile(items, scripts);
const write = (path: string, text: string) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};
write(join(pkg, "dist/data/content.json"), `${JSON.stringify(out.web, null, 2)}\n`);
write(join(pkg, "dist/data/mcp-index.json"), `${JSON.stringify(out.mcp)}\n`);

const skillsDir = join(root, "plugin/skills");
rmSync(skillsDir, { recursive: true, force: true });
for (const [path, text] of Object.entries(out.skills)) write(join(skillsDir, path), text);

console.log(`Built ${items.length} content files and ${Object.keys(out.skills).length} skill files.`);
console.log(`${draftFiles(items).length} files still draft (review: draft). Only a person marks a file reviewed.`);
