// Automotive Performance: panels cut at -12 degrees, speed lines enter from the right edge, and the title runs along the
// bottom edge like a number plate strip. One car profile path is reused for the cover, the chassis, the strip and the aero slide.
import { shellCss, slide } from "./_shell.mjs";
const id = "automotiveperformance", S = `[data-style="${id}"]`;
const R = "#ef233c", A = "#fca311", K = "#080b12", P = "#141a24", P2 = "#202938", I = "#f0f4f8", M = "#a8b3c2";
const N = 8, TAN = Math.tan(12 * Math.PI / 180);
const s = (n, section, body) => slide({ cls: "av", brand: "TORQUE VECTOR · ตัวอย่าง", section, foot: "R7 รุ่นปี 2570 · ตัวเลขทดสอบภายใน ข้อมูลสมมติ", n, total: N }, body, n === 1);
const r1 = (v) => v.toFixed(1);

// side profile, nose to the right, box 1200 x 340, wheels at x 270 / 930, ground y 336
const BODY = "M88 266L92 214C96 192 112 180 142 174L304 160C390 148 440 112 524 94C610 76 706 74 786 86C866 98 930 138 992 160L1102 182C1142 190 1166 206 1172 232L1176 266L1023 270A94 94 0 0 0 837 270L363 270A94 94 0 0 0 177 270Z";
const GLASS = "M486 122C560 98 650 92 760 100C820 106 872 130 912 154L506 158Z";
const wheel = (cx, r = 78) => `<circle cx="${cx}" cy="258" r="${r}" fill="#05070b"/><circle cx="${cx}" cy="258" r="${r * 0.66}" fill="${P2}" stroke="${M}" stroke-width="3"/>${Array.from({ length: 5 }, (_, i) => { const a = i * 2 * Math.PI / 5 - Math.PI / 2; return `<path d="M${cx} 258L${r1(cx + r * 0.6 * Math.cos(a))} ${r1(258 + r * 0.6 * Math.sin(a))}" stroke="${M}" stroke-width="8" stroke-linecap="round"/>`; }).join("")}<circle cx="${cx}" cy="258" r="${r * 0.14}" fill="${R}"/>`;
const car = (fill = "#d9dee5", extra = "") => `<path d="${BODY}" fill="${fill}"/><path d="${GLASS}" fill="${K}"/><path d="M610 100V268M486 160H930" stroke="${K}" stroke-opacity=".35" stroke-width="3"/><path d="M1110 196L1166 214" stroke="${A}" stroke-width="8" stroke-linecap="round"/><path d="M96 206H150" stroke="${R}" stroke-width="8" stroke-linecap="round"/>${wheel(270)}${wheel(930)}${extra}`;
// speed lines enter from the right edge, deterministic lengths
const speed = (n, y0, y1, w = 1280) => `<svg class="d av-speed" style="left:0;top:0;width:1280px;height:664px" viewBox="0 0 1280 664" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const y = y0 + ((i * 53) % (y1 - y0)), len = 120 + ((i * 97) % 360); return `<path d="M${w} ${y}h-${len}" stroke="${i % 5 === 0 ? R : M}" stroke-opacity="${i % 5 === 0 ? 0.9 : 0.35}" stroke-width="${1 + (i % 3)}"/>`; }).join("")}</svg>`;
// a slab with -12 degree ends
const slab = (x, y, w, h, c) => `<path d="M${x + h * TAN} ${y}H${x + w + h * TAN}L${x + w} ${y + h}H${x}Z" fill="${c}"/>`;

// 2 · dials
const dial = (cx, cy, r, max, step, val, unit) => {
  const ang = (v) => (-210 + 240 * v / max) * Math.PI / 180, P_ = (v, rr) => [cx + rr * Math.cos(ang(v)), cy + rr * Math.sin(ang(v))];
  const arc = (v0, v1, rr) => { const [x0, y0] = P_(v0, rr), [x1, y1] = P_(v1, rr); return `M${r1(x0)} ${r1(y0)}A${rr} ${rr} 0 ${240 * (v1 - v0) / max > 180 ? 1 : 0} 1 ${r1(x1)} ${r1(y1)}`; };
  let t = "";
  for (let v = 0; v <= max; v += step / 4) { const big = v % step === 0, [x0, y0] = P_(v, r - (big ? 26 : 14)), [x1, y1] = P_(v, r); t += `<path d="M${r1(x0)} ${r1(y0)}L${r1(x1)} ${r1(y1)}" stroke="${v > max * 0.8 ? R : I}" stroke-width="${big ? 4 : 2}"/>`; if (big) { const [tx, ty] = P_(v, r - 52); t += `<text x="${r1(tx)}" y="${r1(ty + 9)}" text-anchor="middle" class="av-tk">${v}</text>`; } }
  const [nx, ny] = P_(val, r - 20);
  return `<circle cx="${cx}" cy="${cy}" r="${r + 16}" fill="${K}" stroke="${P2}" stroke-width="10"/><path d="${arc(0, val, r + 4)}" fill="none" stroke="${R}" stroke-width="7"/>${t}<path d="M${cx} ${cy}L${r1(nx)} ${r1(ny)}" stroke="${A}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="18" fill="${P2}" stroke="${A}" stroke-width="4"/><text x="${cx}" y="${cy + r * 0.62}" text-anchor="middle" class="av-tk" style="font-size:22px;fill:${M}">${unit}</text>`;
};

// 3 · circuit, three sectors drawn from one smooth closed curve
const TP = [[80, 380], [92, 250], [150, 140], [262, 92], [380, 122], [430, 212], [522, 244], [642, 170], [722, 92], [742, 206], [690, 334], [560, 420], [400, 446], [230, 452]];
const seg = (p, a, b) => { const n = p.length, g = (i) => p[(i + n) % n]; let d = `M${p[a][0]} ${p[a][1]}`; for (let i = a; i !== b; i = (i + 1) % n) { const [q, c, e, f] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${r1(c[0] + (e[0] - q[0]) / 6)} ${r1(c[1] + (e[1] - q[1]) / 6)} ${r1(e[0] - (f[0] - c[0]) / 6)} ${r1(e[1] - (f[1] - c[1]) / 6)} ${e[0]} ${e[1]}`; } return d; };
const SECT = [["S1", 0, 5, 38.912, R], ["S2", 5, 10, 41.205, A], ["S3", 10, 0, 32.267, "#8ecae6"]];
const lap = SECT.reduce((a, x) => a + x[3], 0);
const lapTxt = `${Math.floor(lap / 60)}:${(lap % 60).toFixed(3).padStart(6, "0")}`;
const track = `<path d="${seg(TP, 0, 0)}" fill="none" stroke="${P2}" stroke-width="34" stroke-linejoin="round"/>${SECT.map(([, a, b, , c]) => `<path d="${seg(TP, a, b)}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`).join("")}`
  + [1, 3, 5, 7, 8, 10, 12].map((k, i) => `<circle cx="${TP[k][0]}" cy="${TP[k][1]}" r="15" fill="${K}" stroke="${I}" stroke-width="2"/><text x="${TP[k][0]}" y="${TP[k][1] + 7}" text-anchor="middle" class="av-tk" style="font-size:20px">${i + 1}</text>`).join("")
  + `<path d="M62 380h36" stroke="${I}" stroke-width="6"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${62 + (i % 3) * 12}" y="${386 + Math.floor(i / 3) * 8}" width="6" height="8" fill="${(i + Math.floor(i / 3)) % 2 ? I : K}"/>`).join("")}`;

// 5 · constant-acceleration launch: 0–100 km/h in 3.6 s
const acc = 100 / 3.6 / 3.6, dist = (t) => 0.5 * acc * t * t, X = (d) => 230 + d / 52 * 1000;
const ticks = [0, 1, 2, 3, 3.6];
const strip = `<rect x="0" y="250" width="1280" height="150" fill="${P}"/>${Array.from({ length: 27 }, (_, i) => `<path d="M${i * 50} 325h26" stroke="${M}" stroke-opacity=".5" stroke-width="4"/>`).join("")}<path d="M230 240V410M${X(50)} 240V410" stroke="${I}" stroke-width="3"/>`
  + `<defs><g id="av-car">${car()}</g></defs>` + ticks.map((t, i) => `<use href="#av-car" opacity="${0.3 + 0.7 * i / 4}" transform="translate(${r1(X(dist(t)) - 188)} 262) scale(.16)"/><path d="M${r1(X(dist(t)))} 410v22" stroke="${A}" stroke-width="3"/><text x="${r1(X(dist(t)))}" y="458" text-anchor="middle" class="av-tk" style="font-size:26px">${t} s</text><text x="${r1(X(dist(t)))}" y="232" text-anchor="middle" class="av-tk" style="font-size:30px;fill:${i === 4 ? R : I}">${Math.round(acc * t * 3.6)}</text><text x="${r1(X(dist(t)))}" y="496" text-anchor="middle" class="av-tk" style="fill:${M}">${r1(dist(t))} m</text>`).join("");

// 6 · two models, bars pushed out from the centre
const specs = [["กำลังสูงสุด", "kW", 510, 380], ["แรงบิด", "Nm", 880, 690], ["ระยะทางต่อการชาร์จ", "กม.", 520, 610], ["ความเร็วสูงสุด", "กม./ชม.", 280, 250], ["น้ำหนักรถเปล่า", "กก.", 2060, 2120], ["ชาร์จ 10–80%", "นาที", 19, 23]];

// 7 · streamlines bend over the roof; flow comes from the nose (right)
const roof = [[-200, 266], [60, 266], [92, 214], [142, 174], [304, 160], [524, 94], [786, 86], [992, 160], [1102, 182], [1172, 232], [1250, 266], [1500, 266]];
const topAt = (x) => { for (let i = 1; i < roof.length; i++) if (x <= roof[i][0]) { const [a, b] = [roof[i - 1], roof[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 266; };
const flow = Array.from({ length: 7 }, (_, k) => { const h = 44 + k * 30, f = 1 / (1 + k * 0.55), pts = [];
  for (let x = 1400; x >= -180; x -= 20) { const wake = x < 92 ? Math.max(0, (x + 180) / 272) : 1; pts.push([x, 266 - h - (266 - topAt(x)) * f * wake - (x < 92 ? (1 - wake) * 0 : 0)]); }
  return `<path d="M${pts.map(([x, y]) => `${x} ${r1(y)}`).join("L")}" fill="none" stroke="${k === 0 ? A : "#8ecae6"}" stroke-opacity="${1 - k * 0.1}" stroke-width="${k === 0 ? 4 : 2.5}" stroke-linejoin="round"/>`; }).join("")
  + Array.from({ length: 4 }, (_, k) => `<path d="M60 ${200 + k * 22}C${10 - k * 20} ${200 + k * 22} ${-40 - k * 10} ${230 + k * 10} ${-120} ${236 + k * 14}" fill="none" stroke="#8ecae6" stroke-opacity=".45" stroke-width="2" stroke-dasharray="10 8"/>`).join("");

export default {
  id, name: "Automotive Performance", category: "product", register: "product", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Teko:wght@400;500;600;700&family=Kanit:wght@400;500;600;700&display=swap",
  icons: [["steering-wheel", "bold"]],
  routing: {
    useWhen: "เปิดตัวรถยนต์ มอเตอร์ไซค์ หรือเครื่องจักรสมรรถนะสูง ข้อมูลทดสอบ สเปกเทียบรุ่น และรอบขับทดสอบ",
    fonts: "Teko EN · Kanit TH",
    grammar: "แผ่นตัดเฉียง 12 องศา หัวเรื่องวิ่งตามขอบล่าง เส้นความเร็วเข้าจากขวา ภาพข้างรถเต็มความกว้าง หน้าปัด แผนที่สนามแบ่งเซกเตอร์",
    avoid: "ภาพถ่ายรถจริงหรือโลโก้ผู้ผลิตจริง การ์ดมนเรียงแถว ตัวเลขสมรรถนะที่ไม่ระบุเงื่อนไขทดสอบ",
  },
  css: shellCss(id, { a1: R, a2: "#0b132b", a3: A, bg0: K, bg1: P, ink: I, muted: M, line: "rgba(252,163,17,.28)", soft: P2 },
    { display: '"Kanit",sans-serif', sans: '"Kanit",sans-serif', stage: 664 }) + String.raw`
html${S}${S} .header{left:40px;top:22px}
${S} .header .mark{width:40px;height:30px;border-radius:0;background:${R};color:#fff;transform:skewX(-12deg);font-size:18px}
${S} .brand-text strong{font:600 22px/1.1 Teko,Kanit,sans-serif;letter-spacing:.08em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} h1,${S} h2{font-weight:600;line-height:1.34}
${S} h2{font-size:46px}
${S} h3{font-size:20px;font-weight:600;line-height:1.4}
${S} p{font-size:17px;font-weight:400}
${S} .av-tk{font:500 24px Teko,Kanit,sans-serif;fill:${I}}
${S} .tk{font:600 26px/1.3 Teko,Kanit,sans-serif;letter-spacing:.06em;color:${A}}
${S} .big{font:600 120px/1.15 Teko,Kanit,sans-serif;color:${I};display:block;margin-top:14px}
${S} .bot{left:40px;top:572px;padding-top:4px;border-top:4px solid ${R}}
${S} .bot.r{left:auto;right:40px;text-align:right}
@keyframes avIn{from{opacity:0;transform:translateX(-46px) skewX(-12deg)}to{opacity:1;transform:none;filter:none}}
@keyframes avDrive{from{opacity:0;transform:translateX(-160px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:avIn;animation-duration:.5s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}
${S} .slide.active .drive[data-animate]{animation-name:avDrive;animation-duration:.9s}

/* 1 cover */
html${S}${S} .c1-name{left:28px;top:104px;width:1100px;font:700 380px/1 Teko,Kanit,sans-serif;color:${I};letter-spacing:-.01em}
html${S}${S} .c1-big{display:block;font:700 300px/1.3 Teko,Kanit,sans-serif}
${S} .c1-sub{left:40px;top:604px;width:440px;font-size:22px;color:${M}}
html${S}${S} .c1-name small{display:block;font:500 34px/1.34 Kanit,sans-serif;color:${M};letter-spacing:0;margin:0 0 0 12px}
${S} .c1-car{left:200px;top:300px;width:1040px;height:295px}
/* 2 cluster */
${S} .c2-cl{left:60px;top:70px;width:1160px;height:470px}
${S} .c2-mid{left:520px;top:178px;width:240px;text-align:center}
${S} .c2-mid .big{font-size:96px}
${S} .c2-mid .pbar{height:12px;background:${P2};margin:10px 0 6px}
${S} .c2-mid .pbar i{display:block;height:100%;width:78%;background:${A}}
/* 3 track */
${S} .c3-tr{left:40px;top:70px;width:800px;height:500px}
${S} .c3-s{left:880px;width:360px;padding:10px 0 10px 18px;border-left:8px solid var(--c)}
${S} .c3-s .big{font-size:64px}
/* 4 exploded */
${S} .c4-ex{left:40px;top:40px;width:900px;height:520px}
${S} .c4-l{left:960px;width:290px;padding-left:16px;border-left:3px solid ${A}}
${S} .c4-l p{font-size:16px;color:${M}}
/* 6 spec */
${S} .c6-row{left:80px;width:1120px;height:60px}
${S} .c6-row>*{position:absolute;top:0;height:46px;display:flex;align-items:center}
${S} .c6-row .l{justify-content:flex-start;padding-left:12px;background:${R};font:600 28px/1 Teko,Kanit,sans-serif}
${S} .c6-row .r{left:650px;justify-content:flex-end;padding-right:12px;background:${A};color:${K};font:600 28px/1 Teko,Kanit,sans-serif}
${S} .c6-row .c{left:480px;width:160px;justify-content:center;text-align:center;font-size:15px;line-height:1.3;color:${I}}
${S} .c6-h{top:84px;font:600 44px/1 Teko,Kanit,sans-serif;letter-spacing:.04em}
/* 7 aero */
${S} .c7-ae{left:40px;top:110px;width:1200px;height:420px}
${S} .c7-n{width:250px;padding:8px 12px;background:${K};border-left:4px solid var(--c,${A})}
/* 8 fob */
${S} .c8-fob{left:80px;top:70px;width:360px;height:490px}
${S} .c8-sl{left:520px;top:80px;width:700px;list-style:none;margin:0;padding:0}
${S} .c8-sl li{display:grid;grid-template-columns:150px 1fr auto;align-items:center;gap:18px;height:64px;border-bottom:1px solid #334155}
${S} .c8-sl b{font:600 42px/1 Teko,Kanit,sans-serif}
${S} .c8-sl em{font-style:normal;font:600 22px/1 Teko,Kanit,sans-serif;letter-spacing:.06em;padding:6px 12px;background:${P2};color:${M}}
${S} .c8-sl .open em{background:#c8102e;color:#fff}

@media(max-width:720px){
  ${S} .av-speed,${S} .av-bg{display:none}
  ${S} h2{font-size:32px}
  html${S}${S} .c1-name{order:-1}html${S}${S} .c1-big{font-size:150px}html${S}${S} .c1-name small{margin:-14px 0 0;font-size:22px}
  ${S} .c1-car,${S} .c7-ae{height:130px;padding:0 8px!important}
  ${S} .c2-cl{height:200px;padding:0!important}
  ${S} .c3-tr{height:240px;padding:0 8px!important}
  ${S} .c4-ex{height:280px;padding:0 8px!important}
  ${S} .content>.c3-s,${S} .content>.c4-l,${S} .content>.c7-n{margin:0 22px 10px}
  ${S} .c5-st{height:180px;padding:0!important}
  ${S} .c6-row{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:4px}
  ${S} .c6-row>*{position:relative;left:auto!important;width:auto!important;height:40px}
  ${S} .c6-row .c{grid-column:1/3;order:-1;justify-content:flex-start;height:auto}
  ${S} .c6-row .l,${S} .c6-row .r{width:auto!important;font-size:24px}
  ${S} .c8-fob{height:240px;padding:0!important}
  ${S} .c8-sl li{grid-template-columns:90px 1fr auto;height:auto;padding:10px 0}
}
`,
  slides: [
    s(1, "เปิดตัว", `
<svg class="d av-bg" style="left:0;top:0;width:1280px;height:664px" viewBox="0 0 1280 664" aria-hidden="true">${slab(-140, 470, 1500, 194, P)}${slab(760, 470, 640, 26, R)}</svg>
${speed(18, 330, 420)}
<h1 class="c1-name" data-animate><span class="c1-big">R7</span></h1>
<p class="c1-sub" data-animate>ไฟฟ้าล้วน สองมอเตอร์ ขับสี่ล้อ</p>
<svg class="d c1-car drive" data-animate viewBox="0 0 1200 340" role="img" aria-label="ภาพด้านข้างรถคูเป้ไฟฟ้า R7 หลังคาลาดยาว ล้อ 21 นิ้ว">${car()}<path d="M0 337H1200" stroke="${M}" stroke-width="2"/></svg>
<h2 class="bot r" style="top:606px;width:760px;font-size:30px" data-words>510 กิโลวัตต์ เปิดจอง 15 มีนาคม 2570</h2>`),

    s(2, "หน้าปัด", `
<svg class="d av-bg" style="left:0;top:0;width:1280px;height:664px" viewBox="0 0 1280 664" aria-hidden="true">${slab(150, 96, 980, 420, P)}</svg>
<svg class="d c2-cl" viewBox="0 0 1160 470" role="img" aria-label="หน้าปัดขณะทดสอบ ความเร็ว 186 กิโลเมตรต่อชั่วโมง กำลังที่ใช้ 412 กิโลวัตต์">${dial(230, 240, 210, 320, 40, 186, "กม./ชม.")}${dial(930, 240, 210, 600, 100, 412, "kW")}</svg>
<div class="c2-mid" data-animate><p class="tk">BATTERY</p><span class="big"><span data-count="78">78</span>%</span><div class="pbar" aria-hidden="true"><i></i></div><p>วิ่งต่อได้ 404 กม.</p></div>
<h2 class="bot" style="width:800px" data-words>186 กม./ชม. ที่ 412 กิโลวัตต์</h2>
<p style="left:880px;top:590px;width:360px;color:${M};text-align:right">ทางตรงสนามเขาไผ่ รอบที่ 3 อุณหภูมิแบตเตอรี่ 41°C</p>`),

    s(3, "สนามเขาไผ่", `
<svg class="d c3-tr" viewBox="0 0 800 520" role="img" aria-label="แผนที่สนามเขาไผ่ ยาว 4.2 กิโลเมตร 7 โค้ง แบ่งสามเซกเตอร์ S1 ${SECT[0][3]} วินาที S2 ${SECT[1][3]} วินาที S3 ${SECT[2][3]} วินาที">${track}</svg>
${SECT.map(([n, , , t, c], i) => `<div class="c3-s" style="top:${80 + i * 128}px;--c:${c}" data-animate><p class="tk" style="color:${c}">${n} · ${["ทางตรงยาวกับโค้ง 1–2", "ช่วงโค้งต่อเนื่อง 3–5", "ไต่เนินกลับเส้นชัย 6–7"][i]}</p><span class="big">${t.toFixed(3)}</span></div>`).join("")}
<h2 class="bot" style="width:820px" data-words>ต่อรอบ ${lapTxt} บนสนาม 4.2 กม.</h2>`),

    s(4, "โครงสร้าง", `
<svg class="d c4-ex" viewBox="0 0 900 520" role="img" aria-label="ภาพแยกชิ้นด้านข้าง ตัวถังคาร์บอน แบตเตอรี่ 92 กิโลวัตต์ชั่วโมง มอเตอร์หน้าและหลัง โครงอะลูมิเนียม">
<g transform="translate(40 -40) scale(.68)" fill="none" stroke="${I}" stroke-width="4"><path d="${BODY}"/><path d="${GLASS}" stroke="${A}"/></g>
<g stroke="${M}" stroke-dasharray="6 8" stroke-width="2"><path d="M224 150V470M672 150V470"/></g>
<g transform="translate(0 200)"><rect x="150" y="0" width="600" height="44" rx="6" fill="${P2}" stroke="${A}" stroke-width="3"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${200 + i * 50} 4V40" stroke="${A}" stroke-width="2"/>`).join("")}</g>
<g transform="translate(0 300)"><path d="M224 30H672" stroke="${M}" stroke-width="8"/>${[224, 672].map((x) => `<circle cx="${x}" cy="30" r="52" fill="#05070b" stroke="${I}" stroke-width="3"/><circle cx="${x}" cy="30" r="32" fill="${P2}" stroke="${M}" stroke-width="3"/><rect x="${x + (x < 400 ? 40 : -120)}" y="4" width="80" height="52" rx="8" fill="${R}"/>`).join("")}</g>
<g transform="translate(0 440)"><path d="M120 20H780" stroke="${I}" stroke-width="14" stroke-linecap="square"/><path d="M120 20l-40 12M780 20l40 12" stroke="${A}" stroke-width="14"/>${[260, 420, 580].map((x) => `<path d="M${x} 6V34" stroke="${K}" stroke-width="6"/>`).join("")}</g>
</svg>
<div class="c4-l" style="top:60px" data-animate><h3>ตัวถังคาร์บอนไฟเบอร์</h3><p>หนัก 212 กก. ประตูและฝากระโปรงแยกถอดได้</p></div>
<div class="c4-l" style="top:190px" data-animate><h3>แบตเตอรี่ 92 kWh</h3><p>12 โมดูลวางพื้นรถ สูงเพียง 11 ซม.</p></div>
<div class="c4-l" style="top:300px" data-animate><h3>มอเตอร์หน้า 190 · หลัง 320 kW</h3><p>แยกแรงบิดซ้ายขวาที่ล้อหลัง</p></div>
<div class="c4-l" style="top:420px" data-animate><h3>โครงอะลูมิเนียมหล่อ</h3><p>โซนยุบตัวหน้าหลัง รับแรงชน 64 กม./ชม.</p></div>
<h2 class="bot" style="width:880px;font-size:38px" data-words>ห้าชั้น ประกอบด้วยน็อต 48 ตัว</h2>`),

    s(5, "อัตราเร่ง", `
<svg class="d c5-st" style="left:0;top:0;width:1280px;height:520px" viewBox="0 0 1280 520" role="img" aria-label="ตำแหน่งรถทุกวินาทีจากออกตัว 1 วินาที ${r1(dist(1))} เมตร 27 กม./ชม. 2 วินาที ${r1(dist(2))} เมตร 56 กม./ชม. 3 วินาที ${r1(dist(3))} เมตร 83 กม./ชม. 3.6 วินาที ${r1(dist(3.6))} เมตร 100 กม./ชม.">${strip}</svg>
<h2 class="bot" style="top:536px;width:600px;font-size:64px;line-height:1.34" data-words>3.6 วินาที</h2>`),

    s(6, "เทียบสองรุ่น", `
<p class="c6-h tk" style="left:80px;width:540px;color:${R}">R7</p><p class="c6-h tk" style="left:660px;width:540px;text-align:right;color:${A}">R7 TOURING</p>
${specs.map(([n, u, a, b], i) => { const mx = Math.max(a, b), wa = Math.round(a / mx * 470), wb = Math.round(b / mx * 470); return `<div class="c6-row" style="top:${150 + i * 66}px" data-animate><span class="l" style="width:${wa}px;left:${480 - wa}px">${a.toLocaleString("en-US")}</span><span class="c">${n}<br>${u}</span><span class="r" style="width:${wb}px">${b.toLocaleString("en-US")}</span></div>`; }).join("")}
<h2 class="bot" style="width:1200px;font-size:30px" data-words>R7 เร็วกว่า Touring วิ่งไกลกว่า 90 กม.</h2>`),

    s(7, "อากาศพลศาสตร์", `
<svg class="d c7-ae" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="เส้นลมไหลจากหน้ารถข้ามหลังคาไปท้าย ค่าสัมประสิทธิ์แรงต้าน 0.24 แรงกดที่ 250 กม./ชม. 160 กก."><g transform="translate(60 60) scale(.9)">${flow}${car("#cbd2dc")}<path d="M150 150l-46 -18" stroke="${A}" stroke-width="10" stroke-linecap="round"/></g></svg>
<div class="c7-n" style="left:960px;top:96px" data-animate><p class="tk">CD 0.24</p><p>ลมแตกตัวที่ขอบฝากระโปรงหน้า ไม่ปะทะกระจก</p></div>
<div class="c7-n" style="left:60px;top:96px;--c:${R}" data-animate><p class="tk" style="color:${R}">160 KG</p><p>แรงกดที่ 250 กม./ชม. ปีกหลังยกเองเมื่อเกิน 120</p></div>
<h2 class="bot" style="width:860px" data-words>ลมไหลผ่าน ไม่ฉุดรถไว้</h2>`),

    s(8, "ขับทดสอบ", `
<svg class="d av-bg" style="left:0;top:0;width:1280px;height:664px" viewBox="0 0 1280 664" aria-hidden="true">${slab(-120, 0, 600, 664, P)}</svg>
<svg class="d c8-fob" viewBox="0 0 360 490" role="img" aria-label="กุญแจรีโมต R7 สามปุ่ม ล็อก ปลดล็อก และเปิดท้าย"><path d="M180 20C260 20 300 70 300 140V360C300 430 250 470 180 470C110 470 60 430 60 360V140C60 70 100 20 180 20Z" fill="${P2}" stroke="${I}" stroke-width="4"/><path d="M180 20C230 20 262 44 278 80H82C98 44 130 20 180 20Z" fill="${R}"/><text x="180" y="66" text-anchor="middle" style="font:700 40px Teko,Kanit,sans-serif;fill:#fff">R7</text>${[150, 240, 330].map((y, i) => `<rect x="110" y="${y}" width="140" height="64" rx="32" fill="${K}" stroke="${i === 1 ? A : M}" stroke-width="3"/>`).join("")}<path d="M164 172h32v22h-32zM170 172v-10a10 10 0 0 1 20 0v10" fill="none" stroke="${I}" stroke-width="4"/><path d="M164 262h32v22h-32zM170 262v-10a10 10 0 0 1 20 -4" fill="none" stroke="${A}" stroke-width="4"/><path d="M160 372l20-16 20 16M180 356v26" fill="none" stroke="${I}" stroke-width="4"/></svg>
<p class="tk" style="left:520px;top:40px;width:600px">สนามเขาไผ่ · เสาร์ 20 มีนาคม 2570</p>
<ul class="c8-sl" data-animate>${[["09:00", "รอบเช้า สองรอบสนาม", "เต็ม"], ["10:30", "รอบเช้า สองรอบสนาม", "เต็ม"], ["13:00", "รอบบ่าย พร้อมผู้ฝึกสอน", "ว่าง 3"], ["14:30", "รอบบ่าย พร้อมผู้ฝึกสอน", "ว่าง 5"], ["16:00", "ทางตรงออกตัว 0–100", "ว่าง 8"]].map(([t, d, st]) => `<li class="${st === "เต็ม" ? "" : "open"}"><b>${t}</b><span>${d}</span><em>${st}</em></li>`).join("")}</ul>
<h2 class="bot" style="left:520px;width:720px;font-size:34px" data-words>จองรอบขับทดสอบได้ถึง 18 มีนาคม</h2>`),
  ].join("\n"),
};
