# Senų tmsglobe.com adresų peradresavimo planas

Esama svetainė peržiūrėta 2026-12-29: sekant nuorodas nuo pradžios ir tikrinant kalbų versijas. Pačioje esamoje svetainėje niekas nepakeista. Taisyklės jau įrašytos `lib/redirects.ts` ir veikia bandomojoje versijoje.

## Lietuviški puslapiai (nuolatinis peradresavimas, 308)

| Senas adresas | Naujas adresas | Kodėl |
|---|---|---|
| `/lt/` | `/lt/` | Adresas nesikeičia |
| `/lt/about-us/` | `/lt/apie-mus/` | Ta pati tema |
| `/lt/contacts/` | `/lt/kontaktai/` | Ta pati tema |
| `/lt/introduction/` | `/lt/demonstracijos/` | Tie patys vaizdo įrašai |
| `/lt/request-demo/` | `/lt/kontaktai/` | Čia pradedamas 30 dienų išbandymas |
| `/lt/news/` | `/lt/ziniu-centras/` | Naujienų vieta |
| `/lt/news/news/integracija-su-fleetmaster-sistema/` | `/lt/integracijos/` | Funkcijos aprašymas |
| `/lt/news/news/reiso-ataskaita-…/` | `/lt/tms-sistema/finansai-ir-pelningumas/` | Funkcijos aprašymas |
| `/lt/news/news/remontu-modulis-…/` | `/lt/tms-sistema/remontu-valdymas/` | Funkcijos aprašymas |
| `/lt/news/news/tms-globe-sistema-papildyta-pirkimu-moduliu/` | `/lt/tms-sistema/finansai-ir-pelningumas/` | Funkcijos aprašymas |
| `/lt/news/news/…-transporto-inovaciju-forume-2025-…/` | `/lt/ziniu-centras/` | Pasibaigęs renginys |
| `/lt/news/news/tms-globe-tapo-transporto-inovaciju-asociacijos-nariu/` | `/lt/apie-mus/` | Naujiena apie įmonę |

Visų šių puslapių tekstai išsaugoti `docs/senas-turinys/`.

## Kitos kalbos (laikinas peradresavimas, 307)

Dabar veikia `ru`, `pl`, `de`, `fr`, `es`, `it` versijos: pradžia, apie mus, kontaktai, pristatymas, naujienos, išbandymas ir viena naujiena. Anglų kalba meniu yra, bet adresas `/en/` grąžina klaidą 404.

Naujoje svetainėje yra tik lietuviškas turinys, todėl šie adresai laikinai veda į atitinkamą lietuvišką puslapį. **Tai kompromisas:** kitakalbis lankytojas pamatys lietuvišką tekstą, o „Google“ kitų kalbų puslapių matomumo ilgai neišlaikys. Jei iš kitų kalbų ateina lankytojų, prieš paleidimą reikia arba vertimų, arba palikti senas tų kalbų versijas. Spręsti pagal „Google Search Console“ duomenis.

## Adresai, kurių peradresuoti negalima

| Adresas | Kas tai | Ko reikia prieš paleidimą |
|---|---|---|
| `/lt/accounts/…` | Prisijungimas prie veikiančios TMS sistemos | Sistema dabar veikia tame pačiame domene. Prieš perjungiant domeną ją reikia perkelti į atskirą adresą (pvz., subdomeną) arba nukreipti šiuos kelius į seną serverį. Kitaip klientai negalės prisijungti |
| Kiti sistemos keliai (`/static/`, `/media/`, vidiniai langai, jungtys su GPS) | Veikianti sistema | Pilną sąrašą turi pateikti sistemos programuotojai |
| `/lt/privacy-policy/` | Slapukų ir privatumo tekstas | Naujoje svetainėje reikia savo privatumo politikos puslapio, tada pridėti peradresavimą |

## Patikra prieš paleidimą

1. Iš „Google Search Console“ paimti daugiausia parodymų turinčius adresus ir palyginti su šiuo sąrašu.
2. Patikrinti išorines nuorodas į tmsglobe.com.
3. Įjungus domeną, patikrinti visus senus adresus: vienas šuolis, galutinis atsakymas 200.
4. Pateikti `sitemap.xml` „Google Search Console“ ir „Bing Webmaster Tools“.
5. Mėnesį kas savaitę peržiūrėti 404 klaidas.
