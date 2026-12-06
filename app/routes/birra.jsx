// La Nostra Birra (Figma "FCIC new site" 189:18452).
import { pageMeta } from "../lib/meta.js";
import { useLang } from "../i18n/index.js";
import B from "../content/birra.js";
import { CONTACT } from "../content/club.js";
import { Eyebrow, PageHero, PageShell } from "../components/layout.jsx";
import { ActionLink, Button, LaNostraBirra } from "../ds/index.js";

export const meta = ({ location }) => pageMeta({ location, page: "birra" });

export default function Birra() {
  const lang = useLang();
  return (
    <PageShell>
      <PageHero page="birra" eyebrow={<Eyebrow>{B.eyebrow[lang]}</Eyebrow>} title={B.title}>
        <p className="page-hero__intro">{B.intro[lang]}</p>
      </PageHero>

      <main id="main" className="birra">
        <section className="birra-story" aria-labelledby="birra-chapters">
          <figure className="birra-label">
            <LaNostraBirra className="birra-label__logo" width={201} height={230} color="var(--color-brand-yellow)" />
            <figcaption className="birra-label__caption">
              <span className="t-overline-eyebrow">{B.labelEyebrow[lang]}</span>
              <span className="t-heading-l">{B.labelTitle[lang][0]}<br />{B.labelTitle[lang][1]}</span>
            </figcaption>
          </figure>

          <div className="birra-chapters">
            <h2 id="birra-chapters" className="t-heading-l">{B.chaptersTitle[lang]}</h2>
            <ol className="birra-chapters__list">
              {B.chapters.map((c, i) => (
                <li key={i} className="birra-chapter">
                  <span className="birra-chapter__num t-heading-l" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div className="birra-chapter__text">
                    <h3 className="t-heading-s">{c.title[lang]}</h3>
                    <p className="t-body-m">{c.text[lang]}</p>
                    {c.link && <ActionLink size="Tiny" trailingIcon href={c.link.href} label={c.link.label} />}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="birra-taste" aria-labelledby="birra-taste">
          <div className="section-head__title">
            <Eyebrow>{B.tasteEyebrow[lang]}</Eyebrow>
            <h2 id="birra-taste" className="t-heading-l">{B.tasteTitle[lang]}</h2>
          </div>
          <ul className="birra-notes">
            {B.notes.map((n, i) => (
              <li key={i} className="birra-note">
                <h3 className="t-heading-s">{n.title[lang]}</h3>
                <p className="t-body-m">{n.text[lang]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="birra-cta">
          <div className="birra-cta__text">
            <Eyebrow>{B.ctaEyebrow[lang]}</Eyebrow>
            <h2 className="t-heading-l">{B.ctaTitle[lang]}</h2>
          </div>
          <Button variant="Secondary" href={`mailto:${CONTACT.birra}`} label={CONTACT.birra} />
        </section>
      </main>
    </PageShell>
  );
}
