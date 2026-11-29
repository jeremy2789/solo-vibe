---
id: check/no-error-tracking
title: No error tracking or logs
severity: medium
stage: operate
detect:
  script: scripts/vibe-scan.js
concept: concept/error-tracking
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Your app has no tool that records errors or writes logs. When something breaks for a user, you
only hear about it if they tell you.

## Why it matters
Most users who hit an error leave without saying anything. You lose sign-ups and sales and do not
know why. Without a record of what went wrong, fixing a bug means guessing.

## How to fix
1. Add an error tracking service to the app, for both the server and the browser. Most have a
   free plan that is enough to start.
2. Make sure it never sends passwords, card numbers or other private data.
3. Turn on email or chat alerts for new errors.
4. If your host keeps logs, find where they are and how long they are kept.

The scanner looks for known error tracking and logging packages in your dependency files. If you
send errors another way, such as a script tag or your host's own logs, you can ignore this.

It stays quiet when it cannot know:

- A static site with no server code has no server to break, so it is skipped. Errors in the
  browser are still missed.
- Some full web frameworks keep their own error log or email you errors. The scanner counts them.
  Check that this log or email is turned on and that someone reads it.

## Tell your agent
"Add error tracking to this app for both server and browser errors, using a service with a free
plan. Make sure no passwords, tokens or personal data are sent. Then trigger a test error and show
me where I can see it."
