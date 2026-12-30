import { priceTokens } from "@/lib/pricing";
import { defaultLocale, localeInfo, type Locale } from "./config";
import { localizePath } from "./routes";

/** Vertimai: lietuviškas tekstas → tos kalbos tekstas (tas pats principas kaip „Django“ gettext failuose). */
export type Messages = Record<string, string>;
export type Translate = (text: string, params?: Record<string, string | number>) => string;

/** Laukai, kuriuose laikomi ne tekstai, o techninės reikšmės. Jų neverčiame ir vertimo jiems nereikalaujame. */
export const technicalKeys = new Set([
  "src", "id", "icon", "kind", "type", "tone", "variant", "dialog", "size", "marker", "side", "published", "validate",
  "autoComplete", "initials", "color", "href", "picks", "path",
]);

const fill = (text: string, params: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));

/** TMS sistemos adresas. Oficialioje versijoje tuščias: sistema veikia tame pačiame domene. */
const systemUrl = process.env.NEXT_PUBLIC_SYSTEM_URL ?? "https://tmsglobe.com";
const systemPrefix = "https://tmsglobe.com/lt/";

function localizeHref(href: string, locale: Locale) {
  if (!href.startsWith(systemPrefix)) return localizePath(href, locale);
  const { login } = localeInfo[locale];
  return `${systemUrl}/${login && `${login}/`}${href.slice(systemPrefix.length)}`;
}

export function createI18n(locale: Locale, messages: Messages) {
  const prices = priceTokens(locale);
  /** Neturint vertimo rodomas lietuviškas tekstas, o tests/i18n.spec.ts apie tai praneša. */
  const t: Translate = (text, params) => {
    const translated = locale === defaultLocale ? text : (messages[text] ?? text);
    return translated.includes("{") ? fill(translated, { ...prices, ...params }) : translated;
  };
  /** Išverčia visą turinio objektą: tekstus, nuorodas ir tarifų reikšmes. */
  const content = <Value>(value: Value, key = ""): Value => {
    if (typeof value === "string") {
      if (key === "href" || key === "path") return localizeHref(value, locale) as Value;
      return (technicalKeys.has(key) ? value : t(value)) as Value;
    }
    if (Array.isArray(value)) return value.map((item) => content(item, key)) as Value;
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, content(item, name)])) as Value;
    }
    return value;
  };
  return { locale, t, content, path: (path: string) => localizeHref(path, locale) };
}
export type I18n = ReturnType<typeof createI18n>;
