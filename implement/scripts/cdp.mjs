// Small DevTools client over browser.mjs, shared by qa-engine.mjs and ../../design/scripts/capture-theme.mjs.
import { writeFile } from "node:fs/promises";
import { defaultBrowser, startBrowser, stopBrowser } from "./browser.mjs";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function openBrowser(purpose) {
  const { chrome, profile, wsUrl } = await startBrowser(defaultBrowser(), purpose);
  const ws = new WebSocket(wsUrl), waiting = new Map(), errors = [];
  let id = 0;
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
    else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  };
  const raw = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

  async function tab(url, width, height, { scale = 1, ready = "document.readyState==='complete'" } = {}) {
    const { targetId } = await raw("Target.createTarget", { url: "about:blank" });
    const page = await attach(targetId);
    await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: width < 721, screenWidth: width, screenHeight: height });
    await page.send("Page.navigate", { url });
    if (!await page.until(ready, 60000)) throw new Error(`page not ready after 60 s: ${url}`);
    return page;
  }
  async function attach(targetId) {
    const { sessionId } = await raw("Target.attachToTarget", { targetId, flatten: true });
    const send = (m, p) => raw(m, p, sessionId);
    await send("Runtime.enable"); await send("Page.enable");
    const ev = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "evaluate failed"); return r.result.value; };
    const until = async (x, ms = 15000) => { for (const end = Date.now() + ms; Date.now() < end; await sleep(60)) if (await ev(x).catch(() => false)) return true; return false; };
    const key = async (k) => { const p = { key: k, code: k.length === 1 ? `Key${k.toUpperCase()}` : k, windowsVirtualKeyCode: { ArrowRight: 39, ArrowLeft: 37, Escape: 27, End: 35, Home: 36 }[k] ?? k.toUpperCase().charCodeAt(0) }; await send("Input.dispatchKeyEvent", { type: "keyDown", ...p, ...(k.length === 1 ? { text: k } : {}) }); await send("Input.dispatchKeyEvent", { type: "keyUp", ...p }); };
    const click = async (x, y) => { for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); };
    const shot = async (file, options = {}) => { const { data } = await send("Page.captureScreenshot", { format: file.endsWith(".webp") ? "webp" : "png", ...options }); await writeFile(file, Buffer.from(data, "base64")); };
    return { targetId, send, ev, until, key, click, shot, close: () => raw("Target.closeTarget", { targetId }) };
  }
  return { raw, tab, attach, errors, close: async () => { ws.close(); await stopBrowser(chrome, profile); } };
}
