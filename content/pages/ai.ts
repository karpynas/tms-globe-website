import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ai/",
  title: "AI ir automatizavimas transporto įmonėms | TMS Globe",
  description: "Kur transporto įmonei padeda AI ir automatizavimas: užsakymai, kainos, reisų planavimas, parkas ir duomenų analizė. Sprendimai ir naudojant kitą TMS.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "AI ir automatizavimas" }],
      title: "AI sprendimai ir automatizavimas transporto įmonėms",
      size: 54,
      lead: "Padedame sumažinti pasikartojantį darbą, geriau panaudoti turimus duomenis ir lengviau priimti kasdienius sprendimus.",
      actions: [
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "primary" },
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      ],
      media: {
        kind: "links",
        items: [
          {
            label: "Užsakymai iš klientų laiškų ir dokumentų",
            href: "/lt/ai/uzsakymu-nuskaitymas/",
            text: "AI užsakymų nuskaitymas",
          },
          {
            label: "Klausimai apie savo įmonės duomenis",
            href: "/lt/ai/mcp/",
            text: "AI analitika",
          },
          {
            label: "Darbas, kurį dabar kartojate rankomis",
            href: "#automatizavimas",
            text: "Individualus automatizavimas",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "white",
      title: "Dvi AI galimybės TMS Globe sistemoje",
      size: "large",
      lead: "Jas įjungiame įmonėms, kurioms jų reikia.",
      items: [
        {
          tag: "Užsakymams suvesti",
          title: "AI užsakymų nuskaitymas",
          text: "Iš kliento atsiųsto dokumento į užsakymo formą perkeliami adresai, datos ir krovinys.",
          points: [
            "Tinka, kai klientai užsakymus siunčia skirtingais formatais",
            "Vadybininkas tikrina, o ne perrašo",
            "Be patvirtinimo užsakymas nesukuriamas",
          ],
          link: { label: "Kaip vyksta nuskaitymas", href: "/lt/ai/uzsakymu-nuskaitymas/" },
        },
        {
          tag: "Duomenims analizuoti",
          title: "AI analitika",
          text: "Savo AI asistento klausiate apie klientus, reisus, išlaidas ir remontus.",
          points: [
            "Tinka klausimams, kuriems nėra paruoštos ataskaitos",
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
      id: "automatizavimas",
      widths: [300, 548, 400],
      tone: "gray",
      title: "Ką dar galima automatizuoti",
      lead: "Šiose srityse sprendimus kuriame individualiai. Jų apimtis priklauso nuo jūsų procesų ir turimų duomenų.",
      columns: ["Sritis", "Koks darbas palengvinamas", "Praktinė nauda"],
      rows: [
        {
          title: "Užsakymai ir dokumentai",
          cells: [
            "Duomenų perkėlimas iš laiškų ir dokumentų, trūkstamos informacijos patikra",
            "Mažiau rankinio suvedimo",
          ],
        },
        {
          title: "Kainos ir kroviniai",
          cells: [
            "Pasiūlytos kainos palyginimas su ankstesniais reisais ir numatomomis sąnaudomis",
            "Lengviau nuspręsti, kurį krovinį priimti",
          ],
        },
        {
          title: "Reisai ir užimtumas",
          cells: [
            "Laisvų vilkikų, tuščių kilometrų ir numatomo reiso rezultato vertinimas",
            "Mažiau prastovų ir tuščių kilometrų",
          ],
        },
        {
          title: "Vairuotojai ir transporto parkas",
          cells: [
            "Dokumentų datų, darbo laiko, remontų ir priežiūros stebėjimas",
            "Apie problemą sužinote prieš reisą",
          ],
        },
        {
          title: "Vadybininko užduotys",
          cells: [
            "Būsenų atnaujinimas, atsakymai klientams, pasikartojančios suvestinės",
            "Daugiau laiko klientams ir vežėjams",
          ],
        },
        {
          title: "Veiklos analizė",
          cells: [
            "Klientų, krypčių ir sąnaudų palyginimas pagal laikotarpius",
            "Sprendimai remiasi duomenimis",
          ],
        },
      ],
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo ko pradedame",
      lead: "Individualų sprendimą galime aptarti ir tada, kai naudojate kitą TMS.",
      items: [
        {
          title: "Parodote darbą",
          text: "Papasakojate, kas kartojasi kasdien ir kokiomis programomis naudojatės.",
        },
        {
          title: "Įvertiname",
          text: "Patikriname, kokie duomenys pasiekiami ir ar užduočiai apskritai reikia AI.",
        },
        {
          title: "Suderiname apimtį",
          text: "Sutariame, ką sprendimas atliks, kas tikrins rezultatą ir kiek tai kainuos.",
        },
        {
          title: "Išbandome",
          text: "Pradedame nuo vieno darbo ir jūsų pavyzdžių, tada plečiame.",
        },
      ],
      link: { label: "Diegimas ir individualūs sprendimai", href: "/lt/paslaugos/diegimas/" },
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galite padėti, jei naudojame ne TMS Globe?",
          answer: "Taip, individualų automatizavimo sprendimą galime aptarti ir su kitos TMS naudotojais. Pirmiausia įvertiname, kokius duomenis jūsų sistema leidžia pasiekti.",
        },
        {
          question: "Ar AI sprendimus priima už darbuotoją?",
          answer: "Ne. AI parengia duomenis arba atsakymą, o sprendimą priima žmogus. Pavyzdžiui, nuskaitytą užsakymą patvirtina vadybininkas.",
        },
        {
          question: "Kiek kainuoja AI galimybės?",
          answer: "AI naudojimas turi atskirų sąnaudų, todėl sąlygas suderiname atskirai nuo sistemos kainos.",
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
      lead: "Aptarkime, kas šiandien užima daugiausia laiko ir ar tai verta automatizuoti.",
      actions: [
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "primary" },
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "secondary" },
      ],
    },
  ],
};
