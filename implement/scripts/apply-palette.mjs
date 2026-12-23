#!/usr/bin/env node
// Apply a palette to a copied deck.
//   node scripts/apply-palette.mjs <deck.html> <palette-name>
//   node scripts/apply-palette.mjs <deck.html> --custom a1=#hex,a2=#hex,a3=#hex[,bg0=,bg1=,ink=,muted=]
//   node scripts/apply-palette.mjs --list [style]
// Rewrites the html[data-style] token line and every literal occurrence of the
// original token colors in the style block, so hard-coded accents follow the swap.
import { readFile, writeFile } from "node:fs/promises";
import { paletteCatalog } from "./palette-catalog.mjs";

const TOKENS = ["a1", "a2", "a3", "bg0", "bg1", "ink", "muted", "glass", "soft"];
const args = process.argv.slice(2);

if (args[0] === "--list") {
  const styles = args[1] ? [args[1]] : Object.keys(paletteCatalog);
  for (const s of styles) {
    if (!paletteCatalog[s]) { console.error(`unknown style: ${s}`); process.exit(1); }
    console.log(`${s}:`);
    for (const [name, p] of Object.entries(paletteCatalog[s])) console.log(`  ${name.padEnd(18)} ${p.a1} ${p.a2} ${p.a3}  bg ${p.bg0}`);
  }
  process.exit(0);
}

const [file, choice, customSpec] = args;
if (!file || !choice) {
  console.error("usage: apply-palette.mjs <deck.html> <palette-name | --custom k=#hex,...> | --list [style]");
  process.exit(1);
}

const html = await readFile(file, "utf8");
const style = html.match(/<html[^>]*data-style="([a-z]+)"/)?.[1];
if (!style) { console.error("no data-style on <html>"); process.exit(1); }

let next;
if (choice === "--custom") {
  next = Object.fromEntries((customSpec ?? "").split(",").filter(Boolean).map((kv) => kv.split("=")));
  const bad = Object.keys(next).filter((k) => !TOKENS.includes(k) || !/^#[0-9a-f]{6}$/i.test(next[k]));
  if (bad.length || !next.a1) { console.error(`custom needs a1 and only ${TOKENS.join(",")} as #rrggbb; bad: ${bad.join(",")}`); process.exit(1); }
} else {
  next = paletteCatalog[style]?.[choice];
  if (!next) { console.error(`unknown palette "${choice}" for ${style}; run --list ${style}`); process.exit(1); }
}

// Brand colors are kept as close to the brand as possible, but accents used as text must read on the
// template's field: nudge a1/a3 toward white (dark field) or black (light field) in 5% steps until 3:1.
const rgbOf = (h) => { const n = h.length === 4 ? h.slice(1).split("").map((c) => c + c).join("") : h.slice(1); return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)); };
const lumOf = (h) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; const [r, g, b] = rgbOf(h); return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const cr = (a, b) => { const [x, y] = [lumOf(a), lumOf(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const raw = { ...next }; // client values before contrast adjustment
if (choice === "--custom") {
  // Each accent keeps the job it had in the template. The style CSS paints fixed text colors on and around
  // a1/a2/a3, so a brand color must keep the original token's light/dark role and its contrast with the field.
  // Nudge toward black or white in 5% steps until both hold (targets capped at 3.4:1 field, 4.6:1 partner text).
  const tokenLine = html.match(new RegExp(`html\\[data-style="${style}"\\]\\{[^}]*\\}`))?.[0] ?? "";
  const orig = (t) => tokenLine.match(new RegExp(`--${t}:(#[0-9a-f]{3,6})`, "i"))?.[1];
  const mixc = (hex, target, w) => "#" + rgbOf(hex).map((v) => Math.round(v * (1 - w) + target * w).toString(16).padStart(2, "0")).join("");
  // Styles whose field is itself a strong color (megatype maroon, acid lime, brutalist yellow) would keep that
  // color under any brand. Re-tint the field to the brand's hue at the same lightness band, unless bg0 is given.
  const hslOf = (hex) => { let [r, g, b] = rgbOf(hex).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, sat = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; sat = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, sat, l]; };
  const hslHex = (h, sat, l) => { const f = (n) => { const k2 = (n + h * 12) % 12, a = sat * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k2 - 3, 9 - k2, 1)))); }; return "#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join(""); };
  const o0 = orig("bg0");
  if (o0 && !next.bg0 && hslOf(o0)[1] > .55 && hslOf(o0)[2] > .08 && hslOf(o0)[2] < .9) {
    const dark = lumOf(o0) <= .2;
    // dark fields take the brand's main hue; light fields take the secondary accent so a1 still stands apart
    // yellows and oranges turn brown when darkened, so a dark field skips them for the next brand hue
    const muddy = (c) => dark && hslOf(c)[0] * 360 > 30 && hslOf(c)[0] * 360 < 85;
    const cands = [dark ? next.a1 : next.a3, next.a1, next.a3, next.a2].filter((c) => c && hslOf(c)[1] > .2);
    const src = cands.find((c) => !muddy(c));
    if (src) {
      const [h, , sl] = hslOf(src);
      // light fields stay a soft paper tint of the brand hue, so the field never outshouts the accents;
      // a pastel brand darkened at full saturation reads as maroon, so it gets a dusky low-chroma field
      const ds = sl > .75 ? .22 : .62;
      next.bg0 = hslHex(h, dark ? ds : .45, dark ? .14 : .92);
      if (!next.bg1) next.bg1 = hslHex(h, dark ? ds * .9 : .45, dark ? .19 : .96);
    } else {
      // only yellow/orange brand hues on a dark field: use a neutral charcoal instead of brown
      next.bg0 = "#1c1b1f";
      if (!next.bg1) next.bg1 = "#29272d";
    }
    console.log(`  bg0 ${o0} -> ${next.bg0} (strong-color field re-tinted to the brand hue)`);
  }
  const field = next.bg0 ?? orig("bg0");
  // A pale yellow brand lead darkens to olive when it must color text on a light field. Let the next
  // non-yellow accent carry text; the exact yellow still fills banners and cards (brand-fill below).
  const yellowish = (c) => { const [h, , l] = hslOf(c); return h * 360 > 38 && h * 360 < 75 && l > .7; };
  if (field && lumOf(field) > .2 && next.a1 && yellowish(next.a1)) {
    const alt = [next.a3, next.a2].find((c) => c && !yellowish(c) && hslOf(c)[1] > .2);
    if (alt) { next.a1 = alt; console.log(`  a1 text uses ${alt} (pale yellow ${raw.a1} would read as olive); ${raw.a1} stays on fills`); }
  }
  // Dark-field styles keep their field, but a dark brand a2 becomes the raised surface (bg1) so the deck
  // carries the client's own dark tone instead of a gray-washed accent on the template's field.
  // ...unless the field is a tinted world of its own (forest green): purple cards on green read as mud.
  const hueGap = (x, y) => { const d = Math.abs(hslOf(x)[0] - hslOf(y)[0]) * 360; return Math.min(d, 360 - d); };
  if (field && lumOf(field) <= .2 && next.a2 && !next.bg1 && lumOf(next.a2) < .08 && cr(next.a2, "#ffffff") >= 7 && (hslOf(field)[1] < .3 || hueGap(field, next.a2) < 50)) next.bg1 = next.a2;
  if (field) for (const t of ["a1", "a2", "a3"]) {
    const o = orig(t); if (!next[t] || !o) continue;
    // a1 is text-on-field first: darken on light fields, lighten on dark fields. a2/a3 keep the role they had.
    const lightField = lumOf(field) > .2;
    // a1/a3 color text on the field (a3 is the gradient end): move away from the field's lightness.
    const onField = t === "a1" || (t === "a3" && cr(o, field) >= 3);
    const partner = onField ? (lightField ? "#ffffff" : "#111111") : (cr(o, "#ffffff") >= cr(o, "#111111") ? "#ffffff" : "#111111");
    const toward = onField ? (lightField ? 0 : 255) : (partner === "#ffffff" ? 0 : 255);
    // a1 also colors small labels (eyebrow, kicker word) and numbers on white cards: 4.7:1 on the field and on white/bg1.
    const surfaces = [field, orig("bg1"), "#ffffff"].filter(Boolean);
    const fieldNeed = t === "a1" ? 4.7 : onField ? 4.2 : Math.min(cr(o, field), 3.6), partnerNeed = Math.min(cr(o, partner), 4.6);
    // light fields: also readable on white cards; dark fields: also on bg1 (radial glows and raised panels)
    const checkOn = lightField ? surfaces : [field, orig("bg1")].filter(Boolean);
    // light-role accents (fills under dark text) keep the brand value if it is already light enough,
    // as long as it still stands apart from the cards (chart rings, bars): otherwise deepen it a little
    const cardBg = next.bg1 ?? orig("bg1") ?? "#ffffff", sep = Math.min(cr(o, cardBg), 2.1);
    if (!onField && partner === "#111111" && cr(next[t], partner) >= 4.6) {
      if (cr(next[t], cardBg) >= sep - .01) continue;
      const [h0, s0, l0] = hslOf(next[t]); let d = next[t];
      for (let step = 1; step <= 30 && cr(d, cardBg) < sep - .01; step++) d = hslHex(h0, Math.max(s0, .45), l0 * (1 - step * .02));
      if (cr(d, partner) >= 4.6) { console.log(`  ${t} ${next[t]} -> ${d} (stands apart from cards ${cr(next[t], cardBg).toFixed(2)} -> ${cr(d, cardBg).toFixed(2)})`); next[t] = d; }
      continue;
    }
    const ok = (x) => (!onField ? cr(x, field) >= fieldNeed - 0.01 : checkOn.every((f) => cr(x, f) >= fieldNeed - 0.01)) && cr(x, partner) >= partnerNeed - 0.01;
    // Move lightness only (HSL), keeping the brand's hue and saturation, so a pastel brand darkens to a
    // deeper shade of the same color instead of muddy olive/gray. Fall back to black/white mixing if needed.
    const toHsl = (hex) => { let [r, g, b] = rgbOf(hex).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, sat = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; sat = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, sat, l]; };
    const fromHsl = (h, sat, l) => { const f = (n) => { const k2 = (n + h * 12) % 12, a = sat * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k2 - 3, 9 - k2, 1)))); }; return "#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join(""); };
    const [hh, ss, ll] = toHsl(next[t]);
    let c = next[t], k = 0;
    for (let step = 1; step <= 19 && !ok(c); step++) { const nl = toward === 0 ? ll * (1 - step * .05) : ll + (1 - ll) * step * .05; c = fromHsl(hh, ll > .75 ? Math.min(Math.max(ss, .45), .55) : Math.max(ss, .45), nl); }
    while (!ok(c) && k < 0.95) { k += .05; c = mixc(next[t], toward, k); }
    if (c !== next[t]) { console.log(`  ${t} ${next[t]} -> ${c} (field ${cr(next[t], field).toFixed(2)} -> ${cr(c, field).toFixed(2)}, ${partner === "#ffffff" ? "white" : "dark"} text ${cr(next[t], partner).toFixed(2)} -> ${cr(c, partner).toFixed(2)})`); next[t] = c; }
  }
}

// Derive card surfaces from the new field when the palette does not set them (skip transparent/white glass styles).
const mix = (hex, target, k) => "#" + [0, 2, 4].map((i) => Math.round(parseInt(hex.slice(1 + i, 3 + i), 16) * (1 - k) + target * k).toString(16).padStart(2, "0")).join("");
if (next.bg1 && !next.glass) {
  const dark = parseInt(next.bg1.slice(1, 3), 16) < 128;
  next.glass = dark ? mix(next.bg1, 255, 0.06) : next.bg1;
  next.soft = next.soft ?? (dark ? mix(next.bg1, 255, 0.14) : mix(next.bg0 ?? next.bg1, 0, 0.06));
}
const lineRe = new RegExp(`html\\[data-style="${style}"\\]\\{[^}]*\\}`);
const line = html.match(lineRe)?.[0];
if (!line) { console.error("token line not found"); process.exit(1); }

const current = {};
for (const t of TOKENS) current[t] = line.match(new RegExp(`--${t}:(#[0-9a-f]{3,6})`, "i"))?.[1];
if (current.glass === undefined || /transparent/.test(line.match(/--glass:([^;]+)/)?.[1] ?? "")) { delete next.glass; }
if (current.glass && current.glass.toLowerCase() === "#fff" && next.bg1 && parseInt(next.bg1.slice(1, 3), 16) >= 128) { delete next.glass; }

// Rewrite token line, then replace literal old colors inside the style block only.
const styleStart = html.indexOf(`/* STYLE_START:${style} */`);
const styleEnd = html.indexOf(`/* STYLE_END:${style} */`);
if (styleStart < 0 || styleEnd < 0) { console.error("STYLE_START/END markers missing"); process.exit(1); }

let block = html.slice(styleStart, styleEnd);
let newLine = line;
for (const t of TOKENS) if (next[t] && current[t]) newLine = newLine.replace(`--${t}:${current[t]}`, `--${t}:${next[t]}`);
// Keep the gradient shape: flat (a1->a1) stays flat, two-tone (a1->a3) stays two-tone.
const flat = new RegExp(`--grad:linear-gradient\\(90deg,${current.a1},${current.a1}\\)`, "i").test(line);
newLine = newLine.replace(/--grad:linear-gradient\(90deg,#[0-9a-f]{3,6},#[0-9a-f]{3,6}\)/i, `--grad:linear-gradient(90deg,${next.a1 ?? current.a1},${flat ? (next.a1 ?? current.a1) : (next.a3 ?? current.a3)})`);
block = block.replace(line, newLine);

const hexToRgb = (h) => { const n = h.length === 4 ? h.slice(1).split("").map((c) => c + c).join("") : h.slice(1); return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)); };
// A literal shared with a token we are NOT changing (acid: a2 == ink == #111111) must not be rewritten,
// or the swap recolors every paragraph. Only the token line changes for such colors.
const kept = new Set(TOKENS.filter((t) => current[t] && !next[t]).map((t) => current[t].toLowerCase()));
for (const t of TOKENS) {
  if (!next[t] || !current[t] || next[t].toLowerCase() === current[t].toLowerCase()) continue;
  if (kept.has(current[t].toLowerCase())) { console.log(`  ${t}: ${current[t]} is also used by an unchanged token; only the --${t} variable changes`); continue; }
  const escaped = current[t].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Decorative .bg shapes carry no text of their own: give them the client's exact color, not the text-safe shade.
  // shortcut: modern, hightech and formal put header text over their .bg panel, so they keep the text-safe shade; add a style here if QA flags it.
  if (choice === "--custom" && raw[t] && raw[t] !== next[t] && /^a[123]$/.test(t) && !["modern", "hightech", "formal"].includes(style))
    block = block.replace(/([^{}]*\.bg\b[^{}]*)\{([^{}]*)\}/g, (m, sel, decl) => /\.bg\{/.test(m) || /::(before|after)/.test(sel) ? `${sel}{${decl.replace(new RegExp(`${escaped}(?![0-9a-f])`, "gi"), raw[t])}}` : m);
  block = block.replace(new RegExp(`${escaped}(?![0-9a-f])`, "gi"), next[t]);
  const [r, g, b] = hexToRgb(current[t]);
  const [nr, ng, nb] = hexToRgb(next[t]);
  block = block.replace(new RegExp(`rgba\\(${r},${g},${b},`, "g"), `rgba(${nr},${ng},${nb},`);
}

// Solid accent panels (banner, filled cards) show the client's exact color with ink or white text,
// whichever reads at 4.5:1, instead of the shade that was darkened or lightened for text use.
block = block.replace(/\n\/\* brand-fill \*\/[^\n]*/g, "");
if (choice === "--custom") {
  const fills = [];
  for (const t of ["a1", "a2", "a3"]) {
    if (!raw[t]) continue;
    const on = [current.ink ?? "#111111", "#111111", "#ffffff"].sort((x, y) => cr(raw[t], y) - cr(raw[t], x))[0];
    if (cr(raw[t], on) < 4.5) continue;
    const esc = next[t].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    for (const m of block.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      const sel = m[1].trim();
      if (!/\.(banner|card)\b/.test(sel) || /::|\.bg\b|\.num\b|h3|\bp\b/.test(sel)) continue;
      if (!new RegExp(`background(-color)?:${esc}(?![0-9a-f])`, "i").test(m[2])) continue;
      for (const one of sel.split(",")) fills.push(`html${one.trim().replace(/^html/, "")} .ring{--rc:${on}!important}html${one.trim().replace(/^html/, "")} .ring[style*="--rc"]{--rc:color-mix(in srgb,${on} 55%,${raw[t]})!important}html${one.trim().replace(/^html/, "")}{background:${raw[t]}!important}html${one.trim().replace(/^html/, "")} :is(h3,p,li,strong,b,.num,.big-number,.stat-label,.bar label):not(.ring *,.tag,.pill){color:${on}!important;-webkit-text-fill-color:currentColor}`);
    }
  }
  if (fills.length) { block += `\n/* brand-fill */${fills.join("")}`; console.log(`  ${fills.length} accent panel(s) keep the exact client color with readable text`); }
}

// Decorative .bg layers that read var(--aN) get the client's exact color (scoped to .bg, which holds no text).
block = block.replace(/\n\/\* brand-decor \*\/[^\n]*/g, "");
if (choice === "--custom" && !["modern", "hightech", "formal"].includes(style)) {
  const d = ["a1", "a2", "a3"].filter((t) => raw[t] && raw[t] !== next[t]).map((t) => `--${t}:${raw[t]}`).join(";");
  if (d) block += `\n/* brand-decor */html[data-style="${style}"] .bg{${d}}`;
}

// Styles that paint .bg with non-token gradient stops: rebuild the rule from the new field tokens.
if ((next.bg0 && next.bg0 !== current.bg0) || (next.bg1 && next.bg1 !== current.bg1)) {
  const bg0 = next.bg0 ?? current.bg0, bg1 = next.bg1 ?? current.bg1;
  block = block.replace(new RegExp(`(\\[data-style="${style}"\\] \\.bg\\{background:)[^}]+\\}`), `$1radial-gradient(120% 90% at 50% 0%,${bg1},${bg0} 70%)}`);
}
await writeFile(file, html.slice(0, styleStart) + block + html.slice(styleEnd), "utf8");
console.log(`${file}: ${style} -> ${choice === "--custom" ? "custom" : choice} (${TOKENS.filter((t) => next[t]).map((t) => `${t}=${next[t]}`).join(" ")})`);

