// Real Estate Brochure: the slide is an unfolded tri-fold. Three 427px panels with soft fold shading stay visible
// on every slide; content spans one, two or all three panels, and one panel may turn slate to carry the evening view or a key.
import { shellCss, slide } from "./_shell.mjs";
const id = "realestatebrochure", S = `[data-style="${id}"]`;
const BL = "#1d4ed8", SL = "#334155", BZ = "#b45309", BZT = "#9a4a0a", CR = "#f5f2eb", CR2 = "#ebe5d8", INK = "#27364a", PAPER = "#fffdf8";
const N = 8, H = 680, P = 426.67;
const s = (n, cls, section, body) => slide({ cls: "rb " + cls, brand: "LANTERN COURT · ตัวอย่าง", section, foot: "ลันเทิร์น คอร์ต ซอยอารีย์ · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
// façade at dusk, 8 storeys, warm windows by a fixed pattern
const lit = "1101101110110011010111101101100111011011";
const facade = (() => { let o = ""; for (let fl = 0; fl < 8; fl++) for (let c = 0; c < 5; c++) { const x = 70 + c * 58, y = 120 + fl * 54, k = fl * 5 + c; o += `<rect x="${x}" y="${y}" width="44" height="40" fill="${lit[k] === "1" ? "#f8c86b" : "#41506a"}"/>`; } for (let fl = 0; fl < 8; fl++) o += `<path d="M60 ${f(162 + fl * 54)}h300" stroke="#cfc6b4" stroke-width="5"/>`; return o; })();
// unit plan, 760 × 560
const rooms = [["ห้องนั่งเล่นและทานอาหาร", "30 ตร.ม.", 3, 16, 47, 40], ["ระเบียง", "6 ตร.ม.", 3, 4, 47, 10], ["ห้องนอนใหญ่", "18 ตร.ม.", 53, 4, 44, 48], ["ครัว", "7 ตร.ม.", 3, 60, 27, 36], ["ห้องนอนสอง", "11 ตร.ม.", 69, 55, 28, 41], ["ห้องน้ำ", "3 ตร.ม.", 30, 59, 22, 18]];
const hs = [["hb1", 44, 9, "ระเบียงทิศเหนือ", "ลึก 2 เมตร ไม่รับแดดบ่าย วางโต๊ะสองที่นั่งได้"], ["hb2", 8, 66, "ครัวปิด", "เครื่องดูดควันและเตาอินดักชันติดตั้งแล้ว"], ["hb3", 90, 10, "ห้องนอนใหญ่", "ฝ้าสูง 2.9 เมตร ห้องน้ำในตัวและตู้เสื้อผ้า 2.4 เมตร"], ["hb4", 92, 62, "ห้องนอนสอง", "ใช้เป็นห้องทำงานได้ ปลั๊กและแลนเตรียมไว้"]];
// stacking plan: S sold, R reserved, A available; top floor first
const stack = ["SSRSSA", "SSSRSS", "SASSRS", "SSARSA", "ASSSAR", "SAASSA", "ASASRA", "SAAASR"];
const count = (k) => stack.join("").split("").filter((x) => x === k).length;
const stCol = { S: "#64748b", R: BZ, A: PAPER };
// neighbourhood, km
const places = [["BTS อารีย์", .45, 300, "เดิน 6 นาที"], ["ตลาดเช้า", .3, 200, "เดิน 4 นาที"], ["สวนสาธารณะ", .8, 40, "เดิน 11 นาที"], ["โรงพยาบาล", 1.2, 120, "ขับ 5 นาที"], ["โรงเรียนนานาชาติ", 1.6, 225, "ขับ 7 นาที"], ["ศูนย์การค้า", 2, 345, "BTS 1 สถานี"]];
const CX = 860, CY = 360, KM = 140;
const pos = (d, a) => [f(CX + d * KM * Math.sin(a * Math.PI / 180)), f(CY - d * KM * Math.cos(a * Math.PI / 180))];
// payment stair, baht
const PRICE = 9800000;
const pay = [["วันจอง", 50000, "ธันวาคม 2569"], ["ทำสัญญา", 930000, "มกราคม 2570"], ["ผ่อนดาวน์ 10 งวด", 980000, "กุมภาพันธ์–พฤศจิกายน 2570"], ["โอนกรรมสิทธิ์", 7840000, "ธันวาคม 2570"]];
let cum = 0; const stairs = pay.map(([t, v, d], i) => { cum += v; const pct = cum / PRICE * 100; return { t, v, d, pct, x: 60 + i * 292, h: Math.max(10, pct * 4.4) }; });
// rooftop deck
const deck = [["สระว่ายน้ำ 18 เมตร", "เปิด 6:00–22:00 น้ำเกลือ"], ["ลานอาบแดด", "เตียงพัก 12 ตัว"], ["สวนลอยฟ้า", "ต้นไม้ใหญ่ 9 ต้นในกระบะลึก 1.2 เมตร"], ["ห้องรับรองกระจก", "จองจัดเลี้ยงได้ 20 คน"], ["ฟิตเนส", "เปิด 24 ชั่วโมงด้วยคีย์การ์ด"]];

export default {
  id, name: "Real Estate Brochure", category: "project", register: "luxury", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Noto+Serif+Thai:wght@400;600;700&display=swap",
  icons: [["key", "light"]],
  routing: {
    useWhen: "เปิดตัวคอนโดหรือบ้าน โบรชัวร์ขายโครงการ ผังห้อง ตารางห้องว่าง แผนชำระเงิน งานอสังหาที่ต้องการความสงบและน่าเชื่อถือ",
    fonts: "Gilda Display EN · Noto Serif Thai TH",
    grammar: "โบรชัวร์สามพับ แผงละ 427 พิกเซลพร้อมเงารอยพับ เนื้อหากินพื้นที่ 2+1 1+2 หรือเต็มแผ่น ตึกยามค่ำ ผังห้องแบบจุดกด เข็มทิศสี่วิว ผังชั้นแสดงสถานะห้อง วงระยะทาง บันไดผ่อนชำระ และกุญแจ",
    avoid: "การ์ดเรียงแถว คำลดราคา และภาพตึกที่ดูเป็นภาพถ่ายจริง",
  },
  css: shellCss(id, { a1: BL, a2: SL, a3: BZ, bg0: CR, bg1: PAPER, ink: INK, muted: "#4f5b6a", line: "rgba(39,54,74,.2)", soft: "#e6dfd1" },
    { display: '"Gilda Display","Noto Serif Thai",serif', stage: H, sans: '"Noto Serif Thai","Leelawadee UI",serif' }) + String.raw`
@media(min-width:721px){
  html${S} .slide{background:var(--slide-bg);--slide-bg:linear-gradient(90deg,transparent ${P - 34}px,rgba(39,54,74,.07) ${P}px,rgba(255,255,255,.35) ${P + 2}px,transparent ${P + 30}px,transparent ${2 * P - 34}px,rgba(39,54,74,.07) ${2 * P}px,rgba(255,255,255,.3) ${2 * P + 2}px,transparent ${2 * P + 30}px),linear-gradient(90deg,var(--p1,${CR}) 0 ${P}px,var(--p2,${CR}) ${P}px ${2 * P}px,var(--p3,${CR}) ${2 * P}px)}
  html${S}${S} .rb-cv{--slide-bg:linear-gradient(90deg,transparent ${P - 34}px,rgba(39,54,74,.07) ${P}px,rgba(255,255,255,.35) ${P + 2}px,transparent ${P + 30}px),linear-gradient(90deg,${CR} 0 ${2 * P}px,var(--p3) ${2 * P}px)}
  ${S} .rb-d3 .footer span{color:#e2e8f0!important}
}
${S} .rb-cv{--p3:#1b2335}${S} .rb-v{--p2:${SL}}${S} .rb-st{--p3:${SL}}${S} .rb-r{--p1:${CR2}}${S} .rb-dk{--p2:${CR2}}${S} .rb-ky{--p3:${SL}}
html${S}${S} .header{left:44px;top:24px}
${S} .header .mark{width:28px;height:28px;color:${BZT}}
${S} .brand-text strong{font:400 15px/1.3 "Gilda Display",var(--sans);letter-spacing:.18em}
${S} .brand-text span{font-size:13px}
${S} h1{font-size:64px;font-weight:600;line-height:1.34;color:${INK}}
${S} h2{font-size:40px;font-weight:600;color:${INK}}
${S} h3{font-size:20px;font-weight:600}
${S} p{font-size:17px}
${S} h2+p,${S} h1+p{margin-top:12px}
${S} .rb-k{font:400 16px/1.4 "Gilda Display","Noto Serif Thai",serif;letter-spacing:.2em;color:${BZT}}
${S} .rb-k+h1,${S} .rb-k+h2{margin-top:8px}
${S} .rb-on{color:#f1f5f9}${S} .rb-on h2{color:#fff}${S} .rb-on .rb-k{color:#f3c27a}
${S} .rb-num{font:400 44px/1.2 "Gilda Display","Noto Serif Thai",serif;color:${BZT}}
${S} .rb-list{list-style:none;margin:18px 0 0;padding:0}
${S} .rb-list li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid rgba(39,54,74,.18);font-size:16px}
${S} .rb-list b{font-weight:600;white-space:nowrap}
${S} .rb-on .rb-list li{border-color:rgba(241,245,249,.25)}
@keyframes rbIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none;filter:none}}
@keyframes rbRise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:rbIn}
${S} .slide.active .rb-art[data-animate]{animation-name:rbRise}
/* plan */
${S} .rb-plan{width:760px;height:560px;border-radius:0}
${S} .rb-rm{position:absolute;display:grid;place-content:center;text-align:center;font-size:15px;line-height:1.5;pointer-events:none}
${S} .rb-rm b{font-weight:600;font-size:15px}
/* views */
${S} .rb-view svg{width:330px;height:150px;border:8px solid ${PAPER};box-shadow:0 8px 18px rgba(39,54,74,.15)}
${S} .rb-view h3{margin-top:10px}${S} .rb-view p{font-size:16px}
${S} .rb-view b{font:400 15px/1.3 "Gilda Display","Noto Serif Thai",serif;letter-spacing:.2em;color:${BZT}}
/* stacking */
${S} .rb-leg{list-style:none;margin:18px 0 0;padding:0}
${S} .rb-leg li{display:grid;grid-template-columns:28px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid rgba(241,245,249,.25);font-size:17px}
${S} .rb-leg i{width:22px;height:22px;border:2px solid #f1f5f9}
${S} .rb-leg b{font:400 34px/1.2 "Gilda Display","Noto Serif Thai",serif;color:#fff}
/* rings */
${S} .rb-pl{position:absolute;font-size:15px;line-height:1.35;background:${PAPER};padding:4px 10px;border-left:3px solid ${BL};white-space:nowrap}
${S} .rb-pl b{display:block;font-weight:600}
/* stair */
${S} .rb-step{width:270px;font-size:15px;line-height:1.45}
${S} .rb-step b{display:block;font:400 30px/1.25 "Gilda Display","Noto Serif Thai",serif;color:${BZT}}
${S} .rb-step strong{display:block;font-size:17px}
${S} .rb-step.on b{color:#f3c27a}${S} .rb-step.on{color:#f1f5f9}
/* deck */
${S} .rb-deck{list-style:none;margin:0;padding:0;columns:2;column-gap:36px}
${S} .rb-deck li{break-inside:avoid;display:grid;grid-template-columns:36px 1fr;gap:4px 10px;padding:8px 0;font-size:15px;line-height:1.4}
${S} .rb-deck b{grid-row:span 2;width:30px;height:30px;border-radius:50%;background:${SL};color:#fff;display:grid;place-content:center;font:400 16px/1 "Gilda Display","Noto Serif Thai",serif}
${S} .rb-deck strong{font-size:17px}
${S} .rb-mk{position:absolute;width:30px;height:30px;border-radius:50%;background:${SL};color:#fff;display:grid;place-content:center;font:400 16px/1 "Gilda Display","Noto Serif Thai",serif;border:2px solid ${PAPER}}

@media(max-width:720px){
  ${S} h1{font-size:42px}${S} h2{font-size:30px}
  ${S} .content>.rb-art{height:280px;padding:0 16px}
  ${S} .content>.rb-plan{width:auto!important;height:auto;aspect-ratio:760/560;margin:0 12px;padding:0}
  ${S} .rb-rm{display:none}
  ${S} .content>.rb-art:not(.hotspots){overflow:hidden}
  ${S} .content>.rb-stair{height:170px}
  ${S} .content>.rb-dark{background:${SL};color:#f1f5f9;margin:0 12px;padding:18px}
  ${S} .rb-view svg{width:100%;height:auto;aspect-ratio:330/150}
  ${S} .rb-abs{height:auto!important;display:grid;gap:8px;padding:6px 22px!important}
  ${S} .rb-abs>*{position:static!important;width:auto!important}
  ${S} .rb-step.on{color:${INK}}${S} .rb-step.on b{color:${BZT}}
  ${S} .rb-deck{columns:1}
  ${S} .rb-mks,${S} .rb-r .rb-abs{display:none}
}
`,
  slides: [
    s(1, "rb-d3 rb-cv", "เปิดโครงการ", `
<svg class="d rb-art" style="left:${f(2 * P)}px;top:0;width:${f(1280 - 2 * P)}px;height:680px" viewBox="0 0 427 680" preserveAspectRatio="xMidYMid slice" data-animate role="img" aria-label="อาคารแปดชั้นยามค่ำ ไฟในห้องเปิดหลายบาน"><defs><linearGradient id="rbDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a4a"/><stop offset=".55" stop-color="#6b5a7a"/><stop offset=".85" stop-color="#e0a56a"/></linearGradient></defs><rect width="427" height="720" fill="url(#rbDusk)"/><circle cx="350" cy="90" r="3" fill="#fff"/><circle cx="300" cy="140" r="2" fill="#fff"/><circle cx="60" cy="60" r="2" fill="#fff"/>
<rect x="50" y="100" width="320" height="460" fill="#55627a"/><rect x="50" y="92" width="320" height="10" fill="#cfc6b4"/>${facade}<rect x="40" y="560" width="340" height="60" fill="#2b3447"/><rect x="170" y="566" width="80" height="54" fill="#f8c86b"/>${[130, 290].map((x) => `<path d="M${x} 620v-36" stroke="#c9b48a" stroke-width="3"/><rect x="${x - 8}" y="572" width="16" height="20" rx="3" fill="#f8c86b"/>`).join("")}<rect y="620" width="427" height="100" fill="#1b2335"/><path d="M0 640h427" stroke="#f8c86b" stroke-width="1" opacity=".5"/></svg>
<div style="left:64px;top:170px;width:700px"><p class="rb-k" data-animate>RESIDENCE · ARI SOI 7</p><h1 data-words>บ้านแปดชั้น<br>ในซอยที่เงียบพอจะได้ยินฝน</h1><p data-animate style="font-size:19px;max-width:560px">ห้องชุด 48 ยูนิต ชั้นละ 6 ห้อง ห่าง BTS อารีย์ 450 เมตร พร้อมโอนธันวาคม 2570</p></div>
<p class="rb-num" style="left:64px;top:540px;width:330px" data-animate>9.8 <span style="font-size:20px">ล้านบาท</span></p><p style="left:${f(P + 40)}px;top:556px;width:340px;font-size:16px" data-animate>ราคาเริ่มต้นห้องสองห้องนอน 78 ตร.ม.</p>`),
    s(2, "", "ผังห้อง", `
<div class="hotspots rb-plan rb-art" style="left:40px;top:96px" data-animate><svg viewBox="0 0 760 560" role="img" aria-label="ผังห้องสองห้องนอน 78 ตารางเมตร"><rect x="20" y="20" width="720" height="520" fill="${PAPER}"/><rect x="20" y="20" width="360" height="58" fill="#e7eef8"/><path d="M20 78H380" stroke="${SL}" stroke-width="3" stroke-dasharray="10 6"/>
<rect x="20" y="20" width="720" height="520" fill="none" stroke="${SL}" stroke-width="10"/>
<path d="M380 20V540M20 330H380M230 330V540M400 290H740M520 290V540M230 430H380" stroke="${SL}" stroke-width="5"/>
<path d="M380 200v60a60 60 0 0 1-60-60" fill="none" stroke="#94a3b8" stroke-width="2"/><path d="M520 330h60a60 60 0 0 1-60 60" fill="none" stroke="#94a3b8" stroke-width="2"/>
<rect x="60" y="230" width="180" height="60" rx="10" fill="#dbe3ef"/><circle cx="290" cy="150" r="42" fill="#e9dfcf"/>${[0, 1, 2, 3].map((i) => `<circle cx="${f(290 + 58 * Math.cos(i * Math.PI / 2))}" cy="${f(150 + 58 * Math.sin(i * Math.PI / 2))}" r="12" fill="#cbd5e1"/>`).join("")}
<rect x="500" y="60" width="180" height="200" rx="8" fill="#dbe3ef"/><rect x="515" y="70" width="70" height="40" rx="8" fill="${PAPER}"/><rect x="595" y="70" width="70" height="40" rx="8" fill="${PAPER}"/><rect x="560" y="380" width="140" height="130" rx="8" fill="#dbe3ef"/>
<path d="M30 340h50v190M30 340h190" stroke="#cbd5e1" stroke-width="40" fill="none"/><rect x="250" y="350" width="40" height="60" rx="18" fill="#cbd5e1"/></svg>
${rooms.map(([n, a, x, y, w, h]) => `<p class="rb-rm" aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><b>${n}</b><span>${a}</span></p>`).join("")}
${hs.map(([i, x, y, h, p]) => `<button class="hotspot" style="--x:${x}%;--y:${y}%" aria-controls="${i}">+</button><div class="hs-pop${x > 60 ? " left" : ""}" id="${i}" style="--x:${x}%;--y:${y}%" hidden><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
<div style="left:${f(2 * P + 40)}px;top:90px;width:350px"><p class="rb-k" data-animate>TYPE B · 2 BEDROOM</p><h2 data-words>78 ตารางเมตร<br>ห้องมุมทิศเหนือ</h2><p data-animate style="font-size:16px">แตะเครื่องหมายบนผังเพื่อดูรายละเอียดแต่ละห้อง</p>
<ul class="rb-list" data-animate><li>ห้องนั่งเล่นและทานอาหาร<b>30 ตร.ม.</b></li><li>ห้องนอนใหญ่<b>18 ตร.ม.</b></li><li>ห้องนอนสอง<b>11 ตร.ม.</b></li><li>ครัว ห้องน้ำ 2 ห้อง และระเบียง<b>19 ตร.ม.</b></li></ul></div>`),
    s(3, "rb-v", "วิวสี่ทิศ", `
<svg class="d rb-art" style="left:${f(P)}px;top:60px;width:${f(P)}px;height:560px" viewBox="0 0 427 560" data-animate role="img" aria-label="เข็มทิศสี่ทิศ เหนือเป็นสวน ตะวันออกเป็นเมือง ใต้เป็นคลอง ตะวันตกเป็นแดดเย็น"><circle cx="213" cy="280" r="170" fill="none" stroke="#94a3b8" stroke-width="1.5"/><circle cx="213" cy="280" r="130" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 6"/>${Array.from({ length: 72 }, (_, i) => { const a = i * 5 * Math.PI / 180, r0 = i % 18 ? 162 : 150; return `<path d="M${f(213 + r0 * Math.sin(a))} ${f(280 - r0 * Math.cos(a))}L${f(213 + 170 * Math.sin(a))} ${f(280 - 170 * Math.cos(a))}" stroke="#cbd5e1" stroke-width="${i % 18 ? 1 : 3}"/>`; }).join("")}<path d="M213 140L235 280L213 420L191 280z" fill="#e2e8f0"/><path d="M213 140L235 280H191z" fill="${BZ}"/><path d="M73 280L213 258L353 280L213 302z" fill="#94a3b8"/><circle cx="213" cy="280" r="10" fill="${SL}" stroke="#e2e8f0" stroke-width="3"/>${[["N", 213, 92], ["E", 405, 286], ["S", 213, 482], ["W", 22, 286]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Gilda Display,serif" font-size="26" fill="#f1f5f9">${t}</text>`).join("")}</svg>
${[["NORTH", "สวนสาธารณะ", "ยอดไม้ระดับชั้น 5 ขึ้นไป", 40, 76, "park"], ["WEST", "แดดเย็นหลังคาเรือน", "เห็นพระอาทิตย์ตกจากชั้น 6", 40, 386, "west"], ["EAST", "เส้นขอบฟ้าเมือง", "ไฟอาคารยามค่ำจากชั้น 7–8", f(2 * P + 50), 76, "city"], ["SOUTH", "คลองและทางเดิน", "ลมผ่านตลอดปี ไม่มีตึกบัง", f(2 * P + 50), 386, "canal"]].map(([d, t, p, x, y, k]) => `<div class="rb-view" style="left:${x}px;top:${y}px;width:340px" data-animate><svg class="d" viewBox="0 0 330 150" aria-hidden="true">${k === "park" ? `<rect width="330" height="150" fill="#dbeafe"/><rect y="110" width="330" height="40" fill="#9fc28a"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${20 + i * 42}" cy="${100 - (i % 3) * 8}" r="${26 + (i % 2) * 8}" fill="${i % 2 ? "#4d7c3a" : "#6a9a4e"}"/>`).join("")}` : k === "west" ? `<rect width="330" height="150" fill="#f3c27a"/><circle cx="165" cy="96" r="34" fill="#e0703a"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 48} 150V${110 - (i % 3) * 12}l24 -18 24 18V150z" fill="#7a4a3a"/>`).join("")}` : k === "city" ? `<rect width="330" height="150" fill="#1e2a4a"/>${Array.from({ length: 9 }, (_, i) => { const h = 50 + (i * 37) % 80; return `<rect x="${8 + i * 36}" y="${150 - h}" width="28" height="${h}" fill="#3b4a6a"/>${Array.from({ length: Math.floor(h / 18) }, (_, r) => `<rect x="${14 + i * 36}" y="${156 - h + r * 18}" width="6" height="6" fill="#f8c86b"/><rect x="${26 + i * 36}" y="${156 - h + r * 18}" width="6" height="6" fill="${(i + r) % 3 ? "#f8c86b" : "#56658a"}"/>`).join("")}`; }).join("")}` : `<rect width="330" height="150" fill="#dbeafe"/><rect y="80" width="330" height="70" fill="#5b8fb0"/>${[96, 114, 132].map((y) => `<path d="M20 ${y}h80M160 ${y}h120" stroke="#cfe3ef" stroke-width="3"/>`).join("")}<path d="M120 100h70l-10 14h-50z" fill="${BZ}"/><rect y="70" width="330" height="12" fill="#9fc28a"/>`}</svg><b>${d}</b><h3>${t}</h3><p>${p}</p></div>`).join("")}`),
    s(4, "rb-d3 rb-st", "ผังห้องว่าง", `
<div style="left:60px;top:76px;width:700px"><h2 data-words>แปดชั้น สี่สิบแปดห้อง</h2></div>
<svg class="d rb-art" style="left:40px;top:150px;width:770px;height:520px" viewBox="0 0 770 520" data-animate role="img" aria-label="ผังชั้น 8 ชั้น ชั้นละ 6 ห้อง ขายแล้ว ${count("S")} ห้อง จองแล้ว ${count("R")} ห้อง ว่าง ${count("A")} ห้อง"><path d="M70 30h660v10H70z" fill="#94a3b8"/>${stack.map((row, fl) => row.split("").map((c, u) => `<rect x="${f(80 + u * 107)}" y="${44 + fl * 54}" width="101" height="48" fill="${stCol[c]}" stroke="${c === "A" ? BL : "none"}" stroke-width="2"/>`).join("") + `<text x="56" y="${74 + fl * 54}" text-anchor="end" font-family="Gilda Display,serif" font-size="17" fill="${INK}">${8 - fl}</text>`).join("")}${"ABCDEF".split("").map((c, u) => `<text x="${f(130 + u * 107)}" y="22" text-anchor="middle" font-family="Gilda Display,serif" font-size="16" fill="${INK}">${c}</text>`).join("")}<rect x="70" y="480" width="660" height="40" fill="#cbd5e1"/><rect x="360" y="486" width="80" height="34" fill="#f8c86b"/></svg>
<div class="rb-on rb-dark" style="left:${f(2 * P + 40)}px;top:80px;width:350px"><p class="rb-k" data-animate>STATUS · 1 DEC 2569</p><h2 data-words>เหลือ ${count("A")} ห้อง</h2>
<ul class="rb-leg" data-animate><li><i style="background:#64748b"></i>ขายแล้ว<b>${count("S")}</b></li><li><i style="background:${BZ}"></i>จองแล้ว<b>${count("R")}</b></li><li><i style="background:${PAPER}"></i>ว่าง<b>${count("A")}</b></li></ul>
<p data-animate style="margin-top:16px;font-size:16px">ชั้น 2–4 เริ่ม 8.9 ล้านบาท ชั้น 7–8 เริ่ม 11.2 ล้านบาท</p></div>`),
    s(5, "rb-r", "ระยะเดินทาง", `
<div style="left:44px;top:96px;width:350px"><h2 data-words>ทุกอย่าง<br>ในสองกิโลเมตร</h2><ul class="rb-list" data-animate>${places.map(([n, d, , t]) => `<li>${n}<b>${d < 1 ? `${d * 1000} ม.` : `${d} กม.`} · ${t}</b></li>`).join("")}</ul></div>
<svg class="d rb-art" style="left:${f(P + 10)}px;top:20px;width:${f(2 * P - 10)}px;height:660px" viewBox="${f(P + 10)} 20 ${f(2 * P - 10)} 660" data-animate role="img" aria-label="วงระยะทางรอบโครงการ ${places.map(([n, d]) => `${n} ${d} กิโลเมตร`).join(" ")}">${[.5, 1, 1.5, 2].map((d) => `<circle cx="${CX}" cy="${CY}" r="${d * KM}" fill="none" stroke="${BL}" stroke-width="${d === 2 ? 2 : 1.2}" stroke-dasharray="${d % 1 ? "4 6" : "none"}" opacity=".6"/><text x="${CX + 6}" y="${CY - d * KM - 6}" font-family="Gilda Display,serif" font-size="14" fill="${INK}">${d < 1 ? "500 m" : d + " km"}</text>`).join("")}<path d="M${CX - 300} ${CY + 40}L${CX + 300} ${CY - 60}" stroke="#cbd5e1" stroke-width="14"/><path d="M${CX - 80} ${CY - 300}L${CX + 40} ${CY + 300}" stroke="#cbd5e1" stroke-width="10"/>${places.map(([, d, a]) => { const [x, y] = pos(d, a); return `<circle cx="${x}" cy="${y}" r="7" fill="${BL}"/>`; }).join("")}<rect x="${CX - 14}" y="${CY - 14}" width="28" height="28" fill="${BZ}" transform="rotate(45 ${CX} ${CY})"/></svg>
<div class="rb-abs" aria-hidden="true" style="left:0;top:0;width:1280px;height:0">${places.map(([n, d, a]) => { const [x, y] = pos(d, a); return `<p class="rb-pl" style="left:${f(x + 12)}px;top:${f(y - 14)}px">${n}</p>`; }).join("")}<p class="rb-pl" style="left:${CX - 150}px;top:${CY - 12}px;width:126px;text-align:right;border-left:0;border-right:3px solid ${BZ}">ลันเทิร์น คอร์ต</p></div>`),
    s(6, "", "แผนชำระเงิน", `
<div style="left:60px;top:76px;width:760px"><h2 data-words>ผ่อนดาวน์ 20% แล้วค่อยโอน</h2><p data-animate>ห้องราคา 9.8 ล้านบาท บันไดแต่ละขั้นสูงตามยอดสะสมที่ชำระแล้ว</p></div>
<svg class="d rb-art rb-stair" style="left:40px;top:180px;width:1200px;height:470px" viewBox="40 180 1200 470" data-animate role="img" aria-label="${stairs.map((x) => `${x.t} ${x.v.toLocaleString("en-US")} บาท สะสม ${+x.pct.toFixed(1)} เปอร์เซ็นต์`).join(" ")}">${stairs.map((x, i) => `<rect x="${x.x}" y="${f(640 - x.h)}" width="${i === 3 ? 1220 - x.x : 292}" height="${f(x.h)}" fill="${i === 3 ? SL : ["#cbd5e1", "#94a3b8", "#64748b"][i]}"/><path d="M${x.x} ${f(640 - x.h)}h${i === 3 ? 1220 - x.x : 292}" stroke="${BZ}" stroke-width="3"/>`).join("")}<path d="M40 640H1240" stroke="${INK}" stroke-width="2"/></svg>
<div class="rb-abs" style="left:0;top:0;width:1280px;height:0">${stairs.map((x, i) => `<div class="rb-step${i === 3 ? " on" : ""}" data-animate style="position:absolute;left:${x.x + 12}px;top:${f(i === 3 ? 640 - x.h + 24 : 640 - x.h - 132)}px"><b>${x.v.toLocaleString("en-US")}</b><strong>${x.t}</strong>${x.d}<br>สะสม ${+x.pct.toFixed(1)}%</div>`).join("")}</div>`),
    s(7, "rb-dk", "ชั้นดาดฟ้า", `
<div style="left:44px;top:84px;width:360px"><p class="rb-k" data-animate>ROOFTOP · LEVEL 9</p><h2 data-words>ดาดฟ้าทั้งชั้น<br>เป็นของลูกบ้าน</h2></div>
<ol class="rb-deck" style="left:${f(P + 40)}px;top:70px;width:780px" data-animate>${deck.map(([t, d], i) => `<li><b>${i + 1}</b><strong>${t}</strong><span>${d}</span></li>`).join("")}</ol>
<svg class="d rb-art" style="left:40px;top:330px;width:1200px;height:310px" viewBox="0 0 1200 310" data-animate role="img" aria-label="ผังดาดฟ้า สระว่ายน้ำ ลานอาบแดด สวนลอยฟ้า ห้องรับรองกระจก และฟิตเนส เรียงจากซ้ายไปขวา"><rect width="1200" height="310" fill="${PAPER}" stroke="${SL}" stroke-width="8"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${i * 40} 8V302" stroke="#ece6da" stroke-width="2"/>`).join("")}<rect x="30" y="40" width="380" height="130" rx="6" fill="#7fb2e5"/>${[70, 100, 130].map((y) => `<path d="M50 ${y}q30 -8 60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#dbeafe" stroke-width="2"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<rect x="${40 + i * 62}" y="210" width="40" height="70" rx="6" fill="#e2d6c0"/>`).join("")}${Array.from({ length: 9 }, (_, i) => `<circle cx="${490 + (i % 3) * 70}" cy="${70 + Math.floor(i / 3) * 80}" r="${26 + (i % 2) * 6}" fill="${i % 2 ? "#4d7c3a" : "#6a9a4e"}"/>`).join("")}<rect x="720" y="40" width="250" height="230" fill="#dbe7f5" stroke="${BL}" stroke-width="3"/><rect x="760" y="110" width="170" height="80" rx="10" fill="#cbd5e1"/><rect x="1000" y="40" width="170" height="230" fill="#e2e8f0" stroke="${SL}" stroke-width="3"/>${[0, 1, 2].map((i) => `<rect x="1020" y="${60 + i * 68}" width="130" height="40" rx="6" fill="#94a3b8"/>`).join("")}</svg>
<div class="rb-mks" aria-hidden="true" style="left:40px;top:330px;width:1200px;height:0">${[[200, 92], [200, 232], [560, 135], [830, 62], [1070, 30]].map(([x, y], i) => `<span class="rb-mk" style="left:${x}px;top:${y}px">${i + 1}</span>`).join("")}</div>`),
    s(8, "rb-d3 rb-ky", "นัดชมห้อง", `
<div style="left:64px;top:150px;width:680px"><p class="rb-k" data-animate>SHOWROOM · BY APPOINTMENT</p><h2 data-words>รับกุญแจห้องตัวอย่าง<br>วันที่คุณสะดวก</h2>
<ul class="rb-list" data-animate style="max-width:560px"><li>ห้องตัวอย่างเปิดทุกวัน<b>10:00–19:00</b></li><li>นัดล่วงหน้าทาง LINE<b>@lanterncourt</b></li><li>โทร<b>02-000-0848</b></li></ul></div>
<svg class="d rb-art" style="left:${f(2 * P + 40)}px;top:110px;width:340px;height:480px" viewBox="0 0 340 480" data-animate aria-hidden="true"><circle cx="170" cy="120" r="78" fill="none" stroke="#d6b26a" stroke-width="26"/><circle cx="170" cy="120" r="30" fill="${SL}" stroke="#b8923f" stroke-width="3"/><rect x="157" y="196" width="26" height="230" fill="#d6b26a"/><path d="M183 330h40v24h-20v22h-20M183 390h30v22h-30" fill="#d6b26a"/><path d="M170 36q-80 -30 -120 40" fill="none" stroke="#a8907a" stroke-width="4"/><path d="M40 60l-24 90h80l-24 -90z" fill="#8a5a3a"/><circle cx="56" cy="76" r="6" fill="${SL}"/><text x="56" y="128" text-anchor="middle" font-family="Gilda Display,serif" font-size="24" fill="#f3e5cf">8B</text></svg>`),
  ].join("\n"),
};
