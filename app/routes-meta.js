// Languages and page addresses. Catalan is the default and has no prefix;
// page slugs are the prototype's English names:
//   /matches   /es/matches   /en/matches   /squad/roger   /en/squad/roger
// Shared by routes.js, react-router.config.js (prerender list) and the app.

export const LANGS = ["ca", "es", "en"];
export const DEFAULT_LANG = "ca";

// Page key -> path segment (without language prefix).
export const PAGES = {
  home: "",
  matches: "matches",
  standings: "standings",
  squad: "squad",
  history: "history",
  classics: "classics",
  tour: "tour",
  birra: "birra",
};

export function langPrefix(lang) {
  return lang === DEFAULT_LANG ? "" : `/${lang}`;
}

/** Path of a page in a language, e.g. pagePath("matches", "es") -> "/es/matches". */
export function pagePath(page, lang, param) {
  const seg = PAGES[page];
  let path = `${langPrefix(lang)}/${seg}`;
  if (page === "player") path = `${langPrefix(lang)}/squad/${param}`;
  path = path.replace(/\/+$/, "");
  return path || "/";
}
