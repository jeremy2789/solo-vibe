---
id: concept/uptime-monitoring
title: Knowing when it is down (uptime monitoring)
summary: A service that visits your app every few minutes and alerts you if it does not answer.
stage: operate
level: beginner
related: [concept/error-tracking, concept/incidents, concept/non-functional-needs]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Uptime monitoring is a robot that visits your app every few minutes from outside. If the app
does not answer, or answers with an error, it sends you an alert. Uptime is the share of time
your app works, like 99.9 percent.

It is like a neighbour who glances at your shop each morning and calls you if the lights are
off.

## Why it matters
Apps go down for ordinary reasons: an expired domain, a full disk, a service outage, a bad
update. Error tracking only sees errors inside a running app. If the whole app is down, only
an outside check notices.

## What goes wrong without it
Your domain fails to renew on Friday night. The app is unreachable all weekend. You find out
on Monday from an angry email, after a weekend of lost sign-ups.

## Your decision
Will you add an uptime check? Safe default: yes, before launch. Use a monitoring service that
checks your main page and one key action, like the login page, every five minutes. Send alerts
to your phone. Many have a free plan. Add a simple status page if customers depend on you.

The trade-off: alerts at night can be stressful. Pick which alerts wake you and which wait for
morning.

## Tell your agent
"Add a simple health check page to this app that confirms the app and the database are
working. Then tell me which pages an outside uptime monitor should check, how often, and what
should count as down."
