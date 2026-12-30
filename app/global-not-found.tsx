import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFound } from "@/components/sections/NotFound";
import { defaultLocale } from "@/lib/i18n/config";
import { siteMetadata } from "@/lib/metadata";

export const metadata: Metadata = { ...siteMetadata, title: "Puslapis nerastas | TMS Globe" };

/** Adresai be žinomos kalbos dalies, pavyzdžiui, /nera/. */
export default function GlobalNotFound() {
  return (
    <SiteShell locale={defaultLocale}>
      <NotFound />
    </SiteShell>
  );
}
