// Moroccan Zellige: every slide is a tiled wall with one pointed horseshoe arch cut into it.
// The arch changes width and height per slide and all copy lives inside the opening; the tilework around it is never written on.
import { shellCss, slide } from "./_shell.mjs";
const id = "moroccanzellige", S = `[data-style="${id}"]`;
const TEAL = "#0f766e", RUST = "#9a3412", SAF = "#d97706", DT = "#0b4f4a", P = "#f5eee2", INK = "#24352f", NIGHT = "#10302d", CREAM = "#fffaf0";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "mz " + cls, brand: "RIAD PATTERN · ตัวอย่าง", section, foot: "ทริปมาร็อกโก 14–22 กุมภาพันธ์ 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
// n-point star centred on cx,cy; R outer, r inner radius
const star = (cx, cy, R, r, n = 8, rot = -90) => Array.from({ length: n * 2 }, (_, i) => { const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; return `${i ? "L" : "M"}${f(cx + q * Math.cos(a))} ${f(cy + q * Math.sin(a))}`; }).join("") + "Z";
// pointed horseshoe arch: jambs at x0/x1, springline sy, apex top, floor bl/br
const arch = (x0, x1, top, sy, bl, br = bl) => { const w = x1 - x0, c = (x0 + x1) / 2, h = sy - top, b = w * .05; return `M${x0} ${bl}V${sy}C${f(x0 - b)} ${f(sy - h * .45)} ${f(c - w * .15)} ${f(top + h * .2)} ${c} ${top}C${f(c + w * .15)} ${f(top + h * .2)} ${f(x1 + b)} ${f(sy - h * .45)} ${x1} ${sy}V${br}Z`; };
const tile = `<rect width="84" height="84" fill="${DT}"/><path d="${star(42, 42, 37, 20, 8, -67.5)}" fill="${P}"/><path d="${star(42, 42, 23, 12, 8, -67.5)}" fill="${TEAL}"/><circle cx="42" cy="42" r="6" fill="${SAF}"/>${[[0, 0], [84, 0], [0, 84], [84, 84]].map(([x, y]) => `<path d="${star(x, y, 17, 6, 4, -45)}" fill="${RUST}"/>`).join("")}`;
const pat = (n) => `<pattern id="mzT${n}" width="84" height="84" patternUnits="userSpaceOnUse">${tile}</pattern>`;
const tileUri = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='84' height='84'>${tile}</svg>`)}")`;
const opening = (d, fill = P) => `<path d="${d}" fill="none" stroke="${RUST}" stroke-width="30"/><path d="${d}" fill="${fill}" stroke="${SAF}" stroke-width="5"/>`;
const wall = (n, inner) => `<svg class="d mz-wall" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${pat(n)}</defs><rect width="1280" height="656" fill="url(#mzT${n})"/><g class="mz-op">${inner}</g></svg>`;

// slide 3 · eight points, eight things in the price
const inc = ["ริยาด 8 คืน ห้องละ 2 คน", "อาหารเช้าทุกวัน และมื้อค่ำ 5 มื้อ", "รถตู้พร้อมคนขับตลอดเส้นทาง", "หัวหน้าทัวร์พูดไทย 1 คน", "ขี่อูฐข้ามเนินทรายตอนเย็น", "ค่ายพักกลางทะเลทราย 1 คืน", "เวิร์กช็อปตัดกระเบื้องที่เฟซ", "ประกันการเดินทางวงเงิน 2 ล้านบาท"];
const SR = 232, Sr = 118, SC = 240;
const kites = inc.map((_, k) => { const a = (d) => (-90 + d) * Math.PI / 180, p = (q, d) => `${f(SC + q * Math.cos(a(d)))} ${f(SC + q * Math.sin(a(d)))}`; return `<path d="M${SC} ${SC}L${p(Sr, k * 45 - 22.5)}L${p(SR, k * 45)}L${p(Sr, k * 45 + 22.5)}Z" fill="${[TEAL, RUST, SAF, DT][k % 4]}"/><path d="M${SC} ${SC}L${p(SR, k * 45)}" stroke="${P}" stroke-width="3"/><circle cx="${p(SR * .66, k * 45).split(" ")[0]}" cy="${p(SR * .66, k * 45).split(" ")[1]}" r="19" fill="${P}"/><text x="${p(SR * .66, k * 45).split(" ")[0]}" y="${+p(SR * .66, k * 45).split(" ")[1] + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${k + 1}</text>`; }).join("");
// slide 5 · spice cones, grams per six-person tagine
const spices = [["ปาปริกา", 18, "#b4321f"], ["ขมิ้น", 12, "#d29a0c"], ["ยี่หร่า", 10, "#8a5a2b"], ["ขิงผง", 8, "#c9a15a"], ["อบเชย", 5, "#7b3f1d"], ["หญ้าฝรั่น", 1, "#c2410c"]];
const CK = 17, CB = 530;
const cones = spices.map(([, g, c], i) => { const x = 250 + i * 156, h = g * CK, top = CB - h; return `<ellipse cx="${x}" cy="${CB + 6}" rx="74" ry="16" fill="#e2d3bb"/><path d="M${x - 62} ${CB}Q${x - 50} ${top + h * .25} ${x - 6} ${top + 3}Q${x} ${top - 2} ${x + 6} ${top + 3}Q${x + 50} ${top + h * .25} ${x + 62} ${CB}Z" fill="${c}"/><path d="M${x - 70} ${CB}h140l-12 30h-116z" fill="${TEAL}"/><path d="M${x - 70} ${CB}h140" stroke="${SAF}" stroke-width="4"/>`; }).join("");
// slide 6 · lanterns, chain length varies
const lan = [[430, 150, "คืนที่ 1", "ลานจัมมาเอลฟนา", "ตลาดกลางคืน 19:00"], [585, 250, "คืนที่ 4", "หุบเขาดาเดส", "มื้อค่ำบนดาดฟ้า"], [740, 110, "คืนที่ 5", "ค่ายเมอร์ซูกา", "กองไฟกับกลองเบอร์เบอร์"], [895, 205, "คืนที่ 7", "เมืองเก่าเฟซ", "ชิมพาสติยาในริยาด"]];
const lantern = (x, y) => `<path d="M${x} 0V${y}" stroke="${SAF}" stroke-width="2"/><circle cx="${x}" cy="${y + 42}" r="78" fill="url(#mzG)"/><circle cx="${x}" cy="${y + 4}" r="5" fill="none" stroke="${SAF}" stroke-width="2.5"/><path d="M${x - 14} ${y + 22}Q${x} ${y + 2} ${x + 14} ${y + 22}z" fill="${SAF}"/><path d="M${x - 22} ${y + 22}h44l-6 8h-32z" fill="#7c4a0a"/><path d="M${x - 16} ${y + 30}L${x - 30} ${y + 52}L${x - 16} ${y + 84}h32L${x + 30} ${y + 52}L${x + 16} ${y + 30}z" fill="#3a2a10" stroke="${SAF}" stroke-width="2.5"/>${[44, 56, 68].flatMap((dy, r) => [-1, 0, 1].map((c) => `<path d="${star(x + c * 12 + (r % 2 ? 6 : 0) * 0, y + dy, 4.5, 2, 4, -45)}" fill="#ffd58a"/>`)).join("")}<path d="M${x - 12} ${y + 84}h24l-5 9h-14z" fill="${SAF}"/><path d="M${x} ${y + 93}v10" stroke="${SAF}" stroke-width="3"/>`;
// slide 7 · four steps, square tile to assembled star
const steps7 = [["เคลือบและเผา", "แผ่นดินเผาสีเดียว 10 × 10 ซม. เผาที่ 950 องศา"], ["ร่างลายด้วยแม่แบบ", "วาดดาวแปดแฉกด้วยหมึกบนหน้าเคลือบ"], ["สกัดด้วยค้อนเล็ก", "ตัดเป็นชิ้นทีละรอย ขอบเอียงด้านหลัง"], ["คว่ำหน้าเรียงแล้วเทปูน", "แห้ง 1 คืน ได้แผ่นลายพร้อมกลับบ้าน"]];
const tileArt = (k) => {
  const c = 100, sq = `<rect x="28" y="28" width="144" height="144" fill="${TEAL}"/><path d="M38 44 70 36" stroke="#5fb3a8" stroke-width="6" stroke-linecap="round"/>`;
  if (k === 0) return sq;
  if (k === 1) return sq + `<path d="${star(c, c, 66, 34, 8, -67.5)}" fill="none" stroke="${P}" stroke-width="3" stroke-dasharray="7 6"/>`;
  if (k === 2) return `<path d="${star(c, c, 58, 30, 8, -67.5)}" fill="${TEAL}"/>${[0, 1, 2, 3].map((q) => { const a = (45 + q * 90) * Math.PI / 180, dx = f(Math.cos(a) * 18), dy = f(Math.sin(a) * 18); return `<path d="${star(c + Math.cos(a) * 86, c + Math.sin(a) * 86, 22, 9, 4, -45)}" transform="translate(${dx} ${dy})" fill="${TEAL}" opacity=".55"/>`; }).join("")}<path d="M150 40l14-6-4 14z" fill="${RUST}"/>`;
  return `<rect x="16" y="16" width="168" height="168" fill="${P}" stroke="${INK}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((q) => `<path d="${star(c + Math.cos((q * 45 - 90) * Math.PI / 180) * 70, c + Math.sin((q * 45 - 90) * Math.PI / 180) * 70, 15, 7, 4, q * 45 - 45)}" fill="${q % 2 ? RUST : SAF}"/>`).join("")}<path d="${star(c, c, 58, 30, 8, -67.5)}" fill="${TEAL}"/><circle cx="${c}" cy="${c}" r="12" fill="${P}"/>`;
};
// slide 8 · route: nights per stop, drive hours between
const stops = [["มาร์ราเกช", 2, "บินลงที่นี่", 110, 430], ["อายต์เบนฮัดดู", 1, "ขับ 4 ชม.", 300, 360], ["หุบเขาดาเดส", 1, "ขับ 3 ชม.", 485, 405], ["เมอร์ซูกา", 1, "ขับ 6 ชม.", 680, 335], ["เฟซ", 2, "ขับ 8 ชม.", 890, 390], ["คาซาบลังกา", 1, "รถไฟ 3 ชม.", 1085, 345]];
const routeD = stops.map(([, , , x, y], i) => i ? (() => { const [, , , px, py] = stops[i - 1]; return `C${px + 70} ${py - 60} ${x - 70} ${y + 60} ${x} ${y}`; })() : `M${x} ${y}`).join("");
const dunes = [[480, "#e9b872"], [520, "#d98c3f"], [570, "#b9602b"], [620, RUST]].map(([y, c], j) => `<path d="M0 ${y}${Array.from({ length: 9 }, (_, i) => `Q${i * 160 + 80} ${y - 70 + ((i + j) % 3) * 22} ${(i + 1) * 160} ${y}`).join("")}V656H0z" fill="${c}"/>`).join("");
// slide 9 · door studs
const studs = Array.from({ length: 6 }, (_, r) => [0, 1, 2].map((c) => `<circle cx="${62 + c * 44}" cy="${150 + r * 52}" r="5" fill="${SAF}"/><circle cx="${190 + c * 44}" cy="${150 + r * 52}" r="5" fill="${SAF}"/>`).join("")).join("");

export default {
  id, name: "Moroccan Zellige", category: "travel", register: "tourism", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&family=Noto+Serif+Thai:wght@400;600;700&display=swap",
  icons: [["star-four", "fill"]],
  routing: {
    useWhen: "ทริปวัฒนธรรม ทัวร์กลุ่ม เวิร์กช็อปงานช่าง ที่พักแบบบ้านเก่า งานที่อยากให้ลายเรขาคณิตเล่าที่มา",
    fonts: "El Messiri EN · Noto Serif Thai TH",
    grammar: "ผนังกระเบื้องดาวแปดแฉกเต็มหน้า เจาะซุ้มโค้งเกือกม้าปลายแหลมหนึ่งซุ้มที่เปลี่ยนกว้างแคบทุกหน้า เนื้อหาอยู่ในซุ้มเท่านั้น ดาว ผังริยาด กองเครื่องเทศ โคม และประตูสองบาน",
    avoid: "การ์ดเรียงแถว ข้อความทับลายกระเบื้อง และสีพาสเทลจาง",
  },
  css: shellCss(id, { a1: TEAL, a2: RUST, a3: SAF, bg0: P, bg1: CREAM, ink: INK, muted: "#5a5446", line: "rgba(36,53,47,.22)", soft: "#e8dcc9" },
    { display: '"El Messiri","Noto Serif Thai",serif', stage: 656, sans: '"Noto Serif Thai","Leelawadee UI",serif' }) + String.raw`
html${S}${S} .header{left:0;bottom:0;width:1280px;height:64px;padding:0 28px;display:flex;align-items:center;background:${DT}}
html${S}${S} .footer{z-index:5}
@media(min-width:721px){
  ${S} .header{--hdr-ink:${P};--hdr-muted:#cfe3dd}
  ${S} .header .mark{color:${SAF}}
  html${S}${S}${S} .footer span{color:#cfe3dd}
}
${S} .brand-text strong{font:700 14px/1.3 "El Messiri",var(--sans);letter-spacing:.06em}
${S} .brand-text span{font-size:13px}
${S} .content>.mz-wall{left:0;top:0;width:1280px;height:656px}
${S} h1{font-size:70px;font-weight:700;line-height:1.34;color:${RUST}}
${S} h2{font-size:40px;font-weight:700;color:${INK}}
${S} h3{font-size:21px;font-weight:700}
${S} p{font-size:17px}
${S} .mz-k{font:600 15px/1.4 "El Messiri",var(--sans);letter-spacing:.12em;color:${TEAL}}
${S} .mz-c{text-align:center}
${S} .mz-k+h2{margin-top:10px}
${S} h2+p{margin-top:12px}
@keyframes mzIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none;filter:none}}
@keyframes mzOpen{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:mzIn}
${S} .slide.active .mz-grow[data-animate]{animation-name:mzOpen}
/* star list */
${S} .mz-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:18px 30px}
${S} .mz-list li{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:start;font-size:16px;line-height:1.5;padding-top:10px;border-top:2px solid ${TEAL}}
${S} .mz-list b{font:700 22px/1.3 "El Messiri","Noto Serif Thai",serif;color:${RUST}}
/* riad plan */
${S} .mz-plan{width:470px;height:470px}
${S} .mz-plan svg{position:absolute;inset:0;width:100%;height:100%}
${S} .mz-rm{position:absolute;display:grid;place-content:center;text-align:center;font-size:14px;line-height:1.4}
${S} .mz-rm b{font-size:16px;color:${INK}}
${S} .mz-side{font-size:16px}
${S} .mz-side h3{color:${TEAL};margin-bottom:6px}
/* cones */
${S} .mz-cl{display:grid;grid-template-columns:repeat(6,156px);text-align:center}
${S} .mz-cl b{display:block;font:700 26px/1.3 "El Messiri","Noto Serif Thai",serif;color:${RUST}}
${S} .mz-cl span{font-size:15px}
/* lanterns */
${S} .mz-night{color:${P}}
${S} .mz-night h2{color:${P}}
${S} .mz-lt{width:140px;text-align:center;font-size:15px;line-height:1.45;color:${P}}
${S} .mz-lt b{display:block;font:700 15px/1.4 "El Messiri",var(--sans);color:#ffd58a;letter-spacing:.08em}
${S} .mz-lt strong{display:block;font-size:17px}
/* steps */
${S} .mz-step{width:226px;text-align:center}
${S} .mz-step svg{width:170px;height:170px;margin:0 auto 10px}
${S} .mz-step h3{font-size:19px}
${S} .mz-step p{font-size:15px;margin-top:4px}
${S} .mz-step i{display:block;font:700 18px/1.3 "El Messiri","Noto Serif Thai",serif;font-style:normal;color:${RUST}}
/* route */
${S} .mz-stops{list-style:none;margin:0;padding:0}
${S} .mz-stops li{position:absolute;width:168px;transform:translateX(-50%);text-align:center;font-size:15px;line-height:1.4;background:${P};padding:6px 8px;border:2px solid ${TEAL}}
${S} .mz-stops b{display:block;font-size:17px;color:${INK}}
${S} .mz-stops em{font-style:normal;color:${RUST};font-weight:700}
/* door */
${S} .mz-door{width:330px;height:500px}
${S} .mz-door>div{width:100%;height:100%}
${S} .mz-door svg{width:100%;height:100%}
${S} .mz-back{background:${CREAM};border:3px solid ${RUST};padding:150px 28px 24px;text-align:center}
${S} .mz-back .mz-k{margin-bottom:12px}
${S} .mz-back b{display:block;font:700 34px/1.3 "El Messiri","Noto Serif Thai",serif;color:${RUST};letter-spacing:.06em}
${S} .mz-tag{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);background:${P};color:${INK};padding:6px 14px;font-size:14px;white-space:nowrap;border:2px solid ${SAF}}
${S} .mz-facts{list-style:none;margin:20px 0 0;padding:0;font-size:17px}
${S} .mz-facts li{padding:9px 0;border-top:1px solid rgba(36,53,47,.25)}
${S} .mz-facts b{color:${RUST}}

@media(max-width:720px){
  ${S} h1{font-size:46px}${S} h2{font-size:30px}
  ${S} .content>.mz-wall,${S} .content>.mz-route{display:none}
  ${S} .content::before{content:"";display:block;flex:none;height:42px;margin-bottom:12px;background:${tileUri} repeat-x 0 0/42px 42px}
  ${S} .content>.mz-art{height:300px;padding:0 22px}
  ${S} .mz-list{grid-template-columns:1fr}
  ${S} .content>.mz-plan{width:316px!important;height:316px;margin:8px auto;padding:0}
  ${S} .mz-rm{font-size:13px}${S} .mz-rm b{font-size:13px}
  ${S} .mz-cl{grid-template-columns:repeat(3,1fr);gap:12px 0}
  ${S} .mz5 .content{background:${NIGHT}}
  ${S} .mz-stops,${S} .mz-lts{height:auto!important}
  ${S} .mz-lt{position:static!important;display:inline-block;width:46%!important;margin:0 2% 14px;vertical-align:top}
  ${S} .content>.mz-lts{display:block}
  ${S} .content>.mz-step{display:grid;grid-template-columns:110px 1fr;gap:4px 14px;text-align:left}
  ${S} .mz-step svg{width:110px;height:110px;margin:0;grid-row:span 3}
  ${S} .mz-stops li{position:static;transform:none;width:auto;margin:0 0 8px;text-align:left}
  ${S} .content>.mz-door{width:auto!important;height:440px;margin:0 22px;padding:0}
  ${S} .mz-back{padding-top:110px}
}
`,
  slides: [
    s(1, "", "ทริปกลุ่ม 2570", `
${wall(1, `<path d="M0 656L1280 656 1280 560 40 656z" fill="#b8643a"/>
${opening(arch(40, 640, 34, 262, 656))}
${opening(arch(700, 980, 160, 322, 603, 596), "url(#mzS1)")}
<defs><linearGradient id="mzS1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c66b"/><stop offset=".62" stop-color="#f3dfb7"/></linearGradient></defs>
<circle cx="840" cy="410" r="44" fill="#fff4dc"/><path d="M712 520Q780 450 860 500T972 470V596H712z" fill="#d98c3f"/><path d="M712 560Q800 500 900 545T976 530V600H712z" fill="${RUST}"/>
${opening(arch(1040, 1220, 250, 360, 571, 567), NIGHT)}
${[[1100, 330], [1160, 300], [1130, 400], [1185, 380], [1080, 430]].map(([x, y], i) => `<path d="${star(x, y, i % 2 ? 6 : 9, 3, 4, -45)}" fill="#ffd58a"/>`).join("")}
<path d="M1044 540Q1130 490 1216 530V571H1044z" fill="#2a1c0c"/>`)}
<div class="mz-grow" style="left:110px;top:172px;width:470px" data-animate><p class="mz-k">9 DAYS · 8 NIGHTS · 16 SEATS</p></div>
<h1 style="left:110px;top:212px;width:470px" data-words>ผ่านประตู<br>ลายดาว</h1>
<p style="left:110px;top:420px;width:440px;font-size:19px;line-height:1.6" data-animate>มาร์ราเกช ทะเลทรายเมอร์ซูกา และเมืองเก่าเฟซ กับกลุ่มเดินทาง 16 คน ออกจากกรุงเทพฯ 14 กุมภาพันธ์ 2570</p>`),
    s(2, "", "รวมในราคา", `
${wall(2, opening(arch(36, 1244, 18, 250, 656)))}
<svg class="d mz-art mz-grow" style="left:150px;top:150px;width:480px;height:480px" viewBox="0 0 480 480" data-animate role="img" aria-label="ดาวแปดแฉก แต่ละแฉกมีหมายเลข 1 ถึง 8 ตรงกับรายการที่รวมในราคา">${kites}<path d="${star(SC, SC, 60, 36, 8, -67.5)}" fill="${P}"/><path d="${star(SC, SC, 34, 18, 8, -67.5)}" fill="${RUST}"/></svg>
<div style="left:690px;top:132px;width:520px"><p class="mz-k" data-animate>89,500 บาท ต่อคน</p><h2 data-words>แปดแฉก<br>แปดสิ่งที่จ่ายไว้แล้ว</h2></div>
<ol class="mz-list" style="left:690px;top:306px;width:520px" data-animate>${inc.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>`),
    s(3, "", "ผังริยาด", `
${wall(3, opening(arch(220, 1060, 16, 250, 656)))}
<h2 class="mz-c" style="left:440px;top:66px;width:400px;font-size:34px" data-words>ริยาดแปดห้อง<br>รอบลานน้ำพุ</h2>
<div class="mz-plan mz-grow" style="left:405px;top:178px" data-animate>
<svg viewBox="0 0 470 470" role="img" aria-label="ผังริยาด ลานกลางมีน้ำพุและต้นส้มสี่ต้น ล้อมด้วยห้องพักแปดห้อง ด้านละสองห้อง"><defs>${pat("3p")}</defs>
<rect x="6" y="6" width="458" height="458" fill="#efe3cf" stroke="${INK}" stroke-width="12"/>
<rect x="118" y="118" width="234" height="234" fill="url(#mzT3p)" stroke="${INK}" stroke-width="6"/>
<path d="M235 12V118M235 352V458M12 235H118M352 235H458" stroke="${INK}" stroke-width="5"/>
${[[150, 118], [300, 118], [150, 352], [300, 352]].map(([x, y]) => `<path d="M${x - 14} ${y}h28" stroke="#efe3cf" stroke-width="8"/>`).join("")}${[[118, 170], [118, 300], [352, 170], [352, 300]].map(([x, y]) => `<path d="M${x} ${y - 14}v28" stroke="#efe3cf" stroke-width="8"/>`).join("")}
<circle cx="235" cy="235" r="62" fill="${P}" stroke="${RUST}" stroke-width="4"/><path d="${star(235, 235, 50, 28, 8, -67.5)}" fill="#3aa39a"/><circle cx="235" cy="235" r="10" fill="${P}"/>
${[[150, 150], [320, 150], [150, 320], [320, 320]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#2f6b3a"/><circle cx="${x - 7}" cy="${y - 5}" r="4" fill="${SAF}"/><circle cx="${x + 8}" cy="${y + 4}" r="4" fill="${SAF}"/>`).join("")}</svg>
${[["หญ้าฝรั่น 1", 2, 2, 46, 21], ["หญ้าฝรั่น 2", 52, 2, 46, 21], ["ดินเผา 1", 2, 77, 46, 21], ["ดินเผา 2", 52, 77, 46, 21], ["คราม 1", 2, 25, 21, 24], ["คราม 2", 2, 50, 21, 24], ["มิ้นต์ 1", 77, 25, 21, 24], ["มิ้นต์ 2", 77, 50, 21, 24]].map(([t, x, y, w, h]) => `<div class="mz-rm" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><b>${t}</b><span>2 คน</span></div>`).join("")}</div>
<div class="mz-side" style="left:248px;top:330px;width:150px" data-animate><h3>ลานกลาง</h3><p>เปิดฟ้า น้ำพุดาวแปดแฉก ต้นส้มสี่มุม</p></div>
<div class="mz-side" style="left:890px;top:330px;width:150px" data-animate><h3>ดาดฟ้า</h3><p>อาหารเช้า 7:00–9:30 มองเห็นหออะซาน</p></div>`),
    s(4, "mz4", "คลาสทาจีน", `
${wall(4, opening(arch(36, 1244, 14, 280, 656)))}
<h2 class="mz-c" style="left:330px;top:96px;width:620px" data-words>ทาจีนหนึ่งหม้อ ใช้เครื่องเทศ 54 กรัม</h2>
<p class="mz-c" style="left:330px;top:160px;width:620px" data-animate>คลาสทำอาหารวันที่ 3 ที่มาร์ราเกช สูตรสำหรับ 6 ที่ ตวงด้วยตาชั่งของแม่ครัว</p>
<svg class="d mz-art mz-grow" style="left:0;top:0;width:1280px;height:656px" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMax meet" data-animate role="img" aria-label="กองเครื่องเทศหกกอง สูงตามน้ำหนัก ปาปริกา 18 กรัม ขมิ้น 12 ยี่หร่า 10 ขิงผง 8 อบเชย 5 หญ้าฝรั่น 1">${cones}</svg>
<div class="mz-cl" style="left:172px;top:566px;width:936px" data-animate>${spices.map(([n, g]) => `<div><b>${g} ก.</b><span>${n}</span></div>`).join("")}</div>`),
    s(5, "mz5", "ค่ำคืนในทริป", `
${wall(5, opening(arch(320, 960, 12, 230, 656), NIGHT) + `<defs><radialGradient id="mzG"><stop offset="0" stop-color="#ffb648" stop-opacity=".5"/><stop offset="1" stop-color="#ffb648" stop-opacity="0"/></radialGradient></defs>`)}
<svg class="d mz-art mz-grow" style="left:320px;top:0;width:640px;height:656px" viewBox="320 0 640 656" data-animate aria-hidden="true">${lan.map(([x, y]) => lantern(x, y)).join("")}</svg>
<div class="mz-lts mz-night" style="left:0;top:0;width:1280px;height:0">${lan.map(([x, y, k, t, d]) => `<p class="mz-lt" style="position:absolute;left:${x - 70}px;top:${y + 112}px"><b>${k}</b><strong>${t}</strong>${d}</p>`).join("")}</div>
<h2 class="mz-c mz-night" style="left:380px;top:522px;width:520px;font-size:34px" data-words>สี่คืนที่ไม่ต้องรีบกลับห้อง</h2>`),
    s(6, "", "เวิร์กช็อปที่เฟซ", `
${wall(6, opening(arch(110, 1170, 16, 236, 656)))}
<p class="mz-k mz-c" style="left:440px;top:92px;width:400px" data-animate>วันที่ 7 · โรงงานกระเบื้องเมืองเฟซ</p>
<h2 class="mz-c" style="left:340px;top:126px;width:600px" data-words>จากแผ่นสี่เหลี่ยม สู่ดาวหนึ่งดวง</h2>
${steps7.map(([h, p], k) => `<div class="mz-step" style="left:${170 + k * 246}px;top:230px" data-animate><svg class="d" viewBox="0 0 200 200" aria-hidden="true">${tileArt(k)}</svg><i>0${k + 1}</i><h3>${h}</h3><p>${p}</p></div>`).join("")}`),
    s(7, "", "เส้นทาง 8 คืน", `
${wall(7, opening(arch(24, 1256, 10, 170, 656)) + `<g>${dunes}</g>`)}
<div style="left:120px;top:110px;width:620px"><h2 data-words>แปดคืน หกเมือง</h2><p data-animate>จากเมืองแดงข้ามเทือกเขาแอตลาส ลงทะเลทราย แล้วขึ้นเหนือไปเมืองเก่า</p></div>
<svg class="d mz-art mz-route mz-grow" style="left:0;top:0;width:1280px;height:656px" viewBox="0 0 1280 656" data-animate role="img" aria-label="เส้นทาง มาร์ราเกช 2 คืน อายต์เบนฮัดดู 1 คืน หุบเขาดาเดส 1 คืน เมอร์ซูกา 1 คืน เฟซ 2 คืน คาซาบลังกา 1 คืน รวม 8 คืน"><path d="${routeD}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>${stops.map(([, n, , x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${P}" stroke="${RUST}" stroke-width="5"/>${Array.from({ length: n }, (_, i) => `<circle cx="${x - (n - 1) * 9 + i * 18}" cy="${y - 30}" r="6" fill="${TEAL}"/>`).join("")}`).join("")}</svg>
<ol class="mz-stops" style="left:0;top:0;width:1280px;height:0" data-animate>${stops.map(([t, n, d, x, y]) => `<li style="left:${Math.max(x, 136)}px;top:${y + 26}px"><b>${t}</b><em>${n} คืน</em> · ${d}</li>`).join("")}</ol>`),
    s(8, "", "จองที่นั่ง", `
${wall(8, opening(arch(170, 1110, 20, 250, 656)))}
<div style="left:250px;top:176px;width:360px"><p class="mz-k" data-animate>เหลือ 6 จาก 16 ที่นั่ง</p><h2 data-words>เคาะประตู<br>แล้วเข้ามา</h2>
<ul class="mz-facts" data-animate><li>มัดจำ <b>20,000 บาท</b> ภายใน 15 ธันวาคม 2569</li><li>ส่วนที่เหลือชำระก่อน 15 มกราคม 2570</li><li>หนังสือเดินทางเหลืออายุ 6 เดือนขึ้นไป</li></ul></div>
<button data-print="back" class="flip mz-door mz-grow" style="left:680px;top:138px" data-animate aria-label="เปิดประตูเพื่อดูช่องทางจอง"><div class="flip-front"><svg viewBox="0 0 330 500" aria-hidden="true"><path d="${arch(16, 314, 0, 150, 500)}" fill="${TEAL}" stroke="${RUST}" stroke-width="10"/><path d="${arch(40, 290, 30, 160, 500)}" fill="#7a3a12"/><path d="M165 40V500" stroke="#4d230a" stroke-width="6"/>${studs}<circle cx="140" cy="300" r="16" fill="none" stroke="${SAF}" stroke-width="5"/><circle cx="190" cy="300" r="16" fill="none" stroke="${SAF}" stroke-width="5"/><path d="${star(165, 96, 30, 15, 8, -67.5)}" fill="${SAF}"/></svg><span class="mz-tag">แตะเพื่อเปิดประตู</span></div>
<div class="flip-back mz-back"><p class="mz-k">LINE · โทร</p><b>@riadpattern</b><p style="margin-top:10px">โทร 02-000-2570 ทุกวัน 9:00–18:00</p><p style="margin-top:10px">บอกรหัสกลุ่ม <strong>MZ-0214</strong></p></div></button>`),
  ].join("\n"),
};
