#!/usr/bin/env node
// Writes themes/<id>.md from the generated templates. The design half is written by ../../design/scripts/gen-design-docs.mjs.
// Only the block between the generated markers is rewritten; hand-written text around it is kept.
// usage: node scripts/gen-theme-docs.mjs [--only id,id] [--check]
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { paletteCatalog } from "./palette-catalog.mjs";

const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const START = "<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->";
const END = "<!-- generated:end -->";

const PATTERNS = [
  ["s-cover", /\bs-cover\b/], ["split", /\bl-split\b/], ["poster", /\bl-poster\b/], ["chapter", /\bl-chapter\b/],
  ["agenda", /class="agenda\b/], ["spotlight", /\bl-spotlight\b/], ["stat grid", /\bgrid-4\b/], ["bars", /class="bars\b/],
  ["rings", /class="rings\b/], ["line chart", /class="chart\b/], ["table", /\bmini-table\b/], ["bento", /class="bento\b/],
  ["flow", /class="flow\b/], ["timeline", /class="timeline\b/], ["itinerary", /class="itinerary\b/], ["compare", /class="matrix\b/],
  ["docket", /class="docket\b/], ["decision", /class="decision\b/], ["pricing", /class="pricing\b/], ["menu", /class="menu\b/],
  ["mosaic", /class="mosaic\b/], ["team", /class="team\b/], ["testimonial", /class="testimonial\b/], ["quote", /class="quote\b/],
  ["hotspots", /class="hotspots\b/], ["before/after", /class="ba\b/], ["flip", /class="flip\b/], ["tabs", /class="tabs\b/],
  ["rail", /class="rail\b/], ["tilt", /data-tilt/], ["lightbox", /data-zoom/], ["fragments", /data-step/], ["stamp", /\bstamp\b/],
];

const INTERACTION = new Set(["hotspots", "before/after", "flip", "tabs", "rail", "tilt", "lightbox", "fragments"]);

const styleOf = (html) => html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
const textOf = (s) => s.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const cell = (s) => String(s).replace(/\|/g, "\\|");

// split "a:b;c:d" on ; outside parentheses and quotes
function decls(body) {
  const out = []; let depth = 0, q = null, cur = "";
  for (const ch of body) {
    if (q) { if (ch === q) q = null; }
    else if (ch === '"' || ch === "'") q = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === ";" && depth === 0) { out.push(cur); cur = ""; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((d) => d.trim()).filter((d) => d.startsWith("--")).map((d) => {
    const i = d.indexOf(":");
    return [d.slice(0, i).trim(), d.slice(i + 1).replace(/\s+/g, " ").trim()];
  });
}

const keyframes = (css) => new Set(Array.from(css.matchAll(/@keyframes\s+([\w-]+)/g), (m) => m[1]));
const classesIn = (sel) => Array.from(sel.matchAll(/\.([a-zA-Z_][\w-]*)/g), (m) => m[1]);

// which engine to offer first, by what the theme is usually used for; every theme works with every engine
const ENGINE = { government: "proposal", corporate: "proposal", finance: "proposal", project: "proposal", tech: "proposal", science: "proposal", story: "canvas", culture: "canvas", creative: "canvas", travel: "scroll", food: "scroll", agriculture: "scroll", lifestyle: "scroll", health: "scroll", nonprofit: "scroll", product: "deck", event: "deck+presenter", education: "deck+presenter", sport: "deck+presenter" };

function analyze(id, html, base) {
  const css = styleOf(html);
  const S = `[data-style="${id}"]`;
  const name = html.match(/<title>(.*?)\s+—/)?.[1] ?? id;
  const meta = (k) => html.match(new RegExp(`<meta name="presgen:${k}" content="([^"]*)"`))?.[1] ?? "—";
  const transition = html.match(/<html[^>]*data-transition="([^"]*)"/)?.[1] ?? "—";
  const fontUrl = html.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"]+/)?.[0]?.replace(/&amp;/g, "&") ?? "";
  const fonts = Array.from(fontUrl.matchAll(/family=([^:&]+)(?::([^&]+))?/g), (m) =>
    `${decodeURIComponent(m[1]).replace(/\+/g, " ")}${m[2] ? ` (${m[2].replace(/^[a-z,]*@/, "")})` : ""}`);

  // tokens: engine :root, then every exact html[data-style=id]{…} rule in source order
  const tokens = new Map(decls(base.css.match(/:root\s*\{([^}]*)\}/)?.[1] ?? "").map(([k, v]) => [k, { v, own: false }]));
  for (const m of css.matchAll(new RegExp(`html\\[data-style="${id}"\\]\\s*\\{([^}]*)\\}`, "g")))
    for (const [k, v] of decls(m[1])) tokens.set(k, { v, own: true });

  // shared layers: classes in style-agnostic rules (html[data-style] …) of the build
  const shared = new Set();
  for (const m of css.matchAll(/([^{}]+)\{/g)) if (!m[1].includes("[data-style=")) classesIn(m[1]).forEach((c) => shared.add(c));
  const own = new Set();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!m[1].includes(S) || /^\s*display:\s*none\s*;?\s*$/.test(m[2])) continue; // hiding engine layers is not ownership
    for (const c of classesIn(m[1])) if (!base.classes.has(c) && !shared.has(c)) own.add(c);
  }
  const frames = [...keyframes(css)].filter((k) => !base.frames.has(k));

  const icons = new Map();
  for (const m of html.matchAll(/data-icon="([\w-]+)" data-weight="(\w+)"/g)) {
    const key = m[2];
    if (!icons.has(key)) icons.set(key, new Set());
    icons.get(key).add(m[1]);
  }

  const sections = html.split(/(?=<section class="slide)/).slice(1).map((s) => s.split(/<div class="progress"/)[0]);
  const slides = sections.map((s, i) => ({
    n: i + 1,
    cls: s.match(/^<section class="([^"]*)"/)[1].replace(/\bslide\b|\bactive\b/g, "").trim() || "—",
    patterns: PATTERNS.filter(([, re]) => re.test(s)).map(([p]) => p),
    title: textOf(s.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)?.[1] ?? "") || "—",
  }));
  const interaction = PATTERNS.filter(([p]) => INTERACTION.has(p)).filter(([, re]) => re.test(html)).map(([p]) => p);
  return { id, name, category: meta("category"), register: meta("register"), transition, fontUrl, fonts, tokens, own, frames, icons, slides, interaction };
}

function implementBlock(t) {
  const pal = paletteCatalog[t.id];
  return [
    "## Reference data", "",
    "```bash", `cp assets/templates/${t.id}.html <deck.html>`, "awk 'length < 4000' <deck.html>   # read without inline art and icon lines", "```", "",
    "### Engine", "",
    `Offer \`${ENGINE[t.category] ?? "deck"}\` first for \`${t.category}\` occasions; the user decides. See [../engines/README.md](../engines/README.md).`, "",
    "```bash", `node scripts/compose-deck.mjs --theme ${t.id} --engine ${ENGINE[t.category] ?? "deck"} --out <draft.html>`, "```", "",
    "### Palette alternates", "",
    pal ? `${Object.keys(pal).map((p) => `\`${p}\``).join(", ")} — \`node scripts/apply-palette.mjs <deck.html> <name>\`` : "None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.", "",
    "### Sample sequence", "",
    "| # | Section classes | Patterns | Headline |", "|---|---|---|---|",
    ...t.slides.map((s) => `| ${s.n} | ${cell(s.cls)} | ${cell(s.patterns.join(", ") || "—")} | ${cell(s.title.slice(0, 80))} |`), "",
    "### Style-owned classes", "",
    t.own.size ? [...t.own].sort().map((c) => `\`.${c}\``).join(" ") : "None beyond the engine classes.", "",
    "### Interaction in the sample", "",
    t.interaction.length ? t.interaction.join(", ") : "None.",
  ].join("\n");
}

const skeleton = {
  implement: (t) => `# ${t.name}: implement\n\nRead this while building a deck from \`assets/templates/${t.id}.html\`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/${t.id}/DESIGN.md).\n\n`,
};

function merge(existing, block, head) {
  const gen = `${START}\n${block}\n${END}\n`;
  if (existing == null) return head + gen;
  const a = existing.indexOf(START), b = existing.indexOf(END);
  if (a < 0 || b < 0) return `${existing.trimEnd()}\n\n${gen}`;
  return existing.slice(0, a) + gen + existing.slice(b + END.length).replace(/^\n/, "");
}

async function main() {
  const argv = process.argv.slice(2);
  const check = argv.includes("--check");
  const oi = argv.indexOf("--only");
  const only = oi >= 0 ? new Set(argv[oi + 1].split(",")) : null;
  const engine = await readFile(path.join(skill, "template.html"), "utf8");
  const baseCss = styleOf(engine);
  // a class is engine-owned if the engine file names it anywhere (CSS, markup, or script)
  const engineWords = new Set(engine.match(/[a-zA-Z_][\w-]*/g));
  const base = { css: baseCss, classes: { has: (c) => engineWords.has(c) || c === "ph-icon" }, frames: keyframes(baseCss) };
  await mkdir(path.join(skill, "themes"), { recursive: true });
  const ids = (await readdir(path.join(skill, "assets", "templates"))).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).filter((id) => !only || only.has(id)).sort();
  let stale = 0;
  for (const id of ids) {
    const t = analyze(id, await readFile(path.join(skill, "assets", "templates", `${id}.html`), "utf8"), base);
    for (const [kind, block] of [["implement", implementBlock(t)]]) {
      const file = path.join(skill, "themes", `${id}.md`);
      const existing = await readFile(file, "utf8").catch(() => null);
      const next = merge(existing, block, skeleton[kind](t));
      if (next === existing) continue;
      stale++;
      if (check) console.error(`stale: themes/${id}.md`);
      else await writeFile(file, next, "utf8");
    }
  }
  console.log(`${check ? "checked" : "wrote"} ${ids.length} themes, ${stale} file(s) ${check ? "stale" : "changed"}`);
  if (check && stale) process.exitCode = 1;
}

main().catch((e) => { console.error(e.stack || e.message); process.exitCode = 2; });
