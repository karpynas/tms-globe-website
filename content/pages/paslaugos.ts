import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/",
  title: "Transporto įmonių skaitmenizavimas | TMS Globe",
  description: "Tobuliname transporto įmonių procesus, diegiame sistemas, automatizuojame rankinį darbą ir pritaikome AI. Dirbame ir su įmonėmis, kurios TMS Globe nenaudoja.",
  service: "Transporto įmonių skaitmenizavimas",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Paslaugos" }],
      title: "Padedame transporto įmonėms dirbti efektyviau ir augti",
      size: 54,
      lead: "Tobuliname procesus, diegiame sistemas, automatizuojame rankinį darbą ir kuriame individualius AI sprendimus.",
      actions: [
        { label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" },
        { label: "Susipažinti su komanda", href: "/lt/apie-mus/", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/komanda-aptaria-procesus.webp",
        alt: "Įmonės darbo eigos schema ant stalo, už lango stovi vilkikai",
        width: 640,
        height: 440,
      },
    },
    {
      type: "cards",
      tone: "white",
      title: "Keturios paslaugų kryptys",
      items: [
        {
          title: "Procesų analizė ir konsultavimas",
          text: "Išsiaiškiname, kas stabdo darbą, ir sutariame, ką verta keisti pirmiausia.",
          link: { label: "Kaip vyksta analizė", href: "/lt/paslaugos/procesu-analize/" },
        },
        {
          title: "Sistemų diegimas",
          text: "Įdiegiame TMS Globe arba padedame geriau išnaudoti programas, kurias jau turite.",
          link: { label: "Ką apima diegimas", href: "/lt/paslaugos/diegimas/" },
        },
        {
          title: "Automatizavimas ir AI",
          text: "Randame pasikartojantį darbą ir įvertiname, kurią jo dalį gali atlikti programa ar AI.",
          link: { label: "Automatizavimo galimybės", href: "/lt/paslaugos/diegimas/#automatizavimas" },
        },
        {
          title: "Individualūs sprendimai",
          text: "Kuriame įrankius, ataskaitas ir funkcijas, kurių jūsų darbui trūksta.",
          link: { label: "Ką galime sukurti", href: "/lt/paslaugos/diegimas/#kryptys" },
        },
      ],
      columns: 2,
    },
    {
      type: "table",
      widths: [420, 500, 328],
      tone: "gray",
      title: "Kada verta imtis pokyčių",
      columns: ["Jūsų situacija", "Nuo ko pradedame", "Paslauga"],
      rows: [
        {
          title: "Užsakymų daugėja, o darbo tvarka liko ta pati",
          cells: [
            "Įvertiname, kurie procesai neatlaikys didesnio krūvio ir ką sutvarkyti iš anksto.",
            { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
          ],
        },
        {
          title: "Renkatės pirmą sistemą arba keičiate turimą",
          cells: [
            "Sutariame, ką sistema turi atlikti, ir suplanuojame perėjimą.",
            { label: "Sistemų diegimas", href: "/lt/paslaugos/diegimas/" },
          ],
        },
        {
          title: "Daug laiko atima rankinis darbas",
          cells: [
            "Randame, kur duomenys perrašomi, ir atrenkame, ką verta automatizuoti.",
            { label: "Automatizavimas ir AI", href: "/lt/paslaugos/diegimas/#automatizavimas" },
          ],
        },
        {
          title: "Programos tarpusavyje nesusietos",
          cells: [
            "Patikriname, ar jos gali keistis duomenimis ir ką naudinga sujungti.",
            { label: "Sistemų integravimas", href: "/lt/paslaugos/diegimas/#kryptys" },
          ],
        },
        {
          title: "Trūksta aiškaus veiklos vaizdo",
          cells: [
            "Sutariame, kokių rodiklių reikia sprendimams ir iš kur imti jiems duomenis.",
            { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
          ],
        },
      ],
    },
    {
      type: "columns",
      tone: "dark",
      title: "TMS Globe naudoti nebūtina",
      lead: "Pirmiausia žiūrime, ką galima pagerinti su tuo, ką jau turite.",
      items: [
        {
          title: "Naudojate kitą TMS",
          text: "Ieškome, kaip geriau ją išnaudoti ir kur atsiranda papildomas darbas.",
        },
        {
          title: "Dirbate keliose programose",
          text: "Aiškinamės, kur dubliuojasi duomenys ir ką galima susieti.",
        },
        {
          title: "Sistemos dar neturite",
          text: "Padedame atskirti būtinus poreikius nuo pageidavimų dar prieš renkantis programą.",
        },
      ],
    },
    {
      type: "cards",
      tone: "gray",
      title: "Nuo pirmo pokalbio iki darbų",
      size: "large",
      items: [
        {
          tag: "Nemokamai, 30 minučių",
          title: "Pirminė konsultacija",
          text: "Pokalbis, po kurio aiškiau, ar ir kuo galime padėti.",
          points: ["Aptariame įmonės situaciją", "Įvardijame svarbiausius poreikius", "Aptariame galimas tolesnes kryptis"],
        },
        {
          tag: "Kaina pagal sutartą apimtį",
          title: "Išsami analizė ir įgyvendinimas",
          text: "Darbus pradedame tik suderinę jų apimtį ir kainą.",
          points: ["Procesų analizė ir pokyčių planas", "Sistemų diegimas ir integravimas", "Automatizavimas ir individualūs sprendimai"],
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ką reiškia transporto įmonės skaitmenizavimas?",
          answer: "Užsakymų, reisų, dokumentų ir finansų duomenys tvarkomi susietose sistemose, o ne atskirose lentelėse ir laiškuose. Informacija suvedama vieną kartą ir naudojama visuose darbo etapuose.",
        },
        {
          question: "Ar galima užsakyti tik vieną paslaugą?",
          answer: "Taip. Galite pradėti nuo analizės, o dėl diegimo ar automatizavimo apsispręsti vėliau.",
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
        {
          title: "Nuo Excel iki TMS",
          text: "Straipsnis: kaip skaitmenizuoti mažą įmonę",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
        { title: "TMS Globe sistema", text: "Kokius darbus ji apima", href: "/lt/tms-sistema/" },
        { title: "Kainodara", text: "Kas lemia sistemos ir darbų kainą", href: "/lt/kainodara/" },
      ],
    },
    {
      type: "cta",
      title: "Kas šiandien labiausiai stabdo darbą?",
      lead: "Aptarkime tai per nemokamą 30 minučių pokalbį.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
    },
  ],
};
