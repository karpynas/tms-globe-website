/**
 * Checks the running website together with the TMS system: locally, on dev.tmsglobe.com or tmsglobe.com.
 *   node deploy/check.mjs http://localhost
 *   node deploy/check.mjs http://localhost --form                 also sends one test request
 *   node deploy/check.mjs http://localhost --save before.json     only records how the system answers now
 *   node deploy/check.mjs http://localhost --compare before.json  also compares with that record
 * Record before the website is switched on and compare after: sign-in, 2FA, invitations, dashboard, API, OAuth and
 * MCP addresses must answer the same. Without --form nothing is sent or changed.
 */
import fs from "node:fs";

const base = (process.argv[2] ?? "").replace(/\/$/, "");
if (!/^https?:\/\//.test(base)) throw new Error("Give an address, e.g.: node deploy/check.mjs http://localhost");

const problems = [];
let count = 0;
const check = (name, ok, details = "") => {
  count += 1;
  if (!ok) problems.push(`${name} ${details}`.trim());
};
const get = (path, headers = {}) => fetch(base + path, { redirect: "manual", headers, signal: AbortSignal.timeout(20_000) });
const target = (response) => {
  const location = response.headers.get("location");
  return location === null ? null : new URL(location, base).pathname;
};
const isWebsite = (text) => text.includes("/_next/static/");
const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined);
const [saveFile, compareFile] = [option("--save"), option("--compare")];

/** Languages of the system (src/project/settings/regional.py); English has no prefix there. */
const systemLocales = ["", "/lt", "/de", "/fr", "/es", "/pl", "/it", "/ru"];
/** Public answers of the main addresses in src/project/urls.py. Nobody is signed in, so work pages redirect to sign-in. */
const systemPaths = [
  "/accounts/login/", "/accounts/login/?next=/dashboard/", "/accounts/login/verify/", "/accounts/password/change/",
  "/accounts/password/set/", "/accounts/profile/", "/accounts/invite/not-valid/", "/accounts/invite/00000000-0000-4000-8000-000000000000/",
  "/accounts/security/authenticator/", "/accounts/security/passkeys/", "/dashboard/", "/dashboard/client-orders/",
  "/dashboard/order-inbox/", "/invoices/pdf/none/download/", "/orders/pdf/none/download/", "/orders/files/none.pdf",
  "/trips/pdf-order/none/download/", "/i18n/setlang/", "/jsi18n/",
];
const globalPaths = [
  "/admin/login/", "/rosetta/", "/api/v1/orders/", "/api/v1/api-token-auth/", "/api/v1/driver/me/", "/o/authorize/", "/o/token/",
  "/.well-known/oauth-authorization-server", "/.well-known/oauth-protected-resource/mcp", "/mcp", "/static/images/favicon.png",
  "/static/none.css", "/media/none.pdf", "/protected/none.pdf", "/uk/accounts/login/", "/en/accounts/login/", "/lt/no-such-page/",
];
/** POST without a CSRF token or credentials: refused by the system, but it shows that POST gets there. */
const postPaths = ["/accounts/login/", "/lt/accounts/login/", "/o/token/", "/api/v1/api-token-auth/", "/mcp", "/lt/i18n/setlang/"];

async function systemSnapshot() {
  const requests = [
    ...systemLocales.flatMap((locale) => systemPaths.map((path) => ["GET", locale + path])),
    ...globalPaths.map((path) => ["GET", path]),
    ...postPaths.map((path) => ["POST", path]),
  ];
  const answers = {};
  const waiting = [...requests];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let next; (next = waiting.shift()); ) {
      const [method, path] = next;
      const response = await fetch(base + path, { method, redirect: "manual", signal: AbortSignal.timeout(20_000) });
      const location = response.headers.get("location");
      answers[`${method} ${path}`] = {
        status: response.status,
        location: location && new URL(location, base).pathname + new URL(location, base).search,
        type: response.headers.get("content-type"),
        cookies: response.headers.getSetCookie().map((cookie) => cookie.split("=")[0]).sort(),
        website: isWebsite(await response.text()),
      };
    }
  }));
  return Object.fromEntries(requests.map(([method, path]) => [`${method} ${path}`, answers[`${method} ${path}`]]));
}

if (saveFile) {
  const snapshot = await systemSnapshot();
  fs.writeFileSync(saveFile, JSON.stringify(snapshot, null, 1));
  console.log(`Recorded ${Object.keys(snapshot).length} answers in ${saveFile}.`);
  process.exit();
}

// 1. Every page.
const sitemap = await (await get("/sitemap.xml")).text();
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((match) => match[1]);
check("sitemap.xml has 261 pages", pages.length === 261, `found ${pages.length}`);
const queue = [...pages];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let page; (page = queue.pop()); ) {
    const response = await get(page);
    const html = await response.text();
    check(page, response.status === 200 && isWebsite(html), `status ${response.status}`);
    check(`${page}: can be indexed`, !/<meta name="robots" content="[^"]*noindex/.test(html));
    check(`${page}: sets no cookies`, response.headers.getSetCookie().length === 0);
    check(`${page}: no password page`, !html.includes('action="/api/prieiga/"'));
  }
}));

// 2. Language of the start page, redirects, headers.
const languages = [
  [{ "accept-language": "de-DE,de;q=0.9" }, "/de/"],
  [{ "accept-language": "sv-SE" }, "/en/"],
  [{ "accept-language": "de-DE", cookie: "django_language=lt" }, "/lt/"],
];
for (const [headers, expected] of languages) {
  const response = await get("/", headers);
  check(`/ → ${expected}`, response.status === 302 && target(response) === expected, `${response.status} ${target(response)}`);
}
// Every old address, when the release folder is at hand (a list for each kind of redirect).
const maps = [["website-redirects.map", 308], ["website-redirects-temporary.map", 307]];
for (const [name, status] of maps) {
  const file = new URL(`../release/nginx/${name}`, import.meta.url);
  const lines = fs.existsSync(file) ? fs.readFileSync(file, "utf8").matchAll(/^~\^(\S+?)(?:\/\?\$)? (\S+);$/gm) : [];
  for (const [, from, to] of lines) {
    const old = status === 308 ? `${from}/` : `${from}news/unknown/`;
    const response = await get(old);
    check(`${old} → ${to}`, response.status === status && target(response) === to, `${response.status} ${target(response)}`);
    check(`${old}: the new page exists`, pages.includes(to), to);
  }
}
const redirects = [
  ["/lt", "/lt/"], ["/lt/kainodara", "/lt/kainodara/"], ["/lt/about-us/", "/lt/apie-mus/"], ["/about-us/", "/en/about-us/"],
  ["/de/contacts/", "/de/kontakt/"], ["/lt/news/", "/lt/ziniu-centras/"],
  ["/news/news/remontu-modulis-naujas-funkcionalumas-is-tms-globe/", "/en/tms-system/repair-management/"],
];
for (const [from, to] of redirects) {
  const response = await get(from);
  check(`${from} → ${to}`, response.status === 308 && target(response) === to, `${response.status} ${target(response)}`);
}
const home = await get("/lt/");
for (const name of ["content-security-policy", "x-frame-options", "x-content-type-options", "referrer-policy"]) check(`header ${name}`, home.headers.has(name));
check("pages are not cached", home.headers.get("cache-control") === "no-cache", home.headers.get("cache-control") ?? "");
const asset = (await home.text()).match(/\/_next\/static\/[^"]+\.js/)?.[0];
const assetResponse = await get(asset);
check("script files", assetResponse.status === 200 && /immutable/.test(assetResponse.headers.get("cache-control") ?? ""), String(assetResponse.status));
const robots = await (await get("/robots.txt")).text();
check("robots.txt", robots.includes("Allow: /") && robots.includes("sitemap.xml"));

// 3. System addresses must reach the system, not the website, in every language.
const before = compareFile && JSON.parse(fs.readFileSync(compareFile, "utf8"));
const now = await systemSnapshot();
for (const [path, answer] of Object.entries(now)) {
  check(`${path} belongs to the system`, !answer.website && answer.status < 500, String(answer.status));
  if (before) check(`${path} answers as before`, JSON.stringify(before[path]) === JSON.stringify(answer), `${JSON.stringify(before[path])} -> ${JSON.stringify(answer)}`);
}
for (const locale of systemLocales) check(`${locale}/accounts/login/ opens`, now[`GET ${locale}/accounts/login/`].status === 200);

// 4. The form endpoint. Wrong requests must be refused (no e-mail is sent).
const send = (body, origin = base) =>
  fetch(`${base}/api/v1/website/requests/`, { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });
const foreign = await send({}, "https://example.com");
check("a form from another site is refused", foreign.status === 403, String(foreign.status));
const empty = await send({});
check("an empty form is refused", empty.status === 400, String(empty.status));
if (process.argv.includes("--form")) {
  const sent = await send({ kind: "demo", locale: "lt", page: "/lt/", company: "Test request", name: "deploy/check.mjs", contact: "test@example.com", message: "Checking the form" });
  check("the test request is sent", sent.status === 201, String(sent.status));
}

console.log(problems.length ? `Failed: ${problems.length} of ${count}:\n${problems.slice(0, 40).join("\n")}` : `All good: ${count} checks.`);
process.exitCode = problems.length ? 1 : 0;
