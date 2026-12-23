// Data journalism: a newsroom story scroll. The chart owns ~70% of every slide, a narrow annotation column
// carries the reading, and the headline is a small finding at the top left. All marks are computed from the data below.
import { shellCss, slide } from "./_shell.mjs";
const id = "datajournalism", S = `[data-style="${id}"]`;
const A = "#d97706", NV = "#1e3a8a", RD = "#b91c1c", I = "#1e293b", P = "#fffaf0", G = "#94a3b8", MU = "#4b5563";
const N = 8;
const s = (n, section, body) => slide({ cls: "dj", brand: "EVIDENCE ROOM · ตัวอย่าง", section, foot: "จังหวัดเวียงทอง · ข้อมูลสมมติเพื่อการสาธิต", n, total: N }, body, n === 1);
const r1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
const TH = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];

// province median minutes from call to arrival, Jan 2567 .. Nov 2569 (35 months); new stations from Jun 2569 (index 29)
const base = [18.2, 17.9, 18.4, 18.8, 19.5, 20.1, 20.6, 21.0, 21.4, 20.8, 19.9, 19.4, 19.8, 20.3, 21.1, 22.4, 23.6, 24.9, 25.8, 26.6, 27.3, 26.1, 24.8, 23.5, 22.6, 21.9, 21.2, 20.4, 19.1, 16.8, 15.6, 14.9, 14.5, 14.2, 14.0];
const peak = Math.max(...base), pk = base.indexOf(peak), last = base[base.length - 1];
const mname = (m) => `${TH[m % 12]} ${2567 + Math.floor(m / 12)}`;
const D = [["เมืองเวียงทอง", 0.8, 0], ["ท่าทราย", 0.9, 1], ["หนองแก", 1, 0], ["บ้านไร่", 1.05, 2], ["ดอยเหนือ", 1.15, 4, 1], ["ป่าแดง", 1.1, 1], ["ลำน้ำ", 0.95, 0], ["สันกลาง", 0.85, 0.5], ["ปลายน้ำ", 1.1, 3, 1], ["ห้วยลึก", 1, 2], ["นาดี", 0.9, 1], ["ทุ่งงาม", 0.95, 1.5]];
const val = (di, m) => { const [, k, o, bad] = D[di]; const w = (((m * 7 + di * 13) % 5) - 2) * 0.3; return bad && m >= 29 ? base[28] * k + o + (m - 28) * 0.4 + w : base[m] * k + o + w + 1.5 * Math.sin((Math.PI * (3 + di % 4) * m) / 34) * (di % 2 ? -1 : 1); };
const avg = (di, a, b) => { let t = 0; for (let m = a; m <= b; m++) t += val(di, m); return t / (b - a + 1); };
const pts = (arr, x0, y0, w, h, lo, hi) => arr.map((v, i) => `${(x0 + (i * w) / (arr.length - 1)).toFixed(1)},${(y0 + h - ((v - lo) / (hi - lo)) * h).toFixed(1)}`).join(" ");

// cover chart geometry
const CX0 = 40, CW = 1200, CY0 = 120, CH = 470, LO = 10, HI = 30;
const cy = (v) => CY0 + CH - ((v - LO) / (HI - LO)) * CH, cx = (m) => CX0 + (m * CW) / 34;

// small multiples 4 x 3
const SM = D.map((d, di) => { const c = di % 4, r = Math.floor(di / 4), x = 40 + c * 220, y = 130 + r * 172; const ser = base.map((_, m) => val(di, m)); return { x, y, ser, bad: d[3], name: d[0], last: ser[34] }; });
// slope chart
const slope = D.map((d, di) => ({ n: d[0], a: avg(di, 0, 11), b: avg(di, 24, 34), bad: d[3] }));
const sy = (v) => 600 - ((v - 10) / 22) * 460;
// beeswarm: 180 calls in Oct 2569, deterministic
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const calls = Array.from({ length: 176 }, () => Math.round((4 + 27 * Math.pow(rnd(), 1.7)) * 2) / 2).concat([52, 47, 41, 38]).sort((a, b) => a - b);
const median = (calls[89] + calls[90]) / 2, within = calls.filter((v) => v <= 15).length;
const bx = (v) => 60 + v * 13.6, BY = 380, BR = 6.2, placed = [];
for (const v of calls) { const x = bx(v); for (let k = 0; ; k++) { const y = BY + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 12.6; if (placed.every((p) => (p.x - x) ** 2 + (p.y - y) ** 2 >= (2 * BR - 0.4) ** 2)) { placed.push({ x, y, v }); break; } } }
const dotC = (v) => (v <= 15 ? NV : v <= 30 ? A : RD);
// heat colours: sequential, text flips to white on dark cells
const bins = [[14, "#fdf2d8", "ต่ำกว่า 14"], [18, "#f9d58a", "14–17"], [22, "#f0a23a", "18–21"], [26, "#c2410c", "22–25"], [99, "#7f1d1d", "26 ขึ้นไป"]];
const heat = (v) => bins.find(([u]) => Math.round(v) < u)[1];
// waffle: all calls Jan-Nov 2569 per 100
const waf = [[58, NV, "ถึงภายใน 15 นาที"], [31, A, "15 ถึง 30 นาที"], [11, RD, "เกิน 30 นาที"]];
const wcells = waf.flatMap(([n, c]) => Array(n).fill(c));
// method funnel
const fun = [[41280, "บันทึกเหตุจากศูนย์สั่งการ ม.ค. 2567 ถึง พ.ย. 2569"], [36904, "ตัดเหตุไม่ฉุกเฉินและการโทรซ้ำ"], [36511, "เหลือเคสที่มีเวลาและพิกัดครบ"]];
const spark = (arr, c) => { const lo = Math.min(...arr), hi = Math.max(...arr); return `<svg class="spk" viewBox="0 0 240 60" aria-hidden="true"><polyline points="${pts(arr, 4, 6, 232, 48, lo, hi)}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><circle cx="236" cy="${(6 + 48 - ((arr[arr.length - 1] - lo) / (hi - lo)) * 48).toFixed(1)}" r="5" fill="${c}"/></svg>`; };
const share15 = [41, 43, 46, 50, 54, 61, 65, 68, 66, 64, 72];

export default {
  id, name: "Data Journalism", category: "story", register: "storytelling", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Sarabun:wght@400;500;600;700&display=swap",
  icons: [["chart-line", "bold"]],
  routing: {
    useWhen: "ข่าวเชิงข้อมูล รายงานสืบสวน บทความอธิบายนโยบายด้วยตัวเลข หรือการเล่าผลวิเคราะห์ให้คนทั่วไปอ่าน",
    fonts: "IBM Plex Mono EN · Sarabun TH",
    grammar: "กราฟกินพื้นที่ราวเจ็ดในสิบ คอลัมน์คำอธิบายแคบ พาดหัวเล็กเป็นข้อค้นพบ ตัวเลขทุกจุดคำนวณจากข้อมูล มีหน้าวิธีทำและข้อจำกัด",
    avoid: "ภาพประกอบตกแต่ง กราฟสามมิติ และตัวเลขที่ไม่มีแหล่งที่มา",
  },
  css: shellCss(id, { a1: A, a2: NV, a3: RD, bg0: P, bg1: "#ffffff", ink: I, muted: MU, line: "rgba(30,41,59,.2)", soft: "#f3ead7" },
    { display: '"Sarabun","IBM Plex Mono",sans-serif', stage: 680, sans: '"Sarabun","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:18px;height:auto;padding:0}
${S} .header .brand{gap:8px}
${S} .header .mark{width:22px;height:22px;border-radius:0;background:${I};color:${P}}
${S} .brand-text{display:flex;gap:12px;align-items:baseline}
${S} .brand-text strong{font:600 13px/1.3 "IBM Plex Mono","Sarabun",monospace;letter-spacing:.04em}
${S} .brand-text span{font:500 13px/1.3 "IBM Plex Mono","Sarabun",monospace;color:#92400e}
html${S}${S} .footer{left:40px;right:40px;width:auto;justify-content:space-between;border-top:1px solid rgba(30,41,59,.25);font-family:"IBM Plex Mono","Sarabun",monospace}
${S} .content p{font-size:16px;line-height:1.6}
${S} .hd{left:40px;top:50px;width:860px}
${S} .hd h2{font-size:28px;font-weight:700;line-height:1.4}
${S} .an{left:950px;width:290px;border-left:2px solid ${I};padding-left:18px}
${S} .an h3{font:600 13px/1.4 "IBM Plex Mono","Sarabun",monospace;letter-spacing:.06em;color:#92400e;text-transform:uppercase}
${S} .an p{margin-top:8px}
${S} .an b{font-weight:700}
${S} .mono{font-family:"IBM Plex Mono","Sarabun",monospace}
${S} .ch{left:0;top:0;width:1280px;height:680px}
${S} .ch text{font-family:"IBM Plex Mono","Sarabun",monospace;font-size:13px;fill:${MU}}
${S} .ln{stroke-dasharray:1;stroke-dashoffset:1}
${S} .slide.active .ln{animation:djDraw 1.8s cubic-bezier(.6,0,.2,1) .2s both}
@keyframes djDraw{to{stroke-dashoffset:0}}
@keyframes djIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:djIn;animation-duration:.6s}
${S} .lab{font-size:15px;line-height:1.45}
${S} .content .lab{font-size:15px}
${S} .lab b{font-family:"IBM Plex Mono","Sarabun",monospace;font-weight:600}
/* heat table */
${S} .ht{left:40px;top:120px;width:860px;display:grid;grid-template-columns:150px repeat(11,1fr);gap:2px;font:500 14px/1.3 "IBM Plex Mono","Sarabun",monospace}
${S} .ht span{display:flex;align-items:center;justify-content:center;height:38px}
${S} .ht .nm{justify-content:flex-start;font:600 15px/1.3 "Sarabun",sans-serif}
${S} .ht .mh{height:30px;color:${MU};font-size:13px}
${S} .ht .sh{display:none}
${S} .ht .dk{color:#fff}
${S} .bins{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;margin-top:14px;font-size:15px}
${S} .bins span{display:flex;gap:8px;align-items:center}${S} .bins i{width:18px;height:18px;display:block;border:1px solid rgba(30,41,59,.2)}
/* waffle */
${S} .wf{left:60px;top:116px;width:520px;height:520px;display:grid;grid-template-columns:repeat(10,1fr);gap:6px}
${S} .wf i{display:block;border-radius:2px}
${S} .key{width:300px;display:grid;grid-template-columns:28px auto 1fr;gap:6px 14px;align-items:baseline}
${S} .key i{width:22px;height:22px;display:block}
${S} .key b{font:600 44px/1.3 "IBM Plex Mono","Sarabun",monospace}
/* method */
${S} .fn{height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;color:#fff;font-size:16px}
${S} .fn b{font:600 20px/1.3 "IBM Plex Mono","Sarabun",monospace}
${S} .col h3{font:600 13px/1.4 "IBM Plex Mono","Sarabun",monospace;letter-spacing:.06em;color:#92400e;border-bottom:1px solid ${I};padding-bottom:6px;margin-bottom:6px}
${S} .col li{font-size:16px;line-height:1.55;margin:4px 0}
${S} .col ul{margin:0;padding-left:18px}
/* close */
${S} .fd{left:40px;width:1200px;display:grid;grid-template-columns:110px 1fr 260px;gap:24px;align-items:center;border-top:1px solid ${I};padding-top:18px}
${S} .fd .no{font:600 54px/1.3 "IBM Plex Mono","Sarabun",monospace;color:#92400e}
${S} .fd h3{font-size:24px;font-weight:700;line-height:1.45}
${S} .spk{width:240px;height:60px;display:block}

@media(max-width:720px){
  html${S}${S}${S} .header{padding:0 22px 12px}
  ${S} .content>.ch{height:auto;aspect-ratio:1280/680;padding:0;order:2}
  ${S} .content>.ch.crop{aspect-ratio:auto;height:320px}
  ${S} .content>.hd{order:0}
  ${S} .content>.an{order:3;margin:12px 22px;padding:0 0 0 14px}
  ${S} .content>.lab{order:4;padding:6px 22px}
  ${S} .content>.ht{order:2;grid-template-columns:70px repeat(11,1fr);gap:1px;margin:0 12px;padding:0;font-size:13px}
  ${S} .ht .nm{font-size:13px}${S} .ht span{height:30px}
  ${S} .ht .lg{display:none}${S} .ht .sh{display:inline}
  ${S} .content>.wf{order:2;height:auto;aspect-ratio:1;margin:0 22px;padding:0;gap:3px}
  ${S} .content>.key{order:3;margin:12px 22px}
  ${S} .key b{font-size:32px}
  ${S} .content>.fn{margin:3px 22px;padding:10px 14px;height:auto}
  ${S} .content>.col{order:5}
  ${S} .content>.fd{grid-template-columns:56px 1fr;margin:0 22px;padding:14px 0}
  ${S} .fd .no{font-size:34px}${S} .fd .spk{grid-column:2}
}
`,
  slides: [
    s(1, "ข่าวเด่น", `
<svg class="d ch" viewBox="0 0 1280 680" role="img" aria-label="กราฟเส้นเวลารอรถพยาบาลมัธยฐานรายเดือน มกราคม 2567 ถึงพฤศจิกายน 2569 สูงสุด ${peak} นาที เดือน${mname(pk)} ล่าสุด ${last} นาที">
${[10, 15, 20, 25].map((v) => `<path d="M${v > 20 ? 620 : CX0} ${cy(v)}H${CX0 + CW}" stroke="rgba(30,41,59,.14)"/><text x="${CX0 + CW}" y="${cy(v) - 6}" text-anchor="end" aria-hidden="true">${v} นาที</text>`).join("")}
${[0, 12, 24].map((m) => `<path d="M${cx(m)} ${CY0 + CH}v10" stroke="${I}"/><text x="${cx(m) + 4}" y="${CY0 + CH + 26}" aria-hidden="true">${2567 + m / 12}</text>`).join("")}
<path d="M${cx(29)} ${CY0}V${CY0 + CH}" stroke="${A}" stroke-dasharray="4 4"/>
<polyline class="ln" pathLength="1" points="${pts(base, CX0, CY0, CW, CH, LO, HI)}" fill="none" stroke="${NV}" stroke-width="5" stroke-linejoin="round"/>
<circle cx="${cx(pk)}" cy="${cy(peak)}" r="8" fill="${RD}"/><circle cx="${cx(34)}" cy="${cy(last)}" r="8" fill="${NV}"/></svg>
<div class="hd" style="left:40px;top:64px;width:520px"><h1 style="font-size:40px;line-height:1.4" data-words>รถพยาบาล<span class="nobr">เวียงทอง</span><br>มาถึงเร็วขึ้น ${r1(peak - last)} นาที</h1><p style="margin-top:12px" data-animate>เทียบเดือนที่แย่ที่สุดกับเดือนล่าสุด หลังเปิดจุดจอดรถใหม่ 6 แห่งเมื่อมิถุนายน 2569</p></div>
<p class="lab" style="left:${cx(pk) - 90}px;top:${cy(peak) - 64}px;width:200px" data-animate><b>${peak} นาที</b><br>${mname(pk)} ฝนหนัก</p>
<p class="lab" style="left:${cx(29) + 8}px;top:${CY0 + 2}px;width:160px" data-animate>เปิดจุดจอดใหม่</p>
<p class="lab" style="left:1110px;top:${cy(last) + 14}px;width:130px;text-align:right" data-animate><b>${last} นาที</b><br>${mname(34)}</p>`),

    s(2, "รายอำเภอ", `
<div class="hd"><h2 data-words>10 ใน 12 อำเภอดีขึ้น สองอำเภอบนดอยยังรอเกิน 20 นาที</h2></div>
<svg class="d ch" viewBox="0 0 1280 680" role="img" aria-label="กราฟเส้นเล็ก 12 อำเภอ เวลารอมัธยฐานรายเดือน ดอยเหนือและปลายน้ำไม่ลดลงหลังมิถุนายน 2569">
${SM.map((p) => `<rect x="${p.x}" y="${p.y}" width="200" height="150" fill="${p.bad ? "#fdecec" : "#fff"}" stroke="rgba(30,41,59,.15)"/><path d="M${p.x + 10 + (29 * 180) / 34} ${p.y + 50}V${p.y + 140}" stroke="${A}" stroke-dasharray="3 3"/><polyline points="${pts(p.ser, p.x + 10, p.y + 50, 180, 90, 10, 36)}" fill="none" stroke="${p.bad ? RD : NV}" stroke-width="2.5" stroke-linejoin="round"/>`).join("")}</svg>
${SM.map((p) => `<p class="lab" style="left:${p.x + 10}px;top:${p.y + 6}px;width:184px;display:flex;justify-content:space-between"><span>${p.name}</span><b style="color:${p.bad ? RD : NV}">${r1(p.last)}</b></p>`).join("")}
<div class="an" style="top:130px"><h3>อ่านกราฟนี้</h3><p>แต่ละช่องคืออำเภอหนึ่ง แกนนอนคือ 35 เดือน ม.ค. 2567 ถึง พ.ย. 2569 ตัวเลขมุมขวาคือนาทีเดือนล่าสุด</p><p>เส้นประสีส้มคือวันเปิดจุดจอดใหม่ มิ.ย. 2569</p><p><b style="color:${RD}">ดอยเหนือและปลายน้ำ</b> ไม่ได้จุดจอดใหม่ เพราะถนนเข้าหมู่บ้านยังเป็นดินลูกรัง</p></div>`),

    s(3, "ก่อนและหลัง", `
<div class="hd"><h2 data-words>ช่องว่างระหว่างอำเภอเร็วสุดกับช้าสุดกว้างขึ้น</h2></div>
<svg class="d ch" viewBox="0 0 1280 680" role="img" aria-label="กราฟความชัน เวลารอเฉลี่ยปี 2567 เทียบปี 2569 ราย 12 อำเภอ ${slope.map((d) => `${d.n} ${r1(d.a)} เป็น ${r1(d.b)}`).join(" ")}">
<path d="M200 140V600M700 140V600" stroke="${I}"/><text x="200" y="128" text-anchor="middle" aria-hidden="true">เฉลี่ย 2567</text><text x="700" y="128" text-anchor="middle" aria-hidden="true">เฉลี่ย 2569</text>
${[10, 15, 20, 25, 30].map((v) => `<text x="186" y="${sy(v) + 4}" text-anchor="end" aria-hidden="true">${v}</text><path d="M196 ${sy(v)}h8" stroke="${I}"/>`).join("")}
${slope.filter((d) => !d.bad).map((d) => `<path d="M200 ${sy(d.a).toFixed(1)}L700 ${sy(d.b).toFixed(1)}" stroke="${G}" stroke-width="2"/><circle cx="200" cy="${sy(d.a).toFixed(1)}" r="4" fill="${G}"/><circle cx="700" cy="${sy(d.b).toFixed(1)}" r="4" fill="${G}"/>`).join("")}
${slope.filter((d) => d.bad).map((d) => `<path d="M200 ${sy(d.a).toFixed(1)}L700 ${sy(d.b).toFixed(1)}" stroke="${RD}" stroke-width="4"/><circle cx="200" cy="${sy(d.a).toFixed(1)}" r="6" fill="${RD}"/><circle cx="700" cy="${sy(d.b).toFixed(1)}" r="6" fill="${RD}"/>`).join("")}</svg>
${slope.filter((d) => d.bad).map((d, i) => `<p class="lab" style="left:716px;top:${(sy(d.b) - 14 + (i ? 16 : -12)).toFixed(0)}px;width:210px;color:${RD}"><b>${r1(d.b)}</b> ${d.n}</p>`).join("")}
${(() => { const best = slope.reduce((a, b) => (b.b < a.b ? b : a)); return `<p class="lab" style="left:716px;top:${(sy(best.b) - 12).toFixed(0)}px;width:210px"><b>${r1(best.b)}</b> ${best.n}</p>`; })()}
<div class="an" style="top:130px"><h3>ตัวเลขสำคัญ</h3><p>ปี 2567 อำเภอที่ช้าสุดกับเร็วสุดต่างกัน <b class="mono">${r1(Math.max(...slope.map((d) => d.a)) - Math.min(...slope.map((d) => d.a)))}</b> นาที</p><p>ปี 2569 ต่างกัน <b class="mono">${r1(Math.max(...slope.map((d) => d.b)) - Math.min(...slope.map((d) => d.b)))}</b> นาที</p><p>สิบอำเภอสีเทาลดลงพร้อมกัน ส่วนสองเส้นสีแดงแทบไม่ขยับ</p></div>`),

    s(4, "หนึ่งเดือน", `
<div class="hd"><h2 data-words>ตุลาคม 2569 · ${calls.length} เคส ครึ่งหนึ่งถึงภายใน ${median} นาที</h2></div>
<svg class="d ch" viewBox="0 0 1280 680" role="img" aria-label="แผนภาพจุด ${calls.length} เคสในเดือนตุลาคม 2569 มัธยฐาน ${median} นาที ถึงภายใน 15 นาที ${within} เคส ช้าสุด 52 นาที">
<path d="M${bx(0)} 560H${bx(60)}" stroke="${I}"/>${[0, 10, 20, 30, 40, 50, 60].map((v) => `<path d="M${bx(v)} 560v8" stroke="${I}"/><text x="${bx(v)}" y="590" text-anchor="middle" aria-hidden="true">${v}</text>`).join("")}<text x="${bx(60)}" y="616" text-anchor="end" aria-hidden="true">นาที</text>
<rect x="${bx(0)}" y="200" width="${bx(15) - bx(0)}" height="350" fill="rgba(30,58,138,.05)"/>
<path d="M${bx(median)} 190V560" stroke="${I}" stroke-width="2" stroke-dasharray="5 4"/>
${[NV, A, RD].map((c) => `<path d="${placed.filter((p) => dotC(p.v) === c).map((p) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`).join("")}" stroke="${c}" stroke-width="${2 * BR - 1.2}" stroke-linecap="round"/>`).join("")}
<g fill="none" stroke="${I}" stroke-width="1.2"><path d="M${bx(52)} ${BY - 8}V250h-30"/><path d="M${bx(47)} ${BY + 8}V470h-20"/></g></svg>
<p class="lab" style="left:${bx(median) + 8}px;top:190px;width:200px" data-animate><b>มัธยฐาน ${median}</b></p>
<p class="lab" style="left:${bx(52) - 260}px;top:224px;width:226px;text-align:right" data-animate><b>52 นาที</b> ถนนขาดที่ปลายน้ำ 14 ต.ค. รถต้องอ้อม 30 กม.</p>
<p class="lab" style="left:${bx(47) - 236}px;top:462px;width:212px;text-align:right" data-animate><b>47 นาที</b> รถทั้งสองคันของดอยเหนือออกเหตุอยู่</p>
<div class="an" style="top:130px"><h3>หนึ่งจุด = หนึ่งเคส</h3><p><b style="color:${NV}">น้ำเงิน</b> ถึงภายใน 15 นาที ${within} เคส</p><p><b style="color:#92400e">ส้ม</b> 15 ถึง 30 นาที ${calls.filter((v) => v > 15 && v <= 30).length} เคส</p><p><b style="color:${RD}">แดง</b> เกิน 30 นาที ${calls.filter((v) => v > 30).length} เคส ทุกเคสอยู่ในสองอำเภอบนดอย</p></div>`),

    s(5, "ตารางความร้อน", `
<div class="hd"><h2 data-words>สีเข้มย้ายออกจากที่ราบตั้งแต่มิถุนายน แต่ค้างอยู่บนดอย</h2></div>
<div class="ht" data-animate><span class="mh"></span>${TH.slice(0, 11).map((m, i) => `<span class="mh"><span class="lg" aria-hidden="true">${m}</span><span class="sh" aria-hidden="true">${i + 1}</span></span>`).join("")}
${D.map((d, di) => `<span class="nm">${d[0]}</span>${Array.from({ length: 11 }, (_, k) => { const v = val(di, 24 + k); return `<span${Math.round(v) >= 22 ? ' class="dk"' : ""} style="background:${heat(v)}">${Math.round(v)}</span>`; }).join("")}`).join("")}</div>
<div class="an" style="top:130px"><h3>ปี 2569 · นาที</h3><p>แถวคืออำเภอ คอลัมน์คือเดือน มกราคมถึงพฤศจิกายน ตัวเลขในช่องคือเวลารอมัธยฐาน</p><div class="bins">${bins.map(([, c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div><p>ดอยเหนือและปลายน้ำเป็นสองแถวเดียวที่ยังเข้มถึงพฤศจิกายน</p></div>`),

    s(6, "ต่อร้อยเคส", `
<div class="hd"><h2 data-words>ทุกร้อยเคสในปี 2569 มี 11 เคสที่รอเกินครึ่งชั่วโมง</h2></div>
<div class="wf" role="img" aria-label="วาฟเฟิล 100 ช่อง ถึงภายใน 15 นาที 58 ช่อง 15 ถึง 30 นาที 31 ช่อง เกิน 30 นาที 11 ช่อง">${wcells.map((c) => `<i style="background:${c}"></i>`).join("")}</div>
<div class="key" style="left:620px;top:150px" data-animate>${waf.map(([n, c, t]) => `<i style="background:${c}"></i><b style="color:${c === A ? "#92400e" : c}">${n}</b><span>${t}</span>`).join("")}</div>
<div class="an" style="top:130px"><h3>เป้าหมายจังหวัด</h3><p>ให้ <b class="mono">80</b> ในทุก 100 เคสถึงภายใน 15 นาที ภายในปี 2570</p><p>ตอนนี้ทำได้ <b class="mono">58</b> ยังขาดอีก <b class="mono">22</b> เคส ส่วนใหญ่อยู่ในอำเภอที่ไม่มีจุดจอด</p></div>`),

    s(7, "วิธีทำ", `
<div class="hd"><h2 data-words>เราทำตัวเลขชุดนี้อย่างไร</h2></div>
${fun.map(([n, t], i) => `<div class="fn" style="left:40px;top:${120 + i * 64}px;width:${Math.round((n / fun[0][0]) * 860)}px;background:${[I, NV, "#1e40af"][i]}" data-animate><span>${t}</span><b>${n.toLocaleString("en-US")}</b></div>`).join("")}
<div class="col" style="left:40px;top:330px;width:420px" data-animate><h3>แหล่งข้อมูล</h3><ul><li>บันทึกศูนย์สั่งการ จังหวัดเวียงทอง ได้รับตามคำขอเมื่อ 3 ธันวาคม 2569</li><li>พิกัดจุดจอดรถ 6 แห่ง จากประกาศของจังหวัด</li><li>สัมภาษณ์พนักงานขับรถ 9 คน ใน 3 อำเภอ</li></ul></div>
<div class="col" style="left:500px;top:330px;width:400px" data-animate><h3>ข้อจำกัด</h3><ul><li>เวลาถึงจุดเกิดเหตุ 7% ของเคสบันทึกด้วยมือ</li><li>ไม่รวมผู้ป่วยที่ญาติพาไปโรงพยาบาลเอง</li><li>ใช้มัธยฐาน เพราะเคสช้ามากไม่กี่เคสดึงค่าเฉลี่ยขึ้น</li></ul></div>
<div class="an" style="top:130px"><h3>ตรวจทาน</h3><p>ส่งตัวเลขรายอำเภอให้เจ้าหน้าที่ 3 อำเภอตรวจก่อนเผยแพร่ แก้ไข 2 จุด คือเดือนที่ระบบล่ม</p><p>ไฟล์ข้อมูลและโค้ดเปิดให้ดาวน์โหลดพร้อมบทความ</p></div>`),

    s(8, "สรุป", `
<div class="hd"><h2 data-words>สามข้อที่ควรจำ</h2></div>
<div class="fd" style="top:150px" data-animate><span class="no">01</span><h3>ทั้งจังหวัดรอสั้นลงจาก ${peak} เหลือ ${last} นาที</h3>${spark(base, NV)}</div>
<div class="fd" style="top:300px" data-animate><span class="no">02</span><h3>ดอยเหนือและปลายน้ำยังรอราว ${r1((SM[4].last + SM[8].last) / 2)} นาที เพราะไม่มีจุดจอดใกล้</h3>${spark(SM[4].ser, RD)}</div>
<div class="fd" style="top:450px" data-animate><span class="no">03</span><h3>เคสที่ถึงใน 15 นาทีเพิ่มจาก ${share15[0]}% เป็น ${share15[10]}% ระหว่างมกราคมถึงพฤศจิกายน 2569</h3>${spark(share15, "#92400e")}</div>
<p class="mono" style="left:40px;top:610px;width:900px;font-size:15px;color:${MU}" data-animate>ทีมข้อมูล EVIDENCE ROOM · เผยแพร่ 15 ธันวาคม 2569</p>`),
  ].join("\n"),
};
