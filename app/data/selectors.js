// Small pure helpers that derive what the pages show from the data shapes.

/** "win" | "draw" | "loss" from FCIC's point of view, or null if not played. */
export function outcome(match) {
  if (!match.score) return null;
  const us = match.home.isUs ? match.score.home : match.score.away;
  const them = match.home.isUs ? match.score.away : match.score.home;
  return us > them ? "win" : us < them ? "loss" : "draw";
}

export function opponent(match) {
  return match.home.isUs ? match.away : match.home;
}

export function isAway(match) {
  return !match.home.isUs;
}

/** Up to `size` table rows centred on FCIC (as on the home page). */
export function tableWindow(rows, size = 5) {
  const i = rows.findIndex((r) => r.team.isUs);
  if (i < 0) return rows.slice(0, size);
  const start = Math.max(0, Math.min(i - Math.floor(size / 2), rows.length - size));
  return rows.slice(start, start + size);
}

/** FCIC's row plus the numbers the summary cards need. */
export function ourStanding(rows) {
  const us = rows.find((r) => r.team.isUs);
  if (!us) return null;
  const leaderPoints = rows.length ? rows[0].points : us.points;
  return { ...us, teams: rows.length, gapToLeader: leaderPoints - us.points, maxPoints: us.played * 3 };
}

/** Groups results by month, newest month first: [{ month: "2026-11", matches }] */
export function byMonth(matches) {
  const groups = [];
  for (const m of matches) {
    const month = m.date.slice(0, 7);
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.matches.push(m);
    else groups.push({ month, matches: [m] });
  }
  return groups;
}
