// The one door between the pages and the data. Components never fetch or
// parse league data themselves: route loaders call these functions and get
// the shapes documented in docs/data-api.md, whichever source is behind them.
//
// Switching from the local snapshot to the club API is a config change:
//   VITE_DATA_SOURCE=api  VITE_API_BASE_URL=https://...
import { readConfig } from "./config.js";
import { createMockSource } from "./sources/mock.js";
import { createApiSource } from "./sources/api.js";

export const TEAMS = ["first", "vets"];

function assertTeam(team) {
  if (!TEAMS.includes(team)) throw new Error(`Unknown team "${team}"`);
}

/** Today's date in Barcelona as YYYY-MM-DD. */
export function todayInBarcelona(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(now);
}

/**
 * Splits a team's matches into results (newest first) and upcoming fixtures
 * (soonest first), as seen on `asOf`.
 */
export function splitMatches(matches, asOf) {
  const results = matches
    .filter((m) => m.status === "played" && m.score && m.date <= asOf)
    .sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = matches
    .filter((m) => m.status !== "played" && m.date >= asOf)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  return { results, upcoming };
}

/**
 * @param {Record<string, string|undefined>} env  VITE_* variables
 * @param {{ source?: object, now?: () => Date }} [overrides]  for tests
 */
export function createDataService(env = {}, overrides = {}) {
  const config = readConfig(env);
  const source =
    overrides.source ?? (config.source === "api" ? createApiSource(config) : createMockSource());
  const now = overrides.now ?? (() => new Date());

  return {
    config,

    /** { team, updatedAt, ok, asOf, results: Match[], upcoming: Match[] } */
    async getMatches(team) {
      assertTeam(team);
      const res = await source.matches(team);
      const asOf = res.asOf ?? todayInBarcelona(now());
      return { team, updatedAt: res.updatedAt ?? null, ok: res.ok !== false, asOf, ...splitMatches(res.matches ?? [], asOf) };
    },

    /** { team, updatedAt, ok, rows: StandingRow[] } */
    async getStandings(team) {
      assertTeam(team);
      const res = await source.standings(team);
      const rows = [...(res.rows ?? [])].sort((a, b) => a.pos - b.pos);
      return { team, updatedAt: res.updatedAt ?? null, ok: res.ok !== false, rows };
    },

    /** { team, players: Player[] } in the source's order (Figma groups by position) */
    async getSquad(team) {
      assertTeam(team);
      const res = await source.squad(team);
      return { team, players: res.players ?? [] };
    },

    /** Player, or null when there is no such player */
    async getPlayer(slug) {
      return (await source.player(slug)) ?? null;
    },
  };
}
