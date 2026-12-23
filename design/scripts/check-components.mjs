#!/usr/bin/env node
// Checks design/themes/<id>/components.html at 1280 and 390 px and photographs it as screenshots/zz-rebuild-check-*.webp.
// usage: node check-components.mjs <id>...
import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { openBrowser, sleep } from "../../implement/scripts/cdp.mjs";

const design = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), b = await openBrowser("ui");
// Runs in the page: what a reader or a keyboard user would trip over.
const audit = () => {
  const out = [], q = (s) => document.querySelector(s), vis = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
  const name = (e) => (e.tagName.toLowerCase() + (e.className?.trim?.() ? "." + e.className.trim().split(/\s+/)[0] : "") + " " + e.textContent.trim().slice(0, 24)).trim();
  const alien = document.body.textContent.match(/.{0,12}[\u0400-\u04FF\u0590-\u06FF]+.{0,8}/); if (alien) out.push(`foreign letters: ${alien[0].trim()}`);
  if (document.documentElement.scrollWidth > innerWidth) out.push(`page scrolls sideways: ${document.documentElement.scrollWidth} > ${innerWidth}`);
  if (innerWidth > screen.width) out.push(`page is ${innerWidth}px wide on a ${screen.width}px screen: something does not shrink`);
  for (const [s, what] of [["nav [aria-current]", "current navigation item"], ["h1", "h1"], ["button:disabled", "disabled button"], ["input[type=text],input:not([type])", "text input"], ["select", "select"], ["input[type=checkbox]", "checkbox"], ["[aria-invalid=true]", "error field"], ["table", "table"], ["[role=tablist]", "tabs"], ["dialog", "dialog"], ["[role=status],[aria-live]", "toast"]]) if (!q(s)) out.push(`missing ${what}`);
  const px = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (c) => { px.clearRect(0, 0, 1, 1); px.fillStyle = "#000"; px.fillStyle = c; px.fillRect(0, 0, 1, 1); const d = px.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = (c) => { const v = c.slice(0, 3).map((x) => (x / 255 <= .03928 ? x / 255 / 12.92 : ((x / 255 + .055) / 1.055) ** 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const seen = new Set();
  for (const e of document.querySelectorAll("body *")) {
    if (!vis(e) || e.closest("svg,[aria-hidden=true],:disabled,[aria-disabled=true],.sr-only,.sr,.vh,.skip")) continue;
    const s = getComputedStyle(e), fs = parseFloat(s.fontSize), text = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (text) {
      // cut at a screen edge: overflow hidden hides it from the sideways-scroll check
      const q = document.createRange(); q.selectNodeContents(e); const box = q.getBoundingClientRect(); let inside = false; for (let k = e; k && k !== document.body; k = k.parentElement) { const t = getComputedStyle(k); if (/auto|scroll/.test(t.overflowX) || t.position === "fixed") inside = true; }
      if (!inside && box.width && (box.right > innerWidth + 1 || box.left < -1)) out.push(`cut at the screen edge: ${name(e)}`); else if (!inside && innerWidth < 500 && box.left < 6 && box.width > 60) out.push(`touches the screen edge: ${name(e)}`);
      // cut by its own frame: overflow hidden on a box that is too small for the words
      for (let k = e; k && k !== document.body; k = k.parentElement) { const t = getComputedStyle(k); if (/auto|scroll/.test(t.overflowX + t.overflowY)) break; if (t.position === "fixed") break; if (/hidden|clip/.test(t.overflowY)) { const f = k.getBoundingClientRect(); if (box.height && f.height > 8 && (box.bottom > f.bottom + 3 || box.top < f.top - 3) && box.top < f.bottom + 400) out.push(`cut by its frame (${Math.round(Math.max(box.bottom - f.bottom, f.top - box.top))}px): ${name(e)}`); break; } }
      if (fs < 13) out.push(`text below 13px (${fs}): ${name(e)}`);
      const lh = parseFloat(s.lineHeight) / fs; if (/[\u0E00-\u0E7F]/.test(e.textContent) && lh < 1.3 && e.getClientRects()[0].height > fs * 1.8) out.push(`Thai line height ${lh.toFixed(2)}: ${name(e)}`);
      let stack = [], n = e, solid = true; for (; n; n = n.parentElement) { const t = getComputedStyle(n); if (t.backgroundImage !== "none" || n.matches("header,section,figure,main,div,article") && [...n.children].some((k) => k.matches("img,picture,canvas,video") && k !== e)) { solid = false; break; } const c = rgba(t.backgroundColor); if (c[3] > 0) stack.push(c); if (c[3] === 1) break; }
      if (solid && +s.opacity === 1) { let bg = [255, 255, 255]; for (const c of stack.reverse()) bg = bg.map((v, i) => v * (1 - c[3]) + c[i] * c[3]); const f = rgba(s.color), fg = bg.map((v, i) => v * (1 - f[3]) + f[i] * f[3]), [a, z] = [lum(fg), lum(bg)].sort((x, y) => y - x), r = (a + .05) / (z + .05), big = fs >= 24 || (fs >= 18.6 && +s.fontWeight >= 700); if (r < (big ? 3 : 4.5)) out.push(`contrast ${r.toFixed(1)}: ${name(e)}`); }
    }
    if (e.matches("button,select,input:not([type=checkbox]):not([type=radio]),[role=tab]") && e.offsetHeight < 43.5) out.push(`control ${e.offsetHeight}px high: ${name(e)}`);
    if (e.matches("input,select,textarea") && !e.labels?.length && !e.getAttribute("aria-label")) out.push(`no label: ${name(e)}`);
    if (e.matches("img") && !e.naturalWidth) out.push(`broken image ${e.getAttribute("src")}`);
  }
  return out.filter((x) => !seen.has(x) && seen.add(x)).slice(0, 14);
};
// Text over a picture or gradient: hide every glyph, photograph the page, compare each line with the pixels behind it.
const lines = () => {
  const out = [], vis = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
  for (const e of document.querySelectorAll("body *")) {
    if (!vis(e) || e.closest("svg,dialog,[aria-hidden=true],:disabled,[aria-disabled=true],.sr-only,.sr,.vh,.skip")) continue;
    let over = false; for (let n = e; n; n = n.parentElement) { const t = getComputedStyle(n), c = t.backgroundColor; if (t.backgroundImage !== "none" || n.matches("header,section,figure,main,div,article") && [...n.children].some((k) => k.matches("img,picture,canvas,video") && k !== e)) { over = true; break; } if (!/^rgba\(.*, 0(\.\d+)?\)$|transparent/.test(c)) break; }
    const s = getComputedStyle(e); if (!over || +s.opacity < 1 || s.webkitBackgroundClip === "text") continue;
    for (const n of e.childNodes) if (n.nodeType === 3 && n.data.trim()) { const r = document.createRange(); r.selectNodeContents(n); for (const b of r.getClientRects()) if (b.width > 8) out.push({ x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height, c: s.color, big: parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700), t: n.data.trim().slice(0, 24) }); }
  }
  return out;
};
const behind = async (src, rows) => {
  const i = new Image(); i.src = src; await i.decode(); const g = Object.assign(document.createElement("canvas"), { width: i.width, height: i.height }).getContext("2d", { willReadFrequently: true });
  const lum = (r, v, b) => { const f = (x) => ((x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * f(r) + .7152 * f(v) + .0722 * f(b); };
  g.fillStyle = "#000"; const ink = rows.map((r) => { g.clearRect(0, 0, 1, 1); g.fillStyle = r.c; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return lum(d[0], d[1], d[2]); }); g.drawImage(i, 0, 0);
  return rows.flatMap((r, k) => { if (r.y < 0 || r.y + r.h > i.height || r.x < 0 || r.x + r.w > i.width) return []; const d = g.getImageData(r.x, r.y + r.h * .25, r.w, Math.max(1, r.h * .5)).data, v = []; for (let q = 0; q < d.length; q += 28) { const z = lum(d[q], d[q + 1], d[q + 2]); v.push((Math.max(z, ink[k]) + .05) / (Math.min(z, ink[k]) + .05)); } v.sort((a, b) => a - b); const m = v[v.length >> 2]; return m < (r.big ? 3 : 4.5) ? [`contrast on picture ${m.toFixed(1)}: ${r.t}`] : []; }).slice(0, 8);
};
let bad = 0;
try {
  for (const id of process.argv.slice(2)) {
    const file = path.join(design, "themes", id, "components.html"), problems = [];
    if (!existsSync(file)) { console.log(`FAIL ${id}\n  - no components.html`); bad++; continue; }
    b.errors.length = 0;
    for (const w of [1280, 390]) {
      const p = await b.tab(pathToFileURL(file).href, w, w === 390 ? 844 : 800); await sleep(900); await p.ev("Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,4000))]).then(()=>1)");
      for (const x of await p.ev(`(${audit})()`)) problems.push(`${w}: ${x}`);
      const h = Math.min(4200, await p.ev("document.documentElement.scrollHeight"));
      await p.shot(path.join(design, "themes", id, "screenshots", `zz-rebuild-check-${w}.webp`), { format: "webp", quality: 78, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
      const rows = await p.ev(`(${lines})()`);
      if (rows.length) {
        await p.ev("document.head.insertAdjacentHTML('beforeend','<style id=noink>*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important;caret-color:transparent!important}</style>');1"); await sleep(120);
        const { data } = await p.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
        for (const x of await p.ev(`(${behind})("data:image/png;base64,${data}",${JSON.stringify(rows)})`)) problems.push(`${w}: ${x}`);
        await p.ev("document.getElementById('noink').remove()");
      }
      if (w === 1280) {
        const t = await p.ev("(()=>{const t=[...document.querySelectorAll('[role=tab]')];if(t.length<2)return 'fewer than 2 tabs';t[1].click();return t[1].getAttribute('aria-selected')==='true'?'':'a click does not select the second tab'})()"); if (t) problems.push(t);
        const d = await p.ev("(async()=>{const d=document.querySelector('dialog');if(!d)return '';for(const b of document.querySelectorAll('button')){if(b.disabled||b.closest('dialog'))continue;b.click();await 0;if(d.open)break}return d.open?'':'no button opens the dialog'})()"); if (d) problems.push(d);
        else { await sleep(500); await p.shot(path.join(design, "themes", id, "screenshots", "zz-rebuild-check-dialog.webp"), { format: "webp", quality: 78 }); }
      }
      await p.close();
    }
    for (const e of new Set(b.errors)) problems.push(`exception: ${e.split("\n")[0]}`);
    console.log(`${problems.length ? "FAIL" : "PASS"} ${id}`); for (const x of problems) console.log(`  - ${x}`); if (problems.length) bad++;
  }
} finally { await b.close(); }
process.exitCode = bad ? 1 : 0;
