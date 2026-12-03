import { Link } from "react-router";
import { pageMeta } from "../lib/meta.js";
import { pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import H from "../content/history.js";
import { CONTACT } from "../content/club.js";
import { Eyebrow, PageShell, SectionTitle, TopNav } from "../components/layout.jsx";

export const meta = ({ location }) => pageMeta({ location, page: "history" });

// Content strings may contain <b> only; they come from content/history.js, not from users.
const Html = ({ html }) => <p dangerouslySetInnerHTML={{ __html: html }} />;

export default function History() {
  const t = useT();
  const lang = useLang();
  const [pre, accent] = H.h1[lang];
  return (
    <PageShell>
      <div className="history">
        <img className="history__watermark" src="/assets/crest-watermark.svg" width="1322" height="1539" alt="" aria-hidden="true" />

        <header className="page-hero page-hero--history">
          <TopNav page="history" />
          <div className="history-hero">
            <div className="history-hero__title">
              <Eyebrow className="dash--long">{H.eyebrow[lang]}</Eyebrow>
              <h1 className="t-page-header-xl">{pre}<span className="accent">{accent}</span></h1>
            </div>
            <figure className="quote-card glass glass--default">
              <img src="/assets/rai-founder.webp" width="104" height="104" alt="Rai" />
              <div>
                <blockquote className="quote-card__text">{H.quote[lang]}</blockquote>
                <figcaption className="t-overline-eyebrow dash dash--wide">{H.founder[lang]}</figcaption>
              </div>
            </figure>
          </div>
        </header>

        <main id="main">
          <section className="section split" aria-labelledby="who-title">
            <SectionTitle eyebrow={H.whoEyebrow[lang]} id="who-title">
              {H.whoTitle[lang].flatMap((line, i) => (i ? [<br key={i} />, line] : [line]))}
            </SectionTitle>
            <div className="split__text">{H.whoHtml[lang].map((x, i) => <Html key={i} html={x} />)}</div>
          </section>

          <section className="section" aria-labelledby="tl-title">
            <SectionTitle eyebrow={H.timelineEyebrow[lang]} id="tl-title">{H.timelineTitle[lang]}</SectionTitle>
            <ol className="timeline">
              {H.timeline.map((e) => (
                <li key={e.year} className={e.accent ? "is-accent" : undefined}>
                  <p className="timeline__year">{e.year}</p>
                  <p className="timeline__text">{e[lang]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="section" aria-labelledby="val-title">
            <SectionTitle eyebrow={H.valuesEyebrow[lang]} id="val-title">{H.valuesTitle[lang]}</SectionTitle>
            <ul className="values">
              {H.values.map((v, i) => (
                <li key={i} className="value-card glass glass--default">
                  <span className="value-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-heading-s">{v.name[lang]}</h3>
                  <p className="t-body-m">{v.text[lang]}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="section" aria-label={`${H.honoursEyebrow[lang]} · La Nostra Birra`}>
            <div className="duo">
              <article className="honours-card">
                <Eyebrow>{H.honoursEyebrow[lang]}</Eyebrow>
                <div className="honours-card__inner">
                  <img src="/assets/trophy.svg" width="89" height="94" alt="" />
                  <div className="honours-card__details">
                    <img src="/assets/league-bifl.svg" width="46" height="16" alt="BIFL" />
                    <h3 className="t-heading-m">{H.honoursTitle[lang]}</h3>
                    <p className="t-label-m">{H.honoursSeason}</p>
                  </div>
                </div>
              </article>
              <article className="birra-card" id="birra">
                <div className="birra-card__title">
                  <Eyebrow className="dash--red">La Nostra Birra</Eyebrow>
                  <h3 className="t-heading-xl">{H.birraTitle[lang]}</h3>
                </div>
                <p className="t-body-m">{H.birraText[lang]}</p>
                <a className="btn btn--sm btn--ink" href={`mailto:${CONTACT.birra}`}>{H.birraButton[lang]}</a>
              </article>
            </div>
          </section>

          <section className="section" aria-labelledby="teams-title">
            <SectionTitle eyebrow={H.teamsEyebrow[lang]} id="teams-title">{H.teamsTitle[lang]}</SectionTitle>
            <div className="duo duo--teams">
              {["first", "vets"].map((k) => (
                <article key={k} className="team-card glass glass--default">
                  <div className="team-card__title">
                    <p className="team-card__ov">{H.teams[k].overline[lang]}</p>
                    <h3 className="t-heading-l">{t.team[k]}</h3>
                  </div>
                  <p className="t-body-m">{H.teams[k].text[lang]}</p>
                  <Link className="btn btn--secondary btn--sm btn--caps" to={pagePath("squad", lang)}>{H.squadButton[lang]}</Link>
                </article>
              ))}
            </div>
          </section>

          <section className="section split" aria-labelledby="where-title">
            <SectionTitle eyebrow={H.whereEyebrow[lang]} id="where-title">{H.whereTitle[lang]}</SectionTitle>
            <div className="split__text">{H.whereHtml[lang].map((x, i) => <Html key={i} html={x} />)}</div>
          </section>
        </main>
      </div>
    </PageShell>
  );
}
