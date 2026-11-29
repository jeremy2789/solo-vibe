---
id: check/open-database
title: Database or API open to anyone
severity: critical
stage: build
detect:
  guidance: true
concept: concept/authentication
review: draft
last_reviewed: 2026-11-29
---
## What's wrong
Your database or API answers anyone who asks. There is no login check, or no rule that limits
each user to their own data.

## How to tell
- A database that the browser talks to directly (for example Supabase or Firebase) with
  row-level security off, or rules such as `allow read, write: if true`.
- API routes or server functions that read or change data without checking who is logged in.
- Routes that take a user or record id from the request and never check it belongs to the
  logged-in user.
- A database admin or "service role" key used in browser code.
- Admin pages that only hide a button instead of checking the user on the server.

## Why it matters
Anyone can copy, change or delete all your users' data. This is one of the most common leaks
in AI-built apps, and it can mean legal trouble if the data is personal.

## How to fix
1. Turn on access rules for every table (row-level security), so each user sees only their own
   rows.
2. Check the logged-in user on the server in every route that reads or changes data.
3. Keep admin and service keys on the server only, and rotate any that reached the browser.

## Tell your agent
"List every database table and API route in this project and say who can read and change each
one. Then add login checks and row-level rules so users only reach their own data. Show me the
plan before you change anything."
