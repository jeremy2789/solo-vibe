# packages/engine

- `src/picker.ts` (`pick`) and `src/task-fit.ts` (`taskFit`) are pure rules: same input, same
  output, no I/O, no AI. They validate input with the Zod schemas from `@vibe-to-prod/schema`
  (their only dependency). Archetypes, match rules and constraints are content data passed in,
  never hard-coded. Every rule branch has a test.
- The rules themselves live in `src/picker-core.ts` (`pickChecked`) and `src/task-fit-core.ts`
  (`taskFitChecked`): **type imports only**, so the compiled files have no imports and ship in the
  plugin. Change rules there; the wrappers only add the Zod check (decision 0005).
- `src/vibe-pick.ts` and `src/vibe-task-fit.ts` are the plugin CLIs (copied into the `start` and
  `find-tasks` skills with the cores and `script-input.js`). They read our data file beside them
  and check the agent's JSON by hand in `src/script-input.ts`, which must accept and reject exactly
  what the Zod schemas do (`script-input.test.ts`). Same zero-dependency rule as the scanner.
- `pick` returns `best: null` (and `runnerUp: null`) when no archetype scores above 0, so an
  empty intake never suggests a shape. `taskFit` returns `reason`, one fixed line per quadrant
  with the level as a ceiling; web and plugin show that line as is, never their own wording.
  `rankTasks` (in `task-fit-core.ts`) is the one task order: web takes its top 3, the plugin CLI
  prints each task's `rank`.
- `src/ship-check-core.ts` (`shipVerdictChecked`) is the go/no-go rule (decision 0006), no
  imports; `src/ship-check.ts` (`shipVerdict`) adds the Zod check. Items (id + severity, extra
  fields pass through) are data from the build, never hard-coded. Answers must cover exactly
  the items, or it throws. `src/vibe-ship.ts` is its plugin CLI (in `ship-check`, with
  `checkShipAnswers` from `script-input.ts`); it reads `ship-data.json` beside it.
- Language (decision 0007): `pick`, `taskFit`, `shipVerdict` and their `…Checked` cores take an
  optional last `lang` (`"en" | "vi"`, default `"en"`). It changes only the reason lines, from
  phrase tables inside the cores; results are the same. Plugin CLIs never pass it (plugin stays
  English). A new reason line needs both languages and a case in `src/lang.test.ts`.
- `src/scan.ts` is pure: `scanRepo(snapshot, data)` takes file paths and text, returns findings. No I/O.
  `data` holds package names per check (`scanData(vendors)` from the `packages` lists in
  content/vendors.yaml); never hard-code a product or package name in a rule.
- `src/vibe-scan.ts` also reads `scan-data.json` from its own folder (our data, written by the
  build), never from the user's repo.
- `src/read-repo.ts` is the only file that touches the disk. The user's repo is untrusted: read
  files only, never run, import or `eval` anything from it, never call `git` (repo config can run
  commands), never follow symlinks.
- `src/vibe-scan.ts` is the CLI. `packages/build` copies `vibe-scan.js`, `scan.js` and
  `read-repo.js` from `dist/` into `plugin/skills/review/scripts/` and `ship-check/scripts/`, so those three files must keep
  **zero runtime dependencies** and only relative imports (never import picker or task-fit there).
- Never put a matched secret in a finding message.
- A new scripted check: add its id to `scriptedChecks`, a rule in `scanRepo`, tests (with
  look-alikes that must stay quiet), a seeded sample in `evals/samples/` and its case in
  `src/eval.test.ts` (keep every clean control at zero findings).
- Heuristic rules carry a `shortcut:` comment that says what they miss.
