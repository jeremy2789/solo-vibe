---
id: concept/data-model
title: The shape of your data (data model)
summary: The plan for what your app stores, how the pieces link together, and who owns each piece.
stage: build
level: intermediate
related: [concept/database, concept/migrations, concept/authorization]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
A data model is the plan for your data. What things does the app store? Users, projects,
invoices. What does each one hold? How do they link? An invoice belongs to one customer, and a
customer has many invoices.

It is like the layout of a filing cabinet: which drawers, which folders, and what goes in each.

## Why it matters
Your data model is hard to change later, because real data is already stored in it. A clear
model makes features easier to build. It also makes access rules possible, because every row
knows who owns it.

## What goes wrong without it
An agent stores the customer's name as text on each invoice, with no link to a customer
record. When a customer changes their name, old invoices show the old one. Worse, nothing
says who owns an invoice, so there is no safe way to show each user only their own.

## Your decision
What are the main things your app stores? Safe default: list them before you build. Give each
one an owner, usually a user or a team. Link records with IDs instead of copying text. Keep it
small, and add fields when a feature needs them.

## Tell your agent
"Draw the data model for this app as a simple list: each table, its main fields, how tables
link, and who owns each row. Point out any data that is copied instead of linked, and any
table where we cannot tell who owns a row."
