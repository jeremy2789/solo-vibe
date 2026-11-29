---
id: check/no-privacy-policy
title: Personal data without a privacy policy
severity: medium
stage: ship
detect:
  script: scripts/vibe-scan.js
concept: concept/privacy-basics
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Your app collects personal data, such as email addresses, passwords or phone numbers. But it has
no privacy policy page that tells people what you keep and why.

## Why it matters
In many places the law requires a privacy policy as soon as you collect personal data. Without
one you can be fined, app stores and payment services can turn you down, and users trust you less.

## How to fix
1. Write down what personal data you collect, why, where it is kept and who else sees it (for
   example your email or payment service).
2. Turn that into a plain privacy policy page, and link it from every sign-up form and the footer.
3. Say how people can ask you to delete their data.
4. If you use tracking cookies or have users in the EU or UK, ask for consent before you set them.

The scanner counts any page that mentions "privacy" as a policy, and an email, password or phone
field, or login code, as personal data. It cannot judge whether your policy is complete.

## Tell your agent
"List every piece of personal data this app collects, where it is stored and which outside
services receive it. Then draft a plain-language privacy policy page from that list. Link it from
the sign-up form and footer, and mark the parts I must check with a lawyer."
