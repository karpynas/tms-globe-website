import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/diegimas/",
  title: "Transporto sistemų diegimas, automatizavimas ir AI | TMS Globe",
  description: "Diegiame TMS Globe, tobuliname ir jungiame turimas sistemas, automatizuojame darbus, kuriame AI sprendimus, ataskaitas ir įrankius transporto įmonėms.",
  service: "Transporto sistemų diegimas, automatizavimas ir individualūs AI sprendimai",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Paslaugos", href: "/lt/paslaugos/" },
        { label: "Diegimas" },
      ],
      title: "Transporto sistemų diegimas, automatizavimas ir AI sprendimai",
      size: 48,
      lead: "Sujungiame procesus, sistemas ir duomenis, kad technologijos dirbtų kartu su jūsų komanda.",
      actions: [
        { label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" },
        { label: "Kas lemia kainą", href: "/lt/kainodara/", variant: "secondary" },
      ],
      media: {
        kind: "systemsScene",
        scene: {
          label: "Judanti schema: padrikos programos susiejamos į bendrą darbo eigą, o duomenys virsta aiškia informacija ir sprendimais",
          steps: [
            { name: "Padrikos sistemos", text: "Kiekviena sistema žino tik dalį istorijos." },
            { name: "Tvarka", text: "Procesai ir sistemos ima veikti kartu." },
            { name: "Automatizavimas", text: "Rutina pasitraukia į antrą planą." },
            { name: "Sprendimai", text: "Sprendimai remiasi visu vaizdu." },
          ],
        },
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
          text: "Pritaikome sistemą jūsų darbo ritmui ir lydime komandą nuo pirmos dienos.",
          points: ["Sprendimas pagal jūsų veiklą", "Nuoseklus perėjimas", "Užtikrintai dirbanti komanda"],
          link: { label: "Ką apima TMS Globe", href: "/lt/tms-sistema/" },
        },
        {
          tag: "Turimos sistemos",
          title: "Jau dirbate su kitomis sistemomis",
          text: "Atskleidžiame daugiau to, ką jūsų sistemos jau gali, ir sujungiame jas tarpusavyje.",
          points: [
            "Geriau išnaudojamos funkcijos",
            "Apgalvotas automatizavimas",
            "Įvertintos duomenų mainų galimybės",
          ],
          link: { label: "Procesų analizė", href: "/lt/paslaugos/procesu-analize/" },
        },
        {
          tag: "Individualus poreikis",
          title: "Ieškote sprendimo, kurio dar nėra",
          text: "Idėją paverčiame aiškia užduotimi ir atvirai įvertiname, ar ją verta įgyvendinti.",
          points: ["Įrankiai jūsų procesui", "Ataskaitos pagal jūsų rodiklius", "AI, pritaikytas jūsų duomenims"],
          link: { label: "Automatizavimo galimybės", href: "#automatizavimas" },
        },
      ],
      columns: 3,
    },
    {
      type: "rows",
      id: "kryptys",
      tone: "white",
      title: "Ką įgyvendiname",
      items: [
        {
          title: "TMS Globe diegimas ir konfigūravimas",
          text: "Pritaikome sistemą įmonės tvarkai, perkeliame duomenis ir paruošiame komandą.",
        },
        {
          title: "Turimų sistemų tobulinimas ir integravimas",
          text: "Atskleidžiame esamų sistemų galimybes ir, kai jos tai leidžia, sujungiame duomenis.",
        },
        {
          title: "Darbo procesų automatizavimas",
          text: "Rutiną perleidžiame technologijoms, kad žmonėms liktų laiko sprendimams.",
        },
        {
          title: "Individualūs AI sprendimai",
          text: "AI taikome ten, kur svarbu greitai suprasti dokumentus, informaciją ar duomenų ryšius.",
        },
        {
          title: "Individualūs įrankiai, ataskaitos ir funkcijos",
          text: "Kuriame tai, kas atspindi jūsų veiklos savitumą ir netelpa į standartines funkcijas.",
        },
      ],
    },
    {
      type: "cycle",
      tone: "gray",
      title: "Sistema dirba, žmogus sprendžia",
      lead: "Skaitmenizuotas valdymo ciklas sukasi be papildomo raginimo, o žmogaus dėmesys lieka ten, kur jo patirtis svarbiausia.",
      steps: [
        { title: "Užklausa", text: "AI supranta kliento poreikį" },
        { title: "Planas", text: "Sistema įvertina galimybes", decision: "Kaina ir įsipareigojimai" },
        { title: "Vykdymas", text: "Reiso eiga stebima nuolat", decision: "Išimtys ir rizika" },
        { title: "Dokumentai", text: "Susiejami su reisu savaime" },
        { title: "Atsiskaitymas", text: "Parengiamas iš tų pačių duomenų" },
        { title: "Įžvalgos", text: "AI pastebi tendencijas", decision: "Kryptis ir prioritetai" },
      ],
      note: "Schema principinė. Automatizavimo apimtis priklauso nuo jūsų procesų ir naudojamų sistemų galimybių.",
    },
    {
      type: "assist",
      id: "automatizavimas",
      tone: "white",
      title: "Automatizuota vadybininko diena",
      lead: "Automatizavimas nepakeičia vadybininko. Jis grąžina laiką klientams, deryboms ir sprendimams.",
      areas: [
        { title: "Užklausos ir užsakymai", text: "Laiškas ar dokumentas tampa užsakymu, paruoštu peržiūrai." },
        { title: "Komunikacija", text: "Klientas, vairuotojas ir komanda remiasi ta pačia informacija." },
        { title: "Reisų priežiūra", text: "Dėmesio prašo tik tie reisai, kuriems jo iš tiesų reikia." },
        { title: "Dokumentai ir atsiskaitymas", text: "Reiso duomenys patys nukeliauja iki sąskaitos ir apskaitos." },
      ],
      desk: {
        label: "Pavyzdys: užklausa, reiso variantai, dokumentai ir sąskaita parengiami automatiškai, o vadybininkas pasirenka, kaip spręsti galimą vėlavimą",
        doneTitle: "Įvyko savaime",
        done: [
          { title: "Užklausa paversta užsakymu", by: "AI" },
          { title: "Reiso variantai palyginti", by: "AI" },
          { title: "Dokumentai susieti su reisu", by: "Sistema" },
          { title: "Sąskaita parengta", by: "Sistema" },
        ],
        askTitle: "Laukia jūsų sprendimo",
        ask: "Reisas į Hamburgą gali vėluoti",
        options: [
          { title: "Suderinti naują laiką", text: "Pranešimas klientui paruoštas" },
          { title: "Perduoti kitam vilkikui", text: "Rastas laisvas vilkikas" },
        ],
      },
      note: "TMS Globe jau nuskaito užsakymus, keičiasi duomenimis su GPS ir apskaitos sistemomis, primena apie terminus ir per AI atsako į klausimus apie jūsų duomenis. Kitus sprendimus kuriame individualiai, įvertinę technines galimybes.",
      link: { label: "AI galimybės", href: "/lt/ai/" },
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo poreikio iki veikiančio sprendimo",
      items: [
        { title: "Nemokamas pokalbis", text: "Per 30 minučių aptariame jūsų tikslus ir kam sprendimas turėtų padėti." },
        {
          title: "Įvertinimas",
          text: "Patikriname technines galimybes. Jei reikia išsamios analizės, jos kainą suderiname iš anksto.",
        },
        { title: "Susitarimas", text: "Suderiname darbų apimtį, eigą ir kainą." },
        { title: "Įgyvendinimas", text: "Kuriame etapais ir tikriname su tikromis jūsų situacijomis." },
        { title: "Naudojimas", text: "Padedame komandai perprasti sprendimą ir jį tobuliname pagal patirtį." },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar galite automatizuoti darbą, jei naudojame kitą TMS?",
          answer: "Tai priklauso nuo to, ar jūsų programa leidžia pasiekti duomenis per sąsają (API) arba failus. Pirmiausia tai patikriname ir tik tada siūlome sprendimą.",
        },
        {
          question: "Kiek trunka ir kainuoja darbai?",
          answer: "Kaina ir trukmė priklauso nuo poreikio ir sutartos apimties. Jas suderiname prieš pradėdami darbą.",
        },
        {
          question: "Ar diegiant reikės stabdyti darbą?",
          answer: "Perėjimą galima planuoti etapais, pavyzdžiui, nuo sutartos datos naujus užsakymus registruoti jau naujoje sistemoje, o kitas dalis prijungti vėliau.",
        },
        {
          question: "Ko reikės iš mūsų?",
          answer: "Žmogaus, kuris žino darbo eigą ir gali priimti sprendimus, bei tikrų užsakymų ar dokumentų pavyzdžių sprendimui išbandyti.",
        },
        {
          question: "Ar perkelsite istorinius duomenis?",
          answer: "Priklauso nuo jų formato ir kokybės. Tai įvertiname prieš diegimą.",
        },
        {
          question: "Ar padedate po paleidimo?",
          answer: "Taip. Pagalbos apimtį ir sąlygas suderiname kartu su darbais.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "TMS Globe AI funkcijos",
          text: "Užsakymų nuskaitymas ir AI analitika",
          href: "/lt/ai/",
        },
        {
          title: "Integracijos",
          text: "Su kokiomis sistemomis jau dirbame",
          href: "/lt/integracijos/",
        },
        {
          title: "Procesų analizė",
          text: "Kai dar neaišku, ką verta keisti",
          href: "/lt/paslaugos/procesu-analize/",
        },
      ],
    },
    {
      type: "cta",
      title: "Papasakokite, ką norite pakeisti",
      lead: "Per nemokamą 30 minučių pokalbį aptarsime poreikį ir galimas kryptis.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
    },
  ],
};
