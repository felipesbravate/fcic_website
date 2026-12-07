// 02 · Controls & primitives: Button, Action link, Language switcher, label,
// Divider, dash-ornament, back-nav, icon (captain), and Text for text styles.
import { useEffect, useRef } from "react";
import { DSLink } from "./link.jsx";
import { textStyleClass } from "./text-style.js";

const cx = (...c) => c.filter(Boolean).join(" ");

/** Any Figma text style on any element: <Text style="Heading/M" as="h2">. */
export function Text({ style, as: Tag = "p", className, children, ...rest }) {
  return <Tag className={cx(textStyleClass(style), className)} {...rest}>{children}</Tag>;
}

const BTN_SIZE = { Medium: null, Small: "btn--sm", Tiny: "btn--xs" };
const BTN_VARIANT = { Primary: "btn--primary", Secondary: "btn--secondary", Tertiary: "btn--tertiary" };

/**
 * Button (16:163).
 * variant: "Primary" | "Secondary" | "Tertiary"; size: "Medium" | "Small" | "Tiny".
 * State (Hover, Pressed, Focus) comes from CSS; Disabled = `disabled`.
 * label: Figma "Label" (children work too). `caps` uppercases it (the site's section
 * buttons). With `href` it renders a link.
 */
export function Button({ label, variant = "Primary", size = "Medium", href, caps = false, disabled = false, className, children = label, ...rest }) {
  const cls = cx("btn", BTN_VARIANT[variant], BTN_SIZE[size], caps && "btn--caps", className);
  if (href && !disabled) return <DSLink className={cls} href={href} {...rest}>{children}</DSLink>;
  return <button type="button" className={cls} disabled={disabled} {...rest}>{children}</button>;
}

export function ArrowRight({ size = 16 }) {
  return (
    <svg className="icon-arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13M9 12L13 8L9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LINK_SIZE = { Medium: "action-link--md", Small: "action-link--sm", Tiny: "action-link--xs" };
const ICON_SIZE = { Medium: 16, Small: 14, Tiny: 12 };

/**
 * Action link (101:3426).
 * variant: "Primary" | "Secondary" | "Tertiary"; size: "Medium" | "Small" | "Tiny";
 * selected: true / false for nav-style links (State=Selected / Unselected), undefined otherwise;
 * label: Figma "Label" (children work too); trailingIcon: Figma "Trailing icon" (the arrow).
 */
export function ActionLink({ label, variant = "Primary", size = "Medium", selected, trailingIcon = false, href, className, children = label, ...rest }) {
  const cls = cx("action-link", `action-link--${variant.toLowerCase()}`, LINK_SIZE[size],
    selected === true && "is-selected", selected === false && "is-unselected", className);
  return (
    <DSLink className={cls} href={href} aria-current={selected ? "page" : undefined} {...rest}>
      {children}{trailingIcon && <ArrowRight size={ICON_SIZE[size]} />}
    </DSLink>
  );
}

/**
 * menu-item (227:3133): a Top-nav link in Body/Medium/Bold.
 * State: Default / Hover / Press come from CSS; Active = `active` (the current page).
 */
export function MenuItem({ label, href, active = false, className, children = label, ...rest }) {
  return (
    <DSLink className={cx("menu-item t-body-m-b", active && "is-active", className)} href={href}
      aria-current={active ? "page" : undefined} {...rest}>
      {children}
    </DSLink>
  );
}

/**
 * Language switcher (193:2980), Surface=Desktop: Tiny buttons, the current language as Primary.
 * languages: [{ code, href, current }]
 */
export function LanguageSwitcher({ languages, label, className = "lang" }) {
  return (
    <ul className={className} aria-label={label}>
      {languages.map((l) => (
        <li key={l.code}>
          <DSLink href={l.href} hrefLang={l.code} lang={l.code} aria-current={l.current ? "true" : undefined}>{l.code.toUpperCase()}</DSLink>
        </li>
      ))}
    </ul>
  );
}

/** icon (193:3045): Chevron, 16px or 12px. */
export function Chevron({ size = 16, className = "chevron" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M14.5654 5.68186L8 11.2827L1.43457 5.68186L2.56543 4.71729L8 9.35274L13.4346 4.71729L14.5654 5.68186Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Language switcher (193:2980), Surface=Mobile: the current language (Button Primary
 * Tiny) and a chevron; State=Open shows a dropdown-menu with every language
 * (dropdown-item Small, the current one Selected). Built on <details>, so it works
 * before JS loads; JS only closes it on an outside click or Escape.
 * languages: [{ code, href, current }]
 */
export function LanguageMenu({ languages, label, className = "lang-menu" }) {
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => {
      const el = ref.current;
      if (el?.open && (e.type === "keydown" ? e.key === "Escape" : !el.contains(e.target))) el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);
  const current = languages.find((l) => l.current) ?? languages[0];
  return (
    <details ref={ref} className={className}>
      <summary aria-label={`${label}: ${current.code.toUpperCase()}`}>
        <span className="lang-menu__current">{current.code.toUpperCase()}</span>
        <Chevron />
      </summary>
      <ul className="dropdown-menu lang-menu__list" aria-label={label}>
        {languages.map((l) => (
          <li key={l.code}>
            <DSLink className="dropdown-item dropdown-item--sm" href={l.href} hrefLang={l.code} lang={l.code}
              aria-current={l.current ? "true" : undefined}>{l.code.toUpperCase()}</DSLink>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** label (37:4233), e.g. "Away". */
export function Label({ children }) {
  return <span className="tag">{children}</span>;
}

/** Divider (22:178) */
export function Divider() {
  return <hr className="divider" />;
}

/**
 * dash-ornament (14:355) before a text: renders the text with the dash in front.
 * tone: "yellow" (default) | "red"; wide adds the 12px gap used by eyebrows.
 */
export function Dashed({ as: Tag = "p", style, tone = "yellow", wide = false, long = false, className, children, ...rest }) {
  return (
    <Tag className={cx(style && textStyleClass(style), "dash", wide && "dash--wide", long && "dash--long", tone === "red" && "dash--red", className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Overline/Eyebrow with the dash, the most common pairing. */
export function Eyebrow({ as = "p", className, children, ...rest }) {
  return <Dashed as={as} style="Overline/Eyebrow" wide className={className} {...rest}>{children}</Dashed>;
}

/** back-nav (123:639) */
export function BackNav({ href, children }) {
  return (
    <DSLink className="back-nav" href={href}>
      <img src="/assets/back-arrow.svg" width="14" height="14" alt="" />{children}
    </DSLink>
  );
}

/** icon (114:4759), the captain's armband. size: "Small" (20x44) | "Large" (36x80). */
export function CaptainIcon({ size = "Small", className, label }) {
  const [w, h] = size === "Large" ? [36, 80] : [20, 44];
  return <img className={className} src="/assets/captain-card.svg" width={w} height={h} alt={label} />;
}
