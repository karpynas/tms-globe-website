/**
 * Checks the running website together with the TMS system: locally, on dev.tmsglobe.com or tmsglobe.com.
 *   node deploy/check.mjs http://localhost
 *   node deploy/check.mjs http://localhost --form   also sends one test request
 * Without --form nothing is sent or changed.
 */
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
const redirects = [
  ["/lt", "/lt/"], ["/lt/kainodara", "/lt/kainodara/"], ["/lt/about-us/", "/lt/apie-mus/"], ["/about-us/", "/en/about-us/"],
  ["/de/contacts/", "/de/kontakt/"], ["/lt/news/", "/lt/ziniu-centras/"], ["/lt/news/news/unknown/", "/lt/ziniu-centras/"],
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

// 3. System addresses must reach the system, not the website.
const system = [
  "/accounts/login/", "/lt/accounts/login/", "/de/accounts/login/", "/dashboard/", "/lt/dashboard/", "/lt/orders/", "/api/v1/orders/",
  "/o/token/", "/.well-known/oauth-authorization-server", "/mcp", "/admin/", "/lt/i18n/setlang/", "/static/images/favicon.png",
];
for (const path of system) {
  const response = await get(path);
  check(`${path} belongs to the system`, response.status < 500 && !isWebsite(await response.text()), String(response.status));
}
for (const path of ["/accounts/login/", "/lt/accounts/login/"]) check(`${path} opens`, (await get(path)).status === 200);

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
