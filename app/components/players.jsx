// Adapters: player data (docs/data-api.md) -> DS player components.
import { useLang, useT } from "../i18n/index.js";
import { NATIONALITIES } from "../content/club.js";
import { pagePath } from "../routes-meta.js";
import { Flag as DSFlag, PlayerCard as DSPlayerCard } from "../ds/index.js";

export { PlayerTiny, CaptainIcon } from "../ds/index.js";

export function Flag({ code, size = 16 }) {
  return <DSFlag file={NATIONALITIES[code]?.flag} size={size} />;
}

export function PlayerCard({ player }) {
  const lang = useLang();
  const t = useT();
  return (
    <DSPlayerCard
      number={player.number}
      name={player.name}
      flag={NATIONALITIES[player.nationality]?.flag}
      country={NATIONALITIES[player.nationality]?.[lang]}
      player={player.photos.card}
      captain={player.captain}
      captainLabel={t.captain}
      href={pagePath("player", lang, player.slug)}
    />
  );
}
