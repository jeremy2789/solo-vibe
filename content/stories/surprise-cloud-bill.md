---
id: story/surprise-cloud-bill
title: The AI feature that ran up the bill
summary: An example built from common cases, not one real event. An AI feature has no sign-in check and no limit, and a bot finds it overnight.
checks: [check/open-database]
concepts: [concept/costs, concept/authorization]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A builder adds an AI feature to their app. A user types a question, and the app calls a paid AI
service to answer it. The page that calls the AI does not check who is asking. There is no
limit on use, and no cap on spending.

A bot finds the page and sends thousands of requests overnight. The app keeps working the whole
time, so nothing looks wrong.

## What it cost
The next morning there is a bill for a few thousand dollars. Only the bill shows that something
went wrong. The builder pays it, or spends weeks asking the provider to forgive part of it.

## The lesson
Anything billed per use needs a limit. Only signed-in users should reach a page that costs you
money, and each user gets a daily limit.

Set a budget alert and a hard spending cap with every provider that offers one. A cap can stop
the app on a busy day, so set it high enough for a good day. Keep it low enough that a bad day
cannot hurt you.

## Tell your agent
"List every part of this app that calls a paid service. For each one, tell me if a user must
sign in first, and if there is a limit per user. Add sign-in checks and daily limits where they
are missing. Then tell me where to set a spending cap and a budget alert with each provider."
