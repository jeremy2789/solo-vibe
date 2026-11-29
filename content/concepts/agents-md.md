---
id: concept/agents-md
title: Rules for your agent (AGENTS.md)
summary: A file in your project that tells every AI agent your rules, so you do not repeat them each session.
stage: setup
level: beginner
related: [concept/specs, concept/small-steps, concept/version-control]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
AI agents forget everything between sessions. A rules file fixes that. It is a plain text file
in your project, often called `AGENTS.md`, that the agent reads first. It says what the app is,
how to run it, how to test it, and what never to do.

It is like the note you leave for a house sitter: where things are, and what not to touch.

## Why it matters
Without it, you repeat the same rules every time, and you will sometimes forget. With it,
every agent, and every developer you hire, starts with the same ground rules.

## What goes wrong without it
You told the agent last week to never touch the live database. Today it is a new session. It
does not know, and it runs a "quick fix" on live data.

## Your decision
What are your non-negotiable rules? Safe default: a short file, under one page. Say what the app
does, how to run and test it, and where secrets live. End with a "never" list. For example: never
commit secrets, never touch live data, never delete files without asking.

Keep it short. Agents follow a few clear rules better than many long ones. Update it whenever
you correct the agent twice about the same thing.

## Tell your agent
"Create an AGENTS.md file for this project. Include what the app does, how to run it, how to
run the tests, where secrets are kept, and a short 'never do' list. Keep it under one page and
show it to me before saving."
