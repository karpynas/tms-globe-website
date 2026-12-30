/** Svetainės kalbos. Nauja kalba: įrašas čia, adresai lib/i18n/routes.ts ir failas content/translations/<kalba>.json. */
export const locales = ["lt", "en", "de", "pl", "fr", "es", "it", "ru", "uk"] as const;
export type Locale = (typeof locales)[number];

/** Turinys rašomas lietuviškai, kitos kalbos imamos iš vertimų failų. */
export const defaultLocale: Locale = "lt";

type LocaleInfo = {
  name: string;
  /** Trumpinys kalbų meniu. */
  short: string;
  openGraph: string;
  /** Kalbos dalis TMS sistemos adresuose. Anglų kalba ten be prefikso, ukrainiečių nėra, todėl atveriama angliška. */
  login: string;
  /** Ar kalbų meniu rodoma šalies vėliavėlė. Rusų kalbai – neutralus gaublys. */
  flag: boolean;
  /** „Outfit“ šriftas neturi kirilicos. */
  cyrillic?: boolean;
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  lt: { name: "Lietuvių", short: "LT", openGraph: "lt_LT", login: "lt", flag: true },
  en: { name: "English", short: "EN", openGraph: "en_GB", login: "", flag: true },
  de: { name: "Deutsch", short: "DE", openGraph: "de_DE", login: "de", flag: true },
  pl: { name: "Polski", short: "PL", openGraph: "pl_PL", login: "pl", flag: true },
  fr: { name: "Français", short: "FR", openGraph: "fr_FR", login: "fr", flag: true },
  es: { name: "Español", short: "ES", openGraph: "es_ES", login: "es", flag: true },
  it: { name: "Italiano", short: "IT", openGraph: "it_IT", login: "it", flag: true },
  ru: { name: "Русский", short: "RU", openGraph: "ru_RU", login: "ru", flag: false, cyrillic: true },
  uk: { name: "Українська", short: "UA", openGraph: "uk_UA", login: "", flag: true, cyrillic: true },
};

export const isLocale = (value: string | undefined): value is Locale => locales.includes(value as Locale);
export const localeOf = (path: string): Locale => {
  const first = path.split("/")[1];
  return isLocale(first) ? first : defaultLocale;
};

/** Užklausos antraštė, kuria proxy.trial.ts perduoda adresą 404 puslapiui. */
export const LOCALE_HEADER = "x-tms-kalba";
