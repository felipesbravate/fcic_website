// Site frame built from DS components: Top-nav, Footer, page hero, team switch.
// The DS components are data-free; this file feeds them the site's routes and copy.
import { createContext, useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { LANGS, pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import { CONTACT, SPONSORS } from "../content/club.js";
import { Dropdown, Eyebrow, Footer as DSFooter, LinkProvider, TopNav as DSTopNav } from "../ds/index.js";

export { Eyebrow };

const NAV = ["home", "matches", "standings", "squad", "history", "classics", "tour", "birra"];

/** Router link for the DS (internal paths only; the DS renders <a> for the rest). */
function RouterLink({ href, ...rest }) {
  return <Link to={href} prefetch="intent" {...rest} />;
}

export function DSRouterProvider({ children }) {
  return <LinkProvider component={RouterLink}>{children}</LinkProvider>;
}

export function TopNav({ page, current = page, param }) {
  const lang = useLang();
  const t = useT();
  return (
    <DSTopNav
      homeHref={pagePath("home", lang)}
      links={NAV.map((key) => ({ key, label: t.nav[key], href: pagePath(key, lang) }))}
      active={current}
      languages={LANGS.map((l) => ({ code: l, href: pagePath(page, l, param), current: l === lang }))}
      navLabel={t.mainNav}
      langLabel={t.langNav}
    />
  );
}

export function Footer() {
  const t = useT();
  return (
    <DSFooter
      sponsorsLabel={t.sponsors}
      sponsors={SPONSORS}
      newTabText={t.newTab}
      signature="Futbol Club Independent de Catalunya. Amunt Independent!"
      contacts={[
        { label: CONTACT.info, href: `mailto:${CONTACT.info}` },
        { label: CONTACT.birra, href: `mailto:${CONTACT.birra}` },
        { label: "Instagram", href: CONTACT.instagram, trailingIcon: true },
      ]}
    />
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

// Seasons the data covers. Only 2026-27 so far: add the past ones here when
// the API serves them (the label comes from the i18n season string).
const SEASONS = ["2026-27"];

/** Season dropdown (DS dropdown). size: "Medium" in page heroes, "Small" on player pages. */
export function SeasonDropdown({ size = "Medium" }) {
  const t = useT();
  const [season, setSeason] = useState(SEASONS[0]);
  const options = SEASONS.map((s) => ({ value: s, label: t.season.replace("2026-27", s) }));
  return <Dropdown size={size} options={options} value={season} onChange={setSeason} ariaLabel={t.seasonPick} />;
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
      <h1 className="t-page-header-l">{title}</h1>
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

/** Eyebrow + Heading/L title, as used by most sections. */
export function SectionTitle({ eyebrow, id, children }) {
  return (
    <div className="section-head__title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="t-heading-l">{children}</h2>
    </div>
  );
}
