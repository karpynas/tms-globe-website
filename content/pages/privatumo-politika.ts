import type { Page } from "../types";

/*
 * Galiojančios tmsglobe.com tvarkos tekstas (docs/senas-turinys/privacy-policy.md). Prasmė nekeista,
 * pirma dalis paaiškina, kuo skiriasi ši svetainė. Prieš oficialų paleidimą tekstą turi patvirtinti įmonė.
 */
export const page: Page = {
  path: "/lt/privatumo-politika/",
  title: "Privatumo politika ir slapukai | TMS Globe",
  description: "Kaip TMS Globe naudoja slapukus: kokie jie, kam reikalingi, kiek laiko galioja ir kaip juos ištrinti ar išjungti savo naršyklėje.",
  sections: [
    {
      type: "hero",
      breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Privatumo politika" }],
      title: "Slapukų naudojimosi tvarka ir taisyklės",
      size: 48,
    },
    {
      type: "legal",
      sections: [
        {
          title: "Šioje svetainėje",
          blocks: [
            { type: "paragraph", text: "Svetainė nenaudoja statistikos ir reklamos slapukų. „YouTube“ grotuvas įkeliamas tik tada, kai paleidžiate vaizdo įrašą. Formoje nurodytus duomenis naudojame tik atsakyti į jūsų užklausą." },
            { type: "paragraph", text: "Toliau pateikiama tvarka galioja tmsglobe.com paslaugoms." },
          ],
        },
        {
          title: "Slapukų naudojimo politika",
          blocks: [
            { type: "paragraph", text: "UAB TMS Globe (toliau „mes“) interneto svetainėje tmsglobe.com (toliau „Paslaugos“) naudoja slapukus. Naudodamiesi Paslaugomis sutinkate naudoti slapukus." },
            { type: "paragraph", text: "Mūsų slapukų politika paaiškina, kokie slapukai naudojami, kaip ir kam juos naudojame, kaip slapukus, teikiant mūsų Paslaugas, gali naudoti trečiosios šalys, su kuriomis galime bendradarbiauti. Taip pat pateikiame jūsų pasirinkimus dėl slapukų ir papildomą informaciją apie juos." },
          ],
        },
        {
          title: "Kas yra slapukai",
          blocks: [
            { type: "paragraph", text: "Slapukai yra mažyčiai tekstiniai parametrai, kuriuos lankoma interneto svetainė gali atsiųsti jūsų naršyklei. Slapuko failas saugomas naršyklėje ir leidžia Paslaugoms ar trečiajai šaliai jus atpažinti, kad kitas apsilankymas būtų lengvesnis ar patogesnis, o Paslaugos jums – naudingesnės." },
            { type: "paragraph", text: "Slapukai gali būti „nuolatiniai“ arba „sesijos“." },
          ],
        },
        {
          title: "Kaip UAB TMS Globe naudoja slapukus",
          blocks: [
            { type: "paragraph", text: "Kai naršykle ieškote informacijos apie mūsų Paslaugas, galime į ją įdėti kelis slapukų failus. Slapukus naudojame tam, kad veiktų tam tikros Paslaugų funkcijos, kad gautume apsilankymų statistiką ir išsaugotume jūsų nustatymus, pavyzdžiui, pasirinktą svetainės kalbą ar valiutą." },
            { type: "paragraph", text: "Teikdami Paslaugas naudojame ir sesijos, ir nuolatinius slapukus:" },
            {
              type: "definitions",
              rows: [
                ["Techniniai slapukai", "Skirti interneto svetainės funkcionalumui. Jie ištrinami uždarius svetainės langą."],
                ["Funkciniai slapukai", "Fiksuoja, kokius konkrečius puslapius jau peržiūrėjote. Jie ištrinami po 1 metų."],
              ],
            },
          ],
        },
        {
          title: "Trečiųjų šalių slapukai",
          blocks: [
            { type: "paragraph", text: "Be savo slapukų, galime naudoti ir įvairius trečiųjų šalių slapukus, pavyzdžiui, „Google Analytics“. Jie praneša Paslaugų naudojimo statistiką, leidžia Paslaugose rodyti reklaminius skelbimus ir pan." },
          ],
        },
        {
          title: "Naudojamų slapukų sąrašas",
          blocks: [
            {
              type: "definitions",
              rows: [
                ["csrftoken", "Skirtas interneto svetainės funkcionalumui. Sukuriamas įeinant į puslapį, galioja iki svetainės lango uždarymo. Naudojama unikali simbolių seka."],
                ["sessionid", "Skirtas interneto svetainės funkcionalumui. Sukuriamas įeinant į puslapį, galioja 2 mėnesius. Naudojama unikali simbolių seka."],
                ["uuid", "Fiksuoja, kad vartotojas dokumentą jau peržiūrėjo. Sukuriamas po dokumento peržiūros, galioja 1 metus. Naudojama unikali simbolių seka."],
                ["_utma, _utmb, _utmc, _utmz", "Renka statistinę informaciją apie svetainės lankomumą. Duomenys naudojami ataskaitoms ir svetainei tobulinti. Sukuriami įeinant į puslapį, galioja atitinkamai 2 metus, 30 minučių, iki uždarymo ir 1 metus. Apskaitai naudojami IP adresai ir unikalūs ID numeriai, rezultatas – statistinis. Apskaita vykdoma per „Google Analytics“."],
              ],
            },
          ],
        },
        {
          title: "Jūsų pasirinkimai dėl slapukų",
          blocks: [
            { type: "paragraph", text: "Jei norite ištrinti slapukus arba nurodyti naršyklei juos ištrinti ar atmesti, apsilankykite savo naršyklės instrukcijų ar pagalbos puslapiuose." },
            { type: "paragraph", text: "Ištrynę ar atmetę slapukus galite nebegalėti naudotis visomis Paslaugų funkcijomis ir išsaugoti savo nuostatų, o kai kurie Paslaugų puslapiai gali būti rodomi netinkamai." },
          ],
        },
        {
          title: "Kur rasti daugiau informacijos",
          blocks: [
            { type: "link", label: "Europos Komisijos informacija apie slapukus", href: "https://commission.europa.eu/cookies-policy_en" },
            { type: "paragraph", text: "Klausimus dėl duomenų ar slapukų siųskite el. paštu info@tmsglobe.com." },
          ],
        },
      ],
    },
  ],
};
