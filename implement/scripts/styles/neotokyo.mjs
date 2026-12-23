// Neo Tokyo: street signage at night. Vertical sign boards of different heights hang from the top edge,
// Latin and numbers run vertically on them, Thai stays horizontal. Every slide is a piece of the street.
import { shellCss, slide } from "./_shell.mjs";
const id = "neotokyo", S = `[data-style="${id}"]`;
const BG = "#101820", BG1 = "#16232d", INK = "#f1f5f9", MU = "#a6b7c3", RED = "#ff3b30", CY = "#00d4ff", AM = "#ffb000", PK = "#ff5fa8", GR = "#39e58c";
const N = 8, H = 672;
const f = (v) => (+v).toFixed(1);
const signs = (list) => list.map(([x, h, t, c]) => `<i class="nt-sign" aria-hidden="true" style="left:${x}px;height:${h}px;--c:${c}">${t}</i>`).join("");
const s = (n, section, sg, body) => slide({ cls: "nt", brand: "KAIRO DISTRICT · ตัวอย่าง", section, foot: "คืนเดินย่านไคโระ 18–27 มิ.ย. 2570 · ข้อมูลสมมติ", n, total: N }, signs(sg) + body, n === 1);

// cover: one-point street perspective; blade signs face the viewer, so they are plain rectangles that shrink with depth
const VX = 640, VY = 300, F = 420;
const P = (X, Y, Z) => `${f(VX + (X * F) / Z)} ${f(VY + (Y * F) / Z)}`;
const street = (() => {
  let o = `<rect width="1280" height="${H}" fill="#0b1016"/><path d="M${P(-7, -16, .9)}L${P(-7, -16, 90)}L${P(-7, 3, 90)}L${P(-7, 3, .9)}Z" fill="#141f28"/><path d="M${P(7, -16, .9)}L${P(7, -16, 90)}L${P(7, 3, 90)}L${P(7, 3, .9)}Z" fill="#111b23"/><path d="M${P(-7, 3, .9)}L${P(-7, 3, 90)}L${P(7, 3, 90)}L${P(7, 3, .9)}Z" fill="#0d151c"/>`;
  for (const side of [-7, 7]) for (let z = 2.4, k = 0; z < 40; z *= 1.16, k++) for (let r = 0; r < 4; r++) {
    if ((k * 7 + r * 3 + (side > 0 ? 2 : 0)) % 5 > 1) continue;
    const y0 = -13 + r * 3.1, y1 = y0 + 1.6, z1 = z * 1.08;
    o += `<path d="M${P(side, y0, z)}L${P(side, y0, z1)}L${P(side, y1, z1)}L${P(side, y1, z)}Z" fill="${r % 2 ? "#2b3b47" : "#3a3326"}"/>`;
  }
  const bl = [[-1, 4.6, -5.5, -0.8, "BAR", RED], [1, 5.4, -6, -1.6, "HOTEL", CY], [-1, 7, -6.5, -2, "RAMEN", AM], [1, 9, -5, -1, "24H", GR], [-1, 12, -6, -2.6, "KTV", PK], [1, 16, -6, -2, "CAFE", AM], [-1, 22, -5.6, -2, "GAME", CY], [1, 30, -5, -1.6, "NOODLE", RED]];
  for (const [sd, z, y0, y1, t, c] of [...bl].reverse()) {
    const xa = VX + (sd * 6.9 * F) / z, xb = VX + (sd * 5.1 * F) / z, ya = VY + (y0 * F) / z, yb = VY + (y1 * F) / z, w = Math.abs(xb - xa), x = Math.min(xa, xb), lh = (yb - ya) / t.length;
    const fs = Math.min(w * 0.62, lh * 0.82);
    o += `<rect x="${f(x)}" y="${f(ya)}" width="${f(w)}" height="${f(yb - ya)}" fill="#0a0f14" stroke="${c}" stroke-width="${f(Math.max(1.2, 9 / z))}"/>`;
    o += `<g fill="${c}" font-family="Rajdhani,sans-serif" font-weight="700" font-size="${f(fs)}" text-anchor="middle">${[...t].map((ch, i) => `<text x="${f(x + w / 2)}" y="${f(ya + lh * (i + 0.78))}">${ch}</text>`).join("")}</g>`;
  }
  for (let i = 0; i < 9; i++) o += `<path d="M${P(-5.5 + i * 1.4, 3, 2.1)}L${P(-4.8 + i * 1.4, 3, 2.1)}L${P(-4.8 + i * 1.4, 3, 2.6)}L${P(-5.5 + i * 1.4, 3, 2.6)}Z" fill="#e8edf1" opacity=".85"/>`;
  return o;
})();

// metro map: four lines, three meet at Kairo Central
const ML = [[RED, "M240 360H1120"], [CY, "M520 170L700 350V630"], [AM, "M980 90L700 370L530 540H300"], [GR, "M380 610H1080"]];
const stn = [[340, 360, "ท่าเรือเก่า", 0, 18], [520, 360, "สะพานเหล็ก", 0, 18], [900, 360, "โรงสีเก่า", 0, 18], [1080, 360, "ปลายฟ้า", 0, 18], [600, 250, "ตลาดเช้า", 1, 0], [860, 210, "หอนาฬิกา", 1, 0], [400, 540, "สวนลอย", 0, -48], [880, 610, "ริมคลอง", 0, 18]];

// vending machine: 3 × 4 slots, the drawing and the HTML labels share one grid
const VM = [["บัตรเดินย่าน 1 คืน", 120, "card"], ["บัตร 3 คืน", 300, "card"], ["ร่มใส", 89, "umb"], ["เสื้อกันฝน", 59, "coat"], ["น้ำเปล่า", 15, "bottle"], ["ชาเย็น", 25, "can"], ["แผนที่พับ", 20, "map"], ["ไฟสวมข้อมือ", 49, "band"], ["แบตสำรองให้เช่า", 39, "bat"], ["ถุงกันน้ำ", 29, "bag"], ["ยาดมสมุนไพร", 35, "tube"], ["สติกเกอร์ย่าน", 10, "star"]];
const ico = (k, x, y, c) => ({
  card: `<rect x="${x - 26}" y="${y - 16}" width="52" height="34" rx="4" fill="${c}"/><rect x="${x - 18}" y="${y - 8}" width="14" height="10" fill="#0a0f14"/>`,
  umb: `<path d="M${x - 30} ${y + 2}a30 26 0 0 1 60 0z" fill="${c}"/><path d="M${x} ${y + 2}v18q0 6-6 6" fill="none" stroke="${c}" stroke-width="3"/>`,
  coat: `<path d="M${x - 14} ${y - 20}h28l14 44h-56z" fill="${c}"/><path d="M${x} ${y - 20}v44" stroke="#0a0f14" stroke-width="2"/>`,
  bottle: `<path d="M${x - 5} ${y - 26}h10v8l7 8v34h-24v-34l7-8z" fill="${c}"/>`,
  can: `<rect x="${x - 13}" y="${y - 22}" width="26" height="46" rx="5" fill="${c}"/><path d="M${x - 13} ${y - 10}h26" stroke="#0a0f14" stroke-width="2"/>`,
  map: `<path d="M${x - 30} ${y - 16}l20 6 20-6 20 6v34l-20-6-20 6-20-6z" fill="${c}"/>`,
  band: `<circle cx="${x}" cy="${y + 2}" r="20" fill="none" stroke="${c}" stroke-width="8"/>`,
  bat: `<rect x="${x - 14}" y="${y - 22}" width="28" height="46" rx="4" fill="${c}"/><path d="M${x + 2} ${y - 12}l-8 14h10l-8 14" fill="none" stroke="#0a0f14" stroke-width="3"/>`,
  bag: `<path d="M${x - 22} ${y - 12}h44l-4 38h-36z" fill="${c}"/><path d="M${x - 10} ${y - 12}q10-18 20 0" fill="none" stroke="${c}" stroke-width="3"/>`,
  tube: `<rect x="${x - 7}" y="${y - 24}" width="14" height="48" rx="7" fill="${c}"/>`,
  star: `<path d="M${x} ${y - 24}l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="${c}"/>`,
})[k];
const vmCols = [RED, CY, AM, GR, PK, "#e8edf1"];
const vend = `<rect x="0" y="0" width="520" height="640" rx="18" fill="#c8261e"/><rect x="0" y="0" width="520" height="70" rx="18" fill="#e23a2f"/><rect x="34" y="84" width="452" height="488" rx="6" fill="#0a0f14"/>`
  + VM.map(([, , k], i) => { const cx = 40 + (i % 3) * 148 + 74, cy = 90 + Math.floor(i / 3) * 120 + 36; return `<rect x="${cx - 66}" y="${cy - 30}" width="132" height="64" rx="4" fill="#151f28"/>${ico(k, cx, cy, vmCols[i % 6])}`; }).join("")
  + `<rect x="150" y="590" width="220" height="36" rx="6" fill="#0a0f14"/><rect x="420" y="586" width="44" height="12" rx="4" fill="#0a0f14"/>`;

// building section: one floor per row, neon colour per floor
const FL = [["6F", "ดาดฟ้าชมเมือง", "19:00–01:00", CY], ["5F", "คาราโอเกะห้องเล็ก", "20:00–02:00", PK], ["4F", "ร้านแผ่นเสียง", "18:00–24:00", AM], ["3F", "ร้านบะหมี่ 12 ที่นั่ง", "18:00–23:30", RED], ["2F", "เสื้อผ้ามือสอง", "18:00–23:00", GR], ["1F", "ร้านสะดวกซื้อ", "24 ชั่วโมง", "#e8edf1"], ["B1", "ห้องเกมตู้", "17:00–01:00", CY]];

// umbrella crowd: one umbrella = 500 people passing in that hour
const crowd = [["18:00", 1500], ["19:00", 3000], ["20:00", 4500], ["21:00", 6000], ["22:00", 5000], ["23:00", 3500], ["24:00", 1500]];
const umb = (x, y, c) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="19" fill="${c}" fill-opacity=".85"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 0L${f(19 * Math.cos(i * Math.PI / 4))} ${f(19 * Math.sin(i * Math.PI / 4))}"/>`).join("")}<circle r="3" fill="#0a0f14"/></g>`;
const umbs = crowd.map(([, v], i) => Array.from({ length: v / 500 }, (_, k) => umb(200 + i * 148 + ((k * 7) % 3 - 1) * 7, 590 - k * 38, [RED, CY, AM, PK][(i + k) % 4])).join("")).join("");

const bars = Array.from({ length: 70 }, (_, i) => { const w = [2, 1, 3, 1, 2, 4, 1][(i * 5) % 7]; return w; });
let bx = 0; const barcode = bars.map((w, i) => { const r = i % 2 ? "" : `<rect x="${bx}" y="0" width="${w}" height="44"/>`; bx += w + 1; return r; }).join("");

export default {
  id, name: "Neo Tokyo", category: "culture", register: "storytelling", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap",
  icons: [["train-simple", "bold"]],
  routing: {
    useWhen: "เทศกาลกลางคืน ย่านการค้า แผนเดินทาง งานเมืองและไลฟ์สไตล์ที่ต้องการพลังแสงนีออน",
    fonts: "Rajdhani EN · IBM Plex Sans Thai TH",
    grammar: "ป้ายแนวตั้งห้อยจากขอบบนสูงไม่เท่ากัน ถนนกลางคืนแบบจุดลับตา แผนที่รถไฟ ป้ายไฟ LED ตู้กดสินค้า ทางม้าลาย และใบเสร็จ",
    avoid: "พื้นสว่าง การ์ดเรียงแถว และข้อความไทยแนวตั้ง",
  },
  css: shellCss(id, { a1: RED, a2: BG, a3: CY, bg0: BG, bg1: BG1, ink: INK, muted: MU, line: "rgba(0,212,255,.28)", soft: "#20343f" },
    { display: '"Rajdhani","IBM Plex Sans Thai",sans-serif', stage: H, sans: '"IBM Plex Sans Thai",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:auto;bottom:0;height:48px;padding:0;background:none}
${S} .header .mark{width:30px;height:30px;min-width:30px;background:${RED};color:#fff;border-radius:0}
${S} .brand-text strong{font:700 15px/1.3 "Rajdhani",var(--sans);letter-spacing:.14em}
${S} .brand-text span{font-size:13px}
${S} h1{font:700 64px/1.34 var(--sans)}
${S} h2{font:700 34px/1.4 var(--sans)}
${S} h3{font:600 18px/1.45 var(--sans)}
${S} p{font-size:17px;color:${MU}}
${S} .nt-en{font:700 15px/1.3 "Rajdhani","IBM Plex Sans Thai",sans-serif;letter-spacing:.24em;color:${CY};margin-bottom:6px}
${S} .nt-sign{display:block;top:0;width:46px;padding:12px 0;background:#0a0f14;border:2px solid var(--c);border-top:0;box-shadow:0 0 14px var(--c),inset 0 0 8px var(--c);writing-mode:vertical-rl;text-orientation:upright;font:700 22px/46px "Rajdhani","IBM Plex Sans Thai",sans-serif;letter-spacing:.1em;color:var(--c);text-align:center;z-index:0}
@keyframes ntIn{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none;filter:none}}
@keyframes ntFlick{0%{opacity:0}30%{opacity:.8}36%{opacity:.2}48%{opacity:1}56%{opacity:.5}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ntIn;animation-duration:.6s}
${S} .slide.active [data-words] .w{animation-name:ntFlick;animation-duration:.9s}
${S} .nt-glow{text-shadow:0 0 18px rgba(255,59,48,.55)}

/* 1 · street */
${S} .nt-street{left:0;top:0;width:1280px;height:${H}px}
${S} .c1{left:240px;top:410px;width:800px;text-align:center}
${S} .c1 h1{line-height:1.5;margin:8px 0 10px}
${S} .c1{z-index:2}
/* 2 · metro map */
${S} .nt-map{left:0;top:0;width:1280px;height:${H}px}
${S} .nt-map>svg{position:absolute;inset:0;width:100%;height:100%}
${S} .nt-stn{position:absolute;font-size:15px;line-height:1.4;color:${INK};white-space:nowrap;background:${BG};padding:0 4px}
${S} .nt-x{position:absolute;left:730px;top:398px;padding:8px 14px;background:${INK};color:${BG};border-radius:4px}
${S} .nt-x b{display:block;font:700 19px/1.35 var(--sans)}${S} .nt-x span{font-size:14px}
${S} .nt-key{position:absolute;left:900px;top:474px;width:330px;list-style:none;margin:0;padding:0}
${S} .nt-key li{display:flex;gap:12px;align-items:center;font-size:15px;padding:3px 0}
${S} .nt-key i{width:28px;height:8px;background:var(--c)}
/* 3 · arrivals board */
${S} .nt-board{left:60px;top:140px;width:1020px;background:#050709;border:3px solid #26333d;padding:14px 22px 18px}
${S} .nt-board table{width:100%;border-collapse:collapse;font:600 21px/1.35 "Rajdhani","IBM Plex Sans Thai",sans-serif;color:${AM}}
${S} .nt-board th{text-align:left;font:600 14px/1.4 var(--sans);color:${CY};padding:6px 10px;border-bottom:1px solid #26333d}
${S} .nt-board td{padding:13px 10px;border-bottom:1px dashed #1d272f;background:radial-gradient(circle,rgba(255,176,0,.07) 1px,transparent 1.5px) 0 0/5px 5px}
${S} .nt-board td.th{font-family:var(--sans);font-size:18px}
${S} .nt-board .late{color:#ff6b61}${S} .nt-board .ok{color:${GR}}
${S} .nt-board .ln{display:inline-block;min-width:34px;text-align:center;color:#0a0f14;background:var(--c);border-radius:3px;font-size:17px}
/* 4 · vending machine */
${S} .nt-vm{left:420px;top:16px;width:520px;height:640px}
${S} .nt-slots{left:454px;top:106px;width:452px;display:grid;grid-template-columns:repeat(3,148px);grid-auto-rows:120px;gap:0}
${S} .nt-slot{padding:72px 6px 0;text-align:center;line-height:1.3}
${S} .nt-slot span{display:block;font-size:13px;color:${INK}}
${S} .nt-slot b{display:inline-block;margin-top:2px;padding:0 8px;font:700 16px/1.3 "Rajdhani","IBM Plex Sans Thai",sans-serif;color:#0a0f14;background:${AM};border-radius:2px}
${S} .c4{left:60px;top:300px;width:320px}
/* 5 · crossing from above */
${S} .nt-zebra{left:180px;top:22px;width:920px}
${S} .nt-zebra>div{height:54px;margin-bottom:26px;background:#e9edf0;color:#11181e;display:flex;align-items:center;gap:18px;padding:0 26px;font-size:19px;font-weight:500}
${S} .nt-zebra>div:last-child{margin-bottom:0}
${S} .nt-zebra b{font:700 26px/1 "Rajdhani","IBM Plex Sans Thai",sans-serif;color:#c71f16}
${S} .nt-zebra h2{font-size:28px;color:#11181e}
${S} .nt-zebra .blank{background:#e9edf0}
${S} :is(.nt-wk,.nt-umb){left:0;top:0;width:1280px;height:664px}
/* 6 · building section */
${S} .nt-bld{left:330px;top:40px;width:540px;border:3px solid #3b4a55;border-bottom:0;background:#0b1117}
${S} .nt-fl{display:grid;grid-template-columns:76px 1fr auto;align-items:center;gap:12px;height:76px;padding:0 70px 0 16px;border-top:3px solid var(--c);box-shadow:inset 0 10px 14px -10px var(--c);position:relative}
${S} .nt-fl b{font:700 32px/1 "Rajdhani","IBM Plex Sans Thai",sans-serif;color:var(--c)}
${S} .nt-fl span{font-size:17px}${S} .nt-fl small{font:600 17px "Rajdhani","IBM Plex Sans Thai",sans-serif;color:${MU}}
${S} .nt-fl.lift::after{content:"";position:absolute;right:16px;top:12px;width:34px;height:50px;border:2px solid ${INK}}
${S} .nt-gl{left:0;top:542px;width:1280px;height:3px;background:#3b4a55}
${S} .c6{left:920px;top:110px;width:320px}
/* 7 · umbrella crowd */
${S} .nt-crowd{left:0;top:0;width:1280px;height:${H}px}
${S} .nt-cl{left:0;top:0;width:1280px;height:${H}px}
${S} .nt-cl span{position:absolute;width:120px;text-align:center;font:700 22px/1.3 "Rajdhani","IBM Plex Sans Thai",sans-serif}
${S} .nt-cl small{position:absolute;width:120px;text-align:center;top:622px;font:600 16px/1.3 "Rajdhani","IBM Plex Sans Thai",sans-serif;color:${MU}}
${S} .c7{left:60px;top:40px;width:470px}
/* 8 · receipt */
${S} .nt-rc{left:430px;top:24px;width:420px;background:#f2f2ec;color:#14191d;padding:26px 32px 20px;font:500 17px/1.5 var(--sans)}
${S} .nt-rc :is(p,li){color:#14191d}
${S} .nt-rc h2{font:700 30px/1.4 "Rajdhani",var(--sans);text-align:center;letter-spacing:.12em}
${S} .nt-rc .ctr{text-align:center;font-size:16px;color:#3b444b}
${S} .nt-rc ul{list-style:none;margin:12px 0;padding:10px 0;border-top:1px dashed #14191d;border-bottom:1px dashed #14191d}
${S} .nt-rc li{display:flex;justify-content:space-between;font-size:17px}
${S} .nt-rc .tot{display:flex;justify-content:space-between;font:700 22px/1.4 "Rajdhani",var(--sans)}
${S} .nt-rc svg{display:block;margin:12px auto 0;width:220px;height:44px}
${S} .nt-rc::after{content:"";position:absolute;left:0;right:0;bottom:-12px;height:12px;background:radial-gradient(circle at 10px 12px,transparent 8px,#f2f2ec 8.5px) 0 0/20px 12px repeat-x}

@media(max-width:720px){
  ${S} .nt-sign{display:none}
  ${S} h1{font-size:42px}${S} h2{font-size:28px}
  ${S} .nt-street{height:300px;padding:0}
  ${S} .c1,${S} .c4,${S} .c6,${S} .c7{order:-1}
  ${S} .c1 h1{font-size:40px}
  ${S} .nt-map{height:auto;padding:14px 22px!important}
  ${S} .nt-map>svg{position:relative;height:240px}
  ${S} .nt-stn{position:static;display:inline-block;margin:6px 6px 0 0;border:1px solid #33424d;padding:2px 8px}
  ${S} .nt-x,${S} .nt-key{position:relative;left:auto;top:auto;width:auto;margin-top:12px}
  ${S} .nt-board{margin:0 12px;padding:8px!important}
  ${S} .nt-board table{font-size:16px}${S} .nt-board td,${S} .nt-board th{padding:6px 4px}${S} .nt-board td.th{font-size:15px}
  ${S} .nt-vm{display:none}
  ${S} .nt-slots{grid-template-columns:1fr 1fr;grid-auto-rows:auto;gap:8px;margin:0 16px}
  ${S} .nt-slot{padding:10px!important;background:#151f28;border-top:3px solid ${RED}}
  ${S} .nt-zebra{background:#1a2229;padding:16px!important;margin:0 12px}
  ${S} .nt-zebra>div{height:auto;padding:12px 16px;margin-bottom:14px}
  ${S} .nt-zebra .blank,${S} .nt-wk,${S} .nt-umb{display:none}
  ${S} .nt-bld{margin:0 12px}
  ${S} .nt-fl{grid-template-columns:52px 1fr;height:auto;padding:10px 12px;gap:4px 10px}
  ${S} .nt-fl small{grid-column:2}${S} .nt-fl.lift::after{display:none}${S} .nt-fl b{font-size:24px}
  ${S} .nt-gl{display:none}
  ${S} .nt-crowd{height:300px;padding:0}
  ${S} .nt-cl{height:auto;display:grid;grid-template-columns:repeat(7,1fr);padding:0 12px!important}
  ${S} .nt-cl span,${S} .nt-cl small{position:static;width:auto;font-size:14px}
  ${S} .nt-cl small{grid-row:2}
  ${S} .nt-rc{margin:0 auto;width:320px!important}
}
`,
  slides: [
    s(1, "คืนเดินย่าน", [], `
<svg class="d nt-street" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ถนนกลางคืนมองไปจุดลับตา ป้ายร้านแนวตั้งเรียงทั้งสองฝั่ง">${street}</svg>
<div class="c1" data-animate><p class="nt-en">KAIRO NIGHT WALK 2570</p><h1 class="nt-glow" data-words>ไคโระ เดินกลางคืน</h1><p>สิบคืน 18–27 มิถุนายน 2570 ถนนปิดรถ 18:00–24:00</p></div>`),
    s(2, "การเดินทาง", [[1170, 250, "METRO", CY], [1226, 212, "4LINES", AM]], `
<div class="nt-map" role="img" aria-label="แผนที่รถไฟสี่สาย สายแดง สายฟ้า และสายเหลือง เปลี่ยนสายที่ไคโระกลาง สายเขียวเชื่อมที่ริมคลอง"><svg viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${ML.map(([c, d]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}${stn.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${BG}" stroke="${INK}" stroke-width="4"/>`).join("")}<rect x="670" y="326" width="60" height="70" rx="30" fill="${BG}" stroke="${INK}" stroke-width="6"/><circle cx="700" cy="610" r="14" fill="${BG}" stroke="${INK}" stroke-width="5"/></svg>
${stn.map(([x, y, t, side, dy]) => `<span class="nt-stn" style="left:${side ? x + 18 : x - 40}px;top:${y + (side ? -12 : dy)}px">${t}</span>`).join("")}
<div class="nt-x"><b>ไคโระกลาง</b><span>เปลี่ยนได้ 3 สาย ทางออก 3 ถึงงาน</span></div>
<ul class="nt-key"><li><i style="--c:${RED}"></i>สายแดง ทุก 4 นาที</li><li><i style="--c:${CY}"></i>สายฟ้า ทุก 6 นาที</li><li><i style="--c:${AM}"></i>สายเหลือง ทุก 8 นาที</li><li><i style="--c:${GR}"></i>สายเขียว เปลี่ยนที่ริมคลอง</li></ul></div>
<div style="left:60px;top:44px;width:440px" data-animate><p class="nt-en">ROUTE</p><h2 data-words>ไม่ต้องขับรถ<br>สามสายมาบรรจบกัน</h2></div>`),
    s(3, "เที่ยวกลับ", [[1120, 300, "ARRIVALS", AM], [1180, 200, "23:00", RED], [1230, 380, "PLATFORM", CY]], `
<div style="left:60px;top:36px;width:900px" data-animate><p class="nt-en">LAST TRAINS</p><h2 data-words>เที่ยวกลับออกทุก 6 นาที จนถึง 00:40</h2></div>
<div class="nt-board" data-animate><table><thead><tr><th>เวลา</th><th>ปลายทาง</th><th>สาย</th><th>ชานชาลา</th><th>สถานะ</th></tr></thead><tbody>
${[["23:02", "ปลายฟ้า", "R", RED, 1, "ตรงเวลา"], ["23:08", "ท่าเรือเก่า", "R", RED, 2, "ตรงเวลา"], ["23:14", "ตลาดเช้า", "C", CY, 3, "ล่าช้า 4 นาที"], ["23:20", "หอนาฬิกา", "Y", AM, 4, "ตรงเวลา"], ["23:26", "ริมคลอง", "C", CY, 3, "ตรงเวลา"], ["23:32", "สวนลอย", "Y", AM, 4, "ขบวนพิเศษ"], ["00:40", "ปลายฟ้า", "R", RED, 1, "เที่ยวสุดท้าย"]].map(([t, d, l, c, p, st]) => `<tr><td>${t}</td><td class="th">${d}</td><td><span class="ln" style="--c:${c}">${l}</span></td><td>${p}</td><td class="th ${/ล่าช้า|สุดท้าย/.test(st) ? "late" : st === "ตรงเวลา" ? "ok" : ""}">${st}</td></tr>`).join("")}
</tbody></table></div>`),
    s(4, "ตู้หน้างาน", [[1000, 340, "VENDING", RED], [1060, 220, "24H", GR], [1120, 400, "EXIT3", CY], [1190, 280, "KAIRO", PK]], `
<svg class="d nt-vm" data-animate viewBox="0 0 520 640" aria-hidden="true">${vend}</svg>
<div class="nt-slots" data-animate>${VM.map(([t, p]) => `<div class="nt-slot"><span>${t}</span><b>฿${p}</b></div>`).join("")}</div>
<div class="c4" data-animate><p class="nt-en">MACHINE 03</p><h2 data-words>สิบสองปุ่ม<br>ครบทุกอย่าง</h2><p style="margin-top:10px">ตู้ที่ทางออก 3 จ่ายด้วยบัตรเดินย่านได้ทุกช่อง เติมของทุกคืน 17:00</p></div>`),
    s(5, "ข้ามถนน", [], `
<svg class="d nt-wk" viewBox="0 0 1280 664" aria-hidden="true"><path d="M0 0H1280V664H0Z" fill="#1a2229"/><path d="M0 0H128V664H0ZM1152 0H1280V664H1152Z" fill="#26313a"/><path d="M128 0V664M1152 0V664" stroke="#5b6873" stroke-width="6"/><path d="M34 0V664M81 0V664M1199 0V664M1246 0V664" stroke="#1a2229" stroke-width="3"/><path d="M${Array.from({ length: 11 }, (_, i) => `0 ${i * 64}H128M1152 ${i * 64}H1280`).join("M")}" stroke="#1a2229" stroke-width="3"/></svg><div class="nt-zebra" data-animate><div><h2 data-words>สี่ข้อบนทางม้าลาย</h2></div><div class="blank" aria-hidden="true"></div><div><b>01</b>ข้ามเฉพาะทางม้าลายหน้าทางออก 3 และ 5</div><div class="blank" aria-hidden="true"></div><div><b>02</b>ไฟเขียวคนข้ามนาน 40 วินาที ทุก 90 วินาที</div><div><b>03</b>กางร่มให้ต่ำกว่าระดับไหล่เมื่อคนแน่น</div><div class="blank" aria-hidden="true"></div><div><b>04</b>เด็กและรถเข็นใช้ช่องซ้ายสุดเสมอ</div></div><svg class="d nt-umb" viewBox="0 0 1280 664" aria-hidden="true">${[[905, 118, 62, "#ff3b30"], [1036, 208, 54, "#00d4ff"], [850, 262, 46, "#f1f5f9"], [980, 352, 66, "#ffb000"], [1080, 470, 50, "#ff3b30"], [872, 486, 56, "#00d4ff"], [990, 590, 46, "#f1f5f9"], [66, 236, 44, "#ffb000"], [1214, 330, 46, "#00d4ff"]].map(([x, y, r, c], k) => { const p = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + k * 17) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)].map(Math.round).join(" "); }); return `<path d="M${p.join("L")}Z" transform="translate(10 12)" fill="#05090c" opacity=".55"/><path d="M${p.join("L")}Z" fill="${c}"/><path d="${p.map((q) => `M${x} ${y}L${q}`).join("")}" stroke="#101820" stroke-width="2" opacity=".55"/><circle cx="${x}" cy="${y}" r="4" fill="#101820"/>`; }).join("")}</svg>`),
    s(6, "ตึกเดียวเจ็ดชั้น", [[40, 280, "TOWER", PK], [96, 380, "7FLOORS", CY], [152, 210, "B1", AM]], `
<div class="nt-gl" aria-hidden="true"></div>
<div class="nt-bld" data-animate>${FL.map(([fl, t, h, c], i) => `<div class="nt-fl${i === 2 ? " lift" : ""}" style="--c:${c}"><b>${fl}</b><span>${t}</span><small>${h}</small></div>`).join("")}</div>
<div class="c6" data-animate><p class="nt-en">SECTION</p><h2 data-words>ขึ้นลิฟต์ทีละชั้น</h2><p style="margin-top:10px">ตึกไคโระ 7 อยู่หัวมุมทางออก 3 ลิฟต์ใสเปิดทุกชั้นจนตีหนึ่ง ดาดฟ้ารับครั้งละ 80 คน</p></div>`),
    s(7, "คนในย่าน", [[1180, 200, "RAIN", CY], [1232, 320, "6000", RED]], `
<svg class="d nt-crowd" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="จำนวนคนต่อชั่วโมง ร่มหนึ่งคันแทน 500 คน ${crowd.map(([h, v]) => `${h} ${v.toLocaleString("en-US")} คน`).join(" ")}"><g stroke="#0a0f14" stroke-width="1.5">${umbs}</g></svg>
<div class="nt-cl" aria-hidden="true">${crowd.map(([h, v], i) => `<span style="left:${140 + i * 148}px;top:${590 - (v / 500) * 38 - 30}px;color:${i === 3 ? RED : INK}">${(v / 1000).toFixed(1)}k</span><small style="left:${140 + i * 148}px">${h}</small>`).join("")}</div>
<div class="c7" data-animate><p class="nt-en">CROWD · 1 UMBRELLA = 500</p><h2 data-words>สามทุ่มคนแน่นที่สุด</h2><p style="margin-top:8px">6,000 คนต่อชั่วโมงในคืนฝนตก มาก่อนสองทุ่มเดินสบายกว่า</p></div>`),
    s(8, "ใบเสร็จ", [[60, 260, "THANKS", PK], [1180, 340, "OPEN", GR]], `
<div class="nt-rc" data-animate><h2>KAIRO MART</h2><p class="ctr">ร้านสะดวกซื้อ ชั้น 1 ตึกไคโระ 7<br>27 มิ.ย. 2570 · 23:48</p><ul><li><span>บัตรเดินย่าน 3 คืน</span><span>300</span></li><li><span>ร่มใส</span><span>89</span></li><li><span>ชาเย็น</span><span>25</span></li></ul><div class="tot"><span>รวม</span><span>414 บาท</span></div><p class="ctr" style="margin-top:10px">ปีหน้าพบกันใหม่ 17 มิถุนายน 2571<br>สอบถาม 02 000 0627</p><svg viewBox="0 0 ${bx} 44" preserveAspectRatio="none" aria-hidden="true"><g fill="#14191d">${barcode}</g></svg></div>`),
  ].join("\n"),
};
