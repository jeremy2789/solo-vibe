---
id: level/scheduled-agent
title: Scheduled agent
order: 5
what_it_is: It runs by itself on a schedule or when something happens.
good_for: Stable, frequent, low-risk tasks
example: Every Monday, email the team last week's order summary
tools: [vendor/zapier, vendor/make, vendor/n8n, vendor/chatgpt]
risks:
  - Mistakes can run for weeks before anyone notices, so check a sample each week
  - Keep it to tasks where a wrong result is cheap and easy to undo
review: draft
last_reviewed: 2026-11-30
---
## In plain words
You set the task to run on its own, like an alarm clock. Use it only when the task is stable and a mistake does little harm.
