import { processScene } from "../scenes";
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
      title: "Klientų, vežėjų ir krovinių dokumentų valdymas",
      size: 48,
      lead: "Klientų ir vežėjų duomenis suvedate vieną kartą, o sutartis, CMR ir kitus failus laikote prie to užsakymo, kuriam jie priklauso.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
      media: processScene("documents"),
    },
    {
      type: "steps",
      tone: "white",
      title: "Nuo CMR iki sąskaitos klientui",
      lead: "Dokumentus prie užsakymo mato visi teisę turintys kolegos. Statistikoje atskirai rodoma, kuriems užsakymams dar trūksta CMR.",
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
      tone: "gray",
      title: "Klientų ir vežėjų kortelės",
      size: "large",
      items: [
        {
          title: "Klientas",
          text: "Duomenys, naudojami naujame užsakyme ir sąskaitoje.",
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
      title: "Kur saugomi dokumentai",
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
          question: "Kaip saugomi CMR važtaraščiai?",
          answer: "CMR kopija prisegama prie užsakymo, todėl ją randate kartu su kitais reiso dokumentais. Elektroninių važtaraščių (eCMR) sistema šiuo metu neišrašo.",
        },
        {
          question: "Kokią informaciją apie klientus ir vežėjus galima saugoti?",
          answer: "Rekvizitus, kontaktus, adresus, atsiskaitymo sąlygas ir dokumentus, kurių reikia užsakymams ir sąskaitoms. Pardavimo procesui valdyti ši dalis neskirta.",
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
          text: "Klientų ir pervežimo užsakymai",
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Finansai ir pelningumas",
          text: "Sąskaitos, pirkimai ir reisų rezultatas",
          href: "/lt/tms-sistema/finansai-ir-pelningumas/",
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
      title: "Pamatykite dokumentų valdymą",
      lead: "Demonstracijoje parodysime dokumento kelią nuo iškrovimo iki sąskaitos klientui.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
