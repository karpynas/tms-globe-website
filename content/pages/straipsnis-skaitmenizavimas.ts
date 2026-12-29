import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
  title: "Kaip skaitmenizuoti transporto įmonę: nuo Excel iki TMS",
  description: "Kada transporto įmonei dar pakanka Excel, kada reikia TMS ir kokia tvarka pereiti: užsakymai, planavimas, transporto parkas, išlaidos.",
  sections: [
    {
      type: "articleHero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Žinių centras", href: "/lt/ziniu-centras/" },
        { label: "Kaip skaitmenizuoti įmonę" },
      ],
      title: "Kaip skaitmenizuoti mažą transporto įmonę: nuo Excel iki TMS",
      lead: "Pradėkite nuo užsakymų ir planavimo, o ne nuo visų funkcijų iš karto. Transporto parką, remontus ir išlaidas prijunkite, kai pirmoji dalis jau veikia kasdien.",
      meta: "Praktiniai patarimai · 2 min. skaitymo",
      author: { initials: "AJ", name: "Andrius Juknevičius", role: "Transporto procesai ir konsultavimas" },
    },
    {
      type: "article",
      sections: [
        {
          title: "Kada Excel dar pakanka",
          blocks: [
            {
              type: "paragraph",
              text: "Jei užsakymus tvarko vienas žmogus, vilkikų nedaug ir viskas telpa vienoje lentelėje, su nauja sistema neskubėkite. Lentelė paprasta ir jau pažįstama.",
            },
          ],
        },
        {
          title: "Kada lentelės nebeužtenka",
          blocks: [
            {
              type: "paragraph",
              text: "Sunkumai prasideda, kai tą patį vilkiką planuoja du vadybininkai, dokumentai lieka pašte, o išlaidos suvedamos tik mėnesio pabaigoje. Dažniausi ženklai:",
            },
            {
              type: "list",
              marker: "dash",
              items: [
                "Tas pats adresas ar užsakymo numeris įrašomas kelis kartus.",
                "Neaišku, kuri lentelės versija naujausia.",
                "Kolegai atostogaujant sustoja dalis darbo.",
                "Apie nepelningą reisą sužinote per vėlai.",
              ],
            },
          ],
        },
        {
          title: "Išsibraižykite vieno užsakymo kelią",
          blocks: [
            {
              type: "paragraph",
              text: "Paimkite vieną tikrą užsakymą ir surašykite, kas su juo vyksta: kas jį gauna, kur užrašo, kaip priskiria vilkiką, kur padeda dokumentus ir kada išrašo sąskaitą. Pažymėkite vietas, kur duomenys perrašomi. Nuo jų ir verta pradėti.",
            },
            {
              type: "definitions",
              rows: [
                ["Užsakymai", "Kiek kartų perrašomi tie patys duomenys?"],
                ["Planavimas", "Ar visi mato tą patį vilkikų užimtumą?"],
                ["Transporto parkas", "Kur laikomos apžiūrų, draudimo ir remontų datos?"],
                ["Dokumentai", "Per kiek laiko randate reikiamą važtaraštį?"],
                ["Finansai", "Kada sužinote reiso rezultatą?"],
              ],
            },
          ],
        },
        {
          title: "Kokia tvarka pereiti prie sistemos",
          blocks: [
            {
              type: "steps",
              items: [
                {
                  title: "Susitvarkykite duomenis",
                  text: "Peržiūrėkite klientų, adresų, vilkikų ir vairuotojų sąrašus. Pašalinkite pasikartojimus ir pasenusius įrašus.",
                },
                {
                  title: "Perkelkite užsakymus ir planavimą",
                  text: "Čia atsiranda duomenys, kuriuos vėliau naudoja visi kiti.",
                },
                {
                  title: "Prijunkite parką ir remontus",
                  text: "Terminai ir servisas bus matomi ten pat, kur planuojate reisus.",
                },
                {
                  title: "Pradėkite vesti išlaidas",
                  text: "Ataskaitos naudingos tik tada, kai išlaidos suvedamos reguliariai.",
                },
              ],
            },
            {
              type: "image",
              image: {
                src: "/images/uzsakymu-sarasas-fragmentas2.webp",
                alt: "TMS Globe užsakymų sąrašas su datomis, maršrutais ir būsenomis",
                width: 800,
                height: 430,
              },
              caption: "Užsakymų sąrašas TMS Globe sistemoje, demonstraciniai duomenys",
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
                "Viską perkelti per vieną savaitę.",
                "Perkelti netvarkingus duomenis ir tikėtis, kad sistema juos sutvarkys.",
                "Nepaskirti žmogaus, kuris atsako už perėjimą.",
                "Dar pusmetį pildyti ir lentelę, ir sistemą.",
              ],
            },
          ],
        },
        {
          title: "Kaip pasirinkti sistemą",
          blocks: [
            {
              type: "paragraph",
              text: "Demonstracijai pasiruoškite tris savo situacijas, pavyzdžiui, dviejų krovinių reisą, netikėtą remontą ir vėluojančią sąskaitą. Paprašykite parodyti būtent jas.",
            },
            {
              type: "paragraph",
              text: "Taip pat paklauskite, kas veikia dabar, o kas tik planuojama, kas perkels jūsų duomenis ir kaip juos atgautumėte, jei sistemą keistumėte.",
            },
            {
              type: "callout",
              title: "Pirmas žingsnis šiai savaitei",
              text: "Pasirinkite vieną užsakymą ir suskaičiuokite, kiek kartų buvo perrašyti jo duomenys. Šis skaičius geriau nei funkcijų sąrašas parodys, ko jums reikia.",
            },
          ],
        },
      ],
      image: {
        src: "/images/vilkikas-kelyje-diena.webp",
        alt: "Vilkikas su puspriekabe važiuoja greitkeliu dieną",
        width: 1312,
        height: 440,
      },
      product: {
        tag: "Susijęs produktas",
        title: "TMS sistemos apžvalga",
        text: "Visos funkcijos ir darbo eiga vienoje vietoje.",
        href: "/lt/tms-sistema/",
      },
      toc: [
        "Kada Excel dar pakanka",
        "Kada lentelės nebeužtenka",
        "Išsibraižykite vieno užsakymo kelią",
        "Kokia tvarka pereiti prie sistemos",
        "Klaidos, kurių verta vengti",
        "Kaip pasirinkti sistemą",
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kiek vilkikų turi turėti įmonė, kad apsimokėtų TMS?",
          answer: "Ribos nėra. Svarbiau, kiek žmonių dirba su tais pačiais duomenimis ir kiek kartų juos perrašo.",
        },
        {
          question: "Ar galima pereiti palaipsniui?",
          answer: "Taip. Dažnai pradedama nuo naujų užsakymų, o senieji užbaigiami įprasta tvarka.",
        },
        {
          question: "Ar Excel dar reikės?",
          answer: "Papildomiems skaičiavimams – taip. Užsakymų ir planavimo jame laikyti nebereikės.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Procesų analizė ir konsultacijos",
          text: "",
          href: "/lt/paslaugos/procesu-analize/",
        },
        { title: "TMS sistemos apžvalga", text: "", href: "/lt/tms-sistema/" },
        {
          title: "Straipsnis: reiso pelningumas",
          text: "",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pažiūrėkite, kaip jūsų užsakymas atrodytų sistemoje",
      lead: "Per gyvą demonstraciją pereisime jūsų pavyzdį nuo užsakymo iki sąskaitos.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
