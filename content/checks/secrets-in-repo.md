---
id: check/secrets-in-repo
title: Secrets in your code or a .env file saved to git
severity: critical
stage: setup
detect:
  script: scripts/vibe-scan.js
concept: concept/secrets
review: draft
last_reviewed: 2026-11-29
---
## What's wrong
A password or API key is saved inside your code, or a `.env` file is not in `.gitignore`.
Anyone who sees the code can use the key.

## Why it matters
Bots scan public repos for keys within minutes and run up bills or steal data. Even in a
private repo, every person and tool with access can read the key.

## How to fix
1. Move each secret to an environment variable (a `.env` file on your computer, your host's
   settings for the live app).
2. Add `.env` and `.env.*` to `.gitignore`, and keep a `.env.example` with empty values.
3. If a `.env` file was ever saved to git, adding it to `.gitignore` is not enough. Git keeps
   tracking it. Stop that with `git rm --cached .env`. The scanner cannot see this case.
4. Rotate (replace) every key that was ever in the code or in a saved `.env`. Deleting it is
   not enough, because Git keeps the old version in its history.

## Tell your agent
"Move every secret in this project to environment variables, add .env to .gitignore, create a
.env.example with empty values. If .env was ever committed, stop tracking it with
git rm --cached .env. Then list which keys I must rotate."
