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
      type: "steps",
      tone: "white",
      title: "Vienas gedimas nuo pastabos iki sąskaitos",
      lead: "Vairuotojas paskambina dėl susidėvėjusių padangų. Kad skambutis nepasimestų, jis tampa įrašu sistemoje.",
      items: [
        {
          title: "Užfiksuojate",
          text: "Aprašote problemą ir nurodote svarbą: žemą, vidutinę ar aukštą.",
        },
        { title: "Suplanuojate", text: "Parenkate servisą, datą ir laiką." },
        {
          title: "Matote kalendoriuje",
          text: "Remontas rodomas prie vilkiko, todėl vadybininkas tai dienai neplanuoja reiso.",
        },
        { title: "Užbaigiate", text: "Įrašote kainą ir susiejate su serviso sąskaita." },
      ],
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      title: "Kaip registruojamas remontas",
      paragraphs: [
        "Vilkiko lange matote dvi dalis: aktyvius darbus, kuriuos dar reikia atlikti, ir jau baigtus.",
      ],
      points: [
        "Prie darbo galima prisegti failus ir palikti komentarą",
        "Ta pati tvarka tinka ir puspriekabėms",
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
      type: "media",
      tone: "dark",
      reverse: true,
      title: "Kada paskutinį kartą keitėme padangas?",
      paragraphs: [
        "Baigti darbai sugrupuoti pagal mėnesius: data, darbas, kiekis, kaina ir servisas. Prieš naują remontą matote, kas jau buvo daryta.",
      ],
      note: "Su dalimi GPS sistemų prie vilkiko remonto užfiksuojama ir rida.",
      media: {
        kind: "facts",
        rows: [
          { label: "2024-07-29 · Techninis aptarnavimas", value: "100,00 EUR" },
          { label: "2024-05-29 · Techninis aptarnavimas", value: "500,00 EUR" },
          { label: "2024-04-12 · Padangų keitimas", value: "620,00 EUR" },
          { label: "Servisas", value: "Servisas 1, Servisas 2", accent: "blue" },
        ],
        icon: "repairs",
        title: "Baigti darbai · FHG445",
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
      mediaWidth: 560,
    },
    {
      type: "rows",
      tone: "white",
      title: "Kiek iš tikrųjų kainuoja vilkiko priežiūra",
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
          question: "Ar vairuotojas gali pats pranešti apie gedimą sistemoje?",
          answer: "Šiuo metu ne. Vairuotojas praneša įprastu būdu, o poreikį įveda biuro darbuotojas.",
        },
        {
          question: "Ar sistema primins apie techninį aptarnavimą?",
          answer: "Taip, pagal vilkiko ar puspriekabės kortelėje nurodytą datą.",
        },
        {
          question: "Ar sistema prognozuoja gedimus?",
          answer: "Ne. Ji padeda nepamesti užfiksuotų darbų, juos suplanuoti ir išsaugoti istoriją.",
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
      title: "Kur šiandien užrašote gedimus?",
      lead: "Demonstracijoje parodysime, kaip tie patys įrašai virstų planu ir istorija.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
