import "server-only";
import de from "@/content/translations/de.json";
import en from "@/content/translations/en.json";
import es from "@/content/translations/es.json";
import fr from "@/content/translations/fr.json";
import it from "@/content/translations/it.json";
import keys from "@/content/translations/keys.json";
import pl from "@/content/translations/pl.json";
import ru from "@/content/translations/ru.json";
import uk from "@/content/translations/uk.json";
import { defaultLocale, type Locale } from "./config";
import { createI18n, type Messages } from "./core";

const messages: Record<Locale, Messages> = { lt: {}, en, de, pl, fr, es, it, ru, uk };

export const getI18n = (locale: Locale) => createI18n(locale, messages[locale]);

/**
 * Vertimai naršyklei: tik tie tekstai, kurių reikia bendriems komponentams („ui“) arba konkretiems vaizdams.
 * Sąrašą keys.json sudaro scripts/i18n.mjs.
 */
export function clientMessages(locale: Locale, groups: string[]): Messages {
  if (locale === defaultLocale) return {};
  const wanted = groups.flatMap((group) => (keys.client as Record<string, string[]>)[group] ?? []);
  return Object.fromEntries(wanted.flatMap((key) => (key in messages[locale] ? [[key, messages[locale][key]]] : [])));
}
