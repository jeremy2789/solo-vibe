// Runs the generated plugin script. turbo.json makes this package's test wait for its own build,
// which rewrites plugin/skills/, so the script under test is never half-written.
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const sample = (name: string) => join(root, "evals/samples", name);
const script = join(root, "plugin/skills/review/scripts/vibe-scan.js");
const run = (dir: string) =>
  JSON.parse(execFileSync("node", [script, dir], { encoding: "utf8" })) as {
    findings: { check: string; file?: string }[];
    skipped: number;
  };

describe("generated plugin script: node vibe-scan.js", () => {
  it("flags leaky-app and prints no secret value", () => {
    const out = run(sample("leaky-app"));
    expect(out.findings.map((f) => `${f.check} ${f.file}`).sort()).toEqual([
      "check/no-error-tracking package.json",
      "check/no-gitignore .gitignore",
      "check/secrets-in-repo config.js",
      "check/secrets-in-repo db.js",
      "check/secrets-in-repo settings.py",
    ]);
    expect(out.skipped).toBe(0);
    for (const v of ["AKIAIOSFODNN7EXAMPLE", "Tr0ub4dor", "fake-test-pw-0000"]) expect(JSON.stringify(out)).not.toContain(v);
  });

  it("reports nothing on clean-app", () => {
    expect(run(sample("clean-app")).findings).toEqual([]);
  });
});
