import type { ImageRef } from "./types";

/** Integracijų puslapio pirmojo ekrano schema. */
export const integrationMap = {
  gps: {
    title: "Veikiančios GPS integracijos",
    logos: [
      { src: "/images/logo-loctracker.webp", alt: "LocTracker", width: 127, height: 27 },
      { src: "/images/logo-fleethand.webp", alt: "Fleethand", width: 136, height: 27 },
      { src: "/images/logo-linqo.webp", alt: "Linqo", width: 130, height: 36 },
      { src: "/images/logo-wialon.webp", alt: "Wialon", width: 89, height: 22 },
    ] satisfies ImageRef[],
    onDemand: "Prijungiama pagal poreikį",
    onDemandLogo: { src: "/images/logo-fleetmaster.webp", alt: "FleetMaster", width: 150, height: 27 },
  },
  gpsFlow: "Vieta ir būsenos į sistemą, reisai vairuotojui",
  system: "Užsakymai, reisai, dokumentai ir sąskaitos",
  accountingFlow: "Sąskaitos ir pirkimai",
  accounting: {
    title: "Apskaita",
    logos: [
      { src: "/images/logo-rivile.webp", alt: "Rivilė", width: 68, height: 46 },
      { src: "/images/logo-finvalda.webp", alt: "Finvalda", width: 44, height: 52 },
    ] satisfies ImageRef[],
    textLogo: "B1",
    exportTitle: "Atskiras sąskaitų eksportas",
    exportLogo: { src: "/images/logo-agnum.webp", alt: "Agnum", width: 101, height: 30 },
  },
};

/** {minimum} ir {max} pakeičiami reikšmėmis iš lib/pricing.ts. */
export const calculatorTexts = {
  title: "Apskaičiuokite mėnesio kainą",
  trucks: { label: "Nuosavi vilkikai", hint: "Kiek vilkikų valdysite sistemoje." },
  orders: {
    label: "Ekspedijuojami užsakymai per mėnesį",
    hint: "Perduoti kitiems vežėjams ir įvykdyti. Savo vilkikais vežamų neįtraukite.",
  },
  summaryTrucks: "Vilkikai",
  summaryOrders: "Ekspedijavimas",
  minimumApplied: "Taikoma minimali kaina",
  resultTitle: "Preliminari kaina",
  perMonth: "per mėnesį",
  empty: "Nurodykite, kiek turite vilkikų arba kiek užsakymų perduodate, ir parodysime preliminarią kainą.",
  invalid: "Įrašykite sveiką skaičių nuo 0 iki {max}.",
  fix: "Pataisykite pažymėtą laukelį, ir parodysime kainą.",
  minimumNote: "Preliminari minimali mėnesio kaina – {minimum}.",
  vat: {
    unconfirmed: "PVM taikymą nurodome pasiūlyme.",
    excluded: "Kaina nurodyta be PVM.",
    included: "Kaina nurodyta su PVM.",
  },
  note: "Galutinę kainą patvirtiname pasiūlyme.",
  trial: "Išbandyti 30 dienų nemokamai",
  consultation: "Nemokama konsultacija",
};

export const knowledgeTexts = {
  all: "Visos",
  searchPlaceholder: "Ieškoti temos, pvz., remontai",
  clear: "Išvalyti",
  toc: "Šiame straipsnyje",
};

export const cookieTexts = {
  title: "Slapukų nustatymai",
  text: "Būtinieji slapukai visada įjungti, kad svetainė veiktų. Kitus naudosime tik gavę jūsų sutikimą.",
  rows: [
    { label: "Būtinieji", value: "Visada įjungti" },
    { label: "Statistikos", value: "Išjungti" },
  ],
  submit: "Palikti tik būtinuosius",
};

/* Matmenys parinkti taip, kad visi logotipai atrodytų vienodo dydžio. Šalautos, Vavito ir „Avant Expedition“ – tekstiniai pavadinimai, nes grafinių logotipų nėra. */
export const homeClients: (ImageRef | string)[] = [
  { src: "/images/klientas-telmento-transportas.webp", alt: "Telmento transportas", width: 198, height: 24 },
  { src: "/images/klientas-4-ratai.webp", alt: "4 RATAI Logistics", width: 134, height: 44 },
  { src: "/images/klientas-dustum.webp", alt: "Dustum", width: 165, height: 33 },
  { src: "/images/klientas-transaim.svg", alt: "Transaim", width: 150, height: 37 },
  { src: "/images/klientas-salauta.svg", alt: "Šalauta", width: 104, height: 30 },
  { src: "/images/klientas-rumsiskiu-paukstynas.webp", alt: "Rumšiškių paukštynas", width: 134, height: 55 },
  { src: "/images/klientas-eita.svg", alt: "EITA", width: 116, height: 24 },
  "Avant Expedition",
  { src: "/images/klientas-stransa.webp", alt: "Stransa", width: 137, height: 34 },
  { src: "/images/klientas-vavitas.svg", alt: "Vavitas", width: 122, height: 26 },
  { src: "/images/klientas-transfina.webp", alt: "Transfina", width: 119, height: 44 },
];

