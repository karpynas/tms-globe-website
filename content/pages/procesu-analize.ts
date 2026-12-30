import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/procesu-analize/",
  title: "Transporto procesų analizė ir konsultavimas | TMS Globe",
  description: "Įvertiname transporto įmonės darbo eigą, atsakomybes, sistemas ir rodiklius. Gaunate rekomendacijas, prioritetus ir praktišką pokyčių planą.",
  service: "Transporto procesų analizė ir konsultavimas",
  sections: [
    {
      type: "hero",
      breadcrumbs: [
        { label: "Pradžia", href: "/lt/" },
        { label: "Paslaugos", href: "/lt/paslaugos/" },
        { label: "Procesų analizė" },
      ],
      title: "Transporto procesų analizė ir konsultavimas",
      size: 54,
      lead: "Išsiaiškiname, kas stabdo darbą, ir padedame nuspręsti, ką keisti, ką automatizuoti, o kur naujos sistemos nereikia.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
      media: {
        kind: "image",
        src: "/images/specialistas-biure.webp",
        alt: "Transporto specialistas dirba biure prie lango",
        width: 640,
        height: 440,
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Pirmiausia procesas, tada programa",
      paragraphs: [
        "Nauja sistema neišspręs neaiškių atsakomybių ir nepanaikins nereikalingų žingsnių. Jei jų nesutvarkysite iš anksto, tos pačios problemos persikels į naują programą.",
        "Todėl analizė nesibaigia procesų aprašymu. Jos tikslas – pagrįstai nuspręsti, ką keisti darbo tvarkoje, ką diegti ar automatizuoti ir ko atsisakyti.",
      ],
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
      type: "questions",
      tone: "white",
      title: "Į kokius klausimus atsako analizė",
      groups: [
        {
          title: "Darbo eiga ir atsakomybės",
          items: [
            "Kas už ką atsako ir kur laukiama sprendimo?",
            "Kur darbas stringa ir kokios to priežastys?",
            "Kas nutinka, kai atostogauja vienas žmogus?",
          ],
        },
        {
          title: "Sistemos, automatizavimas ir AI",
          items: [
            "Kokie duomenys suvedami kelis kartus?",
            "Kurių turimų programų galimybių nenaudojate?",
            "Ką verta automatizuoti ar patikėti AI?",
          ],
        },
        {
          title: "Rodikliai ir augimas",
          items: [
            "Kokios informacijos vadovui trūksta laiku?",
            "Kaip matuojamas reiso ir vilkiko rezultatas?",
            "Kas neatlaikys, jei užsakymų padaugės?",
          ],
        },
      ],
      note: "Apimtį sutariame kartu: galima pradėti nuo vieno proceso arba peržiūrėti visą kelią nuo užsakymo iki sąskaitos.",
    },
    {
      type: "steps",
      tone: "dark",
      title: "Kaip vyksta analizė",
      items: [
        {
          title: "Nemokamas pokalbis",
          text: "Per 30 minučių aptariame situaciją ir nusprendžiame, ar analizė jums reikalinga.",
        },
        {
          title: "Darbo peržiūra",
          text: "Suderinę apimtį ir kainą, su darbuotojais pereiname kelis tikrus užsakymus.",
        },
        { title: "Išvados", text: "Parodome, kur darbas stringa ar kartojasi, ir aptariame priežastis." },
        { title: "Planas", text: "Sutariame, ką keisti pirmiausia ir kas už tai atsakingas." },
      ],
    },
    {
      type: "media",
      tone: "gray",
      title: "Ką gausite po analizės",
      paragraphs: [
        "Medžiagą, pagal kurią galima priimti sprendimus ir pradėti darbus.",
        "Planą įgyvendinsite su mumis, kitu tiekėju arba savo jėgomis.",
      ],
      link: { label: "Kaip padedame įgyvendinti", href: "/lt/paslaugos/diegimas/" },
      media: {
        kind: "chain",
        items: [
          { icon: "orders", title: "Esamos situacijos vaizdas", text: "Darbo eiga, atsakomybės ir vietos, kur prarandamas laikas" },
          { icon: "message", title: "Rekomendacijos", text: "Ką keisti darbo tvarkoje, turimose sistemose ir ką automatizuoti" },
          { icon: "profit", title: "Prioritetai", text: "Pokyčiai surikiuoti pagal svarbą" },
          { icon: "planning", title: "Pokyčių planas", text: "Žingsniai, jų eilė ir atsakingi žmonės" },
        ],
      },
      mediaWidth: 640,
    },
    {
      type: "faq",
      title: "Dažni klausimai",
      items: [
        {
          question: "Kuo analizė skiriasi nuo nemokamos konsultacijos?",
          answer: "Konsultacija – pirminis 30 minučių pokalbis apie jūsų situaciją ir galimas kryptis. Analizė yra mokamas darbas: peržiūrime tikrus užsakymus, kalbamės su darbuotojais ir parengiame pokyčių planą.",
        },
        {
          question: "Ar po analizės būtina įsigyti TMS Globe?",
          answer: "Ne. Jei pakanka pakeisti darbo tvarką arba geriau išnaudoti turimą sistemą, taip ir pasakysime.",
        },
        {
          question: "Kiek trunka ir kainuoja analizė?",
          answer: "Tai priklauso nuo poreikio ir nuo to, kiek darbo sričių peržiūrime. Trukmę ir kainą suderiname prieš pradėdami.",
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
          title: "Paslaugų apžvalga",
          text: "Visos kryptys ir kada jos aktualios",
          href: "/lt/paslaugos/",
        },
        {
          title: "Ką galima automatizuoti",
          text: "Dokumentai, pranešimai, ataskaitos ir AI",
          href: "/lt/paslaugos/diegimas/#automatizavimas",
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
      lead: "Pasirinkite darbą, kuris stringa dažniausiai, ir aptarkime jį nemokamai.",
      actions: [{ label: "Registruotis nemokamai konsultacijai", dialog: "consultation", variant: "primary" }],
    },
  ],
};
