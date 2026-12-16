# Versalo landing page

One-page landing page for Versalo, a fictional app that translates Shopify stores into 30 languages in one click.

Live: https://ser1372.github.io/versalo/

## Stack

- [Astro](https://astro.build) 7, static output, no UI framework
- Plain vanilla JavaScript in `src/scripts/`; Astro inlines it into the HTML at build time
- CSS in `public/styles/global.css`, linked with a `<link>` tag
- One self-hosted font, Inter (SIL Open Font License, see `public/fonts/OFL.txt`)
- No third-party requests, no cookies, no trackers
- Hosted on GitHub Pages, deployed by GitHub Actions on every push to `main`

## Structure

- `src/pages/index.astro` puts the page together from components
- `src/layouts/Base.astro` holds the `<head>`: title, meta description, Open Graph tags, canonical link
- `src/components/` has one file per section: `Header`, `Hero` (with `Demo`), `Languages`, `Benefits`, `Engine`, `Features`, `Reach`, `Steps`, `Pricing`, `SignupForm`, `Faq`, `FinalCta`, `Footer`; `SectionHead` is the shared section heading
- `src/data/content.js` holds the page copy and demo data
- `src/scripts/signup.js` holds the form logic, `demo.js` the language pills in the hero, `tabs.js` the feature tabs
- `public/` holds the stylesheet, font, images and the Open Graph image

## What the page does

- Signup form with name and email. An empty name or an invalid email shows an error next to the field.
- A valid form shows a success message without reloading the page and runs
  `window.dataLayer.push({event: "generate_lead", plan: "starter"})`.
- The form has no backend: nothing is sent or stored. Versalo is fictional.
- Scripts only write text with `textContent` and never build HTML from strings, and what a visitor types is never put back into the page.

## Run it

Needs Node 22.23.4 or later (`nvm use`).

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
npm run preview  # serve the build
```

The site URL and base path are set in `astro.config.mjs`; the canonical link and Open Graph URLs are built from them.
