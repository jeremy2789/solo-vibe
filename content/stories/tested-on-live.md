---
id: story/tested-on-live
title: The test that charged real customers
summary: An example built from common cases, not one real event. A builder tries a checkout change on the only copy of the app, the live one.
checks: [check/single-environment, check/no-auth-payment-tests]
concepts: [concept/environments, concept/testing-basics]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A builder has one copy of their app: the live one. They ask their agent to add discount codes
to the checkout. There is nowhere else to try it, so the change goes straight to the live site.

A small mistake in the change charges some customers twice. There are no automatic tests for
the checkout, so nothing catches it. For a few hours, nobody notices.

## What it cost
The builder refunds every double charge and pays the payment fees on top. A pile of upset
emails comes in, and a few angry reviews follow. The fix takes ten minutes. Cleaning up takes a
week.

## The lesson
Try changes on a test copy first (staging), with its own database and test payment keys. Real
users should only see a change after it works there.

Automatic tests (small checks that run on every change) for sign-in and payments catch the
costly mistakes before your users do.

## Tell your agent
"Set up a separate test copy of this app, with its own database and test payment keys. I want
to try changes there before users see them. Then add automatic tests for sign-in and checkout. Make them
run before every deploy, and stop the deploy if one fails."
