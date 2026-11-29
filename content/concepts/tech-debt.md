---
id: concept/tech-debt
title: Shortcuts that cost you later (tech debt)
summary: The quick fixes and messy parts of your code that make every later change slower, until you pay them back.
stage: evolve
level: intermediate
related: [concept/dependency-updates, concept/small-steps, concept/developer-handoff]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Tech debt is the cost of shortcuts. Copy-pasted code, quick fixes, missing tests and old
packages all make the next change a bit harder. Like money debt, a little is fine and can help
you move fast. Too much, and you spend all your time on the interest.

## Why it matters
Agents add code quickly, and they rarely clean up on their own. After a few months, every new
feature breaks two old ones. Paying down debt a little at a time keeps the app easy to change.

## What goes wrong without it
The same price rule is copied into five files. You change the price in four of them. Some
customers are charged the old price, and fixing it takes a day of searching.

The opposite trap exists too. Rewriting everything "the right way" before you have users can
eat months.

## Your decision
How much time will you spend paying it back? Safe default: take shortcuts on purpose, and
write each one down in a short list in your repo. Spend about one day in five on clean-up:
remove copies, add missing tests, update packages. Fix debt first in the parts you change
most, and leave quiet corners alone.

## Tell your agent
"Look through this project for tech debt: copied code, very long files, missing tests, old
packages and quick fixes. List the top five by how much they slow down future changes. For
each, say the smallest fix and what could break. Do not change anything yet."
