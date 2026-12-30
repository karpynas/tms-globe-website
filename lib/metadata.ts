import type { Metadata } from "next";
import type { PageMeta } from "@/content/types";
import { type Locale, localeInfo, locales } from "./i18n/config";
import { localizePath } from "./i18n/routes";
import { isArticle } from "./pages";
import { isProduction, siteUrl } from "./site";

/** Visoms kalboms bendri nustatymai. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "TMS Globe",
  robots: isProduction
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
  formatDetection: { telephone: false },
};

/** Atitinkami puslapiai kitomis kalbomis (hreflang). Kitakalbiams lankytojams siūloma anglų versija. */
export const alternates = (source: string) => ({
  ...Object.fromEntries(locales.map((locale) => [locale, localizePath(source, locale)])),
  "x-default": localizePath(source, "en"),
});

export function buildMetadata({ path, title, description }: PageMeta, source: string, locale: Locale): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: alternates(source) },
    openGraph: {
      type: isArticle(source) ? "article" : "website",
      locale: localeInfo[locale].openGraph,
      alternateLocale: locales.filter((item) => item !== locale).map((item) => localeInfo[item].openGraph),
      siteName: "TMS Globe",
      url: path,
      title,
      description,
      images: [{ url: "/og-tms-globe.png", width: 1200, height: 630, alt: "TMS Globe" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-tms-globe.png"] },
  };
}
