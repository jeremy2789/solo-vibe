---
id: concept/developer-handoff
title: Bringing in a developer (developer handoff)
summary: Getting your project ready so a hired developer can understand it, judge it and work on it fast.
stage: evolve
level: intermediate
related: [concept/architecture-decision-record, concept/agents-md, concept/tech-debt, concept/security-checklist]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
At some point you may hire a developer: to review security, fix something hard, or take over.
A handoff is getting your project ready for them. It is like leaving a house with the keys,
the manuals and a note about the leaky tap.

## Why it matters
Developers are paid by the hour. If they spend days working out how your app runs, that is
your money. A clean handoff also gets you an honest review, because they can see the whole
picture quickly.

## What goes wrong without it
A developer is hired to add one feature. Nobody can tell them where the secrets live, how to
run the tests, or which database is live. They spend a week on detective work and send a big
bill. Or you cannot give them access without sharing your own password.

## Your decision
When will you bring in a developer, and what will you hand over? Safe default: get a review
before you launch anything that handles money, health or children's data. Have these
ready:

- The code in a shared repo.
- An up-to-date AGENTS.md or README.
- Your decision records and a list of known shortcuts.
- Every outside service, and who owns each account.

Give them their own accounts with only the access they need. Never share your passwords. You
stay the owner of the code, the domain and every account.

## Tell your agent
"Prepare this project for a developer to review. Update the README with how to run, test and
deploy it. List every outside service and account it uses, without any secret values. Add a
list of known problems and shortcuts. Show me the result before saving."
