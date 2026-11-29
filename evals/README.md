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
