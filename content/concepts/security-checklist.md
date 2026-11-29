---
id: concept/security-checklist
title: Security checklist before launch
summary: A short list of the most common security gaps to close before real users and real data arrive.
stage: ship
level: intermediate
related: [concept/secrets, concept/authorization, concept/dependency-updates, concept/domain-and-https]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A security checklist is a short list of things to check before launch. It does not make you
perfectly safe. It closes the gaps attackers try first, the way you check locks and windows
before a trip.

## Why it matters
Bots scan new apps within hours of launch. They look for the same few mistakes again and
again. Fixing those few covers most of the risk for a small app.

## What goes wrong without it
An app launches with an open database, an old package with a known flaw, and an admin page
with no password. Within a week, customer emails are for sale. The owner must tell every user
and may face fines.

## Your decision
Will you run a checklist before launch, and again every few months? Safe default: yes. Check
at least these:

- No secrets in your code or its history.
- Every page and API route checks login and access rules on the server.
- The database is not reachable from the open internet.
- HTTPS everywhere.
- Packages have no known serious flaws.
- Backups are on and a restore has been tested.
- Sign-up and login have limits on repeated tries.

If you handle money, health or children's data, also pay for a review by a security
professional before launch.

## Tell your agent
"Run a security review of this app before launch. Look for secrets in the code, routes without
access checks and an open database. Also check for missing HTTPS, packages with known flaws,
missing backups and login with no limit on tries. List what you find by severity. Do not fix
anything until I say which to fix."