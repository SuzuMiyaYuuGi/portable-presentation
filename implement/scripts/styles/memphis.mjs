// Memphis: scattered free shapes, no alignment row. Boxes look tilted (the colour slab behind turns, the words stay upright),
// squiggles divide, and every slide is a different toy: totem, terrazzo donut, zigzag road, Venn, a room priced by its furniture.
import { shellCss, slide } from "./_shell.mjs";
const id = "memphis", S = `[data-style="${id}"]`;
const P = "#ef476f", B = "#118ab2", Y = "#ffd166", M = "#06d6a0", K = "#1f2937", C = "#fff7ec", W = "#fffdf7";
const N = 8;
// each slide carries its own pattern defs (ids suffixed with the slide number) so no slide depends on another being painted
const s = (n, section, body) => slide({ cls: "mp", brand: "TANGRAM CLUB · ตัวอย่าง", section, foot: "ปาร์ตี้สมาชิกครบรอบ 5 ปี · ข้อมูลสมมติ", n, total: N },
  body.replace(/url\(#mp([TSDZG])\)/g, `url(#mp$1${n})`).replace(/(<svg class="d art[^"]*"[^>]*>)/, (m) => {
    const used = new Set([...body.matchAll(/url\(#mp([TSDZG])\)/g)].map((x) => x[1]));
    return used.size ? `${m}<defs>${PATTERNS.match(/<pattern[\s\S]*?<\/pattern>/g).filter((x) => used.has(x[15])).join("").replace(/id="mp(\w)"/g, `id="mp$1${n}"`)}</defs>` : m;
  }), n === 1);
const r1 = (x) => +x.toFixed(1);
// deterministic noise for terrazzo specks and confetti
const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
// squiggle: a run of alternating quadratic bumps
const sq = (x, y, len, amp = 9, step = 26) => { let d = `M${x} ${y}`; for (let i = 0; i < len / step; i++) d += `q${step / 2} ${i % 2 ? amp * 2 : -amp * 2} ${step} 0`; return d; };
const zz = (x, y, len, amp = 10, step = 20) => { let d = `M${x} ${y}`; for (let i = 0; i < len / step; i++) d += `l${step / 2} ${-amp}l${step / 2} ${amp}`; return d; };
const specks = Array.from({ length: 16 }, (_, i) => {
  const x = r1(rnd(i) * 80), y = r1(rnd(i + 40) * 80), a = Math.round(rnd(i + 90) * 180), c = [P, B, K, Y, M][i % 5], s2 = 4 + Math.round(rnd(i + 7) * 7);
  return `<path d="M${x} ${y}l${s2} ${r1(s2 * .4)}l${r1(-s2 * .3)} ${s2}z" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
}).join("");
const PATTERNS = `<defs>
<pattern id="mpT" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="${W}"/>${specks}</pattern>
<pattern id="mpS" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="${W}"/><rect width="9" height="18" fill="${K}"/></pattern>
<pattern id="mpD" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${B}"/><circle cx="11" cy="11" r="4" fill="${W}"/></pattern>
<pattern id="mpZ" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="${Y}"/><path d="M0 12 6 4l6 8 6-8 6 8" fill="none" stroke="${K}" stroke-width="2.5"/></pattern>
<pattern id="mpG" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${M}"/><path d="M0 0h16v16" fill="none" stroke="${K}" stroke-width="1.5"/></pattern>
</defs>`;

// 3 · donut: why members come (share of 1,240)
const pie = [["แข่งเกมกลุ่ม", 40, "mpT"], ["งานประดิษฐ์", 25, "mpD"], ["ปาร์ตี้ปลายเดือน", 20, "mpZ"], ["ทีมออกแบบเกม", 15, "mpS"]];
const cx = 470, cy = 340, RO = 272, RI = 120;
const pt = (a, r) => [r1(cx + r * Math.sin(a * Math.PI / 180)), r1(cy - r * Math.cos(a * Math.PI / 180))];
let acc = 0;
const slices = pie.map(([, v, pat]) => {
  const a0 = acc * 3.6, a1 = (acc += v) * 3.6, big = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = pt(a0, RO), [x1, y1] = pt(a1, RO), [x2, y2] = pt(a1, RI), [x3, y3] = pt(a0, RI);
  return { mid: (a0 + a1) / 2, d: `M${x0} ${y0}A${RO} ${RO} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${RI} ${RI} 0 ${big} 0 ${x3} ${y3}z`, pat };
});
const chips = [[800, 236], [640, 574], [24, 322], [70, 66]]; // left/top of each flying legend chip
const leaders = slices.map((sl, i) => { const [x, y] = pt(sl.mid, RO + 14); const [l, t] = chips[i]; const tx = l > x ? l : l + 200, ty = t + 28; return `<path d="M${x} ${y}L${tx} ${ty}" stroke="${K}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="${y}" r="6" fill="${K}"/>`; }).join("");

// 4 · zigzag road with five stops
const nodes = [[140, 470], [420, 200], [680, 470], [940, 200], [1180, 470]];
const road = "M-20 290L" + nodes.map((n) => n.join(" ")).join("L") + "L1280 330";
const nodeShape = (i, x, y) => [
  `<circle cx="${x}" cy="${y}" r="46" fill="${P}" stroke="${K}" stroke-width="5"/>`,
  `<path d="M${x} ${y - 54}l52 90h-104z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
  `<rect x="${x - 42}" y="${y - 42}" width="84" height="84" fill="${Y}" stroke="${K}" stroke-width="5" transform="rotate(12 ${x} ${y})"/>`,
  `<circle cx="${x}" cy="${y}" r="46" fill="url(#mpG)" stroke="${K}" stroke-width="5"/>`,
  `<path d="${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, r = k % 2 ? 30 : 56; return `${k ? "L" : "M"}${r1(x + r * Math.sin(a))} ${r1(y - r * Math.cos(a))}`; }).join("")}z" fill="${P}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`,
][i];

// 6 · domino chain: lean grows towards the end of the line
const lean = [0, 0, 3, 9, 21, 44];
const pipXY = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const dom = lean.map((a, i) => {
  const x = 110 + i * 184, base = 580 - i * 16, w = 84, h = 176;
  const pips = (n, cy0) => pipXY[n].map(([dx, dy]) => `<circle cx="${x + w / 2 + dx * 22}" cy="${cy0 + dy * 22}" r="7.5" fill="${W}"/>`).join("");
  return `<g transform="rotate(${a} ${x + w} ${base})"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="12" fill="${K}"/><path d="M${x + 12} ${base - h / 2}h${w - 24}" stroke="${W}" stroke-width="3"/>${pips(i + 1, base - h * .75)}${pips(((i + 3) % 6) + 1, base - h * .25)}</g>`;
}).join("");
const domTops = lean.map((a, i) => { const x = 110 + i * 184, base = 580 - i * 16, rad = a * Math.PI / 180, px = x + 84, dx = -42, dy = -176; return [r1(px + dx * Math.cos(rad) - dy * Math.sin(rad)), r1(base + dx * Math.sin(rad) + dy * Math.cos(rad))]; });

// 8 · ticket barcode
const bars = Array.from({ length: 34 }, (_, i) => { const w = 2 + Math.round(rnd(i + 300) * 5); return w; });
let bx = 0; const barcode = bars.map((w, i) => { const r = i % 2 ? "" : `<rect x="${bx}" y="0" width="${w}" height="70" fill="${K}"/>`; bx += w + 2; return r; }).join("");

const confetti = (n, seed, box) => Array.from({ length: n }, (_, i) => {
  const x = r1(box[0] + rnd(seed + i) * box[2]), y = r1(box[1] + rnd(seed + i + 50) * box[3]), c = [P, B, Y, M, K][i % 5], a = Math.round(rnd(seed + i + 9) * 90);
  return i % 3 === 0 ? `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>` : i % 3 === 1 ? `<rect x="${x}" y="${y}" width="22" height="10" fill="${c}" transform="rotate(${a} ${x} ${y})"/>` : `<path d="M${x} ${y}l12 20h-24z" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
}).join("");

export default {
  id, name: "Memphis Geometry", category: "creative", register: "storytelling", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Mali:wght@400;600;700&display=swap",
  icons: [["shapes", "fill"]],
  routing: {
    useWhen: "ปาร์ตี้ งานรวมพลชุมชน คลับงานอดิเรก งานเปิดตัวของเล่นและสินค้าสนุก ที่อยากให้ข้อมูลดูเป็นของเล่น",
    fonts: "Baloo 2 EN · Mali TH",
    grammar: "กล่องลอยวางกระจายไม่เข้าแถว รูปทรงลายจุด ลายทาง เทอราซโซ เส้นหยัก โดนัทลายหิน เส้นทางฟันปลา แผนภาพเวนน์ และฉากห้องจากรูปทรง",
    avoid: "แถวการ์ดเรียบเท่ากัน กริดเคร่งครัด เนื้อหาทางการหรือเรื่องเศร้า",
  },
  css: shellCss(id, { a1: P, a2: B, a3: Y, bg0: C, bg1: W, ink: K, muted: "#4b5563", line: K, soft: "#ffe5ec" },
    { display: '"Baloo 2","Mali",sans-serif', stage: 656, sans: '"Mali","Baloo 2",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:auto;bottom:12px;height:42px;padding:0 18px 0 4px;background:${K};border-radius:999px;transform:rotate(-2deg);box-shadow:4px 4px 0 ${P}}
@media(min-width:721px){${S} .header{--hdr-ink:#fff;--hdr-muted:#f3e9d2}}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;height:34px;border-radius:50%;background:${Y};color:${K}}
${S} .brand-text strong{font:700 14px/1.3 var(--sans)}
${S} .brand-text span{font-size:13px}
${S} h1,${S} h2{font-weight:700}
${S} h2{font-size:46px}
${S} h3{font-size:22px;font-weight:700;font-family:var(--sans)}
${S} p{font-size:17px}
${S} .en{font:800 15px/1.3 "Baloo 2","Mali",sans-serif;letter-spacing:.06em}
${S} .num{font:800 44px/1.3 "Baloo 2","Mali",sans-serif}
@keyframes mpPop{0%{opacity:0;transform:scale(.7) rotate(-7deg)}65%{opacity:1;transform:scale(1.05) rotate(2deg)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:mpPop;animation-timing-function:cubic-bezier(.3,.7,.3,1.2)}
${S} .art{left:0;top:0;width:1280px;height:656px}
/* tilted-looking box: the slab turns, the words do not */
${S} .bx{padding:18px 22px;z-index:1}
${S} .bx::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--f,${W});border:3px solid ${K};transform:rotate(var(--r,-3deg));box-shadow:6px 6px 0 var(--sh,${K})}

/* 1 · title in five shapes */
${S} .h1{left:0;top:0;width:1280px;height:656px;font-size:64px;line-height:1.34}
${S} .pc{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);display:flex;align-items:center;justify-content:center;z-index:0}
${S} .pc::before{content:"";position:absolute;inset:0;z-index:-1;border:4px solid ${K}}
${S} .pc1{color:#fff}${S} .pc1::before{background:${P};border-radius:50%}
${S} .pc2::before{background:${Y};transform:rotate(-4deg);box-shadow:8px 8px 0 ${K}}
${S} .pc3{color:#fff;font:800 190px/1.3 "Baloo 2","Mali",sans-serif;align-items:flex-end;padding-bottom:6px}${S} .pc3::before{background:${B};border:0;clip-path:polygon(50% 0,100% 100%,0 100%)}
${S} .pc4{color:#fff;font-size:80px}${S} .pc4::before{background:${K};transform:rotate(7deg)}
${S} .pc5{font-size:70px}${S} .pc5::before{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Crect width='22' height='22' fill='%2306d6a0'/%3E%3Ccircle cx='11' cy='11' r='3' fill='%231f2937' opacity='.35'/%3E%3C/svg%3E");border-radius:999px}
${S} .c1-p{left:70px;top:436px;width:330px}
${S} .c1-q{left:930px;top:452px;width:290px}

/* 2 · totem */
${S} .tot{left:520px;top:30px;width:720px;display:grid;gap:10px}
${S} .tr{display:grid;grid-template-columns:260px 1fr;align-items:center;gap:26px}
${S} .ts{position:relative;justify-self:center;display:flex;align-items:center;justify-content:center;color:#fff;z-index:0}
${S} .ts::before{content:"";position:absolute;inset:0;z-index:-1;border:4px solid ${K}}
${S} .ts.t1{width:150px;height:104px;color:${K};align-items:flex-end;padding-bottom:4px}${S} .ts.t1::before{background:${Y};border:0;clip-path:polygon(50% 0,100% 100%,0 100%)}
${S} .ts.t2{width:134px;height:134px}${S} .ts.t2::before{background:${P};border-radius:50%}
${S} .ts.t3{width:150px;height:110px}${S} .ts.t3::before{background:${B};transform:rotate(-6deg)}
${S} .ts.t4{width:220px;height:92px;color:${K}}${S} .ts.t4::before{background:${M};border-radius:999px}
${S} .ts.t5{width:260px;height:104px}${S} .ts.t5::before{background:${K}}
${S} .tl{border-left:4px dotted ${K};padding-left:18px}
${S} .tl h3{font-size:20px}
${S} .c2-p{left:56px;top:300px;width:370px}

/* 3 · donut */
${S} .mp-chip{display:flex;align-items:center;gap:12px;width:220px;padding:10px 14px;background:${W};border:3px solid ${K};border-radius:999px;box-shadow:4px 4px 0 ${K};font-size:16px;line-height:1.4}
${S} .mp-chip svg{width:40px;height:40px;flex:none;border-radius:50%;border:2px solid ${K}}
${S} .mp-chip b{display:block;font:800 22px/1.3 "Baloo 2","Mali",sans-serif}
${S} .mp-hole{left:360px;top:280px;width:220px;text-align:center}
${S} .mp-hole b{display:block;margin-bottom:10px;font:800 52px/1.3 "Baloo 2","Mali",sans-serif}

/* 4 · zigzag road */
${S} .mp-stop{width:230px}
${S} .mp-stop .en{display:inline-block;padding:2px 10px;background:${K};color:#fff;margin-bottom:6px}

/* 5 · venn */
${S} .vz{width:240px;text-align:center}
${S} .vz b{display:block;margin:12px 0 14px;font:800 72px/1.3 "Baloo 2","Mali",sans-serif}

/* 6 · room */
${S} .mp-tag{width:250px;padding:12px 16px;background:${W};border:3px solid ${K};font-size:16px;line-height:1.45}
${S} .mp-tag::after{content:"";position:absolute;left:24px;top:-10px;width:46px;height:16px;background:${Y};opacity:.9;transform:rotate(-6deg)}
${S} .mp-tag b{display:block;font:800 26px/1.3 "Baloo 2","Mali",sans-serif;color:${K}}

/* 7 · dominoes */
${S} .dm{width:190px;font-size:17px;line-height:1.5;text-align:center}
${S} .dm b{display:block;font:800 18px/1.3 "Baloo 2","Mali",sans-serif;color:#9d1a40}

/* 8 · ticket */
${S} .tk{left:190px;top:118px;width:900px;height:380px;display:grid;grid-template-columns:1fr 250px;background:${W};border:4px solid ${K};box-shadow:12px 12px 0 ${P};transform:rotate(-1.5deg)}
${S} .tk-m{padding:30px 56px 30px 40px;display:grid;align-content:space-between;background:${Y}}
${S} .tk-m h2{font-size:52px;margin-top:10px}
${S} .tk-row{display:flex;gap:30px;flex-wrap:wrap;font-size:18px}
${S} .tk-row b{display:block;font:800 30px/1.3 "Baloo 2","Mali",sans-serif}
${S} .tk-s{position:relative;padding:28px 26px;border-left:4px dashed ${K};background:${M};display:grid;align-content:space-between;gap:12px}
${S} .tk-s::before,${S} .tk-s::after{content:"";position:absolute;left:-22px;width:40px;height:40px;border-radius:50%;background:${C};border:4px solid ${K}}
${S} .tk-s::before{top:-24px}${S} .tk-s::after{bottom:-24px}
${S} .tk-s svg{width:100%;height:70px}

@media(max-width:720px){
  ${S} h2{font-size:34px}
  ${S} .content>.art{height:300px;padding:0;order:3}
  ${S} .content>h2{order:-2}
  ${S} .h1{height:auto;display:flex;flex-wrap:wrap;gap:16px 12px;align-items:center;font-size:40px}
  ${S} .pc{position:relative;left:auto;top:auto;width:auto;height:auto;min-width:96px;min-height:96px;padding:12px 22px}
  ${S} .pc3{font-size:96px;width:130px;height:120px;padding:0}${S} .pc4{font-size:46px;width:96px}${S} .pc5{font-size:42px}
  ${S} .content>.bx{margin:10px 22px;padding:16px 18px}
  ${S} .bx{--r:-1deg!important}
  ${S} .tr{grid-template-columns:120px 1fr;gap:16px}
  ${S} .ts.t1{width:100px;height:72px}${S} .ts.t2{width:100px;height:100px}${S} .ts.t3{width:110px;height:84px}${S} .ts.t4{width:120px;height:66px}${S} .ts.t5{width:120px;height:76px}
  ${S} .num{font-size:28px}
  ${S} .tl{margin-left:0!important}${S} .content>.tot{padding:14px 16px}
  ${S} .content>.art.deco{display:none}
  ${S} .content>.mp-chip,${S} .content>.mp-tag{margin:6px 22px;width:auto!important;padding:10px 14px}
  ${S} .mp-hole{order:4}
  ${S} .content>.mp-stop,${S} .content>.dm,${S} .content>.vz{text-align:left;border-left:6px solid ${K};margin:6px 22px;padding:8px 14px}
  ${S} .vz b{font-size:44px}
  ${S} .tk{transform:none;height:auto;grid-template-columns:1fr;margin:10px 16px;box-shadow:6px 6px 0 ${P}}
  ${S} .tk-m{gap:20px;padding:22px}${S} .tk-m h2{font-size:36px}
  ${S} .tk-s{border-left:0;border-top:4px dashed ${K}}${S} .tk-s::before,${S} .tk-s::after{display:none}
}
`,
  slides: [
    s(1, "ปาร์ตี้ประจำปี", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">
<path d="${sq(60, 400, 300)}" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"/>
<path d="${zz(740, 380, 200, 14, 28)}" fill="none" stroke="${P}" stroke-width="7"/>
${Array.from({ length: 30 }, (_, i) => `<circle cx="${1090 + (i % 6) * 22}" cy="${34 + Math.floor(i / 6) * 22}" r="5" fill="${K}"/>`).join("")}
<path d="M1040 650a110 110 0 0 1 220 0z" fill="url(#mpS)" stroke="${K}" stroke-width="4"/>
<circle cx="560" cy="560" r="40" fill="none" stroke="${M}" stroke-width="12"/>
<path d="M470 40l60 30-60 30z" fill="${Y}" stroke="${K}" stroke-width="4"/>
<path d="${sq(600, 610, 340, 8, 22)}" fill="none" stroke="${K}" stroke-width="5"/>
</svg>
<h1 class="h1"><span class="pc pc1" style="--x:60px;--y:56px;--w:300px;--h:300px" data-animate>ปาร์ตี้</span><span class="pc pc2" style="--x:396px;--y:110px;--w:320px;--h:150px" data-animate>ครบรอบ</span><span class="pc pc3" style="--x:738px;--y:26px;--w:300px;--h:300px" data-animate>5</span><span class="pc pc4" style="--x:1066px;--y:200px;--w:160px;--h:160px" data-animate>ปี</span><span class="pc pc5" style="--x:420px;--y:312px;--w:500px;--h:130px" data-animate>คืนต่อรูป</span></h1>
<div class="bx c1-p" style="--r:2deg;--sh:${B}" data-animate><p><b>เสาร์ 6 มีนาคม 2570</b><br>18:00 ถึงเที่ยงคืน ที่โกดังหมายเลข 9 ริมแม่น้ำ</p></div>
<div class="bx c1-q" style="--f:${Y};--r:-4deg" data-animate><p>รับ 600 คน บัตรใบละ 450 บาท สมาชิกจองก่อนได้ถึงสิ้นเดือนกุมภาพันธ์</p></div>`),

    s(2, "ห้าปีของคลับ", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true"><path d="${sq(56, 236, 320)}" fill="none" stroke="${P}" stroke-width="7" stroke-linecap="round"/><circle cx="330" cy="560" r="54" fill="url(#mpD)" stroke="${K}" stroke-width="4"/><path d="M60 560h120l-60-90z" fill="${Y}" stroke="${K}" stroke-width="4"/></svg>
<h2 style="left:56px;top:56px;width:420px" data-words>ห้าปีที่ต่อกัน<br>ขึ้นมาทีละชิ้น</h2>
<div class="bx c2-p" style="--r:-2deg;--sh:${P}" data-animate><p>คลับเริ่มจากโต๊ะพับสองตัวในร้านกาแฟเมื่อปี 2565 วันนี้สมาชิกนัดเล่นกันทุกคืนวันศุกร์</p></div>
<div class="tot" data-animate>
<div class="tr"><div class="ts t1"><span class="num">5</span></div><div class="tl"><h3>ปีที่ห้าของคลับ</h3><p>ฉลองพร้อมกันวันเสาร์ที่ 6 มีนาคม 2570</p></div></div>
<div class="tr"><div class="ts t2"><span class="num">1,240</span></div><div class="tl" style="margin-left:30px"><h3>สมาชิก ณ สิ้นปี 2569</h3><p>เพิ่มจาก 410 คนเมื่อปีก่อน</p></div></div>
<div class="tr"><div class="ts t3"><span class="num">86</span></div><div class="tl" style="margin-left:8px"><h3>เวิร์กช็อปในปี 2569</h3><p>ตัด พับ ทาสี และต่อโมเดลกระดาษ</p></div></div>
<div class="tr"><div class="ts t4"><span class="num">312</span></div><div class="tl" style="margin-left:44px"><h3>เกมที่สมาชิกคิดเอง</h3><p>เล่นจริงบนโต๊ะคลับอย่างน้อยหนึ่งคืน</p></div></div>
<div class="tr"><div class="ts t5"><span class="num">2565</span></div><div class="tl" style="margin-left:16px"><h3>ปีที่เริ่มต้น</h3><p>โต๊ะพับสองตัว เกมกระดาษหนึ่งกล่อง</p></div></div>
</div>`),

    s(3, "ทำไมถึงมา", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMinYMid slice" role="img" aria-label="โดนัทเหตุผลที่สมาชิก 1,240 คนมาคลับ แข่งเกมกลุ่ม 40% งานประดิษฐ์ 25% ปาร์ตี้ปลายเดือน 20% ทีมออกแบบเกม 15%">
${slices.map((sl) => `<path d="${sl.d}" fill="url(#${sl.pat})" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join("")}
<circle cx="${cx}" cy="${cy}" r="${RI - 14}" fill="${C}" stroke="${K}" stroke-width="3" stroke-dasharray="4 8"/>
${leaders}
<path d="${sq(800, 200, 300)}" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
</svg>
<h2 style="left:800px;top:52px;width:440px" data-words>สมาชิกมาคลับ<br>เพราะอะไร</h2>
<div class="mp-hole" data-animate><b>1,240</b><p>คนตอบแบบสอบถาม</p></div>
${pie.map(([t, v, pat], i) => `<div class="mp-chip" style="left:${chips[i][0]}px;top:${chips[i][1]}px" data-animate><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="url(#${pat})"/></svg><span><b>${v}%</b>${t}</span></div>`).join("")}
<div class="bx" style="left:820px;top:372px;width:400px;--f:${Y};--r:3deg" data-animate><p>เกือบครึ่งมาเพื่อแข่งเกม ปีนี้จึงเพิ่มโต๊ะแข่งเป็น 48 โต๊ะในคืนงาน</p></div>`),

    s(4, "ลำดับคืนงาน", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path d="${road}" fill="none" stroke="${K}" stroke-width="44" stroke-linejoin="round"/>
<path d="${road}" fill="none" stroke="${Y}" stroke-width="32" stroke-linejoin="round"/>
<path d="${road}" fill="none" stroke="${K}" stroke-width="6" stroke-dasharray="16 14"/>
${nodes.map(([x, y], i) => nodeShape(i, x, y)).join("")}
${nodes.map(([x, y], i) => `<text x="${x}" y="${y + 13}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="36" fill="${i === 2 ? K : "#fff"}" stroke="${i === 2 ? "none" : K}" stroke-width="1">${i + 1}</text>`).join("")}
</svg>
<h2 style="left:40px;top:34px;width:300px" data-words>หนึ่งคืน<br>ห้าจังหวะ</h2>
<div class="mp-stop" style="left:40px;top:526px" data-animate><span class="en">17:00</span><h3>ลงทะเบียน</h3><p>รับสายรัดข้อมือสีตามโต๊ะ</p></div>
<div class="mp-stop" style="left:306px;top:28px" data-animate><span class="en">18:00</span><h3>ต่อรูปยักษ์</h3><p>ทุกคนช่วยกันต่อแทนแกรมสูง 3 เมตร</p></div>
<div class="mp-stop" style="left:566px;top:526px" data-animate><span class="en">19:30</span><h3>แข่งเกมกลุ่ม</h3><p>48 โต๊ะ ทีมละสี่คน</p></div>
<div class="mp-stop" style="left:826px;top:28px" data-animate><span class="en">21:00</span><h3>ประกาศรางวัล</h3><p>สามเกมที่สมาชิกโหวตมากที่สุด</p></div>
<div class="mp-stop" style="left:1010px;top:526px;text-align:right" data-animate><span class="en">22:00</span><h3>ดิสโก้รูปทรง</h3><p>เปิดฟลอร์จนเที่ยงคืน</p></div>`),

    s(5, "ใครอยู่วงไหน", `
<svg class="d art" viewBox="0 0 1280 656" role="img" aria-label="แผนภาพเวนน์ สมาชิก 1,240 คน สายเกมอย่างเดียว 550 สายประดิษฐ์อย่างเดียว 460 ชอบทั้งสองอย่าง 230">
<circle cx="480" cy="345" r="285" fill="#ffd0dc" stroke="${K}" stroke-width="5"/>
<circle cx="800" cy="345" r="285" fill="#c9ecf6" stroke="${K}" stroke-width="5"/>
<path d="M640 109A285 285 0 0 1 640 581A285 285 0 0 1 640 109z" fill="${Y}" stroke="${K}" stroke-width="5"/>
${Array.from({ length: 40 }, (_, i) => { const a = i * Math.PI / 20; return `<circle cx="${r1(480 + 306 * Math.cos(a))}" cy="${r1(345 + 306 * Math.sin(a))}" r="5" fill="${P}"/>`; }).filter((_, i) => i > 4 && i < 36).join("")}
<path d="${zz(900, 646, 300, 12, 24)}" fill="none" stroke="${B}" stroke-width="6"/>
<path d="M1170 520l40 70h-80z" fill="url(#mpS)" stroke="${K}" stroke-width="4"/>
</svg>
<h2 style="left:40px;top:20px;width:340px" data-words>ใครอยู่วงไหน</h2>
<p style="left:1010px;top:26px;width:240px;font-size:16px" data-animate>นับจากสมาชิก 1,240 คน ณ ธันวาคม 2569</p>
<div class="vz" style="left:240px;top:220px" data-animate><h3>สายเกม</h3><b>550</b><p>มาเล่นอย่างเดียว ไม่แตะกาว</p></div>
<div class="vz" style="left:540px;top:236px;width:200px" data-animate><h3>สองวง</h3><b>230</b><p>ทั้งเล่นทั้งทำ</p></div>
<div class="vz" style="left:800px;top:220px" data-animate><h3>สายประดิษฐ์</h3><b>460</b><p>มาตัด พับ และทาสี</p></div>`),

    s(6, "ราคาในคืนงาน", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMax slice" role="img" aria-label="ห้องปาร์ตี้ที่ประกอบจากรูปทรง โซฟา โต๊ะกลม โคมไฟ ชั้นวางเกม และฟลอร์">
<rect y="560" width="1280" height="96" fill="${W}"/>
${Array.from({ length: 32 }, (_, i) => `<rect x="${i * 40}" y="${560 + (i % 2) * 48}" width="40" height="48" fill="${K}"/>`).join("")}
<path d="M0 560h1280" stroke="${K}" stroke-width="5"/>
<path d="${sq(600, 120, 220, 8, 22)}" fill="none" stroke="${M}" stroke-width="6"/>
<rect x="70" y="374" width="340" height="104" rx="36" fill="${B}" stroke="${K}" stroke-width="5"/>
<rect x="92" y="446" width="148" height="64" rx="14" fill="${M}" stroke="${K}" stroke-width="5"/><rect x="240" y="446" width="148" height="64" rx="14" fill="${M}" stroke="${K}" stroke-width="5"/>
<circle cx="70" cy="470" r="44" fill="${P}" stroke="${K}" stroke-width="5"/><circle cx="410" cy="470" r="44" fill="${P}" stroke="${K}" stroke-width="5"/>
<path d="M60 510h360v20H60z" fill="${K}"/><path d="M90 530l20 30h-30zM390 530l10 30h-30z" fill="${K}"/>
<rect x="476" y="430" width="196" height="26" rx="13" fill="url(#mpT)" stroke="${K}" stroke-width="5"/>
<path d="M552 456h44l-10 84h-24z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="520" y="540" width="108" height="20" fill="${K}"/>
<path d="M710 330h124l-34-84h-56z" fill="${P}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
<path d="M772 330v214" stroke="${K}" stroke-width="8"/><path d="M732 560a40 18 0 0 1 80 0z" fill="${K}"/>
<path d="M900 200h300M900 310h300M900 420h300" stroke="${K}" stroke-width="8"/><path d="M906 196v364M1194 196v364" stroke="${K}" stroke-width="10"/>
<rect x="926" y="140" width="40" height="60" fill="${P}" stroke="${K}" stroke-width="4"/><rect x="970" y="156" width="54" height="44" fill="${Y}" stroke="${K}" stroke-width="4"/><circle cx="1070" cy="176" r="24" fill="url(#mpD)" stroke="${K}" stroke-width="4"/><path d="M1110 200l30-54 30 54z" fill="${M}" stroke="${K}" stroke-width="4"/>
<rect x="926" y="246" width="110" height="64" fill="url(#mpS)" stroke="${K}" stroke-width="4"/><rect x="1046" y="262" width="60" height="48" fill="${B}" stroke="${K}" stroke-width="4"/><rect x="1116" y="236" width="44" height="74" fill="${P}" stroke="${K}" stroke-width="4"/>
<rect x="926" y="362" width="70" height="58" fill="${Y}" stroke="${K}" stroke-width="4"/><circle cx="1040" cy="394" r="26" fill="${P}" stroke="${K}" stroke-width="4"/><rect x="1080" y="350" width="94" height="70" fill="url(#mpZ)" stroke="${K}" stroke-width="4"/>
<path d="M240 360 200 300M574 420 560 350M800 250 860 210M1050 136 1080 112" stroke="${K}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
</svg>
<h2 style="left:40px;top:28px;width:560px" data-words>ราคาของทุกชิ้นในห้อง</h2>
<div class="mp-tag" style="left:70px;top:186px" data-animate><b>600 บาท</b>จองมุมโซฟาสำหรับ 4 คน</div>
<div class="mp-tag" style="left:420px;top:222px;width:230px" data-animate><b>290 บาท</b>ชุดต่อรูปไม้ 7 ชิ้นบนโต๊ะ</div>
<div class="mp-tag" style="left:680px;top:110px;width:230px" data-animate><b>890 บาท</b>โคมรูปทรงฝีมือสมาชิก</div>
<div class="mp-tag" style="left:960px;top:22px;width:270px" data-animate><b>เริ่ม 350 บาท</b>เกมของสมาชิกบนชั้นวาง</div>
<div class="mp-tag" style="left:500px;top:588px;width:420px;padding:8px 16px;background:${Y};box-shadow:0 0 0 10px ${W}" data-animate>ฟลอร์ดิสโก้รวมอยู่ในบัตร 450 บาทแล้ว</div>`),

    s(7, "ก่อนออกจากบ้าน", `
<svg class="d art" viewBox="0 0 1280 656" aria-hidden="true">
<path d="M60 580L1260 ${580 - 6.5 * 16}" stroke="${K}" stroke-width="5"/>
<path d="M${domTops.map((p) => p.join(" ")).join("L")}" fill="none" stroke="${P}" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round" transform="translate(0 -26)"/>
${dom}
</svg>
<h2 style="left:56px;top:40px;width:640px" data-words>หกเรื่องก่อนออกจากบ้าน</h2>
${["ใส่เสื้อลายจุดหรือลายทาง", "มาก่อน 18:30 รับเข็มกลัด", "พกแก้วมาเอง ลด 20 บาท", "เด็กอยู่ในงานได้ถึง 21:00", "ที่จอดรถมี 40 คัน", "กลับบ้านพร้อมรูปที่ต่อเอง"].map((t, i) => `<div class="dm" style="left:${Math.min(domTops[i][0] - 95, 1080)}px;top:${domTops[i][1] - (i % 2 ? 150 : 200)}px" data-animate><b>0${i + 1}</b>${t}</div>`).join("")}`),

    s(8, "บัตรเข้างาน", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">${confetti(18, 700, [40, 20, 1200, 80])}${confetti(10, 820, [40, 540, 1200, 90])}</svg>
<div class="tk" data-animate>
<div class="tk-m"><div><p class="en">ADMIT ONE · TANGRAM CLUB</p><h2>เจอกันที่<br>คืนต่อรูป</h2></div>
<div class="tk-row"><span><b>6.3.2570</b>วันเสาร์</span><span><b>18:00</b>เปิดประตู</span><span><b>450 บาท</b>รวมเครื่องดื่มแก้วแรก</span></div>
<p>โกดังหมายเลข 9 ริมแม่น้ำ จองที่หน้าคลับทุกคืนวันศุกร์ หรือโทร <span style="white-space:nowrap">02-000-0457</span></p></div>
<div class="tk-s"><p class="en">NO. 0457</p><p style="font-size:16px">แสดงหน้าบัตรนี้ที่ประตู แล้วรับสายรัดข้อมือ</p><svg viewBox="0 0 ${bx} 70" preserveAspectRatio="none" aria-hidden="true">${barcode}</svg></div>
</div>`),
  ].join("\n"),
};
