---
id: concept/authorization
title: Who can see and change what (authorization)
summary: Rules that decide what each logged-in person may see or change, checked on the server every time.
stage: build
level: intermediate
related: [concept/authentication, concept/data-sensitivity, concept/apis, concept/data-model]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Logging in proves who you are. A second check decides what you may see or change next
(authorization). Can this user read this invoice? Edit this project? Delete this account? The
answer often depends on ownership ("it is yours") or a role ("you are an admin").

Think of an office building. Your badge gets you in the front door. It does not open every
office.

## Why it matters
Most data leaks in small apps are not clever hacks. A logged-in user changes an ID in the
address bar and sees someone else's data. Good access rules stop that.

## What goes wrong without it
The page only shows your own orders, so it looks safe. But the server sends any order you ask
for. A curious user tries order 1002 instead of 1001, then writes a script to download all of
them. Many AI-built apps also ship with a database that anyone on the internet can read.

## Your decision
What are your roles, and who owns what? Safe default: start with two roles, "user" and
"admin". Every record has an owner. Check access on the server on every request. If the browser
talks to the database directly, turn on its access rules (row-level security). Then each user
sees only their own rows. Hiding a button in the page is not a check. Deny by default and allow
only what is needed.

## Tell your agent
"List every place this app reads or changes data, including each database table and API route.
For each, tell me who is allowed to do it and where that is checked on the server. Show me any
that are open before you change them.

Then write a test where one user tries to read and edit another user's data, and show me the
result."
