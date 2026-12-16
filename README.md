# Versalo landing page

One-page landing page for Versalo, a fictional app that translates Shopify stores into 30 languages in one click.

Live: https://ser1372.github.io/versalo/

## Stack

- [Astro](https://astro.build) 7, static output, no UI framework
- Plain vanilla JavaScript in `src/scripts/signup.js` (form validation and the analytics event)
- CSS in `public/styles/global.css`, linked with a `<link>` tag, system fonts, no third-party requests
- Page copy (title, description, benefits) in `src/data/content.js`
- SVG icons and the logo as files in `public/images/`
- Astro inlines the script into the HTML at build time
- Hosted on GitHub Pages, deployed by GitHub Actions on every push to `main`

## Structure

- `src/pages/index.astro` puts the page together from components
- `src/layouts/Base.astro` holds the `<head>`: title, meta description, Open Graph tags, canonical link
- `src/components/` has one file per section: `Header`, `Hero`, `Benefits`, `Pricing`, `SignupForm`, `Footer`
- `src/data/content.js` holds the page copy
- `src/scripts/signup.js` holds the form logic
- `public/` holds the stylesheet, images and the Open Graph image
- `scripts/make-og.mjs` is a one-off build helper that renders `scripts/og.svg` to `public/og.png`; it is not part of the page

## What the page does

- Signup form with name and email. An empty name or an invalid email shows an error next to the field.
- A valid form shows a success message without reloading the page and runs
  `window.dataLayer.push({event: "generate_lead", plan: "starter"})`.
- The form has no backend: nothing is sent or stored. Versalo is fictional.

## Run it

Needs Node 22.23.4 or later (`nvm use`).

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
npm run preview  # serve the build
npm run og       # re-render public/og.png from scripts/og.svg
```

The site URL and base path are set in `astro.config.mjs`; the canonical link and Open Graph URLs are built from them.
