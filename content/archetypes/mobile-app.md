---
id: archetype/mobile-app
title: Mobile app
summary: An app people install from an app store, like a habit tracker, with a managed backend and push alerts.
example: A habit tracker with daily reminders
order: 9
match:
  - when: { phone: [app-store] }
    points: 10
    because: people get it from an app store
  - when: { phone: [offline] }
    points: 10
    because: it must work without a connection, which needs an app on the phone
  - when: { login: [one-role, roles] }
    points: 1
    because: people log in, so their data follows them to a new phone
  - when: { phone: [website] }
    points: -3
    because: people open it in a web browser
stack_tiers:
  simplest:
    summary: A no-code app builder on a managed backend
    parts:
      - what: No-code app builder
        examples: [vendor/flutterflow, vendor/glide]
      - what: Managed database and sign-in
        examples: [vendor/firebase, vendor/supabase]
    monthly_cost: { min_usd: 10, max_usd: 75 }
  standard:
    summary: One app for both phone types, a managed backend and push alerts
    parts:
      - what: Cross-platform app framework
        examples: [vendor/expo, vendor/flutter]
      - what: Managed database and sign-in
        examples: [vendor/supabase, vendor/firebase]
      - what: Push alerts
        examples: [vendor/onesignal, vendor/firebase]
    monthly_cost: { min_usd: 10, max_usd: 100 }
  custom:
    summary: Separate apps for each phone type and your own sync, only with a developer
    parts:
      - what: Native app tools
        examples: [vendor/swift, vendor/kotlin]
      - what: Hosting for the backend
        examples: [vendor/fly-io, vendor/render]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 400 }
outgrow_signals:
  - You need phone features the cross-platform tools can't reach
  - Changes made offline clash when the phone comes back online
  - Each app store review slows every fix you ship
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A mobile app lives on the phone's home screen. It can send reminders and work on a bus with no
signal. A managed backend keeps each person's data safe when they change phones.

## Trade-offs
App stores review every update, so fixes take days, not minutes. Both stores charge a yearly or
one-off fee. Start with one app for both phone types.
