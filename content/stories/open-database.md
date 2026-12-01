---
id: story/open-database
title: The database anyone could read
summary: An example built from common cases, not one real event. A booking app hides data on screen, but its database answers anyone.
checks: [check/open-database]
concepts: [concept/authorization, concept/database, concept/data-sensitivity]
review: draft
last_reviewed: 2026-12-01
---
## What happened
A small booking app keeps each client's name, phone number and notes. To get it working
quickly, the database rules let anyone read and write. The app's screens only show your own
bookings, so it all looks fine.

But the database itself answers anyone who asks it directly. A curious visitor opens the
browser's built-in tools, finds the database address and downloads every booking in a minute.

## What it cost
Every client's personal details are now with a stranger. The owner has to tell each client,
and may have to report it, depending on the law where they work. Clients lose trust, and some
take their bookings elsewhere.

## The lesson
Hiding data on the screen is not a lock. The database or the API must check who is asking, and
what they may see (authorization), on every request.

Test it the way a stranger would. Sign in as one user, then try to read another user's data. If
it works, the door is open.

## Tell your agent
"Check every database rule and API route in this app. For each one, tell me who can read or
change it without signing in. Tell me if one user can reach another user's data. Fix any that
are open, and add a test that proves user A cannot see user B's records."
