import { readdirSync, renameSync, rmdirSync } from "node:fs";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { siteUrl } from "@vibe-to-prod/build";
import { defineConfig } from "astro/config";

// Vietnamese lives at /vi/<same path>. Each page file in src/pages serves both languages: this integration
// registers the same file again under /vi (the page reads its language from the URL), so no page is copied.
const viRoutes = () => ({
	name: "vi-routes",
	hooks: {
		"astro:config:setup": ({ injectRoute }) => {
			for (const f of readdirSync("./src/pages", { recursive: true, encoding: "utf8" })) {
				if (!f.endsWith(".astro")) continue;
				const file = f.replaceAll("\\", "/");
				const path = file.replace(/\.astro$/, "").replace(/(^|\/)index$/, "");
				injectRoute({ pattern: `/vi${path ? `/${path}` : ""}`, entrypoint: `./src/pages/${file}` });
			}
		},
		// Astro writes only the root 404 as 404.html; the host looks for /vi/404.html under /vi/.
		"astro:build:done": ({ dir }) => {
			renameSync(new URL("vi/404/index.html", dir), new URL("vi/404.html", dir));
			rmdirSync(new URL("vi/404", dir));
		},
	},
});

export default defineConfig({
	site: siteUrl,
	output: "static",
	// CSP as a <meta> on every page, with hashes of Astro's inline scripts and styles (no 'unsafe-inline').
	// frame-ancestors can't go in a <meta>: it is in public/_headers with the other response headers.
	security: {
		csp: {
			directives: ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'self'"],
			// Pagefind search runs WebAssembly.
			scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
		},
	},
	integrations: [react(), viRoutes()],
	vite: { plugins: [tailwindcss()] },
});
