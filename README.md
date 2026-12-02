# FCIC website

Website of **Futbol Club Independent de Catalunya**, in Catalan, Spanish and
English. Results, league tables and the squad come from data, so nobody has
to update them by hand.

The design comes from Figma: the **design system** ("Independent Design System")
lives in code in `app/ds/` (tokens, text styles and one React component per Figma
component; see [app/ds/README.md](app/ds/README.md) and the **/ds** page), and the
pages follow the approved prototype of "FCIC new site".

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run dev          # http://localhost:5173, with hot reload
npm test             # data layer, dates, translations, tokens
npm run tokens       # regenerate app/ds/tokens/tokens.css from the Figma snapshot
npm run build        # static site in build/client
npm run preview      # serve build/client on http://localhost:4173
```

## How it's built, and why

- **React + Vite, with React Router's framework mode** (`@react-router/dev`).
  Every page is rendered to plain HTML at build time (`ssr: false` +
  `prerender` in `react-router.config.js`), then React takes over in the
  browser. Search engines and slow phones get full pages, and hosting is just
  static files: no Node server to keep running.
- **Fresh data without rebuilding.** Pages with data have a `loader` (runs at
  build time, so the HTML has a snapshot) and a `clientLoader` (runs in the
  browser on every visit, so visitors see today's results from the API). If
  the API is down, the page keeps the build-time snapshot.
- **One data door.** Components never fetch. Route loaders call
  `app/data/service.js`, which reads either the local snapshot or the club API:

| `VITE_DATA_SOURCE` | Where data comes from |
|---|---|
| `mock` (default) | `app/data/mock/`: league snapshot of 2 Dec 2026 + Figma squad |
| `api` | `VITE_API_BASE_URL`, the API on Felipe's server (contract: [docs/data-api.md](docs/data-api.md)) |

  Copy `.env.example` to `.env` to set them. To try API mode locally:
  `npm run mock-api` in one terminal, then
  `VITE_DATA_SOURCE=api VITE_API_BASE_URL=http://localhost:8787 npm run dev`.

## Where things live

```
app/
  routes.js            URLs: /, /matches, /squad/:slug... and the same under /es and /en
  routes-meta.js       languages and page paths (shared with the build config)
  root.jsx             <html>, fonts, styles
  routes/              one file per page
  ds/                  design system: tokens from Figma + one component per Figma component
  components/          adapters: data + translations -> DS components; page hero, team switch
  data/                service.js (the API the pages use), sources/, mock data, selectors
  i18n/                ca.js, es.js, en.js (interface text) + date/ordinal formatting
  content/             editorial text in 3 languages: history, classics, tour, sponsors
  styles/              styles.css (component and page CSS), app.css for new states and /ds
public/assets/         images: crests, flags, player photos, Classics photos, sponsors
docs/data-api.md       what the club API must serve
scripts/               preview server, mock API
```

## Everyday edits (no code knowledge needed beyond copying a line)

- **New Classics edition or On Tour trip:** add one line in `app/content/traditions.js`
  (and the photo in `public/assets/classics/`).
- **Sponsors, contact emails, Instagram:** `app/content/club.js`.
- **History text:** `app/content/history.js`.
- **Interface wording:** `app/i18n/ca.js`, `es.js`, `en.js` (same keys in all three;
  a test fails if one is missing).
- **New season:** league labels (`leagueName`, `season`) in the i18n files.

Results, tables and the squad are not edited here: they come from the data source.

## Known gaps

- Player stats, "at the club since" and nicknames are **placeholders** (Roger
  keeps the Figma values). See `app/data/mock/squad.js`.
- The first-team squad shows "coming soon", as in the prototype.
- La Nostra Birra has no page yet; its home tile links to the beer section of History.
- Veterans opponents have no crests (none in AEC84 or the prototype).
- Hosting and the fcic.cat domain are not decided.
