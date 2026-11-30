import { chmodSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parseYamlFile, VendorFile } from "@vibe-to-prod/schema";
import { readRepo } from "./read-repo.js";
import { gitignoreRules, isIgnored, type ScanData, scanData, scanRepo as scanWith, usesPackage } from "./scan.js";

// Fake tokens are built at runtime so this file never holds a real-looking secret.
const fake = {
  github: `ghp_${"a1".repeat(18)}`,
  stripe: `sk_live_${"Z9".repeat(12)}`,
  anthropic: `sk-ant-${"x7".repeat(12)}`,
  pem: `-----BEGIN RSA ${"PRIVATE"} KEY-----`,
};

const vendorData = scanData(parseYamlFile(VendorFile, readFileSync(fileURLToPath(new URL("../../../content/vendors.yaml", import.meta.url)), "utf8")).vendors);
const data: ScanData = { packages: { "check/no-error-tracking": ["@sentry/", "sentry-sdk", "pino"] } };
const scanRepo = (snapshot: Parameters<typeof scanWith>[0]) => scanWith(snapshot, data);
const only = (check: string, files: Record<string, string>) =>
  scanRepo(repo({ ".gitignore": "", ...files })).filter((f) => f.check === check).map((f) => f.file);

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

describe("scanData", () => {
  it("merges package names per check across vendors", () => {
    expect(scanData([{ packages: { "check/a": ["x"] } }, {}, { packages: { "check/a": ["y"], "check/b": ["z"] } }])).toEqual({
      packages: { "check/a": ["x", "y"], "check/b": ["z"] },
    });
  });
});

describe("usesPackage", () => {
  it.each([
    ['{ "dependencies": { "@sentry/nextjs": "^8.0.0" } }', "@sentry/", true],
    ["sentry-sdk[fastapi]==2.1.0\n", "sentry-sdk", true],
    ['dependencies = ["sentry-sdk>=2"]', "sentry-sdk", true],
    ['"pino": "^9.0.0"', "pino", true],
    ["pino = '^1'", "pino", true],
    ['"pinot": "1.0.0"', "pino", false],
    ['"pino-pretty": "1.0.0"', "pino", false],
    ['"@sentry-internal/x": "1"', "@sentry/", false],
    ['"description": "keeps a sentry-sdk-like log"', "sentry-sdk", false],
  ])("%s has %s -> %s", (text, name, want) => {
    expect(usesPackage(text, name)).toBe(want);
  });
});

describe("check/no-error-tracking", () => {
  const c = "check/no-error-tracking";
  it("flags dependency files with no tracker or logger", () => {
    expect(only(c, { "package.json": '{ "dependencies": { "express": "^5" } }', "api/requirements.txt": "flask\n", "server.js": "" })).toEqual(["package.json"]);
  });
  it.each(["app.py", "api/users.ts", "src/routes/+server.ts", "src/hooks.server.ts", "index.js", "app/controllers/home_controller.rb"])("counts %s as server code", (file) => {
    expect(only(c, { "package.json": "{}", [file]: "" })).toEqual(["package.json"]);
  });
  it("stays quiet on a static site with no server code", () => {
    expect(only(c, { "package.json": '{ "devDependencies": { "vite": "^6" } }', "index.html": "", "src/main.js": "", "public/server.js": "", "tests/api.test.js": "" })).toEqual([]);
    expect(only(c, { "package.json": "{}", "main.js": "", "src/routes/home.jsx": "", "src/routes/+page.svelte": "" })).toEqual([]);
  });
  it("passes when any dependency file has one, and skips folders with no dependency file", () => {
    expect(only(c, { "package.json": "{}", "api/requirements.txt": "sentry-sdk==2\n", "server.js": "" })).toEqual([]);
    expect(only(c, { "index.html": "<h1>hi</h1>" })).toEqual([]);
  });
  it("stays quiet when the build gave it no package names", () => {
    expect(scanWith(repo({ ".gitignore": "", "package.json": "{}" }), { packages: {} })).toEqual([]);
  });
});

describe("check/no-auth-payment-tests", () => {
  const c = "check/no-auth-payment-tests";
  it("flags login and payment code with no tests, once per area", () => {
    expect(
      only(c, { "src/auth/login.ts": "", "src/auth/session.ts": "", "src/useAuth.ts": "", "app/checkout/route.ts": "", "src/a.test.ts": "it('adds')" }),
    ).toEqual(["src/auth/login.ts", "app/checkout/route.ts"]);
  });
  it.each([
    ["src/auth/login.ts", "tests/login.spec.ts", ""],
    ["src/SignUpForm.tsx", "src/__tests__/users.ts", "render(<SignUpForm />)"],
    ["billing/invoices.py", "tests/test_invoices.py", ""],
    ["handlers/pay.go", "handlers/pay_test.go", ""],
  ])("%s is covered by %s", (codeFile, test, text) => {
    expect(only(c, { [codeFile]: "", [test]: text })).toEqual([]);
  });
  it("ignores look-alike names", () => {
    expect(only(c, { "src/author.ts": "", "src/display.ts": "", "src/payload.ts": "", "src/types/auth.d.ts": "", "docs/login.md": "" })).toEqual([]);
  });
  it("ignores files served as is or minified", () => {
    expect(only(c, { "public/js/checkout.js": "", "static/auth/login.js": "", "src/pay.min.js": "" })).toEqual([]);
  });
});

describe("check/no-privacy-policy", () => {
  const c = "check/no-privacy-policy";
  it.each([
    ["join.html", '<input type="email" name="email">'],
    ["src/Signup.tsx", "<input type={'password'} />"],
    ["forms.py", "email = forms.EmailField()"],
    ["src/auth/login.ts", "export {}"],
  ])("flags personal data in %s with no policy", (file, text) => {
    expect(only(c, { [file]: text })).toEqual([file]);
  });
  it("passes when a page or doc mentions privacy", () => {
    expect(only(c, { "join.html": '<input type="email">', "privacy.md": "# Policy" })).toEqual([]);
    expect(only(c, { "join.html": '<input type="email"> <a href="/privacy">Privacy</a>' })).toEqual([]);
  });
  it("ignores look-alikes: mailto links, text about email, fields in tests and READMEs", () => {
    expect(
      only(c, {
        "contact.html": '<a href="mailto:hi@example.test">Email us</a><input type="text" name="search">',
        "tests/form.test.js": '<input type="email">',
        "README.md": '<input type="email">',
      }),
    ).toEqual([]);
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
    ["node_modules/x.js", "**/node_modules", true],
    ["a/c.js", "a/**/c.js", true],
    ["a/x/y/c.js", "a/**/c.js", true],
    ["b/c.js", "a/**/c.js", false],
    ["src/a.min.js", "src/*.min.?s", true],
    // Past the rule cap the tail is dropped; a dropped ! rule turns the whole file off, never hiding a file.
    [".env", `${"x\n".repeat(1000)}.env`, false],
    [".env", `.env\n${"x\n".repeat(1000)}`, true],
    [".env", `.env\n${"x\n".repeat(1000)}!y`, false],
    [".env", `.env\n${"*".repeat(201)}`, true],
  ])("%s with %j -> %s", (path, gitignore, want) => {
    expect(isIgnored(path, gitignoreRules(gitignore))).toBe(want);
  });
});

// Each pattern was once quadratic or exponential on this input (seconds to minutes); the repo is untrusted,
// so it must stay fast. The bound is loose so shared CI runners don't flake; a regression blows far past it.
describe("hostile input", () => {
  const mb = 1_000_000;
  it.each([
    ["spaces after type=", { "a.html": `<input type=${" ".repeat(mb)}` }],
    ["a long a.a.a line", { "a.js": "a.".repeat(mb / 2) }],
    ["many stars in .gitignore", { ".gitignore": "*a*a*a*a*a*a*a*a*a*b\nx/*a*a*a*a*a*b/**/q\n", [`x/${"a".repeat(200)}/y.js`]: "" }],
  ])("scans %s in under 2 s", (_, files) => {
    const start = performance.now();
    scanRepo(repo({ ".gitignore": "", ...files }));
    expect(performance.now() - start).toBeLessThan(2_000);
  });
  it("bounds .gitignore matching, and scans the rest when the budget runs out", () => {
    // Without the rule cap and step budget these 1,000 slow rules took minutes on 20,000 files.
    const files: Record<string, string> = { ".gitignore": `.env\n${`*${"a".repeat(198)}b\n`.repeat(20_000)}` };
    for (let i = 0; i < 2000; i++) files[`${"a".repeat(250)}${i}`] = "";
    const start = performance.now();
    const found = scanRepo(repo({ ...files, ".env": "" }));
    // Loose bound so slow CI runners don't flake; unbounded it takes minutes.
    expect(performance.now() - start).toBeLessThan(15_000);
    expect(found.map((f) => f.file)).toContain(".env");
  }, 30_000); // ~2 s locally, ~5.5 s on a shared CI runner; vitest's 5 s default is too tight.
  it("still matches the personal-data field shapes", () => {
    for (const field of ["type={'password'}", 'type = { "email"', 'type="tel"']) expect(only("check/no-privacy-policy", { "a.html": `<input ${field}>` })).toEqual(["a.html"]);
  });
});

describe("eval samples", () => {
  const scanRepo = (snapshot: Parameters<typeof scanWith>[0]) => scanWith(snapshot, vendorData);
  const sample = (name: string) => fileURLToPath(new URL(`../../../evals/samples/${name}`, import.meta.url));

  it("catches every seeded mistake in leaky-app", () => {
    const f = scanRepo(readRepo(sample("leaky-app")));
    expect(f.map((x) => `${x.check} ${x.file}:${x.line ?? ""}`).sort()).toEqual([
      "check/no-error-tracking package.json:",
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
