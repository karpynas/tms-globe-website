import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { localizePath } from "@/lib/i18n/routes";
import { alternates } from "@/lib/metadata";
import { allPages } from "@/lib/pages";
import { absoluteUrl, isProduction } from "@/lib/site";

/** Reikalinga oficialiai versijai iš failų. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProduction) return [];
  return allPages.flatMap(({ path }) => {
    const languages = Object.fromEntries(Object.entries(alternates(path)).map(([locale, url]) => [locale, absoluteUrl(url)]));
    return locales.map((locale) => ({ url: absoluteUrl(localizePath(path, locale)), alternates: { languages } }));
  });
}
