import type { Page, PageMeta } from "@/content/types";
import { contacts } from "@/content/navigation";
import type { I18n } from "./i18n/core";
import { absoluteUrl } from "./site";

/**
 * Struktūrizuoti duomenys. Įtraukiami tik puslapiuose matomi faktai:
 * be įvertinimų, kainų ar datų, kurių svetainėje nėra.
 */
export function structuredData(page: PageMeta & Partial<Page>, { locale, path }: I18n) {
  const organizationId = absoluteUrl("/#organization");
  const graph: object[] = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "TMS Globe",
      url: absoluteUrl(path("/lt/")),
      logo: absoluteUrl("/icon-512.png"),
      email: contacts.email.label,
      telephone: contacts.phone.label,
      sameAs: [contacts.linkedin],
    },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(page.path),
      url: absoluteUrl(page.path),
      name: page.title,
      description: page.description,
      inLanguage: locale,
      publisher: { "@id": organizationId },
    },
  ];

  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service,
      description: page.description,
      url: absoluteUrl(page.path),
      provider: { "@id": organizationId },
    });
  }

  const sections = page.sections ?? [];
  const hero = sections.find((section) => section.type === "hero" || section.type === "articleHero");
  if (hero) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: hero.breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: absoluteUrl(item.href ?? page.path),
      })),
    });
  }
  if (hero?.type === "articleHero") {
    const article = sections.find((section) => section.type === "article");
    graph.push({
      "@type": "Article",
      headline: hero.title,
      description: page.description,
      inLanguage: locale,
      mainEntityOfPage: absoluteUrl(page.path),
      ...(hero.published && { datePublished: hero.published }),
      author: { "@id": organizationId },
      publisher: { "@id": organizationId },
      ...(article && { image: absoluteUrl(article.image.src) }),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
