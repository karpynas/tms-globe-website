import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFound } from "@/components/sections/NotFound";
import { defaultLocale, LOCALE_HEADER, localeOf } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { siteMetadata } from "@/lib/metadata";
import { isProduction } from "@/lib/site";

/**
 * Kalbą pagal adresą nurodo proxy.trial.ts: /de/nera/ rodomas vokiškai, adresas be kalbos – lietuviškai.
 * Oficialioje versijoje serverio nėra, todėl 404 puslapis vienas.
 */
const currentLocale = async () => (isProduction ? defaultLocale : localeOf((await headers()).get(LOCALE_HEADER) ?? ""));

export async function generateMetadata(): Promise<Metadata> {
  const { t } = getI18n(await currentLocale());
  return { ...siteMetadata, title: t("Puslapis nerastas | TMS Globe"), robots: { index: false } };
}

export default async function GlobalNotFound() {
  return (
    <SiteShell locale={await currentLocale()}>
      <NotFound />
    </SiteShell>
  );
}
