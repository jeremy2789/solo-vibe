---
id: concept/scaling
title: Handling more users (scaling)
summary: Changing how your app runs so it stays fast as users grow, done when real numbers say you need it.
stage: evolve
level: advanced
related: [concept/costs, concept/database, concept/non-functional-needs, concept/uptime-monitoring]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Scaling means your app keeps working well as more people use it. You can use a bigger
machine, run several copies at once, or save common answers so the app does less work
(caching). Most slowdowns in small apps come from the database, not the servers.

It is like a café getting busy. First you speed up the slow step. Only then do you hire more
staff or open a second counter.

## Why it matters
A slow app loses users, and a crashed app loses trust. But planning for millions of users
before you have a hundred wastes money and makes the app harder to change.

## What goes wrong without it
A page loads every order from the database to show a count. With 50 orders it is instant. With
50,000 it takes ten seconds and times out on busy days.

Going too far costs too. Someone splits a small app into ten services "to scale". Now there
are ten things to break, and the bill is five times higher.

## Your decision
When will you scale, and how? Safe default: wait until a real number tells you, such as slow
pages or a database at its limit. Then fix the slowest step first, often a missing database
index or a page that loads too much. Upgrade the machine before you add more of them.

## Tell your agent
"Find the slowest pages and database queries in this app. For each, tell me why it is slow
and the smallest fix, like an index, paging or caching. Estimate how many users we can handle
today before anything breaks."
