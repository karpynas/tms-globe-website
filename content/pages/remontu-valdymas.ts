import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/remontu-valdymas/",
  title: "Vilkikų remontų valdymas ir istorija | TMS Globe",
  description: "Užfiksuokite gedimą, suplanuokite servisą ir matykite, kas buvo remontuota ir kiek kainavo. Remontai matomi planavimo kalendoriuje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Remontai" },
      ],
      title: "Vilkikų remontų valdymas: poreikiai, planas ir istorija",
      size: 48,
      lead: "Užfiksuojate gedimą, suplanuojate servisą ir išsaugote, kas buvo padaryta ir kiek kainavo. Viskas prie konkretaus vilkiko ar puspriekabės.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "repairScene",
        scene: {
          label:
            "Remontų eiga TMS Globe sistemoje: užfiksuojamas gedimas, parenkamas servisas ir data, remontas matomas kalendoriuje, darbas pažymimas baigtu ir susiejamas su serviso sąskaita.",
          steps: [
            { name: "Gedimas", text: "Užfiksuojate gedimą ir nurodote svarbą." },
            { name: "Planas", text: "Parenkate servisą, datą ir laiką." },
            { name: "Kalendorius", text: "Remontas matomas kalendoriuje prie vilkiko." },
            { name: "Baigtas remontas", text: "Pažymite, kad remontas baigtas, ir įrašote kainą." },
            { name: "Sąskaita", text: "Remontą susiejate su serviso sąskaita." },
          ],
        },
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Suplanuoti ir baigti darbai viename lange",
      paragraphs: [
        "Užfiksuotas gedimas lieka tarp aktyvių darbų, kol jį suplanuojate ir užbaigiate. Baigti darbai sugrupuojami pagal mėnesius, todėl prieš naują remontą matote, kas jau buvo daryta.",
      ],
      points: [
        "Svarba: žema, vidutinė arba aukšta",
        "Servisas, planuojama data ir laikas",
        "Failai ir komentarai prie darbo",
        "Ta pati tvarka puspriekabėms",
      ],
      note: "Su dalimi GPS sistemų prie vilkiko remonto užfiksuojama ir rida.",
      media: {
        kind: "image",
        src: "/images/ekranas-remontai.webp",
        alt: "Vilkiko remontų langas: aktyvūs darbai su svarba, servisu ir data, žemiau – baigti darbai su kaina ir sąskaita",
        width: 760,
        height: 453,
        phone: { width: 760, height: 340 },
        caption: "Vilkiko aktyvūs ir baigti remontai",
      },
      mediaWidth: 760,
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      reverse: true,
      title: "Remonto registravimas ir planavimas",
      paragraphs: [
        "Įraše parodyta, kaip užregistruojamas gedimas, suplanuojamas servisas ir kur matoma remontų istorija. Suplanuotas darbas rodomas ir reisų kalendoriuje, todėl tą dieną vilkikui reisas neskiriamas.",
      ],
      link: {
        label: "Kaip remontas matomas planuojant reisus",
        href: "/lt/tms-sistema/transporto-planavimas/",
      },
      media: {
        kind: "video",
        id: "B2IZsPLt3nk",
        title: "Remontų planavimas ir istorija",
        caption: "Remontų modulio demonstracija · 2 min. 46 s",
      },
      mediaWidth: 720,
    },
    {
      type: "rows",
      tone: "white",
      title: "Remontų išlaidos",
      items: [
        {
          title: "Sąskaita prie darbo",
          text: "Serviso sąskaitą susiejate su konkrečiu remontu, todėl aišku, už ką mokėta.",
          link: { label: "Pirkimai ir išlaidos", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
        {
          title: "Remontų ataskaita",
          text: "Excel failas su baigtais vilkikų darbais pagal pasirinktą laikotarpį. Puspriekabių remontai matomi jų istorijoje.",
        },
        {
          title: "Reiso rezultatas",
          text: "Remonto išlaidos įtraukiamos ir į reiso ataskaitą, todėl matyti, kiek reisas kainavo iš tikrųjų.",
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip užregistruojamas vairuotojo praneštas gedimas?",
          answer: "Vairuotojas praneša įprastu būdu, o darbuotojas gedimą įrašo prie vilkiko ar puspriekabės ir nurodo jo svarbą. Įrašas lieka tarp aktyvių darbų, kol remontas užbaigiamas.",
        },
        {
          question: "Kaip sistemoje planuojama transporto techninė priežiūra?",
          answer: "Vilkiko ar puspriekabės kortelėje nurodote kito aptarnavimo datą, ir sistema apie ją iš anksto primena el. paštu. Suplanuotas servisas matomas reisų kalendoriuje.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Kaip organizuoti vilkikų remontus",
          text: "Praktinis straipsnis žinių centre",
          href: "/lt/ziniu-centras/kaip-organizuoti-vilkiku-remontus/",
        },
        {
          title: "Transporto parko valdymas",
          text: "Kortelės, galiojimo datos ir priminimai",
          href: "/lt/tms-sistema/transporto-parko-valdymas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite remontų modulį",
      lead: "Demonstracijoje parodysime kelią nuo užfiksuoto gedimo iki serviso sąskaitos.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
