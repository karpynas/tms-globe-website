import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/",
  title: "Žinių centras transporto įmonėms | TMS Globe",
  description: "Praktiniai patarimai vežėjams, TMS Globe naujienos ir rinkos aktualijos: skaitmenizavimas, remontai, reisų pelningumas, kelių mokesčiai ir tachografai.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Žinių centras" }],
      title: "Praktinės žinios transporto įmonėms",
      size: 56,
      lead: "Produkto naujienos, praktiniai patarimai ir rinkos pokyčiai, kurie keičia vežėjų darbą.",
    },
    {
      type: "knowledge",
      news: {
        title: "Produkto naujienos",
        lead: "Naujausios sistemos galimybės ir ankstesnių naujienų paskelbimo datos.",
        items: [
          {
            icon: "mail",
            title: "AI užsakymų nuskaitymas",
            text: "AI perskaito gautą užsakymą ir užpildo laukus. Vadybininkas juos patikrina ir patvirtina.",
            tag: "Įjungiama pagal poreikį",
            href: "/lt/ai/uzsakymu-nuskaitymas/",
          },
          {
            icon: "message",
            title: "AI analitika",
            text: "Klausiate savo AI asistento, o atsakymas remiasi jūsų TMS Globe duomenimis. Prieiga skirta tik skaityti.",
            tag: "Įjungiama pagal poreikį",
            href: "/lt/ai/mcp/",
          },
        ],
        dated: [
          {
            date: "2025-10-09",
            title: "TMS Globe „Transporto inovacijų forume 2025“",
            text: "Spalio 15–16 d. kvietėme susitikti LITEXPO parodų centre Vilniuje, stende Nr. 07.",
            link: { label: "Susipažinkite su sistema", href: "/lt/demonstracijos/" },
          },
          {
            date: "2024-10-25",
            title: "TMS Globe tapo Transporto inovacijų asociacijos nariu",
            text: "Asociacija vienija įmones, kurios diegia naujoves transporto sektoriuje.",
            link: { label: "Apie TMS Globe", href: "/lt/apie-mus/" },
          },
          {
            date: "2024-09-02",
            title: "Reiso ataskaita",
            text: "Vienoje ataskaitoje matomos faktinės komandiruotės pajamos, išlaidos ir rezultatas.",
            link: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
          },
          {
            date: "2024-07-03",
            title: "Remontų modulis",
            text: "Remontų istorija, kainos ir tiekėjų sąskaitos vienoje vietoje, o suplanuoti darbai matomi kalendoriuje.",
            link: { label: "Remontų valdymas", href: "/lt/tms-sistema/remontu-valdymas/" },
          },
          {
            date: "2024-07-01",
            title: "Pirkimų modulis",
            text: "Išlaidas galima suvesti arba importuoti iš kuro ir kelių mokesčių tiekėjų failų.",
            link: { label: "Pirkimai ir išlaidos", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
          },
        ],
      },
      articles: {
        title: "Praktiniai straipsniai",
        lead: "Atsakymai į kasdienius transporto įmonės klausimus.",
        items: [
          {
            image: { src: "/images/komanda-aptaria-procesus.webp", alt: "Darbo eigos schema ant stalo, už lango stovi vilkikai", width: 419, height: 230 },
            meta: "Automatizavimas · 3 min.",
            title: "Kuriuos transporto įmonės darbus automatizuoti pirmiausia?",
            text: "Penki klausimai, taisyklės ir AI skirtumas bei naudos skaičiavimas.",
            href: "/lt/ziniu-centras/kuriuos-darbus-automatizuoti-pirmiausia/",
          },
          {
            image: { src: "/images/vilkikas-naktiniame-kelyje.webp", alt: "Vilkikas su puspriekabe naktį važiuoja greitkeliu", width: 419, height: 230 },
            meta: "Planavimas · 3 min.",
            title: "Transporto planavimas: kaip sumažinti tuščius kilometrus ir prastovas?",
            text: "Kaip vertinti visą ratą, laukimą ir kitą krovinį.",
            href: "/lt/ziniu-centras/transporto-planavimas-tusti-kilometrai/",
          },
          {
            image: {
              src: "/images/vilkikas-kelyje-diena.webp",
              alt: "Vilkikas su puspriekabe važiuoja greitkeliu dieną",
              width: 419,
              height: 230,
            },
            meta: "Skaitmenizavimas · 3 min.",
            title: "Kaip skaitmenizuoti mažą transporto įmonę: nuo Excel iki TMS",
            text: "Procesas, atsakomybės, duomenys ir diegimo sėkmės ženklai.",
            href: "/lt/ziniu-centras/kaip-skaitmenizuoti-transporto-imone/",
          },
          {
            image: {
              src: "/images/vilkiko-apziura.webp",
              alt: "Darbuotoja su ryškia liemene apžiūri vilkiką",
              width: 419,
              height: 230,
            },
            meta: "Transporto parkas · 3 min.",
            title: "Kaip organizuoti vilkikų remontus ir techninę priežiūrą?",
            text: "Saugumas, planavimas, prastovos, istorija ir sąnaudos.",
            href: "/lt/ziniu-centras/kaip-organizuoti-vilkiku-remontus/",
          },
          {
            image: {
              src: "/images/specialistas-biure.webp",
              alt: "Transporto specialistas dirba biure prie lango",
              width: 419,
              height: 230,
            },
            meta: "Pelningumas · 3 min.",
            title: "Kaip įvertinti reiso pelningumą?",
            text: "Formulė, pavyzdys, uždarbis per dieną ir visos įmonės vaizdas.",
            href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
          },
        ],
      },
      market: {
        title: "Rinkos aktualijos",
        lead: "Reikalavimai ir terminai, svarbūs vežėjams.",
        items: [
          {
            date: "Nuo 2027 m. sausio 1 d.",
            title: "Kelių mokestis Lietuvoje – pagal nuvažiuotą atstumą",
            text: "Elektronines vinjetes keičia sistema „Via Toll“. Ji taikoma krovininėms transporto priemonėms ir autobusams. 2026 m. įsigytos vinjetės nustoja galioti.",
            todoTitle: "Ką verta padaryti",
            todo: "Užregistruokite transporto priemones, pasirinkite, kaip fiksuosite atstumą, ir kelių mokestį įtraukite į reiso savikainą.",
            source: { label: "Šaltinis: viatoll.lt", href: "https://viatoll.lt/duk/" },
          },
          {
            date: "Nuo 2027 m. liepos 9 d.",
            title: "Elektroniniai krovinių duomenys visoje ES",
            text: "Visų ES šalių institucijos turės priimti krovinių informaciją, pateiktą per sertifikuotas eFTI platformas.",
            todoTitle: "Ką verta padaryti",
            todo: "Pasitikrinkite, kuriuos krovinių dokumentus jau laikote elektroniniu būdu ir ar juos lengva rasti pagal užsakymą.",
            source: {
              label: "Šaltinis: Europos Komisija",
              href: "https://transport.ec.europa.eu/transport-themes/logistics-and-multimodal-transport/efti-regulation_en",
            },
          },
          {
            date: "Nuo 2026 m. liepos 1 d.",
            title: "Tachografai 2,5–3,5 t transporto priemonėms",
            text: "Išmanusis tachografas privalomas, kai tokiomis transporto priemonėmis už atlygį vežami kroviniai tarp valstybių arba vykdomas kabotažas. Galioja ir vairavimo bei poilsio laiko taisyklės.",
            todoTitle: "Ką verta padaryti",
            todo: "Vairavimo ir poilsio laiką įvertinkite dar planuodami reisą.",
            source: {
              label: "Šaltinis: Europos darbo institucija",
              href: "https://www.ela.europa.eu/lcv2026",
            },
          },
        ],
        note: "Informacija bendro pobūdžio. Prieš priimdami sprendimą pasitikrinkite oficialiame šaltinyje.",
      },
      demos: {
        title: "Sistemos demonstracijos",
        lead: "Vaizdo įrašai, kuriuose parodyta, kaip dirbama su sistema.",
        picks: ["DmivoFwXxbo", "I5gseu8ZKXQ", "r8T7qfr2Vo4"],
        link: { label: "Visos demonstracijos pagal funkcijas", href: "/lt/demonstracijos/" },
      },
    },
    {
      type: "cta",
      title: "Neradote savo klausimo?",
      lead: "Parašykite. Dažniausi klausimai tampa naujais straipsniais.",
      actions: [{ label: "Užduoti klausimą", href: "/lt/kontaktai/", variant: "primary" }],
    },
  ],
};
