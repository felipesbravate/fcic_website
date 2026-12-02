import { useLocation } from "react-router";
import { DEFAULT_LANG, LANGS } from "../routes-meta.js";
import ca from "./ca.js";
import es from "./es.js";
import en from "./en.js";

export const STRINGS = { ca, es, en };

/** Language from a path: "/es/matches" -> "es", "/matches" -> "ca". */
export function langFromPath(pathname) {
  const first = pathname.split("/")[1];
  return LANGS.includes(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
}

export function useLang() {
  return langFromPath(useLocation().pathname);
}

/** Interface strings for the current page's language. */
export function useT() {
  return STRINGS[useLang()];
}

/** fill("a {n} b", { n: 3 }) -> "a 3 b" */
export function fill(str, vars) {
  return str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

// ---------------------------------------------------------------- dates
const WEEKDAY = {
  ca: ["Dl.", "Dt.", "Dc.", "Dj.", "Dv.", "Ds.", "Dg."],
  es: ["Lun.", "Mar.", "Mié.", "Jue.", "Vie.", "Sáb.", "Dom."],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};
const MON_SHORT = {
  ca: ["gen.", "febr.", "març", "abr.", "maig", "juny", "jul.", "ag.", "set.", "oct.", "nov.", "des."],
  es: ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const MON_LONG = {
  ca: ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"],
  es: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const MON_PLAIN = {
  ca: ["gen", "febr", "març", "abr", "maig", "juny", "jul", "ag", "set", "oct", "nov", "des"],
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

// Dates are calendar days (YYYY-MM-DD); parse them as UTC so the weekday
// never shifts with the visitor's time zone.
function parts(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7; // Monday = 0
  return { y, m, d, weekday };
}

/** "Ds. 19 des." / "Sáb. 19 dic." / "Sat 19 Dec"; without weekday: "28 nov." */
export function shortDate(iso, lang, { weekday = true } = {}) {
  const p = parts(iso);
  const s = `${p.d} ${MON_SHORT[lang][p.m - 1]}`;
  return weekday ? `${WEEKDAY[lang][p.weekday]} ${s}` : s;
}

/** "8 juny 2024" (Classics editions) */
export function plainDate(iso, lang) {
  const p = parts(iso);
  return `${p.d} ${MON_PLAIN[lang][p.m - 1]} ${p.y}`;
}

/** "Novembre 2026" from "2026-11" */
export function monthLabel(ym, lang) {
  const [y, m] = ym.split("-").map(Number);
  return `${MON_LONG[lang][m - 1]} ${y}`;
}

/** 8 -> "8è" / "8.º" / "8th" */
export function ordinal(n, lang) {
  if (lang === "en") {
    const suf = n % 100 >= 10 && n % 100 <= 20 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th";
    return `${n}${suf}`;
  }
  if (lang === "es") return `${n}.º`;
  return `${n}${{ 1: "r", 2: "n", 3: "r", 4: "t" }[n] ?? "è"}`;
}
