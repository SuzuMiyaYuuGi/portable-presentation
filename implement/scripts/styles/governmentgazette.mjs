// Government Gazette: one white official sheet, 860px wide, centred on a tinted desk. The wide side margins carry only
// the volume and section numbers. Inside the sheet: Thai digits, hanging-indent clauses, forms with ruled blanks, a stamp.
import { shellCss, slide } from "./_shell.mjs";
const id = "governmentgazette", S = `[data-style="${id}"]`;
const ID = "CIVIC LEDGER · ตัวอย่าง";
const INK = "#1e293b", NAVY = "#1e3a8a", DESK = "#e2dccb", SHEET = "#fffefa", MUTED = "#4e5b6c", STAMP = "#9f1d2b";
const N = 8;
const th = (v) => String(v).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const s = (n, section, body) => slide({ cls: "gz", brand: ID, section, foot: `หน้า ${th(30 + n)}`, n, total: N }, `
<div class="sheet" aria-hidden="true"></div><p class="mg mg-l" aria-hidden="true"><small>เล่ม</small>${th(14)}</p><p class="mg mg-r" aria-hidden="true"><small>ตอนที่</small>${th(7)} ง<small>หน้า ${th(30 + n)}</small></p>${body}`, n === 1).replace(/(\d\d) \/ (\d\d)<\/span>/, (_, a, b) => `${th(a)} / ${th(b)}</span>`);
const fees = [["แผงค้าอาหารปรุงสำเร็จ ไม่เกิน ๔ ตารางเมตร", 300, "ต่อเดือน"], ["แผงค้าอาหารปรุงสำเร็จ เกิน ๔ ตารางเมตร", 450, "ต่อเดือน"], ["แผงค้าผัก ผลไม้ และของแห้ง", 200, "ต่อเดือน"], ["แผงค้าสินค้าเบ็ดเตล็ด", 250, "ต่อเดือน"], ["รถเข็นหรือแผงเคลื่อนที่", 150, "ต่อเดือน"], ["ตลาดนัดชั่วคราว รายวัน", 20, "ต่อวัน"], ["ค่าออกใบแทนใบอนุญาต", 50, "ต่อครั้ง"]];
// effective-date ladder: one step per date, each step lower and further right
const steps = [["๑๕ ธ.ค. ๒๕๖๙", "ลงนามประกาศ"], ["๑ ม.ค. ๒๕๗๐", "ประกาศมีผลใช้บังคับ"], ["๑ ก.พ. ๒๕๗๐", "เปิดรับคำขออนุญาตรอบแรก"], ["๑ มี.ค. ๒๕๗๐", "เจ้าพนักงานตรวจพื้นที่และติดหมุด"], ["๑ เม.ย. ๒๕๗๐", "เริ่มเก็บค่าธรรมเนียม"], ["๑ ก.ค. ๒๕๗๐", "ใบอนุญาตตามประกาศเดิมสิ้นอายุ"]];

export default {
  id, name: "Government Gazette", category: "government", register: "government", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Arimo:wght@400;600;700&family=Sarabun:wght@400;500;600;700&display=swap",
  icons: [["scales", "regular"]],
  routing: {
    useWhen: "ประกาศ ระเบียบ คำสั่ง แบบฟอร์มราชการ การชี้แจงหลักเกณฑ์ใหม่และวันมีผลบังคับใช้",
    fonts: "Arimo EN · Sarabun TH",
    grammar: "แผ่นประกาศสีขาวกว้าง 860 พิกเซลกลางโต๊ะสีอ่อน ขอบข้างมีแค่เลขเล่มและตอน ข้อความย่อหน้าแขวน ตัวเลขไทย แบบฟอร์มมีเส้นประให้กรอก ตราประทับกลม",
    avoid: "ภาพถ่าย สีสด การ์ด กราฟประกอบมากเกินจำเป็น และตราราชการจริง",
  },
  css: shellCss(id, { a1: NAVY, a2: "#334155", a3: "#b08a35", bg0: DESK, bg1: SHEET, ink: INK, muted: MUTED, line: "rgba(30,41,59,.2)", soft: "#e9e4d6" },
    { display: '"Sarabun","Arimo",sans-serif', stage: 690, sans: '"Sarabun","Arimo",sans-serif' }) + String.raw`
html${S}${S} .header{left:28px;top:30px;width:160px;height:auto;padding:0;display:block}
${S} .header .brand{display:block}
${S} .header .mark{width:28px;height:28px;color:${NAVY};margin-bottom:6px}
${S} .brand-text strong{display:block;font:700 13px/1.4 Arimo,sans-serif;letter-spacing:.08em}
${S} .brand-text span{display:block;font-size:14px;line-height:1.45;margin-top:4px}
html${S}${S} .footer{right:28px;width:160px;justify-content:flex-end}
html${S}${S} .footer span:first-child{display:none}
${S} .sheet{left:210px;top:16px;width:860px;height:674px;background:${SHEET};box-shadow:0 1px 0 rgba(30,41,59,.12),0 8px 24px rgba(30,41,59,.12)}
${S} .mg{top:250px;width:150px;text-align:center;font:600 56px/1.3 "Sarabun",sans-serif;color:${MUTED}}
${S} .mg small{display:block;font-size:16px;font-weight:500}
${S} .mg-l{left:30px}${S} .mg-r{left:1100px}
html${S}${S} .content h1{font-size:36px;font-weight:700;text-align:center;line-height:1.5}
${S} h2{font-size:24px;font-weight:700}
${S} h3{font-size:18px;font-weight:700}
${S} p,${S} li,${S} td,${S} th{font-size:17px;line-height:1.65}
${S} .c{text-align:center}
${S} .rule{height:0;border-top:1.5px solid ${INK}}
${S} .ind{text-indent:3em}
@keyframes gzRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:gzRise}
@keyframes gzStamp{0%{opacity:0;transform:scale(1.4)}70%{opacity:1;transform:scale(.96)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active .stamp-in[data-animate]{animation-name:gzStamp;animation-duration:.6s}

/* 1 · announcement */
${S} .em{left:580px;top:70px;width:120px;height:120px;border-radius:50%;border:2px dashed ${MUTED};display:grid;place-items:center;text-align:center;font-size:14px;line-height:1.4;color:${MUTED};padding:14px}
${S} .vol{left:270px;top:216px;width:740px;font-size:16px;color:${MUTED}}
${S} .an{left:270px;top:250px;width:740px}
${S} .an-r{left:560px;top:442px;width:160px;border-top:2px solid ${INK}}
${S} .an-d{left:270px;top:466px;width:740px}
/* 2 · clauses */
${S} .cl-h{left:270px;top:48px;width:740px}
${S} .pre{left:270px;top:100px;width:740px}
${S} .cls{left:270px;top:232px;width:740px;list-style:none;margin:0;padding:0}
${S} .cls li{display:grid;grid-template-columns:66px 1fr;margin-bottom:22px}
${S} .cls :is(b,span),${S} .pre{font-size:19px}
${S} .cls b{font-weight:700}
/* 3 · definitions */
${S} .df-h{left:270px;top:56px;width:740px}
${S} .df{left:270px;top:140px;width:740px;border-collapse:collapse}
${S} .df th{background:#eef1f5;text-align:left;border:1px solid ${INK};padding:6px 14px}
${S} .df td{border:1px solid ${INK};padding:13px 14px;vertical-align:top}
${S} .df td:first-child{width:190px;font-weight:700;color:${NAVY}}
/* 4 · annex form */
${S} .fm-id{left:890px;top:36px;width:150px;border:1.5px solid ${INK};padding:2px 8px;text-align:center;font-size:15px}
${S} .fm-h{left:270px;top:70px;width:740px}
${S} .fm{left:270px;top:150px;width:740px}
${S} .fm p{display:flex;gap:8px;align-items:baseline;margin-bottom:12px;font-size:17px}
${S} .fm .bl{flex:1;border-bottom:1.5px dotted ${INK};min-width:60px;height:1.2em}
${S} .fm .tk{display:flex;flex-wrap:wrap;gap:6px 26px;margin:4px 0 14px}
${S} .fm .tk span{font-size:16px}
${S} .fm .tk i{display:inline-block;width:16px;height:16px;border:1.5px solid ${INK};margin-right:8px;vertical-align:-2px}
${S} .fm .tk i.on{background:linear-gradient(45deg,transparent 44%,${INK} 44% 56%,transparent 56%),linear-gradient(-45deg,transparent 44%,${INK} 44% 56%,transparent 56%)}
${S} .sg{top:500px;width:330px;text-align:center}
${S} .sg p{font-size:15px;line-height:1.6}
${S} .sg .ln{display:block;border-bottom:1.5px dotted ${INK};height:28px;margin:0 20px 4px}
/* 5 · fees */
${S} .fe-h{left:270px;top:56px;width:740px}
${S} .fe{left:270px;top:150px;width:740px;border-collapse:collapse}
${S} .fe th{border-top:1.5px solid ${INK};border-bottom:1.5px solid ${INK};padding:6px 8px;font-weight:700}
${S} .fe td{padding:7px 8px;border-bottom:1px solid rgba(30,41,59,.18)}
${S} .fe td:nth-child(1){width:60px;text-align:center}
${S} .fe td:nth-child(3){text-align:right;font-weight:700;font-size:20px;width:110px}
${S} .fe td:nth-child(4){width:100px;color:${MUTED}}
${S} .fe-n{left:270px;top:560px;width:740px;font-size:16px}
/* 6 · ladder */
${S} .ld-h{left:270px;top:44px;width:740px}
${S} .ld{left:270px;top:108px;width:740px;height:560px}
${S} .ld svg{position:absolute;inset:0;width:100%;height:100%}
${S} .ld .st{position:absolute;width:330px}
${S} .ld .st b{display:block;font-size:20px;color:${NAVY}}
${S} .ld .st span{font-size:17px}
/* 7 · amendment */
${S} .am-h{left:270px;top:52px;width:740px}
${S} .am{top:150px;width:350px}
${S} .am p{font-size:19px;line-height:1.7}
${S} .am h3{border-bottom:1.5px solid ${INK};padding-bottom:4px;margin-bottom:8px}
${S} del{text-decoration:line-through 2px ${STAMP};color:${MUTED}}
${S} ins{text-decoration:underline 2px ${NAVY};text-underline-offset:4px;color:${INK};font-weight:600}
${S} .am-n{left:270px;top:560px;width:740px;font-size:16px;border-top:1px solid rgba(30,41,59,.3);padding-top:10px}
${S} .am-v{left:629px;top:150px;width:0;height:380px;border-left:1px solid rgba(30,41,59,.35)}
/* 8 · signatures and stamp */
${S} .sig-p{left:270px;top:56px;width:740px}
${S} .sg8{top:330px;width:340px;text-align:center}
${S} .sg8 svg{width:220px;height:70px;display:block;margin:0 auto}
${S} .stmp{left:350px;top:160px;width:190px;height:190px}
${S} .stmp svg{position:absolute;inset:0;width:100%;height:100%}
${S} .stmp p{position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:${STAMP};font:700 20px/1.35 "Sarabun",sans-serif}
${S} .cc{left:690px;top:420px;width:320px}
${S} .cc ol{margin:6px 0 0;padding-left:28px;list-style-type:thai}
${S} .cc li{font-size:16px;line-height:1.6}
${S} .cp{left:270px;top:590px;width:740px;font-size:15px;color:${MUTED};text-align:center}

@media(max-width:720px){
  ${S} .slide{--slide-bg:${SHEET};background:${SHEET}}
  ${S} .sheet,${S} .mg{display:none}
  ${S} .brand-text strong{display:inline}
  ${S} .header .brand{display:flex}
  html${S}${S} .content h1{font-size:26px}
  ${S} .em{width:110px!important;height:110px;margin:0 auto;padding:10px!important}
  ${S} .an-r{width:120px!important;margin:6px auto;padding:0!important}
  ${S} .cls li{grid-template-columns:52px 1fr}
  ${S} .df,${S} .fe{display:block;overflow-x:auto;padding:0 22px!important}
  ${S} .df td:first-child{width:auto}
  ${S} .fm p{flex-wrap:wrap}
  ${S} .fm-id{margin:0 22px;width:auto!important}
  ${S} .ld{height:auto}
  ${S} .ld svg{display:none}
  ${S} .ld .st{position:static;width:auto;border-left:3px solid ${NAVY};padding:6px 0 6px 14px;margin-bottom:10px}
  ${S} .am-v{display:none}
  ${S} .stmp{width:170px!important;height:170px;margin:0 auto;padding:0!important}
}
`,
  slides: [
    s(1, "ประกาศ", `
<div class="em" role="img" aria-label="ที่สำหรับตราหน่วยงาน ให้แทนด้วยตราของหน่วยงานผู้ออกประกาศ" data-animate>ตราหน่วยงาน</div>
<p class="vol c" data-animate>เล่ม ${th(14)} ตอนที่ ${th(7)} ง · ประกาศและงานทั่วไป</p>
<h1 class="an" data-words>ประกาศเทศบาลเมืองตัวอย่าง<br>เรื่อง หลักเกณฑ์การตั้งแผงค้าบนทางเท้า<br>พ.ศ. ${th(2569)}</h1>
<div class="an-r" aria-hidden="true"></div>
<p class="an-d c" data-animate>ประกาศ ณ วันที่ ${th(15)} ธันวาคม พ.ศ. ${th(2569)}</p>`),
    s(2, "ข้อ ๑–๕", `
<h2 class="cl-h c" data-words>ประกาศเทศบาลเมืองตัวอย่าง เรื่อง หลักเกณฑ์การตั้งแผงค้าบนทางเท้า</h2>
<p class="pre ind" data-animate>โดยที่เป็นการสมควรจัดระเบียบการค้าบนทางเท้าให้คนเดินได้สะดวกและปลอดภัย ขณะเดียวกันให้ผู้ค้าเดิมยังประกอบอาชีพได้ เทศบาลเมืองตัวอย่างจึงออกประกาศไว้ ดังต่อไปนี้</p>
<ol class="cls" data-animate>
<li><b>ข้อ ${th(1)}</b><span>ประกาศนี้ให้ใช้บังคับตั้งแต่วันที่ ${th(1)} มกราคม พ.ศ. ${th(2570)} เป็นต้นไป</span></li>
<li><b>ข้อ ${th(2)}</b><span>ให้ยกเลิกประกาศเทศบาลเมืองตัวอย่าง เรื่อง การจำหน่ายสินค้าในที่สาธารณะ พ.ศ. ${th(2561)}</span></li>
<li><b>ข้อ ${th(3)}</b><span>ผู้ใดประสงค์จะตั้งแผงค้าบนทางเท้า ให้ยื่นคำขอตามแบบ ผค. ${th(1)} ท้ายประกาศนี้ ต่อกองสาธารณสุขและสิ่งแวดล้อม</span></li>
<li><b>ข้อ ${th(4)}</b><span>แผงค้าต้องเว้นทางเท้าให้คนเดินกว้างไม่น้อยกว่า ${th(1.5)} เมตร และห้ามตั้งในระยะ ${th(10)} เมตรจากทางม้าลาย</span></li>
<li><b>ข้อ ${th(5)}</b><span>ผู้ได้รับอนุญาตต้องชำระค่าธรรมเนียมตามบัญชีท้ายประกาศนี้ ภายในวันที่ ${th(5)} ของทุกเดือน</span></li></ol>`),
    s(3, "บทนิยาม", `
<h2 class="df-h c" data-words>บทนิยาม</h2>
<p class="df-h c" style="top:98px;font-size:16px;color:${MUTED}" data-animate>ในประกาศนี้</p>
<table class="df" data-animate><thead><tr><th>คำ</th><th>ความหมาย</th></tr></thead><tbody>
<tr><td>"ทางเท้า"</td><td>ส่วนของถนนที่จัดไว้สำหรับคนเดิน รวมถึงไหล่ทางที่ปูวัสดุแข็ง</td></tr>
<tr><td>"แผงค้า"</td><td>โต๊ะ ชั้น ร่ม หรือสิ่งอื่นที่ตั้งไว้เพื่อวางหรือแสดงสินค้า ไม่ว่าจะยึดติดกับพื้นหรือไม่</td></tr>
<tr><td>"แผงเคลื่อนที่"</td><td>รถเข็น รถพ่วง หรือยานพาหนะที่ใช้ขายสินค้าและเคลื่อนย้ายได้ทุกวัน</td></tr>
<tr><td>"จุดผ่อนผัน"</td><td>บริเวณทางเท้าที่เทศบาลกำหนดและติดหมุดให้ตั้งแผงค้าได้</td></tr>
<tr><td>"เจ้าพนักงาน"</td><td>ผู้อำนวยการกองสาธารณสุขและสิ่งแวดล้อม หรือผู้ที่ได้รับมอบหมาย</td></tr></tbody></table>`),
    s(4, "แบบ ผค. ๑", `
<p class="fm-id" data-animate>แบบ ผค. ${th(1)}</p>
<div class="fm-h c"><h2 data-words>คำขออนุญาตตั้งแผงค้าบนทางเท้า</h2><p style="font-size:16px">เขียนที่ <span style="display:inline-block;width:200px;border-bottom:1.5px dotted ${INK}"></span> วันที่ <span style="display:inline-block;width:150px;border-bottom:1.5px dotted ${INK}"></span></p></div>
<div class="fm" data-animate>
<p>ชื่อผู้ยื่นคำขอ<span class="bl"></span>อายุ<span class="bl" style="flex:0 0 60px"></span>ปี</p>
<p>เลขประจำตัวประชาชน<span class="bl"></span>โทรศัพท์<span class="bl"></span></p>
<p>ที่อยู่ปัจจุบัน<span class="bl"></span></p>
<p>มีความประสงค์ขอตั้งแผงค้าประเภท</p>
<div class="tk"><span><i class="on"></i>อาหารปรุงสำเร็จ</span><span><i></i>ผัก ผลไม้ ของแห้ง</span><span><i></i>สินค้าเบ็ดเตล็ด</span><span><i></i>รถเข็นหรือแผงเคลื่อนที่</span></div>
<p>ณ จุดผ่อนผันหมายเลข<span class="bl"></span>ขนาดพื้นที่<span class="bl"></span>ตารางเมตร</p>
<p>เวลาค้าขาย ตั้งแต่<span class="bl"></span>นาฬิกา ถึง<span class="bl"></span>นาฬิกา</p>
<p>พร้อมนี้ได้แนบ <i style="display:inline-block;width:16px;height:16px;border:1.5px solid ${INK}"></i> สำเนาบัตรประชาชน <i style="display:inline-block;width:16px;height:16px;border:1.5px solid ${INK}"></i> รูปถ่ายแผงค้า ${th(1)} รูป</p></div>
<div class="sg" style="left:280px" data-animate><span class="ln"></span><p>(<span style="display:inline-block;width:200px"></span>)<br>ผู้ยื่นคำขอ</p></div>
<div class="sg" style="left:670px" data-animate><span class="ln"></span><p>(<span style="display:inline-block;width:200px"></span>)<br>เจ้าพนักงานผู้รับคำขอ</p></div>`),
    s(5, "บัญชีค่าธรรมเนียม", `
<div class="fe-h c"><h2 data-words>บัญชีอัตราค่าธรรมเนียม</h2><p style="font-size:16px;color:${MUTED}">ท้ายประกาศเทศบาลเมืองตัวอย่าง เรื่อง หลักเกณฑ์การตั้งแผงค้าบนทางเท้า พ.ศ. ${th(2569)}</p></div>
<table class="fe" data-animate><thead><tr><th>ลำดับ</th><th style="text-align:left">รายการ</th><th style="text-align:right">อัตรา (บาท)</th><th></th></tr></thead><tbody>
${fees.map(([l, v, u], i) => `<tr><td>${th(i + 1)}</td><td>${l}</td><td>${th(v)}</td><td>${u}</td></tr>`).join("")}</tbody></table>
<p class="fe-n" data-animate>หมายเหตุ ผู้ค้าที่มีบัตรสวัสดิการแห่งรัฐได้รับยกเว้นค่าธรรมเนียมลำดับ ${th(3)} และ ${th(5)} เป็นเวลา ${th(12)} เดือนแรก</p>`),
    s(6, "วันมีผลบังคับใช้", `
<h2 class="ld-h" data-words>ลำดับวันที่ที่ต้องทราบ</h2>
<div class="ld" role="img" aria-label="ลำดับวันที่ ${steps.map(([d, t]) => `${d} ${t}`).join(" ")}" data-animate>
<svg viewBox="0 0 740 560" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${steps.map((_, i) => `${i * 82 + 64}H${i * 88 + 80}V${(i + 1) * 82 + 64}`).join("H")}H740" fill="none" stroke="${NAVY}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>${steps.map((_, i) => `<path d="M${i * 88 + 80} ${i * 82 + 64}h0" stroke="${i === 1 ? STAMP : NAVY}" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join("")}</svg>
${steps.map(([d, t], i) => `<p class="st" style="left:${(i * 88 + 4) / 7.4}%;top:${(i * 82 + 2) / 5.6}%"><b${i === 1 ? ` style="color:${STAMP}"` : ""}>${d}</b><span>${t}</span></p>`).join("")}</div>`),
    s(7, "แก้ไขเพิ่มเติม", `
<h2 class="am-h c" data-words>ข้อความเดิมและข้อความใหม่ ข้อ ${th(4)}</h2>
<div class="am" style="left:270px" data-animate><h3>ข้อความเดิม (ประกาศ พ.ศ. ${th(2561)})</h3><p>แผงค้าต้องเว้นทางเท้าให้คนเดินกว้างไม่น้อยกว่า <del>${th(1)} เมตร</del> และห้ามตั้ง<del>หน้าป้ายรถประจำทาง</del></p><p style="margin-top:10px">ให้ตั้งแผงได้ระหว่างเวลา <del>${th(5)}.๐๐ ถึง ${th(22)}.๐๐ นาฬิกา</del></p><p style="margin-top:10px">ผู้ค้าต้อง<del>รักษาความสะอาดตามสมควร</del></p></div>
<div class="am-v" aria-hidden="true"></div>
<div class="am" style="left:660px" data-animate><h3>ข้อความใหม่ (ประกาศนี้)</h3><p>แผงค้าต้องเว้นทางเท้าให้คนเดินกว้างไม่น้อยกว่า <ins>${th(1.5)} เมตร</ins> และห้ามตั้ง<ins>ในระยะ ${th(10)} เมตรจากทางม้าลาย</ins></p><p style="margin-top:10px">ให้ตั้งแผงได้ระหว่างเวลา <ins>${th(6)}.๐๐ ถึง ${th(21)}.๐๐ นาฬิกา</ins> เว้นแต่จุดผ่อนผันที่เทศบาลประกาศเป็นอย่างอื่น</p><p style="margin-top:10px">ผู้ค้าต้อง<ins>เก็บแผงและทำความสะอาดพื้นที่</ins>ภายใน ${th(30)} นาทีหลังเลิกค้าขาย</p></div>
<p class="am-n" data-animate>ข้อความที่ขีดฆ่าคือส่วนที่ยกเลิก ข้อความที่ขีดเส้นใต้คือส่วนที่เพิ่มขึ้น</p>`),
    s(8, "ลงนาม", `
<p class="sig-p ind" data-animate>ทั้งนี้ ผู้ที่ได้รับอนุญาตตามประกาศเดิมให้ค้าขายต่อไปได้จนถึงวันที่ ${th(30)} มิถุนายน พ.ศ. ${th(2570)} สอบถามได้ที่ กองสาธารณสุขและสิ่งแวดล้อม โทร ${th("0 5300 1234")}</p>
<div class="stmp stamp-in" data-animate><svg viewBox="0 0 190 190" aria-hidden="true"><circle cx="95" cy="95" r="88" fill="none" stroke="${STAMP}" stroke-width="5"/><circle cx="95" cy="95" r="74" fill="none" stroke="${STAMP}" stroke-width="2"/><path d="${Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18; return `M${(95 + 78 * Math.cos(a)).toFixed(1)} ${(95 + 78 * Math.sin(a)).toFixed(1)}L${(95 + 84 * Math.cos(a)).toFixed(1)} ${(95 + 84 * Math.sin(a)).toFixed(1)}`; }).join("")}" stroke="${STAMP}" stroke-width="2"/></svg><p>สำเนา<br>ถูกต้อง</p></div>
<div class="sg8" style="left:640px;top:160px" data-animate><p>ประกาศ ณ วันที่ ${th(15)} ธันวาคม พ.ศ. ${th(2569)}</p><svg viewBox="0 0 220 70" aria-hidden="true"><path d="M14 50c20-34 30-38 34-24s-6 30 6 18 18-38 28-30-4 30 10 20 24-26 36-20 0 18 14 14 30-16 62-14" fill="none" stroke="${NAVY}" stroke-width="2.5" stroke-linecap="round"/></svg><p>(นายวรเชษฐ์ ทองคำ)<br>นายกเทศมนตรีเมืองตัวอย่าง</p></div>
<div class="sg8" style="left:270px;top:400px" data-animate><svg viewBox="0 0 220 70" aria-hidden="true"><path d="M20 44c14-20 26-22 28-8s14 6 24-10 12 16 26 8 20-18 30-6 26 2 70-6" fill="none" stroke="${NAVY}" stroke-width="2.5" stroke-linecap="round"/></svg><p>(นางสาวปราณี แสงทอง)<br>ปลัดเทศบาล ผู้รับสนองประกาศ</p></div>
<div class="cc" data-animate><h3>สำเนาเรียน</h3><ol><li>ผู้อำนวยการกองสาธารณสุขและสิ่งแวดล้อม</li><li>ผู้อำนวยการกองช่าง</li><li>หัวหน้าฝ่ายเทศกิจ</li><li>ประธานชมรมผู้ค้าทางเท้าเมืองตัวอย่าง</li></ol></div>
<p class="cp" data-animate>เอกสารตัวอย่าง ชื่อบุคคลและหน่วยงานเป็นข้อมูลสมมติ</p>`),
  ].join("\n"),
};
