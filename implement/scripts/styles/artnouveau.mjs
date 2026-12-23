// Art Nouveau Botanical: a whiplash vine grows up one side edge (left on odd slides, right on even),
// titles sit in arched cartouches, and every chart is a plant: a stem timeline, a rose window, a tile.
import { shellCss, slide } from "./_shell.mjs";
const id = "artnouveau", S = `[data-style="${id}"]`;
const R = "#9b2226", G = "#386641", O = "#e09f3e", K = "#26352b", P = "#f6efe3", W = "#fffaf0", L = "#a7c4a0", V = "#6d5a8a";
const N = 8;
const r1 = (v) => Math.round(v);
const rad = (a) => (a * Math.PI) / 180;
const petal = (r, w) => `M0 0C${w} ${-r * 0.3} ${w * 0.6} ${-r * 0.9} 0 ${-r}C${-w * 0.6} ${-r * 0.9} ${-w} ${-r * 0.3} 0 0Z`;
const bloom = (cx, cy, n, r, w, fill, rot = 0, stroke = K) =>
  `<g transform="translate(${cx} ${cy})" fill="${fill}" stroke="${stroke}" stroke-width="1.5">${Array.from({ length: n }, (_, i) => `<path transform="rotate(${r1(rot + (i * 360) / n)})" d="${petal(r, w)}"/>`).join("")}</g>`;
const leafD = (len, w) => `M0 0C${len * 0.3} ${-w} ${len * 0.75} ${-w} ${len} 0C${len * 0.75} ${w * 0.7} ${len * 0.3} ${w * 0.7} 0 0Z`;

// the frame vine: a sinuous stem with leaves, two curling tendrils and a bud
const vine = (() => {
  const pts = Array.from({ length: 41 }, (_, i) => [80 + 46 * Math.sin((i / 40) * 2.6 * Math.PI + 0.4) * (0.55 + 0.45 * (i / 40)), 676 - i * 17]);
  const d = "M" + pts.map((p) => p.map(r1).join(" ")).join("L");
  let leaves = "", curls = "";
  pts.forEach(([x, y], i) => {
    if (i % 5 !== 3 || i > 38) return;
    const [nx, ny] = pts[i + 1], ang = (Math.atan2(ny - y, nx - x) * 180) / Math.PI + (i % 10 === 3 ? -55 : 55);
    leaves += `<path transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)})" d="${leafD(58, 15)}"/>`;
  });
  [[12, 1], [27, -1]].forEach(([i, sd]) => {
    const [x, y] = pts[i]; let c = `M${r1(x)} ${r1(y)}`;
    for (let k = 0; k <= 26; k++) { const a = sd * (k / 26) * 3.2 * Math.PI, r = 38 * (1 - k / 30); c += `L${r1(x + sd * 38 - sd * r * Math.cos(a))} ${r1(y - r * Math.sin(Math.abs(a)) * 0.9)}`; }
    curls += c;
  });
  const [tx, ty] = pts[40];
  return `<svg class="an-defs" width="0" height="0" aria-hidden="true"><symbol id="anV" viewBox="0 0 200 656"><path d="${d}" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${L}" stroke-width="1.4" transform="translate(9 0)"/><path d="${curls}" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/><g fill="${G}" stroke="${K}" stroke-width="1">${leaves}</g>${bloom(r1(tx), r1(ty) + 26, 5, 26, 11, R, 0, K)}<circle cx="${r1(tx)}" cy="${r1(ty) + 26}" r="6" fill="${O}"/></symbol></svg>`;
})();
const s = (n, section, body, cls = "") => slide({ cls: `an an${n} ${n % 2 ? "vl" : "vr"} ${cls}`, brand: "VINE & LINE · ตัวอย่าง", section, foot: "หอศิลป์บ้านเถาวัลย์ · ข้อมูลสมมติ", n, total: N }, (n === 1 ? vine : "") + (cls.includes("nov") ? "" : `<svg class="d an-vine" viewBox="0 0 200 656" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><use href="#anV"/></svg>`) + body, n === 1);
const cart = (t, st, tag = "h2") => `<div class="an-cart" style="${st}"><${tag} data-words>${t}</${tag}></div>`;

// cover: tall arched window holding a water lily in leaded glass
const archP = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
const lead = Array.from({ length: 9 }, (_, i) => `M970 330L${r1(970 + 260 * Math.cos(rad(200 + i * 17.5)))} ${r1(330 + 260 * Math.sin(rad(200 + i * 17.5)))}`).join("");
const window1 = `<path d="${archP(760, 40, 420, 640)}" fill="${G}"/><path d="${archP(784, 64, 372, 620)}" fill="#dfe8d3" stroke="${K}" stroke-width="3"/><circle cx="970" cy="250" r="120" fill="#f3d9a4" stroke="${K}" stroke-width="3"/><clipPath id="anArch"><path d="${archP(784, 64, 372, 620)}"/></clipPath><path clip-path="url(#anArch)" d="${lead}" stroke="${K}" stroke-width="2.5" opacity=".55"/><path d="M784 470H1156V684H784z" fill="#9fbfae" stroke="${K}" stroke-width="3"/><path d="M800 520C880 500 1060 540 1140 515M800 580C900 560 1040 600 1140 575" stroke="${K}" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="870" cy="470" rx="96" ry="18" fill="${G}" stroke="${K}" stroke-width="2"/><ellipse cx="1080" cy="490" rx="70" ry="14" fill="${G}" stroke="${K}" stroke-width="2"/>${bloom(970, 440, 9, 110, 26, "#e7a9a0", -80, K)}${bloom(970, 450, 7, 76, 18, R, -72, K)}<circle cx="970" cy="430" r="18" fill="${O}" stroke="${K}" stroke-width="2"/>`;

// four seasons: one motif per panel, works per season add up to 120
const seasons = [["ฤดูร้อน", "มี.ค.–พ.ค.", "ราชพฤกษ์ห้อยช่อสีทอง", 34, O], ["ต้นฝน", "มิ.ย.–ส.ค.", "บัวสายบานก่อนรุ่ง", 38, R], ["ปลายฝน", "ก.ย.–ต.ค.", "พุดซ้อนกลิ่นแรงตอนค่ำ", 22, W], ["ฤดูหนาว", "พ.ย.–ก.พ.", "ทองอุไรเลื้อยรั้วบ้าน", 26, "#f0c43c"]];
console.assert(seasons.reduce((a, s) => a + s[3], 0) === 120, "seasons must add up to 120 works");
const motif = (i) => {
  if (i === 0) return `<path d="M115 20C112 60 100 100 112 150" stroke="${G}" stroke-width="3" fill="none"/>${Array.from({ length: 9 }, (_, k) => `<circle cx="${r1(112 + 16 * Math.sin(k * 1.9))}" cy="${40 + k * 12}" r="${9 - k * 0.5}" fill="${O}" stroke="${K}" stroke-width="1.2"/>`).join("")}<path transform="translate(60 60) rotate(160)" d="${leafD(50, 12)}" fill="${G}"/><path transform="translate(165 50) rotate(20)" d="${leafD(46, 12)}" fill="${G}"/>`;
  if (i === 1) return `<ellipse cx="115" cy="140" rx="90" ry="14" fill="${G}"/>${bloom(115, 118, 8, 74, 18, "#e7a9a0", -78)}${bloom(115, 122, 6, 52, 14, R, -70)}<circle cx="115" cy="112" r="10" fill="${O}" stroke="${K}"/>`;
  if (i === 2) return `<path transform="translate(40 120) rotate(-30)" d="${leafD(60, 16)}" fill="${G}"/><path transform="translate(190 120) rotate(210)" d="${leafD(60, 16)}" fill="${G}"/>${bloom(115, 86, 8, 58, 20, W, 0)}${bloom(115, 86, 6, 38, 15, W, 30)}${bloom(115, 86, 5, 20, 9, "#f5ecd6", 10)}`;
  return `<path d="M30 150C70 120 90 60 180 40" stroke="${G}" stroke-width="3" fill="none"/>${[[70, 110, -40], [120, 66, -20], [170, 46, 10]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0L-12 -50C-22 -64 22 -64 12 -50Z" fill="#f0c43c" stroke="${K}" stroke-width="1.5"/>`).join("")}<path transform="translate(60 150) rotate(-150)" d="${leafD(40, 11)}" fill="${G}"/>`;
};

// plant anatomy: water lily seen from the side
const lilyArt = `<rect x="300" y="380" width="660" height="276" fill="#dbe7dd"/><path d="M300 380H960" stroke="${G}" stroke-width="2"/><path d="M300 568C420 556 560 580 700 566S900 556 960 566V656H300Z" fill="#c9b896"/>
<path d="M650 588C630 500 690 420 700 300" fill="none" stroke="${G}" stroke-width="7"/><path d="M640 588C600 520 520 460 520 384" fill="none" stroke="${G}" stroke-width="6"/>
<path d="M330 380C380 362 470 358 520 366L540 380L522 386C470 398 380 398 330 380Z" fill="${G}" stroke="${K}" stroke-width="2"/><path d="M520 366C560 360 650 362 700 378C650 396 580 396 540 380Z" fill="#2f5838" stroke="${K}" stroke-width="2"/>
<ellipse cx="650" cy="592" rx="70" ry="22" fill="#8b6b45" stroke="${K}" stroke-width="2"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${600 + i * 16} 608C${590 + i * 18} 630 ${610 + i * 14} 640 ${596 + i * 20} 656" stroke="#6b4f30" stroke-width="2" fill="none"/>`).join("")}
<g transform="translate(700 300)">${[-62, -40, -18, 0, 18, 40, 62].map((a, i) => `<path transform="rotate(${a})" d="${petal(i % 2 ? 120 : 132, 26)}" fill="${i % 2 ? R : "#e7a9a0"}" stroke="${K}" stroke-width="2"/>`).join("")}${Array.from({ length: 9 }, (_, i) => `<path d="M0 -6L${r1(-32 + i * 8)} -44" stroke="${O}" stroke-width="3"/>`).join("")}<path d="M-20 0C-14 14 14 14 20 0Z" fill="${G}"/></g>
<g fill="${W}" stroke="${G}" stroke-width="1.5">${[0, 1, 2].map((i) => `<circle cx="694" cy="${440 + i * 36}" r="4"/><circle cx="706" cy="${452 + i * 36}" r="3"/>`).join("")}</g>`;
const parts = [["กลีบดอก", "สองชั้น นอกชมพูอ่อน ในแดงทับทิม", 230, 196, "M390 232C520 232 580 230 636 222"], ["เกสรตัวผู้", "สีทอง ร่วงลงน้ำหลังบานวันที่สาม", 990, 92, "M980 128C880 120 800 200 720 252"], ["ใบลอย", "ขอบมีรอยแยกหนึ่งแห่ง ผิวมันกันน้ำ", 230, 300, "M380 330C410 360 430 370 450 372"], ["ก้านดอก", "มีช่องอากาศให้ดอกลอยเหนือน้ำ", 990, 360, "M980 400C860 410 780 450 708 470"], ["เหง้าในโคลน", "เก็บแป้งไว้ข้ามฤดูแล้ง", 990, 540, "M980 570C860 590 760 600 720 594"]];

// tendril timeline: dates sit on leaves of one S-curve stem
const bez = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
const SP = [[40, 470], [430, 760], [840, -90], [1240, 200]];
const sAt = (t) => [bez(t, SP[0][0], SP[1][0], SP[2][0], SP[3][0]), bez(t, SP[0][1], SP[1][1], SP[2][1], SP[3][1])];
const steps = [["ม.ค. 69", "เริ่มเก็บตัวอย่างพืชรอบบ้านริมคลอง"], ["มิ.ย. 69", "วาดชุดบัวสายริมสระทุกเช้า 41 วัน"], ["ก.ย. 69", "คัดภาพ 120 ชิ้นจาก 310 ชิ้น"], ["ธ.ค. 69", "ใส่กรอบและพิมพ์สูจิบัตร 800 เล่ม"], ["6 มี.ค. 70", "เปิดนิทรรศการ เวลา 16:00 น."], ["30 พ.ค. 70", "วันสุดท้าย พร้อมเสวนากับศิลปิน"]];
const TS = [0.07, 0.25, 0.42, 0.58, 0.75, 0.93];
const stemD = `M${SP[0].join(" ")}C${SP[1].join(" ")} ${SP[2].join(" ")} ${SP[3].join(" ")}`;
const tLeaves = TS.map((t, i) => {
  const [x, y] = sAt(t), up = i % 2 === 0 && y > 260, ly = up ? y - 70 : y + 70;
  return `<path d="M${r1(x)} ${r1(y)}C${r1(x)} ${r1((y + ly) / 2)} ${r1(x - 20)} ${r1(ly)} ${r1(x - 50)} ${r1(ly)}" stroke="${G}" stroke-width="3" fill="none"/><path transform="translate(${r1(x - 74)} ${r1(ly)})" d="${leafD(150, 34)}" fill="${G}" stroke="${K}" stroke-width="1.5"/>`;
}).join("");
const tCurls = TS.slice(0, 5).map((t) => {
  const [x, y] = sAt(t + 0.08); let c = `M${r1(x)} ${r1(y)}`;
  for (let k = 1; k <= 18; k++) { const a = (k / 18) * 2.6 * Math.PI, r = 22 * (1 - k / 22); c += `L${r1(x + 22 - r * Math.cos(a))} ${r1(y - 4 - r * Math.sin(a))}`; }
  return c;
}).join("");
const tLabels = TS.map((t, i) => {
  const [x, y] = sAt(t), up = i % 2 === 0 && y > 260, ly = up ? y - 70 : y + 70;
  return `<b class="an-date" style="left:${Math.round(x - 70)}px;top:${Math.round(ly - 13)}px">${steps[i][0]}</b><p class="an-tn" style="left:${Math.round(x - 92)}px;top:${Math.round(up ? ly - 92 : ly + 32)}px">${steps[i][1]}</p>`;
}).join("");

// rose window: 120 works split by medium, each wedge cut into three panes
const media = [["สีน้ำบนกระดาษฝ้าย", 54, R, "#c8605a", "#e7a9a0"], ["หมึกจีนลายเส้น", 30, G, "#5f8a5f", L], ["พืชอัดแห้งจริง", 24, O, "#eab868", "#f3d9a4"], ["ภาพพิมพ์แกะไม้", 12, V, "#8d7aa8", "#c3b5d6"]];
const RX = 890, RY = 330;
const rose = (() => {
  let a0 = -90, o = "";
  const arc = (r0, r1_, s, e) => { const p = (r, a) => `${r1(RX + r * Math.cos(rad(a)))} ${r1(RY + r * Math.sin(rad(a)))}`, lg = e - s > 180 ? 1 : 0; return `M${p(r0, s)}L${p(r1_, s)}A${r1_} ${r1_} 0 ${lg} 1 ${p(r1_, e)}L${p(r0, e)}A${r0} ${r0} 0 ${lg} 0 ${p(r0, s)}Z`; };
  media.forEach(([, v, c1, c2, c3]) => {
    const a1 = a0 + (v / 120) * 360;
    [[60, 140, c3], [140, 210, c2], [210, 270, c1]].forEach(([q0, q1, c]) => {
      const k = Math.max(1, Math.round((v / 120) * (q0 < 100 ? 6 : 14)));
      for (let j = 0; j < k; j++) o += `<path d="${arc(q0, q1, a0 + ((a1 - a0) * j) / k, a0 + ((a1 - a0) * (j + 1)) / k)}" fill="${c}"/>`;
    });
    a0 = a1;
  });
  return `<circle cx="${RX}" cy="${RY}" r="290" fill="${G}"/><g stroke="${K}" stroke-width="5" stroke-linejoin="round">${o}</g><circle cx="${RX}" cy="${RY}" r="60" fill="${O}" stroke="${K}" stroke-width="5"/>${bloom(RX, RY, 6, 50, 15, W, 0)}<circle cx="${RX}" cy="${RY}" r="278" fill="none" stroke="${O}" stroke-width="3"/>`;
})();

// pattern tile: lily and whiplash quarter arcs that meet at the edges
const tile = `<rect width="100" height="100" fill="${W}"/><path d="M0 50C25 50 25 0 50 0M100 50C75 50 75 100 50 100" fill="none" stroke="${G}" stroke-width="3"/><path d="M0 0Q20 30 0 50M100 100Q80 70 100 50" fill="none" stroke="${L}" stroke-width="2"/>${bloom(50, 52, 7, 26, 8, R, 0, K).replace("stroke-width=\"1.5\"", 'stroke-width=".8"')}<circle cx="50" cy="52" r="5" fill="${O}"/><path transform="translate(14 80) rotate(-30)" d="${leafD(20, 6)}" fill="${G}"/><path transform="translate(86 20) rotate(150)" d="${leafD(20, 6)}" fill="${G}"/>`;

// poem frame stems, mirrored
const stem = `<path d="M60 656C20 520 110 380 60 230C30 140 70 70 110 40" fill="none" stroke="${G}" stroke-width="4"/>${[[64, 560, -60], [72, 440, 230], [62, 320, -50], [60, 200, 220]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="${leafD(54, 14)}" fill="${G}"/>`).join("")}${bloom(112, 38, 5, 22, 9, R)}`;

export default {
  id, name: "Art Nouveau Botanical", category: "culture", register: "storytelling", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400;0,600;0,700;1,500&family=Sriracha&family=Trirong:wght@400;500;600&display=swap",
  icons: [["flower-lotus", "regular"]],
  routing: {
    useWhen: "นิทรรศการศิลปะ พิพิธภัณฑ์ สวน ร้านดอกไม้ เรื่องเล่าธรรมชาติและงานฝีมือ ที่ต้องการความอ่อนช้อยแบบหนังสือภาพ",
    fonts: "Cormorant EN · Sriracha หัวเรื่อง + Trirong เนื้อความ TH",
    grammar: "เถาวัลย์เส้นแส้งอกเลียบขอบข้างสลับซ้ายขวา หัวเรื่องในกรอบโค้งยอด กราฟเป็นพืช เส้นเวลาบนลำต้นรูปตัว S หน้าต่างกุหลาบ ลายผ้าซ้ำ",
    avoid: "ตารางแข็ง กราฟแท่ง และหน้าที่แน่นจนเถาวัลย์ไม่มีที่หายใจ",
  },
  css: shellCss(id, { a1: R, a2: G, a3: O, bg0: P, bg1: W, ink: K, muted: "#5e6558", line: "rgba(38,53,43,.2)", soft: "#e4ead6" },
    { display: '"Cormorant","Sriracha",serif', stage: 668, sans: '"Trirong","Leelawadee UI",serif' }) + String.raw`
html${S}${S} .header{top:18px;right:48px;left:auto}
html${S}${S} .vr .header,html${S}${S} .an1 .header{left:48px;right:auto}
@media(min-width:721px){html${S}${S} .an1 .header{left:230px}}
${S} .an-defs{position:absolute;width:0;height:0;overflow:hidden}
html${S}${S} .footer{height:52px;right:48px}
html${S}${S} .vr .footer{right:auto;left:48px}
${S} .header .mark{width:30px;height:30px;color:${R}}
${S} .brand-text strong{font:600 16px/1.3 "Cormorant","Trirong",serif;letter-spacing:.14em}
${S} .brand-text span{font-size:13px;text-transform:none;letter-spacing:0;color:#5e6558}
${S} h1{font-size:76px;font-weight:400;line-height:1.36;color:${G}}
${S} h2{font-size:40px;font-weight:400;line-height:1.4;color:${K}}
${S} h3{font-size:24px;font-weight:400;color:${R};font-family:var(--display)}
${S} p{font-size:17px}
${S} .an-vine{left:0;top:0;width:200px;height:668px}
${S} .vr .an-vine{left:1080px;transform:scaleX(-1)}
${S} .an-cart{padding:22px 40px 14px;text-align:center;background:${W};border:2px solid ${G};outline:1px solid ${G};outline-offset:5px;border-radius:220px 220px 6px 6px/90px 90px 6px 6px}
${S} .an-en{font:italic 500 20px/1.4 "Cormorant","Trirong",serif;color:${R};letter-spacing:.04em}
@keyframes anGrow{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:anGrow;animation-duration:1s}

/* 1 · cover */
${S} .an-win{left:0;top:0;width:1280px;height:668px}
${S} .an-c1{left:230px;top:120px;width:570px}
${S} .an-sh{float:right;width:200px;height:440px;shape-outside:polygon(100% 0,96% 0,60% 12%,32% 34%,15% 62%,15% 100%,100% 100%)}
${S} .an-c1 p.lead{margin-top:20px;font-size:19px;line-height:1.7}
${S} .an-c1 .an-en{margin-bottom:6px}
/* 2 · seasons */
${S} .an-pn{top:184px;width:236px;height:470px;padding:220px 22px 0;text-align:center;background:${W};border:2px solid ${G};border-radius:118px 118px 4px 4px}
${S} .an-pn svg{position:absolute;left:3px;top:24px;width:230px;height:170px}
${S} .an-pn b{display:block;font:600 34px/1.3 "Cormorant","Trirong",serif;color:${G};margin-top:6px}
${S} .an-pn p{font-size:16px}
${S} .an-pn small{display:block;font-size:14px;color:#5e6558}
/* 3 · anatomy */
${S} .an-lily{left:0;top:0;width:1280px;height:668px}
${S} .an-pl{width:160px}
${S} .an-pl p{font-size:15px;line-height:1.5}
/* 4 · tendril */
${S} .an-stem{left:0;top:0;width:1280px;height:668px}
${S} .an-tl{left:0;top:0;width:1280px;height:668px}
${S} .an-tl>*{position:absolute}
${S} .an-date{width:120px;text-align:center;font:600 16px/1.6 var(--sans);color:#fff}
${S} .an-tn{width:184px;font-size:15px;line-height:1.5;text-align:center}
/* 5 · rose window */
${S} .an-rose{left:600px;top:40px;width:580px;height:580px}
${S} .an-key{left:240px;top:250px;width:330px;list-style:none;margin:0;padding:0}
${S} .an-key li{display:grid;grid-template-columns:22px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(38,53,43,.2);font-size:16px}
${S} .an-key i{width:22px;height:22px;border-radius:50% 50% 50% 0;border:2px solid ${K}}
${S} .an-key b{font:600 30px/1.3 "Cormorant","Trirong",serif;color:${K}}
/* 6 · poem */
${S} .an-st{top:70px;width:160px;height:598px}
${S} .an-poem{left:340px;top:150px;width:600px;text-align:center}
${S} .an-poem p{font:400 27px/1.9 "Sriracha",serif;color:${G}}
${S} .an-poem small{display:block;margin-top:28px;font-size:16px;color:#5e6558}
/* 7 · pattern */
${S} .an-tile{left:240px;top:160px;width:300px;height:300px;border:2px solid ${G}}
${S} .an-rep{left:600px;top:160px;width:300px;height:300px;border:2px solid ${G}}
${S} .an-x{left:552px;top:280px;width:40px;font:400 40px/1.3 "Cormorant","Trirong",serif;color:${R};text-align:center}
${S} .an-use{left:950px;top:150px;width:290px;list-style:none;margin:0;padding:0}
${S} .an-use li{padding:12px 0;border-bottom:1px solid rgba(38,53,43,.2);font-size:16px}
${S} .an-use b{display:block;font:400 22px/1.4 var(--display);color:${R}}
${S} .an-tn7{left:240px;top:490px;width:660px;font-size:16px}
/* 8 · bookplate */
${S} .an-plate{left:380px;top:40px;width:520px;height:590px;padding:300px 50px 0;text-align:center;background:${W};border:3px solid ${G};outline:1px solid ${G};outline-offset:-14px}
${S} .an-plate svg{position:absolute;left:110px;top:40px;width:300px;height:240px}
${S} .an-plate .exl{font:600 30px/1.3 "Cormorant","Trirong",serif;letter-spacing:.3em;color:${R}}
${S} .an-plate h2{font-size:34px;margin:4px 0 8px}
${S} .an-plate p{font-size:16px}

@media(max-width:720px){
  ${S} h1{font-size:50px}${S} h2{font-size:30px}
  ${S} .an-vine,${S} .an-st,${S} .an-sh,${S} .an-x{display:none}
  ${S} .content>.an-cart{margin:6px 22px 10px}
  ${S} .content>.an-win{height:340px;padding:0;order:2}
  ${S} .an-pn{height:auto;margin:0 22px 16px;padding:180px 18px 18px}${S} .an-pn svg{left:50%;margin-left:-115px;height:150px}
  ${S} .an-lily,${S} .an-stem{height:300px;padding:0}
  ${S} .an-tl{height:auto;display:grid;grid-template-columns:auto 1fr;gap:10px 14px;align-items:center}
  ${S} .an-tl>*{position:static;width:auto;text-align:left}
  ${S} .an-date{background:${G};border-radius:20px 2px;padding:2px 12px}
  ${S} .an-rose{height:330px;padding:0}
  ${S} .an-poem p{font-size:22px}
  ${S} .an-tile,${S} .an-rep{height:300px;margin:0 22px 14px}
  ${S} .an-plate{height:auto;margin:0 16px;padding:220px 24px 30px}${S} .an-plate svg{left:50%;margin-left:-110px;width:220px;height:180px}
}
`,
  slides: [
    s(1, "นิทรรศการ", `
<svg class="d an-win" viewBox="0 0 1280 668" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${window1}</svg>
<div class="an-c1"><i class="an-sh" aria-hidden="true"></i><p class="an-en">Four seasons of a canal garden</p><h1 data-words>สวนสี่ฤดู</h1><p class="lead" data-animate>ภาพวาดพฤกษศาสตร์ 120 ชิ้นของครูอำไพ เรือนแก้ว<br>ครูเฝ้าดูสวนริมคลองหลังบ้านตลอดหนึ่งปี จนรู้ว่าดอกไหนตื่นกี่โมง</p><p style="margin-top:22px;color:${R}">6 มีนาคม – 30 พฤษภาคม 2570 · หอศิลป์บ้านเถาวัลย์</p></div>`),
    s(2, "สี่ฤดู", `
${cart("หนึ่งปี สี่ช่องหน้าต่าง", "left:60px;top:68px;width:560px")}
${seasons.map(([n, m, f, k], i) => `<div class="an-pn" style="left:${60 + i * 256}px" data-animate><svg viewBox="0 0 230 170" aria-hidden="true">${motif(i)}</svg><h3>${n}</h3><small>${m}</small><b>${k} ภาพ</b><p>${f}</p></div>`).join("")}`),
    s(3, "กายวิภาคบัวสาย", `
<svg class="d an-lily" data-animate viewBox="0 0 1280 668" role="img" aria-label="ภาพตัดข้างบัวสาย ดอกเหนือน้ำ ใบลอยบนผิวน้ำ ก้านยาวลงไปถึงเหง้าในโคลน">${lilyArt}<g fill="none" stroke="${R}" stroke-width="1.5">${parts.map((p) => `<path d="${p[4]}"/>`).join("")}</g><g fill="${R}">${parts.map((p) => { const e = p[4].split(" ").slice(-2); return `<circle cx="${e[0].replace(/[A-Z]/g, "")}" cy="${e[1]}" r="5"/>`; }).join("")}</g></svg>
${cart("บัวสายหนึ่งต้น", "left:380px;top:34px;width:250px;padding:18px 18px 10px", "h2")}
${parts.map(([t, d, x, y]) => `<div class="an-pl" style="left:${x}px;top:${y}px" data-animate><h3>${t}</h3><p>${d}</p></div>`).join("")}`),
    s(4, "เส้นทางสู่วันเปิด", `
${cart("กว่าจะถึงวันเปิดม่านดอกไม้", "left:60px;top:70px;width:520px")}
<svg class="d an-stem" data-animate viewBox="0 0 1280 668" role="img" aria-label="เส้นเวลาบนลำต้นรูปตัว S หกช่วง ตั้งแต่มกราคม 2569 ถึง 30 พฤษภาคม 2570"><path d="${stemD}" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/><path d="${stemD}" fill="none" stroke="${L}" stroke-width="1.5" transform="translate(0 -6)"/><path d="${tCurls}" fill="none" stroke="${G}" stroke-width="2.2"/>${tLeaves}${bloom(1240, 200, 6, 34, 12, R, 10)}<circle cx="1240" cy="200" r="8" fill="${O}"/></svg>
<div class="an-tl">${tLabels}</div>`, "nov"),
    s(5, "หน้าต่างกุหลาบ", `
${cart("120 ภาพ<br>ทำจากอะไรบ้าง", "left:240px;top:60px;width:330px")}
<svg class="d an-rose" data-animate viewBox="590 30 600 600" role="img" aria-label="หน้าต่างกุหลาบแบ่งตามสัดส่วน สีน้ำ 54 ภาพ หมึกจีน 30 ภาพ พืชอัดแห้ง 24 ภาพ ภาพพิมพ์แกะไม้ 12 ภาพ">${rose}</svg>
<ul class="an-key" data-animate>${media.map(([n, v, c]) => `<li><i style="background:${c}"></i>${n}<b>${v}</b></li>`).join("")}</ul>`),
    s(6, "บันทึกริมสระ", `
<svg class="d an-st" style="left:170px" viewBox="0 0 160 668" aria-hidden="true">${stem}</svg>
<svg class="d an-st" style="left:950px;transform:scaleX(-1)" viewBox="0 0 160 668" aria-hidden="true">${stem}</svg>
<div class="an-poem" data-animate><p>บัวสายตื่นก่อนแสงแรก<br>คลี่กลีบทีละชั้นบนผิวน้ำนิ่ง<br>ครูนั่งวาดริมสระทุกเช้าตลอดฤดูฝน<br>จึงรู้ว่าดอกหนึ่งบานได้เพียงสามวัน</p><small>บันทึกข้างภาพหมายเลข 47 · กรกฎาคม 2569</small></div>`, "nov"),
    s(7, "ลายผ้าที่ระลึก", `
${cart("หนึ่งแผ่นกระเบื้อง ต่อได้ไม่รู้จบ", "left:240px;top:40px;width:660px")}
<svg class="d an-tile" data-animate viewBox="0 0 100 100" role="img" aria-label="แผ่นลายต้นแบบ บัวสายกลางแผ่น เส้นโค้งต่อกันที่ขอบ">${tile}</svg>
<p class="an-x" aria-hidden="true">×9</p>
<svg class="d an-rep" data-animate viewBox="0 0 300 300" role="img" aria-label="ลายต้นแบบต่อกันสามคูณสาม"><defs><pattern id="anT" width="100" height="100" patternUnits="userSpaceOnUse">${tile}</pattern></defs><rect width="300" height="300" fill="url(#anT)"/></svg>
<p class="an-tn7" data-animate>ครูอำไพวาดลายนี้จากใบบัวที่ม้วนตัวตอนสาย<br>เส้นโค้งที่ขอบต่อกันพอดีทั้งสี่ด้าน จึงพิมพ์ต่อกันได้ไม่เห็นรอย</p>
<ul class="an-use" data-animate><li><b>ผ้าพันคอไหม</b>90 × 90 ซม. · 1,450 บาท</li><li><b>กระดาษห่อของ</b>ชุดละ 5 แผ่น · 180 บาท</li><li><b>ปกสูจิบัตร</b>พิมพ์ 800 เล่ม · แจกฟรีวันเปิด</li><li><b>กระเป๋าผ้าดิบ</b>ผลิต 200 ใบ · 390 บาท</li></ul>`),
    s(8, "เชิญชม", `
<div class="an-plate" data-animate><svg viewBox="0 0 300 240" aria-hidden="true"><ellipse cx="150" cy="120" rx="140" ry="112" fill="#dfe8d3" stroke="${G}" stroke-width="3"/><path d="M20 160C90 140 210 180 280 150" stroke="${G}" stroke-width="2" fill="none"/><ellipse cx="96" cy="170" rx="56" ry="11" fill="${G}"/>${bloom(150, 158, 9, 86, 20, "#e7a9a0", -80)}${bloom(150, 162, 7, 58, 15, R, -70)}<circle cx="150" cy="150" r="12" fill="${O}" stroke="${K}"/></svg><p class="exl">EX LIBRIS</p><h2>หอศิลป์บ้านเถาวัลย์</h2><p>เปิดทุกวัน 10:00–18:00 น. ยกเว้นวันจันทร์<br>6 มีนาคม – 30 พฤษภาคม 2570 · เข้าชมฟรี</p><p style="margin-top:10px;color:${R}">ศิลปินพาชมทุกวันเสาร์ 15:00 น.</p></div>`),
  ].join("\n"),
};
