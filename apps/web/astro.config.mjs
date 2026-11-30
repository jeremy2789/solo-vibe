import { readdirSync } from "node:fs";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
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
	},
});

export default defineConfig({
	output: "static",
	integrations: [react(), viRoutes()],
	vite: { plugins: [tailwindcss()] },
});
