import { LANGS, DEFAULT_LANG, pagePath } from "../routes-meta.js";
import { langFromPath, STRINGS } from "../i18n/index.js";
import { data } from "../data/index.js";

const CLUB = "FC Independent de Catalunya";

/**
 * <title>, description, canonical and hreflang links for a page.
 * @param {{ location: { pathname: string }, page: string, title?: string, desc?: string, param?: string, fullTitle?: boolean }} o
 */
export function pageMeta({ location, page, title, desc, param, fullTitle = false }) {
  const lang = langFromPath(location.pathname);
  const m = STRINGS[lang].meta[page] ?? {};
  const t = title ?? m.title;
  const site = data.config.siteUrl;
  const href = (l) => `${site}${pagePath(page, l, param)}`;
  return [
    { title: fullTitle ? t : `${t} · ${CLUB}` },
    { name: "description", content: desc ?? m.desc },
    { tagName: "link", rel: "canonical", href: href(lang) },
    ...LANGS.map((l) => ({ tagName: "link", rel: "alternate", hrefLang: l, href: href(l) })),
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: href(DEFAULT_LANG) },
  ];
}
