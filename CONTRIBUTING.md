# Contributing

Thanks for helping. You do not need to be a developer to contribute: most of this project is
plain-word writing.

## Ways to help

- **Write a concept card.** One screen that explains one idea. This is the standard first issue.
- **Fix wrong or outdated advice.** Open an issue or a pull request that changes the card.
- **Report a false alarm or a missed mistake** from the `review` skill, with a small example.
- **Write a playbook** for a task you do well at work.

## Writing content

1. Read [docs/CONTENT_STYLE.md](docs/CONTENT_STYLE.md). It shows the exact structure of each file.
2. Copy an existing file in `content/` of the same type and change it.
3. Set `last_reviewed` to today's date.
4. Run `pnpm install` and `pnpm build`. If a file breaks a rule, the build names the file and
   the reason; it also checks the reading level, sentence length and links
   ([how](docs/CONTENT_STYLE.md#automatic-checks)). The site uses Astro, which sends usage data
   by default; turn it off once per machine with `pnpm --filter web exec astro telemetry disable`.

Each card is reviewed by one engineer for accuracy and one non-technical reader for clarity.

## Writing code

1. Read [AGENTS.md](AGENTS.md) and [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md), plus the
   `AGENTS.md` in any package you touch.
2. Keep business rules in `packages/engine` as pure functions. Never hand-edit `plugin/skills/`;
   it is generated.
3. Add tests with your change. `pnpm check` must pass.
4. If your change affects users, add a changeset: `pnpm changeset`. Write the note for
   non-technical readers.

## Pull requests

Small pull requests, one change each. Say what changed and why in plain words. By contributing
you agree that code is licensed MIT and content in `content/` is licensed CC BY 4.0.

Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).
