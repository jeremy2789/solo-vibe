# apps/web

Astro static site (Tailwind v4). Reads `@vibe-to-prod/build/content.json` and `content.vi.json`; holds no business rules.
Live at https://vibe-to-prod.jeremy2789.workers.dev. The address lives once, as `siteUrl` in `packages/build/src/skills.ts`; `astro.config.mjs` and the e2e tests import it from `@vibe-to-prod/build`.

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

## Hosting and security headers
- Cloudflare Workers static assets, worker `vibe-to-prod`, config `wrangler.jsonc` (assets only, no Worker script).
  `html_handling: drop-trailing-slash` serves `/x/index.html` at `/x`; unknown paths get `404.html`
  (`/vi/404.html` under `/vi/`, moved there by the `vi-routes` integration after the build).
- CSP: `security.csp` in `astro.config.mjs` writes a `<meta>` per page with hashes of Astro's own
  inline scripts and styles. No `'unsafe-inline'`, no inline `style="…"` or `on…=` attributes, no
  third-party hosts: they would be blocked. `'wasm-unsafe-eval'` is for Pagefind. `frame-ancestors` and
  the other headers live in `public/_headers` (headers only; `astro preview` ignores that file).
  Islands may use `style={{…}}` only because they are `client:only`: React then sets styles through the
  CSSOM, which the CSP allows. A server-rendered inline `style="…"` would be blocked.
  `e2e/hosting.spec.ts` fails on any CSP violation on the builder quiz and search.
- Links have no trailing slash (`l(locale, "/")` is `/vi`): the host redirects `/x/` to `/x`.
- Deploying: CI job `deploy-web` on a push to `main` that changes the site, after `check` and your approval
  (same `cloudflare` environment and token as the MCP worker, see `apps/mcp/README.md`). By hand:
  `pnpm --filter web... build`, then `pnpm --filter web deploy:site`. Check without a token:
  `pnpm --filter web exec wrangler deploy --dry-run`.
