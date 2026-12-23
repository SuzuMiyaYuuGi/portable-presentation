// Magnetic Mesh: a 32x18 wall of steel pins turns angle and shine into waves, numerals, maps and arrows.
// The lower console holds all copy; one magnet moves the whole field, and six chart columns are tappable.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "kineticmesh", S = `[data-style="${id}"]`;
const BG = "#0b0d0c", PANEL = "#151a17", LIME = "#c6ff3d", LIGHT = "#f5fff0", MUTE = "#5d6b61";
const N = 8;
const stage = (n, extra = "") => `<div class="km-stage"><canvas class="km-scene" data-scene="${n}" aria-hidden="true"></canvas>${extra}</div>`;
const s = (n, section, body, extra = "") => slide({
  cls: `km km${n}`, brand: "PINFIELD LAB", section, foot: "ข้อมูลตัวอย่างสำหรับสาธิต",
  n, total: N, back: stage(n, extra),
}, body, n === 1);

const chart = [["แบริ่ง", 12], ["สปริง", 18], ["แกนแม่เหล็ก", 9], ["เซนเซอร์", 22], ["เคลือบ", 16], ["ประกอบ", 23]];
const colX = [14.84, 28.9, 42.97, 57.03, 71.09, 85.16];
const colButtons = `<div class="km-cols" id="kmCols">${chart.map(([, v], i) => `<button type="button" class="km-col" style="left:${colX[i]}%" aria-label="คอลัมน์ ${i + 1} · ${v}%"></button>`).join("")}</div>`;
const magnet = `<div class="km-magnet" id="kmMagnet" role="button" tabindex="0" aria-label="ตำแหน่งแม่เหล็กบนผนังเข็ม" style="left:64%;top:26%"><i></i></div>`;

const thin = (x) => x.replace(/^\s*\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s+/gm, "").replace(/\n{2,}/g, "\n").trim();
const scopeCss = (x) => {
  let y = x.replaceAll("html" + S + S, "§HTML§").replaceAll(S + " .slide", "§SLIDE§ .slide");
  for (let n = 1; n <= 8; n++) y = y.replaceAll(S + " .km" + n, ".km" + n + ".km" + n);
  return y.replaceAll(S + " ", ".km.km ").replaceAll("§HTML§", "html" + S + S).replaceAll("§SLIDE§", S);
};
const minCss = (x) => x.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":").replace(/;}/g, "}").replace(/}\s+/g, "}").replace(/#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3\b/gi, "#$1$2$3").replace(/\b0\.(\d+)/g, ".$1").replace(/\b0px\b/g, "0").trim();

export default {
  id, name: "Magnetic Mesh", category: "tech", register: "product", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;600;700&family=Bai+Jamjuree:wght@400;600;700&display=swap",
  icons: [["circle", "fill"]],
  routing: {
    useWhen: "เปิดตัวระบบเซนเซอร์ ทีมวิศวกรรม ผลิตภัณฑ์ฮาร์ดแวร์ และเรื่องที่ต้องให้เห็นผลของการเปลี่ยนหนึ่งจุดต่อทั้งระบบ",
    fonts: "Familjen Grotesk EN · Bai Jamjuree TH",
    grammar: "ผนังเข็มเหล็ก 32×18 เต็มจอ เข็มเปลี่ยนมุมและประกายเป็นคลื่น ตัวเลข แผนที่ และลูกศร ข้อความอยู่ในแผงควบคุมล่าง แม่เหล็กและคอลัมน์เปลี่ยนภาพกับตัวเลขพร้อมกัน",
    avoid: "พื้นขาวเรียบ การ์ดเรียงแถว และเนื้อหาที่ไม่ผูกกับทิศทางของเข็ม",
  },
  css: minCss(scopeCss(shellCss(id, { a1: LIME, a2: LIGHT, a3: MUTE, bg0: BG, bg1: PANEL, ink: LIGHT, muted: "#a7b5a5", line: "rgba(198,255,61,.3)", soft: "#1e2620" },
    { display: '"Familjen Grotesk","Bai Jamjuree",sans-serif', stage: 660, sans: '"Bai Jamjuree","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG};color:${LIGHT};overflow:hidden}
${S} .km-stage{position:absolute;left:0;top:0;width:1280px;height:720px;z-index:0;overflow:hidden;background:${BG}}
${S} .km-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} .content{color:${LIGHT};pointer-events:none}
${S} button{pointer-events:auto}
${S} :is(h1,h2,h3){font-family:"Familjen Grotesk","Bai Jamjuree",sans-serif;font-weight:700;color:${LIGHT};letter-spacing:-.02em}
${S} h1{font-size:92px;line-height:1.34}
${S} h2{font-size:46px;line-height:1.34}
${S} .content p{font:600 19px/1.58 "Bai Jamjuree","Leelawadee UI",sans-serif;color:#e2eee1}
${S} .km-eyebrow{display:block;margin-bottom:6px;font:700 15px/1.4 "Familjen Grotesk",sans-serif;letter-spacing:.15em;color:${LIME}}
${S} .km-copy{left:56px;top:438px;width:470px}
${S} .km-copy p{margin-top:10px}
${S} .km-side{left:574px;top:440px;width:650px}
${S} .km-big{display:block;font:700 108px/1.05 "Familjen Grotesk",sans-serif;letter-spacing:-.04em;color:${LIME};white-space:nowrap}
${S} .km-label{display:block;margin-top:6px;font:700 15px/1.45 "Bai Jamjuree",sans-serif;color:#b9c6b7}
${S} .km-note{display:block;margin-top:10px;font:600 18px/1.5 "Bai Jamjuree",sans-serif;color:#e2eee1}
html${S}${S} .header{left:56px;top:20px;padding:0}
${S} .header .brand{gap:11px;align-items:center}
${S} .header .mark{width:32px;height:32px;color:${LIME}}
${S} .brand-text strong{font:700 16px/1.35 "Familjen Grotesk",sans-serif;letter-spacing:.12em;color:${LIGHT}}
${S} .brand-text span{font:600 15px/1.35 "Bai Jamjuree",sans-serif;color:#b3c2b1}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:48px;padding:0 36px;justify-content:space-between;background:${BG};border-top:1px solid rgba(198,255,61,.25);color:#a8b6a6;pointer-events:none}
${S} .footer span{font:600 15px/1.35 "Bai Jamjuree",sans-serif;color:#a8b6a6}
/* 1 wave */
${S} .km1 .km-copy{top:432px;width:780px}
${S} .km1 h1{font-size:88px}
${S} .km1 .km-side{left:902px;top:442px;width:322px}
${S} .km1 .km-big{font-size:78px}
/* 2 numeral */
${S} .km2 .km-big{font-size:82px}
/* 3 magnet */
${S} .km3 .km-copy{width:476px}
${S} .km3 .km-side{top:438px}
${S} .km-modes{display:flex;gap:10px;margin-bottom:9px}
${S} .km-mode{flex:1;min-width:0;height:48px;border:1px solid rgba(198,255,61,.44);border-radius:5px;background:${PANEL};color:${LIGHT};font:700 16px/1.2 "Bai Jamjuree",sans-serif;cursor:pointer}
${S} .km-mode:hover{border-color:${LIME}}
${S} .km-mode[aria-pressed=true]{background:${LIME};border-color:${LIME};color:${BG}}
${S} .km-mode:focus-visible{outline:3px solid ${LIGHT};outline-offset:3px}
${S} .km-mode-title{display:block;margin-top:2px;font:700 20px/1.35 "Familjen Grotesk","Bai Jamjuree",sans-serif;color:${LIME}}
${S} .km-mode-note{display:block;margin-top:3px;font:600 18px/1.45 "Bai Jamjuree",sans-serif;color:#e2eee1}
${S} .km-readout{display:block;margin-top:7px;font:600 15px/1.4 "Bai Jamjuree",sans-serif;color:#b9c6b7;white-space:nowrap}
${S} .km-magnet{position:absolute;width:78px;height:78px;border-radius:50%;border:3px solid ${LIME};background:radial-gradient(circle at 40% 35%,#f5fff0 0 10%,#748577 12% 27%,#172019 29% 63%,#080a09 65% 100%);box-shadow:0 0 0 8px rgba(198,255,61,.12),0 14px 26px rgba(0,0,0,.55);transform:translate(-50%,-50%);cursor:grab;touch-action:none;z-index:2}
${S} .km-magnet i{position:absolute;left:50%;top:50%;width:26px;height:4px;margin:-2px 0 0 -13px;border-radius:2px;background:${LIGHT};box-shadow:0 -11px 0 -1px ${LIME},0 11px 0 -1px ${LIME}}
${S} .km-magnet:focus-visible{outline:3px solid ${LIGHT};outline-offset:5px}
${S} .km-magnet:active{cursor:grabbing}
/* 4 occupancy */
${S} .km4 .km-big{font-size:96px}
/* 5 arrows */
${S} .km5 .km-big{font-size:88px}
/* 6 chart */
${S} .km-cols{position:absolute;inset:0;z-index:1}
${S} .km-col{position:absolute;top:10%;width:13.5%;height:46%;transform:translateX(-50%);padding:0;border:0;border-radius:4px;background:transparent;cursor:pointer}
${S} .km-col:hover{background:rgba(198,255,61,.06)}
${S} .km-col[aria-pressed=true]{box-shadow:inset 0 -4px 0 ${LIME}}
${S} .km-col:focus-visible{outline:3px solid ${LIME};outline-offset:-3px}
${S} .km6 .km-side{top:438px}
${S} .km6 .km-big{font-size:82px}
${S} .km-picked{display:block;margin-top:2px;font:700 21px/1.35 "Familjen Grotesk","Bai Jamjuree",sans-serif;color:${LIGHT}}
${S} .km-picked-note{display:block;margin-top:4px;font:600 17px/1.45 "Bai Jamjuree",sans-serif;color:#c6d5c4}
/* 7 phase */
${S} .km7 .km-side{text-align:right}
${S} .km7 .km-big{font-size:72px}
/* 8 close */
${S} .km8 .km-copy{top:436px;width:690px}
${S} .km8 .km-side{top:448px;text-align:right}
${S} .km8 .km-big{font-size:76px}
@media(max-width:720px){
  ${S} .km-stage{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;max-width:100%}
  ${S} .km-scene{width:100%;height:100%}
  html${S}${S} .header{position:relative;inset:auto;padding:12px 22px 8px;align-items:flex-start}
  ${S} .header .mark{width:30px;height:30px}
  ${S} .brand-text strong{font-size:15px;letter-spacing:.08em}
  ${S} .brand-text span{font-size:15px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 12px}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;padding:10px 22px!important;text-align:left!important}
  ${S} h1{font-size:50px;line-height:1.34}
  ${S} h2{font-size:38px;line-height:1.34}
  ${S} .km-eyebrow{font-size:15px}
  ${S} .km-copy p,.km-side p{width:auto!important;margin-left:0;margin-right:0}
  ${S} .km-big{font-size:68px!important}
  ${S} .km1 .km-big{font-size:58px!important}
  ${S} .km-modes{gap:8px}
  ${S} .km-mode{min-height:48px}
  ${S} .km-magnet{width:68px;height:68px}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;gap:10px;background:${BG}}
  ${S} .footer span{font-size:15px}
}
`)),
  slides: [
    s(1, "คลื่นลูกแรก", `<div class="km-copy"><span class="km-eyebrow" data-animate>MAGNETIC FIELD · 32 × 18</span><h1 data-words>คลื่นเริ่มที่เข็มหนึ่ง</h1><p data-animate>เมื่อคลื่นผ่าน เข็มทุกตัวเปลี่ยนมุมพร้อมกัน แต่ละตัวจำทิศทางไว้จนกว่าคลื่นลูกถัดไปจะมาถึง</p></div><div class="km-side"><b class="km-big">32×18</b><span class="km-label">เข็มบนผนังหนึ่งสนาม</span><span class="km-note">576 ทิศทางที่ตอบพร้อมกัน</span></div>`),
    s(2, "ตัวเลขจากมุมเข็ม", `<div class="km-copy"><h2 data-words>หนึ่งสนาม<br>ห้าร้อยเจ็ดสิบหกเข็ม</h2><p data-animate>ตัวเลขไม่ได้พิมพ์บนผนัง แต่มุมและประกายของเข็มสร้างมันขึ้นมาใหม่ทุกเฟรม</p></div><div class="km-side"><b class="km-big">= 576</b><span class="km-label">32 คอลัมน์ × 18 แถว</span><span class="km-note">เปลี่ยนหนึ่งเข็ม ภาพทั้งสนามก็เปลี่ยน</span></div>`),
    s(3, "แม่เหล็กควบคุมสนาม", `<div class="km-copy"><h2 data-words>แม่เหล็กหนึ่งตัว<br>เปลี่ยนทั้งสนาม</h2><p data-animate>ขยับจุดเดียว เข็มทุกตัวเปลี่ยนทิศตามโหมด และทั้งสนามตอบกลับพร้อมกัน</p></div><div class="km-side"><div class="km-modes" id="kmModes"><button type="button" class="km-mode">ดึง</button><button type="button" class="km-mode">ผลัก</button><button type="button" class="km-mode">วน</button></div><b class="km-mode-title" id="kmModeTitle">ดึง · รวมทีมเข้าจุดเดียว</b><span class="km-mode-note" id="kmModeNote">ทุกเข็มชี้เป้าเดียวกัน</span><span class="km-readout" id="kmMag">แรง 72% · x 820 · y 190</span></div>`, magnet),
    s(4, "แผนที่การใช้งาน", `<div class="km-copy"><h2 data-words>หนึ่งสัปดาห์<br>ยี่สิบสี่คูณเจ็ด</h2><p data-animate>ความสว่างของเข็มคือชั่วโมงที่มีคนใช้ห้องทดลอง แถวคือเจ็ดวัน คอลัมน์คือยี่สิบสี่ชั่วโมง</p></div><div class="km-side"><b class="km-big">43%</b><span class="km-label">72 จาก 168 ชั่วโมงที่มีคนใช้</span><span class="km-note">ชั่วโมงเข้มข้นกระจายอยู่กลางสัปดาห์</span></div>`),
    s(5, "จุดอ่อนเดียว", `<div class="km-copy"><h2 data-words>ทุกเข็มชี้<br>ไปที่รอยรั่วเดียว</h2><p data-animate>เมื่อแรงกดเพิ่มขึ้น เข็มทั้งผนังเบนเข้าหาจุดเดียว จุดอ่อนจึงเห็นได้ก่อนระบบจะล้มเหลว</p></div><div class="km-side"><b class="km-big">01</b><span class="km-label">จุดที่แรงไหลรวมกัน</span><span class="km-note">เห็นจากการเปลี่ยนมุมของเข็มทั้งสนาม</span></div>`),
    s(6, "กราฟจากความสว่าง", `<div class="km-copy"><h2 data-words>ความสว่าง<br>กลายเป็นแท่งข้อมูล</h2><p data-animate>หนึ่งเข็มคือหนึ่งเปอร์เซ็นต์ของงานรวม หกแถบรวมกันครบหนึ่งร้อยเปอร์เซ็นต์พอดี</p></div><div class="km-side"><b class="km-big" id="kmColPct">12%</b><span class="km-picked" id="kmColName">แบริ่ง</span><span class="km-picked-note" id="kmColNote">งานประกอบที่ใช้เวลาต่อเนื่องยาวที่สุด</span></div>`, colButtons),
    s(7, "ซ้ายขวาไม่ตรงเฟส", `<div class="km-copy"><h2 data-words>สองครึ่งผนัง<br>เริ่มไม่พร้อมกัน</h2><p data-animate>ครึ่งซ้ายและขวาใช้คลื่นเดียวกัน แต่มีเฟสเหลื่อมกัน จนกว่าจะปรับจังหวะให้เดินตรงกัน</p></div><div class="km-side"><b class="km-big">OUT ↔ IN</b><span class="km-label">ต่างเฟส → ตรงกัน</span><span class="km-note">เมื่อตรงกัน คลื่นจะต่อเนื่องเป็นเส้นเดียว</span></div>`),
    s(8, "ทุกเข็มชี้ขึ้น", `<div class="km-copy"><h2 data-words>ทุกเข็มชี้ขึ้น<br>หนึ่งดวงสว่าง</h2><p data-animate>เมื่อทั้งสนามกลับสู่ทิศเดียวกัน จุดเดียวก็ทำให้เห็นความตั้งใจของทั้งผนัง</p></div><div class="km-side"><b class="km-big">1/576</b><span class="km-label">เข็มที่สว่างที่สุด</span><span class="km-note">ทิศเดียวกันทำให้ความต่างชัดขึ้น</span></div>`),
  ].join("").replace(/>\s+</g, "><").trim(),

  script: thin(liveJs) + String.raw`(()=>{var h=1280,E=720,s=Math.PI*2,R=Math.PI,ve="#0b0d0c",se="#151a17",C="#c6ff3d",G="#f5fff0",he="#5d6b61",U=[12,18,9,22,16,23],J=["แบริ่ง","สปริง","แกนแม่เหล็ก","เซนเซอร์","เคลือบ","ประกอบ"],K=["งานประกอบที่ใช้เวลาต่อเนื่องยาวที่สุด","ชิ้นส่วนที่ต้องตรวจแรงดึงทุกล็อต","แกนกลางที่กำหนดทิศของทั้งชุด","จุดที่ต้องสอบเทียบบ่อยที่สุด","ผิวเคลือบที่ต้องคุมความหนาให้เท่ากัน","ขั้นสุดท้ายที่รวมทุกชิ้นเป็นหนึ่งเดียว"],B=0,m=820,M=190,I=72,L=0,O=["ดึง · รวมทีมเข้าจุดเดียว","ผลัก · ถอยออกจากแรงกด","วน · เปลี่ยนทิศทั้งสนาม"],Q=["ทุกเข็มชี้เป้าเดียวกัน","ทุกเข็มแยกจากจุดกดดัน","แต่ละเข็มหมุนตามแนวโค้ง"];function b(e,t,l){return Math.max(t,Math.min(l,e))}function H(e,t,l,a){var r=Math.max(t/h,l/E);e.save(),e.translate((t-h*r)/2,(l-E*r)/2),e.scale(r,r),a(),e.restore()}function de(e,t,l,a,r,n){n=Math.min(n,a*.5,r*.5),e.beginPath(),e.moveTo(t+n,l),e.lineTo(t+a-n,l),e.quadraticCurveTo(t+a,l,t+a,l+n),e.lineTo(t+a,l+r-n),e.quadraticCurveTo(t+a,l+r,t+a-n,l+r),e.lineTo(t+n,l+r),e.quadraticCurveTo(t,l+r,t,l+r-n),e.lineTo(t,l+n),e.quadraticCurveTo(t,l,t+n,l),e.closePath()}function p(e,t,l,a,r,n){n=n||1,r=b(r,0,1),e.save(),e.translate(t,l),e.rotate(a),e.fillStyle="rgba(0,0,0,.58)",e.beginPath(),e.ellipse(1.5,2.2,9.6*n,3.3*n,0,0,s),e.fill(),r>.54&&(e.globalAlpha=Math.min(.65,(r-.54)*1.1),e.fillStyle=C,e.beginPath(),e.ellipse(0,0,(13+r*3)*n,6.2*n,0,0,s),e.fill()),e.globalAlpha=.24+r*.76,e.fillStyle=r>.78?G:r>.35?C:"#8da291",e.beginPath(),e.ellipse(0,0,9.2*n,2.9*n,0,0,s),e.fill(),e.globalAlpha=Math.min(1,.38+r*.62),e.fillStyle=G,e.beginPath(),e.ellipse(7.7*n,0,2.15*n,2.15*n,0,0,s),e.fill(),e.globalAlpha=1,e.fillStyle="rgba(255,255,255,.38)",e.beginPath(),e.ellipse(-2.4*n,-.8*n,3.6*n,.85*n,0,0,s),e.fill(),e.restore()}function V(e,t){var l=e.createLinearGradient(0,0,0,720);l.addColorStop(0,"#121713"),l.addColorStop(.5,"#0b0d0c"),l.addColorStop(1,"#070908"),e.fillStyle=l,e.fillRect(0,0,h,E);var a=e.createRadialGradient(150,0,30,150,0,920);a.addColorStop(0,"rgba(198,255,61,.12)"),a.addColorStop(.38,"rgba(198,255,61,.035)"),a.addColorStop(1,"rgba(198,255,61,0)"),e.fillStyle=a,e.fillRect(0,0,h,430);for(var r=0;r<76;r++){var n=4+r*5.6;e.strokeStyle=r%5?"rgba(190,210,195,.035)":"rgba(198,255,61,.055)",e.lineWidth=1,e.beginPath(),e.moveTo(0,n),e.lineTo(h,n+r%3*.7),e.stroke()}e.fillStyle="#161d18",e.fillRect(0,0,h,76),e.strokeStyle="rgba(93,107,97,.6)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,75.5),e.lineTo(h,75.5),e.stroke();for(var o=0;o<=h;o+=320)e.strokeStyle="rgba(93,107,97,.18)",e.lineWidth=1,e.beginPath(),e.moveTo(o,0),e.lineTo(o,430),e.stroke();for(var i=[[18,22],[18,54],[1262,22],[1262,54],[18,104],[1262,104],[18,396],[1262,396],[34,444],[34,646],[1246,444],[1246,646],[548,444],[548,646],[1090,444],[1090,646]],f=0;f<i.length;f++){var v=i[f];e.fillStyle="#27312a",e.beginPath(),e.arc(v[0]+1,v[1]+1,5,0,s),e.fill(),e.fillStyle="#7e8f80",e.beginPath(),e.arc(v[0],v[1],3.4,0,s),e.fill(),e.strokeStyle="rgba(11,13,12,.8)",e.lineWidth=1.2,e.beginPath(),e.moveTo(v[0]-2,v[1]),e.lineTo(v[0]+2,v[1]),e.stroke()}var g=e.createLinearGradient(0,430,0,720);if(g.addColorStop(0,"#171f19"),g.addColorStop(.18,"#111612"),g.addColorStop(1,"#090b0a"),e.fillStyle=g,e.fillRect(0,430,h,290),e.fillStyle=C,e.fillRect(0,430,h,2),e.strokeStyle="rgba(93,107,97,.4)",e.lineWidth=1,e.beginPath(),e.moveTo(548,446),e.lineTo(548,648),e.moveTo(0,660),e.lineTo(h,660),e.stroke(),e.strokeStyle="rgba(198,255,61,.13)",e.beginPath(),e.moveTo(0,439),e.lineTo(h,439),e.stroke(),t===7&&(e.strokeStyle="rgba(198,255,61,.42)",e.lineWidth=2,e.beginPath(),e.moveTo(640,80),e.lineTo(640,424),e.stroke(),e.fillStyle="rgba(198,255,61,.18)",e.fillRect(636,80,8,7)),e.fillStyle="rgba(0,0,0,.72)",t===4)for(var u=0;u<7;u++)for(var S=0;S<24;S++){var y=52+52*S,W=92+46*u;e.beginPath(),e.arc(y,W,7,0,s),e.fill(),e.strokeStyle="rgba(93,107,97,.45)",e.lineWidth=1,e.beginPath(),e.arc(y,W,8,0,s),e.stroke()}else if(t!==6)for(var P=0;P<18;P++)for(var k=0;k<32;k++){var F=20+40*k,n=82+19.4*P;e.fillStyle="rgba(0,0,0,.7)",e.beginPath(),e.arc(F,n,4.6,0,s),e.fill(),e.strokeStyle="rgba(93,107,97,.36)",e.lineWidth=1,e.beginPath(),e.arc(F,n,5.6,0,s),e.stroke()}}function Z(e,t){for(var l=0;l<18;l++)for(var a=0;a<32;a++){var r=20+40*a,n=82+19.4*l,o=a*.25+l*.08-t*.8,i=Math.pow((Math.sin(o-1.05)+1)*.5,3.2)+.24*Math.pow((Math.sin(o*.55+1.8)+1)*.5,2.2),f=Math.cos(o)*1.05+Math.sin(l*.13+t*.28)*.17;p(e,r,n,f,.07+Math.min(1,i)*.93,1)}}var $=[["11111","10000","10000","11110","00001","00001","11111"],["11111","00001","00010","00100","01000","01000","01000"],["01111","10000","10000","11111","10001","10001","01111"]];function q(e,t){for(var l=0;l<18;l++)for(var a=0;a<32;a++){var r=20+40*a,n=82+19.4*l,o=!1;if(l>=2&&l<16){var i=a<10?0:a<22?1:2,f=a<10?a:a<22?a-11:a-22;f>=0&&f<10&&(o=$[i][l-2>>1].charAt(f>>1)==="1")}if(o)p(e,r,n,.035*Math.sin(t*1.2+l*.4),.9+.1*Math.sin(t*1.6+a*.2),1.06);else{var v=a*.21+l*.1-t*.55;p(e,r,n,Math.cos(v)*.75,.035+.05*((Math.sin(v)+1)*.5),.94)}}}function x(e,t){for(var l=104+I*.62,a=.66+I*.0034,r=0;r<18;r++)for(var n=0;n<32;n++){var o=20+40*n,i=82+19.4*r,f=m-o,v=M-i,g=Math.hypot(f,v)||1,u=Math.atan2(v,f);B===1?u+=R:B===2&&(u+=R*.5+.32*Math.sin(g*.02-t*1.1)),u+=.035*Math.sin(t*1.4+n*.2+r*.13);var S=1/(1+g/l);p(e,o,i,u,b(.06+a*S+.07*Math.sin(t*2+n*.25+r*.18),0,1),1)}e.save(),e.strokeStyle="rgba(198,255,61,.38)",e.lineWidth=2;for(var y=0;y<3;y++){var W=36+y*35+3*Math.sin(t*2+y);e.globalAlpha=.62-y*.16,e.beginPath(),e.arc(m,M,W,0,s),e.stroke()}e.globalAlpha=.7,e.strokeStyle=C,e.lineWidth=1.5;for(var P=0;P<12;P++){var k=P*s/12+t*.15;e.beginPath(),e.moveTo(m+Math.cos(k)*48,M+Math.sin(k)*48),e.lineTo(m+Math.cos(k)*57,M+Math.sin(k)*57),e.stroke()}e.restore()}function z(e,t){for(var l=0;l<7;l++)for(var a=0;a<24;a++){var r=52+52*a,n=92+46*l,o=l<5&&a>=9&&a<18||l<4&&a>=18&&a<22||l===5&&a>=10&&a<18||l===6&&a>=12&&a<15,i=o?.24+.17*Math.sin(t*1.1+a*.25+l):-1.05+.22*Math.sin(t*.7+a*.2+l*.4),f=o?.78+.18*(.5+.5*Math.sin(t*1.7+a*.3+l*.5)):.055+.045*(.5+.5*Math.sin(t*.9+a*.2+l*.3));p(e,r,n,i,f,1.5)}}function j(e,t){for(var l=900,a=222,r=0;r<18;r++)for(var n=0;n<32;n++){var o=20+40*n,i=82+19.4*r,f=l-o,v=a-i,g=Math.hypot(f,v),u=Math.atan2(v,f)+.045*Math.sin(t*1.7+n*.25+r*.18),S=b(.08+.78*(1-g/720)+.14*Math.sin(t*1.3+n*.23+r*.16),0,1);p(e,o,i,u,S,1)}e.save(),e.fillStyle="rgba(5,7,6,.86)",e.beginPath(),e.arc(l,a,24,0,s),e.fill(),e.strokeStyle=C,e.lineWidth=3,e.beginPath(),e.arc(l,a,31+3*Math.sin(t*2.2),0,s),e.stroke(),e.strokeStyle="rgba(198,255,61,.28)",e.lineWidth=2,e.beginPath(),e.arc(l,a,46+5*Math.sin(t*2.2+1),0,s),e.stroke(),e.restore()}function c(e,t){var l=[190,370,550,730,910,1090],a=412;e.strokeStyle="rgba(198,255,61,.5)",e.lineWidth=2,e.beginPath(),e.moveTo(90,a+8),e.lineTo(1190,a+8),e.stroke();for(var r=0;r<6;r++){var n=l[r],o=U[r];r===L&&(e.fillStyle="rgba(198,255,61,.06)",e.fillRect(n-32,a-o*10.2-14,64,o*10.2+22),e.fillStyle=C,e.fillRect(n-36,a+10,72,4));for(var i=0;i<o;i++){var f=a-i*10.2-6,v=r===L?.72+.25*(.5+.5*Math.sin(t*2+i*.2)):.16+.42*(o/23)+.06*Math.sin(t*1.3+i*.18+r);p(e,n,f,0,b(v,0,1),2.35)}}}function ee(e,t){for(var l=.78+.78*Math.cos(t*.42),a=0;a<18;a++)for(var r=0;r<32;r++){var n=20+40*r,o=82+19.4*a,i=r*.25+a*.08-t*.75-(r>=16?l:0),f=Math.cos(i)*1.05+Math.sin(a*.14+t*.22)*.16,v=.07+.93*Math.pow((Math.sin(i-1.05)+1)*.5,3.35);p(e,n,o,f,Math.min(1,v),1)}}function te(e,t){for(var l=15,a=9,r=20+40*l,n=82+19.4*a,o=0;o<18;o++)for(var i=0;i<32;i++){var f=20+40*i,v=82+19.4*o,g=i===l&&o===a,u=-R/2+.025*Math.sin(t*.9+i*.09+o*.16),S=g?.93+.07*Math.sin(t*2.3):.15+.11*(.5+.5*Math.sin(t*1.1+i*.13+o*.17));p(e,f,v,u,S,g?1.18:1)}e.save(),e.strokeStyle="rgba(198,255,61,"+(.42+.16*Math.sin(t*2.3))+")",e.lineWidth=2,e.beginPath(),e.arc(r,n,31+3*Math.sin(t*2.3),0,s),e.stroke(),e.restore()}var w=new Map;function ae(e,t,l,a){var r=e+"|"+t.canvas.width+"|"+t.canvas.height,n=w.get(r);if(n)return n;var o=document.createElement("canvas");o.width=t.canvas.width,o.height=t.canvas.height;var i=o.getContext("2d");i.setTransform(o.width/l,0,0,o.height/a,0,0),H(i,l,a,function(){V(i,e)});var f={cv:o};return w.set(r,f),w.size>6&&w.delete(w.keys().next().value),f}live.canvas(".km-scene",function(e,t,l,a){var r=+e.canvas.dataset.scene,n=ae(r,e,t,l);e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(n.cv,0,0),e.restore(),H(e,t,l,function(){r===1?Z(e,a):r===2?q(e,a):r===3?x(e,a):r===4?z(e,a):r===5?j(e,a):r===6?c(e,a):r===7?ee(e,a):te(e,a)})},{rest:4,fit:true});function D(e){var t=document.querySelector('.km-scene[data-scene="'+e+'"]');t&&t.redraw&&t.redraw()}function _(){return"แรง "+I+"% · x "+String(Math.round(m)).padStart(4,"0")+" · y "+String(Math.round(M)).padStart(4,"0")}function T(){var e=document.getElementById("kmMag"),t=document.getElementById("kmMagnet");e&&(e.textContent=_()),t&&t.setAttribute("aria-label","ตำแหน่งแม่เหล็ก "+_()),live.still()&&D(3)}var d=document.getElementById("kmMagnet"),re=document.querySelector(".km-stage");function X(){I=I===72?100:72,T()}function Y(e){var t=re.getBoundingClientRect();t.width<1||t.height<1||(m=b((e.clientX-t.left)/t.width*h,44,1236),M=b((e.clientY-t.top)/t.height*E,88,414),d.style.left=m/h*100+"%",d.style.top=M/E*100+"%",T())}if(d){live.keep(d),d.style.touchAction="none";var A=!1,N=0;d.addEventListener("pointerdown",function(e){A=!0,N=0;try{d.setPointerCapture(e.pointerId)}catch(t){}Y(e),e.preventDefault()}),d.addEventListener("pointermove",function(e){A&&(N++,Y(e),e.preventDefault())}),d.addEventListener("pointerup",function(e){A&&N<2&&X(),A=!1;try{d.releasePointerCapture(e.pointerId)}catch(t){}}),d.addEventListener("pointercancel",function(){A=!1}),d.addEventListener("keydown",function(e){var t=34;e.key==="ArrowLeft"?(m=b(m-t,44,1236),T(),e.preventDefault()):e.key==="ArrowRight"?(m=b(m+t,44,1236),T(),e.preventDefault()):e.key==="ArrowUp"?(M=b(M-t,88,414),T(),e.preventDefault()):e.key==="ArrowDown"?(M=b(M+t,88,414),T(),e.preventDefault()):(e.key==="Enter"||e.key===" ")&&(X(),e.preventDefault())})}var le=document.getElementById("kmModeTitle"),ne=document.getElementById("kmModeNote");live.pick("#kmModes",function(e){B=e,le.textContent=O[e],ne.textContent=Q[e],live.still()&&D(3)},0);var oe=document.getElementById("kmColPct"),ie=document.getElementById("kmColName"),fe=document.getElementById("kmColNote");live.pick("#kmCols",function(e){L=e,oe.textContent=U[e]+"%",ie.textContent=J[e],fe.textContent=K[e],live.still()&&D(6)},0),T()})();
`,
};
