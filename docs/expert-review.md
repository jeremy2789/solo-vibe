# Expert review guide

All content is agent-written and `review: draft`. These are the reviews that matter most, as draft
GitHub issues (label `expert-review`). The maintainer approves them before they are opened.

Each issue body ends with the same "How to sign off" block:

> **How to sign off.** Open a pull request that changes `review: draft` to `review: reviewed` and
> sets `last_reviewed` to the date you checked it, in each file you checked (for a domain, also
> set `expert_reviewer` to your name or handle). Note any fixes in the same pull request. Only a
> person who checked the file flips it; see docs/CONTENT_STYLE.md.

---

## 1. Security review: secrets, sign-in, open databases, the security checklist
**Who:** someone who does application security or has run a production web app.
**Files:**
- checks: `secrets-in-repo`, `open-database`, `vulnerable-dependencies`, `destructive-migration`, `no-gitignore`
- concepts: `secrets`, `authentication`, `authorization`, `security-checklist`, `version-control`, `migrations`
- checklists: `security`, `pre-launch`
**Check:** the advice is correct and safe for a beginner; "How to tell" notes would catch the real
mistake; the fix steps don't leave a hole (for example, rotating a leaked key, not only deleting it);
severities make sense.

## 2. Payments and privacy
**Who:** someone who has shipped payments, or a privacy / data-protection practitioner.
**Files:** concepts `payments`, `privacy-basics`, `data-sensitivity`; check `no-privacy-policy`;
archetypes `subscription-saas`, `marketplace` (payouts).
**Check:** nothing misleading about card data, refunds, payouts or consent; the GDPR / regional
notes are right at a plain-words level; it says when to get a professional.

## 3. HR and recruiting playbooks
**Who:** an HR or recruiting practitioner. Hiring rules differ by country: please say which country you checked against.
**Files:** domain `hr-and-recruiting`; playbooks `interview-scorecard`, `job-post-from-notes`,
`candidate-status-email`, `policy-question-answer`, `first-week-plan`.
**Check:** the protected-trait screen and list; the scorecard never scores or ranks; candidate
emails promise nothing and give no reason unless a person wrote one; policy answers never become
legal advice; job-post wording rules.

## 4. Finance and accounting playbooks
**Who:** an accountant or finance-operations practitioner.
**Files:** domain `finance-and-accounting`; playbooks `invoice-against-purchase-order`,
`categorize-expenses`, `month-end-commentary`, `payment-reminder-email`, `monthly-spend-summary`.
**Check:** the assistant only flags and drafts, never approves or pays; fraud warning on changed
bank details; tax and audit boundaries; reminder tone and what it must not threaten.

## 5. Sales playbooks
**Who:** a sales or sales-operations practitioner (bonus: knows data-protection rules for prospecting).
**Files:** domain `sales`; playbooks `research-a-lead`, `follow-up-after-a-call`,
`weekly-pipeline-summary`, `call-notes-to-crm-update`, `proposal-first-draft`.
**Check:** no scraping or buying personal data; no invented facts or prices; CRM writes need approval.

## 6. Costs and stacks on the app shapes
**Who:** someone who has built and paid for a few of these shapes.
**Files:** all 10 `content/archetypes/*.md` (`stack_tiers`, `monthly_cost`), `content/vendors.yaml`.
**Check:** cost ranges are honest rough ranges today; the named products are sensible examples per
tier; outgrow signals ring true.

## 7. Vietnamese language review
**Who:** a native Vietnamese speaker, ideally one who works in tech; a second reader who doesn't is great for plain-words checks.
**Files:** everything in `content/vi/`, the website's Vietnamese UI strings (`apps/web/src/i18n/vi.ts`),
the Vietnamese engine phrases and heading labels (see docs/decisions/0007-vietnamese.md).
**Check:** natural, plain Vietnamese a non-developer understands; terms consistent with the word list
in docs/CONTENT_STYLE.md; safety rules not softened in translation (HR and finance playbooks first).
Translators flagged these for a native HR or finance reader: "sex or gender" as "giới tính hoặc
bản dạng giới" and "national origin" as "nguồn gốc quốc gia" (are these the legal terms used in
Vietnam?); "people partner" / "HR generalist"; "bookkeeper" vs "accounts clerk"; "kế toán" for both
accountant and the accounting team.
Length limits in playbooks were kept as "dưới N từ"; in Vietnamese "từ" can read as syllables,
which makes them about 30% tighter. Say if a number should change.
