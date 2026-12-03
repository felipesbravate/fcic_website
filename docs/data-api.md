# Club data API (contract)

The site reads matches, league tables and the squad through one module,
`app/data/service.js`. Today it is fed by the local snapshot in `app/data/mock/`.
When the API on Felipe's server is live, set:

```
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://<server>/v1
```

and rebuild. No component changes. This file is what that API must serve.
`npm run mock-api` runs a working stand-in on http://localhost:8787 that serves
these exact shapes from the snapshot; use it as the reference.

## General rules

- `GET` only, JSON, UTF-8. Send `Access-Control-Allow-Origin` for the site's
  domain (the browser calls the API directly).
- Dates are calendar days `YYYY-MM-DD`; times are `HH:MM` in Barcelona time.
- Names are already clean and readable ("V. Hospitalense B", not
  "V.HOSPITALENSE B"). The cleanup the mock does in `app/data/mock/normalize.js`
  (name maps, venue maps, BIFL home/away, crest files) belongs on the server.
- `crest` is a URL or `null`. Paths starting with `/assets/` are served by the site.
- A team id is `first` (Primer Equip, BIFL) or `vets` (Veterans, AEC84).
- Unknown team or player: `404`.
- If a league site could not be scraped, keep serving the last good data with
  `"ok": false`. The site then shows "could not update today".

## Shared shapes

```jsonc
// TeamRef
{ "name": "Calcio Andino", "crest": "/assets/teams/calcio-andino.webp", "isUs": false }

// Match
{
  "id": "first-2026-11-28",          // stable and unique
  "team": "first",
  "date": "2026-11-28",
  "time": "21:00",                   // or null if not known
  "round": null,                     // matchday number (AEC84) or null (BIFL)
  "competition": "league",           // "league" | "cup"
  "stage": "Fase 1",                 // league phase label, or null
  "home": TeamRef,
  "away": TeamRef,                   // exactly one of home/away has isUs: true
  "venue": { "name": "Camp Futbol Canyelles", "short": "Canyelles" },  // or null
  "status": "played",                // "played" | "scheduled"
  "score": { "home": 3, "away": 1 }, // home-first; null until played
  "scorers": [{ "name": "Roger", "goals": 2, "penalties": 1 }]  // FCIC scorers, may be []; penalties optional
}
```

## Endpoints

### `GET /teams/{team}/matches`

All matches of the current season, past and future, in any order. The site
splits them into results and upcoming using today's date in Barcelona.

```json
{ "updatedAt": "2026-12-02T10:35:00Z", "ok": true, "matches": [Match, ...] }
```

### `GET /teams/{team}/standings`

```jsonc
{
  "updatedAt": "2026-12-02T10:35:00Z",
  "ok": true,
  "rows": [
    { "pos": 1, "team": TeamRef, "played": 10, "won": 7, "drawn": 3, "lost": 0,
      "gf": 29, "ga": 12, "gd": 17, "points": 24 }   // gf/ga may be null
  ]
}
```

### `GET /teams/{team}/squad`

Players in display order (the squad page groups them by `position` and keeps
this order inside each group). The first team has no squad yet: return
`{ "players": [] }`.

```json
{ "players": [Player, ...] }
```

### `GET /players/{slug}`

One `Player`, or `404`.

```jsonc
// Player
{
  "slug": "roger",                   // used in the page URL: /squad/roger
  "number": 10,
  "name": "Roger",
  "team": "vets",
  "position": "fwd",                 // "gk" | "def" | "mid" | "fwd"
  "role": "second-striker",          // optional finer position, or null
  "nationality": "cat",              // code from app/content/club.js NATIONALITIES
  "origin": "Barcelona, Catalunya",  // or null to show the nationality name
  "captain": true,
  "since": 2010,                     // or null
  "nickname": "Vini",                // or null
  "stats": { "matches": 10, "goals": 6, "assists": 5, "mvp": 1 },  // or null to hide the card
  "photos": {
    "card": { "src": "/assets/squad/roger.webp", "width": 562, "height": 337 },
    "hero": { "src": "/assets/players/roger.webp", "src2x": "/assets/players/roger@2x.webp" }
  }
}
```

## What still needs a decision

- Where player photos live once players are added by volunteers (in this repo
  under `public/assets`, or served by the API).
- Player stats: the current numbers are placeholders. Someone has to own where
  real stats come from (AEC84 match sheets? a form after each match?).
