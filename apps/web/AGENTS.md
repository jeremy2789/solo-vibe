# apps/web

Astro static site (Tailwind v4). Reads `@vibe-to-prod/build/content.json`; holds no business rules.

- Content access and Markdown rendering live in `src/lib/content.ts`. Pages never import the JSON directly.
- Pages are generated from content; slug = id part after `/`. Never hand-write content in pages.
- Zero client JS by default. Add a React island only for real interactivity (none yet); the copy button is an inline script.
- Every page ends with "What to do next". Copy is grade 8 (docs/CONTENT_STYLE.md). Say "coming soon" for unbuilt features.
- Accessible: semantic HTML, visible focus, AA contrast, 48px touch targets. No login, analytics, external fonts or CDNs.
- TypeScript is pinned to 5.9 here because `astro check` does not support TS 7 yet. Revisit when it does.
- `e2e/` belongs to QA.
