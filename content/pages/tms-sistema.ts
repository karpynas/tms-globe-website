import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/",
  title: "Transporto valdymo sistema (TMS): kas tai? | TMS Globe",
  description: "Kas yra TMS, iš kokių dalių sudaryta TMS Globe, kam ji tinka ir ko verta paklausti sistemos tiekėjo prieš renkantis.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Sistema" }],
      title: "Transporto valdymo sistema: kas tai ir ką apima TMS Globe",
      size: 48,
      lead: "Viena sistema užsakymams, vilkikams, vairuotojams, remontams, dokumentams ir finansams. Čia matysite, kaip šios dalys susijusios ir nuo ko pradėti.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Aptarti poreikius", dialog: "needs", variant: "secondary" },
      ],
      media: {
        kind: "video",
        id: "DmivoFwXxbo",
        title: "TMS Globe pristatymas",
        caption: "Trumpai apie TMS Globe · 1 min. 51 s",
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Kas yra TMS?",
      paragraphs: [
        "TMS (angl. transport management system) – programa, kurioje transporto įmonė registruoja užsakymus, planuoja vilkikus, saugo dokumentus ir skaičiuoja reisų išlaidas.",
        "Nuo atskirų Excel lentelių ji skiriasi tuo, kad tas pats adresas, kaina ar vilkikas įvedamas vieną kartą, o kiti darbai šiuos duomenis naudoja toliau.",
      ],
    },
    {
      type: "table",
      tone: "gray",
      title: "Iš ko sudaryta TMS Globe",
      lead: "Kiekviena dalis turi savo užduotį, bet duomenys tarp jų nedubliuojami.",
      columns: ["Dalis", "Ką joje tvarkote", "Kur duomenys naudojami toliau"],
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
      ],
    },
    {
      type: "cards",
      tone: "dark",
      title: "Tas pats reisas – keturiems žmonėms",
      lead: "Kiekvienas atsidaro savo dalį, todėl nebereikia persiuntinėti lentelių. Prieigos teisės nustatomos kiekvienam naudotojui.",
      items: [
        {
          icon: "orders",
          title: "Transporto vadybininkas",
          text: "Registruoja užsakymą, randa laisvą vilkiką ir seka vykdymą.",
        },
        {
          icon: "fleet",
          title: "Parko vadovas",
          text: "Planuoja servisus, prižiūri apžiūrų ir draudimų datas.",
        },
        {
          icon: "invoices",
          title: "Finansų specialistas",
          text: "Išrašo sąskaitas, suveda pirkimus, perduoda duomenis apskaitai.",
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
      type: "cards",
      tone: "white",
      title: "Kaip galime padėti jūsų transporto įmonei?",
      size: "large",
      items: [
        {
          title: "Ieškote transporto valdymo sistemos?",
          points: [
            "Vežate savo arba samdomu transportu",
            "Norite valdyti procesus vienoje sistemoje",
            "Siekiate geriau kontroliuoti veiklos rezultatus",
          ],
        },
        {
          title: "Jau turite sistemą ar kitų poreikių?",
          points: [
            "Procesų analizė ir konsultacijos",
            "Rankinio darbo automatizavimas",
            "Integracijos ir individualūs sprendimai",
          ],
          link: { label: "Susipažinti su paslaugomis", href: "/lt/paslaugos/" },
        },
      ],
      columns: 2,
    },
    {
      type: "rows",
      tone: "gray",
      title: "Penki klausimai, kuriuos verta užduoti bet kuriam TMS tiekėjui",
      items: [
        {
          title: "1. Nuo ko pradėti?",
          text: "Nebūtina diegti visko iš karto. Pirmiausia sutariame, kurios dalys jums svarbiausios.",
        },
        {
          title: "2. Ar jungsis su mūsų sistemomis?",
          text: "Pasitikrinkite dėl savo GPS ir apskaitos programos.",
          link: { label: "TMS Globe integracijos", href: "/lt/integracijos/" },
        },
        {
          title: "3. Kas perkels duomenis?",
          text: "Klientus, adresus ir parko sąrašą galima įkelti iš Excel failų.",
          link: { label: "Kaip vyksta diegimas", href: "/lt/paslaugos/diegimas/" },
        },
        {
          title: "4. Kas padės po paleidimo?",
          text: "Paklauskite, su kuo kalbėsite iškilus klausimui.",
          link: { label: "Mūsų paslaugos", href: "/lt/paslaugos/" },
        },
        {
          title: "5. Nuo ko priklauso kaina?",
          text: "Nuo pasirinktų dalių, integracijų ir diegimo apimties.",
          link: { label: "Kainodara", href: "/lt/kainodara/" },
        },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar TMS sistema reikalinga mažai įmonei?",
          answer: "Skaičiuokite ne vilkikus, o pasikartojantį darbą. Jei tą patį užsakymą perrašote kelis kartus arba sunku pasakyti, ar reisas uždirbo, sistema jau gali būti naudinga.",
        },
        {
          question: "Ar TMS Globe turi programėlę vairuotojams?",
          answer: "Ne. Suplanuoti reisai perduodami į palaikomą GPS sistemą, kurią vairuotojas jau naudoja.",
        },
        {
          question: "Ar sistemoje naudojamas AI?",
          answer: "Taip, užsakymams iš dokumentų nuskaityti ir klausimams apie savo TMS duomenis užduoti. Prieiga suderinama atskirai.",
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
          text: "Jei daugiausia vežate savo vilkikais",
          href: "/lt/sprendimai/vezejams/",
        },
        {
          title: "Ekspeditoriams",
          text: "Jei dirbate su samdomais vežėjais",
          href: "/lt/sprendimai/ekspeditoriams/",
        },
        { title: "AI galimybės", text: "Užsakymų nuskaitymas ir AI analitika", href: "/lt/ai/" },
      ],
    },
    {
      type: "cta",
      title: "Pradėkime nuo jūsų darbo, o ne nuo funkcijų sąrašo",
      lead: "Trumpai aptarsime, kaip dirbate dabar, ir parodysime tik jums svarbias dalis.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Aptarti poreikius", dialog: "needs", variant: "secondary" },
      ],
    },
  ],
};
