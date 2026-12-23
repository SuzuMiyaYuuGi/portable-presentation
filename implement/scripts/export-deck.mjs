#!/usr/bin/env node
// Export a finished deck to PDF, PPTX (one full-slide image per slide), and/or PNG.
// Extra pages keep flip cards, tabs, one open hotspot detail at a time, and overflowing
// .rail groups. PDF/PPTX link overlays reuse only visible <a href> elements from the
// current slide state, clipped to the viewport and clipping ancestors.
// Usage: node scripts/export-deck.mjs <deck.html> --pdf --pptx --png [--out <dir>] [--width 1280 --height 720 --scale 1.5]  (output pixels = width x scale)
// PPTX slides are images: they look identical to the deck but text is not editable in PowerPoint.
import { lstat, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { activeSlideCheck, defaultBrowser, startBrowser, stopBrowser } from "./browser.mjs";

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); if (i < 0) return false; args.splice(i, 1); return true; };
const opt = (n, d) => { const i = args.indexOf(n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const want = { pdf: flag("--pdf"), pptx: flag("--pptx"), png: flag("--png") };
// Lay out at the same 1280x720 viewport the QA checks, then render at 1.5x so images are 1920x1080.
const width = +opt("--width", 1280), height = +opt("--height", 720), scale = +opt("--scale", 1.5);
const browserBin = opt("--browser", defaultBrowser());
const file = args[0];
if (!file || !(want.pdf || want.pptx || want.png)) { console.error("usage: export-deck.mjs <deck.html> --pdf --pptx --png [--out dir]"); process.exit(2); }
const base = path.basename(file, ".html");
const out = path.resolve(opt("--out", path.dirname(file)));
const pngDir = path.join(out, `${base}-png`);
const pngName = (number) => `slide-${String(number).padStart(2, "0")}.png`;
const slideInchesWide = 13.333;
const slideInchesHigh = slideInchesWide * height / width;

async function checkPngDestination(count) {
  const info = await lstat(pngDir).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!info) return;
  if (!info.isDirectory()) throw new Error(`PNG destination is not a directory: ${pngDir}. Choose a different --out.`);

  const entries = await readdir(pngDir, { withFileTypes: true });
  // Before capture we do not know how many extra rail pages there will be. Check only that no
  // slide-*.png path is a directory yet; the exact count is checked before writing.
  if (!Number.isInteger(count)) {
    const conflicting = entries.find((entry) => /^slide-\d{2,}\.png$/i.test(entry.name) && !entry.isFile());
    if (conflicting) {
      throw new Error(`PNG destination contains ${conflicting.name}, which is not a regular file. Choose a different --out: ${pngDir}`);
    }
    return;
  }

  const expected = new Set(Array.from({ length: count }, (_, index) => pngName(index + 1)));
  const conflicting = entries.find((entry) =>
    (expected.has(entry.name) && !entry.isFile()) ||
    (/^slide-\d{2,}\.png$/i.test(entry.name) && !expected.has(entry.name)));
  if (conflicting) {
    throw new Error(`PNG destination contains ${conflicting.name}, which is incompatible with this ${count}-slide export. Choose a different --out: ${pngDir}`);
  }
}

// Browser-side helpers shared by the rail paginator and the PDF text/link collectors.
// Everything runs inside the page, so these functions must only use browser globals.
function installExportHelpers() {
  const clipFor = (el) => {
    let left = 0, top = 0, right = innerWidth, bottom = innerHeight;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.contentVisibility === "hidden") return null;
      if (parseFloat(cs.opacity || "1") <= 0.001) return null;
      const ox = cs.overflowX, oy = cs.overflowY;
      const clipX = ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll";
      const clipY = oy === "hidden" || oy === "clip" || oy === "auto" || oy === "scroll";
      const paint = String(cs.contain || "").split(/\s+/).some((v) => v === "paint" || v === "strict" || v === "content");
      if (!clipX && !clipY && !paint) continue;
      const rect = n.getBoundingClientRect();
      let l = rect.left, t = rect.top, r = rect.right, b = rect.bottom;
      // overflow clips at the padding box, not the border box.
      if (typeof n.offsetWidth === "number" && n.offsetWidth > 0 && typeof n.offsetHeight === "number" && n.offsetHeight > 0) {
        const sx = rect.width / n.offsetWidth;
        const sy = rect.height / n.offsetHeight;
        l += n.clientLeft * sx;
        t += n.clientTop * sy;
        r -= (n.offsetWidth - n.clientLeft - n.clientWidth) * sx;
        b -= (n.offsetHeight - n.clientTop - n.clientHeight) * sy;
      }
      if (clipX || paint) { left = Math.max(left, l); right = Math.min(right, r); }
      if (clipY || paint) { top = Math.max(top, t); bottom = Math.min(bottom, b); }
      if (right - left < 0.5 || bottom - top < 0.5) return null;
    }
    return { left, top, right, bottom };
  };

  const hiddenByTree = (el) => {
    let opacity = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.hidden || n.getAttribute("aria-hidden") === "true") return true;
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.contentVisibility === "hidden") return true;
      opacity *= parseFloat(cs.opacity || "1");
      if (opacity <= 0.001) return true;
    }
    const cs = getComputedStyle(el);
    return cs.visibility === "hidden" || cs.visibility === "collapse";
  };

  window.__ppExportHelpers = { clipFor, hiddenByTree };
  return true;
}

// Group direct .rail children into whole-card pages that fit the rail's real content width.
// Cards outside the current group are hidden during capture; their original track widths are
// locked as inline grid-auto-columns so the remaining cards keep their authored size.
function inspectRails() {
  const s = document.querySelector(".slide.active");
  const helpers = window.__ppExportHelpers;
  if (!s || !helpers) return { rails: [] };
  const { hiddenByTree } = helpers;
  const allRails = [...s.querySelectorAll(".rail")];
  const plans = [];

  for (let r = 0; r < allRails.length; r++) {
    const rail = allRails[r];
    if (hiddenByTree(rail)) continue;
    const cs = getComputedStyle(rail);
    const rr = rail.getBoundingClientRect();
    if (rr.width < 10 || rr.height < 10) continue;
    if (rail.scrollWidth <= rail.clientWidth + 2) continue;

    const children = [...rail.children];
    const visible = [];
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (child.nodeType !== 1 || hiddenByTree(child)) continue;
      const cr = child.getBoundingClientRect();
      if (cr.width < 1 || cr.height < 1) continue;
      visible.push(i);
    }
    if (visible.length < 2) continue;

    const savedScroll = rail.scrollLeft;
    rail.scrollLeft = 0;
    const measured = visible.map((i) => {
      const child = children[i];
      const cr = child.getBoundingClientRect();
      return { i, w: child.offsetWidth || cr.width, left: cr.left, right: cr.right };
    });
    rail.scrollLeft = savedScroll;

    const available = rail.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (available < 10) continue;

    const groups = [];
    let group = [];
    let start = 0;
    for (const item of measured) {
      if (!group.length) { group = [item]; start = item.left; continue; }
      if (item.right - start <= available + 1) {
        group.push(item);
      } else {
        groups.push(group.map((x) => x.i));
        group = [item];
        start = item.left;
      }
    }
    if (group.length) groups.push(group.map((x) => x.i));
    if (groups.length <= 1) continue;

    // Avoid a lone card on a continuation page. Retain the original card order
    // and move a boundary only if the expanded group still fits at full size.
    const boxes = new Map(measured.map(item => [item.i, item]));
    for (let k = groups.length - 1; k > 0; k--) {
      const earlier = groups[k - 1], later = groups[k];
      while (earlier.length > later.length + 1) {
        if (boxes.get(later.at(-1)).right - boxes.get(earlier.at(-1)).left > available + 1) break;
        later.unshift(earlier.pop());
      }
    }
    const widths = {};
    for (const item of measured) widths[item.i] = +item.w.toFixed(2);
    plans.push({ railIndex: r, groups, widths });
  }
  return { rails: plans };
}

function applyRailPage(plan, combo) {
  const s = document.querySelector(".slide.active");
  if (!s || !plan || !plan.rails) return false;
  const rails = [...s.querySelectorAll(".rail")];
  for (let p = 0; p < plan.rails.length; p++) {
    const info = plan.rails[p];
    const rail = rails[info.railIndex];
    const groupIndex = combo[p];
    if (!rail || groupIndex == null || groupIndex < 0) continue;
    const group = info.groups[groupIndex];
    if (!group || !group.length) continue;
    if (!rail.__ppExportSaved) {
      rail.__ppExportSaved = {
        grid: rail.style.gridAutoColumns,
        alignment: rail.style.justifyContent,
        scroll: rail.scrollLeft,
        children: [...rail.children].map((el, index) => ({ el, index, display: el.style.display }))
      };
    }
    const saved = rail.__ppExportSaved;
    const keep = new Set(group);
    for (const item of saved.children) {
      item.el.style.display = keep.has(item.index) ? item.display : "none";
    }
    const fallback = info.widths[group[0]] || 0;
    rail.style.justifyContent = "center";
    rail.style.gridAutoColumns = group.map((i) => `${info.widths[i] ?? fallback}px`).join(" ");
    rail.scrollLeft = 0;
  }
  return true;
}

function restoreRails() {
  const s = document.querySelector(".slide.active");
  if (!s) return false;
  for (const rail of s.querySelectorAll(".rail")) {
    const saved = rail.__ppExportSaved;
    if (!saved) continue;
    rail.style.gridAutoColumns = saved.grid;
    rail.style.justifyContent = saved.alignment;
    for (const item of saved.children) item.el.style.display = item.display;
    rail.scrollLeft = saved.scroll;
    delete rail.__ppExportSaved;
  }
  return true;
}

function waitForImages() {
  const s = document.querySelector(".slide.active");
  if (!s) return Promise.resolve(0);
  const isVisible = (el) => {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.hidden || n.getAttribute("aria-hidden") === "true") return false;
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || parseFloat(cs.opacity || "1") <= 0.001) return false;
    }
    return true;
  };
  const imgs = [...s.querySelectorAll("img")].filter(isVisible);
  return Promise.all(imgs.map((img) => new Promise((resolve) => {
    if (img.complete) return resolve();
    let finished = false;
    const done = () => { if (finished) return; finished = true; resolve(); };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
    setTimeout(done, 4000);
  }))).then(() => imgs.length);
}

// Invisible text layer for the PDF: every visible text line on the slide with its box, so the
// image-based PDF can still be searched, selected, and copied. The walker also sees an open hotspot
// note, and clips glyph boxes to the viewport and every clipping/scrolling ancestor.
function textCollector() {
  const s = document.querySelector(".slide.active");
  const helpers = window.__ppExportHelpers;
  if (!s || !helpers) return [];
  const { hiddenByTree, clipFor } = helpers;
  const out = [];
  const walker = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
  const rg = document.createRange();

  for (let n; (n = walker.nextNode()); ) {
    const el = n.parentElement;
    if (!el || el.closest("svg,script,style")) continue;
    if (hiddenByTree(el)) continue;
    const clip = clipFor(el);
    if (!clip) continue;
    if (!n.data.trim()) {
      if (out.length && /\s/.test(n.data)) out[out.length - 1].sp = 1;
      continue;
    }
    let ln = null;
    const flush = () => { if (ln && ln.t.trim()) out.push(ln); ln = null; };
    for (let i = 0; i < n.length; i++) {
      rg.setStart(n, i);
      rg.setEnd(n, i + 1);
      const r = rg.getClientRects()[0];
      if (!r) continue;
      const cx = (r.left + r.right) / 2;
      const cy = (r.top + r.bottom) / 2;
      if (cx < clip.left || cx > clip.right || cy < clip.top || cy > clip.bottom) continue;
      const L = Math.max(r.left, clip.left);
      const T = Math.max(r.top, clip.top);
      const R = Math.min(r.right, clip.right);
      const B = Math.min(r.bottom, clip.bottom);
      if (B - T < 0.5) continue;
      if (ln && (Math.abs(T - ln.y) > r.height * 0.5 || L < ln.x - 2)) flush();
      if (!ln) ln = { x: L, y: T, h: B - T, w: 0, t: "", sp: 0 };
      ln.t += n.data[i];
      ln.w = Math.max(ln.w, R - ln.x);
      ln.h = Math.max(ln.h, B - T);
    }
    flush();
  }

  const lines = [];
  for (const o of out) {
    const L = lines[lines.length - 1];
    const gap = L ? o.x - (L.x + L.w) : 0;
    if (L && Math.abs(o.y - L.y) < Math.max(o.h, L.h) * 0.5 && gap > -2 && gap < Math.max(o.h, L.h) * 1.2) {
      L.t += (L.sp || gap > o.h * 0.15 ? " " : "") + o.t;
      L.w = o.x + o.w - L.x;
      L.h = Math.max(L.h, o.h);
      L.sp = o.sp;
    } else {
      lines.push({ ...o });
    }
  }
  return lines.map((o) => ({
    x: +o.x.toFixed(1),
    y: +o.y.toFixed(1),
    w: +o.w.toFixed(1),
    h: +o.h.toFixed(1),
    t: o.t.replace(/\u2060/g, "").replace(/ +/g, " ")
  }));
}

// Clickable regions reuse the real anchors visible in this state. Nothing is invented: hidden
// flip faces, hidden tab panels, closed hotspot notes, and anchors clipped out of the viewport or
// an ancestor scroll/clip box are excluded; partially clipped anchors keep only their visible box.
function linkCollector() {
  const s = document.querySelector(".slide.active");
  const helpers = window.__ppExportHelpers;
  if (!s || !helpers) return [];
  const { hiddenByTree, clipFor } = helpers;
  const out = [];
  const seen = new Set();
  const blockers = [];
  for (const pop of document.querySelectorAll(".hs-pop:not([hidden])")) {
    if (hiddenByTree(pop)) continue;
    const r = pop.getBoundingClientRect();
    const c = clipFor(pop);
    if (!c) continue;
    const left = Math.max(r.left, c.left), top = Math.max(r.top, c.top);
    const right = Math.min(r.right, c.right), bottom = Math.min(r.bottom, c.bottom);
    if (right - left > 0 && bottom - top > 0) blockers.push({ left, top, right, bottom });
  }

  for (const a of s.querySelectorAll("a[href]")) {
    if (hiddenByTree(a)) continue;
    const raw = (a.getAttribute("href") || "").trim();
    if (!raw || raw.startsWith("#")) continue;
    let u;
    try { u = new URL(raw, document.baseURI); } catch { continue; }
    if (!["http:", "https:", "mailto:", "tel:"].includes(u.protocol)) continue;
    const clip = clipFor(a);
    if (!clip) continue;

    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const r of a.getClientRects()) {
      if (r.width < 1 || r.height < 1) continue;
      const l = Math.max(r.left, clip.left), t = Math.max(r.top, clip.top);
      const rr = Math.min(r.right, clip.right), b = Math.min(r.bottom, clip.bottom);
      if (rr - l < 2 || b - t < 2) continue;
      x1 = Math.min(x1, l);
      y1 = Math.min(y1, t);
      x2 = Math.max(x2, rr);
      y2 = Math.max(y2, b);
    }
    if (!Number.isFinite(x1)) continue;
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    if (blockers.some((b) => cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom)) continue;

    const alt = a.querySelector("img[alt]")?.alt || "";
    const label = ([a.getAttribute("aria-label"), alt, a.textContent, a.getAttribute("title")].map((v) => String(v || "").replace(/\s+/g, " ").trim()).find(Boolean) || "").slice(0, 240);
    const href = /^(?:https?:|mailto:|tel:)/i.test(raw) ? raw : u.href;
    const rect = { x: +x1.toFixed(1), y: +y1.toFixed(1), w: +(x2 - x1).toFixed(1), h: +(y2 - y1).toFixed(1) };
    const key = [href, rect.x, rect.y, rect.w, rect.h].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...rect, href, label });
  }
  return out;
}

async function main() {
  const { chrome, profile, wsUrl } = await startBrowser(browserBin, "export");
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let seq = 0; const pending = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p.fail(new Error(m.error.message)) : p.ok(m.result); } });
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => { const id = ++seq; pending.set(id, { ok, fail }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const evalJs = async (expression, sessionId) => {
    const response = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId);
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text || "Browser evaluation failed");
    return response.result.value;
  };

  try {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false }, sessionId);
    // Final state of every animation, so counters, bars, and reveals show their end values.
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
    const nav = await send("Page.navigate", { url: pathToFileURL(path.resolve(file)).href }, sessionId);
    if (nav.errorText) throw new Error(`Cannot open deck: ${nav.errorText}`);
    await sleep(1500);
    const n = await evalJs("document.querySelectorAll('.slide').length", sessionId);
    if (!Number.isInteger(n) || n < 1) throw new Error("No slides found (.slide).");
    if (want.png) await checkPngDestination();
    await mkdir(out, { recursive: true });
    if (!(await evalJs("Promise.race([document.fonts.ready.then(()=>1),new Promise(r=>setTimeout(()=>r(0),8000))])", sessionId))) console.error("warning: web fonts did not finish loading within 8s; export uses fallback fonts");
    await evalJs("new Promise(r=>{const t=Date.now();(function w(){if(document.documentElement.dataset.fit==='done'||Date.now()-t>6000)r(1);else setTimeout(w,100)})()})", sessionId);
    await evalJs(`(${installExportHelpers.toString()})()`, sessionId);
    const deckTitle = (await evalJs("document.title", sessionId)) || base;
    const written = [];
    const pages = []; // { png, jpeg?, texts?, links?, slideIndex, extra }

    if (want.pptx || want.png || want.pdf) {
      await evalJs("document.querySelector('.hint')?.classList.add('gone');document.body.classList.remove('ui');1", sessionId);
      for (let i = 0; i < n; i++) {
        await evalJs(`location.hash='#${i+1}';dispatchEvent(new HashChangeEvent('hashchange'));document.body.classList.remove('ui');1`, sessionId);
        await sleep(700);
        if (!(await evalJs(activeSlideCheck(i), sessionId))) {
          throw new Error(`Expected slide ${i + 1} to be the only active slide after navigation.`);
        }
        const capture = async (extra = false) => {
          const png = (await send("Page.captureScreenshot", { format: "png" }, sessionId)).data;
          const page = { png, slideIndex: i, extra };
          if (want.pdf) {
            page.jpeg = (await send("Page.captureScreenshot", { format: "jpeg", quality: 88 }, sessionId)).data;
            page.texts = await evalJs(`(${textCollector.toString()})()`, sessionId);
          }
          if (want.pdf || want.pptx) page.links = await evalJs(`(${linkCollector.toString()})()`, sessionId);
          pages.push(page);
        };
        // Capture the current slide state. If any visible .rail overflows horizontally, add pages
        // for every group of whole cards (Cartesian product when a state has several rails).
        const captureState = async (extra = false) => {
          const plan = await evalJs(`(${inspectRails.toString()})()`, sessionId);
          const rails = plan?.rails || [];
          if (!rails.length) { await capture(extra); return; }
          let combos = [[]];
          for (const rail of rails) {
            const next = [];
            for (const combo of combos) for (let g = 0; g < rail.groups.length; g++) next.push([...combo, g]);
            combos = next;
          }
          try {
            for (let ci = 0; ci < combos.length; ci++) {
              await evalJs(`(${applyRailPage.toString()})(${JSON.stringify(plan)}, ${JSON.stringify(combos[ci])})`, sessionId);
              await sleep(80);
              await evalJs(`(${waitForImages.toString()})()`, sessionId);
              await sleep(60);
              await capture(extra || ci > 0);
            }
          } finally {
            await evalJs(`(${restoreRails.toString()})()`, sessionId);
            await sleep(60);
          }
        };

        await captureState();
        // Content hidden behind interaction (flip-card answers, other tab panels) gets its own page
        // so exports keep it. Existing order is preserved: default slide, flip state, tab states.
        const st = await evalJs("(()=>{const s=document.querySelector('.slide.active');return {flips:s.querySelectorAll('.flip:not(.flipped)').length,tabs:[...s.querySelectorAll('[role=tablist]')].map(t=>t.querySelectorAll('[role=tab]').length)}})()", sessionId);
        const act = async (js) => { await evalJs(`${js};document.body.classList.remove('ui');1`, sessionId); await sleep(500); };
        if (st.flips) { await act("document.querySelectorAll('.slide.active .flip:not(.flipped)').forEach(f=>f.click())"); await captureState(true); await act("document.querySelectorAll('.slide.active .flip.flipped').forEach(f=>f.click())"); }
        for (const [t, count] of st.tabs.entries()) {
          for (let j = 1; j < count; j++) { await act(`document.querySelectorAll('.slide.active [role=tablist]')[${t}].querySelectorAll('[role=tab]')[${j}].click()`); await captureState(true); }
          if (count > 1) await act(`document.querySelectorAll('.slide.active [role=tablist]')[${t}].querySelectorAll('[role=tab]')[0].click()`);
        }
        // Every hotspot gets one expanded page with its own note open. If the hotspot lives in a
        // hidden tab panel or flip face, activate that context first; never open two notes together.
        const hotspotCount = await evalJs("document.querySelectorAll('.slide.active .hotspot').length", sessionId);
        for (let h = 0; h < hotspotCount; h++) {
          const opened = await evalJs(`(()=>{
            const s=document.querySelector('.slide.active');if(!s)return {ok:false,reason:'no active slide'};
            for(const b of s.querySelectorAll('.hotspot[aria-expanded="true"]'))b.click();
            s.querySelectorAll('.flip.flipped').forEach(f=>f.click());
            for(const tl of s.querySelectorAll('[role=tablist]')){const first=tl.querySelector('[role=tab]');if(first)first.click()}
            const btn=s.querySelectorAll('.hotspot')[${h}];if(!btn)return {ok:false,reason:'hotspot not found'};
            for(const tl of s.querySelectorAll('[role=tablist]')){
              const tab=[...tl.querySelectorAll('[role=tab]')].find(t=>{const p=document.getElementById(t.getAttribute('aria-controls')||'');return p&&p.contains(btn)});
              if(tab)tab.click();
            }
            const flip=btn.closest('.flip');if(flip){const back=flip.querySelector('.flip-back'),wantFlipped=!!(back&&back.contains(btn));if(flip.classList.contains('flipped')!==wantFlipped)flip.click()}
            btn.click();
            const panel=document.getElementById(btn.getAttribute('aria-controls')||'');
            const shown=!!panel&&!panel.hidden&&getComputedStyle(panel).display!=='none'&&getComputedStyle(panel).visibility!=='hidden';
            document.body.classList.remove('ui');
            return {ok:shown&&btn.getAttribute('aria-expanded')!=='false',label:btn.getAttribute('aria-label')||''};
          })()`, sessionId);
          if (!opened.ok) throw new Error(`Cannot open hotspot ${h + 1} on slide ${i + 1}${opened.label ? ` (${opened.label})` : ""}.`);
          await sleep(500);
          await captureState(true);
        }
        if (hotspotCount) {
          await act("(()=>{const s=document.querySelector('.slide.active');s.querySelectorAll('.hotspot[aria-expanded=\"true\"]').forEach(b=>b.click());s.querySelectorAll('.flip.flipped').forEach(f=>f.click());s.querySelectorAll('[role=tablist]').forEach(tl=>tl.querySelector('[role=tab]')?.click());return 1})()");
        }
      }

      if (want.pptx) {
        const { default: PptxGenJS } = await import("pptxgenjs");
        const pptx = new PptxGenJS();
        pptx.defineLayout({ name: "DECK", width: slideInchesWide, height: slideInchesHigh });
        pptx.layout = "DECK";
        pptx.title = deckTitle;
        const slideTitles = await evalJs("[...document.querySelectorAll('.slide')].map(s=>((s.querySelector('h1,h2,.quote')||{}).textContent||'').trim().replace(/\\s+/g,' '))", sessionId);
        pages.forEach((page, pageIndex) => {
          const s = pptx.addSlide();
          s.addImage({ data: "image/png;base64," + page.png, x: 0, y: 0, w: "100%", h: "100%" });
          const note = `${slideTitles[page.slideIndex] || ""}${page.extra ? " (สถานะเพิ่มเติม)" : ""}`;
          if (note) s.addNotes(note);
          // Invisible hyperlink hit areas over the full-slide image. Solid fill at 0% alpha keeps the
          // shape hit-testable without covering the screenshot; PowerPoint stores the link in cNvPr.
          for (const [j, link] of (page.links || []).entries()) {
            const px = Math.max(0, Math.min(width, link.x));
            const py = Math.max(0, Math.min(height, link.y));
            const pw = Math.max(0, Math.min(width - px, link.w));
            const ph = Math.max(0, Math.min(height - py, link.h));
            if (pw < 1 || ph < 1) continue;
            const hyperlink = { url: link.href };
            if (link.label) hyperlink.tooltip = link.label;
            s.addShape(pptx.ShapeType.rect, {
              x: px / width * slideInchesWide,
              y: py / height * slideInchesHigh,
              w: pw / width * slideInchesWide,
              h: ph / height * slideInchesHigh,
              fill: { color: "FFFFFF", transparency: 100 },
              line: { color: "FFFFFF", transparency: 100 },
              hyperlink,
              objectName: `link-${pageIndex + 1}-${j + 1}`
            });
          }
        });
        const p = path.join(out, `${base}.pptx`); await pptx.writeFile({ fileName: p }); written.push(p);
      }
    }

    if (want.pdf) {
      // PDF = one JPEG screenshot per page plus a near-invisible, searchable text layer and
      // transparent anchor overlays, so credit URLs stay clickable without touching the image.
      const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const escAttr = (t) => esc(t).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
      const layer = (runs = []) => runs.map((r) => `<span style="left:${r.x}px;top:${r.y}px;font-size:${(r.h * .78).toFixed(1)}px" data-w="${r.w}">${esc(r.t)}</span>`).join("");
      const linkLayer = (links = []) => links.map((l) => `<a class="lk" href="${escAttr(l.href)}"${l.label ? ` title="${escAttr(l.label)}"` : ""} style="left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${l.h}px"></a>`).join("");
      // Near-transparent text (not fully transparent, which the PDF writer drops), stretched to each line's measured width.
      const pagesHtml = pages.map((page) => `<div class="p"><img src="data:image/jpeg;base64,${page.jpeg}"><div class="tl">${layer(page.texts)}</div>${linkLayer(page.links)}</div>`).join("");
      const doc = `<!doctype html><meta charset="utf-8"><title>${esc(deckTitle)}</title><style>@page{size:${width}px ${height}px;margin:0}html,body{margin:0}.p{position:relative;width:${width}px;height:${height}px;page-break-after:always;overflow:hidden}.p img{width:100%;height:100%;display:block}.p .tl{position:absolute;inset:0;z-index:2;pointer-events:none}.p .tl span{position:absolute;white-space:pre;line-height:1;color:rgba(0,0,0,.004);transform-origin:0 0;font-family:"Noto Sans Thai","Leelawadee UI",sans-serif;font-feature-settings:"ccmp" 0,"locl" 0,"mark" 0,"mkmk" 0,"liga" 0}.p .lk{position:absolute;display:block;z-index:4;color:transparent;background:transparent;text-decoration:none;overflow:hidden}</style>${pagesHtml}<script>for(const s of document.querySelectorAll(".tl span")){const k=s.dataset.w/Math.max(1,s.scrollWidth);s.style.transform="scaleX("+k.toFixed(3)+")"}</script>`;
      const tmp = path.join(profile, "pdf.html"); await writeFile(tmp, doc);
      await send("Page.navigate", { url: pathToFileURL(tmp).href }, sessionId); await sleep(800);
      const { data } = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 }, sessionId);
      const p = path.join(out, `${base}.pdf`); await writeFile(p, Buffer.from(data, "base64")); written.push(p);
    }
    if (want.png) {
      await checkPngDestination(pages.length);
      await mkdir(pngDir, { recursive: true });
      for (const [index, page] of pages.entries()) {
        await writeFile(path.join(pngDir, pngName(index + 1)), Buffer.from(page.png, "base64"));
      }
      written.push(pngDir);
    }
    console.log(`exported ${n} slides (${pages.length} pages):\n` + written.map((w) => "  " + w).join("\n"));
  } finally {
    ws.close();
    await stopBrowser(chrome, profile);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
