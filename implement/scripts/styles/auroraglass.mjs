// Glassmorphism Aurora: a light field. Aurora ribbons cross every slide, two or three translucent sheets float at
// different depths, and the drawings are optical: slab, layered plates, spectrum, lens, prism, sky dome.
import { shellCss, slide } from "./_shell.mjs";
const id = "auroraglass", S = `[data-style="${id}"]`;
const BL = "#2563eb", TE = "#0f766e", VI = "#8b5cf6", GN = "#22c3a0", RO = "#e0457b", BG = "#eaf3ff", INK = "#102a43", MU = "#46637f";
const N = 8;
const r1 = (x) => +x.toFixed(1);
// aurora ribbons: wavy bands, seeded so each slide differs
const sky = (seed, y0 = 160) => { const bot = (x, k) => y0 + k * 80 + 40 * Math.sin(x / 210 + seed * 1.3 + k * 2) + 16 * Math.sin(x / 90 + k); const cur = (k) => { const xs = Array.from({ length: 17 }, (_, i) => i * 80); return `M0 ${r1(bot(0, k) - 140)}${xs.map((x) => `L${x} ${r1(bot(x, k) - 140 - 20 * Math.sin(x / 130 + k))}`).join("")}${xs.reverse().map((x) => `L${x} ${r1(bot(x, k))}`).join("")}Z`; }; return `<svg class="d ag-sky" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><defs>${[GN, VI].map((c, k) => `<linearGradient id="agR${seed}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".7" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity=".6"/></linearGradient>`).join("")}<filter id="agF${seed}"><feGaussianBlur stdDeviation="5"/></filter></defs><g filter="url(#agF${seed})"><path d="${cur(1)}" fill="url(#agR${seed}1)"/><path d="${cur(0)}" fill="url(#agR${seed}0)"/><path d="${Array.from({ length: 24 }, (_, i) => { const x = 30 + i * 53; const y = bot(x, 0); return `M${x} ${r1(y)}V${r1(y - 120 - 30 * Math.sin(i * 1.7))}`; }).join("")}" stroke="${GN}" stroke-opacity=".22" stroke-width="7"/></g></svg>`; };
const sheet = (x, y, w, h, z = 1) => `<div class="ag-sh z${z}" aria-hidden="true" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`;
const s = (n, section, body, seed = n, y0) => slide({ cls: "ag", brand: "NORTHLIGHT LAB · ตัวอย่าง", section, foot: "ทริปศึกษาแสงเหนือ อินาริ 12–19 กุมภาพันธ์ 2570 · ข้อมูลสมมติ", n, total: N }, sky(seed, y0) + body, n === 1);

// isometric plates: centre x, y; rhombus half width 230, half height 92
const plate = (cy, c, op) => `<path d="M300 ${cy - 92}L530 ${cy}L300 ${cy + 92}L70 ${cy}Z" fill="${c}" fill-opacity="${op}" stroke="#ffffff" stroke-width="2"/><path d="M70 ${cy}V${cy + 14}L300 ${cy + 106}L530 ${cy + 14}V${cy}L300 ${cy + 92}Z" fill="${c}" fill-opacity="${op + 0.15}"/>`;
const layers = [["300 กม.", "แดงจาง", "ออกซิเจนบางมาก แสงแดงเข้มอ่อน", "#d9465f", 0.3], ["200 กม.", "แดง 630.0 nm", "ออกซิเจนอะตอม เห็นเป็นขอบบนสีแดง", "#e0457b", 0.35], ["120 กม.", "เขียว 557.7 nm", "สีที่เห็นบ่อยที่สุดในทริป", "#22c3a0", 0.45], ["95 กม.", "ม่วงชมพู 427.8 nm", "ไนโตรเจน ขอบล่างตอนแสงแรงจัด", "#8b5cf6", 0.45]];

// spectrum 380–700 nm across 1040px
const nm = (v) => ((v - 380) / 320) * 1040;
const lines = [[427.8, "ไนโตรเจน", "ม่วงที่ขอบล่าง", "#6d3fd6"], [557.7, "ออกซิเจน", "เขียวหลักของออโรรา", "#0a7560"], [630.0, "ออกซิเจน", "แดงชั้นบน", "#b8234d"]];

// Kp forecast 7 nights × 10 hours
const nights = ["12", "13", "14", "15", "16", "17", "18"], hours = ["18", "19", "20", "21", "22", "23", "00", "01", "02", "03"];
const kp = nights.map((_, i) => hours.map((_, j) => Math.max(1, Math.min(6, Math.round(2 + 1.6 * Math.sin(j * 0.6 + 0.4) + (i === 2 ? 2.4 * Math.exp(-((j - 5.5) ** 2) / 3) : 0) + ((i * 7 + j * 3) % 5 === 0 ? 1 : 0) - (i === 5 ? 1 : 0))))));
kp[2].splice(3, 6, 4, 5, 6, 6, 5, 4);
const CW = 70, CH = 52, FX = 240, FY = 150;
const LX = FX + 6 * CW, LY = FY + 2.5 * CH, LR = 138, Z = 1;

// prism outputs
const outs = [["ภาพถ่าย", "เปิดหน้ากล้อง 8 วินาที ISO 1600", VI], ["บันทึกสี", "จดสีและความสูงทุก 15 นาที", BL], ["จับเวลา", "ช่วงสว่างสุดเฉลี่ย 22 นาที", TE], ["อุณหภูมิ", "วัดทุกชั่วโมง ต่ำสุด −27 °C", "#d08a00"], ["สรุปเช้า", "เทียบกับพยากรณ์ Kp ที่หน้า 4", RO]];

// sky dome: aurora altitude (deg above the northern horizon) by latitude
const lats = [[60, 12, "เฮลซิงกิ", "อยู่ต่ำมากใกล้ขอบฟ้าทิศเหนือ"], [65, 38, "โอวลู", "กลางฟ้าด้านเหนือ"], [69, 78, "อินาริ", "เกือบตรงศีรษะ ที่พักของทริป"], [75, 140, "สฟาลบาร์", "เลยไปฟ้าทิศใต้"]];
const dome = (alt) => { const a = (alt * Math.PI) / 180; return [r1(560 - Math.cos(a) * 440), r1(520 - Math.sin(a) * 440)]; };

const pack = [["เสื้อชั้นในขนแกะ 2 ชุด", 40], ["ถุงมือสองชั้น", 34], ["ขาตั้งกล้องและแบตสำรอง 3 ก้อน", 28], ["ไฟฉายคาดหัวแสงแดง", 23], ["ถุงเท้าขนสัตว์ 4 คู่", 19], ["กระติกน้ำร้อน", 17]];

export default {
  id, name: "Glassmorphism Aurora", category: "science", register: "education", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["sparkle", "light"]],
  routing: {
    useWhen: "บรรยายวิทยาศาสตร์แสงและท้องฟ้า ทริปศึกษาธรรมชาติ ห้องเรียนดาราศาสตร์ งานที่อยากให้รู้สึกโปร่งและสว่าง",
    fonts: "DM Sans EN · Noto Sans Thai TH",
    grammar: "สนามแสงสว่าง ริบบิ้นออโรราพาดทุกหน้า แผ่นกระจกโปร่งสองสามชั้นลอยต่างระดับ ภาพเชิงแสง แผ่นซ้อนแบบไอโซเมตริก สเปกตรัม เลนส์ขยาย ปริซึม โดมท้องฟ้า",
    avoid: "พื้นดำ ตารางหนาแน่นหลายคอลัมน์ ภาพถ่าย และ backdrop-filter",
  },
  css: shellCss(id, { a1: BL, a2: TE, a3: VI, bg0: BG, bg1: "#ffffff", ink: INK, muted: MU, line: "rgba(37,99,235,.2)", soft: "#dce9ff" },
    { display: '"DM Sans","Noto Sans Thai",sans-serif', stage: 666, sans: '"Noto Sans Thai","DM Sans",sans-serif' }) + String.raw`
${S} .slide{background:linear-gradient(180deg,#e3eefc 0%,#f3f8ff 70%,#eaf3ff 100%)}
html${S}${S} .header{left:40px;top:18px;width:auto;height:40px;padding:0}
${S} .header .brand{background:rgba(255,255,255,.9);border-radius:30px;padding:4px 16px 4px 4px}
${S} .header .mark{width:32px;height:32px;border-radius:50%;background:#ffffff;color:${VI};box-shadow:0 2px 10px rgba(37,99,235,.18)}
${S} .brand-text strong{font:700 14px/1.3 "DM Sans","Noto Sans Thai",sans-serif;letter-spacing:.08em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{right:48px}
${S} h1{font-size:72px;font-weight:700}
${S} h2{font-size:40px;font-weight:700}
${S} h3{font-size:20px;font-weight:600}
${S} p{font-size:17px}
${S} .ag-sky{left:0;top:-54px;width:1280px;height:720px;z-index:0}
${S} .ag-sh{border-radius:30px;background:rgba(255,255,255,.5);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 24px 60px rgba(37,99,235,.12)}
${S} .ag-sh.z2{background:rgba(255,255,255,.72)}${S} .ag-sh.z0{background:rgba(255,255,255,.3)}
${S} .en{font:700 14px/1.4 "DM Sans","Noto Sans Thai",sans-serif;letter-spacing:.16em;color:#0b5f59}
@keyframes agFloat{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:agFloat;animation-duration:.9s}

/* 1 */ ${S} .ag-wm{left:60px;top:170px;width:1200px;font:700 170px/1 "DM Sans","Noto Sans Thai",sans-serif;letter-spacing:-.04em;color:rgba(37,99,235,.2);white-space:nowrap}
${S} .ag-slab{left:760px;top:-40px;width:230px;height:700px;border-radius:34px;overflow:hidden;background:linear-gradient(160deg,rgba(255,255,255,.85),rgba(220,233,255,.55));border:2px solid #fff;box-shadow:0 30px 80px rgba(37,99,235,.22)}
${S} .ag-slab div{position:absolute;left:-700px;top:224px;font:700 170px/1 "DM Sans","Noto Sans Thai",sans-serif;letter-spacing:-.04em;color:rgba(139,92,246,.42);white-space:nowrap;transform:skewX(-6deg)}
/* 2 */ ${S} .ag-iso{left:110px;top:70px;width:600px;height:590px}
${S} .ag-ll{width:470px;padding-left:18px;border-left:4px solid var(--c)}${S} .ag-ll b{font:700 22px/1.3 "DM Sans","Noto Sans Thai",sans-serif}
/* 3 */ ${S} .ag-sp{left:120px;top:300px;width:1040px;height:140px}
${S} .ag-sl{width:200px;padding-top:8px;border-top:3px solid var(--c)}${S} .ag-sl b{display:block;font:700 28px/1.3 "DM Sans","Noto Sans Thai",sans-serif;color:var(--c)}
/* 4 */ ${S} .ag-kp{left:${FX}px;top:${FY}px;width:${10 * CW}px;display:grid;grid-template-columns:repeat(10,${CW}px);grid-auto-rows:${CH}px;font:400 17px/${CH}px "DM Sans","Noto Sans Thai",sans-serif;text-align:center;color:${INK}}
${S} .ag-kp span.u{visibility:hidden}
${S} .ag-kp span.h{font-weight:700;color:#6d3fd6}
${S} .ag-ax{font:600 14px/1.3 "DM Sans","Noto Sans Thai",sans-serif;color:${MU}}
${S} .ag-hr{display:grid;grid-template-columns:repeat(10,${CW}px);text-align:center}
${S} .ag-lens{left:${LX - LR}px;top:${LY - LR}px;width:${LR * 2}px;height:${LR * 2}px}
/* 5 */ ${S} .ag-pr{left:60px;top:120px;width:820px;height:520px}
${S} .ag-po{width:340px}${S} .ag-po b{font-size:19px}${S} .ag-po span{display:block;font-size:15px;color:${MU}}
/* 6 */ ${S} .ag-dome{left:280px;top:110px;width:980px;height:490px}
${S} .ag-lat{width:230px;background:rgba(255,255,255,.88);border-radius:14px;padding:6px 12px}${S} .ag-lat b{display:block;font:700 26px/1.3 "DM Sans","Noto Sans Thai",sans-serif;color:var(--c)}${S} .ag-lat span{display:block;font-size:15px;color:${MU};line-height:1.5}
/* 7 */ ${S} .ag-pk{white-space:nowrap;font-weight:600;line-height:1.4;border-radius:26px;background:rgba(255,255,255,.86);border:1.5px solid #fff;box-shadow:0 20px 44px rgba(37,99,235,.16)}
/* 8 */ ${S} .ag-pill{left:290px;top:300px;width:700px;border-radius:80px;background:#ffffff;box-shadow:0 30px 70px rgba(37,99,235,.2);padding:30px 50px;display:grid;grid-template-columns:1fr auto;gap:6px 30px;align-items:center}
${S} .ag-pill b{font:700 34px/1.3 "DM Sans","Noto Sans Thai",sans-serif;color:${BL};grid-row:1/3;grid-column:2}

@media(max-width:720px){
  ${S} .ag-sh,${S} .ag-wm,${S} .ag-slab,${S} .content>.ag-ax{display:none}
  ${S} .content>.ag-sky{position:absolute!important;inset:0!important;height:420px;padding:0}
  ${S} h1{font-size:44px}${S} h2{font-size:29px}
  ${S} .ag-iso{height:300px;padding:0!important}${S} .ag-ll{margin:0 22px 12px;padding:4px 0 4px 16px!important}
  ${S} .ag-sp{height:110px;padding:0 10px!important}${S} .ag-sl{margin:0 22px 10px;padding:8px 0 0!important}
  ${S} .ag-lens{display:none}${S} .ag-kp span.u{visibility:visible}${S} .ag-kp{background:#fff;grid-template-columns:repeat(10,1fr);font-size:15px;grid-auto-rows:34px;line-height:34px;padding:0 8px!important}
  ${S} .ag-lens{width:240px!important;height:240px;margin:10px auto;padding:0!important}
  ${S} .ag-pr{height:240px;padding:0!important}${S} .ag-po{margin:0 22px;padding:6px 0!important}
  ${S} .ag-dome{height:260px;padding:0!important}${S} .ag-lat{margin:0 22px;padding:6px 0!important}
  ${S} .content>.ag-pk{white-space:normal;margin:0 22px 10px;padding:14px 18px!important;font-size:20px!important;color:${INK}!important}
  ${S} .ag-pill{grid-template-columns:1fr;margin:20px 22px;border-radius:30px;padding:24px!important}${S} .ag-pill b{grid-row:auto;grid-column:auto;font-size:26px}
}
`,
  slides: [
    s(1, "เปิดทริป", `
<div class="ag-wm" aria-hidden="true">NORTHLIGHT</div>
<div class="ag-slab" aria-hidden="true"><div>NORTHLIGHT</div></div>
<div class="en" style="left:60px;top:390px;width:600px" data-animate>INARI · 12–19 FEB 2570</div>
<h1 style="left:60px;top:420px;width:680px" data-words>ไปดูแสงเหนือ<br>แบบนักวิทยาศาสตร์</h1>
<p style="left:1010px;top:420px;width:230px" data-animate>ทริปศึกษา 8 วัน 7 คืน ผู้เรียน 18 คน ครูภาคสนาม 2 คน ที่อินาริ ฟินแลนด์ตอนเหนือ</p>`, 1, 150),

    s(2, "ชั้นแสง", `
${sheet(700, 90, 540, 540, 1)}
<svg class="d ag-iso" viewBox="0 0 600 590" role="img" aria-label="แผ่นซ้อนสี่ชั้นแทนความสูงของแสง 95 120 200 และ 300 กิโลเมตร">${layers.slice().map((l, k) => plate(100 + k * 130, l[3], l[4])).join("")}<path d="M300 8V570" stroke="${INK}" stroke-opacity=".3" stroke-dasharray="4 6"/></svg>
<h2 style="left:740px;top:110px;width:480px;font-size:34px" data-words>สีบอกความสูง</h2>
${layers.map(([h, c, t, col], k) => `<div class="ag-ll" style="left:740px;top:${190 + k * 108}px;--c:${col}" data-animate><b>${h}</b> · ${c}<p style="font-size:16px;color:${MU}">${t}</p></div>`).join("")}`, 2, 60),

    s(3, "สเปกตรัม", `
${sheet(80, 250, 1120, 240, 2)}
<h2 style="left:120px;top:90px;width:900px" data-words>แสงเหนือมีแค่สามเส้นที่ต้องจำ</h2>
<p style="left:120px;top:160px;width:760px" data-animate>ตาเห็นช่วง 380 ถึง 700 นาโนเมตร แต่ออโรราปล่อยแสงออกมาเป็นเส้นแคบเฉพาะความยาวคลื่น</p>
<svg class="d ag-sp" viewBox="0 0 1040 140" role="img" aria-label="แถบสเปกตรัม 380 ถึง 700 นาโนเมตร เส้นออโรราที่ 427.8 557.7 และ 630.0"><defs><linearGradient id="agSp"><stop offset="0" stop-color="#6d28d9"/><stop offset=".2" stop-color="#2563eb"/><stop offset=".4" stop-color="#06b6d4"/><stop offset=".55" stop-color="#22c55e"/><stop offset=".72" stop-color="#eab308"/><stop offset=".85" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs><rect y="40" width="1040" height="60" rx="30" fill="url(#agSp)" opacity=".28"/>${lines.map(([v, , , c]) => `<rect x="${r1(nm(v) - 4)}" y="14" width="8" height="112" rx="4" fill="${c}"/>`).join("")}${[400, 450, 500, 550, 600, 650, 700].map((v) => `<path d="M${r1(nm(v))} 104v10" stroke="${MU}"/>`).join("")}</svg>
${lines.map(([v, g, t, c]) => `<div class="ag-sl" style="left:${120 + nm(v) - 20}px;top:470px;--c:${c}" data-animate><b>${v.toFixed(1)}</b>${g} · ${t}</div>`).join("")}`, 3, 330),

    s(4, "พยากรณ์", `
${sheet(200, 92, 780, 540, 1)}
<h2 style="left:1000px;top:110px;width:250px;font-size:32px" data-words>คืนที่ 3 คือคืนที่รอ</h2>
<p style="left:1000px;top:250px;width:250px" data-animate>ค่า Kp คือความแรงของพายุแม่เหล็ก ระดับ 5 ขึ้นไปเห็นชัดจากอินาริ คืน 14 กุมภาพันธ์ ช่วง 22:00 ถึง 01:00 ขึ้นถึง 6</p>
<div class="ag-ax ag-hr" style="left:${FX}px;top:${FY - 40}px;width:${10 * CW}px" aria-hidden="true">${hours.map((h) => `<span>${h}:00</span>`).join("")}</div>
${nights.map((d, i) => `<span class="ag-ax" aria-hidden="true" style="left:${FX - 76}px;top:${FY + i * CH + 16}px;width:70px;text-align:right">${d} ก.พ.</span>`).join("")}
<div class="ag-kp" role="table" aria-label="พยากรณ์ Kp 12 ถึง 18 กุมภาพันธ์ 2570 รายชั่วโมง คืน 14 กุมภาพันธ์ ช่วง 22:00 ถึง 01:00 ค่า 5 6 6 5">${kp.map((row, i) => row.map((v, j) => Math.hypot(FX + (j + 0.5) * CW - LX, FY + (i + 0.5) * CH - LY) < LR - 8 ? `<span class="u" aria-hidden="true">${v}</span>` : `<span class="${v >= 5 ? "h" : ""}">${v}</span>`).join("")).join("")}</div>
<svg class="d ag-lens" viewBox="${-LR} ${-LR} ${LR * 2} ${LR * 2}" aria-hidden="true"><defs><clipPath id="agL"><circle r="${LR - 8}"/></clipPath><radialGradient id="agLg"><stop offset=".7" stop-color="#fff" stop-opacity=".96"/><stop offset="1" stop-color="#dbe8ff" stop-opacity=".96"/></radialGradient></defs><circle r="${LR - 8}" fill="url(#agLg)"/><path d="M${-LR * 0.55} ${-LR * 0.62}a${LR * 0.8} ${LR * 0.8} 0 0 1 ${LR * 0.5} -${LR * 0.18}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><g clip-path="url(#agL)">${kp.flatMap((row, i) => row.map((v, j) => { const x = (FX + (j + 0.5) * CW - LX) * Z, y = (FY + (i + 0.5) * CH - LY) * Z; return Math.hypot(x, y) < LR - 8 ? `<text x="${r1(x)}" y="${r1(y + 11)}" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="28" fill="${v >= 5 ? VI : "#8aa0b8"}">${v}</text>` : ""; })).join("")}</g><circle r="${LR - 8}" fill="none" stroke="#fff" stroke-width="6"/><circle r="${LR - 1}" fill="none" stroke="${BL}" stroke-opacity=".35" stroke-width="2"/></svg>`, 4, 600),

    s(5, "หนึ่งคืน ห้าผล", `
<svg class="d ag-pr" viewBox="0 0 820 520" aria-hidden="true">
<path d="M0 262H345" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M345 262L475 262" stroke="${INK}" stroke-opacity=".35" stroke-width="5"/>
${outs.map(([, , c], k) => `<path d="M475 262L820 ${50 + k * 105}" stroke="${c}" stroke-width="${10 - k}" stroke-linecap="round" opacity=".85"/>`).join("")}
<defs><linearGradient id="agPr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#c9dcff" stop-opacity=".8"/></linearGradient></defs><path d="M410 90L520 380H300Z" fill="url(#agPr)" stroke="#fff" stroke-width="4"/><path d="M410 90L520 380H300Z" fill="none" stroke="${BL}" stroke-opacity=".35" stroke-width="2"/><path d="M410 110L330 360" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/></svg>
${sheet(870, 96, 380, 540, 2)}<h2 style="left:60px;top:90px;width:420px;font-size:34px" data-words>หนึ่งคืนฟ้าเปิด ได้งานห้าชิ้น</h2>
<p style="left:60px;top:410px;width:260px" data-animate>ทุกคนทำครบห้าอย่างในคืนเดียว แล้วรวมเป็นรายงานกลุ่มตอนเช้า</p>
${outs.map(([t, d], k) => `<div class="ag-po" style="left:900px;top:${120 + k * 105 - 4}px" data-animate><b>${t}</b><span>${d}</span></div>`).join("")}`, 5, 120),

    s(6, "ท้องฟ้า", `
<svg class="d ag-dome" viewBox="0 0 1120 560" role="img" aria-label="โดมท้องฟ้ามองไปทางทิศเหนือ ยิ่งอยู่เหนือมากแนวแสงยิ่งสูง เฮลซิงกิ 12 องศา โอวลู 38 องศา อินาริ 78 องศา สฟาลบาร์เลยไปฟ้าทิศใต้">
<path d="M120 520A440 440 0 0 1 1000 520Z" fill="#ffffff" fill-opacity=".5" stroke="#fff" stroke-width="3"/>
${[30, 60].map((a) => `<path d="M${560 - 440 * Math.cos((a * Math.PI) / 180) * 0 - 440} 520" fill="none"/><path d="M${r1(560 - 440 * Math.cos((a * Math.PI) / 180))} ${r1(520 - 440 * Math.sin((a * Math.PI) / 180))}L560 520" stroke="${MU}" stroke-opacity=".25" stroke-dasharray="4 6"/>`).join("")}
<path d="M80 520H1040" stroke="${INK}" stroke-width="3"/>
${lats.map(([, alt], k) => { const [x, y] = dome(alt); const c = [RO, BL, TE, VI][k]; return `<path d="M560 520L${x} ${y}" stroke="${c}" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${x}" cy="${y}" r="16" fill="${c}"/><circle cx="${x}" cy="${y}" r="30" fill="${c}" opacity=".18"/>`; }).join("")}
<path d="M560 520m-60 0a60 60 0 0 1 120 0" fill="none" stroke="${INK}" stroke-opacity=".3"/></svg>
<span class="ag-ax" aria-hidden="true" style="left:350px;top:574px;width:200px">ขอบฟ้าทิศเหนือ</span><span class="ag-ax" aria-hidden="true" style="left:1000px;top:574px;width:200px;text-align:right">ขอบฟ้าทิศใต้</span>
<h2 style="left:60px;top:96px;width:300px;font-size:34px" data-words>ยิ่งขึ้นเหนือ<br>แสงยิ่งลอยสูง</h2>
<p style="left:60px;top:250px;width:250px" data-animate>มองไปทางทิศเหนือตอนสามทุ่ม จุดคือแนวแสงที่สว่างที่สุดในคืนปกติ</p>
${lats.map(([lat, alt, city, t], k) => { const [x, y] = dome(alt); const sx = 280 + x * 0.875, sy = 110 + y * 0.875, L = k === 3 ? sx - 270 : sx + 34; return `<div class="ag-lat" style="left:${r1(L)}px;top:${r1(sy - 24)}px;--c:${[RO, BL, TE, VI][k]}" data-animate><b>${city} ${lat}°</b><span>${t}</span></div>`; }).join("")}`, 6, 50),

    s(7, "ของที่ต้องเตรียม", `
<h2 style="left:80px;top:72px;width:1100px;font-size:34px" data-words>ของสำคัญอยู่ข้างหน้า ของเล็กอยู่ลึกเข้าไป</h2>
${pack.map(([t, f], k) => `<div class="ag-pk" style="left:${[60, 330, 560, 760, 930, 1070][k]}px;top:${[430, 362, 304, 254, 212, 176][k]}px;width:${[560, 480, 440, 330, 270, 170][k]}px;padding:${[40, 12, 10, 9, 8, 8][k]}px ${[34, 30, 26, 22, 18, 14][k]}px ${[70, 90, 80, 70, 60, 50][k]}px;z-index:${6 - k};font-size:${f}px;color:${["#102a43", "#173553", "#24405f", "#2f4b69", "#3b5674", "#46637f"][k]}" data-animate>${t}</div>`).join("")}`, 7, 520),

    s(8, "สมัคร", `
<svg class="d" style="left:0;top:470px;width:1280px;height:196px" viewBox="0 0 1280 196" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C300 40 600 90 900 60S1200 50 1280 64V196H0Z" fill="#cfe0f7"/><path d="M0 120C320 100 640 140 960 110S1200 104 1280 116V196H0Z" fill="#b9d0ee"/></svg>
<h2 style="left:290px;top:180px;width:700px;text-align:center" data-words>คืนแรกที่อินาริ รออยู่</h2>
<div class="ag-pill" data-animate><span style="font-size:17px">สมัครภายใน 15 มกราคม 2570</span><span style="font-size:15px;color:${MU}">รับ 18 คน รวมตั๋ว ที่พัก ชุดกันหนาว</span><b>58,900 บาท</b></div>`, 8, 200),
  ].join("\n"),
};
