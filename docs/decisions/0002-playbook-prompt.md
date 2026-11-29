# 0002: Copy-paste prompt on every playbook

- Status: accepted
- Date: 2026-11-29

## Question
PLAN.md says every playbook also ships as a copy-paste prompt for assistants without skills.
Where does that prompt live?

## Decision
A required `## Tell your agent` section on playbooks, the same mechanism concepts and checks
already use. It sits just before `## Last step: human check`, so the human check stays last.
The web reads it with the same `promptOf(sections)` helper; the generated SKILL.md includes it.

## Trade-offs
- One mechanism for all prompts; no new field type, no second parser.
- Prompts are found by heading, not position, because playbooks end with the human check.
- Multi-paragraph prompts can't hold Markdown tables (single line breaks are joined), so output
  formats are described in words.

## Revisit when
A playbook needs per-assistant prompt variants, or prompts need structured inputs.
