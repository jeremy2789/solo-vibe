---
id: checklist/pre-launch
title: Before you launch
summary: The checks to pass before real people use your app, most serious first.
when: Run it before you share your app with real users, and again before a big change goes live.
items:
  - id: check/secrets-in-repo
  - id: check/open-database
  - id: check/no-gitignore
  - id: check/vulnerable-dependencies
  - id: check/no-backups
  - id: check/no-auth-payment-tests
  - id: check/no-error-tracking
  - id: check/no-privacy-policy
  - id: concept/authentication
    ask: Do people sign in through a proven sign-in service, not one you built yourself? Say yes if nobody signs in.
    severity: high
  - id: concept/domain-and-https
    ask: Does every page of your live app open with the lock in the address bar (https://)?
    severity: high
  - id: concept/payments
    ask: Have you paid once and refunded once on the live app? Say yes if the app takes no money.
    severity: high
  - id: concept/uptime-monitoring
    ask: Will you get a message within minutes if the app goes down?
    severity: low
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Go down this list before real people use your app. Each item is done, not done, or "not sure".

A critical or high item that is not done means "Not yet": fix it first. You also wait when you
are not sure about a critical item. Medium and low items never stop a launch. Fix them in your
first few weeks.

Ask your agent "Can I launch?" to run the list with you. It checks the code, asks you the rest,
and gives you a verdict with the fixes in order.
