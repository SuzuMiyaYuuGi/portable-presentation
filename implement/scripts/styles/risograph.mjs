// Risograph: two inks, orange and blue, printed one drum at a time. Big shapes bleed off the paper and land a few
// millimetres out of register; where they cross, the inks multiply into a third colour. Words sit on plain paper.
import { shellCss, slide } from "./_shell.mjs";
const id = "risograph", S = `[data-style="${id}"]`;
const O = "#e94f37", B = "#274c77", P = "#f9efe2", W = "#fffaf2", K = "#273043", CR = "#f2cc8f";
const N = 8;
// .content stops 64px above the paper edge, so a strip behind the footer repeats the artwork to bleed it off the page
const s = (n, section, body) => {
  const art = body.replace(/(<svg class="d art[^>]*>)([\s\S]*?)<\/svg>/, `$1<g id="art${n}">$2</g></svg>`);
  const html = slide({ cls: "rg", brand: "INK LOOP PRESS · ตัวอย่าง", section, foot: "ซีนมือเปื้อนดิน เล่ม 4 · ข้อมูลสมมติ", n, total: N }, art, n === 1);
  return art === body ? html : html.replace('<div class="footer">', `<svg class="bleed" viewBox="0 656 1280 64" aria-hidden="true"><use href="#art${n}"/></svg><div class="footer">`);
};
const r1 = (x) => +x.toFixed(1);
const MUL = 'style="mix-blend-mode:multiply"';
// halftone dot screens; every slide gets its own ids so a slide never depends on another one being painted
const ht = (n) => `<defs><pattern id="o${n}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="5.5" cy="5.5" r="3.6" fill="${O}"/></pattern><pattern id="b${n}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.5" cy="4.5" r="2.4" fill="${B}"/></pattern><pattern id="f${n}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.6" fill="${O}"/></pattern></defs>`;

// 1 · title lines end where the sun's arc begins
const SUN = { x: 860, y: 80, r: 360 };
const edge = (yc) => { const dy = Math.abs(yc - SUN.y); return dy >= SUN.r ? 1240 : r1(SUN.x - Math.sqrt(SUN.r ** 2 - dy ** 2) - 24); };
const hand = `<g fill="${B}" ${MUL}><rect x="800" y="470" width="164" height="290" rx="46"/>${[[803, 362], [842, 334], [881, 344], [920, 378]].map(([x, y]) => `<rect x="${x}" y="${y}" width="36" height="${520 - y}" rx="18"/>`).join("")}<rect x="780" y="478" width="40" height="130" rx="20" transform="rotate(-30 800 600)"/></g>`;
const plant = (x0, n) => `<path d="M${x0} 730C${x0 - 10} 560 ${x0 + 30} 420 ${x0 - 20} 250" fill="none" stroke="${B}" stroke-width="12" ${MUL}/>${Array.from({ length: n }, (_, i) => { const y = 600 - i * 64, x = x0 + (i % 2 ? -44 : 40) - i * 3; return `<ellipse cx="${x}" cy="${y}" rx="52" ry="20" fill="${O}" transform="rotate(${i % 2 ? 28 : -28} ${x} ${y})"/>`; }).join("")}`;

// 3 · one artwork, two drums
const artA = (n) => `<circle cx="232" cy="70" r="52" fill="url(#o${n})"/><path d="M95 222h110l-14 70H109z" fill="${O}"/><circle cx="108" cy="124" r="17" fill="${O}"/><circle cx="182" cy="152" r="19" fill="${O}"/><circle cx="140" cy="182" r="14" fill="${O}"/>`;
const artB = `<rect x="86" y="208" width="128" height="18" fill="${B}"/><path d="M150 210C150 170 138 140 150 52M148 150 112 124M150 166l30-14M146 186l-8-10" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"/>${[[120, 96, -30], [182, 108, 25], [126, 150, 20], [172, 74, -20], [164, 196, -15]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="10" fill="${B}" transform="rotate(${a} ${x} ${y})"/>`).join("")}<path d="M60 292h180" stroke="${B}" stroke-width="6"/>`;

// 4 · January 2570 starts on a Friday
const ev = { 10: "พับซีน", 17: "วันพิมพ์", 24: "เปิดตัว", 31: "เดินสวน" };
const cal = Array.from({ length: 42 }, (_, i) => { const d = i - 4; return d < 1 || d > 31 ? `<i aria-hidden="true"></i>` : `<span class="${ev[d] ? "ev" : ""}"><b>${d}</b>${ev[d] ? `<small aria-hidden="true">${ev[d]}</small>` : ""}</span>`; }).join("");

// 5 · folding an eight-page zine from one sheet
const sheet = (x, y, w = 180, h = 128) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${W}" stroke="${B}" stroke-width="3"/>`;
const dash = (d) => `<path d="${d}" stroke="${B}" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>`;
const arrow = (d) => `<path d="${d}" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const folds = [
  sheet(20, 36) + `<rect x="20" y="100" width="180" height="64" fill="url(#f5)"/>` + dash("M20 100h180") + arrow("M206 150c30-20 30-60 0-80m-14 0 14 0 0 14"),
  sheet(20, 36) + `<rect x="110" y="36" width="90" height="128" fill="url(#f5)"/>` + dash("M110 36v128") + arrow("M180 24c-30-30-90-30-120 0m0-16 0 16 16 0"),
  sheet(20, 36) + [65, 110, 155].map((x) => dash(`M${x} 36v128`)).join("") + dash("M20 100h180") + [0, 2, 5, 7].map((k) => `<rect x="${20 + (k % 4) * 45}" y="${36 + Math.floor(k / 4) * 64}" width="45" height="64" fill="url(#f5)"/>`).join(""),
  sheet(65, 36, 90, 128) + `<path d="M65 100h45" stroke="${O}" stroke-width="6"/>` + dash("M110 100h45") + `<g fill="none" stroke="${B}" stroke-width="4"><circle cx="178" cy="78" r="10"/><circle cx="178" cy="122" r="10"/><path d="M170 85 118 108M170 115 118 92"/></g>`,
  `<g transform="translate(60 26)">${[16, 8, 0].map((o) => `<rect x="${o}" y="${o}" width="92" height="132" fill="${W}" stroke="${B}" stroke-width="3"/>`).join("")}<circle cx="46" cy="52" r="24" fill="${O}"/><rect x="14" y="96" width="64" height="8" fill="${B}"/><rect x="14" y="110" width="44" height="8" fill="${B}"/></g>`,
];

// 6 · where the 120 copies go
const dist = [["ร้านหนังสืออิสระ", "6 ร้านในเมือง", 46], ["สมาชิกแปลงผัก", "ครอบครัวละหนึ่งเล่ม", 38], ["งานเปิดตัว", "ขายหน้างาน", 24], ["ห้องสมุดชุมชน", "มอบให้ 4 แห่ง", 12]];
const PX6 = 15.6;

export default {
  id, name: "Risograph Print", category: "creative", register: "storytelling", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Rubik+Mono+One&family=Anuphan:wght@400;500;600;700&display=swap",
  icons: [["drop", "fill"]],
  routing: {
    useWhen: "ซีน สิ่งพิมพ์ชุมชน งานศิลปะทำมือ เวิร์กช็อป ร้านพิมพ์เล็ก และงานเปิดตัวหนังสือที่อยากได้ความอบอุ่นแบบงานพิมพ์",
    fonts: "Rubik Mono One EN · Anuphan TH",
    grammar: "หมึกสองสีพิมพ์ซ้อนเหลื่อม รูปทรงใหญ่ล้นขอบกระดาษ เม็ดสกรีน ตัวหนังสืออยู่บนเกาะกระดาษเปล่า หน้าซีนกางคู่ ปฏิทิน สติกเกอร์ลอกมุม",
    avoid: "ไล่สีเนียน เงานุ่ม ภาพถ่าย และสีมากกว่าสองหมึก",
  },
  css: shellCss(id, { a1: O, a2: B, a3: CR, bg0: P, bg1: W, ink: K, muted: "#4f5868", line: "rgba(39,48,67,.25)", soft: "#f2d4c8" },
    { display: '"Anuphan",sans-serif', stage: 656, sans: '"Anuphan",sans-serif' }) + String.raw`
html${S}${S} .header{right:40px;left:auto;top:18px;padding:6px 14px 6px 6px;background:${W};box-shadow:4px 3px 0 ${O}}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:50%;background:${B};color:#fff}
${S} .brand-text strong{font:600 14px/1.3 var(--sans)}
${S} .brand-text span{font-size:13px}
${S} h1,${S} h2{font-weight:700}
${S} h1{font-size:70px}
${S} h2{font-size:42px}
${S} h3{font-size:21px;font-weight:700}
${S} p{font-size:17px}
${S} .mono{font-family:"Rubik Mono One","Anuphan",sans-serif;font-weight:400}
${S} .kick{font:400 14px/1.4 "Rubik Mono One","Anuphan",sans-serif;letter-spacing:.04em;color:#c03a25}
${S} .isle{background:${W};padding:22px 26px}
@keyframes rgIn{0%{opacity:0;transform:translate(7px,-5px)}60%{opacity:1;transform:translate(-2px,1px)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:rgIn;animation-timing-function:steps(6,end)}
${S} .art{left:0;top:0;width:1280px;height:656px}
${S} .bleed{position:absolute;left:0;bottom:0;width:1280px;height:64px;isolation:isolate;pointer-events:none}
@media(min-width:721px){html${S}${S} .footer{z-index:2;height:34px;bottom:14px;right:28px;padding:0 12px;background:${P}}}
@media(max-width:720px){${S} .bleed{display:none}}

/* 1 */
${S} .h1 span{display:block;text-align:right}
/* 2 · zine spread */
${S} .zine{left:120px;top:64px;width:1040px;height:560px;display:grid;grid-template-columns:1fr 1fr;box-shadow:10px 12px 0 rgba(39,48,67,.18)}
${S} .zl{background:linear-gradient(90deg,${W} 86%,#eadfcd);position:relative}
${S} .zl svg{width:100%;height:100%}
${S} .zr{background:linear-gradient(90deg,#eadfcd,${W} 14%);padding:44px 48px 36px 56px;display:grid;align-content:start;gap:16px}
${S} .zr .by{margin-top:auto;font-size:15px;color:#4f5868}
/* 3 · separation */
${S} .sep{top:150px;width:340px;height:340px;background:${W}}
${S} .sep svg{width:100%;height:100%}
${S} .op{top:280px;width:70px;text-align:center;font:400 48px/1.3 "Rubik Mono One","Anuphan",sans-serif;color:${K}}
${S} .sl{top:510px;width:340px}
/* 4 · calendar */
${S} .big{font:400 250px/1.3 "Rubik Mono One","Anuphan",sans-serif;color:${O};letter-spacing:-.04em}
${S} .big span{position:absolute;left:18px;top:12px;color:${B};mix-blend-mode:multiply}
${S} .cal{left:480px;top:78px;width:760px;display:grid;grid-template-columns:repeat(7,1fr);gap:4px;background:${W};padding:14px;box-shadow:8px 8px 0 ${B}}
${S} .cal em{font:600 15px/1.4 var(--sans);font-style:normal;text-align:center;padding:4px 0 8px;border-bottom:3px solid ${K}}
${S} .cal span,${S} .cal i{height:80px;padding:6px 8px;position:relative}
${S} .cal b{font:400 17px/1.4 "Rubik Mono One","Anuphan",sans-serif}
${S} .cal small{display:block;font-size:15px;font-weight:600;line-height:1.35;margin-top:6px}
${S} .cal .ev{z-index:0;color:#fff}
${S} .cal .ev::before,${S} .cal .ev::after{content:"";position:absolute;inset:0;z-index:-1}
${S} .cal .ev::before{background:${O};transform:translate(-6px,-5px)}
${S} .cal .ev::after{background:${B}}
${S} .evl{list-style:none;margin:0;padding:0}
${S} .evl li{padding:7px 0;border-bottom:2px dotted ${B};font-size:17px}
${S} .evl b{font:400 15px/1.4 "Rubik Mono One","Anuphan",sans-serif;color:${B};margin-right:10px}
/* 5 · folds */
${S} .fd{top:200px;width:220px;height:200px}
${S} .fc{top:420px;width:220px}
${S} .fc b{display:block;font:400 26px/1.3 "Rubik Mono One","Anuphan",sans-serif;color:${O}}
/* 6 · halftone bars */
${S} .bl{width:300px;text-align:right}
${S} .bl small{display:block;font-size:15px;color:#4f5868}
${S} .bv{font:400 24px/1.3 "Rubik Mono One","Anuphan",sans-serif}
/* 7 · stickers */
${S} .stk{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:18px;box-shadow:3px 4px 0 rgba(39,48,67,.25);outline:2px dashed rgba(39,48,67,.35);outline-offset:8px}
${S} .stk b{font:700 30px/1.34 var(--sans)}
${S} .stk::after{content:"";position:absolute;right:var(--pr,0);bottom:var(--pb,0);width:38px;height:38px;background:linear-gradient(135deg,transparent 50%,#fff 50%,#d9d2c6);border-radius:0 0 14px 0;box-shadow:-2px -2px 4px rgba(0,0,0,.12)}
/* 8 · edition */
${S} .ed{font:400 150px/1.3 "Rubik Mono One","Anuphan",sans-serif;color:${O}}
${S} .ed span{position:absolute;left:14px;top:10px;color:${B};mix-blend-mode:multiply}

@media(max-width:720px){
  ${S} h1{font-size:46px}${S} h2{font-size:32px}
  ${S} .h1 span{text-align:left}
  ${S} .content>.art{height:300px;padding:0;order:5;overflow:hidden}
  ${S} .content>.art.deco{display:none}
  ${S} .zine{height:auto;grid-template-columns:1fr;margin:0 16px;padding:0}
  ${S} .zl{height:300px}
  ${S} .zr{padding:24px 22px}
  ${S} .content>.sep{height:260px;margin:0 22px;padding:0;width:auto}
  ${S} .op{display:none}
  ${S} .big{font-size:120px;order:-3}
  ${S} .content>.cal{margin:0 12px;padding:8px}${S} .cal span,${S} .cal i{height:62px;padding:4px}${S} .cal b{font-size:14px}${S} .cal small{display:none}
  ${S} .cal .ev::before,${S} .cal .ev::after{width:30px;height:30px}
  ${S} .content>.fd{height:160px;padding:0}
  ${S} .bl{text-align:left}
  ${S} .content>.stk{margin:14px 22px;min-height:120px;height:auto!important;border-radius:16px!important}
  ${S} .ed{font-size:46px}${S} .ed span{left:28px;top:20px}
}
`,
  slides: [
    s(1, "ปกเล่มสี่", `
<svg class="d art" viewBox="0 0 1280 656" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${ht(1)}
<circle cx="${SUN.x}" cy="${SUN.y}" r="330" fill="url(#o1)"/><circle cx="${SUN.x}" cy="${SUN.y}" r="170" fill="${O}"/>
<path id="arc1" d="M${SUN.x - 362} ${SUN.y}A362 362 0 0 0 ${SUN.x + 362} ${SUN.y}" fill="none"/>
<text font-family="Rubik Mono One" font-size="24" fill="${B}" letter-spacing="3"><textPath href="#arc1" startOffset="4%">INK LOOP PRESS</textPath></text>
${hand}${plant(1150, 6)}
<circle cx="70" cy="690" r="170" fill="url(#b1)"/><circle cx="96" cy="676" r="96" fill="${O}" ${MUL}/>
</svg>
<h1 class="h1" style="left:40px;top:130px;width:${edge(240) - 40}px" data-words><span style="padding-right:${edge(240) - edge(184)}px">มือเปื้อนดิน</span><span>ซีนเล่มสี่</span></h1>
<p style="left:40px;top:330px;width:${edge(330) - 100}px;text-align:right" data-animate>เรื่องของแปลงผัก 31 ครอบครัวบนที่ว่างหลังซอยเจ็ด พิมพ์สองสีด้วยมือ 120 เล่ม</p>`),

    s(2, "หน้า 12–13", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">${ht(2)}<circle cx="40" cy="30" r="230" fill="url(#o2)"/><path d="M792 720 1300 360v360z" fill="${B}"/><circle cx="1240" cy="600" r="120" fill="${O}" ${MUL}/></svg>
<div class="zine" data-animate>
<div class="zl"><svg viewBox="0 0 520 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ภาพพิมพ์บัวรดน้ำกับต้นกล้าสามต้น">${ht("2b")}
<rect x="0" y="440" width="520" height="120" fill="url(#b2b)"/>
<path d="M150 300 60 205l14-9 86 84z" fill="${O}"/><ellipse cx="62" cy="200" rx="26" ry="14" fill="${O}" transform="rotate(-45 62 200)"/>
<rect x="150" y="230" width="210" height="170" rx="18" fill="${O}"/>
<g ${MUL}><path d="M205 232c0-90 130-90 130 0" fill="none" stroke="${B}" stroke-width="18"/><rect x="156" y="236" width="210" height="170" rx="18" fill="none" stroke="${B}" stroke-width="6"/><ellipse cx="200" cy="240" rx="34" ry="8" fill="${B}"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M${40 + (i % 3) * 22} ${240 + Math.floor(i / 3) * 40 + (i % 3) * 9}q-5 10 0 14 5-4 0-14z" fill="${B}"/>`).join("")}
${[120, 260, 400].map((x, i) => `<path d="M${x} 470v-${40 + i * 14}" stroke="${B}" stroke-width="6"/>`).join("")}</g>
${[120, 260, 400].map((x, i) => `<ellipse cx="${x - 16}" cy="${440 - i * 14}" rx="18" ry="8" fill="${O}" transform="rotate(-30 ${x - 16} ${440 - i * 14})"/><ellipse cx="${x + 16}" cy="${434 - i * 14}" rx="18" ry="8" fill="${O}" transform="rotate(30 ${x + 16} ${434 - i * 14})"/>`).join("")}
</svg></div>
<div class="zr"><p class="kick">NO.04 · P.12–13</p><h2>แปลงผักบนที่ว่าง<br>หลังซอยเจ็ด</h2>
<p>ที่ดินว่างสองงานหลังซอยเจ็ด กลายเป็นแปลงผักของ 31 ครอบครัวในเวลาแปดเดือน</p>
<p>ทุกเช้าวันอาทิตย์ ป้าแดงรดน้ำแปลงแรกก่อนใคร แล้วจดลงสมุดว่าแปลงไหนใครปลูกอะไร</p>
<p class="by">เรื่อง นิดา · ภาพพิมพ์ ต้นกล้า</p></div></div>`),

    s(3, "แยกสี", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">${ht(3)}<path d="M-20 600 880 720H-20z" fill="url(#b3)"/><circle cx="1240" cy="40" r="150" fill="url(#o3)"/></svg>
<h2 style="left:60px;top:40px;width:720px" data-words>ภาพเดียว พิมพ์สองรอบ</h2>
<div class="sep" style="left:60px" data-animate><svg viewBox="0 0 300 300" role="img" aria-label="แม่พิมพ์แรก ส่วนสีส้ม ดวงอาทิตย์ กระถาง และผลมะเขือเทศ">${ht("3a")}${artA("3a")}</svg></div>
<div class="op" style="left:400px" aria-hidden="true">+</div>
<div class="sep" style="left:470px" data-animate><svg viewBox="0 0 300 300" role="img" aria-label="แม่พิมพ์ที่สอง ส่วนสีน้ำเงิน ลำต้น ใบ และขอบกระถาง">${artB}</svg></div>
<div class="op" style="left:810px" aria-hidden="true">=</div>
<div class="sep" style="left:880px" data-animate><svg viewBox="0 0 300 300" role="img" aria-label="ภาพที่พิมพ์ซ้อนสองสี เหลื่อมกันเล็กน้อย">${ht("3c")}${artA("3c")}<g transform="translate(5 4)" ${MUL}>${artB}</g></svg></div>
<div class="sl" style="left:60px" data-animate><h3>แม่พิมพ์แรก · สีส้ม</h3><p>ทุกส่วนที่ต้องอุ่น ทั้งแดด กระถาง และผล</p></div>
<div class="sl" style="left:470px" data-animate><h3>แม่พิมพ์ที่สอง · สีน้ำเงิน</h3><p>เส้นและใบ พิมพ์ทับหลังหมึกแรกแห้ง</p></div>
<div class="sl" style="left:880px" data-animate><h3>พิมพ์ซ้อน</h3><p>เหลื่อมได้หนึ่งถึงสองมิลลิเมตร ทุกเล่มจึงไม่เหมือนกัน</p></div>`),

    s(4, "ปฏิทินเดือนแรก", `
<div class="big" style="left:24px;top:10px;width:440px" aria-hidden="true">01<span>01</span></div>
<h2 style="left:40px;top:330px;width:400px" data-words>มกราคม 2570</h2>
<ul class="evl" style="left:40px;top:410px;width:400px" data-animate>
<li><b>10</b>เวิร์กช็อปพับซีน 13:00</li><li><b>17</b>วันพิมพ์ เปิดให้ดูเครื่อง 10:00</li><li><b>24</b>เปิดตัวเล่มสี่ 14:00</li><li><b>31</b>เดินชมแปลงผัก 07:00</li></ul>
<div class="cal" data-animate>${["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((d) => `<em>${d}</em>`).join("")}${cal}</div>`),

    s(5, "วิธีพับ", `
<h2 style="left:40px;top:40px;width:620px" data-words>พับซีนแปดหน้า<br>จากกระดาษแผ่นเดียว</h2>
<p style="left:700px;top:110px;width:480px" data-animate>ใช้กระดาษ A4 หนึ่งแผ่นกับกรรไกรหนึ่งเล่ม เราจะสอนในเวิร์กช็อปวันที่ 10 มกราคม</p>
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">${ht(5)}<path d="M-20 520C300 460 700 700 1300 560V720H-20z" fill="url(#b5)"/></svg>
${folds.map((f, i) => `<svg class="d fd" style="left:${40 + i * 244}px" viewBox="0 0 220 200" aria-hidden="true">${f.replace(/url\(#f5\)/g, `url(#f5${i})`).replace(/^/, `<defs><pattern id="f5${i}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.6" fill="${O}"/></pattern></defs>`)}</svg>`).join("")}
${["พับครึ่งตามยาว แล้วกางออก", "พับครึ่งตามขวาง", "พับอีกสองครั้ง ได้แปดช่อง", "ตัดตรงกลางครึ่งเดียว", "ดันเข้าหากัน กลายเป็นเล่ม"].map((t, i) => `<div class="fc" style="left:${40 + i * 244}px" data-animate><b>0${i + 1}</b><p>${t}</p></div>`).join("")}`),

    s(6, "การแจกจ่าย", `
<svg class="d art" viewBox="0 0 1280 656" role="img" aria-label="ซีน 120 เล่ม ${dist.map(([a, , v]) => `${a} ${v} เล่ม`).join(" ")}">${ht(6)}
${dist.map(([, , v], i) => { const y = 196 + i * 110, w = r1(v * PX6); return `<rect x="380" y="${y}" width="${w}" height="70" fill="url(#o6)"/><rect x="386" y="${y + 10}" width="${w}" height="54" fill="${B}" opacity=".9" ${MUL}/>`; }).join("")}
<path d="M376 170v440" stroke="${K}" stroke-width="3"/><circle cx="1220" cy="660" r="140" fill="url(#o6)"/></svg>
<h2 style="left:40px;top:40px;width:760px" data-words>120 เล่ม ไปอยู่ที่ไหนบ้าง</h2>
${dist.map(([a, b, v], i) => `<div class="bl" style="left:50px;top:${196 + i * 110}px" data-animate><h3>${a}</h3><small>${b}</small></div><div class="bv" style="left:${396 + r1(v * PX6)}px;top:${210 + i * 110}px" data-animate>${v}</div>`).join("")}`),

    s(7, "ข้อมูลเล่ม", `
<div class="art deco" style="left:420px;top:70px;width:820px;height:572px;background:#e4e8ee" aria-hidden="true"></div>
<h2 style="left:40px;top:110px;width:340px" data-words>ลอกไปติด<br>ได้ทุกข้อ</h2>
<p style="left:40px;top:250px;width:330px" data-animate>สติกเกอร์แผ่นนี้แถมในเล่ม ทุกดวงพิมพ์จากแม่พิมพ์เดียวกับปก</p>
<div class="stk" style="left:460px;top:104px;width:200px;height:200px;border-radius:50%;background:${CR};--pr:22px;--pb:22px" data-animate><b>24 หน้า</b><p>ขนาด A5</p></div>
<div class="stk" style="left:700px;top:100px;width:270px;height:170px;border-radius:18px;background:${B};color:#fff" data-animate><b>หมึกสองสี</b><p>ส้มกับน้ำเงิน ทับกันเป็นสีที่สาม</p></div>
<div class="stk" style="left:1004px;top:100px;width:200px;height:200px;border-radius:50%;background:#f9c9bb;--pr:22px;--pb:22px" data-animate><b>120 บาท</b><p>ต่อเล่ม</p></div>
<div class="stk" style="left:460px;top:350px;width:250px;height:170px;border-radius:4px;background:${W}" data-animate><b>80 แกรม</b><p>กระดาษถนอมสายตา</p></div>
<div class="stk" style="left:750px;top:330px;width:310px;height:120px;border-radius:999px;background:${CR};--pr:30px" data-animate><b>30% ของรายได้</b><p>เข้ากองทุนแปลงผัก</p></div>
<div class="stk" style="left:960px;top:478px;width:250px;height:140px;border-radius:50%;background:#cfdcea;--pr:30px;--pb:12px" data-animate><b>120 เล่ม</b><p>พิมพ์ครั้งเดียว</p></div>`),

    s(8, "เล่มที่ 38", `
<svg class="d art deco" viewBox="0 0 1280 656" aria-hidden="true">${ht(8)}<circle cx="1180" cy="80" r="260" fill="url(#o8)"/><path d="M-110 720 260 380 630 720z" fill="${B}" opacity=".9"/><circle cx="1050" cy="420" r="150" fill="none" stroke="${B}" stroke-width="10" stroke-dasharray="2 14" ${MUL}/></svg>
<div class="ed" style="left:60px;top:90px;width:900px" aria-label="เล่มที่ 38 จาก 120">38/120<span aria-hidden="true">38/120</span></div>
<svg class="d" style="left:860px;top:270px;width:300px;height:300px" viewBox="0 0 300 300" aria-hidden="true"><g transform="rotate(-14 150 150)" ${MUL}><circle cx="150" cy="150" r="130" fill="none" stroke="${B}" stroke-width="8"/><circle cx="150" cy="150" r="92" fill="none" stroke="${B}" stroke-width="3"/><path id="st8" d="M40 150a110 110 0 1 1 220 0a110 110 0 1 1-220 0" fill="none"/><text font-family="Rubik Mono One" font-size="17" fill="${B}" letter-spacing="2"><textPath href="#st8">HAND NUMBERED · INK LOOP PRESS ·</textPath></text><text x="150" y="146" text-anchor="middle" font-family="Rubik Mono One" font-size="26" fill="${B}">24.01</text><text x="150" y="180" text-anchor="middle" font-family="Rubik Mono One" font-size="20" fill="${B}">2570</text></g></svg>
<div class="isle" style="left:60px;top:330px;width:620px" data-animate><h2>เปิดตัวเล่มสี่ อาทิตย์ 24 มกราคม</h2><p style="margin-top:10px">บ่ายสองโมงที่สตูดิโอหลังซอยเจ็ด เล่มละ 120 บาท สั่งล่วงหน้าทางอีเมล hello@inkloop.example</p></div>`),
  ].join("\n"),
};
