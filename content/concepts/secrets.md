---
id: concept/secrets
title: Secrets (API keys and passwords)
summary: The passwords and keys your app uses to reach other services. Keep them out of your code.
stage: setup
level: beginner
related: [concept/version-control, concept/deployment]
review: draft
last_reviewed: 2026-11-29
---
## In plain words
A secret is a password your app uses: an API key for payments, a database password, a token
for email. It works like the key to your house. Anyone who has it can walk in.

Secrets belong in environment variables (settings stored outside your code), such as a
`.env` file on your computer and the settings page of your hosting service.

## Why it matters
Code gets shared, copied and pushed to GitHub. If a secret is in the code, it travels too.
Bots scan public code for keys all day and use them within minutes.

## What goes wrong without it
A Stripe or AI key is pasted into the code and pushed to a public repo. By morning someone has
run up a bill of thousands of dollars, or read your customers' data. Deleting the file later
does not help: the key is still in the Git history.

## Your decision
Where will your secrets live? Safe default: a `.env` file listed in `.gitignore` for your
computer, and your host's environment settings for the live app. If a key was ever in your
code, rotate it (make a new one and turn off the old one).

## Tell your agent
"Find every password, API key and token in this project. Move them to environment variables,
add .env to .gitignore, create a .env.example with empty values, and list which keys I must
rotate."
