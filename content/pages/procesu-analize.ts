import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/procesu-analize/",
  title: "Transporto įmonių konsultavimas ir procesų analizė | TMS Globe",
  description: "Peržiūrime užsakymus, planavimą, atsakomybes, naudojamas sistemas ir ataskaitas. Gaunate aiškų procesų aprašymą ir tobulinimo planą.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Paslaugos", href: "/lt/paslaugos/" },
        { label: "Procesų analizė" },
      ],
      title: "Transporto įmonių konsultavimas ir procesų analizė",
      size: 48,
      lead: "Peržiūrime kelią nuo užsakymo iki sąskaitos ir parodome, kas stabdo darbą, kas dubliuojasi ir ką verta keisti pirmiausia.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
      media: {
        kind: "image",
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 640,
        height: 440,
      },
    },
    {
      type: "media",
      tone: "gray",
      title: "Išmanome ir transporto darbą, ir sistemas",
      paragraphs: [
        "Andrius Juknevičius turi beveik 10 metų patirties transporto operacijų, planavimo, procesų valdymo ir IT sistemų srityse.",
        "Kai reikia įvertinti integraciją ar naują funkciją, prisijungia mūsų programuotojai.",
      ],
      link: { label: "Susipažinti su komanda", href: "/lt/apie-mus/" },
      media: {
        kind: "facts",
        rows: [
          { label: "Transporto procesai", value: "Andrius Juknevičius" },
          { label: "Produktas ir diegimas", value: "Mindaugas Banaitis" },
          { label: "Programavimas", value: "Vadim Kravčiuk" },
        ],
        icon: "message",
        title: "Su kuo aptarsite",
      },
      mediaWidth: 560,
    },
    {
      type: "cards",
      tone: "white",
      title: "Ką peržiūrime",
      items: [
        {
          title: "Užsakymai ir planavimas",
          text: "Kaip užsakymas pasiekia vadybininką, kas parenka vilkiką ir kada apie pakeitimus sužino kiti.",
        },
        {
          title: "Atsakomybės",
          text: "Kas už ką atsako, kur laukiama patvirtinimo ir kas pavaduoja, kai žmogus atostogauja.",
        },
        {
          title: "Rankinis darbas",
          text: "Kokie duomenys perrašomi, kiek kartų ir kaip to išvengti.",
        },
        {
          title: "Naudojamos sistemos",
          text: "Kuriomis funkcijomis naudojatės, o ką vis dar darote lentelėse ir kodėl.",
        },
        {
          title: "Rodikliai ir ataskaitos",
          text: "Ar vadovas laiku mato reisų rezultatą, išlaidas ir vilkikų užimtumą.",
        },
        {
          title: "Automatizavimo galimybės",
          text: "Kurį darbą galėtų atlikti sistema, o kur sprendimą turi priimti žmogus.",
        },
      ],
      columns: 3,
    },
    {
      type: "steps",
      tone: "dark",
      title: "Kaip vyksta analizė",
      items: [
        {
          title: "Pokalbis",
          text: "Aptariame, kaip dirbate ir kas šiuo metu kelia daugiausia rūpesčių.",
        },
        {
          title: "Darbo peržiūra",
          text: "Kartu su darbuotojais pereiname kelis tikrus užsakymus.",
        },
        { title: "Išvados", text: "Parodome, kur darbas stringa ir kokios to priežastys." },
        { title: "Planas", text: "Sutariame, ką keisti pirmiausia ir kas už tai atsakingas." },
      ],
    },
    {
      type: "cards",
      tone: "gray",
      title: "Ką gausite po analizės",
      items: [
        {
          title: "Procesų ir atsakomybių išgryninimas",
          text: "Darbo eiga aprašyta nuo užsakymo iki sąskaitos. Aišku, kas atsako už kiekvieną žingsnį.",
        },
        {
          title: "Neefektyvių veiklų ir rankinio darbo identifikavimas",
          text: "Matote, kur darbas stringa ar kartojasi ir kokios to priežastys.",
        },
        {
          title: "Sistemų ir automatizavimo galimybių įvertinimas",
          text: "Žinote, ką galima padaryti turimomis priemonėmis, o kur verta automatizuoti ar keisti sistemą.",
        },
        {
          title: "Prioritetizuotas procesų tobulinimo planas",
          text: "Pakeitimai surikiuoti pagal svarbą. Planą galite įgyvendinti su mumis, kitu tiekėju ar savo jėgomis.",
        },
      ],
      columns: 2,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Ar po analizės būtina įsigyti TMS Globe?",
          answer: "Ne. Jei pakanka pakeisti darbo tvarką arba geriau išnaudoti turimą sistemą, taip ir pasakysime.",
        },
        {
          question: "Kiek laiko trunka analizė?",
          answer: "Priklauso nuo to, kiek darbo sričių peržiūrime. Trukmę ir kainą suderiname prieš pradėdami.",
        },
        {
          question: "Ko reikės iš mūsų?",
          answer: "Kelių tikrų užsakymų pavyzdžių ir pokalbių su žmonėmis, kurie tą darbą atlieka kasdien.",
        },
      ],
      link: { label: "Susisiekti", href: "/lt/kontaktai/" },
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Diegimas ir individualūs sprendimai",
          text: "Kai jau aišku, ką reikia įgyvendinti",
          href: "/lt/paslaugos/diegimas/",
        },
        {
          title: "AI ir automatizavimas",
          text: "Kokį rankinį darbą jau galima sumažinti",
          href: "/lt/ai/",
        },
        {
          title: "Reiso pelningumas",
          text: "Straipsnis: ką įtraukti į reiso sąnaudas",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
      ],
    },
    {
      type: "cta",
      title: "Pradėkite nuo vieno proceso",
      lead: "Pasirinkite darbą, kuris stringa dažniausiai, ir jį aptarsime.",
      actions: [{ label: "Aptarti poreikius", dialog: "needs", variant: "primary" }],
    },
  ],
};
