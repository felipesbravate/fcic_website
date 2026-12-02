import { useLoaderData } from "react-router";
import { data } from "../data/index.js";
import { runClientLoader, runLoader } from "../lib/route-data.js";
import { pageMeta } from "../lib/meta.js";
import { useT } from "../i18n/index.js";
import { Eyebrow, PageHero, PageShell, TeamSwitch } from "../components/layout.jsx";
import { DataNotice } from "../components/matches.jsx";
import { PlayerCard } from "../components/players.jsx";

const POSITIONS = ["gk", "def", "mid", "fwd"];
const SECTION_ID = { gk: "pos-goal-keepers", def: "pos-defenders", mid: "pos-midfielders", fwd: "pos-forwards" };

// Only the veterans have a squad so far; the first team shows a "coming soon" note.
const load = () => data.getSquad("vets");
export const loader = (args) => runLoader(load, args);
export const clientLoader = (args) => runClientLoader(load, args);
clientLoader.hydrate = true;

export const meta = ({ location }) => pageMeta({ location, page: "squad" });

export default function Squad() {
  const result = useLoaderData();
  const t = useT();
  const players = result.data?.players ?? [];
  const eyebrows = ["first", "vets"].map((team) => <Eyebrow key={team} className={`only-${team}`}>{t.team[team]}</Eyebrow>);
  return (
    <PageShell teamSwitch>
      <PageHero page="squad" eyebrow={eyebrows} title={t.meta.squad.title}>
        <TeamSwitch />
      </PageHero>

      <main id="main">
        <section className="section only-first">
          <p className="squad-soon">{t.squadSoon}</p>
        </section>
        {!result.data && <section className="section only-vets"><DataNotice result={result} /></section>}
        {POSITIONS.map((pos) => {
          const group = players.filter((p) => p.position === pos);
          if (!group.length) return null;
          return (
            <section key={pos} className="section squad-group only-vets" aria-labelledby={SECTION_ID[pos]}>
              <h2 className="t-heading-m" id={SECTION_ID[pos]}>{t.positions[pos]}</h2>
              <ul className="squad-grid">
                {group.map((p) => <li key={p.slug}><PlayerCard player={p} /></li>)}
              </ul>
            </section>
          );
        })}
      </main>
    </PageShell>
  );
}
