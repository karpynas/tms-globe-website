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
        {
          title: "Reisų pelningumas",
          items: [
            "„Kurių klientų užsakymai pelningiausi pagal planuotas sąnaudas?“",
            "„Kurios kryptys davė daugiausia pajamų už kilometrą?“",
          ],
        },
        {
          title: "Transporto užimtumas",
          items: [
            "„Kiek užsakymų šį mėnesį įvykdė kiekvienas vilkikas?“",
            "„Iš kurių regionų vilkikai dažniausiai važiuoja tušti?“",
          ],
        },
        {
          title: "Klientai ir užsakymai",
          items: [
            "„Kurie klientai šį ketvirtį davė daugiausia pajamų?“",
            "„Kurie baigti užsakymai dar be sąskaitos?“",
          ],
        },
        {
          title: "Sąnaudos",
          items: [
            "„Kurių vilkikų remontas šiemet kainavo daugiausia?“",
            "„Kaip pasiskirstė šio mėnesio išlaidos pagal rūšis?“",
          ],
        },
        {
          title: "Veiklos rezultatai",
          items: [
            "„Kiek užsakymų įvykdėme šį mėnesį ir kiek praėjusį?“",
            "„Kaip per tris mėnesius keitėsi pajamos ir išlaidos?“",
          ],
        },
        {
          title: "Terminai",
          items: [
            "„Kurių vairuotojų dokumentai baigiasi per 60 dienų?“",
            "„Kurių vilkikų techninė apžiūra artėja?“",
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
          text: "Savo AI asistento, pavyzdžiui, ChatGPT arba Claude, pokalbyje.",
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
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Nemokama konsultacija", dialog: "consultation", variant: "secondary" },
      ],
    },
  ],
};
