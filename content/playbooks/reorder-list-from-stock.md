---
id: playbook/reorder-list-from-stock
title: Reorder list from stock
summary: Reads your stock list and recent sales, and drafts a reorder list for you to check before anything is ordered.
domain: domain/small-business-and-retail
role: Shop owner, manager or buyer
task: Draft a reorder list from our stock levels
ladder_level: 2
inputs:
  - Your current stock list as a spreadsheet, with each item, the amount in stock and the supplier
  - Sales per item over the last four weeks
  - Your reorder rules, such as lowest stock, pack sizes and how long each supplier takes
tools_needed:
  - An assistant your business approves that can read your stock spreadsheet
time_saved: 30 minutes per week
review: draft
last_reviewed: 2026-12-01
---
## When to use
Each week, before you order. This is AI level 2 (assist with your files): the assistant reads
your stock file, so you do not retype it. It drafts a list; it never places an order or contacts
a supplier. For fresh food with a short shelf life, check the amounts by hand too.

## Steps
1. Read the stock list, the sales and your reorder rules. Work on a copy of the file.
2. Work out average weekly sales for each item: the last four weeks divided by four.
3. Work out weeks of stock left: the amount in stock divided by average weekly sales.
4. Flag items below your lowest stock, or that will run out before the next delivery.
5. Suggest an amount to order. It should cover your lowest stock plus the sales expected before
   the next delivery. Round up to a full pack. Show your sums.
6. Never guess a missing number. Write [CHECK: missing number] instead.
7. Do not suggest more of items that are not selling. List them under Slow sellers.

## Output format
A table grouped by supplier, with item, in stock, weekly sales, weeks left, amount to order and
why. Then:

- "Slow sellers": items with little or no sales.
- "Sums": how each amount was worked out.
- "Check before ordering": every [CHECK] item.

## Review checklist
- The stock numbers match a real count or your shop system.
- The sums are right. Redo two of them by hand.
- The amounts fit your cash, your space and any deals with suppliers.
- Nothing has been ordered yet: you place every order yourself.
- Every [CHECK] item is resolved.

## Data rules
- Use only an assistant your business approves.
- Share stock and sales numbers only, on a copy of the file.
- Never paste card numbers, bank details, customer details or supplier logins.

## Tell your agent
"Help me draft a reorder list from my stock levels. You draft; I check it and place every order
myself.

First ask me for three things. One: my current stock list, with each item, the amount in stock
and the supplier. Two: sales per item over the last four weeks. Three: my reorder rules, such as
lowest stock, pack sizes and how long each supplier takes. Wait until you have all three.

Before I share anything, remind me of the data rules. Share stock and sales numbers only, on a
copy of the file. Never paste card numbers, bank details, customer details or supplier logins.

Then work out average weekly sales for each item: the last four weeks divided by four. Work out
weeks of stock left. Flag items below my lowest stock, or that will run out before the next
delivery. Suggest an amount that covers my lowest stock plus the sales expected before the next
delivery, rounded up to a full pack. Show your sums. Never guess a missing number; write [CHECK:
missing number] instead. Do not suggest more of items that are not selling. Never place an order,
change a price or contact a supplier.

Write a table grouped by supplier, with item, in stock, weekly sales, weeks left, amount to order
and why. Then add sections called Slow sellers and Sums. End with Check before ordering, listing
every [CHECK] item.

End by telling me to check the stock numbers, redo two sums by hand, and resolve every [CHECK]
item. Then I decide and place each order myself."

## Last step: human check
You own the order. Check the numbers, change any amount that does not fit, and place each order
yourself. Money and supplier decisions stay with you.
