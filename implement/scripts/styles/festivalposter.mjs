// Festival Poster: a type wall. Condensed Latin lines are stretched to the full width so every slide reads edge to edge,
// and the Thai details live as small labels in the gaps between the lines. No cards; colour stripes, arcs, a wheel,
// a wristband and road signs carry the rest.
import { shellCss, slide } from "./_shell.mjs";
const id = "festivalposter", S = `[data-style="${id}"]`;
const O = "#f97316", M = "#be185d", Y = "#facc15", K = "#3b1624", C = "#fff1e6", PK = "#f9a8d4";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "fp " + cls, brand: "SUNSET COMMONS · ตัวอย่าง", section, foot: "12–14 มีนาคม 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const r1 = (x) => +x.toFixed(1);
// one justified line: Anton caps are about 0.88 em tall, so the em size follows the line height
const tl = (t, x, y, w, h, fill) => `<text x="${x}" y="${y + h}" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-size="${r1(h / .88)}" fill="${fill}">${t}</text>`;
const wall = (lines, extra = "", ratio = "") => `<svg class="d art" viewBox="0 0 1280 656"${ratio} aria-hidden="true"><g font-family="Anton">${lines}</g>${extra}</svg>`;

// 3 · line-up arch, bigger names on the outer rings
const AX = 640, AY = 700;
const tiers = [[540, 62, Y, "THE MANGO MOTEL · RIVER QUEENS"], [448, 44, O, "SODA PARADE · NIGHT FERRY · KHAO NIAO"], [364, 32, C, "BLUE TUK TUK · SAI MOK · PALM ORCHESTRA"], [290, 24, PK, "PAPER BOATS · LITTLE MONSOON · OCHRE · FOG"]];
const arch = tiers.map(([r, fs, c, t], i) => `<path id="fa${i}" d="M${AX - r} ${AY}A${r} ${r} 0 0 1 ${AX + r} ${AY}" fill="none"/><text font-family="Anton" font-size="${fs}" fill="${c}"><textPath href="#fa${i}" startOffset="7%" textLength="${r1(Math.PI * r * .86)}" lengthAdjust="spacing">${t}</textPath></text>`).join("");
const shell = Array.from({ length: 5 }, (_, i) => `<path d="M${AX - 220 + i * 30} ${AY}A${220 - i * 30} ${220 - i * 30} 0 0 1 ${AX + 220 - i * 30} ${AY}" fill="${i % 2 ? M : O}"/>`).join("");

// 5 · sixty food stalls, segment angle follows the count
const food = [["อีสานและข้าว", "ส้มตำ ไก่ย่าง ข้าวเหนียว", 14, O], ["ของหวาน", "บิงซู ขนมไทย ไอศกรีมกะทิ", 12, Y], ["เส้น", "ก๋วยเตี๋ยวเรือ ผัดไทย", 10, PK], ["เครื่องดื่ม", "ชา กาแฟ น้ำผลไม้", 9, C], ["ทะเล", "หอยทอด กุ้งเผา", 8, M], ["มังสวิรัติ", "เต้าหู้ เห็ด ผักย่าง", 7, "#fb923c"]];
const WX = 320, WY = 350, WR = 270, WI = 92;
let acc = 0;
const P = (a, r) => [r1(WX + r * Math.sin(a)), r1(WY - r * Math.cos(a))];
const wheel = food.map(([, , v, c]) => {
  const a0 = acc / 60 * 2 * Math.PI, a1 = (acc += v) / 60 * 2 * Math.PI, big = a1 - a0 > Math.PI ? 1 : 0, mid = (a0 + a1) / 2;
  const [x0, y0] = P(a0, WR), [x1, y1] = P(a1, WR), [x2, y2] = P(a1, WI), [x3, y3] = P(a0, WI), [tx, ty] = P(mid, (WR + WI) / 2);
  return `<path d="M${x0} ${y0}A${WR} ${WR} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${WI} ${WI} 0 ${big} 0 ${x3} ${y3}z" fill="${c}" stroke="${K}" stroke-width="5"/><text x="${tx}" y="${ty + 14}" text-anchor="middle" font-family="Anton" font-size="40" fill="${c === M ? C : K}">${v}</text>`;
}).join("");

// 6 · the queue is a wristband; five checkpoints sit on its centre line
const qy = (x) => r1(420 + 80 * Math.sin((x - 20) / 1260 * 2.4 * Math.PI));
const band = "M" + Array.from({ length: 67 }, (_, i) => { const x = -20 + i * 20; return `${x} ${qy(x)}`; }).join("L");
const cps = [["สแกนบัตร", "เปิดคิวอาร์ในโทรศัพท์ไว้ก่อน"], ["รับสายรัดข้อมือ", "สีตามวันที่ซื้อ"], ["ตรวจกระเป๋า", "ไม่เกิน 30 × 40 ซม."], ["เติมเงิน", "จ่ายทั้งงานด้วยสายรัด"], ["เข้าลานริมน้ำ", "รวมเฉลี่ย 6 นาที"]].map(([h, p], i) => { const x = 150 + i * 245; return { h, p, x, y: qy(x) }; });

// 7 · six road signs in one strip
const sign = (i, cx, cy) => {
  const ban = (inner) => `<circle cx="${cx}" cy="${cy}" r="70" fill="${C}"/>${inner}<circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="#dc2626" stroke-width="13"/><path d="M${cx - 45} ${cy - 45}l90 90" stroke="#dc2626" stroke-width="13"/>`;
  const sq = (fill, inner) => `<rect x="${cx - 66}" y="${cy - 66}" width="132" height="132" rx="14" fill="${fill}" stroke="${C}" stroke-width="5"/>${inner}`;
  return [
    ban(`<path d="M${cx - 24} ${cy - 32}h48l-8 66h-32z" fill="${K}"/>`),
    ban(`<rect x="${cx - 22}" y="${cy - 8}" width="44" height="16" rx="6" fill="${K}"/>${[[-30, -18], [30, -18], [-30, 18], [30, 18]].map(([dx, dy]) => `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="17" ry="6" fill="${K}"/>`).join("")}`),
    `<path d="M${cx} ${cy - 70}L${cx + 76} ${cy + 60}H${cx - 76}z" fill="${Y}" stroke="${C}" stroke-width="5" stroke-linejoin="round"/><path d="M${cx - 34} ${cy + 26}q11-12 22 0t22 0 22 0M${cx - 34} ${cy + 6}q11-12 22 0t22 0 22 0" fill="none" stroke="${K}" stroke-width="7"/>`,
    sq(M, `<path d="M${cx} ${cy - 42}c-22 30-30 44-30 58a30 30 0 0 0 60 0c0-14-8-28-30-58z" fill="${C}"/>`),
    sq(O, `<circle cx="${cx - 18}" cy="${cy - 30}" r="13" fill="${K}"/><rect x="${cx - 32}" y="${cy - 14}" width="28" height="56" rx="12" fill="${K}"/><circle cx="${cx + 22}" cy="${cy - 6}" r="10" fill="${K}"/><rect x="${cx + 11}" y="${cy + 7}" width="22" height="36" rx="10" fill="${K}"/>`),
    sq("#1d4ed8", `<circle cx="${cx}" cy="${cy}" r="42" fill="none" stroke="${C}" stroke-width="8"/><path d="M${cx} ${cy - 26}v26l-16 0" stroke="${C}" stroke-width="8" fill="none" stroke-linecap="round"/>`),
  ][i];
};
const rules = ["ไม่มีแก้วพลาสติกใช้ครั้งเดียว", "ห้ามบินโดรน", "ริมน้ำพื้นลื่น", "น้ำดื่มฟรี 8 จุด", "เด็กต่ำกว่า 12 ปีมากับผู้ใหญ่", "เวทีปิด 23:00"];

export default {
  id, name: "Festival Poster", category: "event", register: "sales", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Anton&family=Kanit:wght@600;700&family=Mali:wght@400;600&display=swap",
  icons: [["sun-horizon", "fill"]],
  routing: {
    useWhen: "เทศกาล งานดนตรี ตลาดกลางคืน งานวัด งานกีฬาสี และกิจกรรมที่ต้องขายความคึกคักให้เห็นจากไกล",
    fonts: "Anton EN · Kanit + Mali TH",
    grammar: "กำแพงตัวอักษรเต็มความกว้างทุกบรรทัด รายละเอียดเป็นป้ายเล็กระหว่างบรรทัด แถบสีวัน รายชื่อวงบนโค้งเวที วงล้ออาหาร สายรัดข้อมือ และป้ายจราจร",
    avoid: "การ์ด กล่องเงา ภาพถ่าย และหน้าที่ตัวอักษรเล็กไม่เต็มพื้นที่",
  },
  css: shellCss(id, { a1: O, a2: M, a3: Y, bg0: C, bg1: "#fffaf0", ink: K, muted: "#6b3b41", line: "rgba(59,22,36,.2)", soft: "#ffe0b2" },
    { display: '"Kanit",sans-serif', stage: 670, sans: '"Mali","Kanit",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:12px;padding:0;background:none}
${S} .header .mark{width:24px;height:24px;border-radius:50%;background:${M};color:${C}}
${S} .header .brand{gap:10px}
${S} .brand-text{display:flex;gap:12px;align-items:baseline}
${S} .brand-text strong{font:400 15px/1.3 "Anton",var(--sans);letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{height:50px}
${S} .dk{--slide-bg:${K};--ink:${C};--bg1:#52223a;color:${C}}
@media(min-width:721px){${S} .st .header{--hdr-muted:${K}}}
${S} .dk .header{--hdr-ink:${C};--hdr-muted:#f3d9c4}
html${S}${S} .dk .footer span{color:${C};opacity:1}
${S} h1,${S} h2{font-weight:700}
${S} h2{font-size:30px}
${S} h3{font-size:21px;font-weight:600}
${S} p,${S} li{font-size:17px}
${S} .lb{font:600 17px/1.5 var(--sans)}
${S} .an{font-family:"Anton","Kanit",sans-serif;letter-spacing:.03em}
@keyframes fpIn{from{opacity:0;transform:scaleY(.4) translateY(20px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:fpIn;animation-timing-function:cubic-bezier(.2,1.2,.3,1)}
${S} .art{left:0;top:0;width:1280px;height:670px}

/* 2 · day stripes */
${S} .day{top:0;width:427px;height:670px}
${S} .dl{top:300px;width:367px}
${S} .dl ul{list-style:none;margin:12px 0 0;padding:0}
${S} .dl li{display:grid;grid-template-columns:62px 1fr;gap:10px;padding:7px 0;border-top:2px solid currentColor}
${S} .dl li b{font:400 19px/1.4 "Anton","Kanit",sans-serif}
/* 5 · legend */
${S} .fl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px 34px}
${S} .fl li{display:grid;grid-template-columns:22px 1fr auto;gap:4px 12px;align-items:baseline}
${S} .fl i{width:20px;height:20px;border-radius:50%;background:var(--c);grid-row:span 2;align-self:center}
${S} .fl b{font:400 28px/1.3 "Anton","Kanit",sans-serif;grid-row:span 2}
${S} .fl small{grid-column:2;font-size:15px;color:#f3d9c4}
/* 6 · checkpoints */
${S} .cp{width:210px;text-align:center}
${S} .cp h3 b{font-family:"Anton","Kanit",sans-serif;font-weight:400;color:${M};margin-right:8px}
/* 7 · rules */
${S} .ru{top:448px;width:190px;text-align:center;font-weight:600}

@media(max-width:720px){
  ${S} h2{font-size:26px}
  ${S} .content>.art{height:auto;aspect-ratio:1280/670;padding:0}
  ${S} .content>.art.tall{height:300px;aspect-ratio:auto}
  ${S} .content>.day{height:auto;padding:24px 22px}
  ${S} .content>.dl{background:var(--bg);margin-top:-2px;padding:0 22px 22px}
  ${S} .fl{grid-template-columns:1fr}${S} .content>.lb,${S} .content>p{text-align:left!important}
  ${S} .content>.cp{text-align:left;border-left:6px solid ${M};margin:6px 22px;padding:6px 14px}
  ${S} .content>.ru{text-align:left;margin:0 22px;padding:8px 0;border-bottom:2px solid rgba(255,241,230,.3)}
}
`,
  slides: [
    s(1, "dk", "ประกาศงาน", `
${wall(tl("SUNSET", 40, 50, 1200, 142, O) + tl("COMMONS", 40, 246, 1200, 142, Y) + tl("MUSIC · FOOD · RIVER", 40, 436, 1200, 88, PK) + tl("12—14 MARCH 2570", 40, 568, 1200, 88, C))}
<h1 class="lb" style="left:40px;top:209px;width:700px;font:700 30px/1.34 var(--display)" data-animate>เทศกาลพระอาทิตย์ตกริมน้ำ</h1>
<p class="lb" style="left:760px;top:212px;width:480px;text-align:right" data-animate>สามวัน สามเวที 32 วง</p>
<p class="lb" style="left:40px;top:398px;width:600px" data-animate>ลานท่าเรือเก่าริมแม่น้ำ</p>
<p class="lb" style="left:640px;top:398px;width:600px;text-align:right" data-animate>ประตูเปิดทุกวัน 15:00</p>
<p class="lb" style="left:40px;top:542px;width:1200px;text-align:center" data-animate>ศุกร์ถึงอาทิตย์ · อาหาร 60 ร้าน · บัตรสามวัน 1,650 บาท</p>`),

    s(2, "st", "สามวัน", `
${[["FRI", "12.03", O, K, "คืนเปิด อะคูสติกริมน้ำ", [["18:00", "PAPER BOATS"], ["19:30", "SAI MOK"], ["21:00", "RIVER QUEENS"]]], ["SAT", "13.03", M, C, "คืนใหญ่ ร็อกเต็มลาน", [["18:00", "OCHRE"], ["19:30", "NIGHT FERRY"], ["21:30", "THE MANGO MOTEL"]]], ["SUN", "14.03", Y, K, "คืนปิด แจ๊สกับดีเจ", [["17:30", "LITTLE MONSOON"], ["19:00", "PALM ORCHESTRA"], ["21:00", "SODA PARADE"]]]]
    .map(([d, dt, bg, fg, mood, acts], i) => `<div class="day" style="left:${r1(i * 426.67)}px;background:${bg};color:${fg}" data-animate><svg class="d" viewBox="0 0 427 290" style="width:100%;height:290px" aria-hidden="true"><g font-family="Anton">${tl(d, 30, 56, 367, 140, fg)}${tl(dt, 30, 212, 367, 66, fg)}</g></svg></div>
<div class="dl" style="left:${r1(i * 426.67 + 30)}px;color:${fg};--bg:${bg}" data-animate><h2>${mood}</h2><ul>${acts.map(([t, a]) => `<li><b>${t}</b><span class="an">${a}</span></li>`).join("")}</ul></div>`).join("")}`),

    s(3, "dk", "ไลน์อัพ", `
<svg class="d art" viewBox="0 0 1280 670" preserveAspectRatio="xMidYMax meet" role="img" aria-label="รายชื่อวงบนโค้งเวที ${tiers.map((t) => t[3]).join(" ")}">${arch}${shell}<rect x="${AX - 240}" y="652" width="480" height="18" fill="${C}"/></svg>
<h2 style="left:40px;top:60px;width:420px;font-size:40px" data-words>ใครขึ้นเวทีบ้าง</h2>
<p style="left:860px;top:70px;width:380px;text-align:right" data-animate>ชื่อใหญ่เล่นดึก ชื่อเล็กเล่นหัวค่ำ ทุกวงเล่นวงละ 60 นาที</p>`),

    s(4, "", "นับถอยหลัง", `
${wall(tl("47", 40, 70, 1200, 490, M))}
<h2 style="left:40px;top:582px;width:600px" data-words>อีก 47 วันประตูเปิด</h2>
<p class="lb" style="left:640px;top:588px;width:600px;text-align:right" data-animate>นับจาก 24 มกราคม 2570 ถึงศุกร์ 12 มีนาคม 15:00</p>`),

    s(5, "dk", "โซนอาหาร", `
<svg class="d art" viewBox="0 0 1280 670" role="img" aria-label="ร้านอาหาร 60 ร้าน ${food.map(([a, , v]) => `${a} ${v}`).join(" ")}">${wheel}<circle cx="${WX}" cy="${WY}" r="${WI - 6}" fill="${C}"/><text x="${WX}" y="${WY + 30}" text-anchor="middle" font-family="Anton" font-size="80" fill="${K}">60</text>
<g font-family="Anton">${tl("SIXTY STALLS", 660, 60, 580, 120, Y)}${tl("ONE RIVERBANK", 660, 560, 580, 70, O)}</g></svg>
<h2 style="left:660px;top:202px;width:580px" data-words>หกโซน หกสิบร้าน</h2>
<ul class="fl" style="left:660px;top:266px;width:580px" data-animate>${food.map(([a, b, v, c]) => `<li style="--c:${c}"><i></i><span class="lb">${a}</span><b>${v}</b><small>${b}</small></li>`).join("")}</ul>`),

    s(6, "", "ทางเข้า", `
<svg class="d art" viewBox="0 0 1280 670" role="img" aria-label="ทางเข้าห้าจุด สแกนบัตร รับสายรัด ตรวจกระเป๋า เติมเงิน เข้าลาน">
<g font-family="Anton">${tl("QUEUE · BAND · GATE", 40, 56, 1200, 80, M)}</g>
<path d="${band}" fill="none" stroke="${K}" stroke-width="74" stroke-linejoin="round"/><path d="${band}" fill="none" stroke="${M}" stroke-width="62" stroke-linejoin="round"/><path d="${band}" fill="none" stroke="${PK}" stroke-width="4" stroke-dasharray="14 12"/>
${cps.map(({ x, y }, i) => `<circle cx="${x}" cy="${y}" r="40" fill="${Y}" stroke="${K}" stroke-width="6"/><text x="${x}" y="${y + 17}" text-anchor="middle" font-family="Anton" font-size="46" fill="${K}">${i + 1}</text>`).join("")}</svg>
<h2 style="left:40px;top:150px;width:640px" data-words>ห้าจุดจากคิวถึงลาน</h2>
${cps.map(({ h, p, x, y }, i) => `<div class="cp" style="left:${Math.min(Math.max(x - 105, 30), 1040)}px;top:${y < 420 || i === 4 ? y - 150 : y + 54}px" data-animate><h3><b>0${i + 1}</b>${h}</h3><p>${p}</p></div>`).join("")}`),

    s(7, "dk", "กติกา", `
${wall(tl("HOUSE RULES", 40, 50, 1200, 120, Y) + tl("SEE YOU BY THE RIVER", 40, 566, 1200, 64, O) + rules.map((_, i) => sign(i, 140 + i * 200, 330)).join(""), "")}
<h2 style="left:40px;top:186px;width:800px" data-words>หกข้อที่ช่วยให้ทุกคนสนุก</h2>
${rules.map((t, i) => `<p class="ru" style="left:${45 + i * 200}px" data-animate>${t}</p>`).join("")}`),

    s(8, "", "ประตูเปิด", `
${wall(tl("GATES 15:00", 40, 60, 1200, 160, K), `
<path d="M30 380h1150a40 40 0 0 1 0 80H30z" fill="${M}"/><path d="M30 392h1150M30 448h1150" stroke="${PK}" stroke-width="3" stroke-dasharray="10 8"/>
${Array.from({ length: 9 }, (_, i) => `<circle cx="${130 + i * 120}" cy="420" r="16" fill="${Y}"/><path d="M${110 + i * 120} 428h40" stroke="${M}" stroke-width="8"/>`).join("")}
<rect x="1100" y="364" width="120" height="112" rx="20" fill="${K}"/><circle cx="1160" cy="420" r="24" fill="${C}"/><circle cx="1160" cy="420" r="10" fill="${K}"/>`)}
<h2 style="left:40px;top:250px;width:900px" data-words>สายรัดเส้นเดียว เข้าได้ทั้งสามวัน</h2>
<p class="lb" style="left:40px;top:500px;width:580px" data-animate>บัตรสามวัน 1,650 บาท ซื้อได้ถึง 11 มีนาคม 2570 ที่ sunsetcommons.example</p>
<p class="lb" style="left:680px;top:500px;width:560px;text-align:right" data-animate>หายสายรัดแจ้งจุดบริการหน้าประตู ระงับเงินในสายรัดได้ทันที</p>`),
  ].join("\n"),
};
