import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseYamlFile, VendorFile } from "@vibe-to-prod/schema";
import { describe, expect, it } from "vitest";
import { readRepo } from "./read-repo.js";
import { scanData, scanRepo } from "./scan.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const sample = (name: string) => join(root, "evals/samples", name);
// The same package names the build ships in scan-data.json.
const data = scanData(parseYamlFile(VendorFile, readFileSync(join(root, "content/vendors.yaml"), "utf8")).vendors);

// A "case" is a folder plus the exact seeded findings ("check file") it must produce.
// Controls have an empty list: any finding there is a false alarm.
const tmpCase = (files: Record<string, string>, git = true) => {
  const dir = mkdtempSync(join(tmpdir(), "vtp-eval-"));
  for (const [p, text] of Object.entries(files)) {
    mkdirSync(join(dir, p, ".."), { recursive: true });
    writeFileSync(join(dir, p), text);
  }
  if (git) mkdirSync(join(dir, ".git")); // so only the seeded problem is reported
  return dir;
};
const cases: [string, string, string[]][] = [
  [
    "leaky-app",
    sample("leaky-app"),
    ["check/no-error-tracking package.json", "check/no-gitignore .gitignore", "check/secrets-in-repo config.js", "check/secrets-in-repo db.js", "check/secrets-in-repo settings.py"],
  ],
  // Its auth.js and billing.js also count as untested login and payment code with no privacy page.
  [
    "leaky-nested",
    sample("leaky-nested"),
    [
      "check/secrets-in-repo src/server/auth.js",
      "check/secrets-in-repo config/settings.json",
      "check/secrets-in-repo src/billing.js",
      "check/no-error-tracking package.json",
      "check/no-auth-payment-tests src/server/auth.js",
      "check/no-auth-payment-tests src/billing.js",
      "check/no-privacy-policy src/server/auth.js",
    ],
  ],
  ["no-error-tracking-app", sample("no-error-tracking-app"), ["check/no-error-tracking package.json"]],
  ["untested-auth-app", sample("untested-auth-app"), ["check/no-auth-payment-tests src/auth/login.js", "check/no-auth-payment-tests src/billing/checkout.js"]],
  ["no-privacy-app", sample("no-privacy-app"), ["check/no-privacy-policy public/join.html"]],
  // A nested .git cannot be committed, so the no-version-control case is built in a temp folder.
  ["no-git (runtime)", tmpCase({ ".gitignore": "node_modules/\n" }, false), ["check/no-gitignore undefined"]],
  // Fake value; a committed .env that .gitignore does not cover.
  ["leaky-env (runtime)", tmpCase({ ".gitignore": "node_modules/\n", ".env": "TOKEN=fake-test-value\n" }), ["check/secrets-in-repo .env"]],
  ["clean-app", sample("clean-app"), []],
  ["clean-lookalikes", sample("clean-lookalikes"), []],
  ["clean-tested-app", sample("clean-tested-app"), []],
  // Realistic apps with no tracker package where the check cannot know: a static site has no server,
  // and the two frameworks keep their own error log (listed in content/vendors.yaml).
  ["clean-static-site", sample("clean-static-site"), []],
  // A Vite SPA with a root main.js and pages in src/routes/ (React and static SvelteKit): no server.
  ["clean-vite-spa", sample("clean-vite-spa"), []],
  ["clean-rails-app", sample("clean-rails-app"), []],
  ["clean-django-app", sample("clean-django-app"), []],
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
    const found = scanRepo(readRepo(dir), data).map(keyOf);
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
