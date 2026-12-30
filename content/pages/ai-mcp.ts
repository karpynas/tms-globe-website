import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ai/mcp/",
  title: "AI analitika transporto įmonės duomenims | TMS Globe",
  description: "Analizuokite savo transporto įmonės duomenis su ChatGPT ar Claude: reisų pelningumas, užimtumas, klientai ir sąnaudos. Duomenys tik skaitomi, per MCP jungtį.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "AI ir automatizavimas", href: "/lt/ai/" },
        { label: "AI analitika" },
      ],
      badge: "Įjungiama pagal poreikį",
      title: "AI analitika jūsų transporto įmonės duomenims",
      size: 48,
      lead: "Klauskite AI asistento apie reisus, klientus ir sąnaudas įprasta kalba. Atsakymas remiasi jūsų TMS Globe duomenimis.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      ],
      media: {
        kind: "chatScene",
        scene: {
          label:
            "Pokalbis su AI asistentu: iš TMS Globe duomenų jis atsako, kurie klientai pelningiausi ir kokie jų maršrutai, ir iš kurių regionų vilkikai nuvažiuoja daugiausia tuščių kilometrų. Demonstraciniai duomenys.",
          steps: [
            { name: "Klausimas", text: "Klausiate įprasta kalba." },
            { name: "Atsakymas", text: "AI atsako iš jūsų TMS Globe duomenų." },
            { name: "Kitas klausimas", text: "Iškart užduodate kitą klausimą." },
            { name: "Tušti kilometrai", text: "Matote, iš kur vilkikai važiuoja tušti." },
          ],
        },
      },
    },
    {
      type: "questions",
      tone: "white",
      title: "Ko galite paklausti",
      groups: [
        { title: "Pelningumas", items: ["„Kurių klientų užsakymai šį ketvirtį pelningiausi pagal planuotas sąnaudas?“"] },
        { title: "Tušti kilometrai", items: ["„Iš kurių regionų vilkikai dažniausiai važiuoja tušti?“"] },
        { title: "Užimtumas", items: ["„Kiek užsakymų šį mėnesį įvykdė kiekvienas vilkikas?“"] },
        { title: "Sąskaitos", items: ["„Kurie baigti užsakymai dar be sąskaitos?“"] },
        { title: "Sąnaudos", items: ["„Kurių vilkikų remontas šiemet kainavo daugiausia?“"] },
        { title: "Terminai", items: ["„Kurių vairuotojų dokumentai baigiasi per 60 dienų?“"] },
      ],
      note: "Atsakymo tikslumas priklauso nuo to, kas suvesta sistemoje. AI gali suklysti, todėl svarbius skaičius patikrinkite TMS Globe.",
    },
    {
      type: "rows",
      tone: "gray",
      title: "Prieiga ir duomenų saugumas",
      lead: "Jūsų AI įrankis duomenis gauna per MCP – standartinę jungtį, kurią kiekvienas darbuotojas patvirtina savo TMS Globe paskyra.",
      items: [
        { title: "Tik skaitymas", text: "AI negali sukurti, pakeisti ar ištrinti įrašų." },
        {
          title: "Darbuotojo teisės",
          text: "Matomos tik tos sritys, kurias darbuotojui leista skaityti, ir tik pasirinktos įmonės duomenys. Teisės tikrinamos per kiekvieną užklausą.",
        },
        {
          title: "Jūsų AI įrankis",
          text: "Palaikomi Claude, Claude Code, ChatGPT ir Codex. Prenumeratą turite ir valdote patys.",
        },
        {
          title: "Kur patenka duomenys",
          text: "Atsakymui reikalingi duomenys perduodami jūsų pasirinktam AI tiekėjui, todėl jo sąlygas įvertinkite prieš prijungdami.",
        },
        {
          title: "Įjungimas",
          text: "AI analitiką jūsų įmonei įjungiame, kai suderiname naudojimo sąlygas.",
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar AI suskaičiuos reiso pelną?",
          answer: "Pajamas ir suvestas išlaidas galima palyginti, bet galutiniam rezultatui naudokite reiso ataskaitą. Joje skaičiuojama pagal vienodas taisykles.",
        },
        {
          question: "Kada geriau atsidaryti ataskaitą?",
          answer: "Kai to paties rezultato reikia reguliariai arba sąrašas ilgas: viena užklausa AI gauna iki 100 eilučių. AI patogus, kai klausimas kilo dabar, o tokios ataskaitos sistemoje nėra.",
        },
        {
          question: "Ar tiks kitas AI įrankis?",
          answer: "Parašykite, kokį naudojate. Patikrinsime, ar jį galima prijungti.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "AI užsakymų nuskaitymas",
          text: "Kaip duomenys atsiranda be perrašymo",
          href: "/lt/ai/uzsakymu-nuskaitymas/",
        },
        {
          title: "Finansai ir pelningumas",
          text: "Sąskaitos, pirkimai ir ataskaitos",
          href: "/lt/tms-sistema/finansai-ir-pelningumas/",
        },
        { title: "Integracijos", text: "Iš kur ateina GPS duomenys", href: "/lt/integracijos/" },
      ],
    },
    {
      type: "cta",
      title: "Kokio atsakymo šiandien ieškote ilgiausiai?",
      lead: "Parašykite, kokį AI įrankį naudojate ir ko norėtumėte paklausti. Parodysime, ar tam pakanka jūsų TMS duomenų.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      ],
    },
  ],
};
