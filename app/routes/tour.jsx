import { pageMeta } from "../lib/meta.js";
import { useLang } from "../i18n/index.js";
import { TOUR } from "../content/traditions.js";
import { Eyebrow, PageHero, PageShell, SectionTitle } from "../components/layout.jsx";

export const meta = ({ location }) => pageMeta({ location, page: "tour" });

function Arrow() {
  return (
    <svg className="trip__arrow" width="64" height="20" viewBox="0 0 64 20" fill="none" aria-hidden="true">
      <path d="M2 10H4M56 10H54M54.2222 11.5556L56 10L54.2222 8.44444M48 3L49.7778 4.55556M48 17L49.7778 15.4444M9 10H13M18 10H22M27 10H31M36 10H40M45 10H49"
        stroke="#F4EA12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Tour() {
  const lang = useLang();
  const g = (k) => TOUR[k][lang];
  return (
    <PageShell>
      <PageHero page="tour" className="page-hero--tour" eyebrow={<Eyebrow>{g("eyebrow")}</Eyebrow>} title="On Tour">
        <p className="page-hero__intro">{g("intro")}</p>
        <dl className="tour-stats">
          {TOUR.stats.map((s) => <div key={s.ca}><dd>{s.value}</dd><dt>{s[lang]}</dt></div>)}
        </dl>
      </PageHero>

      <main id="main">
        <section className="section" aria-labelledby="trips-title">
          <SectionTitle eyebrow={g("listEyebrow")} id="trips-title">{g("listTitle")}</SectionTitle>
          <ol className="trips" reversed>
            {TOUR.trips.map((trip) => (
              <li key={`${trip.year}-${trip.region}`} className="trip">
                <div className="trip__route">
                  <p className="trip__cell"><span className="trip__label">{g("from")}</span><span className="trip__value">BCN</span></p>
                  <Arrow />
                  <p className="trip__cell trip__cell--to">
                    <span className="trip__label">{g("to")} · {TOUR.regions[trip.region][lang]}</span>
                    <span className="trip__value">{trip.name[lang]}</span>
                  </p>
                </div>
                <p className="trip__cell trip__year"><span className="trip__label">{g("year")}</span><span className="trip__value">{trip.year}</span></p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </PageShell>
  );
}
