// 06 · Standings: table-header (52:815), table-row (52:826),
// standing-item (23:183), standing-card (25:227).
import { TeamLogo } from "./brand.jsx";

/** table-header + table-row as one accessible table. columns: [{ label, title }]. */
export function LeagueTable({ columns, rows }) {
  return (
    <div className="league-table glass glass--default">
      <table>
        <thead>
          <TableHeader columns={columns} />
        </thead>
        <tbody>
          {rows.map((r) => <TableRow key={r.position} {...r} />)}
        </tbody>
      </table>
    </div>
  );
}

/** table-header. The team column has no abbreviation. */
export function TableHeader({ columns }) {
  return (
    <tr>
      {columns.map((c, i) => (
        <th scope="col" key={i}>{i === 1 ? c.label : <abbr title={c.title}>{c.label}</abbr>}</th>
      ))}
    </tr>
  );
}

/**
 * table-row. Figma props: Type ("Regular" | "FCIC"), Position, Team, Points, Played,
 * Won, Drawn, Lost, Goal difference, Goals. team: name, or { name, crest }; the 24px crest
 * before the name is a site addition (Felipe, 2 Dec 2026) not drawn in Figma yet.
 */
export function TableRow({ type = "Regular", position, team, points, played, won, drawn, lost, goalDifference, goals }) {
  if (typeof team === "string") team = { name: team, crest: null };
  return (
    <tr className={type === "FCIC" ? "is-us" : undefined}>
      <td>{position}</td>
      <th scope="row"><span className="team-cell"><TeamLogo src={team.crest} />{team.name}</span></th>
      <td>{points}</td>
      <td>{played}</td>
      <td>{won}</td>
      <td>{drawn}</td>
      <td>{lost}</td>
      <td>{goalDifference}</td>
      <td><span>{goals}</span></td>
    </tr>
  );
}

/** standing-item. type: "Default" | "FCIC". team: { name, crest } (crest 24px, not in Figma yet). */
export function StandingItem({ type = "Default", pos, team, points }) {
  const us = type === "FCIC";
  return (
    <li className={us ? "is-us" : undefined}>
      <span className={us ? "t-body-s-b" : "t-body-s"}>{pos}</span>
      <span className={us ? "t-body-m-b" : "t-body-m"}><TeamLogo src={team.crest} />{team.name}</span>
      <span className="t-body-m-b">{points}</span>
    </li>
  );
}

/** standing-card (home page). items: StandingItem props. */
export function StandingCard({ title, position, points, items }) {
  return (
    <article className="standing-card glass glass--default">
      <div className="standing-card__summary">
        <p className="t-overline-tiny muted">{title}</p>
        <p className="standing-card__pos t-display-m">{position}</p>
        <p className="t-label-s muted">{points}</p>
      </div>
      <ol className="table-mini">
        {items.map((i) => <StandingItem key={i.pos} {...i} />)}
      </ol>
    </article>
  );
}
