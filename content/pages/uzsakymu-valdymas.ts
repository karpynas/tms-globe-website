import { processScene } from "../scenes";
import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/uzsakymu-valdymas/",
  title: "Transporto užsakymų valdymo sistema | TMS Globe",
  description: "Kliento užsakymą registruojate vieną kartą, o iš jo sukuriate pervežimą, vežėjo sutartį ir sąskaitą. Pažiūrėkite demonstraciją.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Užsakymai" },
      ],
      title: "Transporto užsakymų valdymas vienoje vietoje",
      size: 54,
      lead: "Kliento užsakymą užregistruojate vieną kartą. Iš tų pačių duomenų sukuriate pervežimo užsakymą savo vilkikui arba samdomam vežėjui ir paruošiate sutartį.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: processScene("order"),
    },
    {
      type: "cards",
      tone: "white",
      title: "Kliento ir pervežimo užsakymai susieti",
      size: "large",
      lead: "Pervežimas kuriamas iš kliento užsakymo, todėl adresų, datų ir krovinio duomenų perrašyti nereikia.",
      items: [
        {
          tag: "Ką sutarėte su klientu",
          title: "Kliento užsakymas",
          text: "Pagrindiniai duomenys, kuriais remiasi visas tolesnis darbas.",
          points: [
            "Pakrovimo ir iškrovimo adresai, datos ir laikai",
            "Svoris, paletės, krovimo metrai, temperatūra",
            "Kaina, valiuta ir reikalingi dokumentai",
          ],
        },
        {
          tag: "Kas ir kuo veža",
          title: "Pervežimo užsakymas",
          text: "Čia nurodote, kas veš krovinį, ir matote pervežimo sąnaudas.",
          points: [
            "Savo vilkikas su puspriekabe arba samdomas vežėjas",
            "Keli tos pačios rūšies kroviniai viename reise",
            "Vežėjo sutartis PDF formatu lietuvių, anglų, lenkų arba rusų kalba",
          ],
        },
      ],
      columns: 2,
    },
    {
      type: "media",
      tone: "dark",
      reverse: true,
      title: "Maršrutas ir preliminari savikaina",
      paragraphs: [
        "Pervežimo užsakyme matote maršrutą, atstumą, važiavimo laiką ir preliminarius kelių mokesčius pagal šalis. Pagal jūsų įmonės įkainius apskaičiuojama preliminari savikaina.",
      ],
      note: "Tai išankstinis vertinimas. Tikrosios kuro, kelių ir kitos išlaidos suvedamos vėliau.",
      link: { label: "Kaip skaičiuojamas reiso rezultatas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
      media: {
        kind: "image",
        src: "/images/ekranas-reiso-marsrutas.webp",
        alt: "Pervežimo užsakymo maršrutas žemėlapyje, atstumas, važiavimo laikas ir kelių mokesčiai pagal šalis",
        width: 760,
        height: 489,
        phone: { width: 600, height: 386 },
        caption: "Pervežimo užsakymo maršrutas. Žemėlapis © Esri",
      },
      mediaWidth: 760,
    },
    {
      type: "statuses",
      tone: "white",
      title: "Pervežimų būsenos viename sąraše",
      lead: "Visi vadybininkai mato, kas veža krovinį ir kokia pervežimo būsena. Įkėlus CMR, užsakymas pažymimas baigtu.",
      statuses: [
        { label: "Suplanuotas", color: "#84adff" },
        { label: "Išsiųstas", color: "#0d1666", light: true },
        { label: "Patvirtintas", color: "#94adff" },
        { label: "Pakrautas", color: "#ead252" },
        { label: "Iškrautas", color: "#e59c46" },
        { label: "Baigtas", color: "#29c581" },
      ],
      image: {
        src: "/images/ekranas-pervezimai.webp",
        alt: "TMS Globe pervežimo užsakymų sąrašas su būsenomis",
        width: 1312,
        height: 614,
        caption: "Pervežimo užsakymų sąrašas",
      },
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      title: "Kaip užregistruojamas užsakymas",
      paragraphs: [
        "Pasirenkate klientą, adresus iš savo adresų knygos ir nurodote krovinį. Pasikartojančio užsakymo nevedate iš naujo – nukopijuojate ankstesnį.",
      ],
      points: [
        "Atskiros formos tentiniams, konteineriniams ir automobilių kroviniams",
        "Paieška ir filtrai pagal klientą, datą, šalį ar būseną",
        "Žymos, kuriomis užsakymus suskirstote pagal savo tvarką",
      ],
      media: {
        kind: "video",
        id: "md4pDJVtiWw",
        title: "Užsakymų valdymas",
        caption: "Užsakymų valdymo demonstracija · 9 min. 35 s",
      },
      mediaWidth: 720,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galima sujungti kelis klientų užsakymus į vieną reisą?",
          answer: "Taip, jei jų krovinio rūšis ta pati. Svoris, paletės ir krovimo metrai susumuojami. Konteinerių užsakymai nejungiami.",
        },
        {
          question: "Kaip registruoti krovinį, kuris kelyje perkraunamas?",
          answer: "Vienam kliento užsakymui kuriamas vienas pervežimo užsakymas. Jei krovinį perkraunate ar keičiate puspriekabes, demonstracijoje parodysime, kaip tai registruoti.",
        },
        {
          question: "Kaip sukuriamas naujas užsakymas?",
          answer: "Užpildote formą, nukopijuojate ankstesnį užsakymą arba naudojate AI nuskaitymą iš kliento atsiųsto dokumento. Kaip perkelti jau turimus užsakymus, aptariame prieš diegimą.",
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
          title: "Klientai ir dokumentai",
          text: "Kontaktai, sutartys, CMR ir kiti failai",
          href: "/lt/tms-sistema/klientai-ir-dokumentai/",
        },
        {
          title: "AI užsakymų nuskaitymas",
          text: "Kaip iš dokumento paruošiami užsakymo laukai",
          href: "/lt/ai/uzsakymu-nuskaitymas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite užsakymo kelią sistemoje",
      lead: "Demonstracijoje pereisime vieną užsakymą nuo gavimo iki vežėjo sutarties.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
