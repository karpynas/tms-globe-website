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
        kind: "aiFlow",
        flow: {
          label:
            "Galimos eigos pavyzdys: duomenys iš kliento dokumento perkeliami į užsakymą, darbuotojas juos patikrina, reisas įtraukiamas į planą, o jo pajamos ir sąnaudos matomos analizėje.",
          document: { title: "Kliento dokumentas", lines: ["Vilnius – Hamburgas", "01-11, 08:00", "13 t, 13,6 LDM"] },
          order: { title: "Užsakymas", rows: ["Maršrutas", "Pakrovimas", "Krovinys"], check: "Patikrina darbuotojas" },
          plan: { title: "Reisų planas", trip: "Vilnius – Hamburgas" },
          analysis: { title: "Reiso rezultatas", rows: ["Pajamos", "Sąnaudos", "Skirtumas"] },
          note: "Galimos eigos pavyzdys. Ką automatizuoti jūsų įmonėje, sutariame individualiai.",
          pause: "Sustabdyti judesį",
        },
      },
    },
    {
      type: "table",
      id: "automatizavimas",
      widths: [500, 748],
      tone: "white",
      title: "Kur AI gali padėti transporto įmonei",
      lead: "Šiose srityse sprendimus pritaikome individualiai, taip pat ir įmonėms, kurios naudoja kitą TMS ar kelias atskiras programas.",
      columns: ["Kryptis", "Ką galima palengvinti"],
      rows: [
        {
          title: "Transporto užsakymų ir dokumentų automatizavimas",
          cells: ["Duomenys iš laiškų ir dokumentų perkeliami be perrašymo, o trūkstama informacija pastebima iškart."],
        },
        {
          title: "Krovinių pasirinkimo ir kainų vertinimas",
          cells: ["Siūloma kaina palyginama su ankstesniais reisais ir numatomomis sąnaudomis, kol krovinys dar nepriimtas."],
        },
        {
          title: "Reisų planavimas ir transporto panaudojimas",
          cells: ["Viename vaizde matyti laisvi vilkikai, tušti kilometrai ir tai, kaip krovinys dera su kitu pakrovimu."],
        },
        {
          title: "Vairuotojų bei transporto parko valdymas",
          cells: ["Dokumentų galiojimas, darbo laikas, remontai ir priežiūra tikrinami iš anksto, o ne prieš pat reisą."],
        },
        {
          title: "Pasikartojančių administracinių užduočių automatizavimas",
          cells: ["Būsenų atnaujinimas, atsakymų klientams juodraščiai ir nuolatinės suvestinės parengiami be rankinio darbo."],
        },
        {
          title: "Duomenų analizė ir pagalba priimant sprendimus",
          cells: ["Klientai, kryptys ir sąnaudos palyginami pagal laikotarpius, kad sprendimas remtųsi skaičiais."],
        },
      ],
    },
    {
      type: "steps",
      tone: "dark",
      title: "Individualių AI sprendimų analizė, kūrimas ir diegimas",
      lead: "Ne kiekvienam darbui reikia AI. Kartais pakanka paprastos taisyklės arba tvarkingesnio proceso, todėl pradedame nuo analizės.",
      items: [
        {
          title: "Analizuojame darbą",
          text: "Išsiaiškiname, kas kartojasi, kiek tai užima laiko ir kokiomis programomis naudojatės.",
        },
        {
          title: "Įvertiname galimybes",
          text: "Patikriname, kokie duomenys pasiekiami, kur reikia AI ir ar nauda atperka darbą.",
        },
        {
          title: "Kuriame ir bandome",
          text: "Pradedame nuo vieno darbo ir jūsų pavyzdžių. Rezultatą tikrina jūsų darbuotojai.",
        },
        {
          title: "Įdiegiame",
          text: "Įtraukiame sprendimą į kasdienę eigą, apmokome žmones ir pagal pastabas tobuliname.",
        },
      ],
      link: { label: "Diegimas ir individualūs sprendimai", href: "/lt/paslaugos/diegimas/" },
    },
    {
      type: "cards",
      tone: "gray",
      title: "AI funkcijos TMS Globe sistemoje",
      size: "large",
      lead: "Šios dvi funkcijos jau sukurtos. Jas įjungiame TMS Globe naudotojams, kuriems jų reikia.",
      items: [
        {
          tag: "Užsakymams suvesti",
          title: "AI užsakymų nuskaitymas",
          text: "Iš kliento atsiųsto dokumento į užsakymo formą perkeliami adresai, datos ir krovinys.",
          points: [
            "Klientai siunčia savo įprastus dokumentus",
            "Be patvirtinimo užsakymas nesukuriamas",
          ],
          link: { label: "Kaip vyksta nuskaitymas", href: "/lt/ai/uzsakymu-nuskaitymas/" },
        },
        {
          tag: "Duomenims analizuoti",
          title: "AI analitika",
          text: "Savo AI asistento klausiate apie klientus, reisus, išlaidas ir remontus.",
          points: [
            "Atsakymas remiasi jūsų įmonės TMS duomenimis",
            "Duomenys tik skaitomi, nieko pakeisti negalima",
          ],
          link: { label: "Ko galite paklausti", href: "/lt/ai/mcp/" },
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galite padėti, jei naudojame ne TMS Globe?",
          answer: "Taip. Individualius sprendimus aptariame ir su įmonėmis, kurios naudoja kitą sistemą. Pirmiausia įvertiname, kokius duomenis ji leidžia pasiekti, todėl konkretaus sprendimo iš anksto nežadame.",
        },
        {
          question: "Ar AI sprendimus priima už darbuotoją?",
          answer: "Ne. AI parengia duomenis arba atsakymą, o sprendimą priima žmogus. Pavyzdžiui, nuskaitytą užsakymą patvirtina vadybininkas.",
        },
        {
          question: "Kuo AI skiriasi nuo įprasto automatizavimo?",
          answer: "Įprastas automatizavimas veikia pagal aiškią taisyklę, pavyzdžiui, primena apie artėjantį terminą. AI naudingas ten, kur taisyklės nepakanka: skirtingiems dokumentams skaityti ar laisvai užduotiems klausimams atsakyti.",
        },
        {
          question: "Kiek tai kainuoja?",
          answer: "Pirmoji konsultacija nemokama. Analizės, kūrimo ir AI funkcijų kainą suderiname pagal apimtį, prieš pradėdami darbą.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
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
