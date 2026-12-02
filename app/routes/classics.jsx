import { pageMeta } from "../lib/meta.js";
import { fill, plainDate, useLang } from "../i18n/index.js";
import { CLASSICS as C } from "../content/traditions.js";
import { Eyebrow, PageHero, PageShell } from "../components/layout.jsx";

export const meta = ({ location }) => pageMeta({ location, page: "classics" });

function ScoreX() {
  return (
    <svg className="score-x" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
      <path d="M0 7.364L2.674 3.542L0.196 0H2.534L3.934 2.212H4.004L5.418 0H7.616L5.124 3.528L7.756 7.364H5.46L3.864 4.858H3.794L2.198 7.364H0Z" fill="currentColor" />
    </svg>
  );
}

export default function Classics() {
  const lang = useLang();
  return (
    <PageShell>
      <PageHero page="classics" eyebrow={<Eyebrow>{C.eyebrow[lang]}</Eyebrow>} title="Classics">
        <p className="page-hero__intro">{C.intro[lang]}</p>
      </PageHero>

      <main id="main">
        <section className="section" aria-label={C.listLabel[lang]}>
          <ul className="editions">
            {C.editions.map((e) => {
              const known = e.classics != null && e.youngBoys != null;
              const winA = known && e.classics > e.youngBoys;
              const winB = known && e.youngBoys > e.classics;
              return (
                <li key={e.photo} className="edition glass glass--default">
                  <img className="edition__photo" src={`/assets/classics/${e.photo}`} width="366" height="227"
                    alt={fill(C.photoAlt[lang], { y: e.title.slice(-4) })} loading="lazy" />
                  <div className="edition__meta">
                    <p className="t-overline-tiny muted"><time dateTime={e.date}>{plainDate(e.date, lang)}</time></p>
                    <h2 className="t-heading-s">{e.title}</h2>
                    <p className="edition__score">
                      <span className={`edition__team${winA ? " is-win" : ""}`}>Classics</span>
                      <span className="edition__result" aria-label={known ? undefined : C.unknown[lang]}>
                        <b className={winA ? "is-win" : ""}>{known ? e.classics : "–"}</b>
                        <ScoreX />
                        <b className={winB ? "is-win" : ""}>{known ? e.youngBoys : "–"}</b>
                      </span>
                      <span className={`edition__team${winB ? " is-win" : ""}`}>Young Boys</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </PageShell>
  );
}
