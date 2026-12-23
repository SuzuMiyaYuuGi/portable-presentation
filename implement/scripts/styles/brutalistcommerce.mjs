// Neo Brutalist Commerce: a raw store page. A row of thick nav cells on top, the price is always the
// largest thing on the slide, and the footer is a sticky black cart bar. 3px borders, hard 8px shadows, no radius.
import { shellCss, slide } from "./_shell.mjs";
const id = "brutalistcommerce", S = `[data-style="${id}"]`;
const Y = "#f4d35e", K = "#101820", R = "#ee6c4d", BG = "#f8f5ed", W = "#fffdf7", MU = "#45515d";
const N = 8;
const nav = (on) => `<nav class="nv" aria-hidden="true">${["เก้าอี้", "โต๊ะ", "ชั้นวาง", "ไฟ", "ตะกร้า (1)"].map((t) => `<span class="${t === on ? "on" : ""}">${t}</span>`).join("")}</nav>`;
const s = (n, cls, section, on, body) => slide({ cls: "bc " + cls, brand: "HARD OBJECTS · ตัวอย่าง", section, foot: `ตะกร้า 1 ชิ้น · STOOL 04 · ${n < 5 ? "2,490" : "1,990"} บาท · ข้อมูลสมมติ`, n, total: N }, nav(on) + body, n === 1);
const f1 = (v) => v.toFixed(1);
// isometric folded-steel stool; s = scale, (cx, cy) = floor origin
const stool = (cx, cy, k, top = Y, side = K, mid = "#3a4652") => {
  const P = (x, y, z) => `${f1(cx + (x - y) * 0.866 * k)} ${f1(cy + (x + y) * 0.5 * k - z * k)}`;
  const face = (pts, f) => `<path d="M${pts.map((p) => P(...p)).join("L")}z" fill="${f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  return face([[0, 40, 0], [0, 40, 45], [3, 40, 45], [3, 40, 0]], mid) // left panel edge
    + face([[40, 0, 0], [40, 0, 45], [40, 40, 45], [40, 40, 0], [40, 32, 0], [40, 32, 14], [40, 8, 14], [40, 8, 0]], side) // right panel with arch
    + face([[0, 40, 42], [40, 40, 42], [40, 40, 45], [0, 40, 45]], mid) // seat front edge
    + face([[0, 0, 45], [40, 0, 45], [40, 40, 45], [0, 40, 45]], top) // seat
    + `<path d="M${P(14, 14, 45)}L${P(26, 26, 45)}M${P(14, 26, 45)}L${P(26, 14, 45)}" stroke="${K}" stroke-width="2" opacity=".5"/>`;
};
// receipt lines (baht) sum to 1,910; margin 580; total 2,490
const cost = [["เหล็กแผ่น 3 มม.", 620], ["ตัดและพับด้วยเลเซอร์", 380], ["ค่าแรงช่างเชื่อม", 410], ["พ่นสีฝุ่นสองชั้น", 260], ["กล่องกระดาษลูกฟูก", 90], ["ค่าส่งทั่วประเทศ", 150], ["กำไรร้าน", 580]];
const reviews = [[5, 212], [4, 64], [3, 18], [2, 6], [1, 4]];
const rv = reviews.reduce((a, [, c]) => a + c, 0); // 304
const avg = reviews.reduce((a, [st, c]) => a + st * c, 0) / rv; // 4.56
const cats = [["เก้าอี้", 6, "1,290"], ["โต๊ะ", 4, "3,900"], ["ชั้นวาง", 3, "2,200"], ["ไฟ", 5, "890"]];
const zig = Array.from({ length: 20 }, (_, i) => `L${380 - i * 19 - 9.5} 576L${380 - (i + 1) * 19} 566`).join("");

export default {
  id, name: "Neo Brutalist Commerce", category: "product", register: "product", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap",
  icons: [["shopping-bag", "bold"]],
  routing: {
    useWhen: "ร้านค้าออนไลน์ เปิดตัวสินค้าหนึ่งชิ้น เซลระยะสั้น และแบรนด์ที่กล้าเปิดต้นทุน",
    fonts: "Space Mono EN · IBM Plex Sans Thai TH",
    grammar: "หน้าร้านดิบ ช่องเมนูขอบหนาด้านบน ราคาใหญ่ที่สุดในหน้า แถบตะกร้าสีดำติดด้านล่าง ขอบ 3px เงาแข็ง ใบเสร็จยาวเต็มความสูง",
    avoid: "แบรนด์หรูที่ต้องการความนุ่มนวล งานราชการ และภาพถ่ายบรรยากาศ",
  },
  css: shellCss(id, { a1: Y, a2: K, a3: R, bg0: BG, bg1: W, ink: K, muted: MU, line: K, soft: "#e8e1cc" },
    { display: '"Space Mono","IBM Plex Sans Thai",monospace', stage: 640, sans: '"IBM Plex Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
${S} h1,${S} h2,${S} h3{font-family:"IBM Plex Sans Thai",sans-serif;font-weight:700}
${S} h1{font-size:56px}${S} h2{font-size:42px}${S} h3{font-size:21px}
${S} p{font-size:17px}
${S} .mono{font-family:"Space Mono","IBM Plex Sans Thai",monospace;font-weight:700;letter-spacing:-.02em}
${S} .price{font:700 120px/1.55 "Space Mono","IBM Plex Sans Thai",monospace;letter-spacing:-.05em;padding:.06em 0}
${S} .bx{border:3px solid ${K};background:${W};box-shadow:8px 8px 0 ${K}}
html${S}${S} .header{left:0;top:0;width:300px;height:64px;padding:0 18px;background:${K};border-right:3px solid ${K};display:flex;align-items:center}
@media(min-width:721px){${S} .header{--hdr-ink:${Y};--hdr-muted:#e8e1cc}}
${S} .header .mark{width:36px;height:36px;border-radius:0;background:${Y};color:${K}}
${S} .brand-text strong{font:700 13px/1.3 "Space Mono","IBM Plex Sans Thai",monospace}
${S} .brand-text span{font-size:13px}
${S} .nv{left:300px;top:0;width:980px;height:64px;display:grid;grid-template-columns:repeat(4,1fr) 1.4fr;border-bottom:3px solid ${K};background:${W}}
${S} .nv span{display:flex;align-items:center;justify-content:center;border-right:3px solid ${K};font:700 18px "IBM Plex Sans Thai",sans-serif}
${S} .nv span:last-child{border:0;background:${Y}}
${S} .nv span.on{background:${K};color:${W}}
html${S}${S} .footer{left:0;right:0;width:auto;height:80px;padding:0 40px;justify-content:space-between;background:${K};font:700 15px "Space Mono","IBM Plex Sans Thai",monospace}
@media(min-width:721px){html${S}${S}${S} .footer span,html${S}${S}${S} .footer span:first-child{color:${Y}}}
@keyframes bcSlam{from{opacity:0;transform:translate(-10px,-10px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:bcSlam;animation-duration:.35s;animation-timing-function:steps(4)}
${S} .slide.active [data-words] .w{animation-name:bcSlam}

/* 1 split */
${S} .c1-l{left:0;top:64px;width:637px;height:430px;padding:40px 44px;background:${W}}
${S} .c1-l .mono{display:block;font-size:100px;line-height:1.55}
${S} .c1-l h1{font-size:40px;margin-top:4px}
${S} .c1-l p{margin-top:10px;color:${MU}}
${S} .c1-r{left:643px;top:64px;width:637px;height:430px;padding:40px 44px;background:${Y}}
${S} .c1-r .price{font-size:150px;line-height:1.55}
${S} .c1-r p{font:700 20px "Space Mono","IBM Plex Sans Thai",monospace}
${S} .c1-line{left:637px;top:64px;width:6px;height:430px;background:${K}}
${S} .c1-cta{left:0;top:494px;width:1280px;height:146px;border-top:6px solid ${K};background:${R};display:flex;align-items:center;justify-content:space-between;padding:0 44px}
${S} .c1-cta b{font:700 64px/1.3 "IBM Plex Sans Thai",sans-serif;color:${K}}
${S} .c1-cta span{font:700 24px "Space Mono","IBM Plex Sans Thai",monospace;border:3px solid ${K};background:${W};padding:10px 22px}
/* 2 product page */
${S} .th2{left:40px;width:96px;height:96px;padding:0;border:3px solid ${K};background:${W}}
${S} .th2.on{background:${Y}}
${S} .main2{left:160px;top:96px;width:520px;height:510px;padding:0}
${S} .p2-i{left:720px;top:96px;width:520px}
${S} .p2-i .price{font-size:88px;line-height:1.55}
${S} .p2-i h2{margin-bottom:10px}${S} .p2-i p{color:${MU}}
${S} .sz{left:720px;top:378px;width:520px;display:grid;grid-template-columns:repeat(3,1fr)}
${S} .sz span{border:3px solid ${K};margin-left:-3px;padding:10px 0;text-align:center;font:700 18px "Space Mono","IBM Plex Sans Thai",monospace;background:${W}}
${S} .sz span:first-child{margin-left:0}${S} .sz span.on{background:${K};color:${Y}}
${S} .sz-l{left:720px;top:346px;font-size:15px;font-weight:700}
${S} .stk{left:720px;top:452px;width:520px}
${S} .stk .pbar{height:22px;border:3px solid ${K};background:${W};margin-top:8px}
${S} .stk .pbar i{display:block;height:100%;background:${R}}
${S} .add{left:720px;top:542px;width:520px;height:80px;display:flex;align-items:center;justify-content:center;background:${Y};font:700 26px "IBM Plex Sans Thai",sans-serif}
/* 3 receipt */
${S} .rcp{left:120px;top:64px;width:380px;height:576px;padding:0}
${S} .rcp>svg{position:absolute;inset:0;width:380px;height:576px}
${S} .rcp-in{position:absolute;left:24px;top:22px;width:332px;background:${W};font-family:"Space Mono","IBM Plex Sans Thai",monospace}
${S} .rcp-in h3{font:700 18px "Space Mono","IBM Plex Sans Thai",monospace;text-align:center}
${S} .rcp-in small{display:block;text-align:center;font-size:13px;color:${MU};margin-bottom:10px}
${S} .rcp-in li{display:flex;justify-content:space-between;gap:8px;font-size:16px;padding:7px 0;border-bottom:1px dashed #9aa3ab}
${S} .rcp-in li.pf{font-weight:700;background:${Y};padding:4px 6px;margin:0 -6px}
${S} .rcp-in ol{list-style:none;margin:0;padding:0}
${S} .rcp-in .tot{display:flex;justify-content:space-between;align-items:baseline;border-top:3px solid ${K};margin-top:10px;padding-top:6px}
${S} .rcp-in .tot b{font:700 46px/1.3 "Space Mono","IBM Plex Sans Thai",monospace}
${S} .p3-t{left:580px;top:80px;width:640px}
${S} .p3-p{left:580px;top:240px;width:640px}
${S} .p3-p .price{font-size:150px;line-height:1.55}
${S} .p3-n{left:580px;top:530px;width:600px;color:${MU}}
/* 4 table */
${S} .p4-t{left:40px;top:96px;width:1200px}
${S} .cmp{left:40px;top:166px;width:1200px;border-collapse:collapse;background:${W};box-shadow:8px 8px 0 ${K}}
${S} .cmp th,${S} .cmp td{border:3px solid ${K};padding:9px 16px;font-size:17px;text-align:left}
${S} .cmp thead th{background:${K};color:${W};font-size:17px}
${S} .cmp thead th:nth-child(2){background:${Y};color:${K}}
${S} .cmp td:nth-child(2){background:#fbf0c4}
${S} .ok,${S} .no{display:inline-grid;place-items:center;width:30px;height:30px;font:700 20px/1 "Space Mono","IBM Plex Sans Thai",monospace;vertical-align:middle;margin-right:8px}
${S} .ok{background:${K};color:${Y}}${S} .no{border:3px solid ${K};color:${K}}
${S} .cmp tr:last-child td{font:700 32px/1.3 "Space Mono","IBM Plex Sans Thai",monospace}
${S} .cmp tr:last-child td:nth-child(2){font-size:44px}
/* 5 countdown */
${S} .p5-t{left:40px;top:96px;width:700px}
${S} .cd{left:40px;top:186px;width:1200px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
${S} .cd div{border:3px solid ${K};background:${K};color:${Y};text-align:center;padding:6px 0 12px;box-shadow:8px 8px 0 ${R}}
${S} .cd b{display:block;font:700 104px/1.55 "Space Mono","IBM Plex Sans Thai",monospace}
${S} .cd span{font-size:18px;color:${W}}
${S} .p5-p{left:40px;top:420px;width:760px;display:flex;align-items:baseline;gap:28px}
${S} .p5-p .price{font-size:124px;color:${K}}
${S} .p5-p s{font:700 40px "Space Mono","IBM Plex Sans Thai",monospace;color:${MU}}
${S} .p5-n{left:840px;top:470px;width:400px}
/* 6 category rows */
${S} .cr{left:0;width:1280px;height:144px;border-bottom:3px solid ${K};display:grid;grid-template-columns:1fr 380px 160px;align-items:center;padding:0 40px}
${S} .cr.alt{background:${W}}
${S} .cr h2{font-size:54px}
${S} .cr h2 small{font:700 24px "Space Mono","IBM Plex Sans Thai",monospace;margin-left:14px;color:${MU}}
${S} .cr p{font-size:16px;color:${MU}}
${S} .cr p b{display:block;font:700 62px/1.4 "Space Mono","IBM Plex Sans Thai",monospace;color:${K}}
${S} .cr svg{width:150px;height:80px}
/* 7 reviews */
${S} .p7-s{left:40px;top:100px;width:420px}
${S} .p7-s .price{font-size:150px;line-height:1.55}
${S} .p7-s p{font:700 18px "Space Mono","IBM Plex Sans Thai",monospace}
${S} .hist{left:500px;top:100px;width:740px;height:330px}
${S} .hist text{font:700 20px "Space Mono","IBM Plex Sans Thai",monospace;fill:${K}}
${S} .q7{width:560px;padding:16px 20px}
${S} .q7 p{font-size:17px}${S} .q7 small{display:block;margin-top:6px;font-size:14px;color:${MU}}
/* 8 checkout */
${S} .stp{left:40px;top:96px;width:1200px;display:grid;grid-template-columns:repeat(4,1fr)}
${S} .stp span{border:3px solid ${K};margin-left:-3px;padding:12px 18px;font:700 18px "IBM Plex Sans Thai",sans-serif;background:${W}}
${S} .stp span.done{background:${K};color:${W}}${S} .stp span.on{background:${Y}}
${S} .frm{left:40px;top:190px;width:700px;display:grid;grid-template-columns:1fr 1fr;gap:16px 20px}
${S} .frm label{display:block;font-size:15px;font-weight:700}
${S} .frm i{display:block;height:48px;border:3px solid ${K};background:${W};margin-top:6px;font:400 16px/42px "IBM Plex Sans Thai",sans-serif;font-style:normal;padding:0 12px;color:${MU}}
${S} .frm .w2{grid-column:span 2}
${S} .sum{left:800px;top:190px;width:440px;padding:22px 26px}
${S} .sum li{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed #9aa3ab;font-size:17px}
${S} .sum ul{list-style:none;margin:0;padding:0}
${S} .sum .price{font-size:80px;line-height:1.55;margin-top:0}
${S} .pay{left:800px;top:520px;width:440px;height:80px;display:flex;align-items:center;justify-content:center;background:${R};font:700 26px "IBM Plex Sans Thai",sans-serif}

@media(max-width:720px){
  ${S} .nv{display:none}
  html${S}${S}${S} .footer{background:none}
  ${S} h2{font-size:30px}${S} .price{font-size:72px!important}${S} .c1-l .mono{font-size:64px}
  ${S} .c1-l,${S} .c1-r{height:auto;padding:24px 22px}${S} .c1-line{display:none}${S} .c1-cta{height:auto;padding:20px 22px;flex-wrap:wrap;gap:10px}${S} .c1-cta b{font-size:40px}
  ${S} .th2{display:none}${S} .main2{height:340px;padding:0}
  ${S} .content>.add,${S} .content>.pay{height:auto;margin:10px 22px;padding:18px}
  ${S} .content>.rcp{width:380px!important;height:576px;align-self:center;padding:0}
  ${S} .content>.cmp{display:block;overflow-x:auto;margin:0 12px;padding:0}${S} .cmp th,${S} .cmp td{padding:8px 10px;font-size:15px}
  ${S} .cd{grid-template-columns:1fr 1fr}${S} .cd b{font-size:64px}
  ${S} .p5-p{flex-wrap:wrap}
  ${S} .cr{height:auto;grid-template-columns:1fr;gap:4px;padding:18px 22px}${S} .cr h2{font-size:40px}${S} .cr svg{display:none}
  ${S} .hist{height:240px;padding:0 12px}
  ${S} .content>.q7,${S} .content>.sum{margin:10px 22px;padding:16px}
  ${S} .stp{grid-template-columns:1fr 1fr}${S} .frm{grid-template-columns:1fr}${S} .frm .w2{grid-column:auto}
}
`,
  slides: [
    s(1, "", "สินค้าใหม่", "เก้าอี้", `
<div class="c1-l"><span class="mono" data-animate>STOOL 04</span><h1 data-words>เก้าอี้เหล็กพับ<br>นั่งได้ 30 ปี</h1><p data-animate>เหล็กแผ่นเดียว หนา 3 มม. พับเป็นทรงโดยไม่ใช้น็อต ผลิตที่โรงงานสมุทรปราการ</p></div>
<div class="c1-line" aria-hidden="true"></div>
<div class="c1-r"><p>ราคา / ตัว</p><div class="price" data-animate>2,490</div><p>บาท · ส่งฟรีทั่วประเทศ</p></div>
<div class="c1-cta" data-animate><b>ใส่ตะกร้า</b><span>เหลือ 140 ตัว</span></div>`),
    s(2, "", "หน้าสินค้า", "เก้าอี้", `
${[["เหลือง", 1], ["ดำ", 0], ["ส้ม", 0], ["พับ", 0]].map(([t, on], i) => `<svg class="d th2${on ? " on" : ""}" style="top:${96 + i * 128}px" viewBox="0 0 96 96" aria-hidden="true">${stool(48, 22, 0.95, i === 1 ? "#3a4652" : i === 2 ? R : Y)}</svg>`).join("")}
<svg class="d main2 bx" viewBox="0 0 520 510" role="img" aria-label="ภาพเก้าอี้ STOOL 04 สีเหลือง มุมสามส่วนสี่ ขาเป็นแผ่นเหล็กพับมีช่องโค้งด้านล่าง"><rect width="520" height="510" fill="${W}"/><path d="M0 420H520" stroke="${K}" stroke-width="2" stroke-dasharray="6 8"/>${stool(260, 226, 4.9)}<text x="20" y="490" font-family="Space Mono" font-size="15" fill="${MU}">01 / 04</text></svg>
<div class="p2-i"><h2 data-words>STOOL 04 · สีเหลือง</h2><div class="price" data-animate>2,490.-</div><p data-animate>รับน้ำหนัก 150 กก. ใช้ในบ้านและกลางแจ้ง</p></div>
<p class="sz-l">ความสูง</p><div class="sz" data-animate><span>45 ซม.</span><span class="on">65 ซม.</span><span>75 ซม.</span></div>
<div class="stk" data-animate><p><b>เหลือ 140 จาก 500 ตัว</b> ในล็อตเมษายน 2570</p><div class="pbar" aria-hidden="true"><i style="width:28%"></i></div></div>
<div class="add bx" data-animate>ใส่ตะกร้า →</div>`),
    s(3, "", "ต้นทุน", "เก้าอี้", `
<div class="rcp" data-animate><svg viewBox="0 0 380 576" aria-hidden="true"><path d="M0 0H380V566${zig}z" fill="${W}" stroke="${K}" stroke-width="3"/></svg>
<div class="rcp-in"><h3>HARD OBJECTS</h3><small>ใบแจกแจงต้นทุน STOOL 04 · 1 ตัว</small><ol>${cost.map(([t, v], i) => `<li class="${i === 6 ? "pf" : ""}"><span>${t}</span><span>${v}</span></li>`).join("")}</ol>
<div class="tot"><span>รวม</span><b>2,490</b></div><small style="margin-top:8px">ต้นทุน 1,910 · กำไร 580 · 23.3%</small><svg viewBox="0 0 332 60" style="display:block;width:332px;height:60px;margin-top:14px" aria-hidden="true"><path d="${Array.from({ length: 58 }, (_, i) => `M${8 + i * 5.5} 0v${i % 7 === 0 ? 60 : 48}`).join("")}" stroke="${K}" stroke-width="${2}" fill="none"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${10 + ((i * 37) % 310)}" y="0" width="3" height="48" fill="${K}"/>`).join("")}</svg><small style="margin-top:6px">HO-2570-0401 · 1 เม.ย. 2570 · 10:24</small></div></div>
<h2 class="p3-t" data-words>ทุกบาท<br>มีบรรทัดของมัน</h2>
<div class="p3-p"><div class="price" data-animate>580</div><p data-animate><b>บาท คือกำไรของร้านต่อหนึ่งตัว</b></p></div>
<p class="p3-n" data-animate>เหล็กและค่าแรงช่างเป็นต้นทุนก้อนใหญ่ที่สุด เราไม่ลดสองบรรทัดนี้เพื่อทำราคา</p>`),
    s(4, "", "เทียบ", "เก้าอี้", `
<h2 class="p4-t" data-words>เทียบกันตรง ๆ</h2>
<table class="cmp" data-animate><thead><tr><th></th><th>STOOL 04</th><th>เก้าอี้พลาสติกทั่วไป</th><th>เก้าอี้ไม้ประกอบเอง</th></tr></thead><tbody>
<tr><td>รับน้ำหนัก 150 กก.</td><td><span class="ok">✓</span>ทดสอบ 10,000 รอบ</td><td><span class="no">✕</span>90 กก.</td><td><span class="ok">✓</span>120 กก.</td></tr>
<tr><td>ตากแดดตากฝนได้</td><td><span class="ok">✓</span>สีฝุ่นกันสนิม</td><td><span class="ok">✓</span></td><td><span class="no">✕</span></td></tr>
<tr><td>ซ้อนเก็บได้</td><td><span class="ok">✓</span>ซ้อน 8 ตัว</td><td><span class="ok">✓</span></td><td><span class="no">✕</span></td></tr>
<tr><td>ซ่อมและพ่นสีใหม่ได้</td><td><span class="ok">✓</span>ส่งคืนโรงงาน 590 บาท</td><td><span class="no">✕</span></td><td><span class="ok">✓</span></td></tr>
<tr><td>รับประกัน</td><td>10 ปี</td><td>ไม่มี</td><td>1 ปี</td></tr>
<tr><td>ราคา</td><td>2,490</td><td>350</td><td>1,800</td></tr></tbody></table>`),
    s(5, "", "เซล", "ตะกร้า (1)", `
<h2 class="p5-t" data-words>เซล 3 วัน · 1–3 เม.ย. 2570</h2>
<div class="cd" data-animate role="timer" aria-label="เหลือเวลา 2 วัน 14 ชั่วโมง 36 นาที 8 วินาที"><div><b>02</b><span>วัน</span></div><div><b>14</b><span>ชั่วโมง</span></div><div><b>36</b><span>นาที</span></div><div><b>08</b><span>วินาที</span></div></div>
<div class="p5-p" data-animate><div class="price">1,990</div><s>2,490</s></div>
<p class="p5-n" data-animate>ลด 500 บาทเฉพาะ 300 ตัวแรก จำกัดคนละ 4 ตัว หมดแล้วกลับเป็นราคาเดิม</p>`),
    s(6, "", "หมวดสินค้า", "", `
${cats.map(([t, n, p], i) => `<div class="cr${i % 2 ? "" : " alt"}" style="top:${64 + i * 144}px" data-animate><h2>${t}<small>(${n})</small></h2><p>ราคาเริ่ม<b>${p}</b></p><svg viewBox="0 0 150 80" aria-hidden="true"><path d="M0 30H100V0L150 40 100 80V50H0z" fill="${i === 0 ? R : K}"/></svg></div>`).join("")}`),
    s(7, "", "รีวิว", "เก้าอี้", `
<div class="p7-s"><div class="price" data-animate>${avg.toFixed(1)}</div><p data-animate>จาก 5 ดาว · ${rv} รีวิว</p><h2 data-words style="margin-top:16px">คนซื้อ<br>ให้คะแนนเอง</h2></div>
<svg class="d hist" viewBox="0 0 740 330" role="img" aria-label="ฮิสโตแกรมรีวิว ${reviews.map(([st, c]) => `${st} ดาว ${c} รีวิว`).join(" ")}">${reviews.map(([st, c], i) => { const w = (c / 212) * 520, y = i * 64; return `<text x="0" y="${y + 38}" aria-hidden="true">${st}★</text><rect x="64" y="${y + 6}" width="${f1(Math.max(w, 6))}" height="44" fill="${i ? K : Y}" stroke="${K}" stroke-width="3"/><text x="${f1(78 + Math.max(w, 6))}" y="${y + 38}" aria-hidden="true">${c}</text>`; }).join("")}</svg>
<div class="q7 bx" style="left:500px;top:422px" data-animate><p>“วางหน้าร้านกาแฟมาแปดเดือน ลูกค้านั่งทุกวัน สียังไม่ลอก”</p><small>ร้านกาแฟตัวอย่าง เชียงใหม่ · 5 ดาว · ม.ค. 2570</small></div>
<div class="q7 bx" style="left:660px;top:530px;width:580px;background:${Y}" data-animate><p>“หนักกว่าที่คิด ย้ายบ่อยต้องใช้สองมือ”</p><small>ลูกค้าในกรุงเทพฯ · 3 ดาว · ก.พ. 2570</small></div>`),
    s(8, "", "ชำระเงิน", "ตะกร้า (1)", `
<div class="stp" data-animate><span class="done">1 ตะกร้า ✓</span><span class="on">2 ที่อยู่</span><span>3 ชำระเงิน</span><span>4 เสร็จ</span></div>
<div class="frm" data-animate><label>ชื่อผู้รับ<i>เช่น สมชาย ตัวอย่าง</i></label><label>เบอร์โทร<i>08x-xxx-xxxx</i></label><label class="w2">ที่อยู่จัดส่ง<i>บ้านเลขที่ ถนน ตำบล</i></label><label>จังหวัด<i>เลือกจังหวัด</i></label><label>รหัสไปรษณีย์<i>5 หลัก</i></label></div>
<div class="sum bx" data-animate><h3>สรุปคำสั่งซื้อ</h3><ul><li><span>STOOL 04 · เหลือง · 65 ซม.</span><span>2,490</span></li><li><span>ส่วนลดเซล 1–3 เม.ย.</span><span>−500</span></li><li><span>ค่าส่ง</span><span>0</span></li></ul><div class="price">1,990</div></div>
<div class="pay bx" data-animate>สั่งซื้อและชำระเงิน →</div>`),
  ].join("\n"),
};
