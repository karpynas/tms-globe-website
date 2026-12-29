import { expect, test } from "@playwright/test";

test("mobilusis meniu", async ({ page }) => {
  await page.goto("/lt/");
  await page.getByRole("button", { name: "Atverti meniu" }).click();
  const menu = page.getByRole("navigation", { name: "Pagrindinis meniu" });
  await menu.getByRole("button", { name: "Paslaugos" }).click();
  await menu.getByRole("link", { name: /Procesų analizė/ }).click();
  await expect(page).toHaveURL(/procesu-analize\/$/);
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Atverti meniu" }).click();
  await menu.getByRole("button", { name: "Užsisakyti demonstraciją" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await page.evaluate(() => document.querySelector("dialog")!.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await page.getByRole("dialog").getByRole("button", { name: "Uždaryti" }).click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});
