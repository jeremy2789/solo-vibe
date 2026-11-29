---
id: concept/incidents
title: When things break (incidents)
summary: A calm plan for what to do when your app breaks or leaks data, written before it happens.
stage: operate
level: intermediate
related: [concept/logs, concept/backups, concept/uptime-monitoring, concept/error-tracking]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An incident is anything that hurts your users right now: the app is down, payments fail, or
data leaked. An incident plan (a runbook) is a short page of steps, in order. You follow it
instead of thinking straight while panicking.

It is like a fire drill. You plan the exits on a calm day, not during the fire.

## Why it matters
Every app has incidents. What decides the cost is how fast you notice, how calmly you act and
how clearly you tell users. A plan turns hours of panic into minutes of steps.

## What goes wrong without it
A bad update breaks login. In a rush, you ask your agent for a fix on the live app. The fix
breaks payments too. Users hear nothing for six hours, then leave angry reviews.

## Your decision
What is your plan? Safe default: one page in your repo with these steps. First, stop the harm:
roll back to the last working version, or turn the feature off. Second, tell users in plain
words what is wrong and when you will update them. Third, fix it on the test copy first.
Fourth, write down what happened and one change to stop it happening again. Blame the gap,
not the person.

If personal data leaked, many countries require you to report it within days. Get legal
advice fast.

## Tell your agent
"Write a one-page incident runbook for this app. Include how to roll back to the last working
version and how to restore the database from a backup. Add where to find logs and errors,
and a short message template to tell users what is happening."
