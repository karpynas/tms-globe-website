type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * Senų tmsglobe.com adresų peradresavimas. Planas ir pagrindimas – docs/peradresavimo-planas.md
 * Nuolatinis (308) – kai naujas puslapis atitinka seną; laikinas (307) – kitos kalbos, kol nėra jų vertimų.
 */
const lithuanian: [from: string, to: string][] = [
  ["/lt/about-us", "/lt/apie-mus/"],
  ["/lt/contacts", "/lt/kontaktai/"],
  ["/lt/introduction", "/lt/demonstracijos/"],
  ["/lt/request-demo", "/lt/kontaktai/"],
  ["/lt/news", "/lt/ziniu-centras/"],
  ["/lt/news/news/integracija-su-fleetmaster-sistema", "/lt/integracijos/"],
  [
    "/lt/news/news/reiso-ataskaita-ilgai-lauktas-ir-svarbus-tms-globe-atnaujinimas",
    "/lt/tms-sistema/finansai-ir-pelningumas/",
  ],
  ["/lt/news/news/remontu-modulis-naujas-funkcionalumas-is-tms-globe", "/lt/tms-sistema/remontu-valdymas/"],
  ["/lt/news/news/tms-globe-sistema-papildyta-pirkimu-moduliu", "/lt/tms-sistema/finansai-ir-pelningumas/"],
  [
    "/lt/news/news/tms-globe-dalyvaus-transporto-inovaciju-forume-2025-susitikime-stende-nr-07",
    "/lt/ziniu-centras/",
  ],
  ["/lt/news/news/tms-globe-tapo-transporto-inovaciju-asociacijos-nariu", "/lt/apie-mus/"],
];

const otherLanguages: [from: string, to: string][] = [
  ["/about-us", "/lt/apie-mus/"],
  ["/contacts", "/lt/kontaktai/"],
  ["/introduction", "/lt/demonstracijos/"],
  ["/request-demo", "/lt/kontaktai/"],
  ["/news/:path*", "/lt/ziniu-centras/"],
  ["", "/lt/"],
];

export const legacyRedirects: Redirect[] = [
  ...lithuanian.map(([source, destination]) => ({ source, destination, permanent: true })),
  ...otherLanguages.map(([source, destination]) => ({
    source: `/:lang(en|de|pl|fr|es|it|ru)${source}`,
    destination,
    permanent: false,
  })),
];
