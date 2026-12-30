import { expect, test, type Page } from "@playwright/test";
import { forms, testResult } from "../content/forms";

const dialog = (page: Page) => page.getByRole("dialog");

test("meniu atsidaro, užsidaro ir veda į puslapį", async ({ page }) => {
  await page.goto("/lt/");
  const menu = page.getByRole("navigation", { name: "Pagrindinis meniu" });
  const system = menu.getByRole("button", { name: "Sistema" });
  await system.click();
  await expect(system).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(system).toHaveAttribute("aria-expanded", "false");
  await expect(system).toBeFocused();
  await system.click();
  await menu.getByRole("link", { name: /Remont/ }).click();
  await expect(page).toHaveURL(/remontu-valdymas\/$/);
  await expect(system).toHaveAttribute("aria-expanded", "false");
});

test("procesų skirtukai valdomi pele ir klaviatūra", async ({ page }) => {
  await page.goto("/lt/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click();
    await expect(tabs.nth(i)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
  }
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(0)).toBeFocused();
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
});

const openers = {
  demo: ["/lt/", "Užsisakyti demonstraciją"],
  trial: ["/lt/", "Išbandyti 30 dienų nemokamai"],
  needs: ["/lt/integracijos/", "Aptarti integraciją"],
  consultation: ["/lt/paslaugos/", "Registruotis nemokamai konsultacijai"],
} as const;

for (const id of Object.keys(openers) as (keyof typeof openers)[]) {
  test(`forma „${forms[id].title}“: klaidos, pateikimas, jokių duomenų išorėn`, async ({ page }) => {
    const [path, button] = openers[id];
    const content = forms[id];
    await page.goto(path);
    const opener = page.getByRole("main").getByRole("button", { name: button }).first();
    await opener.click();
    await expect(dialog(page).getByRole("heading", { name: content.title })).toBeVisible();

    await dialog(page).getByRole("button", { name: content.submit }).click();
    await expect(dialog(page).getByRole("alert")).toHaveText(content.errorSummary);
    for (const field of content.fields.filter((item) => item.required)) {
      await expect(dialog(page).locator(`[data-field=${field.name}] [aria-invalid=true]`)).toBeVisible();
    }
    const values = { name: "Testas", company: "Testo įmonė", contact: "neteisingas", email: "a@b", phone: "12", message: "Testas" };
    const fill = async (extra = {}) => {
      for (const field of content.fields) {
        const input = dialog(page).locator(`[name=${field.name}]`);
        if (field.options) await input.selectOption(field.options[0]);
        else await input.fill({ ...values, ...extra }[field.name as keyof typeof values]);
      }
    };
    await fill();
    await dialog(page).getByRole("button", { name: content.submit }).click();
    await expect(dialog(page).getByRole("alert")).toBeVisible();

    const posts: string[] = [];
    page.on("request", (request) => request.method() !== "GET" && posts.push(request.url()));
    await fill({ contact: "testas@example.com", email: "testas@example.com", phone: "+370 600 00000" });
    await dialog(page).getByRole("button", { name: content.submit }).click();
    await expect(dialog(page).getByRole("heading", { name: testResult.title })).toBeVisible();
    await expect(dialog(page)).toContainText("užklausa neišsiųsta");
    expect(posts).toEqual([]);

    await dialog(page).getByRole("button", { name: content.success.again }).click();
    await expect(dialog(page).getByRole("button", { name: content.submit })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toHaveCount(0);
    await expect(opener).toBeFocused();
  });
}

test("paslaugų puslapiai kviečia į nemokamą konsultaciją ir nežada rezervuoto laiko", async ({ page }) => {
  for (const path of ["/lt/paslaugos/", "/lt/paslaugos/procesu-analize/", "/lt/paslaugos/diegimas/"]) {
    await page.goto(path);
    const buttons = page.getByRole("main").getByRole("button", { name: "Registruotis nemokamai konsultacijai" });
    await expect(buttons).toHaveCount(2);
    await buttons.last().click();
    await expect(dialog(page).getByRole("heading", { name: forms.consultation.title })).toBeVisible();
    // Kalendorius rodomas tik nurodžius jo adresą.
    await expect(dialog(page).getByRole("link", { name: "Pasirinkti laiką kalendoriuje" })).toHaveCount(0);
  }
  expect(forms.consultation.success.text).toContain("Laikas dar nerezervuotas");

  await page.goto("/lt/paslaugos/");
  await page.getByRole("link", { name: "Automatizavimo galimybės" }).click();
  await expect(page).toHaveURL(/\/lt\/paslaugos\/diegimas\/#automatizavimas$/);
  await expect(page.getByRole("heading", { name: "Automatizuota vadybininko diena" })).toBeInViewport();

  await page.goto("/lt/");
  await page.getByRole("main").getByRole("link", { name: /^Automatizavimas/ }).click();
  await expect(page).toHaveURL(/\/lt\/paslaugos\/diegimas\/#automatizavimas$/);
  await expect(page.getByRole("heading", { name: "Automatizuota vadybininko diena" })).toBeInViewport();
});

test("slapukų langas", async ({ page, context }) => {
  await page.goto("/lt/");
  await page.getByRole("button", { name: "Slapukų nustatymai" }).click();
  await expect(dialog(page)).toContainText("Visada įjungti");
  await dialog(page).getByRole("button").click();
  await expect(dialog(page)).toHaveCount(0);
  expect(await context.cookies()).toEqual([]);
});

test("pirmo ekrano ir paslaugų mygtukai atidaro tinkamas formas", async ({ page }) => {
  await page.goto("/lt/");
  const hero = page.locator("main > section").first();
  await expect(hero.locator("[data-variant], button").filter({ hasText: "demonstraciją" })).toHaveCount(0);
  for (const [scope, button, id] of [
    [hero, "Išbandyti 30 dienų nemokamai", "trial"],
    [hero, "Nemokama konsultacija", "consultation"],
    [page.getByRole("banner"), "Užsisakyti demonstraciją", "demo"],
  ] as const) {
    await scope.getByRole("button", { name: button }).first().click();
    await expect(dialog(page).getByRole("heading", { name: forms[id].title })).toBeVisible();
    await page.keyboard.press("Escape");
  }
});

test("skaičiuoklė: abi veiklos, minimali kaina, tuščia ir netinkama reikšmė", async ({ page }) => {
  await page.goto("/lt/kainodara/");
  const trucks = page.getByRole("textbox", { name: "Nuosavi vilkikai" });
  const orders = page.getByRole("textbox", { name: "Ekspedijuojami užsakymai per mėnesį" });
  const result = page.locator("main [aria-live=polite]");
  const price = result.locator("p").nth(1);
  await expect(price).toHaveText(/^200\s€$/);
  await trucks.fill("100");
  await expect(price).toHaveText(/^1\s550\s€$/);
  await trucks.fill("2");
  await orders.fill("5");
  await expect(price).toHaveText(/^50\s€$/);
  await expect(result).toContainText("Taikoma minimali kaina");
  for (const wrong of ["-5", "abc", "1,5", "9999999"]) {
    await trucks.fill(wrong);
    await expect(trucks).toHaveAttribute("aria-invalid", "true");
    await expect(result).not.toContainText("€");
  }
  await trucks.fill("0");
  await orders.fill("");
  await expect(result).toContainText("Nurodykite, kiek turite vilkikų");
  await expect(result).not.toContainText("€");
  const slider = page.getByRole("slider", { name: "Nuosavi vilkikai" });
  await slider.focus();
  await page.keyboard.press("End");
  await expect(trucks).toHaveValue("100");
  await expect(price).toHaveText(/^1\s500\s€$/);
});

test("vaizdo įrašas įkeliamas tik paspaudus", async ({ page }) => {
  const youtube: string[] = [];
  await page.route(/youtube/, (route) => {
    youtube.push(route.request().url());
    return route.fulfill({ contentType: "text/html", body: "" });
  });
  await page.goto("/lt/demonstracijos/");
  const buttons = page.getByRole("button", { name: /^Leisti vaizdo įrašą/ });
  await expect(buttons).toHaveCount(10);
  expect(youtube).toEqual([]);
  await buttons.first().click();
  await expect(page.locator("iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\//);
});

test("finansų demonstracijos perjungiamos viename grotuve", async ({ page }) => {
  await page.route(/youtube/, (route) => route.fulfill({ contentType: "text/html", body: "" }));
  await page.goto("/lt/tms-sistema/finansai-ir-pelningumas/");
  await page.getByRole("link", { name: "Žiūrėti vaizdo įrašus" }).click();
  await expect(page.getByRole("heading", { name: "Išsamios finansų modulio demonstracijos" })).toBeInViewport();
  const player = page.getByRole("button", { name: /^Leisti vaizdo įrašą/ });
  await expect(player).toHaveCount(1);
  const trip = page.getByRole("button", { name: /^Reiso ataskaita/ });
  await trip.click();
  await expect(trip).toHaveAttribute("aria-pressed", "true");
  await expect(player).toHaveAccessibleName("Leisti vaizdo įrašą „Reiso ataskaita“");
  await player.click();
  await expect(page.locator("iframe")).toHaveAttribute("src", /embed\/r8T7qfr2Vo4\?/);
});

test("telefone sistemos ekranai rodomi priartinti ir neišplečia puslapio", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["tms-sistema/transporto-parko-valdymas", "tms-sistema/vairuotoju-valdymas", "sprendimai/ekspeditoriams"]) {
    await page.goto(`/lt/${path}/`);
    const screen = page.locator("[data-phone]").last();
    await screen.scrollIntoViewIfNeeded();
    const [frame, image] = [(await screen.boundingBox())!, (await screen.locator("img").boundingBox())!];
    expect(frame.width).toBe(350);
    expect(image.width).toBeGreaterThan(frame.width * 1.2);
    expect(image.height).toBeGreaterThanOrEqual(frame.height - 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  }
});

test("žinių centro filtrai ir paieška", async ({ page }) => {
  await page.goto("/lt/ziniu-centras/");
  await page.getByRole("button", { name: "Rinkos aktualijos" }).click();
  await expect(page.getByRole("heading", { name: "Rinkos aktualijos" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Produkto naujienos" })).toBeHidden();
  await page.getByRole("searchbox").fill("remontai");
  await expect(page.getByRole("heading", { name: "Rasta pagal „remontai“ – straipsnių: 1, vaizdo įrašų: 1" })).toBeVisible();
  await page.getByRole("searchbox").fill("xyzxyz");
  await expect(page.getByRole("heading", { name: /nieko neradome/ })).toBeVisible();
  await page.getByRole("button", { name: "Išvalyti" }).click();
  await expect(page.getByRole("heading", { name: "Praktiniai straipsniai" })).toBeVisible();
});

test("klausimai išskleidžiami", async ({ page }) => {
  await page.goto("/lt/kainodara/");
  const items = page.locator("details");
  await expect(items.first()).toHaveAttribute("open", "");
  await items.nth(1).locator("summary").click();
  await expect(items.nth(1)).toHaveAttribute("open", "");
});

test("pradžios ekrane tekstas kairėje, sistemos ekranas dešinėje", async ({ page }) => {
  await page.goto("/lt/");
  const title = (await page.locator("h1").boundingBox())!;
  const screen = (await page.getByRole("main").getByRole("img", { name: /^Judantis TMS Globe pavyzdys/ }).boundingBox())!;
  expect(title.x).toBe(64);
  expect(screen.x).toBeGreaterThan(title.x + title.width);
  expect(Math.abs(screen.y - title.y)).toBeLessThan(60);
});

test("meniu eilučių skaičius ir plotis telpa į langą", async ({ page }) => {
  for (const width of [1260, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/lt/");
    const menu = page.getByRole("navigation", { name: "Pagrindinis meniu" });
    for (const name of ["Sprendimai", "AI", "Paslaugos", "Apie mus", "Sistema"]) {
      const item = menu.getByRole("listitem").filter({ has: page.getByRole("button", { name, exact: true }) });
      await item.getByRole("button", { name, exact: true }).click();
      const boxes = await item.getByRole("link").evaluateAll((all) =>
        all.map((link) => ({ y: link.getBoundingClientRect().y, right: link.getBoundingClientRect().right })),
      );
      expect(new Set(boxes.map((box) => Math.round(box.y))).size, `${name} ${width}`).toBe(name === "Sistema" ? 3 : 1);
      const header = await page.getByRole("banner").evaluate((bar) => bar.firstElementChild!.scrollWidth - innerWidth);
      expect(header, `antraštė ${width}`).toBeLessThanOrEqual(0);
      expect(Math.max(...boxes.map((box) => box.right)), `${name} ${width}`).toBeLessThanOrEqual(width - 40);
    }
  }
});

test("vidiniuose puslapiuose sekcijos pasirodo slenkant, pagrindiniame matomos iškart", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto("http://localhost:3310/lt/tms-sistema/");
  const waiting = page.locator("[data-reveal=wait]");
  await expect(waiting.first()).toBeAttached();
  // Greitai slenkant neturi likti tuščių sekcijų: laukiančios sekcijos turinys jau matomas.
  expect(await waiting.evaluateAll((items) => items.every((item) => getComputedStyle(item.firstElementChild!).opacity === "1"))).toBe(true);
  for (let i = 0; i < 14; i++) {
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(120);
  }
  await expect(waiting).toHaveCount(0);

  await page.goto("http://localhost:3310/lt/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  // „Kam skirta“ kortelės – vienodo aukščio, o paspaudus bet kur kortelėje atsidaro jos puslapis.
  const cards = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Kam skirta TMS Globe" }) }).last().getByRole("listitem");
  await expect(cards).toHaveCount(3);
  expect(new Set(await cards.evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().height)))).size).toBe(1);
  for (const [i, path] of ["/lt/sprendimai/vezejams/", "/lt/sprendimai/ekspeditoriams/", "/lt/tms-sistema/"].entries()) {
    await cards.nth(i).click({ position: { x: 40, y: 140 } });
    await expect(page).toHaveURL(`http://localhost:3310${path}`);
    await page.goBack();
    await expect(cards).toHaveCount(3);
  }
  await context.close();
});

test("baigiamasis blokas atidaro visas tris formas, naujienos veda į esamus straipsnius", async ({ page }) => {
  await page.goto("/lt/");
  const closing = page.locator("main > section").filter({ has: page.getByRole("heading", { name: "Nuo ko norite pradėti?" }) });
  for (const [button, id] of [["Išbandyti 30 dienų nemokamai", "trial"], ["Užsisakyti demonstraciją", "demo"], ["Nemokama konsultacija", "consultation"]] as const) {
    await closing.getByRole("button", { name: button }).click();
    await expect(dialog(page).getByRole("heading", { name: forms[id].title })).toBeVisible();
    await page.keyboard.press("Escape");
  }
  const services = page.locator("main > section").filter({ has: page.getByRole("heading", { name: "Paslaugos transporto įmonėms" }) });
  await services.getByRole("button", { name: "Nemokama konsultacija" }).click();
  await expect(dialog(page).getByRole("heading", { name: forms.consultation.title })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(services.locator("li")).toHaveCount(4);
  await expect(services.getByRole("link", { name: "Visos paslaugos" })).toHaveAttribute("href", "/lt/paslaugos/");
  const news = page.locator("main > section").filter({ has: page.getByRole("heading", { name: "Naujienos ir patarimai" }) });
  const articles = await news.locator("li").evaluateAll((items) => items.map((item) => [item.querySelector("a")!.getAttribute("href")!, item.querySelector("h3")!.textContent!]));
  expect(articles).toHaveLength(3);
  for (const [href, title] of articles) {
    await page.goto(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  }
});

test("pirmo ekrano vaizdas: žingsniai, sustabdymas ir ramus režimas", async ({ page, browser }) => {
  await page.goto("/lt/");
  // Išjungus animacijas įrenginyje vaizdas pats nejuda.
  await expect(page.getByRole("button", { name: "Leisti vaizdą" }).first()).toBeVisible();

  const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });
  const moving = await context.newPage();
  await moving.goto(new URL("/lt/", page.url()).href);
  const scene = moving.locator("[data-scene]").first();
  await scene.getByRole("button", { name: "Siuntimas vairuotojui" }).click();
  await expect(scene.getByText("reisas nusiunčiamas vairuotojui į planšetę", { exact: false }).last()).toBeVisible();
  await expect(scene.locator("[data-part=tablet]")).toHaveAttribute("data-on", "", { timeout: 6000 });
  await scene.getByRole("button", { name: "Sustabdyti vaizdą" }).click();
  const task = () => scene.locator("[data-part=taskTitle]").textContent();
  await expect(scene.getByRole("button", { name: "Leisti vaizdą" })).toBeVisible();
  expect(await task()).toBe("Nauja užduotis");
  await moving.waitForTimeout(3000);
  expect(await task()).toBe("Nauja užduotis");
  await context.close();
});

const scenes = [
  { name: "remontas", path: "/lt/tms-sistema/remontu-valdymas/", scene: 0, step: 4, text: "Sukurti naują pirkimą" },
  { name: "užsakymas", path: "/lt/", scene: 1, step: 3, text: "108.69 EUR", tab: "Užsakymas", results: ["tolls"] },
  { name: "planavimas", path: "/lt/", scene: 2, step: 3, text: "Rašyti komentarą", tab: "Planavimas", results: ["planned", "comments", "comment"] },
  { name: "vykdymas", path: "/lt/", scene: 3, step: 3, text: "Užsakymas #R27010020", tab: "Vykdymas", results: ["chat", "answer", "cmr"] },
  { name: "dokumentai", path: "/lt/", scene: 4, step: 2, text: "Eksporto deklaracija", tab: "Dokumentai", results: ["target", "files", "file2"] },
  { name: "sąskaita", path: "/lt/", scene: 5, step: 3, text: "Mokėjimo terminas", tab: "Sąskaita", results: ["sent", "mail", "attachment1"] },
  { name: "pelningumas", path: "/lt/", scene: 6, step: 2, text: "Kelių ir kitos išlaidos", tab: "Pelningumas", results: ["incomeRow", "result"] },
  { name: "užsakymas sistemos puslapyje", path: "/lt/tms-sistema/uzsakymu-valdymas/", scene: 0, step: 3, text: "108.69 EUR", results: ["tolls"] },
  { name: "planavimas sistemos puslapyje", path: "/lt/tms-sistema/transporto-planavimas/", scene: 0, step: 3, text: "Rašyti komentarą", results: ["planned"] },
  { name: "pelningumas finansų puslapyje", path: "/lt/tms-sistema/finansai-ir-pelningumas/", scene: 1, step: 2, text: "Kelių ir kitos išlaidos", results: ["result"] },
  { name: "dokumentai ekspeditoriams", path: "/lt/sprendimai/ekspeditoriams/", scene: 0, step: 2, text: "Eksporto deklaracija", results: ["target"] },
  { name: "nuskaitymas", path: "/lt/ai/uzsakymu-nuskaitymas/", scene: 0, step: 3, text: "Patvirtinti kaip kliento užsakymą" },
  { name: "sistemų tvarka", path: "/lt/paslaugos/diegimas/", scene: 0, step: 3, text: "Aiškūs duomenys", results: ["card0", "card2", "done1"] },
  { name: "AI pokalbis", path: "/lt/ai/mcp/", scene: 0, step: 3, text: "FR57" },
];
for (const view of scenes) {
  test(`judantis vaizdas „${view.name}“ parodo visą eigą ir telpa į turinio plotį`, async ({ browser, page }) => {
    await page.goto("/lt/");
    const context = await browser.newContext({ reducedMotion: "no-preference" });
    const moving = await context.newPage();
    for (const width of [390, 1440]) {
      await moving.setViewportSize({ width, height: 900 });
      await moving.goto(new URL(view.path, page.url()).href);
      if (view.tab) await moving.getByRole("tab", { name: view.tab }).click();
      const scene = moving.locator("[data-scene]").nth(view.scene);
      await scene.scrollIntoViewIfNeeded();
      const box = (await scene.boundingBox())!;
      expect(box.width).toBeGreaterThan(width === 390 ? 280 : 550);
      expect(box.x + box.width).toBeLessThan(width);
      if (width === 390) continue;
      await scene.getByRole("button").nth(view.step).click();
      await expect(scene.getByText(view.text).first()).toBeVisible();
      for (const part of view.results ?? []) await expect(scene.locator(`[data-part=${part}]`)).toHaveAttribute("data-on", "", { timeout: 9000 });
    }
    await context.close();
  });
}

test("išskleisti meniu lygiuojasi į tuos pačius stulpelius ir telpa", async ({ page }) => {
  await page.goto("/lt/");
  const menu = page.getByRole("navigation", { name: "Pagrindinis meniu" });
  for (const width of [1260, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const columns = new Set<number>();
    for (const name of ["Sistema", "Sprendimai", "AI", "Paslaugos", "Apie mus"]) {
      const button = menu.getByRole("button", { name, exact: true });
      await button.click();
      const links = await button.locator("+ div a").evaluateAll((items) =>
        items.map((item) => ({ left: Math.round(item.getBoundingClientRect().left), fits: item.scrollWidth <= item.clientWidth })),
      );
      expect(links.every((link) => link.fits), `${name} ${width}`).toBe(true);
      links.forEach((link) => columns.add(link.left));
    }
    expect(columns.size, `stulpeliai ${width}`).toBe(4);
    await page.keyboard.press("Escape");
  }
});

test("sistemos puslapių pradžios vaizdai neišeina už turinio krašto", async ({ page }) => {
  for (const slug of ["transporto-planavimas", "transporto-parko-valdymas", "vairuotoju-valdymas", "finansai-ir-pelningumas"]) {
    await page.goto(`/lt/tms-sistema/${slug}/`);
    for (const width of [390, 820, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const [content, image] = await page.locator("main section").first().evaluate((section) => {
        const figure = section.querySelector("figure")!;
        return [figure.parentElement!.parentElement!, figure.firstElementChild!].map((item) => Math.round(item.getBoundingClientRect().right));
      });
      expect(image, `${slug} ${width}`).toBe(content);
    }
  }
});

for (const [name, title, count] of [
  ["integracijų", "Sistemos ir jų prijungimo būdas", 13],
  ["klientų", "TMS Globe naudoja", 11],
] as const) {
  test(`${name} juosta slenka, sustoja nuo pelės ir klaviatūros ir gerbia „mažiau judesio“`, async ({ browser, page }) => {
    await page.goto("/lt/");
    const context = await browser.newContext({ reducedMotion: "no-preference" });
    const moving = await context.newPage();
    await moving.goto(page.url());
    const strip = moving.getByRole("group", { name: title });
    const state = () => strip.evaluate((element) => getComputedStyle(element.firstElementChild!).animationPlayState);
    await strip.scrollIntoViewIfNeeded();
    await moving.mouse.move(0, 0);
    await expect.poll(state).toBe("running");
    await strip.hover();
    await expect.poll(state).toBe("paused");
    await moving.mouse.move(0, 0);
    await expect.poll(state).toBe("running");
    await strip.focus();
    await expect.poll(state).toBe("paused");
    await expect(strip.getByRole("listitem")).toHaveCount(count);
    expect(await strip.locator("img").evaluateAll((images) => images.every((image) => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await context.close();

    const still = page.getByRole("group", { name: title });
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect(await still.evaluate((element) => getComputedStyle(element.firstElementChild!).animationName)).toBe("none");
  });
}

test("klientų juosta matoma tik paslinkus ir iškart yra vietoje", async ({ browser, page }) => {
  await page.goto("/lt/");
  for (const [width, height] of [[1280, 720], [1440, 900], [1920, 950], [1920, 1200], [1000, 760], [390, 844]]) {
    const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width, height } });
    const view = await context.newPage();
    await view.goto(page.url());
    const clients = view.getByRole("region", { name: "TMS Globe naudoja" });
    const top = await clients.evaluate((element) => element.getBoundingClientRect().top);
    expect(top, `${width}×${height}`).toBeGreaterThanOrEqual(height);
    expect(await clients.getAttribute("data-reveal")).toBeNull();
    await context.close();
  }
});

test("valdymo ciklas telpa ir jo judesį galima sustabdyti", async ({ browser, page }) => {
  await page.goto("/lt/");
  const context = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });
  const moving = await context.newPage();
  await moving.goto(new URL("/lt/paslaugos/diegimas/", page.url()).href);
  const cycle = moving.locator("section", { has: moving.getByRole("heading", { name: "Sistema dirba, žmogus sprendžia" }) });
  await expect(cycle.getByText("Sprendžia žmogus")).toHaveCount(3);
  await cycle.getByRole("button", { name: "Sustabdyti ciklo judesį" }).click();
  await expect(cycle.getByRole("button", { name: "Leisti ciklo judesį" })).toBeVisible();
  await expect(cycle.locator("path[pathLength]")).toHaveCSS("animation-play-state", "paused");
  await moving.setViewportSize({ width: 390, height: 800 });
  for (const text of await cycle.locator("li p").all()) {
    const box = (await text.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(370);
  }
  await context.close();
});
