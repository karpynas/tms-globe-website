import type { Page } from "../types";

export const page: Page = {
  path: "/lt/ziniu-centras/transporto-planavimas-tusti-kilometrai/",
  title: "Kaip sumažinti tuščius kilometrus ir prastovas | TMS Globe",
  description: "Kaip planuoti vilkikų užimtumą kelioms dienoms į priekį, skaičiuoti tuščių kilometrų dalį ir suderinti reisus su remontais bei vairuotojų darbo laiku.",
  sections: [
    {
      type: "articleHero",
      breadcrumbs: [
        {
          label: "Pradžia",
          href: "/lt/",
        },
        {
          label: "Žinių centras",
          href: "/lt/ziniu-centras/",
        },
        {
          label: "Tušti kilometrai ir prastovos",
        },
      ],
      title: "Transporto planavimas: kaip sumažinti tuščius kilometrus ir prastovas?",
      lead: "Tušti kilometrai ir laukimo dienos dažnai atsiranda dar planuojant, kai kitas krovinys ieškomas tik vilkikui išsikrovus. Padeda planas kelioms dienoms į priekį, kurį mato visi vadybininkai.",
      published: "2026-12-30",
      meta: "Praktiniai patarimai · 3 min. skaitymo",
      author: {
        initials: "TG",
        name: "TMS Globe komanda",
        role: "Transporto valdymas ir automatizavimas",
      },
    },
    {
      type: "article",
      image: {
        src: "/images/vilkikas-naktiniame-kelyje.webp",
        alt: "Vilkikas su puspriekabe naktį važiuoja greitkeliu",
        width: 1312,
        height: 440,
      },
      toc: [
        "Žiūrėkite į visą ratą",
        "Mažiau tuščių kilometrų – ne visada daugiau pelno",
        "Suskaičiuokite tuščių kilometrų dalį",
        "Ką patikrinti prieš priskiriant vilkiką",
        "Remontą planuokite kaip reisą",
        "Trumpas kasdienis pokalbis"
      ],
      product: {
        tag: "Susijęs produktas",
        title: "Transporto planavimas",
        text: "Vilkikų užimtumas, remontai ir nauji užsakymai viename kalendoriuje.",
        href: "/lt/tms-sistema/transporto-planavimas/",
      },
      sections: [
        {
          title: "Žiūrėkite į visą ratą",
          blocks: [
            {
              type: "paragraph",
              text: "Gerai apmokamas krovinys į regioną, iš kurio sunku ką parsivežti, gali būti silpnesnis pasirinkimas nei pigesnis krovinys su aiškiu tęsiniu. Prieš priimdami užsakymą atsakykite į keturis klausimus:"
            },
            {
              type: "list",
              marker: "dash",
              items: [
                "Kur ir kada vilkikas atsidurs po iškrovimo?",
                "Ar ten yra kitas pakrovimas ir kiek iki jo teks laukti?",
                "Kiek kainuos tušti kilometrai ir papildomos dienos?",
                "Ar vairuotojui užteks darbo laiko visam planui?"
              ]
            }
          ]
        },
        {
          title: "Mažiau tuščių kilometrų – ne visada daugiau pelno",
          blocks: [
            {
              type: "paragraph",
              text: "Palyginkite du to paties vilkiko grįžimo variantus. Skaičiuojama po 0,55 € už kilometrą ir 210 € už dieną. Visi skaičiai sąlyginiai."
            },
            {
              type: "calculation",
              rows: [
                {
                  label: "A: krovinys už 40 tuščių km, 1 040 km, 3 dienos su laukimu",
                  value: "1 400 €"
                },
                {
                  label: "Kilometrai ir dienos",
                  value: "−572 € − 630 €"
                },
                {
                  label: "A rezultatas",
                  value: "198 €",
                  strong: true
                },
                {
                  label: "B: krovinys už 180 tuščių km, 1 180 km, 2 dienos",
                  value: "1 500 €"
                },
                {
                  label: "Kilometrai ir dienos",
                  value: "−649 € − 420 €"
                },
                {
                  label: "B rezultatas",
                  value: "431 €",
                  strong: true
                }
              ]
            },
            {
              type: "paragraph",
              text: "B variante tuščių kilometrų daugiau nei keturis kartus, bet vilkikas nelaukia ir diena anksčiau gali imti kitą krovinį. Todėl tuščius kilometrus vertinkite kartu su kaina, laukimu ir užimtumu, o ne atskirai."
            }
          ]
        },
        {
          title: "Suskaičiuokite tuščių kilometrų dalį",
          blocks: [
            {
              type: "paragraph",
              text: "Tuščius kilometrus padalykite iš visų reiso kilometrų ir padauginkite iš 100."
            },
            {
              type: "calculation",
              rows: [
                {
                  label: "Visas reiso atstumas",
                  value: "2 400 km"
                },
                {
                  label: "Iš jų tušti",
                  value: "300 km"
                },
                {
                  label: "Tuščių kilometrų dalis",
                  value: "12,5 %",
                  strong: true
                }
              ]
            },
            {
              type: "paragraph",
              text: "Vienas reisas mažai ką pasako. Lyginkite to paties vilkiko mėnesius ir skirtingas kryptis. Taip pamatysite, iš kurių regionų dažniausiai grįžtate tušti, ir galėsite tai įtraukti į kainą."
            }
          ]
        },
        {
          title: "Ką patikrinti prieš priskiriant vilkiką",
          blocks: [
            {
              type: "list",
              marker: "dash",
              items: [
                "Kur ir kada vilkikas baigia dabartinį reisą.",
                "Ar vairuotojui užteks vairavimo ir darbo laiko iki iškrovimo.",
                "Ar pakrovimo ir iškrovimo laikai realūs, jei vienas jų užsitęstų.",
                "Ar tomis dienomis nesuplanuotas servisas.",
                "Ar nesibaigia vilkiko ir vairuotojo dokumentai.",
                "Ar puspriekabė tinka kroviniui."
              ]
            }
          ]
        },
        {
          title: "Remontą planuokite kaip reisą",
          blocks: [
            {
              type: "paragraph",
              text: "Jei serviso data užrašyta atskiroje lentelėje, vadybininkas ją pamatys tik priskyręs krovinį. Įrašykite ją į tą patį kalendorių, kuriame planuojate reisus. Tada galėsite parinkti krovinį, kuris baigiasi netoli serviso vietos."
            },
            {
              type: "image",
              image: {
                src: "/images/ekranas-kalendorius-platus.webp",
                alt: "TMS Globe planavimo kalendorius: vilkikai, užsakymai ir jų būsenos pagal dienas",
                width: 1312,
                height: 530
              },
              caption: "Vilkikų užimtumas TMS Globe kalendoriuje"
            }
          ]
        },
        {
          title: "Trumpas kasdienis pokalbis",
          blocks: [
            {
              type: "list",
              marker: "dash",
              items: [
                "Kurie vilkikai atsilaisvina per artimiausias tris dienas?",
                "Kurie dar neturi kito krovinio?",
                "Kas pasikeitė nuo vakar: vėlavimai, gedimai, atšaukti užsakymai?"
              ]
            },
            {
              type: "paragraph",
              text: "Jei į šiuos klausimus galima atsakyti pažvelgus į vieną planą, pokalbiui pakaks kelių minučių."
            }
          ]
        }
      ],
    },
    {
      type: "related",
      title: "Susiję puslapiai",
      items: [
        {
          title: "Transporto planavimas",
          text: "",
          href: "/lt/tms-sistema/transporto-planavimas/",
        },
        {
          title: "Straipsnis: reiso pelningumas",
          text: "",
          href: "/lt/ziniu-centras/kaip-ivertinti-reiso-pelninguma/",
        },
        {
          title: "Straipsnis: vilkikų remontai",
          text: "",
          href: "/lt/ziniu-centras/kaip-organizuoti-vilkiku-remontus/",
        },
      ],
    },
    {
      type: "cta",
      title: "Norite matyti vilkikų užimtumą viename plane?",
      lead: "Parodysime, kaip kalendoriuje planuojami reisai ir remontai.",
      actions: [
        {
          label: "Užsisakyti demonstraciją",
          dialog: "demo",
          variant: "primary",
        },
      ],
    },
  ],
};
