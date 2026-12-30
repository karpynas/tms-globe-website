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
      meta: "Praktiniai patarimai · 3 min. skaitymo",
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
        "Pirmiausia supraskite patį darbą",
        "Įvertinkite penkiais klausimais",
        "Taisyklė ar AI",
        "Ar nauda atperka darbą",
        "Klaidos, kurių verta vengti",
        "Kaip išmatuoti naudą"
      ],
      product: {
        tag: "Susijusi paslauga",
        title: "Procesų analizė",
        text: "Kaip randame darbą, kurį verta automatizuoti.",
        href: "/lt/paslaugos/procesu-analize/",
      },
      sections: [
        {
          title: "Pirmiausia supraskite patį darbą",
          blocks: [
            {
              type: "paragraph",
              text: "Paprašykite vadybininko ir buhalterijos vieną savaitę žymėti darbus, kuriuos jie atlieka daugiau nei kartą per dieną. Dažniausiai sąraše atsiduria duomenų perrašymas, būsenos pranešimai klientams, trūkstamų dokumentų paieška ir tos pačios suvestinės."
            },
            {
              type: "paragraph",
              text: "Prie kiekvieno darbo užrašykite, kodėl jis atliekamas ir kas naudojasi rezultatu. Kartais paaiškėja, kad suvestinės niekas neskaito arba duomenis galima įrašyti teisingai iš karto. Tokio darbo automatizuoti nereikia – jo reikia atsisakyti."
            }
          ]
        },
        {
          title: "Įvertinkite penkiais klausimais",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Kaip dažnai?",
                  "Kasdien ar kartą per ketvirtį?"
                ],
                [
                  "Kiek laiko?",
                  "Minutės vienam kartui, padaugintos iš kartų per mėnesį."
                ],
                [
                  "Kiek kainuoja klaida?",
                  "Neteisinga pakrovimo data kainuoja daugiau nei rašybos klaida."
                ],
                [
                  "Kiek išimčių?",
                  "Jei kas trečias atvejis kitoks, pirmiausia susitarkite dėl tvarkos."
                ],
                [
                  "Ar duomenys pasiekiami?",
                  "Jie yra sistemoje, o ne kieno nors telefone ar atmintyje."
                ]
              ]
            },
            {
              type: "paragraph",
              text: "Geriausias pirmas kandidatas – dažnas darbas su mažai išimčių, kurio rezultatą žmogus gali greitai patikrinti."
            }
          ]
        },
        {
          title: "Taisyklė ar AI",
          blocks: [
            {
              type: "definitions",
              rows: [
                [
                  "Pakanka taisyklės",
                  "Kai sąlyga aiški: reisas baigtas, bet CMR nėra; draudimas baigiasi po mėnesio. Rezultatas visada vienodas ir lengvai patikrinamas."
                ],
                [
                  "Praverčia AI",
                  "Kai informacija kaskart pateikiama kitaip: skirtingi klientų užsakymai, laisvos formos laiškai. AI gali suklysti, todėl rezultatą tikrina žmogus."
                ],
                [
                  "Lieka žmogui",
                  "Kai reikia derybų ar atsakomybės: galutinė kaina, nestandartinis krovinys, ginčas dėl prastovos."
                ]
              ]
            },
            {
              type: "link",
              label: "Kokias sritis galima automatizuoti",
              href: "/lt/ai/"
            }
          ]
        },
        {
          title: "Ar nauda atperka darbą",
          blocks: [
            {
              type: "paragraph",
              text: "Pavyzdys su sąlyginiais skaičiais: per dieną suvedama 20 užsakymų, vienam reikia 6 minučių. Mėnesyje 21 darbo diena."
            },
            {
              type: "calculation",
              rows: [
                {
                  label: "Dabar: 20 × 6 min. × 21 diena",
                  value: "42 val."
                },
                {
                  label: "Lieka patikrai: 20 × 2 min. × 21 diena",
                  value: "−14 val."
                },
                {
                  label: "Atsilaisvina per mėnesį",
                  value: "28 val.",
                  strong: true
                }
              ]
            },
            {
              type: "paragraph",
              text: "Šias valandas palyginkite su diegimo ir naudojimo kaina. Pridėkite tai, kiek kainuoja klaidos, kurių nebeliktų, ir atimkite laiką išimtims tvarkyti."
            }
          ]
        },
        {
          title: "Klaidos, kurių verta vengti",
          blocks: [
            {
              type: "list",
              marker: "dash",
              items: [
                "Automatizuoti netvarkingą procesą: klaidos tik greičiau pasklinda.",
                "Pradėti nuo sudėtingiausio darbo.",
                "Nepaskirti žmogaus, kuris tikrins rezultatą.",
                "Vienu metu keisti kelis darbus, todėl neaišku, kas padėjo."
              ]
            }
          ]
        },
        {
          title: "Kaip išmatuoti naudą",
          blocks: [
            {
              type: "paragraph",
              text: "Prieš pradėdami savaitę fiksuokite, kiek kartų darbas atliekamas, kiek užtrunka ir kiek klaidų taisoma. Po mėnesio išmatuokite dar kartą. Tada sprendimą plėsti priimsite pagal savo įmonės, o ne kitų pateiktus skaičius."
            }
          ]
        }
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
