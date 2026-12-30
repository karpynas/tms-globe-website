import type { HomeContent } from "../types";

export const homeMeta = {
  path: "/lt/",
  title: "TMS Globe – TMS sistema vežėjams ir ekspeditoriams",
  description: "TMS sistema vežėjams ir ekspeditoriams: užsakymai, vilkikų planavimas, remontai ir sąskaitos vienoje vietoje. AI sprendimai ir specialistų pagalba.",
};

export const home: HomeContent = {
  hero: {
    title: "Transporto valdymas vienoje sistemoje.",
    lead: "TMS sistema, AI sprendimai ir specialistų pagalba efektyvesniam transporto verslui.",
    actions: [
      { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
      { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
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
    association: "Asociacijos narys nuo 2024 m.",
  },
  clients: { title: "TMS Globe naudoja" },
  audience: {
    title: "Kam skirta TMS Globe",
    lead: "Vienoje sistemoje valdote užsakymus, reisų planavimą, transporto parką, remontus, vairuotojus, dokumentus ir finansus.",
    items: [
      {
        icon: "fleet",
        title: "Vežėjams",
        text: "Reisai, vilkikai, vairuotojai ir remontai valdomi kartu su užsakymais.",
        href: "/lt/sprendimai/vezejams/",
      },
      {
        icon: "orders",
        title: "Ekspeditoriams",
        text: "Kliento užsakymas susiejamas su vežėjo užsakymu, sutartimi ir kaina.",
        href: "/lt/sprendimai/ekspeditoriams/",
      },
      {
        icon: "planning",
        title: "Mišriai veiklai",
        text: "Savo vilkikus ir samdomus vežėjus planuojate toje pačioje sistemoje.",
        href: "/lt/tms-sistema/",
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
          name: "order",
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
          name: "plan",
          scene: {
            label:
              "Transporto planavimas TMS Globe kalendoriuje: matomi užimti vilkikai ir suplanuotas remontas, pagal puspriekabės tipą atrenkami tinkami vilkikai, naujas užsakymas nutempiamas ant laisvo vilkiko ir atsiranda jo kalendoriuje, o prie dienos parašomas komentaras. Demonstraciniai duomenys.",
            steps: [
              { name: "Užimtumas ir remontai", text: "Kalendoriuje matote, kas užimtas ir kam suplanuotas remontas." },
              { name: "Puspriekabės tipas", text: "Atsirenkate vilkikus su tinkama puspriekabe." },
              { name: "Laisvas vilkikas", text: "Užsakymą nutempiate ant laisvo vilkiko." },
              { name: "Reisas kalendoriuje", text: "Pakrovimas ir iškrovimas iškart matomi vilkiko kalendoriuje." },
              { name: "Komentarai", text: "Prie pasirinktos dienos parašote komentarą kolegoms." },
            ],
          },
        },
      },
      {
        icon: "pin",
        title: "Vykdymas",
        text: "Perduodate užsakymą vairuotojui per susietą GPS sistemą ir sekate būsenas.",
        link: { label: "Integracijos", href: "/lt/integracijos/" },
        media: {
          name: "drive",
          scene: {
            label:
              "Reiso vykdymas TMS Globe sistemoje: užduotis išsiunčiama vairuotojui, jam pažymėjus pakrovimą ir iškrovimą keičiasi užsakymo būsena, vilkiko vieta matoma žemėlapyje, su vairuotoju susirašoma šone atidarytame pokalbyje, o gavus CMR užsakymas tampa baigtas. Demonstraciniai duomenys.",
            steps: [
              { name: "Užduotis vairuotojui", text: "Užduotį vairuotojui išsiunčiate iš užsakymų sąrašo." },
              { name: "Pakrovimas", text: "Vairuotojas pažymi pakrovimą, ir užsakymo būsena pasikeičia." },
              { name: "Vilkiko vieta", text: "Prie užsakymo matote maršrutą ir vilkiko vietą." },
              { name: "Pokalbis su vairuotoju", text: "Vairuotojui parašote tiesiai iš sistemos." },
              { name: "Iškrovimas ir CMR", text: "Iškrovus krovinį ir gavus CMR, užsakymo būsena tampa „Baigtas“." },
            ],
          },
        },
      },
      {
        icon: "image",
        title: "Dokumentai",
        text: "Iš užsakymo duomenų parengiama sutartis vežėjui PDF formatu. CMR ir kiti failai lieka prie užsakymo.",
        link: { label: "Klientai ir dokumentai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
        media: {
          name: "documents",
          scene: {
            label:
              "Dokumentai TMS Globe sistemoje: iš pervežimo užsakymo duomenų parengiama sutartis vežėjui PDF formatu, prie užsakymo įkeliamas CMR, jo būsena tampa „Baigtas“, o kliento užsakymas, sutartis ir CMR matomi kartu. Demonstraciniai duomenys.",
            steps: [
              { name: "Pervežimo užsakymas", text: "Sąraše pasirenkate pervežimo užsakymą." },
              { name: "Sutartis vežėjui", text: "Iš jo duomenų parengiama sutartis vežėjui PDF formatu." },
              { name: "CMR", text: "Įkeliate CMR, ir pervežimas pažymimas baigtu." },
              { name: "Visi dokumentai", text: "Visi reiso dokumentai lieka prie užsakymo." },
            ],
          },
        },
      },
      {
        icon: "invoices",
        title: "Sąskaita",
        text: "Baigtus užsakymus sudedate į sąskaitą ir PDF formatu išsiunčiate klientui.",
        link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        media: {
          name: "invoice",
          scene: {
            label:
              "Sąskaitos išrašymas TMS Globe sistemoje: pažymimi du baigti kliento užsakymai, jie sudedami į vieną sąskaitą, parodomas jos PDF, o sąskaita su reiso dokumentais išsiunčiama klientui. Demonstraciniai duomenys.",
            steps: [
              { name: "Baigti užsakymai", text: "Pažymite baigtus kliento užsakymus." },
              { name: "Viena sąskaita", text: "Sistema juos sudeda į vieną sąskaitą." },
              { name: "PDF", text: "Sąskaitą peržiūrite PDF formatu." },
              { name: "Išsiuntimas", text: "Sąskaitą su reiso dokumentais išsiunčiate klientui." },
            ],
          },
        },
      },
      {
        icon: "profit",
        title: "Pelningumas",
        text: "Kuras, kelių mokesčiai, remontai, vairuotojo išlaidos ir klientų užsakymų suma – vienoje reiso ataskaitoje.",
        link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        media: {
          name: "profit",
          scene: {
            label:
              "Vilkiko ataskaita TMS Globe sistemoje: pasirenkamas vilkikas ir laikotarpis, susumuojamos kuro, kelių, remontų ir vairuotojo išlaidos, pridedamos klientų užsakymų pajamos ir parodomas jų skirtumas. Demonstraciniai duomenys.",
            steps: [
              { name: "Vilkikas ir laikotarpis", text: "Pasirenkate vilkiką ir laikotarpį." },
              { name: "Išlaidos", text: "Susumuojamos kuro, kelių, remontų ir vairuotojo išlaidos." },
              { name: "Pajamos", text: "Pridedamos įvykdytų klientų užsakymų pajamos." },
              { name: "Rezultatas", text: "Matote, kiek pajamų liko atėmus suvestas išlaidas." },
            ],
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
    title: "Sujunkite sistemas, kurias jau naudojate",
    link: { label: "Visos integracijos", href: "/lt/integracijos/" },
    listLabel: "Sistemos ir jų prijungimo būdas",
    // Būsenos turi sutapti su integracijų puslapiu. Matomos tik užvedus pelę ir ekrano skaitytuvams.
    items: [
      { name: "LocTracker", status: "Veikia", logo: { src: "/images/logo-loctracker.webp", width: 131, height: 28 } },
      { name: "Fleethand", status: "Veikia", logo: { src: "/images/logo-fleethand.webp", width: 141, height: 28 } },
      { name: "Linqo", status: "Veikia", logo: { src: "/images/logo-linqo.webp", width: 130, height: 36 } },
      { name: "Wialon", status: "Veikia", logo: { src: "/images/logo-wialon.webp", width: 105, height: 26 } },
      { name: "FleetMaster", status: "Pagal poreikį", logo: { src: "/images/logo-fleetmaster.webp", width: 149, height: 27 } },
      { name: "Rivilė", status: "Veikia", logo: { src: "/images/logo-rivile.webp", width: 65, height: 44 } },
      { name: "Finvalda", status: "Pagal susitarimą", logo: { src: "/images/logo-finvalda.webp", width: 41, height: 48 } },
      { name: "B1", status: "Pagal susitarimą" },
      { name: "Agnum", status: "Sąskaitų eksportas", logo: { src: "/images/logo-agnum.webp", width: 114, height: 34 } },
      { name: "Transporeon", status: "Individualus sprendimas", logo: { src: "/images/logo-transporeon.svg", width: 149, height: 28 } },
      { name: "TIMOCOM", status: "Individualus sprendimas", logo: { src: "/images/logo-timocom.svg", width: 149, height: 20 } },
      { name: "Trans.eu", status: "Individualus sprendimas", logo: { src: "/images/logo-trans-eu.svg", width: 142, height: 29 } },
      { name: "Microsoft Excel", status: "Duomenų importas", logo: { src: "/images/logo-excel.svg", width: 36, height: 36 }, showName: true },
    ],
  },
  ai: {
    title: "AI užsakymams suvesti ir duomenims analizuoti",
    link: { label: "AI galimybės", href: "/lt/ai/" },
    order: {
      title: "AI užsakymų nuskaitymas",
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
    lead: "Padedame tobulinti procesus, diegti sistemas ir automatizuoti darbą – nepriklausomai nuo naudojamos TMS.",
    actions: [
      { label: "Nemokama konsultacija", dialog: "consultation", variant: "primary" },
      { label: "Visos paslaugos", href: "/lt/paslaugos/", variant: "secondary" },
    ],
    items: [
      {
        title: "Procesų analizė ir konsultavimas",
        text: "Efektyvesni procesai ir aiškus pokyčių planas.",
        href: "/lt/paslaugos/procesu-analize/",
      },
      {
        title: "Sistemų diegimas",
        text: "Sistemų pritaikymas jūsų įmonės veiklai.",
        href: "/lt/paslaugos/diegimas/",
      },
      {
        title: "Automatizavimas ir AI",
        text: "Mažiau rankinio darbo ir pasikartojančių užduočių.",
        href: "/lt/paslaugos/diegimas/#automatizavimas",
      },
      {
        title: "Individualūs sprendimai",
        text: "Integracijos, įrankiai ir funkcijos pagal poreikį.",
        href: "/lt/paslaugos/diegimas/#kryptys",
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
        tag: "Skaitmenizavimas",
        title: "Kaip skaitmenizuoti mažą transporto įmonę: nuo Excel iki TMS",
        href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
      },
      {
        tag: "Transporto parkas",
        title: "Kaip organizuoti vilkikų remontus ir techninę priežiūrą?",
        href: "/lt/ziniu-centras/kaip-organizuoti-vilkiku-remontus/",
      },
      {
        tag: "Pelningumas",
        title: "Kaip įvertinti reiso pelningumą?",
        href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
      },
    ],
  },
  start: {
    title: "Nuo ko norite pradėti?",
    pricingLink: { label: "Kaip nustatoma kaina", href: "/lt/kainodara/" },
    options: [
      {
        text: "Dirbate su sistema patys. Susisieksime dėl bandomosios paskyros.",
        action: { label: "Išbandyti 30 dienų nemokamai", dialog: "trial", variant: "primary" },
      },
      {
        text: "Parodome, kaip TMS Globe veiktų pagal jūsų darbo eigą.",
        action: { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      },
      {
        text: "Per 30 minučių aptariame procesus ir galimas kryptis, net jei naudojate kitą TMS.",
        action: { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      },
    ],
  },
};
