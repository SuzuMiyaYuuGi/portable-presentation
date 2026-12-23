#!/usr/bin/env node
// Puts an engine on a theme template or on a finished deck. The engine is plain JavaScript in ../engines; the deck stays one file.
// usage: node compose-deck.mjs --theme <id> --engine <name[+addon]> --out deck.html     start a deck
//        node compose-deck.mjs --deck deck.html --engine <name[+addon]> [--out new.html]   add or swap the engine of a deck
//        node compose-deck.mjs --list
import { realpathSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const home = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const VIEWS = { deck: "เต็มจอ ไม่มีปุ่มค้าง", proposal: "แถบควบคุมล่าง สารบัญ ที่มา สลับภาษา เน้นทีละหัวข้อ", scroll: "เลื่อนอ่านต่อเนื่องพร้อมสารบัญข้าง", canvas: "ทุกหน้าอยู่บนกระดานเดียว กล้องวิ่งและซูม" };
export const ADDONS = { presenter: "หน้าต่างผู้พูด โน้ต เวลา เลเซอร์", kiosk: "เล่นวนเองบนจอหน้างาน" };
const BLOCK = /\n?<!-- presgen:engine -->[\s\S]*?<!-- \/presgen:engine -->/;

export async function engineBlock(spec) {
  const names = spec.split("+");
  const unknown = names.filter((n) => !(n in VIEWS) && !(n in ADDONS));
  if (unknown.length) throw new Error(`unknown engine: ${unknown.join(", ")} (use --list)`);
  const views = names.filter((n) => n in VIEWS);
  if (views.length > 1) throw new Error(`one view engine at a time: ${views.join(", ")}`);
  if (names.includes("kiosk") && names.includes("presenter")) throw new Error("kiosk runs without a speaker: do not combine it with presenter");
  // the view first: an add-on puts its button into the bar the view made
  const order = [views[0] ?? "deck", ...names.filter((n) => n in ADDONS)];
  const js = [`document.documentElement.dataset.engine=${JSON.stringify(order.join("+"))};`];
  for (const name of ["_kit", ...order]) js.push(await readFile(path.join(home, "engines", `${name}.js`), "utf8"));
  return `\n<!-- presgen:engine -->\n<script data-presgen-engine="${order.join("+")}">\n${js.join("\n")}</script>\n<!-- /presgen:engine -->`;
}

export async function compose(html, spec) {
  if (!html.includes("/* ENGINE_JS_END */")) throw new Error("not a portable-presentation deck: ENGINE_JS_END is missing");
  const block = await engineBlock(spec), clean = html.replace(BLOCK, ""), end = clean.lastIndexOf("</body>");
  if (end < 0) throw new Error("</body> is missing");
  return clean.slice(0, end).replace(/\n$/, "") + block + "\n" + clean.slice(end);
}

async function main() {
  const a = process.argv.slice(2), opt = (k) => (a.includes(k) ? a[a.indexOf(k) + 1] : undefined);
  if (a.includes("--list")) { for (const [k, v] of [...Object.entries(VIEWS), ...Object.entries(ADDONS).map(([n, d]) => ["+" + n, d])]) console.log(k.padEnd(11), v); return; }
  const theme = opt("--theme"), deck = opt("--deck"), engine = opt("--engine"), out = opt("--out") ?? deck;
  if (!engine || !out || !theme === !deck || (theme && !/^[a-z0-9]+$/.test(theme))) throw new Error("usage: compose-deck.mjs (--theme <id> | --deck <file>) --engine <name[+addon]> --out <file>");
  const src = deck ?? path.join(home, "assets", "templates", `${theme}.html`);
  await writeFile(out, await compose(await readFile(src, "utf8"), engine));
  console.log(`${out}: ${theme ?? path.basename(deck)} × ${engine}`);
}
if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) main().catch((e) => { console.error(e.message); process.exitCode = 2; });
