---
id: checklist/monthly-maintenance
title: Monthly upkeep
summary: A short monthly routine that keeps a live app safe, cheap and running.
when: Run it once a month while your app is live. Put a reminder in your calendar.
items:
  - id: check/vulnerable-dependencies
  - id: check/no-backups
  - id: check/no-error-tracking
  - id: concept/domain-and-https
    ask: Is your domain name set to renew on its own, with a card that still works?
    severity: high
  - id: concept/uptime-monitoring
    ask: Does your downtime alert still reach you, and did you look at this month's alerts?
    severity: medium
  - id: concept/costs
    ask: Did you check this month's bills, and are they close to what you expected?
    severity: medium
  - id: concept/dependency-updates
    ask: Did you update old packages this month, one at a time, with the tests passing after each?
    severity: low
  - id: concept/incidents
    ask: If something broke this month, did you write down what happened and what you changed?
    severity: low
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A live app needs a little care, like a car. Once a month, spend half an hour on this list.

Check for packages with known holes, test that a backup restores, and read your error reports.
Then look at the bills and the domain renewal. Small problems found early stay cheap to fix.
