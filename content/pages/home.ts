import type { HomeContent } from "../types";

export const homeMeta = {
  path: "/lt/",
  title: "TMS Globe – TMS sistema vežėjams ir ekspeditoriams",
  description: "TMS sistema vežėjams ir ekspeditoriams: užsakymai, vilkikų planavimas, remontai ir sąskaitos vienoje vietoje. AI sprendimai ir specialistų pagalba.",
};

export const home: HomeContent = {
  hero: {
    eyebrow: "Vežėjams ir ekspeditoriams",
    title: "Transporto valdymas vienoje sistemoje.",
    lead: "TMS sistema, AI sprendimai ir specialistų pagalba efektyvesniam transporto verslui.",
    actions: [
      { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
      { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
    ],
    scene: {
      label:
        "Judantis TMS Globe pavyzdys: naujas užsakymas planavimo kalendoriuje nutempiamas ant vilkiko, reisas nusiunčiamas vairuotojui į planšetę, o reiso būsena grįžta į kalendorių.",
      steps: [
        { name: "Užsakymas", text: "Naujas užsakymas laukia sąraše." },
        { name: "Planavimas", text: "Nutempiate jį ant laisvo vilkiko." },
        { name: "Siuntimas vairuotojui", text: "Paspaudžiate mygtuką, ir reisas nusiunčiamas vairuotojui į planšetę." },
        { name: "Būsena", text: "Vairuotojui vykdant reisą, būsena kalendoriuje keičiasi pati." },
      ],
    },
  },
  clients: { title: "TMS Globe naudoja", association: { title: "Asociacijos narys", since: "nuo 2024 m." } },
  audience: {
    title: "Kam skirta TMS Globe",
    lead: "Vienoje sistemoje valdote užsakymus, reisų planavimą, transporto parką, remontus, vairuotojus, dokumentus ir finansus.",
    items: [
      {
        title: "Vežėjams",
        text: "Reisai, vilkikai, vairuotojai ir remontai valdomi kartu su užsakymais.",
        link: { label: "Sprendimas vežėjams", href: "/lt/sprendimai/vezejams/" },
      },
      {
        title: "Ekspeditoriams",
        text: "Kliento užsakymas susiejamas su vežėjo užsakymu, sutartimi ir kaina.",
        link: { label: "Sprendimas ekspeditoriams", href: "/lt/sprendimai/ekspeditoriams/" },
      },
      {
        title: "Mišriai veiklai",
        text: "Savo vilkikus ir samdomus vežėjus planuojate toje pačioje sistemoje.",
        link: { label: "Kaip veikia sistema", href: "/lt/tms-sistema/" },
      },
    ],
  },
  process: {
    title: "Nuo užsakymo iki reiso rezultato",
    lead: "Užsakymo duomenis suvedate vieną kartą ir naudojate visuose etapuose.",
    link: { label: "Visa TMS sistema", href: "/lt/tms-sistema/" },
    steps: [
      {
        icon: "orders",
        title: "Užsakymas",
        text: "Įvedate adresus ir krovinį, o sistema parodo maršrutą, atstumą ir preliminarius kelių mokesčius.",
        link: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
        media: {
          kind: "orderScene",
          scene: {
            label:
              "Užsakymo įvedimas TMS Globe sistemoje: parenkamas klientas, krovinys ir adresai, žemėlapyje nubrėžiamas maršrutas, o pervežimo užsakyme parodomi preliminarūs kelių mokesčiai. Demonstraciniai duomenys.",
            steps: [
              { name: "Klientas ir krovinys", text: "Įvedate klientą ir krovinį." },
              { name: "Adresai", text: "Parenkate pasikrovimo ir išsikrovimo adresus." },
              { name: "Maršrutas", text: "Sistema parodo maršrutą, atstumą ir laiką." },
              { name: "Kelių mokesčiai", text: "Pervežimo užsakyme matote ir preliminarius kelių mokesčius." },
            ],
          },
        },
      },
      {
        icon: "planning",
        title: "Planavimas",
        text: "Priskiriate užsakymą vilkikui. Tame pačiame kalendoriuje matote užimtumą ir remontus.",
        link: { label: "Transporto planavimas", href: "/lt/tms-sistema/transporto-planavimas/" },
        media: {
          kind: "screen",
          image: {
            src: "/images/planavimo-kalendorius-nauji-uzsakymai-fragmentas.webp",
            alt: "TMS Globe planavimo kalendorius su naujų užsakymų sąrašu",
            width: 860,
            height: 470,
          },
        },
      },
      {
        icon: "pin",
        title: "Vykdymas",
        text: "Perduodate užsakymą vairuotojui per susietą GPS sistemą ir sekate būsenas.",
        link: { label: "Integracijos", href: "/lt/integracijos/" },
        media: {
          kind: "screen",
          image: {
            src: "/images/pervezimo-uzsakymai-fragmentas.webp",
            alt: "TMS Globe pervežimo užsakymų sąrašas su būsenomis",
            width: 860,
            height: 470,
          },
        },
      },
      {
        icon: "image",
        title: "Dokumentai",
        text: "Iš užsakymo duomenų parengiama sutartis vežėjui PDF formatu. CMR ir kiti failai lieka prie užsakymo.",
        link: { label: "Klientai ir dokumentai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
        media: {
          kind: "documents",
          image: {
            src: "/images/sutartis-vezejui-pavyzdys-fragmentas.webp",
            alt: "Sutarties vežėjui PDF pavyzdys su demonstraciniais duomenimis",
            width: 430,
            height: 438,
          },
          title: "Prie užsakymo",
          items: [
            { title: "Sutartis vežėjui", text: "Parengiama iš užsakymo" },
            { title: "CMR važtaraštis", text: "Įkeliamas prie pervežimo" },
            { title: "Kliento užsakymas", text: "Prisegamas originalas" },
          ],
        },
      },
      {
        icon: "invoices",
        title: "Sąskaita",
        text: "Baigtus užsakymus sudedate į sąskaitą ir PDF formatu išsiunčiate klientui.",
        link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        media: {
          kind: "sheet",
          image: {
            src: "/images/saskaitos-pavyzdys.webp",
            alt: "Sąskaitos PDF pavyzdys su demonstraciniais duomenimis",
            width: 500,
            height: 444,
          },
        },
      },
      {
        icon: "profit",
        title: "Pelningumas",
        text: "Kuras, kelių mokesčiai, remontai, vairuotojo išlaidos ir klientų užsakymų suma – vienoje reiso ataskaitoje.",
        link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        media: {
          kind: "report",
          report: {
            title: "Reiso ataskaita",
            period: "NAU356 · 2024-07-01 – 2024-07-28",
            groups: [
              {
                title: "Kuras",
                rows: [
                  ["Užpilta", "3 056,04 l"],
                  ["Reiso atstumas", "10 000 km"],
                  ["Vid. sąnaudos", "31,06 l/100 km"],
                ],
                total: ["Išleista kurui", "4 200,28 EUR"],
                short: "Kuras",
              },
              {
                title: "Kelių ir kitos išlaidos",
                rows: [["Kelių mokesčiai", "310,95"], ["Paslaugos", "165,16"], ["Remontai", "100,00"]],
                total: ["Iš viso išlaidų", "576,11 EUR"],
                short: "Kelių ir kitos išlaidos",
              },
              {
                title: "Vairuotojas",
                rows: [["Dienų skaičius", "27"], ["Dienos darbo kaina", "80,00"]],
                total: ["Atlyginimas", "2 160,00 EUR"],
                short: "Vairuotojo atlyginimas",
              },
              {
                title: "Įvykdyti klientų užsakymai",
                rows: [["Kiekis", "11"], ["Krauti km", "7 500"]],
                total: ["Iš viso pajamų", "9 550,00 EUR"],
                short: "Įvykdyti klientų užsakymai",
              },
            ],
            note: "Pavyzdys pagal sistemos formuojamą Excel ataskaitą. Demonstraciniai duomenys.",
          },
        },
      },
    ],
    more: [
      { label: "Transporto parkas", href: "/lt/tms-sistema/transporto-parko-valdymas/" },
      { label: "Remontai", href: "/lt/tms-sistema/remontu-valdymas/" },
      { label: "Komandiruotės ir dienpinigiai", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
      { label: "Klientai ir dokumentai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
    ],
    moreTitle: "Taip pat sistemoje:",
  },
  integrations: {
    title: "Integracijos su GPS, buhalterija ir tiekėjais",
    link: { label: "Visos integracijos", href: "/lt/integracijos/" },
    items: [
      {
        title: "GPS sistemos",
        status: "Veikia",
        systems: "LocTracker, Fleethand, Linqo, Wialon",
        text: "FleetMaster prijungiame pagal poreikį.",
      },
      {
        title: "Buhalterija",
        status: "Veikia",
        systems: "Rivilė",
        text: "Agnum – atskiras sąskaitų eksportas. Finvaldos ir B1 apimtį suderiname prieš prijungdami.",
      },
      {
        title: "Kuro ir kelių tiekėjai",
        status: "Failo importas",
        systems: "Excel arba CSV failas",
        text: "Tiekėjo išlaidas įkeliate ir priskiriate vilkikams.",
      },
      {
        title: "Krovinių biržos",
        status: "Individualus sprendimas",
        systems: "Pagal jūsų naudojamą biržą",
        text: "Pirmiausia patikriname, ar ji leidžia keistis duomenimis.",
      },
    ],
  },
  ai: {
    title: "AI užsakymams suvesti ir duomenims analizuoti",
    link: { label: "AI galimybės", href: "/lt/ai/" },
    note: "Kortelėse rodomi demonstraciniai duomenys.",
    order: {
      title: "AI užsakymų nuskaitymas",
      status: "Įjungiama pagal poreikį",
      text: "Iš gauto dokumento perkelia adresus, datas ir krovinį. Užsakymą patvirtina vadybininkas.",
      link: { label: "Plačiau", href: "/lt/ai/uzsakymu-nuskaitymas/" },
      window: {
        label:
          "TMS Globe langas „DI užsakymai“: kairėje kliento dokumentas, dešinėje iš jo užpildyti užsakymo laukai ir patvirtinimo mygtukas. Demonstraciniai duomenys.",
        title: "Užsakymai",
        tabs: ["Kliento užsakymai", "Pervežimai", "DI užsakymai"],
        document: {
          title: "Transporto užsakymas",
          lines: [
            ["Numeris", "KL-7315"],
            ["Pakrovimas", "Vilnius, 01.11, 8–10 val."],
            ["Iškrovimas", "Hamburgas, 01.13, 7–12 val."],
            ["Krovinys", "13 t, 13,6 krovimo metro"],
          ],
        },
        form: {
          title: "Užsakymas",
          fields: [
            ["Numeris", "KL-7315"],
            ["Klientas", "Demo Handel GmbH"],
            ["Pakrovimas", "Vilnius, Lietuva"],
            ["Data ir laikas", "2027-01-11, 08:00–10:00"],
            ["Iškrovimas", "Hamburg, Vokietija"],
            ["Data ir laikas", "2027-01-13, 07:00–12:00"],
            ["Krovinio svoris, t", "13.0"],
            ["Krauti metrai (LDM)", "13.6"],
          ],
          confirm: "Patvirtinti kaip kliento užsakymą",
        },
      },
    },
    analytics: {
      title: "AI analitika",
      status: "Įjungiama pagal poreikį",
      text: "Klausiate savo AI asistento, o jis atsako iš jūsų TMS duomenų. Duomenys tik skaitomi.",
      link: { label: "Plačiau", href: "/lt/ai/mcp/" },
      window: {
        label:
          "AI asistento pokalbis: į klausimą, kurie vilkikai praėjusį mėnesį buvo pelningiausi, atsakoma vilkikų pajamų, išlaidų ir skirtumo lentele iš TMS Globe. Demonstraciniai duomenys.",
        title: "AI asistentas",
        question: "Kurie vilkikai praėjusį mėnesį buvo pelningiausi?",
        source: "Duomenys iš TMS Globe",
        answer: "Iš užsakymų pajamų atėmus suvestas išlaidas:",
        columns: ["Vilkikas", "Pajamos", "Išlaidos", "Skirtumas"],
        rows: [
          ["ABC 123", "16 400 €", "13 150 €", "3 250 €"],
          ["FHG 445", "15 900 €", "13 080 €", "2 820 €"],
          ["AAA 111", "14 700 €", "12 340 €", "2 360 €"],
        ],
        placeholder: "Užduokite klausimą",
      },
    },
  },
  services: {
    title: "Paslaugos transporto įmonėms",
    lead: "Padedame ir tada, kai naudojate kitą TMS arba sistemos dar neturite.",
    actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    allLink: { label: "Visos paslaugos", href: "/lt/paslaugos/" },
    items: [
      {
        title: "Procesų analizė ir konsultavimas",
        text: "Analizuojame jūsų veiklos procesus ir padedame rasti efektyvesnius darbo organizavimo būdus.",
        href: "/lt/paslaugos/procesu-analize/",
      },
      {
        title: "Sistemų diegimas",
        text: "Paruošiame duomenis, teises, šablonus ir apmokome komandą.",
        href: "/lt/paslaugos/diegimas/",
      },
      {
        title: "Automatizavimas",
        text: "Įvertiname, kurį rankinį darbą verta patikėti sistemai.",
        href: "/lt/ai/",
      },
      {
        title: "Individualūs sprendimai",
        text: "Sujungiame naudojamas sistemas arba sukuriame trūkstamą funkciją.",
        href: "/lt/paslaugos/diegimas/",
      },
    ],
  },
  testimonials: {
    title: "Ką sako klientai",
    items: [
      {
        quote: "„Ši sistema padėjo automatizuoti kasdienius darbus, o tai padėjo sutaupyti tiek laiko, tiek sąnaudų.“",
        name: "Arnoldas Telmentas",
        company: "Telmento Transportas, UAB",
      },
      {
        quote: "„Dabar turime vientisą sprendimą, kuris realiu laiku apima viską – nuo maršrutų iki finansų.“",
        name: "Miroslav Roževič",
        company: "SALAUTA, UAB",
      },
    ],
  },
  news: {
    title: "Naujienos ir patarimai",
    link: { label: "Visas žinių centras", href: "/lt/ziniu-centras/" },
    items: [
      {
        tag: "Produkto naujienos",
        title: "AI užsakymų nuskaitymas ir AI analitika: kas įjungiama jūsų įmonei",
        href: "/lt/ai/",
      },
      {
        tag: "Praktiniai patarimai",
        title: "Kaip skaitmenizuoti mažą transporto įmonę: nuo Excel iki TMS",
        href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
      },
      {
        tag: "Praktiniai patarimai",
        title: "Kaip įvertinti reiso pelningumą?",
        href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
      },
    ],
  },
  start: {
    title: "Nuo ko norite pradėti?",
    items: [
      {
        title: "30 dienų bandymas",
        text: "Išbandote sistemą savo darbe. Užpildykite formą ir susisieksime dėl nemokamos bandomosios paskyros.",
        button: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
      },
      {
        title: "Gyva demonstracija",
        text: "Parodome jums aktualias sistemos dalis ir atsakome į klausimus.",
        button: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      },
      {
        title: "Procesų analizė ir konsultavimas",
        text: "Analizuojame jūsų veiklos procesus ir padedame rasti efektyvesnius darbo organizavimo būdus.",
        button: { label: "Aptarti poreikius", dialog: "needs", variant: "secondary" },
      },
    ],
    pricingLink: { label: "Kaip nustatoma kaina", href: "/lt/kainodara/" },
  },
};
