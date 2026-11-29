# packages/engine

- `src/scan.ts` is pure: `scanRepo(snapshot)` takes file paths and text, returns findings. No I/O.
- `src/read-repo.ts` is the only file that touches the disk. The user's repo is untrusted: read
  files only, never run, import or `eval` anything from it, never call `git` (repo config can run
  commands), never follow symlinks.
- `src/vibe-scan.ts` is the CLI. `packages/build` copies `vibe-scan.js`, `scan.js` and
  `read-repo.js` from `dist/` into `plugin/skills/review/scripts/`, so the engine must keep
  **zero runtime dependencies** and only relative imports.
- Never put a matched secret in a finding message.
- A new scripted check: add its id to `scriptedChecks`, a rule in `scanRepo`, tests, and a
  seeded mistake in `evals/samples/` (keep `clean-app` at zero findings).
