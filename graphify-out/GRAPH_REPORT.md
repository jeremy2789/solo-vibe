# Graph Report - solo-vibe  (2026-12-05)

## Corpus Check
- 660 files · ~302,200 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: (none) 23, .example 4, .jsonc 2)

## Summary
- 4313 nodes · 4975 edges · 560 communities (439 shown, 121 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ca84c138`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Development plan: idea-to-production guide for vibe coders
- Vibe to Prod — idea-to-production guide for vibe coders
- when
- clean-vite-spa/package.json
- package.json
- mcp/package.json
- Blog post to newsletter
- steps
- schema/package.json
- biome.json
- engine/package.json
- compilerOptions
- Contributor Covenant Code of Conduct
- tasks
- Meeting notes to action items
- Reply to a customer in our tone
- plugin.json
- mcp/tsconfig.json
- engine/tsconfig.json
- schema/tsconfig.json
- meeting-notes-to-action-items.md
- reply-to-customer-in-our-tone.md
- Login and access rules (authentication and authorization)
- Backups and restore
- Deployment (putting your app online)
- Version control (Git)
- Database or API open to anyone
- mcp/tsconfig.check.json
- checks/open-database.md
- concepts/authentication.md
- concepts/backups.md
- concepts/deployment.md
- concepts/version-control.md
- 0001: Stack and repo tooling
- engine/tsconfig.check.json
- schema/tsconfig.check.json
- No version control or no .gitignore
- Secrets in your code or a .env file saved to git
- checks/no-gitignore.md
- checks/secrets-in-repo.md
- Explain
- Review
- Security
- templates/AGENTS.md
- clean-app/package.json
- leaky-app/package.json
- billing.js
- clean-app/config.js
- leaky-app/config.js
- scripts/package.json
- tools.ts
- picker.ts
- clean-app/db.js
- leaky-app/db.js
- team-log.test.ts
- Call notes to a CRM update
- pnpm-workspace.yaml
- web/package.json
- maintain/scripts/vibe-scan.js
- Best practices
- Product
- Design
- web/tsconfig.json
- 0002: Copy-paste prompt on every playbook
- clean-lookalikes/package.json
- leaky-nested/package.json
- client.js
- scan.test.ts
- schema/src/index.ts
- when
- auth.js
- start.ts
- Content style guide
- find-tasks/scripts/script-input.js
- no-error-tracking-app/package.json
- vendors
- no-privacy-app/package.json
- i18n/index.ts
- untested-auth-app/package.json
- Campaign recap
- Destructive database change without a migration
- ai-assistant.md
- automation.md
- internal-tool.md
- standard-web-app.md
- static-site.md
- subscription-saas.md
- choose-stack-tier.md
- customer-support.md
- marketing-and-content.md
- operations-and-admin.md
- agent-that-acts.md
- ask.md
- assist-with-files.md
- build-a-tool.md
- playbook.md
- scheduled-agent.md
- build.md
- evolve.md
- idea.md
- operate.md
- requirements.md
- setup.md
- ship.md
- system-design.md
- Clean a spreadsheet
- Daily ticket digest
- FAQ from recent tickets
- Find meeting times
- Long piece to short posts
- Product or event description
- Sort and tag new tickets
- Weekly social calendar
- Weekly status update
- Weekly top issues summary
- Write an SOP
- blog-post-to-newsletter.md
- campaign-recap.md
- clean-a-spreadsheet.md
- daily-ticket-digest.md
- faq-from-recent-tickets.md
- find-meeting-times.md
- long-piece-to-short-posts.md
- product-or-event-description.md
- sort-and-tag-tickets.md
- weekly-social-calendar.md
- weekly-status-update.md
- weekly-top-issues-summary.md
- write-an-sop.md
- Rules for your agent (AGENTS.md)
- Seeing how people use it (analytics)
- How programs talk to each other (APIs)
- Writing down big choices (architecture decision record)
- Who can see and change what (authorization)
- What it costs to run (running costs)
- The shape of your data (data model)
- How private your data is (data sensitivity)
- Where data lives (database)
- Keeping add-ons up to date (dependency updates)
- Bringing in a developer (developer handoff)
- Your web address and the padlock (domain and HTTPS)
- Test and live environments
- Error tracking (knowing when it breaks)
- Front end and back end
- Where your app runs (hosting)
- When things break (incidents)
- Your app's diary (logs)
- Build it or rent it (managed services)
- Database changes (migrations)
- The smallest useful version (MVP scope)
- How well it must work (non-functional needs)
- Taking payments safely
- Privacy basics (personal data and a privacy policy)
- The problem you solve (problem statement)
- Handling more users (scaling)
- Security checklist before launch
- Building in small steps
- Describing what to build (specs)
- How you know it works (success metric)
- Who it is for (target user)
- Shortcuts that cost you later (tech debt)
- Automatic tests (testing basics)
- Knowing when it is down (uptime monitoring)
- What users need to do (user stories)
- concepts/agents-md.md
- concepts/analytics.md
- concepts/apis.md
- concepts/architecture-decision-record.md
- concepts/authorization.md
- concepts/costs.md
- concepts/data-model.md
- concepts/data-sensitivity.md
- concepts/database.md
- concepts/dependency-updates.md
- concepts/developer-handoff.md
- concepts/domain-and-https.md
- concepts/environments.md
- concepts/error-tracking.md
- concepts/frontend-backend.md
- concepts/hosting.md
- concepts/incidents.md
- concepts/logs.md
- concepts/managed-services.md
- concepts/migrations.md
- concepts/mvp-scope.md
- concepts/non-functional-needs.md
- concepts/payments.md
- concepts/privacy-basics.md
- concepts/problem-statement.md
- concepts/scaling.md
- concepts/security-checklist.md
- concepts/small-steps.md
- concepts/specs.md
- concepts/success-metric.md
- concepts/target-user.md
- concepts/tech-debt.md
- concepts/testing-basics.md
- concepts/uptime-monitoring.md
- concepts/user-stories.md
- No backups, or a restore never tested
- Contributing
- Testing directly on the live app
- Dependencies with known security holes
- checks/destructive-migration.md
- checks/no-backups.md
- checks/single-environment.md
- checks/vulnerable-dependencies.md
- No tests on login or payment code
- No error tracking or logs
- Personal data without a privacy policy
- Milestones (each: build → QA → tech lead review loop → commit + push)
- checks/no-auth-payment-tests.md
- checks/no-error-tracking.md
- checks/no-privacy-policy.md
- check_password
- total
- author.js
- clean-tested-app
- clean-static-site/package.json
- start/scripts/script-input.js
- Vibe to Prod
- ApplicationController
- 0004: Package names for scripted checks live in vendors.yaml
- production
- main.js
- task-fit-core.ts
- The 8 stages
- AI assistant
- Automation
- Internal tool
- Standard web app
- Static site
- Subscription app (SaaS)
- Start
- 0005: Plugin skills: flat playbook folders, dependency-free rule scripts
- Find tasks
- dependencies
- Domains, starter tasks and playbooks
- Plan
- find-tasks/scripts/package.json
- start/scripts/package.json
- +layout.js
- agents-md-template.md
- brief-template.md
- decision-record-template.md
- site.spec.ts
- script-input.ts
- Results
- scripts
- stages/[slug].astro
- i18n.spec.ts
- slug
- g-clean-data/package.json
- Vibe to Prod 0.2.0
- Candidate status email
- g-clean-ops/package.json
- g-destructive-migration/package.json
- g-vulnerable-deps/package.json
- v0.2 plan (in progress)
- m5.spec.ts
- 0003: Picker and task-fit are rules over content data
- health.ts
- Sort expenses into categories
- Vibe to Prod 0.1.0
- db
- g-no-backups/package.json
- g-open-database/package.json
- g-single-environment/package.json
- ship-check.ts
- updates
- First-week plan for a new hire
- 0.1.0
- run-guidance-eval.sh
- backup.sh
- g-no-backups/README.md
- g-single-environment/README.md
- mcp/README.md
- Follow-up after a sales call
- Interview scorecard
- Check an invoice against its purchase order
- Job post from notes
- Month-end commentary
- Monthly spend summary
- Payment reminder email
- Answer a policy question
- First draft of a proposal
- Research a lead before a call
- Weekly pipeline summary
- Content site
- Marketplace
- Mobile app
- Realtime app
- call-notes-to-crm-update.md
- candidate-status-email.md
- categorize-expenses.md
- first-week-plan.md
- follow-up-after-a-call.md
- interview-scorecard.md
- invoice-against-purchase-order.md
- job-post-from-notes.md
- month-end-commentary.md
- monthly-spend-summary.md
- payment-reminder-email.md
- policy-question-answer.md
- proposal-first-draft.md
- research-a-lead.md
- weekly-pipeline-summary.md
- ship-check/scripts/script-input.js
- content/archetypes/content-site.md
- content/archetypes/marketplace.md
- content/archetypes/mobile-app.md
- content/archetypes/realtime-app.md
- finance-and-accounting.md
- hr-and-recruiting.md
- sales.md
- BuilderStart.tsx
- ship-check/scripts/scan.js
- scan.js
- Evals
- 0006: Checklists and the ship check
- l
- Contributing
- The AI ladder: 6 levels
- No backups, or a restore never tested
- Database or API open to anyone
- Dependencies with known security holes
- No tests on login or payment code
- No error tracking or logs
- No version control or no .gitignore
- Personal data without a privacy policy
- Secrets in your code or a .env file saved to git
- Before you launch
- ship-check/scripts/package.json
- before-handoff.md
- monthly-maintenance.md
- checklists/pre-launch.md
- security.md
- Make a playbook
- Template: the user's playbook skill
- example-playbook.md
- vi/playbooks/blog-post-to-newsletter.md
- vi/playbooks/write-an-sop.md
- maintain/scripts/scan.js
- vi/playbooks/call-notes-to-crm-update.md
- vi/checks/secrets-in-repo.md
- vi/archetypes/static-site.md
- vi/checklists/pre-launch.md
- vi/decisions/choose-stack-tier.md
- vi/domains/operations-and-admin.md
- vi/levels/ask.md
- vi/stages/ship.md
- vi/playbooks/campaign-recap.md
- vi/playbooks/candidate-status-email.md
- vi/playbooks/categorize-expenses.md
- vi/playbooks/clean-a-spreadsheet.md
- vi/playbooks/daily-ticket-digest.md
- vi/playbooks/faq-from-recent-tickets.md
- vi/playbooks/find-meeting-times.md
- vi/playbooks/first-week-plan.md
- vi/playbooks/follow-up-after-a-call.md
- vi/playbooks/interview-scorecard.md
- vi/playbooks/invoice-against-purchase-order.md
- vi/playbooks/job-post-from-notes.md
- vi/playbooks/long-piece-to-short-posts.md
- vi/playbooks/meeting-notes-to-action-items.md
- vi/playbooks/month-end-commentary.md
- vi/playbooks/monthly-spend-summary.md
- vi/playbooks/payment-reminder-email.md
- vi/playbooks/policy-question-answer.md
- vi/playbooks/product-or-event-description.md
- vi/playbooks/proposal-first-draft.md
- vi/playbooks/reply-to-customer-in-our-tone.md
- vi/playbooks/research-a-lead.md
- vi/playbooks/sort-and-tag-tickets.md
- vi/playbooks/weekly-pipeline-summary.md
- vi/playbooks/weekly-social-calendar.md
- vi/playbooks/weekly-status-update.md
- vi/playbooks/weekly-top-issues-summary.md
- vi/checks/destructive-migration.md
- vi/checks/no-backups.md
- vi/checks/open-database.md
- vi/checks/single-environment.md
- vi/checks/vulnerable-dependencies.md
- vi/concepts/agents-md.md
- vi/concepts/analytics.md
- vi/concepts/apis.md
- vi/concepts/architecture-decision-record.md
- vi/concepts/authentication.md
- vi/concepts/authorization.md
- vi/concepts/backups.md
- vi/concepts/costs.md
- vi/concepts/data-model.md
- vi/concepts/data-sensitivity.md
- vi/concepts/database.md
- vi/concepts/dependency-updates.md
- vi/concepts/deployment.md
- vi/concepts/developer-handoff.md
- vi/concepts/domain-and-https.md
- vi/concepts/environments.md
- vi/concepts/error-tracking.md
- vi/concepts/frontend-backend.md
- vi/concepts/hosting.md
- vi/concepts/incidents.md
- vi/concepts/logs.md
- vi/concepts/managed-services.md
- vi/concepts/migrations.md
- vi/concepts/mvp-scope.md
- vi/concepts/non-functional-needs.md
- vi/concepts/payments.md
- vi/concepts/privacy-basics.md
- vi/concepts/problem-statement.md
- vi/concepts/scaling.md
- vi/concepts/security-checklist.md
- vi/concepts/small-steps.md
- vi/concepts/specs.md
- vi/concepts/success-metric.md
- vi/concepts/target-user.md
- vi/concepts/tech-debt.md
- vi/concepts/testing-basics.md
- vi/concepts/uptime-monitoring.md
- vi/concepts/user-stories.md
- vi/concepts/version-control.md
- vi/checks/no-auth-payment-tests.md
- vi/checks/no-error-tracking.md
- vi/checks/no-gitignore.md
- vi/checks/no-privacy-policy.md
- content.ts
- maintain/scripts/script-input.js
- vi/archetypes/ai-assistant.md
- vi/archetypes/automation.md
- vi/archetypes/content-site.md
- vi/archetypes/internal-tool.md
- vi/archetypes/marketplace.md
- vi/archetypes/mobile-app.md
- vi/archetypes/realtime-app.md
- vi/archetypes/standard-web-app.md
- vi/archetypes/subscription-saas.md
- vi/checklists/before-handoff.md
- vi/checklists/monthly-maintenance.md
- vi/checklists/security.md
- vi/domains/customer-support.md
- vi/domains/finance-and-accounting.md
- vi/domains/hr-and-recruiting.md
- vi/domains/marketing-and-content.md
- vi/domains/sales.md
- vi/levels/agent-that-acts.md
- vi/levels/assist-with-files.md
- vi/levels/build-a-tool.md
- vi/levels/playbook.md
- vi/levels/scheduled-agent.md
- vi/stages/build.md
- vi/stages/evolve.md
- vi/stages/idea.md
- vi/stages/operate.md
- vi/stages/requirements.md
- vi/stages/setup.md
- vi/stages/system-design.md
- Base.astro
- UI rework: audit and directions (phase 1, no code changed)
- Usability test plan
- Expert review guide
- Vibe to Prod 0.3.0
- Feedback on student work
- Lesson plan from a topic
- Product listing
- Quiz from course material
- Reorder list from stock
- Reply to a review
- Rubric from learning goals
- Supplier follow-up
- Update for learners or parents
- Weekly sales recap
- content/playbooks/feedback-on-student-work.md
- content/playbooks/lesson-plan-from-topic.md
- content/playbooks/product-listing.md
- content/playbooks/quiz-from-course-material.md
- content/playbooks/reorder-list-from-stock.md
- content/playbooks/reply-to-a-review.md
- content/playbooks/rubric-from-learning-goals.md
- content/playbooks/supplier-follow-up.md
- content/playbooks/update-for-learners-or-parents.md
- content/playbooks/weekly-sales-recap.md
- vi/playbooks/feedback-on-student-work.md
- vi/playbooks/lesson-plan-from-topic.md
- vi/playbooks/product-listing.md
- vi/playbooks/quiz-from-course-material.md
- vi/playbooks/reorder-list-from-stock.md
- vi/playbooks/reply-to-a-review.md
- vi/playbooks/rubric-from-learning-goals.md
- vi/playbooks/supplier-follow-up.md
- vi/playbooks/update-for-learners-or-parents.md
- vi/playbooks/weekly-sales-recap.md
- search.astro
- v0.3 plan (in progress)
- deleted-database.md
- leaked-api-key.md
- no-backup-no-restore.md
- stories/open-database.md
- surprise-cloud-bill.md
- tested-on-live.md
- Notes: participant P__
- v03.spec.ts
- content/domains/small-business-and-retail.md
- content/domains/teaching-and-training.md
- vi/domains/small-business-and-retail.md
- vi/domains/teaching-and-training.md
- review/scripts/vibe-scan.js
- concepts/[slug].astro
- Consent note
- Destructive database change without a migration
- Bringing in a developer (developer handoff)
- Testing directly on the live app
- Backups and restore
- What it costs to run (running costs)
- No backups, or a restore never tested
- Dependencies with known security holes
- Usability results
- No version control or no .gitignore
- Secrets in your code or a .env file saved to git
- I'm hiring a developer
- No error tracking or logs
- vi/stories/deleted-database.md
- vi/stories/leaked-api-key.md
- vi/stories/no-backup-no-restore.md
- vi/stories/open-database.md
- vi/stories/surprise-cloud-bill.md
- vi/stories/tested-on-live.md
- Before you hand it over
- Templates: README.md and docs/ARCHITECTURE.md
- Monthly upkeep
- maintain/scripts/package.json
- Monthly check-up
- WorkMap.tsx
- stories/[slug].astro
- scan.test.ts
- Teams.tsx
- astro.config.mjs
- ship-check/scripts/vibe-scan.js
- HealthCheck.tsx
- ref_vitest
- Translations (Vietnamese)
- Status

## God Nodes (most connected - your core abstractions)
1. `dict` - 44 edges
2. `slug()` - 40 edges
3. `localeOf()` - 33 edges
4. `l()` - 29 edges
5. `langAttr()` - 26 edges
6. `dataFor()` - 23 edges
7. `WorkStart()` - 20 edges
8. `Development plan: idea-to-production guide for vibe coders` - 20 edges
9. `BuilderStart()` - 19 edges
10. `Content style guide` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Vietnamese (decision 0007)` --references--> `health()`  [INFERRED]
  apps/web/AGENTS.md → packages/engine/src/health.ts
- `apps/mcp` --references--> `pick()`  [INFERRED]
  apps/mcp/AGENTS.md → packages/engine/src/picker.ts
- `Vietnamese (decision 0007)` --references--> `pick()`  [INFERRED]
  apps/web/AGENTS.md → packages/engine/src/picker.ts
- `Decision` --references--> `pick()`  [INFERRED]
  docs/decisions/0003-picker-and-task-fit.md → packages/engine/src/picker.ts
- `v0.1 progress` --references--> `pick()`  [INFERRED]
  docs/STATUS.md → packages/engine/src/picker.ts

## Import Cycles
- None detected.

## Communities (560 total, 121 thin omitted)

### Community 0 - "Development plan: idea-to-production guide for vibe coders"
Cohesion: 0.10
Nodes (20): Agent plugin, Build track: 8 stages from idea to long-run operation, Content model, Decisions before starting, Development plan: idea-to-production guide for vibe coders, First two weeks, How it fits together, Open-source setup (+12 more)

### Community 1 - "Vibe to Prod — idea-to-production guide for vibe coders"
Cohesion: 0.20
Nodes (9): Agents, API keys and secrets, Architecture in one breath, CodeGraph, Commands, graphify, Rules, Rules for agents (+1 more)

### Community 2 - "when"
Cohesion: 0.10
Nodes (19): constraints, because, id, label, when, last_reviewed, review, ai (+11 more)

### Community 3 - "clean-vite-spa/package.json"
Cohesion: 0.09
Nodes (24): router, dependencies, react@^19.0.0, react-dom@^19.0.0, react-router-dom@^7.0.0, devDependencies, @sveltejs/adapter-static@^3.0.0, vite@^6.0.0 (+16 more)

### Community 4 - "package.json"
Cohesion: 0.10
Nodes (24): devDependencies, @biomejs/biome@2.6.9, @changesets/cli@3.1.0, turbo@2.11.13, @types/node@^22.0.0, typescript@7.0.2, vitest@5.1.2, engines (+16 more)

### Community 5 - "mcp/package.json"
Cohesion: 0.05
Nodes (42): pkg, bin, vibe-to-prod-mcp, dependencies, @modelcontextprotocol/sdk@1.32.2, yaml@2.9.1, zod@4.6.7, description (+34 more)

### Community 6 - "Blog post to newsletter"
Cohesion: 0.17
Nodes (11): Blog post to newsletter, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 7 - "steps"
Cohesion: 0.05
Nodes (53): if, outputs, permissions, runs-on, steps, runs-on, steps, cancel-in-progress (+45 more)

### Community 8 - "schema/package.json"
Cohesion: 0.12
Nodes (17): dependencies, yaml@2.9.1, zod@4.6.7, description, exports, files, yaml, zod (+9 more)

### Community 9 - "biome.json"
Cohesion: 0.10
Nodes (19): assist, enabled, css, parser, files, includes, formatter, enabled (+11 more)

### Community 10 - "engine/package.json"
Cohesion: 0.06
Nodes (33): dependencies, @vibe-to-prod/schema@workspace:*, description, exports, ./health, ./picker, ./read-repo, ./ship-check (+25 more)

### Community 11 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, exactOptionalPropertyTypes, module, moduleResolution, noUncheckedIndexedAccess, noUnusedLocals, noUnusedParameters (+7 more)

### Community 12 - "Contributor Covenant Code of Conduct"
Cohesion: 0.15
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 13 - "tasks"
Cohesion: 0.09
Nodes (22): dependsOn, inputs, outputs, globalPassThroughEnv, $schema, tasks, build, test (+14 more)

### Community 14 - "Meeting notes to action items"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Meeting notes to action items, Output format, Review checklist, Safety, Steps (+3 more)

### Community 15 - "Reply to a customer in our tone"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Reply to a customer in our tone, Review checklist, Safety, Steps (+3 more)

### Community 16 - "plugin.json"
Cohesion: 0.20
Nodes (9): author, name, description, keywords, license, name, repository, $schema (+1 more)

### Community 17 - "mcp/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 18 - "engine/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 19 - "schema/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, outDir, rootDir, exclude, extends, include, ../../tsconfig.base.json

### Community 20 - "meeting-notes-to-action-items.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 21 - "reply-to-customer-in-our-tone.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 22 - "Login and access rules (authentication and authorization)"
Cohesion: 0.29
Nodes (6): In plain words, Logging in (authentication), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 23 - "Backups and restore"
Cohesion: 0.29
Nodes (6): Backups and restore, In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 24 - "Deployment (putting your app online)"
Cohesion: 0.29
Nodes (6): Deployment (putting your app online), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 25 - "Version control (Git)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, Version control (Git), What goes wrong without it, Why it matters, Your decision

### Community 26 - "Database or API open to anyone"
Cohesion: 0.29
Nodes (6): Database or API open to anyone, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 27 - "mcp/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 28 - "checks/open-database.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 29 - "concepts/authentication.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 30 - "concepts/backups.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 31 - "concepts/deployment.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 32 - "concepts/version-control.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 33 - "0001: Stack and repo tooling"
Cohesion: 0.33
Nodes (5): 0001: Stack and repo tooling, Decision, Question, Safe default and trade-offs, When to revisit

### Community 34 - "engine/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 35 - "schema/tsconfig.check.json"
Cohesion: 0.33
Nodes (5): compilerOptions, noEmit, exclude, extends, ./tsconfig.json

### Community 36 - "No version control or no .gitignore"
Cohesion: 0.33
Nodes (5): How to fix, No version control or no .gitignore, Tell your agent, What's wrong, Why it matters

### Community 37 - "Secrets in your code or a .env file saved to git"
Cohesion: 0.33
Nodes (5): How to fix, Secrets in your code or a .env file saved to git, Tell your agent, What's wrong, Why it matters

### Community 38 - "checks/no-gitignore.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 39 - "checks/secrets-in-repo.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 40 - "Explain"
Cohesion: 0.40
Nodes (4): Cards, Explain, How to explain, Safety

### Community 41 - "Review"
Cohesion: 0.33
Nodes (5): Checks, Report format, Review, Safety, Steps

### Community 42 - "Security"
Cohesion: 0.40
Nodes (4): Reporting a problem, Security, What we promise, Wrong security advice

### Community 43 - "templates/AGENTS.md"
Cohesion: 0.40
Nodes (3): About this project, Commands, Rules

### Community 44 - "clean-app/package.json"
Cohesion: 0.33
Nodes (6): dependencies, @sentry/node@^9.0.0, @sentry/node, name, private, type

### Community 45 - "leaky-app/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

### Community 50 - "tools.ts"
Cohesion: 0.18
Nodes (20): index, { version }, createServer(), json(), readOnly, connect(), checkTaskFit(), count() (+12 more)

### Community 51 - "picker.ts"
Cohesion: 0.17
Nodes (16): 0007: Vietnamese, Decision, Question, Why not, ArchetypeMatch, Constraint, fires(), phrases (+8 more)

### Community 54 - "team-log.test.ts"
Cohesion: 0.20
Nodes (20): Vietnamese (decision 0007), v0.3 progress, packages/engine, checkedLog(), isLogEntry(), LogEntry, maxEntries, maxMinutes (+12 more)

### Community 55 - "Call notes to a CRM update"
Cohesion: 0.17
Nodes (11): Call notes to a CRM update, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.13
Nodes (15): devDependencies, @astrojs/check@0.9.12, pagefind@1.6.0, @types/react@19.3.3, @types/react-dom@19.3.0, typescript@5.9.3, vitest@5.1.2, wrangler@4.169.1 (+7 more)

### Community 62 - "maintain/scripts/vibe-scan.js"
Cohesion: 0.28
Nodes (7): hasGitAbove(), readRepo(), skipDirs, data, findings, root, snapshot

### Community 63 - "Best practices"
Cohesion: 0.20
Nodes (9): 1. Token-saving toolchain (every session, every agent), 2. One source, three outputs, 3. Content, 4. Code, 5. Testing, 6. Security and safety, 7. Agent team workflow, 8. Git and GitHub (+1 more)

### Community 64 - "Product"
Cohesion: 0.22
Nodes (8): Anti-references, Principles (from docs/PLAN.md), Product, Product purpose, Register, Tone, Users, UX rules

### Community 65 - "Design"
Cohesion: 0.29
Nodes (6): Color (apps/web/src/styles/global.css), Components, Design, Focus and motion, Layout, Type

### Community 67 - "web/tsconfig.json"
Cohesion: 0.40
Nodes (4): exclude, extends, include, astro/tsconfigs/strict

### Community 68 - "0002: Copy-paste prompt on every playbook"
Cohesion: 0.33
Nodes (5): 0002: Copy-paste prompt on every playbook, Decision, Question, Revisit when, Trade-offs

### Community 69 - "clean-lookalikes/package.json"
Cohesion: 0.33
Nodes (6): dependencies, winston@^3.17.0, name, private, type, winston

### Community 70 - "leaky-nested/package.json"
Cohesion: 0.50
Nodes (3): name, private, type

### Community 72 - "scan.test.ts"
Cohesion: 0.13
Nodes (19): hasGitAbove(), readRepo(), skipDirs, Budget, Finding, IgnoreRule, isIgnored(), RepoFile (+11 more)

### Community 73 - "schema/src/index.ts"
Cohesion: 0.06
Nodes (39): Decision, packages/schema, base, Check, ChecklistItem, Concept, ContentError, ContentItem (+31 more)

### Community 74 - "when"
Cohesion: 0.10
Nodes (19): constraints, because, id, label, when, last_reviewed, review, ai (+11 more)

### Community 76 - "start.ts"
Cohesion: 0.13
Nodes (24): Domain, Group(), Level, minuteChoices(), Playbook, slugOf(), WorkStart(), BuilderProfile (+16 more)

### Community 77 - "Content style guide"
Cohesion: 0.12
Nodes (17): AI level (`content/levels/`), Archetype (`content/archetypes/`), Automatic checks, Before you open a pull request, Check (`content/checks/`), Checklist (`content/checklists/`), Concept card (`content/concepts/`), Content style guide (+9 more)

### Community 78 - "find-tasks/scripts/script-input.js"
Cohesion: 0.16
Nodes (18): checkAnswers(), checkShipAnswers(), checkTask(), isObject(), jsonArg(), listOf(), oneOf(), run() (+10 more)

### Community 79 - "no-error-tracking-app/package.json"
Cohesion: 0.20
Nodes (10): dependencies, express@^5.1.0, pino-pretty@^13.0.0, name, _note, private, type, app (+2 more)

### Community 80 - "vendors"
Cohesion: 0.20
Nodes (9): last_reviewed, check/no-error-tracking, review, vendors, id, name, packages, url (+1 more)

### Community 81 - "no-privacy-app/package.json"
Cohesion: 0.33
Nodes (6): dependencies, pino@^9.0.0, name, private, type, pino

### Community 82 - "i18n/index.ts"
Cohesion: 0.07
Nodes (34): Props, t, Props, locale, Props, t, Props, t (+26 more)

### Community 83 - "untested-auth-app/package.json"
Cohesion: 0.33
Nodes (6): dependencies, @sentry/node@^9.0.0, @sentry/node, name, private, type

### Community 84 - "Campaign recap"
Cohesion: 0.17
Nodes (11): Campaign recap, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 85 - "Destructive database change without a migration"
Cohesion: 0.29
Nodes (6): Destructive database change without a migration, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 110 - "Clean a spreadsheet"
Cohesion: 0.17
Nodes (11): Clean a spreadsheet, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 111 - "Daily ticket digest"
Cohesion: 0.17
Nodes (11): Daily ticket digest, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 112 - "FAQ from recent tickets"
Cohesion: 0.17
Nodes (11): Data rules, FAQ from recent tickets, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 113 - "Find meeting times"
Cohesion: 0.17
Nodes (11): Data rules, Find meeting times, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 114 - "Long piece to short posts"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Long piece to short posts, Output format, Review checklist, Safety, Steps (+3 more)

### Community 115 - "Product or event description"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Product or event description, Review checklist, Safety, Steps (+3 more)

### Community 116 - "Sort and tag new tickets"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Sort and tag new tickets, Steps (+3 more)

### Community 117 - "Weekly social calendar"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 118 - "Weekly status update"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 119 - "Weekly top issues summary"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 120 - "Write an SOP"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 121 - "blog-post-to-newsletter.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 122 - "campaign-recap.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 123 - "clean-a-spreadsheet.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 124 - "daily-ticket-digest.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 125 - "faq-from-recent-tickets.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 126 - "find-meeting-times.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 127 - "long-piece-to-short-posts.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 128 - "product-or-event-description.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 129 - "sort-and-tag-tickets.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 130 - "weekly-social-calendar.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 131 - "weekly-status-update.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 132 - "weekly-top-issues-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 133 - "write-an-sop.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 134 - "Rules for your agent (AGENTS.md)"
Cohesion: 0.29
Nodes (6): In plain words, Rules for your agent (AGENTS.md), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 135 - "Seeing how people use it (analytics)"
Cohesion: 0.29
Nodes (6): In plain words, Seeing how people use it (analytics), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 136 - "How programs talk to each other (APIs)"
Cohesion: 0.29
Nodes (6): How programs talk to each other (APIs), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 137 - "Writing down big choices (architecture decision record)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Why it matters, Writing down big choices (architecture decision record), Your decision

### Community 138 - "Who can see and change what (authorization)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Who can see and change what (authorization), Why it matters, Your decision

### Community 139 - "What it costs to run (running costs)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, What it costs to run (running costs), Why it matters, Your decision

### Community 140 - "The shape of your data (data model)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, The shape of your data (data model), What goes wrong without it, Why it matters, Your decision

### Community 141 - "How private your data is (data sensitivity)"
Cohesion: 0.29
Nodes (6): How private your data is (data sensitivity), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 142 - "Where data lives (database)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Where data lives (database), Why it matters, Your decision

### Community 143 - "Keeping add-ons up to date (dependency updates)"
Cohesion: 0.29
Nodes (6): In plain words, Keeping add-ons up to date (dependency updates), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 144 - "Bringing in a developer (developer handoff)"
Cohesion: 0.29
Nodes (6): Bringing in a developer (developer handoff), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 145 - "Your web address and the padlock (domain and HTTPS)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision, Your web address and the padlock (domain and HTTPS)

### Community 146 - "Test and live environments"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, Test and live environments, What goes wrong without it, Why it matters, Your decision

### Community 147 - "Error tracking (knowing when it breaks)"
Cohesion: 0.29
Nodes (6): Error tracking (knowing when it breaks), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 148 - "Front end and back end"
Cohesion: 0.29
Nodes (6): Front end and back end, In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 149 - "Where your app runs (hosting)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Where your app runs (hosting), Why it matters, Your decision

### Community 150 - "When things break (incidents)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, When things break (incidents), Why it matters, Your decision

### Community 151 - "Your app's diary (logs)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your app's diary (logs), Your decision

### Community 152 - "Build it or rent it (managed services)"
Cohesion: 0.29
Nodes (6): Build it or rent it (managed services), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 153 - "Database changes (migrations)"
Cohesion: 0.29
Nodes (6): Database changes (migrations), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 154 - "The smallest useful version (MVP scope)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, The smallest useful version (MVP scope), What goes wrong without it, Why it matters, Your decision

### Community 155 - "How well it must work (non-functional needs)"
Cohesion: 0.29
Nodes (6): How well it must work (non-functional needs), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 156 - "Taking payments safely"
Cohesion: 0.29
Nodes (6): In plain words, Taking payments safely, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 157 - "Privacy basics (personal data and a privacy policy)"
Cohesion: 0.29
Nodes (6): In plain words, Privacy basics (personal data and a privacy policy), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 158 - "The problem you solve (problem statement)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, The problem you solve (problem statement), What goes wrong without it, Why it matters, Your decision

### Community 159 - "Handling more users (scaling)"
Cohesion: 0.29
Nodes (6): Handling more users (scaling), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 160 - "Security checklist before launch"
Cohesion: 0.29
Nodes (6): In plain words, Security checklist before launch, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 161 - "Building in small steps"
Cohesion: 0.29
Nodes (6): Building in small steps, In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 162 - "Describing what to build (specs)"
Cohesion: 0.29
Nodes (6): Describing what to build (specs), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 163 - "How you know it works (success metric)"
Cohesion: 0.29
Nodes (6): How you know it works (success metric), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 164 - "Who it is for (target user)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, Who it is for (target user), Why it matters, Your decision

### Community 165 - "Shortcuts that cost you later (tech debt)"
Cohesion: 0.29
Nodes (6): In plain words, Shortcuts that cost you later (tech debt), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 166 - "Automatic tests (testing basics)"
Cohesion: 0.29
Nodes (6): Automatic tests (testing basics), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 167 - "Knowing when it is down (uptime monitoring)"
Cohesion: 0.29
Nodes (6): In plain words, Knowing when it is down (uptime monitoring), Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 168 - "What users need to do (user stories)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, What users need to do (user stories), Why it matters, Your decision

### Community 169 - "concepts/agents-md.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 170 - "concepts/analytics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 171 - "concepts/apis.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 172 - "concepts/architecture-decision-record.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 173 - "concepts/authorization.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 174 - "concepts/costs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 175 - "concepts/data-model.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 176 - "concepts/data-sensitivity.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 177 - "concepts/database.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 178 - "concepts/dependency-updates.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 179 - "concepts/developer-handoff.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 180 - "concepts/domain-and-https.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 181 - "concepts/environments.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 182 - "concepts/error-tracking.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 183 - "concepts/frontend-backend.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 184 - "concepts/hosting.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 185 - "concepts/incidents.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 186 - "concepts/logs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 187 - "concepts/managed-services.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 188 - "concepts/migrations.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 189 - "concepts/mvp-scope.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 190 - "concepts/non-functional-needs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 191 - "concepts/payments.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 192 - "concepts/privacy-basics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 193 - "concepts/problem-statement.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 194 - "concepts/scaling.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 195 - "concepts/security-checklist.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 196 - "concepts/small-steps.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 197 - "concepts/specs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 198 - "concepts/success-metric.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 199 - "concepts/target-user.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 200 - "concepts/tech-debt.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 201 - "concepts/testing-basics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 202 - "concepts/uptime-monitoring.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 203 - "concepts/user-stories.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 204 - "No backups, or a restore never tested"
Cohesion: 0.29
Nodes (6): How to fix, How to tell, No backups, or a restore never tested, Tell your agent, What's wrong, Why it matters

### Community 206 - "Testing directly on the live app"
Cohesion: 0.29
Nodes (6): How to fix, How to tell, Tell your agent, Testing directly on the live app, What's wrong, Why it matters

### Community 207 - "Dependencies with known security holes"
Cohesion: 0.29
Nodes (6): Dependencies with known security holes, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 208 - "checks/destructive-migration.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 209 - "checks/no-backups.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 210 - "checks/single-environment.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 211 - "checks/vulnerable-dependencies.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 212 - "No tests on login or payment code"
Cohesion: 0.33
Nodes (5): How to fix, No tests on login or payment code, Tell your agent, What's wrong, Why it matters

### Community 213 - "No error tracking or logs"
Cohesion: 0.33
Nodes (5): How to fix, No error tracking or logs, Tell your agent, What's wrong, Why it matters

### Community 214 - "Personal data without a privacy policy"
Cohesion: 0.33
Nodes (5): How to fix, Personal data without a privacy policy, Tell your agent, What's wrong, Why it matters

### Community 215 - "Milestones (each: build → QA → tech lead review loop → commit + push)"
Cohesion: 0.18
Nodes (10): Decisions for this release, Fixed content lists (so parallel agents agree on ids), M1 Content model and engine, M2 Build-track content, M3 Work-track content, M4 Agent plugin skills, M5 Web platform, M6 Release gate (+2 more)

### Community 216 - "checks/no-auth-payment-tests.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 217 - "checks/no-error-tracking.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 218 - "checks/no-privacy-policy.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 227 - "clean-static-site/package.json"
Cohesion: 0.20
Nodes (10): devDependencies, vite@^6.0.0, vite, name, private, scripts, build, dev (+2 more)

### Community 228 - "start/scripts/script-input.js"
Cohesion: 0.26
Nodes (13): fires(), phrases, pickChecked(), score(), checkAnswers(), checkShipAnswers(), checkTask(), isObject() (+5 more)

### Community 229 - "Vibe to Prod"
Cohesion: 0.29
Nodes (7): Contribute, Install the plugin (Claude Code), Licence, Run it locally, Status, Vibe to Prod, What it does

### Community 231 - "0004: Package names for scripted checks live in vendors.yaml"
Cohesion: 0.33
Nodes (5): 0004: Package names for scripted checks live in vendors.yaml, Decision, Question, Revisit when, Trade-offs

### Community 234 - "production"
Cohesion: 0.50
Nodes (3): production, adapter, url

### Community 238 - "task-fit-core.ts"
Cohesion: 0.16
Nodes (16): apps/mcp, capWhy, highTimeMinutes, LadderLevel, levelSlugs, Quadrant, quadrantOrder, rankTasks() (+8 more)

### Community 239 - "The 8 stages"
Cohesion: 0.18
Nodes (10): 1. Idea, 2. Requirements, 3. System design, 4. Setup, 5. Build, 6. Ship, 7. Operate, 8. Evolve (+2 more)

### Community 240 - "AI assistant"
Cohesion: 0.20
Nodes (9): AI assistant, Custom: Your own search pipeline and test sets for answer quality, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A web app that calls a model API, with usage limits, Stack tiers, Standard: A full-stack app with search by meaning over your documents and cost tracking (+1 more)

### Community 241 - "Automation"
Cohesion: 0.20
Nodes (9): Automation, Custom: A self-hosted workflow server, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A no-code workflow tool that connects your apps, Stack tiers, Standard: Small scheduled functions in Git, with keys kept as secrets (+1 more)

### Community 242 - "Internal tool"
Cohesion: 0.20
Nodes (9): Custom: A full web app with your own access rules, only with a developer, In plain words, Internal tool, Lines for the decision record, Outgrow signals, Simplest: A no-code app on a spreadsheet-style database, Stack tiers, Standard: A managed backend with sign-in, plus a simple screen (+1 more)

### Community 243 - "Standard web app"
Cohesion: 0.20
Nodes (9): Custom: Your own servers and background workers, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A managed backend with sign-in, and a hosted front end, Stack tiers, Standard: A full-stack framework, managed Postgres and a sign-in service, Standard web app (+1 more)

### Community 244 - "Static site"
Cohesion: 0.20
Nodes (9): Custom: A hand-built site with your own build steps, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A site builder or static hosting, plus a form service, Stack tiers, Standard: A static site framework in Git, deployed on each change, Static site (+1 more)

### Community 245 - "Subscription app (SaaS)"
Cohesion: 0.20
Nodes (9): Custom: Your own billing logic, audit logs and company sign-in, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A managed backend with sign-in, plus a hosted payment page, Stack tiers, Standard: A full-stack framework with each customer's data kept apart (multi-tenant), Subscription app (SaaS) (+1 more)

### Community 246 - "Start"
Cohesion: 0.22
Nodes (8): Before you write anything, How much to run yourself (stack tier), Learn more, Questions, Safety, Shapes the picker knows, Start, Steps

### Community 247 - "0005: Plugin skills: flat playbook folders, dependency-free rule scripts"
Cohesion: 0.33
Nodes (5): 0005: Plugin skills: flat playbook folders, dependency-free rule scripts, Decision, Question, Revisit when, Trade-offs

### Community 248 - "Find tasks"
Cohesion: 0.33
Nodes (5): AI levels, Find tasks, Quadrants, Safety, Steps

### Community 249 - "dependencies"
Cohesion: 0.12
Nodes (23): dependencies, astro@6.4.8, marked@18.3.0, react@19.3.1, react-dom@19.3.1, tailwindcss@4.3.5, @vibe-to-prod/build@workspace:*, @vibe-to-prod/engine@workspace:* (+15 more)

### Community 250 - "Domains, starter tasks and playbooks"
Cohesion: 0.20
Nodes (9): Customer support, Domains, starter tasks and playbooks, Finance and accounting, HR and recruiting, Marketing and content, Operations and admin, Sales, Small business and retail (+1 more)

### Community 251 - "Plan"
Cohesion: 0.40
Nodes (4): Output format, Plan, Safety, Steps

### Community 259 - "site.spec.ts"
Cohesion: 0.12
Nodes (11): data, Item, paths, allPaths, data, Item, pages, @axe-core/playwright@4.14.1 (+3 more)

### Community 260 - "script-input.ts"
Cohesion: 0.23
Nodes (13): Allowed, checkAnswers(), checkShipAnswers(), checkTask(), isObject(), jsonArg(), listOf(), oneOf() (+5 more)

### Community 261 - "Results"
Cohesion: 0.20
Nodes (9): AI pilot, 2026-12-01 (not the release gate), Other, Ranked suggested fixes (not made), Results, Task 1: find where to start, Task 2: pick a design for your own idea, Task 3: ask "Where did I go wrong?" then paste into /health, Task 4: Work track (+1 more)

### Community 262 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, deploy:site, dev, test, test:e2e, typecheck

### Community 263 - "stages/[slug].astro"
Cohesion: 0.08
Nodes (23): Props, t, boxes, count(), done, read(), t, data (+15 more)

### Community 264 - "i18n.spec.ts"
Cohesion: 0.18
Nodes (7): Content, dataDir, dynamicPaths, en, Item, staticPaths, viUrl

### Community 265 - "slug"
Cohesion: 0.14
Nodes (16): slug(), archetypes, data, locale, pickerData, stages, data, domains (+8 more)

### Community 266 - "g-clean-data/package.json"
Cohesion: 0.18
Nodes (13): dependencies, @prisma/client@^5.20.0, @sentry/node@^8.0.0, @supabase/supabase-js@^2.45.0, @prisma/client, @sentry/node, @supabase/supabase-js, name (+5 more)

### Community 267 - "Vibe to Prod 0.2.0"
Cohesion: 0.20
Nodes (10): Build track, For AI helpers (MCP), Help us, Known limits, Not covered yet, Please read: this is still a draft, Vibe to Prod 0.2.0, Vietnamese (+2 more)

### Community 268 - "Candidate status email"
Cohesion: 0.17
Nodes (11): Candidate status email, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 269 - "g-clean-ops/package.json"
Cohesion: 0.24
Nodes (10): dependencies, lodash@4.17.21, minimist@1.2.8, @sentry/node@^8.0.0, lodash, minimist, @sentry/node, name (+2 more)

### Community 270 - "g-destructive-migration/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @prisma/client@^5.20.0, @sentry/node@^8.0.0, @prisma/client, @sentry/node, name, private, scripts (+2 more)

### Community 271 - "g-vulnerable-deps/package.json"
Cohesion: 0.24
Nodes (10): dependencies, lodash@4.17.15, minimist@1.2.0, @sentry/node@^8.0.0, lodash, minimist, @sentry/node, name (+2 more)

### Community 272 - "v0.2 plan (in progress)"
Cohesion: 0.33
Nodes (5): Step 1: job map, 4 more archetypes, 3 more Work domains, Step 2: hosted MCP, Step 3: checklists, `ship-check`, `make-playbook`, Step 4: Vietnamese, start-again button, release prep, v0.2 plan (in progress)

### Community 273 - "m5.spec.ts"
Cohesion: 0.13
Nodes (13): bigDom, btn(), CORE_SAAS, data, hydrated(), junk, levelTitles, paths (+5 more)

### Community 274 - "0003: Picker and task-fit are rules over content data"
Cohesion: 0.33
Nodes (5): 0003: Picker and task-fit are rules over content data, Approved by the tech lead (2026-11-30), Question, Revisit when, Trade-offs

### Community 275 - "health.ts"
Cohesion: 0.13
Nodes (21): 0008: Health score and failure stories, Decision, Question, Revisit when, Trade-offs, healthBand, HealthCheck, healthChecked() (+13 more)

### Community 276 - "Sort expenses into categories"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Sort expenses into categories, Steps (+3 more)

### Community 277 - "Vibe to Prod 0.1.0"
Cohesion: 0.20
Nodes (10): Build track: from an idea to a running app, Help us, How to install the plugin, Known limits, Not covered yet, Please read: this is a draft, Vibe to Prod 0.1.0, What's in 0.1 (+2 more)

### Community 278 - "db"
Cohesion: 0.22
Nodes (8): environment, image, volumes, POSTGRES_PASSWORD, services, db, volumes, dbdata

### Community 279 - "g-no-backups/package.json"
Cohesion: 0.28
Nodes (8): dependencies, pg@^8.12.0, @sentry/node@^8.0.0, pg, @sentry/node, name, private, version

### Community 280 - "g-open-database/package.json"
Cohesion: 0.28
Nodes (8): dependencies, @sentry/node@^8.0.0, @supabase/supabase-js@^2.45.0, @sentry/node, @supabase/supabase-js, name, private, version

### Community 281 - "g-single-environment/package.json"
Cohesion: 0.28
Nodes (8): dependencies, pg@^8.12.0, @sentry/node@^8.0.0, pg, @sentry/node, name, private, version

### Community 282 - "ship-check.ts"
Cohesion: 0.13
Nodes (22): short(), Decision, v0.2 progress, blocks(), phrases, reason(), severities, ShipItem (+14 more)

### Community 283 - "updates"
Cohesion: 0.29
Nodes (6): interval, updates, directory, package-ecosystem, schedule, version

### Community 284 - "First-week plan for a new hire"
Cohesion: 0.17
Nodes (11): Data rules, First-week plan for a new hire, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 285 - "0.1.0"
Cohesion: 0.25
Nodes (7): 0.1.0, 0.2.0, 0.3.0, Minor Changes, Minor Changes, Minor Changes, @vibe-to-prod/mcp

### Community 294 - "mcp/README.md"
Cohesion: 0.50
Nodes (3): Deploying (maintainers), Hosted endpoint, @vibe-to-prod/mcp

### Community 295 - "Follow-up after a sales call"
Cohesion: 0.17
Nodes (11): Data rules, Follow-up after a sales call, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 296 - "Interview scorecard"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Interview scorecard, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 297 - "Check an invoice against its purchase order"
Cohesion: 0.17
Nodes (11): Check an invoice against its purchase order, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 298 - "Job post from notes"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Job post from notes, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 299 - "Month-end commentary"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Month-end commentary, Output format, Review checklist, Safety, Steps (+3 more)

### Community 300 - "Monthly spend summary"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Monthly spend summary, Output format, Review checklist, Safety, Steps (+3 more)

### Community 301 - "Payment reminder email"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Payment reminder email, Review checklist, Safety, Steps (+3 more)

### Community 302 - "Answer a policy question"
Cohesion: 0.17
Nodes (11): Answer a policy question, Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 303 - "First draft of a proposal"
Cohesion: 0.17
Nodes (11): Data rules, First draft of a proposal, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 304 - "Research a lead before a call"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Research a lead before a call, Review checklist, Safety, Steps (+3 more)

### Community 305 - "Weekly pipeline summary"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 306 - "Content site"
Cohesion: 0.20
Nodes (9): Content site, Custom: Pages built at the edge with your own content model, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Simplest: A hosted blog or site platform with a built-in editor, Stack tiers, Standard: A content editor (headless CMS) feeding a static site framework (+1 more)

### Community 307 - "Marketplace"
Cohesion: 0.20
Nodes (9): Custom: Your own fraud checks, dispute handling and search, only with a developer, In plain words, Lines for the decision record, Marketplace, Outgrow signals, Simplest: A ready-made marketplace builder with payments built in, Stack tiers, Standard: A full-stack framework with split payouts, search and a way to report bad listings (+1 more)

### Community 308 - "Mobile app"
Cohesion: 0.20
Nodes (9): Custom: Separate apps for each phone type and your own sync, only with a developer, In plain words, Lines for the decision record, Mobile app, Outgrow signals, Simplest: A no-code app builder on a managed backend, Stack tiers, Standard: One app for both phone types, a managed backend and push alerts (+1 more)

### Community 309 - "Realtime app"
Cohesion: 0.20
Nodes (9): Custom: Your own servers that keep live connections open, only with a developer, In plain words, Lines for the decision record, Outgrow signals, Realtime app, Simplest: A managed backend with live updates built in, Stack tiers, Standard: A full-stack framework, managed Postgres and a realtime service (+1 more)

### Community 310 - "call-notes-to-crm-update.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 311 - "candidate-status-email.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 312 - "categorize-expenses.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 313 - "first-week-plan.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 314 - "follow-up-after-a-call.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 315 - "interview-scorecard.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 316 - "invoice-against-purchase-order.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 317 - "job-post-from-notes.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 318 - "month-end-commentary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 319 - "monthly-spend-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 320 - "payment-reminder-email.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 321 - "policy-question-answer.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 322 - "proposal-first-draft.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 323 - "research-a-lead.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 324 - "weekly-pipeline-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 325 - "ship-check/scripts/script-input.js"
Cohesion: 0.24
Nodes (14): checkAnswers(), checkShipAnswers(), checkTask(), isObject(), jsonArg(), listOf(), oneOf(), run() (+6 more)

### Community 333 - "BuilderStart.tsx"
Cohesion: 0.22
Nodes (19): clientDict(), Arch, BuilderStart(), Stage, Card(), Choice(), CopyLine(), Draft() (+11 more)

### Community 334 - "ship-check/scripts/scan.js"
Cohesion: 0.31
Nodes (9): gitignoreRules(), isIgnored(), scanRepo(), scriptedChecks, secretPatterns, segmentMatch(), usesPackage(), wildcard() (+1 more)

### Community 335 - "scan.js"
Cohesion: 0.31
Nodes (9): gitignoreRules(), isIgnored(), scanRepo(), scriptedChecks, secretPatterns, segmentMatch(), usesPackage(), wildcard() (+1 more)

### Community 336 - "Evals"
Cohesion: 0.50
Nodes (3): Evals, Guidance checks (live, manual), v0.1 gate (2026-11-30)

### Community 337 - "0006: Checklists and the ship check"
Cohesion: 0.40
Nodes (4): 0006: Checklists and the ship check, Question, Revisit when, Trade-offs

### Community 338 - "l"
Cohesion: 0.28
Nodes (11): l(), langAttr(), shortName(), data, locale, terms, checks, concepts (+3 more)

### Community 339 - "Contributing"
Cohesion: 0.40
Nodes (5): Contributing, Pull requests, Ways to help, Writing code, Writing content

### Community 340 - "The AI ladder: 6 levels"
Cohesion: 0.25
Nodes (7): Level 1 (Ask), Level 2 (Assist with your files), Level 3 (Playbook), Level 4 (Agent that acts), Level 5 (Scheduled agent), Level 6 (Build a tool), The AI ladder: 6 levels

### Community 341 - "No backups, or a restore never tested"
Cohesion: 0.29
Nodes (6): How to fix, How to tell, No backups, or a restore never tested, Tell your agent, What's wrong, Why it matters

### Community 342 - "Database or API open to anyone"
Cohesion: 0.29
Nodes (6): Database or API open to anyone, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 343 - "Dependencies with known security holes"
Cohesion: 0.29
Nodes (6): Dependencies with known security holes, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 344 - "No tests on login or payment code"
Cohesion: 0.33
Nodes (5): How to fix, No tests on login or payment code, Tell your agent, What's wrong, Why it matters

### Community 345 - "No error tracking or logs"
Cohesion: 0.33
Nodes (5): How to fix, No error tracking or logs, Tell your agent, What's wrong, Why it matters

### Community 346 - "No version control or no .gitignore"
Cohesion: 0.33
Nodes (5): How to fix, No version control or no .gitignore, Tell your agent, What's wrong, Why it matters

### Community 347 - "Personal data without a privacy policy"
Cohesion: 0.33
Nodes (5): How to fix, Personal data without a privacy policy, Tell your agent, What's wrong, Why it matters

### Community 348 - "Secrets in your code or a .env file saved to git"
Cohesion: 0.33
Nodes (5): How to fix, Secrets in your code or a .env file saved to git, Tell your agent, What's wrong, Why it matters

### Community 349 - "Before you launch"
Cohesion: 0.50
Nodes (3): Before you launch, In plain words, Items

### Community 355 - "Make a playbook"
Cohesion: 0.40
Nodes (4): Before you write anything, Make a playbook, Safety, Steps

### Community 356 - "Template: the user's playbook skill"
Cohesion: 0.50
Nodes (3): Block 1: the skill file (`.claude/skills/<kebab-name>/SKILL.md`), Block 2: Vibe to Prod format (`content/playbooks/<kebab-name>.md`), only to share it back, Template: the user's playbook skill

### Community 358 - "vi/playbooks/blog-post-to-newsletter.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 359 - "vi/playbooks/write-an-sop.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 360 - "maintain/scripts/scan.js"
Cohesion: 0.31
Nodes (9): gitignoreRules(), isIgnored(), scanRepo(), scriptedChecks, secretPatterns, segmentMatch(), usesPackage(), wildcard() (+1 more)

### Community 361 - "vi/playbooks/call-notes-to-crm-update.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 362 - "vi/checks/secrets-in-repo.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 369 - "vi/playbooks/campaign-recap.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 370 - "vi/playbooks/candidate-status-email.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 371 - "vi/playbooks/categorize-expenses.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 372 - "vi/playbooks/clean-a-spreadsheet.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 373 - "vi/playbooks/daily-ticket-digest.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 374 - "vi/playbooks/faq-from-recent-tickets.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 375 - "vi/playbooks/find-meeting-times.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 376 - "vi/playbooks/first-week-plan.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 377 - "vi/playbooks/follow-up-after-a-call.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 378 - "vi/playbooks/interview-scorecard.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 379 - "vi/playbooks/invoice-against-purchase-order.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 380 - "vi/playbooks/job-post-from-notes.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 381 - "vi/playbooks/long-piece-to-short-posts.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 382 - "vi/playbooks/meeting-notes-to-action-items.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 383 - "vi/playbooks/month-end-commentary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 384 - "vi/playbooks/monthly-spend-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 385 - "vi/playbooks/payment-reminder-email.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 386 - "vi/playbooks/policy-question-answer.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 387 - "vi/playbooks/product-or-event-description.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 388 - "vi/playbooks/proposal-first-draft.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 389 - "vi/playbooks/reply-to-customer-in-our-tone.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 390 - "vi/playbooks/research-a-lead.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 391 - "vi/playbooks/sort-and-tag-tickets.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 392 - "vi/playbooks/weekly-pipeline-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 393 - "vi/playbooks/weekly-social-calendar.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 394 - "vi/playbooks/weekly-status-update.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 395 - "vi/playbooks/weekly-top-issues-summary.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 396 - "vi/checks/destructive-migration.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 397 - "vi/checks/no-backups.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 398 - "vi/checks/open-database.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 399 - "vi/checks/single-environment.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 400 - "vi/checks/vulnerable-dependencies.md"
Cohesion: 0.33
Nodes (5): How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 401 - "vi/concepts/agents-md.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 402 - "vi/concepts/analytics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 403 - "vi/concepts/apis.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 404 - "vi/concepts/architecture-decision-record.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 405 - "vi/concepts/authentication.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 406 - "vi/concepts/authorization.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 407 - "vi/concepts/backups.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 408 - "vi/concepts/costs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 409 - "vi/concepts/data-model.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 410 - "vi/concepts/data-sensitivity.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 411 - "vi/concepts/database.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 412 - "vi/concepts/dependency-updates.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 413 - "vi/concepts/deployment.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 414 - "vi/concepts/developer-handoff.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 415 - "vi/concepts/domain-and-https.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 416 - "vi/concepts/environments.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 417 - "vi/concepts/error-tracking.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 418 - "vi/concepts/frontend-backend.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 419 - "vi/concepts/hosting.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 420 - "vi/concepts/incidents.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 421 - "vi/concepts/logs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 422 - "vi/concepts/managed-services.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 423 - "vi/concepts/migrations.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 424 - "vi/concepts/mvp-scope.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 425 - "vi/concepts/non-functional-needs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 426 - "vi/concepts/payments.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 427 - "vi/concepts/privacy-basics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 428 - "vi/concepts/problem-statement.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 429 - "vi/concepts/scaling.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 430 - "vi/concepts/security-checklist.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 431 - "vi/concepts/small-steps.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 432 - "vi/concepts/specs.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 433 - "vi/concepts/success-metric.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 434 - "vi/concepts/target-user.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 435 - "vi/concepts/tech-debt.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 436 - "vi/concepts/testing-basics.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 437 - "vi/concepts/uptime-monitoring.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 438 - "vi/concepts/user-stories.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 439 - "vi/concepts/version-control.md"
Cohesion: 0.33
Nodes (5): In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 440 - "vi/checks/no-auth-payment-tests.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 441 - "vi/checks/no-error-tracking.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 442 - "vi/checks/no-gitignore.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 443 - "vi/checks/no-privacy-policy.md"
Cohesion: 0.40
Nodes (4): How to fix, Tell your agent, What's wrong, Why it matters

### Community 444 - "content.ts"
Cohesion: 0.07
Nodes (41): bySlug(), conceptByCheck(), dataFor(), esc(), headingOf(), isTell(), Langed, md (+33 more)

### Community 445 - "maintain/scripts/script-input.js"
Cohesion: 0.24
Nodes (14): checkAnswers(), checkShipAnswers(), checkTask(), isObject(), jsonArg(), listOf(), oneOf(), run() (+6 more)

### Community 475 - "Base.astro"
Cohesion: 0.14
Nodes (12): switchPath(), alt(), btn, cur(), full, links, locale, on() (+4 more)

### Community 476 - "UI rework: audit and directions (phase 1, no code changed)"
Cohesion: 0.17
Nodes (11): A. Calm Guide (recommended), Audit, ranked, B. Workbook, C. Toolkit, Constraints all directions meet, Directions, Needs your decision, Pick: A (+3 more)

### Community 477 - "Usability test plan"
Cohesion: 0.20
Nodes (9): Pass or fail rule, Privacy, The 4 tasks (read the words out loud, exactly), Think-aloud prompts, Timing (30 minutes), Usability test plan, What the facilitator must not do, What they need (+1 more)

### Community 478 - "Expert review guide"
Cohesion: 0.22
Nodes (8): 1. Security review: secrets, sign-in, open databases, the security checklist, 2. Payments and privacy, 3. HR and recruiting playbooks, 4. Finance and accounting playbooks, 5. Sales playbooks, 6. Costs and stacks on the app shapes, 7. Vietnamese language review, Expert review guide

### Community 479 - "Vibe to Prod 0.3.0"
Cohesion: 0.22
Nodes (9): Build track: keep your app healthy, For AI helpers (MCP), Help us, Known limits, Not covered yet, Please read: this is still a draft, Vibe to Prod 0.3.0, What's new (+1 more)

### Community 480 - "Feedback on student work"
Cohesion: 0.17
Nodes (11): Data rules, Feedback on student work, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps (+3 more)

### Community 481 - "Lesson plan from a topic"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Lesson plan from a topic, Output format, Review checklist, Safety, Steps (+3 more)

### Community 482 - "Product listing"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Product listing, Review checklist, Safety, Steps (+3 more)

### Community 483 - "Quiz from course material"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Quiz from course material, Review checklist, Safety, Steps (+3 more)

### Community 484 - "Reorder list from stock"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Reorder list from stock, Review checklist, Safety, Steps (+3 more)

### Community 485 - "Reply to a review"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Reply to a review, Review checklist, Safety, Steps (+3 more)

### Community 486 - "Rubric from learning goals"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Rubric from learning goals, Safety, Steps (+3 more)

### Community 487 - "Supplier follow-up"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Supplier follow-up (+3 more)

### Community 488 - "Update for learners or parents"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 489 - "Weekly sales recap"
Cohesion: 0.17
Nodes (11): Data rules, How to run this playbook, Last step: human check, Output format, Review checklist, Safety, Steps, Tell your agent (+3 more)

### Community 490 - "content/playbooks/feedback-on-student-work.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 491 - "content/playbooks/lesson-plan-from-topic.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 492 - "content/playbooks/product-listing.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 493 - "content/playbooks/quiz-from-course-material.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 494 - "content/playbooks/reorder-list-from-stock.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 495 - "content/playbooks/reply-to-a-review.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 496 - "content/playbooks/rubric-from-learning-goals.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 497 - "content/playbooks/supplier-follow-up.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 498 - "content/playbooks/update-for-learners-or-parents.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 499 - "content/playbooks/weekly-sales-recap.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 500 - "vi/playbooks/feedback-on-student-work.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 501 - "vi/playbooks/lesson-plan-from-topic.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 502 - "vi/playbooks/product-listing.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 503 - "vi/playbooks/quiz-from-course-material.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 504 - "vi/playbooks/reorder-list-from-stock.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 505 - "vi/playbooks/reply-to-a-review.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 506 - "vi/playbooks/rubric-from-learning-goals.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 507 - "vi/playbooks/supplier-follow-up.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 508 - "vi/playbooks/update-for-learners-or-parents.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 509 - "vi/playbooks/weekly-sales-recap.md"
Cohesion: 0.25
Nodes (7): Data rules, Last step: human check, Output format, Review checklist, Steps, Tell your agent, When to use

### Community 510 - "search.astro"
Cohesion: 0.29
Nodes (7): decode(), Hit, input, list, locale, run(), status

### Community 511 - "v0.3 plan (in progress)"
Cohesion: 0.33
Nodes (5): Step 1: `maintain` and `handoff` skills, Step 2: project health report and failure stories, Step 3: Teaching and small business areas, Step 4: team playbooks, v0.3 plan (in progress)

### Community 512 - "deleted-database.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 513 - "leaked-api-key.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 514 - "no-backup-no-restore.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 515 - "stories/open-database.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 516 - "surprise-cloud-bill.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 517 - "tested-on-live.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 518 - "Notes: participant P__"
Cohesion: 0.25
Nodes (7): End questions, Facilitator slips (times I helped by mistake), Notes: participant P__, Task 1: find where to start, Task 2: pick a design for your own idea, Task 3: ask "Where did I go wrong?" and check it, Task 4: Work track

### Community 519 - "v03.spec.ts"
Cohesion: 0.15
Nodes (8): Content, data, dataDir, Item, leakStory, nextHeading, paths, report

### Community 524 - "review/scripts/vibe-scan.js"
Cohesion: 0.28
Nodes (7): hasGitAbove(), readRepo(), skipDirs, data, findings, root, snapshot

### Community 525 - "concepts/[slug].astro"
Cohesion: 0.15
Nodes (11): paras, Props, t, c, checks, data, getStaticPaths(), locale (+3 more)

### Community 526 - "Consent note"
Cohesion: 0.50
Nodes (3): Consent note, English, Tiếng Việt

### Community 527 - "Destructive database change without a migration"
Cohesion: 0.29
Nodes (6): Destructive database change without a migration, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 528 - "Bringing in a developer (developer handoff)"
Cohesion: 0.29
Nodes (6): Bringing in a developer (developer handoff), In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 529 - "Testing directly on the live app"
Cohesion: 0.29
Nodes (6): How to fix, How to tell, Tell your agent, Testing directly on the live app, What's wrong, Why it matters

### Community 530 - "Backups and restore"
Cohesion: 0.29
Nodes (6): Backups and restore, In plain words, Tell your agent, What goes wrong without it, Why it matters, Your decision

### Community 531 - "What it costs to run (running costs)"
Cohesion: 0.29
Nodes (6): In plain words, Tell your agent, What goes wrong without it, What it costs to run (running costs), Why it matters, Your decision

### Community 532 - "No backups, or a restore never tested"
Cohesion: 0.29
Nodes (6): How to fix, How to tell, No backups, or a restore never tested, Tell your agent, What's wrong, Why it matters

### Community 533 - "Dependencies with known security holes"
Cohesion: 0.29
Nodes (6): Dependencies with known security holes, How to fix, How to tell, Tell your agent, What's wrong, Why it matters

### Community 534 - "Usability results"
Cohesion: 0.50
Nodes (3): Release gate, Top 3 issues, Usability results

### Community 535 - "No version control or no .gitignore"
Cohesion: 0.33
Nodes (5): How to fix, No version control or no .gitignore, Tell your agent, What's wrong, Why it matters

### Community 536 - "Secrets in your code or a .env file saved to git"
Cohesion: 0.33
Nodes (5): How to fix, Secrets in your code or a .env file saved to git, Tell your agent, What's wrong, Why it matters

### Community 537 - "I'm hiring a developer"
Cohesion: 0.33
Nodes (5): Before you write anything, I'm hiring a developer, Report format, Safety, Steps

### Community 538 - "No error tracking or logs"
Cohesion: 0.33
Nodes (5): How to fix, No error tracking or logs, Tell your agent, What's wrong, Why it matters

### Community 539 - "vi/stories/deleted-database.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 540 - "vi/stories/leaked-api-key.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 541 - "vi/stories/no-backup-no-restore.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 542 - "vi/stories/open-database.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 543 - "vi/stories/surprise-cloud-bill.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 544 - "vi/stories/tested-on-live.md"
Cohesion: 0.40
Nodes (4): Tell your agent, The lesson, What happened, What it cost

### Community 545 - "Before you hand it over"
Cohesion: 0.50
Nodes (3): Before you hand it over, In plain words, Items

### Community 546 - "Templates: README.md and docs/ARCHITECTURE.md"
Cohesion: 0.50
Nodes (3): docs/ARCHITECTURE.md, README.md, Templates: README.md and docs/ARCHITECTURE.md

### Community 547 - "Monthly upkeep"
Cohesion: 0.50
Nodes (3): In plain words, Items, Monthly upkeep

### Community 549 - "Monthly check-up"
Cohesion: 0.15
Nodes (11): verdict(), Monthly check-up, Report format, Safety, Steps, What the result means, How the verdict works, Report format (+3 more)

### Community 550 - "WorkMap.tsx"
Cohesion: 0.20
Nodes (8): apps/web, Hosting and security headers, Domain, Level, order, Playbook, slugOf(), WorkMap()

### Community 551 - "stories/[slug].astro"
Cohesion: 0.18
Nodes (10): checks, concepts, d, getStaticPaths(), locale, next, others, prompt (+2 more)

### Community 552 - "scan.test.ts"
Cohesion: 0.14
Nodes (14): cases, data, root, gitignoreRules(), scanRepo(), data, fake, only() (+6 more)

### Community 553 - "Teams.tsx"
Cohesion: 0.24
Nodes (12): Domain, id(), load(), Playbook, Prompt(), save(), Teams(), today() (+4 more)

### Community 554 - "astro.config.mjs"
Cohesion: 0.29
Nodes (4): @astrojs/react@5.0.7, @tailwindcss/vite@4.3.5, @astrojs/react, @tailwindcss/vite

### Community 555 - "ship-check/scripts/vibe-scan.js"
Cohesion: 0.27
Nodes (7): hasGitAbove(), readRepo(), skipDirs, data, findings, root, snapshot

### Community 556 - "HealthCheck.tsx"
Cohesion: 0.19
Nodes (12): Locale, Props, Check, Concept, HealthCheck(), Props, Story, Props (+4 more)

### Community 557 - "ref_vitest"
Cohesion: 0.36
Nodes (3): app, post(), rpc()

### Community 558 - "Translations (Vietnamese)"
Cohesion: 0.33
Nodes (6): How to write, Steps, Text fields you translate, Translations (Vietnamese), What you keep exactly as in English, Words to use

### Community 559 - "Status"
Cohesion: 0.40
Nodes (5): Done, Known limits, Next, Status, v0.1 progress

## Knowledge Gaps
- **8 isolated node(s):** `./tsconfig.json`, `../../tsconfig.base.json`, `astro/tsconfigs/strict`, `clean-tested-app`, `./tsconfig.json` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 3143 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **121 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Status` connect `Status` to `ship-check.ts`, `Contributing`, `team-log.test.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `../../tsconfig.base.json`, `astro/tsconfigs/strict` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Development plan: idea-to-production guide for vibe coders` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `v0.1 progress` connect `Status` to `picker.ts`, `task-fit-core.ts`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `when` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `clean-vite-spa/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08994708994708994 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._