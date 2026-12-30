import type { ArticleBlock, Page } from "@/content/types";
import { videoPoster } from "@/content/videos";
import { findPage, pages } from "./pages";
import type { SearchItem } from "./search";

const sectionOf = <T extends Page["sections"][number]["type"]>(page: Page | undefined, type: T) =>
  page?.sections.find((section) => section.type === type) as
    | Extract<Page["sections"][number], { type: T }>
    | undefined;

const headings = (blocks: ArticleBlock[]) =>
  blocks.flatMap((block) => (block.type === "steps" ? block.items.map((item) => item.title) : []));

/** Straipsniai paieškai: ieškoma pavadinime, aprašyme ir straipsnio antraštėse. */
export function articleSearchItems(): SearchItem[] {
  const knowledge = sectionOf(findPage("/lt/ziniu-centras/"), "knowledge");
  return (knowledge?.articles.items ?? []).map((item) => {
    const article = sectionOf(findPage(item.href), "article");
    const parts = article?.sections.flatMap((part) => [part.title, ...headings(part.blocks)]) ?? [];
    return { title: item.title, text: item.text, meta: item.meta, href: item.href, keywords: [item.text, item.meta, parts[0]].join(" ") };
  });
}

/** Vaizdo įrašai paieškai: rezultatas veda į funkcijos puslapį. */
export function videoSearchItems(): SearchItem[] {
  const demos = sectionOf(findPage("/lt/demonstracijos/"), "demoList");
  if (!demos) return [];
  return [demos.featured, ...demos.groups.flatMap((group) => group.items)].map((video) => ({
    title: video.title,
    text: video.text,
    meta: `Vaizdo įrašas · ${video.duration}`,
    href: "/lt/demonstracijos/",
    image: { src: videoPoster(video.id), alt: "", width: 1280, height: 720 },
    keywords: `${video.link?.label ?? ""}`,
  }));
}

/** Žinių centre rodomi įrašai: tie patys pavadinimai ir trukmės kaip demonstracijų puslapyje. */
export const pickVideos = (ids: string[]) =>
  videoSearchItems().filter((video) => ids.some((id) => video.image?.src === videoPoster(id)));

export { pages, sectionOf };
