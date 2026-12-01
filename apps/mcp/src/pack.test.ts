import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { afterAll, describe, expect, it } from "vitest";

// Proves the published package works with no workspace around it, offline: pack dist/ (needs
// `pnpm build` first; turbo runs it), unpack it in an empty temp folder, link in only the
// dependencies its package.json declares, and start its bin over stdio.
// shortcut: deps come from this workspace's install, not the registry; a real `npm install` of the
// tarball is the publish step's job.
describe("packed MCP package", () => {
  const dir = mkdtempSync(join(tmpdir(), "vibe-mcp-pack-"));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("runs from its tarball with only its declared dependencies", async () => {
    execFileSync("pnpm", ["pack", "--pack-destination", dir], { cwd: new URL("..", import.meta.url) });
    const tarball = readdirSync(dir).find((f) => f.endsWith(".tgz"));
    expect(tarball).toBeDefined();
    execFileSync("tar", ["-xzf", `${tarball}`], { cwd: dir });
    const pkgDir = join(dir, "package");
    expect(readdirSync(pkgDir)).toContain("README.md");
    expect(readdirSync(join(pkgDir, "dist"))).toContain("LICENSE");
    expect(readdirSync(join(pkgDir, "dist"))).toContain("LICENSE-CONTENT"); // the bundled content is CC BY 4.0

    const manifest = readFileSync(join(pkgDir, "package.json"), "utf8");
    expect(manifest).not.toMatch(/workspace:|"private"/);
    const { version, bin, dependencies } = JSON.parse(manifest) as {
      version: string;
      bin: Record<string, string>;
      dependencies: Record<string, string>;
    };
    expect(Object.keys(dependencies).sort()).toEqual(["@modelcontextprotocol/sdk", "yaml", "zod"]);

    for (const name of Object.keys(dependencies)) {
      const target = join(pkgDir, "node_modules", name);
      mkdirSync(dirname(target), { recursive: true });
      symlinkSync(realpathSync(new URL(`../node_modules/${name}`, import.meta.url)), target, "dir");
    }

    const client = new Client({ name: "pack-test", version: "0.0.0" });
    await client.connect(new StdioClientTransport({ command: join(pkgDir, `${bin["vibe-to-prod-mcp"]}`), cwd: dir }));
    try {
      expect(client.getServerVersion()?.version).toBe(version);
      const r = await client.callTool({ name: "list_checks", arguments: {} });
      expect(r.isError).toBeFalsy();
      expect(JSON.stringify(r.content)).toContain("secrets-in-repo");
    } finally {
      await client.close();
    }
  }, 60_000);
});
