import { expect, type Page, test } from "@playwright/test";

const maildev = process.env.MAILDEV_URL ?? "http://localhost:1080";
const { E2E_EMAIL, E2E_PASSWORD } = process.env;

test.beforeAll(({}, { project }) => {
  if (/\/\/(www\.)?tmsglobe\.com/.test(String(project.use.baseURL))) throw new Error("These tests send forms: not for tmsglobe.com");
});

async function submit(page: Page, company: string) {
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const values: Record<string, string> = { company, email: "visitor@example.com", phone: "+370 600 00000", contact: "visitor@example.com" };
  for (const input of await dialog.locator("input:not([name=extra])").all()) {
    await input.fill(values[(await input.getAttribute("name")) ?? ""] ?? "Test");
  }
  for (const select of await dialog.locator("select").all()) await select.selectOption({ index: 1 });
  await dialog.locator("button[type=submit]").dblclick();
  return dialog;
}

const forms = [
  { kind: "Trial", path: "/lt/kontaktai/", button: "Išbandyti 30 dienų nemokamai" },
  { kind: "Demo", path: "/lt/kontaktai/", button: "Užsisakyti demonstraciją" },
  { kind: "Needs discussion", path: "/lt/kontaktai/", button: "Aptarti poreikius" },
  { kind: "Consultation", path: "/lt/paslaugos/", button: "Registruotis nemokamai konsultacijai" },
];
for (const { kind, path, button } of forms) {
  test(`form is delivered once: ${kind}`, async ({ page, request }) => {
    const company = `E2E ${kind} ${Date.now()}`;
    await page.goto(path);
    await page.locator("main").getByRole("button", { name: button }).first().click();
    const dialog = await submit(page, company);
    await expect(dialog.getByRole("status")).toBeVisible();
    const received = async () => {
      const emails: { subject: string; text: string }[] = await (await request.get(`${maildev}/email`)).json();
      return emails.filter(({ subject }) => subject === `Website request (${kind}): ${company}`);
    };
    await expect.poll(async () => (await received()).length).toBe(1);
    expect((await received())[0].text).toContain("visitor@example.com");
  });
}

test("a failed form is not shown as sent", async ({ page }) => {
  await page.route("**/api/v1/website/requests/", (route) => route.fulfill({ status: 503 }));
  await page.goto("/lt/kontaktai/");
  await page.locator("main").getByRole("button", { name: "Užsisakyti demonstraciją" }).first().click();
  const dialog = await submit(page, "E2E failure");
  await expect(dialog.getByRole("alert")).toBeVisible();
  await expect(dialog.getByRole("status")).toHaveCount(0);
});

test("the website does not touch the session: sign in, browse the website, return, sign out", async ({ page, context }) => {
  test.skip(!E2E_EMAIL || !E2E_PASSWORD, "E2E_EMAIL and E2E_PASSWORD of a local test user are not set");
  await page.goto("/lt/");
  await page.locator('header a[href="/lt/accounts/login/"]').first().click();
  await page.locator("input[name=login]").fill(E2E_EMAIL!);
  await page.locator("input[name=password]").fill(E2E_PASSWORD!);
  await page.locator("input[type=submit]").click();
  await expect(page).toHaveURL(/\/dashboard\//);
  const session = async () => (await context.cookies()).find(({ name }) => name === "sessionid")?.value;
  const signedIn = await session();
  expect(signedIn).toBeTruthy();

  await page.goto("/lt/kainodara/");
  await page.goto("/de/");
  expect(await session()).toBe(signedIn);
  await page.goto("/lt/dashboard/");
  await expect(page).toHaveURL(/\/dashboard\//);

  await page.goto("/lt/accounts/logout");
  await expect(page).toHaveURL(/\/[a-z]{2}\/$/);
  await page.goto("/lt/dashboard/");
  await expect(page).toHaveURL(/\/accounts\/login\//);
});
