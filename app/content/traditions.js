// Classics and On Tour content. Adding an edition or a trip = adding one line.

export const CLASSICS = {
  eyebrow: { ca: "Cada any des del 2012", es: "Cada año desde 2012", en: "Every year since 2012" },
  intro: {
    ca: "Un cop l'any, la vella guàrdia del club, els Classics, s'enfronta als Young Boys. Un partit, una tarda llarga i una història per explicar fins a la propera edició.",
    es: "Una vez al año, la vieja guardia del club, los Classics, se enfrenta a los Young Boys. Un partido, una tarde larga y una historia que contar hasta la próxima edición.",
    en: "Once a year the club's old guard, the Classics, take on the Young Boys. One match, one long afternoon and a story to tell until the next edition.",
  },
  listLabel: { ca: "Edicions", es: "Ediciones", en: "Editions" },
  photoAlt: { ca: "Foto de grup dels Classics {y}", es: "Foto de grupo de los Classics {y}", en: "Classics {y} group photo" },
  unknown: { ca: "Resultat desconegut", es: "Resultado desconocido", en: "Score unknown" },
  // As in Figma 77:2150. classics/youngBoys: score, or null when unknown.
  editions: [
    { title: "Classics 2025", date: "2024-06-08", photo: "classics-20240608.webp", classics: 4, youngBoys: 1 },
    { title: "Classics 2024", date: "2024-06-08", photo: "classics-20240608-b.webp", classics: 3, youngBoys: 4 },
    { title: "Classics 2023", date: "2023-05-20", photo: "classics-20230520.webp", classics: null, youngBoys: null },
    { title: "Classics 2022", date: "2022-07-14", photo: "classics-20220521.webp", classics: null, youngBoys: null },
    { title: "Classics 2021", date: "2021-05-29", photo: "classics-20210529.webp", classics: null, youngBoys: null },
    { title: "Classics 2020", date: "2020-07-04", photo: "classics-20200704.webp", classics: null, youngBoys: null },
    { title: "Classics 2016", date: "2016-06-11", photo: "classics-20160611.webp", classics: null, youngBoys: null },
    { title: "Classics 2015", date: "2015-09-14", photo: "classics-20150914.webp", classics: null, youngBoys: null },
    { title: "Classics 2014", date: "2014-06-14", photo: "classics-20140614.webp", classics: null, youngBoys: null },
    { title: "Classics 2012", date: "2012-07-14", photo: "classics-20120714.webp", classics: null, youngBoys: null },
  ],
};

export const TOUR = {
  eyebrow: { ca: "Des del 2015", es: "Desde 2015", en: "Since 2015" },
  intro: {
    ca: "Fem les maletes i juguem fora. Un partit, una ciutat nova i un cap de setmana del qual parlem durant anys.",
    es: "Hacemos las maletas y jugamos fuera. Un partido, una ciudad nueva y un fin de semana del que hablamos durante años.",
    en: "We pack our bags and play away. One match, a new city and a weekend we keep talking about for years.",
  },
  // As in Figma: 7 trips, 6 countries, 2 continents, first in 2015.
  stats: [
    { value: 7, ca: "Viatges", es: "Viajes", en: "Trips" },
    { value: 6, ca: "Països", es: "Países", en: "Countries" },
    { value: 2, ca: "Continents", es: "Continentes", en: "Continents" },
    { value: 2015, ca: "El primer", es: "El primero", en: "The first" },
  ],
  listEyebrow: { ca: "Targetes d'embarcament", es: "Tarjetas de embarque", en: "Boarding passes" },
  listTitle: { ca: "Tots els viatges", es: "Todos los viajes", en: "All trips" },
  from: { ca: "Des de", es: "Desde", en: "From" },
  to: { ca: "A", es: "A", en: "To" },
  year: { ca: "Any", es: "Año", en: "Year" },
  regions: {
    spain: { ca: "Espanya", es: "España", en: "Spain" },
    portugal: { ca: "Portugal", es: "Portugal", en: "Portugal" },
    nl: { ca: "Països Baixos", es: "Países Bajos", en: "Netherlands" },
    belgium: { ca: "Bèlgica", es: "Bélgica", en: "Belgium" },
    sam: { ca: "Amèrica del Sud", es: "Sudamérica", en: "South America" },
    europe: { ca: "Europa", es: "Europa", en: "Europe" },
  },
  // As in Figma 76:19691, newest first.
  trips: [
    { name: { ca: "Sevilla + V. Ventoso", es: "Sevilla + V. Ventoso", en: "Sevilla + V. Ventoso" }, region: "spain", year: 2026 },
    { name: { ca: "Lisboa", es: "Lisboa", en: "Lisboa" }, region: "portugal", year: 2024 },
    { name: { ca: "Holanda", es: "Holanda", en: "Holland" }, region: "nl", year: 2023 },
    { name: { ca: "Bilbao", es: "Bilbao", en: "Bilbao" }, region: "spain", year: 2022 },
    { name: { ca: "Brussel·les", es: "Bruselas", en: "Brussels" }, region: "belgium", year: 2021 },
    { name: { ca: "Colòmbia", es: "Colombia", en: "Colombia" }, region: "sam", year: 2019 },
    { name: { ca: "França", es: "Francia", en: "France" }, region: "europe", year: 2018 },
    { name: { ca: "Galícia", es: "Galicia", en: "Galicia" }, region: "spain", year: 2015 },
  ],
};
