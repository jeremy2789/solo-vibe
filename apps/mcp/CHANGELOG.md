# @vibe-to-prod/mcp

## 0.3.0

### Minor Changes

- `search_lessons` now also finds failure stories: short examples of common mistakes, such as a leaked key or a deleted database, each with its lesson. It also finds the 10 new teaching and small business playbooks.

## 0.2.0

### Minor Changes

- New read-only `get_checklist` tool, returning a checklist's items in order with their titles, severities and yes/no questions. Picker and task-fit results now cover 10 app shapes and 6 work areas. The same server also runs hosted on Cloudflare Workers, so you can use it without installing anything.

## 0.1.0

### Minor Changes

- First public release. Build track: Start Here, journey map, 40 lessons, 6 app shapes, 10 checks
  and the `start`, `plan`, `review` and `explain` skills. Work track: `find-tasks`, the task-fit
  check, the AI ladder and 15 playbooks in 3 domains. The MCP server is bundled into one npm
  package. Release notes: docs/releases/0.1.0.md.
