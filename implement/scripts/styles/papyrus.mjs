// Papyrus Scroll: one long papyrus between rollers, lotus borders and registers like a teaching wall.
// Original invented signs encode a fictional number system; the roller reveals six columns one by one.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "papyrus", S = `[data-style="${id}"]`;
const G = "#e8d3a2", TAN = "#d3b377", INK = "#2b2118", TEAL = "#1f6f78", RED = "#b5452c", GOLD = "#c9962b";
const N = 8;
const stage = (n, extra = "") => `<div class="py-stage"><canvas class="py-scene" data-scene="${n}" aria-hidden="true"></canvas>${extra}</div>`;
const s = (n, section, body, extra = "") => slide({
  cls: `py py${n}`, brand: "พิพิธภัณฑ์แม่น้ำยาว", section, foot: "สัญลักษณ์ประดิษฐ์ · แบบฝึกหัดจำลอง",
  n, total: N, back: stage(n, extra),
}, body, n === 1);

const roller = `<div class="py-track" id="pyTrack"><div class="py-roller" id="pyRoller" aria-label="เลื่อนม้วนปาปิรัสเพื่อเปิดคอลัมน์"><i></i></div></div>`;
const placeData = [["ทะเลสาบวิกตอเรีย", 212, 538], ["คาร์ทูม", 493, 252], ["อัสวาน", 684, 438], ["ไคโร", 900, 176], ["ปากแม่น้ำไนล์", 1094, 302]];
const placesHtml = `<div class="py-places">${placeData.map(([name, x, y], i) => `<span class="py-place" style="left:${x}px;top:${y}px"><b>0${i + 1}</b>${name}</span>`).join("")}</div>`;
const stepData = [["01", "ตัดกกเป็นเส้น", "ลอกแกนในและตัดเป็นเส้นแบน"], ["02", "เรียงเส้นไขว้", "วางสองชั้นสลับทิศให้แน่น"], ["03", "อัดและขัดผิว", "รีดน้ำออกแล้วขัดจนเรียบ"]];
const stepsHtml = `<div class="py-steps">${stepData.map(([n, t, d], i) => `<div class="py-step" style="top:${346 + i * 86}px"><b>${n} · ${t}</b><span>${d}</span></div>`).join("")}</div>`;
const shares = [["วางแผน", 40, 4, GOLD], ["จัดหา", 30, 3, TEAL], ["ตรวจงาน", 20, 2, RED], ["เปิดให้ชม", 10, 1, "#6d4b2d"]];
const legendHtml = `<div class="py-legend-list">${shares.map(([name, pct, blocks, col]) => `<div class="py-legend-row"><i style="background:${col}"></i><span>${name}</span><b>${pct}%</b><em>${blocks} ก้อน</em></div>`).join("")}</div>`;

const thin = (x) => x.replace(/^\s*\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s+/gm, "").replace(/\n{2,}/g, "\n").trim();
const scopeCss = (x) => {
  let y = x.replaceAll("html" + S + S, "§HTML§").replaceAll(S + " .slide", "§SLIDE§ .slide");
  for (let n = 1; n <= 8; n++) y = y.replaceAll(S + " .py" + n, ".py" + n + ".py" + n);
  return y.replaceAll(S + " ", ".py.py ").replaceAll("§HTML§", "html" + S + S).replaceAll("§SLIDE§", S);
};
const minCss = (x) => x.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":").replace(/;}/g, "}").replace(/}\s+/g, "}").replace(/#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3\b/gi, "#$1$2$3").replace(/\b0\.(\d+)/g, ".$1").replace(/\b0px\b/g, "0").trim();

export default {
  id, name: "Papyrus Scroll", category: "education", register: "education", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Caesar+Dressing&family=KoHo:wght@400;500;600;700&display=swap",
  icons: [["circle", "fill"]],
  routing: {
    useWhen: "บทเรียนประวัติศาสตร์ ภูมิศาสตร์ คณิตศาสตร์เชิงภาพ และนิทรรศการที่ต้องอ่านเป็นคอลัมน์กับทะเบียน",
    fonts: "Caesar Dressing EN · KoHo TH",
    grammar: "ม้วนปาปิรัสยาวระหว่างสองลูกกลิ้ง ขอบดอกบัวล้อมคอลัมน์และทะเบียน ตัวอักษรเป็นสัญลักษณ์ประดิษฐ์ ภาพคนและเครื่องชั่งเล่าเรื่องแบบภาพนูน",
    avoid: "การ์ดแอปสมัยใหม่ ตารางหนา และการอ้างอิงสัญลักษณ์อียิปต์ของจริง",
  },
  css: minCss(scopeCss(shellCss(id, { a1: TEAL, a2: RED, a3: GOLD, bg0: G, bg1: TAN, ink: INK, muted: "#5b452f", line: "rgba(43,33,24,.28)", soft: "#dcc38c" },
    { display: '"Caesar Dressing","KoHo",sans-serif', stage: 660, sans: '"KoHo","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${INK};color:${INK};overflow:hidden}
${S} .py-stage{position:absolute;left:0;top:0;width:1280px;height:720px;z-index:0;overflow:hidden;background:${INK}}
${S} .py-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} .content{color:${INK};pointer-events:none}
${S} button,${S} .py-track{pointer-events:auto}
html${S}${S} h1,html${S}${S} h2{font-family:"KoHo","Leelawadee UI",sans-serif;font-weight:700;color:${INK};letter-spacing:-.015em}
html${S}${S} h1{font-size:92px!important;line-height:1.34!important}
html${S}${S} h2{font-size:48px!important;line-height:1.34!important}
${S} .content p{font:600 19px/1.58 "KoHo","Leelawadee UI",sans-serif;color:${INK}}
${S} .py-en{display:block;margin-bottom:8px;font:400 18px/1.35 "Caesar Dressing",serif;letter-spacing:.08em;color:#6e2418}
${S} .py-copy{pointer-events:none}
${S} .py-side{pointer-events:none}
${S} .py-big{display:block;font:400 88px/1.22 "Caesar Dressing","KoHo",serif;color:#164f56;white-space:nowrap}
${S} .py-label{display:block;margin-top:6px;font:600 17px/1.45 "KoHo",sans-serif;color:${INK}}
${S} .py-note{display:block;margin-top:8px;font:600 18px/1.5 "KoHo",sans-serif;color:${INK}}
html${S}${S} .header{left:56px;top:10px;padding:5px 14px 5px 8px;background:${INK};border:1px solid rgba(201,150,43,.55);border-radius:5px;box-shadow:0 5px 14px rgba(0,0,0,.24);z-index:4}
${S} .header .brand{gap:11px;align-items:center}
${S} .header .mark{width:32px;height:32px;color:${GOLD}}
html${S}${S} .brand-text strong{font:700 16px/1.35 "KoHo",sans-serif;color:#f4e6c1!important;letter-spacing:.01em}
html${S}${S} .brand-text span{font:600 15px/1.35 "KoHo",sans-serif;color:#e1cc9f!important}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:58px;padding:0 36px;justify-content:space-between;background:${INK};border-top:1px solid rgba(201,150,43,.5);color:${G};pointer-events:none}
html${S}${S} .footer span{font:600 15px/1.35 "KoHo",sans-serif;color:#ead6aa!important}
@keyframes pyTermsIn{from{opacity:0;transform:translateY(18px) scale(.985);filter:none}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:pyTermsIn;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.78,.2,1);animation-fill-mode:both}
/* 1 · half-open scroll */
${S} .py1 .py-copy{left:420px;top:148px;width:442px;text-align:center}
${S} .py1 .py-copy p{width:390px;margin:14px auto 0}
/* 2 · three registers */
${S} .py2 .py-copy{left:106px;top:86px;width:372px}
${S} .py2 .py-copy p{width:350px}
${S} .py-steps{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .py-step{position:absolute;left:106px;width:360px;padding-left:14px;border-left:3px solid ${RED}}
${S} .py-step b{display:block;font:700 20px/1.4 "KoHo",sans-serif;color:${INK}}
${S} .py-step span{display:block;margin-top:3px;font:600 17px/1.45 "KoHo",sans-serif;color:${INK}}
/* 3 · unroll */
${S} .py3 .py-copy{left:106px;top:88px;width:600px}
${S} .py3 .py-copy p{width:430px;font-size:18px}
${S} .py-counter{position:absolute;left:108px;top:346px;width:158px;padding-top:9px;border-top:2px solid rgba(43,33,24,.46);text-align:center}
${S} .py-year{display:block;font:700 58px/1.18 "KoHo",sans-serif;color:#164f56;white-space:nowrap}
${S} .py-pct{display:block;margin-top:4px;font:700 17px/1.4 "KoHo",sans-serif;color:#6b281d;white-space:nowrap}
${S} .py-count{display:block;margin-top:3px;font:700 17px/1.45 "KoHo",sans-serif;color:${INK};white-space:nowrap}
${S} .py-track{position:absolute;left:22.03125%;top:40.55556%;width:75%;height:36.94444%;touch-action:pan-y}
${S} .py-roller{position:absolute;left:var(--p,66.6667%);top:0;bottom:0;width:46px;transform:translateX(-50%);border-radius:16px;background:linear-gradient(90deg,#7d5a31,#d2ad6f 28%,#fdf0cc 50%,#c79652 72%,#684824);border:2px solid ${INK};box-shadow:0 12px 24px rgba(20,14,8,.38),inset 0 0 0 5px rgba(255,246,218,.35);cursor:grab;touch-action:none}
${S} .py-roller::before,${S} .py-roller::after{content:"";position:absolute;left:-10px;right:-10px;height:18px;border-radius:50%;background:linear-gradient(#e1bd7c,#876030);border:2px solid ${INK};box-shadow:0 4px 8px rgba(20,14,8,.28)}
${S} .py-roller::before{top:-9px}${S} .py-roller::after{bottom:-9px}
${S} .py-roller i{position:absolute;left:50%;top:50%;width:12px;height:54px;margin:-27px 0 0 -6px;border-radius:8px;background:${INK};box-shadow:0 0 0 4px rgba(232,211,162,.8)}
${S} .py-roller:active{cursor:grabbing}
${S} .py-roller:focus-visible{outline:3px solid ${TEAL};outline-offset:5px}
/* 4 · balance */
${S} .py4 .py-copy{left:124px;top:90px;width:454px}
${S} .py4 .py-side{left:650px;top:102px;width:522px}
${S} .py-options{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:4px}
${S} .py-option{padding-top:10px;border-top:3px solid ${TEAL}}
${S} .py-option.slow{border-color:${RED}}
${S} .py-option span{display:block;font:700 17px/1.4 "KoHo",sans-serif;color:${INK}}
${S} .py-option b{display:block;margin-top:2px;font:700 58px/1.18 "KoHo",sans-serif;color:${INK};white-space:nowrap}
${S} .py-option strong{display:block;font:700 20px/1.4 "KoHo",sans-serif;color:#164f56}
${S} .py-option.slow strong{color:#8f2f20}
${S} .py-option p{margin-top:4px;font:600 17px/1.45 "KoHo",sans-serif}
/* 5 · number system */
${S} .py5 .py-copy{left:132px;top:88px;width:518px}
${S} .py5 .py-side{left:684px;top:398px;width:478px;text-align:right}
${S} .py-stepper{display:flex;justify-content:flex-end;align-items:center;gap:14px}
${S} .py-stepper b{min-width:212px;font:700 82px/1.18 "KoHo",sans-serif;color:#164f56;text-align:center;white-space:nowrap}
${S} .py-stepbtn{width:54px;height:54px;border-radius:50%;border:2px solid ${INK};background:rgba(232,211,162,.62);color:${INK};font:700 30px/1 "KoHo",sans-serif;cursor:pointer}
${S} .py-stepbtn:hover{background:${GOLD}}
${S} .py-stepbtn:focus-visible{outline:3px solid ${TEAL};outline-offset:4px}
${S} .py-formula{display:block;margin-top:8px;font:700 18px/1.4 "KoHo",sans-serif;color:${INK};white-space:nowrap}
${S} .py-key{display:block;margin-top:6px;font:600 17px/1.45 "KoHo",sans-serif;color:${INK}}
/* 6 · plan-view Nile */
${S} .py6 .py-copy{left:132px;top:104px;width:312px}
${S} .py6 .py-copy h2{font-size:46px!important}
${S} .py6 .py-copy p{font-size:18px;line-height:1.54}
${S} .py-places{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .py-place{position:absolute;transform:translate(-50%,-50%);font:700 15px/1.35 "KoHo",sans-serif;color:${INK};white-space:nowrap;padding:5px 8px;background:#f1e0b8;border:1px solid rgba(43,33,24,.62);border-radius:2px;box-shadow:0 3px 8px rgba(43,33,24,.22)}
${S} .py-place b{margin-right:5px;color:#8b3020;font:700 15px/1.2 "KoHo",sans-serif}
/* 7 · pyramid */
${S} .py7 .py-copy{left:124px;top:88px;width:500px}
${S} .py7 .py-side{left:780px;top:112px;width:398px}
${S} .py-legend-list{margin-top:8px;border-top:1px solid rgba(43,33,24,.35)}
${S} .py-legend-row{display:grid;grid-template-columns:18px 1fr 72px 70px;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(43,33,24,.22);text-align:left}
${S} .py-legend-row i{width:16px;height:16px;border:1px solid ${INK}}
${S} .py-legend-row span{font:600 18px/1.4 "KoHo",sans-serif;color:${INK}}
${S} .py-legend-row b{font:700 22px/1.3 "KoHo",sans-serif;color:${INK};text-align:right;white-space:nowrap}
${S} .py-legend-row em{font:600 16px/1.4 "KoHo",sans-serif;font-style:normal;color:${INK};text-align:right;white-space:nowrap}
/* 8 · close */
${S} .py8 .py-copy{left:178px;top:104px;width:500px}
@media(max-width:720px){
  ${S} .py-stage{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;max-width:100%}
  ${S} .py-scene{width:100%;height:100%}
  html${S}${S} .header{position:relative;inset:auto;padding:12px 22px 8px;align-items:flex-start;background:none;border:0;box-shadow:none}
  ${S} .header .mark{width:30px;height:30px}
  ${S} .brand-text strong{font-size:15px}
  ${S} .brand-text span{font-size:15px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 12px}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;padding:10px 22px!important;text-align:left!important}
  html${S}${S} h1{font-size:50px!important;line-height:1.34!important}
  html${S}${S} h2{font-size:38px!important;line-height:1.34!important}
  ${S} .py-copy p{width:auto!important;margin-left:0;margin-right:0}
  ${S} .py-big{font-size:66px!important}
  ${S} .py-steps,${S} .py-places{display:grid;gap:10px;height:auto!important;padding:10px 22px!important}
  ${S} .py-step,${S} .py-place{position:relative!important;left:auto!important;top:auto!important;transform:none!important;width:auto!important}
  ${S} .py-place{white-space:normal}
  ${S} .py-track{left:22.03125%;width:75%;top:40.55556%;height:36.94444%}
  ${S} .py-counter{width:auto!important;text-align:left}
  ${S} .py-stepper{justify-content:flex-start}
  ${S} .py-stepper b{min-width:150px;font-size:66px!important}
  ${S} .py-options{gap:18px}
  ${S} .py-option b{font-size:48px}
  ${S} .py-formula{white-space:normal}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;gap:10px;background:${INK}}
  ${S} .footer span{font-size:15px}
}
`)),
  slides: [
    s(1, "บันทึกจากสายน้ำยาว", `<div class="py-copy"><span class="py-en" data-animate>PAPYRUS · REGISTER 01</span><h1 data-words>บันทึกจาก<br>สายน้ำยาว</h1><p data-animate>อ่านเรื่องจากม้วนกระดาษผ่านภาพ ตัวเลข และแผนที่ริมน้ำ โดยไม่ต้องรู้สัญลักษณ์มาก่อน</p></div>`),
    s(2, "สามทะเบียนช่าง", `<div class="py-copy"><h2 data-words>สามชั้นช่าง<br>สามจังหวะงาน</h2><p data-animate>แต่ละทะเบียนแสดงขั้นตอนต่อเนื่อง ตั้งแต่ตัดกกไปจนได้แผ่นเรียบ</p></div>${stepsHtml}`),
    s(3, "เลื่อนม้วนดูหกคอลัมน์", `<div class="py-copy"><h2 data-words>เลื่อนม้วน<br>ดูหกคอลัมน์</h2><p data-animate>แต่ละคอลัมน์คือหนึ่งปีของบันทึก ยิ่งเปิดม้วนออก ปีก็เดินไปข้างหน้า</p></div><div class="py-counter" aria-live="polite"><b class="py-year" id="pyYear">ปีที่ 4</b><span class="py-pct" id="pyPct">เปิดแล้ว 67%</span><span class="py-count" id="pyCount">4 / 6 คอลัมน์</span></div>`, roller),
    s(4, "ชั่งสองทางเลือก", `<div class="py-copy"><h2 data-words>ช้าแต่อยู่ยาว<br>เร็วกว่าแต่เสี่ยง</h2><p data-animate>เครื่องชั่งเทียบสองวิธีดูแลม้วนกระดาษ อ่านน้ำหนักเวลาแล้วเลือกให้เหมาะกับงาน</p></div><div class="py-side"><div class="py-options"><div class="py-option"><span>ทางเลือก A</span><b>3 วัน</b><strong>ซ่อมด่วน</strong><p>เห็นผลเร็ว แต่ต้องกลับมาดูแลอีก</p></div><div class="py-option slow"><span>ทางเลือก B</span><b>14 วัน</b><strong>อนุรักษ์ช้า</strong><p>ใช้เวลากว่า แต่กระดาษทนนานขึ้น</p></div></div></div>`),
    s(5, "อ่านค่าจากสัญลักษณ์", `<div class="py-copy"><h2 data-words>อ่านค่า<br>จากสามรูปทรง</h2><p data-animate>ขีดละหนึ่ง โค้งละสิบ ขดละร้อย รวมจำนวนสัญลักษณ์แต่ละแบบเพื่อถอดค่า</p></div><div class="py-side"><div class="py-stepper"><button type="button" class="py-stepbtn" id="pyMinus" aria-label="ลดค่าลงหนึ่ง">−</button><b id="pyVal">247</b><button type="button" class="py-stepbtn" id="pyPlus" aria-label="เพิ่มค่าขึ้นหนึ่ง">+</button></div><span class="py-formula" id="pyFormula">2 × 100 + 4 × 10 + 7 × 1 = 247</span><span class="py-key">ขด = 100 · โค้ง = 10 · ขีด = 1</span></div>`),
    s(6, "แผนที่แถบแม่น้ำไนล์", `<div class="py-copy"><h2 data-words>สายน้ำเดียว<br>ห้าจุดจำทาง</h2><p data-animate>แผนที่จริงของแม่น้ำไนล์ ไหลขึ้นเหนือจากทะเลสาบวิกตอเรีย ผ่านคาร์ทูมและอัสวาน ถึงไคโรก่อนแตกเป็นปากแม่น้ำ</p></div>${placesHtml}`),
    s(7, "พีระมิดแบ่งงาน", `<div class="py-copy"><h2 data-words>สิบก้อน<br>แบ่งงานครบร้อย</h2><p data-animate>แต่ละก้อนแทนสิบเปอร์เซ็นต์ ฐานรากใหญ่สุด ส่วนยอดคือขั้นสุดท้ายที่คนเห็น</p></div><div class="py-side"><span class="py-label">10 ก้อน = 100% · แบ่งตามสี่ระดับ</span>${legendHtml}</div>`),
    s(8, "ม้วนเก็บด้วยตราประทับ", `<div class="py-copy"><h2 data-words>ม้วนเก็บ<br>เรื่องราวไว้ต่อ</h2><p data-animate>เมื่ออ่านครบทุกทะเบียน ม้วนกลับแล้วประทับตราไว้ให้คนรุ่นถัดไปเปิดต่อ</p></div>`),
  ].join("").replace(/>\s+</g, "><").trim(),

  script: thin(liveJs) + String.raw`(()=>{
  var M=1280,R=720,TAU=Math.PI*2;
  var C={ground:'#e8d3a2',tan:'#d3b377',ink:'#2b2118',teal:'#1f6f78',teal2:'#0f4e56',teal3:'#3a9297',red:'#b5452c',red2:'#7f2f20',gold:'#c9962b',gold2:'#9a6a19',linen:'#f3e4bd',skin:'#b86c36',skin2:'#df9a56',skin3:'#7d4524',wood:'#6f4726',wood2:'#3c2819',sky:'#efdcae'};
  var Z=4,k=247,PLACES=[[212,538],[493,252],[684,438],[900,176],[1094,302]];
  function rng(seed){var x=seed|0||1;return function(){x=x*16807%2147483647;return (x-1)/2147483646}}
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function poly(c,p,fill,stroke,lw){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}}
  function line(c,x1,y1,x2,y2,col,w,dash){c.save();c.strokeStyle=col;c.lineWidth=w||1.5;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
  function dot(c,x,y,r,fill,stroke,w){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w||2;c.stroke()}}
  function softShadow(c,x,y,rx,ry,a){rx=Math.max(0,rx);ry=Math.max(0,ry);c.save();c.translate(x,y);c.scale(rx,ry);var g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(20,12,7,'+(a||.24)+')');g.addColorStop(.6,'rgba(20,12,7,'+((a||.24)*.5)+')');g.addColorStop(1,'rgba(20,12,7,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}
  function paintDesk(c){var g=c.createLinearGradient(0,0,M,R);g.addColorStop(0,'#4a3320');g.addColorStop(.42,C.ink);g.addColorStop(1,'#17100c');c.fillStyle=g;c.fillRect(0,0,M,R);var r=rng(19);for(var i=0;i<46;i++){var y=4+i*16+(r()-.5)*8;c.strokeStyle=i%4?'rgba(117,79,42,.16)':'rgba(201,150,43,.11)';c.lineWidth=.7+r()*1.1;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(310,y+(r()-.5)*22,860,y-(r()-.5)*26,M,y+(r()-.5)*12);c.stroke()}var l=c.createRadialGradient(140,30,10,140,30,820);l.addColorStop(0,'rgba(246,205,123,.23)');l.addColorStop(.55,'rgba(201,150,43,.07)');l.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=l;c.fillRect(0,0,M,R)}
  function drawPaper(c,x,y,w,h,seed){
    softShadow(c,x+w/2+20,y+h/2+25,w*.58,h*.57,.34);
    var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#f7e8c3');g.addColorStop(.35,C.ground);g.addColorStop(.76,'#d9bd84');g.addColorStop(1,'#bb9760');c.fillStyle=g;c.fillRect(x,y,w,h);
    var r=rng(seed||23),i;for(i=0;i<72;i++){var fx=x+10+r()*Math.max(1,w-20),fy=y+8+r()*Math.max(1,h-16),len=12+r()*54,curve=(r()-.5)*5;c.strokeStyle=r()>.5?'rgba(111,77,39,.14)':'rgba(255,248,224,.30)';c.lineWidth=.55+r()*.8;c.beginPath();c.moveTo(fx,fy);c.quadraticCurveTo(fx+len*.5,fy+curve,fx+len,fy+(r()-.5)*4);c.stroke()}
    for(i=0;i<12;i++){var ex=x+12+i*(w-24)/12;c.strokeStyle='rgba(80,52,27,.18)';c.lineWidth=1.2;c.beginPath();c.moveTo(ex,y);c.lineTo(ex+2+(r()-.5)*5,y+3);c.stroke()}
    c.fillStyle='rgba(255,248,224,.30)';c.fillRect(x+8,y+7,Math.max(0,w-16),4);c.fillStyle='rgba(93,61,30,.24)';c.fillRect(x+8,y+h-11,Math.max(0,w-16),7);
  }
  function lotusBorder(c,x,y0,y1,side,t){
    var i,n,py;for(i=0;i<7;i++){py=y0+40+i*70;var sway=Math.sin((t||0)*.7+i+side)*2.2;c.save();c.translate(x,py);c.scale(side<0?-1:1,1);c.strokeStyle='rgba(31,111,120,.72)';c.lineWidth=3;c.beginPath();c.moveTo(0,32);c.quadraticCurveTo(2,8,0,-16);c.stroke();for(n=0;n<5;n++){var a=-1.05+n*.525;c.beginPath();c.moveTo(sway*.25,4);c.quadraticCurveTo(Math.sin(a)*18,-10-Math.cos(a)*7,Math.sin(a)*28+sway,5-Math.cos(a)*11);c.strokeStyle=n%2?'rgba(181,69,44,.62)':'rgba(31,111,120,.72)';c.lineWidth=2.2;c.stroke()}dot(c,sway,2,4,C.gold,C.ink,1);c.restore()}
  }
  function vRoller(c,x,y,w,h){
    softShadow(c,x+w/2+7,y+h/2+10,w*.95,h*.56,.36);
    var g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#5e4021');g.addColorStop(.26,'#c49352');g.addColorStop(.5,'#f3dca6');g.addColorStop(.74,'#bb8446');g.addColorStop(1,'#57391c');c.fillStyle=g;c.beginPath();c.roundRect(x,y,w,h,Math.min(32,w*.44));c.fill();c.strokeStyle=C.ink;c.lineWidth=2.5;c.stroke();
    var i;for(i=1;i<11;i++){var yy=y+i*h/11;c.strokeStyle='rgba(61,39,18,.34)';c.lineWidth=1.2;c.beginPath();c.moveTo(x+4,yy);c.lineTo(x+w-4,yy+1.4);c.stroke()}
    c.strokeStyle='rgba(255,247,222,.48)';c.lineWidth=2.5;c.beginPath();c.moveTo(x+w*.34,y+12);c.lineTo(x+w*.34,y+h-12);c.stroke();
    for(i=0;i<2;i++){var ey=i?y+h-5:y+5;c.fillStyle=C.gold;c.beginPath();c.ellipse(x+w/2,ey,w*.56,12,0,0,TAU);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();for(var a=0;a<3;a++){c.beginPath();c.ellipse(x+w/2,ey,w*.26,5,a*.45,0,TAU);c.strokeStyle='rgba(43,33,24,.36)';c.stroke()}}
    dot(c,x+w/2,y+h/2,Math.max(7,w*.14),'rgba(43,33,24,.78)','rgba(255,236,188,.45)',2);
  }
  function hRoller(c,x,y,w,h){
    softShadow(c,x+w/2,y+h+18,w*.55,h*.9,.36);
    var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#62421f');g.addColorStop(.26,'#c18f4d');g.addColorStop(.5,'#f3dca6');g.addColorStop(.76,'#b87e42');g.addColorStop(1,'#54371c');c.fillStyle=g;c.beginPath();c.roundRect(x,y,w,h,Math.min(30,h*.44));c.fill();c.strokeStyle=C.ink;c.lineWidth=2.5;c.stroke();for(var i=1;i<12;i++){var xx=x+i*w/12;c.strokeStyle='rgba(61,39,18,.30)';c.lineWidth=1.2;c.beginPath();c.moveTo(xx,y+4);c.lineTo(xx+1.4,y+h-4);c.stroke()}c.strokeStyle='rgba(255,247,222,.46)';c.lineWidth=2.5;c.beginPath();c.moveTo(x+12,y+h*.34);c.lineTo(x+w-12,y+h*.34);c.stroke();for(var e=0;e<2;e++){var ex=e?x+w-5:x+5;c.fillStyle=C.gold;c.beginPath();c.ellipse(ex,y+h/2,12,h*.56,0,0,TAU);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke()}
  }
  function columnStrip(c,x,y,w,h,t,accent){
    var g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(43,33,24,.24)');g.addColorStop(.35,'rgba(247,232,194,.48)');g.addColorStop(1,'rgba(104,69,34,.20)');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='rgba(43,33,24,.68)';c.lineWidth=2;c.strokeRect(x,y,w,h);
    for(var i=0;i<5;i++){var yy=y+14+i*(h-28)/5;c.fillStyle=i%2?accent:'rgba(31,111,120,.52)';c.fillRect(x+8,yy,w-16,8);c.strokeStyle='rgba(43,33,24,.42)';c.lineWidth=1;c.strokeRect(x+8,yy,w-16,8);for(var j=0;j<3;j++){c.beginPath();c.moveTo(x+15+j*(w-30)/3,yy+2);c.lineTo(x+15+j*(w-30)/3+5+Math.sin((t||0)*.6+i+j)*1.3,yy+10);c.strokeStyle='rgba(255,241,207,.55)';c.stroke()}}
  }
  function egyptian(c,x,base,s,pose,flip,accent,phase,t){
    var xy=Math.sin((phase||0)+(t||0)*.35)*1.8;c.save();c.translate(x+xy,base);c.scale(flip?-s:s,s);
    c.fillStyle='rgba(36,24,13,.22)';c.beginPath();c.ellipse(5,2,58,11,0,0,TAU);c.fill();
    poly(c,[[-26,-128],[-7,-127],[-16,-66],[-29,-18],[-53,-7],[-60,-16],[-38,-24],[-31,-70]],C.skin3,C.ink,2.4);
    poly(c,[[-8,-128],[14,-127],[28,-66],[46,-17],[69,-7],[68,3],[38,5],[24,-27],[0,-72]],C.skin,C.ink,2.4);
    line(c,-42,-15,-20,-10,C.gold,4);line(c,43,-7,66,-3,C.gold,4);
    poly(c,[[-36,-123],[33,-123],[43,-82],[21,-70],[-18,-71],[-45,-85]],C.linen,C.ink,2.3);
    for(var i=0;i<5;i++){c.beginPath();c.moveTo(-26+i*12,-119);c.lineTo(-31+i*14,-76);c.strokeStyle='rgba(43,33,24,.40)';c.lineWidth=1.5;c.stroke()}
    c.fillStyle=accent;c.fillRect(-38,-132,72,11);c.strokeStyle=C.ink;c.lineWidth=1.8;c.strokeRect(-38,-132,72,11);dot(c,0,-126,3.2,C.gold,C.ink,1);
    poly(c,[[-38,-211],[36,-211],[31,-130],[-30,-130]],C.skin,C.ink,2.6);
    c.beginPath();c.moveTo(-33,-205);c.quadraticCurveTo(0,-177,33,-205);c.lineTo(30,-187);c.quadraticCurveTo(0,-158,-30,-187);c.closePath();c.fillStyle=C.teal;c.fill();c.strokeStyle=C.ink;c.lineWidth=1.6;c.stroke();line(c,-26,-189,-9,-176,C.gold,2.4);line(c,26,-189,9,-176,C.gold,2.4);
    poly(c,[[-38,-210],[-47,-174],[-42,-142],[-31,-137],[-24,-174],[-29,-207]],C.skin2,C.ink,2.2);
    poly(c,[[-12,-222],[10,-224],[15,-190],[-8,-182],[-18,-195]],C.skin3,C.ink,2);
    poly(c,[[-27,-257],[-6,-267],[13,-263],[20,-249],[13,-240],[22,-236],[30,-222],[26,-212],[18,-207],[12,-198],[-2,-191],[-17,-199],[-21,-218],[-29,-233]],C.skin,C.ink,2.7);
    c.beginPath();c.moveTo(9,-250);c.quadraticCurveTo(23,-242,27,-225);c.quadraticCurveTo(24,-215,12,-212);c.strokeStyle='rgba(88,43,21,.56)';c.lineWidth=1.6;c.stroke();
    poly(c,[[-39,-252],[-23,-267],[-2,-268],[8,-258],[-1,-248],[-11,-241],[-19,-218],[-28,-202],[-40,-215],[-43,-236]],'#221812',C.ink,2.3);
    for(i=0;i<5;i++){line(c,-36+i*3.7,-253+i*1.2,-21+i*2.1,-211,C.gold2,.9)}
    c.beginPath();c.moveTo(5,-240);c.quadraticCurveTo(15,-247,23,-238);c.quadraticCurveTo(15,-231,5,-240);c.fillStyle='#f8efd9';c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();dot(c,15,-239,2.6,C.ink);line(c,14,-239,27,-241,C.ink,1.5);
    dot(c,-5,-234,6,C.skin2,C.ink,1.3);dot(c,-5,-234,2.4,C.gold2);line(c,15,-217,25,-218,C.red2,1.8);
    if(pose===0){poly(c,[[28,-185],[49,-166],[74,-170],[78,-157],[55,-151],[30,-162]],C.skin,C.ink,2.3);poly(c,[[72,-175],[86,-184],[96,-170],[83,-159]],C.gold,C.ink,1.8);line(c,83,-175,97,-193,'#f7e9c6',4);poly(c,[[-34,-161],[-56,-151],[-61,-119],[-50,-113],[-43,-145],[-26,-149]],C.skin2,C.ink,2);for(i=0;i<5;i++){var rx=-59+i*4;line(c,rx,-156-i*12,rx-8,-247+i*5,C.teal2,2.2);line(c,rx,-178-i*12,rx+2,-236+i*6,C.gold,1.2)}}
    if(pose===1){poly(c,[[29,-187],[54,-171],[79,-164],[77,-151],[49,-157],[27,-169]],C.skin,C.ink,2.2);poly(c,[[-35,-159],[-56,-154],[-69,-130],[-56,-120],[-42,-142],[-26,-148]],C.skin2,C.ink,2);c.strokeStyle=C.ink;c.lineWidth=3;c.strokeRect(-72,-189,150,43);for(i=0;i<8;i++){line(c,-67+i*19,-186,-67+i*19,-149,i%2?C.teal:C.gold,1.3)}line(c,30,-167,79,-161,'#f7e9c6',2.2);poly(c,[[70,-179],[85,-183],[101,-168],[87,-158]],C.red,C.ink,1.6)}
    if(pose===2){poly(c,[[28,-188],[55,-158],[71,-144],[63,-134],[46,-147],[25,-170]],C.skin,C.ink,2.2);poly(c,[[-35,-159],[-54,-151],[-66,-112],[-54,-105],[-41,-139],[-26,-148]],C.skin2,C.ink,2);line(c,67,-157,68,-94,C.wood2,5);poly(c,[[47,-143],[90,-143],[85,-123],[52,-123]],C.wood,C.ink,2);line(c,56,-140,81,-139,'rgba(255,236,190,.48)',2)}
    if(pose===3){poly(c,[[29,-187],[55,-166],[83,-174],[87,-162],[57,-151],[27,-167]],C.skin,C.ink,2.2);poly(c,[[-35,-159],[-55,-154],[-66,-127],[-55,-119],[-41,-141],[-26,-148]],C.skin2,C.ink,2);line(c,78,-160,115,-198,C.wood2,4);poly(c,[[105,-215],[125,-201],[114,-183],[98,-198]],C.red,C.ink,1.8)}
    c.restore();
  }
  function drawCoil(c,x,y,r,glow){
    c.save();c.translate(x,y);c.strokeStyle=C.teal2;c.lineWidth=8;c.lineCap='round';c.beginPath();for(var i=0;i<50;i++){var a=i/49*TAU*2.5,rr=3+i/49*r;var px=Math.sin(a)*rr,py=Math.cos(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.strokeStyle='rgba(255,245,211,'+(.42+glow*.25)+')';c.lineWidth=2;c.beginPath();for(i=0;i<40;i++){a=i/39*TAU*2.1;rr=2+i/39*r*.65;px=Math.sin(a)*rr;py=Math.cos(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();dot(c,0,0,3,C.gold,C.ink,1.2);c.restore();
  }
  function drawArch(c,x,y,s,glow){c.save();c.translate(x,y);c.strokeStyle=C.red;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-18*s,13*s);c.quadraticCurveTo(0,-26*s,18*s,13*s);c.stroke();c.strokeStyle='rgba(255,240,203,'+(.38+glow*.3)+')';c.lineWidth=2;c.beginPath();c.moveTo(-13*s,10*s);c.quadraticCurveTo(0,-18*s,13*s,10*s);c.stroke();line(c,-20*s,16*s,20*s,16*s,C.ink,2.2);c.restore()}
  function drawStroke(c,x,y,h,glow){c.save();c.translate(x,y);c.strokeStyle=C.ink;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(0,-h/2);c.lineTo(0,h/2);c.stroke();c.strokeStyle='rgba(201,150,43,'+(.70+glow*.25)+')';c.lineWidth=2;c.beginPath();c.moveTo(-1.5,-h*.36);c.lineTo(-1.5,h*.35);c.stroke();c.restore()}
  function block(c,x,y,w,h,col,inner,t){
    c.fillStyle='rgba(36,23,13,.24)';c.fillRect(x+6,y+8,w,h);
    var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(255,247,213,.25)');g.addColorStop(.45,col);g.addColorStop(1,'rgba(31,20,12,.34)');c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle=col;c.globalAlpha=.55;c.fillRect(x,y,w,h);c.globalAlpha=1;c.strokeStyle=C.ink;c.lineWidth=2.4;c.strokeRect(x,y,w,h);c.strokeStyle='rgba(255,246,216,.36)';c.lineWidth=2;c.beginPath();c.moveTo(x+5,y+6);c.lineTo(x+w-5,y+6);c.stroke();c.strokeStyle='rgba(43,33,24,.34)';c.lineWidth=1.3;for(var i=1;i<3;i++){c.beginPath();c.moveTo(x+w*i/3,y+3);c.lineTo(x+w*i/3+2,y+h-3);c.stroke()}for(var j=1;j<2;j++){c.beginPath();c.moveTo(x+3,y+h*j/2);c.lineTo(x+w-3,y+h*j/2+1);c.stroke()}c.save();c.translate(x+w/2,y+h/2);c.strokeStyle='rgba(247,232,191,.72)';c.lineWidth=2;c.beginPath();c.moveTo(-10,6);c.quadraticCurveTo(0,-14,10,6);c.stroke();dot(c,0,0,3,'rgba(247,232,191,.82)');c.restore();var gl=(Math.sin((t||0)*.6+x*.01)+1)/2;c.fillStyle='rgba(255,248,220,'+(.04+gl*.09)+')';c.fillRect(x+8,y+8,18,h-16);
  }
  function cartouche(c,x,y,w,h){
    softShadow(c,x+w/2,y+h/2+8,w*.55,h*.6,.25);c.fillStyle='rgba(247,232,190,.96)';c.beginPath();c.roundRect(x,y,w,h,26);c.fill();c.strokeStyle=C.ink;c.lineWidth=6;c.stroke();c.strokeStyle=C.teal;c.lineWidth=2;c.beginPath();c.roundRect(x+10,y+10,w-20,h-20,19);c.stroke();for(var i=0;i<12;i++){var px=x+20+i*(w-40)/11;dot(c,px,y+7,3,C.gold,C.ink,1);dot(c,px,y+h-7,3,C.red,C.ink,1)}
  }
  function riverPoint(u){var p=[[120,472],[260,444],[438,420],[620,388],[800,326],[974,244],[1092,166]],v=clamp(u,0,.99999)*6,i=Math.floor(v),f=v-i,a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(6,i+2)];function mix(p0,p1,p2,p3){return[.5*(2*p1[0]+(-p0[0]+p2[0])*f+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*f*f+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*f*f*f),.5*(2*p1[1]+(-p0[1]+p2[1])*f+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*f*f+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*f*f*f)]}return mix(a,b,d,e)}
  function strokeRiver(c,t){
    var i,u,p;c.lineCap='round';c.lineJoin='round';for(i=0;i<3;i++){c.beginPath();for(u=0;u<=1.001;u+=.01){p=riverPoint(u);var off=[0,0,-2][i];i?c.lineTo(p[0],p[1]+off):c.moveTo(p[0],p[1])}c.strokeStyle=['#215c63','#2f8086','#4a9a9c'][i];c.lineWidth=[118,96,72][i];c.stroke()}
    c.save();c.setLineDash([26,18]);c.lineDashOffset=-(t||0)*7;c.strokeStyle='rgba(247,235,195,.40)';c.lineWidth=2.3;for(i=0;i<3;i++){c.beginPath();for(u=0;u<=1.001;u+=.015){p=riverPoint(u);var side=(i-1)*18+Math.sin(u*27+i)*6;i?c.lineTo(p[0]+side,p[1]+side*.45):c.moveTo(p[0]+side,p[1]+side*.45)}c.stroke()}c.restore();
    for(i=0;i<7;i++){u=.08+i*.13;var a=riverPoint(u),b=riverPoint(Math.min(1,u+.012)),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0]+Math.sin((t||0)*.8+i)*4,a[1]+Math.cos((t||0)*.7+i)*3);c.rotate(ang);c.strokeStyle='rgba(207,233,222,.58)';c.lineWidth=1.5;c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(0,-8,13,0);c.quadraticCurveTo(0,7,-10,0);c.stroke();dot(c,8,0,1.5,'rgba(247,232,190,.8)');c.restore()}
  }
  function fieldPatch(c,x,y,w,h,col,seed,t){
    var r=rng(seed);c.fillStyle=col;c.fillRect(x,y,w,h);c.strokeStyle='rgba(43,33,24,.46)';c.lineWidth=1.8;c.strokeRect(x,y,w,h);var n=Math.max(3,Math.floor(h/10));for(var i=1;i<n;i++){var yy=y+i*h/n;c.strokeStyle='rgba(43,33,24,.17)';c.lineWidth=1;c.beginPath();c.moveTo(x+4,yy);c.quadraticCurveTo(x+w/2,yy+(r()-.5)*3,x+w-4,yy);c.stroke()}for(i=0;i<10;i++){var cx=x+8+r()*(w-16),cy=y+5+r()*(h-10);c.strokeStyle='rgba(255,240,199,.36)';c.lineWidth=1.2;c.beginPath();c.moveTo(cx,cy+4);c.quadraticCurveTo(cx+Math.sin((t||0)*.4+i)*3,cy-4,cx+2,cy-7);c.stroke()}}
  function drawFields(c,t){
    var cols=['#caa45a','#b99a54','#959456','#c58b44','#7f8d4d','#d1ad62'],ids=0,i,j;for(j=0;j<2;j++)for(i=0;i<8;i++)fieldPatch(c,462+i*87,82+j*88,83,84,cols[ids++%cols.length],41+ids,t);
    for(i=0;i<12;i++)fieldPatch(c,94+i*88,486+(i%2)*2,84,130+(i%3)*4,cols[(i*2)%cols.length],70+i,t);
    c.save();c.strokeStyle='rgba(31,111,120,.62)';c.lineWidth=4;c.setLineDash([7,5]);for(i=1;i<8;i++){c.beginPath();c.moveTo(462+i*87,82);c.quadraticCurveTo(450+i*85,220,500+i*70,486);c.stroke()}for(i=0;i<5;i++){var p=riverPoint(.35+i*.12);c.beginPath();c.moveTo(p[0],p[1]+52);c.quadraticCurveTo(p[0]+24,p[1]+120,p[0]-8,p[1]+190);c.stroke()}c.restore();
    for(i=0;i<6;i++){var cx=150+i*176,cy=i%2?226:454;c.strokeStyle='rgba(43,33,24,.55)';c.lineWidth=2;c.beginPath();c.moveTo(cx-22,cy+8);c.quadraticCurveTo(cx,cy-13,cx+22,cy+8);c.stroke();c.strokeStyle='rgba(31,111,120,.7)';c.beginPath();c.moveTo(cx,cy+8);c.lineTo(cx,cy-24);c.stroke();for(j=0;j<5;j++){var a=-1+j*.5;c.beginPath();c.moveTo(cx,cy-22);c.quadraticCurveTo(cx+Math.sin(a)*13,cy-34,cx+Math.sin(a)*23,cy-22);c.stroke()}}
  }
  function papyrusClump(c,x,y,s,phase,t){
    c.save();c.translate(x,y);c.scale(s,s);softShadow(c,0,3,45,9,.2);for(var i=0;i<7;i++){var sway=Math.sin((t||0)*.8+phase+i*.4)*7,topX=(i-3)*6+sway,topY=-58-Math.abs(i-3)*6;c.strokeStyle=i%3===0?C.teal2:C.teal;c.lineWidth=3;c.beginPath();c.moveTo((i-3)*4,0);c.quadraticCurveTo((i-3)*7+sway*.2,-25,topX,topY);c.stroke();for(var j=0;j<5;j++){var a=-1+j*.5;c.beginPath();c.moveTo(topX,topY+2);c.quadraticCurveTo(topX+Math.sin(a)*10,topY-13,topX+Math.sin(a)*18,topY-2);c.strokeStyle=j%2?C.gold:C.teal3;c.lineWidth=2;c.stroke()}dot(c,topX,topY,2.8,C.gold,C.ink,1);c.strokeStyle=C.teal2;c.lineWidth=2;c.beginPath();c.moveTo((i-3)*3,-8);c.quadraticCurveTo((i-3)*3-18,-18-((i%3)*5),(i-3)*3-26,-6);c.stroke()}c.restore();
  }
  function bird(c,x,y,s,flip,phase,t){
    c.save();c.translate(x,y+Math.sin((t||0)*.7+phase)*1.5);c.scale(flip?-s:s,s);softShadow(c,0,4,20,4,.16);c.strokeStyle=C.ink;c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-2,-14,17,-5);c.quadraticCurveTo(6,9,-14,0);c.fillStyle='#f0dfb5';c.fill();c.stroke();c.beginPath();c.moveTo(14,-5);c.quadraticCurveTo(23,-18,29,-22);c.quadraticCurveTo(33,-20,27,-14);c.stroke();c.beginPath();c.moveTo(28,-21);c.lineTo(43,-18);c.stroke();dot(c,28,-23,1.8,C.ink);line(c,-2,3,-3,16,C.ink,2);line(c,8,2,11,16,C.ink,2);line(c,-9,2,5,-4,C.teal,1.7);c.restore();
  }
  function boat(c,x,y,s,rot,t,phase){
    c.save();c.translate(x,y+Math.sin((t||0)*1.1+phase)*1.7);c.rotate(rot);c.scale(s,s);softShadow(c,0,12,70,12,.18);c.strokeStyle=C.ink;c.lineWidth=2.6;c.beginPath();c.moveTo(-70,-3);c.quadraticCurveTo(0,26,72,-5);c.quadraticCurveTo(32,10,0,10);c.quadraticCurveTo(-34,10,-70,-3);c.closePath();c.fillStyle=C.wood;c.fill();c.stroke();lane:for(var i=0;i<6;i++){var ox=-46+i*18;line(c,ox,8,ox-4,31,C.wood2,2.2);c.beginPath();c.ellipse(ox-12,37,12,4,.3,0,TAU);c.fillStyle='rgba(247,232,191,.64)';c.fill();c.strokeStyle='rgba(43,33,24,.55)';c.lineWidth=1;c.stroke()}c.fillStyle=C.teal;c.beginPath();c.roundRect(-22,-24,44,27,8);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();for(i=0;i<5;i++){line(c,-18+i*8,-21,-18+i*8,-1,C.gold,1.2)}line(c,0,-24,0,-63,C.wood2,3);poly(c,[[2,-62],[34,-27],[3,-27]],C.linen,C.ink,1.8);poly(c,[[-3,-62],[-28,-29],[-3,-27]],'rgba(181,69,44,.68)',C.ink,1.8);dot(c,0,-69,4,C.gold,C.ink,1);c.restore();
  }
  function marker(c,x,y,n,t){
    var pulse=1+Math.sin((t||0)*1.1+n)*.08;c.save();c.translate(x,y);dot(c,0,0,18*pulse,'rgba(247,232,190,.90)',C.ink,3);dot(c,0,0,11*pulse,C.teal,C.ink,2);dot(c,0,0,4.5*pulse,C.gold,C.ink,1.5);c.strokeStyle='rgba(201,150,43,.64)';c.lineWidth=2;c.beginPath();c.arc(0,0,24*pulse,0,TAU);c.stroke();c.restore();
  }
  function inkPot(c,x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s);softShadow(c,0,15,27,8,.22);
    c.beginPath();c.moveTo(-17,-18);c.quadraticCurveTo(-27,2,-16,18);c.quadraticCurveTo(0,27,16,18);c.quadraticCurveTo(27,2,17,-18);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=C.ink;c.lineWidth=2.4;c.stroke();
    c.beginPath();c.ellipse(0,-18,19,7,0,0,TAU);c.fillStyle='#1c1510';c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,241,204,.50)';c.lineWidth=2;c.beginPath();c.moveTo(-10,-11);c.quadraticCurveTo(-16,3,-10,11);c.stroke();
    line(c,18,-16,25,-62,C.wood2,2.5);poly(c,[[25,-64],[18,-47],[32,-45]],C.gold,C.ink,1.4);c.restore();
  }
  function reedBundle(c,x,y,s,t,flip){
    c.save();c.translate(x,y);c.scale(flip?-s:s,s);softShadow(c,0,4,30,8,.18);
    for(var i=0;i<7;i++){var a=(i-3)*.2+Math.sin((t||0)*.7+i)*.014;line(c,0,0,Math.sin(a)*74,-Math.cos(a)*74,i%2?C.teal2:C.teal,3);poly(c,[[Math.sin(a)*74,-Math.cos(a)*74],[Math.sin(a)*88-5,-Math.cos(a)*96],[Math.sin(a)*86+7,-Math.cos(a)*86]],i%3?C.gold:C.linen,C.ink,1.3)}
    c.save();c.rotate(-.22);c.fillStyle=C.red;c.beginPath();c.roundRect(-12,-30,24,11,4);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();c.restore();c.restore();
  }
  function fish(c,x,y,s,rot,phase,t){
    c.save();c.translate(x+Math.sin((t||0)*.9+phase)*5,y+Math.cos((t||0)*.8+phase)*2);c.rotate(rot);c.scale(s,s);
    c.fillStyle='rgba(240,227,186,.88)';c.strokeStyle=C.ink;c.lineWidth=2.2;c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(-5,-15,22,-4);c.quadraticCurveTo(35,0,22,6);c.quadraticCurveTo(-5,14,-28,0);c.closePath();c.fill();c.stroke();poly(c,[[-26,0],[-46,-15],[-39,0],[-46,15]],C.gold,C.ink,1.8);poly(c,[[2,-8],[12,-17],[16,-5]],C.red,C.ink,1.4);dot(c,19,-2,2,C.ink);for(var i=0;i<4;i++){c.beginPath();c.arc(-8+i*9,0,7,-1.1,1.1);c.strokeStyle='rgba(31,111,120,.64)';c.lineWidth=1.2;c.stroke()}c.restore();
  }
  function paintScale(c,t){
    softShadow(c,650,584,330,34,.32);
    var beamY=340,pivot=640,half=350,tilt=Math.sin((t||0)*.72)*.024,dx=Math.cos(tilt)*half,dy=Math.sin(tilt)*half;
    poly(c,[[pivot-38,574],[pivot+38,574],[pivot+20,384],[pivot-20,384]],C.wood,C.ink,3);c.fillStyle='rgba(255,235,190,.20)';c.fillRect(pivot-9,398,7,154);
    c.beginPath();c.roundRect(pivot-108,562,216,30,9);c.fillStyle=C.wood2;c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();for(var i=0;i<5;i++){line(c,pivot-82+i*40,570,pivot-82+i*40,585,C.gold,2)}
    c.save();c.translate(pivot,beamY);c.rotate(tilt);c.strokeStyle=C.ink;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-half,0);c.lineTo(half,0);c.stroke();c.strokeStyle=C.gold;c.lineWidth=3;c.beginPath();c.moveTo(-half+6,-2);c.lineTo(half-6,-2);c.stroke();for(i=1;i<12;i++){var xx=-half+i*half/6;line(c,xx,-5,xx,5,'rgba(43,33,24,.5)',1.4)}dot(c,0,0,24,C.gold,C.ink,4);dot(c,0,0,12,C.wood2,C.ink,2);for(i=0;i<8;i++){var a=i/8*TAU;dot(c,Math.cos(a)*16,Math.sin(a)*16,2.3,C.linen)}c.restore();
    var lx=pivot-dx,ly=beamY-dy+10,rx=pivot+dx,ry=beamY+dy+10;chain(c,lx,ly,lx-16,420,t,0);chain(c,lx,ly,lx+16,420,t,1);chain(c,rx,ry,rx-16,420,t,2);chain(c,rx,ry,rx+16,420,t,3);
    pan(c,lx,442,t,0);pan(c,rx,442,t,1);
    drawPanLoad(c,lx,440,t,0);drawPanLoad(c,rx,440,t,1);
  }
  function chain(c,x1,y1,x2,y2,t,seed){var n=9;for(var i=0;i<n;i++){var k=i/(n-1),x=x1+(x2-x1)*k+Math.sin((t||0)*1.2+seed+i)*1.5,y=y1+(y2-y1)*k;c.save();c.translate(x,y);c.rotate(Math.PI/2+.26*(i%2?1:-1));c.strokeStyle=i%2?C.gold2:C.wood2;c.lineWidth=2.6;c.beginPath();c.ellipse(0,0,7,4,0,0,TAU);c.stroke();c.restore()}}
  function pan(c,x,y,t,side){c.save();c.translate(x,y+Math.sin((t||0)*.7+side)*1.4);c.beginPath();c.moveTo(-84,-20);c.quadraticCurveTo(0,52,84,-20);c.closePath();c.fillStyle=C.wood;c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();c.strokeStyle='rgba(255,235,188,.44)';c.lineWidth=2;c.beginPath();c.moveTo(-72,-13);c.quadraticCurveTo(0,37,72,-13);c.stroke();for(var i=0;i<6;i++){var xx=-58+i*23;line(c,xx,-7,xx,6,'rgba(43,33,24,.36)',1.2)}c.restore()}
  function drawPanLoad(c,x,y,t,side){c.save();c.translate(x,y+(side?6:-3)+Math.sin((t||0)*.7+side)*1.2);if(side===0){c.beginPath();c.roundRect(-45,-52,90,48,12);c.fillStyle=C.ground;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();for(var i=0;i<4;i++){line(c,-35+i*22,-45,-35+i*22,-10,'rgba(43,33,24,.32)',1.2)}c.strokeStyle=C.red;c.lineWidth=5;c.beginPath();c.moveTo(-45,-29);c.lineTo(45,-29);c.stroke()}else{c.beginPath();c.roundRect(-32,-68,64,64,14);c.fillStyle='#c38a48';c.fill();c.strokeStyle=C.ink;c.lineWidth=2.3;c.stroke();c.beginPath();c.roundRect(-19,-77,38,14,5);c.fillStyle=C.teal;c.fill();c.strokeStyle=C.ink;c.stroke();for(i=0;i<3;i++){c.beginPath();c.moveTo(-24+i*24,-58);c.quadraticCurveTo(-18+i*24,-28,-22+i*24,-8);c.strokeStyle='rgba(43,33,24,.36)';c.lineWidth=1.5;c.stroke()}dot(c,0,-35,15,C.gold,C.ink,2);dot(c,0,-35,6,C.red,C.ink,1)}c.restore()}
  function scenes(c,w,h,t){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);c.lineCap='round';c.lineJoin='round';var tt=live.still()?0:t;
    var r=+c.canvas.dataset.scene;
    paintDesk(c);
    if(r===1){
      drawPaper(c,164,64,1048,588,11);lotusBorder(c,88,84,632,1,tt);lotusBorder(c,1192,84,632,-1,tt);
      vRoller(c,116,82,92,556);columnStrip(c,220,112,68,506,tt,C.red);columnStrip(c,1050,112,68,506,tt,C.teal);
      c.save();c.fillStyle='rgba(43,33,24,.16)';c.fillRect(163,74,920,5);c.restore();
      egyptian(c,330,566,1.08,0,false,C.teal,0.2,tt);egyptian(c,952,566,1.08,1,true,C.red,1.1,tt);
      for(var i=0;i<7;i++){dot(c,408+i*67,578,4.2,i%2?C.red:C.teal,C.ink,1);line(c,408+i*67,570,414+i*67,548,i%2?C.teal:C.red,2)}
      reedBundle(c,278,606,.54,tt,false);for(var cp=0;cp<5;cp++)inkPot(c,398+cp*58,591,.40,[C.teal,C.red,C.gold,C.teal2,C.red2][cp]);
    }else if(r===2){
      drawPaper(c,64,64,1152,592,21);lotusBorder(c,84,84,636,1,tt);lotusBorder(c,1196,84,636,-1,tt);
      var rows=[110,278,446],cols=['#8d4a2c','#1f6f78','#9a6421'],poses=[[0,0,0,0],[1,1,1,1],[2,2,2,2]];
      for(var q=0;q<3;q++){
        var y=rows[q];c.fillStyle='rgba(43,33,24,.055)';c.fillRect(500,y-4,690,158);c.strokeStyle='rgba(43,33,24,.30)';c.lineWidth=1.5;c.strokeRect(500,y-4,690,158);c.fillStyle='rgba(255,247,220,.18)';c.fillRect(506,y+2,678,6);reedBundle(c,536,y+146,.40,tt,false);inkPot(c,1142,y+142,.36,[C.teal,C.red,C.gold][q]);
        for(var j=0;j<4;j++){
          var x=590+j*154+Math.sin(tt*.45+q+j)*2.2;egyptian(c,x,y+151,.60,poses[q][j],false,cols[q],q*.7+j,tt);
          if(q===0){for(var z=0;z<5;z++){line(c,x-72+z*4,y+136,x-84+z*5,y+24,C.teal,1.8);line(c,x-74+z*4,y+112,x-78+z*5,y+37,C.gold,1)}}
          if(q===1){c.strokeStyle='rgba(43,33,24,.58)';c.lineWidth=2;c.strokeRect(x-78,y+54,12,89);for(z=0;z<5;z++)line(c,x-75,y+61+z*17,x+76,y+61+z*17,z%2?C.red:C.teal,1.3)}
          if(q===2){c.beginPath();c.ellipse(x-82,y+116,46,18,0,0,TAU);c.fillStyle='rgba(247,232,190,.7)';c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();for(z=0;z<4;z++)line(c,x-105+z*18,y+110,x-105+z*18,y+123,'rgba(43,33,24,.35)',1.2)}
        }
        for(j=0;j<3;j++){var ax=668+j*154;line(c,ax,y+144,ax+64,y+144,'rgba(181,69,44,.55)',3);poly(c,[[ax+55,y+137],[ax+68,y+144],[ax+55,y+151]],C.red,C.ink,1)}
      }
      for(var b=0;b<8;b++)dot(c,530+b*80,92,3,C.gold,C.ink,1);
    }else if(r===3){
      drawPaper(c,68,64,1144,592,31);
      for(var bi=0;bi<6;bi++)dot(c,112+bi*61,88,3.2,bi%2?C.red:C.teal,C.ink,1);
      c.save();c.fillStyle='rgba(43,33,24,.22)';c.fillRect(274,288,970,280);c.restore();
      c.save();c.beginPath();c.rect(282,292,Z*160,266);c.clip();c.fillStyle='rgba(247,232,190,.72)';c.fillRect(282,292,960,266);for(var ci=0;ci<6;ci++){
        var xx=282+ci*160,rel=ci<Z?1:0;c.fillStyle=ci%2?'rgba(211,179,119,.16)':'rgba(255,247,220,.20)';c.fillRect(xx+2,594,156,0);c.fillRect(xx,292,160,266);c.strokeStyle='rgba(43,33,24,.36)';c.lineWidth=1.5;c.beginPath();c.moveTo(xx,292);c.lineTo(xx,558);c.stroke();
        c.fillStyle=ci%2?C.teal:C.red;c.beginPath();c.roundRect(xx+12,300,136,36,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=1.8;c.stroke();drawCoil(c,xx+44,318,10,rel);drawArch(c,xx+84,320,.62,rel);drawStroke(c,xx+114,318,20,rel);
        egyptian(c,xx+79,450,.60,[0,1,2,3][ci%4],ci%2===0,ci%2?C.red:C.teal,ci*.7,tt);
        for(var g=0;g<5;g++){drawStroke(c,xx+28+g*25,498,18,rel);drawArch(c,xx+31+g*25,528,.45,rel)}
        line(c,xx+11,548,xx+148,548,'rgba(43,33,24,.46)',2);
      }c.restore();
      c.fillStyle='rgba(43,33,24,.16)';c.fillRect(282+Z*160-10,292,10,266);c.fillStyle=C.gold;c.fillRect(282+Z*160-2,298,4,254);
      vRoller(c,94,292,174,298);drawPaper(c,86,328,194,172,37);c.fillStyle='rgba(43,33,24,.26)';c.fillRect(78,562,1132,15);c.fillStyle=C.wood;c.beginPath();c.roundRect(72,566,1142,66,10);c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();for(var ti=0;ti<14;ti++)line(c,95+ti*80,578,120+ti*80,623,'rgba(43,33,24,.22)',1.2);for(var bi2=0;bi2<5;bi2++){dot(c,946+bi2*44,592,9,C.teal,C.ink,2);dot(c,946+bi2*44,592,3,C.gold)}c.strokeStyle=C.wood2;c.lineWidth=3;c.beginPath();c.moveTo(168,590);c.lineTo(243,618);c.stroke();c.beginPath();c.moveTo(166,618);c.lineTo(243,590);c.stroke();for(var at=0;at<4;at++)inkPot(c,302+at*55,616,.38,[C.teal,C.red,C.gold,C.teal2][at]);reedBundle(c,786,621,.46,tt,false);
    }else if(r===4){
      drawPaper(c,64,64,1152,592,41);lotusBorder(c,84,84,636,1,tt);lotusBorder(c,1196,84,636,-1,tt);
      paintScale(c,tt);inkPot(c,158,606,.42,C.teal);inkPot(c,220,611,.34,C.red);reedBundle(c,1118,616,.50,tt,true);
    }else if(r===5){
      drawPaper(c,64,64,1152,592,51);lotusBorder(c,84,84,636,1,tt);lotusBorder(c,1196,84,636,-1,tt);
      var bands=[{y:334,c:'rgba(31,111,120,.12)'},{y:424,c:'rgba(181,69,44,.11)'},{y:514,c:'rgba(201,150,43,.15)'}];for(var bi3=0;bi3<3;bi3++){c.fillStyle=bands[bi3].c;c.beginPath();c.roundRect(154,bands[bi3].y-35,512,72,14);c.fill();c.strokeStyle='rgba(43,33,24,.24)';c.lineWidth=1.4;c.stroke()}
      for(var gi=0;gi<9;gi++){dot(c,188+gi*54,305,2.5,'rgba(43,33,24,.34)');dot(c,188+gi*54,396,2.5,'rgba(43,33,24,.34)');dot(c,188+gi*54,487,2.5,'rgba(43,33,24,.34)')}
      var h=Math.floor(k/100),ten=Math.floor(k%100/10),one=k%10;for(var hi=0;hi<h;hi++)drawCoil(c,190+hi*54,334,22,(Math.sin(tt*1.2+hi)+1)/2);for(var ai=0;ai<ten;ai++)drawArch(c,188+ai*54,424,.70,(Math.sin(tt*1.2+ai)+1)/2);for(var si=0;si<one;si++)drawStroke(c,188+si*54,514,38,(Math.sin(tt*1.2+si)+1)/2);
      inkPot(c,318,616,.36,C.teal);inkPot(c,378,621,.30,C.red);
      c.save();c.translate(1160,620);c.rotate(-1.3);poly(c,[[-8,12],[8,12],[10,-117],[2,-130],[-7,-117]],C.wood,C.ink,2);poly(c,[[-3,-128],[10,-128],[5,-153]],C.gold,C.ink,1.6);c.restore();
    }else if(r===6){
      drawPaper(c,58,64,1164,592,61);
      drawFields(c,tt);strokeRiver(c,tt);
      var clumps=[[150,470],[310,360],[500,316],[694,276],[864,230],[1040,158],[1158,388],[280,592]];for(var pi=0;pi<clumps.length;pi++)papyrusClump(c,clumps[pi][0],clumps[pi][1],.92,pi*1.2,tt);
      var boats=[[.16,.72],[.35,.82],[.55,.72],[.72,.78],[.91,.64]];for(var b2=0;b2<boats.length;b2++){var bp=riverPoint(boats[b2][0]),bq=riverPoint(boats[b2][0]+.015),ang=Math.atan2(bq[1]-bp[1],bq[0]-bp[0]);boat(c,bp[0],bp[1]-7,boats[b2][1],ang,tt,b2*.8)}
      var fishAt=[.23,.43,.62,.78,.88];for(var fi=0;fi<fishAt.length;fi++){var fp=riverPoint(fishAt[fi]),fq=riverPoint(fishAt[fi]+.01),fa=Math.atan2(fq[1]-fp[1],fq[0]-fp[0]);fish(c,fp[0]+(fi%2?12:-12),fp[1]+(fi%2?17:-12),.52,fa,fi,tt)}
      var extraClump=[[392,474],[608,522],[1108,112],[1158,252]];for(var ep=0;ep<extraClump.length;ep++)papyrusClump(c,extraClump[ep][0],extraClump[ep][1],.68,ep+5,tt);
      var birds=[[520,320,1,0],[742,260,1,1],[904,190,1,0],[1060,104,1,1],[220,548,-1,0],[520,600,-1,1],[960,574,-1,0],[480,468,1,1],[830,580,-1,0],[1136,470,1,1]];for(var bd=0;bd<birds.length;bd++)bird(c,birds[bd][0],birds[bd][1],.9,birds[bd][2]<0,birds[bd][3],tt);
      cartouche(c,92,90,356,232);for(var mi=0;mi<PLACES.length;mi++)marker(c,PLACES[mi][0],PLACES[mi][1],mi,tt);
    }else if(r===7){
      drawPaper(c,64,64,1152,592,71);lotusBorder(c,84,84,636,1,tt);lotusBorder(c,1196,84,636,-1,tt);
      var sand=c.createLinearGradient(0,330,0,650);sand.addColorStop(0,'rgba(201,150,43,.04)');sand.addColorStop(1,'rgba(152,100,40,.28)');c.fillStyle=sand;c.fillRect(102,330,1076,318);
      c.strokeStyle='rgba(111,71,38,.24)';for(var dune=0;dune<5;dune++){c.lineWidth=2;c.beginPath();c.moveTo(104,428+dune*42);c.bezierCurveTo(360,390+dune*42,760,470+dune*42,1174,414+dune*42);c.stroke()}
      poly(c,[[1018,646],[760,422],[704,462],[952,646]],'rgba(201,150,43,.30)',C.ink,1.8);for(var rp=0;rp<8;rp++){line(c,742+rp*31,444+rp*3,987+rp*2,634+rp*2,'rgba(93,61,30,.28)',1.4)}
      var baseY=648,bw=250,bh=85,gap=4,rows2=[{n:4,col:C.gold},{n:3,col:C.teal},{n:2,col:C.red},{n:1,col:'#80552e'}];for(var row=0;row<rows2.length;row++){var nn=rows2[row].n,total=nn*bw+(nn-1)*gap,start=590-total/2,yy=baseY-(row+1)*bh-row*3;for(var t2=0;t2<nn;t2++)block(c,start+t2*(bw+gap),yy,bw,bh,rows2[row].col,row,tt)}
      for(var stake=0;stake<6;stake++){var sx2=98+stake*30;line(c,sx2,648,sx2-3,619,C.wood2,3);dot(c,sx2-3,617,3,C.red,C.ink,1);if(stake<5)line(c,sx2,623,sx2+30,623,C.gold,2)}
      for(var l=0;l<3;l++){var bx=108+l*30;line(c,bx,520,bx-4,398,C.wood2,5);line(c,bx-4,398,bx-34,360,C.teal,4);line(c,bx-4,398,bx+28,352,C.teal,4);line(c,bx-4,398,bx-2,344,C.teal,4)}
      for(var sg=0;sg<9;sg++){dot(c,1052+sg*13,576+Math.sin(sg)*8,2.3,'rgba(43,33,24,.4)')}
    }else if(r===8){
      drawPaper(c,164,72,1050,580,81);lotusBorder(c,88,84,636,1,tt);lotusBorder(c,1192,84,636,-1,tt);
      var fold=Math.sin(tt*.8)*3;c.save();c.translate(0,fold);c.fillStyle='rgba(241,226,188,.94)';c.beginPath();c.moveTo(236,366);c.quadraticCurveTo(410,318,612,346);c.lineTo(612,570);c.quadraticCurveTo(410,594,236,548);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();for(var fl=0;fl<24;fl++){var fx=250+fl*15;line(c,fx,354+Math.sin(fl*.3)*10,fx,554+Math.sin(fl*.3)*10,'rgba(111,77,39,.16)',1)}c.restore();
      hRoller(c,606,322,612,214);
      c.save();c.translate(698,430);c.rotate(Math.sin(tt*.6)*.035);softShadow(c,10,18,94,60,.30);dot(c,0,0,88,C.red,C.ink,5);dot(c,0,0,72,'#c45a38',C.red2,4);dot(c,0,0,52,'rgba(247,232,190,.22)',C.gold,3);c.strokeStyle=C.linen;c.lineWidth=4;for(var sp=0;sp<54;sp++){var a=sp/54*TAU*2.2,r2=8+sp*.22,px=Math.sin(a)*r2,py=Math.cos(a)*r2;sp?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();dot(c,0,0,8,C.gold,C.ink,2);c.restore();
      for(var stamp=0;stamp<6;stamp++){var sx=766+stamp*67;drawStroke(c,sx,390,24,(Math.sin(tt+stamp)+1)/2);drawArch(c,sx,414,.42,(Math.sin(tt+stamp)+1)/2)}
      columnStrip(c,1062,144,56,420,tt,C.red);
      for(var sp2=0;sp2<5;sp2++){dot(c,656+sp2*27,338,3.2,sp2%2?C.red:C.teal,C.ink,1);dot(c,656+sp2*27,526,3.2,sp2%2?C.teal:C.gold,C.ink,1)}
      for(var band=0;band<2;band++){var hx=862+band*214;c.save();c.strokeStyle=C.gold;c.lineWidth=7;c.beginPath();c.ellipse(hx,429,16,112,0,0,TAU);c.stroke();c.strokeStyle=C.red2;c.lineWidth=2;c.beginPath();c.ellipse(hx,429,16,112,0,0,TAU);c.stroke();line(c,hx-6,539,hx-9,584,C.gold,3);line(c,hx+7,539,hx+11,580,C.gold,3);dot(c,hx-9,587,5,C.red,C.ink,2);dot(c,hx+11,583,5,C.red,C.ink,2);c.restore()}
      inkPot(c,504,612,.40,C.teal);reedBundle(c,1036,614,.48,tt,false);
    }
  }
  live.canvas('.py-scene',function(c,w,h,t){if(w&&h)scenes(c,w,h,t)},{rest:4,fit:true});
  function redraw(n){var el=document.querySelector('.py-scene[data-scene="'+n+'"]');if(el&&el.redraw)el.redraw()}
  function openCount(v){return Math.min(6,Math.ceil(v/6*6))}
  var A=document.getElementById('pyRoller'),yr=document.getElementById('pyYear'),pct=document.getElementById('pyPct'),cnt=document.getElementById('pyCount');
  function showRoll(v){Z=clamp(Math.round(v),0,6);var p=Z/6*100;if(A){A.style.left=p+'%';A.setAttribute('aria-valuenow',Z)}if(yr)yr.textContent='ปีที่ '+Math.max(1,Z);if(pct)pct.textContent='เปิดแล้ว '+Math.round(p)+'%';if(cnt)cnt.textContent=Z+' / 6 คอลัมน์';if(live.still())redraw(3)}
  if(A)live.drag(A,{label:'เลื่อนม้วนเพื่อเปิดหกคอลัมน์',min:0,max:6,step:1,value:4,axis:'x',text:function(v){return'เปิด '+v+' จาก 6 คอลัมน์'},input:showRoll});
  var minus=document.getElementById('pyMinus'),plus=document.getElementById('pyPlus'),val=document.getElementById('pyVal'),formula=document.getElementById('pyFormula');
  function showNumber(n){k=clamp(Math.round(n),0,999);var h=Math.floor(k/100),ten=Math.floor(k%100/10),one=k%10;if(val)val.textContent=String(k);if(formula)formula.textContent=h+' × 100 + '+ten+' × 10 + '+one+' × 1 = '+k;if(live.still())redraw(5)}
  if(minus)minus.addEventListener('click',function(){showNumber(k-1)});if(plus)plus.addEventListener('click',function(){showNumber(k+1)});
  var step=document.querySelector('.py-stepper');if(step){live.keep(step);step.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowDown'){showNumber(k-1);e.preventDefault()}else if(e.key==='ArrowRight'||e.key==='ArrowUp'){showNumber(k+1);e.preventDefault()}})}
  showRoll(4);showNumber(247);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){document.querySelectorAll('.py-scene').forEach(function(e){if(e.redraw)e.redraw()})});
})();`,
};
