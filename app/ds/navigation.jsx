// 03 · Navigation & footer: Top-nav (80:723, Surface Desktop / Mobile follows the screen width) and Footer (110:3566).
import { DSLink } from "./link.jsx";
import { Escudo } from "./brand.jsx";
import { ActionLink, Divider, LanguageMenu, LanguageSwitcher } from "./controls.jsx";

/**
 * Top-nav. links: [{ key, label, href }]; active: key of the current page;
 * languages: see LanguageSwitcher. Labels are for screen readers.
 */
export function TopNav({ homeHref, links, active, languages, navLabel, langLabel }) {
  return (
    <nav className="topnav" aria-label={navLabel}>
      <DSLink className="brand" href={homeHref}>
        <Escudo />
        <span className="brand__text">
          <span className="brand__name">FC Independent</span>
          <span className="brand__sub">de Catalunya</span>
        </span>
      </DSLink>

      <div className="topnav__right">
        <ul className="topnav__links">
          {links.map((l) => (
            <li key={l.key}>
              <ActionLink size="Small" selected={l.key === active} href={l.href} label={l.label} />
            </li>
          ))}
        </ul>
        <LanguageSwitcher languages={languages} label={langLabel} />
      </div>
      <LanguageMenu languages={languages} label={langLabel} />
    </nav>
  );
}

/**
 * Footer. Surface (Desktop / Mobile) follows the screen width in CSS.
 * sponsors: [{ name, logo, width, height, mobileHeight, url }] (sizes as in Figma);
 * contacts: [{ label, href, trailingIcon }]
 */
export function Footer({ sponsorsLabel, sponsors, newTabText, signature, contacts }) {
  return (
    <footer className="footer">
      <div className="sponsors">
        <p className="sponsors__label">{sponsorsLabel}</p>
        <ul className="sponsors__list">
          {sponsors.map((s) => {
            const img = (
              <img src={s.logo} width={s.width} height={s.height} alt={s.url ? "" : s.name}
                style={{ "--logo-h": `${s.height}px`, "--logo-h-sm": `${s.mobileHeight ?? s.height}px` }} />
            );
            return (
              <li key={s.name}>
                {s.url ? <a href={s.url} target="_blank" rel="noopener sponsored" aria-label={`${s.name} ${newTabText}`}>{img}</a> : img}
              </li>
            );
          })}
        </ul>
      </div>

      <Divider />

      <div className="signature">
        <div className="signature__club">
          <Escudo type="One-color" width={34} height={40} />
          <p className="t-body-m">{signature}</p>
        </div>
        <ul className="signature__links">
          {contacts.map((c) => (
            <li key={c.href}><ActionLink size="Tiny" trailingIcon={c.trailingIcon} href={c.href} label={c.label} /></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
