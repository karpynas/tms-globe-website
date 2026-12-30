import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { localeInfo, locales } from "../lib/i18n/config";
import { createI18n } from "../lib/i18n/core";
import { localizePath } from "../lib/i18n/routes";
import { allPages } from "../lib/pages";

/** Kelios porcijos, kad kalbos būtų tikrinamos lygiagrečiai. */
const parts = [0, 1, 2];

for (const locale of locales.filter((item) => item !== "lt")) {
  const messages = JSON.parse(readFileSync(`content/translations/${locale}.json`, "utf8"));
  const i18n = createI18n(locale, messages);
  for (const part of parts) {
    test(`${locale}: puslapiai veikia, telpa ir neturi lietuviškų likučių (${part + 1}/${parts.length})`, async ({ page }, info) => {
      test.setTimeout(90_000);
      const problems: string[] = [];
      page.on("console", (message) => message.type() === "error" && problems.push(`${page.url()} ${message.text()}`));
      page.on("pageerror", (error) => problems.push(`${page.url()} ${error.message}`));
      for (const source of allPages.filter((_, index) => index % parts.length === part)) {
        const { path, title, description } = i18n.content({ path: source.path, title: source.title, description: source.description });
        const response = await page.goto(path);
        expect(response?.status(), path).toBe(200);
        await expect(page).toHaveTitle(title);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
        await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(locales.length + 1);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} plotis`).toBeLessThanOrEqual(0);

        // Mygtukų ir nuorodų tekstas neišeina už savo rėmo.
        const cut = await page
          .locator("header button, header a, main button, main a, footer a")
          .evaluateAll((all) => all.filter((item) => item.clientWidth > 0 && item.scrollWidth > item.clientWidth + 1).map((item) => item.textContent));
        expect(cut, `${path} netelpa`).toEqual([]);

        // „ė“, „ų“, „į“ ir „ū“ kitose svetainės kalbose nevartojamos; vardai ir gatvių adresai lieka originalūs.
        const leftovers = await page.evaluate(() => {
          const walker = document.createTreeWalker(document.querySelector("main")!, NodeFilter.SHOW_TEXT);
          const found: string[] = [];
          while (walker.nextNode()) {
            const { parentElement, textContent } = walker.currentNode;
            if (parentElement?.tagName !== "SCRIPT" && /[ėųįū]/i.test(textContent ?? "")) found.push(textContent!);
          }
          return found;
        });
        const allowed = Object.entries(messages).filter(([, value]) => /[ėųįū]/i.test(value as string)).map(([, value]) => value as string);
        expect(leftovers.filter((text) => !allowed.some((value) => value.includes(text.trim())) && !/Juknevičius|Demaitė|Šalauta|^[^,]+ g\. \d+, (LT-)?\d+/.test(text)), path).toEqual([]);

        if (info.project.name === "kompiuteris" && ["/lt/", "/lt/kainodara/", "/lt/kontaktai/"].includes(source.path)) {
          await page.addStyleTag({ content: "[data-scene] [data-part=view] { visibility: hidden }" });
          const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
          expect(violations.map((item) => item.id), path).toEqual([]);
        }
      }
      expect(problems).toEqual([]);
    });
  }
}

test("kalbų meniu atveria tą patį puslapį, rodo vėliavėles ir pažymi pasirinktą kalbą", async ({ page }) => {
  await page.goto("/lt/kainodara/");
  const menu = page.locator('[data-placement="header"]');
  await menu.getByRole("button", { name: "Kalba: LT, Lietuvių" }).click();
  const links = menu.getByRole("link");
  await expect(links).toHaveCount(locales.length);
  await expect(links.filter({ hasText: "Lietuvių" })).toHaveAttribute("aria-current", "true");
  for (const locale of locales) {
    const link = links.filter({ hasText: localeInfo[locale].name });
    await expect(link).toHaveAttribute("href", localizePath("/lt/kainodara/", locale));
    // Rusų kalbai rodomas neutralus gaublys, visoms kitoms – vienodo dydžio vėliavėlė.
    await expect(link.locator("[data-flag]")).toHaveCount(localeInfo[locale].flag ? 1 : 0);
    const [flag, row] = [await link.locator("svg").first().boundingBox(), await link.boundingBox()];
    expect(flag?.width).toBe(24);
    expect(flag!.x - row!.x, `${locale}: vėliavėlė kairėje`).toBe(12);
  }
  await links.filter({ hasText: "Deutsch" }).click();
  await expect(page).toHaveURL(new RegExp(`${localizePath("/lt/kainodara/", "de")}$`));
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await menu.getByRole("button").click();
  await menu.getByRole("link", { name: "Українська" }).click();
  await expect(page).toHaveURL(new RegExp(`${localizePath("/lt/kainodara/", "uk")}$`));
});

test("neegzistuojantis adresas rodomas ta pačia kalba", async ({ page }) => {
  for (const [path, lang] of [["/de/nera/", "de"], ["/uk/nera/", "uk"], ["/en/apie-mus/", "en"], ["/nera/", "lt"]]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveCount(1);
  }
});

test("prisijungimas veda į TMS sistemą ta kalba, o ikonėlė be tamsaus fono", async ({ page, request }) => {
  const paths = { lt: "/lt/accounts/login/", de: "/de/accounts/login/", en: "/accounts/login/", uk: "/accounts/login/" };
  for (const [locale, path] of Object.entries(paths)) {
    await page.goto(`/${locale}/`);
    await expect(page.locator('a[href*="accounts/login"]').first()).toHaveAttribute("href", `https://tmsglobe.com${path}`);
  }
  expect(await (await request.get("/icon.svg")).text()).not.toContain("<rect");
});
