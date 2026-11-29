---
id: check/single-environment
title: Testing directly on the live app
severity: high
stage: setup
detect:
  guidance: true
concept: concept/environments
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
You have one copy of the app: the live one your users use. Every change is tried out there
first, with real users and real data.

## How to tell
- The local `.env` (or `.env.example`) points at the live database, live payment keys or live
  email service, not a local or test one.
- There is only one set of settings: no separate test, preview or staging values in the host's
  settings or deploy config.
- The deploy setup sends every push straight to the live site, with no preview step.
- Payment keys start with a live prefix in development settings, where test keys belong.
- Ask the user: "Where do you try a change before your users see it?" If the answer is the live
  site, this check fails.

## Why it matters
A half-finished change, a test email or a broken database change hits real users at once. Test
orders mix with real ones, and one wrong command can damage real data. Fixing it under pressure
often makes it worse.

## How to fix
1. Make a separate test database and test keys for payments and email.
2. Use them in your local `.env`. Keep live values only in the host's settings for the live app.
3. Turn on preview deploys, so each change gets its own test link first.
4. Move a change to the live app only after it works in the preview.

## Tell your agent
"Check whether this project uses the live database or live keys during development. Set up a
separate test environment: a test database, test payment and email keys, and preview deploys.
Show me which settings belong to test and which to live before you change anything."
