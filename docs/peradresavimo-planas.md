# Senų tmsglobe.com adresų peradresavimo planas

Esama svetainė peržiūrėta 2026-12-29: sekant nuorodas nuo pradžios ir tikrinant kalbų versijas. Pačioje esamoje svetainėje niekas nepakeista. Taisyklės jau įrašytos `lib/redirects.ts` ir veikia bandomojoje versijoje.

Senieji adresai visomis kalbomis vienodi, skiriasi tik kalbos dalis. Todėl lentelė viena, o tikslas – tas pats puslapis ta kalba (adresai – `lib/i18n/routes.ts`).

## Pagrindiniai puslapiai (nuolatinis peradresavimas, 308)

Senojoje svetainėje veikė `lt`, `ru`, `pl`, `de`, `fr`, `es`, `it`. Anglų kalba buvo meniu, bet `/en/` grąžino 404; peradresavimas paruoštas ir jai. Ukrainiečių kalbos nebuvo.

| Kalba | `about-us/` | `contacts/` | `introduction/` | `request-demo/` | `privacy-policy/` | `news/` |
|---|---|---|---|---|---|---|
| lt | `/lt/apie-mus/` | `/lt/kontaktai/` | `/lt/demonstracijos/` | `/lt/kontaktai/` | `/lt/privatumo-politika/` | `/lt/ziniu-centras/` |
| en | `/en/about-us/` (nesikeičia) | `/en/contact/` | `/en/demos/` | `/en/contact/` | `/en/privacy-policy/` (nesikeičia) | `/en/knowledge-centre/` |
| de | `/de/ueber-uns/` | `/de/kontakt/` | `/de/vorfuehrungen/` | `/de/kontakt/` | `/de/datenschutz/` | `/de/wissenszentrum/` |
| pl | `/pl/o-nas/` | `/pl/kontakt/` | `/pl/prezentacje/` | `/pl/kontakt/` | `/pl/polityka-prywatnosci/` | `/pl/centrum-wiedzy/` |
| fr | `/fr/a-propos/` | `/fr/contact/` | `/fr/demonstrations/` | `/fr/contact/` | `/fr/politique-de-confidentialite/` | `/fr/centre-de-ressources/` |
| es | `/es/sobre-nosotros/` | `/es/contacto/` | `/es/demostraciones/` | `/es/contacto/` | `/es/politica-de-privacidad/` | `/es/centro-de-conocimiento/` |
| it | `/it/chi-siamo/` | `/it/contatti/` | `/it/dimostrazioni/` | `/it/contatti/` | `/it/informativa-privacy/` | `/it/centro-risorse/` |
| ru | `/ru/o-nas/` | `/ru/kontakty/` | `/ru/demonstratsii/` | `/ru/kontakty/` | `/ru/politika-konfidentsialnosti/` | `/ru/baza-znaniy/` |

## Naujienos

| Senas adresas | Naujas adresas (LT) | Tipas |
|---|---|---|
| `/<kalba>/news/news/integracija-su-fleetmaster-sistema/` | `/lt/integracijos/` | 308 |
| `/<kalba>/news/news/reiso-ataskaita-…/` | `/lt/tms-sistema/finansai-ir-pelningumas/` | 308 |
| `/<kalba>/news/news/remontu-modulis-…/` | `/lt/tms-sistema/remontu-valdymas/` | 308 |
| `/<kalba>/news/news/tms-globe-sistema-papildyta-pirkimu-moduliu/` | `/lt/tms-sistema/finansai-ir-pelningumas/` | 308 |
| `/<kalba>/news/news/…-transporto-inovaciju-forume-2025-…/` | `/lt/ziniu-centras/` | 308 |
| `/<kalba>/news/news/tms-globe-tapo-transporto-inovaciju-asociacijos-nariu/` | `/lt/apie-mus/` | 308 |
| Kitos `/<kalba>/news/…` | Žinių centras ta kalba | 307 |

Senų puslapių tekstai išsaugoti `docs/senas-turinys/`.

## Adresai, kurių peradresuoti negalima

| Adresas | Kas tai | Ko reikia prieš paleidimą |
|---|---|---|
| `/lt/accounts/…` | Prisijungimas prie veikiančios TMS sistemos | Sistema dabar veikia tame pačiame domene. Prieš perjungiant domeną ją reikia perkelti į atskirą adresą (pvz., subdomeną) arba nukreipti šiuos kelius į seną serverį. Kitaip klientai negalės prisijungti |
| Kiti sistemos keliai (`/static/`, `/media/`, vidiniai langai, jungtys su GPS) | Veikianti sistema | Pilną sąrašą turi pateikti sistemos programuotojai |

## Patikra prieš paleidimą

1. Iš „Google Search Console“ paimti daugiausia parodymų turinčius adresus ir palyginti su šiuo sąrašu.
2. Patikrinti išorines nuorodas į tmsglobe.com.
3. Įjungus domeną, patikrinti visus senus adresus: vienas šuolis, galutinis atsakymas 200.
4. Pateikti `sitemap.xml` „Google Search Console“ ir „Bing Webmaster Tools“.
5. Mėnesį kas savaitę peržiūrėti 404 klaidas.
