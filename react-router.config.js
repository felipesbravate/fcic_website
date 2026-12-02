import { loadEnv } from "vite";
import { LANGS, PAGES, pagePath } from "./app/routes-meta.js";
import { createDataService } from "./app/data/service.js";

// Static site: every page is rendered to HTML at build time (good for search
// engines and cheap hosting), then React takes over in the browser and
// refreshes match data from the data source. No Node server in production.
export default {
  appDirectory: "app",
  ssr: false,
  async prerender() {
    const env = loadEnv(process.env.NODE_ENV || "production", process.cwd(), "VITE_");
    const data = createDataService(env);
    let slugs = [];
    try {
      slugs = (await data.getSquad("vets")).players.map((p) => p.slug);
    } catch (err) {
      console.warn(`[prerender] squad not available, player pages skipped: ${err.message}`);
    }
    const paths = [];
    for (const lang of LANGS) {
      for (const page of Object.keys(PAGES)) paths.push(pagePath(page, lang));
      for (const slug of slugs) paths.push(pagePath("player", lang, slug));
    }
    paths.push("/ds");
    return paths;
  },
};
