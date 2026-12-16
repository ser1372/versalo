import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://ser1372.github.io',
	base: '/versalo/',
	trailingSlash: 'always',
	build: { inlineStylesheets: 'always' },
});
