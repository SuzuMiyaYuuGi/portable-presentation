// WATERCOLOR BLOOM — drawing plan written before implementation
// 1 COVER: 1280x720 cold-press sheet; bouquet hero bbox x=520..1240, y=30..680 (about 49% of slide), 9 blooms, 28 leaves, 18 stems, wet edge + granulation; light upper-left, shadow lower-right; wash radius breathes 2%. Text stays on dry x=54..520 paper.
// 2 COLOUR STORY: title top-left (54,76,760w), two sentences right (848,74/150,378w), five washes start y=210..588 with 3 bleed layers, 6 vein droplets and pencil ticks; labels y=598..646; slow capillary spread.
// 3 PLAY PAINT: dry text x=54..530; 675x575 pigment bloom on x=550..1225,y=75..650 (42.1%) with 6 petals, 12 leaves, 50 droplets; one 480x54 slider selects 5 pigments and growth; theme/flower/count text changes with colour and bloom. Light glint moves slowly.
// 4 VENUE SKETCH: pencil garden pavilion fills x=40..1240, y=185..640: canopy ribs, 3 tables, 12 chairs, 26 leaves, path stones; left 52% gets wet colour, right remains pencil; title on dry top band.
// 5 DAY PLAN: six stems at x=165..1115, base y=590, heights 170..405px, 34 leaves and 6 flower heads; pencil ruler, hour ticks and contact shadows; text y=76..170 and one-line captions y=632..659 (below the grass line); flowers sway 2 degrees.
// 6 SEATING: five-petal ring + sprigs bbox x=526..1174,y=41..689 (45.6%), outer r=300, inner r=118, 5 seat marks, 25 veins, 28 leaves; 56x56 petal buttons at ring positions; left dry panel changes table/guests/flowers. Ring turns 0.8 degrees slowly.
// 7 BUDGET TRAY: 1240x300 palette tray x=20..1260,y=340..640 (40.4%) with five wells proportional to 42/26/18/10/4 = 100; 42 droplets, brush rest, reflections; labels above at y=278..350; water moves 2px.
// SECOND PASS (all slides): add a radial wet halo, 40-50 granulated specks, 10-16 loose petals/pencil marks, and edge reflections; no full-slide scrim, no shadowBlur.
// 8 CLOSE: one continuous 1080x290 S-brush stroke x=90..1170,y=265..555, variable width 42..126px, three pigment bands, 58 granulation marks and 12 drips; pencil guide remains; stroke widens 1.5% slowly.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "watercolor", S = `[data-style="${id}"]`;
const PAPER = "#fffdf8", ROSE = "#e6a4b4", BLUE = "#7fa7c7", SAGE = "#9fbf9a", GOLD = "#f0c987", PLUM = "#4b4453";
const N = 8, brand = "MALI & THAN";
const foot = "MALI & THAN · เรื่องแต่งสำหรับสาธิต · ตัวเลขทั้งหมดเป็นข้อมูลสมมติ";
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const s = (n, section, body) => slide({
  cls: `wc wc-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="wc-paper" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id,
  name: "Watercolor Bloom",
  category: "lifestyle",
  register: "luxury",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Charmonman:wght@400;700&family=Italiana&family=Thasadith:wght@400;700&display=swap",
  icons: [["paint-brush", "fill"]],
  routing: {
    useWhen: "งานแต่งงาน อีเวนต์ lifestyle งานเล่าเรื่องพื้นผิว และแบรนด์ที่ต้องการความละเอียดอ่อนแบบหัตถกรรม",
    fonts: "Italiana EN · Charmonman TH · Thasadith",
    grammar: "กระดาษเย็นมีเส้นใยและรอยดินสอ สีน้ำซึมจากขอบเป็นชั้นเปียก ข้อความพักบนพื้นที่แห้ง และตัวควบคุมเปลี่ยนสีกับภาพวาดพร้อมกัน",
    avoid: "ตารางข้อมูลหนาแน่น ภาษาขายลดราคา และภาพเวกเตอร์แบนที่ไม่มีพื้นผิว"
  },
  css: tightCss(shellCss(id, {
    a1: ROSE, a2: BLUE, a3: SAGE, bg0: PAPER, bg1: GOLD, ink: PLUM, muted: "#655a68",
    line: "rgba(75,68,83,.22)", soft: "#f5eee3"
  }, {
    display: '"Charmonman","Thasadith",sans-serif',
    sans: '"Thasadith","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${PAPER};color:${PLUM};overflow:hidden}
${S} .wc-paper{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:1}
html${S}${S} .header{left:52px;top:26px;gap:12px;padding:0;background:transparent}
${S} .header .mark{width:29px;height:29px;color:${PLUM}}
${S} .brand-text strong{font:700 15px/1.35 "Italiana","Thasadith",sans-serif;letter-spacing:.08em}
${S} .brand-text span{font:400 14px/1.35 "Thasadith";color:#655a68}
html${S}${S} .footer{left:52px;right:52px;bottom:0;height:60px;padding:0 8px;border-top:1px solid rgba(75,68,83,.22);color:#655a68;font:400 14px/1.4 "Thasadith";z-index:4}
html${S}${S} .footer span:last-child{font-family:"Italiana","Thasadith";letter-spacing:.06em}
${S} h1{font:700 108px/1.25 "Charmonman","Thasadith",sans-serif;letter-spacing:-.025em}
${S} h2{font:700 52px/1.34 "Charmonman","Thasadith",sans-serif;letter-spacing:-.015em}
${S} p{font:700 19px/1.6 "Thasadith";color:${PLUM}}
${S} .wc-en{display:block;font:700 16px/1.5 "Thasadith","Italiana";letter-spacing:.12em;color:${PLUM};text-transform:uppercase}
${S} .wc-note{font:700 18px/1.5 "Thasadith";color:${PLUM}}
${S} .wc-num{font-family:"Italiana","Thasadith";font-variant-numeric:tabular-nums}
${S} .wc-title{background:transparent;padding:0;box-shadow:none}
${S} .wc-title :is(h1,h2){margin-top:20px}
${S} .wc-title p{margin-top:20px}
${S} .wc-dry{background:${PAPER};border:1px solid rgba(75,68,83,.18);padding:16px 20px}
@keyframes wcBloom{from{opacity:0;transform:translateY(30px) scale(.975)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:wcBloom 1.05s cubic-bezier(.2,.72,.2,1) both}
${S} .slide.active [data-words] .w{animation:wcBloom 1s cubic-bezier(.2,.72,.2,1) both}
${S} :is(.wc-knob,.wc-petal button):focus-visible{outline:3px solid ${PLUM};outline-offset:4px}

/* 1 cover */
${S} .wc-1 .wc-title{left:54px;top:132px;width:485px}
${S} .wc-1 h1{margin-top:24px;font-size:110px}
${S} .wc-1 p{margin-top:18px;width:420px}
${S} .wc-1 .wc-sign{left:58px;top:552px;width:390px;font:700 18px/1.5 "Thasadith","Italiana";letter-spacing:.08em;color:${PLUM}}

/* 2 colour story */
${S} .wc-2 .wc-title{left:54px;top:76px;width:760px;text-align:left}
${S} .wc-2 h2{font-size:50px;white-space:nowrap}
${S} .wc-swatch-label{top:598px;width:184px;text-align:center;font:700 18px/1.35 "Thasadith";color:${PLUM}}
${S} .wc-swatch-label b{display:block;font:700 20px/1.2 "Italiana","Thasadith";color:${PLUM}}
${S} .wc-swatch-label.a{left:42px}${S} .wc-swatch-label.b{left:280px}${S} .wc-swatch-label.c{left:520px}${S} .wc-swatch-label.d{left:760px}${S} .wc-swatch-label.e{left:1000px}
${S} .wc-2 .wc-note{left:848px;top:74px;width:378px;text-align:left;font-size:18px;line-height:1.55}
${S} .wc-2 .wc-note2{position:absolute;left:848px;top:150px;width:378px;text-align:left;font:700 18px/1.55 "Thasadith";color:${PLUM}}

/* 3 play paint */
${S} .wc-3 .wc-title{left:54px;top:84px;width:590px}
${S} .wc-3 h2{font-size:44px}
${S} .wc-3 .wc-result{left:54px;top:398px;width:490px}
${S} .wc-3 .wc-result b{display:block;font:700 34px/1.35 "Charmonman","Thasadith";color:${PLUM}}
${S} .wc-3 .wc-result p{margin-top:12px;font-size:19px}
${S} .wc-pigment{left:54px;top:502px;width:490px}
${S} .wc-pigment .ends{display:flex;justify-content:space-between;font:700 18px/1.3 "Thasadith";color:${PLUM};margin-bottom:6px}
${S} .wc-rail{position:relative;height:60px;border-bottom:1px solid rgba(75,68,83,.28)}
${S} .wc-rail::before{content:"";position:absolute;left:0;right:0;top:25px;height:6px;background:linear-gradient(90deg,${ROSE},${BLUE} 25%,${SAGE} 50%,${GOLD} 75%,${PLUM});border-radius:6px}
${S} .wc-rail i{position:absolute;top:18px;width:2px;height:20px;background:rgba(75,68,83,.35)}
${S} .wc-knob{position:absolute;left:var(--p,72%);top:5px;width:46px;height:46px;margin-left:-23px;border:3px solid ${PAPER};border-radius:50%;background:${PLUM};box-shadow:0 0 0 2px ${PLUM};cursor:grab;z-index:2}
${S} .wc-knob::after{content:"";position:absolute;left:13px;top:13px;width:14px;height:14px;border-radius:50%;background:${PAPER}}
${S} .wc-3 .wc-count{left:54px;top:584px;width:490px;font-size:18px;font-weight:700;color:${PLUM}}

/* 4 venue */
${S} .wc-4 .wc-title{left:54px;top:78px;width:500px}
${S} .wc-4 h2{font-size:49px}
${S} .wc-4 .wc-legend{right:54px;top:88px;width:380px;text-align:right}
${S} .wc-4 .wc-legend p{margin-top:4px}

/* 5 stems */
${S} .wc-5 .wc-title{left:54px;top:78px;width:510px}
${S} .wc-5 h2{font-size:50px}
${S} .wc-5 .wc-key{right:54px;top:94px;width:300px;text-align:right}
${S} .wc-stem-label{top:632px;width:170px;text-align:center;font:700 18px/1.35 "Thasadith";color:${PLUM};white-space:nowrap}
${S} .wc-stem-label b{display:inline;margin-right:5px;font:700 19px/1.25 "Italiana","Thasadith"}
${S} .wc-stem-label.a{left:80px}${S} .wc-stem-label.b{left:260px}${S} .wc-stem-label.c{left:440px}${S} .wc-stem-label.d{left:620px}${S} .wc-stem-label.e{left:800px}${S} .wc-stem-label.f{left:980px}

/* 6 petals */
${S} .wc-6 .wc-title{left:54px;top:78px;width:570px}
${S} .wc-6 h2{font-size:44px}
${S} .wc-table-copy{left:54px;top:412px;width:430px}
${S} .wc-table-copy b{display:block;font:700 38px/1.35 "Charmonman","Thasadith";color:${PLUM}}
${S} .wc-table-copy p{margin-top:12px}
${S} .wc-table-copy .wc-guests{display:block;margin-top:12px;font:700 20px/1.45 "Thasadith";color:${PLUM}}
${S} .wc-petal{position:absolute;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;border:2px solid ${PAPER};background:${PLUM};color:${PAPER};font:700 21px/1 "Italiana","Thasadith";cursor:pointer;z-index:3}
${S} .wc-petal[aria-pressed=true]{background:${PAPER};color:${PLUM};box-shadow:0 0 0 3px ${PLUM}}
${S} .wc-petal.p1{left:850px;top:185px}${S} .wc-petal.p2{left:1026px;top:313px}${S} .wc-petal.p3{left:908px;top:522px}${S} .wc-petal.p4{left:792px;top:522px}${S} .wc-petal.p5{left:674px;top:313px}

/* 7 budget */
${S} .wc-7 .wc-title{left:54px;top:78px;width:610px}
${S} .wc-7 h2{font-size:50px}
${S} .wc-total{right:54px;top:76px;width:330px;text-align:right}
${S} .wc-total b{display:block;margin-top:12px;font:400 82px/1 "Italiana","Thasadith";color:${PLUM}}
${S} .wc-budget{top:280px;text-align:center;font:700 18px/1.35 "Thasadith";color:${PLUM}}
${S} .wc-budget b{display:block;font:700 28px/1.15 "Italiana","Thasadith"}
${S} .wc-budget.a{left:46px;width:260px}${S} .wc-budget.b{left:500px;width:160px}${S} .wc-budget.c{left:770px;width:130px}${S} .wc-budget.d{left:950px;width:110px}${S} .wc-budget.e{left:1110px;width:86px}
${S} .wc-7 .wc-note{right:54px;left:auto;top:218px;width:360px;text-align:right;color:${PLUM}}

/* 8 close */
${S} .wc-8 .wc-title{left:310px;top:72px;width:660px;text-align:center}
${S} .wc-8 h1{margin-top:24px;font-size:104px}
${S} .wc-8 .wc-end{left:320px;top:580px;width:640px;text-align:center;font:700 20px/1.6 "Thasadith";color:${PLUM}}

@media(max-width:720px){
  ${S} .wc-paper{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:-1}
  html${S}${S}${S} .header{order:-2;padding:16px 22px 8px}
  html${S}${S}${S} .footer{font-size:14px;padding:12px 22px;align-items:flex-start;gap:12px}
  ${S} h1{font-size:58px}${S} h2{font-size:34px}
  ${S} .wc-title,${S} .wc-result,${S} .wc-pigment,${S} .wc-count,${S} .wc-legend,${S} .wc-key,${S} .wc-table-copy,${S} .wc-total,${S} .wc-note,${S} .wc-note2,${S} .wc-end,${S} .wc-sign{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important;margin:0 22px 16px!important;padding:0!important}
  ${S} .wc-1 .wc-title{padding-top:8px!important}
  ${S} .wc-1 p{width:90%!important}
  ${S} .wc-result,${S} .wc-table-copy{margin-top:28px!important}
  ${S} .wc-1 h1,${S} .wc-8 h1{font-size:50px}
  ${S} .wc-swatch-label,${S} .wc-stem-label,${S} .wc-budget{position:relative!important;left:auto!important;top:auto!important;width:auto!important;margin:0!important;padding:9px 22px!important;text-align:left!important}
  ${S} .wc-pigment{margin:0 22px 22px!important}${S} .wc-rail{width:auto}
  ${S} .wc-petal{position:relative!important;left:auto!important;top:auto!important;margin:0 0 0 22px!important;width:52px;height:52px;display:inline-grid;place-items:center}
}
`),
  slides: [
    s(1, "ช่อแรกของวัน", `
      <div class="wc-title wc-title">
        <span class="wc-en">MALI &amp; THAN · GARDEN NOTES</span>
        <h1 data-words>มาลี<br>และธาร</h1>
        <p data-animate>ช่อดอกไม้ที่เริ่มจากสีเปียกบนกระดาษ แล้วค่อย ๆ กลายเป็นเรื่องของสองคน</p>
      </div>
      <span class="wc-sign" data-animate>14 ธันวาคม · สวนกระจกยามเช้า</span>`),
    s(2, "ห้าสีห้าอารมณ์", `
      <div class="wc-title">
        <span class="wc-en">THE COLOUR STORY</span>
        <h2 data-words>ห้าสีที่ซึมเข้าหากัน</h2>
      </div>
      <p class="wc-note" data-animate>ทุกสีเริ่มจากน้ำใส แล้วค่อยทิ้งขอบเข้มไว้ให้เห็นรอยเวลา</p>
      <p class="wc-note2" data-animate>สีหลักของงานถูกผสมให้พอดีกับแสงเช้าที่สวนกระจก</p>
      <div class="wc-swatch-label a" data-animate><b>กุหลาบเช้า</b>อ่อนโยน · อบอุ่น</div>
      <div class="wc-swatch-label b" data-animate><b>ฟ้าก่อนฝน</b>สงบ · โปร่ง</div>
      <div class="wc-swatch-label c" data-animate><b>ใบชา</b>สด · เป็นธรรมชาติ</div>
      <div class="wc-swatch-label d" data-animate><b>แสงทอง</b>สว่าง · ละมุน</div>
      <div class="wc-swatch-label e" data-animate><b>พลัมหม่น</b>ลึก · นิ่ง</div>`),
    s(3, "สีลงกระดาษ", `
      <div class="wc-title">
        <span class="wc-en">PIGMENT STUDY</span>
        <h2 data-words>เลือกสี แล้วปล่อยให้มันบาน</h2>
      </div>
      <div class="wc-result">
        <b id="wcTheme">แสงทอง · ช่อกลางวัน</b>
        <p id="wcFlowers">เดซี่สีครีม กุหลาบชา และยูคาลิปตัส</p>
      </div>
      <div class="wc-pigment">
        <div class="ends"><span>กุหลาบ</span><span>ฟ้า</span><span>ใบชา</span><span>ทอง</span><span>พลัม</span></div>
        <div class="wc-rail"><i style="left:20%"></i><i style="left:40%"></i><i style="left:60%"></i><i style="left:80%"></i><div class="wc-knob" id="wcKnob" aria-label="เลือกสีและปริมาณน้ำ"></div></div>
      </div>
      <p class="wc-count" id="wcCount">72% · 6 ดอกในช่อ</p>`),
    s(4, "สวนกระจก", `
      <div class="wc-title">
        <span class="wc-en">VENUE · PENCIL TO WASH</span>
        <h2 data-words>สวนกระจก<br>ยังมีเส้นดินสอ</h2>
      </div>
      <div class="wc-legend" data-animate>
        <span class="wc-en">GLASSHOUSE GARDEN</span>
        <p>มุมโต๊ะหกที่เหลือทางเดินตรง และต้นมะกอกที่ให้เงาในยามสาย</p>
      </div>`),
    s(5, "จังหวะของวัน", `
      <div class="wc-title">
        <span class="wc-en">A DAY IN STEMS</span>
        <h2 data-words>หนึ่งวัน<br>สูงต่างกัน</h2>
      </div>
      <p class="wc-key" data-animate>ความสูงของลำต้นคือเวลาที่เราใช้อยู่ด้วยกันในแต่ละช่วง</p>
      <div class="wc-stem-label a" data-animate><b>09:00</b>ต้อนรับ</div>
      <div class="wc-stem-label b" data-animate><b>10:30</b>พิธี</div>
      <div class="wc-stem-label c" data-animate><b>12:00</b>มื้อกลางวัน</div>
      <div class="wc-stem-label d" data-animate><b>14:30</b>ภาพคู่</div>
      <div class="wc-stem-label e" data-animate><b>16:00</b>ชาและเค้ก</div>
      <div class="wc-stem-label f" data-animate><b>18:30</b>แสงเย็น</div>`),
    s(6, "โต๊ะห้ากลีบ", `
      <div class="wc-title">
        <span class="wc-en">FIVE PETALS · FIVE TABLES</span>
        <h2 data-words>วงกลีบห้าแฉก<br>ล้อมโต๊ะของเรา</h2>
      </div>
      <div class="wc-table-copy">
        <b id="wcTable">โต๊ะกุหลาบ</b>
        <p id="wcSeatStory">กลุ่มเพื่อนสมัยเรียน นั่งล้อมดอกไม้สีชมพู</p>
        <span class="wc-guests" id="wcGuests">8 ที่นั่ง · กลีบสีชมพู</span>
      </div>
      <div id="wcPetals">
        <button class="wc-petal p1" aria-label="เลือกโต๊ะกุหลาบ">1</button>
        <button class="wc-petal p2" aria-label="เลือกโต๊ะฟ้า">2</button>
        <button class="wc-petal p3" aria-label="เลือกโต๊ะใบชา">3</button>
        <button class="wc-petal p4" aria-label="เลือกโต๊ะแสงทอง">4</button>
        <button class="wc-petal p5" aria-label="เลือกโต๊ะพลัม">5</button>
      </div>`),
    s(7, "ถาดงบประมาณ", `
      <div class="wc-title">
        <span class="wc-en">PALETTE BUDGET</span>
        <h2 data-words>ทุกสีในถาด<br>มีน้ำหนักของมัน</h2>
      </div>
      <div class="wc-total"><span class="wc-en">TOTAL</span><b class="wc-num">100%</b></div>
      <div class="wc-budget a" data-animate><b>42%</b>ดอกไม้สด</div>
      <div class="wc-budget b" data-animate><b>26%</b>สถานที่</div>
      <div class="wc-budget c" data-animate><b>18%</b>ช่างภาพ</div>
      <div class="wc-budget d" data-animate><b>10%</b>กระดาษและป้าย</div>
      <div class="wc-budget e" data-animate><b>4%</b>ขนส่ง</div>
      <p class="wc-note" data-animate>หลุมสีในถาดกว้างตามสัดส่วนจริง ยอดทั้งห้ารวมกันพอดีหนึ่งร้อยเปอร์เซ็นต์</p>`),
    s(8, "จบด้วยพู่กัน", `
      <div class="wc-title">
        <span class="wc-en">ONE LAST STROKE</span>
        <h1 data-words>ให้สีที่เหลือ<br>เล่าแทนคำขอบคุณ</h1>
      </div>
      <p class="wc-end" data-animate>มาลีและธารขอขอบคุณทุกคนที่ช่วยให้วันนี้มีน้ำหนักนุ่มนวลพอจะจดจำ</p>`),
  ].join(""),
  script: liveJs + String.raw`(()=>{
    const PI=Math.PI,TAU=PI*2,PAPER='#fffdf8',PLUM='#4b4453',ROSE='#e6a4b4',BLUE='#7fa7c7',SAGE='#9fbf9a',GOLD='#f0c987';
    const PAL=['#e6a4b4','#7fa7c7','#9fbf9a','#f0c987','#4b4453'];
    const pig={i:3,a:.6,n:7}, pick={i:0}, seeds={};
    function rng(n){let x=(n*9301+49297)%2147483647;return()=>{x=(x*16807)%2147483647;return(x-1)/2147483646}}
    function alpha(hex,a){const n=parseInt(hex.slice(1),16);return'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
    function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
    function paper(c,w,h,seed){
      c.fillStyle=PAPER;c.fillRect(0,0,w,h);
      const g=c.createLinearGradient(0,0,1280,720);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(.5,'rgba(255,253,248,0)');g.addColorStop(1,'rgba(91,71,61,.055)');c.fillStyle=g;c.fillRect(0,0,1280,720);
      const q=rng(seed);for(let i=0;i<190;i++){const x=q()*1280,y=q()*720,l=3+q()*24;c.strokeStyle=i%3?'rgba(104,86,70,'+(.025+q()*.05)+')':'rgba(255,255,255,'+(.18+q()*.24)+')';c.lineWidth=.45+q()*1.2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.45,y+(q()-.5)*4,x+l,y+(q()-.5)*3);c.stroke()}
      for(let i=0;i<280;i++){const x=q()*1280,y=q()*720,r=.35+q()*1.15;c.fillStyle=i%5?'rgba(95,78,63,'+(.025+q()*.055)+')':'rgba(255,255,255,.34)';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
      c.save();c.globalAlpha=.13;for(let i=0;i<15;i++){const y=34+i*48;c.strokeStyle='rgba(75,68,83,.22)';c.lineWidth=.65;c.setLineDash(i%3?[1,7]:[]);c.beginPath();c.moveTo(16,y);c.lineTo(1264,y);c.stroke()}c.restore();
      const v=c.createRadialGradient(200,70,10,200,70,760);v.addColorStop(0,'rgba(255,255,255,.34)');v.addColorStop(.7,'rgba(255,255,255,0)');v.addColorStop(1,'rgba(83,59,50,.07)');c.fillStyle=v;c.fillRect(0,0,1280,720)
    }
    function fit(c,w,h,fn){c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(!w||!h)return;const k=Math.min(w/1280,h/720),ox=(w-1280*k)/2,oy=(h-720*k)/2;c.save();c.translate(ox,oy);c.scale(k,k);fn();c.restore()}
    function blob(c,x,y,rx,ry,col,seed,a=1,rot=0,phase=0){
      const q=rng(seed),pts=[];for(let i=0;i<30;i++){const t=i/30*TAU,rad=1+.085*Math.sin(t*3+seed*.7)+.05*Math.sin(t*7+seed)+.025*Math.sin(t*11+phase);pts.push([Math.cos(t)*rx*rad,Math.sin(t)*ry*rad])}
      c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo((pts[29][0]+pts[0][0])/2,(pts[29][1]+pts[0][1])/2);for(let i=0;i<30;i++){const p=pts[i],n=pts[(i+1)%30];c.quadraticCurveTo(p[0],p[1],(p[0]+n[0])/2,(p[1]+n[1])/2)}c.closePath();
      const g=c.createRadialGradient(-rx*.14,-ry*.16,1,0,0,Math.max(rx,ry)*1.08);g.addColorStop(0,alpha(col,.12*a));g.addColorStop(.36,alpha(col,.48*a));g.addColorStop(.77,alpha(col,.54*a));g.addColorStop(.94,alpha(col,.3*a));g.addColorStop(1,alpha(col,.08*a));c.fillStyle=g;c.fill();c.strokeStyle=alpha(col,.26*a);c.lineWidth=2.2;c.stroke();
      c.save();c.clip();for(let i=0;i<20;i++){const an=q()*TAU,rrr=Math.sqrt(q()),px=Math.cos(an)*rx*rrr,py=Math.sin(an)*ry*rrr;c.fillStyle=i%3?alpha(col,.1*a):alpha('#ffffff',.18*a);c.beginPath();c.arc(px,py,.7+q()*2.5,0,TAU);c.fill()}c.restore();c.restore()
    }
    function leaf(c,x,y,len,ang,col,seed,a=1){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(len*.28,-len*.26,len*.72,-len*.22,len,0);c.bezierCurveTo(len*.7,len*.22,len*.28,len*.2,0,0);const g=c.createLinearGradient(0,-len*.2,0,len*.2);g.addColorStop(0,alpha(col,.66*a));g.addColorStop(.55,alpha(col,.34*a));g.addColorStop(1,alpha(col,.16*a));c.fillStyle=g;c.fill();c.strokeStyle=alpha(col,.34*a);c.lineWidth=1.2;c.stroke();c.strokeStyle='rgba(75,68,83,.22)';c.lineWidth=.8;c.beginPath();c.moveTo(2,0);c.quadraticCurveTo(len*.5,-2,len*.95,0);c.stroke();c.restore()}
    function flower(c,x,y,r,pet,col,seed,rot=0,phase=0,a=1){
      c.save();c.translate(x,y);c.rotate(rot);for(let i=0;i<pet;i++){const an=i/pet*TAU,rr2=r*(.88+.08*Math.sin(seed+i*1.8+phase));c.save();c.rotate(an);c.beginPath();c.moveTo(r*.1,0);c.bezierCurveTo(rr2*.34,-rr2*.4,rr2*.88,-rr2*.34,rr2,0);c.bezierCurveTo(rr2*.84,rr2*.34,rr2*.32,rr2*.4,r*.1,0);const g=c.createLinearGradient(r*.1,0,rr2,0);g.addColorStop(0,alpha(col,.64*a));g.addColorStop(.55,alpha(col,.42*a));g.addColorStop(1,alpha(col,.2*a));c.fillStyle=g;c.fill();c.strokeStyle=alpha(col,.28*a);c.lineWidth=1.1;c.stroke();c.strokeStyle='rgba(75,68,83,.18)';c.lineWidth=.7;c.beginPath();c.moveTo(r*.16,0);c.quadraticCurveTo(rr2*.54,-1.4,rr2*.91,0);c.stroke();c.restore()}c.fillStyle=alpha('#d7ad63',.82*a);c.beginPath();c.arc(0,0,r*.2,0,TAU);c.fill();for(let i=0;i<8;i++){const t=i/8*TAU;c.fillStyle='rgba(75,68,83,.46)';c.beginPath();c.arc(Math.cos(t)*r*.1,Math.sin(t)*r*.1,1.5,0,TAU);c.fill()}c.restore()
    }
    function guide(c,pts,dash){c.save();c.strokeStyle='rgba(75,68,83,.28)';c.lineWidth=1;c.setLineDash(dash||[4,7]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore()}
    function base(c,w,h,seed){fit(c,w,h,()=>paper(c,1280,720,seed))}
    function halo(c,x,y,rx,ry,col,a){const g=c.createRadialGradient(x-rx*.12,y-ry*.18,1,x,y,Math.max(rx,ry));g.addColorStop(0,alpha(col,.04*a));g.addColorStop(.62,alpha(col,.12*a));g.addColorStop(1,alpha(col,0));c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()}
    function speck(c,x,y,rx,ry,cols,seed,count,a){const q=rng(seed);for(let i=0;i<count;i++){const an=q()*TAU,r=Math.sqrt(q()),px=x+Math.cos(an)*rx*r,py=y+Math.sin(an)*ry*r,sz=1+q()*5;c.fillStyle=alpha(cols[i%cols.length],(.08+q()*.15)*a);c.beginPath();c.arc(px,py,sz,0,TAU);c.fill();if(i%7===0){c.strokeStyle=alpha(cols[(i+1)%cols.length],.16*a);c.lineWidth=1;c.beginPath();c.arc(px,py,sz+2,0,TAU);c.stroke()}}}
    function secondPass(c,n,t){const q=rng(920+n*17),ph=t*.4;
      if(n===1){halo(c,900,385,345,290,PLUM,.65);speck(c,890,390,355,285,PAL,911,42,1);for(let i=0;i<12;i++){const a=q()*TAU,r=180+q()*160;leaf(c,885+Math.cos(a)*r,375+Math.sin(a)*r*.76,22+q()*12,a+q(),PAL[i%5],930+i,.56)}}
      if(n===2){halo(c,640,380,620,240,ROSE,.45);speck(c,640,378,570,205,PAL,912,48,.9);for(let i=0;i<10;i++){const x=55+q()*1160,y=185+q()*390;c.strokeStyle='rgba(75,68,83,.16)';c.lineWidth=1;c.beginPath();c.moveTo(x-8,y);c.lineTo(x+8,y-2);c.stroke()}}
      if(n===3){halo(c,875,372,310,270,PAL[pig.i],.62);speck(c,875,372,300,255,PAL,913,46,1);for(let i=0;i<10;i++){const a=q()*TAU,r=185+q()*95;leaf(c,875+Math.cos(a)*r,372+Math.sin(a)*r*.76,28+q()*10,a,PAL[(i+1)%5],940+i,.52)}}
      if(n===4){halo(c,310,410,300,230,BLUE,.45);speck(c,300,410,280,225,PAL,914,40,.82);for(let i=0;i<16;i++){const x=105+q()*500,y=230+q()*370;c.strokeStyle='rgba(75,68,83,.17)';c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+12,y+9);c.stroke()}}
      if(n===5){halo(c,640,410,565,245,GOLD,.42);speck(c,640,410,540,230,PAL,915,42,.85);for(let i=0;i<12;i++){const x=125+q()*1020,y=580+q()*35;leaf(c,x,y,20+q()*8,q()*TAU,PAL[i%5],950+i,.48)}}
      if(n===6){halo(c,850,365,310,275,GOLD,.42);speck(c,850,365,285,250,PAL,916,44,.9);for(let i=0;i<12;i++){const a=i/12*TAU,r=300+q()*12;leaf(c,850+Math.cos(a)*r,365+Math.sin(a)*r,24,a+PI/2,'#9fbf9a',960+i,.48)}}
      if(n===7){halo(c,640,490,620,165,BLUE,.38);speck(c,640,490,605,150,PAL,917,48,.92);c.save();c.translate(1020,610);c.rotate(-.11);for(let i=0;i<16;i++){c.strokeStyle='rgba(255,253,248,'+(.18+q()*.22)+')';c.lineWidth=1;c.beginPath();c.moveTo(-28,1+(i-8)*1.2);c.lineTo(-4,1+(i-8)*1.2);c.stroke()}c.restore()}
      if(n===8){halo(c,640,420,565,165,ROSE,.46);speck(c,640,420,540,150,PAL,918,50,.92);for(let i=0;i<14;i++){const x=105+q()*1070,y=270+q()*280;c.strokeStyle=alpha(PAL[i%5],.2);c.lineWidth=1;c.beginPath();c.ellipse(x,y,4+q()*4,12+q()*8,0,0,TAU);c.stroke()}}
    }
    const scenes={};
    scenes[1]=function(c,t){
      base(c,1280,720,11);const ph=t*.55;
      // pencil construction circle and dry-space marks
      c.save();c.strokeStyle='rgba(75,68,83,.2)';c.lineWidth=1.1;c.setLineDash([5,8]);c.beginPath();c.ellipse(875,354,335,296,-.18,0,TAU);c.stroke();c.setLineDash([]);for(let i=0;i<9;i++){const a=i/9*TAU;c.beginPath();c.moveTo(875+Math.cos(a)*318,354+Math.sin(a)*281);c.lineTo(875+Math.cos(a)*342,354+Math.sin(a)*302);c.stroke()}c.restore();
      const stems=[[850,655,810,330],[910,655,900,260],[940,655,1010,365],[825,655,745,390],[885,655,875,205],[965,655,1085,430],[800,655,700,475],[990,655,1130,520]];for(let i=0;i<stems.length;i++){const z=stems[i];c.strokeStyle=i%2?'rgba(77,112,81,.66)':'rgba(95,126,84,.56)';c.lineWidth=4.5;c.beginPath();c.moveTo(z[0],z[1]);c.bezierCurveTo(z[0]+(i-3)*12,z[1]-150,z[2]+(i%2?18:-18),z[3]+120,z[2],z[3]);c.stroke();for(let j=0;j<3;j++){const k=.22+j*.24,x=z[0]+(z[2]-z[0])*k,y=z[1]+(z[3]-z[1])*k;leaf(c,x,y,48+18*Math.sin(i+j),j%2?-2.8:.18,'#7da37c',i*7+j,1)}}
      const fl=[[810,280,76,8,'#e6a4b4',31],[900,225,88,9,'#7fa7c7',32],[1020,330,73,7,'#f0c987',33],[742,365,67,8,'#e6a4b4',34],[875,180,84,9,'#9fbf9a',35],[1090,400,70,7,'#f0c987',36],[690,455,62,8,'#7fa7c7',37],[1140,492,60,7,'#e6a4b4',38],[970,485,67,8,'#9fbf9a',39]];
      fl.forEach((f,i)=>{blob(c,f[0]+10,f[1]+14,f[2]*1.28,f[2]*1.16,f[4],50+i,.26,i*.2,ph);flower(c,f[0],f[1]+Math.sin(ph+i)*2,f[2],f[3],f[4],f[5],i*.31,ph+i,.96)});
      blob(c,1110,610,155,92,'#e6a4b4',77,.2,.15,ph);blob(c,680,545,112,78,'#7fa7c7',78,.2,-.1,ph);
    };
    scenes[2]=function(c,t){
      base(c,1280,720,21);const q=rng(202),ph=t*.48;
      guide(c,[[40,566],[1240,566]],[]);for(let i=0;i<11;i++){const x=40+i*120;c.strokeStyle='rgba(75,68,83,.22)';c.lineWidth=1;c.beginPath();c.moveTo(x,558);c.lineTo(x,574);c.stroke()}
      const xs=[132,370,608,846,1084],ys=[402,410,396,406,392],cs=PAL;
      for(let i=0;i<5;i++){const sp=1+.022*Math.sin(ph+i*.8);blob(c,xs[i]+(i-2)*15,ys[i],150*sp,150*sp,cs[i],220+i,.88,(i-2)*.045,ph);blob(c,xs[i]+(i-2)*22,ys[i]+16,119*sp,120*sp,cs[i],240+i,.38,(i-2)*.07,ph+1)}
      for(let i=0;i<42;i++){const x=62+(i%5)*245+q()*145,y=224+q()*330,r=2+q()*9;c.fillStyle=alpha(cs[i%5],.16+q()*.22);c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
      for(let i=0;i<5;i++){const x=xs[i];c.strokeStyle='rgba(75,68,83,.25)';c.lineWidth=.9;c.beginPath();c.moveTo(x,190);c.quadraticCurveTo(x+10,370,x+3,554);c.stroke()}
    };
    scenes[3]=function(c,t){
      base(c,1280,720,31);const col=PAL[pig.i],ph=t*.64,sp=1+.035*Math.sin(ph);
      blob(c,875,375,350*sp,300*sp,col,301,.36,.14,ph);blob(c,875,375,270*sp,235*sp,col,302,.42,-.08,ph);
      // the picture holds as many flowers as the read-out says
      const rr0=84+pig.a*64,fs=[[875,315,1,9,col],[780,235,1.08,8,col],[1095,350,.86,7,col],[680,405,.76,8,PAL[(pig.i+2)%5]],[940,205,.94,7,PAL[(pig.i+1)%5]],[1010,455,.66,8,col],[790,462,.58,7,PAL[(pig.i+3)%5]],[1130,218,.6,8,PAL[(pig.i+1)%5]]].slice(0,pig.n);
      fs.forEach((f,i)=>{const bx=880+(f[0]-880)*.12;c.strokeStyle='rgba(87,124,84,.66)';c.lineWidth=4.5;c.beginPath();c.moveTo(bx,596);c.bezierCurveTo(bx+(i%3-1)*18,470,f[0]-14,f[1]+120,f[0],f[1]);c.stroke();for(let j=0;j<2;j++){const k=.28+j*.26;leaf(c,bx+(f[0]-bx)*k,596+(f[1]-596)*k,50+j*6,j%2?-2.7:.2,i%3===2?'#7da37c':PAL[2],340+i*3+j,.8)}});
      fs.forEach((f,i)=>flower(c,f[0],f[1]+Math.sin(ph+i)*3,rr0*f[2],f[3],f[4],330+i,i*.23,ph+i,.92));
      const q=rng(390);for(let i=0;i<28;i++){const a=q()*TAU,r=90+q()*220,x=875+Math.cos(a)*r,y=375+Math.sin(a)*r*.72;c.fillStyle=alpha(i%3?col:PAL[(pig.i+1)%5],.12+q()*.16);c.beginPath();c.arc(x,y,2+q()*7,0,TAU);c.fill()}
      c.save();c.strokeStyle='rgba(75,68,83,.2)';c.lineWidth=1;c.setLineDash([4,8]);c.beginPath();c.ellipse(875,372,308,266,.08,0,TAU);c.stroke();c.restore()
    };
    scenes[4]=function(c,t){
      base(c,1280,720,41);const ph=t*.35,q=rng(404);
      const ink='rgba(75,68,83,.66)',soft='rgba(75,68,83,.36)';
      // wet wash is laid first so the perspective construction stays legible over it
      c.save();c.beginPath();c.moveTo(42,205);c.bezierCurveTo(265,178,470,215,604,292);c.bezierCurveTo(630,362,612,492,658,640);c.lineTo(42,640);c.closePath();c.clip();
      blob(c,250,395,245,190,BLUE,410,.42,-.1,ph);blob(c,420,510,190,125,SAGE,411,.5,.08,ph);blob(c,150,500,150,105,ROSE,412,.34,-.14,ph);blob(c,505,330,145,132,GOLD,413,.3,.18,ph);
      for(let i=0;i<26;i++){const x=72+(i*53)%530,y=235+(i*47)%370;c.fillStyle=alpha(PAL[i%4],.2);c.beginPath();c.arc(x,y,2+(i%4)*2,0,TAU);c.fill()}
      c.restore();
      // one-point perspective glasshouse: outer frame, receding roof, back wall
      c.save();c.lineCap='round';c.lineJoin='round';
      c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(92,616);c.lineTo(1188,616);c.moveTo(92,348);c.lineTo(640,192);c.lineTo(1188,348);c.moveTo(92,348);c.lineTo(92,616);c.moveTo(1188,348);c.lineTo(1188,348);c.stroke();
      c.lineWidth=2.4;c.strokeRect(488,326,304,154);c.strokeRect(574,372,132,108);
      c.strokeStyle=soft;c.lineWidth=1.8;
      // glazing bars across the near facade and both receding walls
      for(let i=1;i<8;i++){const u=i/8,x=92+u*1096,y=348-Math.sin(u*PI)*156;c.beginPath();c.moveTo(x,y);c.lineTo(x,616);c.stroke()}
      for(let i=1;i<5;i++){const y=348+i*54;c.beginPath();c.moveTo(92,y);c.lineTo(488,326+i*31);c.moveTo(1188,y);c.lineTo(792,326+i*31);c.stroke()}
      // roof ribs and ridge beam: every rib converges from front gable to the back
      c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(640,192);c.lineTo(640,326);c.stroke();
      for(let i=0;i<=8;i++){const u=i/8,fx=92+u*1096,fy=348-Math.sin(u*PI)*156,by=326+Math.abs(u-.5)*20,bx=488+u*304;c.strokeStyle=soft;c.lineWidth=i%2?1.2:1.8;c.beginPath();c.moveTo(fx,fy);c.lineTo(bx,by);c.stroke();c.beginPath();c.moveTo(fx,fy);c.lineTo(640,192+Math.abs(u-.5)*100);c.stroke()}
      // floor slab, aisle edges and stone joints
      c.strokeStyle=soft;c.lineWidth=1.4;c.beginPath();c.moveTo(92,616);c.lineTo(488,480);c.moveTo(1188,616);c.lineTo(792,480);c.stroke();
      for(let i=1;i<8;i++){const u=i/8;c.beginPath();c.moveTo(92+u*1096,616);c.lineTo(488+u*304,480);c.stroke()}
      for(let i=1;i<5;i++){const u=i/5,y=616-u*136,xl=92+u*396,xr=1188-u*396;c.beginPath();c.moveTo(xl,y);c.lineTo(xr,y);c.stroke()}
      // tables and side-on chairs are true perspective outlines, not plan symbols
      function chair(x,y,s,flip){
        c.save();c.translate(x,y);c.scale(flip?-s:s,s);c.strokeStyle=ink;c.lineWidth=2.2/s;
        c.beginPath();c.moveTo(-17,0);c.lineTo(-13,-31);c.quadraticCurveTo(0,-39,13,-31);c.lineTo(17,0);c.stroke();
        c.beginPath();c.moveTo(-17,0);c.lineTo(-20,24);c.moveTo(17,0);c.lineTo(20,24);c.moveTo(-10,4);c.lineTo(-12,29);c.moveTo(10,4);c.lineTo(12,29);c.stroke();c.restore();
      }
      function table(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=ink;c.lineWidth=2.4/s;c.beginPath();c.ellipse(0,0,68,22,0,0,TAU);c.stroke();c.beginPath();c.ellipse(0,4,50,13,0,0,TAU);c.stroke();c.beginPath();c.moveTo(-38,10);c.lineTo(-31,55);c.moveTo(38,10);c.lineTo(31,55);c.moveTo(-31,55);c.lineTo(31,55);c.stroke();c.restore()}
      table(364,506,.92);chair(278,486,.9,1);chair(450,486,.9,-1);
      table(915,506,.92);chair(829,486,.9,1);chair(1001,486,.9,-1);
      table(640,414,.62);chair(591,401,.62,1);chair(689,401,.62,-1);
      // potted plants and clipped foliage fill the glasshouse edges
      for(let i=0;i<24;i++){const left=i<12,x=left?150+(i%6)*58:1128-(i%6)*58,y=448+Math.floor(i/6)*45;c.strokeStyle='rgba(78,112,78,.7)';c.lineWidth=2;c.beginPath();c.moveTo(x,y+20);c.lineTo(x,y);c.stroke();leaf(c,x,y,24+(i%4)*5,-2.5+(i%5)*.55,left?SAGE:'#7da37c',420+i,.68)}
      for(const x of [170,1110]){c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(x-18,534);c.lineTo(x-13,566);c.lineTo(x+13,566);c.lineTo(x+18,534);c.closePath();c.stroke()}
      // skylight reflections and contact shadows give the glazing depth
      c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=3;c.beginPath();c.moveTo(132,364);c.lineTo(270,286);c.moveTo(168,421);c.lineTo(236,376);c.stroke();
      c.fillStyle='rgba(75,68,83,.11)';for(const e of [[364,558,78,10],[915,558,78,10],[640,443,50,7]]){c.beginPath();c.ellipse(e[0],e[1],e[2],e[3],0,0,TAU);c.fill()}
      c.restore();
      // a loose pencil boundary marks exactly where the wash stopped
      c.save();c.strokeStyle='rgba(75,68,83,.3)';c.lineWidth=1;c.setLineDash([2,8]);c.beginPath();c.moveTo(42,205);c.bezierCurveTo(265,178,470,215,604,292);c.bezierCurveTo(630,362,612,492,658,640);c.stroke();c.restore()
    };
    scenes[5]=function(c,t){
      base(c,1280,720,51);const ph=t*.6,q=rng(501);
      guide(c,[[80,590],[1200,590]],[]);for(let i=0;i<7;i++){const x=80+i*186;c.strokeStyle='rgba(75,68,83,.24)';c.beginPath();c.moveTo(x,580);c.lineTo(x,602);c.stroke()}
      const xs=[165,345,525,705,885,1065],hs=[170,248,338,218,405,292],cols=[ROSE,BLUE,SAGE,GOLD,ROSE,PLUM];
      for(let i=0;i<6;i++){const x=xs[i],top=590-hs[i],sway=Math.sin(ph+i*.7)*10;c.strokeStyle=i===5?'rgba(75,68,83,.58)':'rgba(83,122,80,.68)';c.lineWidth=5;c.beginPath();c.moveTo(x,590);c.bezierCurveTo(x-18,475,x+18,top+90,x+sway,top);c.stroke();
        for(let j=0;j<6;j++){const k=.18+j*.13,y=590-hs[i]*k;leaf(c,x+Math.sin(k*PI)*12,y,42+(i%3)*8,j%2?-2.7:.22,i%2?SAGE:'#7da37c',i*13+j,.82)}
        blob(c,x+sway,top,74+(i%2)*12,64+(i%3)*8,cols[i],520+i,.22,i*.17,ph);flower(c,x+sway,top,49+(i%3)*8,7+(i%2),cols[i],540+i,i*.31,ph+i,.95)
      }
      for(let i=0;i<16;i++){const x=120+i*68,y=610+q()*20;c.fillStyle='rgba(75,68,83,.14)';c.beginPath();c.ellipse(x,y,15+q()*8,3+q()*2,0,0,TAU);c.fill()}
    };
    scenes[6]=function(c,t){
      base(c,1280,720,61);const ph=t*.45,cx=850,cy=365;
      c.save();c.translate(cx,cy);c.rotate(Math.sin(ph)*.014);
      c.strokeStyle='rgba(75,68,83,.28)';c.lineWidth=1.2;c.setLineDash([5,8]);c.beginPath();c.arc(0,0,274,0,TAU);c.stroke();c.setLineDash([]);c.beginPath();c.arc(0,0,120,0,TAU);c.stroke();
      for(let i=0;i<5;i++){const a=-PI/2+i/5*TAU,sel=i===pick.i,x=Math.cos(a)*184,y=Math.sin(a)*184;c.save();c.translate(x,y);c.rotate(a+PI/2);blob(c,0,0,86,128,PAL[i],610+i,sel?.92:.66,0,ph);for(let j=0;j<5;j++){c.strokeStyle=alpha(PAL[i],sel?.45:.3);c.lineWidth=1;c.beginPath();c.moveTo(0,78);c.quadraticCurveTo((j-2)*13,0,(j-2)*18,-92);c.stroke()}if(sel){c.strokeStyle=PLUM;c.lineWidth=4;c.beginPath();c.arc(0,0,116,0,TAU);c.stroke()}c.restore()}
      c.fillStyle=alpha('#f0c987',.35);c.beginPath();c.arc(0,0,92,0,TAU);c.fill();c.strokeStyle='rgba(75,68,83,.36)';c.lineWidth=2;c.beginPath();c.arc(0,0,92,0,TAU);c.stroke();
      for(let i=0;i<10;i++){const a=i/10*TAU,r=70;c.fillStyle='rgba(75,68,83,.22)';c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,6,0,TAU);c.fill()}
      c.restore();
      for(let i=0;i<16;i++){const a=i/16*TAU,r=310+Math.sin(ph+i)*4;leaf(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,35,a,'#9fbf9a',630+i,.55)}
    };
    scenes[7]=function(c,t){
      base(c,1280,720,71);const ph=t*.5;const x=20,w=1240,y=340,h=300;
      // tray pencil and wash shadow
      c.save();c.strokeStyle='rgba(75,68,83,.42)';c.lineWidth=2;c.setLineDash([5,7]);rr(c,x-18,y-24,w+36,h+48,32);c.stroke();c.setLineDash([]);c.restore();
      const ws=[500,310,215,130,85],cols=[ROSE,BLUE,SAGE,GOLD,PLUM];let at=x;for(let i=0;i<5;i++){const yy=y+Math.sin(ph+i)*3;blob(c,at+ws[i]/2,yy+h/2,ws[i]*.5,112+9*Math.sin(ph+i),cols[i],700+i,.82,0,ph);c.fillStyle=alpha('#ffffff',.22);c.beginPath();c.ellipse(at+ws[i]*.35,yy+96,ws[i]*.2,18,-.15,0,TAU);c.fill();at+=ws[i]}
      for(let i=0;i<42;i++){const q=rng(710+i),px=35+(i*107)%1210,py=325+(i*41)%315;c.fillStyle=alpha(cols[i%5],.12+q()*.16);c.beginPath();c.arc(px,py,2+q()*7,0,TAU);c.fill()}
      // brush resting diagonally across tray
      c.save();c.translate(1020,610);c.rotate(-.11);c.strokeStyle='rgba(75,68,83,.45)';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(150,-8);c.stroke();c.strokeStyle='#f0c987';c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(128,-7);c.stroke();c.fillStyle=PLUM;c.beginPath();c.ellipse(-12,1,23,10,.08,0,TAU);c.fill();c.restore()
    };
    scenes[8]=function(c,t){
      base(c,1280,720,81);const ph=t*.42;const N=100,top=[],bot=[],cen=[];
      for(let i=0;i<=N;i++){const u=i/N,x=92+u*1096,y=420+Math.sin(u*PI*1.35+.2)*105+Math.sin(u*PI*3)*12;const wid=(38+72*Math.sin(u*PI))* (1+.015*Math.sin(ph));cen.push([x,y]);top.push([x,y-wid*.52]);bot.push([x,y+wid*.52])}
      c.beginPath();top.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=N;i>=0;i--)c.lineTo(bot[i][0],bot[i][1]);c.closePath();
      const g=c.createLinearGradient(90,0,1190,0);g.addColorStop(0,alpha(ROSE,.72));g.addColorStop(.28,alpha(BLUE,.68));g.addColorStop(.55,alpha(SAGE,.7));g.addColorStop(.78,alpha(GOLD,.74));g.addColorStop(1,alpha(PLUM,.64));c.fillStyle=g;c.fill();c.strokeStyle='rgba(75,68,83,.22)';c.lineWidth=2;c.stroke();
      c.save();c.clip();const q=rng(801);for(let i=0;i<58;i++){const k=Math.floor(q()*N),p=cen[k],r=2+q()*10;c.fillStyle=i%3?alpha(PAL[i%5],.16+q()*.15):'rgba(255,255,255,.2)';c.beginPath();c.arc(p[0]+(q()-.5)*80,p[1]+(q()-.5)*54,r,0,TAU);c.fill()}c.restore();
      for(let i=0;i<12;i++){const k=10+Math.floor(q()*78),p=cen[k];c.fillStyle=alpha(PAL[i%5],.34);c.beginPath();c.ellipse(p[0],p[1]+35+q()*24,3+q()*3,9+q()*11,0,0,TAU);c.fill()}
      guide(c,[[90,415],[1190,415]],[]);for(let i=0;i<7;i++){const x=120+i*175;c.strokeStyle='rgba(75,68,83,.18)';c.beginPath();c.moveTo(x,400);c.lineTo(x,428);c.stroke()}
    };
    live.canvas('.wc-paper',function(c,w,h,t){
      const n=+c.canvas.dataset.scene;fit(c,w,h,()=>{});c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(!w||!h)return;const k=Math.min(w/1280,h/720),ox=(w-1280*k)/2,oy=(h-720*k)/2;c.save();c.translate(ox,oy);c.scale(k,k);scenes[n](c,t);secondPass(c,n,t);c.restore()
    },{rest:4,fit:true});
    const knob=document.getElementById('wcKnob');
    live.drag(knob,{label:'เลือกสีและปริมาณน้ำ',min:0,max:100,step:1,value:72,text:v=>'สี '+Math.round(v)+' เปอร์เซ็นต์',input(v,quiet){
      pig.i=Math.min(4,Math.floor(v/20));pig.a=(v-pig.i*20)/20;knob.style.setProperty('--p',v+'%');
      const themes=['กุหลาบเช้า · ช่ออ่อนโยน','ฟ้าก่อนฝน · ช่อโปร่ง','ใบชา · ช่อกลางสวน','แสงทอง · ช่อกลางวัน','พลัมหม่น · ช่อยามเย็น'];
      const flowers=['กุหลาบชา ฟรีเซีย และยูคาลิปตัส','เดลฟีเนียม ไฮเดรนเยีย และไอริส','ยูคาลิปตัส ดอกบัว และเฟิร์น','เดซี่สีครีม กุหลาบชา และยูคาลิปตัส','แอนโทเรียม ดอกลิลลี่ และใบชา'];
      const count=pig.n=4+Math.round(v/25);document.getElementById('wcTheme').textContent=themes[pig.i];document.getElementById('wcFlowers').textContent=flowers[pig.i];document.getElementById('wcCount').textContent=v+'% · '+count+' ดอกในช่อ';
      if(live.still())document.querySelector('.wc-paper[data-scene="3"]').redraw();
    }});
    const tables=[
      ['โต๊ะกุหลาบ','กลุ่มเพื่อนสมัยเรียน นั่งล้อมดอกไม้สีชมพู','8 ที่นั่ง · กลีบสีชมพู'],
      ['โต๊ะฟ้า','ครอบครัวสองฝ่าย และเพื่อนร่วมงานรุ่นแรก','8 ที่นั่ง · กลีบสีฟ้า'],
      ['โต๊ะใบชา','คนสวนและทีมที่ช่วยดูแลทุกดอกไม้','7 ที่นั่ง · กลีบสีเขียว'],
      ['โต๊ะแสงทอง','เพื่อนจากต่างเมืองและแขกที่เพิ่งรู้จักกัน','8 ที่นั่ง · กลีบสีทอง'],
      ['โต๊ะพลัม','ญาติผู้ใหญ่และผู้เล่าเรื่องวันเก่า ๆ','6 ที่นั่ง · กลีบสีพลัม']
    ];
    live.pick('#wcPetals',function(i){pick.i=i;document.getElementById('wcTable').textContent=tables[i][0];document.getElementById('wcSeatStory').textContent=tables[i][1];document.getElementById('wcGuests').textContent=tables[i][2];if(live.still())document.querySelector('.wc-paper[data-scene="6"]').redraw()},0);
    document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>document.querySelectorAll('.wc-paper').forEach(c=>c.redraw&&c.redraw()));
  })();
`
};
