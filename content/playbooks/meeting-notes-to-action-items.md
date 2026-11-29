---
id: playbook/meeting-notes-to-action-items
title: Meeting notes to action items
summary: Turns rough meeting notes into a clear list of who does what by when.
domain: domain/operations-and-admin
role: Anyone who runs or takes notes in meetings
task: Turn meeting notes into a list of action items with owners and due dates
ladder_level: 1
inputs:
  - The meeting notes or transcript
  - The list of people who were there
  - The meeting date
tools_needed:
  - A chat assistant your employer approves
time_saved: 15 minutes per meeting
review: draft
last_reviewed: 2026-11-30
---
## When to use
After any meeting where people agreed to do things. Do not use it for meetings about hiring,
firing, pay or legal matters: write those notes yourself.

## Steps
1. Read the notes and the list of people.
2. Find every task someone agreed to do. Only include tasks that are in the notes.
3. For each task, note the owner and the due date. If the notes do not say, write "not set".
   Never guess a name or a date.
4. List open questions: things discussed but not decided.
5. Write the result in the output format below.

## Output format
A short title with the meeting date, then a table:

| Action | Owner | Due | Source quote |
| --- | --- | --- | --- |

Then a list called "Open questions". Keep each action under 15 words and start it with a verb.

## Review checklist
- Every action really was agreed in the meeting.
- Every owner is a real person who was there, and nobody is missing.
- Dates are the ones that were said, not guesses.
- Nothing private or sensitive is in a list that will be shared widely.

## Data rules
- Use only an assistant your employer approves for work data.
- Never paste passwords, customer personal data, health details or confidential contracts.
- Remove names of people outside the company before pasting, unless your tool is approved for it.

## Tell your agent
"Help me turn meeting notes into a list of action items. You draft; I decide.

First ask me for three things: the meeting notes or transcript, the list of people who were
there, and the meeting date. Wait until you have all three.

Before I paste anything, remind me of the data rules. Never paste passwords, customer personal
data, health details or confidential contracts. Remove names of people outside the company, unless
my tool is approved for it.

Then find every task someone agreed to do. Only use what is in the notes. For each task, give
the owner and the due date. If the notes do not say, write not set. Never guess a name or a
date. Also list things that were discussed but not decided.

Start the result with a short title and the meeting date. Then add a table with the columns Action,
Owner, Due and Source quote. End with a list called Open questions. Keep each action under 15 words
and start it with a verb.

End by telling me to check every action, owner and date against my own memory of the meeting. Tell
me to fix anything wrong, and only then send it to the team."

## Last step: human check
You own the result. Read the list against your own memory of the meeting, fix anything wrong,
and only then send it to the team.
