// Squad components: player-card (Figma 42:5140 + player-card-name 111:609),
// player/tiny (IDS 82:3186) and Country / nationality (IDS 75:664).
import { Link } from "react-router";
import { useLang, useT } from "../i18n/index.js";
import { NATIONALITIES } from "../content/club.js";
import { pagePath } from "../routes-meta.js";

export function Flag({ code, size = 16 }) {
  const n = NATIONALITIES[code];
  return n ? <img src={`/assets/flags/${n.flag}`} width={size} height={size} alt="" /> : null;
}

export function Nationality({ code }) {
  const lang = useLang();
  const n = NATIONALITIES[code];
  if (!n) return null;
  return <span className="nationality"><Flag code={code} />{n[lang]}</span>;
}

export function PlayerTiny({ number, name }) {
  return (
    <span className="player-tiny">
      <span className="player-tiny__num">{number}</span>
      <span className="player-tiny__name">{name}</span>
    </span>
  );
}

export function CaptainMark({ className }) {
  const t = useT();
  return <img className={className} src="/assets/captain-card.svg" width="20" height="44" alt={t.captain} />;
}

export function PlayerCard({ player }) {
  const lang = useLang();
  const photo = player.photos.card;
  return (
    <Link className="player-card" to={pagePath("player", lang, player.slug)} prefetch="intent">
      <span className="player-card__bignum" aria-hidden="true">{player.number}</span>
      <img className="player-card__photo" src={photo.src} width={photo.width} height={photo.height} alt="" loading="lazy" />
      {player.captain && <CaptainMark className="player-card__captain" />}
      <span className="player-card__info">
        <span className="player-tiny__num player-card__num">{player.number}</span>
        <span className="player-card__name"><span className="player-tiny__name">{player.name}</span></span>
        <Nationality code={player.nationality} />
      </span>
    </Link>
  );
}
