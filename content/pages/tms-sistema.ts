import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/",
  title: "Transporto valdymo sistema (TMS): kas tai? | TMS Globe",
  description: "Kas yra transporto valdymo sistema, iš kokių modulių sudaryta TMS Globe, kaip jie susiję ir kas su kuo dirba. Pažiūrėkite pristatymo įrašą.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Sistema" }],
      title: "Transporto valdymo sistema TMS Globe",
      size: 54,
      lead: "Užsakymai, planavimas, transporto parkas, vairuotojai, remontai, dokumentai ir finansai – vienoje sistemoje vežėjams ir ekspeditoriams.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
      media: {
        kind: "video",
        id: "DmivoFwXxbo",
        title: "TMS Globe pristatymas",
        caption: "Trumpai apie TMS Globe · 1 min. 51 s",
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Kas yra TMS?",
      paragraphs: [
        "TMS (angl. transport management system) – programa, kurioje transporto įmonė registruoja užsakymus, planuoja vilkikus, saugo dokumentus ir skaičiuoja reisų išlaidas.",
        "Nuo atskirų Excel lentelių ji skiriasi tuo, kad adresas, kaina ar vilkikas įvedamas vieną kartą, o kiti darbai šiuos duomenis naudoja toliau.",
      ],
      media: {
        kind: "image",
        src: "/images/ekranas-planavimo-kalendorius.webp",
        alt: "TMS Globe planavimo kalendorius su vilkikais ir jų užsakymais",
        width: 760,
        height: 436,
        phone: { width: 700, height: 300 },
        caption: "TMS Globe planavimo kalendorius",
      },
      mediaWidth: 760,
    },
    {
      type: "table",
      tone: "gray",
      title: "TMS Globe moduliai ir jų ryšiai",
      lead: "Kiekvienas modulis turi savo užduotį, o jame suvesti duomenys naudojami kituose.",
      columns: ["Modulis", "Kas tvarkoma", "Kur duomenys naudojami toliau"],
      rows: [
        {
          title: "Užsakymai",
          cells: ["Klientų užsakymai, pervežimai, vežėjų sutartys", "Planavimas, sąskaitos"],
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Planavimas",
          cells: ["Vilkikų užimtumas ir naujų užsakymų priskyrimas", "Reisai vairuotojams"],
          href: "/lt/tms-sistema/transporto-planavimas/",
        },
        {
          title: "Transporto parkas",
          cells: ["Vilkikai, puspriekabės, galiojimo datos", "Planavimas, remontai"],
          href: "/lt/tms-sistema/transporto-parko-valdymas/",
        },
        {
          title: "Remontai",
          cells: ["Gedimai, servisų planas, darbų istorija", "Planavimas, išlaidos"],
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        {
          title: "Vairuotojai",
          cells: ["Dokumentų datos, komandiruotės, dienpinigiai", "Reiso ataskaita"],
          href: "/lt/tms-sistema/vairuotoju-valdymas/",
        },
        {
          title: "Finansai",
          cells: ["Sąskaitos, pirkimai, ataskaitos", "Buhalterinė programa"],
          href: "/lt/tms-sistema/finansai-ir-pelningumas/",
        },
        {
          title: "Klientai ir dokumentai",
          cells: ["Kontaktai, CMR ir kiti failai", "Užsakymai, sąskaitos"],
          href: "/lt/tms-sistema/klientai-ir-dokumentai/",
        },
        {
          title: "Integracijos",
          cells: ["Ryšys su GPS ir apskaitos sistemomis", "Planavimas, vairuotojai, finansai"],
          href: "/lt/integracijos/",
        },
        {
          title: "AI galimybės",
          cells: ["Užsakymų nuskaitymas iš dokumentų, klausimai apie TMS duomenis", "Užsakymai, veiklos analizė"],
          href: "/lt/ai/",
        },
      ],
    },
    {
      type: "cards",
      tone: "dark",
      title: "Visi dirba su tais pačiais reiso duomenimis",
      lead: "Kiekvienas mato savo darbui reikalingą dalį. Prieigos teisės nustatomos kiekvienam naudotojui.",
      items: [
        {
          icon: "orders",
          title: "Transporto vadybininkas",
          text: "Registruoja užsakymą, randa laisvą vilkiką ir seka vykdymą.",
        },
        {
          icon: "fleet",
          title: "Technikos specialistas",
          text: "Planuoja servisus, prižiūri apžiūrų ir draudimų datas.",
        },
        {
          icon: "invoices",
          title: "Buhalterija",
          text: "Išrašo sąskaitas, suveda pirkimus ir perduoda duomenis į apskaitos programą.",
        },
        {
          icon: "user",
          title: "Įmonės vadovas",
          text: "Peržiūri ataskaitas: kurie užsakymai ir reisai uždirba.",
        },
      ],
      columns: 4,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar būtina diegti visus modulius iš karto?",
          answer: "Ne. Pirmiausia sutariame, kurios dalys jums svarbiausios, ir pradedame nuo jų.",
        },
        {
          question: "Ar galima perkelti turimus duomenis?",
          answer: "Taip. Klientus, adresus ir transporto parko sąrašą iš Excel failų įkeliame diegimo metu.",
        },
        {
          question: "Ar TMS sistema naudinga nedidelei transporto įmonei?",
          answer: "Taip, jei užsakymai, reisai ir išlaidos dabar vedami atskirose lentelėse. Duomenis įvedate vieną kartą, visi mato tą pačią informaciją, o pradėti galite nuo kelių svarbiausių modulių.",
        },
        {
          question: "Kaip vairuotojas gauna suplanuotą reisą?",
          answer: "Reisą iš TMS Globe išsiunčiate į GPS įrenginį, kurį vairuotojas jau naudoja. Tam turi būti prijungta palaikoma GPS sistema, o atskiros TMS Globe programėlės vairuotojui diegti nereikia.",
        },
        {
          question: "Kaip TMS Globe naudojamas AI?",
          answer: "AI perkelia užsakymo duomenis iš gauto dokumento ir padeda analizuoti įmonės duomenis. Šias galimybes įjungiame įmonėms, kurioms jų reikia.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Vežėjams",
          text: "Planavimas, parkas ir reisų sąnaudos",
          href: "/lt/sprendimai/vezejams/",
        },
        {
          title: "Ekspeditoriams",
          text: "Samdomi vežėjai, dokumentai ir marža",
          href: "/lt/sprendimai/ekspeditoriams/",
        },
        {
          title: "Diegimas ir konsultacijos",
          text: "Procesų analizė, diegimas ir automatizavimas",
          href: "/lt/paslaugos/",
        },
      ],
    },
    {
      type: "cta",
      title: "Susipažinkite su TMS Globe",
      lead: "Demonstracijoje parodysime jūsų darbui svarbias dalis. Sistemą taip pat galite 30 dienų išbandyti nemokamai.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
    },
  ],
};
