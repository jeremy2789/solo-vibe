---
id: playbook/invoice-against-purchase-order
title: Check an invoice against its purchase order
summary: Compares a supplier invoice with its purchase order and delivery note, and flags every mismatch for a person to sort out.
domain: domain/finance-and-accounting
role: Bookkeeper, accounts clerk or office manager
task: Check a supplier invoice against its purchase order
ladder_level: 2
inputs:
  - The supplier invoice
  - The matching purchase order, the order you sent the supplier
  - The delivery note or other proof of what arrived, if you have one
tools_needed:
  - An assistant your employer approves that can read your invoices and orders
time_saved: 10 minutes per invoice
review: draft
last_reviewed: 2026-11-30
---
## When to use
Before an invoice goes for approval. A purchase order (PO) is the order you sent the supplier.
This is AI level 2 (assist with your files): the assistant reads the documents. It flags
mismatches only. It never approves, pays or rejects an invoice. A person who is allowed to
approve does that.

## Steps
1. Read the invoice, the purchase order and the delivery note.
2. Compare them: supplier name, PO number, items, amounts, prices, tax and total.
3. Check the delivery note. Only items that arrived should be on the bill.
4. Redo the sums on the invoice: each line, the tax and the total.
5. Flag any note that says the supplier's bank details have changed. This can be a sign of fraud.
   A person must confirm it by phone, using a number you already had.
6. List every mismatch with both values. Never decide which one is right.

## Output format
A table, one row per check:

| Check | Invoice | PO or delivery note | Match? |
| --- | --- | --- | --- |

Then a list called "Mismatches": each one, both values and the gap in money. Then "Bank details
changed": yes, no or not sure. End with the line "Ready for a person to review. Not approved."

## Review checklist
- Every line was compared, not only the total.
- Every mismatch is real. Check two against the documents yourself.
- Any change to bank details is confirmed by phone before anyone pays.
- A person who is allowed to approve makes the decision.

## Data rules
- Use only an assistant your employer approves for finance data.
- Give it read access to invoices and orders only. Never connect it to your bank or payment
  tools.
- Never paste bank account numbers, card numbers, passwords or tax IDs into a chat. Cover them on
  the documents first, unless your tool is approved for them.

## Tell your agent
"Help me check a supplier invoice against its purchase order. You flag mismatches; you never
approve, pay or reject anything.

First ask me for three things. One: the supplier invoice. Two: the matching purchase order. Three:
the delivery note or other proof of what arrived, if I have one. Wait until you have them.

Before I share anything, remind me of the data rules. Read invoices and orders only, and never
connect to our bank or payment tools. Never take bank account numbers, card numbers, passwords or
tax IDs in a chat. I cover them first, unless my tool is approved for them.

Then compare the documents: supplier name, PO number, items, amounts, prices, tax and total. Only
items on the delivery note should be on the bill. Redo the sums on the invoice: each line, the
tax and the total. Flag any note that says the supplier's bank details have changed. Tell me it
can be a sign of fraud, and that a person must confirm it by phone using a number we already had.
List every mismatch with both values, and never decide which one is right.

Show me a table with one row per check and the columns Check, Invoice, PO or delivery note, and
Match. Then a list called Mismatches, with both values and the gap in money. Then Bank details
changed: yes, no or not sure. End with the line: Ready for a person to review. Not approved.

End by telling me to check two mismatches against the documents myself. Tell me that a person who
is allowed to approve makes the decision."

## Last step: human check
You own the check. Look at every mismatch yourself, confirm any bank detail change by phone, and
pass the invoice to the person who is allowed to approve it.
