import { Link, useLoaderData } from "react-router";
import { data } from "../data/index.js";
import { runClientLoader, runLoader } from "../lib/route-data.js";
import { pageMeta } from "../lib/meta.js";
import { pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import { NATIONALITIES } from "../content/club.js";
import { PageShell, TopNav } from "../components/layout.jsx";
import { CaptainMark, Flag, PlayerTiny } from "../components/players.jsx";
import NotFound from "./not-found.jsx";

const load = async ({ params }) => {
  const [player, squad] = await Promise.all([data.getPlayer(params.slug), data.getSquad("vets")]);
  return { player, mates: squad.players.filter((p) => p.slug !== params.slug) };
};
export const loader = (args) => runLoader(load, args);
export const clientLoader = (args) => runClientLoader(load, args);
clientLoader.hydrate = true;

export const meta = ({ location, params, data: result }) => {
  const p = result?.data?.player;
  return pageMeta({ location, page: "player", param: params.slug, title: p ? `#${p.number} ${p.name}` : params.slug });
};

const STAT_KEYS = ["matches", "goals", "assists", "mvp"];

export default function Player() {
  const result = useLoaderData();
  const t = useT();
  const lang = useLang();
  const p = result.data?.player;
  if (!p) return <NotFound />;

  const position = (p.role && t.role[p.role]) || t.position[p.position];
  const origin = p.origin ?? NATIONALITIES[p.nationality]?.[lang] ?? "—";
  const hero = p.photos.hero;

  return (
    <PageShell>
      <header className="page-hero page-hero--player">
        <TopNav page="player" current="squad" param={p.slug} />

        <div className="player-hero">
          <img className="player-hero__photo" src={hero.src} srcSet={`${hero.src} 1x, ${hero.src2x} 2x`} width="1086" height="1448" alt={p.name} />
          <div className="player-hero__main">
            <div className="player-hero__title">
              <Link className="back-nav" to={pagePath("squad", lang)}>
                <img src="/assets/back-arrow.svg" width="14" height="14" alt="" />{t.backSquad}
              </Link>
              <h1><span className="player-hero__num">{`#${p.number}`}</span> <span className="player-hero__name">{p.name}</span></h1>
            </div>

            {p.stats && (
              <section className="stats-card" aria-labelledby="stats-title">
                <h2 id="stats-title" className="t-overline-eyebrow dash dash--wide">{t.stats}</h2>
                <dl className="stats-card__list">
                  {STAT_KEYS.map((k) => (
                    <div key={k}><dd className="t-heading-m">{p.stats[k] ?? "–"}</dd><dt>{t.statLabels[k]}</dt></div>
                  ))}
                </dl>
              </section>
            )}

            <section className="profile-card glass glass--default" aria-labelledby="profile-title">
              <h2 id="profile-title" className="t-overline-eyebrow dash dash--wide">{t.profile}</h2>
              {p.captain && <CaptainMark className="profile-card__captain" />}
              <dl className="profile-card__list">
                <div><dt>{t.profLabels.position}</dt><dd>{position}</dd></div>
                <div><dt>{t.profLabels.team}</dt><dd>{t.team[p.team]}</dd></div>
                <div><dt>{t.profLabels.from}</dt><dd className="with-flag"><Flag code={p.nationality} />{origin}</dd></div>
                <div><dt>{t.profLabels.since}</dt><dd>{p.since ?? "—"}</dd></div>
                <div><dt>{t.profLabels.nickname}</dt><dd>{p.nickname ?? "—"}</dd></div>
              </dl>
            </section>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="section section--more" aria-labelledby="more-title">
          <h2 id="more-title" className="t-overline-eyebrow dash dash--wide">{t.moreVets}</h2>
          <ul className="chip-row">
            {result.data.mates.map((m) => (
              <li key={m.slug}>
                <Link className="player-chip glass glass--default" to={pagePath("player", lang, m.slug)} prefetch="intent">
                  <PlayerTiny number={m.number} name={m.name} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </PageShell>
  );
}
