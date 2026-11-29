---
id: concept/apis
title: How programs talk to each other (APIs)
summary: The doors one program opens so other programs can ask it for data or ask it to do something.
stage: build
level: intermediate
related: [concept/frontend-backend, concept/authorization, concept/secrets]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An API (application programming interface) is a set of doors one program opens to others.
Your front end asks your back end, "give me this user's orders", through an API. Your back
end asks a payment or email service to do something, through their API.

It is like a takeaway counter. You do not walk into the kitchen. You order from a menu, and
food comes back.

## Why it matters
Your own API is public, even if nobody links to it. Anyone can call it directly, without your
pages. So every door must check who is asking and what they may do. Outside APIs need keys,
which must stay secret.

## What goes wrong without it
An agent adds a door called "delete user" for the admin page. It does not check who is
calling. Someone finds it in the browser tools and deletes accounts one by one.

Outside APIs can also fail or slow down. If your app does not plan for that, one slow service
freezes your checkout.

## Your decision
Which doors does your app open? Safe default: every API door checks login and access rules on
the server. Limit how often one person can call it (rate limiting). Keep outside API keys on
the server only. Set a time limit on calls to outside services and show a friendly error.

## Tell your agent
"List every API route in this app. For each, tell me what it does, whether it needs a login,
what access rule it checks, and whether it has a rate limit. Mark any route that changes or
deletes data without checking who is asking."
