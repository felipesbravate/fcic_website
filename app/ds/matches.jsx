// 05 · Matches & results: card-teams (132:997), Match card (15:885),
// result (49:745), result-score (183:1014), result-badge (22:171), results-row (49:761), results-card (28:531).
// Props are plain values; mapping data to them happens in app/components.
import { Dashed, Label } from "./controls.jsx";
import { GenericCrest, TeamLogo } from "./brand.jsx";

const cx = (...c) => c.filter(Boolean).join(" ");

/** The small "x" between scores (vector in Figma). */
export function ScoreX({ className = "score-x", size = 8 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 8 8" aria-hidden="true">
      <path d="M0 7.364L2.674 3.542L0.196 0H2.534L3.934 2.212H4.004L5.418 0H7.616L5.124 3.528L7.756 7.364H5.46L3.864 4.858H3.794L2.198 7.364H0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * card-teams. type: "Home" (FCIC on top) | "Away" (opponent on top).
 * us / them: { name, crest }
 */
export function CardTeams({ type = "Home", us, them }) {
  const ours = (
    <div className="match-card__team" key="us">
      <img src={us.crest} width="30" height="24" alt="" />
      <span className="t-heading-m">{us.name}</span>
    </div>
  );
  const theirs = (
    <div className="match-card__team match-card__team--away" key="them">
      {them.crest ? <img src={them.crest} width="30" height="24" alt="" /> : <GenericCrest />}
      <span className="t-heading-s">{them.name}</span>
    </div>
  );
  return <div className="match-card__teams">{type === "Away" ? [theirs, ours] : [ours, theirs]}</div>;
}

/**
 * Match card. title: "FIRST TEAM" etc.; league: <League/> element;
 * info: [{ label, value, dateTime? }] (Date, Time, Ground).
 */
export function MatchCard({ title, league, type, us, them, info }) {
  return (
    <article className="match-card glass">
      <div className="match-card__head">
        <Dashed style="Overline/Tiny">{title}</Dashed>
        {league}
      </div>
      <CardTeams type={type} us={us} them={them} />
      <dl className="match-info">
        {info.map((i) => (
          <div key={i.label}>
            <dt className="t-overline-tiny">{i.label}</dt>
            <dd className="t-label-m">{i.dateTime ? <time dateTime={i.dateTime}>{i.value}</time> : i.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

const RESULT_TYPE = { Win: "win", Draw: "draw", Loss: "loss" };

/** result (score pill). Figma props: Type (Win | Draw | Loss), Home score, Away score. */
export function Result({ type, homeScore, awayScore, title }) {
  return (
    <span className={`result result--${RESULT_TYPE[type]}`} title={title}>
      <b>{homeScore}</b><ScoreX size={11} /><b>{awayScore}</b>
    </span>
  );
}

const BADGE = { Victory: "win", Draw: "draw", Lost: "loss" };
const BADGE_LETTER = {
  CA: { Victory: "V", Draw: "E", Lost: "D" },
  ES: { Victory: "V", Draw: "E", Lost: "D" },
  EN: { Victory: "W", Draw: "D", Lost: "L" },
};

/** result-badge. result: "Victory" | "Draw" | "Lost"; language: "CA" | "ES" | "EN". */
export function ResultBadge({ result, language = "CA", title }) {
  return <span className={`badge badge--${BADGE[result]} t-label-s`} title={title}>{BADGE_LETTER[language][result]}</span>;
}

/**
 * results-row (matches page). Figma props: Date, Matchday, Ground, FCIC, Adversary,
 * Where ("Home" | "Away": FCIC's side, so Away puts the adversary first).
 * fcic / adversary: { name, crest }; result: Result props;
 * scorers: optional text under the score, e.g. "Goals: Cesar R ×2 · Candy" (Overline/Tiny).
 */
export function ResultsRow({ where = "Home", date, dateTime, matchday, ground, fcic, adversary, result, scorers }) {
  const [home, away] = where === "Away" ? [adversary, fcic] : [fcic, adversary];
  return (
    <li className={cx("results-row", where === "Away" && "results-row--away", scorers && "results-row--scorers")}>
      <div className="results-row__when">
        <p className="t-body-m-b"><time dateTime={dateTime}>{date}</time></p>
        <p className="t-body-s">{matchday}</p>
      </div>
      <div className="results-row__match">
        <span className="results-row__home t-heading-s">{home.name}<TeamLogo src={home.crest} /></span>
        <span className="results-row__score">
          <Result {...result} />
          {scorers && <span className="results-row__scorers t-overline-tiny">{scorers}</span>}
        </span>
        <span className="results-row__away t-heading-s"><TeamLogo src={away.crest} />{away.name}</span>
      </div>
      <p className="results-row__ground t-body-s">{ground}</p>
      {/* Breakpoint=Mobile: one line per team (crest, name that wraps, result-score), goals below */}
      <div className="results-row__teams">
        {[[home, result.homeScore], [away, result.awayScore]].map(([team, score], i) => (
          <p key={i} className={cx("results-row__team", team === fcic && "is-us")}>
            <TeamLogo src={team.crest} />
            <span className="results-row__name">{team.name}</span>
            <ResultScore type={result.type} score={score} />
          </p>
        ))}
      </div>
      {scorers && <p className="results-row__goals t-overline-tiny">{scorers}</p>}
    </li>
  );
}

/** result-score (183:1014): one team's goals in a 28px square. type: "Win" | "Draw" | "Loss". */
export function ResultScore({ type, score }) {
  return <span className={`result-score result-score--${RESULT_TYPE[type]} t-heading-xs`}>{score}</span>;
}

/** Goal scorers line under a result (no Figma design yet). */
export function Scorers({ label, names }) {
  return <p className="scorers t-body-s"><span className="scorers__label">{label}</span> {names}</p>;
}

/**
 * results-card (home page). title: "FIRST TEAM · BIFL"; meta: "Matchday 10 · 22 Nov · Montañesa";
 * type: "Home" | "Away" (FCIC's side; the home team is listed first, as in card-teams);
 * us / them: { name, crest, goals }; list: [{ id, date, team: { name, crest }, away, awayLabel, home, awayGoals, badge }]
 */
export function ResultsCard({ title, meta, type = "Home", us, them, scorers, list, empty }) {
  return (
    <article className="result-card glass glass--default">
      <div className="result-card__top">
        <div className="result-card__head">
          <Dashed style="Overline/Tiny">{title}</Dashed>
          {meta && <p className="result-card__meta t-label-xs">{meta}</p>}
        </div>
        {us ? (
          <dl className="scoreline">
            {(type === "Away" ? [them, us] : [us, them]).map((team) => {
              const isUs = team === us;
              return [
                <dt key={`${team.name}-n`} className={isUs ? "t-heading-m" : "t-heading-s is-them"}><TeamLogo src={team.crest} />{team.name}</dt>,
                <dd key={`${team.name}-g`} className="t-heading-m">{team.goals}</dd>,
              ];
            })}
          </dl>
        ) : <p className="t-body-m muted">{empty}</p>}
        {scorers}
      </div>
      {us && (
        <ul className="result-list">
          {list.map((m) => (
            <li key={m.id}>
              <span className="result-list__date t-label-s">{m.date}</span>
              <span className="result-list__team t-body-m">
                <TeamLogo src={m.team.crest} /><span>{m.team.name}</span>
                {m.awayLabel && <Label>{m.awayLabel}</Label>}
              </span>
              <span className="result-list__score">
                <b className="t-heading-s">{m.home}</b><span className="t-label-m">x</span><b className="t-heading-s">{m.awayGoals}</b>
              </span>
              <ResultBadge {...m.badge} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
