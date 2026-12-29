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
      media: {
        kind: "image",
        src: "/images/uzsakymu-sarasas-fragmentas3.webp",
        alt: "TMS Globe užsakymų sąrašas su datomis, maršrutais ir būsenomis",
        width: 820,
        height: 470,
        bleed: true,
      },
    },
    {
      type: "cards",
      tone: "white",
      title: "Vienas krovinys – du susieti užsakymai",
      size: "large",
      lead: "Kai kliento laiškas, lentelė ir vežėjo sutartis yra atskirai, adresas ar kaina perrašomi kelis kartus. TMS Globe juos susieja.",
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
          text: "Sukuriamas iš kliento užsakymo, todėl adresų ir krovinio iš naujo nevedate.",
          points: [
            "Savo vilkikas su puspriekabe arba samdomas vežėjas",
            "Keli tos pačios rūšies kroviniai viename reise",
            "Sąnaudos, vykdymo būsena ir vežėjo sutartis",
          ],
        },
      ],
      columns: 2,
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
      type: "media",
      tone: "dark",
      reverse: true,
      title: "Prieš priimdami krovinį matote maršrutą ir preliminarią savikainą",
      paragraphs: [
        "Žemėlapis parodo atstumą ir važiavimo laiką. Pervežimo užsakyme matote ir preliminarius kelių mokesčius, o pagal jūsų įmonės įkainius – preliminarią savikainą.",
      ],
      note: "Tai išankstinis vertinimas. Tikrosios kuro, kelių ir kitos išlaidos suvedamos vėliau.",
      link: {
        label: "Kaip skaičiuojamas reiso rezultatas",
        href: "/lt/tms-sistema/finansai-ir-pelningumas/",
      },
      media: {
        kind: "image",
        src: "/images/uzsakymo-marsrutas.webp",
        alt: "Pervežimo užsakymo maršrutas žemėlapyje ir sąnaudų laukai",
        width: 720,
        height: 364,
        caption: "Pervežimo užsakymo maršrutas ir kelių mokesčiai pagal šalis. Demonstraciniai duomenys",
      },
      mediaWidth: 720,
    },
    {
      type: "statuses",
      tone: "white",
      title: "Vadybininkai mato tą pačią užsakymo būseną",
      lead: "Nereikia klausti kolegos, ar vežėjas patvirtino ir ar krovinys jau iškrautas. Kai prie pervežimo įkeliamas CMR, užsakymas pažymimas baigtu.",
      statuses: [
        { label: "Suplanuotas", color: "#84adff" },
        { label: "Išsiųstas", color: "#0d1666", light: true },
        { label: "Patvirtintas", color: "#94adff" },
        { label: "Pakrautas", color: "#ead252" },
        { label: "Iškrautas", color: "#e59c46" },
        { label: "Baigtas", color: "#29c581" },
      ],
      image: {
        src: "/images/pervezimo-uzsakymai-fragmentas2.webp",
        alt: "TMS Globe pervežimo užsakymų sąrašas su būsenomis",
        width: 1312,
        height: 530,
        caption: "Pervežimo užsakymų sąrašas. Demonstraciniai duomenys",
      },
    },
    {
      type: "rows",
      tone: "gray",
      title: "Kas vyksta toliau su tuo pačiu užsakymu",
      items: [
        {
          title: "Sutartis vežėjui",
          text: "PDF parengiamas iš užsakymo duomenų ir išsiunčiamas iš sistemos. Standartiniai šablonai – lietuvių, anglų, lenkų ir rusų kalbomis.",
        },
        {
          title: "Priskyrimas vilkikui",
          text: "Laisvą vilkiką randate kalendoriuje ir užsakymą užvelkate ant pasirinktos dienos.",
          link: { label: "Transporto planavimas", href: "/lt/tms-sistema/transporto-planavimas/" },
        },
        {
          title: "Krovinio dokumentai",
          text: "CMR ir kiti failai laikomi prie užsakymo, todėl jų nereikia ieškoti pašte.",
          link: { label: "Klientai ir dokumentai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
        },
        {
          title: "Sąskaita klientui",
          text: "Baigtus užsakymus pažymite ir iš jų sukuriate vieną ar kelias sąskaitas.",
          link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
      ],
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
          question: "Ar vieną užsakymą galima padalyti keliems vežėjams?",
          answer: "Šiuo metu vienam kliento užsakymui kuriamas vienas pervežimo užsakymas. Jei krovinius perkraunate ar keičiate puspriekabes, demonstracijoje parodysime, kaip tai registruoti.",
        },
        {
          question: "Ar užsakymus galima įkelti iš Excel failo?",
          answer: "Ne. Užsakymą įvedate formoje, nukopijuojate ankstesnį arba nuskaitote iš gauto dokumento su AI.",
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
          text: "Kaip dirbti su samdomais vežėjais",
          href: "/lt/sprendimai/ekspeditoriams/",
        },
        {
          title: "AI užsakymų nuskaitymas",
          text: "Kaip iš laiško paruošiami užsakymo laukai",
          href: "/lt/ai/uzsakymu-nuskaitymas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Parodykite, kaip šiandien registruojate užsakymus",
      lead: "Demonstracijoje pereisime vieną užsakymą nuo gavimo iki vežėjo sutarties.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
