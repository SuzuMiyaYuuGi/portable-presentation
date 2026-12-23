#!/usr/bin/env node
// Brand a copied deck for a client and/or the presenting company.
//   node scripts/apply-brand.mjs <deck.html> [--client <brand.json>] [--presenter <brand.json|techex>]
// Client brand: its colors become the deck palette (via apply-palette.mjs), its logo goes in
// every slide header mark, and its name is set as the brand label.
// Presenter brand: a "prepared by" credit strip on the first and last slide only, so the
// client stays the visual lead.
// brand.json: {"name":"...","tagline":"...","logo":"path-or-data-uri","logoOnDark":"...","logoOnLight":"...",
//              "colors":{"a1":"#hex","a2":"#hex","a3":"#hex"},"font":"Google Font family (optional)"}
import { COMPACT, STAGE } from "./media-modes.mjs";
import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const clientPath = opt("--client"), presenterArg = opt("--presenter");
const deck = args[0];
if (!deck || !(clientPath || presenterArg)) { console.error("usage: apply-brand.mjs <deck.html> [--client brand.json] [--presenter brand.json|techex]"); process.exit(2); }

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
async function loadBrand(p) {
  const file = p === "techex" ? path.join(here, "..", "assets", "brands", "techex", "brand.json") : path.resolve(p);
  const b = JSON.parse(await readFile(file, "utf8"));
  for (const k of ["logo", "logoOnDark", "logoOnLight"]) {
    if (b[k] && !b[k].startsWith("data:")) {
      const f = path.resolve(path.dirname(file), b[k]);
      const ext = path.extname(f).slice(1).toLowerCase();
      const mime = ext === "svg" ? "image/svg+xml" : ext === "jpg" ? "image/jpeg" : `image/${ext}`;
      b[k] = `data:${mime};base64,${(await readFile(f)).toString("base64")}`;
    }
    if (/^data:image\/svg\+xml/i.test(b[k]||"")) {
      const [header,...parts]=b[k].split(",");
      const svg=/;base64/i.test(header)?Buffer.from(parts.join(","),"base64").toString("utf8"):decodeURIComponent(parts.join(","));
      if (/<(?:linear|radial)Gradient\b|gradient\s*\(/i.test(svg)) {
        throw new Error(k+" contains a gradient. Use the approved solid logo or omit it to use the brand name.");
      }
    }
  }
  return b;
}

// Validate both sets of artwork before apply-palette can change the deck on disk.
const client = clientPath ? await loadBrand(clientPath) : null;
const presenter = presenterArg ? await loadBrand(presenterArg) : null;
let html = await readFile(deck, "utf8");

if (client) {
  const c = client;
  if (c.colors?.a1) {
    // a1-a3 always; bg0/bg1/ink/muted only when the brand defines its own field (brand.json "colors" or "neutrals")
    const pal = { ...(c.neutralsAsField ? c.neutrals : {}), ...c.colors };
    const spec = Object.entries(pal).filter(([k, v]) => /^(a1|a2|a3|bg0|bg1|ink|muted)$/.test(k) && /^#[0-9a-f]{6}$/i.test(v)).map(([k, v]) => `${k}=${v}`).join(",");
    const r = spawnSync(process.execPath, [path.join(here, "apply-palette.mjs"), deck, "--custom", spec], { stdio: "inherit" });
    if (r.status !== 0) process.exit(r.status ?? 1);
    html = await readFile(deck, "utf8");
  }
  if (c.logo || c.logoOnDark || c.logoOnLight) {
    // The client logo replaces the style icon in the header mark on every slide.
    // Chip color: logoBg if given, dark when only a light-on-dark logo exists, otherwise white.
    const onLight = c.logoOnLight || c.logo;
    const bg = /^#[0-9a-f]{3,8}$/i.test(c.logoBg ?? "") ? c.logoBg : (onLight ? "#fff" : "#101010");
    const src = bg === "#fff" ? (onLight || c.logoOnDark) : (c.logoOnDark || onLight);
    html = html.replace(/<div class="mark( brand-logo| brand-initials)?( long| wide)?"( style="[^"]*")?>[\s\S]*?<\/div>(?=<div class="brand-text">)/g, `<div class="mark brand-logo${c.logoWide ? " wide" : ""}" style="--logo-bg:${bg}"><img src="${src}" alt="${esc(c.name)}"></div>`);
  }
  if (!(c.logo || c.logoOnDark || c.logoOnLight) && c.name) {
    const ini = c.initials || c.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => [...w][0]).join("").toUpperCase();
    html = html.replace(/<div class="mark( brand-logo| brand-initials)?( long| wide)?"( style="[^"]*")?>[\s\S]*?<\/div>(?=<div class="brand-text">)/g, `<div class="mark brand-initials${[...ini].length > 2 ? " long" : ""}"><span>${esc(ini)}</span></div>`);
  }
  if (c.name) html = html.replace(/(<div class="brand-text"><strong>)[\s\S]*?(<\/strong>)/g, `$1${esc(c.name)}$2`);
  // the deck title names the client; export-deck copies it into the PDF and PPTX metadata
  if (c.name) html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(c.name)}${c.tagline ? " · " + esc(c.tagline) : ""}</title>`);
  // the first slide's subtitle is the deck's sample tagline; replace it with the client's
  if (c.tagline) html = html.replace(/(<div class="brand-text"><strong>[\s\S]*?<\/strong><span>)[^<]*(<\/span>)/, `$1${esc(c.tagline)}$2`);
  if (c.font && /^[A-Za-z0-9 ]+$/.test(c.font)) {
    const fam = c.font.replace(/ /g, "+");
    const link = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fam}:wght@400;600;700&display=swap" data-brand-font>`;
    html = html.replace(/<link[^>]*data-brand-font>\n?/g, "").replace("</head>", `${link}\n</head>`);
    // The client face sets body text; display faces stay with the style (megatype Anton, classic Cormorant).
    html = html.replace(/\nhtml\[data-style\]\{--(display|sans):"[^"]*",[^}]*\} \/\* brand-font \*\/\n?/g, "").replace("</style>", `\nhtml[data-style][data-style]{--sans:"${c.font}","Leelawadee UI",Tahoma,sans-serif} /* brand-font */\n</style>`);
  }
}

if (presenter) {
  const p = presenter;
  const strip = (where) => `<div class="presenter-credit" data-where="${where}"><span>${where === "first" ? "Prepared by" : "Presented by"}</span>${p.logo ? `<img src="${p.logo}" alt="${esc(p.name)}">` : `<b>${esc(p.name)}</b>`}${p.tagline ? `<em>${esc(p.tagline)}</em>` : ""}</div>`;
  html = html.replace(/<div class="presenter-credit"[\s\S]*?<\/div>/g, ""); // re-running replaces, never stacks
  const slides = [...html.matchAll(/<section class="slide[^"]*">/g)];
  if (slides.length) {
    const last = slides[slides.length - 1];
    // Insert before the footer of the last slide, then the first (offsets stay valid going backwards).
    const lastFooter = html.indexOf('<div class="footer">', last.index);
    html = html.slice(0, lastFooter) + strip("last") + html.slice(lastFooter);
    const firstFooter = html.indexOf('<div class="footer">', slides[0].index);
    html = html.slice(0, firstFooter) + strip("first") + html.slice(firstFooter);
  }
}

html = html.replace(/<style id="brand-layer">[\s\S]*?<\/style>\n/, "");
html = html.replace("</head>", `<style id="brand-layer">
.mark:is(.brand-logo,.brand-initials),.mark:is(.brand-logo,.brand-initials)>*{transform:none!important}
.mark:is(.brand-logo,.brand-initials){border-radius:8px!important;clip-path:none!important}
.mark.brand-logo{background:var(--logo-bg,#fff)!important;padding:6px;box-shadow:none}
.mark.brand-initials{font-weight:800;font-size:18px;letter-spacing:.02em;line-height:1}
.mark.brand-initials.long{font-size:13px}
.mark.brand-logo.wide{width:auto!important;min-width:44px;max-width:150px;padding:6px 10px}
.mark.brand-logo.wide img{width:auto;max-height:100%}
.mark.brand-logo img{width:100%;height:100%;object-fit:contain;display:block}
.presenter-credit{position:absolute;z-index:4;right:var(--credit-x,56px);bottom:calc(var(--credit-y,26px) + 26px);display:flex;align-items:center;gap:12px;margin:0;padding:8px 14px;border-radius:6px;background:var(--credit-bg,#101010);color:#f4f0e8;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.presenter-credit img{height:18px;width:auto;display:block}
.presenter-credit img~em{display:none}
.presenter-credit em{font-style:normal;color:#ffd000;letter-spacing:.12em}
@media ${COMPACT}{.mark.brand-logo.wide{max-width:96px;min-width:0;flex:none}.brand:has(.wide) .brand-text{min-width:0}.presenter-credit{position:relative;right:auto;bottom:auto;justify-self:start;margin:12px 0}.slide:has(.presenter-credit){grid-template-rows:auto minmax(min-content,1fr) auto auto!important}}
@media ${STAGE}, print{.slide:has(.presenter-credit) .content{padding-bottom:34px}}
</style>\n</head>`);
await writeFile(deck, html);
console.log(`branded ${deck}${clientPath ? " · client " + clientPath : ""}${presenterArg ? " · presenter " + presenterArg : ""}`);
