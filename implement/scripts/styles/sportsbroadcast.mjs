// Sports Broadcast: a TV overlay. The header is a score bug at the top left, every title is a lower third,
// and the content sits on a mown pitch. Signature: shot map with xG on a half pitch.
import { shellCss, slide } from "./_shell.mjs";
const id = "sportsbroadcast", S = `[data-style="${id}"]`;
const O = "#f97316", G = "#22c55e", NV = "#172554", K = "#0b1120", I = "#f8fafc", M = "#b7c3dc", P1 = "#0f3b29", P2 = "#0c3322", LN = "rgba(248,250,252,.55)";
const N = 8;
const s = (n, section, body, cls = "") => slide({ cls: "sb " + cls, brand: "PULSE LEAGUE · ตัวอย่าง", section, kicker: `<b>CHT</b><i>${["VS", "0–0"][n - 1] || "2–1"}</i><b>PPD</b><em>${["19:00", "KO", "FT", "FT", "FT", "FT", "90'", "FT"][n - 1]}</em>`, foot: "นัดที่ 24 ฤดูกาล 2569/70 · ทีมและผลสมมติ", n, total: N }, body, n === 1);
const r1 = (v) => (Math.round(v * 10) / 10).toString();
const lt = (tag, title, style = "") => `<div class="lt" style="${style}" data-animate><p class="tag">${tag}</p><h2>${title}</h2></div>`;

// pitch markings in metres; vertical = goal at the top (half pitch), horizontal = full pitch left to right
const fullPitch = (w, h) => { const k = w / 105; return `<g fill="none" stroke="${LN}" stroke-width="2.5"><rect x="1" y="1" width="${w - 2}" height="${h - 2}"/><path d="M${w / 2} 0V${h}"/><circle cx="${w / 2}" cy="${h / 2}" r="${9.15 * k}"/>${[0, 1].map((e) => { const x = e ? w - 16.5 * k : 0, x2 = e ? w - 5.5 * k : 0; return `<rect x="${r1(x)}" y="${r1(h / 2 - 20.16 * k)}" width="${r1(16.5 * k)}" height="${r1(40.32 * k)}"/><rect x="${r1(x2)}" y="${r1(h / 2 - 9.16 * k)}" width="${r1(5.5 * k)}" height="${r1(18.32 * k)}"/>`; }).join("")}</g>`; };
// 3 · half pitch, 68 m wide, 52.5 m deep, goal on top
const HK = 8.2, HW = 68 * HK, HH = 52.5 * HK;
const halfPitch = `<g fill="none" stroke="${LN}" stroke-width="2.5"><rect x="1" y="1" width="${HW - 2}" height="${HH - 2}"/><rect x="${r1((34 - 20.16) * HK)}" y="1" width="${r1(40.32 * HK)}" height="${r1(16.5 * HK)}"/><rect x="${r1((34 - 9.16) * HK)}" y="1" width="${r1(18.32 * HK)}" height="${r1(5.5 * HK)}"/><circle cx="${34 * HK}" cy="${r1(11 * HK)}" r="3" fill="${LN}"/><path d="M${r1((34 - 7.3) * HK)} ${r1(16.5 * HK)}A${r1(9.15 * HK)} ${r1(9.15 * HK)} 0 0 0 ${r1((34 + 7.3) * HK)} ${r1(16.5 * HK)}"/><path d="M${r1(24.85 * HK)} ${HH}A${r1(9.15 * HK)} ${r1(9.15 * HK)} 0 0 1 ${r1(43.15 * HK)} ${HH}"/><rect x="${r1(30.34 * HK)}" y="-14" width="${r1(7.32 * HK)}" height="14" stroke="${I}"/></g>`;
// [metres from goal line, metres across, xG, outcome g=goal s=saved o=off target/blocked]
const shots = [[9, 30, 0.42, "g"], [12, 38, 0.31, "g"], [16, 28, 0.12, "s"], [20, 40, 0.07, "s"], [11, 24, 0.18, "s"], [25, 34, 0.05, "s"], [18, 46, 0.06, "o"], [22, 22, 0.04, "o"], [7, 36, 0.33, "o"], [28, 30, 0.03, "o"], [14, 48, 0.08, "o"], [30, 40, 0.03, "o"], [17, 34, 0.11, "o"], [24, 18, 0.03, "o"]];
const xg = shots.reduce((a, x) => a + x[2], 0);
const heat = Array.from({ length: 30 }, (_, i) => { const cx = (i % 6) * 68 / 6, cy = Math.floor(i / 6) * 52.5 / 5, v = shots.reduce((a, [d, y, q]) => a + q * Math.exp(-(((y - cx - 5.7) ** 2) + ((d - cy - 5.25) ** 2)) / 60), 0); return `<rect x="${r1(cx * HK)}" y="${r1(cy * HK)}" width="${r1(68 / 6 * HK)}" height="${r1(52.5 / 5 * HK)}" fill="${O}" fill-opacity="${Math.min(0.55, v * 0.9).toFixed(2)}"/>`; }).join("");
const shotArt = heat + halfPitch + shots.map(([d, y, q, o]) => `<circle cx="${r1(y * HK)}" cy="${r1(d * HK)}" r="${r1(6 + Math.sqrt(q) * 34)}" fill="${o === "g" ? O : o === "s" ? I : "none"}" fill-opacity="${o === "s" ? 0.85 : 1}" stroke="${o === "o" ? I : K}" stroke-width="3"/>`).join("");

// 2 · 4-3-3, metres on a 105 x 68 pitch, attacking right
const xi = [[5, 34, 1, "ก้อง"], [22, 9, 2, "ณัฐ"], [19, 26, 4, "ชาติ"], [19, 42, 5, "อาทิตย์"], [22, 59, 3, "บอส"], [42, 18, 8, "วิน"], [38, 34, 6, "เจ"], [42, 50, 10, "ต้นกล้า"], [68, 12, 7, "ธนา"], [72, 34, 9, "ภูมิ"], [68, 56, 11, "โต้ง"]];

// 4 · radar, six attributes out of 100
const attrs = [["PAC", "ความเร็ว", 88], ["SHO", "จบสกอร์", 84], ["PAS", "ส่งบอล", 71], ["DRI", "เลี้ยงบอล", 79], ["HEA", "โหม่ง", 66], ["DEF", "เกมรับ", 42]];
const RC = 240, RR = 190, rp = (i, v) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [RC + RR * v / 100 * Math.cos(a), RC + RR * v / 100 * Math.sin(a)]; };
const hexPath = (v) => attrs.map((_, i) => rp(i, v).map(r1).join(" ")).join("L");
const radar = [25, 50, 75, 100].map((v) => `<path d="M${hexPath(v)}Z" fill="none" stroke="${M}" stroke-opacity="${v === 100 ? 0.8 : 0.3}" stroke-width="2"/>`).join("")
  + attrs.map((_, i) => `<path d="M${RC} ${RC}L${rp(i, 100).map(r1).join(" ")}" stroke="${M}" stroke-opacity=".3"/>`).join("")
  + `<path d="M${attrs.map(([, , v], i) => rp(i, v).map(r1).join(" ")).join("L")}Z" fill="${O}" fill-opacity=".35" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`
  + attrs.map(([c, , v], i) => { const [x, y] = rp(i, v), [lx, ly] = rp(i, 118); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="7" fill="${I}"/><text x="${r1(lx)}" y="${r1(ly + 9)}" text-anchor="middle" class="sb-tk">${c} ${v}</text>`; }).join("");

// 5 · head to head
const h2h = [["ครองบอล %", 58, 42], ["ยิงทั้งหมด", 14, 9], ["ยิงตรงกรอบ", 6, 3], ["เตะมุม", 7, 4], ["ส่งบอลสำเร็จ", 512, 371], ["ทำฟาวล์", 10, 13]];

// 6 · cup bracket, winners carried forward
const qf = [["ชลธารา", "ดอนสัก", 2, 0], ["บึงทอง", "นครเหนือ", 1, 2], ["ภูผาแดง", "ท่าทราย", 3, 1], ["เมืองแร่", "ปากคลอง", 0, 1]];
const win = (m) => (m[2] > m[3] ? m[0] : m[1]);
const sf = [[win(qf[0]), win(qf[1]), 1, 0], [win(qf[2]), win(qf[3]), 2, 2]];

// 7 · momentum every 5 minutes, + = Chonthara pressure
const mom = [0.2, 0.45, 0.6, 0.3, 0.7, 0.35, -0.1, -0.3, 0.15, 0.25, -0.2, -0.55, -0.7, -0.35, 0.1, 0.55, 0.4, 0.2, 0.1];
const MX = (m) => 40 + m / 90 * 1120, MY = (v) => 160 - v * 130;
const momLine = mom.map((v, i) => `${r1(MX(i * 5))} ${r1(MY(v))}`).join("L");
const events = [[23, "g", O, "ธนา"], [38, "y", "", ""], [52, "y", "", ""], [61, "g", G, "กฤษดา"], [78, "g", O, "ภูมิ"], [85, "y", "", ""]];
const momArt = `<defs><clipPath id="sb-up"><rect x="0" y="0" width="1200" height="160"/></clipPath><clipPath id="sb-dn"><rect x="0" y="160" width="1200" height="160"/></clipPath></defs>`
  + `<path d="M40 160L${momLine}L${MX(90)} 160Z" fill="${O}" clip-path="url(#sb-up)"/><path d="M40 160L${momLine}L${MX(90)} 160Z" fill="${G}" clip-path="url(#sb-dn)"/>`
  + `<path d="M40 160H1160" stroke="${I}" stroke-width="2"/>${[0, 15, 30, 45, 60, 75, 90].map((m) => `<path d="M${MX(m)} 20V300" stroke="${I}" stroke-opacity=".15"/><text x="${MX(m)}" y="330" text-anchor="middle" class="sb-tk">${m}'</text>`).join("")}`
  + events.map(([m, t, c]) => t === "g" ? `<circle cx="${MX(m)}" cy="${c === O ? 14 : 306}" r="13" fill="${I}" stroke="${c}" stroke-width="4"/><path d="M${MX(m) - 5} ${c === O ? 10 : 302}l5-4 5 4-2 6h-6z" fill="${K}"/><path d="M${MX(m)} ${c === O ? 28 : 292}V160" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/>` : `<rect x="${MX(m) - 7}" y="${m === 52 ? 30 : 280}" width="14" height="20" rx="2" fill="#facc15"/>`).join("");

// shields
const SH = "M10 10H190V120C190 186 140 226 100 246C60 226 10 186 10 120Z";
const shield = (c1, c2, emblem, ab) => `<path d="${SH}" fill="${c1}" stroke="${I}" stroke-width="8"/><path d="M10 10H190V58H10Z" fill="${c2}"/>${emblem}<text x="100" y="46" text-anchor="middle" style="font:400 36px 'Bebas Neue','Prompt',sans-serif;fill:${I};letter-spacing:.08em">${ab}</text>`;
const waves = [0, 1, 2].map((i) => `<path d="M30 ${110 + i * 34}q17.5-18 35 0t35 0 35 0 35 0" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/>`).join("");
const mount = `<path d="M24 190L82 92 112 140 132 112 176 190Z" fill="${I}"/><path d="M82 92 98 120 88 116 76 128Z" fill="${G}"/>`;

const table = [["ชลธารา เอฟซี", 16, 5, 3, 29], ["ภูผาแดง ซิตี้", 15, 4, 5, 17], ["ท่าทราย ยูไนเต็ด", 14, 6, 4, 15], ["นครเหนือ", 12, 7, 5, 9], ["บึงทอง", 11, 6, 7, 4], ["ดอนสัก", 10, 8, 6, 3]];

export default {
  id, name: "Sports Broadcast", category: "sport", register: "community", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Prompt:wght@400;500;600;700&display=swap",
  icons: [["soccer-ball", "fill"]],
  routing: {
    useWhen: "สรุปการแข่งขัน รายงานหลังเกม พรีวิวนัดสำคัญ ลีกสมัครเล่น สโมสร และกิจกรรมกีฬาชุมชน",
    fonts: "Bebas Neue EN · Prompt TH",
    grammar: "กราฟิกถ่ายทอดสด สกอร์บั๊กมุมซ้ายบน หัวเรื่องเป็นแถบ lower third เนื้อหาวางบนสนามหญ้า แผนผังตัวผู้เล่น แผนที่การยิง เรดาร์หกเหลี่ยม",
    avoid: "ตราสโมสรจริงหรือชื่อนักเตะจริง การ์ดมนสีพาสเทล ตารางยาวที่ไม่มีลำดับ",
  },
  css: shellCss(id, { a1: O, a2: NV, a3: G, bg0: K, bg1: "#17203b", ink: I, muted: M, line: "rgba(249,115,22,.3)", soft: "#20305a" },
    { display: '"Prompt",sans-serif', sans: '"Prompt",sans-serif', stage: 664 }) + String.raw`
${S} .slide{--slide-bg:repeating-linear-gradient(90deg,${P1} 0 106px,${P2} 106px 212px)}
${S} .slide.navy{--slide-bg:${K}}
html${S}${S} .header{left:24px;top:20px;display:flex;align-items:stretch;gap:0;background:${NV};border-bottom:4px solid ${O}}
${S} .header .brand{gap:0;padding-right:14px}
${S} .header .mark{width:44px;height:44px;border-radius:0;background:${O};color:#fff;font-size:24px}
${S} .brand-text{padding-left:10px}
${S} .brand-text strong{font:400 19px/1.2 "Bebas Neue","Prompt",sans-serif;letter-spacing:.08em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} .header .kicker{display:flex;align-items:center;gap:0;margin:0;padding:0;font:400 24px/1 "Bebas Neue","Prompt",sans-serif;letter-spacing:.06em;color:${I};background:${K}}
${S} .header .kicker>*{padding:10px 10px;font-style:normal}
${S} .header .kicker i{background:${I};color:${K}}
${S} .header .kicker em{background:${G};color:${K}}
html${S}${S} .footer span{color:${M}}
${S} h1{font-size:62px;font-weight:700;line-height:1.34}
${S} h2{font-size:34px;font-weight:600;line-height:1.34}
${S} h3{font-size:20px;font-weight:600;line-height:1.4}
${S} p{font-size:17px}
${S} .sb-tk{font:400 24px "Bebas Neue",Prompt,sans-serif;fill:${I};letter-spacing:.04em}
${S} .bb{font:400 30px/1.34 "Bebas Neue",Prompt,sans-serif;letter-spacing:.05em}
/* lower third */
${S} .lt{left:40px;top:556px;max-width:820px;display:flex;align-items:stretch;background:${NV};box-shadow:8px 8px 0 rgba(0,0,0,.35)}
${S} .lt .tag{background:${O};color:${K};font:400 24px/1.2 "Bebas Neue","Prompt",sans-serif;letter-spacing:.08em;padding:20px 16px;display:flex;align-items:center;border-radius:0;margin:0}
${S} .lt h2,html${S}${S} .content .lt h1{padding:14px 24px;font-size:32px}
@keyframes sbSlide{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:none;filter:none}}
@keyframes sbPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:sbSlide;animation-duration:.45s;animation-timing-function:cubic-bezier(.2,.9,.3,1)}
${S} .slide.active .pop[data-animate]{animation-name:sbPop}

/* 1 cover */
${S} .c1-vs{left:0;top:0;width:1280px;height:664px}
${S} .c1-n{top:470px;width:420px;text-align:center}
${S} .c1-n p{display:inline-block;background:${K};padding:2px 14px}
${S} .c1-x{left:560px;top:210px;width:160px;text-align:center;font:400 120px/1.2 "Bebas Neue","Prompt",sans-serif;color:${I}}
/* 2 formation */
${S} .c2-p{left:440px;top:96px;width:800px;height:518px}
${S} .c2-p svg{position:absolute;inset:0;width:100%;height:100%}
${S} .c2-pl{position:absolute;width:100px;margin-left:-50px;text-align:center;font-size:15px;font-weight:600;line-height:1.3;padding-top:26px}
${S} .c2-pl span{background:${K};padding:1px 8px}
${S} .c2-pl::before{content:attr(data-n);position:absolute;left:50%;top:-18px;margin-left:-19px;width:38px;height:38px;border-radius:50%;background:${O};color:${K};font:400 22px/38px "Bebas Neue","Prompt",sans-serif;border:3px solid ${I}}
${S} .c2-pl.gk::before{background:${G}}
/* 3 shot map */
${S} .c3-sm{left:360px;top:110px;width:558px;height:432px}
${S} .c3-st{left:960px;top:110px;width:280px}
${S} .c3-st li{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid rgba(248,250,252,.2);padding:6px 0}
${S} .c3-st b{font:400 52px/1.2 "Bebas Neue","Prompt",sans-serif}
${S} .c3-k{left:40px;top:140px;width:290px;list-style:none;margin:0;padding:16px 18px;display:grid;gap:12px;background:${K}}
${S} .c3-k li{display:flex;gap:12px;align-items:center;font-size:16px}
${S} .c3-k i{width:22px;height:22px;border-radius:50%;flex:none}
/* 4 player */
${S} .c4-card{left:120px;top:90px;width:340px;height:440px;background:${NV};border:4px solid ${O};padding:26px 28px}
${S} .c4-card .no{font:400 140px/1.3 "Bebas Neue","Prompt",sans-serif;color:${O};display:block}
${S} .c4-rd{left:560px;top:40px;width:480px;height:480px}
${S} .c4-ls{left:1060px;top:120px;width:190px;list-style:none;margin:0;padding:0}
${S} .c4-ls li{display:flex;justify-content:space-between;padding:6px 10px;background:${K};margin-bottom:6px;font-size:16px}
/* 5 h2h */
${S} .c5-row{left:140px;width:1000px;height:56px}
${S} .c5-row>*{position:absolute;top:0;height:44px;display:flex;align-items:center}
${S} .c5-row .a{justify-content:flex-start;padding-left:10px;background:${O};color:${K};font:400 30px/1 "Bebas Neue","Prompt",sans-serif}
${S} .c5-row .b{left:600px;justify-content:flex-end;padding-right:10px;background:${G};color:${K};font:400 30px/1 "Bebas Neue","Prompt",sans-serif}
${S} .c5-row .c{left:410px;width:180px;justify-content:center;font-size:16px;font-weight:600;text-align:center}
${S} .c5-t{top:92px;font:600 40px/1.34 Prompt,sans-serif;letter-spacing:.04em}
/* 6 bracket */
${S} .c6-br{left:60px;top:96px;width:1160px;height:440px}
${S} .c6-m{width:260px;background:${NV};border-left:5px solid ${M}}
${S} .c6-m p{display:flex;justify-content:space-between;padding:6px 12px;font-size:16px}
${S} .c6-m p+p{border-top:1px solid rgba(248,250,252,.15)}
${S} .c6-m .w{font-weight:700;color:${I}}${S} .c6-m .l{color:${M}}
${S} .c6-m b{font:400 24px/1.1 "Bebas Neue","Prompt",sans-serif}
${S} .c6-m.hot{border-left-color:${O}}
/* 7 momentum */
${S} .c7-mo{left:40px;top:150px;width:1200px;height:340px}
${S} .c7-e{width:180px;font-size:15px;line-height:1.4;padding:4px 8px;background:${K}}
/* 8 close */
${S} .c8-ft{left:40px;top:96px;width:430px}
${S} .c8-ft .sc{font-size:180px;line-height:1.25;color:${I};display:block}
${S} .c8-tb{left:520px;top:96px;width:720px}
${S} .c8-tb table{width:100%;border-collapse:collapse;background:rgba(11,17,32,.92)}
${S} .c8-tb th{font:400 20px/1.2 "Bebas Neue","Prompt",sans-serif;letter-spacing:.06em;color:${M};text-align:right;padding:10px 12px}
${S} .c8-tb td{padding:9px 12px;text-align:right;font-size:17px;border-top:1px solid rgba(248,250,252,.12)}
${S} .c8-tb :is(td,th):nth-child(2){text-align:left}
${S} .c8-tb tr.me td{background:${O};color:${K};font-weight:700}
${S} .c8-nx{left:40px;top:400px;width:430px;padding:16px 20px;background:${NV};border-top:5px solid ${G}}

@media(max-width:720px){
  ${S} .slide{--slide-bg:${P2}}
  ${S} h1{font-size:40px}${S} h2,${S} .lt h2,html${S}${S} .content .lt h1{font-size:26px}
  ${S} .lt{order:-1;margin:0 22px 14px;padding:0!important;box-shadow:none;flex-direction:column}
  ${S} .lt .tag{padding:4px 14px;align-self:flex-start}
  ${S} .c1-vs{height:auto;padding:0!important}
  ${S} .c1-x{display:none}
  ${S} .c2-p{height:auto;aspect-ratio:800/518;margin:20px 10px}
  ${S} .c2-pl{width:70px;margin-left:-35px;font-size:13px;padding-top:12px}
  ${S} .c2-pl::before{width:24px;height:24px;margin-left:-12px;top:-12px;font-size:16px;line-height:24px;border-width:2px}
  ${S} .c3-sm{height:300px;padding:0 8px!important}
  ${S} .c4-card{height:auto;clip-path:none;margin:0 22px}
  ${S} .c4-card .no{font-size:90px}
  ${S} .c4-rd{height:320px;padding:0!important}
  ${S} .c5-row{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:4px}
  ${S} .c5-row>*{position:relative;left:auto!important;width:auto!important}
  ${S} .c5-row .c{grid-column:1/3;order:-1;justify-content:flex-start;height:auto}
  ${S} .c6-br{display:none}
  ${S} .content>.c6-m{margin:0 22px 8px;padding:0!important}
  ${S} .c7-mo{height:200px;padding:0 6px!important}
  ${S} .content>.c7-e{margin:0 22px 6px}
  ${S} .c8-tb td,${S} .c8-tb th{padding:8px 8px;white-space:nowrap}
}
`,
  slides: [
    s(1, "พรีวิวและผล", `
<svg class="d c1-vs" viewBox="0 0 1280 664" role="img" aria-label="ตราสโมสรสมมติ ชลธารา เอฟซี สีส้มกับคลื่น พบ ภูผาแดง ซิตี้ สีเขียวกับภูเขา">
<path d="M0 0H700L580 664H0Z" fill="${NV}"/><path d="M700 0H1280V664H580Z" fill="#0d2e1d"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${640 + i * 26} 0L${520 + i * 26} 664" stroke="${i % 2 ? O : G}" stroke-opacity=".5" stroke-width="3"/>`).join("")}
<g transform="translate(160 150) scale(1.3)">${shield(NV, O, waves, "CHT")}</g><g transform="translate(860 150) scale(1.3)">${shield("#14532d", G, mount, "PPD")}</g></svg>
<div class="c1-x pop" data-animate aria-hidden="true">VS</div>
<div class="c1-n" style="left:80px" data-animate><p class="bb" style="color:${O}">HOME · อันดับ 1</p></div>
<div class="c1-n" style="left:780px" data-animate><p class="bb" style="color:${G}">AWAY · อันดับ 2</p></div>
${lt("MATCHDAY 24", "ชลธารา เอฟซี พบ ภูผาแดง ซิตี้", "max-width:900px").replaceAll("h2>", "h1>")}
<p style="left:960px;top:566px;width:280px;text-align:right;color:${M}" data-animate>อาทิตย์ 14 ก.พ. 2570 · 19:00<br>ชลธาราอารีนา</p>`),

    s(2, "ตัวจริง", `
<div class="c2-p" role="img" aria-label="แผนการเล่น 4-3-3 ของชลธารา ผู้รักษาประตู ก้อง กองหลัง ณัฐ ชาติ อาทิตย์ บอส กองกลาง วิน เจ ต้นกล้า กองหน้า ธนา ภูมิ โต้ง"><svg viewBox="0 0 800 518" aria-hidden="true">${fullPitch(800, 518)}<path d="M560 40h160M720 40l-16-10M720 40l-16 10" stroke="${O}" stroke-width="4" fill="none"/></svg>${xi.map(([x, y, n, name], i) => `<div class="c2-pl${i ? "" : " gk"}" data-n="${n}" style="left:${r1(x / 105 * 100)}%;top:${r1(y / 68 * 100 - 3)}%"><span>${name}</span></div>`).join("")}</div>
<div style="left:40px;top:110px;width:360px" data-animate><p class="bb" style="color:${O}">4-3-3 · ชลธารา</p><h3 style="margin-top:8px">เปลี่ยนตัวจริงคนเดียว</h3><p style="margin-top:10px;color:${M}">ปีกซ้าย โต้งลงแทนตั้มที่เจ็บข้อเท้า ภูมิยืนหน้าเป้าเหมือนเดิม</p></div>
<div style="left:40px;top:330px;width:360px" data-animate><p class="bb" style="color:${M}">ม้านั่งสำรอง</p><p>12 ตั้ม · 14 แบงก์ · 16 เอก · 18 นนท์ · 22 กบ</p></div>
${lt("LINE-UP", "สามประสานแนวหน้าเริ่มเกม")}`),

    s(3, "แผนที่การยิง", `
<ul class="c3-k" data-animate><li><i style="background:${O}"></i>ประตู 2 ลูก</li><li><i style="background:${I}"></i>เซฟได้ 4 ลูก</li><li><i style="border:3px solid ${I}"></i>ออกหรือโดนบล็อก 8 ลูก</li><li><i style="background:${O};opacity:.5;border-radius:0"></i>พื้นที่ยิงบ่อย</li></ul>
<p style="left:40px;top:370px;width:290px;color:${M};font-size:16px" data-animate>ขนาดวงกลมตามโอกาสเป็นประตู ลูกใหญ่สุดคือของภูมิจากระยะ 7 เมตรที่ออกข้างเสา</p>
<svg class="d c3-sm" viewBox="0 -16 558 448" role="img" aria-label="ตำแหน่งการยิง 14 ครั้งของชลธาราบนครึ่งสนาม ค่า xG รวม ${xg.toFixed(2)} ยิงเข้า 2 ตรงกรอบ 6">${shotArt}</svg>
<ul class="c3-st" style="list-style:none;margin:0;padding:0" data-animate><li><span>xG รวม</span><b>${xg.toFixed(2)}</b></li><li><span>ยิงทั้งหมด</span><b>${shots.length}</b></li><li><span>ตรงกรอบ</span><b>${shots.filter((x) => x[3] !== "o").length}</b></li><li><span>ประตู</span><b>${shots.filter((x) => x[3] === "g").length}</b></li></ul>
${lt("SHOT MAP", "ยิงมากในกรอบเขตโทษ เข้าสองจากสิบสี่")}`),

    s(4, "ผู้เล่นยอดเยี่ยม", `
<div class="c4-card pop" data-animate><span class="no">9</span><p class="bb" style="color:${O}">PLAYER OF THE MATCH</p><h2 style="font-size:36px">ภูมิ รัตนพงษ์</h2><p style="color:${M};margin-top:6px">กองหน้า อายุ 23 ปี · 1 ประตู 1 แอสซิสต์ ยิง 5 ครั้ง</p></div>
<svg class="d c4-rd" viewBox="0 0 480 480" role="img" aria-label="กราฟเรดาร์ของภูมิ ${attrs.map(([, t, v]) => `${t} ${v}`).join(" ")}">${radar}</svg>
<ul class="c4-ls" data-animate>${attrs.map(([, t, v]) => `<li><span>${t}</span><b>${v}</b></li>`).join("")}</ul>
${lt("RATING 8.6", "เร็วและจบคม แต่ช่วยเกมรับน้อย", "left:auto;right:40px")}`, "navy"),

    s(5, "สถิติเทียบ", `
<p class="c5-t" style="left:140px;width:420px;color:${O}">ชลธารา</p><p class="c5-t" style="left:720px;width:420px;text-align:right;color:${G}">ภูผาแดง</p>
${h2h.map(([n, a, b], i) => { const wa = Math.round(a / (a + b) * 760), wb = 760 - wa; return `<div class="c5-row" style="top:${170 + i * 60}px" data-animate><span class="a" style="width:${Math.round(wa / 2)}px;left:${400 - Math.round(wa / 2)}px">${a}</span><span class="c">${n}</span><span class="b" style="width:${Math.round(wb / 2)}px">${b}</span></div>`; }).join("")}
${lt("HEAD TO HEAD", "ครองบอลมากกว่า ยิงมากกว่า 5 ครั้ง", "left:auto;right:40px")}`, "navy"),

    s(6, "ถ้วยพัลส์คัพ", `
<svg class="d c6-br" viewBox="0 0 1160 440" aria-hidden="true"><g fill="none" stroke="${M}" stroke-width="3">${[0, 1, 2, 3].map((i) => `<path d="M260 ${40 + i * 110}H300V${i % 2 ? 40 + i * 110 - 55 : 40 + i * 110 + 55}H340"/>`).join("")}${[0, 1].map((i) => `<path d="M600 ${95 + i * 220}H640V220H680" stroke="${i ? M : O}"/>`).join("")}</g><path d="M260 40H300V95H340M600 95H640V220H680" fill="none" stroke="${O}" stroke-width="5"/></svg>
${qf.map((m, i) => `<div class="c6-m${i === 0 ? " hot" : ""}" style="left:60px;top:${106 + i * 110}px" data-animate><p class="${m[2] > m[3] ? "w" : "l"}">${m[0]}<b>${m[2]}</b></p><p class="${m[3] > m[2] ? "w" : "l"}">${m[1]}<b>${m[3]}</b></p></div>`).join("")}
${sf.map((m, i) => `<div class="c6-m${i === 0 ? " hot" : ""}" style="left:400px;top:${161 + i * 220}px" data-animate><p class="${i ? "" : "w"}">${m[0]}<b>${m[2]}</b></p><p class="${i ? "" : "l"}">${m[1]}<b>${m[3]}</b></p>${i ? `<p class="l" style="font-size:15px">นัดรีเพลย์ 28 ก.พ. 2570</p>` : ""}</div>`).join("")}
<div class="c6-m hot" style="left:740px;top:276px;width:300px" data-animate><p class="w">ชลธารา</p><p class="l">ผู้ชนะ ภูผาแดง หรือ ปากคลอง</p><p class="l" style="font-size:15px">นัดชิง 21 มี.ค. 2570 · สนามกลาง</p></div>
<div style="left:1070px;top:250px;width:150px;text-align:center" data-animate><svg class="d" viewBox="0 0 100 130" style="width:110px;height:140px;margin:0 auto" aria-hidden="true"><path d="M20 10H80V40C80 66 64 80 50 82 36 80 20 66 20 40Z" fill="${O}"/><path d="M20 20H6V34C6 46 14 52 22 54M80 20H94V34C94 46 86 52 78 54" fill="none" stroke="${O}" stroke-width="6"/><path d="M44 82H56V104H44ZM30 104H70V120H30Z" fill="${O}"/></svg></div>
${lt("CUP", "ชลธาราเข้าชิงเป็นครั้งแรกในรอบ 9 ปี")}`, "navy"),

    s(7, "จังหวะเกม", `
<p class="bb" style="left:40px;top:96px;width:400px;color:${O}">ชลธาราบุก ▲</p><p class="bb" style="left:840px;top:500px;width:400px;text-align:right;color:${G}">▼ ภูผาแดงบุก</p>
<svg class="d c7-mo" viewBox="0 0 1200 340" role="img" aria-label="กราฟแรงกดดันตลอด 90 นาที ชลธาราคุมเกมช่วง 5 ถึง 30 นาที ภูผาแดงกดดันช่วง 55 ถึง 65 นาที ประตู ธนา 23 นาที กฤษดา 61 นาที ภูมิ 78 นาที ใบเหลือง 38 52 และ 85 นาที">${momArt}</svg>
<div class="c7-e" style="left:${MX(23) + 58}px;top:136px" data-animate>23' ธนา ยิงเรียด 1–0</div>
<div class="c7-e" style="left:${MX(61) + 60}px;top:420px" data-animate>61' กฤษดา โหม่ง 1–1</div>
<div class="c7-e" style="left:${MX(78) + 58}px;top:136px" data-animate>78' ภูมิ ยิงไกล 2–1</div>
${lt("MOMENTUM", "เสียประตูตอนโดนกด แต่ตอบได้ใน 17 นาที", "max-width:760px")}`, "navy"),

    s(8, "จบเกม", `
<div class="c8-ft" data-animate><p class="bb" style="color:${G}">FULL TIME</p><span class="bb sc">2–1</span><p>ชลธารายึดจ่าฝูง ห่างอันดับสอง 4 คะแนน</p></div>
<div class="c8-tb table-scroll" data-animate><table><thead><tr><th>#</th><th>ทีม</th><th>นัด</th><th>ชนะ</th><th>เสมอ</th><th>แพ้</th><th>+/-</th><th>แต้ม</th></tr></thead><tbody>${table.map(([t, w, d, l, gd], i) => `<tr class="${i ? "" : "me"}"><td>${i + 1}</td><td>${t}</td><td>${w + d + l}</td><td>${w}</td><td>${d}</td><td>${l}</td><td>+${gd}</td><td><b>${w * 3 + d}</b></td></tr>`).join("")}</tbody></table></div>
<div class="c8-nx" data-animate><p class="bb" style="color:${G}">NEXT · นัดที่ 25</p><h3>ท่าทราย ยูไนเต็ด พบ ชลธารา</h3><p style="color:${M}">อาทิตย์ 21 ก.พ. 2570 · 18:00 · ถ่ายทอดสดช่องลีก</p></div>
${lt("STANDINGS", "ตารางหลังจบนัดที่ 24", "left:auto;right:40px")}`),
  ].join("\n"),
};
