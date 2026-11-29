import { defineConfig, devices } from "@playwright/test";

// Runs against the built static site (`pnpm build` must have run first).
export default defineConfig({
	testDir: ".",
	use: { baseURL: "http://127.0.0.1:4321", permissions: ["clipboard-read", "clipboard-write"] },
	projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
	webServer: {
		command: "pnpm exec astro preview --host 127.0.0.1 --port 4321",
		cwd: "..",
		url: "http://127.0.0.1:4321",
		reuseExistingServer: !process.env.CI,
		env: { ASTRO_TELEMETRY_DISABLED: "1" },
	},
	outputDir: "../test-results",
});
