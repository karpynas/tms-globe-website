import type { Page } from "../types";

export const page: Page = {
  path: "/lt/tms-sistema/vairuotoju-valdymas/",
  title: "Vairuotojų komandiruotės ir dienpinigiai | TMS Globe",
  description: "Vairuotojų darbo ir poilsio laikas planuojant reisus, komandiruočių įsakymai PDF formatu, preliminarus dienpinigių skaičiavimas ir dokumentų datos.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Sistema", href: "/lt/tms-sistema/" },
        { label: "Vairuotojai" },
      ],
      title: "Vairuotojų valdymas: komandiruotės ir dienpinigiai",
      size: 48,
      lead: "Vairuotojų darbo ir poilsio laikas, komandiruočių įsakymai, preliminarus dienpinigių skaičiavimas ir dokumentų datos – vienoje sistemoje su reisais ir vilkikais.",
      actions: [
        { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" },
        { label: "Žiūrėti vaizdo įrašą", href: "#video", variant: "secondary" },
      ],
      media: {
        kind: "image",
        src: "/images/komandiruociu-sarasas-fragmentas.webp",
        alt: "TMS Globe vairuotojų komandiruočių sąrašas",
        width: 820,
        height: 470,
        bleed: true,
      },
    },
    {
      type: "media",
      tone: "white",
      title: "Komandiruotė sukuriama iš kelių laukų",
      paragraphs: [
        "Nebereikia taisyti praėjusio mėnesio dokumento. Pasirenkate vairuotoją, vilkiką ir laikotarpį, o sistema parengia įsakymą PDF formatu.",
      ],
      points: [
        "Lietuvių kalba arba kartu su anglų ar rusų kalba",
        "Vietos vadovo ir vairuotojo parašams",
        "Kitam laikotarpiui komandiruotę pratęsiate, o ne kuriate iš naujo",
      ],
      media: {
        kind: "image",
        src: "/images/komandiruotes-isakymas-fragmentas.webp",
        alt: "Komandiruotės įsakymo forma TMS Globe sistemoje",
        width: 720,
        height: 330,
        caption: "Nauja komandiruotė. Demonstraciniai duomenys",
      },
      mediaWidth: 720,
    },
    {
      type: "media",
      id: "video",
      tone: "gray",
      reverse: true,
      title: "Komandiruotė nuo sukūrimo iki ataskaitos",
      paragraphs: ["Įraše parodytas komandiruočių sąrašas, naujos komandiruotės sukūrimas ir jos dokumentai."],
      link: {
        label: "Kaip komandiruotė virsta reiso rezultatu",
        href: "/lt/tms-sistema/finansai-ir-pelningumas/",
      },
      media: {
        kind: "video",
        id: "cLZO9pZ4Q38",
        title: "Komandiruotės",
        caption: "Komandiruočių modulio demonstracija · 2 min. 19 s",
      },
      mediaWidth: 720,
    },
    {
      type: "media",
      tone: "white",
      title: "Kiek vairuotojas šiandien dar gali vairuoti?",
      paragraphs: [
        "Planuodami reisą ar keisdami planą, kalendoriuje prie vilkiko matote vairuotojo darbo ir poilsio laiką. Taip lengviau įvertinti, ar jis spės iki iškrovimo, ar planą reikia keisti.",
      ],
      points: [
        "Laikas iki privalomos pertraukos",
        "Likęs dienos ir savaitės vairavimo laikas",
        "Laikas, iki kurio turi prasidėti kasdienis poilsis",
      ],
      note: "Šiuos duomenis perduoda prijungta GPS sistema. Kokius iš jų matysite, priklauso nuo jos tiekėjo.",
      extra: {
        title: "Parašote vairuotojui iš valdymo centro",
        text: "Pasikeitus laikui ar adresui, apie tai vairuotojui parašote tiesiai iš valdymo centro. Skambinti ar ieškoti kito ryšio būdo nereikia.",
      },
      media: {
        kind: "image",
        src: "/images/vairavimo-ir-poilsio-laikas.webp",
        alt: "Vairuotojo vairavimo ir poilsio laikas planavimo kalendoriuje",
        width: 480,
        height: 544,
        caption: "Vairuotojo darbo ir poilsio laikas kalendoriuje. Demonstraciniai duomenys",
      },
      mediaWidth: 480,
    },
    {
      type: "steps",
      tone: "dark",
      title: "Kiek dienų vairuotojas buvo Vokietijoje, o kiek – Prancūzijoje?",
      lead: "Jei naudojate palaikomą GPS sekimo sistemą, šalių informacijos nereikia suvedinėti rankiniu būdu. Dienpinigiai preliminariai apskaičiuojami iš GPS duomenų.",
      items: [
        {
          title: "Dienos pagal šalis",
          text: "GPS duomenys parodo, kurioje šalyje vairuotojas buvo.",
        },
        {
          title: "Normos ir koeficientas",
          text: "Pritaikoma šalies norma ir jūsų įmonei nustatytas koeficientas.",
        },
        { title: "Skaičiavimas PDF", text: "Gaunate suvestinę pagal mėnesį ir šalį." },
      ],
      footnote: "Skaičiavimas yra pagalbinis. Prieš išmokėjimą normas ir sumas turi patikrinti jūsų apskaita pagal tuo metu galiojančius teisės aktus.",
    },
    {
      type: "cards",
      tone: "gray",
      title: "Vairuotojo dokumentai, kurių galiojimą matote iš anksto",
      items: [
        {
          icon: "user",
          title: "Tapatybė ir viza",
          text: "Pasas ar tapatybės kortelė, leidimas gyventi, Jungtinės Karalystės viza.",
        },
        {
          icon: "fleet",
          title: "Teisė vairuoti",
          text: "Vairuotojo pažymėjimas, 95 kodas, ADR, tachografo kortelė.",
        },
        {
          icon: "integrations",
          title: "Darbas užsienyje",
          text: "A1, IMI deklaracija, vairuotojo liudijimas, Europos sveikatos draudimo kortelė.",
        },
        {
          icon: "check",
          title: "Sveikata ir sauga",
          text: "Medicininė pažyma ir darbų saugos mokymai.",
        },
      ],
      columns: 4,
      note: "Priminimai siunčiami el. paštu likus 60, 30 ir 7 dienoms. Kas juos gaus, nustatome diegimo metu.",
      details: {
        title: "Kas dar yra vairuotojo kortelėje",
        items: [
          {
            title: "Darbo istorija",
            text: "Darbas, atostogos, liga ir neatvykimai pagal datas. Atostogų dokumentą galima parengti sistemoje.",
          },
          { title: "Failai", text: "Darbo dokumentai, vairuotojo kortelės ir tachografo bylos." },
          {
            title: "Vilkikas",
            text: "Vairuotojas su vilkiku ir puspriekabe susiejamas transporto junginiu.",
            link: {
              label: "Transporto parko valdymas",
              href: "/lt/tms-sistema/transporto-parko-valdymas/",
            },
          },
        ],
      },
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar yra programėlė vairuotojui?",
          answer: "Ne. Suplanuotas reisas siunčiamas į vairuotojo naudojamą GPS įrenginį, jei prijungta palaikoma sistema.",
        },
        {
          question: "Kokia GPS sistema tinka dienpinigiams skaičiuoti?",
          answer: "Tokia, kuri perduoda vilkiko buvimo šalis. Ar jūsų sistema tinka, patikriname prieš įjungdami.",
        },
        {
          question: "Ar komandiruotės įsakymą galima pasirašyti elektroniškai sistemoje?",
          answer: "Ne. Sistema parengia PDF dokumentą, kurį pasirašote įprastu būdu.",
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
          text: "Kaip komandiruotės siejasi su reisais ir parku",
          href: "/lt/sprendimai/vezejams/",
        },
        {
          title: "Integracijos",
          text: "Kokius duomenis perduoda GPS sistemos",
          href: "/lt/integracijos/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pažiūrėkime vieną komandiruotę nuo pradžios iki galo",
      lead: "Demonstracijoje parodysime įsakymą, dienų skaičiavimą ir reiso ataskaitą.",
      actions: [{ label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" }],
    },
  ],
};
