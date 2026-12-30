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
        },
      },
    },
    {
      type: "steps",
      tone: "white",
      title: "Nuo kliento dokumento iki užsakymo sistemoje",
      lead: "Kiekvienas klientas užsakymą siunčia savo formatu. Nuskaitymas pakeičia perrašymą, bet ne vadybininko sprendimą.",
      items: [
        { title: "Gaunamas dokumentas", text: "Klientas atsiunčia užsakymą el. paštu, o jūs laišką persiunčiate į TMS Globe." },
        {
          title: "AI išskiria duomenis",
          text: "Adresai, datos ir krovinio duomenys perkeliami į užsakymo formą.",
        },
        {
          title: "Vadybininkas tikrina",
          text: "Užpildytus laukus mato šalia gauto dokumento, juos pataiso ir papildo.",
        },
        {
          title: "Sukuriamas užsakymas",
          text: "Patvirtinti duomenys tampa kliento užsakymu, kurį galima planuoti.",
        },
      ],
    },
    {
      type: "table",
      widths: [330, 430, 488],
      tone: "gray",
      title: "Pavyzdys: ko nereikia perrašyti ir ką verta patikrinti",
      columns: ["Dokumente parašyta", "Perkeliama į užsakymą", "Ką patikrina vadybininkas"],
      rows: [
        {
          title: "„Vilnius, 01.11, 8–10 val.“",
          cells: [
            "Pakrovimas sausio 11 d., 08:00–10:00",
            "Ar data suprasta teisingai: sausio 11-oji, ne lapkričio 1-oji",
          ],
        },
        {
          title: "„Hamburgas, 01.13, 7–12 val.“",
          cells: ["Iškrovimas sausio 13 d., 07:00–12:00", "Ar tai tas kliento sandėlis, į kurį vežate"],
        },
        {
          title: "„13 t, 13,6 krovimo metro“",
          cells: ["Svoris ir krovimo metrai", "Ar krovinys telpa į numatytą puspriekabę"],
        },
        {
          title: "Kaina dokumente nenurodyta",
          cells: ["Nėra ką perkelti", "Įrašo su klientu sutartą kainą"],
        },
      ],
      note: "Jei klientas neatpažįstamas, jį pasirenka vadybininkas.",
    },
    {
      type: "rows",
      tone: "dark",
      title: "Kada nuskaitymas jums padės",
      items: [
        {
          title: "Daug skirtingų klientų",
          text: "Didžiausia nauda ten, kur užsakymai ateina skirtingais formatais ir kasdien perrašomi rankomis.",
        },
        {
          title: "Pasikartojantys užsakymai",
          text: "Jei maršrutas ir krovinys tie patys, greičiau nukopijuoti ankstesnį užsakymą. AI tam nereikia.",
          link: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
        },
        {
          title: "Jūsų dokumentai",
          text: "Atsiųskite kelis tipinius pavyzdžius. Patikriname, ar jų formatas tinka.",
        },
        {
          title: "Prieiga",
          text: "Nuskaitymą įjungiame įmonėms, kurioms jo reikia. Sąlygas suderiname iš anksto.",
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
          question: "Kada galėsime naudotis?",
          answer: "Kai patikrinsime jūsų dokumentų pavyzdžius ir suderinsime sąlygas, įjungsime funkciją jūsų įmonei.",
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
