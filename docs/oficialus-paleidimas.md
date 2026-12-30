# Oficialus paleidimas

Abi versijos naudoja tą patį kodą.

| | Bandomoji | Oficiali |
|---|---|---|
| Kur | „Vercel“, atnaujinama įkėlus `main` | TMS Globe serveris, šalia sistemos |
| Kaip surenkama | `npm run build` | `npm run release` → aplankas `release/` |
| Slaptažodis | Yra (`SITE_PASSWORD`) | **Nėra**, jo kodas į failus nepatenka |
| Paieškos sistemos | Uždrausta | Leista |
| Formos | Nieko nesiunčia | Siunčia sistemai |
| Antraštės, peradresavimai | `next.config.ts` | `deploy/nginx/` |

Failai `*.trial.ts(x)` naudojami tik bandomojoje versijoje. Diegimas, patikra ir grįžimas atgal – `deploy/README.md`.

## Ko dar reikia prieš paleidžiant

- [x] Užklausų gavėjas: visos formos, tarp jų ir 30 dienų, eina į tą patį el. paštą kaip senosios (sistemos nustatymas `DEFAULT_EMAIL`).
- [ ] Privatumo politikos ir slapukų tekstas: perkeltas iš tmsglobe.com, jį turi patvirtinti įmonė.
- [ ] Gimtakalbių peržiūra: vertimai atlikti pagal `vertimu-zodynas.md`, bet jų dar neskaitė transporto specialistai.
- [ ] Patvirtinti minimali mėnesio kaina ir PVM taikymas `lib/pricing.ts`.
- [ ] Lankytojų statistikos įrankis ir jo įjungimas tik gavus sutikimą (galima vėliau).
