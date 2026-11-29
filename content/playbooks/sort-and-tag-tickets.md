---
id: playbook/sort-and-tag-tickets
title: Sort and tag new tickets
summary: Suggests a tag and a priority for each new ticket, then applies them only after you approve.
domain: domain/customer-support
role: Customer support agent or support team lead
task: Sort and tag new tickets
ladder_level: 4
inputs:
  - The new, untagged tickets in your ticket tool
  - Your list of tags, with one line on what each means
  - Your priority rules (what is urgent, normal or low)
tools_needed:
  - An agent your employer approves that can read and tag tickets in your ticket tool
time_saved: 20 minutes per day
review: draft
last_reviewed: 2026-11-30
---
## When to use
Each morning, or whenever new tickets pile up. This is AI level 4 (agent that acts): the agent
changes tags in your ticket tool, so you approve the list before it saves anything. Start with
suggestions only for a week. Do not let it reply to, close, merge or delete tickets.

## Steps
1. Read your tag list and priority rules.
2. Read each new ticket. Pick one tag from your list. Never make up a new tag.
3. Pick a priority using your rules. Safety, legal threats and outages are always urgent.
4. If a ticket fits no tag, or you are unsure, mark it "needs a person".
5. Show the full list and wait for approval. Change nothing yet.
6. After approval, apply only the approved tags and priorities. Report what changed.

## Output format
A table, one row per ticket:

| Ticket number | Short summary | Tag | Priority | Why |
| --- | --- | --- | --- | --- |

Keep each summary under 12 words, with no customer names. Then a list called "Needs a person".
After you approve, a short report: how many tickets were tagged and any that failed.

## Review checklist
- Every tag comes from your list.
- Every urgent ticket is marked urgent.
- Tickets about refunds, account closures or legal matters go to "needs a person".
- Nothing was replied to, closed, merged or deleted.

## Data rules
- Follow your employer's AI policy. Connect the agent only if it is approved for customer data.
- Give the agent only the access it needs: read and tag, nothing more.
- Never paste or share card numbers, passwords, ID documents, customer personal data or
  confidential contracts with an unapproved tool.

## Tell your agent
"Help me sort and tag new support tickets. You suggest; I approve before anything changes.

First ask me for three things: the new tickets, my list of tags with one line on what each
means, and my priority rules. Wait until you have all three.

Before you start, remind me of the data rules. Follow my employer's AI policy, and only use a tool
approved for customer data. Give you read and tag access and nothing more. Never share card
numbers, passwords, ID documents, customer personal data or confidential contracts with an
unapproved tool.

Then read each ticket. Pick one tag from my list and never make up a new one. Pick a priority using
my rules. Safety, legal threats and outages are always urgent. If a ticket fits no tag, or you are
unsure, mark it needs a person. Do the same for a refund, an account closure or a legal matter.
Never reply to, close, merge or delete a ticket.

Show me a table with one row per ticket and the columns Ticket number, Short summary, Tag,
Priority and Why. Keep each summary under 12 words, with no customer names. Then a list called
Needs a person. Change nothing until I approve. After I approve, apply only the approved tags and
priorities, and report how many tickets were tagged and any that failed.

End by telling me to check the urgent tickets and the needs a person list myself. Tell me to spot
check a few tags in the ticket tool."

## Last step: human check
You own the queue. Check the urgent tickets and the "needs a person" list yourself, spot check a
few tags, and fix any that are wrong.
