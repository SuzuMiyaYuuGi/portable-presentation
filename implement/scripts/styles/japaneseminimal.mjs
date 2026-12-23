// Japanese Minimal: ma. Copy lives in one third of the slide, a vertical hairline marks that third,
// and one red seal moves to a new spot on every slide. The rest is paper, gravel, cloth or wood.
import { shellCss, slide } from "./_shell.mjs";
const id = "japaneseminimal", S = `[data-style="${id}"]`;
const P = "#f6f4ef", K = "#263238", M = "#4a5053", RED = "#b8352f", GOLD = "#d6a756", IND = "#2b3a55", SAND = "#ebe6da";
const N = 8, H = 680;
const f = (v) => v.toFixed(1);
const seal = (x, y, size = 44) => `<svg class="d jm-seal" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="3" fill="${RED}"/><g fill="none" stroke="${P}" stroke-width="2.2" stroke-linecap="square"><path d="M6 6h28v28H6z"/><path d="M13 13h14M20 13v14M11 27h18"/></g></svg>`;
const line = (x) => `<i class="jm-line" style="left:${x}px" aria-hidden="true"></i>`;
const s = (n, section, body) => slide({ cls: "jm", brand: "KASUMI WORKS · ตัวอย่าง", section, foot: "ห้องชาและโรงไม้ · เชียงใหม่ 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);

// ensō: one brush stroke, heavy at the start and dry at the end, open at the upper left
const enso = (() => {
  const c = 300, R = 228, a0 = -2.0, span = 5.62, n = 120, o = [], q = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 + span * t, w = 5 + 36 * Math.min(1, t * 9) * Math.pow(1 - t, 0.5), r = R + 5 * Math.sin(a * 3 + 1);
    o.push(`${f(c + (r + w / 2) * Math.cos(a))} ${f(c + (r + w / 2) * Math.sin(a))}`);
    q.push(`${f(c + (r - w / 2) * Math.cos(a))} ${f(c + (r - w / 2) * Math.sin(a))}`);
  }
  return `M${o.join("L")}L${q.reverse().join("L")}Z`;
})();

// stone garden: smooth stones, concentric rings, straight raking masked out inside the rings
const blob = (cx, cy, r, seed) => {
  const pts = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + seed, rr = r * (0.78 + 0.22 * Math.abs(Math.sin(seed * 3 + i * 1.7))); return [cx + rr * Math.cos(a) * 1.25, cy + rr * Math.sin(a) * 0.82]; });
  const mid = (a, b) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  return `M${mid(pts[6], pts[0])}` + pts.map((p, i) => `Q${f(p[0])} ${f(p[1])} ${mid(p, pts[(i + 1) % 7])}`).join("") + "Z";
};
const stones = [[620, 250, 46, 0.4, 4], [880, 470, 34, 1.3, 3], [1090, 200, 26, 2.2, 2]];
const garden = `<defs><mask id="jmRake"><rect width="1280" height="${H}" fill="#fff"/>${stones.map(([x, y, r, , k]) => `<circle cx="${x}" cy="${y}" r="${r * 1.3 + k * 16 + 10}" fill="#000"/>`).join("")}</mask></defs>
<rect x="440" width="840" height="${H}" fill="${SAND}"/><g stroke="#cbc1aa" stroke-width="2" mask="url(#jmRake)">${Array.from({ length: 48 }, (_, i) => `<path d="M440 ${8 + i * 14}H1280"/>`).join("")}</g>
${stones.map(([x, y, r, sd, k]) => `<g fill="none" stroke="#cbc1aa" stroke-width="2">${Array.from({ length: k }, (_, j) => `<circle cx="${x}" cy="${y}" r="${r * 1.3 + 10 + j * 16}"/>`).join("")}</g><path d="${blob(x, y + 4, r, sd)}" fill="#c9c0ad"/><path d="${blob(x, y, r, sd)}" fill="#5b6265"/><path d="${blob(x - r * .25, y - r * .25, r * .45, sd)}" fill="#737b7e"/>`).join("")}`;

// tatami: six mats on a 4 × 3 grid, laid so no four corners meet
const U = 320, V = H / 3;
const mats = [[0, 0, 2, 1], [2, 0, 2, 1], [0, 1, 1, 2], [1, 1, 2, 1], [3, 1, 1, 2], [1, 2, 2, 1]];
const tatami = mats.map(([gx, gy, gw, gh], i) => {
  const x = gx * U + 3, y = gy * V + 3, w = gw * U - 6, h = gh * V - 6, horiz = gw > gh;
  let lines = "";
  if (horiz) for (let k = 18; k < h - 14; k += 7) lines += `<path d="M${x} ${f(y + k)}h${w}"/>`;
  else for (let k = 18; k < w - 14; k += 7) lines += `<path d="M${f(x + k)} ${y}v${h}"/>`;
  const heri = horiz ? `<rect x="${x}" y="${y}" width="${w}" height="12"/><rect x="${x}" y="${y + h - 12}" width="${w}" height="12"/>` : `<rect x="${x}" y="${y}" width="12" height="${h}"/><rect x="${x + w - 12}" y="${y}" width="12" height="${h}"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i % 2 ? "#ddd4ad" : "#d8cfa4"}"/><g stroke="#c6bb8c" stroke-width="1.2">${lines}</g><g fill="${IND}">${heri}</g>`;
}).join("");

// tea steps along one falling diagonal
const steps = [["ต้มน้ำ", "พักน้ำเดือดให้เหลือ 80 องศา"], ["อุ่นถ้วย", "เทน้ำร้อนลงถ้วยแล้วเททิ้ง"], ["ตักชา", "ผงชาเขียวสองช้อนไม้ ราว 2 กรัม"], ["ตีชา", "ตีเป็นรูปตัว M นาน 15 วินาที"], ["ยื่นถ้วย", "หมุนถ้วยให้ลายหันไปหาแขก"]];
const node = (k) => [420 + k * 190, 60 + k * 135];

// joinery: isometric beam with a tenon sliding into a post (1 unit = 1 mm)
const iso = (x, y, z) => `${f(250 + (x - y) * 0.866 * 1.5)} ${f(180 + (x + y) * 0.5 * 1.5 - z * 1.5)}`;
const box = (x0, y0, z0, x1, y1, z1, c) => `<path d="M${iso(x0, y0, z1)}L${iso(x1, y0, z1)}L${iso(x1, y1, z1)}L${iso(x0, y1, z1)}Z" fill="${c[0]}"/><path d="M${iso(x1, y0, z1)}L${iso(x1, y1, z1)}L${iso(x1, y1, z0)}L${iso(x1, y0, z0)}Z" fill="${c[1]}"/><path d="M${iso(x0, y1, z1)}L${iso(x1, y1, z1)}L${iso(x1, y1, z0)}L${iso(x0, y1, z0)}Z" fill="${c[2]}"/>`;
const wood = ["#e2c79a", "#b98d58", "#cda574"], wood2 = ["#d7b27c", "#a87a45", "#bf955f"], wood3 = ["#f0dcb4", "#8f6536", "#b07f45"];
const joint = box(0, 0, 0, 60, 60, 300, wood)
  + `<path d="M${iso(60, 20, 220)}L${iso(60, 40, 220)}L${iso(60, 40, 160)}L${iso(60, 20, 160)}Z" fill="#4a3a26"/><path d="M${iso(60, 20, 220)}L${iso(60, 40, 220)}L${iso(44, 40, 220)}L${iso(44, 20, 220)}Z" fill="#6e5636"/>`
  + box(130, 20, 160, 190, 40, 220, wood3) + box(190, 10, 150, 430, 50, 230, wood2)
  + `<g fill="none" stroke="${RED}" stroke-width="2.5" stroke-linecap="round"><path d="M${iso(122, 30, 190)}L${iso(72, 30, 190)}" stroke-dasharray="7 7"/><path d="M${iso(84, 30, 200)}L${iso(72, 30, 190)}L${iso(84, 30, 180)}" stroke-dasharray="none"/></g>`;

export default {
  id, name: "Japanese Minimal", category: "culture", register: "storytelling", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Noto+Serif+Thai:wght@400;500;600&display=swap",
  icons: [["leaf", "thin"]],
  routing: {
    useWhen: "งานคราฟต์ ร้านชา งานไม้ แบรนด์ที่ต้องการความนิ่ง ข้อความน้อย และพื้นที่ว่างมาก",
    fonts: "Zen Kaku Gothic New EN · Noto Serif Thai TH",
    grammar: "ข้อความอยู่ในหนึ่งในสามของหน้า เส้นแนวตั้งบางหนึ่งเส้น ตราแดงย้ายตำแหน่งทุกหน้า เอ็นโซ สวนหิน เสื่อทาทามิ",
    avoid: "ข้อความแน่นหลายคอลัมน์ สีสด และกราฟตัวเลขจำนวนมาก",
  },
  css: shellCss(id, { a1: RED, a2: K, a3: GOLD, bg0: P, bg1: "#fffefa", ink: K, muted: M, line: "rgba(38,50,56,.18)", soft: "#e7e3d9" },
    { display: '"Noto Serif Thai","Zen Kaku Gothic New",serif', stage: H, sans: '"Noto Serif Thai","Zen Kaku Gothic New",serif' }) + String.raw`
html${S}${S} .header{left:40px;top:26px;padding:0;background:none}
${S} .header .mark{width:26px;height:26px;min-width:26px;color:${RED}}
${S} .brand-text strong{font:500 13px/1.4 "Zen Kaku Gothic New",var(--sans);letter-spacing:.18em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} h1{font-size:42px;font-weight:500;line-height:1.5}
${S} h2{font-size:32px;font-weight:500;line-height:1.5}
${S} h3{font-size:20px;font-weight:600}
${S} p{font-size:17px;line-height:1.7;color:${M}}
${S} .jm-en{font:500 13px/1.6 "Zen Kaku Gothic New","Noto Serif Thai",sans-serif;letter-spacing:.24em;color:${RED};margin-bottom:10px}
${S} .jm-line{display:block;top:56px;width:1px;height:${H - 112}px;background:rgba(38,50,56,.4)}
${S} .jm-seal{z-index:2}
@keyframes jmIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none;filter:none}}
@keyframes jmInk{from{opacity:0;transform:scale(.94) rotate(-8deg)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:jmIn;animation-duration:1s}
${S} .slide.active .jm-ink[data-animate]{animation-name:jmInk;animation-duration:1.4s}

/* 1 · ensō */
${S} .jm-enso{left:660px;top:40px;width:600px;height:600px}
${S} .c1{left:350px;top:100px;width:340px;text-align:right}
${S} .c1 h1{font-size:40px;white-space:nowrap}
${S} .c1-foot{left:40px;top:520px;width:280px}
/* 2 · noren */
${S} .jm-noren{left:456px;top:40px;width:780px;height:580px}
html${S} .content .jm-cloth{top:470px;width:226px;text-align:center;color:#fff;font:500 23px/1.5 var(--display)}
${S} .jm-third{left:40px;width:360px}
/* 3 · stone garden */
${S} .jm-garden{left:0;top:0;width:1280px;height:${H}px}
${S} .jm-lab{width:auto;max-width:260px;background:${SAND};padding:6px 10px}
${S} .jm-lab b{display:block;font:500 13px/1.5 "Zen Kaku Gothic New","Noto Serif Thai",sans-serif;letter-spacing:.2em;color:#7a241f}
${S} .jm-lab h3{font-size:19px}
${S} .jm-lab p{font-size:15px;line-height:1.6}
/* 4 · tatami */
${S} .jm-tatami{left:0;top:0;width:1280px;height:${H}px}
${S} .jm-mat{width:520px}
${S} .jm-mat b{font:500 14px/1.5 "Zen Kaku Gothic New","Noto Serif Thai",sans-serif;letter-spacing:.16em;color:#7a241f}
${S} .jm-mat h3{font-size:22px;margin:2px 0}
${S} .jm-mat p{color:#3f4548;font-size:16px}
/* 5 · tea steps */
${S} .jm-diag{left:0;top:0;width:1280px;height:${H}px}
${S} .jm-step{width:300px;text-align:right}
${S} .jm-step h3{font-size:20px}${S} .jm-step h3 span{font:500 14px "Zen Kaku Gothic New","Noto Serif Thai",sans-serif;color:${RED};margin-right:10px;letter-spacing:.1em}
${S} .jm-step p{font-size:16px;line-height:1.55}
/* 6 · one poem */
${S} .jm-poem{left:890px;top:208px;width:350px}
${S} .jm-poem p{font:400 26px/1.9 var(--display);color:${K}}
${S} .jm-poem small{display:block;margin-top:22px;font-size:14px;color:${M}}
/* 7 · joinery */
${S} .jm-joint{left:520px;top:30px;width:720px;height:620px}
${S} .jm-note{width:340px;padding-top:12px;border-top:1px solid ${K}}
${S} .jm-note b{font:500 30px/1.3 "Zen Kaku Gothic New","Noto Serif Thai",sans-serif}${S} .jm-note b small{font-size:15px;margin-left:4px}
${S} .jm-note p{font-size:15px;line-height:1.6}
/* 8 · seal only */
${S} .jm-addr{left:340px;top:520px;width:600px;text-align:center}
${S} .jm-addr p{font-size:16px}

@media(max-width:720px){
  ${S} .jm-line{display:none}
  ${S} .content>.jm-seal{width:40px!important;height:40px!important;padding:0;margin:8px 22px;order:9}
  ${S} h1{font-size:34px}${S} h2{font-size:27px}
  ${S} .c1{text-align:left;order:-1}${S} .c1 h1{font-size:34px}
  ${S} .jm-enso{height:300px;padding:0}
  ${S} .jm-noren{display:none}
  html${S} .content .jm-cloth{background:${IND};margin:0 22px 8px;padding:16px 18px!important;text-align:left}
  ${S} .jm-third{order:-1}
  ${S} .jm-garden{height:260px;padding:0}
  ${S} .jm-tatami,${S} .jm-diag{display:none}
  ${S} .jm-mat{background:#ddd4ad;border-top:10px solid ${IND};margin:0 22px 10px;padding:14px 18px!important}
  ${S} .jm-tt{order:-1;text-align:left!important}${S} .jm-lab{text-align:left!important;margin:0 22px 8px;padding:10px 14px!important}
  ${S} .jm-step{text-align:left;border-left:1px solid ${K};margin:0 22px 0 30px;padding:4px 0 16px 18px!important}
  ${S} .jm-joint{height:300px;padding:0}
  ${S} .jm-poem p{font-size:22px}
}
`,
  slides: [
    s(1, "ห้องชาเปิดใหม่", `
${line(346)}
<svg class="d jm-enso jm-ink" data-animate viewBox="0 0 600 600" aria-hidden="true"><path d="${enso}" fill="${K}"/></svg>
<div class="c1"><p class="jm-en">KASUMI · 2570</p><h1 data-words>ชาหนึ่งถ้วย<br>ไม้หนึ่งชิ้น</h1></div>
<div class="c1-foot" data-animate><p>ห้องชาและโรงไม้ขนาดเล็กในซอยตัวอย่าง เชียงใหม่ เปิดชั้นเรียนแรกวันเสาร์ที่ 6 มีนาคม 2570</p></div>
${seal(1180, 590)}`),
    s(2, "สามผืนผ้า", `
${line(426)}
<svg class="d jm-noren" viewBox="0 0 780 580" aria-hidden="true"><rect x="0" y="10" width="780" height="14" rx="7" fill="#8a6a45"/>${[0, 1, 2].map((i) => { const x = 18 + i * 250; return `<path d="M${x} 24h226v520q-56 10-113 0t-113 0z" fill="${i === 1 ? "#7a2f2a" : IND}"/><path d="M${x + 113} 24v526" stroke="#000" stroke-opacity=".18" stroke-width="2"/><path d="M${x} 24h226v38H${x}z" fill="#000" fill-opacity=".16"/>${[40, 113, 186].map((d) => `<rect x="${x + d - 10}" y="2" width="20" height="30" rx="4" fill="${i === 1 ? "#6a2723" : "#223049"}"/>`).join("")}`; }).join("")}</svg>
${["ชาหนึ่งถ้วย", "ไม้หนึ่งชิ้น", "หนึ่งชั่วโมงเต็ม"].map((t, i) => `<p class="jm-cloth" data-animate style="left:${474 + i * 250}px">${t}</p>`).join("")}
<div class="jm-third" style="top:200px" data-animate><p class="jm-en">NOREN</p><h2 data-words>ผ่านผ้าสามผืน<br>ก่อนเข้าห้อง</h2><p style="margin-top:14px">ทุกชั้นเรียนมีของสามอย่างเท่านั้น ไม่มีโทรศัพท์บนเสื่อ</p></div>
${seal(358, 600)}`),
    s(3, "สวนหิน", `
<svg class="d jm-garden" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${garden}</svg>
${line(440)}
<div class="jm-third" style="top:110px" data-animate><p class="jm-en">KARESANSUI</p><h2 data-words>สามก้อน<br>สามงาน</h2><p style="margin-top:14px">วงคลื่นรอบหินบอกจำนวนรอบที่เปิดต่อสัปดาห์</p></div>
<div class="jm-lab" style="left:560px;top:390px" data-animate><b>4 รอบ</b><h3>ห้องชา</h3><p>รับรอบละ 6 คน นั่งพื้น</p></div>
<div class="jm-lab" style="left:1000px;top:440px" data-animate><b>3 รอบ</b><h3>โรงไม้</h3><p>เครื่องมือมือ 32 ชิ้น ไม่มีเครื่องจักร</p></div>
<div class="jm-lab" style="left:930px;top:44px;text-align:right" data-animate><b>2 รอบ</b><h3>ร้านเล็ก</h3><p>ถาดและถ้วยจากชั้นเรียน</p></div>
${seal(1196, 610, 36)}`),
    s(4, "ชั้นเรียนเดือนมีนาคม", `
<svg class="d jm-tatami" viewBox="0 0 1280 ${H}" aria-hidden="true"><rect width="1280" height="${H}" fill="#8f8661"/>${tatami}</svg>
<div class="jm-tt" style="left:44px;top:${V + 44}px;width:240px" data-animate><p class="jm-en" style="color:#7a241f">ROKUJŌ</p><h2 data-words>หกเสื่อ<br>สี่เสาร์</h2><p style="color:#3f4548;margin-top:10px">ห้องชาขนาด 6 เสื่อ รับรอบละ 6 คน ค่าเรียน 4 ครั้ง 4,800 บาท</p></div>
<div class="jm-mat" style="left:56px;top:84px" data-animate><b>6 มี.ค. 2570</b><h3>เดินสวน ล้างมือ นั่งให้นิ่ง</h3><p>ฝึกเข้าห้องและวางตัวบนเสื่อ</p></div>
<div class="jm-mat" style="left:696px;top:40px" data-animate><b>13 มี.ค. 2570</b><h3>ถือถ้วย ตีชา ยื่นถ้วย</h3><p>ชาเขียวเข้มหนึ่งถ้วยต่อคน</p></div>
<div class="jm-mat" style="left:376px;top:${V + 40}px" data-animate><b>20 มี.ค. 2570</b><h3>ไสไม้สักเก่าเป็นถาด</h3><p>ต่อขอบด้วยเดือยไม้ ไม่ใช้ตะปู</p></div>
<div class="jm-mat" style="left:376px;top:${2 * V + 40}px" data-animate><b>27 มี.ค. 2570</b><h3>ชงชาบนถาดที่ทำเอง</h3><p>ชวนคนในบ้านมาร่วมได้หนึ่งคน</p></div>
${seal(1098, 430, 64)}`),
    s(5, "ห้าขั้นตอน", `
<svg class="d jm-diag" viewBox="0 0 1280 ${H}" aria-hidden="true"><path d="M${node(0).join(" ")}L${node(4).join(" ")}" stroke="${K}" stroke-width="1"/>${steps.map((_, k) => `<circle cx="${node(k)[0]}" cy="${node(k)[1]}" r="${k === 3 ? 9 : 7}" fill="${k === 3 ? RED : P}" stroke="${k === 3 ? RED : K}" stroke-width="1.5"/>`).join("")}</svg>
${steps.map(([t, d], k) => `<div class="jm-step" data-animate style="left:${node(k)[0] - 324}px;top:${node(k)[1] + 6}px"><h3><span>0${k + 1}</span>${t}</h3><p>${d}</p></div>`).join("")}
<div class="jm-tt" style="left:840px;top:70px;width:380px;text-align:right" data-animate><p class="jm-en">TEMAE</p><h2 data-words>ชาหนึ่งถ้วย<br>ใช้ห้าขั้น</h2><p style="margin-top:10px">ทั้งหมดใช้เวลาราวสี่นาที ทุกขั้นช้าเท่ากัน</p></div>
${seal(70, 560)}`),
    s(6, "บทกลอนประจำห้อง", `
${line(852)}
<div class="jm-poem" data-animate><p>น้ำเดือดเบาเบา<br>ไอขาวลอยผ่านบานไม้<br>ถ้วยยังอุ่นมือ</p><small>เขียนไว้ที่ผนังห้องชา มีนาคม 2570</small></div>
${seal(160, 300, 52)}`),
    s(7, "งานไม้", `
${line(426)}
<svg class="d jm-joint" data-animate viewBox="0 0 720 620" role="img" aria-label="แบบเข้าไม้ คานมีเดือยหนา 20 มิลลิเมตร สูง 60 มิลลิเมตร ยาว 60 มิลลิเมตร เลื่อนเข้ารูเดือยในเสาขนาด 60 มิลลิเมตร"><g transform="translate(-124 287)">${joint}</g></svg>
<div class="jm-third" style="top:84px" data-animate><p class="jm-en">HOZO</p><h2 data-words>เดือยเลื่อนเข้า<br>ไม่ใช้ตะปู</h2></div>
<div class="jm-note" style="left:40px;top:290px" data-animate><b>20<small>มม.</small></b><p>ความหนาของเดือย เท่ากับหนึ่งในสามของเสา</p></div>
<div class="jm-note" style="left:40px;top:410px" data-animate><b>60<small>มม.</small></b><p>ความลึกของรู เดือยต้องสั้นกว่ารู 1 มม. ให้กาวมีที่อยู่</p></div>
<div class="jm-note" style="left:40px;top:530px" data-animate><p>ไม้สักเก่าจากบ้านรื้อในลำพูน ผึ่งไว้หนึ่งปีก่อนใช้</p></div>
${seal(1160, 52)}`),
    s(8, "ติดต่อ", `
<svg class="d jm-ink" data-animate style="left:540px;top:150px;width:200px;height:200px" viewBox="0 0 40 40" role="img" aria-label="ตราประทับ KASUMI WORKS"><rect width="40" height="40" rx="3" fill="${RED}"/><g fill="none" stroke="${P}" stroke-width="2.2" stroke-linecap="square"><path d="M6 6h28v28H6z"/><path d="M13 13h14M20 13v14M11 27h18"/></g></svg>
<div class="jm-addr" data-animate><p>88/3 ซอยตัวอย่าง ตำบลสุเทพ เชียงใหม่ · เปิดทุกวันเสาร์ 9:00–15:00 · จองที่ 053 000 388</p></div>`),
  ].join("\n"),
};
