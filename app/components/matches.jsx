// Match, result and table components (Figma DS: Match card, results-card,
// result, standing-card, league table). They only render; all numbers come
// from the data service via the route loaders.
import { Link } from "react-router";
import { fill, monthLabel, ordinal, shortDate, useLang, useT } from "../i18n/index.js";
import { LEAGUES } from "../content/club.js";
import { isAway, opponent, outcome, ourStanding, tableWindow } from "../data/selectors.js";
import { pagePath } from "../routes-meta.js";

export function GenericCrest() {
  return (
    <svg className="crest-generic" viewBox="0 0 24 28" aria-hidden="true">
      <path d="M12 1.5 2.5 5v8.5c0 6 4.2 10.6 9.5 13 5.3-2.4 9.5-7 9.5-13V5L12 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** 20px crest next to a team name (first team only; none for the veterans). */
export function TeamCrest({ team }) {
  return team.crest ? <img className="team-crest" src={team.crest} width="20" height="20" alt="" /> : null;
}

/** League logo. size: "small" (cards), "hero" (page hero), "big" (results header). */
export function LeagueLogo({ team, size = "small" }) {
  const l = LEAGUES[team];
  const [w, h] = l[size];
  const cls = size === "small" ? "league" : size === "big" ? "league-big" : undefined;
  return <img className={cls} src={l.logo} width={w} height={h} alt={l.code} />;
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

// ---------------------------------------------------------------- match card
export function MatchCard({ match, label, shortVenue = false }) {
  const t = useT();
  const lang = useLang();
  const them = opponent(match);
  const us = (
    <div className="match-card__team" key="us">
      <img src="/assets/crest.svg" width="24" height="28" alt="" />
      <span className="t-heading-m">FC Independent</span>
    </div>
  );
  const other = (
    <div className="match-card__team match-card__team--away" key="them">
      {them.crest ? <img src={them.crest} width="28" height="28" alt="" /> : <GenericCrest />}
      <span className="t-heading-s">{them.name}</span>
    </div>
  );
  // Home team on top for the first team; the veterans keep FCIC on top (as in Figma).
  const pair = match.team === "first" && isAway(match) ? [other, us] : [us, other];
  const head = match.competition === "cup" ? `${label} · ${t.cup}` : label;
  const venue = match.venue ? (shortVenue ? match.venue.short : match.venue.name) : "–";
  return (
    <article className="match-card glass">
      <div className="match-card__head">
        <p className="t-overline-tiny dash">{head}</p>
        <LeagueLogo team={match.team} />
      </div>
      <div className="match-card__teams">{pair}</div>
      <dl className="match-info">
        <div><dt className="t-overline-tiny">{t.date}</dt><dd className="t-label-m"><time dateTime={match.date}>{shortDate(match.date, lang)}</time></dd></div>
        <div><dt className="t-overline-tiny">{t.time}</dt><dd className="t-label-m">{match.time ? <time dateTime={match.time}>{match.time}</time> : "–"}</dd></div>
        <div><dt className="t-overline-tiny">{t.ground}</dt><dd className="t-label-m">{venue}</dd></div>
      </dl>
    </article>
  );
}

function Scorers({ match }) {
  const t = useT();
  if (!match.scorers?.length) return null;
  const names = match.scorers.map((s) => s.name + (s.goals > 1 ? ` ×${s.goals}` : "")).join(" · ");
  return <p className="scorers t-body-s"><span className="scorers__label">{t.scorers}</span> {names}</p>;
}

// ---------------------------------------------------------------- home: results-card
export function ResultCard({ team, results }) {
  const t = useT();
  const lang = useLang();
  const [latest, ...rest] = results;
  const league = LEAGUES[team].code;
  if (!latest) {
    return (
      <article className="result-card glass glass--default">
        <div className="result-card__top">
          <div className="result-card__head"><p className="t-overline-tiny dash">{t.homeTeam[team]} · {league}</p></div>
          <p className="t-body-m muted">{t.noResults}</p>
        </div>
      </article>
    );
  }
  const them = opponent(latest);
  const usGoals = latest.home.isUs ? latest.score.home : latest.score.away;
  const themGoals = latest.home.isUs ? latest.score.away : latest.score.home;
  const meta = [
    latest.round ? fill(t.matchday, { n: latest.round }) : null,
    shortDate(latest.date, lang, { weekday: false }),
    latest.venue?.short,
  ].filter(Boolean).join(" · ");
  const usCrest = team === "first" ? <img className="team-crest" src="/assets/crest.svg" width="20" height="20" alt="" /> : null;
  return (
    <article className="result-card glass glass--default">
      <div className="result-card__top">
        <div className="result-card__head">
          <p className="t-overline-tiny dash">{t.homeTeam[team]} · {league}</p>
          <p className="result-card__meta t-label-xs">{meta}</p>
        </div>
        <dl className="scoreline">
          <dt className="t-heading-m">{usCrest}FC Independent</dt><dd className="t-heading-m">{usGoals}</dd>
          <dt className="t-heading-s"><TeamCrest team={them} />{them.name}</dt><dd className="t-heading-m">{themGoals}</dd>
        </dl>
        <Scorers match={latest} />
      </div>
      <ul className="result-list">
        {rest.slice(0, 3).map((m) => {
          const o = outcome(m);
          const opp = opponent(m);
          return (
            <li key={m.id}>
              <span className="result-list__date t-label-s">{shortDate(m.date, lang, { weekday: false })}</span>
              <span className="result-list__team t-body-m">
                <TeamCrest team={opp} /><span>{opp.name}</span>
                {isAway(m) && <span className="tag">{t.away}</span>}
              </span>
              <span className="result-list__score">
                <b className="t-heading-s">{m.score.home}</b><span className="t-label-m">x</span><b className="t-heading-s">{m.score.away}</b>
              </span>
              <span className={`badge badge--${o} t-label-s`} title={t.outcome[o]}>{t.outcomeShort[o]}</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

// ---------------------------------------------------------------- home: standing-card
export function StandingCard({ team, rows }) {
  const t = useT();
  const lang = useLang();
  const us = ourStanding(rows);
  if (!us) return null;
  return (
    <article className="standing-card glass glass--default">
      <div className="standing-card__summary">
        <p className="t-overline-tiny muted">{t.homeTeam[team]} · {LEAGUES[team].code}</p>
        <p className="standing-card__pos t-display-m">{ordinal(us.pos, lang)}</p>
        <p className="t-body-s-b muted">{fill(t.home.pointsOf, { p: us.points, max: us.maxPoints })}</p>
      </div>
      <ol className="table-mini">
        {tableWindow(rows).map((r) => (
          <li key={r.pos} className={r.team.isUs ? "is-us" : undefined}>
            <span className={r.team.isUs ? "t-body-s-b" : "t-body-s"}>{r.pos}</span>
            <span className={r.team.isUs ? "t-body-m-b" : "t-body-m"}><TeamCrest team={r.team} />{r.team.name}</span>
            <span className="t-body-m-b">{r.points}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

// ---------------------------------------------------------------- matches page: results by month
export function ResultsRow({ match }) {
  const t = useT();
  const lang = useLang();
  const o = outcome(match);
  const away = isAway(match);
  const sub = match.round ? fill(t.matchday, { n: match.round }) : match.competition === "cup" ? t.cup : match.stage ?? "";
  const hasScorers = match.scorers?.length > 0;
  const cls = ["results-row", away && "results-row--away", hasScorers && "results-row--scorers"].filter(Boolean).join(" ");
  return (
    <li className={cls}>
      <div className="results-row__when">
        <p className="t-body-m-b"><time dateTime={match.date}>{shortDate(match.date, lang)}</time></p>
        <p className="t-body-s">{sub}</p>
      </div>
      <div className="results-row__match">
        <span className="results-row__home t-heading-s">{match.home.name}<TeamCrest team={match.home} /></span>
        <span className={`result result--${o}`} title={t.outcome[o]}>
          <b>{match.score.home}</b><span>x</span><b>{match.score.away}</b>
        </span>
        <span className="results-row__away t-heading-s"><TeamCrest team={match.away} />{match.away.name}</span>
      </div>
      <p className="results-row__ground t-body-s">{match.venue?.name ?? ""}</p>
      <Scorers match={match} />
    </li>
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
    <div className="league-table glass glass--default">
      <table>
        <thead>
          <tr>
            {t.th.map((h, i) => (
              <th scope="col" key={i}>{i === 1 ? h : <abbr title={t.thTitle[i]}>{h}</abbr>}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.pos} className={r.team.isUs ? "is-us" : undefined}>
              <td>{r.pos}</td>
              <th scope="row"><span className="team-cell"><TeamCrest team={r.team} />{r.team.name}</span></th>
              <td>{r.points}</td>
              <td>{r.played}</td>
              <td>{r.won}</td>
              <td>{r.drawn}</td>
              <td>{r.lost}</td>
              <td>{r.gd > 0 ? `+${r.gd}` : r.gd}</td>
              <td><span>{r.gf != null ? `${r.gf} - ${r.ga}` : "–"}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AllMatchesButton({ to, children }) {
  return <Link className="btn btn--secondary btn--sm btn--caps" to={to} prefetch="intent">{children}</Link>;
}

export { pagePath };
