# Integracija su TMS Globe sistema

Trumpas aprašas programuotojui. Svetainė yra atskira „Next.js“ programa: nesijungia prie sistemos duomenų bazės, neturi jos kodo ir nieko joje nekeičia. Toliau – vietos, kur ją reikės sujungti, ir ką dėl jų reikia sutarti. **Jokie sistemos API adresai čia neišgalvoti: kur nežinoma, parašyta „sutarti“.**

## Sąsajos

| Sąsaja | Dabar | Vieta kode | Ką reikia sutarti |
|---|---|---|---|
| Prisijungimas | Nuoroda į `https://tmsglobe.com/<kalba>/accounts/login/` | `externalLinks.login` faile `content/navigation.ts`; kalba – `localeInfo.login` faile `lib/i18n/config.ts` | Kuriuo adresu sistema veiks po domeno perjungimo. Anglų ir ukrainiečių prisijungimo puslapių sistemoje nėra, todėl atveriamas lietuviškas |
| 30 dienų bandomoji paskyra | Užklausos forma (`kind: "trial"`), paskyra automatiškai nekuriama | `lib/integrations/requests.ts` | Ar paskyrą kuria sistema per API, ar žmogus pagal užklausą; privalomi laukai; apsauga nuo pasikartojimų |
| Demonstracija | Užklausos forma (`kind: "demo"`) | ten pat | Kas gauna užklausą ir kaip suderinamas laikas |
| Nemokama konsultacija | Užklausos forma (`kind: "consultation"`), pasirenkamai kalendoriaus nuoroda | ten pat; `NEXT_PUBLIC_CONSULTATION_CALENDAR_URL` | Kalendoriaus adresas arba gavėjas |
| Poreikių aptarimas | Užklausos forma (`kind: "needs"`) | ten pat | Gavėjas |
| Analitika | Įvykiai skelbiami tik naršyklėje, niekur nesiunčiami | `lib/integrations/analytics.ts` | Įrankis ir lankytojo sutikimo tvarka |

## Užklausų perdavimas

Visos formos kviečia vieną funkciją `sendRequest(request, testMode)`. Ji gauna:

```ts
{
  kind: "trial" | "demo" | "consultation" | "needs",
  locale: "lt" | "en" | "de" | "pl" | "fr" | "es" | "it" | "ru" | "uk",
  page: string,            // puslapio adresas, kuriame užpildyta forma
  values: Record<FieldName, string>, // laukai aprašyti content/forms.ts
}
```

ir grąžina `"sent"`, `"test"` arba `"failed"`. Dizaino keisti nereikia: langas pats parodo atitinkamą pranešimą.

- **Bandomoji svetainė:** grąžinama `"test"`. Forma patikrinama, bet niekas nesiunčiama, ir lankytojui tai pasakoma.
- **`SITE_MODE=production` be prijungto siuntimo:** grąžinama `"failed"`, rodomas el. paštas ir telefonas. Sėkmė niekada neimituojama.

Siūloma seka prijungiant:

1. Sukurti serverio maršrutą šioje programoje, pvz., `app/api/uzklausa/route.ts`. Naršyklė sistemos adresų ir raktų nemato.
2. Maršrute dar kartą patikrinti laukus su `validateForm` iš `lib/forms.ts`, riboti užklausų dažnį, pridėti apsaugą nuo robotų.
3. Perduoti užklausą sutartu būdu. Sistemos kode jau yra `send_contact_us_email`; ar ją kviesti, turi patvirtinti programuotojas.
4. `sendRequest` iškviečia šį maršrutą ir grąžina `"sent"` tik gavusi sėkmingą atsakymą.
5. Naują išorinį formos tikslą, jei toks būtų, įrašyti į `Content-Security-Policy` faile `next.config.ts`.

## Analitikos įvykiai

`track()` naršyklėje paskelbia įvykį `tms:event`. Asmens duomenų juose nėra.

| `name` | Kada | Papildomai |
|---|---|---|
| `dialog_open` | Atvertas formos langas | `dialog` |
| `request_result` | Pateikta forma | `dialog`, `result` |
| `calculator_use` | Pakeista skaičiuoklės reikšmė | `field` |
| `video_play` | Paleistas vaizdo įrašas | `id` |
| `language_change` | Pasirinkta kita kalba | `to` |

```ts
window.addEventListener("tms:event", (event) => { /* analitikos įrankis, tik gavus sutikimą */ });
```

## Aplinkos kintamieji

| Kintamasis | Paskirtis | Slaptas |
|---|---|---|
| `SITE_MODE` | `production` įjungia indeksavimą ir išjungia slaptažodžio langą | Ne |
| `SITE_URL` | Oficialus adresas kanoninėms nuorodoms ir svetainės medžiui | Ne |
| `SITE_PASSWORD` | Bandomosios svetainės slaptažodis | **Taip** |
| `NEXT_PUBLIC_CONSULTATION_CALENDAR_URL` | Rezervavimo kalendorius, matomas naršyklėje | Ne |

Sistemos raktai, kai jų prireiks, laikomi tik aplinkos kintamuosiuose be `NEXT_PUBLIC_` ir naudojami tik serverio maršrutuose.

## Vienas domenas su sistema

Sistema dabar veikia tame pačiame `tmsglobe.com` domene (`/lt/accounts/…`, `/static/`, `/media/`, GPS jungtys). Prieš perjungiant domeną reikia pasirinkti:

1. sistema perkeliama į atskirą subdomeną, o svetainė lieka pagrindiniame domene; arba
2. tarpinis serveris sistemos kelius siunčia į sistemą, o visus kitus – į svetainę.

Svetainė užima tik `/<kalba>/…` puslapius iš `sitemap.xml`, `/_next/`, `/images/`, `/prieiga/`, `/robots.txt` ir `/sitemap.xml`. Kelių `/<kalba>/accounts/` ji nenaudoja ir neperadresuoja.

## Perkeliant puslapius į sistemos „Django“ šablonus

Jei nuspręsite svetainės nelaikyti atskirai: tekstai yra `content/` duomenų failuose, vertimai – paprasti JSON (`lietuviškas tekstas → vertimas`, tas pats principas kaip gettext), spalvos ir tarpai – `app/globals.css`, kainos formulė – `lib/pricing.ts`. Interaktyvius vaizdus (`components/scene/`) paprasčiau palikti „React“ komponentais.
