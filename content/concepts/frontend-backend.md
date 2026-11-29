---
id: concept/frontend-backend
title: Front end and back end
summary: The part of your app people see and click (front end), and the part that stores data and does the work (back end).
stage: system-design
level: beginner
related: [concept/apis, concept/database, concept/hosting]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
The front end is what people see: pages, buttons and forms in their browser or phone. The back
end runs on a server you control. It saves data, checks passwords and talks to other services.

Think of a restaurant. The dining room is the front end. The kitchen is the back end.
Customers never walk into the kitchen.

## Why it matters
Anything in the front end can be read and changed by the user. So secrets, prices and access
rules must live in the back end. Knowing the split helps you see where a rule must go.

## What goes wrong without it
A shop checks the discount code in the browser. Someone opens the browser tools, changes the
price to zero and places an order. The back end trusts it, because nobody told it to check.

## Your decision
Does your app need its own back end? Safe default: if it stores user data, takes payments or
uses secret keys, yes. A managed back end service can count as one, as long as its access rules
are turned on. A simple site with no logins or data may need only a front end.

The trade-off: a back end means one more thing to run and pay for. A managed service keeps
that work small.

## Tell your agent
"Explain which parts of this app run in the browser and which run on a server. List any
secret keys, prices or access checks that live in the browser, and suggest how to move them
to the back end."
