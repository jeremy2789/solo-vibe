---
id: archetype/content-site
title: Content site
summary: Many pages you write and update often, like a blog, docs or local news. Lots of readers, no logins.
example: A blog, a help center or a community news site
order: 2
match:
  - when: { users: [thousands] }
    points: 3
    because: you expect thousands of readers, like a busy blog or news site
  - when: { audience: [public] }
    points: 2
    because: it is for the public
  - when: { login: [none] }
    points: 2
    because: readers don't need to log in
  - when: { data: [public] }
    points: 2
    because: it only shows public information
  - when: { login: [one-role, roles] }
    points: -4
    because: people need to log in, which means member areas
  - when: { data: [personal, sensitive] }
    points: -3
    because: it keeps personal data, which needs a database
  - when: { money: [subscriptions, payouts] }
    points: -4
    because: it handles ongoing payments
  - when: { live: [yes] }
    points: -3
    because: things need to update live
  - when: { ai: [call-model, search-docs, acts] }
    points: -3
    because: it uses AI, which needs a server to keep your key safe
stack_tiers:
  simplest:
    summary: A hosted blog or site platform with a built-in editor
    parts:
      - what: Hosted blog platform
        examples: [vendor/ghost, vendor/wordpress-com]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: A content editor (headless CMS) feeding a static site framework
    parts:
      - what: Content editor (headless CMS)
        examples: [vendor/sanity, vendor/decap-cms]
      - what: Site framework
        examples: [vendor/astro, vendor/nextjs]
      - what: Static hosting
        examples: [vendor/cloudflare-pages, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  custom:
    summary: Pages built at the edge with your own content model, only with a developer
    parts:
      - what: Content editor (headless CMS)
        examples: [vendor/contentful, vendor/strapi]
      - what: Pages built at the edge
        examples: [vendor/cloudflare-workers, vendor/vercel]
    monthly_cost: { min_usd: 20, max_usd: 400 }
outgrow_signals:
  - Readers ask for member areas or saved settings
  - Each reader should see different pages
  - You want comments, likes or other things readers write
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A content site is a static site with an editor. You write and change pages in a simple editor,
and the site rebuilds itself. Readers get fast pages and never log in.

## Trade-offs
It stays cheap and safe even with lots of readers. Pick the editor with care, because moving
hundreds of pages to a new one later is slow work.
