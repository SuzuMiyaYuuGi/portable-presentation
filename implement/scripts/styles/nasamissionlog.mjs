// NASA Mission Log: a printed flight-plan document. A GET (ground elapsed time) ruler runs down the left edge of every page
// and the facts hang from its ticks. Running head on top, revision box, technical drawings in navy line and signal red.
import { shellCss, slide } from "./_shell.mjs";
const id = "nasamissionlog", S = `[data-style="${id}"]`;
const RD = "#c42b2b", NV = "#1d3557", OR = "#f4a261", PP = "#ffffff", BG = "#f2f4f6", MU = "#4a5a6e", LN = "#c9d2dc";
const N = 8;
const s = (n, section, ruler, body) => slide({ cls: "nm", brand: "RED PLANET LOG · ตัวอย่าง", section, kicker: `แผนการบิน วายุแดง-1 · หน้า ${n}-${N} · ฉบับ C`, foot: "เอกสารฝึกอบรม · ภารกิจสมมติ", n, total: N }, ruler + body, n === 1);
// GET ruler: labels are hh:mm strings at y positions; minor ticks every 20px
const ruler = (labels) => `<svg class="d nm-rl" viewBox="0 0 96 670" aria-hidden="true"><rect width="96" height="670" fill="${NV}"/><path d="M92 0V670" stroke="${RD}" stroke-width="4"/><path d="${Array.from({ length: 34 }, (_, i) => `M${i % 5 ? 78 : 64} ${i * 20}H90`).join("")}" stroke="#9fb3cc" stroke-width="1.5"/>${labels.map(([y, t]) => `<path d="M48 ${y}H92" stroke="${OR}" stroke-width="3"/><text x="10" y="${y - 6}" fill="#fff" font-family="Saira Condensed,sans-serif" font-size="15" font-weight="600">${t}</text>`).join("")}<text x="10" y="660" fill="#9fb3cc" font-family="Saira Condensed,sans-serif" font-size="13" font-weight="600">GET h:m</text></svg>`;
const tick = (y, w) => `<i class="nm-tk" aria-hidden="true" style="top:${y}px;width:${w}px"></i>`;

// mission patch
const P = 210;
const patch = `<svg class="d nm-patch" viewBox="-220 -220 440 440" role="img" aria-label="ตราภารกิจวายุแดง-1 ดาวอังคาร วิถีจากโลก และดาวสามดวงแทนลูกเรือสามคน">
<defs><path id="nmTop" d="M-168 0A168 168 0 0 1 168 0"/><path id="nmBot" d="M-178 0A178 178 0 0 0 178 0"/><clipPath id="nmIn"><circle r="148"/></clipPath></defs>
<circle r="${P}" fill="${NV}"/><circle r="${P - 6}" fill="none" stroke="${OR}" stroke-width="3"/><circle r="150" fill="#0f2240"/>
<g clip-path="url(#nmIn)">${Array.from({ length: 22 }, (_, i) => `<circle cx="${((i * 97) % 300) - 150}" cy="${((i * 61) % 300) - 150}" r="${i % 6 ? 1.2 : 2.2}" fill="#fff" opacity=".7"/>`).join("")}
<circle cx="40" cy="70" r="120" fill="${RD}"/><path d="M-60 40c40 10 70-20 120-6s70 30 90 20M-40 110c30-14 80 10 130-4" stroke="#8f1d1d" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="96" cy="20" r="16" fill="#a52424"/><circle cx="10" cy="140" r="10" fill="#a52424"/>
<circle cx="-110" cy="-90" r="22" fill="#4f8fd6"/><path d="M-90 -80C-30 -60 0 -40 18 -18" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/><path d="M18 -18l-14 -2 8 -10z" fill="#fff"/></g>
${[-34, 0, 34].map((x) => `<path transform="translate(${x} -112) scale(.9)" d="M0-13 3.8-4.2 13-4 5.8 2 8.2 11.6 0 6 -8.2 11.6 -5.8 2 -13 -4 -3.8 -4.2z" fill="${OR}"/>`).join("")}
<text font-family="Saira Condensed,sans-serif" font-weight="700" font-size="30" letter-spacing="4" fill="#fff"><textPath href="#nmTop" startOffset="50%" text-anchor="middle">VAYU DAENG · 1</textPath></text>
<text font-family="Saira Condensed,sans-serif" font-weight="600" font-size="22" letter-spacing="3" fill="${OR}" dominant-baseline="hanging"><textPath href="#nmBot" startOffset="50%" text-anchor="middle">PAKIN · PREEYA · THAM</textPath></text></svg>`;

// rocket cutaway, 3 stages; y in the 640 tall viewBox
const rocket = `<svg class="d nm-rk" viewBox="0 0 200 640" role="img" aria-label="ภาพตัดจรวดฟ้าคราม สามขั้น ยานลูกเรืออยู่บนสุด">
<g stroke="${NV}" stroke-width="2.5" fill="${PP}">
<path d="M100 6C126 40 136 70 136 100V150H64V100C64 70 74 40 100 6Z"/><rect x="64" y="150" width="72" height="96"/><rect x="56" y="246" width="88" height="150"/><rect x="48" y="396" width="104" height="200"/>
<path d="M48 596l-22 36h56l-10-36M152 596l22 36h-56l10-36" fill="${NV}"/><path d="M70 600l-8 30h22l-4-30M130 600l8 30h-22l4-30" fill="${NV}"/></g>

<path d="M82 96h36v40H82z" fill="${OR}" stroke="${NV}" stroke-width="2"/><path d="M90 100l10-14 10 14" fill="none" stroke="${NV}" stroke-width="2"/>
<ellipse cx="100" cy="178" rx="28" ry="10" fill="#dbe6f3" stroke="${NV}"/><rect x="72" y="178" width="56" height="48" fill="#dbe6f3"/><ellipse cx="100" cy="226" rx="28" ry="10" fill="#dbe6f3" stroke="${NV}"/>
${[[262, 60, "#dbe6f3"], [330, 52, "#f6d5c2"], [414, 80, "#dbe6f3"], [500, 80, "#f6d5c2"]].map(([y, h, c]) => `<rect x="${y > 400 ? 60 : 68}" y="${y}" width="${y > 400 ? 80 : 64}" height="${h}" rx="10" fill="${c}" stroke="${NV}" stroke-width="1.5"/>`).join("")}
<path d="M64 150H136M56 246H144M48 396H152" stroke="${RD}" stroke-width="4" stroke-dasharray="6 4"/>
<rect x="64" y="40" width="8" height="40" fill="${RD}" transform="rotate(-12 68 60)"/></svg>`;

// one sol of the flight plan, GET 4,680 to 4,704; bars in hours from 0 (top) to 24
const PH = 24, top3 = 120, hpx = 22;
const crew = [["ภาคิน", [[0, 6.5, "sl"], [6.5, 7.5, "ml"], [8, 13, "ev"], [13.5, 14.5, "ml"], [15, 19, "wk"], [19.5, 24, "sl"]]], ["ปรียา", [[0, 6.5, "sl"], [6.5, 7.5, "ml"], [8, 13, "ev"], [13.5, 14.5, "ml"], [15, 18, "wk"], [19.5, 24, "sl"]]], ["ธาม", [[0, 5, "wk"], [5, 7.5, "ml"], [8, 13, "wk"], [13.5, 14.5, "ml"], [15, 20, "wk"], [20.5, 24, "sl"]]]];
const day = [[0, 6.2, "nt"], [6.2, 18.6, "dy"], [18.6, 24, "nt"]];
const col = (x, w, bars) => bars.map(([a, b, k]) => `<div class="nm-bar ${k}" aria-hidden="true" style="left:${x}px;top:${top3 + a * hpx}px;width:${w}px;height:${(b - a) * hpx - 2}px"></div>`).join("");

// contour map: three hills as wobbly rings, deterministic
const ring = (cx, cy, r, k) => { let d = ""; for (let i = 0; i <= 30; i++) { const t = (i / 30) * Math.PI * 2; const rr = r * (1 + 0.12 * Math.sin(3 * t + k) + 0.06 * Math.cos(5 * t + k * 2)); d += `${i ? "L" : "M"}${(cx + Math.cos(t) * rr * 1.25).toFixed(1)} ${(cy + Math.sin(t) * rr).toFixed(1)}`; } return d + "Z"; };
const hills = [[230, 170, 5], [640, 120, 4], [560, 430, 6]];
const sites = [["A", 300, 330], ["B", 420, 250], ["C", 560, 220], ["D", 700, 300], ["E", 610, 380]];

// descent stages along altitude; altitude km to y
const ay = (km) => 580 - (km / 12) * 520;
const capsule = (x, y, chute) => `<g transform="translate(${x} ${y})">${chute === 2 ? `<path d="M-46 -96a46 30 0 0 1 92 0z" fill="${RD}"/><path d="M-46 -96L-10 -8M46 -96L10 -8M0 -126V-8" stroke="${NV}" stroke-width="1.5"/>` : chute === 1 ? `<path d="M-14 -70a14 10 0 0 1 28 0z" fill="${OR}"/><path d="M-14 -70L-6 -8M14 -70L6 -8" stroke="${NV}" stroke-width="1.5"/>` : ""}<path d="M-18 0L-10 -14H10L18 0Z" fill="${NV}"/><path d="M-20 0a20 6 0 0 0 40 0z" fill="#8f3b1b"/></g>`;

const bags = [["VD1-001", "A", "4,690:12", 212, "บะซอลต์เนื้อละเอียด"], ["VD1-002", "A", "4,690:40", 88, "ดินผิวหน้า 0–5 ซม."], ["VD1-003", "B", "4,691:55", 304, "หินกรวดมน มีชั้นเคลือบ"], ["VD1-004", "B", "4,692:10", 47, "ฝุ่นสีส้มในรอยแตก"], ["VD1-005", "C", "4,693:30", 156, "หินชั้นจากผนังหลุม"], ["VD1-006", "C", "4,693:52", 61, "แกนเจาะ 30 ซม. ท่อที่ 1"], ["VD1-007", "D", "4,712:20", 275, "หินสีเข้มมีฟองอากาศ"], ["VD1-008", "E", "4,713:05", 132, "ตะกอนชั้นบาง"], ["VD1-009", "E", "4,713:40", 64, "แกนเจาะ 30 ซม. ท่อที่ 2"]];
const total = bags.reduce((a, b) => a + b[3], 0);

export default {
  id, name: "NASA Mission Log", category: "science", register: "education", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@400;600;700&family=Sarabun:wght@400;600;700&display=swap",
  icons: [["rocket-launch", "regular"]],
  routing: {
    useWhen: "สอนวิทยาศาสตร์อวกาศ เล่าภารกิจ สำรวจภาคสนาม แผนปฏิบัติงานที่ต้องเรียงตามเวลา บันทึกตัวอย่างและเช็กลิสต์",
    fonts: "Saira Condensed EN · Sarabun TH",
    grammar: "เอกสารแผนการบินพิมพ์บนกระดาษ ไม้บรรทัดเวลา GET ด้านซ้ายทุกหน้า ข้อมูลแขวนจากขีดเวลา ภาพตัดจรวด แผนที่เส้นชั้นความสูง การ์ดเช็กลิสต์ข้อมือ ตราภารกิจ",
    avoid: "โลโก้หน่วยงานอวกาศจริง ภาพถ่ายจริงของนักบิน พื้นมืดเรืองแสง และการ์ดมน",
  },
  css: shellCss(id, { a1: RD, a2: NV, a3: OR, bg0: PP, bg1: BG, ink: NV, muted: MU, line: LN, soft: "#dde4eb" },
    { display: '"Saira Condensed","Sarabun",sans-serif', stage: 676, sans: '"Sarabun",sans-serif' }) + String.raw`
html${S}${S} .header{left:120px;top:0;width:1140px;height:44px;padding:0;border-bottom:3px double ${NV};display:flex;justify-content:space-between;align-items:center}
${S} .header .brand{gap:10px}
${S} .header .mark{width:28px;height:28px;border-radius:0;background:${RD};color:#fff}
${S} .brand-text{display:flex;gap:14px;align-items:baseline}
${S} .brand-text strong{font:700 16px/1.3 "Saira Condensed","Sarabun",sans-serif;letter-spacing:.06em}
${S} .brand-text span{font-size:14px}
${S} .header .kicker{font:600 14px/1.3 "Sarabun",sans-serif;color:${MU};border:1.5px solid ${NV};padding:2px 10px}
html${S}${S} .footer{right:20px}
${S} h1{font:700 64px/1.34 "Sarabun",sans-serif}
${S} h2{font:700 36px/1.34 "Sarabun",sans-serif}
${S} h3{font:700 19px/1.4 "Sarabun",sans-serif}
${S} p{font-size:17px}
${S} .en{font:700 15px/1.3 "Saira Condensed","Sarabun",sans-serif;letter-spacing:.12em;color:${RD}}
${S} .get{font:600 16px/1.3 "Saira Condensed","Sarabun",sans-serif;color:${RD};letter-spacing:.04em}
${S} .nm-rl{left:0;top:0;width:96px;height:670px}
${S} .nm-tk{height:0;border-top:1.5px dashed ${OR};left:96px}
@keyframes nmType{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:nmType}

/* 1 */ ${S} .nm-patch{left:150px;top:84px;width:440px;height:440px}
${S} .nm-band{left:640px;width:640px;padding:10px 40px 10px 30px}
${S} .nm-band.r{background:${RD};color:#fff}${S} .nm-band.n{background:${NV};color:#fff}${S} .nm-band.o{background:${OR};color:${NV}}
/* 2 */ ${S} .nm-rk{left:470px;top:56px;width:200px;height:600px}
${S} .nm-pl{width:420px;padding-top:6px;border-top:2px solid ${NV}}${S} .nm-pl p{font-size:16px}
/* 3 */ ${S} .nm-bar{border-radius:0}${S} .nm-bar.sl{background:${NV}}${S} .nm-bar.ml{background:${OR}}${S} .nm-bar.ev{background:${RD}}${S} .nm-bar.wk{background:#c9d6e6}${S} .nm-bar.dy{background:#fbe3c9}${S} .nm-bar.nt{background:#3a4e6b}
${S} .nm-ch{width:150px;text-align:center;font:700 18px/1.4 "Sarabun",sans-serif}
${S} .nm-key{list-style:none;margin:0;padding:0}${S} .nm-key li{display:flex;gap:10px;align-items:center;padding:5px 0;font-size:16px}${S} .nm-key i{width:20px;height:20px}
/* 4 */ ${S} .nm-cuff{left:620px;top:70px;width:520px}
${S} .nm-cuff .flip-front,${S} .nm-cuff .flip-back{background:${PP};border:2px solid ${NV};border-top:18px solid ${RD};padding:46px 30px 24px;position:relative;box-shadow:8px 8px 0 #dde4eb}
${S} .nm-cuff .flip-back{border-top-color:${NV}}
${S} .nm-cuff ol{list-style:none;margin:10px 0 0;padding:0}
${S} .nm-cuff li{display:grid;grid-template-columns:28px 1fr 74px;gap:10px;padding:8px 0;border-bottom:1px solid ${LN};font-size:16px;align-items:start}
${S} .nm-cuff li::before{content:"";width:18px;height:18px;border:2px solid ${NV};margin-top:4px}
${S} .nm-cuff li b{font:600 15px/1.6 "Saira Condensed","Sarabun",sans-serif;color:${RD};text-align:right}
${S} .nm-ring{left:0;width:46px;height:46px;border-radius:50%;border:7px solid #8c99aa;background:none}
@media print{${S} .nm-cuff li{padding:2px 0;font-size:14px}${S} .nm-cuff .flip-front,${S} .nm-cuff .flip-back{padding:12px 24px 8px}}
/* 5 */ ${S} .nm-map{left:120px;top:60px;width:860px;height:600px}
${S} .nm-site{width:250px;list-style:none;margin:0;padding:0}${S} .nm-site li{display:grid;grid-template-columns:30px 1fr;gap:8px;padding:7px 0;border-bottom:1px solid ${LN};font-size:16px}${S} .nm-site b{font:700 18px/1.5 "Saira Condensed","Sarabun",sans-serif;color:${RD}}
/* 6 */ ${S} .nm-tbl{left:130px;top:150px;width:1120px;border-collapse:collapse;font-size:16px}
${S} .nm-tbl th{font:700 15px/1.3 "Saira Condensed","Sarabun",sans-serif;letter-spacing:.08em;text-align:left;padding:8px 10px;background:${NV};color:#fff}
${S} .nm-tbl td{padding:9px 10px;border-bottom:1px solid ${LN}}${S} .nm-tbl td.n{font:600 17px/1.3 "Saira Condensed","Sarabun",sans-serif;text-align:right}
${S} .nm-tbl td:first-child{font:700 17px/1.3 "Saira Condensed","Sarabun",sans-serif;color:${RD}}
${S} .nm-tbl tfoot td{border-top:2px solid ${NV};font-weight:700}
/* 7 */ ${S} .nm-ds{left:300px;top:40px;width:900px;height:620px}
${S} .nm-ev{width:260px}${S} .nm-ev p{font-size:16px}
/* 8 */ ${S} .nm-stamp{left:640px;top:150px;width:420px;height:420px}

@media(max-width:720px){
  ${S} .nm-rl,${S} .nm-sc,${S} .nm-tk,${S} .nm-ring,${S} .nm-bar,${S} .nm-ch{display:none}
  html${S}${S}${S} .header{border:0;flex-wrap:wrap;gap:6px}
  ${S} h1{font-size:42px}${S} h2{font-size:28px}
  ${S} .nm-patch{height:300px;padding:0!important}
  ${S} .nm-band{margin:0 22px 4px}
  ${S} .nm-rk{height:340px;padding:0!important}
  ${S} .nm-pl{margin:0 22px 12px;padding:8px 0 0!important}
  ${S} .nm-cuff{margin:0 22px;padding:0!important}${S} .nm-cuff li{grid-template-columns:26px 1fr}${S} .nm-cuff li b{grid-column:2;text-align:left}
  ${S} .nm-map{height:300px;padding:0!important}
  ${S} .content>.nm-tbl{display:block;overflow-x:auto}${S} .nm-tbl td{white-space:nowrap}
  ${S} .nm-ds{height:360px;padding:0!important}
  ${S} .nm-stamp{height:280px;padding:0!important;order:-1}
}
`,
  slides: [
    s(1, "ปกแผนการบิน", ruler([[60, "000:00"]]), `
${tick(60, 50)}
${patch}
<div class="nm-band r" style="top:84px" data-animate><div class="en" style="color:#fff">FLIGHT PLAN · REV C</div><h1 data-words>วายุแดง-1</h1></div>
<div class="nm-band n" style="top:238px" data-animate><p style="font-size:20px;font-weight:600">ภารกิจลงจอดดาวอังคารพร้อมลูกเรือสามคน</p></div>
<div class="nm-band o" style="top:302px" data-animate><p>ปล่อย 5 มกราคม 2569 · ลงจอด 18 กรกฎาคม 2569 · กลับถึงโลก 24 สิงหาคม 2570</p></div>
<div style="left:670px;top:420px;width:560px" data-animate><div class="en">CREW</div><p style="font-size:18px;line-height:1.8">ผบ.ภาคิน ผู้บังคับการ · ปรียา นักบิน · ดร.ธาม นักธรณีวิทยา</p></div>
<p style="left:150px;top:560px;width:440px;color:${MU}" data-animate>เอกสารนี้ใช้ในชั้นเรียนฝึกวางแผนภารกิจ ทุกเวลาอ้างอิง GET นับจากวินาทีที่จรวดออกจากฐาน</p>`),

    s(2, "จรวดฟ้าคราม", ruler([[96, "000:00"], [201, "000:03"], [431, "000:08"], [580, "000:12"]]), `
<h2 style="left:130px;top:256px;width:320px" data-words>จรวดฟ้าคราม<br>สามขั้น สูง 71 เมตร</h2>
${tick(96, 640)}${tick(201, 640)}${tick(431, 640)}${tick(580, 640)}
${[[96, "000:00:00", "ยกตัวจากฐาน", "หอหนีภัยบนยอดดึงยานลูกเรือออกได้ใน 3 วินาที"], [201, "000:02:34", "ขั้นที่ 1 แยกตัว", "เครื่องยนต์ 5 ตัว ทำงาน 154 วินาที"], [431, "000:08:10", "ขั้นที่ 2 แยกตัว", "ความสูง 180 กิโลเมตร ความเร็ว 7.4 กม./วินาที"], [580, "000:11:48", "ขั้นที่ 3 ดับเครื่อง", "เข้าวงโคจรจอด 200 กม. รอจุดเครื่องไปดาวอังคาร"]].map(([y, g, h, t]) => `<div class="nm-pl" style="left:740px;top:${y - 2}px;border:0" data-animate><span class="get">GET ${g}</span><h3>${h}</h3><p>${t}</p></div>`).join("")}
${rocket}`),

    s(3, "แผนวันโซล 2", ruler([[top3, "4,680"], [top3 + 6 * hpx, "4,686"], [top3 + 12 * hpx, "4,692"], [top3 + 18 * hpx, "4,698"], [top3 + 24 * hpx, "4,704"]]), `
<h2 style="left:130px;top:54px;width:700px;font-size:28px" data-words>โซลที่ 2 บนดาวอังคาร ใครทำอะไร</h2>
${[["แสง", day], ...crew].map(([nm, bars], k) => `<div class="nm-ch" aria-hidden="true" style="left:${150 + k * 170}px;top:${top3 - 2}px;transform:translateY(-100%)">${nm}</div>${col(150 + k * 170, 150, bars)}`).join("")}
<div style="left:850px;top:120px;width:380px" data-animate><span class="get">GET 4,688:00 – 4,693:00</span><h3 style="font-size:24px">ออกนอกยานครั้งแรก 5 ชั่วโมง</h3><p>ภาคินและปรียาออกไปจุด A B C ส่วนธามเฝ้ากล้องและวิเคราะห์ตัวอย่างในยาน</p></div>
<ul class="nm-key" style="left:850px;top:370px;width:380px" data-animate><li><i style="background:${RD}"></i>ออกนอกยาน</li><li><i style="background:#c9d6e6"></i>งานในยาน</li><li><i style="background:${OR}"></i>มื้ออาหาร</li><li><i style="background:${NV}"></i>นอน</li><li><i style="background:#fbe3c9;outline:1px solid ${LN}"></i>กลางวันบนดาวอังคาร</li></ul>
<p style="left:850px;top:580px;width:380px;color:${MU};font-size:15px" data-animate>หนึ่งโซลยาว 24 ชั่วโมง 39 นาที ตารางนี้ปัดเป็น 24 ชั่วโมง</p>`),

    s(4, "การ์ดข้อมือ", ruler([[200, "4,688:00"], [500, "4,688:40"]]), `
${tick(200, 380)}${tick(500, 380)}
<h2 style="left:130px;top:70px;width:440px" data-words>การ์ดเช็กลิสต์ ติดข้อมือซ้าย</h2>
<p style="left:130px;top:230px;width:420px" data-animate>ทุกขั้นตอนก่อนเปิดประตูยานอยู่บนการ์ดใบเดียว อ่านได้แม้สวมถุงมือ กดการ์ดเพื่อพลิกดูด้านกรณีฉุกเฉิน</p>
<div style="left:130px;top:420px;width:420px" data-animate><span class="get">GET 4,688:40</span><h3>ประตูเปิด ภาคินออกก่อน ปรียาตามใน 4 นาที</h3></div>
<button class="flip nm-cuff" aria-label="การ์ดเช็กลิสต์ กดเพื่อพลิก" data-animate><div class="flip-front"><div class="en">EVA-1 · EGRESS · ด้านหน้า</div><ol>${[["ตรวจแรงดันชุด 4.3 psi", "00:00"], ["ต่อสายสื่อสาร ไฟหมวก กล้อง", "00:05"], ["ลดแรงดันห้องปรับอากาศ", "00:14"], ["ยืนยันกับยาน แจ้ง GO", "00:32"], ["เปิดประตู ออกทีละคน", "00:40"]].map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join("")}</ol></div><div class="flip-back"><div class="en">EVA-1 · ด้านหลัง · ฉุกเฉิน</div><ol>${[["ออกซิเจนต่ำกว่า 30%", "กลับยาน"], ["แรงดันชุดตก", "สลับถังสำรอง"], ["วิทยุขาดเกิน 5 นาที", "กลับจุดเริ่ม"], ["พายุฝุ่นเข้าใกล้", "กลับยาน"]].map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join("")}</ol></div></button>
${[150, 330].map((x) => `<i class="nm-ring" aria-hidden="true" style="left:${620 + x}px;top:46px"></i>`).join("")}`),

    s(5, "จุดลงจอด", ruler([[120, "4,650:20"], [420, "4,690:12"]]), `
<svg class="d nm-map" viewBox="0 0 860 600" role="img" aria-label="แผนที่เส้นชั้นความสูงรอบจุดลงจอด วงรีลงจอด และเส้นทางเดินผ่านจุดเก็บตัวอย่าง A ถึง E">
<rect width="860" height="600" fill="#fbf7f1"/>
${hills.map(([x, y, n], h) => Array.from({ length: n }, (_, k) => `<path d="${ring(x, y, 24 + k * 26, h * 2 + k * 0.7)}" fill="none" stroke="${k === n - 1 ? "#b07a52" : "#d4a37f"}" stroke-width="${k % 2 ? 1 : 1.8}"/>`).join("")).join("")}
<circle cx="420" cy="330" r="46" fill="none" stroke="${NV}" stroke-width="2"/><circle cx="420" cy="330" r="34" fill="#efe3d4" stroke="${NV}" stroke-dasharray="3 3"/>
<ellipse cx="330" cy="360" rx="150" ry="58" fill="${RD}" fill-opacity=".08" stroke="${RD}" stroke-width="2" stroke-dasharray="9 6"/>
<path d="M300 362${sites.map(([, x, y]) => `L${x} ${y}`).join("")}L300 362" fill="none" stroke="${NV}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
<path d="M288 350l24 24M312 350l-24 24" stroke="${RD}" stroke-width="5"/>
${sites.map(([k, x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${NV}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="18" fill="#fff">${k}</text>`).join("")}
<g transform="translate(790 70)"><path d="M0 -36L9 0L0 36L-9 0Z" fill="${NV}"/><path d="M0 -36L9 0H-9Z" fill="${RD}"/></g>
<path d="M40 560H200" stroke="${NV}" stroke-width="4"/><path d="M40 552V568M120 556V564M200 552V568" stroke="${NV}" stroke-width="2"/></svg>
<span class="get nm-sc" style="left:160px;top:596px;width:200px" aria-hidden="true">0 · 1 · 2 กม.</span>
<h2 style="left:1000px;top:60px;width:250px;font-size:30px;line-height:1.55" data-words>จุดลงจอด<br>ที่ราบเชิงเขา</h2>
<ol class="nm-site" style="left:1000px;top:200px" data-animate>${[["A", "ขอบวงรี 600 ม."], ["B", "ปากหลุมอุกกาบาต"], ["C", "ผนังหลุม ชั้นหิน"], ["D", "เชิงเขาด้านเหนือ"], ["E", "ร่องน้ำเก่า"]].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("")}</ol>
<p style="left:1000px;top:480px;width:250px;font-size:15px;color:${MU}" data-animate>× คือจุดลงจอดจริง ห่างจากกลางวงรี 240 เมตร</p>`),

    s(6, "บันทึกตัวอย่าง", ruler([[180, "4,690:12"], [380, "4,693:52"], [580, "4,713:40"]]), `
<h2 style="left:130px;top:56px;width:800px" data-words>ถุงตัวอย่าง 9 ใบ จากออกนอกยานสองครั้ง</h2>
<p class="get" style="left:930px;top:76px;width:320px;text-align:right" data-animate>รวม ${total.toLocaleString("en-US")} กรัม · ขีดจำกัด 1,500 กรัม</p>
<table class="nm-tbl" data-animate><thead><tr><th>ถุง</th><th>จุด</th><th>GET</th><th>มวล (ก.)</th><th>ลักษณะ</th><th>เก็บที่</th></tr></thead><tbody>${bags.map(([a, b, c, d, e], k) => `<tr><td>${a}</td><td>${b}</td><td class="n" style="text-align:left">${c}</td><td class="n">${d}</td><td>${e}</td><td>${k % 3 === 1 ? "กล่องเย็น −20°C" : "กล่องสุญญากาศ"}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="3">รวม 9 ถุง</td><td class="n">${total.toLocaleString("en-US")}</td><td colspan="2">ลงนาม ดร.ธาม · ตรวจ ผบ.ภาคิน</td></tr></tfoot></table>`),

    s(7, "ร่มชูชีพ", ruler([[100, "14,309:30"], [300, "14,309:34"], [500, "14,309:39"], [600, "14,309:41"]]), `
<svg class="d nm-ds" viewBox="0 0 900 620" role="img" aria-label="ลำดับการลงสู่ทะเล ร่มนำที่ 7.6 กิโลเมตร ร่มหลักที่ 3 กิโลเมตร แตะน้ำความเร็ว 8 เมตรต่อวินาที">
${[0, 2, 4, 6, 8, 10, 12].map((k) => `<path d="M60 ${ay(k)}H820" stroke="${LN}" stroke-dasharray="3 6"/><text x="830" y="${ay(k) + 5}" font-family="Saira Condensed,Sarabun,sans-serif" font-weight="600" font-size="16" fill="${MU}">${k} กม.</text>`).join("")}
<path d="M90 ${ay(12)}C200 ${ay(9)} 300 ${ay(7.6)} 380 ${ay(5.5)}S560 ${ay(1.5)} 700 ${ay(0)}" fill="none" stroke="${NV}" stroke-width="2" stroke-dasharray="8 6"/>
<path d="M600 ${ay(0) + 4}q25-12 50 0t50 0t50 0t50 0" fill="none" stroke="#4f8fd6" stroke-width="4"/>
${capsule(90, ay(12), 0)}${capsule(290, ay(7.6), 1)}${capsule(470, ay(3.0), 2)}${capsule(700, ay(0), 2)}</svg>
<h2 style="left:130px;top:470px;width:300px;font-size:30px" data-words>11 นาทีสุดท้าย ก่อนแตะทะเล</h2>
<div class="nm-ev" style="left:130px;top:90px;width:230px" data-animate><span class="get">GET 14,309:30</span><p>เข้าชั้นบรรยากาศ ความเร็ว 11 กม./วินาที</p></div>
<div class="nm-ev" style="left:640px;top:226px" data-animate><span class="get">GET 14,309:34 · 7.6 กม.</span><p>ร่มนำสองชุดกาง ลดความเร็วเหลือ 90 ม./วินาที</p></div>
<div class="nm-ev" style="left:840px;top:404px" data-animate><span class="get">GET 14,309:39 · 3.0 กม.</span><p>ร่มหลักสามชุดกาง ลงช้า 8 ม./วินาที</p></div>`),

    s(8, "ปิดภารกิจ", ruler([[300, "14,309:41"]]), `
${tick(300, 420)}
<div style="left:130px;top:240px;width:440px" data-animate><span class="get">GET 14,309:41 · 24 สิงหาคม 2570</span></div>
<h2 style="left:130px;top:272px;width:480px;font-size:44px" data-words>แตะน้ำ ลูกเรือครบสามคน</h2>
<p style="left:130px;top:420px;width:440px;color:${MU}" data-animate>596 วัน ระยะทางรวม 1,040 ล้านกิโลเมตร ตัวอย่าง ${total.toLocaleString("en-US")} กรัม ส่งต่อห้องปฏิบัติการภายใน 48 ชั่วโมง</p>
<svg class="d nm-stamp" viewBox="-210 -210 420 420" role="img" aria-label="ตราประทับ SPLASHDOWN 24.08.2570"><g transform="rotate(-8)" fill="none" stroke="${RD}"><circle r="196" stroke-width="10"/><circle r="168" stroke-width="3"/><circle r="96" stroke-width="3"/><path d="M-200 -40H200M-200 40H200" stroke-width="0"/></g>
<g transform="rotate(-8)"><rect x="-210" y="-42" width="420" height="84" fill="${RD}"/><text y="18" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="56" letter-spacing="6" fill="#fff">SPLASHDOWN</text><text y="-112" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="34" letter-spacing="4" fill="${RD}">VAYU DAENG-1</text><text y="140" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="34" letter-spacing="4" fill="${RD}">24.08.2570</text></g></svg>`),
  ].join("\n"),
};
