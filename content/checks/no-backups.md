---
id: check/no-backups
title: No backups, or a restore never tested
severity: high
stage: operate
detect:
  guidance: true
concept: concept/backups
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Your app keeps data that exists in one place only, or its backups have never been put back
(restored) to prove they work.

## How to tell
- Find where the app keeps data: a database URL, a hosted database, file uploads, a SQLite file.
- Look in the host or database settings, infrastructure files and scheduled jobs for automatic
  backups. A free database plan often has none, or keeps them for one day only.
- A SQLite file or an upload folder on the same server as the app, with no copy job, counts as
  no backup.
- The code cannot show whether a restore was ever tested. Ask the user: "When did you last
  restore a backup into a test database and check the data was there?" "Never" or "not sure"
  means this check fails.

## Why it matters
One bad command, a buggy migration or a hacked account can wipe your data. Without a working
backup, your users' accounts, orders and work are gone for good. Many backups fail the first
time someone tries them, which is the worst moment to find out.

## How to fix
1. Turn on automatic daily backups in your database host, kept for at least 7 days.
2. Back up uploaded files too, not only the database.
3. Keep one copy somewhere other than the main host account.
4. Restore a backup into a test database now, and once a month after that. Write down the steps.

## Tell your agent
"Find every place this app keeps data (database, files, uploads) and tell me whether each one
has automatic backups and how long they are kept. Then write step-by-step instructions to
restore the latest backup into a separate test database, so I can try it today."
