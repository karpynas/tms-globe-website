import { defineConfig } from "@playwright/test";

/**
 * Browser tests of the website together with the TMS system: npx playwright test -c deploy
 *   BASE_URL     where both run, http://localhost by default
 *   MAILDEV_URL  http://localhost:1080 by default (published by deploy/local/docker-compose.website.yml)
 *   E2E_EMAIL, E2E_PASSWORD   a test user of the LOCAL database, without 2FA; without them sign-in is skipped
 * They send forms, so never run them against tmsglobe.com.
 */
export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: "list",
  use: { baseURL: process.env.BASE_URL ?? "http://localhost", locale: "lt-LT", viewport: { width: 1440, height: 900 } },
});
