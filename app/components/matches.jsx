// Adapters: turn match and table data (docs/data-api.md) into DS components,
// with the visitor's language. No styling decisions here; those live in the DS.
import { fill, monthLabel, ordinal, shortDate, useLang, useT } from "../i18n/index.js";
import { LEAGUES } from "../content/club.js";
import { isAway, opponent, outcome, ourStanding, tableWindow } from "../data/selectors.js";
import {
  League, LeagueTable as DSLeagueTable, MatchCard as DSMatchCard, ResultsCard, ResultsRow as DSResultsRow,
  Scorers as DSScorers, StandingCard as DSStandingCard, Button,
} from "../ds/index.js";

const RESULT_TYPE = { win: "Win", draw: "Draw", loss: "Loss" };
const BADGE = { win: "Victory", draw: "Draw", loss: "Lost" };
const US = { name: "FC Independent", crest: "/assets/crest.svg" };

/** League logo. size: "small" (cards), "hero" (page hero), "big" (results header). */
export function LeagueLogo({ team, size = "small" }) {
  const l = LEAGUES[team];
  const [w, h] = l[size];
  const cls = size === "small" ? "league" : size === "big" ? "league-big" : undefined;
  return <League league={l.code} width={w} height={h} className={cls} />;
}

/** Shown when the source flagged stale data or could not be reached. */
export function DataNotice({ result, team }) {
  const t = useT();
  if (result?.data && result.data.ok !== false) return null;
  const leagueUrl = team ? LEAGUES[team].url : null;
  return (
    <p className="data-notice t-body-s" role="status">
      {result?.data ? t.stale : t.unavailable}
      {!result?.data && leagueUrl && <> {t.leagueLinks} <a href={leagueUrl}>{LEAGUES[team].code}</a></>}
    </p>
  );
}

/** "Goals: Cesar R ×2 · Candy" for the results-row, or null. */
function scorersText(t, match) {
  if (!match.scorers?.length) return null;
  return `${t.scorers}: ${match.scorers.map((s) => s.name + (s.goals > 1 ? ` ×${s.goals}` : "")).join(" · ")}`;
}

function scorersLine(t, match) {
  if (!match.scorers?.length) return null;
  const names = match.scorers.map((s) => s.name + (s.goals > 1 ? ` ×${s.goals}` : "")).join(" · ");
  return <DSScorers label={t.scorers} names={names} />;
}

const goals = (m) => ({ us: m.home.isUs ? m.score.home : m.score.away, them: m.home.isUs ? m.score.away : m.score.home });

// ---------------------------------------------------------------- Match card
export function MatchCard({ match, label, shortVenue = false }) {
  const t = useT();
  const lang = useLang();
  const them = opponent(match);
  const title = match.competition === "cup" ? `${label} · ${t.cup}` : label;
  const venue = match.venue ? (shortVenue ? match.venue.short : match.venue.name) : "–";
  return (
    <DSMatchCard
      title={title}
      league={<LeagueLogo team={match.team} />}
      // Home team on top, away team below (card-teams Home / Away), for both teams.
      type={isAway(match) ? "Away" : "Home"}
      us={US}
      them={{ name: them.name, crest: them.crest }}
      info={[
        { label: t.date, value: shortDate(match.date, lang), dateTime: match.date },
        { label: t.time, value: match.time ?? "–", dateTime: match.time ?? undefined },
        { label: t.ground, value: venue },
      ]}
    />
  );
}

// ---------------------------------------------------------------- results-card (home)
export function ResultCard({ team, results }) {
  const t = useT();
  const lang = useLang();
  const [latest, ...rest] = results;
  const title = `${t.homeTeam[team]} · ${LEAGUES[team].code}`;
  if (!latest) return <ResultsCard title={title} empty={t.noResults} />;
  const them = opponent(latest);
  const g = goals(latest);
  const meta = [
    latest.round ? fill(t.matchday, { n: latest.round }) : null,
    shortDate(latest.date, lang, { weekday: false }),
    latest.venue?.short,
  ].filter(Boolean).join(" · ");
  return (
    <ResultsCard
      title={title}
      meta={meta}
      type={isAway(latest) ? "Away" : "Home"}
      us={{ name: US.name, crest: US.crest, goals: g.us }}
      them={{ name: them.name, crest: them.crest, goals: g.them }}
      scorers={scorersLine(t, latest)}
      list={rest.slice(0, 3).map((m) => {
        const o = outcome(m);
        const opp = opponent(m);
        return {
          id: m.id,
          date: shortDate(m.date, lang, { weekday: false }),
          team: { name: opp.name, crest: opp.crest },
          awayLabel: isAway(m) ? t.away : null,
          home: m.score.home,
          awayGoals: m.score.away,
          badge: { result: BADGE[o], language: lang.toUpperCase(), title: t.outcome[o] },
        };
      })}
    />
  );
}

// ---------------------------------------------------------------- standing-card (home)
export function StandingCard({ team, rows }) {
  const t = useT();
  const lang = useLang();
  const us = ourStanding(rows);
  if (!us) return null;
  return (
    <DSStandingCard
      title={`${t.homeTeam[team]} · ${LEAGUES[team].code}`}
      position={ordinal(us.pos, lang)}
      points={fill(t.home.pointsOf, { p: us.points, max: us.maxPoints })}
      items={tableWindow(rows).map((r) => ({
        type: r.team.isUs ? "FCIC" : "Default", pos: r.pos, points: r.points,
        team: { name: r.team.name, crest: r.team.crest },
      }))}
    />
  );
}

// ---------------------------------------------------------------- results-row (matches page)
export function ResultsRow({ match }) {
  const t = useT();
  const lang = useLang();
  const o = outcome(match);
  const matchday = match.round ? fill(t.matchday, { n: match.round }) : match.competition === "cup" ? t.cup : match.stage ?? "";
  return (
    <DSResultsRow
      where={isAway(match) ? "Away" : "Home"}
      date={shortDate(match.date, lang)}
      dateTime={match.date}
      matchday={matchday}
      fcic={match.home.isUs ? match.home : match.away}
      adversary={opponent(match)}
      result={{ type: RESULT_TYPE[o], homeScore: match.score.home, awayScore: match.score.away, title: t.outcome[o] }}
      ground={match.venue?.name ?? ""}
      scorers={scorersText(t, match)}
    />
  );
}

export function ResultsByMonth({ groups }) {
  const lang = useLang();
  return groups.map((g) => (
    <div className="month" key={g.month}>
      <h3 className="month__label">{monthLabel(g.month, lang)}</h3>
      <ul className="results-table glass-table">
        {g.matches.map((m) => <ResultsRow key={m.id} match={m} />)}
      </ul>
    </div>
  ));
}

// ---------------------------------------------------------------- standings page
/** Position card + stat strip (site pattern from "FCIC new site", not in the DS file). */
export function StandingsSummary({ rows }) {
  const t = useT();
  const lang = useLang();
  const us = ourStanding(rows);
  if (!us) return null;
  const sub = fill(us.gapToLeader === 0 ? t.posLead : t.posSub, { n: us.teams, gap: us.gapToLeader });
  return (
    <aside className="standings__summary">
      <div className="position-card">
        <p className="t-overline-tiny">{t.currentPos}</p>
        <p className="position-card__pos t-display-l">{ordinal(us.pos, lang)}</p>
        <p className="t-label-s">{sub}</p>
      </div>
      <dl className="stat-strip glass glass--default">
        <div><dd className="t-heading-s">{us.points}</dd><dt className="t-label-xs">{t.points}</dt></div>
        <div><dd className="t-heading-s">{`${us.won}-${us.drawn}-${us.lost}`}</dd><dt className="t-label-xs">{t.wdl}</dt></div>
        <div><dd className="t-heading-s">{us.gf ?? "–"}</dd><dt className="t-label-xs">{t.goals}</dt></div>
      </dl>
    </aside>
  );
}

export function LeagueTable({ rows }) {
  const t = useT();
  return (
    <DSLeagueTable
      columns={t.th.map((label, i) => ({ label, title: t.thTitle[i] }))}
      rows={rows.map((r) => ({
        type: r.team.isUs ? "FCIC" : "Regular",
        position: r.pos,
        team: { name: r.team.name, crest: r.team.crest },
        points: r.points, played: r.played, won: r.won, drawn: r.drawn, lost: r.lost,
        goalDifference: r.gd > 0 ? `+${r.gd}` : r.gd,
        goals: r.gf != null ? `${r.gf} - ${r.ga}` : "–",
      }))}
    />
  );
}

/** "All matches" / "Full standings" section buttons. */
export function AllMatchesButton({ to, children }) {
  return <Button variant="Secondary" size="Small" caps href={to} label={children} />;
}
