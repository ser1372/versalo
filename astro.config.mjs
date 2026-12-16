import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://ser1372.github.io/versalo/
export default defineConfig({
  site: 'https://ser1372.github.io',
  base: '/versalo/',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
