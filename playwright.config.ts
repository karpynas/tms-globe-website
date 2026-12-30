import { defineConfig } from "@playwright/test";

/** Tikrinama sukompiliuota svetainė: prieš testus paleiskite npm run build. */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 6,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "github" : "line",
  use: { baseURL: "http://localhost:3310", locale: "lt-LT", trace: "off", contextOptions: { reducedMotion: "reduce" } },
  projects: [
    { name: "kompiuteris", testIgnore: "mobile.spec.ts", use: { viewport: { width: 1440, height: 900 } } },
    { name: "telefonas", testMatch: ["pages.spec.ts", "languages.spec.ts", "mobile.spec.ts"], use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: "plansete", testMatch: ["pages.spec.ts", "languages.spec.ts"], use: { viewport: { width: 820, height: 1180 } } },
  ],
  webServer: [
    { command: "npx next start -p 3310", url: "http://localhost:3310/lt/", reuseExistingServer: false },
    {
      command: "npx next start -p 3311",
      url: "http://localhost:3311/prieiga/",
      env: { SITE_PASSWORD: "testinis-slaptazodis" },
      reuseExistingServer: false,
    },
  ],
});
