// Art Deco Noir: a theatre programme in mirror symmetry. Every slide hangs on the centre axis,
// a stepped fan crowns it, and the brand stands at the base like a plinth. Rays, towers and arches are drawn from the data.
import { shellCss, slide } from "./_shell.mjs";
const id = "artdeco", S = `[data-style="${id}"]`;
const G = "#d4af37", C = "#f5e6c8", K = "#17131f", P = "#241b35", Q = "#3a2b4d", D = "#0e0b14";
const N = 8, CX = 640;
const r1 = (v) => Math.round(v * 10) / 10;
const rad = (a) => (a * Math.PI) / 180;

// stepped fan that crowns every slide
const fan = (() => {
  let d = "";
  for (let i = 0; i <= 12; i++) { const a = rad(180 - i * 15); d += `M100 76L${r1(100 + 70 * Math.cos(a))} ${r1(76 - 70 * Math.sin(a))}`; }
  return `<svg class="d ad-fan" viewBox="0 0 200 80" aria-hidden="true"><path d="M30 76a70 70 0 0 1 140 0" fill="${P}"/><path d="${d}" stroke="${G}" stroke-width="1.4"/><path d="M48 76a52 52 0 0 1 104 0M66 76a34 34 0 0 1 68 0" fill="none" stroke="${G}" stroke-width="2"/><path d="M14 76h172M24 70h152" stroke="${G}" stroke-width="1.4"/></svg>`;
})();
const s = (n, section, body, cls = "") => slide({ cls: "ad " + cls, brand: "GILDED HOUR · ตัวอย่าง", section, foot: "โรงมหรสพจันทร์เพ็ญ · ข้อมูลสมมติ", n, total: N }, (cls.includes("nofan") ? "" : fan) + body, n === 1);

// stepped arch outline, k setbacks of s px
const arch = (w, top, bot, st, k) => {
  let d = `M${CX - w} ${bot}V${top + k * st}`;
  for (let i = 1; i <= k; i++) d += `H${CX - w + i * st}V${top + (k - i) * st}`;
  d += `H${CX + w - k * st}`;
  for (let i = k; i >= 1; i--) d += `V${top + (k - i + 1) * st}H${CX + w - (i - 1) * st}`;
  return d + `V${bot}Z`;
};
const portal = [[620, 30], [540, 70], [460, 112], [380, 156], [300, 200]].map(([w, t], i) =>
  `<path d="${arch(w, t, 700, 22, 3)}" fill="${i === 4 ? D : i % 2 ? Q : P}" stroke="${G}" stroke-width="${i === 4 ? 3 : 1.5}"/>`).join("");
const flutes = [0, 1, 2, 3].map((i) => { const x = 640 - 600 + i * 80 + 40; return `<path d="M${x} ${120 + i * 44}V656M${1280 - x} ${120 + i * 44}V656" stroke="${G}" stroke-opacity=".45" stroke-width="1"/>`; }).join("");
const keyRays = Array.from({ length: 9 }, (_, i) => { const a = rad(160 - i * 17.5); return `M640 196L${r1(640 + 120 * Math.cos(a))} ${r1(196 - 120 * Math.sin(a))}`; }).join("");

// marquee bulbs: a dotted stroke, round caps make the lamps
const bulbs = `<rect x="180" y="150" width="920" height="456" fill="none" stroke="${G}" stroke-width="8" stroke-linecap="round" stroke-dasharray="0 23"/>`;
const acts = [["18:30", "เปิดประตู · ค็อกเทลบนพรมแดง", "โถงกระจก ชั้น 1"], ["19:30", "องก์ 1 · วงสวิงสิบสองชิ้น", "เวทีใหญ่"], ["20:15", "องก์ 2 · ระบำพัดขนนก", "เวทีใหญ่"], ["20:45", "พักครึ่ง", "บาร์ชั้นลอย"], ["21:05", "องก์ 3 · ละครเพลง คืนที่ไฟไม่ดับ", "เวทีใหญ่"], ["22:00", "ลีลาศหลังม่าน", "ห้องบอลรูม ชั้น 4"]];

// skyline: seats booked for the five opening nights, capacity 1,200
const nights = [["ศ. 12 ก.พ.", 610], ["ส. 13 ก.พ.", 880], ["อา. 14 ก.พ. · กาล่า", 1200], ["จ. 15 ก.พ.", 940], ["อ. 16 ก.พ.", 650]];
const BASE = 584, HMAX = 290;
const towers = nights.map(([, v], i) => {
  const cx = CX + (i - 2) * 200, h = (v / 1200) * HMAX, w = 124, t = BASE - h;
  return `<path d="M${cx - w / 2} ${BASE}V${r1(t + h * 0.3)}H${cx - w / 2 + 14}V${r1(t + h * 0.14)}H${cx - w / 2 + 32}V${r1(t)}H${cx + w / 2 - 32}V${r1(t + h * 0.14)}H${cx + w / 2 - 14}V${r1(t + h * 0.3)}H${cx + w / 2}V${BASE}Z" fill="${i === 2 ? G : P}" stroke="${G}" stroke-width="1.5"/><path d="M${cx} ${r1(t)}V${r1(t - 34)}" stroke="${G}" stroke-width="3"/><rect x="${cx - 48}" y="${r1(t + h * 0.3 + 10)}" width="96" height="${r1(h * 0.7 - 22)}" fill="url(#adw${i === 2 ? 1 : 0})"/>`;
}).join("");
const towerLabels = nights.map(([d, v], i) => {
  const cx = CX + (i - 2) * 200, h = (v / 1200) * HMAX;
  return `<b class="ad-tv" style="left:${cx - 90}px;top:${Math.round(BASE - h - 34 - 54)}px">${v.toLocaleString("en-US")}</b><span class="ad-td" style="left:${cx - 90}px;top:${BASE + 14}px">${d}</span>`;
}).join("");

// sunburst: restoration budget 48 million baht, ray length follows the value
const budget = [["ซ่อมหน้าอาคาร", 5], ["เก้าอี้และพรม", 9], ["ปูนปั้นเพดาน", 14], ["เครื่องจักรเวที", 11], ["ระบบแสงเสียง", 6], ["ออร์แกนและเปียโน", 3]];
const SY = 640, R0 = 170, RK = 300 / 14;
const rays = budget.map(([, v], i) => {
  const a = rad(165 - i * 30), L = R0 + v * RK, ux = Math.cos(a), uy = -Math.sin(a), px = -uy, py = ux;
  const e = [CX + L * ux, SY + L * uy], b = 4, t = 15;
  return `<path d="M${r1(CX + R0 * ux + px * b)} ${r1(SY + R0 * uy + py * b)}L${r1(e[0] + px * t)} ${r1(e[1] + py * t)}L${r1(e[0] - px * t)} ${r1(e[1] - py * t)}L${r1(CX + R0 * ux - px * b)} ${r1(SY + R0 * uy - py * b)}Z" fill="${i === 2 ? G : C}" fill-opacity="${i === 2 ? 1 : 0.86}"/>`;
}).join("");
const thinRays = Array.from({ length: 37 }, (_, i) => { const a = rad(i * 5); return `M${r1(CX + 160 * Math.cos(a))} ${r1(SY - 160 * Math.sin(a))}L${r1(CX + 620 * Math.cos(a))} ${r1(SY - 620 * Math.sin(a))}`; }).join("");
const rayLabels = budget.map(([n, v], i) => {
  const a = rad(165 - i * 30), L = R0 + v * RK + 46 + 80 * Math.abs(Math.cos(a)), x = CX + L * Math.cos(a), y = SY - L * Math.sin(a);
  return `<div class="ad-rl" style="left:${Math.round(x - 85)}px;top:${Math.round(y - 34)}px"><b>${v} ล้าน</b><span>${n}</span></div>`;
}).join("");

// profile for the medallions, facing right; hair differs per person
const face = `M66 200C68 182 70 168 66 156C56 150 50 140 52 124C46 96 50 62 72 44C88 32 108 30 122 46L126 60C130 72 134 84 140 96L130 100C132 106 132 110 128 112C131 116 130 120 126 122C128 128 126 134 120 138C112 142 104 142 100 142C100 154 104 170 112 200Z`;
const hairA = `M50 132C40 104 42 64 66 42C86 24 116 24 128 44C116 44 102 50 96 62C92 76 96 92 92 108C88 122 76 132 62 138C58 136 54 134 50 132Z`;
const hairB = `M60 120C52 98 50 66 68 46C84 30 112 26 126 44C118 46 108 50 102 56C98 64 96 74 90 82C84 90 74 96 72 110Z`;
const medal = (cx, hair, flip) => {
  let ticks = "";
  for (let i = 0; i < 48; i++) { const a = rad(i * 7.5), r = i % 2 ? 182 : 194; ticks += `M${r1(cx + 170 * Math.cos(a))} ${r1(330 + 170 * Math.sin(a))}L${r1(cx + r * Math.cos(a))} ${r1(330 + r * Math.sin(a))}`; }
  return `<circle cx="${cx}" cy="330" r="160" fill="${P}" stroke="${G}" stroke-width="3"/><circle cx="${cx}" cy="330" r="146" fill="none" stroke="${G}" stroke-width="1"/><path d="${ticks}" stroke="${G}" stroke-width="2"/>
<g transform="translate(${cx} 330)${flip ? " scale(-1 1)" : ""} translate(-96 -128) scale(1.28)"><path d="${face}" fill="${C}"/><path d="${hair}" fill="${G}"/><path d="M60 70C70 60 80 58 92 62M56 92C66 84 76 82 88 86" stroke="${K}" stroke-width="2" fill="none" stroke-opacity=".5"/></g>`;
};

// elevator dial
const floors = [["B", "ห้องเก็บฉากและแต่งตัว"], ["1", "โถงกระจกและห้องขายบัตร"], ["2", "ชั้นลอยและบาร์"], ["3", "บัลโคนีชมการแสดง"], ["4", "ห้องบอลรูมหลังม่าน"]];
const DY = 576, DR = 300;
const dial = (() => {
  let t = "", n = "";
  for (let i = 0; i <= 60; i++) { const a = rad(180 - i * 3), r = i % 5 ? DR - 18 : DR - 34; t += `M${r1(CX + DR * Math.cos(a))} ${r1(DY - DR * Math.sin(a))}L${r1(CX + r * Math.cos(a))} ${r1(DY - r * Math.sin(a))}`; }
  floors.forEach(([f], i) => { const a = rad(162 - i * 36); n += `<text x="${r1(CX + (DR - 72) * Math.cos(a))}" y="${r1(DY - (DR - 72) * Math.sin(a) + 13)}">${f}</text>`; });
  const na = rad(18);
  return `<path d="M${CX - DR - 26} ${DY}A${DR + 26} ${DR + 26} 0 0 1 ${CX + DR + 26} ${DY}Z" fill="${P}" stroke="${G}" stroke-width="3"/><path d="M${CX - DR} ${DY}A${DR} ${DR} 0 0 1 ${CX + DR} ${DY}" fill="none" stroke="${G}" stroke-width="1.5"/><path d="${t}" stroke="${G}" stroke-width="2"/>
<g font-family="Bodoni Moda,serif" font-size="40" fill="${C}" text-anchor="middle">${n}</g>
<path d="M${CX} ${DY}L${r1(CX + (DR - 110) * Math.cos(na) - 8 * Math.sin(na))} ${r1(DY - (DR - 110) * Math.sin(na) - 8 * Math.cos(na))}L${r1(CX + (DR - 40) * Math.cos(na))} ${r1(DY - (DR - 40) * Math.sin(na))}L${r1(CX + (DR - 110) * Math.cos(na) + 8 * Math.sin(na))} ${r1(DY - (DR - 110) * Math.sin(na) + 8 * Math.cos(na))}Z" fill="${G}"/><circle cx="${CX}" cy="${DY}" r="70" fill="${K}" stroke="${G}" stroke-width="3"/><path d="${Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return `M${r1(CX + 18 * Math.cos(a))} ${r1(DY + 18 * Math.sin(a))}L${r1(CX + 54 * Math.cos(a))} ${r1(DY + 54 * Math.sin(a))}`; }).join("")}" stroke="${G}" stroke-width="2"/><circle cx="${CX}" cy="${DY}" r="12" fill="${G}"/>`;
})();
const floorLabels = floors.map(([f, t], i) => {
  const a = rad(162 - i * 36), x = CX + (DR + 52) * Math.cos(a), y = DY - (DR + 52) * Math.sin(a), c = Math.cos(a);
  const left = c > 0.2 ? x : c < -0.2 ? x - 230 : x - 115, al = c > 0.2 ? "left" : c < -0.2 ? "right" : "center";
  return `<p class="ad-fl${i === 4 ? " on" : ""}" style="left:${Math.round(left)}px;top:${Math.round(y - (al === "center" ? 44 : 28))}px;text-align:${al}"><b>ชั้น ${f}</b> ${t}</p>`;
}).join("");

// seating: one dot = 10 seats, curved rows around the stage
const zones = [["ชั้นล่างหน้าเวที", 42, [130, 160, 190], G, "4,800"], ["ชั้นล่างด้านหลัง", 36, [228, 258, 288], C, "2,800"], ["ชั้นลอย", 26, [330, 362], "#b99ad6", "1,900"], ["บัลโคนี", 16, [404], "#8c7aa3", "1,200"]];
const SCY = 170;
const seats = zones.map(([, n, rows, col]) => {
  const sum = rows.reduce((a, b) => a + b, 0); let left = n, o = "";
  rows.forEach((r, j) => {
    const k = j === rows.length - 1 ? left : Math.round((n * r) / sum); left -= k;
    for (let q = 0; q < k; q++) { const a = rad(32 + ((q + 0.5) * 116) / k); o += `<circle cx="${r1(CX + r * Math.cos(a))}" cy="${r1(SCY + r * Math.sin(a))}" r="7.5"/>`; }
  });
  return `<g fill="${col}">${o}</g>`;
}).join("");
console.assert(zones.reduce((a, z) => a + z[1], 0) === 120, "seat dots must equal 1,200 seats");

const inviteArt = (() => {
  let d = "";
  for (let i = 0; i <= 10; i++) { const a = rad(180 - i * 18); d += `M150 300L${r1(150 + 130 * Math.cos(a))} ${r1(300 - 130 * Math.sin(a))}`; }
  return `<rect x="0" y="0" width="300" height="420" fill="${P}"/><rect x="18" y="18" width="264" height="384" fill="none" stroke="${G}" stroke-width="1.5"/><rect x="28" y="28" width="244" height="364" fill="none" stroke="${G}" stroke-width=".8"/><path d="M20 300a130 130 0 0 1 260 0z" fill="${Q}"/><path d="${d}" stroke="${G}" stroke-width="1.5"/><path d="M50 300a100 100 0 0 1 200 0M86 300a64 64 0 0 1 128 0" fill="none" stroke="${G}" stroke-width="2"/><path d="M40 300h220M150 318v60M120 340h60M130 360h40" stroke="${G}" stroke-width="1.5"/>`;
})();

export default {
  id, name: "Art Deco Noir", category: "lifestyle", register: "luxury", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;600;700&family=Prompt:wght@300;400;500;600&display=swap",
  icons: [["sparkle", "fill"]],
  routing: {
    useWhen: "งานกาล่า เปิดโรงละคร งานเลี้ยงกลางคืน เปิดตัวโรงแรมหรือบาร์ที่ต้องการความหรูแบบโรงมหรสพยุค 1930",
    fonts: "Bodoni Moda EN · Prompt TH",
    grammar: "สมมาตรกระจกบนแกนกลาง พัดขั้นบันไดเหนือหัวเรื่อง ป้ายแบรนด์เป็นฐานแท่นด้านล่าง ซุ้มขั้นบันได ตึกระฟ้า และรัศมีที่วาดจากตัวเลข",
    avoid: "เลย์เอาต์ชิดซ้ายแบบรายงาน การ์ดเรียงแถว และภาพถ่าย",
  },
  css: shellCss(id, { a1: G, a2: P, a3: C, bg0: K, bg1: P, ink: C, muted: "#d5c7b2", line: "rgba(212,175,55,.35)", soft: Q },
    { display: '"Bodoni Moda","Prompt",serif', stage: 656, sans: '"Prompt","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:440px;bottom:0;width:400px;height:64px;padding:0 20px;justify-content:center}
@media(min-width:721px){html${S}${S} .header{background:${P};border-top:4px double ${G};border-left:1px solid ${G};border-right:1px solid ${G}}}
${S} .header .mark{width:30px;height:30px;font-size:22px}
html${S}${S} .footer{left:40px;right:40px;justify-content:space-between;height:64px}
html${S}${S} .footer span{color:#d5c7b2;letter-spacing:.04em}
${S} .header .mark{color:${G}}
${S} .brand-text strong{font:500 14px/1.3 var(--sans);letter-spacing:.12em;color:${G}}
${S} .brand-text span{font-size:13px;color:${C};letter-spacing:.04em;text-transform:none}
${S} h1{font-size:62px;font-weight:600;text-align:center}
${S} h2{font-size:42px;font-weight:600;text-align:center;color:${C}}
${S} h3{font-size:22px;font-weight:500;color:${G}}
${S} p{font-size:17px;font-weight:300}
${S} .content>h2{left:240px;top:80px;width:800px}
${S} .ad-fan{left:560px;top:0;width:160px;height:64px}
${S} .ad-k{font:600 15px/1.4 "Bodoni Moda","Prompt",serif;letter-spacing:.3em;color:${G};text-align:center;text-transform:uppercase}
@keyframes adRise{from{opacity:0;transform:scaleY(.7);transform-origin:50% 100%}to{opacity:1;transform:none;filter:none}}
@keyframes adFan{from{opacity:0;transform:scale(.4);transform-origin:50% 100%}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:adRise;animation-duration:.9s}
${S} .slide.active .ad-burst[data-animate],${S} .slide.active .ad-portal[data-animate]{animation-name:adFan;animation-duration:1.2s}

/* 1 · portal */
${S} .ad-portal{left:0;top:0;width:1280px;height:656px}
${S} .ad-c1{left:380px;top:262px;width:520px;text-align:center}
${S} .ad-c1 p{margin-top:18px;color:#d5c7b2}
${S} .ad-c1 .ad-k{margin-bottom:12px}
/* 2 · marquee */
${S} .ad-bulbs{left:0;top:0;width:1280px;height:656px}
${S} .ad-prog{left:220px;top:196px;width:840px;list-style:none;margin:0;padding:0}
${S} .ad-prog li{display:grid;grid-template-columns:78px 1fr auto 1fr 170px;align-items:baseline;gap:14px;padding:17px 0;font-size:17px}
${S} .ad-prog time{font:600 20px/1.3 "Bodoni Moda","Prompt",serif;color:${G}}
${S} .ad-prog i{border-bottom:2px dotted ${G};opacity:.7;height:1px}
${S} .ad-prog b{font-weight:500;text-align:center}
${S} .ad-prog span{text-align:right;color:#d5c7b2}
${S} .ad-prog li:nth-child(4){color:#d5c7b2}
${S} .ad-prog li:last-child b{color:${G}}
/* 3 · skyline */
${S} .ad-sky{left:0;top:0;width:1280px;height:656px}
${S} .ad-tl{left:0;top:0;width:1280px;height:656px;pointer-events:none}
${S} .ad-tl>*{position:absolute;width:180px;text-align:center}
${S} .ad-tv{font:600 32px/1.3 "Bodoni Moda","Prompt",serif;color:${G}}
${S} .ad-td{font-size:15px;color:${C}}
${S} .ad-cap{left:240px;top:143px;width:800px;text-align:center;color:#d5c7b2}
/* 4 · sunburst */
${S} .ad-burst{left:0;top:0;width:1280px;height:656px}
${S} .ad-rls{left:0;top:0;width:1280px;height:656px}
${S} .ad-rls>*{position:absolute;width:170px;text-align:center}
${S} .ad-rl b{display:block;font:600 28px/1.3 "Bodoni Moda","Prompt",serif;color:${G}}
${S} .ad-rl span{font-size:15px}
${S} .ad-hub{left:490px;top:526px;width:300px;text-align:center}
${S} .ad-hub h2{font-size:40px;line-height:1.34}
${S} .ad-hub p{font-size:15px;color:#d5c7b2}
/* 5 · medallions */
${S} .ad-med{left:0;top:0;width:1280px;height:656px}
${S} .ad-nm{top:534px;width:340px;text-align:center}
${S} .ad-nm p{font-size:15px;color:#d5c7b2}
${S} .ad-mid{left:450px;top:180px;width:380px;text-align:center}
${S} .ad-mid h2{font-size:44px}
${S} .ad-mid p{margin-top:18px}
${S} .ad-mid .ad-k{margin-top:26px}
/* 6 · dial */
${S} .ad-dial{left:0;top:0;width:1280px;height:656px}
${S} .ad-fls{left:0;top:0;width:1280px;height:656px}
${S} .ad-fls>*{position:absolute;width:230px;font-size:16px;line-height:1.45}
${S} .ad-fl b{display:block;font:600 22px/1.3 "Bodoni Moda","Prompt",serif;color:${G}}
${S} .ad-fl.on{color:${G}}
${S} .ad-dh{left:560px;top:540px;width:160px;text-align:center;font:600 15px/1.35 var(--sans);color:${G}}
/* 7 · seating */
${S} .ad-hall{left:0;top:0;width:1280px;height:656px}
${S} .ad-zs{top:180px;width:220px;list-style:none;margin:0;padding:0}
${S} .ad-zs li{padding:12px 0 14px;border-top:1px solid rgba(212,175,55,.5);font-size:17px}
${S} .ad-zs li::before{content:"";display:inline-block;width:14px;height:14px;border-radius:50%;background:var(--c);margin-right:10px;vertical-align:-1px}
${S} .ad-zs b{display:block;font:600 26px/1.3 "Bodoni Moda","Prompt",serif;color:${G}}
${S} .ad-zs.r{text-align:right}
${S} .content .ad-stage{left:530px;top:140px;width:220px;padding:8px 0;text-align:center;font-size:16px;line-height:1.5;color:${K};background:${G};border-bottom:4px double ${K};font-weight:600}
${S} .ad-hn{left:400px;top:600px;width:480px;text-align:center;font-size:16px;color:#d5c7b2}
/* 8 · invitation */
${S} .ad-card{left:330px;top:150px;width:620px;height:420px;display:grid;grid-template-columns:300px 320px;background:${C};color:${K};box-shadow:0 20px 40px rgba(0,0,0,.45)}
${S} .ad-card svg{width:300px;height:420px}
${S} .ad-card>div{padding:40px 34px;border-left:1px solid rgba(23,19,31,.25);background:linear-gradient(90deg,rgba(23,19,31,.12),rgba(23,19,31,0) 30px)}
${S} .ad-card h2{font-size:30px;color:${K};text-align:left}
${S} .ad-card p{font-size:16px;font-weight:400;margin-top:12px}
${S} .ad-card .ad-k{color:#6d5512;text-align:left;letter-spacing:.2em}
${S} .ad-card .rs{margin-top:22px;padding-top:14px;border-top:3px double #6d5512;font-weight:500}

@media(max-width:720px){
  ${S} h1{font-size:44px}${S} h2{font-size:32px}
  ${S} .ad-fan,${S} .ad-bulbs{display:none}
  ${S} .ad-portal{display:none}
  ${S} .ad-c1{border:4px double ${G};margin:20px 22px;padding:40px 18px!important}
  ${S} .ad-burst,${S} .ad-sky,${S} .ad-med,${S} .ad-dial,${S} .ad-hall{height:300px;padding:0}
  ${S} .ad-tl,${S} .ad-rls,${S} .ad-fls{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
  ${S} .ad-tl>*,${S} .ad-rls>*,${S} .ad-fls>*{position:static;width:auto;text-align:left!important}
  ${S} .ad-fls{grid-template-columns:1fr}
  ${S} .ad-tl{grid-template-columns:auto 1fr;align-items:baseline}
  ${S} .ad-tv{font-size:24px}
  ${S} .ad-prog li{grid-template-columns:64px 1fr;gap:4px 12px;border-bottom:1px dotted ${G}}
  ${S} .ad-prog i{display:none}${S} .ad-prog b{text-align:left}${S} .ad-prog span{grid-column:2;text-align:left}
  ${S} .ad-hub{order:-1}
  ${S} .ad-dh{display:none}
  ${S} .ad-zs.r{text-align:left}
  ${S} .ad-stage{display:none}
  ${S} .ad-card{height:auto;grid-template-columns:1fr;margin:0 22px;padding:0!important}
  ${S} .ad-card svg{width:100%;height:160px}
  ${S} .ad-card>div{padding:24px 22px}
}
`,
  slides: [
    s(1, "คืนเปิดม่าน", `
<svg class="d ad-portal" data-animate viewBox="0 0 1280 656" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="1280" height="656" fill="${K}"/>${portal}${flutes}<path d="${keyRays}" stroke="${G}" stroke-width="1.5" stroke-opacity=".7"/><path d="M340 656V200M940 656V200" stroke="${G}" stroke-width=".8" stroke-opacity=".4"/></svg>
<div class="ad-c1"><p class="ad-k">Grand reopening · 2570</p><h1 data-words>คืนเปิดม่าน<br>จันทร์เพ็ญ</h1><p data-animate>โรงมหรสพอายุ 90 ปี กลับมาเปิดไฟอีกครั้ง<br>วันอาทิตย์ที่ 14 กุมภาพันธ์ 2570</p></div>`, "nofan"),
    s(2, "ลำดับการแสดง", `
<h2 data-words>หนึ่งคืน หกช่วงเวลา</h2>
<svg class="d ad-bulbs" viewBox="0 0 1280 656" aria-hidden="true"><rect x="196" y="166" width="888" height="424" fill="${P}" stroke="${G}" stroke-width="1.5"/><rect x="206" y="176" width="868" height="404" fill="none" stroke="${G}" stroke-width=".8"/>${bulbs}</svg>
<ol class="ad-prog" data-animate>${acts.map(([t, a, p]) => `<li><time>${t}</time><i></i><b>${a}</b><i></i><span>${p}</span></li>`).join("")}</ol>`),
    s(3, "ยอดจองที่นั่ง", `
<h2 data-words>ห้าคืนแรก ตึกละหนึ่งคืน</h2>
<p class="ad-cap" data-animate>ความจุคืนละ 1,200 ที่นั่ง · คืนกาล่าเต็มตั้งแต่ปลายเดือนธันวาคม 2569</p>
<svg class="d ad-sky" data-animate viewBox="0 0 1280 656" role="img" aria-label="ที่นั่งที่จองแล้วห้าคืน 12 ก.พ. 610 ที่ 13 ก.พ. 880 ที่ 14 ก.พ. กาล่า 1,200 ที่ 15 ก.พ. 940 ที่ 16 ก.พ. 650 ที่"><defs>${[G, K].map((c, j) => `<pattern id="adw${j}" width="24" height="20" patternUnits="userSpaceOnUse"><rect x="6" y="4" width="12" height="8" fill="${c}" fill-opacity=".55"/></pattern>`).join("")}</defs><path d="M${CX - 520} ${BASE - HMAX}H${CX + 520}" stroke="${G}" stroke-dasharray="3 7" stroke-opacity=".7"/>${towers}<path d="M100 ${BASE}H1180M100 ${BASE + 6}H1180" stroke="${G}" stroke-width="2"/></svg>
<div class="ad-tl">${towerLabels}</div>`),
    s(4, "งบบูรณะ", `
<svg class="d ad-burst" data-animate viewBox="0 0 1280 656" role="img" aria-label="งบบูรณะ 48 ล้านบาท ปูนปั้นเพดาน 14 เครื่องจักรเวที 11 เก้าอี้และพรม 9 ระบบแสงเสียง 6 ซ่อมหน้าอาคาร 5 ออร์แกนและเปียโน 3 ล้านบาท"><path d="${thinRays}" stroke="${G}" stroke-opacity=".22" stroke-width="1"/>${rays}<path d="M${CX - 160} ${SY}A160 160 0 0 1 ${CX + 160} ${SY}Z" fill="${P}" stroke="${G}" stroke-width="2"/><path d="M${CX - 172} ${SY}A172 172 0 0 1 ${CX + 172} ${SY}" fill="none" stroke="${G}" stroke-width="1"/></svg>
<div class="ad-rls">${rayLabels}</div>
<div class="ad-hub"><h2 data-words>48 ล้านบาท</h2><p>งบบูรณะทั้งหมด 2567–2569</p></div>`, "nofan"),
    s(5, "สองสถาปนิก", `
<svg class="d ad-med" data-animate viewBox="0 0 1280 656" aria-hidden="true">${medal(230, hairB, false)}${medal(1050, hairA, true)}</svg>
<div class="ad-mid"><h2 data-words>สองมือ<br>ห่างกัน 90 ปี</h2><p data-animate>คนหนึ่งวาดซุ้มขั้นบันไดด้วยดินสอในปี 2479 อีกคนลอกสีเก้าชั้นออกจนพบลายเดิมในปี 2569</p><p class="ad-k">1936 · 2026</p></div>
<div class="ad-nm" style="left:60px"><h3>ประพันธ์ วิเศษศิลป์</h3><p>สถาปนิกผู้ออกแบบ พ.ศ. 2479</p></div>
<div class="ad-nm" style="left:880px"><h3>ลลิตา ศรีอรุณ</h3><p>ผู้อำนวยการบูรณะ 2567–2569</p></div>`),
    s(6, "ลิฟต์ทองเหลือง", `
<h2 data-words>ลิฟต์ตัวเดิม หยุดห้าชั้น</h2>
<svg class="d ad-dial" data-animate viewBox="0 0 1280 656" role="img" aria-label="หน้าปัดลิฟต์ห้าชั้น เข็มชี้ชั้น 4 ห้องบอลรูม">${dial}</svg>
<div class="ad-fls">${floorLabels}</div>`),
    s(7, "ผังที่นั่ง", `
<h2 style="top:78px" data-words>ผังโถงใหญ่ 1,200 ที่นั่ง</h2>
<svg class="d ad-hall" data-animate viewBox="0 0 1280 656" role="img" aria-label="ผังที่นั่งโค้งสี่โซน หนึ่งจุดเท่ากับ 10 ที่นั่ง">${seats}</svg>
<p class="ad-stage" aria-hidden="true">เวที</p>
<ul class="ad-zs" style="left:40px" data-animate>${zones.slice(0, 2).map(([n, k, , c, p]) => `<li style="--c:${c}"><b>${p} บาท</b>${n} · ${k * 10} ที่</li>`).join("")}</ul>
<ul class="ad-zs r" style="left:1020px" data-animate>${zones.slice(2).map(([n, k, , c, p]) => `<li style="--c:${c}"><b>${p} บาท</b>${n} · ${k * 10} ที่</li>`).join("")}</ul>
<p class="ad-hn">หนึ่งจุดเท่ากับ 10 ที่นั่ง · ราคาต่อที่ คืนกาล่า</p>`),
    s(8, "บัตรเชิญ", `
<div class="ad-card" data-animate><svg viewBox="0 0 300 420" aria-hidden="true">${inviteArt}</svg><div><p class="ad-k">RSVP</p><h2>ขอเชิญร่วม<br>คืนเปิดม่าน</h2><p>วันอาทิตย์ที่ 14 กุมภาพันธ์ 2570<br>18:30 น. · แต่งกายชุดราตรี</p><p class="rs">ตอบรับภายใน 31 มกราคม 2570<br>โทร 02 000 2479</p></div></div>`),
  ].join("\n"),
};
