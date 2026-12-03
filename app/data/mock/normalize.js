// Turns the raw league snapshot (league-snapshot.json, the output of the
// results-standings fetcher for BIFL and AEC84) into the shapes in
// docs/data-api.md. The club API should do this same cleanup on the server,
// so the site only ever sees tidy names, crests and venues.

const US = "FC Independent";
const US_CREST = "/assets/crest.svg";

// BIFL crests saved in public/assets/teams/<slug>.webp
const BIFL_CRESTS = new Set([
  "afc-gracia", "atleti", "belushis", "black-horse", "black-sheep", "branca-fc",
  "buena-futbol-sc-celebreak", "calcio-andino", "csd-torres-del-paine", "deportivo-venezuela-fc",
  "dynamo-fc", "fc-lusitanos-bcn", "interbcn", "lokomotiv-karamba", "onside-fc", "pobail-nua",
  "real-sitges-fc", "sporting-club-barcelona", "west-ham",
]);

// AEC84 writes names in its own shorthand; these are the readable versions.
const VET_NAMES = {
  "v.guineueta": "V. Guineueta", "pªbarcelonista cervello": "P. Barcelonista Cervelló",
  "fc.independent catalunya": US, "ud.eurobetis bdn": "UD Eurobetis Badalona",
  "bellavista milan": "Bellavista Milan", "atº valles": "At. Vallès", "v.montcada": "V. Montcada",
  "v.can llong b": "V. Can Llong B", "ytbs sant roc mar": "YTBS Sant Roc Mar", "v.gladiador": "V. Gladiador",
  "trinidad-palamos": "Trinidad-Palamós", "ud.lourdes a": "UD Lourdes A", "v.hospitalense b": "V. Hospitalense B",
  "c.e.lliça dámunt": "CE Lliçà d'Amunt", "ud.andalucia": "UD Andalucía", "v.sistrell": "V. Sistrell",
  "young-talent": "Young-Talent", "sacachispas": "Sacachispas",
};

// AEC84 crests saved in public/assets/teams-aec84/<file>.webp (exported from
// the Figma "AEC84 team" component).
const VET_CRESTS = {
  "V. Guineueta": "guineueta", "P. Barcelonista Cervelló": "cervello", "Bellavista Milan": "bellavista",
  "V. Montcada": "montcada", "V. Can Llong B": "canllong", "UD Eurobetis Badalona": "eurobetis",
  "V. Gladiador": "gladiador", "At. Vallès": "atvalles", "Trinidad-Palamós": "trinidad",
  "YTBS Sant Roc Mar": "santrocmar", "UD Lourdes A": "lourdes", "V. Hospitalense B": "hospitalense",
  "CE Lliçà d'Amunt": "llica", "UD Andalucía": "andalucia", "V. Sistrell": "sistrells", "Young-Talent": "youngtalent",
  "Sacachispas": "sacachispas",
};

// AEC84 venue codes -> full name and the short form used on the home page.
const VET_VENUES = {
  "mun/canyelles": ["Camp Futbol Canyelles", "Canyelles"],
  "m.parc esportiu tenes lliça dámunt": ["Parc Esportiu Tenes, Lliçà d'Amunt"],
  "trinidad vieja": ["Trinidad Vieja"],
  "municpal badalona sud": ["Municipal Badalona Sud"],
  "m.hospitalense": ["Municipal Hospitalense", "Hospitalense"],
  "can vila mollet": ["Can Vila, Mollet"],
  "municipal las franquesas": ["Municipal Las Franquesas"],
  "pujadas": ["Pujadas"],
};

// BIFL's team page doesn't say home or away. Taken by hand from bifl.es on
// 30 Nov 2026 (results-page form markers and the order on each match page).
const FIRST_HOME_AWAY = {
  "2026-10-03": "H", "2026-10-17": "A", "2026-10-24": "A", "2026-10-31": "H",
  "2026-11-07": "A", "2026-11-14": "H", "2026-11-28": "H", "2026-12-12": "A",
  "2026-12-19": "A", "2027-01-09": "A", "2027-01-23": "A", "2027-01-30": "A",
  "2027-02-06": "H",
};

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

function teamRef(raw, team) {
  if (raw === "FCIC" || raw === US) return { name: US, crest: US_CREST, isUs: true };
  if (team === "first") {
    const s = slug(raw);
    return { name: raw, crest: BIFL_CRESTS.has(s) ? `/assets/teams/${s}.webp` : null, isUs: false };
  }
  const key = raw.toLowerCase();
  const name = VET_NAMES[key] ?? raw.replace(/\b\w/g, (c) => c.toUpperCase());
  if (name === US) return { name, crest: US_CREST, isUs: true };
  return { name, crest: VET_CRESTS[name] ? `/assets/teams-aec84/${VET_CRESTS[name]}.webp` : null, isUs: false };
}

function venue(raw, team) {
  if (!raw) return null;
  if (team === "vets") {
    // Unknown codes are shown as written, with capitals: "m.la planada" -> "M.La Planada".
    const [name, short] = VET_VENUES[raw.toLowerCase()] ?? [raw.replace(/(^|[\s./])(\p{L})/gu, (m, p, c) => p + c.toUpperCase())];
    return { name, short: short ?? name };
  }
  return { name: raw, short: raw };
}

function parseScore(s) {
  if (!s) return null;
  const [a, b] = s.split(/[–-]/).map((x) => Number(x.trim()));
  return Number.isFinite(a) && Number.isFinite(b) ? [a, b] : null;
}

export function normalizeMatch(m, team) {
  const homeAway = m.homeAway ?? (team === "first" ? FIRST_HOME_AWAY[m.date] : null) ?? "H";
  const us = teamRef("FCIC", team);
  const them = teamRef(m.opponent, team);
  const [home, away] = homeAway === "A" ? [them, us] : [us, them];
  const s = parseScore(m.score);
  let score = null;
  if (s) {
    // BIFL scores are FCIC-first; AEC84 scores are home-first.
    const [usGoals, themGoals] = team === "first" ? s : homeAway === "A" ? [s[1], s[0]] : s;
    score = homeAway === "A" ? { home: themGoals, away: usGoals } : { home: usGoals, away: themGoals };
  }
  return {
    id: `${team}-${m.date}`,
    team,
    date: m.date,
    time: m.time && m.time !== "00:00" ? m.time : null,
    round: m.round ?? null,
    competition: m.competition === "Cup" ? "cup" : "league",
    stage: m.competition && m.competition !== "Cup" ? m.competition : null,
    home,
    away,
    venue: venue(m.venue, team),
    status: m.played ? "played" : "scheduled",
    score,
    scorers: m.scorers ?? [],
  };
}

export function normalizeStandingRow(r, team) {
  return {
    pos: r.pos,
    team: teamRef(r.team, team),
    played: r.played,
    won: r.won,
    drawn: r.drawn,
    lost: r.lost,
    gf: r.gf ?? null,
    ga: r.ga ?? null,
    gd: r.gd,
    points: r.points,
  };
}
