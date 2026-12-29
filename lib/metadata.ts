import type { Metadata } from "next";
import type { PageMeta } from "@/content/types";
import { isArticle } from "./pages";

export function buildMetadata({ path, title, description }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: isArticle(path) ? "article" : "website",
      locale: "lt_LT",
      siteName: "TMS Globe",
      url: path,
      title,
      description,
      images: [{ url: "/og-tms-globe.png", width: 1200, height: 630, alt: "TMS Globe" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-tms-globe.png"] },
  };
}
