# Content style guide

How to write files in `content/`. The build checks the structure; reviewers check the words.
Content is licensed CC BY 4.0 (see LICENSE-CONTENT).

## Who we write for

Someone smart who has never worked as a developer: a founder with a prototype, or an office worker
who wants AI to take a weekly task. They are busy, a bit worried, and want to get something done.

## Plain-word rules

1. **Plain words first, real term second.** "A lock on who can see what (authorization)."
2. **Grade-8 reading level.** Short sentences (about 15 words, never over 25). Everyday words.
   One idea per sentence. Check with any readability tool (Flesch-Kincaid grade 8 or lower).
3. **Say "you".** Active voice: "Bots copy your key", not "keys may be copied".
4. **No jargon without a plain meaning next to it.** If you need a term, explain it once, in
   brackets or in the same sentence.
5. **One screen per card.** About 150 to 300 words of body. Cut what does not help a decision.
6. **Warn and explain, never shame.** Say what can happen and what it costs. No "obviously",
   no "simply", no "just".
7. **Tool-neutral first, concrete second.** State the principle, then name one or two popular
   tools as examples. Do not sell a product.
8. **Decisions over tutorials.** Every card ends with a decision the reader can make now and the
   safe default if they are unsure.
9. **The human stays accountable.** Playbooks draft; people decide about people, money and law.

## Every file

Markdown with a YAML frontmatter block at the top. Required in every file:

- `id`: `<type>/<file-name>`, lowercase words joined by `-`. It must match the file name.
- `title`: short, plain.
- `last_reviewed`: `YYYY-MM-DD`. Update it whenever you check the file is still right.
  Files older than 12 months are flagged at build time.

Body sections are `## ` headings, in the exact order below. No text before the first heading.
The build fails if a section is missing, extra, out of order or empty.

## Concept card (`content/concepts/`)

Frontmatter: `id`, `title`, `summary` (one plain sentence, under 200 characters), `stage`
(`idea`, `requirements`, `system-design`, `setup`, `build`, `ship`, `operate`, `evolve`),
`level` (`beginner`, `intermediate`, `advanced`), `related` (other concept ids), `last_reviewed`.

Sections:

1. `## In plain words`: what it is, with an everyday comparison.
2. `## Why it matters`: what it protects or makes possible.
3. `## What goes wrong without it`: a real-feeling example and its cost.
4. `## Your decision`: the choice to make now, and the safe default.
5. `## Tell your agent`: one prompt in quotes the reader can paste into their AI agent.

## Check (`content/checks/`)

Frontmatter: `id`, `title`, `severity` (`critical`, `high`, `medium`, `low`), `stage`, `detect`,
`concept` (the concept card that teaches the fix), `last_reviewed`.

`detect` is either `script: scripts/vibe-scan.js` (the bundled scanner has a rule for this check)
or `guidance: true` (the agent reads the code, guided by "How to tell").

Sections:

1. `## What's wrong`: the problem in one or two sentences. The first paragraph is used as the
   summary in search.
2. `## How to tell` (only for `guidance: true`): what the agent should look for, as a list.
3. `## Why it matters`: what can happen, and what it costs.
4. `## How to fix`: the fix, in steps.
5. `## Tell your agent`: a prompt in quotes.

## Playbook (`content/playbooks/`)

Frontmatter: `id`, `title`, `summary`, `domain` (`domain/<name>`), `role`, `task` (starts with a
verb: "Turn meeting notes into…"), `ladder_level` (1 to 6, see the AI ladder in docs/PLAN.md),
`inputs`, `tools_needed`, `time_saved`, `last_reviewed`.

Sections:

1. `## When to use`: the situation, and when not to use it.
2. `## Steps`: numbered steps the assistant follows.
3. `## Output format`: exactly what the result looks like.
4. `## Review checklist`: what the person checks before using the result.
5. `## Data rules`: what must never be pasted in, and which tools are allowed.
6. `## Tell your agent`: the copy-paste version for assistants without skills. One prompt in
   quotes that works on its own: it asks for the inputs, repeats the data rules, gives the steps
   and the output format, and ends by telling the person to check the result. Separate its
   paragraphs with a blank line; single line breaks are joined when the prompt is copied.
7. `## Last step: human check`: the person reads, fixes and signs off. Always last.

## Before you open a pull request

- Run `pnpm build`. It fails with the file name and the reason if something is wrong.
- Read your card out loud. If you stumble, shorten the sentence.
- One engineer reviews for accuracy, one non-technical reader for clarity.
