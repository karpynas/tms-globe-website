import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { allPages } from "../lib/pages";

test("yra 26 puslapiai su unikaliais SEO pavadinimais ir aprašymais", () => {
  expect(allPages).toHaveLength(26);
  expect(new Set(allPages.map((page) => page.path)).size).toBe(26);
  expect(new Set(allPages.map((page) => page.title)).size).toBe(26);
  expect(new Set(allPages.map((page) => page.description)).size).toBe(26);
});

for (const { path, title, description } of allPages) {
  test(`${path}: turinys, antraštės, išdėstymas ir prieinamumas`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
    await expect(page.locator("html")).toHaveAttribute("lang", "lt");

    // Viena H1, o antraščių lygiai nešokinėja.
    await expect(page.locator("h1")).toHaveCount(1);
    const levels = await page.locator("main :is(h1,h2,h3,h4)").evaluateAll((all) => all.map((item) => Number(item.tagName[1])));
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, index) => expect(level - levels[index]).toBeLessThanOrEqual(1));

    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "");
    expect(data["@graph"].length).toBeGreaterThanOrEqual(2);

    // Visi vaizdai įkeliami, puslapis neslenka į šoną.
    await page.evaluate(() => document.querySelectorAll("img").forEach((image) => (image.loading = "eager")));
    await expect
      .poll(() => page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src)))
      .toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

    // Judančio sistemos vaizdo vidus yra paveikslėlis (role="img" su aprašymu), todėl jo spalvų kontrastas netikrinamas.
    await page.addStyleTag({ content: "[data-scene] [data-part=view] { visibility: hidden }" });
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}
