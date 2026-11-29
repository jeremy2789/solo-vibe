---
id: concept/data-sensitivity
title: How private your data is (data sensitivity)
summary: Sorting your app's data by how much harm a leak would cause, so you protect the most sensitive parts most.
stage: requirements
level: beginner
related: [concept/privacy-basics, concept/security-checklist, concept/authorization, concept/backups]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Not all data is equal. A list of dog names is low risk. Email addresses are personal. Health
notes, payment details, ID numbers and anything about children are highly sensitive. Data
sensitivity means sorting your data by how much harm a leak would cause.

It is like the difference between a shed and a bank vault. Both have locks, but not the same
locks.

## Why it matters
The more sensitive the data, the stronger the protection, and the more laws apply. Knowing
early lets you design for it, or choose not to store it at all.

## What goes wrong without it
A therapy booking app stores session notes in the same open table as the public profiles. A
leak is a disaster for clients, and can bring fines and lawsuits for the owner.

## Your decision
What is the most sensitive data you will hold? Safe default: list every kind of data and mark
it low, personal or sensitive. Do not store sensitive data you can avoid. Let a payment
service hold card numbers, so you never see them.

If you will hold health, money or children's data, get a professional review of your design
and legal duties before launch. The rules differ by country and can be strict.

## Tell your agent
"List every kind of data this app stores or plans to store. Mark each one as low, personal or
sensitive, and say why. For anything sensitive, tell me how it is protected today and whether
we could avoid storing it."
