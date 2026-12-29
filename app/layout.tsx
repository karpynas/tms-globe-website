import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { isProduction, siteUrl } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "TMS Globe",
  robots: isProduction
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0d1666" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="lt" className={outfit.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
