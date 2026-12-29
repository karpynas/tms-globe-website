import type { Page } from "../types";

export const page: Page = {
  path: "/lt/apie-mus/",
  title: "Apie TMS Globe: komanda ir patirtis transporto srityje",
  description: "TMS Globe komanda: transporto procesų, IT sistemų ir programavimo specialistai. Kuriame TMS vežėjams ir ekspeditoriams, diegiame AI ir konsultuojame.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Apie mus" }],
      title: "Transporto procesų ir technologijų specialistai",
      size: 48,
      lead: "Kuriame transporto valdymo sistemą TMS Globe vežėjams ir ekspeditoriams. Taip pat diegiame AI sprendimus, automatizuojame darbus ir konsultuojame dėl procesų.",
      actions: [
        { label: "Susisiekti", href: "/lt/kontaktai/", variant: "primary" },
        { label: "Paslaugos", href: "/lt/paslaugos/", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/komanda-aptaria-procesus.webp",
        alt: "Specialistai prie stalo aptaria įmonės darbo eigą",
        width: 640,
        height: 440,
      },
    },
    {
      type: "columns",
      tone: "gray",
      title: "Transportas, IT sistemos ir programavimas vienoje komandoje",
      items: [
        {
          title: "Transporto procesai",
          text: "Beveik 10 metų patirties transporto operacijų, planavimo ir procesų valdymo srityse.",
        },
        {
          title: "IT sistemos",
          text: "Diegiame TMS, jungiame ją su GPS ir apskaitos sistemomis, automatizuojame pasikartojančius darbus.",
        },
        {
          title: "Programavimas",
          text: "Daugiau nei 10 metų kuriame programinę įrangą krovinių vežimo įmonėms.",
        },
      ],
    },
    {
      type: "team",
      tone: "white",
      title: "Komanda",
      lead: "Su klientais bendrauja tie patys žmonės, kurie kuria ir diegia sistemą.",
      people: [
        {
          name: "Mindaugas Banaitis",
          role: "Vadovas, produkto kryptis",
          text: "Atsako už produkto kryptį, sistemos vystymą ir diegimą klientams.",
          image: {
            src: "/images/mindaugas-banaitis.webp",
            alt: "Mindaugas Banaitis",
            width: 140,
            height: 156,
          },
        },
        {
          name: "Andrius Juknevičius",
          role: "Transporto procesai ir konsultavimas",
          text: "Analizuoja transporto įmonių procesus, konsultuoja klientus ir padeda sutarti, ką keisti pirmiausia.",
          initials: "AJ",
        },
        {
          name: "Vadim Kravčiuk",
          role: "Vyresnysis programuotojas",
          text: "Kuria sistemos serverinę dalį.",
          image: { src: "/images/vadim-kravciuk.webp", alt: "Vadim Kravčiuk", width: 140, height: 156 },
        },
        {
          name: "Oleh Lytovchenko",
          role: "UX ir sąsajų kūrimas",
          text: "Rūpinasi, kad kasdieniai langai būtų aiškūs ir patogūs.",
          image: {
            src: "/images/oleh-lytovchenko.webp",
            alt: "Oleh Lytovchenko",
            width: 140,
            height: 156,
          },
        },
      ],
    },
    {
      type: "columns",
      tone: "dark",
      title: "Kaip dirbame su klientais",
      items: [
        {
          title: "Pradedame nuo jūsų darbo",
          text: "Pirmiausia išsiaiškiname, kaip dirbate dabar, ir tik tada siūlome sprendimą.",
        },
        {
          title: "Siūlome sprendimus pagal jūsų poreikius",
          text: "Įvertiname, ko reikia jūsų veiklai. Kartais pakanka pakeisti darbo tvarką ar geriau išnaudoti turimą sistemą.",
        },
        {
          title: "Keičiame etapais",
          text: "Kartu sutariame, kas svarbiausia dabar, o kas gali palaukti.",
        },
      ],
    },
    {
      type: "cta",
      title: "Papasakokite apie savo įmonę",
      lead: "Aptarsime, kas šiandien užima daugiausia laiko ir nuo ko verta pradėti.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    },
  ],
};
