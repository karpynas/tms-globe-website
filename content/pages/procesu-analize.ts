import type { Page } from "../types";

export const page: Page = {
  path: "/lt/paslaugos/procesu-analize/",
  title: "Transporto procesų analizė ir konsultavimas | TMS Globe",
  description: "Įvertiname transporto įmonės darbo eigą, atsakomybes, sistemas ir rodiklius. Parengiame pokyčių planą ir padedame jį įgyvendinti.",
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
      type: "processMap",
      tone: "gray",
      title: "Ką parodo procesų analizė",
      lead: "Nubraižome tikrą jūsų darbo eigą ir pažymime vietas, kur prarandamas laikas, dubliuojasi duomenys arba neaišku, kas atsakingas.",
      lanes: [
        { icon: "orders", title: "Vadybininkas" },
        { icon: "planning", title: "Planavimas" },
        { icon: "fleet", title: "Vairuotojas" },
        { icon: "invoices", title: "Buhalterija" },
      ],
      steps: [
        { lane: 0, text: "Užsakymas gaunamas el. paštu" },
        { lane: 0, text: "Duomenys perrašomi į lentelę", mark: 1 },
        { lane: 1, text: "Vilkiko ieškoma skambinant", mark: 2 },
        { lane: 2, text: "Reisas vykdomas" },
        { lane: 2, text: "CMR atsiunčiamas žinute", mark: 3 },
        { lane: 3, text: "Duomenys vedami dar kartą", mark: 1 },
        { lane: 3, text: "Rezultatas aiškus po mėnesio", mark: 4 },
      ],
      findings: [
        { title: "Dubliuojamas darbas", text: "Kur tie patys duomenys suvedami kelis kartus ir kuriuos žingsnius galima sujungti ar automatizuoti." },
        { title: "Atsakomybės ir informacija", text: "Kas priima sprendimus, ar laiku gauna duomenis ir kur darbas priklauso nuo vieno žmogaus." },
        { title: "Sistemų panaudojimas", text: "Ką jau gali turimos programos, kokių ryšių tarp jų trūksta ir kur prasminga pasitelkti AI." },
        { title: "Rodikliai ir augimas", text: "Kokios informacijos reikia valdymui ir ar procesai atlaikys didesnį užsakymų skaičių." },
      ],
    },
    {
      type: "steps",
      tone: "dark",
      title: "Nuo analizės iki įgyvendintų pokyčių",
      items: [
        { title: "Konsultacija", text: "Per nemokamą 30 minučių pokalbį aptariame situaciją ir tikslus." },
        { title: "Procesų analizė", text: "Suderinę apimtį ir kainą, su komanda pereiname procesus, atsakomybes ir sistemas." },
        { title: "Efektyvinimas", text: "Sutariame, ką supaprastinti, sujungti, automatizuoti ar ko atsisakyti." },
        { title: "Pokyčių planas", text: "Susitariame dėl prioritetų, terminų ir atsakingų žmonių." },
        { title: "Įgyvendinimas", text: "Keičiame darbo tvarką, diegiame sistemas ir automatizuojame sutartus darbus." },
      ],
    },
    {
      type: "media",
      tone: "gray",
      title: "Ne tik planas, bet ir įgyvendinimas",
      paragraphs: [
        "Analizė baigiasi konkrečiais susitarimais. Sutartus pokyčius padedame įgyvendinti, kol jie tampa kasdieniu darbu.",
        "Įgyvendinimo apimtį ir kainą suderiname atskirai.",
      ],
      link: { label: "Diegimas ir AI sprendimai", href: "/lt/paslaugos/diegimas/" },
      media: {
        kind: "chain",
        items: [
          { icon: "orders", title: "Aiškus esamos situacijos vaizdas", text: "Procesai, atsakomybės, sistemos ir pagrindinės problemos" },
          { icon: "profit", title: "Rekomendacijos ir prioritetai", text: "Ką keisti pirmiausia ir kokio rezultato siekiama" },
          { icon: "planning", title: "Praktiškas pokyčių planas", text: "Darbai, terminai ir atsakingi žmonės" },
          { icon: "integrations", title: "Įgyvendinti pokyčiai", text: "Sutvarkyti procesai, susietos sistemos, automatizavimas ir AI" },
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
          answer: "Konsultacija – pirminis 30 minučių pokalbis apie jūsų situaciją ir galimas kryptis. Analizė yra mokamas darbas: išnagrinėjame procesus, atsakomybes ir sistemas, kalbamės su darbuotojais ir sutariame pokyčių planą.",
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
          answer: "Pokalbių su žmonėmis, kurie darbą atlieka kasdien, ir naudojamų lentelių, dokumentų bei ataskaitų pavyzdžių.",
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
