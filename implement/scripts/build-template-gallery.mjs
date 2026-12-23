#!/usr/bin/env node
import { gzipSync } from "node:zlib";
import { readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { VIEWS, engineBlock } from "./compose-deck.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "..");
const sourceDir = path.join(skill, "assets", "templates");
const output = path.resolve(process.argv[2] || path.join(skill, "..", "Portable-Presentation-All-Templates.html"));
// Creation dates are written once and never changed by a rebuild. `approx` marks dates recovered from file times.
const datesFile = path.join(skill, "template-dates.json");
const dates = JSON.parse(await readFile(datesFile, "utf8"));
const today = new Date().toLocaleDateString("sv-SE");
const thaiDate = (iso) => new Date(iso).toLocaleDateString("th-TH-u-ca-buddhist", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace("พ.ศ. ", "");
const family = {
  government: "ราชการและหน่วยงานรัฐ", travel: "ท่องเที่ยวและสถานที่", food: "อาหาร", agriculture: "เกษตรและธรรมชาติ",
  corporate: "องค์กรและธุรกิจ", finance: "การเงินและรายงานประจำปี", product: "สินค้าและการขาย", lifestyle: "ไลฟ์สไตล์",
  project: "โครงการ", tech: "เทคโนโลยี", science: "วิทยาศาสตร์และวิจัย", story: "เล่าเรื่อง", culture: "วัฒนธรรมและมรดก",
  creative: "งานสร้างสรรค์", education: "การศึกษา", health: "สุขภาพ", nonprofit: "สังคมและชุมชน", event: "อีเวนต์", sport: "กีฬา",
};
const esc = (value) => String(value).replace(/[&<>\"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const files = (await readdir(sourceDir)).filter((file) => file.endsWith(".html")).sort();
const decks = [], added = [];
for (const file of files) {
  const source = await readFile(path.join(sourceDir, file), "utf8");
  const id = file.slice(0, -5);
  const title = (source.match(/<title[^>]*>([^<]+)</i) || [, id])[1].replace(/\s+—\s+HTML Presentation Template$/, "").trim();
  const category = (source.match(/<meta name="presgen:category" content="([^"]+)"/i) || [, "other"])[1];
  if (!dates[id]) added.push(id);
  const { created, approx } = dates[id] ||= { created: today };
  decks.push({ id, title, category, source, created, made: `${thaiDate(created)}${approx ? " (ประมาณ)" : ""}` });
}
const groups = {};
for (const deck of decks) (groups[deck.category] ||= []).push(deck);
const groupOrder = Object.keys(groups).sort((a, b) => (family[a] || a).localeCompare(family[b] || b, "th"));
const list = groupOrder.flatMap((category) => groups[category]);
const newest = [...decks].sort((a, b) => b.created.localeCompare(a.created) || a.title.localeCompare(b.title, "th"));
const byDate = {};
for (const deck of newest) (byDate[deck.made] ||= []).push(deck);
const section = (heading, items, note) => `<section class="group"><h2>${esc(heading)}</h2><ul>${items.map((deck) => `<li><button type="button" data-id="${deck.id}"><b>${esc(deck.title)}</b><span>${note(deck)}</span></button></li>`).join("")}</ul></section>`;
const nav = `<nav data-order="category" aria-label="เรียงตามหมวด">${groupOrder.map((category) => section(family[category] || category, groups[category], (deck) => deck.made)).join("")}</nav><nav data-order="newest" aria-label="เรียงใหม่สุดก่อน" hidden>${Object.entries(byDate).map(([made, items]) => section(`สร้าง ${made}`, items, (deck) => deck.id)).join("")}</nav>`;

// The decks share one engine, so each line is stored once and a deck is a list of [first, last] line ranges.
// Photos keep their original bytes and follow the script in menu order, so the first deck opens before the rest arrives.
const lines = [], lineAt = new Map(), images = [], imageAt = new Map(), ranges = {};
for (const deck of list) {
  const text = deck.source.replace(/(?<=;base64,)[A-Za-z0-9+/=]{2000,}/g, (data) => {
    if (!imageAt.has(data)) imageAt.set(data, images.push(data) - 1);
    return `@@IMG${imageAt.get(data)}@@`;
  });
  const runs = ranges[deck.id] = [];
  for (const line of text.split("\n")) {
    if (!lineAt.has(line)) lineAt.set(line, lines.push(line) - 1);
    const at = lineAt.get(line), last = runs.at(-1);
    if (last && last[1] + 1 === at) last[1] = at; else runs.push([at, at]);
  }
}
// Also runs in the page: odd parts are photo numbers.
const deckParts = (pack, id) => pack.ranges[id].map(([a, b]) => pack.lines.slice(a, b + 1).join("\n")).join("\n").split(/@@IMG(\d+)@@/);
for (const deck of list) {
  if (deckParts({ lines, ranges }, deck.id).map((part, i) => i % 2 ? images[part] : part).join("") !== deck.source) throw new Error(`${deck.id}: packed deck differs from its template`);
}
// "deck" is the plain template; the other views are added to the open deck in the page
const engines = Object.fromEntries(await Promise.all(Object.keys(VIEWS).filter((name) => name !== "deck").map(async (name) => [name, await engineBlock(name)])));
const pack = `<script type="application/gzip-base64" id="pack">${gzipSync(JSON.stringify({ lines, ranges, engines }), { level: 9 }).toString("base64")}</script>`;
const photos = images.map((data, i) => `<script type="text/plain" id="img-${i}">${data}</script>`).join("\n");

const page = `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Portable Presentation · ตัวอย่างครบทุก Template</title>
<style>
:root{--bg:#08090c;--panel:#11141a;--line:#39414f;--accent:#ffd166;--ink:#f5f7fa;--muted:#aab3c2}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--ink);font-family:system-ui,"Noto Sans Thai",sans-serif}
.app{display:grid;grid-template-columns:320px minmax(0,1fr);grid-template-rows:100vh}aside{padding:18px 14px 28px;border-right:1px solid var(--line);background:#0d1015;overflow:auto}aside header{padding:4px 7px 16px;border-bottom:1px solid var(--line)}aside header b{font:700 12px/1.2 ui-monospace,monospace;letter-spacing:.14em;color:var(--accent)}aside h1{font-size:20px;line-height:1.35;margin:8px 0 5px}aside p{margin:0;color:var(--muted);font-size:14px;line-height:1.5}.group h2{font:700 12px/1.4 ui-monospace,monospace;color:var(--accent);margin:18px 7px 7px}.group ul{list-style:none;padding:0;margin:0}.group button{width:100%;display:flex;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid transparent;border-radius:5px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.group button{scroll-margin-top:48px}.group button span{flex:none;max-width:50%;overflow-wrap:anywhere;text-align:right;color:var(--muted);font:12px ui-monospace,monospace}.group button:hover{background:#191e27;border-color:var(--line)}.group button[aria-current=true]{background:var(--accent);color:#111}.group button[aria-current=true] span{color:#111}button:focus-visible,select:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
main{display:flex;flex-direction:column;min-width:0;min-height:100vh;padding:16px 20px 18px;gap:12px}.bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bar h2{margin:0;flex:1;min-width:220px;font-size:20px}.bar h2 small{display:block;color:var(--muted);font:12px ui-monospace,monospace;margin-top:3px}.bar button,.bar select{border:1px solid var(--line);border-radius:5px;background:var(--panel);color:var(--ink);font:inherit;padding:8px 12px;cursor:pointer}.bar button[aria-pressed=true]{background:var(--accent);color:#111}.bar select{display:none;width:100%}.bar #engine{display:block;width:auto;max-width:100%}.stage{flex:1;min-height:0;display:grid;place-items:center}.frame{position:relative;width:min(100%,calc((100vh - 150px)*16/9));aspect-ratio:16/9;background:#000;border:1px solid var(--line)}iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.status{position:absolute;inset:0;z-index:2;display:grid;place-items:center;background:rgba(0,0,0,.82);color:var(--muted)}.status[hidden]{display:none}.hint{margin:0;color:var(--muted);font-size:13px}@media(max-width:1080px){.app{display:block}.app aside{display:none}main{padding:14px 12px;min-height:100vh}.bar select{display:block}.frame{width:100%;height:78vh;aspect-ratio:auto}}
</style></head>
<body><div class="app"><aside aria-label="รายชื่อ Template"><header><b>PORTABLE PRESENTATION</b><h1>ตัวอย่างครบทุก Template</h1><p>รวม ${decks.length} template ในไฟล์เดียว ทุกแบบสลับ Engine ได้จากเมนูด้านบน</p><p>อัปเดตหน้านี้ ${thaiDate(today)}</p></header>${nav}</aside><main><div class="bar"><h2 id="current" aria-live="polite">กำลังเตรียมตัวอย่าง…</h2><label hidden for="pick">เลือก Template</label><select id="pick" aria-label="เลือก Template">${list.map((deck) => `<option value="${deck.id}">${esc(deck.title)} · ${deck.made}</option>`).join("")}</select><select id="engine" aria-label="เลือก Engine">${Object.entries(VIEWS).map(([name, what]) => `<option value="${name}">Engine: ${name} · ${esc(what)}</option>`).join("")}</select><button type="button" id="sort" aria-pressed="false">ใหม่สุดก่อน</button><button type="button" id="prev">‹ ก่อนหน้า</button><button type="button" id="next">ถัดไป ›</button><button type="button" id="full">เต็มจอ</button></div><div class="stage"><div class="frame"><div id="status" class="status" role="status" aria-live="polite" aria-atomic="true">กำลังโหลด…</div><iframe id="view" title="ตัวอย่าง Template" allow="fullscreen" allowfullscreen></iframe></div></div><p class="hint">ใช้ปุ่มลูกศรในเด็คเพื่อเปลี่ยนสไลด์ · ฟอนต์ภายนอกเป็นทรัพยากรเสริมเมื่อออนไลน์</p></main></div>${pack}
<script>
const orders=${JSON.stringify({ category: list.map((deck) => deck.id), newest: newest.map((deck) => deck.id) })};let ids=orders.category;const made=${JSON.stringify(Object.fromEntries(list.map((deck) => [deck.id, deck.made])))};const names=${JSON.stringify(Object.fromEntries(list.map((deck)=>[deck.id,deck.title])))};const view=document.getElementById("view"),status=document.getElementById("status"),current=document.getElementById("current"),pick=document.getElementById("pick"),sort=document.getElementById("sort"),engine=document.getElementById("engine");const deckParts=${deckParts};let at=0,requestSeq=0,url="",packed;
const sleep=ms=>new Promise(done=>setTimeout(done,ms));
async function inflate(){const bytes=Uint8Array.from(atob(document.getElementById("pack").textContent),c=>c.charCodeAt(0));return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json()}
/* the file may still be arriving: a photo is complete once something follows it */
async function photo(n){for(;;){const node=document.getElementById("img-"+n);if(node&&(node.nextSibling||document.readyState!=="loading"))return node.textContent;if(document.readyState!=="loading")throw new Error("missing photo");await sleep(50)}}
async function unpack(id){const data=await (packed||=inflate()),parts=deckParts(data,id),block=data.engines[engine.value];if(block){const last=parts.pop(),end=last.lastIndexOf("</body>");parts.push(last.slice(0,end)+block+last.slice(end))}return new Blob(await Promise.all(parts.map((part,i)=>i%2?photo(part):part)),{type:"text/html;charset=utf-8"})}
function label(){const id=ids[at];current.innerHTML=names[id]+"<small>"+(at+1)+" / "+ids.length+" · "+id+" · สร้าง "+made[id]+"</small>"}
function reveal(){document.querySelector("nav:not([hidden]) [aria-current=true]").scrollIntoView({block:"nearest"})}
/* only the order changes: the open deck stays loaded */
function sortBy(order){const id=ids[at];ids=orders[order];at=ids.indexOf(id);document.querySelectorAll("nav").forEach(nav=>{nav.hidden=nav.dataset.order!==order});ids.forEach(id=>pick.append(pick.querySelector('[value="'+id+'"]')));sort.setAttribute("aria-pressed",order==="newest");label();reveal()}
async function show(index){const seq=++requestSeq;at=(index+ids.length)%ids.length;const id=ids[at];label();pick.value=id;document.querySelectorAll(".group button").forEach(button=>button.setAttribute("aria-current",button.dataset.id===id?"true":"false"));reveal();status.hidden=false;status.textContent="กำลังโหลด…";try{const html=await unpack(id);if(seq!==requestSeq)return;URL.revokeObjectURL(url);view.src=url=URL.createObjectURL(html);history.replaceState(null,"","#"+id)}catch(error){if(seq===requestSeq)status.textContent="เปิด Template นี้ไม่ได้ในเบราว์เซอร์นี้"}}
view.addEventListener("load",()=>{status.hidden=true});document.querySelectorAll(".group button").forEach(button=>button.addEventListener("click",()=>show(ids.indexOf(button.dataset.id))));pick.addEventListener("change",()=>show(ids.indexOf(pick.value)));engine.addEventListener("change",()=>show(at));sort.addEventListener("click",()=>sortBy(ids===orders.newest?"category":"newest"));document.getElementById("prev").addEventListener("click",()=>show(at-1));document.getElementById("next").addEventListener("click",()=>show(at+1));document.getElementById("full").addEventListener("click",()=>{const frame=view.closest(".frame");(frame.requestFullscreen||frame.webkitRequestFullscreen)?.call(frame)});addEventListener("hashchange",()=>{const index=ids.indexOf(location.hash.slice(1));if(index>=0&&index!==at)show(index)});show(Math.max(0,ids.indexOf(location.hash.slice(1))));
</script>
${photos}
</body></html>`;
// Publish through temporary files so a failed write never truncates the current gallery.
const outputTmp = `${output}.tmp`;
const datesTmp = `${datesFile}.tmp`;
const originalDates = added.length ? await readFile(datesFile, "utf8") : "";
let datesPublished = false;
try {
  await writeFile(outputTmp, page);
  if (added.length) {
    await writeFile(datesTmp, `{\n${Object.keys(dates).sort().map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(dates[id])}`).join(",\n")}\n}`);
    await rename(datesTmp, datesFile);
    datesPublished = true;
  }
  await rename(outputTmp, output);
} catch (error) {
  await rm(outputTmp, { force: true });
  await rm(datesTmp, { force: true, recursive: true });
  if (datesPublished) {
    const rollbackTmp = `${datesFile}.rollback`;
    await writeFile(rollbackTmp, originalDates);
    await rename(rollbackTmp, datesFile);
  }
  throw error;
}
if (added.length) console.log(`new templates dated ${today}: ${added.join(", ")}`);
console.log(`wrote ${output} ${(Buffer.byteLength(page) / 1024 / 1024).toFixed(1)} MB ${decks.length} templates`);
