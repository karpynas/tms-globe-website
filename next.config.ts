import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/redirects";
import { isProduction } from "./lib/site";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Kiekviena kalba turi savo šakninį maketą, todėl bendras 404 puslapis – app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    const headers = [...securityHeaders];
    // Bandomoji svetainė neindeksuojama. Oficialiam paleidimui nustatykite SITE_MODE=production.
    if (!isProduction) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" });
    return [{ source: "/:path*", headers }];
  },
  async redirects() {
    return [{ source: "/", destination: "/lt/", permanent: false }, ...legacyRedirects];
  },
};

export default nextConfig;
