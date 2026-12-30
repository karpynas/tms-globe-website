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

export const calculatorTexts = {
  title: "Apskaičiuokite mėnesio kainą",
  trucks: { label: "Vilkikų skaičius", hint: "Savo vilkikai, kuriuos valdysite sistemoje." },
  orders: {
    label: "Kitiems vežėjams perduodami užsakymai per mėnesį",
    hint: "Savo vilkikais vežamų užsakymų neįtraukite.",
  },
  summaryTrucks: "Vilkikai",
  summaryOrders: "Perduodami užsakymai",
  onRequest: "Nurodysime pasiūlyme",
  resultTitle: "Preliminari mėnesio kaina",
  perMonth: "per mėnesį",
  trucksOnly: "per mėnesį už vilkikus. Perduodamų užsakymų dalį nurodysime pasiūlyme.",
  ordersOnly: "Kaina priklausys nuo perduodamų užsakymų skaičiaus.",
  empty: "Įveskite bent vieną skaičių",
  note: "Tarifas preliminarus. Galutinę kainą patvirtiname pasiūlyme.",
  submit: "Gauti pasiūlymą",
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

export const languages = [
  { code: "LT", name: "Lietuvių" },
  { code: "EN", name: "English" },
  { code: "DE", name: "Deutsch" },
  { code: "PL", name: "Polski" },
  { code: "FR", name: "Français" },
  { code: "ES", name: "Español" },
  { code: "IT", name: "Italiano" },
  { code: "RU", name: "Русский" },
] as const;

export const languageDialog = {
  title: "Kita kalba",
  text: "Šiame prototipe parengta lietuviška versija. Kitų kalbų turinys bus verčiamas patvirtinus dizainą.",
  submit: "Grįžti į lietuvišką versiją",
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

