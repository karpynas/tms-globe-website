import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ai/uzsakymu-nuskaitymas/",
  title: "AI transporto užsakymų nuskaitymas | TMS Globe",
  description: "AI iš kliento dokumento perkelia adresus, datas ir krovinį į užsakymo formą. Vadybininkas patikrina ir patvirtina. Žingsniai ir pavyzdys.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "AI ir automatizavimas", href: "/lt/ai/" },
        { label: "Užsakymų nuskaitymas" },
      ],
      badge: "Įjungiama pagal poreikį",
      title: "AI transporto užsakymų nuskaitymas iš dokumento",
      size: 48,
      lead: "Mažiau rankinio suvedimo: AI iš gauto dokumento perkelia adresus, datas ir krovinio duomenis, o vadybininkas juos patikrina ir patvirtina.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      ],
      media: {
        kind: "scanScene",
        scene: {
          label:
            "AI užsakymo nuskaitymas TMS Globe sistemoje: iš gauto dokumento užpildomi užsakymo laukai, vadybininkas patikrina, parenka klientą ir patvirtina. Demonstraciniai duomenys.",
          steps: [
            { name: "Gautas užsakymas", text: "Gaunate kliento užsakymą." },
            { name: "Nuskaitymas", text: "AI perkelia duomenis į užsakymo laukus." },
            { name: "Patikra", text: "Vadybininkas patikrina ir papildo, ko trūksta." },
            { name: "Patvirtinimas", text: "Patvirtinate, ir užsakymas sukurtas." },
          ],
          note: "Demonstraciniai duomenys",
        },
      },
    },
    {
      type: "steps",
      tone: "white",
      title: "Nuo gauto dokumento iki patvirtinto užsakymo",
      items: [
        { title: "Persiunčiate laišką", text: "Klientas dokumentą siunčia kaip įprasta, o jūs laišką persiunčiate į TMS Globe." },
        { title: "AI užpildo laukus", text: "Adresai, datos, svoris ir krovimo metrai perkeliami į užsakymo formą." },
        {
          title: "Vadybininkas patikrina",
          text: "Laukus mato šalia dokumento, pataiso netikslumus ir įrašo, ko trūksta.",
        },
        { title: "Vadybininkas patvirtina", text: "Tik tada sukuriamas kliento užsakymas, kurį galima planuoti." },
      ],
    },
    {
      type: "table",
      widths: [330, 430, 488],
      tone: "gray",
      title: "Ką verta patikrinti prieš patvirtinant",
      columns: ["Dokumente parašyta", "Perkeliama į užsakymą", "Ką patikrina vadybininkas"],
      rows: [
        {
          title: "„Vilnius, 01.11, 8–10 val.“",
          cells: ["Pakrovimas sausio 11 d., 08:00–10:00", "Ar data suprasta teisingai: sausio 11-oji, ne lapkričio 1-oji"],
        },
        {
          title: "„13 t, 13,6 LDM“",
          cells: ["Svoris 13 t, krovimo metrai 13,6", "Ar krovinys telpa į numatytą puspriekabę"],
        },
        {
          title: "Kaina nenurodyta",
          cells: ["Laukas lieka tuščias", "Įrašo su klientu sutartą kainą"],
        },
      ],
      note: "Pavyzdyje – demonstraciniai duomenys.",
    },
    {
      type: "columns",
      tone: "dark",
      title: "Kada nuskaitymas naudingas",
      items: [
        {
          title: "Daug skirtingų klientų",
          text: "Didžiausia nauda ten, kur užsakymai ateina skirtingais formatais ir kasdien perrašomi rankomis.",
        },
        {
          title: "Mažai vienodų reisų",
          text: "Jei maršrutas ir krovinys tie patys, greičiau nukopijuoti ankstesnį užsakymą. AI tam nereikia.",
        },
        {
          title: "Patikrinti dokumentai",
          text: "Prieš įjungdami peržiūrime kelis jūsų dokumentų pavyzdžius ir suderiname sąlygas.",
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ką daryti, jei AI suklydo?",
          answer: "Vadybininkas pataiso lauką prieš patvirtindamas užsakymą. Kol jis nepatvirtino, užsakymo sistemoje nėra.",
        },
        {
          question: "Ar reikia keisti, kaip klientai siunčia užsakymus?",
          answer: "Ne. Nuskaitymas skirtas būtent tam, kad klientai galėtų siųsti savo įprastus dokumentus.",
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
          text: "Kas vyksta, kai užsakymą perduodate vežėjui",
          href: "/lt/sprendimai/ekspeditoriams/",
        },
        {
          title: "Transporto planavimas",
          text: "Kaip užsakymas priskiriamas savo vilkikui",
          href: "/lt/tms-sistema/transporto-planavimas/",
        },
        {
          title: "AI analitika",
          text: "Klausimai apie jau sukauptus užsakymus",
          href: "/lt/ai/mcp/",
        },
      ],
    },
    {
      type: "cta",
      title: "Turite daug užsakymų el. paštu?",
      lead: "Parodysime, kaip gautas dokumentas tampa užsakymu, ir įvertinsime, ar nuskaitymas jums tiks.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      ],
    },
  ],
};
