// Documentary Film: every slide is a 2.39:1 frame between black bars. Brand and timecode live in the top bar,
// the page text reads as a subtitle line at the bottom of the frame. Signature: the editing timeline.
import { shellCss, slide } from "./_shell.mjs";
const id = "documentaryfilm", S = `[data-style="${id}"]`;
const C = "#e07a5f", SA = "#f2cc8f", K = "#0b0a09", BG = "#201b18", I = "#fff7ed", M = "#d6c4b5", RD = "#ff6b4a";
const N = 8, FT = 92, FH = 535; // frame top and height: 1280 / 2.39
const tc = ["00:00:12:04", "00:07:41:16", "00:14:22:08", "00:31:40:00", "00:34:05:11", "00:38:17:20", "00:49:58:02", "00:50:30:00"];
const s = (n, section, body, cls = "") => slide({ cls: "df " + cls, brand: "WIDE FRAME DOCS · ตัวอย่าง", section, kicker: `TC ${tc[n - 1]}`, foot: "คลื่นสุดท้าย · สารคดี 52 นาที · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const r1 = (v) => (Math.round(v * 10) / 10).toString();
const sub = (t, style = "") => `<p class="sub" style="${style}" data-animate>${t}</p>`;
const frameSvg = (cls, inner, label) => `<svg class="d fr ${cls}" viewBox="0 0 1280 535" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;

// 1 · establishing shot: sky, hills, roofline with antennas, river
const ridge = (y, amp, seed, step = 40) => { let d = `M0 535L0 ${y}`; for (let x = 0; x <= 1280; x += step) d += `L${x} ${r1(y - amp * (0.5 + 0.5 * Math.sin(x * 0.006 + seed) * Math.cos(x * 0.013 + seed * 2)))}`; return d + "L1280 535Z"; };
const roofs = (() => { let d = "M0 535V330", x = 0, k = 0; while (x < 1280) { const w = 40 + (k * 37) % 70, h = 300 - (k * 53) % 60; d += `H${x}V${h}`; if (k % 3 === 0) d += `L${x + w / 2} ${h - 26}L${x + w} ${h}`; else d += `H${x + w}`; x += w; k++; } return d + "V535Z"; })();
const antennas = Array.from({ length: 9 }, (_, i) => { const x = 60 + i * 140 + (i * 31) % 50, y = 300 - (i * 53) % 60 - 4; return `<path d="M${x} ${y}V${y - 46 - (i % 3) * 14}M${x - 16} ${y - 30}H${x + 16}M${x - 11} ${y - 40}H${x + 11}" stroke="#1a1514" stroke-width="2.5"/>`; }).join("");
const cover = `<defs><linearGradient id="df-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2a3d"/><stop offset=".62" stop-color="#8c5a55"/><stop offset="1" stop-color="#e9a77a"/></linearGradient></defs><rect width="1280" height="535" fill="url(#df-sky)"/><circle cx="880" cy="250" r="54" fill="${SA}" opacity=".9"/>`
  + `<path d="${ridge(250, 90, 1)}" fill="#5b4346"/><path d="${ridge(290, 60, 3, 32)}" fill="#3f3032"/><path d="${roofs}" fill="#241d1d"/>${antennas}`
  + `<rect y="430" width="1280" height="105" fill="#3c3a45"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 97) % 1280} ${448 + (i % 5) * 16}h${40 + (i % 4) * 30}" stroke="${SA}" stroke-opacity=".55" stroke-width="2"/>`).join("")}<path d="M0 430H1280" stroke="#120f0e" stroke-width="3"/>`;

// 2 · interview: speaker on the left third, shelves of radios behind
const shelf = Array.from({ length: 3 }, (_, r) => `<rect x="560" y="${96 + r * 130}" width="680" height="8" fill="#3a2e28"/>` + Array.from({ length: 6 }, (_, i) => { const x = 580 + i * 110, y = 96 + r * 130, w = 80 + (i * r * 7) % 20, h = 56 + ((i + r) * 13) % 30; return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="6" fill="${["#4a3a30", "#5a4636", "#3e3430"][(i + r) % 3]}"/><circle cx="${x + w * 0.3}" cy="${y - h / 2}" r="${h * 0.28}" fill="#2a221d"/><rect x="${x + w * 0.58}" y="${y - h * 0.7}" width="${w * 0.32}" height="${h * 0.22}" fill="${(i + r) % 4 ? "#6b5644" : SA}" opacity=".8"/>`; }).join("")).join("");
const speaker = `<path d="M180 535C190 450 250 412 330 400L352 372C330 360 318 330 320 296C322 238 360 204 410 204C462 204 496 244 494 300C492 334 480 358 462 372L486 400C566 412 624 452 634 535Z" fill="#0f0c0b"/><path d="M462 214C492 236 502 270 496 304C492 334 480 358 462 372" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M486 400C566 412 624 452 634 535" fill="none" stroke="${C}" stroke-width="4" opacity=".5"/>`;
const interview = `<rect width="1280" height="535" fill="#2a2420"/><rect x="900" y="0" width="380" height="535" fill="#33291f"/>${shelf}<circle cx="1140" cy="90" r="60" fill="${SA}" opacity=".18"/>${speaker}<path d="M427 0V535M853 0V535M0 178H1280M0 357H1280" stroke="${I}" stroke-opacity=".08"/>`;

// 3 · contact sheet: 12 frames, grease pencil on 3 picks and 2 rejects
const scene = (k, w, h) => {
  const g = "#6e6157", d = "#3b332e", l = "#b9aa9c";
  return [
    `<rect x="${w * .2}" y="${h * .25}" width="${w * .6}" height="${h * .55}" rx="8" fill="${g}"/><circle cx="${w * .36}" cy="${h * .52}" r="${h * .17}" fill="${d}"/><rect x="${w * .55}" y="${h * .36}" width="${w * .18}" height="${h * .1}" fill="${l}"/>`,
    `<path d="M${w * .1} ${h}C${w * .25} ${h * .6} ${w * .4} ${h * .55} ${w * .5} ${h * .5}L${w * .6} ${h}Z" fill="${g}"/><path d="M${w * .5} ${h * .5}L${w * .82} ${h * .2}" stroke="${l}" stroke-width="5"/>`,
    `<rect x="${w * .15}" y="${h * .25}" width="${w * .7}" height="${h * .3}" fill="${l}"/><path d="M${w * .22} ${h * .4}h${w * .56}" stroke="${d}" stroke-width="6"/><path d="M${w * .15} ${h * .55}V${h}M${w * .85} ${h * .55}V${h}" stroke="${g}" stroke-width="4"/>`,
    `<path d="M0 ${h * .8}L${w * .4} ${h * .62}L${w} ${h * .7}V${h}H0Z" fill="${g}"/><path d="M${w * .5} ${h * .66}V${h * .12}M${w * .36} ${h * .3}H${w * .64}M${w * .4} ${h * .2}H${w * .6}" stroke="${l}" stroke-width="3"/>`,
    `<path d="M0 ${h}L${w * .45} ${h * .42}H${w * .55}L${w} ${h}Z" fill="${g}"/><path d="M${w * .5} ${h * .45}V${h}" stroke="${l}" stroke-width="3" stroke-dasharray="8 8"/><rect x="0" y="${h * .2}" width="${w * .3}" height="${h * .5}" fill="${d}"/><rect x="${w * .7}" y="${h * .15}" width="${w * .3}" height="${h * .55}" fill="${d}"/>`,
    `<circle cx="${w * .5}" cy="${h * .42}" r="${h * .2}" fill="${d}"/><path d="M${w * .22} ${h}C${w * .25} ${h * .7} ${w * .75} ${h * .7} ${w * .78} ${h}Z" fill="${d}"/>`,
    `<rect y="${h * .55}" width="${w}" height="${h * .45}" fill="${g}"/><path d="M${w * .2} ${h * .55}l${w * .08} ${h * .14}h${w * .3}l${w * .08}-${h * .14}Z" fill="${d}"/><path d="M${w * .4} ${h * .55}V${h * .2}" stroke="${l}" stroke-width="3"/>`,
    Array.from({ length: 4 }, (_, i) => `<rect x="${w * (.14 + i * .19)}" y="${h * .25}" width="${w * .12}" height="${h * .5}" rx="${w * .06}" fill="${i % 2 ? g : l}"/>`).join(""),
    `<rect x="${w * .3}" y="${h * .12}" width="${w * .4}" height="${h * .76}" fill="${l}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${w * (.33 + (i % 4) * .09)}" y="${h * (.36 + Math.floor(i / 4) * .16)}" width="${w * .06}" height="${h * .1}" fill="${i === 6 ? RD : g}"/>`).join("")}`,
    `<ellipse cx="${w * .5}" cy="${h * .78}" rx="${w * .3}" ry="${h * .08}" fill="${g}"/><path d="M${w * .36} ${h * .4}h${w * .28}l-${w * .04} ${h * .36}h-${w * .2}Z" fill="${l}"/><path d="M${w * .45} ${h * .32}c-10-12 10-16 0-28M${w * .55} ${h * .32}c-10-12 10-16 0-28" stroke="${l}" fill="none" stroke-width="2"/>`,
    Array.from({ length: 9 }, (_, i) => `<rect x="${w * .1}" y="${h * (.1 + i * .09)}" width="${w * .8}" height="${h * .06}" fill="${i % 2 ? g : l}"/>`).join(""),
    `<rect width="${w}" height="${h}" fill="#120f0e"/><path d="M${w * .5} 0V${h * .3}" stroke="${g}" stroke-width="2"/><path d="M${w * .38} ${h * .45}h${w * .24}l-${w * .06}-${h * .15}h-${w * .12}Z" fill="${SA}"/><circle cx="${w * .5}" cy="${h * .7}" r="${h * .3}" fill="${SA}" opacity=".15"/>`,
  ][k];
};
const CW = 250, CH = 150;
const picks = [2, 5, 10], rejects = [4, 7];
const contact = `<defs><pattern id="df-sp" width="30" height="5" patternUnits="userSpaceOnUse"><rect width="12" height="5" rx="1" fill="#ece3d6"/></pattern></defs><rect width="1280" height="535" fill="#ece3d6"/>` + Array.from({ length: 3 }, (_, r) => `<rect x="70" y="${22 + r * 172}" width="1140" height="166" fill="#151110"/><rect x="80" y="${26 + r * 172}" width="1130" height="5" fill="url(#df-sp)"/><rect x="80" y="${179 + r * 172}" width="1130" height="5" fill="url(#df-sp)"/>`).join("")
  + Array.from({ length: 12 }, (_, i) => { const x = 86 + (i % 4) * 282, y = 30 + Math.floor(i / 4) * 172 + 4; return `<g transform="translate(${x} ${y})"><rect width="${CW}" height="${CH}" fill="#4d433c"/>${scene(i, CW, CH)}</g><text x="${x + 8}" y="${y + CH - 8}" class="df-n" style="fill:#f2cc8f">${14}${String.fromCharCode(65 + i)}</text>`; }).join("")
  + picks.map((i) => { const x = 86 + (i % 4) * 282 + CW / 2, y = 34 + Math.floor(i / 4) * 172 + CH / 2; return `<path d="M${x - 150} ${y}C${x - 150} ${y - 96} ${x + 156} ${y - 98} ${x + 148} ${y + 4}C${x + 140} ${y + 92} ${x - 140} ${y + 96} ${x - 146} ${y + 10}" fill="none" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>`; }).join("")
  + rejects.map((i) => { const x = 86 + (i % 4) * 282, y = 34 + Math.floor(i / 4) * 172; return `<path d="M${x + 20} ${y + 16}L${x + CW - 24} ${y + CH - 12}M${x + CW - 18} ${y + 20}L${x + 26} ${y + CH - 18}" stroke="${SA}" stroke-width="5" stroke-linecap="round"/>`; }).join("");

// 4 · edit timeline, 52 minutes, 1 min = 21 px from x 120
const TX = (m) => 120 + m * 21.2, TRK = [["V2", 70], ["V1", 128], ["A1", 206], ["A2", 262], ["MUS", 318]];
const v1 = [[0, 4], [4, 11], [11, 19], [19, 27], [27, 36], [36, 44], [44, 50], [50, 52]];
const v2 = [[6, 8], [15, 17], [23, 25.5], [31, 33], [40, 41.5], [47, 49]];
const a1 = [[1, 9.5], [11, 18.5], [19.5, 26], [27, 35], [36, 43], [44.5, 49.5]];
const a2 = [[0, 14], [14, 30], [30, 44], [44, 52]];
const mus = [[0, 4], [18, 22], [44, 52]];
const clip = (arr, y, h, c, lbl = false) => arr.map(([a, b], i) => `<rect x="${r1(TX(a) + 1)}" y="${y}" width="${r1((b - a) * 21.2 - 2)}" height="${h}" rx="3" fill="${c}" stroke="#0b0a09"/>${lbl ? `<path d="M${r1(TX(a) + 8)} ${y + 10}h${r1(Math.min(60, (b - a) * 21.2 - 20))}" stroke="#0b0a09" stroke-opacity=".5" stroke-width="3"/>` : ""}`).join("");
const wave = (arr, y, h) => arr.map(([a, b]) => { let d = `M${r1(TX(a) + 4)} ${y + h / 2}`; for (let x = TX(a) + 4; x < TX(b) - 4; x += 3) d += `L${r1(x)} ${r1(y + h / 2 + Math.sin(x * 0.7) * Math.cos(x * 0.05) * h * 0.36)}`; return d; }).map((d) => `<path d="${d}" fill="none" stroke="#0b0a09" stroke-opacity=".55" stroke-width="1.5"/>`).join("");
const timeline = `<rect width="1280" height="535" fill="#1c1917"/><rect x="0" y="0" width="1280" height="44" fill="#26211e"/>`
  + Array.from({ length: 27 }, (_, i) => `<path d="M${TX(i * 2)} ${i % 5 === 0 ? 20 : 32}V44" stroke="${M}" stroke-width="1"/>${i % 5 === 0 ? `<text x="${TX(i * 2) + 4}" y="30" class="df-n">${String(i * 2).padStart(2, "0")}:00</text>` : ""}`).join("")
  + TRK.map(([n, y]) => `<rect x="0" y="${y}" width="110" height="${n[0] === "V" ? 50 : 48}" fill="#2a2420"/><text x="16" y="${y + 30}" class="df-n" style="fill:${I}">${n}</text><path d="M110 ${y + (n[0] === "V" ? 50 : 48)}H1280" stroke="#2f2925"/>`).join("")
  + clip(v2, 74, 44, "#7d6b8f", true) + clip(v1, 132, 44, "#5f7f96", true) + clip(a1, 210, 42, "#6f9a6a") + wave(a1, 210, 42) + clip(a2, 266, 42, "#557a64") + wave(a2, 266, 42) + clip(mus, 322, 42, C) + wave(mus, 322, 42)
  + [12, 27, 44].map((m) => `<path d="M${TX(m)} 44l-7-10h14z" fill="${SA}"/>`).join("")
  + `<path d="M${TX(31.67)} 0V380" stroke="${RD}" stroke-width="3"/><path d="M${TX(31.67) - 9} 0h18v10l-9 9-9-9z" fill="${RD}"/>`;

// 5 · evidence board: pins at fixed points, red strings between them
const notes = [["ใบเสร็จค่าซ่อม 2521", "ลายมือลุงสมานเหมือนวันนี้ทุกตัวอักษร", 70, 40, 230, -2, "#f4ead8"], ["รูปหน้าร้านปี 2530", "ป้ายเดิมยังแขวนอยู่ แต่ร้านข้างเคียงหายไปหมด", 380, 60, 260, 1.5, "#e8dcc8"], ["จดหมายจากลูกค้า", "ส่งเครื่องมาซ่อมทางไปรษณีย์จากจังหวัดอื่น 41 ฉบับ", 720, 30, 250, -1, "#f4ead8"], ["สมุดรับซ่อม 2569", "เหลือ 9 เครื่องทั้งปี จาก 380 เครื่องในปี 2538", 1010, 70, 210, 2, "#f2cc8f"], ["ปราณี ลูกสาว", "ไม่อยากรับร้าน แต่เก็บอะไหล่ไว้ทุกชิ้น", 170, 300, 250, 1, "#e8dcc8"], ["หลอดสุญญากาศ 6V6", "ชิ้นสุดท้ายในลิ้นชัก ซื้อไว้ตั้งแต่ปี 2524", 560, 290, 240, -2.5, "#f4ead8"], ["สัญญาเช่าตึก", "หมดอายุ 31 ธันวาคม 2569 เจ้าของไม่ต่อ", 900, 320, 260, 1.5, "#f2cc8f"]];
const pinXY = notes.map(([, , x, y, w]) => [x + w / 2, y + 8]);
const strings = [[0, 1], [1, 2], [2, 3], [1, 5], [4, 5], [5, 6], [3, 6], [0, 4]].map(([a, b]) => { const [x1, y1] = pinXY[a], [x2, y2] = pinXY[b]; return `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 40} ${x2} ${y2}" fill="none" stroke="#c0392b" stroke-width="2.5"/>`; }).join("");
const board = `<defs><pattern id="df-cork" width="23" height="19" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="2" fill="#6e5238"/><circle cx="15" cy="13" r="1.4" fill="#6e5238"/><circle cx="19" cy="3" r="1" fill="#a3825e"/></pattern></defs><rect width="1280" height="535" fill="#8a6a4a"/><rect width="1280" height="535" fill="url(#df-cork)"/>`;

// 6 · map: old town streets, river, 12 homes that still bring radios
const homes = [[210, 150], [260, 330], [340, 230], [420, 380], [470, 120], [560, 300], [640, 200], [700, 420], [780, 140], [860, 330], [930, 240], [1010, 380]];
const shopXY = [600, 260];
const mapArt = `<rect width="1280" height="535" fill="#2b2420"/><path d="M0 470C200 430 360 500 560 455S980 400 1280 440V535H0Z" fill="#3c4a55"/>`
  + Array.from({ length: 9 }, (_, i) => `<path d="M${80 + i * 140} 0L${40 + i * 150} 470" stroke="#4a3f38" stroke-width="${i % 3 ? 4 : 9}"/>`).join("") + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${60 + i * 75}L1280 ${40 + i * 80}" stroke="#4a3f38" stroke-width="${i % 2 ? 4 : 9}"/>`).join("")
  + Array.from({ length: 60 }, (_, i) => `<rect x="${(i * 131) % 1240 + 10}" y="${(i * 71) % 420 + 10}" width="${18 + (i % 4) * 6}" height="${14 + (i % 3) * 6}" fill="#3a312b"/>`).join("")
  + homes.map(([x, y]) => `<path d="M${shopXY[0]} ${shopXY[1]}L${x} ${y}" stroke="${SA}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 6"/>`).join("")
  + homes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${SA}"/>`).join("") + `<circle cx="${shopXY[0]}" cy="${shopXY[1]}" r="18" fill="${C}" stroke="${I}" stroke-width="3"/>`;

export default {
  id, name: "Documentary Film", category: "story", register: "storytelling", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Sarabun:wght@300;400;600;700&display=swap",
  icons: [["film-slate", "fill"]],
  routing: {
    useWhen: "เปิดตัวสารคดี ขอทุนสร้างภาพยนตร์ นำเสนอโครงการเล่าเรื่องชุมชน งานข่าวเชิงลึก และบันทึกประวัติบุคคล",
    fonts: "Archivo Black EN · Sarabun TH",
    grammar: "กรอบภาพ 2.39:1 แถบดำบนล่าง ไทม์โค้ดมุมขวาบน ข้อความเป็นบรรทัดซับไตเติลท้ายเฟรม ฉากภูมิทัศน์ ภาพสัมภาษณ์ คอนแทกต์ชีต ไทม์ไลน์ตัดต่อ บอร์ดหลักฐาน เครดิตเลื่อน",
    avoid: "ภาพถ่ายคนจริงที่ไม่ได้รับอนุญาต สีสดจัด การ์ดเรียงแถว และตัวหนังสือเต็มเฟรม",
  },
  css: shellCss(id, { a1: C, a2: "#1f2937", a3: SA, bg0: K, bg1: BG, ink: I, muted: M, line: "rgba(255,247,237,.24)", soft: "#3b302a" },
    { display: '"Sarabun",sans-serif', sans: '"Sarabun",sans-serif', stage: 664 }) + String.raw`
${S} .slide{--slide-bg:${K}}
html${S}${S} .header{left:40px;right:40px;top:24px;display:flex;justify-content:space-between;align-items:center}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:none;color:${SA};font-size:24px}
${S} .brand-text strong{font:400 14px/1.3 "Archivo Black","Sarabun",sans-serif;letter-spacing:.08em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} .header .kicker{font:600 17px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;color:${SA};background:none;padding:0;margin:0;border:0}
html${S}${S} .footer span{color:${M}}
${S} .fr{left:0;top:${FT}px;width:1280px;height:${FH}px}
${S} h1{font-size:34px;font-weight:600}
${S} h2{font-size:30px;font-weight:600}
${S} h3{font-size:19px;font-weight:700;line-height:1.4}
${S} p{font-size:17px}
${S} .df-n{font:600 14px ui-monospace,Menlo,monospace;fill:${M}}
${S} .sub{left:240px;top:552px;width:800px;text-align:center;font-size:24px;font-weight:600;line-height:1.5;color:#fffbe8;background:rgba(11,10,9,.78);padding:4px 14px;font-style:normal}
${S} .en{font:400 15px/1.4 "Archivo Black","Sarabun",sans-serif;letter-spacing:.2em;color:${SA}}
@keyframes dfFade{from{opacity:0}to{opacity:1;transform:none;filter:none}}
@keyframes dfPush{from{opacity:.6;transform:scale(.93)}to{opacity:1;transform:none;filter:none}}
@keyframes dfRoll{from{opacity:0;transform:translateY(220px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:dfFade;animation-duration:1.1s}
${S} .slide.active .push[data-animate]{animation-name:dfPush;animation-duration:9s;animation-timing-function:linear}
${S} .slide.active .roll[data-animate]{animation-name:dfRoll;animation-duration:5s;animation-timing-function:linear}

${S} .c1-t{left:390px;top:200px;width:500px;text-align:center}
${S} .c1-t h1{font-size:40px;text-shadow:0 2px 14px rgba(0,0,0,.6)}
${S} .c1-t .en{color:#fff4dd;text-shadow:0 1px 8px rgba(0,0,0,.8)}
${S} .c2-lt{left:96px;top:420px;width:470px;padding:10px 18px;background:rgba(11,10,9,.82);border-left:5px solid ${C}}
${S} .c2-lt h3{font-size:21px}
${S} .c2-lt p{font-size:16px;color:${M}}
${S} .c4-act{top:${FT + 392}px;height:46px;display:flex;align-items:center;padding:0 12px;font-size:16px;font-weight:600;background:#2a2420;border-top:3px solid ${SA}}
${S} .c4-act span{color:${M};font-weight:400;margin-left:8px}
${S} .c5-n{padding:28px 16px 14px;color:#2a1f17;box-shadow:3px 4px 0 rgba(0,0,0,.25)}
${S} .c5-n h3{color:#2a1f17;font-size:18px}
${S} .c5-n p{color:#3d2f24;font-size:16px;line-height:1.45}
${S} .c5-n::before{content:"";position:absolute;left:calc(50% - 8px);top:0;width:16px;height:16px;border-radius:50%;background:#c0392b;box-shadow:inset -3px -3px 0 rgba(0,0,0,.25)}
${S} .c6-wrap{left:0;top:${FT}px;width:1280px;height:${FH}px;overflow:hidden}
${S} .c6-wrap svg{width:100%;height:100%}
${S} .c6-l{font-size:16px;line-height:1.4;padding:6px 10px;background:rgba(11,10,9,.85);border-left:3px solid ${SA};width:230px}
${S} .c6-l b{display:block;color:${SA}}
${S} .c7-q{left:240px;top:300px;width:800px;text-align:center;font-size:34px;line-height:1.6;font-weight:300}
${S} .c8-cr{left:390px;top:${FT + 20}px;width:500px;text-align:center}
${S} .c8-cr p{font-size:16px;color:${M};margin-top:16px}
${S} .c8-cr b{display:block;font-size:20px;color:${I};font-weight:600}
${S} .c8-pr{left:960px;top:${FT + 330}px;width:280px;padding:12px 16px;border-top:2px solid ${SA}}

@media(max-width:720px){
  ${S} .fr{height:auto;padding:0!important}
  ${S} .sub{font-size:19px;background:none;padding:10px 22px!important;text-align:left}
  ${S} .c1-t h1{font-size:30px}
  ${S} .c2-lt{margin:0 22px}
  ${S} .content>.c4-act{margin:0 22px 6px;width:auto!important}
  ${S} .content>.c5-n{margin:8px 22px;transform:none!important}
  ${S} .c6-wrap{height:auto;padding:0!important;overflow:visible}
  ${S} .content>.c6-l{margin:6px 22px}
  ${S} .c7-q{font-size:26px;padding:120px 22px!important}
}
`,
  slides: [
    s(1, "ฉากเปิด", `
${frameSvg("", cover, "ภาพมุมกว้างย่านท่าเรือเก่ายามเย็น เนินเขาซ้อนหลายชั้น หลังคาตึกแถวกับเสาอากาศ และแม่น้ำ")}
<div class="c1-t" data-animate><p class="en">WIDE FRAME DOCS PRESENTS</p><h1>คลื่นสุดท้าย</h1><p class="en" style="letter-spacing:.3em">THE LAST FREQUENCY</p></div>
${sub("ถนนท่าเรือเก่า ปี 2569 ร้านซ่อมวิทยุร้านสุดท้ายยังเปิดอยู่")}`),

    s(2, "สัมภาษณ์", `
${frameSvg("", interview, "ภาพสัมภาษณ์ ผู้ให้สัมภาษณ์เป็นเงาดำอยู่ที่หนึ่งในสามของเฟรม ด้านหลังเป็นชั้นวางวิทยุเก่า")}
<div class="c2-lt" data-animate><h3>สมาน แก้วประเสริฐ</h3><p>ช่างซ่อมวิทยุ เปิดร้านตั้งแต่ปี 2516</p></div>
${sub("“วิทยุมันไม่ได้เสียหรอก แค่ไม่มีใครเปิดฟังแล้ว”")}`),

    s(3, "คอนแทกต์ชีต", `
${frameSvg("", `<rect width="1280" height="535" fill="#ece3d6"/><g transform="translate(77 4) scale(.88)">${contact}</g>`, "คอนแทกต์ชีต 12 เฟรมจากวันถ่ายทำที่ 14 วงสีแดงที่เฟรม 14C 14F และ 14K กากบาทที่ 14E และ 14H")}
${sub("วันที่ 14 จาก 94 วัน เลือกไว้สามเฟรม ตัดทิ้งสองเฟรม", "top:560px")}`),

    s(4, "ไทม์ไลน์ตัดต่อ", `
${frameSvg("", timeline, "ไทม์ไลน์ตัดต่อความยาว 52 นาที แทร็กภาพ V1 V2 เสียงสัมภาษณ์ A1 เสียงบรรยากาศ A2 และดนตรี ตัวชี้ตำแหน่งอยู่ที่นาทีที่ 31")}
${[["องก์ 1 · ร้าน", "0–19 นาที", 0, 19], ["องก์ 2 · คนที่ยังมา", "19–36 นาที", 19, 36], ["องก์ 3 · ปิดประตู", "36–52 นาที", 36, 52]].map(([t, d, a, b]) => `<div class="c4-act" style="left:${r1(TX(a))}px;width:${r1((b - a) * 21.2 - 4)}px" data-animate>${t}<span>${d}</span></div>`).join("")}
${sub("ตัดต่อรอบที่ 3 จากฟุตเทจ 212 ชั่วโมง เหลือ 52 นาที", "top:560px")}`),

    s(5, "บอร์ดหลักฐาน", `
${frameSvg("", board + strings, "")}
${notes.map(([t, d, x, y, w, rot, c]) => `<div class="c5-n" style="left:${x}px;top:${FT + y}px;width:${w}px;background:${c};transform:rotate(${rot}deg)" data-animate><h3>${t}</h3><p>${d}</p></div>`).join("")}
${sub("ทุกชิ้นบนบอร์ดมาจากลิ้นชักในร้าน", "top:560px")}`),

    s(6, "แผนที่ย่าน", `
<div class="c6-wrap"><svg class="d push" data-animate viewBox="0 0 1280 535" role="img" aria-label="แผนที่ย่านท่าเรือเก่า ร้านอยู่กลางย่าน มีเส้นโยงไปบ้าน 12 หลังที่ยังส่งวิทยุมาซ่อม">${mapArt}</svg></div>
<div class="c6-l" style="left:650px;top:${FT + 230}px" data-animate><b>สมานวิทยุ</b>ตึกแถวเลขที่ 48 ตั้งแต่ปี 2516</div>
<div class="c6-l" style="left:60px;top:${FT + 30}px" data-animate><b>12 บ้าน</b>ยังส่งเครื่องมาซ่อมทุกปี ไกลสุด 1.6 กม.</div>
${sub("กล้องค่อย ๆ เคลื่อนเข้าหาร้าน เหมือนลูกค้าที่เดินมาจากทุกซอย", "top:560px")}`),

    s(7, "ความเงียบ", `
<p class="c7-q" data-animate>31 ธันวาคม 2569<br>ประตูเหล็กเลื่อนลงเป็นครั้งสุดท้าย</p>`, "black"),

    s(8, "เครดิต", `
<div class="c8-cr roll" data-animate><p class="en">A FILM BY</p><b>ภัทรา วงศ์ใหญ่</b><p>ผู้กำกับภาพ</p><b>อนุชา ศรีสุข</b><p>ตัดต่อ</p><b>มนัสวี ทองมา</b><p>ดนตรีประกอบ</p><b>วงคลื่นยาว</b><p>ขอบคุณ</p><b>ครอบครัวแก้วประเสริฐ และชาวถนนท่าเรือเก่า</b></div>
<div class="c8-pr" data-animate><p class="en">PREMIERE</p><p>เสาร์ 6 มีนาคม 2570 · 19:30 น.<br>โรงหนังเมืองท่า รอบเดียว 180 ที่นั่ง</p></div>`),
  ].join("\n"),
};
