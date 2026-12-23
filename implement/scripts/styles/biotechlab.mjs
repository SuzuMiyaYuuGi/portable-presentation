// Biotech Lab: a lab bench. A dark instrument rail on the left carries the sample id, temperature and step;
// the bench field holds the specimen itself: helix, 96-well plate, gel, microscope field, tubes, growth curves.
import { shellCss, slide } from "./_shell.mjs";
const id = "biotechlab", S = `[data-style="${id}"]`;
const TL = "#0f766e", DG = "#14532d", LM = "#84cc16", BG = "#ecfdf5", WH = "#ffffff", INK = "#12372e", MU = "#4e6f65", RL = "#0b3b34", PK = "#d9467a";
const N = 8;
const STEP = ["เปิดชุดงาน", "คัดกรอง", "เส้นทาง", "ยืนยันยีน", "ส่องเซลล์", "ขยายขนาด", "การเติบโต", "ส่งต่อ"];
const s = (n, section, body) => slide({ cls: "bl", brand: "CELLSPRING LAB · ตัวอย่าง", section, foot: "ชุดงาน CSL-2570-014 · ข้อมูลสมมติ", n, total: N }, rail(n) + body, n === 1);
// instrument rail: decoration, every value is repeated in the slide copy where it matters
const rail = (n) => `<div class="bl-rail" aria-hidden="true"><div class="bl-r1"><span>SAMPLE</span><b>CSL-2570-014</b></div><div class="bl-r1"><span>TEMP</span><b>${n === 8 ? "−80.0" : n === 5 ? "25.0" : "30.0"} °C</b></div><div class="bl-r1"><span>STEP</span><b>${n} / ${N}</b><em>${STEP[n - 1]}</em></div><div class="bl-led">${Array.from({ length: N }, (_, k) => `<i class="${k < n ? "on" : ""}"></i>`).join("")}</div><svg viewBox="-40 -40 80 80"><circle r="34" fill="none" stroke="#1d5a50" stroke-width="6"/><circle r="34" fill="none" stroke="${LM}" stroke-width="6" pathLength="${N}" stroke-dasharray="${n} ${N}" transform="rotate(-90)"/></svg></div>`;
const r3 = (x) => +x.toFixed(1);

// double helix from the bottom-left to the top-right of the bench (1100×670 viewBox)
const helix = (() => { const A = [40, 640], B = [1080, 30], L = Math.hypot(B[0] - A[0], B[1] - A[1]); const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = -uy, ny = ux; const M = 120, amp = 78, turns = 4.2; const pt = (u, ph) => { const w = Math.sin(u * turns * 2 * Math.PI + ph); return [A[0] + ux * L * u + nx * amp * w, A[1] + uy * L * u + ny * amp * w]; }; const strand = (ph) => Array.from({ length: M + 1 }, (_, i) => pt(i / M, ph)).map(([x, y], i) => `${i ? "L" : "M"}${r3(x)} ${r3(y)}`).join(""); let rungs = ""; for (let i = 2; i < 58; i++) { const u = i / 59; const [x1, y1] = pt(u, 0), [x2, y2] = pt(u, Math.PI); const depth = Math.cos(u * turns * 2 * Math.PI); rungs += `<path d="M${r3(x1)} ${r3(y1)}L${r3(x2)} ${r3(y2)}" stroke="${["#0f766e", "#84cc16", "#14b8a6", "#d9467a"][i % 4]}" stroke-width="${depth > 0 ? 7 : 4}" stroke-opacity="${depth > 0 ? 1 : 0.45}" stroke-linecap="round"/>`; } return `${rungs}<path d="${strand(0)}" fill="none" stroke="${DG}" stroke-width="9" stroke-linecap="round"/><path d="${strand(Math.PI)}" fill="none" stroke="${TL}" stroke-width="9" stroke-linecap="round"/>`; })();

// 96-well plate: activity 0..1, deterministic
const act = Array.from({ length: 96 }, (_, i) => { const v = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1; return v * v * 0.8; });
const hits = { 18: 0.97, 46: 0.93, 54: 0.91, 80: 0.9, 25: 0.88 };
Object.entries(hits).forEach(([k, v]) => (act[k] = v));
const wellName = (i) => `${"ABCDEFGH"[Math.floor(i / 12)]}${(i % 12) + 1}`;
const PW = 54;
const plate = `<svg class="d bl-plate" viewBox="0 0 740 520" role="img" aria-label="เพลต 96 หลุม ความเข้มสีคือกิจกรรมย่อยไคติน หลุมเด่นห้าหลุมคือ ${Object.keys(hits).map((k) => wellName(+k)).join(" ")}">
<path d="M40 8H716a16 16 0 0 1 16 16V496a16 16 0 0 1-16 16H24a16 16 0 0 1-16-16V40z" fill="${WH}" stroke="${INK}" stroke-width="3"/>
${"ABCDEFGH".split("").map((r, k) => `<text x="34" y="${74 + k * PW + 6}" text-anchor="middle" font-family="Inter,Anuphan,sans-serif" font-weight="700" font-size="17" fill="${MU}">${r}</text>`).join("")}
${Array.from({ length: 12 }, (_, k) => `<text x="${80 + k * PW}" y="36" text-anchor="middle" font-family="Inter,Anuphan,sans-serif" font-weight="700" font-size="16" fill="${MU}">${k + 1}</text>`).join("")}
<g fill="${TL}" stroke="#9cc9bd" stroke-width="2">${act.map((v, i) => `<circle cx="${80 + (i % 12) * PW}" cy="${74 + Math.floor(i / 12) * PW}" r="22" fill-opacity="${(0.06 + v * 0.94).toFixed(2)}"/>`).join("")}</g><g fill="none" stroke="${PK}" stroke-width="4">${Object.keys(hits).map((i) => `<circle cx="${80 + (i % 12) * PW}" cy="${74 + Math.floor(i / 12) * PW}" r="27"/>`).join("")}</g></svg>`;

// pathway network
const nodes = [["ch", 120, 300, 70, "ไคตินจากเปลือกกุ้ง"], ["ol", 420, 200, 52, "โอลิโกแซ็กคาไรด์"], ["gl", 700, 300, 48, "น้ำตาล NAG"], ["cell", 920, 160, 40, "เข้าเซลล์เป็นพลังงาน"], ["fert", 920, 470, 40, "ปุ๋ยชีวภาพ"], ["reg", 420, 470, 34, "ตัวกระตุ้น ChiR"]];
const nx = Object.fromEntries(nodes.map(([k, x, y, r]) => [k, [x, y, r]]));
const edge = (a, b, bend, lab) => { const [x1, y1, r1] = nx[a], [x2, y2, r2] = nx[b]; const ang = Math.atan2(y2 - y1, x2 - x1); const sx = x1 + Math.cos(ang) * r1, sy = y1 + Math.sin(ang) * r1, ex = x2 - Math.cos(ang) * (r2 + 10), ey = y2 - Math.sin(ang) * (r2 + 10); const mx = (sx + ex) / 2 - Math.sin(ang) * bend, my = (sy + ey) / 2 + Math.cos(ang) * bend; return `<path d="M${r3(sx)} ${r3(sy)}Q${r3(mx)} ${r3(my)} ${r3(ex)} ${r3(ey)}" fill="none" stroke="${lab === "reg" ? PK : INK}" stroke-width="${lab === "reg" ? 3 : 4}" ${lab === "reg" ? 'stroke-dasharray="8 6"' : ""} marker-end="url(#blAr${lab === "reg" ? "P" : ""})"/>`; };

// gel: ladder sizes (bp) to y on a log scale
const gy = (bp) => 90 + (Math.log10(10000) - Math.log10(bp)) / (Math.log10(10000) - Math.log10(100)) * 380;
const ladder = [10000, 6000, 3000, 2000, 1500, 1000, 700, 500, 300, 100];
const lanes = [["B7", [1720, 420]], ["C2", [420]], ["D11", [1720]], ["E7", [1720, 900]], ["F4", []], ["G9", [1700]]];
const band = (x, bp, w = 1) => `<rect x="${x - 26}" y="${r3(gy(bp) - 4)}" width="52" height="8" rx="3" fill="#bdf870" opacity="${w}"/>`;

// microscope field: rod cells at deterministic spots, 20 units = 1 µm, mean length 48 units (12 of them round caps) = 2.4 µm
const rods = Array.from({ length: 34 }, (_, i) => { const a = i * 2.39996, r = 200 * Math.sqrt((i + 0.5) / 34); return [r3(240 + Math.cos(a) * r), r3(240 + Math.sin(a) * r), (i * 47) % 180, [36, 30, 42, 36][i % 4]]; }).filter(([x, y]) => !(x > 270 && y > 375)); // keep the scale bar clear

// funnel of tubes
const tubes = [["หลุมเพลต", "0.2 มล.", 96], ["ขวดเขย่า", "250 มล.", 24], ["ถังหมัก", "5 ลิตร", 8], ["ถังหมัก", "200 ลิตร", 3], ["ฟาร์มนำร่อง", "2,000 ลิตร", 1]];

// growth curves OD600, logistic
const gc = [["B7", 2.4, 0.42, 9, TL], ["E7", 1.9, 0.34, 11, LM], ["D11", 1.3, 0.3, 13, PK]];
const tx = (h) => 60 + (h / 48) * 760, oy = (v) => 380 - (v / 2.6) * 340;
const curve = ([, K, r, t0]) => Array.from({ length: 49 }, (_, h) => `${h ? "L" : "M"}${r3(tx(h))} ${r3(oy(0.05 + K / (1 + Math.exp(-r * (h - t0)))))}`).join("");

// barcode from the batch id
const code = "CSL2570014B7";
const bars = [...code].flatMap((c, i) => { const v = c.charCodeAt(0); return [1 + (v % 3), 1 + ((v >> 2) % 2), 1 + ((v * 7 + i) % 3), 2 - (i % 2)]; });

export default {
  id, name: "Biotech Lab", category: "science", register: "education", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Anuphan:wght@400;600;700&display=swap",
  icons: [["test-tube", "regular"]],
  routing: {
    useWhen: "สอนชีววิทยา รายงานผลการทดลอง งานวิจัยจุลชีววิทยาและเทคโนโลยีชีวภาพ สรุปผลแล็บให้ผู้บริหารหรือนักศึกษา",
    fonts: "Inter EN · Anuphan TH",
    grammar: "โต๊ะแล็บ แถบเครื่องมือเข้มด้านซ้ายบอกรหัสตัวอย่าง อุณหภูมิ และขั้นตอน พื้นที่กลางเป็นชิ้นงานจริง เกลียวดีเอ็นเอ เพลต 96 หลุม เจล กล้องจุลทรรศน์ หลอดทดลอง",
    avoid: "คำกล่าวอ้างทางการแพทย์ ภาพถ่ายคนในชุดกาวน์ และการ์ดไอคอนเรียงแถว",
  },
  css: shellCss(id, { a1: TL, a2: DG, a3: LM, bg0: BG, bg1: WH, ink: INK, muted: MU, line: "#b9dccf", soft: "#d9f3e9" },
    { display: '"Anuphan","Inter",sans-serif', stage: 664, sans: '"Anuphan","Inter",sans-serif' }) + String.raw`
html${S}${S} .header{left:0;top:0;width:190px;height:96px;padding:18px 16px 0;align-items:flex-start}
@media(min-width:721px){${S} .header{--hdr-ink:#e8fff6;--hdr-muted:#a8d8c8}}
${S} .header .brand{flex-direction:column;align-items:flex-start;gap:8px}
${S} .header .mark{width:34px;height:34px;min-width:34px;border-radius:50%;background:${LM};color:${RL}}
${S} .brand-text strong{font:700 14px/1.3 "Inter","Anuphan",sans-serif;letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{right:32px}
${S} .bl-rail{left:0;top:0;width:190px;height:664px;background:${RL};color:#e8fff6;padding:120px 16px 16px;border-radius:0 0 22px 0}
${S} .bl-r1{padding:10px 12px;margin-bottom:10px;border-radius:10px;background:#0f4a41}
${S} .bl-r1 span{display:block;font:600 13px/1.3 "Inter","Anuphan",sans-serif;color:#a8d8c8;letter-spacing:.08em}
${S} .bl-r1 b{display:block;font:700 16px/1.4 "Inter","Anuphan",sans-serif}${S} .bl-r1 em{display:block;font:400 14px/1.4 "Anuphan",sans-serif;font-style:normal;color:#cdeee2}
${S} .bl-led{display:flex;gap:6px;padding:8px 4px}${S} .bl-led i{width:12px;height:12px;border-radius:50%;background:#1d5a50}${S} .bl-led i.on{background:${LM}}
${S} .bl-rail svg{display:block;width:80px;height:80px;margin:14px auto 0}
${S} h1{font-size:60px;font-weight:700}
${S} h2{font-size:36px;font-weight:700}
${S} h3{font-size:20px;font-weight:600}
${S} p{font-size:17px}
${S} .bl-tg{font:700 14px/1.4 "Inter","Anuphan",sans-serif;letter-spacing:.1em;color:${TL}}
@keyframes blBloom{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:blBloom}

/* 1 */ ${S} .bl-hx{left:190px;top:0;width:1090px;height:664px}
/* 2 */ ${S} .bl-plate{left:230px;top:120px;width:740px;height:520px}
${S} .bl-hits{list-style:none;margin:0;padding:0}${S} .bl-hits li{display:grid;grid-template-columns:52px 1fr 54px;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #b9dccf;font-size:16px}
${S} .bl-hits b{font:700 18px/1.3 "Inter","Anuphan",sans-serif;color:#a8235a}${S} .bl-hits em{font:600 16px/1.3 "Inter","Anuphan",sans-serif;font-style:normal;text-align:right}
${S} .bl-scale{height:16px;border-radius:8px;background:linear-gradient(90deg,#eef7f4,${TL})}
/* 3 */ ${S} .bl-net{left:200px;top:100px;width:1060px;height:560px}
${S} .bl-nl{width:180px;text-align:center;font-size:16px;line-height:1.45;font-weight:600}
${S} .bl-en{font:700 15px/1.3 "Inter","Anuphan",sans-serif;color:${TL};background:${BG};padding:2px 8px;border-radius:12px;border:1.5px solid ${TL}}
/* 4 */ ${S} .bl-gel{left:250px;top:70px;width:560px;height:560px}
${S} .bl-ln{list-style:none;margin:0;padding:0}${S} .bl-ln li{display:grid;grid-template-columns:52px 1fr;gap:10px;padding:8px 0;border-bottom:1px solid #b9dccf;font-size:16px}${S} .bl-ln b{font:700 16px/1.5 "Inter","Anuphan",sans-serif}
/* 5 */ ${S} .bl-mic{left:560px;top:40px;width:600px;height:600px}
${S} .bl-call{width:230px;padding-left:14px;border-left:4px solid ${PK}}${S} .bl-call b{display:block;font:700 26px/1.3 "Inter","Anuphan",sans-serif}
/* 6 */ ${S} .bl-tb{left:240px;top:150px;width:990px;height:400px}
${S} .bl-tl{width:170px;text-align:center}${S} .bl-tl b{display:block;font:700 34px/1.3 "Inter","Anuphan",sans-serif;color:${DG}}${S} .bl-tl span{display:block;font-size:15px;line-height:1.45}
/* 7 */ ${S} .bl-gc{left:220px;top:150px;width:840px;height:430px}
${S} .bl-ph{font:600 15px/1.3 "Anuphan",sans-serif;color:${MU};text-align:center}
${S} .bl-lg{list-style:none;margin:0;padding:0}${S} .bl-lg li{display:flex;gap:10px;align-items:center;padding:6px 0;font-size:16px}${S} .bl-lg i{width:26px;height:5px;border-radius:3px}
/* 8 */ ${S} .bl-label{left:470px;top:150px;width:620px;background:${WH};border:2px solid ${INK};border-radius:14px;padding:26px 30px;box-shadow:10px 10px 0 #cdebdf}
${S} .bl-label .row{display:grid;grid-template-columns:150px 1fr;gap:6px 14px;font-size:16px;padding:4px 0}
${S} .bl-label .row span{font:600 14px/1.6 "Inter","Anuphan",sans-serif;color:${MU};letter-spacing:.06em}
${S} .bl-bar{height:64px;margin-top:16px}

@media(max-width:720px){
  ${S} .bl-rail,${S} .bl-en,${S} .content>.bl-tg[aria-hidden="true"]{display:none}
  ${S} h1{font-size:40px}${S} h2{font-size:28px}
  ${S} .bl-hx{height:260px;padding:0!important;order:3}
  ${S} .bl-plate{height:auto;padding:0 10px!important}
  ${S} .bl-net{height:280px;padding:0!important}${S} .bl-nl{margin:0 22px;padding:6px 0!important;text-align:left;border-bottom:1px solid #b9dccf}
  ${S} .bl-gel{height:380px;padding:0!important}
  ${S} .bl-mic{height:340px;padding:0!important}${S} .bl-call{margin:0 22px 10px;padding:4px 0 4px 14px!important}
  ${S} .bl-tb{height:200px;padding:0!important}${S} .bl-tl{display:grid;grid-template-columns:90px 1fr;text-align:left;margin:0 22px;padding:6px 0!important;border-bottom:1px solid #b9dccf}${S} .bl-tl b{font-size:24px;grid-row:1/3}
  ${S} .bl-gc{height:260px;padding:0!important}${S} .bl-ph{display:none}
  ${S} .bl-label{margin:10px 22px}${S} .bl-label .row{grid-template-columns:1fr}
}
`,
  slides: [
    s(1, "เปิดชุดงาน", `
<svg class="d bl-hx" viewBox="0 0 1090 664" aria-hidden="true">${helix}</svg>
<div class="bl-tg" style="left:250px;top:60px;width:500px" data-animate>BATCH CSL-2570-014 · 6 มกราคม 2570</div>
<h1 style="left:250px;top:92px;width:560px" data-words>หาจุลินทรีย์<br>ที่ย่อยเปลือกกุ้ง</h1>
<p style="left:760px;top:470px;width:460px;background:${BG};padding:14px 18px;border-radius:12px" data-animate>เก็บดินจากป่าชายเลน 96 จุด คัดหาแบคทีเรียที่สร้างเอนไซม์ย่อยไคติน เพื่อเปลี่ยนเปลือกกุ้งจากฟาร์มให้เป็นปุ๋ย</p>`),

    s(2, "คัดกรอง", `
${plate}
<h2 style="left:230px;top:40px;width:760px" data-words>96 หลุม เข้มห้าหลุม</h2>
<div style="left:1010px;top:126px;width:240px" data-animate><div class="bl-tg">กิจกรรมเอนไซม์</div><div class="bl-scale" style="margin:8px 0 4px"></div><div style="display:flex;justify-content:space-between;font-size:14px;color:${MU}"><span>ต่ำ</span><span>สูง</span></div></div>
<ol class="bl-hits" style="left:1010px;top:230px;width:240px" data-animate>${Object.entries(hits).sort((a, b) => b[1] - a[1]).map(([k, v], j) => `<li><b>${wellName(+k)}</b><span>${["รากโกงกาง", "ดินใต้แสม", "โคลนริมคลอง", "บ่อกุ้งร้าง", "ปากคลองน้ำกร่อย"][j]}</span><em>${v.toFixed(2)}</em></li>`).join("")}</ol>
<p style="left:1010px;top:540px;width:240px;font-size:15px;color:${MU}" data-animate>บ่ม 48 ชั่วโมงที่ 30 °C วัดค่าแสงที่ 585 นาโนเมตร</p>`),

    s(3, "เส้นทาง", `
<svg class="d bl-net" viewBox="0 0 1060 560" aria-hidden="true"><defs><marker id="blAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker><marker id="blArP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${PK}"/></marker></defs>
${edge("ch", "ol", -30)}${edge("ol", "gl", -30)}${edge("gl", "cell", -20)}${edge("gl", "fert", 20)}${edge("reg", "ol", 0, "reg")}
${nodes.map(([k, x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k === "reg" ? "#fde7ef" : k === "ch" ? DG : "#d9f3e9"}" stroke="${k === "reg" ? PK : TL}" stroke-width="4"/>${k === "ch" ? Array.from({ length: 6 }, (_, i) => `<path d="M${x - 40 + i * 14} ${y - 30}l10 20-10 20" fill="none" stroke="${LM}" stroke-width="3"/>`).join("") : ""}`).join("")}</svg>
${nodes.map(([k, x, y, r, t]) => `<div class="bl-nl" style="left:${200 + x - 90}px;top:${100 + y + (k === "ol" ? -r - 40 : r + 8)}px" data-animate>${t}</div>`).join("")}
<span class="bl-en" aria-hidden="true" style="left:400px;top:330px">ChiA</span><span class="bl-en" aria-hidden="true" style="left:740px;top:212px">ChiB</span><span class="bl-en" aria-hidden="true" style="left:1000px;top:276px">NagZ</span>
<h2 style="left:230px;top:40px;width:860px" data-words>เอนไซม์สามตัว ตัดไคตินเป็นช่วง</h2>
<p style="left:230px;top:100px;width:420px;font-size:16px" data-animate>ไอโซเลต B7 มีทั้งสามยีน และตัวกระตุ้น ChiR ทำงานเมื่อมีเปลือกกุ้งในอาหารเลี้ยงเชื้อ</p>`),

    s(4, "ยืนยันยีน", `
<svg class="d bl-gel" viewBox="0 0 560 560" role="img" aria-label="เจลอิเล็กโทรโฟรีซิส แถบยีนไคติเนสขนาดประมาณ 1,720 คู่เบสพบในไอโซเลต B7 D11 E7 และ G9">
<rect x="10" y="20" width="540" height="520" rx="10" fill="#14232b"/>
${Array.from({ length: 7 }, (_, k) => `<rect x="${60 + k * 70 - 26}" y="48" width="52" height="16" rx="3" fill="#0a1419"/>`).join("")}
${ladder.map((bp) => band(60, bp, 0.75)).join("")}
${lanes.map(([, b], k) => b.map((bp) => band(130 + k * 70, bp, bp > 1000 ? 1 : 0.6)).join("")).join("")}
<path d="M14 ${r3(gy(1720))}H546" stroke="${PK}" stroke-width="1.5" stroke-dasharray="5 5"/></svg>
${["M", ...lanes.map((l) => l[0])].map((t, k) => `<span class="bl-tg" aria-hidden="true" style="left:${250 + 60 + k * 70 - 30}px;top:40px;width:60px;text-align:center">${t}</span>`).join("")}
<span class="bl-tg" aria-hidden="true" style="left:700px;top:${70 + gy(1720) - 32}px;width:100px;color:#ff9cc0">1,720 bp</span>
<h2 style="left:900px;top:70px;width:340px" data-words>ยีนไคติเนส อยู่ในสี่ไอโซเลต</h2>
<ol class="bl-ln" style="left:900px;top:240px;width:340px" data-animate>${[["M", "แถบมาตรฐาน 100–10,000 bp"], ["B7", "พบ 1,720 bp ชัดที่สุด"], ["D11", "พบ 1,720 bp"], ["E7", "พบ 1,720 bp และแถบรอง"], ["G9", "พบประมาณ 1,700 bp"], ["C2 F4", "ไม่พบ ตัดออก"]].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("")}</ol>`),

    s(5, "ส่องเซลล์", `
<svg class="d bl-mic" viewBox="-60 -60 600 600" role="img" aria-label="ภาพกล้องจุลทรรศน์ เซลล์รูปแท่งของไอโซเลต B7 ยาวเฉลี่ย 2.4 ไมโครเมตร">
<defs><clipPath id="blMc"><circle cx="240" cy="240" r="240"/></clipPath></defs>
<circle cx="240" cy="240" r="280" fill="#1b2a26"/><circle cx="240" cy="240" r="240" fill="#f6fbe9"/>
<g clip-path="url(#blMc)"><g stroke="#7a5aa6" stroke-width="12" stroke-linecap="round" opacity=".85">${rods.map(([x, y, a, l]) => `<path d="M${-l / 2} 0H${l / 2}" transform="translate(${x} ${y}) rotate(${a})"/>`).join("")}</g>
<path d="M0 240H480M240 0V480" stroke="#c7d6c0" stroke-width="1"/></g>
<g transform="translate(${rods[0][0]} ${rods[0][1]}) rotate(${rods[0][2]})"><path d="M-24 -18V18M24 -18V18M-24 -12H24" stroke="${PK}" stroke-width="3"/></g>
<path d="M300 400H400" stroke="${INK}" stroke-width="6"/><circle cx="240" cy="240" r="240" fill="none" stroke="${INK}" stroke-width="6"/></svg>
<h2 style="left:230px;top:60px;width:340px" data-words>แท่งสั้น ย้อมติดสีม่วง</h2>
<p style="left:230px;top:170px;width:320px" data-animate>ไอโซเลต B7 กำลังขยาย 1,000 เท่า ย้อมแกรม 14 มกราคม 2570</p>
<div class="bl-call" style="left:230px;top:300px" data-animate><b>2.4 ไมโครเมตร</b><span>ความยาวเฉลี่ย วัด 50 เซลล์</span></div>
<div class="bl-call" style="left:230px;top:400px" data-animate><b>แกรมบวก</b><span>ผนังเซลล์หนา ทนการเก็บแบบแห้ง</span></div>
<div class="bl-call" style="left:230px;top:500px;border-color:${INK}" data-animate><b>5 ไมโครเมตร</b><span>เส้นสเกลมุมขวาล่าง</span></div>`),

    s(6, "ขยายขนาด", `
<h2 style="left:240px;top:40px;width:900px" data-words>จาก 96 เหลือหนึ่ง ก่อนลงฟาร์มจริง</h2>
<svg class="d bl-tb" viewBox="0 0 990 400" aria-hidden="true">${tubes.map(([, , c], k) => { const x = 60 + k * 200, w = 70 - k * 6, lv = 40 + Math.sqrt(c / 96) * 270; return `<path d="M${x - w / 2} 20V330a${w / 2} ${w / 2} 0 0 0 ${w} 0V20" fill="${WH}" stroke="${INK}" stroke-width="3"/><path d="M${x - w / 2 + 3} ${r3(360 - lv)}V330a${w / 2 - 3} ${w / 2 - 3} 0 0 0 ${w - 6} 0V${r3(360 - lv)}Z" fill="${k === 4 ? PK : TL}" opacity="${(0.45 + k * 0.12).toFixed(2)}"/><rect x="${x - w / 2 - 8}" y="10" width="${w + 16}" height="16" rx="4" fill="${DG}"/>${k < 4 ? `<path d="M${x + w / 2 + 24} 200h${200 - w - 60}" stroke="${MU}" stroke-width="3" marker-end="url(#blT)"/>` : ""}`; }).join("")}<defs><marker id="blT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${MU}"/></marker></defs></svg>
${tubes.map(([t, v, c], k) => `<div class="bl-tl" style="left:${240 + 60 + k * 200 - 85}px;top:560px" data-animate><b>${c}</b><span>${t} ${v}</span></div>`).join("")}`),

    s(7, "การเติบโต", `
<svg class="d bl-gc" viewBox="0 0 840 430" role="img" aria-label="กราฟการเติบโต OD600 ใน 48 ชั่วโมง B7 สูงสุด 2.45 E7 1.95 D11 1.35">
<rect x="${tx(0)}" y="20" width="${tx(6) - tx(0)}" height="360" fill="#f4f9e6"/><rect x="${tx(6)}" y="20" width="${tx(20) - tx(6)}" height="360" fill="#e2f4ec"/><rect x="${tx(20)}" y="20" width="${tx(48) - tx(20)}" height="360" fill="#f4f9e6"/>
${[0, 0.5, 1, 1.5, 2, 2.5].map((v) => `<path d="M60 ${r3(oy(v))}H820" stroke="#cfe4dc"/><text x="50" y="${r3(oy(v) + 5)}" text-anchor="end" font-family="Inter,Anuphan,sans-serif" font-size="14" fill="${MU}">${v}</text>`).join("")}
${[0, 12, 24, 36, 48].map((h) => `<text x="${tx(h)}" y="404" text-anchor="middle" font-family="Inter,Anuphan,sans-serif" font-size="14" fill="${MU}">${h} ชม.</text>`).join("")}
${gc.map((g) => `<path d="${curve(g)}" fill="none" stroke="${g[4]}" stroke-width="${g[0] === "B7" ? 5 : 3.5}" stroke-linecap="round"/>`).join("")}</svg>
<span class="bl-ph" aria-hidden="true" style="left:${220 + tx(0)}px;top:176px;width:${tx(6) - tx(0)}px">พัก</span><span class="bl-ph" aria-hidden="true" style="left:${220 + tx(6)}px;top:176px;width:${tx(20) - tx(6)}px">แบ่งตัวเร็ว</span><span class="bl-ph" aria-hidden="true" style="left:${220 + tx(20)}px;top:176px;width:${tx(48) - tx(20)}px">คงที่</span>
<h2 style="left:240px;top:44px;width:820px" data-words>B7 โตเร็วที่สุด ถึงจุดคงที่ใน 20 ชั่วโมง</h2>
<ul class="bl-lg" style="left:1080px;top:200px;width:180px" data-animate>${gc.map(([n, K, , , c]) => `<li><i style="background:${c}"></i><span><b>${n}</b> สูงสุด ${(K + 0.05).toFixed(2)}</span></li>`).join("")}</ul>
<p style="left:1080px;top:360px;width:180px;font-size:15px;color:${MU}" data-animate>ค่า OD600 เฉลี่ยจาก 3 ขวด อาหารผสมเปลือกกุ้ง 1%</p>`),

    s(8, "ส่งต่อ", `
<h2 style="left:240px;top:150px;width:200px;font-size:30px" data-words>ฉลากสุดท้าย</h2>
<div class="bl-label" data-animate><div class="bl-tg">CELLSPRING LAB · CRYO STOCK</div><h3 style="font-size:30px;margin:6px 0 12px">ไอโซเลต B7</h3><div class="row"><span>BATCH</span>CSL-2570-014</div><div class="row"><span>เก็บ</span>−80 °C กลีเซอรอล 20% · 24 หลอด</div><div class="row"><span>วันที่</span>20 กุมภาพันธ์ 2570</div><div class="row"><span>ส่งต่อ</span>ทีมถังหมัก 200 ลิตร · 2 มีนาคม 2570</div>
<svg class="bl-bar" viewBox="0 0 ${bars.reduce((a, b) => a + b, 0) * 3} 64" preserveAspectRatio="none" aria-hidden="true" style="width:100%">${(() => { let x = 0; return bars.map((w, i) => { const r = i % 2 ? "" : `<rect x="${x}" width="${w * 3}" height="64" fill="${INK}"/>`; x += w * 3; return r; }).join(""); })()}</svg></div>`),
  ].join("\n"),
};
