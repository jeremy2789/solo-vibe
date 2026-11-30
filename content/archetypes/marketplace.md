---
id: archetype/marketplace
title: Marketplace
summary: An app that brings buyers and sellers together, like tutors and students, and pays sellers their share.
example: A site where students book and pay local tutors
order: 10
match:
  - when: { money: [payouts] }
    points: 6
    because: it pays money out to sellers or other people
  - when: { login: [roles] }
    points: 2
    because: buyers and sellers see different things
  - when: { audience: [public] }
    points: 1
    because: it is for the public
  - when: { money: [none] }
    points: -3
    because: it takes no payments
  - when: { audience: [just-me, my-team] }
    points: -4
    because: only you or your team use it, so there are no buyers or sellers
stack_tiers:
  simplest:
    summary: A ready-made marketplace builder with payments built in
    parts:
      - what: Marketplace builder
        examples: [vendor/sharetribe]
    monthly_cost: { min_usd: 40, max_usd: 300 }
  standard:
    summary: A full-stack framework with split payouts, search and a way to report bad listings
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/rails]
      - what: Managed Postgres and sign-in
        examples: [vendor/supabase, vendor/neon]
      - what: Split payments and payouts
        examples: [vendor/stripe-connect]
      - what: Search
        examples: [vendor/algolia, vendor/meilisearch]
    monthly_cost: { min_usd: 50, max_usd: 250 }
  custom:
    summary: Your own fraud checks, dispute handling and search, only with a developer
    parts:
      - what: Hosting for apps and workers
        examples: [vendor/fly-io, vendor/render]
      - what: Search
        examples: [vendor/meilisearch]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 200, max_usd: 1000 }
outgrow_signals:
  - Fake sellers or stolen cards cost you money each week
  - Disputes between buyers and sellers take hours of your time
  - Search gets slow or poor as listings grow
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A marketplace is a shop where other people sell. Buyers pay you, you keep a share, and the
rest goes to the seller. You also judge who may sell and step in when things go wrong.

## Trade-offs
Paying other people brings identity checks, tax forms and refunds. Let a payment service handle
payouts. Plan from day one how people report bad sellers or listings.
