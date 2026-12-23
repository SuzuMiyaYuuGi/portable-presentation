// Startup Pitch Dark: one idea per slide on a dark stage. No header bar: a thin progress spine runs down
// the far left, the brand sits small at the bottom, and the slide's one metric glows at one third of the width.
import { shellCss, slide } from "./_shell.mjs";
const id = "startuppitchdark", S = `[data-style="${id}"]`;
const V = "#a78bfa", C = "#22d3ee", O = "#fb923c", BG = "#100d1b", INK = "#f8f7ff", MU = "#c4bbdc", DIM = "#3a3258";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "sp " + cls, brand: "SPARK VECTOR · ตัวอย่าง", section, foot: "ชาร์จคิว · ระดมทุนรอบ Seed มีนาคม 2570 · ข้อมูลสมมติ", n, total: N }, `<div class="spine" style="--p:${(n / N) * 100}%" aria-hidden="true">${Array.from({ length: N }, (_, i) => `<i class="${i < n ? "on" : ""}" style="top:${(i / (N - 1)) * 100}%"></i>`).join("")}</div>` + body, n === 1);
const f1 = (v) => v.toFixed(1);
// traction: buildings live per month, 2569
const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const live = [2, 2, 3, 3, 4, 5, 7, 10, 15, 23, 34, 48];
const gx = (i) => 120 + i * 96, gy = (v) => 590 - (v / 50) * 500;
const curve = live.map((v, i) => `${i ? "L" : "M"}${gx(i)} ${f1(gy(v))}`).join("");
const miles = [[6, "ลูกค้ารายแรกจ่ายค่าบริการ"], [8, "ทำสัญญาผู้ติดตั้ง 3 ราย"], [11, "48 อาคาร · 2,900 คัน"]];
// market: area-proportional half circles
const mk = [["ทุกอาคารชุดที่มีหัวชาร์จ", 2400, DIM, "#5b4f8a"], ["อาคาร 150 ห้องขึ้นไป", 860, "#2a2350", V], ["เป้าหมาย 3 ปี", 120, "#4c1d95", C]];
const R0 = 560, mr = (v) => R0 * Math.sqrt(v / 2400);
// use of funds, 45 ล้านบาท
const funds = [["ทีมวิศวกรรม", 18, V], ["ขายและติดตั้ง", 13.5, C], ["หัวชาร์จสำรองคลัง", 9, O], ["เงินสำรอง", 4.5, "#e9e4ff"]];
let fx = 0;
const fseg = funds.map(([t, v, c]) => { const w = (v / 45) * 1160, x = fx; fx += w; return { t, v, c, x, w }; });

export default {
  id, name: "Startup Pitch Dark", category: "product", register: "sales", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["lightning", "fill"]],
  routing: {
    useWhen: "ระดมทุน เดโมเดย์ งานพิตช์ต่อนักลงทุน ที่ต้องการหนึ่งความคิดต่อหนึ่งหน้า",
    fonts: "Manrope EN · Noto Sans Thai TH",
    grammar: "เวทีมืด หนึ่งหน้าหนึ่งความคิด ตัวเลขหลักเรืองแสงที่หนึ่งในสามของความกว้าง เส้นความคืบหน้าบางด้านซ้ายแทนแถบหัว กราฟเต็มหน้า",
    avoid: "เนื้อหาหลายประเด็นในหน้าเดียว ตารางยาว และการ์ดเรียงแถว",
  },
  css: shellCss(id, { a1: V, a2: C, a3: O, bg0: BG, bg1: "#1b1630", ink: INK, muted: MU, line: "rgba(167,139,250,.3)", soft: "#2d2450" },
    { display: '"Manrope","Noto Sans Thai",sans-serif', stage: 656, sans: '"Noto Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:radial-gradient(800px 500px at 33% 40%,#1e1838 0,transparent 70%),${BG}}
${S} h1,${S} h2{font-family:"Noto Sans Thai",sans-serif;font-weight:700}
${S} h1{font-size:60px}${S} h2{font-size:44px}${S} h3{font-size:21px;font-weight:600}
${S} p{font-size:18px;color:${MU}}
${S} .glow{font:800 120px/1.3 "Manrope","Noto Sans Thai",sans-serif;color:${INK};text-shadow:0 0 28px rgba(167,139,250,.75),0 0 70px rgba(167,139,250,.35);letter-spacing:-.02em}
${S} .glow small{font-size:.4em;font-weight:600;margin-left:8px}
${S} .lab{font:600 15px/1.4 "Manrope","Noto Sans Thai",sans-serif;letter-spacing:.1em;color:${V};text-transform:uppercase}
${S} .spine{left:28px;top:44px;width:3px;height:560px;background:${DIM}}
${S} .spine::before{content:"";position:absolute;left:0;top:0;width:3px;height:var(--p);background:${V};box-shadow:0 0 12px ${V}}
${S} .spine i{position:absolute;left:-4px;width:11px;height:11px;margin-top:-5px;border-radius:50%;background:${BG};border:2px solid ${DIM}}
${S} .spine i.on{border-color:${V};background:${V}}
html${S}${S} .header{left:20px;top:670px;padding:0}
${S} .header .mark{width:28px;height:28px;border-radius:6px;background:${V};color:${BG}}
${S} .header .brand{gap:10px}
${S} .brand-text{display:flex;gap:12px;align-items:baseline}
${S} .brand-text strong{font:800 13px/1.3 "Manrope","Noto Sans Thai",sans-serif;letter-spacing:.14em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{height:64px;right:40px;color:${MU}}
@keyframes spIn{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:spIn;animation-duration:.9s}
${S} .slide.active [data-words] .w{animation-name:spIn}
${S} .draw{stroke-dasharray:1;stroke-dashoffset:1}
${S} .slide.active .draw{animation:spDraw 1.8s .3s ease-out forwards}
@keyframes spDraw{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){${S} .draw{stroke-dashoffset:0}${S} .slide.active .draw{animation:none}}
@media print{${S} .draw{stroke-dashoffset:0}}

/* 1 cone */
${S} .cone{left:0;top:0;width:1280px;height:656px}
${S} .c1-w{left:0;top:300px;width:1280px;text-align:center}
html${S}${S} .content .c1-w h1{display:block;font:800 128px/1.3 "Manrope","Noto Sans Thai",sans-serif;letter-spacing:-.03em;color:${INK};text-shadow:0 0 40px rgba(167,139,250,.5)}
${S} .c1-w p{font-size:21px;margin-top:14px}
${S} .c1-k{left:0;top:596px;width:1280px;text-align:center}
/* 2 broken line */
${S} .brk{left:0;top:0;width:1280px;height:656px}
${S} .p2-t{left:80px;top:60px;width:700px}
${S} .p2-m{left:330px;top:390px;width:440px}
${S} .p2-m p{margin-top:-6px}
${S} .p2-a{left:860px;top:110px;width:340px}
${S} .p2-b{left:860px;top:520px;width:340px}
/* 3 device */
${S} .dev{left:80px;top:16px;width:660px;height:630px}
${S} .p3-t{left:740px;top:70px;width:480px}
${S} .co{width:420px;padding-left:22px;border-left:2px solid ${C}}
${S} .co h3{color:${INK}}${S} .co p{font-size:17px}
${S} .p3-g{left:740px;top:520px;width:480px}
${S} .p3-g .glow{font-size:64px}
/* 4 market */
${S} .mkt{left:80px;top:0;width:1120px;height:656px}
${S} .p4-t{left:80px;top:44px;width:380px}
${S} .ml{text-align:center;width:360px}
${S} .ml b{display:block;font:800 30px/1.3 "Manrope","Noto Sans Thai",sans-serif;color:${INK}}
${S} .ml span{font-size:16px;color:${MU}}
${S} .p4-n{left:930px;top:60px;width:290px;text-align:right}
/* 5 hockey */
${S} .hk{left:0;top:0;width:1280px;height:656px}
${S} .hk text{font:600 14px "Noto Sans Thai",sans-serif;fill:${MU}}
${S} .p5-t{left:80px;top:48px;width:520px}
${S} .p5-g{left:330px;top:200px;width:360px}
${S} .ms{width:250px;font-size:16px;line-height:1.45;padding:8px 12px;background:#1b1630;border:1px solid ${DIM};border-radius:8px}
${S} .ms time{display:block;font:600 14px "Manrope","Noto Sans Thai",sans-serif;color:${C}}
/* 6 2x2 */
${S} .qd{left:520px;top:40px;width:640px;height:580px}
${S} .qd text{font:600 15px "Noto Sans Thai",sans-serif;fill:${MU}}
${S} .p6-t{left:80px;top:70px;width:400px}
${S} .p6-t p{margin-top:16px}
${S} .qn{width:170px;font-size:15px;line-height:1.45;color:${MU}}
${S} .qn.us{color:${INK};font-weight:600}
${S} .p6-g{left:80px;top:420px;width:400px}
${S} .p6-g .glow{font-size:84px}
/* 7 funds */
${S} .fb{left:60px;top:300px;width:1160px;height:96px}
${S} .p7-t{left:80px;top:70px;width:900px}
${S} .fl{width:240px}
${S} .fl b{display:block;font:800 34px/1.3 "Manrope","Noto Sans Thai",sans-serif}
${S} .fl span{font-size:16px;color:${MU}}
/* 8 ask */
${S} .p8-l{left:80px;top:96px}
${S} .p8-a{left:80px;top:150px;width:1100px}
${S} .p8-a .glow{font-size:180px;line-height:1.3}
${S} .p8-p{left:80px;top:470px;width:620px}
${S} .p8-c{left:800px;top:470px;width:400px;border-left:2px solid ${V};padding-left:24px}
${S} .p8-c b{color:${INK};font-size:18px}

@media(max-width:720px){
  ${S} .spine{display:none}
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .glow{font-size:72px}${S} .p8-a .glow{font-size:64px}html${S}${S} .content .c1-w h1{font-size:64px}
  ${S} .cone,${S} .brk,${S} .hk{height:300px;padding:0}
  ${S} .cone{order:-1;margin-bottom:-160px}
  ${S} .dev{height:420px;padding:0}${S} .mkt{height:300px;padding:0;order:3}${S} .qd{height:340px;padding:0;order:2}
  ${S} .fb{height:70px;padding:0 22px}
  ${S} .content>.co,${S} .content>.p8-c{margin:8px 22px;padding:4px 0 4px 18px}
  ${S} .content>.ms{margin:6px 22px;order:4}
  ${S} .qn{order:3}
  ${S} .content>.ml,${S} .content>.fl{order:4;text-align:left}
  ${S} .p4-n{text-align:left}
}
`,
  slides: [
    s(1, "", "เปิดเรื่อง", `
<svg class="d cone" viewBox="0 0 1280 656" aria-hidden="true"><defs><linearGradient id="spcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e4ff" stop-opacity=".55"/><stop offset="1" stop-color="${V}" stop-opacity=".06"/></linearGradient><radialGradient id="sppool"><stop offset="0" stop-color="${V}" stop-opacity=".45"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></radialGradient></defs>
<path d="M600 0h80l330 600H270z" fill="url(#spcone)"/><ellipse cx="640" cy="600" rx="380" ry="46" fill="url(#sppool)"/><rect x="610" y="0" width="60" height="10" rx="3" fill="#e9e4ff"/></svg>
<p class="c1-k lab" data-animate>SPARK VECTOR · Seed 2570</p>
<div class="c1-w"><h1 data-animate>ChargeQ</h1><p data-animate>ระบบจัดคิวหัวชาร์จรถไฟฟ้าสำหรับคอนโด</p></div>`),
    s(2, "", "ปัญหา", `
<svg class="d brk" viewBox="0 0 1280 656" aria-hidden="true"><path class="draw" pathLength="1" d="M60 300C200 300 260 268 380 276S540 300 600 292" fill="none" stroke="${V}" stroke-width="6" stroke-linecap="round"/>
<path d="M600 292l14-18 10 26 12-14" fill="none" stroke="${V}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M720 352l12 16 10-24 14 18" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M756 362C860 380 980 420 1220 470" fill="none" stroke="${O}" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round"/><circle cx="660" cy="322" r="40" fill="none" stroke="${DIM}" stroke-width="2" stroke-dasharray="4 6"/></svg>
<h2 class="p2-t" data-words>คืนวันธรรมดา<br>หัวชาร์จ 4 หัว รถ 40 คัน</h2>
<div class="p2-m"><div class="glow">3:10<small>ชม.</small></div><p data-animate>เวลารอเฉลี่ยของลูกบ้านในอาคารนำร่อง</p></div>
<div class="p2-a" data-animate><h3>ก่อนเส้นขาด</h3><p>ลูกบ้านเสียบชาร์จแล้วจอดทิ้งข้ามคืน คนถัดไปไม่รู้ว่าเมื่อไรจะว่าง</p></div>
<div class="p2-b" data-animate><h3>หลังเส้นขาด</h3><p>นิติบุคคลรับเรื่องร้องเรียนเรื่องที่จอดสัปดาห์ละ 11 ครั้ง</p></div>`),
    s(3, "", "ผลิตภัณฑ์", `
<svg class="d dev" viewBox="0 0 660 630" role="img" aria-label="หน้าจอแอปชาร์จคิวบนโทรศัพท์ แสดงคิวรอชาร์จและเวลาที่จะได้ชาร์จ"><g transform="rotate(-12 310 330)">
<rect x="170" y="40" width="300" height="590" rx="42" fill="#1b1630" stroke="#5b4f8a" stroke-width="4"/><rect x="186" y="56" width="268" height="558" rx="30" fill="#0b0915"/><rect x="270" y="70" width="100" height="18" rx="9" fill="#1b1630"/>
<rect x="206" y="110" width="140" height="14" rx="7" fill="${MU}"/><rect x="206" y="134" width="90" height="10" rx="5" fill="${DIM}"/>
<circle cx="320" cy="250" r="78" fill="none" stroke="${DIM}" stroke-width="14"/><path d="M320 172A78 78 0 1 1 252 289" fill="none" stroke="${C}" stroke-width="14" stroke-linecap="round"/><rect x="290" y="236" width="60" height="26" rx="6" fill="${INK}"/>
${[0, 1, 2, 3].map((i) => `<rect x="206" y="${360 + i * 56}" width="228" height="44" rx="10" fill="${i ? "#1b1630" : "#2d2450"}"/><circle cx="230" cy="${382 + i * 56}" r="10" fill="${i ? DIM : V}"/><rect x="250" y="${374 + i * 56}" width="${110 - i * 14}" height="8" rx="4" fill="${i ? "#5b4f8a" : INK}"/><rect x="250" y="${388 + i * 56}" width="60" height="6" rx="3" fill="${DIM}"/>`).join("")}
<rect x="206" y="580" width="228" height="20" rx="10" fill="${V}"/></g>
<g stroke="${C}" stroke-width="2" fill="none"><path d="M340 224L560 228H660M268 392L560 338H660M410 520L560 448H660"/></g><g stroke="${C}" stroke-width="2" fill="${C}"><circle cx="340" cy="224" r="7"/><circle cx="268" cy="392" r="7"/><circle cx="410" cy="520" r="7"/></g></svg>
<h2 class="p3-t" data-words>แอปเดียว<br>บอกว่าถึงคิวเมื่อไร</h2>
<div class="co" style="left:740px;top:224px" data-animate><h3>นับถอยหลังถึงคิว</h3><p>คำนวณจากแบตที่เหลือของรถคันก่อนหน้า</p></div>
<div class="co" style="left:740px;top:334px" data-animate><h3>ย้ายรถอัตโนมัติ</h3><p>แจ้งเจ้าของรถเมื่อชาร์จเต็ม เกิน 20 นาทีคิดค่าจอด</p></div>
<div class="co" style="left:740px;top:444px;border-color:${V}" data-animate><h3>ติดตั้งกับหัวเดิม</h3><p>กล่องควบคุมต่อกับหัวชาร์จ 6 ยี่ห้อที่ใช้มากในคอนโด</p></div>`),
    s(4, "", "ตลาด", `
<svg class="d mkt" viewBox="0 0 1120 656" role="img" aria-label="ครึ่งวงกลมซ้อนกัน พื้นที่ตามจำนวนอาคาร ทั้งหมด 2,400 อาคาร กลุ่มที่เข้าถึงได้ 860 อาคาร เป้าหมาย 3 ปี 120 อาคาร">${mk.map(([, v, f, st]) => { const r = mr(v); return `<path d="M${f1(560 - r)} 656A${f1(r)} ${f1(r)} 0 0 1 ${f1(560 + r)} 656z" fill="${f}" stroke="${st}" stroke-width="2"/>`; }).join("")}</svg>
<h2 class="p4-t" data-words>ตลาดเริ่ม<br>ที่อาคารใหญ่</h2>
${mk.map(([t, v], i) => `<div class="ml" style="left:460px;top:${f1(656 - mr(v) + (i === 2 ? -110 : 14))}px" data-animate><b${i === 2 ? ' class="glow" style="font-size:64px"' : ""}>${v.toLocaleString("en-US")}</b><span>${t}</span></div>`).join("")}
<p class="p4-n" data-animate>ตัวเลขเป็นจำนวนอาคารชุดในเขตเมืองที่มีหัวชาร์จตั้งแต่ 2 หัวขึ้นไป สำรวจโดยทีมงาน ธันวาคม 2569</p>`),
    s(5, "", "การเติบโต", `
<svg class="d hk" viewBox="0 0 1280 656" role="img" aria-label="กราฟจำนวนอาคารที่ใช้งานรายเดือนปี 2569 ${months.map((m, i) => `${m} ${live[i]}`).join(" ")}"><defs><linearGradient id="sparea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${V}" stop-opacity=".35"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></linearGradient></defs>
${[10, 20, 30, 40, 50].map((v) => `<line x1="120" x2="1176" y1="${gy(v)}" y2="${gy(v)}" stroke="${DIM}" stroke-dasharray="2 8"/><text x="1190" y="${gy(v) + 5}" aria-hidden="true">${v}</text>`).join("")}
<path d="${curve}L${gx(11)} 590L120 590z" fill="url(#sparea)"/><path class="draw" pathLength="1" d="${curve}" fill="none" stroke="${V}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
${live.map((v, i) => `<circle cx="${gx(i)}" cy="${f1(gy(v))}" r="${miles.some(([m]) => m === i) ? 9 : 4}" fill="${miles.some(([m]) => m === i) ? C : V}"/><text x="${gx(i)}" y="620" text-anchor="middle" aria-hidden="true">${months[i]}</text>`).join("")}</svg>
<h2 class="p5-t" data-words>อาคารที่ใช้งานจริง<br>ปี 2569</h2>
<div class="p5-g"><div class="glow">48</div><p data-animate>อาคาร ณ ธันวาคม โต 3.2 เท่าในสามเดือน</p></div>
${miles.map(([m, t], i) => `<div class="ms" style="left:${[440, 640, 850][i]}px;top:${[430, 350, 110][i]}px" data-animate><time>${months[m]} 2569</time>${t}</div>`).join("")}`),
    s(6, "", "คู่แข่ง", `
<svg class="d qd" viewBox="0 0 640 580" role="img" aria-label="แผนภาพสี่ช่อง แกนนอนจองเองไปถึงจัดคิวอัตโนมัติ แกนตั้งยี่ห้อเดียวไปถึงทุกยี่ห้อ ชาร์จคิวอยู่มุมขวาบน">
<rect x="320" y="20" width="300" height="270" fill="#1b1630"/><line x1="20" x2="620" y1="290" y2="290" stroke="#5b4f8a" stroke-width="2"/><line x1="320" x2="320" y1="20" y2="560" stroke="#5b4f8a" stroke-width="2"/>
<path d="M612 284l8 6-8 6M314 28l6-8 6 8" fill="none" stroke="#5b4f8a" stroke-width="2"/>
<text x="610" y="320" text-anchor="end">จัดคิวอัตโนมัติ</text><text x="30" y="320">จองเอง</text><text x="334" y="44">ใช้ได้ทุกยี่ห้อหัวชาร์จ</text><text x="334" y="550">ยี่ห้อเดียว</text>
<circle cx="520" cy="110" r="40" fill="${V}" opacity=".25"/><circle cx="520" cy="110" r="16" fill="${V}"/><circle cx="470" cy="430" r="12" fill="#5b4f8a"/><circle cx="160" cy="180" r="12" fill="#5b4f8a"/><circle cx="110" cy="460" r="12" fill="#5b4f8a"/></svg>
<div class="p6-t"><h2 data-words>มุมขวาบน<br>ยังว่างอยู่</h2><p data-animate>ทางเลือกที่ลูกบ้านใช้วันนี้ต้องให้คนจัดการเอง หรือผูกกับหัวชาร์จยี่ห้อเดียว</p></div>
<div class="p6-g"><div class="glow">6<small>ยี่ห้อ</small></div><p data-animate>หัวชาร์จที่ชาร์จคิวต่อได้แล้ว</p></div>
<p class="qn us" style="left:1074px;top:96px" data-animate>ชาร์จคิว</p>
<p class="qn" style="left:1010px;top:494px" data-animate>แอปของผู้ผลิตหัวชาร์จ</p>
<p class="qn" style="left:700px;top:244px" data-animate>ไลน์กลุ่มนิติบุคคล</p>
<p class="qn" style="left:650px;top:524px" data-animate>สมุดจองหน้าลิฟต์</p>`),
    s(7, "", "ใช้เงิน", `
<h2 class="p7-t" data-words>เงิน 45 ล้านบาท ใช้ใน 18 เดือน</h2>
<svg class="d fb" viewBox="0 0 1160 96" preserveAspectRatio="none" role="img" aria-label="แถบแบ่งสัดส่วนการใช้เงิน ${funds.map(([t, v]) => `${t} ${v} ล้านบาท`).join(" ")}">${fseg.map(({ x, w, c }) => `<rect x="${f1(x)}" y="0" width="${f1(w - 4)}" height="96" fill="${c}"/>`).join("")}</svg>
${fseg.map(({ t, v, c, x }, i) => `<div class="fl" style="left:${f1(Math.min(60 + x, 980))}px;top:${i % 2 ? 420 : 168}px${i === 3 ? ";text-align:right" : ""}" data-animate><b style="color:${c}">${v}</b><span>ล้านบาท · ${t} · ${Math.round((v / 45) * 100)}%</span></div>`).join("")}
<p data-animate style="left:80px;top:560px;width:900px">เป้าหมายเมื่อเงินรอบนี้หมด 400 อาคาร รายได้ต่อเดือน 6.8 ล้านบาท และจุดคุ้มทุนในไตรมาส 3 ปี 2571</p>`),
    s(8, "", "สิ่งที่ขอ", `
<p class="p8-l lab" data-animate>รอบ Seed · ปิดรับ 30 เมษายน 2570</p>
<div class="p8-a"><div class="glow">45<small>ล้านบาท</small></div></div>
<p class="p8-p" data-animate>แลกหุ้น 15% มูลค่าก่อนลงทุน 255 ล้านบาท นักลงทุนนำรอบยืนยันแล้ว 20 ล้านบาท</p>
<div class="p8-c" data-animate><p><b>ณัฐ วงศ์ประเสริฐ · ผู้ก่อตั้ง</b><br>นัดสาธิตที่อาคารนำร่องได้ทุกวันพฤหัสบดี</p></div>`),
  ].join("\n"),
};
