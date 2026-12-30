# SEO perkėlimo planas

Tikslas – kad pakeitus svetainę „Google“ rastų naujus puslapius, o senos nuorodos nenutrūktų. Visų senų adresų sąrašas – `Seni-adresai.xlsx` perdavimo pakete, taisyklės – `lib/redirects.ts`.

## Kas keičiasi

| | Sena svetainė | Nauja svetainė |
|---|---|---|
| Domenas | tmsglobe.com | Tas pats |
| Kalbos | 8, anglų be prefikso | 9 (pridėta ukrainiečių), anglų – `/en/` |
| Puslapiai | 6 puslapių tipai ir naujienos | 29 puslapiai kiekviena kalba, iš viso 261 |
| Kanoninės nuorodos, kalbų ryšiai (hreflang) | Nebuvo | Yra kiekviename puslapyje |
| `sitemap.xml` | Nėra | Yra, 261 adresas |
| `robots.txt` | Tuščias atsakymas | Leidžia indeksuoti, nurodo `sitemap.xml` |

## Prieš paleidimą

1. „Google Search Console“: patvirtinti prieigą, atsisiųsti paskutinių 12 mėnesių puslapius ir užklausas. Tai atskaitos taškas; dabar šių duomenų neturime.
2. Palyginti tuos adresus su `Seni-adresai.xlsx`. Jei yra trūkstamų, papildyti `lib/redirects.ts`.
3. „Search Console“ nuorodų ataskaitoje pažiūrėti, į kuriuos puslapius rodo kitos svetainės.
4. `dev.tmsglobe.com` uždrausti indeksuoti (`deploy/README.md`).
5. Patvirtinti kainas, privatumo politiką ir vertimus: juos paieškos sistemos įsimins pirmus.

## Paleidimo dieną

1. `node deploy/check.mjs https://tmsglobe.com --compare before.json`: tikrina visus puslapius ir kiekvieną peradresavimą.
2. Pateikti `https://tmsglobe.com/sitemap.xml` „Google Search Console“ ir „Bing Webmaster Tools“.
3. „Search Console“ adreso patikra: `/lt/`, `/en/`, `/lt/kainodara/`, `/lt/tms-sistema/`.
4. Pakeisti nuorodas ten, kur jas valdome patys: „LinkedIn“, „YouTube“, el. laiškų parašai, asociacijos puslapis.

## Po paleidimo

| Kada | Ką žiūrėti | Kada sunerimti |
|---|---|---|
| Kasdien pirmą savaitę | 404 klaidos nginx žurnale ir „Search Console“ | Kartojasi tas pats senas adresas – pridėti peradresavimą |
| Kas savaitę 2 mėnesius | Indeksuotų puslapių skaičius, parodymai, paspaudimai pagal kalbas | Po 4 savaičių parodymų gerokai mažiau nei prieš paleidimą |
| Po 3 mėnesių | Kurie puslapiai atveda užklausų | Tobulinti tik tuos, kuriuos žmonės randa |

Pirmomis savaitėmis svyravimai įprasti. Peradresavimus laikyti bent metus, geriausia – neribotai.

## Ko nežinome

- Kiek lankytojų ateina iš paieškos ir kuriais adresais: reikia „Search Console“ prieigos.
- Ar yra senų puslapių, į kuriuos svetainėje nebeveda nuorodos. Tokie dabar atvertų sistemos 404 puslapį.
- Angliški senosios svetainės adresai iki šiol buvo be prefikso; jų pozicijos turi persikelti į `/en/`, tai gali užtrukti ilgiau nei kitoms kalboms.
