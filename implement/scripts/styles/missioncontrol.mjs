// Space Mission Control: a wall of consoles. One big central screen, two side stacks of small monitors,
// and the mission clock at the top centre that runs forward from slide to slide.
import { shellCss, slide } from "./_shell.mjs";
const id = "missioncontrol", S = `[data-style="${id}"]`;
const BL = "#60a5fa", OR = "#f97316", GN = "#34d399", BG = "#071426", SC = "#0a1d33", BZ = "#1c3050", INK = "#e8f1ff", MU = "#a5b9d4", AM = "#fbbf24";
const N = 8;
const s = (n, section, clock, body) => slide({ cls: "mc", brand: "ORBITAL DESK · ตัวอย่าง", section, foot: "ภารกิจ ศศิ-1 · ห้องควบคุมภารกิจ · ข้อมูลสมมติ", n, total: N }, `<div class="mc-clk"><b>${clock}</b><span>${clock.startsWith("T−") ? "นับถอยหลังสู่การปล่อย" : "เวลาหลังปล่อย"}</span></div>` + body, n === 1);
// bezels are decoration; what they show is placed on top as normal content
const mon = ([x, y, w, h], cls = "") => `<div class="mc-m${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-hidden="true">${cls === " off" ? idle(w, h) : ""}</div>`;
// monitors without a caption keep running: trace, bars or sweep, in turn
let mk = 0;
const idle = (w, h) => {
  const k = mk++, W = w - 36, H = h - 36;
  const art = k % 3 === 0 ? `<path d="M${Array.from({ length: 25 }, (_, i) => `${(i / 24 * W).toFixed(0)} ${(H / 2 + Math.sin(i * .7 + k) * H * .22 + Math.sin(i * 1.9 + k * 2) * H * .12).toFixed(0)}`).join("L")}" stroke="#34d399" stroke-width="2"/><path d="M0 ${H / 2}H${W}M0 ${H - 2}H${W}" stroke="#1f3b63"/>`
    : k % 3 === 1 ? Array.from({ length: 7 }, (_, i) => { const v = H * (.3 + .6 * Math.abs(Math.sin(i * 1.3 + k))); return `<path d="M${((i + .5) * W / 7).toFixed(0)} ${H}V${(H - v).toFixed(0)}" stroke="${i === k % 7 ? "#f97316" : "#60a5fa"}" stroke-width="9"/>`; }).join("")
    : `<g transform="translate(${W / 2} ${H / 2})" stroke="#2c5286"><circle r="${H * .46}"/><circle r="${H * .26}"/><path d="M${-H * .46} 0H${H * .46}M0 ${-H * .46}V${H * .46}"/><path d="M0 0L${(H * .46 * Math.cos(k)).toFixed(0)} ${(H * .46 * Math.sin(k)).toFixed(0)}" stroke="#34d399" stroke-width="3"/><circle cx="${(H * .2 * Math.cos(k * 2)).toFixed(0)}" cy="${(H * .3 * Math.sin(k * 2)).toFixed(0)}" r="4" fill="#f97316" stroke="none"/></g>`;
  return `<svg style="position:absolute;left:18px;top:18px" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">${art}</svg>`;
};
const STD = { c: [228, 72, 824, 590], side: [[20, 72], [20, 272], [20, 472], [1068, 72], [1068, 272], [1068, 472]].map(([x, y]) => [x, y, 192, 190]) };
const wall = (side = "") => mon(STD.c, " big") + STD.side.map((r, k) => mon(r, side.includes(k) ? " off" : "")).join("");
// small facts inside side monitors
const fact = (k, lab, val, note) => { const [x, y] = STD.side[k]; return `<div class="mc-f" style="left:${x + 16}px;top:${y + 16}px;width:160px" data-animate><span>${lab}</span><b>${val}</b>${note ? `<p>${note}</p>` : ""}</div>`; };
// decorative mini traces
const trace = (k, seed) => { const [x, y] = STD.side[k]; const d = Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${i * 4} ${(40 + 22 * Math.sin(i * 0.35 * seed + seed) + 8 * Math.sin(i * 1.7)).toFixed(1)}`).join(""); return `<svg class="d mc-tr" style="left:${x + 16}px;top:${y + 110}px" viewBox="0 0 160 70" aria-hidden="true"><path d="M0 35H160" stroke="${BZ}"/><path d="${d}" fill="none" stroke="${seed % 2 ? GN : BL}" stroke-width="2"/></svg>`; };

// cover trajectory
const traj = `<svg class="d mc-trj" viewBox="0 0 800 420" aria-hidden="true">
${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 89) % 420}" r="${i % 7 ? 1 : 1.8}" fill="${MU}" opacity=".6"/>`).join("")}
<circle cx="140" cy="330" r="92" fill="#123a6b"/><path d="M58 300c30-20 60 4 84-12s50-30 80-6M70 360c40-10 70 18 110 4" stroke="${GN}" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/><circle cx="140" cy="330" r="92" fill="none" stroke="${BL}" stroke-width="2"/>
<ellipse cx="140" cy="330" rx="122" ry="40" fill="none" stroke="${BL}" stroke-dasharray="3 6" opacity=".7"/>
<path d="M258 318C380 140 560 60 664 96" fill="none" stroke="${OR}" stroke-width="3" stroke-dasharray="10 8"/>
<circle cx="690" cy="112" r="46" fill="#c9d3e2"/><circle cx="676" cy="100" r="9" fill="#a3afc2"/><circle cx="704" cy="128" r="12" fill="#a3afc2"/><circle cx="700" cy="94" r="5" fill="#a3afc2"/>
<ellipse cx="690" cy="112" rx="70" ry="24" fill="none" stroke="${OR}" stroke-width="2"/>
<circle cx="258" cy="318" r="7" fill="${OR}"/><circle cx="620" cy="88" r="7" fill="${OR}"/></svg>`;

// attitude ball: roll 12°, pitch +8°
const ROLL = 12, PITCH = 8, R = 170;
const ball = `<svg class="d mc-ball" viewBox="-210 -210 420 420" role="img" aria-label="ลูกบอลท่าทาง เอียงข้าง 12 องศา เงยหัว 8 องศา">
<defs><clipPath id="mcB"><circle r="${R}"/></clipPath></defs>
<g clip-path="url(#mcB)"><g transform="rotate(${-ROLL}) translate(0 ${PITCH * 6})"><rect x="-260" y="-520" width="520" height="520" fill="#2b5c9e"/><rect x="-260" y="0" width="520" height="520" fill="#7a4a24"/><path d="M-260 0H260" stroke="${INK}" stroke-width="3"/>
${[-30, -20, -10, 10, 20, 30].map((p) => `<path d="M${-(Math.abs(p) % 20 ? 30 : 56)} ${-p * 6}H${Math.abs(p) % 20 ? 30 : 56}" stroke="${INK}" stroke-width="2"/>`).join("")}</g>
<ellipse rx="${R}" ry="${R * 0.28}" fill="none" stroke="${INK}" stroke-opacity=".25"/><path d="M0 -${R}V${R}" stroke="${INK}" stroke-opacity=".25"/></g>
<circle r="${R}" fill="none" stroke="${BZ}" stroke-width="14"/>
${Array.from({ length: 37 }, (_, i) => { const a = (i * 10 - 180) * Math.PI / 180; const r1 = R + 14, r2 = R + (i % 3 ? 22 : 32); return `<path d="M${(Math.sin(a) * r1).toFixed(1)} ${(-Math.cos(a) * r1).toFixed(1)}L${(Math.sin(a) * r2).toFixed(1)} ${(-Math.cos(a) * r2).toFixed(1)}" stroke="${MU}" stroke-width="2"/>`; }).join("")}
<path d="M0 ${-R - 8}l-10 -18h20z" fill="${OR}" transform="rotate(${ROLL})"/>
<path d="M-90 0H-30L-14 18L0 0L14 18L30 0H90" fill="none" stroke="${AM}" stroke-width="6" stroke-linejoin="round"/></svg>`;
// gauge: value 0..1 mapped to a 240° sweep
const gauge = (v) => { const a0 = -120, a = a0 + 240 * v, rad = (d) => d * Math.PI / 180, pt = (d, r) => `${(Math.sin(rad(d)) * r).toFixed(1)} ${(-Math.cos(rad(d)) * r).toFixed(1)}`; return `<svg viewBox="-80 -80 160 130" aria-hidden="true"><path d="M${pt(a0, 64)}A64 64 0 1 1 ${pt(120, 64)}" fill="none" stroke="${BZ}" stroke-width="12"/><path d="M${pt(a0, 64)}A64 64 0 ${240 * v > 180 ? 1 : 0} 1 ${pt(a, 64)}" fill="none" stroke="${v < 0.3 ? OR : GN}" stroke-width="12"/><path d="M0 0L${pt(a, 52)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle r="7" fill="${INK}"/></svg>`; };

// ground track: three passes, each 24° further west
const gx = (lon) => ((lon + 180) / 360) * 1200, gy = (lat) => ((90 - lat) / 180) * 380;
const pass = (k) => { let d = ""; for (let i = 0; i <= 120; i++) { const lon = -180 + i * 3; const lat = 51.6 * Math.sin(((lon + 40 + k * 24) * Math.PI) / 180); d += `${i ? "L" : "M"}${gx(lon).toFixed(1)} ${gy(lat).toFixed(1)}`; } return d; };
const stations = [["เชียงใหม่", 99, 18.8], ["สงขลา", 100.6, 7.2], ["ชิลี", -70, -30]];

// telemetry strips: name, unit, value series generator, limits
const strips = [["แบตเตอรี่", "V", 28.4, (i) => 28 + 0.5 * Math.sin(i / 5), 26, 30], ["อุณหภูมิแผงวงจร", "°C", 21.6, (i) => 20 + 2 * Math.sin(i / 9) + 0.4 * Math.sin(i), 5, 35], ["สัญญาณรับ", "dBm", -98, (i) => -100 + 3 * Math.sin(i / 4) + (i > 44 ? -4 : 0), -110, -85], ["อัตราหมุน", "°/s", 0.02, (i) => 0.05 * Math.sin(i / 3) * Math.exp(-i / 30), -0.2, 0.2], ["ถังเชื้อเพลิง", "%", 62, (i) => 70 - i * 0.14 - (i > 30 && i < 36 ? (i - 30) * 0.2 : i >= 36 ? 1.2 : 0), 20, 100]];
const strip = ([, , , f, lo, hi]) => { const pts = Array.from({ length: 60 }, (_, i) => { const v = f(i); return `${i ? "L" : "M"}${(i * 10).toFixed(0)} ${(80 - ((v - lo) / (hi - lo)) * 80).toFixed(1)}`; }).join(""); return pts; };

// seating: three curved tiers in front of the wall screen
const seats = [["1", "อำนวยการบิน", 0, 0], ["2", "วิถีโคจร", 1, -1], ["3", "พลังงาน", 1, 1], ["4", "สื่อสาร", 1, -2], ["5", "ท่าทาง", 1, 2], ["6", "เครือข่ายภาคพื้น", 2, -2], ["7", "ภาระบรรทุก", 2, -1], ["8", "สภาพอากาศ", 2, 1], ["9", "ความปลอดภัย", 2, 2]];
const seatXY = ([, , row, k]) => { const r = 150 + row * 90, a = (k * 16 * Math.PI) / 180; return [400 + Math.sin(a) * r, 480 - Math.cos(a) * r]; };

const poll = [["อำนวยการบิน", "ดร.นภัสสร", 1], ["วิถีโคจร", "กิตติพัฒน์", 1], ["พลังงาน", "ศิรินทร์", 1], ["สื่อสาร", "ธนากร", 1], ["ท่าทาง", "พิมพ์ชนก", 1], ["เครือข่ายภาคพื้น", "วรเมธ", 1], ["ภาระบรรทุก", "อรุณี", 1], ["สภาพอากาศ", "ชยพล", 0]];

export default {
  id, name: "Space Mission Control", category: "science", register: "education", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["globe-hemisphere-east", "bold"]],
  routing: {
    useWhen: "บรรยายวิทยาศาสตร์อวกาศ ซ้อมแผนฉุกเฉิน ห้องปฏิบัติการ ทีมที่ต้องตัดสินใจตามเวลาและข้อมูลสด",
    fonts: "Space Mono EN · Noto Sans Thai TH",
    grammar: "ผนังจอควบคุม จอกลางใหญ่หนึ่งจอ จอเล็กซ้อนสองข้าง นาฬิกาภารกิจกลางด้านบนเดินหน้าทุกหน้า ลูกบอลท่าทาง เกจ แผนที่วงโคจร กราฟ telemetry",
    avoid: "โลโก้หน่วยงานอวกาศจริง ภาพถ่ายนักบินอวกาศ และการ์ดสีพาสเทล",
  },
  css: shellCss(id, { a1: BL, a2: OR, a3: GN, bg0: BG, bg1: SC, ink: INK, muted: MU, line: BZ, soft: "#173255" },
    { display: '"Noto Sans Thai",sans-serif', stage: 670, sans: '"Noto Sans Thai","Space Mono",sans-serif' }) + String.raw`
html${S}${S} .header{left:20px;top:14px;width:380px;height:44px;padding:0}
${S} .header .brand{gap:10px}
${S} .header .mark{width:36px;height:36px;min-width:36px;border-radius:50%;background:${BZ};color:${BL}}
${S} .brand-text strong{font:700 14px/1.3 "Space Mono","Noto Sans Thai",monospace;letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
${S} h1{font-size:50px;font-weight:700}
${S} h2{font-size:32px;font-weight:700}
${S} h3{font-size:19px;font-weight:600}
${S} p{font-size:17px}
${S} .mono{font-family:"Space Mono","Noto Sans Thai",monospace}
${S} .mc-clk{left:440px;top:6px;width:400px;text-align:center;font:400 14px/1.3 "Noto Sans Thai",sans-serif;color:${MU}}
${S} .mc-clk b{display:block;font:700 34px/1.3 "Space Mono","Noto Sans Thai",monospace;color:${OR};letter-spacing:.04em}
${S} .mc-m{border:6px solid ${BZ};border-radius:12px;background:${SC};box-shadow:inset 0 0 0 1px #2a4670}
${S} .mc-m.big{border-width:9px;border-radius:16px;background:repeating-linear-gradient(0deg,#0b1f37 0 2px,${SC} 2px 4px)}
${S} .mc-m.off{background:#050d18}
${S} .mc-f span{display:block;font:400 14px/1.4 "Space Mono","Noto Sans Thai",monospace;color:${MU}}
${S} .mc-f b{display:block;font:700 28px/1.3 "Space Mono","Noto Sans Thai",monospace;color:${INK}}
${S} .mc-f p{font-size:15px;line-height:1.5;margin-top:4px}
${S} .mc-tr{width:160px;height:70px}
${S} .lab{font:400 15px/1.4 "Space Mono","Noto Sans Thai",monospace;color:${MU};letter-spacing:.06em}
@keyframes mcOn{0%{opacity:0;transform:scaleY(.04)}60%{opacity:1;transform:scaleY(1.02)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:mcOn}
${S} b.go{color:${GN}}${S} b.hold{color:${AM}}

/* 1 */ ${S} .mc-trj{left:248px;top:250px;width:784px;height:400px}
/* 2 */ ${S} .mc-poll{left:252px;top:180px;width:776px;list-style:none;margin:0;padding:0}
${S} .mc-poll li{display:grid;grid-template-columns:28px 210px 1fr 90px;gap:14px;align-items:center;padding:10px 6px;border-bottom:1px solid ${BZ};font-size:17px}
${S} .mc-poll i{width:22px;height:22px;border-radius:50%;background:${GN};box-shadow:0 0 0 4px rgba(52,211,153,.2)}
${S} .mc-poll li.h i{background:${AM};box-shadow:0 0 0 4px rgba(251,191,36,.25)}
${S} .mc-poll b{font:700 16px/1.3 "Space Mono","Noto Sans Thai",monospace;text-align:right}
/* 3 */ ${S} .mc-ball{left:486px;top:100px;width:530px;height:530px}
${S} .mc-g{left:1084px;width:160px}${S} .mc-g svg{display:block;width:160px;height:120px}
${S} .mc-g b{display:block;font:700 22px/1.3 "Space Mono","Noto Sans Thai",monospace;text-align:center;margin-top:-30px}${S} .mc-g span{display:block;text-align:center;font-size:14px;color:${MU}}
/* 4 */ ${S} .mc-map{left:29px;top:81px;width:1222px;height:382px}
${S} .mc-pf{width:186px}${S} .mc-pf b{display:block;font:700 22px/1.3 "Space Mono","Noto Sans Thai",monospace;color:${OR}}${S} .mc-pf p{font-size:15px;line-height:1.5}
/* 5 */ ${S} .mc-st{left:250px;width:780px;display:grid;grid-template-columns:150px 1fr 120px;gap:14px;align-items:center}
${S} .mc-st svg{width:100%;height:80px}${S} .mc-st h3{font-size:16px}
${S} .mc-st b{font:700 24px/1.3 "Space Mono","Noto Sans Thai",monospace;text-align:right}${S} .mc-st b small{font-size:14px;color:${MU}}
/* 6 */ ${S} .mc-node{width:250px;padding:12px 16px;border:2px solid ${BL};border-radius:4px;background:${BG};font-size:16px;line-height:1.5}
${S} .mc-node.q{border-color:${AM}}${S} .mc-node.ab{border-color:${OR};background:#3a1a08}${S} .mc-node.ok{border-color:${GN}}
${S} .mc-yn{font:700 14px/1.3 "Space Mono","Noto Sans Thai",monospace;color:${MU};background:${SC};padding:0 6px}
/* 7 */ ${S} .mc-room{left:288px;top:150px;width:704px;height:494px}
${S} .mc-leg{width:170px;list-style:none;margin:0;padding:0}${S} .mc-leg li{display:grid;grid-template-columns:28px 1fr;gap:6px;padding:4px 0;font-size:15px;line-height:1.45}${S} .mc-leg b{font:700 15px/1.45 "Space Mono","Noto Sans Thai",monospace;color:${OR}}
/* 8 */ ${S} .mc-log{left:262px;top:190px;width:756px;font:400 16px/1.5 "Space Mono","Noto Sans Thai",monospace}
${S} .mc-log div{display:grid;grid-template-columns:110px 1fr;gap:16px;padding:9px 0;border-bottom:1px dashed ${BZ}}
${S} .mc-log time{color:${OR}}

@media(max-width:720px){
  ${S} .mc-m,${S} .mc-tr,${S} .mc-yn,${S} .mc-lines{display:none}
  ${S} .content>.mc-clk{order:-3}${S} .content>h2{order:-2}${S} .mc-sb{display:none}
  ${S} h1{font-size:36px}${S} h2{font-size:27px}
  ${S} .mc-trj{height:220px;padding:0!important;order:2}
  ${S} .mc-poll li{grid-template-columns:22px 1fr 1fr 50px;gap:8px;font-size:15px}
  ${S} .mc-ball{height:320px;padding:0!important}
  ${S} .mc-g{display:grid;grid-template-columns:120px 1fr;align-items:center}${S} .mc-g svg{width:120px;height:90px}${S} .mc-g b{margin:0;text-align:left}${S} .mc-g span{text-align:left;grid-column:2}
  ${S} .mc-map{height:200px;padding:0!important}
  ${S} .mc-st{grid-template-columns:1fr 90px}${S} .mc-st svg{grid-column:1/3;order:3;height:56px}
  ${S} .mc-node{margin:6px 22px}
  ${S} .mc-room{height:340px;padding:0!important}
  ${S} .mc-log div{grid-template-columns:80px 1fr}
}
`,
  slides: [
    s(1, "บรรยายสรุปภารกิจ", "T−12:04:33", `
${wall()}
<div class="lab" style="left:262px;top:100px;width:600px" data-animate>MISSION SASI-1 · ขั้วใต้ดวงจันทร์</div>
<h1 style="left:262px;top:126px;width:760px" data-words>ภารกิจ ศศิ-1</h1>
<p style="left:262px;top:226px;width:560px" data-animate>ดาวเทียมสำรวจขนาด 184 กิโลกรัม ปล่อย 14 มีนาคม 2570 เวลา 05:12 ถึงวงโคจรดวงจันทร์ภายใน 5 วัน</p>
${traj}
${fact(0, "MASS", "184 kg", "รวมเชื้อเพลิง 41 กก.")}${fact(1, "TLI", "T+00:38", "จุดเครื่องมุ่งหน้าดวงจันทร์")}${trace(2, 3)}${fact(2, "LINK", "S-band")}
${fact(3, "STATIONS", "3", "เชียงใหม่ สงขลา ชิลี")}${fact(4, "WINDOW", "11 min", "หน้าต่างปล่อยวันนั้น")}${fact(5, "CREW", "14", "ทีมควบคุม 3 กะ")}`),

    s(2, "โพลความพร้อม", "T−00:45:00", `
${wall([0, 1, 2])}
<h2 style="left:252px;top:96px;width:776px" data-words>โพลความพร้อมรอบสุดท้าย</h2>
<p class="lab" style="left:252px;top:146px;width:776px" data-animate>ผู้อำนวยการบินถามทีละสถานี ทุกคนต้องตอบภายใน 60 วินาที</p>
<ol class="mc-poll" data-animate>${poll.map(([r, n, g]) => `<li class="${g ? "" : "h"}"><i></i><span>${r}</span><span class="mute" style="color:${MU}">${n}</span><b class="${g ? "go" : "hold"}">${g ? "GO" : "HOLD"}</b></li>`).join("")}</ol>
<div class="mc-f" style="left:1084px;top:88px;width:160px" data-animate><span>RESULT</span><b class="go">7 / 8</b><p>ทุกสถานีพร้อม ยกเว้นสภาพอากาศ</p></div>
<div class="mc-f" style="left:1084px;top:288px;width:160px" data-animate><span>HOLD</span><b class="hold" style="font-size:22px">ลมชั้นบน</b><p>วัดได้ 31 นอต เกณฑ์ไม่เกิน 28</p></div>
<div class="mc-f" style="left:1084px;top:488px;width:160px" data-animate><span>NEXT POLL</span><b>T−00:20</b><p>บอลลูนรอบใหม่ขึ้น 04:30</p></div>`),

    s(3, "ท่าทางยาน", "T+00:09:12", `
${mon([450, 72, 602, 590], " big")}${STD.side.slice(3).map((r) => mon(r)).join("")}
<h2 style="left:28px;top:96px;width:400px" data-words>แยกตัวแล้ว ยานนิ่งภายใน 40 วินาที</h2>
<p style="left:28px;top:240px;width:400px" data-animate>หลังแยกจากจรวดขั้นที่ 2 ยานหมุนอยู่ 3.1 องศาต่อวินาที ล้อปฏิกิริยาดึงกลับจนเหลือ 0.02</p>
<div style="left:28px;top:400px;width:400px" data-animate><div class="lab">ROLL · PITCH · YAW</div><div class="mono" style="font-size:40px;font-weight:700">+12° +8° −3°</div><p style="font-size:15px;color:${MU}">หันแผงโซลาร์เข้าหาดวงอาทิตย์ตามแผน</p></div>
${ball}
${[["แบตเตอรี่", 0.87, "87%"], ["เชื้อเพลิง", 0.62, "62%"], ["ล้อปฏิกิริยา", 0.24, "24%"]].map(([t, v, x], k) => `<div class="mc-g" style="top:${STD.side[3 + k][1] + 24}px" data-animate>${gauge(v)}<b>${x}</b><span>${t}</span></div>`).join("")}`),

    s(4, "แนววงโคจร", "T+01:32:00", `
${mon([20, 72, 1240, 400], " big")}${Array.from({ length: 6 }, (_, k) => mon([20 + k * 208, 484, 200, 178])).join("")}
<svg class="d mc-map" viewBox="0 0 1200 380" role="img" aria-label="แนวเส้นทางภาคพื้นดินสามรอบโคจร เลื่อนไปทางตะวันตกรอบละ 24 องศา ผ่านสถานีเชียงใหม่ สงขลา และชิลี">
${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 100} 0V380" stroke="${BZ}"/>`).join("")}${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${i * 63.3}H1200" stroke="${BZ}"/>`).join("")}<path d="M0 190H1200" stroke="#2f5283" stroke-width="2"/>
${stations.map(([, lon, lat]) => `<circle cx="${gx(lon)}" cy="${gy(lat)}" r="58" fill="${GN}" fill-opacity=".1" stroke="${GN}" stroke-dasharray="4 4"/><rect x="${gx(lon) - 6}" y="${gy(lat) - 6}" width="12" height="12" fill="${GN}"/>`).join("")}
${[2, 1, 0].map((k) => `<path d="${pass(k)}" fill="none" stroke="${k ? BL : OR}" stroke-width="${k ? 2 : 4}" stroke-opacity="${k ? 0.6 : 1}"/>`).join("")}
<circle cx="${gx(20)}" cy="${gy(51.6 * Math.sin((60 * Math.PI) / 180))}" r="10" fill="${OR}"/></svg>
<h2 style="left:48px;top:96px;width:520px;background:${SC};padding:0 8px" data-words>สามรอบแรก ผ่านสถานีไหนบ้าง</h2>
${[["PASS 1", "06:41", "เชียงใหม่ เห็นยาน 9 นาที"], ["PASS 1", "06:49", "สงขลา เห็นยาน 7 นาที"], ["PASS 2", "07:52", "ชิลี เห็นยาน 11 นาที"], ["PASS 3", "09:12", "เชียงใหม่ เห็นยาน 6 นาที"], ["DATA", "412 MB", "ดาวน์โหลดได้ในสามรอบ"], ["GAP", "52 นาที", "ช่วงยาวสุดที่ไม่มีสถานีเห็น"]].map(([a, b, c], k) => `<div class="mc-pf" style="left:${36 + k * 208}px;top:504px" data-animate><span class="lab">${a}</span><b>${b}</b><p>${c}</p></div>`).join("")}`),

    s(5, "telemetry", "T+02:10:40", `
${wall([3, 4, 5])}
<div class="mc-f" style="left:36px;top:88px;width:160px" data-animate><span>TELEMETRY</span><b>5 ช่อง</b></div>
<h2 style="left:36px;top:288px;width:170px;font-size:24px" data-words>ทุกค่าอยู่ในกรอบ ยกเว้นสัญญาณ</h2>
<p style="left:36px;top:488px;width:168px;font-size:15px" data-animate>สัญญาณตกช่วงท้ายเพราะสถานีเชียงใหม่กำลังลับขอบฟ้า</p>
${strips.map((st, k) => `<div class="mc-st" style="top:${94 + k * 112}px" data-animate><div><h3>${st[0]}</h3><span class="lab">${st[4]} ถึง ${st[5]} ${st[1]}</span></div><svg viewBox="0 0 590 80" preserveAspectRatio="none" aria-hidden="true"><rect width="590" height="80" fill="#0d2441"/><path d="M0 8H590M0 72H590" stroke="${OR}" stroke-dasharray="4 6" stroke-opacity=".6"/><path d="${strip(st)}" fill="none" stroke="${k === 2 ? AM : GN}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><b class="${k === 2 ? "hold" : ""}">${st[2]}<small> ${st[1]}</small></b></div>`).join("")}
`),

    s(6, "กฎยุติภารกิจ", "T+03:05:10", `
${mon(STD.c, " big")}${STD.side.map((r) => mon(r, " off")).join("")}
<svg class="d mc-lines" style="left:228px;top:72px;width:824px;height:590px" viewBox="0 0 824 590" aria-hidden="true"><g fill="none" stroke="${MU}" stroke-width="2"><path d="M412 128V170H242V290M412 170H582V290M242 340V380H132V460M242 380H362V460"/></g></svg>
<h2 style="left:262px;top:96px;width:540px" data-words>ถ้าเครื่องยนต์ขั้นที่ 2 อ่อนแรง</h2>
<div class="mc-node q" style="left:465px;top:150px;width:350px" data-animate>แรงขับต่ำกว่า 90% นานเกิน 3 วินาที</div>
<span class="mc-yn" aria-hidden="true" style="left:424px;top:300px">ใช่</span><span class="mc-yn" aria-hidden="true" style="left:818px;top:300px">ไม่</span>
<div class="mc-node q" style="left:345px;top:362px;width:250px" data-animate>ยังไม่ถึง T+180 วินาที</div>
<div class="mc-node ok" style="left:685px;top:362px;width:250px" data-animate>เดินหน้าตามแผน เฝ้าดูทุก 1 วินาที</div>
<span class="mc-yn" aria-hidden="true" style="left:314px;top:480px">ใช่</span><span class="mc-yn" aria-hidden="true" style="left:598px;top:480px">ไม่</span>
<div class="mc-node ab" style="left:260px;top:532px;width:200px;font-size:15px" data-animate>ยุติ ปล่อยยานตกทะเลในเขตปลอดภัย</div>
<div class="mc-node" style="left:480px;top:532px;width:220px;font-size:15px" data-animate>เผาไหม้ต่อ 40 วินาที เข้าวงโคจรต่ำ</div>`),

    s(7, "ผังห้อง", "T+05:00:00", `
${mon(STD.c, " big")}${STD.side.map((r) => mon(r)).join("")}
<svg class="d mc-room" viewBox="0 0 784 550" role="img" aria-label="ผังห้องควบคุม โต๊ะสามแถวโค้ง 9 ตำแหน่ง หันหน้าเข้าจอหลัก">
<rect x="150" y="18" width="484" height="22" fill="${BL}" opacity=".7"/>
${[150, 240, 330].map((r, i) => `<path d="M${400 - Math.sin(0.7) * r} ${480 - Math.cos(0.7) * r}A${r} ${r} 0 0 1 ${400 + Math.sin(0.7) * r} ${480 - Math.cos(0.7) * r}" fill="none" stroke="${BZ}" stroke-width="34"/>`).join("")}
${seats.map((st) => { const [x, y] = seatXY(st); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${st[0] === "1" ? OR : SC}" stroke="${st[0] === "1" ? OR : BL}" stroke-width="3"/><text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" text-anchor="middle" font-family="Space Mono,Noto Sans Thai,monospace" font-weight="700" font-size="20" fill="${INK}">${st[0]}</text>`; }).join("")}
<rect x="356" y="500" width="88" height="34" fill="none" stroke="${MU}" stroke-dasharray="5 5"/></svg>
<h2 style="left:262px;top:96px;width:400px;font-size:26px" data-words>ใครนั่งตรงไหน</h2>
${trace(1, 5)}${trace(4, 2)}<ul class="mc-leg" style="left:36px;top:100px" data-animate>${seats.slice(0, 5).map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join("")}</ul>
<p style="left:36px;top:492px;width:160px;font-size:15px" data-animate>แถวหน้าดูแลตัวยาน แถวหลังดูแลระบบภาคพื้น</p>
<ul class="mc-leg" style="left:1084px;top:100px" data-animate>${seats.slice(5).map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join("")}</ul>
<p style="left:1084px;top:492px;width:160px;font-size:15px" data-animate>กรอบประหลังห้องคือที่นั่งผู้สังเกตการณ์</p>`),

    s(8, "ส่งเวร", "T+13:48:00", `
${wall([0, 1, 2, 3, 4, 5])}
<h2 style="left:262px;top:96px;width:740px" data-words>ส่งเวรกะ B · 14 มีนาคม 2570 19:00</h2>
<div class="mc-log" data-animate><div><time>05:12</time><span>ปล่อยตรงเวลา หลังเลื่อนรอลม 20 นาที</span></div><div><time>05:50</time><span>จุดเครื่องมุ่งหน้าดวงจันทร์ 6 นาที 12 วินาที</span></div><div><time>12:30</time><span>แก้ค่าเซนเซอร์ดวงอาทิตย์ตัวที่ 2 เรียบร้อย</span></div><div><time>18:40</time><span>ยานสุขภาพดีทุกระบบ ไม่มีงานค้าง</span></div></div>
<p style="left:262px;top:520px;width:740px;color:${MU}" data-animate>ผู้ส่งเวร ดร.นภัสสร · ผู้รับเวร กิตติพัฒน์ · ประชุมสรุปถัดไป 15 มีนาคม 07:00</p>`),
  ].join("\n"),
};
