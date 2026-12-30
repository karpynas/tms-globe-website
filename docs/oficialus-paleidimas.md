# Oficialaus paleidimo konfigūracija

Bandomoji ir oficiali versija naudoja tą patį kodą. Skiriasi tik aplinkos kintamieji.

| Kintamasis | Bandomoji | Oficiali |
|---|---|---|
| `SITE_MODE` | nenustatytas | `production` |
| `SITE_URL` | nenustatytas | `https://tmsglobe.com` |
| `SITE_PASSWORD` | bendras slaptažodis | pašalinti |

`SITE_MODE=production` įjungia indeksavimą, `sitemap.xml`, `robots.txt` leidimą ir teisingas kanonines nuorodas, o slaptažodžio langą išjungia. Po pakeitimo svetainę reikia įdiegti iš naujo.

## Ko dar reikia prieš perjungiant

- [ ] Formų siuntimas, žr. `integracija.md`. Dabar formos veikia tik bandomuoju režimu; oficialiame režime be siuntimo jos parodo klaidą ir kontaktus.
- [ ] Privatumo politikos ir slapukų tekstas: perkeltas iš tmsglobe.com, jį turi patvirtinti įmonė.
- [ ] TMS sistemos prisijungimo adresas, žr. `peradresavimo-planas.md`.
- [ ] Gimtakalbių peržiūra: vertimai atlikti pagal `vertimu-zodynas.md`, bet jų dar neskaitė transporto specialistai.
- [ ] Patvirtinti minimali mėnesio kaina ir PVM taikymas `lib/pricing.ts`.
- [ ] Lankytojų statistikos įrankis ir jo įjungimas tik gavus sutikimą.
- [ ] „Vercel“ planas komercinei svetainei: nemokamas „Hobby“ planas skirtas nekomerciniam naudojimui.
- [ ] Domenas prijungiamas paskutinis.
