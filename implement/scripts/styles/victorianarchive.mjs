// Victorian Archive: each slide is a manila archive folder on a green desk. The folder tab sits at a different x on every
// slide like a tab index, and the content lives on overlapping sheets held by brass pins.
import { shellCss, slide } from "./_shell.mjs";
const id = "victorianarchive", S = `[data-style="${id}"]`;
const ID = "NINE OAKS ARCHIVE · ตัวอย่าง";
const INK = "#2f2a24", RED = "#6b1f2a", GREEN = "#2f3b35", MANILA = "#d6bd8a", SHEET = "#f7f0df", SEPIA = "#6a5338", BRASS = "#b08d57";
const N = 8, H = 680;
const TAB = [60, 620, 220, 880, 380, 900, 120, 520];
const s = (n, section, body) => slide({ cls: `va t${n}`, brand: ID, section, foot: "คอลเลกชันเอ็ดมันด์ เฮล 2434–2437 · เปิดให้ชม 7 มีนาคม 2570", n, total: N }, `<div class="fd" aria-hidden="true"></div><div class="tb" style="left:${TAB[n - 1]}px" aria-hidden="true"></div>${body}`, n === 1);
const pin = (x, y) => `<i class="pin" style="left:${x}px;top:${y}px" aria-hidden="true"></i>`;
// fern frond: rachis plus alternating pinnae that shrink toward the tip
const fern = Array.from({ length: 18 }, (_, i) => { const y = 470 - i * 24, L = 120 * (1 - i / 20), sgn = i % 2 ? 1 : -1, x = 200 + Math.sin(i / 5) * 12; return `M${x.toFixed(1)} ${y}q${sgn * L * 0.5} ${-L * 0.35} ${sgn * L} ${-L * 0.18}q${-sgn * L * 0.45} ${L * 0.25} ${-sgn * L} ${L * 0.18}z`; }).join("");
const income = [["2 ม.ค.", "เงินทุนจากสมาคมพฤกษศาสตร์", 1200], ["15 ม.ค.", "ขายภาพวาดกล้วยไม้ 6 ภาพ", 180], ["3 ก.พ.", "เงินฝากจากกงสุล", 400], ["20 ก.พ.", "คืนค่ามัดจำเกวียน", 35]];
const spend = [["4 ม.ค.", "ค่าจ้างลูกหาบ 8 คน 30 วัน", 480], ["6 ม.ค.", "เกวียนและวัว 2 ตัว", 260], ["9 ม.ค.", "กระดาษซับและแผ่นอัด", 74], ["18 ม.ค.", "ข้าวสารและเกลือ", 96], ["2 ก.พ.", "ขวดแอลกอฮอล์ 40 ขวด", 120], ["25 ก.พ.", "ค่าส่งหีบพันธุ์ไม้ทางเรือ", 310]];
const sum = (a) => a.reduce((t, r) => t + r[2], 0), tin = sum(income), tout = sum(spend);
const ledger = (rows, total, label) => `<table class="lg"><thead><tr><th>วันที่</th><th>รายการ</th><th>บาท</th></tr></thead><tbody>${rows.map(([d, t, v]) => `<tr><td>${d}</td><td>${t}</td><td>${v.toLocaleString("en-US")}</td></tr>`).join("")}${Array.from({ length: 7 - rows.length }, () => "<tr><td></td><td></td><td></td></tr>").join("")}<tr class="tot"><td></td><td>${label}</td><td>${total.toLocaleString("en-US")}</td></tr></tbody></table>`;
const mts = Array.from({ length: 9 }, (_, i) => { const x = 360 + (i % 5) * 70 + (i > 4 ? 35 : 0), y = i > 4 ? 150 : 110, h = 40 + ((i * 17) % 30); return `M${x - 32} ${y + 20}L${x} ${y + 20 - h}L${x + 32} ${y + 20}`; }).join("");
const rose = Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 4 === 0 ? 70 : i % 2 ? 30 : 46, w = 0.18; return `M0 0L${(r * Math.cos(a - w) * 0.35).toFixed(1)} ${(r * Math.sin(a - w) * 0.35).toFixed(1)}L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}z`; }).join("");
const seal = Array.from({ length: 40 }, (_, i) => { const a = (i * Math.PI) / 20, r = 140 + 9 * Math.sin(i * 2.3) + 5 * Math.cos(i * 5.1); return `${i ? "L" : "M"}${(160 + r * Math.cos(a)).toFixed(1)} ${(160 + r * Math.sin(a)).toFixed(1)}`; }).join("") + "z";

export default {
  id, name: "Victorian Archive", category: "culture", register: "storytelling", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Pridi:wght@300;400;600;700&display=swap",
  icons: [["archive", "regular"]],
  routing: {
    useWhen: "นิทรรศการประวัติศาสตร์ หอจดหมายเหตุ เล่าที่มาของเอกสาร ของสะสม หรือมรดกของตระกูลและองค์กร",
    fonts: "IM Fell English EN · Pridi TH",
    grammar: "แฟ้มเอกสารสีน้ำตาลบนโต๊ะสีเขียว แถบแฟ้มเลื่อนตำแหน่งทุกหน้า แผ่นงานซ้อนกันติดหมุดทองเหลือง ลายมือ บัญชีเส้นแดง จดหมายและซองตราไปรษณีย์ ตราครั่ง",
    avoid: "สีนีออน เส้นเรียบแบบดิจิทัล ภาพถ่ายสมัยใหม่ และตัวอักษรเอียงเกินสามองศา",
  },
  css: shellCss(id, { a1: RED, a2: GREEN, a3: BRASS, bg0: GREEN, bg1: SHEET, ink: INK, muted: "#5c5347", line: "rgba(47,42,36,.25)", soft: "#dacbb2" },
    { display: '"Pridi","IM Fell English",serif', stage: H, sans: '"Pridi",serif' }) + String.raw`
${S} .slide{--slide-bg:${GREEN};background:${GREEN};color:${INK}}
${S} .fd{left:24px;top:56px;width:1232px;height:${H - 56}px;background:${MANILA};border-radius:4px 4px 0 0;box-shadow:0 -1px 0 #b99f6c inset,0 6px 0 #b39760}
${S} .tb{top:14px;width:340px;height:46px;background:${MANILA};border-radius:12px 12px 0 0}
html${S}${S} .header{top:20px;height:34px;padding:0;width:310px}
@media(min-width:721px){${S} .header{--hdr-ink:${INK};--hdr-muted:#4a4034}}
@media(min-width:721px){${TAB.map((x, i) => `html${S}${S} .t${i + 1} .header{left:${x + 18}px}`).join("")}}
${S} .header .brand{gap:8px}${S} .header .mark{width:24px;height:24px;color:${RED}}
${S} .brand-text strong{font:400 14px/1.2 "IM Fell English","Pridi",serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px;line-height:1.3}
@media(min-width:721px){html${S}${S}${S} .footer span{color:#e8dfc9}}
${S} h1{font-size:46px;font-weight:600}
${S} h2{font-size:34px;font-weight:600}
${S} h3{font-size:19px;font-weight:600}
${S} p,${S} li,${S} td{font-size:17px;line-height:1.6}
${S} .sh{background:${SHEET};box-shadow:2px 3px 0 rgba(47,42,36,.18),0 8px 18px rgba(47,42,36,.18)}
${S} .pin{position:absolute;width:16px;height:16px;border-radius:50%;background:${BRASS};border:3px solid #7a5f34;box-shadow:1px 2px 2px rgba(0,0,0,.35);z-index:3}
${S} .hand{font-family:"Pridi",serif;font-weight:300;font-style:italic;color:${SEPIA}}
${S} .no{font:italic 16px/1.4 "IM Fell English","Pridi",serif;color:${RED}}
@keyframes vaPin{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:vaPin}

/* 1 · cartouche */
${S} .car{left:240px;top:86px;width:800px;height:560px}
${S} .car-t{left:350px;top:236px;width:580px;text-align:center}
html${S}${S} .car-t h1{font-size:44px;line-height:1.4}
${S} .car-t .en{font:italic 22px/1.4 "IM Fell English","Pridi",serif;color:${RED};margin-bottom:10px}
/* 2 · specimen sheet */
${S} .sp{left:80px;top:84px;width:640px;height:570px;padding:0}
${S} .sp svg{position:absolute;inset:0;width:100%;height:100%}
${S} .sp .lb{position:absolute;font-size:17px;line-height:1.45}
${S} .acc{left:760px;top:130px;width:420px;padding:26px 28px}
${S} .acc dl{display:grid;grid-template-columns:120px 1fr;gap:6px 12px;margin:12px 0 0}
${S} .acc dt{font-size:15px;color:#5c5347}${S} .acc dd{margin:0;font-size:17px}
/* 3 · ledger */
${S} .ld{left:70px;top:86px;width:1140px;height:566px;padding:28px 36px;background:repeating-linear-gradient(${SHEET} 0 37px,#c9d3dd 37px 38px)}
${S} .ld-h{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid ${RED};padding-bottom:4px;margin-bottom:6px}
${S} .ld-c{display:grid;grid-template-columns:1fr 1fr;gap:34px}
${S} .lg{width:100%;border-collapse:collapse}
${S} .lg th{font:italic 15px/1.4 "IM Fell English","Pridi",serif;text-align:left;border-bottom:1px solid ${RED};padding:4px 6px}
${S} .lg td{height:38px;padding:0 6px;font-family:"Pridi",serif;font-weight:300;font-style:italic;color:#3c3226;font-size:16px}
${S} .lg :is(th,td):last-child{text-align:right;border-left:1px solid ${RED};width:76px}
${S} .lg :is(th,td):first-child{width:66px;border-right:1px solid ${RED}}
${S} .lg .tot td{font-style:normal;font-weight:600;color:${INK};border-top:2px solid ${RED};border-bottom:5px double ${RED}}
${S} .bal{left:850px;top:44px;width:300px;padding:10px 16px;transform:none}
/* 4 · letter and envelope */
${S} .let{left:70px;top:80px;width:600px;height:580px;padding:34px 40px;background:repeating-linear-gradient(${SHEET} 0 33px,#e3d7bf 33px 34px)}
${S} .let p{font-size:19px;line-height:34px;font-weight:300;font-style:italic;color:#3a2f22}
${S} .env{left:710px;top:110px;width:500px;height:310px}
${S} .env svg{position:absolute;inset:0;width:100%;height:100%}
${S} .env-a{left:850px;top:270px;width:330px}
${S} .env-a p{font-size:18px;line-height:1.6}
${S} .slip{left:740px;top:466px;width:440px;padding:16px 20px;background:#efe6cf}
/* 5 · provenance */
${S} .pv-h{left:70px;top:84px;width:520px}
${S} .pv{left:60px;top:150px;width:1160px;height:500px}
${S} .pv svg{position:absolute;inset:0;width:100%;height:100%}
${S} .pvt{position:absolute;width:250px;padding:10px 14px;background:${SHEET};border:1px solid #a58c62}
${S} .pvt b{font:italic 18px/1.3 "IM Fell English","Pridi",serif;color:${RED};display:block}
${S} .pvt p{font-size:16px;line-height:1.5}
/* 6 · field map */
${S} .mp{left:60px;top:80px;width:820px;height:580px;padding:0}
${S} .mp svg{position:absolute;inset:0;width:100%;height:100%}
${S} .mp .pl{position:absolute;font-size:15px;line-height:1.4;background:${SHEET};padding:0 4px}
${S} .leg{left:900px;top:110px;width:320px;padding:20px 22px}
${S} .leg ol{margin:10px 0 0;padding-left:22px}
${S} .leg li{font-size:16px;margin-bottom:6px}
/* 7 · catalogue drawer */
${S} .dr{left:70px;top:80px;width:1140px;height:590px}
${S} .dr svg{position:absolute;inset:0;width:100%;height:100%}
${S} .card{left:250px;top:150px;width:640px;padding:22px 30px;background:#fbf7ea;border-top:3px solid ${RED};box-shadow:0 6px 14px rgba(47,42,36,.25)}
${S} .card dl{display:grid;grid-template-columns:140px 1fr;gap:6px 14px;margin:10px 0 0}
${S} .card dt{font:italic 15px/1.6 "IM Fell English","Pridi",serif;color:#5c5347}${S} .card dd{margin:0;font-size:17px;border-bottom:1px dotted #a58c62}
${S} .dr-h{left:930px;top:110px;width:270px}
/* 8 · wax seal */
${S} .seal{left:150px;top:150px;width:380px;height:380px}
${S} .seal svg{position:absolute;inset:0;width:100%;height:100%}
${S} .seal p{position:absolute;inset:0;display:grid;place-items:center;font:400 120px/1 "IM Fell English","Pridi",serif;color:#f3e3c8}
${S} .note{left:620px;top:120px;width:520px;padding:30px 34px}
${S} .note h2{margin-bottom:10px}
${S} .note .no{margin-bottom:10px}

@media(max-width:720px){
  ${S} .slide{--slide-bg:${MANILA};background:${MANILA}}
  ${S} .fd,${S} .tb,${S} .pin{display:none}
  html${S}${S} .content h1{font-size:30px}
  ${S} .car,${S} .dr svg{display:none}
  ${S} .sp,${S} .mp,${S} .env{height:340px;margin:0 22px}
  ${S} .sp .lb,${S} .mp .pl{display:none}
  ${S} .acc dl,${S} .card dl{grid-template-columns:1fr}
  ${S} .ld{height:auto;margin:0 12px;padding:18px 14px!important}
  ${S} .ld-c{grid-template-columns:1fr;gap:16px}
  ${S} .let{height:auto;margin:0 12px;padding:24px 20px!important}
  ${S} .env-a{order:2}
  ${S} .pv{height:auto}${S} .pv svg{display:none}
  ${S} .pvt{position:static;width:auto;margin:0 0 10px}
  ${S} .dr{height:auto;padding:0!important}
  ${S} .seal{width:240px!important;height:240px;margin:0 auto;padding:0!important}
  ${S} .seal p{font-size:80px}
  ${S} :is(.acc,.slip,.leg,.card,.note,.bal){margin:0 12px}
}
`,
  slides: [
    s(1, "แฟ้ม ๑ · ปก", `
<svg class="d car" viewBox="0 0 800 560" aria-hidden="true" data-animate><rect x="6" y="6" width="788" height="548" fill="${SHEET}" stroke="${SEPIA}" stroke-width="3"/><rect x="22" y="22" width="756" height="516" fill="none" stroke="${SEPIA}" stroke-width="1.5"/><rect x="40" y="40" width="720" height="480" rx="40" fill="none" stroke="${RED}" stroke-width="2.5"/><rect x="52" y="52" width="696" height="456" rx="32" fill="none" stroke="${RED}" stroke-width="1"/>${[[22, 22, 1, 1], [778, 22, -1, 1], [22, 538, 1, -1], [778, 538, -1, -1]].map(([x, y, a, b]) => `<path d="M${x} ${y + b * 70}c${a * 30} ${-b * 10} ${a * 40} ${-b * 40} ${a * 70} ${-b * 70}M${x + a * 18} ${y + b * 58}c${a * 4} ${-b * 18} ${a * 24} ${-b * 36} ${a * 40} ${-b * 40}" fill="none" stroke="${SEPIA}" stroke-width="2"/><circle cx="${x + a * 36}" cy="${y + b * 36}" r="7" fill="${RED}"/>`).join("")}<path d="M330 84h140M300 476h200" stroke="${SEPIA}" stroke-width="1.5"/><path d="M400 64l10 20-10 20-10-20zM400 456l10 20-10 20-10-20z" fill="${RED}"/></svg>
<div class="car-t"><p class="en" data-animate>The Hale Papers · 1891–1894</p><h1 data-words>สมุดพรรณไม้<br>ของเอ็ดมันด์ เฮล</h1><p style="margin-top:14px" data-animate>จดหมาย บัญชี และตัวอย่างพืชอัด 1,284 ชิ้น<br>ทำทะเบียนใหม่ทั้งหมดในปี 2569</p></div>`),
    s(2, "แฟ้ม ๒ · ตัวอย่างพืช", `
<div class="sp sh" data-animate><svg viewBox="0 0 640 570" role="img" aria-label="แผ่นตัวอย่างเฟินอัดแห้งและกล้วยไม้หนึ่งดอก ป้ายลายมือ ปลายใบอ่อนม้วนเป็นขด ใบย่อย 34 คู่ กลีบปากสีแดงเลือดนก หมายเลข 1891/047"><g fill="#7d6a43" stroke="${SEPIA}" stroke-width="1.2"><path d="${fern}" opacity=".85"/></g><path d="M200 500C206 380 186 220 214 40" fill="none" stroke="${SEPIA}" stroke-width="3"/><g transform="translate(470 200)" stroke="${SEPIA}" stroke-width="1.5" fill="#b89366">${Array.from({ length: 5 }, (_, i) => `<path transform="rotate(${i * 72})" d="M0 0c18-20 22-54 0-78-22 24-18 58 0 78z"/>`).join("")}<path d="M0 0c22 10 34 40 14 56-14-8-22-30-14-56z" fill="${RED}"/><circle r="9" fill="#e9d6a7"/></g><path d="M470 260c-6 80 10 160-4 260" fill="none" stroke="${SEPIA}" stroke-width="2.5"/><path d="M466 420c-40-10-70 10-90 30M468 380c40-16 70-6 86 14" fill="none" stroke="${SEPIA}" stroke-width="2"/><path d="M196 118 74 86M232 300h120M478 150l70-70M462 470l-80 50" stroke="${INK}" stroke-width="1" stroke-dasharray="3 4"/><rect x="380" y="500" width="230" height="52" fill="#efe6cf" stroke="#a58c62"/></svg>
<p aria-hidden="true" class="lb hand" style="left:20px;top:52px">ปลายใบอ่อน ม้วนเป็นขด</p><p aria-hidden="true" class="lb hand" style="left:290px;top:270px">ใบย่อย 34 คู่</p><p aria-hidden="true" class="lb hand" style="left:490px;top:38px">กลีบปากสีแดงเลือดนก</p><p aria-hidden="true" class="lb no" style="left:392px;top:506px">No. 1891/047 · Doi Suthep</p></div>
${pin(394, 92)}${pin(962, 138)}
<div class="acc sh" data-animate><h2>บัตรทะเบียน</h2><dl><dt>เลขทะเบียน</dt><dd>NOA-H-0047</dd><dt>ชื่อที่เขียนไว้</dt><dd>เฟินดอย และกล้วยไม้ปากแดง</dd><dt>วันที่เก็บ</dt><dd>14 กุมภาพันธ์ 1891</dd><dt>สถานที่</dt><dd>ไหล่เขาด้านตะวันตก สูงราว 1,200 เมตร</dd><dt>สภาพ</dt><dd>ดี กระดาษซับเหลืองเล็กน้อย</dd><dt>ทำทะเบียน</dt><dd>อรุณี ปิ่นทอง · 9 ก.ย. 2569</dd></dl></div>`),
    s(3, "แฟ้ม ๓ · บัญชี", `
<div class="ld sh" data-animate><div class="ld-h"><h2>บัญชีคณะสำรวจ ม.ค.–ก.พ. 1891</h2><p class="no">Ledger B · folio 12</p></div>
<div class="ld-c"><div>${ledger(income, tin, "รวมรายรับ")}</div><div>${ledger(spend, tout, "รวมรายจ่าย")}</div></div></div>
${pin(640, 78)}
<div class="bal sh" data-animate><p class="hand" style="font-size:17px">คงเหลือยกไปเดือนมีนาคม <b style="font-style:normal;color:${RED}">${(tin - tout).toLocaleString("en-US")} บาท</b></p></div>`),
    s(4, "แฟ้ม ๔ · จดหมาย", `
<div class="let sh" data-animate><p class="no" style="font-style:italic">Chiengmai, 12th March 1891 · คำถอดความ</p><p>ถึงมาร์กาเร็ตลูกรัก</p><p>พ่อส่งหีบพันธุ์ไม้หีบที่สามลงเรือเมื่อเช้านี้ ในนั้นมีกล้วยไม้ปากแดงที่พ่อตามหามาสองฤดู ขอให้ลูกรดน้ำวันเว้นวัน และอย่าวางใกล้หน้าต่างด้านทิศใต้</p><p>ลูกหาบทั้งแปดคนยังแข็งแรงดี เราจะขึ้นดอยอีกครั้งปลายเดือนนี้ พ่อคิดถึงเสียงนาฬิกาในห้องโถงของบ้านเก้าต้นโอ๊กทุกคืน</p><p style="text-align:right">พ่อ<br>เอ็ดมันด์</p></div>
${pin(360, 72)}
<div class="env sh" data-animate><svg viewBox="0 0 500 310" aria-hidden="true"><path d="M0 0h500v310H0z" fill="#ecdfc2"/><path d="M0 0l250 170L500 0" fill="none" stroke="#bfa778" stroke-width="2"/><rect x="392" y="22" width="78" height="92" fill="${RED}" stroke="#f3e3c8" stroke-width="4" stroke-dasharray="6 4"/><circle cx="431" cy="64" r="22" fill="none" stroke="#f3e3c8" stroke-width="2"/><circle cx="352" cy="96" r="44" fill="none" stroke="#3a3a3a" stroke-width="2.5" opacity=".8"/><circle cx="352" cy="96" r="30" fill="none" stroke="#3a3a3a" stroke-width="1.5" opacity=".8"/><path d="M250 60q20-10 40 0t40 0 40 0M250 80q20-10 40 0t40 0 40 0M250 100q20-10 40 0t40 0" fill="none" stroke="#3a3a3a" stroke-width="2" opacity=".7"/></svg></div>
<div class="env-a" data-animate><p class="hand" style="font-size:19px">Miss Margaret Hale<br>Nine Oaks House<br>Hertfordshire, England</p></div>
<div class="slip sh" data-animate><h3>หมายเหตุผู้จัดเก็บ</h3><p style="margin-top:6px">ตราประทับไปรษณีย์ลงวันที่ 14 มีนาคม 1891 ซองถึงอังกฤษหลังจากนั้น 47 วัน ตามบันทึกของผู้รับที่หลังซอง</p></div>`),
    s(5, "แฟ้ม ๕ · ที่มาของเอกสาร", `
<div class="pv-h"><h2 data-words>เอกสารเดินทางสองสาย<br>แล้วกลับมาพบกัน</h2></div>
<div class="pv" data-animate><svg viewBox="0 0 1160 500" aria-hidden="true"><path d="M149 112V80H789V112M469 80V112M400 200V270H160V332M520 200V320H789V200M590 320V397M728 440H882" fill="none" stroke="${SEPIA}" stroke-width="2.5"/><circle cx="590" cy="320" r="6" fill="${RED}"/><circle cx="874" cy="440" r="6" fill="${RED}"/></svg>
<div class="pvt" style="left:24px;top:110px"><b>1891 · Edmund Hale</b><p>เก็บพืชและเขียนจดหมายถึงบ้าน</p></div>
<div class="pvt" style="left:344px;top:110px"><b>1902 · Margaret Hale</b><p>ได้รับสมุดพรรณไม้ เก็บไว้ในห้องสมุดบ้าน</p></div>
<div class="pvt" style="left:664px;top:110px"><b>1902 · Thomas Hale</b><p>ได้รับจดหมาย 212 ฉบับ ใส่หีบไว้ใต้หลังคา</p></div>
<div class="pvt" style="left:24px;top:330px;width:270px"><b>1958 · บริจาคบางส่วน</b><p>ตัวอย่างพืช 300 ชิ้นไปอยู่สมาคมพฤกษศาสตร์</p></div>
<div class="pvt" style="left:450px;top:395px;width:280px"><b>2568 · กลับมารวมกัน</b><p>ทายาทรุ่นที่ห้ามอบทั้งสองส่วนให้หอจดหมายเหตุ</p></div>
<div class="pvt" style="left:880px;top:395px;width:270px"><b>2569 · ทำทะเบียนใหม่</b><p>สแกนครบ 1,284 ชิ้นในเดือนกันยายน</p></div></div>`),
    s(6, "แฟ้ม ๖ · แผนที่", `
<div class="mp sh" data-animate><svg viewBox="0 0 820 580" role="img" aria-label="แผนที่เส้นทางสำรวจจากเมืองไปดอย 5 จุดพัก พร้อมลูกศรทิศ"><path d="M40 540C150 470 120 360 230 330S300 170 420 140 560 80 700 40" fill="none" stroke="#7d93a3" stroke-width="10" opacity=".55"/><path d="M40 540C150 470 120 360 230 330S300 170 420 140 560 80 700 40" fill="none" stroke="#4c6474" stroke-width="2"/><path d="${mts}" fill="none" stroke="${SEPIA}" stroke-width="2"/><g transform="translate(0 260)"><path d="${mts}" fill="none" stroke="${SEPIA}" stroke-width="2" opacity=".6"/></g><path d="M120 500 210 420 330 380 430 300 540 230 610 150" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="10 7"/>${[[120, 500], [210, 420], [330, 380], [430, 300], [540, 230], [610, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i ? 12 : 9}" fill="${i ? SHEET : RED}" stroke="${RED}" stroke-width="2.5"/>${i ? `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${RED}" aria-hidden="true">${i}</text>` : ""}`).join("")}<g transform="translate(700 470)"><circle r="76" fill="none" stroke="${SEPIA}" stroke-width="1.5"/><circle r="62" fill="none" stroke="${SEPIA}" stroke-width="1"/><path d="${rose}" fill="${SEPIA}" stroke="${SEPIA}" stroke-width=".8"/><path d="M0-70V-90" stroke="${RED}" stroke-width="3"/></g></svg>
<span class="pl" aria-hidden="true" style="left:70px;top:520px">เมือง</span><span class="pl" aria-hidden="true" style="left:640px;top:130px">ดอยหลวง</span><span class="pl" aria-hidden="true" style="left:692px;top:348px">N</span><span class="pl hand" aria-hidden="true" style="left:250px;top:250px">แม่น้ำ</span></div>
${pin(460, 74)}
<div class="leg sh" data-animate><h3>จุดพักคณะสำรวจ 1891</h3><ol><li>ท่าน้ำหมู่บ้านล่าง · 6 ม.ค.</li><li>ทุ่งหญ้าคา · 11 ม.ค.</li><li>ห้วยหิน พบเฟินดอย · 19 ม.ค.</li><li>ป่าสนเขา · 2 ก.พ.</li><li>ไหล่เขาตะวันตก พบกล้วยไม้ · 14 ก.พ.</li></ol><p class="no" style="margin-top:8px">ระยะทางรวมราว 86 กิโลเมตร</p></div>`),
    s(7, "แฟ้ม ๗ · ตู้บัตรรายการ", `
<div class="dr" aria-hidden="true"><svg viewBox="0 0 1140 590"><path d="M120 120h680v360H120z" fill="#8a6a42"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${140 + i * 4} ${100 - i * 4 + 60}h640v320h-640z" fill="${["#efe6cf", "#f4ecd8", "#e9dfc5", "#f1e8d2", "#ece2ca", "#f6efdc"][i]}" stroke="#a58c62"/><path d="M${170 + i * 96} ${100 - i * 4 + 60}v-26h110v26" fill="${["#efe6cf", "#f4ecd8", "#e9dfc5", "#f1e8d2", "#ece2ca", "#f6efdc"][i]}" stroke="#a58c62"/>`).join("")}<path d="M60 440h800v140H60z" fill="#6e4e2c"/><path d="M60 440h800" stroke="#4a331c" stroke-width="4"/><rect x="390" y="480" width="140" height="56" rx="4" fill="${BRASS}" stroke="#6e5530" stroke-width="3"/><rect x="408" y="492" width="104" height="32" fill="${SHEET}"/><circle cx="460" cy="560" r="10" fill="${BRASS}"/></svg></div>
<div class="card" data-animate><p class="no">NOA-H-0212</p><h2 style="font-size:28px">จดหมายฉบับที่ 212 ฉบับสุดท้าย</h2><dl><dt>ผู้เขียน</dt><dd>เอ็ดมันด์ เฮล</dd><dt>ถึง</dt><dd>โทมัส เฮล บุตรชาย</dd><dt>ลงวันที่</dt><dd>2 ธันวาคม 1894</dd><dt>เนื้อหา</dt><dd>แจ้งว่าจะเดินทางกลับบ้านทางเรือเดือนมกราคม</dd><dt>ตำแหน่ง</dt><dd>ลิ้นชัก C-4 · กล่อง 17</dd></dl></div>
<div class="dr-h"><h2 data-words>ลิ้นชัก C-4</h2><p style="margin-top:8px" data-animate>บัตรรายการ 1,284 ใบ เรียงตามปีและเลขทะเบียน ใบหน้าสุดคือเอกสารที่ผู้ชมถามถึงมากที่สุด</p></div>`),
    s(8, "แฟ้ม ๘ · ปิดแฟ้ม", `
<div class="seal" data-animate><svg viewBox="0 0 320 320" aria-hidden="true"><path d="${seal}" fill="${RED}"/><circle cx="160" cy="160" r="104" fill="none" stroke="#4d1520" stroke-width="5"/><circle cx="160" cy="160" r="92" fill="none" stroke="#8c3443" stroke-width="2"/></svg><p aria-hidden="true">N</p></div>
${pin(870, 110)}
<div class="note sh" data-animate><p class="no">Nine Oaks Archive · Reading Room</p><h2>เปิดแฟ้มให้ชม<br>7 มีนาคม 2570</h2><p>ห้องอ่านเปิดวันอังคารถึงเสาร์ 10:00–16:00 น. นัดล่วงหน้าเพื่อขอดูเอกสารต้นฉบับได้ครั้งละ 5 รายการ</p><p class="hand" style="margin-top:14px;font-size:18px">reading@example.org · โทร 02 000 7788</p></div>`),
  ].join("\n").replace(/="[^"]*"/g, (a) => a.replace(/\d+\.\d{2,}/g, (m) => String(+(+m).toFixed(1)))),
};
