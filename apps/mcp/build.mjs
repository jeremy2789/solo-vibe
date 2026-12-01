// Bundles the internal engine and schema packages into dist/index.js so the published package has
// no workspace dependencies. Runtime dependencies (package.json "dependencies") stay external, so
// zod is one shared copy and npm installs the MCP SDK, zod and yaml as usual.
import { cpSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { build } from "esbuild";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
rmSync("dist", { recursive: true, force: true });
await build({
  entryPoints: ["src/index.ts"],
  outfile: "dist/index.js",
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  external: Object.keys(pkg.dependencies),
});
cpSync(createRequire(import.meta.url).resolve("@vibe-to-prod/build/mcp-index.json"), "dist/mcp-index.json");
cpSync(new URL("../../LICENSE", import.meta.url), new URL("dist/LICENSE", import.meta.url));
// mcp-index.json is built from content/, which is CC BY 4.0.
cpSync(new URL("../../LICENSE-CONTENT", import.meta.url), new URL("dist/LICENSE-CONTENT", import.meta.url));
