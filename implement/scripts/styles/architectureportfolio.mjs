// Architecture Portfolio: every slide is a drawing sheet. A thin border with grid bubbles A–E / 1–4 runs round the edge,
// the CAD title block sits bottom right and carries the header, and each drawing gets a numbered drawing label.
// Signature: exploded axonometric of five layers, projected in the module.
import { shellCss, slide } from "./_shell.mjs";
const id = "architectureportfolio", S = `[data-style="${id}"]`;
const K = "#17202a", SL = "#334155", T = "#0f766e", A = "#f59e0b", P = "#eef2f3", W = "#ffffff", M = "#53616d", H = "#c9d3d8";
const N = 8;
const sheetNo = ["A-000", "A-101", "A-301", "A-401", "A-501", "M-601", "A-701", "A-900"];
const s = (n, section, body) => slide({ cls: "ap", brand: "AXIS YARD · ตัวอย่าง", section, foot: "หอสมุดชุมชนลานไม้ · ฉบับนำเสนอ ธันวาคม 2569 · ข้อมูลสมมติ", n, total: N }, frame(n) + body, n === 1);
const r1 = (v) => (Math.round(v * 10) / 10).toString();

// sheet border, grid bubbles and the title block lines; letters are aria-hidden, the drawing labels carry the meaning
// drawn once on the first sheet, reused by <use> on the others
const frame = (n) => `<svg class="d ap-fr" style="left:0;top:0;width:1280px;height:664px" viewBox="0 0 1280 664" aria-hidden="true">${n === 1 ? `<defs><g id="ap-frame">${FRAME}</g></defs>` : ""}<use href="#ap-frame"/></svg>`
  + `<div class="ap-tb" aria-hidden="true"><b>${sheetNo[n - 1]}</b><span>แผ่นที่ ${n}/${N}</span></div>`;
// ancestor-scoped css does not reach a <use> copy, so the letters carry their own attributes
const FRAME = `<rect x="16" y="16" width="1248" height="640" fill="none" stroke="${K}" stroke-width="2"/><rect x="24" y="24" width="1232" height="624" fill="none" stroke="${K}" stroke-width=".8"/>`
  + "ABCDE".split("").map((c, i) => { const x = 120 + i * 200; return `<path d="M${x} 24v16M${x} 632v16" stroke="${K}"/><circle cx="${x}" cy="52" r="11" fill="${W}" stroke="${K}"/><text x="${x}" y="57" text-anchor="middle" font-family="Outfit,IBM Plex Sans Thai,sans-serif" font-weight="600" font-size="14" fill="${K}">${c}</text>`; }).join("")
  + [1, 2, 3, 4].map((c, i) => { const y = 110 + i * 130; return `<path d="M24 ${y}h16M1240 ${y}h16" stroke="${K}"/><circle cx="52" cy="${y}" r="11" fill="${W}" stroke="${K}"/><text x="52" y="${y + 5}" text-anchor="middle" font-family="Outfit,IBM Plex Sans Thai,sans-serif" font-weight="600" font-size="14" fill="${K}">${c}</text>`; }).join("")
  + `<path d="M900 548H1256M900 548V648M1110 548V648M1110 598H1256" stroke="${K}" stroke-width="1.5" fill="none"/>`;
const lab = (no, title, scale, style) => `<div class="lab" style="${style}" data-animate><i>${no}</i><div><h2>${title}</h2><p>${scale}</p></div></div>`;
const hatch = (id_, gap = 8, c = SL) => `<pattern id="${id_}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${gap}" stroke="${c}" stroke-width="1"/></pattern>`;

// 1 · front elevation, 1 m = 28 px, ground at y 330
const E = 28, GX = 264, GY = 330;
const ex = (m) => GX + m * E, ey = (m) => GY - m * E;
const tree = (x, r, h) => `<path d="M${x} ${GY}V${GY - h}" stroke="${K}" stroke-width="2"/><circle cx="${x}" cy="${GY - h - r * 0.6}" r="${r}" fill="none" stroke="${K}" stroke-width="1.5"/><circle cx="${x - r * 0.4}" cy="${GY - h - r * 0.3}" r="${r * 0.6}" fill="none" stroke="${K}" stroke-opacity=".5"/>`;
const person = (x, h = 1.7) => `<g fill="${K}"><circle cx="${x}" cy="${r1(GY - h * E + 4)}" r="4"/><path d="M${x - 5} ${r1(GY - h * E + 9)}h10l2 ${r1(h * E * 0.45)}h-3l-1 ${r1(h * E * 0.5 - 9)}h-6l-1-${r1(h * E * 0.5 - 9)}h-3z"/></g>`;
const elev = `<defs>${hatch("ap-h1", 6)}</defs>`
  + `<rect x="${ex(-0.6)}" y="${ey(0.45)}" width="${25.2 * E}" height="${0.45 * E}" fill="url(#ap-h1)" stroke="${K}"/>`
  + `<rect x="${ex(0)}" y="${ey(4.2)}" width="${24 * E}" height="${3.75 * E}" fill="#e3edf0" stroke="${K}" stroke-width="2"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${ex(i * 2)} ${ey(4.2)}V${ey(0.45)}" stroke="${K}" stroke-width="${i % 3 ? 1 : 2.5}"/>`).join("")}<rect x="${ex(10)}" y="${ey(3)}" width="${4 * E}" height="${2.55 * E}" fill="${W}" stroke="${K}" stroke-width="2"/>`
  + `<rect x="${ex(0)}" y="${ey(8)}" width="${24 * E}" height="${3.8 * E}" fill="${W}" stroke="${K}" stroke-width="2"/>${Array.from({ length: 64 }, (_, i) => `<path d="M${r1(ex(0.3 + i * 0.37))} ${ey(7.8)}V${ey(4.4)}" stroke="${SL}" stroke-width="${i % 8 === 0 ? 2 : 1}"/>`).join("")}`
  + `<rect x="${ex(3)}" y="${ey(11.6)}" width="${18 * E}" height="${3.6 * E}" fill="#e3edf0" stroke="${K}" stroke-width="2"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${ex(3 + i * 2)} ${ey(11.6)}V${ey(8)}" stroke="${K}"/>`).join("")}`
  + `<path d="M${ex(-1)} ${ey(11.6)}L${ex(12)} ${ey(12.9)}L${ex(25)} ${ey(11.6)}" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M${ex(-1)} ${ey(8)}H${ex(25)}" stroke="${K}" stroke-width="5"/>`
  + tree(ex(-4), 46, 70) + tree(ex(28), 58, 80) + tree(ex(31.5), 34, 46) + person(ex(6)) + person(ex(6.8), 1.6) + person(ex(16), 1.2) + person(ex(19))
  + `<path d="M0 ${GY}H1200" stroke="${K}" stroke-width="3"/><rect x="0" y="${GY}" width="1200" height="12" fill="url(#ap-h1)"/>`;

// 2 · ground floor plan, 1 m = 17 px, grid A–E at 6 m, 1–4 at 8 m
const F = 17, PX = (m) => 80 + m * F, PY = (m) => 70 + m * F;
const rooms = [[0, 0, 12, 8, "1"], [12, 0, 12, 8, "2"], [0, 8, 6, 16, "3"], [6, 8, 12, 8, "4"], [18, 8, 6, 16, "5"], [6, 16, 12, 8, "6"]];
const roomNames = [["1", "ห้องอ่านหลัก", 96], ["2", "มุมเด็กและนิทาน", 96], ["3", "ห้องทำการบ้าน", 96], ["4", "ลานกลางเปิดโล่ง", 96], ["5", "คาเฟ่และห้องน้ำ", 96], ["6", "โถงทางเข้าและบันได", 96]];
const plan = `<defs>${hatch("ap-h2", 5, K)}</defs>`
  + [0, 6, 12, 18, 24].map((m) => `<path d="M${PX(m)} 30V${PY(24) + 20}" stroke="${T}" stroke-dasharray="10 4 2 4"/>`).join("") + [0, 8, 16, 24].map((m) => `<path d="M40 ${PY(m)}H${PX(24) + 20}" stroke="${T}" stroke-dasharray="10 4 2 4"/>`).join("")
  + `<rect x="${PX(6)}" y="${PY(8)}" width="${12 * F}" height="${8 * F}" fill="#dfeee9"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="${PX(8 + i * 2)}" cy="${PY(12 + (i % 2) * 2)}" r="${10 + (i % 3) * 4}" fill="none" stroke="${T}"/>`).join("")}`
  + rooms.map(([x, y, w, h]) => `<rect x="${PX(x)}" y="${PY(y)}" width="${w * F}" height="${h * F}" fill="none" stroke="${K}" stroke-width="2"/>`).join("")
  + `<rect x="${PX(0)}" y="${PY(0)}" width="${24 * F}" height="${24 * F}" fill="none" stroke="${K}" stroke-width="7"/>`
  + `<path d="M${PX(10)} ${PY(24)}h${4 * F}" stroke="${P}" stroke-width="9"/><path d="M${PX(10)} ${PY(24)}a${2 * F} ${2 * F} 0 0 1 ${2 * F} -${2 * F}V${PY(24)}M${PX(14)} ${PY(24)}a${2 * F} ${2 * F} 0 0 0 -${2 * F} -${2 * F}" fill="none" stroke="${K}"/>`
  + Array.from({ length: 9 }, (_, i) => `<path d="M${PX(7 + i * 0.5)} ${PY(18)}v${3 * F}" stroke="${K}"/>`).join("") + `<path d="M${PX(7)} ${PY(19.5)}H${PX(11.2)}l-8-5m8 5-8 5" fill="none" stroke="${K}"/>`
  + [0, 6, 12, 18, 24].flatMap((m) => [0, 8, 16, 24].map((n) => `<rect x="${PX(m) - 5}" y="${PY(n) - 5}" width="10" height="10" fill="${K}"/>`)).join("")
  + rooms.map(([x, y, w, h, n]) => `<circle cx="${PX(x + w / 2)}" cy="${PY(y + h / 2)}" r="15" fill="${W}" stroke="${K}" stroke-width="1.5"/><text x="${PX(x + w / 2)}" y="${PY(y + h / 2) + 6}" class="ap-g">${n}</text>`).join("")
  // dimension strings: per bay, then overall
  + [0, 1, 2, 3].map((i) => `<path d="M${PX(i * 6)} 26H${PX(i * 6 + 6)}" stroke="${K}"/><text x="${PX(i * 6 + 3)}" y="20" class="ap-d">6000</text>`).join("") + [0, 6, 12, 18, 24].map((m) => `<path d="M${PX(m) - 5} 31l10-10" stroke="${K}" stroke-width="2"/>`).join("")
  + [0, 1, 2].map((i) => `<path d="M${PX(24) + 34} ${PY(i * 8)}V${PY(i * 8 + 8)}" stroke="${K}"/><text x="${PX(24) + 44}" y="${PY(i * 8 + 4) + 5}" class="ap-d" text-anchor="start">8000</text>`).join("") + [0, 8, 16, 24].map((m) => `<path d="M${PX(24) + 29} ${PY(m) + 5}l10-10" stroke="${K}" stroke-width="2"/>`).join("")
  + `<path d="M${PX(0)} ${PY(24) + 40}H${PX(24)}" stroke="${K}"/><path d="M${PX(0) - 5} ${PY(24) + 45}l10-10M${PX(24) - 5} ${PY(24) + 45}l10-10" stroke="${K}" stroke-width="2"/><text x="${PX(12)}" y="${PY(24) + 34}" class="ap-d">24000</text>`;

// 3 · section A–E, 1 m = 30 px, +0.00 at y 420
const SC = 30, SXm = (m) => 60 + m * SC, SYm = (m) => 420 - m * SC;
const lv = [["+0.00", 0], ["+4.20", 4.2], ["+8.00", 8], ["+11.60", 11.6]];
const section = `<defs>${hatch("ap-h3", 6, K)}</defs>`
  + `<path d="M0 ${SYm(-0.15)}H900" stroke="${K}" stroke-width="3"/><rect x="0" y="${SYm(-0.15)}" width="900" height="26" fill="url(#ap-h3)"/>`
  + [[0, 24, 0], [0, 24, 4.2], [0, 6, 8], [18, 24, 8], [3, 21, 11.6]].map(([a, b, z]) => `<rect x="${SXm(a)}" y="${SYm(z) - 10}" width="${(b - a) * SC}" height="12" fill="${K}"/>`).join("")
  + `<rect x="${SXm(6)}" y="${SYm(8) - 10}" width="${12 * SC}" height="12" fill="none" stroke="${K}" stroke-dasharray="6 5"/>`
  + [0, 6, 12, 18, 24].map((m) => `<rect x="${SXm(m) - 5}" y="${SYm(m === 0 || m === 24 ? 11.6 : 11.6)}" width="10" height="${11.6 * SC}" fill="${SL}"/>`).join("")
  + `<path d="M${SXm(-1)} ${SYm(11.6) - 10}L${SXm(12)} ${SYm(12.9)}L${SXm(25)} ${SYm(11.6) - 10}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M${SXm(19)} ${SYm(0)}${Array.from({ length: 12 }, (_, i) => `h${r1(0.28 * SC)}v-${r1(0.35 * SC)}`).join("")}" fill="none" stroke="${K}" stroke-width="2"/><path d="M${SXm(19)} ${SYm(4.2)}${Array.from({ length: 11 }, () => `h${r1(0.28 * SC)}v-${r1(0.345 * SC)}`).join("")}" fill="none" stroke="${K}" stroke-width="2"/>`
  + `<path d="M${SXm(7)} ${SYm(9.4)}q${3 * SC} ${-2 * SC} ${6 * SC} 0" fill="none" stroke="${A}" stroke-width="3" stroke-dasharray="8 6"/><path d="M${SXm(13)} ${SYm(9.4)}l-14-2m14 2-6 12" fill="none" stroke="${A}" stroke-width="3"/>`
  + `<path d="M${SXm(4)} ${SYm(13.6)}L${SXm(9)} ${SYm(8.4)}" stroke="${A}" stroke-width="2"/><circle cx="${SXm(3.4)}" cy="${SYm(14.2)}" r="14" fill="${A}"/>`
  + lv.map(([t, z]) => `<path d="M${SXm(24) + 20} ${SYm(z)}H${SXm(24) + 130}M${SXm(24) + 30} ${SYm(z)}l-8-12h16z" stroke="${K}" fill="${W}"/><text x="${SXm(24) + 130}" y="${SYm(z) - 8}" class="ap-d" text-anchor="end">${t}</text>`).join("")
  + [person, person].map((_, i) => `<g transform="translate(${SXm(3 + i * 9) - GX} ${SYm(i * 4.2) - GY})">${person(GX)}</g>`).join("");

// 4 · exploded axonometric, true isometric, 1 m = 9 px, layers lifted 74 px apart
const IS = 8, C30 = Math.cos(Math.PI / 6);
const iso = (x, y, zpx, ox = 330, oy = 130) => [ox + (x - y) * C30 * IS, oy + (x + y) * 0.5 * IS - zpx];
const pts = (a) => a.map((p) => p.map(r1).join(" ")).join("L");
const slab = ([x0, y0, w, d, t], z, fill, side) => { const T_ = t * IS, top = [iso(x0, y0, z), iso(x0 + w, y0, z), iso(x0 + w, y0 + d, z), iso(x0, y0 + d, z)];
  const L = [iso(x0, y0 + d, z), iso(x0 + w, y0 + d, z), iso(x0 + w, y0 + d, z - T_), iso(x0, y0 + d, z - T_)], R = [iso(x0 + w, y0, z), iso(x0 + w, y0 + d, z), iso(x0 + w, y0 + d, z - T_), iso(x0 + w, y0, z - T_)];
  return `<path d="M${pts(L)}Z" fill="${side}" stroke="${K}" stroke-width="1.5"/><path d="M${pts(R)}Z" fill="${H}" stroke="${K}" stroke-width="1.5"/><path d="M${pts(top)}Z" fill="${fill}" stroke="${K}" stroke-width="2"/>`; };
const layers = [["plinth", [-3, -3, 30, 30, 1.2], "#e5e1d3", "#b9b29a"], ["l1", [0, 0, 24, 24, 0.8], W, "#9fb0ba"], ["l2", [0, 3, 24, 21, 0.8], W, "#9fb0ba"], ["l3", [3, 4, 18, 20, 0.8], W, "#9fb0ba"], ["roof", [-1, -1, 26, 26, 0.5], "#d9e2e6", SL]];
const LZ = (i) => i * 80;
const axo = layers.map(([n, g, f, sd], i) => { let out = slab(g, LZ(i), f, sd);
  if (n === "l1") out += `<path d="M${pts([iso(6, 8, LZ(i)), iso(18, 8, LZ(i)), iso(18, 16, LZ(i)), iso(6, 16, LZ(i))])}Z" fill="#dfeee9" stroke="${T}" stroke-width="2"/>`;
  if (n === "l2" || n === "l3") out += `<path d="M${pts([iso(6, 8, LZ(i)), iso(18, 8, LZ(i)), iso(18, 16, LZ(i)), iso(6, 16, LZ(i))].map((p, k) => n === "l3" ? iso([7, 17, 17, 7][k], [8, 8, 16, 16][k], LZ(i)) : p))}Z" fill="${P}" stroke="${K}" stroke-dasharray="5 4"/>`;
  if (n === "roof") out += Array.from({ length: 6 }, (_, k) => `<path d="M${pts([iso(2 + k * 3.6, 2, LZ(i)), iso(2 + k * 3.6, 22, LZ(i))])}" stroke="${SL}" stroke-width="2"/>`).join("");
  if (n === "plinth") out += Array.from({ length: 7 }, (_, k) => { const [x, y] = iso(-1 + (k % 4) * 8.5, 26 + (k % 2), 0); return `<circle cx="${r1(x)}" cy="${r1(y - 14)}" r="${12 + (k % 3) * 3}" fill="none" stroke="${T}" stroke-width="1.5"/>`; }).join("");
  return out; }).join("")
  + [[0, 0], [24, 0], [0, 24], [24, 24]].map(([x, y]) => `<path d="M${pts([iso(x, y, LZ(1) - 8), iso(x, y, LZ(4))])}" stroke="${K}" stroke-opacity=".35" stroke-dasharray="3 6"/>`).join("");
const axoLabels = [["หลังคาโซลาร์ 48 แผง", "ชายคายื่น 1 ม. รอบอาคาร ผลิตไฟ 22 kWp"], ["ชั้น 3 ห้องเรียนรู้ดิจิทัล", "360 ตร.ม. ถอยร่นทุกด้าน เปิดลานหลังคา"], ["ชั้น 2 ห้องอ่านเงียบ", "504 ตร.ม. ระเบียงไม้ล้อมลานกลาง"], ["ชั้น 1 ลานกลางเปิดโล่ง", "576 ตร.ม. ทุกห้องเปิดเข้าหาลาน"], ["ฐานยกพื้น +0.45", "ทางลาดลาดชัน 1:12 รับรถเข็นจากถนน"]];

// 5 · site, 1 m = 7 px, building centred, north up
const st = `<rect x="40" y="40" width="560" height="420" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="14 5 3 5"/><rect x="0" y="470" width="640" height="54" fill="${H}"/><path d="M0 497H640" stroke="${W}" stroke-width="3" stroke-dasharray="20 14"/>`
  + `<rect x="236" y="166" width="168" height="168" fill="${W}" stroke="${K}" stroke-width="5"/><rect x="278" y="222" width="84" height="56" fill="#dfeee9" stroke="${T}"/>`
  + Array.from({ length: 11 }, (_, i) => `<circle cx="${70 + (i * 53) % 520}" cy="${i % 2 ? 80 : 420}" r="${14 + (i % 3) * 5}" fill="none" stroke="${T}" stroke-width="1.5"/>`).join("")
  + [[-34, "#f59e0b", "มิ.ย."], [0, "#d97706", "มี.ค. ก.ย."], [70, "#b45309", "ธ.ค."]].map(([dy, c], i) => `<path d="M40 ${250 + dy * 0.2}Q320 ${250 + dy * 2.6} 600 ${250 + dy * 0.2}" fill="none" stroke="${c}" stroke-width="3"/><text x="${[200, 470, 330][i]}" y="${[226, 244, 340][i]}" class="ap-d" style="fill:#92400e">${["JUN", "MAR · SEP", "DEC"][i]}</text>`).join("")
  + [[0.2, 70], [0.5, 70], [0.8, 70]].map(([t, dy]) => { const x = 40 + 560 * t, y = (1 - t) ** 2 * (250 + dy * 0.2) + 2 * t * (1 - t) * (250 + dy * 2.6) + t * t * (250 + dy * 0.2); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="9" fill="${A}"/>`; }).join("")
  + [0, 1, 2].map((i) => `<path d="M${40 + i * 40} ${440 - i * 10}l70-60" stroke="${SL}" stroke-width="4" marker-end="url(#ap-ar)"/>`).join("") + [0, 1].map((i) => `<path d="M${590 - i * 40} ${60 + i * 14}l-60 50" stroke="${M}" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#ap-ar)"/>`).join("")
  + `<defs><marker id="ap-ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${SL}"/></marker></defs><g transform="translate(560 30)"><circle r="18" fill="none" stroke="${K}"/><path d="M0-26L8 10 0 4-8 10z" fill="${K}"/></g>`;

// 6 · samples at one scale: 1 mm = 0.32 px
const MS = 0.32;
const mats = [["อิฐมอญทำมือ", 230, 110, "brick"], ["หินขัดเกล็ดหินเขียว", 400, 400, "terr"], ["แผ่นเหล็กเจาะรู", 600, 1200, "perf"], ["ไม้สักเก่าระแนง", 90, 1200, "wood"], ["บล็อกช่องลม", 390, 190, "block"]];
const swatch = ([, w, h, k]) => { const W_ = w * MS, H_ = h * MS;
  const fill = { brick: "#b4532a", terr: "#e8e4da", perf: "#8a949c", wood: "#a26b3a", block: "#cfcac0" }[k];
  let d = `<rect width="${r1(W_)}" height="${r1(H_)}" fill="${fill}" stroke="${K}" stroke-width="1.5"/>`;
  if (k === "terr") d += Array.from({ length: 70 }, (_, i) => `<circle cx="${r1(6 + (i * 37) % (W_ - 12))}" cy="${r1(6 + (i * 53) % (H_ - 12))}" r="${1.5 + (i % 4)}" fill="${["#3f6f5e", "#7b8b84", "#c27c4e"][i % 3]}"/>`).join("");
  if (k === "perf") d += `<pattern id="ap-pf" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill="${P}"/></pattern><rect x="4" y="4" width="${r1(W_ - 8)}" height="${r1(H_ - 8)}" fill="url(#ap-pf)"/>`;
  if (k === "wood") d += Array.from({ length: 9 }, (_, i) => `<path d="M${4 + i * 3} 0C${8 + i * 3} ${H_ * 0.3} ${i * 3} ${H_ * 0.6} ${5 + i * 3} ${H_}" fill="none" stroke="#7a4a22" stroke-width="1"/>`).join("");
  if (k === "brick") d += `<path d="M0 ${r1(H_ / 2)}H${r1(W_)}" stroke="#8a3c1c"/>`;
  if (k === "block") d += [0, 1, 2].map((i) => `<circle cx="${r1(W_ / 6 + i * W_ / 3)}" cy="${r1(H_ / 2)}" r="${r1(H_ * 0.32)}" fill="${P}" stroke="${K}"/>`).join("");
  return d; };
let mx = 0;
const matPos = mats.map((m) => { const x = mx; mx += Math.max(m[1] * MS + 46, 156); return x; });

// 7 · areas
const areas = [["ชั้น 3", "ห้องเรียนรู้ดิจิทัล ห้องประชุม", 360, A], ["ชั้น 2", "ห้องอ่านเงียบ คลังหนังสือ", 504, T], ["ชั้น 1", "ห้องอ่านหลัก มุมเด็ก คาเฟ่", 576, SL]];
const tot = areas.reduce((a, x) => a + x[2], 0);

export default {
  id, name: "Architecture Portfolio", category: "project", register: "project", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap",
  icons: [["compass-tool", "regular"]],
  routing: {
    useWhen: "นำเสนองานออกแบบอาคาร พอร์ตโฟลิโอสถาปนิก ส่งแบบให้ลูกค้าหรือคณะกรรมการ โครงการภูมิทัศน์และตกแต่งภายใน",
    fonts: "Outfit EN · IBM Plex Sans Thai TH",
    grammar: "แผ่นแบบมีกรอบ เส้นกริด A–E และ 1–4 รอบขอบ ตารางชื่อแบบมุมขวาล่าง ป้ายชื่อแบบมีเลขวงกลม รูปด้าน ผังพื้นพร้อมเส้นบอกระยะ รูปตัด แอกโซโนเมตริกแยกชั้น",
    avoid: "ภาพเรนเดอร์ภาพถ่าย การ์ดมีเงา สีสด และตัวอักษรเอียง",
  },
  css: shellCss(id, { a1: SL, a2: T, a3: A, bg0: P, bg1: W, ink: K, muted: M, line: "rgba(23,32,42,.2)", soft: "#dce4e7" },
    { display: '"Outfit","IBM Plex Sans Thai",sans-serif', sans: '"IBM Plex Sans Thai","Outfit",sans-serif', stage: 664 }) + String.raw`
html${S}${S} .header{left:912px;top:604px;width:190px}
${S} .header .brand{gap:8px}
${S} .header .mark{width:30px;height:30px;min-width:30px;border-radius:50%;border:1.5px solid ${K};background:${W};color:${K};font-size:17px}
${S} .brand-text strong{font:600 14px/1.25 Outfit,"IBM Plex Sans Thai",sans-serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px;color:${M}}
html${S}${S} .footer{right:24px}
html${S}${S} .footer span{color:${M}}
${S} .ap-g{font:600 14px Outfit,"IBM Plex Sans Thai",sans-serif;fill:${K};text-anchor:middle}
${S} .ap-d{font:400 14px Outfit,"IBM Plex Sans Thai",sans-serif;fill:${K};text-anchor:middle}
${S} .ap-tb{left:1120px;top:552px;width:130px;font:300 15px/1.3 Outfit,"IBM Plex Sans Thai",sans-serif;color:${M}}
${S} .ap-tb b{display:block;font:700 26px/1.3 Outfit,"IBM Plex Sans Thai",sans-serif;color:${K};margin-bottom:12px}
${S} .tbt{left:912px;top:554px;width:190px;font-size:15px;line-height:1.4;color:${M}}
${S} h1{font-size:30px;font-weight:600}
${S} h2{font-size:24px;font-weight:600}
${S} h3{font-size:18px;font-weight:600;line-height:1.4}
${S} p{font-size:16px}
${S} .lab{display:flex;gap:12px;align-items:flex-start}
${S} .lab i{flex:none;width:40px;height:40px;border-radius:50%;border:2px solid ${K};display:grid;place-items:center;font:600 18px/1 Outfit,"IBM Plex Sans Thai",sans-serif;font-style:normal;margin-top:4px}
${S} .lab h2{border-bottom:2px solid ${K};padding-bottom:2px}
${S} .lab p{font:400 15px/1.5 Outfit,"IBM Plex Sans Thai",sans-serif;color:${M};margin-top:4px}
${S} .note{font-size:15px;line-height:1.5;padding-left:12px;border-left:2px solid ${T}}
${S} .note b{display:block;font-size:16px;color:${K}}
${S} .lg{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:16px}
${S} .lg li{display:flex;gap:10px;align-items:center}
${S} .lg i{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid ${K};display:grid;place-items:center;font:600 14px/1 Outfit,"IBM Plex Sans Thai",sans-serif;font-style:normal}
@keyframes apIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none;filter:none}}
@keyframes apLift{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:apIn;animation-duration:.6s}
${S} .slide.active .lift[data-animate]{animation-name:apLift;animation-duration:.9s}

${S} .c1-el{left:40px;top:150px;width:1200px;height:350px}
${S} .c2-pl{left:90px;top:84px;width:560px;height:500px}
${S} .c3-se{left:60px;top:90px;width:900px;height:470px}
${S} .c4-ax{left:150px;top:30px;width:660px;height:600px}
${S} .c4-l{left:780px;width:330px}
${S} .c5-si{left:90px;top:80px;width:640px;height:524px}
${S} .c6-mb{left:120px;top:100px;width:1060px;height:390px}
${S} .c6-m{width:150px;font-size:15px;line-height:1.45}
${S} .c6-m b{display:block;font-size:16px}
${S} .c7-st{left:90px;top:150px;width:470px;height:380px}
${S} .c7-tb{left:620px;top:120px;width:590px;border-collapse:collapse;font-size:16px}
${S} .c7-tb th{font:600 14px/1.3 Outfit,"IBM Plex Sans Thai",sans-serif;letter-spacing:.06em;text-align:left;border-bottom:2px solid ${K};padding:6px 8px}
${S} .c7-tb td{padding:9px 8px;border-bottom:1px solid ${H}}
${S} .c7-tb :is(td,th):last-child{text-align:right}
${S} .c7-tb tfoot td{border-top:2px solid ${K};border-bottom:0;font-weight:700}
${S} .c8-ix{left:90px;top:90px;width:760px;border-collapse:collapse;font-size:16px}
${S} .c8-ix td{padding:9px 10px;border-bottom:1px solid ${H}}
${S} .c8-ix td:first-child{font:600 16px/1.3 Outfit,"IBM Plex Sans Thai",sans-serif;width:90px}
${S} .c8-ix td:last-child{text-align:right;color:${M};font-family:Outfit,"IBM Plex Sans Thai",sans-serif}
${S} .c8-ix tr.cur td{background:#dfeee9}

@media(max-width:720px){
  ${S} .ap-fr,${S} .ap-tb{display:none}
  ${S} .lab{order:-1}
  ${S} .lab h2{font-size:22px}
  ${S} .c1-el{height:150px;padding:0 6px!important}
  ${S} .c2-pl{height:320px;padding:0 6px!important}
  ${S} .c3-se{height:240px;padding:0 6px!important}
  ${S} .c4-ax{height:400px;padding:0!important}
  ${S} .c5-si{height:300px;padding:0 6px!important}
  ${S} .c6-mb{height:200px;padding:0 6px!important}
  ${S} .c7-st{height:240px;padding:0 6px!important}
  ${S} .content>:is(.note,.c4-l,.c6-m){margin:0 22px 10px;padding-left:12px!important}
  ${S} .c8-ix td{padding:8px 6px}
}
`,
  slides: [
    s(1, "รูปด้านหน้า", `
<svg class="d c1-el lift" data-animate viewBox="0 0 1200 350" role="img" aria-label="รูปด้านหน้าอาคารหอสมุดสามชั้น ชั้นล่างกระจกใส ชั้นสองหุ้มระแนงไม้ ชั้นสามถอยร่น หลังคาจั่วแบนยื่นชายคา สูง 12.9 เมตร มีต้นไม้และคนเทียบขนาด">${elev}</svg>
<p class="lbl" style="left:90px;top:96px;width:600px;font:600 15px/1.4 Outfit,'IBM Plex Sans Thai',sans-serif;letter-spacing:.14em;color:${T}" data-animate>FRONT ELEVATION 1:200 · ทิศใต้</p>
<div style="left:90px;top:540px;width:760px" data-animate><p style="color:${M}">เทศบาลตำบลทุ่งลานไม้ · พื้นที่ใช้สอย 1,440 ตร.ม. · เริ่มก่อสร้างมิถุนายน 2570</p></div>
<h1 style="left:910px;top:552px;width:200px;font-size:21px;line-height:1.4" data-words>หอสมุดชุมชนลานไม้</h1>`),

    s(2, "ผังพื้นชั้น 1", `
<svg class="d c2-pl" viewBox="0 0 560 500" role="img" aria-label="ผังพื้นชั้น 1 ขนาด 24 คูณ 24 เมตร กริด A ถึง E ห่าง 6 เมตร กริด 1 ถึง 4 ห่าง 8 เมตร ห้องอ่านหลัก มุมเด็ก ห้องทำการบ้าน ลานกลาง คาเฟ่ และโถงทางเข้า">${plan}</svg>
${lab("1", "ผังพื้นชั้น 1", "GROUND FLOOR PLAN · 1:200 · 576 ตร.ม.", "left:720px;top:90px;width:420px")}
<ul class="lg" style="left:784px;top:200px;width:360px" data-animate>${roomNames.map(([n, t]) => `<li><i>${n}</i>${t}</li>`).join("")}</ul>
<p class="note" style="left:784px;top:440px;width:340px" data-animate><b>ทุกห้องเปิดเข้าลาน</b>ลานกลาง 6 × 8 ม. รับลมจากทิศใต้ ไม่ต้องเปิดแอร์ช่วงเช้า</p>`),

    s(3, "รูปตัด A–A", `
<svg class="d c3-se" viewBox="0 0 900 470" role="img" aria-label="รูปตัดตามแนวกริด A ถึง E ระดับพื้น +0.00 +4.20 +8.00 และหลังคา +11.60 ลานกลางสูงสองชั้น ลมร้อนลอยออกทางช่องหลังคา">${section}</svg>
${lab("3", "รูปตัด A–A", "SECTION · 1:150", "left:990px;top:84px;width:250px")}
<p class="note" style="left:1000px;top:200px;width:240px" data-animate><b>ลานสูงสองชั้น</b>ช่องเปิดเหนือลานกลางให้อากาศร้อนลอยออก เส้นประสีส้มคือทางลม</p>
<p class="note" style="left:1000px;top:360px;width:240px" data-animate><b>ตัวชี้วัดความสบาย</b>ห้องอ่านไม่เกิน 29°C ตอนบ่ายโดยไม่เปิดแอร์ ฝ้าสูง 3.8 เมตร</p>`),

    s(4, "แอกโซโนเมตริก", `
<svg class="d c4-ax lift" data-animate viewBox="0 0 660 600" role="img" aria-label="แอกโซโนเมตริกแยกชั้น 5 ชั้น จากล่างขึ้นบน ฐานยกพื้น ชั้น 1 ชั้น 2 ชั้น 3 และหลังคาโซลาร์"><g transform="translate(0 232)">${axo}</g></svg>
${axoLabels.map(([t, d], i) => `<div class="c4-l note" style="top:${70 + i * 104}px" data-animate><b>${t}</b>${d}</div>`).join("")}
${lab("4", "แยกชั้นอาคาร", "EXPLODED AXONOMETRIC", "left:84px;top:84px;width:280px")}`),

    s(5, "ผังบริเวณ", `
<svg class="d c5-si" viewBox="0 0 640 524" role="img" aria-label="ผังบริเวณ อาคารกลางที่ดิน ทางเดินดวงอาทิตย์เดือนมิถุนายน มีนาคม กันยายน และธันวาคม ลมมรสุมตะวันตกเฉียงใต้และลมหนาวตะวันออกเฉียงเหนือ">${st}</svg>
${lab("5", "ผังบริเวณและแดดลม", "SITE ANALYSIS · 1:1000 · ที่ดิน 2 ไร่", "left:780px;top:84px;width:440px")}
<p class="note" style="left:836px;top:200px;width:380px;border-color:${A}" data-animate><b>แดดบ่ายจากทิศตะวันตก</b>ปลูกต้นไม้ใหญ่สามต้นบังผนังตะวันตก ห้องอ่านหลักหันไปทางเหนือ</p>
<p class="note" style="left:836px;top:320px;width:380px;border-color:${SL}" data-animate><b>ลมตะวันตกเฉียงใต้</b>พฤษภาคมถึงตุลาคม เข้าทางลานหน้าและพัดผ่านลานกลาง</p>
<p class="note" style="left:836px;top:440px;width:380px;border-color:${M}" data-animate><b>ลมหนาวตะวันออกเฉียงเหนือ</b>ผนังทึบด้านนั้นมีหน้าต่างบานเล็ก</p>`),

    s(6, "วัสดุ", `
${lab("6", "แผงวัสดุ", "MATERIAL BOARD · ทุกชิ้นย่อมาตราส่วนเดียวกัน", "left:90px;top:70px;width:340px")}
<svg class="d c6-mb" viewBox="0 0 1060 390" role="img" aria-label="ตัวอย่างวัสดุในสัดส่วนจริง ${mats.map(([n, w, h]) => `${n} ${w} คูณ ${h} มม.`).join(" ")}">${mats.map((m, i) => `<g transform="translate(${r1(matPos[i])} ${r1(390 - m[2] * MS)})">${swatch(m)}</g>`).join("")}</svg>
${mats.map(([n, w, h], i) => `<div class="c6-m" style="left:${r1(120 + matPos[i])}px;top:500px" data-animate><b>${n}</b>${w} × ${h} มม.</div>`).join("")}`),

    s(7, "ตารางพื้นที่", `
${lab("7", "ตารางพื้นที่", "AREA SCHEDULE · พื้นที่ภายในอาคาร", "left:90px;top:70px;width:470px")}
<svg class="d c7-st lift" data-animate viewBox="0 0 470 380" role="img" aria-label="แผนภาพซ้อนชั้น ความกว้างตามพื้นที่ ชั้น 1 576 ชั้น 2 504 ชั้น 3 360 ตารางเมตร">${areas.map(([n, , a, c], i) => { const w = a / 576 * 440; return `<rect x="${r1((470 - w) / 2)}" y="${40 + i * 110}" width="${r1(w)}" height="90" fill="${c}" stroke="${K}" stroke-width="1.5"/><text x="235" y="${40 + i * 110 + 54}" class="ap-g" style="fill:${i === 0 ? K : W};font-size:22px">${a}</text>`; }).join("")}<rect x="${r1((470 - 144 / 576 * 440) / 2)}" y="0" width="${r1(144 / 576 * 440)}" height="30" fill="none" stroke="${K}" stroke-dasharray="6 4"/></svg>
<table class="c7-tb" data-animate><thead><tr><th>ชั้น</th><th>การใช้งาน</th><th>ตร.ม.</th></tr></thead><tbody>${areas.map(([n, u, a]) => `<tr><td>${n}</td><td>${u}</td><td>${a}</td></tr>`).join("")}<tr><td>ดาดฟ้า</td><td>ลานกิจกรรมกลางแจ้ง ไม่นับรวม</td><td>144</td></tr></tbody><tfoot><tr><td>รวม</td><td>พื้นที่ใช้สอยภายใน</td><td>${tot.toLocaleString("en-US")}</td></tr></tfoot></table>
<p class="note" style="left:620px;top:470px;width:560px" data-animate><b>งบประมาณก่อสร้าง 31.7 ล้านบาท</b>เฉลี่ย 22,000 บาทต่อตร.ม. รวมงานระบบ ไม่รวมครุภัณฑ์</p>`),

    s(8, "สารบัญแบบ", `
${lab("8", "สารบัญแบบ", "DRAWING INDEX · ชุดนำเสนอ ธันวาคม 2569", "left:90px;top:76px;width:620px")}
<table class="c8-ix" style="top:156px" data-animate><tbody>${[["A-000", "รูปด้านหน้า ทิศใต้", "1:200"], ["A-101", "ผังพื้นชั้น 1", "1:200"], ["A-102", "ผังพื้นชั้น 2 และ 3", "1:200"], ["A-301", "รูปตัด A–A", "1:150"], ["A-401", "แอกโซโนเมตริกแยกชั้น", "NTS"], ["A-501", "ผังบริเวณและแดดลม", "1:1000"], ["M-601", "แผงวัสดุ", "1:3.1"], ["A-701", "ตารางพื้นที่และค่าก่อสร้าง", "—"], ["A-900", "สารบัญแบบ", "—"]].map(([a, b, c], i) => `<tr class="${i === 8 ? "cur" : ""}"><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table>
<div class="note" style="left:900px;top:130px;width:330px" data-animate><b>ประชุมทบทวนแบบ</b>พฤหัสบดี 14 มกราคม 2570 เวลา 10:00 น. ห้องประชุมเทศบาล ส่งความเห็นก่อนวันที่ 8 มกราคม</div>
<div class="note" style="left:900px;top:280px;width:330px;border-color:${T}" data-animate><b>ระยะเวลาก่อสร้าง 14 เดือน</b>มิถุนายน 2570 ถึงกรกฎาคม 2571 แบ่งสองระยะ ห้องอ่านชั้น 1 เปิดก่อน</div>
<div class="note" style="left:900px;top:410px;width:330px;border-color:${A}" data-animate><b>สถาปนิกผู้รับผิดชอบ</b>วรางคณา ทองดี · ใบอนุญาต ส-สถ ตัวอย่าง</div>`),
  ].join("\n"),
};
