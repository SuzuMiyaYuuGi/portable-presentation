// Claymorph: a clay diorama on a classroom table. Chunky shaded objects stand on one tabletop line,
// speech tags hang off them, and the title sits on a clay slab that moves to a different corner each slide.
import { shellCss, slide } from "./_shell.mjs";
const id = "claymorph", S = `[data-style="${id}"]`;
const I = "#2b2230", P = "#fff4eb", PU = "#7c3aed";
const N = 8, T = 560; // tabletop line
const s = (n, section, body) => slide({ cls: "cl", brand: "PLAYDOUGH STUDIO · ตัวอย่าง", section, foot: "คาบคณิตปั้นได้ ป.2/1 · ห้องเรียนสมมติ", n, total: N }, body, n === 1);

// clay colours: each gets a soft radial gradient (light top-left, dark bottom-right)
const mix = (h, t, k) => { const a = parseInt(h.slice(1), 16), b = parseInt(t.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k)); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };
const C = { co: "#ff7a59", pu: "#8b5cf6", ye: "#ffd166", mi: "#4fc99a", bl: "#5ba8ff", pk: "#ff9ec4", cr: "#fff1e0" };
const grads = Object.entries(C).map(([k, v]) => `<radialGradient id="cl-${k}" cx=".34" cy=".28" r=".9"><stop offset="0" stop-color="${mix(v, "#ffffff", 0.45)}"/><stop offset=".5" stop-color="${v}"/><stop offset="1" stop-color="${mix(v, "#2b2230", 0.28)}"/></radialGradient>`).join("");
const f = (k) => `url(#cl-${k})`;
const shadow = (x, w, y = T) => `<ellipse cx="${x}" cy="${y + 4}" rx="${w}" ry="${Math.max(8, w * 0.12).toFixed(0)}" fill="#7a4a2e" opacity=".18"/>`;
const block = (x, y, w, h, k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(14, h / 3).toFixed(0)}" fill="${f(k)}"/><rect x="${x + 8}" y="${y + 5}" width="${w - 16}" height="${(h * 0.24).toFixed(0)}" rx="5" fill="#fff" opacity=".28"/>`;
const ball = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f(k)}"/><ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${(r * 0.28).toFixed(1)}" ry="${(r * 0.16).toFixed(1)}" fill="#fff" opacity=".45"/>`;
const eyes = (x, y, d = 22) => `<ellipse cx="${x - d}" cy="${y}" rx="11" ry="14" fill="#fff"/><ellipse cx="${x + d}" cy="${y}" rx="11" ry="14" fill="#fff"/><circle cx="${x - d + 3}" cy="${y + 3}" r="6" fill="${I}"/><circle cx="${x + d + 3}" cy="${y + 3}" r="6" fill="${I}"/><ellipse cx="${x - d - 14}" cy="${y + 24}" rx="10" ry="6" fill="#ff5f8a" opacity=".45"/><ellipse cx="${x + d + 14}" cy="${y + 24}" rx="10" ry="6" fill="#ff5f8a" opacity=".45"/><path d="M${x - 10} ${y + 26}q10 9 20 0" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`;
const table = `<rect y="${T}" width="1280" height="${676 - T}" fill="#f4cfae"/><rect y="${T}" width="1280" height="10" fill="#fbe2cb"/>`;

// slide 3: one block = 10 bottle caps
const groups = [["กลุ่มกระต่าย", 70, "pk"], ["กลุ่มเต่า", 50, "mi"], ["กลุ่มนก", 90, "bl"], ["กลุ่มปลา", 40, "ye"]];
const gx = [150, 390, 630, 870], BH = 42;
const stacks = groups.map(([, v, k], i) => shadow(gx[i] + 60, 76) + Array.from({ length: v / 10 }, (_, j) => block(gx[i] + (j % 2 ? 3 : -3), T - (j + 1) * (BH + 2), 120, BH, k)).join("")).join("");

// slide 4: maze as a spanning tree around the solution path, so the answer is unique (14 steps)
const MC = 7, MR = 5, CS = 80, MX = 620, MY = 108;
const sol = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [3, 2], [3, 1], [3, 0], [4, 0], [5, 0], [5, 1], [5, 2], [5, 3], [6, 3], [6, 4]];
const key = (c, r) => c + "," + r, open = new Set(), inTree = new Set(sol.map(([c, r]) => key(c, r)));
const edge = (a, b) => [a, b].sort().join("|");
sol.slice(1).forEach(([c, r], i) => open.add(edge(key(...sol[i]), key(c, r))));
for (let pass = 0; pass < 12; pass++) for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) {
  if (inTree.has(key(c, r))) continue;
  for (const [dc, dr] of [[0, -1], [-1, 0], [0, 1], [1, 0]]) { const n = key(c + dc, r + dr); if (inTree.has(n)) { open.add(edge(key(c, r), n)); inTree.add(key(c, r)); break; } }
}
const walls = [];
for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) {
  if (c < MC - 1 && !open.has(edge(key(c, r), key(c + 1, r)))) walls.push([MX + (c + 1) * CS, MY + r * CS, MX + (c + 1) * CS, MY + (r + 1) * CS]);
  if (r < MR - 1 && !open.has(edge(key(c, r), key(c, r + 1)))) walls.push([MX + c * CS, MY + (r + 1) * CS, MX + (c + 1) * CS, MY + (r + 1) * CS]);
}
walls.push([MX, MY, MX + MC * CS, MY], [MX + MC * CS, MY, MX + MC * CS, MY + MR * CS], [MX, MY + MR * CS, MX + MC * CS, MY + MR * CS], [MX, MY, MX, MY + MR * CS]);
const wd = walls.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("");
const solD = sol.map(([c, r], i) => `${i ? "L" : "M"}${MX + c * CS + 40} ${MY + r * CS + 40}`).join("");

// slide 5: class hour 09:00-09:50 as clock sectors (6 degrees per minute)
const plan = [[0, 10, "ye", "09:00 ทบทวนการนับทีละสิบ"], [10, 30, "co", "09:10 ปั้นบล็อกและต่อกราฟ"], [30, 45, "mi", "09:30 แบ่งแป้งโดว์เท่า ๆ กัน"], [45, 50, "bl", "09:45 เก็บโต๊ะ ล้างมือ"]];
const CX = 420, CY = 330, CR = 210;
const pt = (m, r) => [(CX + r * Math.sin((m / 60) * 2 * Math.PI)).toFixed(1), (CY - r * Math.cos((m / 60) * 2 * Math.PI)).toFixed(1)];
const sectors = plan.map(([a, b, k]) => `<path d="M${CX} ${CY}L${pt(a, CR - 30)}A${CR - 30} ${CR - 30} 0 ${b - a > 30 ? 1 : 0} 1 ${pt(b, CR - 30)}z" fill="${f(k)}"/>`).join("");
const ticks = Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(i * 5, CR - 14); return `<circle cx="${x}" cy="${y}" r="${i % 3 ? 7 : 11}" fill="${f("pu")}"/>`; }).join("");

// slide 6: match each group of clay balls to its number
const left = [3, 6, 4, 8], right = [4, 8, 3, 6], ly = [120, 240, 360, 480], LX = 120;
const ballGroup = (n, y, k) => Array.from({ length: n }, (_, i) => ball(LX + 30 + (i % 4) * 52, y - 22 + Math.floor(i / 4) * 48, 21, k)).join("");
const links = left.map((n, i) => { const j = right.indexOf(n), y1 = ly[i] + (n > 4 ? 2 : -22), y2 = ly[j]; return `<path d="M370 ${y1}C620 ${y1} 640 ${y2} 880 ${y2}" fill="none" stroke="${mix(["#ff7a59", "#8b5cf6", "#4fc99a", "#5ba8ff"][i], "#2b2230", 0.25)}" stroke-width="18" stroke-linecap="round"/><path d="M370 ${y1 - 4}C620 ${y1 - 4} 640 ${y2 - 4} 880 ${y2 - 4}" fill="none" stroke="${["#ff7a59", "#8b5cf6", "#4fc99a", "#5ba8ff"][i]}" stroke-width="12" stroke-linecap="round"/>`; }).join("");

// slide 7: 200 g of dough on a plate, cut into four equal wedges (ellipse = plate seen at an angle)
const PX = 560, PY = 400, RX = 210, RY = 92;
const ep = (t, dx = 0, dy = 0) => `${(PX + dx + RX * Math.cos(t)).toFixed(1)} ${(PY + dy + RY * Math.sin(t)).toFixed(1)}`;
const wedge = (i, dx, dy, k) => { const t0 = (i * Math.PI) / 2 + 0.3, t1 = t0 + Math.PI / 2; const top = `M${PX + dx} ${PY + dy}L${ep(t0, dx, dy)}A${RX} ${RY} 0 0 1 ${ep(t1, dx, dy)}z`; const side = `M${ep(t0, dx, dy)}A${RX} ${RY} 0 0 1 ${ep(t1, dx, dy)}L${ep(t1, dx, dy + 24)}A${RX} ${RY} 0 0 0 ${ep(t0, dx, dy + 24)}z`; return `<path d="${side}" fill="${mix(C[k], "#2b2230", 0.3)}"/><path d="M${PX + dx} ${PY + dy}L${PX + dx} ${PY + dy + 24}L${ep(t0, dx, dy + 24)}L${ep(t0, dx, dy)}z" fill="${mix(C[k], "#2b2230", 0.18)}"/><path d="${top}" fill="${f(k)}"/>`; };

export default {
  id, name: "Claymorphism", category: "education", register: "education", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Comfortaa:wght@500;700&family=Mali:wght@400;500;600;700&display=swap",
  icons: [["hand-heart", "fill"]],
  routing: {
    useWhen: "สอนเด็กประถม กิจกรรมลงมือทำ บทเรียนคณิตหรือวิทยาศาสตร์ที่ต้องให้จับต้องได้ และสื่อสำหรับผู้ปกครอง",
    fonts: "Comfortaa EN · Mali TH",
    grammar: "ฉากดินปั้นบนโต๊ะเรียน วัตถุก้อนหนามีเงานุ่ม ป้ายคำพูดแปะกับวัตถุ หัวเรื่องบนแผ่นดินปั้นที่ย้ายมุมทุกหน้า บล็อกซ้อนเป็นกราฟ",
    avoid: "ตารางยาว ข้อความทางการ และภาพถ่าย",
  },
  css: shellCss(id, { a1: "#ff7a59", a2: PU, a3: "#ffd166", bg0: P, bg1: "#fffdf9", ink: I, muted: "#65526e", line: "rgba(43,34,48,.14)", soft: "#ffe4d6" },
    { display: '"Mali","Comfortaa",sans-serif', stage: 676, sans: '"Mali","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{right:28px;top:20px;left:auto;height:auto;padding:6px 18px 6px 6px;background:#fffdf9;border-radius:999px;box-shadow:inset -4px -5px 0 rgba(43,34,48,.08),0 6px 0 rgba(124,58,237,.16)}
${S} .header .brand{gap:8px}
${S} .header .mark{width:32px;height:32px;border-radius:50%;background:#ff7a59;color:#fff}
${S} .brand-text{display:flex;gap:10px;align-items:baseline}
${S} .brand-text strong{font:700 14px/1.3 "Comfortaa","Mali",sans-serif}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{right:32px}
${S} .content p{font-size:18px;line-height:1.55}
${S} .art{left:0;top:0;width:1280px;height:676px}
${S} .slab{padding:22px 28px 24px;border-radius:30px;background:var(--sb,${PU});color:var(--si,#fff);box-shadow:inset -10px -12px 0 rgba(43,34,48,.16),inset 10px 10px 0 rgba(255,255,255,.22),0 14px 0 rgba(43,34,48,.12)}
${S} .slab h1,${S} .slab h2{color:inherit}
${S} .slab p{margin-top:8px}
${S} h1{font-size:64px;font-weight:700}
${S} h2{font-size:40px;font-weight:700}
${S} .qt{background:#fff;border-radius:22px;padding:12px 18px;box-shadow:inset -5px -6px 0 rgba(43,34,48,.07),0 8px 0 rgba(43,34,48,.08);text-align:center}
${S} .qt::after{content:"";position:absolute;left:var(--tx,50%);bottom:-14px;margin-left:-12px;border:12px solid transparent;border-top:16px solid #fff;border-bottom:0}
${S} .content .num.huge{font-size:120px;line-height:1.3;text-shadow:0 8px 0 rgba(124,58,237,.18)}
${S} .np::after{display:none}
${S} .qt.up::after{bottom:auto;top:-14px;border-top:0;border-bottom:16px solid #fff}
${S} .qt b{display:block;font:700 30px/1.3 "Comfortaa","Mali",sans-serif;color:${PU}}
${S} .content .num{font:700 44px/1.3 "Comfortaa","Mali",sans-serif;text-align:center}
@keyframes clSquish{0%{opacity:0;transform:scale(.7,.7)}60%{opacity:1;transform:scale(1.06,.94)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:clSquish;animation-duration:.7s}
${S} .lab{text-align:center}
${S} .lab b{display:block;font-size:20px}

@media(max-width:720px){
  html${S}${S}${S} .header{margin:0 22px 12px;padding:6px 14px 6px 6px}
  ${S} .content>.art{height:auto;aspect-ratio:1280/676;padding:0}
  ${S} .content>.art.crop{aspect-ratio:auto;height:300px}
  ${S} .content>:is(.slab,.qt){margin:10px 22px;padding:16px 18px}
  ${S} .qt::after{display:none}
  ${S} h1{font-size:42px}${S} h2{font-size:30px}
  ${S} .content .num{font-size:32px}${S} .content .num.huge{font-size:64px}${S} .content>.num[aria-hidden]{display:none}
  ${S} .content>.lab{display:flex;gap:12px;justify-content:center;padding:4px 22px}
}
`,
  slides: [
    s(1, "บทเรียนวันพุธ", `
<svg class="d art" viewBox="0 0 1280 676" aria-hidden="true"><defs>${grads}</defs>${table}
${shadow(900, 300)}
${block(640, 440, 170, 120, "co")}${block(820, 440, 170, 120, "pu")}${block(1000, 440, 170, 120, "mi")}
${block(730, 320, 170, 120, "ye")}${block(910, 320, 170, 120, "bl")}
${block(820, 200, 170, 120, "pk")}
${[["1", 725, 525], ["+", 905, 525], ["2", 1085, 525], ["=", 815, 405], ["3", 995, 405], ["?", 905, 285]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Comfortaa" font-weight="700" font-size="76" fill="#fff" opacity=".92">${t}</text>`).join("")}
${ball(1210, 516, 44, "ye")}<path d="M560 560 610 452 660 560z" fill="${f("bl")}"/>${ball(470, 536, 24, "co")}${ball(520, 540, 20, "mi")}
<path d="M1100 200q40-60 90-20q-20 50-90 20z" fill="${f("mi")}"/></svg>
<div class="slab" style="left:64px;top:96px;width:520px" data-animate><h1 data-words>คาบคณิต<br>ปั้นได้</h1><p>ป.2/1 โรงเรียนบ้านหนองดินสอ<br>ครูน้ำฝน · วันพุธที่ 10 มิถุนายน 2569</p></div>`),

    s(2, "สามคำถาม", `
<svg class="d art" viewBox="0 0 1280 676" aria-hidden="true">${table}
${shadow(260, 110)}<path d="M150 ${T}a110 110 0 1 1 220 0z" fill="${f("co")}"/>${ball(140, 520, 26, "co")}${ball(380, 520, 26, "co")}${eyes(260, 470)}
${shadow(640, 90)}<rect x="560" y="330" width="160" height="230" rx="70" fill="${f("pu")}"/>${eyes(640, 410)}${ball(546, 470, 22, "pu")}${ball(734, 470, 22, "pu")}
${shadow(1010, 120)}<path d="M900 ${T}C880 470 950 420 970 380C980 340 1040 340 1050 380C1070 420 1140 470 1120 ${T}z" fill="${f("ye")}"/>${eyes(1010, 460)}<path d="M1010 346q6-36 30-40" fill="none" stroke="#4fc99a" stroke-width="10" stroke-linecap="round"/></svg>
<div class="slab" style="left:48px;top:40px;width:430px;--sb:#ffd166;--si:${I}" data-animate><h2 data-words>วันนี้มีสามคำถาม</h2><p>ตอบให้ครบก่อนออดเที่ยง</p></div>
<div class="qt" style="left:100px;top:228px;width:320px" data-animate><p>เต่าต้องเดินกี่ก้าวจึงถึงผักกาด</p></div>
<div class="qt" style="left:500px;top:158px;width:280px" data-animate><p>กลุ่มไหนนับฝาขวดได้มากที่สุด</p></div>
<div class="qt" style="left:860px;top:180px;width:310px" data-animate><p>แป้งโดว์ 200 กรัม แบ่งให้สี่คน ได้คนละเท่าไร</p></div>`),

    s(3, "ต่อบล็อก", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="กราฟบล็อก หนึ่งบล็อกเท่ากับ 10 ฝา กลุ่มกระต่าย 70 กลุ่มเต่า 50 กลุ่มนก 90 กลุ่มปลา 40">${table}${stacks}</svg>
<div class="slab" style="left:1010px;top:96px;width:240px;--sb:#4fc99a;--si:${I}" data-animate><h2 style="font-size:34px">ต่อบล็อก<br>นับฝาขวด</h2><p>1 บล็อก = 10 ฝา</p></div>
${groups.map(([g, v], i) => `<div class="qt" style="left:${gx[i] - 6}px;top:${T - (v / 10) * (BH + 2) - 86}px;width:132px" data-animate><b>${v}</b></div><div class="lab" style="left:${gx[i] - 30}px;top:${T + 14}px;width:180px"><b>${g}</b></div>`).join("")}
<p style="left:1010px;top:380px;width:240px" data-animate>กลุ่มนกได้มากที่สุด สูงกว่ากลุ่มปลา 5 บล็อก หรือ 50 ฝา</p>`),

    s(4, "เขาวงกต", `
<svg class="d art crop" viewBox="0 0 1280 676" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="เขาวงกตดินปั้น 7 คูณ 5 ช่อง ทางที่ถูกจากเต่าถึงผักกาดยาว 14 ก้าว">${table}
<rect x="${MX - 30}" y="${MY - 30}" width="${MC * CS + 60}" height="${MR * CS + 60}" rx="36" fill="${f("cr")}"/>
<path d="${solD}" fill="none" stroke="#ff7a59" stroke-width="8" stroke-dasharray="2 18" stroke-linecap="round"/>
<path d="${wd}" transform="translate(0 7)" stroke="#5b3aa8" stroke-width="22" stroke-linecap="round" fill="none"/><path d="${wd}" stroke="#8b5cf6" stroke-width="22" stroke-linecap="round" fill="none"/><path d="${wd}" transform="translate(-3 -4)" stroke="#b9a0fb" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
<g transform="translate(${MX + 40} ${MY + 44})"><ellipse rx="26" ry="20" fill="${f("mi")}"/><circle cx="24" cy="-6" r="11" fill="${f("mi")}"/><path d="M-18-6q18-16 36 0M-14 8h28" stroke="#2f8f6a" stroke-width="3" fill="none"/></g>
<g transform="translate(${MX + 6 * CS + 40} ${MY + 4 * CS + 40})">${ball(-10, 6, 18, "mi")}${ball(12, 4, 16, "mi")}${ball(0, -12, 16, "mi")}</g></svg>
<div class="slab" style="left:48px;top:330px;width:500px;--sb:#ff7a59;--si:${I}" data-animate><h2 data-words>พาเต่าไปหาผักกาด</h2><p>เดินได้แค่ขึ้น ลง ซ้าย ขวา ทางที่ถูกมีทางเดียว ยาว 14 ก้าวพอดี</p></div>
<p class="num huge" style="left:60px;top:110px;width:480px;text-align:left;color:${PU}" data-animate>14 ก้าว</p>`),

    s(5, "นาฬิกาคาบเรียน", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="นาฬิกาดินปั้น คาบเรียน 50 นาที ทบทวน 10 นาที ปั้นและต่อกราฟ 20 นาที แบ่งแป้ง 15 นาที เก็บโต๊ะ 5 นาที">${table}
${shadow(CX, 220)}<rect x="${CX - 40}" y="${CY + CR - 20}" width="80" height="${T - CY - CR + 20}" rx="20" fill="${f("pu")}"/>
${ball(CX, CY, CR, "cr")}${sectors}${ticks}
<path d="M${CX} ${CY}L${CX} ${CY - 150}" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M${CX} ${CY}L${CX - 104} ${CY}" stroke="${I}" stroke-width="18" stroke-linecap="round"/>${ball(CX, CY, 20, "co")}</svg>
${plan.map(([a, b, , t], i) => `<div class="qt np" style="left:760px;top:${70 + i * 116}px;width:${300 + (b - a) * 8}px;text-align:left" data-animate><p><b style="display:inline;font-size:24px">${b - a} นาที</b> · ${t}</p></div>`).join("")}
<div class="slab" style="left:760px;top:540px;width:460px;padding:14px 24px;--sb:#5ba8ff;--si:${I}" data-animate><h2 style="font-size:30px">หนึ่งคาบ 50 นาที</h2></div>`),

    s(6, "จับคู่", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="จับคู่ลูกดิน 3 กับเลข 3 ลูกดิน 6 กับเลข 6 ลูกดิน 4 กับเลข 4 ลูกดิน 8 กับเลข 8">${table}
${left.map((n, i) => ballGroup(n, ly[i], ["co", "pu", "mi", "bl"][i])).join("")}${links}
${right.map((n, i) => block(900, ly[i] - 44, 110, 88, "ye")).join("")}</svg>
${right.map((n, i) => `<p class="num" style="left:900px;top:${ly[i] - 30}px;width:110px" aria-hidden="true">${n}</p>`).join("")}
<div class="slab" style="left:1050px;top:96px;width:200px;padding:20px;--sb:#ffd166;--si:${I}" data-animate><h2 style="font-size:32px">จับคู่<br>ให้ครบ</h2><p>นับลูกดิน แล้วลากเส้นไปหาตัวเลข</p></div>
<p style="left:1050px;top:420px;width:210px" data-animate>เส้นไขว้กันได้ ขอแค่จำนวนตรงกัน</p>`),

    s(7, "แบ่งแป้ง", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="แป้งโดว์ 200 กรัมบนจาน ตัดเป็นสี่ส่วนเท่ากัน ส่วนละ 50 กรัม">${table}
<ellipse cx="${PX + 20}" cy="${PY + 40}" rx="290" ry="128" fill="#7a4a2e" opacity=".14"/><ellipse cx="${PX}" cy="${PY + 30}" rx="280" ry="122" fill="#e7dcd2"/><ellipse cx="${PX}" cy="${PY + 18}" rx="280" ry="122" fill="#fffdf9"/><ellipse cx="${PX}" cy="${PY + 22}" rx="226" ry="98" fill="#f1e8df"/>
${wedge(3, 0, -10, "pk")}${wedge(2, -16, -14, "pk")}${wedge(0, 44, 30, "pk")}${wedge(1, -10, 8, "pk")}
${shadow(1100, 80)}${block(1030, 500, 140, 60, "bl")}<rect x="1088" y="470" width="24" height="34" fill="${f("bl")}"/><ellipse cx="1100" cy="468" rx="84" ry="16" fill="${f("cr")}"/><path d="M1070 462q30-40 60 0z" fill="${f("pk")}"/></svg>
<div class="slab" style="left:48px;top:40px;width:470px;--sb:#ff9ec4;--si:${I}" data-animate><h2 data-words>แบ่งสี่ส่วนเท่ากัน</h2><p>200 กรัม แบ่งให้สี่คน ได้คนละ 50 กรัม</p></div>
${[["มะลิ", 650, 196], ["ต้นกล้า", 300, 520], ["ข้าวหอม", 780, 520], ["ภูผา", 330, 196]].map(([n, x, y], i) => `<div class="qt${i % 3 ? " up" : ""}" style="left:${x}px;top:${y}px;width:150px" data-animate><p><b style="font-size:22px">${n}</b>¼ · 50 กรัม</p></div>`).join("")}
<p style="left:1000px;top:330px;width:240px" data-animate>ชั่งบนตาชั่งแล้ว ทุกชิ้นหนักเท่ากัน</p>`),

    s(8, "ปิดคาบ", `
<svg class="d art" viewBox="0 0 1280 676" aria-hidden="true">${table}
<path d="M300 120 360 330 420 330 380 120zM540 120 480 330 420 330 460 120z" fill="${f("co")}"/>
${shadow(420, 140)}${ball(420, 420, 140, "ye")}<polygon points="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 36 : 82, a = (i / 10) * 2 * Math.PI - Math.PI / 2; return `${(420 + r * Math.cos(a)).toFixed(1)},${(420 + r * Math.sin(a)).toFixed(1)}`; }).join(" ")}" fill="${f("co")}"/></svg>
<div class="slab" style="left:690px;top:150px;width:520px;--sb:#fffdf9;--si:${I}" data-animate><h2 style="font-size:52px;color:${PU}" data-words>เก่งมาก <span class="nobr">ป.2/1</span></h2><p>ตอบครบสามคำถามภายใน 50 นาที ได้ดาวดินปั้นไปติดบอร์ดหน้าห้อง</p><p style="margin-top:18px;font-weight:600">คาบหน้า: ปั้นรูปทรงเรขาคณิต<br>วันพุธที่ 17 มิถุนายน 2569</p></div>`),
  ].join("\n"),
};
