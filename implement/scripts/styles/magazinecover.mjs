// Magazine Cover: every slide is a different page of one issue (cover, contents, opener spread,
// interview, quiz, shopping, column, back cover). Running head and folio sit at the outer edge.
import { shellCss, slide } from "./_shell.mjs";
const id = "magazinecover", S = `[data-style="${id}"]`;
const R = "#c2415a", B = "#3f3cbb", Y = "#f3b33d", K = "#30243a", P = "#fff8f3", W = "#fffefa", L = "#f8e1df";
const N = 8;
const r = (v) => Math.round(v);
const pages = ["ปก", "04", "22–23", "28", "36–37", "12", "44", "ปกหลัง"];
const s = (n, section, body, cls = "") => slide({ cls: `mg mg${n} ${n % 2 ? "ro" : "lo"} ${cls}`, brand: "FORM / QUARTERLY · ตัวอย่าง", section, foot: `หน้า ${pages[n - 1]} · ฉบับ 18 ฤดูร้อน 2570 · ข้อมูลสมมติ`, n, total: N }, body, n === 1);

// cover: masthead behind a head-and-shoulders silhouette, barcode from a fixed bit pattern
const bars = (() => { let x = 0, o = ""; const w = [1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1]; w.forEach((k, i) => { if (i % 2 === 0) o += `M${x + k / 2} 0V60`; x += k * 2; }); return { d: o, w: x }; })();
const sil = `<path d="M330 656C340 560 420 520 520 500L570 486C580 470 584 440 582 420C548 400 532 360 534 316C536 250 584 214 640 214C696 214 744 250 746 316C748 360 732 400 698 420C696 440 700 470 710 486L760 500C860 520 940 560 950 656Z" fill="${B}"/><circle cx="640" cy="196" r="50" fill="${B}"/><path d="M600 300C620 290 660 290 680 300" stroke="${P}" stroke-width="3" fill="none" opacity=".0"/><circle cx="742" cy="372" r="10" fill="${Y}"/><path d="M470 656C520 600 560 580 640 580S760 600 810 656Z" fill="${R}"/>`;

// contents still life
const still = `<rect width="470" height="680" fill="${B}"/><rect y="470" width="470" height="210" fill="#2d2b8f"/><path d="M0 470H470" stroke="${Y}" stroke-width="3"/>
<path d="M150 470C110 440 100 360 130 300C140 280 140 250 130 226H206C196 250 196 280 206 300C236 360 226 440 186 470Z" fill="${P}"/><path d="M136 300H200" stroke="${R}" stroke-width="10"/><ellipse cx="168" cy="226" rx="38" ry="8" fill="#e8dccd"/>
<path d="M260 470C250 430 254 400 262 388H346C354 400 358 430 348 470Z" fill="${R}"/><path d="M348 404C380 404 382 446 350 446" stroke="${R}" stroke-width="9" fill="none"/>
<ellipse cx="380" cy="510" rx="70" ry="16" fill="${Y}"/><ellipse cx="380" cy="506" rx="52" ry="10" fill="#f7cf7a"/>
<path d="M60 520C80 556 150 556 170 520Z" fill="${W}"/><path d="M300 96a60 60 0 1 0 0.1 0" fill="${Y}"/>`;
const toc = [["04", "จากบรรณาธิการ", "ทำไมฉบับนี้ทั้งเล่มจึงมีกลิ่นดินเผา"], ["12", "ของน่าใช้", "ถ้วย จาน และกาน้ำห้าชิ้นจากเตาเล็กในภาคเหนือ"], ["22", "เรื่องจากปก", "มายา ศรีวงศ์ ช่างปั้นที่รอเตาเย็นสามวันก่อนเปิดดู"], ["28", "สัมภาษณ์", "สามคำถามที่ไม่มีใครเคยถามคนทำถ้วยขาย"], ["36", "แบบทดสอบ", "คุณสะสมถ้วยแบบไหน เดินตามลูกศรแล้วรู้"], ["44", "คอลัมน์ ช้าให้เป็น", "ภาณุ ทองดี เขียนถึงรอยนิ้วบนขอบชาม"]];

// opener: a bowl on the wheel, throwing rings drawn as a spiral
const wheel = (() => {
  let d = "";
  for (let i = 0; i <= 160; i++) { const a = i * 0.25, rr = 40 + i * 0.95; d += `${i ? "L" : "M"}${r(300 + rr * Math.cos(a))} ${r(490 + rr * Math.sin(a) * 0.96)}`; }
  return `<circle cx="300" cy="490" r="196" fill="${L}"/><path d="${d}" fill="none" stroke="${R}" stroke-width="2" stroke-opacity=".55"/><circle cx="300" cy="490" r="90" fill="${R}"/><circle cx="300" cy="490" r="66" fill="#a8344b"/><circle cx="300" cy="490" r="22" fill="${L}"/>`;
})();

// quiz decision path: nodes in slide px, links computed from them
const nodes = { a: [940, 112, "จับถ้วยร้อนด้วยมือเปล่าได้ทุกเช้า"], b: [790, 262, "เลือกสีเคลือบก่อนดูรูปทรง"], c: [1090, 262, "ซื้อครั้งละหกใบให้ครบชุด"], x: [720, 452, "นักสะสมเคลือบ"], y: [940, 452, "สายใช้งานทุกวัน"], z: [1160, 452, "นักจัดโต๊ะ"] };
const links = [["a", "b", "ใช่"], ["a", "c", "ไม่"], ["b", "x", "ใช่"], ["b", "y", "ไม่"], ["c", "z", "ใช่"], ["c", "y", "ไม่"]];
const path = links.map(([f, t, l]) => {
  const [x1, y1] = nodes[f], [x2, y2] = nodes[t], ym = (y1 + 40 + y2 - 30) / 2;
  return `<path d="M${x1} ${y1}V${ym}H${x2}V${y2 - 34}" fill="none" stroke="${K}" stroke-width="2"/><path d="M${x2 - 7} ${y2 - 42}L${x2} ${y2 - 32}L${x2 + 7} ${y2 - 42}" fill="none" stroke="${K}" stroke-width="2"/><rect x="${(x1 + x2) / 2 - 22}" y="${ym - 14}" width="44" height="28" rx="14" fill="${l === "ใช่" ? R : K}"/>`;
}).join("");
const linkTags = links.map(([f, t, l]) => { const [x1, y1] = nodes[f], [x2, y2] = nodes[t], ym = (y1 + 40 + y2 - 30) / 2; return `<b class="mg-yn" aria-hidden="true" style="left:${(x1 + x2) / 2 - 22}px;top:${ym - 14}px">${l}</b>`; }).join("");

// shopping cut-outs
const items = [
  [180, 260, `<path d="M-70 -40H70C66 20 40 56 0 56S-66 20 -70 -40Z" fill="#9aa58c"/><ellipse cy="-40" rx="70" ry="14" fill="#c7ceb6"/><path d="M68 -24C110 -24 110 30 56 24" stroke="#9aa58c" stroke-width="12" fill="none"/>`, "ถ้วยชาเคลือบขี้เถ้า", "450"],
  [470, 300, `<path d="M-26 -150H26C22 -110 20 -90 40 -50C80 20 60 110 0 120C-60 110 -80 20 -40 -50C-20 -90 -22 -110 -26 -150Z" fill="${B}"/><ellipse cy="-150" rx="26" ry="7" fill="#6a68d6"/><path d="M-50 0H50" stroke="${Y}" stroke-width="8"/>`, "แจกันคอยาว", "1,280"],
  [760, 250, `<circle r="104" fill="${W}" stroke="#d9cfc6" stroke-width="2"/><circle r="74" fill="none" stroke="${B}" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${r(88 * Math.cos(i * 0.5236))}" cy="${r(88 * Math.sin(i * 0.5236))}" r="5" fill="${B}"/>`).join("")}<circle r="26" fill="none" stroke="${B}" stroke-width="3"/>`, "จานลายครามใหม่", "690"],
  [1040, 300, `<path d="M-80 -20C-80 -80 80 -80 80 -20C80 50 50 80 0 80S-80 50 -80 -20Z" fill="#b8643f"/><path d="M78 -10C110 -20 124 -50 140 -70" stroke="#b8643f" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M-78 -30C-120 -30 -120 40 -72 30" stroke="#b8643f" stroke-width="10" fill="none"/><ellipse cy="-64" rx="40" ry="10" fill="#8f4a2c"/><circle cy="-80" r="10" fill="#8f4a2c"/>`, "กาน้ำชาดินเผา", "1,850"],
  [330, 520, `<path d="M-90 -20H90C84 40 50 70 0 70S-84 40 -90 -20Z" fill="${R}"/><ellipse cy="-20" rx="90" ry="20" fill="#e07a8d"/><ellipse cy="-20" rx="70" ry="12" fill="#a8344b"/>`, "ชามข้าวสีชมพู", "380"],
];

export default {
  id, name: "Magazine Cover", category: "lifestyle", register: "storytelling", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Infant:ital,wght@0,500;0,700;1,500&family=Noto+Serif+Thai:wght@500;700;900&family=Anuphan:wght@400;500;600&display=swap",
  icons: [["book-open-text", "regular"]],
  routing: {
    useWhen: "นิตยสาร ฉบับพิเศษ รายงานไลฟ์สไตล์ เปิดตัวแบรนด์ที่อยากเล่าเหมือนพลิกเล่ม",
    fonts: "Cormorant Infant EN · Noto Serif Thai หัวเรื่อง + Anuphan เนื้อความ TH",
    grammar: "ทุกหน้าเป็นหน้านิตยสารต่างชนิด ปกจริงที่หัวหนังสืออยู่หลังภาพคน สารบัญ สเปรดเปิดเรื่องคร่อมสันกลาง สัมภาษณ์สลับซ้ายขวา แบบทดสอบลูกศร หน้าช้อปปิ้ง คอลัมน์ ปกหลังโฆษณา",
    avoid: "หน้าที่หน้าตาซ้ำกัน การ์ดเรียงแถว และกราฟธุรกิจ",
  },
  css: shellCss(id, { a1: R, a2: B, a3: Y, bg0: P, bg1: W, ink: K, muted: "#5f5160", line: "rgba(48,36,58,.18)", soft: L },
    { display: '"Noto Serif Thai","Cormorant Infant",serif', stage: 680, sans: '"Anuphan","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{top:16px;left:48px;right:auto}
html${S}${S} .ro .header{left:auto;right:48px}
html${S}${S} .footer{height:40px;left:48px;right:auto;font-size:13px}
html${S}${S} .ro .footer{left:auto;right:48px}
${S} .header .mark{width:24px;height:24px;color:${R}}
${S} .brand-text strong{font:700 14px/1.3 "Cormorant Infant","Noto Serif Thai",serif;letter-spacing:.18em}
${S} .brand-text span{font-size:13px;text-transform:none;letter-spacing:0;color:#5f5160}
${S} h1{font-size:58px;font-weight:900;line-height:1.36}
${S} h2{font-size:44px;font-weight:900;line-height:1.38}
${S} h3{font-size:20px;font-weight:700;color:${R}}
${S} p{font-size:17px}
${S} .en{font:italic 500 20px/1.4 "Cormorant Infant","Noto Serif Thai",serif;letter-spacing:.06em;color:${R}}
@keyframes mgIn{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:mgIn;animation-duration:.7s}

/* 1 · cover */
${S} .mg1{--slide-bg:${L}}
${S} .mg-cov{left:0;top:0;width:1280px;height:680px}
${S} .mg-cl{width:300px}
${S} .mg-cl h2{font-size:34px;color:${K}}
${S} .mg-cl p{font-size:17px;margin-top:4px}
${S} .mg-cl+.mg-cl{border-top:3px solid ${K};padding-top:14px}
${S} .mg-big{left:48px;top:270px}
${S} .mg-big h1{font-size:52px;color:${R};margin-bottom:12px}
${S} .mg-bar{left:48px;top:562px;width:180px;padding:10px 12px;background:#fff;text-align:center}
${S} .mg-bar svg{width:156px;height:46px}
${S} .mg-bar p{font-size:13px;line-height:1.4}
/* 2 · contents */
${S} .mg-still{left:810px;top:0;width:470px;height:680px}
${S} .mg-toc{left:60px;top:200px;width:700px;columns:2;column-gap:44px}
${S} .mg-toc p{break-inside:avoid;margin:0 0 22px;font-size:17px;line-height:1.6}
${S} .mg-toc b{float:left;font:700 54px/1 "Cormorant Infant","Noto Serif Thai",serif;color:${R};margin:2px 12px 0 0}
${S} .mg-toc strong{display:block;font-family:var(--display);font-weight:700}
${S} .mg-h2{left:60px;top:70px;width:700px}
${S} .mg-h2 h2{font-size:48px}
/* 3 · opener spread */
${S} .mg-fold{left:600px;top:0;width:80px;height:680px;background:linear-gradient(90deg,rgba(48,36,58,0),rgba(48,36,58,.14) 50%,rgba(48,36,58,0))}
${S} .mg-wh{left:0;top:0;width:640px;height:680px}
${S} .mg-hl{left:330px;top:56px;width:900px}
${S} .mg-hl h2{font-size:170px;line-height:1.38;color:${K}}
${S} .mg-dk{left:700px;top:380px;width:520px}
${S} .mg-dk p{font-size:18px}
${S} .mg-dk .by{font-size:15px;color:#5f5160;margin-top:10px}
/* 4 · interview */
${S} .mg-q{width:560px}
${S} .mg-q h3{font-size:28px;font-family:var(--display)}
${S} .mg-q::before{content:"Q";position:absolute;left:-40px;top:-8px;font:700 36px/1.2 "Cormorant Infant","Noto Serif Thai",serif;color:${R}}
${S} .mg-a{width:620px;padding-left:22px;border-left:4px solid ${Y}}
${S} .mg-a p{font-size:19px;line-height:1.6}
${S} .mg-ih{left:48px;top:60px;width:500px}
/* 5 · quiz */
${S} .mg-hot{left:60px;top:130px;width:500px;display:grid;grid-template-columns:1fr 1fr;gap:0 26px}
${S} .mg-hot ul{list-style:none;margin:0;padding:0}
${S} .mg-hot li{padding:10px 0;border-bottom:2px dotted rgba(48,36,58,.35);font-size:16px}
${S} .mg-hot h3{font:700 36px/1.3 "Cormorant Infant","Noto Serif Thai",serif;letter-spacing:.1em;color:${R};padding-bottom:6px;border-bottom:4px solid currentColor}
${S} .mg-hot div+div h3{color:${B}}
${S} .mg-path{left:0;top:0;width:1280px;height:680px}
${S} .mg-nd{width:200px;padding:10px 12px;text-align:center;font-size:16px;font-weight:500;line-height:1.5;background:${W};border:2px solid ${K}}
${S} .mg-nd.res{background:${Y};border-color:${Y};font-family:var(--display);font-weight:700;font-size:17px}
${S} .mg-yn{width:44px;text-align:center;font-size:14px;line-height:28px;color:#fff}
${S} .mg-qh{left:60px;top:40px;width:520px}
${S} .mg-res{left:680px;top:560px;width:560px;font-size:15px;color:#5f5160}
/* 6 · shopping */
${S} .mg-shop{left:0;top:0;width:1280px;height:680px}
${S} .mg-pb{width:120px;height:120px;border-radius:50%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:${Y};padding:10px}
${S} .mg-pb b{font:700 24px/1.3 "Cormorant Infant","Noto Serif Thai",serif}
${S} .mg-pb span{font-size:13px;line-height:1.35}
${S} .mg-pb.m{background:${R};color:#fff}
${S} .mg-sh{left:860px;top:470px;width:380px}
/* 7 · column */
${S} .mg-band{left:0;top:0;width:200px;height:680px;background:${B}}
${S} .content .mg-rot{left:-200px;top:240px;width:600px;height:200px;display:flex;align-items:center;justify-content:center;background:${B};transform:rotate(-90deg);font:700 54px/1.2 "Cormorant Infant","Noto Serif Thai",serif;color:${W};text-align:center;letter-spacing:.04em}
${S} .mg-col{left:260px;top:210px;width:640px;columns:2;column-gap:36px}
${S} .mg-col p{font-size:16px;margin-bottom:12px}
${S} .mg-col p:first-child::first-letter{float:left;font:900 64px/1 var(--display);color:${R};margin:6px 8px 0 0}
${S} .mg-ch{left:260px;top:70px;width:640px}
${S} .mg-pq{left:950px;top:200px;width:280px;padding-top:16px;border-top:6px solid ${R}}
${S} .mg-pq p{font:700 30px/1.5 var(--display);color:${R}}
/* 8 · back cover */
${S} .mg8{--slide-bg:${Y}}
${S} .mg-ad{left:0;top:0;width:1280px;height:680px}
${S} .mg-adt{left:640px;top:150px;width:560px}
${S} .mg-adt h2{font-size:60px;color:${K}}
${S} .mg-adt .en{margin-bottom:10px}
html${S}${S} .mg8 .header{--hdr-muted:${K};--hdr-ink:${K}}
html${S}${S} .mg8 .brand-text span{color:${K}}
${S} .mg-adt p{margin-top:16px;font-size:18px}

@media(max-width:720px){
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .mg-cov{height:auto;aspect-ratio:1280/680;padding:0;order:-1;overflow:hidden}
  ${S} .mg-bar{margin:0 22px}
  ${S} .mg-still{height:260px;padding:0;overflow:hidden}
  ${S} .mg-toc{columns:1}
  ${S} .mg-fold{display:none}
  ${S} .mg-wh{height:280px;padding:0}
  ${S} .mg-hl h2{font-size:56px}
  ${S} .mg-q::before{display:none}
  ${S} .content>.mg-a{margin:0 22px 8px}
  ${S} .mg-hot{grid-template-columns:1fr}
  ${S} .mg-path{display:none}
  ${S} .mg-nd{margin:6px 22px;width:auto!important}
  ${S} .mg-yn{display:none}
  ${S} .mg-shop{height:340px;padding:0}
  ${S} .mg-pb{width:auto!important;height:auto;border-radius:30px;margin:6px 22px;flex-direction:row;gap:10px;justify-content:flex-start}
  ${S} .mg-band{display:none}
  ${S} .content>p.mg-rot{transform:none;height:auto;font-size:30px;justify-content:flex-start;margin:0 0 10px}
  ${S} .mg-col{columns:1}
  ${S} .mg-ad{height:300px;padding:0;order:2;overflow:hidden}
  ${S} .mg-adt h2{font-size:38px}
}
`,
  slides: [
    s(1, "ปก", `
<svg class="d mg-cov" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="1280" height="680" fill="${L}"/><text x="640" y="262" text-anchor="middle" font-family="Cormorant Infant,serif" font-weight="700" font-size="300" letter-spacing="10" fill="${R}">FORM</text>${sil}</svg>
<div class="mg-cl" style="left:48px;top:110px" data-animate><p class="en">Cover story</p></div>
<div class="mg-big"><h1 data-words>มายากับดิน</h1><p data-animate style="width:300px">มายา ศรีวงศ์ ช่างปั้นที่รอเตาเย็นสามวันก่อนเปิดดู</p></div>
<div class="mg-cl" style="left:48px;top:446px" data-animate><h2>20 ร้าน</h2><p>เซรามิกน่าแวะ ลำปาง–เชียงใหม่</p></div>
<div class="mg-cl" style="left:940px;top:300px;text-align:right" data-animate><h2>ถ้วยแบบไหนคือคุณ</h2><p>แบบทดสอบเดินตามลูกศร</p></div>
<div class="mg-cl" style="left:940px;top:470px;width:300px;text-align:right" data-animate><h2>โต๊ะกินข้าว</h2><p>หัวใจของบ้านหลังเล็กในแพร่</p></div>
<div class="mg-bar"><svg viewBox="0 0 ${bars.w} 60" aria-hidden="true"><path d="${bars.d}" stroke="${K}" stroke-width="2"/></svg><p>ฉบับ 18 · เม.ย.–มิ.ย. 2570 · 120 บาท</p></div>`),
    s(2, "สารบัญ", `
<svg class="d mg-still" data-animate viewBox="0 0 470 680" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ภาพหุ่นนิ่ง แจกัน ถ้วย และจานบนโต๊ะ">${still}</svg>
<div class="mg-h2"><p class="en">Contents · Issue 18</p><h2 data-words>ในเล่มนี้</h2></div>
<div class="mg-toc" data-animate>${toc.map(([n, t, d]) => `<p><b>${n}</b><strong>${t}</strong>${d}</p>`).join("")}</div>`),
    s(3, "เรื่องจากปก", `
<svg class="d mg-wh" data-animate viewBox="0 0 640 680" aria-hidden="true">${wheel}</svg>
<i class="mg-fold" aria-hidden="true"></i>
<p class="en" style="left:100px;top:40px;width:500px">Cover story · pages 22–23</p>
<div class="mg-hl"><h2 data-words>ดินจำมือ</h2></div>
<div class="mg-dk" data-animate><p>มายา ศรีวงศ์ ปั้นถ้วยวันละสี่สิบใบ แต่เก็บไว้ขายเพียงสิบใบ ที่เหลือกลับไปเป็นดินอีกครั้ง</p><p class="by">เรื่อง ณิชา รุ่งเรือง · ภาพประกอบ กองบรรณาธิการ</p></div>`),
    s(4, "สัมภาษณ์", `
<div class="mg-ih"><p class="en">Interview</p><h2 data-words>สามคำถาม<br>ถึงคนทำถ้วย</h2></div>
<div class="mg-q" style="left:640px;top:70px" data-animate><h3>ทำไมต้องรอเตาเย็นสามวัน</h3></div>
<div class="mg-a" style="left:600px;top:118px" data-animate><p>ถ้าเปิดเร็ว เคลือบจะร้าวเป็นเส้นเล็ก ๆ บางคนชอบ แต่ฉันอยากให้ถ้วยใช้ได้สิบปี</p></div>
<div class="mg-q" style="left:88px;top:270px" data-animate><h3>ถ้วยที่ไม่เท่ากันขายยากไหม</h3></div>
<div class="mg-a" style="left:48px;top:318px" data-animate><p>ช่วงแรกขายยาก ตอนนี้ลูกค้าถามหาใบที่เบี้ยว เพราะจับแล้วรู้ว่ามีคนทำ ปีที่แล้วส่งไปญี่ปุ่น 600 ใบ</p></div>
<div class="mg-q" style="left:640px;top:440px" data-animate><h3>อยากให้คนอ่านทำอะไรหลังจบเรื่องนี้</h3></div>
<div class="mg-a" style="left:600px;top:488px" data-animate><p>ใช้ถ้วยที่มีอยู่ให้บ่อยขึ้น ถ้วยที่เก็บในตู้ไม่ได้ทำงานของมัน</p></div>`),
    s(5, "แบบทดสอบ", `
<div class="mg-qh"><p class="en">Hot or not · quiz</p><h2 data-words>คุณสะสมถ้วยแบบไหน</h2></div>
<div class="mg-hot" data-animate><div><h3>HOT</h3><ul><li>ถ้วยที่ขอบไม่เท่ากัน</li><li>เคลือบขี้เถ้าไม้ลำไย</li><li>ก้นถ้วยมีลายเซ็นช่าง</li><li>จานที่ซ้อนแล้วไม่สนิท</li></ul></div><div><h3>NOT</h3><ul><li>ชุดหกใบลายเหมือนกัน</li><li>สีเคลือบสะท้อนแสงจ้า</li><li>ถ้วยที่ไม่กล้าใช้จริง</li><li>ซื้อเพราะลดราคา</li></ul></div></div>
<svg class="d mg-path" viewBox="0 0 1280 680" role="img" aria-label="แผนผังคำถาม เริ่มที่การจับถ้วยร้อน แยกไปสามผลลัพธ์ นักสะสมเคลือบ สายใช้งานทุกวัน และนักจัดโต๊ะ"><path d="M640 40V640" stroke="${K}" stroke-opacity=".15"/>${path}</svg>
${Object.entries(nodes).map(([k, [x, y, t]]) => `<div class="mg-nd${"xyz".includes(k) ? " res" : ""}" style="left:${x - 100}px;top:${y - 30}px" data-animate>${t}</div>`).join("")}
${linkTags}
<p class="mg-res" data-animate>เฉลยละเอียดของทั้งสามแบบอยู่หน้า 37 พร้อมร้านที่เหมาะกับแต่ละคน</p>`),
    s(6, "ของน่าใช้", `
<svg class="d mg-shop" data-animate viewBox="0 0 1280 680" role="img" aria-label="ของห้าชิ้นวางกระจาย ถ้วยชา แจกัน จาน กาน้ำ และชาม">${items.map(([x, y, g], i) => `<ellipse cx="${x + 10}" cy="${y + (i === 2 ? 100 : 80)}" rx="${i === 2 ? 100 : 80}" ry="14" fill="${K}" opacity=".1"/><g transform="translate(${x} ${y}) rotate(${[-6, 4, 0, -3, 5][i]})">${g}</g>`).join("")}</svg>
<div style="left:48px;top:76px;width:560px"><p class="en">Shopping · page 12</p><h2 data-words>ของน่าใช้ฤดูร้อนนี้</h2></div>
${items.map(([x, y, , n, p], i) => `<div class="mg-pb${i % 2 ? " m" : ""}" style="left:${x + [-150, 50, 60, 70, 70][i]}px;top:${y + [70, -190, -150, -170, -120][i]}px" data-animate><b>${p}</b><span>บาท · ${n}</span></div>`).join("")}
<p class="mg-sh" data-animate>ทุกชิ้นสั่งได้ที่โรงเตาริมวัง ลำปาง ส่งฟรีเมื่อสั่งครบ 1,500 บาท</p>`),
    s(7, "คอลัมน์", `
<i class="mg-band" aria-hidden="true"></i>
<p class="mg-rot" lang="en">Clay remembers every hand</p>
<div class="mg-ch"><p class="en">Column · ช้าให้เป็น</p><h2 data-words>รอยนิ้วบนขอบชาม</h2><p style="font-size:15px;color:#5f5160">ภาณุ ทองดี</p></div>
<div class="mg-col" data-animate><p>ชามใบแรกที่ผมซื้อจากมายามีรอยนิ้วโป้งตรงขอบ ผมคิดว่าเป็นตำหนิ จึงหมุนให้รอยนั้นหันเข้าผนังทุกครั้งที่วาง</p><p>สามเดือนต่อมาผมรู้ว่ามือขวาจับชามตรงรอยนั้นพอดีทุกเช้า รอยนั้นถูกทำไว้ให้มือ ไม่ได้มีไว้ให้ตามอง</p><p>ช่างปั้นในลำปางบอกผมว่าดินจำแรงกดได้แม้เผาที่ 1,250 องศา สิ่งที่หายไปมีเพียงน้ำ ส่วนท่าทางของคนปั้นยังอยู่</p><p>ฉบับหน้าผมจะไปดูเตาฟืนที่แพร่ ซึ่งเปิดเตาปีละสองครั้ง และต้องจองถ้วยล่วงหน้าหกเดือน</p></div>
<div class="mg-pq" data-animate><p>รอยนั้นถูกทำไว้ให้มือ ไม่ได้มีไว้ให้ตามอง</p></div>`),
    s(8, "ปกหลัง", `
<svg class="d mg-ad" data-animate viewBox="0 0 1280 680" aria-hidden="true"><rect width="1280" height="680" fill="${Y}"/><circle cx="320" cy="360" r="250" fill="${R}"/><path d="M220 560C170 480 170 330 240 250C254 232 256 206 246 180H394C384 206 386 232 400 250C470 330 470 480 420 560Z" fill="${W}"/><ellipse cx="320" cy="180" rx="74" ry="14" fill="#e8dccd"/><path d="M200 400H440" stroke="${B}" stroke-width="16"/><path d="M188 450H452" stroke="${B}" stroke-width="5"/></svg>
<div class="mg-adt"><p class="en">Advertisement</p><h2 data-words>ปั้นถ้วยใบแรก<br>ที่โรงเตาริมวัง</h2><p data-animate>คอร์สสุดสัปดาห์ 2 วัน 3,500 บาท รวมดินและการเผา<br>รอบแรกเริ่มวันเสาร์ที่ 5 มิถุนายน 2570 · รับ 12 คน</p></div>`),
  ].join("\n"),
};
