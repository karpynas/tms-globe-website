import { processScene } from "../scenes";
import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/transporto-planavimas/",
  title: "Vilkikų užimtumo planavimas kalendoriuje | TMS Globe",
  description: "Kalendoriuje matote, kuris vilkikas laisvas, jo remontus ir vietą, o naują užsakymą priskiriate jį užvilkę ant dienos.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Planavimas" },
      ],
      title: "Transporto planavimas ir vilkikų užimtumas",
      size: 54,
      lead: "Viename kalendoriuje matote, kur ir kada dirba kiekvienas vilkikas, kokie remontai suplanuoti, ir laisvam vilkikui priskiriate naują užsakymą.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/ekranas-planavimo-kalendorius.webp",
        alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
        width: 942,
        height: 540,
        phone: { width: 700, height: 300 },
        bleed: true,
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Kaip užsakymas priskiriamas vilkikui",
      paragraphs: [
        "Kiekviena kalendoriaus eilutė yra vilkikas, stulpelis – diena. Naują užsakymą iš sąrašo užvelkate ant laisvos dienos, ir sistema sukuria pervežimo užsakymą.",
      ],
      points: [
        "Filtrai pagal vadybininką, puspriekabės tipą, pakrovimo ar iškrovimo šalį",
        "Pakrovimas ir iškrovimas iš karto matomi vilkiko eilutėje",
        "Komentarai kolegoms prie konkretaus vilkiko ir dienos",
      ],
      media: processScene("plan"),
      mediaWidth: 820,
    },
    {
      type: "media",
      tone: "gray",
      reverse: true,
      title: "Vilkiko, vairuotojo ir remontų informacija kartu",
      paragraphs: [
        "Prieš priskirdami reisą patikrinate, ar vilkikas ir vairuotojas tą dieną gali važiuoti.",
      ],
      points: [
        "Suplanuoti remontai ir jų svarba",
        "Artėjančios techninės apžiūros ir kitos datos",
        "Puspriekabės tipas ir įranga",
        "Paskutinė vilkiko vieta žemėlapyje",
        "Likęs vairuotojo vairavimo laikas ir poilsio pradžia",
      ],
      note: "Vietą, vairavimo ir poilsio laiką perduoda prijungta GPS sistema. Kokius duomenis matysite, priklauso nuo jos tiekėjo.",
      link: { label: "Vairavimo ir poilsio laikas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
      media: {
        kind: "image",
        src: "/images/ekranas-vilkiko-ispejimai.webp",
        alt: "Kalendoriaus eilutės: prie vilkiko matomi suplanuoti remontai ir raudonas įspėjimas apie techninį aptarnavimą",
        width: 640,
        height: 467,
        phone: { width: 480, height: 350 },
        caption: "Suplanuoti remontai ir artėjančio aptarnavimo įspėjimas prie vilkiko",
      },
      mediaWidth: 640,
    },
    {
      type: "media",
      tone: "dark",
      title: "Reisas išsiunčiamas vairuotojui",
      paragraphs: [
        "Patvirtintas pervežimas su pakrovimo ir iškrovimo adresais perduodamas į vairuotojo naudojamą GPS įrenginį. Vairuotojui pažymėjus pakrovimą ar iškrovimą, pasikeičia ir užsakymo būsena.",
        "Jei planas keičiasi, vairuotojui parašote tiesiai iš valdymo centro.",
      ],
      note: "Reikia palaikomos GPS sistemos. Galimybės priklauso nuo jos tiekėjo.",
      link: { label: "Palaikomos GPS sistemos", href: "/lt/integracijos/" },
      media: processScene("drive"),
      mediaWidth: 820,
    },
    {
      type: "media",
      id: "video",
      tone: "white",
      reverse: true,
      title: "Išsami kalendoriaus demonstracija",
      paragraphs: [
        "Įraše parodyta, kaip peržiūrimas vilkikų užimtumas ir kaip suplanuojamas naujas užsakymas.",
      ],
      link: { label: "Kaip užregistruojamas pats užsakymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
      media: {
        kind: "video",
        id: "I5gseu8ZKXQ",
        title: "Planavimo kalendorius",
        caption: "Planavimo kalendoriaus demonstracija · 4 min. 20 s",
      },
      mediaWidth: 720,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip parenkamas vilkikas naujam užsakymui?",
          answer: "Vilkiką parenka vadybininkas. Kalendoriuje jis mato, kur ir kada vilkikas atsilaisvina, ar nesuplanuotas remontas ir kas vairuoja. Priskyrus užsakymą, apskaičiuojamas maršrutas ir preliminarūs kelių mokesčiai.",
        },
        {
          question: "Ar kalendoriuje matysiu samdomų vežėjų vilkikus?",
          answer: "Taip, jei vežėjo vilkikas užregistruotas sistemoje. Vežėjui perduoti užsakymai be tokio vilkiko matomi pervežimo užsakymų sąraše.",
        },
        {
          question: "Kiek dienų matoma vienu metu?",
          answer: "Dešimt dienų. Rodyklėmis pereinate į ankstesnes arba vėlesnes.",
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
          title: "Remontų valdymas",
          text: "Gedimai, planuojami darbai ir išlaidos",
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        {
          title: "Vairuotojų valdymas",
          text: "Darbo laikas, komandiruotės ir dokumentai",
          href: "/lt/tms-sistema/vairuotoju-valdymas/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite planavimo kalendorių",
      lead: "Demonstracijoje parodysime, kaip jame atrodytų jūsų vilkikai ir reisai.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
