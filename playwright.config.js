import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	forbidOnly: Boolean(process.env.CI),
	reporter: 'list',
	use: {
		baseURL: 'http://127.0.0.1:4173/versalo/',
		browserName: 'chromium',
		viewport: { width: 390, height: 844 },
		isMobile: true,
		hasTouch: true,
	},
	webServer: {
		command: 'npm run build && node tests/serve.mjs',
		url: 'http://127.0.0.1:4173/versalo/',
		reuseExistingServer: !process.env.CI,
		timeout: 120_000,
	},
});
