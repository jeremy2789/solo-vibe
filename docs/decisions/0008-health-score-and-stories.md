# 0008: Health score and failure stories

- Status: accepted (approved by the user and the tech lead, 2026-12-01)
- Date: 2026-12-01

## Question
V0.3 Step 2 adds a health report (paste a `review`, `ship-check` or `maintain` report, get a score and next
steps) and failure stories. How is the score worked out, where does it run, and how do we tell
stories without passing them off as real events?

## Decision
- **Score rule** (`healthChecked` in `packages/engine/src/health-core.ts`, pure, no imports;
  `health` in `health.ts` adds the Zod check on the data). Start at 100. Take off 40 per critical
  check found, 20 per high, 10 per medium, 5 per low. Never below 0. Each id counts once,
  however often the report repeats it.
- **Bands.** Below 50: "Needs work now" (`needs-work`). 50 to 79: "Getting there"
  (`getting-there`). 80 and up: "In good shape" (`good`).
- **Why these numbers.** One critical finding (keys in the code, an open database) drops a
  perfect app to 60, out of "good": it can hurt real people on day one. Two criticals, or one
  critical and one high, land in "needs work". A single high stays at 80 ("good", but listed
  first); medium and low items nudge the score without moving the band on their own, as they
  never block launch. The score is a summary, not the launch rule: whether to launch stays with
  the ship check (decision 0006), which says Not yet on any failed critical or high item.
- **Checks only score.** The score reads only check ids, whose severity lives on the check card.
  Concept ids found in the report (a review's "Learn more" line, a ship-check ask item) cost no
  points; they come back as `readNext`, in content order. A concept has no severity of its own,
  and a checklist ask item's severity depends on the list, so scoring concepts would give one
  report two possible scores.
- **Only known ids.** The engine gets the known checks and concepts as data from the build and
  ignores every other id. The text is untrusted: only the first 100,000 characters are read,
  ids are found with one flat, linear pattern (no nested repeats, no `eval`), and the text is
  never rendered as HTML.
- **Next steps.** Found checks, worst first, content order within a severity, each with its
  points and one fixed line. `lang: "vi"` changes only the band label and the lines (decision
  0007); the score, ids and order are the same.
- **Privacy.** The score runs in the browser. The pasted report is never sent, stored or logged.
  The page says the score is a rough guide, not an audit.
- **Stories are labelled composites.** `story` is a content type (`content/stories/`): `id`,
  `title`, `summary`, `checks` (at least one), `concepts`, `review`, `last_reviewed`; sections
  What happened, What it cost, The lesson, Tell your agent. Each story is built from common
  incidents, never a named real case: no company, person or product names, no invented numbers,
  and the summary starts "An example built from common cases, not one real event." The build
  checks every linked id exists. Stories go to the web (`stories`) and MCP `search_lessons`
  (type `story`); no new MCP tool.
- **Amends 0006: `maintain`.** The `maintain` skill runs `checklist/monthly-maintenance` through
  the same rule and runner as `ship-check` (shipped as `vibe-maintain.js`), shown as Fix now /
  Fix soon / Healthy. The monthly list has no critical item, so "unsure" alone never gives Fix
  now. We accept that, for the same reason as 0006: blocking on every unknown traps beginners.
  The backup restore test turns "never" or "not sure" into `fail` for `check/no-backups`.
- **Team log.** Time-saved entries stay in the browser's localStorage only, capped at 10,000.
  An entry is a playbook id, a date and whole minutes, with no free text. So the CSV export never
  needs quoting, and no spreadsheet formula can get in.

## Trade-offs
- The score depends on the report naming check ids. Both report formats do: `review` prints
  `<SEVERITY>: <check title> (<check id>)` and `ship-check` prints each item's id. An older review
  report without ids scores 100, so the page also lists what it found.
  Amended 2026-12-05: the web shows no score when no known check is named ("No known checks found", with any lessons it did find); the engine rule is unchanged.
- A failed ship-check ask item (a concept, such as payments) costs no points. The score can read
  higher than the ship-check verdict suggests; the next steps still list the concept to read.
- An id quoted in passing ("no `check/open-database` issue found") still counts. Reports from
  our skills only name an id for a finding, so this is rare; the page shows what it counted.
- An "unsure" ship-check item listed in a report costs full points, the same as a failed one:
  the report names its id, and the score can't tell the two apart.
- Hand-set points are easy to explain but rough; tune them from tester feedback.

## Revisit when
Testers find the bands too harsh or too soft, reports name ids they did not find, or a story is
mistaken for a real case.
