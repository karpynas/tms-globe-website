import { processScene } from "../scenes";
import type { Page } from "../types";

export const page: Page = {
  path: "/lt/sprendimai/ekspeditoriams/",
  title: "TMS ekspeditoriams – ekspedijavimo programa | TMS Globe",
  description: "Ekspedijavimo programa darbui su samdomais vežėjais: klientų užsakymai, vežėjų sutartys, CMR, atsiskaitymai ir kiekvieno užsakymo marža.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Ekspeditoriams" }],
      title: "TMS ekspeditoriams: nuo kliento užsakymo iki maržos",
      size: 48,
      lead: "Valdykite klientų užsakymus, samdomus vežėjus ir dokumentus, o kiekvieno užsakymo pelningumą matykite vienoje sistemoje.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
      media: {
        kind: "photoScreen",
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 640,
        height: 418,
        screen: {
          src: "/images/ekranas-krovinio-perdavimas.webp",
          alt: "Pervežimo užsakyme pažymėta, kad krovinys perduodamas vežėjui, ir įrašyta sutarta 640 EUR kaina",
          width: 437,
          height: 105,
        },
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Krovinio perdavimas samdomam vežėjui",
      paragraphs: [
        "Iš kliento užsakymo sukuriate pervežimą, parenkate vežėją ir įrašote sutartą kainą. Adresų, datų ir krovinio duomenų iš naujo vesti nereikia.",
      ],
      points: [
        "Įspėjimas, kai viršytas kliento kredito limitas",
        "Vežėjas, jo transportas ir sutarta kaina prie pervežimo",
        "Visi vadybininkai mato tą patį pervežimų sąrašą ir būsenas",
      ],
      link: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
      media: {
        kind: "image",
        src: "/images/ekranas-perduotas-pervezimas.webp",
        alt: "Pervežimo užsakymas, perduotas samdomam vežėjui: vežėjas, transportas, būsena, sutarta kaina, pakrovimo ir iškrovimo adresai",
        width: 760,
        height: 449,
        phone: { width: 800, height: 298 },
        caption: "Samdomam vežėjui perduotas pervežimas",
      },
      mediaWidth: 760,
    },
    {
      type: "media",
      tone: "gray",
      reverse: true,
      title: "Sutartis, CMR ir atsiskaitymai",
      paragraphs: [
        "Vežėjo sutartis parengiama iš užsakymo duomenų ir išsiunčiama iš sistemos. Gautas CMR prisegamas prie pervežimo, o klientui išrašoma sąskaita.",
      ],
      link: { label: "Sąskaitos ir pirkimai", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
      media: processScene("documents"),
      mediaWidth: 820,
    },
    {
      type: "cards",
      tone: "dark",
      title: "Vežėjo informacija prieš perduodant krovinį",
      items: [
        {
          icon: "purchases",
          title: "CMR draudimas",
          text: "Vežėjo kortelėje matote, iki kada galioja jo draudimas, ir gaunate priminimą.",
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
      title: "Užsakymo maržos kontrolė",
      lead: "Kliento ir vežėjo kainos lieka prie užsakymo, todėl maržą matote už bet kurį laikotarpį.",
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
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kaip skaičiuojama marža, kai vienu reisu vežami keli krovinių užsakymai?",
          answer: "Vežėjo kaina padalijama užsakymams pagal pakrautus kilometrus, todėl kiekvieno kliento rezultatą matote atskirai.",
        },
        {
          question: "Kaip gaunami vežėjo CMR ir sąskaita?",
          answer: "Vežėjas dokumentus atsiunčia jums įprastu būdu, o vadybininkas juos prisega prie pervežimo. Sąskaitos sumą galima palyginti su sutarta kaina.",
        },
        {
          question: "Kaip parinkti vežėją naujam kroviniui?",
          answer: "Vežėją pasirenkate iš savo kontaktų, kur saugomi jo rekvizitai ir CMR draudimo data. Jei vežėjų ieškote krovinių biržoje, ryšį su ja vertiname individualiai.",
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
          text: "Jei dalį krovinių vežate savo vilkikais",
          href: "/lt/sprendimai/vezejams/",
        },
        {
          title: "AI užsakymų nuskaitymas",
          text: "Kaip iš dokumento paruošiami užsakymo laukai",
          href: "/lt/ai/uzsakymu-nuskaitymas/",
        },
        {
          title: "Klientai ir dokumentai",
          text: "Kontaktai, sutartys, CMR ir kiti failai",
          href: "/lt/tms-sistema/klientai-ir-dokumentai/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite pervežimą su samdomu vežėju",
      lead: "Demonstracijoje parodysime kelią nuo kliento užsakymo iki maržos.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Išbandyti nemokamai", dialog: "trial", variant: "secondary" },
      ],
    },
  ],
};
