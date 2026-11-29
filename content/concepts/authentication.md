---
id: concept/authentication
title: Login and access rules (authentication and authorization)
summary: Checking who someone is (login) and what they are allowed to see or change (access rules).
stage: build
level: beginner
related: [concept/secrets]
review: draft
last_reviewed: 2026-11-29
---
## In plain words
Logging in proves who you are (authentication). Access rules decide what you may see or change
(authorization). Think of a hotel: the front desk checks your ID, and your key card opens only
your room.

## Why it matters
Most apps hold data that belongs to someone. Without access rules, any logged-in user, or
anyone at all, can read or change everyone's data.

## What goes wrong without it
An app checks login on the page but not in the database. Someone opens the browser tools,
changes one number in a request, and sees another customer's orders. Many AI-built apps ship
with a database that anyone on the internet can read.

## Your decision
How will people log in, and who can see what? Safe default: use a proven login service (for
example Supabase Auth, Clerk or Auth0) instead of building your own. Turn on database access
rules (row-level security) so each user sees only their own rows.

## Tell your agent
"Explain how login works in this app. Then check that every database table and API route
refuses requests from people who are not logged in or do not own the data. Show me any that
are open before you change them."
