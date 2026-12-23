// Mediterranean Tile: a whitewashed wall in afternoon light. Painted majolica tiles run only along the bottom third
// or the left third of the wall, a slanted sun shadow crosses the plaster, and views open through round-cornered windows.
import { shellCss, slide } from "./_shell.mjs";
const id = "mediterraneantile", S = `[data-style="${id}"]`;
const TER = "#d95d39", TERD = "#a8401f", TEAL = "#087e8b", TEALD = "#055a63", YEL = "#f0c808", W = "#fdf6ec", TW = "#fffaf3", INK = "#24313a";
const N = 8, H = 676;
const s = (n, cls, section, body) => slide({ cls: "md " + cls, brand: "AZURE COURTYARD · ตัวอย่าง", section, foot: "ฮันนีมูนสามเกาะ 10–17 มิถุนายน 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f = (v) => +v.toFixed(1);
const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
// majolica tiles on a 100 unit square
const tileArt = (v) => {
  const bg = `<rect width="100" height="100" fill="${TW}"/>`;
  if (v === 0) return bg + [[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="${TEAL}"/><circle cx="${x}" cy="${y}" r="14" fill="${YEL}"/>`).join("") + [0, 90].map((a) => `<ellipse cx="50" cy="50" rx="11" ry="27" transform="rotate(${a} 50 50)" fill="${TER}"/>`).join("") + [45, 135].map((a) => `<ellipse cx="50" cy="50" rx="6" ry="22" transform="rotate(${a} 50 50)" fill="${TEAL}"/>`).join("") + `<circle cx="50" cy="50" r="7" fill="${YEL}"/>`;
  if (v === 1) return bg + `<circle cx="50" cy="50" r="36" fill="none" stroke="${TEAL}" stroke-width="9"/>` + Array.from({ length: 8 }, (_, i) => `<circle cx="${f(50 + 36 * Math.cos(i * Math.PI / 4))}" cy="${f(50 + 36 * Math.sin(i * Math.PI / 4))}" r="6" fill="${YEL}"/>`).join("") + `<circle cx="50" cy="50" r="15" fill="${TER}"/>`;
  if (v === 2) return bg + `<path d="M0 0H70A70 70 0 0 1 0 70z" fill="${TEAL}"/><path d="M100 100H45A55 55 0 0 1 100 45z" fill="${YEL}"/><path d="M0 0H40A40 40 0 0 1 0 40z" fill="${TER}"/><circle cx="100" cy="100" r="18" fill="${TER}"/>`;
  return bg + `<path d="M50 6 94 50 50 94 6 50z" fill="none" stroke="${TEAL}" stroke-width="7"/><path d="M50 26 74 50 50 74 26 50z" fill="${YEL}"/><circle cx="50" cy="50" r="8" fill="${TER}"/>` + [[50, 0], [100, 50], [50, 100], [0, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${TER}"/>`).join("");
};
const tileUri = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='100' height='100'>${tileArt(0)}<path d='M0 .5H100M.5 0V100' stroke='%23cdbfae' stroke-width='1'/></svg>`).replaceAll("%2523", "%23")}")`;
// wall: a tiled wainscot (bottom third or left third) and a slanted sun shadow on the plaster
const wall = (side, shade = "M760 0H1280V676H420z") => `<svg class="d md-shade" viewBox="0 0 1280 676" preserveAspectRatio="none" aria-hidden="true"><path d="${shade}" fill="#3b2a1a" opacity=".05"/></svg><div class="md-tiles md-${side}" aria-hidden="true"></div>`;

// cover · stacked cubes on a hill above the sea
const cubes = (() => { let o = "", i = 0; for (let r = 0; r < 7; r++) { const y = 492 - r * 44, x0 = 560 + r * 58, x1 = 1280 - r * 24; for (let x = x0; x < x1; i++) { const w = 46 + Math.round(rnd(i) * 40), h = 40 + Math.round(rnd(i + 50) * 22), d = 12; o += `<path d="M${x} ${y}V${y - h}h${w}V${y}z" fill="${i % 7 === 3 ? "#f6e3c8" : "#fffdf8"}"/><path d="M${x + w} ${y}V${y - h}l${d} ${-d}V${y - d}z" fill="#e3d6c6"/><path d="M${x} ${y - h}l${d} ${-d}h${w}l${-d} ${d}z" fill="#f3ebe0"/>`; if (rnd(i + 9) > .35) o += `<rect x="${x + 10}" y="${y - h + 12}" width="11" height="14" rx="2" fill="${i % 3 ? TEAL : TER}"/>`; if (rnd(i + 21) > .6) o += `<rect x="${x + w - 22}" y="${y - 24}" width="13" height="24" fill="${TEALD}"/>`; x += w + d + 4; } } return o; })();
// azulejo panel: 12 tiles, 4 carry text
const panelText = { 1: ["วีซ่าเชงเก้น", "ยื่นล่วงหน้า 45 วัน"], 4: ["เงินยูโร", "แลกไว้ 600 ยูโร"], 6: ["เรือเฟอร์รี่", "จองตั๋วก่อน 30 วัน"], 11: ["แดดแรง", "ครีมกันแดด SPF 50"] };
// sun dial: hours 6 to 22 over 180 degrees
const day = [[7, 9, "อาหารเช้าบนดาดฟ้า"], [9.5, 13, "เรือเล็กรอบอ่าว"], [13, 16, "พักหลบแดดในห้อง"], [16, 19, "ชายหาดหินกรวด"], [19, 20.5, "รอแดดลับฟ้า"], [20.5, 22, "มื้อค่ำริมท่าเรือ"]];
const DX = 640, DY = 510, DR = 360, Dr = 172, ang = (h) => (180 - (h - 6) / 16 * 180) * Math.PI / 180;
const pt = (r, h) => [f(DX + r * Math.cos(ang(h))), f(DY - r * Math.sin(ang(h)))];
const wedges = day.map(([a, b], i) => { const [x1, y1] = pt(DR, a), [x2, y2] = pt(DR, b), [x3, y3] = pt(Dr, b), [x4, y4] = pt(Dr, a); return `<path d="M${x1} ${y1}A${DR} ${DR} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${Dr} ${Dr} 0 0 0 ${x4} ${y4}z" fill="${[TEAL, YEL, "#f2d7b6", TER, "#e98a3c", TEALD][i]}" stroke="${W}" stroke-width="5"/>`; }).join("");
const ticks = Array.from({ length: 17 }, (_, k) => { const [a, b] = pt(DR + 6, 6 + k), [c, d] = pt(DR + (k % 3 ? 16 : 28), 6 + k); return `<path d="M${a} ${b}L${c} ${d}" stroke="${INK}" stroke-width="${k % 3 ? 2 : 4}"/>`; }).join("");
// island map
const blob = (cx, cy, r, seed) => Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2, q = r * (.72 + .45 * rnd(seed + i)); return `${i ? "L" : "M"}${f(cx + q * Math.cos(a))} ${f(cy + q * .8 * Math.sin(a))}`; }).join("") + "z";
const isl = [["ท่าเรือไพรีอัส", 120, 110, 52, 3], ["ปารอส", 330, 300, 46, 7], ["นักซอส", 480, 250, 58, 11], ["ซานโตรินี", 450, 450, 40, 17]];
const legs = [[0, 1, "168 กม. · 4 ชม.", 300, 118], [1, 2, "40 กม. · 45 นาที", 400, 200], [2, 3, "120 กม. · 2 ชม.", 560, 380]];
// budget plates: area follows share
const budget = [["ที่พัก 7 คืน", 42, 70560, 255, 250], ["ตั๋วบินและเรือ", 26, 43680, 560, 190], ["อาหาร", 20, 33600, 600, 470], ["กิจกรรม", 12, 20160, 360, 520]];
const plateR = (p) => f(150 * Math.sqrt(p / 42));
// months chart
const months = [["พ.ค.", 19, 18], ["มิ.ย.", 22, 20], ["ก.ค.", 24, 28], ["ส.ค.", 25, 30], ["ก.ย.", 24, 25], ["ต.ค.", 22, 20]];
const MX = (i) => 210 + i * 172, TY = (t) => 470 - (t - 16) * 30, WY = (w) => 470 - (w - 10) * 12;
const wave = (() => { const p = months.map(([, t], i) => [MX(i), TY(t)]); let d = `M${MX(0) - 100} 470L${MX(0) - 100} ${p[0][1]}L${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length; i++) { const mx = (p[i - 1][0] + p[i][0]) / 2; d += `C${mx} ${p[i - 1][1]} ${mx} ${p[i][1]} ${p[i][0]} ${p[i][1]}`; } return d + `L${MX(5) + 100} ${p[5][1]}L${MX(5) + 100} 470z`; })();
const windD = months.map(([, , w], i) => `${i ? "L" : "M"}${MX(i)} ${WY(w)}`).join("");
// stairs
const stepsD = [["มกราคม", "จองตั๋วเครื่องบิน", "ราคาไป–กลับ 2 ที่ 38,400 บาท"], ["กุมภาพันธ์", "ยื่นวีซ่าเชงเก้น", "นัดหมายล่วงหน้า"], ["มีนาคม", "จองที่พักสามเกาะ", "ห้องวิวทะเล 7 คืน"], ["เมษายน", "จองเรือเฟอร์รี่", "ที่นั่งชั้นบน 3 เที่ยว"], ["พฤษภาคม", "ประกันและแลกเงิน", "เก็บกระเป๋าเบา 2 ใบ"]];
const SW = 232, sx = (k) => 64 + k * SW, sy = (k) => 500 - k * 88;

export default {
  id, name: "Mediterranean Tile", category: "travel", register: "tourism", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Sarabun:wght@400;600;700&display=swap",
  icons: [["sun-horizon", "fill"]],
  routing: {
    useWhen: "ทริปทะเล ฮันนีมูน ที่พักริมทะเล ร้านอาหารเมดิเตอร์เรเนียน งานที่อยากได้แดดอุ่นและผนังปูนขาว",
    fonts: "Fraunces EN · Sarabun TH",
    grammar: "ผนังปูนขาวมีเงาแดดพาดเฉียง กระเบื้องลายวาดอยู่เฉพาะช่วงล่างหนึ่งในสามหรือฝั่งซ้ายหนึ่งในสาม หน้าต่างมุมมน นาฬิกาแดดครึ่งวง จานบนโต๊ะเป็นสัดส่วนงบ และบันไดซอยห้าขั้น",
    avoid: "กรอบการ์ดเรียงแถว ลายกระเบื้องเต็มหน้า และสีน้ำเงินเข้มทั้งหน้า",
  },
  css: shellCss(id, { a1: TER, a2: TEAL, a3: YEL, bg0: W, bg1: TW, ink: INK, muted: "#4f5b63", line: "rgba(36,49,58,.2)", soft: "#f5dfc5" },
    { display: '"Fraunces","Sarabun",serif', stage: H, sans: '"Sarabun","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .footer{left:0;right:0;width:1280px;padding:0 40px;justify-content:flex-end;background:${TERD}}
html${S}${S} .header{left:56px;top:22px;padding:6px 14px 6px 8px;background:${W};border-radius:999px}
${S} .header .mark{width:30px;height:30px;color:${TER}}
${S} .brand-text strong{font:700 13px/1.3 "Fraunces",var(--sans);letter-spacing:.08em}
${S} .brand-text span{font-size:13px}
@media(min-width:721px){
  html${S}${S}${S} .footer span{color:#fff}
}
${S} h1{font-size:74px;font-weight:700;color:${TEALD};line-height:1.34}
${S} h2{font-size:44px;font-weight:700;color:${TEALD}}
${S} h3{font-size:20px;font-weight:700}
${S} p{font-size:17px}
${S} .md-k{font:600 italic 17px/1.4 "Fraunces",var(--sans);color:${TERD}}
${S} .md-k+h2,${S} .md-k+h1{margin-top:8px}
${S} h2+p{margin-top:14px}
${S} .content>.md-shade{left:0;top:0;width:1280px;height:${H}px}
${S} .md-tiles{background:${tileUri} 0 0/72px 72px;box-shadow:inset 0 6px 0 ${TEAL}}
${S} .content>.md-bottom{left:0;top:470px;width:1280px;height:206px}
${S} .content>.md-left{left:0;top:0;width:430px;height:${H}px;box-shadow:inset -6px 0 0 ${TEAL}}
${S} .content>.md-low{left:0;top:596px;width:1280px;height:80px}
@keyframes mdIn{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none;filter:none}}
@keyframes mdSun{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:mdIn}
${S} .slide.active .md-rise[data-animate]{animation-name:mdSun}
/* azulejo panel */
${S} .md-panel{display:grid;grid-template-columns:repeat(4,150px);grid-auto-rows:150px;border:10px solid ${TEAL};background:${TEAL};gap:3px;box-shadow:8px 10px 0 rgba(59,42,26,.12)}
${S} .md-panel svg{width:100%;height:100%;overflow:hidden}
${S} .md-tt{background:${TW};padding:18px 14px;display:flex;flex-direction:column;justify-content:center;box-shadow:inset 0 0 0 5px ${W},inset 0 0 0 7px ${TER}}
${S} .md-tt h3{font-size:19px;color:${TERD}}
${S} .md-tt p{font-size:15px;line-height:1.45}
${S} .md-notes{list-style:none;margin:22px 0 0;padding:0}
${S} .md-notes li{padding:12px 0;border-top:2px dotted ${TEAL};font-size:17px}
/* dial */
${S} .md-dl{width:180px;font-size:16px;line-height:1.4}
${S} .md-dl b{display:block;font:700 16px/1.3 "Fraunces",var(--sans);color:${TERD}}
${S} .md-hub{text-align:center}
${S} .md-hub b{display:block;font:700 30px/1.3 "Fraunces","Sarabun",serif;color:${TEALD}}
/* map in a window */
${S} .md-win{border:14px solid ${TEAL};border-radius:46px;background:#bfe6e8;box-shadow:inset 0 0 0 4px ${TW}}
${S} .md-win svg{position:absolute;inset:0;width:100%;height:100%}
${S} .md-lab{position:absolute;transform:translate(-50%,0);background:${TW};padding:3px 10px;border-radius:999px;font-size:15px;font-weight:700;white-space:nowrap}
${S} .md-leg{position:absolute;transform:translate(-50%,-50%);color:${TEALD};background:#e4f4f4;padding:2px 8px;font-size:14px;font-weight:600;white-space:nowrap;border-radius:6px}
${S} .md-legs{list-style:none;margin:20px 0 0;padding:0;counter-reset:l}
${S} .md-legs li{display:grid;grid-template-columns:1fr auto;padding:10px 0;border-bottom:1px solid rgba(36,49,58,.2);font-size:17px}
${S} .md-legs b{color:${TERD}}
/* plates */
${S} .md-pl{width:130px;margin:-38px 0 0 -65px;text-align:center;font-size:15px;line-height:1.35}
${S} .md-pl b{display:block;font:700 26px/1.3 "Fraunces","Sarabun",serif;color:${TERD}}
${S} .md-table{width:760px;height:${H}px}
/* stairs */
${S} .md-st{width:${SW - 30}px;font-size:15px;line-height:1.4}
${S} .md-st b{display:block;font:600 italic 16px/1.3 "Fraunces",var(--sans);color:${TERD}}
${S} .md-st strong{display:block;font-size:18px;color:${INK}}
/* months */
${S} .md-months{display:grid;grid-template-columns:repeat(6,172px);text-align:center;font-size:15px}
${S} .md-months b{display:block;font:700 18px/1.3 var(--sans)}
${S} .md-months .on{background:${YEL};border-radius:12px}
${S} .md-key{display:flex;gap:26px;font-size:15px}
${S} .md-key i{display:inline-block;width:26px;height:10px;margin-right:8px;vertical-align:middle}
/* shutters */
${S} .md-contact{list-style:none;margin:20px 0 0;padding:0;font-size:17px}
${S} .md-contact li{padding:9px 0;border-top:2px solid ${YEL}}

@media(max-width:720px){
  ${S} h1{font-size:46px}${S} h2{font-size:32px}
  ${S} .content>.md-shade{display:none}
  ${S} .content>.md-tiles{order:99;height:56px!important;padding:0;box-shadow:inset 0 4px 0 ${TEAL}}
  ${S} .content>.md-art{height:300px;padding:0 14px}
  ${S} .content>.md-dial{height:190px}${S} .content>.md-chart{height:150px}
  ${S} .md-panel{grid-template-columns:repeat(3,1fr);grid-auto-rows:auto;border-width:6px;margin:0 22px}
  ${S} .md-panel>svg{aspect-ratio:1;height:auto}
  ${S} .content>.md-panel{padding:0}
  ${S} .md-dls{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  ${S} .md-dl{position:static!important;width:auto;text-align:left!important}
  ${S} .content>.md-win{height:340px;margin:0 16px;padding:0;border-width:8px;border-radius:26px}
  ${S} .md-lab,${S} .md-leg{font-size:13px}
  ${S} .content>.md-table{height:330px;padding:0}
  ${S} .content>.md-pl{margin:0;font-size:15px;padding:6px 22px}${S} .md-pl b{font-size:18px}
  ${S} .md-sts,${S} .md-dls{height:auto!important}
  ${S} .md-sts{display:block}
  ${S} .md-st{position:static!important;width:auto;margin:0 0 12px;padding-left:14px;border-left:5px solid ${TEAL}}
  ${S} .md-months{grid-template-columns:repeat(3,1fr);gap:8px}
  ${S} .md-key{flex-wrap:wrap}
}
`,
  slides: [
    s(1, "", "ฮันนีมูน 2570", `
<svg class="d md-art" style="left:0;top:0;width:1280px;height:${H}px" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="mdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W}"/><stop offset="1" stop-color="#fbe7c6"/></linearGradient></defs><rect width="1280" height="${H}" fill="url(#mdSky)"/>
<circle class="md-sun" cx="1090" cy="128" r="66" fill="${YEL}"/>
<path d="M520 520C640 420 760 300 900 220S1160 150 1280 160V520z" fill="#c9a27e"/>${cubes}
<path d="M968 214a34 34 0 0 1 68 0z" fill="${TEAL}"/><rect x="968" y="214" width="68" height="40" fill="#fffdf8"/><rect x="994" y="226" width="16" height="28" rx="8" fill="${TEALD}"/>
<rect y="500" width="1280" height="${H - 500}" fill="${TEAL}"/>${Array.from({ length: 7 }, (_, r) => `<path d="M0 ${530 + r * 22}${Array.from({ length: 16 }, (_, i) => `q40 -8 80 0`).join("")}" fill="none" stroke="#5fb8c0" stroke-width="2" opacity="${.9 - r * .1}"/>`).join("")}
<path d="M140 560l40 -6 6 10h-52z" fill="${TW}"/><path d="M160 554V520l18 28z" fill="${TW}"/></svg>
<div style="left:64px;top:118px;width:560px"><p class="md-k" data-animate>8 วัน 7 คืน · สามเกาะ · สองคน</p><h1 data-words>สามเกาะ<br>ทะเลอีเจียน</h1></div>
<p style="left:64px;top:356px;width:440px;font-size:19px" data-animate>ปารอส นักซอส และซานโตรินี สำหรับคุณภูมิกับคุณแพร 10–17 มิถุนายน 2570 งบรวม 168,000 บาท</p>`),
    s(2, "", "ก่อนออกเดินทาง", `
${wall("bottom", "M900 0H1280V470H620z")}
<div class="md-panel" style="left:72px;top:86px" data-animate>${Array.from({ length: 12 }, (_, i) => panelText[i] ? `<div class="md-tt"><h3>${panelText[i][0]}</h3><p>${panelText[i][1]}</p></div>` : `<svg class="d" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${(i % 4) * 90} 50 50)">${tileArt([0, 2, 1, 3, 2, 0, 3, 1, 0, 1, 2, 3][i])}</g></svg>`).join("")}</div>
<div style="left:770px;top:84px;width:440px"><p class="md-k" data-animate>เตรียมตัวสี่เดือนก่อนบิน</p><h2 data-words>สี่แผ่นที่<br>ต้องอ่านก่อน</h2>
<ul class="md-notes" data-animate><li>นัดยื่นวีซ่ากับสถานทูตภายในกุมภาพันธ์ 2570</li><li>เรือช่วงมิถุนายนเต็มเร็ว จองพร้อมที่พัก</li></ul></div>`),
    s(3, "", "หนึ่งวันบนเกาะ", `
${wall("bottom", "M0 0H340L120 470H0z")}
<div style="left:64px;top:86px;width:330px"><h2 data-words style="font-size:38px">หนึ่งวัน<br>ตามเงาแดด</h2><p data-animate style="font-size:16px">วันที่สามบนเกาะนักซอส</p></div>
<svg class="d md-art md-dial md-rise" style="left:230px;top:110px;width:820px;height:420px" viewBox="230 110 820 420" data-animate role="img" aria-label="นาฬิกาแดดครึ่งวงตั้งแต่ 6 โมงเช้าถึง 4 ทุ่ม แบ่งเป็นหกช่วงกิจกรรม">${ticks}${wedges}<path d="M${DX - Dr} ${DY}A${Dr} ${Dr} 0 0 1 ${DX + Dr} ${DY}z" fill="${W}"/><path d="M${DX - DR - 40} ${DY}H${DX + DR + 40}" stroke="${INK}" stroke-width="4"/>
<circle cx="${pt(DR + 60, 16)[0]}" cy="${pt(DR + 60, 16)[1]}" r="20" fill="${YEL}"/></svg>
<div class="md-dls" style="left:0;top:0;width:1280px;height:0">${day.map(([a, b, t], i) => { const m = (a + b) / 2, [x, y] = pt(DR + 34, m), left = Math.cos(ang(m)) < -.2, right = Math.cos(ang(m)) > .2, hh = (h) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`; return `<p class="md-dl" data-animate style="position:absolute;left:${f(left ? x - 180 : right ? x : x - 90)}px;top:${f(y - 50)}px;text-align:${left ? "right" : right ? "left" : "center"}"><b>${hh(a)}–${hh(b)}</b>${t}</p>`; }).join("")}</div>
<div class="md-hub" style="left:${DX - 150}px;top:${DY - 104}px;width:300px" data-animate><p style="font-size:15px">แดดขึ้นถึงแดดลับ</p><b>06:10–20:50</b></div>`),
    s(4, "", "เส้นทางเรือ", `
${wall("bottom", "M1000 0H1280V470H760z")}
<div style="left:64px;top:96px;width:400px"><h2 data-words>เรือสามเที่ยว<br>เกาะละสองคืน</h2>
<ul class="md-legs" data-animate>${legs.map(([a, b, d]) => `<li><span>${isl[a][0]} → ${isl[b][0]}</span><b>${d.split(" · ")[1]}</b></li>`).join("")}<li><span>ซานโตรินี → เอเธนส์</span><b>บิน 50 นาที</b></li></ul></div>
<div class="md-win md-rise" style="left:520px;top:58px;width:700px;height:520px" data-animate><svg viewBox="0 0 600 520" preserveAspectRatio="none" role="img" aria-label="แผนที่เรือ ไพรีอัสถึงปารอส 168 กิโลเมตร ปารอสถึงนักซอส 40 กิโลเมตร นักซอสถึงซานโตรินี 120 กิโลเมตร">${Array.from({ length: 9 }, (_, r) => `<path d="M0 ${40 + r * 56}q30 -8 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#9fd3d6" stroke-width="2"/>`).join("")}${legs.map(([a, b]) => `<path d="M${isl[a][1]} ${isl[a][2]}Q${(isl[a][1] + isl[b][1]) / 2 + 40} ${(isl[a][2] + isl[b][2]) / 2 - 40} ${isl[b][1]} ${isl[b][2]}" fill="none" stroke="${TERD}" stroke-width="4" stroke-dasharray="10 8"/>`).join("")}${isl.map(([, x, y, r, sd]) => `<path d="${blob(x, y, r, sd)}" fill="#f3e2c4" stroke="#c9a27e" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="${TEALD}"/>`).join("")}</svg>
${isl.map(([t, x, y, r]) => `<span class="md-lab" style="left:${f(x / 6)}%;top:${f((y + r * .8 + 6) / 5.2)}%">${t}</span>`).join("")}${legs.map(([, , d, lx, ly]) => `<span class="md-leg" style="left:${f(lx / 6)}%;top:${f(ly / 5.2)}%">${d}</span>`).join("")}</div>`),
    s(5, "", "งบสองคน", `
${wall("left", "M1280 0V676H1040L1180 0z")}
<svg class="d md-art md-table md-rise" style="left:40px;top:0" viewBox="0 0 760 ${H}" data-animate role="img" aria-label="จานสี่ใบบนโต๊ะ ขนาดตามสัดส่วนงบ ที่พัก 42 เปอร์เซ็นต์ ตั๋วบินและเรือ 26 อาหาร 20 กิจกรรม 12"><circle cx="420" cy="350" r="318" fill="#e9d3b4" stroke="#b98a5e" stroke-width="10"/><circle cx="420" cy="350" r="290" fill="none" stroke="${TEAL}" stroke-width="3" stroke-dasharray="4 8"/>
${budget.map(([, p, , x, y], i) => { const r = plateR(p); return `<circle cx="${x + 8}" cy="${y + 10}" r="${r}" fill="#3b2a1a" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${TW}" stroke="${TEAL}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${f(r * .9)}" fill="none" stroke="${[TER, TEAL, YEL, TER][i]}" stroke-width="${f(r * .05)}"/>`; }).join("")}
<path d="M690 120l40 300" stroke="#8a8f94" stroke-width="8" stroke-linecap="round"/><path d="M110 600l30 -110" stroke="#8a8f94" stroke-width="8" stroke-linecap="round"/></svg>
${budget.map(([t, p, v, x, y]) => `<p class="md-pl" style="left:${40 + x}px;top:${y}px" data-animate><b>${p}%</b>${t}<br>${v.toLocaleString("en-US")} บาท</p>`).join("")}
<div style="left:850px;top:120px;width:370px"><p class="md-k" data-animate>งบรวมสองคน</p><h2 data-words>168,000 บาท<br>สี่จานบนโต๊ะ</h2><p data-animate>จานใหญ่คือที่พักวิวทะเลเจ็ดคืน ส่วนจานเล็กสุดเก็บไว้ดำน้ำและเรือส่วนตัวหนึ่งวัน</p></div>`),
    s(6, "", "ลำดับการจอง", `
<svg class="d md-shade" viewBox="0 0 1280 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H520L180 ${H}H0z" fill="#3b2a1a" opacity=".05"/></svg>
<svg class="d md-art" style="left:0;top:0;width:1280px;height:${H}px" viewBox="0 0 1280 ${H}" aria-hidden="true"><defs><pattern id="mdR" width="28" height="28" patternUnits="userSpaceOnUse"><g transform="scale(.28)">${tileArt(0)}</g></pattern></defs>
${stepsD.map((_, k) => `<path d="M${sx(k)} ${sy(k)}l24 -26h${SW}l-24 26z" fill="#ece2d4"/><rect x="${sx(k)}" y="${sy(k)}" width="${SW}" height="${H - sy(k)}" fill="#fffdf8"/><rect x="${sx(k)}" y="${sy(k)}" width="${SW}" height="28" fill="url(#mdR)"/><path d="M${sx(k)} ${sy(k)}h${SW}" stroke="${TEAL}" stroke-width="5"/><path d="M${sx(k) + SW} ${sy(k) + 28}V${H}" stroke="#e3d6c6" stroke-width="4"/>`).join("")}
${[1, 3].map((k) => `<path d="M${sx(k) + 160} ${sy(k) - 22}h40l-6 -40h-28z" fill="${TER}"/><circle cx="${sx(k) + 172}" cy="${sy(k) - 70}" r="12" fill="#c81d3a"/><circle cx="${sx(k) + 190}" cy="${sy(k) - 76}" r="10" fill="#e0315a"/><circle cx="${sx(k) + 182}" cy="${sy(k) - 90}" r="9" fill="#c81d3a"/><path d="M${sx(k) + 168} ${sy(k) - 60}l-14 -8M${sx(k) + 196} ${sy(k) - 64}l14 -6" stroke="#4d7c3a" stroke-width="5"/>`).join("")}</svg>
<div style="left:64px;top:84px;width:560px"><h2 data-words>ห้าขั้น<br>ก่อนถึงเกาะ</h2><p data-animate>เริ่มจองตั้งแต่ต้นปี ทุกขั้นมีวันปิดรับของตัวเอง</p></div>
<div class="md-sts" style="left:0;top:0;width:1280px;height:0">${stepsD.map(([m, t, d], k) => `<p class="md-st" data-animate style="position:absolute;left:${sx(k) + 18}px;top:${sy(k) + 44}px"><b>${m}</b><strong>${t}</strong>${d}</p>`).join("")}</div>`),
    s(7, "", "ลมและน้ำทะเล", `
${wall("low", "M0 0H260L60 596H0z")}
<div style="left:64px;top:76px;width:700px"><h2 data-words>มิถุนายน น้ำอุ่น ลมยังเบา</h2></div>
<div class="md-key" style="left:820px;top:96px;width:400px" data-animate><span><i style="background:${TEAL}"></i>อุณหภูมิน้ำทะเล °C</span><span><i style="background:${TERD}"></i>ลมเฉลี่ย กม./ชม.</span></div>
<svg class="d md-art md-chart md-rise" style="left:100px;top:150px;width:1080px;height:330px" viewBox="100 150 1080 330" data-animate role="img" aria-label="อุณหภูมิน้ำทะเลและลมรายเดือน ${months.map(([m, t, w]) => `${m} น้ำ ${t} องศา ลม ${w} กิโลเมตรต่อชั่วโมง`).join(" ")}"><rect x="${MX(1) - 80}" y="160" width="160" height="310" rx="14" fill="${YEL}" opacity=".35"/>${[18, 20, 22, 24, 26].map((t) => `<path d="M110 ${TY(t)}H1170" stroke="rgba(36,49,58,.12)" stroke-width="2"/>`).join("")}<path d="${wave}" fill="${TEAL}" opacity=".9"/><path d="${windD}" fill="none" stroke="${W}" stroke-width="10"/><path d="${windD}" fill="none" stroke="${TERD}" stroke-width="4" stroke-dasharray="12 8"/>${months.map(([, t, w], i) => `<circle cx="${MX(i)}" cy="${WY(w)}" r="8" fill="${W}" stroke="${TERD}" stroke-width="4"/><circle cx="${MX(i)}" cy="${TY(t)}" r="7" fill="${W}"/>`).join("")}</svg>
<div class="md-months" style="left:${MX(0) - 86}px;top:482px;width:1032px" data-animate>${months.map(([m, t, w], i) => `<p class="${i === 1 ? "on" : ""}"><b>${m}</b>น้ำ ${t}° · ลม ${w}</p>`).join("")}</div>`),
    s(8, "", "ติดต่อ", `
${wall("low", "M1280 0V596H980L1180 0z")}
<svg class="d md-art md-rise" style="left:380px;top:40px;width:520px;height:556px" viewBox="0 0 520 556" data-animate aria-hidden="true"><rect x="120" y="40" width="280" height="420" rx="40" fill="#fbe7c6"/><circle cx="260" cy="250" r="46" fill="${YEL}"/><path d="M120 280h280v140a40 40 0 0 1-40 40H160a40 40 0 0 1-40-40z" fill="${TEAL}"/>${[0, 1, 2, 3].map((r) => `<path d="M140 ${306 + r * 30}h240" stroke="#5fb8c0" stroke-width="3"/>`).join("")}<rect x="120" y="40" width="280" height="420" rx="40" fill="none" stroke="${TEAL}" stroke-width="16"/>
${[0, 1].map((side) => { const x = side ? 408 : 112, dir = side ? 1 : -1; return `<path d="M${x} 52L${x + dir * 100} 22V490L${x} 448z" fill="${TEAL}"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${x + dir * 12} ${74 + i * 28}L${x + dir * 88} ${54 + i * 30}" stroke="${TEALD}" stroke-width="5"/>`).join(""); }).join("")}
<rect x="96" y="460" width="328" height="22" fill="${TW}"/><rect x="130" y="482" width="260" height="44" fill="${TER}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${150 + i * 44}" cy="468" r="15" fill="${i % 2 ? "#e0315a" : "#c81d3a"}"/>`).join("")}</svg>
<div style="left:64px;top:150px;width:320px"><h2 data-words>เปิดหน้าต่าง<br>รับทะเล</h2><p data-animate>ยืนยันแผนภายใน 31 ธันวาคม 2569 เพื่อล็อกห้องวิวทะเลทั้งสามเกาะ</p></div>
<div style="left:930px;top:170px;width:300px"><p class="md-k" data-animate>คุณมาริสา · ผู้วางแผนทริป</p><ul class="md-contact" data-animate><li>โทร 02-000-0617</li><li>LINE @azurecourtyard</li><li>นัดคุยวันเสาร์ 10:00–16:00</li></ul></div>`),
  ].join("\n"),
};
