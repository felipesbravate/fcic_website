// Page frame: top nav, page hero, footer and the team switch.
import { createContext, useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { LANGS, pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import { CONTACT, SPONSORS } from "../content/club.js";

const NAV = ["home", "matches", "standings", "squad", "history", "classics", "tour"];

export function TopNav({ page, current = page, param }) {
  const lang = useLang();
  const t = useT();
  return (
    <nav className="topnav" aria-label={t.mainNav}>
      <Link className="brand" to={pagePath("home", lang)}>
        <img src="/assets/crest.svg" width="41" height="48" alt="" />
        <span className="brand__text">
          <span className="brand__name">FC Independent</span>
          <span className="brand__sub">de Catalunya</span>
        </span>
      </Link>

      <div className="topnav__right">
        <ul className="topnav__links">
          {NAV.map((key) => (
            <li key={key}>
              <Link to={pagePath(key, lang)} prefetch="intent" aria-current={key === current ? "page" : undefined}>
                {t.nav[key]}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="lang" aria-label={t.langNav}>
          {LANGS.map((l) => (
            <li key={l}>
              <Link to={pagePath(page, l, param)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
                {l.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="sponsors">
        <p className="sponsors__label">{t.sponsors}</p>
        <ul className="sponsors__list">
          {SPONSORS.map((s) => {
            const img = <img src={s.logo} width={s.width} height={s.height} alt={s.url ? "" : s.name} />;
            return (
              <li key={s.name}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener sponsored" aria-label={`${s.name} ${t.newTab}`}>{img}</a>
                ) : img}
              </li>
            );
          })}
        </ul>
      </div>

      <hr className="divider" />

      <div className="signature">
        <div className="signature__club">
          <img src="/assets/crest-mono.svg" width="34" height="40" alt="" />
          <p className="t-body-m">Futbol Club Independent de Catalunya. Amunt Independent!</p>
        </div>
        <ul className="signature__links">
          <li><a href={`mailto:${CONTACT.info}`}>{CONTACT.info}</a></li>
          <li><a href={`mailto:${CONTACT.birra}`}>{CONTACT.birra}</a></li>
          <li><a href={CONTACT.instagram}>Instagram</a></li>
        </ul>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------- team switch
// Two radios placed before the page content; styles.css hides the other
// team's blocks (.only-first / .only-vets). Works before JS loads, and the
// choice is remembered while the visitor moves between pages.
const TeamContext = createContext(["vets", () => {}]);
const STORAGE_KEY = "fcic-team";

export function TeamProvider({ children }) {
  const state = useState("vets");
  const [team, setTeam] = state;
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved === "first" || saved === "vets") setTeam(saved);
    } catch { /* storage blocked: keep the default */ }
  }, [setTeam]);
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, team); } catch { /* ignore */ }
  }, [team]);
  return <TeamContext.Provider value={state}>{children}</TeamContext.Provider>;
}

function TeamRadios() {
  const [team, setTeam] = useContext(TeamContext);
  return ["first", "vets"].map((k) => (
    <input key={k} className="team-radio" type="radio" name="team" id={`team-${k}`} value={k}
      checked={team === k} onChange={() => setTeam(k)} />
  ));
}

export function TeamSwitch() {
  const t = useT();
  return (
    <div className="team-switch" role="radiogroup" aria-label={t.teamPick}>
      <label htmlFor="team-first">{t.team.first}</label>
      <label htmlFor="team-vets">{t.team.vets}</label>
    </div>
  );
}

/** Skip link + optional team radios + page + footer. */
export function PageShell({ teamSwitch = false, children }) {
  const t = useT();
  return (
    <div className="page">
      {teamSwitch && <TeamRadios />}
      <a className="skip-link" href="#main">{t.skip}</a>
      {children}
      <Footer />
    </div>
  );
}

/** Inner-page hero: nav, eyebrow, Display/M title, then `children` (switch, intro...). */
export function PageHero({ page, current = page, eyebrow, title, aside, className = "", children }) {
  const head = (
    <div className="section-head__title">
      {eyebrow}
      <h1 className="t-display-m">{title}</h1>
    </div>
  );
  return (
    <header className={`page-hero ${className}`.trim()}>
      <TopNav page={page} current={current} />
      <div className="page-hero__content">
        {aside ? <div className="page-hero__head">{head}{aside}</div> : head}
        {children}
      </div>
    </header>
  );
}

export function Eyebrow({ children, className = "" }) {
  return <p className={`t-overline-eyebrow dash dash--wide ${className}`.trim()}>{children}</p>;
}

/** Eyebrow + Heading/L title, as used by most sections. */
export function SectionTitle({ eyebrow, id, children }) {
  return (
    <div className="section-head__title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="t-heading-l">{children}</h2>
    </div>
  );
}
