---
id: concept/architecture-decision-record
title: Writing down big choices (architecture decision record)
summary: A short note that records a big technical choice, why you made it and what you gave up.
stage: system-design
level: intermediate
related: [concept/managed-services, concept/agents-md, concept/developer-handoff]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An architecture decision record (ADR) is a short note about one big choice. Which database?
Which host? Rent login or build it? It says what you chose, why, and what you gave up. Each
note is a page or less, saved in your project.

It is like notes in the margin of a family recipe. Years later, you know why it has extra salt.

## Why it matters
You will forget why you chose things. So will your agent, which starts fresh each session. A
record stops you from re-arguing old choices. It also helps a developer you hire later.

## What goes wrong without it
Six months in, a new agent session suggests moving to a different database "for speed". You
cannot remember why you picked the first one. You switch, and only then remember: the old one
was the only option your host backed up for free.

## Your decision
Will you keep decision records? Safe default: yes, for any choice that would take more than a
day to undo. Keep them in a `docs/decisions/` folder in your repo. Use four headings: the
situation, the choice, the reasons, and what you gave up. Add a line on when to look again.

## Tell your agent
"Write a short decision record for the choice we made about [topic]. Use four headings: the
situation, the choice, the reasons, and what we gave up. Add when we should look at it again.
Save it in docs/decisions/ and keep it under one page."
