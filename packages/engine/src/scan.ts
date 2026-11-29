// Pure check runner: same snapshot in, same findings out. No I/O here (see read-repo.ts).
// Everything in the snapshot comes from the user's repo and is untrusted data: it is only
// matched against patterns, never executed or evaluated.

export const scriptedChecks = [
  "check/secrets-in-repo",
  "check/no-gitignore",
  "check/no-error-tracking",
  "check/no-auth-payment-tests",
  "check/no-privacy-policy",
] as const;
export type ScriptedCheck = (typeof scriptedChecks)[number];

/** Package names per check id, from the `packages` lists in content/vendors.yaml. */
export interface ScanData {
  packages: Record<string, string[]>;
}

/** Collects every vendor's package names per check. The build writes the result next to the scanner. */
export function scanData(vendors: { packages?: Record<string, string[]> | undefined }[]): ScanData {
  const packages: Record<string, string[]> = {};
  for (const v of vendors) for (const [check, names] of Object.entries(v.packages ?? {})) packages[check] = [...(packages[check] ?? []), ...names];
  return { packages };
}

export interface RepoFile {
  /** Path relative to the scanned folder, with "/" separators. */
  path: string;
  text: string;
}

export interface RepoSnapshot {
  files: RepoFile[];
  /** True when the folder, or a folder above it, has a .git entry. */
  hasGitDir: boolean;
}

export interface Finding {
  check: ScriptedCheck;
  message: string;
  file?: string;
  line?: number;
}

// Order matters: the first match on a line wins, so specific patterns come before broad ones.
const secretPatterns: [string, RegExp][] = [
  ["a private key", /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/],
  ["an AWS access key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["a GitHub token", /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/],
  ["a Stripe secret key", /\b[rs]k_live_[0-9A-Za-z]{20,}/],
  ["an Anthropic API key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["an OpenAI API key", /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}/],
  ["a Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["a Google API key", /\bAIza[0-9A-Za-z_-]{35}/],
  // The scheme is capped at 32 characters: an unbounded one made a long "a.a.a…" line take seconds.
  ["a password inside a connection string", /\b[a-z][a-z0-9+.-]{0,31}:\/\/[^\s:/@'"]+:([^\s@'"/]{3,})@/i],
  [
    "a password or key written into the code",
    // No leading \b, so DB_PASSWORD and dbPassword match; the name must end right before : or =.
    /(?:api[_-]?key|secret(?:[_-]?key)?|access[_-]?token|auth[_-]?token|password|passwd)["']?\s*[:=]\s*["']([^"'\s]{12,})["']/i,
  ],
];

// Values that are clearly examples, not real secrets. Only applied to the two broad patterns.
// Anchored to the whole value: "mysecretpassword1" is a weak real password, not a placeholder.
const placeholder = /^(?:[$%].*|\{\{.*|<.*>|your[-_].*|x{3,}|\*{3,}|change[-_]?me|example|placeholder|dummy|password|secret)$/i;

const envFile = /(?:^|\/)\.env(?:\.[^/]+)?$/;
const envTemplate = /\.(?:example|sample|template|dist)$/;

/**
 * Wildcard match that only ever retries the last star, so it is never exponential (a regex was, on "*a*a*a…").
 * Each loop spends one step of `budget`; when it runs out the match gives up with false.
 */
function wildcard<T>(pattern: ArrayLike<T>, text: ArrayLike<T>, isStar: (p: T) => boolean, same: (p: T, t: T) => boolean, budget: Budget): boolean {
  let i = 0;
  let j = 0;
  let star = -1;
  let mark = 0;
  while (j < text.length) {
    if (--budget.left < 0) return false;
    const p = pattern[i];
    if (p !== undefined && isStar(p)) {
      star = i++;
      mark = j;
    } else if (p !== undefined && same(p, text[j] as T)) {
      i++;
      j++;
    } else if (star >= 0) {
      i = star + 1;
      j = ++mark;
    } else return false;
  }
  while (i < pattern.length && isStar(pattern[i] as T)) i++;
  return i === pattern.length;
}
/** One path segment against one glob segment: * is any run of characters, ? is one. */
const segmentMatch = (glob: string, name: string, budget: Budget) => wildcard(glob, name, (c) => c === "*", (c, d) => c === "?" || c === d, budget);

interface Budget {
  left: number;
}

export interface IgnoreRule {
  negate: boolean;
  anchored: boolean;
  globs: string[];
}

const maxRules = 1000;
const maxRuleLength = 200;

/** Parses .gitignore text once into rules for isIgnored. */
// shortcut: reads only the .gitignore at the scan root and supports *, ** and ?, not [] ranges
// or nested .gitignore files. Folder-only patterns (trailing /) also match files, and git's rule
// that a file in an excluded folder cannot be re-included with ! is not applied. Upgrade to a full
// matcher if evals show false alarms from it.
// shortcut: rules past the first 1,000, or longer than 200 characters, are dropped so a hostile
// .gitignore cannot stall the scan. Dropping a rule only scans more files (a false alarm at worst),
// except a dropped ! rule could re-include one, so then nothing counts as ignored. Matching also has
// a step budget per scan (see scanRepo); once spent, no file counts as ignored for the same reason.
export function gitignoreRules(gitignore: string): IgnoreRule[] {
  const rules: IgnoreRule[] = [];
  for (const raw of gitignore.split(/\r?\n/)) {
    let line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const negate = line.startsWith("!");
    if (rules.length >= maxRules || line.length > maxRuleLength) {
      if (negate) return [];
      continue;
    }
    if (negate) line = line.slice(1);
    line = line.replace(/\/+$/, "");
    rules.push({ negate, anchored: line.includes("/"), globs: line.replace(/^\//, "").split("/") });
  }
  return rules;
}

/** Last-match-wins test of a path against parsed .gitignore rules. False once `budget` is spent. */
export function isIgnored(path: string, rules: IgnoreRule[], budget: Budget = { left: Infinity }): boolean {
  const parts = path.split("/");
  for (let r = rules.length - 1; r >= 0; r--) {
    const { negate, anchored, globs } = rules[r] as IgnoreRule;
    // A pattern matches the path itself or any folder above it. A "**" segment spans any number of folders.
    const hit = anchored
      ? parts.some((_, i) => wildcard(globs, parts.slice(0, i + 1), (g) => g === "**", (g, seg) => segmentMatch(g, seg, budget), budget))
      : parts.some((seg) => segmentMatch(globs[0] as string, seg, budget));
    // A match cut short by the budget may have hidden a later ! rule, so never call the file ignored then.
    if (budget.left < 0) return false;
    if (hit) return !negate;
  }
  return false;
}

// Dependency files by name, in any folder (monorepos keep one per package).
const manifest = /(?:^|\/)(?:package\.json|requirements[^/]*\.txt|pyproject\.toml|Pipfile|Gemfile|go\.mod|Cargo\.toml|composer\.json)$/;

/** True when a dependency file names the package. A name ending in "/" matches any package in that scope. */
export function usesPackage(manifestText: string, name: string): boolean {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // After the name: a quote, space, version sign or extras bracket. Not "-", so "pino" skips "pinot" and "pino-x".
  const end = name.endsWith("/") ? "" : "(?=$|[\\s\"'=<>!~^;:,\\[\\]@)])";
  return new RegExp(`(?:^|[\\s"'(\\[,])${escaped}${end}`, "m").test(manifestText);
}

const codeFile = /\.(?:[cm]?[jt]sx?|py|rb|go|php|vue|svelte|astro)$/;
const pageFile = /\.(?:[cm]?[jt]sx?|py|rb|go|php|vue|svelte|astro|html?|erb|hbs|ejs|jinja2?|twig)$/;
const testFile = /(?:^|\/)(?:__tests__|tests?|spec|e2e|cypress|playwright)\/|[._-](?:test|spec)\.[a-z]+$|(?:^|\/)test_[^/]+\.py$/;
// Code that runs on a server: back-end languages, or server and API folders and entry files.
// No routes/ folder or root main.js: SPAs and static SvelteKit keep pages there (src/routes/+page.svelte).
// shortcut: a Node server in an oddly named root file (start.js, main.js) or only in routes/ is missed;
// add names if evals need it.
const serverFile = /\.(?:py|rb|go|php)$|(?:^|\/)(?:server|api|functions|handlers|controllers|middleware)(?:\/|\.[cm]?[jt]s$)|\.server\.[cm]?[jt]sx?$|(?:^|\/)\+server\.[jt]s$|^(?:index|app)\.[cm]?[jt]s$/;
// Files served as is or minified: someone else's code, not login or payment code to test.
const vendored = /(?:^|\/)(?:public|static)\/|\.min\.[cm]?js$/;
/** Splits camelCase so word tests see "use-auth" in useAuth.ts. */
const words = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const authWords = /(?:^|[^a-z])(?:auth(?:n|enticat[a-z]*)?|oauth|log-?in|log-?out|sign-?in|sign-?up|sign_in|sign_up|passwords?)(?:[^a-z]|$)/;
const paymentWords = /(?:^|[^a-z])(?:pay|payments?|checkout|billing|invoices?)(?:[^a-z]|$)/;
// Form fields that collect personal data: email, password and phone inputs, Django/WTForms EmailField.
// No two whitespace runs side by side: `\s*\{?\s*` made a long run of spaces after "type=" quadratic.
const personalField = /\btype\s*=\s*(?:\{\s*)?["'](?:email|password|tel)["']|\bname\s*=\s*["']email["']|\bautocomplete\s*=\s*["'](?:email|tel|name)["']|\bEmailField\b/i;

export function scanRepo(snapshot: RepoSnapshot, data: ScanData): Finding[] {
  const findings: Finding[] = [];
  const gitignore = snapshot.files.find((f) => f.path === ".gitignore");
  const ignoreRules = gitignoreRules(gitignore?.text ?? "");
  // About two seconds of matching at most; 200 rules on 20,000 files used 59 million steps.
  const ignoreBudget = { left: 100_000_000 };

  if (!snapshot.hasGitDir) {
    findings.push({ check: "check/no-gitignore", message: "This folder is not under version control (no .git found)." });
  }
  if (!gitignore) {
    findings.push({ check: "check/no-gitignore", message: "There is no .gitignore file, so secrets and junk files can be saved to git by accident.", file: ".gitignore" });
  }

  for (const file of snapshot.files) {
    if (isIgnored(file.path, ignoreRules, ignoreBudget)) continue;
    if (envFile.test(file.path) && !envTemplate.test(file.path)) {
      findings.push({
        check: "check/secrets-in-repo",
        message: "An environment file (.env) is not listed in .gitignore, so its secrets can be saved to git.",
        file: file.path,
      });
    }
    const lines = file.text.split(/\r?\n/);
    lines.forEach((text, i) => {
      for (const [what, re] of secretPatterns) {
        const m = re.exec(text);
        if (!m) continue;
        if (m[1] !== undefined && placeholder.test(m[1])) continue;
        // Never put the matched value in the message: the report may be logged or shared.
        findings.push({ check: "check/secrets-in-repo", message: `This line looks like it contains ${what}.`, file: file.path, line: i + 1 });
        return;
      }
    });
  }

  // shortcut: only dependency files are read, so a tracker loaded from a script tag or a host's own
  // log dashboard is missed (a false alarm); add config-file signals if evals show it matters.
  // It stays quiet with no server code (a static site has no server to break), and frameworks that
  // keep their own error log are listed as packages in content/vendors.yaml, so Django with no
  // ADMINS set or a Rails log nobody reads is a missed finding.
  const manifests = snapshot.files.filter((f) => manifest.test(f.path));
  const trackers = data.packages["check/no-error-tracking"] ?? [];
  const first = manifests[0];
  const hasServer = snapshot.files.some((f) => serverFile.test(f.path) && !testFile.test(f.path) && !vendored.test(f.path));
  if (first && hasServer && trackers.length > 0 && !manifests.some((m) => trackers.some((t) => usesPackage(m.text, t)))) {
    findings.push({ check: "check/no-error-tracking", message: "No error tracking package found in your dependency files.", file: first.path });
  }

  // shortcut: finds login and payment code by file and folder names only (auth.ts, checkout/, …), and
  // counts any test that names the area as covering it; it never runs tests or measures coverage.
  // Code in oddly named files (middleware.ts) is missed. Upgrade to route parsing if evals need it.
  const tests = snapshot.files.filter((f) => testFile.test(f.path));
  const code = snapshot.files.filter((f) => codeFile.test(f.path) && !testFile.test(f.path) && !vendored.test(f.path) && !f.path.endsWith(".d.ts"));
  const authCode = code.filter((f) => authWords.test(words(f.path)));
  for (const [what, re, hits] of [
    ["login or sign-up", authWords, authCode],
    ["payment", paymentWords, code.filter((f) => paymentWords.test(words(f.path)))],
  ] as const) {
    const hit = hits[0];
    if (!hit || tests.some((t) => re.test(words(t.path)) || re.test(words(t.text)))) continue;
    findings.push({ check: "check/no-auth-payment-tests", message: `Your ${what} code has no tests, so a change can break it without anyone noticing.`, file: hit.path });
  }

  // shortcut: any page or doc that mentions "privacy" counts as a policy, and personal data means an
  // email, password or phone field, or login code. Data collected only by a backend API is missed.
  const pages = snapshot.files.filter((f) => pageFile.test(f.path) && !testFile.test(f.path));
  const collects = pages.find((f) => personalField.test(f.text)) ?? authCode[0];
  const hasPolicy = snapshot.files.some((f) => (pageFile.test(f.path) || /\.mdx?$/.test(f.path)) && !testFile.test(f.path) && /privacy/i.test(`${f.path}\n${f.text}`));
  if (collects && !hasPolicy) {
    findings.push({
      check: "check/no-privacy-policy",
      message: "This app collects personal data (an email, password or phone field, or a login) but has no privacy policy page.",
      file: collects.path,
    });
  }
  return findings;
}
