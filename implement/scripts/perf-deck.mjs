#!/usr/bin/env node
// Performance budget audit for portable HTML decks.
// Usage: node scripts/perf-deck.mjs <deck.html>... [--width 1280 --height 720] [--json] [--template] [--motion adaptive|full|light]
// Exit 1 when any check FAILs. WARNs are advisory.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { defaultBrowser, startBrowser, stopBrowser } from "./browser.mjs";

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const opt = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const value = args[i + 1]; args.splice(i, 2); return value; };
const width = +opt("--width", 1280);
const height = +opt("--height", 720);
const browserBin = opt("--browser", defaultBrowser());
const json = flag("--json");
// Responsive samples may reuse one large photo in small figures. Remote images always fail.
const templateMode = flag("--template");
const motion = opt("--motion", "adaptive");
if (!["adaptive", "full", "light"].includes(motion)) throw new Error("--motion must be adaptive, full or light");
const files = args;
if (!files.length || !Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
  console.error("usage: perf-deck.mjs <deck.html>... [--width 1280 --height 720] [--json]");
  process.exit(2);
}

const MB = 1024 * 1024, KB = 1024;
const IGNORED_HOSTS = new Set(["fonts.googleapis.com", "fonts.gstatic.com"]);
const short = (url, n = 68) => url.length > n ? url.slice(0, n - 1) + "…" : url;
const isRemoteImage = (url) => {
  if (!/^https?:\/\//i.test(url)) return false;
  try { return !IGNORED_HOSTS.has(new URL(url).hostname); } catch { return false; }
};
function cssUrls(value) {
  const out = [];
  for (const match of value.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi)) out.push(match[1] ?? match[2] ?? match[3] ?? "");
  return out.map((url) => url.trim().replace(/\\([0-9a-f]{1,6}\s?)/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))).filter(Boolean);
}
function remoteImages(html) {
  const urls = new Set();
  const add = (raw) => { const url = raw.trim().replace(/^['"]|['"]$/g, ""); if (isRemoteImage(url)) urls.add(url); };
  for (const tag of html.matchAll(/<(?:img|source)\b[^>]*>/gis)) {
    for (const attr of tag[0].matchAll(/\s(?:src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      const value = attr[1] ?? attr[2] ?? "";
      if (/^\s*srcset\s*=/i.test(attr[0])) value.split(/\s*,\s*/).forEach((part) => add(part.trim().split(/\s+/)[0]));
      else add(value);
    }
  }
  for (const block of html.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)) cssUrls(block[0]).forEach(add);
  for (const attr of html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gis)) cssUrls(attr[1] ?? attr[2] ?? "").forEach(add);
  return [...urls];
}
function inlineImages(html) {
  const images = [];
  for (const match of html.matchAll(/data:image\/([a-z0-9.+-]+)((?:;[^,]*)?),([^"'<>)\s]*)/gi)) {
    const mime = `image/${match[1]}`;
    const payload = match[3] || "";
    let bytes = Buffer.byteLength(payload);
    if (/;base64/i.test(match[2] || "")) {
      const padding = (payload.match(/=+$/) || [""])[0].length;
      bytes = Math.max(0, Math.floor(payload.length * 3 / 4) - padding);
    } else {
      try { bytes = Buffer.byteLength(decodeURIComponent(payload)); } catch {}
    }
    images.push({ mime, bytes, encodedBytes: Buffer.byteLength(match[0]) });
  }
  return images;
}
const statusRank = { PASS: 0, WARN: 1, FAIL: 2 };
const worst = (statuses) => statuses.sort((a, b) => statusRank[b] - statusRank[a])[0] || "PASS";

const MEASURE = `async () => {
  const slide = document.querySelector('.slide.active');
  const slides = [...document.querySelectorAll('.slide')];
  if (!slide) return { error: 'no active slide' };
  const imgs = [...slide.querySelectorAll('img')];
  for(const img of imgs) if(!img.naturalWidth)img.loading='eager';
  await Promise.all(imgs.map((img) => Promise.race([
    img.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 6000)),
  ])));
  // Keep data URLs inside Chromium while matching repeated placements.
  const sources = window.__perfImageSources ??= new Map();
  const sourceId = (img) => {
    const url = img.currentSrc || img.src;
    if (!sources.has(url)) sources.set(url, sources.size + 1);
    return sources.get(url);
  };
  const viewportArea = innerWidth * innerHeight;
  // the slide, the always-on background layers, and their ::before/::after (a blurred backdrop pseudo-element repaints every frame too)
  const roots = [slide, ...slide.querySelectorAll('*'), ...document.querySelectorAll('.bg, .bg *, .vignette, .grain')];
  const items = roots.flatMap((el) => [[el, null], [el, '::before'], [el, '::after']]);
  let backdrop = 0;
  const blur = [];
  for (const [el, pseudo] of items) {
    const style = getComputedStyle(el, pseudo);
    if (pseudo && (style.content === 'none' || style.display === 'none')) continue;
    if ((style.backdropFilter && style.backdropFilter !== 'none') || (style.webkitBackdropFilter && style.webkitBackdropFilter !== 'none')) backdrop++;
    const named = style.filter || '';
    for (const match of named.matchAll(/blur\\(([\\d.]+)px\\)/gi)) {
      const px = +match[1];
      const rect = el.getBoundingClientRect();
      if (px > 12 && rect.width * rect.height > viewportArea * .25) {
        const label = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/)[0] : '') + (pseudo || '');
        blur.push({ label, px, area: rect.width * rect.height / viewportArea });
      }
    }
  }
  const activeInfinite = [];
  const inactiveInfinite = [];
  for (const animation of document.getAnimations()) {
    if (animation.effect?.getTiming?.().iterations !== Infinity || animation.playState !== 'running') continue;
    const target = animation.effect?.target;
    const owner = target?.nodeType === 1 ? target.closest('.slide') : null;
    const name = animation.animationName || animation.id || animation.transitionProperty || 'infinite animation';
    if (owner === slide) activeInfinite.push(name);
    else if (owner) inactiveInfinite.push({ slide: slides.indexOf(owner) + 1, name, target: target.tagName.toLowerCase() + (target.id ? '#' + target.id : '') });
  }
  return {
    slide: slides.indexOf(slide) + 1,
    images: imgs.map((img,index) => ({
      url: img.src.startsWith('data:') ? 'embedded image '+(index+1)+' '+img.alt.slice(0,60) : img.currentSrc || img.src || '(no source)', 
      naturalWidth: img.naturalWidth || 0,
      naturalHeight: img.naturalHeight || 0,
      broken: !!(img.getAttribute('src') && !img.naturalWidth),
      source: sourceId(img),
      zoomable: !!img.closest('.media[data-zoom]'),
      renderedWidth: Math.max(img.getBoundingClientRect().width,
        getComputedStyle(img).objectFit === 'cover' && img.naturalHeight
          ? img.getBoundingClientRect().height * img.naturalWidth / img.naturalHeight : 0),
    })),
    backdrop,
    blur,
    activeInfinite,
    inactiveInfinite,
  };
}`;

const FRAME_PROBE = `async (target) => {
  const supported = PerformanceObserver.supportedEntryTypes || [];
  const longType = supported.includes('long-animation-frame') ? 'long-animation-frame' : supported.includes('longtask') ? 'longtask' : null;
  let longCount = 0;
  const observer = longType ? new PerformanceObserver((list) => { longCount += list.getEntries().length; }) : null;
  try { observer?.observe({ type: longType, buffered: false }); } catch {}
  const intervals = [];
  let last = 0;
  const started = performance.now();
  await new Promise((resolve) => {
    const frame = (now) => {
      if (last) intervals.push(now - last);
      last = now;
      if (now - started < 1200) requestAnimationFrame(frame);
      else setTimeout(resolve, 60);
    };
    location.hash = '#' + target;
    dispatchEvent(new HashChangeEvent('hashchange'));
    requestAnimationFrame((now) => { last = now; requestAnimationFrame(frame); });
  });
  observer?.disconnect();
  if(document.querySelectorAll('.slide')[target-1]!==document.querySelector('.slide.active'))throw new Error('Transition did not reach slide '+target);
  intervals.sort((a, b) => a - b);
  const p95 = intervals.length ? intervals[Math.min(intervals.length - 1, Math.ceil(intervals.length * .95) - 1)] : 0;
  return {
    p95,
    max: intervals.length ? intervals[intervals.length - 1] : 0,
    over50: intervals.filter((value) => value > 50).length,
    frames: intervals.length,
    motion: document.documentElement.dataset.motion || "full",
    longCount,
    longType,
  };
}`;

async function cdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => { ws.addEventListener("open", resolve, { once: true }); ws.addEventListener("error", reject, { once: true }); });
  let seq = 0; const pending = new Map(); const listeners = new Set();
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const task = pending.get(message.id);
      if (!task) return;
      pending.delete(message.id);
      message.error ? task.reject(new Error(message.error.message)) : task.resolve(message.result);
    } else for (const listener of listeners) listener(message);
  });
  return {
    send: (method, params = {}, sessionId) => new Promise((resolve, reject) => {
      const id = ++seq; pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    }),
    on: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
    close: () => ws.close(),
  };
}

async function audit(file, client) {
  const { send } = client;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const evalJs = async (expression, sessionId) => {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId);
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const html = await readFile(file);
  const checks = [];
  const add = (id, status, message, details = {}) => checks.push({ id, status, message, ...details });
  const inline = inlineImages(html.toString("utf8"));
  const inlineBytes = inline.reduce((sum, image) => sum + image.bytes, 0);
  const largestInline = inline.reduce((max, image) => Math.max(max, image.bytes), 0);
  let weightStatus = html.length > 6 * MB ? "FAIL" : html.length > 3 * MB ? "WARN" : "PASS";
  if (largestInline > 450 * KB) weightStatus = "FAIL";
  add("file-weight", weightStatus, `HTML ${(html.length / MB).toFixed(2)} MB; ${inline.length} inline image(s), ${(inlineBytes / MB).toFixed(2)} MB decoded; largest ${(largestInline / KB).toFixed(1)} KB`, { bytes: html.length, inlineBytes, largestInline, inlineCount: inline.length });
  const remote = remoteImages(html.toString("utf8"));
  add("remote-images", remote.length ? "FAIL" : "PASS", remote.length ? `${remote.length} remote image URL(s) remain, so the deck is not portable offline; run optimize-deck.mjs` : "no remote image URLs remain", { count: remote.length, urls: remote.slice(0, 8) });

  let targetId = null;
  const errors = [];
  let off = () => {};
  try {
    ({ targetId } = await send("Target.createTarget", { url: "about:blank" }));
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    off = client.on((message) => {
      if (message.sessionId !== sessionId) return;
      if (message.method === "Runtime.consoleAPICalled" && ["error", "assert"].includes(message.params.type)) {
        errors.push(message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
      }
      if (message.method === "Runtime.exceptionThrown") {
        const detail = message.params.exceptionDetails;
        errors.push(`exception: ${detail.exception?.description || detail.text}`);
      }
    });
    await send("Runtime.enable", {}, sessionId);
    await send("Page.enable", {}, sessionId);
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }, sessionId);
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] }, sessionId);
    const url = pathToFileURL(path.resolve(file));
    if (motion !== "adaptive") url.searchParams.set("motion",motion);
    const navigation = await send("Page.navigate", { url: url.href }, sessionId);
    if (navigation.errorText) throw new Error(`cannot open deck: ${navigation.errorText}`);
    await evalJs("document.readyState==='loading'?new Promise(r=>document.addEventListener('DOMContentLoaded',()=>r(1),{once:true})):1",sessionId);
    const count = await evalJs("document.querySelectorAll('.slide').length", sessionId);
    if (!Number.isInteger(count) || count < 1) throw new Error("no slides found (.slide)");
    await evalJs("Promise.race([document.fonts.ready.then(()=>1),new Promise(r=>setTimeout(()=>r(0),8000))])", sessionId).catch(() => {});
    await evalJs("new Promise(r=>{const t=Date.now();(function w(){if(document.documentElement.dataset.fit==='done'||Date.now()-t>6000)r(1);else setTimeout(w,100)})()})", sessionId);

    const oversized = [];
    const broken = [];
    const placements = new Map();
    const inactive = [];
    const inactiveSeen = new Set();
    let maxBackdrop = 0, maxBackdropSlide = 0;
    const blurs = [];
    const infiniteCounts = [];
    // Traverse once with motion enabled. Measure each slide after its entrance
    // and include the transition back to the cover in the same frame budget.
    const transitions = [];
    await sleep(800);
    for (let i = 1; i <= count; i++) {
      if(i>1) transitions.push({from:i-1,to:i,...(await evalJs(`(${FRAME_PROBE})(${i})`,sessionId))});
      const measured = await evalJs(`(${MEASURE})()`, sessionId);
      if (measured.error) throw new Error(measured.error);
      if (measured.slide !== i) throw new Error("Expected slide "+i+", found "+measured.slide);
      for (const image of measured.images) {
        if (image.broken) broken.push({ slide: i, url: image.url });
        if (!image.renderedWidth || !image.naturalWidth) continue;
        const prior = placements.get(image.source);
        const largest = prior && prior.renderedWidth >= image.renderedWidth ? prior : { ...image, slide: i };
        largest.zoomable = image.zoomable || !!prior?.zoomable;
        placements.set(image.source, largest);
      }
      if (measured.backdrop > maxBackdrop) { maxBackdrop = measured.backdrop; maxBackdropSlide = i; }
      for (const blur of measured.blur) blurs.push({ slide: i, ...blur });
      infiniteCounts.push({ slide: i, count: measured.activeInfinite.length });
      for (const item of measured.inactiveInfinite) {
        const key = `${item.slide}:${item.target}:${item.name}`;
        if (!inactiveSeen.has(key)) { inactiveSeen.add(key); inactive.push(item); }
      }
    }

    add("broken-images", broken.length ? "FAIL" : "PASS", broken.length ? `${broken.length} image(s) failed to load; e.g. slide ${broken[0].slide}: ${short(broken[0].url, 60)}` : "every <img> on the active slides loaded", { images: broken });
    // Match optimize-deck's full-screen zoom allowance. A repeated asset
    // only has to be shipped once at the largest size that any slide needs.
    const zoomRetained = [];
    for (const image of placements.values()) {
      if (image.naturalWidth <= 600 || image.naturalWidth <= image.renderedWidth * 2.5) continue;
      const row = { ...image, renderedWidth: Math.round(image.renderedWidth), ratio: image.naturalWidth / image.renderedWidth };
      if (image.zoomable && image.naturalWidth <= 1600) zoomRetained.push(row);
      else oversized.push(row);
    }
    const sizeNote = oversized.length
      ? `${oversized.length} image source(s) over 2.5x their largest rendered width; e.g. slide ${oversized[0].slide}: ${short(oversized[0].url, 48)} ${oversized[0].naturalWidth}->${oversized[0].renderedWidth}px`
      : "no oversized <img> on any active slide";
    add("oversized-images", oversized.length && !templateMode ? "WARN" : "PASS",
      sizeNote + (zoomRetained.length ? `; ${zoomRetained.length} retained for zoom` : ""), { images: oversized, zoomRetained });
    const backdropWarn = maxBackdrop > 6;
    const blurWarn = blurs.length > 0;
    const activeInfiniteMax = infiniteCounts.reduce((max, item) => Math.max(max, item.count), 0);
    const infiniteWarn = activeInfiniteMax > 6;
    const cssStatus = worst([backdropWarn ? "WARN" : "PASS", blurWarn ? "WARN" : "PASS", infiniteWarn ? "WARN" : "PASS", inactive.length ? "FAIL" : "PASS"]);
    const bits = [];
    if (backdropWarn) bits.push(`${maxBackdrop} backdrop-filter elements on slide ${maxBackdropSlide}`);
    if (blurWarn) bits.push(`${blurs.length} large blur(>12px) element(s)`);
    if (infiniteWarn) bits.push(`${activeInfiniteMax} running infinite animations on one slide`);
    if (inactive.length) bits.push(`${inactive.length} infinite animation(s) still running on inactive slide(s): ${inactive.slice(0, 3).map((item) => `slide ${item.slide} ${item.name}@${item.target}`).join(', ')}`);
    add("expensive-css", cssStatus, bits.length ? bits.join("; ") : `backdrop-filter max ${maxBackdrop}, no large blur, no runaway infinite animation`, { maxBackdrop, blurs, activeInfiniteMax, inactive });

    if(count>1) transitions.push({from:count,to:1,...(await evalJs(`(${FRAME_PROBE})(1)`,sessionId))});
    const p95 = transitions.reduce((max, item) => Math.max(max, item.p95), 0);
    const maxFrame = transitions.reduce((max, item) => Math.max(max, item.max), 0);
    const over50 = transitions.reduce((sum, item) => sum + item.over50, 0);
    const longCount = transitions.reduce((sum, item) => sum + item.longCount, 0);
    const longType = transitions.find((item) => item.longType)?.longType || "unsupported";
    // headless Chromium rasterizes on the CPU, so one slow frame is not proof of a slow deck: only a sustained stall fails
    if (motion !== "adaptive" && transitions.some(t => t.motion !== motion)) throw new Error("Unexpected motion mode during " + motion + " audit");
    const smoothStatus = p95 > 120 ? "FAIL" : (p95 > 34 || maxFrame > 250) ? "WARN" : "PASS";
    add("transition-smoothness", smoothStatus, count > 1 ? `p95 ${p95.toFixed(1)} ms, max ${maxFrame.toFixed(1)} ms, ${over50} frame(s) >50 ms; ${longType} ${longCount} count(s). Headless Chromium has no GPU, so timings are pessimistic.` : "single slide; no transition frames to measure. Headless Chromium has no GPU, so timings are pessimistic.", { p95, maxFrame, over50, longCount, longType, transitions });

    add("console-errors", errors.length ? "FAIL" : "PASS", errors.length ? `${errors.length} console error/exception(s): ${errors.slice(0, 3).map((error) => short(error, 90)).join(" | ")}` : "no console errors or exceptions", { errors });
  } finally {
    off();
    if (targetId) await send("Target.closeTarget", { targetId }).catch(() => {});
  }
  return checks;
}

async function main() {
  const reports = [];
  const { chrome, profile, wsUrl } = await startBrowser(browserBin, "perf");
  const client = await cdpClient(wsUrl);
  try {
    for (const file of files) {
      if (files.length > 1) console.error("[perf] " + path.basename(file));
      let checks;
      try { checks = await audit(file, client); }
      catch (error) {
        checks = [{ id: "deck", status: "FAIL", message: error.message }];
      }
      const counts = { PASS: 0, WARN: 0, FAIL: 0 };
      for (const check of checks) counts[check.status]++;
      reports.push({ file: path.resolve(file), checks, ...counts });
    }
  } finally {
    client.close();
    await stopBrowser(chrome, profile);
  }
  const totals = { PASS: 0, WARN: 0, FAIL: 0 };
  for (const report of reports) for (const key of Object.keys(totals)) totals[key] += report[key];
  const exitCode = totals.FAIL ? 1 : 0;
  if (json) {
    console.log(JSON.stringify({ motion, reports, ...totals, exitCode, note: "Headless Chromium runs without GPU; frame timings are pessimistic." }, null, 2));
  } else {
    for (const report of reports) {
      console.log(`\n${report.file}`);
      for (const check of report.checks) console.log(`${check.status.padEnd(4)} ${check.message}`);
      console.log(`SUMMARY PASS ${report.PASS} · WARN ${report.WARN} · FAIL ${report.FAIL}`);
    }
    console.log(`\nTOTAL PASS ${totals.PASS} · WARN ${totals.WARN} · FAIL ${totals.FAIL}`);
  }
  if (exitCode) process.exitCode = 1;
}

main().catch((error) => {
  if (json) console.log(JSON.stringify({ error: error.message, exitCode: 1 }, null, 2));
  else console.error(error.message);
  process.exitCode = 1;
});
