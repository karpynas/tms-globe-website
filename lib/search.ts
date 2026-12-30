import type { ImageRef } from "@/content/types";

export type SearchItem = { title: string; text: string; meta: string; href: string; image?: ImageRef; keywords: string };

const normalize = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Lietuviškos galūnės: ilgesnio žodžio pabaiga nukerpama, kad „remontai“ rastų ir „remontus“. */
const stem = (word: string) => (word.length > 5 ? word.slice(0, -2) : word.length > 4 ? word.slice(0, -1) : word);

export function matchesQuery(item: SearchItem, query: string): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const haystack = normalize(`${item.title} ${item.keywords}`);
  return words.length > 0 && words.every((word) => haystack.includes(stem(word)));
}
