import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home/Home";
import { PageSections } from "@/components/sections/PageSections";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Section } from "@/content/types";
import { homeMeta } from "@/content/pages/home";
import { I18nProvider } from "@/lib/i18n/client";
import { isLocale, locales } from "@/lib/i18n/config";
import { localizePath, sourcePath } from "@/lib/i18n/routes";
import { homeScenes, scenesOf } from "@/lib/i18n/scenes";
import { clientMessages, getI18n } from "@/lib/i18n/server";
import { structuredData } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { allPages, findPage } from "@/lib/pages";

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    allPages.map(({ path }) => ({ locale, slug: localizePath(path, locale).split("/").filter(Boolean).slice(1) })),
  );

/** Puslapis pagal adresą: tinka tik tas adresas, kuris priklauso būtent tai kalbai. */
async function resolve(params: Props["params"]) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale)) return null;
  const path = `/${[locale, ...slug].join("/")}/`;
  const source = sourcePath(path);
  const page = source === homeMeta.path ? homeMeta : findPage(source);
  if (!page || localizePath(source, locale) !== path) return null;
  const i18n = getI18n(locale);
  return { i18n, source, page: i18n.content(page) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await resolve(params);
  return found ? buildMetadata(found.page, found.source, found.i18n.locale) : {};
}

export default async function Page({ params }: Props) {
  const found = await resolve(params);
  if (!found) notFound();
  const { i18n, page } = found;
  const sections = "sections" in page ? (page.sections as Section[]) : undefined;
  return (
    <I18nProvider locale={i18n.locale} messages={clientMessages(i18n.locale, sections ? scenesOf(sections) : homeScenes)}>
      <JsonLd data={structuredData(page, i18n)} />
      {sections ? <PageSections sections={sections} i18n={i18n} /> : <Home i18n={i18n} />}
    </I18nProvider>
  );
}
