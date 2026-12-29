import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/klientai-ir-dokumentai/",
  title: "Klientų, vežėjų ir krovinių dokumentų valdymas | TMS Globe",
  description: "CMR, sutartys ir sąskaitos laikomos prie užsakymo, o klientų ir vežėjų duomenis suvedate vieną kartą. Matote, kur trūksta CMR.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Klientai ir dokumentai" },
      ],
      title: "Klientai, vežėjai ir krovinių dokumentai prie užsakymo",
      size: 48,
      lead: "Klientų ir vežėjų duomenis suvedate vieną kartą, o sutartis, CMR ir kitus failus laikote prie to užsakymo, kuriam jie priklauso.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
      media: {
        kind: "facts",
        rows: [
          { label: "Kliento užsakymas", value: "PDF" },
          { label: "Vežėjo sutartis", value: "Išsiųsta" },
          { label: "CMR", value: "Įkeltas" },
          { label: "Palečių lapas", value: "Įkeltas" },
          { label: "Sąskaita klientui", value: "Paruošta", accent: "blue" },
        ],
        icon: "purchases",
        title: "Užsakymo dokumentai",
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Klientas prašo CMR kopijos, o ji – kolegos pašte",
      paragraphs: [
        "Kol dokumentas randamas, sąskaita stovi, o klientas laukia.",
        "Kai failai laikomi prie užsakymo, juos randa kiekvienas teisę turintis kolega. Statistikoje atskirai matyti, kuriems užsakymams dar trūksta CMR.",
      ],
    },
    {
      type: "steps",
      tone: "gray",
      title: "Nuo CMR iki sąskaitos klientui",
      items: [
        {
          title: "Įkeliate CMR",
          text: "Dokumentą prisegate prie pervežimo. Jei naudojate LocTracker, vairuotojo atsiųsti failai patenka prie užsakymo automatiškai.",
        },
        {
          title: "Užsakymas baigiamas",
          text: "Įkėlus CMR, pervežimas pažymimas baigtu, ir galima ruošti sąskaitą.",
        },
        {
          title: "Išsiunčiate vienu laišku",
          text: "Sąskaita ir reiso dokumentai sujungiami į vieną PDF failą.",
        },
      ],
    },
    {
      type: "cards",
      tone: "white",
      title: "Klientai ir vežėjai viename sąraše",
      size: "large",
      items: [
        {
          title: "Klientas",
          text: "Duomenys, kurie patys atsiranda naujame užsakyme ir sąskaitoje.",
          points: [
            "Rekvizitai, kontaktinis asmuo, adresai",
            "Apmokėjimo terminas",
            "Kredito limitas: jį viršijus, sistema įspėja kuriant naują užsakymą",
          ],
          link: { label: "Sąskaitos ir apmokėjimai", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
        {
          title: "Vežėjas",
          text: "Informacija, kurios reikia prieš perduodant krovinį.",
          points: [
            "Rekvizitai, kontaktinis asmuo ir failai",
            "Kalba, kuria rengiama sutartis",
            "CMR draudimo galiojimas ir priminimas el. paštu prieš jam baigiantis",
          ],
          link: { label: "Darbas su samdomais vežėjais", href: "/lt/sprendimai/ekspeditoriams/" },
        },
      ],
      columns: 2,
    },
    {
      type: "table",
      widths: [330, 520, 398],
      tone: "dark",
      title: "Koks dokumentas kur saugomas",
      columns: ["Kur", "Dokumentai", "Kam prireikia"],
      rows: [
        {
          title: "Kliento užsakymas",
          cells: ["Gautas užsakymas ir kiti kliento failai", "Vadybininkui, jei kyla klausimų dėl sąlygų"],
        },
        {
          title: "Pervežimo užsakymas",
          cells: ["Vežėjo sutartis, CMR, palečių lapas, eksporto deklaracija", "Sąskaitai ir klientui"],
        },
        { title: "Pirkimas", cells: ["Vežėjo, kuro ar serviso sąskaita", "Finansų specialistui"] },
        {
          title: "Vilkikas ir vairuotojas",
          cells: ["Transporto ir darbo dokumentai", "Parko vadovui"],
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar palaikomas elektroninis važtaraštis (eCMR)?",
          answer: "Ne. Šiuo metu prie užsakymo saugomos CMR kopijos. Jei jums reikia eCMR, aptarkime poreikį.",
        },
        {
          question: "Ar tai CRM sistema?",
          answer: "Ne. Tai transporto darbui reikalingi klientai, vežėjai ir adresai. Pardavimo etapų ar skambučių istorijos sistema netvarko.",
        },
        {
          question: "Ar galima perkelti turimus kontaktus?",
          answer: "Taip. Klientus, vežėjus ir adresus iš Excel failo įkeliame diegimo metu.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Užsakymų valdymas",
          text: "Kaip kliento užsakymas tampa pervežimu",
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Integracijos",
          text: "Kaip dokumentai atkeliauja iš LocTracker",
          href: "/lt/integracijos/",
        },
      ],
    },
    {
      type: "cta",
      title: "Kur šiandien laikote CMR?",
      lead: "Demonstracijoje parodysime dokumento kelią nuo iškrovimo iki sąskaitos.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
