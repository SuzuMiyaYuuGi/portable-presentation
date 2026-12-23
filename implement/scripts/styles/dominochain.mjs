import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

/* Plan: eight tabletop scenes; each has 3 depth layers, directional light, 40+ parts, and rest-state motion. */

const id = "dominochain";
const S = `[data-style="${id}"]`;
const GROUND = "#f2efe9", WHITE = "#ffffff", INK = "#1b1b1b";
const BLUE = "#3557ff", ORANGE = "#ff5a36", YELLOW = "#ffd23f";
const N = 8;
const s = (n, section, body) => slide({
  cls: `dc dc${n}`,
  brand: "TIPPING POINT PMO",
  section,
  foot: "ตัวอย่างสมมติ · ตัวเลขทั้งหมดเป็นข้อมูลจำลอง",
  n, total: N,
  back: `<canvas class="dc-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const startValues = [1, 2, 3];
const cutValues = [4, 5, 6];
const startHtml = startValues.map((v) => `<button type="button" aria-label="เริ่มผลักไทล์ ${String(v).padStart(2, "0")}"><span>${String(v).padStart(2, "0")}</span></button>`).join("");
const cutHtml = cutValues.map((v) => `<button type="button" aria-label="ถอดไทล์ ${String(v).padStart(2, "0")}"><span>${String(v).padStart(2, "0")}</span></button>`).join("");
const measureValues = [1, 1.5, 2.25, 3.375, 5.0625, 7.59375];
const measureHtml = measureValues.map((v, i) => `<button type="button" class="dc6-hit h${i + 1}" aria-label="วัดไทล์ ${String(i + 1).padStart(2, "0")} ขนาด ${v.toFixed(2)} เท่า"><i aria-hidden="true"></i></button>`).join("");

const css = shellCss(id, {
  a1: BLUE, a2: ORANGE, a3: YELLOW, bg0: GROUND, bg1: WHITE,
  ink: INK, muted: "#55514b", line: "rgba(27,27,27,.16)", soft: "#fffaf0",
}, {
  display: '"K2D","Rammetto One","Leelawadee UI",sans-serif',
  sans: '"K2D","Leelawadee UI",sans-serif', stage: 660,
}) + String.raw`
${S} .slide{background:${GROUND};overflow:hidden;color:${INK}}
${S} .dc-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .content{color:${INK}}
${S} :is(h1,h2,h3){font-family:"K2D","Leelawadee UI",sans-serif;font-weight:500;color:${INK};letter-spacing:-.025em}
${S} h1{font-size:108px;line-height:1.34}
${S} h2{font-size:54px;line-height:1.34}
${S} .content p{font:500 19px/1.58 "K2D","Leelawadee UI",sans-serif;color:#2f2d2a}
${S} .dc-en{font-family:"Rammetto One","K2D",sans-serif;letter-spacing:.02em}
${S} .dc-kicker{display:block;margin-bottom:10px;font:400 18px/1.4 "Rammetto One",sans-serif;letter-spacing:.08em;color:#2542cf}
${S} strong{font-weight:700;color:${INK}}
html${S}${S} .header{left:56px;top:25px;padding:0}
${S} .header .brand{gap:11px;align-items:center}
${S} .header .mark{width:30px;height:30px;color:${ORANGE}}
${S} .brand-text strong{font:400 14px/1.36 "Rammetto One",sans-serif;letter-spacing:.06em;color:${INK}}
${S} .brand-text span{font:500 14px/1.4 "K2D",sans-serif;color:#4c4842}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:44px;padding:0 36px;justify-content:space-between;border:0;background:none;color:#514c45;pointer-events:none}
${S} .footer span{font:500 14px/1.4 "K2D",sans-serif;color:#3d3934;background:rgba(242,239,233,.94);padding:4px 11px;border-radius:999px}
@keyframes dcIn{from{opacity:0;transform:translateY(36px) scale(.97)}to{opacity:1;transform:none;filter:none}}
@keyframes dcSlideIn{from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:dcIn;animation-duration:.9s}
${S} .slide.active [data-words] .w{animation-name:dcSlideIn;animation-duration:.78s}

/* 1 — cover */
${S} .dc1 .t{left:58px;top:108px;width:430px}
${S} .dc1 h1{font-size:104px}
${S} .dc1 .t p{width:390px;margin-top:14px;font-size:19px}
${S} .dc1 .dc-note{left:850px;top:104px;width:330px;padding-left:14px;border-left:4px solid ${ORANGE};font-size:18px!important}
${S} .dc1 .dc-note b{font:400 18px/1.4 "Rammetto One";color:#a7351f}

/* 2 — six numbers */
${S} .dc2 .t{left:56px;top:112px;width:360px}
${S} .dc2 .t p{width:340px;margin-top:12px}
${S} .dc2 .dc-sum{left:56px;top:420px;width:356px;padding-top:10px;border-top:2px solid ${INK}}
${S} .dc2 .dc-sum b{display:block;margin-bottom:26px;font:400 66px/1.1 "Rammetto One";color:#2542cf}
${S} .dc2 .dc-sum span{display:block;font-size:17px!important}
${S} .dc2 .dc-keys{left:420px;top:592px;width:780px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.96);box-shadow:0 6px 16px rgba(44,36,27,.14)}
${S} .dc2 .dc-keys span{font-size:15px!important;line-height:1.45;color:#332f2b}
${S} .dc2 .dc-keys b{display:block;font:400 15px/1.4 "Rammetto One";color:#1f37b8}

/* 3 — play */
${S} .dc3 .t{left:56px;top:98px;width:410px}
${S} .dc3 .t p{width:390px;margin-top:10px}
${S} .dc3 .dc-result{left:56px;top:320px;width:386px}
${S} .dc-result .dc-kicker{margin-bottom:4px;color:#a7351f}
${S} .dc-result b{display:block;font:500 48px/1.34 "K2D";color:${INK};letter-spacing:-.03em}
${S} .dc-result p{margin-top:6px;font-size:18px!important}
${S} .dc3 .dc-play{left:56px;top:510px;width:420px;display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}
${S} .dc-group{min-width:0}
${S} .dc-group>span{display:block;margin-bottom:5px;font-size:15px;color:#403c37}
${S} .dc-pick{display:flex;gap:8px}
${S} .dc-pick button{width:48px;height:48px;padding:0;border:2px solid #b8b1a8;border-radius:50%;background:${WHITE};color:${INK};font:400 15px/1 "Rammetto One";cursor:pointer;box-shadow:0 5px 12px rgba(44,36,27,.12)}
${S} .dc-pick button[aria-pressed=true]{border-color:${BLUE};background:${BLUE};color:${WHITE};transform:translateY(-2px)}
${S} .dc-pick:last-child button[aria-pressed=true]{border-color:#a7351f;background:#a7351f}
${S} .dc-pick button:focus-visible{outline:3px solid ${INK};outline-offset:3px}

/* 4 — flat map */
${S} .dc4 .t{left:790px;top:88px;width:434px;text-align:right}
${S} .dc4 .t p{width:410px;margin:10px 0 0 auto}
${S} .dc4 .dc-mapnote{left:816px;top:345px;width:344px;padding-top:10px;border-top:2px solid ${ORANGE};text-align:right}
${S} .dc4 .dc-mapnote b{display:block;margin-bottom:26px;font:400 54px/1.1 "Rammetto One";color:#a7351f}
${S} .dc4 .dc-mapnote span{display:block;font-size:17px!important}

/* 5 — two races */
${S} .dc5 .t{left:56px;top:86px;width:410px}
${S} .dc5 .t p{width:380px;margin-top:8px}
${S} .dc5 .dc-race{left:56px;top:320px;width:400px;display:grid;grid-template-columns:1fr 1fr;gap:22px;text-align:left}
${S} .dc-race b{display:block;margin-bottom:26px;font:400 60px/1.05 "Rammetto One";color:${INK}}
${S} .dc-race div:last-child b{color:#a7351f}
${S} .dc-race span{display:block;font-size:16px!important}

/* 6 — measure */
${S} .dc6 .t{left:56px;top:86px;width:390px}
${S} .dc6 .t p{width:370px;margin-top:8px}
${S} .dc6 .dc-measure{left:56px;top:365px;width:350px}
${S} .dc-measure b{display:block;margin-bottom:26px;font:400 74px/1.08 "Rammetto One";color:#2542cf}
${S} .dc-measure span{display:block;margin-top:2px;font-size:19px!important;line-height:1.5}
${S} .dc-measure small{display:block;margin-top:7px;font-size:16px!important;color:#4d4841}
${S} .dc6 .dc-hits{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .dc6-hit{position:absolute;width:58px;height:58px;pointer-events:auto;border:2px solid transparent;border-radius:18px;background:none;color:transparent;cursor:pointer}
${S} .dc6-hit.h1{left:441px;top:574px}${S} .dc6-hit.h2{left:561px;top:544px}${S} .dc6-hit.h3{left:681px;top:514px}${S} .dc6-hit.h4{left:796px;top:484px}${S} .dc6-hit.h5{left:911px;top:454px}${S} .dc6-hit.h6{left:1031px;top:439px}
${S} .dc6-hit i{position:absolute;right:4px;bottom:2px;width:44px;height:44px;border:4px solid ${ORANGE};border-radius:50%;background:rgba(255,255,255,.9);box-shadow:0 6px 16px rgba(42,32,22,.18)}
${S} .dc6-hit i::before,${S} .dc6-hit i::after{content:"";position:absolute;left:50%;top:50%;width:18px;height:3px;background:${ORANGE};transform:translate(-50%,-50%)}
${S} .dc6-hit i::after{transform:translate(-50%,-50%) rotate(90deg)}
${S} .dc6-hit[aria-pressed=true]{border-color:${BLUE};box-shadow:0 0 0 5px rgba(53,87,255,.12)}
${S} .dc6-hit[aria-pressed=true] i{border-color:${BLUE}}
${S} .dc6-hit[aria-pressed=true] i::before,${S} .dc6-hit[aria-pressed=true] i::after{background:${BLUE}}
${S} .dc6-hit:focus-visible{outline:3px solid ${INK};outline-offset:3px}

/* 7 — gap and owner */
${S} .dc7 .t{left:56px;top:102px;width:430px}
${S} .dc7 .t p{width:390px;margin-top:10px}
${S} .dc7 .dc-owner{left:56px;top:382px;width:360px;padding:14px 0 0 16px;border-top:3px solid ${ORANGE};border-left:3px solid ${ORANGE};background:linear-gradient(90deg,rgba(255,255,255,.82),rgba(255,255,255,0));border-radius:14px 0 0 14px}
${S} .dc-owner b{display:block;font:500 27px/1.35 "K2D";color:${INK}}
${S} .dc-owner span{display:block;margin-top:3px;font-size:17px!important}
${S} .dc-owner strong{display:block;margin-top:9px;font:400 20px/1.3 "Rammetto One";color:#a7351f}

/* 8 — close */
${S} .dc8 .t{left:662px;top:125px;width:472px}
${S} .dc8 h1{font-size:88px}
${S} .dc8 .t p{width:436px;margin-top:14px}
${S} .dc8 .dc-last{left:662px;top:444px;width:402px;padding-top:10px;border-top:2px solid ${BLUE};font-size:17px!important}
${S} .dc-last b{font:400 19px/1.35 "Rammetto One";color:#2542cf}

@media(max-width:720px){
  ${S} .dc-scene{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;max-width:100%}
  html${S}${S} .header{position:relative;inset:auto;padding:10px 22px 6px;background:none;align-items:flex-start}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 12px}
  ${S} .content>*{padding:10px 22px!important}
  ${S} :is(h1,h2){text-align:left!important}
  ${S} h1{font-size:54px;line-height:1.34}
  ${S} h2{font-size:38px;line-height:1.34}
  ${S} .content p{font-size:18px;line-height:1.58}
  ${S} :is(.dc1 .t,.dc2 .t,.dc3 .t,.dc4 .t,.dc5 .t,.dc6 .t,.dc7 .t,.dc8 .t){width:auto!important}
  ${S} :is(.dc1 .t p,.dc2 .t p,.dc3 .t p,.dc4 .t p,.dc5 .t p,.dc6 .t p,.dc7 .t p,.dc8 .t p){width:auto!important;margin-left:0;margin-right:0}
  ${S} .dc2 .dc-keys{width:auto!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px}
  ${S} .dc3 .dc-play{width:auto!important;grid-template-columns:1fr;gap:14px}
  ${S} .dc3 .dc-result{width:auto!important}
  ${S} .dc4 .dc-mapnote,.dc5 .dc-race,.dc6 .dc-measure,.dc7 .dc-owner,.dc8 .dc-last{width:auto!important;text-align:left!important;margin-left:0}
  ${S} .dc6 .dc-hits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:auto!important;height:auto!important;gap:8px;padding:10px 22px!important;pointer-events:auto}
  ${S} .dc6-hit{position:relative!important;inset:auto!important;width:100%!important;min-width:44px;height:50px!important;border-color:rgba(53,87,255,.28);background:rgba(255,255,255,.72)}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;gap:10px;background:none}
}
`;

export default {
  id, name: "Domino Chain", category: "project", register: "corporate", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=K2D:wght@500;700&family=Rammetto+One&display=swap",
  icons: [["hand-pointing", "fill"]],
  routing: {
    useWhen: "นำเสนอแผนงาน การส่งมอบต่อเนื่อง และเหตุผลที่จุดเล็กจุดหนึ่งทำให้ทั้งโครงการช้าหรือล้มได้",
    fonts: "Rammetto One EN · K2D TH",
    grammar: "โต๊ะประกอบฉากมุมเอียง ไทล์โดมิโนน้อยเรียงเป็นเส้นโค้งและจุดเป็นข้อมูล แต่ละหน้าทดลองแรงส่งหยุดที่ช่องว่าง แผนที่เชื่อมโยง และผลกระทบแบบคูณ",
    avoid: "งานที่ไม่มีลำดับส่งต่อ ตัวเลขลอยโดยไม่ตรวจ และช่องว่างที่ไม่มีผู้รับผิดชอบ",
  },
  css,
  slides: [
    s(1, "แผนส่งมอบที่หยุดไม่ได้", `<div class="t"><span class="dc-kicker" data-animate>PROJECT CONTROL ROOM</span><h1 data-words>จุดหนึ่งล้ม<br>ทั้งแผนพลิก</h1><p data-animate>เรื่องเล็กที่จุดเริ่มต้นกลายเป็นความล่าช้าทั้งแผน ถ้าจุดถัดไปไม่มีใครรับช่วง</p></div><p class="dc-note" data-animate><b>15 จุดส่งต่อ</b><br>ทุกไทล์แตะกันด้วยเวลา เจ้าของ และเงื่อนไขรับงานเดียวกัน</p>`),
    s(2, "หกข้อตกลง", `<div class="t"><h2 data-words>หกข้อตกลง<br>ต้องอยู่ครบ</h2><p data-animate>จุดบนไทล์คือน้ำหนักผลกระทบ ตั้งแต่ 1 ถึง 6 ถ้าข้อใดหลุด ปลายทางจะช้าตาม</p></div><div class="dc-sum"><b>21</b><span>คะแนนรวมจาก 1 + 2 + 3 + 4 + 5 + 6</span></div><div class="dc-keys"><span><b>01</b>เป้าหมาย</span><span><b>02</b>เจ้าของ</span><span><b>03</b>เกณฑ์รับ</span><span><b>04</b>กำลังคน</span><span><b>05</b>กันชน</span><span><b>06</b>ผู้รับมอบ</span></div>`),
    s(3, "ลองผลักสายงาน", `<div class="t"><h2 data-words>ไทล์ถัดไป<br>หยุดได้ที่หนึ่งช่อง</h2><p data-animate>เลือกจุดเริ่มและไทล์ที่ถอด สายจะล้มต่อเนื่องจนถึงช่องว่าง จากนั้นเวลาและงบจะค้างอยู่ที่นั่น</p></div>
      <div class="dc-result"><span class="dc-kicker" id="dc3Head">ล้ม 3 ไทล์ก่อนถึง 04</span><b id="dc3Cost">0.54 ล้านบาท</b><p id="dc3Words">ช้าเพิ่ม 9 ชั่วโมง · ไทล์ 04 ถูกถอดออก</p></div>
      <div class="dc-play"><div class="dc-group"><span>จุดเริ่ม</span><div class="dc-pick" id="dcStart">${startHtml}</div></div><div class="dc-group"><span>ไทล์ที่ถอด</span><div class="dc-pick" id="dcCut">${cutHtml}</div></div></div>`),
    s(4, "เส้นเชื่อมที่กางออก", `<div class="t"><h2 data-words>พอไทล์นอนลง<br>แผนกางเป็นแผนที่</h2><p data-animate>แต่ละใบเก็บสองปลายที่แตะกัน เมื่อหงายขึ้นจึงเห็นว่าใครส่งให้ใคร และเส้นใดมีความเสี่ยงซ่อนอยู่</p></div><div class="dc-mapnote"><b>6</b><span>เส้นเชื่อมหลักในแผนที่เดียว<br>ทุกเส้นมีเจ้าของและวันที่ส่ง</span></div>`),
    s(5, "มีกันชนหรือไม่มี", `<div class="t"><h2 data-words>ต่างกันที่<br>ช่องกันชนเดียว</h2><p data-animate>สองสายใช้ไทล์ชุดเดียวกัน ต่างกันที่ช่องกันชนเดียว</p></div><div class="dc-race"><div><b>18</b><span>วัน · ไม่มีกันชน</span></div><div><b>11</b><span>วัน · มีกันชน</span></div></div>`),
    s(6, "ผลทบต่อจุด", `<div class="t"><h2 data-words>ผลไม่โตทีละหนึ่ง<br>มันคูณทีละ 1.5</h2><p data-animate>จาก 1 หน่วยที่ต้นสาย ไปถึงไทล์ที่หก 7.59 เท่า จุดเล็กจึงต้องวัดทั้งขนาดและผลที่ตามมา</p></div><div class="dc-measure"><b id="dc6Value">1.00×</b><span id="dc6Name">ไทล์ 01 · ต้นทาง</span><small id="dc6Note">ผลกระทบ 4.0% ของทั้งสาย</small></div><div class="dc-hits">${measureHtml}</div>`),
    s(7, "ช่องว่างและเจ้าของ", `<div class="t"><h2 data-words>ช่องว่างหนึ่งช่อง<br>มีเจ้าของชัดเจน</h2><p data-animate>ไทล์ 04 ไม่ได้หายไปจริง ๆ แต่ถูกเลื่อนออกเพราะข้อมูลลูกค้ายังไม่ผ่านเกณฑ์รับ</p></div><div class="dc-owner"><b>เจ้าของไทล์ 04</b><span>ฝ่ายข้อมูลลูกค้าเป็นผู้นำส่ง</span><strong>ต้องส่งก่อน 14:00</strong></div>`),
    s(8, "จุดที่ต้องยืน", `<div class="t"><h1 data-words>เหลือหนึ่งไทล์<br>ที่ต้องยืน</h1><p data-animate>ความสำเร็จไม่ใช่การล้มทั้งแถว แต่คือการรู้ว่าจุดใดต้องรับน้ำหนักไว้ ก่อนส่งต่อให้คนถัดไป</p></div><p class="dc-last"><b>LAST TILE / 01</b><br>จุดที่ยังยึดเวลา เจ้าของ และคำมั่นไว้พร้อมกัน</p>`),
  ].join(""),
  script: liveJs + String.raw`
{
const TAU = Math.PI * 2;
const starts = [1, 2, 3], cuts = [4, 5, 6], measures = [1, 1.5, 2.25, 3.375, 5.0625, 7.59375];
const GROUND = "#f2efe9", WHITE = "#ffffff", INK = "#1b1b1b", BLUE = "#3557ff", ORANGE = "#ff5a36", YELLOW = "#ffd23f";
const state = { start: 1, cut: 4, picked: 0, kickAt: -10, liveT: 0, redraw3: null, redraw6: null };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = live.mix;
const rrPath = (c, x, y, w, h, r) => {
r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
c.beginPath();
c.moveTo(x + r, y);
c.lineTo(x + w - r, y);
c.quadraticCurveTo(x + w, y, x + w, y + r);
c.lineTo(x + w, y + h - r);
c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
c.lineTo(x + r, y + h);
c.quadraticCurveTo(x, y + h, x, y + h - r);
c.lineTo(x, y + r);
c.quadraticCurveTo(x, y, x + r, y);
c.closePath();
};
const linear = (c, x0, y0, x1, y1, stops) => {
const g = c.createLinearGradient(x0, y0, x1, y1);
for (const p of stops) g.addColorStop(p[0], p[1]);
return g;
};
const radial = (c, x0, y0, r0, x1, y1, r1, stops) => {
const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
for (const p of stops) g.addColorStop(p[0], p[1]);
return g;
};
const table = (c, w, h, t, mode = 0) => {
c.fillStyle = linear(c, 0, 0, w, h, [[0, "#f7f4ee"], [.52, GROUND], [1, "#e7e0d6"]]);
c.fillRect(0, 0, w, h);
c.fillStyle = linear(c, 0, 0, 0, 120, [[0, "#fffdf9"], [1, "#e9e2d8"]]);
c.fillRect(0, 0, w, 112);
for (let i = 0; i < 8; i++) {
const x = 42 + i * 166;
c.fillStyle = "rgba(255,255,255," + (.3 + (i % 3) * .07) + ")";
c.beginPath();
c.moveTo(x, 0); c.lineTo(x + 76, 0); c.lineTo(x + 124, 112); c.lineTo(x + 32, 112); c.closePath(); c.fill();
}
c.strokeStyle = "rgba(27,27,27,.12)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(0, 112); c.lineTo(w, 112); c.stroke();
c.fillStyle = linear(c, 0, 112, w, h, [[0, "#fffaf1"], [.38, GROUND], [1, "#ddd5ca"]]);
c.beginPath(); c.moveTo(0, 108); c.lineTo(w, 108); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();
const lightX = 120 + ((t * 20 + mode * 91) % 240);
c.fillStyle = linear(c, lightX, 80, lightX + 520, 670, [[0, "rgba(255,255,255,.48)"], [.48, "rgba(255,255,255,.11)"], [1, "rgba(255,255,255,0)"]]);
c.beginPath(); c.moveTo(lightX, 110); c.lineTo(lightX + 330, 110); c.lineTo(lightX + 720, h); c.lineTo(lightX + 170, h); c.closePath(); c.fill();
c.save(); c.globalAlpha = .28;
c.strokeStyle = BLUE; c.lineWidth = 2;
for (let a = 0; a < 5; a++) {
c.beginPath(); c.ellipse(620 + a * 10, 392 + a * 2, 470 + a * 46, 112 + a * 9, -.08 + a * .012, .12, Math.PI - .12); c.stroke();
}
c.restore();
for (let i = 0; i < 56; i++) {
const x = 22 + i * 22.4, len = i % 7 === 0 ? 14 : 7;
c.strokeStyle = i % 7 === 0 ? "rgba(53,87,255,.55)" : "rgba(27,27,27,.28)";
c.lineWidth = i % 7 === 0 ? 2 : 1;
c.beginPath(); c.moveTo(x, 650); c.lineTo(x + (i - 28) * .22, 650 - len); c.stroke();
}
c.fillStyle = linear(c, 0, 656, 0, h, [[0, "#d5cdc2"], [.18, "#fffdf8"], [1, "#d2c9bd"]]);
c.fillRect(0, 656, w, h - 656);
c.strokeStyle = "rgba(27,27,27,.2)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(0, 656); c.lineTo(w, 656); c.stroke();
for (let i = 0; i < 23; i++) {
const y = 160 + i * 21;
c.fillStyle = "rgba(255,255,255," + (.055 + (i % 4) * .012) + ")";
c.fillRect(0, y, w, 1 + (i % 3) * .4);
}
for (let i = 0; i < 30; i++) {
const y = 150 + i * 16.4, x = 24 + (i * 83) % 260;
c.strokeStyle = "rgba(118,103,86," + (.025 + (i % 5) * .006) + ")";
c.lineWidth = .7 + (i % 3) * .2;
c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 250, y - 5, x + 520, y + 5, x + 820, y); c.stroke();
}
for (let i = 0; i < 3; i++) {
c.strokeStyle = "rgba(255,255,255," + (.10 - i * .02) + ")"; c.lineWidth = 8 - i * 2;
c.beginPath(); c.moveTo(160 + i * 95, 122); c.lineTo(540 + i * 120, 654); c.stroke();
}
for (let i = 0; i < 7; i++) {
c.strokeStyle = "rgba(53,87,255," + (.08 + i * .008) + ")";
c.lineWidth = 1.2;
c.beginPath(); c.moveTo(0, 150 + i * 72); c.lineTo(w, 132 + i * 74); c.stroke();
}
for (let i = 0; i < 18; i++) {
const x = 68 + i * 66, y = 130 + Math.sin(i * 1.9) * 5;
c.fillStyle = i % 6 === 0 ? ORANGE : "#8e877d";
c.beginPath(); c.arc(x, y, i % 6 === 0 ? 3.8 : 2.6, 0, TAU); c.fill();
c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1; c.stroke();
}
for (let sx = 0; sx < 2; sx++) for (let sy = 0; sy < 2; sy++) {
const x = sx ? w - 58 : 28, y = sy ? h - 76 : 130;
c.strokeStyle = "rgba(27,27,27,.24)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(x + (sx ? -22 : 22), y); c.lineTo(x, y);
c.lineTo(x, y + (sy ? -22 : 22)); c.stroke();
}
};
const shadow = (c, x, y, w, h, a = .24, rot = 0) => {
c.save(); c.translate(x, y); c.rotate(rot);
const g = radial(c, 0, 0, 2, 0, 0, Math.max(w, h) * .62, [[0, "rgba(32,25,18," + a + ")"], [.55, "rgba(32,25,18," + a * .42 + ")"], [1, "rgba(32,25,18,0)"]]);
c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, TAU); c.fill(); c.restore();
};
const pipCoords = [
[],
[[.5, .5]],
[[.3, .32], [.7, .68]],
[[.27, .27], [.5, .5], [.73, .73]],
];
const pipDot = (c, x, y, r, col) => {
c.fillStyle = "rgba(27,27,27,.18)"; c.beginPath(); c.arc(x + 1.5, y + 2, r, 0, TAU); c.fill();
c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.25)"; c.lineWidth = Math.max(1, r * .18); c.stroke();
c.fillStyle = "rgba(255,255,255,.42)"; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .32, 0, TAU); c.fill();
c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r * .62, .15, 1.7); c.stroke();
};
const pipsOn = (c, x, y, w, h, value, flat = false, hot = 0) => {
const pair = [[0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3]][clamp(value, 1, 6) - 1];
for (let half = 0; half < 2; half++) {
const cy = y + h * (half ? .75 : .25);
const pts = pipCoords[pair[half]];
for (const p of pts) {
const px = x + w * (.22 + p[0] * .56);
const py = cy + (p[1] - .5) * h * .32;
const r = Math.max(2.4, Math.min(w, h) * .055);
const col = half ? ORANGE : BLUE;
pipDot(c, px, py, flat ? r * .78 : r, hot ? YELLOW : col);
}
}
};
const domino = (c, o) => {
const { x, y, w, h, value = 3, rot = 0, lean = rot, scale = 1, fallen = 0,
alpha = 1, selected = false, hot = 0, depth = 1, flat = false, fallAngle = Math.PI * .46 * depth } = o;
const ww = w * scale, hh = h * scale;
c.save();
c.globalAlpha = alpha;
shadow(c, x + ww * .18, y + 8, ww * .82, ww * .27, flat ? .18 : .25, flat ? rot : 0);
if (!flat) {
const ry = y + 10;
c.fillStyle = linear(c, 0, ry, 0, ry + hh * .42, [[0, "rgba(27,27,27,.15)"], [1, "rgba(27,27,27,0)"]]);
c.beginPath(); c.moveTo(x - ww * .34, ry); c.lineTo(x + ww * .34, ry); c.lineTo(x + ww * .22 * scale, ry + hh * .42); c.lineTo(x - ww * .22 * scale, ry + hh * .42); c.closePath(); c.fill();
}
c.translate(x, y);
if (flat) {
c.rotate(rot);
c.scale(1, .62);
c.fillStyle = "#b7aea2";
rrPath(c, -ww / 2 + 10, -hh / 2 + 14, ww, hh, 16); c.fill();
c.fillStyle = linear(c, -ww / 2, -hh / 2, ww / 2, hh / 2, [[0, WHITE], [.55, "#f3eee6"], [1, "#dcd3c8"]]);
rrPath(c, -ww / 2, -hh / 2, ww, hh, 16); c.fill();
c.strokeStyle = selected ? BLUE : "rgba(27,27,27,.55)"; c.lineWidth = selected ? 5 : 2.5; c.stroke();
c.strokeStyle = "rgba(27,27,27,.34)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(-ww * .38, 0); c.lineTo(ww * .38, 0); c.stroke();
pipsOn(c, -ww / 2, -hh / 2, ww, hh, value, true, hot);
} else {
c.rotate(lean * (1 - fallen) + fallAngle * fallen);
const thick = Math.max(7, ww * .19);
c.fillStyle = "#b5ada2"; rrPath(c, -ww / 2 + thick, -hh, ww, hh, 15); c.fill();
c.fillStyle = "#d7d0c6"; c.beginPath(); c.moveTo(-ww / 2, -hh + 8); c.lineTo(-ww / 2 + thick, -hh + 14); c.lineTo(-ww / 2 + thick, 9); c.lineTo(-ww / 2, 0); c.closePath(); c.fill();
c.fillStyle = linear(c, -ww / 2 + thick, -hh, ww / 2 + thick, 0, [[0, "#d6cfc5"], [1, "#8e877e"]]); c.beginPath(); c.moveTo(ww / 2, -hh + 6); c.lineTo(ww / 2 + thick, -hh + 14); c.lineTo(ww / 2 + thick, 8); c.lineTo(ww / 2, 0); c.closePath(); c.fill();
const face = linear(c, -ww / 2, -hh, ww / 2, 0, [[0, WHITE], [.44, "#f8f5ef"], [.78, "#eee8df"], [1, "#ddd4c8"]]);
c.fillStyle = face; rrPath(c, -ww / 2, -hh, ww, hh, 14); c.fill();
c.strokeStyle = selected ? BLUE : "rgba(27,27,27,.62)"; c.lineWidth = selected ? 5 : 2.4; c.stroke();
c.strokeStyle = "rgba(255,255,255,.88)"; c.lineWidth = 2;
rrPath(c, -ww / 2 + 5, -hh + 5, ww - 10, hh - 10, 11); c.stroke();
c.strokeStyle = "rgba(27,27,27,.32)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(-ww * .38, -hh * .5); c.lineTo(ww * .38, -hh * .5); c.stroke();
pipsOn(c, -ww / 2, -hh, ww, hh, value, false, hot);
c.strokeStyle = "rgba(255,255,255,.65)"; c.lineWidth = 1.5;
c.beginPath(); c.moveTo(-ww * .34, -hh + 10); c.lineTo(ww * .28, -hh + 10); c.stroke();
}
c.restore();
};
const link = (c, a, b, col = BLUE, t = 0, active = true, width = 4) => {
const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 22;
c.strokeStyle = col; c.lineWidth = width; c.lineCap = "round";
c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(mx, my, b[0], b[1]); c.stroke();
c.strokeStyle = "rgba(255,255,255,.62)"; c.lineWidth = 1.5;
c.beginPath(); c.moveTo(a[0], a[1] - 2); c.quadraticCurveTo(mx, my - 2, b[0], b[1] - 2); c.stroke();
if (active) {
for (let k = 0; k < 3; k++) {
const u = (t * .18 + k / 3) % 1, v = 1 - u;
const px = v * v * a[0] + 2 * v * u * mx + u * u * b[0];
const py = v * v * a[1] + 2 * v * u * my + u * u * b[1];
c.fillStyle = YELLOW; c.beginPath(); c.arc(px, py, 4.5, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.35)"; c.lineWidth = 1; c.stroke();
}
}
};
const point = (x, y) => [x, y];
const curve = (pts, n = 6) => {
const out = [];
for (let i = 0; i < n; i++) {
const u = n === 1 ? 0 : i / (n - 1), q = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
const v = u * (pts.length - 1) - q;
out.push([lerp(pts[q][0], pts[q + 1][0], v), lerp(pts[q][1], pts[q + 1][1], v)]);
}
return out;
};
const glint = (c, x, y, r, a = .2) => {
const g = radial(c, x, y, 0, x, y, r, [[0, "rgba(255,255,255," + a + ")"], [1, "rgba(255,255,255,0)"]]);
c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
};
const brassPin = (c, x, y, r = 5, hot = false) => {
c.fillStyle = "rgba(27,27,27,.20)"; c.beginPath(); c.arc(x + 1.5, y + 2, r, 0, TAU); c.fill();
c.fillStyle = radial(c, x - r * .3, y - r * .35, 0, x, y, r, [[0, "#fff9d9"], [.55, hot ? ORANGE : YELLOW], [1, "#8d711c"]]);
c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.52)"; c.lineWidth = 1.2; c.stroke();
};
const scene1 = (c, w, h, t) => {
table(c, w, h, t, 1);
const pts = [[82, 606], [230, 552], [390, 606], [550, 548], [710, 594], [860, 548], [980, 455], [1100, 400], [1020, 330], [880, 345], [770, 430]];
const q = curve(pts, 15);
for (let i = 0; i < q.length - 1; i++) link(c, [q[i][0], q[i][1] + 6], [q[i + 1][0], q[i + 1][1] + 6], i === 0 ? ORANGE : BLUE, t + i * .17, true, 3.4);
for (let i = 0; i < q.length; i++) {
const [x, y] = q[i], sc = .80 + (i / 14) * .22;
const lean = i === 0 ? .34 + Math.sin(t * 1.15) * .022 : (i === 14 ? -.10 : Math.sin(i * .7) * .022);
c.save(); c.globalAlpha = .08 + (i % 4) * .012;
c.fillStyle = linear(c, x, y, x + 92, y + 44, [[0, "#29231d"], [1, "rgba(41,35,29,0)"]]);
c.beginPath(); c.moveTo(x - 16, y + 4); c.lineTo(x + 24, y + 4); c.lineTo(x + 112, y + 48); c.lineTo(x + 62, y + 55); c.closePath(); c.fill(); c.restore();
domino(c, { x, y, w: 88, h: 148, value: (i % 6) + 1, scale: sc, lean, depth: i > 9 ? 1 : .72, hot: i === 0 ? 1 : 0 });
}
for (let i = 0; i < 15; i++) {
const [x, y] = q[i];
c.fillStyle = i === 0 ? ORANGE : (i % 5 === 0 ? YELLOW : BLUE);
c.beginPath(); c.arc(x + 27, y + 20, i === 0 ? 5.5 : 3.2, 0, TAU); c.fill();
c.strokeStyle = "rgba(255,255,255,.86)"; c.lineWidth = 1.2; c.stroke();
}
c.fillStyle = linear(c, 44, 548, 44, 612, [[0, "#ff8a6c"], [.5, ORANGE], [1, "#8d2d1b"]]);
rrPath(c, 42, 570, 64, 20, 9); c.fill();
c.strokeStyle = "rgba(27,27,27,.45)"; c.lineWidth = 2; c.stroke();
c.fillStyle = YELLOW; c.beginPath(); c.moveTo(115, 580); c.lineTo(98, 568); c.lineTo(98, 592); c.closePath(); c.fill();
c.fillStyle = INK; c.font = '400 16px "Rammetto One"'; c.textAlign = "center"; c.fillText("01", 74, 560);
for (let i = 2; i < 14; i += 3) {
const a = q[i], b = q[i + 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
c.save(); c.translate(a[0] + 4, a[1] + 48); c.rotate(ang);
c.fillStyle = "rgba(255,210,63,.76)"; c.beginPath(); c.moveTo(12, 0); c.lineTo(-5, -7); c.lineTo(-5, 7); c.closePath(); c.fill(); c.restore();
}
glint(c, 620 + Math.sin(t * .35) * 150, 250 + Math.cos(t * .27) * 45, 160, .15);
};

const scene2 = (c, w, h, t) => {
table(c, w, h, t, 2);
const xs = [500, 625, 750, 875, 1000, 1120];
const ys = [600, 565, 535, 515, 535, 565];
const ws = [166, 174, 182, 190, 198, 206];
const hs = [380, 400, 420, 440, 460, 480];
c.fillStyle = linear(c, 0, 604, 0, 624, [[0, "#fffdf8"], [.55, "#b7aea2"], [1, "#756d64"]]);
rrPath(c, 410, 604, 822, 16, 8); c.fill();
for (let i = 0; i < 34; i++) {
const x = 420 + i * 24;
c.strokeStyle = i % 5 === 0 ? BLUE : "rgba(27,27,27,.48)"; c.lineWidth = i % 5 === 0 ? 2 : 1;
c.beginPath(); c.moveTo(x, 606); c.lineTo(x, i % 5 === 0 ? 619 : 614); c.stroke();
}
for (let i = 0; i < 6; i++) {
const x = xs[i], y = ys[i], ww = ws[i], hh = hs[i];
const baseY = y + 2;
c.strokeStyle = "rgba(53,87,255,.28)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(x, baseY); c.lineTo(x, 602); c.stroke();
c.fillStyle = i === 5 ? ORANGE : BLUE;
c.beginPath(); c.arc(x, baseY + 4, 5, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.42)"; c.lineWidth = 1.5; c.stroke();
domino(c, { x, y, w: ww, h: hh, value: i + 1, scale: .90, lean: (i - 2.5) * .012, depth: 1, hot: (Math.sin(t * 1.2 - i * .8) > .86) ? 1 : 0 });
}
for (let i = 0; i < 6; i++) {
const x = xs[i];
c.strokeStyle = "rgba(53,87,255,.18)"; c.lineWidth = 1;
c.beginPath(); c.moveTo(x - 50, 118); c.lineTo(x - 50, 598); c.stroke();
c.strokeStyle = "rgba(255,90,54,.16)"; c.lineWidth = 1;
c.beginPath(); c.moveTo(x + 50, 118); c.lineTo(x + 50, 598); c.stroke();
}
c.strokeStyle = "rgba(53,87,255,.42)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(420, 118); c.lineTo(1222, 118); c.stroke();
for (let i = 0; i < 6; i++) {
const x = xs[i];
c.fillStyle = i === 5 ? ORANGE : BLUE;
c.beginPath(); c.arc(x, 118, 6, 0, TAU); c.fill();
c.strokeStyle = WHITE; c.lineWidth = 2; c.stroke();
c.strokeStyle = "rgba(53,87,255,.22)"; c.lineWidth = 1;
c.beginPath(); c.moveTo(x, 128); c.lineTo(x, 610); c.stroke();
}
for (let i = 0; i < 13; i++) brassPin(c, 430 + i * 61.5, 128, 3.2, i === 11);
};

const scene3 = (c, w, h, t) => {
table(c, w, h, t, 3);
c.fillStyle = linear(c, 492, 286, 1178, 618, [[0, "#fffdf8"], [.48, "#ece5dc"], [1, "#d7cec3"]]);
rrPath(c, 492, 286, 686, 332, 34); c.fill();
c.strokeStyle = "rgba(27,27,27,.18)"; c.lineWidth = 2; c.stroke();
c.fillStyle = "rgba(27,27,27,.10)"; rrPath(c, 506, 300, 658, 304, 24); c.fill();
const xs = [560, 675, 790, 905, 1020, 1135];
const ys = [598, 597, 596, 597, 596, 595];
const ws = [104, 108, 112, 116, 112, 108];
const hs = [280, 288, 296, 304, 298, 290];
const gap = xs[1] - xs[0];
const still = live.still();
const elapsed = still ? 9 : clamp((t - state.kickAt) / 2.2, 0, 1);
// A common rail is the only ground line; no stray dots or unrelated marks.
c.fillStyle = linear(c, 0, 594, 0, 616, [[0, "#fff"], [.5, "#bcb3a8"], [1, "#746c63"]]);
rrPath(c, 516, 594, 650, 20, 10); c.fill();
for (let i = 0; i < 18; i++) {
const x = 530 + i * 37;
c.strokeStyle = i % 3 === 0 ? "rgba(53,87,255,.62)" : "rgba(27,27,27,.34)";
c.lineWidth = i % 3 === 0 ? 2 : 1;
c.beginPath(); c.moveTo(x, 600); c.lineTo(x, 612); c.stroke();
}
for (let i = 0; i < 6; i++) {
const n = i + 1, x = xs[i], y = ys[i], ww = ws[i], hh = hs[i];
const missing = n === state.cut, inChain = n >= state.start && n < state.cut, before = n < state.start;
const delay = Math.max(0, (n - state.start) * .27);
const raw = inChain ? (still ? 1 : clamp((elapsed - delay) * 2.35, 0, 1)) : 0;
const progress = raw * raw * (3 - 2 * raw);
const contact = Math.acos(clamp((ww - 8) / gap, .2, .92));
const noSupport = inChain && n + 1 === state.cut;
const angle = noSupport ? Math.min(1.0, contact + .18) : contact;
if (missing) {
c.save(); c.fillStyle = "rgba(27,27,27,.14)";
c.beginPath(); c.ellipse(x, y + 10, 58, 19, 0, 0, TAU); c.fill();
c.strokeStyle = ORANGE; c.lineWidth = 4; c.setLineDash([10, 8]);
c.beginPath(); c.ellipse(x, y + 10, 55, 18, 0, 0, TAU); c.stroke(); c.restore();
for (const dx of [-36, 36]) {
c.fillStyle = linear(c, x + dx - 5, y - 10, x + dx + 5, y + 8, [[0, "#fff"], [.5, YELLOW], [1, "#9d7a16"]]);
c.beginPath(); c.arc(x + dx, y + 2, 6, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.52)"; c.lineWidth = 1.5; c.stroke();
}
c.fillStyle = ORANGE; c.font = '400 18px "Rammetto One"'; c.textAlign = "center"; c.fillText("04", x, y + 14);
} else {
domino(c, { x, y, w: ww, h: hh, value: n, scale: .90, lean: before ? .008 : -.012, fallen: progress, fallAngle: angle, depth: 1, selected: inChain && progress > .72, hot: i === 0 ? .55 : 0 });
}
if (inChain && progress > 0 && progress < 1) {
c.strokeStyle = "rgba(255,210,63,.78)"; c.lineWidth = 2.5;
c.beginPath(); c.arc(x + 18, y - 28, 8 + progress * 10, 0, TAU); c.stroke();
}
}
// Show which three tiles stay upright after the removed tile.
for (let i = 0; i < 6; i++) {
const n = i + 1;
if (n > state.cut) {
c.fillStyle = BLUE; c.beginPath(); c.arc(xs[i], 626, 5, 0, TAU); c.fill();
c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 1.5; c.stroke();
}
}
glint(c, 720 + Math.sin(t * .45) * 80, 420, 130, .13);
};

const scene4 = (c, w, h, t) => {
table(c, w, h, t, 4);
const nodes = [[140, 250], [275, 370], [410, 490], [540, 295], [650, 420], [700, 535]];
const vals = [2, 4, 1, 6, 3, 5];
c.save(); c.strokeStyle = "rgba(35,29,23,.12)"; c.lineWidth = 10; c.lineCap = "round";
for (let i = 1; i < nodes.length; i++) {
const a = nodes[i - 1], b = nodes[i];
c.beginPath(); c.moveTo(a[0] + 5, a[1] + 9); c.quadraticCurveTo((a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 - 12, b[0] + 5, b[1] + 9); c.stroke();
}
c.restore();
for (let i = 1; i < nodes.length; i++) link(c, nodes[i - 1], nodes[i], i % 2 ? BLUE : ORANGE, t + i * .3, true, 5);
for (let i = 1; i < nodes.length; i++) {
const a = nodes[i - 1], b = nodes[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
c.save(); c.translate(mx, my); c.rotate(ang);
c.fillStyle = linear(c, 0, -7, 0, 7, [[0, "#fffdf8"], [.55, "#b8afa3"], [1, "#756d64"]]);
rrPath(c, -22, -7, 44, 14, 7); c.fill();
c.fillStyle = i === 3 ? ORANGE : BLUE; c.beginPath(); c.arc(0, 0, 4, 0, TAU); c.fill(); c.restore();
}
for (let i = 0; i < nodes.length; i++) {
const [x, y] = nodes[i];
c.save(); c.translate(x, y); c.rotate(-.12 + i * .035);
domino(c, { x: 0, y: 0, w: 220, h: 360, value: vals[i], scale: .82, rot: 0, flat: true, selected: i === 3, hot: i === 3 ? .5 : 0 });
c.restore();
const px = x + 82, py = y - 52;
c.fillStyle = i === 3 ? ORANGE : BLUE; c.beginPath(); c.arc(px, py, 7.5, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.58)"; c.lineWidth = 2; c.stroke();
c.fillStyle = "#342f2a"; c.font = '500 16px "K2D"'; c.textAlign = "center"; c.fillText("0" + (i + 1), px, py + 24);
}
c.save(); c.strokeStyle = "rgba(53,87,255,.13)"; c.lineWidth = 1;
for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(58 + i * 72, 196); c.lineTo(58 + i * 72, 628); c.stroke(); }
for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(58, 206 + i * 82); c.lineTo(720, 206 + i * 82); c.stroke(); }
c.restore();
};

const scene5 = (c, w, h, t) => {
table(c, w, h, t, 5);
c.fillStyle = linear(c, 454, 110, 1242, 650, [[0, "#fffdf8"], [.5, "#e9e2d9"], [1, "#d4cbc0"]]);
rrPath(c, 454, 110, 790, 540, 32); c.fill();
c.strokeStyle = "rgba(27,27,27,.17)"; c.lineWidth = 2; c.stroke();
// Two separate race lanes, each with its own label and baseline.
const xs = [620, 733, 846, 959, 1072, 1185];
const widths = [82, 86, 90, 94, 90, 86];
const heights = [180, 186, 192, 198, 192, 186];
const topBase = 408, bottomBase = 606;
function laneLabel(x, y, title, accent) {
c.fillStyle = "rgba(255,255,255,.94)";
rrPath(c, x, y, 118, 70, 14); c.fill();
c.strokeStyle = accent; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 10, y + 8); c.lineTo(x + 108, y + 8); c.stroke();
c.fillStyle = INK; c.font = '500 21px "K2D"'; c.textAlign = "center"; c.textBaseline = "middle";
c.fillText(title[0], x + 59, y + 31); c.fillText(title[1], x + 59, y + 54);
}
laneLabel(476, 318, ["ไม่มี", "กันชน"], ORANGE);
laneLabel(476, 516, ["มี", "กันชน"], BLUE);
for (let lane = 0; lane < 2; lane++) {
const by = lane ? bottomBase : topBase;
c.fillStyle = "rgba(27,27,27,.13)"; rrPath(c, 606, by + 4, 616, 28, 14); c.fill();
c.fillStyle = linear(c, 606, by - 12, 606, by + 18, [[0, "#fffdf8"], [.55, "#c7beb3"], [1, "#81786e"]]);
rrPath(c, 606, by - 12, 616, 24, 12); c.fill();
c.strokeStyle = lane ? "rgba(53,87,255,.72)" : "rgba(255,90,54,.72)"; c.lineWidth = 3;
c.beginPath(); c.moveTo(612, by + 2); c.lineTo(1218, by + 2); c.stroke();
}
const topPts = xs.map((x, i) => [x, topBase - 2 + Math.sin(i * 1.1) * 4]);
const botPts = xs.map((x, i) => [x, bottomBase + Math.sin(i * 1.1 + .4) * 3]);
// Upper lane: every tile falls in contact order.
for (let i = 0; i < 6; i++) {
const [x, y] = topPts[i];
const raw = live.still() ? 1 : clamp(((t % 6.6) - i * .17) / .78, 0, 1);
const prog = raw * raw * (3 - 2 * raw);
const contact = Math.acos(clamp((widths[i] - 8) / 113, .2, .92));
const angle = i === 5 ? Math.min(1.0, contact + .16) : contact;
domino(c, { x, y, w: widths[i], h: heights[i], value: (i % 6) + 1, scale: .94, fallen: prog, fallAngle: angle, depth: 1, hot: i === 3 ? 1 : 0 });
}
// Lower lane: the buffer tile at position 4 holds the chain upright.
for (let i = 0; i < 6; i++) {
const [x, y] = botPts[i];
const sway = i === 3 ? Math.sin(t * 1.15) * .025 : 0;
domino(c, { x, y, w: widths[i], h: heights[i], value: i === 3 ? 6 : (i % 6) + 1, scale: .94, lean: sway, depth: 1, hot: i === 3 ? 1 : 0 });
if (i === 3) {
c.strokeStyle = YELLOW; c.lineWidth = 7; c.beginPath(); c.arc(x, y - 88, 62, 0, TAU); c.stroke();
c.strokeStyle = "rgba(27,27,27,.36)"; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 88, 69, 0, TAU); c.stroke();
}
}
// Moving markers show elapsed time along each independent lane.
for (let lane = 0; lane < 2; lane++) {
const u = live.still() ? (lane ? .52 : .96) : ((t * .13 + lane * .22) % 1);
const pts = lane ? botPts : topPts;
const fi = u * 5, a = Math.min(5, Math.floor(fi)), b = Math.min(5, a + 1), v = fi - a;
const x = lerp(pts[a][0], pts[b][0], v), y = lerp(pts[a][1], pts[b][1], v) - 142;
c.fillStyle = lane ? BLUE : ORANGE; c.beginPath(); c.arc(x, y, 8, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.58)"; c.lineWidth = 2; c.stroke();
}
};

const scene6 = (c, w, h, t) => {
table(c, w, h, t, 6);
const xs = [470, 590, 710, 825, 940, 1060];
const ys = [600, 570, 540, 510, 480, 465];
const ws = [62, 80, 104, 134, 172, 218], hs = [110, 145, 190, 245, 310, 390];
for (let i = 0; i < 6; i++) {
const x = xs[i], y = ys[i], ww = ws[i], hh = hs[i], sc = .94;
const topY = y - hh * sc;
c.strokeStyle = i === state.picked ? BLUE : "rgba(53,87,255,.32)"; c.lineWidth = i === state.picked ? 3 : 1.5;
c.beginPath(); c.moveTo(x, 604); c.lineTo(x, topY - 10); c.stroke();
c.beginPath(); c.moveTo(x - 12, topY - 10); c.lineTo(x + 12, topY - 10); c.stroke();
if (i === state.picked) {
const pulse = live.still() ? 1 : .75 + Math.sin(t * 2.2) * .16;
c.fillStyle = "rgba(255,90,54," + (.10 * pulse) + ")";
c.beginPath(); c.ellipse(x, y - hh * sc * .46, ww * .74, hh * sc * .58, -.04, 0, TAU); c.fill();
}
domino(c, { x, y, w: ww, h: hh, value: i + 1, scale: sc, selected: i === state.picked, depth: 1, hot: i === state.picked ? 1 : 0 });
c.fillStyle = i === state.picked ? BLUE : "#403b35";
c.font = '400 16px "Rammetto One"'; c.textAlign = "center";
c.fillText((Math.pow(1.5, i)).toFixed(i ? (i > 2 ? 2 : 1) : 0) + "×", x, Math.min(634, y + 27));
}
c.fillStyle = linear(c, 0, 600, 0, 622, [[0, "#fff"], [.5, "#b9b0a5"], [1, "#736b62"]]);
rrPath(c, 410, 600, 790, 20, 10); c.fill();
for (let i = 0; i < 28; i++) {
const x = 424 + i * 27;
c.strokeStyle = i % 4 === 0 ? BLUE : "rgba(27,27,27,.44)"; c.lineWidth = i % 4 === 0 ? 2 : 1;
c.beginPath(); c.moveTo(x, 604); c.lineTo(x, i % 4 === 0 ? 618 : 612); c.stroke();
}
c.fillStyle = "rgba(35,29,23,.14)"; rrPath(c, 468, 618, 692, 12, 6); c.fill();
for (let i = 0; i < 12; i++) brassPin(c, 430 + i * 67, 596, 3.1, i === 4);
const px = xs[state.picked];
c.fillStyle = ORANGE; c.beginPath(); c.moveTo(px, 600); c.lineTo(px - 9, 582); c.lineTo(px + 9, 582); c.closePath(); c.fill();
c.strokeStyle = "rgba(255,90,54,.70)"; c.lineWidth = 3;
c.beginPath(); c.ellipse(px, 610, 55, 18, 0, 0, TAU); c.stroke();
};

const scene7 = (c, w, h, t) => {
table(c, w, h, t, 7);
const pts = [[500, 600], [615, 520], [730, 450], [845, 420], [960, 450], [1070, 520], [1170, 600]];
const ws = [140, 146, 152, 158, 154, 148, 142], hs = [280, 292, 304, 316, 310, 298, 286];
for (let i = 1; i < 7; i++) link(c, pts[i - 1], pts[i], i === 3 || i === 4 ? ORANGE : BLUE, t + i * .2, true, 4);
for (let i = 0; i < 7; i++) {
const [x, y] = pts[i], missing = i === 3;
if (missing) {
c.fillStyle = radial(c, x, y - 64, 6, x, y - 64, 118, [[0, "rgba(27,27,27,.10)"], [.72, "rgba(27,27,27,.05)"], [1, "rgba(27,27,27,0)"]]);
c.beginPath(); c.ellipse(x, y - 82, 108, 176, -.06, 0, TAU); c.fill();
c.fillStyle = "rgba(27,27,27,.16)"; c.beginPath(); c.ellipse(x, y + 10, 78, 25, -.06, 0, TAU); c.fill();
c.save(); c.strokeStyle = ORANGE; c.lineWidth = 4; c.setLineDash([10, 8]);
c.beginPath(); c.ellipse(x, y + 10, 74, 24, -.06, 0, TAU); c.stroke();
rrPath(c, x - 68, y - 268, 136, 260, 18); c.stroke(); c.restore();
for (const dx of [-52, 52]) {
c.fillStyle = linear(c, x + dx - 6, y - 4, x + dx + 6, y + 10, [[0, "#fff"], [.5, YELLOW], [1, "#8f7118"]]);
c.beginPath(); c.arc(x + dx, y + 3, 7, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.55)"; c.lineWidth = 1.5; c.stroke();
}
const pulse = live.still() ? 1 : .62 + .22 * Math.sin(t * 2);
c.fillStyle = "rgba(255,90,54," + (.13 * pulse) + ")"; c.beginPath(); c.arc(x, y + 4, 92 + pulse * 18, 0, TAU); c.fill();
c.strokeStyle = ORANGE; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 60, y + 4); c.lineTo(414, 430); c.stroke();
c.fillStyle = ORANGE; c.beginPath(); c.arc(x - 60, y + 4, 7, 0, TAU); c.fill();
c.fillStyle = ORANGE; c.font = '400 17px "Rammetto One"'; c.textAlign = "center"; c.fillText("04", x, y + 14);
} else {
domino(c, { x, y, w: ws[i], h: hs[i], value: i + 1, scale: .86, depth: 1, lean: (i - 3) * .010, hot: i === 0 ? .5 : 0 });
}
}
c.setLineDash([5, 10]); c.strokeStyle = "rgba(255,90,54,.58)"; c.lineWidth = 2;
c.beginPath(); c.moveTo(420, 288); c.lineTo(870, 288); c.stroke(); c.setLineDash([]);
const scan = live.still() ? 835 : 438 + ((t * 95) % 420);
c.strokeStyle = "rgba(53,87,255,.34)"; c.lineWidth = 2; c.beginPath(); c.moveTo(scan, 280); c.lineTo(scan, 604); c.stroke();
c.fillStyle = BLUE; c.beginPath(); c.arc(scan, 280, 6, 0, TAU); c.fill();
for (let i = 0; i < 7; i++) {
const x = 486 + i * 105, y = 612 + Math.sin(i) * 5;
c.fillStyle = i === 3 ? ORANGE : BLUE; c.beginPath(); c.arc(x, y, 5.5, 0, TAU); c.fill();
c.strokeStyle = "rgba(27,27,27,.46)"; c.lineWidth = 1.5; c.stroke();
c.fillStyle = WHITE; c.beginPath(); c.arc(x - 1.2, y - 1.2, 1.5, 0, TAU); c.fill();
}
};

const scene8 = (c, w, h, t) => {
table(c, w, h, t, 8);
const far = [[68, 472], [132, 490], [196, 512], [260, 526], [324, 516], [388, 498]];
for (let i = 0; i < far.length; i++) {
shadow(c, far[i][0] + 20, far[i][1] + 8, 52, 16, .13);
domino(c, { x: far[i][0], y: far[i][1], w: 64, h: 110, value: (i % 6) + 1, scale: .58, fallen: 1, depth: 1, alpha: .52 });
}
link(c, [70, 552], [436, 602], BLUE, t, true, 3);
const x = 350, y = 640, ww = 360, hh = 610;
shadow(c, x + 62, y + 10, 245, 66, .32, -.05);
c.fillStyle = linear(c, 0, y, 0, y + 185, [[0, "rgba(27,27,27,.17)"], [1, "rgba(27,27,27,0)"]]);
c.beginPath(); c.moveTo(x - 150, y + 4); c.lineTo(x + 150, y + 4); c.lineTo(x + 220, y + 185); c.lineTo(x - 220, y + 185); c.closePath(); c.fill();
domino(c, { x, y, w: ww, h: hh, value: 1, scale: .96, depth: 1, selected: true });
c.fillStyle = linear(c, x - 196, y - 12, x + 196, y + 18, [[0, "#817970"], [.48, "#fffdf7"], [1, "#756d64"]]);
c.beginPath(); c.moveTo(x - 194, y - 4); c.lineTo(x + 194, y - 4); c.lineTo(x + 208, y + 18); c.lineTo(x - 208, y + 18); c.closePath(); c.fill();
c.strokeStyle = "rgba(27,27,27,.58)"; c.lineWidth = 2; c.stroke();
for (let i = 0; i < 26; i++) {
const tx = x - 190 + i * 15.2;
c.strokeStyle = i % 5 === 0 ? BLUE : "rgba(27,27,27,.40)"; c.lineWidth = i % 5 === 0 ? 2 : 1;
c.beginPath(); c.moveTo(tx, y - 1); c.lineTo(tx, y + (i % 5 === 0 ? 16 : 9)); c.stroke();
}
c.fillStyle = INK; c.font = '400 17px "Rammetto One"'; c.textAlign = "center"; c.fillText("LAST / 01", x, y + 15);
for (let i = 0; i < 5; i++) {
c.strokeStyle = "rgba(255,255,255," + (.09 - i * .01) + ")"; c.lineWidth = 3 + i;
c.beginPath(); c.moveTo(x - 136 + i * 67, y - hh * .83); c.lineTo(x - 118 + i * 67, y - hh * .20); c.stroke();
}
for (const dx of [-178, -128, 128, 178]) brassPin(c, x + dx, y + 7, 5.2, dx === 128);
const sweep = live.still() ? .58 : .5 + .36 * Math.sin(t * .65);
c.strokeStyle = "rgba(255,255,255,.58)"; c.lineWidth = 3;
c.beginPath(); c.moveTo(x - 132 + sweep * 250, y - hh * .83); c.lineTo(x - 92 + sweep * 250, y - hh * .18); c.stroke();
glint(c, x - 40 + sweep * 180, y - 430, 145, .16);
};
const scenes = { 1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6, 7: scene7, 8: scene8 };
live.canvas(".dc-scene", function(c, w, h, t) {
state.liveT = t;
const n = +c.canvas.dataset.scene;
c.save(); scenes[n](c, w, h, t); c.restore();
}, {rest:4,fit:true});

const $ = (id) => document.getElementById(id);
const fmt = (v, d = 2) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const update3 = (kick) => {
const fallen = Math.max(0, state.cut - state.start);
const hours = fallen * 3;
const cost = fallen * .18;
const cutLabel = String(state.cut).padStart(2, "0");
$("dc3Head").textContent = "ล้ม " + fallen + " ไทล์ก่อนถึง " + cutLabel;
$("dc3Cost").textContent = fmt(cost) + " ล้านบาท";
$("dc3Words").textContent = "ช้าเพิ่ม " + hours + " ชั่วโมง · ไทล์ " + cutLabel + " ถูกถอดออก";
if (kick) {
state.kickAt = state.liveT;
if (live.still()) state.redraw3 && state.redraw3();
}
};
const startPick = live.pick("#dcStart", (i) => {
state.start = starts[i];
update3(true);
live.say("เริ่มที่ไทล์ " + String(state.start).padStart(2, "0") + " ล่าง " + Math.max(0, state.cut - state.start) + " ไทล์");
}, 0);
const cutPick = live.pick("#dcCut", (i) => {
state.cut = cuts[i];
update3(true);
live.say("ถอดไทล์ " + String(state.cut).padStart(2, "0") + " ช้า " + (state.cut - state.start) * 3 + " ชั่วโมง");
}, 0);
state.redraw3 = () => document.querySelector('.dc-scene[data-scene="3"]').redraw && document.querySelector('.dc-scene[data-scene="3"]').redraw();
update3(false);

const measureNames = ["ไทล์ 01 · ต้นทาง", "ไทล์ 02 · เจ้าของ", "ไทล์ 03 · เกณฑ์รับ", "ไทล์ 04 · กำลังคน", "ไทล์ 05 · กันชน", "ไทล์ 06 · ผู้รับมอบ"];
const update6 = () => {
const v = measures[state.picked];
$("dc6Value").textContent = fmt(v, 2) + "×";
$("dc6Name").textContent = measureNames[state.picked];
$("dc6Note").textContent = "ผลกระทบ " + fmt(v * 4, 1) + "% ของทั้งสาย · " + fmt(v, 2) + " เท่าของไทล์ตั้งต้น";
};
live.pick(".dc-hits", (i) => {
state.picked = i;
update6();
if (live.still()) state.redraw6 && state.redraw6();
live.say(measureNames[i] + " ขนาด " + fmt(measures[i], 2) + " เท่า");
}, 0);
state.redraw6 = () => document.querySelector('.dc-scene[data-scene="6"]').redraw && document.querySelector('.dc-scene[data-scene="6"]').redraw();
update6();
}
`,
};
