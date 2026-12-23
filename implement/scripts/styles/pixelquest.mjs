// Pixel Quest: a continuing 16-bit classroom RPG at a 4px grid. Every slide is another
// screen of the same world, with layered pixel scenery, lantern light and sprite motion.
// Plan (1280x660 content stage): (1) title gate + hero and castle, hero 610x460; (2) world
// map + five stages, map 820x560; (3) tile map 16x10 with five sign tiles; D-pad at 64,492;
// (4) battle tableau 700x540 versus a 720x540 rune ring; (5) shop counter 1280x640 with six
// named goods; (6) inventory grid 820x450 with six canvas objects under transparent targets;
// (7) skill canopy+roots 760x550 with 11 nodes; (8) save halo 720x520 around a 310x460 crystal.
// Second pass adds >40 small parts per slide; all art is deliberately quantised.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "pixelquest";
const S = `[data-style="${id}"]`;
const BG = "#1b1c3a", GREEN = "#3a7d44", GOLD = "#f5d547", ORANGE = "#e4572e";
const SKY = "#5bc0eb", WHITE = "#f7f7ff", N = 8;

const s = (n, section, body) => slide({
  cls: `pq pq${n}`,
  brand: "QUESTLAND ACADEMY",
  section,
  foot: "โลกเกมและคะแนนทั้งหมดเป็นตัวอย่าง ตัวอย่าง",
  n,
  total: N,
  back: `<canvas class="pq-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const items = [
  ["สมุดบันทึก", "list-check", "34", "จดหลักฐานทีละข้อ"],
  ["หลอดไอเดีย", "lightbulb", "52", "เชื่อมเรื่องให้เห็นภาพ"],
  ["แว่นตรวจทาน", "magnifying-glass", "74", "ตรวจหาจุดที่ยังไม่ตรง"],
  ["เข็มทิศ", "compass-rose", "48", "หาเส้นทางที่สั้นกว่า"],
  ["กุญแจเก่า", "old-key", "88", "เปิดทางที่ยังติดอยู่"],
  ["แผนที่พับ", "folded-map", "62", "ทบทวนก่อนส่งงาน"],
];
const pickButtons = items.map((it, i) => `<button type="button" class="pq-slot s${i + 1}" aria-label="${it[0]} ${it[2]} เพชร"><i></i><b>${it[0]}</b><span>${it[2]}</span></button>`).join("");

const css = shellCss(id, {
  a1: GOLD, a2: ORANGE, a3: SKY, bg0: BG, bg1: "#11132b", ink: WHITE,
  muted: "#bfc6e6", line: "rgba(245,213,71,.42)", soft: "#252857",
}, {
  display: '"Press Start 2P","Chakra Petch",monospace',
  sans: '"Chakra Petch","Leelawadee UI",sans-serif', stage: 660,
}) + String.raw`
${S} .slide{background:${BG};overflow:hidden;color:${WHITE}}
${S} .pq-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;image-rendering:pixelated;z-index:0}
${S} .content{z-index:2;color:${WHITE}}
${S} :is(h1,h2,h3){font-family:"Chakra Petch","Leelawadee UI",sans-serif;font-weight:400;color:${WHITE};line-height:1.34;letter-spacing:-.025em;text-shadow:4px 4px 0 #0b0d23}
${S} h1{font-size:104px}${S} h2{font-size:54px}${S} h3{font-size:28px}
${S} p{font:400 19px/1.58 "Chakra Petch","Leelawadee UI",sans-serif;color:#edf0ff}
${S} .en{display:block;font:400 18px/1.45 "Press Start 2P",monospace;letter-spacing:.06em;color:${GOLD}}
${S} strong{font-weight:400;color:${GOLD}}
${S} .pq :is(p,small,b,span,button){font-weight:400}
${S} .pq-dialog,.pq-hud,.pq-prompt,.pq-list,.pq-detail,.pq-hp,.pq-dpad,.pq-shop,.pq-price,.pq-note,.pq-saved{background:#12152f;border:4px solid ${WHITE};box-shadow:0 0 0 4px #070918,8px 8px 0 4px rgba(6,7,22,.72);outline:2px solid ${SKY};outline-offset:-10px}
${S} .pq-dialog::before,.pq-hud::before,.pq-prompt::before,.pq-list::before,.pq-detail::before,.pq-hp::before,.pq-shop::before,.pq-price::before,.pq-note::before,.pq-saved::before{content:"";position:absolute;left:12px;right:12px;top:12px;height:3px;background:${GOLD}}
html${S}${S} .header{left:48px;top:22px;padding:10px 13px 8px;background:#10122a;border:3px solid ${WHITE};box-shadow:5px 5px 0 #070817;outline:2px solid ${ORANGE};outline-offset:-7px;z-index:8}
${S} .header .brand{gap:10px}
${S} .header .mark{width:28px;height:28px;color:${GOLD}}
${S} .brand-text strong{font:400 12px/1.35 "Press Start 2P",monospace;color:${WHITE}}
${S} .brand-text span{font:400 15px/1.4 "Chakra Petch",sans-serif;color:#cbd2f2}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:44px;padding:0 34px;justify-content:space-between;background:#11132b;border-top:4px solid ${WHITE};box-shadow:0 -4px 0 ${GOLD};color:#e9ecff;pointer-events:none}
${S} .footer span{font:400 14px/1.4 "Chakra Petch",sans-serif}
@keyframes pqPop{from{opacity:0;transform:translateY(28px) scale(.96)}to{opacity:1;transform:none;filter:none}}
@keyframes pqStep{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:pqPop .75s steps(7,end) both}
${S} .slide.active [data-words] .w{animation:pqStep .68s steps(6,end) both}
${S} .pq-dialog,.pq-hud,.pq-prompt,.pq-list,.pq-detail,.pq-hp,.pq-shop,.pq-price,.pq-note,.pq-saved{position:absolute;box-sizing:border-box;padding:28px 28px 22px}
${S} .pq-dialog b,.pq-hud b,.pq-prompt b{font:400 19px/1.35 "Press Start 2P",monospace;color:${GOLD}}

/* 1 — title gate */
${S} .pq1 .t{left:64px;top:108px;width:600px}
${S} .pq1 .t p{width:530px;margin-top:16px}
${S} .pq-prompt{left:64px;top:492px;width:410px;min-height:102px;padding:25px 26px 20px}
${S} .pq-prompt small{display:block;margin-top:7px;font:400 16px/1.5 "Chakra Petch",sans-serif;color:#e1e5fa}
${S} .pq1 .sys{left:858px;top:98px;width:334px;padding:20px 22px;text-align:right;text-shadow:2px 2px 0 #0b0d23;background:#12152f;border:4px solid ${WHITE};box-shadow:0 0 0 4px #070918,6px 6px 0 4px rgba(6,7,22,.68);outline:2px solid ${SKY};outline-offset:-9px}
${S} .pq1 .sys b{display:block;font:400 18px/1.5 "Press Start 2P",monospace;color:${GOLD}}
${S} .pq1 .sys span{display:block;margin-top:8px;font:400 17px/1.55 "Chakra Petch",sans-serif}

/* 2 — world map */
${S} .pq2 .t{left:858px;top:104px;width:366px;text-align:right}
${S} .pq2 .t p{padding:10px 13px;background:#12152f;border-right:4px solid ${GOLD}}
${S} .pq-list{left:858px;top:246px;width:366px;padding:29px 26px 20px}
${S} .pq-list ol{list-style:none;margin:0;padding:0;display:grid;gap:11px}
${S} .pq-list li{display:grid;grid-template-columns:56px 1fr;align-items:center;gap:10px;font:400 28px/1 "Press Start 2P",monospace;color:${GOLD}}
${S} .pq-list li span{font:400 17px/1.45 "Chakra Petch",sans-serif;color:#edf0ff}
${S} .pq-list li small{display:block;font-size:15px;color:#b6bee6}

/* 3 — tile walk */
${S} .pq3 .t{left:834px;top:98px;width:388px;text-align:right}
${S} .pq3 .t p{width:370px;margin-left:auto;margin-top:10px;padding:10px 13px;background:#12152f;border-left:4px solid ${GOLD}}
${S} .pq-dpad{left:64px;top:472px;width:250px;height:158px;padding:0}
${S} .pq-dpad .pad-label{position:absolute;left:24px;right:24px;top:17px;text-align:center;font:400 14px/1.3 "Press Start 2P",monospace;color:${GOLD}}
${S} .pq-dpad button{position:absolute;width:54px;height:54px;padding:0;border:3px solid ${WHITE};background:#262a61;color:${WHITE};font:400 23px/1 sans-serif;cursor:pointer;box-shadow:0 5px 0 #060817}
${S} .pq-dpad button:active{transform:translateY(4px);box-shadow:0 1px 0 #060817}
${S} .pq-dpad .up{left:98px;top:40px}.pq-dpad .left{left:35px;top:99px}.pq-dpad .down{left:98px;top:99px}.pq-dpad .right{left:161px;top:99px}
${S} .pq-dpad button:focus-visible,.pq-slot:focus-visible{outline:4px solid ${GOLD};outline-offset:4px}
${S} .pq3 .pq-dialog{left:744px;top:376px;width:476px;min-height:182px}
${S} .pq3 .pq-dialog b{display:block;font:400 28px/1.35 "Chakra Petch";color:${GOLD}}
${S} .pq3 .pq-dialog p{margin-top:8px}
${S} .pq3 .score{left:64px;top:108px;width:270px;text-align:left;font:400 54px/1.2 "Press Start 2P",monospace;color:${WHITE};text-shadow:4px 4px 0 #090a1d}
${S} .pq3 .score small{display:block;margin-top:8px;font:400 17px/1.4 "Chakra Petch",sans-serif;color:${GOLD};text-shadow:none}

/* 4 — battle */
${S} .pq4 .t{left:64px;top:102px;width:360px}
${S} .pq4 .t p{width:330px;margin-top:10px}
${S} .pq-hp{left:64px;top:330px;width:390px;padding:27px 25px 20px}
${S} .pq-hp .row{display:grid;grid-template-columns:118px 1fr 60px;gap:10px;align-items:center;margin:12px 0;font:400 16px/1.3 "Chakra Petch",sans-serif}
${S} .pq-hp .bar{height:16px;background:#060817;border:3px solid ${WHITE};overflow:hidden}
${S} .pq-hp .bar i{display:block;height:100%;background:linear-gradient(90deg,${ORANGE},${GOLD});width:var(--hp)}
${S} .pq-hp .row:last-child .bar i{background:linear-gradient(90deg,#c92c48,${ORANGE})}
${S} .pq-hp .num{font:400 15px/1 "Press Start 2P",monospace;color:${GOLD};text-align:right}
${S} .pq4 .say{left:766px;top:474px;width:450px;min-height:144px;padding:28px 30px 22px}

/* 5 — shop */
${S} .pq5 .t{left:64px;top:104px;width:390px;padding:23px 24px 20px;background:#12152f;border:4px solid ${WHITE};box-shadow:0 0 0 4px #070918;outline:2px solid ${SKY};outline-offset:-9px}
${S} .pq5 .t p{width:360px;margin-top:10px}
${S} .pq-price{left:64px;top:430px;width:340px;padding:28px 26px;min-height:134px}
${S} .pq-price b{display:block;font:400 48px/1.1 "Press Start 2P",monospace;color:${GOLD}}
${S} .pq-price span{display:block;margin-top:9px;font:400 17px/1.5 "Chakra Petch",sans-serif}
${S} .pq-shop{left:852px;top:222px;width:370px;padding:28px 25px 20px}
${S} .pq-shop div{display:grid;grid-template-columns:28px 1fr 58px;gap:8px;align-items:baseline;padding:7px 0;border-bottom:2px dashed rgba(247,247,255,.27);font:400 17px/1.35 "Chakra Petch",sans-serif}
${S} .pq-shop div:last-child{border-bottom:0}
${S} .pq-shop i{font:400 15px/1 "Press Start 2P",monospace;color:${SKY};font-style:normal}
${S} .pq-shop b{font-weight:400;color:#edf0ff}
${S} .pq-shop span{text-align:right;color:${GOLD};font:400 17px/1.35 "Press Start 2P",monospace}

/* 6 — inventory */
${S} .pq6 .t{left:850px;top:104px;width:374px;text-align:right;padding:23px 24px 20px;background:#12152f;border:4px solid ${WHITE};box-shadow:0 0 0 4px #070918;outline:2px solid ${SKY};outline-offset:-9px}
${S} .pq6 .t p{width:326px;margin-left:auto;margin-top:10px}
${S} .pq-grid{left:36px;top:178px;width:820px;height:450px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:10px;padding:10px;background:rgba(12,15,39,.72);border:4px solid ${WHITE};box-shadow:0 0 0 4px #070918,8px 8px 0 4px rgba(6,7,22,.58);outline:2px solid ${SKY};outline-offset:-10px}
${S} .pq-slot{position:relative;min-width:0;min-height:78px;padding:8px 8px 6px;border:3px solid #7279ae;background:rgba(15,19,48,.16);color:${WHITE};font:400 16px/1.25 "Chakra Petch",sans-serif;text-align:left;cursor:pointer}
${S} .pq-slot i{display:none}
${S} .pq-slot b{margin-top:102px;padding:2px 5px;background:#12152f}
${S} .pq-slot b{display:block;font-weight:400;color:${WHITE}}
${S} .pq-slot span{position:absolute;right:8px;top:8px;padding:3px 5px;background:#12152f;font:400 14px/1 "Press Start 2P",monospace;color:${GOLD}}
${S} .pq-slot[aria-pressed=true]{border-color:${GOLD};background:rgba(49,56,114,.38);box-shadow:inset 0 0 0 3px ${ORANGE}}
${S} .pq-detail{left:850px;top:402px;width:374px;min-height:190px;padding:30px 28px 22px}
${S} .pq-detail b{display:block;font:400 28px/1.35 "Chakra Petch",sans-serif;color:${GOLD}}
${S} .pq-detail p{margin-top:10px}
${S} .pq-detail small{display:block;margin-top:12px;font:400 16px/1.5 "Chakra Petch",sans-serif;color:#cbd2f2}

/* 7 — skill tree */
${S} .pq7 .t{left:64px;top:104px;width:376px}
${S} .pq7 .t p{width:348px;margin-top:12px}
${S} .pq7 .note{left:64px;top:394px;width:350px;padding:27px 25px 22px}
${S} .pq7 .note b{display:block;font:400 36px/1.25 "Chakra Petch",sans-serif;color:${GOLD}}
${S} .pq7 .note span{display:block;margin-top:9px;font:400 18px/1.5 "Chakra Petch",sans-serif}

/* 8 — save */
${S} .pq8 .t{left:646px;top:124px;width:568px;text-align:right}
${S} .pq8 .t p{width:500px;margin:16px 0 0 auto}
${S} .pq8 .saved{left:720px;top:418px;width:494px;padding:28px 28px 22px}
${S} .pq8 .saved b{display:block;font:400 30px/1.35 "Chakra Petch",sans-serif;color:${GOLD}}
${S} .pq8 .saved span{display:block;margin-top:8px;font:400 18px/1.5 "Chakra Petch",sans-serif}

@media(max-width:720px){
  ${S} .pq-scene{position:relative;width:100%;height:clamp(260px,78vw,390px);left:auto;top:auto;order:0}
  html${S}${S} .header{position:relative;inset:auto;width:auto;margin:10px 18px 4px;padding:9px 10px 7px}
  ${S} .content{display:flex;flex-direction:column;padding-top:0}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;margin-left:0!important;margin-right:0!important;text-align:left!important;padding:12px 22px!important}
  ${S} h1{font-size:54px}${S} h2{font-size:38px}${S} h3{font-size:27px}
  ${S} .pq1 .t p,.pq3 .t p,.pq4 .t p,.pq5 .t p,.pq6 .t p,.pq7 .t p,.pq8 .t p{width:auto!important}
  ${S} .pq-list ol{grid-template-columns:1fr 1fr}${S} .pq-list li{grid-template-columns:44px 1fr;font-size:24px}
  ${S} .pq-dpad{height:168px!important;padding:0!important}
  ${S} .pq-shop{width:auto!important}
  ${S} .pq-grid{width:auto!important;height:auto!important;grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .pq-slot{min-height:108px}
  ${S} .pq-slot b{margin-top:0}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:13px 22px;gap:12px;background:#11132b}
}
`;

export default {
  id,
  name: "Pixel Quest",
  category: "education",
  register: "education",
  transition: "shutter",
  fonts: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400&family=Press+Start+2P&display=swap",
  icons: [["game-controller", "fill"]],
  routing: {
    useWhen: "สอนเป็นด่านให้ผู้เรียนลองตัดสินใจ เก็บหลักฐาน และเห็นผลของคำตอบทันที",
    fonts: "Press Start 2P EN · Chakra Petch TH",
    grammar: "โลกเกมบทบาทสมมติแบบภาพพิกเซล เดินบนแผนที่ ต่อสู้กับข้อผิดพลาด ซื้อเครื่องมือ เก็บของ และเปิดทักษะเป็นห่วงโซ่ ข้อความอยู่ในกรอบบทสนทนาตามกฎของเกม",
    avoid: "เนื้อหาที่ต้องเป็นตารางยาว คำอธิบายเชิงกฎหมาย หรือภาพถ่ายproduct",
  },
  css,
  slides: [
    s(1, "ด่านเริ่มต้น", `<div class="t"><span class="en" data-animate>QUESTLAND / TURN 01</span><h1 data-words>ป้อมคำตอบ</h1><p data-animate>ทุกคำถามคือประตู ทุกคำตอบที่ตรวจแล้วคือกุญแจ เริ่มจากป้อมเล็ก ๆ แล้วเดินให้ถึงห้องสุดท้าย</p></div><div class="pq-prompt" data-animate><b>PRESS START</b><small>ออกเดินทางด้วยคำถามหนึ่งข้อ</small></div><div class="sys"><b>SAVE 01</b><span>ห้าทางเลือก · ห้าป้ายความรู้<br>คะแนนเต็ม 100</span></div>`),
    s(2, "แผนที่ห้าด่าน", `<div class="t"><h2 data-words>ห้าด่าน<br>หนึ่งเส้นทาง</h2><p data-animate>แต่ละด่านเพิ่มเครื่องมือหนึ่งชิ้น ก่อนจะผ่านประตูหน้าได้</p></div><div class="pq-list" data-animate><ol><li>01<span>ตั้งคำถาม<small>มองหาสิ่งที่ยังไม่ชัด</small></span></li><li>02<span>ยกตัวอย่าง<small>ทำให้เรื่องนามธรรมจับต้องได้</small></span></li><li>03<span>ลองทำ<small>ลงมือแล้วดูผลที่เปลี่ยน</small></span></li><li>04<span>ตรวจคำตอบ<small>เทียบหลักฐานก่อนเชื่อ</small></span></li><li>05<span>สอนต่อ<small>อธิบายให้คนอื่นทำได้</small></span></li></ol></div>`),
    s(3, "เดินเก็บบทเรียน", `<div class="t"><h2 data-words>ทางเดินมี<br>ห้าป้าย</h2><p data-animate>ตัวละครยืนอยู่บนตาราง 16×10 ป้ายแต่ละป้ายเพิ่ม 20 คะแนนและติดธงไว้บนแผนที่</p></div><div class="score"><span id="pq3Score">20</span><small id="pq3Found">พบแล้ว 1 / 5 ป้าย</small></div><div class="pq-dpad" aria-label="ทิศทางการเดิน"><span class="pad-label">MOVE</span><button type="button" class="up" aria-label="เดินขึ้น">▲</button><button type="button" class="left" aria-label="เดินซ้าย">◀</button><button type="button" class="down" aria-label="เดินลง">▼</button><button type="button" class="right" aria-label="เดินขวา">▶</button></div><div class="pq-dialog" data-animate><b id="pq3Name">ตั้งคำถาม</b><p id="pq3Lesson">เห็นช่องว่างก่อน แล้วค่อยตั้งคำถามที่ตรวจได้</p></div>`),
    s(4, "ต่อสู้กับข้อผิดพลาด", `<div class="t"><h2 data-words>ข้อผิดพลาด<br>ไม่ใช่ศัตรูสุดท้าย</h2><p data-animate>ทีมสามคนลดพลังของปัญหาด้วยหลักฐาน การทดลอง และคำอธิบายที่คนอื่นเข้าใจได้</p></div><div class="pq-hp" data-animate><div class="row"><span>ข้อผิดพลาด</span><div class="bar"><i style="--hp:68%"></i></div><span class="num">68</span></div><div class="row"><span>หลักฐาน</span><div class="bar"><i style="--hp:84%"></i></div><span class="num">84</span></div><div class="row"><span>การทดลอง</span><div class="bar"><i style="--hp:76%"></i></div><span class="num">76</span></div><div class="row"><span>คำอธิบาย</span><div class="bar"><i style="--hp:92%"></i></div><span class="num">92</span></div></div><div class="say pq-dialog" data-animate><b>อ่านสัญญาณ</b><p>ปัญหาลดลงเมื่อหลักฐานตรวจซ้ำได้ ไม่ใช่เมื่อเสียงคนตอบดังกว่า</p></div>`),
    s(5, "ร้านเครื่องมือ", `<div class="t"><h2 data-words>ซื้อเครื่องมือ<br>ไม่ใช่คำตอบ</h2><p data-animate>ของหกชิ้นช่วยให้การคิดช้าลงพอจะเห็นร่องรอยที่กำลังมองข้าม</p></div><div class="pq-price"><b>100</b><span>เพชรเริ่มต้น · ราคารวมทั้งร้าน 358</span></div><div class="pq-shop" data-animate><div><i>01</i><b>สมุดบันทึก</b><span>34</span></div><div><i>02</i><b>หลอดไอเดีย</b><span>52</span></div><div><i>03</i><b>แว่นตรวจทาน</b><span>74</span></div><div><i>04</i><b>เข็มทิศ</b><span>48</span></div><div><i>05</i><b>กุญแจเก่า</b><span>88</span></div><div><i>06</i><b>แผนที่พับ</b><span>62</span></div></div>`),
    s(6, "กระเป๋าเครื่องมือ", `<div class="t"><h2 data-words>ของหนึ่งชิ้น<br>เปลี่ยนทางที่เห็น</h2><p data-animate>แต่ละช่องบอกว่ามันช่วยงานช่วงไหน</p></div><div class="pq-grid" id="pqSlots">${pickButtons}</div><div class="pq-detail" data-animate><b id="pqDetailName">สมุดบันทึก</b><p id="pqDetailUse">จดหลักฐานทีละข้อ</p><small id="pqDetailNote">ใช้ได้ทุกด่าน เพิ่มคะแนนเมื่อย้อนอ่าน</small></div>`),
    s(7, "ผังทักษะ", `<div class="t"><h2 data-words>ทักษะไม่เรียงเป็นแถว<br>มันแตกราก</h2><p data-animate>แกนกลางคือการตั้งคำถาม กิ่งซ้ายตรวจหลักฐาน กิ่งขวาลองใหม่ แล้วบรรจบที่การสอนต่อ</p></div><div class="note" data-animate><b>5 แกน · 11 ปม</b><span>ทุกเส้นต้องมีหลักฐานรองรับ ไม่มีทางลัดข้ามการตรวจซ้ำ</span></div>`),
    s(8, "จุดบันทึก", `<div class="t"><h1 data-words>บันทึกไว้ที่<br>ป้อมคำตอบ</h1><p data-animate>คุณไม่ได้เก็บคำตอบไว้ทั้งหมด แต่เก็บวิธีกลับมาหาคำตอบอีกครั้ง</p></div><div class="saved" data-animate><b>จุดบันทึก 01 · บันทึกครบ</b><span>5 ป้าย · 100 คะแนน · 1 ทางกลับ</span></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
const details=[["สมุดบันทึก","จดหลักฐานทีละข้อ","ใช้ได้ทุกด่าน เพิ่มคะแนนเมื่อย้อนอ่าน"],["หลอดไอเดีย","เชื่อมเรื่องให้เห็นภาพ","จับคู่ตัวอย่างกับนิยามได้หนึ่งครั้ง"],["แว่นตรวจทาน","ตรวจหาจุดที่ยังไม่ตรงก่อนส่ง","ลดโอกาสผิดซ้ำระหว่างทาง"],["เข็มทิศ","หาเส้นทางที่สั้นกว่า","ลดเวลาระหว่างทางหนึ่งช่วง"],["กุญแจเก่า","เปิดทางที่ยังติดอยู่","ปลดล็อกป้ายซ่อนหนึ่งจุด"],["แผนที่พับ","ทบทวนก่อนส่งงาน","แสดงลำดับทั้งห้าด่านในแผนที่"]];
const TAU=Math.PI*2, C={bg:"#1b1c3a",g:"#3a7d44",y:"#f5d547",o:"#e4572e",b:"#5bc0eb",w:"#f7f7ff",d:"#090b22",m:"#252857",p:"#6543a8"};
const ORANGE=C.o,GOLD=C.y,WHITE=C.w,BG=C.bg,SKY=C.b;
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const G=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);for(const q of st)g.addColorStop(q[0],q[1]);return g};
const Rg=(c,x0,y0,r0,x1,y1,r1,st)=>{const g=c.createRadialGradient(x0,y0,r0,x1,y1,r1);for(const q of st)g.addColorStop(q[0],q[1]);return g};
const trim=(c,x,y,w,h,col)=>{R(c,x,y,w,4,col);R(c,x,y+h-4,w,4,col);R(c,x,y,4,h,col);R(c,x+w-4,y,4,h,col)};
const pxGlyph=(c,n,x,y,s,col)=>{const g={"1":["010","110","010","010","111"],"2":["111","001","111","100","111"],"3":["111","001","111","001","111"],"4":["101","101","111","001","001"],"5":["111","100","111","001","111"]}[n]||["111","001","111","001","111"];R(c,x+s,y+s,3*s,5*s,"#0a0d24");for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(g[j][i]==="1")R(c,x+i*s,y+j*s,s,s,col)};
const shade=(c,x,y,w,h,a)=>{c.fillStyle="rgba(5,7,26,"+a+")";c.fillRect(x,y,w,h)};
const cloud=(c,x,y,s,col)=>{for(let i=0;i<7;i++){const z=(i<4?1:.7)*s;R(c,x+i*s*.62,y+(i%3)*s*.35,z*2.3,s*.8,col);R(c,x+s*.3+i*s*.48,y-s*.5,z*1.25,s*.9,col)}R(c,x+s*.55,y+s*.65,s*3.5,s*.38,col)};
const tree=(c,x,y,s,t,i=0)=>{R(c,x-s*.27,y-s*1.7,s*.54,s*2.1,"#6f452c");R(c,x-s*.13,y-s*1.7,s*.18,s*2.05,"#9b6538");for(let k=0;k<5;k++){const a=k-2,w=s*(1.4-Math.abs(a)*.22),xx=x-a*s*.38,yy=y-s*(2.35+(2-Math.abs(a))*.28)+Math.sin(t*.7+i+k)*s*.04;R(c,xx-w/2,yy,w,s*.55,k%2?"#2e6a3d":"#438b4e");R(c,xx-w*.34,yy-s*.29,w*.68,s*.42,"#62a75e")}R(c,x-s*.34,y-s*2.7,s*.34,s*.18,"#f5d547")};
const grass=(c,w,h,t,seed=0)=>{R(c,0,0,w,h,G(c,0,0,w,h,[[0,"#17214a"],[.46,"#27516a"],[1,"#1b3a42"]]));for(let i=0;i<62;i++){const x=(i*137+seed*41)%1280,y=100+((i*73+seed*19)%520),k=4+(i%3)*3;R(c,x,y,k+(i%2)*3,4,i%5===0?"#3d7a4d":"#2f6650");if(i%7===0)R(c,x+2,y-4,2,4,"#5aa860")}for(let i=0;i<20;i++){const x=(i*251+seed*23)%1280;c.fillStyle="rgba(247,247,255,"+(.12+.12*Math.sin(t+i))+")";c.fillRect(x,150+(i*61)%360,4+(i%3)*2,4)}};
const stars=(c,t,n=38)=>{for(let i=0;i<n;i++){const x=(i*173+29)%1280,y=30+((i*97)%480),a=.28+.45*Math.sin(t*(.7+i%4*.3)+i);c.fillStyle="rgba(247,247,255,"+a+")";c.fillRect(x,y,4+(i%3)*2,4+(i%2)*2);if(i%9===0){R(c,x-4,y+2,12,2,"rgba(247,247,255,.34)");R(c,x+2,y-4,2,12,"rgba(247,247,255,.34)")}}};
const castle=(c,x,y,s,t)=>{const wall="#495082",bd="#f7f7ff",dk="#111735",gl="#f5d547";R(c,x,y-s*.18,s*5,s*1.75,"#343d70");R(c,x,y-s*.05,s*5,10,"#7880b1");for(let i=0;i<12;i++)R(c,x+i*s*.43,y-s*.37,s*.28,s*.22,bd);for(let k=0;k<3;k++){const tx=x+s*.35+k*s*1.68,tw=s*(k===1?1.25:1.05),th=s*(k===1?2.35:1.85);R(c,tx,y-th,tw,th,"#515b93");for(let j=0;j<4;j++)R(c,tx+j*tw*.26,y-th-s*.24,tw*.17,s*.25,bd);R(c,tx+tw*.42,y-th*.72,tw*.2,th*.24,dk);R(c,tx+tw*.42,y-th*.33,tw*.2,th*.28,gl);R(c,tx+tw*.36,y-th*.72,tw*.32,4,gl)}R(c,x+s*2.17,y-s*2.45,5,s*.9,"#d9dbea");R(c,x+s*2.17,y-s*2.52,s*.72,s*.36,ORANGE);R(c,x+s*1.93,y-s*.18,s*.96,s*1.5,"#222b58");for(let i=0;i<8;i++){R(c,x+s*2.02+i%2*s*.18,y-s*.43+Math.floor(i/2)*s*.31,s*.17,s*.22,i%3===0?gl:"#f7f7ff")}shade(c,x,y+s*1.3,s*5,s*.32,.25)};
const hero=(c,x,y,s,dir=1,t=0,walk=0)=>{const bob=walk?Math.round(Math.sin(t*14)*2)*4:0,yy=y+bob;shade(c,x-s*.33,yy+s*.06,s*.68,8,.32);R(c,x-s*.22,yy-s*1.12,s*.44,s*.3,"#cbd2f2");R(c,x-s*.28,yy-s*.88,s*.56,s*.22,"#dbe0fa");R(c,x-s*.2,yy-s*.7,s*.4,s*.54,dir>0?"#5bc0eb":"#3c8ab9");R(c,x-s*.27,yy-s*.38,s*.54,s*.18,"#f5d547");R(c,x-s*.22,yy-s*.2,s*.18,s*.35,"#24294f");R(c,x+s*.04,yy-s*.2,s*.18,s*.35,"#24294f");R(c,x-s*.22,yy+s*.12,s*.2,s*.1,"#090b22");R(c,x+s*.04,yy+s*.12,s*.2,s*.1,"#090b22");R(c,x+dir*s*.32,yy-s*.7,dir*s*.1,s*.58,"#f7f7ff");R(c,x+dir*s*.29,yy-s*.1,dir*s*.16,s*.08,"#d9a52e");if(dir>0){R(c,x+s*.27,yy-s*.58,s*.2,s*.34,"#e4572e");R(c,x+s*.34,yy-s*.5,s*.08,s*.16,"#f5d547")}else{R(c,x-s*.47,yy-s*.58,s*.2,s*.34,"#e4572e");R(c,x-s*.42,yy-s*.5,s*.08,s*.16,"#f5d547")}};
const signPost=(c,x,y,s,active,t,i)=>{R(c,x-4,y-s*.72,8,s*.78,"#74462a");R(c,x-4,y-s*.72,3,s*.78,"#b8783e");R(c,x-s*.42,y-s*1.04,s*.84,s*.46,active?GOLD:"#2a3160");trim(c,x-s*.42,y-s*1.04,s*.84,s*.46,active?ORANGE:WHITE);pxGlyph(c,i+1,Math.round(x-s*.09),Math.round(y-s*.98),3,active?BG:WHITE);if(active){c.fillStyle="rgba(245,213,71,"+(.16+.1*Math.sin(t*2+i))+")";c.fillRect(x-s*.6,y-s*1.2,s*1.2,s*.8)}};
const castleFar=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,0,720,[[0,"#10152f"],[.4,"#23285c"],[1,"#41265a"]]));stars(c,t,46);for(let i=0;i<10;i++)cloud(c,(i*184+t*(4+i%3))%1380-100,110+(i%5)*52,18+i%3*6,i%2?"#434c86":"#333d75");for(let i=0;i<8;i++){const x=i*175-50,y=390+Math.sin(i*1.2)*25,s=70+(i%3)*18;c.fillStyle=i%2?"#222a59":"#2d3568";c.beginPath();c.moveTo(x,520);c.lineTo(x+s,y);c.lineTo(x+s*2,520);c.fill()}R(c,0,430,1280,290,G(c,0,430,0,720,[[0,"#263b5e"],[.5,"#173244"],[1,"#0d172d"]]));for(let i=0;i<38;i++)tree(c,(i*79+23+t*2)%1320,520+(i%6)*26,18+(i%4)*4,t,i);};
const tileMap=(c,w,h,t,heroPos,visited,offset=0)=>{const ts=64,ox=-16+offset,oy=42;R(c,0,0,1280,720,"#0b102b");R(c,ox,oy,ts*16,ts*10,"#315f43");R(c,ox,oy+2*ts,ts*16,2*ts,"#376b4b");R(c,ox+4*ts,oy+6*ts,7*ts,3*ts,"#2b6041");
const trail=(x,y,ww,hh)=>{R(c,x-4,y-4,ww+8,hh+8,"#624b31");R(c,x,y,ww,hh,"#b18751");R(c,x+5,y+5,Math.max(4,ww-10),6,"#d1ab68")};
const wx=ox+10*ts,wy=oy;R(c,wx-8,wy,6*ts+8,3*ts,"#174052");R(c,wx,wy,6*ts,3*ts,"#286985");R(c,wx,wy+3*ts-12,6*ts,12,"#3b8a95");R(c,wx,wy+3*ts-4,6*ts,4,"#d2b167");
for(let i=0;i<18;i++){const x=wx+10+((i*83+t*18)%(6*ts-32)),y=wy+16+Math.floor(i/6)*56+(i%3)*8;R(c,x,y,26+(i%3)*10,4,"rgba(247,247,255,.34)");if(i%4===0)R(c,x+12,y-4,20,4,"rgba(255,255,255,.18)")}
for(let i=0;i<12;i++){const x=wx+22+i*29,y=wy+3*ts-18-(i%2)*7;R(c,x,y-16,4,20,"#2f6b45");R(c,x-2,y-12,8,6,i%3?GOLD:ORANGE);if(i%3===0){R(c,x+7,y-9,4,13,"#65a36a");R(c,x+5,y-15,8,6,"#65a36a")}}
trail(ox+6*ts+20,oy+5*ts+2,24,5*ts-4);trail(ox+6*ts+32,oy+5*ts+20,2*ts-2,24);trail(ox+8*ts+20,oy+3*ts+2,24,2*ts);trail(ox+8*ts+32,oy+3*ts+20,2*ts-2,24);
const clumps=[[0,1],[3,1],[5,2],[7,3],[0,5],[5,5],[8,5],[9,6],[11,6],[14,6],[1,9],[4,9],[9,9],[14,9]];for(let i=0;i<clumps.length;i++){const gx=ox+clumps[i][0]*ts+12,gy=oy+clumps[i][1]*ts+12;for(let k=0;k<5;k++){const x=gx+(k%3)*9+(i%2)*3,y=gy+Math.floor(k/3)*8;R(c,x,y,4,10,k%2?"#4a8850":"#5a9a58");R(c,x+(k%2)*4,y+2,3,8,"#397347")}if(i%2===0){R(c,gx+18,gy+11,4,4,GOLD);R(c,gx+22,gy+11,4,4,WHITE);R(c,gx+20,gy+15,4,4,GOLD)}}
R(c,20,108,58,86,"#203d34");R(c,40,88,320,126,"#203d34");R(c,68,76,268,150,"#203d34");R(c,326,104,46,84,"#203d34");
for(let i=0;i<3;i++){const hx=ox+ts+26+i*82,hy=oy+4*ts+26+(i%2)*5;shade(c,hx-8,hy+57,84,12,.34);R(c,hx-8,hy+2,82,10,ORANGE);R(c,hx+2,hy-10,62,12,"#b63c26");R(c,hx+16,hy-18,34,10,ORANGE);R(c,hx,hy+12,66,44,"#d8bd86");R(c,hx+4,hy+16,12,36,"#b58a55");R(c,hx+22,hy+24,16,15,SKY);R(c,hx+26,hy+24,4,15,WHITE);R(c,hx+36,hy+24,4,15,WHITE);R(c,hx+36,hy+24,16,15,SKY);R(c,hx+28,hy+40,24,16,"#5b3927");R(c,hx+36,hy+46,4,4,GOLD);R(c,hx+52,hy-15,8,18,"#6f452c");R(c,hx+50,hy-17,12,4,WHITE)}
for(let i=0;i<9;i++){const x=ox+9*ts+16+(i%3)*58,y=oy+6*ts+48+Math.floor(i/3)*62;tree(c,x,y,21+(i%3)*3,t,i+20)}
for(let i=0;i<24;i++){const q=i%8,x=ox+6*ts+25+(q%2)*14,y=oy+5*ts+24+Math.floor(q/2)*49;R(c,x+3,y+3,12,7,"#6b573b");R(c,x,y,12,7,"#cda66a");if(i%6===0)R(c,x+2,y+1,4,2,WHITE)}
for(let i=0;i<9;i++){const x=ox+6*ts+22+i*15,y=oy+5*ts+24+(i%3)*3;R(c,x+2,y+2,13,5,"#6b573b");R(c,x,y,13,5,"#cda66a")}
for(let i=0;i<8;i++){const x=ox+8*ts+17+i*12,y=oy+3*ts+25+(i%2)*3;R(c,x+2,y+2,7,11,"#6b573b");R(c,x,y,7,11,"#cda66a")}
const way=[[6,6],[6,5],[8,5],[8,3],[10,3]];for(let i=0;i<5;i++){const gx=way[i][0],gy=way[i][1],xx=ox+gx*ts+32,yy=oy+gy*ts+62;signPost(c,xx,yy,44,visited.has(i),t,i);if(visited.has(i)){R(c,xx-4,yy-76,8,28,GOLD);R(c,xx-4,yy-76,26,14,ORANGE)}}const hp=way[heroPos],hx=ox+hp[0]*ts+32,hy=oy+hp[1]*ts+54;hero(c,hx,hy,36,1,t,1);R(c,0,40,1280,8,"rgba(245,213,71,.35)");R(c,0,682,1280,38,"#090b22")};
const mapWorld=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,1280,720,[[0,"#0b1736"],[.45,"#285b62"],[1,"#17363b"]]));stars(c,t,30);for(let i=0;i<11;i++)cloud(c,(i*150+t*5)%1400-80,85+(i%4)*30,18+(i%3)*5,i%2?"#3e4d80":"#2e3d70");R(c,0,300,840,360,"#315b55");for(let i=0;i<38;i++){const x=18+i*23.3,y=126+Math.sin(i*.57)*42;R(c,x,y,24,12,i%2?"#303d6d":"#27345f")}for(let i=0;i<74;i++){const x=(i*117)%820,y=170+(i*53)%440;R(c,x,y,8+(i%3)*4,4,i%4===0?"#6ca55c":"#447b52")}R(c,0,212,820,150,G(c,0,212,0,362,[[0,"#2c75a4"],[.55,"#5bc0eb"],[1,"#2b6f89"]]));for(let i=0;i<19;i++){const x=(i*47+t*18)%840;R(c,x,240+(i%4)*28,34+(i%3)*18,4,"rgba(247,247,255,.35)")}R(c,0,344,820,20,G(c,0,344,0,364,[[0,"#315b55"],[1,"#1c393d"]]));R(c,0,356,820,14,"#c09a54");const levels=[[160,420],[340,310],[500,500],[650,300],[770,450]];for(let i=0;i<levels.length;i++){const [x,y]=levels[i],cl=[[0,"#a4402d"],[1,"#f5d547"],[2,"#468f72"],[3,"#4a63a1"],[4,"#7b468d"]][i];R(c,x-54,y-76,108,84,"#0c1029");R(c,x-48,y-70,96,72,cl);R(c,x-34,y-58,68,48,i===4?"#2b214e":"#343c68");for(let k=0;k<3;k++)R(c,x-24+k*20,y-50,12,12,i===4?WHITE:GOLD);R(c,x-60,y+4,120,12,"#090b22");R(c,x-8,y-112,16,36,"#b97c3d");R(c,x-8,y-120,56,28,i%2?ORANGE:GOLD);R(c,x+34,y-112,8,22,"#f7f7ff");R(c,x+10,y-116,28,24,"#101331");pxGlyph(c,i+1,x+18,y-115,4,WHITE);c.fillStyle="rgba(245,213,71,"+(.10+.08*Math.sin(t+i))+")";c.beginPath();c.arc(x,y-50,72,0,TAU);c.fill()}for(let i=0;i<16;i++)tree(c,35+i*52,540+Math.sin(i)*15,22+(i%3)*3,t,i);for(let i=0;i<14;i++){const x=24+i*56,y=370+(i%3)*22;R(c,x,y,38,30,i%2?"#6f4c7d":"#4d5e91");R(c,x-5,y-8,48,12,i%2?ORANGE:GOLD);R(c,x+10,y+8,8,10,WHITE);R(c,x+25,y+8,8,10,WHITE);R(c,x+15,y-28,7,18,"#b0b7df");R(c,x+10,y-34,16,7,"#b0b7df")}for(let i=0;i<30;i++){const x=(i*31+t*9)%810;R(c,x,230+i%5*25,14+(i%3)*8,4,"rgba(247,247,255,.3)")}R(c,816,0,464,720,G(c,816,0,1280,0,[[0,"rgba(18,22,52,.86)"],[1,"rgba(11,13,35,.96)"]]));};
const battleScene=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,1280,720,[[0,"#091126"],[.5,"#31215d"],[1,"#151d3d"]]));stars(c,t,34);for(let i=0;i<12;i++)cloud(c,(i*132+t*8)%1370-90,92+(i%3)*34,24,"#2c2f69");for(let i=0;i<24;i++){const x=i*58,y=470+(i%5)*9;R(c,x,y,12,36,"#171b3e");R(c,x+3,y-12,6,16,i%2?ORANGE:"#5bc0eb")}R(c,0,562,1280,158,G(c,0,562,0,720,[[0,"#1a2e48"],[1,"#080d23"]]));c.strokeStyle="rgba(245,213,71,.32)";c.lineWidth=12;c.beginPath();c.ellipse(850,360,370,260,0,0,TAU);c.stroke();c.strokeStyle="rgba(91,192,235,.28)";c.lineWidth=4;c.beginPath();c.ellipse(850,360,326,222,0,0,TAU);c.stroke();for(let i=0;i<28;i++){const a=i/28*TAU,x=850+Math.cos(a)*350,y=360+Math.sin(a)*242;R(c,x-5,y-5,10,10,i%3?GOLD:SKY)}for(let i=0;i<12;i++){const x=594+i*49;R(c,x,518,4,28,"#151a3e");R(c,x-9,510,22,14,i%2?ORANGE:"#5bc0eb")}const ex=822,ey=260;shade(c,ex-145,ey+138,290,26,.36);R(c,ex-92,ey-100,184,172,G(c,ex-92,ey-100,ex+92,ey+72,[[0,"#8e53c5"],[.52,"#4d347f"],[1,"#251b50"]]));R(c,ex-120,ey-65,42,96,"#31215e");R(c,ex+78,ey-65,42,96,"#31215e");R(c,ex-48,ey-132,96,42,"#5d3a93");R(c,ex-66,ey-142,22,32,"#f5d547");R(c,ex+44,ey-142,22,32,"#f5d547");for(let i=0;i<2;i++){const xx=ex-45+i*62,yy=ey-36;R(c,xx,yy,36,28,WHITE);R(c,xx+8,yy+6,12,16,BG);R(c,xx-2,yy-8,40,8,ORANGE)}R(c,ex-30,ey+28,72,24,"#140f31");for(let i=0;i<5;i++){R(c,ex-24+i*12,ey+30,6,10,WHITE);R(c,ex-42,ey+58+i*12,96-i*10,5,"#6b45a1")}for(let i=0;i<11;i++){const xx=ex-108+i*22,ang=Math.sin(t*1.5+i)*4;R(c,xx,ey+74+ang,8,18,i%2?"#e4572e":"#f5d547")}const a=930,b=210;for(let i=0;i<3;i++){const x=a+i*110,y=b+i*68;shade(c,x-36,y+45,78,14,.28);R(c,x-22,y-76,44,42,i===0?"#dbe0fa":i===1?"#64c7a1":"#f5d547");R(c,x-28,y-82,56,18,WHITE);R(c,x-18,y-38,36,76,i===0?"#3d91b9":i===1?"#2f795e":"#b56536");R(c,x-14,y-24,12,28,"#090b22");R(c,x+2,y-24,12,28,"#090b22");R(c,x-10,y+38,20,22,"#23284b");if(i===0)R(c,x+20,y-28,56,8,"#f7f7ff"),R(c,x+66,y-38,8,20,GOLD);if(i===1)R(c,x-38,y-5,14,32,"#5bc0eb"),R(c,x-42,y+10,22,10,"#f5d547");if(i===2)R(c,x+25,y-42,30,42,"#f7f7ff"),R(c,x+38,y-36,4,30,SKY),R(c,x+31,y-29,18,4,SKY)}for(let i=0;i<18;i++){const x=(i*79+t*28)%1280,y=80+(i*47)%290;c.fillStyle="rgba(245,213,71,.42)";c.fillRect(x,y,8,8)}for(let i=0;i<20;i++){const x=90+i*42,y=125+Math.sin(i+t)*8;R(c,x,y,8,4,i%2?"#5bc0eb":"#e4572e")}};
const goods=(c,x,y,id,t)=>{const y0=y+Math.sin(t*1.5+id)*2;if(id===0){R(c,x,y0,44,58,"#5bc0eb");trim(c,x,y0,44,58,WHITE);R(c,x+7,y0+10,30,36,"#20325f");for(let i=0;i<3;i++)R(c,x+13,y0+16+i*8,18,3,GOLD)}else if(id===1){R(c,x-6,y0-12,18,18,GOLD);R(c,x+24,y0-12,18,18,GOLD);R(c,x-10,y0+4,58,48,G(c,x-10,y0+4,x+48,y0+52,[[0,"#f5d547"],[1,"#e4572e"]]));R(c,x+8,y0+14,22,24,WHITE)}else if(id===2){R(c,x+2,y0,38,58,"#dbe0fa");R(c,x+8,y0+6,26,46,SKY);R(c,x+15,y0+11,12,36,"#20325f");R(c,x+28,y0+36,28,8,ORANGE)}else if(id===3){R(c,x+12,y0-8,20,12,"#f5d547");R(c,x,y0+4,44,44,"#7f8ac0");trim(c,x,y0+4,44,44,WHITE);R(c,x+13,y0+17,18,18,BG);R(c,x+19,y0+13,6,26,GOLD);R(c,x+13,y0+23,18,6,GOLD)}else if(id===4){R(c,x+18,y0,8,30,"#f5d547");R(c,x+4,y0+26,36,24,"#e4572e");trim(c,x+4,y0+26,36,24,WHITE);R(c,x+18,y0+34,8,8,BG);R(c,x+36,y0+34,6,8,BG)}else{R(c,x,y0+4,44,50,"#e0d1a1");trim(c,x,y0+4,44,50,"#8c633e");R(c,x+8,y0+14,26,4,ORANGE);for(let i=0;i<3;i++)R(c,x+8+i*12,y0+24,8,12,SKY)}c.fillStyle="rgba(245,213,71,"+(.08+.07*Math.sin(t*2+id))+")";c.fillRect(x-12,y0-18,70,76)};
const shopScene=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,0,720,[[0,"#15152f"],[.56,"#2c244a"],[1,"#111a36"]]));for(let i=0;i<9;i++)R(c,i*155,0,155,80,"#1f214a");for(let i=0;i<8;i++){R(c,i*162+30,100,80,250,"#393764");R(c,i*162+38,112,64,180,"#161834");for(let k=0;k<4;k++)R(c,i*162+46,126+k*40,48,8,"#2b2e5e");for(let k=0;k<3;k++){R(c,i*162+44+k*32,284,20,48,k%2?GOLD:SKY);R(c,i*162+42+k*32,278,24,8,WHITE)}if(i<6)goods(c,i*162+54,150,i,t)}R(c,0,374,1280,346,G(c,0,374,0,720,[[0,"#684529"],[.35,"#9c6836"],[1,"#35202a"]]));for(let i=0;i<13;i++)R(c,i*106,420+i%2*6,94,18,i%2?"#bd7c3f":"#a76734");R(c,0,576,1280,144,"#1b1b38");for(let i=0;i<40;i++)R(c,i*34,586,26,18,i%3?"#2c3162":"#232750");for(let i=0;i<28;i++){const x=(i*91+t*11)%1264,y=386+(i%5)*18;R(c,x,y,18,8,i%2?GOLD:ORANGE);R(c,x+6,y+8,6,14,"#bd7c3f")}for(const x of[95,1020]){R(c,x,0,8,230,"#11132b");R(c,x-28,210,64,42,GOLD);trim(c,x-28,210,64,42,ORANGE);c.fillStyle="rgba(245,213,71,"+(.12+.08*Math.sin(t+x))+")";c.beginPath();c.arc(x+4,230,86,0,TAU);c.fill()}shade(c,270,542,210,22,.28);hero(c,352,530,76,1,t,0);R(c,326,430,56,44,WHITE);R(c,336,438,36,28,ORANGE);R(c,340,442,28,4,GOLD);R(c,326,478,56,10,GOLD);R(c,326,492,56,52,"#354d8a");R(c,369,486,34,12,WHITE);R(c,370,510,36,22,"#e4572e");R(c,376,530,24,18,"#f5d547");R(c,376,530,24,4,WHITE);R(c,345,532,16,18,"#090b22");R(c,376,532,16,18,"#090b22");if(Math.sin(t*1.3)>.8)R(c,420,490,12,12,SKY);for(let i=0;i<22;i++){const x=(i*113+t*15)%1260,y=577+(i%4)*19;R(c,x,y,8,4,i%2?GOLD:SKY)}for(let i=0;i<36;i++)R(c,(i*47)%1280,668+(i%3)*8,4,4,"rgba(247,247,255,.18)")};
const invItems=(c,x,y,id,t,sel)=>{const P=(dx,dy,ww,hh,col)=>R(c,x+dx,y+dy,ww,hh,col);P(8,88,80,5,"#070918");if(sel===id){P(2,0,92,4,GOLD);P(2,92,92,4,GOLD);P(0,2,4,88,GOLD);P(92,2,4,88,GOLD)}
if(id===0){P(14,6,68,82,"#090b22");P(18,10,60,72,"#154e72");P(22,14,52,64,SKY);P(18,10,10,72,"#0f3959");P(28,14,44,4,WHITE);P(30,28,34,5,GOLD);P(30,40,30,5,WHITE);P(30,52,34,5,GOLD);P(66,18,12,56,"#dbe0fa");P(70,22,4,46,WHITE);P(56,8,8,34,ORANGE);P(56,34,8,8,"#9e3522")}
else if(id===1){P(28,8,40,8,"#090b22");P(22,16,52,12,"#090b22");P(16,28,64,30,"#090b22");P(22,58,52,10,"#090b22");P(30,68,36,10,"#2a1d17");P(34,78,28,10,"#d8dbea");P(34,82,28,4,WHITE);P(32,14,32,12,GOLD);P(24,26,48,34,GOLD);P(28,30,14,26,"#ffe98a");P(40,22,12,10,WHITE);P(26,32,8,22,"#fff2ae");P(26,58,44,8,"#f0b832");P(32,66,32,8,ORANGE);for(const a of[[34,0,12,4],[50,0,12,4],[10,20,10,4],[78,20,10,4],[8,38,12,4],[78,38,12,4]])P(a[0],a[1],a[2],a[3],a[0]<20||a[0]>70?SKY:WHITE)}
else if(id===2){P(10,6,64,62,"#090b22");P(16,10,52,54,"#dff7ff");P(20,14,44,46,SKY);P(24,18,36,38,"#76d1ef");P(28,22,24,28,"#20325f");P(30,18,20,8,WHITE);P(36,28,8,16,"#4fa5e4");P(58,56,10,12,"#090b22");P(62,62,26,26,"#090b22");P(64,60,22,24,GOLD);P(68,66,14,4,"#fff0a1");P(68,76,14,6,ORANGE);P(82,78,8,8,WHITE)}
else if(id===3){P(8,8,80,80,"#090b22");P(14,14,68,68,GOLD);P(20,20,56,56,"#20325f");P(26,26,44,44,"#0d1637");P(42,22,12,26,SKY);P(48,16,8,10,WHITE);P(66,42,18,12,ORANGE);P(76,46,8,8,"#ffd7a1");P(42,70,12,14,ORANGE);P(26,42,18,12,"#7581ba");P(38,38,20,20,GOLD);P(44,44,8,8,WHITE);P(26,26,8,8,WHITE)}
else if(id===4){P(8,18,38,58,"#090b22");P(14,12,38,18,"#090b22");P(14,54,38,20,"#090b22");P(16,16,34,18,GOLD);P(16,52,34,20,GOLD);P(22,24,22,32,"#0d1637");P(28,28,12,22,SKY);P(32,18,8,12,WHITE);P(40,38,44,14,"#090b22");P(42,42,48,8,GOLD);P(68,50,10,18,"#090b22");P(68,50,8,16,GOLD);P(82,50,8,14,"#090b22");P(82,50,6,12,GOLD);P(54,32,8,10,WHITE);P(56,34,4,6,ORANGE)}
else{P(8,20,80,58,"#090b22");P(14,24,22,46,"#f0ddb0");P(36,20,24,50,"#d7bd83");P(60,24,22,46,"#f4e6bb");P(38,20,4,50,ORANGE);P(60,24,4,46,"#a76c35");P(16,50,20,8,SKY);P(34,46,6,22,SKY);P(40,42,18,8,SKY);P(60,32,18,8,"#4f9356");P(66,28,12,8,"#4f9356");P(68,56,12,4,ORANGE);P(72,52,4,12,ORANGE);P(72,64,8,8,"#b63c26");P(20,28,8,4,GOLD);P(26,28,8,4,GOLD);P(14,20,72,6,WHITE)}};
const inventoryScene=(c,t,sel)=>{R(c,0,0,1280,720,G(c,0,0,1280,720,[[0,"#0c132e"],[.5,"#1f2857"],[1,"#121630"]]));stars(c,t,26);for(let i=0;i<9;i++)cloud(c,(i*170+t*3)%1380-100,92+(i%3)*34,23,"#272d63");for(let i=0;i<30;i++){const x=i*44,y=132+(i*37)%95;R(c,x,y,28,8,i%2?"#303a70":"#252c5d")}R(c,0,564,1280,156,G(c,0,564,0,720,[[0,"#20395a"],[1,"#0a0f27"]]));for(let i=0;i<24;i++){const x=i*58,y=586+(i%4)*18;R(c,x,y,44,4,"rgba(91,192,235,.22)");R(c,x,y-10,4,14,"#1c2851")}for(let i=0;i<6;i++){const col=i%3,row=Math.floor(i/3),ix=50+col*267+76,iy=192+row*216+4;invItems(c,ix,iy,i,t,sel)}for(let i=0;i<32;i++){const x=40+(i%16)*77,y=i<16?180:620;R(c,x,y,8,8,i%3?SKY:GOLD)}for(let i=0;i<24;i++){const x=(i*137+t*5)%1260,y=85+(i*53)%480;R(c,x,y,4+(i%3)*2,4,"rgba(247,247,255,.28)")}R(c,822,80,360,512,G(c,822,80,1182,592,[[0,"rgba(19,24,56,.92)"],[1,"rgba(10,13,35,.84)"]]));R(c,848,194,306,354,"rgba(245,213,71,.07)");trim(c,848,194,306,354,"rgba(91,192,235,.3)");if(sel===2){c.fillStyle="rgba(91,192,235,"+(.10+.07*Math.sin(t*3))+")";c.beginPath();c.arc(1000,350,130,0,TAU);c.fill()}};
const skillScene=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,1280,720,[[0,"#10152f"],[.48,"#233a5a"],[1,"#0c1831"]]));stars(c,t,31);for(let i=0;i<10;i++)cloud(c,(i*150+t*4)%1400-90,92+(i%3)*32,20,"#34456f");for(let i=0;i<34;i++)tree(c,30+i*38,694-((i*47)%83),22+(i%3)*5,t,i);for(let i=0;i<32;i++){const x=486+i*23,y=116+Math.sin(i*.7)*22;R(c,x,y,30,12,i%2?"#3a7d44":"#2e6a3d");R(c,x+8,y-10,10,12,GOLD)}for(let i=0;i<28;i++){const x=500+i*28,y=602+Math.cos(i*.8)*12;R(c,x,y,10,34+((i*17)%25),i%2?"#6f452c":"#9b6538")}for(let i=0;i<32;i++){const x=520+(i*73)%680,y=130+(i*47)%500;R(c,x,y,6,6,i%3?GOLD:SKY)}const root=[800,560],nodes=[[800,195],[666,275],[928,275],[584,365],[724,382],[842,376],[1010,370],[650,462],[790,470],[916,468],[1080,474]],edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[4,7],[4,8],[5,8],[5,9],[6,9],[6,10]];for(let i=0;i<edges.length;i++){const a=nodes[edges[i][0]],b=nodes[edges[i][1]];R(c,a[0]-5,a[1],10,b[1]-a[1],i<2?GOLD:"#54669b");R(c,a[0]-12,b[1]-8,24,8,i<2?ORANGE:SKY);for(let k=0;k<4;k++){const q=.23+k*.2;R(c,a[0]+(b[0]-a[0])*q-4,a[1]+(b[1]-a[1])*q-4,8,8,i<3?GOLD:"#6f82b9")}}for(let i=0;i<nodes.length;i++){const [x,y]=nodes[i],r=36+(i%3)*4,p=.5+.5*Math.sin(t*1.8+i);c.fillStyle="rgba(91,192,235,"+(.08+.1*p)+")";c.beginPath();c.arc(x,y,r+26,0,TAU);c.fill();R(c,x-r,y-r,r*2,r*2,i<7?G:"#3e4b84");trim(c,x-r,y-r,r*2,r*2,i<4?GOLD:WHITE);R(c,x-r+10,y-r+10,r*2-20,8,i%2?SKY:ORANGE);if(i===0){R(c,x-14,y-14,28,28,WHITE);R(c,x-7,y-7,14,14,BG)}else if(i%3===0){R(c,x-13,y-8,26,16,GOLD);R(c,x-6,y-16,12,32,GOLD)}else if(i%3===1){R(c,x-16,y-10,32,20,WHITE);R(c,x-8,y-5,16,10,ORANGE)}else{R(c,x-14,y-14,28,28,SKY);R(c,x-6,y-6,12,12,WHITE)}R(c,x-r+4,y+r-8,12,8,i<7?GOLD:ORANGE)}R(c,800,195,10,390,G(c,800,195,800,585,[[0,"rgba(245,213,71,.7)"],[1,"rgba(245,213,71,0)"]]));for(let i=0;i<26;i++){const x=520+(i*43)%720,y=140+(i*37)%520;c.fillStyle="rgba(247,247,255,"+(.25+.35*Math.sin(t*1.2+i))+")";c.fillRect(x,y,4+(i%3)*4,4)}};
const saveScene=(c,t)=>{R(c,0,0,1280,720,G(c,0,0,0,720,[[0,"#111632"],[.42,"#3c3567"],[1,"#1c3850"]]));for(let i=0;i<45;i++){const x=(i*157+43)%1280,y=40+(i*83)%350,a=.25+.5*Math.sin(t*.8+i);c.fillStyle="rgba(247,247,255,"+a+")";c.fillRect(x,y,4+(i%3)*2,4)}for(let i=0;i<11;i++)cloud(c,(i*145+t*3)%1400-100,110+(i%4)*40,25,i%2?"#494274":"#332f62");R(c,0,475,1280,245,G(c,0,475,0,720,[[0,"#284c5b"],[.5,"#173a46"],[1,"#0a1830"]]));for(let i=0;i<8;i++){const x=i*175-30,y=420+Math.sin(i)*22;c.fillStyle="#202a58";c.beginPath();c.moveTo(x,500);c.lineTo(x+90,y);c.lineTo(x+190,500);c.fill();R(c,x+70,y,20,52,"#131b3e");R(c,x+83,y+8,20,18,GOLD)}R(c,0,512,1280,208,G(c,0,512,0,720,[[0,"#2b5d59"],[1,"#122a37"]]));for(let i=0;i<32;i++)tree(c,i*44,654-(i%4)*16,24+(i%3)*4,t,i);shade(c,88,592,430,36,.32);R(c,48,560,520,24,"#444a7a");R(c,94,542,430,18,"#777fb1");for(let i=0;i<9;i++)R(c,116+i*53,520,30,22,"#303867");const glow=.45+.2*Math.sin(t*2.2);c.fillStyle="rgba(91,192,235,"+(.12+.08*glow)+")";c.beginPath();c.ellipse(300,384,300,310,0,0,TAU);c.fill();c.strokeStyle="rgba(245,213,71,.34)";c.lineWidth=8;c.beginPath();c.ellipse(300,384,282,292,0,0,TAU);c.stroke();c.save();c.translate(285,516);c.scale(2,1.58);c.translate(-285,-516);R(c,254,286,62,230,G(c,254,286,316,516,[[0,"#e6fbff"],[.45,"#5bc0eb"],[1,"#263d8a"]]));R(c,234,344,102,116,G(c,234,344,336,460,[[0,"#f7f7ff"],[.35,"#5bc0eb"],[1,"#303b86"]]));R(c,268,264,34,52,G(c,268,264,302,316,[[0,"#f7f7ff"],[1,"#5bc0eb"]]));trim(c,234,344,102,116,WHITE);R(c,274,368,24,68,G(c,274,368,298,436,[[0,"#f7f7ff"],[1,"#5bc0eb"]]));c.restore();for(let i=0;i<12;i++){const x=70+i*58,y=184+Math.sin(i*1.3)*38;R(c,x,y,14,14,i%2?SKY:GOLD);R(c,x+3,y-8,8,8,WHITE)}for(let i=0;i<28;i++){const x=76+i*17,y=586+(i%3)*18;R(c,x,y,14,8,i%2?"#59629d":"#303867")}for(let i=0;i<14;i++){const x=180+i*38,y=540+Math.sin(t*1.5+i)*6;R(c,x,y,8,8,i%2?GOLD:ORANGE)}hero(c,590,566,54,1,t,0);R(c,342,166,8,170,"#111733");R(c,342,166,100,44,GOLD);R(c,342,166,100,44,GOLD);R(c,342,166,100,8,WHITE);R(c,386,152,12,70,WHITE);for(let i=0;i<18;i++){const x=(i*83+t*22)%1280,y=230+(i*41)%280;c.fillStyle="rgba(245,213,71,"+(.25+.35*Math.sin(t*1.3+i))+")";c.fillRect(x,y,4+(i%2)*4,4)}};

const scenes={1(c,w,h,t){castleFar(c,t);castle(c,520,470,142,t);hero(c,925,594,110,1,t,1);R(c,0,594,1280,34,"#171b3e");for(let i=0;i<24;i++)R(c,40+i*52,608+(i%3)*4,34,10,i%2?"#343d70":"#262b5b");for(let i=0;i<12;i++){const x=560+i*54;R(c,x,560,6,44,"#151935");R(c,x-6,550,18,12,GOLD)}for(let i=0;i<12;i++){const x=(i*119+t*24)%1280,y=180+(i*43)%290;c.fillStyle="rgba(245,213,71,.28)";c.fillRect(x,y,8,8)}R(c,0,650,1280,70,G(c,0,650,0,720,[[0,"rgba(10,13,35,0)"],[1,"#090b22"]]))},2(c,w,h,t){mapWorld(c,t)},3(c,w,h,t){tileMap(c,w,h,t,state.hero,state.seen,0)},4(c,w,h,t){battleScene(c,t)},5(c,w,h,t){shopScene(c,t)},6(c,w,h,t){inventoryScene(c,t,state.item)},7(c,w,h,t){skillScene(c,t)},8(c,w,h,t){saveScene(c,t)}};
const state={hero:0,seen:new Set([0]),item:0,clock:0};
live.canvas(".pq-scene",function(c,w,h,t,p,dt){c.save();c.scale(w/1280,h/720);state.clock=t;scenes[+c.canvas.dataset.scene](c,1280,720,t);c.restore()},{rest:4});

const lessons=[ ["ตั้งคำถาม","blank","เห็นช่องว่างก่อน แล้วค่อยตั้งคำถามที่ตรวจได้",[6,6]],["ยกตัวอย่าง","example","ตัวอย่างจริงช่วยให้ข้อคิดนามธรรมจับต้องได้",[6,5]],["ลองทำ","practice","ลงมือหนึ่งครั้งเห็นผลมากกว่าจำนิยามสิบครั้ง",[8,5]],["ตรวจคำตอบ","verify","เทียบกับหลักฐานและลองหาคำตอบที่ขัดกัน",[8,3]],["สอนต่อ","explain","เมื่ออธิบายให้คนอื่นได้ ความเข้าใจจึงปิดวง",[10,3]] ];
const decode=function(row){return[row[0],row[2],row[3]]};
const positions=lessons.map(function(x){return x[3]}); const $=function(x){return document.getElementById(x)};
const redraw3=function(){const c=document.querySelector('.pq-scene[data-scene="3"]');if(c&&c.redraw)c.redraw()};
const showLesson=function(i){const x=lessons[i];$('pq3Name').textContent=x[0];$('pq3Lesson').textContent=x[2];$('pq3Score').textContent=String((state.seen.size)*20);$('pq3Found').textContent='พบแล้ว '+state.seen.size+' / 5 ป้าย';live.say('ป้าย '+x[0]+' คะแนนรวม '+state.seen.size*20)};
const hit=function(i){const p=positions[i];return p&&p[0]===state.heroXY[0]&&p[1]===state.heroXY[1]};
state.heroXY=[6,6];state.hero=0;
const move=function(dx,dy){const nx=Math.max(0,Math.min(15,state.heroXY[0]+dx)),ny=Math.max(0,Math.min(9,state.heroXY[1]+dy));state.heroXY=[nx,ny];let found=state.hero;for(let i=0;i<positions.length;i++)if(positions[i][0]===nx&&positions[i][1]===ny){state.seen.add(i);found=i}state.hero=found;showLesson(found);redraw3();const row=lessons[found];const near=lessons.findIndex(function(q){return q[3][0]===nx&&q[3][1]===ny});document.querySelectorAll('.pq3 .pq-dialog').forEach(function(el){el.setAttribute('aria-label',row[0]+' '+row[2])})};
document.querySelectorAll('.pq-dpad button').forEach(function(b){b.addEventListener('click',function(){const k={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[b.classList[0]];move(k[0],k[1])})});
live.pick('#pqSlots',function(i,b){state.item=i;const d=details[i];$('pqDetailName').textContent=d[0];$('pqDetailUse').textContent=d[1];$('pqDetailNote').textContent=d[2];live.say(d[0]+': '+d[1]);const c=document.querySelector('.pq-scene[data-scene="6"]');if(c&&c.redraw)c.redraw()},0);
showLesson(0);
}
`,
};
