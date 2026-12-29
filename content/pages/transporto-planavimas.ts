import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/transporto-planavimas/",
  title: "Vilkikų užimtumo planavimas kalendoriuje | TMS Globe",
  description: "Kalendoriuje matote, kuris vilkikas laisvas, jo remontus ir vietą, o naują užsakymą priskiriate jį užvilkę ant dienos.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Planavimas" },
      ],
      title: "Transporto planavimas ir vilkikų užimtumas viename kalendoriuje",
      size: 48,
      lead: "Matote, kur ir kada dirba kiekvienas vilkikas, ir laisvam priskiriate naują užsakymą. Remontai ir kolegų komentarai – tame pačiame lange.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/planavimo-kalendorius-fragmentas2.webp",
        alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
        width: 820,
        height: 470,
        bleed: true,
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Kuris vilkikas laisvas ketvirtadienį?",
      paragraphs: [
        "Jei atsakymo reikia ieškoti keliose lentelėse ar klausti kolegų, laisvas vilkikas pastebimas per vėlai.",
        "Kalendoriuje kiekviena eilutė yra vilkikas, o kiekvienas stulpelis – diena. Tuščias langelis iš karto parodo laisvą laiką.",
      ],
    },
    {
      type: "steps",
      tone: "gray",
      title: "Nuo laisvos dienos iki priskirto reiso",
      items: [
        {
          title: "Randate laisvą vilkiką",
          text: "Kalendorių filtruojate pagal vadybininką, puspriekabės tipą, pakrovimo ar iškrovimo šalį.",
        },
        {
          title: "Patikrinate, ar jis tinka",
          text: "Prie vilkiko matote puspriekabės tipą ir įrangą, artėjančias apžiūros datas ir suplanuotus remontus.",
        },
        {
          title: "Užvelkate užsakymą",
          text: "Naują užsakymą iš sąrašo nutempiate ant pasirinktos dienos. Sistema sukuria pervežimo užsakymą.",
        },
      ],
      image: {
        src: "/images/planavimo-kalendorius-nauji-uzsakymai-fragmentas2.webp",
        alt: "TMS Globe planavimo kalendorius su naujų užsakymų sąrašu",
        width: 1312,
        height: 540,
        caption: "Kairėje – nauji užsakymai, dešinėje – vilkikai. Demonstraciniai duomenys",
      },
    },
    {
      type: "media",
      id: "video",
      tone: "white",
      reverse: true,
      title: "Kaip dirbama su kalendoriumi",
      paragraphs: [
        "Įraše matysite, kaip peržiūrimas vilkikų užimtumas ir kaip naujas užsakymas atsiduria vilkiko eilutėje.",
      ],
      link: { label: "Kaip užregistruojamas pats užsakymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
      media: {
        kind: "video",
        id: "I5gseu8ZKXQ",
        title: "Planavimo kalendorius",
        caption: "Planavimo kalendoriaus demonstracija · 4 min. 20 s",
      },
      mediaWidth: 720,
    },
    {
      type: "cards",
      tone: "gray",
      title: "Ką dar matote prie vilkiko",
      items: [
        {
          icon: "orders",
          title: "Reisų būsenos",
          text: "Kuris krovinys suplanuotas, pakrautas ar jau iškrautas.",
        },
        {
          icon: "repairs",
          title: "Remontai",
          text: "Suplanuotas servisas matomas tą pačią dieną, todėl jai nesuplanuojate reiso.",
          link: { label: "Remontų valdymas", href: "/lt/tms-sistema/remontu-valdymas/" },
        },
        {
          icon: "planning",
          title: "Artėjančios datos",
          text: "Įspėjimas, kai artėja techninės apžiūros ar kita svarbi data.",
          link: { label: "Transporto parkas", href: "/lt/tms-sistema/transporto-parko-valdymas/" },
        },
        {
          icon: "message",
          title: "Komentarai",
          text: "Pastaba kolegai prie konkretaus vilkiko ir dienos, pavyzdžiui, „keičiame vairuotoją“.",
        },
        {
          icon: "integrations",
          title: "Vilkiko vieta",
          text: "Paskutinė GPS vieta žemėlapyje, jei prijungta jūsų GPS sistema.",
          link: { label: "Integracijos", href: "/lt/integracijos/" },
        },
        {
          icon: "user",
          title: "Vairavimo ir poilsio laikas",
          text: "Kiek vairuotojas dar gali vairuoti ir iki kada turi pradėti poilsį, jei šiuos duomenis perduoda jūsų GPS sistema.",
          link: { label: "Vairuotojų valdymas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
        },
      ],
      columns: 3,
    },
    {
      type: "media",
      tone: "dark",
      title: "Suplanuotą reisą išsiunčiate vairuotojui",
      paragraphs: [
        "Patvirtintas pervežimas su pakrovimo ir iškrovimo adresais perduodamas į vairuotojo naudojamą GPS įrenginį. Jei planas keičiasi, vairuotojui parašote tiesiai iš valdymo centro.",
      ],
      note: "Reikia palaikomos GPS sistemos. Galimybės priklauso nuo jos tiekėjo.",
      link: { label: "Palaikomos GPS sistemos", href: "/lt/integracijos/" },
      media: {
        kind: "facts",
        rows: [
          { label: "Pakrovimas", value: "Vert-Saint-Denis, 15:00–17:00" },
          { label: "Iškrovimas", value: "Bad Karlshafen, 16:00–18:00" },
          { label: "Vilkikas", value: "AAA111 / SEM852" },
          { label: "Būsena", value: "Išsiųstas", accent: "blue" },
        ],
        icon: "fleet",
        title: "Reisas TROR24040012",
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
      mediaWidth: 560,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar sistema pati parenka vilkiką arba optimizuoja maršrutą?",
          answer: "Ne. Kalendorius parodo užimtumą ir vilkiko duomenis, o sprendimą priima vadybininkas.",
        },
        {
          question: "Ar kalendoriuje matysiu samdomų vežėjų vilkikus?",
          answer: "Taip, jei vežėjo vilkikas užregistruotas sistemoje. Vežėjui perduoti užsakymai be tokio vilkiko matomi pervežimo užsakymų sąraše.",
        },
        {
          question: "Kiek dienų matoma vienu metu?",
          answer: "Dešimt dienų. Rodyklėmis pereinate į ankstesnes arba vėlesnes.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Vežėjams",
          text: "Kaip planavimas siejasi su parku ir reiso rezultatu",
          href: "/lt/sprendimai/vezejams/",
        },
        {
          title: "Vairuotojų valdymas",
          text: "Darbo laikas, komandiruotės ir dokumentai",
          href: "/lt/tms-sistema/vairuotoju-valdymas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pažiūrėkime į jūsų savaitės planą",
      lead: "Demonstracijoje parodysime, kaip jūsų vilkikai ir reisai atrodytų kalendoriuje.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
