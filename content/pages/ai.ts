import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ai/",
  title: "AI transporto įmonėms: ką jau galite naudoti | TMS Globe",
  description: "Kur transporto įmonei padeda AI, o kur pakanka TMS: užsakymų nuskaitymas iš dokumentų, įmonės duomenų analizė ir kaip pradėti.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "AI ir automatizavimas" }],
      title: "AI sprendimai ir automatizavimas transporto įmonėms",
      size: 54,
      lead: "AI pritaikome ten, kur vadybininkas perrašinėja dokumentus arba ieško atsakymo keliose lentelėse.",
      actions: [{ label: "Aptarti panaudojimą", dialog: "needs", variant: "primary" }],
      media: {
        kind: "links",
        items: [
          {
            label: "Perrašome užsakymus iš klientų laiškų ir dokumentų",
            href: "/lt/ai/uzsakymu-nuskaitymas/",
            text: "AI užsakymų nuskaitymas",
          },
          {
            label: "Atsakymo ieškome keliose lentelėse",
            href: "/lt/ai/mcp/",
            text: "AI analitika",
          },
          {
            label: "Rankomis kartojame kitą darbą",
            href: "/lt/paslaugos/procesu-analize/",
            text: "Procesų analizė ir konsultacijos",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "white",
      title: "Dvi AI galimybės TMS Globe sistemoje",
      size: "large",
      lead: "Abi įjungiame toms įmonėms, kurioms jų reikia. Kitų darbų automatizavimą įgyvendiname individualiai.",
      items: [
        {
          tag: "Užsakymams suvesti",
          title: "AI užsakymų nuskaitymas",
          text: "Iš kliento atsiųsto dokumento į užsakymo formą perkeliami adresai, datos ir krovinys.",
          points: [
            "Tinka, kai užsakymai ateina skirtingais formatais",
            "Vadybininkas tikrina, o ne perrašo",
            "Be patvirtinimo užsakymas nesukuriamas",
          ],
          link: { label: "Kaip vyksta nuskaitymas", href: "/lt/ai/uzsakymu-nuskaitymas/" },
        },
        {
          tag: "Duomenims analizuoti",
          title: "AI analitika",
          text: "Savo ChatGPT ar Claude pokalbyje klausiate apie užsakymus, išlaidas, remontus ir terminus.",
          points: [
            "Tinka klausimams, kuriems nėra ataskaitos",
            "Atsakymas remiasi jūsų įmonės TMS duomenimis",
            "Duomenys tik skaitomi, nieko pakeisti negalima",
          ],
          link: { label: "Ko galite paklausti", href: "/lt/ai/mcp/" },
        },
      ],
      columns: 2,
    },
    {
      type: "table",
      widths: [300, 500, 448],
      tone: "gray",
      title: "Ką atlieka pati TMS, o kur padeda AI",
      lead: "TMS Globe valdo kasdienius procesus, o AI juos papildo: perkelia duomenis iš dokumentų ir atsako į laisva forma užduotus klausimus.",
      columns: ["Darbas", "TMS Globe", "AI"],
      rows: [
        {
          title: "Naujas užsakymas",
          cells: [
            "Užsakymo forma, adresų knyga, ankstesnio užsakymo kopija",
            "Užpildo laukus iš gauto dokumento",
          ],
        },
        {
          title: "Įmonės rodikliai",
          cells: [
            "Nuolatinės ataskaitos pagal tas pačias taisykles",
            "Atsako į papildomus, iš anksto nenumatytus klausimus",
          ],
        },
        {
          title: "Terminai ir apžiūros",
          cells: [
            "Priminimai el. paštu nustatytomis dienomis",
            "Atsako, kurių dokumentų galiojimas netrukus baigsis",
          ],
        },
        {
          title: "Vilkikų remontai",
          cells: ["Remontų planas ir istorija", "Atsako, kurių vilkikų remontai kainavo daugiausia"],
        },
      ],
    },
    {
      type: "steps",
      tone: "dark",
      title: "Kaip pradėti naudoti AI",
      items: [
        {
          title: "Parodote darbą",
          text: "Atsiunčiate kelis užsakymų pavyzdžius arba klausimus, į kuriuos dabar atsakote ranka.",
        },
        {
          title: "Patikriname",
          text: "Parenkame, kas jūsų darbui tinka geriausiai: AI, sistemos nustatymas ar integracija.",
        },
        {
          title: "Suderiname sąlygas",
          text: "Sutariame, kas naudosis, kokius duomenis pasieks ir kiek tai kainuos.",
        },
        {
          title: "Įjungiame",
          text: "Galimybė atsiranda jūsų įmonės paskyroje. Darbą tęsiate toje pačioje sistemoje.",
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar AI funkcijos įskaičiuotos į sistemos kainą?",
          answer: "AI naudojimas turi atskirų sąnaudų, todėl sąlygos aptariamos atskirai.",
        },
        {
          question: "Ar galite automatizuoti kitą mūsų darbą?",
          answer: "Tokį sprendimą kuriame individualiai. Pradedame nuo proceso analizės, o apimtį suderiname prieš pradėdami darbą.",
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
          text: "Kur patenka nuskaitytas užsakymas",
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Finansai ir pelningumas",
          text: "Kokias ataskaitas sistema parengia pati",
          href: "/lt/tms-sistema/finansai-ir-pelningumas/",
        },
        {
          title: "Procesų analizė",
          text: "Kaip randame darbą, kurį verta automatizuoti",
          href: "/lt/paslaugos/procesu-analize/",
        },
      ],
    },
    {
      type: "cta",
      title: "Kurį darbą norėtumėte palengvinti?",
      lead: "Aprašykite jį paprastai, o mes pasiūlysime, nuo ko pradėti.",
      actions: [{ label: "Aptarti panaudojimą", dialog: "needs", variant: "primary" }],
    },
  ],
};
