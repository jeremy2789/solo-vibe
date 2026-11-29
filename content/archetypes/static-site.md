---
id: archetype/static-site
title: Static site
summary: Pages that look the same for everyone, like a portfolio or a landing page. No logins and no stored data.
example: A portfolio or a landing page with a sign-up form
order: 1
match:
  - when: { login: [none] }
    points: 3
    because: nobody needs to log in
  - when: { data: [public] }
    points: 2
    because: it only shows public information
  - when: { money: [none, one-off] }
    points: 1
    because: it takes no payments, or one-off payments through a payment link
  - when: { audience: [public] }
    points: 1
    because: it is for the public
  - when: { login: [one-role, roles] }
    points: -6
    because: people need to log in, which a static site can't do on its own
  - when: { data: [personal, sensitive] }
    points: -4
    because: it keeps personal data, which needs a database
  - when: { money: [subscriptions, payouts] }
    points: -5
    because: it handles ongoing payments
  - when: { live: [yes] }
    points: -4
    because: things need to update live
  - when: { ai: [call-model, search-docs, acts] }
    points: -3
    because: it uses AI, which needs a server to keep your key safe
stack_tiers:
  simplest:
    summary: A site builder or static hosting, plus a form service
    parts:
      - what: Static hosting
        examples: [vendor/netlify, vendor/github-pages]
      - what: Form service
        examples: [vendor/formspree, vendor/tally]
    monthly_cost: { min_usd: 0, max_usd: 10 }
  standard:
    summary: A static site framework in Git, deployed on each change
    parts:
      - what: Site framework
        examples: [vendor/astro]
      - what: Static hosting
        examples: [vendor/cloudflare-pages, vendor/netlify]
      - what: Form service
        examples: [vendor/formspree]
    monthly_cost: { min_usd: 0, max_usd: 20 }
  custom:
    summary: A hand-built site with your own build steps, only with a developer
    parts:
      - what: Site framework and build scripts
        examples: [vendor/astro, vendor/nextjs]
      - what: Hosting at the edge
        examples: [vendor/cloudflare-pages]
    monthly_cost: { min_usd: 0, max_usd: 50 }
monthly_cost: { min_usd: 0, max_usd: 20 }
outgrow_signals:
  - People ask to log in or save things
  - You need to store data, not just show it
  - You copy the same change into many pages by hand every week
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A static site is a set of finished pages, like a printed brochure on the web. Everyone sees the
same thing. There is no database to hack and almost nothing to look after.

## Trade-offs
It is the cheapest and safest shape. It can't remember who people are or save what they type,
except through a form service that emails you.
