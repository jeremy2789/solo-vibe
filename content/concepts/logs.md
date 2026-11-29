---
id: concept/logs
title: Your app's diary (logs)
summary: Timed notes your app writes as it runs, so you can see what happened when something goes wrong.
stage: operate
level: beginner
related: [concept/error-tracking, concept/incidents, concept/privacy-basics]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Logs are short notes your app writes as it runs, each with a time. "User signed in."
"Payment failed: card declined." "Email sent." Your host keeps them, and you can search them.

It is like a ship's logbook. When something goes wrong, you read back and see what happened
right before.

## Why it matters
When a user says "it did not work", logs tell you what really happened. Without them, you and
your agent can only guess.

## What goes wrong without it
A customer says they paid but never got access. There are no logs, so you cannot tell whether
the payment failed, the message from the payment service was lost, or the app crashed. You
refund them and hope it does not happen again.

Logging too much hurts as well. Apps that log whole requests end up storing passwords, tokens
and personal data in plain text, where many people can read them.

## Your decision
What will your app log, and for how long? Safe default: log important events (sign-ins,
payments, errors) with a time and a user ID. Never log passwords, keys, card numbers or full
personal details. Keep logs for 30 days unless you have a reason to keep them longer.

## Tell your agent
"Check what this app writes to its logs. Make sure sign-ins, payments and errors are logged
with a time and a user ID. Remove any logging of passwords, tokens, card numbers or full
personal details. Tell me where I can read the logs and how long they are kept."
