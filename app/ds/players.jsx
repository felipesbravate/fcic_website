// 04 · Players: player-card (42:5140), player-card-name (111:609),
// player-card-country (75:664), player/tiny (82:3186), player/small (42:5504),
// player/medium (42:5392).
import { DSLink } from "./link.jsx";
import { CaptainIcon } from "./controls.jsx";

/** Round flag from /assets/flags (Flags page in Figma). */
export function Flag({ file, size = 16 }) {
  return file ? <img src={`/assets/flags/${file}`} width={size} height={size} alt="" /> : null;
}

/** player-card-country: 12px round flag + Overline/Tiny country name. */
export function PlayerCardCountry({ flag, country }) {
  return <span className="nationality"><Flag file={flag} />{country}</span>;
}

/** player-card-name. Figma props: Name, Number; plus the country line. */
export function PlayerCardName({ number, name, flag, country }) {
  return (
    <span className="player-card__info">
      <span className="player-tiny__num player-card__num">{number}</span>
      <span className="player-card__name"><span className="player-tiny__name">{name}</span></span>
      <PlayerCardCountry flag={flag} country={country} />
    </span>
  );
}

/**
 * player-card (282x224). Figma props: Player (the photo: { src, width, height }),
 * Number, Captain; plus name and country for player-card-name. With href it's a link.
 */
export function PlayerCard({ player, number, captain = false, name, flag, country, captainLabel, href }) {
  const photo = player;
  const body = (
    <>
      <span className="player-card__bignum" aria-hidden="true">{number}</span>
      <img className="player-card__photo" src={photo.src} width={photo.width} height={photo.height} alt="" loading="lazy" />
      {captain && <CaptainIcon className="player-card__captain" label={captainLabel} />}
      <PlayerCardName number={number} name={name} flag={flag} country={country} />
    </>
  );
  return href ? <DSLink className="player-card" href={href}>{body}</DSLink> : <div className="player-card">{body}</div>;
}

/** player/tiny: number 16/16 + name 20/20. */
export function PlayerTiny({ number, name }) {
  return (
    <span className="player-tiny">
      <span className="player-tiny__num">{number}</span>
      <span className="player-tiny__name">{name}</span>
    </span>
  );
}

/** player/small: number 20/20 + name 28/28. */
export function PlayerSmall({ number, name }) {
  return (
    <span className="player-small">
      <span className="player-small__num">{number}</span>
      <span className="player-small__name">{name}</span>
    </span>
  );
}

/** player/medium: number (Archivo Bold 32) + name (Display/M). */
export function PlayerMedium({ number, name }) {
  return (
    <span className="player-medium">
      <span className="player-medium__num">{number}</span>
      <span className="player-medium__name t-display-m">{name}</span>
    </span>
  );
}
