// Screenprint: a festival's posters taped to a wall. Most slides are one portrait poster on one side and wall text on
// the other, swapping sides; flat inks only (yellow, orange, navy, ink), no gradients. The wall stands on a navy base.
import { shellCss, slide } from "./_shell.mjs";
const id = "screenprint", S = `[data-style="${id}"]`;
const O = "#ff6b35", NV = "#1b3a57", Y = "#f7c948", K = "#1b2838", C = "#fff0dc", WL = "#efe3cf";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "sp " + cls, brand: "FAR FIELD FEST · ตัวอย่าง", section, foot: "20–21 กุมภาพันธ์ 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const r1 = (x) => +x.toFixed(1);
const po = (x, inner, extra = "") => `<div class="po" style="left:${x}px${extra}" data-animate>${inner}</div>`;

// crop rows converging on the horizon: real one-point perspective
const rows = (vx, vy, w, h, n, c1, c2) => Array.from({ length: n }, (_, i) => {
  const a = r1(-w * .6 + i * (w * 2.2 / n)), b = r1(-w * .6 + (i + 1) * (w * 2.2 / n));
  return `<path d="M${vx} ${vy}L${a} ${h}H${b}z" fill="${i % 2 ? c1 : c2}"/>`;
}).join("");
// one landscape, four screens
const L1 = (w, h) => `<rect width="${w}" height="${h}" fill="${Y}"/>`;
const L2 = (w, h) => `<circle cx="${w / 2}" cy="${h * .5}" r="${w * .24}" fill="${C}"/><path d="M0 ${h * .52}C${w * .25} ${h * .38} ${w * .45} ${h * .45} ${w * .6} ${h * .5}S${w * .9} ${h * .4} ${w} ${h * .46}V${h}H0z" fill="${O}"/>`;
const L3 = (w, h) => `<path d="M0 ${h * .62}C${w * .3} ${h * .5} ${w * .55} ${h * .66} ${w} ${h * .56}V${h}H0z" fill="${NV}"/>`;
const L4 = (w, h) => `<rect y="${h * .7}" width="${w}" height="${h * .3}" fill="${K}"/>${rows(w / 2, h * .7, w, h, 12, K, NV)}`;
const scene = (w, h, n = 4) => [L1, L2, L3, L4].slice(0, n).map((f) => f(w, h)).join("");

// 2 · line-up, descending sizes
const lineup = [["LOMA SUN", 60, 1], ["PALE KITES", 50, 1], ["ดินสอสี", 48, 0], ["NORTH ECHO", 40, 1], ["วงหนองบัว", 38, 0], ["SLOW TRAIN", 30, 1], ["MIRA AND THE DUNES", 24, 1], ["ฝนต้นฤดู", 26, 0], ["OKRA", 22, 1]];
const fitSize = (t, sz, lat) => Math.min(sz, Math.floor(400 / (t.length * (lat ? .72 : .5))));

// 4 · Saturday matrix
const stages = ["เวทีทุ่ง", "เวทีป่า", "เวทีลำธาร"];
const slots = [["17:00", "OKRA", "ฝนต้นฤดู", "—"], ["18:30", "SLOW TRAIN", "วงหนองบัว", "ดนตรีเด็ก"], ["20:00", "NORTH ECHO", "PALE KITES", "ดินสอสี"], ["21:30", "LOMA SUN", "MIRA", "—"], ["23:00", "ดีเจรอบดึก", "—", "กองไฟ"]];

// 6 · site map
const sites = [["ประตูทางเข้า", "จุดรับสายรัดข้อมือ", 235, 590], ["ลานอาหาร", "ร้าน 24 ร้าน", 120, 430], ["เวทีทุ่ง", "เดินจากประตู 12 นาที", 235, 120], ["เวทีป่า", "ใต้ร่มไม้ใหญ่", 80, 250], ["เวทีลำธาร", "ริมน้ำ เล่นเบา", 390, 300], ["ลานกางเต็นท์", "รับ 600 หลัง", 370, 470]];

// 7 · merch laid flat
const shirt = (cx, y, fill, ink) => `<path d="M${cx - 40} ${y}Q${cx} ${y + 26} ${cx + 40} ${y}L${cx + 112} ${y + 28}L${cx + 150} ${y + 96}L${cx + 104} ${y + 118}L${cx + 90} ${y + 96}V${y + 262}H${cx - 90}V${y + 96}L${cx - 104} ${y + 118}L${cx - 150} ${y + 96}L${cx - 112} ${y + 28}z" fill="${fill}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="${cx}" cy="${y + 120}" r="34" fill="${ink}"/><path d="M${cx - 56} ${y + 150}q28-24 56-8t56-6v22h-112z" fill="${O}"/>`;

// 8 · the poster, pasted six times
const mini = `<symbol id="pp8" viewBox="0 0 300 318">${L1(300, 318)}${L2(300, 318)}${L3(300, 318)}${L4(300, 318)}<text x="150" y="58" text-anchor="middle" font-family="Bungee" font-size="38" fill="${NV}">FAR FIELD</text><text x="150" y="96" text-anchor="middle" font-family="Bungee" font-size="22" fill="${O}">FEST 2570</text></symbol>`;
const pasted = Array.from({ length: 6 }, (_, i) => { const x = 190 + (i % 3) * 300, y = Math.floor(i / 3) * 318 + 10, a = [-1.4, .8, -.5, 1.1, 0, -1][i]; return `<g transform="rotate(${a} ${x + 150} ${y + 159})"><use href="#pp8" x="${x}" y="${y}" width="300" height="318"/>${i === 4 ? `<rect x="${x + 4}" y="${y + 4}" width="292" height="310" fill="none" stroke="${O}" stroke-width="8"/>` : `<rect x="${x}" y="${y}" width="300" height="318" fill="${WL}" opacity=".45"/>`}<path d="M${x + 30} ${y + 200}l80 30M${x + 170} ${y + 60}l60 -20" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></g>`; }).join("");

export default {
  id, name: "Screenprint Poster", category: "event", register: "sales", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Bungee&family=Mitr:wght@400;500;600&display=swap",
  icons: [["music-notes", "fill"]],
  routing: {
    useWhen: "เทศกาลดนตรี คอนเสิร์ต ตลาดนัดศิลปะ งานกลางแจ้ง และการขายบัตรที่อยากให้เหมือนโปสเตอร์ติดผนัง",
    fonts: "Bungee EN · Mitr TH",
    grammar: "โปสเตอร์แนวตั้งติดเทปบนผนัง สลับซ้ายขวา สีพิมพ์สกรีนทึบสามสี ภูมิทัศน์ซ้อนชั้น ไลน์อัพตัวเล็กลงตามลำดับ ตั๋วฉีก แผนที่งาน และโต๊ะของที่ระลึก",
    avoid: "ไล่สี ภาพถ่าย เงาฟุ้ง และหน้าที่ไม่มีโปสเตอร์หรือภาพพิมพ์เลย",
  },
  css: shellCss(id, { a1: O, a2: NV, a3: Y, bg0: WL, bg1: C, ink: K, muted: "#4e5864", line: "rgba(27,58,87,.25)", soft: "#ffe0b2" },
    { display: '"Mitr",sans-serif', stage: 656, sans: '"Mitr",sans-serif' }) + String.raw`
${S} .sp{--slide-bg:linear-gradient(0deg,${NV} 64px,transparent 64px),repeating-linear-gradient(0deg,transparent 0 47px,rgba(27,40,56,.07) 47px 49px),${WL}}
html${S}${S} .header{left:40px;top:auto;bottom:0;height:64px;padding:0;display:flex;align-items:center;background:none}
@media(min-width:721px){${S} .header{--hdr-ink:#fff;--hdr-muted:#f3e6cf}html${S}${S} .slide .footer span{color:#fff;opacity:1}}
${S} .header .mark{width:34px;height:34px;border-radius:0;background:${O};color:${K}}
${S} .brand-text strong{font:400 15px/1.3 "Bungee",var(--sans)}
${S} .brand-text span{font-size:13px}
${S} h1,${S} h2{font-weight:600}
${S} h1{font-size:60px}
${S} h2{font-size:46px}
${S} h3{font-size:22px;font-weight:600}
${S} p{font-size:18px;font-weight:400}
${S} .bn{font-family:"Bungee","Mitr",sans-serif;font-weight:400}
@keyframes spPull{from{opacity:0;transform:translateX(-46px) skewX(-6deg)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:spPull;animation-timing-function:cubic-bezier(.15,.8,.2,1)}
${S} .art{left:0;top:0;width:1280px;height:656px}
/* the poster: portrait paper with two pieces of tape */
${S} .po{top:16px;width:470px;height:624px;box-shadow:6px 8px 0 rgba(27,40,56,.22)}
${S} .po::before,${S} .po::after{content:"";position:absolute;top:-10px;width:90px;height:26px;background:rgba(255,250,235,.78);z-index:2}
${S} .po::before{left:-22px;transform:rotate(-24deg)}${S} .po::after{right:-22px;transform:rotate(22deg)}
${S} .po>svg{width:100%;height:100%;display:block}

/* 1 · cover */
${S} .c1-band{left:0;top:340px;width:1280px;padding:16px 60px;background:${K};color:${C}}
${S} .c1-name{left:60px;top:40px;width:1160px;font:400 104px/1.3 "Bungee","Mitr",sans-serif;color:${NV};text-align:center}
${S} .c1-d{left:60px;top:500px;width:560px;padding:16px 22px;background:${Y};color:${K}}
/* 2 · line-up */
${S} .lu{height:100%;background:${NV};color:${C};padding:24px 30px;display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:space-between;gap:6px}
${S} .lu .sn{line-height:1.34}
${S} .lu .sn:nth-of-type(3n+1){color:${Y}}${S} .lu .sn:nth-of-type(3n+2){color:#ffb08c}
${S} .lu .stop,${S} .lu .sbot{font:400 15px/1.4 "Bungee",var(--sans);color:${Y}}
${S} .lu .sbot{color:${C};font-family:var(--sans);font-size:16px}
/* 3 · squeegee */
${S} .pr{top:190px;width:260px;height:340px;background:${C};padding:10px;box-shadow:4px 6px 0 rgba(27,40,56,.2)}
${S} .pr svg{width:100%;height:100%;display:block}
${S} .prl{top:548px;width:270px}
${S} .prl b{font:400 18px/1.3 "Bungee","Mitr",sans-serif;color:#b23a0e}
/* 4 · matrix poster */
${S} .mx{height:100%;background:${C};padding:28px 26px;display:grid;align-content:start;gap:14px}
${S} .mx h3{font:400 30px/1.3 "Bungee","Mitr",sans-serif;color:${NV}}
${S} .mx table{border-collapse:separate;border-spacing:4px;width:100%;font-size:15px;line-height:1.35}
${S} .mx th{font-weight:600;text-align:left;padding:6px 8px;background:${K};color:${C}}
${S} .mx td{padding:10px 8px;height:58px;vertical-align:top}
${S} .mx td:first-child{font:400 15px/1.3 "Bungee","Mitr",sans-serif;padding-left:0}
${S} .mx .s1{background:${Y}}${S} .mx .s2{background:#ffc7ad}${S} .mx .s3{background:#cddbe8}${S} .mx .e{background:none;color:#4e5864}
/* 5 · tickets */
${S} .tk{width:420px;height:220px;display:grid;grid-template-columns:110px 1fr;box-shadow:5px 7px 0 rgba(27,40,56,.25)}
${S} .tk-s{border-right:4px dotted currentColor;display:flex;align-items:center;justify-content:center;font:400 22px/1.3 "Bungee","Mitr",sans-serif}
${S} .tk-m{padding:20px 24px;display:grid;align-content:space-between}
${S} .tk-m b{font:400 34px/1.3 "Bungee","Mitr",sans-serif}
${S} .tk-m .en{font:400 16px/1.3 "Bungee","Mitr",sans-serif}
${S} .tk p{font-size:16px}
/* 6 · map legend */
${S} .lg{list-style:none;margin:0;padding:0;counter-reset:m}
${S} .lg li{counter-increment:m;display:grid;grid-template-columns:44px 1fr;gap:4px 14px;padding:8px 0;border-bottom:2px solid rgba(27,40,56,.15)}
${S} .lg li::before{content:counter(m);grid-row:span 2;width:38px;height:38px;border-radius:50%;background:${O};color:${K};font:400 18px/38px "Bungee","Mitr",sans-serif;text-align:center}
${S} .lg small{font-size:15px;color:#4e5864}
/* 7 · merch tags */
${S} .tg{padding:8px 14px;background:${C};color:${K};font-size:16px;line-height:1.4;box-shadow:3px 3px 0 ${O}}
${S} .tg b{display:block;font:400 20px/1.3 "Bungee","Mitr",sans-serif}
/* 8 · call to action pasted over one poster */
${S} .cta{left:470px;top:410px;width:340px;padding:18px 22px;background:${Y};color:${K};box-shadow:6px 6px 0 ${K}}
${S} .cta h2{font-size:30px;margin-bottom:10px}

@media(max-width:720px){
  ${S} .sp{--slide-bg:${WL}}
  ${S} h1{font-size:38px}${S} h2{font-size:32px}
  ${S} .content>.art{height:320px;padding:0;overflow:hidden}
  ${S} .c1-name{font-size:44px;order:-2}${S} .c1-art{order:-1}
  ${S} .content>.po{height:auto;margin:10px 18px;padding:0}
  ${S} .po>svg{height:560px}
  ${S} .lu{padding:24px 16px}
  ${S} .content>.pr{height:300px;margin:8px 50px;padding:8px}
  ${S} .content>.tk{height:auto;margin:10px 18px;padding:0}
  ${S} .tk{grid-template-columns:70px 1fr}${S} .tk-s{font-size:16px}
  ${S} .content>.tg{margin:6px 22px}
  ${S} .content>.cta{margin:10px 18px}
}
`,
  slides: [
    s(1, "", "ประกาศงาน", `
<svg class="d art c1-art" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="1280" height="656" fill="${Y}"/><circle cx="640" cy="350" r="170" fill="${C}"/>
<path d="M0 360C220 250 420 300 560 330S900 230 1280 300V656H0z" fill="${O}"/>
<path d="M0 420C300 360 520 430 760 400S1100 380 1280 400V656H0z" fill="${NV}"/>
<rect y="440" width="1280" height="216" fill="${K}"/>${rows(640, 440, 1280, 656, 16, K, NV)}
</svg>
<div class="c1-name" aria-hidden="true">FAR FIELD FEST</div>
<h1 class="c1-band" data-words>ดนตรีกลางทุ่ง สองคืนเต็ม</h1>
<p class="c1-d" data-animate>เสาร์–อาทิตย์ 20–21 กุมภาพันธ์ 2570 · ทุ่งปลายฟ้า วังน้ำเขียว</p>`),

    s(2, "", "ไลน์อัพ", `
${po(60, `<div class="lu"><span class="stop">FAR FIELD FEST 2570</span>${lineup.map(([t, sz, lat]) => `<span class="sn${lat ? " bn" : ""}" style="font-size:${fitSize(t, sz, lat)}px${lat ? "" : ";font-weight:600"}">${t}</span>`).join("")}<span class="sbot">20–21.02.2570 · ทุ่งปลายฟ้า</span></div>`)}
<h2 style="left:640px;top:200px;width:560px" data-words>สิบสี่วง<br>บนสามเวที</h2>
<p style="left:640px;top:360px;width:500px" data-animate>เก้าวงในโปสเตอร์เล่นคืนวันเสาร์ อีกห้าวงประกาศวันที่ 10 มกราคม</p>`),

    s(3, "", "พิมพ์โปสเตอร์", `
<h2 style="left:60px;top:34px;width:900px" data-words>สี่บล็อกสี บนกระดาษแผ่นเดียว</h2>
${[0, 1, 2, 3].map((i) => `<div class="pr" style="left:${60 + i * 300}px" data-animate><svg viewBox="0 0 240 320" aria-hidden="true">${scene(240, 320, i + 1)}</svg></div>`).join("")}
<svg class="d" style="left:946px;top:96px;width:300px;height:150px" viewBox="0 0 300 150" aria-hidden="true">
<path d="M14 118q20 10 40 0t40 0 40 0 40 0 40 0 40 0 30 0v14H14z" fill="${K}"/>
<rect x="20" y="96" width="260" height="22" rx="3" fill="${K}"/><rect x="6" y="40" width="288" height="58" rx="12" fill="#b4793c"/><rect x="6" y="58" width="288" height="9" fill="#8a5a2b"/>
<path d="M150 8v26m-12-12 12 12 12-12" stroke="${K}" stroke-width="5" fill="none"/></svg>
${[["01", "เหลือง · ท้องฟ้า"], ["02", "ส้ม · ดวงอาทิตย์และเขา"], ["03", "กรม · แนวเขาใกล้"], ["04", "ดำ · ทุ่งและแถวปลูก"]].map(([n, t], i) => `<div class="prl" style="left:${60 + i * 300}px" data-animate><b>${n}</b><p>${t}</p></div>`).join("")}`),

    s(4, "", "ตารางเวที", `
<h2 style="left:60px;top:70px;width:600px" data-words>คืนวันเสาร์<br>สามเวทีพร้อมกัน</h2>
<p style="left:60px;top:230px;width:560px" data-animate>เวทีทุ่งรับคนได้ 4,000 คน เวทีป่าและลำธารเล็กกว่า เดินถึงกันไม่เกิน 6 นาที</p>
<p style="left:60px;top:350px;width:560px" data-animate>คืนวันอาทิตย์เริ่มเร็วขึ้นเป็น 16:00 และปิดเวทีทั้งหมดตอน 22:00</p>
${po(750, `<div class="mx"><h3>SAT 20.02</h3><table><thead><tr><th style="background:none"></th>${stages.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${slots.map(([t, ...c]) => `<tr><td>${t}</td>${c.map((x, j) => `<td class="${x === "—" ? "e" : "s" + (j + 1)}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table><p style="font-size:16px;margin-top:10px">SUN 21.02 · เปิดประตู 15:00 เวทีแรกเริ่ม 16:00</p></div>`, ";background:" + C)}`),

    s(5, "", "บัตร", `
<h2 style="left:60px;top:40px;width:700px" data-words>บัตรสามแบบ</h2>
${[["EARLY", "บัตรนกแรก", "1,900", "หมดแล้วตั้งแต่ 31 ธันวาคม", Y, K], ["2 DAYS", "บัตรสองวัน", "2,400", "ขายถึง 15 กุมภาพันธ์ 2570", O, K], ["CAMP", "บัตรพร้อมกางเต็นท์", "3,200", "รวมที่กางเต็นท์สองคืน", NV, "#fff"]]
    .map(([e, t, p, n, bg, fg], i) => `<div class="tk" style="left:${120 + i * 360}px;top:${150 + i * 130}px;background:${bg};color:${fg}" data-animate><div class="tk-s">${String(i + 1).padStart(2, "0")}</div><div class="tk-m"><span class="en">${e}</span><h3>${t}</h3><b>${p} บาท</b><p>${n}</p></div></div>`).join("")}
<p style="left:60px;top:430px;width:380px" data-animate>เด็กอายุไม่ถึง 12 ปีเข้าฟรีเมื่อมากับผู้ถือบัตร</p>`),

    s(6, "", "แผนที่งาน", `
${po(60, `<svg viewBox="0 0 470 624" role="img" aria-label="แผนที่งาน ประตูอยู่ด้านล่าง ลานอาหารซ้าย เวทีทุ่งด้านบน เวทีป่าซ้าย เวทีลำธารขวา ลานกางเต็นท์ขวาล่าง">
<rect width="470" height="624" fill="${Y}"/><path d="M380 0C340 120 470 200 420 320S470 500 440 624h30V0z" fill="#9cc0dd"/>
<path d="M235 600C235 520 150 470 160 380S240 250 235 140M200 420C260 380 330 330 390 300M170 330 90 260" fill="none" stroke="${C}" stroke-width="16" stroke-linecap="round"/>
<rect x="150" y="60" width="170" height="70" fill="${NV}"/><rect x="40" y="220" width="90" height="56" fill="${O}"/><rect x="350" y="270" width="80" height="54" fill="${O}"/>
${Array.from({ length: 8 }, (_, i) => `<rect x="${60 + (i % 4) * 34}" y="${400 + Math.floor(i / 4) * 40}" width="26" height="28" fill="${O}"/>`).join("")}
${Array.from({ length: 12 }, (_, i) => `<path d="M${320 + (i % 4) * 36} ${470 + Math.floor(i / 4) * 34}l14-24 14 24z" fill="${NV}"/>`).join("")}
<path d="M200 592h70v32h-70z" fill="${K}"/>
${Array.from({ length: 9 }, (_, i) => `<circle cx="${30 + (i * 53) % 420}" cy="${170 + (i * 97) % 190}" r="12" fill="#3f6b3a"/>`).join("")}
<g font-family="Bungee" font-size="20" text-anchor="middle" aria-hidden="true">${sites.map(([, , x, y], i) => `<circle cx="${x}" cy="${y - 34}" r="17" fill="${K}"/><text x="${x}" y="${y - 27}" fill="${Y}">${i + 1}</text>`).join("")}</g>
</svg>`)}
<h2 style="left:620px;top:50px;width:600px" data-words>เดินจากประตู<br>ถึงเวทีใหญ่ 12 นาที</h2>
<ol class="lg" style="left:620px;top:210px;width:560px" data-animate>${sites.map(([a, b]) => `<li><h3>${a}</h3><small>${b}</small></li>`).join("")}</ol>`),

    s(7, "", "ของที่ระลึก", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMax slice" role="img" aria-label="โต๊ะของที่ระลึก เสื้อยืดสองสี กระเป๋าผ้า หมวก และผ้าโพกหัว วางราบ">
<rect y="300" width="1280" height="356" fill="#b4793c"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${330 + i * 56}H1280" stroke="#8a5a2b" stroke-width="3"/>`).join("")}
${shirt(190, 336, C, NV)}${shirt(500, 350, NV, Y)}
<path d="M720 420h180v210H720z" fill="${C}" stroke="${K}" stroke-width="3"/><path d="M760 420c0-70 100-70 100 0" fill="none" stroke="${C}" stroke-width="14"/><path d="M760 420c0-70 100-70 100 0" fill="none" stroke="${K}" stroke-width="3" transform="translate(0 -7)"/><circle cx="810" cy="510" r="38" fill="${O}"/><path d="M752 560q58-30 116 0v30H752z" fill="${NV}"/>
<circle cx="1020" cy="440" r="78" fill="${O}" stroke="${K}" stroke-width="3"/><path d="M960 490q60 90 120 0" fill="${K}"/><circle cx="1020" cy="440" r="8" fill="${K}"/>
<rect x="1110" y="500" width="120" height="120" fill="${Y}" stroke="${K}" stroke-width="3" transform="rotate(45 1170 560)"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${1170 + 58 * Math.cos(i * Math.PI / 4)}" cy="${560 + 58 * Math.sin(i * Math.PI / 4)}" r="6" fill="${NV}"/>`).join("")}
</svg>
<h2 style="left:60px;top:40px;width:620px" data-words>โต๊ะของที่ระลึก</h2>
<p style="left:60px;top:116px;width:620px" data-animate>สกรีนสดหน้างานทุกชิ้น เลือกสีหมึกเองได้ รอไม่เกิน 10 นาที</p>
<div class="tg" style="left:120px;top:540px" data-animate><b>450 บาท</b>เสื้อยืดสีครีม</div>
<div class="tg" style="left:560px;top:250px" data-animate><b>450 บาท</b>เสื้อยืดสีกรม</div>
<div class="tg" style="left:740px;top:250px" data-animate><b>290 บาท</b>กระเป๋าผ้า</div>
<div class="tg" style="left:960px;top:250px" data-animate><b>390 บาท</b>หมวก</div>
<div class="tg" style="left:1100px;top:360px" data-animate><b>180 บาท</b>ผ้าโพกหัว</div>`),

    s(8, "", "ซื้อบัตร", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${mini}</defs>${pasted}</svg>
<div class="cta" data-animate><h2>บัตรสองวัน<br>2,400 บาท</h2><p>ขายถึง 15 กุมภาพันธ์ 2570 ที่ farfield.example หรือร้านแผ่นเสียง 8 ร้านในเมือง</p></div>`),
  ].join("\n"),
};
