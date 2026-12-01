---
id: story/deleted-database
title: The tidy-up that deleted the customers
summary: An example built from common cases, not one real event. An agent runs a database change on the live app, and real data is gone.
checks: [check/destructive-migration, check/no-backups]
concepts: [concept/migrations, concept/backups]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A builder asks their agent to tidy up the database. Rename one column, and remove the old test
accounts. The agent writes a change (a migration) that drops the old column and makes a new,
empty one. Its rule for "test accounts" also matches some real customers.

The change runs straight on the live database. Nobody reads it first, and it takes two seconds.

## What it cost
Every customer's address is gone, and some whole accounts too. There is no backup to go back
to. The builder spends days asking customers to sign up again and type their details. Some
never come back. Trust takes far longer to rebuild than the data.

## The lesson
Some changes destroy data: deleting a table or a column, or changing a column's type. Read
every database change in plain words before it runs. Try it on a copy first. Keep a backup you
have restored at least once.

An agent should never run a change that deletes data on the live app without asking you first.

## Tell your agent
"Before you change the database, explain the change to me in plain words. Tell me if it
deletes or rewrites any data. Try it on a copy first, and check that we have a fresh backup.
Never run a change that deletes data on the live database without my clear yes."
