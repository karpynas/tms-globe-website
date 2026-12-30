import type { ArticleBlock, Page } from "@/content/types";
import { videoPoster } from "@/content/videos";
import type { I18n } from "./i18n/core";
import { findPage } from "./pages";
import type { SearchItem } from "./search";

const sectionOf = <T extends Page["sections"][number]["type"]>(page: Page | undefined, type: T) =>
  page?.sections.find((section) => section.type === type) as
    | Extract<Page["sections"][number], { type: T }>
    | undefined;

const headings = (blocks: ArticleBlock[]) =>
  blocks.flatMap((block) => (block.type === "steps" ? block.items.map((item) => item.title) : []));

/** Straipsniai paieškai: ieškoma pavadinime, aprašyme ir straipsnio antraštėse. */
export function articleSearchItems(i18n: I18n): SearchItem[] {
  const knowledge = sectionOf(findPage("/lt/ziniu-centras/"), "knowledge");
  return (knowledge?.articles.items ?? []).map((source) => {
    const item = i18n.content(source);
    const article = i18n.content(sectionOf(findPage(source.href), "article"));
    const parts = article?.sections.flatMap((part) => [part.title, ...headings(part.blocks)]) ?? [];
    return { title: item.title, text: item.text, meta: item.meta, href: item.href, keywords: [item.text, item.meta, parts[0]].join(" ") };
  });
}

/** Vaizdo įrašai paieškai: rezultatas veda į funkcijos puslapį. */
export function videoSearchItems(i18n: I18n): SearchItem[] {
  const demos = i18n.content(sectionOf(findPage("/lt/demonstracijos/"), "demoList"));
  if (!demos) return [];
  return [demos.featured, ...demos.groups.flatMap((group) => group.items)].map((video) => ({
    title: video.title,
    text: video.text,
    meta: `${i18n.t("Vaizdo įrašas")} · ${video.duration}`,
    href: i18n.path("/lt/demonstracijos/"),
    image: { src: videoPoster(video.id), alt: "", width: 1280, height: 720 },
    keywords: `${video.link?.label ?? ""}`,
  }));
}

/** Žinių centre rodomi įrašai: tie patys pavadinimai ir trukmės kaip demonstracijų puslapyje. */
export const pickVideos = (ids: string[], i18n: I18n) =>
  videoSearchItems(i18n).filter((video) => ids.some((id) => video.image?.src === videoPoster(id)));
