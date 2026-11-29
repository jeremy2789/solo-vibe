---
id: playbook/weekly-top-issues-summary
title: Weekly top issues summary
summary: Sums up the week's biggest customer problems for the people who can fix them.
domain: domain/customer-support
role: Support team lead
task: Write a weekly summary of top issues
ladder_level: 2
inputs:
  - The week's tickets or daily digests, from your ticket tool
  - Last week's summary, to spot what changed
  - Who reads the summary (product team, managers)
tools_needed:
  - An assistant your employer approves that can read your ticket tool or shared inbox
time_saved: 30 minutes per week
review: draft
last_reviewed: 2026-11-30
---
## When to use
Once a week, for the people who can fix the causes. This is AI level 2 (assist with your files):
the assistant reads a week of tickets you could not paste by hand. Do not use it to rate support
staff or to decide refunds or fixes. It reports; people decide.

## Steps
1. Read the week's tickets or digests and last week's summary.
2. Group tickets by the problem behind them, not by the words customers used.
3. Rank the top five problems by how many customers they hit.
4. For each, say what customers run into, how many tickets, and if it is rising or falling.
5. Add one ticket number as an example for each. Never use customer names.
6. If a cause is not clear from the tickets, say so. Never guess a cause or a fix. Write
   [CHECK: what is unclear].

## Output format
A title with the week's dates, then "In short" in three sentences, then:

| Problem | Tickets this week | Change from last week | Example ticket number |
| --- | --- | --- | --- |

Then a short note on each problem, and a list called "Check before sharing" with every [CHECK]
item.

## Review checklist
- The counts match your ticket tool.
- The problems are described from the customer's side, in plain words.
- No customer names or personal details are in the summary.
- No team or person is blamed.
- Every [CHECK] item is resolved.

## Data rules
- Follow your employer's AI policy. Connect the assistant only if it is approved for customer
  data.
- Keep customer names, emails, phone numbers, addresses and order numbers out of the summary.
- Never paste card numbers, passwords, ID documents or confidential contracts.

## Tell your agent
"Help me write a weekly summary of the top customer problems. You draft; I decide what is shared
and what gets fixed.

First ask me for three things: this week's tickets or daily digests, last week's summary, and
who will read it. Wait until you have all three.

Before I share anything, remind me of the data rules. Follow my employer's AI policy, and only use
a tool approved for customer data. Keep customer names, emails, phone numbers, addresses and order
numbers out of the summary. Never share card numbers, passwords, ID documents or confidential
contracts.

Then group the tickets by the problem behind them, not by the words customers used. Rank the top
five problems by how many customers they hit. For each, say what customers run into, how many
tickets there were, and if it is rising or falling since last week. Add one ticket number as an
example, never a customer name. If a cause is not clear, write [CHECK: what is unclear]. Never
guess a cause or a fix, and do not blame any team or person.

Write a title with the week's dates and a section called In short with three sentences. Then a
table with the columns Problem, Tickets this week, Change from last week and Example ticket
number. Then a short note on each problem, and a list called Check before sharing with every
[CHECK] item.

End by telling me to check the counts against our ticket tool and resolve every [CHECK] item. Then
I sign off the summary myself before I share it."

## Last step: human check
You own the summary. Check the counts and the wording, fix anything wrong, and share it
yourself.
