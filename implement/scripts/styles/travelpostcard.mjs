// Travel Postcard: every slide is paper mail lying on a pale desk: a big-letter greetings card, the written back of a card,
// a pile of picture cards, a stamp sheet, luggage tags on a string, a passport spread, a flat-lay and an airmail envelope.
import { shellCss, slide } from "./_shell.mjs";
const id = "travelpostcard", S = `[data-style="${id}"]`;
const RED = "#d94841", REDD = "#b4302a", BLUE = "#075985", AMB = "#f59e0b", DESK = "#e8f6f7", PAPER = "#fffdf7", INK = "#1e3a4a", KRAFT = "#ecd3a2";
const N = 8, H = 672;
const s = (n, cls, section, body) => slide({ cls: "tp " + cls, brand: "POSTCARD NORTH · ตัวอย่าง", section, foot: "ลูปแม่ฮ่องสอน 20–25 ธันวาคม 2569 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
const ridge = (w, y, amp, seed, h) => `M0 ${h}V${y}` + Array.from({ length: 8 }, (_, i) => `L${f((i + .5) * w / 8)} ${f(y - amp * (.5 + .5 * Math.sin(seed + i * 1.7)))}L${f((i + 1) * w / 8)} ${f(y - amp * .25 * (1 + Math.cos(seed * 2 + i)))}`).join("") + `V${h}z`;
const pines = (x0, x1, y, k, c) => Array.from({ length: k }, (_, i) => { const x = x0 + (x1 - x0) * (i + .5) / k, t = 34 + (i * 17) % 22; return `<path d="M${f(x)} ${y - t}l${t * .34} ${t * .55}h-${t * .2}l${t * .3} ${t * .45}h-${t * .88}l${t * .3} -${t * .45}h-${t * .2}z" fill="${c}"/>`; }).join("");
// picture fronts, drawn on a w × h field
const scene = (t, w, h) => {
  if (t === "mount") return `<rect width="${w}" height="${h}" fill="#fde3b0"/><circle cx="${w * .7}" cy="${h * .35}" r="${h * .14}" fill="${AMB}"/><path d="${ridge(w, h * .55, h * .25, 1, h)}" fill="#7aa7c2"/><path d="${ridge(w, h * .72, h * .22, 3, h)}" fill="#3b7aa0"/><path d="${ridge(w, h * .9, h * .2, 5, h)}" fill="${BLUE}"/>`;
  if (t === "sun") return `<rect width="${w}" height="${h}" fill="#f8c66a"/><circle cx="${w / 2}" cy="${h * .5}" r="${h * .2}" fill="${RED}"/>${[.62, .72, .82, .92].map((y, i) => `<rect y="${h * y}" width="${w}" height="${h * .06}" fill="${PAPER}" opacity="${.9 - i * .1}"/>`).join("")}`;
  if (t === "terrace") return `<rect width="${w}" height="${h}" fill="#cfe8c4"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${f(h * .2 + i * h * .1)}Q${w / 2} ${f(h * .1 + i * h * .1)} ${w} ${f(h * .22 + i * h * .1)}V${h}H0z" fill="${["#9cc982", "#6fae5c", "#4c8f45"][i % 3]}"/>`).join("")}`;
  if (t === "pine") return `<rect width="${w}" height="${h}" fill="#bfe3e3"/>${pines(-10, w + 10, h * .55, 4, "#3f8f7a")}${pines(-20, w + 20, h * .8, 5, "#1f5f55")}<rect y="${h * .8}" width="${w}" height="${h * .2}" fill="#1f5f55"/>`;
  if (t === "lake") return `<rect width="${w}" height="${h}" fill="#d8eef2"/>${pines(0, w, h * .5, 9, "#1f5f55")}<rect y="${h * .5}" width="${w}" height="${h * .5}" fill="${BLUE}"/>${[.6, .7, .8].map((y, i) => `<path d="M${w * (.1 + i * .2)} ${h * y}h${w * .3}" stroke="#9fd0e4" stroke-width="${h * .015}"/>`).join("")}<path d="M${w * .55} ${h * .74}h${w * .22}l-${w * .04} ${h * .05}h-${w * .14}z" fill="${RED}"/>`;
  return `<rect width="${w}" height="${h}" fill="#2a4f6e"/><path d="${ridge(w, h * .5, h * .2, 2, h)}" fill="#4a7394"/><rect y="${h * .55}" width="${w}" height="${h * .12}" fill="${PAPER}" opacity=".85"/><path d="${ridge(w, h * .78, h * .18, 4, h)}" fill="#1c3a52"/><rect y="${h * .8}" width="${w}" height="${h * .08}" fill="${PAPER}" opacity=".7"/><circle cx="${w * .8}" cy="${h * .22}" r="${h * .07}" fill="#fde3b0"/>`;
};
// cover letters, each band holds its own scene
const word = "NORTH", LX = 120, LW = 860, BW = LW / 5;
// stamp sheet: per person costs, one stamp torn out
const stamps = [["ที่พัก 5 คืน", 2500, "mount"], ["รถตู้และน้ำมัน", 1600, "sun"], ["อาหาร 15 มื้อ", 1500, "terrace"], ["ค่าเข้าอุทยาน", 300, "pine"], null, ["กาแฟและของว่าง", 450, "sun"], ["ล่องแพไม้ไผ่", 600, "lake"], ["ประกันการเดินทาง", 200, "mist"], ["ทิปคนขับ", 300, "mount"]];
const total = stamps.reduce((a, x) => a + (x ? x[1] : 0), 0);
// luggage tags, one per day
const days = [["เชียงใหม่ → ปาย", 135, "3 ชม.", "แวะกาแฟบนดอยกลางทาง"], ["ปาย → ปางอุ๋ง", 120, "3.5 ชม.", "กางเต็นท์ริมทะเลสาบ"], ["ปางอุ๋ง → แม่ฮ่องสอน", 45, "1 ชม.", "ตลาดเช้าและจุดชมเมือง"], ["แม่ฮ่องสอน → แม่สะเรียง", 160, "4 ชม.", "ถนนเลียบแม่น้ำยวม"], ["แม่สะเรียง → อินทนนท์", 130, "3 ชม.", "รอทะเลหมอกตอนเช้า"], ["อินทนนท์ → เชียงใหม่", 100, "2 ชม.", "ถึงเมืองก่อนบ่ายสาม"]];
const km = days.reduce((a, d) => a + d[1], 0);
const TX = (i) => 64 + i * 194, TY = (i) => 188 + (i % 2) * 36, TWD = 176;
const tagFill = [KRAFT, BLUE, KRAFT, REDD, KRAFT, BLUE];
// passport stamps
const pstamps = [["ปาย", "20.12.69", "circle", RED, 600, 110, -3], ["ปางอุ๋ง", "21.12.69", "rect", BLUE, 850, 140, 2], ["แม่ฮ่องสอน", "22.12.69", "oct", "#8a5a00", 640, 300, 1], ["แม่สะเรียง", "23.12.69", "rect", RED, 880, 330, -2], ["ดอยอินทนนท์", "24.12.69", "circle", BLUE, 720, 460, 3]];
// flat-lay items
const kit = [["เป้ 30 ลิตร", "ใส่ของสามวันแล้วยังเหลือที่"], ["เสื้อกันหนาวบุขน", "เช้าบนดอย 8 องศา"], ["หมวกไหมพรม", "ใส่นอนในเต็นท์"], ["กล้องและแบตสำรอง", "แบต 2 ก้อน"], ["ไฟฉายคาดหัว", "ลานกางเต็นท์ไม่มีไฟ"], ["ขวดน้ำ 1 ลิตร", "เติมได้ที่ร้านกาแฟ"], ["ยาแก้เมารถ", "กินก่อนออก 30 นาที"]];
const numAt = [[78, -96], [118, -84], [56, -52], [100, -40], [66, -50], [36, -88], [62, -32]]; // number disc, from each object's origin
const kitArt = [
  [150, 210, `<rect x="-85" y="-120" width="170" height="240" rx="46" fill="${RED}"/><rect x="-60" y="10" width="120" height="80" rx="20" fill="${REDD}"/><path d="M-50 -120v-30a50 30 0 0 1 100 0v30" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-60 -60h120" stroke="${AMB}" stroke-width="6"/>`],
  [400, 190, `<path d="M-70 -110h140l90 70-30 40-50-30v150h-160v-150l-50 30-30-40z" fill="${BLUE}"/><path d="M0 -110v230" stroke="${AMB}" stroke-width="5" stroke-dasharray="6 5"/><path d="M-30 -110q30 30 60 0" fill="none" stroke="${PAPER}" stroke-width="8"/>`],
  [630, 150, `<circle r="70" fill="${AMB}"/>${[-45, -15, 15, 45].map((y) => `<path d="M${-Math.sqrt(4900 - y * y)} ${y}H${Math.sqrt(4900 - y * y)}" stroke="${REDD}" stroke-width="10"/>`).join("")}<circle cy="0" r="16" fill="${PAPER}"/>`],
  [610, 410, `<rect x="-80" y="-50" width="160" height="100" rx="14" fill="${INK}"/><circle r="38" fill="#3d5a6c"/><circle r="22" fill="#8fc1d6"/><rect x="40" y="-66" width="28" height="16" rx="4" fill="${INK}"/>`],
  [180, 480, `<ellipse rx="80" ry="58" fill="none" stroke="${AMB}" stroke-width="14"/><rect x="-26" y="-78" width="52" height="34" rx="8" fill="${INK}"/><circle cy="-61" r="11" fill="#fff6c2"/>`],
  [390, 470, `<rect x="-26" y="-100" width="52" height="200" rx="22" fill="#3b7aa0"/><rect x="-18" y="-122" width="36" height="26" rx="6" fill="${INK}"/><path d="M-26 -30h52" stroke="${PAPER}" stroke-width="6"/>`],
  [470, 600, `<rect x="-60" y="-30" width="120" height="60" rx="10" fill="#cfd9de"/>${[-35, -12, 12, 35].map((x) => `<circle cx="${x}" cy="0" r="9" fill="${PAPER}" stroke="#8aa0ab" stroke-width="2"/>`).join("")}`],
];
// airmail border
const chev = (w, h) => { let o = ""; const step = 36; for (let x = -h; x < w + h; x += step) o += `<path d="M${x} 0l18 0l-${18} 18h-18z" fill="${((x + h) / step) % 2 ? BLUE : RED}"/>`; return o; };

export default {
  id, name: "Travel Postcard", category: "travel", register: "tourism", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Gloock&family=Noto+Serif+Thai:wght@400;600;700&family=Mali:wght@400;600&display=swap",
  icons: [["stamp", "regular"]],
  routing: {
    useWhen: "ทริปเที่ยวกลุ่ม แผนเดินทางขับรถ จดหมายเชิญร่วมทริป สรุปงบต่อคน งานท่องเที่ยวที่อยากให้รู้สึกเหมือนได้รับไปรษณียบัตร",
    fonts: "Gloock EN · Noto Serif Thai + Mali (ลายมือ) TH",
    grammar: "ของไปรษณีย์วางบนโต๊ะ โปสการ์ดตัวอักษรใหญ่ หลังโปสการ์ดมีเส้นแบ่ง แสตมป์ และบรรทัดที่อยู่ แผ่นแสตมป์ 3×3 ขาดหนึ่งดวง ป้ายกระเป๋าร้อยเชือก หน้าพาสปอร์ตพร้อมตราประทับ ซองแอร์เมล",
    avoid: "การ์ดเรียบไร้ขอบกระดาษ ข้อความหมุนเกิน 3 องศา และแผนที่จริงที่ละเอียดเกินจำเป็น",
  },
  css: shellCss(id, { a1: RED, a2: BLUE, a3: AMB, bg0: DESK, bg1: PAPER, ink: INK, muted: "#46606a", line: "rgba(30,58,74,.2)", soft: "#d5ece8" },
    { display: '"Gloock","Noto Serif Thai",serif', stage: H, sans: '"Noto Serif Thai","Leelawadee UI",serif' }) + String.raw`
html${S}${S} .header{left:40px;top:16px}
${S} .header .mark{width:28px;height:28px;color:${RED}}
${S} .brand-text strong{font:400 14px/1.3 "Gloock",var(--sans);letter-spacing:.1em}
${S} .brand-text span{font-size:13px}
${S} h1{font-size:54px;font-weight:700;color:${INK}}
${S} h2{font-size:40px;font-weight:700;color:${INK}}
${S} h3{font-size:20px;font-weight:700}
${S} p{font-size:17px}
${S} .tp-hand{font-family:"Mali",var(--sans)}
${S} .tp-en{font:400 18px/1.3 "Gloock","Noto Serif Thai",serif;letter-spacing:.14em;color:${BLUE}}
${S} .tp-paper{background:${PAPER};box-shadow:0 2px 0 #d9e2e0,0 16px 30px rgba(30,58,74,.16)}
${S} h2+p{margin-top:12px}
@keyframes tpDrop{from{opacity:0;transform:translateY(-26px)}to{opacity:1;transform:none;filter:none}}
@keyframes tpStamp{0%{opacity:0;transform:scale(1.25)}70%{opacity:1;transform:scale(.97)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:tpDrop}
${S} .slide.active .tp-ink[data-animate]{animation-name:tpStamp}
/* cover */
${S} .tp-cover{left:80px;top:62px;width:1120px;height:560px;transform:rotate(-1deg);padding:34px 60px}
${S} .tp-cover svg{position:absolute;left:0;top:80px;width:1120px;height:330px}
${S} .tp-cv-t{position:absolute;left:60px;top:430px;width:620px}
${S} .tp-cv-s{position:absolute;left:700px;top:446px;width:360px;font-size:18px}
/* card back */
${S} .tp-back{left:150px;top:52px;width:980px;height:590px;transform:rotate(.6deg)}
${S} .tp-msg{position:absolute;left:50px;top:70px;width:410px;font-size:20px;line-height:1.75}
${S} .tp-msg h2{font:600 28px/1.5 "Mali",var(--sans);color:${BLUE};margin-bottom:10px}
${S} .tp-sign{margin-top:16px;color:${REDD}}
${S} .tp-div{position:absolute;left:490px;top:50px;width:2px;height:490px;background:${INK};opacity:.35}
${S} .tp-addr{position:absolute;left:530px;top:250px;width:400px;list-style:none;margin:0;padding:0}
${S} .tp-addr li{border-bottom:2px solid rgba(30,58,74,.35);padding:10px 4px 4px;font:400 18px/1.6 "Mali",var(--sans)}
${S} .tp-addr b{color:${REDD};font-weight:600}
${S} .tp-back svg{position:absolute;left:640px;top:30px;width:310px;height:190px}
/* pile */
${S} .tp-pc{width:460px;padding:12px 12px 0}
${S} .tp-pc svg{width:436px;height:236px}
${S} .tp-pc p{font:400 18px/1.5 "Mali",var(--sans);padding:10px 6px 14px}
${S} .tp-pc b{color:${REDD};font-weight:600}
/* stamp sheet */
${S} .tp-sheet{left:560px;top:44px;width:660px;height:600px;padding:22px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:14px;background-image:repeating-linear-gradient(90deg,transparent 0 212px,rgba(30,58,74,.0) 212px)}
${S} .tp-st{padding:7px;background:radial-gradient(circle at 50% 50%,${DESK} 4px,transparent 4.5px) -6px -6px/12px 12px,${PAPER};filter:drop-shadow(0 2px 2px rgba(30,58,74,.18))}
${S} .tp-st>div{height:100%;background:${PAPER};border:2px solid var(--c);padding:8px;display:grid;grid-template-rows:1fr auto auto}
${S} .tp-st svg{width:100%;height:76px;overflow:hidden}
${S} .tp-st b{font:400 24px/1.3 "Gloock","Noto Serif Thai",serif;color:var(--c)}
${S} .tp-st span{font-size:14px;line-height:1.35}
${S} .tp-gone{border:3px dashed rgba(30,58,74,.35);display:grid;place-content:center;text-align:center;font:400 15px/1.5 "Mali",var(--sans);background:${DESK}}
${S} .tp-total{font:400 64px/1.3 "Gloock","Noto Serif Thai",serif;color:${REDD}}
/* tags */
${S} .tp-tag{width:${TWD - 24}px;text-align:center;font-size:15px;line-height:1.45}
${S} .tp-tag i{display:block;font:400 15px/1.3 "Gloock","Noto Serif Thai",serif;font-style:normal;letter-spacing:.12em}
${S} .tp-tag b{display:block;font:400 44px/1.3 "Gloock","Noto Serif Thai",serif}
${S} .tp-tag strong{display:block;font-size:17px;margin:4px 0 6px}
${S} .tp-tag .tp-hand{display:block;margin-top:8px;font-size:15px}
${S} .tp-on{color:#fff}
/* passport */
${S} .tp-pass{left:110px;top:50px;width:1060px;height:590px;background:#123a5c;border-radius:18px;padding:12px}
${S} .tp-pages{position:absolute;inset:12px;display:grid;grid-template-columns:1fr 1fr;background:${PAPER};border-radius:10px;background-image:linear-gradient(90deg,transparent 47%,rgba(30,58,74,.14) 50%,transparent 53%)}
${S} .tp-pages svg{position:absolute;inset:0;width:100%;height:100%}
${S} .tp-data{position:relative;padding:40px 40px 0 44px}
${S} .tp-data dl{display:grid;grid-template-columns:120px 1fr;gap:6px 12px;margin:20px 0 0;font-size:16px}
${S} .tp-data dt{color:#46606a;font-size:14px;padding-top:2px}
${S} .tp-data dd{margin:0;font-weight:600}
${S} .tp-mrz{position:absolute;left:44px;bottom:26px;font:400 15px/1.5 ui-monospace,monospace;letter-spacing:.12em;color:#46606a}
${S} .tp-ps{position:absolute;width:170px;padding:12px 10px;text-align:center;color:var(--c);border:3px solid var(--c);font-weight:700;font-size:16px;line-height:1.35;background:rgba(255,253,247,.86)}
${S} .tp-ps small{display:block;font:400 15px/1.3 "Gloock","Noto Serif Thai",serif;letter-spacing:.08em}
${S} .tp-ps.circle{border-radius:50%;width:150px;height:150px;display:grid;place-content:center;box-shadow:inset 0 0 0 5px rgba(255,253,247,.9),inset 0 0 0 7px var(--c)}
${S} .tp-ps.oct{border-radius:22px;border-style:double;border-width:7px}
/* flat-lay */
${S} .tp-num{position:absolute;width:34px;height:34px;border-radius:50%;background:${INK};color:#fff;display:grid;place-content:center;font:400 17px/1 "Gloock","Noto Serif Thai",serif}
${S} .tp-check{list-style:none;margin:20px 0 0;padding:0}
${S} .tp-check li{display:grid;grid-template-columns:40px 1fr;padding:7px 0;border-top:1px dashed rgba(30,58,74,.35);font-size:16px;line-height:1.4}
${S} .tp-check b{font:400 20px/1.3 "Gloock","Noto Serif Thai",serif;color:${REDD}}
${S} .tp-check span{display:block;font-size:14px;color:#46606a}
/* envelope */
${S} .tp-env{left:250px;top:70px;width:780px;height:500px}
${S} .tp-env svg{position:absolute;inset:0;width:100%;height:100%}
${S} .tp-to{position:absolute;left:340px;top:250px;width:380px;font:400 19px/1.7 "Mali",var(--sans)}
${S} .tp-to b{color:${REDD};font-weight:600}
${S} .tp-from{position:absolute;left:56px;top:56px;width:300px;font-size:15px}

@media(max-width:720px){
  ${S} h1{font-size:38px}${S} h2{font-size:30px}
  ${S} .content>*{transform:none!important}
  ${S} .content>.tp-cover{height:auto;margin:0 16px;padding:20px 18px}
  ${S} .tp-cover svg{position:static;width:100%;height:120px}
  ${S} .tp-cv-t,${S} .tp-cv-s,${S} .tp-msg,${S} .tp-addr,${S} .tp-to,${S} .tp-from{position:static;width:auto}
  ${S} .content>.tp-back{height:auto;margin:0 16px;padding:20px 18px}
  ${S} .tp-back svg{position:static;width:100%;height:120px}
  ${S} .tp-div{display:none}
  ${S} .tp-back .tp-en{position:static!important}
  ${S} .tp-st>div{height:auto;grid-template-rows:auto}
  ${S} .tp-data dl{margin-left:0!important;grid-template-columns:96px 1fr}
  ${S} .content>.tp-pc{margin:0 16px 14px;padding:10px 10px 0}
  ${S} .tp-pc svg{width:100%;height:150px}
  ${S} .content>.tp-sheet{height:auto;margin:0 16px;padding:12px;grid-template-columns:1fr 1fr;grid-template-rows:none}
  ${S} .tp-st svg{height:56px}
  ${S} .content>.tp-tagart{display:none}
  ${S} .tp-tags{height:auto!important;display:grid!important;grid-template-columns:1fr 1fr;gap:10px}
  ${S} .tp-tag{position:static!important;width:auto;padding:12px;border-radius:10px;background:var(--bg)}
  ${S} .content>.tp-pass{height:auto;margin:0 12px;padding:8px}
  ${S} .tp-pages{position:static;grid-template-columns:1fr;background-image:none}
  ${S} .tp-pages>svg{display:none}
  ${S} .tp-data{padding:20px 18px}
  ${S} .tp-mrz{position:static;margin-top:12px;font-size:13px;word-break:break-all}
  ${S} .tp-stamps{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:0 10px 16px}
  ${S} .tp-ps{position:static;transform:none!important;width:136px}${S} .tp-ps.circle{width:130px;height:130px}
  ${S} .content>.tp-lay{height:300px;padding:0 12px}
  ${S} .tp-num{display:none}
  ${S} .content>.tp-env{height:auto;margin:0 16px;padding:20px;background:${PAPER};border:8px solid ${RED};border-image:repeating-linear-gradient(45deg,${RED} 0 12px,${PAPER} 12px 18px,${BLUE} 18px 30px,${PAPER} 30px 36px) 8}
  ${S} .tp-env svg{display:none}
  ${S} .tp-to{margin-top:14px}
}
`,
  slides: [
    s(1, "", "บัตรเชิญร่วมทริป", `
<div class="tp-cover tp-paper"><p class="tp-en">GREETINGS FROM THE</p>
<svg class="d" viewBox="0 0 1120 330" data-animate role="img" aria-label="ตัวอักษร NORTH ขนาดใหญ่ ในแต่ละตัวมีภาพภูเขา พระอาทิตย์ นาขั้นบันได ป่าสน และทะเลสาบ"><defs><clipPath id="tpW"><text x="${LX}" y="300" font-family="Gloock,serif" font-size="330" textLength="${LW}" lengthAdjust="spacingAndGlyphs">${word}</text></clipPath></defs>
<text x="${LX + 10}" y="310" font-family="Gloock,serif" font-size="330" textLength="${LW}" lengthAdjust="spacingAndGlyphs" fill="${RED}" aria-hidden="true">${word}</text>
<g clip-path="url(#tpW)">${["mount", "sun", "terrace", "pine", "lake"].map((t, i) => `<svg x="${LX + i * BW}" y="40" width="${BW}" height="270" viewBox="0 0 ${BW} 270" preserveAspectRatio="none">${scene(t, BW, 270)}</svg>`).join("")}</g>
<text x="${LX}" y="300" font-family="Gloock,serif" font-size="330" textLength="${LW}" lengthAdjust="spacingAndGlyphs" fill="none" stroke="${INK}" stroke-width="3" aria-hidden="true">${word}</text></svg>
<h1 class="tp-cv-t" data-words>สวัสดีจากภาคเหนือ</h1>
<p class="tp-cv-s">ลูปแม่ฮ่องสอน 6 วัน 5 คืน เพื่อน 8 คน รถตู้ 2 คัน ออกเดินทาง 20 ธันวาคม 2569</p></div>`),
    s(2, "", "หลังโปสการ์ด", `
<div class="tp-back tp-paper"><p class="tp-en" style="position:absolute;left:50px;top:24px">POST CARD</p>
<div class="tp-msg tp-hand" data-animate><h2>ถึงเพื่อนร่วมทริปทุกคน</h2><p style="font-size:19px">หกวันนี้เราจะขับวนรอบแม่ฮ่องสอนตามเข็มนาฬิกา เช้าบนดอยหนาวถึง 8 องศา</p><p style="font-size:19px">เตรียมเสื้อกันหนาวตัวหนาไว้ คืนที่ปางอุ๋งเรานอนเต็นท์ริมทะเลสาบกัน</p><p class="tp-sign" style="font-size:19px">พี่ต้น หัวหน้าทริป</p></div>
<div class="tp-div" aria-hidden="true"></div>
<svg class="d" viewBox="0 0 310 190" aria-hidden="true"><g transform="translate(170 6)"><rect width="128" height="160" fill="${PAPER}" stroke="#c9d5d3" stroke-width="2"/><svg x="10" y="10" width="108" height="112" viewBox="0 0 108 112">${scene("mount", 108, 112)}</svg><text x="64" y="148" text-anchor="middle" font-family="Gloock,serif" font-size="20" fill="${REDD}">15</text></g>${[56, 44, 32].map((r) => `<circle cx="150" cy="90" r="${r}" fill="none" stroke="${BLUE}" stroke-width="2.5" opacity=".7"/>`).join("")}${[0, 1, 2, 3].map((i) => `<path d="M190 ${62 + i * 14}q20 -8 40 0t40 0t40 0" fill="none" stroke="${BLUE}" stroke-width="2.5" opacity=".7"/>`).join("")}</svg>
<ul class="tp-addr"><li>ถึง <b>เพื่อนร่วมทริป 8 คน</b></li><li>ออก 20 ธ.ค. 2569 เวลา 06:00 ประตูท่าแพ</li><li>รถตู้ 2 คัน ระยะทางรวม <b>${km} กม.</b></li><li>กลับถึงเชียงใหม่ 25 ธ.ค. 2569 บ่ายสาม</li></ul></div>`),
    s(3, "", "สามภาพที่ต้องส่ง", `
${[["lake", 440, 300, 2, "ปางอุ๋งตอนเช้า", "หมอกลงก่อนพระอาทิตย์ขึ้น"], ["mist", 70, 112, -2.5, "ทะเลหมอกดอยอินทนนท์", "ออกจากที่พัก 05:10"], ["sun", 770, 84, -1.2, "แดดเย็นที่ปาย", "จุดชมวิว 17:30"]].map(([t, x, y, r, a, b]) => `<div class="tp-pc tp-paper" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><svg class="d" viewBox="0 0 436 236" data-animate aria-hidden="true">${scene(t, 436, 236)}</svg><p><b>${a}</b> · ${b}</p></div>`).join("")}
<div style="left:70px;top:486px;width:340px"><h2 data-words>สามภาพ<br>ที่ต้องส่งกลับบ้าน</h2></div>
<p style="left:920px;top:470px;width:300px" data-animate>นัดถ่ายรูปกลุ่มทั้งสามจุด แล้วพิมพ์เป็นโปสการ์ดแจกทุกคนหลังทริป</p>`),
    s(4, "", "งบต่อคน", `
<div style="left:64px;top:96px;width:440px"><h2 data-words>ค่าใช้จ่ายต่อคน<br>แปดดวงบนแผ่นเดียว</h2><p data-animate>แต่ละดวงคือหนึ่งก้อนในงบ ดวงที่หายไปคือบ่ายวันอิสระที่ไม่ต้องจ่าย</p>
<p class="tp-total" style="margin-top:24px" data-animate>${total.toLocaleString("en-US")} บาท</p><p data-animate>รวมทุกดวง ต่อคน ชำระเข้ากองกลางก่อนวันออกเดินทาง</p></div>
<div class="tp-sheet tp-paper" data-animate>${stamps.map((x, i) => x ? `<div class="tp-st" style="--c:${[REDD, BLUE, "#8a5a00"][i % 3]}"><div><svg class="d" viewBox="0 0 160 76" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene(x[2], 160, 76)}</svg><b>${x[1].toLocaleString("en-US")}</b><span>${x[0]}</span></div></div>` : `<div class="tp-gone">ดวงนี้ถูกฉีกไป<br>บ่ายวันอิสระ 0 บาท</div>`).join("")}</div>`),
    s(5, "", "ป้ายกระเป๋ารายวัน", `
<div style="left:64px;top:62px;width:760px"><h2 data-words>หกป้าย หกวัน ${km} กิโลเมตร</h2></div>
<svg class="d tp-tagart" style="left:0;top:0;width:1280px;height:${H}px" viewBox="0 0 1280 ${H}" data-animate aria-hidden="true"><path d="M0 150${days.map((_, i) => `Q${TX(i) + TWD / 2 - 60} ${TY(i) - 30} ${TX(i) + TWD / 2} ${TY(i) + 22}`).join("")}Q1240 160 1280 140" fill="none" stroke="#8a6a3a" stroke-width="3"/>
${days.map((_, i) => { const x = TX(i), y = TY(i), w = TWD; return `<path d="M${x + 30} ${y}h${w - 60}l30 34V${y + 400}H${x}V${y + 34}z" transform="translate(4 8)" fill="#1e3a4a" opacity=".12"/><path d="M${x + 30} ${y}h${w - 60}l30 34V${y + 400}H${x}V${y + 34}z" fill="${tagFill[i]}"/><circle cx="${x + w / 2}" cy="${y + 22}" r="11" fill="${DESK}" stroke="#c9a24a" stroke-width="5"/>`; }).join("")}</svg>
<div class="tp-tags" style="left:0;top:0;width:1280px;height:0">${days.map(([r, k, t, n], i) => `<div class="tp-tag ${tagFill[i] === KRAFT ? "" : "tp-on"}" data-animate style="position:absolute;left:${TX(i) + 12}px;top:${TY(i) + 56}px;--bg:${tagFill[i]}"><i>DAY ${i + 1}</i><b>${20 + i}</b><span>ธันวาคม</span><strong>${r.split(" → ").map((w) => `<span class="nobr">${w}</span>`).join(" → ")}</strong>${k} กม. · ${t}<span class="tp-hand">${n}</span></div>`).join("")}</div>`),
    s(6, "", "ด่านประทับตรา", `
<div class="tp-pass" data-animate><div class="tp-pages"><svg viewBox="0 0 1036 566" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<path d="M0 ${30 + i * 34}q20 -8 40 0${"t40 0".repeat(12)}" fill="none" stroke="#bfe0e2" stroke-width="1.2"/><path d="M518 ${46 + i * 34}q20 7 40 0${"t40 0".repeat(12)}" fill="none" stroke="#f4d9c4" stroke-width="1.2"/>`).join("")}<rect x="44" y="200" width="120" height="150" rx="8" fill="#d5ece8"/><circle cx="104" cy="250" r="30" fill="#9bbfc4"/><path d="M58 350a46 52 0 0 1 92 0z" fill="#9bbfc4"/></svg>
<div class="tp-data"><p class="tp-en">TRIP PASSPORT</p><h2 data-words style="font-size:34px">ห้าด่านที่ต้อง<br>ประทับให้ครบ</h2><dl style="margin-left:150px"><dt>กลุ่ม</dt><dd>ลูปแม่ฮ่องสอน 2569</dd><dt>สมาชิก</dt><dd>8 คน</dd><dt>หัวหน้าทริป</dt><dd>พี่ต้น</dd><dt>ใช้ได้ถึง</dt><dd>25 ธันวาคม 2569</dd></dl><p class="tp-mrz">P&lt;NORTH&lt;&lt;LOOP&lt;2569&lt;&lt;08</p></div>
<div class="tp-stamps">${pstamps.map(([p, d, sh, c, x, y, r]) => `<p class="tp-ps ${sh}" style="--c:${c};left:${x - 110}px;top:${y - 50}px;transform:rotate(${r}deg)"><small>${d}</small>${p}</p>`).join("")}</div></div></div>`),
    s(7, "", "จัดกระเป๋า", `
<svg class="d tp-lay" style="left:40px;top:30px;width:760px;height:620px" viewBox="0 0 760 680" data-animate role="img" aria-label="ของที่ต้องเตรียมวางเรียงจากมุมบน เจ็ดชิ้น">${kitArt.map(([x, y, g]) => `<g transform="translate(${x + 6} ${y + 8})" opacity=".14">${g.replace(/fill="[^"]+"/g, 'fill="#1e3a4a"').replace(/stroke="[^"]+"/g, 'stroke="#1e3a4a"')}</g><g transform="translate(${x} ${y})">${g}</g>`).join("")}</svg>
${kitArt.map(([x, y], i) => `<span class="tp-num" aria-hidden="true" style="left:${Math.round(73.5 + (x + numAt[i][0]) * 620 / 680 - 17)}px;top:${Math.round(30 + (y + numAt[i][1]) * 620 / 680 - 17)}px">${i + 1}</span>`).join("")}
<div style="left:860px;top:70px;width:360px"><h2 data-words>เก็บกระเป๋า<br>สำหรับเช้า 8 องศา</h2><ul class="tp-check" data-animate>${kit.map(([a, b], i) => `<li><b>${i + 1}</b><div>${a}<span>${b}</span></div></li>`).join("")}</ul></div>`),
    s(8, "", "ส่งใบตอบรับ", `
<div class="tp-env" data-animate><svg viewBox="0 0 780 500" aria-hidden="true"><rect width="780" height="500" fill="${PAPER}"/><svg width="780" height="18">${chev(780, 18)}</svg><svg y="482" width="780" height="18">${chev(780, 18)}</svg><svg width="18" height="500"><g transform="rotate(90) translate(0 -18)">${chev(500, 18)}</g></svg><svg x="762" width="18" height="500"><g transform="rotate(90) translate(0 -18)">${chev(500, 18)}</g></svg><path d="M18 18L390 250L762 18" fill="none" stroke="#e3ebe9" stroke-width="3"/><rect x="600" y="48" width="120" height="150" fill="${PAPER}" stroke="#c9d5d3" stroke-width="2"/><svg x="610" y="58" width="100" height="104" viewBox="0 0 100 104">${scene("lake", 100, 104)}</svg><text x="660" y="188" text-anchor="middle" font-family="Gloock,serif" font-size="18" fill="${REDD}">15</text>${[50, 38].map((r) => `<circle cx="590" cy="190" r="${r}" fill="none" stroke="${RED}" stroke-width="2.5" opacity=".7"/>`).join("")}<rect x="56" y="420" width="170" height="40" fill="${BLUE}"/><text x="141" y="447" text-anchor="middle" font-family="Gloock,serif" font-size="18" letter-spacing="3" fill="#fff">PAR AVION</text></svg>
<p class="tp-from">จาก พี่ต้น หัวหน้าทริป<br>ส่งตอบรับภายใน 30 พฤศจิกายน 2569</p>
<div class="tp-to"><h2 class="tp-hand" style="font-size:30px;color:${BLUE}">ตอบรับแล้วส่งกลับมา</h2><p class="tp-hand">LINE กลุ่ม <b>ลูปเหนือ 69</b><br>โทร 081-000-2569<br>โอนงบ ${total.toLocaleString("en-US")} บาท พร้อมแนบสลิป</p></div></div>`),
  ].join("\n"),
};
