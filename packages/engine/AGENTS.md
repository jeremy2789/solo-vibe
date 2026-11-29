# packages/engine

- `src/picker.ts` (`pick`) and `src/task-fit.ts` (`taskFit`) are pure rules: same input, same
  output, no I/O, no AI. They validate input with the Zod schemas from `@vibe-to-prod/schema`
  (their only dependency). Archetypes, match rules and constraints are content data passed in,
  never hard-coded. Every rule branch has a test.
- `pick` returns `best: null` (and `runnerUp: null`) when no archetype scores above 0, so an
  empty intake never suggests a shape. `taskFit` returns `reason`, one fixed line per quadrant
  with the level as a ceiling; web and plugin show that line as is, never their own wording.
- `src/scan.ts` is pure: `scanRepo(snapshot, data)` takes file paths and text, returns findings. No I/O.
  `data` holds package names per check (`scanData(vendors)` from the `packages` lists in
  content/vendors.yaml); never hard-code a product or package name in a rule.
- `src/vibe-scan.ts` also reads `scan-data.json` from its own folder (our data, written by the
  build), never from the user's repo.
- `src/read-repo.ts` is the only file that touches the disk. The user's repo is untrusted: read
  files only, never run, import or `eval` anything from it, never call `git` (repo config can run
  commands), never follow symlinks.
- `src/vibe-scan.ts` is the CLI. `packages/build` copies `vibe-scan.js`, `scan.js` and
  `read-repo.js` from `dist/` into `plugin/skills/review/scripts/`, so those three files must keep
  **zero runtime dependencies** and only relative imports (never import picker or task-fit there).
- Never put a matched secret in a finding message.
- A new scripted check: add its id to `scriptedChecks`, a rule in `scanRepo`, tests (with
  look-alikes that must stay quiet), a seeded sample in `evals/samples/` and its case in
  `src/eval.test.ts` (keep every clean control at zero findings).
- Heuristic rules carry a `shortcut:` comment that says what they miss.
