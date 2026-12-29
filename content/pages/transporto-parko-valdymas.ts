import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/transporto-parko-valdymas/",
  title: "Transporto parko valdymas: vilkikai ir puspriekabės | TMS Globe",
  description: "Vilkikų ir puspriekabių kortelės, draudimų ir apžiūrų datos, priminimai el. paštu ir transporto junginiai vienoje sistemoje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Transporto parkas" },
      ],
      title: "Transporto parko valdymas: vilkikai ir puspriekabės",
      size: 48,
      lead: "Kiekvienas vilkikas ir puspriekabė turi savo kortelę su duomenimis, dokumentais ir galiojimo datomis. Matote, kas netrukus baigiasi ir kas su kuo važiuoja.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
      media: {
        kind: "facts",
        rows: [
          { label: "Registracijos pažymėjimas", value: "2027-06-14" },
          { label: "Draudimas", value: "2027-05-21" },
          { label: "Techninė apžiūra", value: "Liko 9 dienos", accent: "red" },
          { label: "Tachografo kalibravimas", value: "2027-12-15" },
          { label: "Junginys", value: "FHG445 / OS 971", accent: "blue" },
        ],
        icon: "fleet",
        title: "Vilkikas FHG445",
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Draudimas baigėsi penktadienį, o pastebėjote pirmadienį",
      paragraphs: [
        "Datos Excel lentelėje padeda tik tada, kai kas nors ją atsidaro.",
        "TMS Globe parko sąraše artėjanti apžiūra pažymima raudonai, o atsakingam žmogui iš anksto išsiunčiamas priminimas el. paštu.",
      ],
    },
    {
      type: "table",
      widths: [480, 360, 408],
      tone: "gray",
      title: "Kurias datas galite sekti",
      columns: ["Data", "Vilkikas", "Puspriekabė"],
      rows: [
        { title: "Registracijos pažymėjimas", cells: ["Taip", "Taip"] },
        { title: "Draudimas", cells: ["Taip", "Taip"] },
        { title: "Techninė apžiūra", cells: ["Taip", "Taip"] },
        { title: "Saugumo patikra", cells: ["Taip", "Taip"] },
        { title: "Techninis aptarnavimas", cells: ["Taip", "Taip"] },
        { title: "Tachografo kalibravimas", cells: ["Taip", "Netaikoma"] },
        { title: "XL sertifikatas", cells: ["Netaikoma", "Taip"] },
      ],
      note: "Priminimai siunčiami el. paštu likus 30, 7 ir 1 dienai. Kas juos gaus, nustatome diegimo metu.",
    },
    {
      type: "media",
      tone: "dark",
      title: "Vilkikas, puspriekabė ir vairuotojas – vienas junginys",
      paragraphs: [
        "Perkabinus puspriekabę ar pakeitus vairuotoją, sukuriate naują junginį. Planavimo kalendoriuje iš karto matyti, kas su kuo važiuoja.",
        "Ankstesni junginiai lieka sąraše kaip neaktyvūs.",
      ],
      link: {
        label: "Kaip junginiai matomi kalendoriuje",
        href: "/lt/tms-sistema/transporto-planavimas/",
      },
      media: {
        kind: "chain",
        items: [
          { icon: "fleet", title: "FHG445", text: "Vilkikas" },
          { icon: "orders", title: "OS 971", text: "Puspriekabė" },
          { icon: "user", title: "Vairuotojas 1", text: "Dirba nuo 2027-01-04" },
        ],
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
      mediaWidth: 560,
    },
    {
      type: "rows",
      tone: "white",
      title: "Kas dar laikoma kortelėje",
      lead: "Kad informacijos nereikėtų ieškoti segtuvuose ir kolegų pašte.",
      items: [
        {
          title: "Techniniai duomenys",
          text: "Modelis, VIN kodas, Euro klasė, parametrai, atsakingas vadybininkas ir pastabos.",
        },
        {
          title: "Failai",
          text: "Transporto dokumentai, tachografo ir kortelių bylos prie konkretaus vilkiko.",
        },
        {
          title: "Įranga",
          text: "Kuro kortelės, planšetės ir telefonai: kam priskirta ir iki kada galioja.",
        },
        {
          title: "Būsena",
          text: "Eksploatuojamas, remontuojamas arba grąžintas. Sąrašą filtruojate pagal būseną ir parametrus.",
        },
      ],
    },
    {
      type: "cards",
      tone: "gray",
      title: "Ką įvedate patys, o kas ateina iš GPS",
      size: "large",
      items: [
        {
          title: "Įvedate TMS Globe",
          text: "Duomenys, kurių GPS sistema nežino.",
          points: [
            "Dokumentai ir galiojimo datos",
            "Transporto junginiai ir įranga",
            "Remontų poreikiai ir istorija",
          ],
        },
        {
          title: "Gaunama iš GPS sistemos",
          text: "Jei prijungta palaikoma GPS sistema.",
          points: [
            "Paskutinė vilkiko vieta planavimo kalendoriuje",
            "Su dalimi sistemų – rida remonto metu",
          ],
          link: { label: "Palaikomos GPS sistemos", href: "/lt/integracijos/" },
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galima įkelti turimą parko sąrašą?",
          answer: "Taip. Vilkikų ir puspriekabių sąrašą iš Excel failo įkeliame diegimo metu.",
        },
        {
          question: "Ar galima vesti samdomų vežėjų vilkikus?",
          answer: "Taip. Vilkiko kortelėje nurodomas vežėjas, todėl savo ir partnerių transportą galima atskirti.",
        },
        {
          question: "Ar TMS Globe pakeičia GPS sistemą?",
          answer: "Ne. Vilkiko sekimas lieka jūsų GPS sistemoje, o TMS Globe naudoja jos perduodamus duomenis.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Remontų valdymas",
          text: "Poreikiai, planuojami darbai ir išlaidos",
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        {
          title: "Vairuotojų valdymas",
          text: "Vairuotojų dokumentai ir komandiruotės",
          href: "/lt/tms-sistema/vairuotoju-valdymas/",
        },
        {
          title: "Diegimas",
          text: "Kaip perkeliamas turimas parko sąrašas",
          href: "/lt/paslaugos/diegimas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Atsineškite savo parko lentelę",
      lead: "Demonstracijoje parodysime, kaip jos duomenys atrodytų TMS Globe.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
