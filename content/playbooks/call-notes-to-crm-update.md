---
id: playbook/call-notes-to-crm-update
title: Call notes to a CRM update
summary: Turns your call notes into suggested changes to the deal record, and saves them only after you approve.
domain: domain/sales
role: Salesperson or sales team lead
task: Update the deal record in our CRM from call notes
ladder_level: 4
inputs:
  - Your notes from the call
  - The deal record as it is now in your CRM
  - The fields your team fills in after a call
tools_needed:
  - An agent your employer approves that can read and edit deal records in your CRM
time_saved: 10 minutes per call
review: draft
last_reviewed: 2026-11-30
---
## When to use
After each sales call. A CRM is the tool where your team keeps leads and deals. This is AI level
4 (agent that acts): the agent edits records, so you approve every change before it saves. Start
with suggestions only for a week, and copy them in yourself. Never let it delete or merge
records, or email the lead.

## Steps
1. Read the fields your team fills in and the deal record as it is now.
2. Read the call notes. For each field, suggest a new value only if the notes support it.
3. Write a short call note: what was said, what was agreed, and the next step with a date.
   If the notes give no date, write [CHECK: date].
4. If the notes do not say, leave the field as it is. Never guess a value, a date or a stage.
5. Show every suggested change next to the current value, and wait. Change nothing yet.
6. After approval, save only the approved changes. Report what changed.

## Output format
A table, one row per field:

| Field | Now | Suggested | From the notes |
| --- | --- | --- | --- |

Then the call note in under 80 words. Then a list called "Not in the notes" with every field you
left alone. After you approve, a short report of what was saved and anything that failed.

## Review checklist
- Every change is backed by something said on the call.
- The stage, value and close date are right, or left alone.
- The call note holds only work facts the lead would expect you to keep.
- Nothing was deleted, merged or sent.

## Data rules
- Follow your employer's AI policy. Connect the agent only if it is approved for customer data.
- Give the agent access to deal records only: read and edit, never delete or export.
- Keep only work facts in the note. Leave out health, family or other private things the lead
  mentioned.
- Never paste or share passwords or card numbers.

## Tell your agent
"Help me update a deal record in our CRM from my call notes. You suggest; I approve before
anything changes.

First ask me for three things. One: my notes from the call. Two: the deal record as it is now.
Three: the fields my team fills in after a call. Wait until you have all three.

Before you start, remind me of the data rules. Follow my employer's AI policy, and only use a
tool approved for customer data. Give you read and edit access to deal records, never delete or
export. Keep only work facts in the note: leave out health, family or other private things the
lead mentioned. Never share passwords or card numbers.

Then, for each field, suggest a new value only if my notes support it. If the notes do not say,
leave the field as it is. Never guess a value, a date or a stage. Write a short call note with
what was said, what was agreed, and the next step with a date. If the notes give no date, write [CHECK: date]. Never delete or merge a record,
and never email the lead.

Show me a table with one row per field and the columns Field, Now, Suggested and From the notes.
Then the call note in under 80 words. Then a list called Not in the notes. Change nothing until I
approve. After I approve, save only the approved changes. Report what was saved and anything that
failed.

End by telling me to check the stage, value and close date myself. Tell me to open the record and
confirm the changes."

## Last step: human check
You own the record. Check the stage, value and next step yourself, open the record to confirm the
changes, and fix anything wrong.
