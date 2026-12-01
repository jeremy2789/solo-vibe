---
id: story/no-backup-no-restore
title: The backup that was never there
summary: An example built from common cases, not one real event. A shop owner trusts a backup box ticked long ago, and it fails on the bad day.
checks: [check/no-backups]
concepts: [concept/backups, concept/incidents]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A shop owner ticked "backups on" in the host's settings when the app went live. A year later, a
bad update mixes up the orders table. Prices land on the wrong orders, and some orders vanish.

The owner goes to restore and finds two surprises. The backups stopped months ago, when the
plan changed. And the ones left only go back seven days, but the problem started earlier.
Nobody had ever tried a restore, so nobody knew the steps.

## What it cost
Weeks of orders are gone. The owner rebuilds them by hand from emails and bank statements,
which takes days. Orders wait the whole time, and some customers ask for their money back.

## The lesson
A backup you have never restored is a hope, not a plan. Restore one to a test copy at least
once, and write down the steps. Check every month that backups still run, and that they go back
far enough to catch a slow problem.

## Tell your agent
"Find out how this app's data is backed up: what, how often, how long each backup is kept, and
where. Then walk me through restoring the latest backup to a test copy, never the live
database. Write the steps down as a short runbook I can follow on a bad day."
