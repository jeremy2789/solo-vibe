---
id: concept/backups
title: Backups and restore
summary: Copies of your data kept somewhere safe, and a tested way to put them back.
stage: operate
level: beginner
related: [concept/deployment]
review: draft
last_reviewed: 2026-11-29
---
## In plain words
A backup is a copy of your data, like your users' accounts and orders, stored in a second
place. A restore is putting that copy back. A backup you have never restored is only a hope.

## Why it matters
Data gets lost in ordinary ways: a bad update, a wrong delete command from an agent, a hacked
account or a service outage. Your code is in Git, but your users' data is not.

## What goes wrong without it
An agent runs a "clean-up" on the live database and deletes every customer. There is no
backup. The business loses its customers' trust in one afternoon.

## Your decision
How often will you back up, and when will you test a restore? Safe default: turn on your
database host's daily automatic backups, keep at least 7 days, and practise a restore into a
test copy once a month.

## Tell your agent
"Check whether this project's database has automatic backups. Tell me how often they run and
how long they are kept. Then write step-by-step instructions for restoring a backup into a
test copy, without touching the live data."
