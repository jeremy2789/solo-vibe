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
- `packages/engine/src/eval.test.ts` reports detection and false-alarm rates for all samples.
  `packages/build/src/plugin.test.ts` runs the generated `plugin/skills/review/scripts/vibe-scan.js`
  on them after the build.
