---
id: concept/payments
title: Taking payments safely
summary: Letting a payment service handle card details, and making sure your app only gives access after money really arrives.
stage: ship
level: intermediate
related: [concept/testing-basics, concept/secrets, concept/security-checklist, concept/apis]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
To take money, you use a payment service. The customer types their card into the service's
own form, and the service tells your app when the money has arrived. That message is called
a webhook: the service calls your server to say "paid".

It is like a shop using a card machine from the bank. The shop never holds the card itself.

## Why it matters
Card details carry strict rules and big fines. A payment service takes on most of that. Your
job is to give access only when the service confirms payment, and to handle refunds, failed
payments and cancellations.

## What goes wrong without it
An app unlocks the paid plan when the user lands on the "thank you" page. Someone types that
page's address and gets the plan for free. Another app never checks that webhooks really come
from the payment service, so anyone can send a fake "paid" message.

## Your decision
Who handles the money? Safe default: a well-known payment service with its hosted checkout
page. Never store card numbers. Unlock features only from a checked webhook. Test the paths
for paid, failed, refunded and cancelled in the service's test mode before you go live.

Taxes, refunds and invoices have legal rules that differ by country. Ask an accountant or tax
professional before you charge real money.

## Tell your agent
"Show me how this app decides that a user has paid. Make sure it only unlocks features after
a webhook that is checked as coming from the payment service. Write tests for paid, failed,
refunded and cancelled payments using test mode. Never store card numbers."
