import type { Page } from "../types";

export const page: Page = {
  path: "/lt/kontaktai/",
  title: "Kontaktai, demonstracija ir išbandymas | TMS Globe",
  description: "Išbandykite TMS Globe 30 dienų nemokamai, užsisakykite gyvą demonstraciją arba aptarkite paslaugas. Tel. +370 676 32222, el. paštas info@tmsglobe.com.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Kontaktai" }],
      title: "Susisiekite su TMS Globe",
      size: 54,
      lead: "Pasirinkite, ko jums reikia, arba susisiekite tiesiogiai.",
      contacts: [
        { icon: "phone", label: "+370 676 32222", href: "tel:+37067632222" },
        { icon: "mail", label: "info@tmsglobe.com", href: "mailto:info@tmsglobe.com" },
      ],
    },
    {
      type: "cards",
      tone: "gray",
      title: "Ko jums reikia?",
      size: "large",
      items: [
        {
          title: "Išbandyti sistemą",
          text: "30 dienų nemokamai naudojate TMS Globe savo darbe. Gavę prašymą susisieksime dėl bandomosios paskyros.",
          button: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
        },
        {
          title: "Pamatyti demonstraciją",
          text: "Suderiname laiką, parodome jums aktualias sistemos dalis ir atsakome į klausimus.",
          button: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        },
        {
          title: "Aptarti paslaugas",
          text: "Procesų analizė, automatizavimas, diegimas ar individualus sprendimas. Tinka ir naudojant kitą TMS.",
          button: { label: "Aptarti poreikius", dialog: "needs", variant: "primary" },
        },
      ],
      columns: 3,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ką rinktis: išbandymą ar demonstraciją?",
          answer: "Demonstracijoje sistemą parodome mes ir iškart atsakome į klausimus. Išbandymo metu ja naudojatės patys. Galite pradėti nuo demonstracijos, o tada išbandyti.",
        },
        {
          question: "Ar reikia pasiruošti demonstracijai?",
          answer: "Nebūtina. Pravers vienas tipinis užsakymas ar situacija, kurią norėtumėte išspręsti.",
        },
        {
          question: "Kaip naudosite mano duomenis?",
          answer: "Tik atsakyti į jūsų užklausą. Išsamiau – privatumo politikoje.",
        },
      ],
    },
  ],
};
