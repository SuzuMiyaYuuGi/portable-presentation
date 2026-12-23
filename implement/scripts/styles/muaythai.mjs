// Muay Thai Ring: one continuous fight-night arena, rebuilt around full, human figures.
// Drawing plan (1280x720 stage; all sizes in px):
// 1 cover — red ring fills the frame; ropes x510..1070 at y170/280/390/500, posts x470/1090; two 560-high athletes
//   stand at x700/1000, feet y620, under a beam from x820/y42; crowd below y585; title stays calm at x56..456/y96..390.
// 2 tape — the same ring cropped wide; title x250..1030/y68..142, first rope lowered to y170; two 560-high fighters
//   at x105/1175 behind a torn cream measuring tape x250..1030/y174..530; light sweeps from x640; paper fibres and ticks.
// 3 signature — one 560-high front-three-quarter athlete at x925, feet y640, facing left; eight poses move the lead
//   or rear arm/leg for jab, cross, hook, elbow, upper, knee, fly knee and kick; a gold impact burst moves with the lit
//   zone; controls stay x56..506/y448..552 and the full head, torso, shorts, legs and feet stay inside y80..640.
// 4 footwork — top-down 760x510 ring at x830/y350 with four ropes and red/blue pads; six footprints follow a curved
//   path; two top-view athletes show open shoulders, gloves, headgear and prajioud; moving marker follows the route.
// 5 rounds — five 136-wide brass bells hang at x240..1040/y286 from a beam y168; warm bulbs above, cool rim left,
//   five score bars and numerals in y430..550; clappers, rope and light move slowly.
// 6 hand wrap — one large side-view forearm and hand at x820..1120/y120..620, with five separate fingers and thumb;
//   six cream cloth turns grow from wrist toward palm as the round advances, active turn turns gold; tail sways and a
//   canvas round badge repeats the step number, while DOM controls remain x56..466/y552..608.
// 7 camp day — morning sun x1090/y105, three leather heavy bags x680..1070/y240..470, road from x400/y575 to 1280/y520,
//   runner on the road and a six-knot rope x440..1260/y420; left text column stays x56..416; bags and rope breathe.
// 8 close — title and closing line stay x90..720/y96..360; bell moves to x920/y410, empty stool to x1120/y470, and
//   four ropes occupy only x760..1280/y350..610; single overhead light, worn floor and a quiet gold reflection.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "muaythai", S = `[data-style="${id}"]`;
const BG = "#7d1420", NAVY = "#0f1a33", GOLD = "#f2c230", CREAM = "#f7efe0", BLACK = "#1c1c1c";
const RED = "#b7202e", BLUE = "#31599f", RUST = "#4b111c", SAND = "#d7b884";
const N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "");

const s = (n, section, body) => slide({
  cls: `mt mt${n}`,
  brand: "ค่ายเสือหมอบ",
  section,
  foot: "เรื่องแต่งสำหรับสาธิต · ตัวเลขจำลอง",
  n,
  total: N,
  back: `<canvas class="mt-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const strikes = [
  ["หมัดตรง", "ศีรษะ", "42", "78", "1", "lead"],
  ["หมัดข้าม", "คาง", "68", "72", "2", "cross"],
  ["หมัดสอยดาว", "ชายโครง", "74", "48", "3", "hook"],
  ["ศอกตัด", "คิ้ว", "86", "38", "4", "elbow"],
  ["ศอกงัด", "กระดูกซี่โครง", "81", "34", "4", "upper"],
  ["เข่าตรง", "ท้อง", "92", "62", "5", "knee"],
  ["เข่าลอย", "อก", "88", "66", "5", "fly"],
  ["เตะขวาง", "ชายโครง", "96", "94", "6", "kick"],
];
const strikeHtml = `<div class="mt-strike" id="mtStrike">${strikes.map((x,i)=>`<button type="button" aria-label="เลือก${x[0]}">${x[0]}</button>`).join("")}</div>`;

const tape = [
  ["ส่วนสูง", "178", "181", "ซม."],
  ["ระยะเอื้อม", "184", "187", "ซม."],
  ["น้ำหนักก่อนชั่ง", "61.2", "60.4", "กก."],
  ["ซ้อมในค่าย", "7", "9", "ปี"],
  ["ชนะติดกัน", "5", "4", "ไฟต์"],
];
const tapeHtml = `<div class="mt-paper"><div class="mt-tape" id="mtTape">${tape.map(([k,a,b,u])=>`<div class="mt-trow"><b>${a}<small>${u}</small></b><span>${k}</span><b>${b}<small>${u}</small></b></div>`).join("")}</div></div>`;

const rounds = [
  ["1", "29", RED], ["2", "28", BLUE], ["3", "30", GOLD], ["4", "27", RED], ["5", "30", BLUE],
];
const roundsHtml = `<div class="mt-rounds" aria-label="คะแนนห้ายก">${rounds.map(([r,p])=>`<div><span>ยก ${r}</span><b>${p}</b><small>แต้ม</small></div>`).join("")}</div>`;

const wraps = [
  ["เริ่มจับปลายผ้า", "ล็อกปลายด้วยนิ้วโป้ง เปิดช่องให้กระดูกข้อมือเคลื่อนได้"],
  ["พันหลังมือหนึ่งรอบ", "ดึงพอตึงแต่ไม่บีบ แนวผ้าทับกันเพียงครึ่งเส้น"],
  ["ปิดข้อพับนิ้ว", "เว้นผิวข้างนิ้วไว้ให้กำมือได้เต็มที่"],
  ["ข้ามฝ่ามือด้านตรงข้าม", "รักษาแถบหนาที่สุดไว้ตรงสันมือและข้อนิ้ว"],
  ["ล็อกข้อมือสองรอบ", "แกว่งข้อมือแล้วตรวจว่าผ้าไม่เลื่อนหรือกดเส้นเลือด"],
  ["ยึดปลายที่หลังมือ", "ดึงปลายลงด้านใน ตรวจปลายไม่รบกวนเวลากำหมัด"],
];
wraps[3][0] = "ข้ามฝ่ามือด้านตรงข้าม";
wraps[3][1] = "รักษาแถบหนาที่สุดไว้ตรงสันมือและข้อนิ้ว";
const wrapHtml = `<div class="mt-wrapctl"><button type="button" id="mtPrev" aria-label="ดูรอบพันผ้าถัดไปจากด้านหลัง">รอบก่อน</button><button type="button" id="mtNext" aria-label="ดูรอบพันผ้าถัดไป">รอบถัดไป</button></div>`;

export default {
  id,
  name: "Muay Thai Ring",
  category: "sport",
  register: "community",
  transition: "shutter",
  fonts: "https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=K2D:wght@400;600&family=Pattaya&display=swap",
  icons: [["bell-ringing", "fill"]],
  routing: {
    useWhen: "ประชาสัมพันธ์ค่ายหรือคืนชกเพื่อชุมชน เล่าเส้นทางนักกีฬา และอธิบายเทคนิคแบบเห็นร่างกายและจังหวะ",
    fonts: "Pattaya · Alfa Slab One EN · K2D TH",
    grammar: "เวทีมวยโปสเตอร์สีแดงมีเชือกและเสามุมเต็มจอ นักชกเป็นโครงร่างขนาดใหญ่ แสงเหนือเวทีและผ้าใบให้มิติ ข้อความอยู่บนพื้นที่สงบหรือกระดาษเทปของเวที เลือกอาวุธแล้วจุดปะทะกับตัวเลขจริงเปลี่ยนพร้อมกัน",
    avoid: "ตราสถาบันจริง เงินตรา ภาพถ่ายบุคคล คู่มือการขึ้นชก และตารางสถิติหนาแน่น",
  },
  css: tightCss(shellCss(id, { a1: GOLD, a2: NAVY, a3: CREAM, bg0: BG, bg1: "#4e101c", ink: CREAM, muted: "#e5c8b9", line: "rgba(242,194,48,.5)", soft: "#62111d" },
    { display: '"Pattaya","Alfa Slab One","K2D",sans-serif', stage: 660, sans: '"K2D","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG};color:${CREAM};overflow:hidden}
${S} .mt-scene{position:absolute;inset:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:1;color:${CREAM}}
${S} :is(h1,h2,h3){font-family:"Pattaya","Alfa Slab One",sans-serif;font-weight:400;color:${CREAM};line-height:1.34;letter-spacing:0;text-shadow:0 2px 0 #391018}
${S} h1{font-size:110px;line-height:1.18}
${S} h2{font-size:54px;line-height:1.34}
${S} .content p{font:600 19px/1.58 "K2D",sans-serif;color:${CREAM}}
${S} strong,b{font-weight:600}
${S} .mt-en{display:block;font:400 18px/1.3 "Alfa Slab One",serif;letter-spacing:.12em;color:${GOLD};margin-bottom:6px}
html${S}${S} .header{left:56px;top:24px;padding:0}
${S} .header .mark{width:34px;height:34px;color:${GOLD}}
${S} .brand-text strong{font:600 17px/1.35 "K2D",sans-serif;color:${CREAM};letter-spacing:.02em}
${S} .brand-text span{font:400 14px/1.35 "K2D",sans-serif;color:#f4dfd1}
html${S}${S} .footer{left:40px;right:40px;bottom:0;width:auto;height:60px;padding:0;border:0;background:none;color:#f2dfd0}
${S} .footer span{font:400 14px/1.4 "K2D",sans-serif;color:#f2dfd0;background:#351019;padding:6px 12px;border-radius:2px;box-shadow:0 5px 16px rgba(18,5,8,.35)}
@keyframes mtStamp{0%{opacity:1;transform:translateY(-16px) rotate(.45deg) scale(1.04)}66%{opacity:1;transform:translateY(4px) rotate(-.2deg) scale(.992)}100%{opacity:1;transform:none;filter:none}}
@keyframes mtTapeIn{0%{opacity:0;transform:translateX(-26px) skewX(-5deg)}70%{opacity:1;transform:translateX(4px) skewX(1deg)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:mtStamp .78s cubic-bezier(.16,.82,.25,1) both}
${S} .slide.active [data-words] .w{animation:mtStamp .72s cubic-bezier(.16,.82,.25,1) both}
${S} :is(button,[role=slider]):focus-visible{outline:3px solid ${CREAM};outline-offset:4px}

/* 1 — poster title in the quiet left wall; fighters and ropes own the right */
${S} .mt1 .t{left:56px;top:96px;width:400px}
${S} .mt1 h1{font-size:110px;color:${GOLD};text-shadow:0 3px 0 #391018}
${S} .mt1 .t p{margin-top:14px;width:350px;font-size:20px}
${S} .mt-ticket{margin-top:22px;display:inline-grid;grid-template-columns:auto auto;gap:2px 14px;padding:10px 14px 8px;color:${BLACK};background:${GOLD};transform:rotate(-1.4deg);box-shadow:0 7px 0 #9d6f09,0 12px 24px rgba(25,5,9,.4)}
${S} .mt-ticket b{font:400 23px/1.25 "Alfa Slab One",serif}
${S} .mt-ticket span{font-size:15px;line-height:1.5}

/* 2 — cream paper tape is an actual object on the poster, not a translucent card */
${S} .mt2 .t{left:250px;top:68px;width:780px;text-align:center}
${S} .mt2 h2{color:${CREAM}}
${S} .mt-paper{left:250px;top:174px;width:780px;min-height:356px;padding:10px 0;box-sizing:border-box;background:${CREAM};color:${BLACK};transform:rotate(-.6deg);box-shadow:0 10px 0 rgba(60,10,18,.7),0 18px 32px rgba(15,4,8,.35)}
${S} .mt-tape{position:relative;width:100%;color:${BLACK}}
${S} .mt-trow{height:60px;display:grid;grid-template-columns:1fr 220px 1fr;align-items:center;border-bottom:1px dashed rgba(28,28,28,.36)}
${S} .mt-trow:last-child{border-bottom:0}
${S} .mt-trow b{font:400 32px/1.2 "Alfa Slab One",serif;color:${BLACK};white-space:nowrap}
${S} .mt-trow b:first-child{text-align:right;padding-right:28px}
${S} .mt-trow b:last-child{text-align:left;padding-left:28px}
${S} .mt-trow small{font:600 14px/1.2 "K2D",sans-serif;margin-left:6px}
${S} .mt-trow span{font:600 17px/1.4 "K2D",sans-serif;text-align:center;color:#4b3025}
${S} .mt2 .fine{left:300px;top:576px;width:680px;text-align:center;font-size:18px;color:${CREAM}}

/* 3 — strike map: controls and metrics stay left, the body target is x=760..1090 */
${S} .mt3 .t{left:56px;top:78px;width:470px}
${S} .mt3 h2{font-size:50px}
${S} .mt-now{left:56px;top:246px;width:450px}
${S} .mt-now span{display:block;font:600 15px/1.4 "K2D",sans-serif;color:${GOLD}}
${S} .mt-now b{display:block;font-family:"Pattaya",sans-serif;font-weight:400;font-size:56px;line-height:1.2;color:${CREAM}}
${S} .mt-metrics{left:56px;top:342px;width:450px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
${S} .mt-metric{border-left:2px solid ${GOLD};padding-left:11px}
${S} .mt-metric span{display:block;font:600 14px/1.35 "K2D",sans-serif;color:#f0d6c5}
${S} .mt-metric b{display:block;font:400 40px/1.18 "Alfa Slab One",serif;color:${CREAM};white-space:nowrap}
${S} .mt-metric small{font-size:16px;margin-left:3px}
${S} .mt-metric b span{display:inline;font:inherit;color:inherit}
${S} .mt-strike{left:56px;top:448px;width:450px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
${S} .mt-strike button{min-width:0;height:52px;padding:0 5px;border:1px solid rgba(247,239,224,.48);background:#3e101a;color:${CREAM};font:600 16px/1.25 "K2D",sans-serif;cursor:pointer}
${S} .mt-strike button[aria-pressed=true]{background:${GOLD};color:${BLACK};border-color:${GOLD};box-shadow:0 5px 0 #9e7008}
${S} .mt3 .say{left:56px;top:588px;width:450px;font-size:18px;line-height:1.45;color:#f2ddcc}

/* 4 — the ring plan owns the right two thirds; facts stack like coaching notes */
${S} .mt4 .t{left:56px;top:82px;width:390px}
${S} .mt4 .facts{left:56px;top:238px;width:354px;display:grid;gap:13px}
${S} .mt-fact{padding:0 0 0 13px;border-left:2px solid ${GOLD}}
${S} .mt-fact span{display:block;font:600 14px/1.35 "K2D",sans-serif;color:#f0d6c5}
${S} .mt-fact b{display:block;font-family:"Pattaya",sans-serif;font-weight:400;font-size:27px;line-height:1.28;color:${CREAM}}
${S} .mt4 .note{left:56px;top:538px;width:350px;font-size:18px;line-height:1.48}

/* 5 — five bells and five score columns use the same centre positions */
${S} .mt5 .t{left:265px;top:52px;width:750px;text-align:center}
${S} .mt5 h2{font-size:50px}
${S} .mt-rounds{left:145px;top:430px;width:990px;display:grid;grid-template-columns:repeat(5,1fr);gap:20px;text-align:center}
${S} .mt-rounds>div{display:grid;gap:3px}
${S} .mt-rounds span{display:block;font:600 14px/1.35 "K2D",sans-serif;color:${GOLD};line-height:1.35}
${S} .mt-rounds b{display:block;font:400 52px/1.24 "Alfa Slab One",serif;color:${CREAM};text-shadow:0 2px 0 #391018}
${S} .mt-rounds small{display:block;font:600 14px/1.35 "K2D",sans-serif;color:#edd4c4}
${S} .mt5 .say{left:250px;top:578px;width:780px;text-align:center;font-size:18px}

/* 6 — six turns on one forearm, with honest previous/next controls */
${S} .mt6 .t{left:56px;top:82px;width:480px}
${S} .mt-wrapread{left:56px;top:236px;width:410px}
${S} .mt-wrapread>span{display:block;font:600 15px/1.4 "K2D",sans-serif;color:${GOLD}}
${S} .mt-wrapread b #mtWrapNo{display:inline;font:inherit;line-height:inherit;color:inherit}
${S} .mt-wrapread b{display:flex;align-items:flex-end;gap:12px;font:400 88px/1.22 "Alfa Slab One",serif;color:${CREAM};text-shadow:0 3px 0 #391018}
${S} .mt-wrapread small{font-family:"Pattaya",sans-serif;font-size:30px;line-height:1.2;color:${CREAM};padding-bottom:10px}
${S} .mt-wrapdesc{left:56px;top:382px;width:392px}
${S} .mt-wrapdesc b{display:block;font-family:"Pattaya",sans-serif;font-weight:400;font-size:31px;line-height:1.3;color:${GOLD}}
${S} .mt-wrapdesc p{margin-top:7px;font-size:18px;line-height:1.5}
${S} .mt-wrapctl{left:56px;top:552px;width:410px;display:flex;gap:14px}
${S} .mt-wrapctl button{flex:1;height:56px;border:1px solid ${GOLD};background:#40101a;color:${CREAM};font:600 17px/1 "K2D",sans-serif;cursor:pointer;box-shadow:0 5px 0 rgba(53,11,20,.9)}
${S} .mt-wrapctl button:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(53,11,20,.9)}

/* 7 — rope knots chart the camp day; three written beats sit outside the drawing */
${S} .mt7 .t{left:56px;top:76px;width:360px}
${S} .mt7 h2{font-size:50px}
${S} .mt7 .camp{left:56px;top:230px;width:360px;display:grid;gap:17px}
${S} .mt-time{padding-left:14px;border-left:2px solid ${GOLD}}
${S} .mt-time b{display:block;font:400 30px/1.2 "Alfa Slab One",serif;color:${GOLD}}
${S} .mt-time span{display:block;margin-top:2px;font:600 18px/1.4 "K2D",sans-serif;color:${CREAM}}
${S} .mt7 .say{left:56px;top:476px;width:360px;font-size:18px;line-height:1.48}

/* 8 — one bell, one empty stool, one sentence */
${S} .mt8 .t{left:90px;top:96px;width:650px}
${S} .mt8 h1{font-size:104px;color:${GOLD};text-shadow:0 6px 0 #381017}
${S} .mt8 .t p{width:390px;margin-top:18px;font-size:20px}

@media(max-width:720px){
  ${S} .mt-scene{position:relative;inset:auto!important;width:100%;max-width:100%;height:auto;aspect-ratio:16/9}
  ${S} .slide{padding-top:0!important;overflow:visible!important}
  html${S}${S} .header{position:relative;inset:auto;padding:12px 22px 6px;align-items:center}
  ${S} .brand-text strong{font-size:16px}${S} .brand-text span{font-size:14px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 10px}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;padding:10px 22px!important}
  ${S} :is(h1,h2){text-align:left!important;font-size:48px!important;line-height:1.3}
  ${S} .mt1 h1,.mt8 h1{font-size:56px!important}
  ${S} .content p{font-size:18px}
  ${S} .mt1 .t p,.mt2 .fine,.mt4 .note,.mt7 .say,.mt8 .t p{width:auto!important}
  ${S} .mt-ticket{margin-top:12px}
  ${S} .mt2 .t{text-align:left!important}
  ${S} .mt-paper{transform:none!important;min-height:0;padding:12px 0!important}${S} .mt-tape{display:grid;gap:4px}
  ${S} .mt-trow{height:auto;min-height:52px;grid-template-columns:1fr 1.2fr 1fr;gap:8px}
  ${S} .mt-trow b{font-size:25px}.mt-trow b:first-child{padding-right:8px}.mt-trow b:last-child{padding-left:8px}
  ${S} .mt-strike{grid-template-columns:repeat(2,1fr)}
  ${S} .mt-strike button{height:54px;font-size:16px}
  ${S} .mt-rounds{grid-template-columns:repeat(5,1fr);gap:4px}
  ${S} .mt-rounds b{font-size:37px}${S} .mt-rounds span,.mt-rounds small{font-size:13px}
  ${S} .mt-wrapctl button{height:56px}
  ${S} .mt-metrics{grid-template-columns:repeat(3,1fr)}
  ${S} .mt-metric b{font-size:40px}
  ${S} .mt-rounds{text-align:left!important}
  ${S} .mt5 .say,.mt2 .fine{text-align:left!important}
}
`),
  slides: [
    s(1, "คืนชกชุมชน", `<div class="t"><span class="mt-en">ศึกค่ายเสือหมอบ</span><h1 data-words>ฝ่ามือ<br>เป็นจังหวะ</h1><p data-animate>ค่ายเสือหมอบชวนทั้งย่านมาดูสองนักชกจากละแวกเดียวกัน เริ่มจับมือ ส่งแรง แล้วกลับมาสงบในห้ายก</p><div class="mt-ticket" data-animate><b>19:30</b><span>ลานโรงสีเก่า<br>เข้าฟรีทุกที่นั่ง</span></div></div>`),
    s(2, "ตารางเทียบร่างกาย", `<div class="t"><h2 data-words>ต่างคน ต่างช่วงตัว</h2></div>${tapeHtml}<p class="fine" data-animate>ตัวเลขจากบันทึกซ้อมร่วมของค่าย ก่อนชั่งน้ำหนักอย่างเป็นทางการ</p>`),
    s(3, "แผนที่การชก", `<div class="t"><h2 data-words>แปดอาวุธ<br>หนึ่งจังหวะพอ</h2></div><div class="mt-now"><span>อาวุธที่เลือก</span><b id="mtWeapon">หมัดตรง</b></div><div class="mt-metrics"><div class="mt-metric"><span>แรงกระทบ</span><b><span id="mtForce">42</span><small>%</small></b></div><div class="mt-metric"><span>ระยะเอื้อม</span><b><span id="mtReach">78</span><small>ซม.</small></b></div><div class="mt-metric"><span>แต้มเสี่ยง</span><b id="mtScore">1</b></div></div>${strikeHtml}<p class="say" id="mtSay" aria-live="polite">เป้าอยู่ที่ศีรษะ ใช้แรงพอให้คู่ชกเสียจังหวะ</p>`),
    s(4, "เดินเท้า", `<div class="t"><h2 data-words>เดินจากมุม<br>ถึงกลางเวที</h2></div><div class="facts"><div class="mt-fact"><span>หกก้าวพอดี</span><b>ซ้าย 4 · ขวา 2</b></div><div class="mt-fact"><span>ระยะทางรวม</span><b>3.8 เมตร</b></div><div class="mt-fact"><span>เวลาที่ใช้</span><b>2.6 วินาที</b></div></div><p class="note" data-animate>ทุกก้าวยังอยู่บนเส้นเชือกในใจ ไม่ก้าวไขว้จนพลิกบ่า ปลายทางคือจุดที่หมัดตรงไปถึงก่อน</p>`),
    s(5, "ห้ายก", `<div class="t"><h2 data-words>ห้ายก วัดกันที่ความนิ่ง</h2></div>${roundsHtml}<p class="say" data-animate>คะแนนสมมติจากกรรมการสามคน คะแนนรวม 144 แต่ผลยังเปิดให้ทุกฝ่ายตรวจทานกัน</p>`),
    s(6, "ผ้าพันมือ", `<div class="t"><h2 data-words>พันให้แน่น<br>แต่ยังกำได้</h2></div><div class="mt-wrapread"><span>ผ้าพันมือรอบที่</span><b><span id="mtWrapNo">1</span><small>จาก 6</small></b></div><div class="mt-wrapdesc"><b id="mtWrapTitle">${wraps[0][0]}</b><p id="mtWrapDesc">${wraps[0][1]}</p></div>${wrapHtml}`),
    s(7, "วันในค่าย", `<div class="t"><h2 data-words>เช้าถึงค่ำ<br>เชือกเส้นเดียว</h2></div><div class="camp"><div class="mt-time"><b>05:30</b><span>ตื่น วิ่งรอบคลอง 6 กิโลเมตร</span></div><div class="mt-time"><b>16:30</b><span>ซ้อม 5 ยก เน้นจังหวะเท้า</span></div><div class="mt-time"><b>20:00</b><span>ทาเหลือง พันมือ แล้วกลับบ้าน</span></div></div><p class="say" data-animate>แต่ละปมคืองานหนึ่งช่วง เชือกไม่เคยตึงตลอดวัน แต่ไม่เคยขาดจากมือ</p>`),
    s(8, "ปิดคืนชก", `<div class="t"><h1 data-words>คืนนี้<br>พอแล้ว</h1><p data-animate>ระฆังดังขึ้น ม้านั่งยังอุ่น เช้าพรุ่งนี้ทุกคนกลับมาซ้อมอีกครั้ง</p></div>`),
  ].join(""),
  script: tightJs(liveJs + String.raw`
{
  const C={red:"#7d1420",deep:"#44101b",navy:"#0f1a33",gold:"#f2c230",cream:"#f7efe0",black:"#1c1c1c",blue:"#31599f",red2:"#b7202e",sand:"#d7b884"};
  const M=Math.PI*2;
  let strikeIndex=0,wrapIndex=0;
  const strikeData=[["หมัดตรง","ศีรษะ","42","78","1","lead"],["หมัดข้าม","คาง","68","72","2","cross"],["หมัดสอยดาว","ชายโครง","74","48","3","hook"],["ศอกตัด","คิ้ว","86","38","4","elbow"],["ศอกงัด","กระดูกซี่โครง","81","34","4","upper"],["เข่าตรง","ท้อง","92","62","5","knee"],["เข่าลอย","อก","88","66","5","fly"],["เตะขวาง","ชายโครง","96","94","6","kick"]];
  const roundData=[["1","29",C.red2],["2","28",C.blue],["3","30",C.gold],["4","27",C.red2],["5","30",C.blue]];
  const wrapData=[["เริ่มจับปลายผ้า","ล็อกปลายด้วยนิ้วโป้ง เปิดช่องให้กระดูกข้อมือเคลื่อนได้"],["พันหลังมือหนึ่งรอบ","ดึงพอตึงแต่ไม่บีบ แนวผ้าทับกันเพียงครึ่งเส้น"],["ปิดข้อพับนิ้ว","เว้นผิวข้างนิ้วไว้ให้กำมือได้เต็มที่"],["ข้ามฝ่ามือด้านตรงข้าม","รักษาแถบหนาที่สุดไว้ตรงสันมือและข้อนิ้ว"],["ล็อกข้อมือสองรอบ","แกว่งข้อมือแล้วตรวจว่าผ้าไม่เลื่อนหรือกดเส้นเลือด"],["ยึดปลายที่หลังมือ","ดึงปลายลงด้านใน ตรวจปลายไม่รบกวนเวลากำหมัด"]];
  const ease=live.ease, mix=live.mix, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const line=(c,x1,y1,x2,y2,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const glow=(c,x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.45,col);g.addColorStop(1,"rgba(0,0,0,0)");c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,M);c.fill();c.globalAlpha=1};
  const floor=(c,w,h)=>{const g=c.createLinearGradient(0,h*.56,0,h);g.addColorStop(0,"#4a111c");g.addColorStop(.35,"#7d1420");g.addColorStop(1,"#2a0c15");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<13;i++){const y=h*.57+i*i*.8;line(c,0,y,w,y,"rgba(247,239,224,"+(.025+i*.002)+")",1)}for(let i=0;i<7;i++)line(c,w*(.07+i*.14),h*.58,60+i*190,h,"rgba(28,28,28,.13)",1)};
  const print=c=>{const r=live.rand(31);for(let i=0;i<90;i++){const x=r()*1280,y=40+r()*640,s=.5+r()*1.7;c.fillStyle="rgba(247,239,224,"+(.025+r()*.065)+")";c.beginPath();c.ellipse(x,y,s*2,s*.45,-.4,0,M);c.fill()}for(let i=0;i<14;i++){const x=70+r()*1140;line(c,x,45+r()*590,x+12+r()*26,50+r()*590,"rgba(20,8,10,.12)",1)}};
  const beam=(c,x,top,spread,alpha)=>{const g=c.createLinearGradient(x,top,x,700);g.addColorStop(0,"rgba(255,224,150,"+alpha+")");g.addColorStop(.35,"rgba(242,194,48,"+(alpha*.32)+")");g.addColorStop(1,"rgba(242,194,48,0)");c.fillStyle=g;c.beginPath();c.moveTo(x-34,top);c.lineTo(x+34,top);c.lineTo(x+spread,700);c.lineTo(x-spread,700);c.closePath();c.fill();glow(c,x,top,76,"#ffd468",.46)};
  const rope=(c,x1,y1,x2,y2,sag,th,hi,wave=0)=>{const pts=[];for(let i=0;i<=36;i++){const u=i/36,y=y1+(y2-y1)*u+Math.sin(u*Math.PI)*(sag+wave);pts.push(x1+(x2-x1)*u,y)}c.lineJoin="round";c.lineCap="round";c.beginPath();for(let i=0;i<pts.length;i+=2){i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[i],pts[i+1])}c.strokeStyle="rgba(15,5,8,.5)";c.lineWidth=th+9;c.stroke();c.strokeStyle=C.black;c.lineWidth=th;c.stroke();c.strokeStyle=hi;c.lineWidth=Math.max(2,th*.15);c.beginPath();for(let i=0;i<pts.length;i+=2){const y=pts[i+1]-th*.22;i?c.lineTo(pts[i],y):c.moveTo(pts[i],y)}c.stroke();for(let i=2;i<pts.length-2;i+=8){const x=pts[i],y=pts[i+1],a=-.7;line(c,x-4,y-3,x+4,y+3,"rgba(247,239,224,.22)",1.2)}};
  const post=(c,x,y,h,col,side)=>{c.fillStyle="rgba(15,5,8,.45)";c.fillRect(x+12,y+12,34,h);const g=c.createLinearGradient(x,0,x+38,0);g.addColorStop(0,col);g.addColorStop(.48,"#f7efe0");g.addColorStop(.56,col);g.addColorStop(1,"#350e17");c.fillStyle=g;rr(c,x,y,38,h,8);c.fill();c.fillStyle=side==="red"?"#d43b36":"#4475bd";for(let q=0;q<5;q++){rr(c,x-4,y+45+q*92,46,70,11);c.fill()}for(let q=0;q<5;q++){c.fillStyle="rgba(247,239,224,.38)";c.fillRect(x+7,y+58+q*92,6,42);c.fillStyle="rgba(18,7,10,.35)";c.fillRect(x+26,y+62+q*92,5,38)}glow(c,x+19,y,45,C.gold,.2)};
  const crowd=(c,t,base)=>{const r=live.rand(19);for(let row=0;row<3;row++){for(let i=0;i<22;i++){const x=-35+i*63+row*19+(r()-.5)*18,y=base+row*24+(r()-.5)*8+(i%4)*2;const bob=Math.sin(t*.7+i*.9+row)*1.6;c.fillStyle=["#170c12","#210e16","#32111a"][row];c.beginPath();c.ellipse(x,y+bob,15,20,0,0,M);c.fill();c.beginPath();c.arc(x,y-21+bob,9,0,M);c.fill();if(i%7===0){c.fillStyle=C.gold;c.beginPath();c.arc(x+6,y-18+bob,2,0,M);c.fill()}}}};
  const fiber=(c,x,y,w,h,col,a)=>{c.fillStyle="rgba(255,255,255,"+a+")";c.fillRect(x,y,w,h);c.fillStyle=col};
  const bodyPath=(c,fn,fill,stroke,lw)=>{c.beginPath();fn();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.stroke()}};

  const poseLib={
    guard:{a:[[-50,-410],[-76,-345],[-47,-302]],b:[[50,-410],[45,-348],[25,-382]],ga:[-38,-284],gb:[13,-398],al:[[22,-188],[72,-150],[38,-45]],af:[42,-22],ar:[[-25,-188],[-55,-92],[-45,0]],rf:[-36,2],hit:[-28,-510]},
    jab:{a:[[-50,-410],[-76,-345],[-47,-302]],b:[[50,-410],[100,-402],[145,-398]],ga:[-38,-284],gb:[170,-398],al:[[22,-188],[54,-92],[44,0]],af:[52,2],ar:[[-25,-188],[-60,-92],[-55,0]],rf:[-47,2],hit:[170,-400]},
    cross:{a:[[-50,-410],[5,-392],[75,-380]],b:[[50,-410],[45,-348],[25,-382]],ga:[106,-376],gb:[13,-398],al:[[22,-188],[58,-96],[48,-10]],af:[56,-8],ar:[[-25,-188],[-62,-94],[-50,-18]],rf:[-43,-16],hit:[110,-380]},
    hook:{a:[[-50,-410],[-76,-345],[-47,-302]],b:[[50,-410],[100,-365],[140,-405]],ga:[-38,-284],gb:[155,-422],al:[[22,-188],[56,-96],[46,0]],af:[54,2],ar:[[-25,-188],[-58,-92],[-48,0]],rf:[-39,2],hit:[160,-420]},
    elbow:{a:[[-50,-410],[-72,-348],[-44,-305]],b:[[50,-410],[108,-372],[74,-425]],ga:[-35,-287],gb:[58,-448],al:[[22,-188],[58,-96],[48,0]],af:[56,2],ar:[[-25,-188],[-58,-92],[-48,0]],rf:[-39,2],hit:[110,-372]},
    upper:{a:[[-50,-410],[10,-345],[58,-395]],b:[[50,-410],[45,-348],[25,-382]],ga:[82,-420],gb:[13,-398],al:[[22,-188],[58,-96],[48,0]],af:[56,2],ar:[[-25,-188],[-58,-92],[-48,0]],rf:[-39,2],hit:[88,-425]},
    knee:{a:[[-50,-410],[8,-380],[48,-410]],b:[[50,-410],[94,-390],[75,-430]],ga:[56,-420],gb:[62,-442],al:[[22,-188],[105,-222],[82,-112]],af:[78,-78],ar:[[-25,-188],[-56,-94],[-48,0]],rf:[-39,2],hit:[108,-225]},
    fly:{a:[[-50,-410],[18,-360],[55,-312]],b:[[50,-410],[76,-360],[45,-312]],ga:[64,-300],gb:[34,-300],al:[[22,-188],[112,-280],[78,-185]],af:[72,-150],ar:[[-25,-188],[-56,-94],[-48,0]],rf:[-39,2],hit:[115,-282]},
    kick:{a:[[-50,-410],[-76,-345],[-47,-302]],b:[[50,-410],[45,-348],[25,-382]],ga:[-38,-284],gb:[13,-398],al:[[22,-188],[112,-250],[200,-318]],af:[225,-338],ar:[[-25,-188],[-56,-94],[-48,0]],rf:[-39,2],hit:[218,-326]}
  };
  const drawLimb=(c,pts,w,fill,edge)=>{
    c.save();c.lineCap="round";c.lineJoin="round";
    c.strokeStyle=edge;c.lineWidth=w+8;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.strokeStyle=fill;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.strokeStyle="rgba(247,239,224,.28)";c.lineWidth=Math.max(2,w*.17);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0]-2,p[1]-2):c.moveTo(p[0]-2,p[1]-2));c.stroke();
    c.restore();
  };
  const skinGrad=(c,a,b)=>{const g=c.createLinearGradient(-70,a,80,b);g.addColorStop(0,"#a86f50");g.addColorStop(.36,"#e2b383");g.addColorStop(.7,"#c18d63");g.addColorStop(1,"#774b3c");return g};
  const glove=(c,x,y,r,col,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.fillStyle="rgba(20,7,9,.28)";c.beginPath();c.ellipse(5,8,r*1.1,r*.88,0,0,M);c.fill();const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,"#fff2d0");g.addColorStop(.18,col);g.addColorStop(.78,col);g.addColorStop(1,"#431016");c.fillStyle=g;c.beginPath();c.moveTo(-r*.72,-r*.55);c.bezierCurveTo(-r*.35,-r*1.12,r*.55,-r*1.02,r*.82,-r*.35);c.bezierCurveTo(r*1.12,r*.12,r*.78,r*.84,r*.2,r*.9);c.bezierCurveTo(-r*.45,r*1.02,-r*.98,r*.56,-r*.88,-r*.06);c.closePath();c.fill();c.strokeStyle="rgba(247,239,224,.75)";c.lineWidth=Math.max(2,r*.12);c.stroke();c.fillStyle="rgba(247,239,224,.22)";c.beginPath();c.ellipse(-r*.2,-r*.3,r*.28,r*.18,-.45,0,M);c.fill();c.strokeStyle="rgba(28,28,28,.45)";c.lineWidth=Math.max(2,r*.1);c.beginPath();c.moveTo(r*.15,-r*.68);c.quadraticCurveTo(r*.58,-r*.2,r*.32,r*.52);c.stroke();c.fillStyle=col;c.beginPath();c.ellipse(-r*.82,r*.1,r*.34,r*.48,-.2,0,M);c.fill();c.restore()};
  const prajioud=(c,p0,p1,side)=>{const x=p0[0]+(p1[0]-p0[0])*.36,y=p0[1]+(p1[1]-p0[1])*.36;const a=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);c.save();c.translate(x,y);c.rotate(a);c.fillStyle=C.gold;c.fillRect(-8,-23,16,46);c.fillStyle="#fff0a2";c.fillRect(-5,-21,4,42);c.fillStyle=C.red2;c.fillRect(-9,-18,18,5);for(let i=0;i<3;i++){line(c,side*12+i*4,5,side*18+i*5,37,C.red2,3);c.fillStyle=C.gold;c.beginPath();c.arc(side*18+i*5,39,3,0,M);c.fill()}c.restore()};

  function fighter(c,x,groundY,s,dir,accent,pose,t,seed){
    const P=poseLib[pose]||poseLib.guard;
    const bob=Math.sin(t*1.25+seed)*2.2;
    c.save();c.translate(x,groundY+bob);c.scale(dir*s,s);
    c.fillStyle="rgba(12,4,7,.34)";c.beginPath();c.ellipse(0,5,118,18,0,0,M);c.fill();
    // back limbs first, then the open vest and bare torso
    drawLimb(c,P.a,34,skinGrad(c,-440,-285),"rgba(35,14,15,.85)");
    drawLimb(c,P.ar,48,skinGrad(c,-200,0),"rgba(35,14,15,.85)");
    // shorts: satin panels, waistband, side trim and folds
    const sg=c.createLinearGradient(-70,-240,72,-145);sg.addColorStop(0,"#5d0d18");sg.addColorStop(.32,accent);sg.addColorStop(.58,"#ef6b5c");sg.addColorStop(.8,accent);sg.addColorStop(1,"#380b14");
    bodyPath(c,()=>{c.moveTo(-48,-244);c.quadraticCurveTo(-8,-252,0,-236);c.lineTo(-8,-145);c.quadraticCurveTo(-40,-137,-66,-153);c.lineTo(-58,-204);c.closePath()},sg,C.cream,3);
    bodyPath(c,()=>{c.moveTo(0,-236);c.quadraticCurveTo(25,-251,48,-244);c.lineTo(59,-203);c.lineTo(68,-151);c.quadraticCurveTo(38,-137,8,-145);c.closePath()},sg,C.cream,3);
    for(let i=0;i<2;i++){line(c,-61+i*128,-145,-53+i*122,-151,i?C.gold:C.cream,8);line(c,-55+i*112,-236,-51+i*106,-148,"rgba(247,239,224,.42)",4)}
    c.strokeStyle="rgba(28,28,28,.35)";c.lineWidth=2.5;c.beginPath();c.moveTo(-35,-226);c.quadraticCurveTo(-30,-190,-43,-160);c.moveTo(34,-226);c.quadraticCurveTo(37,-190,45,-160);c.stroke();
    c.fillStyle=C.gold;c.fillRect(-52,-246,104,12);c.fillStyle=C.cream;c.fillRect(-6,-238,12,36);c.strokeStyle=C.gold;c.lineWidth=4;c.beginPath();c.moveTo(-2,-226);c.quadraticCurveTo(-22,-207,-19,-192);c.moveTo(2,-226);c.quadraticCurveTo(19,-207,20,-194);c.stroke();
    // bare torso with chest, ribs, abs and oblique planes
    const tg=skinGrad(c,-430,-235);bodyPath(c,()=>{c.moveTo(-58,-422);c.bezierCurveTo(-30,-447,29,-447,57,-419);c.bezierCurveTo(62,-370,51,-292,43,-239);c.quadraticCurveTo(0,-222,-44,-240);c.bezierCurveTo(-53,-290,-65,-364,-58,-422);c.closePath()},tg,C.cream,3);
    c.fillStyle="rgba(68,27,25,.3)";c.beginPath();c.ellipse(-36,-386,24,42,-.28,0,M);c.fill();c.beginPath();c.ellipse(36,-386,24,42,.28,0,M);c.fill();
    c.strokeStyle="rgba(78,36,31,.42)";c.lineWidth=3;c.beginPath();c.moveTo(-8,-420);c.quadraticCurveTo(-4,-378,0,-342);c.moveTo(-42,-360);c.quadraticCurveTo(-10,-346,0,-354);c.quadraticCurveTo(19,-344,43,-360);c.moveTo(-38,-312);c.quadraticCurveTo(-10,-299,0,-307);c.quadraticCurveTo(17,-298,39,-312);c.moveTo(-30,-267);c.quadraticCurveTo(0,-254,31,-268);c.stroke();
    c.fillStyle="rgba(255,244,220,.18)";c.beginPath();c.ellipse(-23,-385,20,30,-.25,0,M);c.fill();c.beginPath();c.ellipse(24,-385,20,30,.25,0,M);c.fill();
    // open sleeveless training vest on the outer planes, leaving the chest bare
    bodyPath(c,()=>{c.moveTo(-60,-423);c.lineTo(-39,-433);c.lineTo(-32,-250);c.lineTo(-50,-242);c.closePath()},C.navy,C.gold,3);
    bodyPath(c,()=>{c.moveTo(60,-423);c.lineTo(38,-433);c.lineTo(31,-250);c.lineTo(50,-242);c.closePath()},C.navy,C.gold,3);
    // front leg, foot wrap and front arm
    drawLimb(c,P.al,48,skinGrad(c,-210,-40),"rgba(35,14,15,.85)");
    c.save();c.translate(P.af[0],P.af[1]);c.rotate(P.af[0]>0?-.18:.18);c.fillStyle="#d3a074";c.beginPath();c.ellipse(0,0,34,15,0,0,M);c.fill();c.strokeStyle=C.cream;c.lineWidth=3;c.stroke();for(let i=0;i<3;i++){line(c,-16+i*13,-10,-12+i*13,10,C.cream,3)}c.restore();
    drawLimb(c,P.b,34,skinGrad(c,-430,-285),"rgba(35,14,15,.85)");
    prajioud(c,P.a[0],P.a[1],-1);prajioud(c,P.b[0],P.b[1],1);
    // ankle wraps and gloves
    for(let i=0;i<3;i++){const q=P.al[2],r=P.al[1];const u=.72+i*.09;line(c,r[0]+(q[0]-r[0])*u-18,r[1]+(q[1]-r[1])*u-8,r[0]+(q[0]-r[0])*u+18,r[1]+(q[1]-r[1])*u+8,C.cream,4)}
    glove(c,P.ga[0],P.ga[1],24,C.sand,-.2);glove(c,P.gb[0],P.gb[1],27,C.gold,pose==="kick"?.25:-.25);
    // neck and head: 75px tall including padded headgear
    c.fillStyle="#c18d63";rr(c,-20,-476,40,50,14);c.fill();c.strokeStyle=C.cream;c.lineWidth=2;c.stroke();
    const hg=c.createLinearGradient(-34,-548,34,-474);hg.addColorStop(0,"#e6b987");hg.addColorStop(.5,"#c38d64");hg.addColorStop(1,"#7d4c3b");c.fillStyle=hg;c.beginPath();c.moveTo(-29,-505);c.bezierCurveTo(-31,-543,16,-555,35,-525);c.bezierCurveTo(49,-505,42,-477,19,-465);c.bezierCurveTo(-6,-453,-29,-470,-33,-489);c.closePath();c.fill();c.strokeStyle="rgba(39,15,16,.8)";c.lineWidth=3;c.stroke();
    // padded training headgear, ear cups and crown pad
    c.strokeStyle=C.navy;c.lineWidth=17;c.beginPath();c.moveTo(-31,-500);c.bezierCurveTo(-35,-550,19,-568,39,-530);c.stroke();c.strokeStyle=C.gold;c.lineWidth=3;c.stroke();
    c.fillStyle=C.navy;c.beginPath();c.ellipse(-31,-500,12,22,0,0,M);c.fill();c.fillStyle=C.gold;c.beginPath();c.arc(-31,-500,5,0,M);c.fill();
    c.fillStyle=C.black;c.beginPath();c.moveTo(-30,-516);c.quadraticCurveTo(-12,-552,27,-542);c.quadraticCurveTo(12,-531,-1,-528);c.lineTo(-15,-507);c.closePath();c.fill();
    // mongkhon headband with knot and trailing tails
    c.strokeStyle=C.gold;c.lineWidth=10;c.beginPath();c.moveTo(-34,-514);c.quadraticCurveTo(1,-530,43,-512);c.stroke();c.strokeStyle="#fff0a2";c.lineWidth=3;c.stroke();
    c.fillStyle=C.red2;c.beginPath();c.arc(-28,-514,8,0,M);c.fill();c.strokeStyle=C.red2;c.lineWidth=5;c.beginPath();c.moveTo(-30,-508);c.quadraticCurveTo(-48,-478,-42,-452);c.moveTo(-25,-507);c.quadraticCurveTo(-39,-482,-31,-458);c.stroke();c.fillStyle=C.gold;c.beginPath();c.arc(-42,-451,4,0,M);c.fill();c.beginPath();c.arc(-31,-457,4,0,M);c.fill();
    // simplified face: brow, two eyes, nose, mouth and cheek shadow
    c.fillStyle="rgba(63,25,25,.28)";c.beginPath();c.ellipse(18,-490,17,18,-.15,0,M);c.fill();
    c.strokeStyle="#281315";c.lineWidth=4;c.lineCap="round";c.beginPath();c.moveTo(1,-512);c.lineTo(14,-514);c.moveTo(22,-514);c.lineTo(34,-511);c.stroke();
    c.fillStyle="#241013";c.beginPath();c.ellipse(8,-504,3.5,2.2,-.05,0,M);c.fill();c.beginPath();c.ellipse(27,-503,3.5,2.2,-.05,0,M);c.fill();c.strokeStyle="rgba(68,30,28,.8)";c.lineWidth=2.5;c.beginPath();c.moveTo(21,-500);c.lineTo(24,-486);c.lineTo(17,-484);c.stroke();c.beginPath();c.moveTo(6,-477);c.quadraticCurveTo(15,-473,24,-478);c.stroke();c.fillStyle="rgba(125,20,32,.35)";c.beginPath();c.ellipse(-9,-489,9,14,.2,0,M);c.fill();
    c.restore();
    return {x:x-145*s,y:groundY-560*s,w:310*s,h:560*s,pose};
  }

  function boxerTop(c,x,y,dir,t,accent){
    const bob=Math.sin(t*1.2+x)*1.2;c.save();c.translate(x,y+bob);
    c.fillStyle="rgba(12,4,7,.35)";c.beginPath();c.ellipse(18,14,74,40,-.25,0,M);c.fill();
    // top-view shoulders, open vest, satin shorts, headgear and gloves
    c.fillStyle=accent;c.beginPath();c.ellipse(0,14,42,25,-.25,0,M);c.fill();c.strokeStyle=C.gold;c.lineWidth=4;c.stroke();
    c.fillStyle=C.navy;c.beginPath();c.ellipse(-28,-3,22,17,-.25,0,M);c.fill();c.beginPath();c.ellipse(29,-3,22,17,-.25,0,M);c.fill();
    c.fillStyle="#d0a073";c.beginPath();c.ellipse(0,-8,36,24,-.3,0,M);c.fill();c.strokeStyle="rgba(66,28,26,.45)";c.lineWidth=3;c.beginPath();c.moveTo(0,-28);c.lineTo(0,9);c.stroke();
    c.strokeStyle=C.gold;c.lineWidth=7;c.beginPath();c.moveTo(-33,-6);c.lineTo(-53,18*dir);c.moveTo(29,-6);c.lineTo(55,-24*dir);c.stroke();c.strokeStyle=C.red2;c.lineWidth=4;c.beginPath();c.moveTo(-39,1);c.lineTo(-48,9*dir);c.moveTo(36,-10);c.lineTo(46,-17*dir);c.stroke();
    c.fillStyle=C.gold;c.beginPath();c.arc(-57,20*dir,16,0,M);c.fill();c.fillStyle=C.blue;c.beginPath();c.arc(58,-25*dir,16,0,M);c.fill();
    c.fillStyle=C.navy;c.beginPath();c.ellipse(0,-18,20,16,-.2,0,M);c.fill();c.fillStyle=C.gold;c.beginPath();c.ellipse(0,-18,13,9,-.2,0,M);c.fill();c.fillStyle=C.black;c.beginPath();c.arc(-2,-19,9,0,M);c.fill();c.strokeStyle=C.red2;c.lineWidth=4;c.beginPath();c.moveTo(-14,-16);c.lineTo(-28,-6);c.stroke();
    c.restore();
  }

  function bell(c,x,y,r,t,swing,label){
    c.save();c.translate(x,y);c.rotate(swing);
    const g=c.createLinearGradient(-r,0,r,0);g.addColorStop(0,"#7a5012");g.addColorStop(.3,C.gold);g.addColorStop(.58,"#fff0a2");g.addColorStop(.8,C.gold);g.addColorStop(1,"#71450b");
    c.fillStyle=g;c.beginPath();c.moveTo(-r*.47,-r*.6);c.bezierCurveTo(-r*.5,-r*1.2,0,-r*1.23,0,-r*1.23);c.bezierCurveTo(0,-r*1.23,r*.5,-r*1.2,r*.47,-r*.6);c.bezierCurveTo(r*.58,-r*.1,r*.95,r*.13,r*.92,r*.38);c.quadraticCurveTo(0,r*.58,-r*.92,r*.38);c.bezierCurveTo(-r*.95,r*.13,-r*.58,-r*.1,-r*.47,-r*.6);c.closePath();c.fill();
    c.strokeStyle="rgba(28,28,28,.55)";c.lineWidth=4;c.stroke();
    c.strokeStyle="rgba(247,239,224,.7)";c.lineWidth=r*.06;c.beginPath();c.arc(-r*.18,-r*.16,r*.34,.4,2.5);c.stroke();
    c.fillStyle=C.black;rr(c,-r*.15,-r*1.32,r*.3,r*.33,r*.08);c.fill();
    c.strokeStyle=C.cream;c.lineWidth=r*.07;c.beginPath();c.arc(0,r*.46,r*.42,.15,Math.PI-.15);c.stroke();
    c.fillStyle=C.red2;c.beginPath();c.arc(0,r*.46,r*.22,0,M);c.fill();c.fillStyle=C.gold;c.beginPath();c.arc(-r*.08,r*.39,r*.07,0,M);c.fill();
    for(let i=0;i<3;i++){line(c,-r*.62+i*7,r*.18,-r*.6+i*7,r*.34,"rgba(255,240,162,.45)",2)}
    c.restore();
  }

  function wrappedHand(c,x,y,s,step,t){
    const active=Math.max(0,Math.min(5,step));
    c.save();c.translate(x,y);c.rotate(-.12);c.scale(s,s);
    c.fillStyle="rgba(9,3,5,.38)";c.beginPath();c.ellipse(18,255,138,32,0,0,M);c.fill();
    // forearm from the lower edge into the wrist
    const fg=c.createLinearGradient(-85,40,95,250);fg.addColorStop(0,"#d5a276");fg.addColorStop(.42,"#edc397");fg.addColorStop(.76,"#b77f5d");fg.addColorStop(1,"#684139");bodyPath(c,()=>{c.moveTo(-63,78);c.bezierCurveTo(-81,146,-88,220,-67,285);c.lineTo(70,285);c.bezierCurveTo(93,205,96,130,72,60);c.closePath()},fg,"rgba(40,15,16,.85)",4);
    c.strokeStyle="rgba(255,244,220,.24)";c.lineWidth=7;c.beginPath();c.moveTo(-37,92);c.quadraticCurveTo(-49,171,-34,256);c.stroke();
    // palm in side view, narrow at wrist and broad at the knuckles
    const pg=c.createLinearGradient(-70,-80,86,72);pg.addColorStop(0,"#bd845f");pg.addColorStop(.38,"#edc397");pg.addColorStop(.7,"#c58f67");pg.addColorStop(1,"#72443a");bodyPath(c,()=>{c.moveTo(-53,66);c.bezierCurveTo(-72,18,-69,-48,-52,-88);c.quadraticCurveTo(-10,-108,42,-89);c.bezierCurveTo(73,-49,76,6,62,64);c.quadraticCurveTo(5,89,-53,66);c.closePath()},pg,"rgba(40,15,16,.85)",4);
    // five separate digits: index, middle, ring, little, then the thumb in front
    const fingers=[
      [-47,-78,-63,-156,23,-.12,"#d9a579"],
      [-21,-91,-26,-184,25,-.03,"#edc397"],
      [7,-92,10,-170,24,.02,"#d4a071"],
      [34,-83,44,-144,21,.08,"#bd845f"]
    ];
    fingers.forEach((f,i)=>{const [bx,by,tx,ty,w,rot,col]=f;c.save();c.translate((bx+tx)/2,(by+ty)/2);c.rotate(rot);const len=Math.hypot(tx-bx,ty-by);const g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,"#8b5945");g.addColorStop(.34,col);g.addColorStop(.68,"#f0c69b");g.addColorStop(1,"#9b644b");c.fillStyle=g;rr(c,-w/2,-len/2,w,len,w*.42);c.fill();c.strokeStyle="rgba(40,15,16,.8)";c.lineWidth=3;c.stroke();c.fillStyle="rgba(255,244,220,.3)";rr(c,-w*.22,-len*.45,w*.22,len*.68,w*.1);c.fill();c.fillStyle="rgba(247,239,224,.75)";c.beginPath();c.ellipse(0,-len*.38,w*.18,w*.25,0,0,M);c.fill();c.strokeStyle="rgba(72,32,29,.45)";c.lineWidth=2;c.beginPath();c.moveTo(-w*.28,-len*.05);c.lineTo(w*.28,-len*.05);c.stroke();c.restore()});
    // thumb projects across the front of the palm
    c.save();c.translate(-63,-12);c.rotate(-.86);const thg=c.createLinearGradient(-15,0,15,0);thg.addColorStop(0,"#8c5b46");thg.addColorStop(.5,"#e8b889");thg.addColorStop(1,"#9e684c");c.fillStyle=thg;rr(c,-15,-58,30,116,15);c.fill();c.strokeStyle="rgba(40,15,16,.8)";c.lineWidth=3;c.stroke();c.fillStyle="rgba(247,239,224,.75)";c.beginPath();c.ellipse(0,-38,6,9,0,0,M);c.fill();c.restore();
    // cloth turns climb from the wrist across the palm and reach the knuckles by turn six
    for(let k=0;k<=active;k++){
      const yy=66-k*31,gold=k===active,halfW=68+k*1.8;const wg=c.createLinearGradient(-halfW,yy-14,halfW+8,yy+16);wg.addColorStop(0,gold?"#8c5d08":C.cream);wg.addColorStop(.42,gold?"#f2c230":"#fff9eb");wg.addColorStop(.78,gold?"#c38a10":"#d5c5ac");wg.addColorStop(1,gold?"#704306":"#9d8970");
      c.fillStyle=wg;c.beginPath();c.moveTo(-halfW,yy-17);c.quadraticCurveTo(-4,yy+7,halfW+2,yy-15);c.lineTo(halfW+8,yy+17);c.quadraticCurveTo(0,yy+40,-halfW+3,yy+18);c.closePath();c.fill();c.strokeStyle="rgba(46,20,18,.55)";c.lineWidth=2.5;c.stroke();
      c.fillStyle="rgba(46,20,18,.20)";c.fillRect(-halfW+7,yy+17,halfW*2-9,3);
      for(let j=0;j<7;j++){const xx=-halfW+12+j*(halfW*2-18)/6;line(c,xx,yy-3,xx+4,yy+19,"rgba(64,32,25,.22)",1.5)}
    }
    // loose tail and woven fibres
    const sway=Math.sin(t*1.5)*5;c.strokeStyle=C.gold;c.lineWidth=20;c.lineCap="round";c.beginPath();c.moveTo(63,72);c.bezierCurveTo(108,96+sway,115,168-sway,72,214+sway);c.stroke();c.strokeStyle="#fff0a2";c.lineWidth=4;c.stroke();
    for(let i=0;i<8;i++){const yy=40-i*17;line(c,-64,yy+4,-54,yy+22,"rgba(247,239,224,.55)",2)}
    c.restore();
    // the step number lives on the drawing too, as a brass round tag
    c.save();c.translate(x+232,y-180);c.fillStyle="rgba(10,4,6,.35)";c.beginPath();c.arc(4,5,44,0,M);c.fill();c.fillStyle=C.gold;c.beginPath();c.arc(0,0,42,0,M);c.fill();c.strokeStyle=C.cream;c.lineWidth=3;c.stroke();c.fillStyle=C.black;c.textAlign="center";c.textBaseline="middle";c.font="400 50px 'Alfa Slab One',serif";c.fillText(String(active+1),0,2);c.textAlign="start";c.textBaseline="alphabetic";c.restore();
  }

  const scenes={
    1(c,t){
      floor(c,1280,720);print(c);beam(c,800,42,285,.27+(.13*Math.sin(t*.8)));
      post(c,470,88,560,C.red2,"red");post(c,1090,88,560,C.blue,"blue");
      rope(c,510,170,1060,180,16,18,C.cream,Math.sin(t*1.7)*3);rope(c,510,280,1060,290,18,18,C.cream,Math.sin(t*1.7+.5)*3);rope(c,510,390,1060,398,20,18,C.cream,Math.sin(t*1.7+1)*3);rope(c,510,500,1060,506,22,18,C.cream,Math.sin(t*1.7+1.5)*3);
      crowd(c,t,590);
      fighter(c,710,620,1,1,C.red2,"guard",t,1.1);
      fighter(c,1000,620,1,-1,C.blue,"kick",t,2.4);
      c.strokeStyle="rgba(242,194,48,.42)";c.lineWidth=3;c.beginPath();c.moveTo(748,352);c.quadraticCurveTo(792,302,835,352);c.stroke();
      rope(c,-40,634,1320,642,10,24,C.gold,Math.sin(t*1.3)*4);
      glow(c,800,314,130,C.gold,.08);
    },
    2(c,t){
      floor(c,1280,720);print(c);beam(c,640+Math.sin(t*.9)*75,42,420,.15+.12*Math.sin(t*.9+1));
      rope(c,-100,170,1380,174,14,16,C.cream,Math.sin(t*1.5)*2);rope(c,-100,285,1380,289,16,16,C.cream,Math.sin(t*1.5+.5)*2);rope(c,-100,400,1380,404,18,16,C.cream,Math.sin(t*1.5+1)*2);rope(c,-100,515,1380,519,20,16,C.cream,Math.sin(t*1.5+1.5)*2);
      post(c,18,88,560,C.red2,"red");post(c,1224,88,560,C.blue,"blue");
      fighter(c,108,620,1,1,C.red2,"guard",t,1);fighter(c,1172,620,1,-1,C.blue,"guard",t,2);
      c.save();c.translate(0,0);c.rotate(-.006);c.fillStyle="rgba(20,5,8,.35)";c.fillRect(257,188,786,354);c.fillStyle=C.cream;c.beginPath();c.moveTo(250,174);c.lineTo(1030,174);c.lineTo(1023,190);c.lineTo(1030,207);c.lineTo(1023,224);c.lineTo(1030,241);c.lineTo(1023,258);c.lineTo(1030,275);c.lineTo(1023,292);c.lineTo(1030,309);c.lineTo(1023,326);c.lineTo(1030,343);c.lineTo(1023,360);c.lineTo(1030,377);c.lineTo(1023,394);c.lineTo(1030,411);c.lineTo(1023,428);c.lineTo(1030,445);c.lineTo(1023,462);c.lineTo(1030,479);c.lineTo(1023,496);c.lineTo(1030,513);c.lineTo(1023,530);c.lineTo(250,530);c.closePath();c.fill();
      c.fillStyle="rgba(125,20,32,.08)";for(let i=0;i<18;i++)c.fillRect(265+i*42,180+(i%4)*5,2,342);
      for(let i=0;i<29;i++)line(c,258,186+i*12,267+(i%3)*4,186+i*12,"rgba(28,28,28,.28)",1);
      for(let i=0;i<29;i++)line(c,1010,186+i*12,1021-(i%3)*3,186+i*12,"rgba(28,28,32,.3)",1);
      line(c,640,186,640,520,"rgba(28,28,28,.35)",2);for(let i=0;i<13;i++)line(c,631,204+i*25,649,204+i*25,"rgba(28,28,28,.28)",1);
      c.restore();
      glow(c,640,174,210,C.gold,.09);
    },
    3(c,t){
      floor(c,1280,720);print(c);beam(c,850,58,270,.22+.12*Math.sin(t*1.7));
      for(let i=0;i<7;i++)line(c,590+i*84,56,570+i*93,650,"rgba(247,239,224,.08)",2);
      const poseNames=["jab","cross","hook","elbow","upper","knee","fly","kick"],pose=poseNames[strikeIndex];
      fighter(c,925,640,1,-1,C.red2,pose,t,1.4);
      const zones=[[925,132,44,58],[906,170,42,40],[878,310,54,62],[891,175,34,31],[880,326,50,46],[870,374,56,42],[906,300,60,52],[864,344,60,66]];
      const z=zones[strikeIndex],pulse=.28+.1*Math.sin(t*4.2);
      glow(c,z[0],z[1],Math.max(z[2],z[3])*1.75,C.gold,pulse);
      c.strokeStyle=C.gold;c.lineWidth=5;c.beginPath();c.ellipse(z[0],z[1],z[2],z[3],-.1,0,M);c.stroke();
      for(let i=0;i<16;i++){const a=i*M/16,len=(i%3)*9;const r0=Math.max(z[2],z[3])+13+len;line(c,z[0]+Math.cos(a)*r0,z[1]+Math.sin(a)*r0*.9,z[0]+Math.cos(a)*(r0+17),z[1]+Math.sin(a)*(r0+17)*.9,i%2?C.cream:C.gold,i%3?2:4)}
      for(let i=0;i<8;i++){const a=-.9+i*.26;line(c,650+i*16,360-i*18,692+i*16,344-i*18,"rgba(242,194,48,.35)",2)}
    },
    4(c,t){
      floor(c,1280,720);print(c);beam(c,820,68,380,.14+.11*Math.sin(t*1.2));
      // top-down ring mat and apron
      c.save();c.translate(830,350);
      c.fillStyle="rgba(8,3,5,.4)";c.beginPath();c.ellipse(30,38,402,272,0,0,M);c.fill();
      const mg=c.createLinearGradient(-360,-250,360,250);mg.addColorStop(0,"#a32735");mg.addColorStop(.5,"#6a1420");mg.addColorStop(1,"#3b1019");c.fillStyle=mg;c.beginPath();c.ellipse(0,0,385,255,0,0,M);c.fill();c.strokeStyle=C.cream;c.lineWidth=3;c.stroke();
      c.strokeStyle="rgba(247,239,224,.13)";c.lineWidth=2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(-350,i*58);c.lineTo(350,i*58);c.stroke()}for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(i*60,-240);c.lineTo(i*60,240);c.stroke()}
      // four ropes and the red/blue corner pads
      for(let i=0;i<4;i++){c.strokeStyle=C.black;c.lineWidth=13;c.beginPath();c.ellipse(0,0,369-i*4,239-i*4,0,0,M);c.stroke();c.strokeStyle=C.cream;c.lineWidth=3;c.beginPath();c.ellipse(0,0,369-i*4,239-i*4,0,0,M);c.stroke()}
      c.fillStyle=C.red2;rr(c,-386,-250,78,62,14);c.fill();c.fillStyle=C.blue;rr(c,308,-250,78,62,14);c.fill();c.fillStyle=C.gold;rr(c,-386,188,78,62,14);c.fill();c.fillStyle=C.sand;rr(c,308,188,78,62,14);c.fill();
      // footwork path: six steps, alternating feet, each has heel, toe, shadow
      const path=[[-240,70],[-142,16],[-35,58],[72,-18],[184,52],[286,-28]];
      c.strokeStyle="rgba(242,194,48,.72)";c.lineWidth=5;c.setLineDash([10,12]);c.beginPath();c.moveTo(path[0][0],path[0][1]);for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];c.quadraticCurveTo((a[0]+b[0])/2+(i%2?18:-18),(a[1]+b[1])/2-12,b[0],b[1])}c.stroke();c.setLineDash([]);
      path.forEach((p,i)=>{const left=i%2===0;c.save();c.translate(p[0],p[1]);c.rotate((i-2)*.15);c.fillStyle="rgba(15,5,8,.35)";c.beginPath();c.ellipse(5,8,26,17,0,0,M);c.fill();c.fillStyle=left?C.cream:C.gold;c.beginPath();c.ellipse(0,0,13,25,0,0,M);c.fill();c.beginPath();c.ellipse(0,-27,9,12,0,0,M);c.fill();c.fillStyle=C.black;c.beginPath();c.arc(0,19,4,0,M);c.fill();c.restore();c.fillStyle=C.cream;c.font="600 16px K2D";c.fillText(String(i+1),p[0]+21,p[1]-20)});
      // top-down boxers at the ends of the path
      boxerTop(c,-260,86,1,t,C.red2);boxerTop(c,308,-72,-1,t,C.blue);
      // motion marker follows the route
      const u=(t*.22)%1,q=u*5,i=Math.min(4,Math.floor(q)),f=q-i,a=path[i],b=path[i+1],mx=a[0]+(b[0]-a[0])*f,my=a[1]+(b[1]-a[1])*f;glow(c,mx,my,42,C.gold,.26);c.fillStyle=C.cream;c.beginPath();c.arc(mx,my,7,0,M);c.fill();
      c.restore();
    },
    5(c,t){
      floor(c,1280,720);print(c);
      // three warm overhead bulbs and a beam making five brass bells read as one row
      for(let i=0;i<3;i++)beam(c,300+i*340,0,170,.11);line(c,110,168,1170,168,"rgba(242,194,48,.5)",4);
      for(let i=0;i<7;i++)line(c,120+i*180,162,120+i*180,174,"rgba(242,194,48,.25)",2);
      const xs=[240,440,640,840,1040];for(let i=0;i<5;i++){const sw=Math.sin(t*1.1+i*.7)*.018;line(c,xs[i],168,xs[i],215,C.black,5);bell(c,xs[i],286,68,t,sw,i)}
      // score hoops and hanging bars behind the textual scores
      for(let i=0;i<5;i++){const x=xs[i],h=40+(+roundData[i][1])*2;c.strokeStyle="rgba(242,194,48,.45)";c.lineWidth=12;line(c,x,391,x,432,"rgba(28,28,28,.38)",15);line(c,x,391,x,432,roundData[i][2],10);c.fillStyle=C.gold;c.beginPath();c.arc(x,390,8,0,M);c.fill();glow(c,x,286,108,C.gold,.09+.025*Math.sin(t*2+i))}
      rope(c,-60,648,1340,651,4,16,C.gold,Math.sin(t*1.2)*3);
    },
    6(c,t){
      floor(c,1280,720);print(c);beam(c,905,0,320,.22);
      wrappedHand(c,850,330,1.05,wrapIndex,t);
      rope(c,-30,640,1310,645,6,18,C.cream,Math.sin(t*1.1)*2);
      glow(c,970,310,150,C.gold,.08);
    },
    7(c,t){
      floor(c,1280,720);print(c);
      // morning sky band, sun and rays above the camp yard
      const sky=c.createLinearGradient(0,0,0,330);sky.addColorStop(0,"#17213d");sky.addColorStop(.62,"#542033");sky.addColorStop(1,"rgba(125,20,32,0)");c.fillStyle=sky;c.fillRect(360,0,920,370);
      glow(c,1090,104,155,C.gold,.25+.04*Math.sin(t*.8));c.fillStyle=C.gold;c.beginPath();c.arc(1090,104,43,0,M);c.fill();c.fillStyle="#fff0a2";c.beginPath();c.arc(1080,94,19,0,M);c.fill();
      for(let i=0;i<14;i++){const a=i*M/14;line(c,1090+Math.cos(a)*56,104+Math.sin(a)*56,1090+Math.cos(a)*(71+(i%3)*7),104+Math.sin(a)*(71+(i%3)*7),"rgba(242,194,48,.5)",3)}
      // running road curves from the text edge to the right edge
      c.fillStyle="#351019";c.beginPath();c.moveTo(390,560);c.quadraticCurveTo(760,610,1280,510);c.lineTo(1280,610);c.quadraticCurveTo(780,690,390,630);c.closePath();c.fill();
      c.strokeStyle="rgba(247,239,224,.5)";c.lineWidth=3;c.beginPath();c.moveTo(390,560);c.quadraticCurveTo(760,610,1280,510);c.moveTo(390,630);c.quadraticCurveTo(780,690,1280,610);c.stroke();
      for(let i=0;i<11;i++){const u=i/10,x=420+u*820,y=596+Math.sin(u*Math.PI)*25-42*u;line(c,x,y,x+26,y-5,"rgba(242,194,48,.58)",4)}
      // runner advances slowly along the road
      const ru=(t*.055)%1,rx=500+ru*640,ry=580+Math.sin(ru*Math.PI)*12-34*ru;c.save();c.translate(rx,ry);c.fillStyle="rgba(10,4,6,.32)";c.beginPath();c.ellipse(0,14,34,8,0,0,M);c.fill();c.strokeStyle="#d3a074";c.lineWidth=8;c.lineCap="round";c.beginPath();c.moveTo(0,-28);c.lineTo(-19,2);c.moveTo(0,-28);c.lineTo(24,-2);c.stroke();c.fillStyle=C.red2;rr(c,-15,-25,30,28,8);c.fill();c.fillStyle="#d3a074";c.beginPath();c.arc(0,-38,11,0,M);c.fill();c.fillStyle=C.navy;c.beginPath();c.ellipse(0,-43,13,8,0,0,M);c.fill();c.strokeStyle=C.gold;c.lineWidth=5;c.beginPath();c.moveTo(-11,-18);c.lineTo(-31,-29);c.moveTo(12,-18);c.lineTo(34,-32);c.stroke();c.restore();
      // beam and three heavy bags with chains, leather grain and worn patches
      line(c,430,166,1260,172,"rgba(242,194,48,.48)",5);
      [680,850,1020].forEach((bx,i)=>{const sway=Math.sin(t*1.25+i*.9)*.026;c.save();c.translate(bx,174);c.rotate(sway);line(c,0,0,-10,72,C.black,6);line(c,0,0,10,72,C.black,6);c.fillStyle="rgba(9,3,5,.36)";c.beginPath();c.ellipse(10,262,68,18,0,0,M);c.fill();const bg=c.createLinearGradient(-58,80,58,280);bg.addColorStop(0,"#5c1d22");bg.addColorStop(.3,i%2?C.gold:"#b7202e");bg.addColorStop(.6,i%2?"#8d5c15":"#e4504e");bg.addColorStop(1,"#351018");rr(c,-55,72,110,182,30);c.fillStyle=bg;c.fill();c.strokeStyle=C.cream;c.lineWidth=3;c.stroke();c.strokeStyle="rgba(247,239,224,.28)";c.lineWidth=4;c.beginPath();c.moveTo(-30,92);c.quadraticCurveTo(-42,166,-23,234);c.stroke();for(let j=0;j<4;j++)line(c,-49,105+j*42,49,105+j*42,"rgba(28,28,28,.24)",2);for(let j=0;j<5;j++){line(c,-44+j*21,245,-37+j*21,254,"rgba(247,239,224,.35)",1.5)}c.fillStyle=C.gold;rr(c,-14,85,28,28,5);c.fill();c.restore()});
      // camp rope with six knots runs through the road and bags
      rope(c,430,418,1260,452,62,28,C.sand,Math.sin(t*1.25)*7);
      const knots=[530,650,770,890,1010,1130];knots.forEach((x,i)=>{const u=(x-430)/830,y=418+34*u+Math.sin(u*Math.PI)*62+Math.sin(t*1.25)*7*Math.sin(u*Math.PI);c.fillStyle="rgba(10,4,6,.34)";c.beginPath();c.ellipse(x+4,y+7,25,18,0,0,M);c.fill();c.fillStyle=i%2?C.gold:C.cream;c.beginPath();c.arc(x,y,17,0,M);c.fill();c.fillStyle=C.red;c.beginPath();c.arc(x-4,y-3,7,0,M);c.fill();line(c,x,y+17,x+4,y+55,"rgba(247,239,224,.55)",2);c.fillStyle=i%2?C.red2:C.blue;rr(c,x-18,y+52,40,29,4);c.fill();c.fillStyle=C.cream;c.font="700 14px K2D";c.fillText(String(i+1),x-4,y+72)});
      for(let i=0;i<24;i++){const u=i/23,x=440+u*810,y=418+34*u+Math.sin(u*Math.PI)*62+Math.sin(t*1.25)*7*Math.sin(u*Math.PI);line(c,x-6,y-10,x+7,y+12,"rgba(28,28,28,.22)",2)}
      for(let i=0;i<10;i++)line(c,380,552+i*9,1280,552+i*9,"rgba(247,239,224,.04)",1);
      glow(c,730,430,170,C.gold,.08);
    },
    8(c,t){
      floor(c,1280,720);print(c);beam(c,920,50,420,.22+.12*Math.sin(t*.8));
      // ropes live only in the right half so the closing title stays clear
      rope(c,760,352,1330,360,16,18,C.cream,Math.sin(t*1.2)*3);rope(c,760,430,1330,438,18,18,C.cream,Math.sin(t*1.2+.6)*3);rope(c,760,508,1330,516,20,18,C.cream,Math.sin(t*1.2+1.2)*3);rope(c,760,586,1330,594,22,18,C.cream,Math.sin(t*1.2+1.8)*3);
      post(c,1228,120,520,C.blue,"blue");
      // large bell hanging right of centre, with brass reflection below
      const sw=Math.sin(t*1.05)*.025;line(c,920,120,920,238,C.black,10);bell(c,920,422,122,t,sw,0);glow(c,920,602,165,C.gold,.12);
      // empty wooden stool built with rails and worn seat rings
      c.save();c.translate(1120,450);
      c.fillStyle="rgba(8,3,5,.4)";c.beginPath();c.ellipse(20,198,170,28,0,0,M);c.fill();
      c.strokeStyle="#3a1c1b";c.lineWidth=26;c.lineCap="round";c.beginPath();c.moveTo(-122,18);c.lineTo(-150,176);c.moveTo(122,18);c.lineTo(150,176);c.moveTo(-78,40);c.lineTo(-96,184);c.moveTo(78,40);c.lineTo(96,184);c.stroke();
      c.strokeStyle=C.sand;c.lineWidth=4;c.beginPath();c.moveTo(-127,24);c.lineTo(-153,166);c.moveTo(120,24);c.lineTo(146,166);c.stroke();
      const sg=c.createLinearGradient(-150,-30,150,32);sg.addColorStop(0,"#5a2d24");sg.addColorStop(.45,"#d5a467");sg.addColorStop(1,"#7c442e");c.fillStyle=sg;c.beginPath();c.ellipse(0,0,150,40,0,0,M);c.fill();c.strokeStyle=C.cream;c.lineWidth=4;c.stroke();c.strokeStyle="rgba(28,28,28,.32)";c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,0,118-i*22,26-i*5,0,0,M);c.stroke()}
      c.restore();
      rope(c,-80,642,1360,648,8,23,C.gold,Math.sin(t*1.15)*4);
      glow(c,920,330,185,C.cream,.08);
    },
  };

  live.canvas('.mt-scene',function(c,w,h,t,p,dt){
    if(!w||!h)return;const k=w/1280;c.save();c.scale(k,k);const n=+c.canvas.dataset.scene;scenes[n](c,t,p,dt);c.restore();
  },{rest:4});
  const Q=id=>document.getElementById(id);
  live.pick('#mtStrike',i=>{
    strikeIndex=i;const a=strikeData[i];Q('mtWeapon').textContent=a[0];Q('mtForce').textContent=a[2];Q('mtReach').textContent=a[3];Q('mtScore').textContent=a[4];
    Q('mtSay').textContent='เป้าอยู่ที่'+a[1]+' ใช้แรงพอให้คู่ชกเสียจังหวะ';if(live.still())document.querySelector('.mt-scene[data-scene="3"]').redraw?.()
  },0);
  const setWrap=i=>{wrapIndex=(i+6)%6;const a=wrapData[wrapIndex];Q('mtWrapNo').textContent=String(wrapIndex+1);Q('mtWrapTitle').textContent=a[0];Q('mtWrapDesc').textContent=a[1];if(live.still())document.querySelector('.mt-scene[data-scene="6"]').redraw?.();live.say('ผ้าพันมือรอบที่ '+(wrapIndex+1)+' '+a[0])};
  Q('mtPrev').addEventListener('click',()=>setWrap(wrapIndex-1));Q('mtNext').addEventListener('click',()=>setWrap(wrapIndex+1));
}
`),
};
