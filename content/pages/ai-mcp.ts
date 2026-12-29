import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ai/mcp/",
  title: "AI analitika: TMS duomenys ChatGPT ir Claude | TMS Globe",
  description: "Klauskite apie transporto užsakymus, išlaidas ir terminus ChatGPT ar Claude pokalbyje. Duomenys tik skaitomi, pagal darbuotojo teises.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "AI ir automatizavimas", href: "/lt/ai/" },
        { label: "AI analitika" },
      ],
      badge: "Įjungiama pagal poreikį",
      title: "AI analitika: TMS duomenys ChatGPT ar Claude pokalbyje",
      size: 48,
      lead: "Klauskite apie savo užsakymus, išlaidas ir remontus įprasta kalba, nekeldami duomenų į atskiras lenteles.",
      actions: [{ label: "Aptarti prijungimą", dialog: "needs", variant: "primary" }],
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
        {
          title: "Užsakymai ir pajamos",
          items: [
            "„Kurie klientai šį ketvirtį davė daugiausia pajamų?“",
            "„Kiek užsakymų įvykdėme šį mėnesį ir kiek praėjusį?“",
            "„Kurie baigti užsakymai dar be sąskaitos?“",
          ],
        },
        {
          title: "Vilkikai ir išlaidos",
          items: [
            "„Kurių vilkikų remontas šiemet kainavo daugiausia?“",
            "„Kaip pasiskirstė šio mėnesio išlaidos pagal rūšis?“",
            "„Kiek tuščių kilometrų suplanuota kiekvienam vilkikui?“",
          ],
        },
        {
          title: "Terminai",
          items: [
            "„Kurių vairuotojų dokumentai baigiasi per 60 dienų?“",
            "„Kurių vilkikų techninė apžiūra artėja?“",
            "„Kurias sąskaitas turime apmokėti šią savaitę?“",
          ],
        },
      ],
      note: "Atsakymo tikslumas priklauso nuo to, kas suvesta sistemoje. AI gali suklysti, todėl svarbius skaičius patikrinkite TMS Globe.",
    },
    {
      type: "cards",
      tone: "gray",
      title: "Kada klausti AI, o kada atsidaryti ataskaitą",
      size: "large",
      items: [
        {
          title: "Klauskite AI",
          text: "Kai klausimas kilo dabar, o tokios ataskaitos sistemoje nėra.",
          points: [
            "Norite palyginti laikotarpius, klientus ar vilkikus",
            "Reikia trumpo sąrašo susirinkimui",
            "Po pirmo atsakymo kyla kitas klausimas",
          ],
        },
        {
          title: "Atsidarykite ataskaitą",
          text: "Kai to paties rezultato reikia reguliariai ir jis turi būti suskaičiuotas vienodai.",
          points: [
            "Reiso ar užsakymo pelningumas",
            "Duomenys buhalterijai",
            "Ilgi sąrašai: vienu atsakymu AI gauna iki 100 eilučių",
          ],
          link: { label: "Sistemos ataskaitos", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
      ],
      columns: 2,
    },
    {
      type: "flow",
      tone: "dark",
      title: "Kaip AI pasiekia jūsų duomenis",
      lead: "Ryšiui naudojama MCP jungtis – standartinis būdas AI įrankiui paprašyti duomenų iš kitos programos.",
      items: [
        {
          title: "Jūs klausiate",
          text: "Savo AI įrankyje: Claude, Claude Code, ChatGPT arba Codex.",
        },
        {
          title: "TMS Globe patikrina teises",
          text: "Prisijungiate savo paskyra ir patvirtinate prieigą. Teisės tikrinamos kiekvienos užklausos metu.",
          accent: true,
        },
        {
          title: "Gaunate atsakymą",
          text: "Asistentas iš gautų duomenų parengia sąrašą arba suvestinę.",
        },
      ],
    },
    {
      type: "rows",
      tone: "white",
      title: "Kas mato duomenis ir ką su jais gali daryti",
      items: [
        { title: "Tik skaitymas", text: "AI negali sukurti, pakeisti ar ištrinti įrašų." },
        {
          title: "Jūsų teisės",
          text: "Asistentas mato tik tas sritis, kurias darbuotojui leista skaityti sistemoje.",
        },
        { title: "Viena įmonė", text: "Pasiekiami tik tuo metu pasirinktos įmonės duomenys." },
        {
          title: "AI tiekėjas",
          text: "Atsakymui reikalingi duomenys perduodami jūsų pasirinktam AI įrankiui. Jo sąlygas įvertinkite prieš prijungdami.",
        },
      ],
    },
    {
      type: "steps",
      tone: "gray",
      title: "Ko reikia pradžiai",
      items: [
        {
          title: "TMS Globe paskyros",
          text: "Darbuotojas jungiasi savo vardu, su jam suteiktomis teisėmis.",
        },
        { title: "Palaikomo AI įrankio", text: "Jo prenumeratą turite ir valdote patys." },
        {
          title: "Įjungimo jūsų įmonei",
          text: "AI analitiką įjungia TMS Globe komanda, kai suderiname naudojimo sąlygas.",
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
          question: "Naudojame kitą AI įrankį. Ar jis tiks?",
          answer: "Šiuo metu palaikomi Claude, Claude Code, ChatGPT ir Codex. Parašykite, ką naudojate, ir patikrinsime.",
        },
        {
          question: "Ar reikia techninių žinių?",
          answer: "Ne. AI įrankyje pridedate TMS Globe, patvirtinate prieigą ir klausiate įprastais sakiniais.",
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
      actions: [{ label: "Aptarti prijungimą", dialog: "needs", variant: "primary" }],
    },
  ],
};
