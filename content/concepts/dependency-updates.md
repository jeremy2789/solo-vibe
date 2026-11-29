---
id: concept/dependency-updates
title: Keeping add-ons up to date (dependency updates)
summary: Your app is built on code from other people. Updating it regularly closes known security holes.
stage: evolve
level: intermediate
related: [concept/security-checklist, concept/testing-basics, concept/tech-debt]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Your app uses ready-made code packages written by other people (dependencies). They handle
things like dates, login or file uploads. Most apps use hundreds of them. They are like the
parts in a car. When a maker finds a faulty part, they issue a recall, and you need to swap it.

## Why it matters
Security holes are found in popular packages every week. Once a hole is public, attackers
scan the internet for apps that still use the old version. Updating is how you close the hole.

## What goes wrong without it
An app runs for a year without updates. One package has a known flaw that lets anyone upload
a file and run it on the server. A bot finds it and takes over the server overnight.

Updating too fast has a cost too. A big new version can change how a package works and break
your app.

## Your decision
How often will you update? Safe default: turn on automatic update alerts for your code. Apply
security fixes within a week. Do other updates once a month, on the test copy first, with your
tests running. Treat big version jumps as a small project of their own.

## Tell your agent
"List this project's packages that have known security problems, and how serious each one is.
Update the ones with fixes, one at a time, and run the tests after each. Tell me about any
update that changes how the app works before you apply it."
