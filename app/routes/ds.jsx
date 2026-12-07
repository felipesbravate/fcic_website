// /ds: every DS component and variant on one page, to review against Figma.
// Not linked from the site and kept out of search engines.
import tokens from "../ds/tokens/figma-tokens.json";
import {
  ActionLink, BackNav, Button, CaptainIcon, CardTeams, Divider, Escudo, Eyebrow, Footer, GenericCrest,
  LaNostraBirra, Label, LanguageSwitcher, League, LeagueTable, MatchCard, PlayerCard, PlayerCardCountry,
  PlayerCardName, PlayerMedium, PlayerSmall, PlayerTiny, Result, ResultBadge, ResultsCard, ResultsRow,
  Scorers, StandingCard, Dropdown, StandingItem, Text, TopNav, textStyleClass,
} from "../ds/index.js";

export const meta = () => [{ title: "Design system · FCIC" }, { name: "robots", content: "noindex" }];

const slug = (s) => s.toLowerCase().replace(/[/\s]+/g, "-");
const BIFL = ["afc-gracia", "atleti", "belushis", "black-horse", "black-sheep", "branca-fc", "buena-futbol-sc-celebreak", "calcio-andino", "csd-torres-del-paine", "deportivo-venezuela-fc", "dynamo-fc", "fc-lusitanos-bcn", "interbcn", "lokomotiv-karamba", "onside-fc", "pobail-nua", "real-sitges-fc", "sporting-club-barcelona", "west-ham"];
const AEC84 = ["andalucia", "antabamba", "atvalles", "bellavista", "canllong", "cervello", "descansa_fc", "guineueta", "eurobetis", "gladiador", "hospitalense", "llica", "lourdes", "montcada", "river", "rvallbona", "sistrells", "trinidad", "santrocmar", "vinyets", "youngtalent", "sacachispas"];
const US = { name: "FC Independent", crest: "/assets/crest.svg" };
const THEM = { name: "Calcio Andino", crest: "/assets/teams/calcio-andino.webp" };
const INFO = [{ label: "Date", value: "Sat 28 Nov" }, { label: "Time", value: "21:00" }, { label: "Ground", value: "Montañesa" }];

function Section({ title, children }) {
  return (
    <section className="section ds-section">
      <h2 className="t-heading-m">{title}</h2>
      {children}
    </section>
  );
}
const Row = ({ children }) => <div className="ds-row">{children}</div>;

export default function DesignSystem() {
  return (
    <div className="page ds-page">
      <TopNav homeHref="/" active="home" navLabel="Main" langLabel="Language"
        links={["Home", "Matches", "Standings", "Squad"].map((l) => ({ key: l.toLowerCase(), label: l, href: "#" }))}
        languages={[{ code: "ca", href: "#", current: true }, { code: "es", href: "#" }, { code: "en", href: "#" }]} />
      <main>
        <Section title="Colors">
          <div className="ds-swatches">
            {Object.keys(tokens.color).map((k) => (
              <div key={k}><span style={{ background: `var(--color-${slug(k)})` }} /><code>{k}</code></div>
            ))}
          </div>
        </Section>

        <Section title="Text styles">
          {Object.keys(tokens.textStyles).map((k) => (
            <p key={k} className="ds-text"><code>{k} · .{textStyleClass(k)}</code><Text style={k} as="span">{k.startsWith("Display/Giant") ? "Aa" : "Família, futbol i cervesa"}</Text></p>
          ))}
        </Section>

        <Section title="Button">
          {["Primary", "Secondary", "Tertiary"].map((v) => (
            <Row key={v}>
              {["Medium", "Small", "Tiny"].map((s) => <Button key={s} variant={v} size={s} label="Label" />)}
              <Button variant={v} disabled>Disabled</Button>
            </Row>
          ))}
        </Section>

        <Section title="Action link">
          {["Primary", "Secondary", "Tertiary"].map((v) => (
            <Row key={v}>
              {["Medium", "Small", "Tiny"].map((s) => <ActionLink key={s} variant={v} size={s} href="#" trailingIcon label="Link" />)}
              <ActionLink variant={v} size="Small" href="#" selected>Selected</ActionLink>
              <ActionLink variant={v} size="Small" href="#" selected={false}>Unselected</ActionLink>
            </Row>
          ))}
        </Section>

        <Section title="Dropdown">
          <Row>
            {["Medium", "Small", "Tiny"].map((sz) => (
              <Dropdown key={sz} size={sz} value="a" ariaLabel="Example" options={[{ value: "a", label: "Option A" }, { value: "b", label: "Option B" }, { value: "c", label: "Disabled", disabled: true }]} />
            ))}
            <Dropdown disabled value="a" options={[{ value: "a", label: "Disabled" }]} />
          </Row>
        </Section>

        <Section title="Controls and primitives">
          <Row>
            <LanguageSwitcher label="Language" languages={[{ code: "ca", href: "#", current: true }, { code: "es", href: "#" }, { code: "en", href: "#" }]} />
            <Label>Away</Label>
            <Eyebrow>dash-ornament + eyebrow</Eyebrow>
            <BackNav href="#">Squad · Veterans</BackNav>
            <CaptainIcon /> <CaptainIcon size="Large" />
          </Row>
          <Divider />
        </Section>

        <Section title="Brand and leagues">
          <Row>
            <Escudo width={86} height={100} /> <Escudo type="One-color" width={86} height={100} />
            <League league="BIFL" width={92} height={32} /> <League league="AEC84" width={52} height={64} />
            <LaNostraBirra width={71} height={80} />
          </Row>
          <Row>{BIFL.map((t) => <img key={t} src={`/assets/teams/${t}.webp`} width="24" height="24" alt={t} title={t} />)}<GenericCrest /></Row>
          <Row>{AEC84.map((t) => <img key={t} src={`/assets/teams-aec84/${t}.webp`} height="24" alt={t} title={t} />)}</Row>
        </Section>

        <Section title="Players">
          <Row>
            <div style={{ width: 282 }}><PlayerCard number={10} name="Roger" flag="catalunya.svg" country="Catalonia" captain player={{ src: "/assets/squad/roger.webp", width: 562, height: 337 }} /></div>
            <PlayerCardName number={0} name="Name" flag="catalunya.svg" country="Catalonia" />
            <PlayerCardCountry flag="brazil.svg" country="Brazil" />
          </Row>
          <Row><PlayerTiny number={10} name="Roger" /><PlayerSmall number={10} name="Roger" /><PlayerMedium number={10} name="Roger" /></Row>
        </Section>

        <Section title="Matches and results">
          <div className="grid-2">
            <MatchCard title="First team" league={<League league="BIFL" width={46} height={16} className="league" />} type="Home" us={US} them={THEM} info={INFO} />
            <MatchCard title="Veteranos" league={<League league="AEC84" width={23} height={28} className="league" />} type="Away" us={US} them={{ name: "V. Montcada", crest: "/assets/teams-aec84/montcada.webp" }} info={INFO} />
          </div>
          <Row>
            <Result type="Win" homeScore={1} awayScore={0} /> <Result type="Draw" homeScore={1} awayScore={1} /> <Result type="Loss" homeScore={0} awayScore={1} />
            {["CA", "ES", "EN"].flatMap((l) => ["Victory", "Draw", "Lost"].map((r) => <ResultBadge key={l + r} result={r} language={l} />))}
          </Row>
          <div className="glass-table">
            <ul>
              <ResultsRow where="Home" date="Sun 22 Nov" matchday="Matchday 10" fcic={US} adversary={THEM} result={{ homeScore: 1, awayScore: 1 }} badge={{ result: "Draw", language: "EN" }} ground="Camp Futbol Canyelles" />
              <ResultsRow where="Away" date="Sun 22 Nov" matchday="Matchday 10" fcic={US} adversary={THEM} result={{ homeScore: 0, awayScore: 2 }} badge={{ result: "Victory", language: "EN" }} ground="Campo" scorers="Goals: Cesar R ×2 · Candy" />
            </ul>
          </div>
          <div className="grid-2">
            <ResultsCard title="First team · BIFL" meta="Matchday 10 · 22 Nov · Montañesa" us={{ ...US, goals: 3 }} them={{ ...THEM, goals: 1 }}
              list={[{ id: 1, date: "15 Nov", team: { name: "CE Lliçà d'Amunt" }, awayLabel: "Away", home: 3, awayGoals: 3, badge: { result: "Draw", language: "EN" } }]} />
            <CardTeams type="Away" us={US} them={THEM} />
          </div>
        </Section>

        <Section title="Standings">
          <LeagueTable columns={["#", "Team", "Pts", "P", "W", "D", "L", "GD", "Goals"].map((label) => ({ label, title: label }))}
            rows={[
              { position: 2, team: THEM, points: 16, played: 7, won: 5, drawn: 1, lost: 1, goalDifference: "+11", goals: "20 - 9" },
              { type: "FCIC", position: 3, team: US, points: 18, played: 9, won: 5, drawn: 3, lost: 1, goalDifference: "+7", goals: "25 - 18" },
            ]} />
          <div className="grid-2">
            <StandingCard title="Veterans · AEC84" position="3rd" points="21 points of 30"
              items={[1, 2, 3, 4, 5].map((p) => ({ type: p === 3 ? "FCIC" : "Default", pos: p, points: 25 - p, team: p === 3 ? US : { name: "Team", crest: null } }))} />
            <ol className="table-mini"><StandingItem pos={1} team={{ name: "Team" }} points={0} /><StandingItem type="FCIC" pos={2} team={{ name: "FC Independent" }} points={0} /></ol>
          </div>
        </Section>
      </main>
      <Footer sponsorsLabel="Sponsors" newTabText="(opens in a new tab)" signature="Futbol Club Independent de Catalunya. Amunt Independent!"
        sponsors={[{ name: "Ecozono", logo: "/assets/sponsor-ecozono.svg", width: 126, height: 30, mobileHeight: 24, url: "#" }]}
        contacts={[{ label: "info@fcic.cat", href: "#" }, { label: "Instagram", href: "#", trailingIcon: true }]} />
    </div>
  );
}
