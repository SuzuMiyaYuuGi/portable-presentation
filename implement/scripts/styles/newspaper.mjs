// Newspaper Broadsheet: a real paper's pages. Giant masthead on the front page only; every other page carries a thin
// folio line, columns split by vertical hairlines, and each page has a different newspaper job (market page, classifieds…).
import { shellCss, slide } from "./_shell.mjs";
const id = "newspaper", S = `[data-style="${id}"]`;
const ID = "THE NORTHLINE · ตัวอย่าง";
const INK = "#1f2937", RED = "#8b1e2d", PAPER = "#f4efe3", MUTED = "#4f4f49", GRN = "#1f6b3a";
const N = 8;
const DATE = "วันพฤหัสบดีที่ 14 มกราคม 2570";
const s = (n, section, body) => slide({ cls: "np", brand: ID, section: `หน้า ${n} · ${section}`, foot: DATE, n, total: N }, body, n === 1);

// side-elevation tram, ink on paper; w = body length
const tram = (x, y, w) => {
  const h = w * 0.3, win = Array.from({ length: 6 }, (_, i) => `<rect x="${x + w * 0.2 + i * w * 0.1}" y="${y + h * 0.18}" width="${w * 0.075}" height="${h * 0.34}" rx="3"/>`).join("");
  const bog = (cx) => `<rect x="${cx - w * 0.09}" y="${y + h + 4}" width="${w * 0.18}" height="${h * 0.12}" fill="${INK}"/><circle cx="${cx - w * 0.05}" cy="${y + h + h * 0.2}" r="${h * 0.11}" fill="${PAPER}"/><circle cx="${cx + w * 0.05}" cy="${y + h + h * 0.2}" r="${h * 0.11}" fill="${PAPER}"/>`;
  return `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" fill="${PAPER}">
<path d="M${x + w * 0.42} ${y - h * 0.08}l${w * 0.06} ${-h * 0.42}l${w * 0.08} ${h * 0.42}M${x + w * 0.4} ${y - h * 0.5}h${w * 0.2}" fill="none"/>
<path d="M${x + w * 0.06} ${y}H${x + w * 0.94}q${w * 0.06} 0 ${w * 0.06} ${h * 0.25}V${y + h}H${x}V${y + h * 0.25}q0 ${-h * 0.25} ${w * 0.06} ${-h * 0.25}z"/>
<path d="M${x} ${y + h * 0.68}H${x + w}V${y + h}H${x}z" fill="url(#npHatch)"/>
<rect x="${x + w * 0.035}" y="${y + h * 0.18}" width="${w * 0.1}" height="${h * 0.38}" rx="4"/><rect x="${x + w * 0.865}" y="${y + h * 0.18}" width="${w * 0.1}" height="${h * 0.38}" rx="4"/>${win}
<rect x="${x + w * 0.42}" y="${y - h * 0.08}" width="${w * 0.16}" height="${h * 0.08}" fill="${INK}"/>
${bog(x + w * 0.2)}${bog(x + w * 0.8)}</g>`;
};
const rays = (cx, cy, r1, r2, sw) => `<path d="${Array.from({ length: 8 }, (_, i) => `M${(cx + r1 * Math.cos(i * 0.785)).toFixed(1)} ${(cy + r1 * Math.sin(i * 0.785)).toFixed(1)}L${(cx + r2 * Math.cos(i * 0.785)).toFixed(1)} ${(cy + r2 * Math.sin(i * 0.785)).toFixed(1)}`).join("")}" stroke="${INK}" stroke-width="${sw}"/>`;
const hatch = `<defs><pattern id="npHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="${INK}" stroke-width="1.6"/></pattern><pattern id="npLine" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5H5" stroke="${INK}" stroke-width="1.1"/></pattern></defs>`;

// market index: 30 trading days, deterministic
const idx = Array.from({ length: 30 }, (_, i) => 1000 + 38 * Math.sin(i / 4) + 2.4 * i + 11 * Math.sin(i * 1.7));
const ilo = Math.min(...idx) - 10, ihi = Math.max(...idx) + 10;
const IX = (i) => 20 + i * (540 / 29), IY = (v) => 230 - ((v - ilo) / (ihi - ilo)) * 210;
const last = idx[29], chg = idx[29] - idx[28];
const goods = [["ข้าวเหนียว กข6 (ตัน)", 15200, 14900], ["ข้าวหอมมะลิ (ตัน)", 16850, 17000], ["ลำไยอบแห้ง (กก.)", 92, 88], ["กาแฟสารอาราบิกา (กก.)", 245, 238], ["กระเทียมแห้ง (กก.)", 61, 61], ["หอมแดง (กก.)", 38, 41], ["ส้มสายน้ำผึ้ง (กก.)", 55, 52], ["สตรอว์เบอร์รี (กก.)", 180, 195], ["ผักกาดหอม (กก.)", 42, 40], ["มะเขือเทศ (กก.)", 24, 27], ["ถั่วเหลือง (กก.)", 21, 21], ["ข้าวโพดเลี้ยงสัตว์ (กก.)", 10.4, 10.1], ["ชาอู่หลง (กก.)", 620, 600], ["เห็ดหอมสด (กก.)", 140, 146], ["ไข่ไก่ เบอร์ 2 (แผง)", 118, 116], ["หมูเนื้อแดง (กก.)", 152, 150], ["ไก่สด (กก.)", 76, 78], ["ปลานิล (กก.)", 68, 68], ["กุ้งแม่น้ำ (กก.)", 420, 410], ["น้ำผึ้งดอกลำไย (ขวด)", 160, 160], ["ใบชาเขียว (กก.)", 310, 322], ["ฟักทอง (กก.)", 18, 17], ["พริกขี้หนู (กก.)", 85, 96], ["ขิงแก่ (กก.)", 34, 34]];
const glyph = (a, b) => a > b ? `<b class="up" aria-label="ขึ้น">▲</b>` : a < b ? `<b class="dn" aria-label="ลง">▼</b>` : `<b class="eq" aria-label="คงที่">■</b>`;
const num = (v) => v.toLocaleString("en-US", { maximumFractionDigits: 1 });
const listing = (rows) => `<table class="ls"><thead><tr><th>สินค้า</th><th>บาท</th><th>เปลี่ยน</th></tr></thead><tbody>${rows.map(([n, a, b]) => `<tr><td>${n}</td><td>${num(a)}</td><td>${glyph(a, b)} ${a === b ? "0" : num(Math.abs(a - b))}</td></tr>`).join("")}</tbody></table>`;

// blue line: 14 stations, minutes between stations, forecast riders (thousand per day)
const st = [["สถานีขนส่ง", 0, 4.2], ["ตลาดวโรรส", 3, 5.6], ["ประตูท่าแพ", 2, 6.4], ["วัดกลางเวียง", 3, 2.1], ["ศาลากลาง", 3, 3.6], ["ประตูช้างเผือก", 2, 2.2], ["สวนบวกหาด", 3, 1.5], ["โรงพยาบาลนคร", 3, 5.1], ["มหาวิทยาลัย", 3, 8.3], ["หมู่บ้านครู", 2, 2.7], ["ห้วยแก้ว", 3, 1.9], ["สวนสัตว์", 3, 3.0], ["ตีนดอย", 3, 2.4], ["สนามบินเก่า", 4, 4.8]];
const cum = st.reduce((a, [, m]) => (a.push((a.at(-1) ?? 0) + m), a), []);
const SX = (i) => 40 + i * (1120 / 13);
const tot = cum.at(-1), riders = st.reduce((a, r) => a + r[2], 0);

export default {
  id, name: "Newspaper Broadsheet", category: "story", register: "storytelling", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Sarabun:wght@400;600;700;800&display=swap",
  icons: [["article", "regular"]],
  routing: {
    useWhen: "สรุปข่าว รายงานประจำสัปดาห์ เล่าเหตุการณ์ของเมืองหรือองค์กรเป็นตอน ๆ แบบหนังสือพิมพ์",
    fonts: "Libre Baskerville EN · Sarabun TH",
    grammar: "หัวหนังสือพิมพ์ใหญ่หน้าแรก หน้าอื่นมีเส้นเลขหน้าบาง คอลัมน์คั่นเส้นตั้ง หน้าตลาดหุ้น ประกาศย่อย หน้าความเห็นพร้อมการ์ตูน",
    avoid: "การ์ดมน สีสด ไล่สี และพื้นที่ว่างมากเกินไป",
  },
  css: shellCss(id, { a1: RED, a2: INK, a3: "#c29a4b", bg0: PAPER, bg1: "#fffdf5", ink: INK, muted: MUTED, line: "rgba(31,41,55,.22)", soft: "#e8dfcd" },
    { display: '"Sarabun","Libre Baskerville",sans-serif', stage: 680, sans: '"Sarabun",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:8px;width:1200px;height:30px;padding:0;border-bottom:1px solid ${INK};justify-content:space-between}
${S} .header .brand{gap:8px}
${S} .header .mark{width:22px;height:22px}
${S} .brand-text{display:flex;gap:18px;align-items:baseline}
${S} .brand-text strong{font:700 13px/1.3 "Libre Baskerville","Sarabun",serif;letter-spacing:.06em}
${S} .brand-text span{font:600 13px/1.3 var(--sans)}
html${S}${S} .footer{left:40px;right:40px;justify-content:space-between;border-top:1px solid ${INK};font-size:13px}
html${S}${S} .content h1{font-size:50px;font-weight:800;line-height:1.34}
${S} h2{font-size:30px;font-weight:800}
${S} h3{font-size:19px;font-weight:700}
${S} p,${S} li{font-size:16px;line-height:1.6}
${S} .c3 p,${S} .ed p,${S} .bf p{font-size:17px}
${S} .x{text-align:left}
${S} .kick{display:inline-block;font:700 14px/1.4 var(--sans);color:${RED};letter-spacing:.04em;margin-bottom:4px}
${S} .by{font-size:15px;color:${MUTED};font-style:italic;margin:6px 0 10px}
${S} .vr{border-left:1px solid ${INK};padding-left:16px}
${S} .rv{background:${INK};color:${PAPER};padding:4px 14px;font:800 22px/1.4 var(--sans)}
${S} .cap{font-size:15px;line-height:1.5;color:${MUTED};border-top:1px solid ${INK};padding-top:6px}
${S} svg.ill{overflow:hidden}
@keyframes npInk{from{opacity:0;clip-path:inset(0 0 100% 0)}to{opacity:1;clip-path:inset(-20%);transform:none;filter:none}}
${S} .slide.active .ink[data-animate]{animation-name:npInk;animation-duration:.8s}

/* 1 · front page */
${S} .mh{left:40px;top:44px;width:1200px;height:118px;text-align:center;font:700 92px/118px "Libre Baskerville","Sarabun",serif;letter-spacing:-.01em;color:${INK}}
${S} .ear{top:58px;width:170px;padding:8px 10px;border:1px solid ${INK};font-size:14px;line-height:1.45}
${S} .ear b{display:block;font-size:22px}
${S} .dl{left:40px;top:166px;width:1200px;height:34px;border-top:3px double ${INK};border-bottom:1px solid ${INK};display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600}
${S} .lead{left:40px;top:204px;width:800px}
${S} .ill{left:40px;top:398px;width:400px;height:204px}
html${S}${S} .lead h1{font-size:44px;color:${INK}}
${S} .ill-c{left:40px;top:604px;width:400px}
${S} .lt{left:456px;top:398px;width:384px;columns:2;column-gap:24px;column-rule:1px solid ${INK}}
${S} .side{left:856px;top:210px;width:384px;height:414px;border-left:1px solid ${INK};padding-left:20px}
${S} .side hr{border:0;border-top:1px solid ${INK};margin:12px 0}
${S} .idx{left:40px;top:632px;width:1200px;height:40px;border-top:3px solid ${INK};display:flex;gap:22px;align-items:center;font-size:15px}
${S} .idx b{color:${RED}}
/* 2 · lead story with drop cap and a pull quote that cuts the columns */
${S} .h2l{left:40px;top:52px;width:1200px}
${S} .h2l h2{font-size:44px}
${S} .c3{width:384px}
${S} .c3 p+p{text-indent:1.4em}
${S} .dcap{float:left;font:800 84px/1 var(--sans);margin:4px 10px 0 0;color:${RED}}
${S} .pq{margin:0;left:440px;top:350px;width:800px;border-top:3px solid ${INK};border-bottom:1px solid ${INK};padding:12px 24px;font:italic 700 28px/1.45 var(--sans);text-align:center}
${S} .pq small{display:block;font:400 15px/1.5 var(--sans);color:${MUTED};margin-top:4px}
/* 3 · market page */
${S} .mk-h{left:40px;top:52px;width:1200px;display:flex;justify-content:space-between;align-items:baseline}
${S} .chart{left:40px;top:108px;width:580px;height:260px}
${S} .chart svg{position:absolute;inset:0;width:100%;height:100%}
${S} .chart .tk{position:absolute;right:-4px;font-size:13px;color:${MUTED};transform:translateY(-50%)}
${S} .kpi{left:40px;top:390px;width:580px;display:flex;border-top:2px solid ${INK}}
${S} .kpi div{flex:1;min-width:0;padding:8px 10px 0;border-right:1px solid ${INK}}${S} .kpi div:last-child{border:0}
${S} .kpi b{display:block;font:800 28px/1.3 var(--sans)}
${S} .mk-t{left:40px;top:486px;width:580px}
${S} .mk-t p{font-size:17px}
${S} .mk-t h3{font-size:24px}
${S} .ls{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
${S} .ls th{font-size:13px;text-align:right;border-bottom:2px solid ${INK};padding:2px 6px}
${S} .ls td{font-size:15px;line-height:1.4;padding:4px 6px;text-align:right;border-bottom:1px dotted rgba(31,41,55,.35);white-space:nowrap}
${S} .ls :is(td,th):first-child{text-align:left}
${S} .up{color:${GRN}}${S} .dn{color:${RED}}${S} .eq{color:${MUTED};font-size:11px}
${S} .ls1{left:650px;top:108px;width:286px}${S} .ls2{left:954px;top:108px;width:286px}
/* 4 · infographic above the fold */
${S} .ig-h{left:40px;top:50px;width:700px}
${S} .ig-n{left:900px;top:56px;width:340px;text-align:right}
${S} .ig-n b{font:800 46px/1.3 var(--sans);color:${RED}}
${S} .route{left:40px;top:140px;width:1200px;height:300px}
${S} .route svg{position:absolute;left:0;top:0;width:100%;height:240px}
${S} .route .sl{position:absolute;top:246px;width:84px;transform:translateX(-50%);text-align:center;font-size:13px;line-height:1.3}
${S} .route .sl b{display:block;font-size:13px;color:${RED}}
${S} .route .sl::before{content:"";position:absolute;left:50%;top:-40px;width:12px;height:12px;margin-left:-9px;border-radius:50%;background:${PAPER};border:3px solid ${INK}}
${S} .route .sl.x2::before{border-color:${RED};width:16px;height:16px;margin-left:-11px;top:-42px}
${S} .fold{left:40px;top:470px;width:1200px;border-top:4px double ${INK}}
${S} .bf{left:40px;top:484px;width:1200px;columns:4;column-gap:28px;column-rule:1px solid ${INK}}
${S} .bf h3{column-span:all;font-size:24px;margin-bottom:6px}
/* 5 · opinion */
${S} .op-f{left:40px;top:50px;width:1200px;display:flex;align-items:baseline;gap:18px;border-bottom:3px solid ${INK};padding-bottom:4px}
${S} .op-f h2{font:italic 700 34px/1.34 "Libre Baskerville","Sarabun",serif}
${S} .cart{left:40px;top:120px;width:520px;height:430px}
${S} .cart-c{left:40px;top:560px;width:520px}
${S} .ed{top:120px;width:310px}
${S} .ed h3{font-size:23px;line-height:1.38}
/* 6 · classifieds */
${S} .cl-h{left:40px;top:50px;width:1200px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${INK}}
${S} .cl{left:40px;top:104px;width:1200px;height:566px;display:grid;grid-template-columns:repeat(8,1fr);grid-auto-rows:1fr;grid-auto-flow:dense;gap:8px}
${S} .cl>div{border:1px solid ${INK};padding:6px 10px;background:#fffdf5;overflow:hidden}
${S} .cl h3{font-size:16px;line-height:1.4}
${S} .cl p{font-size:15px;line-height:1.45}
${S} .cl .inv{background:${INK};color:${PAPER}}
${S} .cl .big h3{font-size:24px}
${S} .cl svg{float:right;width:44px;height:44px;margin:2px 0 0 6px}
/* 7 · timeline column and wide map */
${S} .tl{left:40px;top:52px;width:340px;height:620px;border-right:1px solid ${INK};padding-right:18px}
${S} .tl li{list-style:none;padding:6px 0 7px 34px;border-bottom:1px solid rgba(31,41,55,.25);position:relative;font-size:15px;line-height:1.45}
${S} .tl li i{position:absolute;left:0;top:8px;width:24px;height:24px;border-radius:50%;background:${RED};color:#fff;font:700 14px/24px var(--sans);text-align:center;font-style:normal}
${S} .tl ol{margin:6px 0 0;padding:0}
${S} .map{left:400px;top:52px;width:840px;height:620px}
${S} .map svg{position:absolute;inset:0;width:100%;height:100%}
${S} .map .pin{position:absolute;width:28px;height:28px;border-radius:50%;background:${RED};color:#fff;font:700 15px/28px var(--sans);text-align:center;transform:translate(-50%,-50%);border:2px solid ${PAPER}}
${S} .map .lb{position:absolute;font-size:14px;font-weight:600;background:${PAPER};padding:0 4px}
/* 8 · back page */
${S} .bk-h{left:40px;top:56px;width:760px}
${S} .bk-h h2{font-size:44px}
${S} .tmr{left:40px;top:160px;width:760px;list-style:none;margin:0;padding:0}
${S} .tmr li{display:grid;grid-template-columns:80px 1fr;gap:16px;border-top:1px solid ${INK};padding:18px 0}
${S} .tmr li b{font:800 64px/1.3 var(--sans);color:${RED}}
${S} .tmr h3{font-size:32px;line-height:1.38}
${S} .tmr p{font-size:17px}
${S} .imp{left:840px;top:56px;width:400px;border:3px double ${INK};padding:16px 20px}
${S} .imp p{font-size:15px;line-height:1.55}
${S} .wx{left:840px;top:470px;width:400px;display:flex;border-top:3px solid ${INK}}
${S} .wx div{flex:1;text-align:center;padding-top:6px;font-size:15px}
${S} .wx svg{width:44px;height:44px;display:block;margin:4px auto}

@media(max-width:720px){
  ${S} .brand-text{display:block}
  ${S} .mh{font-size:44px;line-height:1.3;height:auto}
  ${S} .ear{border:0;padding:4px 22px}
  ${S} .dl{height:auto;flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .content h1,${S} .h2l h2{font-size:32px}
  ${S} .ill,${S} .cart{height:260px;padding:0!important;margin:0 22px}
  ${S} .lt,${S} .bf{columns:1}
  ${S} .side{height:auto;border-left:0}
  ${S} .idx{height:auto;flex-wrap:wrap;gap:6px 14px}
  ${S} .pq{font-size:22px}
  ${S} .chart{height:220px;margin:0 22px 12px;padding:0!important}
  ${S} .route{height:auto;padding:0 22px!important}
  ${S} .route svg{position:relative;height:110px}
  ${S} .route .sls{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;margin-top:8px}
  ${S} .route .sl::before{display:none}
  ${S} .route .sl{position:static;transform:none;width:auto;text-align:left;font-size:14px}
  ${S} .route .sl b{display:inline;margin-right:6px}
  ${S} .cl{height:auto;grid-template-columns:1fr 1fr;grid-auto-rows:auto}
  ${S} .cl>div{grid-column:auto!important;grid-row:auto!important}
  ${S} .cl>div.wide{grid-column:1/-1!important}
  ${S} .tl{height:auto;border:0}
  ${S} .map{height:420px;padding:0!important;margin:0 22px}
  ${S} .map .lb{font-size:13px}
  ${S} .tmr li b{font-size:32px}
  ${S} .wx{margin:0 22px}
  ${S} .mk-h,${S} .cl-h,${S} .op-f{flex-wrap:wrap;gap:6px}
  ${S} .kpi{flex-wrap:wrap}${S} .kpi div{flex:1 1 45%}${S} .kpi b{font-size:22px}
}
`,
  slides: [
    s(1, "หน้าหนึ่ง", `
<p class="ear" style="left:40px" data-animate><b>ฉบับที่ 18,402</b>ราคา 20 บาท<br>ปีที่ 52</p>
<div class="mh" role="heading" aria-level="1">The Northline</div>
<div class="ear" style="left:1070px;display:grid;grid-template-columns:40px 1fr;gap:8px" data-animate><svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><circle cx="16" cy="16" r="8" fill="none" stroke="${INK}" stroke-width="2.5"/>${rays(16, 16, 11, 15, 2.5)}<path d="M14 36h20a6 6 0 0 0-3-11 8 8 0 0 0-15 2 5 5 0 0 0-2 9z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/></svg><span><b>31° / 19°</b>บ่ายแดดจัด</span></div>
<div class="dl"><span>นครริมดอย</span><span>${DATE}</span><span>nl.example.org</span></div>
<div class="lead"><span class="kick">คมนาคม</span><h1 data-words>รถรางสายแรกพร้อมวิ่ง 1 ก.พ.<br>ค่าโดยสารตลอดสาย 15 บาท</h1></div>
<svg class="d ill ink" data-animate viewBox="0 44 400 206" role="img" aria-label="ภาพลายเส้นรถรางไฟฟ้าวิ่งผ่านเชิงดอย">${hatch}<clipPath id="npHill"><path d="M0 150Q80 60 170 110T400 70V190H0z"/></clipPath><rect width="400" height="250" fill="${PAPER}"/><rect width="400" height="200" fill="url(#npLine)" clip-path="url(#npHill)"/><path d="M0 150Q80 60 170 110T400 70" fill="none" stroke="${INK}" stroke-width="2"/><path d="M0 78H400" stroke="${INK}" stroke-width="1.5"/><path d="${Array.from({ length: 9 }, (_, i) => `M${10 + i * 48} 78v6`).join("")}" stroke="${INK}" stroke-width="1.5"/>${tram(60, 120, 280)}<path d="M0 222H400M0 230H400" stroke="${INK}" stroke-width="3"/><path d="${Array.from({ length: 20 }, (_, i) => `M${6 + i * 20} 232l-6 14`).join("")}" stroke="${INK}" stroke-width="2"/></svg>
<p class="ill-c cap" data-animate>รถรางคันแรกทดลองวิ่งช่วงตีนดอย เมื่อวันที่ 9 มกราคม</p>
<div class="lt x" data-animate><p>เทศบาลนครริมดอยยืนยันว่ารถรางไฟฟ้าสายสีน้ำเงินจะเปิดให้บริการวันที่ 1 กุมภาพันธ์ 2570</p><p>รถจะวิ่งระหว่างสถานีขนส่งกับสนามบินเก่า รวม 14 สถานี</p><p>ช่วงเดือนแรกเก็บค่าโดยสาร 15 บาทตลอดสาย นักเรียนและผู้สูงอายุนั่งฟรี ทุกคันรับได้ 180 คน ออกทุก 8 นาทีในชั่วโมงเร่งด่วน</p><p>อ่านต่อหน้า 2</p></div>
<div class="side" data-animate><span class="kick">เศรษฐกิจ</span><h2>กาดหลวงขยายเวลาขายถึงสามทุ่ม รับผู้โดยสารรอบค่ำ</h2><p class="x" style="margin-top:8px">ผู้ค้า 312 รายตกลงเปิดร้านเพิ่มอีกสองชั่วโมง เริ่มคืนเดียวกับที่รถรางเปิดวิ่ง</p><hr><span class="kick">กีฬา</span><h3>วิ่งขึ้นดอยประจำปีรับสมัครครบ 4,000 คน ภายในสามวัน</h3><hr><span class="kick">อากาศ</span><h3>หมอกลงหนาช่วงเช้า ผู้ขับขี่ควรเปิดไฟหน้า</h3></div>
<nav class="idx" aria-label="สารบัญ"><b>ในฉบับนี้</b><span>ข่าวเด่น 2</span><span>ตลาด 3</span><span>เมือง 4</span><span>ความเห็น 5</span><span>ประกาศย่อย 6</span><span>บันทึกเหตุการณ์ 7</span><span>พรุ่งนี้ 8</span></nav>`),
    s(2, "ข่าวเด่น", `
<div class="h2l"><span class="kick">ข่าวเด่น · ต่อจากหน้า 1</span><h2 data-words>สิบสี่สถานีในสามสิบเจ็ดนาที เช้าของคนริมดอยกำลังเปลี่ยน</h2><p class="by">โดย ปิยะพงษ์ ศรีเมือง ผู้สื่อข่าวสายเมือง</p></div>
<div class="c3 x" style="left:40px;top:196px;height:470px" data-animate><p><span class="dcap">น</span>างบัวเรียม คำแสน ตื่นตีห้าทุกวันเพื่อขี่รถจักรยานยนต์ไปขายผักที่ตลาดวโรรส ระยะทาง 11 กิโลเมตร ในฤดูหมอกเธอใช้เวลาเกือบชั่วโมง</p><p>หลังวันที่ 1 กุมภาพันธ์ เธอจะเดินไปขึ้นรถรางที่สถานีตีนดอย แล้วถึงตลาดในเวลาราว 25 นาที</p><p>"ประหยัดค่าน้ำมันเดือนละเกือบพัน และไม่ต้องกลัวรถชนตอนมืด" เธอกล่าว</p><p>เทศบาลคาดว่าจะมีผู้โดยสารวันละ ${riders.toFixed(1)} พันเที่ยวในปีแรก เกือบครึ่งหนึ่งเป็นนักศึกษาและผู้ค้าในตลาด</p></div>
<div class="c3 x vr" style="left:440px;top:196px;width:400px" data-animate><p>สถานีที่คาดว่าคนใช้มากที่สุดคือหน้ามหาวิทยาลัย วันละ 8,300 เที่ยว ตามด้วยประตูท่าแพ</p><p>ฝ่ายวิศวกรรมจราจรระบุว่ารางวิ่งบนเลนกลางถนนตลอดสาย</p></div>
<div class="c3 x vr" style="left:856px;top:196px" data-animate><p>รถยนต์ยังเลี้ยวข้ามรางได้ที่ทางแยกที่มีสัญญาณไฟ 9 จุด ส่วนจุดอื่นจะมีแบริเออร์กั้น</p><p>ผู้ค้าริมถนนบางรายกังวลเรื่องที่จอดรถหน้าร้าน</p></div>
<blockquote class="pq" data-animate>"ประหยัดค่าน้ำมันเดือนละเกือบพัน<br>และไม่ต้องกลัวรถชนตอนมืด"<small>บัวเรียม คำแสน แม่ค้าผักตลาดวโรรส</small></blockquote>
<div class="c3 x vr" style="left:440px;top:516px;width:400px" data-animate><p>เทศบาลจะเปิดลานจอดรถ 3 แห่งใกล้สถานีปลายทาง คิดค่าจอดวันละ 20 บาท พร้อมที่จอดจักรยานฟรี</p></div>
<div class="c3 x vr" style="left:856px;top:516px" data-animate><p>สภาเทศบาลจะทบทวนค่าโดยสารอีกครั้งในเดือนพฤษภาคม 2570 หลังเก็บข้อมูลครบสามเดือน</p></div>`),
    s(3, "ตลาด", `
<div class="mk-h"><h2 class="rv">ตลาดและราคา</h2><p style="font-size:15px">ราคาปิดตลาดกลางนครริมดอย 13 ม.ค. 2570 · ข้อมูลสมมติ</p></div>
<div class="chart" data-animate>
<svg viewBox="0 0 580 260" preserveAspectRatio="none" role="img" aria-label="ดัชนีตลาดริมดอย 30 วันทำการ ปิดล่าสุด ${num(last)} จุด">
${[0, 0.25, 0.5, 0.75, 1].map((f) => `<path d="M20 ${20 + f * 210}H560" stroke="rgba(31,41,55,.18)" vector-effect="non-scaling-stroke"/>`).join("")}
<path d="M${idx.map((v, i) => `${IX(i).toFixed(1)} ${IY(v).toFixed(1)}`).join("L")}V230H20z" fill="url(#npHatch2)" opacity=".35"/>
<defs><pattern id="npHatch2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="${INK}" stroke-width="1"/></pattern></defs>
<path d="M${idx.map((v, i) => `${IX(i).toFixed(1)} ${IY(v).toFixed(1)}`).join("L")}" fill="none" stroke="${INK}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
<path d="M20 230H560" stroke="${INK}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
${[0, 0.5, 1].map((f) => `<span class="tk" aria-hidden="true" style="top:${((20 + f * 210) / 260) * 100}%">${Math.round(ihi - f * (ihi - ilo))}</span>`).join("")}</div>
<div class="kpi" data-animate><div>ดัชนีปิด<b>${num(last)}</b></div><div>เปลี่ยนแปลง<b class="${chg >= 0 ? "up" : "dn"}">${chg >= 0 ? "▲" : "▼"} ${num(Math.abs(chg))}</b></div><div>สูงสุด 30 วัน<b>${num(Math.max(...idx))}</b></div></div>
<div class="mk-t" data-animate><h3>ลำไยอบแห้งขึ้นวันที่สาม</h3><p class="x">ผู้รับซื้อเร่งเก็บสินค้าก่อนตรุษจีน ราคาขึ้นจาก 88 เป็น 92 บาท ส่วนสตรอว์เบอร์รีลงแรงเพราะผลผลิตจากแปลงตีนดอยออกพร้อมกัน</p></div>
<div class="ls1" data-animate>${listing(goods.slice(0, 12))}</div>
<div class="ls2" data-animate>${listing(goods.slice(12))}</div>`),
    s(4, "เมือง", `
<div class="ig-h"><span class="kick">อินโฟกราฟิก</span><h2 data-words>สายสีน้ำเงิน 14 สถานี จากขนส่งถึงสนามบินเก่า</h2></div>
<p class="ig-n" data-animate><b>${tot} นาที</b><br>ตลอดสาย · แท่งคือผู้โดยสารที่คาดต่อวัน</p>
<div class="route" data-animate>
<svg viewBox="0 0 1200 240" preserveAspectRatio="none" role="img" aria-label="เส้นทาง 14 สถานี ${st.map(([n, , r]) => `${n} ${r} พันเที่ยว`).join(" ")}">
${st.map(([, , r], i) => `<rect x="${SX(i) - 16}" y="${200 - r * 22}" width="32" height="${r * 22}" fill="${r > 5 ? RED : INK}"/>`).join("")}
<path d="M40 216H1160" stroke="${INK}" stroke-width="8" vector-effect="non-scaling-stroke"/>
</svg>
<div class="sls" aria-hidden="true">${st.map(([n, , r], i) => `<span class="sl${[2, 8].includes(i) ? " x2" : ""}" style="left:${(SX(i) / 1200) * 100}%"><b>${cum[i]}′ · ${r}k</b>${n}</span>`).join("")}</div></div>
<hr class="fold" aria-hidden="true">
<div class="bf x" data-animate><h3>สองสถานีเปลี่ยนสายรถสองแถว ตั๋วใบเดียวใช้ต่อได้ 60 นาที</h3><p>สถานีประตูท่าแพและมหาวิทยาลัยจะเป็นจุดเปลี่ยนไปขึ้นรถสองแถวสีแดง ผู้โดยสารแตะบัตรเดิมได้โดยไม่ต้องจ่ายเพิ่ม</p><p>ช่วงที่ช้าที่สุดคือสนามบินเก่า ใช้เวลา 4 นาทีเพราะต้องผ่านทางแยกใหญ่ เทศบาลจะปรับรอบไฟเขียวให้รถรางก่อน</p><p>ห้าสถานีตั้งอยู่ในคูเมือง จึงสร้างชานชาลาเตี้ยเพียง 30 เซนติเมตร เพื่อไม่บังกำแพงเก่า</p><p>รถรางทั้ง 12 คันประกอบในโรงซ่อมบำรุงที่ตีนดอย ใช้ไฟฟ้าจากแผงโซลาร์บนหลังคาโรงจอดส่วนหนึ่ง</p></div>`),
    s(5, "ความเห็น", `
<div class="op-f"><h2>ความเห็น</h2><p>บทบรรณาธิการและจดหมายจากผู้อ่าน</p></div>
<svg class="d cart ink" data-animate viewBox="0 0 520 430" role="img" aria-label="การ์ตูนล้อเลียน รถรางคันใหญ่กับรถจักรยานยนต์คันเล็กเผชิญหน้ากันบนถนนแคบ">${hatch}
<rect x="1" y="1" width="518" height="428" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
<path d="M0 300H520" stroke="${INK}" stroke-width="3"/><path d="M0 312H520" stroke="${INK}" stroke-width="2" stroke-dasharray="14 10"/>
<path d="M30 300V120h70v180M400 300V150h90v150" fill="url(#npLine)" stroke="${INK}" stroke-width="2"/>
${tram(30, 196, 300).replace(/stroke-width="2.5"/, 'stroke-width="3"')}
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" fill="${PAPER}"><circle cx="380" cy="282" r="18"/><circle cx="460" cy="282" r="18"/><path d="M380 282l20-40h40l20 40M400 242l-8-22h18"/><path d="M415 242l10-50h16l8 30-22 20"/><circle cx="433" cy="178" r="14"/><path d="M425 168q8-12 20-2" fill="${INK}"/></g>
<path d="M300 90q60-60 140-20 40 30-10 56-50 20-110 0z" fill="#fffdf5" stroke="${INK}" stroke-width="2.5"/><path d="M400 122l14 34-36-30" fill="#fffdf5" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<text x="375" y="101" text-anchor="middle" font-family="Sarabun,sans-serif" font-size="22" font-weight="700" fill="${INK}">ขอทางหน่อย</text>
<path d="M180 160q-20-40-60-50" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 6"/></svg>
<p class="cart-c cap" data-animate>"ถนนนี้กว้างพอสำหรับเราสองคนไหม" การ์ตูนโดย ต้อม ริมดอย</p>
<div class="ed vr x" style="left:600px" data-animate><span class="kick">บทบรรณาธิการ</span><h3>ให้รางนำ แล้วถนนจะตามมา</h3><p class="by">กองบรรณาธิการ</p><p>เมืองที่โตเร็วไม่มีทางขยายถนนได้ทันจำนวนรถ การให้รถรางได้เลนของตัวเองคือการเลือกว่าพื้นที่ถนนจะรับคนได้มากที่สุด</p><p>หกเดือนแรกจะติดขัด แต่การถอยกลับเพราะเสียงบ่นช่วงต้นจะทำให้เงินลงทุนสูญเปล่า</p><p>เทศบาลควรเปิดตัวเลขผู้โดยสารรายสัปดาห์ให้ทุกคนเห็น แล้วแก้จุดที่ติดขัดทีละจุดอย่างเปิดเผย</p></div>
<div class="ed vr x" style="left:930px" data-animate><span class="kick">จดหมายถึงบรรณาธิการ</span><h3>อย่าลืมคนที่ขายของริมทาง</h3><p class="by">สมชาย ปัญญาดี ร้านซ่อมรถย่านห้วยแก้ว</p><p>ร้านผมอยู่ริมถนนมา 22 ปี ลูกค้าจอดหน้าร้านได้เสมอ ตอนนี้แบริเออร์จะกั้นตลอดแนว</p><p>ขอให้เทศบาลเว้นช่องจอดชั่วคราวทุก 200 เมตร ไม่ต้องมาก แค่พอให้ลูกค้าแวะได้</p><p>ถ้าทำได้ ผมจะเป็นคนแรกที่ขึ้นรถรางไปซื้ออะไหล่ในเมือง</p></div>`),
    s(6, "ประกาศย่อย", `
<div class="cl-h"><h2>ประกาศย่อย</h2><p style="font-size:15px">ลงประกาศ 3 บรรทัด 120 บาท · โทร 053 000 4410</p></div>
<div class="cl" data-animate>
<div class="inv big wide" style="grid-column:span 3;grid-row:span 2"><h3>รับสมัครพนักงานขับรถราง 40 อัตรา</h3><p>อายุ 25–50 ปี มีใบขับขี่ท. 2 อบรมฟรี 8 สัปดาห์ เงินเดือนเริ่ม 18,500 บาท สมัครที่ศาลากลางถึง 30 ม.ค.</p></div>
<div style="grid-column:span 2"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M6 22 22 8l16 14v16H6z" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="27" width="8" height="11" fill="${INK}"/></svg><h3>ห้องเช่าใกล้สถานีตลาดวโรรส</h3><p>ห้องพัดลม 3,200 บาท เดิน 3 นาที</p></div>
<div><h3>ขายจักรยานแม่บ้าน</h3><p>สีครีม ตะกร้าหน้า 1,500 บาท</p></div>
<div style="grid-row:span 2"><h3>ของหาย</h3><p>กระเป๋าผ้าลายช้าง หายที่ป้ายรถสองแถวท่าแพ เช้าวันที่ 12 ม.ค. มีเอกสารเรียน ให้รางวัล 500 บาท</p></div>
<div style="grid-column:span 2"><h3>สอนพิเศษคณิต ม.ต้น</h3><p>บ้านหมู่บ้านครู เสาร์–อาทิตย์</p></div>
<div style="grid-column:span 2;grid-row:span 2"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="11" cy="30" r="8" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="33" cy="30" r="8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M11 30l8-14h12l2 14M17 16h-4" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg><h3>รับซ่อมรถจักรยานยนต์</h3><p>เปลี่ยนยาง ถ่ายน้ำมัน รอรับได้ ย่านห้วยแก้ว เปิด 7 โมงเช้า ทุกวัน</p></div>
<div><h3>รับฝากเลี้ยงแมว</h3><p>วันละ 150 บาท</p></div>
<div class="inv" style="grid-column:span 2"><h3>ตลาดนัดคนรักต้นไม้</h3><p>อาทิตย์ที่ 24 ม.ค. ลานตีนดอย</p></div>
<div><h3>ขายที่ดิน 1 งาน</h3><p>ติดถนน ใกล้สวนสัตว์</p></div>
<div style="grid-column:span 2"><h3>หาเพื่อนร่วมทางไปทำงาน</h3><p>ขึ้นรถรางจากตีนดอย 7:10 ทุกวัน แบ่งค่ารถสองแถวขาต่อ</p></div>
<div><h3>รับทำบัญชี</h3><p>ร้านค้าเล็ก เดือนละ 900 บาท</p></div>
<div style="grid-column:span 3"><h3>ประกาศเทศบาล</h3><p>ปิดถนนช่วงศาลากลางคืนวันที่ 28–31 ม.ค. เวลา 22:00–05:00 น. เพื่อทดสอบระบบไฟ</p></div>
<div><h3>เช่าชุดไทยล้านนา</h3><p>ชุดละ 300 บาท</p></div>
<div style="grid-column:span 2"><h3>รับสมัครแม่ครัว</h3><p>ร้านข้าวซอยหน้ามหาวิทยาลัย</p></div>
<div><h3>ขายตู้เย็น</h3><p>5 คิว 2,000 บาท</p></div><div><h3>หาห้องพัก</h3><p>นักศึกษาหญิง ใกล้สถานีมหาวิทยาลัย</p></div>
</div>`),
    s(7, "บันทึกเหตุการณ์", `
<div class="tl"><span class="kick">บันทึกเหตุการณ์</span><h2 style="font-size:26px">สามปีก่อนวันเปิดวิ่ง</h2><ol data-animate>
<li><i>1</i><b>มี.ค. 2567</b> สภาเทศบาลอนุมัติแนวสายสีน้ำเงิน</li>
<li><i>2</i><b>ต.ค. 2567</b> วางรางช่วงแรกที่ตีนดอย</li>
<li><i>3</i><b>ส.ค. 2568</b> ขุดพบฐานกำแพงเก่าที่ท่าแพ ย้ายแนวราง 6 เมตร</li>
<li><i>4</i><b>พ.ค. 2569</b> โรงจอดและแผงโซลาร์เสร็จ</li>
<li><i>5</i><b>9 ม.ค. 2570</b> ทดลองวิ่งครบสาย</li>
<li><i>6</i><b>1 ก.พ. 2570</b> เปิดบริการที่สถานีขนส่ง</li></ol></div>
<div class="map" data-animate>
<svg viewBox="0 0 840 620" preserveAspectRatio="none" role="img" aria-label="แผนที่นครริมดอย แสดงแม่น้ำ คูเมือง แนวรถราง และตำแหน่งเหตุการณ์ 6 จุด">${hatch}
<rect width="840" height="620" fill="#fffdf5"/>
<path d="${Array.from({ length: 7 }, (_, i) => `M${-40 + i * 16} 620C${40 + i * 14} 440 ${-10 + i * 18} 220 ${70 + i * 14} 0`).join("")}" fill="none" stroke="${INK}" stroke-width="1" opacity=".55" vector-effect="non-scaling-stroke"/>
<path d="M640 0Q600 200 700 330T660 620" fill="none" stroke="${INK}" stroke-width="22" opacity=".18"/><path d="M640 0Q600 200 700 330T660 620" fill="none" stroke="${INK}" stroke-width="2" vector-effect="non-scaling-stroke"/>
<rect x="360" y="150" width="200" height="200" fill="url(#npLine)" stroke="${INK}" stroke-width="4" opacity=".7"/>
<path d="M120 540 230 470 300 400 380 330 460 300 540 250 620 230 720 160 790 90" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>
<path d="M120 540 92 580" fill="none" stroke="${RED}" stroke-width="7"/><path d="M0 470H840M500 0V620" stroke="${INK}" stroke-width="1.5" stroke-dasharray="10 6" opacity=".6"/></svg>
${[[120, 540, 1], [180, 505, 2], [380, 330, 3], [92, 580, 4], [790, 90, 5], [720, 140, 6]].map(([x, y, n], k) => `<span class="pin" style="left:${((x) / 840) * 100}%;top:${((y) / 620) * 100}%" aria-hidden="true">${n}</span>`).join("")}
<span class="lb" style="left:4%;top:20%" aria-hidden="true">ดอยหลัง</span><span class="lb" style="left:45%;top:30%" aria-hidden="true">คูเมือง</span><span class="lb" style="left:76%;top:60%" aria-hidden="true">แม่น้ำ</span><span class="lb" style="left:62%;top:88%" aria-hidden="true">ถนนวงแหวน</span></div>`),
    s(8, "พรุ่งนี้", `
<div class="bk-h"><span class="kick">ฉบับวันศุกร์ที่ 15 มกราคม 2570</span><h2 data-words>พรุ่งนี้ใน The Northline</h2></div>
<ol class="tmr" data-animate>
<li><b>2</b><div><h3>ซ้อมใหญ่ 12 คัน วิ่งพร้อมกันครั้งแรก</h3><p>ผู้สื่อข่าวนั่งรอบเช้ามืดและจับเวลาทุกสถานี</p></div></li>
<li><b>4</b><div><h3>ผู้ค้าห้วยแก้วกับเทศบาลนัดคุยเรื่องช่องจอด</h3><p>ข้อเสนอจอดชั่วคราวทุก 200 เมตรเข้าที่ประชุม</p></div></li>
<li><b>6</b><div><h3>หมอกกลับมา เตรียมรับอากาศ 12 องศา</h3><p>ตารางเปิดไฟหน้าและเส้นทางเลี่ยงหมอกหนา</p></div></li></ol>
<div class="imp" data-animate><h3>The Northline</h3><p>หนังสือพิมพ์รายวันฉบับตัวอย่าง ข่าวและบุคคลทั้งหมดในฉบับเป็นเรื่องสมมติ</p><p style="margin-top:10px">บรรณาธิการบริหาร มาลัย อินทร์แก้ว</p><p>บรรณาธิการข่าว ปิยะพงษ์ ศรีเมือง</p><p>88 ถนนท่าแพ นครริมดอย โทร 053 000 4400 · news@example.org</p><p style="margin-top:10px">พิมพ์ที่โรงพิมพ์ตัวอย่าง ปิดข่าว 23:30 น.</p></div>
<div class="wx" role="img" aria-label="พยากรณ์อากาศ 5 วัน 15 ถึง 19 มกราคม หมอกเช้าแล้วแดด อุณหภูมิต่ำสุด 12 ถึง 19 องศา" data-animate>${[["ศ. 15", 29, 12, 1], ["ส. 16", 30, 14, 1], ["อา. 17", 31, 17, 0], ["จ. 18", 32, 18, 0], ["อ. 19", 31, 19, 2]].map(([d, h, l, k]) => `<div><b>${d}</b><svg viewBox="0 0 44 44" aria-hidden="true">${k === 1 ? `<path d="M6 16h32M4 24h36M8 32h28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="22" cy="22" r="8" fill="none" stroke="${INK}" stroke-width="3"/>${rays(22, 22, 12, 17, 3)}${k === 2 ? `<path d="M16 40h22a6 6 0 0 0-4-11 8 8 0 0 0-15 2 5 5 0 0 0-3 9z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>` : ""}`}</svg>${h}° / ${l}°</div>`).join("")}</div>`),
  ].map((h, i) => h.replace(/\b(npHatch|npLine)\b/g, `$1-${i}`)).join("\n").replace(/="[^"]*"/g, (a) => a.replace(/\d+\.\d{2,}/g, (m) => String(+(+m).toFixed(1)))),
};
