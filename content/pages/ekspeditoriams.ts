import type { Page } from "../types";

export const page: Page = {
  path: "/lt/sprendimai/ekspeditoriams/",
  title: "TMS ekspeditoriams – ekspedijavimo programa | TMS Globe",
  description: "Ekspedijavimo programa darbui su samdomais vežėjais: kliento užsakymas, vežėjo sutartis, CMR, abi kainos ir užsakymo marža.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Ekspeditoriams" }],
      title: "TMS ekspeditoriams: nuo kliento užsakymo iki maržos",
      size: 48,
      lead: "Kliento užsakymas, samdomas vežėjas, sutartis, CMR ir abi kainos – vienoje ekspedijavimo programoje.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
      media: {
        kind: "photoFacts",
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 640,
        height: 418,
        facts: {
          rows: [
            { label: "Klientas moka", value: "1 450 EUR" },
            { label: "Sutarta su vežėju", value: "1 200 EUR" },
            { label: "Vežėjo sutartis", value: "Išsiųsta" },
            { label: "Preliminari marža", value: "250 EUR", accent: "blue" },
          ],
          icon: "invoices",
          title: "Vieno pervežimo kaina",
        },
        caption: "Demonstracinis pavyzdys, ne sistemos ekranas",
      },
    },
    {
      type: "steps",
      tone: "white",
      title: "Kaip vyksta pervežimas su samdomu vežėju",
      lead: "Adresus ir krovinį įvedate vieną kartą. Vežėjo užsakymas, sutartis ir sąskaita remiasi tais pačiais duomenimis.",
      items: [
        {
          title: "Kliento užsakymas",
          text: "Įrašote kainą, adresus ir krovinį. Jei viršytas kliento kredito limitas, sistema įspėja.",
        },
        {
          title: "Vežėjas",
          text: "Iš kliento užsakymo sukuriate pervežimą, parenkate vežėją ir įrašote sutartą kainą.",
        },
        {
          title: "Sutartis",
          text: "PDF parengiamas lietuvių, anglų, lenkų arba rusų kalba ir išsiunčiamas iš sistemos.",
        },
        {
          title: "CMR ir sąskaitos",
          text: "Gautą CMR prisegate prie pervežimo, klientui išrašote sąskaitą.",
        },
      ],
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      title: "Pažiūrėkite, kaip dirbama su užsakymais",
      paragraphs: [
        "Vadybininkai mato tą patį pervežimų sąrašą: kas veža, kokia būsena ir ar jau yra dokumentai. Kolegai atostogaujant, jo pervežimus gali tęsti kitas žmogus.",
      ],
      link: { label: "Visos užsakymų valdymo galimybės", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
      media: {
        kind: "video",
        id: "md4pDJVtiWw",
        title: "Užsakymų valdymas",
        caption: "Užsakymų valdymo demonstracija · 9 min. 35 s",
      },
      mediaWidth: 720,
    },
    {
      type: "cards",
      tone: "dark",
      title: "Ką matote apie vežėją prieš perduodami krovinį",
      items: [
        {
          icon: "purchases",
          title: "CMR draudimas",
          text: "Įrašote galiojimo datą, o prieš jai pasibaigiant gaunate priminimą el. paštu.",
        },
        {
          icon: "user",
          title: "Rekvizitai ir sutarties kalba",
          text: "Išsaugomi vežėjo kortelėje, todėl kitai sutarčiai jų rinkti nebereikia.",
          link: { label: "Vežėjų ir klientų kontaktai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
        },
        {
          icon: "invoices",
          title: "Sutarta kaina",
          text: "Lieka prie pervežimo. Gavę vežėjo sąskaitą, galite palyginti, ar suma ta pati.",
          link: {
            label: "Pirkimai ir vežėjų sąskaitos",
            href: "/lt/tms-sistema/finansai-ir-pelningumas/",
          },
        },
      ],
      columns: 3,
    },
    {
      type: "table",
      widths: [300, 560, 388],
      tone: "white",
      title: "Iš ko susideda užsakymo marža",
      lead: "Pajamos ir sąnaudos kaupiasi dirbant, todėl mėnesio gale jų nereikia rinkti iš laiškų.",
      columns: ["Skaičius", "Iš kur jis atsiranda", "Kada jį turite"],
      rows: [
        {
          title: "Kliento kaina",
          cells: ["Kliento užsakymas ir sutarti papildomi mokesčiai", "Iš karto priėmus užsakymą"],
        },
        { title: "Vežėjo kaina", cells: ["Pervežimo užsakymas", "Susitarus su vežėju"] },
        {
          title: "Vežėjo sąskaita",
          cells: ["Pirkimai: matyti, ar suma sutampa su sutarta", "Gavus sąskaitą"],
        },
        {
          title: "Marža",
          cells: [
            "Pagrindinė ataskaita: užsakymas, klientas, vežėjas ir vadybininkas vienoje eilutėje",
            "Už bet kurį pasirinktą laikotarpį",
          ],
        },
      ],
    },
    {
      type: "split",
      tone: "gray",
      title: "Turite ir savo vilkikų?",
      paragraphs: [
        "Tą patį kliento užsakymą galite vežti patys arba perduoti samdomam vežėjui. Pasirenkate kurdami pervežimą.",
        "Savo vilkikus planuojate kalendoriuje, kartu su jų remontais ir vairuotojais.",
      ],
      link: { label: "Kaip sistema padeda vežėjams", href: "/lt/sprendimai/vezejams/" },
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip skaičiuojama marža, kai vienu reisu vežami keli krovinių užsakymai?",
          answer: "Vežėjo kaina padalijama užsakymams pagal pakrautus kilometrus, todėl kiekvieno kliento rezultatą matote atskirai.",
        },
        {
          question: "Ar vežėjas gali pats prisijungti ir įkelti CMR?",
          answer: "Ne. Vežėjas dokumentus atsiunčia jums įprastu būdu, o vadybininkas juos prisega prie pervežimo.",
        },
        {
          question: "Ar vežėją galima rasti tiesiai iš sistemos, per krovinių biržą?",
          answer: "Šiuo metu ne. Jei dirbate su konkrečia birža, patikriname, ar ji leidžia keistis duomenimis, ir pasiūlome individualų sprendimą.",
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
          text: "Kai klientai užsakymus siunčia skirtingais dokumentais",
          href: "/lt/ai/uzsakymu-nuskaitymas/",
        },
        {
          title: "Klientai ir dokumentai",
          text: "Kur saugomos sutartys, CMR ir kiti failai",
          href: "/lt/tms-sistema/klientai-ir-dokumentai/",
        },
        {
          title: "Procesų analizė",
          text: "Kai tą patį darbą atlieka keli vadybininkai",
          href: "/lt/paslaugos/procesu-analize/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pereikime vieną jūsų pervežimą",
      lead: "Demonstracijoje parodysime kelią nuo kliento užsakymo iki maržos.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
    },
  ],
};
