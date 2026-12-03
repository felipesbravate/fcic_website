// 01 · Brand & leagues: Escudo, League, BIFL team, AEC84 team, la-nostra-birra.

/** Escudo (27:197). type: "Default" | "One-color" */
export function Escudo({ type = "Default", width = 41, height = 48, className, alt = "" }) {
  const src = type === "One-color" ? "/assets/crest-mono.svg" : "/assets/crest.svg";
  return <img className={className} src={src} width={width} height={height} alt={alt} />;
}

const LEAGUE_ASSET = { BIFL: "/assets/league-bifl.svg", AEC84: "/assets/league-aec84.png" };

/** League (6:27). league: "BIFL" | "AEC84"; width/height set where it's placed. */
export function League({ league, width, height, className }) {
  return <img className={className} src={LEAGUE_ASSET[league]} width={width} height={height} alt={league} />;
}

/**
 * BIFL team (19:173) and AEC84 team (131:650): a team crest, or the Generic
 * shield when the team has none (the "Generic" variant). `generic={false}` shows nothing instead.
 */
export function TeamLogo({ src, className = "team-crest", generic = true }) {
  if (src) return <img className={className} src={src} width="30" height="24" alt="" />;
  return generic ? <GenericCrest className={`${className} crest-generic`} /> : null;
}

/** "Generic" variant of BIFL team / AEC84 team. */
export function GenericCrest({ className = "crest-generic" }) {
  return (
    <svg className={className} viewBox="0 0 24 28" aria-hidden="true">
      <path d="M12 1.5 2.5 5v8.5c0 6 4.2 10.6 9.5 13 5.3-2.4 9.5-7 9.5-13V5L12 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * la-nostra-birra (36:3610). The artwork is brand/blue; pass `color` (e.g. the
 * yellow used on the beer page) to recolour it, as an instance override does in Figma.
 */
export function LaNostraBirra({ width = 142, height = 160, className, color }) {
  if (color) {
    const mask = 'url("/assets/la-nostra-birra.svg") center / contain no-repeat';
    return (
      <span className={className} aria-hidden="true"
        style={{ display: "block", width, height, background: color, WebkitMask: mask, mask }} />
    );
  }
  return <img className={className} src="/assets/la-nostra-birra.svg" width={width} height={height} alt="" />;
}
