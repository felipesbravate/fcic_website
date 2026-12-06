import { useLoaderData } from "react-router";
import { data, TEAMS } from "../data/index.js";
import { runClientLoader, runLoader } from "../lib/route-data.js";
import { pageMeta } from "../lib/meta.js";
import { useT } from "../i18n/index.js";
import { Eyebrow, PageHero, PageShell, SeasonDropdown, TeamSwitch } from "../components/layout.jsx";
import { DataNotice, LeagueLogo, LeagueTable, StandingsSummary } from "../components/matches.jsx";

const load = async () => {
  const all = await Promise.all(TEAMS.map((t) => data.getStandings(t)));
  return Object.fromEntries(TEAMS.map((t, i) => [t, all[i]]));
};
export const loader = (args) => runLoader(load, args);
export const clientLoader = (args) => runClientLoader(load, args);
clientLoader.hydrate = true;

export const meta = ({ location }) => pageMeta({ location, page: "standings" });

export default function Standings() {
  const result = useLoaderData();
  const t = useT();
  const eyebrows = TEAMS.map((team) => <Eyebrow key={team} className={`only-${team}`}>{t.leagueName[team]}</Eyebrow>);
  const logos = TEAMS.map((team) => (
    <span key={team} className={`page-hero__league only-${team}`}><LeagueLogo team={team} size="hero" /></span>
  ));
  return (
    <PageShell teamSwitch>
      <PageHero page="standings" eyebrow={eyebrows} title={t.meta.standings.title} aside={logos}>
        <div className="page-hero__actions"><TeamSwitch /><SeasonDropdown /></div>
      </PageHero>

      <main id="main">
        {TEAMS.map((team) => {
          const s = result.data?.[team];
          return (
            <section key={team} className={`section standings only-${team}`} aria-label={t.team[team]}>
              <DataNotice result={s ? { data: s } : result} team={team} />
              {s && (
                <div className="standings__layout">
                  <StandingsSummary rows={s.rows} />
                  <LeagueTable rows={s.rows} />
                </div>
              )}
            </section>
          );
        })}
      </main>
    </PageShell>
  );
}
