import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/vairuotoju-valdymas/",
  title: "Vairuotojų komandiruotės ir dienpinigiai | TMS Globe",
  description: "Vairuotojų darbo ir poilsio laikas planuojant reisus, komandiruočių įsakymai PDF formatu, preliminarus dienpinigių skaičiavimas ir dokumentų datos.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Vairuotojai" },
      ],
      title: "Vairuotojų valdymas: komandiruotės ir dienpinigiai",
      size: 48,
      lead: "Vairuotojų darbo ir poilsio laikas, komandiruočių įsakymai, preliminarus dienpinigių skaičiavimas ir dokumentų datos – vienoje sistemoje su reisais ir vilkikais.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/ekranas-komandiruotes.webp",
        alt: "TMS Globe vairuotojų komandiruočių sąrašas su laikotarpiais, vilkikais ir PDF įsakymais",
        width: 914,
        height: 525,
        phone: { width: 700, height: 300 },
        bleed: true,
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Vairavimo ir poilsio laikas planuojant reisą",
      paragraphs: [
        "Kalendoriuje prie vilkiko matote vairuotojo darbo ir poilsio laiką, todėl lengviau įvertinti, ar jis spės iki iškrovimo.",
      ],
      points: [
        "Laikas iki privalomos pertraukos",
        "Likęs dienos ir savaitės vairavimo laikas",
        "Laikas, iki kurio turi prasidėti kasdienis poilsis",
      ],
      note: "Darbo ir poilsio laiko duomenys bei žinutės priklauso nuo prijungtos GPS sistemos.",
      extra: {
        title: "Žinutės vairuotojui",
        text: "Pasikeitus laikui ar adresui, vairuotojui parašote tiesiai iš planavimo kalendoriaus.",
      },
      media: {
        kind: "image",
        src: "/images/vairavimo-ir-poilsio-laikas.webp",
        alt: "Vairuotojo vairavimo ir poilsio laikas planavimo kalendoriuje",
        width: 480,
        height: 544,
        caption: "Vairuotojo darbo ir poilsio laikas kalendoriuje",
      },
      mediaWidth: 480,
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      reverse: true,
      title: "Komandiruotės įsakymas iš kelių laukų",
      paragraphs: [
        "Pasirenkate vairuotoją, vilkiką ir laikotarpį, o sistema parengia įsakymą PDF formatu. Kitam laikotarpiui komandiruotę galite pratęsti.",
      ],
      points: [
        "Lietuvių kalba arba kartu su anglų ar rusų kalba",
        "Vietos vadovo ir vairuotojo parašams",
        "Visi įsakymai lieka komandiruočių sąraše",
      ],
      link: { label: "Kaip apskaičiuojamas reiso rezultatas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
      media: {
        kind: "video",
        id: "cLZO9pZ4Q38",
        title: "Komandiruotės",
        caption: "Komandiruočių modulio demonstracija · 2 min. 19 s",
      },
      mediaWidth: 720,
    },
    {
      type: "steps",
      tone: "dark",
      title: "Preliminarus dienpinigių skaičiavimas",
      lead: "Naudojant palaikomą GPS sistemą, dienų pagal šalis nereikia suvesti rankiniu būdu.",
      items: [
        {
          title: "Dienos pagal šalis",
          text: "GPS duomenys parodo, kurioje šalyje vairuotojas buvo.",
        },
        {
          title: "Normos ir koeficientas",
          text: "Pritaikoma šalies norma ir jūsų įmonei nustatytas koeficientas.",
        },
        { title: "Skaičiavimas PDF", text: "Gaunate suvestinę pagal mėnesį ir šalį." },
      ],
      footnote: "Skaičiavimas yra pagalbinis. Prieš išmokėjimą normas ir sumas turi patikrinti jūsų apskaita pagal tuo metu galiojančius teisės aktus.",
    },
    {
      type: "media",
      tone: "white",
      reverse: true,
      title: "Vairuotojo dokumentų galiojimas",
      paragraphs: [
        "Vairuotojo kortelėje nurodote dokumentų galiojimo datas, o sistema apie artėjančią jų pabaigą iš anksto primena el. paštu.",
      ],
      points: [
        "Pasas ar tapatybės kortelė, leidimas gyventi, Jungtinės Karalystės viza",
        "Vairuotojo pažymėjimas, 95 kodas, ADR, tachografo kortelė",
        "A1, IMI deklaracija, vairuotojo liudijimas, Europos sveikatos draudimo kortelė",
        "Medicininė pažyma ir darbų saugos mokymai",
      ],
      note: "Kada ir kas gaus priminimus, nustatome diegimo metu.",
      extra: {
        title: "Darbo istorija ir failai",
        text: "Prie vairuotojo matote darbo, atostogų, ligos ir neatvykimų datas, darbo dokumentus ir tachografo bylas.",
      },
      media: {
        kind: "image",
        src: "/images/ekranas-vairuotojo-datos.webp",
        alt: "Vairuotojo kortelė: paso, vairuotojo pažymėjimo, ADR, vizos, tachografo kortelės, 95 kodo ir A1 pažymos galiojimo datos",
        width: 600,
        height: 503,
        phone: { width: 440, height: 368, x: 14 },
        caption: "Vairuotojo kortelės datos",
      },
      mediaWidth: 600,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip vairuotojui pranešti apie pasikeitusį reisą?",
          answer: "Vairuotojui parašote iš planavimo kalendoriaus, o pats reisas perduodamas į jo GPS įrenginį. Kurios galimybės veiks jūsų įmonėje, priklauso nuo prijungtos GPS sistemos.",
        },
        {
          question: "Kokia GPS sistema tinka dienpinigiams skaičiuoti?",
          answer: "Tokia, kuri perduoda vilkiko buvimo šalis. Ar jūsų sistema tinka, patikriname prieš įjungdami.",
        },
        {
          question: "Kaip pasirašomas komandiruotės įsakymas?",
          answer: "Sistema parengia PDF dokumentą su vietomis vadovo ir vairuotojo parašams. Jį pasirašote savo įmonėje įprastu būdu.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Transporto planavimas",
          text: "Vilkikų užimtumas ir reisai kalendoriuje",
          href: "/lt/tms-sistema/transporto-planavimas/",
        },
        {
          title: "Transporto parko valdymas",
          text: "Kortelės, galiojimo datos ir priminimai",
          href: "/lt/tms-sistema/transporto-parko-valdymas/",
        },
        {
          title: "Integracijos",
          text: "Kokius duomenis perduoda GPS ir apskaitos sistemos",
          href: "/lt/integracijos/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite vairuotojų modulį",
      lead: "Demonstracijoje parodysime komandiruotės įsakymą, dienų skaičiavimą ir reiso ataskaitą.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
