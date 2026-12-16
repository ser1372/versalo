import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://ser1372.github.io',
	base: '/versalo/',
	trailingSlash: 'always',
	build: { inlineStylesheets: 'always' },
	markdown: { syntaxHighlight: false },
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"object-src 'none'",
				"base-uri 'self'",
				"form-action 'self'",
			],
		},
	},
});
