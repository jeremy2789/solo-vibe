---
id: playbook/payment-reminder-email
title: Payment reminder email
summary: Drafts a polite reminder to a customer whose invoice is late, for you to check and send.
domain: domain/finance-and-accounting
role: Bookkeeper, office manager or founder who does the books
task: Draft a reminder for a late payment
ladder_level: 1
inputs:
  - The invoice number, amount, due date and days overdue
  - How many reminders you sent before, and your past reminder wording
  - Anything you can offer, such as a call to talk it through
tools_needed:
  - A chat assistant your employer approves
time_saved: 10 minutes per reminder
review: draft
last_reviewed: 2026-11-30
---
## When to use
When an invoice is past its due date. This is AI level 1 (ask): you paste the facts and send the
reminder yourself. Do not use it for late fees, debt collection or legal steps. Those need a
person, and often an adviser.

## Steps
1. Read the invoice facts and your past reminders.
2. Match the tone to the stage: friendly for the first reminder, firmer but still polite after
   that.
3. State the facts: invoice number, amount and due date.
4. Make paying easy: point to the payment details on the invoice. Never write bank details into
   the email.
5. Ask them to reply if there is a problem or a question about the invoice.
6. Never add late fees, threats or deadlines you were not given. If a fact is missing, write
   [CHECK: what is missing].

## Output format
A subject line, then the email in under 120 words, then a list called "Check before sending" with
every [CHECK] item.

## Review checklist
- The invoice is still unpaid. Check your accounts first.
- The invoice number, amount and dates are right.
- The tone is calm and polite, with no threats.
- No fees, deadlines or offers you have not approved.
- Every [CHECK] item is resolved.

## Data rules
- Use only an assistant your employer approves for customer data.
- Paste only the invoice number, amount, dates and the customer's company name.
- Never paste bank account numbers, card numbers, passwords or tax IDs.
- Leave out personal contact details, unless your tool is approved for personal data.

## Tell your agent
"Help me write a polite reminder for a late payment. You draft; I check it and send it myself.

First ask me for three things. One: the invoice number, amount, due date and days overdue. Two:
how many reminders I sent before, and my past wording. Three: anything I can offer, such as a
call to talk it through. Wait until you have all three.

Before I paste anything, remind me of the data rules. Paste only the invoice number, amount,
dates and the customer's company name. Never paste bank account numbers, card numbers, passwords
or tax IDs. Leave out personal contact details, unless my tool is approved for personal data.

Then match the tone to the stage: friendly for the first reminder, firmer but still polite after
that. State the invoice number, amount and due date. Point to the payment details on the invoice,
and never write bank details into the email. Ask them to reply if there is a problem or a
question. Never add late fees, threats or deadlines I did not give you. If a fact is missing,
write [CHECK: what is missing]. Late fees, debt collection and legal steps are for me to decide
with an adviser.

Write a subject line, then the email in under 120 words, then a list called Check before sending
with every [CHECK] item.

End by telling me to check that the invoice is still unpaid and every fact is right. Then I send
it myself."

## Last step: human check
You own the reminder. Check the invoice is still unpaid, check every fact, and send it yourself.
