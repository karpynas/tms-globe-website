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
      lead: "Kiekvienas vilkikas ir puspriekabė turi savo kortelę su duomenimis, dokumentais ir galiojimo datomis. Artėjanti techninė apžiūra sąraše pažymima raudonai.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
      media: {
        kind: "image",
        src: "/images/ekranas-vilkiku-sarasas.webp",
        alt: "TMS Globe vilkikų sąrašas: artėjanti techninės apžiūros data pažymėta raudonai",
        width: 796,
        height: 458,
        phone: { width: 640, height: 300 },
        bleed: true,
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Apžiūrų, draudimo ir patikrų datos",
      paragraphs: [
        "Vilkiko ir puspriekabės kortelėje nurodote dokumentų ir patikrų datas. Prieš terminą atsakingam žmogui išsiunčiamas priminimas el. paštu.",
      ],
      points: [
        "Registracijos pažymėjimas, draudimas ir techninė apžiūra",
        "Saugumo patikra ir techninis aptarnavimas",
        "Vilkikams – tachografo kalibravimas, puspriekabėms – XL sertifikatas",
        "Priminimai likus 30, 7 ir 1 dienai",
      ],
      note: "Kas gaus priminimus, nustatome diegimo metu.",
      media: {
        kind: "image",
        src: "/images/ekranas-vilkiko-datos.webp",
        alt: "Vilkiko kortelė: registracijos pažymėjimo, draudimo, techninės apžiūros, saugumo patikros, tachografo ir aptarnavimo datos",
        width: 640,
        height: 480,
        phone: { width: 440, height: 330, x: 14 },
        caption: "Vilkiko kortelės datos",
      },
      mediaWidth: 640,
    },
    {
      type: "media",
      tone: "gray",
      reverse: true,
      title: "Vilkikas, puspriekabė ir vairuotojas – vienas junginys",
      paragraphs: [
        "Perkabinus puspriekabę ar pakeitus vairuotoją, sukuriate naują transporto junginį. Planavimo kalendoriuje iš karto matyti, kas su kuo važiuoja, o ankstesni junginiai lieka istorijoje.",
      ],
      link: { label: "Kaip junginiai matomi kalendoriuje", href: "/lt/tms-sistema/transporto-planavimas/" },
      media: {
        kind: "image",
        src: "/images/ekranas-junginiai.webp",
        alt: "Transporto junginių sąrašas: vilkikas, puspriekabė, vairuotojas ir kelionės pradžia",
        width: 720,
        height: 277,
        phone: { width: 640, height: 246 },
        caption: "Transporto junginių sąrašas",
      },
      mediaWidth: 720,
    },
    {
      type: "rows",
      tone: "white",
      title: "Kita informacija transporto kortelėje",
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
          answer: "Ne. Vilkiko sekimas lieka jūsų GPS sistemoje. TMS Globe iš jos gauna vilkiko vietą, o su dalimi sistemų – ir ridą remonto metu.",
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
          text: "Gedimai, planuojami darbai ir išlaidos",
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        {
          title: "Vairuotojų valdymas",
          text: "Darbo laikas, komandiruotės ir dokumentai",
          href: "/lt/tms-sistema/vairuotoju-valdymas/",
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
      title: "Pamatykite transporto parką sistemoje",
      lead: "Demonstracijoje parodysime, kaip atrodytų jūsų vilkikų ir puspriekabių duomenys.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
