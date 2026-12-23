// Iceberg — FROSTLINE ADVISORY. One iceberg world, one waterline that dives every slide:
// cover 317, 2:576 (80%), 3:374, 4:245, 5:187, 6:58 (8%), 7:130, 8:418.
// Plan (1280x720; content 0..660, footer 660..720):
//  1 cover  wl 317: full berg cx 925 W 440 Hu 210 Hd 370 (x 547..1280, y 107..687, ~46%); 1/8 in sky; h1 92px below.
//  2 tip    wl 576: summit cx 900 W 780 Hu 486 (x 510..1280, y 90..576, ~41%); 3 pins to facts x 56..466; dome below.
//  3 dive   wl 374: tip + wall x 530..1100, y 62..716 (~40.4%); 6 strata y=398+d*1.95; probe; rail x 1204..1256.
//  4 core   wl 245: 5-year core x 0..820, y 216..690 (~41%); 5 bands 54/90/108/116/81; labels x 840..1236 y 260..616.
//  5 drift  wl 187: chart x 96..1204, y 244..586, lane y 290; 5 bergs x 230/450/670/890/1100, y 524/472/420/362/306; captions y 586..654.
//  6 deep   wl 58 : dark wall x 552..1185; 4 nodes (739,200)(1037,314)(775,458)(1065,568); lamp (1158,114); readout x 56..502.
//  7 calve  wl 130: main berg x 800..1270 y 18..690 + block x 606..790 y 300..650 + orange fracture; ledgers 22 + 78 = 100.
//  8 close  wl 418: low sun (338,376), headland, lone berg (1062,418), buoy, quiet sea.
// Light: warm sun right on 1-3, upper-left on 4, upper-right on 5, right lamp on 6, right sun on 7, low left sun on 8.
// Motion: clouds, glints, bubbles, snow, shafts, fish, ship, lamp beam, crack shards.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

// Squeeze the authored browser block (no template literals, regexes or line comments inside) at build time.
const OPS = [">>>=", "===", "!==", ">>>", ">>=", "<<=", "...", "=>", "==", "!=", "<=", ">=", "&&", "||", "??", "**", "++", "--", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<", ">>"];
const liveSq = (t) => squeeze(t.replace(/\/\*[\s\S]*?\*\//g, "").replace("/^(Arrow|Home|End| |Enter)/", "IBREG")).replace("IBREG", "/^(Arrow|Home|End| |Enter)/");
const cssq = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/;}/g, "}");
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const WT = /[\w$]/, KW = new Set("return typeof new in of delete void instanceof const let var function else case do yield await throw class extends super import export".split(" "));
function squeeze(src) {
  const re = new RegExp("'(?:\\\\[\\s\\S]|[^'\\\\])*'|\"(?:\\\\[\\s\\S]|[^\"\\\\])*\"|0x[0-9a-fA-F]+|(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|[A-Za-z_$][\\w$]*|" + OPS.map(escRe).join("|") + "|[\\s\\S]", "g");
  let out = "", prev = "";
  for (const t of src.match(re) || []) {
    if (/^\s+$/.test(t)) continue;
    if (prev) {
      const a = prev[prev.length - 1], b = t[0];
      const sp = (WT.test(a) && WT.test(b)) || (KW.has(prev) && (WT.test(b) || b === ".")) || (prev === "+" && b === "+") || (prev === "-" && b === "-") || (prev === "/" && (b === "/" || b === "*")) || (prev === "<" && b === "!");
      if (sp) out += " ";
    }
    out += t; prev = t;
  }
  return out;
}

const id = "iceberg", S = "[data-style^=ice]";
const INK = "#0b3a53", TEAL = "#0f6b8a", OR = "#ff7a45", LIGHT = "#f7fcfe", PALE = "#dff1f7";
const N = 8, BRAND = "FROSTLINE ADVISORY";
const FOOT = "ข้อมูลสมมติเพื่อการสาธิต";
const s = (n, section, body) => slide({
  cls: `ib g${n}`, brand: BRAND, section,
  foot: n === 1 ? "กรณีศึกษาสมมติ · ข้อมูลเพื่อการสาธิต" : FOOT,
  n, total: N,
  back: `<canvas class="ib-cv" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1).replace('<div class="mark"></div>', '<span class="mark" aria-hidden="true"></span>');

export default {
  id, name: "Iceberg", category: "corporate", register: "corporate", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Aboreto&family=Prompt:wght@200;300;400;500;600&display=swap",
  icons: [["mountains", "fill"]],
  routing: {
    useWhen: "งานนำเสนอผู้บริหาร งบลงทุนโครงการเปลี่ยนระบบ และเรื่องต้นทุนที่มองเห็นเพียงเสี้ยวเดียว",
    fonts: "Aboreto EN · Prompt TH",
    grammar: "เส้นน้ำหนึ่งเส้นเลื่อนขึ้นทุกหน้าเพื่อพาเข้าสู่ทะเลลึก ฟ้าสีน้ำแข็งกับทะเลสีครามเข้มถือข้อความทั้งสองฝั่ง ภูเขาน้ำแข็งก้อนเดียวถูกครอปและตัดขวางต่างมุมทุกสไลด์",
    avoid: "งานขายเร่งด่วน ตารางตัวเลขหนาแน่น และภาพถ่ายสินค้า",
  },
  css: cssq(shellCss(id, { a1: TEAL, a2: OR, a3: LIGHT, bg0: PALE, bg1: LIGHT, ink: INK, muted: "#1d546d", line: "rgba(11,58,83,.25)", soft: "#cfe8f1" },
    { display: '"Aboreto","Prompt",sans-serif', stage: 660, sans: '"Prompt","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${PALE};color:${INK};overflow:hidden}
${S} .ib-cv{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:1;font-family:"Prompt","Leelawadee UI",sans-serif}
html${S}${S} .header{left:56px;top:17px;padding:0;z-index:4;gap:11px;align-items:center}
${S} .mark{width:32px;height:32px;min-width:32px;border-radius:0;background:${OR};box-shadow:none;clip-path:polygon(50% 3%,100% 97%,62% 97%,50% 62%,38% 97%,0 97%)}
${S} .brand-text strong{display:block;font:400 16px/1.25 "Aboreto","Prompt",sans-serif;letter-spacing:.09em;color:${INK}}
${S} .brand-text span{display:block;font:500 14px/1.3 "Prompt",sans-serif;color:#1d546d;text-transform:none}
html${S}${S} .footer{left:56px;right:56px;top:664px;bottom:auto;width:auto;height:40px;margin:0;padding:0 2px;border:0;border-top:1px solid rgba(223,241,247,.26);display:flex;align-items:center;justify-content:space-between;gap:18px;font:500 14px/1.4 "Prompt",sans-serif;z-index:4;background:none}
html${S}${S} .footer span{color:#c3e2ee!important}
${S} :is(h1,h2,h3){margin:0;color:inherit;font-family:"Prompt",sans-serif;font-weight:300;letter-spacing:-.015em}
${S} h1{font-size:92px;line-height:1.34;font-weight:200}
${S} h2{font-size:50px;line-height:1.34}
${S} p{margin:0;font-size:18px;line-height:1.55;font-weight:400;color:#1d546d}
${S} small{font-weight:500}
${S} .ab{font-family:"Aboreto","Prompt",sans-serif;font-weight:400}
${S} .k{display:block;font:400 14px/1.45 "Aboreto","Prompt",sans-serif;letter-spacing:.06em;color:#1d546d}
${S} .dm{color:#1d546d}
@keyframes ibR{0%{opacity:0;transform:translateY(34px) scale(.985);filter:blur(6px)}68%{opacity:1;transform:translateY(-4px) scale(1.004);filter:blur(0)}100%{opacity:1;transform:none;filter:none}}
@keyframes ibW{0%{opacity:0;transform:translateY(.36em);filter:blur(5px)}66%{opacity:1;transform:translateY(-.03em);filter:blur(0)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:ibR .95s cubic-bezier(.19,.84,.22,1) both;animation-delay:var(--d,0ms)}
${S} .slide.active [data-words] .w{animation:ibW .9s cubic-bezier(.2,.82,.24,1) both;animation-delay:calc(var(--d,0ms) + var(--wd,0ms))}
${S} .g1 .n1 b{display:inline-block;font-size:112px;line-height:1.04;letter-spacing:-.02em;vertical-align:middle}
${S} .g1 .n1 i{display:inline-block;width:92px;height:7px;background:${OR};margin-left:16px;vertical-align:middle}
${S} .g1 .t h1{font-size:94px;color:${LIGHT}}
${S} .g1 .t p{margin-top:12px;width:446px;font-size:18px;line-height:1.5;color:#c3e2ee}
${S} .g2 .t p{margin-top:10px;width:424px}
${S} .g2 .fact{padding-left:18px}
${S} .g2 .fact::before{content:"";position:absolute;left:0;top:3px;bottom:3px;width:4px;background:${OR}}
${S} .g2 .fact span{display:block;font-size:15px;line-height:1.4;font-weight:500;color:#1d546d}
${S} .g2 .fact b{display:block;font-size:54px;line-height:1.08;margin-top:2px;white-space:nowrap}
${S} .g2 .fact small{font-size:18px;margin-left:10px;color:#0c607d}
${S} .g2 .s2{font-size:16px;line-height:1.5;color:${LIGHT}}
${S} .g3 .t3 h2{margin-top:7px;font-size:48px}
${S} .g3 .sum b{display:block;font-size:56px;line-height:1.02;margin-top:2px;white-space:nowrap}
${S} .g3 .sum small{font-size:18px;margin-left:10px;color:#1d546d}
${S} .g3 .sum .sn{display:block;margin-top:2px;font-size:15px;line-height:1.4;font-weight:500;color:#9c3a18}
${S} .g3 .lay{display:grid;grid-template-columns:56px 1fr 74px;align-items:center;column-gap:6px;height:32px;box-sizing:border-box;padding-left:10px}
${S} .g3 .lay::before{content:"";position:absolute;left:0;top:7px;bottom:7px;width:3px;background:rgba(223,241,247,.2)}
${S} .g3 .lay span{white-space:nowrap}
${S} .g3 .lay .dpt{font-size:14px;line-height:1.2;font-weight:500;color:#b9d6e2}
${S} .g3 .lay .nm{font-size:16px;line-height:1.3;color:#c3dfec}
${S} .g3 .lay .amt{font-size:21px;line-height:1.2;text-align:right;color:#c3dfec}
${S} .g3 .lay.on::before{background:${OR}}
${S} .g3 .lay.on .dpt,${S} .g3 .lay.on .nm{color:${LIGHT}}
${S} .g3 .lay.on .nm{font-weight:500}
${S} .g3 .lay.on .amt{color:#ffd0b8}
${S} .g3 .rla,${S} .g3 .rlb{width:66px;text-align:right;font-size:14px;line-height:1.3;font-weight:500;color:#e3f1f6;white-space:nowrap}
${S} .g3 .rail::before{content:"";position:absolute;left:24px;top:0;width:4px;height:234px;border-radius:2px;background:linear-gradient(180deg,#dff1f7,#4f97b0 55%,#0b3a53)}
${S} .g3 .rail::after{content:"";position:absolute;left:12px;top:0;width:28px;height:234px;background:repeating-linear-gradient(180deg,rgba(223,241,247,.5) 0 2px,transparent 2px 19.5px)}
${S} .g3 .knob{position:absolute;left:4px;top:calc(var(--y,58.5px) - 22px);width:44px;height:44px;border-radius:50%;background:${OR};border:3px solid ${LIGHT};box-sizing:border-box;box-shadow:0 0 0 8px rgba(255,122,69,.28);cursor:ns-resize;z-index:2}
${S} .g3 .knob::after{content:"";position:absolute;left:11px;right:11px;top:15px;height:5px;border-top:2px solid ${INK};border-bottom:2px solid ${INK}}
${S} .g3 .knob:focus-visible{outline:3px solid ${LIGHT};outline-offset:4px}
${S} .g4 .tot4{display:flex;align-items:flex-end;gap:16px}
${S} .g4 .tot4 b{font-size:86px;line-height:1;letter-spacing:-.02em}
${S} .g4 .tot4 span{padding-bottom:8px;font-size:17px;line-height:1.45;font-weight:500;color:#1d546d}
${S} .g4 .t4 h2{font-size:46px}
${S} .g4 .yr .yl{display:block;font-size:15px;line-height:1.4;font-weight:500;color:#c3e2ee}
${S} .g4 .yr .yb{display:block;font-size:31px;line-height:1.1;margin-top:1px;color:${LIGHT};white-space:nowrap}
${S} .g4 .yr small{font-size:15px;margin-left:8px;color:#c3e2ee}
${S} .g5 .t5 h2{font-size:48px;white-space:nowrap}
${S} .g5 .p5{font-size:17px;line-height:1.5;color:${LIGHT}}
${S} .g5 .mo{top:586px;width:164px;text-align:center}
${S} .g5 .mo b{display:block;font-size:16px;line-height:1.3;font-weight:600;color:${LIGHT};white-space:nowrap}
${S} .g5 .mo span{display:block;font-size:15px;line-height:1.35;color:#c3e2ee;white-space:nowrap}
${S} .g5 .mo i{display:block;font-size:14px;line-height:1.35;font-weight:500;font-style:normal;color:#a9cbd8;white-space:nowrap}
${S} .g5 .m5 b,${S} .g5 .m5 span{color:#ffd0b8}
html${S}${S} .g6 .header{top:6px}
${S} .g6 .k6{color:#c3e2ee}
${S} .g6 .t6 h2{color:${LIGHT}}
${S} .g6 .ro .ix{display:block;font-size:52px;line-height:1;color:#ffb48f;letter-spacing:.02em}
${S} .g6 .ro h3{margin-top:6px;font-size:24px;line-height:1.34;font-weight:500;color:${LIGHT}}
${S} .g6 .ro p{margin-top:8px;font-size:18px;line-height:1.55;color:#c3e2ee}
${S} .g6 .note6{font-size:16px;line-height:1.5;color:#a9cbd8}
${S} .g6 .finds{position:absolute;left:0;top:0;width:0;height:0;z-index:3}
${S} .g6 .nf{position:absolute;width:116px;height:60px;padding:0;border-radius:14px;border:2px solid rgba(223,241,247,.55);background:#0d4660;color:${LIGHT};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;box-shadow:0 0 0 6px rgba(15,107,138,.26);transition:.3s}
${S} .g6 .nf b{font-size:16px;line-height:1.1;letter-spacing:.04em}
${S} .g6 .nf span{font-size:14px;line-height:1.25;font-weight:500;white-space:nowrap}
${S} .g6 .nf[aria-pressed=true]{background:${OR};border-color:#ffe2d2;color:#081f2b;box-shadow:0 0 0 9px rgba(255,122,69,.3);transform:translateY(-2px)}
${S} .g6 .nf:focus-visible{outline:3px solid ${LIGHT};outline-offset:4px}
${S} .g6 .f1{left:681px;top:170px}${S} .g6 .f2{left:979px;top:284px}${S} .g6 .f3{left:717px;top:428px}${S} .g6 .f4{left:1007px;top:538px}
${S} .g7 .t7 h2{color:${LIGHT}}
${S} .g7 .t7 p{margin-top:10px;width:470px;font-size:18px;line-height:1.55;color:#c3e2ee}
${S} .g7 .led span{display:block;font-size:15px;line-height:1.4;font-weight:500;color:#c3e2ee}
${S} .g7 .led b{display:block;font-size:68px;line-height:1.04;color:${LIGHT};white-space:nowrap}
${S} .g7 .led small{font-size:18px;margin-left:10px;color:#c3e2ee}
${S} .g7 .la b{color:#ffb48f}
${S} .g7 .n7{font-size:15px;line-height:1.4;font-weight:500;color:#c3e2ee}
${S} .g8 .t8{text-align:center}
${S} .g8 .t8 h1{font-size:88px}
${S} .g8 .p8{text-align:center;font-size:19px;line-height:1.55;color:${LIGHT}}
@media(max-width:720px){
  ${S} .slide{padding-top:0;background:${PALE};color:${INK};overflow:visible}
  ${S} .ib-cv{position:relative;width:100%;height:240px;display:block;z-index:0}
  html${S}${S} .header{position:relative;left:0;top:0;padding:10px 22px 8px;background:${PALE}}
  ${S} .brand-text strong{font-size:15px}${S} .brand-text span{font-size:13px}
  ${S} h1{font-size:44px}${S} h2{font-size:32px}
  html${S}${S} .footer{position:relative;left:auto;top:auto;right:auto;bottom:auto;width:auto;height:44px;padding:12px 22px;border-top:1px solid rgba(11,58,83,.25);color:#1d546d;font-size:13px;background:${PALE};flex-wrap:wrap;gap:4px 14px}
  html${S}${S} .footer span{color:#1d546d!important}
  ${S} .content :is(h1,h2,h3,p,span,b,i,em,small,div){color:${INK}!important}
  ${S} .g2 .fact small,${S} .g3 .sum small,${S} .g3 .lay .dpt,${S} .g5 .mo i,${S} .g6 .note6,${S} .g4 .yr small{color:#1d546d!important}
  ${S} .g3 .lay .amt{font-size:19px;color:#1d546d!important}
  ${S} .g3 .lay.on .amt,${S} .g3 .sum .sn,${S} .g5 .m5 b,${S} .g5 .m5 span,${S} .g6 .ro .ix,${S} .g7 .la b{color:#9c3a18!important}
  ${S} .g6 .nf b,${S} .g6 .nf span{color:${LIGHT}!important}
  ${S} .g6 .nf[aria-pressed=true] b,${S} .g6 .nf[aria-pressed=true] span{color:#081f2b!important}
  ${S} .g1 .n1 b{font-size:80px}${S} .g1 .n1 i{width:64px;height:6px;margin-left:12px}
  ${S} .g1 .t h1{font-size:46px}
  ${S} .g2 .fact b{font-size:44px}${S} .g2 .fact small{font-size:16px}
  ${S} .g3 .sum b{font-size:50px}${S} .g3 .sum small{font-size:16px}
  ${S} .g3 .lay{height:auto;min-height:48px;padding:6px 22px!important}
  ${S} .g3 .lay .nm{white-space:normal}
  ${S} .g3 .lay::before{background:rgba(11,58,83,.25)}
  ${S} .g3 .lay.on::before{background:${OR}}
  ${S} .g3 .rla,${S} .g3 .rlb{text-align:left}
  ${S} .g3 .rail{width:76px!important;height:234px;margin:24px auto 30px;padding:0!important}
  ${S} .g3 .rail::before{left:36px}${S} .g3 .rail::after{left:24px}${S} .g3 .knob{left:16px}
  ${S} .g4 .tot4 b{font-size:64px}${S} .g4 .tot4 span{font-size:15px}
  ${S} .g4 .yr{height:auto}${S} .g4 .yr .yb{font-size:28px}${S} .g4 .yr small{font-size:15px}
  ${S} .g1 .t p,${S} .g2 .t p,${S} .g7 .t7 p{width:auto}
  ${S} .g5 .t5 h2{font-size:30px;white-space:normal}${S} .g5 .mo{width:auto;text-align:left;top:auto}
  ${S} .g6 .t6 h2{font-size:33px}${S} .g6 .ro .ix{font-size:42px}${S} .g6 .ro h3{font-size:21px}${S} .g6 .ro p{font-size:17px}
  ${S} .g6 .finds{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px}
  ${S} .g6 .nf{position:relative;left:auto;top:auto;width:auto;min-height:56px;height:auto}
  ${S} .g7 .t7 h2{font-size:33px}${S} .g7 .led b{font-size:52px}
  ${S} .g8 .t8{text-align:left}${S} .g8 .t8 h1{font-size:40px}${S} .g8 .p8{text-align:left;font-size:18px}
}
`),
  slides: [
    s(1, "บทสรุปผู้บริหาร", `
<div class="k1 k" style="left:56px;top:92px;width:480px" data-animate>บทสรุปผู้บริหาร · COST OF OWNERSHIP</div>
<div class="n1" style="left:54px;top:114px;width:470px" data-animate><b class="ab">1/8</b><i></i></div>
<div class="c1" style="left:58px;top:240px;width:450px;font-size:16px;line-height:1.45;color:#1d546d" data-animate>ของน้ำหนักทั้งหมดที่โผล่พ้นน้ำ</div>
<div class="t" style="left:56px;top:338px;width:460px"><h1 data-words>ต้นทุนจริง<br>อยู่ใต้ผิวน้ำ</h1><p data-animate>ตัวเลขที่อนุมัติเป็นเพียงน้ำแข็งส่วนที่เห็น</p></div>`),
    s(2, "ยอดที่มองเห็น", `
<div class="t" style="left:56px;top:92px;width:432px"><h2 data-words>เห็นแค่ยอด<br>ของน้ำแข็ง</h2><p data-animate>สามข้อนี้คือทั้งหมดที่คณะกรรมการเห็นก่อนอนุมัติ</p></div>
<div class="fact" style="left:56px;top:286px;width:412px" data-animate><span>งบที่อนุมัติในสัญญา</span><b class="ab">42<small>ล้านบาท</small></b></div>
<div class="fact" style="left:56px;top:376px;width:412px" data-animate><span>เวลาที่ตกลงไว้</span><b class="ab">10<small>เดือน</small></b></div>
<div class="fact" style="left:56px;top:466px;width:412px" data-animate><span>ทีมหลักที่ปล่อยลงงาน</span><b class="ab">18<small>คน</small></b></div>
<div class="s2" style="left:56px;top:592px;width:440px" data-animate>ใต้เส้นนี้ยังมีอีกเจ็ดส่วนที่ไม่ได้อยู่ในรายงาน</div>`),
    s(3, "ต้นทุนที่ซ่อนอยู่", `
<div class="t3" style="left:56px;top:90px;width:460px"><span class="k">ภาพตัดขวางต้นทุน · 0 ถึง 120 เมตร</span><h2 data-words>ยิ่งดำลึก<br>ยิ่งเห็นต้นทุน</h2></div>
<div class="sum" style="left:56px;top:254px;width:456px" data-animate><span class="sl dm" style="display:block;font-size:15px;line-height:1.4;font-weight:500">ต้นทุนรวม ณ ความลึก <em id="ibDep" style="font-style:normal;font-weight:600">30</em> ม.</span><b class="ab"><span id="ibTot">58</span><small>ล้านบาท</small></b><span class="sn" id="ibNote">เห็น 42 · ซ่อน 16 · เจอ 2/6 ชั้น</span></div>
<div class="lay" style="left:56px;top:401px;width:456px" data-animate><span class="dpt">12 ม.</span><span class="nm">ย้ายข้อมูลสองรอบ</span><span class="amt ab">—</span></div>
<div class="lay" style="left:56px;top:437px;width:456px" data-animate><span class="dpt">30 ม.</span><span class="nm">ตรวจรับเพิ่มสองรอบ</span><span class="amt ab">—</span></div>
<div class="lay" style="left:56px;top:476px;width:456px" data-animate><span class="dpt">50 ม.</span><span class="nm">ทีมหลักถูกดึงไปประคอง</span><span class="amt ab">—</span></div>
<div class="lay" style="left:56px;top:515px;width:456px" data-animate><span class="dpt">70 ม.</span><span class="nm">เปิดสองระบบคู่กัน</span><span class="amt ab">—</span></div>
<div class="lay" style="left:56px;top:554px;width:456px" data-animate><span class="dpt">90 ม.</span><span class="nm">หนี้เทคนิคยกไปทั้งก้อน</span><span class="amt ab">—</span></div>
<div class="lay" style="left:56px;top:593px;width:456px" data-animate><span class="dpt">110 ม.</span><span class="nm">เผื่องานหยุดชะงัก</span><span class="amt ab">—</span></div>
<div class="rla" style="left:1114px;top:384px;width:66px">0 ม.</div><div class="rlb" style="left:1114px;top:618px;width:66px">120 ม.</div>
<div class="rail" style="left:1204px;top:394px;width:52px;height:234px" data-animate><div class="knob" id="ibKnob"></div></div>`),
    s(4, "ห้าปีของน้ำแข็ง", `
<div class="k4 k" style="left:56px;top:82px;width:560px" data-animate>ภาพตัดขวาง · ห้าปี</div>
<div class="tot4" style="left:56px;top:108px;width:600px" data-animate><b class="ab">100</b><span>ล้านบาท<br>รวมทั้งห้าปี</span></div>
<div class="t4" style="left:840px;top:88px;width:396px"><h2 data-words>ห้าปีของต้นทุน<br>ซ้อนเป็นชั้นน้ำแข็ง</h2></div>
<div class="yr" style="left:840px;top:260px;width:398px;height:60px" data-animate><span class="yl">ปีที่ 1 · วางรากฐาน</span><b class="yb ab">12<small>ล้านบาท</small></b></div>
<div class="yr" style="left:840px;top:334px;width:398px;height:60px" data-animate><span class="yl">ปีที่ 2 · ย้ายข้อมูล</span><b class="yb ab">20<small>ล้านบาท</small></b></div>
<div class="yr" style="left:840px;top:408px;width:398px;height:60px" data-animate><span class="yl">ปีที่ 3 · ทดสอบแก้ไข</span><b class="yb ab">24<small>ล้านบาท</small></b></div>
<div class="yr" style="left:840px;top:482px;width:398px;height:60px" data-animate><span class="yl">ปีที่ 4 · ประคองระบบ</span><b class="yb ab">26<small>ล้านบาท</small></b></div>
<div class="yr" style="left:840px;top:556px;width:398px;height:60px" data-animate><span class="yl">ปีที่ 5 · รื้อระบบเดิม</span><b class="yb ab">18<small>ล้านบาท</small></b></div>`),
    s(5, "เส้นทางเดินเรือ", `
<div class="k5 k" style="left:56px;top:88px;width:640px" data-animate>บันทึกการล่องลอย · ห้าเดือน</div>
<div class="t5" style="left:56px;top:108px;width:760px"><h2 data-words>เส้นทางเดินเรือกับห้าตำแหน่ง</h2></div>
<p class="p5" style="left:56px;top:196px;width:700px" data-animate>ตำแหน่งก้อนเดียวเทียบเส้นทางเดินเรือในห้าเดือน</p>
<div class="mo" style="left:148px" data-animate><b>ม.ค.</b><span class="ab">18.0 กม.</span><i>ลึก 32 ม.</i></div>
<div class="mo" style="left:368px" data-animate><b>ก.พ.</b><span class="ab">14.0 กม.</span><i>ลึก 54 ม.</i></div>
<div class="mo" style="left:588px" data-animate><b>มี.ค.</b><span class="ab">10.0 กม.</span><i>ลึก 78 ม.</i></div>
<div class="mo" style="left:808px" data-animate><b>เม.ย.</b><span class="ab">5.5 กม.</span><i>ลึก 98 ม.</i></div>
<div class="mo m5" style="left:1018px" data-animate><b>พ.ค.</b><span class="ab">1.2 กม.</span><i>ลึก 118 ม.</i></div>`),
    s(6, "ชั้นลึก", `
<div class="k6 k" style="left:56px;top:86px;width:450px" data-animate>ชั้นลึก · สี่สิ่งที่พบ</div>
<div class="t6" style="left:56px;top:108px;width:474px"><h2 data-words>ต้นทุนส่วนที่เหลือ<br>ซ่อนอยู่ในสี่จุด</h2></div>
<div class="ro" style="left:56px;top:272px;width:450px" data-animate><span class="ix ab" id="ibIx">01</span><h3 id="ibH">ข้อมูลชุดเดียวกันถูกเก็บซ้ำ</h3><p id="ibP">ข้อมูลลูกค้าชุดเดียวกันถูกเก็บไว้สามที่ ทุกครั้งที่ย้ายต้องตรวจใหม่หมด</p></div>
<div class="note6" style="left:56px;top:512px;width:450px" data-animate>ทั้งสี่ข้อคือต้นทุนที่ไม่ได้เขียนไว้ในสัญญา</div>
<div class="finds" id="ibFinds">
  <button class="nf f1"><b class="ab">01</b><span>ข้อมูลซ้ำ</span></button>
  <button class="nf f2"><b class="ab">02</b><span>สคริปต์เก่า</span></button>
  <button class="nf f3"><b class="ab">03</b><span>ทีมถูกดึง</span></button>
  <button class="nf f4"><b class="ab">04</b><span>หนี้เทคนิค</span></button>
</div>`),
    s(7, "จุดตัดสินใจ", `
<div class="k7 k" style="left:56px;top:90px;width:470px" data-animate>จุดตัดสินใจ · ปีที่ 4</div>
<div class="t7" style="left:56px;top:152px;width:504px"><h2 data-words>แยกหนึ่งก้อนออก<br>ให้ก้อนที่เหลือเบาลง</h2><p data-animate>แยกส่วนที่ยังไม่จำเป็นออกไปทำปีถัดไป ทีมจึงมีเวลาเพิ่มหนึ่งไตรมาส</p></div>
<div class="led la" style="left:56px;top:388px;width:470px" data-animate><span>ก้อนที่แยกออกไปทำปีถัดไป</span><b class="ab">22<small>ล้านบาท</small></b></div>
<div class="led lb" style="left:56px;top:492px;width:470px" data-animate><span>ก้อนที่ยังอยู่ในกรอบเดิม</span><b class="ab">78<small>ล้านบาท</small></b></div>
<div class="n7" style="left:56px;top:600px;width:470px" data-animate>ยอดรวมยังเท่าเดิม 100 ล้านบาท</div>`),
    s(8, "กลับขึ้นสู่ผิวน้ำ", `
<div class="t8" style="left:120px;top:148px;width:1040px"><h1 data-words>เห็นแค่ยอดน้ำแข็ง<br>ตัดสินใจได้ทั้งก้อน</h1></div>
<p class="p8" style="left:240px;top:474px;width:800px" data-animate>การตัดสินใจที่ดีเริ่มจากการถามว่ามีอะไรซ่อนอยู่ใต้ผิวน้ำ</p>`),
  ].join("").replace(/\n\s*/g, ""),
  script: liveSq(liveJs) + squeeze(String.raw`
{
  const $=i=>document.getElementById(i),M=Math,S=M.sin,C=M.cos,PI=M.PI,TAU=PI*2,mn=M.min,mx=M.max,ab=M.abs,hy=M.hypot;
  const ui={d:30,dv:30,l:0,lv:0},W=1280,H=720;
  const P={s0:'#f6fcfe',s1:'#e0f2f8',s2:'#c6e4ef',e0:'#1a6c88',e1:'#11536e',e2:'#0d435b',d:'#0b3a53',d2:'#082c40',ab:'#041a28',or:'#ff7a45',o2:'#ffb48f',cy:'#8fd6e8'};
  const R=live.rand(23),ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const BUB=ar(36,()=>({x:R(),y:R(),sp:.35+R()*.8,r:1.3+R()*3.2,ph:R()*TAU,a:.4+R()*.9}));
  const SNW=ar(30,()=>({x:R(),y:R(),r:.6+R()*1.4,ph:R()*TAU,sp:.25+R()*.6}));
  const CLD=ar(8,i=>({x:(i*.61+.13)%1,w:.1+R()*.12,a:.2+R()*.3,sp:.3+R()*.5}));
  const GL=ar(56,()=>({x:R(),w:6+R()*30,ph:R()*TAU,sp:.4+R()*.9,a:.2+R()*.55}));
  const pl=(c,pts,col,w,fl)=>{c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(pts[i][0],pts[i][1]):c.moveTo(pts[i][0],pts[i][1]);c.closePath();if(fl){c.fillStyle=col;c.fill()}if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}};
  const pg=(c,pts,col,w)=>{c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(pts[i][0],pts[i][1]):c.moveTo(pts[i][0],pts[i][1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const ln=(c,x1,y1,x2,y2,col,w)=>{c.strokeStyle=col;c.lineWidth=w||1;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const ell=(c,x,y,rx,ry,col,rot)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);c.fill()};
  const cir=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  function sky(c,wl,t,sun){
    const g=c.createLinearGradient(0,0,0,wl);g.addColorStop(0,P.s0);g.addColorStop(.55,P.s1);g.addColorStop(1,P.s2);c.fillStyle=g;c.fillRect(0,0,W,wl+1);
    if(sun){const gr=sun.gr||160,sg=c.createRadialGradient(sun.x,sun.y,3,sun.x,sun.y,gr);sg.addColorStop(0,'rgba(255,246,230,.95)');sg.addColorStop(.24,'rgba(255,232,205,.5)');sg.addColorStop(1,'rgba(255,232,206,0)');c.fillStyle=sg;c.beginPath();c.arc(sun.x,sun.y,gr,0,TAU);c.fill();if(sun.r)cir(c,sun.x,sun.y,sun.r,'rgba(255,251,242,.96)')}
    for(let i=0;i<5;i++){c.fillStyle='rgba(255,255,255,'+(.07+(i%3)*.03)+')';c.beginPath();c.ellipse(150+i*240+S(t*.12+i)*46,wl*(.32+i*.14),270-i*18,8+(i%3)*4,0,0,TAU);c.fill()}
    c.save();c.beginPath();c.rect(0,0,W,wl);c.clip();
    for(let i=0;i<CLD.length;i++){const q=CLD[i],x=((q.x+t*q.sp*.02)%1.14)*W-60,y=wl*(.14+((i*37)%50)/100*.62),a=W*q.w,b=wl*(.05+q.w*.42);
      c.fillStyle='rgba(255,255,255,'+q.a+')';c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill();c.beginPath();c.ellipse(x+a*.42,y+b*.35,a*.55,b*.8,0,0,TAU);c.fill()}
    c.restore();
  }
  function sh(c,wl,t,x0,x1,tilt,n){
    c.save();c.beginPath();c.rect(0,wl,W,H-wl);c.clip();c.globalCompositeOperation='lighter';
    for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5,x=x0+(x1-x0)*u+S(t*.22+i*1.7)*13,ex=x+tilt+(i%2?30:-22);
      c.fillStyle='rgba(176,228,246,.085)';c.beginPath();c.moveTo(x-12,wl);c.lineTo(x+12,wl);c.lineTo(ex+72,H);c.lineTo(ex-78,H);c.closePath();c.fill();
      c.fillStyle='rgba(206,242,255,.065)';c.beginPath();c.moveTo(x-5,wl);c.lineTo(x+5,wl);c.lineTo(ex+30,H);c.lineTo(ex-30,H);c.closePath();c.fill()}
    c.restore();
  }
  function bub(c,wl,t,x0,x1,n){
    const sp=H-wl-8;
    for(let i=0;i<n;i++){const b=BUB[(i*7+3)%36],fx=x0+(x1-x0)*((b.x*3.131+i*.173)%1),pr=(b.y+t*b.sp*.085)%1,y=H-8-pr*sp;if(y<wl+4)continue;const x=fx+S(t*.6+b.ph)*7*b.a,a=.2+.34*S(pr*3.14);
      c.strokeStyle='rgba(223,247,255,'+a+')';c.lineWidth=1.15;c.beginPath();c.arc(x,y,b.r,0,TAU);c.stroke();cir(c,x-b.r*.3,y-b.r*.32,mx(.5,b.r*.28),'rgba(255,255,255,'+a*.55+')')}
  }
  function sno(c,t,x0,x1){
    for(let i=0;i<20;i++){const q=SNW[i],x=x0+(x1-x0)*q.x+S(t*.24+q.ph)*12,y=60+((q.y*640+t*q.sp*9)%620),a=.16+.3*(.5+.5*S(t*q.sp+q.ph));cir(c,x,y,q.r,'rgba(223,244,252,'+a+')')}
  }
  function wl(c,y,t,x0,x1){
    const a=x0==null?0:x0,b=x1==null?W:x1;c.save();
    for(let k=0;k<2;k++){c.strokeStyle=k?'rgba(240,252,255,.88)':'rgba(5,30,44,.38)';c.lineWidth=k?2.2:4.2;c.beginPath();for(let x=a;x<=b;x+=8){const yy=y+(k?0:2)+S(x*.021+t*1.1)*1.3+S(x*.052-t*.6)*.7;x===a?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
    for(let i=0;i<GL.length;i++){const g=GL[i],gx=g.x*W;if(gx<a||gx>b)continue;const tw=.5+.5*S(t*g.sp+g.ph);if(tw<.22)continue;const ww=g.w*(.72+.28*tw),xx=gx+S(t*.5+i)*3,yy=y-1+S(gx*.03+g.ph)*1.4;c.strokeStyle='rgba(247,252,254,'+g.a*tw*.8+')';c.lineWidth=1.7;c.beginPath();c.moveTo(xx-ww*.5,yy);c.lineTo(xx+ww*.5,yy+.6);c.stroke()}
    c.restore();
  }
  function sea(c,y,t,o){
    o=o||{};const g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,P.e0);g.addColorStop(.03,P.e1);g.addColorStop(.085,P.e2);g.addColorStop(.16,P.d);g.addColorStop(.42,P.d2);g.addColorStop(1,P.ab);c.fillStyle=g;c.fillRect(0,y,W,H-y);
    if(o.s)sh(c,y,t,o.s[0],o.s[1],o.s[2],o.s[3]||5);if(o.n)sno(c,t,o.n[0],o.n[1]);if(o.b)bub(c,y,t,o.b[0],o.b[1],o.b[2]);
  }
  const TIP=[[-.16,0],[-.06,.09],[0,.24],[.11,.33],[.15,.49],[.27,.6],[.3,.75],[.41,.87],[.5,1],[-.5,1],[-.41,.86],[-.36,.68],[-.28,.58],[-.25,.42],[-.19,.29],[-.18,.13]];
  const HLP=[[-.5,0],[-.66,.06],[-.8,.14],[-.86,.24],[-.78,.34],[-.72,.46],[-.58,.56],[-.5,.68],[-.36,.79],[-.24,.9],[-.06,.97],[.08,1],[.22,.93],[.36,.85],[.48,.75],[.56,.62],[.7,.5],[.78,.38],[.86,.26],[.82,.15],[.68,.07],[.5,0]];
  const tp=(cx,y,w,h,p)=>p.map(q=>[cx+q[0]*w,y+(q[1]-1)*h]);
  const hp=(cx,y,w,h,p)=>p.map(q=>[cx+q[0]*w,y+q[1]*h]);
  function tip(c,cx,y,w,h,t,o){
    const x0=cx-w/2,y0=y-h;
    if(!o||o.g!==0){const g=c.createRadialGradient(cx,y-h*.4,10,cx,y-h*.4,w*.8);g.addColorStop(0,'rgba(255,247,235,.5)');g.addColorStop(.55,'rgba(223,244,252,.16)');g.addColorStop(1,'rgba(223,244,252,0)');c.fillStyle=g;c.fillRect(cx-w,y0-30,w*2,h+60)}
    c.save();pl(c,tp(cx,y,w,h,TIP),'#000',0,1);c.clip();
    const g=c.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'#7fb9cf');g.addColorStop(.4,'#c6e5ef');g.addColorStop(.76,'#eef9fc');g.addColorStop(1,'#fff8ef');c.fillStyle=g;c.fillRect(x0-6,y0-6,w+12,h+12);
    pl(c,tp(cx,y,w,h,[[-.16,0],[-.05,.11],[-.09,.36],[-.15,1],[-.5,1],[-.4,.83],[-.28,.58],[-.2,.3]]),'rgba(43,108,137,.34)',0,1);
    pl(c,tp(cx,y,w,h,[[.11,.33],[.15,.49],[.28,.61],[.36,.78],[.5,1],[.14,1],[.08,.62]]),'rgba(255,255,255,.4)',0,1);
    pl(c,tp(cx,y,w,h,[[0,.24],[.11,.33],[.07,.64],[.14,1],[-.04,1],[-.02,.58]]),'rgba(56,124,150,.22)',0,1);
    pl(c,tp(cx,y,w,h,[[-.16,0],[-.06,.09],[-.08,.2],[-.18,.16],[-.2,.25]]),'rgba(255,255,255,.62)',0,1);
    pg(c,tp(cx,y,w,h,[[-.16,.02],[-.06,.12],[-.02,.3],[.02,.62],[.04,.98]]),'rgba(255,255,255,.45)',1.8);
    for(let i=0;i<3;i++){const q=tp(cx,y,w,h,[[-.26+i*.18,.24+i*.04],[-.2+i*.18,.4],[-.28+i*.18,.56],[-.18+i*.18,.74+i*.03],[-.24+i*.18,.9]]);pg(c,q.map(v=>[v[0]+1.2,v[1]+1.4]),'rgba(28,84,110,.42)',1.8);pg(c,q,'rgba(255,255,255,.58)',1.25)}
    for(let i=0;i<5;i++){const px=cx+(((i*47)%100)/100-.42)*w,py=y-h*(.14+((i*31)%70)/100*.66);c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=1.1;c.beginPath();c.ellipse(px,py,5+i%4,2.2+i%3,.3,0,TAU);c.stroke()}
    c.restore();
    pl(c,tp(cx,y,w,h,TIP),'rgba(22,76,100,.5)',1.6);
    pg(c,tp(cx,y,w,h,[[-.06,.09],[0,.24],[.11,.33],[.15,.49],[.27,.6],[.3,.75],[.41,.87],[.5,1]]),'rgba(255,222,197,.62)',2.4);
    pg(c,tp(cx,y,w,h,[[-.18,.13],[-.19,.29],[-.25,.42],[-.28,.58],[-.36,.68],[-.41,.86],[-.5,1]]),'rgba(247,252,254,.34)',1.5);
    for(let i=0;i<6;i++){const sx=cx+(((i*61)%100)/100-.5)*w*.72,sy=y-h*(.16+((i*43)%60)/100*.62),tw=.35+.65*(.5+.5*S(t*1.3+i*1.9)),r=4.4,a=tw*.85;c.fillStyle='rgba(255,255,255,'+a+')';c.beginPath();c.moveTo(sx,sy-r);c.lineTo(sx+r*.25,sy-r*.25);c.lineTo(sx+r,sy);c.lineTo(sx+r*.25,sy+r*.25);c.lineTo(sx,sy+r);c.lineTo(sx-r*.25,sy+r*.25);c.lineTo(sx-r,sy);c.lineTo(sx-r*.25,sy-r*.25);c.closePath();c.fill()}
    c.strokeStyle='rgba(247,252,254,.68)';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.ellipse(cx,y+1,w*(.42+i*.08),3.5+i*2.5,0,PI*.06,PI*.94);c.stroke()}
  }
  function hull(c,cx,y,w,h,t){
    const hg=c.createRadialGradient(cx,y+h*.24,12,cx,y+h*.24,w*.95);hg.addColorStop(0,'rgba(96,180,210,.22)');hg.addColorStop(.55,'rgba(60,140,175,.1)');hg.addColorStop(1,'rgba(40,110,150,0)');c.fillStyle=hg;c.fillRect(cx-w*.82,y-10,w*1.64,h+46);
    c.save();pl(c,hp(cx,y,w,h,HLP),'#000',0,1);c.clip();
    const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(198,233,243,.95)');g.addColorStop(.15,'rgba(143,205,223,.9)');g.addColorStop(.4,'rgba(74,141,168,.9)');g.addColorStop(.72,'rgba(29,86,114,.92)');g.addColorStop(1,'rgba(10,48,70,.95)');c.fillStyle=g;c.fillRect(cx-w,y,w*2,h+8);
    pl(c,hp(cx,y,w,h,[[.5,0],[.68,.07],[.82,.15],[.86,.26],[.78,.38],[.7,.5],[.56,.62],[.48,.75],[.28,.5],[.3,.24],[.36,.08]]),'rgba(236,250,255,.26)',0,1);
    pl(c,hp(cx,y,w,h,[[-.5,0],[-.66,.06],[-.8,.14],[-.86,.24],[-.78,.34],[-.72,.46],[-.58,.56],[-.5,.68],[-.36,.79],[-.24,.9],[-.1,.6],[-.18,.26],[-.32,.08]]),'rgba(4,32,48,.34)',0,1);
    pl(c,hp(cx,y,w,h,[[-.1,.04],[.34,.08],[.3,.56],[.1,1],[-.12,.55],[-.18,.2]]),'rgba(190,232,244,.2)',0,1);
    const kg=c.createLinearGradient(0,y+h*.56,0,y+h);kg.addColorStop(0,'rgba(4,24,38,0)');kg.addColorStop(1,'rgba(4,24,38,.55)');c.fillStyle=kg;c.fillRect(cx-w,y+h*.54,w*2,h*.5);
    for(let i=0;i<6;i++){c.strokeStyle='rgba(210,240,250,'+(.16-i*.014)+')';c.lineWidth=1.1;c.beginPath();for(let q=0;q<=18;q++){const u=q/18,xx=cx+(u*2-1)*w*(.8-i*.14),yy=y+h*(.12+i*.14)+S(u*8+i*1.7+t*.35)*3.2;q?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
    for(let i=0;i<3;i++){const q=hp(cx,y,w,h,[[-.3+i*.22,.12+i*.06],[-.2+i*.22,.32],[-.28+i*.22,.5],[-.16+i*.22,.72+i*.05],[-.22+i*.22,.86+i*.04]]);pg(c,q.map(v=>[v[0]+1.4,v[1]+1.6]),'rgba(4,26,40,.4)',2);pg(c,q,'rgba(235,250,255,.42)',1.25)}
    for(let i=0;i<8;i++){const bx=cx+(((i*53)%100)/100-.5)*w*.9,by=y+h*(.12+((i*31)%70)/100*.72),br=2+(i*17%5);c.strokeStyle='rgba(240,252,255,.4)';c.lineWidth=1.2;c.beginPath();c.arc(bx,by,br,0,TAU);c.stroke()}
    c.restore();
    pl(c,hp(cx,y,w,h,HLP),'rgba(10,46,66,.72)',2);
    pg(c,hp(cx,y,w,h,[[.5,0],[.68,.07],[.82,.15],[.86,.26],[.78,.38],[.7,.5],[.56,.62],[.48,.75]]),'rgba(223,246,255,.62)',3);
    pg(c,hp(cx,y,w,h,[[.5,0],[.68,.07],[.82,.15]]),'rgba(255,212,180,.55)',2);
    pg(c,hp(cx,y,w,h,[[-.5,0],[-.66,.06],[-.8,.14],[-.86,.24],[-.78,.34]]),'rgba(223,246,255,.28)',1.6);
    for(let i=0;i<6;i++){const bx=cx+(i%2?1:-1)*w*(.24+(i%3)*.14)+S(t*.7+i)*6,by=y+h*(.32+(i*13%60)/100)+C(t*.5+i*1.3)*8;c.strokeStyle='rgba(223,247,255,.38)';c.lineWidth=1.2;c.beginPath();c.arc(bx,by,2.4+i%3,0,TAU);c.stroke()}
  }
  function gull(c,x,y,t,n){c.save();c.strokeStyle='rgba(17,66,88,.55)';c.lineWidth=2;c.lineCap='round';for(let i=0;i<n;i++){const gx=x+i*46+S(t*.3+i)*10,gy=y+(i%2)*16+S(t*.5+i*2)*3;c.beginPath();c.moveTo(gx-11,gy-3);c.quadraticCurveTo(gx-4,gy-8,gx,gy);c.quadraticCurveTo(gx+4,gy-8,gx+11,gy-3);c.stroke()}c.restore()}
  function ship(c,x,y,t){
    const b=S(t*.8)*1.5;c.save();c.translate(x+S(t*.2)*3,y+b);
    ell(c,0,14,40,6,'rgba(6,34,50,.28)');pl(c,[[-34,-2],[30,-2],[38,3],[26,8],[-28,8]],'#0b3a53',0,1);
    c.fillStyle='#dff1f7';c.fillRect(-18,-13,26,11);c.fillRect(-8,-22,14,9);c.fillStyle='#ff7a45';c.fillRect(2,-25,5,12);c.fillStyle='rgba(247,252,254,.55)';c.fillRect(-44,6,26,1.6);c.restore();
  }
  function fish(c,x,y,t){
    for(let i=0;i<6;i++){const fx=x+i*34+S(t*.55+i*1.3)*16,fy=y+(i%3)*16+S(t*.8+i)*7,d=S(t*.3+i)>0?1:-1,s=9+(i%3)*2;
      c.save();c.translate(fx,fy);c.scale(d,1);c.globalAlpha=.55+(i%3)*.12;c.fillStyle=P.cy;c.beginPath();c.ellipse(0,0,s,s*.42,-.15,0,TAU);c.fill();pl(c,[[-s*.9,0],[-s*1.6,-s*.5],[-s*1.55,s*.48]],P.cy,0,1);c.fillStyle='rgba(5,34,50,.75)';c.beginPath();c.arc(s*.5,-s*.06,1.3,0,TAU);c.fill();c.restore()}
  }
  const c1=[];
  c1[0]=function(c,t){
    sky(c,317,t,{x:1112,y:80,r:30,gr:200});
    pl(c,[[392,317],[438,279],[476,300],[505,282],[552,317]],'rgba(150,200,218,.55)',0,1);
    ell(c,326,320,62,5,'rgba(247,252,254,.7)');ell(c,408,326,34,4,'rgba(247,252,254,.7)');
    sea(c,317,t,{s:[860,1210,-150,6],b:[590,1260,20],n:[560,1270]});
    gull(c,392,126,t,3);ship(c,486,310,t);hull(c,925,317,440,370,t);tip(c,925,317,440,210,t);wl(c,317,t,430,W);fish(c,592,618,t);
    for(let i=0;i<4;i++){c.strokeStyle='rgba(223,247,255,.12)';c.lineWidth=2;c.beginPath();c.ellipse(820+i*40,682+i*9,250-i*24,10,0,PI*1.05,PI*1.95);c.stroke()}
  };
  c1[1]=function(c,t){
    sky(c,576,t,{x:1146,y:86,r:34,gr:230});sea(c,576,t,{s:[660,1240,-90,5],b:[630,1260,12],n:[520,1270]});
    c.save();pl(c,[[498,576],[1280,576],[1280,720],[386,720],[452,656]],'#000',0,1);c.clip();
    const g=c.createLinearGradient(0,576,0,720);g.addColorStop(0,'rgba(150,208,226,.5)');g.addColorStop(.42,'rgba(64,132,160,.34)');g.addColorStop(1,'rgba(10,46,66,.12)');c.fillStyle=g;c.fillRect(380,576,900,144);
    pl(c,[[680,576],[980,576],[1120,640],[1010,720],[640,720],[540,650]],'rgba(4,32,48,.2)',0,1);pl(c,[[720,576],[900,576],[860,680],[780,720],[700,660]],'rgba(223,247,255,.12)',0,1);
    for(let i=0;i<6;i++){c.strokeStyle='rgba(223,247,255,.34)';c.lineWidth=1.2;c.beginPath();c.arc(590+i*96+S(t*.6+i)*6,620+(i*31)%70+C(t*.5+i)*6,2.2+i%3,0,TAU);c.stroke()}
    c.restore();tip(c,900,576,780,486,t);wl(c,576,t,0,W);
    const ld=[[458,322,694,340],[458,412,664,434],[458,502,640,520]];c.save();c.lineCap='round';c.setLineDash([6,6]);
    for(const l of ld){ln(c,l[0],l[1],l[2],l[3],'rgba(255,122,69,.75)',1.8);c.setLineDash([]);cir(c,l[0],l[1],4,P.or);pl(c,[[l[2],l[3]-7],[l[2]+6,l[3]],[l[2],l[3]+7],[l[2]-6,l[3]]],'#f7fcfe',2,1);c.strokeStyle=P.or;c.lineWidth=2;c.stroke();c.setLineDash([6,6])}
    c.restore();gull(c,300,118,t,3);
    const mg=c.createLinearGradient(0,530,0,582);mg.addColorStop(0,'rgba(239,249,253,0)');mg.addColorStop(1,'rgba(239,249,253,.55)');c.fillStyle=mg;c.fillRect(0,530,510,52);
  };
  c1[2]=function(c,t,dt){
    ui.dv+=(ui.d-ui.dv)*mn(1,(dt||.016)*6);if(live.still())ui.dv=ui.d;const d=ui.dv;
    sky(c,374,t,{x:1122,y:62,r:28,gr:190});sea(c,374,t,{s:[560,1080,-40,6],b:[566,1090,12],n:[540,1110]});tip(c,870,374,460,312,t);
    const wp=[[606,374],[1100,374],[1100,420],[1088,470],[1096,530],[1084,590],[1094,650],[1100,716],[556,716],[548,660],[536,600],[546,540],[534,480],[542,430],[548,396],[578,380]];
    c.save();pl(c,wp,'#000',0,1);c.clip();
    const wg=c.createLinearGradient(0,374,0,716);wg.addColorStop(0,'rgba(168,220,236,.55)');wg.addColorStop(.28,'rgba(92,160,186,.34)');wg.addColorStop(.62,'rgba(30,96,124,.3)');wg.addColorStop(1,'rgba(8,42,62,.34)');c.fillStyle=wg;c.fillRect(528,374,580,344);
    pl(c,[[640,374],[820,374],[790,560],[720,716],[600,716],[640,560]],'rgba(255,255,255,.07)',0,1);pl(c,[[860,374],[1100,374],[1096,530],[1040,716],[900,716],[930,540]],'rgba(4,28,44,.2)',0,1);pl(c,[[548,430],[690,452],[640,600],[590,716],[540,716],[548,600]],'rgba(218,244,252,.08)',0,1);
    for(const q of[[[700,392],[722,450],[690,510],[710,570],[672,650],[690,706]],[[920,386],[948,448],[918,506],[940,560],[902,650]],[[1060,420],[1020,480],[1042,540],[1000,620]]]){pg(c,q.map(v=>[v[0]+2,v[1]+2]),'rgba(4,26,40,.34)',2);pg(c,q,'rgba(228,248,255,.3)',1.25)}
    for(let i=0;i<9;i++){c.strokeStyle='rgba(235,251,255,.3)';c.lineWidth=1.1;c.beginPath();c.arc(560+(i*97)%520,390+(i*67)%300,1.8+i%4,0,TAU);c.stroke()}
    c.restore();
    const YS=[417.4,452.5,491.5,530.5,569.5,608.5],DK=[12,30,50,70,90,110];
    for(let k=0;k<6;k++){
      const yk=YS[k],a=mn(1,mx(0,(d-DK[k])/2+.5));
      if(a<.02){ln(c,550,yk,1092,yk,'rgba(190,228,240,.14)',1.2);continue}
      const top=yk-7+S(k*1.7)*2.2,bot=yk+7+C(k*1.3)*2;c.beginPath();c.moveTo(552,top);for(let q=1;q<=8;q++)c.lineTo(552+q*67.5,top+S(q*1.9+k)*2.4);for(let q=8;q>=0;q--)c.lineTo(552+q*67.5,bot+C(q*1.4+k)*2.2);c.closePath();
      const sg=c.createLinearGradient(552,yk,1092,yk);sg.addColorStop(0,'rgba(223,247,254,'+(.1+a*.72)+')');sg.addColorStop(.55,'rgba(158,214,232,'+(.08+a*.5)+')');sg.addColorStop(1,'rgba(126,192,214,'+(.06+a*.3)+')');c.fillStyle=sg;c.fill();
      c.strokeStyle='rgba(255,180,143,'+(.12+a*.72)+')';c.lineWidth=1.4+a*1.2;c.stroke();
      if(a>.25)ln(c,556,yk+12,1088,yk+12,'rgba(255,122,69,'+a*.8+')',2.6);
      for(let q=0;q<3;q++){const bx=600+q*150+((k*37+q*53)%40),by=yk-12-((t*(14+q*5)+q*23+k*41)%26);c.strokeStyle='rgba(255,245,235,'+.5*a+')';c.lineWidth=1.2;c.beginPath();c.arc(bx,by,2+q%2,0,TAU);c.stroke()}
    }
    const py=394+d*1.95;c.save();
    const pgd=c.createLinearGradient(534,py,1078,py);pgd.addColorStop(0,'rgba(255,180,143,0)');pgd.addColorStop(.2,'rgba(255,180,143,.6)');pgd.addColorStop(1,'rgba(255,122,69,.9)');c.strokeStyle=pgd;c.lineWidth=1.8;c.setLineDash([9,7]);c.beginPath();c.moveTo(534,py);c.lineTo(1078,py);c.stroke();c.setLineDash([]);
    const rg=c.createRadialGradient(1082,py,2,1082,py,46);rg.addColorStop(0,'rgba(255,196,160,.6)');rg.addColorStop(1,'rgba(255,150,100,0)');c.fillStyle=rg;c.beginPath();c.arc(1082,py,46,0,TAU);c.fill();
    c.fillStyle=P.or;c.strokeStyle='#ffe6d8';c.lineWidth=2;c.beginPath();c.roundRect(1052,py-9,58,18,9);c.fill();c.stroke();cir(c,1062,py,4.6,'#ffe6d8');pl(c,[[1092,py-5],[1102,py],[1092,py+5]],'#ffe6d8',0,1);
    for(let q=0;q<2;q++){const by=py-16-((t*26+q*17)%44);c.strokeStyle='rgba(255,226,208,.6)';c.lineWidth=1.2;c.beginPath();c.arc(1070+q*8+S(t+q)*3,by,2.4+q%2,0,TAU);c.stroke()}
    c.restore();
    for(let m=0;m<=120;m+=10){const ty=394+m*1.95,mj=m%30===0;ln(c,mj?1184:1190,ty,1200,ty,'rgba(223,241,247,'+(mj?.7:.4)+')',mj?2:1.2)}
    wl(c,374,t,0,W);
  };
  c1[3]=function(c,t){
    sky(c,245,t,{x:150,y:32,r:20,gr:128});sea(c,245,t,{s:[40,790,60,6],b:[30,800,16],n:[20,810]});
    const yb=[228,282,372,480,596,677],pall=[['#a9d2e2','#cfe9f2','#f3fbfd'],['#82bad0','#b3dcea','#e9f6fb'],['#5b9fb9','#8cc4d8','#cfeaf3'],['#3d7f9b','#66a6c0','#addbe9'],['#27647f','#3f86a3','#7cb9ce']];
    const core=[[0,232],[120,223],[330,216],[560,219],[760,227],[820,238],[834,300],[816,362],[830,430],[812,500],[824,566],[806,626],[790,690],[560,694],[300,688],[0,682]];
    c.save();pl(c,core,'#000',0,1);c.clip();
    for(let k=0;k<5;k++){
      const g=c.createLinearGradient(0,0,820,0);g.addColorStop(0,pall[k][0]);g.addColorStop(.5,pall[k][1]);g.addColorStop(1,pall[k][2]);c.fillStyle=g;c.fillRect(0,yb[k]-1,840,yb[k+1]-yb[k]+2);
      const wg=c.createLinearGradient(360,0,830,0);wg.addColorStop(0,'rgba(255,236,214,0)');wg.addColorStop(1,'rgba(255,236,214,.24)');c.fillStyle=wg;c.fillRect(330,yb[k],520,yb[k+1]-yb[k]);
      const dg=c.createLinearGradient(0,yb[k],0,yb[k]+14);dg.addColorStop(0,'rgba(6,34,50,.3)');dg.addColorStop(1,'rgba(6,34,50,0)');c.fillStyle=dg;c.fillRect(0,yb[k],840,14);
      for(let q=0;q<4;q++){const yy=yb[k]+18+q*((yb[k+1]-yb[k]-26)/4);c.strokeStyle=q%2?'rgba(255,255,255,.16)':'rgba(6,36,52,.1)';c.lineWidth=1.2;c.beginPath();for(let x=0;x<=830;x+=26){const y2=yy+S(x*.021+k*1.7+q*1.3+t*.18)*2.6;x?c.lineTo(x,y2):c.moveTo(x,y2)}c.stroke()}
      for(let q=0;q<6;q++){const bx=40+(q*131+k*173)%740,by=yb[k]+18+(q*37+k*53)%mx(18,yb[k+1]-yb[k]-34),br=1.8+(q+k)%4;cir(c,bx,by,br,'rgba(245,253,255,.34)');c.strokeStyle='rgba(20,72,96,.26)';c.lineWidth=.9;c.beginPath();c.arc(bx,by,br,0,TAU);c.stroke()}
      const sx=220+(k*197)%480,sy=yb[k]+8,len=yb[k+1]-yb[k]-14;c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.3;c.beginPath();c.moveTo(sx,sy);for(let r=1;r<=4;r++)c.lineTo(sx+S(r*2.1+k)*22-r*5,sy+len*r/4);c.stroke();
      if(k){c.strokeStyle='rgba(247,252,254,.72)';c.lineWidth=2.4;c.beginPath();for(let x=0;x<=830;x+=22){const yy=yb[k]+S(x*.03+k*2.2)*2.6+S(x*.011+k)*1.6;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke()}
    }
    const lg=c.createLinearGradient(0,0,260,0);lg.addColorStop(0,'rgba(6,36,54,.34)');lg.addColorStop(1,'rgba(6,36,54,0)');c.fillStyle=lg;c.fillRect(0,216,260,480);
    c.restore();pl(c,core,'rgba(6,36,54,.7)',2.2);
    pg(c,[[820,238],[834,300],[816,362],[830,430],[812,500],[824,566],[806,626],[790,690]],'rgba(247,252,254,.62)',3);pg(c,[[820,238],[834,300],[816,362]],'rgba(255,216,186,.6)',2.2);
    c.beginPath();c.moveTo(0,232);c.lineTo(120,223);c.lineTo(330,216);c.lineTo(560,219);c.lineTo(760,227);c.lineTo(820,238);c.lineTo(786,246);c.quadraticCurveTo(520,230,300,236);c.quadraticCurveTo(140,242,0,250);c.closePath();c.fillStyle='rgba(247,252,254,.9)';c.fill();
    wl(c,245,t,0,W);
    const bc=[255,327,426,538,636],rc=[290,364,438,512,586];
    for(let k=0;k<5;k++){ln(c,826,bc[k],838,rc[k],'rgba(255,180,143,.72)',1.6);cir(c,826,bc[k],3.6,P.or);cir(c,838,rc[k],2.4,'rgba(255,226,208,.9)')}
    gull(c,590,112,t,2);
  };
  c1[4]=function(c,t){
    sky(c,187,t,{x:1150,y:44,r:24,gr:150});sea(c,187,t,{b:[4,74,6],n:[8,1272]});wl(c,187,t,0,W);
    const ly=290,xl=96,xr=1204,PC=[230,450,670,890,1100],PY=[524,472,420,361.5,305.6],DD=[32,54,78,98,118];c.save();
    for(let k=0;k<5;k++)ln(c,PC[k],244,PC[k],586,'rgba(223,241,247,.1)',1.2);
    for(let k=1;k<=4;k++){c.setLineDash([7,8]);ln(c,90,ly+k*65,xr,ly+k*65,'rgba(223,241,247,.16)',1.3);c.setLineDash([])}
    c.fillStyle='rgba(223,241,247,.72)';c.font='500 14px Prompt, sans-serif';c.textAlign='right';['20','15','10','5','0'].forEach((s,i)=>c.fillText(s,70,555-i*65));c.fillText('กม.',70,250);c.textAlign='left';
    c.fillStyle='rgba(108,178,202,.2)';c.beginPath();c.roundRect(xl,ly-11,xr-xl,22,11);c.fill();c.strokeStyle='rgba(223,241,247,.34)';c.lineWidth=1.4;c.stroke();
    c.setLineDash([16,12]);c.lineDashOffset=-t*16;ln(c,xl+12,ly,xr-12,ly,'rgba(255,180,143,.85)',2.2);c.setLineDash([]);
    c.fillStyle='rgba(223,241,247,.86)';c.font='600 15px Prompt, sans-serif';c.fillText('เส้นทางเดินเรือ · 20 ลำ/วัน',116,272);
    c.strokeStyle='rgba(223,241,247,.34)';c.lineWidth=2;c.setLineDash([4,9]);c.beginPath();for(let i=0;i<5;i++){if(i)c.lineTo(PC[i],PY[i]);else c.moveTo(PC[i],PY[i])}c.stroke();c.setLineDash([]);
    for(let i=0;i<4;i++){const ax=PC[i]+110,ay=(PY[i]+PY[i+1])/2,an=M.atan2(PY[i+1]-PY[i],PC[i+1]-PC[i]);c.save();c.translate(ax,ay);c.rotate(an);pg(c,[[-6,-4],[1,0],[-6,4]],'rgba(223,241,247,.5)',1.8);c.restore()}
    const sx=760+S(t*.22)*18,sy=ly+S(t*.6)*1.2;c.save();c.translate(sx,sy);
    ell(c,0,12,74,7,'rgba(4,26,40,.3)');pl(c,[[-62,-14],[52,-14],[70,-8],[58,4],[-56,4]],'#dff1f7',0,1);c.fillStyle='#0f6b8a';c.fillRect(-58,-2,114,5);
    const cc=['#ff7a45','#f7fcfe','#7db9cf','#ffb48f','#4f92ab'];
    for(let i=0;i<4;i++){c.fillStyle=cc[i];c.fillRect(-44+i*15,-26,13,12);c.fillStyle='rgba(4,30,46,.3)';c.fillRect(-44+i*15,-26,13,2)}
    c.fillStyle='#f7fcfe';c.fillRect(30,-34,22,20);c.fillRect(35,-41,10,8);c.fillStyle='#ff7a45';c.fillRect(37,-48,6,9);
    c.strokeStyle='rgba(223,247,255,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(-70,6);c.quadraticCurveTo(-92,4,-112,8);c.moveTo(-68,15);c.quadraticCurveTo(-96,13,-122,17);c.stroke();c.restore();
    for(let i=0;i<5;i++){
      const px=PC[i],py=PY[i],th=11+DD[i]*.11,hd=22+DD[i]*.55,ww=34+DD[i]*.17,bo=S(t*.7+i*1.2)*1.3;
      ell(c,px,py+bo+2,ww*.95,5,'rgba(4,26,40,.32)');
      const hg=c.createLinearGradient(0,py,0,py+hd);hg.addColorStop(0,'rgba(176,226,240,.9)');hg.addColorStop(.5,'rgba(72,138,166,.85)');hg.addColorStop(1,'rgba(16,62,86,.82)');
      pl(c,[[px-ww*.5,py],[px-ww*.66,py+hd*.28],[px-ww*.4,py+hd*.62],[px-ww*.1,py+hd*.9],[px+ww*.08,py+hd],[px+ww*.32,py+hd*.82],[px+ww*.56,py+hd*.58],[px+ww*.7,py+hd*.3],[px+ww*.5,py]],hg,0,1);
      pl(c,[[px+ww*.1,py],[px+ww*.5,py],[px+ww*.7,py+hd*.3],[px+ww*.56,py+hd*.58],[px+ww*.26,py+hd*.42]],'rgba(238,251,255,.3)',0,1);
      pg(c,[[px-ww*.5,py],[px-ww*.66,py+hd*.28],[px-ww*.4,py+hd*.62],[px-ww*.1,py+hd*.9],[px+ww*.08,py+hd]],'rgba(10,46,66,.7)',1.5);
      const tg=c.createLinearGradient(px-ww*.5,0,px+ww*.5,0);tg.addColorStop(0,'#79b4cb');tg.addColorStop(.6,'#d5edf4');tg.addColorStop(1,'#fbfeff');
      pl(c,[[px-ww*.52,py+bo],[px-ww*.34,py+bo-th*.5],[px-ww*.1,py+bo-th],[px+ww*.12,py+bo-th*.72],[px+ww*.4,py+bo-th*.36],[px+ww*.52,py+bo]],tg,0,1);
      pg(c,[[px-ww*.1,py+bo-th],[px+ww*.12,py+bo-th*.72],[px+ww*.4,py+bo-th*.36],[px+ww*.52,py+bo]],'rgba(255,226,206,.6)',1.4);
      c.strokeStyle='rgba(247,252,254,.55)';c.lineWidth=1.6;c.beginPath();c.ellipse(px,py+bo,ww*.72,4,0,0,TAU);c.stroke();
      for(let q=0;q<2;q++){c.strokeStyle='rgba(223,247,255,.45)';c.lineWidth=1.1;c.beginPath();c.arc(px+(q?6:-5),py+bo+hd*(.35+q*.34)+S(t*1.3+q+i)*3,2.2+q,0,TAU);c.stroke()}
    }
    const pu=.5+.5*S(t*1.6);c.save();c.strokeStyle='rgba(255,122,69,'+(.55+pu*.35)+')';c.lineWidth=2.6;c.beginPath();c.ellipse(1100,330,44+pu*8,62+pu*8,0,0,TAU);c.stroke();
    c.setLineDash([3,5]);ln(c,1100,ly+12,1100,305,'rgba(255,180,143,.75)',1.6);c.setLineDash([]);pl(c,[[1100,ly-14],[1110,ly-2],[1090,ly-2]],P.or,0,1);c.restore();
    pg(c,[[160,676],[560,664],[900,678],[1180,674]],'rgba(223,247,255,.08)',2);
    c.restore();
  };
  const ND=[[739,200],[1037,314],[775,458],[1065,568]];
  c1[5]=function(c,t,dt){
    ui.lv+=(ui.l-ui.lv)*mn(1,(dt||.016)*5.5);if(live.still())ui.lv=ui.l;const lv=mx(0,mn(3,ui.lv));
    const sg=c.createLinearGradient(0,0,0,58);sg.addColorStop(0,'#f4fbfd');sg.addColorStop(1,'#dceff4');c.fillStyle=sg;c.fillRect(0,0,W,59);
    sea(c,58,t,{s:[640,1140,-30,5],b:[560,1260,20],n:[540,1270]});wl(c,58,t,0,W);
    const wall=[[560,124],[1180,138],[1188,300],[1172,430],[1184,560],[1168,700],[560,700],[548,560],[560,430],[544,300]];
    c.save();pl(c,wall,'#000',0,1);c.clip();
    const wg=c.createLinearGradient(0,124,0,700);wg.addColorStop(0,'rgba(28,88,112,.55)');wg.addColorStop(.5,'rgba(12,52,72,.4)');wg.addColorStop(1,'rgba(4,24,38,.2)');c.fillStyle=wg;c.fillRect(540,120,660,590);
    pl(c,[[560,124],[820,130],[790,420],[700,700],[560,700],[544,300]],'rgba(4,26,40,.28)',0,1);pl(c,[[880,134],[1180,138],[1188,300],[1120,560],[1010,700],[920,700],[960,420]],'rgba(120,190,212,.1)',0,1);
    for(const q of[[[640,160],[670,240],[636,320],[664,400],[634,520]],[[860,380],[900,470],[862,560],[892,660]],[[1080,180],[1040,280],[1060,380],[1020,500]]]){pg(c,q.map(v=>[v[0]+2,v[1]+2]),'rgba(3,20,32,.4)',2.4);pg(c,q,'rgba(150,212,230,.16)',1.4)}
    c.restore();
    c.save();
    for(let i=0;i<4;i++){
      const p=ND[i],aT=1-mn(1,ab(lv-i)),hot=.25+aT*.75;
      const hg=c.createRadialGradient(p[0],p[1],6,p[0],p[1],112);hg.addColorStop(0,'rgba(255,232,204,'+(.06+hot*.2)+')');hg.addColorStop(.5,'rgba(126,206,228,'+(.05+hot*.11)+')');hg.addColorStop(1,'rgba(60,140,170,0)');c.fillStyle=hg;c.beginPath();c.arc(p[0],p[1],112,0,TAU);c.fill();
      for(let q=0;q<6;q++){
        const an=q*1.047+i*.6+S(t*.3+q+i)*.05,r0=36+q%2*6,r1=58+(q*13+i*7)%34,wd=7+q%3*2.2,x0=p[0]+C(an)*r0,y0=p[1]+S(an)*r0*.74,x1=p[0]+C(an)*r1,y1=p[1]+S(an)*r1*.74,nx=-S(an)*wd,ny=C(an)*wd*.74;
        pl(c,[[x0-nx,y0-ny],[x1,y1],[x0+nx,y0+ny]],'rgba('+(120+q*20)+','+(190+q*5)+','+(214+q*3)+','+(.26+hot*.5)+')',1.2,1);
      }
      for(let q=0;q<2;q++){const bx=p[0]+S(t*.6+q*1.7+i)*22+(q?44:-44),by=p[1]-22-((t*16+q*19)%40);c.strokeStyle='rgba(223,247,255,'+(.25+aT*.35)+')';c.lineWidth=1.2;c.beginPath();c.arc(bx,by,2+q,0,TAU);c.stroke()}
    }
    const i0=M.floor(lv),i1=mn(3,i0+1),f=lv-i0,tx=ND[i0][0]+(ND[i1][0]-ND[i0][0])*f,ty=ND[i0][1]+(ND[i1][1]-ND[i0][1])*f,lx=1094,ly=116,dx=tx-lx,dy=ty-ly,dl=hy(dx,dy)||1,ux=dx/dl,uy=dy/dl,px=-uy,py=ux;
    c.globalCompositeOperation='lighter';
    const bg=c.createLinearGradient(lx,ly,tx,ty);bg.addColorStop(0,'rgba(255,236,208,.28)');bg.addColorStop(.65,'rgba(255,214,170,.11)');bg.addColorStop(1,'rgba(255,206,160,.03)');
    pl(c,[[lx+px*11,ly+py*11],[tx+px*108,ty+py*108],[tx-px*108,ty-py*108],[lx-px*11,ly-py*11]],bg,0,1);
    const b2=c.createLinearGradient(lx,ly,tx,ty);b2.addColorStop(0,'rgba(255,246,226,.3)');b2.addColorStop(1,'rgba(255,220,180,.04)');
    pl(c,[[lx+px*5,ly+py*5],[tx+px*54,ty+py*54],[tx-px*54,ty-py*54],[lx-px*5,ly-py*5]],b2,0,1);
    c.strokeStyle='rgba(255,226,196,.2)';c.lineWidth=1.4;c.beginPath();c.moveTo(lx+px*11,ly+py*11);c.lineTo(tx+px*108,ty+py*108);c.moveTo(lx-px*11,ly-py*11);c.lineTo(tx-px*108,ty-py*108);c.stroke();
    c.globalCompositeOperation='source-over';
    c.strokeStyle='rgba(166,214,230,.55)';c.lineWidth=2.6;c.beginPath();c.moveTo(1168,58);c.bezierCurveTo(1146,76,1176,92,1160,108);c.stroke();
    c.save();c.translate(1158,114);c.rotate(mx(-.5,mn(.35,M.atan2(dy,dx)+.5)));
    const hg2=c.createLinearGradient(0,-22,0,22);hg2.addColorStop(0,'#2a7d99');hg2.addColorStop(.5,'#0f4d66');hg2.addColorStop(1,'#083246');
    c.fillStyle=hg2;c.beginPath();c.roundRect(-54,-22,88,44,12);c.fill();c.strokeStyle='rgba(200,236,246,.65)';c.lineWidth=2;c.stroke();
    c.fillStyle='#f7fcfe';c.fillRect(-34,-17,46,4);
    cir(c,-56,0,15,'rgba(255,122,69,.95)');cir(c,-56,0,8,'#fff1e4');
    c.strokeStyle='rgba(200,236,246,.6)';c.lineWidth=3;c.beginPath();c.arc(2,-26,12,PI*1.05,PI*1.9);c.stroke();
    c.restore();
    pl(c,[[0,720],[0,664],[96,648],[210,676],[258,720]],'rgba(3,18,28,.55)',0,1);
    c.restore();
  };
  c1[6]=function(c,t){
    sky(c,130,t,{x:1148,y:26,r:20,gr:128});sea(c,130,t,{s:[780,1268,-40,6],b:[590,1270,18],n:[580,1270]});wl(c,130,t,0,W);
    ell(c,560,131,46,5,'rgba(223,247,254,.2)');ell(c,628,134,26,4,'rgba(223,247,254,.2)');
    const main=[[980,18],[1040,44],[1096,74],[1132,102],[1168,124],[1204,130],[1226,170],[1256,220],[1270,272],[1248,330],[1252,400],[1226,462],[1200,528],[1172,584],[1112,626],[1060,654],[1004,688],[956,666],[912,640],[886,604],[850,560],[826,512],[812,462],[798,412],[808,360],[786,316],[800,264],[826,218],[846,172],[864,130],[900,108],[936,82],[958,48]];
    const hg=c.createRadialGradient(1040,380,20,1040,380,430);hg.addColorStop(0,'rgba(255,176,126,.16)');hg.addColorStop(.5,'rgba(96,176,204,.12)');hg.addColorStop(1,'rgba(40,110,150,0)');c.fillStyle=hg;c.fillRect(500,0,780,720);
    c.save();pl(c,main,'#000',0,1);c.clip();
    const mg=c.createLinearGradient(0,18,0,690);mg.addColorStop(0,'#e6f6fb');mg.addColorStop(.18,'#a7d6e5');mg.addColorStop(.45,'#5b9db8');mg.addColorStop(.75,'#235f7c');mg.addColorStop(1,'#0e3d57');c.fillStyle=mg;c.fillRect(760,10,540,690);
    pl(c,[[1080,60],[1240,190],[1260,320],[1180,610],[1040,654],[1080,380],[1010,150]],'rgba(240,252,255,.24)',0,1);
    pl(c,[[980,18],[1010,150],[930,420],[860,600],[786,316],[864,130]],'rgba(4,28,44,.26)',0,1);
    pl(c,[[1010,150],[1100,200],[1080,380],[1040,654],[930,420]],'rgba(238,251,255,.14)',0,1);
    pl(c,[[800,470],[940,500],[1000,690],[860,640],[810,560]],'rgba(4,24,38,.32)',0,1);
    const fg=c.createLinearGradient(790,380,930,420);fg.addColorStop(0,'rgba(255,170,118,.4)');fg.addColorStop(1,'rgba(255,170,118,0)');pl(c,[[786,316],[830,330],[852,440],[840,580],[790,520],[798,412]],fg,0,1);
    for(let i=0;i<6;i++){const yy=180+i*84+S(i*1.7)*6;c.strokeStyle='rgba(240,252,255,'+(.13-i*.01)+')';c.lineWidth=1.2;c.beginPath();for(let x=800;x<=1260;x+=22){const y2=yy+S(x*.021+i*1.4+t*.25)*5;x===800?c.moveTo(x,y2):c.lineTo(x,y2)}c.stroke()}
    for(const q of[[[1030,90],[1004,170],[1038,240],[1006,330],[1034,410],[1000,510]],[[1160,200],[1128,280],[1150,360],[1110,450]],[[1070,430],[1104,500],[1078,580]]]){pg(c,q.map(v=>[v[0]+2,v[1]+2]),'rgba(4,24,38,.36)',2.2);pg(c,q,'rgba(240,252,255,.36)',1.3)}
    for(let i=0;i<10;i++){c.strokeStyle='rgba(238,251,255,.3)';c.lineWidth=1.1;c.beginPath();c.arc(880+(i*79)%340,190+(i*53)%440,2+i%3,0,TAU);c.stroke()}
    c.restore();
    pl(c,main,'rgba(6,32,48,.72)',2.2);
    pg(c,[[1204,130],[1226,170],[1256,220],[1270,272],[1248,330],[1252,400],[1226,462],[1200,528],[1172,584]],'rgba(223,246,255,.55)',3);
    pg(c,[[980,18],[1040,44],[1096,74],[1132,102],[1168,124],[1204,130]],'rgba(255,232,210,.7)',2.6);
    const fr=[[786,316],[798,412],[812,462],[826,512],[850,560],[886,604],[912,640]];
    pg(c,fr,'rgba(255,150,96,.22)',18);pg(c,fr,'rgba(255,196,160,.85)',3.4);
    const chunk=[[724,300],[764,322],[788,356],[790,424],[774,472],[762,540],[752,594],[724,628],[690,646],[648,632],[618,610],[606,566],[612,508],[630,454],[642,404],[660,360],[688,322]];
    c.save();pl(c,chunk,'#000',0,1);c.clip();
    const cg=c.createLinearGradient(606,0,790,0);cg.addColorStop(0,'#2f7794');cg.addColorStop(.45,'#7db9d0');cg.addColorStop(.8,'#d5eef6');cg.addColorStop(1,'#ffe0c8');c.fillStyle=cg;c.fillRect(596,292,204,364);
    pl(c,[[724,300],[788,356],[790,424],[774,472],[762,540],[752,594],[724,628],[706,540],[712,440],[700,360]],'rgba(255,188,142,.38)',0,1);
    pl(c,[[606,566],[660,500],[706,560],[690,646],[648,632],[618,610]],'rgba(4,24,38,.34)',0,1);
    pl(c,[[660,360],[700,360],[712,440],[700,540],[654,618],[642,500]],'rgba(240,252,255,.16)',0,1);
    c.strokeStyle='rgba(247,252,254,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(700,360);c.lineTo(716,430);c.lineTo(694,500);c.lineTo(710,578);c.stroke();
    for(let q=0;q<4;q++){c.strokeStyle='rgba(255,245,235,.4)';c.lineWidth=1.1;c.beginPath();c.arc(650+q*26,470+(q*37)%110,2+q%2,0,TAU);c.stroke()}
    c.restore();
    pl(c,chunk,'rgba(6,32,48,.78)',2.2);
    pg(c,[[724,300],[764,322],[788,356],[790,424],[774,472],[762,540],[752,594]],'rgba(255,214,186,.8)',2.6);
    pg(c,[[606,566],[612,508],[630,454],[642,404],[660,360],[688,322]],'rgba(207,238,248,.6)',2);
    const crack=[[852,152],[830,214],[806,276],[800,336],[790,400],[780,470],[770,534],[756,600],[742,656]];
    c.save();c.lineCap='round';pg(c,crack,'rgba(255,132,78,.16)',22);pg(c,crack,'rgba(255,168,116,.34)',11);pg(c,crack,'rgba(255,226,206,.86)',3);
    for(let i=0;i<12;i++){const yy=200+((i*47+t*.4)%430),xx=800-(yy-200)*.16+S(t*.7+i*1.3)*20+(i%5-2)*7,ss=3+(i*7)%8;c.save();c.translate(xx,yy);c.rotate(i*1.1+t*.18);pl(c,[[-ss,0],[ss*.5,-ss*.6],[ss,ss*.5]],'rgba(247,252,254,.72)',0,1);c.restore()}
    for(let i=0;i<7;i++){const yy=200+((t*32+i*47)%440);c.strokeStyle='rgba(255,230,212,.55)';c.lineWidth=1.2;c.beginPath();c.arc(806-(yy-200)*.16+S(t*.8+i)*10,yy,2+i%3,0,TAU);c.stroke()}
    c.restore();
    c.strokeStyle='rgba(247,252,254,.5)';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.ellipse(1030,131+i*4,190+i*20,5+i*4,0,PI*.08,PI*.92);c.stroke()}
  };
  c1[7]=function(c,t){
    sky(c,418,t,{x:338,y:376,r:34,gr:240});
    const wg=c.createLinearGradient(0,300,0,420);wg.addColorStop(0,'rgba(255,236,216,0)');wg.addColorStop(.78,'rgba(255,232,210,.4)');wg.addColorStop(1,'rgba(255,235,218,.2)');c.fillStyle=wg;c.fillRect(0,300,W,120);
    c.fillStyle='rgba(164,204,219,.6)';c.beginPath();c.moveTo(0,418);c.lineTo(0,388);c.quadraticCurveTo(70,378,128,394);c.quadraticCurveTo(206,374,286,404);c.quadraticCurveTo(338,398,384,418);c.closePath();c.fill();
    pl(c,[[836,418],[856,394],[872,402],[892,418]],'rgba(196,226,238,.85)',0,1);pl(c,[[894,418],[906,404],[918,418]],'rgba(213,236,244,.75)',0,1);pl(c,[[1122,418],[1138,400],[1154,408],[1168,418]],'rgba(196,226,238,.7)',0,1);
    sea(c,418,t,{b:[8,70,4],n:[10,1270]});wl(c,418,t,0,W);
    for(let i=0;i<9;i++){const yy=430+i*7.4,ww=76-i*6.2+S(t*.6+i)*5,xx=338+S(t*.4+i*1.2)*5;ln(c,xx-ww*.5,yy,xx+ww*.5,yy,'rgba(255,230,200,'+(.34-i*.028)+')',2.4)}
    hull(c,1062,418,118,78,t);tip(c,1062,418,118,46,t,{g:0});
    c.strokeStyle='rgba(223,247,255,.26)';c.lineWidth=1.6;for(let i=0;i<4;i++){c.beginPath();c.ellipse(1062,464+i*16+S(t*.6+i)*2,80+i*16,5+i*2,0,PI*.08,PI*.92);c.stroke()}
    const by=410+S(t*.9)*2.2;
    cir(c,944,by,28,'rgba(255,122,69,.25)');c.fillStyle=P.or;c.beginPath();c.roundRect(938,by-12,13,20,6);c.fill();c.fillStyle='#f7fcfe';c.fillRect(941,by-6,7,4);
    c.strokeStyle=P.o2;c.lineWidth=2;c.beginPath();c.moveTo(944,by+8);c.lineTo(940,by+22);c.moveTo(944,by+8);c.lineTo(948,by+22);c.stroke();
    for(let i=0;i<16;i++){const gx=90+(i*271)%1120+S(t*.28+i*1.3)*12,gy=446+(i*61)%230,a=.1+.12*(.5+.5*S(t*.5+i*.9));ln(c,gx-26,gy,gx+26,gy,'rgba(223,247,255,'+a+')',1.8)}
    gull(c,1180,148,t,3);
    c.fillStyle='rgba(255,244,232,.35)';c.fillRect(0,407,W,8);
  };
  live.canvas('.ib-cv',function(c,w,h,t,p,dt){if(!w||!h)return;const n=Number(c.canvas.dataset.scene);c.save();c.scale(w/W,h/H);if(n===3||n===6)c1[n-1](c,t,dt);else if(c1[n-1])c1[n-1](c,t);c.restore();},{rest:6});
  const cv3=document.querySelector('.ib-cv[data-scene="3"]'),cv6=document.querySelector('.ib-cv[data-scene="6"]');
  const knob=$('ibKnob'),LAY=[[12,9],[30,7],[50,11],[70,14],[90,9],[110,8]],lays=[...document.querySelectorAll('.g3 .lay')];
  function showDepth(d){
    let hd=0,fd=0;lays.forEach((r,k)=>{const on=d>=LAY[k][0];r.querySelector('.amt').textContent=on?'+'+LAY[k][1]:'—';if(on){hd+=LAY[k][1];fd++}r.classList.toggle('on',on)});
    $('ibDep').textContent=d;$('ibTot').textContent=42+hd;$('ibNote').textContent='เห็น 42 · ซ่อน '+hd+' · เจอ '+fd+'/6 ชั้น';return 42+hd;
  }
  if(knob)live.drag(knob,{label:'ความลึกของต้นทุนที่ซ่อนอยู่',min:0,max:120,step:1,value:90,axis:'y',text:v=>'ความลึก '+(120-v)+' เมตร',input:(v,quiet)=>{
    const d=120-v;ui.d=d;knob.style.setProperty('--y',(d/120*234)+'px');const tt=showDepth(d);
    if(!quiet)live.say('ความลึก '+d+' เมตร ต้นทุนรวม '+tt+' ล้านบาท');if(cv3&&cv3.redraw)cv3.redraw();
  }});
  showDepth(30);
  const FINDS=[['01','ข้อมูลชุดเดียวกันถูกเก็บซ้ำ','ข้อมูลลูกค้าชุดเดียวกันถูกเก็บไว้สามที่ ทุกครั้งที่ย้ายต้องตรวจใหม่หมด'],['02','สคริปต์เก่าที่ไม่มีคนดูแล','มีสคริปต์เก่าอีก 14 ตัวที่ไม่มีใครกล้าปิด ถ้าดับเมื่อไรงานประจำวันหยุดทันที'],['03','ทีมหลักถูกดึงไปประคอง','หนึ่งในสามของทีมใช้เวลาเกือบครึ่งสัปดาห์ไปกับปัญหาเฉพาะหน้าแทนงานหลัก'],['04','หนี้เทคนิคที่ยกไปทั้งก้อน','ทุกปีที่เลื่อนการรื้อออกไป หนี้เทคนิคโตขึ้นราว 12 เปอร์เซ็นต์']];
  const fEl=$('ibFinds');
  if(fEl)live.pick(fEl,(i)=>{
    const f=FINDS[i]||FINDS[0];$('ibIx').textContent=f[0];$('ibH').textContent=f[1];$('ibP').textContent=f[2];
    ui.l=i;if(live.still())ui.lv=i;if(cv6&&cv6.redraw)cv6.redraw();live.say('สิ่งที่พบ '+f[0]+' '+f[1]);
  },0);
}
`),
};