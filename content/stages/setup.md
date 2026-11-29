---
id: stage/setup
title: Setup
order: 4
question: How do I set up so I never lose work?
output: A repo with a rules file and separate test and live environments
concepts: [concept/version-control, concept/environments, concept/secrets, concept/agents-md]
decisions: []
checklist: [check/secrets-in-repo, check/no-gitignore, check/single-environment]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Set up a save history for your project, keep passwords and keys out of your code, and give your agent a rules file. Keep a test copy apart from the live one.
