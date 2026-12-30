import type { Page } from "../types";

export const page: Page = {
  path: "/lt/apie-mus/",
  title: "Apie TMS Globe: transporto valdymo sistemos kūrėjai",
  description: "TMS Globe – transporto valdymo sistema vežėjams ir ekspeditoriams. Kam ji skirta, kaip padedame įmonėms gerinti procesus ir kaip su mumis susisiekti.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Apie mus" }],
      title: "Kuriame transporto valdymo sistemą TMS Globe",
      size: 48,
      lead: "Ji sujungia užsakymus, planavimą, transporto parką, vairuotojus ir finansus. Taip pat padedame transporto įmonėms peržiūrėti procesus ir automatizuoti pasikartojantį darbą.",
      actions: [
        { label: "Susisiekti", href: "/lt/kontaktai/", variant: "primary" },
        { label: "Sistemos apžvalga", href: "/lt/tms-sistema/", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/komanda-aptaria-procesus.webp",
        alt: "Darbo eigos schema ant stalo, už lango stovi vilkikai",
        width: 640,
        height: 440,
      },
    },
    {
      type: "columns",
      tone: "gray",
      title: "Kam dirbame ir kuo padedame",
      items: [
        {
          title: "Vežėjams ir ekspeditoriams",
          text: "TMS Globe skirta įmonėms, kurios krovinius veža savo vilkikais, perduoda samdomiems vežėjams arba dirba abiem būdais.",
        },
        {
          title: "Nuo proceso iki sprendimo",
          text: "Įvertiname, kaip dirbate dabar, įdiegiame sistemą, sujungiame ją su GPS ir apskaitos programomis.",
        },
        {
          title: "Transporto ir programavimo patirtis",
          text: "Daugiau nei 10 metų kuriame programinę įrangą krovinių vežimo įmonėms. TMS Globe sukūrėme 2023 m.",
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
          title: "Siūlome tai, ko reikia",
          text: "Kartais pakanka pakeisti darbo tvarką ar geriau išnaudoti turimą sistemą.",
        },
        {
          title: "Keičiame etapais",
          text: "Kartu sutariame, kas svarbiausia dabar, o kas gali palaukti.",
        },
      ],
    },
    {
      type: "rows",
      tone: "white",
      title: "Narystė",
      items: [
        {
          logos: [{ src: "/images/logo-tia.webp", alt: "Transporto inovacijų asociacija", width: 170, height: 36 }],
          title: "Transporto inovacijų asociacija",
          text: "TMS Globe yra asociacijos narys nuo 2024 m.",
        },
      ],
    },
    {
      type: "cta",
      title: "Papasakokite apie savo įmonę",
      lead: "Aptarsime, kas šiandien užima daugiausia laiko ir nuo ko verta pradėti.",
      actions: [
        { label: "Aptarti poreikius", dialog: "needs", variant: "primary" },
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      ],
    },
  ],
};
