// Music Album: every slide is a square sleeve anchored on one side with the record sliding out of it
// by a different amount (a sliver, half, all the way). The deck walks through one album: tracks, a waveform
// with lyric cues, the mixing desk, liner notes, the tour cable and the runout groove.
import { shellCss, slide } from "./_shell.mjs";
const id = "musicalbum", S = `[data-style="${id}"]`;
const L = "#a3e635", I = "#312e81", P = "#f472b6", BG = "#111018", INK = "#fbf7ff", MU = "#c6bddc", V = "#0b0a10";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "ma " + cls, brand: "ECHO ROOM 27 · ตัวอย่าง", section, foot: "อัลบั้ม น้ำขึ้นตอนตีสาม · ออก 27 มี.ค. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f1 = (v) => v.toFixed(1);
// record: grooves, label, spindle
let vid = 0;
const vinyl = (cx, cy, r, lab = P) => {
  let g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${V}"/>`;
  const gid = "mav" + vid++; g += `<radialGradient id="${gid}" r=".055" spreadMethod="repeat"><stop offset=".7" stop-color="${V}"/><stop offset=".85" stop-color="#2a2635"/><stop offset="1" stop-color="${V}"/></radialGradient><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.96)}" fill="url(#${gid})"/>`;
  return g + `<path d="M${f1(cx - r * 0.7)} ${f1(cy - r * 0.7)}A${r} ${r} 0 0 1 ${f1(cx + r * 0.2)} ${f1(cy - r * 0.98)}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="${f1(r * 0.12)}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.33)}" fill="${lab}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.26)}" fill="none" stroke="${V}" stroke-opacity=".35"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.03 + 3)}" fill="${BG}"/>`;
};
// sleeve art: tide lines under a pink moon, seed shifts the waves
const art = (sz, seed = 0) => {
  let g = `<rect width="${sz}" height="${sz}" fill="${I}"/><circle cx="${f1(sz * 0.66)}" cy="${f1(sz * 0.3)}" r="${f1(sz * 0.16)}" fill="${P}"/>`;
  for (let k = 0; k < 8; k++) {
    const y0 = sz * (0.5 + k * 0.064);
    const yy = (x) => Math.round(y0 + Math.sin(x / sz * 9 + k * 0.8 + seed) * sz * 0.018 * (1 + k * 0.15));
    let d = `M0 ${yy(0)}`;
    for (let i = 1; i <= 10; i++) { const x0 = (sz * (i - 1)) / 10, x1 = (sz * i) / 10, xm = (x0 + x1) / 2; d += `Q${Math.round(xm)} ${Math.round(2 * yy(xm) - (yy(x0) + yy(x1)) / 2)} ${Math.round(x1)} ${yy(x1)}`; }
    g += `<path d="${d}" fill="none" stroke="${k % 3 ? L : INK}" stroke-opacity="${f1(0.35 + k * 0.06)}" stroke-width="${f1(sz * 0.006 + 1)}"/>`;
  }
  return g + `<rect x="${f1(sz * 0.06)}" y="${f1(sz * 0.06)}" width="${f1(sz * 0.88)}" height="${f1(sz * 0.88)}" fill="none" stroke="${INK}" stroke-opacity=".25"/>`;
};
// sleeve + record; dir = which way the record slides out
const sleeve = (cls, sz, peek, dir, lab, seed, label = "") => {
  const r = sz * 0.47, W = dir === "u" ? sz : sz + peek, H = dir === "u" ? sz + peek : sz;
  const rec = dir === "r" ? vinyl(sz / 2 + peek, sz / 2, r, lab) : dir === "l" ? vinyl(sz / 2, sz / 2, r, lab) : vinyl(sz / 2, sz / 2, r, lab);
  const off = dir === "l" ? `translate(${peek} 0)` : dir === "u" ? `translate(0 ${peek})` : "";
  return `<svg class="d sl ${cls}" viewBox="0 0 ${W} ${H}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><g class="rec">${rec}</g><g transform="${off}">${art(sz, seed)}</g></svg>`;
};
const sideA = [["ไฟถนนดวงสุดท้าย", "4:12"], ["รถไฟเที่ยวเช้า", "3:38"], ["น้ำขึ้นตอนตีสาม", "5:01"], ["ห้องข้างบน", "3:20"], ["จดหมายไม่ได้ส่ง", "4:45"]];
const sideB = [["เกาะที่ไม่มีชื่อ", "3:55"], ["ระยะทางเจ็ดนาที", "6:10"], ["เสียงพัดลม", "2:48"], ["เธอยังไม่หลับ", "4:30"], ["คลื่นลูกสุดท้าย", "5:22"]];
const sec = (d) => { const [m, x] = d.split(":"); return +m * 60 + +x; };
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
const totA = sideA.reduce((a, [, d]) => a + sec(d), 0), totB = sideB.reduce((a, [, d]) => a + sec(d), 0);
// waveform of track 3 (5:01 = 301 s)
const wx = (t) => 40 + (t / 301) * 1200;
const env = (u) => 0.25 + 0.55 * Math.max(0, Math.sin(u * Math.PI)) + (u > 0.42 && u < 0.62 ? 0.25 : 0) + (u > 0.8 && u < 0.93 ? 0.3 : 0);
const wave = Array.from({ length: 150 }, (_, i) => { const u = i / 149, a = Math.abs(Math.sin(i * 0.37) * 0.5 + Math.sin(i * 0.11 + 1) * 0.35 + Math.sin(i * 1.7) * 0.15) * env(u); const h = 8 + a * 150; return `M${f1(40 + i * 8.05)} ${f1(330 - h)}v${f1(h * 2)}`; }).join("");
const cues = [[18, "ไฟถนนดับทีละดวง", "ท่อนแรก"], [65, "เธอยังไม่หลับ ฉันก็ยังไม่ไป", "ท่อนสอง"], [130, "น้ำขึ้นตอนตีสาม พาเราไปไกลกว่าเดิม", "ฮุก"], [225, "เงียบจนได้ยินคลื่น", "ท่อนแยก"], [262, "น้ำขึ้นอีกครั้ง", "ฮุกสุดท้าย"]];
// mixer: hours recorded per channel
const ch = [["กลอง", 42], ["เบส", 28], ["กีตาร์", 64], ["คีย์บอร์ด", 36], ["ร้องนำ", 51], ["คอรัส", 18], ["เครื่องสาย", 12], ["ซินธ์", 30]];
const hrsTot = ch.reduce((a, [, v]) => a + v, 0); // 281
// tour amps
const amps = [["กรุงเทพฯ", "4 เม.ย.", "โรงละครริมน้ำตัวอย่าง", 60, 400], ["เชียงใหม่", "11 เม.ย.", "ลานไม้สักตัวอย่าง", 300, 190], ["ขอนแก่น", "18 เม.ย.", "หอประชุมตัวอย่าง", 540, 400], ["หาดใหญ่", "25 เม.ย.", "โกดังดนตรีตัวอย่าง", 780, 190], ["ภูเก็ต", "2 พ.ค.", "เวทีชายหาดตัวอย่าง", 1020, 400]];
const amp = (x, y) => { let g = `<rect x="${x}" y="${y}" width="140" height="110" rx="8" fill="#26222f" stroke="#4a4458" stroke-width="2"/><rect x="${x + 10}" y="${y + 10}" width="120" height="20" rx="3" fill="#3a3448"/>`; for (let k = 0; k < 4; k++) g += `<circle cx="${x + 24 + k * 22}" cy="${y + 20}" r="5" fill="${INK}"/>`; g += `<circle cx="${x + 120}" cy="${y + 20}" r="4" fill="${L}"/><rect x="${x + 10}" y="${y + 38}" width="120" height="62" rx="4" fill="${V}"/>`; return g + `<rect x="${x + 12}" y="${y + 40}" width="116" height="58" fill="url(#magrl)"/>`; };
const cable = amps.slice(1).map(([, , , x, y], i) => { const [, , , px, py] = amps[i]; const ax = px + 130, ay = py + 20, bx = x + 10, by = y + 20; return `M${ax} ${ay}C${ax + 60} ${Math.max(ay, by) + 170} ${bx - 60} ${Math.max(ay, by) + 170} ${bx} ${by}`; }).join("");
// genre discs, area = share
const genres = [["ซิตี้ป๊อป", 40, L], ["ดรีมป๊อป", 30, P], ["โพสต์ร็อก", 20, "#818cf8"], ["ลูกทุ่งอิเล็กทรอนิกส์", 10, "#fbbf24"]];
const gpos = [[780, 290], [990, 250], [920, 470], [1130, 450]];
const gr = (p) => 210 * Math.sqrt(p / 40);
const etch = "ER27-001-A · CUT AT ROOM 27 · TIDE AT 3 AM · THANK YOU FOR LISTENING TO THE END · ";

export default {
  id, name: "Music Album", category: "event", register: "storytelling", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Noto+Sans+Thai:wght@400;500;700&display=swap",
  icons: [["vinyl-record", "fill"]],
  routing: {
    useWhen: "เปิดตัวอัลบั้ม ซิงเกิล ทัวร์คอนเสิร์ต และเรื่องเล่าของวงดนตรีหรือค่ายเพลง",
    fonts: "Syne EN · Noto Sans Thai TH",
    grammar: "ปกแผ่นเสียงสี่เหลี่ยมยึดด้านหนึ่ง แผ่นไวนิลโผล่ออกมามากน้อยต่างกันทุกหน้า คลื่นเสียงเต็มหน้าพร้อมเนื้อร้อง มิกเซอร์ สายแจ็กเชื่อมแอมป์ ร่องท้ายแผ่น",
    avoid: "รายงานตัวเลขแน่น งานราชการ และตารางยาว",
  },
  css: shellCss(id, { a1: L, a2: I, a3: P, bg0: BG, bg1: "#1e1a35", ink: INK, muted: MU, line: "rgba(163,230,53,.3)", soft: "#302a50" },
    { display: '"Syne","Noto Sans Thai",sans-serif', stage: 660, sans: '"Noto Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
${S} h1,${S} h2,${S} h3{font-family:"Noto Sans Thai",sans-serif;font-weight:700}
${S} h1{font-size:56px}${S} h2{font-size:40px}${S} h3{font-size:20px}
${S} p{font-size:17px}
${S} .sy{font-family:"Syne","Noto Sans Thai",sans-serif;font-weight:800;letter-spacing:-.01em}
${S} .sl{overflow:visible}
html${S}${S} .header{right:40px;left:auto;top:20px;padding:0;text-align:right}
${S} .header .brand{flex-direction:row-reverse;gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:50%;background:${L};color:${V}}
${S} .brand-text strong{font:800 14px/1.3 "Syne","Noto Sans Thai",sans-serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{height:60px;right:40px;color:${MU}}
@keyframes maIn{from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:maIn;animation-duration:.7s}
${S} .slide.active [data-words] .w{animation-name:maIn}
${S} .spin .rec{transform-box:fill-box;transform-origin:center;animation:maSpin 9s linear infinite}
@keyframes maSpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){${S} .spin .rec{animation:none}}

/* 1 cover */
${S} .c1-s{left:-40px;top:10px;width:800px;height:640px}
${S} .c1-t{left:810px;top:114px;width:440px}
${S} .c1-t .sy{display:block;font-size:76px;line-height:1.05;color:${L}}
${S} .c1-t h1{font-size:46px;margin-top:22px}
${S} .c1-t p{margin-top:12px;color:${MU}}
${S} .c1-d{left:810px;top:520px;width:440px;display:flex;gap:28px;border-top:1px solid ${MU};padding-top:14px}
${S} .c1-d b{display:block;font:800 26px/1.3 "Syne","Noto Sans Thai",sans-serif}
${S} .c1-d span{font-size:15px;color:${MU}}
/* 2 tracks */
${S} .t2-s{left:820px;top:150px;width:460px;height:290px}
${S} .p2-t{left:60px;top:60px;width:700px}
${S} .sd{top:170px;width:350px}
${S} .sd h3{font:800 22px/1.3 "Syne","Noto Sans Thai",sans-serif;color:${L};display:flex;justify-content:space-between;border-bottom:2px solid ${L};padding-bottom:6px}
${S} .sd h3 span{font-size:16px;color:${MU}}
${S} .sd ol{margin:0;padding:0;list-style:none}
${S} .sd li{display:grid;grid-template-columns:34px 1fr auto;gap:8px;padding:11px 0;border-bottom:1px solid #2c2840;font-size:18px}
${S} .sd li i{font:700 15px/1.6 "Syne","Noto Sans Thai",sans-serif;font-style:normal;color:${MU}}
${S} .sd li b{font:700 16px/1.6 "Syne","Noto Sans Thai",sans-serif}
${S} .sd li.hit{color:${P}}
${S} .p2-n{left:820px;top:470px;width:400px;color:${MU}}
/* 3 waveform */
${S} .w3-s{left:40px;top:24px;width:190px;height:140px}
${S} .p3-t{left:250px;top:50px;width:760px}
${S} .p3-t p{color:${MU};margin-top:4px}
${S} .wf{left:0;top:110px;width:1280px;height:440px}
${S} .wf text{font:700 14px "Syne","Noto Sans Thai",sans-serif;fill:${MU}}
${S} .cue{width:230px;font-size:16px;line-height:1.45;padding-left:12px;border-left:2px solid ${L}}
${S} .cue small{display:block;font:700 14px "Syne","Noto Sans Thai",sans-serif;color:${L}}
${S} .cue.dn{top:560px}${S} .cue.up{top:150px}
${S} .cue.hk{border-color:${P}}${S} .cue.hk small{color:${P}}
/* 4 mixer */
${S} .mx{left:40px;top:150px;width:880px;height:440px}
${S} .p4-t{left:60px;top:54px;width:760px}
${S} .p4-t p{color:${MU};margin-top:4px}
${S} .mxl{left:40px;top:598px;width:880px;display:grid;grid-template-columns:repeat(8,1fr);text-align:center;font-size:15px}
${S} .mxl b{display:block;font:800 18px/1.3 "Syne","Noto Sans Thai",sans-serif;color:${L}}
${S} .m4-s{left:960px;top:170px;width:480px;height:300px}
${S} .p4-n{left:960px;top:500px;width:290px;color:${MU}}
${S} .p4-n b{display:block;font:800 52px/1.3 "Syne","Noto Sans Thai",sans-serif;color:${INK}}
/* 5 liner */
${S} .ln-s{left:430px;top:60px;width:420px;height:560px}
${S} .lc{width:370px;columns:2;column-gap:22px;font-size:15px;line-height:1.5;color:${MU}}
${S} .lc h3{font-size:15px;color:${INK};break-after:avoid;column-span:none}
${S} .lc p{font-size:15px;margin-bottom:8px}
${S} .p5-t{left:40px;top:44px;width:360px}
${S} .p5-q{left:880px;top:560px;width:360px;font-size:20px;line-height:1.6;color:${INK}}
/* 6 tour */
${S} .tr{left:0;top:0;width:1280px;height:660px}
${S} .p6-t{left:60px;top:44px;width:560px}
${S} .p6-t p{color:${MU};margin-top:4px}
${S} .am{width:170px;font-size:15px;line-height:1.45;color:${MU}}
${S} .am b{display:block;font-size:18px;color:${INK}}
${S} .am small{font:800 15px "Syne","Noto Sans Thai",sans-serif;color:${L}}
${S} .t6-s{left:1100px;top:70px;width:180px;height:140px}
/* 7 genre */
${S} .gd{left:540px;top:20px;width:740px;height:640px}
${S} .p7-t{left:60px;top:60px;width:460px}
${S} .gl{left:60px;top:200px;width:420px;list-style:none;margin:0;padding:0}
${S} .gl li{display:grid;grid-template-columns:24px 1fr auto;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #2c2840;font-size:18px}
${S} .gl i{width:20px;height:20px;border-radius:50%;background:var(--c)}
${S} .gl b{font:800 24px/1.3 "Syne","Noto Sans Thai",sans-serif}
${S} .g7-s{left:60px;top:430px;width:300px;height:210px}
/* 8 runout */
${S} .ro .rec{transform-box:view-box;transform-origin:50% 50%}
${S} .ro{left:600px;top:20px;width:620px;height:620px}
${S} .ro text{font:700 15px "Syne","Noto Sans Thai",sans-serif;letter-spacing:.18em;fill:#8f88a3}
${S} .p8-t{left:60px;top:150px;width:500px}
${S} .p8-t p{color:${MU};margin-top:14px}
${S} .p8-o{left:60px;top:420px;width:500px;display:flex;gap:16px;align-items:center}
${S} .p8-o b{font:800 46px/1.3 "Syne","Noto Sans Thai",sans-serif;color:${L}}
${S} .p8-o span{font-size:16px;color:${MU}}

@media(max-width:720px){
  html${S}${S}${S} .header{text-align:left}${S} .header .brand{flex-direction:row}
  ${S} h1{font-size:38px}${S} h2{font-size:30px}
  ${S} .c1-s{height:300px;padding:0 0 0 22px}${S} .c1-t .sy{font-size:52px}
  ${S} .c1-d{margin:0 22px;flex-wrap:wrap}
  ${S} .t2-s,${S} .m4-s,${S} .t6-s,${S} .g7-s,${S} .w3-s{display:none}
  ${S} .wf{height:260px;padding:0}${S} .cue.up,${S} .cue.dn{margin:4px 22px}
  ${S} .mx{height:240px;padding:0}${S} .mxl{grid-template-columns:repeat(4,1fr);gap:8px}
  ${S} .ln-s{height:360px;padding:0}${S} .lc{width:auto}${S} .p5-q{font-size:18px}
  ${S} .tr{display:none}${S} .am{order:2}
  ${S} .gd{height:340px;padding:0;order:3}
  ${S} .ro{height:340px;padding:0;order:3}${S} .p8-o{flex-wrap:wrap}
}
`,
  slides: [
    s(1, "spin", "ปกอัลบั้ม", `
${sleeve("c1-s", 640, 160, "r", P, 0, "ปกอัลบั้มน้ำขึ้นตอนตีสาม ภาพพระจันทร์สีชมพูเหนือเส้นคลื่น แผ่นเสียงโผล่ออกด้านขวา")}
<div class="c1-t"><span class="sy" data-animate>ECHO<br>ROOM 27</span><h1 data-words>น้ำขึ้นตอนตีสาม</h1><p data-animate>อัลบั้มเต็มชุดที่สอง สิบเพลงที่เขียนระหว่างเช่าห้องริมแม่น้ำหนึ่งปี</p></div>
<div class="c1-d" data-animate><div><b>27.03.70</b><span>วันออกอัลบั้ม</span></div><div><b>10</b><span>เพลง</span></div><div><b>${mmss(totA + totB)}</b><span>ความยาวรวม</span></div></div>`),
    s(2, "", "รายชื่อเพลง", `
${sleeve("t2-s", 290, 170, "l", L, 1.3)}
<h2 class="p2-t" data-words>สองหน้า สิบเพลง</h2>
<div class="sd" style="left:60px" data-animate><h3>SIDE A <span>${mmss(totA)}</span></h3><ol>${sideA.map(([t, d], i) => `<li class="${i === 2 ? "hit" : ""}"><i>A${i + 1}</i>${t}<b>${d}</b></li>`).join("")}</ol></div>
<div class="sd" style="left:440px" data-animate><h3>SIDE B <span>${mmss(totB)}</span></h3><ol>${sideB.map(([t, d], i) => `<li><i>B${i + 1}</i>${t}<b>${d}</b></li>`).join("")}</ol></div>
<p class="p2-n" data-animate>เพลง A3 เป็นซิงเกิลแรก ปล่อยก่อนอัลบั้มสามสัปดาห์ในวันที่ 6 มีนาคม 2570</p>`),
    s(3, "", "ซิงเกิลแรก", `
${sleeve("w3-s", 140, 50, "l", P, 2.1)}
<div class="p3-t"><h2 data-words>น้ำขึ้นตอนตีสาม · 5:01</h2><p data-animate>คลื่นเสียงทั้งเพลง ฮุกมาสองครั้ง ครั้งที่สองดังกว่าและยาวกว่า</p></div>
<svg class="d wf" viewBox="0 110 1280 440" role="img" aria-label="คลื่นเสียงเพลงน้ำขึ้นตอนตีสาม ยาว 5 นาที 1 วินาที ช่วงดังที่สุดคือฮุกที่นาที 2:10 และ 4:22"><rect x="${wx(130)}" y="150" width="${f1(wx(190) - wx(130))}" height="360" fill="${P}" opacity=".1"/><rect x="${wx(262)}" y="150" width="${f1(wx(288) - wx(262))}" height="360" fill="${P}" opacity=".1"/>
<path d="${wave}" stroke="${L}" stroke-width="4.4" stroke-linecap="round"/>
${cues.map(([t], i) => `<line x1="${f1(wx(t))}" x2="${f1(wx(t))}" y1="${i % 2 ? 150 : 330}" y2="${i % 2 ? 330 : 556}" stroke="${i === 2 || i === 4 ? P : INK}" stroke-width="2" stroke-dasharray="3 4"/>`).join("")}
${[0, 60, 120, 180, 240, 300].map((t) => `<text x="${f1(wx(t))}" y="545" text-anchor="middle" aria-hidden="true">${mmss(t)}</text>`).join("")}</svg>
${cues.map(([t, l, k], i) => `<div class="cue ${i % 2 ? "up" : "dn"}${i === 2 || i === 4 ? " hk" : ""}" style="left:${f1(Math.min(wx(t), 1030))}px" data-animate><small>${mmss(t)} · ${k}</small>${l}</div>`).join("")}`),
    s(4, "spin", "ห้องอัด", `
<div class="p4-t"><h2 data-words>281 ชั่วโมงในห้องอัด</h2><p data-animate>ตำแหน่งเฟดเดอร์คือจำนวนชั่วโมงที่อัดแต่ละเครื่องดนตรี</p></div>
<svg class="d mx" viewBox="0 0 880 440" role="img" aria-label="มิกเซอร์ 8 แชนเนล ${ch.map(([n, v]) => `${n} ${v} ชั่วโมง`).join(" ")}"><rect width="880" height="440" rx="14" fill="#1c1928" stroke="#3a3448" stroke-width="2"/>
${ch.map(([, v], i) => { const x = 20 + i * 106, y = 400 - (v / 64) * 250; return `<rect x="${x}" y="16" width="96" height="408" rx="8" fill="#26222f"/>${[50, 96].map((cy, k) => `<circle cx="${x + 48}" cy="${cy}" r="17" fill="${V}" stroke="#4a4458" stroke-width="2"/><line x1="${x + 48}" y1="${cy}" x2="${f1(x + 48 + 13 * Math.cos(-2.4 + (v / 64) * 3.2 + k))}" y2="${f1(cy + 13 * Math.sin(-2.4 + (v / 64) * 3.2 + k))}" stroke="${k ? P : L}" stroke-width="3" stroke-linecap="round"/>`).join("")}<rect x="${x + 45}" y="140" width="6" height="270" rx="3" fill="${V}"/><path d="M${x + 24} 150h12m-12 60h12m-12 60h12m-12 60h12m-12 60h12" stroke="#4a4458" stroke-width="2"/><rect x="${x + 64}" y="${f1(y)}" width="8" height="${f1(400 - y)}" rx="3" fill="${v === 64 ? P : L}" opacity=".7"/><rect x="${x + 26}" y="${f1(y - 14)}" width="44" height="28" rx="4" fill="#d9d4e6" stroke="${V}" stroke-width="2"/><line x1="${x + 30}" x2="${x + 66}" y1="${f1(y)}" y2="${f1(y)}" stroke="${V}" stroke-width="3"/>`; }).join("")}</svg>
<div class="mxl" data-animate>${ch.map(([n, v]) => `<span><b>${v}</b>${n}</span>`).join("")}</div>
${sleeve("m4-s", 300, 180, "r", L, 3.7)}
<div class="p4-n" data-animate><b>64 ชม.</b>กีตาร์ใช้เวลามากที่สุด เพราะอัดสดพร้อมกลองทุกเทค</div>`),
    s(5, "", "เครดิต", `
<svg class="d ln-s" viewBox="0 0 420 560" role="img" aria-label="ภาพหลังปกแบบภาพถ่ายสีคู่ ห้องอัดริมน้ำ มีไมโครโฟนตั้งพื้นและโคมไฟ แผ่นเสียงโผล่ด้านบน"><defs><linearGradient id="mada" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P}"/><stop offset="1" stop-color="${I}"/></linearGradient><pattern id="magr" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="none"/><circle cx="1" cy="1" r=".8" fill="#000" opacity=".25"/></pattern></defs>
<g class="rec">${vinyl(210, 196, 196, L)}</g><g transform="translate(0 140)"><rect width="420" height="420" fill="url(#mada)"/>${Array.from({ length: 9 }, (_, k) => `<rect x="40" y="${40 + k * 18}" width="200" height="9" fill="${INK}" opacity="${f1(0.55 - k * 0.04)}"/>`).join("")}<rect x="0" y="330" width="420" height="90" fill="${I}"/>
<path d="M300 330V170M300 170l-40-30M282 120a22 28 0 1 0 44 0a22 28 0 1 0-44 0M280 330h40" stroke="${V}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 330V240l40-40h40" stroke="${V}" stroke-width="6" fill="none"/><path d="M150 200l30-20 20 40z" fill="${V}"/><rect width="420" height="420" fill="url(#magr)"/></g></svg>
<div class="p5-t"><h2 data-words>คนที่อยู่<br>ในห้องนั้น</h2></div>
<div class="lc" style="left:40px;top:190px" data-animate><h3>ECHO ROOM 27</h3><p>ฟ้า · ร้อง กีตาร์<br>ต้น · เบส<br>นุ่น · คีย์บอร์ด<br>เก่ง · กลอง</p><h3>รับเชิญ</h3><p>วงเครื่องสายสี่ชิ้น ในเพลง B2 และ B5</p><h3>เขียนเพลง</h3><p>ฟ้า ทุกเพลง ยกเว้น B3 เขียนร่วมกับต้น</p><h3>บันทึกเสียง</h3><p>ห้องอัดริมน้ำ บางกระเจ้า มิ.ย.–ต.ค. 2569</p></div>
<div class="lc" style="left:880px;top:110px" data-animate><h3>โปรดิวเซอร์</h3><p>วิน รัตนกุล</p><h3>มิกซ์</h3><p>ปิ่น วงศ์ดี สตูดิโอตัวอย่าง</p><h3>มาสเตอร์</h3><p>สองชุด สำหรับสตรีมมิงและแผ่นเสียง</p><h3>ภาพปก</h3><p>ถ่ายจากหน้าต่างห้องอัด ตีสามสิบนาที</p><h3>ขอบคุณ</h3><p>เจ้าของห้องเช่าที่ไม่เคยบ่นเรื่องเสียงกลอง</p></div>
<p class="p5-q" data-animate>“ทุกเพลงอัดเสร็จก่อนน้ำลง”</p>`),
    s(6, "", "ทัวร์", `
<svg class="d tr" viewBox="0 0 1280 660" role="img" aria-label="ทัวร์ 5 เมือง ต่อด้วยสายแจ็กจากแอมป์ถึงแอมป์ กรุงเทพฯ เชียงใหม่ ขอนแก่น หาดใหญ่ ภูเก็ต"><defs><pattern id="magrl" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2" fill="#3a3448"/></pattern></defs><path d="${cable}" fill="none" stroke="${V}" stroke-width="12" stroke-linecap="round"/><path d="${cable}" fill="none" stroke="${L}" stroke-width="6" stroke-linecap="round"/>
${amps.map(([, , , x, y]) => amp(x, y) + `<rect x="${x + 124}" y="${y + 14}" width="14" height="12" rx="2" fill="#c9c3d6"/><rect x="${x + 2}" y="${y + 14}" width="14" height="12" rx="2" fill="#c9c3d6"/>`).join("")}</svg>
<div class="p6-t"><h2 data-words>ทัวร์ห้าเมือง<br>สายเดียวกัน</h2><p data-animate>เมษายน–พฤษภาคม 2570 บัตรทุกรอบ 990 บาท</p></div>
${amps.map(([c, d, v, x, y]) => `<div class="am" style="left:${x}px;top:${y + 120}px" data-animate><small>${d}</small><b>${c}</b>${v}</div>`).join("")}
${sleeve("t6-s", 140, 40, "l", P, 4.4)}`),
    s(7, "", "แนวเพลง", `
<div class="p7-t"><h2 data-words>สี่แนวที่ผสม<br>อยู่ในแผ่นเดียว</h2></div>
<ul class="gl" data-animate>${genres.map(([g, p, c]) => `<li style="--c:${c}"><i></i>${g}<b>${p}%</b></li>`).join("")}</ul>
<svg class="d gd" viewBox="540 20 740 640" role="img" aria-label="วงกลมซ้อนกัน พื้นที่ตามสัดส่วน ${genres.map(([g, p]) => `${g} ${p}%`).join(" ")}">${genres.map(([, p, c], i) => `<circle cx="${gpos[i][0]}" cy="${gpos[i][1]}" r="${f1(gr(p))}" fill="${c}" opacity=".78" style="mix-blend-mode:screen"/>`).join("")}</svg>
${sleeve("g7-s", 210, 90, "r", I, 5.2)}`),
    s(8, "spin", "พรีออร์เดอร์", `
<svg class="d ro" viewBox="0 0 620 620" role="img" aria-label="แผ่นเสียงทั้งแผ่นพร้อมตัวอักษรสลักในร่องท้ายแผ่น"><defs><path id="maring" d="M310 128a182 182 0 1 1 0 364a182 182 0 1 1 0-364"/></defs><g class="rec">${vinyl(310, 310, 300, P)}<text aria-hidden="true"><textPath href="#maring" textLength="1140">${etch}</textPath></text></g><circle cx="310" cy="310" r="99" fill="${P}"/><circle cx="310" cy="310" r="12" fill="${BG}"/></svg>
<div class="p8-t"><h2 data-words>ฟังจนถึงร่องสุดท้าย</h2><p data-animate>แผ่นเสียงสีดำ 180 กรัม พิมพ์ 1,000 แผ่น มีลายเซ็นทั้งวงในซอง แผ่นที่ 1–200</p></div>
<div class="p8-o" data-animate><b>1,290 บาท</b><span>สั่งจองได้ตั้งแต่ 1 มีนาคม 2570<br>จัดส่งวันออกอัลบั้ม 27 มีนาคม</span></div>`),
  ].join("\n"),
};
