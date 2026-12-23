// Eco craft: kraft package dieline. Every slide is an unfolded paper object on kraft: faces with dashed fold lines,
// glue tabs, a die-cut label tied with twine, hang tags and a return envelope. Copy sits on the faces.
import { shellCss, slide } from "./_shell.mjs";
const id = "ecocraft", S = `[data-style="${id}"]`;
const KR = "#d9bb8c", KD = "#b38a55", KL = "#ecdcbc", I = "#29352a", M = "#3f6212", BR = "#6b3d0a", TW = "#8a5a2b", CR = "#fbf7ea";
const N = 8;
const s = (n, section, body) => slide({ cls: "ec", brand: "MOSS & FIBER · ตัวอย่าง", section, foot: "บรรจุภัณฑ์เส้นใยผักตบชวา · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const cut = (d, fill = KL) => `<path d="${d}" fill="${fill}" stroke="${BR}" stroke-width="2.2" stroke-linejoin="round"/>`;
const fold = (d) => `<path d="${d}" fill="none" stroke="${BR}" stroke-width="1.6" stroke-dasharray="9 6"/>`;
const twine = (d) => `<path d="${d}" fill="none" stroke="${TW}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9975e" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>`;
// water hyacinth sprig: bulbous leaf stalks and a purple flower spike
const sprig = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"><path d="M-30 0q-6-40-30-62q30 0 36 30zM30 0q6-44 34-66q-34-2-40 34zM0 0q-4-50 0-90" fill="#7aa33a"/><ellipse cx="-24" cy="-14" rx="10" ry="14" fill="#9cc04f"/><ellipse cx="22" cy="-16" rx="10" ry="15" fill="#9cc04f"/>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${i % 2 ? 9 : -9}" cy="${-98 - i * 16}" rx="11" ry="8" fill="#a78bfa"/>`).join("")}<path d="M-34 0h68" stroke-width="3"/></g>`;

// slide 2: the full dieline; faces carry one message each
const F = { gl: [190, 230, 40, 220], ls: [230, 230, 130, 220], fr: [360, 230, 300, 220], rs: [660, 230, 130, 220], bk: [790, 230, 300, 220], lid: [360, 100, 300, 130], bt: [360, 450, 300, 130] };
const r = ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`;
const die = [
  cut(`M190 240l40-10v220l-40-10z`, KR), cut(r(F.ls)), cut(r(F.fr)), cut(r(F.rs)), cut(r(F.bk)), cut(r(F.lid)), cut(`M360 100v-20q0-20 20-20h260q20 0 20 20v20z`), cut(r(F.bt)),
  cut(`M234 230l18-74h90l18 74z`), cut(`M664 230l18-74h90l18 74z`), cut(`M234 450l18 74h90l18-74z`), cut(`M664 450l18 74h90l18-74z`),
  fold("M230 230v220M360 230v220M660 230v220M790 230v220M360 230h300M360 450h300M360 100h300M230 230h130M660 230h130M230 450h130M660 450h130"),
].join("");

// slide 3: one box, material by weight (sums to 100%)
const mats = [["เส้นใยผักตบชวา", 62], ["กระดาษลังใช้ซ้ำ", 30], ["กาวแป้งมันสำปะหลัง", 6], ["หมึกถั่วเหลือง", 2]];

// slide 4: an open loop of six stations
const LX = 640, LY = 340, LR = 200, A0 = -60, A1 = 240;
const st = ["เก็บผักตบจากคลอง", "ตากแดดเจ็ดวัน", "ต้มและตีเป็นเยื่อ", "ขึ้นแผ่นแล้วพับกล่อง", "ส่งสินค้าถึงบ้าน", "คืนร้านหรือฝังดิน"];
const sub = ["ทุกเช้าวันอังคาร", "ลดน้ำหนักเหลือหนึ่งในสิบ", "ไม่ใช้สารฟอกขาว", "วันละ 120 ใบ", "ใช้ซ้ำได้อย่างน้อย 3 รอบ", "ย่อยหมดในราว 60 วัน"];
const ang = (i) => ((A0 + ((A1 - A0) * (i + 0.5)) / 6) * Math.PI) / 180;
const lp = (a, rr = LR) => [LX + rr * Math.cos(a), LY + rr * Math.sin(a)].map((v) => v.toFixed(1));
const loopArc = `M${lp((A0 * Math.PI) / 180)}A${LR} ${LR} 0 1 1 ${lp((A1 * Math.PI) / 180)}`;

// slide 6: balance, the beam tilts by the weight difference (per 100 boxes)
const WL = 4.2, WR = 3.6, tilt = Math.min(14, (WL - WR) * 20);
const bx = 640, by = 210, arm = 250, rad = (tilt * Math.PI) / 180;
const endL = [bx - arm * Math.cos(rad), by + arm * Math.sin(rad)], endR = [bx + arm * Math.cos(rad), by - arm * Math.sin(rad)];
const pan = ([x, y], fill) => `<path d="M${x.toFixed(0)} ${y.toFixed(0)}L${(x - 90).toFixed(0)} ${(y + 150).toFixed(0)}M${x.toFixed(0)} ${y.toFixed(0)}L${(x + 90).toFixed(0)} ${(y + 150).toFixed(0)}" stroke="${I}" stroke-width="2"/><path d="M${(x - 110).toFixed(0)} ${(y + 150).toFixed(0)}h220q-20 40-110 40t-110-40z" fill="${fill}" stroke="${I}" stroke-width="2.5"/>`;

// slide 7: hang tags on strings of different length
const tags = [["เก็บในที่แห้ง", "ความชื้นทำให้เส้นใยขึ้นรา เก็บห่างจากห้องน้ำ", 90], ["ห้ามแช่น้ำ", "เปียกได้นิดหน่อย เช็ดแล้วตากลมให้แห้ง", 210], ["ตากลมได้", "ใช้ที่ร่ม แดดจัดทำให้สีซีดเร็ว", 130], ["ชำรุดส่งคืน", "ซ่อมให้ฟรีปีแรก นับจากวันที่ซื้อ", 250]];

export default {
  id, name: "Eco Craft Packaging", category: "agriculture", register: "community", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,700&family=Anuphan:wght@400;500;600;700&display=swap",
  icons: [["leaf", "fill"]],
  routing: {
    useWhen: "สินค้าชุมชน บรรจุภัณฑ์รักษ์โลก งานหัตถกรรม และการเล่าที่มาของวัตถุดิบอย่างโปร่งใส",
    fonts: "Newsreader EN · Anuphan TH",
    grammar: "กระดาษคราฟต์ เส้นพับประ ลิ้นทากาว ฉลากไดคัตผูกเชือก ป้ายแขวน ซองส่งคืน ข้อความอยู่บนหน้ากล่องที่คลี่ออก",
    avoid: "สีสด ภาพเงา และกราฟิกแบบดิจิทัลมันวาว",
  },
  css: shellCss(id, { a1: M, a2: "#854d0e", a3: "#65a30d", bg0: KR, bg1: CR, ink: I, muted: "#3d4a3e", line: "rgba(41,53,42,.3)", soft: "#dfe8cc" },
    { display: '"Newsreader","Anuphan",serif', stage: 668, sans: '"Anuphan","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${KR} repeating-linear-gradient(97deg,rgba(107,61,10,.05) 0 2px,transparent 2px 9px)}
html${S}${S} .header{left:32px;top:22px;height:auto;padding:5px 14px 5px 5px;border:1.6px dashed ${BR};border-radius:4px;background:${KL}}
${S} .header .brand{gap:8px}
${S} .header .mark{width:28px;height:28px;border-radius:50%;background:${M};color:${CR}}
${S} .brand-text{display:flex;gap:10px;align-items:baseline}
${S} .brand-text strong{font:700 15px/1.3 "Newsreader","Anuphan",serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{right:32px}
${S} .content p{font-size:17px;line-height:1.55}
${S} .art{left:0;top:0;width:1280px;height:668px}
${S} h1{font-size:54px;font-weight:700}
${S} h2{font-size:38px;font-weight:700}
${S} h3{font-size:20px;font-weight:700}
${S} .en{font:500 italic 18px/1.3 "Newsreader","Anuphan",serif;color:${M}}
${S} .face{text-align:center;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:10px 12px}
${S} .content .face p{font-size:15px;line-height:1.5}
${S} .content .face.sm p{font-size:14px}
@keyframes ecUnfold{from{opacity:0;transform:perspective(900px) rotateX(-55deg)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ecUnfold;animation-duration:.8s;transform-origin:50% 0}
/* nutrition-style label */
${S} .nf{left:120px;top:84px;width:330px;background:${CR};border:3px solid ${I};padding:14px 18px}
${S} .nf h2{font:800 34px/1.34 "Anuphan",sans-serif;border-bottom:10px solid ${I};padding-bottom:4px}
${S} .nf .row{display:flex;justify-content:space-between;border-bottom:1.5px solid ${I};padding:5px 0;font-size:17px}
${S} .nf .row.th{border-bottom:5px solid ${I};font-weight:700}
${S} .nf .row b{font-weight:700}
${S} .nf .pbar{height:8px;background:${M};margin:-2px 0 4px}
/* tags */
${S} .tg{width:220px;padding:56px 18px 18px;text-align:center}
${S} .tg h3{font-size:22px}
/* envelope checklist */
${S} .chk{list-style:none;margin:12px 0 0;padding:0}
${S} .chk li{display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start;padding:7px 0;border-bottom:1.6px dashed ${BR};font-size:17px}
${S} .chk li::before{content:"";width:22px;height:22px;border:2.5px solid ${I};border-radius:3px;margin-top:4px}

@media(max-width:720px){
  html${S}${S}${S} .header{margin:0 22px 12px;padding:5px 12px 5px 5px;border:1.6px dashed ${BR};background:${KL}}
  ${S} .content>.art{height:auto;aspect-ratio:1280/668;padding:0}
  ${S} .content>.art.crop{aspect-ratio:auto;height:320px}
  ${S} h1{font-size:38px}${S} h2{font-size:30px}
  ${S} .content>div{text-align:left!important}${S} .content>.face{height:auto!important;align-items:flex-start;margin:6px 22px;background:${KL};border:1.6px dashed ${BR};padding:12px 16px}
  ${S} .content>:is(.nf,.box){margin:10px 22px;padding:14px 18px}
  ${S} .content>.tg{margin:8px 22px;padding:16px 18px;background:${CR};border:2px solid ${BR};border-radius:6px}
}
`,
  slides: [
    s(1, "ฉลากหน้ากล่อง", `
<svg class="d art" viewBox="0 0 1280 668" aria-hidden="true">
<path d="M0 470L1280 300" stroke="${KD}" stroke-width="1.6" stroke-dasharray="9 6"/>
${twine("M-10 520C300 470 600 420 1290 330")}${twine("M760 -10C740 200 720 420 700 680")}
<path d="M110 92h420q30 0 30 30v40q-20 30 0 60v40q-20 30 0 60v40q-20 30 0 60v40q0 30-30 30H110q-30 0-30-30v-40q20-30 0-60v-40q20-30 0-60v-40q20-30 0-60v-40q0-30 30-30z" fill="${CR}" stroke="${BR}" stroke-width="2.2"/>
<path d="M120 114h400q18 0 18 18v320q0 18-18 18H120q-18 0-18-18V132q0-18 18-18z" fill="none" stroke="${M}" stroke-width="1.4"/>
<circle cx="704" cy="380" r="26" fill="${TW}"/><path d="M704 380q-60-60-90-20q30 40 90 20zM704 380q50-70 90-40q-30 46-90 40z" fill="none" stroke="${TW}" stroke-width="6" stroke-linecap="round"/><path d="M704 380l-30 90M704 380l20 96" stroke="${TW}" stroke-width="6" stroke-linecap="round"/>
<g transform="translate(980 210) rotate(-8)"><circle r="96" fill="none" stroke="${M}" stroke-width="3"/><circle r="84" fill="none" stroke="${M}" stroke-width="1.4" stroke-dasharray="4 5"/></g>
${sprig(1000, 600, 1.4)}${sprig(1150, 610, 1)}</svg>
<p class="en" style="left:140px;top:136px;width:360px" data-animate>Hand-formed fiber box · No. 01</p>
<h1 style="left:140px;top:176px;width:380px" data-words>กล่องที่<br>กลับบ้านได้</h1>
<p style="left:140px;top:384px;width:370px" data-animate>บรรจุภัณฑ์เส้นใยผักตบชวา จากกลุ่มแม่บ้านบ้านท่าน้ำใส เริ่มใช้กับสินค้าทุกชิ้น 1 กันยายน 2569</p>
<p style="left:906px;top:160px;width:150px;text-align:center;font:700 22px/1.4 'Anuphan',sans-serif;color:${M}" data-animate>พลาสติก<br><span style="font-size:40px">0</span> กรัม</p>`),

    s(2, "คลี่กล่อง", `
<svg class="d art" viewBox="0 0 1280 668" role="img" aria-label="แบบคลี่กล่อง ฝา หน้า ข้าง หลัง ก้น และลิ้นทากาว แต่ละหน้ามีข้อความหนึ่งเรื่อง">${die}
<path d="M196 300l28-6M196 340l28-6M196 380l28-6" stroke="${BR}" stroke-width="1.2"/>${sprig(610, 446, 0.55)}</svg>
<h2 style="left:32px;top:76px;width:300px;font-size:32px" data-words>คลี่ออก<br>หกหน้า หกเรื่อง</h2>
<div class="face" style="left:360px;top:100px;width:300px;height:130px" data-animate><h3>ฝา</h3><p>ดึงลิ้นขึ้นก็เปิดได้ ไม่ต้องใช้กรรไกร</p></div>
<div class="face" style="left:360px;top:236px;width:300px;height:100px" data-animate><p class="en">MOSS &amp; FIBER</p><h3 style="font-size:24px">ตะกร้าผักตบใบเล็ก</h3></div>
<div class="face sm" style="left:230px;top:230px;width:130px;height:220px" data-animate><h3>ข้างซ้าย</h3><p>ไม่มีเทปกาว พับล็อกเอง</p></div>
<div class="face sm" style="left:660px;top:230px;width:130px;height:220px" data-animate><h3>ข้างขวา</h3><p>พิมพ์ด้วยหมึกถั่วเหลือง</p></div>
<div class="face" style="left:790px;top:230px;width:300px;height:220px" data-animate><h3>ด้านหลัง</h3><p>ชื่อคนสาน ป้าสำลี ใจดี<br>สานเสร็จ 12 สิงหาคม 2569</p></div>
<div class="face" style="left:360px;top:450px;width:300px;height:130px" data-animate><h3>ก้นกล่อง</h3><p>ส่งกล่องคืนที่ร้าน ลด 20 บาท</p></div>
<p style="left:820px;top:520px;width:420px" data-animate>เส้นประคือรอยพับ เส้นทึบคือรอยตัด ลิ้นซ้ายสุดทากาวแป้งมัน</p>`),

    s(3, "ส่วนประกอบ", `
<svg class="d art" viewBox="0 0 1280 668" aria-hidden="true"><path d="M90 20h390v640H90z" fill="${KL}" stroke="${BR}" stroke-width="2.2"/>${fold("M90 340h390")}
<path d="M560 520c80-40 200-40 300 0s220 40 330 0" fill="none" stroke="#5f8fb0" stroke-width="6"/><path d="M560 560c80-40 200-40 300 0s220 40 330 0" fill="none" stroke="#5f8fb0" stroke-width="3" opacity=".6"/>${sprig(700, 520, 1)}${sprig(980, 525, 0.8)}${sprig(1120, 515, 1.1)}</svg>
<div class="nf" data-animate><h2>ข้อมูลกล่อง</h2><div class="row"><span>กล่อง 1 ใบ</span><b>36 กรัม</b></div><div class="row th"><span>ส่วนประกอบตามน้ำหนัก</span><span>%</span></div>
${mats.map(([t, v]) => `<div class="row"><span>${t}</span><b>${v}%</b></div><div class="pbar" style="width:${v}%" aria-hidden="true"></div>`).join("")}
<div class="row th"><span>พลาสติก</span><b>0 กรัม</b></div><p style="font-size:14px;margin-top:6px">ข้อมูลจากการชั่งชุดผลิตเดือนสิงหาคม 2569</p></div>
<div style="left:560px;top:64px;width:600px"><p class="en">Where the fiber comes from</p><h2 data-words>ป้าสำลีกับเพื่อนอีก 14 คน<br>เก็บผักตบจากคลองหน้าหมู่บ้าน</h2><p style="margin-top:16px" data-animate>ทุกเช้าวันอังคาร กลุ่มลงเรือเก็บผักตบที่ขวางทางน้ำ ได้ราว 300 กิโลกรัมต่อครั้ง</p><p style="margin-top:10px" data-animate>ลำต้นกลายเป็นเยื่อกระดาษ ใบที่เหลือนำไปหมักเป็นปุ๋ยให้แปลงผักของกลุ่ม</p></div>`),

    s(4, "วงจรวัสดุ", `
<svg class="d art" viewBox="0 0 1280 668" role="img" aria-label="วงจรวัสดุหกขั้น เก็บผักตบ ตากแดด ต้มเป็นเยื่อ ขึ้นแผ่นพับกล่อง ส่งสินค้า คืนร้านหรือฝังดิน แล้ววนกลับ">
<path d="${loopArc}" fill="none" stroke="${M}" stroke-width="16" stroke-linecap="round"/><path d="${loopArc}" fill="none" stroke="${KL}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>
<path d="M${lp((A0 * Math.PI) / 180)}l-30-6l14 28z" fill="${M}"/>
${st.map((_, i) => { const [x, y] = lp(ang(i)); return `<circle cx="${x}" cy="${y}" r="38" fill="${CR}" stroke="${BR}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${BR}" stroke-width="1.2" stroke-dasharray="5 4"/><text x="${x}" y="${(+y + 11).toFixed(1)}" text-anchor="middle" font-family="Newsreader" font-weight="700" font-size="30" fill="${M}">${i + 1}</text>`; }).join("")}
${sprig(640, 470, 0.8)}</svg>
<h2 style="left:440px;top:22px;width:400px;text-align:center;font-size:34px" data-words>วงที่ไม่ปิดตาย</h2>
<p style="left:520px;top:236px;width:240px;text-align:center" data-animate>ทุกขั้นทำในตำบลเดียว เว้นช่องบนไว้ให้คุณเป็นคนพากลับมา</p>
${st.map((t, i) => { const [x, y] = lp(ang(i), LR + 60).map(Number); const right = x > LX, low = i === 2 || i === 3; const [cx0, cy0] = lp(ang(i)).map(Number); return `<div style="${low ? `left:${cx0 - 130}px;top:${cy0 + 46}px;width:260px;text-align:center` : `left:${right ? x - 10 : x - 250}px;top:${y - 34}px;width:260px;text-align:${right ? "left" : "right"}`}" data-animate><h3>${t}</h3><p>${sub[i]}</p></div>`; }).join("")}`),

    s(5, "เส้นทาง", `
<svg class="d art crop" viewBox="0 0 1280 668" preserveAspectRatio="xMidYMid slice" role="img" aria-label="แผนที่ เส้นด้ายจากบ้านท่าน้ำใสไปโรงพับกล่อง 3 กิโลเมตร แล้วไปร้านในเมือง 46 กิโลเมตร">
<rect x="60" y="80" width="1160" height="560" fill="${KL}" stroke="${BR}" stroke-width="2.2"/>${fold("M640 80v560M60 360h1160")}
<path d="M60 250C260 230 300 420 480 430S760 330 900 380S1120 520 1220 500" fill="none" stroke="#7fa6c4" stroke-width="22"/>
<path d="M60 560L1220 180M300 80L420 640" stroke="#c9a874" stroke-width="7"/>
${Array.from({ length: 9 }, (_, i) => `<rect x="${170 + (i % 3) * 34}" y="${470 + Math.floor(i / 3) * 30}" width="22" height="18" fill="${CR}" stroke="${BR}" stroke-width="1.6"/>`).join("")}
<rect x="560" y="210" width="80" height="54" fill="${CR}" stroke="${BR}" stroke-width="2"/><path d="M552 214l48-30 48 30z" fill="${KD}" stroke="${BR}" stroke-width="2"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="${960 + (i % 4) * 46}" y="${120 + Math.floor(i / 4) * 44}" width="34" height="${30 + (i % 3) * 6}" fill="${CR}" stroke="${BR}" stroke-width="1.6"/>`).join("")}
<path d="M220 500C320 380 480 280 600 240C760 190 880 220 1010 170" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-dasharray="1 0"/>
${[[220, 500], [600, 240], [1010, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#b91c1c" stroke="${I}" stroke-width="2"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fca5a5"/>`).join("")}
<path d="M1150 560l0-60M1150 500l-12 24h24z" stroke="${I}" stroke-width="2.5" fill="${I}"/></svg>
<div style="left:100px;top:110px;width:420px"><h2 data-words>ด้ายแดงเส้นเดียว<br>ยาว 49 กิโลเมตร</h2></div>
<div class="face" style="left:80px;top:560px;width:300px;background:${CR};border:1.6px dashed ${BR};text-align:left" data-animate><h3>บ้านท่าน้ำใส</h3><p>เก็บผักตบ ตาก และสาน</p></div>
<div class="face" style="left:500px;top:290px;width:260px;background:${CR};border:1.6px dashed ${BR};text-align:left" data-animate><h3>โรงพับกล่อง · 3 กม.</h3><p>รถพ่วงข้างขนวันละเที่ยว</p></div>
<div class="face" style="left:930px;top:290px;width:280px;background:${CR};border:1.6px dashed ${BR};text-align:left" data-animate><h3>ร้านในเมือง · 46 กม.</h3><p>ส่งรวมกันทุกวันศุกร์ ลดเที่ยวรถ</p></div>`),

    s(6, "ชั่งพลาสติก", `
<svg class="d art" viewBox="0 0 1280 668" role="img" aria-label="ตาชั่ง ต่อ 100 กล่อง แบบเดิมพลาสติก 4.2 กิโลกรัม แบบใหม่เส้นใย 3.6 กิโลกรัม คานเอียงไปทางแบบเดิม">
<path d="M560 600h160l-50-40h-60z" fill="${KD}" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/><path d="M640 560V${by}" stroke="${I}" stroke-width="10"/>
<path d="M${endL[0].toFixed(0)} ${endL[1].toFixed(0)}L${endR[0].toFixed(0)} ${endR[1].toFixed(0)}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><circle cx="${bx}" cy="${by}" r="14" fill="${TW}" stroke="${I}" stroke-width="2.5"/>
<path d="M${bx} ${by - 20}l-10-26h20z" fill="#b91c1c"/>
${pan(endL, "#c7cfc0")}${pan(endR, CR)}
${[[-60, 0], [-10, -8], [40, 2], [-34, -28], [16, -34]].map(([dx, dy], i) => `<path transform="translate(${(endL[0] + dx).toFixed(0)} ${(endL[1] + 142 + dy).toFixed(0)})" d="M-24 0q-8-30 10-36l6-12 8 12q22 6 12 36z" fill="${["#dbeafe", "#e5e7eb", "#fde2e2", "#e0f2fe", "#f3f4f6"][i]}" stroke="${I}" stroke-width="2"/>`).join("")}
<g transform="translate(${(endR[0] - 50).toFixed(0)} ${(endR[1] + 88).toFixed(0)})"><path d="M0 20l50-20 50 20v40l-50 20-50-20z" fill="${KL}" stroke="${BR}" stroke-width="2.2" stroke-linejoin="round"/><path d="M0 20l50 20 50-20M50 40v40" fill="none" stroke="${BR}" stroke-width="1.6" stroke-dasharray="5 4"/></g></svg>
<div style="left:60px;top:500px;width:300px" data-animate><p class="en">Old pack · per 100</p><h3 style="font-size:30px">พลาสติก 4.2 กก.</h3><p>ถุงกันกระแทก เทป และฟิล์มห่อ</p></div>
<div style="left:930px;top:400px;width:300px" data-animate><p class="en">Fiber pack · per 100</p><h3 style="font-size:30px">เส้นใย 3.6 กก.</h3><p>เบากว่า 0.6 กก. และไม่มีพลาสติกเลย</p></div>
<h2 style="left:260px;top:56px;width:760px;text-align:center" data-words>ร้อยกล่องเบาลง ไม่มีพลาสติกให้ทิ้ง</h2>`),

    s(7, "ป้ายดูแล", `
<svg class="d art" viewBox="0 0 1280 668" aria-hidden="true">${twine("M-10 70C300 100 900 100 1290 64")}
${tags.map(([, , L], i) => { const x = 120 + i * 270 + 110, top = 90 + L; return `<path d="M${x} 88V${top + 22}" stroke="${TW}" stroke-width="2.5"/><path d="M${x - 110} ${top + 30}l30-30h160l30 30v${i % 2 ? 230 : 200}h-220z" fill="${i % 2 ? CR : KL}" stroke="${BR}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="${x}" cy="${top + 22}" r="9" fill="${KR}" stroke="${BR}" stroke-width="2.5"/>`; }).join("")}</svg>
${tags.map(([h, p, L], i) => `<div class="tg" style="left:${120 + i * 270}px;top:${90 + L}px" data-animate><h3>${h}</h3><p>${p}</p></div>`).join("")}
<div style="left:60px;top:540px;width:300px"><h2 style="font-size:30px" data-words>สี่ป้ายติดมากับตะกร้า</h2></div>`),

    s(8, "ส่งคืน", `
<svg class="d art" viewBox="0 0 1280 668" aria-hidden="true">
<path d="M120 250h640v370H120z" fill="${KL}" stroke="${BR}" stroke-width="2.2"/><path d="M140 270h600" stroke="${BR}" stroke-width="1.6" stroke-dasharray="9 6"/>
<path d="M120 250 440 70l320 180" fill="${KD}" stroke="${BR}" stroke-width="2.2" stroke-linejoin="round"/>
<rect x="640" y="280" width="90" height="100" fill="none" stroke="${M}" stroke-width="2" stroke-dasharray="4 4"/>
<path d="M820 80h400v540H820z" fill="${CR}" stroke="${BR}" stroke-width="2.2"/>${sprig(1150, 600, 0.7)}</svg>
<div style="left:180px;top:300px;width:420px" data-animate><p class="en">Return mail · ส่งฟรี</p><h2 data-words>ส่งกล่องกลับบ้าน</h2><p>MOSS &amp; FIBER 88 หมู่ 4 บ้านท่าน้ำใส</p></div>
<p style="left:648px;top:296px;width:76px;font-size:14px;text-align:center" data-animate>ไม่ต้องติดแสตมป์</p>
<div class="box" style="left:860px;top:110px;width:330px" data-animate><h3 style="font-size:24px">ก่อนหย่อนซอง</h3><ul class="chk"><li>พับกล่องให้แบน</li><li>ดึงสติกเกอร์ราคาออก</li><li>ใส่ซองนี้ ปิดฝาด้วยลิ้นพับ</li><li>หย่อนตู้หน้าร้าน หรือฝากไปรษณีย์</li></ul><p style="margin-top:14px">คืนหนึ่งกล่อง ลด 20 บาท ใช้ได้ถึง 31 ธันวาคม 2569</p></div>`),
  ].join("\n"),
};
