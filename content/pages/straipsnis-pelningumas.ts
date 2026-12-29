import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
  title: "Kaip apskaičiuoti reiso pelningumą: formulė ir pavyzdys",
  description: "Reiso pelningumo formulė, kokias sąnaudas įtraukti ir skaičiavimo pavyzdys: rezultatas, kilometro savikaina ir papildomos dienos kaina.",
  sections: [
    {
      type: "articleHero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Žinių centras", href: "/lt/ziniu-centras/" },
        { label: "Kaip įvertinti pelningumą" },
      ],
      title: "Kaip įvertinti reiso pelningumą?",
      lead: "Iš visų reiso pajamų atimkite kurą, kelių mokesčius, vairuotojo sąnaudas, remontų dalį ir reiso dienoms tenkančias pastovias išlaidas. Vertinkite visą ratą, įskaitant tuščius kilometrus ir laukimo dienas.",
      meta: "Praktiniai patarimai · 2 min. skaitymo",
      author: { initials: "AJ", name: "Andrius Juknevičius", role: "Transporto procesai ir konsultavimas" },
    },
    {
      type: "article",
      sections: [
        {
          title: "Reiso pelningumo formulė",
          blocks: [
            {
              type: "callout",
              title: "Reiso rezultatas = pajamos − kintamos sąnaudos − pastovių sąnaudų dalis",
              text: "Kintamos sąnaudos priklauso nuo reiso. Pastovias patiriate ir tada, kai vilkikas stovi, todėl jas padalykite dienoms.",
            },
            {
              type: "paragraph",
              text: "Skaičiuokite nuo išvykimo iki grįžimo, o ne pagal vieną krovinį. Kartais mažiau apmokamas krovinys atgal padaro pelningą visą reisą.",
            },
          ],
        },
        {
          title: "Kokias sąnaudas įtraukti",
          blocks: [
            {
              type: "definitions",
              rows: [
                ["Kuras", "Visas atstumas, įskaitant tuščius kilometrus."],
                ["Kelių mokesčiai", "Mokami keliai, tuneliai ir keltai."],
                ["Vairuotojas", "Atlyginimas ir dienpinigiai už visas reiso dienas."],
                ["Remontai", "Vidutinė suma kilometrui, ne tik tada, kai kas nors sugenda."],
                ["Pastovios išlaidos", "Lizingas, draudimas ir administravimas."],
              ],
            },
            {
              type: "paragraph",
              text: "Lietuvoje nuo 2027 m. sausio 1 d. kelių mokestis skaičiuojamas pagal nuvažiuotą atstumą, todėl jį verta vertinti kiekvienam reisui atskirai.",
            },
            {
              type: "link",
              label: "Oficiali informacija: viatoll.lt",
              href: "https://viatoll.lt/duk/",
            },
          ],
        },
        {
          title: "Skaičiavimo pavyzdys",
          blocks: [
            {
              type: "paragraph",
              text: "Keturių dienų reisas, 2 000 km, du kroviniai. Skaičiai sąlyginiai: jie rodo tik skaičiavimo eigą, ne rinkos vidurkį.",
            },
            {
              type: "calculation",
              rows: [
                { label: "Pajamos už du krovinius", value: "2 400 €", strong: true },
                { label: "Kuras", value: "−780 €" },
                { label: "Kelių mokesčiai", value: "−310 €" },
                { label: "Vairuotojo sąnaudos", value: "−520 €" },
                { label: "Pastovios išlaidos už keturias dienas", value: "−330 €" },
                { label: "Remontų dalis", value: "−90 €" },
                { label: "Reiso rezultatas", value: "370 €", strong: true },
              ],
            },
            {
              type: "paragraph",
              text: "Rezultatas sudaro apie 15 % pajamų. Vieno kilometro savikaina šiame reise yra apie 1,02 €, o uždarbis per dieną – apie 93 €.",
            },
          ],
        },
        {
          title: "Kiek kainuoja papildoma diena",
          blocks: [
            {
              type: "paragraph",
              text: "Jei dėl vėluojančio iškrovimo vilkikas grįžtų diena vėliau, prisidėtų apie 213 € vairuotojo ir pastovių išlaidų. Rezultatas sumažėtų nuo 370 iki maždaug 157 €, nors frachto kaina liktų ta pati.",
            },
          ],
        },
        {
          title: "Preliminarus ir faktinis rezultatas",
          blocks: [
            {
              type: "paragraph",
              text: "Prieš priimant užsakymą pakanka preliminaraus skaičiavimo. Reisui pasibaigus palyginkite jį su faktu: skirtumas parodys, kurią prielaidą reikia pataisyti.",
            },
            {
              type: "paragraph",
              text: "TMS Globe preliminarią savikainą skaičiuoja pagal jūsų nustatytas kainas, o reiso ataskaitą sudaro iš faktinių pajamų ir išlaidų.",
            },
            {
              type: "video",
              id: "r8T7qfr2Vo4",
              title: "Reiso ataskaita",
              caption: "Vaizdo įrašas „Reiso ataskaita“ · 4 min. 54 s",
            },
          ],
        },
        {
          title: "Dažniausios klaidos",
          blocks: [
            {
              type: "list",
              marker: "dash",
              items: [
                "Neįtraukti tušti kilometrai.",
                "Pamirštos laukimo dienos.",
                "Remontai skaičiuojami tik tada, kai kas nors sugenda.",
                "Lyginama tik kilometro kaina, bet ne uždarbis per dieną.",
              ],
            },
            {
              type: "callout",
              title: "Pradėkite nuo vieno reiso",
              text: "Paimkite paskutinį baigtą reisą ir surašykite visas jo pajamas ir išlaidas. Palyginkite su tuo, ko tikėjotės prieš išvažiuojant.",
            },
          ],
        },
      ],
      image: {
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 1312,
        height: 440,
      },
      product: {
        tag: "Susijęs produktas",
        title: "Finansai ir pelningumas",
        text: "Sąskaitos, pirkimai, išlaidos ir reiso rezultatas.",
        href: "/lt/tms-sistema/finansai-ir-pelningumas/",
      },
      toc: [
        "Reiso pelningumo formulė",
        "Kokias sąnaudas įtraukti",
        "Skaičiavimo pavyzdys",
        "Kiek kainuoja papildoma diena",
        "Preliminarus ir faktinis rezultatas",
        "Dažniausios klaidos",
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip dažnai skaičiuoti?",
          answer: "Preliminariai – prieš priimdami užsakymą, faktiškai – pasibaigus reisui ir gavus sąskaitas.",
        },
        {
          question: "Ką daryti, jei sąskaitos vėluoja?",
          answer: "Naudokite preliminarią sumą ir ją pakeiskite, kai gausite sąskaitą.",
        },
        {
          question: "Kas svarbiau: kilometro kaina ar uždarbis per dieną?",
          answer: "Vertinkite abu. Didelė kilometro kaina nepadės, jei vilkikas ilgai laukia pakrovimo ar iškrovimo.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Finansai ir pelningumas",
          text: "",
          href: "/lt/tms-sistema/finansai-ir-pelningumas/",
        },
        { title: "Vairuotojų valdymas", text: "", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
        {
          title: "Straipsnis: nuo Excel iki TMS",
          text: "",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
      ],
    },
    {
      type: "cta",
      title: "Norite matyti savo reisų pelningumą?",
      lead: "Aptarsime, kokius duomenis jau turite ir ko trūksta rezultatui suskaičiuoti.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    },
  ],
};
