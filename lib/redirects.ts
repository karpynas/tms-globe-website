import type { Locale } from "./i18n/config";
import { localizePath } from "./i18n/routes";

type Redirect = { source: string; destination: string; permanent: boolean };

/** Senosios svetainės kalbos. Anglų kalba buvo meniu, bet puslapiai neveikė; ukrainiečių nebuvo. */
const legacyLocales: Locale[] = ["lt", "en", "de", "pl", "fr", "es", "it", "ru"];

/**
 * Senų tmsglobe.com adresų peradresavimas. Planas ir pagrindimas – docs/peradresavimo-planas.md
 * Senieji adresai visomis kalbomis vienodi, skiriasi tik kalbos dalis; tikslas – tas pats puslapis ta kalba.
 */
const pages: [from: string, to: string][] = [
  ["about-us", "/lt/apie-mus/"],
  ["contacts", "/lt/kontaktai/"],
  ["introduction", "/lt/demonstracijos/"],
  ["request-demo", "/lt/kontaktai/"],
  ["privacy-policy", "/lt/privatumo-politika/"],
  ["news", "/lt/ziniu-centras/"],
];
/** Atskiros naujienos: žinomi tik lietuviški jų adresai. */
const news: [from: string, to: string][] = [
  ["integracija-su-fleetmaster-sistema", "/lt/integracijos/"],
  ["reiso-ataskaita-ilgai-lauktas-ir-svarbus-tms-globe-atnaujinimas", "/lt/tms-sistema/finansai-ir-pelningumas/"],
  ["remontu-modulis-naujas-funkcionalumas-is-tms-globe", "/lt/tms-sistema/remontu-valdymas/"],
  ["tms-globe-sistema-papildyta-pirkimu-moduliu", "/lt/tms-sistema/finansai-ir-pelningumas/"],
  ["tms-globe-dalyvaus-transporto-inovaciju-forume-2025-susitikime-stende-nr-07", "/lt/ziniu-centras/"],
  ["tms-globe-tapo-transporto-inovaciju-asociacijos-nariu", "/lt/apie-mus/"],
];

export const legacyRedirects: Redirect[] = legacyLocales.flatMap((locale) => [
  ...pages.map(([from, to]) => ({ source: `/${locale}/${from}`, destination: localizePath(to, locale), permanent: true })),
  ...news.map(([from, to]) => ({ source: `/${locale}/news/news/${from}`, destination: localizePath(to, locale), permanent: true })),
  // Kitos naujienos veda į žinių centrą; laikinai, nes tikslaus atitikmens gali atsirasti vėliau.
  { source: `/${locale}/news/:path+`, destination: localizePath("/lt/ziniu-centras/", locale), permanent: false },
]).filter(({ source, destination }) => `${source}/` !== destination);

/** Ta pati lentelė nginx „map“ formatu (deploy/nginx/). Sistemoje anglų kalba yra be prefikso, todėl pridedami ir tokie adresai. */
export function nginxRedirects(): string {
  const exact = legacyRedirects.filter(({ source }) => !source.includes(":"));
  const lines = legacyLocales.flatMap((locale) => {
    const own = exact.filter(({ source }) => source.startsWith(`/${locale}/`));
    const bare = locale !== "en" ? [] : [
      ...pages.map(([from, to]) => [`/${from}`, localizePath(to, "en")]),
      ...news.map(([from, to]) => [`/news/news/${from}`, localizePath(to, "en")]),
    ];
    const other = localizePath("/lt/ziniu-centras/", locale);
    return [
      ...[...own.map(({ source, destination }) => [source, destination]), ...bare].map(([from, to]) => `~^${from}/?$ ${to};`),
      `~^/${locale}/news/ ${other};`,
      ...(locale === "en" ? [`~^/news/ ${other};`] : []),
    ];
  });
  return ["# Sugeneruota: npm run release (lib/redirects.ts). Ranka nekeisti.", ...lines, ""].join("\n");
}
