import type { MetadataRoute } from "next";
import { absoluteUrl, isProduction } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: "*", disallow: "/" } };
  // Leidžiama ir įprastai, ir AI paieškai (OAI-SearchBot, PerplexityBot, Google).
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
