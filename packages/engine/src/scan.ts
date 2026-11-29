// Pure check runner: same snapshot in, same findings out. No I/O here (see read-repo.ts).
// Everything in the snapshot comes from the user's repo and is untrusted data: it is only
// matched against patterns, never executed or evaluated.

export const scriptedChecks = ["check/secrets-in-repo", "check/no-gitignore"] as const;
export type ScriptedCheck = (typeof scriptedChecks)[number];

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
  ["a password inside a connection string", /\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@'"]+:([^\s@'"/]{3,})@/i],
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

/** Last-match-wins test of a path against .gitignore text. */
// shortcut: reads only the .gitignore at the scan root and supports *, ** and ?, not [] ranges
// or nested .gitignore files; upgrade to a full matcher if evals show false alarms from it.
export function isIgnored(path: string, gitignore: string): boolean {
  let ignored = false;
  for (const raw of gitignore.split(/\r?\n/)) {
    let line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const negate = line.startsWith("!");
    if (negate) line = line.slice(1);
    line = line.replace(/\/+$/, "");
    const anchored = line.includes("/");
    line = line.replace(/^\//, "");
    const source = line
      .split("**")
      .map((a) =>
        a
          .split("*")
          .map((b) =>
            b
              .split("?")
              .map((c) => c.replace(/[.+^${}()|[\]\\]/g, "\\$&"))
              .join("[^/]"),
          )
          .join("[^/]*"),
      )
      .join(".*");
    const re = new RegExp(`^${source}$`);
    const parts = path.split("/");
    // A pattern matches the path itself or any folder above it.
    const hit = anchored
      ? parts.some((_, i) => re.test(parts.slice(0, i + 1).join("/")))
      : parts.some((seg) => re.test(seg));
    if (hit) ignored = !negate;
  }
  return ignored;
}

export function scanRepo(snapshot: RepoSnapshot): Finding[] {
  const findings: Finding[] = [];
  const gitignore = snapshot.files.find((f) => f.path === ".gitignore");

  if (!snapshot.hasGitDir) {
    findings.push({ check: "check/no-gitignore", message: "This folder is not under version control (no .git found)." });
  }
  if (!gitignore) {
    findings.push({ check: "check/no-gitignore", message: "There is no .gitignore file, so secrets and junk files can be saved to git by accident.", file: ".gitignore" });
  }

  for (const file of snapshot.files) {
    if (gitignore && isIgnored(file.path, gitignore.text)) continue;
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
  return findings;
}
