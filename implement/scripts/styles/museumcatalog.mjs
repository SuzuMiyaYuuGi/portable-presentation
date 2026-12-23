// Museum Catalogue: a gallery wall. Most of every slide stays empty wall; objects are drawn from measured profiles,
// the words live on a small museum label low right, and the accession number runs up the left edge.
import { shellCss, slide } from "./_shell.mjs";
const id = "museumcatalog", S = `[data-style="${id}"]`;
const ID = "EVERYDAY OBJECTS · ตัวอย่าง";
const INK = "#2c2a27", RED = "#7f1d1d", WALL = "#ece7dd", LIGHT = "#f8f5ef", GOLD = "#a07a34", CLAY = "#a8613b", MUTED = "#5e574e";
const N = 8, H = 672;
const SPOT = ["30%", "22%", "50%", "45%", "40%", "50%", "40%", "70%"];
const s = (n, section, acc, body) => slide({ cls: `mc m${n}`, brand: ID, section, foot: "ดินเผาในครัว · 20 มี.ค.–30 ส.ค. 2570", n, total: N }, `<p class="acc" aria-hidden="true">${acc}</p>${body}`, n === 1);

// half-profiles: [t (0 base … 1 rim), radius cm]; height in cm
const P = {
  konto: [31, [[0, 5], [0.08, 8], [0.3, 10.5], [0.52, 7.5], [0.7, 2.3], [0.9, 2], [1, 3.3]], "คนโท", 2490],
  ong: [78, [[0, 16], [0.15, 26], [0.45, 32], [0.8, 24], [0.92, 17], [0.96, 19], [1, 18.5]], "โอ่งน้ำ", 2475],
  krok: [14, [[0, 6.5], [0.18, 6], [0.32, 8.5], [0.85, 11.5], [1, 12]], "ครกดินเผา", 2530],
  mo: [22, [[0, 6], [0.2, 12], [0.5, 14], [0.8, 11], [0.9, 9.5], [1, 10.8]], "หม้อแกง", 2510],
  hai: [46, [[0, 9], [0.2, 15], [0.55, 18], [0.8, 11], [0.9, 7], [1, 8.2]], "ไหปลาร้า", 2482],
  lamp: [9, [[0, 4], [0.12, 5.5], [0.32, 6.5], [0.5, 3], [0.82, 2.4], [1, 3.6]], "ตะเกียงดินเผา", 2545],
};
const rad = (pts, t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, r0] = pts[i - 1], [t1, r1] = pts[i], u = (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2; return r0 + (r1 - r0) * u; } return pts.at(-1)[1]; };
// vessel drawn from its profile: cx, base y, px per cm
const vessel = (k, cx, base, sc, { fill = CLAY, bands = [], solid = false } = {}) => {
  const [h, pts] = P[k], T = Array.from({ length: 25 }, (_, i) => i / 24);
  const L = T.map((t) => `${Math.round(cx - rad(pts, t) * sc)} ${Math.round(base - t * h * sc)}`), R = T.slice().reverse().map((t) => `${Math.round(cx + rad(pts, t) * sc)} ${Math.round(base - t * h * sc)}`);
  const d = `M${L.join("L")}L${R.join("L")}z`;
  if (solid) return `<path d="${d}" fill="${fill}"/>`;
  const b = bands.map((t) => { const r = rad(pts, t) * sc * 0.98, y = (base - t * h * sc).toFixed(1); return `M${(cx - r).toFixed(1)} ${y}Q${cx} ${(+y + r * 0.12).toFixed(1)} ${(cx + r).toFixed(1)} ${y}`; }).join("");
  return `<path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#mcShade)"/><path d="${b}" fill="none" stroke="#5a2f1a" stroke-width="${Math.max(1.5, sc * 0.25)}" opacity=".7"/><ellipse cx="${cx}" cy="${(base - h * sc).toFixed(1)}" rx="${(pts.at(-1)[1] * sc).toFixed(1)}" ry="${(pts.at(-1)[1] * sc * 0.16).toFixed(1)}" fill="#5a2f1a"/>`;
};
const shade = `<defs><linearGradient id="mcShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".35" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>`;
const label = (cls, body) => `<div class="lbl ${cls}" data-animate>${body}</div>`;
const byYear = Object.entries(P).sort((a, b) => a[1][3] - b[1][3]);
const shelf = [["krok", 1], ["mo", 2], ["konto", 3], ["hai", 4], ["lamp", 5]];
const ruler = ["lamp", "krok", "mo", "konto", "hai", "ong"];
const RS = 4; // px per cm on the ruler slide
const RX = ruler.reduce((a, k, i) => (a.push(i ? a[i - 1] + (P[ruler[i - 1]][1].reduce((m, q) => Math.max(m, q[1]), 0) + P[k][1].reduce((m, q) => Math.max(m, q[1]), 0)) * RS + 14 : 66), a), []);

export default {
  id, name: "Museum Catalogue", category: "culture", register: "storytelling", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Pridi:wght@300;400;600&display=swap",
  icons: [["eye", "regular"]],
  routing: {
    useWhen: "นิทรรศการ พิพิธภัณฑ์ แคตตาล็อกของสะสม การเล่าเรื่องวัตถุชิ้นเดียวให้มีน้ำหนัก",
    fonts: "EB Garamond EN · Pridi TH",
    grammar: "ผนังห้องจัดแสดงว่างราวเจ็ดในสิบส่วน ป้ายวัตถุเล็กมุมขวาล่าง เลขทะเบียนตั้งตามขอบซ้าย วัตถุวาดจากสัดส่วนจริง ตู้กระจกหนึ่งชั้น ไม้บรรทัดเทียบขนาด ผังห้อง",
    avoid: "พื้นหลังลวดลายแน่น การ์ดเรียงแถว ตัวอักษรใหญ่เต็มจอ และสีสด",
  },
  css: shellCss(id, { a1: RED, a2: INK, a3: GOLD, bg0: WALL, bg1: LIGHT, ink: INK, muted: MUTED, line: "rgba(44,42,39,.2)", soft: "#e7dfd0" },
    { display: '"Pridi","EB Garamond",serif', stage: H, sans: '"Pridi",serif' }) + String.raw`
${S} .slide{background:radial-gradient(ellipse 34% 62% at var(--sx,40%) 34%,${LIGHT},${WALL} 100%),${WALL}}
${SPOT.map((x, i) => `${S} .m${i + 1}{--sx:${x}}`).join("")}
html${S}${S} .header{right:40px;left:auto;top:22px;height:30px;padding:0}
${S} .header .brand{gap:8px}${S} .header .mark{width:22px;height:22px;color:${MUTED}}
${S} .brand-text{display:flex;gap:14px;align-items:baseline}
${S} .brand-text strong{font:600 13px/1.3 "EB Garamond","Pridi",serif;letter-spacing:.16em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{left:40px;right:40px;justify-content:space-between;border-top:1px solid rgba(44,42,39,.25)}
html${S}${S} .content h1{font-size:34px;font-weight:600}
${S} h2{font-size:28px;font-weight:600}
${S} h3{font-size:18px;font-weight:600}
${S} p,${S} li,${S} dd{font-size:16px;line-height:1.6}
${S} .acc{left:-58px;top:330px;width:200px;text-align:center;transform:rotate(-90deg);font:400 14px/1.3 "EB Garamond","Pridi",serif;letter-spacing:.24em;color:${MUTED}}
${S} .lbl{width:300px;padding:16px 18px;background:${LIGHT};box-shadow:0 1px 0 rgba(44,42,39,.15),0 4px 10px rgba(44,42,39,.08)}
${S} .lbl .en{font:italic 16px/1.4 "EB Garamond","Pridi",serif;color:${MUTED}}
${S} .lbl h3{margin:2px 0 6px}
${S} .no{display:block;margin-bottom:6px;font:600 14px/1.4 "EB Garamond","Pridi",serif;letter-spacing:.12em;color:${RED}}
${S} .art{position:absolute}
${S} .art svg{position:absolute;inset:0;width:100%;height:100%}
@keyframes mcLight{from{opacity:0}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:mcLight;animation-duration:1.1s}

/* 1 · one framed object */
${S} .c-fr{left:250px;top:70px;width:420px;height:520px}
${S} .c-l{left:720px;top:300px}
${S} .c-t{left:720px;top:486px;width:460px}
/* 2 · plate */
${S} .p-o{left:120px;top:40px;width:440px;height:620px}
${S} .p-e{left:640px;top:96px;width:540px}
${S} .p-e dl{display:grid;grid-template-columns:130px 1fr;gap:6px 16px;margin:16px 0;border-top:1px solid rgba(44,42,39,.3);padding-top:12px}
${S} .p-e dt{font:italic 16px/1.6 "EB Garamond","Pridi",serif;color:${MUTED}}${S} .p-e dd{margin:0}
/* 3 · vitrine */
${S} .v-h{left:96px;top:60px;width:500px}
${S} .v-h h2{margin-bottom:6px}
${S} .vit{left:60px;top:150px;width:1160px;height:330px}
${S} .vit .n{position:absolute;top:350px;width:180px;transform:translateX(-50%);text-align:center}
${S} .vit .n b{display:inline-block;width:28px;height:28px;border-radius:50%;border:1.5px solid ${INK};font:600 15px/26px "EB Garamond","Pridi",serif;margin-bottom:4px}
${S} .v-l{left:880px;top:566px}
/* 4 · ruler */
${S} .r-o{left:70px;top:90px;width:860px;height:520px}
${S} .r-o .tk{position:absolute;left:0;font:14px/1 "EB Garamond","Pridi",serif;color:${MUTED};transform:translateY(-50%)}
${S} .r-o .nm{position:absolute;top:470px;width:120px;transform:translateX(-50%);text-align:center;font-size:15px;line-height:1.4}
${S} .r-l{left:950px;top:420px;width:270px}
${S} .r-h{left:950px;top:110px;width:270px}
/* 5 · floor plan */
${S} .fp{left:110px;top:70px;width:760px;height:560px}
${S} .fp .rm{background:${LIGHT};padding:2px 4px;position:absolute;font-size:15px;line-height:1.4;text-align:center;transform:translate(-50%,-50%);width:150px}
${S} .fp .rm b{display:block;font:600 14px/1.3 "EB Garamond","Pridi",serif;letter-spacing:.12em;color:${RED}}
${S} .f-l{left:900px;top:380px}
/* 6 · chronology band */
${S} .ch-h{left:96px;top:70px;width:600px}
${S} .ch{left:60px;top:150px;width:1160px;height:420px}
${S} .ch .yr{position:absolute;top:196px;font:600 15px/1.3 "EB Garamond","Pridi",serif;transform:translateX(-50%);color:${LIGHT}}
${S} .ch .ob{position:absolute;width:150px;transform:translateX(-50%);text-align:center;font-size:15px;line-height:1.45}
/* 7 · pattern detail */
${S} .dt{left:60px;top:40px;width:820px;height:620px}
${S} .co{width:250px;padding:10px 14px;background:${LIGHT};border-left:3px solid ${RED}}
${S} .co b{font:600 15px/1.3 "EB Garamond","Pridi",serif;color:${RED}}
${S} .d-l{left:920px;top:440px}
/* 8 · plaque */
${S} .pq{left:690px;top:120px;width:470px;height:330px;padding:34px 40px;background:#2f2b27;color:#f3ede2;box-shadow:0 10px 24px rgba(44,42,39,.3)}
${S} .pq h2{color:#f3ede2;font-size:26px;margin-bottom:12px}
${S} .pq table{border-collapse:collapse;width:100%}
${S} .pq td{font-size:17px;padding:6px 0;border-bottom:1px solid rgba(243,237,226,.25);color:#f3ede2}
${S} .pq td:last-child{text-align:right}
${S} .e-l{left:890px;top:480px;width:290px}
${S} .e-o{left:150px;top:170px;width:400px;height:430px}

@media(max-width:720px){
  ${S} .acc{transform:none;text-align:left;font-size:13px}
  ${S} .art{height:320px;margin:0 22px}
  ${S} .lbl{margin:0 22px;width:auto!important}
  ${S} .p-e dl{grid-template-columns:1fr}
  ${S} .vit{height:auto}${S} .vit svg{position:relative;height:180px}
  ${S} .vit .ns{display:grid;grid-template-columns:1fr 1fr;gap:6px}${S} .vit .n{position:static;transform:none;width:auto}
  ${S} .r-o{height:auto}${S} .r-o svg{position:relative;height:260px}${S} .r-o .tk{display:none}
  ${S} .r-o .nms{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}${S} .r-o .nm{position:static;transform:none;width:auto}
  ${S} .fp{height:auto}${S} .fp svg{position:relative;height:300px}${S} .fp .rms{display:grid;grid-template-columns:1fr 1fr;gap:8px}${S} .fp .rm{position:static;transform:none;width:auto;text-align:left}
  ${S} .ch{height:auto}${S} .ch svg,${S} .ch .yr{display:none}${S} .ch .ob{position:static;transform:none;width:auto;text-align:left;border-left:3px solid ${CLAY};padding-left:10px;margin-bottom:8px}
  ${S} .co{margin:0 22px 8px}
  ${S} .pq{height:auto;margin:0 22px;padding:24px!important}
}
`,
  slides: [
    s(1, "ห้องจัดแสดง 1", "EO.2569.014", `
<div class="art c-fr" data-animate><svg viewBox="0 0 420 520" role="img" aria-label="คนโทดินเผาสีส้มอิฐในกรอบไม้บาง">${shade}<rect x="4" y="4" width="412" height="512" fill="${LIGHT}" stroke="#3b342c" stroke-width="8"/><rect x="26" y="26" width="368" height="468" fill="none" stroke="#d9d0c0" stroke-width="2"/>${vessel("konto", 210, 470, 12.5, { bands: [0.3, 0.33, 0.6] })}<ellipse cx="210" cy="472" rx="120" ry="10" fill="#000" opacity=".1"/></svg></div>
${label("c-l", `<p class="no">EO.2569.014</p><p class="en">Water jug, about 1947</p><h3>คนโท ดินเผาเนื้อดิน</h3><p>สูง 31 ซม. ใช้ใส่น้ำดื่มในครัวบ้านริมน้ำ</p>`)}
<div class="c-t"><h1 data-words>ดินเผาในครัว<br>2470–2570</h1></div>`),
    s(2, "วัตถุเด่น", "EO.2569.002", `
<div class="art p-o" data-animate><svg viewBox="0 0 440 620" role="img" aria-label="โอ่งน้ำดินเผาสูง 78 เซนติเมตร มีลายคาดสามแถบ">${shade}${vessel("ong", 220, 600, 6.6, { bands: [0.55, 0.58, 0.74, 0.77, 0.88] })}<ellipse cx="220" cy="602" rx="150" ry="12" fill="#000" opacity=".12"/></svg></div>
<div class="p-e" data-animate><p class="no">CAT. 02 · EO.2569.002</p><h2>โอ่งน้ำฝน บ้านท่าเกวียน</h2><p class="en" style="font:italic 18px/1.4 'EB Garamond','Pridi',serif;color:${MUTED}">Rainwater jar, about 1932</p>
<dl><dt>อายุ</dt><dd>ราว พ.ศ. 2475</dd><dt>วัสดุ</dt><dd>ดินเหนียวเผาไฟแรงสูง เคลือบน้ำโคลน</dd><dt>ขนาด</dt><dd>สูง 78 ซม. กว้างสุด 64 ซม. จุ 180 ลิตร</dd><dt>ที่มา</dt><dd>ครอบครัวแก้วมณี มอบให้เมื่อ 4 มิ.ย. 2569</dd></dl>
<p>รองน้ำฝนจากชายคามาสามรุ่น รอยบิ่นที่ปากโอ่งเกิดจากกระบวยทองเหลืองที่ใช้ตักวันละหลายสิบครั้ง ลายคาดสามแถบกดด้วยเชือกก่อนเผา</p></div>`),
    s(3, "ตู้กระจก", "EO.2569.031–035", `
<div class="v-h"><h2 data-words>ห้าชิ้นบนชั้นเดียว</h2><p data-animate>เรียงตามที่วางจริงในครัวของบ้านหลังหนึ่ง</p></div>
<div class="art vit" data-animate><svg viewBox="0 0 1160 330" role="img" aria-label="ตู้กระจกหนึ่งชั้น วางครก หม้อแกง คนโท ไหปลาร้า และตะเกียง สูงต่างกัน">${shade}<rect x="0" y="0" width="1160" height="330" fill="#fff" opacity=".35"/><path d="M0 0H1160M0 0V330M1160 0V330" stroke="#bdb4a5" stroke-width="2"/>${shelf.map(([k], i) => vessel(k, 120 + i * 230, 314, 6.2, { bands: [0.5] })).join("")}<rect x="0" y="314" width="1160" height="16" fill="#3b342c"/></svg>
<div class="ns">${shelf.map(([k, n], i) => `<p class="n" style="left:${((120 + i * 230) / 1160) * 100}%"><b>${n}</b><br>${P[k][2]} · ${P[k][3]}</p>`).join("")}</div></div>
${label("v-l", `<p class="no">VITRINE 3</p><p>ชิ้นที่ 3 คนโท ยืมจัดแสดงจากวัดบ้านท่าเกวียน ถึงวันที่ 30 สิงหาคม 2570</p>`)}`),
    s(4, "เทียบขนาด", "EO.2569 · SCALE", `
<div class="art r-o" data-animate><svg viewBox="0 0 860 520" role="img" aria-label="เงาวัตถุบนไม้บรรทัด ตะเกียง 9 ครก 14 หม้อแกง 22 คนโท 31 ไห 46 โอ่ง 78 เซนติเมตร">${[0, 10, 20, 30, 40, 50, 60, 70, 80].map((c) => `<path d="M40 ${450 - c * RS}H860" stroke="${c ? "rgba(44,42,39,.14)" : INK}" stroke-width="${c ? 1 : 2}"/>`).join("")}${ruler.map((k, i) => vessel(k, RX[i], 450, RS, { solid: true, fill: k === "konto" ? RED : "#3b342c" })).join("")}</svg>
${[0, 20, 40, 60, 80].map((c) => `<span class="tk" aria-hidden="true" style="top:${((450 - c * RS) / 520) * 100}%">${c}</span>`).join("")}
<div class="nms">${ruler.map((k, i) => `<p class="nm" style="left:${(RX[i] / 860) * 100}%">${P[k][2]}<br><b>${P[k][0]} ซม.</b></p>`).join("")}</div></div>
<div class="r-h"><h2 data-words>จากตะเกียง<br>ถึงโอ่ง</h2></div>
${label("r-l", `<p class="no">SCALE · CM</p><p>โอ่งสูงกว่าตะเกียงเกือบเก้าเท่า แต่ทั้งสองชิ้นปั้นจากดินบ่อเดียวกัน</p>`)}`),
    s(5, "ผังนิทรรศการ", "PLAN · L1", `
<div class="art fp" data-animate><svg viewBox="0 0 760 560" role="img" aria-label="ผังห้องจัดแสดงสี่ห้อง เส้นทางเดินเริ่มจากทางเข้า ผ่านห้อง 1 ถึง 4 แล้วออกทางร้านหนังสือ"><g fill="${LIGHT}" stroke="${INK}" stroke-width="3"><rect x="20" y="300" width="320" height="240"/><rect x="20" y="20" width="320" height="260"/><rect x="360" y="20" width="380" height="200"/><rect x="360" y="240" width="380" height="300"/></g><path d="M100 540h40M100 300h40M100 280h40M340 120v40M360 120v40M520 220h50M520 240h50M680 540h40" stroke="${LIGHT}" stroke-width="8"/><path d="M120 560V170Q120 140 150 140H515Q545 140 545 170V300Q545 330 575 330H670Q700 330 700 360V546" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="10 8"/><path d="M690 546h20l-10 14z" fill="${RED}"/><path d="M110 545l10-14 10 14z" fill="${RED}"/></svg>
<div class="rms"><p class="rm" style="left:31%;top:76%"><b>ROOM 1</b>ดินก่อนเป็นภาชนะ</p><p class="rm" style="left:31.5%;top:39%"><b>ROOM 2</b>น้ำและการเก็บ</p><p class="rm" style="left:72%;top:15%"><b>ROOM 3</b>ไฟและการหุง</p><p class="rm" style="left:72%;top:72%"><b>ROOM 4</b>ครัวหลังปี 2530</p></div></div>
${label("f-l", `<p class="no">ROUTE · 45 MIN</p><h3>เดินตามเส้นประสีแดง</h3><p>เข้าทางทิศใต้ ผ่านสี่ห้องแล้วออกที่ร้านหนังสือ มีม้านั่งในห้อง 3</p>`)}`),
    s(6, "ลำดับเวลา", "TIMELINE · 2470–2570", `
<div class="ch-h"><h2 data-words>หนึ่งร้อยปีของภาชนะในครัว</h2></div>
<div class="art ch" data-animate><svg viewBox="0 0 1160 420" role="img" aria-label="แถบลำดับเวลา 2470 ถึง 2570 วัตถุหกชิ้นวางตามปีที่ผลิต">${shade}<rect x="0" y="186" width="1160" height="44" fill="#3b342c"/>${byYear.map(([k, [h, , , y]], i) => { const x = 40 + ((y - 2470) / 100) * 1080, up = i % 2 === 0, sc = Math.min(2.6, 120 / h); return `<path d="M${x} ${up ? 186 : 230}V${up ? 170 : 246}" stroke="${INK}" stroke-width="1.5"/>` + vessel(k, x, up ? 166 : 250 + h * sc, sc, { bands: [0.5] }); }).join("")}</svg>
${[2470, 2490, 2510, 2530, 2550, 2570].map((y) => `<span class="yr" aria-hidden="true" style="left:${((40 + ((y - 2470) / 100) * 1080) / 1160) * 100}%">${y}</span>`).join("")}
${byYear.map(([, [, , n, y]], i) => `<p class="ob" style="left:${((40 + ((y - 2470) / 100) * 1080) / 1160) * 100}%;top:${i % 2 === 0 ? "0" : "88%"}">${n} · ${y}</p>`).join("")}</div>
${label("v-l", `<p>ชิ้นที่ใหม่ที่สุดในห้องนี้คือตะเกียงปี 2545 หลังจากนั้นครัวส่วนใหญ่เปลี่ยนมาใช้ภาชนะโลหะ</p>`).replace("v-l", "v-l\" style=\"top:560px;left:900px")}`),
    s(7, "รายละเอียดลาย", "EO.2569.002 · DETAIL", `
<div class="art dt" data-animate><svg viewBox="0 0 820 620" role="img" aria-label="ภาพขยายลายบนไหล่โอ่ง ลายเกล็ดปลาสลับแถบเชือกกด และรอยนิ้วช่างปั้น">${shade}<rect width="820" height="620" fill="${CLAY}"/><rect width="820" height="620" fill="url(#mcShade)" opacity=".5"/>${Array.from({ length: 9 }, (_, r) => Array.from({ length: 12 }, (_, c) => { const x = c * 76 + (r % 2 ? 38 : 0) - 20, y = 150 + r * 34; return `M${x} ${y}a38 38 0 0 1 76 0`; }).join("")).map((d) => `<path d="${d}" fill="none" stroke="#5a2f1a" stroke-width="3"/>`).join("")}<path d="${Array.from({ length: 40 }, (_, i) => `M${i * 22} 80l14 22M${i * 22} 500l14 22`).join("")}" stroke="#5a2f1a" stroke-width="4"/><path d="M0 70H820M0 112H820M0 490H820M0 532H820" stroke="#5a2f1a" stroke-width="2"/><ellipse cx="640" cy="580" rx="40" ry="16" fill="none" stroke="#e8c9a8" stroke-width="2" opacity=".8"/><ellipse cx="640" cy="580" rx="28" ry="10" fill="none" stroke="#e8c9a8" stroke-width="2" opacity=".6"/></svg></div>
<p class="co" style="left:560px;top:66px" data-animate><b>1</b> แถบเชือกกด ใช้เชือกปอพันไม้แล้วกลิ้ง</p>
<p class="co" style="left:120px;top:300px" data-animate><b>2</b> ลายเกล็ดปลา 9 แถว กดด้วยเปลือกหอยทีละรอย</p>
<p class="co" style="left:560px;top:588px;width:300px" data-animate><b>3</b> รอยนิ้วโป้งของช่างปั้น ก่อนเผา</p>
${label("d-l", `<p class="no">DETAIL × 4</p><p>ขยายจากไหล่โอ่ง CAT. 02 บริเวณกว้าง 20 ซม.</p>`)}`),
    s(8, "ข้อมูลเข้าชม", "VISIT · 2570", `
<div class="art e-o" data-animate><svg viewBox="0 0 400 430" role="img" aria-label="หม้อแกงดินเผาตั้งบนแท่น">${shade}<rect x="80" y="300" width="240" height="130" fill="${LIGHT}" stroke="#d3c9b8"/>${vessel("mo", 200, 300, 9.5, { bands: [0.5, 0.53, 0.8] })}</svg></div>
<div class="pq" data-animate><h2>เวลาเปิด</h2><table><tbody><tr><td>อังคาร–ศุกร์</td><td>10:00–18:00</td></tr><tr><td>เสาร์–อาทิตย์</td><td>10:00–20:00</td></tr><tr><td>จันทร์</td><td>ปิด</td></tr><tr><td>ค่าเข้าชม</td><td>80 บาท · นักเรียนฟรี</td></tr></tbody></table></div>
${label("e-l", `<p class="no">EXHIBITION</p><h3>ดินเผาในครัว</h3><p>20 มีนาคม–30 สิงหาคม 2570<br>พิพิธภัณฑ์ของใช้ประจำวัน ชั้น 1</p><p style="margin-top:6px">visit@example.org</p>`)}`),
  ].map((h, i) => h.replace(/\b(mcShade)\b/g, `$1-${i}`)).join("\n").replace(/="[^"]*"/g, (a) => a.replace(/\d+\.\d{2,}/g, (m) => String(+(+m).toFixed(1)))),
};
