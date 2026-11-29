---
id: concept/error-tracking
title: Error tracking (knowing when it breaks)
summary: A service that tells you when your app crashes for a real user, with the details needed to fix it.
stage: operate
level: beginner
related: [concept/logs, concept/uptime-monitoring, concept/incidents]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Error tracking catches crashes and errors while real people use your app. It sends you an
alert with what went wrong, on which page, and how often. It is like a smoke alarm. It does
not stop the fire, but you hear about it in time.

## Why it matters
Most users do not report bugs. They leave. Without error tracking, you find out about a
broken sign-up page days later, from a sales report that looks wrong.

## What goes wrong without it
A change breaks the checkout button on phones. Desktop works fine, so you never notice. For a
week, every phone user who tries to pay sees an error. You lose those sales and do not know
why.

## Your decision
Will you add error tracking before launch? Safe default: yes. Add an error tracking service
to both the browser part and the server part of your app. Send alerts to your email or phone.
Most have a free plan for small apps.

The trade-off: error reports can include personal data, such as email addresses. Turn on the
setting that hides personal data, and mention the service in your privacy policy.

## Tell your agent
"Check whether this app reports errors anywhere I can see them. If not, add error tracking to
the front end and the back end. Hide personal data in the reports. Then cause a test error so
I can see an alert arrive."
