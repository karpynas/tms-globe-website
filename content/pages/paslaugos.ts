import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/",
  title: "Transporto įmonių procesų skaitmeninimas | TMS Globe",
  description: "Procesų analizė, sistemų diegimas, automatizavimas ir individualūs sprendimai vežėjams bei ekspeditoriams. Padedame ir tada, kai naudojate kitą TMS.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Paslaugos" }],
      title: "Transporto įmonių procesų skaitmeninimas",
      size: 54,
      lead: "Padedame sutvarkyti kasdienę darbo eigą, įdiegti sistemą ir sumažinti rankinį darbą. Dirbame ir su įmonėmis, kurios naudoja kitą TMS arba sistemos dar neturi.",
      actions: [
        { label: "Aptarti poreikius", dialog: "needs", variant: "primary" },
        { label: "Susipažinti su komanda", href: "/lt/apie-mus/", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/komanda-aptaria-procesus.webp",
        alt: "Specialistai prie stalo aptaria įmonės darbo eigą",
        width: 640,
        height: 440,
      },
    },
    {
      type: "cards",
      tone: "white",
      title: "Keturios kryptys, kuriomis galime padėti",
      items: [
        {
          title: "Procesų analizė ir konsultacijos",
          text: "Išsiaiškiname, kaip vyksta darbas, kur jis stringa ir ką verta keisti pirmiausia.",
          link: { label: "Kaip vyksta analizė", href: "/lt/paslaugos/procesu-analize/" },
        },
        {
          title: "Sistemų diegimas",
          text: "Pasiruošiame diegimui, sukonfigūruojame TMS Globe, perkeliame duomenis ir apmokome darbuotojus.",
          link: { label: "Diegimo eiga", href: "/lt/paslaugos/diegimas/" },
        },
        {
          title: "Automatizavimas",
          text: "Mažiname pasikartojantį rankinį darbą. Kur naudinga, pasitelkiame AI.",
          link: { label: "AI ir automatizavimas", href: "/lt/ai/" },
        },
        {
          title: "Individualūs sprendimai",
          text: "Pagal jūsų poreikį įvertiname integraciją, naują ataskaitą ar trūkstamą funkciją.",
          link: { label: "Kaip vertiname poreikį", href: "/lt/paslaugos/diegimas/" },
        },
      ],
      columns: 2,
    },
    {
      type: "table",
      widths: [420, 480, 348],
      tone: "gray",
      title: "Nuo ko pradėti?",
      columns: ["Jūsų situacija", "Nuo ko pradėtume", "Daugiau"],
      rows: [
        {
          title: "Darbas priklauso nuo vieno žmogaus ir jo lentelių",
          cells: [
            "Aprašome darbo eigą ir atsakomybes, kad informacija būtų prieinama visiems.",
            { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
          ],
        },
        {
          title: "Sistema yra, bet dalis darbo vis tiek vyksta Excel",
          cells: [
            "Aiškinamės, ko trūksta: nustatymų, įgūdžių ar aiškesnės tvarkos.",
            { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
          ],
        },
        {
          title: "Tuos pačius duomenis suvedate kelis kartus",
          cells: [
            "Surandame, kur duomenys atsiranda pirmą kartą, ir įvertiname integraciją.",
            { label: "Integracijos", href: "/lt/integracijos/" },
          ],
        },
        {
          title: "Ieškote TMS, bet nežinote, ko iš jos reikia",
          cells: [
            "Sutariame, kas turi veikti pirmiausia, ir parodome, kaip tai atrodo TMS Globe.",
            { label: "Diegimas", href: "/lt/paslaugos/diegimas/" },
          ],
        },
      ],
    },
    {
      type: "cards",
      tone: "dark",
      title: "Galime padėti ir tada, kai TMS Globe nenaudojate",
      size: "large",
      items: [
        {
          title: "Naudojate kitą TMS",
          text: "Pirmiausia ieškome, kaip geriau išnaudoti tai, ką jau turite.",
          points: [
            "Peržiūrime, kaip sistema naudojama kasdien",
            "Randame dvigubą darbą tarp programų",
            "Įvertiname, ką galima automatizuoti",
          ],
        },
        {
          title: "Sistemos dar neturite",
          text: "Padedame suprasti, ko jums reikia, prieš renkantis programą.",
          points: [
            "Aprašome dabartinę darbo eigą",
            "Atskiriame būtinus poreikius nuo pageidavimų",
            "Suplanuojame pirmus žingsnius",
          ],
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galima užsakyti tik vieną paslaugą?",
          answer: "Taip. Galite pradėti nuo analizės, o dėl diegimo ar automatizavimo apsispręsti vėliau.",
        },
        {
          question: "Kiek kainuoja paslaugos?",
          answer: "Kaina priklauso nuo darbų apimties. Ją suderiname prieš pradėdami darbą.",
        },
        {
          question: "Ar dirbate su mažomis įmonėmis?",
          answer: "Taip. TMS Globe sukūrėme mažoms ir vidutinėms transporto įmonėms, todėl jų kasdienybę pažįstame.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        { title: "Kainodara", text: "Kas lemia sistemos ir darbų kainą", href: "/lt/kainodara/" },
        {
          title: "Nuo Excel iki TMS",
          text: "Straipsnis: kaip skaitmenizuoti mažą įmonę",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
        { title: "TMS Globe sistema", text: "Kokius darbus ji apima", href: "/lt/tms-sistema/" },
      ],
    },
    {
      type: "cta",
      title: "Kas šiandien labiausiai stabdo darbą?",
      lead: "Trumpai aprašykite situaciją. Pasiūlysime, nuo ko pradėti.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    },
  ],
};
