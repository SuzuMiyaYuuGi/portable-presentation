// Swiss Grid: the 12-column grid is visible on every slide as hairlines, and everything sits on it.
// Flush left, ragged right, no boxes and no cards; scale and position do the work. Red is a field, never a decoration.
import { shellCss, slide } from "./_shell.mjs";
const id = "swissgrid", S = `[data-style="${id}"]`;
const R = "#d42a3c", K = "#111827", G = "#f1f3f5", W = "#ffffff", BL = "#2f6690", MU = "#475569";
const N = 8;
// 12 columns, 40px margins, 20px gutters on the 1280 stage
const col = (k) => +(40 + (k - 1) * 101.667).toFixed(1);
const span = (n) => +(n * 81.667 + (n - 1) * 20).toFixed(1);
const at = (k, n, top) => `left:${col(k)}px;width:${span(n)}px;top:${top}px`;
const s = (n, cls, section, body) => slide({ cls: "sg " + cls, brand: "NORD / ตัวอย่าง", section, foot: "รายงานคณะกรรมการ 15 มกราคม 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);

// 6 · riders per month 2569, thousands; one bar = one grid column
const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const riders = [412, 398, 431, 466, 402, 377, 389, 395, 371, 418, 452, 497];
const total = riders.reduce((a, b) => a + b, 0);
const BASE = 590, SCALE = 400 / 500; // 500k riders = 400px
const bars = riders.map((v, i) => {
  const h = Math.round(v * SCALE), x = col(i + 1);
  return `<rect x="${x}" y="${BASE - h}" width="${span(1)}" height="${h}" fill="${i === 11 ? R : K}"/><text x="${x}" y="${BASE - h - 12}" font-size="20" font-weight="700" fill="${K}">${v}</text><text x="${x}" y="${BASE + 30}" font-size="16" fill="${MU}" font-family="Noto Sans Thai">${months[i]}</text>`;
}).join("");

// 4 · departures
const deps = [
  ["06:00", "N101", "ลำปาง", "1", "ตรงเวลา"], ["06:25", "N205", "เด่นชัย", "3", "ตรงเวลา"], ["07:10", "N103", "ลำปาง", "1", "ช้า 4 นาที"],
  ["07:45", "N311", "อุตรดิตถ์", "2", "ตรงเวลา"], ["08:30", "N207", "เด่นชัย", "3", "ตรงเวลา"], ["09:15", "N105", "ลำปาง", "1", "ตรงเวลา"],
  ["10:05", "N313", "อุตรดิตถ์", "2", "ช้า 2 นาที"], ["11:40", "N209", "เด่นชัย", "4", "ตรงเวลา"], ["12:20", "N107", "ลำปาง", "1", "ตรงเวลา"],
];

// 3 · station sign panel 1200 × 600 mm at 0.6 px/mm: 8 × 4 modules of 150 mm
const M = 90, PX = 40, PY = 40;
const modLines = [...Array.from({ length: 7 }, (_, i) => `M${PX + (i + 1) * M} ${PY}v${4 * M}`), ...Array.from({ length: 3 }, (_, i) => `M${PX} ${PY + (i + 1) * M}h${8 * M}`)].join("");
const ticks = Array.from({ length: 9 }, (_, i) => `M${PX + i * M} ${PY + 4 * M + 22}v14`).join("");

export default {
  id, name: "Swiss Grid", category: "corporate", register: "corporate", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Noto+Sans+Thai:wght@400;500;700&display=swap",
  icons: [["grid-four", "regular"]],
  routing: {
    useWhen: "รายงานผลประกอบการ แผนงานองค์กร ระบบขนส่ง และข้อมูลที่ต้องอ่านเป็นระเบียบในพื้นที่จำกัด",
    fonts: "Space Grotesk EN · Noto Sans Thai TH",
    grammar: "เส้นกริด 12 คอลัมน์มองเห็นได้ ชิดซ้ายปล่อยขวา ตัวเลขขนาดใหญ่ข้ามหลายคอลัมน์ ตารางแบบป้ายเวลาเดินรถ แท่งข้อมูลตรงคอลัมน์ พื้นแดงเต็มหน้า",
    avoid: "การ์ด เงา มุมมน การจัดกึ่งกลาง และภาพประกอบตกแต่ง",
  },
  css: shellCss(id, { a1: R, a2: K, a3: BL, bg0: G, bg1: W, ink: K, muted: MU, line: "rgba(17,24,39,.18)", soft: "#e2e8f0" },
    { display: '"Space Grotesk","Noto Sans Thai",sans-serif', stage: 656, sans: '"Noto Sans Thai","Space Grotesk",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:22px;padding:0;background:none}
${S} .header .mark{width:22px;height:22px;border-radius:0;background:${R};color:#fff;font-size:13px}
${S} .header .brand{gap:12px}
${S} .brand-text{display:flex;gap:14px;align-items:baseline}
${S} .brand-text strong{font:700 14px/1.3 "Space Grotesk",var(--sans)}
${S} .brand-text span{font-size:13px}
${S} .content{background:linear-gradient(90deg,rgba(17,24,39,.11) 1px,transparent 1px) 40px 0/101.667px 100%,linear-gradient(90deg,rgba(17,24,39,.11) 1px,transparent 1px) 120.67px 0/101.667px 100%;background-repeat:repeat-x;background-clip:content-box;padding:0 40px!important}
${S} h1,${S} h2{font-family:var(--sans);font-weight:700}
${S} h1{font-size:44px}
${S} h2{font-size:40px}
${S} h3{font-size:20px;font-weight:700;font-family:var(--sans)}
${S} p{font-size:17px}
${S} .g{font-family:"Space Grotesk","Noto Sans Thai",sans-serif;font-variant-numeric:tabular-nums}
${S} .lbl{font:500 15px/1.45 "Space Grotesk",var(--sans);letter-spacing:.06em;text-transform:uppercase;color:${MU}}
${S} .rule{border-top:6px solid ${R};padding-top:14px}
@keyframes sgIn{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:sgIn;animation-timing-function:cubic-bezier(.2,.9,.1,1)}
/* red field slides */
${S} .red{--slide-bg:${R}}
${S} .red .content{background-image:linear-gradient(90deg,rgba(255,255,255,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.22) 1px,transparent 1px)}
${S} .red .header{--hdr-ink:#fff;--hdr-muted:#fff}${S} .red .brand-text span{opacity:1}${S} .red .header .mark{background:#fff;color:${R}}
html${S}${S} .red .footer span{color:#fff}
${S} .content .wt{color:#fff}

/* 1 · cover */
${S} .big{font:700 360px/1.3 "Space Grotesk","Noto Sans Thai",sans-serif;letter-spacing:-.04em;color:${K}}
${S} .big i{font-style:normal;color:${R}}
/* 2 · one numeral */
${S} .num{font:700 420px/1.3 "Space Grotesk","Noto Sans Thai",sans-serif;letter-spacing:-.05em}
${S} .num small{font-size:120px;letter-spacing:0;color:${R}}
/* 4 · departures */
${S} .tt{border-collapse:collapse;font-size:20px}
${S} .tt th{font:500 15px/1.4 "Space Grotesk",var(--sans);letter-spacing:.06em;text-align:left;color:${MU};padding:0 0 10px}
${S} .tt td{padding:5px 0;line-height:1.45;vertical-align:baseline}
${S} .tt .t{font:700 26px/1.3 "Space Grotesk","Noto Sans Thai",sans-serif;font-variant-numeric:tabular-nums}
${S} .tt small{font:500 14px/1 "Space Grotesk","Noto Sans Thai",sans-serif;color:${MU};margin-left:12px}
${S} .tt .late{color:#b01e2d;font-weight:700}
${S} .tt .pf{font:700 26px/1.3 "Space Grotesk","Noto Sans Thai",sans-serif}
/* 5 · poster */
${S} .tilt{left:0;top:0;width:1280px;height:656px}
/* 7 · staircase */
${S} .st b{display:block;font:700 56px/1.3 "Space Grotesk","Noto Sans Thai",sans-serif;color:${R}}
${S} .st h3{margin:4px 0 8px}
/* 8 · close */
${S} .info{height:376px;background:${W};color:${K};padding:30px 32px 34px}
${S} .info p{font-size:17px}
${S} .info dl{display:grid;grid-template-columns:auto 1fr;gap:8px 20px;margin:18px 0 0;font-size:16px}
${S} .info dt{color:${MU}}${S} .info dd{margin:0}

@media(max-width:720px){
  ${S} .content{background:none;padding:0!important}
  ${S} h1{font-size:34px}${S} h2{font-size:30px}
  ${S} .big{font-size:120px;order:2}
  ${S} .num{font-size:150px}${S} .num small{font-size:56px}
  ${S} .content>.art{height:300px;padding:0}
  ${S} .tilt{height:280px!important;order:4}
  ${S} .tt{font-size:15px}${S} .tt .t,${S} .tt .pf{font-size:18px}${S} .tt small{display:block;margin:0}
  ${S} .content>.info{margin:0 16px 10px}
  ${S} .sign{height:240px!important}
  ${S} .red{--slide-bg:${G}}${S} .red .header{--hdr-ink:${K};--hdr-muted:${MU}}${S} .red .header .mark{background:${R};color:#fff}${S} .content .wt{color:${K}}${S} .info{height:auto;border-left:8px solid ${R}}${S} .info h2{font-size:26px}
  html${S}${S} .red .footer span{color:${K}}
}
`,
  slides: [
    s(1, "", "แผนเดินรถ", `
<div class="big" style="left:${col(1) - 14}px;top:96px;width:${span(9) + 20}px" data-animate>25<i>70</i></div>
<h1 style="${at(10, 3, 120)};font-size:40px;white-space:nowrap" data-words>แผนเดินรถ<br>ปีถัดไป</h1>
<p style="${at(10, 3, 300)}" data-animate>NORD เดินรถไฟระหว่างเมืองสามสายในภาคเหนือ ปีนี้เพิ่มขบวนกลางคืนและปรับตารางทุกสถานี</p>
<p class="lbl rule" style="${at(10, 3, 500)}" data-animate>เสนอคณะกรรมการ<br>15 มกราคม 2570</p>`),

    s(2, "", "ความตรงเวลา", `
<h2 style="${at(1, 3, 250)}" data-words>ถึงตรงเวลา<br>เกือบทุกขบวน</h2>
<p style="${at(1, 3, 400)}" data-animate>ปี 2569 เราเดินรถ 41,600 เที่ยว ช้าเกิน 5 นาทีเพียง 1,664 เที่ยว</p>
<div class="num" style="left:${col(5) - 20}px;top:40px;width:${span(8) + 20}px" data-animate>96<small>%</small></div>
<p class="lbl" style="${at(5, 4, 590)}" data-animate>ขบวนที่ถึงปลายทางภายใน 5 นาที</p>`),

    s(3, "", "มาตรฐานป้าย", `
<h2 style="${at(1, 4, 70)}" data-words>ป้ายทุกสถานี<br>ใช้ตารางเดียวกัน</h2>
<div style="${at(1, 3, 250)}" data-animate>
<p class="lbl">โมดูล</p><p style="margin-bottom:16px">150 มม. แผ่นป้ายกว้าง 8 โมดูล สูง 4 โมดูล</p>
<p class="lbl">ตัวอักษร</p><p style="margin-bottom:16px">สูงหนึ่งโมดูล อ่านได้จากระยะ 25 เมตร</p>
<p class="lbl">ลำดับ</p><p>ชานชาลา ชื่อสถานี แล้วจึงเป็นลูกศร</p></div>
<svg class="d art sign" style="left:${col(5) - 40}px;top:150px;width:${span(8) + 60}px;height:470px" viewBox="0 0 850 470" role="img" aria-label="แผ่นป้ายสถานี 1200 คูณ 600 มิลลิเมตร แบ่ง 8 คูณ 4 โมดูล ชานชาลาอยู่ซ้าย ชื่อสถานีตรงกลาง ลูกศรอยู่ขวา">
<rect x="${PX}" y="${PY}" width="${8 * M}" height="${4 * M}" fill="${K}"/>
<circle cx="${PX + M}" cy="${PY + M}" r="${M * .78}" fill="${R}"/>
<text x="${PX + M}" y="${PY + M + 30}" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="90" fill="#fff" aria-hidden="true">3</text>
<text x="${PX + 2 * M + 10}" y="${PY + M + 28}" font-family="Space Grotesk" font-weight="700" font-size="80" fill="#fff" aria-hidden="true">Tha Nuea</text>
<rect x="${PX + 2 * M + 12}" y="${PY + 2 * M + 14}" width="${3 * M}" height="12" fill="#fff" opacity=".55"/><rect x="${PX + 2 * M + 12}" y="${PY + 2 * M + 40}" width="${2 * M}" height="12" fill="#fff" opacity=".55"/>
<path d="M${PX + 6 * M + 10} ${PY + 3 * M}h${1.4 * M}m-56 -56 56 56-56 56" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="miter"/>
<path d="${modLines}" stroke="#fff" stroke-opacity=".28" stroke-width="1" stroke-dasharray="4 5"/>
<path d="M${PX} ${PY + 4 * M + 29}h${8 * M}${ticks}" stroke="${K}" stroke-width="1.5"/>
<path d="M${PX + 8 * M + 22} ${PY}v${4 * M}M${PX + 8 * M + 15} ${PY}h14M${PX + 8 * M + 15} ${PY + 4 * M}h14" stroke="${K}" stroke-width="1.5"/>
<g font-family="Space Grotesk" font-size="15" fill="${MU}" aria-hidden="true"><text x="${PX}" y="${PY + 4 * M + 58}">0</text><text x="${PX + M}" y="${PY + 4 * M + 58}">150</text><text x="${PX + 8 * M}" y="${PY + 4 * M + 58}" text-anchor="end">1200 mm</text><text x="${PX + 8 * M + 32}" y="${PY + 2 * M + 5}">600</text><text x="${PX}" y="${PY - 14}">A · PLATFORM</text><text x="${PX + 2 * M}" y="${PY - 14}">B · STATION</text><text x="${PX + 6 * M}" y="${PY - 14}">C · DIRECTION</text></g>
</svg>`),

    s(4, "", "ขบวนออก", `
<h2 style="${at(1, 5, 70)}" data-words>ขบวนออกช่วงเช้า</h2>
<p class="lbl" style="${at(8, 5, 92)}" data-animate>สถานีกลาง · วันทำการ · ตั้งแต่ 1 มีนาคม 2570</p>
<table class="tt" style="left:${col(1)}px;top:160px;width:${span(12)}px" data-animate>
<colgroup><col style="width:${col(3) - col(1)}px"><col style="width:${col(8) - col(3)}px"><col style="width:${col(10) - col(8)}px"><col></colgroup>
<thead><tr><th>ออก</th><th>ปลายทาง · ขบวน</th><th>ชานชาลา</th><th>สถานะ</th></tr></thead>
<tbody>${deps.map(([t, n, d, p, st]) => `<tr><td class="t">${t}</td><td>${d}<small>${n}</small></td><td class="pf">${p}</td><td${st.startsWith("ช้า") ? ' class="late"' : ""}>${st}</td></tr>`).join("")}</tbody></table>`),

    s(5, "red", "ขบวนกลางคืน", `
<svg class="d art tilt" viewBox="0 0 1280 656" aria-hidden="true"><rect width="1280" height="656" fill="${R}"/><g transform="translate(700 300) rotate(-30)" font-family="Space Grotesk" font-weight="700" fill="#fff">
<text x="-260" y="-130" font-size="150" letter-spacing="-4">NIGHT LINE</text>
<text x="-260" y="20" font-size="150" fill="${K}" letter-spacing="-4">05:40</text><text x="-260" y="170" font-size="150" letter-spacing="-4">→ 23:40</text>
<text x="100" y="296" font-size="72" fill="${K}" letter-spacing="-2">+18 / DAY</text>
<rect x="-260" y="210" width="1100" height="14" fill="#fff"/></g></svg>
<h2 style="${at(1, 5, 420)};font-size:46px" class="wt" data-words>ขบวนแรก 05:40<br>ขบวนสุดท้าย 23:40</h2>
<p class="wt" style="${at(1, 4, 560)}" data-animate>เริ่ม 1 มีนาคม 2570 เพิ่มเที่ยวกลางคืน 18 เที่ยวต่อวัน</p>`),

    s(6, "", "ผู้โดยสาร", `
<svg class="d art" style="left:0;top:0;width:1280px;height:656px" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMax meet" role="img" aria-label="ผู้โดยสารรายเดือน ปี 2569 หน่วยพันเที่ยวคน ${months.map((m, i) => `${m} ${riders[i]}`).join(" ")}">
<g font-family="Space Grotesk" aria-hidden="true">${bars}</g><path d="M40 ${BASE}h1200" stroke="${K}" stroke-width="2"/></svg>
<h2 style="${at(1, 5, 60)}" data-words>ผู้โดยสารรายเดือน</h2>
<p style="${at(1, 4, 132)}" data-animate>ปี 2569 รวม ${(total / 1000).toFixed(2)} ล้านเที่ยวคน หน่วยในกราฟเป็นพันเที่ยว</p>
<p class="lbl rule" style="${at(10, 3, 70)}" data-animate>ธันวาคมสูงสุด ${riders[11]} พันเที่ยว จากช่วงปีใหม่</p>`),

    s(7, "", "สี่งานหลัก", `
<h2 style="${at(1, 5, 60)}" data-words>สี่งานหลัก<br>ของปี 2570</h2>
${[["01", "ขบวนกลางคืน", "18 เที่ยวต่อวัน ระหว่างสถานีกลางกับลำปาง"], ["02", "ป้ายใหม่ 42 สถานี", "ติดตั้งครบภายในเดือนมิถุนายน"], ["03", "ตั๋วเดียวสามสาย", "ต่อขบวนได้ภายใน 90 นาทีโดยไม่ซื้อตั๋วใหม่"], ["04", "ตรงเวลา 97%", "เป้าหมายใหม่ เพิ่มจาก 96% ในปี 2569"]]
    .map(([n, h, p], i) => `<div class="st" style="${at(1 + i * 3, 3, 470 - i * 130)}" data-animate><b>${n}</b><h3>${h}</h3><p>${p}</p></div>`).join("")}`),

    s(8, "red", "ติดต่อ", `
<div class="info" style="${at(1, 5, 280)}" data-animate>
<h2>ขอความเห็นชอบ<br>ภายใน 31 มกราคม</h2>
<dl><dt>ฝ่าย</dt><dd>วางแผนเดินรถ NORD</dd><dt>ผู้นำเสนอ</dt><dd>คุณกานต์ ศรีสวัสดิ์</dd><dt>อีเมล</dt><dd class="g">planning@nord.example</dd><dt>โทร</dt><dd class="g">02 000 4570</dd></dl></div>`),
  ].join("\n"),
};
