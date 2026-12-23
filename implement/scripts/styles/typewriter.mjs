// Typed Manuscript: one warm desk, a sheet in the carriage, eight pages of a story being revised.
// The hero is a hand-built 1930s front-view typewriter: curved enamel body, platen, paper bail,
// ruler, 26 type bars, ribbon spools, four rows of round glass keys, chrome rims and reflections.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "typewriter", S = `[data-style="${id}"]`;
const BG = "#ece7db", PAPER = "#ddd5c3", INK = "#26231f", RED = "#a63a2b", TEAL = "#4b5d52", N = 8;
const compact = c => c.replace(/\/\*.*?\*\//gs, "").replace(/\s*([{}:;,])\s*/g, "$1").replace(/;} /g, "}").replace(/\n/g, "");
const strip = t => t.replace(/^[\t ]+/gm, "").replace(/\n{2,}/g, "\n");
const s = (n, section, body) => slide({
  cls: `tw tw${n}`, brand: "สำนักพิมพ์บรรทัดแรก", section,
  foot: "ข้อมูลสาธิต · สำนักพิมพ์สมมติ", n, total: N,
  back: `<canvas class="tw-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

export default {
  id, name: "Typed Manuscript", category: "story", register: "storytelling", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Special+Elite&family=Sarabun:wght@300;400;500;600&display=swap",
  icons: [["envelope-simple", "fill"]],
  routing: {
    useWhen: "เล่างานเขียน บทตรวจแก้ หนังสือตีพิมพ์ และการแก้ร่างที่เห็นการเปลี่ยนแปลง",
    fonts: "Special Elite EN · Sarabun TH",
    grammar: "กระดาษอยู่ในแคร่เครื่องพิมพ์ดีด เครื่องและแผ่นร่างอยู่ใกล้มือทุกหน้า รอยแก้เป็นดินสอแดง และคีย์กลไกเปลี่ยนเรื่องจริง",
    avoid: "แดชบอร์ด ตัวเลขทางการเงิน และงานขายเร่งรีบ",
  },
  css: compact(shellCss(id, {
    a1: RED, a2: TEAL, a3: PAPER, bg0: BG, bg1: PAPER, ink: INK, muted: "#655e53",
    line: "rgba(38,35,31,.22)", soft: "#e1d9c9",
  }, {
    display: '"Special Elite","Sarabun",serif', stage: 660,
    sans: '"Sarabun","Leelawadee UI",sans-serif',
  }) + String.raw`
${S} .slide{background:${BG};overflow:hidden}
${S} .tw-scene{position:absolute;z-index:0;left:0;top:0;width:1280px;height:720px;display:block;pointer-events:none}
${S} .content{z-index:2}
html${S}${S} .header{left:56px;top:24px;padding:0;color:${INK};background:none}
${S} .header .brand{gap:11px}
${S} .header .mark{width:30px;height:30px;color:${RED}}
${S} .brand-text strong{font:500 15px/1.35 "Sarabun";color:${INK}}
${S} .brand-text span{font-size:14px;color:#39342d}
html${S}${S} .footer{left:40px;right:40px;bottom:0;height:60px;color:${INK};font:400 14px/1.4 "Sarabun"}
${S} .footer span{color:#302c27}
${S} :is(h1,h2,h3){font-family:"Sarabun",sans-serif;font-weight:500;color:${INK};margin:0;letter-spacing:0}
${S} h1{font-size:92px;line-height:1.34}${S} h2{font-size:50px;line-height:1.34}${S} h3{font-size:25px;line-height:1.34}
${S} p{font-size:19px;line-height:1.58;color:#322e29;margin:0;font-weight:400}
${S} .tw-kicker{display:block;font:500 16px/1.4 "Sarabun";color:#74231b;letter-spacing:.08em;margin-bottom:7px}
@keyframes twLift{0%{opacity:0;transform:translateY(34px) rotate(.8deg);filter:blur(3px)}70%{opacity:1;transform:translateY(-3px) rotate(-.1deg);filter:none}100%{opacity:1;transform:none;filter:none}}
@keyframes twKey{0%{opacity:0;transform:translateX(-16px) scale(.9)}70%{opacity:1;transform:translateX(3px) scale(1.02)}100%{opacity:1;transform:none;filter:none}}
@keyframes twRibbon{0%{opacity:0;transform:translateY(26px) rotate(-1deg)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:twLift .9s cubic-bezier(.2,.72,.25,1) both}
${S} .slide.active [data-words] .w{display:inline-block;animation:twKey .72s both}
${S} .tw-title{position:absolute;box-sizing:border-box}
${S} .tw-title.n1{left:56px;top:106px;width:350px}
${S} .tw-title.n1 h1{font-size:86px}
${S} .tw-title.n1 p{margin-top:14px;width:328px}
${S} .tw-firstline{position:absolute;left:512px;top:124px;width:556px;font:400 27px/1.48 "Sarabun";color:${INK};font-weight:500}
${S} .tw-firstline small{display:block;font:400 16px/1.4 "Sarabun";letter-spacing:.12em;color:${TEAL};margin-bottom:13px}
${S} .tw2 .tw-title{left:56px;top:92px;width:510px}
${S} .tw2 .tw-title p{margin-top:14px;width:468px}
${S} .tw2 .tw-note{position:absolute;left:56px;top:510px;width:455px;font:500 22px/1.5 "Sarabun";color:#7b281f}
${S} .tw2 .tw-note small{display:block;font:400 17px/1.5 "Sarabun";color:${INK};margin-top:5px}
${S} .tw3 .tw-title{left:56px;top:94px;width:316px}
${S} .tw3 .tw-title h2{font-size:48px}
${S} .tw3 .tw-title p{margin-top:12px;width:318px;font-size:18px}
${S} .tw-keys{position:absolute;left:56px;top:376px;width:330px;display:grid;grid-template-columns:repeat(3,1fr);gap:13px 14px}
${S} .tw-key{position:relative;min-width:98px;min-height:62px;border-radius:50%;border:4px solid #25231f;background:radial-gradient(circle at 38% 29%,#fffaf0 0 13%,#d9d1c0 24%,#aaa18e 57%,#3b3832 64%,#1e1c19 70%);box-shadow:0 6px 0 #201d1a,0 12px 19px rgba(25,21,17,.25);font:400 24px/1 "Special Elite";color:${INK};cursor:pointer;transition:transform .16s ease,box-shadow .16s ease}
${S} .tw-key::after{content:"";position:absolute;inset:6px;border-radius:50%;border:1px solid rgba(255,255,255,.5);pointer-events:none}
${S} .tw-key:focus-visible{outline:3px solid ${RED};outline-offset:4px}
${S} .tw-key[aria-pressed=true]{transform:translateY(5px);background:radial-gradient(circle at 38% 29%,#8f3329 0 20%,#6d231d 37%,#4b1815 76%,#251512 84%);color:#fff;box-shadow:0 2px 0 #201d1a,0 6px 12px rgba(25,21,17,.25)}
${S} .tw-chapter{position:absolute;left:520px;top:100px;width:540px;min-height:76px;text-align:center;font:500 26px/1.42 "Sarabun";color:${INK};transform:rotate(-.6deg)}
${S} .tw-count{position:absolute;left:520px;top:192px;width:540px;text-align:center;font:400 18px/1.45 "Sarabun";color:#2f3d34}
${S} .tw-count b{display:block;font:400 78px/1.05 "Special Elite";color:#84261d;letter-spacing:.01em}
${S} .tw-count span{display:block;margin-top:1px}
${S} .tw4 .tw-title{left:56px;top:493px;width:540px}
${S} .tw4 .tw-title h2{font-size:46px}
${S} .tw-act{position:absolute;box-sizing:border-box;width:300px;color:${INK};text-align:left}
${S} .tw-act.a{left:72px;top:213px}${S} .tw-act.b{left:490px;top:179px}${S} .tw-act.c{left:908px;top:221px}
${S} .tw-act h3{font-size:25px;color:#7b281f;margin-bottom:10px}
${S} .tw-act p{font-size:18px;line-height:1.55;color:${INK};font-weight:400}
${S} .tw5 .tw-title{left:56px;top:90px;width:640px}
${S} .tw-ribbon-copy{position:absolute;left:72px;top:285px;width:1136px;display:flex;align-items:center;gap:32px;color:#fff;animation:twRibbon .8s both}
${S} .tw-ribbon-copy b{flex:none;font:400 112px/1 "Special Elite";color:#fff;letter-spacing:-.025em;white-space:nowrap}
${S} .tw-ribbon-copy span{display:block;width:480px;font:500 25px/1.45 "Sarabun";color:#fff}
${S} .tw5 .tw-ribbon-note{position:absolute;left:56px;top:526px;width:480px;font:400 20px/1.5 "Sarabun";color:${INK}}
${S} .tw5 .tw-ribbon-note b{font-weight:500;color:#7b281f}
${S} .tw6 .tw-title{left:56px;top:86px;width:330px}
${S} .tw6 .tw-title h2{font-size:44px}
${S} .tw6 .tw-draft-note{position:absolute;left:56px;top:292px;width:324px;font:500 20px/1.5 "Sarabun";color:#7b281f}
${S} .tw-version{position:absolute;box-sizing:border-box;width:306px;color:${INK}}
${S} .tw-version.v1{left:452px;top:165px}${S} .tw-version.v2{left:844px;top:181px}
${S} .tw-version h3{font-size:23px;margin-bottom:15px;color:#7b281f}
${S} .tw-version p{font-size:19px;line-height:1.6;color:${INK};margin:0 0 8px}
${S} .tw-version .cut{text-decoration:line-through ${RED} 2px;text-decoration-skip-ink:none}
${S} .tw-version.carbon h3{color:#284943}
${S} .tw-version.carbon p{color:#182522}
${S} .tw-toggle{position:absolute;left:56px;top:506px;width:330px;display:flex;gap:11px}
${S} .tw-toggle button{flex:1;min-height:52px;border:1px solid ${INK};border-radius:4px;background:${BG};color:${INK};font:500 17px/1.3 "Sarabun";cursor:pointer}
${S} .tw-toggle button[aria-pressed=true]{background:${TEAL};color:#fff}
${S} .tw-toggle button:focus-visible{outline:3px solid ${RED};outline-offset:3px}
${S} .tw7 .tw-title{left:56px;top:90px;width:350px}
${S} .tw7 .tw-title h2{font-size:46px}
${S} .tw-dates{position:absolute;left:56px;top:286px;width:350px;display:grid;gap:10px}
${S} .tw-dates div{display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center;padding:5px 0;border-bottom:1px solid rgba(38,35,31,.2);font-size:18px;line-height:1.4;color:${INK}}
${S} .tw-dates b{font:400 27px/1 "Special Elite";color:#84261d}
${S} .tw-caption{position:absolute;left:56px;top:546px;width:338px;font-size:19px;line-height:1.5;color:${INK}}
${S} .tw-address{position:absolute;left:542px;top:362px;width:324px;text-align:center;font:400 19px/1.58 "Sarabun";color:#211e19}
${S} .tw-address b{display:block;font-weight:500;font-size:22px;color:${INK};margin-bottom:2px}
${S} .tw-final{position:absolute;left:690px;top:142px;width:200px;text-align:center}
${S} .tw-final h1{font-size:126px;line-height:1.18}
${S} .tw-final p{position:absolute;left:-130px;top:-50px;width:460px;text-align:center}
@media(prefers-reduced-motion:reduce){${S} .slide.active [data-animate],${S} .slide.active [data-words] .w,${S} .tw-ribbon-copy{animation:none!important}}
@media(max-width:720px){
 ${S} .tw-scene{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:0}
 ${S} .content{gap:0}
 ${S} h1{font-size:56px}${S} h2{font-size:35px}${S} h3{font-size:23px}
 ${S} .tw-title,.tw-firstline,.tw-keys,.tw-chapter,.tw-count,.tw-act,.tw-ribbon-copy,.tw-ribbon-note,.tw-draft-note,.tw-version,.tw-toggle,.tw-dates,.tw-caption,.tw-address,.tw-final,.tw2 .tw-note{left:auto!important;right:auto!important;top:auto!important;width:auto!important;min-height:0!important;position:relative!important;transform:none!important;margin:0 22px 14px!important}
 ${S} .tw-final{margin-top:14px!important}
 ${S} .tw-final p{position:relative;left:auto;top:auto;width:auto;margin:0 0 8px}
 ${S} .tw-title,.tw-firstline,.tw-ribbon-note,.tw-draft-note,.tw-caption,.tw-address{padding:0}
 ${S} .tw-title p,${S} .tw-title h1,${S} .tw-title h2{width:auto!important;max-width:100%!important}
 ${S} .tw-keys{padding:0;grid-template-columns:repeat(3,1fr)}
 ${S} .tw-key{min-width:44px;min-height:54px}
 ${S} .tw-ribbon-copy{display:block;padding:18px 20px;background:${RED};border-radius:3px}
 ${S} .tw-ribbon-copy b{font-size:54px;line-height:1.1;margin-bottom:8px}
 ${S} .tw-ribbon-copy span{width:auto;font-size:19px}
 ${S} .tw-toggle{display:flex}
 ${S} .tw-toggle button{min-height:48px}
 ${S} .tw-act{padding:0}
}
`),
  slides: [
    s(1, "หน้าต้นฉบับ", `<div class="tw-title n1"><span class="tw-kicker">ต้นฉบับ 003</span><h1 data-words>เรื่องที่ต้อง<br>พิมพ์ซ้ำ</h1><p data-animate>พิมพ์ครั้งแรกมีเจ็ดสิบสองหน้า ทุกบรรทัดผ่านมือคนเดียว</p></div><p class="tw-firstline" data-animate><small>บรรทัดแรก · 03 มีนาคม</small>ประตูเปิดช้ากว่าปกติเก้าสิบวินาที</p>`),
    s(2, "หน้าแรก", `<div class="tw-title"><h2 data-words>หน้าแรก<br>ยังไม่ใช่คำตอบ</h2><p data-animate>ดินสอแดงไม่ได้ลบเรื่อง แต่บอกว่าประโยคใดยังไม่จริงพอ</p></div><p class="tw-note" data-animate>14 บรรทัด · ตัด 3 · เพิ่ม 1<small>รอยแดงอยู่ที่ขอบ ไม่ได้เขียนทับข้อความ</small></p>`),
    s(3, "คีย์บท", `<div class="tw-title"><h2 data-words>เคาะคีย์<br>ให้บทเปิดออก</h2><p data-animate>แต่ละปุ่มคือหนึ่งบท จำนวนหน้าจะปรากฏบนกระดาษ</p></div><div class="tw-keys" id="twKeys">${["A", "B", "C", "D", "E", "F"].map(x => `<button type="button" class="tw-key" aria-label="บท ${x}">${x}</button>`).join("")}</div><div class="tw-chapter" id="twLine">บท A · จดหมายฉบับแรกมาถึงตอนเช้า</div><div class="tw-count"><b id="twPages">12</b><span id="twNote">หน้ารวมของบท A</span></div>`),
    s(4, "การ์ดดัชนี", `<div class="tw-title"><h2 data-words>สามองก์ผูกด้วยด้ายสีแดง</h2></div><div class="tw-act a"><h3>องก์ที่หนึ่ง</h3><p>เปิดด้วยจดหมายที่ยังไม่ส่ง</p></div><div class="tw-act b"><h3>องก์ที่สอง</h3><p>ทุกคำตอบเปลี่ยนความหมายเดิม</p></div><div class="tw-act c"><h3>องก์ที่สาม</h3><p>ปิดเรื่องด้วยการเปิดประตูหลัง</p></div>`),
    s(5, "จำนวนคำ", `<div class="tw-title"><h2 data-words>แถบคำ<br>ยาวขึ้นทุกวัน</h2></div><div class="tw-ribbon-copy"><b>20,480 คำ</b><span>หลังแก้ร่างครั้งที่หก<br>ต้นฉบับ 72 หน้า</span></div><p class="tw-ribbon-note" data-animate><b>เฉลี่ย 284 คำต่อหน้า</b><br>ตัวเลขบนแถบคือยอดนับจริงหลังตัดและเพิ่มเสร็จ</p>`),
    s(6, "ตัดและเก็บ", `<div class="tw-title"><h2 data-words>บรรทัดที่ตัด<br>ยังบอกอะไรเรา</h2></div><p class="tw-draft-note" id="twDraftNote">2 เก็บ · 2 ตัด</p><div class="tw-version v1" id="twKeep"><h3>เก็บไว้ · ฉบับจริง</h3><p>กุญแจติดอยู่ในล็อก</p><p>คนอ่านจึงเห็นสิ่งขวางอยู่</p></div><div class="tw-version v2" id="twDraft"><h3 id="twDraftName">ตัดออก · หน้าร่าง</h3><p class="cut" id="twOld">ฝนตกจนร้านปิด</p><p class="cut" id="twOld2">ทุกคนกลับก่อนเที่ยง</p></div><div class="tw-toggle" id="twCopy"><button type="button" aria-label="ดูฉบับจริง">ฉบับจริง</button><button type="button" aria-label="ดูสำเนาคาร์บอน">สำเนาคาร์บอน</button></div>`),
    s(7, "ซองถึงบรรณาธิการ", `<div class="tw-title"><h2 data-words>สี่ตรา<br>สี่วันทางไปรษณีย์</h2></div><div class="tw-dates">${[["03", "ส่งร่างแรก"], ["20", "แก้โครง"], ["31", "ตรวจคำ"], ["05", "อนุมัติ"]].map(q => `<div><b>${q[0]}</b><span>${q[1]}</span></div>`).join("")}</div><p class="tw-caption" data-animate>ซองสีน้ำตาลมีรอยประทับลึก</p><div class="tw-address"><b>บรรณาธิการ</b>สำนักพิมพ์บรรทัดแรก<br>ต้นฉบับเลขที่ 003</div>`),
    s(8, "จบ", `<div class="tw-final"><p data-animate>พิมพ์เสร็จตอนกระดาษยังอุ่นอยู่</p><h1 data-words>จบ</h1></div>`),
  ].join(""),
  script: liveJs + strip(String.raw`
{
  const C = { bg: "#ece7db", paper: "#ddd5c3", ink: "#26231f", red: "#a63a2b", teal: "#4b5d52" };
  const state = { chapter: 0, mode: 0, strikeUntil: 0 };
  const R = live.rand(1934);
  const fibers = Array.from({ length: 34 }, () => [R(), R(), R(), R(), R()]);
  const grains = Array.from({ length: 16 }, (_, i) => [i, R(), R(), R()]);
  const pages = [12, 18, 15, 14, 8, 5];
  const chapters = [
    ["บท A · จดหมายฉบับแรกมาถึงตอนเช้า", 12, "หน้ารวมของบท A"],
    ["บท B · กุญแจติดอยู่ในล็อกด้านใน", 18, "หน้ารวมของบท B"],
    ["บท C · คนส่งจดหมายยืนรอจนไฟสว่าง", 15, "หน้ารวมของบท C"],
    ["บท D · ชื่อบนซองไม่ใช่ชื่อจริง", 14, "หน้ารวมของบท D"],
    ["บท E · ประตูหลังเปิดแค่ครึ่งบาน", 8, "หน้ารวมของบท E"],
    ["บท F · เช้าวันถัดไปมีจดหมายอีกฉบับ", 5, "หน้ารวมของบท F"]
  ];
  const letters = [["ABCDEFGHI", 9], ["JKLMNOPQ", 8], ["RSTUVWX", 7], ["YZ1234", 6]];

  function rr(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function desk(c, t) {
    const g = c.createLinearGradient(0, 0, 1280, 700);
    g.addColorStop(0, "#f4efe4");
    g.addColorStop(.42, C.bg);
    g.addColorStop(1, "#c9bca8");
    c.fillStyle = g;
    c.fillRect(0, 0, 1280, 720);
    for (const [i, a, b, d] of grains) {
      const y = 126 + i * 34;
      c.strokeStyle = i % 3 ? "rgba(78,62,45,.055)" : "rgba(255,255,255,.18)";
      c.lineWidth = 1 + (i % 3) * .35;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(260, y - 8 - a * 9, 820, y + 5 + b * 10, 1280, y - 5 + d * 8);
      c.stroke();
    }
    const lg = c.createLinearGradient(0, 0, 720, 560);
    lg.addColorStop(0, "rgba(255,250,236,.22)");
    lg.addColorStop(1, "rgba(255,250,236,0)");
    c.fillStyle = lg;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(470, 0);
    c.bezierCurveTo(650, 170, 930, 260, 1280, 315);
    c.lineTo(1280, 0);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(38,35,31,.17)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(0, 660.5);
    c.lineTo(1280, 660.5);
    c.stroke();
    c.fillStyle = C.bg;
    c.fillRect(0, 661, 1280, 59);
    const fg = c.createLinearGradient(0, 661, 0, 720);
    fg.addColorStop(0, "rgba(236,231,219,0)");
    fg.addColorStop(.25, "rgba(236,231,219,.86)");
    fg.addColorStop(1, "#e6dfd1");
    c.fillStyle = fg;
    c.fillRect(0, 661, 1280, 59);
  }

  function paper(c, x, y, w, h, rot, opt) {
    opt = opt || {};
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate(rot || 0);
    for (let k = 3; k >= 1; k--) {
      c.fillStyle = "rgba(31,26,21," + (.025 + k * .012) + ")";
      rr(c, -w / 2 + k * 5, -h / 2 + k * 6, w, h, 3);
      c.fill();
    }
    const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, opt.light || "#fbf7ec");
    g.addColorStop(.48, opt.mid || "#ebe3d2");
    g.addColorStop(1, opt.dark || "#d5c9b5");
    c.fillStyle = g;
    rr(c, -w / 2, -h / 2, w, h, 3);
    c.fill();
    c.strokeStyle = opt.edge || "rgba(38,35,31,.24)";
    c.lineWidth = 1;
    rr(c, -w / 2 + .5, -h / 2 + .5, w - 1, h - 1, 3);
    c.stroke();
    c.save();
    rr(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 2);
    c.clip();
    for (let i = 0; i < 22; i++) {
      const f = fibers[(i + Math.round(x)) % fibers.length];
      const fx = -w / 2 + f[0] * w;
      const fy = -h / 2 + f[1] * h;
      c.strokeStyle = i % 2 ? "rgba(86,70,52,.08)" : "rgba(255,255,255,.2)";
      c.lineWidth = .7 + f[2] * .7;
      c.beginPath();
      c.moveTo(fx, fy);
      c.quadraticCurveTo(fx + (f[3] - .5) * 26, fy + (f[4] - .5) * 8, fx + (f[3] - .2) * 45, fy + (f[4] - .5) * 13);
      c.stroke();
    }
    c.restore();
    c.fillStyle = "rgba(255,255,255,.28)";
    c.beginPath();
    c.moveTo(-w / 2, -h / 2);
    c.lineTo(w / 2 - 18, -h / 2);
    c.lineTo(-w / 2, h / 2 - 28);
    c.closePath();
    c.fill();
    if (opt.lines) {
      c.strokeStyle = "rgba(75,93,82,.13)";
      c.lineWidth = 1;
      for (let i = 0; i < opt.lines; i++) {
        const yy = -h / 2 + 74 + i * 32;
        c.beginPath();
        c.moveTo(-w / 2 + 54, yy);
        c.lineTo(w / 2 - 36 - (i % 3) * 16, yy);
        c.stroke();
      }
      c.strokeStyle = "rgba(166,58,43,.24)";
      c.beginPath();
      c.moveTo(-w / 2 + 48, -h / 2 + 42);
      c.lineTo(-w / 2 + 48, h / 2 - 32);
      c.stroke();
    }
    if (opt.fold) {
      c.fillStyle = "rgba(68,55,40,.11)";
      c.beginPath();
      c.moveTo(w / 2 - 42, -h / 2);
      c.lineTo(w / 2, -h / 2);
      c.lineTo(w / 2, -h / 2 + 42);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(255,252,240,.54)";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(w / 2 - 42, -h / 2);
      c.lineTo(w / 2, -h / 2 + 42);
      c.stroke();
      c.strokeStyle = "rgba(67,54,39,.18)";
      c.beginPath();
      c.moveTo(w / 2 - 48, -h / 2 + 5);
      c.lineTo(w / 2 - 5, -h / 2 + 48);
      c.stroke();
    }
    c.restore();
  }

  function knob(c, x, y, r, t) {
    c.fillStyle = "rgba(22,19,16,.28)";
    c.beginPath();
    c.ellipse(x + 5, y + 8, r + 5, r + 4, 0, 0, 7);
    c.fill();
    const g = c.createRadialGradient(x - r * .35, y - r * .38, 2, x, y, r);
    g.addColorStop(0, "#fffaf0");
    g.addColorStop(.28, "#c7c0b1");
    g.addColorStop(.62, "#5a554c");
    g.addColorStop(1, "#171614");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.strokeStyle = "#131210";
    c.lineWidth = 3;
    c.stroke();
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2 + t * .04;
      c.strokeStyle = "rgba(245,238,222,.22)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72);
      c.lineTo(x + Math.cos(a) * r * .94, y + Math.sin(a) * r * .94);
      c.stroke();
    }
    c.fillStyle = "#25231f";
    c.beginPath();
    c.arc(x, y, r * .52, 0, 7);
    c.fill();
    c.strokeStyle = "#b1a996";
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = "#e3d8c2";
    c.beginPath();
    c.arc(x, y, r * .27, 0, 7);
    c.fill();
    c.fillStyle = "#8a3025";
    c.beginPath();
    c.arc(x, y, r * .1, 0, 7);
    c.fill();
  }

  function spool(c, x, y, r, t) {
    c.fillStyle = "rgba(8,8,7,.28)";
    c.beginPath();
    c.ellipse(x + 3, y + 8, r + 4, r, 0, 0, 7);
    c.fill();
    c.fillStyle = "#171614";
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.strokeStyle = "#766f62";
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = "#d6ccba";
    c.beginPath();
    c.arc(x, y, r * .68, 0, 7);
    c.fill();
    c.strokeStyle = "rgba(38,35,31,.45)";
    c.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      const a = t * .32 + i / 6 * Math.PI * 2;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * r * .65, y + Math.sin(a) * r * .65);
      c.stroke();
    }
    c.fillStyle = "#2a2824";
    c.beginPath();
    c.arc(x, y, r * .23, 0, 7);
    c.fill();
    c.fillStyle = "#d6c9b2";
    c.beginPath();
    c.arc(x - r * .05, y - r * .08, r * .08, 0, 7);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,.32)";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(x, y, r * .83, Math.PI * 1.08, Math.PI * 1.54);
    c.stroke();
  }

  function key(c, x, y, r, ch, active) {
    c.fillStyle = "rgba(4,4,4,.4)";
    c.beginPath();
    c.arc(x, y + 3, r + 3, 0, 7);
    c.fill();
    c.fillStyle = "#171613";
    c.beginPath();
    c.arc(x, y, r + 1.8, 0, 7);
    c.fill();
    c.fillStyle = active ? "#b44536" : "#c9c3b5";
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.strokeStyle = active ? "#ffe6dd" : "#f7f2e7";
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(x, y, r - 2.2, Math.PI * 1.02, Math.PI * 1.72);
    c.stroke();
    c.fillStyle = active ? "#6b211b" : "#ded7c7";
    c.beginPath();
    c.arc(x, y + .5, r - 4.5, 0, 7);
    c.fill();
    c.strokeStyle = active ? "#401915" : "#777267";
    c.lineWidth = 1.2;
    c.stroke();
    c.fillStyle = active ? "#fff8ee" : "rgba(255,255,255,.7)";
    c.beginPath();
    c.ellipse(x - r * .28, y - r * .35, r * .23, r * .15, -.45, 0, 7);
    c.fill();
    c.fillStyle = active ? "#fff" : "#24211d";
    c.font = "400 14px Special Elite, Sarabun, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(ch, x, y + 1);
  }

  function machine(c, x, y, t, o) {
    o = o || {};
    const shift = o.shift || 0;
    const active = o.active == null ? -1 : o.active;
    const tap = o.tap || 0;
    const chrome = c.createLinearGradient(0, y + 58, 0, y + 96);
    chrome.addColorStop(0, "#f6f0e3");
    chrome.addColorStop(.35, "#8b857a");
    chrome.addColorStop(.64, "#d9d1c1");
    chrome.addColorStop(1, "#4b473f");

    c.fillStyle = "rgba(29,24,19,.22)";
    c.beginPath();
    c.ellipse(x + 430, y + 334, 390, 35, 0, 0, 7);
    c.fill();
    const refl = c.createLinearGradient(x + 90, 0, x + 770, 0);
    refl.addColorStop(0, "rgba(255,255,255,0)");
    refl.addColorStop(.18, "rgba(255,248,233,.2)");
    refl.addColorStop(.5, "rgba(150,139,120,.13)");
    refl.addColorStop(.82, "rgba(255,248,233,.16)");
    refl.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = refl;
    rr(c, x + 80, y + 326, 700, 15, 7);
    c.fill();

    c.save();
    c.translate(shift, 0);
    knob(c, x + 32, y + 48, 38, t);
    knob(c, x + 828, y + 48, 38, t);

    const pg = c.createLinearGradient(0, y + 9, 0, y + 72);
    pg.addColorStop(0, "#0e0e0d");
    pg.addColorStop(.32, "#514c43");
    pg.addColorStop(.62, "#22201d");
    pg.addColorStop(1, "#090909");
    c.fillStyle = pg;
    rr(c, x + 70, y + 9, 720, 62, 29);
    c.fill();
    c.strokeStyle = "#797166";
    c.lineWidth = 2;
    rr(c, x + 72, y + 11, 716, 58, 27);
    c.stroke();
    for (let i = 0; i < 23; i++) {
      const xx = x + 86 + i * 30;
      c.strokeStyle = i % 2 ? "rgba(245,239,226,.13)" : "rgba(0,0,0,.28)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(xx, y + 16);
      c.lineTo(xx + 2, y + 64);
      c.stroke();
    }
    c.strokeStyle = "rgba(255,246,226,.24)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 92, y + 23);
    c.bezierCurveTo(x + 240, y + 11, x + 620, y + 11, x + 768, y + 23);
    c.stroke();

    c.strokeStyle = chrome;
    c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x + 98, y + 67);
    c.bezierCurveTo(x + 250, y + 74, x + 590, y + 74, x + 742, y + 67);
    c.stroke();
    for (const rx of [x + 218, x + 622]) {
      c.fillStyle = "#181715";
      rr(c, rx - 12, y + 55, 24, 24, 8);
      c.fill();
      c.fillStyle = "#625d53";
      rr(c, rx - 8, y + 58, 16, 18, 6);
      c.fill();
    }

    c.fillStyle = chrome;
    rr(c, x + 104, y + 82, 652, 25, 6);
    c.fill();
    c.strokeStyle = "rgba(28,25,21,.7)";
    c.lineWidth = 1;
    rr(c, x + 104, y + 82, 652, 25, 6);
    c.stroke();
    for (let i = 0; i <= 60; i++) {
      const xx = x + 116 + i * 10.4;
      const hh = i % 5 === 0 ? 10 : 5;
      c.beginPath();
      c.moveTo(xx, y + 86);
      c.lineTo(xx, y + 86 + hh);
      c.stroke();
      if (i % 10 === 0) {
        c.fillStyle = "#292621";
        c.font = "400 14px Special Elite, serif";
        c.textAlign = "center";
        c.textBaseline = "top";
        c.fillText(String(i), xx, y + 94);
      }
    }
    c.restore();

    const bg = c.createLinearGradient(x + 60, y + 100, x + 790, y + 320);
    bg.addColorStop(0, "#514b42");
    bg.addColorStop(.3, "#292621");
    bg.addColorStop(.72, "#171614");
    bg.addColorStop(1, "#090909");
    c.fillStyle = bg;
    c.beginPath();
    c.moveTo(x + 29, y + 106);
    c.bezierCurveTo(x + 56, y + 88, x + 170, y + 79, x + 430, y + 79);
    c.bezierCurveTo(x + 690, y + 79, x + 804, y + 88, x + 831, y + 106);
    c.lineTo(x + 824, y + 228);
    c.bezierCurveTo(x + 817, y + 272, x + 777, y + 306, x + 716, y + 320);
    c.lineTo(x + 144, y + 320);
    c.bezierCurveTo(x + 83, y + 306, x + 43, y + 272, x + 36, y + 228);
    c.closePath();
    c.fill();
    c.strokeStyle = "#857c6c";
    c.lineWidth = 2;
    c.stroke();

    c.strokeStyle = "rgba(255,241,216,.22)";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x + 47, y + 121);
    c.bezierCurveTo(x + 120, y + 103, x + 300, y + 97, x + 430, y + 97);
    c.bezierCurveTo(x + 590, y + 97, x + 742, y + 105, x + 812, y + 121);
    c.stroke();
    c.strokeStyle = "rgba(255,241,216,.14)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(x + 62, y + 136);
    c.bezierCurveTo(x + 180, y + 122, x + 310, y + 116, x + 430, y + 116);
    c.bezierCurveTo(x + 570, y + 116, x + 694, y + 124, x + 798, y + 136);
    c.stroke();
    c.strokeStyle = "rgba(0,0,0,.38)";
    c.beginPath();
    c.moveTo(x + 430, y + 105);
    c.lineTo(x + 430, y + 316);
    c.stroke();

    const bx = x + 430, by = y + 235;
    for (let i = 0; i < 26; i++) {
      const a = -.93 + i * 1.86 / 25;
      const tx = bx + Math.sin(a) * 158;
      const ty = by - Math.cos(a) * 112;
      c.strokeStyle = i % 4 === 0 ? "#b6ad99" : "#6e695f";
      c.lineWidth = 2.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(tx, ty);
      c.stroke();
      c.strokeStyle = "rgba(255,247,228,.34)";
      c.lineWidth = .8;
      c.beginPath();
      c.moveTo(bx - 1, by - 1);
      c.lineTo(tx - 1, ty);
      c.stroke();
      c.fillStyle = i % 3 === 0 ? "#c7bda8" : "#48443d";
      rr(c, tx - 3, ty - 4, 6, 8, 2);
      c.fill();
    }
    if (active >= 0) {
      const col = Math.max(0, Math.min(5, active));
      const a = -.78 + col * .31;
      const tx = bx + Math.sin(a) * (158 - tap * 20);
      const ty = by - Math.cos(a) * (112 - tap * 18);
      c.strokeStyle = "#d45b47";
      c.lineWidth = 3.2 + tap * 2;
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(tx, ty);
      c.stroke();
      c.fillStyle = "#f4d8cb";
      rr(c, tx - 4, ty - 5, 8, 10, 3);
      c.fill();
    }

    c.fillStyle = "rgba(166,58,43,.78)";
    rr(c, x + 194, y + 157, 472, 8, 3);
    c.fill();
    c.fillStyle = "rgba(22,22,20,.86)";
    rr(c, x + 194, y + 166, 472, 8, 3);
    c.fill();

    spool(c, x + 162, y + 172, 43, t);
    spool(c, x + 698, y + 172, 43, -t * .7);

    const kg = c.createLinearGradient(0, y + 180, 0, y + 322);
    kg.addColorStop(0, "#34312c");
    kg.addColorStop(.22, "#171614");
    kg.addColorStop(1, "#0b0b0a");
    c.fillStyle = kg;
    rr(c, x + 180, y + 180, 500, 142, 42);
    c.fill();
    c.strokeStyle = "rgba(212,201,181,.34)";
    c.lineWidth = 2;
    rr(c, x + 184, y + 184, 492, 134, 38);
    c.stroke();

    const rowY = [204, 239, 274, 302];
    const rowR = [18, 18, 17, 16];
    for (let r = 0; r < 4; r++) {
      const chars = letters[r][0], count = letters[r][1];
      const span = (count - 1) * 42;
      for (let i = 0; i < count; i++) {
        const ch = chars.charAt(i);
        const kx = x + 430 - span / 2 + i * 42;
        const activeKey = r === 0 && i < 6 ? i : -1;
        const isOn = active >= 0 && activeKey === active;
        key(c, kx, y + rowY[r] + (isOn ? Math.min(4, tap * 4) : 0), rowR[r], ch, isOn);
      }
    }

    c.strokeStyle = chrome;
    c.lineWidth = 5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x + 58, y + 116);
    c.bezierCurveTo(x + 72, y + 176, x + 70, y + 232, x + 56, y + 279);
    c.stroke();
    c.strokeStyle = "rgba(248,240,223,.38)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 55, y + 117);
    c.bezierCurveTo(x + 68, y + 177, x + 66, y + 234, x + 52, y + 280);
    c.stroke();

    c.strokeStyle = "#d7cfbf";
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x + 50, y + 111);
    c.bezierCurveTo(x + 28, y + 126, x + 17, y + 154, x + 15, y + 184);
    c.stroke();
    c.strokeStyle = "rgba(53,48,42,.72)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 52, y + 115);
    c.bezierCurveTo(x + 32, y + 130, x + 22, y + 156, x + 20, y + 184);
    c.stroke();
    c.fillStyle = "#25221e";
    c.beginPath();
    c.ellipse(x + 15, y + 190, 9, 15, -.08, 0, 7);
    c.fill();
    c.strokeStyle = "rgba(223,212,193,.55)";
    c.lineWidth = 1.5;
    c.stroke();
    c.strokeStyle = "#aaa292";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x + 804, y + 148);
    c.quadraticCurveTo(x + 827, y + 154, x + 834, y + 181);
    c.stroke();
    c.fillStyle = "#292621";
    c.beginPath();
    c.arc(x + 834, y + 187, 9, 0, 7);
    c.fill();
    c.fillStyle = "#e5d7bd";
    c.beginPath();
    c.arc(x + 831, y + 184, 3, 0, 7);
    c.fill();
    c.fillStyle = "#b6a789";
    c.beginPath();
    c.moveTo(x + 430, y + 48);
    c.lineTo(x + 421, y + 72);
    c.lineTo(x + 431, y + 67);
    c.lineTo(x + 440, y + 72);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(40,36,31,.72)";
    c.lineWidth = 1.3;
    c.stroke();
    c.fillStyle = "#d7cdb8";
    c.beginPath();
    c.arc(x + 430, y + 51, 3, 0, 7);
    c.fill();

    c.fillStyle = "#b9aa89";
    rr(c, x + 367, y + 292, 126, 24, 7);
    c.fill();
    c.strokeStyle = "rgba(38,35,31,.55)";
    c.lineWidth = 1.3;
    rr(c, x + 367, y + 292, 126, 24, 7);
    c.stroke();
    c.fillStyle = "#2f2b26";
    c.font = "400 14px Special Elite, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("FIRST LINE", x + 430, y + 304);

    c.fillStyle = "rgba(255,246,225,.1)";
    c.beginPath();
    c.ellipse(x + 250, y + 272, 92, 22, -.08, 0, 7);
    c.fill();
    c.fillStyle = "rgba(0,0,0,.18)";
    c.beginPath();
    c.ellipse(x + 610, y + 222, 136, 28, .04, 0, 7);
    c.fill();
  }

  function paperclip(c, x, y, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.strokeStyle = "rgba(36,31,25,.2)";
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    c.ellipse(8, 5, 13, 32, 0, 0, 7);
    c.stroke();
    c.strokeStyle = "#b9b2a4";
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(0, 0, 13, 32, 0, 0, 7);
    c.stroke();
    c.strokeStyle = "rgba(255,250,235,.7)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(-1, -1, 10, 28, 0, -2.5, .5);
    c.stroke();
    c.restore();
  }

  function pencil(c, x, y, len, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.fillStyle = "rgba(31,26,21,.18)";
    rr(c, 7, 5, len, 13, 3);
    c.fill();
    c.fillStyle = "#b54131";
    rr(c, 0, -6, len, 12, 2);
    c.fill();
    c.fillStyle = "#d76a50";
    rr(c, 4, -5, len - 12, 3, 1);
    c.fill();
    c.fillStyle = "#d4a372";
    c.beginPath();
    c.moveTo(len, -6);
    c.lineTo(len + 23, 0);
    c.lineTo(len, 6);
    c.closePath();
    c.fill();
    c.fillStyle = "#27231f";
    c.beginPath();
    c.moveTo(len + 12, -2.8);
    c.lineTo(len + 23, 0);
    c.lineTo(len + 12, 2.8);
    c.closePath();
    c.fill();
    c.fillStyle = "#8f2e25";
    c.fillRect(-3, -6, 6, 12);
    c.restore();
  }

  function manuscript(c, t) {
    const x = 676, y = 39, w = 560, h = 600, sway = Math.sin(t * .55) * 1.2;
    for (let i = 4; i >= 1; i--) paper(c, x + i * 4, y + i * 5, w, h, .006 - i * .004, { lines: 0 });
    c.save();
    c.translate(x + w / 2 + sway, y + h / 2);
    c.rotate(.008);
    c.fillStyle = "rgba(33,28,22,.18)";
    rr(c, -w / 2 + 11, -h / 2 + 14, w, h, 3);
    c.fill();
    const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, "#fffaf0");
    g.addColorStop(.45, "#eee6d6");
    g.addColorStop(1, "#d3c6b0");
    c.fillStyle = g;
    rr(c, -w / 2, -h / 2, w, h, 3);
    c.fill();
    c.strokeStyle = "rgba(38,35,31,.28)";
    c.lineWidth = 1;
    rr(c, -w / 2 + .5, -h / 2 + .5, w - 1, h - 1, 3);
    c.stroke();
    c.save();
    rr(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 2);
    c.clip();
    for (let i = 0; i < 26; i++) {
      const f = fibers[i % fibers.length];
      c.strokeStyle = i % 2 ? "rgba(78,62,45,.07)" : "rgba(255,255,255,.19)";
      c.beginPath();
      c.moveTo(-w / 2 + f[0] * w, -h / 2 + f[1] * h);
      c.quadraticCurveTo(-w / 2 + f[2] * w, -h / 2 + f[3] * h, -w / 2 + f[4] * w, -h / 2 + f[1] * h);
      c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(166,58,43,.28)";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-w / 2 + 54, -h / 2 + 46);
    c.lineTo(-w / 2 + 54, h / 2 - 34);
    c.stroke();
    c.fillStyle = "rgba(38,35,31,.42)";
    c.font = "400 15px Special Elite, serif";
    c.textAlign = "left";
    c.textBaseline = "alphabetic";
    c.fillText("MANUSCRIPT 003", -w / 2 + 71, -h / 2 + 43);
    const lines = [
      "เช้าวันจันทร์ ประตูร้านเปิดช้า",
      "กว่าปกติเก้าสิบวินาที",
      "ฝนตกหนักมากตั้งแต่ตีห้า",
      "กุญแจติดอยู่ในล็อกด้านใน",
      "มีคนหนึ่งถือจดหมายไว้แน่น",
      "เขายังไม่กล้าเคาะประตู",
      "ไม่มีใครรออยู่ข้างใน",
      "ผมเปิดช่องจดหมายแล้วเห็นชื่อ",
      "ชื่อบนซองไม่ใช่ชื่อจริง",
      "คนส่งจดหมายยืนรอจนไฟสว่าง",
      "ทุกคนกลับบ้านก่อนเที่ยง",
      "แต่เขายังรออยู่จนบ่ายโมง",
      "ประตูหลังเปิดแค่ครึ่งบาน",
      "เช้าวันถัดไปมีจดหมายอีกฉบับ"
    ];
    const cuts = [2, 6, 10];
    c.font = "400 18px Sarabun, sans-serif";
    for (let i = 0; i < lines.length; i++) {
      const yy = -h / 2 + 106 + i * 31.2;
      c.fillStyle = i < 2 || i > 11 ? "#3f3a33" : C.ink;
      c.fillText(lines[i], -w / 2 + 70, yy);
      if (cuts.indexOf(i) >= 0) {
        const mw = Math.min(342, c.measureText(lines[i]).width);
        c.strokeStyle = "rgba(166,58,43,.84)";
        c.lineWidth = 2.1;
        c.beginPath();
        c.moveTo(-w / 2 + 66, yy - 6);
        c.bezierCurveTo(-w / 2 + 120, yy - 8, -w / 2 + 224, yy - 3, -w / 2 + 74 + mw, yy - 6);
        c.stroke();
      }
    }
    c.save();
    c.translate(w / 2 - 97, -h / 2 + 142);
    c.rotate(-.13);
    c.fillStyle = "#8d3025";
    c.font = "500 21px Sarabun, sans-serif";
    c.textAlign = "center";
    c.fillText("ตัด", 0, 0);
    c.fillText("ยังไม่ชัด", 0, 35);
    c.font = "400 16px Sarabun, sans-serif";
    c.fillText("จริงหรือ?", 0, 78);
    c.strokeStyle = "rgba(166,58,43,.72)";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-27, 89);
    c.quadraticCurveTo(3, 96, 29, 86);
    c.stroke();
    c.restore();
    c.save();
    c.translate(-30, h / 2 - 76);
    c.rotate(-.045);
    c.fillStyle = "#8d3025";
    c.font = "500 22px Sarabun, sans-serif";
    c.fillText("ประโยคเปิดต้องมีกุญแจ", 0, 0);
    c.strokeStyle = "rgba(166,58,43,.82)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(2, 8);
    c.bezierCurveTo(80, 2, 168, 16, 238, 8);
    c.stroke();
    c.restore();
    c.fillStyle = "rgba(38,35,31,.56)";
    c.font = "400 15px Special Elite, serif";
    c.textAlign = "center";
    c.fillText("1", 0, h / 2 - 35);
    c.beginPath();
    c.moveTo(-8, h / 2 - 38);
    c.lineTo(-56, h / 2 - 38);
    c.stroke();
    c.beginPath();
    c.moveTo(8, h / 2 - 38);
    c.lineTo(56, h / 2 - 38);
    c.stroke();
    c.restore();
  }

  function card(c, x, y, w, h, rot, color, tag, t) {
    const lift = Math.sin(t * .55 + x * .006) * 1.4;
    c.save();
    c.translate(x + w / 2, y + h / 2 + lift);
    c.rotate(rot);
    c.fillStyle = "rgba(31,26,21,.2)";
    rr(c, -w / 2 + 10, -h / 2 + 15, w, h, 6);
    c.fill();
    const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, color);
    g.addColorStop(.55, color);
    g.addColorStop(1, "rgba(103,83,58,.13)");
    c.fillStyle = g;
    rr(c, -w / 2, -h / 2, w, h, 5);
    c.fill();
    c.strokeStyle = "rgba(38,35,31,.22)";
    c.lineWidth = 1.2;
    rr(c, -w / 2 + .5, -h / 2 + .5, w - 1, h - 1, 5);
    c.stroke();
    c.strokeStyle = "rgba(38,35,31,.14)";
    c.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      const yy = -h / 2 + 82 + i * 23;
      c.beginPath();
      c.moveTo(-w / 2 + 24, yy);
      c.lineTo(w / 2 - 24 - (i % 3) * 14, yy);
      c.stroke();
    }
    c.fillStyle = C.red;
    c.fillRect(-w / 2, -h / 2, w, 8);
    c.fillStyle = "rgba(255,252,242,.32)";
    c.beginPath();
    c.moveTo(-w / 2 + 12, -h / 2 + 8);
    c.lineTo(w / 2 - 54, -h / 2 + 8);
    c.lineTo(-w / 2 + 12, h / 2 - 52);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(75,54,34,.12)";
    c.beginPath();
    c.moveTo(w / 2 - 34, -h / 2 + 8);
    c.lineTo(w / 2, -h / 2 + 8);
    c.lineTo(w / 2, -h / 2 + 42);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(255,250,232,.45)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(w / 2 - 34, -h / 2 + 8);
    c.lineTo(w / 2, -h / 2 + 42);
    c.stroke();
    c.fillStyle = "rgba(38,35,31,.06)";
    for (let i = 0; i < 6; i++) c.fillRect(-w / 2 + i * 61, h / 2 - 12, 30, 12);
    c.fillStyle = "rgba(38,35,31,.48)";
    c.font = "400 15px Special Elite, serif";
    c.textAlign = "right";
    c.textBaseline = "top";
    c.fillText(tag, w / 2 - 18, -h / 2 + 20);
    c.fillStyle = "rgba(46,39,31,.18)";
    c.beginPath();
    c.arc(0, -h / 2 + 21, 9, 0, 7);
    c.fill();
    c.restore();
  }

  function pin(c, x, y, col) {
    c.fillStyle = "rgba(30,25,20,.28)";
    c.beginPath();
    c.ellipse(x + 4, y + 6, 12, 8, 0, 0, 7);
    c.fill();
    const g = c.createRadialGradient(x - 4, y - 5, 1, x, y, 12);
    g.addColorStop(0, "#fff6e4");
    g.addColorStop(.3, col === "red" ? "#d95d4c" : "#e4dcc8");
    g.addColorStop(.75, col === "red" ? "#8e2d24" : "#6e685d");
    g.addColorStop(1, "#231f1b");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, 11, 0, 7);
    c.fill();
    c.strokeStyle = "#28231e";
    c.lineWidth = 1.5;
    c.stroke();
    c.fillStyle = "rgba(255,255,255,.68)";
    c.beginPath();
    c.ellipse(x - 3.5, y - 4, 3, 2, -.5, 0, 7);
    c.fill();
  }

  function thread(c, path, t, width) {
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = "rgba(40,27,22,.15)";
    c.lineWidth = width + 5;
    c.beginPath();
    c.moveTo(path[0][0], path[0][1]);
    for (let i = 1; i < path.length; i += 3) c.bezierCurveTo(path[i][0], path[i][1] + 4, path[i + 1][0], path[i + 1][1] + 4, path[i + 2][0], path[i + 2][1] + 4);
    c.stroke();
    c.strokeStyle = C.red;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(path[0][0], path[0][1] + Math.sin(t * .9) * .7);
    for (let i = 1; i < path.length; i += 3) c.bezierCurveTo(path[i][0], path[i][1] + Math.sin(t * .8 + i) * 2, path[i + 1][0], path[i + 1][1] - Math.sin(t * .7 + i) * 2, path[i + 2][0], path[i + 2][1]);
    c.stroke();
    c.strokeStyle = "rgba(238,148,129,.62)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(path[0][0], path[0][1] - 1);
    for (let i = 1; i < path.length; i += 3) c.bezierCurveTo(path[i][0], path[i][1] - 1, path[i + 1][0], path[i + 1][1] - 1, path[i + 2][0], path[i + 2][1] - 1);
    c.stroke();
    c.restore();
  }

  function ribbon(c, t) {
    const wave = x => Math.sin(t * .72 + x * .006) * 2.4;
    const top = x => 248 + wave(x);
    const bot = x => 436 + wave(x + 90) * .8;
    c.fillStyle = "rgba(35,25,19,.2)";
    rr(c, 0, 263, 1280, 196, 4);
    c.fill();
    for (let x = 0; x < 1280; x += 8) {
      c.fillStyle = "rgba(31,23,18,.12)";
      c.fillRect(x, 456, 8, 9 + Math.sin(x * .04) * 3);
    }
    const g = c.createLinearGradient(0, 248, 0, 438);
    g.addColorStop(0, "#9d3427");
    g.addColorStop(.22, "#8b2d23");
    g.addColorStop(.56, "#76251d");
    g.addColorStop(1, "#5e1f19");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-20, top(0));
    for (let x = 0; x <= 1300; x += 12) c.lineTo(x, top(x));
    for (let x = 1300; x >= -20; x -= 12) c.lineTo(x, bot(x));
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(255,226,214,.4)";
    c.lineWidth = 2;
    c.beginPath();
    for (let x = 0; x <= 1280; x += 12) {
      const yy = top(x) + 9;
      if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.stroke();
    c.strokeStyle = "rgba(80,23,18,.38)";
    c.beginPath();
    for (let x = 0; x <= 1280; x += 12) {
      const yy = bot(x) - 9;
      if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.stroke();
    c.save();
    c.setLineDash([8, 7]);
    c.strokeStyle = "rgba(255,238,224,.48)";
    c.lineWidth = 1.4;
    for (const y of [274, 422]) {
      c.beginPath();
      for (let x = 10; x <= 1270; x += 12) {
        const yy = y + wave(x) * .55;
        if (x === 10) c.moveTo(x, yy); else c.lineTo(x, yy);
      }
      c.stroke();
    }
    c.restore();
    for (let i = 0; i < 72; i++) {
      const x = 42 + i * 16.8;
      const hgt = 15 + (i % 5) * 2;
      c.strokeStyle = i >= 67 ? "rgba(255,236,214,.72)" : "rgba(255,236,214,.36)";
      c.lineWidth = i >= 67 ? 2 : 1.2;
      c.beginPath();
      c.moveTo(x, 403 + wave(x) * .5);
      c.lineTo(x, 403 + hgt + wave(x) * .5);
      c.stroke();
    }
    c.strokeStyle = "rgba(38,35,31,.38)";
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(64, 447);
    c.lineTo(1214, 447);
    c.stroke();
    c.fillStyle = "rgba(38,35,31,.72)";
    c.font = "400 15px Special Elite, serif";
    c.textAlign = "center";
    c.textBaseline = "top";
    for (let i = 0; i < 5; i++) {
      const xx = 64 + i * 287.5;
      c.beginPath();
      c.moveTo(xx, 440);
      c.lineTo(xx, 453);
      c.stroke();
      c.fillText(String(i === 4 ? "20480" : i * 5000), xx, 456);
    }
    c.fillStyle = "rgba(74,20,16,.18)";
    c.beginPath();
    c.moveTo(0, top(0));
    c.lineTo(0, bot(0));
    c.lineTo(28, bot(28) - 15);
    c.lineTo(28, top(28));
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(1280, top(1280));
    c.lineTo(1280, bot(1280));
    c.lineTo(1252, bot(1252) - 15);
    c.lineTo(1252, top(1252));
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255,246,231,.16)";
    c.beginPath();
    c.moveTo(28, 252);
    c.lineTo(1252, 248);
    c.lineTo(1252, 263);
    c.lineTo(28, 268);
    c.closePath();
    c.fill();
  }

  function envelope(c, x, y, w, h, t) {
    c.fillStyle = "rgba(31,26,21,.24)";
    rr(c, x + 13, y + 17, w, h, 7);
    c.fill();
    c.fillStyle = "rgba(31,26,21,.12)";
    rr(c, x + 7, y + 9, w, h, 7);
    c.fill();
    const g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#e1cfb2");
    g.addColorStop(.52, "#c8ae89");
    g.addColorStop(1, "#a98a64");
    c.fillStyle = g;
    rr(c, x, y, w, h, 6);
    c.fill();
    c.strokeStyle = "rgba(77,56,36,.52)";
    c.lineWidth = 2;
    rr(c, x + 1, y + 1, w - 2, h - 2, 6);
    c.stroke();
    c.fillStyle = "rgba(255,247,226,.22)";
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + w, y);
    c.lineTo(x + w - 80, y + 42);
    c.lineTo(x + 58, y + 42);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(87,64,42,.34)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 8, y + 8);
    c.lineTo(x + w / 2, y + h * .38);
    c.lineTo(x + w - 8, y + 8);
    c.stroke();
    c.beginPath();
    c.moveTo(x + 5, y + h - 8);
    c.lineTo(x + w / 2, y + h * .53);
    c.lineTo(x + w - 5, y + h - 8);
    c.stroke();
    c.save();
    rr(c, x + 3, y + 3, w - 6, h - 6, 5);
    c.clip();
    for (let i = 0; i < 20; i++) {
      const f = fibers[(i + 8) % fibers.length];
      c.strokeStyle = i % 2 ? "rgba(77,56,36,.1)" : "rgba(255,245,224,.15)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x + f[0] * w, y + f[1] * h);
      c.quadraticCurveTo(x + f[2] * w, y + f[3] * h, x + f[4] * w, y + f[1] * h);
      c.stroke();
    }
    c.restore();
    const stamps = [
      [x + 526, y + 38, "03", "MAR", "#4b5d52", "#54756a"],
      [x + 646, y + 38, "20", "MAR", "#a63a2b", "#b94a37"],
      [x + 526, y + 144, "31", "MAR", "#9d7d31", "#b99842"],
      [x + 646, y + 144, "05", "APR", "#425b69", "#567585"]
    ];
    for (let i = 0; i < stamps.length; i++) {
      const q = stamps[i], sx = q[0], sy = q[1], sw = 105, sh = 88;
      c.fillStyle = "rgba(44,34,24,.2)";
      rr(c, sx + 4, sy + 6, sw, sh, 3);
      c.fill();
      const sg = c.createLinearGradient(sx, sy, sx + sw, sy + sh);
      sg.addColorStop(0, "#fff6e1");
      sg.addColorStop(1, "#d8c9ae");
      c.fillStyle = sg;
      rr(c, sx, sy, sw, sh, 2);
      c.fill();
      c.fillStyle = q[3];
      rr(c, sx + 8, sy + 8, sw - 16, sh - 16, 4);
      c.fill();
      c.fillStyle = q[4];
      c.beginPath();
      c.arc(sx + sw / 2, sy + 36, 19, 0, 7);
      c.fill();
      c.fillStyle = "rgba(255,246,227,.86)";
      c.beginPath();
      c.arc(sx + sw / 2 - 5, sy + 30, 5, 0, 7);
      c.fill();
      c.fillStyle = "#fff7e7";
      c.font = "400 25px Special Elite, serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(q[2], sx + sw / 2, sy + 43);
      c.font = "400 14px Special Elite, serif";
      c.fillText(q[3] + " " + q[4], sx + sw / 2, sy + 68);
      c.fillStyle = "#cbb894";
      for (let k = 0; k < 10; k++) {
        c.beginPath();
        c.arc(sx + 6 + k * 10.2, sy, 3.4, 0, 7);
        c.arc(sx + 6 + k * 10.2, sy + sh, 3.4, 0, 7);
        c.fill();
      }
      for (let k = 0; k < 8; k++) {
        c.beginPath();
        c.arc(sx, sy + 8 + k * 10.1, 3.4, 0, 7);
        c.arc(sx + sw, sy + 8 + k * 10.1, 3.4, 0, 7);
        c.fill();
      }
      c.strokeStyle = "rgba(37,45,46,.66)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(sx + sw / 2, sy + 44, 31, 0, 7);
      c.stroke();
      c.beginPath();
      c.arc(sx + sw / 2, sy + 44, 24, 0, 7);
      c.stroke();
      c.save();
      c.translate(sx + sw / 2, sy + 44);
      c.rotate(-.12);
      c.font = "400 14px Special Elite, serif";
      c.fillStyle = "rgba(37,45,46,.75)";
      c.fillText(q[2] + " " + q[3], 0, 1);
      c.restore();
      for (let k = 0; k < 4; k++) {
        c.strokeStyle = "rgba(37,45,46,.55)";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(sx - 72, sy + 28 + k * 10);
        c.bezierCurveTo(sx - 48, sy + 19 + k * 10, sx - 28, sy + 37 + k * 10, sx - 5, sy + 28 + k * 10);
        c.stroke();
      }
    }
    const label = c.createLinearGradient(x + 86, y + 204, x + 430, y + 330);
    label.addColorStop(0, "#fffaf0");
    label.addColorStop(.62, "#efe5d1");
    label.addColorStop(1, "#ddcfb4");
    c.fillStyle = "rgba(48,35,22,.18)";
    rr(c, x + 96, y + 212, 350, 132, 4);
    c.fill();
    c.fillStyle = label;
    rr(c, x + 90, y + 204, 350, 132, 4);
    c.fill();
    c.strokeStyle = "rgba(65,45,28,.24)";
    c.lineWidth = 1;
    rr(c, x + 90, y + 204, 350, 132, 4);
    c.stroke();
    c.strokeStyle = "rgba(72,51,31,.28)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x + 70, y + h - 42);
    c.lineTo(x + 448, y + h - 42);
    c.stroke();
    c.fillStyle = "rgba(35,29,23,.72)";
    c.font = "400 17px Special Elite, serif";
    c.textAlign = "left";
    c.textBaseline = "alphabetic";
    c.fillText("Ms. 003 / EDITOR", x + 72, y + h - 54);
    c.fillStyle = "rgba(48,28,20,.22)";
    c.beginPath();
    c.ellipse(x + 701, y + 363, 32, 27, -.14, 0, 7);
    c.fill();
    const wax = c.createRadialGradient(x + 692, y + 349, 2, x + 698, y + 360, 31);
    wax.addColorStop(0, "#d66a50");
    wax.addColorStop(.45, "#a63a2b");
    wax.addColorStop(1, "#641f19");
    c.fillStyle = wax;
    c.beginPath();
    c.arc(x + 696, y + 360, 28, 0, 7);
    c.fill();
    c.strokeStyle = "rgba(255,202,184,.46)";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(x + 695, y + 359, 21, .4, 2.7);
    c.stroke();
    c.strokeStyle = "rgba(74,24,20,.62)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 684, y + 370);
    c.bezierCurveTo(x + 694, y + 349, x + 703, y + 354, x + 709, y + 369);
    c.stroke();
    c.fillStyle = "rgba(255,230,210,.48)";
    c.beginPath();
    c.ellipse(x + 687, y + 347, 6, 3, -.5, 0, 7);
    c.fill();
    const sheen = c.createLinearGradient(x, y, x + w, y);
    sheen.addColorStop(0, "rgba(255,250,233,0)");
    sheen.addColorStop(.45, "rgba(255,250,233," + (.05 + .02 * Math.sin(t * .5)) + ")");
    sheen.addColorStop(1, "rgba(255,250,233,0)");
    c.fillStyle = sheen;
    rr(c, x + 2, y + 2, w - 4, h - 4, 5);
    c.fill();
  }

  function carbonSheet(c, x, y, w, h, rot, carbon) {
    if (carbon) {
      paper(c, x, y, w, h, rot, {
        light: "#dce4dd", mid: "#bfcac4", dark: "#98a9a5", edge: "rgba(20,42,39,.35)", lines: 8, fold: true,
      });
      c.save();
      c.translate(x + w / 2, y + h / 2);
      c.rotate(rot);
      c.fillStyle = "rgba(18,35,34,.1)";
      for (let i = 0; i < 6; i++) {
        rr(c, -w / 2 + 52, -h / 2 + 86 + i * 38, w - 108 - (i % 3) * 26, 6, 2);
        c.fill();
      }
      c.strokeStyle = "rgba(20,48,45,.3)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-w / 2 + 46, -h / 2 + 56);
      c.lineTo(-w / 2 + 46, h / 2 - 40);
      c.stroke();
      c.restore();
    } else {
      paper(c, x, y, w, h, rot, { light: "#f2e7cf", mid: "#dfcfb1", dark: "#c6b18e", lines: 8, fold: true });
    }
  }

  const scenes = {
    1(c, t) {
      desk(c, t);
      paper(c, 443, 62, 680, 366, .008, { lines: 0 });
      paper(c, 450, 66, 680, 366, -.012, { lines: 8, fold: true });
      c.save();
      c.translate(466, 82);
      c.fillStyle = "rgba(166,58,43,.17)";
      rr(c, 0, 0, 72, 32, 3);
      c.fill();
      c.fillStyle = "#8c3026";
      c.font = "400 16px Special Elite, serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("003", 36, 17);
      c.restore();
      c.strokeStyle = "rgba(166,58,43,.55)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(510, 252);
      c.bezierCurveTo(650, 246, 860, 258, 1014, 250);
      c.stroke();
      machine(c, 360, 303, t, {});
      pencil(c, 955, 612, 168, -.06);
    },
    2(c, t) {
      desk(c, t);
      manuscript(c, t);
      c.save();
      c.translate(1020, 604);
      c.rotate(-.08);
      pencil(c, 0, 0, 152, 0);
      c.restore();
      c.strokeStyle = "rgba(166,58,43,.62)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(480, 608);
      c.bezierCurveTo(522, 596, 550, 618, 586, 604);
      c.stroke();
    },
    3(c, t) {
      desk(c, t);
      paper(c, 434, 54, 680, 327, .007, { lines: 0 });
      paper(c, 440, 57, 680, 327, -.009, { lines: 7, fold: true });
      const tab = "ABCDEF".charAt(state.chapter);
      c.fillStyle = "rgba(166,58,43,.15)";
      rr(c, 474, 82, 80, 66, 4);
      c.fill();
      c.strokeStyle = "rgba(166,58,43,.56)";
      c.lineWidth = 1.5;
      rr(c, 474, 82, 80, 66, 4);
      c.stroke();
      c.fillStyle = "#8b2e24";
      c.font = "400 47px Special Elite, serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(tab, 514, 115);
      const now = performance.now();
      const phase = Math.max(0, Math.min(1, (state.strikeUntil - now) / 620));
      const tap = Math.sin((1 - phase) * Math.PI) * phase;
      machine(c, 350, 326, t, {
        active: state.chapter,
        shift: -(state.chapter * 4),
        tap,
      });
      c.fillStyle = "rgba(38,35,31,.32)";
      c.font = "400 15px Special Elite, serif";
      c.textAlign = "left";
      c.textBaseline = "alphabetic";
      c.fillText("PAGE " + pages[state.chapter], 1002, 364);
    },
    4(c, t) {
      desk(c, t);
      thread(c, [[222, 200], [278, 80], [532, 78], [640, 166]], t, 3.6);
      thread(c, [[640, 166], [714, 68], [930, 82], [1058, 208]], t, 3.6);
      thread(c, [[222, 200], [138, 248], [110, 293], [25, 291]], t, 2.8);
      thread(c, [[1058, 208], [1132, 153], [1205, 123], [1260, 140]], t, 2.8);
      card(c, 42, 180, 360, 240, -.015, "#f6efdf", "I", t);
      card(c, 460, 146, 360, 240, .012, "#e8d68e", "II", t);
      card(c, 878, 188, 360, 240, -.008, "#e6b5a5", "III", t);
      pin(c, 222, 198, "gold");
      pin(c, 640, 164, "gold");
      pin(c, 1058, 206, "red");
      pencil(c, 590, 610, 160, -.025);
    },
    5(c, t) {
      desk(c, t);
      ribbon(c, t);
      c.save();
      c.translate(934, 494);
      c.rotate(.02);
      c.fillStyle = "rgba(166,58,43,.13)";
      rr(c, 0, 0, 236, 76, 3);
      c.fill();
      c.strokeStyle = "rgba(166,58,43,.36)";
      c.lineWidth = 1.3;
      rr(c, 0, 0, 236, 76, 3);
      c.stroke();
      c.fillStyle = "#7f2a21";
      c.font = "400 15px Special Elite, serif";
      c.textAlign = "left";
      c.textBaseline = "top";
      c.fillText("WORDS / PAGE", 16, 16);
      c.font = "400 38px Special Elite, serif";
      c.fillStyle = C.ink;
      c.fillText("284", 16, 31);
      c.restore();
    },
    6(c, t) {
      desk(c, t);
      carbonSheet(c, 426, 132, 372, 410, -.012, false);
      carbonSheet(c, 818, 146, 372, 410, .014, state.mode === 1);
      paperclip(c, 446, 132, -.18);
      thread(c, [[806, 179], [836, 198], [824, 250], [844, 275]], t, 2.2);
      pencil(c, 620, 598, 184, -.04);
      c.save();
      c.translate(968, 478);
      c.rotate(-.08);
      c.strokeStyle = state.mode === 1 ? "rgba(25,54,52,.38)" : "rgba(166,58,43,.42)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(26, -17, 46, 26, 72, -8);
      c.stroke();
      c.beginPath();
      c.moveTo(73, -8);
      c.bezierCurveTo(56, 20, 34, 24, 10, 22);
      c.stroke();
      c.restore();
    },
    7(c, t) {
      desk(c, t);
      envelope(c, 440, 138, 760, 420, t);
      c.strokeStyle = "rgba(166,58,43,.62)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(232, 608);
      c.bezierCurveTo(280, 596, 322, 615, 368, 604);
      c.stroke();
    },
    8(c, t) {
      desk(c, t);
      paper(c, 443, 45, 680, 398, -.008, { lines: 0 });
      paper(c, 450, 42, 680, 398, 0, { lines: 0, fold: true });
      c.strokeStyle = "rgba(166,58,43,.32)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(744, 335);
      c.bezierCurveTo(786, 329, 836, 340, 876, 333);
      c.stroke();
      machine(c, 370, 326, t, {});
      pencil(c, 1082, 592, 128, -.2);
    }
  };

  live.canvas(".tw-scene", function (c, w, h, t, p, dt) {
    if (!w || !h) return;
    c.save();
    c.scale(w / 1280, h / 720);
    const n = +c.canvas.dataset.scene;
    scenes[n](c, t, dt);
    c.restore();
  }, { rest: 4 });

  const $ = id => document.getElementById(id);
  const redraw = n => document.querySelector('.tw-scene[data-scene="' + n + '"]')?.redraw?.();
  live.pick("#twKeys", i => {
    state.chapter = i;
    state.strikeUntil = performance.now() + 620;
    $("twLine").textContent = chapters[i][0];
    $("twPages").textContent = chapters[i][1];
    $("twNote").textContent = chapters[i][2];
    live.say(chapters[i][0] + " " + chapters[i][1] + " หน้า");
    redraw(3);
  }, 0);

  const drafts = [
    { name: "ตัดออก · หน้าร่าง", a: "ฝนตกจนร้านปิด", b: "ทุกคนกลับก่อนเที่ยง", note: "2 เก็บ · 2 ตัด", cut: true },
    { name: "สำเนาคาร์บอน · ร่างเก่า", a: "ประตูเปิดช้าเพราะฝน", b: "ทุกคนรออยู่หน้าประตู", note: "สำเนาคาร์บอน · ร่างเก่า", cut: false },
  ];
  live.pick("#twCopy", i => {
    state.mode = i;
    const d = drafts[i];
    $("twDraftName").textContent = d.name;
    $("twOld").textContent = d.a;
    $("twOld2").textContent = d.b;
    $("twOld").classList.toggle("cut", d.cut);
    $("twOld2").classList.toggle("cut", d.cut);
    $("twDraft").classList.toggle("carbon", i === 1);
    $("twDraftNote").textContent = d.note;
    live.say(d.name + " " + d.a + " " + d.b);
    redraw(6);
  }, 0);
}
`),
};
