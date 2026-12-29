import type { Page } from "../types";

export const page: Page = {
  path: "/lt/kainodara/",
  title: "TMS sistemos kaina ir skaičiuoklė | TMS Globe",
  description: "Apskaičiuokite preliminarią TMS Globe mėnesio kainą pagal vilkikų ir kitiems vežėjams perduodamų užsakymų skaičių. 30 dienų galite išbandyti nemokamai.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Kainodara" }],
      title: "TMS sistemos kaina jūsų įmonei",
      size: 54,
      lead: "Nurodykite, kiek turite vilkikų ir kiek užsakymų per mėnesį perduodate kitiems vežėjams. Jei vienos veiklos neturite, palikite 0.",
      actions: [
        { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      ],
      media: { kind: "calculator" },
    },
    {
      type: "cards",
      tone: "gray",
      title: "Kas įskaičiuota, o ką suderiname atskirai",
      size: "large",
      items: [
        {
          title: "Įskaičiuota į mėnesio kainą",
          text: "Visos pagrindinės TMS Globe funkcijos, be atskirų planų.",
          points: [
            "Užsakymai, planavimas ir dokumentai",
            "Transporto parkas, remontai ir vairuotojai",
            "Klientai, vežėjai ir adresai",
            "Sąskaitos, pirkimai ir ataskaitos",
          ],
          link: { label: "Sistemos funkcijos", href: "/lt/tms-sistema/" },
        },
        {
          title: "Papildomos paslaugos",
          text: "Kainą nurodome atskirai, kai sutariame, ko reikia.",
          points: [
            "Diegimas, duomenų perkėlimas ir mokymai",
            "GPS ir apskaitos integracijos",
            "AI užsakymų nuskaitymas ir AI analitika",
            "Procesų analizė, automatizavimas ir individualūs sprendimai",
          ],
          link: { label: "Paslaugos", href: "/lt/paslaugos/" },
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kodėl atskirai skaičiuojami perduodami užsakymai?",
          answer: "Savo vilkikais vežami užsakymai jau įeina į vilkiko kainą. Papildomai skaičiuojami tik tie, kuriuos perduodate kitiems vežėjams.",
        },
        {
          question: "Kada sužinosime galutinę kainą?",
          answer: "Kai aptarsime jūsų veiklą ir sutarsime, kokių papildomų darbų reikia. Kainą ir sąlygas pateiksime pasiūlyme.",
        },
        {
          question: "Kiek kainuoja AI funkcijos?",
          answer: "Jas įjungiame pagal poreikį, todėl kainą nurodome pasiūlyme.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "cards",
      tone: "gradient",
      title: "Įsitikinkite, ar sistema jums tinka",
      size: "large",
      items: [
        {
          title: "30 dienų išbandymas",
          text: "Nemokamai išbandote sistemą savo darbe. Užpildykite formą ir susisieksime dėl bandomosios paskyros.",
          button: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
        },
        {
          title: "Gyva demonstracija",
          text: "Parodome jums aktualias sistemos dalis ir atsakome į klausimus.",
          button: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
        },
      ],
      columns: 2,
    },
  ],
};
