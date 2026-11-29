---
id: concept/database
title: Where data lives (database)
summary: An organised store for your app's data, like users and orders, that stays safe when the app restarts.
stage: system-design
level: beginner
related: [concept/data-model, concept/backups, concept/migrations]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A database is where your app keeps its data: accounts, posts, orders. It is like a set of
very strict spreadsheets. Each table has fixed columns, and many people can read and write at
once without mixing things up.

There are two main kinds. Relational databases (often called SQL) use tables linked to each
other. Document databases store flexible records, a bit like folders of notes.

## Why it matters
Your code can be rebuilt from Git. Your users' data cannot. The database is the most valuable
and most fragile part of your app, so where it lives and who can reach it matters a lot.

## What goes wrong without it
An early version saves data in files on the server. The host restarts the server, as hosts
do, and the files are wiped. Or the database is set up with no access rules, and anyone on the
internet can read it.

## Your decision
What kind of database, and who runs it? Safe default: a managed relational database. Your
host or a database service runs it, patches it and backs it up. Relational databases fit most
apps and are well known to agents.

The trade-off: managed databases cost a little each month and you depend on the provider. Make
sure you can export your data.

## Tell your agent
"Tell me where this app stores its data, what kind of database it is, and who runs it. Check
that it is not open to the internet, that it has automatic backups, and that I can export all
the data."
