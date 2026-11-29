---
id: playbook/daily-ticket-digest
title: Daily ticket digest
summary: Sums up the day's support tickets so the team sees what is urgent, what is new and what is stuck.
domain: domain/customer-support
role: Support team lead or customer support agent
task: Write a digest of the day's tickets
ladder_level: 2
inputs:
  - The day's tickets, from your ticket tool or shared inbox
  - The tags or categories your team uses
  - What counts as urgent for your team
tools_needed:
  - An assistant your employer approves that can read your ticket tool or shared inbox
time_saved: 15 minutes per day
review: draft
last_reviewed: 2026-11-30
---
## When to use
At the end of each day, or before a morning handover. This is AI level 2 (assist with your
files): the assistant reads your ticket tool, so you do not copy tickets by hand. Once the digest
is stable for a few weeks, it can run on a schedule (level 5). Do not use the digest to judge
how well a person works.

## Steps
1. Read the day's tickets, the tags and what counts as urgent.
2. Count the tickets: new, solved and still open.
3. List urgent tickets first: safety, legal threats, outages, angry customers waiting a long time.
4. Group the rest by topic. Name the top three topics with a count each.
5. Note anything new: a problem nobody has reported before.
6. Use ticket numbers, not customer names. Never guess a cause. If it is unclear, write
   [CHECK: what is unclear].

## Output format
A title with the date, then:

1. "Today in numbers": new, solved, still open.
2. "Urgent": a list of ticket numbers, each with one line on why.
3. A topics table:

| Topic | Tickets | Example ticket number | Note |
| --- | --- | --- | --- |

4. "New this week": anything not seen before.
5. "Check": every [CHECK] item.

## Review checklist
- The counts match your ticket tool.
- No urgent ticket is missing from the top of the list.
- No customer names, emails or order details are in the digest.
- No person is blamed or ranked.
- Every [CHECK] item is resolved.

## Data rules
- Follow your employer's AI policy. Connect the assistant only if it is approved for customer
  data.
- Keep customer names, emails, phone numbers, addresses and order numbers out of the digest.
- Never paste or share card numbers, passwords, ID documents or confidential contracts.

## Tell your agent
"Help me write a digest of today's support tickets for my team. You draft; I decide what is
urgent and who acts.

First ask me for three things: today's tickets, the tags my team uses, and what counts as urgent
for us. Wait until you have all three.

Before I share anything, remind me of the data rules. Follow my employer's AI policy, and only use
a tool approved for customer data. Keep customer names, emails, phone numbers, addresses and order
numbers out of the digest. Never share card numbers, passwords, ID documents or confidential
contracts.

Then count the tickets that are new, solved and still open. List urgent tickets first, such as
safety, legal threats, outages or angry customers waiting a long time. Group the rest by topic
and name the top three topics with a count each. Note any problem nobody has reported before.
Use ticket numbers, not customer names. Never guess a cause: if it is unclear, write [CHECK:
what is unclear]. Do not judge or rank any person on the team.

Write a title with the date. Then a section called Today in numbers. Then a list called Urgent,
with each ticket number and one line on why. Then a table with the columns Topic, Tickets,
Example ticket number and Note. Then a list called New this week, and a list called Check with
every [CHECK] item.

End by telling me to check the counts against our ticket tool and make sure no urgent ticket is
missing. Tell me to resolve every [CHECK] item. Then I sign off the digest before I send it to the
team."

## Last step: human check
You own the digest. Check the counts and the urgent list against your ticket tool, fix anything
wrong, and send it yourself.
