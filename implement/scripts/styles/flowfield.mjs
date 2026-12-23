// Flow Field: one ivory paper plane filled with layered ink streamlines.
// Text sits in a moving calm island; the field bends around it and changes behavior by slide.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const id = "flowfield", S = `[data-style="${id}"]`;
const BG = "#faf7f2", INK = "#101014", BLUE = "#3b5bff", ORANGE = "#ff5c39", GREEN = "#19b88a", MUTED = "#555b63";
const BLUE_TEXT = "#2e4fe9", ORANGE_TEXT = "#c9361d";
const N = 8;
const mark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 19c7-11 13 7 26-6M3 13c7-11 13 7 26-6M4 25c7-9 13 4 24-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="24" cy="19" r="2.4" fill="currentColor"/></svg>`;
const s = (n, section, body) => slide({
  cls: `ff ff-s${n}`, mark, brand: "TIDEWELL AI", section,
  foot: "เรื่องเล่าตัวอย่าง · ข้อมูลสมมติทั้งหมด", n, total: N,
  back: `<canvas class="ff-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Flow Field", category: "tech", register: "corporate", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap",
  icons: [["wave-sine", "regular"]],
  routing: {
    useWhen: "นำเสนอผลิตภัณฑ์ข้อมูล ระบบตัดสินใจ หรือเรื่องกลยุทธ์ที่ต้องทำให้เส้นทางและทางเลือกมองเห็นได้ในภาพเดียว",
    fonts: "Instrument Serif EN · Anuphan TH / Instrument Sans EN",
    grammar: "กระดาษงาช้างกับสนามเส้นหมึกที่ไหลต่อเนื่อง พื้นที่ข้อความเป็นหินที่สนามเว้นรอบและย้ายตำแหน่งทุกหน้า จุดสีฟ้า ส้ม และเขียวบอกเป้าหมาย การกรอง และการส่งต่อ",
    avoid: "งานขายแบบเร่งปิดการขาย ตารางการเงินหนาแน่น และเนื้อหาที่ต้องใช้ภาพถ่ายสินค้าจริง"
  },
  css: shellCss(id, { a1: BLUE, a2: ORANGE, a3: GREEN, bg0: BG, bg1: "#f0ebe2", ink: INK, muted: MUTED, line: "rgba(16,16,20,.2)", soft: "#e9e3d8" },
    { display: '"Instrument Serif","Anuphan",serif', stage: 660, sans: '"Instrument Sans","Anuphan","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG}}
${S} .ff-sheet{position:absolute;inset:0;width:1280px;height:720px;display:block;background:${BG}}
${S} :is(h1,h2,h3){font-family:"Anuphan","Instrument Sans",sans-serif;font-weight:500;letter-spacing:-.025em}
${S} h2{font-size:52px;line-height:1.34;letter-spacing:-.035em}
${S} h1{font-size:94px;line-height:1.34;letter-spacing:-.04em}
${S} p{font-size:18px;line-height:1.6;color:#40464e}
${S} .ff-lead{font-size:20px;line-height:1.58;color:#343a42}
${S} .ff-kicker{display:inline-block;font:600 14px/1.4 "Instrument Sans","Anuphan",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:${BLUE_TEXT};margin-bottom:18px;padding:4px 30px 4px 0;background:linear-gradient(90deg,rgba(250,247,242,.97),rgba(250,247,242,.9) 78%,rgba(250,247,242,0))}
${S} .ff-copy{max-width:560px;margin-top:16px}
${S} .ff-serif{font-family:"Instrument Serif",serif;font-weight:400;line-height:.84;letter-spacing:-.045em}
${S} .ff-serif em{font-weight:400;color:${BLUE}}
${S} .ff-cover h1{font-size:196px;line-height:.92;margin:0;white-space:nowrap}
${S} .ff-cover h1 span{display:inline;line-height:inherit}
${S} .ff-cover h1 em{font-family:"Instrument Serif",serif;font-weight:400;color:${BLUE}}
${S} .ff-cover .ff-tag{font:500 64px/1.34 "Anuphan",sans-serif;letter-spacing:-.03em;color:${INK};margin-top:24px}
${S} .ff-tag{font:500 40px/1.34 "Anuphan",sans-serif;letter-spacing:-.025em;color:${INK};margin-top:24px}
${S} .ff-head h2{margin-bottom:14px}
${S} .content *{text-shadow:0 0 2px ${BG},0 0 10px ${BG},0 0 20px rgba(250,247,242,.96)}
${S} :is(.ff-goals button,.ff-tribs button) *{text-shadow:none}
html${S}${S} .header{left:48px;top:26px;padding:7px 38px 10px 0;background:linear-gradient(90deg,rgba(250,247,242,.97),rgba(250,247,242,.88) 68%,rgba(250,247,242,0))}
html${S}${S} .header :is(strong,span){text-shadow:0 0 2px ${BG},0 0 10px ${BG},0 0 20px ${BG}}
${S} .header .mark{width:31px;height:31px;color:${BLUE}}
${S} .brand{gap:12px}
${S} .brand-text strong{font:600 14px/1.35 "Instrument Sans","Anuphan",sans-serif;letter-spacing:.06em;color:${INK}}
${S} .brand-text span{font:400 13px/1.35 "Anuphan",sans-serif;color:${MUTED}}
html${S}${S} .footer{right:38px;color:#454b53;font:500 13px/1.35 "Instrument Sans","Anuphan",sans-serif;gap:22px;text-shadow:0 0 8px ${BG},0 0 18px ${BG}}
@keyframes ffIn{from{opacity:0;transform:translateX(-26px) skewX(-2deg);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ffIn;animation-duration:.86s;animation-timing-function:cubic-bezier(.2,.8,.2,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:ffIn;animation-duration:.78s;animation-timing-function:cubic-bezier(.2,.8,.2,1);animation-fill-mode:both}
${S} .ff-s1 .ff-cover{left:64px;top:108px;width:742px}
${S} .ff-s2 .ff-head{left:760px;top:66px;width:462px}
${S} .ff-stages{display:flex;align-items:center;gap:18px;font:500 20px/1.4 "Anuphan",sans-serif;color:${INK};white-space:nowrap}
${S} .ff-s2 .ff-stages{left:56px;top:544px;width:650px}
${S} .ff-stages i{font-style:normal;color:${ORANGE_TEXT};font-size:24px}
${S} .ff-s3 .ff-head{left:56px;top:72px;width:570px}
${S} .ff-s3 .ff-head p{max-width:450px}
${S} .ff-metrics{display:grid;gap:6px}
${S} .ff-s3 .ff-metrics{left:894px;top:72px;width:318px}
${S} .ff-metrics div{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:8px 0 7px;border-top:1px solid rgba(16,16,20,.24)}
${S} .ff-metrics span{font-size:14px;color:${MUTED};white-space:nowrap}
${S} .ff-metrics b{font:500 34px/1.2 "Instrument Sans","Anuphan",sans-serif;letter-spacing:-.04em;color:${INK};white-space:nowrap}
${S} .ff-goals{display:flex;align-items:center;gap:12px}
${S} .ff-s3 .ff-goals{left:56px;top:448px;width:590px}
${S} .ff-goals button{position:relative;min-width:148px;min-height:56px;padding:0 24px 0 42px;border:1.5px solid rgba(16,16,20,.46);border-radius:999px;background:rgba(250,247,242,.9);color:${INK};font:600 17px/1 "Anuphan",sans-serif;cursor:pointer;text-shadow:none;transition:background .2s,color .2s,border-color .2s,transform .2s}
${S} .ff-goals button::before{content:"";position:absolute;left:18px;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:${BLUE};box-shadow:0 0 0 4px rgba(59,91,255,.12)}
${S} .ff-goals button:nth-child(2)::before{background:${GREEN};box-shadow:0 0 0 4px rgba(25,184,138,.12)}
${S} .ff-goals button:nth-child(3)::before{background:${ORANGE};box-shadow:0 0 0 4px rgba(255,92,57,.14)}
${S} .ff-goals button[aria-pressed=true]{background:${INK};color:${BG};border-color:${INK};transform:translateY(-2px)}
${S} :is(.ff-goals button,.ff-tribs button):focus-visible{outline:3px solid ${BLUE};outline-offset:4px}
${S} .ff-say3{left:56px;top:524px;width:560px;font-size:18px;line-height:1.5;color:${INK}}
${S} .ff-s4 .ff-head{left:56px;top:394px;width:510px}
${S} .ff-s4 .ff-head h2{font-size:48px}
${S} .ff-threshold{left:576px;top:70px;width:136px;text-align:center}
${S} .ff-threshold b{display:block;font:500 64px/1 "Instrument Sans",sans-serif;letter-spacing:-.06em;color:${ORANGE_TEXT}}
${S} .ff-threshold span{display:block;margin-top:7px;font-size:14px;letter-spacing:.04em;color:${MUTED}}
${S} .ff-sig{position:absolute;font:600 14px/1.3 "Instrument Sans","Anuphan",sans-serif;letter-spacing:.1em;color:${MUTED}}
${S} .ff-sig.a{left:56px;top:118px}
${S} .ff-sig.b{right:56px;top:548px;width:170px;text-align:right}
${S} .ff-s5 .ff-head{left:56px;top:118px;width:330px}
${S} .ff-s5 .ff-head h2{font-size:48px}
${S} .ff-col{position:absolute;top:584px;width:90px;text-align:center;font:500 16px/1.35 "Anuphan",sans-serif;color:${INK}}
${S} .ff-col.c1{left:412px}${S} .ff-col.c2{left:590px}${S} .ff-col.c3{left:768px}${S} .ff-col.c4{left:946px}${S} .ff-col.c5{left:1124px}
${S} .ff-s6 .ff-head{left:56px;top:82px;width:444px}
${S} .ff-s6 .ff-head h2{font-size:48px}
${S} .ff-s6 .ff-head p{width:390px}
${S} .ff-riverlabel{position:absolute;font:600 18px/1.35 "Anuphan",sans-serif;color:${INK}}
${S} .ff-riverlabel.before{left:458px;top:278px}${S} .ff-riverlabel.after{left:458px;top:578px}
${S} .ff-say6{left:56px;top:416px;width:424px;font-size:19px;line-height:1.52;color:${INK}}
${S} .ff-tribs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
${S} .ff-s6 .ff-tribs{left:692px;top:400px;width:532px}
${S} .ff-tribs button{min-height:60px;padding:8px 10px;border:1.5px solid rgba(16,16,20,.3);border-radius:14px;background:rgba(250,247,242,.93);color:${INK};text-align:left;cursor:pointer;text-shadow:none;transition:background .2s,border-color .2s,transform .2s}
${S} .ff-tribs button span{display:block;font:500 14px/1.25 "Anuphan",sans-serif;color:${MUTED}}
${S} .ff-tribs button b{display:block;font:600 19px/1.3 "Instrument Sans","Anuphan",sans-serif;letter-spacing:-.02em}
${S} .ff-tribs button[aria-pressed=true]{border-color:${ORANGE};background:#fffaf4;transform:translateY(-3px);box-shadow:0 5px 16px rgba(255,92,57,.16)}
${S} .ff-s7 .ff-head{left:56px;top:82px;width:480px}
${S} .ff-s7 .ff-head h2{font-size:48px}
${S} .ff-s7 .ff-rule{position:absolute;width:228px;font-size:17px;line-height:1.48;color:${INK}}
${S} .ff-s7 .ff-rule b{display:block;font:500 27px/1 "Instrument Sans",sans-serif;letter-spacing:-.03em;color:${ORANGE_TEXT};margin-bottom:7px}
${S} .ff-s7 .ff-rule.r1{left:132px;top:506px}${S} .ff-s7 .ff-rule.r2{left:414px;top:506px}${S} .ff-s7 .ff-rule.r3{left:696px;top:506px}${S} .ff-s7 .ff-rule.r4{left:994px;top:506px;width:190px}
${S} .ff-s8 .ff-head{left:56px;top:140px;width:632px}
${S} .ff-s8 h1{font-size:88px;line-height:1.34;margin-bottom:16px}
${S} .ff-s8 .ff-head p{width:480px}
@media(max-width:720px){
  ${S} .ff-sheet{position:relative;width:100%;height:280px;order:0}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:50px}${S} h2{font-size:34px}
  ${S} .ff-s1 .ff-cover{position:relative;top:auto;left:auto;width:auto!important}
  ${S} .ff-cover h1{font-size:58px;line-height:.95;white-space:normal}
  ${S} .ff-cover .ff-tag{font-size:32px;line-height:1.34;margin-top:14px}
  ${S} .ff-s2 .ff-head,${S} .ff-s3 .ff-head,${S} .ff-s4 .ff-head,${S} .ff-s5 .ff-head,${S} .ff-s6 .ff-head,${S} .ff-s7 .ff-head,${S} .ff-s8 .ff-head{position:relative!important;top:auto!important;left:auto!important;right:auto!important;width:auto!important;text-align:left!important}
  ${S} .ff-s6 .ff-head p{width:auto}
  ${S} .ff-s8 h1{font-size:42px;line-height:1.34}
  ${S} .ff-s8 .ff-head p{width:auto}
  ${S} .ff-stages{position:relative!important;left:auto!important;top:auto!important;flex-wrap:wrap;gap:8px 12px;white-space:normal}
  ${S} .ff-metrics{position:relative!important;left:auto!important;top:auto!important;width:auto!important}
  ${S} .ff-metrics div{padding:6px 0}
  ${S} .ff-metrics b{font-size:26px}
  ${S} .ff-goals{position:relative!important;left:auto!important;top:auto!important;width:auto!important;display:grid;grid-template-columns:1fr;gap:8px}
  ${S} .ff-goals button{width:100%;min-height:50px}
  ${S} .ff-say3,${S} .ff-say6{position:relative!important;left:auto!important;top:auto!important;width:auto!important}
  ${S} .ff-threshold{position:relative!important;left:auto!important;top:auto!important;width:auto!important;text-align:left}
  ${S} .ff-threshold b{font-size:46px}
  ${S} .ff-sig,${S} .ff-riverlabel{position:relative!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;text-align:left!important;margin:0}
  ${S} .ff-col{position:relative!important;left:auto!important;top:auto!important;width:auto!important;text-align:left;font-size:15px}
  ${S} .ff-tribs{position:relative!important;left:auto!important;top:auto!important;width:auto!important;grid-template-columns:1fr 1fr}
  ${S} .ff-tribs button{min-height:58px}
  ${S} .ff-s7 .ff-rule{position:relative!important;left:auto!important;top:auto!important;width:auto!important;margin:0}
  ${S} .ff-s7 .ff-rule b{display:inline;margin-right:10px}
  ${S} .ff-s7 .ff-rule span{display:inline}
}
`,
  slides: [
    s(1, "สนามข้อมูล", `<div class="ff-cover"><div class="ff-kicker">TIDEWELL AI · FIELD NOTES 01</div><h1 class="ff-serif" data-words>Flow Field</h1><h2 class="ff-tag" data-words>เส้นข้อมูล<br>ที่โค้งตามเป้าหมาย</h2><p class="ff-copy ff-lead" data-animate>ทุกข้อมูลเริ่มเป็นเพียงกระแสหนึ่ง แล้วค่อยแยกทางเมื่อเรากำหนดสิ่งที่จะให้มันไปถึง</p></div>`),
    s(2, "หนึ่งเป็นสาม", `<div class="ff-head"><h2 data-words>กระแสเดียว<br>แยกเป็นสามทาง</h2><p data-animate>ข้อมูลเข้าหนึ่งท่อ ผ่านแบบจำลอง แล้วแตกเป็นคำตอบที่มีจุดประสงค์ต่างกัน</p></div><p class="ff-stages" data-animate><b>ข้อมูลเข้า</b><i>→</i><b>แบบจำลอง</b><i>→</i><b>คำตอบ</b></p>`),
    s(3, "บังคับทิศ", `<div class="ff-head"><h2 data-words>เป้าหมายเปลี่ยน<br>เส้นทางก็เปลี่ยน</h2><p data-animate>สนามปรับให้ไหลเข้าจุดที่เลือก ความแม่นยำ ต้นทุน และเวลาจึงขยับด้วยกัน</p></div><div class="ff-metrics" data-animate><div><span>ความแม่นยำ</span><b id="ffAcc">98.2%</b></div><div><span>ต้นทุนต่อรอบ</span><b id="ffCost">1.12 ล้านบาท</b></div><div><span>เวลาที่ใช้</span><b id="ffTime">15.4 ชั่วโมง</b></div></div><div class="ff-goals" id="ffGoals" role="group" aria-label="เลือกเป้าหมายของสนาม"><button type="button" aria-label="เป้าหมายรวดเร็ว">รวดเร็ว</button><button type="button" aria-label="เป้าหมายประหยัด">ประหยัด</button><button type="button" aria-label="เป้าหมายแม่นยำ">แม่นยำ</button></div><p class="ff-say3" id="ffSay" aria-live="polite">เลือกความแม่นยำ: แลกเวลากับต้นทุนเพื่อลดข้อผิดพลาด</p>`),
    s(4, "เกณฑ์สัญญาณ", `<p class="ff-sig a">สัญญาณดิบ</p><div class="ff-threshold"><b>0.72</b><span>เกณฑ์ตัดสิน</span></div><div class="ff-head"><h2 data-words>ตัดเสียงรบกวน<br>ก่อนผ่านเกณฑ์</h2><p data-animate>ซ้ายยังกระจายผิดทิศ ขวาถูกจัดให้ขนานกัน เส้นสีส้มคือจุดที่สัญญาณเริ่มเชื่อถือได้</p></div><p class="ff-sig b">เส้นทางที่ผ่านการกรอง</p>`),
    s(5, "ชั้นเครือข่าย", `<div class="ff-head"><h2 data-words>หนึ่งคำตอบ<br>ซ่อนในห้าชั้น</h2><p data-animate>แต่ละชั้นกรองข้อมูลคนละแบบ ก่อนส่งต่อเพียงความหมายที่พอใช้</p></div><p class="ff-col c1">นำเข้า</p><p class="ff-col c2">จับบริบท</p><p class="ff-col c3">กลั่นกรอง</p><p class="ff-col c4">ชั่งน้ำหนัก</p><p class="ff-col c5">ส่งต่อ</p>`),
    s(6, "คลี่วันทำงาน", `<div class="ff-head"><h2 data-words>วันทำงาน<br>สองกระแสต่างกัน</h2><p data-animate>ก่อนเที่ยง งานแตกเป็นสายเล็กจำนวนมาก หลังจัดเส้นทาง งานจึงไหลในท่อเดียวที่กว้างพอดี</p></div><p class="ff-riverlabel before">ก่อน</p><p class="ff-riverlabel after">หลัง</p><p class="ff-say6" id="ffTribSay" aria-live="polite">ประชุม 32% ของการขัดจังหวะ · 46 นาทีต่อวัน</p><div class="ff-tribs" id="ffTribs" role="group" aria-label="สายย่อยของการขัดจังหวะ"><button type="button" aria-label="สายประชุม"><span>ประชุม</span><b>32%</b></button><button type="button" aria-label="สายแชต"><span>แชต</span><b>27%</b></button><button type="button" aria-label="สายเอกสาร"><span>เอกสาร</span><b>23%</b></button><button type="button" aria-label="สายอนุมัติ"><span>อนุมัติ</span><b>18%</b></button></div>`),
    s(7, "เส้นกันชน", `<div class="ff-head"><h2 data-words>สี่แนวป้องกัน<br>สองเส้นแข็ง</h2><p data-animate>เส้นทุกเส้นผ่านช่องแคบนี้ได้ แต่ต้องไม่ล้ำข้อกำหนดสี่ข้อ</p></div><p class="ff-rule r1" data-animate><b>01</b><span>ไม่เก็บข้อมูลดิบ</span></p><p class="ff-rule r2" data-animate><b>02</b><span>ตรวจที่มาทุกครั้ง</span></p><p class="ff-rule r3" data-animate><b>03</b><span>หยุดเมื่อมั่นใจต่ำ</span></p><p class="ff-rule r4" data-animate><b>04</b><span>เก็บร่องรอยการตัดสิน</span></p>`),
    s(8, "จุดเดียว", `<div class="ff-head"><h1 data-words>ทุกเส้นทาง<br>มาบรรจบที่เดียว</h1><p class="ff-lead" data-animate>เมื่อเป้าหมายชัด สนามที่เคยกระจัดกระจายก็เหลือเพียงจุดที่ทุกอย่างไหลไปถึง</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const R={goal:2,trib:0,p:{x:0,y:0,on:false}};
  const C={bg:'#faf7f2',ink:'#101014',blue:'#3b5bff',orange:'#ff5c39',green:'#19b88a',mute:'#6d7178'};
  const rr=(i,k)=>{const v=Math.sin((i+1)*12.9898+(k+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
  function paper(c,w,h,lx=.27,ly=.22){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);
    c.clearRect(0,0,w,h);c.fillStyle=C.bg;c.fillRect(0,0,w,h);
    let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fffdf8');g.addColorStop(.48,C.bg);g.addColorStop(1,'#f1eadf');c.fillStyle=g;c.fillRect(0,0,w,h);
    g=c.createRadialGradient(lx*w,ly*h,0,lx*w,ly*h,w*.72);g.addColorStop(0,'rgba(255,255,252,.82)');g.addColorStop(.42,'rgba(255,253,248,.15)');g.addColorStop(1,'rgba(208,196,177,.18)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.lineCap='round';
    for(let i=0;i<86;i++){const x=rr(i,1)*w,y=rr(i,2)*h,a=rr(i,3)*6.283,l=1+rr(i,4)*6.5;c.strokeStyle='rgba(44,39,32,'+(.025+rr(i,5)*.045)+')';c.lineWidth=.45+rr(i,6)*.55;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
    for(let i=0;i<54;i++){c.fillStyle='rgba(62,52,41,'+(.025+rr(i,8)*.05)+')';c.beginPath();c.arc(rr(i,7)*w,rr(i,9)*h,.45+rr(i,10)*1.1,0,7);c.fill()}
  }
  function footerFade(c,w,h){
    let g=c.createLinearGradient(0,h*.86,0,h);g.addColorStop(0,'rgba(250,247,242,0)');g.addColorStop(.62,'rgba(250,247,242,.72)');g.addColorStop(1,'rgba(250,247,242,.98)');c.fillStyle=g;c.fillRect(0,h*.86,w,h*.14);
  }
  function halo(c,w,h,o){
    const x=o.cx*w,y=o.cy*h,rx=o.rx*w,ry=o.ry*h;
    c.save();c.translate(x+rx*.045,y+ry*.1);c.scale(rx,ry);let g=c.createRadialGradient(.04,.02,0,.04,.02,1.15);g.addColorStop(0,'rgba(90,78,62,.105)');g.addColorStop(.56,'rgba(90,78,62,.045)');g.addColorStop(1,'rgba(90,78,62,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1.15,0,7);c.fill();c.restore();
    c.save();c.translate(x,y);c.scale(rx,ry);g=c.createRadialGradient(-.22,-.26,0,0,0,1.12);g.addColorStop(0,'#fffdf8');g.addColorStop(.58,'rgba(250,247,242,.99)');g.addColorStop(.82,'rgba(250,247,242,.94)');g.addColorStop(1,'rgba(250,247,242,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1.12,0,7);c.fill();c.restore();
  }
  function bend(x,y,obs,seed){
    for(let k=0;k<obs.length;k++){
      const o=obs[k],dx=(x-o.cx)/o.rx;if(Math.abs(dx)>=1.08)continue;
      const b=Math.pow(1-dx*dx,2),top=y<o.cy*h,bottom=y>o.cy*h,side=top?-1:(bottom?1:((seed&1)?1:-1));
      const target=o.cy*h+side*o.ry*h*1.16,reach=clamp(Math.abs(target-y)/(o.ry*h*.55));y+=(target-y)*b*(.42+.58*reach);
    }
    return y;
  }
  function addPath(batch,pts,col,lw,a){
    if(!pts.length)return;
    const aa=Math.round(clamp(a,0,1)*12)/12,ww=Math.max(.45,Math.round(lw*2)/2),key=col+'|'+aa+'|'+ww;
    let b=batch.get(key);if(!b){b={p:new Path2D(),col:col,a:aa,w:ww};batch.set(key,b)}
    b.p.moveTo(pts[0][0],pts[0][1]);if(pts.length>2){for(let i=1;i<pts.length-1;i++){const nx=(pts[i][0]+pts[i+1][0])*.5,ny=(pts[i][1]+pts[i+1][1])*.5;b.p.quadraticCurveTo(pts[i][0],pts[i][1],nx,ny)}b.p.lineTo(pts[pts.length-1][0],pts[pts.length-1][1])}else if(pts.length===2)b.p.lineTo(pts[1][0],pts[1][1]);
  }
  function flush(c,batch){for(const b of batch.values()){c.strokeStyle=b.col;c.globalAlpha=b.a;c.lineWidth=b.w;c.stroke(b.p)}c.globalAlpha=1}
  function drops(c,w,h,t,n){
    for(let i=0;i<n;i++){
      const x=rr(i,31)*w,y=rr(i,32)*h,r=.5+rr(i,33)*1.7,p=rr(i,34)*6.283;
      c.globalAlpha=.13+rr(i,35)*.22;c.fillStyle=i%7?C.ink:(i%2?C.blue:C.orange);c.beginPath();c.arc(x+Math.sin(p+t*.16)*2,y,r,0,7);c.fill();
    }
    c.globalAlpha=1;
  }
  function field(c,w,h,t,mode,obs=[]){
    const batch=new Map(),farBatch=new Map();
    const N=mode==='split'?310:(mode==='noise'?300:(mode==='wrap'?340:(mode==='steer'?270:(mode==='rails'?430:(mode==='curtains'?360:(mode==='converge'?300:370))))));
    for(let i=0;i<N;i++){
      const u=(i+.5)/N,rr1=rr(i,21),rr2=rr(i,22),rr3=rr(i,23),rr4=rr(i,24);
      let col=C.ink,lw=.55+rr1*.95,alpha=.16+rr2*.4,pts=[],far=null;
      if(i%24===0){col=C.blue;alpha=.28+rr2*.28}
      else if(i%29===0){col=C.orange;alpha=.26+rr2*.28}
      else if(i%31===0){col=C.green;alpha=.24+rr2*.26}
      if(i%17===0){lw=1.15+rr1*1.3;alpha+=.18}
      if(mode==='split'){
        const split=smooth((u*0+.42)*(0) + 0);
        const K=12;let pts2=[];
        for(let j=0;j<=K;j++){
          const q=j/K,x=-.03*w+q*1.06*w,k=smooth((x/w-.22)/.26),lane=i%3;
          const sy=(.52+(u-.5)*.23)*h,ty=([.34,.54,.70][lane]+(u-.5)*.075)*h;
          let y=sy*(1-k)+ty*k+Math.sin(x/w*12+u*22+t*(.25+rr3*.18)+rr4*6)*h*(.013+.026*k)*Math.sin(q*3.14);
          y=bend(x,y,obs,i);pts2.push([x,y]);
        }
        pts=pts2;if(i%3===0)col=C.blue;else if(i%3===1)col=C.orange;else col=C.green;alpha=.2+rr2*.25;
      } else if(mode==='steer'){
        const gy=[.42,.57,.72][R.goal]+(u-.5)*.085;const K=10;
        for(let j=0;j<=K;j++){
          const q=j/K,x=-.03*w+q*1.06*w,k=smooth((x/w-.15)/.6),sy=(-.02+u*1.04)*h;
          let y=sy*(1-k)+gy*h*k+Math.sin(x/w*9+u*19+t*(.2+rr3*.15)+rr4*6)*h*(.022+.018*k)*Math.sin(q*3.14);
          if(R.p.on){const px=x-R.p.x,g=Math.exp(-Math.pow(px/(w*.18),2));y+=(R.p.y-y)*g*.5}
          y=bend(x,y,obs,i);pts.push([x,y]);
        }
        if([0,1,2].includes(R.goal)){const gc=[C.blue,C.green,C.orange][R.goal];if(i%5===0)col=gc;else if(i%7===0)col=C.ink;lw+=.1}
      } else if(mode==='noise'){
        const tx=w*.5,K=12;
        for(let j=0;j<=K;j++){
          const q=j/K,x=-.03*w+q*1.06*w,k=smooth((x-tx)/(w*.13));
          const chaos=Math.sin(x*.024+u*17+rr3*6+t*(.3+rr4*.2))*.55+Math.sin(x*.043+u*8-t*.24+rr4*4)*.31+Math.sin(x*.011+u*31+t*.11)*.22;
          const cy=((.1+u*.79)*h)+Math.sin(x/w*5+u*11+t*.15)*h*.008;
          let y=((.52+(u-.5)*.86)*h+chaos*h*.13)*(1-k)+cy*k;y=bend(x,y,obs,i);pts.push([x,y]);
        }
        if(i%11===0)col=C.ink;alpha=.2+rr2*.38;
      } else if(mode==='curtains'){
        const coln=i%5,u2=((i-coln)/5+.5)/Math.ceil(N/5),cx=[.36,.50,.64,.78,.92][coln]*w;
        const wd=[.061,.073,.064,.056,.045][coln]*w,K=12;
        for(let j=0;j<=K;j++){
          const q=j/K,y=-.03*h+q*1.06*h;
          const x=cx+(u2-.5)*wd+Math.sin(y/h*7.2+u2*5.4+t*(.22+rr3*.12)+coln*.8)*w*(.004+.012*u2)+Math.sin(y/h*15-u2*3-t*.14)*w*.0034;
          pts.push([x,y]);
        }
        if(coln===0&&i%9===0)col=C.blue;else if(coln===2&&i%8===0)col=C.orange;else if(coln===4&&i%7===0)col=C.green;alpha=.16+rr2*.33;
      } else if(mode==='rivers'){
        const channel=i%4;const isTrib=i>=N-96;
        if(isTrib){
          const ti=(i-(N-96))%4,tj=Math.floor((i-(N-96))/4),cx=[.59,.70,.81,.92][ti]*w;
          const y0=.52*h,y1=.76*h,K=10;
          for(let j=0;j<=K;j++){
            const q=j/K,y=y0+(y1-y0)*q;
            const x=cx+Math.sin(q*3.14)*w*(.018*Math.sin(ti*1.7+rr3*3)+.012)+ (rr4-.5)*w*.024*Math.sin(q*3.14);
            pts.push([x,y]);
          }
          if(ti===R.trib){col=[C.blue,C.orange,C.green,C.ink][ti];alpha=.46+rr2*.24;lw=1+rr1*.8}else{col=C.mute;alpha=.14+rr2*.22;lw=.55+rr1*.6}
        } else {
          const low=i%3===0,K=12,yc=low?.76:.52,wd=low?.05:.16;
          for(let j=0;j<=K;j++){
            const q=j/K,x=-.03*w+q*1.06*w;
            const y=yc*h+(u-.5)*wd*h+Math.sin(x/w*(low?6.4:11.5)+u*18+t*(.22+rr3*.3)+rr4*6)*h*(low?.006:.025)*Math.sin(q*3.14);
            pts.push([x,bend(x,y,obs,i)]);
          }
          if(low){col=i%13===0?C.green:C.ink;alpha=.2+rr2*.33}else{col=i%15===0?C.blue:(i%23===0?C.orange:C.ink);alpha=.15+rr2*.33}
        }
      } else if(mode==='rails'){
        const K=12;
        for(let j=0;j<=K;j++){
          const q=j/K,x=-.04*w+q*1.08*w;
          const top=.47*h-.10*h*(x/w),bot=.71*h-.10*h*(x/w),u2=u;
          const y=top+h*.016+u2*(bot-top-h*.032)+Math.sin(x/w*9+u*22+t*(.2+rr3*.17)+rr4*6)*h*(.009+rr4*.01)*Math.sin(Math.PI*u2);
          pts.push([x,y]);
        }
        if(i%14===0)col=C.blue;else if(i%23===0)col=C.orange;else if(i%29===0)col=C.green;alpha=.16+rr2*.36;
      } else if(mode==='converge'){
        const P=[.79*w,.44*h],side=i%5,q=i/N;
        let A=[],B=[],D=[];const off=(rr1-.5)*.12;
        if(side===0){A=[q*w,-.04*h];B=[q*w*.55+off*w,.08*h];D=[.57*w+h*.08*off,.19*h]}
        else if(side===1){A=[q*w,1.04*h];B=[q*w*.55+off*w,.89*h];D=[.57*w+h*.08*off,.72*h]}
        else if(side===2){A=[1.05*w,(.05+q*.9)*h];B=[.96*w,(.18+q*.6)*h];D=[.87*w,(.32+q*.25)*h]}
        else if(side===3){A=[-.04*w,(.02+q*.46)*h];B=[.18*w,.05*h];D=[.54*w,(.14+q*.08)*h]}
        else{A=[-.04*w,(.52+q*.46)*h];B=[.18*w,.95*h];D=[.54*w,(.79-q*.08)*h]}
        const E=[P[0],P[1]],K=9;
        for(let j=0;j<=K;j++){
          const v=j/K,z=1-v,u1=z*z*z,u2=3*z*z*v,u3=3*z*v*v,u4=v*v*v;
          const dx=3*z*z*(B[0]-A[0])+6*z*v*(D[0]-B[0])+3*v*v*(E[0]-D[0]);
          const dy=3*z*z*(B[1]-A[1])+6*z*v*(D[1]-B[1])+3*v*v*(E[1]-D[1]);
          const len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
          const wob=Math.sin(v*10+u*19+t*(.2+rr3*.12)+rr4*6)*h*(.006+rr4*.02)*Math.sin(Math.PI*v)*(1-v*.72);
          const x=u1*A[0]+u2*B[0]+u3*D[0]+u4*E[0]+nx*wob,y=u1*A[1]+u2*B[1]+u3*D[1]+u4*E[1]+ny*wob;
          pts.push([x,y]);
        }
        if(side===2)col=C.blue;else if(side===4&&i%2===0)col=C.orange;else if(i%17===0)col=C.green;alpha=.15+rr2*.34;
      } else {
        const K=12,amp=h*(.017+rr3*.027);
        for(let j=0;j<=K;j++){
          const q=j/K,x=-.03*w+q*1.06*w,fade=Math.min(1,q*5,(1-q)*5);
          let y=(-.05+u*1.1)*h+Math.sin(x/w*6.4+u*5.6+t*(.2+rr3*.18)+rr4*6)*amp*fade+Math.sin(x/w*13.2-u*8-t*.12)*amp*.34*fade;
          y=bend(x,y,obs,i);pts.push([x,y]);
        }
        if(i%19===0)col=C.blue;else if(i%27===0)col=C.orange;else if(i%31===0)col=C.green;
      }
      addPath(batch,pts,col,lw,alpha);
    }
    const farN=mode==='split'?62:(mode==='noise'?60:(mode==='wrap'?70:(mode==='steer'?56:(mode==='rails'?64:(mode==='converge'?54:78)))));
    for(let i=0;i<farN;i++){
      const u=(i+.5)/farN,col=[C.blue,C.orange,C.green][i%3],pts=[],K=10;
      if(mode==='curtains'){
        const coln=i%5,cx=[.36,.50,.64,.78,.92][coln]*w,wd=[.09,.11,.09,.08,.065][coln]*w;
        for(let j=0;j<=K;j++){const q=j/K,y=-.04*h+q*1.08*h;pts.push([cx+(u-.5)*wd+Math.sin(y/h*5+u*7+t*.14+coln)*w*.012,y])}
      } else if(mode==='rails'){
        for(let j=0;j<=K;j++){const q=j/K,x=-.04*w+q*1.08*w,top=.47*h-.10*h*(x/w),bot=.71*h-.10*h*(x/w);pts.push([x,top+(.08+.84*u)*(bot-top)+Math.sin(x/w*5+u*7+t*.13)*h*.01*Math.sin(Math.PI*u)])}
      } else {
        for(let j=0;j<=K;j++){const q=j/K,x=-.03*w+q*1.06*w;let y=(-.02+u*1.04)*h+Math.sin(x/w*4.8+u*4+t*.13+i)*h*(.025+u*.02);if(mode==='steer'){const k=smooth((x/w-.12)/.62),gy=[.42,.57,.72][R.goal]*h;y=y*(1-k)+gy*k}if(mode!=='split')y=bend(x,y,obs,i);pts.push([x,y])}
      }
      addPath(farBatch,pts,col,2.5+u*5,.035+.035*u);
    }
    flush(c,farBatch);flush(c,batch);
  }
  function targets(c,w,h,t){
    const ys=[.42,.57,.72],x=.8*w;
    for(let i=0;i<3;i++){
      const y=ys[i]*h,sel=i===R.goal,co=[C.blue,C.green,C.orange][i],pulse=.5+.5*Math.sin(t*.5+i);
      c.strokeStyle=rgba(co,sel?.74:.24);c.lineWidth=sel?3:1.2;
      for(let r=0;r<3;r++){const rad=h*(.026+r*.014)+(sel?pulse*2:0);c.beginPath();c.arc(x,y,rad,0,7);c.stroke()}
      c.fillStyle=rgba(co,sel?.95:.45);c.beginPath();c.arc(x,y,sel?7:4,0,7);c.fill();
    }
    if(R.p.on){
      let g=c.createRadialGradient(R.p.x,R.p.y,0,R.p.x,R.p.y,w*.085);g.addColorStop(0,rgba(C.orange,.34));g.addColorStop(.35,rgba(C.orange,.12));g.addColorStop(1,rgba(C.orange,0));c.fillStyle=g;c.beginPath();c.arc(R.p.x,R.p.y,w*.085,0,7);c.fill();
      c.strokeStyle=rgba(C.orange,.72);c.lineWidth=2;c.beginPath();c.arc(R.p.x,R.p.y,18,0,7);c.moveTo(R.p.x-27,R.p.y);c.lineTo(R.p.x-9,R.p.y);c.moveTo(R.p.x+9,R.p.y);c.lineTo(R.p.x+27,R.p.y);c.moveTo(R.p.x,R.p.y-27);c.lineTo(R.p.x,R.p.y-9);c.moveTo(R.p.x,R.p.y+9);c.lineTo(R.p.x,R.p.y+27);c.stroke();
    }
    for(let i=0;i<22;i++){
      const p=(t*.085+rr(i,41))%1,y=ys[R.goal]*h+(rr(i,42)-.5)*h*.07,xx=w*(.18+p*.62);c.globalAlpha=.15+rr(i,43)*.4;c.fillStyle=[C.blue,C.green,C.orange][R.goal];c.beginPath();c.arc(xx,y,1+rr(i,44)*1.7,0,7);c.fill();
    }
    c.globalAlpha=1;
  }
  const scene={
    1(c,w,h,t){
      paper(c,w,h,.28,.24);
      const obs=[{cx:.48,cy:.29,rx:.47,ry:.135},{cx:.30,cy:.64,rx:.34,ry:.23}];field(c,w,h,t,'wrap',obs);
      halo(c,w,h,obs[0]);halo(c,w,h,obs[1]);drops(c,w,h,t,38);footerFade(c,w,h);
    },
    2(c,w,h,t){
      paper(c,w,h,.72,.18);
      const obs=[{cx:.78,cy:.25,rx:.205,ry:.195},{cx:.30,cy:.79,rx:.30,ry:.08}];field(c,w,h,t,'split',obs);
      halo(c,w,h,obs[0]);halo(c,w,h,obs[1]);
      c.strokeStyle=rgba(C.ink,.24);c.lineWidth=1.2;c.beginPath();c.moveTo(w*.32,h*.52);c.bezierCurveTo(w*.43,h*.52,w*.47,h*.34,w*.55,h*.34);c.moveTo(w*.32,h*.52);c.lineTo(w*.55,h*.54);c.moveTo(w*.32,h*.52);c.bezierCurveTo(w*.43,h*.52,w*.47,h*.70,w*.55,h*.70);c.stroke();
      drops(c,w,h,t,48);footerFade(c,w,h);
    },
    3(c,w,h,t){
      paper(c,w,h,.58,.32);
      const obs=[{cx:.25,cy:.25,rx:.255,ry:.195},{cx:.87,cy:.22,rx:.165,ry:.18},{cx:.25,cy:.74,rx:.275,ry:.145}];field(c,w,h,t,'steer',obs);
      halo(c,w,h,obs[0]);halo(c,w,h,obs[1]);halo(c,w,h,obs[2]);targets(c,w,h,t);drops(c,w,h,t,44);footerFade(c,w,h);
    },
    4(c,w,h,t){
      paper(c,w,h,.18,.18);
      const obs=[{cx:.21,cy:.72,rx:.26,ry:.185},{cx:.5,cy:.15,rx:.075,ry:.105},{cx:.88,cy:.79,rx:.14,ry:.06},{cx:.085,cy:.18,rx:.075,ry:.06}];field(c,w,h,t,'noise',obs);
      const tx=w*.5;
      c.save();c.strokeStyle=rgba(C.orange,.16);c.lineWidth=18;c.beginPath();c.moveTo(tx,h*.25);c.lineTo(tx,h*.84);c.stroke();c.strokeStyle=C.orange;c.lineWidth=4;c.beginPath();c.moveTo(tx,h*.25);c.lineTo(tx,h*.84);c.stroke();
      for(let i=0;i<25;i++){const y=h*(.26+i*.023);c.strokeStyle=rgba(C.ink,.32);c.lineWidth=1;c.beginPath();c.moveTo(tx-8,y);c.lineTo(tx+8,y);c.stroke()}c.restore();
      for(let i=0;i<72;i++){const x=rr(i,51)*w*.47,y=h*(.11+rr(i,52)*.78);c.globalAlpha=.1+rr(i,53)*.23;c.fillStyle=i%3?C.ink:(i%2?C.orange:C.blue);c.beginPath();c.arc(x+Math.sin(t*.2+i)*3,y,0.5+rr(i,54)*1.5,0,7);c.fill()}c.globalAlpha=1;
      halo(c,w,h,obs[0]);halo(c,w,h,obs[1]);halo(c,w,h,obs[2]);footerFade(c,w,h);
    },
    5(c,w,h,t){
      paper(c,w,h,.2,.25);
      const obs=[{cx:.17,cy:.40,rx:.16,ry:.32}, ...[1,2,3,4,5].map(i=>({cx:(.36+.14*(i-1)),cy:.82,rx:.054,ry:.036}))];
      field(c,w,h,t,'curtains',obs);
      for(let k=0;k<4;k++)for(let i=0;i<17;i++){
        const y=.08*h+rr(i+k*19,61)*.83*h,x1=(.36+k*.14)*w,x2=x1+.14*w,bow=(rr(i+k*17,62)-.5)*h*.09;
        c.strokeStyle=rgba(k%2?C.orange:(i%3?C.blue:C.green),.08+rr(i+k,63)*.12);c.lineWidth=.55+rr(i+k,64)*.7;c.beginPath();c.moveTo(x1,y);c.bezierCurveTo(x1+w*.045,y+bow,x2-w*.045,y-bow,x2,y+Math.sin(t*.16+i+k)*3);c.stroke();
      }
      for(let i=0;i<38;i++){const col=i%5,x=(.36+col*.14)*w+Math.sin(t*.18+i)*w*.014,y=rr(i,65)*h;c.globalAlpha=.14+rr(i,66)*.25;c.fillStyle=[C.blue,C.orange,C.green][i%3];c.beginPath();c.arc(x,y,1+rr(i,67)*1.7,0,7);c.fill()}c.globalAlpha=1;
      for(let i=0;i<obs.length;i++)halo(c,w,h,obs[i]);footerFade(c,w,h);
    },
    6(c,w,h,t){
      paper(c,w,h,.22,.3);
      const obs=[{cx:.21,cy:.27,rx:.235,ry:.20},{cx:.18,cy:.64,rx:.205,ry:.115},{cx:.79,cy:.60,rx:.235,ry:.08},{cx:.39,cy:.42,rx:.05,ry:.045},{cx:.39,cy:.82,rx:.05,ry:.04}];
      field(c,w,h,t,'rivers',obs);
      for(let i=0;i<54;i++){const low=i%4===0,x=w*(.03+rr(i,71)*.94),yc=low?.76:.52,y=yc*h+(rr(i,72)-.5)*(low?.05:.16)*h+Math.sin(t*.24+rr(i,73)*6)*h*.012;c.globalAlpha=.16+rr(i,74)*.28;c.fillStyle=low?C.green:(i%3?C.blue:C.orange);c.beginPath();c.arc(x,y,1+rr(i,75)*1.5,0,7);c.fill()}c.globalAlpha=1;
      for(let i=0;i<obs.length;i++)halo(c,w,h,obs[i]);footerFade(c,w,h);
    },
    7(c,w,h,t){
      paper(c,w,h,.58,.2);
      const obs=[{cx:.19,cy:.18,rx:.20,ry:.18}];field(c,w,h,t,'rails',obs);
      const top=x=>.47*h-.10*h*x,bot=x=>.71*h-.10*h*x;
      c.save();c.lineJoin='round';c.strokeStyle='rgba(16,16,20,.085)';c.lineWidth=16;c.beginPath();c.moveTo(0,top(0)+4);c.lineTo(w,top(1)+4);c.moveTo(0,bot(0)+4);c.lineTo(w,bot(1)+4);c.stroke();
      c.strokeStyle=C.ink;c.lineWidth=3.4;c.beginPath();c.moveTo(0,top(0));c.lineTo(w,top(1));c.moveTo(0,bot(0));c.lineTo(w,bot(1));c.stroke();
      c.strokeStyle=rgba(C.orange,.82);c.lineWidth=1.15;c.beginPath();c.moveTo(0,top(0)-3);c.lineTo(w,top(1)-3);c.moveTo(0,bot(0)+3);c.lineTo(w,bot(1)+3);c.stroke();
      for(let i=0;i<28;i++){const u=(i+.5)/28,x=u*w;for(const y of [top(u),bot(u)]){c.fillStyle='rgba(250,247,242,.96)';c.beginPath();c.arc(x,y,3.2,0,7);c.fill();c.strokeStyle=rgba(C.ink,.62);c.lineWidth=1;c.stroke();c.beginPath();c.arc(x,y,1,0,7);c.fillStyle=C.orange;c.fill()}}c.restore();
      for(let i=0;i<44;i++){const p=(rr(i,81)+t*.025)%1,x=p*w,y=top(p)+h*.02+rr(i,82)*(bot(p)-top(p)-h*.04);c.globalAlpha=.16+rr(i,83)*.27;c.fillStyle=[C.blue,C.orange,C.green][i%3];c.beginPath();c.arc(x,y,1+rr(i,84)*1.7,0,7);c.fill()}c.globalAlpha=1;
      halo(c,w,h,obs[0]);footerFade(c,w,h);
    },
    8(c,w,h,t){
      paper(c,w,h,.22,.2);
      const obs=[{cx:.29,cy:.44,rx:.31,ry:.31}];field(c,w,h,t,'converge',obs);
      const P=[.79*w,.44*h];
      let g=c.createRadialGradient(P[0],P[1],0,P[0],P[1],h*.16);g.addColorStop(0,rgba(C.orange,.32));g.addColorStop(.22,rgba(C.orange,.14));g.addColorStop(.58,rgba(C.blue,.05));g.addColorStop(1,rgba(C.blue,0));c.fillStyle=g;c.beginPath();c.arc(P[0],P[1],h*.16,0,7);c.fill();
      c.fillStyle=C.ink;c.beginPath();c.arc(P[0],P[1],8,0,7);c.fill();c.fillStyle=C.orange;c.beginPath();c.arc(P[0]-1.5,P[1]-1.5,3.5,0,7);c.fill();
      for(let i=0;i<6;i++){c.strokeStyle=rgba(i%2?C.blue:C.orange,.18+.1*Math.sin(t*.4+i));c.lineWidth=i===0?2:1;c.beginPath();c.arc(P[0],P[1],h*(.035+i*.022)+Math.sin(t*.32+i)*2,0,7);c.stroke()}
      for(let i=0;i<32;i++){const a=rr(i,91)*6.283,r=h*(.045+rr(i,92)*.14),q=rr(i,93)*6.283,tt=(t*.14+rr(i,94))%1;const sx=P[0]+Math.cos(q)*w*.55,sy=P[1]+Math.sin(q)*h*.38;const x=sx*(1-tt)+P[0]*tt,y=sy*(1-tt)+P[1]*tt;c.globalAlpha=.12+rr(i,95)*.26;c.fillStyle=[C.blue,C.orange,C.green][i%3];c.beginPath();c.arc(x,y,1+rr(i,96)*1.5,0,7);c.fill();c.globalAlpha=1;c.strokeStyle=rgba([C.blue,C.orange,C.green][i%3],.12);c.beginPath();c.arc(P[0]+Math.cos(a+t*.08)*r,P[1]+Math.sin(a+t*.08)*r,.7,0,7);c.stroke()}
      halo(c,w,h,obs[0]);footerFade(c,w,h);
    }
  };
  live.canvas('.ff-sheet',function(c,w,h,t,p,dt){const n=+c.canvas.dataset.scene;R.p=p;c.lineCap='round';c.lineJoin='round';scene[n](c,w,h,t)}, {rest:4});

  const $=i=>document.getElementById(i),sheet=n=>document.querySelector('.ff-sheet[data-scene="'+n+'"]'),redraw=n=>{const c=sheet(n);if(c&&c.redraw)c.redraw()};
  const goals=[
    {a:'91.0%',c:'0.74 ล้านบาท',t:'4.8 ชั่วโมง',s:'เลือกความรวดเร็ว: ใช้ทรัพยากรน้อย แต่ยังพลาดรายละเอียดเล็ก'},
    {a:'94.6%',c:'0.38 ล้านบาท',t:'8.6 ชั่วโมง',s:'เลือกความประหยัด: ต้นทุนต่ำที่สุด และใช้เวลากลาง'},
    {a:'98.2%',c:'1.12 ล้านบาท',t:'15.4 ชั่วโมง',s:'เลือกความแม่นยำ: แลกเวลากับต้นทุนเพื่อลดข้อผิดพลาด'}
  ];
  live.pick('#ffGoals',i=>{const g=goals[i];R.goal=i;const A=$('ffAcc');A.textContent=g.a;$('ffCost').textContent=g.c;$('ffTime').textContent=g.t;$('ffSay').textContent=g.s;if(live.still())redraw(3)},2);
  const tribs=[
    {n:'ประชุม',p:'32%',m:'46 นาทีต่อวัน'},
    {n:'แชต',p:'27%',m:'38 นาทีต่อวัน'},
    {n:'เอกสาร',p:'23%',m:'32 นาทีต่อวัน'},
    {n:'อนุมัติ',p:'18%',m:'25 นาทีต่อวัน'}
  ];
  live.pick('#ffTribs',i=>{R.trib=i;const q=tribs[i];$('ffTribSay').textContent=q.n+' '+q.p+' ของการขัดจังหวะ · '+q.m;if(live.still())redraw(6)},0);
  live.say('สนามข้อมูลพร้อมแล้ว');
}
`,
};
