import { useLoaderData } from "react-router";
import { data, TEAMS } from "../data/index.js";
import { byMonth } from "../data/selectors.js";
import { runClientLoader, runLoader } from "../lib/route-data.js";
import { pageMeta } from "../lib/meta.js";
import { useT } from "../i18n/index.js";
import { Eyebrow, PageHero, PageShell, SeasonDropdown, SectionTitle, TeamSwitch } from "../components/layout.jsx";
import { DataNotice, LeagueLogo, MatchCard, ResultsByMonth } from "../components/matches.jsx";

const load = async () => {
  const all = await Promise.all(TEAMS.map((t) => data.getMatches(t)));
  return Object.fromEntries(TEAMS.map((t, i) => [t, all[i]]));
};
export const loader = (args) => runLoader(load, args);
export const clientLoader = (args) => runClientLoader(load, args);
clientLoader.hydrate = true;

export const meta = ({ location }) => pageMeta({ location, page: "matches" });

export default function Matches() {
  const result = useLoaderData();
  const t = useT();
  return (
    <PageShell teamSwitch>
      <PageHero page="matches" eyebrow={<Eyebrow>{t.season}</Eyebrow>} title={t.meta.matches.title}>
        <div className="page-hero__actions"><TeamSwitch /><SeasonDropdown /></div>
      </PageHero>

      <main id="main">
        {TEAMS.map((team) => {
          const m = result.data?.[team];
          return (
            <div className={`only-${team}`} key={team}>
              <section className="section" aria-labelledby={`upcoming-${team}`}>
                <div className="section-head">
                  <h2 id={`upcoming-${team}`} className="t-heading-m">{t.upcoming}</h2>
                </div>
                <DataNotice result={m ? { data: m } : result} team={team} />
                {m && (m.upcoming.length ? (
                  <div className="grid-3">
                    {m.upcoming.slice(0, 3).map((x) => <MatchCard key={x.id} match={x} label={t.team[team]} />)}
                  </div>
                ) : <p className="empty-note">{t.noUpcoming}</p>)}
              </section>

              <section className="section section--results" aria-labelledby={`results-${team}`}>
                <div className="section-head">
                  <SectionTitle eyebrow={t.played} id={`results-${team}`}>{t.results}</SectionTitle>
                  <LeagueLogo team={team} size="big" />
                </div>
                {m && (m.results.length ? <ResultsByMonth groups={byMonth(m.results)} /> : <p className="empty-note">{t.noResults}</p>)}
              </section>
            </div>
          );
        })}
      </main>
    </PageShell>
  );
}
