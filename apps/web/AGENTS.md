# apps/web

Astro static site (Tailwind v4). Reads `@vibe-to-prod/build/content.json` and `content.vi.json`; holds no business rules.

- Content access and Markdown rendering live in `src/lib/content.ts`. Pages never import the JSON directly.
- Pages are generated from content; slug = id part after `/`. Never hand-write content in pages.
- Zero client JS by default. React islands (`BuilderStart`, `WorkStart`, `WorkMap`, `HealthCheck`, `Teams`; `client:only="react"`, in `src/islands/`) exist only for real interactivity: the quizzes, the health report and the team page; the copy button and progress ticks are inline scripts. Add an island only for real interactivity.
- Every page ends with "What to do next". Copy is grade 8 (docs/CONTENT_STYLE.md). Say "coming soon" for unbuilt features.
- Accessible: semantic HTML, visible focus, AA contrast, 48px touch targets. No login, analytics, external fonts or CDNs.
- TypeScript is pinned to 5.9 here because `astro check` does not support TS 7 yet. Revisit when it does.
- `@astrojs/react` is pinned to 5.0.7 (exact) with React 19.3.1; 7.x pulls in a Vite 8 plugin and `astro check` fails on it; revisit when Astro moves to Vite 8. Keep the integration and `react`/`react-dom` in step and bump together.
- `e2e/` belongs to QA.

## Vietnamese (decision 0007)
- Every page file is served twice: at its path and at `/vi/<path>`, by the `vi-routes` integration in
  `astro.config.mjs` (`injectRoute`). Never copy a page into a `vi/` folder.
- A page gets its language from `localeOf(Astro.url)` and its data from `dataFor(locale)`. Islands get a
  `locale` prop and pass it to the engine (`pick`, `taskFit`, `shipVerdict`, `health`, `teamTotals`/`toCsv`/`parseLog`), never translate engine text.
- UI text lives in `src/i18n/en.ts` and `src/i18n/vi.ts` (typed: a missing Vietnamese key fails `astro check`).
  No UI string in a page or component.
- Internal links go through `l(locale, path)`; content links in `content.vi.json` already start with `/vi/`.
- Section headings go through `headingOf(locale, heading)`; lookups by heading use the English name.
- An item with `lang: "en"` on a Vietnamese page shows `NotTranslated` and `lang="en"` on its text (`langAttr`).
- The language choice lives only in the URL: no cookie, storage or browser-language detection.
