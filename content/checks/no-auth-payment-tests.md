---
id: check/no-auth-payment-tests
title: No tests on login or payment code
severity: medium
stage: build
detect:
  script: scripts/vibe-scan.js
concept: concept/testing-basics
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Your app has login or payment code, but no automatic tests that check it still works.

## Why it matters
Login and payments are where a small mistake costs the most. A change in one place can let
people into other accounts, lock everyone out, or charge users twice. Without tests, you find out
from angry users or your bank statement.

## How to fix
1. Write a few tests for the main paths: sign up, log in, log out, wrong password.
2. For payments, test a successful payment, a failed card and a refund, using the payment
   service's test mode.
3. Run the tests before every deploy. Most hosts and your code host can run them for you.

The scanner finds login and payment code by file and folder names (such as `auth`, `login`,
`checkout`, `billing`), and counts a test file that names the same area as covering it. It does
not run your tests or measure how much they cover. It skips files in `public/` or `static/` and
minified `.min.js` files, because those are served as is and are usually someone else's code.

## Tell your agent
"Find the login and payment code in this project and write tests for the main paths: sign up, log
in, wrong password, a successful payment and a failed one. Use test mode for payments, never live
keys. Show me how to run the tests before each deploy."
