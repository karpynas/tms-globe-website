# Integracija su TMS Globe sistema

Svetainė yra atskiras projektas: nesijungia prie sistemos duomenų bazės ir neturi jos kodo. Oficialioje versijoje ji – paprasti failai, kuriuos tame pačiame `tmsglobe.com` domene rodo nginx. Diegimas aprašytas `deploy/README.md`.

## Vieno domeno taisyklė

Jei adresas turi svetainės failą, rodomas failas. Visi kiti adresai perduodami sistemai, kaip iki šiol: `/accounts/`, `/dashboard/`, `/api/`, `/o/`, `/mcp`, `/static/`, `/media/` ir kiti. Svetainė užima tik `/<kalba>/…` puslapius iš `sitemap.xml`, `/_next/`, `/images/`, kelis ikonėlių failus, `/robots.txt` ir `/sitemap.xml`.

**Nekurkite svetainėje puslapių, kurių antroji adreso dalis yra `accounts`, `dashboard`, `invoices`, `orders`, `trips`, `news`, `i18n` ar `jsi18n`:** jie uždengtų sistemos langus. `/api/` taip pat priklauso sistemai.

Kadangi domenas bendras, į svetainę nedėkite trečiųjų šalių programinio kodo be sistemos programuotojų sutikimo: jis veiktų tame pačiame domene kaip ir prisijungę klientai.

## Sąsajos

| Sąsaja | Kaip veikia | Vieta kode |
|---|---|---|
| Prisijungimas | Nuoroda į sistemos `/<kalba>/accounts/login/`. Anglų kalba sistemoje be prefikso, ukrainiečių nėra, todėl joms atveriama `/accounts/login/` | `content/navigation.ts`, `lib/i18n/config.ts` |
| Bandomoji paskyra, demonstracija, konsultacija, poreikių aptarimas | Užklausa sistemai, sistema išsiunčia el. laišką. Paskyra automatiškai nekuriama | `lib/integrations/requests.ts` |
| Analitika | Įvykiai skelbiami tik naršyklėje, niekur nesiunčiami | `lib/integrations/analytics.ts` |

## Užklausos

`POST /api/v1/website/requests/`, JSON. Sistemos pusė – programėlė `src/apps/website` (`docs/llm/analyze/website.md` sistemos projekte).

```ts
{
  kind: "trial" | "demo" | "consultation" | "needs",
  locale: "lt" | "en" | "de" | "pl" | "fr" | "es" | "it" | "ru" | "uk",
  page: string,      // puslapis, kuriame užpildyta forma
  company: string,   // toliau – laukai iš content/forms.ts
  name?, contact?, email?, phone?, country?, trucks?, message?: string,
  extra: "",         // paslėptas laukas robotams, turi likti tuščias
}
```

- Svetainė parodo sėkmę tik gavusi `201`. Bet koks kitas atsakymas ar dingęs ryšys – pranešimas „Nepavyko išsiųsti“ su kontaktais.
- Šalis ir vilkikų skaičius siunčiami lietuviškai, kad ir kokia kalba užpildyta forma.
- Bandomojoje svetainėje niekas nesiunčiama, ir lankytojui tai pasakoma.
- Naują formos lauką reikia pridėti abiejose vietose: `content/forms.ts` ir sistemos `WebsiteRequestSerializer`. Pirmiausia diegiama sistema.

## Analitikos įvykiai

`track()` naršyklėje paskelbia įvykį `tms:event`. Asmens duomenų juose nėra.

| `name` | Kada | Papildomai |
|---|---|---|
| `dialog_open` | Atvertas formos langas | `dialog` |
| `request_result` | Pateikta forma | `dialog`, `result` |
| `calculator_use` | Pakeista skaičiuoklės reikšmė | `field` |
| `video_play` | Paleistas vaizdo įrašas | `id` |
| `language_change` | Pasirinkta kita kalba | `to` |

## Aplinkos kintamieji

| Kintamasis | Paskirtis | Slaptas |
|---|---|---|
| `SITE_MODE` | `production` – oficiali versija. Nustato `npm run release` | Ne |
| `SITE_URL` | Oficialus adresas kanoninėms nuorodoms. `npm run release` naudoja `https://tmsglobe.com` | Ne |
| `NEXT_PUBLIC_SYSTEM_URL` | Sistemos adresas. Oficialioje versijoje tuščias (tas pats domenas) | Ne |
| `SITE_PASSWORD` | Bandomosios svetainės slaptažodis, tik „Vercel“ | **Taip** |
| `NEXT_PUBLIC_CONSULTATION_CALENDAR_URL` | Rezervavimo kalendorius, matomas naršyklėje | Ne |
