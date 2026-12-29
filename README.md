# TMS Globe svetainė

Vieša TMS Globe svetainė: „Next.js“ (App Router), „TypeScript“, CSS moduliai. Visi 26 puslapiai sugeneruojami iš anksto.

## Paleidimas

```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Tikrinimas

```
npm run typecheck
npm run lint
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
| `lib/pricing.ts` | Skaičiuoklės tarifai (preliminarūs) |
| `lib/redirects.ts` | Senų adresų peradresavimas |
| `docs/` | Peradresavimo planas, oficialaus paleidimo sąrašas, senos svetainės tekstai |

## Naujas straipsnis ar puslapis

1. Sukurkite failą `content/pages/` pagal esamą pavyzdį.
2. Įtraukite jį į `lib/pages.ts`.
3. Straipsnį pridėkite ir į sąrašą `content/pages/ziniu-centras.ts`.

Adresas, SEO duomenys, svetainės medis ir struktūrizuoti duomenys sukuriami automatiškai.

## Režimai

Numatytasis režimas – bandomasis: svetainė uždaryta slaptažodžiu, neindeksuojama, formos duomenų niekur nesiunčia. Oficialus paleidimas aprašytas `docs/oficialus-paleidimas.md`.

## Diegimas

Kiekvienas pakeitimas `main` šakoje automatiškai įdiegiamas į https://tms-globe-website.vercel.app. Kitų šakų pakeitimai gauna atskirą peržiūros adresą. Slaptažodis saugomas „Vercel“ aplinkos kintamajame `SITE_PASSWORD`.
