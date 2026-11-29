import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { readRepo } from "./read-repo.js";
import { scanRepo } from "./scan.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const sample = (name: string) => join(root, "evals/samples", name);

// A "case" is a folder plus the exact seeded findings ("check file") it must produce.
// Controls have an empty list: any finding there is a false alarm.
const tmpCase = (files: Record<string, string>) => {
  const dir = mkdtempSync(join(tmpdir(), "vtp-eval-"));
  for (const [p, text] of Object.entries(files)) {
    mkdirSync(join(dir, p, ".."), { recursive: true });
    writeFileSync(join(dir, p), text);
  }
  mkdirSync(join(dir, ".git")); // so only the seeded problem is reported
  return dir;
};
const cases: [string, string, string[]][] = [
  ["leaky-app", sample("leaky-app"), ["check/no-gitignore .gitignore", "check/secrets-in-repo config.js", "check/secrets-in-repo db.js", "check/secrets-in-repo settings.py"]],
  ["leaky-nested", sample("leaky-nested"), ["check/secrets-in-repo src/server/auth.js", "check/secrets-in-repo config/settings.json", "check/secrets-in-repo src/billing.js"]],
  // Fake value; a committed .env that .gitignore does not cover.
  ["leaky-env (runtime)", tmpCase({ ".gitignore": "node_modules/\n", ".env": "TOKEN=fake-test-value\n" }), ["check/secrets-in-repo .env"]],
  ["clean-app", sample("clean-app"), []],
  ["clean-lookalikes", sample("clean-lookalikes"), []],
  // A real-looking .env that IS ignored must stay quiet.
  ["clean-ignored-env (runtime)", tmpCase({ ".gitignore": ".env\n", ".env": "TOKEN=fake-test-value\n" }), []],
];

const keyOf = (f: { check: string; file?: string }) => `${f.check} ${f.file}`;

describe("eval: detection and false alarms", () => {
  let seeded = 0;
  let caught = 0;
  let falseAlarms = 0;
  let controlFiles = 0;
  for (const [name, dir, expected] of cases) {
    const found = scanRepo(readRepo(dir)).map(keyOf);
    seeded += expected.length;
    caught += expected.filter((e) => found.includes(e)).length;
    falseAlarms += found.filter((f) => !expected.includes(f)).length;
    if (expected.length === 0) controlFiles += 1;
    it(`${name}: finds exactly the seeded mistakes`, () => {
      expect(found.sort()).toEqual([...expected].sort());
    });
  }

  it("reports 100% detection and 0 false alarms", () => {
    const report = { seeded, caught, detection: caught / seeded, falseAlarms, controls: controlFiles };
    console.log(`eval report ${JSON.stringify(report)}`);
    expect(report.detection).toBe(1);
    expect(report.falseAlarms).toBe(0);
  });
});
