import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/kaip-organizuoti-vilkiku-remontus/",
  title: "Kaip organizuoti vilkikų remontus ir techninę priežiūrą",
  description: "Penki žingsniai: gedimų registravimas, skubumas, servisas pagal reisus, atsakomybės ir išlaidos. Taip pat mėnesio patikros sąrašas.",
  sections: [
    {
      type: "articleHero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Žinių centras", href: "/lt/ziniu-centras/" },
        { label: "Kaip organizuoti remontus" },
      ],
      title: "Kaip organizuoti vilkikų remontus ir techninę priežiūrą?",
      lead: "Visus gedimus registruokite vienoje vietoje, atskirkite skubius darbus nuo planinių, servisą derinkite su reisais, o baigtą remontą susiekite su sąskaita.",
      meta: "Praktiniai patarimai · 2 min. skaitymo",
      author: { initials: "AJ", name: "Andrius Juknevičius", role: "Transporto procesai ir konsultavimas" },
    },
    {
      type: "article",
      sections: [
        {
          title: "1. Registruokite gedimus vienoje vietoje",
          blocks: [
            {
              type: "paragraph",
              text: "Žinutė vadybininkui nėra registras. Kiekvieną gedimą, net smulkų, įrašykite prie vilkiko numerio. Pakanka atsakyti į tris klausimus:",
            },
            {
              type: "list",
              marker: "check",
              items: [
                "Kas pastebėta ir kada?",
                "Ar vilkikas gali važiuoti toliau?",
                "Kas atsakingas už kitą žingsnį?",
              ],
            },
          ],
        },
        {
          title: "2. Atskirkite skubius darbus nuo planinių",
          blocks: [
            {
              type: "definitions",
              rows: [
                ["Saugumas", "Stabdžiai, padangos, žibintai. Tvarkoma prieš kitą reisą."],
                ["Gedimas, galintis sustabdyti", "Tvarkoma artimiausią laisvą dieną."],
                ["Planinis aptarnavimas", "Planuojama pagal ridą arba datą."],
                ["Patogumas ir išvaizda", "Galima atlikti kartu su kitu darbu."],
              ],
            },
            {
              type: "paragraph",
              text: "Dėl saugumo sprendžia ne lentelė, o kompetentingas mechanikas. Jei kyla abejonių, vilkikas nevažiuoja.",
            },
          ],
        },
        {
          title: "3. Derinkite servisą su reisais",
          blocks: [
            {
              type: "paragraph",
              text: "Remonto data turi būti matoma ten pat, kur planuojami reisai. Tada vadybininkas gali parinkti krovinį, po kurio vilkikas grįžta netoli serviso, ir nereikia atšaukti jau pažadėto reiso.",
            },
            {
              type: "image",
              image: {
                src: "/images/planavimo-kalendorius-fragmentas4.webp",
                alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
                width: 800,
                height: 430,
              },
              caption: "Planavimo kalendorius: prie vilkiko matyti remonto žyma, demonstraciniai duomenys",
            },
          ],
        },
        {
          title: "4. Paskirkite atsakomybes",
          blocks: [
            {
              type: "definitions",
              rows: [
                ["Vairuotojas", "Praneša apie gedimą iš karto, kai jį pastebi."],
                ["Mechanikas arba parko vadovas", "Įvertina skubumą ir parenka servisą."],
                ["Vadybininkas", "Suderina remonto laiką su reisais."],
                ["Finansų specialistas", "Susieja tiekėjo sąskaitą su remontu."],
              ],
            },
            {
              type: "paragraph",
              text: "Mažoje įmonėje kelias pareigas gali turėti tas pats žmogus. Svarbiausia, kad būtų aišku, kas atsako.",
            },
          ],
        },
        {
          title: "5. Užbaigtą darbą susiekite su sąskaita",
          blocks: [
            {
              type: "paragraph",
              text: "Kai prie remonto nurodytas tiekėjas, atlikti darbai ir suma, po metų galite palyginti vilkikus ir nuspręsti, kurį laikyti, o kurį keisti.",
            },
            {
              type: "video",
              id: "B2IZsPLt3nk",
              title: "Remontų planavimas ir istorija",
              caption: "Vaizdo įrašas „Remontų planavimas ir istorija“ · 2 min. 46 s",
            },
          ],
        },
        {
          title: "Ką peržiūrėti kas mėnesį",
          blocks: [
            {
              type: "list",
              marker: "check",
              items: [
                "Kiek dienų vilkikai stovėjo servise.",
                "Kurie gedimai kartojasi.",
                "Kiek išleista kiekvienam vilkikui.",
                "Kas baigiasi per artimiausias 60 dienų: apžiūra, draudimas, tachografo patikra.",
              ],
            },
            {
              type: "callout",
              title: "Pradėkite nuo vieno vilkiko",
              text: "Surašykite jo paskutinių metų remontus su datomis ir sumomis. Pamatysite, kokios informacijos trūksta, ir žinosite, ką registruoti toliau.",
            },
          ],
        },
      ],
      image: {
        src: "/images/vilkiko-apziura-fragmentas.webp",
        alt: "Darbuotoja su ryškia liemene apžiūri vilkiką",
        width: 1312,
        height: 440,
      },
      product: {
        tag: "Susijęs produktas",
        title: "Remontų valdymas",
        text: "Remonto poreikiai, planas, istorija ir susijusios išlaidos.",
        href: "/lt/tms-sistema/remontu-valdymas/",
      },
      toc: [
        "1. Registruokite gedimus vienoje vietoje",
        "2. Atskirkite skubius darbus nuo planinių",
        "3. Derinkite servisą su reisais",
        "4. Paskirkite atsakomybes",
        "5. Užbaigtą darbą susiekite su sąskaita",
        "Ką peržiūrėti kas mėnesį",
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar smulkius gedimus irgi verta registruoti?",
          answer: "Taip. Iš pasikartojančių smulkmenų dažnai matyti didesnė problema.",
        },
        {
          question: "Kas turėtų pildyti registrą?",
          answer: "Vienas atsakingas žmogus, bet pranešti apie gedimą turi galėti kiekvienas vairuotojas.",
        },
        {
          question: "Kada planuoti kitą aptarnavimą?",
          answer: "Iš karto, kai užbaigiate dabartinį. Datą arba ridą įrašykite prie vilkiko.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        { title: "Remontų valdymas", text: "", href: "/lt/tms-sistema/remontu-valdymas/" },
        {
          title: "Transporto parko valdymas",
          text: "",
          href: "/lt/tms-sistema/transporto-parko-valdymas/",
        },
        {
          title: "Straipsnis: nuo Excel iki TMS",
          text: "",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pažiūrėkite, kaip remontai valdomi sistemoje",
      lead: "Per gyvą demonstraciją parodysime remontų planą, istoriją ir ryšį su kalendoriumi.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
