import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/redirects";
import { isProduction } from "./lib/site";

const shared: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Kiekviena kalba turi savo šakninį maketą, todėl bendras 404 puslapis – app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

/**
 * Oficiali versija (npm run release): paprasti failai aplanke out/, be „Node.js“ serverio.
 * Antraštes, peradresavimus ir pradžios kalbą nustato nginx (deploy/nginx/).
 */
const official: NextConfig = {
  ...shared,
  output: "export",
  // Dydžius iš anksto paruošia scripts/release.mjs.
  images: { loader: "custom", loaderFile: "./lib/imageLoader.ts", deviceSizes: [640, 1080, 1920], imageSizes: [] },
};

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
];

/** Bandomoji versija „Vercel“: slaptažodis ir draudimas indeksuoti. Failai *.trial.ts(x) naudojami tik čia. */
const trial: NextConfig = {
  ...shared,
  pageExtensions: ["tsx", "ts", "trial.tsx", "trial.ts"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [{ source: "/", destination: "/lt/", permanent: false }, ...legacyRedirects];
  },
};

export default isProduction ? official : trial;
