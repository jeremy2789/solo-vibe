---
id: concept/authentication
title: Logging in (authentication)
summary: Checking who someone is before they get in, with a password, an email link or another account.
stage: build
level: beginner
related: [concept/authorization, concept/secrets]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Logging in proves who you are (authentication). Think of a hotel front desk. It checks your ID
before it hands you a key card. Which doors that card opens is a separate question: who can see
and change what (authorization).

## Why it matters
Most apps hold data that belongs to someone. Login is the front door to that data. A weak login
lets strangers walk in as your users.

## What goes wrong without it
A home-made login saves passwords as plain text. A bug leaks the user table, and every password
is out. Many people reuse passwords, so their email and bank accounts are now at risk too.

## Your decision
How will people log in? Safe default: use a proven sign-in service instead of building your own.
Let it store passwords, send reset emails and keep people logged in. Turn on two-step login for
admin accounts.

## Tell your agent
"Explain how login works in this app in plain words. Check that passwords are never saved or
logged as plain text, that logins expire, and that a password reset link works only once. Show
me any problems before you change anything."
