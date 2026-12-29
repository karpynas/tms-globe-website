import { expect, test } from "@playwright/test";

test.use({ baseURL: "http://localhost:3311" });

test("be slaptažodžio puslapiai uždaryti", async ({ page, request }) => {
  for (const path of ["/lt/", "/lt/kainodara/", "/sitemap.xml", "/lt/ai/mcp/?_rsc=1"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(307);
    expect(response.headers().location).toMatch(/\/prieiga\/?(\?|$)/);
  }
  await page.goto("/lt/kainodara/");
  await page.getByLabel("Slaptažodis").fill("neteisingas");
  await page.getByRole("button", { name: "Atidaryti svetainę" }).click();
  await expect(page.locator("#password-error")).toBeVisible();
  await page.getByLabel("Slaptažodis").fill("testinis-slaptazodis");
  await page.getByRole("button", { name: "Atidaryti svetainę" }).click();
  await expect(page).toHaveURL(/\/lt\/kainodara\/$/);
  await expect(page.locator("h1")).toHaveText("TMS sistemos kaina jūsų įmonei");
});

test("po prisijungimo negalima nukreipti į svetimą svetainę", async ({ request }) => {
  const response = await request.post("/api/prieiga/", {
    form: { password: "testinis-slaptazodis", i: "//example.com/" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  expect(new URL(response.headers().location, "http://localhost:3311").pathname).toBe("/lt/");
  expect(response.headers().location).not.toContain("example.com");
});
