---
id: concept/testing-basics
title: Automatic tests (testing basics)
summary: Small programs that check your app still works after every change, so you catch breaks before users do.
stage: build
level: beginner
related: [concept/small-steps, concept/payments, concept/authentication]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A test is a small program that uses your app and checks the result. For example: "log in with
the wrong password and make sure you are refused". Your agent can run all the tests in a
minute after every change. It is like a checklist a pilot runs before every flight.

## Why it matters
Agents change many files at once. A fix in one place can quietly break another. Tests catch
that right away, while the change is still small and easy to undo.

## What goes wrong without it
You ask your agent to tidy up the sign-up form. It also changes how passwords are checked.
Now any password works for any account. Nobody notices until a user logs in as someone else.

## Your decision
What must always be tested? Safe default: you do not need tests for everything. Start with the
parts where a mistake costs money or trust: login, access rules and payments. Ask for a test
with every new feature. Make the tests run on their own before anything goes live.

The trade-off: tests take time to write and need updates when features change. Keep them few
and focused on what matters most.

## Tell your agent
"Write automatic tests for the most important parts of this app: login, who can see whose data,
and payments. Use clear names that say what each test checks. Run them and show me the result.
From now on, run all tests after every change."
