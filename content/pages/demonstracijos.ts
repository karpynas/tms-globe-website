import type { Page } from "../types";

export const page: Page = {
  path: "/lt/demonstracijos/",
  title: "TMS Globe vaizdo demonstracijos pagal funkcijas",
  description: "Dešimt vaizdo įrašų apie užsakymus, planavimą, remontus, komandiruotes, sąskaitas, pirkimus, reisų pelningumą ir LocTracker integraciją.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Žinių centras", href: "/lt/ziniu-centras/" },
        { label: "Demonstracijos" },
      ],
      title: "Pažiūrėkite, kaip veikia TMS Globe",
      size: 56,
      lead: "Dešimt vaizdo įrašų pagal sistemos funkcijas. Žiūrėkite, kada patogu, be registracijos.",
    },
    {
      type: "demoList",
      featured: {
        id: "DmivoFwXxbo",
        title: "TMS Globe pristatymas",
        duration: "1 min. 51 s",
        text: "Vadovas Mindaugas Banaitis trumpai pasakoja, kam sukurta sistema ir kokius darbus ji sujungia.",
        link: { label: "Sistemos apžvalga", href: "/lt/tms-sistema/" },
      },
      groups: [
        {
          title: "Užsakymai ir planavimas",
          text: "Nuo kliento užsakymo iki vilkikui priskirto pervežimo.",
          items: [
            {
              id: "md4pDJVtiWw",
              title: "Užsakymų valdymas",
              duration: "9 min. 35 s",
              text: "Užsakymo registravimas, dokumentai, maršrutas, preliminari savikaina ir perdavimas kitam vežėjui.",
              link: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
            },
            {
              id: "I5gseu8ZKXQ",
              title: "Planavimo kalendorius",
              duration: "4 min. 20 s",
              text: "Vilkikų užimtumas, būsenos, filtrai ir naujų užsakymų priskyrimas.",
              link: { label: "Transporto planavimas", href: "/lt/tms-sistema/transporto-planavimas/" },
            },
          ],
        },
        {
          title: "Transporto parkas ir vairuotojai",
          text: "Remontų planas ir vairuotojų komandiruotės.",
          items: [
            {
              id: "B2IZsPLt3nk",
              title: "Remontų planavimas ir istorija",
              duration: "2 min. 46 s",
              text: "Gedimo registravimas, svarba, serviso data ir ryšys su planavimo kalendoriumi.",
              link: { label: "Remontų valdymas", href: "/lt/tms-sistema/remontu-valdymas/" },
            },
            {
              id: "cLZO9pZ4Q38",
              title: "Komandiruotės ir įsakymai",
              duration: "2 min. 19 s",
              text: "Komandiruotės kūrimas, įsakymas ir dienpinigių skaičiavimas.",
              link: { label: "Vairuotojų valdymas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
            },
          ],
        },
        {
          title: "Sąskaitos ir pirkimai",
          text: "Pardavimo sąskaitos klientams ir tiekėjų išlaidos.",
          items: [
            {
              id: "ZN6ys9s9R_g",
              title: "Sąskaitų išrašymas",
              duration: "4 min. 24 s",
              text: "Viena ar jungtinė sąskaita, dokumentas ir siuntimas klientui.",
              link: {
                label: "Finansai ir pelningumas",
                href: "/lt/tms-sistema/finansai-ir-pelningumas/",
              },
            },
            {
              id: "XDHwHM_OYpg",
              title: "Pirkimai ir išlaidos",
              duration: "3 min. 36 s",
              text: "Tiekėjų sąskaitų suvedimas, kuro ir kelių mokesčių importas.",
              link: {
                label: "Finansai ir pelningumas",
                href: "/lt/tms-sistema/finansai-ir-pelningumas/",
              },
            },
          ],
        },
        {
          title: "Reisų pelningumas",
          text: "Pirmasis įrašas apie planuojamą rezultatą, antrasis – apie faktinį.",
          items: [
            {
              id: "laTyoSeTLtc",
              title: "Pagrindinė ataskaita",
              duration: "8 min. 38 s",
              text: "Preliminarus užsakymų pelningumas pagal jūsų nustatytas kainas.",
              link: {
                label: "Finansai ir pelningumas",
                href: "/lt/tms-sistema/finansai-ir-pelningumas/",
              },
            },
            {
              id: "r8T7qfr2Vo4",
              title: "Reiso ataskaita",
              duration: "4 min. 54 s",
              text: "Faktinės vienos komandiruotės pajamos, išlaidos ir rezultatas.",
              link: {
                label: "Finansai ir pelningumas",
                href: "/lt/tms-sistema/finansai-ir-pelningumas/",
              },
            },
          ],
        },
        {
          title: "Integracijos",
          text: "GPS sistemos ryšys su užsakymais.",
          items: [
            {
              id: "1l_Ub_p5-mU",
              title: "LocTracker integracija",
              duration: "3 min. 30 s",
              text: "Užduoties perdavimas vairuotojui ir iš kelionės gauti dokumentai.",
              link: { label: "Integracijos", href: "/lt/integracijos/" },
            },
          ],
        },
      ],
    },
    {
      type: "cards",
      tone: "gradient",
      title: "Norite daugiau nei įrašas?",
      size: "large",
      items: [
        {
          title: "Gyva demonstracija",
          text: "Sutartu laiku parodome jums aktualias sistemos dalis ir atsakome į klausimus.",
          button: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        },
        {
          title: "30 dienų išbandymas",
          text: "Patys nemokamai išbandote sistemą savo darbe. Užpildykite formą ir susisieksime dėl bandomosios paskyros.",
          button: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "secondary" },
        },
      ],
      columns: 2,
    },
  ],
};
