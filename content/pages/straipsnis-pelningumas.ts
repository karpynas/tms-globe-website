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
      lead: "Iš viso rato pajamų atimkite tiesiogines reiso sąnaudas ir reiso dienoms tenkančią pastoviųjų sąnaudų dalį. Tada įvertinkite, kiek vilkikas uždirbo per dieną, ir palyginkite planą su faktu.",
      meta: "Praktiniai patarimai · 3 min. skaitymo",
      author: { initials: "TG", name: "TMS Globe komanda", role: "Transporto valdymas ir automatizavimas" },
    },
    {
      type: "article",
      sections: [
        {
          title: "Reiso pelningumo formulė",
          blocks: [
            {
              type: "callout",
              title: "Reiso rezultatas = pajamos − tiesioginės sąnaudos − pastoviųjų sąnaudų dalis",
              text: "Tiesiogines sąnaudas sukelia pats reisas. Pastoviąsias patiriate ir tada, kai vilkikas stovi, todėl jas paskirstote dienoms."
            },
            {
              type: "paragraph",
              text: "Skaičiuokite visą ratą nuo išvykimo iki grįžimo, o ne vieną krovinį. Kartais mažiau apmokamas krovinys atgal padaro pelningą visą reisą."
            }
          ]
        },
        {
          title: "Ką priskirti reisui, o ką – įmonei",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Reiso pajamos",
                  "Visų to rato krovinių kaina, ne tik pagrindinio."
                ],
                [
                  "Tiesioginės sąnaudos",
                  "Kuras su tuščiais kilometrais, kelių mokesčiai, tuneliai, keltai, vairuotojo atlyginimas ir dienpinigiai, kilometrams tenkanti remontų dalis."
                ],
                [
                  "Pastoviosios sąnaudos",
                  "Lizingas, draudimas, administravimas. Metinę sumą padalykite iš vilkikų ir dienų, kurias jie realiai dirba."
                ],
                [
                  "Įmonės rezultatas",
                  "Visų reisų rezultatai, atėmus dienas, kai vilkikai stovėjo, ir kitas bendras išlaidas."
                ]
              ]
            },
            {
              type: "paragraph",
              text: "Lietuvoje nuo 2027 m. sausio 1 d. kelių mokestis skaičiuojamas pagal nuvažiuotą atstumą, todėl jį verta vertinti kiekvienam reisui atskirai."
            },
            {
              type: "link",
              label: "Oficiali informacija: viatoll.lt",
              href: "https://viatoll.lt/duk/"
            }
          ]
        },
        {
          title: "Skaičiavimo pavyzdys",
          blocks: [
            {
              type: "paragraph",
              text: "Keturių dienų ratas, 2 000 km, du kroviniai. Skaičiai sąlyginiai: jie rodo tik skaičiavimo eigą, ne rinkos vidurkį."
            },
            {
              type: "calculation",
              rows: [
                {
                  label: "Pajamos už du krovinius",
                  value: "2 400 €",
                  strong: true
                },
                {
                  label: "Kuras",
                  value: "−780 €"
                },
                {
                  label: "Kelių mokesčiai",
                  value: "−310 €"
                },
                {
                  label: "Vairuotojo sąnaudos",
                  value: "−520 €"
                },
                {
                  label: "Remontų dalis",
                  value: "−90 €"
                },
                {
                  label: "Lieka po tiesioginių sąnaudų",
                  value: "700 €",
                  strong: true
                },
                {
                  label: "Pastoviosios sąnaudos už keturias dienas",
                  value: "−330 €"
                },
                {
                  label: "Reiso rezultatas",
                  value: "370 €",
                  strong: true
                }
              ]
            },
            {
              type: "paragraph",
              text: "Rezultatas sudaro apie 15 % pajamų. Vieno kilometro savikaina šiame reise yra apie 1,02 €, o uždarbis per dieną – apie 93 €."
            }
          ]
        },
        {
          title: "Kodėl svarbus uždarbis per dieną",
          blocks: [
            {
              type: "paragraph",
              text: "Jei dėl vėluojančio iškrovimo vilkikas grįžtų diena vėliau, prisidėtų apie 213 € vairuotojo ir pastoviųjų sąnaudų. Rezultatas sumažėtų nuo 370 iki maždaug 157 €, o uždarbis per dieną – nuo 93 iki maždaug 31 €, nors frachto kaina liktų ta pati."
            },
            {
              type: "paragraph",
              text: "Todėl lyginkite ne tik kilometro kainą. Trumpesnis ratas su mažesne suma gali būti geresnis, jei vilkikas anksčiau pasiima kitą krovinį."
            }
          ]
        },
        {
          title: "Pelningas reisas – dar ne pelninga įmonė",
          blocks: [
            {
              type: "paragraph",
              text: "Pavyzdyje pastoviosios sąnaudos yra apie 83 € per dieną. Jei vilkikas per mėnesį stovi aštuonias darbo dienas, apie 660 € nepadengia joks reisas. Tokio skirtumo atskirų reisų rezultatai neparodo."
            },
            {
              type: "paragraph",
              text: "Kas mėnesį šalia reisų rezultatų pažiūrėkite, kiek dienų vilkikai dirbo ir kokios bendros išlaidos liko nepaskirstytos."
            }
          ]
        },
        {
          title: "Preliminarus ir faktinis rezultatas",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Preliminarus",
                  "Skaičiuojamas prieš priimant krovinį pagal atstumą ir jūsų įprastas sąnaudas. Padeda nuspręsti, ar imti užsakymą."
                ],
                [
                  "Faktinis",
                  "Skaičiuojamas gavus kuro, kelių ir remonto sąskaitas. Parodo, ar prielaidos pasitvirtino."
                ]
              ]
            },
            {
              type: "paragraph",
              text: "TMS Globe preliminarią užsakymo savikainą skaičiuoja pagal jūsų nustatytas kainas, o reiso ataskaitą sudaro iš suvestų faktinių pajamų ir išlaidų. Visos įmonės pelną skaičiuokite apskaitoje."
            },
            {
              type: "video",
              id: "r8T7qfr2Vo4",
              title: "Reiso ataskaita",
              caption: "Vaizdo įrašas „Reiso ataskaita“ · 4 min. 54 s"
            }
          ]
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
                "Pastoviosios sąnaudos dalijamos iš visų kalendoriaus dienų, nors vilkikas dirba ne kasdien."
              ]
            },
            {
              type: "callout",
              title: "Pradėkite nuo vieno reiso",
              text: "Paimkite paskutinį baigtą reisą ir surašykite visas jo pajamas ir išlaidas. Palyginkite su tuo, ko tikėjotės prieš išvažiuojant."
            }
          ]
        }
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
        "Ką priskirti reisui, o ką – įmonei",
        "Skaičiavimo pavyzdys",
        "Kodėl svarbus uždarbis per dieną",
        "Pelningas reisas – dar ne pelninga įmonė",
        "Preliminarus ir faktinis rezultatas",
        "Dažniausios klaidos"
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
