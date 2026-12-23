#!/usr/bin/env node
// Render every slide of one or more decks in headless Chromium and flag layout defects:
// clipped Thai marks, overflow, text/decor overlap, low contrast, invisible text.
// Usage: node scripts/qa-deck.mjs [--shots <dir>] [--width 1280 --height 800] <deck.html>...
// Exit code 1 when any error-level finding exists.
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { activeSlideCheck, defaultBrowser, startBrowser, stopBrowser } from "./browser.mjs";

const identities = JSON.parse(await readFile(new URL("./sample-identities.json",import.meta.url),"utf8"));
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const shots = opt("--shots", "");
// 1280x720 matches the 16:9 export; also run --height 800 for 16:10 screens.
// From 1100px wide the deck is a 1280x720 stage scaled to the window, so every larger desktop size renders exactly the
// 1280x720 layout; auditing the scaled copy would mix screen and stage pixels. Audit the stage itself.
let width = +opt("--width", 1280), height = +opt("--height", 720);
if (!(width <= 720 || (height > width && width < 1200)) && (width !== 1280 || height !== 720)) { console.error(`note: ${width}x${height} shows the scaled 1280x720 stage; auditing at 1280x720`); width = 1280; height = 720; }
const PHONE = width <= 720 || (height > width && width < 1200); // phones and portrait tablets scroll (media-modes.mjs)
const browserBin = opt("--browser", defaultBrowser());
const strict = args.includes("--strict"); if (strict) args.splice(args.indexOf("--strict"), 1);
const templateMode = args.includes("--template");
if (templateMode) args.splice(args.indexOf("--template"), 1);
const files = args;
if (!files.length) { console.error("usage: qa-deck.mjs [--shots dir] <deck.html>..."); process.exit(2); }

// In-page audit of the active slide. Runs inside the deck.
async function audit(shot, textShot, maskShot) {
  const out = [];
  const load = async src => { const img = new Image(); img.src = src; await img.decode(); const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0); return cx.getImageData(0, 0, cv.width, cv.height); };
  const bgI = await load(shot), txI = await load(textShot), mkI = await load(maskShot);
  const nc = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const toRGB = c => { nc.clearRect(0, 0, 1, 1); nc.fillStyle = "#000"; nc.fillStyle = c; nc.fillRect(0, 0, 1, 1); const d = nc.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const at = (I, x, y) => { const i = (Math.round(y) * I.width + Math.round(x)) * 4; return [I.data[i], I.data[i + 1], I.data[i + 2], 1]; };
  const STAGE_MODE = matchMedia('screen and (min-width:721px) and (orientation:landscape), screen and (min-width:1200px)').matches; // see scripts/media-modes.mjs
  const PHONE_MODE = matchMedia('screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px)').matches;
  const slide = document.querySelector(".slide.active");
  // Inspect computed paint, including CSS variables, icon chips and SVG paint servers.
  // Keep photographic overlays, charts, maps and large illustrations independent.
  const symbols = new Set(slide.querySelectorAll('[data-icon],[data-phosphor-icon],.ph-icon,.mark,.logo,.icon,.brand-logo,.brand-initials,.brand-label,.h-bag-label,.pub-stepno,[role=tab],.min-tab-no,.presenter-credit img,.hotspot,.avatar,.emblem,.medal,.badge,.seal,.crest,.monogram'));
  for (const el of slide.querySelectorAll('[class]')) {
    if ([...el.classList].some(c=>/(?:^|[-_])(?:mark|logo|medallion|medal|initials?|mascot|seal|icon|ico|emblem|badge|crest|avatar|monogram|insignia|symbol|glyph|pictogram|signet|coin|pin|stamp|bookmark|shield|bullet|brand-logo)(?:$|[-_](?:icon|mark|image|badge|wrap|holder|box|frame|bg|logo|symbol)$)/i.test(c))) symbols.add(el);
  }
  // A glyph may sit inside an unnamed chip. Only include compact, icon-only
  // wrappers, so a photo panel or a text card stays independent of its icon.
  for (const icon of slide.querySelectorAll('[data-icon],.ph-icon,.icon,.ico')) {
    const holder = icon.parentElement;
    if (!holder || holder.textContent.trim() || holder.querySelector('img,video,canvas')) continue;
    const box = holder.getBoundingClientRect();
    if (box.width > 0 && box.height > 0 && box.width <= 260 && box.height <= 260) symbols.add(holder);
  }
  const gradient = /gradient\s*\(/i;
  const failed = new Set();
  function checkPaint(state) {
    for (const el of symbols) {
      if (!el.getClientRects().length || failed.has(el)) continue;
      const paint = [el,...el.querySelectorAll('*')].filter(node => !node.matches('img,video,canvas') || node === el);
      let bad = false;
      for (const node of paint) {
        for (const pseudo of [null,'::before','::after']) {
          const css = getComputedStyle(node,pseudo);
          if (pseudo && (css.content==='none'||css.content==='normal')) continue;
          if (gradient.test(css.backgroundImage+' '+css.maskImage+' '+css.borderImageSource)) bad=true;
          for (const v of [css.fill,css.stroke]) {
            const id=v.match(/url\([^)]*#([^)"']+)/)?.[1];
            if(id && /^(?:linear|radial)Gradient$/i.test(document.getElementById(id)?.localName||''))bad=true;
          }
        }
        if(node.matches('img') && /^data:image\/svg\+xml/i.test(node.src)){
          const [head,...body]=node.src.split(',');
          const svg=/;base64/i.test(head)?atob(body.join(',')):decodeURIComponent(body.join(','));
          if(/<(linear|radial)Gradient\b|gradient\s*\(/i.test(svg))bad=true;
        }
      }
      if (bad) {
        failed.add(el);
        out.push({level:"error",kind:"gradient-icon",msg:"Use a solid logo, icon or badge fill on "+el.tagName+"."+[...el.classList].join(".")+state});
      }
    }
  }
  checkPaint("");
  // Exercise local hover paint at the original cascade position and specificity.
  // This works on touch captures too, without moving focus or opening the HUD.
  const hoverRules = [];
  function collectHover(rules) {
    for (const rule of rules) {
      if (rule.selectorText?.match(/:(?:hover|focus|focus-visible|active)\b/) && /background|border-image|mask|fill|stroke|--[\w-]+\s*:/i.test(rule.style.cssText))
        hoverRules.push([rule,rule.selectorText]);
      if (rule.cssRules) collectHover(rule.cssRules);
    }
  }
  for (const style of document.querySelectorAll('style')) if (style.sheet) collectHover(style.sheet.cssRules);
  if (symbols.size && hoverRules.length) {
    try {
      for (const [rule,selector] of hoverRules) rule.selectorText=selector.replace(/:(hover|focus|focus-visible|active)\b/g,':is(:hover,:focus,:focus-visible,:active,*)');
      checkPaint(" on hover");
    } finally {
      for (const [rule,selector] of hoverRules) rule.selectorText=selector;
    }
  }
  const sr = slide.getBoundingClientRect();
  // desktop: the active slide must be the full-viewport layer, or a style broke the engine's slide positioning
  if (STAGE_MODE && (Math.abs(sr.top) > 2 || Math.abs(sr.left) > 2 || Math.abs(sr.width - innerWidth) > 2 || Math.abs(sr.height - innerHeight) > 2)) out.push({ level: "error", kind: "slide-layer", msg: `active slide box is ${Math.round(sr.left)},${Math.round(sr.top)} ${Math.round(sr.width)}x${Math.round(sr.height)}, not the ${innerWidth}x${innerHeight} viewport (a style overrode .slide position/size)` });
  // Portrait phones and tablets use a scrolling page. A style-owned absolute
  // slide or an extreme height leaves a blank strip and hides the deck's copy,
  // so catch that failure in the same reduced-motion mode used by this audit.
  if (PHONE_MODE) {
    const pos = getComputedStyle(slide).position;
    if (pos !== "relative") out.push({ level: "error", kind: "slide-layer", msg: `scrolling slide uses position:${pos}; it must remain position:relative on phone/tablet` });
    if (sr.height > 4000) out.push({ level: "error", kind: "overflow", msg: `scrolling slide is ${Math.round(sr.height)}px tall, which indicates a collapsed responsive layout` });
  }
  // a dead image URL leaves an empty frame; failed loads report complete with naturalWidth 0
  for (const img of slide.querySelectorAll("img")) if (img.getAttribute("src") && !img.naturalWidth && !img.closest("[hidden],[inert]")) out.push({ level: "error", kind: "broken-image", msg: `image failed to load or decode: ${(img.getAttribute("src") || "").slice(0, 90)}` });
  const thai = /[฀-๿]/;
  const TEXT = ".presenter-credit,.credit,figcaption,h1,h2,h3,p,li,.eyebrow,.kicker,.tag,.pill,.big-number,.stat-label,.bar label,.bar strong,th,td,.quote,.ring span,.ring-label,.brand-text strong,.brand-text span,.footer span,.flow-step strong,.flow-step span,kbd,.num";
  const visible = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05 && r.width > 0 && r.height > 0; };
  const label = el => (el.className && typeof el.className === "string" ? el.tagName.toLowerCase() + "." + el.className.trim().split(/\s+/)[0] : el.tagName.toLowerCase()) + ' "' + el.textContent.trim().replace(/\s+/g, " ").slice(0, 40) + '"';
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const blend = (top, bot) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bot[i] * (1 - a)).concat(1); };
  // union of the rendered glyph line boxes (tighter than the element box)
  const inkRect = el => { const rg = document.createRange(); rg.selectNodeContents(el); const eb = el.getBoundingClientRect(); const clamped = getComputedStyle(el).webkitLineClamp !== "none"; const rs = [...rg.getClientRects()].filter(x => x.width && x.height && (!clamped || x.top < eb.bottom)); if (!rs.length) return eb; return { left: Math.min(...rs.map(x => x.left)), top: Math.min(...rs.map(x => x.top)), right: Math.max(...rs.map(x => x.right)), bottom: Math.max(...rs.map(x => x.bottom)) }; };
  for (const h of slide.querySelectorAll("h1,h2,.quote")) {
    if (!h.textContent.trim() || h.closest(".scene-decor")) continue;
    const hs = getComputedStyle(h);
    let op = 1; for (let n = h; n && n !== slide; n = n.parentElement) op *= +getComputedStyle(n).opacity;
    if (hs.visibility === "hidden" || hs.display === "none" || op < 0.3 || !h.getClientRects().length) out.push({ level: "error", kind: "hidden", msg: `${label(h)} is not visible (opacity ${op.toFixed(2)})` });
  }
  // any element that owns text, whatever its tag (i, small, mark, sup...), must render
  for (const el of slide.querySelectorAll(".content *")) {
    if (!el.textContent.trim() || el.closest(".scene-decor,[aria-hidden='true'],.sr-only,svg,script,style,template,[hidden],[inert],.lightbox")) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && el.children.length) continue;
    const st = getComputedStyle(el);
    if (st.visibility === "hidden" || st.display === "none" || !el.getClientRects().length) { out.push({ level: "error", kind: "hidden", msg: `${label(el)} is hidden (${st.display === "none" ? "display:none" : st.visibility === "hidden" ? "visibility:hidden" : "no boxes"})` }); }
  }
  const present = el => { const st = getComputedStyle(el); const r = el.getBoundingClientRect(); return st.visibility !== "hidden" && st.display !== "none" && r.width > 0 && r.height > 0; };
  const texts = [...slide.querySelectorAll(TEXT)].filter(el => present(el) && el.textContent.trim() && !el.closest(".scene-decor,[inert],[hidden]")); // inert = the face of a turned card the audience cannot see
  // any other element under .content that owns a text node (custom divs, i, small...) gets the same opacity and contrast checks
  for (const el of slide.querySelectorAll(".content *")) {
    if (texts.includes(el) || el.closest(".scene-decor,[aria-hidden='true'],.sr-only,svg,script,style,template,[hidden],[inert],.lightbox") || !present(el)) continue;
    // runs inside a text block already checked are handled by the inline-run pass below
    let inBlock = false; for (let p = el.parentElement; p && !p.classList.contains("content"); p = p.parentElement) if (texts.includes(p)) { inBlock = true; break; }
    if (inBlock) continue;
    if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) texts.push(el);
  }
  // inline runs with their own color (.grad, strong, b, span) inside text blocks
  for (const el of [...texts]) for (const k of el.querySelectorAll("*")) {
    if (!k.textContent.trim() || texts.includes(k) || !present(k)) continue;
    const ck = getComputedStyle(k), cp = getComputedStyle(k.parentElement);
    if ((ck.webkitTextFillColor || ck.color) !== (cp.webkitTextFillColor || cp.color) || ck.backgroundClip === "text" || ck.opacity !== "1" || ck.visibility !== cp.visibility || ck.fontSize !== cp.fontSize || ck.fontWeight !== cp.fontWeight) texts.push(k);
  }
  for (const el of texts) {
    const s = getComputedStyle(el), r = inkRect(el), fs = parseFloat(s.fontSize);
    const isThai = thai.test(el.textContent);
    // 1) tight Thai line-height: headings and display numerals need extra
    // leading, while body copy follows the skill's 1.5 baseline.
    if (isThai && s.lineHeight !== "normal") {
      const lh = parseFloat(s.lineHeight);
      const displayThai = fs>=24 || /(?:^|[\s_-])(?:big-number|bn-big|banner|num|spot-num|chapter-no|ring|quote|price|no|number|big|code|year|time)(?:$|[\s_-])/i.test(String(el.className||''));
      const headingOwner = el.closest('h1,h2,h3');
      const required = (/^(H1|H2|H3)$/.test(el.tagName)||headingOwner) ? 1.34 : displayThai ? 1.30 : 1.50;
      const rg=document.createRange(); rg.selectNodeContents(el);
      const tops=[...rg.getClientRects()].filter(r=>r.width>0&&r.height>0).map(r=>r.top).sort((a,b)=>a-b);
      let lineCount=0,last=-Infinity;
      for(const top of tops)if(top-last>fs*.5){lineCount++;last=top;}
      if (lh < fs * (required - 0.01) && lineCount > 1)
        out.push({ level: "error", kind: "thai-line-height", msg: `${label(el)} line-height ${(lh / fs).toFixed(2)} wraps Thai lines (minimum ${required.toFixed(2)})`, });
    }
    // 2) clipping ancestors (overflow/clip-path) too close to the text box
    for (let a = el; a && a !== slide; a = a.parentElement) {
      const as = getComputedStyle(a);
      const clips = as.clipPath !== "none" || /(hidden|clip)/.test(as.overflowY);
      if (a === el && /(hidden|clip)/.test(as.overflowX) && el.scrollWidth > el.clientWidth + 2) { out.push({ level: "error", kind: "clip", msg: `${label(el)} clips its own text horizontally (${el.scrollWidth - el.clientWidth}px hidden)` }); break; }
      if (a === el && clips && s.webkitLineClamp === "none" && el.scrollHeight > el.clientHeight + 2) { out.push({ level: "error", kind: "clip", msg: `${label(el)} clips its own text (${el.scrollHeight - el.clientHeight}px hidden)` }); break; }
      if (a === el) continue;
      if (!clips) continue;
      const ar = a.getBoundingClientRect();
      const pad = isThai ? fs * 0.22 : 1;
      if (r.top - ar.top < pad - 1 || ar.bottom - r.bottom < pad - 1 || r.left < ar.left - 1 || r.right > ar.right + 1) {
        if (!(a.classList.contains("track")))
          out.push({ level: isThai ? "error" : "warn", kind: "clip", msg: `${label(el)} sits within ${pad.toFixed(0)}px of clipping edge of ${label(a).split(" ")[0]} (${as.clipPath !== "none" ? "clip-path" : "overflow"})` });
        break;
      }
    }
    // 3) out of slide bounds
    const inScroller = (() => { for (let a = el.parentElement; a && a !== slide; a = a.parentElement) if (/(auto|scroll)/.test(getComputedStyle(a).overflowX)) return true; return false; })();
    if (!inScroller && (r.right > sr.right + 1 || r.bottom > sr.bottom + 1 || r.left < sr.left - 1 || r.top < sr.top - 1))
      out.push({ level: "error", kind: "offscreen", msg: `${label(el)} extends outside the slide` });
    // 4) contrast measured on pixels: rendered text vs the same spot with all glyphs hidden.
    //    text-shadow stays painted in the background frame, so a dense halo behind the glyphs counts as their background.
    //    Works for any color syntax, gradients, and background-clip:text.
    {
      const ownBg = n => { const c = parse(getComputedStyle(n).backgroundColor); return c && c[3] > .3; };
      const vals = [];
      // solid text: declared color (any CSS color syntax, normalized by canvas) over the real background under each glyph.
      // clipped-gradient text: the rendered pixels themselves.
      const clipText = s.backgroundClip === "text" || s.webkitBackgroundClip === "text";
      let fgSolid = clipText ? null : toRGB(s.webkitTextFillColor && s.webkitTextFillColor !== "currentcolor" ? s.webkitTextFillColor : s.color);
      let eop = 1; for (let n = el; n && n !== document.documentElement; n = n.parentElement) eop *= +getComputedStyle(n).opacity;
      if (fgSolid) fgSolid = [fgSolid[0], fgSolid[1], fgSolid[2], fgSolid[3] * eop];
      // sample only the line boxes of this element's own text, so differently colored child runs are judged separately
      const own = [];
      const walk = n => { for (const k of n.childNodes) { if (k.nodeType === 3 && k.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(k); own.push(...[...rg.getClientRects()]); } else if (k.nodeType === 1 && !texts.includes(k) && getComputedStyle(k).display.startsWith("inline")) walk(k); } };
      walk(el);
      let area = 0, worstLine = Infinity;
      // only the part a reader can see: intersect with every clipping/scrolling ancestor
      let cx0 = 0, cx1 = innerWidth - 1, cy0 = 0, cy1 = innerHeight - 1;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const st = getComputedStyle(a); if (/(auto|scroll|hidden|clip)/.test(st.overflowX + st.overflowY)) { const ar = a.getBoundingClientRect(); cx0 = Math.max(cx0, ar.left); cx1 = Math.min(cx1, ar.right - (a.matches('.table-scroll.scrolls:not(.end)') ? 24 : 0)); /* the right-edge scroll fade is intentional */ cy0 = Math.max(cy0, ar.top); cy1 = Math.min(cy1, ar.bottom); } }
      for (const q of own) {
        const lineVals = [];
        const x0 = Math.max(cx0, q.left), x1 = Math.min(cx1, q.right), y0 = Math.max(cy0, q.top), y1 = Math.min(cy1, q.bottom);
        if (x1 - x0 < 2 || y1 - y0 < 2) continue;
        area += (x1 - x0) * (y1 - y0);
        const stepX = Math.max(1, (x1 - x0) / 80), stepY = Math.max(1, (y1 - y0) / 16);
        for (let y = y0; y < y1; y += stepY) for (let x = x0; x < x1; x += stepX) {
          const t = at(txI, x, y), b = at(bgI, x, y), m = at(mkI, x, y);
          if (Math.abs(m[0] - b[0]) + Math.abs(m[1] - b[1]) + Math.abs(m[2] - b[2]) < 60) continue; // not a glyph pixel (mask frame paints glyphs solid)
          const v = fgSolid ? ratio(blend(fgSolid, b), b) : ratio(t, b);
          vals.push(v); lineVals.push(v);
        }
        // each line and each line's right third judged alone, so a run that drifts onto a dark panel cannot hide in the average
        if (lineVals.length >= 6) { lineVals.sort((p, q) => p - q); worstLine = Math.min(worstLine, fgSolid ? lineVals[Math.floor(lineVals.length * .05)] : lineVals[Math.floor(lineVals.length * .5)]); }
        if (!fgSolid) { // clip-text gradients: every ~2em segment must read on its own
          const seg = Math.max(8, parseFloat(s.fontSize));
          for (let sx = x0; sx < x1; sx += seg / 2) { const sv = []; for (let y = y0; y < y1; y += stepY) for (let x = sx; x < Math.min(x1, sx + seg); x += stepX) { const t2 = at(txI, x, y), b2 = at(bgI, x, y), m2 = at(mkI, x, y); if (Math.abs(m2[0] - b2[0]) + Math.abs(m2[1] - b2[1]) + Math.abs(m2[2] - b2[2]) < 60) continue; sv.push(ratio(t2, b2)); } if (sv.length >= 6) { sv.sort((p, q) => p - q); worstLine = Math.min(worstLine, sv[Math.floor(sv.length * .5)]); } }
        }
      }
      const childBg = [...el.querySelectorAll("*")].some(ownBg);
      if (!vals.length && !childBg && area > 40 && !clipText) {
        for (const q of own) {
          const dx0=Math.max(cx0,q.left),dx1=Math.min(cx1,q.right),dy0=Math.max(cy0,q.top),dy1=Math.min(cy1,q.bottom);
          for(let y=Math.floor(dy0);y<dy1;y++) for(let x=Math.floor(dx0);x<dx1;x++) {
            const t=at(txI,x,y),b=at(bgI,x,y),m=at(mkI,x,y);
            if(Math.abs(m[0]-b[0])+Math.abs(m[1]-b[1])+Math.abs(m[2]-b[2])>=60) vals.push(fgSolid?ratio(blend(fgSolid,b),b):ratio(t,b));
          }
        }
      }
      const x0 = 0, x1 = area > 40 ? 10 : 0, y0 = 0, y1 = area > 40 ? 10 : 0;
      // glyph cores: 95th percentile ignores anti-aliased edges; no glyph pixels at all = invisible text
      if (!vals.length && !childBg && (x1 - x0) * (y1 - y0) > 40) out.push({ level: "error", kind: "contrast", msg: `${label(el)} is invisible against its background` });
      else if (vals.length && !childBg) {
        vals.sort((p, q) => p - q);
        const c = Math.min(worstLine, fgSolid ? vals[Math.floor(vals.length * .05)] : vals[Math.floor(vals.length * .5)]);
        const large = fs >= 24 || (fs >= 18.6 && +s.fontWeight >= 700);
        const need = large ? 3 : 4.5;
        if (c < need * 1.1) out.push({ level: c < need ? "error" : "warn", kind: "contrast", msg: `${label(el)} contrast ${c.toFixed(2)} ${c < need ? "<" : "near"} ${need}` });
      }
    }
  }
  // 5) text-on-text overlap (leaf text blocks that are not nested)
  const leaves = texts.filter(el => !texts.some(o => o !== el && el.contains(o)));
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) {
    const a = leaves[i], b = leaves[j]; if (a.contains(b) || b.contains(a)) continue;
    // words of one headline on adjacent lines: Thai line boxes include mark space, so ink rects touch by design
    if (a.classList.contains("w") && b.classList.contains("w") && a.closest("[data-words]") && a.closest("[data-words]") === b.closest("[data-words]") && Math.abs(inkRect(a).top - inkRect(b).top) > 4) continue;
    // compare line fragments: the union box of a run that wraps covers empty space beside its lines
    const frags = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const fs = [...rg.getClientRects()].filter((r) => r.width > 0 && r.height > 0); return fs.length ? fs : [inkRect(el)]; };
    let hit = null; for (const ra of frags(a)) for (const rb of frags(b)) { const ix = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), iy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top); if (ix > 4 && iy > 4 && (!hit || ix * iy > hit.ix * hit.iy)) hit = { ix, iy }; }
    if (hit) out.push({ level: "error", kind: "overlap", msg: `${label(a)} overlaps ${label(b)} by ${hit.ix.toFixed(0)}x${hit.iy.toFixed(0)}px` });
  }
  // 5b) Thai compound units must stay inline text: a style rule that blocks a span shatters paragraphs one word per line
  for (const u of slide.querySelectorAll(".content t-w,.content .nobr")) {
    if (!present(u) || u.closest(".scene-decor,[aria-hidden='true'],[hidden],[inert]")) continue;
    const d = getComputedStyle(u).display;
    if (!/^inline/.test(d) && d !== "contents") { out.push({ level: "error", kind: "word-stack", msg: `compound unit "${u.textContent.trim().slice(0, 20)}" renders display:${d} (a style rule targets span/.nobr); Thai text breaks apart` }); break; }
  }
  // 5c) one word per line: a wide text block whose lines are all a fraction of its width
  for (const el of leaves) {
    if (!thai.test(el.textContent) || el.closest(".scene-decor,svg") || el.querySelector("br")) continue; // authored <br> lines are intentional
    const box = el.getBoundingClientRect(); if (box.width < 160) continue;
    let turned = false; for (let n = el; n && n !== slide; n = n.parentElement) if (getComputedStyle(n).transform !== "none") { turned = true; break; } if (turned) continue; // rotated text reports one rect per text run
    const rg = document.createRange(); rg.selectNodeContents(el);
    const lines = new Map(); for (const r of rg.getClientRects()) { if (r.width < 1) continue; const k = Math.round(r.top / 4); const L = lines.get(k); if (L) { L.l = Math.min(L.l, r.left); L.r = Math.max(L.r, r.right); } else lines.set(k, { l: r.left, r: r.right }); }
    const ws = [...lines.values()].map((L) => L.r - L.l).sort((x, y) => x - y);
    if (ws.length >= 3 && ws[ws.length - 1] < box.width * 0.4) out.push({ level: "error", kind: "word-stack", msg: `${label(el)} wraps into ${ws.length} short lines (widest ${Math.round(ws[ws.length - 1])}px of ${Math.round(box.width)}px): words are stacking one per line` });
  }
  // 5d) photo credits must stay readable: not covered by a panel/photo/svg, and their backing must not sit on other text.
  // shortcut: elementsFromPoint skips pointer-events:none layers, so a click-through overlay is not caught.
  // the first element above the credit that actually paints at (x,y): transparent wrappers such as .content do not hide it
  const paintsAt = (el, x, y) => {
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity < 0.05) return false;
    if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(el.tagName) || (el instanceof SVGGeometryElement)) return true;
    const bg = parse(cs.backgroundColor); if ((bg && bg[3] > 0.3) || cs.backgroundImage !== "none") return true;
    for (const t of el.childNodes) if (t.nodeType === 3 && t.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(t); for (const q of rg.getClientRects()) if (x >= q.left && x <= q.right && y >= q.top && y <= q.bottom) return true; }
    return false;
  };
  const coverAt = (cr, x, y) => { for (const h of document.elementsFromPoint(x, y)) { if (h === cr || cr.contains(h)) return null; if (h.contains(cr)) continue; if (paintsAt(h, x, y)) return h; } return null; };
  for (const cr of slide.querySelectorAll(".credit,figcaption")) {
    if (!visible(cr) || cr.closest("[hidden],[inert],[aria-hidden='true']")) continue;
    const r = cr.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight) continue;
    let hidden = 0, n = 0, coverer = null;
    for (let k = 1; k <= 10; k++) { const x = r.left + (r.width * k) / 11, y = r.top + r.height / 2; if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) continue; n++; const top = coverAt(cr, x, y); if (top) { hidden++; coverer = top; } }
    if (n && hidden / n >= 0.3) out.push({ level: "error", kind: "credit-hidden", msg: `${label(cr)} is ${Math.round((hidden / n) * 100)}% covered, e.g. by ${coverer ? label(coverer) : "?"}` });
    const tr = document.createRange(); tr.selectNodeContents(cr); const tw = tr.getBoundingClientRect().width;
    // A rounded crop can cut through the first or last word even when
    // the rectangular bounds fit and no other element paints over it.
    if (cr.classList.contains("credit") && !cr.closest(".rail")) {
      const saved = cr.getAttribute("style");
      try {
        cr.style.setProperty("pointer-events", "auto", "important");
        const clipped = [...tr.getClientRects()].some(line => {
          if (line.width < 12 || line.height < 4) return false;
          const y = line.top + line.height / 2;
          if (y < 0 || y >= innerHeight) return false;
          const hit = x => document.elementsFromPoint(x, y).some(el => cr.contains(el));
          // Test text, excluding decorative padding. Ignore off-screen lines
          // and diagonal bounding boxes whose center is outside the credit.
          if (!hit(line.left + line.width / 2)) return false;
          return [line.left + 4, line.right - 4].some(x => x >= 0 && x < innerWidth && !hit(x));
        });
        if (clipped) out.push({ level: "error", kind: "credit-clipped", msg: label(cr) + " text crosses a clipping boundary" });
      } finally {
        if (saved == null) cr.removeAttribute("style"); else cr.setAttribute("style", saved);
      }
    }
    if (r.width > 400 && r.width > tw * 2.5) out.push({ level: "error", kind: "credit-hidden", msg: `${label(cr)} backing stretches to ${Math.round(r.width)}px for ${Math.round(tw)}px of text (left and right both set?)` });
    // phones scroll a tall slide, so only the width is a hard edge there; a horizontal rail scrolls its cards into view
    if (((STAGE_MODE && r.bottom > innerHeight + 1) || r.right > innerWidth + 1) && !cr.closest(".rail")) out.push({ level: "error", kind: "credit-hidden", msg: `${label(cr)} runs off the slide` });
    for (const el of leaves) { if (el === cr || cr.contains(el) || el.contains(cr)) continue; const q = inkRect(el); const ix = Math.min(r.right, q.right) - Math.max(r.left, q.left), iy = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (ix > 4 && iy > 4) { out.push({ level: "error", kind: "credit-hidden", msg: `${label(cr)} backing (${Math.round(r.width)}px wide) sits on ${label(el)}` }); break; } }
  }
  // 5e) text wider than its own painted box (a pill, badge or chip): the glyphs spill past the background/border
  for (const el of slide.querySelectorAll(".content *")) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || !visible(el)) continue;
    const cs = getComputedStyle(el); if (cs.overflow !== "visible" || el.closest(".scene-decor,svg,.rail,.table-scroll,.marquee,[aria-hidden='true']")) continue;
    const painted = (parse(cs.backgroundColor)?.[3] ?? 0) > 0.3 || cs.backgroundImage !== "none" || parseFloat(cs.borderLeftWidth) > 0;
    if (!painted) continue;
    // A DOM range over an element includes positioned descendants (icons,
    // focus treatments and extended touch areas). Measure glyph runs only.
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const rg = document.createRange(), br = el.getBoundingClientRect();
    let left=Infinity,right=-Infinity;
    while (walker.nextNode()) {
      if (!walker.currentNode.data.trim()) continue;
      rg.selectNodeContents(walker.currentNode);
      for (const r of rg.getClientRects()) if (r.width) {left=Math.min(left,r.left);right=Math.max(right,r.right);}
    }
    const tr = {left,right,width:right-left};
    if (tr.width > 0 && (tr.left < br.left - 3 || tr.right > br.right + 3)) out.push({ level: "error", kind: "text-spill", msg: `${label(el)} text runs ${Math.round(Math.max(br.left - tr.left, tr.right - br.right))}px outside its own box` });
  }
  // 6) decorative layers covering text
  const decors = [...document.querySelectorAll(".scene-decor .decor")].filter(visible);
  for (const d of decors) {
    const rd = d.getBoundingClientRect(); const op = +getComputedStyle(d).opacity;
    if (op < 0.12) continue;
    for (const el of leaves) {
      const r = inkRect(el);
      const ix = Math.min(rd.right, r.right) - Math.max(rd.left, r.left), iy = Math.min(rd.bottom, r.bottom) - Math.max(rd.top, r.top);
      if (ix > 6 && iy > 6) { out.push({ level: "error", kind: "decor-overlap", msg: `decor ${d.getAttribute("class")} (opacity ${op}) covers ${label(el)}` }); }
    }
  }
  // 7) slide content overflow
  const c = slide.querySelector(".content");
  const ft = slide.querySelector(".footer");
  if (c && ft && STAGE_MODE) { const cr = c.getBoundingClientRect(), fr = ft.getBoundingClientRect(); if (cr.bottom > fr.top + 2) out.push({ level: "error", kind: "overflow", msg: `.content box runs ${Math.round(cr.bottom - fr.top)}px into the footer` }); }
  if (c && STAGE_MODE && c.scrollHeight > c.clientHeight + 2) { const cb = c.getBoundingClientRect().bottom; let far = null, fb = cb; for (const d of c.querySelectorAll("*")) { const b = d.getBoundingClientRect().bottom; if (b > fb + 1) { fb = b; far = d; } } out.push({ level: "error", kind: "overflow", msg: `.content overflows by ${c.scrollHeight - c.clientHeight}px [rows ${getComputedStyle(slide).gridTemplateRows}; content ${c.clientHeight}px in a ${innerHeight}px view]${far ? `; lowest: ${label(far)} ends ${Math.round(fb - cb)}px below` : ""}` }); }
  // 7a) a glued heading unit wider than its column wraps inside itself (ภาคตะวันออกเฉียง / เหนือ).
  // Count text-node fragments only (sup/sub and explicit <br> are not automatic wraps).
  for (const w of slide.querySelectorAll("[data-words] .w")) { if (!present(w) || w.querySelector("br")) continue; const tops = new Set(); for (const n of w.childNodes) { if (n.nodeType !== 3 || !n.data.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 1) tops.add(Math.round(r.top / 4)); } if (tops.size > 1) out.push({ level: "warn", kind: "unit-wrap", msg: `${label(w)} wraps inside one word unit: shorten the heading or wrap fewer words in .nobr` }); }
  // 7c) chart rings are graphics: the arc must stand apart from the card behind it (2:1)
  for (const r of slide.querySelectorAll(".ring")) {
    if (!present(r)) continue;
    const pr = document.createElement("i"); pr.style.cssText = "position:absolute;color:var(--rc,var(--a1))"; r.appendChild(pr); const arc = toRGB(getComputedStyle(pr).color); pr.remove();
    // backdrop = the rendered pixels just outside the ring (gradients, images, translucent cards included)
    const rb = r.getBoundingClientRect(), sc = bgI.width / innerWidth, px = [];
    for (const [x, y] of [[rb.left - 6, rb.top + rb.height / 2], [rb.right + 6, rb.top + rb.height / 2], [rb.left + rb.width / 2, rb.top - 6], [rb.left + rb.width / 2, rb.bottom + 6]]) if (x > 0 && y > 0 && x < innerWidth && y < innerHeight) px.push(at(bgI, x * sc, y * sc));
    const bg = px.length ? [0, 1, 2].map((k) => px.reduce((t, p) => t + p[k], 0) / px.length) : toRGB(getComputedStyle(document.body).backgroundColor);
    let op = 1; for (let n = r; n && n !== slide; n = n.parentElement) op *= +getComputedStyle(n).opacity;
    const al = (arc[3] ?? 1) * op; for (let k = 0; k < 3; k++) arc[k] = arc[k] * al + bg[k] * (1 - al);
    const k = ratio(arc, bg); if (k < 2) out.push({ level: "warn", kind: "ring-contrast", msg: `${label(r)} arc ${k.toFixed(2)}:1 against its card (< 2:1)` });
  }
  // 7b) body text the auto-fit shrank below projection size: split the slide instead (warning, not strict)
  // projected reading size (desktop 1280x720 canvas, which the stage scales up on larger screens): body copy (paragraphs, list items,
  // table cells, leads, quotes, notes) never below 13px, and at most 30% of a slide's body characters below 15px. Labels are exempt.
  if (STAGE_MODE) {
    const BODY = "p,li,td,dd,blockquote,.lead,.quote,figcaption:not(.credit)";
    const skip = "th,kbd,.kicker,.footer,.tag,.pill,.eyebrow,.bar label,.presenter-credit,.credit,sup,sub,.scene-decor,[aria-hidden='true'],small";
    let total = 0, under = 0, min = 99, minEl = null;
    for (const el of slide.querySelectorAll(BODY)) {
      if (!el.closest(".content") || el.closest(skip) || !visible(el) || el.closest("[hidden],[inert]")) continue;
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").replace(/\s+/g, "");
      if (!own) continue;
      const f = parseFloat(getComputedStyle(el).fontSize);
      total += own.length; if (f < 15) under += own.length;
      if (f < min) { min = f; minEl = el; }
    }
    if (min < 13) out.push({ level: "error", kind: "small-text", msg: `${label(minEl)} body text at ${min.toFixed(1)}px (< 13px on the 1280x720 canvas): enlarge it or move copy to another slide` });
    else if (total > 40 && under / total > 0.3) out.push({ level: "error", kind: "small-text", msg: `${Math.round((under / total) * 100)}% of the body copy is below 15px: enlarge the body size or cut copy` });
  }
  // 8) leftover placeholders
  if (slide.querySelector("[data-phosphor-icon]")) out.push({ level: "error", kind: "placeholder", msg: "unresolved data-phosphor-icon" });
  return out;
}

// runs in the page: finish the active slide's reveals and report any that do not rest at transform/filter none and opacity 1
function motionRest() {
  const els = [...document.querySelectorAll(".slide.active :is([data-words] .w,[data-animate])")];
  for (const el of els) for (const a of el.getAnimations()) try { a.finish(); } catch {}
  // a finished animation reports identity values such as matrix(1, 0, 0, 1, 0, 0) or brightness(1) instead of none
  const moved = (t) => { if (t === "none") return false; const v = t.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number); const id = v.length === 16 ? [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] : [1, 0, 0, 1, 0, 0]; const tx = v.length === 16 ? [12, 13] : [4, 5]; return v.some((x, k) => Math.abs(x - id[k]) > (tx.includes(k) ? 0.5 : 0.001)); };
  const filtered = (f) => f.replace(/blur\(0px\)|(?:brightness|contrast|saturate|opacity)\(1\)|(?:sepia|grayscale|invert)\(0\)|hue-rotate\(0deg\)/g, "").trim().replace(/^none$/, "") !== "";
  const bad = els.filter((el) => { const c = getComputedStyle(el); return moved(c.transform) || filtered(c.filter) || +c.opacity < 0.99; });
  if (!bad.length) return [];
  const c = getComputedStyle(bad[0]);
  const what = `${bad[0].tagName.toLowerCase()}${bad[0].classList.length ? "." + [...bad[0].classList].join(".") : ""} "${bad[0].textContent.trim().slice(0, 24)}"`;
  return [{ level: "error", kind: "motion-rest", msg: `${bad.length} reveal element(s) stay displaced after the animation, e.g. ${what} transform=${c.transform} filter=${c.filter} opacity=${c.opacity}. Text can overlap or blur on screen; end the keyframes at transform:none, filter:none, opacity:1.` }];
}

async function main() {
  const { chrome, profile, wsUrl } = await startBrowser(browserBin, "qa");
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.addEventListener("open", r, { once: true }));
  let seq = 0; const pending = new Map(); const listeners = [];
  ws.addEventListener("message", e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const { ok, fail } = pending.get(m.id); pending.delete(m.id); m.error ? fail(new Error(m.error.message)) : ok(m.result); }
    else listeners.forEach(l => l(m));
  });
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
    const id = ++seq; pending.set(id, { ok, fail }); ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const report = [];
  try {
    for (const file of files) {
      if (files.length > 1) console.error("[QA] " + path.basename(file));
      const { targetId } = await send("Target.createTarget", { url: "about:blank" });
      const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
      const consoleMsgs = [];
      const onMsg = m => {
        if (m.sessionId !== sessionId) return;
        if (m.method === "Runtime.consoleAPICalled" && /warn|error/.test(m.params.type)) consoleMsgs.push(m.params.args.map(a => a.value ?? a.description).join(" "));
        if (m.method === "Runtime.exceptionThrown") consoleMsgs.push("exception: " + m.params.exceptionDetails.text + " " + (m.params.exceptionDetails.exception?.description || ""));
      };
      listeners.push(onMsg);
      await send("Runtime.enable", {}, sessionId);
      await send("Page.enable", {}, sessionId);
      await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: PHONE }, sessionId);
      // reduced motion = final animation state, so the audit sees what the audience sees after reveal
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
      const url = pathToFileURL(path.resolve(file)).href;
      const nav = await send("Page.navigate", { url }, sessionId);
      if (nav.errorText) {
        report.push({ file, slides: 0, findings: [{ slide: 0, level: "error", kind: "navigation", msg: nav.errorText }] });
        listeners.splice(listeners.indexOf(onMsg), 1);
        await send("Target.closeTarget", { targetId });
        continue;
      }
      await send("Runtime.evaluate", { expression: "document.readyState==='loading'?new Promise(r=>document.addEventListener('DOMContentLoaded',()=>r(true),{once:true})):true", awaitPromise:true }, sessionId);
      const n = (await send("Runtime.evaluate", { expression: "document.querySelectorAll('.slide').length", returnByValue: true }, sessionId)).result.value;
      if (!Number.isInteger(n) || n < 1) {
        report.push({ file, slides: 0, findings: [{ slide: 0, level: "error", kind: "deck", msg: "No slides found (.slide)." }] });
        listeners.splice(listeners.indexOf(onMsg), 1);
        await send("Target.closeTarget", { targetId });
        continue;
      }
      // web fonts may never settle offline or behind a stalled network: cap the wait and report it
      const fontsOk = (await send("Runtime.evaluate", { expression: "Promise.race([document.fonts.ready.then(()=>1),new Promise(r=>setTimeout(()=>r(0),8000))])", awaitPromise: true, returnByValue: true }, sessionId)).result.value;
      if (!fontsOk) consoleMsgs.push("web fonts did not finish loading within 8s: results use fallback fonts");
      // wait for the engine's auto-fit pass so screenshots and measurements see the final layout
      await send("Runtime.evaluate", { expression: "new Promise(r=>{const t=Date.now();(function w(){if(document.documentElement.dataset.fit==='done'||Date.now()-t>6000)r(1);else setTimeout(w,100)})()})", awaitPromise: true }, sessionId);
      const name = path.basename(file, ".html");
      if (shots) await mkdir(shots, { recursive: true });
      const findings = [];
      if (!templateMode) {
        const sampleQr = await send("Runtime.evaluate", {expression:"!!document.querySelector('[data-sample-qr]')",returnByValue:true},sessionId);
        if(sampleQr.result.value) findings.push({slide:0,level:"error",kind:"sample-qr",msg:"Replace the sample link and QR code with the same verified destination or remove them."});
        const sampleCopy = (manifest) => [...document.querySelectorAll(".slide")].flatMap((slide, index) => {
          const style=document.documentElement.dataset.style;
          const names=Object.hasOwn(manifest,style) ? manifest[style] : [];
          const visible = [slide.textContent,...[...slide.querySelectorAll("[alt],[aria-label],[title]")].flatMap(el=>[el.getAttribute("alt"),el.getAttribute("aria-label"),el.title])];
          // CSS labels on product imagery can survive a markup-only rebrand.
          if (!index) visible.push(document.title,...[...document.querySelectorAll("style")].flatMap(st=>
            [...st.textContent.matchAll(/\bcontent\s*:\s*["']([^"']+)["']/gi)].map(m=>m[1])));
          const normalize=t=>t.normalize("NFC").toLowerCase().replace(/\s+/g," ").trim();
          const text=normalize(visible.join(" "));
          const remaining=names.filter(n=>text.includes(normalize(n)));
          const issues=remaining.length?[{slide:index+1,level:"error",kind:"sample-brand",msg:"Replace sample identity: "+remaining.join(", ")}]:[];
          const labels = [
            [".footer span", /UG Slides Template|Pattern\s*·\s*(Chart|Compare|Flow|Quote|Stats|Table)/],
            [".kicker", /(?:Template\s*·\s*Showcase|Pattern\s*·\s*(?:Chart|Compare|Flow|Quote|Stats|Table)|^Next\s*·\s*Step$)/],
            [".brand-text span", /Cinematic Deck Engine|^(?:Count-up stats|Design belief|How to build a deck|Keyboard first)$/],
          ];
          return issues.concat(labels.flatMap(([selector, pattern]) => [...slide.querySelectorAll(selector)]
            .map((label) => label.textContent.trim().replace(/\s+/g, " "))
            .filter((label) => pattern.test(label))
            .map((label) => ({
              slide: index + 1, level: "error", kind: "sample-copy", msg: `Replace "${label}" in ${selector}.`,
            }))));
        });
        const result = await send("Runtime.evaluate", {
          expression: `(${sampleCopy})(${JSON.stringify(identities)})`, returnByValue: true,
        }, sessionId);
        findings.push(...result.result.value);
      }
      const evaluate = async expression => {
        const r = await send("Runtime.evaluate", { expression, returnByValue: true }, sessionId);
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
      };
      // Fit must be deterministic when entrance animation is enabled. Compare
      // the normal path with the reduced-motion path before auditing slides.
      if (!PHONE) {
        const reducedFit = await evaluate(`([...document.querySelectorAll('[data-fitfont-size]')].map(e=>getComputedStyle(e).fontSize).join('|'))`);
        await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "no-preference" }] }, sessionId);
        await evaluate("fitAll();document.documentElement.dataset.fit");
        const normalFit = await evaluate(`([...document.querySelectorAll('[data-fitfont-size]')].map(e=>getComputedStyle(e).fontSize).join('|'))`);
        if (reducedFit !== normalFit) findings.push({ slide: 0, level: "error", kind: "fit-motion-parity", msg: "auto-fit produces different font sizes with reduced motion and normal motion" });
        await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
        await evaluate("fitAll()" );
      }
      // Print uses a fixed 1280x720 page even when the browser started at a
      // phone viewport. Verify every content box after the real beforeprint
      // path, then restore the screen media before the interactive audit.
      await send("Emulation.setEmulatedMedia", { media: "print", features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
      await evaluate("dispatchEvent(new Event('beforeprint'))");
      await sleep(120);
      const printOverflow = await evaluate(`([...document.querySelectorAll('.slide')].flatMap((s,i)=>{
        const c=s.querySelector('.content');
        return c&&c.scrollHeight>c.clientHeight+2?[{slide:i+1,delta:Math.ceil(c.scrollHeight-c.clientHeight)}]:[];
      }))`);
      for (const f of printOverflow) findings.push({ slide: f.slide, level: "error", kind: "print-overflow", msg: `print content overflows its 720px slide by ${f.delta}px` });
      await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
      await evaluate("dispatchEvent(new Event('afterprint'))");
      const key = async (key,code,virtual,modifiers=0) => {
        for (const type of ["keyDown","keyUp"]) await send("Input.dispatchKeyEvent", {
          type,key,code,windowsVirtualKeyCode:virtual,modifiers
        }, sessionId);
      };

      // Include generated controls. Checking text nodes alone misses accessible names.
      const untagged = await evaluate(`[...document.querySelectorAll('.slide :is([alt],[title],[aria-label])')]
        .filter(e=>!e.matches(':lang(th)') && ['alt','title','aria-label'].some(a=>/[ก-๛]/.test(e.getAttribute(a)||'')))
        .map(e=>({slide:[...document.querySelectorAll('.slide')].indexOf(e.closest('.slide'))+1,tag:e.tagName}))`);
      for(const {slide,tag} of untagged)findings.push({slide,level:"error",kind:"lang",msg:"Thai accessible name needs lang=th on "+tag});
      // HUD contract on every width: pointer movement never shows it; a click/tap on the slide shows it; a slide change hides it.
      // Measured on the rendered HUD (display + opacity), not on the body class.
      {
        const problem = (kind,msg) => findings.push({slide:0,level:"error",kind,msg});
        const ui = async () => evaluate(`(() => {
          const e=document.getElementById('hud');
          if(!e)return null;
          const c=getComputedStyle(e);
          return c.display!=='none' && c.visibility!=='hidden' && +c.opacity>0.5;
        })()`);
        const mouse = (type, point, buttons=0) => send("Input.dispatchMouseEvent", {
          type, ...point, button:type==="mouseMoved"&&!buttons?"none":"left", buttons, clickCount:1
        }, sessionId);
        const click = async point => {
          if (PHONE) {
            await send("Input.dispatchTouchEvent", {type:"touchStart",touchPoints:[point]}, sessionId);
            await send("Input.dispatchTouchEvent", {type:"touchEnd",touchPoints:[]}, sessionId);
          } else {
            await mouse("mousePressed",point,1);
            await mouse("mouseReleased",point);
          }
          await sleep(350);
        };
        const start = await evaluate(`(() => {
          const s=document.querySelector('.slide.active'),r=s.getBoundingClientRect();
          for(const dy of [8,28,70,120])for(const dx of [8,36,88,130]){
            const x=Math.round(r.left+dx),y=Math.round(r.top+dy),e=document.elementFromPoint(x,y);
            if(e&&s.contains(e)&&!e.closest('a,button,input,select,textarea,[role=button],.media[data-zoom],[data-no-hud]'))return {x,y};
          }
        })()`);
        if (!start || await ui()!==false) problem("hud","Expected a slide with a hidden HUD on load");
        if (start) {
          if (PHONE) await send("Emulation.setTouchEmulationEnabled", {enabled:true}, sessionId);
          await mouse("mouseMoved",start);
          await sleep(300);
          if (await ui()!==false) problem("hud","HUD appeared on mouse movement");
          const end={x:start.x+32,y:start.y+15};
          await mouse("mousePressed",start,1);
          await mouse("mouseMoved",end,1);
          await mouse("mouseReleased",end);
          await sleep(300);
          if (await ui()!==false) problem("hud","HUD appeared after a drag");
          await click(start);
          if (await ui()!==true) problem("hud","HUD did not appear on click or tap");
          if(!PHONE){
            // The left edge can contain Frontier's clickable index. Move onto the
            // open canvas, away from both sets of controls.
            await mouse("mouseMoved",{x:640,y:360});
            await sleep(600);
            if(await ui())problem("hud","HUD stayed open after the pointer settled on the slide");
            await click(start);
          }
          // Use real pointer events. Stub only the privileged browser API
          // so this also works in headless sessions without fullscreen support.
          const fsPoint=await evaluate(`(()=>{
            const b=document.getElementById('fs'),r=b.getBoundingClientRect();
            window.__qaFS=0;
            document.documentElement.requestFullscreen=async()=>{window.__qaFS++};
            return r.width&&r.height?{x:r.x+r.width/2,y:r.y+r.height/2}:null;
          })()`);
          if(fsPoint){
            await click(fsPoint);
            if(await ui() || !(await evaluate("window.__qaFS===1 && !document.body.classList.contains('ui')")))
              problem("hud","Fullscreen click or tap must hide the HUD and invoke the fullscreen action");
            await click(start);
          }
          await evaluate("delete document.documentElement.requestFullscreen;delete window.__qaFS");
          // Drag from a visible HUD and return to the starting point before release.
          // The HUD must disappear on movement, even if no click event follows.
          await mouse("mousePressed",start,1);
          await mouse("mouseMoved",end,1);
          if (await evaluate("document.body.classList.contains('ui')")) problem("hud","An open HUD must hide while dragging");
          await mouse("mouseMoved",start,1);
          await mouse("mouseReleased",start);
          await sleep(300);
          if (await ui()!==false) problem("hud","The end of a drag reopened the HUD");
          await click(start);
          if (n>1) {
            const point=await evaluate(`(() => {const b=document.getElementById('next').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()`);
            await click(point);
            if (await ui()!==false || !(await evaluate(activeSlideCheck(1)))) problem("hud","Next button must advance and hide the HUD");
            if (!(await evaluate("document.getElementById('sr-status')?.textContent.includes('สไลด์ 2 ')"))) problem("a11y","Missing slide announcement");
            await key("ArrowLeft","ArrowLeft",37);
            await sleep(350);
            if (await ui()!==false || !(await evaluate(activeSlideCheck(0)))) problem("hud","Arrow navigation must return without showing the HUD");
          } else await click(start);
          if (!PHONE) {
            await evaluate("document.getElementById('preferences').click()");
            if(!await evaluate("document.getElementById('options')?.open"))problem("a11y","Missing reading preferences");
            await evaluate("document.getElementById('letter-keys').click();document.getElementById('stop-motion').click();document.getElementById('read-slide').click()");
            if(!await evaluate("document.getElementById('reading').open && document.getElementById('read-copy').innerText.trim().length>0 && document.documentElement.hasAttribute('data-static')"))problem("a11y","Reading view or static mode did not activate");
            await key("ArrowRight","ArrowRight",39);
            if(!await evaluate(activeSlideCheck(0)))problem("a11y","Reader leaked keys to the presentation");
            await evaluate("document.getElementById('read-close').click()");
            await key("g","KeyG",71);
            if(await evaluate("document.body.classList.contains('ovon')"))problem("a11y","Disabled shortcut opened overview");
            await evaluate("document.getElementById('letter-keys').click();document.getElementById('stop-motion').click();document.body.classList.remove('ui')");
            await key("g","KeyG",71);
            if (!(await evaluate("!document.getElementById('ov').closest('[inert]') && [...document.querySelectorAll('.slide,#hud,.fr-side')].every(e=>e.inert)"))) problem("a11y","Background controls are accessible behind overview");
            await key("Tab","Tab",9,8);
            if (!(await evaluate("document.activeElement===document.querySelector('#ovgrid > :last-child')"))) problem("a11y","Reverse Tab escaped overview");
            await key("Tab","Tab",9);
            if (!(await evaluate("document.activeElement===document.querySelector('#ovgrid > :first-child')"))) problem("a11y","Tab escaped overview");
            await key("Escape","Escape",27);
            if (!(await evaluate("document.getElementById('ov').inert && !document.querySelector('.slide.active').inert && [...document.querySelectorAll('.deck,#hud,.fr-side')].every(e=>!e.inert)"))) problem("a11y","Escape did not restore the slide");
          }
          await evaluate("getSelection()?.removeAllRanges();location.hash='#1';document.body.classList.remove('ui')");
        }
      }
      let lastTx = null;
      for (let i = 1; i <= n; i++) {
        await send("Runtime.evaluate", {
          // jump by hash: a jump always shows the whole slide, so [data-step] fragments are audited in their revealed state
          expression: `location.hash='#${i}';dispatchEvent(new HashChangeEvent('hashchange'));document.querySelector('.hint')?.classList.add('gone')`,
        }, sessionId);
        // Reduced motion makes the layout settle on paint. Await real image
        // decoding (including lazy content) instead of a fixed delay per page.
        await send("Runtime.evaluate", { expression: `(async()=>{
          const sl=document.querySelector('.slide.active');
          const images=[...sl.querySelectorAll('img[src]')];
          // Also verify images in an offscreen rail or a closed panel. Native
          // lazy loading can defer their request until after the audit.
          for(const img of images)img.loading='eager';
          await Promise.all(images.map(img=>Promise.race([
            img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,6000))
          ])));
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))));
        })()`, awaitPromise:true }, sessionId);
        const modal = await send("Runtime.evaluate", { expression: `(()=>{
          const figure=[...document.querySelectorAll('.slide.active .media[data-zoom]')].find(f=>f.getClientRects().length&&!f.closest('[hidden],[inert]'));
          if(!figure)return true;
          const button=figure.matches('[role=button]')?figure:figure.querySelector('img[role=button]');
          if(!button)return false;
          const peers=[...document.querySelectorAll('.deck,#hud,.fr-side')],prev=peers.map(e=>e.inert);
          button.focus({preventScroll:true});button.click();
          const ok=peers.every(e=>e.inert)&&document.activeElement?.matches('.lightbox:not([hidden]) .lb-close');
          dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
          return ok&&document.activeElement===button&&peers.every((e,j)=>e.inert===prev[j])&&document.querySelector('.lightbox').hidden;
        })()`,returnByValue:true},sessionId);
        if(modal.result.value!==true)findings.push({slide:i,level:"error",kind:"modal",msg:"Zoom control must isolate background navigation and restore focus on Escape"});
        if (PHONE) await sleep(110);
        const slideIsActive = async () => (await send("Runtime.evaluate", {
          expression: activeSlideCheck(i - 1), returnByValue: true,
        }, sessionId)).result.value === true;
        // Exercise the actual engine controls and return to the initial state before capture.
        const controls=await evaluate(`(()=>{
          const slide=document.querySelector('.slide.active');
          const visible=e=>e.getClientRects().length&&!e.closest('[inert],[hidden]');
          const flip=[...slide.querySelectorAll('.flip')].find(visible);
          const tabs=[...slide.querySelectorAll('.tabs')].find(t=>visible(t)&&t.querySelectorAll('[role=tab]').length>1);
          window.__qaControls={flip,tabs};
          return {flip:!!flip,tabs:!!tabs};
        })()`);
        if(controls.flip){
          await evaluate("__qaControls.flip.focus({preventScroll:true})");
          await key("Enter","Enter",13);
          const turned=await evaluate(`(()=>{
            const f=__qaControls.flip,b=f.querySelector('.flip-back');
            return f.matches('[aria-pressed=true].flipped')&&(!b||(!b.inert&&b.getAttribute('aria-hidden')!=='true'));
          })()`);
          await key(" ","Space",32);
          const reset=await evaluate(`(()=>{const f=__qaControls.flip;f.blur();return f.matches('[aria-pressed=false]:not(.flipped)')})()`);
          if(!turned||!reset)findings.push({slide:i,level:"error",kind:"flip-keys",msg:"Enter and Space must reveal and restore the card for keyboard and assistive technology"});
        }
        if(controls.tabs){
          await evaluate(`(()=>{const c=__qaControls;c.first=c.tabs.querySelector('[role=tab][aria-selected=true]');c.first.focus({preventScroll:true})})()`);
          await key("ArrowRight","ArrowRight",39);
          const changed=await evaluate(`(()=>{const c=__qaControls,t=document.activeElement;
            return t!==c.first&&c.tabs.contains(t)&&t.matches('[role=tab][aria-selected=true]')&&
              document.getElementById(t.getAttribute('aria-controls'))?.hidden===false&&document.getElementById(c.first.getAttribute('aria-controls'))?.hidden===true})()`);
          await key("ArrowLeft","ArrowLeft",37);
          const restored=await evaluate(`(()=>{const b=__qaControls.first,ok=b===document.activeElement&&b.matches('[aria-selected=true]');b.blur();return ok})()`);
          if(!changed||!restored)findings.push({slide:i,level:"error",kind:"tab-keys",msg:"Arrow keys must switch the selected tab, focus, and visible panel together"});
        }
        await evaluate("delete window.__qaControls");
        // Verify actual keyboard routing before resizing for capture.
        const scrollables = await evaluate(`[...document.querySelectorAll('.slide.active :is(.rail,.table-scroll)')]
          .map((w,index)=>({index,wide:w.clientWidth>0 && w.scrollWidth>w.clientWidth+2,
            named:!!(w.getAttribute('aria-label')?.trim()||document.getElementById(w.getAttribute('aria-labelledby'))?.textContent.trim()),tab:w.tabIndex}))
          .filter(w=>w.wide)`);
        for (const region of scrollables) {
          const target = "document.querySelectorAll('.slide.active :is(.rail,.table-scroll)')["+region.index+"]";
          if(!region.named || region.tab!==0){
            findings.push({slide:i,level:"error",kind:"scroll-focus",msg:"Scrollable rail/table needs a name and keyboard focus"});
            continue;
          }
          // The first CSS scroll-snap position can include a real padding inset.
          const origin = await evaluate(`(()=>{const w=${target};w.scrollTo({left:0,behavior:"instant"});w.focus({preventScroll:true});return w.scrollLeft})()`);
          await key("ArrowRight","ArrowRight",39);
          const moved = await evaluate(`document.activeElement===${target} && document.activeElement.scrollLeft>${origin}`);
          await key("ArrowLeft","ArrowLeft",37);
          const returned = await evaluate(`(()=>{const w=${target};if(!w||w!==document.activeElement)return false;
            const ok=Math.abs(w.scrollLeft-${origin})<=1;w.scrollLeft=0;w.blur();return ok})()`);
          if(!moved||!returned)findings.push({slide:i,level:"error",kind:"scroll-keys",msg:"Arrow keys must scroll the focused rail/table both ways without changing slides"});
        }
        if (!(await slideIsActive())) {
          findings.push({ slide: i, level: "error", kind: "navigation", msg: `Expected slide ${i} to be the only active slide after navigation.` });
          break;
        }
        if (PHONE) {
          const expression = `(() => {
            const bounds = document.querySelectorAll('.slide')[${i}-1].getBoundingClientRect();
            return bounds.top < innerHeight && bounds.bottom > 0 ? Math.ceil(bounds.height) : 0;
          })()`;
          const h = (await send("Runtime.evaluate", { expression, returnByValue: true }, sessionId)).result.value;
          if (!h) {
            findings.push({ slide: i, level: "error", kind: "navigation", msg: `Expected slide ${i} to scroll into view on mobile.` });
            break;
          }
          // A vh-based panel can grow when the capture viewport expands.
          // Check the actual resized slide before accepting a full-page shot.
          let captureHeight = Math.max(height, h);
          for (let attempt = 0; attempt < 4; attempt++) {
            await send("Emulation.setDeviceMetricsOverride", { width, height: captureHeight, deviceScaleFactor: 1, mobile: true }, sessionId);
            await send("Runtime.evaluate", { expression: `document.querySelectorAll('.slide')[${i}-1].scrollIntoView({block:'start'})` }, sessionId);
            await sleep(130);
            const measured = (await send("Runtime.evaluate", { expression, returnByValue: true }, sessionId)).result.value;
            if (measured <= captureHeight + 1) break;
            if (attempt === 3 || measured > 4096) {
              findings.push({slide:i,level:"error",kind:"capture-height",msg:`Slide grew to ${measured}px in a ${captureHeight}px capture. Check viewport-relative heights.`});
              break;
            }
            captureHeight = measured;
          }
          if (!(await slideIsActive())) {
            findings.push({ slide: i, level: "error", kind: "navigation", msg: `Expected slide ${i} to stay active during mobile capture.` });
            break;
          }
        }
        // the audit runs under reduced motion, which forces the reveal end state; replay the motion and check it ends there too
        await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] }, sessionId);
        const rest = (await send("Runtime.evaluate", { expression: `(${motionRest})()`, returnByValue: true }, sessionId)).result.value || [];
        if (!PHONE) {
          // Inspect all theme-specific pseudo-elements, not just known engine classes.
          const light = await send("Runtime.evaluate",{expression:`(()=>{
            const root=document.documentElement,previous=root.dataset.motion;
            root.dataset.motion='light';
            try {
              const current=document.querySelector('.slide.active');
              return document.getAnimations().filter(a=>{
                const target=a.effect?.target, timing=a.effect?.getComputedTiming();
                if (target===current && a.animationName==='tFade' && timing.endTime<=250) return false;
                if (target?.closest?.('.slide:not(.active)')) return false;
                return a.playState==='running' && timing?.endTime>0;
              }).map(a=>a.animationName||a.transitionProperty||'unnamed');
            } finally {
              if(previous===undefined)delete root.dataset.motion;else root.dataset.motion=previous;
            }
          })()`,returnByValue:true},sessionId);
          if (light.exceptionDetails || light.result.value?.length) findings.push({slide:i,level:"error",kind:"light-motion",msg:"Unexpected running effects in light mode: "+(light.result.value||[]).join(", ")});
        }
        await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
        for (const f of rest) findings.push({ slide: i, ...f });
        const pass = async () => {
          const txShot = (await send("Page.captureScreenshot", { format: "png" }, sessionId)).data; lastTx = txShot;
          await send("Runtime.evaluate", { expression: `(()=>{const st=document.createElement('style');st.id='qa-hide';st.textContent='*::before,*::after,*::marker{color:transparent!important;-webkit-text-fill-color:transparent!important;-webkit-text-stroke:0!important}';document.head.appendChild(st);document.querySelectorAll('body *').forEach(e=>{e.dataset.qaStyle=e.getAttribute('style')??'\\u0000';const c=getComputedStyle(e);if(c.backgroundClip==='text'||c.webkitBackgroundClip==='text')e.style.setProperty('visibility','hidden','important');for(const [k,v] of [['color','transparent'],['-webkit-text-fill-color','transparent'],['-webkit-text-stroke-width','0']])e.style.setProperty(k,v,'important')})})()` }, sessionId);
          await sleep(60);
          const bgShot = (await send("Page.captureScreenshot", { format: "png" }, sessionId)).data;
          // mask frame: every glyph painted solid, opaque, with contrasting color, so glyph positions are known even for text that renders invisibly.
          // Only elements that hold text are forced opaque; text-free decor keeps its real opacity so the background matches the bg frame.
          await send("Runtime.evaluate", { expression: `(()=>{const sl=document.querySelector('.slide.active');document.querySelectorAll('.slide.active, .slide.active *').forEach(e=>{if(e!==sl&&e.textContent.trim()&&getComputedStyle(e).opacity!=='1')e.style.setProperty('opacity','1','important');if(e.style.getPropertyValue('visibility')==='hidden')e.style.removeProperty('visibility');e.style.setProperty('color','#ff00ff','important');e.style.setProperty('-webkit-text-fill-color','#ff00ff','important');{const cs=getComputedStyle(e);if(cs.backgroundClip==='text'||cs.webkitBackgroundClip==='text'){e.style.setProperty('background','none','important')}}})})()` }, sessionId);
          await sleep(60);
          const mkShot = (await send("Page.captureScreenshot", { format: "png" }, sessionId)).data;
          await send("Runtime.evaluate", { expression: "document.getElementById('qa-hide').remove();document.querySelectorAll('[data-qa-style]').forEach(e=>{const v=e.dataset.qaStyle;if(v==='\\u0000')e.removeAttribute('style');else e.setAttribute('style',v);delete e.dataset.qaStyle})" }, sessionId);
          await sleep(60);
          if (process.env.QA_DUMP) { await writeFile(path.join(process.env.QA_DUMP, `${name}-${i}-text.png`), Buffer.from(txShot, "base64")); await writeFile(path.join(process.env.QA_DUMP, `${name}-${i}-bg.png`), Buffer.from(bgShot, "base64")); await writeFile(path.join(process.env.QA_DUMP, `${name}-${i}-mask.png`), Buffer.from(mkShot, "base64")); }
          return await send("Runtime.evaluate", { expression: `(${audit})("data:image/png;base64,${bgShot}","data:image/png;base64,${txShot}","data:image/png;base64,${mkShot}")`, awaitPromise: true, returnByValue: true }, sessionId);
        };
        let res = await pass();
        if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
        const seen = new Set(res.result.value.map(f => f.kind + f.msg));
        const firstTx = lastTx;
        // wide tables scroll sideways on phones: audit every scroll position so hidden columns are checked too
        const steps = (await send("Runtime.evaluate", { expression: `[...document.querySelectorAll('.slide.active .table-scroll')].map(t=>Math.ceil((t.scrollWidth-t.clientWidth)/Math.max(1,t.clientWidth*.8)))`, returnByValue: true }, sessionId)).result.value || [];
        for (let k = 1; k <= Math.max(0, ...steps); k++) {
          await send("Runtime.evaluate", { expression: `document.querySelectorAll('.slide.active .table-scroll').forEach(t=>t.scrollLeft=t.clientWidth*.8*${k})` }, sessionId);
          await sleep(80);
          const r2 = await pass();
          for (const f of r2.result?.value || []) if (!seen.has(f.kind + f.msg)) { seen.add(f.kind + f.msg); res.result.value.push({ ...f, msg: f.msg + " (table scrolled)" }); }
        }
        if (steps.length) await send("Runtime.evaluate", { expression: `document.querySelectorAll('.slide.active .table-scroll').forEach(t=>t.scrollLeft=0)` }, sessionId);
        // content behind interaction: audit turned flip cards and every other tab panel as the audience will see them
        const st = (await send("Runtime.evaluate", { expression: `(()=>{const s=document.querySelector('.slide.active');return {flips:s.querySelectorAll('.flip:not(.flipped)').length,tabs:[...s.querySelectorAll('[role=tablist]')].map(t=>t.querySelectorAll('[role=tab]').length)}})()`, returnByValue: true }, sessionId)).result.value || { flips: 0, tabs: [] };
        const act = async (js) => { await send("Runtime.evaluate", { expression: `${js};document.body.classList.remove('ui');1` }, sessionId); await sleep(140); };
        const extra = async (tag) => { const r = await pass(); for (const f of r.result?.value || []) if (!seen.has(f.kind + f.msg)) { seen.add(f.kind + f.msg); res.result.value.push({ ...f, msg: `${f.msg} (${tag})` }); } };
        // turn without transitions so the audit sees the settled faces (styles fade/rotate faces with delayed visibility)
        if (st.flips) { await act("(()=>{const t=document.createElement('style');t.id='qa-flip';t.textContent='.slide.active .flip,.slide.active .flip *{transition:none!important}';document.head.appendChild(t);document.querySelectorAll('.slide.active .flip:not(.flipped)').forEach(f=>f.click())})()"); await extra("cards turned"); await act("document.querySelectorAll('.slide.active .flip.flipped').forEach(f=>f.click());document.getElementById('qa-flip')?.remove()"); }
        // every hotspot note, opened one at a time, must fit on screen and read cleanly
        const hs = (await send("Runtime.evaluate", { expression: "document.querySelectorAll('.slide.active .hotspot').length", returnByValue: true }, sessionId)).result.value || 0;
        // a note is a popover over the picture, so only the note itself is audited: on screen, and its text readable on its own backing
        const POP = `(()=>{const out=[];const L=c=>{const m=c.match(/[\\d.]+/g);if(!m)return null;const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return [.2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2]),m[3]===undefined?1:+m[3]]};
          for(const p of document.querySelectorAll('.slide.active .hs-pop:not([hidden])')){const r=p.getBoundingClientRect();if(r.left<-1||r.right>innerWidth+1)out.push({level:'error',kind:'popup-offscreen',msg:'hotspot note runs '+Math.round(Math.max(-r.left,r.right-innerWidth))+'px past the screen edge'});
            for(const el of p.querySelectorAll('*')){if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;let bg=null;for(let n=el;n;n=n.parentElement){const b=L(getComputedStyle(n).backgroundColor);if(b&&b[1]>.9){bg=b[0];break}if(n===p)break}const fg=L(getComputedStyle(el).color);if(bg==null||!fg)continue;const c=(Math.max(bg,fg[0])+.05)/(Math.min(bg,fg[0])+.05);if(c<4.5)out.push({level:'error',kind:'contrast',msg:'hotspot note text "'+el.textContent.trim().slice(0,30)+'" contrast '+c.toFixed(2)+' < 4.5'})}}return out})()`;
        for (let h = 0; h < hs; h++) { await act(`document.querySelectorAll('.slide.active .hotspot')[${h}].click()`); for (const f of (await send("Runtime.evaluate", { expression: POP, returnByValue: true }, sessionId)).result.value || []) if (!seen.has(f.kind + f.msg)) { seen.add(f.kind + f.msg); res.result.value.push({ ...f, msg: `${f.msg} (hotspot ${h + 1} open)` }); } }
        if (hs) await act("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
        for (const [t, count] of st.tabs.entries()) {
          for (let j = 1; j < count; j++) { await act(`document.querySelectorAll('.slide.active [role=tablist]')[${t}].querySelectorAll('[role=tab]')[${j}].click()`); await extra(`tab ${j + 1}`); }
          if (count > 1) await act(`document.querySelectorAll('.slide.active [role=tablist]')[${t}].querySelectorAll('[role=tab]')[0].click()`);
        }
        const txShot = firstTx;
        for (const f of res.result.value) findings.push({ slide: i, ...f });
        if (shots) await writeFile(path.join(shots, `${name}-${i}.png`), Buffer.from(txShot, "base64"));
        if (PHONE) await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: true }, sessionId);
      }
      for (const m of consoleMsgs) findings.push({ slide: 0, level: /overflows|exception|Failed/.test(m) ? "error" : "warn", kind: "console", msg: m });
      report.push({ file, slides: n, findings });
      listeners.splice(listeners.indexOf(onMsg), 1);
      await send("Target.closeTarget", { targetId });
    }
  } finally {
    ws.close();
    await stopBrowser(chrome, profile);
  }

  let errors = 0;
  for (const r of report) {
    const e = r.findings.filter(f => f.level === "error"), w = r.findings.filter(f => f.level === "warn");
    const sw = strict ? w.filter(f => f.kind !== "contrast" || / < /.test(f.msg)).length : 0; // strict: any warning fails, except "near threshold" contrast notes
    errors += e.length + sw;
    console.log(`${e.length + sw ? "FAIL" : "ok  "} ${path.basename(r.file)}  slides=${r.slides} errors=${e.length} warnings=${w.length}`);
    for (const f of r.findings) console.log(`   [${f.level}] #${f.slide} ${f.kind}: ${f.msg}`);
  }
  process.exitCode = errors ? 1 : 0;
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
