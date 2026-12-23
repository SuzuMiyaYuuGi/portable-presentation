// Kaiten: one warm sushi counter with a belt that changes path on every slide.
// Plates are drawn from rims, sushi pieces and shadows; all prices use a fictional credit unit.
// Drawing plan, 1280×720, light from upper-left, belt always 28–38px:
// 1 loop around a 536px chef ring; 6 plates + 40 counter details, warm lamp glow, slow orbit.
// 2 straight belt at y416; 5 plates at 138–1.64× scale, hanging tags and prep shelf above, belt moves.
// 3 curved belt at y257–373; 4 moving plates, stack 92×116px at 414,604, prep shelf right, steam.
// 4 full-width tuna 1184×322 on ice at 48,206; 6 cut bands, knives, scale, crates and 30 ice pieces.
// 5 elliptical belt around 3 stations at x230/640/1050; bowl, vinegar, hand, timers, towels, steam.
// 6 five stacks at x168/402/636/870/1104 on y518; selected stack 184×132px, lanterns, receipts, cups.
// 7 sea left to shop right; 735px curved delivery route, boat, crates, clock, moon and harbour lights.
// 8 diagonal 1280px exit belt; one 160×62px hero plate, placemat, cup, chopsticks, napkin and last steam.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const id = "kaiten", S = `[data-style="${id}"]`;
const BG = "#f7f4ee", INK = "#1f2a30", OR = "#e4572e", YE = "#f0b429", TE = "#5b9279", SL = "#c9d6df", MU = "#526267";
const N = 8;
const PLATES = [
  { n: "เทา", rim: SL, price: 40, kind: "maki", energy: 180, saving: 18 },
  { n: "เหลือง", rim: YE, price: 60, kind: "tamago", energy: 260, saving: 24 },
  { n: "ส้ม", rim: OR, price: 80, kind: "gunkan", energy: 340, saving: 32 },
  { n: "เขียว", rim: TE, price: 100, kind: "nigiri", energy: 420, saving: 40 },
  { n: "ดำ", rim: INK, price: 120, kind: "ebi", energy: 500, saving: 48 }
];
const plateSvg = kind => {
  if (kind === "maki") return `<ellipse cx="41" cy="46" rx="11" ry="8" fill="${INK}"/><ellipse cx="41" cy="44" rx="7" ry="5" fill="${BG}"/><circle cx="41" cy="44" r="3.5" fill="${OR}"/><ellipse cx="64" cy="44" rx="11" ry="8" fill="${INK}"/><ellipse cx="64" cy="42" rx="7" ry="5" fill="${BG}"/><circle cx="64" cy="42" r="3.5" fill="${YE}"/><ellipse cx="86" cy="47" rx="11" ry="8" fill="${INK}"/><ellipse cx="86" cy="45" rx="7" ry="5" fill="${BG}"/><circle cx="86" cy="45" r="3.5" fill="${TE}"/>`;
  if (kind === "tamago") return `<rect x="34" y="38" width="30" height="15" rx="4" fill="${YE}" stroke="${INK}" stroke-width="1.5"/><path d="M34 46h30" stroke="${INK}" stroke-width="4"/><rect x="69" y="37" width="30" height="15" rx="4" fill="${YE}" stroke="${INK}" stroke-width="1.5"/><path d="M69 45h30" stroke="${INK}" stroke-width="4"/>`;
  if (kind === "gunkan") return `<ellipse cx="45" cy="44" rx="14" ry="10" fill="${INK}"/><ellipse cx="45" cy="42" rx="10" ry="6" fill="${BG}"/><circle cx="41" cy="40" r="2" fill="${OR}"/><circle cx="48" cy="41" r="2" fill="${OR}"/><circle cx="45" cy="46" r="2" fill="${YE}"/><ellipse cx="78" cy="45" rx="14" ry="10" fill="${INK}"/><ellipse cx="78" cy="43" rx="10" ry="6" fill="${BG}"/><circle cx="74" cy="41" r="2" fill="${OR}"/><circle cx="82" cy="42" r="2" fill="${OR}"/>`;
  if (kind === "ebi") return `<ellipse cx="43" cy="47" rx="14" ry="8" fill="${BG}" stroke="${INK}" stroke-width="1.3"/><path d="M33 40q9-12 22 0q-10 1-14 6z" fill="${OR}" stroke="${INK}" stroke-width="1.3"/><path d="M39 36v10M48 37v9" stroke="${BG}" stroke-width="1.5"/><ellipse cx="78" cy="47" rx="14" ry="8" fill="${BG}" stroke="${INK}" stroke-width="1.3"/><path d="M67 40q10-12 22 0q-10 1-14 6z" fill="${OR}" stroke="${INK}" stroke-width="1.3"/><path d="M74 36v10M84 37v9" stroke="${BG}" stroke-width="1.5"/>`;
  return `<ellipse cx="43" cy="47" rx="15" ry="8" fill="${BG}" stroke="${INK}" stroke-width="1.3"/><path d="M30 42q13-15 27 0q-13-3-27 0z" fill="${OR}" stroke="${INK}" stroke-width="1.3"/><ellipse cx="78" cy="47" rx="15" ry="8" fill="${BG}" stroke="${INK}" stroke-width="1.3"/><path d="M65 42q13-15 27 0q-13-3-27 0z" fill="${YE}" stroke="${INK}" stroke-width="1.3"/>`;
};
const plateButton = (price, rim, kind, label) => `<button type="button" class="kt-platebtn" aria-label="${label}"><svg viewBox="0 0 120 96" aria-hidden="true"><ellipse cx="60" cy="61" rx="54" ry="29" fill="rgba(31,42,48,.14)"/><ellipse cx="60" cy="53" rx="53" ry="28" fill="${rim}" stroke="${INK}" stroke-width="2.4"/><ellipse cx="60" cy="51" rx="42" ry="20" fill="${BG}" stroke="${INK}" stroke-width="1.3"/>${plateSvg(kind)}<path d="M19 44Q60 22 101 44" fill="none" stroke="rgba(255,255,255,.58)" stroke-width="2"/></svg><b>${price}</b></button>`;
const s = (n, section, body) => slide({
  cls: `kt kt-s${n}`, brand: "ซูชิสายพานฮารุ", section,
  foot: "ร้านสมมติ · ราคาและค่าพลังงานเป็นตัวอย่าง", n, total: N,
  back: `<canvas class="kt-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Kaiten Sushi", category: "food", register: "food", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Prompt:wght@400;500;600&display=swap",
  icons: [["fish", "fill"]],
  routing: {
    useWhen: "นำเสนอเมนูร้านอาหาร อาหารจานเดียว หรือประสบการณ์บริการที่ต้องอ่านราคา ปริมาณ และขั้นตอนทำได้จากภาพเดียว",
    fonts: "Dela Gothic One EN · Prompt TH",
    grammar: "เคาน์เตอร์ไม้กับสายพานที่เปลี่ยนเส้นทางทุกหน้า จานสีคือราคาและเคลื่อนผ่านหน้าผู้อ่าน อาหารวาดจากข้าว เนื้อปลา ภาชนะ และไอน้ำแยกชิ้นส่วน",
    avoid: "เนื้อหาการเงินที่ต้องใช้ตารางซับซ้อน งานราชการทางการ และเรื่องที่ต้องหลีกเลี่ยงภาพอาหาร"
  },
  css: shellCss(id, { a1: OR, a2: TE, a3: YE, bg0: BG, bg1: "#f0ebe2", ink: INK, muted: MU, line: "rgba(31,42,48,.22)", soft: "#e9e1d5" },
    { display: '"Dela Gothic One","Prompt",sans-serif', stage: 660, sans: '"Prompt","Leelawadee UI",sans-serif' }) + String.raw`
html${S}{--hdr-muted:#42575b!important;--hdr-ink:${INK}!important}
${S} .slide{background:${BG};color:${INK}}
${S} .kt-sheet{position:absolute;inset:0;width:1280px;height:720px;display:block;background:${BG}}
${S} :is(h1,h2,h3){font-family:"Dela Gothic One","Prompt",sans-serif;font-weight:400;letter-spacing:-.02em;color:${INK}}
${S} h1{font-size:88px;line-height:1.34;letter-spacing:-.025em}
${S} h2{font-size:50px;line-height:1.34;letter-spacing:-.015em}
${S} p{font-family:"Prompt",sans-serif;font-weight:400;font-size:18px;line-height:1.58;color:#38474b}
${S} .kt-lead{font-size:20px;line-height:1.55;color:#2d3d42}
${S} .kt-head h2{margin-bottom:12px}
${S} .content *{text-shadow:0 0 7px rgba(247,244,238,.9),0 0 15px rgba(247,244,238,.72)}
${S} :is(.kt-label,.kt-platebtn,.kt-tables button,.kt-temp) *{text-shadow:none}
html${S}${S} .header{left:48px;top:26px;padding:6px 34px 9px 0;background:linear-gradient(90deg,rgba(247,244,238,.98),rgba(247,244,238,.9) 72%,rgba(247,244,238,0))}
html${S}${S} .header .brand-text strong{font:600 14px/1.4 "Prompt",sans-serif;color:${INK}!important;opacity:1}
html${S}${S} .header .brand-text span{font:500 14px/1.4 "Prompt",sans-serif;color:#42575b!important;font-size:14px!important;opacity:1}
${S} .header .mark{width:31px;height:31px;color:${OR}}
${S} .brand{gap:12px}
html${S}${S} .footer{right:38px;color:#405257;font:500 14px/1.35 "Prompt",sans-serif;gap:22px;text-shadow:0 0 9px ${BG},0 0 18px ${BG}}
@keyframes ktRise{from{opacity:0;transform:translateY(30px) scale(.96);filter:blur(1px)}to{opacity:1;transform:none;filter:none}}
@keyframes ktShuttle{0%,100%{transform:translateX(-16px)}50%{transform:translateX(16px)}}
${S} .slide.active [data-animate]{animation-name:ktRise;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.82,.2,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:ktRise;animation-duration:.78s;animation-timing-function:cubic-bezier(.2,.82,.2,1);animation-fill-mode:both}
${S} .kt-s1 .kt-head{left:56px;top:98px;width:480px}
${S} .kt-s1 .kt-head p{width:370px;margin-top:14px}
${S} .kt-chef{left:720px;top:120px;width:340px;text-align:center}
${S} .kt-chef b{display:block;font:400 96px/1.35 "Dela Gothic One",sans-serif;color:${INK};letter-spacing:-.02em}
${S} .kt-chef span{display:block;font:500 20px/1.4 "Prompt",sans-serif;color:#8f3324;margin-top:10px}
${S} .kt-s2 .kt-head{left:56px;top:94px;width:400px}
${S} .kt-s2 .kt-head p{width:330px}
${S} .kt-price{position:absolute;width:200px;text-align:center;font-family:"Prompt",sans-serif;color:${INK}}
${S} .kt-price b{display:block;font-size:19px;line-height:1.25;font-weight:600}
${S} .kt-price span{display:block;font-size:18px;line-height:1.35;color:#405156;margin-top:3px}
${S} .kt-price.p1{left:40px;top:486px}${S} .kt-price.p2{left:290px;top:486px}${S} .kt-price.p3{left:540px;top:486px}${S} .kt-price.p4{left:790px;top:486px}${S} .kt-price.p5{left:1040px;top:486px}
${S} .kt-s3 .kt-head{left:56px;top:94px;width:380px}
${S} .kt-s3 .kt-head p{width:330px}
${S} .kt-metrics{left:56px;top:304px;width:330px;display:grid;gap:5px}
${S} .kt-metric{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:4px 0 5px;border-top:1px solid rgba(31,42,48,.24)}
${S} .kt-metric span{font:400 16px/1.35 "Prompt",sans-serif;color:#4c5b5f;white-space:nowrap}
${S} .kt-metric b{font:600 24px/1.2 "Prompt",sans-serif;color:${INK};white-space:nowrap}
${S} .kt-plates{left:500px;top:200px;width:430px;height:116px;display:flex;align-items:flex-start;gap:14px;animation:ktShuttle 8s ease-in-out infinite}
${S} .kt-platebtn{position:relative;width:130px;height:112px;flex:none;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;text-shadow:none;transition:transform .18s,filter .18s}
${S} .kt-platebtn svg{display:block;width:100%;height:100%}
${S} .kt-platebtn b{position:absolute;left:50%;bottom:0;transform:translateX(-50%);min-width:44px;padding:2px 10px;border:1.5px solid ${INK};border-radius:999px;background:${BG};color:${INK};font:600 16px/1.25 "Prompt",sans-serif;text-shadow:none}
${S} .kt-platebtn[aria-pressed=true]{transform:translateY(-6px);filter:drop-shadow(0 0 7px rgba(228,87,46,.55))}
${S} .kt-platebtn:focus-visible{outline:3px solid ${OR};outline-offset:4px}
${S} .kt-s4 .kt-head{left:56px;top:92px;width:390px}
${S} .kt-s4 .kt-head p{width:330px}
${S} .kt-copy{position:absolute;font-size:20px;line-height:1.55;color:#2d3d42}
${S} .kt-s4 .kt-copy{left:760px;top:104px;width:430px}
${S} .kt-cut{position:absolute;width:180px;text-align:center;font-family:"Prompt",sans-serif;color:${INK}}
${S} .kt-cut b{display:block;font-size:18px;line-height:1.3;font-weight:600}
${S} .kt-cut span{display:block;font-size:16px;line-height:1.35;color:#405257;margin-top:2px}
${S} .kt-cut.c1{left:90px;top:530px}${S} .kt-cut.c2{left:280px;top:530px}${S} .kt-cut.c3{left:470px;top:530px}${S} .kt-cut.c4{left:660px;top:530px}${S} .kt-cut.c5{left:850px;top:530px}${S} .kt-cut.c6{left:1040px;top:530px}
${S} .kt-s5 .kt-head{left:56px;top:92px;width:400px}
${S} .kt-s5 .kt-copy{left:700px;top:100px;width:470px}
${S} .kt-temp{position:absolute;width:300px;text-align:center;font-family:"Prompt",sans-serif;color:${INK}}
${S} .kt-temp b{display:block;font:400 58px/1.35 "Dela Gothic One",sans-serif;color:#a63d2f;letter-spacing:-.02em}
${S} .kt-temp span{display:block;font-size:20px;line-height:1.35;color:${INK};margin-top:6px}
${S} .kt-temp.t1{left:46px;top:242px}${S} .kt-temp.t2{left:466px;top:242px}${S} .kt-temp.t3{left:886px;top:242px}
${S} .kt-s6 .kt-head{left:56px;top:94px;width:400px}
${S} .kt-s6 .kt-copy{left:720px;top:100px;width:470px}
${S} .kt-table-read{left:720px;top:238px;width:470px}
${S} .kt-table-read b{display:block;font:400 26px/1.35 "Dela Gothic One",sans-serif;color:${INK}}
${S} .kt-table-read p{margin-top:4px;font-size:18px;line-height:1.45}
${S} .kt-tables{left:88px;top:570px;width:1104px;display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
${S} .kt-tables button{min-height:54px;padding:0;border:1.5px solid rgba(31,42,48,.34);border-radius:8px;background:rgba(247,244,238,.95);color:${INK};font:600 18px/1 "Prompt",sans-serif;cursor:pointer;text-shadow:none;transition:transform .18s,background .18s,color .18s}
${S} .kt-tables button[aria-pressed=true]{background:${INK};color:${BG};transform:translateY(-4px)}
${S} :is(.kt-tables button,.kt-platebtn):focus-visible{outline:3px solid ${OR};outline-offset:4px}
${S} .kt-s7 .kt-head{left:56px;top:94px;width:390px}
${S} .kt-s7 .kt-copy{left:56px;top:246px;width:340px}
${S} .kt-time{left:842px;top:100px;width:360px}
${S} .kt-time b{display:block;font:400 92px/1.35 "Dela Gothic One",sans-serif;letter-spacing:-.03em;color:#a63d2f}
${S} .kt-time span{display:block;font:500 20px/1.4 "Prompt",sans-serif;color:${INK};margin-top:10px}
${S} .kt-s8 .kt-head{left:56px;top:142px;width:490px}
${S} .kt-s8 h1{font-size:86px;line-height:1.34}
${S} .kt-s8 .kt-head p{width:340px;margin-top:14px}
@media(max-width:720px){
  ${S} .kt-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:0}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:44px}${S} h2{font-size:33px}
  ${S} .kt-s1 .kt-head,${S} .kt-chef,${S} .kt-s2 .kt-head,${S} .kt-price,${S} .kt-s3 .kt-head,${S} .kt-metrics,${S} .kt-plates,${S} .kt-s4 .kt-head,${S} .kt-s4 .kt-copy,${S} .kt-cut,${S} .kt-s5 .kt-head,${S} .kt-s5 .kt-copy,${S} .kt-temp,${S} .kt-s6 .kt-head,${S} .kt-s6 .kt-copy,${S} .kt-table-read,${S} .kt-tables,${S} .kt-s7 .kt-head,${S} .kt-s7 .kt-copy,${S} .kt-time,${S} .kt-s8 .kt-head{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important}
  ${S} .kt-s1 .kt-head p,${S} .kt-s2 .kt-head p,${S} .kt-s3 .kt-head p,${S} .kt-s4 .kt-head p,${S} .kt-s5 .kt-head p,${S} .kt-s8 .kt-head p{width:auto}
  ${S} .kt-chef{text-align:left!important}
  ${S} .kt-chef b{font-size:62px}
  ${S} .kt-plates{width:auto!important;height:auto;display:grid;grid-template-columns:repeat(3,1fr);animation:none}
  ${S} .kt-platebtn{width:100%;height:96px}
  ${S} .kt-price,${S} .kt-cut{display:inline-block;width:auto!important;text-align:left!important;margin:0 18px 8px 0}
  ${S} .kt-temp b{font-size:48px}
  ${S} .kt-tables{grid-template-columns:repeat(5,minmax(0,1fr))!important}
  ${S} .kt-time b{font-size:64px}
}
@media(prefers-reduced-motion:reduce){${S} .kt-plates{animation:none}}
`,
  slides: [
    s(1, "ครัวฮารุ", `<div class="kt-head"><h1 data-words>ครัวเล็ก<br>บนสายพานเดียว</h1><p class="kt-lead" data-animate>ข้าวอุ่น ปลาสด และจานสีที่บอกราคา เคลื่อนผ่านหน้าคนกินในจังหวะเดียวกัน</p></div><div class="kt-chef"><b>HARU</b><span>เชฟประจำร้าน</span></div>`),
    s(2, "ห้าราคา", `<div class="kt-head"><h2 data-words>ห้าสี<br>ห้าราคา</h2><p data-animate>สีขอบจานบอกราคาทันที จานเทาเริ่มเบาที่สุด และจานดำอยู่สูงสุดในสายพาน</p></div><p class="kt-price p1"><b>เทา</b><span>40 เครดิต</span></p><p class="kt-price p2"><b>เหลือง</b><span>60 เครดิต</span></p><p class="kt-price p3"><b>ส้ม</b><span>80 เครดิต</span></p><p class="kt-price p4"><b>เขียว</b><span>100 เครดิต</span></p><p class="kt-price p5"><b>ดำ</b><span>120 เครดิต</span></p>`),
    s(3, "รับจาน", `<div class="kt-head"><h2 data-words>ขยับจาน<br>กองสูงขึ้น</h2><p data-animate>ทุกจานที่รับเพิ่มยอดรวม พลังงาน และส่วนประหยัดในบิลเดียวกัน</p></div><div class="kt-metrics" aria-live="polite"><div class="kt-metric"><span>จานในกอง</span><b id="ktStack">2 ใบ</b></div><div class="kt-metric"><span>ยอดรวม · เครดิต</span><b id="ktBill">100</b></div><div class="kt-metric"><span>พลังงาน · kcal</span><b id="ktEnergy">440</b></div><div class="kt-metric"><span>ประหยัด · เครดิต</span><b id="ktSave">42</b></div></div><div class="kt-plates" id="ktPlates" role="group" aria-label="เลือกจานจากสายพาน">${plateButton(40, PLATES[0].rim, PLATES[0].kind, "รับจานเทา ราคา 40 เครดิต พลังงาน 180 กิโลแคลอรี")}${plateButton(80, PLATES[2].rim, PLATES[2].kind, "รับจานส้ม ราคา 80 เครดิต พลังงาน 340 กิโลแคลอรี")}${plateButton(120, PLATES[4].rim, PLATES[4].kind, "รับจานดำ ราคา 120 เครดิต พลังงาน 500 กิโลแคลอรี")}</div>`),
    s(4, "ทูน่าหกส่วน", `<div class="kt-head"><h2 data-words>ทูน่าหนึ่งตัว<br>แบ่งหกส่วน</h2></div><p class="kt-copy" data-animate>จากหัวถึงหาง ทุกชิ้นยังอยู่บนเขียงเดียวกัน ก่อนแยกไปคนละจาน</p><p class="kt-cut c1"><b>คามะ</b><span>เนื้อคอและแก้ม</span></p><p class="kt-cut c2"><b>โอโทโร</b><span>ท้องส่วนมัน</span></p><p class="kt-cut c3"><b>ชูโทโร</b><span>ท้องปานกลาง</span></p><p class="kt-cut c4"><b>อากามิ</b><span>เนื้อหลัง</span></p><p class="kt-cut c5"><b>ฮารามิ</b><span>เนื้อข้างท้อง</span></p><p class="kt-cut c6"><b>นาโอจิ</b><span>เนื้อระหว่างซี่โครง</span></p>`),
    s(5, "สามอุณหภูมิ", `<div class="kt-head"><h2 data-words>สามอุณหภูมิ<br>ก่อนถึงมือ</h2></div><p class="kt-copy" data-animate>ข้าว น้ำส้ม และมือปั้นอยู่คนละช่วง ค่าด้านล่างเป็นตัวอย่างจากครัวสาธิต</p><div class="kt-temp t1"><b>63°C</b><span>ข้าวหุงสุก</span></div><div class="kt-temp t2"><b>22°C</b><span>น้ำส้มผสม</span></div><div class="kt-temp t3"><b>31°C</b><span>มือปั้น</span></div>`),
    s(6, "ห้ากองจาน", `<div class="kt-head"><h2 data-words>ห้ากองจาน<br>ห้าโต๊ะคืนนี้</h2><p data-animate>ความสูงของกองคือจำนวนจานที่แต่ละโต๊ะส่งกลับ กองที่สูงกว่าบอกว่าคืนนั้นโต๊ะไหนสั่งจานมากกว่า</p></div><p class="kt-copy" data-animate>ทั้งห้าโต๊ะใช้สายพานเดียวกัน จึงเทียบจำนวนจานได้ในภาพเดียว</p><div class="kt-table-read" aria-live="polite"><b id="ktTableName">โต๊ะ 3 · 31 จาน</b><p id="ktTableNote">มากกว่าค่ากลางของคืนนี้ 7 จาน</p></div><div class="kt-tables" id="ktTables" role="group" aria-label="เลือกโต๊ะที่ต้องการดู"><button type="button" aria-label="โต๊ะ 1">1</button><button type="button" aria-label="โต๊ะ 2">2</button><button type="button" aria-label="โต๊ะ 3">3</button><button type="button" aria-label="โต๊ะ 4">4</button><button type="button" aria-label="โต๊ะ 5">5</button></div>`),
    s(7, "ส่งของตีสี่", `<div class="kt-head"><h2 data-words>ก่อนฟ้าสว่าง<br>ทุกอย่างถึงร้าน</h2><p data-animate>ปลาออกจากท่าเรือก่อนตีสาม ผ่านจุดตรวจสองแห่ง แล้วเข้าครัวก่อนเปิดประตู</p></div><div class="kt-time"><b>04:00</b><span>ถึงครัวก่อนเปิดประตู</span></div>`),
    s(8, "จานสุดท้าย", `<div class="kt-head"><h1 data-words>จานสุดท้าย<br>ออกจากสายพาน</h1><p class="kt-lead" data-animate>เมื่อคืนจบลง สายพานยังพาจานใบสุดท้ายออกไปเงียบ ๆ ก่อนปิดครัว</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const K={stack:2,bill:100,energy:440,saving:42,table:2,plate:0};
  const PL=[
    {rim:'#c9d6df',price:40,kind:'maki',energy:180,saving:18},
    {rim:'#f0b429',price:60,kind:'tamago',energy:260,saving:24},
    {rim:'#e4572e',price:80,kind:'gunkan',energy:340,saving:32},
    {rim:'#5b9279',price:100,kind:'nigiri',energy:420,saving:40},
    {rim:'#1f2a30',price:120,kind:'ebi',energy:500,saving:48}
  ];
  const TABLES=[18,24,31,22,27],MED=24;
  const C={bg:'#f7f4ee',ink:'#1f2a30',or:'#e4572e',ye:'#f0b429',te:'#5b9279',sl:'#c9d6df',mu:'#526267',wood:'#ead9c2',skin:'#f0c7a4'};
  const rr=(i,k)=>{const v=Math.sin((i+1)*12.9898+(k+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function base(c,w,h,t){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);c.fillStyle=C.bg;c.fillRect(0,0,w,h);
    c.fillStyle='#efe8dc';c.fillRect(0,0,w,216);
    c.save();c.strokeStyle='rgba(31,42,48,.085)';c.lineWidth=1;for(let x=0;x<=w;x+=74){c.beginPath();c.moveTo(x,0);c.lineTo(x,216);c.stroke()}for(let y=0;y<=216;y+=54){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.restore();
    let g=c.createLinearGradient(0,216,0,660);g.addColorStop(0,'#f4eee3');g.addColorStop(.55,'#ede3d3');g.addColorStop(1,'#e1d2bd');c.fillStyle=g;c.fillRect(0,216,w,444);
    c.save();c.strokeStyle='rgba(120,87,51,.075)';c.lineWidth=1.2;for(let i=0;i<34;i++){const y=234+i*12.3+rr(i,2)*9,x0=rr(i,3)*140;c.beginPath();c.moveTo(x0,y);c.bezierCurveTo(w*.28,y+rr(i,4)*8-4,w*.65,y+rr(i,5)*8-4,w+60,y+rr(i,6)*6-3);c.stroke()}c.restore();
    c.fillStyle='#d7c6af';c.fillRect(0,214,w,5);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(0,212,w,2);c.fillStyle='rgba(31,42,48,.1)';c.fillRect(0,219,w,8);
    const lg=c.createRadialGradient(w*.17,35,0,w*.17,35,w*.62);lg.addColorStop(0,'rgba(255,255,255,.62)');lg.addColorStop(.5,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(31,42,48,.08)');c.fillStyle=lg;c.fillRect(0,0,w,h);
    c.fillStyle=C.bg;c.fillRect(0,660,w,60);c.fillStyle='rgba(31,42,48,.18)';c.fillRect(0,660,w,1);
  }
  function belt(c,fn,closed,width,t){
    const n=closed?64:48;c.save();c.lineCap='round';c.lineJoin='round';
    const trace=(lw,col)=>{c.beginPath();for(let i=0;i<=n;i++){const p=fn(i/n);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}if(closed)c.closePath();c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
    trace(width+8,'rgba(31,42,48,.17)');trace(width,C.ink);trace(width-8,'#435054');
    // Crosswise steel slats show belt direction without turning the conveyor into a road.
    const slats=closed?34:28;
    for(let k=0;k<slats;k++){
      const u=closed?(k/slats+t*.015)%1:((k/slats+t*.022)%1),p=fn(u),q=fn(Math.min(1,u+.008));
      const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,span=(width-11)/2;
      c.strokeStyle='rgba(8,16,20,.58)';c.lineWidth=Math.max(2,width*.075);c.beginPath();c.moveTo(p[0]-nx*span,p[1]-ny*span);c.lineTo(p[0]+nx*span,p[1]+ny*span);c.stroke();
      c.strokeStyle='rgba(201,214,223,.48)';c.lineWidth=Math.max(1,width*.032);c.beginPath();c.moveTo(p[0]-nx*span+dx*.35,p[1]-ny*span+dy*.35);c.lineTo(p[0]+nx*span+dx*.35,p[1]+ny*span+dy*.35);c.stroke();
    }
    for(let k=0;k<18;k++){const u=closed?(k/18+t*.014)%1:((k/18+t*.02)%1),p=fn(u);c.fillStyle='rgba(247,244,238,.34)';c.beginPath();c.arc(p[0],p[1],1.6,0,7);c.fill()}c.restore();
  }
  function plate(c,x,y,s,rim,kind,ang=0,t=0,ph=0){
    c.save();c.translate(x+Math.sin(t*.3+ph)*1.5,y+Math.sin(t*.55+ph)*1.5);c.rotate(ang+Math.sin(t*.35+ph)*.012);c.scale(s,s);
    c.fillStyle='rgba(31,42,48,.17)';c.beginPath();c.ellipse(6,11,55,30,0,0,7);c.fill();
    c.fillStyle=rim;c.strokeStyle=C.ink;c.lineWidth=2.6;c.beginPath();c.ellipse(0,0,55,31,0,0,7);c.fill();c.stroke();
    c.fillStyle='#f7f4ee';c.strokeStyle='rgba(31,42,48,.4)';c.lineWidth=1.3;c.beginPath();c.ellipse(0,-1,42,21,0,0,7);c.fill();c.stroke();
    c.strokeStyle='rgba(255,255,255,.58)';c.lineWidth=2;c.beginPath();c.ellipse(0,0,49,27,0,3.35,5.9);c.stroke();
    const p=(x,y)=>{c.beginPath();c.ellipse(x,y,0,0,1.57,0,7)};
    if(kind==='maki'){
      for(let i=-1;i<=1;i++){const xx=i*22,yy=-3-(i===0?4:0);c.fillStyle=C.ink;p(xx,yy);c.fill();c.fillStyle=C.bg;c.beginPath();c.ellipse(xx,yy-2,9,7,0,0,7);c.fill();c.fillStyle=i===0?C.or:(i<0?C.ye:C.te);c.beginPath();c.arc(xx,yy-2,5,0,7);c.fill()}
    } else if(kind==='nigiri'){
      for(const xx of [-22,19]){c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.3;c.beginPath();c.ellipse(xx,-5,17,10,0,0,7);c.fill();c.stroke();c.fillStyle=xx<0?C.or:C.ye;c.beginPath();c.moveTo(xx-20,-9);c.quadraticCurveTo(xx,-25,xx+20,-9);c.quadraticCurveTo(xx,-3,xx-20,-9);c.fill();c.stroke()}
    } else if(kind==='tamago'){
      for(const xx of [-24,17]){c.fillStyle=C.ye;c.strokeStyle=C.ink;c.lineWidth=1.4;c.beginPath();c.roundRect(xx-18,-17,36,20,5);c.fill();c.stroke();c.fillStyle=C.ink;c.fillRect(xx-6,-17,12,20)}
    } else if(kind==='gunkan'){
      for(const xx of [-22,17]){c.fillStyle=C.ink;c.strokeStyle=C.ink;c.lineWidth=1.3;c.beginPath();c.ellipse(xx,-6,16,11,0,0,7);c.fill();c.stroke();c.fillStyle=C.bg;c.beginPath();c.ellipse(xx,-8,11,7,0,0,7);c.fill();for(let k=0;k<5;k++){c.fillStyle=k%2?C.or:C.ye;c.beginPath();c.arc(xx-6+k*3,k%2?-11:-6,2,0,7);c.fill()}}
    } else {
      for(const xx of [-22,17]){c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.3;c.beginPath();c.ellipse(xx,-5,17,9,0,0,7);c.fill();c.stroke();c.fillStyle=C.or;c.beginPath();c.moveTo(xx-18,-12);c.quadraticCurveTo(xx+2,-25,xx+18,-17);c.quadraticCurveTo(xx+2,-11,xx-18,-12);c.fill();c.stroke();c.strokeStyle=C.bg;c.lineWidth=1.4;c.beginPath();c.moveTo(xx-8,-17);c.lineTo(xx-7,-9);c.moveTo(xx+1,-19);c.lineTo(xx+2,-10);c.stroke()}
    }
    c.restore();
  }
  function steam(c,x,y,s,t,ph=0){c.save();c.lineCap='round';for(let k=0;k<3;k++){const xx=x+(k-1)*13*s,sw=Math.sin(t*.65+ph+k)*14*s;c.strokeStyle='rgba(247,244,238,'+(.28-k*.05)+')';c.lineWidth=(4-k*.5)*s;c.beginPath();c.moveTo(xx,y);c.bezierCurveTo(xx+sw,y-28*s,xx-sw,y-55*s,xx+sw*.45,y-84*s);c.stroke()}c.restore()}
  function stack(c,x,y,count,s,t,sel=false){
    if(sel){const g=c.createRadialGradient(x,y-42,0,x,y-42,92*s);g.addColorStop(0,'rgba(240,180,41,.24)');g.addColorStop(1,'rgba(240,180,41,0)');c.fillStyle=g;c.beginPath();c.arc(x,y-42,92*s,0,7);c.fill()}
    c.save();c.fillStyle='rgba(31,42,48,.18)';c.beginPath();c.ellipse(x+4,y+9,58*s,15*s,0,0,7);c.fill();c.restore();
    const n=Math.min(13,Math.max(3,Math.round(count*.72))),hh=Math.min(116*s,16*s+count*3.4*s),step=hh/(n-1);
    for(let i=0;i<n;i++){const yy=y-i*step,rim=PL[i%5].rim;c.save();c.translate(x+Math.sin(t*.25+i*.2)*.8,yy);c.fillStyle=rim;c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,45*s-i*.5,12.5*s,0,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.34)';c.beginPath();c.ellipse(0,-1,34*s-i*.5,7*s,0,0,7);c.fill();c.restore()}
    const ty=y-(n-1)*step;plate(c,x,ty-3*s,Math.max(.35,s*.48),PL[0].rim,'maki',0,t,0);
    if(sel){c.save();c.strokeStyle=C.ye;c.lineWidth=3;c.beginPath();c.ellipse(x,ty-3*s,47*s,15*s,0,0,7);c.stroke();c.restore()}
  }
  function bowl(c,x,y,s,t){
    c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(31,42,48,.18)';c.beginPath();c.ellipse(5,90,86,21,0,0,7);c.fill();
    c.fillStyle=C.ink;c.strokeStyle='rgba(7,12,15,.8)';c.lineWidth=2.5;c.beginPath();c.moveTo(-84,8);c.bezierCurveTo(-76,62,-42,92,0,96);c.bezierCurveTo(42,92,76,62,84,8);c.closePath();c.fill();c.stroke();
    c.fillStyle=C.te;c.beginPath();c.ellipse(0,7,85,25,0,0,7);c.fill();c.strokeStyle=C.ink;c.stroke();
    c.fillStyle=C.bg;c.beginPath();c.moveTo(-68,-2);c.bezierCurveTo(-54,-58,45,-65,68,-2);c.quadraticCurveTo(0,19,-68,-2);c.fill();c.strokeStyle=C.ink;c.stroke();
    for(let i=0;i<31;i++){const px=-48+rr(i,21)*96,py=-42+rr(i,22)*40;c.strokeStyle='rgba(31,42,48,.16)';c.lineWidth=1.3;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+3,py-4,px+8,py-2);c.stroke()}
    c.strokeStyle='rgba(255,255,255,.36)';c.lineWidth=3;c.beginPath();c.arc(0,9,74,3.5,5.6);c.stroke();c.restore();steam(c,x,y-54*s,1.05*s,t,.3);
  }
  function bottle(c,x,y,s,t){
    c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(31,42,48,.18)';c.beginPath();c.ellipse(5,99,42,12,0,0,7);c.fill();
    c.fillStyle='rgba(201,214,223,.76)';c.strokeStyle=C.ink;c.lineWidth=2.5;c.beginPath();c.moveTo(-24,80);c.bezierCurveTo(-42,52,-36,8,-22,-15);c.lineTo(-22,-62);c.lineTo(22,-62);c.lineTo(22,-15);c.bezierCurveTo(36,8,42,52,24,80);c.closePath();c.fill();c.stroke();
    c.save();c.beginPath();c.moveTo(-26,44);c.bezierCurveTo(-18,7,18,7,26,44);c.lineTo(24,80);c.quadraticCurveTo(0,91,-24,80);c.closePath();c.clip();c.fillStyle=C.ye;c.fillRect(-30,22,60,64);c.restore();
    c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(-26,-76,52,16,4);c.fill();c.stroke();
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.4;c.fillRect(-23,35,46,30);c.strokeRect(-23,35,46,30);c.fillStyle=C.ink;c.fillRect(-17,42,34,2);c.fillRect(-17,49,25,2);c.fillRect(-17,56,30,2);
    c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.moveTo(-17,-12);c.lineTo(-17,30);c.stroke();c.restore();
  }
  function hand(c,x,y,s,t){
    c.save();c.translate(x+Math.sin(t*.3)*2,y);c.scale(s,s);
    c.fillStyle='rgba(31,42,48,.18)';c.beginPath();c.ellipse(4,108,104,24,0,0,7);c.fill();
    c.fillStyle=C.skin;c.strokeStyle=C.ink;c.lineWidth=2.5;
    c.beginPath();c.moveTo(54,121);c.bezierCurveTo(88,104,110,82,126,50);c.lineTo(170,70);c.bezierCurveTo(154,116,128,150,90,168);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-55,60);c.bezierCurveTo(-72,21,-44,-29,4,-44);c.bezierCurveTo(47,-57,81,-27,78,18);c.bezierCurveTo(74,61,40,86,-5,84);c.bezierCurveTo(-39,82,-61,76,-55,60);c.closePath();c.fill();c.stroke();
    const finger=(pts)=>{c.strokeStyle=C.ink;c.lineWidth=24;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(pts[0][0],pts[0][1]);c.bezierCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1],pts[3][0],pts[3][1]);c.stroke();c.strokeStyle=C.skin;c.lineWidth=18;c.stroke()};
    finger([[-30,10],[-42,-15],[-52,-52],[-47,-80]]);
    finger([[-5,0],[-8,-25],[-12,-68],[-4,-103]]);
    finger([[22,5],[27,-22],[29,-65],[34,-96]]);
    finger([[47,20],[59,-5],[65,-38],[66,-67]]);
    finger([[50,58],[82,40],[108,16],[122,-10]]);
    c.strokeStyle='rgba(31,42,48,.38)';c.lineWidth=1.5;c.beginPath();c.moveTo(4,40);c.quadraticCurveTo(20,48,38,40);c.moveTo(-25,50);c.quadraticCurveTo(-15,58,-2,55);c.stroke();
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.ellipse(4,27,31,15,0,0,7);c.fill();c.stroke();c.fillStyle=C.or;c.beginPath();c.moveTo(-24,22);c.quadraticCurveTo(4,-4,32,19);c.quadraticCurveTo(4,17,-24,22);c.fill();c.stroke();
    c.restore();
  }
  function chef(c,x,y,s,t){
    c.save();c.translate(x+Math.sin(t*.28)*2,y);c.scale(s,s);
    c.fillStyle='rgba(31,42,48,.16)';c.beginPath();c.ellipse(0,88,74,18,0,0,7);c.fill();
    // white chef coat, warm neck cloth, and two working arms behind the counter.
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=2.6;c.beginPath();c.moveTo(-48,-14);c.quadraticCurveTo(0,-31,48,-14);c.lineTo(62,82);c.quadraticCurveTo(0,96,-62,82);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(31,42,48,.22)';c.lineWidth=2;c.beginPath();c.moveTo(0,6);c.lineTo(0,80);c.stroke();
    for(let i=0;i<4;i++){c.fillStyle=C.or;c.beginPath();c.arc(13,16+i*16,3.2,0,7);c.fill()}
    c.strokeStyle=C.ink;c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(-43,0);c.quadraticCurveTo(-78,18,-76,54);c.stroke();c.beginPath();c.moveTo(43,0);c.quadraticCurveTo(78,18,76,54);c.stroke();
    c.strokeStyle=C.bg;c.lineWidth=13;c.beginPath();c.moveTo(-43,0);c.quadraticCurveTo(-78,18,-76,54);c.stroke();c.beginPath();c.moveTo(43,0);c.quadraticCurveTo(78,18,76,54);c.stroke();
    c.fillStyle=C.skin;c.strokeStyle=C.ink;c.lineWidth=2;for(const d of [-1,1]){c.beginPath();c.ellipse(d*76,57,13,10,d*.35,0,7);c.fill();c.stroke()}
    // Face and tied cook's band keep the chef recognisable at reduced scale.
    c.fillStyle=C.skin;c.beginPath();c.ellipse(0,-50,27,32,0,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=2.4;c.stroke();
    c.fillStyle=C.ink;c.beginPath();c.moveTo(-28,-61);c.quadraticCurveTo(0,-84,28,-61);c.lineTo(25,-43);c.quadraticCurveTo(0,-54,-25,-43);c.closePath();c.fill();
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.6;c.beginPath();c.roundRect(-34,-72,68,18,5);c.fill();c.stroke();
    c.fillStyle=C.or;c.beginPath();c.roundRect(20,-83,20,14,4);c.fill();c.stroke();
    c.strokeStyle=C.ink;c.lineWidth=1.8;for(const d of [-1,1]){c.beginPath();c.arc(d*10,-48,6,0,Math.PI);c.stroke()}
    c.beginPath();c.arc(0,-39,8,Math.PI*.12,Math.PI*.88);c.stroke();c.fillStyle=C.or;c.beginPath();c.ellipse(0,-26,11,4,0,0,7);c.fill();
    // Hands hold a shallow serving dish at the chest so the gesture reads in the mural.
    c.fillStyle=C.sl;c.strokeStyle=C.ink;c.lineWidth=2.5;c.beginPath();c.ellipse(0,57,30,12,0,0,7);c.fill();c.stroke();c.fillStyle=C.bg;c.strokeStyle='rgba(31,42,48,.4)';c.lineWidth=1.4;c.beginPath();c.ellipse(0,53,22,7,0,0,7);c.fill();c.stroke();
    c.restore();
  }
  function plateRack(c,x,y,count,s,t){
    const h=200,n=Math.max(2,Math.min(10,count)),step=n>1?h/(n-1):0;
    c.save();c.fillStyle='rgba(31,42,48,.17)';c.beginPath();c.ellipse(x+5,y+10,56*s,16*s,0,0,7);c.fill();c.restore();
    // A slender steel display rack supports the tall stack without drawing a road-like belt.
    c.strokeStyle=C.ink;c.lineWidth=8*s;c.beginPath();c.moveTo(x,y-6);c.lineTo(x,y-h-8);c.stroke();c.strokeStyle='rgba(201,214,223,.75)';c.lineWidth=2*s;c.beginPath();c.moveTo(x-2*s,y-8);c.lineTo(x-2*s,y-h-5);c.stroke();
    for(const yy of [y+2,y-h-3]){c.fillStyle=C.ink;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(x-30*s,yy,60*s,9*s,4*s);c.fill();c.stroke();c.fillStyle='rgba(247,244,238,.45)';c.fillRect(x-25*s,yy+2*s,50*s,2*s)}
    for(let i=0;i<n;i++){
      const yy=y-i*step,pl=PL[i%5],side=i%2?-1:1;
      c.strokeStyle=C.ink;c.lineWidth=2*s;c.beginPath();c.moveTo(x+side*8*s,yy-4*s);c.lineTo(x+side*31*s,yy-9*s);c.stroke();
      plate(c,x,yy,0.74*s,pl.rim,pl.kind,Math.sin(t*.25+i)*.025,t,i*.7);
      c.strokeStyle='rgba(247,244,238,.48)';c.lineWidth=1.4*s;c.beginPath();c.ellipse(x,yy-3*s,33*s,8*s,0,3.35,5.95);c.stroke();
    }
  }
  function jarShelf(c,x,y,n,step,h0,t){
    c.strokeStyle='rgba(31,42,48,.35)';c.lineWidth=3;c.beginPath();c.moveTo(x-12,y);c.lineTo(x+(n-1)*step+36,y);c.stroke();
    for(let i=0;i<n;i++){const h=h0+(i%4)*7,xx=x+i*step;c.fillStyle=[C.sl,C.ye,C.te,C.bg,C.or][i%5];c.strokeStyle=C.ink;c.lineWidth=1.4;c.beginPath();c.roundRect(xx,y-h,23,h,4);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.45)';c.fillRect(xx+5,y-h+5,4,Math.max(6,h-10))}
  }
  function prepBoard(c,x,y,w,h){
    c.fillStyle='#d9c4a6';c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.24)';c.fillRect(x+8,y+7,w-16,4);
    for(let i=0;i<Math.max(4,Math.floor(w/46));i++){const xx=x+18+i*44;c.strokeStyle='rgba(31,42,48,.13)';c.lineWidth=1;c.beginPath();c.moveTo(xx,y+17);c.lineTo(xx-4,y+h-6);c.stroke()}
  }
  function lamp(c,x,y,s,t,ph=0){
    c.save();c.translate(x,y+Math.sin(t*.5+ph)*.6);c.scale(s,s);
    c.strokeStyle='rgba(31,42,48,.62)';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-92);c.lineTo(0,-40);c.stroke();
    const g=c.createRadialGradient(0,8,0,0,8,92);g.addColorStop(0,'rgba(255,232,166,.48)');g.addColorStop(.42,'rgba(240,180,41,.13)');g.addColorStop(1,'rgba(240,180,41,0)');c.fillStyle=g;c.beginPath();c.arc(0,8,92,0,7);c.fill();
    c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=2.4;c.beginPath();c.moveTo(-32,-40);c.quadraticCurveTo(-28,-16,-48,14);c.quadraticCurveTo(0,31,48,14);c.quadraticCurveTo(28,-16,32,-40);c.closePath();c.fill();c.stroke();
    c.fillStyle=C.ye;c.beginPath();c.ellipse(0,14,39,10,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.52)';c.lineWidth=3;c.beginPath();c.moveTo(-23,-27);c.lineTo(-32,7);c.stroke();
    c.fillStyle='rgba(255,244,208,.9)';c.beginPath();c.arc(0,16,7,0,7);c.fill();c.restore();
  }
  function menuTag(c,x,y,s,rot,col,t,ph=0){
    c.save();c.translate(x,y+Math.sin(t*.45+ph)*1.2);c.rotate(rot);c.scale(s,s);
    c.strokeStyle='rgba(31,42,48,.48)';c.lineWidth=2;c.beginPath();c.moveTo(0,-38);c.lineTo(0,-13);c.stroke();
    c.fillStyle=col;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(-15,-14,30,55,4);c.fill();c.stroke();
    c.fillStyle='rgba(31,42,48,.58)';for(let i=0;i<4;i++)c.fillRect(-8,-4+i*9,16-(i%2)*4,2.4);c.fillStyle=C.ink;c.beginPath();c.arc(0,-8,2.2,0,7);c.fill();c.restore();
  }
  function chopsticks(c,x,y,s,rot){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.lineCap='round';
    for(let i=0;i<2;i++){c.strokeStyle=C.ink;c.lineWidth=6;c.beginPath();c.moveTo(-52,2+i*9);c.lineTo(54,-1+i*9);c.stroke();c.strokeStyle=i?C.ye:'#d79e60';c.lineWidth=2.5;c.beginPath();c.moveTo(-50,2+i*9);c.lineTo(53,-1+i*9);c.stroke()}
    c.fillStyle=C.ink;c.beginPath();c.roundRect(-9,18,18,8,3);c.fill();c.restore();
  }
  function teaCup(c,x,y,s,t,ph=0){
    c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(31,42,48,.16)';c.beginPath();c.ellipse(4,23,28,8,0,0,7);c.fill();
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.moveTo(-19,-9);c.quadraticCurveTo(-17,17,0,21);c.quadraticCurveTo(17,17,19,-9);c.closePath();c.fill();c.stroke();c.fillStyle=C.te;c.beginPath();c.ellipse(0,-9,19,6,0,0,7);c.fill();c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2.2;c.beginPath();c.moveTo(-10,-3);c.lineTo(-8,10);c.stroke();steam(c,0,-16,.22,t,ph);c.restore();
  }
  function fish(c,w,h,t){
    c.save();c.fillStyle='rgba(31,42,48,.14)';c.beginPath();c.ellipse(660,500,560,32,0,0,7);c.fill();
    c.fillStyle=C.sl;c.strokeStyle=C.ink;c.lineWidth=2.5;c.beginPath();c.roundRect(48,206,1184,322,34);c.fill();c.stroke();
    c.strokeStyle='rgba(255,255,255,.46)';c.lineWidth=2;c.beginPath();c.moveTo(80,222);c.lineTo(1180,222);c.stroke();
    // fins go behind the body
    c.save();c.fillStyle=C.te;c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.moveTo(500,246);c.quadraticCurveTo(590,170,748,236);c.quadraticCurveTo(642,268,548,267);c.closePath();c.fill();c.stroke();c.restore();
    c.save();c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.moveTo(470,374);c.quadraticCurveTo(577,475,700,412);c.quadraticCurveTo(598,388,556,344);c.closePath();c.fill();c.stroke();c.restore();
    const trace=()=>{c.beginPath();c.moveTo(92,358);c.bezierCurveTo(176,268,360,232,548,242);c.bezierCurveTo(748,250,938,302,1080,330);c.bezierCurveTo(1112,302,1164,264,1222,244);c.bezierCurveTo(1200,304,1172,334,1158,358);c.bezierCurveTo(1190,390,1218,440,1248,492);c.bezierCurveTo(1168,470,1110,420,1080,390);c.bezierCurveTo(902,478,668,516,468,500);c.bezierCurveTo(300,486,170,428,92,358);c.closePath()};
    trace();c.fillStyle=C.or;c.fill();
    c.save();trace();c.clip();
    const bx=[92,290,470,650,830,1010,1248],bc=['#f2c2b2','#f5ad98','#ea8060','#e4572e','#c94828','#9f3523'];for(let i=0;i<6;i++){c.fillStyle=bc[i];c.fillRect(bx[i],210,bx[i+1]-bx[i],310)}
    c.strokeStyle='rgba(255,238,224,.28)';c.lineWidth=1.2;for(let k=0;k<19;k++){c.beginPath();c.moveTo(110,275+k*11);c.bezierCurveTo(430,245+k*12,850,305+k*10,1200,385+k*5);c.stroke()}
    c.strokeStyle='rgba(255,244,236,.9)';c.lineWidth=5;for(let i=1;i<6;i++){c.beginPath();c.moveTo(bx[i],228);c.bezierCurveTo(bx[i]+8,320,bx[i]-7,420,bx[i]+4,510);c.stroke();c.strokeStyle='rgba(31,42,48,.28)';c.lineWidth=1.2;c.strokeStyle='rgba(255,244,236,.9)';c.lineWidth=5}
    c.restore();
    trace();c.strokeStyle=C.ink;c.lineWidth=3.2;c.stroke();
    // scale arcs and a soft lateral line give the large fish a readable body surface.
    c.save();trace();c.clip();c.strokeStyle='rgba(255,244,236,.22)';c.lineWidth=1;for(let row=0;row<10;row++)for(let col=0;col<22;col++){const x=116+col*49+(row%2)*20,y=264+row*22+Math.sin(col*.42)*9;c.beginPath();c.arc(x,y,12,3.5,5.7);c.stroke()}c.strokeStyle='rgba(31,42,48,.24)';c.lineWidth=2;c.beginPath();c.moveTo(280,354);c.bezierCurveTo(520,342,820,365,1160,360);c.stroke();c.restore();
    // fin rays and tail ribs turn the silhouette into a proper fish.
    c.save();c.strokeStyle='rgba(31,42,48,.34)';c.lineWidth=1.5;for(let i=0;i<12;i++){const x=544+i*14;c.beginPath();c.moveTo(x,255-(i%3)*3);c.lineTo(x-18+i*3,238-(i%4)*2);c.stroke()}for(let i=0;i<9;i++){const x=1126+i*10;c.beginPath();c.moveTo(x,322+i*4);c.lineTo(1204+i*3,260+i*13);c.stroke()}c.restore();
    c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.arc(180,344,12,0,7);c.fill();c.stroke();c.fillStyle=C.ink;c.beginPath();c.arc(183,344,5.2,0,7);c.fill();c.fillStyle=C.bg;c.beginPath();c.arc(181,342,1.6,0,7);c.fill();
    c.strokeStyle='rgba(31,42,48,.55)';c.lineWidth=2;c.beginPath();c.moveTo(242,296);c.quadraticCurveTo(208,352,244,410);c.stroke();
    c.setLineDash([9,8]);c.strokeStyle='rgba(31,42,48,.24)';c.lineWidth=1.5;c.beginPath();c.moveTo(278,356);c.bezierCurveTo(560,320,900,348,1150,358);c.stroke();c.setLineDash([]);
    c.restore();
  }
  function shop(c,x,y,s,t){
    c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(31,42,48,.16)';c.beginPath();c.ellipse(8,250,145,24,0,0,7);c.fill();
    c.fillStyle='#eadbc6';c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.moveTo(-122,236);c.lineTo(-118,-22);c.lineTo(126,-22);c.lineTo(132,236);c.closePath();c.fill();c.stroke();
    c.fillStyle=C.ink;c.beginPath();c.moveTo(-145,-22);c.lineTo(0,-106);c.lineTo(148,-22);c.closePath();c.fill();c.stroke();
    for(let i=0;i<8;i++){c.fillStyle=i%2?C.or:C.ye;c.beginPath();c.moveTo(-118+i*30,4);c.lineTo(-88+i*30,4);c.lineTo(-82+i*30,42);c.lineTo(-112+i*30,42);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke()}
    c.fillStyle=C.ink;c.fillRect(-74,82,109,154);c.strokeRect(-74,82,109,154);c.fillStyle=C.ye;c.fillRect(-60,96,81,64);for(let k=0;k<3;k++){c.fillStyle=C.bg;c.fillRect(-62+k*26,86,24,76);c.strokeStyle=C.ink;c.lineWidth=1.5;c.strokeRect(-62+k*26,86,24,76)}
    c.fillStyle=C.te;c.beginPath();c.arc(94,128,27,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();c.fillStyle=C.ye;c.beginPath();c.arc(94,128,18,0,7);c.fill();steam(c,95,80,.85,t,.8);
    for(let k=0;k<3;k++){c.fillStyle=C.or;c.beginPath();c.arc(-120+k*116,-24,9,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke()}
    c.restore();
  }
  const scene={
    1(c,w,h,t){
      base(c,w,h,t);
      // deep room: shoji panels, hanging tags and two lamps frame the loop without touching the title.
      for(let i=0;i<8;i++)menuTag(c,610+i*79,80+(i%2)*12,.72,Math.sin(i*1.7)*.08,i%3===0?C.or:(i%3===1?C.ye:C.te),t,i*.3);
      lamp(c,574,162,.55,t,.4);lamp(c,1190,162,.55,t,1.1);
      const fn=u=>[884+Math.cos(u*6.2831853)*268,360+Math.sin(u*6.2831853)*172];belt(c,fn,true,38,t);
      chef(c,930,386,.68,t);
      for(let i=0;i<6;i++){const u=(t*.032+i/6)%1,p=fn(u),q=fn((u+.006)%1),ang=Math.atan2(q[1]-p[1],q[0]-p[0]),pi=PL[i%5];plate(c,p[0],p[1],.63,pi.rim,pi.kind,ang*.18,t,i*1.2)}
      steam(c,1010,474,.72,t,.8);steam(c,694,300,.56,t,1.6);
      // near counter: condiment bottles, ingredient trays, chopstick rest and cups.
      teaCup(c,1210,555,.72,t,.4);chopsticks(c,1010,622,.68,-.08);
      for(let i=0;i<5;i++){const x=1094+i*35,y=482+(i%2)*5;c.fillStyle=i%2?C.ink:(i===1?C.or:C.ye);c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(x,y,25,45,7);c.fill();c.stroke();c.fillStyle=C.bg;c.fillRect(x+5,y+17,15,17);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(x+8,y+5,4,28)}
    },
    2(c,w,h,t){
      base(c,w,h,t);
      // back shelf, eight tags and jars make the five price plates read as one menu wall.
      for(let i=0;i<8;i++)menuTag(c,596+i*78,94+(i%3)*8,.74,Math.sin(i*1.4)*.07,i%3===0?C.ye:(i%3===1?C.or:C.te),t,i*.2);
      lamp(c,548,154,.46,t,.3);lamp(c,1220,154,.46,t,1);
      jarShelf(c,558,238,18,36,30,t);
      belt(c,u=>[u*1280,416],false,34,t);
      for(let i=0;i<5;i++){const p=PL[i],x=140+i*250+Math.sin(t*.62+i)*7;plate(c,x,366+Math.sin(t*.5+i)*4,1.28,p.rim,p.kind,Math.sin(t*.34+i)*.018,t,i*.8);if(i%2===0)steam(c,x,302,0.38,t,i)}
      // small dishes under the shelf catch warm highlights.
    },
    3(c,w,h,t){
      base(c,w,h,t);
      // prep wall and active stack support the play control on the right and lower-left.
      lamp(c,1072,154,.58,t,.5);
      jarShelf(c,944,278,8,36,38,t);
      prepBoard(c,930,478,300,142);
      chopsticks(c,1178,590,.62,-.12);
      belt(c,u=>[410+u*850,315+Math.sin(u*6.2831853)*58],false,64,t);
      for(let i=0;i<5;i++){const u=(t*.11+i*.2)%1,p=[410+u*850,315+Math.sin(u*6.2831853)*58];plate(c,p[0],p[1],1.18,PL[i%5].rim,PL[i%5].kind,0,t,i)}
      plateRack(c,468,612,K.stack,.88,t);steam(c,468,402,.46,t,.7);
      teaCup(c,286,594,.68,t,.6);chopsticks(c,520,625,.58,-.16);
      c.save();c.fillStyle='rgba(31,42,48,.12)';c.beginPath();c.ellipse(414,617,92,19,0,0,7);c.fill();c.restore();
      for(let i=0;i<10;i++){const x=934+((i*47)%270),y=490+((i*31)%115);c.fillStyle='rgba(255,255,255,.34)';c.beginPath();c.ellipse(x,y,2.5,1.1,0,0,7);c.fill()}
    },
    4(c,w,h,t){
      base(c,w,h,t);
      // market room behind the whole fish: lamps, tags, cold-case glass and hanging scale.
      lamp(c,1216,164,.5,t,.6);menuTag(c,596,94,.75,-.06,C.te,t,.1);menuTag(c,650,88,.7,.06,C.ye,t,.5);
      c.fillStyle='rgba(201,214,223,.32)';c.fillRect(560,118,650,112);c.strokeStyle='rgba(31,42,48,.28)';c.lineWidth=3;c.strokeRect(560,118,650,112);
      c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=4;c.beginPath();c.moveTo(580,136);c.lineTo(840,136);c.stroke();
      fish(c,w,h,t);
      // cut planes are shadows, not thin guides; they make the six parts physically separable.
      for(let i=1;i<6;i++){const x=[92,290,470,650,830,1010][i];c.fillStyle='rgba(31,42,48,.16)';c.fillRect(x-4,238,8,250);c.fillStyle='rgba(255,244,236,.74)';c.fillRect(x+4,238,4,250)}
      // thirty ice pieces sit around the fish edges, inside the tray.
      for(let i=0;i<20;i++){const x=72+(i*173)%1130,y=i%2?205+(i%3)*5:512-(i%3)*4,w=10+(i%4)*3,h=5+(i%3)*2;c.fillStyle=i%3?'rgba(232,246,249,.9)':'rgba(143,183,201,.86)';c.strokeStyle='rgba(31,42,48,.34)';c.lineWidth=1;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w*.2,y-h);c.lineTo(x+w,y-h*.3);c.lineTo(x+w*.7,y+h);c.lineTo(x-w*.4,y+h*.8);c.closePath();c.fill();c.stroke()}
      belt(c,u=>[u*1280,606],false,18,t);belt(c,u=>[u*1280,632],false,18,t);
      for(let i=0;i<6;i++){const x=((t*.08+i/6)%1)*1280;plate(c,x,600,.32,[C.sl,C.ye,C.or,C.te][i%4],PL[i%5].kind,0,t,i)}
      for(let i=0;i<4;i++){const x=((t*.05+i/4+.2)%1)*1280;c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.roundRect(x-28,624,56,16,4);c.fill();c.stroke()}
    },
    5(c,w,h,t){
      base(c,w,h,t);
      // three prep stations sit between a lamp-lit shelf and the elliptical belt.
      lamp(c,356,154,.5,t,.2);lamp(c,1226,154,.5,t,1.1);
      jarShelf(c,44,410,16,73,14,t);
      for(const [x,label] of [[230,'63'],[640,'22'],[1050,'31']]){c.save();c.translate(x,390);c.fillStyle=C.bg;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.arc(0,0,20,0,7);c.fill();c.stroke();c.strokeStyle=C.or;c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(+label*.05-1)*12,Math.sin(+label*.05-1)*12);c.stroke();c.fillStyle=C.ink;c.beginPath();c.arc(0,0,3,0,7);c.fill();c.restore()}
      belt(c,u=>[640+Math.cos(u*6.2831853)*510,515+Math.sin(u*6.2831853)*105],true,28,t);
      for(const x of [230,640,1050])prepBoard(c,x-140,430,280,68);
      bowl(c,230,448,1.12,t);bottle(c,640,452,1.12,t);hand(c,1020,485,.9,t);
      // rice grains on the board and folded towels at the outer stations.
      for(let i=0;i<18;i++){const x=184+(i*53)%88,y=468+(i*13)%22;c.fillStyle='rgba(255,255,255,.86)';c.beginPath();c.ellipse(x,y,3.5,1.5,i*.7,0,7);c.fill()}
      c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=1.6;c.beginPath();c.roundRect(1068,438,54,17,5);c.fill();c.stroke();c.fillStyle=C.bg;c.fillRect(1074,441,42,3);
      chopsticks(c,760,612,.62,-.05);teaCup(c,1148,592,.68,t,.9);
      for(let i=0;i<4;i++){const u=(t*.06+i*.25)%1,p=[640+Math.cos(u*6.2831853)*510,515+Math.sin(u*6.2831853)*105];plate(c,p[0],p[1],.33,PL[i+1].rim,PL[i+1].kind,0,t,i)}
    },
    6(c,w,h,t){
      base(c,w,h,t);
      // the dining room is behind the stacks: a long shelf, tags, lamps and five table lights.
      jarShelf(c,476,404,10,72,14,t);
      for(let i=0;i<4;i++)menuTag(c,484+i*52,276,.58,Math.sin(i*1.2)*.05,i%2?C.or:C.te,t,i*.4);
      lamp(c,514,318,.42,t,.4);lamp(c,1224,318,.42,t,1);
      belt(c,u=>[70+u*1140,555+Math.sin(u*3.14159)*30],false,30,t);
      const xs=[168,402,636,870,1104];
      for(let i=0;i<5;i++){stack(c,xs[i],518,TABLES[i],.94,t,i===K.table);for(let k=0;k<4;k++){c.fillStyle='rgba(31,42,48,.1)';c.beginPath();c.ellipse(xs[i]-28+k*18,532,13,4,0,0,7);c.fill()}}
      for(let i=0;i<5;i++)steam(c,xs[i]+18,350,.52,t,i*.4);
      // table markers, receipts, cups and chopstick rests occupy the gaps rather than covering stacks.
      for(let i=0;i<5;i++){const x=xs[i],y=548;c.fillStyle=i===K.table?C.or:C.bg;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.arc(x,y,14,0,7);c.fill();c.stroke();c.fillStyle=i===K.table?C.bg:C.ink;c.font='600 14px Prompt,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(i+1),x,y+1)}
      for(const x of [284,518,752,986]){teaCup(c,x,511,.48,t,x*.01);chopsticks(c,x+20,536,.42,-.12)}
    },
    7(c,w,h,t){
      base(c,w,h,t);
      // predawn sky and a working harbour establish depth above the quiet sea.
      const moon=c.createRadialGradient(720,126,2,720,126,62);moon.addColorStop(0,'rgba(255,245,207,.96)');moon.addColorStop(.38,'rgba(240,180,41,.48)');moon.addColorStop(1,'rgba(240,180,41,0)');c.fillStyle=moon;c.beginPath();c.arc(720,126,62,0,7);c.fill();c.fillStyle='#fff6d7';c.beginPath();c.arc(720,126,22,0,7);c.fill();
      for(let i=0;i<8;i++){const x=404+(i*53)%360,y=82+(i*29)%150,s=2+(i%3);c.strokeStyle='rgba(255,248,220,.72)';c.lineWidth=1.4;c.beginPath();c.moveTo(x-s,y);c.lineTo(x+s,y);c.moveTo(x,y-s);c.lineTo(x,y+s);c.stroke()}
      c.fillStyle='#718084';c.beginPath();c.moveTo(410,370);c.lineTo(410,326);c.lineTo(458,326);c.lineTo(458,294);c.lineTo(504,294);c.lineTo(504,338);c.lineTo(552,338);c.lineTo(552,312);c.lineTo(602,312);c.lineTo(602,370);c.closePath();c.fill();
      for(let i=0;i<8;i++){const x=430+i*21,y=326+(i%2)*8;c.fillStyle='rgba(255,220,132,.72)';c.fillRect(x,y,7,10)}
      c.save();c.fillStyle='#d7e4e4';c.beginPath();c.moveTo(0,370);c.bezierCurveTo(180,340,290,360,358,404);c.bezierCurveTo(326,512,246,562,0,566);c.closePath();c.fill();
      for(let i=0;i<11;i++){const y=382+i*14;c.strokeStyle='rgba(91,146,121,'+(.26+rr(i,4)*.22)+')';c.lineWidth=2;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(98,y-10,210,y+11,350-i*9,y-2);c.stroke()}
      for(let i=0;i<5;i++){c.fillStyle='rgba(255,246,213,.24)';c.beginPath();c.ellipse(690-i*8,500+i*6,42-i*5,4,0,0,7);c.fill()}c.restore();
      // fishing boat, dock posts, harbour lamp and stacked crates.
      c.save();c.translate(160,470+Math.sin(t*.5)*2);c.fillStyle=C.ink;c.beginPath();c.moveTo(-64,0);c.quadraticCurveTo(0,36,70,0);c.closePath();c.fill();c.fillStyle=C.sl;c.fillRect(-20,-42,40,38);c.fillStyle=C.or;c.fillRect(-26,-50,52,8);c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.moveTo(0,-50);c.lineTo(0,-78);c.stroke();c.fillStyle=C.ye;c.beginPath();c.moveTo(0,-78);c.lineTo(24,-69);c.lineTo(0,-61);c.closePath();c.fill();c.fillStyle='#f0c7a4';c.beginPath();c.arc(12,-36,7,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(12,-29);c.lineTo(12,-9);c.moveTo(12,-23);c.lineTo(30,-16);c.stroke();c.restore();
      c.fillStyle=C.wood;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(226,447,95,18,3);c.fill();c.stroke();
      for(let i=0;i<5;i++){const x=242+i*20;c.fillStyle=C.ink;c.fillRect(x,466,5,46);c.fillStyle=C.or;c.fillRect(x-2,459,9,8)}
      lamp(c,418,392,.44,t,.2);
      const route=u=>{const x=254+u*735,y=455-Math.sin(u*3.14159)*105;return[x,y]};belt(c,route,false,26,t);
      for(let i=0;i<3;i++){const u=(t*.075+i/3)%1,p=route(u);c.save();c.translate(p[0],p[1]-15);c.fillStyle=i===1?C.sl:C.or;c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.roundRect(-27,-15,54,25,4);c.fill();c.stroke();c.fillStyle=C.bg;c.fillRect(-19,-9,38,3);c.restore()}
      for(let i=0;i<2;i++){const x=842+i*66,y=575+i*14;c.fillStyle='#d9bf98';c.strokeStyle=C.ink;c.lineWidth=2.2;c.beginPath();c.roundRect(x,y,58,42-i*5,5);c.fill();c.stroke();c.fillStyle='rgba(31,42,48,.2)';c.fillRect(x+6,y+9,46,3);c.fillRect(x+6,y+21,46,3)}
      c.save();c.translate(640,463);c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.arc(0,0,18,0,7);c.stroke();c.fillStyle=C.bg;c.beginPath();c.arc(0,0,15,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=2.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-10);c.moveTo(0,0);c.lineTo(8,4);c.stroke();c.fillStyle=C.ink;c.beginPath();c.arc(0,0,2,0,7);c.fill();c.restore();
      shop(c,1090,380,1.0,t);
    },
    8(c,w,h,t){
      base(c,w,h,t);
      // the quiet counter is fully set even though the last plate is already leaving.
      lamp(c,1104,154,.72,t,.7);
      for(let i=0;i<5;i++)menuTag(c,760+i*74,86,.68,Math.sin(i*1.3)*.06,i%2?C.ye:C.or,t,i*.3);
      const route=u=>[80+u*1280,624-u*312];belt(c,route,false,34,t);
      // placemat, chopsticks, tea and napkin remain on the counter where the final plate sat.
      c.save();c.translate(1012,520);c.rotate(-.1);c.fillStyle='rgba(91,146,121,.22)';c.strokeStyle='rgba(31,42,48,.28)';c.lineWidth=2;c.beginPath();c.roundRect(-112,-56,224,112,9);c.fill();c.stroke();for(let i=0;i<6;i++){c.strokeStyle='rgba(247,244,238,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-100,-42+i*8);c.lineTo(100,-42+i*8);c.stroke()}c.restore();
      teaCup(c,1180,548,.78,t,.3);chopsticks(c,1028,594,.78,-.12);
      c.save();c.translate(1112,482);c.rotate(.12);c.fillStyle=C.bg;c.strokeStyle='rgba(31,42,48,.28)';c.lineWidth=1.5;c.beginPath();c.moveTo(-27,-25);c.lineTo(28,-25);c.lineTo(24,24);c.lineTo(-24,24);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(228,87,46,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-19,17);c.lineTo(19,17);c.stroke();c.restore();
      const u=(t*.032+.78)%1,p=route(u),q=route(Math.min(1,u+.004)),ang=Math.atan2(q[1]-p[1],q[0]-p[0]);plate(c,p[0],p[1],1.45,C.ink,'nigiri',ang*.15,t,.8);steam(c,p[0]-18,p[1]-64,.56,t,1.1);
      c.save();c.fillStyle='rgba(31,42,48,.1)';c.beginPath();c.ellipse(p[0]+24,p[1]+35,110,22,ang,0,7);c.fill();c.restore();
      for(let i=0;i<8;i++){const x=876+i*39,y=646-(i%3)*5;c.fillStyle='rgba(31,42,48,.08)';c.beginPath();c.ellipse(x,y,17,5,0,0,7);c.fill()}
    },
  };
  live.canvas('.kt-sheet',function(c,w,h,t){const n=+c.canvas.dataset.scene;c.lineCap='round';c.lineJoin='round';scene[n](c,w,h,t)},{rest:4,fit:true});
  const $=i=>document.getElementById(i),redraw=n=>{const c=document.querySelector('.kt-sheet[data-scene="'+n+'"]');if(c&&c.redraw)c.redraw()};
  function metrics(){ $('ktStack').textContent=K.stack+' ใบ';$('ktBill').textContent=K.bill.toLocaleString('en-US');$('ktEnergy').textContent=K.energy.toLocaleString('en-US');$('ktSave').textContent=K.saving.toLocaleString('en-US') }
  let first=true;
  live.pick('#ktPlates',i=>{if(first){first=false;return}const idx=[0,2,4][i],p=PL[idx];K.stack=Math.min(99,K.stack+1);K.bill+=p.price;K.energy+=p.energy;K.saving+=p.saving;metrics();const c=document.querySelector('.kt-sheet[data-scene="3"]');if(c&&c.redraw)c.redraw();live.say('เพิ่มจาน '+p.price+' เครดิต ยอดรวม '+K.bill+' เครดิต')},0);
  function table(i){K.table=i;const v=TABLES[i];$('ktTableName').textContent='โต๊ะ '+(i+1)+' · '+v+' จาน';const d=v-MED;$('ktTableNote').textContent=d>0?'มากกว่าค่ากลางของคืนนี้ '+d+' จาน':d<0?'น้อยกว่าค่ากลางของคืนนี้ '+Math.abs(d)+' จาน':'เท่ากับค่ากลางของคืนนี้';if(live.still())redraw(6);const c=document.querySelector('.kt-sheet[data-scene="6"]');if(c&&c.redraw)c.redraw()}
  live.pick('#ktTables',table,2);
  metrics();live.say('สายพานซูชิพร้อมแล้ว');
}
`,
};
