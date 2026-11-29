# 0005: Plugin skills: flat playbook folders, dependency-free rule scripts

- Status: accepted (approved by the user and the tech lead, 2026-11-30)
- Date: 2026-11-30

## Question
M4 adds the `start`, `plan` and `find-tasks` skills and asks for playbook packs grouped by domain.
How do we group playbooks so every agent finds them, and how do `start` and `find-tasks` run the
picker and the task-fit check without a copy of the rules or a dependency the user must install?

## Decision
- **Playbooks stay flat: `plugin/skills/<slug>/SKILL.md`.** The domain lives in the frontmatter
  (`metadata: { domain: "customer-support" }`, a field the Agent Skills spec allows) and in the
  list per domain that `find-tasks` reads (`references/domains.md`). Each SKILL.md also says
  "Pack: <domain title>".
  - Folders by domain do not work: Agent Skills require the skill name to match its folder, and
    Claude Code only finds `skills/<name>/SKILL.md`. Tested with `claude plugin validate` (v2.1.332):
    a skill in `skills/<group>/<name>/` was not listed.
  - A name prefix (`support-daily-ticket-digest`) would change every slug people have installed.
  - One plugin per domain in the marketplace would let people install one pack, but splits the
    one-skills-folder rule (docs/PLAN.md) and moves the playbooks out of the plugin people have.
- **Pure core plus Zod wrapper.** `picker-core.ts` and `task-fit-core.ts` hold the rules and use
  type imports only, so their compiled `.js` has no imports. `picker.ts` and `task-fit.ts` parse
  the input with the Zod schemas and call the core. Web and MCP call the wrappers.
- **Plugin scripts copy the compiled core**, like the scanner. `vibe-pick.js` (in `start`) and
  `vibe-task-fit.js` (in `find-tasks`) read a data file the build writes beside them
  (`picker-data.json`: questions, archetype rules, constraints; `task-fit-data.json`: allowed
  inputs and level titles). Each skill folder has its own copy, so a skill installed alone runs.
- **Hand checks at the script boundary.** The agent's JSON is untrusted and Zod can't ship, so
  `script-input.ts` checks it by hand (known keys, allowed answers, number ranges). A test feeds
  the same good and bad inputs to these checks and to the Zod schemas and expects the same result.
  Another test runs the generated scripts on the persona answers and every domain starter task
  and expects the engine's exact output.
- **Level titles travel with the result.** `vibe-task-fit.js` and the MCP `task_fit` tool add
  `levelTitle`, and `find-tasks` shows `<reason> (Level <n>: <title>)`, never a bare number.

## Trade-offs
- The core keeps a copy of the six level slugs; a `satisfies` check fails the typecheck if it
  drifts from the schema.
- The hand checks repeat the schema rules. The parity test catches drift, but a new answer field
  needs a line in both.
- Packs can't be installed one at a time. Revisit when the playbook count makes the plugin heavy.

## Revisit when
Agent Skills or Claude Code support grouped skill folders, or a user asks to install one domain.
