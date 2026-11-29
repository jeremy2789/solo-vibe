---
id: concept/domain-and-https
title: Your web address and the padlock (domain and HTTPS)
summary: Your own web address, and the encryption that keeps what users send to it private.
stage: ship
level: beginner
related: [concept/deployment, concept/hosting]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A domain is your app's address on the web, like `example.com`. You rent it yearly from a
domain seller. DNS is the address book that points your domain at your host.

HTTPS is the padlock in the browser bar. It scrambles what passes between the user and your
app, so nobody in between can read passwords or card numbers. It is like a sealed envelope
instead of a postcard.

## Why it matters
Browsers warn people away from sites without HTTPS, and many features refuse to work without
it. Your own domain also builds trust and lets you move hosts without changing your address.

## What goes wrong without it
A login page runs without HTTPS. Someone on the same café wifi reads a user's password as it
is sent. Or the domain is registered on a team member's personal account. They leave, it
expires, and someone else buys it.

## Your decision
Which domain, and who owns it? Safe default: register the domain in an account you control,
with two-step login and auto-renew turned on. Use your host's free automatic HTTPS. Send every
plain HTTP visit to HTTPS.

## Tell your agent
"Check that this app uses HTTPS on every page and sends plain HTTP visits to HTTPS. Tell me
which DNS records I need to point my domain at the host, and how to check the HTTPS
certificate renews by itself."
