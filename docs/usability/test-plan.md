# Usability test plan

Every release, 5 people who are not developers try the site while thinking out loud (PLAN.md,
"Quality"). A task fails if the person needs help or gives up. v0.2 and v0.3 have not had their
round yet: 0.3.0 was released without it, by user decision (2026-12-01). Run it before v0.4 starts.

## Who to recruit (5 people)
- Nobody who has worked as a developer.
- 2 or 3 founders or side-project builders (they have an idea or a half-built app).
- 2 or 3 office workers (they do repeat tasks every week: support, finance, HR, sales, teaching).
- At least 1 Vietnamese speaker. They do tasks 1 and 2 on `/vi/`. Task 3 and 4 can be in English or Vietnamese.
- Give each person a number: P1 to P5. Use only the number in notes.

## What they need
- A laptop with a browser (no phone for this round).
- The site address, or a local preview you run: `pnpm build` then `pnpm --filter web exec astro preview --port 4329`, then open `http://localhost:4329/`.
- For task 3 only: Claude Code with the Vibe to Prod plugin installed, and a small sample project.
  A developer does this once before the day (it needs pnpm, a terminal and Claude Code). Run the
  commands from the repo folder:
  1. `cp -R evals/samples/leaky-app /tmp/leaky-app-pN` (use a new folder for each person).
  2. Open Claude Code in that folder. The plugin is installed with `/plugin install vibe-to-prod --marketplace jeremy2789/solo-vibe`, or start with `claude --plugin-dir ./plugin` from the repo.
  3. The sample holds fake secrets only. Do not put any real key, password or real project in it.
- Start every session on the home page (`/` or `/vi/`). Close other tabs.

## The 4 tasks (read the words out loud, exactly)
1. **Find where to start.** "You heard about this website. You want to build an app and you don't know what to do first. Show me where you would start."
   Pass: they reach the start page for building (`/start/build`) or the quiz, without help.
2. **Pick a design for your own idea.** "Think of an idea of your own. It can be small. Use the site to find out what kind of product it should be and what to do first."
   Pass: they type their idea, answer the questions, reach a result with a product shape and first steps, and can say in their own words what it means.
3. **Ask your AI helper what you did wrong.** "This folder is an app someone started. Ask your AI helper: 'Where did I go wrong?'. Then take what it writes and check it on the site."
   Pass: they ask the question, get a report, find the Project health check page (`/health`), paste the whole report, and read the score and the next steps.
4. **Work track.** "You use a computer for work every week. Find out which of your weekly tasks you could hand to AI, and open your job map."
   Pass: they reach the task quiz (`/start/work`), pick their kind of work and tasks, and open the job map (`/start/work/map`).

## Pass or fail rule
- A task **fails** if the person needs help from you, or gives up.
- A task **passes** if they finish alone, even if slowly or with wrong turns.
- Mark a "hesitation" when they pause more than 10 seconds, go the wrong way, or say "I don't know". Hesitations do not fail the task, but they go in the notes.
- Release gate: see `results.md`.

## What the facilitator must not do
- Do not help, hint, point, or say "try clicking...". Do not read the screen for them.
- Do not explain a word they ask about. Say: "What do you think it means?"
- Do not say whether they are right.
- Do not defend the site or say "we are fixing that".
- If they ask for help, write "asked for help" and the time. Ask "do you want to move on?" The task is failed. Go to the next task.
- If they are stuck for 3 minutes, ask "do you want to move on?". The task is failed.

## Think-aloud prompts
Say at the start: "We are testing the site, not you. You cannot get it wrong. Please say out loud what you see, what you think, and what you are trying to do."
Use only these, when they go quiet:
- "What are you thinking?"
- "What are you looking at?"
- "What do you expect to happen?"
- "What would you do next?"

## Timing (30 minutes)
| Time | What |
| --- | --- |
| 0:00-0:03 | Welcome, read the consent note, ask for consent, think-aloud example |
| 0:03-0:08 | Task 1 |
| 0:08-0:15 | Task 2 |
| 0:15-0:22 | Task 3 |
| 0:22-0:28 | Task 4 |
| 0:28-0:30 | Thank them. Ask: "What was the most confusing part?" |

If a task runs over its slot by more than 3 minutes, stop it and mark it failed.

## Privacy
- Do not record audio, video or the screen unless the person says yes on the consent note.
- No real secrets, no real company data and no real project in the sample. Use `leaky-app` only.
- If they type a real idea, that is fine. It stays in their browser (the site sends nothing). Do not copy ideas into notes if they ask you not to.
- Notes use the participant number only. No names, emails or faces in the notes.
- Keep the notes in the repo only after removing anything that could identify a person. Delete recordings after you write the notes.
