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

const demoCaption = "Demonstracinis pavyzdys, ne sistemos ekranas";

/** AI užsakymų nuskaitymo pavyzdys. */
export const scanExample = {
  source: {
    title: "Gautas užsakymas",
    intro: "Laba diena, prašome pervežti krovinį:",
    marked: ["Vilnius, 01.11, 8–10 val.", "Hamburgas, 01.13, 7–12 val.", "13 t, 13,6 krovimo metro"],
  },
  fields: {
    title: "Užsakymo laukai",
    rows: [
      { label: "Pakrovimas", value: "Vilnius, sausio 11 d., 08:00–10:00" },
      { label: "Iškrovimas", value: "Hamburgas, sausio 13 d., 07:00–12:00" },
      { label: "Krovinys", value: "13 t, 13,6 krovimo metro" },
    ],
    manual: { label: "Klientas", value: "Pasirenka vadybininkas" },
  },
  caption: demoCaption,
};

/** AI analitikos pokalbio pavyzdys. */
export const chatExample = {
  title: "Jūsų AI asistentas",
  question: "Kurie klientai vėluoja apmokėti ir kokia bendra suma?",
  rows: [
    ["Klientas A", "3 sąskaitos", "4 250 EUR"],
    ["Klientas B", "1 sąskaita", "1 800 EUR"],
    ["Klientas C", "2 sąskaitos", "1 320 EUR"],
  ],
  source: "Duomenys iš TMS Globe pardavimo sąskaitų",
  caption: demoCaption,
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

export const homeClients: (ImageRef & { name?: string })[] = [
  { src: "/images/logo-united-transline.webp", alt: "United Transline", width: 81, height: 61 },
  { src: "/images/logo-telmento.webp", alt: "", width: 66, height: 63, name: "Telmento Transportas" },
];
export const homeClientText = "SALAUTA";

