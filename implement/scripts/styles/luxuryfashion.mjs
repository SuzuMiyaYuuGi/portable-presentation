// Luxury Fashion: a black runway. One vertical strip of light, a void in the middle,
// two words in the corners, and one object at a time: drape, gown, swatches, a stitched label.
import { shellCss, slide } from "./_shell.mjs";
const id = "luxuryfashion", S = `[data-style="${id}"]`;
const K = "#0b0b0b", I = "#f8f4eb", M = "#c9bfae", G = "#d4af37", H = "#2a2621";
const N = 8;
const r = (v) => Math.round(v);
const s = (n, section, body, cls = "") => slide({ cls: "lf " + cls, brand: "MAISON LUMEN <i>· ตัวอย่าง</i>", section, kicker: "AW 2570", foot: "คอลเลกชันแสงเทียน · ข้อมูลสมมติ", n, total: N }, (cls.includes("nos") ? "" : `<i class="lf-strip" aria-hidden="true"></i>`) + body, n === 1);

// cover drape: gathered at the top, falling into soft folds
const drape = (() => {
  const xs = Array.from({ length: 19 }, (_, i) => -40 + i * 76), edge = (x0, k) => {
    const top = 640 + (x0 - 640) * 0.42;
    return [[top, 0], [top + (x0 - top) * 0.4 + 18 * Math.sin(k), 220], [x0 + 22 * Math.sin(k * 1.7), 470], [x0, 720]];
  };
  let o = "";
  for (let i = 0; i < 18; i++) {
    const a = edge(xs[i], i), b = edge(xs[i + 1], i + 1);
    o += `<path d="M${r(a[0][0])} 0C${r(a[1][0])} 220 ${r(a[2][0])} 470 ${r(a[3][0])} 720H${r(b[3][0])}C${r(b[2][0])} 470 ${r(b[1][0])} 220 ${r(b[0][0])} 0Z" fill="url(#lfF${i % 3})"/>`;
  }
  const g = (j, hi) => `<linearGradient id="lfF${j}" x1="0" x2="1"><stop offset="0" stop-color="#0c0b0a"/><stop offset=".55" stop-color="${hi}"/><stop offset="1" stop-color="#0c0b0a"/></linearGradient>`;
  return `<defs>${g(0, "#5a4a33")}${g(1, "#2e271f")}${g(2, "#8a7550")}<linearGradient id="lfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}"/></linearGradient></defs><rect width="1280" height="720" fill="${K}"/>${o}<rect y="380" width="1280" height="340" fill="url(#lfB)"/>`;
})();

// LOOK 01 as a hairline drawing: halter gown with a floating cape
const gown = `<g fill="none" stroke="${I}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M582 92L640 176L698 92"/><path d="M582 92C570 92 562 96 560 100C566 140 568 170 566 204L592 302M698 92C710 92 718 96 720 100C714 140 712 170 714 204L688 302"/>
<path d="M592 302C620 310 660 310 688 302"/><path d="M592 302C560 420 510 530 466 622C560 646 720 646 814 622C770 530 720 420 688 302"/>
<path d="M560 100C500 200 456 400 440 596C470 606 490 604 506 598M720 100C780 200 824 400 840 596C810 606 790 604 774 598" stroke="${M}" stroke-dasharray="1 0"/>
<path d="M612 196L616 300M668 196L664 300" stroke-width="1"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${612 + i * 11} 310C${600 + i * 14} 420 ${560 + i * 30} 520 ${520 + i * 46} 634" stroke-width="1" stroke-opacity=".55"/>`).join("")}</g>
<g fill="${G}">${Array.from({ length: 13 }, (_, i) => { const t = i / 12, x = i < 7 ? 582 + (t * 2) * 58 : 640 + (t * 2 - 1) * 58, y = i < 7 ? 92 + t * 2 * 84 : 176 - (t * 2 - 1) * 84; return `<circle cx="${r(x)}" cy="${r(y)}" r="2.6"/>`; }).join("")}</g>`;
const notes = [["คอวีลึก 18 ซม.", "ปักลูกปัดแก้วมือ 1,200 เม็ด", 60, 104, "M330 140H560L620 150"], ["เอวยกสูง", "เย็บซ่อนตะเข็บด้วยมือทั้งแนว", 60, 316, "M330 352H596"], ["เคปผ้าแก้วชั้นเดียว", "ลอยจากไหล่ ยาวถึงน่อง", 950, 210, "M950 246H800L752 260"], ["ชายไหมเฟลกว้าง 3.2 เมตร", "พับขอบสามทบ ไม่ใช้จักร", 950, 520, "M950 556H830L790 600"]];

// triptych silhouettes, widths 1:2:1
const fig = {
  coat: "M-26 0L-70 16Q-92 24 -96 60L-112 300H-92L-84 120L-80 410H80L84 120L92 300H112L96 60Q92 24 70 16L26 0L0 70Z",
  gown: "M-28 0L-60 14L-50 120L-36 200C-90 300 -150 400 -176 446H176C150 400 90 300 36 200L50 120L60 14L28 0L0 70Z",
  suit: "M-26 0L-70 14Q-90 22 -94 56L-106 260H-88L-80 110L-82 200H-70L-60 420H-12L0 214L12 420H60L70 200H82L80 110L88 260H106L94 56Q90 22 70 14L26 0L0 60Z",
};
let pn = 0;
const panel = (w, d, label, sc) => (pn++, `<svg viewBox="0 0 ${w} 520" aria-hidden="true"><defs><radialGradient id="lfS${pn}" cx=".5" cy=".15" r=".9"><stop offset="0" stop-color="#3b352c"/><stop offset="1" stop-color="${K}"/></radialGradient></defs><rect width="${w}" height="520" fill="url(#lfS${pn})"/><ellipse cx="${w / 2}" cy="${sc > 1 ? 500 : 486}" rx="${w * 0.34}" ry="10" fill="#000" opacity=".7"/><path transform="translate(${w / 2} 40) scale(${sc})" d="${d}" fill="#e9e1d1" fill-opacity=".9"/><path transform="translate(${w / 2} 40) scale(${sc})" d="${d}" fill="none" stroke="${G}" stroke-width="${1.2 / sc}"/></svg>${label}`);

// swatch wall: five real weaves
const swatches = [
  ["SILK FAILLE", "ไหมเฟล", "ไหม 100% · 3,800 บาท/เมตร", `<pattern id="lw0" width="8" height="5" patternUnits="userSpaceOnUse"><rect width="8" height="5" fill="#d9ccb0"/><path d="M0 4.5H8" stroke="#b7a684" stroke-width="1.2"/></pattern>`],
  ["WOOL BOUCLÉ", "ขนแกะบูเคล", "ขนแกะ 82% · 2,900 บาท/เมตร", `<pattern id="lw1" width="14" height="12" patternUnits="userSpaceOnUse"><rect width="14" height="12" fill="#3a3630"/><circle cx="4" cy="4" r="3.2" fill="none" stroke="#bdb3a1" stroke-width="1.4"/><circle cx="11" cy="10" r="3" fill="none" stroke="#8e8473" stroke-width="1.4"/></pattern>`],
  ["HERRINGBONE", "ลายก้างปลา", "ทวีดขนแกะ · 2,400 บาท/เมตร", `<pattern id="lw2" width="20" height="16" patternUnits="userSpaceOnUse"><rect width="20" height="16" fill="#5b5346"/><path d="M0 0L10 8L0 16M10 0L20 8L10 16" fill="none" stroke="#a99c84" stroke-width="2.4"/></pattern>`],
  ["SILK VELVET", "กำมะหยี่ไหม", "ไหมผสมเรยอน · 5,200 บาท/เมตร", `<linearGradient id="lw3" x1="0" x2="1" y1="0" y2=".3"><stop offset="0" stop-color="#2b0a12"/><stop offset=".45" stop-color="#7a2336"/><stop offset=".6" stop-color="#4a1220"/><stop offset="1" stop-color="#1a060b"/></linearGradient>`],
  ["CHANTILLY LACE", "ลูกไม้ชองตียี", "ฝ้ายไหม · 7,600 บาท/เมตร", `<pattern id="lw4" width="24" height="21" patternUnits="userSpaceOnUse"><rect width="24" height="21" fill="#111"/><path d="M6 0L18 0L24 10.5L18 21H6L0 10.5Z" fill="none" stroke="#cfc4b0" stroke-width=".8"/><circle cx="12" cy="10.5" r="3" fill="none" stroke="#e8dfcf" stroke-width="1.2"/></pattern>`],
];

// atelier hours for LOOK 01: 950 hours along one thread
const stages = [["แพทเทิร์น", 120], ["ตัดผ้า", 60], ["ปักมือ", 640], ["ลองชุด", 40], ["เก็บงาน", 90]];
const TOT = stages.reduce((a, b) => a + b[1], 0), X0 = 100, TW = 1080, TY = 330;
console.assert(TOT === 950, "atelier hours must total 950");
let acc = 0;
const segs = stages.map(([n, h], i) => {
  const x = X0 + (acc / TOT) * TW, w = (h / TOT) * TW; acc += h;
  return { n, h, x, w, i };
});
const stitch = segs.map(({ x, w, i }) => {
  let o = "";
  if (i === 2) for (let k = x + 4; k < x + w - 4; k += 7) o += `M${r(k)} ${TY - 14}L${r(k + 5)} ${TY + 14}`;
  else if (i === 0 || i === 4) for (let k = x + 6; k < x + w - 10; k += 18) o += `M${r(k)} ${TY}H${r(k + 10)}`;
  else for (let k = x + 6; k < x + w - 8; k += 14) o += `M${r(k)} ${TY - 7}L${r(k + 8)} ${TY + 7}M${r(k + 8)} ${TY - 7}L${r(k)} ${TY + 7}`;
  return `<path d="${o}" stroke="${i === 2 ? G : I}" stroke-width="${i === 2 ? 1.4 : 2}"/><circle cx="${r(x)}" cy="${TY}" r="4" fill="${G}"/>`;
}).join("");
const segLabels = segs.map(({ n, h, x, w, i }) => {
  const up = i % 2 === 1, cx = x + w / 2;
  return `<div class="lf-sg${up ? " up" : ""}" style="left:${r(cx - 90)}px;top:${up ? TY - 130 : TY + 44}px"><b>${h}</b><span>ชั่วโมง · ${n}</span></div>`;
}).join("");

const fittings = [["จ. 1 มี.ค.", "10:00", "คุณ ป.", "LOOK 01 · ลองครั้งที่ 3"], ["อ. 2 มี.ค.", "14:30", "คุณ ว.", "LOOK 12 · แก้ไหล่ซ้าย"], ["พ. 3 มี.ค.", "11:00", "คุณ ณ.", "LOOK 07 · โค้ตขนแกะ"], ["ศ. 5 มี.ค.", "16:00", "คุณ ศ.", "LOOK 21 · ชุดสูทคู่"], ["จ. 8 มี.ค.", "10:30", "คุณ ป.", "LOOK 01 · ลองครั้งที่ 4"], ["พ. 10 มี.ค.", "13:00", "คุณ อ.", "LOOK 30 · ลูกไม้ทั้งตัว"], ["ศ. 12 มี.ค.", "15:00", "คุณ ว.", "LOOK 12 · ลองครั้งสุดท้าย"], ["จ. 15 มี.ค.", "09:00", "นางแบบ 38 คน", "ลองชุดพร้อมรองเท้า"], ["อ. 16 มี.ค.", "19:00", "ทีมโชว์", "ซ้อมเดินจริงตามลำดับ"]];

export default {
  id, name: "Luxury Fashion", category: "lifestyle", register: "luxury", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Pridi:wght@300;400;500&display=swap",
  icons: [["coat-hanger", "light"]],
  routing: {
    useWhen: "เปิดคอลเลกชันแฟชั่น ห้องเสื้อ แบรนด์หรู ลุคบุ๊ก งานนัดชมส่วนตัวที่ต้องการความเงียบและพื้นที่ว่าง",
    fonts: "Playfair Display EN · Pridi TH",
    grammar: "รันเวย์ดำ แถบแสงแนวตั้งเส้นเดียวกลางจอ ตัวหนังสือเล็กที่มุม พื้นที่กลางว่าง ภาพลายเส้นชุดเต็มความสูง ผนังผ้าตัวอย่าง ป้ายผ้าเย็บกลางจอ",
    avoid: "ตัวเลขใหญ่ การ์ด กราฟหลายชุด และสีสดหลายสี",
  },
  css: shellCss(id, { a1: G, a2: "#151515", a3: "#f6e7c1", bg0: K, bg1: "#1b1b1b", ink: I, muted: M, line: "rgba(212,175,55,.3)", soft: "#2d2d2d" },
    { display: '"Playfair Display","Pridi",serif', stage: 676, sans: '"Pridi","Leelawadee UI",serif' }) + String.raw`
html${S}${S} .header{left:40px;right:40px;top:22px;width:auto}
html${S}${S} .footer{left:40px;right:40px;height:44px;justify-content:space-between;font-size:13px}
${S} .header .mark{display:none}
${S} .brand-text strong{font:400 13px/1.4 "Playfair Display","Pridi",serif;letter-spacing:.36em}
${S} .brand-text i{font-style:normal;letter-spacing:0}
${S} .brand-text span{font-size:13px;text-transform:none;letter-spacing:.06em;color:${M}}
${S} .header .kicker{font:italic 400 14px/1.4 "Playfair Display","Pridi",serif;letter-spacing:.3em;color:${M};background:none;border:0;padding:0}
${S} h1{font:400 40px/1.4 "Playfair Display","Pridi",serif;letter-spacing:.5em;text-align:center}
${S} h2{font-size:30px;font-weight:300;line-height:1.45}
${S} h3{font-size:17px;font-weight:500;color:${G};font-family:var(--sans)}
${S} p{font-size:16px;font-weight:300}
${S} .lf-strip{left:639px;top:0;width:2px;height:676px;background:linear-gradient(180deg,rgba(248,244,235,0),rgba(248,244,235,.75) 30%,rgba(248,244,235,.75) 70%,rgba(248,244,235,0));box-shadow:0 0 22px 6px rgba(212,175,55,.16)}
${S} .lf-ttl{left:40px;top:560px;width:420px}
${S} .lf-ttl small{display:block;font:italic 400 15px/1.5 "Playfair Display","Pridi",serif;color:${G};letter-spacing:.2em}
@keyframes lfIn{from{opacity:0}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:lfIn;animation-duration:1.6s;animation-timing-function:ease}

/* 1 · drape */
${S} .lf-drape{left:0;top:0;width:1280px;height:676px}
${S} .lf-c1{left:140px;top:540px;width:1000px;text-align:center}
${S} .lf-c1 p{margin-top:6px;color:${M};letter-spacing:.08em}
/* 2 · gown */
${S} .lf-gown{left:0;top:0;width:1280px;height:676px}
${S} .lf-nt{width:270px}
${S} .lf-nt.r{text-align:right}
/* 3 · triptych */
${S} .lf-tp{top:76px;height:520px}
${S} .lf-tp svg{display:block;width:100%;height:520px}
${S} .lf-tp p{margin-top:12px;font-size:15px;color:${M}}
${S} .lf-tp p b{font:italic 400 15px/1.4 "Playfair Display","Pridi",serif;color:${G};letter-spacing:.16em;margin-right:10px}
/* 4 · swatch wall */
${S} .lf-sw{top:76px;width:256px;height:600px}
${S} .lf-sw svg{position:absolute;inset:0;width:100%;height:100%}
${S} .lf-sw em{position:absolute;left:128px;top:210px;width:400px;margin-left:-200px;transform:rotate(-90deg);font:400 30px/1.3 "Playfair Display","Pridi",serif;font-style:normal;letter-spacing:.16em;color:${I};background:${K};padding:4px 0;text-align:center;white-space:nowrap}
${S} .lf-sw div{position:absolute;left:16px;right:16px;bottom:24px;padding:12px 14px;background:${K}}
${S} .lf-sw div p{font-size:15px;color:${M}}
/* 5 · one number */
${S} .lf-one{left:520px;top:300px;width:240px;padding:18px 0;text-align:center;background:${K}}
${S} .lf-one b{display:block;font:400 30px/1.3 "Playfair Display","Pridi",serif;color:${I}}
${S} .lf-one p{font-size:15px;color:${M}}
/* 6 · thread */
${S} .lf-thr{left:0;top:0;width:1280px;height:676px}
${S} .lf-sgs{left:0;top:0;width:1280px;height:676px}
${S} .lf-sgs>*{position:absolute;width:180px;text-align:center}
${S} .lf-sg b{display:block;font:400 34px/1.3 "Playfair Display","Pridi",serif;color:${I}}
${S} .lf-sg span{font-size:15px;color:${M}}
${S} .lf-h6{left:40px;top:90px;width:560px}
${S} .lf-n6{left:680px;top:540px;width:560px;text-align:right;color:${M}}
/* 7 · fittings */
${S} .lf-fit{left:700px;top:84px;width:540px;list-style:none;margin:0;padding:0;text-align:right}
${S} .lf-fit li{padding:9px 0;border-bottom:1px solid rgba(212,175,55,.22);font-size:16px}
${S} .lf-fit time{font:italic 400 15px/1.4 "Playfair Display","Pridi",serif;color:${G};margin-left:12px}
${S} .lf-fit time i{font:300 15px/1.4 var(--sans)}
${S} .lf-fit b{font-weight:500}
${S} .lf-fit span{color:${M}}
/* 8 · label */
${S} .lf-label{left:380px;top:236px;width:520px;height:200px;padding:30px 40px 0;text-align:center;background:#eee6d5;color:#1b1814;box-shadow:0 18px 40px rgba(0,0,0,.6)}
${S} .lf-label svg{position:absolute;inset:0;width:520px;height:200px}
${S} .content .lf-label .wm{font:400 30px/1.4 "Playfair Display","Pridi",serif;letter-spacing:.4em;color:#1b1814;margin:0}
${S} .lf-label p{font-size:15px;font-weight:400;color:#3b352c;margin-top:4px}
${S} .lf-c8{left:360px;top:478px;width:560px;padding:6px 0;text-align:center;color:${M};background:${K}}

@media(max-width:720px){
  ${S} h1{font-size:28px;letter-spacing:.3em}
  ${S} .lf-strip{display:none}
  ${S} .content>.lf-drape{height:300px;padding:0}
  ${S} .lf-gown{height:420px;padding:0}
  ${S} .content>.lf-nt{text-align:left}
  ${S} .lf-tp{height:auto}${S} .lf-tp svg{height:300px}
  ${S} .lf-sw{height:170px;margin:0 22px 10px}
  ${S} .lf-sw em{position:absolute;left:16px;top:14px;width:auto;margin:0;padding:2px 10px;transform:none;font-size:22px}
  ${S} .lf-sw div{bottom:12px}
  ${S} .lf-one{margin:120px auto}
  ${S} .lf-thr{height:300px;padding:0}
  ${S} .lf-sgs{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px}
  ${S} .lf-sgs>*{position:static;width:auto;text-align:left}
  ${S} .lf-n6{text-align:left}
  ${S} .lf-fit{text-align:left}
  ${S} .lf-label{height:auto;margin:30px 16px;padding:30px 18px 40px}${S} .lf-label svg{width:100%;height:100%}
  ${S} .content .lf-label .wm{font-size:22px;letter-spacing:.2em}
}
`,
  slides: [
    s(1, "คอลเลกชัน", `
<svg class="d lf-drape" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${drape}</svg>
<div class="lf-c1"><h1 data-words>MAISON LUMEN</h1><p data-animate>คอลเลกชันแสงเทียน · ฤดูหนาว 2570 · 38 ชุด</p></div>`, "nos"),
    s(2, "ลุค 01", `
<svg class="d lf-gown" data-animate viewBox="0 0 1280 676" role="img" aria-label="ภาพลายเส้นชุดราตรีคอวีพร้อมเคปผ้าแก้วยาวถึงน่อง">${gown}<g fill="none" stroke="${G}" stroke-width=".8">${notes.map((n) => `<path d="${n[4]}"/>`).join("")}</g></svg>
${notes.map(([t, d, x, y], i) => `<div class="lf-nt${i > 1 ? " r" : ""}" style="left:${x}px;top:${y}px" data-animate><h3>${t}</h3><p>${d}</p></div>`).join("")}
<div class="lf-ttl"><small>LOOK 01</small><h2 data-words>ชุดเปิดโชว์</h2></div>`),
    s(3, "สามลุค", `
<div class="lf-tp" style="left:40px;width:290px" data-animate>${panel(290, fig.coat, `<p><b>LOOK 07</b>โค้ตขนแกะบูเคล</p>`, 1)}</div>
<div class="lf-tp" style="left:350px;width:580px" data-animate>${panel(580, fig.gown, `<p><b>LOOK 01</b>ชุดราตรีไหมเฟลพร้อมเคป</p>`, 1.02)}</div>
<div class="lf-tp" style="left:950px;width:290px" data-animate>${panel(290, fig.suit, `<p><b>LOOK 21</b>สูทกางเกงลายก้างปลา</p>`, 1)}</div>`, "nos"),
    s(4, "ผ้าทั้งห้า", `
${swatches.map(([en, th, d, def], i) => `<div class="lf-sw" style="left:${i * 256}px" data-animate><svg viewBox="0 0 256 676" preserveAspectRatio="none" aria-hidden="true"><defs>${def}</defs><rect width="256" height="676" fill="url(#lw${i})"/>${i === 0 ? "" : ""}</svg><em lang="en">${en}</em><div><h3>${th}</h3><p>${d}</p></div></div>`).join("")}`, "nos"),
    s(5, "จำนวนชุด", `
<div class="lf-one" data-animate><b>38</b><p>ชุด ตัดอย่างละชิ้นเดียว</p></div>`),
    s(6, "ชั่วโมงในห้องเสื้อ", `
<div class="lf-h6"><h2 data-words>950 ชั่วโมงบนเส้นด้ายเส้นเดียว</h2><p data-animate style="color:${M};margin-top:6px">เวลาที่ใช้กับ LOOK 01 ตั้งแต่กระดาษแพทเทิร์นแผ่นแรก</p></div>
<svg class="d lf-thr" data-animate viewBox="0 0 1280 676" role="img" aria-label="เส้นด้ายแบ่งตามชั่วโมง แพทเทิร์น 120 ตัดผ้า 60 ปักมือ 640 ลองชุด 40 เก็บงาน 90 รวม 950 ชั่วโมง"><path d="M60 ${TY}H${X0 + TW + 20}" stroke="${I}" stroke-opacity=".35" stroke-width="1"/>${stitch}<path d="M${X0 + TW + 20} ${TY}l60 -8l-60 4z" fill="${M}"/><ellipse cx="${X0 + TW + 70}" cy="${TY - 7}" rx="6" ry="2" fill="${K}"/></svg>
<div class="lf-sgs">${segLabels}</div>
<p class="lf-n6" data-animate>ปักมือคือสองในสามของเวลาทั้งหมด ช่างปักสี่คนผลัดกันทำ 40 วัน</p>`, "nos"),
    s(7, "ตารางลองชุด", `
<div class="lf-ttl" style="top:84px"><small>FITTINGS · MARCH</small><h2 data-words>นัดลองชุด<br>ก่อนวันโชว์</h2></div>
<ol class="lf-fit" data-animate>${fittings.map(([d, t, w, l]) => `<li><b>${w}</b> <span>· ${l}</span><time><i>${d}</i> ${t}</time></li>`).join("")}</ol>`, "nos"),
    s(8, "รอบชมส่วนตัว", `
<div class="lf-label" data-animate><svg viewBox="0 0 520 200" preserveAspectRatio="none" aria-hidden="true"><rect x="12" y="12" width="496" height="176" fill="none" stroke="#8a7550" stroke-width="1.4" stroke-dasharray="6 5"/>${[[22, 22], [498, 22], [22, 178], [498, 178]].map(([x, y]) => `<path d="M${x - 6} ${y - 6}l12 12m0 -12l-12 12" stroke="${G}" stroke-width="2"/>`).join("")}<g fill="none" stroke="#3b352c" stroke-width="1.4" transform="translate(196 150)"><path d="M0 0h26l-3 14H3z"/><path d="M40 14h22l4 -12H44l-4 12z"/><circle cx="86" cy="7" r="8"/><path d="M110 0l20 14m0 -14l-20 14"/></g></svg><p class="wm">MAISON LUMEN</p><p>กรุงเทพฯ · ชุดที่ 07 / 38 · ฤดูหนาว 2570</p></div>
<p class="lf-c8" data-animate>รอบชมส่วนตัว 19–21 มีนาคม 2570 · นัดหมายได้ที่ 02 000 0738</p>`),
  ].join("\n"),
};
