---
id: archetype/subscription-saas
title: Subscription app (SaaS)
summary: An online tool people pay for every month, with accounts for each customer and payment emails.
example: A reporting tool small firms pay for each month
order: 6
match:
  - when: { money: [subscriptions] }
    points: 6
    because: people pay a monthly fee
  - when: { login: [roles] }
    points: 2
    because: there are different roles, such as admin and customer
  - when: { audience: [public] }
    points: 1
    because: it is for the public
  - when: { money: [none] }
    points: -3
    because: it takes no payments
stack_tiers:
  simplest:
    summary: A managed backend with sign-in, plus a hosted payment page
    parts:
      - what: Managed database and sign-in
        examples: [vendor/supabase, vendor/firebase]
      - what: Subscriptions
        examples: [vendor/stripe, vendor/paddle]
      - what: Emails from your app
        examples: [vendor/resend, vendor/postmark]
    monthly_cost: { min_usd: 0, max_usd: 75 }
  standard:
    summary: A full-stack framework with each customer's data kept apart (multi-tenant)
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Managed Postgres
        examples: [vendor/neon, vendor/supabase]
      - what: Sign-in service
        examples: [vendor/clerk, vendor/auth0]
      - what: Subscriptions
        examples: [vendor/stripe, vendor/paddle]
      - what: Emails from your app
        examples: [vendor/resend, vendor/postmark]
    monthly_cost: { min_usd: 25, max_usd: 150 }
  custom:
    summary: Your own billing logic, audit logs and company sign-in, only with a developer
    parts:
      - what: Company single sign-on
        examples: [vendor/auth0]
      - what: Hosting for apps and workers
        examples: [vendor/fly-io, vendor/render]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 100, max_usd: 500 }
monthly_cost: { min_usd: 0, max_usd: 150 }
outgrow_signals:
  - Big customers ask for company sign-in (SSO) or audit logs
  - Customers ask where their data is stored
  - Billing has so many special cases that the payment tool can't express them
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A subscription app is a web app with a till. Each customer gets their own space, and a payment
service bills them every month. One customer must never see another customer's data.

## Trade-offs
Recurring payments mean failed cards, refunds and receipts. Let a payment service handle them.
Keeping each customer's data apart is the part most worth getting checked.
