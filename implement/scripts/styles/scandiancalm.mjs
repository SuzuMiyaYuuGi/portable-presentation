// Scandinavian Calm: a room seen straight on. Wall above a floor line, one object off centre,
// a small text block at the lower left, and a patch of window light that drifts across the wall slide by slide.
import { shellCss, slide } from "./_shell.mjs";
const id = "scandiancalm", S = `[data-style="${id}"]`;
const WALL = "#e7ece7", FLOOR = "#d9ded5", LIGHT = "#f8faf4", K = "#25302d", M = "#4d5c57", SAGE = "#52796f", SLATE = "#2f4858", OAK = "#c39b6b", WAL = "#7a5a3c", PAPER = "#fbfcf8";
const N = 8;
const s = (n, section, body) => slide({ cls: "sc", brand: "NORDIC ROOM · ตัวอย่าง", section, foot: "ห้อง 704 · แผนปรับห้อง 2570 · ข้อมูลสมมติ", n, total: N }, room(n) + body, n === 1);

// window light: four panes with mullion shadows, slanted like low sun; it moves right to left through the deck
const room = (n) => {
  const lx = 1000 - (n - 1) * 124, top = 64, H = 300, W = 236, slant = 74, g = 12;
  const sh = (y) => ((y - top) / H) * slant;
  let p = "";
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    const y0 = top + r * (H + g) / 2, y1 = y0 + (H - g) / 2, a = lx + c * (W + g) / 2, b = a + (W - g) / 2;
    p += `<path d="M${(a + sh(y0)).toFixed(1)} ${y0}H${(b + sh(y0)).toFixed(1)}L${(b + sh(y1)).toFixed(1)} ${y1}H${(a + sh(y1)).toFixed(1)}z"/>`;
  }
  return `<svg class="d sc-room" viewBox="0 0 1280 672" aria-hidden="true"><g fill="${LIGHT}">${p}</g></svg>`;
};

// slide 4: oak, wool and plaster as slabs rising from the floor; height = square metres used (10px per m²)
const mats = [["ปูนฉาบขาวนวล", 32, "ผนังและเพดานห้องนั่งเล่น", "#f3f0e8", "#e3ddd0"], ["ไม้โอ๊กลายตรง", 18, "พื้นห้องนั่งเล่นและห้องนอน", OAK, "#d8b689"], ["ผ้าวูลสีเทาเขียว", 6, "ม่านสองชั้นและเบาะนั่ง", "#7d8f86", "#93a39b"]];
const slabs = mats.map(([, m, , face, topc], i) => {
  const x = 40 + i * 200, w = 150, h = m * 10, y = 460 - h, d = 22;
  let tex = "";
  if (i === 0) for (let k = 0; k < 120; k++) tex += `<circle cx="${x + 6 + (k * 53) % (w - 12)}" cy="${y + 8 + (k * 97) % (h - 14)}" r="1.4"/>`;
  if (i === 1) for (let k = 0; k < 9; k++) { const gx = x + 10 + k * 16; tex += `<path d="M${gx} ${y + 4}Q${gx + 7} ${y + h * .35} ${gx + 1} ${y + h * .6}T${gx + 2} ${y + h - 2}"/>`; }
  if (i === 2) for (let r = 0; r < h / 12 - 1; r++) for (let c = 0; c < 9; c++) tex += `<path d="M${x + 10 + c * 15} ${y + 10 + r * 12}l4 4 4-4"/>`;
  const st = i === 1 ? `fill="none" stroke="#9c7650" stroke-width="1.4"` : i === 0 ? `fill="#b9b2a2"` : `fill="none" stroke="#5f716a" stroke-width="1.6"`;
  return `<path d="M${x} ${y}l${d} -${d * .6}h${w}l-${d} ${d * .6}z" fill="${topc}"/><path d="M${x + w} ${y}l${d} -${d * .6}V${460 - d * .6}l-${d} ${d * .6}z" fill="${i === 1 ? "#a98150" : i === 0 ? "#d6d0c2" : "#62756c"}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${face}"/><g ${st}>${tex}</g>`;
}).join("");

// slide 3: one day of light in the east-facing room, hours placed on a 24h band
const pct = (h) => ((h / 24) * 100).toFixed(3) + "%";
const events = [[6.67, 10.5, "แดดตรงเข้าห้อง", "06:40–10:30", 0], [7, 8, "อาหารเช้าริมหน้าต่าง", "07:00–08:00", 1], [18.08, 18.08, "พระอาทิตย์ตก เปิดโคม 2700K", "18:05", 0], [19, 21.5, "อ่านหนังสือบนโซฟา", "19:00–21:30", 1], [22.5, 22.5, "ปิดม่านทึบ", "22:30", 2]];

// slide 7: one wall, drawn before and after (same window, same floor line)
const books = Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, k) => { const x = 36 + k * 10, hh = 22 + ((k * 7 + r * 3) % 9); return `<path d="M${x} ${62 + r * 38}v-${hh}"/>`; }).join("")).join("");
const before = `<path d="M10 215H770"/><rect x="300" y="30" width="140" height="120"/><path d="M370 30v120M300 90h140"/><path d="M280 18q8 20 0 40t0 40 0 40 0 40 0 37M460 18q-8 20 0 40t0 40 0 40 0 40 0 37" stroke-width="7" stroke="#8a978f"/><rect x="28" y="20" width="122" height="195"/><path d="M28 62h122M28 100h122M28 138h122M28 176h122"/>${books}<rect x="40" y="2" width="34" height="18"/><rect x="80" y="6" width="26" height="14"/><path d="M182 215v-70q0-12 12-12h232q12 0 12 12v70M170 215v-40h280v40"/><circle cx="215" cy="160" r="14"/><circle cx="246" cy="162" r="12"/><circle cx="400" cy="160" r="14"/><circle cx="372" cy="164" r="11"/><rect x="480" y="160" width="170" height="55"/><path d="M565 160v55"/><rect x="505" y="92" width="120" height="64"/><rect x="672" y="150" width="54" height="65"/><rect x="680" y="110" width="40" height="40"/><rect x="726" y="170" width="38" height="45"/><path d="M690 110l10-28 10 28"/>`;
const holes = Array.from({ length: 30 }, (_, i) => `<circle cx="${486 + (i % 6) * 24}" cy="${52 + Math.floor(i / 6) * 22}" r="1.6"/>`).join("");
const after = `<path d="M10 215H770"/><rect x="300" y="30" width="140" height="120"/><path d="M370 30v120M300 90h140"/><path d="M292 22h156" stroke-width="3"/><path d="M296 24v130M444 24v130" stroke="#8a978f"/><path d="M180 215v-12M412 215v-12M172 203v-34q0-8 8-8h232q8 0 8 8v34z"/><rect x="474" y="40" width="148" height="104"/>${holes}<path d="M486 92h70M570 70h40" stroke-width="3"/><path d="M690 215v-150M690 65q-26 2-30 24h60q-4-22-30-24" /><path d="M670 215h40"/><path d="M60 215l6-34h28l6 34M80 181q-24-40-6-70M80 181q20-30 34-56M80 181q-2-44 8-74"/><ellipse cx="300" cy="215" rx="150" ry="6" stroke-dasharray="4 6"/>`;

export default {
  id, name: "Scandinavian Calm", category: "lifestyle", register: "luxury", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Anuphan:wght@400;500;600&display=swap",
  icons: [["armchair", "light"]],
  routing: {
    useWhen: "แผนตกแต่งบ้าน คอนโด สตูดิโอเฟอร์นิเจอร์ งานไลฟ์สไตล์ที่ต้องการความสงบและแสงธรรมชาติ",
    fonts: "DM Sans EN · Anuphan TH",
    grammar: "ผนังกับพื้นหนึ่งเส้น วัตถุชิ้นเดียววางเยื้องขวา ข้อความก้อนเล็กมุมล่างซ้าย แสงหน้าต่างเลื่อนข้ามผนังทีละหน้า",
    avoid: "การ์ดเรียงแถว สีจัด และหน้าที่มีวัตถุหลายชิ้นแย่งกัน",
  },
  css: shellCss(id, { a1: SAGE, a2: SLATE, a3: "#cad2c5", bg0: WALL, bg1: PAPER, ink: K, muted: M, line: "rgba(37,48,45,.18)", soft: "#dce7df" },
    { display: '"DM Sans","Anuphan",sans-serif', stage: 672, sans: '"Anuphan","DM Sans",sans-serif' }) + String.raw`
@media(min-width:721px){${S} .slide{background:linear-gradient(${WALL} 0 519px,#bfc7bd 519px 521px,${FLOOR} 521px)}}
html${S}${S} .header{left:64px;top:30px;padding:0;background:none}
${S} .header .mark{width:30px;height:30px;min-width:30px;color:${SLATE}}
${S} .brand-text strong{font:700 13px/1.4 "DM Sans",var(--sans);letter-spacing:.12em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} h1{font-size:52px;font-weight:500;line-height:1.36}
${S} h2{font-size:34px;font-weight:500;line-height:1.4}
${S} h3{font-size:18px;font-weight:600;font-family:var(--sans)}
${S} p{font-size:17px;color:${M}}
${S} .sc-room{left:0;top:0;width:1280px;height:672px}
${S} .sc-tx{left:64px;top:548px;width:460px}
${S} .sc-tx h2+p{margin-top:10px}
${S} .sc-k{font:500 13px/1.5 "DM Sans",var(--sans);letter-spacing:.14em;color:${SAGE};margin-bottom:6px}
@keyframes scIn{from{opacity:0}to{opacity:1;transform:none;filter:none}}
@keyframes scDrift{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:scIn;animation-duration:1.1s}
${S} .slide.active .sc-tx[data-animate]{animation-name:scDrift}

/* 1 · chair in the light */
${S} .sc-chair{left:760px;top:84px;width:330px;height:440px}
${S} .c1{left:64px;top:214px;width:520px}
${S} .c1 p{margin-top:12px;max-width:430px}
/* 2 · three words on one baseline */
${S} .sc-words{left:96px;top:214px;width:1088px;display:flex;justify-content:space-between;align-items:baseline}
${S} .sc-words div{width:250px}
${S} .sc-words b{display:block;font:500 112px/1.34 var(--display);color:${K}}
${S} .sc-words span{display:block;margin-top:6px;font-size:16px;color:${M};border-top:1px solid ${K};padding-top:10px}
/* 3 · 24 hour light band */
${S} .sc-day{left:96px;top:120px;width:1088px;height:300px}
${S} .sc-band{position:absolute;left:0;right:0;top:40px;height:56px;background:linear-gradient(90deg,${SLATE} 0,${SLATE} 25.5%,#c9d6cf 27.8%,${PAPER} 44%,${PAPER} 62%,#c9d6cf 74.5%,${SLATE} 76.8%,${SLATE})}
${S} .sc-tick{position:absolute;top:0;transform:translateX(-50%);font:500 14px/1.4 "DM Sans","Anuphan",sans-serif;color:${M}}
${S} .sc-tick::after{content:"";position:absolute;left:50%;top:24px;height:72px;border-left:1px solid rgba(37,48,45,.35)}
${S} .sc-ev{position:absolute;top:122px;padding-top:12px;border-top:4px solid ${SAGE};min-width:4px}
${S} .sc-ev.r1{top:206px;border-color:${SLATE}}
${S} .sc-ev.sc-pt{border-top:0;border-left:2px solid ${K};padding:0 0 0 10px;height:66px}
${S} .sc-ev.r2.sc-pt{top:290px;border-left-color:${SLATE}}
${S} .sc-ev b{display:block;font:500 14px/1.4 "DM Sans","Anuphan",sans-serif;color:${M};white-space:nowrap}
${S} .sc-ev span{display:block;font-size:17px;line-height:1.45;white-space:nowrap}
/* 4 · peg-board */
${S} .sc-peg{left:560px;top:56px;width:640px;height:440px}
${S} .sc-peg>svg{position:absolute;inset:0;width:100%;height:100%}
${S} .sc-mod{position:absolute;padding:12px 14px;font-size:15px;line-height:1.45}
${S} .sc-mod b{display:block;font-size:17px;font-weight:600}
${S} .sc-shelf{border-bottom:12px solid ${OAK};padding:0 6px 8px}
${S} .sc-box{background:#cad2c5;border-radius:4px}
${S} .sc-box.w{background:${PAPER}}
${S} .sc-box.s{background:${SLATE};color:#fff}
${S} .sc-hooks{padding-top:30px;background:radial-gradient(circle at 50% 10px,${WAL} 0 5px,transparent 6px) 0 0/calc(100% / 6) 40px repeat-x}
/* 5 · material slabs */
${S} .sc-slabs{left:600px;top:60px;width:620px;height:460px}
${S} .sc-lab{width:170px}
${S} .sc-lab b{display:block;font:500 34px/1.3 "DM Sans","Anuphan",sans-serif}
${S} .sc-lab b small{font-size:16px;margin-left:4px}
${S} .sc-lab span{display:block;font-size:15px;line-height:1.45;color:${M}}
${S} .sc-lab h3{font-size:17px}
/* 6 · checklist on a hanging roll */
${S} .sc-roll{left:808px;top:0;width:380px;height:510px}
${S} .sc-list{left:868px;top:64px;width:268px;list-style:none;margin:0;padding:0}
${S} .sc-list li{position:relative;padding:9px 0 9px 34px;border-bottom:1px solid rgba(37,48,45,.14);font-size:16px;line-height:1.45}
${S} .sc-list li::before{content:"";position:absolute;left:0;top:12px;width:18px;height:18px;border:1.5px solid ${K};border-radius:3px}
${S} .sc-list li.ok::after{content:"";position:absolute;left:6px;top:13px;width:6px;height:11px;border:solid ${SAGE};border-width:0 2.5px 2.5px 0;transform:rotate(40deg)}
${S} .sc-list li.ok{color:${M}}
${S} .sc-list li.sc-hd::before{display:none}${S} .sc-list li.sc-hd{padding-left:0}
${S} .sc-list small{display:block;font:500 13px/1.5 "DM Sans",var(--sans);letter-spacing:.1em;color:${SLATE};padding-bottom:6px}
/* 7 · before and after */
${S} .sc-ba{left:470px;width:760px;height:250px;background:${PAPER};padding:0}
${S} .sc-ba svg{position:absolute;inset:0;width:100%;height:100%}
${S} .sc-ba p{position:absolute;left:18px;top:12px;font-size:15px;color:${K};background:${PAPER};padding:0 6px}
${S} .sc-ba p b{font-weight:600}
/* 8 · one mug */
${S} .sc-mug{left:720px;top:118px;width:360px;height:400px}
${S} .sc-steam{animation:scSteam 5s ease-in-out infinite}
@keyframes scSteam{0%,100%{opacity:.25;transform:translateY(6px)}50%{opacity:.7;transform:none}}

@media(max-width:720px){
  ${S} .sc-room{display:none}
  ${S} h1{font-size:38px}${S} h2{font-size:28px}
  ${S} .content>.sc-tx,${S} .content>.c1{order:-1}
  ${S} .sc-chair{height:300px}${S} .sc-mug{height:260px}
  ${S} .sc-words{flex-direction:column;gap:18px}${S} .sc-words div{width:auto}${S} .sc-words b{font-size:64px}
  ${S} .sc-day{height:auto}
  ${S} .sc-band{position:relative;top:0;height:40px;margin-top:32px}
  ${S} .sc-tick{top:14px;font-size:13px}${S} .sc-tick::after{display:none}
  ${S} .sc-ev,${S} .sc-ev.r1,${S} .sc-ev.sc-pt,${S} .sc-ev.r2.sc-pt{position:relative;left:auto!important;width:auto!important;top:auto;height:auto;margin-top:12px;border:0;border-left:4px solid ${SAGE};padding:2px 0 2px 12px}
  ${S} .sc-ev span{white-space:normal}
  ${S} .sc-peg{height:auto;background:#e6d8bd;margin:0 16px;padding:16px!important}
  ${S} .sc-peg>svg{display:none}
  ${S} .sc-mod{position:relative;inset:auto!important;width:auto!important;height:auto!important;margin-bottom:12px}
  ${S} .sc-slabs{height:300px}
  ${S} .sc-lab{width:auto}
  ${S} .sc-roll{display:none}
  ${S} .sc-list{background:${PAPER};margin:0 16px;padding:12px 18px!important}
  ${S} .sc-ba{height:auto;margin:0 16px 12px;padding:44px 0 0!important}
  ${S} .sc-ba svg{position:relative;height:150px}
}
`,
  slides: [
    s(1, "แผนปรับห้อง", `
<svg class="d sc-chair" data-animate viewBox="0 0 330 440" role="img" aria-label="เก้าอี้ไม้หนึ่งตัววางในแสงหน้าต่าง"><ellipse cx="160" cy="434" rx="170" ry="7" fill="#c6ccc2"/><g stroke="${WAL}" stroke-linecap="round" fill="none"><path d="M66 432 52 206Q46 120 24 14" stroke-width="13"/><path d="M268 432l-6-222" stroke-width="13"/><path d="M58 372h206" stroke-width="7"/><path d="M50 222h214" stroke-width="10"/><path d="M26 30q9 40 14 92" stroke-width="30"/></g><rect x="34" y="196" width="250" height="16" rx="4" fill="${WAL}"/><rect x="48" y="178" width="226" height="20" rx="10" fill="${SAGE}"/></svg>
<div class="c1 sc-tx" data-animate><p class="sc-k">ROOM 704 · 46 ตร.ม.</p><h1 data-words>ห้องที่เบาลง<br>ครึ่งหนึ่ง</h1><p>ปรับคอนโดของคุณอรพินภายในหกสัปดาห์ เริ่ม 11 มกราคม ส่งมอบ 19 กุมภาพันธ์ 2570</p></div>`),
    s(2, "หลักคิด", `
<div class="sc-words" data-animate><div><b>แสง</b><span>ไม่บังหน้าต่างแม้แต่ครึ่งบาน</span></div><div><b>ไม้</b><span>สีเดียวทั้งห้อง ลายไม้ตรง</span></div><div><b>ว่าง</b><span>พื้นโล่งอย่างน้อยหนึ่งในสาม</span></div></div>
<div class="sc-tx" data-animate><h2>สามคำ ใช้ตัดสินของทุกชิ้น</h2></div>`),
    s(3, "แสงหนึ่งวัน", `
<div class="sc-day" data-animate role="img" aria-label="แถบแสง 24 ชั่วโมง แดดตรงเข้าห้อง 06:40 ถึง 10:30 พระอาทิตย์ตก 18:05 เปิดโคม 2700K อ่านหนังสือ 19:00 ถึง 21:30 ปิดม่าน 22:30">
<div class="sc-band"></div>${[0, 6, 12, 18, 24].map((h) => `<span class="sc-tick" aria-hidden="true" style="left:${pct(h)}">${String(h).padStart(2, "0")}:00</span>`).join("")}
${events.map(([a, b, t, tm, r]) => `<div class="sc-ev${r ? " r" + r : ""}${a === b ? " sc-pt" : ""}" style="left:${pct(a)};width:${a === b ? "auto" : `calc(${pct(b)} - ${pct(a)})`}"><b>${tm}</b><span>${t}</span></div>`).join("")}
</div>
<div class="sc-tx" data-animate><h2>แดดตรงมาแค่ช่วงเช้า</h2><p>หน้าต่างหันทิศตะวันออก หลังสิบโมงครึ่งห้องใช้แสงสะท้อนจากผนังขาว</p></div>`),
    s(4, "ผนังเพกบอร์ด", `
<div class="sc-peg" data-animate><svg viewBox="0 0 640 440" aria-hidden="true"><rect width="640" height="440" rx="6" fill="#e6d8bd"/><g fill="#b8a47f">${Array.from({ length: 176 }, (_, i) => [i % 16, Math.floor(i / 16)]).filter(([c, r]) => !((r === 1 || r === 5) && c > 0 && c < 7)).map(([c, r]) => `<circle cx="${20 + c * 40}" cy="${20 + r * 40}" r="3.5"/>`).join("")}</g></svg>
<div class="sc-mod sc-shelf" style="left:40px;top:44px;width:280px"><b>ชั้นไม้แอช 3 แผ่น</b>รับน้ำหนักแผ่นละ 12 กก.</div>
<div class="sc-mod sc-box" style="left:360px;top:40px;width:240px;height:160px"><b>กล่องผ้าใบ 2 ใบ</b>เก็บสายชาร์จ รีโมต และแว่นกันแดดไว้ในที่เดียว</div>
<div class="sc-mod sc-hooks" style="left:40px;top:160px;width:280px"><b>ตะขอ 6 ตัว</b>เลื่อนได้ทีละ 4 ซม. ตามระยะรู</div>
<div class="sc-mod sc-box w" style="left:360px;top:240px;width:240px;height:120px"><b>โคมหนีบ 2700K</b>ส่องเฉพาะมุมอ่านหนังสือ</div>
<div class="sc-mod sc-box s" style="left:40px;top:280px;width:280px;height:120px"><b>ถอดออกได้ใน 10 นาที</b>ไม่ต้องเจาะผนังใหม่เมื่อย้ายห้อง</div>
</div>
<div class="sc-tx" data-animate><h2>ผนังเดียว เก็บของทั้งห้อง</h2><p>แผ่น 160 × 110 ซม. รูทุก 4 ซม. โมดูลย้ายตำแหน่งได้เอง</p></div>`),
    s(5, "วัสดุ", `
<svg class="d sc-slabs" data-animate viewBox="0 0 620 460" role="img" aria-label="วัสดุสามชนิด ความสูงตามพื้นที่ใช้งาน ปูนฉาบ 32 ตารางเมตร ไม้โอ๊ก 18 ตารางเมตร ผ้าวูล 6 ตารางเมตร">${slabs}</svg>
${mats.map(([t, m, u], i) => `<div class="sc-lab" data-animate style="left:${640 + i * 200}px;top:${520 - m * 10 - 13 - 112}px"><b>${m}<small>ตร.ม.</small></b><h3>${t}</h3><span>${u}</span></div>`).join("")}
<div class="sc-tx" data-animate><h2>สามวัสดุ ใช้ซ้ำทั้งห้อง</h2><p>สีและผิวสัมผัสน้อยลง สายตาจึงพักได้ทุกมุม</p></div>`),
    s(6, "ขั้นตอน", `
<svg class="d sc-roll" viewBox="0 0 380 510" aria-hidden="true"><path d="M70 0v24M310 0v24" stroke="${M}" stroke-width="2"/><rect x="40" y="26" width="300" height="456" fill="${PAPER}"/><path d="M40 26h300v456H40z" fill="none" stroke="#c9cfc6"/><rect x="34" y="470" width="312" height="30" rx="15" fill="#eef0ea" stroke="#c9cfc6"/><rect x="14" y="16" width="352" height="16" rx="8" fill="${OAK}"/></svg>
<ul class="sc-list" data-animate><li class="sc-hd"><small>6 สัปดาห์ · 2570</small></li><li class="ok">รื้อชั้นเดิม ทาสีผนัง · 11 ม.ค.</li><li class="ok">ปูพื้นไม้โอ๊ก · 18 ม.ค.</li><li>ติดเพกบอร์ดและโคมหนีบ · 25 ม.ค.</li><li>แขวนม่านวูลสองชั้น · 1 ก.พ.</li><li>วางโซฟาและโคมตั้งพื้น · 8 ก.พ.</li><li>ตรวจรับและส่งมอบ · 19 ก.พ.</li></ul>
<div class="sc-tx" data-animate><h2>สองงานเสร็จแล้ว</h2><p>ช่างเข้าวันจันทร์ถึงศุกร์ 9:00–17:00 เสียงดังไม่เกินบ่ายสามโมง</p></div>`),
    s(7, "ก่อนและหลัง", `
<div class="sc-ba" style="top:10px" data-animate><svg viewBox="0 -36 780 268" preserveAspectRatio="xMidYMid meet" role="img" aria-label="ผนังเดิม มีตู้หนังสือสูง ม่านหนา ทีวี และกล่องซ้อน"><g fill="none" stroke="${K}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${before}</g></svg><p><b>ก่อน</b> · ของบนผนังนี้ 41 ชิ้น</p></div>
<div class="sc-ba" style="top:270px" data-animate><svg viewBox="0 -36 780 268" preserveAspectRatio="xMidYMid meet" role="img" aria-label="ผนังใหม่ มีโซฟาเตี้ย เพกบอร์ด โคมตั้งพื้น และต้นไม้หนึ่งต้น"><g fill="none" stroke="${K}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${after}</g></svg><p><b>หลัง</b> · เหลือ 12 ชิ้น</p></div>
<div class="sc-tx" style="width:420px" data-animate><h2>ผนังเดียวกัน ของน้อยลงสามเท่า</h2><p>ของ 41 ชิ้นย้ายไปห้องเก็บของและบริจาค 29 ชิ้น</p></div>`),
    s(8, "นัดดูห้อง", `
<svg class="d sc-mug" data-animate viewBox="0 0 360 400" role="img" aria-label="แก้วกาแฟหนึ่งใบบนหิ้งไม้"><g class="sc-steam" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round" opacity=".5"><path d="M120 120q-18-26 0-50t0-50"/><path d="M165 112q-18-26 0-50t0-50"/><path d="M210 120q-18-26 0-50t0-50"/></g><path d="M262 196c66 0 66 110 0 104" fill="none" stroke="${SLATE}" stroke-width="22"/><path d="M66 160h208v150q0 50-50 50H116q-50 0-50-50z" fill="${SLATE}"/><ellipse cx="170" cy="160" rx="104" ry="18" fill="#3d5a6b"/><ellipse cx="170" cy="162" rx="90" ry="12" fill="#6b4a33"/><rect x="0" y="360" width="360" height="16" rx="3" fill="${OAK}"/></svg>
<div class="sc-tx" style="top:528px;width:640px" data-animate><h2>แก้วแรกในห้องใหม่<br>วันเสาร์ 20 กุมภาพันธ์ 2570</h2><p>นัดดูห้องจริงได้ 10:00–16:00 · โทร 02 000 0704</p></div>`),
  ].join("\n"),
};
