/**
 * Oficiali versija aplanke release/: htdocs/ – svetainės failai, nginx/ – serverio taisyklės (deploy/README.md).
 *   npm run release
 * Reikia Node.js 22.15 ar naujesnės. SITE_URL nurodomas tik tada, kai domenas kitas.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import module from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");
const release = path.join(root, "release");
const env = { ...process.env, SITE_MODE: "production", SITE_URL: process.env.SITE_URL ?? "https://tmsglobe.com", NEXT_PUBLIC_SYSTEM_URL: "" };
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, env, stdio: "inherit" });
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true, recursive: true }).filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
const toUrl = (file) => `/${path.relative(out, file).split(path.sep).join("/")}`;

fs.rmSync(out, { recursive: true, force: true });
run("scripts/i18n.mjs");
run("node_modules/next/dist/bin/next", "build");

// Surenkant su „Windows“ Next.js šiuos failus sudeda į aplankus, o naršyklė jų ieško su taškais varde.
for (const file of files(out)) {
  const url = toUrl(file);
  const at = url.indexOf("/__next.");
  if (at < 0 || !url.slice(at + 1).includes("/")) continue;
  fs.renameSync(file, path.join(out, url.slice(0, at), url.slice(at + 1).replaceAll("/", ".")));
}
for (const entry of fs.readdirSync(out, { withFileTypes: true, recursive: true })) {
  if (entry.isDirectory() && entry.name.startsWith("__next.")) fs.rmSync(path.join(entry.parentPath, entry.name), { recursive: true, force: true });
}
// Šių puslapių nginx nenaudoja: ko nėra svetainėje, perduodama TMS sistemai.
for (const name of ["404", "404.html", "_not-found"]) fs.rmSync(path.join(out, name), { recursive: true, force: true });

// Vaizdų dydžiai pagal lib/imageLoader.ts.
const images = path.join(out, "images");
const sources = fs.readdirSync(images).filter((name) => name.endsWith(".webp"));
for (const width of [640, 1080, 1920]) {
  fs.mkdirSync(path.join(images, `w${width}`), { recursive: true });
  await Promise.all(sources.map(async (name) => {
    const source = path.join(images, name);
    const target = path.join(images, `w${width}`, name);
    if ((await sharp(source).metadata()).width <= width) return fs.copyFileSync(source, target);
    await sharp(source).resize(width).webp({ quality: 85 }).toFile(target);
  }));
}

// Senų adresų lentelė nginx. Tas pats sąrašas veikia ir bandomojoje versijoje (lib/redirects.ts).
module.registerHooks({
  resolve: (specifier, context, next) =>
    specifier.startsWith(".") && !path.extname(specifier) ? next(`${specifier}.ts`, context) : next(specifier, context),
});
const { nginxRedirects } = await import(pathToFileURL(path.join(root, "lib/redirects.ts")).href);
const redirects = nginxRedirects();

let commit = "nežinoma";
try {
  commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
} catch {}
const pages = files(out).map(toUrl).filter((url) => url.endsWith("/index.html"));
const gate = files(out).filter((file) => /prieiga|api\//.test(toUrl(file)) || (/\.(html|js)$/.test(file) && fs.readFileSync(file, "utf8").includes("tms_prieiga")));
if (gate.length) throw new Error(`Oficialioje versijoje liko slaptažodžio lango failų: ${gate.join(", ")}`);
// Domenas bendras su TMS sistema: svetainė negali užimti jos adresų. Sąrašas – sistemos src/project/urls.py.
const siteOnly = /^\/(_next|images)\/|^\/(icon\.svg|apple-icon\.png|icon-512\.png|logo-tms-globe\.svg|og-tms-globe\.png|robots\.txt|sitemap\.xml)$|^\/(lt|en|de|pl|fr|es|it|ru|uk)\//;
const systemPages = /^\/[a-z]{2}\/(accounts|dashboard|invoices|orders|trips|news|i18n|jsi18n)\//;
const collisions = files(out).map(toUrl).filter((url) => !siteOnly.test(url) || systemPages.test(url));
if (collisions.length) throw new Error(`Failai užimtų TMS sistemos adresus arba jų nerodytų nginx: ${collisions.slice(0, 10).join(", ")}`);

const count = files(out).length;

fs.rmSync(release, { recursive: true, force: true });
fs.mkdirSync(release);
fs.cpSync(out, path.join(release, "htdocs"), { recursive: true });
fs.cpSync(path.join(root, "deploy/nginx"), path.join(release, "nginx"), { recursive: true });
fs.writeFileSync(path.join(release, "nginx/website-redirects.map"), redirects.permanent);
fs.writeFileSync(path.join(release, "nginx/website-redirects-temporary.map"), redirects.temporary);
fs.writeFileSync(path.join(release, "version.txt"), `${commit} ${new Date().toISOString()}\n`);
console.log(`\nrelease/ paruoštas: ${pages.length} puslapiai (-ių), ${count} failai (-ų).`);
