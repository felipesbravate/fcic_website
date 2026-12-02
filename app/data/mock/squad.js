// Veterans squad as in Figma "4 · Squad" (97:22676).
// Numbers, names, nationalities, positions and captains are from Figma.
// PLACEHOLDER: stats, "at the club since" and nicknames are made-up demo
// values (Roger keeps the Figma values). The club API will replace them.

const PHOTO_WIDTHS = { alexis: 786, carlos: 751, damia: 751, diego: 708, donato: 751, felipe: 751, frank: 708, juanca: 751, nico: 751, rai: 751, raul: 667, sergi: 751 };
const NO_2X = new Set(["damia"]);

// position, then [number, name, nationality, captain, slug]
const GROUPS = {
  gk: [[66, "Damià", "cat", false, "damia"], [1, "Frank", "can", false, "frank"]],
  def: [
    [8, "Cristian", "cat", true, "cristian"], [23, "Cedric", "fra", false, "cedric"],
    [25, "Gonza", "arg", true, "gonza"], [41, "Raul", "col", false, "raul"],
    [15, "John", "ecu", false, "john"], [19, "Cuco", "col", false, "cuco"],
    [21, "Adri", "cat", true, "adri"], [26, "João", "por", false, "joao"],
    [52, "Salva", "ita", false, "salva"], [84, "Luisfer", "col", false, "luisfer"],
  ],
  mid: [
    [0, "Alexis", "ecu", false, "alexis"], [4, "Nico", "chi", true, "nico"],
    [5, "Donato", "gal", true, "donato"], [6, "Ferney", "col", false, "ferney"],
    [11, "Carlos", "col", false, "carlos"], [12, "Sergi", "cat", false, "sergi"],
    [13, "Rai", "cat", true, "rai"], [16, "Cesar R", "esp", false, "cesar-r"],
    [18, "Diego", "ecu", false, "diego"], [22, "Juanca", "esp", false, "juanca"],
    [31, "Toni", "esp", false, "toni"], [80, "Felipe", "bra", false, "felipe"],
    [88, "Cesar C", "col", false, "cesar-c"],
  ],
  fwd: [
    [9, "Luis", "cat", false, "luis"], [10, "Roger", "cat", true, "roger"],
    [20, "André", "bra", false, "andre"], [40, "Alex", "cat", false, "alex"],
    [44, "Candy", "ven", false, "candy"],
  ],
};

function placeholderProfile(number, slug, position) {
  if (slug === "roger") {
    return { stats: { matches: 10, goals: 6, assists: 5, mvp: 1 }, since: 2010, nickname: "Vini", role: "second-striker", origin: "Barcelona, Catalunya" };
  }
  const k = (number * 37 + slug.length * 11) % 97;
  return {
    stats: { matches: 6 + (k % 5), goals: position === "gk" ? 0 : k % 7, assists: Math.floor(k / 3) % 6, mvp: k % 3 },
    since: 2012 + (k % 13),
    nickname: null,
    role: null,
    origin: null,
  };
}

export const MOCK_SQUAD = Object.entries(GROUPS).flatMap(([position, rows]) =>
  rows.map(([number, name, nationality, captain, slug]) => {
    const p = placeholderProfile(number, slug, position);
    // Card photos are the 562px Figma frame exported at ~1.33x.
    const w = PHOTO_WIDTHS[slug] ?? 750;
    return {
      slug,
      number,
      name,
      team: "vets",
      position,
      role: p.role,
      nationality,
      origin: p.origin,
      captain,
      since: p.since,
      nickname: p.nickname,
      stats: p.stats,
      photos: {
        card: { src: `/assets/squad/${slug}.webp`, width: Math.round((w * 562) / 750), height: 337 },
        hero: { src: `/assets/players/${slug}.webp`, src2x: `/assets/players/${slug}${NO_2X.has(slug) ? "" : "@2x"}.webp` },
      },
    };
  }),
);
