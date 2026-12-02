import { Link } from "react-router";
import { pagePath } from "../routes-meta.js";
import { useLang, useT } from "../i18n/index.js";
import { pageMeta } from "../lib/meta.js";
import { PageHero, PageShell } from "../components/layout.jsx";

export const meta = ({ location }) => pageMeta({ location, page: "home", title: "404" });

export default function NotFound() {
  const t = useT();
  const lang = useLang();
  return (
    <PageShell>
      <PageHero page="home" current={null} title={t.notFound.title}>
        <p className="page-hero__intro">{t.notFound.text}</p>
      </PageHero>
      <main id="main">
        <section className="section">
          <div><Link className="btn btn--secondary" to={pagePath("home", lang)}>{t.notFound.back}</Link></div>
        </section>
      </main>
    </PageShell>
  );
}
