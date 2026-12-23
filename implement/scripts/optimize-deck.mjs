#!/usr/bin/env node
// Make a delivered deck portable: download remote imagery, right-size it to WebP,
// and inline it (default) or write <deck>-assets/ next to the HTML.
// Usage: node scripts/optimize-deck.mjs <deck.html> [--external] [--max 1920] [--quality 0.78] [--out file] [--backup]
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { defaultBrowser, startBrowser, stopBrowser } from "./browser.mjs";

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const opt = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const value = args[i + 1]; args.splice(i, 2); return value; };
const external = flag("--external");
const backup = flag("--backup");
const max = +opt("--max", 1920);
const quality = +opt("--quality", 0.78);
const browserBin = opt("--browser", defaultBrowser());
const outArg = opt("--out", "");
const file = args[0];
if (!file || args.length > 1 || !Number.isFinite(max) || max < 1 || !Number.isFinite(quality) || quality < 0 || quality > 1) {
  console.error("usage: optimize-deck.mjs <deck.html> [--external] [--max 1920] [--quality 0.78] [--out file] [--backup]");
  process.exit(2);
}

const input = path.resolve(file);
const output = path.resolve(outArg || file);
const outputStem = path.basename(output, path.extname(output));
const assetsDir = path.join(path.dirname(output), `${outputStem}-assets`);
const REMOTE = /^https?:\/\//i;
const IGNORED_HOSTS = new Set(["fonts.googleapis.com", "fonts.gstatic.com"]);

const entity = (s) => s.replace(/&(#x?[0-9a-f]+|amp|quot|apos|lt|gt);/gi, (all, code) => {
  const lower = code.toLowerCase();
  if (!lower.startsWith("#")) return { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" }[lower] ?? all;
  const n = lower.startsWith("#x") ? parseInt(lower.slice(2), 16) : parseInt(lower.slice(1), 10);
  return Number.isFinite(n) ? String.fromCodePoint(n) : all;
});
const isRemoteImage = (url) => {
  if (!REMOTE.test(url)) return false;
  try { return !IGNORED_HOSTS.has(new URL(url).hostname); } catch { return false; }
};
const srcsetUrls = (value) => value.split(/\s*,\s*/).map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);
const cssUrls = (value) => {
  const urls = [];
  for (const match of value.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi)) urls.push(match[1] ?? match[2] ?? match[3] ?? "");
  return urls.map((url) => decodeCssUrl(url.trim())).filter(Boolean);
};
function decodeCssUrl(url) {
  return url.replace(/\\([0-9a-f]{1,6}\s?)/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/\\(.)/g, "$1");
}
function collectRemoteImages(html) {
  const found = new Map();
  const add = (raw) => {
    const decoded = entity(raw.trim().replace(/^['"]|['"]$/g, ""));
    if (!isRemoteImage(decoded)) return;
    if (!found.has(decoded)) found.set(decoded, new Set());
    found.get(decoded).add(raw.trim());
    if (html.includes(decoded)) found.get(decoded).add(decoded);
  };
  for (const match of html.matchAll(/<(?:img|source)\b[^>]*>/gis)) {
    const tag = match[0];
    for (const attr of tag.matchAll(/\s(?:src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      const value = attr[1] ?? attr[2] ?? "";
      if (/^\s*srcset\s*=/i.test(attr[0])) srcsetUrls(value).forEach(add);
      else add(value);
    }
  }
  for (const block of html.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)) cssUrls(block[0]).forEach(add);
  for (const attr of html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gis)) cssUrls(attr[1] ?? attr[2] ?? "").forEach(add);
  return found;
}

const METRICS = `async (urls) => {
  const wanted = new Set(urls);
  const clean = (u) => (u || '').trim().replace(/^['"]|['"]$/g, '');
  const fromSrcset = (value) => (value || '').split(/\\s*,\\s*/).map((p) => p.trim().split(/\\s+/)[0]).filter(Boolean).map(clean);
  const add = (map, url, rect, naturalWidth, naturalHeight, zoom = false, cover = false) => {
    url = clean(url);
    if (!wanted.has(url) || !rect || rect.width <= 0 || rect.height <= 0) return;
    const prev = map.get(url);
    // A wide photo cropped to a tall window needs enough pixels for the height.
    const cropWidth = cover && naturalHeight ? rect.height * naturalWidth / naturalHeight : 0;
    map.set(url, { url, width: Math.max(prev?.width || 0, rect.width, cropWidth), zoom: zoom || !!prev?.zoom });
  };
  const imgs = [...document.querySelectorAll('.slide.active img')].filter(img=>!img.src.startsWith('data:'));
  await Promise.all(imgs.map((img) => Promise.race([
    img.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ])));
  const info = imgs.map((img) => ({
    src: img.getAttribute('src') || '',
    srcset: img.getAttribute('srcset') || '',
    currentSrc: img.currentSrc || img.src || '',
    naturalWidth: img.naturalWidth || 0,
    naturalHeight: img.naturalHeight || 0,
  }));
  const measured = new Map();
  const slide = document.querySelector('.slide.active');
  if (slide) {
    for (const img of slide.querySelectorAll('img')) {
      const rect = img.getBoundingClientRect();
      const urls = new Set([img.currentSrc, img.src, img.getAttribute('src') || '']);
      fromSrcset(img.getAttribute('srcset')).forEach((u) => urls.add(u));
      for (const source of img.closest('picture')?.querySelectorAll('source') || []) fromSrcset(source.getAttribute('srcset')).forEach((u) => urls.add(u));
      const zoom = !!img.closest('.media[data-zoom]');
      const cover = getComputedStyle(img).objectFit === 'cover';
      for (const url of urls) add(measured, url, rect, img.naturalWidth, img.naturalHeight, zoom, cover);
    }
    for (const el of slide.querySelectorAll('*')) {
      const bg = getComputedStyle(el).backgroundImage;
      if (!bg || bg === 'none') continue;
      for (const match of bg.matchAll(/url\\(\\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\\s*\\)/g)) add(measured, match[1] ?? match[2] ?? match[3], el.getBoundingClientRect(), 0, 0);
    }
  }
  return { measured: [...measured.values()], imgs: info };
}`;

const REENCODE = `async ({ base64, mime, targetWidth, quality }) => {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: mime || 'application/octet-stream' });
  let source, width, height, bitmap = null;
  try {
    bitmap = await createImageBitmap(blob);
    source = bitmap; width = bitmap.width; height = bitmap.height;
  } catch {
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      source = img; width = img.naturalWidth; height = img.naturalHeight;
    } finally { URL.revokeObjectURL(url); }
  }
  if (!width || !height) throw new Error('decoded image has no dimensions');
  const scale = Math.min(1, targetWidth / width);
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('cannot create OffscreenCanvas context');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, w, h);
  bitmap?.close?.();
  const out = await canvas.convertToBlob({ type: 'image/webp', quality });
  if (out.type !== 'image/webp') throw new Error('Chromium cannot encode WebP');
  const data = new Uint8Array(await out.arrayBuffer());
  let binary = '';
  for (let i = 0; i < data.length; i += 0x8000) binary += String.fromCharCode(...data.subarray(i, i + 0x8000));
  return { base64: btoa(binary), mime: out.type, width: w, height: h, naturalWidth: width, naturalHeight: height };
}`;

function sniffMime(bytes, fallback = "") {
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) return "image/jpeg";
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (bytes.subarray(0, 4).toString("ascii") === "GIF8") return "image/gif";
  return fallback.split(";")[0].trim() || "application/octet-stream";
}
const slugFor = (url, index) => {
  try {
    const u = new URL(url);
    const stem = decodeURIComponent(path.basename(u.pathname)).replace(/\.[^.]+$/, "");
    const slug = `${stem}-${u.searchParams.get("photo") || ""}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
    return slug || `image-${index}`;
  } catch { return `image-${index}`; }
};
const kb = (bytes) => (bytes / 1024).toFixed(1);
const shortUrl = (url) => url.length > 58 ? url.slice(0, 55) + "…" : url;

async function cdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => { ws.addEventListener("open", resolve, { once: true }); ws.addEventListener("error", reject, { once: true }); });
  let seq = 0; const pending = new Map();
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const task = pending.get(message.id);
    if (!task) return;
    pending.delete(message.id);
    message.error ? task.reject(new Error(message.error.message)) : task.resolve(message.result);
  });
  return {
    send: (method, params = {}, sessionId) => new Promise((resolve, reject) => {
      const id = ++seq; pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    }),
    close: () => ws.close(),
  };
}

function imageTagRanges(html) {
  const opens = [...html.matchAll(/<section\b[^>]*>/gi)];
  const ranges = [];
  for (const open of opens) {
    const tag = open[0];
    if (!/\bclass\s*=\s*(?:"[^"]*\bslide\b[^"]*"|'[^']*\bslide\b[^']*')/i.test(tag)) continue;
    const end = html.indexOf("</section>", open.index + tag.length);
    if (end >= 0) ranges.push([open.index, end]);
  }
  return ranges;
}
function imageInfoForTag(tag, infos, results) {
  const attr = (name) => {
    const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "is"));
    return entity(match?.[1] ?? match?.[2] ?? "");
  };
  const src = attr("src"), srcset = attr("srcset");
  const info = infos.find((item) => item.src === src && item.srcset === srcset)
    || infos.find((item) => item.src === src || (!!srcset && item.srcset === srcset));
  // Use dimensions of the file we actually ship. A picture/source or
  // srcset selection can differ from the fallback src.
  const candidates = [info?.currentSrc, src, ...srcsetUrls(srcset)].filter(Boolean);
  for (const candidate of candidates) {
    const result = results.get(candidate) || results.get(entity(candidate));
    if (result?.width > 0 && result.height > 0) {
      return { naturalWidth: result.width, naturalHeight: result.height };
    }
    if (candidate === info?.currentSrc && info.naturalWidth > 0) return info;
  }
  return info || null;
}
async function decorateImageTags(html, infos, slideRanges, results) {
  return html.replace(/<img\b[^>]*>/gis, (tag, offset) => {
    let next = tag;
    const info = imageInfoForTag(tag, infos, results);
    const slideIndex = slideRanges.findIndex(([start, end]) => offset > start && offset < end);
    if (slideIndex > 0 && !/\sloading\s*=/i.test(next)) next = next.replace(/<img\b/i, '<img loading="lazy"');
    if (!/\sdecoding\s*=/i.test(next)) next = next.replace(/<img\b/i, '<img decoding="async"');
    if (info?.naturalWidth > 0) {
      if (!/\swidth\s*=/i.test(next)) next = next.replace(/<img\b/i, `<img width="${info.naturalWidth}"`);
      if (!/\sheight\s*=/i.test(next)) next = next.replace(/<img\b/i, `<img height="${info.naturalHeight}"`);
    }
    return next;
  });
}

async function main() {
  const html = await readFile(input, "utf8");
  const remote = collectRemoteImages(html);
  const urls = [...remote.keys()];
  const slideRanges = imageTagRanges(html);
  const { chrome, profile, wsUrl } = await startBrowser(browserBin, "optimize");
  const client = await cdpClient(wsUrl);
  const { send } = client;
  const evalJs = async (expression, sessionId) => {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId);
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };

  const rows = [];
  const results = new Map();
  let failed = 0, targetId = null;
  try {
    ({ targetId } = await send("Target.createTarget", { url: "about:blank" }));
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    await send("Runtime.enable", {}, sessionId);
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
    const navigation = await send("Page.navigate", { url: pathToFileURL(input).href }, sessionId);
    if (navigation.errorText) throw new Error(`Cannot open deck: ${navigation.errorText}`);
    await evalJs("document.readyState==='loading'?new Promise(r=>document.addEventListener('DOMContentLoaded',()=>r(1),{once:true})):1",sessionId);
    const slideCount = await evalJs("document.querySelectorAll('.slide').length", sessionId);
    if (!Number.isInteger(slideCount) || slideCount < 1) throw new Error("No slides found (.slide).");
    await evalJs("Promise.race([document.fonts.ready.then(()=>1),new Promise(r=>setTimeout(()=>r(0),8000))])", sessionId).catch(() => {});

    const largest = new Map();
    const imageInfos = [];
    if (urls.length) for (const [viewportWidth, viewportHeight, scale] of [[1280, 720, 1], [1920, 1080, 1.5], [820, 1180, 1], [390, 844, 1]]) {
      await send("Emulation.setDeviceMetricsOverride", { width: viewportWidth, height: viewportHeight, deviceScaleFactor: 1, mobile: false }, sessionId);
      for (let i = 0; i < slideCount; i++) {
        await evalJs(`location.hash='#${i + 1}';dispatchEvent(new HashChangeEvent('hashchange'));1`, sessionId);
        await evalJs("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))",sessionId);
        // inactive tab panels and closed popovers still show their images later: open them while measuring
        await evalJs("window.__presgenOpened=[...document.querySelectorAll('.slide.active [hidden]')];__presgenOpened.forEach(e=>e.hidden=false);1", sessionId);
        const result = await evalJs(`(${METRICS})(${JSON.stringify(urls)})`, sessionId);
        await evalJs("(window.__presgenOpened||[]).forEach(e=>e.hidden=true);1", sessionId);
        for (const item of result.measured) {
          const prev = largest.get(item.url);
          const width = item.width / scale;
          largest.set(item.url, { width: Math.max(width, prev?.width || 0), zoom: item.zoom || !!prev?.zoom });
        }
        if (viewportWidth === 1280) {
          for (const info of result.imgs) if (!imageInfos.some((old) => old.src === info.src && old.srcset === info.srcset)) imageInfos.push(info);
        }
      }
    }
    for (const [index, url] of urls.entries()) {
      const measured = largest.get(url);
      // Keep zoomable images legible at full screen, even when the only
      // in-slide placement is a thumbnail. REENCODE never upscales a source.
      const minimum = !measured || measured.zoom ? 1600 : 320;
      const targetWidth = Math.min(max, Math.max(minimum, Math.ceil(2 * (measured?.width || 0))));
      let response;
      try {
        response = await fetch(url, {
          redirect: "follow",
          signal: AbortSignal.timeout(20000),
          headers: { "User-Agent": "portable-presentation-optimizer" },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const original = Buffer.from(await response.arrayBuffer());
        if (!original.length) throw new Error("empty response");
        const headerMime = response.headers.get("content-type") || "";
        if (headerMime && !/^image\//i.test(headerMime) && !/^application\/octet-stream/i.test(headerMime)) throw new Error(`not an image (${headerMime})`);
        const mime = sniffMime(original, headerMime);
        const encoded = await evalJs(`(${REENCODE})(${JSON.stringify({ base64: original.toString("base64"), mime, targetWidth, quality })})`, sessionId);
        const webp = Buffer.from(encoded.base64, "base64");
        const keepOriginal = webp.length >= original.length && encoded.width === encoded.naturalWidth;
        const bytes = keepOriginal ? original : webp;
        const finalMime = keepOriginal ? mime : "image/webp";
        // the file extension must match the bytes actually kept (an original JPEG/PNG when WebP was not smaller)
        const ext = ({ "image/jpeg": "jpg", "image/svg+xml": "svg" })[finalMime] || finalMime.split("/")[1] || "bin";
        const name = `${String(index + 1).padStart(2, "0")}-${slugFor(url, index + 1)}.${ext}`;
        const value = external ? `${encodeURIComponent(outputStem + "-assets")}/${encodeURIComponent(name)}` : `data:${finalMime};base64,${bytes.toString("base64")}`;
        results.set(url, { value, name, bytes, originalSize: original.length, mime: finalMime, width: encoded.width, height: encoded.height, naturalWidth: encoded.naturalWidth, naturalHeight: encoded.naturalHeight, keepOriginal });
        rows.push({ url, originalSize: original.length, newSize: bytes.length, width: encoded.width, height: encoded.height, status: keepOriginal ? "original" : "webp" });
      } catch (error) {
        failed++;
        results.set(url, { failed: true, error: error.message });
        rows.push({ url, originalSize: 0, newSize: 0, width: 0, height: 0, status: `FAILED: ${error.message}` });
      }
    }

    if (external) {
      await mkdir(assetsDir, { recursive: true });
      for (const [index, url] of urls.entries()) {
        const result = results.get(url);
        if (result?.failed) continue;
        await writeFile(path.join(assetsDir, result.name), result.bytes);
      }
    }

    let nextHtml = await decorateImageTags(html, imageInfos, slideRanges, results);
    const pairs = [];
    for (const [url, rawVariants] of remote) {
      const result = results.get(url);
      if (!result || result.failed) continue;
      for (const raw of rawVariants) if (raw && nextHtml.includes(raw)) pairs.push([raw, result.value]);
    }
    pairs.sort((a, b) => b[0].length - a[0].length);
    for (const [raw, value] of pairs) nextHtml = nextHtml.split(raw).join(value);

    // Extract pre-embedded raster photos as well as remote assets. Keep SVG
    // icons, QR codes, fonts and the small grain texture in their native forms.
    if (external) {
      const embedded = new Map();
      nextHtml = nextHtml.replace(/data:image\/(webp|jpeg|png|avif);base64,([A-Za-z0-9+/]+=*)/gi, (uri,mime,payload)=>{
        if (!embedded.has(uri)) {
          const ext=mime.toLowerCase()==="jpeg"?"jpg":mime.toLowerCase();
          const name="embedded-"+String(embedded.size+1).padStart(2,"0")+"."+ext;
          embedded.set(uri,{name,bytes:Buffer.from(payload,"base64")});
        }
        return encodeURIComponent(outputStem+"-assets")+"/"+embedded.get(uri).name;
      });
      for (const {name,bytes} of embedded.values()) await writeFile(path.join(assetsDir,name),bytes);
    }
    if (backup) {
      const backupPath = path.join(path.dirname(input), `${path.basename(input, path.extname(input))}.orig${path.extname(input)}`);
      await writeFile(backupPath, html);
    }
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, nextHtml);

    const header = ["URL", "ORIG KB", "NEW KB", "SIZE", "SAVED"];
    const line = (cells) => cells.map((cell, i) => String(cell).padEnd(i === 0 ? 48 : 10)).join(" ");
    console.log(line(header));
    console.log("-".repeat(96));
    for (const row of rows) {
      const saved = row.originalSize ? `${Math.max(0, (1 - row.newSize / row.originalSize) * 100).toFixed(1)}%` : "—";
      console.log(line([shortUrl(row.url), row.originalSize ? kb(row.originalSize) : "—", row.newSize ? kb(row.newSize) : "—", row.width ? `${row.width}×${row.height}` : row.status, saved]));
    }
    console.log("-".repeat(96));
    console.log(`deck: ${kb(Buffer.byteLength(html))} KB -> ${kb(Buffer.byteLength(nextHtml))} KB${external ? `\nassets: ${assetsDir}` : ""}`);
    if (failed) console.error(`${failed} image(s) failed; their original URLs were kept.`);
  } finally {
    if (targetId) await send("Target.closeTarget", { targetId }).catch(() => {});
    client.close();
    await stopBrowser(chrome, profile);
  }
  if (failed) process.exitCode = 1;
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
