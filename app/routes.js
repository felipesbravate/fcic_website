import { index, prefix, route } from "@react-router/dev/routes";
import { LANGS, DEFAULT_LANG } from "./routes-meta.js";

// The same pages under "/", "/es" and "/en". Route ids get the language as a
// suffix because React Router needs them unique.
function pages(lang) {
  const id = (name) => `${name}-${lang}`;
  return [
    index("routes/home.jsx", { id: id("home") }),
    route("matches", "routes/matches.jsx", { id: id("matches") }),
    route("standings", "routes/standings.jsx", { id: id("standings") }),
    route("squad", "routes/squad.jsx", { id: id("squad") }),
    route("squad/:slug", "routes/player.jsx", { id: id("player") }),
    route("history", "routes/history.jsx", { id: id("history") }),
    route("classics", "routes/classics.jsx", { id: id("classics") }),
    route("tour", "routes/tour.jsx", { id: id("tour") }),
    route("birra", "routes/birra.jsx", { id: id("birra") }),
  ];
}

export default [
  ...pages(DEFAULT_LANG),
  ...LANGS.filter((l) => l !== DEFAULT_LANG).flatMap((l) => prefix(l, pages(l))),
  route("ds", "routes/ds.jsx"),
  route("*", "routes/not-found.jsx"),
];
