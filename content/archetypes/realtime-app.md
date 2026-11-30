---
id: archetype/realtime-app
title: Realtime app
summary: An app where screens update live for everyone at once, like a team chat or a shared board.
example: A team chat or a shared task board
order: 8
match:
  - when: { live: [yes] }
    points: 8
    because: screens update live, like a chat or a shared board
  - when: { login: [one-role, roles] }
    points: 1
    because: people log in, so others can see who wrote what
  - when: { live: [no] }
    points: -3
    because: nothing needs to update live
stack_tiers:
  simplest:
    summary: A managed backend with live updates built in
    parts:
      - what: Managed database, sign-in and live updates
        examples: [vendor/supabase, vendor/firebase]
      - what: Hosting
        examples: [vendor/vercel, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  standard:
    summary: A full-stack framework, managed Postgres and a realtime service
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Managed Postgres
        examples: [vendor/neon, vendor/supabase]
      - what: Realtime service
        examples: [vendor/ably, vendor/pusher, vendor/liveblocks]
    monthly_cost: { min_usd: 25, max_usd: 150 }
  custom:
    summary: Your own servers that keep live connections open, only with a developer
    parts:
      - what: Live connection servers
        examples: [vendor/cloudflare-durable-objects, vendor/fly-io]
      - what: Managed Postgres
        examples: [vendor/neon]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 400 }
outgrow_signals:
  - So many messages flow that the realtime bill jumps each month
  - Live updates arrive late or out of order when many people are on
  - You need to keep and search years of messages
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A realtime app keeps a line open to every screen. When one person types or moves a card, the
others see it at once, without reloading the page.

## Trade-offs
Live updates feel great but cost more as people stay online. Let a realtime service handle the
open lines, and decide early who may see which room or board.
