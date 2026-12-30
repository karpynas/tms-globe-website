import { processScene } from "../scenes";
import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/finansai-ir-pelningumas/",
  title: "Transporto įmonės sąskaitos ir reisų pelningumas | TMS Globe",
  description: "Sąskaitos iš baigtų užsakymų, kuro, kelių ir remonto išlaidos, preliminarus ir faktinis reiso rezultatas vienoje sistemoje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Finansai ir pelningumas" },
      ],
      title: "Transporto įmonės sąskaitos, išlaidos ir reisų pelningumas",
      size: 48,
      lead: "Iš baigtų užsakymų išrašote sąskaitas, pirkimus priskiriate vilkikams ir pervežimams, o ataskaitose matote reisų rezultatą.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašus", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/ekranas-saskaitos.webp",
        alt: "TMS Globe pardavimo sąskaitų sąrašas su apmokėjimo terminais ir būsenomis",
        width: 950,
        height: 559,
        phone: { width: 760, height: 300 },
        bleed: true,
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Sąskaitos iš baigtų užsakymų",
      paragraphs: [
        "Pažymite baigtus užsakymus, o sistema iš jų duomenų parengia sąskaitą. Klientui ji išsiunčiama kartu su reiso dokumentais.",
      ],
      points: [
        "Keli tos pačios valiutos užsakymai vienoje sąskaitoje",
        "Kreditinės sąskaitos",
        "Praterminuotos dienos ir priminimas klientui",
      ],
      link: { label: "Kokie dokumentai siunčiami klientui", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
      media: processScene("invoice"),
      mediaWidth: 820,
    },
    {
      type: "media",
      tone: "gray",
      reverse: true,
      title: "Pirkimai ir sąnaudos",
      paragraphs: [
        "Kuro, kelių, remonto ir vežėjų sąskaitas suvedate ranka arba įkeliate iš tiekėjo Excel ar CSV failo pagal parengtą šabloną.",
      ],
      points: [
        "Išlaidos priskiriamos vilkikui, vežėjo sąskaita – pervežimui",
        "Vežėjo sąskaitą galima palyginti su sutarta kaina",
        "Išlaidų rūšys ir buhalteriniai kodai",
      ],
      media: {
        kind: "image",
        src: "/images/ekranas-pirkimai.webp",
        alt: "TMS Globe pirkimų sąrašas: tiekėjai, mokėjimo terminai, išlaidų tipai ir sumos",
        width: 760,
        height: 397,
        phone: { width: 820, height: 320 },
        caption: "Pirkimai pagal tiekėją ir išlaidų tipą",
      },
      mediaWidth: 760,
    },
    {
      type: "media",
      tone: "dark",
      title: "Reisų pelningumas: planuotas ir faktinis",
      paragraphs: [
        "Pagrindinėje ataskaitoje kliento kaina lyginama su planuotomis pervežimo sąnaudomis. Taip greitai įvertinate kiekvieną pasirinkto laikotarpio užsakymą.",
        "Reiso ataskaitoje prie pajamų surenkamos suvestos kuro, kelių, stovėjimo ir remonto išlaidos bei vairuotojo atlyginimas.",
      ],
      note: "Ataskaitos formuojamos Excel formatu. Bendros įmonės išlaidos į reiso ataskaitą neįtraukiamos.",
      link: { label: "Kaip skaičiuoti reiso pelningumą", href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/" },
      media: processScene("profit"),
      mediaWidth: 820,
    },
    {
      type: "videoPicker",
      id: "video",
      tone: "white",
      title: "Išsamios finansų modulio demonstracijos",
      items: [
        { id: "ZN6ys9s9R_g", title: "Sąskaitos", text: "Kaip iš baigtų užsakymų parengiama sąskaita.", duration: "4 min. 24 s" },
        { id: "XDHwHM_OYpg", title: "Pirkimai", text: "Kaip suvedamos ir importuojamos išlaidos.", duration: "3 min. 36 s" },
        { id: "laTyoSeTLtc", title: "Pagrindinė ataskaita", text: "Užsakymų pajamos ir planuotos sąnaudos.", duration: "8 min. 38 s" },
        { id: "r8T7qfr2Vo4", title: "Reiso ataskaita", text: "Suvestos išlaidos ir reiso rezultatas.", duration: "4 min. 54 s" },
      ],
    },
    {
      type: "rows",
      tone: "gray",
      title: "Ryšys su apskaitos sistemomis",
      lead: "TMS Globe parengia duomenis, o apskaitą toliau tvarkote savo programoje.",
      items: [
        {
          logos: [{ src: "/images/logo-rivile.webp", alt: "Rivilė", width: 71, height: 48 }],
          title: "Rivilė",
          text: "Klientai, sąskaitos ir pirkimai perduodami automatiškai, kai ši integracija įjungta jūsų įmonei.",
          link: { label: "Kas perduodama į Rivilę", href: "/lt/integracijos/" },
        },
        {
          logos: [{ src: "/images/logo-finvalda.webp", alt: "Finvalda", width: 46, height: 54 }, "B1"],
          title: "Finvalda ir B1",
          text: "Perduodamų duomenų apimtį suderiname prieš prijungdami.",
        },
        {
          logos: [{ src: "/images/logo-agnum.webp", alt: "Agnum", width: 107, height: 32 }],
          title: "Agnum",
          text: "Sąskaitas eksportuojate failu. Tai nėra tiesioginė integracija.",
        },
        { title: "Kitos programos", text: "Sąskaitų ir pirkimų duomenis galima eksportuoti." },
      ],
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar pelną matysiu sistemos ekrane?",
          answer: "Kaina ir sąnaudos matomos prie užsakymo, o pelno skaičiavimas pateikiamas Excel ataskaitose. Jos atsiunčiamos el. paštu.",
        },
        {
          question: "Kokiomis kalbomis išrašomos sąskaitos?",
          answer: "Standartiniai PDF šablonai yra lietuvių ir anglų kalbomis. Dėl kitų kalbų ar savo šablono susitariama diegimo metu.",
        },
        {
          question: "Ar galima importuoti kuro sąskaitas?",
          answer: "Taip, Excel arba CSV failu. Kadangi tiekėjų failai skiriasi, importo šabloną jūsų tiekėjui parengiame mes.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Užsakymų valdymas",
          text: "Iš kur atsiranda sąskaitos ir savikainos duomenys",
          href: "/lt/tms-sistema/uzsakymu-valdymas/",
        },
        {
          title: "Remontų valdymas",
          text: "Kaip remonto sąskaita susiejama su darbu",
          href: "/lt/tms-sistema/remontu-valdymas/",
        },
        { title: "Kainodara", text: "Nuo ko priklauso TMS Globe kaina", href: "/lt/kainodara/" },
      ],
    },
    {
      type: "cta",
      title: "Pamatykite reiso pelningumo skaičiavimą",
      lead: "Demonstracijoje parodysime, kokių duomenų reikia ir kaip atrodo reiso ataskaita.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
      ],
    },
  ],
};
