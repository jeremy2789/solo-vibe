# 0006: Checklists and the ship check

- Status: accepted (approved by the user and the tech lead, 2026-11-30)
- Date: 2026-11-30

## Question
V0.2 Step 3 adds checklists (pre-launch, security, before-handoff, monthly upkeep) and the
`ship-check` skill ("Can I launch?"). How is a checklist stored, and how do answers turn into a
go or no-go?

## Decision
- **A checklist is a content type** (`content/checklists/`, schema `Checklist`): `id`, `title`,
  `summary`, `when`, `items`, `review`, `last_reviewed`, body `## In plain words`.
- **Two kinds of item, in order.** `{ id: check/… }` takes its severity and "How to tell" from the
  check card, so they can't drift. `{ id: concept/…, ask, severity }` is a yes/no
  question (yes means done) with its own severity. The schema rejects `ask` or `severity` on a
  check item and requires both on the others. Ask items are concept-only until decision pages
  exist, so every item links to a real page.
- **Build rules.** Every item id exists; every check is on at least one checklist;
  `checklist/pre-launch` exists. The build is the single place checklists are resolved
  (`resolveChecklist`: each item's title, severity and card link); the web, the MCP index and
  the skill's data file all read that one result.
- **Go / no-go rule** (`shipVerdictChecked`, pure, no imports; `shipVerdict` adds Zod). Each item
  is `pass`, `fail` or `unsure`, and every item must be answered:
  - a critical or high item that fails, or a critical item that is unsure: **Not yet**;
  - otherwise any failed or unsure item: **Go, after these fixes**;
  - otherwise: **Go**.
  The result lists every item, critical first, checklist order within a severity, each with a
  fixed reason line. Same answers, same verdict.
- **Why this rule.** A critical item (keys in the code, an open database) can hurt real people
  on day one, so "not sure" is not good enough. A high item that is unsure doesn't block: the
  reader often can't tell yet (an audit they declined to run online), and blocking on every
  unknown would trap beginners at Not yet over things they cannot check yet. Medium and low
  items (error tracking, an uptime alert) cost money or time when missing, not safety, so they
  never block.
- **Same item, different severity per list.** An `ask` item's severity fits the moment the list
  is run. An uptime alert is low before launch (few users yet, and you are watching closely) but
  medium in monthly upkeep, once real users depend on the app and nobody watches it daily.
- **Web ticks.** The web stores each tick per checklist as `<checklist id>:<item id>`, ids only,
  in the browser, so ticking an item on one list does not tick it on another.
- **Plugin.** `ship-check` gets its own copy of the scanner and its data, built from the same
  engine files as `review` (decision 0005), plus `vibe-ship.js` and the core. The agent runs the
  scanner, judges guidance checks from "How to tell", asks the user each `ask`, and passes only
  item ids and statuses as JSON, checked by hand in `script-input.ts`. It asks before anything
  that goes online.
- **MCP.** Read-only `get_checklist` returns a resolved checklist. It does not run the rule.

## Trade-offs
- "Answer every item" makes the agent ask more, but a skipped item can never pass as done.
- Severity on an `ask` item is a writer's call; the build can't check it is right. Review is the
  guard.
- The scanner ships twice (review and ship-check). Each copy is generated, and a test checks
  they match, so a skill installed alone still runs.
- `ship-check` only runs the pre-launch list. The other lists are for the web and MCP for now.
- Amended by 0008: `maintain` runs the monthly list.

## Revisit when
Testers find the verdict too strict or too loose, or ask to run the other checklists from the
plugin.
