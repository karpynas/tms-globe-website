import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/diegimas/",
  title: "TMS diegimas ir individualūs sprendimai | TMS Globe",
  description: "Kaip vyksta TMS Globe diegimas: duomenų perkėlimas, nustatymai ir mokymai. Individualiai vertiname integracijas ir atskirų darbų automatizavimą.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Paslaugos", href: "/lt/paslaugos/" },
        { label: "Diegimas" },
      ],
      title: "TMS diegimas ir individualūs sprendimai",
      size: 54,
      lead: "Įdiegiame TMS Globe, padedame geriau išnaudoti jau turimas sistemas ir įvertiname individualius poreikius.",
      actions: [
        { label: "Aptarti poreikius", dialog: "needs", variant: "primary" },
        { label: "Kas lemia kainą", href: "/lt/kainodara/", variant: "secondary" },
      ],
      media: {
        kind: "facts",
        compact: true,
        rows: [
          { label: "Kontaktai ir adresai", value: "Įkelta", accent: "blue" },
          { label: "Parko sąrašas", value: "Įkelta", accent: "blue" },
          { label: "Sąskaitos šablonas", value: "Tikrinamas" },
          { label: "GPS integracija", value: "Derinama su tiekėju" },
          { label: "Darbuotojų mokymai", value: "Sausio 14 d." },
        ],
        icon: "check",
        title: "Pasiruošimas diegimui",
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
    },
    {
      type: "cards",
      tone: "gray",
      title: "Kuri situacija jums artimiausia?",
      size: "large",
      items: [
        {
          tag: "Nauja sistema",
          title: "Norite pradėti naudoti TMS Globe",
          text: "Paruošiame sistemą pagal jūsų darbo eigą ir padedame komandai pradėti.",
          points: ["Pasirenkame reikalingas dalis", "Perkeliame duomenis", "Apmokome darbuotojus"],
          link: { label: "Ką apima TMS Globe", href: "/lt/tms-sistema/" },
        },
        {
          tag: "Turimos sistemos",
          title: "Jau dirbate su kitomis sistemomis",
          text: "Žiūrime, kur atsiranda papildomas darbas ir kaip jį sumažinti.",
          points: [
            "Išsiaiškiname, kokių funkcijų trūksta",
            "Randame, ką verta automatizuoti",
            "Patikriname duomenų mainų galimybes",
          ],
          link: { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
        },
        {
          tag: "Individualus poreikis",
          title: "Ieškote sprendimo, kurio dar nėra",
          text: "Aprašome poreikį ir atsakome, ar galime jį įgyvendinti.",
          points: [
            "Nauja TMS Globe funkcija ar ataskaita",
            "Papildoma integracija",
            "Atskiro darbo automatizavimas",
          ],
          link: { label: "Integracijos", href: "/lt/integracijos/" },
        },
      ],
      columns: 3,
      footnote: "Darbą su kitų gamintojų sistemomis vertiname individualiai: pirmiausia patikriname technines galimybes, tada siūlome apimtį.",
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo poreikio iki veikiančio sprendimo",
      items: [
        { title: "Poreikis", text: "Aptariame, ką norite pakeisti ir kas naudosis sprendimu." },
        {
          title: "Įvertinimas",
          text: "Patikriname duomenis, turimas programas ir technines galimybes.",
        },
        { title: "Susitarimas", text: "Suderiname darbų apimtį, eigą ir kainą." },
        { title: "Įgyvendinimas", text: "Atliekame darbus ir išbandome su jūsų pavyzdžiais." },
        { title: "Naudojimas", text: "Apmokome komandą ir aptariame, ką dar patikslinti." },
      ],
    },
    {
      type: "cards",
      tone: "white",
      title: "Kas įeina į TMS Globe diegimą",
      items: [
        {
          title: "Duomenų perkėlimas",
          text: "Iš parengtų failų įkeliame kontaktus, adresus ir parko sąrašą.",
        },
        { title: "Dokumentų šablonai", text: "Sąskaitose nustatome jūsų rekvizitus ir logotipą." },
        {
          title: "Naudotojai ir teisės",
          text: "Nustatome, ką kiekvienas darbuotojas gali matyti ir keisti.",
        },
        {
          title: "GPS ir apskaita",
          text: "Susiejame palaikomas sistemas, jei jas naudojate.",
          link: { label: "Integracijų sąrašas", href: "/lt/integracijos/" },
        },
        {
          title: "Išlaidų importas",
          text: "Parengiame šablonus kuro ir kelių mokesčių failams.",
          link: { label: "Pirkimai ir išlaidos", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
        { title: "Mokymai", text: "Atskirai mokome vadybininkus, parko ir finansų specialistus." },
      ],
      columns: 3,
    },
    {
      type: "rows",
      tone: "gray",
      title: "Kas padeda sklandžiai pradėti",
      items: [
        {
          title: "Atsakingas žmogus",
          text: "Žino jūsų darbo eigą ir gali priimti sprendimus dėl nustatymų.",
        },
        {
          title: "Tikri pavyzdžiai",
          text: "Sistemą bandome su jūsų užsakymais, todėl klausimai paaiškėja dar prieš paleidimą.",
        },
        {
          title: "Pradžia dalimis",
          text: "Pirmiausia paleidžiame svarbiausias dalis, o kitas prijungiame vėliau.",
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar diegiant reikės stabdyti darbą?",
          answer: "Perėjimą prie sistemos galima planuoti etapais, pavyzdžiui, nuo sutartos datos naujus užsakymus registruoti jau joje. Eigą suderiname prieš pradėdami diegimą.",
        },
        {
          question: "Kiek trunka diegimas?",
          answer: "Priklauso nuo reikalingų dalių, duomenų ir integracijų. Eigą suderiname įvertinę poreikį.",
        },
        {
          question: "Ar perkelsite istorinius duomenis?",
          answer: "Priklauso nuo jų formato ir kokybės. Tai įvertiname prieš diegimą.",
        },
        {
          question: "Ar padedate po paleidimo?",
          answer: "Taip. Pagalbos apimtį ir sąlygas suderiname kartu su diegimu.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Kainodara",
          text: "Iš ko susideda sistemos ir diegimo kaina",
          href: "/lt/kainodara/",
        },
        {
          title: "AI ir automatizavimas",
          text: "Kokias AI funkcijas galima įjungti",
          href: "/lt/ai/",
        },
        {
          title: "Nuo Excel iki TMS",
          text: "Straipsnis: kaip pasiruošti pokyčiui",
          href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
        },
      ],
    },
    {
      type: "cta",
      title: "Papasakokite, ką norite pakeisti",
      lead: "Nurodykite, kokias programas naudojate dabar. Pasiūlysime, nuo ko pradėti.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    },
  ],
};
