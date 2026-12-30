import { processScene } from "../scenes";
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
        kind: "photoScreen",
        side: "right",
        src: "/images/vilkikas-kelyje-diena.webp",
        alt: "Vilkikas su puspriekabe važiuoja greitkeliu dieną",
        width: 640,
        height: 418,
        screen: {
          src: "/images/ekranas-vilkiko-eilute.webp",
          alt: "TMS Globe kalendoriaus eilutė: vilkikas, vairuotojas, suplanuoti remontai ir užsakymas",
          width: 603,
          height: 213,
        },
      },
    },
    {
      type: "steps",
      tone: "white",
      title: "Planas pagal vilkikų užimtumą",
      lead: "Kalendoriuje matote, kur ir kada dirba kiekvienas vilkikas, todėl lengviau suplanuoti kitą krovinį ir išvengti prastovų.",
      items: [
        {
          title: "Randate laisvą vilkiką",
          text: "Matote, kada ir kur vilkikas baigia dabartinį reisą.",
        },
        {
          title: "Perduodate reisą",
          text: "Vairuotojas adresus gauna per jūsų GPS sistemą, jei ji susieta su TMS Globe.",
        },
        {
          title: "Sekate vykdymą",
          text: "Vilkiko vieta ir sustojimų būsenos matomos šalia plano.",
        },
      ],
      image: {
        src: "/images/ekranas-kalendorius-platus.webp",
        alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
        width: 1312,
        height: 530,
        caption: "Vilkikų užimtumas kalendoriuje",
      },
      link: {
        label: "Kaip veikia planavimo kalendorius",
        href: "/lt/tms-sistema/transporto-planavimas/",
      },
    },
    {
      type: "rows",
      tone: "gray",
      title: "Parkas, vairuotojai ir remontai",
      lead: "Terminai ir suplanuoti darbai matomi iš anksto, dar planuojant reisus.",
      items: [
        {
          title: "Apžiūros ir draudimas",
          text: "Datas laikote vilkiko kortelėje, o atsakingas žmogus gauna priminimą.",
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
          text: "Priminimas ateina iš anksto, todėl dokumentą spėjate atnaujinti iki reiso.",
          link: { label: "Vairuotojų valdymas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
        },
        {
          title: "Komandiruotės",
          text: "Įsakymai ir išvykos dienos susieti su vairuotoju ir vilkiku.",
        },
      ],
    },
    {
      type: "media",
      tone: "dark",
      title: "Reisų sąnaudų ir pelningumo kontrolė",
      paragraphs: [
        "Prieš reisą matote preliminarias sąnaudas pagal savo įkainius. Po reiso suvedate kuro, kelių ir remonto sumas iš tiekėjų sąskaitų.",
        "Reiso ataskaitoje vilkiko pajamos ir išlaidos matomos kartu.",
      ],
      link: { label: "Kaip skaičiuojamas reiso pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
      media: processScene("profit"),
      mediaWidth: 820,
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
          answer: "GPS sistema parodo vilkiko vietą ir judėjimą. TMS Globe skirta pačiam pervežimui valdyti: užsakymams, reisų planui, dokumentams, sąskaitoms ir išlaidoms. Sujungus abi sistemas, vilkiko vieta matoma planavimo kalendoriuje.",
        },
        {
          question: "Nuo ko pradėti, jei turime tik kelis vilkikus?",
          answer: "Galite pradėti nuo užsakymų, planavimo ir išlaidų, o kitus modulius įjungti tada, kai jų prireiks.",
        },
        {
          question: "Ar dalį krovinių galima perduoti kitiems vežėjams?",
          answer: "Taip. Kliento užsakymą priskiriate savo vilkikui arba perduodate samdomam vežėjui. Abu pervežimus matote toje pačioje sistemoje.",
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
      title: "Pamatykite TMS Globe savo įmonei",
      lead: "Pasakykite, kiek vilkikų turite ir kaip gaunate krovinius. Parodysime jums svarbias dalis.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
    },
  ],
};
