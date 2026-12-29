import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/finansai-ir-pelningumas/",
  title: "Transporto įmonės sąskaitos ir reisų pelningumas | TMS Globe",
  description: "Sąskaitos iš baigtų užsakymų, kuro, kelių ir remonto išlaidos, preliminarus ir faktinis reiso rezultatas vienoje sistemoje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Finansai ir pelningumas" },
      ],
      title: "Transporto įmonės sąskaitos, išlaidos ir reisų pelningumas",
      size: 48,
      lead: "Iš baigtų užsakymų išrašote sąskaitas, pirkimus priskiriate vilkikams ir matote, kiek reisas kainavo iš tikrųjų.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/saskaitu-sarasas-fragmentas.webp",
        alt: "TMS Globe pardavimo sąskaitų sąrašas",
        width: 820,
        height: 470,
        bleed: true,
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Klientas sumokėjo. O ar reisas uždirbo?",
      paragraphs: [
        "Pajamos matyti sąskaitose, kuras – tiekėjo faile, remontas – pašto dėžutėje. Kol viskas surenkama rankomis, kitas panašus reisas jau priimtas.",
        "TMS Globe pajamas ir išlaidas susieja su užsakymu, vilkiku ir laikotarpiu.",
      ],
    },
    {
      type: "media",
      tone: "gray",
      title: "Sąskaita iš baigtų užsakymų",
      paragraphs: [
        "Pažymite baigtus užsakymus, o sistema iš jų duomenų sukuria sąskaitą. Klientui ji išsiunčiama kartu su reiso dokumentais.",
      ],
      points: [
        "Keli tos pačios valiutos užsakymai vienoje sąskaitoje",
        "Kreditinės sąskaitos",
        "Praterminuotos dienos ir priminimas klientui vienu mygtuku",
      ],
      link: {
        label: "Kokie dokumentai siunčiami klientui",
        href: "/lt/tms-sistema/klientai-ir-dokumentai/",
      },
      media: {
        kind: "video",
        id: "ZN6ys9s9R_g",
        title: "Sąskaitos",
        caption: "Sąskaitų išrašymo demonstracija · 4 min. 24 s",
      },
      mediaWidth: 720,
    },
    {
      type: "media",
      id: "video",
      tone: "white",
      reverse: true,
      title: "Išlaidos priskiriamos ten, kur atsirado",
      paragraphs: [
        "Kuro, kelių, remonto ir vežėjų sąskaitas suvedate ranka arba įkeliate iš tiekėjo Excel ar CSV failo pagal parengtą šabloną.",
      ],
      points: [
        "Eilutės priskiriamos vilkikui, vežėjo sąskaita – pervežimo užsakymui",
        "Išlaidų rūšys ir buhalteriniai kodai",
        "Vežėjo sąskaitą galima palyginti su sutarta kaina",
      ],
      media: {
        kind: "video",
        id: "XDHwHM_OYpg",
        title: "Pirkimai",
        caption: "Pirkimų ir išlaidų demonstracija · 3 min. 36 s",
      },
      mediaWidth: 720,
    },
    {
      type: "videoPair",
      tone: "dark",
      title: "Preliminarus ir faktinis rezultatas – du skirtingi skaičiai",
      lead: "Pirmasis padeda greitai įvertinti užsakymus, antrasis parodo, kas liko suvedus tikras išlaidas.",
      items: [
        {
          id: "laTyoSeTLtc",
          title: "Pagrindinė ataskaita",
          tag: "Preliminarus",
          text: "Kliento kaina lyginama su planuotomis pervežimo sąnaudomis. Matote kiekvieną pasirinkto laikotarpio užsakymą.",
          caption: "Vaizdo įrašas · 8 min. 38 s",
        },
        {
          id: "r8T7qfr2Vo4",
          title: "Reiso ataskaita",
          tag: "Faktinis",
          text: "Surenkamos suvestos kuro, kelių, stovėjimo ir remonto išlaidos, vairuotojo atlyginimas ir įvykdyti užsakymai.",
          caption: "Vaizdo įrašas · 4 min. 54 s",
        },
      ],
    },
    {
      type: "report",
      tone: "gray",
      title: "Kaip atrodo vieno reiso ataskaita",
      lead: "Ataskaita suformuojama Excel formatu. Pavyzdyje – vienas vilkikas ir keturių savaičių laikotarpis.",
      report: {
        title: "Reiso ataskaita",
        period: "NAU356 · 2024-07-01 – 2024-07-28",
        groups: [
          {
            title: "Kuras",
            rows: [
              ["Užpilta", "3 056,04 l"],
              ["Reiso atstumas", "10 000 km"],
              ["Vid. sąnaudos", "31,06 l/100 km"],
            ],
            total: ["Išleista kurui", "4 200,28 EUR"],
            short: "Kuras",
          },
          {
            title: "Kelių ir kitos išlaidos",
            rows: [["Kelių mokesčiai", "310,95"], ["Paslaugos", "165,16"], ["Remontai", "100,00"]],
            total: ["Iš viso išlaidų", "576,11 EUR"],
            short: "Kelių ir kitos išlaidos",
          },
          {
            title: "Vairuotojas",
            rows: [["Dienų skaičius", "27"], ["Dienos darbo kaina", "80,00"]],
            total: ["Atlyginimas", "2 160,00 EUR"],
            short: "Vairuotojo atlyginimas",
          },
          {
            title: "Įvykdyti klientų užsakymai",
            rows: [["Kiekis", "11"], ["Krauti km", "7 500"]],
            total: ["Iš viso pajamų", "9 550,00 EUR"],
            short: "Įvykdyti klientų užsakymai",
          },
        ],
        note: "Pavyzdys pagal sistemos formuojamą Excel ataskaitą. Demonstraciniai duomenys.",
      },
      aside: {
        title: "Ką rodo šis pavyzdys",
        paragraphs: [
          "Pajamos už 11 užsakymų – 9 550,00 EUR. Visos suvestos išlaidos ir vairuotojo atlyginimas – 6 936,39 EUR.",
          "Skirtumas – 2 613,61 EUR. Iš jo dar reikia padengti bendras įmonės išlaidas, kurių reiso ataskaitoje nėra.",
        ],
        note: "Skaičiai demonstraciniai, tai nėra kliento rezultatas.",
        link: {
          label: "Kaip skaičiuoti reiso pelningumą",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
      },
    },
    {
      type: "rows",
      tone: "white",
      title: "Buhalterinė programa lieka ta pati",
      lead: "TMS Globe paruošia duomenis, o apskaitą tvarkote ten, kur iki šiol.",
      items: [
        {
          logos: [{ src: "/images/logo-rivile.webp", alt: "Rivilė", width: 71, height: 48 }],
          title: "Rivilė",
          text: "Klientai, sąskaitos ir pirkimai perduodami automatiškai, kai ši integracija įjungta jūsų įmonei.",
          link: { label: "Kas perduodama į Rivilę", href: "/lt/integracijos/" },
        },
        {
          logos: [{ src: "/images/logo-finvalda.webp", alt: "Finvalda", width: 46, height: 54 }, "B1"],
          title: "Finvalda ir B1",
          text: "Perduodamų duomenų apimtį suderiname prieš prijungdami.",
        },
        {
          logos: [{ src: "/images/logo-agnum.webp", alt: "Agnum", width: 107, height: 32 }],
          title: "Agnum",
          text: "Sąskaitas eksportuojate failu. Tai nėra tiesioginė integracija.",
        },
        { title: "Kitos programos", text: "Sąskaitų ir pirkimų duomenis galima eksportuoti." },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar pelną matysiu sistemos ekrane?",
          answer: "Kaina ir sąnaudos matomos prie užsakymo, o pelno skaičiavimas pateikiamas Excel ataskaitose. Jos atsiunčiamos el. paštu.",
        },
        {
          question: "Kokiomis kalbomis išrašomos sąskaitos?",
          answer: "Standartiniai PDF šablonai yra lietuvių ir anglų kalbomis. Dėl kitų kalbų ar savo šablono susitariama diegimo metu.",
        },
        {
          question: "Ar galima importuoti kuro sąskaitas?",
          answer: "Taip, Excel arba CSV failu. Kadangi tiekėjų failai skiriasi, importo šabloną jūsų tiekėjui parengiame mes.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Užsakymų valdymas",
          text: "Iš kur atsiranda sąskaitos ir savikainos duomenys",
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Remontų valdymas",
          text: "Kaip remonto sąskaita susiejama su darbu",
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        { title: "Kainodara", text: "Nuo ko priklauso TMS Globe kaina", href: "/lt/kainodara/" },
      ],
    },
    {
      type: "cta",
      title: "Suskaičiuokime vieną jūsų reisą",
      lead: "Demonstracijoje parodysime, kokių duomenų reikia ir kaip atrodo rezultatas.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
