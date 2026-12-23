// Social impact: people first. Every graphic is made of people or homes (figure icons, crowds, lit windows),
// and every title is a promise sentence with one underlined word, like a form someone filled in.
import { shellCss, slide } from "./_shell.mjs";
const id = "socialimpact", S = `[data-style="${id}"]`;
const T = "#0f766e", BL = "#1d4ed8", O = "#f97316", OD = "#c2410c", I = "#153c3b", P = "#f0fdfa", G = "#b6cdc9", MU = "#3f5a57";
const N = 8;
const s = (n, section, body) => slide({ cls: "si", brand: "COMMON GROUND · ตัวอย่าง", section, foot: "โครงการไฟส่องบ้าน ซอยสามัคคี · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const bl = (w) => `<span class="bl">${w}</span>`;
const fig = (x, y, k, c) => `<use href="#siP" transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ""}" color="${c}"/>`;
const DEFS = `<g id="siP" fill="currentColor"><circle cy="-38" r="10"/><path d="M-13 0v-17a13 13 0 0 1 26 0v17z"/></g><g id="siH"><path d="M-14 0v-16l14-12 14 12v16z" fill="currentColor"/></g>`;

// cover: 200 volunteers as dots inside a heart curve, (x²+y²-1)³ - x²y³ <= 0
const heart = []; { const st = 0.135; for (let j = 0; j <= Math.floor(2.5 / st); j++) for (let i = 0; i <= Math.floor(2.6 / st); i++) { const y = 1.3 - j * st, x = -1.3 + i * st, a = x * x + y * y - 1; if (a * a * a - x * x * y * y * y <= 0) heart.push([x, y]); } }
const hc = [T, "#14b8a6", BL, "#0d9488"], hd = heart.slice(0, 200);
const crowd = hc.map((c, k) => `<path d="${hd.filter((_, i) => (i * 7) % 4 === k).map(([x, y]) => `M${(860 + x * 230).toFixed(1)} ${(360 - y * 230).toFixed(1)}h0`).join("")}" stroke="${c}" stroke-width="26" stroke-linecap="round"/>`).join("");
// map: 140 houses; (i*37) mod 140 is a permutation, so the split below is exact: 71 visited, 12 waiting, 57 others
const houses = Array.from({ length: 140 }, (_, i) => { const r = (i * 37) % 140, col = i % 14, row = Math.floor(i / 14); return { x: 70 + col * 56 + (col >= 7 ? 40 : 0), y: 150 + row * 50 + (row >= 5 ? 30 : 0), k: r < 71 ? "lit" : r < 83 ? "wait" : "other" }; });
const nLit = houses.filter((h) => h.k === "lit").length, nWait = houses.filter((h) => h.k === "wait").length;
// 100 baht
const money = [[40, "อาหารกลางวันที่ครัวกลาง", T], [25, "ปุ่มฉุกเฉินและค่าโทร", BL], [20, "อบรมอาสาเยี่ยมบ้าน", O], [10, "ราวจับและพื้นกันลื่น", "#0891b2"], [5, "ค่าบริหารโครงการ", "#64748b"]];
const CX = 380, CY = 350, CR = 230;
let acc = 0; const wedges = money.map(([v, t, c]) => { const a0 = (acc / 100) * 2 * Math.PI - Math.PI / 2; acc += v; const a1 = (acc / 100) * 2 * Math.PI - Math.PI / 2, mid = (a0 + a1) / 2; const p = (a, r) => `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`; return { d: `M${CX} ${CY}L${p(a0, CR - 26)}A${CR - 26} ${CR - 26} 0 ${v > 50 ? 1 : 0} 1 ${p(a1, CR - 26)}z`, c, v, t, mid }; });
// promise ledger
const ledger = [["เยี่ยมบ้านผู้สูงอายุที่อยู่ลำพังทุกสัปดาห์ ครบ 83 บ้าน", "ทำได้ 71 บ้าน", 0, "สมุดเยี่ยมบ้าน ต.ค. 2569"], ["ติดปุ่มฉุกเฉิน 60 บ้าน", "ครบ 60 บ้าน", 1, "ใบรับของจากผู้ติดตั้ง"], ["เปิดครัวกลางสัปดาห์ละ 3 วัน", "เปิดครบทุกสัปดาห์", 1, "บัญชีวัตถุดิบรายวัน"], ["อบรมอาสา 150 คน", "อบรมแล้ว 200 คน", 1, "รายชื่อผู้ผ่านอบรม"], ["ซ่อมห้องน้ำกันล้ม 40 หลัง", "ซ่อมแล้ว 26 หลัง", 0, "ภาพก่อนและหลังซ่อม"], ["เผยแพร่บัญชีรายรับรายจ่ายทุกไตรมาส", "ครบสี่ไตรมาส", 1, "บอร์ดหน้าครัวกลาง"]];
// story line
const path = [["มี.ค. 2568", "ล้มในห้องน้ำ สองวันกว่าจะมีคนเห็น", 0], ["พ.ค. 2568", "อาสาคนแรกมาเคาะประตู", 1], ["ส.ค. 2568", "ติดปุ่มฉุกเฉินและราวจับ", 1], ["ม.ค. 2569", "มากินข้าวที่ครัวกลางสัปดาห์ละ 3 วัน", 1], ["ต.ค. 2569", "สอนทำขนมกล้วยให้เด็กในซอย", 1]];

export default {
  id, name: "Social Impact Report", category: "nonprofit", register: "community", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Public+Sans:wght@500;700;800&family=Anuphan:wght@400;500;600;700&display=swap",
  icons: [["users-three", "fill"]],
  routing: {
    useWhen: "รายงานผลกระทบมูลนิธิ โครงการชุมชน การระดมทุน และการรายงานต่อผู้บริจาคว่าเงินไปถึงใคร",
    fonts: "Public Sans EN · Anuphan TH",
    grammar: "กราฟิกทำจากคนและบ้าน ฝูงจุดเป็นรูปหัวใจ แถวคนหนึ่งในห้า แผนที่บ้านที่ไฟติด หัวเรื่องเป็นประโยคสัญญาที่มีคำขีดเส้นใต้ สมุดคำสัญญาที่บอกทั้งทำแล้วและยังไม่ถึง",
    avoid: "ภาพน่าสงสาร ตัวเลขที่ไม่มีหลักฐาน และกราฟที่ไม่มีคนอยู่ในนั้น",
  },
  css: shellCss(id, { a1: T, a2: BL, a3: O, bg0: P, bg1: "#ffffff", ink: I, muted: MU, line: "rgba(21,60,59,.2)", soft: "#d9f2ec" },
    { display: '"Anuphan","Public Sans",sans-serif', stage: 676, sans: '"Anuphan","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{right:40px;left:auto;top:22px;height:auto;padding:0}
${S} .header .brand{gap:8px}
${S} .header .mark{width:28px;height:28px;border-radius:50%;background:${T};color:#fff}
${S} .brand-text{display:flex;gap:10px;align-items:baseline}
${S} .brand-text strong{font:800 14px/1.3 "Public Sans","Anuphan",sans-serif;letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{left:48px;right:40px;width:auto;justify-content:space-between}
${S} .content p{font-size:17px;line-height:1.6}
${S} .art{left:0;top:0;width:1280px;height:676px}
${S} h1{font-size:54px;font-weight:700;line-height:1.45}
${S} h2{font-size:36px;font-weight:700;line-height:1.5}
${S} h3{font-size:20px;font-weight:700}
${S} .bl{color:${T};border-bottom:5px solid ${O};padding:0 .15em;white-space:nowrap}
${S} .big{font:800 64px/1.3 "Public Sans","Anuphan",sans-serif;color:${T}}
${S} .content .big{font-size:64px;line-height:1.3}
@keyframes siIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:siIn;animation-duration:.7s}
${S} .lb{font-size:16px;line-height:1.5}
${S} .content .lb{font-size:16px}
${S} .lb b{display:block;font:800 22px/1.3 "Public Sans","Anuphan",sans-serif}
/* ledger */
${S} .lg{left:48px;top:150px;width:1184px;display:grid;grid-template-columns:1.5fr 1fr 1fr;border-top:3px solid ${I}}
${S} .lg>span{padding:11px 14px;border-bottom:1px solid rgba(21,60,59,.25);font-size:17px;line-height:1.45}
${S} .lg .hd{font:700 14px/1.3 "Public Sans","Anuphan",sans-serif;letter-spacing:.04em;color:${MU};border-bottom:2px solid ${I}}
${S} .st{display:inline-flex;align-items:center;gap:8px;font-weight:600}
${S} .st::before{content:"";width:14px;height:14px;border-radius:50%;background:${T}}
${S} .st.no{color:${OD}}${S} .st.no::before{background:none;border:3px solid ${OD};width:8px;height:8px}
/* pledge card */
${S} .pc{left:600px;top:70px;width:620px;background:#fff;border:2px solid ${I};border-radius:8px;padding:30px 34px;box-shadow:10px 10px 0 ${T}}
${S} .pc .opt{display:flex;gap:22px;flex-wrap:wrap;margin:18px 0 8px;font-size:17px}
${S} .pc .opt span::before{content:"";display:inline-block;width:16px;height:16px;border:2px solid ${I};border-radius:3px;margin-right:8px;vertical-align:-2px}
${S} .sig{display:grid;grid-template-columns:2fr 1fr;gap:24px;margin-top:34px}
${S} .sig span{border-top:2px solid ${I};padding-top:6px;font-size:14px;color:${MU}}

@media(max-width:720px){
  html${S}${S}${S} .header{padding:0 22px 12px}
  ${S} .content>.art{height:auto;aspect-ratio:1280/676;padding:0;order:2}
  ${S} .content>.art.crop{aspect-ratio:auto;height:320px}
  ${S} h1{font-size:36px}${S} h2{font-size:28px}${S} .bl{white-space:normal}${S} .content>.big[aria-hidden]{display:none}${S} .content h1{font-size:34px!important}
  ${S} .content .big{font-size:44px}
  ${S} .content>.lb{order:3;padding:6px 22px}
  ${S} .content>.lg{grid-template-columns:1fr;margin:0 22px;padding:0;order:3}
  ${S} .lg>span{padding:6px 0;border:0}${S} .lg .hd{padding:2px 0}${S} .lg>span:nth-child(3n+1):not(.hd){padding-top:14px;border-top:1px solid rgba(21,60,59,.25);font-weight:600}
  ${S} .content>.pc{margin:12px 22px;padding:20px;box-shadow:6px 6px 0 ${T};order:1}
  ${S} .sig{grid-template-columns:1fr}
}
`,
  slides: [
    s(1, "รายงานผลปี 2569", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="จุด 200 จุดเรียงเป็นรูปหัวใจ แทนอาสาสมัคร 200 คน"><defs>${DEFS}</defs>${crowd}</svg>
<h1 style="left:56px;top:96px;width:520px;font-size:48px" data-words>ไม่มีใครในซอยนี้<br>ต้องล้ม${bl("โดยไม่มีใครเห็น")}</h1>
<p style="left:56px;top:350px;width:440px" data-animate>รายงานผลหนึ่งปี โครงการไฟส่องบ้าน ซอยสามัคคี มกราคมถึงพฤศจิกายน 2569</p>
<div class="lb" style="left:56px;top:470px;width:420px" data-animate><b style="font-size:44px;color:${T}">200 คน</b>อาสาเพื่อนบ้านที่เคาะประตูให้ ทุกจุดในหัวใจคือหนึ่งคน</div>`),

    s(2, "หนึ่งในห้า", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="คนห้าคน หนึ่งคนสีส้มแทนผู้สูงอายุที่อยู่ลำพัง"><g transform="translate(0 40)">${[0, 1, 2, 3, 4].map((i) => fig(160 + i * 240, 560, 7, i === 3 ? O : G)).join("")}</g>
<path d="M${160 + 3 * 240 - 100} 640h200" stroke="${O}" stroke-width="6"/></svg>
<h2 style="left:56px;top:40px;width:820px" data-words>ผู้สูงอายุทุกห้าคนในซอยนี้<br>มีหนึ่งคนที่อยู่${bl("ลำพัง")}</h2>
<div class="lb" style="left:960px;top:60px;width:260px" data-animate><b class="big">83</b>จาก 412 คนอายุ 65 ปีขึ้นไป สำรวจทุกบ้านเมื่อมกราคม 2568</div>`),

    s(3, "ทฤษฎีการเปลี่ยนแปลง", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="ต้นไม้ทฤษฎีการเปลี่ยนแปลง ราก ทรัพยากร ลำต้น กิจกรรม ผล ผลลัพธ์">
<path d="M0 520H1280" stroke="${I}" stroke-width="2"/>
<g fill="none" stroke="#8b6a4a" stroke-linecap="round"><path d="M640 520C620 580 520 600 420 640M640 520C650 590 650 620 640 668M640 520C660 580 760 600 860 640" stroke-width="10"/></g>
<path d="M610 520C620 420 600 340 560 250L590 240C630 320 640 360 640 400C650 340 680 280 720 230L746 248C700 300 676 380 672 520z" fill="#8b6a4a"/>
<g fill="${T}" opacity=".16"><circle cx="560" cy="210" r="120"/><circle cx="740" cy="200" r="130"/><circle cx="650" cy="130" r="120"/></g>
${[[520, 190], [660, 100], [800, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="${O}"/><circle cx="${x - 10}" cy="${y - 10}" r="8" fill="#fff" opacity=".5"/>`).join("")}
${[[420, 640], [640, 668], [860, 640]].map(([x, y]) => fig(x, y - 6, 1, T)).join("")}</svg>
<h2 style="left:48px;top:30px;width:420px;font-size:32px" data-words>ปลูกจากคน<br>ให้ผลเป็น${bl("ความปลอดภัย")}</h2>
<div class="lb" style="left:48px;top:300px;width:330px" data-animate><b style="color:${OD}">ผล</b>ล้มแล้วมีคนเห็นภายในหนึ่งวัน กินข้าวกับคนอื่นสัปดาห์ละสามมื้อ บ้านปลอดภัยขึ้น</div>
<div class="lb" style="left:900px;top:300px;width:330px" data-animate><b style="color:#6b4a2a">ลำต้น · กิจกรรม</b>เคาะประตูสัปดาห์ละครั้ง ครัวกลางสามวัน ซ่อมห้องน้ำ ติดปุ่มฉุกเฉิน</div>
<div class="lb" style="left:900px;top:540px;width:330px" data-animate><b style="color:${T}">ราก · สิ่งที่มี</b>อาสา 200 คน งบ 1.2 ล้านบาท ครัวในศาลาชุมชน</div>`),

    s(4, "แผนที่บ้าน", `
<svg class="d art crop" viewBox="0 0 1280 676" preserveAspectRatio="xMinYMid slice" role="img" aria-label="แผนที่ซอยสามัคคี บ้าน 140 หลัง บ้านผู้สูงอายุอยู่ลำพังที่มีอาสาเยี่ยม ${nLit} หลัง ยังรอ ${nWait} หลัง">
<rect x="40" y="110" width="860" height="560" rx="12" fill="#e2f3ef"/>
<path d="M40 376H900M454 110V670" stroke="#fff" stroke-width="26"/><path d="M40 650H900" stroke="#94a3b8" stroke-width="6" stroke-dasharray="16 8"/>
<rect x="418" y="342" width="72" height="68" rx="8" fill="${T}"/><path d="M432 396v-20l22-16 22 16v20z" fill="#fff"/>
${houses.map((h) => h.k === "lit" ? `<circle cx="${h.x}" cy="${h.y - 12}" r="20" fill="#fdba74" opacity=".55"/><use href="#siH" transform="translate(${h.x} ${h.y})" color="${O}"/>` : h.k === "wait" ? `<path d="M${h.x - 13} ${h.y - 1}v-15l13-11 13 11v15z" fill="#fff" stroke="${OD}" stroke-width="2.5" stroke-dasharray="4 3"/>` : `<use href="#siH" transform="translate(${h.x} ${h.y})" color="${G}"/>`).join("")}</svg>
<h2 style="left:48px;top:28px;width:860px;font-size:32px" data-words>ทุกวันศุกร์ เรานับบ้านที่${bl("มีคนเคาะประตูแล้ว")}</h2>
<div class="lb" style="left:950px;top:130px;width:280px" data-animate><b class="big" style="color:${OD}">${nLit}</b>บ้านผู้สูงอายุอยู่ลำพังที่มีอาสาประจำ ไฟสีส้มคือบ้านเหล่านี้</div>
<div class="lb" style="left:950px;top:330px;width:280px" data-animate><b class="big" style="font-size:44px">${nWait}</b>บ้านเส้นประยังรออาสา ส่วนใหญ่อยู่ฝั่งทางรถไฟ</div>
<p class="lb" style="left:950px;top:520px;width:280px" data-animate>สี่เหลี่ยมเขียวกลางแผนที่คือครัวกลางในศาลาชุมชน</p>`),

    s(5, "ป้าบุญมา", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="เส้นทางชีวิตป้าบุญมา จากล้มในบ้านเมื่อมีนาคม 2568 ถึงสอนทำขนมให้เด็กในซอยเมื่อตุลาคม 2569">
<path d="M90 470H300" stroke="${G}" stroke-width="10" stroke-dasharray="2 18" stroke-linecap="round"/><path d="M300 470C420 470 420 400 540 400S700 330 820 330 1000 250 1190 250" fill="none" stroke="${T}" stroke-width="10" stroke-linecap="round"/>
${[[90, 470], [300, 470], [540, 400], [820, 330], [1190, 250]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" fill="${i ? T : "#fff"}" stroke="${i ? T : MU}" stroke-width="4"/>`).join("")}
${fig(90, 440, 1.6, "#94a3b8")}${fig(1190, 220, 2.2, O)}${fig(1150, 228, 1.1, BL)}${fig(1230, 228, 1.1, "#0891b2")}</svg>
<h2 style="left:48px;top:30px;width:900px;font-size:34px" data-words>ป้าบุญมา 74 ปี ไม่ได้${bl("อยู่คนเดียว")}อีกแล้ว</h2>
${path.map(([d, t, ok], i) => { const [x, y] = [[90, 470], [300, 470], [540, 400], [820, 330], [1190, 250]][i]; return `<div class="lb" style="${i === 4 ? "left:900px;top:110px;width:220px" : `left:${x - 40}px;top:${y + 30}px;width:${i ? 200 : 170}px`}" data-animate><b style="color:${ok ? T : MU}">${d}</b>${t}</div>`; }).join("")}`),

    s(6, "เงิน 100 บาท", `
<svg class="d art" viewBox="0 0 1280 676" role="img" aria-label="เหรียญ 100 บาทแบ่งเป็น ${money.map(([v, t]) => `${t} ${v} บาท`).join(" ")}">
<circle cx="${CX}" cy="${CY + 14}" r="${CR}" fill="#9a6b16"/><circle cx="${CX}" cy="${CY}" r="${CR}" fill="#facc15"/><circle cx="${CX}" cy="${CY}" r="${CR - 14}" fill="none" stroke="#a16207" stroke-width="3" stroke-dasharray="2 7"/>
${wedges.map((w) => `<path d="${w.d}" fill="${w.c}" stroke="#facc15" stroke-width="5"/>`).join("")}<circle cx="${CX}" cy="${CY}" r="76" fill="#facc15"/></svg>
<p class="big" style="left:${CX - 76}px;top:${CY - 46}px;width:152px;text-align:center;color:#713f12;font-size:44px" aria-hidden="true">100</p>
<h2 style="left:700px;top:40px;width:540px;font-size:32px" data-words>ทุก 100 บาท<br>${bl("95 บาท")}ถึงมือคนในซอย</h2>
${money.map(([v, t, c], i) => `<div class="lb" style="left:700px;top:${190 + i * 88}px;width:520px;display:grid;grid-template-columns:110px 1fr;align-items:center;border-top:2px solid ${c};padding-top:8px" data-animate><b style="font-size:40px;color:${c === "#64748b" ? "#475569" : c === O ? OD : c}">${v}</b><span>${t}</span></div>`).join("")}`),

    s(7, "สมุดคำสัญญา", `
<h2 style="left:48px;top:30px;width:900px;font-size:32px" data-words>ปีที่แล้วเราสัญญาไว้หกข้อ ทำ${bl("ครบสี่ข้อ")}</h2>
<div class="lg" data-animate><span class="hd">สัญญาไว้ในรายงานปี 2568</span><span class="hd">ผลถึงพฤศจิกายน 2569</span><span class="hd">หลักฐานที่เปิดให้ดู</span>
${ledger.map(([a, b, ok, c]) => `<span>${a}</span><span><span class="st${ok ? "" : " no"}">${ok ? "ทำแล้ว" : "ยังไม่ถึง"} · ${b}</span></span><span>${c}</span>`).join("")}</div>
<p style="left:48px;top:590px;width:900px" data-animate>สองข้อที่ยังไม่ถึง ย้ายไปเป็นคำสัญญาแรกของปี 2570</p>`),

    s(8, "ร่วมสัญญา", `
<svg class="d art" viewBox="0 0 1280 676" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => i === 4 ? `<g transform="translate(${80 + i * 56} 600) scale(1.6)" fill="none" stroke="${OD}" stroke-width="2" stroke-dasharray="4 3"><circle cy="-38" r="10"/><path d="M-13 0v-17a13 13 0 0 1 26 0v17z"/></g>` : fig(80 + i * 56, 600, 1.6, [T, BL, "#0891b2", T][i % 4])).join("")}</svg>
<h2 style="left:56px;top:110px;width:500px;font-size:40px" data-words>ที่ว่างตรงกลาง<br>เว้นไว้${bl("ให้คุณ")}</h2>
<p style="left:56px;top:300px;width:470px" data-animate>สมัครที่ครัวกลางซอยสามัคคี ทุกวันเสาร์ 9:00 ถึง 12:00 รุ่นใหม่เริ่ม 9 มกราคม 2570</p>
<div class="pc" data-animate><h3 style="font-size:24px">ฉันจะ<span class="bl">เคาะประตู</span>เพื่อนบ้านสูงวัยสัปดาห์ละหนึ่งครั้ง</h3><div class="opt"><span>เยี่ยมบ้าน</span><span>ช่วยครัวกลาง</span><span>ขับรถพาไปหาหมอ</span></div><p>ใช้เวลาราวสองชั่วโมงต่อสัปดาห์ อบรมก่อนหนึ่งวัน</p><div class="sig"><span>ลงชื่อ</span><span>วันที่</span></div></div>`),
  ].join("\n"),
};
