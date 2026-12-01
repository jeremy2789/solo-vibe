# Development plan: idea-to-production guide for vibe coders

Nov 29, 2026 · @Jeremy

## Summary

Build an open-source guide that closes two knowledge gaps for non-technical people: how to take a software idea to a running, well-maintained product, and how to hand everyday work tasks to AI agents safely, in any job. A web platform teaches both; an agent plugin puts the same knowledge inside the user's own agent so it guides them and warns them before a costly mistake.

Working name: **Vibe to Prod** (placeholder until the name is decided).

- **For:** non-technical builders (founders, designers, PMs, small business owners, career switchers) and working professionals in any role who want AI to take routine tasks.
- **Two tracks:** *Build* takes an idea to production and keeps it healthy; *Work* finds the tasks in a person's job that an agent can take and gives them ready-made playbooks, across marketing, support, operations, sales, HR, finance, teaching and more.
- **One brain, two surfaces:** a single knowledge base of plain-language lessons, decision guides, checks and playbooks, compiled into the web platform and the agent plugin, so the two never disagree.
- **Web platform:** answers "where do I start?" for both tracks; recommends a system design for builders and a level of AI for each work task.
- **Agent plugin:** ships as Agent Skills plus an MCP server. Build skills work in coding agents (Claude Code, Codex, Cursor, Copilot, Gemini CLI); work playbooks also install in everyday assistants such as ChatGPT, Microsoft Copilot and Claude.
- **First release (v0.1):** about 12 weeks of part-time work. Build: Start Here, journey map, 40 concept cards, 6 archetypes, 4 skills and 10 checks. Work: task-fit check, AI ladder and 15 playbooks in 3 domains.

## The problem and who it's for

Vibe coders can get an agent to produce a working demo, but they cannot see what is missing. So they ship apps that leak data, lose data, or break every time they change something.

The knowledge black hole has three layers:

1. **Unknown unknowns.** They don't know that authentication, backups, environments, migrations or monitoring exist, so they never ask the agent for them.
2. **No way to judge.** The agent proposes a stack, a design or a fix, and they cannot tell whether it fits their situation.
3. **No picture of life after launch.** Hosting costs, updates, incidents, data growth, and handing the code to a developer one day.

**The same gap exists at work.** Most people use AI as a chat box for one-off questions. They don't know which of their weekly tasks an agent could take, how far to trust the output, or how to turn one good result into a routine the whole team can reuse.

| Persona | Situation | First question they need answered |
| --- | --- | --- |
| Solo founder | Has an idea and a prototype from Lovable or Cursor; wants paying users | Is this safe to launch, and what's missing? |
| Domain expert (shop owner, teacher, clinic manager) | Wants a tool for their own business | What is the simplest setup that won't lose my data? |
| Designer or PM | Builds prototypes to test ideas; may hand off to engineers | How do I structure it so engineers can take it over? |
| Career switcher or student | Learns by building real projects | Why does it work this way, not just how? |
| Working professional (marketer, support agent, HR, accountant, teacher) | Repeats the same reports, emails and admin every week; uses AI only as a chat box | Which of my tasks can AI take, and how do I check its work? |

**What exists today, and the gap.** Short courses teach one tool in a few hours and only one of the six in a 2026 ranking covers security, deployment and upkeep after launch ([DataCamp's 2026 ranking](https://www.datacamp.com/blog/best-vibe-coding-course-for-non-technical-founders)). The closest project is [Open Vibe](https://dev.to/wasp/open-vibe-ship-your-saas-with-ai-without-getting-stuck-e2h) by Wasp: free and open source, with an agent that tutors you, but its final phase builds on one template (Open SaaS) and it does not cover running an app after launch. Developer roadmaps such as roadmap.sh are written for people becoming engineers, not for people directing an agent.

For AI at work, general courses mostly teach prompting principles rather than playbooks for a specific job ([DataCamp](https://www.datacamp.com/blog/best-vibe-coding-course-for-non-technical-founders)). This project fills both gaps by being tool-neutral, decision-first (which system design or which level of AI fits my real situation), covering the whole life of the product, living inside whichever agent the user already uses, and teaching AI at work role by role with ready-made playbooks.

## Product principles

Every feature and every piece of content is judged against these ten rules.

1. **Start where they are.** The first question is "what do you want to get done?", never "learn Git" or "learn prompting".
2. **Plain words first, real term second.** "A lock on who can see what (authorization)." Every term links to a one-screen concept card.
3. **Just in time.** Teach a concept at the moment the project or task needs it, not in a 40-lesson course up front.
4. **Decisions over tutorials.** Every lesson ends with a decision the user can make now, plus the safe default if unsure.
5. **Opinionated defaults, honest trade-offs.** Recommend one path, then say what it costs and when they will outgrow it.
6. **Warn and explain, never block or shame.** The plugin flags problems by severity and explains the cost of ignoring them; the user stays in charge.
7. **Tool-neutral core, concrete examples.** Principles hold for any stack or assistant; examples show one or two popular ones so it never feels abstract.
8. **Free and no sign-up.** The web works without an account; progress lives in the browser.
9. **One source of truth.** Web and plugin read the same content, so they never give different answers.
10. **The human stays accountable.** AI drafts and acts; the person checks, decides and signs off. Decisions about people, money and law stay human.

## How it fits together

&#91;embedded content: System architecture · one source, three outputs\]

Contributors edit only the knowledge base; the build step regenerates the website, the plugin and the MCP index from it, so one fix lands everywhere in the same release.

## Build track: 8 stages from idea to long-run operation

The Build track is organised around these 8 stages; each one asks a plain question, teaches the few concepts needed to answer it, and ends with a decision and a saved output.

| # | Stage | The plain question | Key concepts taught | Output the user keeps |
| --- | --- | --- | --- | --- |
| 1 | Idea | What problem, for whom, and how will I know it works? | Problem statement, target user, MVP scope, success metric | One-page brief |
| 2 | Requirements | What must it do, and what must never go wrong? | User stories, non-functional needs (users, data sensitivity, uptime, money) | Requirement profile (feeds the system design picker) |
| 3 | System design | What shape should the system be? | Frontend, backend, database, hosting, managed services vs custom, build vs buy | Architecture decision record |
| 4 | Setup | How do I set up so I never lose work? | Git and GitHub, environments, secrets, AGENTS.md | Repo with rules file and separate test and live environments |
| 5 | Build | How do I direct the agent well? | Small steps, specs, data model, auth, APIs, testing basics | Working features with tests |
| 6 | Ship | Is it safe to put in front of real users? | Security checklist, domain and HTTPS, privacy basics, payments | Passed launch checklist |
| 7 | Operate | How do I know it works, and fix it when it doesn't? | Logs, error tracking, uptime, backups and restore, incidents, costs | Runbook and backup plan |
| 8 | Evolve | How do I keep changing it without breaking it? | Dependency updates, migrations, tech debt, scaling, analytics, hand-off to a developer | Maintenance calendar |

Users rarely start at stage 1. Someone with a live prototype enters at stage 6, and the Start Here flow sends them back only to the earlier gaps that matter (for example, "you have no backups").

## Work track: AI agents for everyday work

The Work track teaches non-technical professionals in any role to find the tasks in their job that an agent can take, hand them over safely, check the result, and turn what works into a reusable playbook.

**Six steps, the same in every domain**

1. **Map your job.** List the tasks you repeat each week and roughly how long they take. Each role has a starter list, so nobody starts from a blank page.
2. **Pick what to hand over first.** The task-fit check places each task by time saved and by the harm done if the AI gets it wrong (drawing below).
3. **Choose the right level of AI.** Climb the AI ladder only as high as the task needs.
4. **Use or write a playbook.** Start from a ready-made playbook for your role, or turn your own routine into one: context, inputs, steps, output format, quality bar.
5. **Check and stay safe.** Every playbook ends with a review checklist and the data rules for that task.
6. **Measure and share.** Note time saved and fixes needed each week, then share proven playbooks with your team.

&#91;embedded content: Task-fit check · time saved vs harm if wrong\]

The check asks four questions per task (how often, how long, what happens if it's wrong, which tools hold the data) and places it in one of these four boxes; the examples are typical, and each user's own tasks land where their answers put them.

**The AI ladder**

| Level | What it is | Good for | Example |
| --- | --- | --- | --- |
| 1. Ask | A chat assistant; you paste in what it needs | One-off drafting, summarising, explaining | Rewrite a customer reply in a calmer tone |
| 2. Assist with your files | The assistant is connected to your documents, email or calendar | Tasks that need your own context | Summarise this week's tickets from the shared inbox |
| 3. Playbook | A saved skill the assistant follows the same way every time | Weekly tasks with a fixed format and quality bar | Monthly sales report in the company template |
| 4. Agent that acts | The agent does multi-step work with tools; you approve the key steps | Research, data clean-up, updating systems | Research 20 leads and add them to the CRM for review |
| 5. Scheduled agent | Runs by itself on a schedule or trigger | Stable, frequent, low-risk tasks | Every Monday, email the team last week's order summary |
| 6. Build a tool | A small app made for the job | Routines that outgrow a playbook | Hands over to the Build track |

**Domains and starter playbooks**

| Domain | Daily tasks an agent can take | Starter playbooks | Release |
| --- | --- | --- | --- |
| Marketing and content | Drafting posts, repurposing content, campaign reports | Weekly social calendar, blog post to newsletter, campaign recap | v0.1 |
| Customer support | Reply drafts, ticket triage, FAQ updates | Reply in our tone, daily ticket digest, FAQ from recent tickets | v0.1 |
| Operations and admin | Meeting notes, SOPs, scheduling, spreadsheet clean-up | Notes to action items, write an SOP, clean a spreadsheet | v0.1 |
| Sales | Lead research, follow-ups, CRM updates | Research a lead, follow-up after a call, weekly pipeline summary | v0.2 |
| HR and recruiting | Job posts, interview guides, onboarding plans | Job post from notes, interview scorecard, first-week plan | v0.2 |
| Finance and accounting | Expense categories, variance notes, invoice checks | Month-end commentary, invoice against purchase order | v0.2 |
| Teaching and training | Lesson plans, quizzes, feedback drafts | Lesson from a topic, quiz from course material, feedback draft | v0.3 |
| Small business and retail | Product descriptions, supplier emails, sales recaps | Product listing, supplier follow-up, weekly sales recap | v0.3 |
| Specialist fields (legal, health admin, real estate and more) | Added by contributors who work in the field | Reviewed by a practising expert before release | v1.0 |

**Where playbooks run.** Each playbook is built as an Agent Skill, so users install it in the assistant they already use. ChatGPT lets users create skills in chat or upload SKILL.md skills built elsewhere ([OpenAI Academy, Apr 2026](https://openai.com/academy/skills)). Microsoft Copilot accepts a SKILL.md file or zip in its Premium tier ([Microsoft Support](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot)). Claude apps and the coding agents above read the same format. Every playbook also has a copy-paste prompt version for assistants without skills.

**Safety rules for work**

- Follow your employer's AI policy and use approved tools for company data.
- Never paste passwords, customer personal data or confidential contracts into an unapproved tool; each playbook lists what must stay out.
- You own the output: the last step of every playbook is a human check.
- Decisions about people, money and law (hiring, firing, grades, payments, contracts) stay human; AI may draft, never decide.

## Web platform

A first-time visitor should get a personal path and a first step in under 3 minutes, without signing up or reading a single technical word they don't understand.

**First visit, step by step**

1. The home page asks one thing: "What brings you here?" with two big choices: **Build something** or **Make my daily work easier with AI**.
2. Builders describe their idea (tappable examples such as "a booking app for my salon") and say where they are: just an idea, a prototype, or already live. Workers pick their role and tick the tasks they repeat each week from a starter list.
3. Six to eight tap-to-answer questions in everyday language. Builders: who uses it, does it take money, what data it holds. Workers: how often, how long, what happens if it's wrong, which tools they already use.
4. Result page. Builders get their stages, the first 3 steps, a recommended system design and the plugin install line. Workers get their top 3 tasks to hand over, the right level of AI for each, and matching playbooks to install.

| Feature | What it does | Release |
| --- | --- | --- |
| Start Here | The intake above; produces a personal path and a requirement profile | v0.1 |
| Journey map | The 8 stages as a visual map; each stage shows its lessons, decisions and checklist, with progress saved in the browser | v0.1 |
| Concept cards | One screen each: what it is, why you care, what goes wrong without it, what to tell your agent | v0.1 (40 cards), v1.0 (150+) |
| "Tell your agent" prompts | Copy-ready prompts at the end of every card and checklist item | v0.1 |
| Glossary and search | Every term with a plain definition, searchable | v0.1 |
| System design picker | Requirement questions to architecture, stack options, trade-offs and monthly cost range | v0.1 basic, v0.2 full |
| Checklists | Pre-launch, security, before hand-off, monthly maintenance | v0.2 |
| Project health report | Paste the plugin's review report to see a score and next steps | v0.3 |
| Failure stories | Short real cases (leaked API key, deleted database) and the lesson | v0.3 |
| Translations | English first, Vietnamese next, then community languages | v1.0 |
| Job map and task-fit check | Pick a role, tick weekly tasks, see which to hand to AI first and which to keep | v0.1 |
| AI ladder | The six levels of AI help, from a chat box to a scheduled agent, with when to use each | v0.1 |
| Playbook library | Ready-made playbooks by role and task, each with a review checklist; install as a skill or copy as a prompt | v0.1 (15), v1.0 (120+) |
| Team playbooks | Bundle a set of playbooks for a team, with a simple time-saved log | v0.3 |

**UX rules:** mobile-first; one idea per screen; reading level around grade 8; every page ends with "what to do next"; no login in v0.x.

## System design picker

The picker turns about 12 everyday questions into one of 10 architecture archetypes, with a recommended stack, the trade-offs, a monthly cost range, and the signs they will outgrow it. This is the core answer to "how do I pick the right way?".

**The questions** (each one exists because it changes the design)

- Who uses it: just me, my team, or the public?
- How many people at the same time in the first year: under 100, hundreds, thousands or more?
- Do people log in? Are there different roles (admin, staff, customer)?
- Does it handle money: none, one-off payments, subscriptions, or payouts to other people?
- What data does it keep: public, personal, or sensitive (health, finance, children)?
- Where are the users? (Sets privacy rules such as GDPR and where data is stored.)
- Phone: a website that works on mobile, an app-store app, or must it work offline?
- Does anything need to update live (chat, shared boards, live scores)?
- Does it use AI: call a model, search your own documents, or act on its own?
- Which other tools must it connect to (email, calendar, payments, CRM, spreadsheets)?
- Monthly hosting budget?
- Who will look after it in a year: me, a hired developer, or an agency?

| Archetype | Example | Typical shape | Outgrow it when |
| --- | --- | --- | --- |
| Static site | Portfolio, landing page | Static hosting plus a form service | You need logins or stored data |
| Internal tool | Stock tracker for a shop | Managed backend (database + auth) with a simple UI | Many teams, complex permissions or integrations |
| Standard web app | Booking app for a salon | Full-stack framework, managed Postgres, auth provider | Heavy background work or very high traffic |
| Subscription SaaS | B2B reporting tool | Web app plus payments, multi-tenant data, transactional email | Enterprise needs: SSO, audit logs, data residency |
| Marketplace | Tutors and students | SaaS shape plus split payouts, moderation, search | Fraud, disputes and scale need dedicated systems |
| Mobile app | Habit tracker | Cross-platform app plus managed backend, push notifications | Native-only features or offline sync conflicts |
| Realtime app | Team chat, live board | Web app plus a realtime service | Message volume needs its own infrastructure |
| AI assistant | Chatbot over your own documents | Model API, vector search, usage limits, cost tracking | Accuracy or cost needs custom retrieval and evaluation |
| Content site | Blog, docs, community news | Headless CMS plus static or edge rendering | Personalisation or member areas |
| Automation | Form to spreadsheet to email | Workflow tool or scheduled functions | Logic grows into a real app |

**How a recommendation is formed.** Rules, not an AI guess, so the same answers always give the same result and every suggestion can say why ("we suggested managed auth because you said you store health data"). Each answer adds constraints, for example sensitive data requires managed auth, encryption, backups and a chosen data region. The best-matching archetype wins, then the user picks a stack tier: **Simplest** (managed backend, least to maintain), **Standard** (full-stack framework plus managed database) or **Custom** (only with a developer).

**Output.** A decision record the user saves into the repo as `docs/decisions/0001-architecture.md`. The agent plugin reads it, so the agent builds what was decided instead of improvising. Archetypes and rules are data files, so contributors can add new ones without touching code. Named products appear only as examples, kept in one vendor file that is easy to update.

## Agent plugin

The plugin makes the user's own agent behave like a patient senior engineer: it plans with them, checks what was built, and explains each problem in plain words with a link to learn more. For the Work track it acts as a coach that finds tasks to hand over and runs playbooks the same way every time. One skills folder is the core; thin manifests wrap it for each agent.

**Formats to ship** (as of November 2026)

| Format | Read by | What we ship in it |
| --- | --- | --- |
| [Agent Skills](https://agentskills.io) (`SKILL.md` folders) | 70+ platforms, including ChatGPT, Cursor, GitHub Copilot and VS Code ([Anthropic, Oct 2026](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)) | All core skills, their scripts and reference files |
| [Agent Plugins 1.0](https://agent-plugins.org/) (`plugin.json` + `skills/` + `mcp.json`) | ChatGPT and Codex, Cursor, GitHub Copilot, Kiro and VS Code at launch ([The Next Web, Aug 2026](https://thenextweb.com/news/openai-agent-plugins-open-standard-skills-mcp)) | One package: skills plus the MCP server |
| [Claude Code plugin](https://code.claude.com/docs/en/plugins-reference) (`.claude-plugin/plugin.json`) | Claude Code; adds hooks, subagents and slash commands on top of skills | Same skills, plus opt-in hooks and a reviewer subagent |
| AGENTS.md template | Codex, Cursor, Copilot and others; Claude Code reads it when no CLAUDE.md exists, since v2.1.277 ([Simon Willison, Sep 2026](https://simonwillison.net/2026/Sep/18/thariq-shihipar/)) | A project rules file the `start` skill writes into the user's repo |
| MCP server | Any MCP client | Read-only tools: search lessons, get a checklist, run the picker, list checks |
| Skill upload in everyday assistants | ChatGPT, Microsoft Copilot (Premium) and Claude apps (sources in the Work track section) | Work playbooks as SKILL.md or zip files, plus a copy-paste prompt version for any assistant |

**Skills**

| Skill | What the user says | What it does | Release |
| --- | --- | --- | --- |
| `start` | "I have an idea" | Interviews the user, writes `docs/brief.md` and the requirement profile, runs the picker rules, writes the decision record and AGENTS.md | v0.1 |
| `plan` | "What's next?" | Breaks the next feature into small steps, explains each in plain words, asks before big or risky changes | v0.1 |
| `review` | "Where did I go wrong?" | Scans the project against the checks catalogue; reports what, why it matters, how bad, how to fix, and a link to the concept card | v0.1 |
| `explain` | "What is this?" | Explains a file, an error or a term at the user's level | v0.1 |
| `ship-check` | "Can I launch?" | Go / no-go against the pre-launch checklist | v0.2 |
| `maintain` | "Monthly check-up" | Updates, backup restore test, error review, cost review | v0.3 |
| `handoff` | "I'm hiring a developer" | Writes README, architecture overview and setup steps a developer will accept | v0.3 |
| `find-tasks` | "What can AI do for my job?" | Interviews the user about their role and week, builds a job map, runs the task-fit check, suggests a level and playbook per task | v0.1 |
| Domain playbook packs | "Write this week's support digest" | Each playbook is its own skill, grouped by domain; the assistant follows it and ends with the review checklist | v0.1 (3 domains) |
| `make-playbook` | "Turn this into a routine" | Turns a task the user does well into a new playbook skill with inputs, steps, output format, data rules and checks | v0.2 |

**Checks catalogue: how the plugin knows where they went wrong**

| Check | Severity | How it is detected |
| --- | --- | --- |
| Secrets in code or a committed `.env` file | Critical | Bundled script: pattern scan of files and git history |
| Database or API open to anyone (no auth, no row-level rules) | Critical | Agent reads config and routes, guided by the check's "how to tell" notes |
| No backups, or a restore never tested | High | Config check plus a question to the user |
| Testing directly on the live app (one environment) | High | Config and deploy settings |
| Destructive database change without a migration | High | Diff of schema files |
| No version control or no `.gitignore` | High | Bundled script |
| Dependencies with known vulnerabilities | Medium to High | Package manager audit command |
| No error tracking or logs | Medium | Dependency and config scan |
| No tests on login or payment paths | Medium | Test file scan |
| Personal data without a privacy policy or consent | Medium | Content and route scan |

Two kinds of checks keep it reliable: **deterministic scripts** for what can be detected exactly, and **judgement checks** with written "how to tell" guidance for what needs reading the code. Both are measured by evals (see Quality).

**Tone and safety rules**

- Severity first, one fix at a time, never fixes without asking.
- Always says the cost of ignoring a warning, then lets the user decide.
- Hooks are opt-in and quiet by default (for example a secret scan before commit).
- Runs locally and sends nothing; no telemetry unless the user opts in.
- Critical findings on money, health or children's data also say when to get a professional review.

## Content model

All knowledge lives in one `content/` folder as Markdown files with structured frontmatter; a build step turns it into web pages, skill reference files and the MCP search index. Contributors only ever edit Markdown.

| Type | Example id | Key fields | Used by |
| --- | --- | --- | --- |
| Concept card | `concept/authentication` | plain summary, why it matters, what goes wrong without it, tell your agent, stage, level, related | Web cards, `explain` |
| Stage | `stage/ship` | plain question, concepts, decisions, checklist | Journey map, `plan` |
| Decision guide | `decision/choose-database` | question, options, criteria, safe default, when to revisit | Web, picker, `start` |
| Archetype | `archetype/subscription-saas` | match rules, stack tiers, cost range, outgrow signals | Picker |
| Check | `check/secrets-in-repo` | severity, stage, detection (script or guidance), explanation, fix, prompt, concept link | `review`, `ship-check`, web checklists |
| Checklist | `checklist/pre-launch` | ordered list of check ids | Web, `ship-check` |
| Story | `story/leaked-api-key` | what happened, what it cost, the lesson, related checks | Web |
| Domain | `domain/customer-support` | roles, common weekly tasks, data cautions, expert reviewer | Work track pages, find-tasks |
| Playbook | `playbook/support-weekly-digest` | role, task, ladder level, inputs, steps, output format, review checklist, data rules, tools needed, time saved | Playbook library; exported as a skill and as a prompt |
| AI level | `level/scheduled-agent` | what it is, good for, risks, tools that offer it | AI ladder, task-fit check |

Example of one check file:

```markdown
---
id: check/secrets-in-repo
severity: critical
stage: setup
detect:
  script: scripts/scan-secrets.ts
concept: concept/secrets
last_reviewed: 2026-12-01
---
## What's wrong
A password or API key is saved inside your code. Anyone who sees the code can use it.

## Why it matters
Bots scan public repos for keys within minutes and run up bills or steal data.

## How to fix
Move it to an environment variable, then rotate (replace) the key.

## Tell your agent
"Move every secret in this project to environment variables, add .env to .gitignore, and list which keys I must rotate."
```

**Rules for content:** every check links to a concept; every concept ends with "tell your agent"; every file has a `last_reviewed` date and is flagged after 12 months; schemas are validated in CI so a broken file never ships.

## Tech stack and repo layout

A TypeScript monorepo with a static-first website and no backend in v0.x: cheap to host, easy for contributors, and nothing to secure but the build.

| Part | Choice | Why |
| --- | --- | --- |
| Monorepo | pnpm workspaces + Turborepo, Changesets for versions | One install, shared types, automated releases |
| Website | Astro with React islands, Tailwind; Starlight for the card library | Content-first and fast; interactive only where needed (Start Here, map, picker) |
| Search | Pagefind | Static index, no server |
| Hosting | Cloudflare Workers static assets for the website (free tier); Workers with Hono for a hosted MCP endpoint in v0.2 | Near-zero cost for an open-source project; a stack you are already moving to. Workers static assets instead of Pages: the one deploy token (Workers Scripts, Edit) covers both, and Pages would need another permission |
| User state | Browser storage for progress; requirement profile encoded in a shareable URL | No accounts and no personal data to protect in v0.x |
| Engine | Pure TypeScript functions for picker rules and the check runner | The web, the MCP server and plugin scripts give the same answer |
| MCP server | Official TypeScript MCP SDK, stdio via `npx`, Streamable HTTP when hosted | Works locally in any MCP client |
| Validation | Zod schemas for every content type | Bad content fails CI, not users |
| Tests | Vitest for engine and scripts, Playwright for the web flows | Fast unit tests plus real browser checks |
| CI | GitHub Actions: schema check, link check, reading-level check, build, evals | Every PR is verified the same way |

```text
vibe-to-prod/
  content/              knowledge base (CC BY 4.0)
    concepts/ stages/ decisions/ archetypes/ checks/ checklists/ stories/ domains/ playbooks/
  packages/
    schema/             content types and validation
    engine/             picker rules and check runner
    build/              compiles content into web, skills and MCP index
  apps/
    web/                Astro site
    mcp/                MCP server
  plugin/
    plugin.json         Agent Plugins manifest
    mcp.json
    skills/             generated SKILL.md folders, scripts, references
    .claude-plugin/     Claude Code manifest, hooks, reviewer subagent
  templates/AGENTS.md
  evals/                sample projects with seeded mistakes, scoring
  docs/decisions/       this project's own decision records
  AGENTS.md             rules for agents working on this repo
```

The build step is the key piece: skills are generated from `content/`, never hand-edited, so a fix to one concept card updates the website, every agent format and the MCP index in the same release.

## Roadmap

v0.1 is the first public release, about 12 weeks in; each later release starts only when the one before passes its gate. Both tracks ship in every release; the last line of each phase is the Work track.

&#91;embedded content: Roadmap · 5 releases, 5 gates\]

If a gate fails, the next release waits and the time goes into fixing what the gate measured, usually content clarity or false alarms.

## Open-source setup

Split licences so code is easy to reuse and content stays credited: MIT (or Apache-2.0) for code, CC BY 4.0 for everything in `content/`.

- **Repo files on day one:** README with a 30-second demo GIF, LICENSE and LICENSE-CONTENT, CONTRIBUTING, CODE\_OF\_CONDUCT (Contributor Covenant), SECURITY.md, a content style guide, and an AGENTS.md so contributors' agents follow the rules.
- **Issue templates:** new concept card, wrong or outdated advice, check false alarm, missed mistake, translation.
- **Governance:** you decide everything until v1.0; then add a maintainer per journey stage. The project's own choices go in `docs/decisions/`, which also shows users what a decision record looks like.
- **Contribution path:** "write one concept card" is the standard good-first-issue; each card is reviewed by one engineer for accuracy and one non-technical reader for clarity.
- **Releases:** semantic versions for the plugin and MCP server via Changesets; GitHub Releases with notes written for non-technical users.
- **Distribution:** a Claude Code marketplace file in the repo (`.claude-plugin/marketplace.json`, avoiding reserved names), the MCP server on npm, skills in public skill registries, and the Agent Plugins package for the other agents.
- **Disclaimer:** content is education, not a security audit or legal advice; shown on the site and in every `review` report.

## Quality

The plugin is only useful if it catches real mistakes without crying wolf, so it is measured like a product, not reviewed by feel.

- **Plugin evals.** Start with 10 small sample projects (growing to 30), each seeded with known mistakes, plus clean control projects. Run each supported agent with the plugin and score three things: detection rate, false-alarm rate, and explanation quality (plain, correct, actionable, scored by a rubric). Runs in CI before every release.
- **Usability tests.** Every release, 5 non-technical testers in think-aloud sessions with four tasks: find where to start, pick a design for your own idea, ask your agent what you did wrong (then paste its report into the health check), and find which work tasks to hand to AI. A task fails if they need help. The release passes when every task passes for at least 4 of 5 people. Kit: docs/usability/.
- **Content review.** Engineer review for accuracy, non-technical review for clarity, an automated reading-level check in CI, and the `last_reviewed` date on every file.
- **Dogfooding.** Build this project with the plugin installed, and fix every false alarm it raises on its own repo.

## Success metrics

The north-star measure is whether users ship safer products, approximated by mistakes caught and fixed; the targets below are starting guesses to revisit after v0.1.

| Metric | Target by v1.0 | How measured |
| --- | --- | --- |
| Start Here completion | 60% of visitors who begin it | Privacy-friendly analytics (self-hosted Umami or Plausible), no personal data |
| Time from landing to personal path | Under 3 minutes | Same |
| Plugin installs | 2,000 | Marketplace, npm and registry counts |
| Seeded mistakes detected | 90% or more | Evals |
| False alarms | 10% or fewer | Evals |
| Users who fixed at least one finding | 50% of `review` runs (opt-in reporting) | Opt-in anonymous count from the plugin |
| Confidence before vs after | +1.5 on a 1–5 scale | Two-question survey at the end of Start Here and after a month |
| Outside contributors with a merged PR | 10 or more | GitHub |
| Playbooks used on a real task (Work track) | 40% of people who open one | Opt-in anonymous count from the site and plugin |
| Time saved per Work-track user | 2 hours a week or more (self-reported) | Short survey after a month of use |

GitHub stars are tracked but not a target.

## Risks and mitigations

The biggest risk is scope: "all of software engineering" never ships, so every release has a fixed card count and a written list of what is not covered.

| Risk | What happens | Mitigation |
| --- | --- | --- |
| Scope explodes | Nothing ships; content is shallow everywhere | 8 fixed stages, card budget per release, a public "not covered yet" list |
| Advice goes stale | Tools and prices change monthly; guidance becomes wrong | Stack-neutral principles; vendor names in one file; `last_reviewed` dates; "outdated advice" issue template |
| Agent formats keep changing | Plugin breaks in one agent | Generate every format from one source; Agent Skills as the stable core; per-agent evals |
| Plugin nags or raises false alarms | Users uninstall it | Severity levels, quiet mode, false-alarm rate as a release gate, hooks opt-in |
| Wrong security or legal advice | User harm and lost trust | Engineer review on every Critical check, clear disclaimer, "get a professional" triggers for money, health and children's data |
| Solo maintainer burnout | Project stalls after launch | Small releases, card writing as an easy contribution, automated releases and checks |
| Similar projects (Open Vibe, paid courses) | Low adoption | Different position: stack-neutral, decision-first, inside any agent; link to good resources rather than compete |
| Prompt injection through content or user repos | The agent follows hostile instructions | Plugin content is static and reviewed; MCP tools are read-only; nothing fetched from the web is fed in as instructions |
| Work playbooks expose company or customer data | Data leaks and policy breaches for the user's employer | Data rules and a "never paste" list in every playbook; tell users to follow their employer's AI policy and approved tools |
| AI output used without checking | Wrong reports, bad replies sent to customers | Every playbook ends with a review checklist; principle 10: the human signs off |
| Too many domains, shallow playbooks | Generic advice nobody trusts | Start with 3 domains; each domain has a reviewer who does that job every day |

## Decisions before starting

Ten choices shape the first two weeks; each has a suggested default so work can start even if you decide later.

- [ ] **Name and handles.** Check the GitHub org, npm scope and domain are free. Default: keep "Vibe to Prod" as a codename until v0.1.
- [ ] **Code licence.** MIT is simplest; Apache-2.0 adds a patent grant. Default: MIT.
- [ ] **Opinionated or neutral stacks.** Default: neutral principles, with two named example stacks per archetype.
- [ ] **Launch languages.** English only, or English and Vietnamese? Default: English at v0.1, Vietnamese at v1.0.
- [ ] **Weekly time budget.** The roadmap assumes 10–12 hours a week with Claude Code doing most of the typing. More time shortens it; less stretches it.
- [ ] **Hosted MCP or local only.** Default: local (`npx`) in v0.1, hosted on Cloudflare in v0.2.
- [ ] **Analytics.** None, or privacy-friendly with no personal data? Default: self-hosted Umami from v0.1, so the metrics above can be measured.
- [ ] **Ownership.** Confirm your employment contract lets you own and publish a side project in this area, and keep it on personal accounts and time.
- [ ] **First three Work domains.** Default: marketing and content, customer support, and operations and admin, the tasks most office jobs share.
- [ ] **One name or two.** Keep both tracks under one name, or give the Work track its own landing page? Default: one name, two doors on the home page.

## First two weeks

The goal of the first two weeks is one thin slice end to end: a single concept card that appears on the website and is used by a working skill in Claude Code.

**Week 1: foundations**

- [ ] Settle the name, create the GitHub org and repo, reserve the npm scope and domain
- [ ] Add LICENSE, LICENSE-CONTENT, README with the vision, CODE\_OF\_CONDUCT, CONTRIBUTING
- [ ] Write the repo's own AGENTS.md (with CLAUDE.md importing it) so Claude Code follows the project rules
- [ ] Scaffold the monorepo: pnpm, Turborepo, Changesets, Vitest, GitHub Actions
- [ ] Define Zod schemas for concept, stage, check and archetype in `packages/schema`
- [ ] Write the content style guide: card structure, plain-word rules, reading level

**Week 2: the thin slice**

- [ ] Write 5 concept cards: version control, secrets, authentication, backups, deployment
- [ ] Write 3 checks with one bundled script: secrets in repo, no `.gitignore`, open database
- [ ] Build step: content to an Astro page and to skill reference files
- [ ] Skeleton plugin with the `explain` and `review` skills; install it locally in Claude Code and run it on a deliberately broken sample project
- [ ] Define the playbook format and write 2 sample playbooks (meeting notes to action items, reply to a customer in our tone); test them as skills in ChatGPT and Claude
- [ ] Home page mock with the "What brings you here?" fork: build something, or make daily work easier
- [ ] Recruit 5 non-technical testers for the v0.1 sessions
- [ ] Open 10 good-first-issue topics for concept cards

## Sources

- [Agent Skills specification](https://agentskills.io)
- [Anthropic: Donating Agent Skills to the Agentic AI Foundation (Oct 2026)](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
- [Agent Plugins 1.0 specification](https://agent-plugins.org/)
- [The Next Web: OpenAI and four rivals agree on one standard for AI agents (Aug 2026)](https://thenextweb.com/news/openai-agent-plugins-open-standard-skills-mcp)
- [Claude Code plugins reference](https://code.claude.com/docs/en/plugins-reference)
- [Simon Willison: Claude Code adds AGENTS.md support (Sep 2026)](https://simonwillison.net/2026/Sep/18/thariq-shihipar/)
- [Open Vibe by Wasp](https://dev.to/wasp/open-vibe-ship-your-saas-with-ai-without-getting-stuck-e2h)
- [DataCamp: Best vibe coding courses for non-technical founders (Jul 2026)](https://www.datacamp.com/blog/best-vibe-coding-course-for-non-technical-founders)
- [OpenAI Academy: Using skills in ChatGPT (Apr 2026)](https://openai.com/academy/skills)
- [Microsoft Support: Create and edit skills with Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot)
