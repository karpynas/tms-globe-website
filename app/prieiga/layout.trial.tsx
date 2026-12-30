import type { Metadata } from "next";
import { siteViewport } from "@/components/layout/SiteShell";
import { fontClass } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata;
export const viewport = siteViewport;

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt" className={fontClass("lt")}>
      <body>{children}</body>
    </html>
  );
}
