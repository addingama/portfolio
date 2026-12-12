# Addin Gama Bertaqwa — Portfolio

Bilingual (English & Indonesian) personal portfolio for **Addin Gama Bertaqwa**, Senior React Native Developer and Mobile Tech Lead.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, with a static export suitable for GitHub Pages.

## Features

- Locale routes: `/en/` (default) and `/id/`, with `/` redirecting to `/en/`
- Sticky `EN | ID` language switcher that preserves the current page
- Light / dark theme toggle
- Four deep-dive case study pages
- Filterable, expandable career timeline
- Technical capabilities matrix, education, languages, contact, and print-friendly resume
- Typed content files: `src/data/profile.en.ts` and `src/data/profile.id.ts`

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run lint
npm run build
npm start
```

## GitHub Pages

This project uses `output: 'export'`. When `GITHUB_PAGES=true`:

- `basePath` and `assetPrefix` are set to `/portfolio`
- the site is intended for `https://addingama.github.io/portfolio`

Build locally as Pages would:

```bash
GITHUB_PAGES=true npm run build
```

The static site is written to `out/`. A GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds with `GITHUB_PAGES=true`, adds `out/.nojekyll`, and deploys to GitHub Pages on push to `main`.

For a custom domain or Vercel deploy, omit `GITHUB_PAGES` so the site builds without a base path.

## Content updates

Edit the shared `ProfileContent` shape in `src/types/profile.ts`, then update:

- `src/data/profile.en.ts`
- `src/data/profile.id.ts`

Keep both locales in sync when adding projects, timeline roles, or labels.
