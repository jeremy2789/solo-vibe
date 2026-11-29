---
id: archetype/automation
title: Automation
summary: A workflow that moves data between tools you already use, like a form to a spreadsheet to an email.
example: A form that adds a row to a spreadsheet and emails the team
order: 2
match:
  - when: { connects: [email, calendar, payments, crm, spreadsheets, other] }
    points: 3
    because: it moves data between tools you already use
  - when: { login: [none] }
    points: 2
    because: nobody needs to log in to it
  - when: { audience: [just-me, my-team] }
    points: 2
    because: it runs for you or your team
  - when: { ai: [acts] }
    points: 2
    because: the AI does steps on its own as part of a workflow
  - when: { live: [yes] }
    points: -3
    because: people need screens that update live
  - when: { login: [roles] }
    points: -4
    because: people need their own accounts and roles
  - when: { audience: [public] }
    points: -2
    because: the public will use it directly
stack_tiers:
  simplest:
    summary: A no-code workflow tool that connects your apps
    parts:
      - what: Workflow tool
        examples: [vendor/zapier, vendor/make]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: Small scheduled functions in Git, with keys kept as secrets
    parts:
      - what: Scheduled functions
        examples: [vendor/github-actions, vendor/cloudflare-workers]
      - what: Error alerts
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 0, max_usd: 20 }
  custom:
    summary: A self-hosted workflow server, only with a developer
    parts:
      - what: Self-hosted workflow tool
        examples: [vendor/n8n]
      - what: Hosting
        examples: [vendor/render, vendor/fly-io]
    monthly_cost: { min_usd: 5, max_usd: 50 }
monthly_cost: { min_usd: 0, max_usd: 30 }
outgrow_signals:
  - The workflow has many branches and nobody can follow it
  - People want a screen to see or change the data
  - The tool's bill grows with every run
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An automation is a chain of steps that runs by itself: when this happens, do that. Think of a
helper who copies each new order into a sheet and emails the team.

## Trade-offs
It is fast to build and needs no app of its own. When the logic grows, it gets hard to follow
and test. That is the sign to move to a real app.
