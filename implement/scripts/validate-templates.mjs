#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadStyleModules } from "./style-modules.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "..");
const templateDir = path.join(skill, "assets", "templates");
const artDir = path.join(skill, "assets", "art");
const identities = JSON.parse(await readFile(path.join(here, "sample-identities.json"), "utf8"));
const catalogStyles = ["modern", "classic", "fantasy", "futuristic", "editorial", "brutalist", "cartoon", "anime", "retro", "formal", "civic", "playful", "ancient", "heritage", "deepsea", "forest", "urban", "sky", "hightech", "mist", "megatype", "blush", "geometric", "acid", "bento", "frontier"];
let styleModules = [];
let styleModuleLoadError = null;
try {
  styleModules = await loadStyleModules();
} catch (error) {
  styleModuleLoadError = error;
}
const moduleStyles = new Map(styleModules.map((style) => [style.id, style]));
const requiredStyles = [...new Set([...catalogStyles, ...moduleStyles.keys()])];
const decoratedStyles = new Set(["cartoon", "anime", "retro", "formal", "civic", "playful", "ancient", "heritage", "deepsea", "forest", "urban", "sky", "hightech", "frontier"]);
const engineSampleStrings = ["UG Slides", "Cinematic Deck Engine", "Pattern · ", "Template · Showcase"];
const requiredFonts = {
  modern: ["Manrope", "Prompt"],
  classic: ["Cormorant+Garamond", "Pridi"],
  fantasy: ["Alegreya", "Mitr"],
  futuristic: ["Oxanium", "Chakra+Petch"],
  editorial: ["Lora", "Prompt"],
  brutalist: ["Archivo", "Mitr"],
  cartoon: ["Bangers", "Mali"],
  anime: ["Kodchasan", "M+PLUS+Rounded+1c"],
  retro: ["Chonburi", "Righteous", "Mitr"],
  formal: ["Libre+Franklin", "Sarabun"],
  civic: ["Public+Sans", "Sarabun"],
  playful: ["Fredoka", "Mali"],
  ancient: ["Marcellus", "Noto+Serif+Thai"],
  heritage: ["Old+Standard+TT", "Pridi"],
  deepsea: ["Krona+One", "Prompt"],
  forest: ["Bree+Serif", "Mitr"],
  urban: ["Oswald", "Prompt"],
  sky: ["Jost", "Prompt"],
  hightech: ["Chakra+Petch", "Exo+2"],
  mist: ["Plus+Jakarta+Sans", "Anuphan"],
  megatype: ["Anton", "Kanit"],
  blush: ["Bodoni+Moda", "Pinyon+Script", "Noto+Serif+Thai", "Sarabun"],
  geometric: ["Red+Hat+Display", "IBM+Plex+Sans+Thai"],
  acid: ["Unbounded", "Mitr"],
  bento: ["Geist", "Noto+Sans+Thai"],
  frontier: ["Archivo:wdth", "Outfit", "Noto+Sans+Thai", "Space+Mono"],
};
const invariants = [
  "ENGINE_START",
  "ENGINE_END",
  "beforeprint",
  "prefers-reduced-motion",
  "max-width:720px",
  "toggleFS",
  "toggleOv",
  "touchstart",
  "location.hash",
  "includes('debug')",
  "data-count",
  "data-ring",
  "syncSlideA11y",
  'role="main"',
  'aria-live="polite"', 
  "slide.inert=hidden",
  "ov.inert=!to",
  "grid-template-columns:1fr!important",
  ".hud:has(:focus-visible)",
  "t-w{display:inline!important",
  "tagThaiLanguage",
  "document.fonts.ready",
];

function googleFontFamilies(fontsUrl) {
  try {
    return new URL(fontsUrl).searchParams.getAll("family").map((family) => family.split(":", 1)[0]);
  } catch {
    return [];
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasGoogleFontFamily(html, familyParam) {
  return new RegExp(`family=${escapeRegExp(familyParam)}(?=[:,&"'\\s]|$)`).test(html);
}

function zeroInsetKeyframes(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const failures = [];
  const opener = /@(?:-webkit-)?keyframes\s+([^\s{]+)\s*\{/gi;
  for (const match of clean.matchAll(opener)) {
    const start = match.index + match[0].length;
    let depth = 1;
    let quote = null;
    let cursor = start;
    for (; cursor < clean.length && depth > 0; cursor++) {
      const char = clean[cursor];
      if (quote) {
        if (char === "\\") cursor++;
        else if (char === quote) quote = null;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === "{") {
        depth++;
      } else if (char === "}") {
        depth--;
      }
    }
    if (depth !== 0) break;
    const body = clean.slice(start, cursor - 1);
    if (/clip-path\s*:\s*inset\(\s*0\s*\)/iu.test(body) || /\binset\(\s*0(?:\s+0){3}\s*\)/iu.test(body)) {
      failures.push(match[1]);
    }
  }
  return failures;
}

function engineOf(html) {
  const start = html.indexOf("/* ENGINE_START */");
  const end = html.indexOf("/* ENGINE_END */");
  if (start < 0 || end < 0 || end <= start) return null;
  return html.slice(start, end + "/* ENGINE_END */".length);
}

function engineJsOf(html) {
  const start = html.indexOf("/* ENGINE_JS_START */");
  const end = html.indexOf("/* ENGINE_JS_END */");
  if (start < 0 || end < 0 || end <= start) return null;
  return html.slice(start, end + "/* ENGINE_JS_END */".length);
}

const files = (await readdir(templateDir)).filter((file) => file.endsWith(".html")).sort();
const failures = [];
if (styleModuleLoadError) failures.push(`style modules could not be loaded: ${String(styleModuleLoadError.message).split(/\r?\n/, 1)[0]}`);
for (const style of requiredStyles) if (!files.includes(`${style}.html`)) failures.push(`missing ${style}.html`);
for (const style of decoratedStyles) {
  try {
    const svg = await readFile(path.join(artDir, `${style}.svg`), "utf8");
    // Token-colored vector art: no raster data, scripts, text, external refs, or literal brand colors.
    if (!/^<svg\b[^>]*viewBox="0 0 1600 900"/.test(svg.trim())) failures.push(`${style}: art SVG must start with <svg viewBox="0 0 1600 900">`);
    if (/<(image|script|text|foreignObject)\b|href="(?!#)|url\((?!#)/i.test(svg)) failures.push(`${style}: art SVG has raster, script, text, or external content`);
    if (/#[0-9a-f]{3,6}\b(?<!#fff|#000)/i.test(svg.replace(/url\(#[^)]*\)|href="#[^"]*"/g, ""))) failures.push(`${style}: art SVG uses a literal color; use var(--token)`);
    if (svg.length > 20_000) failures.push(`${style}: art SVG over 20 KB`);
  } catch {
    failures.push(`${style}: missing assets/art/${style}.svg`);
  }
}

let canonicalEngine = null;
let canonicalEngineJs = null;
for (const file of files) {
  const html = await readFile(path.join(templateDir, file), "utf8");
  const style = path.basename(file, ".html");
  if (!new RegExp(`<html lang="th" data-style="${style}"( data-transition="[a-z]+")?>`).test(html)) failures.push(`${file}: Thai sample decks must declare their primary language`);
  if (!html.includes(`data-style="${style}"`)) failures.push(`${file}: missing matching data-style`);
  if (!html.includes(`STYLE_START:${style}`)) failures.push(`${file}: missing style block`);
  if (/ data-icon="/.test(html) && (!html.includes("Copyright (c) 2020-2021 Phosphor Icons") || !html.includes("Permission is hereby granted"))) failures.push(`${file}: incomplete Phosphor MIT notice`);
  if (!html.includes("GENERATED by scripts/rebuild-templates.mjs")) failures.push(`${file}: missing generated-file notice`);
  if (html.includes("data-phosphor-icon=")) failures.push(`${file}: unresolved Phosphor placeholder`);
  for (const sample of engineSampleStrings) if (html.includes(sample)) failures.push(`${file}: leftover engine sample string '${sample}'`);
  if (!/<meta\b[^>]*\bname\s*=\s*["']presgen:register["'][^>]*>/i.test(html)) failures.push(`${file}: missing <meta name="presgen:register">`);
  if (decoratedStyles.has(style) && !html.includes('class="scene-decor"')) failures.push(`${file}: missing Phosphor ornament layer`);
  if (decoratedStyles.has(style) && !html.includes('<svg class="theme-raster"')) failures.push(`${file}: missing inline SVG artwork layer`);
  if (/unpkg\.com|cdn\.jsdelivr\.net/.test(html)) failures.push(`${file}: unapproved runtime CDN dependency`);
  if (!html.includes('rel="preconnect" href="https://fonts.googleapis.com"') || !html.includes('rel="preconnect" href="https://fonts.gstatic.com" crossorigin')) failures.push(`${file}: missing Google Fonts preconnect hints`);
  if (!html.includes("&display=swap")) failures.push(`${file}: Google Fonts must use display=swap`);
  for (const family of requiredFonts[style] || []) if (!hasGoogleFontFamily(html, family)) failures.push(`${file}: missing Google Font family '${family.replaceAll("+", " ")}'`);
  const markup = html.slice(html.indexOf("<body")).split("<script")[0];
  if ((markup.match(/<h1\b/g) || []).length !== 1) failures.push(`${file}: expected one primary heading`);
  if (/<button\b(?![^>]*\stype=)/i.test(markup)) failures.push(`${file}: button without explicit type`);
  if (/<img\b(?![^>]*\salt=)/i.test(markup)) failures.push(`${file}: image without alt attribute`);
  if (/<img\b[^>]*\salt=["']\s*["']/i.test(markup)) failures.push(`${file}: empty sample photo description`);
  if (/<img\b[^>]*\ssrc=["']https?:/i.test(markup)) failures.push(`${file}: cache sample photos with prepare-sample-photo.mjs before rebuilding`);
  if (/url\(\s*["']?https?:/i.test(html)) failures.push(`${file}: remote CSS image in sample`);
  if (markup.includes("<!-- SAMPLE_QR -->") || /<div class="qr"/.test(markup)) failures.push(`${file}: unresolved sample QR`);
  for (const [section] of markup.matchAll(/<section\b[^>]*class="slide[^"]*"[\s\S]*?<\/section>/g)) {
    if (!/<h2\b/.test(section) && /<h3\b(?![^>]*aria-level="2")/.test(section)) failures.push(`${file}: heading skips level 2`);
  }
  if (!identities[style]?.length || identities[style].some(name => !name.trim() || !html.includes(name))) {
    failures.push(`${file}: missing or stale sample-identities.json entry`);
  }
  const ids = new Set();
  for (const [,id] of markup.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) failures.push(`${file}: duplicate id "${id}"`);
    ids.add(id);
  }
  for (const [,ref] of markup.matchAll(/\saria-controls="([^"]+)"/g)) {
    if (!ids.has(ref)) failures.push(`${file}: aria-controls refers to missing id "${ref}"`);
  }
  if (/<button\b(?![^>]*aria-label(?:ledby)?=)[^>]*class="hotspot(?: [^"]*)?"/.test(markup)) failures.push(`${file}: hotspot without a descriptive name`);
  const moduleStyle = moduleStyles.get(style);
  if (typeof moduleStyle?.fonts === "string" && /^https?:/i.test(moduleStyle.fonts)) {
    for (const family of googleFontFamilies(moduleStyle.fonts)) {
      const familyParams = new Set([family, family.replaceAll(" ", "+"), encodeURIComponent(family)]);
      if (![...familyParams].some((familyParam) => hasGoogleFontFamily(html, familyParam))) failures.push(`${file}: missing Google Font family '${family}' from scripts/styles/${style}.mjs`);
    }
  }
  // CC BY / BY-SA credits must link to the file's source page (imagery.md); a text run naming a versioned licence outside <a> fails
  {
    const body = html.slice(html.indexOf("<body")).replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
    const bare = [...body.matchAll(/(<[^>]+>)([^<]*CC BY(?:-SA)? \d\.\d[^<]*)</g)].filter((m) => !m[1].startsWith("<a "));
    if (bare.length) failures.push(`${file}: ${bare.length} CC BY credit(s) without a source link, e.g. "${bare[0][2].trim().slice(0, 70)}"`);
  }
  // a double-escaped CSS newline renders a literal \A on the slide
  if (/content\s*:\s*"[^"]*\\\\A/.test(html)) failures.push(`${file}: CSS content uses \\\\A (double escape) instead of \\A`);
  // a counter animates to data-count, so it must equal the number written in the markup (Thai digits and separators allowed)
  for (const m of html.matchAll(/<(\w+)[^>]*\bdata-count="(-?[\d.]+)"[^>]*>([^<]*)</g)) {
    const shown = m[3].replace(/[๐-๙]/g, (d) => "๐๑๒๓๔๕๖๗๘๙".indexOf(d)).replace(/[,\s]/g, "").match(/-?\d+(?:\.\d+)?/);
    if (shown && Math.abs(parseFloat(shown[0]) - parseFloat(m[2])) > 1e-9) { failures.push(`${file}: counter data-count="${m[2]}" but the markup shows "${m[3].trim()}"`); break; }
  }
  // a decimal counter without data-dec animates to a rounded value (2.8 -> 3)
  for (const m of html.matchAll(/<[^>]*\bdata-count="(-?\d+\.\d+)"[^>]*>/g)) if (!/\bdata-dec="[1-9]"/.test(m[0])) { failures.push(`${file}: decimal counter ${m[1]} is missing data-dec`); break; }
  // `.${S}` in a style module expands to `.[data-style=...]`, an invalid selector that silently drops the whole rule
  if (/\.\[data-style=/.test(html)) failures.push(`${file}: invalid selector ".[data-style=…]" (a stray "." before \${S})`);
  for (const token of invariants) if (!html.includes(token)) failures.push(`${file}: missing engine invariant '${token}'`);
  const styleStart = html.indexOf(`STYLE_START:${style}`);
  const styleEnd = html.indexOf(`STYLE_END:${style}`, styleStart + 1);
  if (styleStart >= 0 && styleEnd > styleStart) {
    for (const name of zeroInsetKeyframes(html.slice(styleStart, styleEnd))) {
      failures.push(`${file}: @keyframes ${name} clips Thai marks with a zero inset`);
    }
  }
  const engine = engineOf(html);
  if (!engine) failures.push(`${file}: engine markers invalid`);
  else if (canonicalEngine === null) canonicalEngine = engine;
  else if (engine !== canonicalEngine) failures.push(`${file}: engine drift`);
  const engineJs = engineJsOf(html);
  if (!engineJs) failures.push(`${file}: engine JS markers invalid`);
  else if (canonicalEngineJs === null) canonicalEngineJs = engineJs;
  else if (engineJs !== canonicalEngineJs) failures.push(`${file}: engine JS drift`);
}

if (failures.length) {
  console.error(failures.map((failure) => `FAIL ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`PASS ${files.length} templates; engine parity and structural invariants verified`);
