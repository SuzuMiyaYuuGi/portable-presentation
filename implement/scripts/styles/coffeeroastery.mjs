// Coffee Roastery: the slide is a coffee bag. A tall cream label strip holds the brand and the roast scale
// and switches between the left and right edge; the rest is either kraft paper or dark roast.
import { shellCss, slide } from "./_shell.mjs";
const id = "coffeeroastery", S = `[data-style="${id}"]`;
const BR = "#92400e", DK = "#1c1917", AM = "#d97706", CREAM = "#f5eee6", KR = "#d9c19b", INK = "#2d211a", LBL = "#fbf6ee";
const N = 8, H = 680, SW = 190;
const roast = [["LIGHT", "#c8a06a"], ["MED-LIGHT", "#a8743f"], ["MEDIUM", "#7a4a22"], ["MED-DARK", "#5a3216"], ["DARK", "#2e1a0c"]];
const scale = `<div class="cr-scale" aria-hidden="true"><span class="cr-sc-t">ROAST</span>${roast.map(([t, c], i) => `<span class="cr-sw${i === 2 ? " on" : ""}"><i style="background:${c}"></i>${t}</span>`).join("")}<span class="cr-net">250 G</span></div>`;
const s = (n, side, dark, section, body) => slide({ cls: `cr cr-${side}${dark ? " cr-dark" : ""}`, brand: "DARK ROAST CLUB · ตัวอย่าง", section, kicker: scale, foot: "ล็อต 2570-01 ไร่ผาหมอก · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
const rnd = (i) => { const x = Math.sin(i * 78.233) * 43758.5453; return x - Math.floor(x); };
const bean = (x, y, a, k = 1, c = "#4a2a14") => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${k})"><ellipse rx="17" ry="12" fill="${c}"/><path d="M-13 1C-5 -6 4 7 13 -1" fill="none" stroke="#c08a52" stroke-width="2.4" stroke-linecap="round"/></g>`;
// stand-up pouch, origin top-left, w × h
const bag = (w, h, c = "#b98b57", c2 = "#9c7144") => `<path d="M${w * .04} ${h * .06}H${w * .96}L${w} ${h * .9}Q${w / 2} ${h * 1.02} 0 ${h * .9}z" fill="${c}"/><path d="M${w * .5} ${h * .06}H${w * .96}L${w} ${h * .9}Q${w * .75} ${h * .97} ${w * .5} ${h * .985}z" fill="${c2}" opacity=".35"/><path d="M${w * .04} 0H${w * .96}V${h * .07}H${w * .04}z" fill="${c2}"/><path d="M${w * .04} ${h * .07}${Array.from({ length: 20 }, (_, i) => `l${w * .046} ${i % 2 ? -6 : 6}`).join("")}" fill="none" stroke="${c2}" stroke-width="3"/><circle cx="${w / 2}" cy="${h * .14}" r="${w * .045}" fill="${c2}"/><circle cx="${w / 2}" cy="${h * .14}" r="${w * .02}" fill="${DK}"/>`;

// roast curve: bean temperature by minute
const curve = [[0, 200], [.5, 142], [1.3, 96], [2, 108], [3, 127], [4, 144], [5, 158], [6, 170], [7, 181], [8, 190], [8.67, 196], [9.5, 203], [10.67, 210]];
const CX = (t) => 80 + t * 88, CY = (c) => 610 - (c - 80) * 2.6;
const smooth = (pts) => pts.map(([x, y], i) => { if (!i) return `M${f(x)} ${f(y)}`; const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p3 = pts[i + 1] || [x, y]; return `C${f(p1[0] + (x - p0[0]) / 6)} ${f(p1[1] + (y - p0[1]) / 6)} ${f(x - (p3[0] - p1[0]) / 6)} ${f(y - (p3[1] - p1[1]) / 6)} ${f(x)} ${f(y)}`; }).join("");
const phases = [[0, 4.5, "อบแห้ง", "#efe0c4"], [4.5, 8.67, "เมลลาร์ด", "#e6c99c"], [8.67, 10.67, "พัฒนา", "#d9a86a"]];
// flavour wheel
const wheel = [["ผลไม้", "#c2410c", ["เบอร์รี่", "ส้ม", "แอปเปิลแดง"]], ["หวาน", AM, ["น้ำผึ้ง", "คาราเมล", "น้ำตาลอ้อย"]], ["ถั่วและโกโก้", "#7a4a22", ["อัลมอนด์", "ดาร์กช็อกโกแลต"]], ["ดอกไม้", "#9d5b7a", ["มะลิ", "ชาดำ"]]];
const found = ["ส้ม", "คาราเมล", "ดาร์กช็อกโกแลต"];
const WX = 340, WY = 340, notes = wheel.flatMap(([, c, ns], g) => ns.map((n) => [n, c, g])), step = 360 / notes.length;
const arc = (r0, r1, a0, a1) => { const p = (r, a) => `${f(WX + r * Math.cos((a - 90) * Math.PI / 180))} ${f(WY + r * Math.sin((a - 90) * Math.PI / 180))}`, L = a1 - a0 > 180 ? 1 : 0; return `M${p(r1, a0)}A${r1} ${r1} 0 ${L} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 ${L} 0 ${p(r0, a0)}z`; };
const at = (r, a) => [f(WX + r * Math.cos((a - 90) * Math.PI / 180)), f(WY + r * Math.sin((a - 90) * Math.PI / 180))];
// altitude profile: find where the slope reaches each farm
const alt = (x) => 620 + 1050 * Math.pow(x, 1.25) * (1 - .06 * Math.sin(14 * x));
const AX = (x) => 60 + x * 960, AY = (a) => 620 - (a - 600) * .36;
const farms = [["บ้านป่ากล้วย", 950, "เฉลี่ย 24°C · เก็บ ธ.ค."], ["ห้วยน้ำริน", 1150, "เฉลี่ย 21°C · เก็บ ธ.ค."], ["ผาหมอก", 1350, "เฉลี่ย 19°C · เก็บ ม.ค."], ["ดอยยอด", 1520, "เฉลี่ย 17°C · เก็บ ก.พ."]].map(([n, a, t]) => { let x = 0; while (alt(x) < a && x < 1) x += .001; return [n, a, t, x]; });
const prof = `M${AX(0)} 620` + Array.from({ length: 101 }, (_, i) => `L${f(AX(i / 100))} ${f(AY(alt(i / 100)))}`).join("") + `L${AX(1)} 620z`;
// V60 pours: seconds, total grams after the pour
const pours = [[0, 40, "บลูม"], [45, 120, "รอบ 2"], [90, 200, "รอบ 3"], [130, 250, "รอบ 4"]];
const PX = (t) => 640 + t * 3.1, PY = (g) => 600 - g * 1.1;
const stair = pours.map(([t, g], i) => `${i ? `L${f(PX(t))} ${f(PY(pours[i - 1][1]))}` : `M${PX(0)} ${PY(0)}`}L${f(PX(t + 12))} ${f(PY(g))}`).join("") + `L${PX(180)} ${PY(250)}`;
// shelf
const shelf = [["ผาหมอก", "กลาง", 2, "ส้ม คาราเมล ดาร์กช็อกโกแลต", 420, 320, "#b98b57", LBL], ["ห้วยน้ำริน", "อ่อน", 0, "มะลิ ชาดำ เลมอน", 390, 290, "#e8dcc7", "#fff"], ["ดอยเหนือเบลนด์", "เข้ม", 4, "โกโก้ อัลมอนด์ น้ำตาลไหม้", 350, 330, DK, "#e9c46a"], ["หลับสบาย ดีแคฟ", "กลางเข้ม", 3, "คาราเมล ถั่วคั่ว", 450, 270, "#4f6b55", LBL]];
// cupping sheet
const cup = [["กลิ่นผงกาแฟ", 8.25], ["รสชาติ", 8], ["รสค้างในคอ", 7.75], ["ความเปรี้ยว", 8], ["บอดี้", 7.75], ["ความสมดุล", 8], ["ความสม่ำเสมอ", 10], ["ความสะอาดในถ้วย", 10], ["ความหวาน", 10], ["ภาพรวม", 8]];
const cupTotal = cup.reduce((a, [, v]) => a + v, 0);
const QX = (v) => 300 + (v - 6) * 70;

export default {
  id, name: "Coffee Roastery", category: "food", register: "food", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700&family=Noto+Serif+Thai:wght@400;600;700&display=swap",
  icons: [["coffee", "light"]],
  routing: {
    useWhen: "โรงคั่วกาแฟ ร้านกาแฟพิเศษ เปิดล็อตใหม่ คลาสชงกาแฟ ระบบสมาชิกรายเดือน งานอาหารที่อยากให้ข้อมูลเทคนิคดูน่ากิน",
    fonts: "Barlow Condensed EN · Noto Serif Thai TH",
    grammar: "แถบฉลากถุงกาแฟแนวตั้งพร้อมสเกลระดับคั่ว สลับซ้ายขวา พื้นกระดาษคราฟต์หรือสีคั่วเข้ม กราฟเส้นคั่ว วงล้อรส ภูเขาตามระดับความสูง ดริปเปอร์ ชั้นวางถุง ใบให้คะแนน และบัตรสะสมแต้ม",
    avoid: "การ์ดเรียงแถว ไอคอนถ้วยกาแฟซ้ำทุกหน้า และภาพเมล็ดลอยไร้ระเบียบทั่วหน้า",
  },
  css: shellCss(id, { a1: BR, a2: DK, a3: AM, bg0: KR, bg1: LBL, ink: INK, muted: "#4f4033", line: "rgba(45,33,26,.25)", soft: "#ead8c5" },
    { display: '"Barlow Condensed","Noto Serif Thai",sans-serif', stage: H, sans: '"Noto Serif Thai","Leelawadee UI",serif' }) + String.raw`
${S} .cr-dark{--slide-bg:${DK};background:${DK};color:${CREAM}}
${S} .cr-dark h1,${S} .cr-dark h2{color:${CREAM}}
html${S}${S} .header{top:0;left:0;width:${SW}px;height:720px;padding:26px 20px;background:${LBL};display:flex;flex-direction:column;align-items:flex-start;gap:26px;box-shadow:inset -3px 0 0 ${BR}}
html${S}${S} .cr-r .header{left:auto;right:0;box-shadow:inset 3px 0 0 ${BR}}
${S} .header .brand{flex-direction:column;align-items:flex-start;gap:10px}
${S} .header .mark{width:44px;height:44px;border-radius:50%;background:${BR};color:${LBL}}
${S} .brand-text strong{font:700 19px/1.3 "Barlow Condensed",var(--sans);letter-spacing:.08em;color:${INK}}
${S} .brand-text span{font-size:14px;color:#4f4033}
${S} .kicker{margin:0;padding:0;background:none;border:0}
${S} .cr-scale{display:flex;flex-direction:column;gap:8px;font:600 13px/1.2 "Barlow Condensed","Noto Serif Thai",sans-serif;letter-spacing:.1em;color:${INK}}
${S} .cr-sc-t{font-weight:700;color:${BR};border-top:2px solid ${INK};padding-top:10px;width:150px}
${S} .cr-sw{display:flex;align-items:center;gap:10px}
${S} .cr-sw i{width:30px;height:30px;border-radius:50%}
${S} .cr-sw.on i{box-shadow:0 0 0 3px ${LBL},0 0 0 5px ${BR}}
${S} .cr-sw.on{font-weight:700;color:${BR}}
${S} .cr-net{margin-top:10px;font:700 44px/1.1 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${INK};letter-spacing:0}
@media(min-width:721px){html${S}${S}${S} .cr-dark .footer span{color:#d8c8b4}html${S}${S} .cr-r .footer{right:${SW + 40}px}}
${S} h1{font-size:76px;font-weight:700;color:${INK};line-height:1.34}
${S} h2{font-size:44px;font-weight:700;color:${INK}}
${S} h3{font-size:21px;font-weight:700}
${S} p{font-size:17px}
${S} h2+p{margin-top:10px}
${S} .cr-k{font:700 17px/1.3 "Barlow Condensed","Noto Serif Thai",sans-serif;letter-spacing:.14em;color:${BR}}
${S} .cr-dark .cr-k{color:#f0b35a}
${S} .cr-dark :is(.cr-lbl,.cr-card) .cr-k{color:${BR}}
${S} .cr-k+h2{margin-top:8px}
${S} .cr-big{font:700 64px/1.3 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${BR}}
${S} .cr-dark .cr-big{color:#f0b35a}
@keyframes crIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none;filter:none}}
@keyframes crPour{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:crIn}
${S} .slide.active .cr-pour[data-animate]{animation-name:crPour}
/* cover bag */
${S} .cr-lbl{text-align:center;color:${INK}}
${S} .cr-lbl h1{font-size:62px;color:${INK}}
${S} .cr-lbl p{font-size:16px}
${S} .cr-side p{font-size:16px;color:#e8dccb}
${S} .cr-side b{display:block;font:700 30px/1.3 "Barlow Condensed","Noto Serif Thai",sans-serif;color:#f0b35a;letter-spacing:.04em}
/* curve */
${S} .cr-ph{font-size:15px;font-weight:700;text-align:center}
${S} .cr-fc{font-size:15px;line-height:1.4;background:${LBL};padding:6px 10px;border-left:4px solid ${BR}}
/* wheel */
${S} .cr-wl{position:absolute;width:130px;font-size:15px;line-height:1.3;text-align:center;color:#e8dccb}
${S} .cr-wl.hit{color:#f0b35a;font-weight:700}
${S} .cr-wc{position:absolute;width:100px;font-size:14px;font-weight:700;text-align:center;color:#fff;transform:translate(-50%,-50%)}
${S} .cr-found{list-style:none;margin:20px 0 0;padding:0}
${S} .cr-found li{padding:12px 0;border-top:1px solid rgba(245,238,230,.3);font-size:16px;color:#e8dccb}
${S} .cr-found b{display:block;font-size:20px;color:#f0b35a}
/* altitude */
${S} .cr-farm{position:absolute;width:160px;text-align:center;font-size:15px;line-height:1.4;background:${LBL};padding:6px 8px;border:2px solid ${INK}}
${S} .cr-farm b{display:block;font-size:17px}
${S} .cr-farm strong{display:block;font:700 22px/1.2 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${BR}}
${S} .cr-farm.on{background:${BR};color:#fff;border-color:${BR}}${S} .cr-farm.on strong{color:#fde7c4}
/* recipe */
${S} .cr-rec{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 26px;font-size:15px;color:#e8dccb}
${S} .cr-rec b{display:block;font:700 34px/1.2 "Barlow Condensed","Noto Serif Thai",sans-serif;color:#f0b35a}
${S} .cr-pl{position:absolute;font-size:15px;line-height:1.35;color:#e8dccb;text-align:center;width:100px}
${S} .cr-pl b{display:block;color:#fff;font:700 18px/1.2 "Barlow Condensed","Noto Serif Thai",sans-serif}
/* shelf */
${S} .cr-bn{position:absolute;text-align:center;font-size:15px;line-height:1.35;width:122px}
${S} .cr-bn b{display:block;font-size:16px}
${S} .cr-tn{position:absolute;width:200px;text-align:center;font-size:15px;line-height:1.45}
${S} .cr-tn strong{display:block;font:700 26px/1.2 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${BR}}
/* cupping */
${S} .cr-sheet{background:${LBL};box-shadow:0 18px 40px rgba(45,33,26,.25);padding:28px 34px}
${S} .cr-sheet svg{position:absolute;left:0;top:0;width:100%;height:100%}
${S} .cr-row{position:relative;display:grid;grid-template-columns:200px 1fr 70px;height:46px;align-items:center;font-size:16px}
${S} .cr-row b{text-align:right;font:700 22px/1 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${BR}}
${S} .cr-hd{position:relative;height:40px;display:grid;grid-template-columns:200px 1fr 70px;font:700 15px/1.3 "Barlow Condensed","Noto Serif Thai",sans-serif;letter-spacing:.12em;color:#4f4033;padding-bottom:8px}
/* punch card */
${S} .cr-card{background:${LBL};color:${INK};padding:36px 44px;transform:rotate(-2deg);box-shadow:0 20px 40px rgba(0,0,0,.4)}
${S} .cr-card h2{color:${INK};font-size:36px}
${S} .cr-holes{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:22px}
${S} .cr-holes span{height:62px;border:2px dashed ${BR};border-radius:50%/60%;display:grid;place-content:center;font:700 20px/1 "Barlow Condensed","Noto Serif Thai",sans-serif;color:${BR}}
${S} .cr-holes .x{background:${DK};border:2px solid ${DK};color:#f0b35a}
${S} .cr-cta{list-style:none;margin:16px 0 0;padding:0;font-size:17px;color:#e8dccb}
${S} .cr-cta li{padding:10px 0;border-top:1px solid rgba(245,238,230,.3)}

@media(max-width:720px){
  html${S}${S}${S}${S} .header{background:${LBL};padding:14px 22px;box-shadow:none}
  html${S}${S}${S}${S} .header .brand{flex-direction:row;align-items:center}
  ${S} .kicker{display:none}
  ${S} h1{font-size:50px}${S} h2{font-size:32px}
  ${S} .cr-dark .content{color:${CREAM}}
  ${S} .content>.cr-art{height:300px;padding:0 12px}
  ${S} .content>.cr-wide{height:190px}
  ${S} .content>.cr-lbl{background:${LBL};margin:0 22px}
  ${S} .cr-abs{height:auto!important;display:grid;gap:10px;padding:8px 22px!important}
  ${S} .cr-abs>*{position:static!important;transform:none!important;width:auto!important;text-align:left}
  ${S} .cr-wls{display:none}
  ${S} .cr-rec{grid-template-columns:1fr 1fr}
  ${S} .content>.cr-sheet{height:auto;margin:0 12px;padding:16px}
  ${S} .cr-sheet svg{display:none}
  ${S} .cr-row,${S} .cr-hd{grid-template-columns:1fr 60px;height:auto;padding:6px 0;border-bottom:1px solid rgba(45,33,26,.15)}
  ${S} .cr-row>i,${S} .cr-hd>i{display:none}
  ${S} .content>.cr-card{transform:none;margin:0 16px;padding:22px}
  ${S} .cr-holes{grid-template-columns:repeat(5,1fr);gap:8px}${S} .cr-holes span{height:44px}
}
`,
  slides: [
    s(1, "l", true, "ล็อตใหม่", `
<svg class="d cr-art" style="left:${SW}px;top:0;width:${1280 - SW}px;height:${H}px" viewBox="0 0 ${1280 - SW} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => { const x = rnd(i) * (1280 - SW), y = rnd(i + 99) * H; return (x > 300 && x < 800) || (x > 740 && y < 280) || (x < 330 && y > 400 && y < 560) ? "" : bean(x, y, rnd(i + 7) * 360, .8 + rnd(i + 3) * .6); }).join("")}
<g transform="translate(345 50)">${bag(400, 580)}<rect x="56" y="170" width="288" height="300" fill="${LBL}"/><rect x="66" y="180" width="268" height="280" fill="none" stroke="${BR}" stroke-width="2"/></g></svg>
<div class="cr-lbl" style="left:${SW + 345 + 66}px;top:240px;width:268px" data-animate><p class="cr-k">SINGLE ORIGIN · 2570-01</p><h1 data-words>ผาหมอก</h1><p>เชียงราย 1,350 เมตร<br>คั่วกลาง · 250 กรัม</p></div>
<div class="cr-side" style="left:${SW + 50}px;top:440px;width:250px" data-animate><b>ROASTED 02.03.70</b><p>คั่ว 18 กิโลกรัม ได้ 72 ถุง</p></div>
<div class="cr-side" style="left:${SW + 790}px;top:110px;width:260px" data-animate><b>ล็อตแรกของปี</b><p>เมล็ดเก็บเกี่ยวต้นมกราคม 2570 ตากบนแคร่ 21 วัน แล้วพักเมล็ดอีก 4 สัปดาห์ก่อนคั่ว</p></div>`),
    s(2, "r", false, "เส้นคั่ว", `
<div style="left:60px;top:46px;width:640px"><p class="cr-k" data-animate>ROAST LOG · 02.03.2570 · 6 KG BATCH</p><h2 data-words>สิบนาทีสี่สิบวินาที<br>ในหม้อคั่ว</h2></div>
<div class="cr-big" style="left:760px;top:50px;width:300px;text-align:right" data-animate>19%<p style="font:600 16px/1.5 var(--sans);color:${INK}">เวลาช่วงพัฒนา 2 นาที จากเวลาคั่วทั้งหมด</p></div>
<svg class="d cr-art cr-wide" style="left:30px;top:160px;width:1010px;height:500px" viewBox="30 160 1010 500" data-animate role="img" aria-label="เส้นอุณหภูมิเมล็ด เริ่ม 200 องศา ลงต่ำสุด 96 องศาที่นาทีที่ 1.3 แตกครั้งแรกนาทีที่ 8:40 ที่ 196 องศา ยกออกนาทีที่ 10:40 ที่ 210 องศา">${phases.map(([a, b, , c]) => `<rect x="${f(CX(a))}" y="${CY(230)}" width="${f(CX(b) - CX(a))}" height="${f(CY(80) - CY(230))}" fill="${c}"/>`).join("")}${[100, 150, 200].map((c) => `<path d="M${CX(0)} ${CY(c)}H${CX(12)}" stroke="rgba(45,33,26,.25)"/><text x="${CX(0) - 10}" y="${CY(c) + 5}" text-anchor="end" font-size="14" fill="${INK}">${c}°</text>`).join("")}${[0, 2, 4, 6, 8, 10, 12].map((t) => `<text x="${CX(t)}" y="${CY(80) + 22}" text-anchor="middle" font-size="14" fill="${INK}">${t}:00</text>`).join("")}<path d="M${CX(0)} ${CY(80)}H${CX(12)}" stroke="${INK}" stroke-width="2"/>
<path d="${smooth(curve.map(([t, c]) => [CX(t), CY(c)]))}" fill="none" stroke="${BR}" stroke-width="6" stroke-linecap="round"/><path d="M${f(CX(8.67))} ${CY(230)}V${CY(80)}" stroke="${DK}" stroke-width="2" stroke-dasharray="6 6"/><circle cx="${f(CX(8.67))}" cy="${f(CY(196))}" r="10" fill="${DK}"/><circle cx="${f(CX(10.67))}" cy="${f(CY(210))}" r="10" fill="${AM}" stroke="${DK}" stroke-width="3"/><circle cx="${f(CX(1.3))}" cy="${f(CY(96))}" r="7" fill="${BR}"/></svg>
<div class="cr-abs" style="left:0;top:0;width:${1280 - SW}px;height:0">${phases.map(([a, b, t]) => `<p class="cr-ph" style="position:absolute;left:${f(CX(a))}px;top:${f(CY(230) + 8)}px;width:${f(CX(b) - CX(a))}px">${t} ${Math.floor(b - a)}:${String(Math.round((b - a) % 1 * 60)).padStart(2, "0")}</p>`).join("")}
<p class="cr-fc" style="position:absolute;left:${f(CX(8.67) - 250)}px;top:${f(CY(196) - 12)}px;width:230px"><b>แตกครั้งแรก 8:40</b> ที่ 196°C</p><p class="cr-fc" style="position:absolute;left:${f(CX(1.3) + 20)}px;top:${f(CY(96) - 50)}px;width:210px">จุดกลับตัว 96°C ที่ 1:18</p></div>`),
    s(3, "l", true, "วงล้อรส", `
<svg class="d cr-art" style="left:${SW + 30}px;top:0;width:680px;height:680px" viewBox="0 0 680 680" data-animate role="img" aria-label="วงล้อรสสองชั้น ผลไม้ หวาน ถั่วและโกโก้ ดอกไม้ ล็อตนี้พบรสส้ม คาราเมล และดาร์กช็อกโกแลต">${(() => { let a = 0; return wheel.map(([, c, ns]) => { const a0 = a; a += ns.length * step; return `<path d="${arc(70, 160, a0, a)}" fill="${c}" stroke="${DK}" stroke-width="4"/>`; }).join(""); })()}${notes.map(([n, c], i) => `<path d="${arc(166, 270, i * step, (i + 1) * step)}" fill="${c}" opacity="${found.includes(n) ? 1 : .45}" stroke="${DK}" stroke-width="4"/>`).join("")}<circle cx="${WX}" cy="${WY}" r="64" fill="${DK}"/>${found.map((n) => { const i = notes.findIndex((x) => x[0] === n), [x, y] = at(218, (i + .5) * step); return `<circle cx="${x}" cy="${y}" r="10" fill="#fff"/>`; }).join("")}</svg>
<div class="cr-wls" aria-hidden="true" style="left:${SW + 30}px;top:0;width:680px;height:680px">${notes.map(([n], i) => { const m = (i + .5) * step, two = n.length > 10, [x, y] = at(298 + 20 * Math.abs(Math.sin(m * Math.PI / 180)), m); return `<span class="cr-wl${found.includes(n) ? " hit" : ""}" style="left:${f(x - 65)}px;top:${f(y - (two ? 20 : 11))}px">${two ? n.replace("ดาร์ก", "ดาร์ก<br>") : n}</span>`; }).join("")}${(() => { let a = 0; return wheel.map(([t, , ns]) => { const m = a + ns.length * step / 2; a += ns.length * step; const [x, y] = at(115, m); return `<span class="cr-wc" style="left:${x}px;top:${y}px">${t}</span>`; }).join(""); })()}</div>
<div style="left:960px;top:90px;width:290px"><h2 data-words>สามรสที่เจอ<br>ในถ้วยนี้</h2><ul class="cr-found" data-animate><li><b>ส้ม</b>เปรี้ยวสดตอนกาแฟยังร้อน</li><li><b>คาราเมล</b>หวานชัดเมื่ออุ่นลงถึง 60°C</li><li><b>ดาร์กช็อกโกแลต</b>ค้างในคอราวหนึ่งนาที</li></ul><p data-animate style="margin-top:14px;font-size:15px;color:#d8c8b4">กลุ่มรสในวง ผลไม้ หวาน ถั่วและโกโก้ ดอกไม้</p></div>`),
    s(4, "r", false, "ความสูงของไร่", `
<div style="left:60px;top:46px;width:560px"><h2 data-words>ยิ่งสูง ยิ่งสุกช้า</h2><p data-animate>สี่ไร่บนดอยเดียวกัน ผาหมอกอยู่ในแนวหมอกที่ 1,300–1,400 เมตร</p></div>
<svg class="d cr-art cr-wide" style="left:30px;top:180px;width:1040px;height:480px" viewBox="30 180 1040 480" data-animate role="img" aria-label="หน้าตัดภูเขา ไร่บ้านป่ากล้วย 950 เมตร ห้วยน้ำริน 1,150 เมตร ผาหมอก 1,350 เมตร ดอยยอด 1,520 เมตร"><rect x="40" y="${AY(1400)}" width="1020" height="${f(AY(1300) - AY(1400))}" fill="#fff" opacity=".45"/><path d="${prof}" fill="#7a5a3a"/><path d="${prof}" fill="none" stroke="${INK}" stroke-width="3"/>${Array.from({ length: 26 }, (_, i) => { const x = .2 + i * .03, y = AY(alt(x)); return `<circle cx="${f(AX(x))}" cy="${f(y + 14)}" r="7" fill="#4f6b3a"/>`; }).join("")}${[800, 1000, 1200, 1400, 1600].map((a) => `<path d="M40 ${f(AY(a))}h14" stroke="${INK}" stroke-width="2"/><text x="60" y="${f(AY(a) + 5)}" font-size="14" fill="${INK}">${a.toLocaleString("en-US")} ม.</text>`).join("")}${farms.map(([, , , x], i) => `<circle cx="${f(AX(x))}" cy="${f(AY(alt(x)))}" r="${i === 2 ? 12 : 8}" fill="${i === 2 ? BR : LBL}" stroke="${INK}" stroke-width="3"/>`).join("")}</svg>
<div class="cr-abs" style="left:0;top:0;width:${1280 - SW}px;height:0">${farms.map(([n, a, t, x], i) => `<p class="cr-farm${i === 2 ? " on" : ""}" data-animate style="left:${f(AX(x) - 80 + [0, 0, -30, 30][i])}px;top:${f(i === 1 ? AY(a) + 34 : AY(a) - (i === 3 ? 134 : 124))}px"><strong>${a.toLocaleString("en-US")} ม.</strong><b>${n}</b>${t}</p>`).join("")}</div>`),
    s(5, "l", true, "สูตรดริป", `
<svg class="d cr-art cr-pour" style="left:${SW + 30}px;top:40px;width:400px;height:600px" viewBox="0 0 400 600" data-animate aria-hidden="true"><path d="M40 70H360L232 300H168z" fill="#c94f3d"/><path d="M60 70H340" stroke="#f3d2c8" stroke-width="10"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${90 + i * 36} 82Q${170 + i * 10} 200 ${176 + i * 8} 292" fill="none" stroke="#a83a2c" stroke-width="3"/>`).join("")}<path d="M360 110q46 0 46 46t-60 60" fill="none" stroke="#c94f3d" stroke-width="18"/><rect x="120" y="300" width="160" height="22" rx="6" fill="#a83a2c"/><path d="M200 322v40" stroke="${BR}" stroke-width="5" stroke-dasharray="4 8"/>
<path d="M90 360H310V560Q310 590 280 590H120Q90 590 90 560z" fill="none" stroke="#e8dccb" stroke-width="5"/><path d="M95 450H305V558Q305 585 280 585H120Q95 585 95 558z" fill="#4a2410"/><path d="M310 400q40 0 40 40v60q0 30-40 30" fill="none" stroke="#e8dccb" stroke-width="6"/><path d="M200 20v40" stroke="#e8dccb" stroke-width="4"/><path d="M150 0q50 10 50 40" fill="none" stroke="#e8dccb" stroke-width="4" opacity=".5"/></svg>
<div style="left:640px;top:56px;width:560px"><p class="cr-k" data-animate>V60 · 1 ถ้วย</p><h2 data-words>สี่รอบเท ในสามนาที</h2></div>
<div class="cr-rec" style="left:640px;top:166px;width:600px" data-animate><p><b>15 ก.</b>กาแฟบดกลางละเอียด</p><p><b>250 ก.</b>น้ำทั้งหมด</p><p><b>92°C</b>อุณหภูมิน้ำ</p><p><b>1:16.7</b>อัตราส่วน</p></div>
<svg class="d cr-art cr-wide" style="left:620px;top:300px;width:600px;height:340px" viewBox="620 300 600 340" data-animate role="img" aria-label="น้ำสะสมตามเวลา บลูม 40 กรัมที่ 0:00 รวม 120 กรัมที่ 0:45 รวม 200 กรัมที่ 1:30 รวม 250 กรัมที่ 2:10 กาแฟไหลหมดที่ 3:00"><path d="M${PX(0)} ${PY(0)}H${PX(180)}" stroke="#8a7a6a" stroke-width="2"/>${[0, 60, 120, 180].map((t) => `<text x="${PX(t)}" y="${PY(0) + 24}" text-anchor="middle" font-size="14" fill="#d8c8b4">${t / 60}:00</text>`).join("")}<path d="${stair}L${PX(180)} ${PY(0)}L${PX(0)} ${PY(0)}z" fill="#4a2410"/><path d="${stair}" fill="none" stroke="#f0b35a" stroke-width="5"/></svg>
<div class="cr-abs" style="left:0;top:0;width:1280px;height:0">${pours.map(([t, g, n]) => `<p class="cr-pl" style="left:${f(PX(t + 6) - 50)}px;top:${f(PY(g) - 58)}px"><b>${g} ก.</b>${n} ${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}</p>`).join("")}</div>`),
    s(6, "r", false, "ชั้นวางร้าน", `
<div style="left:60px;top:40px;width:700px"><h2 data-words>สี่ถุงบนชั้นเดือนนี้</h2></div>
<svg class="d cr-art cr-wide" style="left:20px;top:130px;width:1060px;height:550px" viewBox="20 130 1060 550" aria-hidden="true"><rect x="30" y="470" width="1030" height="30" fill="#6b4423"/><rect x="30" y="500" width="1030" height="10" fill="#4a2e16"/><path d="M40 510v170M1050 510v170" stroke="#4a2e16" stroke-width="14"/>${shelf.map(([, , , , , h, c], i) => { const x = 150 + i * 250 - 85; return `<g transform="translate(${x} ${470 - h})">${bag(170, h, c, i === 2 ? "#000" : "rgba(0,0,0,.28)")}<rect x="22" y="${h * .3}" width="126" height="${h * .42}" fill="${shelf[i][7]}"/><g transform="translate(36 ${f(h * .66)})">${roast.map(([, rc], k) => `<circle cx="${k * 24}" cy="0" r="${k === shelf[i][2] ? 8 : 5}" fill="${rc}"/>`).join("")}</g></g>`; }).join("")}</svg>
<div class="cr-abs" style="left:0;top:0;width:${1280 - SW}px;height:0">${shelf.map(([n, r, , , , h], i) => `<p class="cr-bn" data-animate style="left:${89 + i * 250}px;top:${f(470 - h + h * .32)}px;color:${INK}"><b>${n}</b>คั่ว${r}</p>`).join("")}${shelf.map(([, , , t, p], i) => `<p class="cr-tn" data-animate style="left:${50 + i * 250}px;top:530px"><strong>${p} บาท</strong>${t}</p>`).join("")}</div>`),
    s(7, "l", false, "ใบให้คะแนน", `
<div class="cr-sheet" style="left:${SW + 40}px;top:28px;width:780px;height:624px" data-animate><svg viewBox="0 0 780 624" aria-hidden="true">${[6, 7, 8, 9, 10].map((v) => `<path d="M${QX(v) - 34 + 34} 64V600" stroke="rgba(45,33,26,.18)" stroke-width="2"/><text x="${QX(v)}" y="56" text-anchor="middle" font-size="14" font-family="Barlow Condensed,sans-serif" fill="#4f4033">${v}</text>`).join("")}${cup.map(([, v], i) => `<path d="M${QX(6)} ${91 + i * 46}H${QX(10)}" stroke="rgba(45,33,26,.3)" stroke-width="2"/><circle cx="${f(QX(v))}" cy="${91 + i * 46}" r="10" fill="none" stroke="${BR}" stroke-width="4"/>`).join("")}</svg>
<div class="cr-hd"><span>หัวข้อ</span><i></i><span style="text-align:right">คะแนน</span></div>${cup.map(([n, v]) => `<div class="cr-row"><span>${n}</span><i></i><b>${v.toFixed(2)}</b></div>`).join("")}</div>
<div style="left:1040px;top:60px;width:210px"><p class="cr-k" data-animate>CUPPING · 06.03.70</p><h2 data-words style="font-size:38px">คะแนนรวม</h2><p class="cr-big" data-animate>${cupTotal.toFixed(2)}</p><p data-animate style="font-size:16px">ชิม 5 ถ้วย ผู้ชิม 3 คน ล็อตนี้ผ่านเกณฑ์กาแฟพิเศษที่ 80 คะแนน</p></div>`),
    s(8, "r", true, "สมาชิกรายเดือน", `
<div class="cr-card" style="left:120px;top:150px;width:660px"><p class="cr-k" data-animate>MEMBER CARD · ROUND 2570</p><h2>สะสมครบสิบถุง ถุงที่สิบเอ็ดเราส่งให้</h2><div class="cr-holes" data-animate>${Array.from({ length: 10 }, (_, i) => `<span class="${i < 3 ? "x" : ""}">${i + 1}</span>`).join("")}</div></div>
<div style="left:820px;top:170px;width:240px"><p class="cr-big" data-animate>590 บาท</p><ul class="cr-cta" data-animate><li>250 กรัมต่อเดือน ส่งทุกวันที่ 5</li><li>รอบแรก 5 เมษายน 2570</li><li>LINE @darkroastclub</li></ul></div>`),
  ].join("\n"),
};
