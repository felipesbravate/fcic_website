# AGENTS.md: FCIC website (React app)

The real site for **FCIC, Futbol Club Independent de Catalunya**, an amateur
football club in Barcelona. Replaces the outdated https://fcic.cat/.
See README.md for how to run it and where things live.

## The one rule that beats all others

Club volunteers have almost no time. **Every feature must run with minimal or
zero manual upkeep.** Before adding anything, ask: "Who updates this, how often,
and what happens when they stop?" Prefer data from the API, automation and links
over hand-maintained content.

## Design

- The approved design is the coded prototype (artifact R8chBNwu5QndvwPfiw6WRo)
  built from Figma: DS "Independent Design System" (file vPeayc8Rz78yznf8KxYdrC)
  and "FCIC new site" (file mVhHZlHSQyAZyaSFzgDiSQ).
- The DS is in code in `app/ds/` (see its README). Tokens come from
  `app/ds/tokens/figma-tokens.json` via `npm run tokens`; never hand-edit tokens.css.
  Where Figma and the prototype differ, Figma wins (differences listed in app/ds/README.md).
- Match Figma values exactly; do not "improve" spacing, type or copy. Pages use DS
  components through the adapters in `app/components/`.
- Player card = Felipe's player-card-name + Country components; player/tiny is kept.

## Data

- Components never fetch. Route loaders call `app/data/service.js`.
- `VITE_DATA_SOURCE=mock` (default) uses `app/data/mock/`; `api` uses
  `VITE_API_BASE_URL`. The contract is `docs/data-api.md`; keep it, the mock
  source and `scripts/mock-api.mjs` in sync.
- Primer Equip plays in BIFL (https://www.bifl.es/en/team/fcic); Veterans in
  AEC84 "Preferente 2 Domingo" (https://aec84.com/competicion/17/0; needs a real
  browser to read). The scraping will live on Felipe's server, not here.

## Content and language

- Catalan is the default (no URL prefix); Spanish under /es, English under /en.
- Tone: friendly, informal, proud of the club. Not corporate.
- Do not invent facts. Mark unknowns as unknown. Player stats are placeholders.

## Working with Felipe

- Ask before anything beyond the task at hand, and before anything that can't
  be undone (publishing, DNS, deleting content, contacting anyone, pushing).
- Direct answers, with confidence tags: [Certain], [Likely], [Guessing].
