# FCIC design system (React)

The code version of the Figma file **Independent Design System**
(`vPeayc8Rz78yznf8KxYdrC`). Every Figma component has one React component here,
with props named after its Figma variants. See them all at **/ds** (`npm run dev`, then
http://localhost:5173/ds).

The components are data-free: they take plain values (names, scores, labels).
`app/components/` turns API data and translations into those values, and the
pages in `app/routes/` compose them.

## Tokens

`tokens/figma-tokens.json` is a snapshot of the Figma variables (Primitives, Color,
Spacing and radius, Typography) and styles (25 text, 13 paint, 3 effect).
`npm run tokens` turns it into `tokens/tokens.css`:

| Figma | CSS |
|---|---|
| `navy/600` | `--navy-600` |
| `surface/glass-strong` | `--color-surface-glass-strong` |
| `spacing/xl`, `radius/full`, `size/control-md` | `--spacing-xl`, `--radius-full`, `--size-control-md` |
| `Gradient/Hero`, `Light/Floodlight` | `--gradient-hero`, `--light-floodlight` |
| `Glow/Accent` | `--effect-glow-accent` |
| Text style `Heading/M`, `Body/Medium/Bold`, `Label/Tiny` | `.t-heading-m`, `.t-body-m-b`, `.t-label-xs` (or `<Text style="Heading/M">`) |

When a value changes in Figma, edit the JSON and run `npm run tokens`. A test
fails if the CSS is out of date.

## Components

| Figma (node) | React | Props (Figma variants) |
|---|---|---|
| Escudo (27:197) | `Escudo` | `type`: Default, One-color |
| League (6:27) | `League` | `league`: BIFL, AEC84 |
| BIFL team (19:173), AEC84 team (131:650) | `TeamLogo`, `GenericCrest` | `src` (crest file), Generic when there's none |
| la-nostra-birra (36:3610) | `LaNostraBirra` | |
| Button (16:163) | `Button` | `label` · `variant`: Primary, Secondary, Tertiary · `size`: Medium, Small, Tiny · `disabled`. Hover, Pressed and Focus are CSS states |
| Action link (101:3426) | `ActionLink` | `label` · `trailingIcon` · `variant` · `size` · `selected` (Selected / Unselected) |
| Language switcher (6:7) | `LanguageSwitcher` | `languages` |
| label (37:4233) | `Label` | |
| Divider (22:178) | `Divider` | |
| dash-ornament (14:355) | `Dashed`, `Eyebrow` | `tone`: yellow, red |
| back-nav (123:639) | `BackNav` | |
| icon (114:4759) | `CaptainIcon` | `size`: Small, Large |
| Top-nav (80:723) | `TopNav` | `active` (Figma: Active=Home) |
| Footer (110:3566) | `Footer` | Surface Desktop / Mobile follows the screen width |
| player-card (42:5140) | `PlayerCard` | `player` (photo), `number`, `captain` |
| player-card-name (111:609) | `PlayerCardName` | `number`, `name` |
| player-card-country (75:664) | `PlayerCardCountry` | `country`, `flag` |
| player/tiny (82:3186) | `PlayerTiny` | `number`, `name` |
| player/small (42:5504) | `PlayerSmall` | `number`, `name` |
| player/medium (42:5392) | `PlayerMedium` | `number`, `name` |
| card-teams (132:997) | `CardTeams` | `type`: Home, Away |
| Match card (15:885) | `MatchCard` | Team (First team / Veteranos) = `title` + `league` |
| result (49:745) | `Result` | `type`: Win, Draw, Loss · `homeScore`, `awayScore` |
| result-badge (22:171) | `ResultBadge` | `result`: Victory, Draw, Lost · `language`: CA, ES, EN |
| results-row (49:761) | `ResultsRow` | `date`, `matchday`, `ground`, `fcic`, `adversary` · `where`: Home, Away |
| results-card (28:531) | `ResultsCard` | Team = `title` |
| table-header (52:815) | `TableHeader` | |
| table-row (52:826) | `TableRow` (inside `LeagueTable`) | `position`, `team`, `points`, `played`, `won`, `drawn`, `lost`, `goalDifference`, `goals` · `type`: Regular, FCIC |
| standing-item (23:183) | `StandingItem` | `type`: Default, FCIC |
| standing-card (25:227) | `StandingCard` | |

Site patterns that are in "FCIC new site" but not in the DS file (page hero,
team switch, position card, tiles, timeline, trips...) stay in
`app/components/` and `app/styles/styles.css`.

## Assets from Figma

- Club crest, league logos, BIFL crests, flags: `public/assets/` (from the prototype).
- AEC84 crests: `public/assets/teams-aec84/`, rendered from the Figma AEC84 team
  component at 4x (2 Dec 2026). Sacachispas has no crest in Figma.
- Flags: only the 13 nationalities in the squad are in the repo. The Figma Flags
  page has 261; export more when a player needs one.

## Where Figma and the prototype differed (Figma applied, 2 Dec 2026)

1. Top-nav links are Action link Small: Label/Medium (14/18 Bold), was Label/Small (12/16).
2. The language switcher inside Top-nav uses surface/glass (4%), was glass-strong (8%).
3. Footer contact links are Action link Primary Tiny: yellow Label/Small; Instagram has the trailing arrow. Were grey 14px.
4. Footer on phones: crest left, text (Body/Small) and links stacked beside it; sponsor logos at the Figma heights (desktop 30/54/32/38, phone 24/40/24/38) with the Figma drop shadow.
5. Divider and results-card separators use border/default (12%), were border/subtle (8%).
6. Score pill "x" is the vector from Figma (11px), was a text "x".
7. standing-card "6 points of 24" is Label/Small, was Body/Small/Bold.
8. League table: FCIC's points are Heading/S, were 16px Archivo.
9. results-row Away: the home side (opponent) is text/tertiary, was secondary.
10. card-teams and results-row crests sit in a 24x20 box (BIFL team instance size), were 24x28 / 28x28 / 24x24.
11. Veterans now show AEC84 crests everywhere crests appear (prototype had none), and FCIC's crest next to its name in the veterans cards.
12. Teams without a crest show the Generic shield in tables and lists, so names stay aligned.
13. text/disabled is lavender/500 (#7376ab), was lavender/400. New tokens: lavender/500, text/accent-hover, text/accent-pressed, surface/light, Gradient/Card scrim, Shadow/Player name, and text styles Display/Giant, Display/XL, Heading/XS, Body/XLarge, Body/Large.
14. Button Tiny is 24px high (size/control-xs), was 22px.

Kept from the prototype although the DS components don't show them: crests in the
league table, the home mini-table and the results-card list (Figma's table-row,
standing-item and results-card list have names only).
