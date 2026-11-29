---
id: concept/hosting
title: Where your app runs (hosting)
summary: The computers on the internet that run your app for you, and the trade-offs between kinds of hosts.
stage: system-design
level: beginner
related: [concept/deployment, concept/environments, concept/costs]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Hosting means renting computers on the internet to run your app all day. You do not see the
machines. You send your code, and the host runs it.

It is like renting a shop. Some landlords handle cleaning, locks and repairs for you. Others
give you an empty room and the keys.

## Why it matters
Your host affects cost, speed, how hard it is to put changes live, and how much you must look
after. A good fit lets you spend your time on the app instead of on servers.

## What goes wrong without it
Someone rents a bare server because it is cheap. They never install security updates. A year
later it is hacked and used to send spam, and the host shuts it down.

Going the other way has costs too. Some easy hosts get expensive once you have many users.

## Your decision
What kind of host? Safe default: a managed platform that deploys from Git, gives you free
test copies, and handles HTTPS and updates for you. Pick one in the region where most of your
users live. Move to more control only when you have a clear reason.

## Tell your agent
"Tell me where this app is hosted and what the host takes care of for me, like updates,
HTTPS and backups. Then list what I must look after myself, and the rough monthly cost at
10 times my current users."
