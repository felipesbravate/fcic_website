// Club-wide content that rarely changes: contacts, sponsors, nationalities.
// Edit here; every page picks it up.

export const CONTACT = {
  info: "info@fcic.cat",
  birra: "birra@fcic.cat",
  instagram: "https://www.instagram.com/fcic_independent/",
};

// Footer sponsors. `url: null` shows the logo without a link.
// Heights from the Figma Footer: desktop `height`, phones `mobileHeight`.
export const SPONSORS = [
  { name: "Ecozono", logo: "/assets/sponsor-ecozono.svg", width: 126, height: 30, mobileHeight: 24, url: "https://www.ecozono.es/agua/" },
  { name: "Vertizontal", logo: "/assets/sponsor-vertizontal.svg", width: 123, height: 54, mobileHeight: 40, url: null },
  { name: "Diversfera", logo: "/assets/sponsor-diversfera.png", width: 119, height: 32, mobileHeight: 24, url: "https://diversfera.com/" },
  { name: "Mas Homes", logo: "/assets/sponsor-mas-homes.svg", width: 46, height: 38, mobileHeight: 38, url: "https://www.mashomes.es/en" },
];

// League logos and links, per team.
export const LEAGUES = {
  first: { code: "BIFL", logo: "/assets/league-bifl.svg", url: "https://www.bifl.es/en/team/fcic", small: [46, 16], hero: [92, 32], big: [92, 32] },
  vets: { code: "AEC84", logo: "/assets/league-aec84.png", url: "https://aec84.com/competicion/17/0", small: [23, 28], hero: [52, 64], big: [49, 60] },
};

// Nationality code -> flag file and name in each language.
export const NATIONALITIES = {
  cat: { flag: "catalunya.svg", ca: "Catalunya", es: "Cataluña", en: "Catalonia" },
  can: { flag: "canada.svg", ca: "Canadà", es: "Canadá", en: "Canada" },
  fra: { flag: "france.svg", ca: "França", es: "Francia", en: "France" },
  arg: { flag: "argentina.svg", ca: "Argentina", es: "Argentina", en: "Argentina" },
  col: { flag: "colombia.svg", ca: "Colòmbia", es: "Colombia", en: "Colombia" },
  ecu: { flag: "ecuador.svg", ca: "Equador", es: "Ecuador", en: "Ecuador" },
  por: { flag: "portugal.svg", ca: "Portugal", es: "Portugal", en: "Portugal" },
  ita: { flag: "italy.svg", ca: "Itàlia", es: "Italia", en: "Italy" },
  chi: { flag: "chile.svg", ca: "Xile", es: "Chile", en: "Chile" },
  gal: { flag: "galicia.png", ca: "Galícia", es: "Galicia", en: "Galicia" },
  esp: { flag: "spain.svg", ca: "Espanya", es: "España", en: "Spain" },
  bra: { flag: "brazil.svg", ca: "Brasil", es: "Brasil", en: "Brazil" },
  ven: { flag: "venezuela.svg", ca: "Veneçuela", es: "Venezuela", en: "Venezuela" },
};
