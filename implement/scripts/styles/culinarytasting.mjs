// Culinary Tasting: a burgundy linen table seen from above. Every slide sets one white plate (about 520px) on it,
// moving left, centre or right or cropped by the table edge; the words sit around the rim, and the plate itself carries the data.
import { shellCss, slide } from "./_shell.mjs";
const id = "culinarytasting", S = `[data-style="${id}"]`;
const AMB = "#b45309", BUR = "#3f1d1d", GOLD = "#eab308", CREAM = "#f6e9d8", PL = "#fbf8f2", DARK = "#3f2b24", GOLDT = "#f2c94c";
const N = 8, H = 680;
const s = (n, cls, section, body) => slide({ cls: "cl " + cls, brand: "EMBER TABLE · ตัวอย่าง", section, foot: "เมนูฤดูหนาว ธันวาคม 2569 – กุมภาพันธ์ 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
const rad = (d) => (d - 90) * Math.PI / 180;
const at = (cx, cy, r, d) => [f(cx + r * Math.cos(rad(d))), f(cy + r * Math.sin(rad(d)))];
// plate seen from above: shadow, rim, well
const plate = (cx, cy, r, g) => `<circle cx="${cx + 10}" cy="${cy + 16}" r="${r}" fill="#000" opacity=".28"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${PL}"/><circle cx="${cx}" cy="${cy}" r="${f(r * .74)}" fill="url(#${g})"/><circle cx="${cx}" cy="${cy}" r="${f(r * .74)}" fill="none" stroke="#e6ddd0" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${f(r * .95)}" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity=".7"/>`;
const well = (g) => `<radialGradient id="${g}"><stop offset=".6" stop-color="#fdfbf7"/><stop offset="1" stop-color="#ece4d8"/></radialGradient>`;
const leaf = (x, y, a, k = 1, c = "#4d7c3a") => `<path d="M0 0q9 -9 18 0q-9 9 -18 0z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${k})" fill="${c}"/>`;
// cover dish
const dish = (cx, cy) => `<path d="M${cx - 120} ${cy + 40}A130 130 0 0 1 ${cx + 60} ${cy - 120}" fill="none" stroke="${AMB}" stroke-width="22" stroke-linecap="round" opacity=".85"/><path d="M${cx - 100} ${cy + 70}A120 120 0 0 1 ${cx + 90} ${cy - 90}" fill="none" stroke="#7c2d12" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 16"/><circle cx="${cx}" cy="${cy}" r="72" fill="#c9773a"/><circle cx="${cx}" cy="${cy}" r="62" fill="#e1a15f"/>${[-30, -10, 10, 30].map((d) => `<path d="M${cx - 50} ${cy + d - 18}l100 36" stroke="#7c3b12" stroke-width="5" stroke-linecap="round" opacity=".7"/>`).join("")}${Array.from({ length: 9 }, (_, i) => { const [x, y] = at(cx, cy, 96, 120 + i * 22); return leaf(x, y, 120 + i * 22, 1.1); }).join("")}${Array.from({ length: 6 }, (_, i) => { const [x, y] = at(cx + 20, cy - 10, 110, 300 + i * 14); return `<circle cx="${x}" cy="${y}" r="6" fill="#e0607e"/><circle cx="${x}" cy="${y}" r="2.5" fill="${GOLD}"/>`; }).join("")}${Array.from({ length: 7 }, (_, i) => { const [x, y] = at(cx, cy, 140 + (i % 2) * 14, 200 + i * 12); return `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="${GOLD}" opacity=".8"/>`; }).join("")}`;
const menu = [["I", "ข้าวเกรียบกุ้งแม่น้ำ"], ["II", "ยำปูม้าใบชะพลู"], ["III", "ซุปฟักทองเผาถ่าน"], ["IV", "ปลากะพงย่างใบตอง"], ["V", "เป็ดพะโล้ห้าวัน"], ["VI", "ข้าวหอมกับแกงคั่ว"], ["VII", "ไอศกรีมกาแฟดอย"]];
// dish anatomy, top to bottom
const layers = [["ใบชะพลูทอดกับดอกอัญชัน", "ทอดที่ 160°C ให้กรอบโดยสีไม่ดำ", 200, 90, "#4d7c3a"], ["ปลากะพงย่างใบตอง", "หมักขมิ้นสดหนึ่งคืน ย่างถ่านไม้ลำไย 6 นาที", 300, 120, "#e1a15f"], ["ข้าวพองอัดแผ่น", "ข้าวหอมมะลิใหม่จากยโสธร", 390, 140, "#efe0c0"], ["ซอสแกงเหลืองเข้มข้น", "เคี่ยวน้ำปลาร้าปลากะพงกับกะทิ 4 ชั่วโมง", 470, 160, AMB]];
// radar
const axes = ["เค็ม", "เปรี้ยว", "หวาน", "เผ็ด", "ขม", "อูมามิ"];
const dishes = [["คอร์ส IV ปลากะพงย่างใบตอง", [3, 4, 2, 3, 1, 4], "#d99a06"], ["คอร์ส V เป็ดพะโล้ห้าวัน", [4, 1, 4, 2, 2, 3], "#b4321f"]];
const RX = 900, RY = 340, RR = 160;
const poly = (v) => v.map((x, i) => at(RX, RY, RR * x / 5, i * 60).join(" ")).join(" ");
// pairing: dish intensity and wine body, 1–5
const wines = [["แชมเปญ", 1, 1], ["ริสลิง", 2, 2], ["ชาร์ดอนเนย์", 2, 3], ["ปิโนต์นัวร์", 4, 3], ["ซีราห์", 5, 5], ["เกรนาช", 4, 4], ["ม็อสกาโต", 2, 2]];
const WX = (i) => 420 + i * 126, WY = (v) => 540 - v * 64;
const smooth = (pts) => pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], m = (px + x) / 2; return `C${m} ${py} ${m} ${y} ${x} ${y}`; }).join("");
// kitchen gantt
const T0 = 14, GX = (t) => 300 + (t - T0) * 92;
const stations = [["ครัวเย็น", [[14, 17.5, "เตรียมของสด"], [18, 22.5, "ส่งคอร์ส I–II"]]], ["เตาถ่าน", [[15, 17, "จุดถ่าน"], [18.5, 22.5, "ย่างคอร์ส IV"]]], ["ซอสและซุป", [[14, 18, "เคี่ยวน้ำซุป"], [18.25, 22, "คอร์ส III และ V"]]], ["ขนมหวาน", [[14, 16.5, "ปั่นไอศกรีม"], [19.5, 23, "คอร์ส VII"]]], ["ห้องอาหาร", [[17, 17.75, "บรีฟ"], [18, 23.5, "บริการสองรอบ"]]]];
// season wheel
const months = [["ม.ค.", "ผักกาดหอมดอย"], ["ก.พ.", "สตรอว์เบอร์รีดอย"], ["มี.ค.", "มะยงชิด"], ["เม.ย.", "มะม่วงน้ำดอกไม้"], ["พ.ค.", "มังคุด"], ["มิ.ย.", "ทุเรียนนนท์"], ["ก.ค.", "หน่อไม้"], ["ส.ค.", "เห็ดเผาะ"], ["ก.ย.", "ปูม้า"], ["ต.ค.", "ข้าวใหม่"], ["พ.ย.", "ส้มสายน้ำผึ้ง"], ["ธ.ค.", "ฟักทองญี่ปุ่น"]];
const on = [0, 1, 11], MX = 640, MY = 345;
const ring = (r0, r1, a0, a1) => { const p = (r, a) => at(MX, MY, r, a).join(" "); return `M${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}z`; };

export default {
  id, name: "Culinary Tasting", category: "food", register: "food", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Pridi:wght@300;400;600&display=swap",
  icons: [["fork-knife", "regular"]],
  routing: {
    useWhen: "ร้านอาหารไฟน์ไดนิง เมนูชิมหลายคอร์ส งานเปิดเมนูตามฤดูกาล เชฟเทเบิล การจับคู่ไวน์",
    fonts: "Fraunces EN · Pridi TH",
    grammar: "โต๊ะผ้าลินินสีไวน์มองจากด้านบน มีจานขาวหนึ่งใบต่อหน้าที่ย้ายซ้าย กลาง ขวา หรือถูกขอบโต๊ะตัด ตัวหนังสือล้อมขอบจาน ข้อมูลวางในจาน เช่น เมนูโรมัน เรดาร์รส วงล้อฤดูกาล และภาพตัดชั้นของอาหาร",
    avoid: "การ์ดเรียงแถว ภาพถ่ายอาหารปลอม และสีพื้นสว่างจ้าทั้งหน้า",
  },
  css: shellCss(id, { a1: AMB, a2: BUR, a3: GOLD, bg0: BUR, bg1: "#4a2424", ink: CREAM, muted: "#e2cdb4", line: "rgba(246,233,216,.25)", soft: "#5a2a2a" },
    { display: '"Fraunces","Pridi",serif', stage: H, sans: '"Pridi","Leelawadee UI",serif' }) + String.raw`
${S} .slide{background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 2px,transparent 2px 6px),repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 2px,transparent 2px 7px),${BUR}}
html${S}${S} .header{left:44px;top:22px}
${S} .header .mark{width:28px;height:28px;color:${GOLDT}}
${S} .brand-text strong{font:600 13px/1.3 "Fraunces",var(--sans);letter-spacing:.2em;color:${GOLDT}}
${S} .brand-text span{font-size:13px}
${S} h1{font-size:74px;font-weight:400;line-height:1.34;color:${CREAM}}
${S} h2{font-size:42px;font-weight:400;color:${CREAM}}
${S} h3{font-size:20px;font-weight:600}
${S} p{font-size:17px;font-weight:300}
${S} h2+p,${S} h1+p{margin-top:14px}
${S} .cl-k{font:400 italic 18px/1.4 "Fraunces",serif;letter-spacing:.06em;color:${GOLDT}}
${S} .cl-k+h1,${S} .cl-k+h2{margin-top:8px}
${S} .cl-in{color:${DARK}}
${S} .content>.cl-art{left:0;top:0;width:1280px;height:${H}px}
@keyframes clSettle{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none;filter:none}}
@keyframes clIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:clIn;animation-duration:.8s}
${S} .slide.active .cl-art[data-animate]{animation-name:clSettle}
/* menu on the plate */
${S} .cl-menu{list-style:none;margin:0;padding:0;text-align:center}
${S} .cl-menu li{font-size:18px;line-height:1.3;padding:8px 0;color:${DARK};font-weight:400}
${S} .cl-menu b{display:inline-block;width:42px;font:600 italic 17px/1 "Fraunces",serif;color:#8a3a06}
${S} .cl-rim{font-size:17px;color:#e2cdb4}
${S} .cl-rim b{display:block;font:400 30px/1.3 "Fraunces",var(--sans);color:${GOLDT}}
/* anatomy */
${S} .cl-note{font-size:16px;color:#e2cdb4;padding-left:14px;border-left:2px solid ${GOLDT}}
${S} .cl-note h3{color:${CREAM};font-size:19px}
/* radar */
${S} .cl-ax{position:absolute;width:90px;text-align:center;font-size:16px;color:${CREAM}}
${S} .cl-leg{list-style:none;margin:22px 0 0;padding:0}
${S} .cl-leg li{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid rgba(246,233,216,.2);font-size:17px}
${S} .cl-leg i{width:34px;height:12px;border-radius:6px;flex:none}
/* pairing */
${S} .cl-wn{display:grid;grid-template-columns:repeat(7,126px);text-align:center;font-size:15px;color:#e2cdb4}
${S} .cl-wn b{display:block;font:600 italic 18px/1.3 "Fraunces",serif;color:${GOLDT}}
${S} .cl-key{display:flex;gap:28px;font-size:16px}
${S} .cl-key i{display:inline-block;width:28px;height:4px;vertical-align:middle;margin-right:8px}
/* gantt */
${S} .cl-g{position:relative;height:60px;margin-bottom:16px}
${S} .cl-g>span:first-child{position:absolute;left:0;top:16px;width:220px;font-size:18px;font-weight:600;color:${CREAM}}
${S} .cl-bar{position:absolute;top:8px;height:44px;border-radius:22px;padding:0 16px;display:flex;align-items:center;font-size:15px;font-weight:600;white-space:nowrap;background:${GOLD};color:${BUR}}
${S} .cl-bar.b{background:${AMB};color:#fff}
${S} .cl-hr{position:absolute;top:0;font:400 15px/1 "Fraunces",serif;color:#e2cdb4}
/* season */
${S} .cl-mo{position:absolute;width:150px;font-size:15px;line-height:1.35;color:#d9c3a8}
${S} .cl-mo b{display:block;font:600 15px/1.3 var(--sans);color:${CREAM}}
${S} .cl-mo.on b{color:${GOLDT}}${S} .cl-mo.on{color:${CREAM}}
/* place card */
${S} .cl-card{background:#fffaf0;color:${DARK};text-align:center;padding:26px 20px;border:1px solid ${GOLD};box-shadow:0 12px 0 -6px #e9dcc8,0 18px 30px rgba(0,0,0,.35);transform:rotate(-2deg)}
${S} .cl-card h2{color:${DARK};font-size:34px}
${S} .cl-card p{color:#5a4237;font-size:16px;font-weight:400}
${S} .cl-res{list-style:none;margin:18px 0 0;padding:0}
${S} .cl-res li{padding:10px 0;border-top:1px solid rgba(246,233,216,.22);font-size:17px}
${S} .cl-res b{color:${GOLDT};font-weight:600}

@media(max-width:720px){
  html${S}${S}${S}${S} .header{padding:0 22px 14px}
  ${S} h1{font-size:46px}${S} h2{font-size:32px}
  ${S} .content>.cl-art{height:320px!important;padding:0}
  ${S} .content>.cl-crop{height:200px!important}
  ${S} .content>.cl-hide{display:none}
  ${S} .content>.cl-plate-menu{order:0;margin:0 16px;padding:22px 10px;background:${PL};border-radius:50%/18%;border:8px solid #ece4d8}
  ${S} .cl-abs{height:auto!important;display:grid;gap:8px;padding:6px 22px!important}
  ${S} .cl-abs>*{position:static!important;transform:none!important;width:auto!important;text-align:left!important}
  ${S} .cl-axes{display:none}
  ${S} .cl-wn{grid-template-columns:repeat(4,1fr);gap:10px 0}
  ${S} .cl-key{flex-wrap:wrap;gap:8px 20px}
  ${S} .content>.cl-gantt{padding:0 22px}
  ${S} .cl-g{height:auto;margin-bottom:12px;display:flex;flex-wrap:wrap;gap:6px}
  ${S} .cl-g>span:first-child{position:static;width:100%}
  ${S} .cl-bar{position:static;width:auto!important;height:auto;padding:6px 12px}
  ${S} .cl-hrs{display:none}
  ${S} .content>.cl-card{transform:none;margin:0 22px}
}
`,
  slides: [
    s(1, "", "เมนูใหม่", `
<svg class="d cl-art" style="left:100px;top:60px;width:570px;height:570px" viewBox="100 60 570 570" data-animate aria-hidden="true"><defs>${well("clW1")}</defs>${plate(380, 345, 270, "clW1")}${dish(380, 345)}<path d="M720 560h400" stroke="${GOLD}" stroke-width="1" opacity=".6"/><path d="M60 345h20M680 345h-20" stroke="${GOLD}" opacity=".5"/></svg>
<div style="left:740px;top:150px;width:470px"><p class="cl-k" data-animate>Winter tasting menu</p><h1 data-words>เจ็ดคอร์ส<br>ฤดูหนาว</h1><p data-animate style="font-size:19px">ปลา ข้าว และผักจากเหนือจรดใต้ เสิร์ฟในจานเดียวทีละคอร์ส ตั้งแต่ 5 ธันวาคม 2569</p></div>
<p class="cl-rim" style="left:740px;top:580px;width:470px" data-animate>เชฟอรุณ ทองคำ · 24 ที่นั่งต่อรอบ</p>`),
    s(2, "", "รายการอาหาร", `
<svg class="d cl-art cl-hide" style="left:340px;top:45px;width:610px;height:610px" viewBox="340 45 610 610" data-animate aria-hidden="true"><defs>${well("clW2")}</defs>${plate(640, 345, 290, "clW2")}</svg>
<div class="cl-plate-menu" style="left:440px;top:150px;width:400px"><p class="cl-k cl-in" style="text-align:center;color:#8a3a06" data-animate>Menu</p><ol class="cl-menu" data-animate>${menu.map(([r, n]) => `<li><b>${r}</b>${n}</li>`).join("")}</ol></div>
<div style="left:64px;top:110px;width:230px"><h2 data-words>เมนู<br>เจ็ดจาน</h2></div>
<p class="cl-rim" style="left:64px;top:460px;width:230px" data-animate><b>18:00 · 20:30</b>สองรอบต่อคืน วันพฤหัสถึงอาทิตย์</p>
<p class="cl-rim" style="left:990px;top:220px;width:240px" data-animate><b>4,800 บาท</b>ต่อท่าน ราคานี้รวมขนมปังและน้ำดื่ม</p>
<p class="cl-rim" style="left:990px;top:440px;width:240px" data-animate><b>2,900 บาท</b>จับคู่ไวน์เจ็ดแก้ว</p>`),
    s(3, "", "ภาพตัดของจาน", `
<div style="left:64px;top:76px;width:420px"><p class="cl-k" data-animate>Course IV</p><h2 data-words>หนึ่งจาน<br>ห้าชั้น</h2></div>
<svg class="d cl-art" style="left:240px;top:140px;width:580px;height:540px" viewBox="240 140 580 540" data-animate role="img" aria-label="ภาพตัดชั้นของคอร์สที่สี่ จากบนลงล่าง ใบชะพลูทอด ปลากะพงย่าง ข้าวพอง ซอสแกงเหลือง และจาน"><path d="M520 150V600" stroke="${GOLDT}" stroke-width="1.5" stroke-dasharray="4 8" opacity=".7"/>
<ellipse cx="520" cy="${578 + 14}" rx="270" ry="80" fill="#000" opacity=".28"/><ellipse cx="520" cy="578" rx="270" ry="80" fill="${PL}"/><ellipse cx="520" cy="578" rx="196" ry="57" fill="#ece4d8"/>
${layers.slice().reverse().map(([, , y, rx, c], k) => `<ellipse cx="520" cy="${y + 14}" rx="${rx}" ry="${f(rx * .3)}" fill="${c}" opacity=".55"/><ellipse cx="520" cy="${y}" rx="${rx}" ry="${f(rx * .3)}" fill="${c}"/>${k === 3 ? Array.from({ length: 8 }, (_, i) => leaf(450 + i * 18, y - 6 + (i % 2) * 10, i * 40, 1.2, "#6a9a4e")).join("") + `<circle cx="540" cy="${y - 6}" r="9" fill="#3b4fbf"/>` : ""}${k === 2 ? [-60, -20, 20, 60].map((d) => `<path d="M${520 + d - 22} ${y - 12}l44 22" stroke="#7c3b12" stroke-width="4" opacity=".6"/>`).join("") : ""}`).join("")}
${[...layers.map(([, , y, rx]) => [y, rx]), [578, 270]].map(([y, rx]) => `<path d="M${520 + rx + 10} ${y}H800" stroke="${GOLDT}" stroke-width="1" opacity=".6"/><circle cx="800" cy="${y}" r="3" fill="${GOLDT}"/>`).join("")}</svg>
<div class="cl-abs" style="left:0;top:0;width:1280px;height:0">${[...layers, ["จานเซรามิกเผาฟืน", "ปั้นที่ลำปาง ขอบกว้างเพื่อให้ซอสไม่ไหลถึงมือ", 578]].map(([h, p, y]) => `<div class="cl-note" data-animate style="position:absolute;left:820px;top:${y - 28}px;width:400px"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`),
    s(4, "", "สมดุลรส", `
<div style="left:64px;top:96px;width:460px"><h2 data-words>สองคอร์สกลาง<br>รสคนละทาง</h2><p data-animate>คอร์สที่สี่นำด้วยเปรี้ยวและอูมามิ คอร์สที่ห้าตอบด้วยเค็มและหวาน ลิ้นจึงไม่ล้าก่อนถึงข้าว</p>
<ul class="cl-leg" data-animate>${dishes.map(([n, , c]) => `<li><i style="background:${c}"></i>${n}</li>`).join("")}</ul></div>
<svg class="d cl-art" style="left:620px;top:60px;width:570px;height:590px" viewBox="620 60 570 590" data-animate role="img" aria-label="กราฟเรดาร์รสหกด้าน ${dishes.map(([n, v]) => `${n} ${axes.map((a, i) => `${a} ${v[i]}`).join(" ")}`).join(" ")}"><defs>${well("clW4")}</defs>${plate(RX, RY, 265, "clW4")}${[1, 2, 3, 4, 5].map((k) => `<polygon points="${poly(Array(6).fill(k))}" fill="none" stroke="#d8cbb8" stroke-width="1.5"/>`).join("")}${axes.map((_, i) => `<path d="M${RX} ${RY}L${at(RX, RY, RR, i * 60).join(" ")}" stroke="#d8cbb8"/>`).join("")}${dishes.map(([, v, c]) => `<polygon points="${poly(v)}" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`).join("")}</svg>
<div class="cl-axes" aria-hidden="true" style="left:0;top:0;width:1280px;height:0">${axes.map((a, i) => { const [x, y] = at(RX, RY, 296, i * 60); return `<span class="cl-ax" style="left:${f(x - 45)}px;top:${f(y - 14)}px">${a}</span>`; }).join("")}</div>`),
    s(5, "", "จับคู่ไวน์", `
<svg class="d cl-art cl-hide" style="left:0;top:90px;width:320px;height:590px" viewBox="0 90 320 590" aria-hidden="true"><defs>${well("clW5")}</defs>${plate(30, 380, 270, "clW5")}<circle cx="30" cy="380" r="34" fill="#7c2d12" opacity=".8"/></svg><svg class="d cl-art cl-crop" style="left:360px;top:150px;width:880px;height:410px" viewBox="360 150 880 410" data-animate role="img" aria-label="ความเข้มของอาหารและบอดี้ของไวน์ทั้งเจ็ดคอร์ส ระดับ 1 ถึง 5 ${wines.map(([w, d, b], i) => `คอร์ส ${menu[i][0]} อาหาร ${d} ไวน์ ${w} ${b}`).join(" ")}">
${[1, 2, 3, 4, 5].map((v) => `<path d="M${WX(0) - 40} ${WY(v)}H${WX(6) + 40}" stroke="rgba(246,233,216,.14)"/>`).join("")}${wines.map((_, i) => `<path d="M${WX(i)} ${WY(5) - 10}V${WY(0)}" stroke="rgba(246,233,216,.1)"/>`).join("")}
<path d="${smooth(wines.map(([, d], i) => [WX(i), WY(d)]))}" fill="none" stroke="${GOLD}" stroke-width="5"/><path d="${smooth(wines.map(([, , b], i) => [WX(i), WY(b)]))}" fill="none" stroke="#e07a5f" stroke-width="5" stroke-dasharray="14 9"/>${wines.map(([, d, b], i) => `<circle cx="${WX(i)}" cy="${WY(d)}" r="8" fill="${GOLD}"/><circle cx="${WX(i)}" cy="${WY(b)}" r="7" fill="${BUR}" stroke="#e07a5f" stroke-width="4"/>`).join("")}</svg>
<div style="left:356px;top:56px;width:640px"><h2 data-words>ไวน์หนักขึ้นตามจาน</h2></div>
<div class="cl-key" style="left:356px;top:130px;width:700px" data-animate><span><i style="background:${GOLD}"></i>ความเข้มของอาหาร</span><span><i style="background:#e07a5f"></i>บอดี้ของไวน์</span></div>
<div class="cl-wn" style="left:${WX(0) - 63}px;top:566px;width:882px" data-animate>${wines.map(([w], i) => `<p><b>${menu[i][0]}</b>${w}</p>`).join("")}</div>`),
    s(6, "", "ครัวหนึ่งคืน", `
<svg class="d cl-art cl-hide" style="left:1000px;top:0px;width:280px;height:240px" viewBox="1000 0 280 240" data-animate aria-hidden="true"><defs>${well("clW6")}</defs>${plate(1250, -30, 240, "clW6")}${leaf(1140, 60, 20, 2)}${leaf(1170, 90, 70, 1.6)}</svg>
<div style="left:64px;top:76px;width:700px"><h2 data-words>หนึ่งคืน ห้าสถานี</h2><p data-animate>ครัวเริ่มบ่ายสอง ส่งจานแรก 18:00 และปิดเตาหลังของหวานจานสุดท้าย</p></div>
<div class="cl-gantt" style="left:64px;top:240px;width:1180px" data-animate><div class="cl-hrs" aria-hidden="true">${[14, 16, 18, 20, 22].map((t) => `<span class="cl-hr" style="left:${GX(t) - 64 - 18}px">${t}:00</span>`).join("")}</div><div style="height:30px"></div>${stations.map(([n, bars]) => `<div class="cl-g"><span>${n}</span>${bars.map(([a, b, t], k) => `<span class="cl-bar${k ? "" : " b"}" style="left:${f(GX(a) - 64)}px;width:${f((b - a) * 92)}px">${t}</span>`).join("")}</div>`).join("")}</div>`),
    s(7, "", "วัตถุดิบตามฤดู", `
<svg class="d cl-art" style="left:385px;top:90px;width:510px;height:510px" viewBox="385 90 510 510" data-animate role="img" aria-label="วงล้อสิบสองเดือนรอบจาน เมนูนี้ใช้วัตถุดิบเดือนธันวาคม มกราคม และกุมภาพันธ์"><defs>${well("clW7")}</defs>${months.map((_, i) => `<path d="${ring(214, 252, i * 30 + 1.2, (i + 1) * 30 - 1.2)}" fill="${on.includes(i) ? GOLD : "#5e2c2c"}"/>`).join("")}${plate(MX, MY, 200, "clW7")}${Array.from({ length: 6 }, (_, i) => { const [x, y] = at(MX, MY, 70, i * 60 + 15); return `<circle cx="${x}" cy="${y}" r="16" fill="${["#e0607e", "#d9a032", "#6a9a4e"][i % 3]}"/>`; }).join("")}<circle cx="${MX}" cy="${MY}" r="30" fill="${AMB}"/></svg>
<div style="left:64px;top:70px;width:300px"><h2 data-words>สิบสองเดือน<br>รอบหนึ่งจาน</h2></div>
<p style="left:1040px;top:60px;width:200px;font-size:16px" data-animate>สีทองคือสามเดือนที่เมนูนี้ใช้ ผักและผลไม้มาจากสวนในรัศมี 300 กิโลเมตร</p>
<div class="cl-abs" style="left:0;top:0;width:1280px;height:0">${months.map(([m, n], i) => { const a = i * 30 + 15, [x, y] = at(MX, MY, 282, a), right = Math.cos(rad(a)) > .15, left = Math.cos(rad(a)) < -.15; return `<p class="cl-mo${on.includes(i) ? " on" : ""}" data-animate style="left:${f(right ? x : left ? x - 150 : x - 75)}px;top:${f(y - 22)}px;text-align:${right ? "left" : left ? "right" : "center"}"><b>${m}</b>${n}</p>`; }).join("")}</div>`),
    s(8, "", "จองโต๊ะ", `
<svg class="d cl-art" style="left:130px;top:75px;width:560px;height:560px" viewBox="130 75 560 560" data-animate aria-hidden="true"><defs>${well("clW8")}</defs>${plate(400, 345, 260, "clW8")}<path d="M180 560l60 -40M200 590l40 -60" stroke="#6a9a4e" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => leaf(196 + i * 7, 572 - i * 7, -40 + (i % 2) * 80, .8, "#6a9a4e")).join("")}<path d="M700 200v290" stroke="${GOLD}" stroke-width="1" opacity=".5"/></svg>
<div class="cl-card" style="left:255px;top:250px;width:290px"><p data-animate style="font:400 italic 16px/1.4 Fraunces,serif;color:#8a3a06">Table 4 · 2 guests</p><h2>คุณพิมพ์ชนก</h2><p>วันเสาร์ที่ 9 มกราคม 2570<br>รอบ 20:30</p></div>
<div style="left:760px;top:150px;width:440px"><h2 data-words>เก็บที่ไว้ให้คุณ</h2><ul class="cl-res" data-animate><li>มัดจำ <b>2,000 บาท</b> ต่อท่าน</li><li>แจ้งอาหารที่แพ้ล่วงหน้า 48 ชั่วโมง</li><li>LINE @embertable · โทร 02-000-4800</li></ul></div>`),
  ].join("\n"),
};
