---
id: archetype/standard-web-app
title: Standard web app
summary: A public app where people log in and save things, like a booking app, on a managed database.
example: A booking app for a hair salon
order: 5
match:
  - when: { audience: [public] }
    points: 2
    because: it is for the public
  - when: { login: [one-role, roles] }
    points: 2
    because: people log in
  - when: { data: [personal, sensitive] }
    points: 1
    because: it keeps personal data
  - when: { money: [one-off] }
    points: 2
    because: it takes one-off payments, like bookings
  - when: { users: [hundreds, thousands] }
    points: 1
    because: hundreds of people or more use it at the same time
  - when: { money: [payouts] }
    points: -2
    because: it pays money out to other people
stack_tiers:
  simplest:
    summary: A managed backend with sign-in, and a hosted front end
    parts:
      - what: Managed database and sign-in
        examples: [vendor/supabase, vendor/firebase]
      - what: Hosting
        examples: [vendor/vercel, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  standard:
    summary: A full-stack framework, managed Postgres and a sign-in service
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Managed Postgres
        examples: [vendor/neon, vendor/supabase]
      - what: Sign-in service
        examples: [vendor/clerk, vendor/supabase]
      - what: Hosting
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 100 }
  custom:
    summary: Your own servers and background workers, only with a developer
    parts:
      - what: Hosting for apps and workers
        examples: [vendor/fly-io, vendor/render]
      - what: Managed Postgres
        examples: [vendor/neon]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 300 }
monthly_cost: { min_usd: 0, max_usd: 100 }
outgrow_signals:
  - Slow jobs (reports, imports) make pages hang
  - Traffic is so high that the bill or speed becomes a problem
  - You need features the managed services can't do
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A standard web app is a website with a memory. People sign up, log in and save things, such as
a booking. A managed database and sign-in service hold the data and keep the doors locked.

## Trade-offs
This shape fits most first products and has lots of help online. You now hold other people's
data, so sign-in, access rules and backups matter from day one.
