# 0003: Picker and task-fit are rules over content data

- Status: proposed
- Date: 2026-11-30

## Question
How do the system design picker and the task-fit check turn answers into advice, and how do we
mark content that no person has checked yet?

## Decision
- **Rules, not AI.** `pick` and `taskFit` in `packages/engine` are pure functions. Same answers,
  same result, and every suggestion carries its reason.
- **Archetypes are data.** Each archetype file lists match rules: `when` (questions and the
  answers that count), signed `points` and a `because` line. Constraints (managed sign-in,
  encryption, backups, data region…) live the same way in `content/picker-rules.yaml`. The `When`
  schema knows the 12 questions and their answers, so a typo fails the build. Adding an
  archetype or a constraint needs no code.
- **Scoring.** An archetype's score is the sum of the points of its rules that fire. A rule fires
  when every question it names has one of the listed answers; an unanswered question never
  fires, so short intakes still work. Ties go to the lower `order` (the simpler shape), then to
  the id, so the result never depends on file order. Constraints with the same id merge, one
  reason per rule, in file order.
- **Task fit.** Minutes per month = minutes × runs (daily 20, weekly 4, monthly 1, rarely 0.25).
  An hour a month or more is "high" time saved. Harm `low` is the safe side; `medium` and `high`
  are the risky side. That gives four boxes: start here, add checks, nice to have, keep it
  yours. The ladder level follows frequency and data tools, and harm caps it: high harm stops
  at a playbook (3), medium at an agent you approve (4), because people decide about people,
  money and law.
- **Draft state.** Every content file has `review: draft | reviewed`. Agents only write `draft`;
  only a person flips it. The site labels drafts and the build counts them.

## Trade-offs
- Hand-set points are easy to read and change, but need tuning; scenario tests in
  `packages/build` pin the six common cases so a change that breaks one is caught.
- Task-fit thresholds are in code, not data. They are few and need tests when they change.
- The `review` flag is a promise, not a proof: the build can't tell who flipped it. Pull
  request review is the guard.

## Revisit when
The ten-archetype set (v0.2) needs rules that points can't express (for example "at least two
tools"), or testers report suggestions that feel wrong.
