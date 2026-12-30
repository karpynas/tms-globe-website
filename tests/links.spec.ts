import { expect, test } from "@playwright/test";
import { allPages } from "../lib/pages";
import { locales } from "../lib/i18n/config";
import { localizePath } from "../lib/i18n/routes";
import { legacyRedirects } from "../lib/redirects";

for (const locale of locales) test(`${locale}: visos vidinės nuorodos ir inkarai veikia, į kiekvieną puslapį kas nors veda`, async ({ page, request }) => {
  test.setTimeout(60_000);
  const paths = allPages.map(({ path }) => localizePath(path, locale));
  const targets = new Map<string, string>();
  const ids = new Map<string, string[]>();
  for (const path of paths) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    ids.set(path, await page.locator("[id]").evaluateAll((all) => all.map((item) => item.id)));
    const links = await page.locator("a[href]").evaluateAll((all) => all.map((item) => (item as HTMLAnchorElement).href));
    for (const link of links) {
      const url = new URL(link);
      if (url.origin === new URL(page.url()).origin) targets.set(url.pathname + url.hash, path);
      else expect(["http:", "https:", "mailto:", "tel:"]).toContain(url.protocol);
    }
  }
  const visited = new Set<string>();
  for (const [target, from] of targets) {
    const [path, hash] = target.split("#");
    if (hash) expect(ids.get(decodeURIComponent(path)), `${from} → ${target}`).toContain(decodeURIComponent(hash));
    if (visited.has(path)) continue;
    visited.add(path);
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), `${from} → ${path}`).toBe(200);
  }
  for (const path of paths) expect([...visited], path).toContain(path);
});

test("seni adresai peradresuojami vienu šuoliu į veikiantį puslapį", async ({ request }) => {
  for (const { source, destination, permanent } of legacyRedirects) {
    const old = `${source.replace("/:path+", "/news/pavyzdys")}/`;
    const response = await request.get(old, { maxRedirects: 0 });
    expect(response.status(), old).toBe(permanent ? 308 : 307);
    expect(new URL(response.headers().location, "http://x").pathname, old).toBe(destination);
    expect((await request.get(destination, { maxRedirects: 0 })).status()).toBe(200);
  }
});

test("pradžia, 404 ir neindeksavimas", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/lt\/$/);
  const missing = await page.goto("/lt/tokio-puslapio-nera/");
  expect(missing?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Tokio puslapio nėra");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<loc>");
});
