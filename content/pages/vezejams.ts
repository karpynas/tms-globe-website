import type { Page } from "../types";

export const page: Page = {
  path: "/lt/sprendimai/vezejams/",
  title: "TMS sistema vežėjams: planas, parkas ir reisai | TMS Globe",
  description: "Transporto valdymo sistema vežėjams su savo vilkikais: laisvi vilkikai, remontai, vairuotojų dokumentai ir tikros reiso išlaidos vienoje vietoje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Vežėjams" }],
      title: "Transporto valdymo sistema vežėjams",
      size: 48,
      lead: "Planuokite reisus, prižiūrėkite vilkikus ir vairuotojų dokumentus, kontroliuokite išlaidas vienoje sistemoje.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
      media: {
        kind: "photoFacts",
        side: "right",
        src: "/images/vilkikas-kelyje-diena.webp",
        alt: "Vilkikas su puspriekabe važiuoja greitkeliu dieną",
        width: 640,
        height: 418,
        facts: {
          rows: [
            { label: "Vieta", value: "Poznanė, 14:20" },
            { label: "Laisvas nuo", value: "Sausio 14 d.", accent: "blue" },
            { label: "Servisas", value: "Sausio 16 d." },
            { label: "Techninė apžiūra", value: "Vasario 2 d." },
          ],
          icon: "fleet",
          title: "Vilkikas FHG445",
        },
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
    },
    {
      type: "steps",
      tone: "white",
      title: "Reisas nuo laisvo vilkiko iki rezultato",
      lead: "Vadybininkas, parko vadovas ir finansų specialistas dirba su tais pačiais duomenimis.",
      items: [
        {
          title: "Randate laisvą vilkiką",
          text: "Kalendoriuje matote, kur ir kada kiekvienas vilkikas baigia dabartinį reisą.",
        },
        {
          title: "Perduodate reisą",
          text: "Vairuotojas adresus gauna per jūsų GPS sistemą, jei ji susieta su TMS Globe.",
        },
        {
          title: "Sekate vykdymą",
          text: "Vilkiko vieta ir sustojimų būsenos matomos šalia plano.",
        },
        {
          title: "Suskaičiuojate",
          text: "Suvedus kuro, kelių ir remonto išlaidas, matyti, ką reisas paliko įmonei.",
        },
      ],
      image: {
        src: "/images/planavimo-kalendorius-fragmentas3.webp",
        alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
        width: 1312,
        height: 520,
        caption: "Vilkikų užimtumas kalendoriuje. Demonstraciniai duomenys",
      },
      link: {
        label: "Kaip veikia planavimo kalendorius",
        href: "/lt/tms-sistema/transporto-planavimas/",
      },
    },
    {
      type: "rows",
      tone: "gray",
      title: "Ar vilkikas ir vairuotojas pasiruošę kitam reisui?",
      lead: "Pasibaigusi apžiūra ar suplanuotas servisas turi paaiškėti planuojant, o ne išvykimo rytą.",
      items: [
        {
          title: "Apžiūros ir draudimas",
          text: "Apie artėjančią datą sistema primena el. paštu likus 30, 7 ir 1 dienai.",
          link: {
            label: "Transporto parko valdymas",
            href: "/lt/tms-sistema/transporto-parko-valdymas/",
          },
        },
        {
          title: "Remontai",
          text: "Suplanuotas darbas matomas prie vilkiko kalendoriuje, todėl tai dienai reisas neskiriamas.",
          link: { label: "Remontų valdymas", href: "/lt/tms-sistema/remontu-valdymas/" },
        },
        {
          title: "Vairuotojo dokumentai",
          text: "Priminimai apie besibaigiančius dokumentus ateina likus 60, 30 ir 7 dienoms.",
          link: { label: "Vairuotojų valdymas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
        },
        {
          title: "Komandiruotės",
          text: "Įsakymą parengiate PDF formatu, o išvykos dienos lieka prie vairuotojo ir vilkiko.",
        },
      ],
    },
    {
      type: "media",
      tone: "dark",
      title: "Reiso sąnaudų ir pelningumo kontrolė",
      paragraphs: [
        "Prieš reisą matote preliminarias sąnaudas pagal savo įkainius. Po reiso suvedate tikras sumas iš tiekėjų sąskaitų.",
        "Reiso ataskaitoje vilkiko pajamos ir išlaidos matomos kartu.",
      ],
      link: {
        label: "Kaip skaičiuojamas reiso pelningumas",
        href: "/lt/tms-sistema/finansai-ir-pelningumas/",
      },
      media: {
        kind: "facts",
        compact: true,
        rows: [
          { label: "Pajamos", value: "Įvykdyti užsakymai" },
          { label: "Kuras ir kelių mokesčiai", value: "Tiekėjo sąskaita" },
          { label: "Stovėjimas", value: "Pirkimai" },
          { label: "Remontas", value: "Serviso sąskaita" },
          { label: "Vairuotojo atlyginimas", value: "Įrašoma ataskaitai" },
          { label: "Rezultatas", value: "Reiso ataskaita", accent: "blue" },
        ],
        icon: "invoices",
        title: "Iš kur atsiranda reiso skaičiai",
      },
      mediaWidth: 640,
    },
    {
      type: "cards",
      tone: "white",
      title: "Nuo ko pradėti, priklauso nuo to, kaip gaunate krovinius",
      size: "large",
      items: [
        {
          title: "Krovinių ieškote patys",
          text: "Jums svarbi visa grandinė: nuo kliento užsakymo iki apmokėtos sąskaitos.",
          points: [
            "Klientų užsakymai ir jų būsenos",
            "Sąskaitos klientams ir vėluojantys mokėjimai",
            "Kiekvieno užsakymo pajamos ir sąnaudos",
          ],
          link: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
        },
        {
          title: "Vilkikus užkrauna ekspeditoriai",
          text: "Jums svarbiau, kad technika ir žmonės būtų pasiruošę, o sąnaudos – aiškios.",
          points: [
            "Laisvos vilkikų dienos",
            "Remontai, apžiūros ir vairuotojų dokumentai",
            "Tikros reiso išlaidos",
          ],
          link: {
            label: "Transporto parko valdymas",
            href: "/lt/tms-sistema/transporto-parko-valdymas/",
          },
        },
      ],
      columns: 2,
      footnote: "Dirbate abiem būdais? Visi reisai planuojami tame pačiame kalendoriuje.",
    },
    {
      type: "quote",
      tone: "gray",
      quote: "„Labiausiai vertiname integracijas su kitomis sistemomis, tokiomis kaip Loctracker ir Rivilė.“",
      name: "Arnoldas Telmentas",
      company: "Telmento Transportas, UAB",
      link: { label: "GPS ir apskaitos integracijos", href: "/lt/integracijos/" },
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Turime GPS sistemą. Kam dar reikia TMS?",
          answer: "GPS rodo, kur yra vilkikas. TMS valdo tai, dėl ko jis važiuoja: užsakymą, planą, remontus, sąskaitas ir reiso rezultatą. LocTracker, Fleethand ir FleetMaster duomenis TMS Globe gauna tiesiogiai.",
        },
        {
          question: "Turime vos kelis vilkikus. Ar verta?",
          answer: "Verta, jei informacija jau išsiskaidžiusi per lenteles ir laiškus. Pradėti galima nuo planavimo ir išlaidų.",
        },
        {
          question: "Ar sistema padės rasti krovinių?",
          answer: "Krovinių biržos ji nepakeičia. Ji padeda suplanuoti ir įvykdyti tai, ką jau turite.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Ekspeditoriams",
          text: "Jei dalį krovinių perduodate kitiems vežėjams",
          href: "/lt/sprendimai/ekspeditoriams/",
        },
        {
          title: "Reiso pelningumas",
          text: "Straipsnis: ką įtraukti į reiso sąnaudas",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
        {
          title: "Diegimas",
          text: "Kaip perkeliami parko ir klientų duomenys",
          href: "/lt/paslaugos/diegimas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Parodykime sistemą pagal jūsų reisus",
      lead: "Pasakykite, kiek vilkikų turite ir kaip gaunate krovinius. Rodysime tik jums svarbias dalis.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
    },
  ],
};
