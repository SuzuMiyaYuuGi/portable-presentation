// Mid-century Modern: a low teak sideboard runs along the bottom of every slide and keeps the facts in its drawers.
// Above it stands one drawn object: a starburst clock, furniture elevations, an atom, a Calder mobile, lamps, a fan deck, a house.
import { shellCss, slide } from "./_shell.mjs";
const id = "midcenturymodern", S = `[data-style="${id}"]`;
const O = "#e4572e", OD = "#b23a19", Y = "#f3a712", K = "#293241", P = "#f4efe6", W = "#fffdf8", T = "#8a5a35", TD = "#5e3b22", A = "#7a8b3a", C = "#256b75";
const N = 8;
const r = (v) => Math.round(v);
const rad = (a) => (a * Math.PI) / 180;
const s = (n, section, body, cls = "") => slide({ cls: "mc " + cls, brand: "FORMICA HOUSE · ตัวอย่าง", section, foot: "บ้านตัวอย่างไม้สักเก่า 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
// the sideboard: drawers [value, label, colour]; grid columns set the drawer widths
const ink = { [W]: K, [Y]: K, [OD]: "#fff", [K]: "#fff", [C]: "#fff", [A]: "#fff" };
const cab = (cols, drawers, cls = "") => `<div class="mc-cab ${cls}" style="grid-template-columns:${cols}" data-animate>${drawers.map(([v, l, c = W]) => `<div class="dr" style="--c:${c};--t:${ink[c]}"><b>${v}</b><span>${l}</span></div>`).join("")}</div>`;

// cover: starburst clock, boomerangs, a horizon
const burst = (() => {
  let d = "", balls = "";
  for (let i = 0; i < 24; i++) { const a = rad(i * 15), L = i % 2 ? 120 : 190; d += `M${r(900 + 70 * Math.cos(a))} ${r(230 + 70 * Math.sin(a))}L${r(900 + L * Math.cos(a))} ${r(230 + L * Math.sin(a))}`; if (!(i % 2)) balls += `<circle cx="${r(900 + L * Math.cos(a))}" cy="${r(230 + L * Math.sin(a))}" r="9"/>`; }
  return `<path d="${d}" stroke="${T}" stroke-width="5" stroke-linecap="round"/><g fill="${Y}">${balls}</g><circle cx="900" cy="230" r="70" fill="${W}" stroke="${K}" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${r(900 + 54 * Math.cos(rad(i * 30)))}" cy="${r(230 + 54 * Math.sin(rad(i * 30)))}" r="${i % 3 ? 3 : 6}" fill="${K}"/>`).join("")}<path d="M900 230L900 186M900 230L932 246" stroke="${O}" stroke-width="6" stroke-linecap="round"/><circle cx="900" cy="230" r="7" fill="${K}"/>`;
})();
const boom = (x, y, a, c) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-70 10C-60 -20 -10 -24 0 -6C10 -24 60 -20 70 10C50 0 20 4 0 22C-20 4 -50 0 -70 10Z" fill="${c}"/>`;

// elevations: scale 1.6 px per cm, floor at y 440
const F = 440, SC = 1.6;
const pieces = [
  ["L-62 เก้าอี้เลานจ์", 80, 72, 78, 150, (x) => `<path d="M${x} ${F - 70}C${x + 10} ${F - 30} ${x + 60} ${F - 40} ${x + 128} ${F - 66}L${x + 118} ${F - 80}C${x + 70} ${F - 56} ${x + 30} ${F - 60} ${x + 20} ${F - 125}C${x + 6} ${F - 124} ${x - 4} ${F - 110} ${x} ${F - 70}Z" fill="${O}"/><path d="M${x + 30} ${F - 50}L${x + 18} ${F}M${x + 100} ${F - 56}L${x + 116} ${F}" stroke="${TD}" stroke-width="6" stroke-linecap="round"/>`],
  ["T-90 โต๊ะกาแฟบูมเมอแรง", 120, 60, 40, 420, (x) => `<rect x="${x}" y="${F - 64}" width="192" height="12" rx="6" fill="${T}"/><path d="M${x + 24} ${F - 52}L${x + 10} ${F}M${x + 96} ${F - 52}V${F}M${x + 168} ${F - 52}L${x + 182} ${F}" stroke="${TD}" stroke-width="6" stroke-linecap="round"/>`],
  ["F-150 โคมตั้งพื้น", 45, 45, 150, 760, (x) => `<path d="M${x + 36} ${F - 6}V${F - 190}" stroke="${K}" stroke-width="5"/><path d="M${x + 8} ${F - 190}L${x + 22} ${F - 240}H${x + 50}L${x + 64} ${F - 190}Z" fill="${Y}"/><path d="M${x + 8} ${F}H${x + 64}" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`],
  ["C-45 เก้าอี้ทานข้าว", 45, 50, 82, 1000, (x) => `<path d="M${x + 8} ${F - 131}H${x + 64}V${F - 110}H${x + 8}Z" fill="${C}"/><path d="M${x + 12} ${F - 110}V${F - 70}M${x + 60} ${F - 110}V${F - 70}" stroke="${TD}" stroke-width="5"/><path d="M${x} ${F - 72}H${x + 72}V${F - 62}H${x}Z" fill="${C}"/><path d="M${x + 8} ${F - 62}L${x + 2} ${F}M${x + 64} ${F - 62}L${x + 70} ${F}" stroke="${TD}" stroke-width="5" stroke-linecap="round"/>`],
];
const dims = pieces.map(([, w, , h, x]) => {
  const W2 = w * SC, H2 = h * SC;
  return `<path d="M${x} ${F - H2 - 22}H${x + W2}M${x} ${F - H2 - 30}v16M${x + W2} ${F - H2 - 30}v16M${x + W2 + 18} ${F}V${F - H2}M${x + W2 + 10} ${F}h16M${x + W2 + 10} ${r(F - H2)}h16" stroke="${K}" stroke-width="1.2"/><text x="${r(x + W2 / 2)}" y="${r(F - H2 - 30)}" text-anchor="middle">${w}</text><text x="${r(x + W2 + 26)}" y="${r(F - H2 / 2)}">${h}</text>`;
}).join("");

// atom: four materials as electrons, radius follows share
const mats = [["ไม้สักเก่า", 72, T], ["ผ้าบุขนแกะ", 14, OD], ["ทองเหลือง", 9, Y], ["ลามิเนตฟอร์ไมกา", 5, C]];
console.assert(mats.reduce((a, m) => a + m[1], 0) === 100, "materials must add up to 100%");
const atom = (() => {
  let o = "";
  [0, 60, 120].forEach((a) => { o += `<ellipse cx="640" cy="250" rx="210" ry="66" transform="rotate(${a} 720 230)" fill="none" stroke="${K}" stroke-width="3"/>`; });
  const at = [[0, 30], [60, 200], [120, 330], [0, 210]];
  mats.forEach(([, v, c], i) => { const [rot, t] = at[i], x = 210 * Math.cos(rad(t)), y = 66 * Math.sin(rad(t)), q = rad(rot); o += `<circle cx="${r(720 + x * Math.cos(q) - y * Math.sin(q))}" cy="${r(230 + x * Math.sin(q) + y * Math.cos(q))}" r="${r(6.5 * Math.sqrt(v))}" fill="${c}" stroke="${K}" stroke-width="2"/>`; });
  return o + `<circle cx="720" cy="230" r="34" fill="${O}"/><circle cx="706" cy="220" r="14" fill="${Y}"/><circle cx="732" cy="242" r="12" fill="${K}"/>`;
})();

// Calder mobile: every arm balances weight x distance, shapes' area follows the votes
const votes = [["L-62 เก้าอี้เลานจ์", 480, O], ["S-160 ไซด์บอร์ด", 360, K], ["F-150 โคมตั้งพื้น", 240, Y], ["T-90 โต๊ะกาแฟ", 120, C]];
const KR = 58 / Math.sqrt(480);
const arm = (x, y, L, wl, wr) => { const dl = (L * wr) / (wl + wr); return [x - dl, x + (L - dl), y]; };
const [a1l, a1r] = arm(640, 150, 560, 480, 720), [a2l, a2r] = arm(a1r, 222, 380, 360, 360), [a3l, a3r] = arm(a2r, 292, 240, 240, 120);
console.assert(Math.abs((640 - a1l) * 480 - (a1r - 640) * 720) < 1 && Math.abs((a2r - a3l) * 240 - (a3r - a2r) * 120) < 1, "mobile arms must balance");
const hangs = [[a1l, 150, 480, O, "c"], [a2l, 222, 360, K, "h"], [a3l, 292, 240, Y, "l"], [a3r, 292, 120, C, "c"]];
const mobile = `<path d="M640 0V150M${r(a1r)} 150V222M${r(a2r)} 222V292" stroke="${K}" stroke-width="2"/><path d="M${r(a1l)} 150Q640 138 ${r(a1r)} 150M${r(a2l)} 222Q${r(a1r)} 212 ${r(a2r)} 222M${r(a3l)} 292Q${r(a2r)} 284 ${r(a3r)} 292" stroke="${K}" stroke-width="3.5" fill="none"/>` + hangs.map(([x, y, w, c, sh]) => {
  const R = KR * Math.sqrt(w), cy = y + 46 + R;
  const shape = sh === "c" ? `<circle cx="${r(x)}" cy="${r(cy)}" r="${r(R)}" fill="${c}"/>` : sh === "h" ? `<path d="M${r(x - R * 1.13)} ${r(cy - R * 0.5)}A${r(R * 1.13)} ${r(R * 1.13)} 0 0 0 ${r(x + R * 1.13)} ${r(cy - R * 0.5)}Z" fill="${c}"/>` : `<path d="M${r(x)} ${r(cy - R * 1.25)}C${r(x + R * 1.2)} ${r(cy - R * 0.4)} ${r(x + R * 0.9)} ${r(cy + R)} ${r(x)} ${r(cy + R)}C${r(x - R * 0.9)} ${r(cy + R)} ${r(x - R * 1.2)} ${r(cy - R * 0.4)} ${r(x)} ${r(cy - R * 1.25)}Z" fill="${c}"/>`;
  return `<path d="M${r(x)} ${y}V${r(cy - (sh === "h" ? R * 0.5 : R))}" stroke="${K}" stroke-width="1.5"/><circle cx="${r(x)}" cy="${y}" r="4" fill="${K}"/>${shape}`;
}).join("");

// floor lamps, heights grow with the timeline
const lamps = [[250, 190, "2568"], [640, 270, "2569"], [1030, 350, "2570"]];
const lampArt = lamps.map(([x, h], i) => `<path d="M${x - 90} 450L${x - 40} ${450 - h + 70}H${x + 40}L${x + 90} 450Z" fill="${Y}" opacity=".22"/><path d="M${x} 450V${450 - h + 40}" stroke="${K}" stroke-width="5"/><path d="M${x - 26} 450L${x} ${450 - 40}L${x + 26} 450" stroke="${K}" stroke-width="4" fill="none"/><path d="M${x - 40} ${450 - h + 70}L${x - 26} ${450 - h + 10}H${x + 26}L${x + 40} ${450 - h + 70}Z" fill="${[OD, C, Y][i]}"/>`).join("");

// colour-way fan deck around a rivet
const fanC = [["ส้มอิฐ", O], ["มัสตาร์ด", Y], ["อะโวคาโด", A], ["ฟ้าทะเล", C], ["กรมท่า", K], ["แซลมอน", "#f2a490"], ["ครีมนม", "#efe3c8"], ["ไม้สัก", T]];
const fan = fanC.map(([, c], i) => `<g transform="rotate(${-63 + i * 18} 640 430)"><rect x="606" y="90" width="68" height="350" rx="6" fill="${W}" stroke="${K}" stroke-opacity=".25"/><rect x="612" y="96" width="56" height="160" rx="3" fill="${c}"/><rect x="612" y="262" width="56" height="60" fill="${c}" opacity=".6"/><rect x="612" y="328" width="56" height="40" fill="${c}" opacity=".3"/></g>`).join("") + `<circle cx="640" cy="412" r="12" fill="${K}"/><circle cx="640" cy="412" r="5" fill="${Y}"/>`;

// house section with a butterfly roof
const house = `<path d="M120 440H1160" stroke="${K}" stroke-width="4"/><path d="M180 140L640 210L1100 120" stroke="${K}" stroke-width="10" fill="none" stroke-linejoin="round"/>
<path d="M200 143V440M640 210V440M1080 123V440M640 300H1080M200 300H420M420 300V440" stroke="${K}" stroke-width="4" fill="none"/>
<path d="M204 150L636 214V436H204Z" fill="${Y}" opacity=".16"/><path d="M644 214L1076 128V296H644Z" fill="${C}" opacity=".14"/><path d="M644 304H1076V436H644Z" fill="${O}" opacity=".12"/>
<path d="M470 330h120v54h-120zM480 384v52M580 384v52" fill="${O}" stroke="${TD}" stroke-width="4"/><rect x="250" y="390" width="120" height="16" fill="${T}"/><path d="M262 406v30M358 406v30" stroke="${TD}" stroke-width="4"/><path d="M720 400h200v36h-200z" fill="${T}"/><path d="M760 266h140v30h-140z" fill="${K}"/><path d="M960 220v76M940 220h40" stroke="${K}" stroke-width="4"/><circle cx="560" cy="240" r="14" fill="${Y}"/><path d="M560 214v12" stroke="${K}" stroke-width="2"/>`;

export default {
  id, name: "Mid-century Modern", category: "lifestyle", register: "luxury", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&family=Sarabun:wght@400;500;700;800&display=swap",
  icons: [["armchair", "fill"]],
  routing: {
    useWhen: "เปิดตัวเฟอร์นิเจอร์ บ้านตัวอย่าง ร้านของแต่งบ้าน สตูดิโอออกแบบภายในที่อยากได้อารมณ์ยุค 1950–60",
    fonts: "Josefin Sans EN · Sarabun TH",
    grammar: "ตู้ไซด์บอร์ดไม้สักแถบล่างเก็บข้อมูลไว้ในลิ้นชัก วัตถุวาดด้านบน นาฬิกาสตาร์เบิร์สต์ โมบายสมดุล โคมตั้งพื้น พัดสี ภาพตัดบ้านหลังคาผีเสื้อ",
    avoid: "การ์ดลอย เงาฟุ้ง และสีนีออน",
  },
  css: shellCss(id, { a1: O, a2: K, a3: Y, bg0: P, bg1: W, ink: K, muted: "#596170", line: "rgba(41,50,65,.2)", soft: "#ead9bf" },
    { display: '"Josefin Sans","Sarabun",sans-serif', stage: 676, sans: '"Sarabun","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:60px;top:20px}
html${S}${S} .footer{height:44px;right:60px}
${S} .header .mark{width:28px;height:28px;color:${O}}
@media(min-width:721px){${S} .brand-text{display:flex;gap:16px;align-items:baseline}}
${S} .brand-text strong{font:700 14px/1.3 "Josefin Sans","Sarabun",sans-serif;letter-spacing:.2em}
${S} .brand-text span{font-size:13px;text-transform:none;letter-spacing:0;color:#596170}
${S} h1{font-size:60px;font-weight:800;line-height:1.36}
${S} h2{font-size:40px;font-weight:800;line-height:1.38}
${S} p{font-size:17px}
${S} .en{font:700 15px/1.4 "Josefin Sans","Sarabun",sans-serif;letter-spacing:.24em;color:${OD};text-transform:uppercase}
${S} .content>.mc-t{left:60px;top:66px;width:560px}
${S} .mc-cab{left:60px;top:470px;width:1160px;height:156px;display:grid;gap:6px;padding:8px;background:${T};border-top:10px solid ${TD};border-radius:4px 4px 0 0}
${S} .mc-cab::before,${S} .mc-cab::after{content:"";position:absolute;bottom:-50px;left:70px;width:14px;height:50px;background:${TD};transform:skewX(10deg);border-radius:0 0 4px 4px}
${S} .mc-cab::after{left:auto;right:70px;transform:skewX(-10deg)}
${S} .dr{position:relative;display:flex;flex-direction:column;justify-content:center;padding:18px 18px 10px;background:var(--c);color:var(--t);border-radius:3px}
${S} .dr::after{content:"";position:absolute;left:50%;top:8px;width:30px;height:6px;margin-left:-15px;border-radius:3px;background:${TD}}
${S} .dr b{font:700 22px/1.35 "Josefin Sans","Sarabun",sans-serif}
${S} .dr span{font-size:15px;line-height:1.45}
@keyframes mcIn{from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:mcIn;animation-duration:.75s}
${S} .mc-art{left:0;top:0;width:1280px;height:470px}
/* 1 */
${S} .mc-c1{left:60px;top:110px;width:600px}
${S} .mc-c1 h1,${S} .mc-c8 h2{margin-top:16px}
${S} .mc-c1 p{margin-top:12px;font-size:19px}
/* 2 */
${S} .mc-art text{font:600 15px "Josefin Sans","Sarabun",sans-serif;fill:${K}}
/* 4 */
${S} .mc-note{left:60px;top:150px;width:240px;font-size:15px;color:#596170}
/* 5 */
${S} .mc-yr{top:0;width:240px}
${S} .mc-yr b{font:700 30px/1.3 "Josefin Sans","Sarabun",sans-serif;color:${OD}}
/* 8 */
${S} .mc-mb{left:440px;top:90px;width:400px;height:380px}
${S} .mc-c8{left:860px;top:150px;width:360px}

@media(max-width:720px){
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .mc-art,${S} .mc-mb{height:260px;padding:0;overflow:hidden}
  ${S} .mc-cab{height:auto;display:grid;grid-template-columns:1fr 1fr!important;margin:0 16px 40px;padding:6px!important}
  ${S} .mc-cab::before,${S} .mc-cab::after{display:none}
  ${S} .dr{padding:20px 12px 10px}
  ${S} .mc-yr{width:auto}
}
`,
  slides: [
    s(1, "บ้านตัวอย่าง", `
<svg class="d mc-art" viewBox="0 0 1280 470" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path d="M0 440H1280" stroke="${K}" stroke-width="3"/><path d="M560 440a110 110 0 0 1 220 0z" fill="${Y}" opacity=".5"/>${burst}${boom(700, 90, -18, O)}${boom(1170, 380, 24, C)}${boom(560, 60, 8, K)}</svg>
<div class="mc-c1"><p class="en">Formica House · 1962 collection</p><h1 data-words>บ้านที่ทำจาก<br>ไม้สักเก่า</h1><p data-animate>เฟอร์นิเจอร์ 24 ชิ้นจากไม้สักรื้อถอน จัดวางในบ้านจริงหนึ่งหลังให้เข้าไปนั่งได้ทุกตัว</p></div>
${cab("1.3fr 1fr 1fr 1fr", [["3–25 เมษายน 2570", "เปิดให้ชมบ้านตัวอย่าง", Y], ["10:00–18:00 น.", "ทุกวัน ยกเว้นวันพุธ"], ["เข้าชมฟรี", "นั่งลองได้ทุกตัว", K], ["บ้านเลขที่ 62", "ซอยไม้สัก 3", OD]])}`),
    s(2, "แบบด้านหน้า", `
<div class="mc-t"><h2 data-words>สี่ชิ้นในห้องนั่งเล่น</h2></div>
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" role="img" aria-label="แบบด้านหน้าเฟอร์นิเจอร์สี่ชิ้นพร้อมเส้นบอกขนาดเป็นเซนติเมตร"><path d="M100 ${F}H1200" stroke="${K}" stroke-width="3"/>${pieces.map((p) => p[5](p[4])).join("")}<g aria-hidden="true">${dims}</g></svg>
${cab("1fr 1fr 1fr 1fr", pieces.map(([n, w, d, h], i) => [`${w} × ${d} × ${h}`, `${n} · กว้าง×ลึก×สูง ซม.`, [OD, Y, K, C][i]]))}`),
    s(3, "วัสดุ", `
<div class="mc-t" style="top:80px;width:320px"><h2 data-words>สี่วัสดุ<br>หนึ่งแกน</h2><p data-animate style="margin-top:10px">สัดส่วนน้ำหนักวัสดุของทั้งคอลเลกชัน</p></div>
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" role="img" aria-label="แผนภาพอะตอม วงโคจรสามวง อิเล็กตรอนสี่ลูกแทนวัสดุ ไม้สักเก่า 72 ผ้าบุ 14 ทองเหลือง 9 ลามิเนต 5 เปอร์เซ็นต์">${atom}</svg>
${cab("2.2fr 1fr 1fr 1fr", mats.map(([n, v, c]) => [`${v}%`, n, c === T ? W : c === OD ? OD : c]))}`),
    s(4, "คะแนนโหวต", `
<div class="mc-t" style="top:62px;width:420px"><h2 data-words>โมบายที่ถ่วงด้วยคะแนน</h2></div>
<p class="mc-note" data-animate>ขนาดแต่ละชิ้นเท่ากับคะแนน แขนทุกข้างถ่วงกันได้จริง น้ำหนักคูณระยะเท่ากันทั้งสองฝั่ง</p>
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" role="img" aria-label="โมบายแขวนสามชั้น เก้าอี้เลานจ์ 480 คะแนน ไซด์บอร์ด 360 โคมตั้งพื้น 240 โต๊ะกาแฟ 120">${mobile}</svg>
${cab("1fr 1fr 1fr 1fr", votes.map(([n, v, c]) => [`${v} คะแนน`, n, c === O ? OD : c]))}`),
    s(5, "เส้นทางคอลเลกชัน", `
<div class="mc-t" style="left:60px;top:62px;width:400px"><h2 data-words>สามปี สามโคม</h2></div>
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" role="img" aria-label="โคมตั้งพื้นสามต้นสูงขึ้นตามปี 2568 2569 และ 2570">${lampArt}<path d="M60 450H1220" stroke="${K}" stroke-width="3"/></svg>
${lamps.map(([x, h, y], i) => `<p class="mc-yr" style="left:${x + 54}px;top:${450 - h + 6}px"><b>${y}</b></p>`).join("")}
${cab("1fr 1fr 1fr", [["ร่างแบบ 40 แผ่น", "2568 · เก็บไม้สักจากบ้าน 6 หลัง"], ["ต้นแบบ 6 ชิ้น", "2569 · นั่งทดสอบ 200 ครั้ง", Y], ["ผลิต 300 ชิ้น", "2570 · ส่งมอบเดือนพฤษภาคม", OD]])}`),
    s(6, "สีของคอลเลกชัน", `
<div class="mc-t" style="top:70px;width:340px"><h2 data-words>แปดสี<br>จากพัดเดียว</h2><p data-animate style="margin-top:10px">ทุกสีใช้กับผ้าบุ ลามิเนต และหน้าลิ้นชักได้</p></div>
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" aria-hidden="true">${fan}</svg>
<ul class="mc-key" style="left:960px;top:96px;width:260px;list-style:none;margin:0;padding:0;columns:2;font-size:16px;line-height:2" data-animate>${fanC.map(([n, c]) => `<li><i style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${c};margin-right:8px;vertical-align:-2px"></i>${n}</li>`).join("")}</ul>
${cab("1fr 1fr 1fr 1fr 1fr", [["MC-01", "ส้มอิฐ · ผ้าบุ", OD], ["MC-02", "มัสตาร์ด · ลิ้นชัก", Y], ["MC-04", "ฟ้าทะเล · ลามิเนต", C], ["MC-07", "ครีมนม · ผนัง"], ["+ 4 สี", "สั่งตัวอย่างผ้าได้ฟรี", K]])}`),
    s(7, "ภาพตัดบ้าน", `
<svg class="d mc-art" data-animate viewBox="0 0 1280 470" role="img" aria-label="ภาพตัดบ้านหลังคาผีเสื้อ ห้องนั่งเล่นเพดานสูง ห้องนอนชั้นบน ครัวชั้นล่าง และห้องทำงาน">${house}</svg>
<div class="mc-t" style="left:60px;top:62px;width:500px"><h2 data-words>หลังคาผีเสื้อ ห้าห้อง</h2></div>
<p style="left:250px;top:250px;width:300px;font-weight:700" aria-hidden="true">ห้องนั่งเล่น</p><p style="left:240px;top:330px;width:160px;font-size:15px" aria-hidden="true">ห้องทำงาน</p><p style="left:690px;top:230px;width:200px;font-weight:700" aria-hidden="true">ห้องนอน</p><p style="left:690px;top:330px;width:200px;font-weight:700" aria-hidden="true">ครัวและโต๊ะทานข้าว</p>
${cab("1.4fr 1fr 1fr 1fr 1fr", [["ห้องนั่งเล่น 42 ตร.ม.", "เพดานสูง 5.2 ม.", Y], ["ห้องนอน 24 ตร.ม.", "ชั้นบน"], ["ครัว 30 ตร.ม.", "เปิดสู่สวน", OD], ["ห้องทำงาน 12 ตร.ม.", "ใต้บันได"], ["รวม 168 ตร.ม.", "บนที่ดิน 62 ตร.ว.", K]])}`),
    s(8, "แวะมาที่บ้าน", `
<svg class="d mc-mb" data-animate viewBox="0 0 400 380" role="img" aria-label="กลักไม้ขีดเปิดฝา ด้านในมีไม้ขีดสิบก้าน"><path d="M60 170L80 20H320L340 170Z" fill="${OD}"/><path d="M60 170H340V360H60Z" fill="${K}"/><path d="M60 300H340V330H60Z" fill="#6b5a4a"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${98 + i * 22} 296V196" stroke="#e8d7b8" stroke-width="8"/><ellipse cx="${98 + i * 22}" cy="190" rx="7" ry="10" fill="${O}"/>`).join("")}${boom(200, 90, 0, Y)}<circle cx="200" cy="90" r="8" fill="${W}"/></svg>
<div class="mc-c8"><p class="en">See you at no. 62</p><h2 data-words>แวะมานั่ง<br>ให้ครบทุกตัว</h2></div>
${cab("1fr 1fr", [["บ้านเลขที่ 62 ซอยไม้สัก 3", "จอดรถได้ 8 คัน หน้าบ้าน", Y], ["นัดชมรอบส่วนตัว", "โทร 02 000 1962 · 3–25 เม.ย. 2570", K]])}`),
  ].join("\n"),
};
