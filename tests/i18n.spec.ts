import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { locales, type Locale } from "../lib/i18n/config";
import { createI18n } from "../lib/i18n/core";
import { localizePath, segments, sourcePath } from "../lib/i18n/routes";
import { allPages } from "../lib/pages";
import { safeReturnPath } from "../lib/access";

const read = (file: string) => JSON.parse(readFileSync(`content/translations/${file}.json`, "utf8"));
const foreign = locales.filter((locale) => locale !== "lt") as Exclude<Locale, "lt">[];
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join();

test("vertimų raktų sąrašas atitinka tekstus kode", () => {
  const before = readFileSync("content/translations/keys.json", "utf8");
  execFileSync(process.execPath, ["scripts/i18n.mjs"]);
  expect(readFileSync("content/translations/keys.json", "utf8")).toBe(before);
});

for (const locale of foreign) {
  test(`${locale}: išversti visi tekstai, SEO aprašymai unikalūs, adresai grįžta į tą patį puslapį`, () => {
    const messages: Record<string, string> = read(locale);
    const keys: string[] = read("keys").all;
    expect(keys.filter((key) => !messages[key]?.trim())).toEqual([]);
    expect(Object.keys(messages).filter((key) => !keys.includes(key))).toEqual([]);
    expect(keys.filter((key) => placeholders(key) !== placeholders(messages[key]))).toEqual([]);
    // Ilgesnis sakinys, likęs toks pat kaip lietuviškas, reiškia praleistą vertimą.
    expect(keys.filter((key) => key.length > 40 && messages[key] === key)).toEqual([]);

    const i18n = createI18n(locale, messages);
    const pages = i18n.content(allPages.map(({ path, title, description }) => ({ path, title, description })));
    for (const field of ["path", "title", "description"] as const) expect(new Set(pages.map((page) => page[field])).size, field).toBe(allPages.length);

    expect(new Set(Object.values(segments[locale])).size).toBe(Object.keys(segments[locale]).length);
    for (const { path } of allPages) {
      const localized = localizePath(path, locale);
      expect(localized).toMatch(new RegExp(`^/${locale}/([a-z0-9-]+/)*$`));
      expect(sourcePath(localized)).toBe(path);
      expect(safeReturnPath(localized)).toBe(localized);
    }
  });
}

test("trūkstant vertimo rodomas lietuviškas tekstas", () => {
  const { t } = createI18n("de", { "Kaina {truck}": "Preis {truck}" });
  expect(t("Naujas tekstas")).toBe("Naujas tekstas");
  expect(t("Kaina {truck}")).toMatch(/^Preis 15\s€$/);
});
