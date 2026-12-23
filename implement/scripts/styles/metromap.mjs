// Metro Network — drawing plan (all coordinates in 1280×720 stage; content stage 660px)
// Ground/light: white paper; pale cool-grey city blocks; north-west key light and south-east contact shadows.
// 1 Network atlas: 64 named stations (16 each on red/blue/green/orange), river 54px, 3 zones, 600×430 chamfered
//   interchange 0/45/90 carrying the title; four 18px trunk lines, 120px trains, ring transfer dots; all move.
// 2 Red line: only the red line, 40px wide, two 0° runs and one true 45° climb, 8 named stations with 20px names
//   rotated 45°, five 54px milestone figures; 150px train slides with sleeping shadow; neutral district paper.
// 3 Route finder: left calm 0..440 for 6 transparent station buttons and three 40px readings; right 800×520 network
//   at 10px muted with selected 30px route, 18px station rings, 130px train moving over the chosen polyline.
// 4 Interchange: 500px diameter transfer ring at (770,345), four 34px full-bleed lines at 0/45/90, 44px gate nodes,
//   moving 10px transfer beads, ring shadow, 4 plain-text dependency labels outside and away from line crossings.
// 5 Construction: dashed 42px future extension entering at 45°, exposed 160px steel deck, eight track ties, gantry,
//   six work lamps with 80px glow, four barriers and 100px work trolley; left 430px calm for six-week facts.
// 6 Station plan: axonometric 660×220 slab, two platforms, two 34px track beds, 8-step stairs (3), 7 roof ribs,
//   8 columns, 24 passengers, four exits and 140px four-car train; selected exit path lights orange.
// 7 Headway: four 34px full-width lines at y=250/350/450/550; car spacing 160/256/320/384px, 112–140px cars
//   sliding with lit windows; labels occupy the 62px white gaps above each line, no cards or overlays.
// 8 Terminus: four 34px lines run into four 56px bumpers at x=1090, y=414/490/566/642; 528px four-car train decelerates;
//   station hall, canopy ribs, platforms, clock, signals, stairs and shadow; title sits in clean upper-left air.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "metromap", S = `[data-style="${id}"]`, N = 8;
const BG = "#ffffff", INK = "#111827", RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", ORANGE = "#f59e0b";
const BRAND = "NORTHLINE PROJECT";
const mark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm14 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-1.4 1.4L8.4 6.4 6.9 7.9l9.2 10 1.4-1.5Z"/></svg>`;
const s = (n, section, body, kicker = "") => slide({
  cls: `mm s${n}`, mark, brand: BRAND, section, kicker, n, total: N,
  foot: "NORTHLINE PROJECT · โครงการสมมติ · ตัวเลขเพื่อสาธิต",
  back: `<canvas class="mm-scene" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

const minCss = src => { let o = "", q = "", i = 0, p = false; const d = c => !c || "{};,".includes(c); while (i < src.length) { const c = src[i], n = src[i + 1]; if (q) { o += c; if (c === "\\" && i + 1 < src.length) o += src[++i]; else if (c === q) q = ""; i++; continue; } if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; } if (c === '"' || c === "'") { if (p && !d(o[o.length - 1])) o += " "; p = false; q = c; o += c; i++; continue; } if (/\s/.test(c)) { p = true; i++; continue; } if (p) { if (!d(o[o.length - 1]) && !d(c)) o += " "; p = false; } o += c; i++; } return o.trim(); };
const minJs = src => { let o = "", q = "", i = 0, p = false; const w = c => !!c && /[A-Za-z0-9_$\u0080-\uffff]/.test(c); const rs = () => { const t = o.trimEnd(), c = t[t.length - 1] || ""; if (!t || "=(:,[!&|?{};".includes(c)) return true; return /(?:^|[^A-Za-z0-9_$])(?:return|throw|case|delete|void|typeof|yield|await|new|in|of|instanceof)$/.test(t); }; while (i < src.length) { const c = src[i], n = src[i + 1]; if (q) { o += c; if (c === "\\" && i + 1 < src.length) o += src[++i]; else if (c === q) q = ""; i++; continue; } if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; } if (c === "/" && n === "/") { i += 2; while (i < src.length && src[i] !== "\n" && src[i] !== "\r") i++; continue; } if (c === '"' || c === "'" || c === "`") { if (p && (w(o[o.length - 1]) || /(?:return|throw|case|yield|await)$/.test(o))) o += " "; p = false; q = c; o += c; i++; continue; } if (c === "/" && rs()) { if (p && (w(o[o.length - 1]) || /(?:return|throw|case|yield|await)$/.test(o))) o += " "; p = false; o += c; i++; let cl = false; while (i < src.length) { const x = src[i]; o += x; if (x === "\\" && i + 1 < src.length) { o += src[++i]; i++; continue; } if (x === "[") cl = true; else if (x === "]") cl = false; else if (x === "/" && !cl) { i++; while (i < src.length && /[a-z]/i.test(src[i])) o += src[i++]; break; } i++; } continue; } if (/\s/.test(c)) { p = true; i++; continue; } if (p) { if (w(o[o.length - 1]) && w(c)) o += " "; p = false; } o += c; i++; } return o.trim(); };
const pack = src => `(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;

export default {
  id, name: "Metro Network", category: "project", register: "project", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Overpass:wght@500;700;800&family=Kanit:wght@400;600&display=swap",
  icons: [["train", "fill"]],
  routing: {
    useWhen: "นำเสนอแผนโครงสร้างพื้นฐาน เส้นทางให้บริการ และลำดับงานโครงการที่ผู้ชมต้องเห็นความเชื่อมโยงของทุกเส้นทาง",
    fonts: "Overpass EN · Kanit TH",
    grammar: "เครือข่ายรถไฟฟ้าสี่สีต่อเนื่องเต็มจอ ทุกเส้นอยู่ในแนว 0 45 หรือ 90 องศา แต่ละหน้าซูมเข้าสถานีหรือส่วนก่อสร้าง ผู้ชมเลือกต้นทางปลายทางแล้วเส้นทางสว่างขึ้นพร้อมจำนวนถ่ายโอน เวลา และงบประมาณ",
    avoid: "สไลด์ภาพสินค้า เรื่องเล่าเชิงอารมณ์ และกราฟที่ไม่มีเส้นทางต่อเนื่อง"
  },
  css: minCss(shellCss(id, { a1: BLUE, a2: RED, a3: ORANGE, bg0: BG, bg1: "#f8fafc", ink: INK, muted: "#4b5563", line: "rgba(17,24,39,.18)", soft: "#f1f5f9" }, { display: '"Overpass","Kanit",sans-serif', stage: 660, sans: '"Kanit","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:#fff;color:${INK}}
${S} .mm-scene{position:absolute;inset:0;width:1280px;height:720px;display:block;z-index:0}
html${S}${S} .header{z-index:7;left:48px;top:22px;padding:0;background:none;color:${INK}}
${S} .header .brand{gap:10px}${S} .header .mark{width:30px;height:30px;color:${RED}}
${S} .brand-text strong{font:800 14px/1.35 "Overpass",sans-serif;color:${INK}}
${S} .brand-text span{font:500 14px/1.35 "Kanit",sans-serif;color:#4b5563}
${S} .kicker{font:800 14px/1.35 "Overpass",sans-serif;letter-spacing:.08em;color:${BLUE}}
html${S}${S} .footer{z-index:8;left:0;right:0;bottom:0;width:auto;height:60px;padding:0 40px;background:#fff;color:#4b5563;border-top:1px solid rgba(17,24,39,.14)}
html${S}${S}${S} .slide .footer>span{color:#4b5563!important;background:transparent!important;padding:0!important;border-radius:0!important;font:500 14px/1.35 "Kanit",sans-serif}
${S} .content{z-index:2}${S} .content>*{box-sizing:border-box}
${S} :is(h1,h2,h3){font-family:"Overpass","Kanit",sans-serif;font-weight:800;color:${INK};line-height:1.34;letter-spacing:-.02em;margin:0;max-width:none}
${S} h1{font-size:88px}${S} h2{font-size:48px}
${S} p{font:400 19px/1.55 "Kanit",sans-serif;color:${INK};margin:0}
${S} .mm-k{display:block;margin-bottom:7px;font:800 14px/1.3 "Overpass",sans-serif;letter-spacing:.1em;color:${BLUE}}
${S} .mm-cover{left:420px;top:182px;width:440px;text-align:center}
${S} .mm-cover h1{font-size:86px;line-height:1.34}
${S} .mm-cover p{margin-top:10px;font-size:18px;line-height:1.45}
${S} .s2 .mm-head{left:636px;top:232px;width:590px}
${S} .s2 .mm-head h2{font-size:46px}
${S} .s2 .mm-head p{margin-top:10px;width:540px;font-size:18px}
${S} .mm-ms{position:absolute;top:486px;width:124px;display:flex;flex-direction:column;gap:3px}
${S} .mm-ms b{display:block;font:800 48px/1.04 "Overpass",sans-serif;color:${RED};letter-spacing:-.04em;white-space:nowrap}
${S} .mm-ms span{display:block;font:600 14px/1.32 "Kanit",sans-serif;color:${INK};white-space:nowrap}
${S} .mm-ms small{display:block;font:500 14px/1.32 "Kanit",sans-serif;color:#4b5563;white-space:nowrap}
${S} .mm-m1{left:590px}${S} .mm-m2{left:724px}${S} .mm-m3{left:858px}${S} .mm-m4{left:992px}${S} .mm-m5{left:1126px}
${S} .s3 .mm-picker{left:48px;top:80px;width:390px}
${S} .s3 .mm-picker h2{font-size:46px}
${S} .mm-label{display:block;margin-top:10px;font:600 15px/1.35 "Kanit",sans-serif;color:#374151}
${S} .mm-group{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:4px}
${S} .mm-btn{min-height:50px;padding:0;border:0;background:transparent;color:${INK};font:500 16px/1.25 "Kanit",sans-serif;display:flex;align-items:center;justify-content:flex-start;gap:6px;cursor:pointer;text-align:left}
${S} .mm-btn i{display:block;width:22px;height:22px;flex:0 0 22px;border-radius:50%;border:4px solid var(--c,${BLUE});background:#fff;box-sizing:border-box}
${S} .mm-btn[aria-pressed=true]{font-weight:600;color:${INK}}
${S} .mm-btn[aria-pressed=true] i{background:var(--c,${BLUE})}
${S} :is(.mm-btn,.mm-exit):focus-visible{outline:4px solid ${ORANGE};outline-offset:3px}
${S} .mm-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:16px;border-top:2px solid ${INK};padding-top:10px}
${S} .mm-stats span{display:block;font:500 15px/1.3 "Kanit",sans-serif;color:#4b5563}
${S} .mm-stats b{display:block;white-space:nowrap;font:800 41px/1.12 "Overpass",sans-serif;color:${INK};letter-spacing:-.03em}
${S} .s4 .mm-head{left:48px;top:82px;width:330px}
${S} .s4 .mm-head h2{font-size:46px}
${S} .s4 .mm-note{left:1038px;top:104px;width:190px;text-align:right;font-size:18px;line-height:1.45}
${S} .mm-dep{position:absolute;width:300px}
${S} .mm-dep b{display:flex;align-items:center;gap:8px;font:800 22px/1.35 "Overpass","Kanit",sans-serif;color:${INK}}
${S} .mm-dep i{display:block;width:14px;height:14px;border-radius:50%;background:var(--c)}
${S} .mm-dep span{display:block;margin-top:3px;font:500 17px/1.42 "Kanit",sans-serif;color:#374151}
${S} .mm-dep.red{left:48px;top:244px;--c:${RED}}${S} .mm-dep.blue{left:1038px;top:150px;width:190px;--c:${BLUE}}
${S} .mm-dep.green{left:48px;top:382px;--c:${GREEN}}${S} .mm-dep.orange{left:1038px;top:416px;width:190px;--c:${ORANGE}}
${S} .s5 .mm-head{left:48px;top:82px;width:410px}
${S} .s5 .mm-head h2{font-size:46px}
${S} .s5 .mm-head p{margin-top:12px;width:390px;font-size:18px}
${S} .mm-now{position:absolute;left:48px;top:318px;width:392px;display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid ${INK};padding-top:11px}
${S} .mm-now>div{display:flex;flex-direction:column;gap:5px}
${S} .mm-now b{display:block;font:800 46px/1.15 "Overpass",sans-serif;color:#9a3412;letter-spacing:-.04em;white-space:nowrap}
${S} .mm-now span{display:block;font:500 15px/1.35 "Kanit",sans-serif;color:#374151}
${S} .s5 .mm-note{left:48px;top:448px;width:386px;padding-left:18px;border-left:6px solid ${BLUE};font-size:19px;line-height:1.55}
${S} .s6 .mm-head{left:48px;top:80px;width:336px}
${S} .s6 .mm-head h2{font-size:44px}
${S} .s6 .mm-head p{margin-top:10px;width:326px;font-size:18px}
${S} .mm-exits{position:absolute;inset:0;pointer-events:none}
${S} .mm-exits .mm-exit{pointer-events:auto}
${S} .mm-exit-info{position:absolute;left:48px;top:338px;width:338px}
${S} .mm-exit-info h3{font-size:34px;color:${INK}}
${S} .mm-exit-info p{margin-top:4px;font-size:20px;line-height:1.45}
${S} .s6 .mm-fact{left:48px;top:474px;width:338px;font-size:17px;line-height:1.45;color:#374151}
${S} .mm-exit{position:absolute;width:64px;height:52px;padding:0;border:0;background:transparent;display:grid;place-items:center;cursor:pointer}
${S} .mm-exit span{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:3px solid ${INK};background:#fff;color:${INK};font:800 15px/1 "Overpass",sans-serif}
${S} .mm-exit[aria-pressed=true] span{background:${ORANGE};border-color:${INK};color:${INK};box-shadow:0 0 0 5px rgba(245,158,11,.2)}
${S} .mm-x1{left:410px;top:132px}${S} .mm-x2{left:410px;top:530px}
${S} .mm-x3{right:34px;top:132px}${S} .mm-x4{right:34px;top:530px}
${S} .s7 .mm-head{left:48px;top:88px;width:760px}
${S} .s7 .mm-head h2{font-size:46px}
${S} .s7 .mm-note{position:absolute;right:48px;top:94px;width:386px;text-align:right;font-size:18px;line-height:1.5}
${S} .mm-line{position:absolute;left:48px;width:1184px;height:32px;display:flex;align-items:center;gap:15px;background:none}
${S} .mm-line b{font:800 21px/1.3 "Overpass","Kanit",sans-serif;color:var(--tc)}
${S} .mm-line span{font:500 17px/1.3 "Kanit",sans-serif;color:${INK}}
${S} .mm-l1{top:190px;--c:${RED};--tc:#9f1239}${S} .mm-l2{top:290px;--c:${BLUE};--tc:#1d4ed8}${S} .mm-l3{top:390px;--c:${GREEN};--tc:#166534}${S} .mm-l4{top:490px;--c:${ORANGE};--tc:#9a3412}
${S} .s8 .mm-end{left:64px;top:84px;width:690px}
${S} .s8 .mm-end h1{font-size:88px;line-height:1.34}
${S} .s8 .mm-end p{margin-top:12px;width:640px;font-size:19px;line-height:1.45}
@keyframes mmIn{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none;filter:none}}
@keyframes mmWord{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:${id}In .72s cubic-bezier(.2,.8,.2,1) both}
${S} .slide.active [data-words] .w{animation:mmWord .72s cubic-bezier(.2,.8,.2,1) both}
@media(max-width:720px){
  ${S} .slide{display:grid;grid-template-columns:1fr;padding:0;background:#fff}
  ${S} .mm-scene{position:relative;order:1;width:100%;height:auto;aspect-ratio:16/9}
  html${S}${S}${S} .header{order:0;position:relative;inset:auto;margin:0;width:auto;max-width:none;padding:12px 22px;background:#fff}
  ${S} .content{order:2;position:relative;inset:auto;height:auto;display:flex;flex-direction:column;gap:0}
  ${S} .content>*{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;margin:0!important;padding:14px 22px!important;transform:none!important}
  ${S} .content :is(p,h1,h2,h3){width:auto!important;max-width:none!important;text-align:left!important}
  ${S} .mm-ms{width:auto!important;align-items:flex-start;margin:0 0 12px!important}
  html${S}${S}${S} .footer{order:3;position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;background:#fff}
  ${S} h1{font-size:48px}${S} h2{font-size:34px}
  ${S} .mm-cover{text-align:left}
  ${S} .mm-cover h1{font-size:48px}
  ${S} .mm-ms{padding-top:0!important;padding-bottom:0!important}
  ${S} .mm-ms b{font-size:40px}
  ${S} .mm-group,.mm-stats,.mm-now{grid-template-columns:1fr}
  ${S} .mm-btn{min-height:56px;width:100%}
  ${S} .mm-dep{width:auto!important}
  ${S} .mm-exits{position:relative!important;inset:auto!important;display:flex!important;flex-wrap:wrap!important;pointer-events:auto!important}
  ${S} .mm-exit{position:relative!important;inset:auto!important;width:64px!important;height:56px!important;margin:0 8px!important;display:inline-grid!important;padding:0!important}
  ${S} .mm-line{height:auto;flex-wrap:wrap;gap:6px 15px}
  ${S} .s8 .mm-end p{width:auto}
}
`),
  slides: [
    s(1, "เครือข่ายกลาง", `<div class="mm-cover"><span class="mm-k" data-animate>NORTHLINE / NETWORK</span><h1 data-words>หนึ่งเครือข่าย<br>สี่เส้นทาง</h1><p data-animate>64 สถานี · 3 เขตเมือง · 1 แม่น้ำ<br>ทุกสายผ่านจุดเปลี่ยนกลางจุดเดียวกัน</p></div>`),
    s(2, "สายแดงกับหมุดหมาย", `<div class="mm-head"><span class="mm-k" data-animate>RED LINE / FIVE STOPS</span><h2 data-words>สายแดง 18.4 กม.<br>เปิดครบปีที่ 5</h2><p data-animate>ห้าสถานีหลักทยอยเปิดปีละหนึ่งแห่ง<br>ส่วนต่อขยายเชื่อมฝั่งเหนือเข้ากับใจกลางเมือง</p></div>
      <div class="mm-ms mm-m1" data-animate><b>01</b><span>ท่าเหนือ</span><small>ปีที่ 1</small></div><div class="mm-ms mm-m2" data-animate><b>02</b><span>ตลาดกลาง</span><small>ปีที่ 2</small></div><div class="mm-ms mm-m3" data-animate><b>03</b><span>สี่แยก</span><small>ปีที่ 3</small></div><div class="mm-ms mm-m4" data-animate><b>04</b><span>สวนใต้</span><small>ปีที่ 4</small></div><div class="mm-ms mm-m5" data-animate><b>05</b><span>ปลายฟ้า</span><small>ปีที่ 5</small></div>`),
    s(3, "ค้นหาเส้นทาง", `<div class="mm-picker"><span class="mm-k" data-animate>ROUTE / LIVE NETWORK</span><h2 data-words>ต้นทางนี้<br>ไปปลายทางไหน</h2>
      <span class="mm-label">ต้นทาง</span><div class="mm-group" id="mmStart"><button class="mm-btn" style="--c:${BLUE}" aria-label="ต้นทางท่าเหนือ">ท่าเหนือ</button><button class="mm-btn" style="--c:${BLUE}" aria-label="ต้นทางตลาดกลาง">ตลาดกลาง</button><button class="mm-btn" style="--c:${BLUE}" aria-label="ต้นทางสี่แยก">สี่แยก</button></div>
      <span class="mm-label">ปลายทาง</span><div class="mm-group" id="mmEnd"><button class="mm-btn" style="--c:${ORANGE}" aria-label="ปลายทางสวนใต้">สวนใต้</button><button class="mm-btn" style="--c:${ORANGE}" aria-label="ปลายทางท่าเรือ">ท่าเรือ</button><button class="mm-btn" style="--c:${ORANGE}" aria-label="ปลายทางโรงงาน">โรงงาน</button></div>
      <div class="mm-stats"><div><span>ถ่ายโอน</span><b id="mmTransfers">1</b></div><div><span>สัปดาห์</span><b id="mmWeeks">3</b></div><div><span>ล้านบาท</span><b id="mmCost">2.5</b></div></div></div>`),
    s(4, "สี่เส้นหนึ่งจุดต่อ", `<div class="mm-head"><span class="mm-k" data-animate>INTERCHANGE / FOUR LINES</span><h2 data-words>สี่เส้นทาง<br>หมุนที่จุดเดียว</h2></div><p class="mm-note" data-animate>ทุกสายเปลี่ยนกันได้ในวงเดียว</p>
      <div class="mm-dep red" data-animate><b><i></i>สายแดง</b><span>งานถนน · เปิดพื้นที่</span></div><div class="mm-dep blue" data-animate><b><i></i>สายน้ำเงิน</b><span>ไฟฟ้า · งานระบบ</span></div><div class="mm-dep green" data-animate><b><i></i>สายเขียว</b><span>ข้อมูล · งานสัญญาณ</span></div><div class="mm-dep orange" data-animate><b><i></i>สายส้ม</b><span>ความปลอดภัย · งานทดสอบ</span></div>`),
    s(5, "ส่วนต่อขยายระหว่างก่อสร้าง", `<div class="mm-head"><span class="mm-k" data-animate>EXTENSION / SIX WEEKS</span><h2 data-words>อีกหกสัปดาห์<br>ทางขาดจะต่อครบ</h2><p data-animate>ส่วนต่อขยายจากสี่แยกไปโรงงานยังขาดแนวเดียว<br>ระหว่างนี้ใช้รถรับส่งหนึ่งจุดต่อรถ</p></div>
      <div class="mm-now" data-animate><div><b>6</b><span>สัปดาห์</span></div><div><b>1</b><span>จุดต่อรถ</span></div><div><b>0</b><span>รถตรง</span></div></div><p class="mm-note" data-animate>เปิดใช้เมื่อแนวรางรับน้ำหนักครบ และทดสอบสัญญาณเสร็จก่อนส่งมอบ</p>`),
    s(6, "ทางออกสถานี", `<div class="mm-head"><span class="mm-k" data-animate>STATION PLAN / FOUR EXITS</span><h2 data-words>สถานีใต้ดิน<br>จากมุมสูง</h2><p data-animate>ชานชาลาสองฝั่ง สี่ทางออก และบันไดสามชุด<br>ทุกทางพาผู้โดยสารขึ้นสู่ถนนคนละด้าน</p></div>
      <div class="mm-exit-info" aria-live="polite"><h3 id="mmExitName">ทางออก A1</h3><p id="mmExitSay">ตลาดกลาง · เดิน 120 เมตร</p></div><p class="mm-fact" data-animate>4 ทางออก · 2 ชานชาลา · 2 คู่ราง</p>
      <div class="mm-exits" id="mmExits"><button class="mm-exit mm-x1" aria-label="ทางออก A1 ตลาดกลาง"><span>A1</span></button><button class="mm-exit mm-x2" aria-label="ทางออก A2 สำนักงาน"><span>A2</span></button><button class="mm-exit mm-x3" aria-label="ทางออก B1 ลานจอด"><span>B1</span></button><button class="mm-exit mm-x4" aria-label="ทางออก B2 ห้องสมุด"><span>B2</span></button></div>`),
    s(7, "ความถี่รถ", `<div class="mm-head"><span class="mm-k" data-animate>HEADWAY / SERVICE</span><h2 data-words>ระยะห่างรถบอกจังหวะบริการ</h2></div><p class="mm-note" data-animate>สี่สายยิงขบวนถี่ต่างกันตามจำนวนผู้โดยสาร ช่องว่างบนเส้นคือเวลาที่ต้องรอคันถัดไป</p>
      <div class="mm-line mm-l1" data-animate><b>สายแดง</b><span>ทุก 5 นาที</span></div><div class="mm-line mm-l2" data-animate><b>สายน้ำเงิน</b><span>ทุก 8 นาที</span></div><div class="mm-line mm-l3" data-animate><b>สายเขียว</b><span>ทุก 10 นาที</span></div><div class="mm-line mm-l4" data-animate><b>สายส้ม</b><span>ทุก 12 นาที</span></div>`),
    s(8, "ปลายทาง", `<div class="mm-end"><span class="mm-k" data-animate>END OF LINE</span><h1 data-words>ทุกเส้นทาง<br>ลงจบที่ปลายทาง</h1><p data-animate>64 สถานี สี่สาย เชื่อมถึงกันด้วยการเปลี่ยนขบวนครั้งเดียว</p></div>`),
  ].join("\n"),
  script: pack(minJs(liveJs + String.raw`
{
  const TAU=Math.PI*2, RED="#e11d48", BLUE="#2563eb", GREEN="#16a34a", ORANGE="#f59e0b", INK="#111827";
  const $=i=>document.getElementById(i);
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,k)=>a+(b-a)*k;
  const hash=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
  const rgb=(r,g,b,a=1)=>"rgba("+r+","+g+","+b+","+a+")";
  const point=(p)=>p[0].toFixed(1)+","+p[1].toFixed(1);
  function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function poly(c,pts,fill,stroke,lw=1){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin="round";c.stroke()}}
  function circle(c,x,y,r,fill,stroke,lw=1){if(!(r>0))return;c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
  function glow(c,x,y,r,col,a=.35){if(!(r>0))return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.35,col.replace(/[\d.]+\)$/,(a*.62).toFixed(3)+")"));g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  function label(c,txt,x,y,size,col="rgba(17,24,39,.72)",align="center",ang=0,halo=true){c.save();c.translate(x,y);c.rotate(ang);c.font="500 "+size+"px Overpass, sans-serif";c.textAlign=align;c.textBaseline="middle";if(halo){c.strokeStyle="rgba(255,255,255,.96)";c.lineWidth=Math.max(3,size*.38);c.lineJoin="round";c.strokeText(txt,0,0)}c.fillStyle=col;c.fillText(txt,0,0);c.restore()}
  function paper(c,t){
    const g=c.createLinearGradient(0,0,1280,720);g.addColorStop(0,"#ffffff");g.addColorStop(.55,"#fff");g.addColorStop(1,"#f7f9fb");c.fillStyle=g;c.fillRect(0,0,1280,720);
    for(let i=0;i<44;i++){
      const x=(i*211+37)%1240, y=(i*97+23)%640, w=34+(i*37)%88, h=22+(i*29)%62;
      const a=.018+hash(i,4)*.022;c.fillStyle="rgba(17,24,39,"+a+")";c.fillRect(x,y,w,h);
      c.strokeStyle="rgba(37,99,235,"+(.04+hash(i,7)*.04)+")";c.lineWidth=1;c.strokeRect(x+.5,y+.5,w,h);
    }
    c.strokeStyle="rgba(17,24,39,.025)";c.lineWidth=1;
    for(let x=70;x<1280;x+=96){c.beginPath();c.moveTo(x,0);c.lineTo(x-20+hash(x,2)*36,720);c.stroke()}
    for(let y=58;y<720;y+=82){c.beginPath();c.moveTo(0,y);c.lineTo(1280,y+12+hash(y,3)*20);c.stroke()}
  }
  function zone(c,pts,fill,name,x,y){
    poly(c,pts,fill,null);
    c.save();c.globalAlpha=.22;c.fillStyle=INK;c.font="600 15px Overpass, sans-serif";c.textAlign="left";c.fillText(name,x,y);c.restore();
    for(let i=0;i<8;i++){const yy=y+14+i*8,xx=x+(i%3)*18;c.strokeStyle="rgba(17,24,39,.06)";c.lineWidth=1;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+30,yy);c.stroke()}
  }
  function river(c,t,x,alpha=.15){
    c.save();
    const path=()=>{c.beginPath();c.moveTo(x-30,-30);c.bezierCurveTo(x+80,120,x-54,250,x+28,370);c.bezierCurveTo(x+92,470,x+8,570,x+58,750);c.lineTo(x+112,750);c.bezierCurveTo(x+58,570,x+152,470,x+84,370);c.bezierCurveTo(x+14,250,x+132,120,x+32,-30);c.closePath()};
    path();c.fillStyle="rgba(37,99,235,"+alpha+")";c.fill();
    c.strokeStyle="rgba(37,99,235,"+(alpha+.11)+")";c.lineWidth=2;c.beginPath();c.moveTo(x-30,-30);c.bezierCurveTo(x+80,120,x-54,250,x+28,370);c.bezierCurveTo(x+92,470,x+8,570,x+58,750);c.stroke();
    c.beginPath();c.moveTo(x+32,-30);c.bezierCurveTo(x+132,120,x+14,250,x+84,370);c.bezierCurveTo(x+152,470,x+58,570,x+112,750);c.stroke();
    for(let i=0;i<13;i++){const yy=42+i*50,off=Math.sin(t*.55+i)*7,xx=x+22+Math.sin(i*2.1)*25+off;c.strokeStyle="rgba(255,255,255,.72)";c.lineWidth=2;c.beginPath();c.moveTo(xx-11,yy);c.quadraticCurveTo(xx,yy-4,xx+13,yy+1);c.stroke()}
    label(c,"RIVER NORTH",x+42,620,15,"rgba(37,99,235,.55)","center",0,true);
    c.restore();
  }
  function rail(c,pts,col,lw,t,opt={}){
    const a=opt.alpha??1, cast=opt.cast??true;
    c.save();c.lineCap=opt.cap||"round";c.lineJoin="round";
    if(cast){c.strokeStyle="rgba(17,24,39,"+(.10*a)+")";c.lineWidth=lw+5;c.beginPath();pts.forEach((p,i)=>{const x=p[0]+5,y=p[1]+7;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
    c.strokeStyle=col;c.globalAlpha=a;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    if(!opt.flat){c.strokeStyle="rgba(255,255,255,"+(.24*a)+")";c.lineWidth=Math.max(2,lw*.11);c.beginPath();pts.forEach((p,i)=>{const x=p[0],y=p[1]-lw*.24;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
    if(opt.dash){c.setLineDash(opt.dash);c.lineDashOffset=opt.offset||0;c.strokeStyle="rgba(255,255,255,.52)";c.lineWidth=opt.inner||4;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
    c.restore();
  }
  function dashesAlong(c,pts,step,fn){
    let total=0;for(let i=1;i<pts.length;i++)total+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    let d=step*.5,k=0;while(d<total){const q=at(pts,d);fn(q.x,q.y,q.a,k++);d+=step}
  }
  function at(pts,d){
    let left=Math.max(0,d),total=0;for(let i=1;i<pts.length;i++)total+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    left=d%Math.max(1,total);if(left<0)left+=total;
    for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(left<=l){const u=left/Math.max(.001,l);return{x:mix(a[0],b[0],u),y:mix(a[1],b[1],u),a:Math.atan2(b[1]-a[1],b[0]-a[0]),len:total}}left-=l}
    const a=pts[pts.length-2],b=pts[pts.length-1];return{x:b[0],y:b[1],a:Math.atan2(b[1]-a[1],b[0]-a[0]),len:total};
  }
  function car(c,x,y,ang,L,H,col,t,lit=1){
    c.save();c.translate(x,y);c.rotate(ang);
    c.fillStyle="rgba(17,24,39,.13)";rr(c,-L/2+5,-H/2+7,L,H,6);c.fill();
    c.fillStyle="#fff";rr(c,-L/2,-H/2,L,H,Math.min(7,H*.24));c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();
    c.fillStyle=col;rr(c,-L/2+2,-H/2+2,L-4,Math.max(4,H*.16),3);c.fill();
    const n=Math.max(3,Math.floor(L/23)), gap=(L-16)/n;
    for(let i=0;i<n;i++){const x0=-L/2+8+i*gap;c.fillStyle=i===0&&lit>.7?"#dbeafe":"#17233b";rr(c,x0,-H/2+Math.max(5,H*.28),gap-4,H*.38,2);c.fill();c.fillStyle="rgba(255,255,255,.28)";c.fillRect(x0+1,-H/2+Math.max(6,H*.28),Math.max(2,gap*.28),2)}
    c.strokeStyle="rgba(17,24,39,.32)";c.lineWidth=1;c.beginPath();c.moveTo(-L/2+9,H/2-4);c.lineTo(L/2-9,H/2-4);c.stroke();
    c.fillStyle="rgba(255,240,162,"+(0.72+0.2*Math.sin(t*2))*lit+")";circle(c,L/2-4,-H*.08,2.2,"#ffd15c");
    c.fillStyle=INK;c.fillRect(-6,-H*.08,12,3);c.fillStyle=col;c.fillRect(-3,-H*.08,6,3);
    c.restore();
  }
  function train(c,x,y,ang,carLen,count,H,col,t,gap=7){
    c.save();const total=count*carLen+(count-1)*gap;let start=-total/2;
    for(let i=0;i<count;i++){const cx=start+carLen/2; c.save();c.translate(x,y);c.rotate(ang);c.translate(cx,0);car(c,0,0,0,carLen,H,col,t,i===count-1?1:.6);c.restore();start+=carLen+gap}
    c.restore();
  }
  const covNames=[
    "NORTHGATE","RIVERMILL","GARDENS","MARKET","CANAL","MILLSIDE","CIVIC","OLD PARK","TOLLGATE","BRIDGE","HARBOR","LIGHT","BEACON","SHIPYARD","EAST QUAY","CUSTOMS",
    "SOUTHGATE","ORCHARD","LIBRARY","MUSEUM","THEATRE","UNION","SCHOOL","CEMETERY","FERRY","WATER","BASIN","LOCK","SUMMIT","TUNNEL","DEPOT","ENDLEIGH",
    "WESTGATE","MEADOW","GROVE","FARMSTEAD","VINEYARD","CHAPEL","BAKERY","ALLEY","MINT","FOUNDRY","SAWMILL","CLAY","TANNERY","BRICKWORKS","MALTHOUSE","WILLOWS",
    "EASTGATE","OAKFIELD","HOLLOW","RIDGE","FOREST","HIGHLAND","CLIFF","SIDING","FREIGHT","JUNCTION","CROSSROADS","TERRACE","HILLTOP","OVERLOOK","SUNRISE","SKYLINE"
  ];
  function coverRing(c,pts,col,lw,offset=0){
    c.save();c.translate(offset,offset);rail(c,pts,col,lw,0,{flat:true,cast:false});c.restore();
  }
  function scene1(c,t){
    paper(c,t);
    zone(c,[[-30,0],[320,0],[286,260],[154,610],[0,660]],"rgba(22,163,74,.035)","WEST BANK",150,214);
    zone(c,[[330,0],[930,0],[940,120],[620,120],[330,138]],"rgba(17,24,39,.022)","CENTRAL",558,34);
    zone(c,[[1010,0],[1310,0],[1310,700],[1020,700],[1080,536],[1040,340]],"rgba(245,158,11,.045)","EAST QUAY",1040,104);
    river(c,t,1060,.13);
    // four river crossings sit below the transit layer: two carrying trunks and two local bridges
    [[92,126],[604,126],[270,82],[480,82]].forEach((b,i)=>{const y=b[0],w=b[1];c.fillStyle="rgba(17,24,39,.11)";rr(c,1008-3+i*3,y-13+6,w,27,4);c.fill();c.fillStyle=i<2?"#f8fafc":"#eef2f6";rr(c,1008+i*3,y-13,w,27,4);c.fill();c.strokeStyle="rgba(17,24,39,.42)";c.lineWidth=2;c.stroke();for(let k=0;k<8;k++){c.strokeStyle="rgba(17,24,39,.16)";c.lineWidth=1;c.beginPath();c.moveTo(1015+k*w/8,y-11);c.lineTo(1015+k*w/8,y+11);c.stroke()}});
    const R={r:[[-30,92],[1310,92]],b:[[-30,604],[1310,604]],g:[[66,-30],[66,750]],o:[[1214,-30],[1214,750]]};
    const cc={r:RED,b:BLUE,g:GREEN,o:ORANGE};
    rail(c,R.r,RED,18,t);rail(c,R.b,BLUE,18,t);rail(c,R.g,GREEN,18,t);rail(c,R.o,ORANGE,18,t);
    for(let i=0;i<16;i++){
      const x=46+i*78, topLab=i%2===0&&x>350, botLab=i%2===1;
      // red stations are above the line; every label is separated from the rail band.
      c.fillStyle="rgba(17,24,39,.12)";rr(c,x-18,87,36,9,3);c.fill();circle(c,x,92,7,"#fff",RED,4);label(c,covNames[i],x,topLab?70:124,14,"rgba(17,24,39,.72)","center",0,true);
      // blue stations sit below the line.
      const bx=46+i*78;c.fillStyle="rgba(17,24,39,.12)";rr(c,bx-18,599,36,9,3);c.fill();circle(c,bx,604,7,"#fff",BLUE,4);label(c,covNames[16+i],bx,botLab?584:628,14,"rgba(17,24,39,.72)","center",0,true);
    }
    for(let i=0;i<16;i++){
      const y=150+i*30;c.fillStyle="rgba(17,24,39,.12)";rr(c,61,y-18,9,36,3);c.fill();circle(c,1214,y,7,"#fff",ORANGE,4);c.fillStyle="rgba(17,24,39,.12)";rr(c,1209,y-18,9,36,3);c.fill();circle(c,66,y,7,"#fff",GREEN,4);label(c,covNames[32+i],88,y,14,"rgba(17,24,39,.72)","left",0,true);
      label(c,covNames[48+i],1192,y,14,"rgba(17,24,39,.72)","right",0,true);
    }
    // four trunk connectors converge on a 0/45/90 chamfered interchange ring
    rail(c,[[640,92],[640,132]],RED,16,t,{cast:false});rail(c,[[640,558],[640,604]],BLUE,16,t,{cast:false});
    rail(c,[[66,345],[340,345]],GREEN,16,t,{cast:false});rail(c,[[940,345],[1214,345]],ORANGE,16,t,{cast:false});
    const ring=[[396,132],[884,132],[940,188],[940,502],[884,558],[396,558],[340,502],[340,188],[396,132]];
    const rc=[[[396,132],[884,132],RED],[[884,132],[940,188],ORANGE],[[940,188],[940,502],ORANGE],[[940,502],[884,558],BLUE],[[884,558],[396,558],BLUE],[[396,558],[340,502],GREEN],[[340,502],[340,188],GREEN],[[340,188],[396,132],RED]];
    c.save();c.translate(6,8);c.strokeStyle="rgba(17,24,39,.13)";c.lineWidth=32;c.lineJoin="round";c.beginPath();ring.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();
    c.strokeStyle="#fff";c.lineWidth=38;c.lineJoin="round";c.beginPath();ring.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    rc.forEach(s=>rail(c,[s[0],s[1]],s[2],27,t,{cast:false,flat:true}));
    for(let i=0;i<24;i++){const q=at(ring,i/24*at(ring,1e9).len);circle(c,q.x,q.y,3.3,i%4===0?"#fff":"rgba(255,255,255,.62)",INK,1)}
    for(let i=0;i<8;i++){
      const q=at(ring,i/8*at(ring,1e9).len),ang=q.a;
      c.save();c.translate(q.x,q.y);c.rotate(ang);c.fillStyle="#fff";rr(c,-10,-3,20,6,3);c.fill();c.strokeStyle="rgba(17,24,39,.42)";c.lineWidth=1;c.stroke();c.restore();
    }
    const orbit=at(ring,1e9).len;
    for(let i=0;i<7;i++){const a=((t*42+i*orbit/7)%orbit+orbit)%orbit,q=at(ring,a);glow(c,q.x,q.y,16,"rgba(37,99,235,1)",.18);circle(c,q.x,q.y,5.5,i%2?"#fff":ORANGE,INK,1.5)}
    car(c,((-170+t*104)%1510),92,0,120,23,RED,t,1);
    car(c,((1450-t*88)%1510),604,0,124,23,BLUE,t,1);
    car(c,66,((900+t*76)%1440)-80,Math.PI/2,122,22,GREEN,t,1);
    car(c,1214,((120-t*82+1600)%1440)-80,-Math.PI/2,116,22,ORANGE,t,1);
  }
  function scene2(c,t){
    paper(c,t);
    zone(c,[[-20,0],[520,0],[470,210],[0,320]],"rgba(22,163,74,.03)","WEST BANK",120,188);
    zone(c,[[590,200],[1310,200],[1310,710],[660,710]],"rgba(37,99,235,.025)","EAST QUAY",1035,626);
    river(c,t,1190,.09);
    for(let i=0;i<14;i++){const x=54+(i*107)%1160,y=36+(i*43)%138,w=38+(i*17)%54,h=18+(i*13)%30;c.fillStyle="rgba(17,24,39,.10)";rr(c,x+3,y+4,w,h,2);c.fill();c.fillStyle="rgba(241,245,249,"+(0.76+hash(i,3)*.16)+")";rr(c,x,y,w,h,2);c.fill();c.strokeStyle="rgba(17,24,39,.12)";c.lineWidth=1;c.stroke();for(let k=0;k<Math.max(2,Math.floor(w/16));k++){c.fillStyle="rgba(37,99,235,.10)";c.fillRect(x+8+k*14,y+6,5,4)}}
    // neutral rail yard study lines only; no second transit colour.
    for(let i=0;i<8;i++){const y=340+i*42;c.strokeStyle="rgba(17,24,39,.055)";c.lineWidth=8;c.beginPath();c.moveTo(640,y);c.lineTo(1280,y-22);c.stroke();c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=2;c.beginPath();c.moveTo(640,y-2);c.lineTo(1280,y-24);c.stroke()}
    const pts=[[-60,510],[220,510],[580,150],[1340,150]],tot=at(pts,1e9).len;
    rail(c,pts,RED,40,t,{dash:[7,34],inner:3,offset:-t*24});
    c.save();c.lineCap="butt";
    dashesAlong(c,pts,66,(x,y,a,i)=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle="rgba(255,255,255,.42)";c.lineWidth=2;c.beginPath();c.moveTo(0,-15);c.lineTo(0,15);c.stroke();c.restore()});
    c.restore();
    const st=[[52,510,"QUAY",true],[220,510,"EXCHANGE",true],[400,330,"CIVIC",false],[580,150,"SOUTH PARK",true],[820,150,"DOCK",true],[1060,150,"BAY",false],[1260,150,"NORTH END",true]];
    st.forEach((s,i)=>{if(s[3]){const rr2=28+3*Math.sin(t*1.2+i);circle(c,s[0],s[1],rr2,"rgba(255,255,255,.02)","rgba(225,29,72,.24)",2)}if(s[3]){c.fillStyle="rgba(17,24,39,.12)";rr(c,s[0]-24,s[1]-4,48,8,3);c.fill()}circle(c,s[0],s[1],s[3]?19:12,"#fff",RED,s[3]?6:4);if(s[3])circle(c,s[0],s[1],5,RED);const cx=Math.max(86,Math.min(1200,s[0]+(s[1]<200?42:42))),cy=s[1]<200?72:Math.max(300,s[1]-62);label(c,s[2],cx,cy,18,INK,"center",-Math.PI/4,true)});
    const q=at(pts,(t*122+80)%tot);car(c,q.x,q.y,q.a,150,34,RED,t,1);
    c.save();c.globalAlpha=.18;c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(745,306);c.lineTo(1100,306);c.stroke();c.restore();
  }
  function baseMap(c,t){paper(c,t);river(c,t,1160,.10);bone(c,t)}
  function bone(c,t){
    rail(c,[[450,270],[1280,270]],RED,12,t,{alpha:.18,flat:true,cast:false});
    rail(c,[[680,70],[680,650]],GREEN,12,t,{alpha:.18,flat:true,cast:false});
    rail(c,[[450,410],[1280,410]],BLUE,12,t,{alpha:.18,flat:true,cast:false});
    rail(c,[[1040,70],[1040,650]],ORANGE,12,t,{alpha:.18,flat:true,cast:false});
    const ticks=[[520,270],[680,270],[800,270],[1040,270],[1160,270],[680,410],[860,410],[1040,410],[680,560],[1040,560]];
    ticks.forEach((p,i)=>{circle(c,p[0],p[1],7,"#fff",i%4===0?BLUE:"rgba(17,24,39,.36)",2.5)});
  }
  const SNODE={A:[520,270,"A",RED],B:[800,270,"B",RED],C:[1160,410,"C",BLUE],D:[680,560,"D",GREEN],E:[860,410,"E",BLUE],F:[1040,560,"F",ORANGE]};
  const ROUTES=[
    {p:[[520,270],[680,270],[680,560]],c:[RED,GREEN]},
    {p:[[520,270],[680,270],[680,410],[860,410]],c:[RED,GREEN,BLUE]},
    {p:[[520,270],[1040,270],[1040,560]],c:[RED,ORANGE]},
    {p:[[800,270],[680,270],[680,560]],c:[RED,GREEN]},
    {p:[[800,270],[680,270],[680,410],[860,410]],c:[RED,GREEN,BLUE]},
    {p:[[800,270],[1040,270],[1040,560]],c:[RED,ORANGE]},
    {p:[[1160,410],[680,410],[680,560]],c:[BLUE,GREEN]},
    {p:[[1160,410],[860,410]],c:[BLUE]},
    {p:[[1160,410],[1040,410],[1040,560]],c:[BLUE,ORANGE]}
  ];
  function scene3(c,t){
    baseMap(c,t);
    // soft city blocks on the right side only; the control column stays clear.
    for(let i=0;i<24;i++){const x=456+(i*67)%760,y=70+(i*83)%520,w=40+(i*19)%72,h=24+(i*31)%52;c.fillStyle="rgba(17,24,39,"+(.022+hash(i,5)*.024)+")";c.fillRect(x,y,w,h)}
    // re-draw the map bone over blocks for crisp priority
    bone(c,t);
    [[540,270],[600,270],[740,270],[880,270],[940,270],[1200,270],[680,190],[680,330],[680,470],[780,410],[940,410],[1100,410],[1060,490],[1060,600]].forEach((p,i)=>{circle(c,p[0],p[1],4.5,"#fff",i%4===0?ORANGE:"rgba(17,24,39,.40)",2)});
    const r=ROUTES[MM.start*3+MM.end];
    rail(c,r.p,"#fff",44,t,{flat:true,cast:true});
    for(let i=1;i<r.p.length;i++)rail(c,[r.p[i-1],r.p[i]],r.c[i-1],30,t,{flat:true,cast:false,dash:[6,34],inner:3,offset:-t*18});
    for(let i=1;i<r.p.length-1;i++){circle(c,r.p[i][0],r.p[i][1],17,"#fff",INK,5);circle(c,r.p[i][0],r.p[i][1],8,r.c[Math.min(i-1,r.c.length-1)])}
    ["A","B","C","D","E","F"].forEach(k=>{const s=SNODE[k];circle(c,s[0],s[1],22,"#fff",s[3],6);label(c,s[2],s[0],s[1]+1,15,INK,"center",0,false)});
    dashesAlong(c,r.p,86,(x,y,a,i)=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle="rgba(255,255,255,.84)";c.lineWidth=3;c.beginPath();c.moveTo(-6,-6);c.lineTo(2,0);c.lineTo(-6,6);c.stroke();c.restore()});
    const q=at(r.p,(t*92+60)%at(r.p,1e9).len);glow(c,q.x,q.y,70,"rgba(245,158,11,1)",.16);car(c,q.x,q.y,q.a,130,30,ORANGE,t,1);
    // faint continues past the selected corridor at the right edge
    c.save();c.setLineDash([2,12]);c.strokeStyle="rgba(17,24,39,.22)";c.lineWidth=2;c.beginPath();c.moveTo(1184,270);c.lineTo(1280,270);c.stroke();c.restore();
  }
  function ringPoint(cx,cy,r,a){return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]}
  function scene4(c,t){
    paper(c,t);
    zone(c,[[0,0],[520,0],[520,720],[0,720]],"rgba(37,99,235,.018)","NORTH BANK",82,605);
    zone(c,[[1030,0],[1280,0],[1280,720],[1010,720]],"rgba(245,158,11,.024)","EAST BANK",1090,86);
    rail(c,[[-30,345],[1310,345]],RED,34,t);
    rail(c,[[770,-30],[770,750]],BLUE,34,t);
    rail(c,[[-130,1245],[1670,-555]],GREEN,34,t);
    rail(c,[[-130,-555],[1670,1245]],ORANGE,34,t);
    const cx=770,cy=345,R=250;
    c.save();c.translate(8,11);circle(c,cx,cy,R+23,"rgba(17,24,39,.16)");c.restore();
    circle(c,cx,cy,R+23,"#fff");
    c.save();c.strokeStyle="#0b1220";c.lineWidth=47;c.beginPath();c.arc(cx,cy,R,0,TAU);c.stroke();c.restore();
    const cs=[RED,BLUE,GREEN,ORANGE];
    for(let q=0;q<4;q++){
      const start=-Math.PI/2+q*Math.PI/2+.06,end=start+Math.PI/2-.12,N=26;
      for(let i=0;i<N;i++){
        const a=start+(end-start)*i/N,b=start+(end-start)*(i+1.04)/N,lit=.56+.44*(.5+.5*Math.cos(a-.9));
        c.strokeStyle=cs[q];c.globalAlpha=.56+.35*lit;c.lineWidth=34+2*Math.sin(i*1.7+q)*.7;c.lineCap="butt";c.beginPath();c.arc(cx,cy,R,a,b);c.stroke();
      }
    }
    c.globalAlpha=1;
    // inner white concourse covers the four lines; they visibly terminate at the transfer ring
    circle(c,cx,cy,196,"#fff","rgba(17,24,39,.2)",2);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+.08,b=a+.18;
      c.strokeStyle="rgba(17,24,39,.10)";c.lineWidth=2;c.beginPath();c.arc(cx,cy,155,a,b);c.stroke();
      c.strokeStyle=i%2?"rgba(37,99,235,.28)":"rgba(17,24,39,.20)";c.lineWidth=7;c.beginPath();c.moveTo(cx+Math.cos(a)*72,cy+Math.sin(a)*72);c.lineTo(cx+Math.cos(a)*165,cy+Math.sin(a)*165);c.stroke();
      const p=ringPoint(cx,cy,181,a);circle(c,p[0],p[1],8,"#fff",cs[i%4],4);
      for(let k=0;k<3;k++){const r=118+k*17,q=ringPoint(cx,cy,r,a+.08);c.strokeStyle=k===0?"rgba(17,24,39,.38)":"rgba(17,24,39,.20)";c.lineWidth=2;c.beginPath();c.moveTo(q[0]-5,q[1]-4);c.lineTo(q[0]+5,q[1]+4);c.stroke()}
    }
    for(let i=0;i<24;i++){const a=i/24*TAU,r=206,p=ringPoint(cx,cy,r,a);c.save();c.translate(p[0],p[1]);c.rotate(a);c.fillStyle=i%2?"#fff":"rgba(17,24,39,.18)";rr(c,-5,-3,10,6,2);c.fill();c.restore()}
    for(let i=0;i<16;i++){const a=i/16*TAU+.15,p=ringPoint(cx,cy,164,a);circle(c,p[0],p[1],2.4,"rgba(245,158,11,.82)")}
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2,ang=[0,Math.PI/2,Math.PI,Math.PI*1.5][i];
      const p=ringPoint(cx,cy,R,ang);circle(c,p[0],p[1],26,"#fff",INK,3);circle(c,p[0],p[1],18,cs[i]);
    }
    // eight gate nodes and engraved tick ring
    for(let i=0;i<32;i++){const a=i/32*TAU,p=ringPoint(cx,cy,R+10,a);circle(c,p[0],p[1],i%4===0?3:1.8,i%4===0?"#fff":"rgba(255,255,255,.55)")}
    for(let i=0;i<12;i++){const a=t*.28+i*TAU/12,p=ringPoint(cx,cy,R,a);glow(c,p[0],p[1],17,"rgba(255,255,255,1)",.18);circle(c,p[0],p[1],5.5,i%2?"#fff":ORANGE,INK,1.4)}
    // trains on the four arms, partly hidden by the ring as they pass behind it
    car(c,((t*86+170)%1260)-10,345,0,96,25,RED,t,1);
    car(c,770,((t*82+20)%1240)-20,Math.PI/2,96,25,BLUE,t,1);
    const gd=Math.hypot(1800,1800);let u=(t*78+500)%gd;let x=-130+u/Math.sqrt(2),y=1245-u/Math.sqrt(2);car(c,x,y,-Math.PI/4,92,24,GREEN,t,1);
    u=(t*76+940)%gd;x=-130+u/Math.sqrt(2);y=-555+u/Math.sqrt(2);car(c,x,y,Math.PI/4,92,24,ORANGE,t,1);
  }
  function scene5(c,t){
    paper(c,t);
    // right-hand construction district, kept out of the left text column
    for(let i=0;i<30;i++){const x=470+(i*73)%760,y=58+(i*89)%540,w=34+(i*23)%74,h=22+(i*17)%50;c.fillStyle="rgba(17,24,39,"+(.028+hash(i,8)*.03)+")";c.fillRect(x,y,w,h)}
    zone(c,[[1230,0],[1310,0],[1310,720],[1130,720]],"rgba(37,99,235,.045)","EAST QUAY",1175,90);
    rail(c,[[500,550],[1310,550]],GREEN,11,t,{alpha:.20,flat:true,cast:false});
    rail(c,[[560,80],[560,650]],BLUE,11,t,{alpha:.18,flat:true,cast:false});
    rail(c,[[1040,80],[1040,650]],ORANGE,11,t,{alpha:.18,flat:true,cast:false});
    // future extension: a wide dashed alignment in two exact directions
    const ext=[[438,610],[818,230],[1320,230]],tot=at(ext,1e9).len;
    rail(c,ext,ORANGE,42,t,{dash:[44,26],inner:4,offset:-t*30});
    dashesAlong(c,ext,72,(x,y,a,i)=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle="rgba(255,255,255,.48)";c.lineWidth=2;c.beginPath();c.moveTo(0,-16);c.lineTo(0,16);c.stroke();c.restore()});
    // exposed steel deck at the break between the two alignments
    const deck=[[818,196],[1042,196],[1082,236],[858,236]];
    c.save();c.translate(8,12);poly(c,deck,"rgba(17,24,39,.16)");c.restore();
    poly(c,deck,"#e5ecf4",INK,3);
    for(let i=0;i<13;i++){const x=834+i*18;c.strokeStyle="rgba(17,24,39,.22)";c.lineWidth=2;c.beginPath();c.moveTo(x,204);c.lineTo(x+24,230);c.stroke()}
    for(let i=0;i<8;i++){const y=203+i*4.6;c.strokeStyle="rgba(37,99,235,.16)";c.lineWidth=1;c.beginPath();c.moveTo(830+i*2,y);c.lineTo(1064+i*2,y-2);c.stroke()}
    for(let i=0;i<22;i++){const x=836+(i*29)%206,y=201+(i%4)*7;circle(c,x,y,2,"rgba(255,255,255,.9)",INK,.8)}
    // gantry and lifted beam
    const gx=916,gy=252,gy2=122;c.save();c.translate(5,8);c.strokeStyle="rgba(17,24,39,.16)";c.lineWidth=13;c.beginPath();c.moveTo(gx-52,gy);c.lineTo(gx-52,gy2);c.lineTo(gx+68,gy2);c.lineTo(gx+68,gy);c.stroke();c.restore();
    rail(c,[[gx-52,gy],[gx-52,gy2]],ORANGE,9,t,{cast:false,flat:true});rail(c,[[gx+68,gy],[gx+68,gy2]],ORANGE,9,t,{cast:false,flat:true});rail(c,[[gx-52,gy2],[gx+68,gy2]],ORANGE,9,t,{cast:false,flat:true});
    for(let i=0;i<10;i++){const xx=gx-36+i*10;c.strokeStyle="rgba(17,24,39,.25)";c.lineWidth=2;c.beginPath();c.moveTo(xx,150);c.lineTo(xx+24,208);c.stroke();c.beginPath();c.moveTo(xx,208);c.lineTo(xx+24,150);c.stroke()}
    const lift=Math.sin(t*.45)*4;c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(gx+18,130);c.lineTo(gx+18,184+lift);c.stroke();rail(c,[[gx+18,184+lift],[gx+18,218+lift]],ORANGE,4,t,{cast:false,flat:true});poly(c,[[gx-58,224+lift],[gx+96,200+lift],[gx+110,214+lift],[gx-44,240+lift]],"#cbd5e1",INK,2);
    // work lamps carry warm practical light over the cold site
    const lamps=[[812,310],[882,170],[968,304],[1070,176],[1188,318],[716,366]];
    lamps.forEach((p,i)=>{glow(c,p[0],p[1],82,"rgba(245,158,11,"+(.28+.1*Math.sin(t*1.8+i))+")",.42);c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(p[0],p[1]+20);c.lineTo(p[0]-10,p[1]+58);c.stroke();circle(c,p[0],p[1],7,ORANGE,INK,2);c.fillStyle="rgba(255,250,220,.85)";circle(c,p[0]-2,p[1]-2,2.4,"#fff8dc")});
    // steel stacks, bracing, concrete blocks and safety cones make the work zone read at distance
    [[1136,456],[1188,506],[1236,438]].forEach((q,k)=>{for(let s=0;s<5;s++){c.fillStyle="rgba(17,24,39,.12)";rr(c,q[0]-34,q[1]+s*7+3,72,5,1);c.fill();c.fillStyle=s%2?"#bfd0e2":"#e2e8f0";rr(c,q[0]-36,q[1]+s*7,70,4,1);c.fill();c.strokeStyle="rgba(17,24,39,.34)";c.lineWidth=.8;c.stroke()}c.fillStyle=ORANGE;c.fillRect(q[0]-38,q[1]-2,6,40);c.fillStyle=INK;c.fillRect(q[0]+30,q[1]-2,6,40)});
    for(let i=0;i<5;i++){const x=gx-60+i*26,y=240+i*4;c.strokeStyle="rgba(17,24,39,.29)";c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+16,y-34);c.stroke();c.beginPath();c.moveTo(x,y-34);c.lineTo(x+16,y);c.stroke()}
    [[796,386],[858,206],[1008,272],[1088,224],[1146,274],[1236,588]].forEach((q,i)=>{c.fillStyle="rgba(17,24,39,.12)";c.beginPath();c.ellipse(q[0]+3,q[1]+7,10,4,0,0,TAU);c.fill();c.fillStyle="#fff";c.beginPath();c.moveTo(q[0]-6,q[1]+6);c.lineTo(q[0],q[1]-10);c.lineTo(q[0]+6,q[1]+6);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.fillStyle=ORANGE;c.fillRect(q[0]-5,q[1],10,3)});
    [[1110,350],[1240,360],[770,424],[1090,584]].forEach((q,i)=>{c.fillStyle="rgba(17,24,39,.15)";rr(c,q[0]-21,q[1]-8,46,22,4);c.fill();c.fillStyle="#e2e8f0";rr(c,q[0]-24,q[1]-12,48,22,4);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.strokeStyle="rgba(17,24,39,.28)";c.beginPath();c.moveTo(q[0]-24,q[1]-4);c.lineTo(q[0]+24,q[1]-4);c.stroke()});
    // barriers, workers, joints and a slow work trolley
    [[806,172,0],[1058,258,0],[760,612,-.8],[1245,224,0]].forEach((b,k)=>{c.save();c.translate(b[0],b[1]);c.rotate(b[2]);c.fillStyle="#fff";rr(c,-30,-10,60,20,4);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();for(let i=0;i<5;i++){c.fillStyle=i%2?ORANGE:INK;c.beginPath();c.moveTo(-24+i*10,-8);c.lineTo(-16+i*10,-8);c.lineTo(-8+i*10,8);c.lineTo(-16+i*10,8);c.closePath();c.fill()}c.restore()});
    for(let i=0;i<6;i++){const x=846+i*37,y=278+(i%3)*34;c.fillStyle="rgba(17,24,39,.18)";c.beginPath();c.ellipse(x+4,y+9,9,4,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(x,y-6);c.lineTo(x,y+6);c.stroke();circle(c,x,y-10,4,ORANGE,INK,1.5);c.strokeStyle=[RED,BLUE,GREEN,ORANGE][i%4];c.lineWidth=2;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.stroke()}
    const q=at(ext,(t*66+60)%tot);car(c,q.x,q.y,q.a,100,24,ORANGE,t,1);
  }
  // Axonometric station-plan helpers.
  const iso=(u,v,z=0)=>[450+u*.95+v*.50,300+u*.40-v*.36-z*1.1];
  function iquad(c,a,b,d,e,fill,stroke,lw=1){poly(c,[a,b,d,e],fill,stroke,lw)}
  function ibox(c,u0,u1,v0,v1,z0,z1,top,front,side,edge=INK){
    const a0=iso(u0,v0,z0),b0=iso(u1,v0,z0),c0=iso(u1,v1,z0),d0=iso(u0,v1,z0);
    const a1=iso(u0,v0,z1),b1=iso(u1,v0,z1),c1=iso(u1,v1,z1),d1=iso(u0,v1,z1);
    iquad(c,d0,c0,c1,d1,side,edge,1);
    iquad(c,a0,b0,b1,a1,front,edge,1);
    iquad(c,a1,b1,c1,d1,top,edge,1.2);
  }
  function iline(c,u0,v0,u1,v1,z,col,lw,dash){
    const a=iso(u0,v0,z),b=iso(u1,v1,z);c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap="round";if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore();
  }
  function isoCar(c,u0,v0,z0,L,W,H,col,t){
    const shade="rgba(17,24,39,.16)";
    // grounded contact shadow
    poly(c,[iso(u0-8,v0-7,z0-17),iso(u0+L+8,v0-7,z0-17),iso(u0+L+8,v0+W+4,z0-17),iso(u0-8,v0+W+4,z0-17)],shade);
    ibox(c,u0,u0+L,v0,v0+W,z0,z0+H,"#fff",col,"rgba(17,24,39,.82)",INK);
    // roof highlight
    iline(c,u0+8,v0+5,u0+L-8,v0+5,z0+H-1,"rgba(255,255,255,.82)",2);
    for(let i=0;i<4;i++){
      const x0=u0+17+i*(L-34)/4,x1=x0+(L-34)/4-8;
      poly(c,[iso(x0,v0-.6,z0+H*.45),iso(x1,v0-.6,z0+H*.45),iso(x1,v0-.6,z0+H*.82),iso(x0,v0-.6,z0+H*.82)],i===0?"#dbeafe":"#17233b",INK,1);
      if(i===0){poly(c,[iso(x0+2,v0-.8,z0+H*.5),iso(x0+7,v0-.8,z0+H*.5),iso(x0+7,v0-.8,z0+H*.78),iso(x0+2,v0-.8,z0+H*.78)],"rgba(255,255,255,.5)")}
    }
    iline(c,u0+L-4,v0+2,u0+L-4,v0+W-2,z0+H*.2,col,4);
    circle(c,iso(u0+L-3,v0+W*.5,z0+H*.32)[0],iso(u0+L-3,v0+W*.5,z0+H*.32)[1],2.2,"#fff4b0",INK,.8);
  }
  function stairs(c,u0,u1,v0,v1,zBase,zTop,steps){
    for(let i=0;i<steps;i++){
      const a=v0+(v1-v0)*i/steps,b=v0+(v1-v0)*(i+1)/steps,z=zBase+(zTop-zBase)*(i+1)/steps;
      ibox(c,u0,u1,a,b,zBase,z,i%2?"#f8fafc":"#e9eef4","#dbe4ee","#c2cedb",INK);
      iline(c,u0+4,a,u0+4,b,z+.8,"rgba(255,255,255,.9)",1);
    }
    iline(c,u0,v0,u0,v1,zTop+3,"rgba(17,24,39,.72)",3);iline(c,u1,v0,u1,v1,zTop+3,"rgba(17,24,39,.72)",3);
    iline(c,u0,v0,u1,v0,zTop+3,"rgba(17,24,39,.45)",2);iline(c,u0,v1,u1,v1,zTop+3,"rgba(17,24,39,.55)",2);
  }
  function portal(c,p,code,sel,t){
    const [x,y]=p;
    c.save();c.translate(x,y);
    if(sel)glow(c,0,0,56,"rgba(245,158,11,1)",.34);
    c.fillStyle="rgba(17,24,39,.16)";c.beginPath();c.ellipse(7,19,20,8,0,0,TAU);c.fill();
    c.fillStyle="rgba(17,24,39,.82)";poly(c,[[-15,8],[-15,-12],[0,-23],[15,-12],[15,8],[0,17]],"rgba(17,24,39,.84)",INK,2);
    c.fillStyle="#fff";poly(c,[[-10,4],[-10,-9],[0,-17],[10,-9],[10,4],[0,10]],"#f8fafc",INK,2);
    circle(c,0,-4,9,sel?ORANGE:"#fff",INK,3);label(c,code,0,-4,11,sel?INK:INK,"center",0,false);
    c.restore();
  }
  function scene6(c,t){
    paper(c,t);
    // pale urban context behind the cutaway station
    for(let i=0;i<24;i++){const x=520+(i*71)%690,y=90+(i*79)%500,w=34+(i*13)%64,h=20+(i*17)%42;c.fillStyle="rgba(17,24,39,"+(.018+hash(i,9)*.018)+")";c.fillRect(x,y,w,h)}
    // contact shadow and station box base
    poly(c,[iso(-16,13,-24),iso(682,13,-24),iso(682,256,-24),iso(-16,256,-24)],"rgba(17,24,39,.14)");
    ibox(c,-10,670,-10,250,-34,-8,"#eef2f6","#cbd5e1","#b8c6d6",INK);
    // tiled floor seams
    for(let u=0;u<=660;u+=55)iline(c,u,0,u,240,-7.4,"rgba(17,24,39,.10)",1);
    for(let v=0;v<=240;v+=30)iline(c,0,v,660,v,-7.4,"rgba(17,24,39,.08)",1);
    // two track beds and four rails
    [[14,64],[164,214]].forEach((tv,tr)=>{
      poly(c,[iso(0,tv[0],-5),iso(660,tv[0],-5),iso(660,tv[1],-5),iso(0,tv[1],-5)],"#273244",INK,2);
      const lineCol=tr?BLUE:RED;
      for(let i=0;i<36;i++){const u=8+i*18.2;iline(c,u,tv[0]+2,u,tv[1]-2,-4,"rgba(255,255,255,.30)",2)}
      iline(c,0,tv[0]+9,660,tv[0]+9,-3,"#d5deea",4);iline(c,0,tv[0]+29,660,tv[0]+29,-3,"#d5deea",4);
      iline(c,0,tv[0]+19,660,tv[0]+19,-2,lineCol,4);
    });
    // island platform, side platform, tactile edges and tile seams
    ibox(c,26,636,72,154,-6,18,"#f8fafc","#e2e8f0","#cbd5e1",INK);
    ibox(c,26,636,220,244,-6,14,"#f4f7fa","#e2e8f0","#cbd5e1",INK);
    iline(c,32,78,630,78,18.6,"rgba(245,158,11,.92)",5);iline(c,32,148,630,148,18.6,"rgba(245,158,11,.92)",5);
    iline(c,32,224,630,224,14.6,"rgba(245,158,11,.88)",4);
    for(let u=44;u<630;u+=45)iline(c,u,84,u,142,18.5,"rgba(17,24,39,.08)",1);
    for(let u=80;u<620;u+=74)ibox(c,u,u+24,110,116,18,24,"rgba(17,24,39,.15)","rgba(17,24,39,.15)","rgba(17,24,39,.12)",INK);
    // three staircases rise from the island platform
    stairs(c,62,118,96,142,18,82,8);
    stairs(c,272,328,96,142,18,82,8);
    stairs(c,482,538,96,142,18,82,8);
    // six ticket gates on the concourse edge
    for(let i=0;i<6;i++){const u=92+i*29;ibox(c,u,u+12,155,174,18,29,"#fff","#dbe4ee","#94a3b8",INK)}
    // two trains slide in opposite directions; each car is 126 px along the platform
    const a1=20+22*(.5+.5*Math.sin(t*.26)),a2=74+20*(.5+.5*Math.cos(t*.23));
    for(let i=0;i<4;i++){isoCar(c,a1+i*132,21,-3,126,34,30,RED,t);isoCar(c,a2+i*132,171,-3,126,34,30,BLUE,t)}
    // eight platforms columns support the roof on the 30-degree grid
    for(let i=0;i<8;i++){
      const u=58+i*81;ibox(c,u,u+8,108,116,18,92,"#f8fafc","#9fb2c7","#7f95ac",INK);
      circle(c,iso(u+4,112,18)[0],iso(u+4,112,18)[1],6,"rgba(17,24,39,.16)");
      iline(c,u+4,112,u+4,112,93,"rgba(255,255,255,.8)",2);
    }
    // 24 passengers with small varied jackets and grounded shadows
    for(let i=0;i<24;i++){
      const u=40+(i*37)%590,v=86+((i*17)%54),p=iso(u,v,22+Math.sin(t*1.3+i)*.6),walk=Math.sin(t*.55+i*.7)*10;
      const x=p[0]+walk,y=p[1];c.fillStyle="rgba(17,24,39,.14)";c.beginPath();c.ellipse(x+3,y+3,6,2.8,0,0,TAU);c.fill();
      c.strokeStyle=i%3===0?RED:i%3===1?BLUE:GREEN;c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x,y-12);c.lineTo(x,y-2);c.stroke();
      circle(c,x,y-16,3.2,"#f4d4bc",INK,.8);
    }
    // glass-and-steel roof ribs over the far half of the plan
    c.save();c.globalAlpha=.48;
    for(let i=0;i<7;i++){const u=20+i*103;iline(c,u,122,u,250,104,"rgba(17,24,39,.34)",3);iline(c,u+2,122,u+2,250,105,"rgba(255,255,255,.74)",1)}
    for(let i=0;i<6;i++){const u=20+i*103,v=122+i*26;poly(c,[iso(u,v,104),iso(u+103,v,104),iso(u+103,v+26,104),iso(u,v+26,104)],"rgba(37,99,235,.035)","rgba(37,99,235,.12)",1)}
    [164,206,244].forEach(v=>iline(c,20,v,640,v,104,"rgba(37,99,235,.24)",2));
    for(let i=0;i<16;i++){const p=iso(42+i*38,198,101);glow(c,p[0],p[1],18,"rgba(245,158,11,1)",.28);circle(c,p[0],p[1],3.2,"#fff7d6",INK,1)}
    for(let i=0;i<30;i++){[[80,18.9],[148,18.9],[224,14.9]].forEach(v=>{const p=iso(46+i*20,v[0],v[1]);c.fillStyle="rgba(245,158,11,.84)";c.beginPath();c.arc(p[0],p[1],1.35,0,TAU);c.fill()})}
    c.restore();
    // four exits at the slab corners with a live transfer path for the chosen one
    const ex=[{p:iso(-10,240,4),n:"A1"},{p:iso(670,240,4),n:"A2"},{p:iso(-10,10,4),n:"B1"},{p:iso(670,10,4),n:"B2"}];
    const hub=iso(330,116,38);
    ex.forEach((e,i)=>{
      const sel=i===MM.exit;
      c.save();c.setLineDash(sel?[]:[4,8]);c.strokeStyle=sel?"rgba(245,158,11,.95)":"rgba(17,24,39,.20)";c.lineWidth=sel?8:2;c.beginPath();c.moveTo(hub[0],hub[1]);c.quadraticCurveTo((hub[0]+e.p[0])/2,(hub[1]+e.p[1])/2-34,e.p[0],e.p[1]-8);c.stroke();c.restore();
      if(sel){for(let k=0;k<3;k++){const d=((t*.45+k/3)%1);const x=mix(hub[0],e.p[0],d),y=mix(hub[1],e.p[1]-8,d)-Math.sin(d*Math.PI)*32;glow(c,x,y,18,"rgba(245,158,11,1)",.25);circle(c,x,y,4.5,"#fff",ORANGE,2)}}
      portal(c,e.p,e.n,sel,t);
    });
    // station clock above the trains
    const ck=iso(590,36,114);circle(c,ck[0],ck[1],24,"#fff",INK,4);circle(c,ck[0],ck[1],18,"#f8fafc","rgba(17,24,39,.3)",1);
    for(let i=0;i<12;i++){const a=i/12*TAU,r1=i%3===0?13:15;c.strokeStyle=INK;c.lineWidth=1;c.beginPath();c.moveTo(ck[0]+Math.cos(a)*r1,ck[1]+Math.sin(a)*r1);c.lineTo(ck[0]+Math.cos(a)*19,ck[1]+Math.sin(a)*19);c.stroke()}
    c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(ck[0],ck[1]);c.lineTo(ck[0]+Math.cos(t*.15)*10,ck[1]+Math.sin(t*.15)*10);c.stroke();
    c.beginPath();c.moveTo(ck[0],ck[1]);c.lineTo(ck[0]+Math.cos(t*.9)*15,ck[1]+Math.sin(t*.9)*15);c.stroke();
    circle(c,ck[0],ck[1],3,RED);
  }
  const HEAD=[{y:250,c:RED,gap:150,L:112},{y:350,c:BLUE,gap:240,L:124},{y:450,c:GREEN,gap:300,L:132},{y:550,c:ORANGE,gap:360,L:140}];
  function scene7(c,t){
    paper(c,t);
    for(let y=84;y<660;y+=58){c.strokeStyle="rgba(17,24,39,.025)";c.lineWidth=1;c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke()}
    HEAD.forEach((row,i)=>{
      rail(c,[[-30,row.y],[1310,row.y]],row.c,34,t,{cast:true});
      dashesAlong(c,[[-30,row.y],[1310,row.y]],42,(x,y,a,k)=>{c.strokeStyle="rgba(255,255,255,.26)";c.lineWidth=2;c.beginPath();c.moveTo(x,row.y-16);c.lineTo(x,row.y+16);c.stroke()});
      const speed=[108,94,82,70][i],off=(t*speed)%row.gap;
      for(let x=-200+off;x<1320;x+=row.gap){
        glow(c,x+row.L/2+8,row.y,25,"rgba(255,240,170,1)",.22);
        car(c,x,row.y,0,row.L,29,row.c,t,1);
        // a cab marker occupies the centre of each gap = the headway itself
        const mx=x-row.gap/2;c.strokeStyle="rgba(255,255,255,.72)";c.lineWidth=2;c.beginPath();c.moveTo(mx,row.y-21);c.lineTo(mx,row.y+21);c.stroke();
        circle(c,mx,row.y,6,"#fff",row.c,3);circle(c,mx,row.y,1.8,row.c);
      }
    });
  }
  function scene8(c,t){
    paper(c,t);
    zone(c,[[-20,0],[370,0],[390,720],[-20,720]],"rgba(37,99,235,.018)","NORTH BANK",74,610);
    zone(c,[[1220,360],[1310,360],[1310,720],[1170,720]],"rgba(245,158,11,.03)","EAST QUAY",1210,390);
    // station hall floor and panel seams
    const hall=[[410,380],[1274,380],[1274,660],[410,660]];
    c.save();c.translate(0,7);poly(c,hall,"rgba(17,24,39,.10)");c.restore();poly(c,hall,"#f8fafc","rgba(17,24,39,.18)",2);
    for(let x=460;x<1260;x+=70){c.strokeStyle="rgba(17,24,39,.045)";c.lineWidth=1;c.beginPath();c.moveTo(x,386);c.lineTo(x-22,655);c.stroke()}
    for(let y=410;y<655;y+=42){c.strokeStyle="rgba(17,24,39,.045)";c.lineWidth=1;c.beginPath();c.moveTo(420,y);c.lineTo(1265,y);c.stroke()}
    // three platform islands between the four coloured tracks
    [452,528,604].forEach((y,i)=>{
      c.fillStyle="rgba(17,24,39,.12)";rr(c,410,y-12,860,25,3);c.fill();
      c.fillStyle="#eef2f6";rr(c,408,y-15,864,28,3);c.fill();c.strokeStyle="rgba(17,24,39,.34)";c.lineWidth=2;c.stroke();
      c.strokeStyle="rgba(245,158,11,.9)";c.lineWidth=3;c.beginPath();c.moveTo(420,y-10);c.lineTo(1254,y-10);c.moveTo(420,y+10);c.lineTo(1254,y+10);c.stroke();
      for(let k=0;k<8;k++){const x=468+k*112;glow(c,x,y-10,18,"rgba(245,158,11,1)",.23);circle(c,x,y-10,2.6,"#fff7d6",INK,.8);circle(c,x+46,y+10,2.2,"#fff",INK,.7)}
      for(let k=0;k<14;k++){const x=480+k*54;c.strokeStyle="rgba(17,24,39,.08)";c.lineWidth=1;c.beginPath();c.moveTo(x,y-8);c.lineTo(x,y+8);c.stroke()}
      for(let k=0;k<5;k++){const x=530+k*144;c.fillStyle="rgba(17,24,39,.16)";rr(c,x,y-3,36,6,2);c.fill()}
    });
    // four terminus tracks and their heavy buffer stops
    const ys=[414,490,566,642],cols=[RED,BLUE,GREEN,ORANGE];
    ys.forEach((y,i)=>{
      rail(c,[[-30,y],[1094,y]],cols[i],34,t,{cast:true});
      for(let x=28;x<1080;x+=44){c.strokeStyle="rgba(255,255,255,.26)";c.lineWidth=2;c.beginPath();c.moveTo(x,y-15);c.lineTo(x,y+15);c.stroke()}
      // shadow, steel back wall, hydraulic buffers and chevron buffer face
      c.save();c.translate(8,12);rr(c,1088,y-33,65,66,10);c.fillStyle="rgba(17,24,39,.24)";c.fill();c.restore();
      c.fillStyle=INK;rr(c,1118,y-39,18,78,5);c.fill();c.fillStyle="#475569";rr(c,1120,y-35,10,70,3);c.fill();
      c.strokeStyle="#cbd5e1";c.lineWidth=6;c.beginPath();c.moveTo(1118,y-20);c.lineTo(1098,y-20);c.moveTo(1118,y+20);c.lineTo(1098,y+20);c.stroke();
      c.fillStyle=ORANGE;rr(c,1084,y-31,35,62,8);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
      c.save();rr(c,1085,y-30,33,60,8);c.clip();
      for(let s=-50;s<45;s+=15){c.fillStyle=s%30===0?INK:"#fff7d6";c.beginPath();c.moveTo(1082+s,y-32);c.lineTo(1095+s,y-32);c.lineTo(1112+s,y+32);c.lineTo(1099+s,y+32);c.closePath();c.fill()}
      c.restore();
      circle(c,1094,y,5,"#fff7d6",INK,2);
      // signal mast at the platform head
      c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(1008,y-15);c.lineTo(1008,y-35);c.stroke();circle(c,1008,y-39,6,i===0?"#16a34a":"#f59e0b",INK,2);
    });
    // one four-car train eases to rest 12 px short of the red buffer
    const u=clamp((t%10)/4,0,1),ease=u*u*(3-2*u),left=mix(-520,552,ease),carLen=126,gap=10;
    if(left+534<1100){
      c.save();c.translate(0,8);rr(c,left,395,534,38,8);c.fillStyle="rgba(17,24,39,.16)";c.fill();c.restore();
      for(let i=0;i<4;i++)car(c,left+carLen/2+i*(carLen+gap),414,0,carLen,38,RED,t,i===3?1:.62);
    }
    // passengers, columns, stairs and a cutaway steel canopy add scale and depth
    for(let i=0;i<22;i++){
      const row=i%3,y=[452,528,604][row]+Math.sin(t*.7+i)*7,x=430+((i*79)%720);
      if(x>left+20&&x<left+550&&row===0)continue;
      c.fillStyle="rgba(17,24,39,.14)";c.beginPath();c.ellipse(x+3,y+2,6,2.6,0,0,TAU);c.fill();
      c.strokeStyle=i%4===0?RED:i%4===1?BLUE:i%4===2?GREEN:ORANGE;c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x,y-11);c.lineTo(x,y-2);c.stroke();circle(c,x,y-15,3.2,"#f4d4bc",INK,.8);
    }
    for(let x=470;x<1260;x+=90){
      c.strokeStyle="rgba(17,24,39,.20)";c.lineWidth=5;c.beginPath();c.moveTo(x,382);c.lineTo(x,655);c.stroke();
      c.strokeStyle="rgba(255,255,255,.72)";c.lineWidth=1.5;c.beginPath();c.moveTo(x-2,382);c.lineTo(x-2,655);c.stroke();
    }
    for(let k=0;k<7;k++){
      const yy=384+k*43;c.strokeStyle="rgba(17,24,39,.16)";c.lineWidth=3;c.beginPath();c.moveTo(650,yy);c.lineTo(1268,yy);c.stroke();
      c.strokeStyle="rgba(245,158,11,.26)";c.lineWidth=1.5;c.beginPath();c.moveTo(650,yy-2);c.lineTo(1268,yy-2);c.stroke();
    }
    for(let k=0;k<6;k++){const x=470+k*90;c.strokeStyle="rgba(17,24,39,.12)";c.lineWidth=2;c.beginPath();c.moveTo(x,386);c.lineTo(x+90,430);c.stroke();c.beginPath();c.moveTo(x+90,386);c.lineTo(x,430);c.stroke();c.beginPath();c.moveTo(x,600);c.lineTo(x+90,642);c.stroke()}
    for(let i=0;i<18;i++){const x=458+i*44,y=[440,516,592][i%3];glow(c,x,y,15,"rgba(245,158,11,1)",.17);circle(c,x,y,2.2,"#fff7d6",INK,.7)}
    [700,930,1080].forEach((x,i)=>{for(let k=0;k<8;k++){c.strokeStyle="rgba(17,24,39,.20)";c.lineWidth=2;c.beginPath();c.moveTo(x+k*6,430+i*76);c.lineTo(x+k*6,446+i*76);c.stroke()}});
    const ck=[966,354];circle(c,ck[0],ck[1],25,"#fff",INK,4);for(let i=0;i<12;i++){const a=i/12*TAU;c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(ck[0]+Math.cos(a)*17,ck[1]+Math.sin(a)*17);c.lineTo(ck[0]+Math.cos(a)*20,ck[1]+Math.sin(a)*20);c.stroke()}
    const ha=-Math.PI/2+(t*.035),hb=-Math.PI/2+Math.sin(t*.11)*1.4;c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(ck[0],ck[1]);c.lineTo(ck[0]+Math.cos(ha)*12,ck[1]+Math.sin(ha)*12);c.stroke();c.beginPath();c.moveTo(ck[0],ck[1]);c.lineTo(ck[0]+Math.cos(hb)*17,ck[1]+Math.sin(hb)*17);c.stroke();circle(c,ck[0],ck[1],3,RED);
  }
  const scenes={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7,8:scene8};
  live.canvas(".mm-scene",function(c,w,h,t,p,dt){
    const n=+c.canvas.dataset.scene;
    c.save();c.scale(w/1280,h/720);c.clearRect(0,0,1280,720);scenes[n](c,t);c.restore();
  },{rest:4});
  const redraw=n=>document.querySelectorAll('.mm-scene[data-scene="'+n+'"]').forEach(c=>{if(live.still()&&c.redraw)c.redraw()});
  const MM={start:1,end:0,exit:0};
  const starts=["ท่าเหนือ","ตลาดกลาง","สี่แยก"],ends=["สวนใต้","ท่าเรือ","โรงงาน"],exitNames=["ทางออก A1","ทางออก A2","ทางออก B1","ทางออก B2"],exitSay=["ตลาดกลาง · เดิน 120 เมตร","สำนักงาน · เดิน 90 เมตร","ลานจอด · เดิน 160 เมตร","ห้องสมุด · เดิน 140 เมตร"];
  function route(){
    const r=ROUTES[MM.start*3+MM.end];let len=0;for(let i=1;i<r.p.length;i++)len+=Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]);
    const tr=r.c.length-1,weeks=Math.max(2,Math.ceil(len/150)),cost=(.8+weeks*.55).toFixed(1);
    $("mmTransfers").textContent=tr;$("mmWeeks").textContent=weeks;$("mmCost").textContent=cost;
    live.say("ต้นทาง "+starts[MM.start]+" ปลายทาง "+ends[MM.end]+" ถ่ายโอน "+tr+" ครั้ง "+weeks+" สัปดาห์ "+cost+" ล้านบาท");
    redraw(3);
  }
  live.pick("#mmStart",function(i){MM.start=i;route()},1);
  live.pick("#mmEnd",function(i){MM.end=i;route()},0);
  live.pick("#mmExits",function(i){
    MM.exit=i;$("mmExitName").textContent=exitNames[i];$("mmExitSay").textContent=exitSay[i];
    live.say(exitNames[i]+" "+exitSay[i]);redraw(6);
  },0);
  route();
}
`)),
};
