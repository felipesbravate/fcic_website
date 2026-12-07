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
| Language switcher (193:2980) | `LanguageSwitcher` (Surface=Desktop), `LanguageMenu` (Surface=Mobile, State=Default / Open) | `languages`. Top-nav shows the menu below 1100px |
| icon (193:3045) | `Chevron` | `size`: 16, 12 |
| label (37:4233) | `Label` | 4px padding, radius 4 (was 4/8 and 8), Label/Tiny text/tertiary on surface/glass-strong (7 Dec 2026) |
| Divider (22:178) | `Divider` | |
| dash-ornament (14:355) | `Dashed`, `Eyebrow` | `tone`: yellow, red |
| back-nav (123:639) | `BackNav` | |
| dropdown (175:840), dropdown-item (175:865), dropdown-menu (175:893) | `Dropdown`, `DropdownItem` | `size`: Medium, Small, Tiny · `options`, `value`, `onChange`, `disabled`. Hover, Pressed, Focus are CSS states; Open is the open menu. Selected item: surface/raised + text/blue (was surface/brand, 7 Dec 2026) |
| icon (114:4759) | `CaptainIcon` | `size`: Small, Large |
| menu-item (227:3133) | `MenuItem` | `label`, `href` · State: Default, Hover, Press from CSS; Active = `active` |
| Top-nav (80:723) | `TopNav` | `active` (links are menu-items). Surface Desktop / Mobile follows the screen width (Mobile below 1100px) |
| Footer (110:3566) | `Footer` | Surface Desktop / Mobile follows the screen width |
| player-card (42:5140) | `PlayerCard` | `player` (photo), `number`, `captain` |
| player-card-name (111:609) | `PlayerCardName` | `number`, `name` |
| player-card-country (75:664) | `PlayerCardCountry` | `country`, `flag` |
| player/tiny (82:3186) | `PlayerTiny` | `number`, `name` |
| player/small (42:5504) | `PlayerSmall` | `number`, `name` |
| player/medium (42:5392) | `PlayerMedium` | `number`, `name` |
| card-teams (132:997) | `CardTeams` | `type`: Home, Away |
| Match card (15:885) | `MatchCard` | Team (First team / Veteranos) = `title` + `league` |
| result-score (49:745, was "result") | `Result` | `homeScore`, `awayScore`: two 32px glass squares and the x, the same for every outcome |
| result-badge (22:171) | `ResultBadge` | `result`: Victory, Draw, Lost · `language`: CA, ES, EN. Label/Tiny. 20px everywhere |
| results-row (49:761) | `ResultsRow` | `date`, `matchday`, `ground`, `fcic`, `adversary`, `scorers` · `where`: Home, Away. `badge`. Desktop and Mobile: result-badge then the ground, side by side (16px gap on desktop, 8 on mobile, 7 Dec 2026). Breakpoint Mobile below 900px: card-teams Mobile with plain scores on the right, ground and badge top right, goals below |
| result-score (183:1014) | `ResultScore` | `type`: Win, Draw, Loss · `score` |
| results-card (28:531) | `ResultsCard` | Team = `title` |
| table-header (147:1614) | `TableHeader` | Surface Desktop / Mobile follows the screen width |
| table-row (52:826) | `TableRow` (inside `LeagueTable`) | `position`, `team`, `points`, `played`, `won`, `drawn`, `lost`, `goalDifference`, `goals` · `type`: Regular, FCIC · Surface Desktop / Mobile follows the screen width |
| standing-item (23:183) | `StandingItem` | `type`: Default, FCIC |
| standing-card (25:227) | `StandingCard` | |

Site patterns that are in "FCIC new site" but not in the DS file (page hero,
team switch, position card, tiles, timeline, trips...) stay in
`app/components/` and `app/styles/styles.css`.

## Assets from Figma

- Club crest, league logos, BIFL crests, flags: `public/assets/` (from the prototype).
- AEC84 crests: `public/assets/teams-aec84/`, rendered from the Figma AEC84 team
  component at 4x (2 Dec 2026). Sacachispas added later the same day (Logo=Sacachispas_Futbol_Club).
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
10. Team crests: 24px crest centred in a 30x24 box (the BIFL team / AEC84 team instance size), in card-teams, results-row, results-card and table-row; standing-item uses a 25x20 slot (see 15). Gap to the name: 12 in card-teams, 8 in results-row, table-row and standing-item (10 in the FCIC rows), 10 in the results-card list.

11. Veterans now show AEC84 crests everywhere crests appear (prototype had none), and FCIC's crest next to its name in the veterans cards.
12. Teams without a crest show the Generic shield in tables and lists, so names stay aligned.
13. text/disabled is lavender/500 (#7376ab), was lavender/400. New tokens: lavender/500, text/accent-hover, text/accent-pressed, surface/light, Gradient/Card scrim, Shadow/Player name, and text styles Display/Giant, Display/XL, Heading/XS, Body/XLarge, Body/Large.
14. Button Tiny is 24px high (size/control-xs), was 22px.
15. standing-item: crest slot 25x20 (20px crest), 36px rows, 16px gaps, 8/16 padding, team name text/secondary.
16. table-header (now Desktop / Mobile) and table-row (Desktop / Mobile), updated 2 Dec 2026: rows 56px, header 52px; position in Body/Large/Bold (white on desktop, secondary on mobile, yellow for FCIC); Team fills the width (crest 30x24 + 8, or 10 for FCIC, + name); FCIC points Heading/XS on desktop and Body/Large/Bold on mobile; no corner radius on the FCIC row. Mobile (below 1280px; between 1024 and 1279 the table sits next to the summary and is too narrow for the Desktop gaps) uses 16px gaps and a 234px minimum Team column, so the table scrolls sideways on phones. One difference: the position column is 20px on mobile too (Figma: 10px in the row, 20px in the header), because a table column can't be two widths and "18" needs ~19px.

Felipe's decision (2 Dec 2026): table-row, standing-item and the results-card list
show the team crest before the name. table-row and standing-item now have it in
Figma too, and since 7 Dec 2026 so does the results-card list: a 20x20 crest box,
10px to the name, on desktop and phones. Same day: 16px between the header and the
scoreline (was 12), and the header is as tall as its text (11px; was 20).

### results-row update (2 Dec 2026)

Scorers sit under the score as one Overline/Tiny line in text/tertiary ("Goals: Cesar R ×2 · Candy"), 11px below the result and centred on it; every row is 84px. Rows without scorers centre their content vertically (Felipe, 2 Dec 2026); rows with scorers keep Figma's top alignment (score at 16-52px, goals line at 63px) so the goals line fits inside the row. From 1440px the home side is 375px and the away side fills, as in Figma; on narrower screens both sides stay equal so names don't get squeezed. On phones the scorers line sits under the result in the flow.

### Mobile variants (6 Dec 2026)

Surface=Mobile variants of Top-nav, Language switcher, Match card, card-teams, results-card
and standing-card, and results-row Breakpoint=Mobile, follow the screen width in CSS (block
at the end of `app/styles/styles.css`, below 768px unless noted above). New text styles:
Brand/Wordmark/Desktop and /Mobile, Display/Card number, Overline/Sponsors
(`.t-brand-wordmark-desktop`, `.t-display-card-number`...). In the results-card list on
phones the label ("Away") sits under the date.

### Colour variables and 05 · Matches & results (7 Dec 2026)

Colour variables synced from Figma: new primitives red/900 (#7c1c1d) and green/900 (#005740);
surface/positive is now green/900 (was green/600) and surface/negative red/900 (was red/600),
so the W / L result-badges are darker. result-badge letters are Label/Tiny. In the
results-card list the badge is 20px, and the date column is 44px (Figma hugs it at 40px; a fixed column keeps the crests lined up and fits "15 nov.").
