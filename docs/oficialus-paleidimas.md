# Oficialaus paleidimo konfigūracija

Bandomoji ir oficiali versija naudoja tą patį kodą. Skiriasi tik aplinkos kintamieji.

| Kintamasis | Bandomoji | Oficiali |
|---|---|---|
| `SITE_MODE` | nenustatytas | `production` |
| `SITE_URL` | nenustatytas | `https://tmsglobe.com` |
| `SITE_PASSWORD` | bendras slaptažodis | pašalinti |

`SITE_MODE=production` įjungia indeksavimą, `sitemap.xml`, `robots.txt` leidimą ir teisingas kanonines nuorodas, o slaptažodžio langą išjungia. Po pakeitimo svetainę reikia įdiegti iš naujo.

## Ko dar reikia prieš perjungiant

- [ ] Formų siuntimas. Dabar formos veikia tik bandomuoju režimu; oficialiame režime be siuntimo jos parodo klaidą ir kontaktus. Vieta kode – `lib/forms.ts`, funkcija `submitForm`.
- [ ] Privatumo politikos ir slapukų puslapiai su patvirtintu tekstu.
- [ ] TMS sistemos prisijungimo perkėlimas, žr. `peradresavimo-planas.md`.
- [ ] Sprendimas dėl kitų kalbų ir „Kita kalba“ lango teksto (jame minimas prototipas).
- [ ] Patvirtinti tarifai `lib/pricing.ts`.
- [ ] Lankytojų statistikos įrankis ir jo įjungimas tik gavus sutikimą.
- [ ] „Vercel“ planas komercinei svetainei: nemokamas „Hobby“ planas skirtas nekomerciniam naudojimui.
- [ ] Domenas prijungiamas paskutinis.
