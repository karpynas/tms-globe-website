import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/procesu-analize/",
  title: "Transporto procesų analizė ir konsultavimas | TMS Globe",
  description: "Įvertiname transporto įmonės darbo eigą, atsakomybes, sistemas ir rodiklius. Parengiame pokyčių planą ir padedame jį įgyvendinti.",
  service: "Transporto procesų analizė ir konsultavimas",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Paslaugos", href: "/lt/paslaugos/" },
        { label: "Procesų analizė" },
      ],
      title: "Transporto procesų analizė ir konsultavimas",
      size: 54,
      lead: "Pažvelgiame į įmonės darbą kaip į visumą ir padedame pasirinkti pokyčius, kurie iš tiesų vertingi.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
      media: {
        kind: "image",
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 640,
        height: 440,
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Pirmiausia procesas, tada programa",
      paragraphs: [
        "Technologija sustiprina tai, kas jau yra: aiškią tvarką paverčia pranašumu, o neaiškią – brangesniu rūpesčiu.",
        "Todėl pradedame nuo to, kaip priimami sprendimai ir kaip susikalba komandos. Tik tada vertiname, kur padės sistema, automatizavimas ar AI, o kur užteks paprastesnio susitarimo.",
        "Analizę atlieka komanda, kuri išmano ir transporto operacijas, ir sistemas: programinę įrangą krovinių vežimo įmonėms kuriame daugiau nei 10 metų.",
      ],
    },
    {
      type: "processMap",
      tone: "gray",
      title: "Ką atskleidžia procesų analizė",
      lead: "Kiekviena grandis gali dirbti gerai, o rezultatas vis tiek vėluoti. Neretai atsakymas slypi ne pačiuose darbuose, o tarp jų.",
      lanes: ["Užsakymai", "Planavimas", "Vykdymas", "Finansai"],
      steps: [
        { lane: 0, text: "Kliento užklausa" },
        { lane: 0, text: "Pasiūlymas", wait: true, mark: 1 },
        { lane: 1, text: "Reiso planas", returns: true, mark: 2 },
        { lane: 2, text: "Pervežimas" },
        { lane: 2, text: "Dokumentai", wait: true, mark: 3 },
        { lane: 3, text: "Atsiskaitymas", wait: true, mark: 4 },
        { lane: 0, text: "Kitas užsakymas" },
      ],
      findings: [
        { title: "Sprendimų ritmas", text: "Kas lemia, kaip greitai užklausa virsta planu, ir kiek tam reikia derinimo." },
        { title: "Informacijos kelias", text: "Kaip žinios pasiekia kitą komandą ir ar visi remiasi ta pačia situacija." },
        { title: "Sistemų vaidmuo", text: "Kiek naudojamos programos palaiko darbo eigą ir kur prasmingas automatizavimas ar AI." },
        { title: "Grįžtamasis ryšys", text: "Ar reiso rezultatas laiku tampa pagrindu kitai kainai, maršrutui ar susitarimui." },
      ],
      note: "Schema principinė. Jūsų įmonės eigą aprašome kartu su žmonėmis, kurie ją geriausiai pažįsta.",
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo analizės iki įgyvendintų pokyčių",
      items: [
        { title: "Konsultacija", text: "Per nemokamą 30 minučių pokalbį aptariame įmonės kryptį ir lūkesčius." },
        { title: "Procesų analizė", text: "Suderinę apimtį ir kainą, įsigiliname į darbo eigą, vaidmenis ir sistemas." },
        { title: "Efektyvinimas", text: "Kartu modeliuojame, kaip ta pati komanda galėtų dirbti sklandžiau." },
        { title: "Pokyčių planas", text: "Susitariame dėl prioritetų, atsakomybių ir siekiamo rezultato." },
        { title: "Įgyvendinimas", text: "Lydime pokyčius nuo naujos tvarkos iki sistemų ir automatizavimo." },
      ],
    },
    {
      type: "media",
      tone: "gray",
      title: "Ne tik planas, bet ir įgyvendinimas",
      paragraphs: [
        "Gera rekomendacija vertinga tiek, kiek pakeičia kasdienį darbą. Todėl liekame šalia ir tada, kai planas tampa praktika.",
        "Įgyvendinimo apimtį ir kainą suderiname atskirai.",
      ],
      link: { label: "Diegimas ir AI sprendimai", href: "/lt/paslaugos/diegimas/" },
      media: {
        kind: "chain",
        items: [
          { icon: "orders", title: "Bendras vaizdas", text: "Vienodas supratimas, kaip įmonė veikia šiandien" },
          { icon: "profit", title: "Pagrįsti prioritetai", text: "Kryptys, įvertintos pagal naudą ir reikalingas pastangas" },
          { icon: "planning", title: "Suderintas planas", text: "Etapai, atsakomybės ir sutarti rezultato rodikliai" },
          { icon: "integrations", title: "Veikiantys pokyčiai", text: "Nauja tvarka, sistemos ir AI kasdieniame darbe" },
        ],
      },
      mediaWidth: 640,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kuo analizė skiriasi nuo nemokamos konsultacijos?",
          answer: "Konsultacija – pirminis 30 minučių pokalbis apie jūsų situaciją ir galimas kryptis. Analizė yra mokamas darbas: išnagrinėjame procesus, atsakomybes ir sistemas, kalbamės su darbuotojais ir sutariame pokyčių planą.",
        },
        {
          question: "Ar po analizės būtina įsigyti TMS Globe?",
          answer: "Ne. Jei pakanka pakeisti darbo tvarką arba geriau išnaudoti turimą sistemą, taip ir pasakysime.",
        },
        {
          question: "Kiek trunka ir kainuoja analizė?",
          answer: "Tai priklauso nuo poreikio ir nuo to, kiek darbo sričių peržiūrime. Trukmę ir kainą suderiname prieš pradėdami.",
        },
        {
          question: "Ko reikės iš mūsų?",
          answer: "Pokalbių su žmonėmis, kurie darbą atlieka kasdien, ir naudojamų lentelių, dokumentų bei ataskaitų pavyzdžių.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Paslaugų apžvalga",
          text: "Visos kryptys ir kada jos aktualios",
          href: "/lt/paslaugos/",
        },
        {
          title: "Automatizavimas ir AI",
          text: "Kaip atrodo vadybininko diena be rutinos",
          href: "/lt/paslaugos/diegimas/#automatizavimas",
        },
        {
          title: "Reiso pelningumas",
          text: "Straipsnis: ką įtraukti į reiso sąnaudas",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pradėkite nuo vieno proceso",
      lead: "Pasirinkite sritį, kurioje matote daugiausia galimybių, ir aptarkime ją nemokamai.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
    },
  ],
};
