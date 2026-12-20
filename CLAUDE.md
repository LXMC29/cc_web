# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A small Angular 19 single-page app (standalone components, no NgModules) hosting a few unrelated personal pages: a personal profile/CV page and wedding invitation pages. Production is a static deploy on Netlify (domain `infochienco.io.vn`). UI text is mostly Vietnamese.

The README mentions Tailwind CSS and an ASP.NET Core backend, but neither exists in this repo: styling is plain per-component SCSS, and no backend API is called. The only external data sources are Google services (see below).

## Commands

```bash
npm install
npm start            # ng serve, dev config, http://localhost:4200
npm run build        # production build -> dist/cc_web/browser
npm run watch        # dev build in watch mode
npm test             # Karma + Jasmine (Chrome)
npx ng test --include src/app/path/to/file.spec.ts   # single spec file
```

There are currently no `*.spec.ts` files and no lint setup. Production budgets in `angular.json`: initial bundle warns at 3 MB / errors at 5 MB; per-component styles warn at 100 KB / error at 200 KB (the wedding pages have large SCSS, so watch this).

## Architecture

- **Routing** (`src/app/app.routes.ts`): everything lives under `/details/*` — `/details/info-cc` (profile), `/details/wedding-one` (static placeholder), `/details/wedding-two` (the real wedding invitation). There is no root or wildcard route; `/` renders an empty page.
- **SPA fallback**: `src/_redirects` (`/* /index.html 200`) is copied into the build output via `angular.json` assets so Netlify serves deep links. Keep it in the assets list.
- **Pages are self-contained components** in `src/app/view/`. All data (skills, experiences, socials, story text, timeline) is hard-coded as fields on the component class; there are no shared services or models.
- **`index.html`** holds the site title, Open Graph meta tags (pointing at the profile page), favicon and Google Fonts link.

### Wedding invitation (`wedding-two`)

Most of the logic in the repo is here:
- **Images** are Google Drive file IDs rendered through `driveImage(id, size)` → `https://drive.google.com/thumbnail?id=…&sz=w…`. Named images (`heroImage`, `storie1`, `codauImage`, …) are picked by index from the ID arrays, so reordering/removing IDs in `driveImageIds` / `driveImageNewIds` shifts which picture each section shows.
- **Personalized guest name**: `?guest=<slug>` query param is slugified (Vietnamese diacritics stripped, `đ`→`d`, non-alphanumerics removed, lowercased) and matched against column A of a published Google Sheet CSV (`guestSheetUrl`). Falls back to a generic greeting.
- **Wishes (lời chúc)**: read from a second published sheet tab as CSV (`wishSheetUrl`, rows may start with a timestamp column — see `toWish`), and submitted via `fetch` POST `FormData` (`name`, `message`) to a Google Apps Script endpoint (`wishSubmitUrl`) with `mode: 'no-cors'`, so the response is opaque and the new wish is added optimistically.
- CSV parsing is a hand-written parser (`parseCsv`) — no library.
- **Background music** (`src/assets/musics/*.mp3`) via an `<audio #bgMusic>` element: tries autoplay in `ngAfterViewInit`, otherwise starts on the first document click; `isClickMusic` prevents the first-click handler from re-starting music after the user toggles it off.
- Countdown targets a hard-coded `weddingDate`; scroll-reveal animations use an `IntersectionObserver` on `#reveal` template refs that adds `is-visible`.
