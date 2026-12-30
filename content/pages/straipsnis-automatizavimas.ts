import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/kuriuos-darbus-automatizuoti-pirmiausia/",
  title: "Ką automatizuoti transporto įmonėje pirmiausia | TMS Globe",
  description: "Kaip atsirinkti transporto įmonės darbus, kuriuos verta automatizuoti: paprastas vertinimas, pavyzdžiai ir dažniausios klaidos.",
  sections: [
    {
      type: "articleHero",
      breadcrumbs: [
        {
          label: "Pradžia",
          href: "/lt/",
        },
        {
          label: "Žinių centras",
          href: "/lt/ziniu-centras/",
        },
        {
          label: "Ką automatizuoti pirmiausia",
        },
      ],
      title: "Kuriuos transporto įmonės darbus automatizuoti pirmiausia?",
      lead: "Pradėkite nuo dažno, aiškias taisykles turinčio darbo, kurio klaidą lengva pastebėti. Rečiau pasitaikančius ir išimčių kupinus darbus palikite vėlesniam laikui.",
      published: "2026-12-30",
      meta: "Praktiniai patarimai · 2 min. skaitymo",
      author: {
        initials: "TG",
        name: "TMS Globe komanda",
        role: "Transporto valdymas ir automatizavimas",
      },
    },
    {
      type: "article",
      image: {
        src: "/images/komanda-aptaria-procesus.webp",
        alt: "Darbo eigos schema ant stalo, už lango stovi vilkikai",
        width: 1312,
        height: 440,
      },
      toc: [
        "Surašykite, kas kartojasi",
        "Įvertinkite keturiais klausimais",
        "Trys tipinės situacijos",
        "Klaidos, kurių verta vengti",
        "Kaip išmatuoti naudą",
      ],
      product: {
        tag: "Susijusi paslauga",
        title: "Procesų analizė",
        text: "Kaip randame darbą, kurį verta automatizuoti.",
        href: "/lt/paslaugos/procesu-analize/",
      },
      sections: [
        {
          title: "Surašykite, kas kartojasi",
          blocks: [
            {
              type: "paragraph",
              text: "Paprašykite vadybininko ir buhalterijos vieną savaitę žymėti darbus, kuriuos jie atlieka daugiau nei kartą per dieną. Dažniausiai sąraše atsiduria duomenų perrašymas, būsenos pranešimai klientams, trūkstamų dokumentų paieška ir tos pačios suvestinės.",
            },
          ],
        },
        {
          title: "Įvertinkite keturiais klausimais",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Ar darbas dažnas?",
                  "Kartojasi kasdien arba kelis kartus per savaitę.",
                ],
                [
                  "Ar taisyklės aiškios?",
                  "Du darbuotojai jį atliktų vienodai.",
                ],
                [
                  "Ar duomenys pasiekiami?",
                  "Jie jau yra sistemoje, o ne kieno nors telefone ar atmintyje.",
                ],
                [
                  "Ar klaidą lengva pastebėti?",
                  "Rezultatą žmogus gali greitai patikrinti.",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Jei į visus keturis klausimus atsakote teigiamai, turite gerą kandidatą. Jei stringa trečiasis, pirmiausia sutvarkykite duomenis.",
            },
          ],
        },
        {
          title: "Trys tipinės situacijos",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Užsakymo suvedimas",
                  "Tinka, kai užsakymų daug ir jie ateina skirtingais formatais. Rezultatą patvirtina vadybininkas.",
                ],
                [
                  "Trūkstami dokumentai",
                  "Taisyklė paprasta: reisas baigtas, bet CMR dar nėra. Darbuotojui pakanka parodyti sąrašą.",
                ],
                [
                  "Kainos klientui nustatymas",
                  "Automatizuoti galima duomenų surinkimą, pavyzdžiui, atstumą ir ankstesnes kainas. Galutinę kainą geriau palikti žmogui.",
                ],
              ],
            },
            {
              type: "link",
              label: "Kokias sritis galima automatizuoti",
              href: "/lt/ai/",
            },
          ],
        },
        {
          title: "Klaidos, kurių verta vengti",
          blocks: [
            {
              type: "list",
              marker: "dash",
              items: [
                "Automatizuoti darbą, kurio apskritai nebereikia.",
                "Pradėti nuo sudėtingiausio proceso.",
                "Nepaskirti žmogaus, kuris tikrins rezultatą.",
                "Vienu metu keisti kelis darbus, todėl neaišku, kas padėjo.",
              ],
            },
          ],
        },
        {
          title: "Kaip išmatuoti naudą",
          blocks: [
            {
              type: "paragraph",
              text: "Prieš pradėdami savaitę fiksuokite, kiek kartų darbas atliekamas ir kiek užtrunka. Po mėnesio išmatuokite dar kartą. Tada sprendimą plėsti priimsite pagal savo įmonės, o ne kitų pateiktus skaičius.",
            },
          ],
        },
      ],
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "AI ir automatizavimas",
          text: "",
          href: "/lt/ai/",
        },
        {
          title: "Procesų analizė",
          text: "",
          href: "/lt/paslaugos/procesu-analize/",
        },
        {
          title: "Straipsnis: nuo Excel iki TMS",
          text: "",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
      ],
    },
    {
      type: "cta",
      title: "Turite darbą, kuris kasdien kartojasi?",
      lead: "Aptarkime, ar jį verta automatizuoti ir nuo ko pradėti.",
      actions: [
        {
          label: "Nemokama konsultacija",
          dialog: "consultation",
          variant: "primary",
        },
      ],
    },
  ],
};
