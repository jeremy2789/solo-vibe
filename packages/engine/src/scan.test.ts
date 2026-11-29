import { chmodSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { readRepo } from "./read-repo.js";
import { isIgnored, scanRepo } from "./scan.js";

// Fake tokens are built at runtime so this file never holds a real-looking secret.
const fake = {
  github: `ghp_${"a1".repeat(18)}`,
  stripe: `sk_live_${"Z9".repeat(12)}`,
  anthropic: `sk-ant-${"x7".repeat(12)}`,
  pem: `-----BEGIN RSA ${"PRIVATE"} KEY-----`,
};

const repo = (files: Record<string, string>, hasGitDir = true) => ({
  hasGitDir,
  files: Object.entries(files).map(([path, text]) => ({ path, text })),
});

describe("scanRepo", () => {
  it("finds no problems in a tidy repo", () => {
    expect(scanRepo(repo({ ".gitignore": ".env\n", ".env": `KEY=${fake.stripe}`, "a.js": "const k = process.env.KEY;" }))).toEqual([]);
  });

  it("flags missing version control and a missing .gitignore", () => {
    const f = scanRepo(repo({ "a.js": "" }, false));
    expect(f.map((x) => x.check)).toEqual(["check/no-gitignore", "check/no-gitignore"]);
  });

  it("flags a .env file that is not ignored, but not .env.example", () => {
    const f = scanRepo(repo({ ".gitignore": "node_modules/\n", ".env": "A=1", ".env.example": "A=" }));
    expect(f).toEqual([expect.objectContaining({ check: "check/secrets-in-repo", file: ".env" })]);
  });

  it("finds known key shapes with file and line, and never repeats the value", () => {
    const f = scanRepo(
      repo({
        ".gitignore": "",
        "src/a.ts": `const a = 1;\nconst gh = "${fake.github}";\nconst s = '${fake.stripe}';`,
        "src/b.ts": `${fake.anthropic}\n${fake.pem}`,
      }),
    );
    expect(f.map((x) => `${x.file}:${x.line}`)).toEqual(["src/a.ts:2", "src/a.ts:3", "src/b.ts:1", "src/b.ts:2"]);
    expect(f[2]?.message).toContain("Anthropic");
    for (const x of f) for (const v of Object.values(fake)) expect(x.message).not.toContain(v);
  });

  it("skips placeholders in the broad patterns", () => {
    const f = scanRepo(
      repo({
        ".gitignore": "",
        "a.js": [
          `password: "your-password-here-123"`,
          `const url = "postgres://user:\${DB_PASS}@localhost/app";`,
          `const apiKey = process.env.API_KEY;`,
        ].join("\n"),
        "b.js": `const apiKey = "${"q8Zr2LmP"}${"0wX4vN7k"}";`,
      }),
    );
    expect(f.map((x) => x.file)).toEqual(["b.js"]);
  });

  // Values are fake and built at runtime.
  const v = `hunter2${"hunter2"}xyz`;
  it.each([
    [`DB_PASSWORD = "${v}"`, true],
    [`const dbPassword = "${v}";`, true],
    [`STRIPE_SECRET_KEY="${v}"`, true],
    [`  openaiApiKey: "${v}",`, true],
    [`password = "mysecret${"password1"}"`, true],
    [`const passwordResetUrl = "https://example.test/reset";`, false],
    [`apiKey: "your-api-key-here"`, false],
    [`secret: "<paste-your-secret>"`, false],
    [`password: "xxxxxxxxxxxxxxxx"`, false],
    [`const url = "postgres://user:changeme@localhost/app";`, false],
    [`const url = "postgres://user:password@localhost/app";`, false],
  ])("%s -> flagged %s", (line, flagged) => {
    expect(scanRepo(repo({ ".gitignore": "", "a.js": line })).length > 0).toBe(flagged);
  });
});

describe("readRepo", () => {
  const asRoot = process.getuid?.() === 0;
  it.skipIf(process.platform === "win32" || asRoot)("skips and counts a folder it cannot read", () => {
    const dir = mkdtempSync(join(tmpdir(), "vtp-perm-"));
    mkdirSync(join(dir, "pgdata"));
    writeFileSync(join(dir, "pgdata/x"), "x");
    writeFileSync(join(dir, "a.js"), "ok");
    chmodSync(join(dir, "pgdata"), 0o000);
    try {
      const snap = readRepo(dir);
      expect(snap.files.map((f) => f.path)).toEqual(["a.js"]);
      expect(snap.skipped).toBe(1);
    } finally {
      chmodSync(join(dir, "pgdata"), 0o755);
    }
  });
});

describe("isIgnored", () => {
  it.each([
    [".env", ".env", true],
    ["app/.env.local", ".env*", true],
    ["app/.env", "/.env", false],
    ["secrets/key.pem", "secrets/", true],
    ["deep/a/b.log", "**/*.log", true],
    [".env.example", ".env.*\n!.env.example", false],
    ["notes.txt", "# .env\n", false],
  ])("%s with %j -> %s", (path, gitignore, want) => {
    expect(isIgnored(path, gitignore)).toBe(want);
  });
});

describe("eval samples", () => {
  const sample = (name: string) => fileURLToPath(new URL(`../../../evals/samples/${name}`, import.meta.url));

  it("catches every seeded mistake in leaky-app", () => {
    const f = scanRepo(readRepo(sample("leaky-app")));
    expect(f.map((x) => `${x.check} ${x.file}:${x.line ?? ""}`).sort()).toEqual([
      "check/no-gitignore .gitignore:",
      "check/secrets-in-repo config.js:2",
      "check/secrets-in-repo db.js:2",
      "check/secrets-in-repo settings.py:2",
    ]);
  });

  it("raises no false alarm on clean-app", () => {
    expect(scanRepo(readRepo(sample("clean-app")))).toEqual([]);
  });
});
