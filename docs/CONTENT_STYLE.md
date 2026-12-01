# Content style guide

How to write files in `content/`. The build checks the structure; reviewers check the words.
Content is licensed CC BY 4.0 (see LICENSE-CONTENT).

## Who we write for

Someone smart who has never worked as a developer: a founder with a prototype, or an office worker
who wants AI to take a weekly task. They are busy, a bit worried, and want to get something done.

## Plain-word rules

1. **Plain words first, real term second.** "A lock on who can see what (authorization)."
2. **Grade-8 reading level.** Short sentences (about 15 words, never over 25). Everyday words.
   One idea per sentence. The build checks it for you (see "Automatic checks" below).
3. **Say "you".** Active voice: "Bots copy your key", not "keys may be copied".
4. **No jargon without a plain meaning next to it.** If you need a term, explain it once, in
   brackets or in the same sentence.
5. **One screen per card.** About 150 to 300 words of body. Cut what does not help a decision.
   Playbooks run longer: about 400–650 words; the prompt repeats the steps by design.
6. **Warn and explain, never shame.** Say what can happen and what it costs. No "obviously",
   no "simply", no "just".
7. **Tool-neutral, no brand names in the text.** State the principle in plain words ("a proven
   sign-in service", "your code host"). Concrete examples are vendor ids that point at
   `content/vendors.yaml` (in archetype `examples` or level `tools`); never write a product name
   inline. Open tools the reader types or reads, such as Git, Postgres or an `npm` command, are
   fine. Do not sell a product.
8. **Decisions over tutorials.** Every card ends with a decision the reader can make now and the
   safe default if they are unsure.
9. **The human stays accountable.** Playbooks draft; people decide about people, money and law.

Long lists break the sentence rule fast. Split "First ask me for three things: a, b, c…" into
short sentences, or a blank-line paragraph per item.

## Every file

Markdown with a YAML frontmatter block at the top. Required in every file:

- `id`: `<type>/<file-name>`, lowercase words joined by `-`. It must match the file name.
- `title`: short, plain.
- `review`: `draft` or `reviewed`. New and agent-written files are `draft`, and the site shows a
  "Draft" label on them. Only a person who has checked the file changes it to `reviewed`; agents
  never do. The build prints how many files are still draft.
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

## Stage (`content/stages/`)

Frontmatter: `id` (`stage/<one of the 8 stage names>`), `title`, `order` (1 to 8, the stage's
place in the Build track), `question` (the plain question), `output` (what the user keeps),
`concepts`, `decisions`, `checklist` (concept, decision and check ids), `review`, `last_reviewed`.
Optional `entry_for`: the situations (`idea`, `prototype`, `live`) that start at this stage. Each
value sits on exactly one stage (today: idea, requirements, ship); the web and the `plan` skill
read it, so they always agree.
Body: free-form `## ` sections (today: `## In plain words`).

## Decision guide (`content/decisions/`)

Frontmatter: `id`, `title`, `stage`, `question`, `options` (two or more, each with `name`,
`good_for`, `watch_out`), `criteria`, `safe_default`, `revisit_when`, `review`, `last_reviewed`.
Body: free-form.

## Archetype (`content/archetypes/`)

A system shape the picker can suggest. Frontmatter: `id`, `title`, `summary`, `example`, `order`
(lower wins a tie; give simpler shapes lower numbers), `match`, `stack_tiers`,
`outgrow_signals`, `review`, `last_reviewed`.

- `match` is a list of rules: `when` (picker questions and the answers that count), `points`
  (plus for a good fit, minus for a poor one, never 0) and `because` (finishes the sentence
  "Fits because …"). Question and answer names are in `pickerQuestions` in
  `packages/schema/src/index.ts`.
- `stack_tiers` has `simplest`, `standard` and `custom`, each with a `summary`, `parts` (`what`
  plus `examples` as vendor ids) and `monthly_cost` (`min_usd`, `max_usd`). Costs are rough
  ranges; the site labels them "rough range, check current prices".
- No top-level `monthly_cost`: the build derives the archetype's range from the `simplest` and
  `standard` tiers, so it can't drift from them.

Add an archetype by adding a file; no code change is needed.

## AI level (`content/levels/`)

Frontmatter: `id` (`level/<name>`, one of the 6 ladder rungs), `title`, `order` (1 to 6),
`what_it_is`, `good_for`, `example`, `risks`, `tools` (vendor ids), `review`, `last_reviewed`.

## Domain (`content/domains/`)

Frontmatter: `id`, `title`, `summary`, `roles`, `tasks` (starter list: `task`, `frequency` as
`daily`, `weekly`, `monthly` or `rarely`, `minutes` each time, and `playbook` (`playbook/<name>`,
optional) for the playbook in this domain that does the task; web and plugin suggest it), `data_cautions`,
`expert_reviewer` (`null` until a practising expert signs it off), `review`, `last_reviewed`.

## Checklist (`content/checklists/`)

A short list a reader runs at one moment, such as before launch. Frontmatter: `id`
(`checklist/<name>`), `title`, `summary` (one plain sentence, under 200 characters), `when` (one
sentence: when to run it), `items`, `review`, `last_reviewed`.

- `items` keeps its order: put the most serious first. Aim for 6 to 12.
- A check item is just `{ id: check/<name> }`. Its severity and "How to tell" come from the check
  card, so never repeat them.
- A concept item adds `ask` and `severity`: `{ id: concept/backups, ask: …,
  severity: high }`. `ask` is a yes/no question in plain words, where yes means done. If the item
  does not apply to some apps, say how to answer: "Say yes if the app takes no money."
  Only concept ids take an `ask` for now: there are no decision pages yet, so a decision item
  would link nowhere.
- Severity drives the go/no-go rule (decision 0006): a critical or high item that is not done
  blocks launch, and so does a critical item the reader is not sure about. Medium and low never
  block, so save critical for "real people get hurt if this is wrong".
- The build fails if an item id does not exist, if a check is on no checklist, or if
  `checklist/pre-launch` is missing (the `ship-check` skill runs it).

Body: `## In plain words`: what the list is for and how the verdict works, in a few short lines.

## Story (`content/stories/`)

A short failure story: what went wrong, what it cost, and how to avoid it. Frontmatter: `id`
(`story/<name>`), `title`, `summary` (one plain sentence, under 200 characters), `checks` (at
least one check id: the fix), `concepts` (concept ids to read next), `review`, `last_reviewed`.

- **Illustrative, never a named real case.** A story is a composite of common incidents. No
  company, person or product names, and no dates or places that point at one real event.
  Start `summary` with "An example built from common cases, not one real event." The site
  labels every story as an example too.
- **No invented facts.** No statistics or exact amounts. A cost is a range a concept card already
  backs ("a bill of thousands of dollars"), or a plain effect ("days of work by hand").
- About 150 to 300 words. Tell it about "a builder" or "a shop owner", in the past or present
  tense, then turn to "you" in the lesson.

Sections:

1. `## What happened`: the steps that led to the mistake, in plain words.
2. `## What it cost`: money, time, data or trust, without made-up numbers.
3. `## The lesson`: what would have stopped it, and the habit to keep.
4. `## Tell your agent`: a prompt in quotes that checks the reader's own app for this mistake.

## Data files

- `content/vendors.yaml` is the only place product names live. Each vendor has `id`
  (`vendor/<name>`), `name`, `url` (https) and `what`. Other files point at the id, so updating a
  product is a one-file change.
  A vendor may also list `packages`: package names per check id that a scripted check looks for
  (for example `check/no-error-tracking: ["@sentry/"]`; a trailing `/` covers a whole scope). The
  build rejects packages for a check that has no script and writes them to the review skill's
  `scan-data.json`.
- `content/picker-rules.yaml` lists the constraints the picker adds: `id`, `label`, `when` and
  `because`. The site says "We suggest <label> because <because>."

There is no glossary file: the glossary is built from concept card titles and summaries.

## Automatic checks

`pnpm build` and `pnpm check` (so CI too) fail on these, naming the file:

- **Reading level.** Each Markdown file gets a Flesch-Kincaid grade over its prose: the
  frontmatter text, every section and the "Tell your agent" prompt. Code, URLs and link targets
  are left out; each list item and table cell counts as a sentence. Aim for grade 8; the build
  fails above 9. The error shows the grade and the three hardest sentences. The syllable count
  is a rule of thumb, so another tool may give a slightly different grade.
- **Sentence length.** No sentence over 25 words, in the body or the frontmatter.
- **Links.** A link in a body must point at a real page on the site (`/concepts/secrets`,
  `../checks/secrets-in-repo`, `/glossary`) or be an `https://` URL. Outside links are not
  opened, so check them by hand. An id written in backticks, such as `concept/secrets`, must
  exist (ids in plain prose are not checked).

## Translations (Vietnamese)

The site has a Vietnamese version at `/vi/` (decision 0007). Each Vietnamese file translates one
English file. The plugin and the MCP server stay English, so only translate files in `content/`.

### Steps

1. Copy the English file to the same path under `content/vi/`, with the same file name:
   `content/concepts/secrets.md` becomes `content/vi/concepts/secrets.md`. The picker rules go
   to `content/vi/picker-rules.yaml`.
2. Translate the text fields (list below) and every line of body prose, the "Tell your agent"
   prompt included. Leave everything else exactly as it is.
3. Set `review: draft` and `last_reviewed` to today. Never write `reviewed`: only a Vietnamese
   speaker who checked the file changes that.
4. Run `pnpm build`. It names the file and the field if a kept value changed.

### Text fields you translate

Only these frontmatter fields (`[]` means every entry of the list). Keep the number of entries.

| Type | Text fields |
| --- | --- |
| concept | `title`, `summary` |
| check | `title` |
| stage | `title`, `question`, `output` |
| decision | `title`, `question`, `options[].name`, `options[].good_for`, `options[].watch_out`, `criteria[]`, `safe_default`, `revisit_when[]` |
| archetype | `title`, `summary`, `example`, `match[].because`, `outgrow_signals[]`, `stack_tiers.<tier>.summary`, `stack_tiers.<tier>.parts[].what` |
| playbook | `title`, `summary`, `role`, `task`, `inputs[]`, `tools_needed[]`, `time_saved` |
| domain | `title`, `summary`, `roles[]`, `tasks[].task`, `data_cautions[]` |
| level | `title`, `what_it_is`, `good_for`, `example`, `risks[]` |
| checklist | `title`, `summary`, `when`, `items[].ask` |
| story | `title`, `summary` |
| picker-rules.yaml | `constraints[].label`, `constraints[].because` |

### What you keep exactly as in English

- Every other frontmatter value: `id`, `stage`, `level`, `severity`, `order`, `points`,
  `ladder_level`, `frequency`, `minutes`, `monthly_cost`, `when`, `detect`, `concept`,
  `related`, `concepts`, `checks`, `decisions`, `checklist`, `entry_for`, `domain`, `playbook`, `items[].id`,
  `expert_reviewer`, every `vendor/…` id, every URL and every key name.
- The `## ` headings, in English and in the same order. The site shows a Vietnamese label for
  each one. A new heading needs a label in `viHeadings` (`packages/schema`) first.
- Every link target: write `[danh sách kiểm tra](/checklists/pre-launch)`, never `/vi/…`. Translate
  the link text, keep the target. The build points the link at the Vietnamese page.
- Every text in backticks, such as `` `.env` `` or `` `concept/secrets` ``. In the "Tell your
  agent" prompt, keep commands and file names (`git rm --cached .env`, `.gitignore`) as written.
- Markers the AI writes, such as `[CHECK: …]`. Translate only the words after the colon:
  `[CHECK: date]` becomes `[CHECK: ngày]`. A marker inside backticks stays as written.

### How to write

1. **Plain everyday Vietnamese, grade-8 feel.** Write as you would explain it to a friend who
   runs a small shop. Short sentences, one idea each. No Sino-Vietnamese word where a common
   word works ("dùng", not "sử dụng" when both fit; "giúp", not "hỗ trợ").
2. **Say "bạn".** Talk to the reader as "bạn"; in prompts the reader speaks as "tôi" to the
   agent, which is "bạn". Active voice.
3. **Explain a technical term once, in brackets.** Plain Vietnamese first, the English term in
   brackets the first time on the page: "thông tin bí mật (secret)", "biến môi trường
   (environment variable)". After that, use the Vietnamese words only.
4. **No brand names in prose**, as in English (rule 7). Product names live only as vendor ids.
   Open tools the English text names, such as Git or an `npm` command, stay as they are.
5. **Meaning over words.** Translate what the sentence means, not word by word. Keep every fact,
   number and warning; add nothing.
6. **Sentence limit.** No sentence over 40 syllables (count the space-separated words). The
   build fails on a longer one and shows it. Grade level is checked in English only.
7. **Keep `summary` under 200 characters**, as in English. Save files as UTF-8 with composed
   accents (NFC), which is what normal Vietnamese keyboards type.
8. **Titles.** Write the title in Vietnamese. Where the English title has a term in brackets,
   keep that English term in brackets after the Vietnamese: "Nơi ứng dụng của bạn chạy
   (hosting)". Add one only for a word the reader will meet in tools, such as migration or
   dependency. Otherwise no brackets.

### Words to use

Use the same Vietnamese word for the same idea on every page.

| English | Vietnamese |
| --- | --- |
| secret, API key, token | thông tin bí mật (secret), khóa API (API key), mã truy cập (token) |
| environment variable | biến môi trường (environment variable) |
| host, hosting | dịch vụ chạy ứng dụng (host) |
| code host, repo | nơi lưu code, kho code (repo) |
| database | cơ sở dữ liệu (database) |
| deploy, live app | đưa lên mạng (deploy), ứng dụng đang chạy thật |
| launch, ship | ra mắt |
| agent | trợ lý AI (agent) |
| chat assistant | trợ lý chat |
| playbook | quy trình mẫu (playbook) |
| AI ladder, level | thang AI, bậc (an AI level is never "cấp" or "mức") |
| level names | exactly the `title` of each `content/vi/levels/` file: Hỏi, Giúp việc với tệp của bạn, Quy trình mẫu, Trợ lý AI tự làm việc, Trợ lý AI chạy theo lịch, Làm một công cụ (lower case mid-sentence: "bậc 2 trên thang AI (giúp việc với tệp của bạn)") |
| checklist | danh sách kiểm tra |
| critical, high, medium, low | nghiêm trọng, cao, trung bình, thấp |
| sign in, authentication | đăng nhập, xác thực đăng nhập (authentication) |
| authorization | phân quyền (authorization) |
| backup, restore | sao lưu (backup), khôi phục (restore) |
| rotate a key | đổi khóa (rotate) |
| commit | lưu vào git (commit) |
| framework | khung (framework) |
| managed service | dịch vụ có sẵn (managed service) |
| system shape, stack tier | hình dạng hệ thống, mức công nghệ |
| stage | giai đoạn |
| privacy policy, privacy notice | chính sách quyền riêng tư (privacy policy). The English uses both for the same page, so use one term |
| dependency, package | gói phần mềm (dependency), then gói; dev dependency: gói chỉ dùng lúc dựng ứng dụng (dev dependency) |
| migration | bản thay đổi cơ sở dữ liệu (migration), then bản thay đổi. A folder name such as "thư mục migrations" stays |
| schema | cấu trúc cơ sở dữ liệu (schema), then cấu trúc |
| environment | môi trường (environment) |
| staging, test copy | bản chạy thử (staging) or (test copy), as the English says |
| production, live app | bản đang chạy thật (production), ứng dụng đang chạy thật; a live or test database, key or email is "thật" or "thử" |
| test, testing | bài kiểm thử (test), kiểm thử |
| API route | đường dẫn API (API route) |
| row-level security | bảo mật theo dòng (row-level security) |
| runbook | sổ tay xử lý sự cố (runbook) |
| server, log | máy chủ (server), nhật ký (log) |
| Build track (level 6) | phần Xây dựng sản phẩm, the site's "Build something" label |
| skill (saved playbook) | kỹ năng (skill) |
| learner, student | người học (also for "student work": bài làm của người học) |
| parent | phụ huynh |
| grade, mark, score (for learners) | điểm, điểm số; "give a grade" is "cho điểm" |
| lesson plan | giáo án |
| learning goal | mục tiêu học tập |
| quiz | bài kiểm tra ngắn (never "bài kiểm thử", which is a software test) |
| rubric | bảng tiêu chí chấm (rubric), then bảng tiêu chí |
| feedback (on work) | lời nhận xét |
| placeholder (for a name) | tên thay thế (placeholder), such as Học sinh A |
| product listing | tin đăng sản phẩm |
| customer review | đánh giá của khách |
| stock, reorder | hàng trong kho, đặt thêm hàng |
| supplier | nhà cung cấp |
| product claim | lời quảng cáo (about health, safety, origin) |

## Before you open a pull request

- Run `pnpm build`. It fails with the file name and the reason if something is wrong,
  including a reading grade over 9, a sentence over 25 words or a broken link.
- Read your card out loud. If you stumble, shorten the sentence.
- One engineer reviews for accuracy, one non-technical reader for clarity.
