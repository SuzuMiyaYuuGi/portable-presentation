// Letterpress: every slide is a printer's forme. A steel chase locks the page; wooden furniture blocks of uneven size
// pack the space between chase and paper, and their thickness changes per slide, so the printed area moves and resizes.
import { shellCss, slide } from "./_shell.mjs";
const id = "letterpress", S = `[data-style="${id}"]`;
const ID = "PAPER & TYPE · ตัวอย่าง";
const INK = "#2f2a24", RED = "#7f1d1d", PAPER = "#efe7d5", STEEL = "#3d3a36", WOOD = "#c79d62", GOLD = "#b68b40";
const N = 8, H = 676;
// furniture: [left, top, right, bottom] thickness inside the chase (bed = 24..1256 × 40..676)
const furn = ([L, T, R, B], k) => {
  const out = [], len = [180, 120, 260, 90, 210, 150, 310];
  const run = (x, y, size, th, horiz, j) => { for (let p = 0, i = 0; p < size; i++) { let w = Math.min(size - p, len[(i + j) % 7]); if (size - p - w < 70) w = size - p; out.push(horiz ? [x + p, y, w, th] : [x, y + p, th, w]); p += w; } };
  run(24, 40, 1232, T, true, k); run(24, H - B, 1232, B, true, k + 3); run(24, 40 + T, H - 40 - T - B, L, false, k + 1); run(1256 - R, 40 + T, H - 40 - T - B, R, false, k + 5);
  const grain = out.map(([x, y, w, h]) => w > h ? `M${x + 6} ${y + h * 0.35}H${x + w - 6}M${x + 6} ${y + h * 0.68}H${x + w * 0.7}` : `M${x + w * 0.35} ${y + 6}V${y + h - 6}M${x + w * 0.68} ${y + 6}V${y + h * 0.7}`).join("");
  return `<svg class="bed" viewBox="0 0 1280 ${H}" aria-hidden="true"><rect x="22" y="38" width="1236" height="${H - 36}" fill="none" stroke="#6b665e" stroke-width="3"/><rect x="${24 + L}" y="${40 + T}" width="${1232 - L - R}" height="${H - 40 - T - B}" fill="${PAPER}"/>${out.map(([x, y, w, h]) => `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="2" fill="${WOOD}" stroke="#7a5a2c" stroke-width="2"/>`).join("")}<path d="${grain}" stroke="#9b7440" stroke-width="1.5" fill="none" opacity=".7"/></svg>`;
};
const F = [[40, 36, 40, 36], [30, 30, 30, 30], [120, 48, 60, 40], [50, 90, 50, 120], [160, 60, 160, 70], [60, 40, 380, 40], [40, 30, 40, 40], [210, 40, 210, 40]];
const s = (n, section, body) => slide({ cls: "lp", brand: ID, section, foot: "หนังสือบทกวี เมล็ดฝน · พิมพ์ครั้งที่ 1 · 2570", n, total: N }, furn(F[n - 1], n) + body, n === 1);
const ink = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const pile = [["ร่างแบบ", "4–10 ม.ค.", "จัดหน้า 48 หน้า บนกระดาษกราฟ"], ["เรียงตัว", "11–20 ม.ค.", "ตัวเรียงไทย 14 พอยต์ ราว 9,600 ตัว"], ["พิสูจน์อักษร", "21–23 ม.ค.", "สองรอบ ผู้เขียนอ่านเองรอบสุดท้าย"], ["พิมพ์สีแดง", "24–27 ม.ค.", "หัวเรื่องและเลขหน้า 500 ชุด"], ["พิมพ์สีดำ", "28 ม.ค.–3 ก.พ.", "เนื้อบทกวี ตรวจแรงกดทุก 50 แผ่น"], ["พับ เย็บ ตัด", "4–10 ก.พ.", "เย็บกี่ด้วยด้ายฝ้าย 3 เข็ม"]];
const stock = [["ฝ้ายร้อยเปอร์เซ็นต์", 300, "ฝ้าย 100%", 42, "#f6f1e4", 430], ["สาลังกอนญี่ปุ่น", 120, "ใยปอ 70%", 18, "#e9e4d8", 330], ["กระดาษสาเชียงใหม่", 90, "ปอสา 100%", 12, "#ddd0b3", 380], ["คราฟต์รีไซเคิล", 250, "รีไซเคิล 80%", 9, "#b68f5f", 280], ["ปกแข็งสีหมึก", 400, "ฝ้าย 60%", 36, "#3a3631", 360]];

export default {
  id, name: "Letterpress Paper", category: "culture", register: "storytelling", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Pridi:wght@300;400;600;700&display=swap",
  icons: [["stamp", "regular"]],
  routing: {
    useWhen: "งานพิมพ์ทำมือ หนังสือทำเล่มเอง การ์ดเชิญ ร้านคราฟต์ งานที่อยากให้คนรู้สึกถึงวัสดุและฝีมือ",
    fonts: "Libre Baskerville EN · Pridi TH",
    grammar: "แท่นเรียงพิมพ์ กรอบเหล็กหนาล็อกหน้า ไม้หมอนขนาดไม่เท่ากันกั้นช่อง ตัวอักษรกดลึก ถาดตัวเรียง ใบพิสูจน์อักษร แถบหมึก กองกระดาษ",
    avoid: "ไล่สีสด เงาฟุ้ง รูปถ่าย และไอคอนจำนวนมาก",
  },
  css: shellCss(id, { a1: RED, a2: STEEL, a3: GOLD, bg0: STEEL, bg1: PAPER, ink: INK, muted: "#5d5347", line: "rgba(47,42,36,.2)", soft: "#e1d4ba" },
    { display: '"Pridi","Libre Baskerville",serif', stage: H, sans: '"Pridi",serif' }) + String.raw`
${S} .slide{--slide-bg:${STEEL};background:${STEEL};color:${INK}}
html${S}${S} .header{left:30px;top:6px;height:30px;padding:0}
@media(min-width:721px){${S} .header{--hdr-ink:#f3ead7;--hdr-muted:#d9ccb3}html${S}${S}${S} .footer span{color:#e6dac2;opacity:1}}
html${S}${S} .footer{background:none}
${S} .header .brand{gap:10px}${S} .header .mark{width:24px;height:24px;color:${GOLD}}
${S} .brand-text{display:flex;gap:16px;align-items:baseline}
${S} .brand-text strong{font:700 13px/1.3 "Libre Baskerville","Pridi",serif;letter-spacing:.14em}
${S} .brand-text span{font-size:13px}
${S} .bed{left:0;top:0;width:1280px;height:${H}px}
${S} h1{font-size:60px;font-weight:700}
${S} h2{font-size:38px;font-weight:700;color:${RED}}
${S} h3{font-size:20px;font-weight:600}
${S} p,${S} li{font-size:17px;line-height:1.6}
${S} .deb{text-shadow:0 1.5px 0 rgba(255,255,255,.75),0 -1px 0 rgba(0,0,0,.28)}
${S} .lb{display:block;margin-bottom:8px;font:700 13px/1.4 "Libre Baskerville","Pridi",serif;letter-spacing:.16em;color:${RED}}
@keyframes lpPress{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:lpPress;animation-duration:.5s}

/* 1 · one word over three lines */
${S} .word{left:96px;top:86px;width:760px;font:700 172px/178px "Libre Baskerville","Pridi",serif;color:${RED};letter-spacing:-.02em}
${S} .w-side{left:860px;top:400px;width:340px;border-top:3px solid ${INK};padding-top:12px}
html${S}${S} .w-side h1{font-size:40px;line-height:1.36}
/* 2 · type case */
${S} .case{left:54px;top:70px;width:1172px;height:576px;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(3,1fr);gap:7px;background:#7a5a2c;border:7px solid #7a5a2c}
${S} .case>div{background:#e9dcc0;padding:10px 14px;box-shadow:inset 0 3px 6px rgba(47,42,36,.25);display:flex;flex-direction:column;justify-content:flex-end}
${S} .case b{font:700 64px/1.1 "Libre Baskerville","Pridi",serif;color:${INK};margin-bottom:auto}
${S} .case p{font-size:15px;line-height:1.45}
${S} .case .t{background:${PAPER};justify-content:center}
/* 3 · proof */
${S} .pf{left:190px;top:110px;width:760px;height:500px}
${S} .pf svg{position:absolute;inset:0;width:100%;height:100%}
${S} .pf-t{left:250px;top:150px;width:560px}
${S} .pf-t p{font-size:23px;line-height:1.9}
${S} .er{text-decoration:underline wavy ${RED} 2px;text-underline-offset:7px;text-decoration-skip-ink:none}
${S} .rn,${S} .pn b{color:${RED};font:700 15px/1 "Libre Baskerville","Pridi",serif;vertical-align:super}
${S} .pn{left:968px;top:150px;width:230px;list-style:none;margin:0;padding:0}
${S} .pn li{font:italic 17px/1.5 "Pridi",serif;color:${RED};border-left:2px solid ${RED};padding:2px 0 2px 10px;margin-bottom:20px}
/* 4 · ink ladder */
${S} .il-h{left:94px;top:150px;width:520px}
${S} .il{left:94px;top:262px;width:1092px;height:300px}
${S} .il svg{position:absolute;left:0;top:0;width:100%;height:218px}
${S} .il .v{position:absolute;top:226px;width:9%;text-align:center;font-size:15px;line-height:1.5}
${S} .il .v b{display:block;font:700 20px/1.3 "Libre Baskerville","Pridi",serif}
${S} .il-n{left:660px;top:150px;width:520px}
/* 5 · one large justified paragraph */
${S} .big{left:220px;top:110px;width:840px;font-size:39.5px;line-height:1.72;text-align:justify;text-justify:inter-character}
${S} .big::first-line{color:${RED}}
${S} .sig5{left:220px;top:572px;width:840px;text-align:right;font-style:italic}
/* 6 · paper pile */
${S} .pl-h{left:92px;top:90px;width:520px}
${S} .pile{left:92px;top:190px;width:760px;height:440px}
${S} .pile svg{position:absolute;inset:0;width:100%;height:100%}
${S} .pile .sh{position:absolute;display:grid;grid-template-columns:150px 140px 1fr;gap:12px;align-items:baseline;width:560px}
${S} .pile .sh b{font-size:19px}${S} .pile .sh span{font-size:15px;color:#5d5347}${S} .pile .sh p{font-size:16px}
/* 7 · torn paper tabs */
${S} .tb-h{left:820px;top:96px;width:380px}
${S} .tabs7{left:70px;top:70px;width:720px;height:576px}
${S} .tabs7 svg{position:absolute;inset:0;width:100%;height:100%}
${S} .tab{position:absolute;top:48px;width:118px;padding:0 10px}
${S} .tab h3{font-size:17px;line-height:1.4}
${S} .tab p{font-size:15px;line-height:1.5}
${S} .tab b{font:700 26px/1.3 "Libre Baskerville","Pridi",serif;display:block;margin-top:6px}
${S} .tb-n{left:820px;top:330px;width:380px}
/* 8 · colophon */
${S} .orn{left:560px;top:150px;width:160px;height:120px}
${S} .colo{left:390px;top:430px;width:500px;text-align:center}
${S} .colo p{font-size:16px;line-height:1.75}
${S} .colo h2{font-size:22px;color:${INK};letter-spacing:.2em;font-family:"Libre Baskerville","Pridi",serif}

@media(max-width:720px){
  ${S} .slide{--slide-bg:${PAPER};background:${PAPER}}
  ${S} .bed,${S} .orn{display:none}
  ${S} .word{font-size:96px;line-height:1.05}
  ${S} .case{height:auto;grid-template-columns:1fr 1fr;grid-template-rows:none;margin:0 22px;padding:0!important}
  ${S} .case>div{grid-column:auto!important;grid-row:auto!important;min-height:120px}
  ${S} .case .t{grid-column:1/-1!important}
  ${S} .case b{font-size:44px}
  ${S} .pf{display:none}
  ${S} .pf-t p{font-size:18px}
  ${S} .il{height:auto}${S} .il svg{position:relative;height:150px}
  ${S} .il .vs{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
  ${S} .il .v{position:static;width:auto}
  ${S} .big{font-size:24px;text-align:left}
  ${S} .pile{height:auto}${S} .pile svg{display:none}
  ${S} .pile .sh{position:static;width:auto;grid-template-columns:1fr;gap:0;border-top:2px solid ${INK};padding:10px 0}
  ${S} .tabs7{height:auto}${S} .tabs7 svg{display:none}
  ${S} .tabs7 .tab{position:static;width:auto;padding:10px 12px;margin-bottom:8px;background:var(--c);color:var(--k)}
}
`,
  slides: [
    s(1, "ปก", `
<div class="word deb" aria-hidden="true" data-animate>LET<br>TER<br>PRESS</div>
<div class="w-side" data-animate><p class="lb">PAPER &amp; TYPE · 2570</p><h1 data-words>พิมพ์บทกวี<br>เมล็ดฝน 500 เล่ม<br>ด้วยมือทีละแผ่น</h1></div>`),
    s(2, "ถาดตัวเรียง", `
<div class="case" data-animate>
<div class="t" style="grid-column:span 3;grid-row:span 2"><p class="lb">TYPE CASE</p><h2 style="margin-top:6px">ในถาดเดียว<br>มีทั้งเล่ม</h2></div>
<div style="grid-column:span 2"><b>ก</b><p>ตัวเรียงไทย 14 พอยต์ 1,240 ตัว</p></div>
<div><b>&amp;</b><p>เครื่องหมาย 38 แบบ</p></div>
<div style="grid-column:span 2;grid-row:span 2"><b>๑</b><p>เลขไทยสำหรับเลขหน้า 48 หน้า และเลขบทกวี 31 บท</p></div>
<div><b>ฝ</b><p>ตัวที่ใช้มากในเล่มนี้ 412 ครั้ง</p></div>
<div style="grid-column:span 2"><b>—</b><p>ตัวเว้นวรรคทองเหลือง 6 ขนาด</p></div>
<div style="grid-column:span 2"><b>R</b><p>ตัวโรมันสำหรับหน้าลิขสิทธิ์</p></div>
<div style="grid-column:span 3"><b>❦</b><p>ลายดอกไม้ประดับ 1 ตัว ใช้ครั้งเดียวในหน้าสุดท้าย</p></div>
<div style="grid-column:span 2"><b>ๆ</b><p>ไม้ยมก 60 ตัว</p></div>
<div></div></div>`),
    s(3, "พิสูจน์อักษร", `
<div class="pf" aria-hidden="true"><svg viewBox="0 0 760 500"><rect x="40" y="30" width="680" height="440" fill="#fbf7ee" stroke="#d6c8ad"/><path d="M40 0v18M0 30h28M720 0v18M732 30h28M40 500v-18M0 470h28M720 500v-18M732 470h28" stroke="${INK}" stroke-width="1.5"/>${[[380, 12], [380, 488], [12, 250], [748, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="${INK}" stroke-width="1.5"/><path d="M${x - 13} ${y}h26M${x} ${y - 13}v26" stroke="${INK}" stroke-width="1.5"/>`).join("")}</svg></div>
<div class="pf-t" data-animate><p class="lb">PROOF 2 · 22 ม.ค. 2570</p><h2 style="font-size:30px;margin:6px 0 10px">บทที่ ๗ <span class="er">ฝนเดิอนหก</span><b class="rn">1</b></h2><p>เมล็ดฝนแรกตกลงบนหลังคา<span class="er">สังกะสี</span><b class="rn">2</b><br>แม่ลุกไปรองน้ำ<span class="er">ด้วยขัน</span><b class="rn">3</b>ใบเก่า<br>เสียงนั้นยังอยู่ในหูทุกเดือนหก<br><span class="er">แม้บ้านหลังนั้นจะไม่อยู่แล้ว</span><b class="rn">4</b><br>ฝนยังหาทางกลับมาเสมอ<br>เหมือนคนที่ไม่เคยลืมที่อยู่</p></div>
<ol class="pn" data-animate><li><b>1</b> แก้ "เดิอน" เป็น "เดือน"</li><li><b>2</b> ตัดวรรคก่อนคำนี้ออก</li><li><b>3</b> เว้นวรรคหนึ่งช่องหลังคำนี้</li><li><b>4</b> ตั้งเป็นตัวเอน</li></ol>`),
    s(4, "ปริมาณหมึก", `
<div class="il-h"><p class="lb">INK LADDER</p><h2 data-words>หมึกแดงหนึ่งสี<br>สิบระดับความเข้ม</h2></div>
<p class="il-n" data-animate>พิมพ์หัวเรื่องเต็มสีใช้หมึก 42 กรัมต่อ 500 แผ่น ระดับ 40% ใช้เพียง 17 กรัม แต่ลายเส้นบางจะขาดง่ายบนกระดาษสา</p>
<div class="il" role="img" aria-label="ความเข้มหมึก 10 ถึง 100 เปอร์เซ็นต์ ใช้หมึก ${ink.map((p) => `${p}% ${Math.round(0.42 * p)} กรัม`).join(" ")}" data-animate>
<svg viewBox="0 0 1092 240" preserveAspectRatio="none" aria-hidden="true">${ink.map((p, i) => `<rect x="${i * 109.2 + 6}" y="${240 - p * 2.38}" width="97" height="${p * 2.38}" fill="${RED}" fill-opacity="${p / 100}" stroke="${INK}" stroke-width="1.5"/>`).join("")}</svg>
<div class="vs">${ink.map((p, i) => `<p class="v" style="left:${i * 10 + 0.5}%" aria-hidden="true"><b>${p}%</b>${Math.round(0.42 * p)} กรัม</p>`).join("")}</div></div>`),
    s(5, "คำนำ", `
<p class="big" data-animate>บทกวีสามสิบเอ็ดบทในเล่มนี้เขียนในฤดูฝนสามปีติดกัน เราเลือกพิมพ์ด้วยตัวเรียงเพราะอยากให้ทุกคำมีน้ำหนักจริง นิ้วของคนอ่านจะรู้สึกถึงรอยกดก่อนที่ตาจะอ่านจบ และหน้ากระดาษจะเก็บรอยนั้นไว้นานกว่าความจำของเรา</p>
<p class="sig5" data-animate>ศิรินภา ธารทอง ผู้เขียน · มกราคม 2570</p>`),
    s(6, "ขั้นตอนพิมพ์", `
<div class="pl-h" style="left:92px"><p class="lb">PRESS RUN</p><h2 data-words>หกชั้นของงานหนึ่งเล่ม</h2></div>
<div class="pile" data-animate>
<svg viewBox="0 0 760 440" aria-hidden="true">${pile.map((_, i) => `<path d="M${i * 22 + 4} ${i * 62 + 6}h600l6 ${i === 5 ? 118 : 70}h-600z" fill="${["#f6f1e4", "#efe6d3", "#f3ecdc", "#e9dfca", "#f6f1e4", "#fbf7ee"][i]}" stroke="${INK}" stroke-width="1.5"/>`).join("")}<path d="M${5 * 22 + 4} ${5 * 62 + 6}h600" stroke="${RED}" stroke-width="5"/></svg>
${pile.map(([a, d, t], i) => `<div class="sh" style="left:${i * 22 + 26}px;top:${i * 62 + 18}px"><b>${i + 1} ${a}</b><span>${d}</span><p>${t}</p></div>`).join("")}</div>`),
    s(7, "กระดาษ", `
<div class="tabs7" data-animate>
<svg viewBox="0 0 720 576" aria-hidden="true"><rect x="0" y="0" width="720" height="34" fill="${STEEL}"/>${stock.map(([, , , , c, h], i) => { const x = 10 + i * 142; let d = `M${x} 34h126V${h}`; for (let k = 0; k < 9; k++) d += `L${x + 126 - (k + 1) * 14} ${h + ((k * 7) % 5) * 4 - 6}`; return `<path d="${d}z" fill="${c}" stroke="#7a6a52" stroke-width="1"/><circle cx="${x + 63}" cy="17" r="7" fill="${GOLD}"/>`; }).join("")}</svg>
${stock.map(([n, g, f, p, c], i) => `<div class="tab" style="left:${10 + i * 142}px;--c:${c};--k:${i === 4 ? "#f6f1e4" : INK};${i === 4 ? "color:#f6f1e4" : ""}"><h3>${n}</h3><p>${g} แกรม<br>${f}</p><b>฿${p}</b><p>ต่อแผ่น</p></div>`).join("")}</div>
<div class="tb-h"><p class="lb">PAPER STOCK</p><h2 data-words>ห้ากระดาษ<br>ที่ทดลองกด</h2></div>
<p class="tb-n" data-animate>เนื้อในใช้สาลังกอนญี่ปุ่น เพราะรับรอยกดลึกโดยไม่ทะลุด้านหลัง ปกใช้ปกแข็งสีหมึกกับตัวพิมพ์ทองคำเปลว ต้นทุนกระดาษรวม 31,500 บาทสำหรับ 500 เล่ม</p>`),
    s(8, "ท้ายเล่ม", `
<svg class="d orn" viewBox="0 0 160 120" aria-hidden="true"><path d="M80 18c-20 0-34 18-22 34 8 10 22 6 22-6 0 12 14 16 22 6 12-16-2-34-22-34zM80 52v50M50 78c10-10 20-10 30 0 10-10 20-10 30 0" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><path d="M10 60h30M120 60h30" stroke="${INK}" stroke-width="2"/></svg>
<div class="colo" data-animate><h2>COLOPHON</h2><p>เรียงด้วยตัวพิมพ์ไทยขนาด 14 พอยต์ บนแท่นพิมพ์มือหมุนรุ่นปี 2499<br>พิมพ์สองสีบนกระดาษสาลังกอน 120 แกรม จำนวน 500 เล่ม<br>วางจำหน่ายวันที่ 14 กุมภาพันธ์ 2570 · paper@example.org</p></div>`),
  ].join("\n").replace(/="[^"]*"/g, (a) => a.replace(/\d+\.\d{2,}/g, (m) => String(+(+m).toFixed(1)))),
};
