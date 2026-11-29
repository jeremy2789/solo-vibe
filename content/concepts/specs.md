---
id: concept/specs
title: Describing what to build (specs)
summary: A short written plan for one feature that says what it does, what it must not do, and how you will check it.
stage: build
level: beginner
related: [concept/user-stories, concept/small-steps, concept/agents-md]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A spec (short for specification) is a short written plan for one feature. It says what the
feature does, what it must not do, and how you will know it works. Half a page is often
enough.

It is like a drawing for a builder. "A shelf" could mean anything. A drawing with sizes gets
you the shelf you wanted.

## Why it matters
Agents fill gaps with guesses. A spec removes the guessing, so you get what you meant the
first time. It also gives you a list to check the result against.

## What goes wrong without it
You ask for "a way to invite team members". The agent builds invites that never expire and
lets any member invite anyone, including as an admin. It works, but it is a security hole.

## Your decision
Will you write a spec before each feature? Safe default: yes, for anything that touches data,
money or access. Use four short parts: the goal, what the user does step by step, the rules
and limits, and "done when" checks. Small fixes can skip it.

## Tell your agent
"Before building this feature, write a short spec. Include the goal, the steps the user
takes, the rules and limits, and how we check it is done. Ask me about anything unclear. Wait for my
yes before you write code."
