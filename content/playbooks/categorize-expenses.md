---
id: playbook/categorize-expenses
title: Sort expenses into categories
summary: Suggests a category for each expense from your own list, and flags the ones a person should look at.
domain: domain/finance-and-accounting
role: Bookkeeper or founder who does the books
task: Sort expenses into categories
ladder_level: 1
inputs:
  - An export of the month's expenses, with date, supplier, description and amount
  - Your list of categories, with one line on what goes in each
  - Your rules for tricky items, such as meals, travel or equipment
tools_needed:
  - A chat assistant your employer approves
time_saved: 45 minutes per month
review: draft
last_reviewed: 2026-11-30
---
## When to use
Once a month, before you close the books. This is AI level 1 (ask): you paste the export and
enter the categories yourself. Do not use it to decide what counts for tax, or to approve staff
expense claims. Your accountant and a manager decide those.

## Steps
1. Read your list of categories and your rules for tricky items.
2. For each expense, pick one category from your list. Never make up a new one.
3. Mark each pick as sure or unsure.
4. Mark as "needs a person" anything unsure, unusual, large or that looks personal.
5. Never guess how tax applies. If it matters, write [CHECK: ask your accountant].
6. Add up the totals for each category, so they can be checked against the export.

## Output format
A table, one row per expense:

| Date | Supplier | Amount | Category | Sure or unsure |
| --- | --- | --- | --- | --- |

Then a list called "Needs a person", with each item and why. Then "Totals by category" and the
grand total, which must match the export.

## Review checklist
- The grand total matches the export.
- Every category comes from your list.
- You looked at every "needs a person" item yourself.
- Nothing is called tax-free or deductible unless your accountant said so.
- Every [CHECK] item is resolved.

## Data rules
- Use only an assistant your employer approves for finance data.
- Export only date, supplier, description and amount. Remove card numbers, bank details and staff
  names.
- Never paste passwords, tax IDs or receipts that show card numbers.

## Tell your agent
"Help me sort this month's expenses into categories. You suggest; I check and enter them myself.

First ask me for three things. One: an export of the month's expenses, with date, supplier,
description and amount. Two: my list of categories, with one line on what goes in each. Three: my
rules for tricky items, such as meals, travel or equipment. Wait until you have all three.

Before I paste anything, remind me of the data rules. Export only date, supplier, description and
amount. Remove card numbers, bank details and staff names. Never paste passwords, tax IDs or
receipts that show card numbers.

Then, for each expense, pick one category from my list and never make up a new one. Mark each
pick as sure or unsure. Mark as needs a person anything unsure, unusual, large or that looks
personal. Never guess how tax applies: if it matters, write [CHECK: ask your accountant]. Do not
approve or reject any expense claim. Add up the totals for each category.

Show me a table with one row per expense and the columns Date, Supplier, Amount, Category, and
Sure or unsure. Then a list called Needs a person, with each item and why. Then Totals by
category and the grand total.

End by telling me to check that the grand total matches the export and look at every needs a
person item. Tell me to resolve every [CHECK] item with my accountant."

## Last step: human check
You own the books. Check the totals, look at every flagged item, and enter the categories
yourself. Tax questions go to your accountant.
