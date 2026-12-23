#!/usr/bin/env node
// Photographs a public page for a theme's references. usage: node shot-reference.mjs <url> <out.webp> [scrollY] [width=1440] [height=900]
// Look at the picture before you keep it: cookie walls, bot checks and error pages are not references.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { openBrowser, sleep } from "../../implement/scripts/cdp.mjs";

const [url, out, y = 0, width = 1440, height = 900] = process.argv.slice(2);
if (!/^https:\/\//.test(url ?? "") || !out?.endsWith(".webp")) { console.error("usage: shot-reference.mjs <https url> <out.webp> [scrollY] [width] [height]"); process.exit(2); }
await mkdir(path.dirname(path.resolve(out)), { recursive: true });
const b = await openBrowser("ref");
try {
  const p = await b.tab("about:blank", +width, +height), { userAgent } = await b.raw("Browser.getVersion");
  await p.send("Emulation.setUserAgentOverride", { userAgent: userAgent.replace("Headless", ""), acceptLanguage: "en-US,en" });
  await p.send("Page.navigate", { url }); await sleep(800); await p.until("document.readyState==='complete'", 20000); await sleep(2500);
  await p.ev(`(()=>{for(const b of document.querySelectorAll('button,a[role=button]'))if(/^(reject|decline|refuse|deny|only necessary|necessary only)/i.test(b.textContent.trim())){b.click();break}window.scrollTo(0,${Number(y)})})()`); await sleep(1200);
  await p.shot(out, { format: "webp", quality: 78 });
  console.log(JSON.stringify({ title: await p.ev("document.title"), url: await p.ev("location.href"), text: await p.ev("document.body.innerText.replace(/\\s+/g,' ').slice(0,160)") }));
} finally { await b.close(); }
