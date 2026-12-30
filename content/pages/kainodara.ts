import type { Page } from "../types";

export const page: Page = {
  path: "/lt/kainodara/",
  title: "TMS sistemos kaina ir skaičiuoklė | TMS Globe",
  description: "Apskaičiuokite preliminarią TMS Globe mėnesio kainą pagal nuosavų vilkikų ir ekspedijuojamų užsakymų skaičių. 30 dienų galite išbandyti nemokamai.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Kainodara" }],
      title: "TMS sistemos kaina jūsų įmonei",
      size: 54,
      lead: "{truck} per mėnesį už nuosavą vilkiką ir {order} už įvykdytą ekspedijuojamą užsakymą. Atskirų planų nėra.",
      actions: [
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
          question: "Kurie užsakymai laikomi ekspedijuojamais?",
          answer: "Tie, kuriuos perduodate išoriniam vežėjui ir kurie įvykdomi. Atšaukti, neįvykdyti ir pasikartojantys įrašai neskaičiuojami. Savo vilkikais vežami užsakymai jau įeina į vilkiko kainą.",
        },
        {
          question: "O jei turime ir savo vilkikų, ir ekspedijuojame?",
          answer: "Tada abi dalys sudedamos: vilkikų skaičius padauginamas iš {truck}, o įvykdytų ekspedijuojamų užsakymų skaičius – iš {order}. Jei suma mažesnė, taikoma minimali {minimum} mėnesio kaina.",
        },
        {
          question: "Kada sužinosime galutinę kainą?",
          answer: "Kai aptarsime jūsų veiklą ir sutarsime, kokių papildomų darbų reikia. Kainą ir sąlygas pateiksime pasiūlyme.",
        },
        {
          question: "Kiek kainuoja AI funkcijos?",
          answer: "AI funkcijų ir individualių sprendimų kaina priklauso nuo apimties, todėl ją suderiname atskirai. Pirmoji konsultacija nemokama.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "cards",
      tone: "gradient",
      title: "Trys būdai pradėti",
      size: "large",
      items: [
        {
          title: "30 dienų išbandymas",
          text: "Dirbate su sistema patys. Užpildykite formą, ir susisieksime dėl bandomosios paskyros.",
          button: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
        },
        {
          title: "Gyva demonstracija",
          text: "Parodome jums aktualias sistemos dalis ir atsakome į klausimus.",
          button: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
        },
        {
          title: "Pirmoji konsultacija",
          text: "Aptariame procesus, AI ir individualius sprendimus, net jei naudojate kitą TMS.",
          button: { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
        },
      ],
      columns: 3,
    },
  ],
};
