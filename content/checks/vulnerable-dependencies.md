---
id: check/vulnerable-dependencies
title: Dependencies with known security holes
severity: high
stage: evolve
detect:
  guidance: true
concept: concept/dependency-updates
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Some of the packages (dependencies) your app is built on have known security holes, and a fixed
version is out.

## How to tell
- The bundled scanner does not run anything. You, the agent, run the package manager's audit
  command in the project folder, after the user says yes. It reads the lock file and checks it
  against a public list of known holes.
- Some audit commands can run code from the project itself, such as a package manager version
  the project pins. Only run an audit in a project you already install and run; otherwise report
  it as a manual step.
- Pick the command from the lock file:
  - `package-lock.json` → `npm audit --package-lock-only`
  - `pnpm-lock.yaml` → `pnpm audit`
  - `yarn.lock` → `yarn npm audit` (or `yarn audit` on Yarn 1)
  - `Cargo.lock` → `cargo audit`
  - `composer.lock` → `composer audit`
  - `go.sum` → `govulncheck ./...`
  - Python → `pip-audit`, run inside the project's virtual environment. Bare `pip-audit` checks
    whatever environment is active.
- Read the summary: each hole has a level (critical, high, moderate, low) and a fixed version.
  Report critical and high first, and say which package and which version fixes it.
- A hole in a tool used only while building (a dev dependency) matters less than one in code that
  runs for users. Say which kind each one is.
- Any critical or high hole in a package that runs for users: high.
- Any other hole (only in dev dependencies, or only low or moderate): medium.
- No lock file: report "can't check dependencies" as low, and suggest committing the lock file.

## Why it matters
Attackers scan the internet for apps that use packages with known holes. Some holes let them read
data or run their own code on your server. Most fixes are a small version update.

## How to fix
1. Update the packages that have a fixed version, smallest change first.
2. Run the app and its tests after each update.
3. If no fix exists yet, check whether you use the weak part, and watch for a fix.
4. Run the audit again every month, or turn on automatic update pull requests.

## Tell your agent
"Run this project's package manager audit command and show me the results in plain words: which
package, how serious, and which version fixes it. Ask me before running it. Then update the
critical and high ones one at a time and run the tests after each."
