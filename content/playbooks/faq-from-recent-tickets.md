---
id: playbook/faq-from-recent-tickets
title: FAQ from recent tickets
summary: Finds the questions customers ask most and drafts new or updated help page answers.
domain: domain/customer-support
role: Customer support agent or support team lead
task: Update help pages from recent questions
ladder_level: 2
inputs:
  - The last month of tickets, from your ticket tool or shared inbox
  - Your current help pages or FAQ
  - The policies the answers must follow (returns, delivery, accounts)
tools_needed:
  - An assistant your employer approves that can read your ticket tool and help pages
time_saved: 60 minutes per month
review: draft
last_reviewed: 2026-11-30
---
## When to use
Once a month, or after a launch that brings lots of new questions. This is AI level 2 (assist
with your files): the assistant needs your tickets and your current help pages side by side. Do
not use it to write or change policy. If an answer needs a new rule, ask the person who owns that
policy.

## Steps
1. Read the tickets. Group them by the question behind them.
2. Rank the questions by how often they came up. Keep the top ten.
3. For each, check the current help pages. Mark it as covered, unclear or missing.
4. For unclear or missing ones, draft a plain answer using only the policies you were given.
5. If an answer needs a fact or rule you do not have, write [CHECK: what is missing].
6. Never copy a customer's words or details into a help page.

## Output format
A table of the top questions:

| Question | Times asked | Status | Help page |
| --- | --- | --- | --- |

Status is covered, unclear or missing. Then, for each unclear or missing one, the question as a
heading and a draft answer under 100 words. Then a list called "Check before publishing" with
every [CHECK] item.

## Review checklist
- Every answer matches current policy, word for word where it matters.
- No answer promises a refund, deadline or exception you cannot give.
- No customer name, email or order detail is in any answer.
- The policy owner has approved any answer that touches money or law.
- Every [CHECK] item is resolved.

## Data rules
- Follow your employer's AI policy. Connect the assistant only if it is approved for customer
  data.
- Remove names, emails, phone numbers, addresses and order numbers before you paste any ticket.
- Never paste card numbers, passwords, ID documents or confidential contracts.

## Tell your agent
"Help me find the questions customers ask most and draft help page answers. You draft; I decide
what is published.

First ask me for three things: the last month of tickets, my current help pages or FAQ, and the
policies the answers must follow. Wait until you have all three.

Before I share anything, remind me of the data rules. Follow my employer's AI policy. Remove names,
emails, phone numbers, addresses and order numbers from tickets. Never share card numbers,
passwords, ID documents or confidential contracts.

Then group the tickets by the question behind them. Rank the questions by how often they came up
and keep the top ten. For each, check my help pages and mark it as covered, unclear or missing.
For unclear or missing ones, draft a plain answer under 100 words, using only the policies I gave
you. If an answer needs a fact or rule I did not give, write [CHECK: what is missing]. Never copy
a customer's words or details into an answer. Never invent a policy.

Give me a table with the columns Question, Times asked, Status and Help page. Then, for each
unclear or missing question, the question as a heading and the draft answer. Then a list called
Check before publishing with every [CHECK] item.

End by telling me to check every answer against current policy. Anything about money or law needs
the policy owner's approval. Tell me to resolve every [CHECK] item, and only then publish."

## Last step: human check
You own the help pages. Check each answer against policy, get sign-off where money or law is
involved, and publish it yourself.
