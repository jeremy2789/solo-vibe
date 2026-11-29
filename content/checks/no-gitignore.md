---
id: check/no-gitignore
title: No version control or no .gitignore
severity: high
stage: setup
detect:
  script: scripts/vibe-scan.js
concept: concept/version-control
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
This project is not saved in Git, or it has no `.gitignore` file telling Git which files to
leave out.

## Why it matters
Without Git you cannot undo a bad change, and one lost laptop loses the project. Without a
`.gitignore`, Git saves passwords in `.env` files and huge folders like `node_modules`, which
leaks secrets and makes the project slow to share.

## How to fix
1. Turn the folder into a Git repo and push it to a private repo on a code host.
2. Add a `.gitignore` for your language and framework. Include `.env`, `.env.*` and
   `node_modules/`.
3. Commit after every step that works.

## Tell your agent
"Set up Git for this project with a .gitignore for our language and framework. Make sure .env
files are ignored, and make the first commit. Then show me how to push it to a private repo on a
code host."