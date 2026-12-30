# TMS Globe svetainė

Vieša TMS Globe svetainė: „Next.js“ (App Router), „TypeScript“, CSS moduliai. 29 puslapiai 9 kalbomis (lt, en, de, pl, fr, es, it, ru, uk) sugeneruojami iš anksto.

## Paleidimas

```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run release    # oficiali versija: aplankas release/ (Node.js 22.15 ar naujesnė)
```

## Tikrinimas

```
npm run typecheck
npm run lint
npm run i18n       # ar netrūksta vertimų
npm test           # naršyklės testai; pirma reikia npm run build
```

## Kur kas yra

| Vieta | Kas ten |
|---|---|
| `content/pages/` | Puslapių tekstai ir sekcijų tvarka, po vieną failą puslapiui |
| `content/navigation.ts` | Meniu, poraštė, kontaktai |
| `content/forms.ts` | Formų laukai ir pranešimai |
| `components/sections/` | Bendros sekcijos (lentelės, kortelės, žingsniai ir kt.) |
| `components/home/` | Pagrindinio puslapio blokai |
| `app/globals.css` | Dizaino parametrai: spalvos, dydžiai, tarpai |
| `lib/pricing.ts` | Tarifai, minimali kaina ir kainos formulė (viena vieta visoms kalboms) |
| `content/translations/` | Vertimai: po vieną failą kalbai |
| `lib/i18n/` | Kalbų sąrašas, adresai kiekviena kalba, vertimo funkcijos |
| `lib/integrations/` | Užklausų perdavimas ir analitikos įvykiai |
| `components/scene/` | Judantys sistemos vaizdai |
| `lib/redirects.ts` | Senų adresų peradresavimas |
| `deploy/` | Oficialios versijos diegimas: nginx taisyklės, vietinė patikra, instrukcija |
| `docs/` | Integracijos aprašas, architektūros sprendimai ir prielaidos (`architecture.md`), 30 dienų registracijos projektas (`trial-signup-design.md`), SEO ir peradresavimo planai, vertimų žodynas, oficialaus paleidimo sąrašas, senos svetainės tekstai |

## Naujas straipsnis ar puslapis

1. Sukurkite failą `content/pages/` pagal esamą pavyzdį.
2. Įtraukite jį į `lib/pages.ts`.
3. Straipsnį pridėkite ir į sąrašą `content/pages/ziniu-centras.ts`.

4. Adresą kitomis kalbomis įrašykite `lib/i18n/routes.ts`, o trūkstamus vertimus parodys `npm run i18n`.

Adresas, SEO duomenys, svetainės medis ir struktūrizuoti duomenys sukuriami automatiškai.

## Kalbos

Tekstai rašomi lietuviškai. Lietuviškas tekstas yra ir vertimo raktas: `content/translations/de.json` jam priskiria vokišką tekstą. Puslapių kopijų kitomis kalbomis nėra.

- Pakeitus lietuvišką tekstą, senas vertimas nebetinka: `npm run i18n` parodys, ką reikia išversti, `npm run i18n -- --clean` pašalins nebenaudojamus.
- Neišverstas tekstas rodomas lietuviškai, o testas `tests/i18n.spec.ts` apie tai praneša.
- Komponentuose tekstas žymimas `t("…")`, turinio failuose verčiamas automatiškai.
- Kainos tekstuose rašomos `{truck}`, `{order}`, `{minimum}`: reikšmės imamos iš `lib/pricing.ts`.
- Nauja kalba: įrašas `lib/i18n/config.ts`, adresai `lib/i18n/routes.ts`, naujas vertimų failas ir jo importas `lib/i18n/server.ts`.
- Terminai – `docs/vertimu-zodynas.md`.

## Režimai

Numatytasis režimas – bandomasis: svetainė uždaryta slaptažodžiu, neindeksuojama, formos duomenų niekur nesiunčia. Oficialus paleidimas aprašytas `docs/oficialus-paleidimas.md`.

## Diegimas

Oficiali versija – `deploy/README.md`. Bandomoji: kiekvienas pakeitimas `main` šakoje automatiškai įdiegiamas į https://tms-globe-website.vercel.app. Kitų šakų pakeitimai gauna atskirą peržiūros adresą. Slaptažodis saugomas „Vercel“ aplinkos kintamajame `SITE_PASSWORD`.
