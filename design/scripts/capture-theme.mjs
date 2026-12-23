#!/usr/bin/env node
// Collects the evidence for one theme with the design-capture method: screenshots, computed styles, layers, motion and reusable artwork.
// The source is our own template, so every value is read from the page (exact). Writes design/themes/<id>/{screenshots,evidence,assets}.
// usage: node capture-theme.mjs <id>...     needs the design-capture skill (DESIGN_CAPTURE=<dir> to override its location)
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { openBrowser, sleep } from "../../implement/scripts/cdp.mjs";

const design = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dc = [process.env.DESIGN_CAPTURE, path.join(os.homedir(), ".agents/skills/design-capture"), path.join(os.homedir(), ".codex/skills/design-capture")].find((d) => d && existsSync(path.join(d, "scripts/probe.js")));
if (!dc) throw new Error("design-capture skill not found: set DESIGN_CAPTURE");
const [probe, layers, watch] = await Promise.all(["probe.js", "layers.js", "watch.js"].map((f) => readFile(path.join(dc, "scripts", f), "utf8")));

// Runs in the page on one visible slide. Sizes are in px of the 1280x720 canvas.
const measure = () => {
  const slide = document.querySelector(".slide.active"), box = slide.getBoundingClientRect();
  // a canvas resolves every CSS colour syntax (color-mix() computes to color(srgb …) or oklab(…))
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const hex = (c) => { if (!c || c === "none") return null; pen.clearRect(0, 0, 1, 1); pen.fillStyle = "rgba(0,0,0,0)"; pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; if (!d[3]) return null; return "#" + [...d.slice(0, 3)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase() + (d[3] < 255 ? `@${+(d[3] / 255).toFixed(2)}` : ""); };
  const name = (e) => (e.tagName.toLowerCase() + [...e.classList].filter((c) => !/^(w|active|slide)$/.test(c)).slice(0, 2).map((c) => "." + c).join("")).slice(0, 48);
  const path = (e) => [e.parentElement && !e.parentElement.matches(".content,.slide") ? name(e.parentElement) : "", name(e)].filter(Boolean).join(" > ");
  const out = { text: [], surface: [], gaps: [], pad: null, art: [] };
  const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  // what is really painted behind the text: siblings and drawings count, not only ancestors. null = photo, gradient or see-through
  const behind = (e) => {
    const r = document.createRange(); r.selectNodeContents(e); const q = r.getClientRects()[0]; if (!q) return null;
    for (const n of document.elementsFromPoint(q.x + Math.min(q.width / 2, 60), q.y + q.height / 2)) {
      if (e.contains(n) && n !== e) continue; if (n.matches("img,video,canvas")) return null;
      const s = getComputedStyle(n);
      if (n.ownerSVGElement) { if (n.matches("text,tspan")) continue; if (!/^(none|url)/.test(s.fill)) { const h = hex(s.fill); if (h) return h.includes("@") || +s.fillOpacity < 1 ? null : h; } continue; }
      if (s.backgroundImage !== "none" || ["::before", "::after"].some((x) => { const k = getComputedStyle(n, x); return k.content !== "none" && k.position === "absolute" && (hex(k.backgroundColor) || k.backgroundImage !== "none") && parseFloat(k.height) > r.getBoundingClientRect().height * .8; })) return null; const h = hex(s.backgroundColor); if (h) return h.includes("@") ? null : h;
      if (n === slide) break;
    }
    const last = hex(getComputedStyle(document.body).backgroundColor); return last?.includes("@") ? null : last;
  };
  for (const e of [slide, ...slide.querySelectorAll("*")]) {
    if (e.closest("svg") && e.tagName !== "svg") continue;
    const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (!r.width || !r.height || s.visibility === "hidden" || e.closest("[aria-hidden=true]") && e.tagName !== "svg") continue;
    const own = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).map((n) => n.data.trim()).join(" ") || (e.matches("h1,h2,h3") ? e.textContent.trim() : "");
    if (own && !e.matches(".w,t-w")) {
      const fg = hex(s.color), bg = behind(e), solid = fg && bg && /^#\w{6}$/.test(fg) && /^#\w{6}$/.test(bg), [a, b] = solid ? [lum(fg), lum(bg)].sort((x, y) => y - x) : [];
      out.text.push({ sel: path(e), role: e.matches("h1,h2,h3") ? e.tagName.toLowerCase() : e.closest(".header") ? "header" : e.closest(".footer") ? "footer" : "", family: s.fontFamily.split(",").slice(0, 2).map((f) => f.replace(/["']/g, "").trim()).join(" / "), size: +parseFloat(s.fontSize).toFixed(1), weight: s.fontWeight, lh: +(parseFloat(s.lineHeight) / parseFloat(s.fontSize)).toFixed(2) || null, ls: s.letterSpacing === "normal" ? "0" : s.letterSpacing, tt: s.textTransform, fg, bg, ratio: solid ? +((a + .05) / (b + .05)).toFixed(1) : null, chars: own.length, sample: e.textContent.replace(/\u2060/g, "").replace(/\s+/g, " ").trim().slice(0, 40) });
    }
    const bg = hex(s.backgroundColor), bd = ["Top", "Right", "Bottom", "Left"].map((k) => (parseFloat(s[`border${k}Width`]) && s[`border${k}Style`] !== "none" ? `${k.toLowerCase()} ${s[`border${k}Width`]} ${s[`border${k}Style`]} ${hex(s[`border${k}Color`])}` : "")).filter(Boolean);
    const border = bd.length === 4 && new Set(bd.map((x) => x.split(" ").slice(1).join(" "))).size === 1 ? bd[0].replace("top", "all") : bd.join(", ");
    if (bg || border || s.boxShadow !== "none" || s.backgroundImage !== "none" || (s.clipPath !== "none" && r.width > 40)) out.surface.push({ sel: path(e), area: Math.round((r.width * r.height) / (box.width * box.height) * 1000) / 10, bg, image: s.backgroundImage === "none" ? null : s.backgroundImage.replace(/url\("data:[^"]{40,}"\)/g, "url(data)").slice(0, 220), radius: s.borderRadius === "0px" ? "0" : s.borderRadius, border, shadow: s.boxShadow === "none" ? "" : s.boxShadow.slice(0, 160), clip: s.clipPath === "none" ? "" : s.clipPath.slice(0, 120), pad: s.padding, w: Math.round(r.width), h: Math.round(r.height) });
    if (/flex|grid/.test(s.display)) for (const g of [s.columnGap, s.rowGap]) if (parseFloat(g) > 0) out.gaps.push(parseFloat(g));
  }
  const c = slide.querySelector(".content")?.getBoundingClientRect(); if (c) out.pad = { left: Math.round(c.left - box.left), right: Math.round(box.right - c.right), top: Math.round(c.top - box.top), bottom: Math.round(box.bottom - c.bottom) };
  return out;
};
// Large inline drawings become standalone SVG files: computed paint is written onto every node.
const artwork = () => {
  const out = [], KEYS = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-opacity", "opacity", "font-family", "font-size", "font-weight", "text-anchor", "transform", "transform-origin", "transform-box", "mix-blend-mode"];
  const DEF = { "fill-opacity": "1", "fill-rule": "nonzero", stroke: "none", "stroke-width": "1px", "stroke-linecap": "butt", "stroke-linejoin": "miter", "stroke-dasharray": "none", "stroke-opacity": "1", opacity: "1", transform: "none", "transform-box": "view-box", "mix-blend-mode": "normal", "text-anchor": "start" };
  // plain rgba() colours, so the file also opens in Figma, Illustrator and image tools
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const plain = (c) => { if (!/^(color|okl|lab|lch|hsl|hwb)/.test(c)) return c; pen.clearRect(0, 0, 1, 1); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return `rgba(${d[0]},${d[1]},${d[2]},${+(d[3] / 255).toFixed(3)})`; };
  const bake = (svg) => {
    const copy = svg.cloneNode(true), from = [svg, ...svg.querySelectorAll("*")], to = [copy, ...copy.querySelectorAll("*")];
    from.forEach((n, i) => { const s = getComputedStyle(n), t = to[i], text = /text|tspan/i.test(n.tagName); t.removeAttribute("class"); t.removeAttribute("style"); [...t.attributes].filter((a) => a.name.startsWith("data-") || a.name.startsWith("aria-")).forEach((a) => t.removeAttribute(a.name));
      if (/^(defs|title|desc|stop|linearGradient|radialGradient|pattern|clipPath|mask|filter|fe\w+)$/.test(n.tagName)) { if (n.tagName === "stop") t.setAttribute("style", `stop-color:${plain(s.stopColor)};stop-opacity:${s.stopOpacity}`); [...t.attributes].filter((a) => /var\(|color-mix/.test(a.value) && a.name !== "style").forEach((a) => t.removeAttribute(a.name)); return; }
      const css = KEYS.filter((k) => (text || !/^(font|text-anchor)/.test(k)) && (n !== svg || !/transform|opacity|blend/.test(k))).map((k) => [k, s.getPropertyValue(k)]).filter(([k, v]) => v && v !== DEF[k] && !(k === "transform-origin" && (s.transform === "none"))).map(([k, v]) => `${k}:${plain(v).replace(/"/g, "'")}`).join(";"); if (css) t.setAttribute("style", css); [...t.attributes].filter((a) => /var\(|color-mix/.test(a.value) && a.name !== "style").forEach((a) => t.removeAttribute(a.name)); });
    return copy;
  };
  // Gradients and <use> symbols often live in another SVG of the deck: bring them along or the shapes lose their paint.
  const refs = (n) => [...n.outerHTML.matchAll(/url\((?:&quot;|["'])?#([^"'&)]+)|href="#([^"]+)"/g)].map((m) => m[1] || m[2]);
  const bringRefs = (copy) => { const tried = new Set(); let defs, id; while ((id = refs(copy).find((x) => !tried.has(x) && !copy.querySelector(`[id="${x}"]`)))) { tried.add(id); const n = document.getElementById(id); if (!n) continue; if (!defs) copy.append(defs = document.createElementNS("http://www.w3.org/2000/svg", "defs")); defs.append(bake(n)); } };
  // A <use> takes fill and custom properties from the place where it stands; inside <defs> they read as black. Unfold it while the colours are read.
  const unfold = (svg) => {
    const undo = [];
    for (let round = 0; round < 3; round++) for (const u of svg.querySelectorAll("use")) {
      if (u.closest("defs,symbol")) continue;
      const src = document.getElementById((u.getAttribute("href") || u.getAttribute("xlink:href") || "").slice(1));
      if (!src || src.tagName === "symbol" || src.tagName === "svg" || undo.length > 400) continue;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g"), c = src.cloneNode(true), x = +u.getAttribute("x") || 0, y = +u.getAttribute("y") || 0;
      for (const at of u.attributes) if (!/^(href|xlink:href|x|y|width|height|id)$/.test(at.name)) g.setAttribute(at.name, at.value);
      if (x || y) g.setAttribute("transform", `${g.getAttribute("transform") || ""} translate(${x} ${y})`.trim());
      [c, ...c.querySelectorAll("[id]")].forEach((n) => n.removeAttribute("id")); g.append(c); u.replaceWith(g); undo.push([g, u]);
    }
    return () => undo.reverse().forEach(([g, u]) => g.replaceWith(u));
  };
  document.querySelectorAll("body svg").forEach((svg) => {
    const slide = svg.closest(".slide"), r = { w: svg.clientWidth || svg.getBoundingClientRect().width, h: svg.clientHeight || svg.getBoundingClientRect().height };
    if (svg.closest(".ph-icon,[data-sample-qr],#hud,.hud,dialog,.ov,.lightbox") || r.w * r.h < 14000 || svg.querySelectorAll("*").length < 4) return;
    const fold = unfold(svg), copy = bake(svg); fold(); bringRefs(copy);
    if (!copy.getAttribute("viewBox")) copy.setAttribute("viewBox", `0 0 ${r.w} ${r.h}`);
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg"); copy.setAttribute("width", Math.round(r.w)); copy.setAttribute("height", Math.round(r.h));
    out.push({ slide: [...document.querySelectorAll(".slide")].indexOf(slide) + 1, w: Math.round(r.w), h: Math.round(r.h), nodes: svg.querySelectorAll("*").length + 1, text: Boolean(svg.querySelector("text")), label: svg.getAttribute("aria-label") || svg.querySelector("title")?.textContent || "", svg: new XMLSerializer().serializeToString(copy) });
  });
  return out.sort((a, b) => b.w * b.h - a.w * a.h);
};
// The credit of a photo: its own caption, else the shortest text on the slide that names a photo source.
const creditOf = () => { window.credit = (img) => {
  const slide = img.closest(".slide"), photos = [...slide.querySelectorAll("img")].filter((i) => i.naturalWidth > 200), named = /(Wikimedia|Unsplash|StockSnap|Rawpixel|Flickr|WordPress Photo|Pexels|Pixabay)[^()]*\([^)]+\)|\((CC|Public domain)/i;
  const find = (root) => root && ([...root.querySelectorAll(".credit")].find((n) => n.textContent.trim()) ?? [...root.querySelectorAll("*")].filter((n) => !/^(SCRIPT|STYLE)$/.test(n.tagName) && named.test(n.textContent)).sort((a, b) => a.textContent.length - b.textContent.length || (a.contains(b) ? 1 : -1))[0]);
  let box = img.parentElement; while (box !== slide && !(find(box) && [...box.querySelectorAll("img")].filter((i) => photos.includes(i)).length === 1)) box = box.parentElement;
  const n = find(box); return { creditText: n?.textContent.trim().replace(/\s+/g, " ").replace(/^ภาพ[^:]*:\s*/, "").slice(0, 160) ?? "", credit: (n?.matches("a") ? n : n?.querySelector("a") ?? n?.closest("a"))?.href ?? "" };
}; };
// Credits without a link: the address the image file was downloaded from, as written in the theme source.
const imageOrigins = async (id) => { const file = path.join(design, "../implement/scripts/styles", `${id}.mjs`); if (!existsSync(file)) return new Map(); const text = JSON.stringify((await import(pathToFileURL(file).href)).default); return new Map([...text.matchAll(/<img src=\\"(https[^"\\]+)\\" alt=\\"([^"\\]*)/g)].map((m) => [m[2], m[1].replace(/\?.*/, "")])); };
// Close-ups: the heading, the largest repeated block, the header, a table, a control.
const details = () => {
  const s = document.querySelector(".slide.active"), sig = (n) => n.tagName + (n.classList[0] ?? ""), rect = (n) => { const r = n.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, out = [];
  const add = (what, n) => n && n.getBoundingClientRect().width > 30 && out.push({ what, sel: n.tagName.toLowerCase() + "." + [...n.classList].slice(0, 2).join("."), rect: rect(n), html: n.outerHTML.replace(/<svg[\s\S]*?<\/svg>/g, "<svg…/>").replace(/data:[^"']{80,}/g, "data:…").replace(/<\/?t-w>|\u2060/g, "").slice(0, 1400) });
  add("heading", s.querySelector("h1,h2")); add("header", s.querySelector(".header")); add("table", s.querySelector("table"));
  const kin = [...s.querySelectorAll(".content *")].filter((n) => !n.closest("svg,table") && n.parentElement.children.length > 1 && [...n.parentElement.children].filter((x) => sig(x) === sig(n)).length > 1 && n.offsetWidth * n.offsetHeight > 7000 && !n.matches("span,p,br,b")).sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0]; add("block", kin);
  add("control", s.querySelector(".tabs [role=tab],.flip,.hotspot,.pill,.tag,a.btn,.btn")); return out;
};

const browser = await openBrowser("capture");
try {
  for (const id of process.argv.slice(2)) {
    const source = path.join(design, "..", "implement/assets/templates", `${id}.html`), url = pathToFileURL(source).href, home = path.join(design, "themes", id), at = (...p) => path.join(home, ...p);
    for (const d of ["screenshots", "evidence", "assets"]) { for (const f of [].concat(d === "screenshots" ? [] : [d])) await rm(at(f), { recursive: true, force: true }); await mkdir(at(d), { recursive: true }); }
    const webp = { format: "webp", quality: 82 }, ready = "document.documentElement.dataset.fit==='done'";
    const p = await browser.tab(`${url}?motion=full`, 1280, 720, { ready });
    await p.ev("Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,6000))]).then(()=>1)");
    await p.ev("document.head.insertAdjacentHTML('beforeend','<style>*{pointer-events:auto!important}.bg,.grain,.vignette{pointer-events:none!important}</style>')");
    const n = await p.ev("slides.length"), slides = [], close = [], stack = {};
    const save = (f, o) => writeFile(at("evidence", f), JSON.stringify(o).replace(/file:\/\/[^"]*\//g, "")); // no local paths in the library
    await save("probe-template.json", await p.ev(probe));
    // motion: what starts when each slide arrives
    await p.ev(watch); for (let i = 1; i < n; i++) { await p.ev(`show(${i})`); await sleep(700); } await p.ev("show(0)"); await sleep(1500);
    await save("watch-entrances.json", await p.ev("__dcWatch.stop()"));
    // rest: every entrance is finished, then each slide is read and photographed
    const land = "document.getAnimations().forEach(a=>{const t=a.effect?.getComputedTiming();if(t&&t.endTime<Infinity)a.finish()});setFinals()";
    for (let i = 0; i < n; i++) {
      // counters run for 1.1 s; a picture taken earlier shows a number that is not in the deck
      await p.ev(`show(${i})`); await sleep(1300); await p.ev(land); await sleep(160);
      await p.shot(at("screenshots", `${String(i + 1).padStart(2, "0")}-slide.webp`), webp);
      slides.push({ n: i + 1, title: await p.ev("slideTitle(slides[cur])"), ...(await p.ev(`(${measure})()`)) });
      for (const d of await p.ev(`(${details})()`)) close.push({ slide: i + 1, ...d });
    }
    // one close-up of each kind at 2x, from the slide where it is largest; its layer stack goes to evidence
    const kinds = {}; for (const d of close) if (!kinds[d.what] || (d.what === "block" ? d.rect[2] * d.rect[3] > kinds[d.what].rect[2] * kinds[d.what].rect[3] : d.what === "heading" && d.slide === 1)) kinds[d.what] = d;
    for (const [what, d] of Object.entries(kinds)) {
      await p.ev(`show(${d.slide - 1})`); await sleep(1300); await p.ev(land); await sleep(80);
      const [x, y, w, h] = d.rect, m = 14, cx = Math.max(0, x - m), cy = Math.max(0, y - m);
      await p.shot(at("screenshots", `detail-${what}.webp`), { ...webp, clip: { x: cx, y: cy, width: Math.min(1280 - cx, w + 2 * m), height: Math.min(720 - cy, h + 2 * m), scale: 2 } });
      stack[what] = { slide: d.slide, sel: d.sel, ...(await p.ev(`(${layers})(${Math.min(1279, Math.max(0, x + w / 2))}, ${Math.min(719, Math.max(0, y + Math.min(h / 2, 40)))})`)) };
      await save(`layers-${what}.json`, stack[what]); d.shot = `screenshots/detail-${what}.webp`;
    }
    const art = await p.ev(`(${artwork})()`), kept = [], drawn = new Set(); let k = 0;
    for (const a of art) {
      // the same scenery on every slide counts once: compare size, node count and the first shapes
      const same = `${a.w}x${a.h}:${a.nodes}:${a.svg.replace(/id="[^"]*"|url\([^)]*\)/g, "").slice(200, 1400)}`; if (k >= 12 || a.svg.length > 400000 || drawn.has(same)) continue; drawn.add(same); const f = `assets/art-${String(++k).padStart(2, "0")}-${a.slide ? `s${a.slide}` : "all"}.svg`; await writeFile(at(f), a.svg); kept.push({ file: f, slide: a.slide || "all", w: a.w, h: a.h, nodes: a.nodes, text: a.text, label: a.label }); }
    // photos keep their licence credit; the file is the one embedded in the template
    const photos = [], seen = new Set(), origins = await imageOrigins(id);
    for (const f of await p.ev(`(${creditOf})()` + ";[...document.querySelectorAll('.slide img')].filter(i=>i.naturalWidth>200&&i.src.startsWith('data:image/')).map(i=>({src:i.src,slide:slides.indexOf(i.closest('.slide'))+1,alt:i.alt,w:i.naturalWidth,h:i.naturalHeight,...credit(i)}))")) {
      const { src, ...info } = f; if (seen.has(src)) continue; seen.add(src); if (!info.credit && origins.has(info.alt)) info.origin = origins.get(info.alt);
      info.file = `assets/photo-${String(seen.size).padStart(2, "0")}-s${f.slide}.${src.slice(11, src.indexOf(";")).replace("svg+xml", "svg").replace("jpeg", "jpg")}`;
      await writeFile(at(info.file), Buffer.from(src.slice(src.indexOf(",") + 1), "base64")); photos.push(info);
    }
    // artwork that the theme draws through CSS backgrounds (page scenery, bursts, textures)
    let bg = 0; const scenes = [], known = new Set();
    for (const f of await p.ev("[document.body,...document.querySelectorAll('.bg,.scene-decor,.slide,.slide *')].filter(e=>!e.closest('.ph-icon')).flatMap(e=>['','::before','::after'].map(x=>({e,v:getComputedStyle(e,x||null).backgroundImage}))).filter(o=>/url\\(\"data:image/.test(o.v)).map(o=>({slide:slides.indexOf(o.e.closest('.slide'))+1,src:o.v.match(/url\\(\"(data:image[^\"]+)\"/)[1]}))")) {
      if (known.has(f.src) || f.src.length < 1200 || bg >= 6) continue; known.add(f.src);
      const [head, ...rest] = f.src.split(","), body = rest.join(","), type = head.match(/image\/([\w+]+)/)[1].replace("svg+xml", "svg").replace("jpeg", "jpg"), name = `assets/scene-${String(++bg).padStart(2, "0")}${f.slide ? `-s${f.slide}` : ""}.${type}`;
      await writeFile(at(name), head.includes("base64") ? Buffer.from(body, "base64") : decodeURIComponent(body)); scenes.push({ file: name, slide: f.slide || "all" });
    }
    // scenes drawn by script: the canvas without the text, as a still picture
    let cv = 0;
    for (let i = 0; i < n; i++) {
      if (!(await p.ev(`slides[${i}].querySelector("canvas") ? 1 : 0`))) continue;
      await p.ev(`show(${i})`); await sleep(2600);
      for (const src of await p.ev(`[...slides[${i}].querySelectorAll("canvas")].filter(c=>c.clientWidth*c.clientHeight>60000).map(c=>{const o=document.createElement("canvas"),k=Math.min(1,1280/c.width);o.width=c.width*k;o.height=c.height*k;o.getContext("2d").drawImage(c,0,0,o.width,o.height);return o.toDataURL("image/webp",.82)})`)) {
        const file = `assets/canvas-${String(++cv).padStart(2, "0")}-s${i + 1}.webp`; await writeFile(at(file), Buffer.from(src.slice(src.indexOf(",") + 1), "base64")); scenes.push({ file, slide: i + 1 });
      }
    }
    await save("measured.json", { id, template: createHash("sha256").update(await readFile(source)).digest("hex").slice(0, 16), captured: new Date().toLocaleDateString("sv-SE"), slides, details: Object.values(kinds), art: kept, photos, scenes });
    await p.close();
    const m = await browser.tab(url, 390, 844, { ready }); await sleep(500); await m.shot(at("screenshots", "mobile.webp"), webp); await m.close();
    console.log(`${id}: ${n} slides, ${kept.length} drawings, ${cv} canvas scenes, ${photos.length} photos, ${Object.keys(kinds).length} close-ups`);
  }
} finally { await browser.close(); }
