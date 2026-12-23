#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const VERSION = "2.1.1";
const WEIGHTS = new Set(["thin", "light", "regular", "bold", "fill", "duotone"]);
const PLACEHOLDER = /<span\b([^>]*\bdata-phosphor-icon="([a-z0-9-]+)"[^>]*)><\/span>/g;
const NOTICE = `<!--
Phosphor Icons v2.1.1 — https://phosphoricons.com/
MIT License
Copyright (c) 2020-2021 Phosphor Icons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->`;

function attribute(source, name) {
  return source.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

async function htmlFiles(target) {
  const info = await stat(target);
  if (info.isFile()) return target.endsWith(".html") ? [target] : [];
  const entries = await readdir(target, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => htmlFiles(path.join(target, entry.name))));
  return nested.flat();
}

// The pinned subset used in the samples ships with its MIT notice. Only
// newly requested icons need a network connection.
const svgCache = new Map(Object.entries(JSON.parse(await readFile(
  new URL("../assets/phosphor-" + VERSION + ".json", import.meta.url), "utf8"))));
async function fetchSvg(name, weight) {
  const key = `${weight}/${name}`;
  if (svgCache.has(key)) return svgCache.get(key);
  const file = weight === "regular" ? `${name}.svg` : `${name}-${weight}.svg`;
  const url = `https://cdn.jsdelivr.net/npm/@phosphor-icons/core@${VERSION}/assets/${weight}/${file}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Phosphor icon not found: ${name} (${weight}) — ${response.status}`);
  const svg = await response.text();
  svgCache.set(key, svg);
  return svg;
}

export async function embedIcons(html, file = "deck") {
  const matches = [...html.matchAll(PLACEHOLDER)];
  if (!matches.length) return { html, count: 0 };

  for (const match of matches) {
    const [placeholder, attrs, name] = match;
    const weight = attribute(attrs, "data-phosphor-weight") || "regular";
    if (!WEIGHTS.has(weight)) throw new Error(`Invalid Phosphor weight '${weight}' in ${file}`);
    const label = attribute(attrs, "data-label");
    const sourceClass = attribute(attrs, "class") || "ph-icon";
    let svg = await fetchSvg(name, weight);
    svg = svg
      .replace(/\s(?:width|height)="[^"]*"/g, "")
      .replace(
        "<svg",
        `<svg class="${escapeAttribute(sourceClass)}" data-icon="${name}" data-weight="${weight}"` +
          (label
            ? ` role="img" aria-label="${escapeAttribute(label)}"`
            : ` aria-hidden="true" focusable="false"`),
      );
    html = html.replace(placeholder, svg);
  }

  if (!html.includes("Copyright (c) 2020-2021 Phosphor Icons")) html = html.replace(/<!doctype html>/i, `<!doctype html>\n${NOTICE}`);
  return { html, count: matches.length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  const targets = process.argv.slice(2);
  if (!targets.length) {
    console.error("Usage: node embed-phosphor-icons.mjs <file-or-directory> [...]");
    process.exit(2);
  }
  const files = [...new Set((await Promise.all(targets.map(target => htmlFiles(path.resolve(target))))).flat())];
  if (!files.length) throw new Error("No HTML files found");
  for (const file of files) {
    const result = await embedIcons(await readFile(file, "utf8"), file);
    if (result.count) await writeFile(file, result.html, "utf8");
    console.log(`${path.relative(process.cwd(),file)}: embedded ${result.count} icon(s)`);
  }
}
