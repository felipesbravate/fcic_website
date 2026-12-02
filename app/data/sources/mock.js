// Local data: the league snapshot taken on 2 Dec 2026 plus the Figma squad.
// Works offline and is the default until the club API is live.
import snapshot from "../mock/league-snapshot.json" with { type: "json" };
import { normalizeMatch, normalizeStandingRow } from "../mock/normalize.js";
import { MOCK_SQUAD } from "../mock/squad.js";

const RAW_KEY = { first: "primerEquip", vets: "veterans" };

// The snapshot is frozen in time, so "today" is frozen too; otherwise the
// upcoming matches would empty out as the real calendar moves on.
export const MOCK_AS_OF = "2026-12-02";

export function createMockSource() {
  return {
    async matches(team) {
      const t = snapshot.teams[RAW_KEY[team]];
      const raw = [...t.lastResults, ...t.nextMatches];
      return { updatedAt: t.fetchedAt, ok: t.ok, asOf: MOCK_AS_OF, matches: raw.map((m) => normalizeMatch(m, team)) };
    },
    async standings(team) {
      const t = snapshot.teams[RAW_KEY[team]];
      return { updatedAt: t.fetchedAt, ok: t.ok, rows: t.table.map((r) => normalizeStandingRow(r, team)) };
    },
    async squad(team) {
      return { players: MOCK_SQUAD.filter((p) => p.team === team) };
    },
    async player(slug) {
      return MOCK_SQUAD.find((p) => p.slug === slug) ?? null;
    },
  };
}
