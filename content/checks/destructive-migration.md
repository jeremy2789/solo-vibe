---
id: check/destructive-migration
title: Destructive database change without a migration
severity: high
stage: evolve
detect:
  guidance: true
concept: concept/migrations
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
A change to your database structure (schema) removes or renames a table or column, and there is
no migration: a saved, step-by-step script that moves the old data safely.

## How to tell
- Compare the schema files with the last saved version (for example `schema.prisma`,
  `schema.sql`, `models.py`, or the model files of your database library). Look for tables or
  columns that were removed or renamed, or a type that got narrower.
- Check the migrations folder. A schema change with no new migration file means the database
  will be changed by a push or sync command instead.
- Look for commands that rebuild the database from the schema in scripts or deploy steps, such as
  `prisma db push`, `drizzle-kit push`, `--force-reset` or `--accept-data-loss`.
- In a migration file, `DROP TABLE`, `DROP COLUMN`, or a rename done as drop-then-add, loses the
  data in it.

## Why it matters
A rename that is really "delete, then add" wipes every value in that column. On the live app this
loses real user data in seconds, and only a backup can bring it back.

## How to fix
1. Create every schema change as a migration file and save it in git.
2. For a rename, use a real rename, or add the new column, copy the data, then drop the old one
   later.
3. Run the migration on a copy of the data first.
4. Take a backup right before you run it on the live database.

## Tell your agent
"Compare our current database schema with the last committed version. List every table or
column that would be dropped or renamed, and say whether data would be lost. Then write a safe
migration that keeps the data, and tell me how to test it on a copy first."
