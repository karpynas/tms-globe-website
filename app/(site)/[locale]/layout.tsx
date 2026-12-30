import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell, siteViewport } from "@/components/layout/SiteShell";
import { isLocale, locales } from "@/lib/i18n/config";
import { siteMetadata } from "@/lib/metadata";

export const metadata: Metadata = siteMetadata;
export const viewport = siteViewport;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
