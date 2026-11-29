---
id: concept/non-functional-needs
title: How well it must work (non-functional needs)
summary: Needs about speed, uptime, number of users, data and money that shape how you build, not what you build.
stage: requirements
level: intermediate
related: [concept/data-sensitivity, concept/hosting, concept/uptime-monitoring, concept/scaling]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Some needs are about what the app does: "users can book a walk". Others are about how well it
must work. These are non-functional needs. How many people will use it? How fast must it be?
Can it ever be down? Does it handle money or private data?

Think of a bridge. What it does is carry people across. How strong it must be depends on
whether it carries bikes or trucks.

## Why it matters
These answers decide your design and your costs. A tool for 5 coworkers is built very
differently from a shop for 50,000 customers. Guess wrong and you either overspend or break.

## What goes wrong without it
A booking app is built for a few users. A local newspaper features it, and 3,000 people sign
up in an hour. Pages time out, payments fail and the launch day is lost.

The opposite also happens. People pay for a complex setup they will not need for years.

## Your decision
What are your real numbers? Safe default: write down how many users you expect in the first year.
Say how bad an hour of downtime would be. Note whether you store money, health or children's data.
Plan for about ten times today's users, not a thousand times.

## Tell your agent
"Ask me how well this app must work: number of users, speed, how long it can be
down, and what data it holds. Then write a short list of needs, and tell me which
ones change how we should build it."
