/**
 * Svetainės režimas. Numatytasis – bandomasis: svetainė neindeksuojama ir apsaugota slaptažodžiu.
 * Oficialaus paleidimo metu: SITE_MODE=production ir SITE_URL=https://tmsglobe.com
 */
export const isProduction = process.env.SITE_MODE === "production";

export const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString();
