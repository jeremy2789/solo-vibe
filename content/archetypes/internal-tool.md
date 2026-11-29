---
id: archetype/internal-tool
title: Internal tool
summary: A simple app for you or your team, like a stock tracker, on a managed database with sign-in.
example: A stock tracker for a small shop
order: 3
match:
  - when: { audience: [just-me, my-team] }
    points: 4
    because: only you or your team use it
  - when: { users: [under-100] }
    points: 2
    because: fewer than 100 people use it at the same time
  - when: { login: [one-role, roles] }
    points: 1
    because: people log in
  - when: { maintainer: [me] }
    points: 1
    because: you will look after it yourself, so less to maintain helps
  - when: { audience: [public] }
    points: -5
    because: it is for the public, not just your team
  - when: { money: [subscriptions, payouts] }
    points: -4
    because: it handles customer payments
stack_tiers:
  simplest:
    summary: A no-code app on a spreadsheet-style database
    parts:
      - what: Database and app builder
        examples: [vendor/airtable, vendor/glide]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: A managed backend with sign-in, plus a simple screen
    parts:
      - what: Managed database and sign-in
        examples: [vendor/supabase, vendor/firebase]
      - what: Internal tool builder or a small web app
        examples: [vendor/retool, vendor/nextjs]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  custom:
    summary: A full web app with your own access rules, only with a developer
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Managed Postgres
        examples: [vendor/neon, vendor/supabase]
      - what: Hosting
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 100 }
monthly_cost: { min_usd: 0, max_usd: 50 }
outgrow_signals:
  - Many teams use it, each with its own rules
  - Access rules get complex (who can see which rows)
  - It must connect to many other systems
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An internal tool is a private app for people you know, like a shared notebook with a lock.
A managed backend (a service that runs the database and sign-in for you) does the hard parts.

## Trade-offs
It is quick to build and cheap to run. Because only your team uses it, small rough edges are
fine. It still needs sign-in and backups if it holds anything private.
