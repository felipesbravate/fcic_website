import { describe, expect, it } from "vitest";
import { createDataService, splitMatches, todayInBarcelona } from "./service.js";
import { createApiSource } from "./sources/api.js";
import { readConfig } from "./config.js";
import { outcome, ourStanding, tableWindow, byMonth } from "./selectors.js";

const mock = createDataService({});

describe("config", () => {
  it("defaults to mock data", () => {
    expect(readConfig({}).source).toBe("mock");
  });
  it("needs a base URL for the API", () => {
    expect(() => readConfig({ VITE_DATA_SOURCE: "api" })).toThrow(/VITE_API_BASE_URL/);
  });
  it("rejects unknown sources", () => {
    expect(() => readConfig({ VITE_DATA_SOURCE: "csv" })).toThrow();
  });
});

describe("mock source (snapshot of 2 Dec 2026)", () => {
  it("splits first-team matches around the snapshot date", async () => {
    const m = await mock.getMatches("first");
    expect(m.results[0]).toMatchObject({ date: "2026-11-28", home: { name: "FC Independent", isUs: true }, away: { name: "Calcio Andino" }, score: { home: 3, away: 1 } });
    expect(m.upcoming[0]).toMatchObject({ date: "2026-12-19", home: { name: "Pobail Nua" }, away: { isUs: true } });
    // A result dated after the snapshot must not show up as played yet.
    expect(m.results.some((r) => r.date > m.asOf)).toBe(false);
  });

  it("puts away scores home-first (BIFL reports them FCIC-first)", async () => {
    const m = await mock.getMatches("first");
    const sporting = m.results.find((r) => r.date === "2026-11-07");
    expect(sporting.score).toEqual({ home: 3, away: 2 });
    expect(outcome(sporting)).toBe("loss");
  });

  it("cleans up veterans names, venues and scorers", async () => {
    const m = await mock.getMatches("vets");
    const last = m.results[0];
    expect(last.home.name).toBe("V. Hospitalense B");
    expect(last.away).toMatchObject({ name: "FC Independent", isUs: true });
    expect(last.score).toEqual({ home: 2, away: 3 });
    expect(outcome(last)).toBe("win");
    expect(last.venue).toEqual({ name: "Municipal Hospitalense", short: "Hospitalense" });
    expect(last.scorers).toEqual([{ name: "Cesar R", goals: 2 }, { name: "Candy", goals: 1 }]);
  });

  it("returns tables with FCIC marked", async () => {
    const s = await mock.getStandings("vets");
    expect(ourStanding(s.rows)).toMatchObject({ pos: 3, points: 21, teams: 18, gapToLeader: 3, maxPoints: 30 });
    expect(tableWindow(s.rows).map((r) => r.pos)).toEqual([1, 2, 3, 4, 5]);
    const f = await mock.getStandings("first");
    expect(tableWindow(f.rows).map((r) => r.pos)).toEqual([6, 7, 8, 9, 10]);
  });

  it("finds players by slug", async () => {
    expect((await mock.getPlayer("roger")).number).toBe(10);
    expect(await mock.getPlayer("nobody")).toBeNull();
    expect((await mock.getSquad("vets")).players).toHaveLength(30);
  });
});

describe("api source", () => {
  const config = readConfig({ VITE_DATA_SOURCE: "api", VITE_API_BASE_URL: "https://api.test/v1/" });
  const fakeFetch = (routes) => async (url) => {
    const body = routes[url];
    return { ok: body !== undefined, status: body === undefined ? 404 : 200, json: async () => body };
  };

  it("calls the documented endpoints and returns the same shapes", async () => {
    const match = { id: "x", team: "vets", date: "2027-01-10", time: "08:00", status: "scheduled", score: null, home: { name: "FC Independent", isUs: true }, away: { name: "Rival", isUs: false } };
    const source = createApiSource(config, fakeFetch({
      "https://api.test/v1/teams/vets/matches": { updatedAt: "2027-01-01T06:00:00Z", ok: true, matches: [match] },
    }));
    const svc = createDataService({ VITE_DATA_SOURCE: "api", VITE_API_BASE_URL: "https://api.test/v1" }, { source, now: () => new Date("2027-01-05T12:00:00Z") });
    const m = await svc.getMatches("vets");
    expect(m.asOf).toBe("2027-01-05");
    expect(m.upcoming).toHaveLength(1);
    expect(m.results).toHaveLength(0);
  });

  it("treats a 404 player as missing and other errors as failures", async () => {
    const source = createApiSource(config, fakeFetch({}));
    expect(await source.player("ghost")).toBeNull();
    await expect(source.standings("vets")).rejects.toThrow(/404/);
  });
});

describe("helpers", () => {
  it("uses Barcelona's date", () => {
    expect(todayInBarcelona(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
  });
  it("splits and groups matches", () => {
    const mk = (date, status) => ({ date, time: "10:00", status, score: status === "played" ? { home: 1, away: 0 } : null });
    const { results, upcoming } = splitMatches([mk("2026-10-01", "played"), mk("2026-11-02", "played"), mk("2026-12-01", "scheduled")], "2026-11-15");
    expect(results.map((r) => r.date)).toEqual(["2026-11-02", "2026-10-01"]);
    expect(upcoming).toHaveLength(1);
    expect(byMonth(results).map((g) => g.month)).toEqual(["2026-11", "2026-10"]);
  });
});
