import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home/Home";
import { PageSections } from "@/components/sections/PageSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeMeta } from "@/content/pages/home";
import { structuredData } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { allPages, findPage } from "@/lib/pages";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  allPages.map(({ path }) => ({ slug: path.split("/").filter(Boolean).slice(1) }));

const toPath = (slug: string[] = []) => `/${["lt", ...slug].join("/")}/`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = toPath((await params).slug);
  const page = path === homeMeta.path ? homeMeta : findPage(path);
  return page ? buildMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const path = toPath((await params).slug);
  if (path === homeMeta.path) {
    return (
      <>
        <JsonLd data={structuredData(homeMeta)} />
        <Home />
      </>
    );
  }
  const page = findPage(path);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={structuredData(page)} />
      <PageSections sections={page.sections} />
    </>
  );
}
