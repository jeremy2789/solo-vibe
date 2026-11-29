---
id: concept/small-steps
title: Building in small steps
summary: Asking your agent for one small change at a time, checking it and saving it before the next.
stage: build
level: beginner
related: [concept/version-control, concept/specs, concept/testing-basics]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Building in small steps means asking for one change at a time. Look at the result, test it,
and save it in Git (a commit) before you ask for the next. A good step takes minutes, not
hours, and you can describe it in one sentence.

It is like climbing with a rope. Each step is clipped in, so a slip only drops you a little.

## Why it matters
Agents can change dozens of files in one go. When a big change breaks something, it is hard
to tell which part did it. Small, saved steps make every mistake easy to find and easy to undo.

## What goes wrong without it
You ask your agent to "add payments, user profiles and email alerts". It changes 40 files.
Login stops working. Nobody knows which change caused it, and undoing it throws away a day
of work.

## Your decision
How big is one step? Safe default: one feature or one fix per request. Ask the agent for a
short plan first. Then commit after each step that works. If a step goes wrong, go back to
the last commit instead of piling fixes on top.

The trade-off: small steps feel slower at first. They are usually faster by the end of the
week.

## Tell your agent
"Before you write code, break this task into small steps that can each be tested on their
own. Show me the list. Then do one step at a time, run the tests, and commit each working
step with a clear message before starting the next."
