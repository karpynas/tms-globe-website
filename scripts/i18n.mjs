/**
 * Surenka visus verčiamus tekstus į content/translations/keys.json ir praneša, ko kalbų failuose trūksta.
 *   npm run i18n            – atnaujina sąrašą
 *   npm run i18n -- --clean – dar ir pašalina nebenaudojamus vertimus
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const parse = (file) => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const list = (dir) =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? list(`${dir}/${entry.name}`) : /\.tsx?$/.test(entry.name) ? [`${dir}/${entry.name}`] : [],
  );

const technicalKeys = new Set([...read("lib/i18n/core.ts").split("technicalKeys = new Set([")[1].split("])")[0].matchAll(/"(\w+)"/g)].map((m) => m[1]));
/** Neverčiama: be raidžių, techniniai pavadinimai, adresai. */
const isText = (text) => /\p{L}/u.test(text) && !/^[a-z][a-zA-Z0-9-]*$/.test(text) && !/^(\/|#|https?:|mailto:|tel:|use client)/.test(text);

/** Turinio failai: visi tekstai, išskyrus technines reikšmes. */
function contentTexts(file) {
  const found = [];
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node) || ts.isElementAccessExpression(node)) return;
    if (ts.isPropertyAssignment(node) && technicalKeys.has(node.name.getText().replace(/"/g, ""))) return;
    if (ts.isPropertyAssignment(node)) return visit(node.initializer);
    if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && isText(node.text)) found.push(node.text);
    ts.forEachChild(node, visit);
  };
  visit(parse(file));
  return found;
}

/** Komponentai: t("…"), msg("…") ir <T text="…" />. */
function codeTexts(file) {
  const found = [];
  const strings = (node) => {
    if (ts.isStringLiteral(node)) found.push(node.text);
    else if (ts.isConditionalExpression(node)) [node.whenTrue, node.whenFalse].forEach(strings);
  };
  const visit = (node) => {
    if (ts.isCallExpression(node) && ["t", "msg", "i18n.t"].includes(node.expression.getText()) && node.arguments[0]) strings(node.arguments[0]);
    if (ts.isJsxAttribute(node) && node.name.getText() === "text" && node.parent.parent.tagName.getText() === "T") strings(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(parse(file));
  return found;
}

const unique = (items) => [...new Set(items)];
const isScene = (file) => /\/scene\/(\w+Scene|SystemList)\.tsx$/.test(file);
const code = ["components", "app", "lib"].flatMap(list);
const shared = ["content/special.ts", "content/navigation.ts", "content/forms.ts"];

const client = { ui: unique([...code.filter((file) => !isScene(file) && !file.startsWith("lib/")).flatMap(codeTexts), ...shared.flatMap(contentTexts)]) };
for (const file of code.filter(isScene)) {
  const name = path.basename(file, ".tsx");
  if (name === "SystemList") continue;
  client[name] = unique([...codeTexts(file), ...(read(file).includes('"./SystemList"') ? codeTexts("components/scene/SystemList.tsx") : [])]);
}
const pages = Object.fromEntries(["content/scenes.ts", ...list("content/pages")].map((file) => [file, unique(contentTexts(file))]));
const all = unique([...Object.values(client).flat(), ...code.filter((file) => file.startsWith("lib/")).flatMap(codeTexts), ...Object.values(pages).flat()]);

fs.writeFileSync(path.join(root, "content/translations/keys.json"), `${JSON.stringify({ client, all }, null, 1)}\n`);
console.log(`Verčiamų tekstų: ${all.length}`);

for (const file of fs.readdirSync(path.join(root, "content/translations")).filter((name) => /^[a-z]{2}\.json$/.test(name))) {
  const translations = JSON.parse(read(`content/translations/${file}`));
  const missing = all.filter((key) => !translations[key]);
  const unused = Object.keys(translations).filter((key) => !all.includes(key));
  if (process.argv.includes("--clean") && unused.length) {
    const kept = Object.fromEntries(all.filter((key) => key in translations).map((key) => [key, translations[key]]));
    fs.writeFileSync(path.join(root, "content/translations", file), `${JSON.stringify(kept, null, 1)}\n`);
  }
  console.log(`${file}: trūksta ${missing.length}, nebenaudojama ${unused.length}`);
  if (missing.length) console.log(missing.slice(0, 5).map((key) => `  – ${key}`).join("\n"));
}
