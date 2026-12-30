import type { Page } from "../types";

export const page: Page = {
  path: "/lt/integracijos/",
  title: "TMS integracijos su GPS ir Rivile | TMS Globe",
  description: "Kokius duomenis TMS Globe keičia su LocTracker, Fleethand ir Rivile, kas vyksta per failus ir kaip prijungiama nauja sistema.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Integracijos" },
      ],
      title: "TMS Globe integracijos su GPS ir apskaitos sistemomis",
      size: 48,
      lead: "Reisas iš TMS Globe pasiekia vairuotojo GPS įrenginį, vilkiko vieta grįžta į planavimą, o sąskaitos perduodamos apskaitai.",
      actions: [
        { label: "Aptarti integraciją", dialog: "needs", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: { kind: "integrationMap" },
    },
    {
      type: "table",
      widths: [220, 540, 488],
      tone: "white",
      title: "Kokie duomenys ir kuria kryptimi perduodami",
      columns: ["Sistema", "Į TMS Globe", "Iš TMS Globe"],
      rows: [
        {
          title: "LocTracker",
          cells: [
            "Vilkiko vieta, sustojimų būsenos, CMR ir kiti failai, dienos pagal šalis",
            "Reisas su adresais, pastabomis ir reikalingais dokumentais",
          ],
          sub: "Veikianti integracija",
        },
        {
          title: "Fleethand",
          cells: ["Vilkiko vieta, vairavimo ir poilsio laikas, sustojimų būsenos", "Reisas su adresais"],
          sub: "Veikianti integracija",
        },
        {
          title: "Linqo, Wialon",
          cells: [
            "Vilkiko vieta. Kitų duomenų apimtį suderiname individualiai",
            "Suderiname individualiai",
          ],
          sub: "Veikiančios integracijos",
        },
        {
          title: "FleetMaster",
          cells: ["Duomenų apimtį suderiname prieš prijungdami", "Suderiname prieš prijungdami"],
          sub: "Prijungiama pagal poreikį",
        },
        {
          title: "Rivilė",
          cells: ["Sąskaitų apmokėjimo požymis", "Klientai ir tiekėjai, pardavimo sąskaitos, pirkimai"],
        },
        {
          title: "Finvalda, B1",
          cells: [
            "Suderiname prieš prijungdami",
            "Sąskaitų duomenys. Apimtį suderiname prieš prijungdami",
          ],
        },
      ],
      note: "GPS duomenų apimtis priklauso ir nuo jūsų sutarties su GPS tiekėju. Integracijas jūsų įmonei įjungia TMS Globe komanda.",
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      title: "LocTracker: reisas vairuotojui, dokumentai – prie užsakymo",
      paragraphs: [
        "Vadybininkas patvirtina reisą planavimo kalendoriuje, o vairuotojas jį mato savo GPS įrenginyje. Pakeitus sustojimo būseną, ji pasikeičia ir TMS Globe.",
      ],
      points: [
        "Vairuotojo atsiųstas CMR patenka prie užsakymo",
        "Dienos pagal šalis naudojamos preliminariems dienpinigiams",
      ],
      link: { label: "Kaip skaičiuojami dienpinigiai", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
      media: {
        kind: "video",
        id: "1l_Ub_p5-mU",
        title: "TMS Globe ir LocTracker",
        caption: "TMS Globe ir LocTracker · 3 min. 30 s",
      },
      mediaWidth: 720,
    },
    {
      type: "cards",
      tone: "white",
      title: "Duomenų mainai failais",
      size: "large",
      items: [
        {
          title: "Kuro ir kelių išlaidų importas",
          text: "Tiekėjo Excel arba CSV failą įkeliate pagal jam parengtą šabloną.",
          link: { label: "Pirkimai ir išlaidos", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
        },
        {
          title: "Sąskaitų eksportas į apskaitos sistemas",
          text: "Sąskaitų ir pirkimų duomenis atsisiunčiate ir perduodate apskaitai. Agnum paruošiamas atskiras eksporto failas.",
        },
      ],
      columns: 2,
    },
    {
      type: "steps",
      tone: "dark",
      title: "Kaip prijungiama kita sistema",
      lead: "Parašykite, ką naudojate. Pirmiausia patikriname, ar sistema leidžia keistis duomenimis.",
      items: [
        { title: "Poreikis", text: "Aptariame, kokių duomenų reikia ir kas juos dabar perrašo." },
        { title: "Patikra", text: "Įvertiname kitos sistemos sąsają (API) arba failų formatą." },
        { title: "Apimtis ir kaina", text: "Sutariame, kas perduodama, kada ir kiek tai kainuos." },
        { title: "Bandymas", text: "Išbandome su jūsų duomenimis ir tik tada paleidžiame." },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar TMS Globe matysiu, kad klientas apmokėjo sąskaitą?",
          answer: "Taip, jei naudojate Rivilės integraciją. Iš Rivilės į TMS Globe perduodamas sąskaitos apmokėjimo požymis.",
        },
        {
          question: "Kaip prijungti krovinių biržą?",
          answer: "Tai individualus sprendimas. Pasakykite, kokią biržą naudojate, ir patikrinsime, ar ji leidžia keistis duomenimis.",
        },
        {
          question: "Ar galima prijungti savo AI asistentą?",
          answer: "Taip, per MCP jungtį. Asistentas TMS duomenis tik skaito ir mato tik tai, ką leidžia naudotojo teisės. Prieiga suderinama atskirai.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "AI analitika",
          text: "Klausimai savo TMS duomenims AI asistente",
          href: "/lt/ai/mcp/",
        },
        {
          title: "Transporto planavimas",
          text: "Kur matoma vilkiko vieta ir reisų būsenos",
          href: "/lt/tms-sistema/transporto-planavimas/",
        },
        {
          title: "Diegimas",
          text: "Kada ir kaip įjungiamos integracijos",
          href: "/lt/paslaugos/diegimas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Kurias programas naudojate šiandien?",
      lead: "Atsakysime, kokius duomenis galima perduoti ir ką tam reikia patikrinti.",
      actions: [{ label: "Aptarti integraciją", dialog: "needs", variant: "primary" }],
    },
  ],
};
