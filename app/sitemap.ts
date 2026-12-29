import type { MetadataRoute } from "next";
import { allPages } from "@/lib/pages";
import { absoluteUrl, isProduction } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return isProduction ? allPages.map(({ path }) => ({ url: absoluteUrl(path) })) : [];
}
