import { Onest, Outfit } from "next/font/google";
import { localeInfo, type Locale } from "./i18n/config";

const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-outfit" });
/** „Outfit“ neturi kirilicos, todėl rusų ir ukrainiečių kalboms naudojamas artimas geometrinis šriftas. */
const onest = Onest({ subsets: ["cyrillic", "latin"], weight: ["400", "500", "600"], variable: "--font-outfit", preload: false });

export const fontClass = (locale: Locale) => (localeInfo[locale].cyrillic ? onest.variable : outfit.variable);
