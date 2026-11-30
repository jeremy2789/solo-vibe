---
id: checklist/before-handoff
title: Before you hand it over
summary: What a developer or agency needs from you to take over your app safely.
when: Run it before a developer or agency starts work on your app, or before you step away from it.
items:
  - id: check/secrets-in-repo
  - id: check/no-gitignore
  - id: concept/developer-handoff
    ask: Is every account (hosting, domain, database, payments) in your name, with the developer added as a member?
    severity: high
  - id: check/single-environment
  - id: check/destructive-migration
  - id: concept/agents-md
    ask: Does the project have a rules file or readme that says how to run and test it?
    severity: medium
  - id: concept/testing-basics
    ask: Do the tests run with one command, and do they pass?
    severity: medium
  - id: concept/costs
    ask: Do you have a list of every paid service, what it costs each month and whose card pays?
    severity: medium
  - id: concept/architecture-decision-record
    ask: Are your big tech choices written down, each with its reason?
    severity: low
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A new developer should be able to run your app on day one, without guessing. They also need
access without you sharing your own passwords.

This list checks that the code is saved in one place, that no keys sit in it, and that the
basics are written down. Fix what you can before they start. Give them the rest as their first
task.

Keep the accounts in your name. Add the developer as a member, and remove them when the work
ends.
