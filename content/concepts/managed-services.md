---
id: concept/managed-services
title: Build it or rent it (managed services)
summary: Using a ready-made service for common parts like login, email or payments, instead of building them yourself.
stage: system-design
level: intermediate
related: [concept/costs, concept/hosting, concept/architecture-decision-record]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A managed service is a part of your app that another company runs for you. Login, email,
payments, file storage and search are common ones. You rent it instead of building it.

It is like buying bread instead of baking it. You can bake, but is that the best use of your
morning?

## Why it matters
Common parts look simple but hide hard problems. Login must handle password resets and
attacks. Email must avoid spam folders. A good service has solved these for thousands of apps.
Your time goes to the part that makes your app special.

## What goes wrong without it
An agent writes its own login system in an afternoon. It stores passwords in a way that can be
reversed. When the database leaks, every user's password leaks with it.

Renting has risks too. A service can raise prices, change rules or shut down. Too many
services means many bills and many places to break.

## Your decision
Build or rent? Safe default: rent anything that touches security or money, like login and
payments. Build the part that is your real product. Before you pick a service, check the
price at 10 times your users, and that you can export your data if you leave.

## Tell your agent
"List the parts of this app that are common to most apps, like login, email, payments and
file storage. For each, tell me whether we built it or use a service. Flag anything we built
that touches security or money, and suggest whether to switch."
