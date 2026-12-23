/* DOLLHOUSE DRAWING PLAN — one cutaway home, 1280x720, footer 660..720
   1 COVER: house 880x584 at (360,24), 7 rooms (3 x 293x170 per floor + attic 744x170), roof tiles, chimney, gutters, brick base, garden; warm lamps vs sun shadows. Moves: curtains, cat tail, chimney smoke.
   2 LIVING ELEVATION: room 1000x445 at (250,205): window/curtains, sofa 410x160, lamp, bookshelf, rug/coffee table, cat, plant; four string tags on wall. Light from window + lamp. Moves: curtains, lamp glow, cat tail.
   3 PLAY LIGHTS: cutaway 880x584 scaled 0.90 at (442,40) so the 30px readout (ends x=380) clears the house (starts x=435) by 55px; seven switch plates 146x46 at left; on rooms warm, off rooms blue dusk. Moves: curtains, glow, dust. PLAY toggles rooms; kWh/noise/cost update.
   4 STAIRCASE: stair 660x440, 10 real steps at (430,610), banister 78px, 3 layered figures, hall window/curtains/lamps; five route lines at left. Moves: curtains, lamp sway, figures breathe.
   5 TILED KITCHEN: wall 720x350 with exactly 84 tiles 60x51, sink/tap 430px, shelves 92px; survey rows at left. Moves: drip, steam, herb leaves, tile sheen.
   6 FOUR FACADES: four 260x420 facades at x 54/340/626/912, y146; buttons 260x48 below; selecting opens a door and lights path. Moves: curtains, shrubs, chimney smoke.
   7 FLOOR PLAN: 14x9 m grid at 56px/m (784x504) at (432,96); 5 rooms, plan furniture, doors/arcs, wall shadows; side scale facts. Moves: ceiling fan, cat tail, curtain strips.
   8 FRONT DOOR: door 380x600 at (880,32) inside 620px porch; wreath Ø196, brass letterbox 160x55, hanging brass key, porch lamp, ivy/plant. Moves: key swing, wreath leaves, lamp glow.
*/
import { shellCss, slide } from "./_shell.mjs";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const id = "dollhouse", S = `[data-style="${id}"]`, N = 8;
const C = {
  bg: "#f6d9d0", cream: "#fff7ef", ink: "#355070", plum: "#6d597a",
  coral: "#e56b6f", peach: "#eaac8b", wood: "#a96852", woodD: "#684746",
  woodL: "#e6c29a", gold: "#e8b76d", sage: "#86a094", grass: "#9bb596",
  dusk: "#405071", night: "#253654", white: "#fffdf9", slate: "#526174"
};
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,>])\s*/g, "$1").replace(/;}/g, "}").trim();
const mark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M2.5 14.2 16 2.6l13.5 11.6v14.1h-8.8v-9.2h-9.4v9.2H2.5z"/><path fill="${C.gold}" d="M13.2 18.6h5.6v9.7h-5.6z"/></svg>`;
const s = (n, section, body) => slide({
  cls: `dh dh${n}`, mark, brand: "บ้านเจ็ดห้อง", section,
  foot: "แบบบ้านและตัวเลขทั้งหมดเป็นข้อมูลสมมติเพื่อสาธิต", n, total: N,
  back: `<canvas class="dh-scene" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Doll House", category: "corporate", register: "sales", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Emilys+Candy&family=Mali:wght@400;500;600&display=swap",
  icons: [["house", "fill"]],
  routing: {
    useWhen: "ขายบ้านจัดสรร แบบบ้านพร้อมอยู่ โครงการที่ลูกค้าต้องเห็นทุกห้องจากบ้านหลังเดียว และเปรียบเทียบราคาหรือทางเลือกก่อนตัดสินใจ",
    fonts: "Emilys Candy EN · Mali TH",
    grammar: "บ้านผ่าตัดขวางเจ็ดห้องที่เฟอร์นิเจอร์และแสงเป็นข้อมูลจริง ทุกหน้าคือมุมมองต่างกันของบ้านหลังเดียว ทั้งห้องนั่งเล่น บันได ครัว หน้าบ้าน และแปลน การควบคุมสวิตช์หรือเลือกแบบต้องเปลี่ยนทั้งภาพและตัวเลข",
    avoid: "เอกสารราชการ รายงานการเงิน ตารางยาว และภาพสินค้าที่ไม่มีบริบทของบ้าน"
  },
  css: tightCss(shellCss(id, {
    a1: C.coral, a2: C.peach, a3: C.ink, bg0: C.bg, bg1: C.cream,
    ink: C.ink, muted: "#5b526b", line: "rgba(53,80,112,.22)", soft: "#f7e5dd"
  }, {
    display: '"Mali","Leelawadee UI",sans-serif',
    sans: '"Mali","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${C.bg};color:${C.ink};overflow:hidden}
${S} .dh-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:2}
html${S}${S} .header{left:56px;top:24px;padding:0;background:none;color:${C.ink};z-index:4}
${S} .header .mark{width:31px;height:31px;color:${C.coral}}
${S} .brand{gap:11px;align-items:center}
${S} .brand-text strong{font:600 16px/1.35 "Mali",sans-serif;color:${C.ink};letter-spacing:.01em}
${S} .brand-text span{font:500 14px/1.35 "Mali",sans-serif;color:#493f58}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:60px;padding:0 42px;background:${C.cream};border-top:2px solid rgba(53,80,112,.18);color:#4d465d;font:500 14px/1.4 "Mali",sans-serif;z-index:4}
${S} :is(h1,h2,h3){font-family:"Mali","Leelawadee UI",sans-serif;font-weight:600;color:${C.ink};letter-spacing:-.025em;margin:0}
${S} h1{font-size:92px;line-height:1.34}
${S} h2{font-size:48px;line-height:1.34}
${S} p{font-size:19px;line-height:1.58;font-weight:500;color:#303449;margin:0}
${S} .dh-k{display:block;margin-bottom:8px;font:600 15px/1.35 "Mali",sans-serif;letter-spacing:.05em;color:#7a3e4b}
${S} .dh-head{position:absolute}
${S} .dh1 .dh-head{left:54px;top:102px;width:244px}
${S} .dh1 .dh-head p{margin-top:14px;font-size:19px;width:238px}
${S} .dh2 .dh-head{left:54px;top:78px;width:780px}
${S} .dh2 h2{font-size:50px}
${S} .dh2 .dh-head p{width:640px;margin-top:8px}
${S} .dh3 .dh-head{left:54px;top:84px;width:310px}
${S} .dh3 .dh-head p{width:294px;margin-top:8px}
${S} .dh3 .dh-k{color:#6d3f54}
${S} .dh-metrics{left:54px;top:338px;width:326px;display:grid;grid-template-columns:1fr;gap:0}
${S} .dh-metrics div{display:flex;align-items:center;justify-content:space-between;height:39px;padding-top:0;border-top:2px solid rgba(53,80,112,.28)}
${S} .dh-metrics span{display:block;font-size:15px;line-height:1.35;color:#4d435d}
${S} .dh-metrics b{display:block;margin-top:0;font-size:30px;line-height:1;font-weight:600;color:${C.ink};white-space:nowrap}
${S} .dh-switches{left:54px;top:459px;width:326px;display:grid;grid-template-columns:1fr 1fr;gap:1px}
${S} .dh-sw{position:relative;min-height:48px;padding:8px 7px 8px 43px;border:1.5px solid rgba(53,80,112,.34);border-radius:8px;background:#f8e5de;color:${C.ink};font:600 16px/1.25 "Mali",sans-serif;text-align:left;cursor:pointer;transition:transform .16s,background .16s,box-shadow .16s}
${S} .dh-sw::before{content:"";position:absolute;left:12px;top:13px;width:22px;height:20px;border-radius:10px;background:${C.plum};box-shadow:inset 0 0 0 1px rgba(53,80,112,.28)}
${S} .dh-sw::after{content:"";position:absolute;left:14px;top:15px;width:12px;height:16px;border-radius:8px;background:${C.cream};transition:transform .16s}
${S} .dh-sw[aria-pressed=true]{background:${C.cream};box-shadow:inset 0 -3px 0 ${C.coral}}
${S} .dh-sw[aria-pressed=true]::before{background:${C.coral}}
${S} .dh-sw[aria-pressed=true]::after{transform:translateX(9px)}
${S} .dh-sw:focus-visible{outline:3px solid ${C.ink};outline-offset:3px}
${S} .dh3 .dh-note{left:54px;top:586px;width:302px;font-size:18px;line-height:1.45;color:#3d3d50}
${S} .dh4 .dh-head{left:54px;top:86px;width:312px}
${S} .dh4 .dh-head p{width:296px;margin-top:8px}
${S} .dh-route{left:54px;top:340px;width:310px;margin:0;padding:0;list-style:none;display:grid;gap:13px}
${S} .dh-route li{position:relative;padding-left:43px;font-size:18px;line-height:1.38;font-weight:500;color:#303449}
${S} .dh-route b{position:absolute;left:0;top:-2px;width:30px;height:30px;border-radius:50%;background:${C.ink};color:${C.cream};text-align:center;font:600 17px/30px "Mali",sans-serif}
${S} .dh-route small{display:block;color:#51485e;font-size:15px;line-height:1.35}
${S} .dh5 .dh-head{left:54px;top:84px;width:318px}
${S} .dh5 .dh-head p{width:300px;margin-top:8px}
${S} .dh-survey{left:54px;top:340px;width:310px;display:grid;gap:10px}
${S} .dh-survey div{display:grid;grid-template-columns:38px 58px 1fr;align-items:center;gap:10px;min-height:46px}
${S} .dh-survey i{width:34px;height:34px;border:2px solid ${C.ink};border-radius:4px;box-shadow:inset 0 -4px 0 rgba(53,80,112,.12)}
${S} .dh-survey i.ok{background:#f1dfcf}
${S} .dh-survey i.edge{background:${C.peach}}
${S} .dh-survey i.new{background:${C.coral}}
${S} .dh-survey b{font-size:34px;line-height:1.1;font-weight:600;color:${C.ink}}
${S} .dh-survey span{font-size:16px;line-height:1.35;color:#3d3d50}
${S} .dh5 .dh-note{left:54px;top:524px;width:304px;font-size:18px;line-height:1.48;color:#3d3d50}
${S} .dh6 .dh-head{left:54px;top:76px;width:750px}
${S} .dh6 h2{font-size:46px;white-space:nowrap}
${S} .dh6 .dh-lead{position:absolute;left:820px;top:76px;width:404px;font-size:18px;line-height:1.5;color:#303449}
${S} .dh-facades{left:54px;top:570px;width:1170px;height:48px;display:grid;grid-template-columns:repeat(4,260px);gap:26px}
${S} .dh-fb{min-height:48px;border:2px solid ${C.ink};border-radius:4px;background:#f8e5dd;color:#24324a;font:600 18px/1.2 "Mali",sans-serif;cursor:pointer;box-shadow:0 3px 0 rgba(53,80,112,.22);transition:transform .18s,color .18s,border-color .18s,background .18s}
${S} .dh-fb[aria-pressed=true]{color:${C.cream};border-color:${C.coral};background:${C.ink};transform:translateY(-2px)}
${S} .dh-fb:focus-visible{outline:3px solid ${C.ink};outline-offset:3px}
${S} p.dh-detail{left:54px;top:158px;width:730px;font-size:18px;line-height:1.42;color:#151c2b;white-space:nowrap}
${S} .dh7 .dh-head{left:54px;top:86px;width:326px}
${S} .dh7 .dh-head p{width:306px;margin-top:8px}
${S} .dh-facts{left:54px;top:352px;width:306px;display:grid;gap:15px}
${S} .dh-facts div{padding-left:15px;border-left:3px solid ${C.coral}}
${S} .dh-facts b{display:block;font-size:23px;line-height:1.3;font-weight:600;color:${C.ink}}
${S} .dh-facts span{display:block;font-size:17px;line-height:1.45;color:#3d3d50}
${S} .dh8 .dh-head{left:54px;top:146px;width:590px}
${S} .dh8 h1{font-size:92px}
${S} .dh8 .dh-head p{width:510px;margin-top:16px;font-size:20px}
${S} .dh8 .dh-k{color:#6d3f54}
@media(max-width:720px){
  ${S} .slide{padding:0!important}
  ${S} .dh-scene{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important;aspect-ratio:16/9;order:0}
  html${S}${S} .header{position:relative!important;inset:auto!important;padding:12px 22px 6px!important;background:none!important}
  ${S} .content{display:flex;flex-direction:column;gap:0;padding:0 0 8px}
  ${S} .dh-head,${S} .dh-metrics,${S} .dh-switches,${S} .dh-note,${S} .dh-route,${S} .dh-survey,${S} .dh6 .dh-lead,${S} .dh-facades,${S} .dh-detail,${S} .dh-facts{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;margin:0!important;padding:14px 22px!important;text-align:left!important;white-space:normal!important}
  ${S} h1{font-size:48px}${S} h2{font-size:34px;white-space:normal!important}
  ${S} .dh1 .dh-head p,${S} .dh2 .dh-head p,${S} .dh3 .dh-head p,${S} .dh4 .dh-head p,${S} .dh5 .dh-head p,${S} .dh6 .dh-lead,${S} .dh7 .dh-head p,${S} .dh8 .dh-head p{width:auto!important}
  ${S} .dh-metrics{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}
  ${S} .dh-metrics div{display:block;padding-top:8px}
  ${S} .dh-metrics b{font-size:18px}
  ${S} .dh-switches{grid-template-columns:1fr 1fr!important;gap:8px}
  ${S} .dh-sw{min-height:48px;font-size:16px}
  ${S} .dh-route li{font-size:17px}
  ${S} .dh-survey div{grid-template-columns:38px 52px 1fr}
  ${S} .dh-facades{grid-template-columns:1fr 1fr!important;gap:8px}
  ${S} .dh-fb{min-height:50px;font-size:17px}
  ${S} .dh8 .dh-head{padding-top:8px!important}
}
`),
  slides: [
    s(1, "บ้านทั้งหลัง", `<div class="dh-head"><span class="dh-k">พร้อมอยู่ · เจ็ดห้อง</span><h1 data-words>เห็นทุกห้อง<br>ก่อนซื้อ</h1><p data-animate>บ้านหลังเดียวที่เปิดให้เห็นตั้งแต่ครัวยันห้องใต้หลังคา ก่อนตัดสินใจซื้อ</p></div>`),
    s(2, "ห้องนั่งเล่น", `<div class="dh-head"><span class="dh-k">ELEVATION · ห้องนั่งเล่น</span><h2 data-words>ห้องนั่งเล่น ครบในสี่ชิ้น</h2><p data-animate>โซฟา โคม ชั้นหนังสือ และพรม ถูกจัดวางให้พอดี ราคารวม 51,000 บาท</p></div>`),
    s(3, "สวิตช์ไฟ", `<div class="dh-head"><span class="dh-k">LIGHTS · เจ็ดห้อง</span><h2 data-words>เปิดห้องไหน<br>บ้านก็เปลี่ยน</h2><p data-animate>สวิตช์แยกทุกห้อง ไฟ เสียง และค่าไฟรวมจะเปลี่ยนตามห้องที่เปิด</p></div>
      <div class="dh-metrics" aria-live="polite"><div><span>ไฟรวม</span><b id="dhKwh">148 kWh</b></div><div><span>เสียง</span><b id="dhNoise">ปานกลาง</b></div><div><span>ค่าไฟ</span><b id="dhCost">622 บาท</b></div></div>
      <div class="dh-switches" id="dhSwitches" role="group" aria-label="สวิตช์ไฟรายห้อง"><button class="dh-sw" type="button" data-room="0" aria-pressed="true">นั่งเล่น</button><button class="dh-sw" type="button" data-room="2" aria-pressed="true">ครัว</button><button class="dh-sw" type="button" data-room="3" aria-pressed="true">นอนหลัก</button><button class="dh-sw" type="button" data-room="4" aria-pressed="false">นอนรอง</button><button class="dh-sw" type="button" data-room="5" aria-pressed="false">ห้องน้ำ</button><button class="dh-sw" type="button" data-room="1" aria-pressed="true">บันได</button><button class="dh-sw" type="button" data-room="6" aria-pressed="false">หลังคา</button></div>`),
    s(4, "บันไดซื้อบ้าน", `<div class="dh-head"><span class="dh-k">FIVE STEPS · เส้นทางซื้อ</span><h2 data-words>ขึ้นบันได<br>รับกุญแจ</h2><p data-animate>ทุกช่วงมีกำหนดเวลาและผู้รับผิดชอบชัดเจน</p></div>
      <ol class="dh-route"><li><b>1</b>จองแบบ 10,000 บาท<small>เลือกฝั่งบ้านและวันโอน</small></li><li><b>2</b>ตรวจที่ดิน 7 วัน<small>ชี้แนวเขตและตรวจเอกสาร</small></li><li><b>3</b>อนุมัติสินเชื่อ 14 วัน<small>ยื่นเอกสารชุดเดียว</small></li><li><b>4</b>ตรวจบ้าน 2 รอบ<small>แก้รายการก่อนนัดรับ</small></li><li><b>5</b>รับกุญแจ<small>เข้าอยู่ได้ตามกำหนด</small></li></ol>`),
    s(5, "ผนังกระเบื้องครัว", `<div class="dh-head"><span class="dh-k">KITCHEN SURVEY · 84 ช่อง</span><h2 data-words>ผนังครัว<br>84 ช่อง</h2><p data-animate>กระเบื้องทั้ง 84 ช่องถูกตรวจทีละแผ่นก่อนส่งมอบ</p></div>
      <div class="dh-survey"><div><i class="ok"></i><b>71</b><span>ผ่านทันที · 84.5%</span></div><div><i class="edge"></i><b>8</b><span>รอซ่อมขอบ · 9.5%</span></div><div><i class="new"></i><b>5</b><span>เปลี่ยนใหม่ · 6.0%</span></div></div>
      <p class="dh-note">เก็บภาพก่อนซ่อมและหลังซ่อมไว้ในเอกสารส่งมอบทุกหลัง</p>`),
    s(6, "สี่หน้าบ้าน", `<div class="dh-head"><h2 data-words>สี่ครอบครัว สี่หน้าบ้าน</h2></div><p class="dh-lead" data-animate>แต่ละหลังออกแบบตามครอบครัวจริง ต่างทั้งรูปทรง ห้อง และทางเข้า</p>
      <div class="dh-facades" id="dhFacades" role="group" aria-label="แบบหน้าบ้านทั้งสี่"><button class="dh-fb" type="button" aria-pressed="true">บ้านริมสวน</button><button class="dh-fb" type="button" aria-pressed="false">บ้านหลังยาว</button><button class="dh-fb" type="button" aria-pressed="false">บ้านชั้นเดียว</button><button class="dh-fb" type="button" aria-pressed="false">บ้านมุมถนน</button></div>
      <p class="dh-detail" id="dhDetail">ครอบครัวสี่คน · ห้องนั่งเล่นสองฝั่งและครัวเปิด</p>`),
    s(7, "แปลนพื้น", `<div class="dh-head"><span class="dh-k">FLOOR PLAN · 14 × 9 เมตร</span><h2 data-words>ทุกห้อง<br>มีมาตราส่วน</h2><p data-animate>เฟอร์นิเจอร์ทุกชิ้นใช้สเกลเดียวกับแปลน ทางเดินและพื้นว่างจึงวัดเทียบกันได้ตรง ๆ</p></div>
      <div class="dh-facts"><div><b>1 ช่อง = 1 เมตร</b><span>ตารางทั้งหลังใช้หน่วยเดียวกัน</span></div><div><b>96 ตร.ม. ใช้สอย</b><span>จากพื้นที่รวม 126 ตร.ม.</span></div><div><b>ทางเดิน 1.2 ม.</b><span>กว้างพอสำหรับเก้าอี้และรถเข็น</span></div></div>`),
    s(8, "ประตูหน้า", `<div class="dh-head"><span class="dh-k">FRONT DOOR · พร้อมเข้าอยู่</span><h1 data-words>กุญแจรอ<br>อยู่ในมือคุณ</h1><p data-animate>นัดดูบ้านหลังนี้ได้วันเสาร์และอาทิตย์ 10:00–17:00 ก่อนประตูบานนี้เปิด</p></div>`),
  ].join(""),
  // the drawing code lives in _dollhouse-scenes.js; it travels compressed because it is 57 KB
  script: `(async()=>{const b=Uint8Array.from(atob("${gzipSync(readFileSync(new URL("./_dollhouse-scenes.js", import.meta.url)), { level: 9 }).toString("base64")}"),x=>x.charCodeAt(0)),j=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text(),s=document.createElement("script");s.textContent=j,document.head.appendChild(s)})()`,
};
