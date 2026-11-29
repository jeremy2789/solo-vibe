import { type Dirent, existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import type { RepoFile, RepoSnapshot } from "./scan.js";

// Folders that hold installed or generated files, not the user's own code.
// shortcut: secrets inside committed build output are missed; scan them if evals show it matters.
const skipDirs = new Set([
  ".git", "node_modules", "dist", "build", "out", ".next", ".nuxt", ".svelte-kit", ".astro",
  ".turbo", ".vercel", ".wrangler", ".venv", "venv", "__pycache__", "vendor", "coverage", "target",
]);
const maxFileBytes = 1_000_000;
const maxFiles = 20_000;

function hasGitAbove(dir: string): boolean {
  for (let d = dir; ; d = dirname(d)) {
    if (existsSync(join(d, ".git"))) return true;
    if (dirname(d) === d) return false;
  }
}

/**
 * Reads a user's project as plain text for scanRepo. The repo is untrusted: files are only read,
 * never run; symlinks are not followed, so the scan cannot leave the folder; big and binary files
 * are skipped. Git itself is not called, because a repo's git config can run commands.
 */
// shortcut: scans the working folder, not git history or the git index, so a .env that was
// committed and later added to .gitignore reports clean (the secrets-in-repo card tells users to
// `git rm --cached` it and rotate); add an index/history scan when evals need it.
export function readRepo(root: string): RepoSnapshot & { truncated: boolean; skipped: number } {
  const files: RepoFile[] = [];
  const stack = [root];
  let truncated = false;
  let skipped = 0; // folders and files we could not read, e.g. a root-owned database folder
  while (stack.length > 0 && !truncated) {
    const dir = stack.pop();
    if (dir === undefined) break;
    let entries: Dirent[];
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      skipped += 1;
      continue;
    }
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (!skipDirs.has(entry.name)) stack.push(full);
        continue;
      }
      if (!entry.isFile()) continue;
      if (files.length >= maxFiles) {
        truncated = true;
        break;
      }
      let text: string;
      try {
        if (lstatSync(full).size > maxFileBytes) continue;
        text = readFileSync(full, "utf8");
      } catch {
        skipped += 1;
        continue;
      }
      if (text.includes("\0")) continue;
      files.push({ path: relative(root, full).split(sep).join("/"), text });
    }
  }
  files.sort((a, b) => a.path.localeCompare(b.path));
  return { files, hasGitDir: hasGitAbove(root), truncated, skipped };
}
