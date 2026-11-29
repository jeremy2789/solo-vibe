---
id: archetype/ai-assistant
title: AI assistant
summary: A chatbot or helper that calls an AI model, often to answer questions from your own documents.
example: A chatbot that answers questions from your help pages
order: 4
match:
  - when: { ai: [search-docs] }
    points: 6
    because: it answers questions from your own documents
  - when: { ai: [call-model] }
    points: 3
    because: it calls an AI model
  - when: { ai: [acts] }
    points: 2
    because: the AI takes actions on its own
  - when: { ai: [none] }
    points: -6
    because: it does not use AI
stack_tiers:
  simplest:
    summary: A web app that calls a model API, with usage limits
    parts:
      - what: AI model service
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Managed database and sign-in
        examples: [vendor/supabase]
    monthly_cost: { min_usd: 5, max_usd: 50 }
  standard:
    summary: A full-stack app with search by meaning over your documents and cost tracking
    parts:
      - what: Full-stack framework
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: AI model service
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Search by meaning (vector search)
        examples: [vendor/pgvector, vendor/pinecone]
      - what: Hosting
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 200 }
  custom:
    summary: Your own search pipeline and test sets for answer quality, only with a developer
    parts:
      - what: Search by meaning (vector search)
        examples: [vendor/pgvector, vendor/pinecone]
      - what: AI model service
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Error tracking
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 100, max_usd: 1000 }
monthly_cost: { min_usd: 5, max_usd: 200 }
outgrow_signals:
  - Answers are wrong too often and you can't tell why
  - The AI bill grows faster than your users
  - You need to prove the answers are right before people rely on them
review: draft
last_reviewed: 2026-11-30
---
## In plain words
An AI assistant sends questions to an AI model and shows the answer. To answer from your own
documents, it first finds the right pages (search by meaning), then asks the model.

## Trade-offs
It can feel magical fast. It can also be confidently wrong, and every question costs money.
Set spending limits on day one and check sample answers every week.
