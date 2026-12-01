---
id: story/leaked-api-key
title: The key that leaked overnight
summary: An example built from common cases, not one real event. A paid key is pushed to a public repo and used by strangers by morning.
checks: [check/secrets-in-repo, check/no-gitignore]
concepts: [concept/secrets, concept/version-control]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A founder builds a small app with an AI agent. To get it working fast, the agent pastes a paid
AI key straight into the code. The project has no `.gitignore` file, so the settings file goes
up too. The founder pushes the code to a public repo to show a friend.

Bots scan public code all day, looking for keys. By morning, a stranger has found this one and
is using it.

## What it cost
The provider sends a bill for thousands of dollars in calls the founder never made. Deleting
the file does not help, because the key is still in the Git history. The founder spends a
weekend changing every key. A refund is not promised, and it may not come.

## The lesson
Keys live in settings kept outside the code (environment variables), never in the code. A
`.gitignore` file keeps settings files out of Git. If a key ever leaks, change it at once with
the provider (rotate it). Removing it from the code is not enough.

The fix takes an hour. The leak can take a month of savings.

## Tell your agent
"Search this project and its Git history for API keys, passwords and tokens. Move each one into
an environment variable, and make sure `.gitignore` covers `.env`. List every key that was ever
saved in Git, so I can change it with the provider. Never print a key in full."
