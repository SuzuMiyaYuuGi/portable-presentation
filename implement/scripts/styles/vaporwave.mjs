// Vaporwave: one horizon at 60% of the stage on every slide. A perspective grid floor below, a sky above,
// and each slide stands one object on the horizon (sun, J-card, arcade cabinet, columns, reels, map board, coin door).
// Text lives in the sky or on the floor. The vanishing point moves from slide to slide.
import { shellCss, slide } from "./_shell.mjs";
const id = "vaporwave", S = `[data-style="${id}"]`;
const P = "#ff4ecd", V = "#6c2bd9", C = "#21d4fd", Y = "#ffd319", BG = "#1a1033", FL = "#140b2c", INK = "#fff4ff", MU = "#dccbf0", K = "#0d0620";
const H = 394, N = 8;
const s = (n, cls, section, body) => slide({ cls: "vw " + cls, brand: "PALM SIGNAL · ตัวอย่าง", section, foot: "ซันเซ็ตซิตี้ ไนท์มาร์เก็ต · 5–7 มี.ค. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f1 = (v) => v.toFixed(1);
// sky + perspective floor; vx = vanishing point x
let sky = 0;
const scape = (vx, extra = "") => {
  let g = "", id = `vwsky${++sky}`;
  for (let i = -16; i <= 16; i++) { const bx = vx + i * 120; g += `M${Math.round(vx + (bx - vx) * 0.03)} ${H + 8}L${bx} 656`; }
  for (let k = 1; k <= 11; k++) g += `M0 ${Math.round(H + 262 * Math.pow(k / 11, 1.8))}H1280`;
  return `<svg class="d vw-sc" viewBox="0 0 1280 656" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120a2a"/><stop offset=".6" stop-color="#2b1458"/><stop offset="1" stop-color="#6a2582"/></linearGradient></defs><rect width="1280" height="${H}" fill="url(#${id})"/><rect y="${H}" width="1280" height="${656 - H}" fill="${FL}"/><path d="${g}" stroke="${P}" stroke-opacity=".55" stroke-width="1.6" fill="none"/><line x1="0" x2="1280" y1="${H}" y2="${H}" stroke="${C}" stroke-width="3"/>${extra}</svg>`;
};
// palm tree silhouette standing at (x, base)
const palm = (x, base, h, lean) => {
  const tx = x + lean, ty = base - h;
  let d = `M${x - 11} ${base}Q${f1(x - 6 + lean * 0.25)} ${f1(base - h * 0.55)} ${tx - 5} ${ty}L${tx + 5} ${ty}Q${f1(x + 6 + lean * 0.25)} ${f1(base - h * 0.55)} ${x + 11} ${base}z`;
  [-168, -140, -112, -80, -52, -22, 6].forEach((a, i) => {
    const r = (a * Math.PI) / 180, L = 92 + (i % 3) * 18, ex = tx + L * Math.cos(r), ey = ty + L * Math.sin(r) + L * 0.42;
    const mx = tx + L * 0.5 * Math.cos(r), my = ty + L * 0.5 * Math.sin(r);
    d += `M${tx} ${ty}Q${f1(mx)} ${f1(my - 22)} ${f1(ex)} ${f1(ey)}Q${f1(mx)} ${f1(my + 2)} ${tx} ${ty + 6}z`;
  });
  return `<path d="${d}" fill="${K}"/>`;
};
// classical bust facing right, base at (0,0), scale k
const bust = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-58 0C-58-28-40-42-14-47L-12-63C-30-70-34-96-30-112C-26-134-6-144 12-140C28-136 36-122 34-106L42-94L34-90L36-80C34-72 26-70 16-70L14-47C40-42 58-28 58 0Z" fill="#f3e6ff"/><path transform="translate(${x} ${y}) scale(${k})" d="M-30-112C-26-134-6-144 12-140C-2-130-10-118-12-100C-14-84-8-72 0-66L-12-63C-30-70-34-96-30-112Z" fill="#c6a8f0"/>`;
// column with fluting, top at y, base at H
const column = (cx, top, w) => {
  let g = `<rect x="${cx - w / 2 - 14}" y="${H - 20}" width="${w + 28}" height="20" fill="#e6d6ff"/><rect x="${cx - w / 2 - 14}" y="${top}" width="${w + 28}" height="18" fill="#e6d6ff"/><rect x="${cx - w / 2}" y="${top + 18}" width="${w}" height="${H - 38 - top}" fill="#d4bff7"/>`;
  for (let i = 1; i < 6; i++) g += `<line x1="${f1(cx - w / 2 + (w * i) / 6)}" x2="${f1(cx - w / 2 + (w * i) / 6)}" y1="${top + 22}" y2="${H - 24}" stroke="#a585e0" stroke-width="3"/>`;
  return g;
};
// weekly ticket sales, 6 weeks; sum 6,830
const weeks = [420, 610, 780, 1150, 1630, 2240];
const nights = [["ศุกร์ 5 มี.ค.", 2400], ["เสาร์ 6 มี.ค.", 3000], ["อาทิตย์ 7 มี.ค.", 1430]];
const sched = [[17, "ตลาดเปิด"], [18.5, "พระอาทิตย์ตก"], [19.5, "ดีเจเปิดคืน"], [21, "วงหลักขึ้นเวที"], [22.5, "ประกวดตู้เกม"], [24, "เพลงสุดท้าย"]];
const tx = (t) => 330 + ((t - 17) / 7) * 620;
const reel = (cx, r) => {
  let g = `<circle cx="${cx}" cy="${H}" r="${r}" fill="#e6d6ff"/><circle cx="${cx}" cy="${H}" r="${r - 10}" fill="#2b1458"/><circle cx="${cx}" cy="${H}" r="${r * 0.62}" fill="#8a5a3a"/>`;
  for (let i = 0; i < 3; i++) { const a = (i * 120 * Math.PI) / 180; g += `<circle cx="${f1(cx + r * 0.55 * Math.cos(a))}" cy="${f1(H + r * 0.55 * Math.sin(a))}" r="${f1(r * 0.24)}" fill="${FL}"/>`; }
  return g + `<circle cx="${cx}" cy="${H}" r="${r * 0.16}" fill="#e6d6ff"/><circle cx="${cx}" cy="${H}" r="6" fill="${FL}"/>`;
};
const zones = [[1, "เวทีพระอาทิตย์ตก", "วงดนตรี 19:30–24:00", 120, 80, 260, 120, P], [2, "ตลาดแผ่นเสียงและเทป", "40 ร้าน", 400, 80, 250, 110, C], [3, "ลานอาหาร", "24 ร้าน", 670, 80, 190, 200, Y], [4, "โซนตู้เกม", "18 ตู้ เล่นฟรีหลังสองทุ่ม", 120, 220, 200, 100, "#b48cff"], [5, "จุดถ่ายรูปต้นปาล์ม", "", 340, 210, 150, 110, "#7cf0c8"], [6, "ห้องน้ำและปฐมพยาบาล", "", 510, 210, 140, 110, "#e6d6ff"]];

export default {
  id, name: "Vaporwave Sunset", category: "event", register: "sales", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Kanit:ital,wght@0,300;0,400;0,600;1,600&display=swap",
  icons: [["sun-horizon", "fill"]],
  routing: {
    useWhen: "งานดนตรีกลางคืน ตลาดนัดย้อนยุค ปาร์ตี้ธีมยุค 80–90 และงานขายบัตรที่อยากได้อารมณ์พระอาทิตย์ตก",
    fonts: "Orbitron EN · Kanit TH",
    grammar: "เส้นขอบฟ้าที่ 60% ทุกหน้า พื้นตารางเปอร์สเปกทีฟด้านล่าง วัตถุยืนบนเส้นขอบฟ้า ข้อความอยู่บนฟ้าหรือบนพื้น จุดรวมสายตาเลื่อนไปทุกหน้า",
    avoid: "ตารางข้อมูลหนาแน่น งานราชการ และเนื้อหาที่ต้องอ่านเป็นย่อหน้ายาว",
  },
  css: shellCss(id, { a1: P, a2: V, a3: C, bg0: FL, bg1: "#25164a", ink: INK, muted: MU, line: "rgba(255,78,205,.4)", soft: "#372369" },
    { display: '"Orbitron","Kanit",sans-serif', stage: 656, sans: '"Kanit","Leelawadee UI",sans-serif' }) + String.raw`
${S} h1,${S} h2,${S} h3{font-family:"Kanit",sans-serif;font-weight:600;font-style:italic}
${S} h1{font-size:64px}${S} h2{font-size:42px}${S} h3{font-size:22px}
${S} p{font-size:17px;font-weight:300}
${S} .en{font-family:"Orbitron","Kanit",sans-serif;font-weight:900;letter-spacing:.08em;font-style:normal}
${S} .vw-sc{left:0;top:0;width:1280px;height:656px}
html${S}${S} .header{left:40px;top:22px;padding:0}
${S} .header .mark{width:34px;height:34px;min-width:34px;border-radius:50%;background:${Y};color:${K}}
${S} .brand-text strong{font:700 13px/1.3 "Orbitron","Kanit",sans-serif;letter-spacing:.12em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{height:64px;right:40px;color:${MU}}
${S} .sky{text-shadow:0 2px 0 ${K}}
${S} .fl{color:${INK};background:${FL};padding:10px 16px;box-shadow:0 0 0 1px rgba(255,78,205,.35)}
${S} .fl p,${S} .fl0 p{color:${MU}}
@keyframes vwRise{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none;filter:none}}
@keyframes vwWord{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:vwRise;animation-duration:.8s}
${S} .slide.active [data-words] .w{animation-name:vwWord}
${S} .blink{animation:vwBlink 1.2s steps(1) infinite}
@keyframes vwBlink{50%{opacity:.15}}
@media(prefers-reduced-motion:reduce){${S} .blink{animation:none}}

/* 1 sun */
${S} .sun{left:340px;top:56px;width:600px;height:338px}
${S} .palms{left:0;top:0;width:1280px;height:${H}px}
${S} .c1-t{left:340px;top:196px;width:600px;text-align:center;color:${K}}
${S} .c1-t .en{display:block;font-size:66px;line-height:1.3}
${S} .c1-t span{font:600 20px/1.4 "Kanit",sans-serif;letter-spacing:.02em}
${S} .c1-f{left:0;top:448px;width:1280px;text-align:center}
${S} .c1-f h1{font-size:44px}
${S} .c1-f p{margin-top:8px;font-size:18px;color:${MU}}
/* 2 j-card */
${S} .jc{left:70px;top:58px;width:820px;height:336px;display:grid;grid-template-columns:420px 64px 336px;background:#fff1fb;color:#1a1033;box-shadow:12px 12px 0 ${P}}
${S} .jc>div{padding:22px 24px;border-right:2px dashed #b48cff}
${S} .jc>div:last-child{border:0}
${S} .jc .sp{padding:12px 0;display:flex;align-items:center;justify-content:center;background:${V};color:#fff}
${S} .jc .sp b{font:900 13px/1.3 "Orbitron","Kanit",sans-serif;letter-spacing:.14em;transform:rotate(-90deg);white-space:nowrap}
${S} .jc h3{font-size:19px;color:${V};font-style:normal;margin-top:10px}
${S} .jc h3:first-child{margin-top:0}
${S} .jc li{font-size:16px;line-height:1.5}
${S} .jc ul{margin:2px 0 0;padding:0 0 0 18px}
${S} .jc .stripe{height:16px;margin:-22px -24px 14px;background:repeating-linear-gradient(90deg,${P} 0 40px,${Y} 40px 80px,${C} 80px 120px)}
${S} .jc .side{font-size:15px;line-height:1.55}
${S} .jc .side b{display:block;font:900 28px/1.3 "Orbitron","Kanit",sans-serif;color:${V}}
${S} .p2-t{left:930px;top:120px;width:310px}
${S} .p2-f{left:70px;top:450px;width:740px}
/* 3 arcade */
${S} .arc{left:110px;top:30px;width:440px;height:600px}
${S} .p3-t{left:620px;top:84px;width:600px}
${S} .p3-t p{margin-top:12px;color:${MU}}
${S} .wk{left:620px;top:440px;width:620px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;list-style:none;margin:0;padding:0}
${S} .wk li{border-top:3px solid ${C};padding-top:6px;font-size:15px;color:${MU}}
${S} .wk b{display:block;font:700 19px/1.4 "Orbitron","Kanit",sans-serif;color:${INK}}
${S} .wk li:last-child{border-color:${Y}}
/* 4 columns */
${S} .cols{left:560px;top:0;width:720px;height:${H}px}
${S} .p4-t{left:60px;top:96px;width:460px}
${S} .p4-t p{margin-top:12px;color:${MU}}
${S} .nt{top:420px;width:224px;text-align:center}
${S} .nt b{display:block;font:700 34px/1.3 "Orbitron","Kanit",sans-serif;color:${Y}}
${S} .nt.full b{color:${P}}
${S} .nt span{font-size:16px}
${S} .p4-f{left:60px;top:540px;width:460px}
/* 5 reels */
${S} .reels{left:0;top:0;width:1280px;height:656px}
${S} .p5-t{left:330px;top:84px;width:620px;text-align:center}
${S} .ev{width:150px;text-align:center;font-size:15px;line-height:1.45;background:${FL};padding:4px 6px;border-radius:4px}
${S} .ev time{display:block;font:700 15px/1.4 "Orbitron","Kanit",sans-serif;color:${C}}
${S} .ev.up{top:300px;background:#3a1a64}${S} .ev.dn{top:420px}
${S} .p5-f{left:330px;top:560px;width:620px;text-align:center}
/* 6 directory */
${S} .dir{left:40px;top:44px;width:880px;height:420px}
${S} .lg{left:950px;top:70px;width:300px;list-style:none;margin:0;padding:0}
${S} .lg li{display:grid;grid-template-columns:34px 1fr;gap:4px 10px;padding:8px 0;border-bottom:1px solid rgba(255,78,205,.4)}
${S} .lg i{grid-row:span 2;width:30px;height:30px;border-radius:50%;background:var(--c);color:${K};font:900 14px/30px "Orbitron","Kanit",sans-serif;text-align:center;font-style:normal}
${S} .lg b{font-size:16px;font-weight:600}${S} .lg span{font-size:14px;color:${MU}}
${S} .p6-f{left:60px;top:486px;width:840px}
${S} .p6-f p{color:${MU};margin-top:6px}
/* 7 vhs */
${S} .vhs{left:0;top:0;width:1280px;height:656px}
${S} .osd{font:700 26px/1.3 "Orbitron","Kanit",sans-serif;letter-spacing:.06em;background:#0a0518;padding:2px 12px}
${S} .content .osd{color:#fff}
${S} .o-p{left:60px;top:78px}${S} .o-c{right:60px;top:78px;left:auto}
${S} .o-sp{left:60px;top:590px;font-size:20px}
${S} .vq{left:60px;top:150px;width:820px}
${S} .vq h2{font-size:44px}
${S} .vn{left:60px;top:440px;width:820px;display:flex;justify-content:space-around;gap:40px;text-align:center}
${S} .vn b{display:block;font:900 42px/1.3 "Orbitron","Kanit",sans-serif;color:${Y}}
${S} .vn span{font-size:16px}
/* 8 coin */
${S} .coin{left:470px;top:200px;width:340px;height:324px}
${S} .p8-s{left:0;top:58px;width:1280px;text-align:center}
${S} .p8-s .en{font-size:50px;color:${Y}}
${S} .p8-f{left:220px;top:560px;width:840px;text-align:center}
${S} .p8-f p{color:${MU}}
${S} .p8-l{width:330px}
${S} .p8-l b{display:block;font:900 30px/1.3 "Orbitron","Kanit",sans-serif;color:${P}}

@media(max-width:720px){
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .content>.vw-sc{position:absolute!important;inset:0!important;height:100%;padding:0;opacity:.3}
  ${S} .sun{height:300px;padding:0}${S} .palms{display:none}
  ${S} .c1-t{color:${INK}}${S} .c1-t .en{font-size:40px}
  ${S} .content>.jc{display:block;height:auto;margin:0 16px;padding:0;box-shadow:6px 6px 0 ${P}}${S} .jc>div{border-right:0;border-bottom:2px dashed #b48cff}
  ${S} .jc .sp b{transform:none}
  ${S} .arc,${S} .cols{height:360px;padding:0}
  ${S} .wk{grid-template-columns:repeat(3,1fr)}
  ${S} .reels{display:none}
  ${S} .ev{text-align:left}
  ${S} .dir{height:300px;padding:0}
  ${S} .vhs{display:none}${S} .vn{flex-wrap:wrap;gap:20px}${S} .o-c{right:auto}
  ${S} .coin{height:320px;padding:0}${S} .p8-s .en{font-size:30px}
}
`,
  slides: [
    s(1, "", "ซันเซ็ตซิตี้", `
${scape(640)}
<svg class="d sun" viewBox="0 0 600 338" aria-hidden="true"><defs><linearGradient id="vwsun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Y}"/><stop offset=".55" stop-color="#ff8a3d"/><stop offset="1" stop-color="${P}"/></linearGradient><mask id="vwcut"><rect width="600" height="338" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect y="${238 + i * 17 + i * i}" width="600" height="${4 + i * 2}" fill="#000"/>`).join("")}</mask></defs><path d="M30 338A270 270 0 0 1 570 338z" fill="url(#vwsun)" mask="url(#vwcut)" transform="translate(0 0)"/></svg>
<svg class="d palms" viewBox="0 0 1280 ${H}" aria-hidden="true">${palm(150, H, 300, 40)}${palm(250, H, 210, -30)}${palm(1110, H, 320, -46)}${palm(1010, H, 200, 24)}</svg>
<div class="c1-t"><span class="en" data-animate>SUNSET CITY</span></div>
<div class="c1-f fl0"><h1 data-words>ไนท์มาร์เก็ตบนดาดฟ้า สามคืน</h1><p data-animate>5–7 มีนาคม 2570 · ดาดฟ้าชั้น 7 พลาซ่าตัวอย่าง · 17:00–24:00</p></div>`),
    s(2, "", "ไลน์อัป", `
${scape(980)}
<div class="jc" data-animate><div><div class="stripe" aria-hidden="true"></div><h3>ศุกร์ 5 มี.ค.</h3><ul><li>เดอะ ไนท์ ไดรฟ์ · ซินธ์ป๊อป</li><li>นีออนน้ำตาล · ดีเจเซ็ต</li></ul><h3>เสาร์ 6 มี.ค.</h3><ul><li>แม่น้ำโครเมียม · วงหลัก</li><li>คาสเซ็ตต์ 1989 · ซิตี้ป๊อป</li></ul><h3>อาทิตย์ 7 มี.ค.</h3><ul><li>ปาล์มสีม่วง · อะคูสติก</li><li>ดีเจวีเอชเอส · ปิดงาน</li></ul></div>
<div class="sp"><b>PALM SIGNAL · SIDE A</b></div>
<div class="side"><b>6 ศิลปิน</b>ทุกวงเล่นสดหนึ่งชั่วโมงเต็ม เวทีเปิด 19:30 ทุกคืน<br><br><b>590 บาท</b>บัตรหนึ่งคืน ดูได้ทุกวงในคืนนั้น</div></div>
<h2 class="p2-t sky" data-words>ไลน์อัป<br>อยู่บนปกเทป</h2>
<div class="p2-f fl" data-animate><p>ซื้อบัตรสามคืน 1,390 บาท ได้เทปรวมเพลงของทั้ง 6 ศิลปินกลับบ้าน ผลิตจำนวน 500 ม้วน</p></div>`),
    s(3, "", "ยอดขายบัตร", `
${scape(330)}
<svg class="d arc" viewBox="0 0 440 600" role="img" aria-label="ตู้เกมที่จอเป็นกราฟยอดขายบัตรรายสัปดาห์ ${weeks.map((v, i) => `สัปดาห์ ${i + 1} ${v} ใบ`).join(" ")} รวม 6,830 ใบ">
<path d="M40 30h360l-10 90-20 20v250h40v40l-20 150H50L30 430v-40h40V140l-20-20z" fill="#2b1458" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>
<rect x="56" y="40" width="328" height="70" rx="6" fill="${Y}"/><text x="220" y="86" text-anchor="middle" font-family="Orbitron,Kanit,sans-serif" font-weight="900" font-size="28" fill="${K}">SUNSET CITY</text>
<rect x="84" y="140" width="272" height="236" rx="10" fill="#0a0518" stroke="#5a2f86" stroke-width="8"/>
${weeks.map((v, i) => { const h = (v / 2240) * 170, x = 108 + i * 40; return `<rect x="${x}" y="${f1(352 - h)}" width="28" height="${f1(h)}" fill="${i === 5 ? Y : C}"/>${Array.from({ length: Math.floor(h / 10) }, (_, j) => `<line x1="${x}" x2="${x + 28}" y1="${f1(352 - j * 10)}" y2="${f1(352 - j * 10)}" stroke="#0a0518" stroke-width="2"/>`).join("")}`; }).join("")}
<line x1="100" x2="340" y1="353" y2="353" stroke="${P}" stroke-width="2"/><text x="104" y="166" font-family="Orbitron,Kanit,sans-serif" font-size="13" fill="${P}">HI 2240</text>
<path d="M30 390h380l-20 40H50z" fill="#5a2f86" stroke="${P}" stroke-width="4" stroke-linejoin="round"/>
<circle cx="130" cy="402" r="10" fill="${K}"/><line x1="130" y1="402" x2="122" y2="376" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="121" cy="372" r="11" fill="${P}"/>
${[0, 1, 2, 3].map((i) => `<circle cx="${236 + i * 34}" cy="${410 - (i % 2) * 8}" r="11" fill="${[Y, C, P, "#7cf0c8"][i]}"/>`).join("")}
<rect x="150" y="470" width="140" height="96" rx="6" fill="#1a0d38" stroke="#5a2f86" stroke-width="3"/><rect x="174" y="494" width="30" height="46" rx="3" fill="#ff8a3d"/><rect x="236" y="494" width="30" height="46" rx="3" fill="#ff8a3d"/><rect x="186" y="506" width="6" height="22" fill="${K}"/><rect x="248" y="506" width="6" height="22" fill="${K}"/></svg>
<div class="p3-t sky"><h2 data-words>บัตรขายไปแล้ว<br>6,830 จาก 9,000 ใบ</h2><p data-animate>หกสัปดาห์แรกของการขาย ยอดขึ้นทุกสัปดาห์ สัปดาห์ล่าสุดทำสถิติใหม่ 2,240 ใบ</p></div>
<ol class="wk fl" data-animate>${weeks.map((v, i) => `<li><b>${v.toLocaleString("en-US")}</b>สัปดาห์ ${i + 1}</li>`).join("")}</ol>`),
    s(4, "", "คนแต่ละคืน", `
${scape(900)}
<svg class="d cols" viewBox="0 0 720 ${H}" role="img" aria-label="เสาสามต้นสูงตามจำนวนบัตร ศุกร์ 2,400 ใบ เสาร์ 3,000 ใบ เต็มแล้ว อาทิตย์ 1,430 ใบ">${nights.map(([, v], i) => { const cx = 130 + i * 230, top = H - 40 - (v / 3000) * 210; return column(cx, top, 90) + bust(cx, top, 0.78); }).join("")}</svg>
<div class="p4-t sky"><h2 data-words>คืนวันเสาร์<br>เต็มแล้ว</h2><p data-animate>บัตรคืนละ 3,000 ใบ เสาสูงตามจำนวนที่ขายไป คืนวันอาทิตย์ยังเหลือมากที่สุด</p></div>
${nights.map(([n, v], i) => `<div class="nt fl${v === 3000 ? " full" : ""}" style="left:${578 + i * 230}px" data-animate><b>${v.toLocaleString("en-US")}</b><span>${n}${v === 3000 ? " · เต็ม" : ` · เหลือ ${(3000 - v).toLocaleString("en-US")}`}</span></div>`).join("")}
<p class="p4-f fl" data-animate>แนะนำให้ลูกค้าที่ยังไม่มีบัตรเลือกคืนวันอาทิตย์ ได้ดูวงอะคูสติกโดยไม่ต้องเบียด</p>`),
    s(5, "", "หนึ่งคืน", `
${scape(640)}
<svg class="d reels" viewBox="0 0 1280 656" role="img" aria-label="เทปม้วนเปิดแสดงลำดับเวลาหนึ่งคืน ${sched.map(([t, e]) => `${Math.floor(t)}:${t % 1 ? "30" : "00"} ${e}`).join(" ")}">${reel(150, 140)}${reel(1130, 140)}
<path d="M150 ${H + 87}H300L330 ${H}H950L980 ${H + 87}H1130" fill="none" stroke="#c08a5a" stroke-width="7"/>${[[300, H + 87], [330, H], [950, H], [980, H + 87]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#e6d6ff" stroke="${K}" stroke-width="3"/>`).join("")}
${sched.map(([t], i) => `<circle cx="${f1(tx(t))}" cy="${H}" r="9" fill="${i % 2 ? C : Y}" stroke="${K}" stroke-width="3"/><line x1="${f1(tx(t))}" x2="${f1(tx(t))}" y1="${i % 2 ? H + 10 : H - 10}" y2="${i % 2 ? H + 24 : H - 24}" stroke="${INK}" stroke-width="2"/>`).join("")}
<rect x="620" y="${H - 34}" width="40" height="22" rx="4" fill="#e6d6ff"/></svg>
<div class="p5-t sky"><h2 data-words>หนึ่งคืนบนเทปเจ็ดชั่วโมง</h2><p data-animate style="color:${MU};margin-top:8px">ทั้งสามคืนใช้ลำดับเดียวกัน 17:00 ถึงเที่ยงคืน</p></div>
${sched.map(([t, e], i) => `<div class="ev ${i % 2 ? "dn" : "up"}" style="left:${f1(tx(t) - 75)}px" data-animate><time>${Math.floor(t)}:${t % 1 ? "30" : "00"}</time>${e}</div>`).join("")}
<p class="p5-f fl" data-animate>ลิฟต์ขึ้นดาดฟ้าปิดรับคน 23:30 ทางลงเปิดถึง 00:30</p>`),
    s(6, "", "ผังงาน", `
${scape(470)}
<svg class="d dir" viewBox="0 0 880 420" role="img" aria-label="ป้ายผังดาดฟ้าชั้น 7 แบ่ง 6 โซน คุณอยู่ที่ทางออกลิฟต์ด้านล่างซ้าย">
<rect x="160" y="340" width="20" height="80" fill="#5a2f86"/><rect x="700" y="340" width="20" height="80" fill="#5a2f86"/>
<rect x="60" y="20" width="840" height="330" rx="10" fill="#fff1fb" stroke="${P}" stroke-width="6"/><rect x="60" y="20" width="840" height="40" rx="10" fill="${V}"/><text x="90" y="47" font-family="Orbitron,Kanit,sans-serif" font-weight="700" font-size="16" fill="#fff">ROOFTOP · LEVEL 7</text>
${zones.map(([n, , , x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="#1a1033" stroke-width="3"/><circle cx="${x + 24}" cy="${y + 24}" r="15" fill="#1a1033"/><text x="${x + 24}" y="${y + 30}" text-anchor="middle" font-family="Orbitron,Kanit,sans-serif" font-weight="900" font-size="16" fill="#fff">${n}</text>`).join("")}
<path d="M90 300h30v-30" fill="none" stroke="#1a1033" stroke-width="3"/><circle cx="96" cy="318" r="11" fill="#ff2975"/><circle cx="96" cy="318" r="20" fill="none" stroke="#ff2975" stroke-width="3"/></svg>
<ol class="lg" data-animate>${zones.map(([n, t, d, , , , , c]) => `<li style="--c:${c}"><i>${n}</i><b>${t}</b><span>${d || (n === 5 ? "ไฟเปลี่ยนสีทุก 15 นาที" : "ติดลิฟต์ฝั่งตะวันออก")}</span></li>`).join("")}</ol>
<div class="p6-f fl"><h2 data-words>ผังดาดฟ้าชั้น 7</h2><p data-animate>จุดสีแดงคือทางออกลิฟต์ เดินตรงไปทางขวาถึงลานอาหาร เวทีอยู่ซ้ายมือสุด ร้านรวม 82 ร้าน</p></div>`),
    s(7, "", "ภาพจากปีที่แล้ว", `
${scape(800)}
<svg class="d vhs" viewBox="0 0 1280 656" aria-hidden="true"><path d="M1016 ${H}a150 150 0 0 1 300 0z" fill="${C}" opacity=".5"/><path d="M1000 ${H}a150 150 0 0 1 300 0z" fill="#ff8a3d"/>
${Array.from({ length: 34 }, (_, i) => `<rect x="${(i * 173) % 1280}" y="${360 + (i % 4) * 7}" width="${60 + ((i * 37) % 140)}" height="3" fill="#fff" opacity="${0.35 + (i % 3) * 0.2}"/>`).join("")}
<rect y="356" width="1280" height="34" fill="#fff" opacity=".08"/></svg>
<p class="osd o-p" data-animate>▮▮ PAUSE</p><p class="osd o-c" data-animate>0:42:17</p><p class="osd o-sp" data-animate>SP · ซันเซ็ตซิตี้ 2569</p>
<div class="vq sky"><h2 data-words>ปีที่แล้วฝนตกหนึ่งคืน<br>คนก็ยังอยู่จนเพลงสุดท้าย</h2></div>
<div class="vn fl" data-animate><div><b>5,200</b><span>ผู้ร่วมงานสามคืน</span></div><div><b>64</b><span>ร้านค้า</span></div><div><b>91%</b><span>บอกว่าจะกลับมาอีก</span></div></div>`),
    s(8, "", "ซื้อบัตร", `
${scape(640)}
<div class="p8-s"><p class="en blink" aria-hidden="true">INSERT COIN</p><h2 data-words>หยอดเหรียญ แล้วเจอกันบนดาดฟ้า</h2></div>
<svg class="d coin" viewBox="0 0 420 400" role="img" aria-label="ประตูหยอดเหรียญตู้เกม ช่องซ้ายบัตรหนึ่งคืน ช่องขวาบัตรสามคืน"><rect x="20" y="20" width="380" height="360" rx="14" fill="#2b1458" stroke="${P}" stroke-width="6"/>
${[110, 310].map((x, i) => `<rect x="${x - 60}" y="70" width="120" height="170" rx="10" fill="#1a0d38" stroke="#5a2f86" stroke-width="4"/><rect x="${x - 34}" y="96" width="68" height="100" rx="6" fill="${i ? P : "#ff8a3d"}"/><rect x="${x - 6}" y="112" width="12" height="68" rx="3" fill="${K}"/><circle cx="${x}" cy="216" r="10" fill="#e6d6ff"/>`).join("")}
<rect x="130" y="280" width="160" height="70" rx="8" fill="#1a0d38" stroke="#5a2f86" stroke-width="4"/><path d="M180 300h60v20h-60z" fill="#0a0518"/></svg>
<div class="p8-l fl" style="left:110px;top:430px" data-animate><b>590 บาท</b>บัตรหนึ่งคืน</div>
<div class="p8-l fl" style="left:900px;top:430px;text-align:right" data-animate><b>1,390 บาท</b>สามคืน พร้อมเทปรวมเพลง</div>
<div class="p8-f fl" data-animate><p>จองบัตรในแอป PALM SIGNAL หรือเคาน์เตอร์ชั้น 1 พลาซ่าตัวอย่าง ทุกวัน 10:00–21:00 ถึง 5 มีนาคม 2570</p></div>`),
  ].join("\n"),
};
