---
id: concept/environments
title: Test and live environments
summary: Separate copies of your app for trying things out and for real users, so tests never touch real data.
stage: setup
level: beginner
related: [concept/secrets, concept/deployment, concept/migrations, concept/backups]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An environment is one running copy of your app with its own database and settings. Most
projects have at least two. A test copy (staging) is where you and your agent try changes.
The live copy (production) is what real users see.

Think of a restaurant. The chef tries a new dish in the back kitchen before it goes on the menu.

## Why it matters
Agents make mistakes, and so do people. A test copy lets you catch them before a customer
does. It also keeps fake test data out of your real records.

## What goes wrong without it
You ask your agent to "reset the sample data". It runs the command on the only database you
have, which is the live one. Every real order is gone. Or a half-finished feature goes out to
every user at once.

## Your decision
How many environments will you run? Safe default: two. A test copy and a live copy, each with
its own database and its own keys. Changes go to test first. Only you decide when they go live.

The trade-off: a second copy takes setup time and can add a small monthly cost. Most hosts
offer free or cheap preview copies, so start there.

## Tell your agent
"Set up a separate test environment for this app with its own database and its own keys. Make
sure no setting or key is shared with the live app. Then tell me how to try a change in test
and how to move it to live."
