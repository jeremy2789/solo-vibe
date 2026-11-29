---
id: concept/version-control
title: Version control (Git)
summary: A save history for your whole project, so you can undo any change and never lose work.
stage: setup
level: beginner
related: [concept/secrets, concept/deployment]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Version control is a save history for your project. Each time you save a step (a "commit"),
Git keeps a snapshot. You can go back to any snapshot later. A code host keeps a copy online, so
your work is safe even if your laptop dies.

## Why it matters
AI agents change many files at once. Sometimes they break things that used to work. With
version control you can see exactly what changed and undo it in seconds.

## What goes wrong without it
An agent "fixes" a bug and breaks the login page. You have no copy of the old code. You spend
a weekend rebuilding what worked on Friday. Or your laptop is stolen and the project is gone.

A `.gitignore` file is part of this. It lists files Git must never save, like passwords and
huge folders of downloaded code.

## Your decision
Will you use Git and an online code host for this project? Safe default: yes. Make a private repo
on a code host, add a `.gitignore` before the first commit, and commit after every working step.

## Tell your agent
"Set up Git for this project with a .gitignore for our language and framework. Make sure .env
files are ignored. Then make the first commit and explain how I can undo a change."
