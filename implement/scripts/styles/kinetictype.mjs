// Kinetic Type: the letterforms are the scene. A fictional type studio lets one word change
// weight, width, repetition, rhythm and punctuation until a sentence finally comes to rest.
// Drawing plan (1280x720 stage): 1 five TYPE rows at 60-420 px with travelling variable axes;
// 2 GO staircase 60-420 px breaking right/bottom; 3 SHAPE set to 1200 px with two thick axis bars;
// 4 5x3 digit wall and a six-digit counting row; 5 circular sentence on a true circle with dot;
// 6 four 150 px Thai words on four full-width racing lanes; 7 620 px comma squeezing a text column;
// 8 a 500 px full stop and cropped จบ. at the right edge. Light: orange / cream / blush planes with
// ochre shadow copies, black ink and cream highlights. Controls: live.drag x2 and live.pick x4.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "kinetictype", S = `[data-style="${id}"]`;
const OR = "#ff4b1f", INK = "#111111", CREAM = "#fff8ee", BLUSH = "#ffd9c9";
const N = 8, brand = "LOUDWORDS STUDIO";
const foot = "เรื่องและชื่อทั้งหมดเป็นเรื่องสมมติ · ตัวอักษรเปลี่ยนรูปได้จริง";
const s = (n, section, body, kicker = "") => slide({
  cls: `kt kt${n}`, mark: "L", brand, section, kicker, foot, n, total: N,
  back: `<canvas class="kt-field" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

export default {
  id, name: "Kinetic Type", category: "creative", register: "storytelling", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700;800&family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap",
  icons: [["text-aa", "fill"]],
  routing: {
    useWhen: "งานเปิดตัวความคิดสร้างสรรค์ ห้องเรียนออกแบบ และเรื่องเล่าที่ให้ตัวอักษรเป็นภาพเคลื่อนไหวเต็มจอ",
    fonts: "Roboto Flex EN · Kanit TH",
    grammar: "ตัวอักษรยักษ์ถูกยืด บีบ ซ้อน และตัดขอบเป็นทั้งภาพและข้อความ แกนvariable เปลี่ยนรูปร่างจริง คำสั้นเรียงเป็นขั้น บันได วงกลม และเลนแข่ง โดยมีข้อเท็จจริงสั้น ๆ อยู่ริมขอบ",
    avoid: "ตารางข้อมูล เอกสารทางการ และหน้าที่ต้องอ่านหลายย่อหน้าพร้อมกัน",
  },
  css: shellCss(id, {
    a1: CREAM, a2: INK, a3: BLUSH, bg0: OR, bg1: INK, ink: INK, muted: INK,
    line: "rgba(17,17,17,.25)", soft: BLUSH,
  }, {
    display: '"Kanit","Leelawadee UI",sans-serif',
    sans: '"Kanit","Leelawadee UI",sans-serif',
    stage: 660,
  }) + String.raw`
${S} .slide{background:${OR};color:${INK};overflow:hidden}
${S} .kt-field{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:2;color:${INK}}
${S} :is(h1,h2){font-family:"Kanit","Leelawadee UI",sans-serif;font-weight:800;color:${INK};line-height:1.34;letter-spacing:-.035em;margin:0;text-shadow:none}
${S} h1{font-size:92px}
${S} h2{font-size:56px}
${S} p{font-family:"Kanit","Leelawadee UI",sans-serif;font-size:18px;line-height:1.58;font-weight:500;color:${INK};margin:0}
${S} .kt-edge{font-size:17px!important;line-height:1.52!important;font-weight:600!important;color:${INK}!important}
${S} .kt-lat{font-family:"Roboto Flex","Kanit",sans-serif;font-variation-settings:"wght" 800,"wdth" 120,"YTUC" 900}

html${S}${S} .header{left:52px;top:22px;padding:0;gap:11px;align-items:center;z-index:6}
${S} .header .brand{gap:10px;align-items:center}
${S} .header .mark{width:32px;height:32px;border-radius:50%;background:${INK};color:${CREAM};display:grid;place-items:center;font:800 19px/1 "Roboto Flex","Kanit";font-variation-settings:"wght" 900,"wdth" 120,"YTUC" 900}
${S} .brand-text strong{font:800 14px/1.35 "Roboto Flex","Kanit",sans-serif;font-variation-settings:"wght" 800,"wdth" 115,"YTUC" 900;letter-spacing:.1em;color:${INK};white-space:nowrap}
${S} .brand-text span{font:600 14px/1.35 "Kanit",sans-serif;color:${INK};white-space:nowrap}
${S} .kicker{font:700 15px/1.4 "Kanit",sans-serif;color:${INK}}

html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:60px;padding:0 40px;box-sizing:border-box;background:${INK};border-top:4px solid ${CREAM};color:${CREAM};display:flex;justify-content:space-between;align-items:center;gap:18px;z-index:7}
html${S}${S} .footer :is(span,span:first-child,span:last-child){font:600 14px/1.35 "Kanit",sans-serif;color:${CREAM}!important;-webkit-text-fill-color:${CREAM}!important;white-space:nowrap}
html${S}${S} .footer span:last-child{font-family:"Roboto Flex","Kanit",sans-serif;font-variation-settings:"wght" 700,"wdth" 110,"YTUC" 900;letter-spacing:.06em}

/* 1 cover: five full-width TYPE rows, copy on a calm lower-right plane */
${S} .kt1 .kt-copy{left:766px;top:421px;width:462px}
${S} .kt1 h1{font-size:92px!important;line-height:1.34;white-space:nowrap}
${S} .kt1 .kt-copy p{margin-top:9px;font-size:18px;line-height:1.56}
/* 2 staircase: cream copy plane upper right, GO grows through the bottom */
${S} .kt2 .kt-copy{left:782px;top:78px;width:424px}
${S} .kt2 h2{font-size:56px;line-height:1.34}
${S} .kt2 .kt-copy p{margin-top:12px}
${S} .kt2 .kt-edge{left:62px;top:603px;width:338px}
/* 3 axis play: 1200px word plus two thick bars along the base */
${S} .kt3 .kt-copy{left:56px;top:98px;width:500px}
${S} .kt3 h2{font-size:56px;line-height:1.34;white-space:nowrap}
${S} .kt3 .kt-copy p{margin-top:9px;width:492px}
${S} .kt3 .kt-sl{position:absolute;top:539px;font-size:17px!important;line-height:1.45!important;font-weight:700!important;white-space:nowrap}
${S} .kt3 .kt-sl b{font-family:"Roboto Flex","Kanit",sans-serif;font-variation-settings:"wght" 700,"wdth" 110,"YTUC" 900;font-size:19px}
${S} .kt3 .kt-sl.a{left:56px}${S} .kt3 .kt-sl.b{left:668px}
${S} .kt-bar{position:absolute;top:578px;width:558px;height:56px}
${S} .kt-bar.a{left:56px}${S} .kt-bar.b{left:668px}
${S} .kt-rail{position:absolute;left:26px;right:26px;top:0;height:56px;border-radius:28px;background:linear-gradient(90deg,${INK} 0 var(--fill,50%),${BLUSH} var(--fill,50%) 100%);box-shadow:0 7px 0 rgba(89,20,5,.24);cursor:pointer;touch-action:pan-y}
${S} .kt-rail::after{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid rgba(255,248,238,.58);pointer-events:none}
${S} .kt-knob{position:absolute;left:var(--p,50%);top:5px;width:46px;height:46px;margin:0 0 0 -23px;border-radius:50%;border:6px solid ${INK};background:${CREAM};box-shadow:0 5px 0 rgba(80,18,4,.28);cursor:grab;touch-action:pan-y;z-index:2}
${S} .kt-knob:active{cursor:grabbing;transform:scale(.96)}
${S} .kt-knob:focus-visible{outline:3px solid ${INK};outline-offset:3px;box-shadow:0 0 0 6px ${CREAM},0 5px 0 rgba(80,18,4,.28)}
/* 4 digit wall */
${S} .kt4 .kt-copy{left:56px;top:100px;width:486px}
${S} .kt4 h2{font-size:56px;line-height:1.34}
${S} .kt4 .kt-copy p{margin-top:10px}
${S} .kt4 .kt-edge{display:block;margin-top:11px}
/* 5 one circular sentence and one dot */
${S} .kt5 .kt-copy{left:56px;top:102px;width:410px}
${S} .kt5 .kt-copy p{font-size:19px}
${S} .kt5 h2{position:absolute;left:48px;top:574px;width:1184px;font-size:52px;line-height:1.34;text-align:center;white-space:nowrap}
/* 6 four words on four full-width racing lanes */
html${S}${S} .kt6 .header{left:52px!important;right:52px!important;width:auto!important;top:28px!important;box-sizing:border-box;display:flex;justify-content:space-between;align-items:flex-start;z-index:6}
${S} .kt6 .header .kicker{display:block!important;position:absolute;right:0;top:0;max-width:none;font-size:46px;line-height:1.34}
${S} .kt6 .kicker h2{font-size:46px;line-height:1.34;letter-spacing:-.035em;white-space:nowrap;margin:0}
${S} .kt6 .content{z-index:4}
${S} .kt-racers{left:0;top:104px;width:1280px;height:548px}
${S} .kt-racers button{position:absolute;left:0;width:1280px;height:137px;padding:0;border:0;background:transparent;color:transparent;cursor:pointer}
${S} .kt-racers button:nth-child(1){top:0}${S} .kt-racers button:nth-child(2){top:137px}
${S} .kt-racers button:nth-child(3){top:274px}${S} .kt-racers button:nth-child(4){top:411px}
${S} .kt-racers button[aria-pressed=true]{background:rgba(255,248,238,.16)}
${S} .kt-racers button:focus-visible{outline:3px solid ${INK};outline-offset:-7px;box-shadow:inset 0 0 0 6px ${CREAM}}
${S} .kt6 .kt-read{position:absolute;left:320px;top:60px;width:640px;text-align:left;font-size:17px!important;line-height:1.45!important;font-weight:600!important}
/* 7 squeezed column beside a 620px comma */
${S} .kt7 .kt-copy{left:56px;top:98px;width:300px}
${S} .kt7 h2{font-size:56px;line-height:1.34;white-space:nowrap}
${S} .kt7 .kt-copy p{margin-top:9px;width:296px}
${S} .kt7 .kt-edge{display:block;margin-top:14px}
/* 8 500px full stop */
${S} .kt8 .kt-copy{left:782px;top:100px;width:438px}
${S} .kt8 h2{font-size:56px;line-height:1.34}
${S} .kt8 .kt-copy p{margin-top:9px}
${S} .kt8 .kt-edge{display:block;margin-top:10px}

@keyframes ktPress{from{opacity:0;transform:translateY(36px) scaleY(.94)}68%{opacity:1;transform:translateY(-3px) scaleY(1.01)}to{opacity:1;transform:none;filter:none}}
@keyframes ktSlide {from{opacity:0;transform:translateX(-34px)}68%{opacity:1;transform:translateX(4px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:ktPress .86s cubic-bezier(.2,.8,.2,1) both}
${S} .slide.active [data-words] .w{animation:ktPress .82s cubic-bezier(.2,.8,.2,1) both}
${S} .slide.active .kt7 [data-words] .w{animation-name:ktSlide}

@media(max-width:720px){
  ${S} .kt-field{position:relative;left:auto;top:0;width:100%;height:clamp(240px,56.25vw,440px)}
  ${S} .slide{padding-top:0!important}
  html${S}${S} .header{position:relative;left:auto;right:auto;top:auto;padding:12px 22px 8px;align-items:flex-start}
  ${S} .header .mark{width:30px;height:30px}
  ${S} .brand-text strong{font-size:13px;letter-spacing:.08em}
  ${S} .brand-text span{font-size:14px}
  ${S} .kicker{font-size:14px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 10px}
  ${S} .content>*{padding:10px 22px!important}
  ${S} h1{font-size:52px}
  ${S} h2{font-size:36px}
  ${S} p,.kt-edge,.kt5 .kt-copy p{font-size:18px!important;line-height:1.56!important}
  ${S} :is(.kt1 .kt-copy,.kt2 .kt-copy,.kt3 .kt-copy,.kt4 .kt-copy,.kt5 .kt-copy,.kt7 .kt-copy,.kt8 .kt-copy,.kt2 .kt-edge,.kt5 h2){position:relative!important;left:auto!important;top:auto!important;width:auto!important;white-space:normal!important;text-align:left!important}
  ${S} .kt1 .kt-copy p,.kt2 .kt-copy p,.kt3 .kt-copy p,.kt4 .kt-copy p,.kt7 .kt-copy p{width:auto!important}
  ${S} .kt3 .kt-sl{position:relative!important;left:auto!important;top:auto!important;padding:9px 22px 0!important}
  ${S} .kt3 .kt-bar{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:56px;margin:8px 22px 12px;padding:0!important}
  ${S} .kt3 .kt-rail{left:24px;right:24px}
  html${S}${S} .kt6 .header{left:auto!important;right:auto!important;width:auto!important;top:auto!important;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 22px 8px}
  ${S} .kt6 .header .kicker{display:block!important;position:relative;right:auto;top:auto;font-size:28px}
  ${S} .kt6 .kicker h2{font-size:28px}
  ${S} .kt-racers{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:auto!important;display:grid;gap:10px;padding:8px 0 4px!important}
  ${S} .kt-racers button{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:72px;margin:0 22px;border:2px solid ${INK};background:${CREAM};color:${INK};font:700 24px/1 "Kanit",sans-serif;text-align:left;padding:0 18px;outline-offset:2px;box-shadow:none}
  ${S} .kt-racers button::before{content:attr(data-word)}
  ${S} .kt-racers button[aria-pressed=true]{background:${BLUSH};box-shadow:inset 0 0 0 3px ${INK}}
  ${S} .kt-racers button:focus-visible{outline:3px solid ${INK};outline-offset:2px;box-shadow:0 0 0 6px ${CREAM}}
  ${S} .kt6 .kt-read{position:relative!important;left:auto!important;top:auto!important;width:auto!important;text-align:left!important;padding:10px 22px!important}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;min-height:52px;padding:12px 22px;gap:12px;flex-wrap:wrap}
  html${S}${S} .footer :is(span,span:first-child,span:last-child){font-size:13px!important;white-space:normal!important;color:${CREAM}!important;-webkit-text-fill-color:${CREAM}!important}
}
`,
  slides: [
    s(1, "หนึ่งคำห้าชั้น", `<div class="kt-copy"><h1 data-words>คำเดียว</h1><p data-animate>ยืดห้าชั้นจนเต็มจอ<br>เสียงเดียวก็ดังขึ้นได้</p></div>`),
    s(2, "บันไดคำ", `<div class="kt-copy"><h2 data-words>ทุกขั้น<br>หนักขึ้น</h2><p data-animate>จาก 60 ถึง 420 พิกเซล หนึ่งคำโตจนทะลุขอบจอ</p></div><p class="kt-edge" data-animate>ตัวอักษรเดียวกัน เปลี่ยนน้ำหนักและความกว้าง</p>`),
    s(3, "แกนตัวอักษร", `<div class="kt-copy"><h2 id="ktTone" data-words>มั่นคง · พอดี</h2><p id="ktNote" data-animate>น้ำหนักและความกว้างกำลังหาเสียงที่พอดี</p></div>
      <p class="kt-sl a">น้ำหนัก <b id="ktWV">500</b></p><p class="kt-sl b">ความกว้าง <b id="ktDV">100</b></p>
      <div class="kt-bar a"><div class="kt-rail" id="ktRailW"><div class="kt-knob" id="ktW" aria-label="น้ำหนักตัวอักษร"></div></div></div>
      <div class="kt-bar b"><div class="kt-rail" id="ktRailD"><div class="kt-knob" id="ktD" aria-label="ความกว้างตัวอักษร"></div></div></div>`),
    s(4, "กำแพงตัวเลข", `<div class="kt-copy"><h2 data-words>กำแพง<br>ตัวเลข</h2><p data-animate>ตัวเลขซ้ำเต็มคอลัมน์ แถวล่างสุดนับเพิ่มทีละหนึ่ง</p><p class="kt-edge" data-animate>หนึ่งจังหวะคือหนึ่งหน่วย</p></div>`),
    s(5, "ประโยคเป็นวงกลม", `<div class="kt-copy"><p data-animate>ข้อความวิ่งเป็นวงกลมรอบจุดเดียว โดยไม่กลับหัวหรือบิดเป็นวงรี</p></div><h2 data-words>หนึ่งประโยคมีศูนย์กลางจึงหมุนได้</h2>`),
    s(6, "สี่คำไล่จังหวะ", `<div class="kt-racers" id="ktRacers"><button type="button" data-word="เร็ว" aria-pressed="false" aria-label="หยุดคำว่า เร็ว"></button><button type="button" data-word="ช้า" aria-pressed="false" aria-label="หยุดคำว่า ช้า"></button><button type="button" data-word="หนัก" aria-pressed="false" aria-label="หยุดคำว่า หนัก"></button><button type="button" data-word="เบา" aria-pressed="false" aria-label="หยุดคำว่า เบา"></button></div><p class="kt-read" id="ktRead">ทั้งสี่คำวิ่งคนละจังหวะ</p>`, `<h2 id="ktRaceTitle" data-words>สี่คำไล่จังหวะ</h2>`),
    s(7, "ถูกบีบด้วยลูกน้ำ", `<div class="kt-copy"><h2 data-words>แม้<br>เสียง<br>จะ<br>ดัง<br>แค่ไหน</h2><p data-animate>ช่องว่างแคบลงจนคำทุกคำต้องเบียดกันหายใจ</p><p class="kt-edge" data-animate>ลูกน้ำหนึ่งตัวกินพื้นที่ทั้งคอลัมน์</p></div>`),
    s(8, "จุดเต็ม", `<div class="kt-copy"><h2 data-words>จุดเดียว<br>ปิดทุกเรื่อง</h2><p data-animate>วงกลมหนึ่งวงพอปิดประโยคทั้งหมดได้</p><p class="kt-edge" data-animate>เส้นผ่านศูนย์กลาง 500 พิกเซล</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
(() => {
  const TAU = Math.PI * 2, OR = "#ff4b1f", INK = "#111111", CREAM = "#fff8ee", BLUSH = "#ffd9c9";
  const field = { w: 500, d: 100, now: 4, stop: [false,false,false,false], racePos: [0,277,554,831] };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rowCache = Array.from({ length: 5 }, () => ({ key: "", cv: document.createElement("canvas"), ctx: null }));
  const digitCache = Array.from({ length: 15 }, () => ({ key: "", cv: document.createElement("canvas") }));
  const countCache = { key: "", cv: document.createElement("canvas") };
  const poly = (c, pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
  function stage(c, w, h, fn) {
    c.save();
    const k = Math.max(w / 1280, h / 720);
    c.translate((w - 1280 * k) / 2, (h - 720 * k) / 2);
    c.scale(k, k);
    fn();
    c.restore();
  }
  function wash(c) {
    c.fillStyle = OR; c.fillRect(0, 0, 1280, 720);
    const g = c.createLinearGradient(0, 0, 1280, 720);
    g.addColorStop(0, "#ff6a3a"); g.addColorStop(.45, OR); g.addColorStop(1, "#e7350d");
    c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    const l = c.createRadialGradient(180, -20, 10, 180, -20, 760);
    l.addColorStop(0, "rgba(255,235,215,.28)"); l.addColorStop(.42, "rgba(255,195,160,.08)"); l.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = l; c.fillRect(0, 0, 1280, 720);
    const v = c.createLinearGradient(0, 420, 0, 720);
    v.addColorStop(0, "rgba(70,12,0,0)"); v.addColorStop(1, "rgba(70,12,0,.20)");
    c.fillStyle = v; c.fillRect(0, 420, 1280, 300);
  }
  function plane(c, pts, c1, c2, drop = 12, rim = true) {
    if (drop) {
      c.save(); c.translate(drop, drop * 1.12); poly(c, pts); c.fillStyle = "rgba(91,18,3,.30)"; c.fill(); c.restore();
    }
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
    const g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    poly(c, pts); c.fillStyle = g; c.fill();
    if (rim) { c.strokeStyle = "rgba(255,255,255,.56)"; c.lineWidth = 1.5; c.stroke(); }
  }
  function disc(c, x, y, r, c1, c2, drop = 12, rim = true) {
    if (drop) { c.beginPath(); c.arc(x + drop, y + drop * 1.15, r, 0, TAU); c.fillStyle = "rgba(87,18,3,.28)"; c.fill(); }
    const g = c.createRadialGradient(x - r * .43, y - r * .5, r * .05, x, y, r);
    g.addColorStop(0, c1); g.addColorStop(.68, c2); g.addColorStop(1, c2);
    c.beginPath(); c.arc(x, y, Math.max(.5, r), 0, TAU); c.fillStyle = g; c.fill();
    if (rim) { c.strokeStyle = "rgba(255,255,255,.62)"; c.lineWidth = 2; c.stroke(); }
  }
  const STRETCH = [[50,"ultra-condensed"],[62.5,"extra-condensed"],[75,"condensed"],[87.5,"semi-condensed"],[100,"normal"],[112.5,"semi-expanded"],[125,"expanded"],[150,"extra-expanded"],[200,"ultra-expanded"]];
  function stretchFor(wd) {
    let best = STRETCH[4], gap = Infinity;
    for (const item of STRETCH) { const d = Math.abs(item[0] - wd); if (d < gap) { gap = d; best = item; } }
    return { pct: best[0], name: best[1], ratio: wd / best[0] };
  }
  function useFlex(c, size, wt, wd) {
    const w = Math.max(1, Math.min(1000, Math.round(wt == null ? 400 : wt)));
    const d = Math.max(25, Math.min(151, wd == null ? 100 : wd));
    c.font = w + " " + size + 'px "Roboto Flex","Kanit",sans-serif';
    const st = stretchFor(d);
    c.fontStretch = st.name;
    c.textAlign = "left"; c.textBaseline = "alphabetic";
    return st;
  }
  function useKanit(c, size, wt) {
    c.font = String(wt || 800) + " " + size + 'px "Kanit","Leelawadee UI",sans-serif';
    c.textAlign = "left"; c.textBaseline = "alphabetic";
  }
  function metric(c, text, size, spec, thai) {
    let ratio = 1;
    if (thai) useKanit(c, size, spec && spec.wt); else ratio = useFlex(c, size, spec.wt, spec.wd).ratio;
    const m = c.measureText(text);
    const l = -(m.actualBoundingBoxLeft || 0);
    const r = m.actualBoundingBoxRight || 0;
    let w = r - l;
    if (!(w > 0)) w = m.width || size * .5;
    const a = Math.max(0, m.actualBoundingBoxAscent || size * .72), d = Math.max(0, m.actualBoundingBoxDescent || size * .04);
    return {
      l: l, r: r, a: a, d: d,
      w: Math.max(1, w), wn: Math.max(1, w) * ratio,
      h: Math.max(1, a + d), ratio: ratio
    };
  }
  function box(c, text, x, y, bw, bh, spec, color, thai, shadow, alpha) {
    const m = metric(c, text, 180, spec, thai);
    const sx = bw / m.w, sy = bh / m.h;
    if (shadow) {
      c.save(); c.translate(x - m.l * sx + shadow[0], y + m.a * sy + shadow[1]); c.scale(sx, sy);
      if (thai) useKanit(c, 180, spec.wt); else useFlex(c, 180, spec.wt, spec.wd, spec.yt);
      c.fillStyle = shadow[2] || "rgba(91,18,3,.30)"; c.fillText(text, 0, 0); c.restore();
    }
    c.save(); c.translate(x - m.l * sx, y + m.a * sy); c.scale(sx, sy);
    if (thai) useKanit(c, 180, spec.wt); else useFlex(c, 180, spec.wt, spec.wd, spec.yt);
    if (alpha != null) c.globalAlpha = alpha;
    c.fillStyle = color; c.fillText(text, 0, 0); c.restore();
  }
  function heightWord(c, text, h, x, y, spec, color, thai, shadow) {
    const m = metric(c, text, 180, spec, thai);
    const bw = h * m.wn / m.h;
    box(c, text, x, y, bw, h, spec, color, thai, shadow);
    return bw;
  }
  function fitWidthWord(c, text, x, bottom, maxW, maxH, spec, color, thai, shadow) {
    const m = metric(c, text, 180, spec, thai);
    const h = Math.max(96, Math.min(maxH, m.h * maxW / m.wn));
    const y = bottom - h;
    box(c, text, x, y, maxW, h, spec, color, thai, shadow);
    return { w: maxW, h: h, y: y };
  }
  function headerPlane(c) {
    plane(c, [[22,14],[468,14],[452,72],[22,72]], CREAM, "#ffe8dc", 8, false);
    c.strokeStyle = "rgba(17,17,17,.18)"; c.lineWidth = 1;
    c.beginPath(); c.moveTo(30, 73); c.lineTo(452, 73); c.stroke();
  }
  function copyPlane(c, pts) { plane(c, pts, CREAM, BLUSH, 14, true); }
  function edgePlane(c, x, y, w, h) {
    plane(c, [[x,y],[x+w,y-5],[x+w+8,y+h],[x,y+h]], CREAM, "#ffe4d7", 7, false);
  }
  function ruler(c, x0, y, n, gap, len, col) {
    c.save(); c.strokeStyle = col || "rgba(17,17,17,.44)"; c.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap, l = i % 5 === 0 ? len : len * .55;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + l); c.stroke();
    }
    c.restore();
  }
  function speckRule(c, y, n, col) {
    c.save(); c.strokeStyle = col || "rgba(17,17,17,.26)"; c.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const x = 32 + i * (1216 / (n - 1));
      c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x, y + 4); c.stroke();
    }
    c.restore();
  }
  function circleText(c, text, cx, cy, r, start, size, wt, wd) {
    const st = useFlex(c, size, wt, wd);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK;
    const widths = [];
    let total = 0;
    for (let i = 0; i < text.length; i++) {
      const w = c.measureText(text[i]).width * st.ratio;
      widths.push(w); total += w;
    }
    const arc = TAU * r;
    const gap = (arc - total) / text.length;
    let acc = 0;
    for (let i = 0; i < text.length; i++) {
      const mid = acc + widths[i] * .5;
      const a = start + mid / r;
      c.save();
      c.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      c.rotate(a + Math.PI / 2);
      c.scale(st.ratio, 1);
      c.fillText(text[i], 0, 0);
      c.restore();
      acc += widths[i] + gap;
    }
  }

  function commaShape(c, x, y, color) {
    c.save(); c.fillStyle = color;
    c.beginPath(); c.arc(x + 150, y + 130, 130, 0, TAU); c.fill();
    c.beginPath();
    c.moveTo(x + 250, y + 190);
    c.bezierCurveTo(x + 286, y + 330, x + 190, y + 486, x + 62, y + 606);
    c.bezierCurveTo(x + 38, y + 632, x + 6, y + 622, x + 18, y + 586);
    c.bezierCurveTo(x + 104, y + 432, x + 136, y + 308, x + 96, y + 198);
    c.closePath(); c.fill(); c.restore();
  }

  /* 01: five TYPE rows, each stretched across the full width with moving variable axes */
  function scene1(c, t) {
    wash(c);
    disc(c, 1040, 246, 205, BLUSH, "#ffb18c", 14, false);
    plane(c, [[-20,82],[370,-20],[600,132],[-20,264]], BLUSH, "#ffb690", 14, false);
    plane(c, [[-30,410],[380,350],[540,720],[-30,720]], BLUSH, "#ffb690", 12, false);
    plane(c, [[660,610],[1250,492],[1250,552],[650,676]], "#ffc9ae", BLUSH, 10, false);
    const bw = [100,300,520,760,1000], bd = [25,55,90,122,151], by = [716,806,910,1020,1148];
    const q = Math.floor(t * 10 + .001) / 10;
    for (let r = 0; r < 5; r++) {
      const w = Math.round(clamp(bw[r] + Math.sin(q * .86 + r * 1.24) * 84, 100, 1000));
      const d = Math.round(clamp(bd[r] + Math.sin(q * .67 + r * .92 + .7) * 11, 25, 151));
      const yt = Math.round(clamp(by[r] + Math.sin(q * .53 + r * .63) * 85, 712, 1228));
      const x = -40 + Math.sin(t * .76 + r * .72) * 20;
      const y = r * 144 - 5 + Math.sin(t * 1.05 + r * .68) * 4;
      const slot = rowCache[r], key = w + "|" + d + "|" + yt;
      if (slot.key !== key || !slot.cv.width) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        slot.cv.width = Math.round(1360 * dpr); slot.cv.height = Math.round(150 * dpr);
        slot.ctx = slot.cv.getContext("2d");
        slot.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        box(slot.ctx, "TYPE", 0, 0, 1360, 150, {wt:w,wd:d,yt:yt}, INK, false, null);
        slot.key = key;
      }
      c.drawImage(slot.cv, x, y, 1360, 150);
    }
    ruler(c, 520, 8, 22, 33, 12, "rgba(17,17,17,.34)");
    c.save(); c.strokeStyle = "rgba(17,17,17,.38)"; c.lineWidth = 2;
    c.beginPath(); c.arc(1040, 246, 226, 0, TAU); c.stroke();
    for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, q = i % 4 === 0; c.beginPath(); c.moveTo(1040 + Math.cos(a) * (q ? 216 : 220), 246 + Math.sin(a) * (q ? 216 : 220)); c.lineTo(1040 + Math.cos(a) * 232, 246 + Math.sin(a) * 232); c.stroke(); }
    c.restore();
    for (let i = 0; i < 18; i++) { const y = 80 + i * 32; c.fillStyle = "rgba(255,248,238,.46)"; c.fillRect(20, y, i % 3 === 0 ? 22 : 11, 2.5); }
    c.fillStyle = "rgba(255,248,238,.52)"; c.fillRect(716, 340, 4, 260); c.fillRect(716, 340, 36, 4); c.fillRect(716, 596, 36, 4);
    edgePlane(c, 20, 610, 210, 36); c.fillStyle = INK; c.font = '600 15px "Kanit",sans-serif'; c.fillText("หนึ่งคำ · ห้าระนาบ · หนึ่งเสียง", 34, 635);
    copyPlane(c, [[742,404],[1250,390],[1250,650],[742,658]]);
    headerPlane(c);
  }

  /* 02: GO staircase growing 60 → 420 px, the last step breaking right and bottom */
  function scene2(c, t) {
    wash(c);
    disc(c, 1070, 520, 228, BLUSH, "#ffd2bd", 13, false);
    plane(c, [[0,552],[542,472],[676,640],[0,660]], BLUSH, "#ffb18b", 14, false);
    plane(c, [[170,0],[610,0],[760,120],[210,134]], "#ffd4bf", BLUSH, 10, false);
    const steps = [
      [70,88,76,60,130,28,730],
      [210,160,155,150,320,42,800],
      [450,286,248,250,560,62,900],
      [682,392,365,340,790,86,1010],
      [990,468,470,420,960,122,1120]
    ];
    for (let i = 0; i < steps.length; i++) {
      const q = steps[i], wob = Math.sin(t * .7 + i * .72) * (4 + i);
      box(c, "GO", q[0] + wob, q[1], q[2], q[3], {wt:q[4],wd:q[5],yt:q[6]}, INK, false, [11+i*2, 12+i*2, "rgba(88,18,3,.30)"]);
    }
    c.save(); c.strokeStyle = "rgba(17,17,17,.35)"; c.lineWidth = 2;
    for (let i = 0; i < 22; i++) { const x = 520 + i * 33, y = 630; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + (i % 4 ? 9 : 17)); c.stroke(); }
    c.restore();
    c.save(); c.strokeStyle = "rgba(17,17,17,.28)"; c.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) {
      const q = steps[i], yy = q[1] + q[3] + 8, xx = q[0];
      c.beginPath(); c.moveTo(xx, yy); c.lineTo(Math.min(1218, xx + q[2] + 34), yy); c.stroke();
      for (let j = 0; j < 4; j++) { const x = xx + j * (q[2] + 34) / 3; c.beginPath(); c.moveTo(x, yy - 5); c.lineTo(x, yy + 5); c.stroke(); }
      c.fillStyle = "rgba(17,17,17,.72)"; useFlex(c, 17, 620, 72, 900); c.fillText(String(q[3]), xx + 3, yy + 22);
    }
    c.restore();
    for (let i = 0; i < 16; i++) {
      const y = 112 + i * 34;
      c.fillStyle = i % 3 ? "rgba(17,17,17,.28)" : "rgba(255,248,238,.52)";
      c.fillRect(28 + (i % 2) * 9, y, 22 - (i % 3) * 5, 2.5);
    }
    copyPlane(c, [[750,57],[1242,52],[1242,310],[758,316]]);
    edgePlane(c, 46, 592, 370, 40);
    headerPlane(c);
  }

  /* 03: SHAPE always scaled to 1200px; axes are live and the tone text follows */
  function scene3(c, t) {
    wash(c);
    disc(c, 1120, 136, 196, "#ffe9dc", BLUSH, 12, false);
    plane(c, [[0,430],[700,360],[1280,404],[1280,548],[0,590]], BLUSH, "#ffb28e", 12, false);
    plane(c, [[1034,0],[1280,0],[1280,242],[1118,270]], BLUSH, "#ffd8c9", 10, false);
    plane(c, [[24,84],[588,72],[612,270],[34,274]], CREAM, BLUSH, 13, true);
    const wob = Math.sin(t * .72) * 4;
    const wt = clamp(field.w + Math.sin(t * .88) * 9, 100, 1000);
    const wd = clamp(field.d + Math.sin(t * .65 + 1) * 3, 25, 151);
    fitWidthWord(c, "SHAPE", 40 + wob, 532, 1200, 252, {wt:wt,wd:wd}, INK, false, [12, 13, "rgba(88,18,3,.31)"]);
    c.strokeStyle = "rgba(17,17,17,.22)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(40, 569); c.lineTo(1240, 569); c.stroke();
    for (let i = 0; i < 14; i++) {
      const x = 1056 + i * 15;
      c.fillStyle = i % 2 ? "rgba(17,17,17,.30)" : "rgba(255,248,238,.58)";
      c.fillRect(x, 270 + i * 15, 2.5, 24);
    }
    c.save(); c.strokeStyle = "rgba(17,17,17,.34)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(28, 274); c.lineTo(28, 558); c.moveTo(20, 274); c.lineTo(36, 274); c.moveTo(20, 558); c.lineTo(36, 558); c.stroke();
    c.beginPath(); c.moveTo(1252, 250); c.lineTo(1252, 544); c.moveTo(1244, 250); c.lineTo(1260, 250); c.moveTo(1244, 544); c.lineTo(1260, 544); c.stroke();
    for (let i = 0; i < 12; i++) { const y = 280 + i * 22; c.beginPath(); c.moveTo(24, y); c.lineTo(i % 3 === 0 ? 40 : 34, y); c.moveTo(1240, y); c.lineTo(i % 3 === 0 ? 1256 : 1250, y); c.stroke(); }
    c.restore();
    plane(c, [[40,554],[1240,554],[1240,566],[40,566]], "rgba(255,248,238,.48)", "rgba(255,217,201,.36)", 0, false);
    headerPlane(c);
  }

  /* 04: five-by-three digit wall with a counting six-digit row at its foot */
  function scene4(c, t) {
    wash(c);
    disc(c, 1024, 232, 230, BLUSH, "#ffcfb7", 13, false);
    plane(c, [[1152,0],[1280,0],[1280,660],[1222,660]], BLUSH, "#ffc2a5", 10, false);
    c.save(); c.strokeStyle = "rgba(17,17,17,.34)"; c.lineWidth = 2;
    for (let x = 256; x < 1280; x += 256) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 495); c.stroke(); }
    for (let y = 165; y < 495; y += 165) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }
    c.restore();
    const pat = ["0","8","1","6","4","7","3","9","2","5","0","6","4","1","8"];
    const qt = Math.floor(t * 8 + .001) / 8, dpr = Math.min(2, window.devicePixelRatio || 1);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
      const k = j * 5 + i;
      const wt = Math.round(760 + Math.sin(qt * .8 + k * .62) * 145);
      const wd = Math.round(84 + Math.sin(qt * .57 + k * .53) * 18);
      const yt = 820 + (k % 4) * 70;
      const bob = Math.sin(t * .92 + k * .47) * 4;
      const slot = digitCache[k], key = pat[k] + "|" + wt + "|" + wd + "|" + yt;
      if (slot.key !== key || !slot.cv.width) {
        slot.cv.width = Math.round(268 * dpr); slot.cv.height = Math.round(172 * dpr);
        const x2 = slot.cv.getContext("2d"); x2.setTransform(dpr, 0, 0, dpr, 0, 0);
        box(x2, pat[k], 0, 0, 268, 172, {wt:wt,wd:wd,yt:yt}, INK, false, [10, 12, "rgba(88,18,3,.30)"]);
        slot.key = key;
      }
      c.drawImage(slot.cv, i * 256 - 10, j * 165 - 10 + bob, 268, 172);
    }
    plane(c, [[0,606],[1280,590],[1280,660],[0,660]], BLUSH, "#ffb28e", 0, true);
    const count = String(64 + Math.floor(t * .8)).padStart(6, "0");
    if (countCache.key !== count || !countCache.cv.width) {
      countCache.cv.width = Math.round(1285 * dpr); countCache.cv.height = Math.round(138 * dpr);
      const x2 = countCache.cv.getContext("2d"); x2.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let i = 0; i < 6; i++) box(x2, count[i], i * 214, 0, 215, 138, {wt:780 + (i % 3) * 20,wd:92 + i * 4,yt:940}, INK, false, [7, 9, "rgba(87,18,3,.28)"]);
      countCache.key = count;
    }
    c.drawImage(countCache.cv, -4, 506, 1285, 138);
    c.save(); c.strokeStyle = "rgba(17,17,17,.45)"; c.lineWidth = 1.5;
    for (let i = 0; i < 36; i++) {
      const x = 56 + (i % 18) * 68, y = i < 18 ? 484 : 650;
      c.beginPath(); c.moveTo(x, y - 5); c.lineTo(x, y + 5); c.stroke();
    }
    for (let j = 1; j < 3; j++) for (let i = 1; i < 5; i++) {
      const x = i * 256, y = j * 165;
      c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.moveTo(x, y - 7); c.lineTo(x, y + 7); c.stroke();
    }
    c.restore();
    copyPlane(c, [[32,82],[622,82],[650,372],[32,372]]);
    headerPlane(c);
  }

  /* 05: a real Latin sentence around an exact circular path, Thai below in one line */
  function scene5(c, t) {
    wash(c);
    plane(c, [[0,548],[1280,512],[1280,660],[0,660]], BLUSH, CREAM, 7, false);
    disc(c, 878, 282, 306, CREAM, "#ffd4c0", 16, true);
    c.save(); c.translate(878, 282); c.rotate(t * .08);
    for (let i = 0; i < 72; i++) {
      const a = i / 72 * TAU, long = i % 6 === 0;
      c.strokeStyle = long ? "rgba(17,17,17,.75)" : "rgba(17,17,17,.38)";
      c.lineWidth = long ? 2.6 : 1.5;
      c.beginPath(); c.moveTo(Math.cos(a) * (long ? 282 : 290), Math.sin(a) * (long ? 282 : 290));
      c.lineTo(Math.cos(a) * 302, Math.sin(a) * 302); c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(17,17,17,.44)"; c.lineWidth = 2;
    c.beginPath(); c.arc(878, 282, 276, 0, TAU); c.stroke();
    c.strokeStyle = "rgba(255,248,238,.74)"; c.lineWidth = 3;
    c.beginPath(); c.arc(878, 282, 310, 0, TAU); c.stroke();
    c.strokeStyle = "rgba(17,17,17,.22)"; c.lineWidth = 1.5; c.setLineDash([5, 9]);
    c.beginPath(); c.arc(878, 282, 220, 0, TAU); c.stroke(); c.setLineDash([]);
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU;
      c.fillStyle = i % 4 === 0 ? INK : "rgba(255,248,238,.8)";
      c.fillRect(878 + Math.cos(a) * 304 - 3, 282 + Math.sin(a) * 304 - 3, 6, 6);
    }
    circleText(c, "WORDS TURN WHEN A SENTENCE FINDS ITS ONE TRUE CENTRE AND LEARNS TO SPEAK ·", 878, 282, 242, -Math.PI / 2 + t * .17, 26.5, 650, 88);
    c.beginPath(); c.arc(878, 282, 100, 0, TAU); c.fillStyle = BLUSH; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    const dg = c.createRadialGradient(846, 244, 4, 878, 282, 90);
    dg.addColorStop(0, "#4a332c"); dg.addColorStop(.46, "#1a1513"); dg.addColorStop(1, "#050505");
    c.beginPath(); c.arc(878, 282, 88, 0, TAU); c.fillStyle = dg; c.fill();
    c.strokeStyle = "rgba(255,248,238,.44)"; c.lineWidth = 3; c.stroke();
    const a = t * .47; c.beginPath(); c.arc(878 + Math.cos(a) * 100, 282 + Math.sin(a) * 100, 7, 0, TAU); c.fillStyle = CREAM; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 22; i++) {
      const x = 40 + i * 19;
      c.fillStyle = i % 2 ? "rgba(17,17,17,.32)" : "rgba(255,248,238,.58)";
      c.fillRect(x, 582 + (i % 3) * 8, 2, 13);
    }
    headerPlane(c);
  }

  /* 06: four Thai words, 150px high, racing across four full-width tracks */
  function scene6(c, t, dt) {
    wash(c);
    const Y0 = 104, LH = 137;
    plane(c, [[0,0],[1280,0],[1280,102],[0,102]], CREAM, "#ffe5d7", 0, false);
    plane(c, [[0,241],[1280,241],[1280,378],[0,378]], BLUSH, CREAM, 0, true);
    plane(c, [[0,515],[1280,515],[1280,652],[0,652]], BLUSH, "#ffb591", 0, true);
    plane(c, [[1164,102],[1280,102],[1280,652],[1212,652]], "#fff8ee", "#ffe1d2", 0, false);
    for (let i = 0; i < 4; i++) {
      const yy = Y0 + i * LH;
      for (let j = 0; j < 7; j++) for (let k = 0; k < 2; k++) {
        c.fillStyle = (j + k) % 2 ? INK : CREAM;
        c.fillRect(1216 + k * 18, yy + 36 + j * 13, 16, 10);
      }
      for (let j = 0; j < 4; j++) { c.fillStyle = j % 2 ? BLUSH : INK; c.fillRect(8, yy + 58 + j * 9, 10, 5); }
    }
    const words = ["เร็ว", "ช้า", "หนัก", "เบา"];
    const speeds = [124, 56, 86, 101];
    for (let i = 0; i < 4; i++) {
      const y0 = Y0 + i * LH;
      c.strokeStyle = "rgba(17,17,17,.82)"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, y0 + 134); c.lineTo(1280, y0 + 134); c.stroke();
      c.strokeStyle = "rgba(17,17,17,.38)"; c.lineWidth = 1.5;
      for (let j = 0; j < 20; j++) {
        const x = j * 64;
        c.beginPath(); c.moveTo(x, y0 + 122); c.lineTo(x, y0 + 137); c.stroke();
      }
    }
    for (let i = 0; i < 4; i++) {
      const m = metric(c, words[i], 180, {wt:800}, true);
      const ww = 150 * m.wn / m.h, cy = Y0 + i * LH + 68.5, y = cy - 75;
      const span = 1280 + ww;
      if (!field.stop[i]) field.racePos[i] = (field.racePos[i] + speeds[i] * (dt || 0)) % span;
      const x = -ww + field.racePos[i] % span;
      if (field.stop[i]) {
        plane(c, [[x - 24, y - 9],[x + ww + 28, y - 12],[x + ww + 16, y + 152],[x - 28, y + 150]], CREAM, "#fff0e6", 8, false);
      }
      heightWord(c, words[i], 150, x, y, {wt:800}, INK, true, [10, 11, "rgba(82,17,3,.30)"]);
      c.fillStyle = "rgba(255,248,238,.70)"; c.beginPath(); c.arc(x - 22, cy, 5, 0, TAU); c.fill();
    }
    for (let i = 0; i < 24; i++) {
      const x = 44 + i * 51;
      c.strokeStyle = i % 5 === 0 ? "rgba(17,17,17,.38)" : "rgba(17,17,17,.20)";
      c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, 90); c.lineTo(x, 100); c.stroke();
    }
  }

  /* 07: a real comma glyph scaled to 620px; eleven compression curves squeeze the column */
  function scene7(c, t) {
    wash(c);
    plane(c, [[22,84],[356,74],[366,644],[22,654]], BLUSH, "#ffbea0", 16, true);
    plane(c, [[840,48],[1252,34],[1260,646],[832,658]], CREAM, "#ffe2d3", 14, true);
    plane(c, [[1090,34],[1252,34],[1260,646],[1098,658]], "#ffd4bf", BLUSH, 0, false);
    const squeeze = Math.sin(t * .84) * 9;
    for (let i = 0; i < 11; i++) {
      const x = 324 + i * 7, shift = Math.sin(t * .72 + i * .27) * (6 + i * .6);
      c.strokeStyle = i % 3 === 0 ? "rgba(17,17,17,.58)" : "rgba(17,17,17,.26)";
      c.lineWidth = i % 3 === 0 ? 2.4 : 1.4;
      c.beginPath(); c.moveTo(x, 94 + i * 3);
      c.quadraticCurveTo(432 + shift, 362, x + squeeze * .35, 628 - i * 2);
      c.stroke();
    }
    c.save(); c.beginPath(); c.rect(846, 48, 410, 602); c.clip();
    for (let i = 0; i < 25; i++) {
      const y = 74 + i * 22;
      const len = 94 + Math.sin(t * .52 + i * .31) * 52 + i * 2;
      c.strokeStyle = i % 4 === 0 ? "rgba(17,17,17,.74)" : "rgba(17,17,17,.34)";
      c.lineWidth = i % 4 === 0 ? 4 : 2;
      c.beginPath(); c.moveTo(872, y); c.lineTo(872 + len, y - 4); c.stroke();
    }
    c.restore();
    for (let i = 0; i < 13; i++) {
      const y = 82 + i * 45;
      c.strokeStyle = i % 2 ? "rgba(17,17,17,.5)" : "rgba(255,248,238,.8)";
      c.lineWidth = 1.5; c.beginPath(); c.moveTo(1216, y); c.lineTo(1238, y); c.stroke();
    }
    for (let i = 0; i < 26; i++) {
      const y = 82 + i * 21;
      c.strokeStyle = i % 5 === 0 ? "rgba(17,17,17,.62)" : "rgba(17,17,17,.28)";
      c.lineWidth = i % 5 === 0 ? 2.2 : 1.2;
      c.beginPath(); c.moveTo(1248, y); c.lineTo(i % 5 === 0 ? 1226 : 1238, y); c.stroke();
    }
    const mx = 360 + squeeze;
    commaShape(c, mx + 14, 31, "rgba(82,17,3,.30)");
    commaShape(c, mx - 9, 8, CREAM);
    commaShape(c, mx, 18, INK);
    c.save(); c.strokeStyle = "rgba(255,248,238,.25)"; c.lineWidth = 8; c.lineCap = "round";
    c.beginPath(); c.arc(mx + 150, 148, 103, -2.48, -1.2); c.stroke(); c.restore();
    headerPlane(c);
  }

  /* 08: an exact 500px circle, radial measuring marks, and cropped จบ. at the right edge */
  function scene8(c, t) {
    wash(c);
    plane(c, [[0,548],[640,462],[746,584],[612,660],[0,660]], BLUSH, "#ffb18b", 14, false);
    plane(c, [[640,-20],[1280,-20],[1280,118],[682,78]], "#fff8ee", BLUSH, 12, false);
    disc(c, 340, 346, 320, BLUSH, "#ffe3d4", 12, false);
    disc(c, 340, 346, 308, "#fff8ee", BLUSH, 0, false);
    c.save(); c.translate(340, 346); c.rotate(t * .075);
    for (let i = 0; i < 64; i++) {
      const a = i / 64 * TAU, long = i % 4 === 0;
      c.strokeStyle = long ? "rgba(17,17,17,.72)" : "rgba(17,17,17,.36)";
      c.lineWidth = long ? 2.8 : 1.5;
      c.beginPath(); c.moveTo(Math.cos(a) * (long ? 268 : 280), Math.sin(a) * (long ? 268 : 280));
      c.lineTo(Math.cos(a) * 298, Math.sin(a) * 298); c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(17,17,17,.5)"; c.lineWidth = 2;
    c.beginPath(); c.arc(340, 346, 254, 0, TAU); c.stroke();
    c.beginPath(); c.arc(340, 346, 312, 0, TAU); c.stroke();
    c.fillStyle = "rgba(84,17,3,.28)"; c.beginPath(); c.arc(355, 363, 250, 0, TAU); c.fill();
    const dg = c.createRadialGradient(256, 244, 12, 340, 346, 250);
    dg.addColorStop(0, "#3e2a23"); dg.addColorStop(.44, "#171311"); dg.addColorStop(1, "#030303");
    c.beginPath(); c.arc(340, 346, 250, 0, TAU); c.fillStyle = dg; c.fill();
    c.strokeStyle = "rgba(255,248,238,.28)"; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.arc(262, 270, 58, 0, TAU); c.fillStyle = "rgba(255,248,238,.09)"; c.fill();
    c.save(); c.strokeStyle = "rgba(255,248,238,.20)"; c.lineWidth = 7; c.lineCap = "round";
    c.beginPath(); c.arc(340, 346, 218, -2.55, -1.15); c.stroke(); c.restore();
    c.save(); c.strokeStyle = "rgba(17,17,17,.28)"; c.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(340 + Math.cos(a) * 70, 346 + Math.sin(a) * 70); c.lineTo(340 + Math.cos(a) * 82, 346 + Math.sin(a) * 82); c.stroke(); }
    c.restore();
    const a = t * .42; c.beginPath(); c.arc(340 + Math.cos(a) * 312, 346 + Math.sin(a) * 312, 8, 0, TAU);
    c.fillStyle = CREAM; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    heightWord(c, "จบ.", 310, 866, 386, {wt:800}, INK, true, [13, 15, "rgba(83,17,3,.30)"]);
    copyPlane(c, [[754,80],[1252,74],[1252,374],[760,380]]);
    headerPlane(c);
  }

  const scenes = [null, scene1, scene2, scene3, scene4, scene5, scene6, scene7, scene8];
  live.canvas(".kt-field", (c, w, h, t, p, dt) => {
    field.now = t;
    stage(c, w, h, () => scenes[+c.canvas.dataset.scene](c, t, dt));
  }, { rest: 4 });

  const tone = document.getElementById("ktTone"), note = document.getElementById("ktNote");
  const ktWV = document.getElementById("ktWV"), ktDV = document.getElementById("ktDV");
  const railW = document.getElementById("ktRailW"), railD = document.getElementById("ktRailD");
  const knobW = document.getElementById("ktW"), knobD = document.getElementById("ktD");
  const redrawActive = n => {
    const el = document.querySelector('.kt-field[data-scene="' + n + '"]');
    if (live.still() && el && el.redraw) el.redraw();
  };
  function setTone() {
    const a = field.w < 350 ? "บาง" : field.w < 700 ? "มั่นคง" : "หนัก";
    const b = field.d < 70 ? "แคบ" : field.d < 118 ? "พอดี" : "กว้าง";
    tone.textContent = a + " · " + b;
    note.textContent = field.w < 350
      ? (field.d >= 118 ? "เส้นบางที่แผ่ออกเต็มความกว้างจนเสียงโปร่ง" : "เส้นบางที่ยังชิดกันจนเสียงเบา")
      : field.w >= 700
        ? (field.d >= 118 ? "แท่งหมึกหนาแผ่กว้างจนกลายเป็นเสียงหนักแน่น" : "แท่งหมึกหนาแต่บีบแคบจนกลายเป็นเสียงกระชับ")
        : (field.d >= 118 ? "น้ำหนักกลางที่แผ่ออกกว้างจนอ่านสบาย" : field.d < 70 ? "น้ำหนักกลางในช่องแคบที่ยังอ่านได้ชัด" : "น้ำหนักและความกว้างกำลังหาเสียงที่พอดี");
    ktWV.textContent = String(field.w); ktDV.textContent = String(field.d);
  }
  live.drag(knobW, {
    label: "น้ำหนักตัวอักษร", min: 100, max: 1000, step: 5, value: 500, axis: "x",
    track: railW, text: v => "น้ำหนัก " + v,
    input: (v, quiet) => {
      field.w = v; const p = (v - 100) / 900 * 100;
      railW.style.setProperty("--fill", p + "%"); railW.style.setProperty("--p", p + "%"); knobW.style.left = p + "%";
      setTone(); redrawActive(3);
    }
  });
  live.drag(knobD, {
    label: "ความกว้างตัวอักษร", min: 25, max: 151, step: 1, value: 100, axis: "x",
    track: railD, text: v => "ความกว้าง " + v,
    input: (v, quiet) => {
      field.d = v; const p = (v - 25) / 126 * 100;
      railD.style.setProperty("--fill", p + "%"); railD.style.setProperty("--p", p + "%"); knobD.style.left = p + "%";
      setTone(); redrawActive(3);
    }
  });

  const raceBox = document.getElementById("ktRacers"), raceRead = document.getElementById("ktRead");
  const raceWords = ["เร็ว", "ช้า", "หนัก", "เบา"];
  const raceButtons = [...raceBox.querySelectorAll("button")];
  live.keep(raceBox);
  raceButtons.forEach((button, i) => button.addEventListener("click", () => {
    field.stop[i] = !field.stop[i];
    button.setAttribute("aria-pressed", String(field.stop[i]));
    const paused = field.stop.filter(Boolean).length;
    raceRead.textContent = field.stop[i]
      ? "หยุดคำว่า " + raceWords[i] + (paused === 4 ? " · ทั้งสี่คำนิ่งแล้ว" : " · อีก" + (4 - paused) + "คำยังวิ่งต่อ")
      : "คำว่า " + raceWords[i] + " วิ่งต่อจากจุดเดิม";
    live.say(raceRead.textContent);
    redrawActive(6);
  }));
  if (live.still()) raceButtons.forEach(button => button.setAttribute("aria-pressed", "false"));

  const warm = () => { rowCache.forEach(slot => { slot.key = ""; }); digitCache.forEach(slot => { slot.key = ""; }); countCache.key = ""; document.querySelectorAll(".kt-field").forEach(el => el.redraw && el.redraw()); };
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(warm);
    if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", warm);
  }
  setTone();
})();
`,
};
