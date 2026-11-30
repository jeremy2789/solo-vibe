---
id: checklist/security
title: Security basics
summary: The basic locks every app with real users needs, for keys, data, sign-in and updates.
when: Run it before launch, after you add sign-in or payments, and every few months.
items:
  - id: check/secrets-in-repo
  - id: check/open-database
  - id: concept/authentication
    ask: Do people sign in through a proven sign-in service, not one you built yourself? Say yes if nobody signs in.
    severity: high
  - id: check/no-auth-payment-tests
  - id: check/vulnerable-dependencies
  - id: check/no-gitignore
  - id: concept/logs
    ask: Do your logs leave out passwords, keys and card numbers?
    severity: high
  - id: concept/data-sensitivity
    ask: Do you know which data in your app is personal or sensitive, and where it is kept?
    severity: medium
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Most break-ins at small apps are not clever. A key left in the code, a database anyone can
read, or an old package with a known hole is enough.

This list covers those basics. Each item points to a card that says how to tell and how to fix
it. Do the critical items first.

Passing it does not make your app safe from everything. If you hold health data, money or
children's data, have a security professional look too.
