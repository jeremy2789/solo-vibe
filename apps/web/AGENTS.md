# apps/web

Astro static site (Tailwind v4). Reads `@vibe-to-prod/build/content.json`; holds no business rules.

- Content access and Markdown rendering live in `src/lib/content.ts`. Pages never import the JSON directly.
- Pages are generated from content; slug = id part after `/`. Never hand-write content in pages.
- Zero client JS by default. React islands exist only for the two quizzes (`BuilderStart`, `WorkStart`, `client:only="react"`, in `src/islands/`); the copy button and progress ticks are inline scripts. Add an island only for real interactivity.
- Every page ends with "What to do next". Copy is grade 8 (docs/CONTENT_STYLE.md). Say "coming soon" for unbuilt features.
- Accessible: semantic HTML, visible focus, AA contrast, 48px touch targets. No login, analytics, external fonts or CDNs.
- TypeScript is pinned to 5.9 here because `astro check` does not support TS 7 yet. Revisit when it does.
- `@astrojs/react` is pinned to 5.0.7 (exact) with React 19.3.1; 7.x pulls in a Vite 8 plugin and `astro check` fails on it; revisit when Astro moves to Vite 8. Keep the integration and `react`/`react-dom` in step and bump together.
- `e2e/` belongs to QA.
