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
      lead: "Įdiegiame naują sistemą, sutvarkome jau naudojamas ir sukuriame tai, ko jūsų darbui trūksta.",
      actions: [
        { label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" },
        { label: "Kas lemia kainą", href: "/lt/kainodara/", variant: "secondary" },
      ],
      media: {
        kind: "systemsScene",
        scene: {
          label: "Judanti schema: padrikos programos susiejamos į bendrą darbo eigą, o duomenys virsta aiškia informacija ir sprendimais",
          steps: [
            { name: "Padrikos sistemos", text: "Duomenys išsibarstę po skirtingas programas." },
            { name: "Tvarka", text: "Sutvarkome procesą ir susiejame sistemas." },
            { name: "Automatizavimas", text: "Pasikartojantį darbą atlieka automatika ir AI." },
            { name: "Sprendimai", text: "Matote aiškius duomenis ir laiku priimate sprendimus." },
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
          points: ["Įrankis konkrečiam darbui", "Ataskaita pagal jūsų rodiklius", "AI pritaikymas jūsų duomenims"],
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
          text: "Perkeliame duomenis, nustatome teises ir dokumentų šablonus, apmokome darbuotojus.",
        },
        {
          title: "Turimų sistemų tobulinimas ir integravimas",
          text: "Padedame išnaudoti esamas funkcijas, o programas susiejame, kai jos leidžia keistis duomenimis.",
        },
        {
          title: "Darbo procesų automatizavimas",
          text: "Pasikartojančius veiksmus atlieka programa, o patikra ir sprendimai lieka žmogui.",
        },
        {
          title: "Individualūs AI sprendimai",
          text: "AI pritaikome ten, kur reikia skaityti dokumentus, ieškoti informacijos ar analizuoti duomenis.",
        },
        {
          title: "Individualūs įrankiai, ataskaitos ir funkcijos",
          text: "Sukuriame atskirą įrankį arba papildome TMS Globe, kai standartinių galimybių nepakanka.",
        },
      ],
    },
    {
      type: "processMap",
      tone: "gray",
      title: "Programa dirba, žmogus sprendžia",
      lead: "Pavyzdys, kaip užsakymas gali keliauti automatizavus pasikartojančius veiksmus.",
      lanes: [
        { icon: "integrations", title: "Sistema ir AI" },
        { icon: "user", title: "Žmogus", accent: true },
      ],
      steps: [
        { lane: 0, text: "Perskaito gautą užsakymą" },
        { lane: 0, text: "Užpildo duomenis" },
        { lane: 1, text: "Patikrina ir patvirtina" },
        { lane: 0, text: "Perduoda duomenis kitoms sistemoms" },
        { lane: 0, text: "Stebi reisą ir praneša apie nuokrypį" },
        { lane: 1, text: "Priima sprendimą" },
      ],
      note: "Tiksli eiga priklauso nuo jūsų procesų ir nuo to, ar naudojamos sistemos leidžia keistis duomenimis.",
    },
    {
      type: "table",
      id: "automatizavimas",
      widths: [300, 440, 508],
      tone: "white",
      title: "Ką galima automatizuoti",
      lead: "Dalis galimybių jau veikia TMS Globe sistemoje. Kitas įvertiname ir kuriame pagal poreikį.",
      columns: ["Darbas", "Jau veikia TMS Globe", "Vertiname individualiai"],
      rows: [
        {
          title: "Dokumentų ir užsakymų nuskaitymas",
          cells: [
            "AI užpildo užsakymo formą iš kliento dokumento, o vadybininkas ją patikrina ir patvirtina.",
            "Kitų dokumentų nuskaitymas arba duomenų perkėlimas į kitą jūsų naudojamą programą.",
          ],
        },
        {
          title: "Duomenų perdavimas tarp sistemų",
          cells: [
            "Integracijos su LocTracker, Fleethand, Linqo, Wialon ir apskaitos programa „Rivilė“.",
            "Ryšys su kitomis programomis, jei jos leidžia keistis duomenimis.",
          ],
        },
        {
          title: "Įvykių stebėjimas ir pranešimai",
          cells: [
            "Priminimai el. paštu apie artėjančias apžiūras ir besibaigiančius dokumentus.",
            "Pranešimai apie kitus jums svarbius įvykius, pavyzdžiui, vėluojantį reisą ar trūkstamą dokumentą.",
          ],
        },
        {
          title: "AI asistentai",
          cells: [
            "ChatGPT arba Claude atsako į klausimus pagal jūsų TMS Globe duomenis ir jų nekeičia.",
            "Asistentas darbui su kitų sistemų duomenimis ar įmonės dokumentais.",
          ],
        },
        {
          title: "Veiklos ataskaitos",
          cells: [
            "Reiso ir kitos standartinės TMS Globe ataskaitos.",
            "Ataskaita pagal jūsų rodiklius arba kelių sistemų duomenis.",
          ],
        },
      ],
      note: "AI funkcijas ir integracijas TMS Globe naudotojams įjungiame atskirai. Individualius sprendimus siūlome tik patikrinę technines galimybes.",
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo poreikio iki veikiančio sprendimo",
      items: [
        { title: "Nemokamas pokalbis", text: "Per 30 minučių aptariame, ką norite pakeisti ir kas naudosis sprendimu." },
        {
          title: "Įvertinimas",
          text: "Patikriname technines galimybes. Jei reikia išsamios analizės, jos kainą suderiname iš anksto.",
        },
        { title: "Susitarimas", text: "Suderiname darbų apimtį, eigą ir kainą." },
        { title: "Įgyvendinimas", text: "Atliekame darbus ir išbandome su jūsų pavyzdžiais." },
        { title: "Naudojimas", text: "Apmokome komandą ir aptariame, ką dar patikslinti." },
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
