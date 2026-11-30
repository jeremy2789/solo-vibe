# 0003: Picker and task-fit are rules over content data

- Status: accepted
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
  reason per rule, in file order. When no archetype scores above 0 (no answers, or no rule
  fired) `pick` returns `best: null` and `runnerUp: null` instead of a shape with no reasons.
- **Task fit.** Minutes per month = minutes × runs (daily 20, weekly 4, monthly 1, rarely 0.25).
  An hour a month or more is "high" time saved. Harm `low` is the safe side; `medium` and `high`
  are the risky side. That gives four boxes: start here, add checks, nice to have, keep it
  yours. The ladder level follows frequency and data tools. High harm caps it at a playbook
  (3), because people decide about people, money and law; medium harm needs no cap, since its
  rule already tops out at an agent you approve (4).
- **One reason line per quadrant.** `taskFit` returns `reason`, one of four fixed lines that say
  the cost and leave the choice open, with the level as a ceiling, for example "It saves little
  time and a mistake is costly, so it is fine to keep doing it yourself. If you hand it over,
  stop at level 3." Web and plugin show this line, so they say the same thing. `why` only
  describes what the level gives, so it never contradicts the quadrant.
- **Ranking and playbook links.** `rankTasks` (Start here first, then more minutes a month; ties keep
  input order) picks the tasks to hand over first, and a domain starter task names its playbook
  (`playbook: playbook/<id>`), so web and plugin suggest the same tasks and playbooks, not a guess by level.
- **Where a builder starts is content.** A stage's `entry_for` names the situations that begin
  there: just an idea at Idea, a prototype at Requirements, already live at Ship (not Operate),
  because a vibe-coded live app's biggest gap is secrets and the security checklist. The build
  checks each situation is on exactly one stage; web and plugin read it, so they agree.
- **Draft state.** Every content file has `review: draft | reviewed`. Agents only write `draft`;
  only a person flips it. The site labels drafts and the build counts them.
- **Content model changes in M1.** Stage `number` became `order`, and stages gained `output`.
  There is no glossary type (V0.1.md listed one): the glossary is built from each concept's
  `title` and `summary`. An archetype's top-level `monthly_cost` is the simplest-to-standard
  range, derived by the build from the tiers (not written in content), so it can't drift.

## Approved by the tech lead (2026-11-30)
- (a) The task-fit thresholds as written above.
- (b) Quadrant names `start-here`, `add-checks`, `nice-to-have`, `keep-it-yours`, each with its
  own reason line.
- (c) Rough cost estimates are fine for v0.1 while the files are draft, shown with "rough range,
  check current prices" wherever a cost appears.

## Trade-offs
- Hand-set points are easy to read and change, but need tuning; scenario tests in
  `packages/build` pin the common cases and one web-intake answer set per archetype (v0.2: 10),
  so a change that breaks one is caught.
- Content site and static site are split only by expected readers (`users: thousands`). Add an
  `updates` question when real users land on the wrong one.
- Task-fit thresholds are in code, not data. They are few and need tests when they change.
- The `review` flag is a promise, not a proof: the build can't tell who flipped it. Pull
  request review is the guard.

## Revisit when
The ten-archetype set (v0.2) needs rules that points can't express (for example "at least two
tools"), or testers report suggestions that feel wrong.

Level 6 (build a tool) is only reachable with low harm, so big daily high-harm tasks never point
to the Build track. Revisit if testers have such tasks and want a tool built with checks.
