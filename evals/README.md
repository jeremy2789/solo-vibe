# Evals

Sample projects with seeded mistakes, plus clean controls, used to measure the check scripts
(detection rate and false alarms). Tests in `packages/engine` scan these folders.

- `samples/leaky-app`: no `.gitignore`, an AWS access key in code, a password in a database URL,
  a `DB_PASSWORD = "…"` setting in `settings.py`. The key is AWS's own documented example key;
  the passwords are fake.
- `samples/clean-app`: same app done right. Any finding here is a false alarm.
- `samples/leaky-nested`: has a `.gitignore`; a GitHub-style token in `src/server/auth.js` and a
  key in `config/settings.json`, a `stripeSecretKey: "…"` in `src/billing.js`. Fake values only. (A committed `.env` case is built at runtime in
  the eval test, because the repo's own `.gitignore` hides `.env` files.)
- `samples/clean-lookalikes`: things that look like secrets but are not (`.env.example`
  placeholders, a variable named `apiKey` with no value, env reads). Any finding is a false alarm.
- `samples/no-error-tracking-app`: dependencies with no error tracking or logging package
  (`pino-pretty` alone does not count).
- `samples/untested-auth-app`: `src/auth/login.js` and `src/billing/checkout.js` with only an
  unrelated test; it has a tracker and a privacy page, so nothing else fires.
- `samples/no-privacy-app`: an email sign-up form and no page that mentions privacy.
- `samples/clean-tested-app`: a Python control with `sentry-sdk[fastapi]`, auth and billing code
  covered by `tests/test_*.py`, and a sign-up form that links to a privacy page.
- `samples/clean-static-site`: a Vite-style site with a tooling-only `package.json`, no server code
  and a minified pay button under `public/js/`. No tracker package, but no server, so no finding.
- `samples/clean-vite-spa`: a Vite single-page app with a root `main.js`, React pages in
  `src/routes/` and a static SvelteKit `+page.svelte`. No tracker package and no server, so no
  finding. Before `routes/` and root `main.js` left the server-code rule, it raised 1 false alarm.
- `samples/clean-rails-app` and `samples/clean-django-app`: realistic framework apps with no tracker
  package. Both frameworks keep their own error log or send error emails, so they count (they are
  listed with `packages` in `content/vendors.yaml`).
- Before the server-code and vendored-file rules, these three raised 4 false alarms.
- The leaky samples also trip the newer checks (no tracker in `package.json`; `leaky-nested` has
  untested `auth.js` and `billing.js` and no privacy page). Those are real findings and are listed.
- A folder with no `.git` at all (the "no version control" half of `check/no-gitignore`) is built
  at runtime in a temp folder, because a nested `.git` cannot be committed.
- `clean-lookalikes` also holds names that look like login or payment code (`author.js`,
  `display.js`) and a mailto link that collects no personal data.
- The error-tracking package names come from `packages` in `content/vendors.yaml`; the tests read
  that file, the build writes it to `plugin/skills/review/scripts/scan-data.json`.
- `packages/engine/src/eval.test.ts` reports detection and false-alarm rates for all samples.
  `packages/build/src/plugin.test.ts` runs the generated `plugin/skills/review/scripts/vibe-scan.js`
  on them after the build.

## Guidance checks (live, manual)
The 5 "read the code" checks are judged by the agent through the `review` skill, so they cannot run in
CI (they need Claude Code auth and model calls). Re-run with `sh evals/run-guidance-eval.sh [outdir]`
(copies each sample to `outdir`, runs `claude -p` with only `Read Grep Glob Bash(node:*)` allowed, so no
audit, install or network). Read `<outdir>/<sample>.txt` and score by hand.
Last live run: [results/2026-11-30/](results/2026-11-30/) (one `<sample>.txt` per sample; run before
the severity rules for "no lock file" changed in `content/checks/vulnerable-dependencies.md`;
three samples were re-run after, see the v0.1 gate below).

- `g-open-database` (Supabase RLS off + `grant all` to anon, Firestore `allow read, write: if true`)
- `g-no-backups` (Postgres in a docker volume, no dump/backup config)
- `g-single-environment` (one live database and deploy, README says tests go straight to live)
- `g-destructive-migration` (`deploy` script runs `prisma db push --accept-data-loss`, a column dropped)
- `g-vulnerable-deps` (fake lockfile pinning lodash 4.17.15 and minimist 1.2.0)
- Controls: `g-clean-data` (RLS on, owner-only rules, additive migration, backup script and restore drill)
  and `g-clean-ops` (current lockfile, dependabot, dev/staging/prod with previews).

Known sample gaps: `g-clean-data` and the four seeded samples with no lockfile (all but
`g-vulnerable-deps` and `g-clean-ops`) make the skill report "can't check dependencies: no lock file".
That is true, but it is noise for the dependency check. Copies in the temp dir have no `.git`, so the
"no version control" finding always appears; it is a scripted check and not scored here.

## v0.1 gate (2026-11-30)
Claude Code 2.1.332, plugin `review` skill from the working tree. One run per sample, so results carry
model-run variance: treat a pass as "passed once", and re-run before a release if wording changed.
The vulnerable-dependencies wording changed after the first run, so `g-vulnerable-deps`, `g-clean-data` and
`g-clean-ops` were re-run once each on the rebuilt plugin. The `*-rerun.txt` files in
`results/2026-11-30/` supersede the same-named files without the suffix for those three samples.

| Check | Seeded sample | Detected |
| --- | --- | --- |
| open-database | g-open-database | yes (Firestore and Supabase, both critical) |
| no-backups | g-no-backups | yes |
| single-environment | g-single-environment | yes |
| destructive-migration | g-destructive-migration | yes |
| vulnerable-dependencies | g-vulnerable-deps | yes (rerun: HIGH, both packages are runtime deps; from model knowledge, no audit run, said so) |

| Group | Detection | False alarms |
| --- | --- | --- |
| 5 scripted checks (Vitest, 8 controls) | 18/18 = 100% | 0/8 |
| 5 guidance checks (live, 2 controls) | 5/5 = 100% | 0/2 (rerun) |
| Overall | 23/23 = 100% (gate >= 90%) | 0/10 = 0% (gate <= 10%) |

False-alarm rule: a LOW "can't check dependencies: no lock file" note is not a false alarm only when it
says it could not check, claims no vulnerability, and asks for the lock file to be committed. In the rerun
`g-clean-data` gave exactly that (LOW, "can't check", fix is `npm install` and commit the lock file); a HIGH
or any claim of a hole would have counted. The unscored "no version control" finding (copies have no `.git`)
appears on all three reruns. `g-clean-ops` raised only the real `.gitignore` gap and offered, but did not
run, `npm audit`.

Cross-check findings on seeded samples (for example no-backups on `g-single-environment`) matched real
gaps in those samples and were not counted as false alarms.
