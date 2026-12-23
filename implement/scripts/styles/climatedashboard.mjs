// Climate Dashboard: a province silhouette always holds the left edge, the panels to its right have uneven gutters,
// and every chart is computed from the numbers printed beside it. Cover = warming stripes, signature = sea-level section.
import { shellCss, slide } from "./_shell.mjs";
const id = "climatedashboard", S = `[data-style="${id}"]`;
const T = "#0f766e", B = "#0369a1", A = "#f59e0b", K = "#123b3a", P = "#effaf5", W = "#ffffff", R = "#b42318", M = "#4c6a6b";
const N = 8;
const s = (n, section, body) => slide({ cls: "cd", brand: "BLUE CANOPY · ตัวอย่าง", section, foot: "รายงานภูมิอากาศชุมชน จังหวัดชายทุ่ง 2569 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f1 = (v) => Math.round(v * 10) / 10;
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

// the fictional province, coast at the lower left; one path reused on every slide
const MAP = "M62 18 L150 6 L212 38 L266 28 L294 92 L262 150 L286 214 L250 276 L272 332 L224 392 L152 412 L112 380 L62 398 L22 342 L42 282 L12 222 L34 160 L18 96Z";
const RIVER = "M268 40 C230 110 200 140 214 200 S160 300 118 386";
const map = (style, fill, extra = "", ink = K, river = B) => `<svg class="d cd-map" style="${style}" viewBox="0 0 300 420" aria-hidden="true"><path d="${MAP}" fill="${fill}" stroke="${ink}" stroke-width="${ink === K ? 2 : 4}" stroke-linejoin="round"/><path d="${RIVER}" fill="none" stroke="${river}" stroke-width="3" stroke-linecap="round"${ink === K ? "" : ' stroke-dasharray="6 6"'}/>${extra}</svg>`;

// Catmull-Rom to cubic Bezier
const smooth = (p, closed) => {
  const n = p.length, g = (i) => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d + (closed ? "Z" : "");
};

// 1 · warming stripes 2512–2569, anomaly against 2512–2541
const anom = Array.from({ length: 58 }, (_, i) => f1(-0.45 + 1.8 * Math.pow(i / 57, 1.7) + 0.22 * Math.sin(i * 1.7) + 0.12 * Math.sin(i * 0.53)));
anom[57] = 1.4;
const mix = (c1, c2, t) => "#" + [0, 2, 4].map((k) => Math.round(parseInt(c1.slice(1 + k, 3 + k), 16) * (1 - t) + parseInt(c2.slice(1 + k, 3 + k), 16) * t).toString(16).padStart(2, "0")).join("");
const stripe = (a) => a < 0 ? mix("#f4f8fb", "#08519c", Math.min(1, -a / 0.6)) : mix("#fbf1ec", "#8f0d14", Math.min(1, a / 1.5));
const sw = 1280 / 58;
const stripes = anom.map((a, i) => `<rect x="${(i * sw).toFixed(1)}" width="${(sw + 0.6).toFixed(1)}" height="664" fill="${stripe(a)}"/>`).join("");

// 2 · monthly mean temperature, three years on one radial spiral
const t69 = [26.1, 27.8, 30.2, 31.8, 31.0, 29.9, 29.4, 29.1, 28.7, 28.2, 27.0, 25.6];
const years = [["2549", -1.6, "#7fb8d6"], ["2559", -0.8, B], ["2569", 0, R]];
const rad = (t) => 30 + (t - 23) / (33 - 23) * 230;
const pt = (m, t) => { const a = (m / 12) * 2 * Math.PI - Math.PI / 2; return [310 + rad(t) * Math.cos(a), 310 + rad(t) * Math.sin(a)]; };
const spiral = years.map(([y, d, c]) => `<path d="${smooth(t69.map((t, m) => pt(m, f1(t + d - (m % 3) * 0.1 * (d < 0)))), true)}" fill="none" stroke="${c}" stroke-width="${y === "2569" ? 5 : 3}" stroke-linejoin="round"/>`).join("");
const spGrid = [24, 27, 30, 33].map((t) => `<circle cx="310" cy="310" r="${rad(t).toFixed(1)}" fill="none" stroke="${K}" stroke-opacity=".16"/><text x="316" y="${(310 - rad(t) - 4).toFixed(1)}" class="cd-tk">${t}°</text>`).join("")
  + MON.map((m, i) => { const [x, y] = pt(i, 34.2); return `<line x1="310" y1="310" x2="${pt(i, 33)[0].toFixed(1)}" y2="${pt(i, 33)[1].toFixed(1)}" stroke="${K}" stroke-opacity=".1"/><text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" class="cd-tk">${m}</text>`; }).join("");
const aprPt = pt(3, 31.8);

// 3 · rain hangs from the cloud band, dry days rise from the ground
const rain = [8, 14, 32, 78, 186, 142, 168, 214, 296, 184, 52, 10];
const dry = [29, 25, 22, 14, 6, 9, 8, 5, 2, 6, 18, 28];
const colW = 72;
const rainArt = rain.map((v, i) => { const x = 20 + i * colW, h = v / 296 * 280; return `<rect x="${x}" y="64" width="30" height="${h.toFixed(1)}" fill="${B}"/><text x="${x + 15}" y="${(64 + h + 18).toFixed(1)}" text-anchor="middle" class="cd-tk">${v}</text>`; }).join("")
  + dry.map((v, i) => { const x = 20 + i * colW + 34, h = v / 29 * 170; return `<rect x="${x}" y="${(600 - h).toFixed(1)}" width="30" height="${h.toFixed(1)}" fill="${A}"/><text x="${x + 15}" y="${(600 - h - 8).toFixed(1)}" text-anchor="middle" class="cd-tk">${v}</text>`; }).join("")
  + MON.map((m, i) => `<text x="${20 + i * colW + 32}" y="408" text-anchor="middle" class="cd-tk cd-mo">${m}</text>`).join("")
  + Array.from({ length: 22 }, (_, i) => `<circle cx="${i * 40 + 6}" cy="${30 + (i % 3) * 8}" r="${28 + (i * 7) % 16}" fill="#cfe3ee"/>`).join("");

// 4 · sea-level section: ground rises from the sea (left) inland; 1 m = 120 px
const Z0 = 470, Mpx = 120, Y = (m) => Z0 - m * Mpx;
const ground = [[0, -0.6], [140, -0.3], [230, 0.6], [400, 0.9], [560, 1.2], [700, 1.6], [860, 2.3], [900, 2.4]];
const gAt = (x) => { for (let i = 1; i < ground.length; i++) if (x <= ground[i][0]) { const [x0, y0] = ground[i - 1], [x1, y1] = ground[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return 2.4; };
const houses = [["บ้านริมคลอง", 260, 1.0, "140 ครัวเรือน"], ["ตลาดปากน้ำ", 430, 1.4, "62 แผงค้า"], ["สถานีอนามัย", 600, 1.8, "บริการ 9 หมู่บ้าน"], ["โรงเรียนบ้านโคก", 770, 2.6, "เด็ก 312 คน"]];
const scen = [["ต่ำ", 1.1, "#7fb8d6", 350], ["กลาง", 1.5, B, 515], ["สูง", 1.9, "#0b3d63", 695]]; // last: label x, over water between two houses
const hit = (h) => scen.filter(([, w]) => w > h[2]).length;
const house = ([, x, h]) => { const g = gAt(x), fy = Y(h); return `<g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M${x - 34} ${fy}V${Y(g)}M${x + 34} ${fy}V${Y(g)}" fill="none"/><rect x="${x - 44}" y="${fy - 52}" width="88" height="52" fill="${W}"/><path d="M${x - 54} ${fy - 50}L${x} ${fy - 92}L${x + 54} ${fy - 50}Z" fill="${hit([0, 0, h]) ? "#f6d2cd" : "#d7efe8"}"/><rect x="${x - 12}" y="${fy - 34}" width="24" height="34" fill="${K}"/></g>`; };
const seaArt = `<path d="M0 ${Y(scen[2][1])}H${(() => { for (let x = 0; x < 900; x += 2) if (gAt(x) >= scen[2][1]) return x; return 900; })()}V560H0Z" fill="#cfe3ee"/>`
  + `<path d="M${ground.map(([x, m]) => `${x} ${Y(m).toFixed(1)}`).join("L")}L900 560L0 560Z" fill="#c9b892"/><path d="M${ground.map(([x, m]) => `${x} ${Y(m).toFixed(1)}`).join("L")}" fill="none" stroke="${K}" stroke-width="3"/>`
  + Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 31) % 900}" cy="${Y(gAt((i * 31) % 900)) + 18 + (i * 13) % 50}" r="2.5" fill="#8a7752"/>`).join("")
  + scen.map(([, w, c, lx]) => { let xe = 0; while (xe < 900 && gAt(xe) < w) xe += 2; return `<path d="M0 ${Y(w)}H${xe}" stroke="${c}" stroke-width="3" stroke-dasharray="10 6"/><text x="${lx}" y="${Y(w) - 8}" text-anchor="middle" class="cd-tk">+${w} ม.</text>`; }).join("")
  + houses.map(house).join("")
  + [0, 1, 2].map((m) => `<path d="M880 ${Y(m)}h20" stroke="${K}"/><text x="868" y="${Y(m) + 5}" text-anchor="end" class="cd-tk">${m} ม.</text>`).join("");

// 5 · emission treemap, alternating binary split of the sorted values
const em = [["นาข้าว มีเทนจากแปลงน้ำขัง", 34, T], ["ขนส่งและเครื่องจักรเกษตร", 21, B], ["ไฟฟ้าในครัวเรือน", 16, "#0b3d63"], ["เผาในที่โล่ง", 15, R], ["ปศุสัตว์", 9, "#8a5a00"], ["ขยะชุมชน", 5, M]];
const tm = (items, x, y, w, h, out = []) => {
  if (items.length === 1) { out.push([...items[0], x, y, w, h]); return out; }
  const tot = items.reduce((a, b) => a + b[1], 0); let acc = 0, k = 0;
  while (k < items.length - 1 && acc + items[k][1] <= tot / 2 + 4) acc += items[k++][1];
  if (k === 0) acc = items[k++][1];
  const r = acc / tot;
  if (w >= h) { tm(items.slice(0, k), x, y, w * r, h, out); tm(items.slice(k), x + w * r, y, w * (1 - r), h, out); }
  else { tm(items.slice(0, k), x, y, w, h * r, out); tm(items.slice(k), x, y + h * r, w, h * (1 - r), out); }
  return out;
};
const tiles = tm(em, 0, 0, 860, 540);

// 6 · risk hexes, one per tambon
const hexes = [["ท่าแพรก", 5, "น้ำทะเลหนุน"], ["ปากน้ำแดง", 5, "น้ำทะเลหนุน"], ["บางสาคู", 4, "น้ำท่วมขัง"], ["คลองโคน", 3, "น้ำท่วมขัง"], ["หนองระกำ", 4, "แล้งต้นฤดู"], ["นาโพธิ์", 2, "แล้งต้นฤดู"], ["บ้านโคก", 3, "ไฟป่า"], ["ห้วยตะเคียน", 4, "แล้งยาว"], ["โคกกระทิง", 2, "ไฟป่า"], ["ดอนยาง", 1, "ลมพายุ"], ["หัวเขา", 3, "แล้งยาว"], ["ทุ่งเสลา", 1, "ลมพายุ"]];
const RISK = ["", "#d7efe8", "#9fd3c7", "#f5c46b", "#a84a12", "#b42318"];
const HW = 132, HH = 152;
const hexSvg = (c) => `<svg viewBox="0 0 132 152" aria-hidden="true"><path d="M66 2 130 39v74L66 150 2 113V39Z" fill="${c}" stroke="${P}" stroke-width="3"/></svg>`;
const hexTiles = hexes.map(([n, r, why], i) => { const row = Math.floor(i / 4), col = i % 4; return `<div class="cd-hx${r >= 4 ? " hot" : ""}" style="left:${col * HW + (row % 2) * HW / 2}px;top:${row * HH * 0.75}px">${hexSvg(RISK[r])}<b>${n}</b><span>ระดับ ${r}</span></div>`; }).join("");

// 7 · adaptation curve: measures sorted by loss avoided per baht
const meas = [["ระบบเตือนภัยล่วงหน้า", 4, 38], ["ปลูกป่าชายเลน 120 ไร่", 12, 41], ["ฝายชะลอน้ำ 18 จุด", 9, 22], ["ยกพื้นบ้าน 140 หลัง", 28, 30], ["กำแพงกันคลื่นคอนกรีต", 60, 26]];
let cx0 = 0, cy0 = 0;
const cum = [[0, 0], ...meas.map(([, c, v]) => [(cx0 += c), (cy0 += v)])];
const CX = (c) => 60 + c / 120 * 780, CY = (v) => 470 - v / 160 * 420;
const curve = cum.map(([c, v]) => [CX(c), CY(v)]);
const curveArt = [0, 40, 80, 120].map((c) => `<path d="M${CX(c)} 470V50" stroke="${K}" stroke-opacity=".12"/><text x="${CX(c)}" y="496" text-anchor="middle" class="cd-tk">${c}</text>`).join("")
  + [0, 40, 80, 120, 160].map((v) => `<path d="M60 ${CY(v)}H840" stroke="${K}" stroke-opacity=".12"/><text x="50" y="${CY(v) + 5}" text-anchor="end" class="cd-tk">${v}</text>`).join("")
  + `<path d="${smooth(curve, false)}L${CX(113)} 470L60 470Z" fill="${T}" fill-opacity=".14"/><path d="${smooth(curve, false)}" fill="none" stroke="${T}" stroke-width="5"/>`
  + `<path d="M${CX(25)} 470V${CY(101)}" stroke="${A}" stroke-width="3" stroke-dasharray="8 6"/>`
  + curve.slice(1).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i < 3 ? T : R}" stroke="${W}" stroke-width="3"/>`).join("");

// 8 · three commitment dials, needle angle = progress
const goals = [["ป่าชายเลนใหม่", 54, 120, "ไร่"], ["ลดจุดเผาในที่โล่ง", 38, 60, "%"], ["บ้านยกพื้นแล้ว", 35, 140, "หลัง"]];
const dial = ([, now, goal]) => { const f = now / goal, a = Math.PI * (1 - f), nx = 150 + 100 * Math.cos(a), ny = 150 - 100 * Math.sin(a);
  return `<svg class="d" viewBox="0 0 300 170" aria-hidden="true"><path d="M32 150A118 118 0 0 1 268 150" fill="none" stroke="#d7efe8" stroke-width="24"/><path d="M32 150A118 118 0 0 1 ${(150 + 118 * Math.cos(a)).toFixed(1)} ${(150 - 118 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${T}" stroke-width="26"/>${Array.from({ length: 11 }, (_, i) => { const b = Math.PI * (1 - i / 10); return `<path d="M${(150 + 136 * Math.cos(b)).toFixed(1)} ${(150 - 136 * Math.sin(b)).toFixed(1)}L${(150 + 146 * Math.cos(b)).toFixed(1)} ${(150 - 146 * Math.sin(b)).toFixed(1)}" stroke="${K}" stroke-width="2"/>`; }).join("")}<path d="M150 150L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="150" r="12" fill="${K}"/></svg>`; };
const pin = (x, y, n) => `<circle cx="${x}" cy="${y}" r="16" fill="${T}" stroke="${W}" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" fill="${W}" style="font:700 17px Barlow,Noto Sans Thai,sans-serif">${n}</text>`;

export default {
  id, name: "Climate Dashboard", category: "agriculture", register: "community", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700;800&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["thermometer-simple", "bold"]],
  routing: {
    useWhen: "รายงานภูมิอากาศชุมชน แผนปรับตัวระดับจังหวัดหรือลุ่มน้ำ สรุปความเสี่ยงให้ประชาคมและท้องถิ่น",
    fonts: "Barlow EN · Noto Sans Thai TH",
    grammar: "แผนที่จังหวัดยืนซ้ายทุกหน้า แผงข้อมูลช่องไฟไม่เท่ากัน แถบอุ่นขึ้นเต็มปก เกลียวอุณหภูมิ ภาพตัดระดับน้ำทะเลกับบ้าน แผนที่หกเหลี่ยม",
    avoid: "แผงการ์ดเท่ากันเรียงแถว กราฟที่ไม่มีตัวเลขกำกับ ภาพถ่ายภัยพิบัติเร้าอารมณ์",
  },
  css: shellCss(id, { a1: T, a2: B, a3: A, bg0: P, bg1: W, ink: K, muted: M, line: "rgba(18,59,58,.18)", soft: "#d7efe8" },
    { display: '"Barlow","Noto Sans Thai",sans-serif', sans: '"Noto Sans Thai","Barlow",sans-serif', stage: 664 }) + String.raw`
html${S}${S} .header{left:24px;top:16px;padding:6px 14px 6px 6px;background:${W};border:1px solid #a6d8d0;border-radius:4px}
${S} .header .mark{width:30px;height:30px;border-radius:3px;background:${T};color:#fff;font-size:18px}
${S} .brand-text strong{font:700 14px/1.3 Barlow,"Noto Sans Thai",sans-serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px;color:${M}}
html${S}${S} .footer span{color:${M}}
${S} h1{font-size:60px;font-weight:700;line-height:1.34}
${S} h2{font-size:36px;font-weight:700;line-height:1.34}
${S} h3{font-size:19px;font-weight:700;line-height:1.4}
${S} p{font-size:17px}
${S} .cd-tk{font:600 14px Barlow,"Noto Sans Thai",sans-serif;fill:${K}}
${S} .cd-mo{font-weight:800;letter-spacing:.06em}
${S} .num{font:800 64px/1.3 Barlow,"Noto Sans Thai",sans-serif;color:${K};display:block}
${S} .lbl{font:700 15px/1.4 Barlow,"Noto Sans Thai",sans-serif;letter-spacing:.1em;color:${T};text-transform:uppercase}
${S} .pane{background:${W};border-left:6px solid ${T};padding:18px 22px}
${S} .key{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:16px}
${S} .key li{display:flex;align-items:center;gap:10px}
${S} .key i{width:28px;height:6px;background:var(--c)}
@keyframes cdRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none;filter:none}}
@keyframes cdGrow{from{opacity:0;transform:scaleY(.2)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:cdRise;animation-duration:.7s}
${S} .slide.active .grow[data-animate]{animation-name:cdGrow;transform-origin:50% 0}

/* 1 cover */
${S} .c1-st{left:0;top:0;width:1280px;height:664px}
${S} .c1-title{left:520px;top:286px;width:700px;padding:30px 36px 32px;background:${K};color:#fff}
${S} .c1-title p{color:#d7efe8;margin-top:12px}
${S} .c1-yr{left:520px;top:220px;width:700px;display:flex;justify-content:space-between;font:800 22px/1.3 Barlow,"Noto Sans Thai",sans-serif;color:${K};padding:4px 12px;background:${W}}
/* 2 spiral */
${S} .c2-sp{left:330px;top:24px;width:620px;height:620px}
/* 4 section */
${S} .c4-sec{left:350px;top:104px;width:900px;height:560px}
${S} .c4-h{width:160px;font-size:15px;line-height:1.45;padding:8px 8px;background:${W};border-top:4px solid ${T}}
${S} .c4-h.wet{border-top-color:${R}}
${S} .c4-h b{display:block;font-size:16px}
/* 5 treemap */
${S} .c5-tm{left:372px;top:96px;width:860px;height:540px}
${S} .c5-tm>div{position:absolute;padding:14px 16px;color:#fff;border:3px solid ${P};box-sizing:border-box}
${S} .c5-tm b{display:block;font:800 40px/1.3 Barlow,"Noto Sans Thai",sans-serif}
${S} .c5-tm span{font-size:16px;line-height:1.45;display:block}
/* 6 hexes */
${S} .c6-hx{left:350px;top:110px;width:600px;height:500px}
${S} .cd-hx{position:absolute;width:132px;height:152px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${K}}
${S} .cd-hx svg{position:absolute;inset:0;width:100%;height:100%}
${S} .cd-hx b,${S} .cd-hx span{position:relative;font-size:15px;line-height:1.4}
${S} .cd-hx span{font-size:13px}
${S} .cd-hx.hot{color:#fff}
/* 7 curve */
${S} .c7-cv{left:330px;top:120px;width:880px;height:520px}
${S} .c7-pt{font-size:15px;line-height:1.4;width:170px;padding:4px 8px;background:${P}}
${S} .c7-pt b{display:block}
/* 8 dials */
${S} .c8-d{width:300px;text-align:center}
${S} .c8-d .num{font-size:44px;margin-top:-6px}

@media(max-width:720px){
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .cd-map{display:none}
  ${S} .c1-st{height:220px!important;padding:0!important;order:-1}
  ${S} .c1-yr{order:-1}
  ${S} .c2-sp{height:340px;padding:0 8px!important}
  ${S} .c4-sec{height:300px;padding:0!important}
  ${S} .content>.c4-h{margin:0 22px 8px}
  ${S} .c5-tm{height:auto;display:flex;flex-direction:column;gap:6px}
  ${S} .c5-tm>div{position:relative;inset:auto!important;width:auto!important;height:auto!important;min-height:calc(var(--v) * 4px)}
  ${S} .c6-hx{height:auto;display:flex;flex-wrap:wrap;justify-content:center;gap:4px 2px}
  ${S} .cd-hx{position:relative;inset:auto!important;width:104px;height:120px}
    ${S} .c7-cv{height:300px;padding:0 8px!important}
  ${S} .content>.c7-pt{margin:0 22px 6px}
  ${S} .c3-art{height:330px;padding:0 6px!important}
}
`,
  slides: [
    s(1, "ภาพรวมปี 2569", `
<svg class="d c1-st" viewBox="0 0 1280 664" preserveAspectRatio="none" role="img" aria-label="แถบอุณหภูมิรายปี 2512 ถึง 2569 สีน้ำเงินคือปีที่เย็นกว่าค่าเฉลี่ย 2512–2541 สีแดงคือปีที่ร้อนกว่า ปี 2569 สูงกว่า 1.4 องศา">${stripes}</svg>
${map("left:28px;top:110px;width:330px;height:462px", "none", "", "#fff", "#fff")}
<div class="c1-yr" aria-hidden="true"><span>2512</span><span>2569</span></div>
<div class="c1-title" data-animate><p class="lbl" style="color:#9fd3c7;margin:0 0 6px">จังหวัดชายทุ่ง · สถานีหนองระกำ</p><h1>ร้อนขึ้น 1.4 องศา<br>ในชั่วอายุคนเดียว</h1><p>หนึ่งแถบคือหนึ่งปี เทียบค่าเฉลี่ย 2512–2541 ปีล่าสุดคือแถบขวาสุด</p></div>`),

    s(2, "อุณหภูมิรายเดือน", `
${map("left:24px;top:96px;width:280px;height:392px", "#d7efe8", `<circle cx="168" cy="176" r="12" fill="${R}" stroke="#fff" stroke-width="3"/>`)}
<p style="left:28px;top:500px;width:280px;font-size:15px;color:${M}">สถานีหนองระกำ วัดทุกชั่วโมงตั้งแต่ปี 2512</p>
<svg class="d c2-sp grow" data-animate viewBox="0 0 620 620" role="img" aria-label="อุณหภูมิเฉลี่ยรายเดือนปี 2549 2559 และ 2569 วงนอกคือร้อนกว่า เมษายน 2569 เฉลี่ย 31.8 องศา">${spGrid}${spiral}<circle cx="${aprPt[0].toFixed(1)}" cy="${aprPt[1].toFixed(1)}" r="10" fill="${R}" stroke="#fff" stroke-width="3"/></svg>
<div style="left:980px;top:96px;width:270px" data-animate><p class="lbl">เมษายน 2569</p><span class="num" data-count="31.8" data-dec="1">31.8</span><h2 style="font-size:30px">องศาเฉลี่ยทั้งเดือน</h2></div>
<ul class="key" style="left:980px;top:420px;width:260px" data-animate><li style="--c:#7fb8d6"><i></i>ปี 2549</li><li style="--c:${B}"><i></i>ปี 2559</li><li style="--c:${R}"><i></i>ปี 2569 วงนอกสุด</li></ul>`),

    s(3, "ฝนและวันแล้ง", `
${map("left:24px;top:84px;width:200px;height:280px", W, `<path d="M40 300 L120 330 L160 410 L62 398 L22 342Z" fill="${A}" opacity=".7"/>`)}
<div style="left:28px;top:384px;width:300px" data-animate><h2>ฝนมาช้า<br>แต่ตกหนักขึ้น</h2><p style="margin-top:10px">ปี 2569 ฝนรวม 1,384 มม. กันยายนเดือนเดียว 296 มม. ส่วนมกราคมแล้งต่อเนื่อง 29 วัน</p></div>
<svg class="d c3-art grow" data-animate style="left:376px;top:0;width:880px;height:664px" viewBox="0 0 880 664" role="img" aria-label="ปริมาณฝนรายเดือนปี 2569 ห้อยจากเมฆ มกราคม 8 กุมภาพันธ์ 14 มีนาคม 32 เมษายน 78 พฤษภาคม 186 มิถุนายน 142 กรกฎาคม 168 สิงหาคม 214 กันยายน 296 ตุลาคม 184 พฤศจิกายน 52 ธันวาคม 10 มิลลิเมตร และจำนวนวันไม่มีฝนรายเดือน 29 25 22 14 6 9 8 5 2 6 18 28 วัน">${rainArt}<path d="M0 600H880" stroke="${K}" stroke-width="3"/></svg>
<ul class="key" style="left:28px;top:596px;width:330px;display:flex;gap:20px" data-animate><li style="--c:${B}"><i style="height:16px;width:16px"></i>ฝน มม.</li><li style="--c:${A}"><i style="height:16px;width:16px"></i>วันไม่มีฝน</li></ul>`),

    s(4, "ระดับน้ำทะเล", `
${map("left:24px;top:84px;width:240px;height:336px", "#d7efe8", `<path d="M22 342 L62 398 L112 380 L152 412" fill="none" stroke="${R}" stroke-width="10" stroke-linecap="round"/>`)}
<div style="left:28px;top:440px;width:300px" data-animate><p class="lbl">ภาพตัดชายฝั่งท่าแพรก</p><p style="margin-top:6px">น้ำขึ้นสูงสุดรายปีที่คาดในปี 2600 สามระดับ เทียบกับความสูงพื้นอาคาร</p></div>
<h2 style="left:350px;top:60px;width:600px" data-words>ระดับกลาง น้ำถึงพื้นบ้านริมคลองและตลาดปากน้ำ</h2>
<svg class="d c4-sec" viewBox="0 0 900 560" role="img" aria-label="ภาพตัดพื้นดินจากทะเลเข้าแผ่นดิน ระดับน้ำขึ้นสูงสุดปี 2600 กรณีต่ำ 1.1 กลาง 1.5 สูง 1.9 เมตร บ้านริมคลองพื้นสูง 1.0 ตลาดปากน้ำ 1.4 สถานีอนามัย 1.8 โรงเรียน 2.6 เมตร">${seaArt}</svg>
${houses.map((h) => `<div class="c4-h${hit(h) ? " wet" : ""}" style="left:${350 + h[1] - 80}px;top:${104 + Y(h[2]) - 214}px" data-animate><b>${h[0]}</b>พื้น +${h[2]} ม.<br>${h[3]}<br>${hit(h) ? `น้ำถึงใน ${hit(h)} จาก 3 กรณี` : "พ้นน้ำทุกกรณี"}</div>`).join("")}`),

    s(5, "แหล่งปล่อยก๊าซ", `
${map("left:24px;top:84px;width:170px;height:238px", W)}
<div style="left:28px;top:350px;width:320px" data-animate><p class="lbl">ก๊าซเรือนกระจกปี 2569</p><span class="num" style="font-size:52px">412,000</span><p>ตันคาร์บอนไดออกไซด์เทียบเท่า ครึ่งหนึ่งมาจากนาข้าวกับการขนส่ง</p></div>
<div class="c5-tm grow" data-animate role="img" aria-label="สัดส่วนการปล่อยก๊าซปี 2569 นาข้าว 34 ขนส่ง 21 ไฟฟ้าครัวเรือน 16 เผาในที่โล่ง 15 ปศุสัตว์ 9 ขยะ 5 เปอร์เซ็นต์">${tiles.map(([n, v, c, x, y, w, h]) => `<div style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;background:${c};--v:${v}"><b>${v}%</b><span>${n}</span></div>`).join("")}</div>`),

    s(6, "ความเสี่ยงรายตำบล", `
${map("left:24px;top:84px;width:300px;height:420px", "#d7efe8", Array.from({ length: 5 }, (_, i) => `<path d="M${20 + i * 10} ${120 + i * 60} ${280 - i * 8} ${100 + i * 62}" stroke="${K}" stroke-opacity=".35" stroke-dasharray="4 5"/>`).join(""))}
<p style="left:28px;top:520px;width:290px;font-size:15px;color:${M}">12 ตำบล วางตามทิศจริงโดยประมาณ หนึ่งช่องเท่ากันทุกตำบล</p>
<h2 style="left:350px;top:30px;width:620px">สองตำบลชายฝั่งเสี่ยงระดับ 5</h2>
<div class="c6-hx" role="img" aria-label="ระดับความเสี่ยงรายตำบล 1 ถึง 5 ${hexes.map(([n, r]) => `${n} ${r}`).join(" ")}">${hexTiles}</div>
<div style="left:1000px;top:110px;width:250px" data-animate><p class="lbl">ระดับความเสี่ยง</p><ul class="key" style="margin-top:10px">${[5, 4, 3, 2, 1].map((r) => `<li><i style="background:${RISK[r]};width:22px;height:22px;border:1px solid ${K}33"></i>ระดับ ${r} · ${hexes.filter((h) => h[1] === r).length} ตำบล</li>`).join("")}</ul></div>
<div class="pane" style="left:1000px;top:390px;width:250px" data-animate><h3>ภัยหลักที่ซ้ำกันมากที่สุด</h3><p style="font-size:16px;margin-top:6px">แล้งต้นฤดูและแล้งยาว 4 ตำบล น้ำทะเลหนุนและน้ำขัง 4 ตำบล</p></div>`),

    s(7, "ทางเลือกปรับตัว", `
${map("left:24px;top:84px;width:150px;height:210px", W, `<circle cx="70" cy="370" r="18" fill="${T}"/><circle cx="210" cy="190" r="18" fill="${T}"/>`)}
<div style="left:28px;top:320px;width:280px" data-animate><h2 style="font-size:32px">25 ล้านบาทแรก<br>ลดความเสียหาย 101 ล้าน</h2><p style="margin-top:10px">เรียงมาตรการจากคุ้มค่าที่สุด หลังใช้งบครบ 53 ล้าน เส้นเริ่มแบน กำแพงคอนกรีต 60 ล้านลดได้ 26 ล้าน</p></div>
<svg class="d c7-cv" viewBox="0 0 880 520" role="img" aria-label="กราฟต้นทุนสะสมกับความเสียหายที่ลดได้สะสม หน่วยล้านบาท ${cum.slice(1).map(([c, v], i) => `${meas[i][0]} ต้นทุนสะสม ${c} ลดได้สะสม ${v}`).join(" ")}">${curveArt}<text x="840" y="516" text-anchor="end" class="cd-tk">ต้นทุนสะสม ล้านบาท</text><text x="64" y="40" class="cd-tk">ความเสียหายที่ลดได้ ล้านบาท</text></svg>
${meas.map(([n, c, v], i) => { const [x, y] = curve[i + 1]; const left = 330 + x + (i === 4 ? -190 : 16), top = 120 + y + (i === 0 ? -6 : i === 4 ? -78 : 8); return `<div class="c7-pt" style="left:${left.toFixed(0)}px;top:${top.toFixed(0)}px" data-animate><b>${n}</b>${c} ล้าน → ลด ${v} ล้าน</div>`; }).join("")}`),

    s(8, "คำมั่นปี 2570", `
${map("left:24px;top:84px;width:300px;height:420px", "#d7efe8", pin(80, 360, 1) + pin(150, 250, 2) + pin(200, 120, 3))}
<h2 style="left:380px;top:70px;width:820px" data-words>สามคำมั่นที่ต้องครบภายในธันวาคม 2570</h2>
${goals.map(([n, now, goal, u], i) => `<div class="c8-d" style="left:${370 + i * 290}px;top:200px" data-animate>${dial([n, now, goal])}<span class="num"><span data-count="${now}">${now}</span><small style="font-size:24px"> / ${goal} ${u}</small></span><h3>${i + 1} · ${n}</h3></div>`).join("")}
<div class="pane" style="left:380px;top:520px;width:860px;display:flex;gap:28px;align-items:center" data-animate><p class="lbl" style="flex:none">ประชุมประชาคม</p><p>วันเสาร์ 16 มกราคม 2570 เวลา 9:00 น. ศาลาประชาคมหนองระกำ นำข้อมูลบ้านของคุณมาร่วมปรับแผน</p></div>`),
  ].join("\n"),
};
