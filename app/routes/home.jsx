import { Link, useLoaderData } from "react-router";
import { data, TEAMS } from "../data/index.js";
import { runClientLoader, runLoader } from "../lib/route-data.js";
import { pageMeta } from "../lib/meta.js";
import { pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import { CONTACT } from "../content/club.js";
import { Eyebrow, PageShell, SectionTitle, TopNav } from "../components/layout.jsx";
import { LaNostraBirra } from "../ds/index.js";
import { AllMatchesButton, DataNotice, MatchCard, ResultCard, StandingCard } from "../components/matches.jsx";

const load = async () => {
  const [matches, standings] = await Promise.all([
    Promise.all(TEAMS.map((t) => data.getMatches(t))),
    Promise.all(TEAMS.map((t) => data.getStandings(t))),
  ]);
  return {
    matches: Object.fromEntries(TEAMS.map((t, i) => [t, matches[i]])),
    standings: Object.fromEntries(TEAMS.map((t, i) => [t, standings[i]])),
  };
};
export const loader = (args) => runLoader(load, args);
export const clientLoader = (args) => runClientLoader(load, args);
clientLoader.hydrate = true;

export const meta = ({ location }) => pageMeta({ location, page: "home", fullTitle: true });

export default function Home() {
  const result = useLoaderData();
  const d = result.data;
  const t = useT();
  const lang = useLang();
  const h = t.home;
  // Next fixture per team: first team, then veterans (as in Figma).
  const next = d ? TEAMS.map((team) => d.matches[team].upcoming[0]).filter(Boolean) : [];

  return (
    <PageShell>
      <header className="hero">
        <div className="hero__dodge" aria-hidden="true"></div>
        <div className="hero__tint" aria-hidden="true"></div>
        <TopNav page="home" />

        <div className="hero__content">
          <div className="hero__intro">
            <h1 className="hero__title t-page-header-xl">
              <span>{h.hero[0]}</span>
              <span>{h.hero[1]}</span>
              <span className="accent">{h.hero[2]}</span>
            </h1>
            <p className="hero__subtitle">{h.subtitle[0]}<br /> {h.subtitle[1]}</p>
          </div>

          {next.length > 0 && (
            <section className="upcoming" aria-labelledby="upcoming-title">
              <div className="upcoming__head">
                <h2 id="upcoming-title" className="t-overline-eyebrow">{h.upcoming}</h2>
              </div>
              {next.map((m) => <MatchCard key={m.id} match={m} label={t.homeTeam[m.team]} shortVenue />)}
            </section>
          )}
        </div>
      </header>

      <main id="main">
        <section className="section" aria-labelledby="results-title">
          <div className="section-head">
            <h2 id="results-title" className="t-heading-l">{t.results}</h2>
            <AllMatchesButton to={pagePath("matches", lang)}>{h.allMatches}</AllMatchesButton>
          </div>
          <DataNotice result={result} />
          {d && (
            <div className="grid-2">
              {TEAMS.map((team) => <ResultCard key={team} team={team} results={d.matches[team].results} />)}
            </div>
          )}
        </section>

        <section className="section" aria-labelledby="standings-title">
          <div className="section-head">
            <SectionTitle eyebrow={t.season} id="standings-title">{t.nav.standings}</SectionTitle>
            <AllMatchesButton to={pagePath("standings", lang)}>{h.fullStandings}</AllMatchesButton>
          </div>
          {d && (
            <div className="grid-2">
              {TEAMS.map((team) => <StandingCard key={team} team={team} rows={d.standings[team].rows} />)}
            </div>
          )}
        </section>

        <section className="section" aria-labelledby="traditions-title">
          <div className="section-head">
            <SectionTitle eyebrow={h.traditionsEyebrow} id="traditions-title">{h.traditions}</SectionTitle>
          </div>

          <div className="tiles">
            <Link className="tile tile--classics" to={pagePath("classics", lang)} prefetch="intent">
              <span className="tile__giant" aria-hidden="true">’12</span>
              <span className="tile__text">
                <span className="t-overline-meta dash">{h.classicsMeta}</span>
                <span className="t-heading-l">Classics</span>
              </span>
            </Link>
            <Link className="tile tile--tour" to={pagePath("tour", lang)} prefetch="intent">
              <span className="tile__places" aria-hidden="true">
                {h.tourPlaces.join(" · ")} · <span className="accent">{h.tourLast}</span>
              </span>
              <span className="tile__text">
                <span className="t-overline-meta dash">{h.tourMeta}</span>
                <span className="t-heading-l">On Tour</span>
              </span>
            </Link>
            {/* No beer page yet: the tile leads to the beer section of History. */}
            <Link className="tile tile--beer" to={pagePath("birra", lang)} prefetch="intent">
              <LaNostraBirra className="tile__logo" />
              <span className="tile__text">
                <span className="t-overline-meta dash dash--red">{h.beerMeta}</span>
                <span className="t-heading-l">La Nostra Birra</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="section section--cta">
          <div className="cta">
            <div className="cta__text">
              <Eyebrow>{h.ctaEyebrow}</Eyebrow>
              <h2 className="t-heading-xl">{h.ctaTitle}</h2>
            </div>
            <a className="btn btn--secondary" href={`mailto:${CONTACT.info}`}>{CONTACT.info}</a>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
