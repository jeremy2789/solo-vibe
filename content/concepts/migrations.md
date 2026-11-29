---
id: concept/migrations
title: Database changes (migrations)
summary: Small, saved scripts that change the shape of your database step by step, without losing data.
stage: evolve
level: intermediate
related: [concept/database, concept/data-model, concept/backups, concept/environments]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Your database has a shape: tables, columns and links between them. When your app grows, that
shape must change. A migration is a small saved script that makes one change, like "add a
phone number column". It is like a renovation plan. You change one room at a time and keep a
record.

## Why it matters
Migrations are saved with your code, so the test copy and the live copy stay the same shape.
You can see every change and, often, undo it. Without them, changes are made by hand and
nobody knows what the live database looks like.

## What goes wrong without it
You ask your agent to rename a column. It drops the old column and makes a new, empty one.
On the live database, every customer's address is gone. Some changes destroy data, such as
deleting a table or a column, or changing a column's type.

## Your decision
How will you change your database? Safe default: every change is a migration file kept in
Git. Run it on the test copy first. Take a backup before it runs on live. Ask for a plain
warning on any step that deletes or rewrites data.

## Tell your agent
"Before you change the database, write the change as a migration file. Tell me in plain words
what it does and whether it can delete or rewrite any data. Run it on the test database first.
Do not run it on the live database until I say yes."
