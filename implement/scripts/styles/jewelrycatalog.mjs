// Jewelry Catalog: a velvet tray under spotlights. Each slide holds one or a few objects in pools of light,
// with lot captions hanging underneath like an auction catalogue. Gems are drawn facet by facet.
import { shellCss, slide } from "./_shell.mjs";
const id = "jewelrycatalog", S = `[data-style="${id}"]`;
const G = "#c9a227", I = "#f8f0ff", M = "#d3c3df", V = "#150d20", P = "#241735", Q = "#3b2750", E = "#2a1640";
const N = 8;
const r = (v) => Math.round(v);
const rad = (a) => (a * Math.PI) / 180;
const pt = (cx, cy, R, a) => `${r(cx + R * Math.cos(rad(a)))} ${r(cy + R * Math.sin(rad(a)))}`;
const s = (n, section, body, cls = "") => slide({ cls: `jw jw${n} ${cls}`, brand: "AURELIA OBJECTS · ตัวอย่าง", section, kicker: "AUCTION XII", foot: "ประมูลประกายฤดูร้อน · ข้อมูลสมมติ", n, total: N }, body, n === 1);

// round brilliant seen from above: table, star, kite and upper girdle facets
const WHITE = ["#ffffff", "#e9def7", "#c4b0de", "#8f78b8", "#f4ecff", "#5e4a85", "#d8c9ee"];
const brilliant = (cx, cy, R, pal = WHITE, sw = 1.2) => {
  const T = 0.53 * R, St = 0.74 * R; let o = "";
  const tv = (k) => k * 45 + 22.5, c = (i) => pal[i % pal.length];
  for (let k = 0; k < 8; k++) {
    const a = tv(k), b = tv(k + 1), m = a + 22.5;
    o += `<path d="M${pt(cx, cy, T, a)}L${pt(cx, cy, St, m)}L${pt(cx, cy, T, b)}Z" fill="${c(k * 3 + 1)}"/>`;
    o += `<path d="M${pt(cx, cy, T, a)}L${pt(cx, cy, St, a - 22.5)}L${pt(cx, cy, R, a)}L${pt(cx, cy, St, a + 22.5)}Z" fill="${c(k * 5 + 2)}"/>`;
    o += `<path d="M${pt(cx, cy, St, m)}L${pt(cx, cy, R, a)}L${pt(cx, cy, R, m)}Z" fill="${c(k * 2 + 3)}"/><path d="M${pt(cx, cy, St, m)}L${pt(cx, cy, R, m)}L${pt(cx, cy, R, b)}Z" fill="${c(k * 4 + 5)}"/>`;
  }
  const tab = Array.from({ length: 8 }, (_, k) => pt(cx, cy, T, tv(k))).join("L");
  return `<g stroke="#3b2750" stroke-width="${sw}" stroke-linejoin="round">${o}<path d="M${tab}Z" fill="${pal === WHITE ? "#f1e9fb" : pal[0]}"/></g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${G}" stroke-width="${sw * 1.5}"/>`;
};
const octa = (cx, cy, R, f, sw = 1) => { const o = Array.from({ length: 8 }, (_, k) => pt(cx, cy, R, k * 45 + 22.5)), t = Array.from({ length: 8 }, (_, k) => pt(cx, cy, R * 0.55, k * 45 + 22.5)); return `<path d="M${o.join("L")}Z" fill="${f}" stroke="${G}" stroke-width="${sw * 1.5}"/><path d="M${t.join("L")}Z${o.map((q, k) => `M${t[k]}L${q}`).join("")}" fill="#fff" fill-opacity=".35" stroke="#8f78b8" stroke-width="${sw}"/>`; };
const tint = (h) => [h, "#ffffff", h, "#e9def7", h, "#c4b0de", h];
const spark = (x, y, k) => `<path class="jw-tw" d="M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z" fill="#fff"/>`;

// lot 14: sapphire necklace, a parabola with graduated stones
const NX = (t) => 120 + t * 1040, NY = (t) => 84 + 196 * (1 - (2 * t - 1) ** 2);
const beads = Array.from({ length: 49 }, (_, i) => i / 48).map((t) => `<circle cx="${r(NX(t))}" cy="${r(NY(t))}" r="5"/>`).join("");
const stones = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map((t, i) => {
  const k = 4 - Math.abs(i - 3), x = NX(t), y = NY(t) + 10 + k * 4, w = 12 + k * 5;
  return `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${w + 5}" ry="${w * 1.3 + 5}" fill="${G}"/><ellipse cx="${r(x)}" cy="${r(y)}" rx="${w}" ry="${r(w * 1.3)}" fill="#2945a8"/><path d="M${r(x - w * 0.6)} ${r(y - w * 0.4)}L${r(x)} ${r(y - w * 1.1)}L${r(x + w * 0.6)} ${r(y - w * 0.4)}L${r(x)} ${r(y + w * 1.1)}Z" fill="#5b78e0" stroke="#1b2f7a"/>`;
}).join("");

// 4C panels
const cutSide = (() => {
  const W = 360, x0 = 40, gy = 150, tw = 0.57 * W, ch = ((W - tw) / 2) * Math.tan(rad(34.5)), pd = (W / 2) * Math.tan(rad(40.8));
  const depth = ((ch + 6 + pd) / W) * 100;
  return { depth: depth.toFixed(1), svg: `<path d="M${x0 + (W - tw) / 2} ${r(gy - ch)}H${r(x0 + (W + tw) / 2)}L${x0 + W} ${gy}V${gy + 6}L${x0 + W / 2} ${r(gy + 6 + pd)}L${x0} ${gy + 6}V${gy}Z" fill="#e9def7" stroke="${G}" stroke-width="2"/><path d="M${x0} ${gy + 6}L${x0 + W / 2} ${r(gy + 6 + pd)}L${x0 + W} ${gy + 6}M${x0 + W * 0.25} ${gy + 6}L${x0 + W / 2} ${r(gy + 6 + pd)}L${x0 + W * 0.75} ${gy + 6}M${r(x0 + (W - tw) / 2)} ${r(gy - ch)}L${x0 + W * 0.3} ${gy}M${r(x0 + (W + tw) / 2)} ${r(gy - ch)}L${x0 + W * 0.7} ${gy}" stroke="#8f78b8" fill="none"/><path d="M${r(x0 + (W - tw) / 2)} ${r(gy - ch - 20)}H${r(x0 + (W + tw) / 2)}M${x0 + W + 20} ${r(gy - ch)}V${r(gy + 6 + pd)}" stroke="${M}" stroke-dasharray="4 4"/>` };
})();
const colors = [["D", "#ffffff"], ["E", "#fbfaf6"], ["F", "#f6f3ea"], ["G", "#f1ebd6"], ["H", "#ece2c0"], ["K", "#e3d09a"]];
const grades = ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1"];
const carats = [[0.5, 5.1], [1, 6.4], [2.01, 8.1], [3, 9.3]];

// ring sizes: circumference in mm, inner diameter = C / pi, 10 px per mm
const sizes = [48, 50, 52, 54, 56], RX0 = 140, RB = 520;
const rings = sizes.map((c, i) => {
  const d = c / Math.PI, cx = 240 + i * 200, rr = (d * 10) / 2, cy = 300;
  return { c, d, cx, svg: `<circle cx="${cx}" cy="${cy}" r="${r(rr + 5)}" fill="none" stroke="${G}" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="${r(rr + 8)}" fill="none" stroke="#f1d77a" stroke-width="1.5"/>${i === 2 ? octa(cx, r(cy - rr - 22), 16, "#e9def7", 0.8) : ""}<path d="M${r(cx - rr)} ${cy}V${RB}M${r(cx + rr)} ${cy}V${RB}" stroke="${M}" stroke-dasharray="3 5" stroke-width="1"/><path d="M${r(cx - rr)} ${RB - 16}H${r(cx + rr)}" stroke="${G}" stroke-width="2"/>` };
});
const ruler = (() => {
  let t = "";
  for (let mm = 0; mm <= 100; mm++) { const x = RX0 + mm * 10, h = mm % 10 ? (mm % 5 ? 10 : 18) : 28; t += `M${x} ${RB}v${h}`; }
  return `<rect x="${RX0 - 20}" y="${RB}" width="1040" height="64" fill="#e9dcb8"/><path d="${t}" stroke="${V}" stroke-width="1.2"/><g font-family="Cinzel,serif" font-size="13" fill="${V}" text-anchor="middle">${Array.from({ length: 11 }, (_, i) => `<text x="${RX0 + i * 100}" y="${RB + 50}">${i * 10}</text>`).join("")}</g>`;
})();

// honeycomb: 28 stones in the sale, one cell each
const kinds = [["ไพลิน", 9, "#3557c4"], ["ทับทิม", 7, "#b3203a"], ["มรกต", 5, "#1f8a5b"], ["สปิเนลชมพู", 4, "#d0458f"], ["ทัวร์มาลีนพาราอิบา", 3, "#2fb3a6"]];
const cells = kinds.flatMap(([, n, c]) => Array(n).fill(c));
console.assert(cells.length === 28, "honeycomb must hold 28 stones");
const comb = `<defs><path id="jwHx" d="M${Array.from({ length: 6 }, (_, k) => pt(0, 0, 46, k * 60 + 30)).join("L")}Z" fill="${P}" stroke="${G}" stroke-opacity=".6"/><g id="jwSt"><path d="M-18 -22H18L26 -10V10L18 22H-18L-26 10V-10Z" stroke="#fff" stroke-opacity=".5"/><path d="M-12 -12H12V12H-12Z" fill="#fff" fill-opacity=".18"/></g></defs>` + cells.map((c, i) => {
  const col = i % 7, row = Math.floor(i / 7), cx = 120 + col * 84 + (row % 2) * 42, cy = 150 + row * 74;
  return `<use href="#jwHx" x="${cx}" y="${cy}"/><use href="#jwSt" x="${cx}" y="${cy}" fill="${c}"/>`;
}).join("");

// price by carat: octagon area follows the estimate
const prices = [[0.5, 85000], [1, 260000], [1.5, 450000], [2, 720000], [3, 1380000]];
const KP = 150 / Math.sqrt(1380000), PB = 470;
let px = 110;
const octs = prices.map(([ct, p]) => {
  const R = KP * Math.sqrt(p), cx = px + R; px += 2 * R + 44;
  const cy = PB - R, o = Array.from({ length: 8 }, (_, k) => pt(cx, cy, R, k * 45 + 22.5)).join("L"), t = Array.from({ length: 8 }, (_, k) => pt(cx, cy, R * 0.55, k * 45 + 22.5)).join("L");
  return { ct, p, cx, R, svg: `<path d="M${o}Z" fill="${Q}" stroke="${G}" stroke-width="2"/><path d="M${t}Z" fill="#e9def7" fill-opacity=".85" stroke="${G}"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${pt(cx, cy, R * 0.55, k * 45 + 22.5)}L${pt(cx, cy, R, k * 45 + 22.5)}" stroke="${G}" stroke-opacity=".7"/>`).join("")}` };
});

// guilloche edge for the certificate
const guil = (() => {
  let o = "";
  for (let k = 0; k < 3; k++) {
    const ph = (k * Math.PI * 2) / 3; let t = "", b = "", l = "", rr = "";
    for (let x = 0; x <= 760; x += 14) { t += `${x ? "L" : "M"}${x} ${r(14 + 8 * Math.sin(x / 10 + ph))}`; b += `${x ? "L" : "M"}${x} ${r(486 + 8 * Math.sin(x / 10 + ph))}`; }
    for (let y = 0; y <= 500; y += 14) { l += `${y ? "L" : "M"}${r(14 + 8 * Math.sin(y / 10 + ph))} ${y}`; rr += `${y ? "L" : "M"}${r(746 + 8 * Math.sin(y / 10 + ph))} ${y}`; }
    o += t + b + l + rr;
  }
  let ros = "";
  for (let i = 0; i <= 144; i++) { const a = (i / 144) * Math.PI * 2, rr2 = 46 + 14 * Math.cos(a * 9); ros += `${i ? "L" : "M"}${r(660 + rr2 * Math.cos(a))} ${r(400 + rr2 * Math.sin(a))}`; }
  return `<rect width="760" height="500" fill="#f4eee2"/><path d="${o}" fill="none" stroke="#7a5f9e" stroke-width=".8"/><rect x="34" y="34" width="692" height="432" fill="none" stroke="${G}" stroke-width="1.5"/><path d="${ros}Z" fill="none" stroke="#7a5f9e" stroke-width=".8"/><circle cx="660" cy="400" r="22" fill="#7a5f9e"/>`;
})();

export default {
  id, name: "Jewelry Catalog", category: "product", register: "luxury", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Noto+Serif+Thai:wght@300;400;500;600&display=swap",
  icons: [["diamond", "light"]],
  routing: {
    useWhen: "แคตตาล็อกเครื่องประดับ ประมูลอัญมณี เปิดตัวคอลเลกชันจิวเวลรี ร้านทองและนาฬิกาที่ต้องการให้ชิ้นงานอยู่ใต้สปอตไลต์",
    fonts: "Cinzel EN · Noto Serif Thai TH",
    grammar: "ถาดกำมะหยี่ม่วงเข้ม วงสปอตไลต์รองรับชิ้นงาน คำอธิบายห้อยใต้ชิ้นแบบล็อตประมูล อัญมณีวาดทีละเหลี่ยม แท็บ 4C รังผึ้งอัญมณี ใบรับรองลายกิโยเช",
    avoid: "ตารางยาว ภาพถ่ายพื้นขาว และกราฟแท่งธรรมดา",
  },
  css: shellCss(id, { a1: G, a2: "#3b1d5a", a3: "#e8c7ff", bg0: V, bg1: P, ink: I, muted: M, line: "rgba(232,199,255,.24)", soft: Q },
    { display: '"Cinzel","Noto Serif Thai",serif', stage: 668, sans: '"Noto Serif Thai","Leelawadee UI",serif' }) + String.raw`
${S} .slide{background:radial-gradient(ellipse 34% 46% at var(--sx,50%) var(--sy,46%),#4a3266 0,#2c1c42 45%,rgba(21,13,32,0) 100%),radial-gradient(ellipse 30% 40% at var(--tx,-20%) var(--ty,50%),#3a2654 0,rgba(21,13,32,0) 100%),repeating-linear-gradient(115deg,rgba(255,255,255,.012) 0 2px,rgba(0,0,0,0) 2px 5px),${V}}
${S} .jw2{--sx:50%;--sy:30%}${S} .jw3{--sx:28%;--sy:56%}${S} .jw4{--sx:50%;--sy:42%}${S} .jw5{--sx:30%;--sy:44%;--tx:82%;--ty:40%}${S} .jw6{--sx:50%;--sy:52%}${S} .jw7{--sx:72%;--sy:56%;--tx:20%;--ty:70%}${S} .jw8{--sx:50%;--sy:50%}
html${S}${S} .header{left:48px;right:48px;top:20px;width:auto;padding-bottom:10px;border-bottom:1px solid rgba(201,162,39,.4)}
html${S}${S} .footer{left:48px;right:48px;height:52px;justify-content:space-between}
${S} .header .mark{width:28px;height:28px;color:${G}}
${S} .brand-text strong{font:600 14px/1.3 "Cinzel","Noto Serif Thai",serif;letter-spacing:.2em;color:${G}}
${S} .brand-text span{font-size:13px;text-transform:none;letter-spacing:0;color:${M}}
${S} .header .kicker{font:600 14px/1.3 "Cinzel","Noto Serif Thai",serif;letter-spacing:.3em;color:${M};background:none;border:0;padding:0}
${S} h1{font-size:66px;font-weight:500;line-height:1.4}
${S} h2{font-size:36px;font-weight:500;line-height:1.45}
${S} h3{font-size:20px;font-weight:500;color:${I};font-family:var(--sans)}
${S} p{font-size:16px;font-weight:300}
${S} .jw-lot{font:600 14px/1.4 "Cinzel","Noto Serif Thai",serif;letter-spacing:.28em;color:${G};display:block}
${S} .jw-est{font-size:15px;color:${M}}
@keyframes jwIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none;filter:none}}
@keyframes jwTw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:jwIn;animation-duration:.8s}
${S} .jw-tw{transform-box:fill-box;transform-origin:center;animation:jwTw 3.2s ease-in-out infinite}
${S} .content>h2{left:48px;top:78px;width:560px}

/* 1 · brilliant */
${S} .jw-gem{left:370px;top:68px;width:540px;height:540px}
${S} .jw-h1{left:0;top:270px;width:1280px;display:flex;justify-content:space-between;padding:0 48px}
${S} .jw-h1>span{width:320px}${S} .jw-h1>span+span{text-align:right}
${S} .jw-c1{left:340px;top:600px;width:600px;text-align:center;font-size:16px;color:${M}}
/* 2 · necklace */
${S} .jw-neck{left:0;top:0;width:1280px;height:668px}
${S} .jw-tag{width:220px;padding-top:10px;border-top:1px solid ${G}}
${S} .jw-main{left:460px;top:378px;width:360px;text-align:center}
${S} .jw-main h2{font-size:32px}
/* 3 · 4C */
${S} .jw-tabs{left:48px;top:84px;width:1184px;height:570px}
${S} .jw-tabs [role=tablist]{justify-content:flex-end;margin:0}
${S} .jw-tabs [role=tab]{border-radius:2px;border-color:rgba(201,162,39,.5);font:500 15px/1.4 var(--sans);color:${I}}
${S} .jw-tabs [role=tab][aria-selected=true]{background:${G};color:${V}}
${S} .jw-pn{display:grid;grid-template-columns:600px 1fr;gap:40px;align-items:center;height:500px}
${S} .jw-pn svg{width:600px;height:440px}
${S} .jw-pn h3{font-size:30px;font-family:var(--display);color:${I}}
${S} .jw-pn p{margin-top:12px;font-size:17px}
${S} .jw-pn dl{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;margin:20px 0 0;font-size:16px}
${S} .jw-pn dt{color:${G};font-family:"Cinzel","Noto Serif Thai",serif}${S} .jw-pn dd{margin:0}
${S} .jw-h3t{left:48px;top:84px;width:520px}
/* 4 · ruler */
${S} .jw-rule{left:0;top:0;width:1280px;height:668px}
${S} .jw-rs{left:0;top:0;width:1280px;height:668px}
${S} .jw-rs>*{position:absolute;width:140px;text-align:center}
${S} .jw-rs b{display:block;font:600 22px/1.3 "Cinzel","Noto Serif Thai",serif;color:${I}}
${S} .jw-rs span{font-size:15px;color:${M}}
/* 5 · honeycomb */
${S} .jw-comb{left:40px;top:60px;width:720px;height:440px}
${S} .jw-key{left:800px;top:150px;width:420px;list-style:none;margin:0;padding:0}
${S} .jw-key li{display:grid;grid-template-columns:20px 1fr auto;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(232,199,255,.2);font-size:17px}
${S} .jw-key i{width:16px;height:16px;transform:rotate(45deg)}
${S} .jw-key b{font:600 26px/1.3 "Cinzel","Noto Serif Thai",serif;color:${G}}
${S} .jw-c5{left:80px;top:520px;width:640px}
/* 6 · exploded setting */
${S} .jw-set{left:0;top:0;width:1280px;height:668px}
${S} .jw-pt{width:300px}
${S} .jw-pt.r{text-align:right}
/* 7 · carat price */
${S} .jw-pr{left:0;top:0;width:1280px;height:668px}
${S} .jw-pl{left:0;top:0;width:1280px;height:668px}
${S} .jw-pl>*{position:absolute;top:${PB + 18}px;width:200px;text-align:center}
${S} .jw-pl b{display:block;font:600 22px/1.3 "Cinzel","Noto Serif Thai",serif;color:${I}}
${S} .jw-pl span{font-size:15px;color:${M}}
/* 8 · certificate */
${S} .jw-cert{left:260px;top:84px;width:760px;height:500px;color:#2a1640}
${S} .jw-cert svg{position:absolute;inset:0;width:760px;height:500px}
${S} .jw-cert>div{position:absolute;left:70px;top:62px;width:520px}
${S} .content .jw-cert p{color:#2a1640;font-weight:400}
${S} .jw-cert .jw-lot{color:#6b4f9a}
${S} .jw-cert h2{font-size:30px;color:#2a1640;margin:6px 0 12px}
${S} .jw-cert dl{display:grid;grid-template-columns:150px 1fr;gap:4px 16px;margin:0;font-size:16px}
${S} .jw-cert dt{color:#5d4a73}${S} .jw-cert dd{margin:0;font-weight:500}
${S} .jw-c8{left:260px;top:600px;width:760px;text-align:center;color:${M}}

@media(max-width:720px){
  ${S} h1{font-size:34px}${S} h2{font-size:28px}
  ${S} .jw-gem,${S} .jw-neck,${S} .jw-rule,${S} .jw-set,${S} .jw-pr{height:300px;padding:0}
  ${S} .jw-gem{order:-1}
  ${S} .jw-h1{justify-content:center;flex-wrap:wrap;gap:0 12px}${S} .jw-h1>span{width:auto}
  ${S} .jw-tabs{height:auto}${S} .jw-tabs [role=tablist]{justify-content:flex-start}
  ${S} .jw-pn{grid-template-columns:1fr;height:auto;gap:12px}${S} .jw-pn svg{width:100%;height:240px}
  ${S} .jw-rs,${S} .jw-pl{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px}
  ${S} .jw-rs>*,${S} .jw-pl>*{position:static;width:auto;text-align:left}
  ${S} .jw-comb{height:280px;padding:0}
  ${S} .jw-pt.r{text-align:left}
  ${S} .jw-cert{height:auto;margin:0 12px;padding:0!important;background:#f4eee2}
  ${S} .jw-cert svg{display:none}${S} .jw-cert>div{position:static;width:auto;padding:24px 20px}
  ${S} .jw-cert dl{grid-template-columns:1fr 1fr}
}
`,
  slides: [
    s(1, "แคตตาล็อก", `
<svg class="d jw-gem" data-animate viewBox="0 0 540 540" role="img" aria-label="เพชรทรงกลมเจียระไนแบบบริลเลียนต์ มองจากด้านบน">${brilliant(270, 270, 250, WHITE, 1.4)}${spark(150, 120, 22)}${spark(410, 380, 14)}</svg>
<h1 class="jw-h1" data-words><span>ประกาย</span><span>ฤดูร้อน</span></h1>
<p class="jw-c1" data-animate>การประมูลครั้งที่ 12 · วันเสาร์ที่ 20 มีนาคม 2570 · 64 ล็อต</p>`),
    s(2, "ล็อต 14", `
<svg class="d jw-neck" data-animate viewBox="0 0 1280 668" role="img" aria-label="สร้อยคอไพลินเจ็ดเม็ด เม็ดกลางใหญ่ที่สุด ไล่ขนาดลงสองข้าง"><g fill="#e9def7" stroke="${G}" stroke-width="1.2">${beads}</g>${stones}<path d="M${r(NX(0.5))} ${r(NY(0.5) + 76)}V368M${r(NX(0.2))} ${r(NY(0.2) + 36)}V390M${r(NX(0.8))} ${r(NY(0.8) + 36)}V390" stroke="${G}" stroke-width="1"/></svg>
<div class="jw-main" data-animate><span class="jw-lot">LOT 14</span><h2>สร้อยคอไพลินเจ็ดเม็ด</h2><p class="jw-est">เม็ดกลาง 6.12 กะรัต ไม่ผ่านการเผา<br>ราคาประเมิน 1,800,000–2,400,000 บาท</p></div>
<div class="jw-tag" style="left:${r(NX(0.2) - 110)}px;top:396px" data-animate><h3>ไพลินเม็ดข้าง 6 เม็ด</h3><p>รวม 9.40 กะรัต ไล่ขนาดสองข้าง</p></div>
<div class="jw-tag" style="left:${r(NX(0.8) - 110)}px;top:396px" data-animate><h3>ทองคำขาว 18K</h3><p>ยาว 42 ซม. ตะขอซ่อนใต้เม็ดท้าย</p></div>
<p class="jw-est" style="left:440px;top:560px;width:400px;text-align:center">ชมของจริงได้ 17–19 มีนาคม 2570 ที่ห้องชมชั้น 9</p>`),
    s(3, "หลัก 4C", `
<div class="jw-h3t"><h2 data-words>อ่าน 4C ของ LOT 22</h2></div>
<div class="tabs jw-tabs" data-animate><div role="tablist" aria-label="หลัก 4C"><button role="tab" aria-selected="true" aria-controls="jwC1" id="jwT1">การเจียระไน</button><button role="tab" aria-selected="false" aria-controls="jwC2" id="jwT2" tabindex="-1">สี</button><button role="tab" aria-selected="false" aria-controls="jwC3" id="jwT3" tabindex="-1">ความสะอาด</button><button role="tab" aria-selected="false" aria-controls="jwC4" id="jwT4" tabindex="-1">น้ำหนัก</button></div>
<div role="tabpanel" id="jwC1" aria-labelledby="jwT1" class="jw-pn"><svg viewBox="0 0 460 360" role="img" aria-label="ภาพด้านข้างเพชร หน้าโต๊ะ 57 เปอร์เซ็นต์ มุมบน 34.5 องศา มุมล่าง 40.8 องศา">${cutSide.svg}</svg><div><h3>Excellent</h3><p>หน้าโต๊ะกว้างพอให้แสงเข้า มุมล่างสะท้อนแสงกลับขึ้นด้านบนเกือบทั้งหมด</p><dl><dt>TABLE</dt><dd>57% ของความกว้าง</dd><dt>CROWN</dt><dd>มุม 34.5°</dd><dt>PAVILION</dt><dd>มุม 40.8°</dd><dt>DEPTH</dt><dd>${cutSide.depth}% ของความกว้าง</dd></dl></div></div>
<div role="tabpanel" id="jwC2" aria-labelledby="jwT2" class="jw-pn" hidden><svg viewBox="0 0 600 360" role="img" aria-label="เพชรหกเม็ดเรียงจากสี D ใสที่สุด ถึง K อมเหลือง LOT 22 อยู่ที่สี F">${colors.map(([g, c], i) => octa(60 + i * 96, 170, 40, c) + (g === "F" ? `<circle cx="${60 + i * 96}" cy="170" r="50" fill="none" stroke="${G}" stroke-width="3"/>` : "") + `<text x="${60 + i * 96}" y="270" fill="${I}" font-family="Cinzel,serif" font-size="26" text-anchor="middle" aria-hidden="true">${g}</text>`).join("")}</svg><div><h3>F · ไร้สี</h3><p>เกรดเริ่มจาก D ที่ใสที่สุด ยิ่งไล่ไปทาง K ยิ่งอมเหลือง สี F แทบแยกจาก D ไม่ออกด้วยตาเปล่า</p></div></div>
<div role="tabpanel" id="jwC3" aria-labelledby="jwT3" class="jw-pn" hidden><svg viewBox="0 0 600 360" role="img" aria-label="เพชรมองจากด้านบน มีตำหนิเล็กสองจุด เกรด VS1">${brilliant(170, 180, 150, WHITE, 1)}<circle cx="210" cy="140" r="6" fill="none" stroke="#c0396b" stroke-width="2.5"/><path d="M120 220l14 -6l8 10" fill="none" stroke="#c0396b" stroke-width="2.5"/>${grades.map((g, i) => `<rect x="360" y="${30 + i * 44}" width="200" height="36" fill="${g === "VS1" ? G : Q}"/><text x="460" y="${54 + i * 44}" fill="${g === "VS1" ? V : I}" font-family="Cinzel,serif" font-size="17" text-anchor="middle" aria-hidden="true">${g}</text>`).join("")}</svg><div><h3>VS1</h3><p>ตำหนิเล็กสองจุด มองเห็นเมื่อขยาย 10 เท่า วงสีแดงในภาพคือตำแหน่งจริงตามใบรับรอง</p></div></div>
<div role="tabpanel" id="jwC4" aria-labelledby="jwT4" class="jw-pn" hidden><svg viewBox="0 0 600 360" role="img" aria-label="เพชรสี่ขนาด 0.5 กะรัต 5.1 มม. 1 กะรัต 6.4 มม. 2.01 กะรัต 8.1 มม. 3 กะรัต 9.3 มม.">${(() => { let x = 20; return carats.map(([ct, mm]) => { const R = mm * 15 / 2, cx = x + R; x += 2 * R + 22; return octa(r(cx), 190, r(R), "#e9def7") + (ct === 2.01 ? `<circle cx="${r(cx)}" cy="190" r="${r(R + 8)}" fill="none" stroke="${G}" stroke-width="3"/>` : "") + `<text x="${r(cx)}" y="${r(190 + R + 40)}" fill="${I}" font-family="Cinzel,serif" font-size="18" text-anchor="middle" aria-hidden="true">${ct} ct</text>`; }).join(""); })()}</svg><div><h3>2.01 กะรัต</h3><p>เส้นผ่านศูนย์กลาง 8.1 มม. น้ำหนักเพิ่มสองเท่า แต่หน้ากว้างขึ้นเพียงราวหนึ่งในสี่</p></div></div></div>`),
    s(4, "เบอร์แหวน", `
<h2 data-words>วัดเบอร์แหวนบนไม้บรรทัดเดียว</h2>
<svg class="d jw-rule" data-animate viewBox="0 0 1280 668" role="img" aria-label="แหวนห้าเบอร์ วัดเส้นผ่านศูนย์กลางด้านในบนไม้บรรทัดมิลลิเมตร">${rings.map((x) => x.svg).join("")}${ruler}</svg>
<div class="jw-rs">${rings.map(({ c, d, cx }) => `<p style="left:${cx - 70}px;top:270px"><b>เบอร์ ${c}</b><span>⌀ ${d.toFixed(1)} มม.</span></p>`).join("")}</div>
<p class="jw-est" style="left:120px;top:600px;width:1040px;text-align:center">เบอร์แหวนคือเส้นรอบวงด้านในเป็นมิลลิเมตร หารด้วย π จะได้เส้นผ่านศูนย์กลางที่วัดบนไม้บรรทัด</p>`),
    s(5, "อัญมณีสี", `
<svg class="d jw-comb" data-animate viewBox="60 90 640 300" role="img" aria-label="รังผึ้ง 28 ช่อง ไพลิน 9 ทับทิม 7 มรกต 5 สปิเนลชมพู 4 ทัวร์มาลีนพาราอิบา 3">${comb}</svg>
<div style="left:800px;top:70px;width:420px"><h2 data-words>28 เม็ดสี<br>ในรอบนี้</h2></div>
<ul class="jw-key" style="top:230px" data-animate>${kinds.map(([n, k, c]) => `<li><i style="background:${c}"></i>${n}<b>${k}</b></li>`).join("")}</ul>
<p class="jw-c5" data-animate>หนึ่งช่องคือหนึ่งเม็ด ทุกเม็ดมีใบรับรองแหล่งกำเนิดแนบในล็อต</p>`),
    s(6, "โครงหัวแหวน", `
<svg class="d jw-set" data-animate viewBox="0 0 1280 668" role="img" aria-label="ภาพแยกชิ้นแหวนจากบนลงล่าง เม็ดพลอย หนามเตย ฐานรองบ่า และตัวเรือน"><path d="M640 80V640" stroke="${M}" stroke-dasharray="4 6" stroke-opacity=".6"/>
<path d="M560 130H720L740 142L640 236L540 142Z" fill="#2945a8" stroke="${G}" stroke-width="1.5"/><path d="M590 118H690L720 130H560Z" fill="#5b78e0" stroke="${G}" stroke-width="1.5"/><path d="M540 142H740M600 142L640 236L680 142M590 118L600 142M690 118L680 142" stroke="#8fa6ee" fill="none"/>
${[-1, 1].map((sd) => `<path d="M${640 + sd * 40} 352C${640 + sd * 46} 320 ${640 + sd * 60} 300 ${640 + sd * 76} 278" stroke="${G}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M${640 + sd * 16} 356C${640 + sd * 18} 320 ${640 + sd * 22} 300 ${640 + sd * 28} 284" stroke="#9c7d1c" stroke-width="7" stroke-linecap="round" fill="none"/>`).join("")}<ellipse cx="640" cy="356" rx="44" ry="10" fill="none" stroke="${G}" stroke-width="5"/>
<ellipse cx="640" cy="430" rx="56" ry="13" fill="none" stroke="${G}" stroke-width="7"/><path d="M590 430V446M690 430V446" stroke="${G}" stroke-width="5"/><ellipse cx="640" cy="446" rx="50" ry="11" fill="none" stroke="#9c7d1c" stroke-width="4"/>
<ellipse cx="640" cy="560" rx="150" ry="52" fill="none" stroke="${G}" stroke-width="18"/><ellipse cx="640" cy="552" rx="150" ry="52" fill="none" stroke="#f1d77a" stroke-width="2"/>
<g stroke="${G}" stroke-width="1"><path d="M420 150H530M860 300H730M420 432H578M860 560H800"/></g></svg>
<div class="jw-pt r" style="left:110px;top:118px" data-animate><h3>เม็ดพลอย</h3><p>ไพลิน 2.40 กะรัต ทรงคุชชั่น</p></div>
<div class="jw-pt" style="left:870px;top:268px" data-animate><h3>หนามเตยสี่ขา</h3><p>ทองคำขาว ปลายขาหุ้มมุมพลอย</p></div>
<div class="jw-pt r" style="left:110px;top:400px" data-animate><h3>บ่าและฐานรอง</h3><p>เจาะช่องให้แสงลอดใต้พลอย</p></div>
<div class="jw-pt" style="left:870px;top:528px" data-animate><h3>ตัวเรือน</h3><p>หน้ากว้าง 2.2 มม. เบอร์ 52</p></div>
<h2 style="left:48px;top:560px;width:360px">ชิ้นส่วนของ LOT 31</h2>`),
    s(7, "ราคาตามกะรัต", `
<h2 data-words>หนักขึ้นสองเท่า<br>ราคาขึ้นเกือบสามเท่า</h2>
<svg class="d jw-pr" data-animate viewBox="0 0 1280 668" role="img" aria-label="ราคาประเมินเพชรสี F ความสะอาด VS1 พื้นที่แต่ละรูปเท่ากับราคา 0.5 กะรัต 85,000 บาท 1 กะรัต 260,000 บาท 1.5 กะรัต 450,000 บาท 2 กะรัต 720,000 บาท 3 กะรัต 1,380,000 บาท">${octs.map((o) => o.svg).join("")}<path d="M80 ${PB + 6}H1200" stroke="${G}" stroke-opacity=".5"/></svg>
<div class="jw-pl">${octs.map(({ ct, p, cx }) => `<p style="left:${r(cx - 100)}px"><b>${ct} กะรัต</b><span>${p.toLocaleString("en-US")} บาท<br>${Math.round(p / ct / 1000)}K ต่อกะรัต</span></p>`).join("")}</div>
<p class="jw-est" style="left:48px;top:206px;width:440px">ราคาประเมินเพชรกลมสี F ความสะอาด VS1 · พื้นที่ของแต่ละรูปเท่ากับราคา</p>`),
    s(8, "ใบรับรอง", `
<div class="jw-cert" data-animate><svg viewBox="0 0 760 500" aria-hidden="true">${guil}</svg><div><span class="jw-lot">AURELIA OBJECTS · CERTIFICATE</span><h2>ใบรับรองอัญมณี LOT 14</h2><dl><dt>เลขที่รายงาน</dt><dd>AO-2570-0314</dd><dt>ชนิด</dt><dd>ไพลินธรรมชาติ ไม่ผ่านการเผา</dd><dt>น้ำหนัก</dt><dd>6.12 กะรัต</dd><dt>รูปทรง</dt><dd>รี เจียระไนผสม</dd><dt>ขนาด</dt><dd>11.8 × 9.4 × 6.1 มม.</dd><dt>วันที่ออก</dt><dd>14 มีนาคม 2570</dd></dl></div></div>
<p class="jw-c8" data-animate>ประมูลวันเสาร์ที่ 20 มีนาคม 2570 เวลา 14:00 น. · ลงทะเบียนป้ายประมูลได้ถึง 18 มีนาคม</p>`),
  ].join("\n"),
};
