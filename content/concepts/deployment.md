---
id: concept/deployment
title: Deployment (putting your app online)
summary: Moving your app from your computer to a server so real people can use it.
stage: ship
level: beginner
related: [concept/version-control, concept/secrets, concept/backups]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Deployment means copying your app to a computer on the internet (a server or host) so other
people can use it. Most hosts can deploy for you every time you push to your code host.

Keep two copies of your app: a test copy (staging) where you try changes, and the live copy
(production) that real users see.

## Why it matters
If you change the live app directly, every mistake hits real users right away. A test copy
lets you catch problems first. Automatic deploys from Git mean you can roll back to the last
working version in one click.

## What goes wrong without it
You try a new feature on the live app. It breaks checkout for two hours on a busy day. You do
not know which change caused it, and there is no quick way back.

## Your decision
Where will the app live, and will you have a test copy? Safe default: a host that deploys from your
code, and a separate staging copy with its own database. Set secrets in the host's settings, never
in code.

## Tell your agent
"Set up deployment from my code host with two environments: staging and production, each with its
own database and secrets. Explain how I check a change on staging and how I roll back
production if something breaks."
