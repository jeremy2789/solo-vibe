---
id: decision/choose-stack-tier
title: How much to run yourself (stack tier)
stage: system-design
question: Once you know the shape of your system, how much of it do you want to build and run yourself?
options:
  - name: Simplest
    good_for: First versions and solo builders who want the least to look after
    watch_out: Managed services can get pricey as you grow, and you work within their limits
  - name: Standard
    good_for: Products you plan to grow, built with an agent and a common web framework
    watch_out: More parts to update and watch than the simplest tier
  - name: Custom
    good_for: Special needs, with a developer who will look after it
    watch_out: Costs more to build and run, and you can't maintain it alone
criteria:
  - Who will look after it in a year
  - How much time you can spend on upkeep each month
  - Your monthly budget
safe_default: Simplest. Move up a tier only when you hit one of the outgrow signs for your shape.
revisit_when:
  - You hit an outgrow sign for your system shape
  - A developer joins and will own the system
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Every system shape comes in three tiers. Simplest uses managed services (someone else runs the
servers). Standard adds a common web framework you control. Custom is for special needs and
needs a developer.
