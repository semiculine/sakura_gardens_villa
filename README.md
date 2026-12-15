# Sakura Gardens Villa

A welcoming, bilingual website for Sakura Gardens Villa, a residential care home in Campbell, California. Built with Astro and Tailwind CSS.

## Live website

The dedicated Home page is published at:

<https://semiculine.github.io/sakura_gardens_villa/home/>

The root project URL also renders the homepage:

<https://semiculine.github.io/sakura_gardens_villa/>

## Pages

- `/home/` — Home
- `/about/` — About and care philosophy
- `/services/` — Care services and amenities
- `/gallery/` — Photo gallery
- `/contact/` — Contact details and tour request
- `/ja/` — Japanese-language information

## Run locally

Requirements: Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Astro prints the local development URL after the server starts.

## Build and preview

```sh
npm run build
npm run preview
```

The static production site is written to `dist/`.

## Deployment

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/deploy.yml` and publishes the project site to GitHub Pages.

The workflow also has a manual `custom-domain` option. Use it only after the domain's DNS has been updated for a planned cutover; it adds `sakuragardensvilla.com` to the deployment artifact.

## Project structure

- `src/pages/` — English and Japanese routes, including the dedicated `home.astro` page
- `src/components/` — Shared layout components and homepage content
- `src/layouts/` — Shared page layout and metadata
- `src/styles/` — Global styles
- `public/images/` — Local SVG placeholders; replace with approved facility photos when available
