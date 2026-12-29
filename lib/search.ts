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

/** Lietuvių kalbos daugiskaita: 1 straipsnis, 2 straipsniai, 10 straipsnių. */
export function plural(count: number, [one, few, many]: [string, string, string]): string {
  const last = count % 10;
  const teen = count % 100 >= 11 && count % 100 <= 19;
  if (last === 1 && !teen) return `${count} ${one}`;
  if (last === 0 || teen) return `${count} ${many}`;
  return `${count} ${few}`;
}

export function knowledgeResultLabel(query: string, articles: number, videos: number): string {
  if (articles + videos === 0) return `Pagal „${query}“ nieko neradome`;
  const parts = [
    articles > 0 && plural(articles, ["straipsnis", "straipsniai", "straipsnių"]),
    videos > 0 && plural(videos, ["vaizdo įrašas", "vaizdo įrašai", "vaizdo įrašų"]),
  ].filter(Boolean);
  return `Rasta pagal „${query}“: ${parts.join(" ir ")}`;
}
