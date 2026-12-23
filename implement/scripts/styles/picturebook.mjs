// Picture book: every slide is an open double page with one full-bleed drawn scene and the book fold down the middle.
// One or two big sentences sit in the empty sky or ground; their position follows the picture, never a grid.
import { shellCss, slide } from "./_shell.mjs";
const id = "picturebook", S = `[data-style="${id}"]`;
const O = "#f97316", B = "#2563eb", Y = "#facc15", P = "#fff7ed", I = "#24324a", SKIN = "#f8cfa6";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "pb " + cls, brand: "LITTLE LANTERN · ตัวอย่าง", section, foot: "ข้าวปั้นกับโคมดวงเล็ก · หนังสือภาพสมมติ", n, total: N }, body, n === 1);
const use = (ref, x, y, k = 1, extra = "") => `<use href="#${ref}" transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ""}"${extra}/>`;
const star = (r1, r2) => Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? r2 : r1, a = (i / 10) * 2 * Math.PI - Math.PI / 2; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(" ");
const stars = (n, h, c = "#fef9c3") => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 263 + 41) % 1280}" cy="${((i * 131) % h) + 12}" r="${1.5 + (i % 3)}" fill="${c}"/>`).join("");
// shared drawings, defined once in the cover svg and reused
const DEFS = `
<g id="pbGirl" stroke="${I}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M-9-42V-6M9-42V-6" stroke-width="6"/><path d="M-12-4h-10M12-4h10" stroke-width="8"/>
<path d="M-14-92-36-58M14-92 38-118" stroke-width="6"/>
<path d="M-34-40-16-100H16L34-40z" fill="${O}"/><path d="M-16-100 0-84 16-100" fill="none" stroke="#fff" stroke-width="3"/>
<circle cy="-124" r="25" fill="${SKIN}"/><path d="M-27-116C-32-158 32-158 27-116V-102C22-124 8-134-2-130C-12-136-22-126-27-102z" fill="${I}"/>
<circle cx="-8" cy="-120" r="3" fill="${I}" stroke="none"/><circle cx="8" cy="-120" r="3" fill="${I}" stroke="none"/><circle cx="-15" cy="-111" r="4" fill="#fb7185" stroke="none" opacity=".55"/><circle cx="15" cy="-111" r="4" fill="#fb7185" stroke="none" opacity=".55"/><path d="M-6-108q6 5 12 0" fill="none" stroke-width="3"/>
<path d="M38-118 60-152" stroke="#92400e" stroke-width="4"/><path d="M60-152v14" stroke-width="2"/><circle cx="60" cy="-126" r="28" fill="#fde68a" stroke="none" opacity=".5"/><rect x="51" y="-138" width="18" height="24" rx="7" fill="${Y}"/></g>
<g id="pbTree" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"><path d="M-9 0V-70h18V0z" fill="#92400e"/><circle cx="-26" cy="-86" r="34" fill="#4d9a3a"/><circle cx="24" cy="-92" r="36" fill="#5fb04a"/><circle cy="-128" r="38" fill="#6cc04f"/></g>
<path id="pbCloud" d="M-70 0a30 30 0 0 1 22-42a38 38 0 0 1 70-8a30 30 0 0 1 48 30a20 20 0 0 1 0 20z" fill="#fff" stroke="${I}" stroke-width="3"/>
<g id="pbFish" stroke="${I}" stroke-width="3" stroke-linejoin="round"><path d="M-30 0q30-26 56 0q-26 26-56 0z" fill="currentColor"/><path d="M-28 0-46-14v28z" fill="currentColor"/><circle cx="14" cy="-4" r="3" fill="${I}" stroke="none"/></g>
<polygon id="pbStar" points="${star(26, 11)}" fill="${Y}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`;

// counting page: object size grows with the number
const kite = `<path d="M0-40 28 0 0 40-28 0z" fill="${O}" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0-40V40M-28 0h56" stroke="${I}" stroke-width="2"/><path d="M0 40q-12 20 4 36t-4 36" fill="none" stroke="${I}" stroke-width="2.5"/><path d="M-8 66l16-8v16zM-6 98l14-8v16z" fill="${B}"/>`;
const boat = `<path d="M-42 0H42L28 24H-28z" fill="${B}" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 0V-50L32-6z" fill="#fff" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"/>`;
const flower = `<path d="M0 10v46" stroke="#3f8f2f" stroke-width="5"/><path d="M0 40q16-16 26-6q-12 14-26 6z" fill="#5fb04a" stroke="${I}" stroke-width="2.5"/>${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * Math.PI; return `<ellipse cx="${(17 * Math.cos(a)).toFixed(1)}" cy="${(17 * Math.sin(a)).toFixed(1)}" rx="11" ry="7" transform="rotate(${i * 45} ${(17 * Math.cos(a)).toFixed(1)} ${(17 * Math.sin(a)).toFixed(1)})" fill="${Y}" stroke="${I}" stroke-width="2.5"/>`; }).join("")}<circle r="11" fill="#92400e" stroke="${I}" stroke-width="2.5"/>`;
const count = [
  { x: 130, k: 0.8, item: kite, at: [[0, 300]], n: 1, t: "ว่าวของคุณตา" },
  { x: 340, k: 0.9, item: boat, at: [[0, 240], [0, 360]], n: 2, t: "เรือกระดาษ" },
  { x: 575, k: 1, item: `<use href="#pbFish" color="#fb923c"/>`, at: [[0, 200], [0, 300], [0, 400]], n: 3, t: "ปลาในคูน้ำ" },
  { x: 835, k: 1.1, item: flower, at: [[-46, 210], [46, 250], [-46, 340], [46, 380]], n: 4, t: "ดอกทานตะวัน" },
  { x: 1115, k: 1.25, item: `<use href="#pbStar"/>`, at: [[0, 170], [-60, 250], [60, 250], [-38, 350], [38, 350]], n: 5, t: "ดาวดวงแรก" },
];
// path page: five stops, the road runs through them
const stops = [[130, 590], [370, 430], [640, 540], [880, 330], [1140, 190]];
const road = `M${stops[0]} C250 560 260 440 ${stops[1]} S560 560 ${stops[2]} S760 360 ${stops[3]} S1020 200 ${stops[4]}`;
// sea page: depth bands
const bands = [[110, 230, "#a5e4fb"], [230, 360, "#4fb6e8"], [360, 500, "#1d6fa8"], [500, 680, "#0b2a4a"]];

export default {
  id, name: "Children Picture Book", category: "education", register: "education", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["book-open-text", "fill"]],
  routing: {
    useWhen: "นิทานภาพ สื่อการอ่านสำหรับเด็กเล็ก กิจกรรมห้องสมุด หรือเล่าเรื่องง่าย ๆ ให้ครอบครัวฟังด้วยกัน",
    fonts: "Baloo 2 EN · Noto Sans Thai TH",
    grammar: "ภาพวาดเต็มหน้าแบบหนังสือเปิด มีรอยพับกลางหน้า ประโยคใหญ่หนึ่งถึงสองประโยควางในท้องฟ้าหรือพื้นดินที่ว่าง ประตูพับเปิดทายคำตอบ",
    avoid: "ตาราง ตัวเลขหนาแน่น และศัพท์เทคนิค",
  },
  css: shellCss(id, { a1: O, a2: B, a3: Y, bg0: P, bg1: "#fffefa", ink: I, muted: "#5f6c7f", line: "rgba(36,50,74,.18)", soft: "#ffe9c7" },
    { display: '"Baloo 2","Noto Sans Thai",sans-serif', stage: 680, sans: '"Noto Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:28px;top:22px;height:auto;padding:6px 16px 6px 6px;background:${P};border-radius:999px;box-shadow:0 3px 0 rgba(36,50,74,.18)}
${S} .header .brand{gap:8px}
${S} .header .mark{width:30px;height:30px;border-radius:50%;background:${O};color:#fff}
${S} .brand-text{display:flex;gap:10px;align-items:baseline}
${S} .brand-text strong{font:800 15px/1.3 "Baloo 2","Noto Sans Thai",sans-serif;letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{left:0;right:0;width:auto;justify-content:center;gap:28px;background:${P};color:${I}}
${S} .footer span:last-child{font:800 16px/1.3 "Baloo 2","Noto Sans Thai",sans-serif}
${S} .content::after{content:"";position:absolute;left:600px;top:0;width:80px;height:100%;background:linear-gradient(90deg,rgba(36,50,74,0),rgba(36,50,74,.13) 50%,rgba(36,50,74,0));pointer-events:none}
${S} .scene{left:0;top:0;width:1280px;height:680px}
${S} h1{font-size:68px;font-weight:700}
${S} h2{font-size:46px;font-weight:700}
${S} .content p{font-size:20px;line-height:1.6}
${S} .content .lt,${S} .content .lt p{color:#fff}
${S} .content .big{font:800 var(--fs) / 1.3 "Baloo 2","Noto Sans Thai",sans-serif;color:var(--c)}
@keyframes pbIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:pbIn;animation-duration:.9s}
@keyframes pbTw{50%{opacity:.25}}
${S} .slide.active .tw circle:nth-child(3n){animation:pbTw 3s ease-in-out infinite}
/* counting */
${S} .cn{top:428px;text-align:center}
${S} .cn p{font-size:18px;font-weight:600}
${S} .cn p:not(.big){margin-top:20px}
/* flap doors */
${S} .flip.dr{border-radius:14px 14px 6px 6px}
${S} .dr>span{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;padding:12px;border:3.5px solid ${I};border-radius:inherit;text-align:center;font-size:17px;line-height:1.5}
${S} .dr .flip-front{background:var(--c);color:#fff;font-weight:700;box-shadow:inset 0 0 0 10px rgba(255,255,255,.18)}
${S} .dr .flip-front i{width:14px;height:14px;border-radius:50%;background:${Y};border:3px solid ${I}}
${S} .dr .flip-back{background:#fffbeb;color:${I}}
/* sea */
${S} .content .dp{left:40px;width:120px;font:800 26px/1.3 "Baloo 2","Noto Sans Thai",sans-serif}
${S} .fx{left:170px;width:470px}
${S} .content .fx p{font-size:18px}
/* path */
${S} .stop{width:210px}
${S} .stop b{display:block;font:800 22px/1.3 "Baloo 2","Noto Sans Thai",sans-serif;color:#1d4ed8}
${S} .content .stop p{font-size:17px;line-height:1.45}

@media(max-width:720px){
  ${S} .content::after{display:none}
  ${S} .content>.scene{height:auto;aspect-ratio:1280/680;padding:0;order:-1}
  ${S} .content>.scene.tall{aspect-ratio:auto;height:300px}
  ${S} h1{font-size:44px}${S} h2{font-size:32px}
  ${S} .content .lt,${S} .content .lt p{color:${I}}
  ${S} .cn p:not(.big){margin-top:0}${S} .content>.cn{display:flex;gap:14px;align-items:baseline;padding:10px 22px}
  ${S} .content .big{font-size:44px!important}
  ${S} .content>.dr{margin:8px 22px;min-height:120px}
  ${S} .content>.dp{padding:14px 22px 0}
  ${S} .content>.fx{padding-top:0}
  ${S} .content>.stop{padding:6px 22px}
}
`,
  slides: [
    s(1, "", "ปกหน้า", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true"><defs>${DEFS}<linearGradient id="pbS1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#3f63c2"/></linearGradient><path id="pbArc" d="M330 214Q640 24 950 214"/></defs>
<rect width="1280" height="680" fill="url(#pbS1)"/><g class="tw">${stars(46, 420)}</g>
<circle cx="1080" cy="130" r="62" fill="#fef3c7"/><circle cx="1058" cy="114" r="10" fill="#fde68a"/><circle cx="1098" cy="150" r="14" fill="#fde68a"/>
<path d="M0 470C220 400 420 430 640 470S1040 380 1280 420V680H0z" fill="#355f86"/>
<path d="M0 540C260 470 500 500 760 540S1100 470 1280 500V680H0z" fill="#2c5a52"/>
<g stroke="${I}" stroke-width="3" stroke-linejoin="round"><path d="M930 472h96v-56h-96z" fill="#fde7c4"/><path d="M918 420l60-44 60 44z" fill="${O}"/><rect x="964" y="432" width="26" height="22" fill="${Y}"/></g>
${use("pbTree", 1130, 500, 0.8)}${use("pbTree", 120, 540, 0.7)}
<path d="M0 640C200 560 420 560 560 600S900 650 1280 620V680H0z" fill="#22463f"/>
${use("pbGirl", 300, 630, 1.5)}${[[470, 470], [530, 520], [420, 420], [600, 500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fde68a" opacity=".45"/><circle cx="${x}" cy="${y}" r="4" fill="${Y}"/>`).join("")}
<text font-family="Baloo 2" font-weight="800" font-size="62" letter-spacing="6" fill="${Y}" text-anchor="middle"><textPath href="#pbArc" startOffset="50%">LITTLE LANTERN</textPath></text></svg>
<h1 class="lt" style="left:0;top:206px;width:1280px;text-align:center" data-words>ข้าวปั้นกับโคมดวงเล็ก</h1>
<p class="lt" style="left:340px;top:310px;width:600px;text-align:center" data-animate>หนังสือภาพอ่านก่อนนอน สำหรับเด็ก 4–6 ขวบ<br>ห้องสมุดตำบลบ้านทุ่งฝ้าย</p>`),

    s(2, "", "หน้า 2–3", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="1280" height="680" fill="#fde7c4"/><circle cx="1110" cy="150" r="74" fill="#fdba74"/>${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI; return `<path d="M${(1110 + 92 * Math.cos(a)).toFixed(0)} ${(150 + 92 * Math.sin(a)).toFixed(0)}L${(1110 + 118 * Math.cos(a)).toFixed(0)} ${(150 + 118 * Math.sin(a)).toFixed(0)}" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}
${use("pbCloud", 780, 120, 1.1)}${use("pbCloud", 560, 440, 0.7)}
<path d="M0 520C300 470 700 500 1280 460V680H0z" fill="#a3d977" stroke="${I}" stroke-width="3"/>
<path d="M660 680C700 620 760 600 800 600" fill="none" stroke="#e8c99a" stroke-width="40"/>
<g stroke="${I}" stroke-width="3.5" stroke-linejoin="round"><rect x="760" y="380" width="300" height="200" fill="#fff3e0"/><path d="M730 384 910 250 1090 384z" fill="${O}"/><rect x="990" y="280" width="34" height="60" fill="#c2410c"/>
<rect x="780" y="470" width="70" height="110" rx="8" fill="${B}"/><circle cx="836" cy="528" r="5" fill="${Y}"/>
<rect x="900" y="430" width="110" height="80" fill="#bfe3ff"/><path d="M955 430v80M900 470h110" fill="none"/></g>
${use("pbTree", 1180, 520, 1.1)}${use("pbGirl", 700, 610, 1.15)}
<g stroke="${I}" stroke-width="3" stroke-linejoin="round"><ellipse cx="520" cy="590" rx="30" ry="22" fill="#fff"/><circle cx="548" cy="566" r="14" fill="#fff"/><path d="M548 552l4-10 6 10z" fill="#ef4444"/><path d="M562 566l10 3-10 4z" fill="${Y}"/><path d="M510 612v12M528 612v12"/></g></svg>
<div style="left:72px;top:110px;width:560px"><h2 data-words>เช้าวันเสาร์<br>ข้าวปั้นตื่นก่อนไก่ขัน</h2><p style="margin-top:14px" data-animate>เธอถือโคมดวงเล็กออกไปทักทายบ้านทุ่งฝ้าย โคมยังง่วง แสงจึงจาง ๆ</p></div>`),

    s(3, "", "หน้า 4–5", `
<svg class="d scene" viewBox="0 0 1280 680" role="img" aria-label="นับของ ว่าว 1 ตัว เรือกระดาษ 2 ลำ ปลา 3 ตัว ดอกทานตะวัน 4 ดอก ดาว 5 ดวง แต่ละกลุ่มใหญ่ขึ้นตามจำนวน">
<rect width="1280" height="680" fill="#fef6e4"/><path d="M0 620C400 590 900 600 1280 580V680H0z" fill="#cde8b0"/>
${count.map((c) => c.at.map(([dx, y]) => `<g transform="translate(${c.x + dx} ${y - 30}) scale(${c.k})">${c.item}</g>`).join("")).join("")}</svg>
<h2 style="left:330px;top:24px;width:620px;text-align:center;font-size:40px" data-words>ระหว่างทาง <span class="nobr">ข้าวปั้นนับได้…</span></h2>
${count.map((c, i) => `<div class="cn" style="left:${c.x - 110}px;width:220px" data-animate><p class="big" style="--fs:${60 + i * 16}px;--c:${i % 2 ? B : "#c2410c"}">${c.n}</p><p>${c.t}</p></div>`).join("")}`),

    s(4, "", "หน้า 6–7", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="1280" height="680" fill="#cfe8ff"/>${use("pbCloud", 260, 500, 0.6)}${use("pbCloud", 1180, 90, 0.7)}
<path d="M0 600C300 580 800 590 1280 570V680H0z" fill="#a3d977" stroke="${I}" stroke-width="3"/>
<g stroke="${I}" stroke-width="4" stroke-linejoin="round"><rect x="1010" y="70" width="46" height="90" fill="#c2410c"/><path d="M450 262 840 70 1230 262z" fill="${O}"/>
<rect x="490" y="262" width="700" height="350" fill="#fff3e0"/>${Array.from({ length: 9 }, (_, i) => `<path d="M490 ${300 + i * 36}h700" stroke="#f1dcc0" stroke-width="3"/>`).join("")}<rect x="490" y="262" width="700" height="350" fill="none"/>
<rect x="526" y="290" width="206" height="166" rx="12" fill="#3b2a1a"/><rect x="738" y="356" width="204" height="256" rx="14" fill="#3b2a1a"/><rect x="948" y="290" width="206" height="166" rx="12" fill="#3b2a1a"/>
<path d="M516 466h226M938 466h226" stroke-width="8" stroke-linecap="round"/></g>
${use("pbGirl", 310, 630, 1.3)}</svg>
<div style="left:64px;top:96px;width:380px"><h2 data-words>ใครอยู่ในบ้าน<br>หลังนี้นะ</h2><p style="margin-top:12px" data-animate>ทายก่อนเปิด แล้วแตะประตูหรือหน้าต่างทีละบาน</p></div>
<button class="flip dr" style="left:532px;top:296px;width:194px;height:154px;--c:${B}" data-animate><span class="flip-front"><i></i>หน้าต่างสีฟ้า</span><span class="flip-back">คุณยายนึ่งข้าวเหนียวอยู่ในครัว</span></button>
<button class="flip dr" style="left:744px;top:362px;width:192px;height:244px;--c:#c2410c" data-animate><span class="flip-front"><i></i>ประตูสีแดง</span><span class="flip-back">ลูกแมวสามตัวนอนเรียงกันบนเสื่อ</span></button>
<button class="flip dr" style="left:954px;top:296px;width:194px;height:154px;--c:#0f766e" data-animate><span class="flip-front"><i></i>หน้าต่างสีเขียว</span><span class="flip-back">คุณตาซ่อมว่าวที่ขาดเมื่อวาน</span></button>`),

    s(5, "", "หน้า 8–9", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="1280" height="110" fill="#fde7c4"/>${bands.map(([a, b, c]) => `<rect y="${a}" width="1280" height="${b - a}" fill="${c}"/>`).join("")}
<path d="M0 112${Array.from({ length: 20 }, () => "q16-10 32 0t32 0").join("")}" fill="none" stroke="#fff" stroke-width="4"/>
<g transform="translate(520 0)"><path d="M60 98h170l-26 26H86z" fill="${O}" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"/>${use("pbGirl", 140, 104, 0.6)}
<path d="M176 12Q260 60 260 120V600" fill="none" stroke="#fef3c7" stroke-width="2.5" stroke-dasharray="6 6"/><circle cx="260" cy="610" r="40" fill="#fde68a" opacity=".35"/><rect x="250" y="598" width="20" height="26" rx="7" fill="${Y}" stroke="${I}" stroke-width="3"/></g>
${[0, 1, 2, 3].map((i) => `<path d="M140 ${[170, 295, 430, 590][i]}h18" stroke="${i < 2 ? I : "#fff"}" stroke-width="4"/>`).join("")}<path d="M150 112V670" stroke="#fff" stroke-width="2" opacity=".6"/>
<g stroke="${I}" stroke-width="3" stroke-linejoin="round">${Array.from({ length: 9 }, (_, i) => `<path d="M${880 + i * 12} 228q${(i - 4) * 5}-40 ${(i - 4) * 3}-70" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>`).join("")}<ellipse cx="928" cy="228" rx="64" ry="10" fill="#be185d"/></g>
<use href="#pbFish" transform="translate(1010 180)" color="#fb923c"/>
<g stroke="${I}" stroke-width="3.5" stroke-linejoin="round"><ellipse cx="1000" cy="300" rx="70" ry="40" fill="#84cc16"/><path d="M950 290l20-20M980 280l20-20M1010 278l20-16M960 316l26-24M995 312l24-22" stroke="#4d7c0f"/><circle cx="1086" cy="292" r="20" fill="#bef264"/><path d="M948 330l-20 20M1046 330l20 20M948 272l-22-16" stroke-width="10" stroke-linecap="round"/></g>
${Array.from({ length: 9 }, (_, i) => `<use href="#pbFish" transform="translate(${880 + (i % 3) * 70 + (Math.floor(i / 3) % 2) * 30} ${400 + Math.floor(i / 3) * 34}) scale(.7)" color="#94a3b8"/>`).join("")}
<g stroke="#0b2a4a" stroke-width="3" stroke-linejoin="round"><path d="M880 600q60-60 130 0q-70 50-130 0z" fill="#334155"/><path d="M880 600l-30-22v44z" fill="#334155"/><path d="M970 584q20-50 60-40" fill="none" stroke="#94a3b8"/><circle cx="1032" cy="544" r="22" fill="#fde68a" opacity=".4" stroke="none"/><circle cx="1032" cy="544" r="9" fill="${Y}"/><path d="M990 606l8 8 8-8 8 8" fill="none" stroke="#fff"/><circle cx="975" cy="592" r="4" fill="#fff" stroke="none"/></g>
${Array.from({ length: 8 }, (_, i) => `<circle cx="${760 + (i * 47) % 140}" cy="${540 - i * 50}" r="${4 + (i % 3) * 2}" fill="none" stroke="#e0f2fe" stroke-width="2"/>`).join("")}</svg>
<h2 style="left:790px;top:26px;width:470px;font-size:34px" data-words>ข้าวปั้นหย่อนโคมลงไปในทะเล</h2>
${[["1 ม.", "น้ำตื้นอุ่นสบาย ปลาการ์ตูนหลบอยู่ในดอกไม้ทะเล", 140, ""], ["10 ม.", "เต่าทะเลว่ายขึ้นไปหายใจเหนือน้ำ แล้วดำกลับลงมา", 262, ""], ["50 ม.", "สีแดงหายไปก่อนสีอื่น ปลาสีแดงจึงดูเป็นสีเทา", 398, "lt"], ["200 ม.", "มืดเกือบสนิท มีแต่ปลาที่ถือโคมไฟเหมือนข้าวปั้น", 556, "lt"]].map(([d, t, y, c]) => `<p class="dp ${c}" style="top:${y}px" data-animate>${d}</p><div class="fx ${c}" style="top:${y}px" data-animate><p>${t}</p></div>`).join("")}`),

    s(6, "", "หน้า 10–11", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="1280" height="680" fill="#c8e6a0"/><rect width="1280" height="96" fill="#d8efff"/><path d="M0 96C200 80 400 104 640 92S1080 80 1280 96" fill="none" stroke="${I}" stroke-width="3"/>
<path d="M560 96C600 250 560 380 700 680" fill="none" stroke="#7dd3fc" stroke-width="34"/>
<path d="${road}" fill="none" stroke="${I}" stroke-width="58" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#f3dcb0" stroke-width="50" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 16"/>
<g stroke="${I}" stroke-width="3.5" stroke-linejoin="round">
<rect x="60" y="480" width="90" height="70" fill="#fff3e0"/><path d="M48 484l57-42 57 42z" fill="${O}"/>
${Array.from({ length: 4 }, (_, i) => `<path d="M${400 + i * 30} 540q10-26 20 0" fill="#5fb04a"/>`).join("")}<path d="M396 542h126" fill="none"/>
<path d="M592 520q48-40 96 0" fill="none" stroke="#92400e" stroke-width="8"/><path d="M600 512v-24M640 500v-26M680 512v-24" stroke="#92400e" stroke-width="5"/>
<path d="M810 262h150v24${Array.from({ length: 5 }, () => "a15 15 0 0 1-30 0").join("")}z" fill="#ef4444"/><path d="M816 286v60M954 286v60" stroke-width="5"/>
<rect x="1080" y="96" width="160" height="88" fill="#fff"/><path d="M1068 100l92-44 92 44z" fill="${B}"/>${[0, 1, 2, 3].map((i) => `<path d="M${1100 + i * 40} 112v60" stroke-width="6"/>`).join("")}</g>
${stops.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="20" fill="${O}" stroke="${I}" stroke-width="4"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#fff">${i + 1}</text>`).join("")}
${use("pbGirl", 250, 545, 0.8)}</svg>
${[["บ้านข้าวปั้น", "ออกจากบ้าน 8 โมงตรง", 40, 330], ["สวนผักป้าแดง", "ได้ถั่วฝักยาวมาสามฝัก", 330, 316], ["สะพานไม้ไผ่", "นับปลาในคูได้สามตัว", 470, 590], ["ตลาดนัดเช้า", "ซื้อขนมครกให้คุณยาย", 912, 362], ["ห้องสมุดตำบล", "ถึงตอน 8 โมง 25 นาที", 850, 116]].map(([b, p, x, y]) => `<div class="stop" style="left:${x}px;top:${y}px" data-animate><b>${b}</b><p>${p}</p></div>`).join("")}
<div style="left:870px;top:480px;width:380px"><h2 style="font-size:38px" data-words>ห้าป้ายถึงห้องสมุด</h2><p style="margin-top:8px" data-animate>ทางยาวราวหนึ่งกิโลเมตร ข้าวปั้นใช้ 25 นาที เพราะแวะทักทุกป้าย</p></div>`),

    s(7, "", "หน้า 12–13", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="640" height="680" fill="#fdba74"/><rect x="640" width="640" height="680" fill="#dbeafe"/>
<path d="M0 640H640" stroke="${I}" stroke-width="3"/><path d="M640 640H1280" stroke="${I}" stroke-width="3"/>
<g stroke="${I}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M300 500h46v140h-46zM360 500h46v140h-46zM470 500h46v140h-46zM530 500h46v140h-46z" fill="#7c8ba1"/>
<ellipse cx="440" cy="450" rx="190" ry="130" fill="#94a3b8"/><path d="M628 420q30 20 12 60" fill="none" stroke-width="5"/>
<path d="M200 420C170 500 150 560 104 580q-30 8-26-18" fill="none" stroke-width="44"/><path d="M200 420C170 500 150 560 104 580q-30 8-26-18" fill="none" stroke="#94a3b8" stroke-width="36"/>
<circle cx="236" cy="360" r="110" fill="#94a3b8"/><path d="M290 280q90-10 96 90q-6 90-96 80q-36-80 0-170z" fill="#7c8ba1"/><circle cx="196" cy="340" r="9" fill="${I}"/><path d="M210 430q18 26 48 20" fill="none" stroke="#fff" stroke-width="8"/></g>
<g stroke="${I}" stroke-width="3" stroke-linejoin="round"><ellipse cx="1000" cy="628" rx="22" ry="13" fill="#a8a29e"/><circle cx="1022" cy="618" r="10" fill="#a8a29e"/><circle cx="1018" cy="608" r="6" fill="#fecdd3"/><path d="M978 630q-30 6-30-14" fill="none"/></g></svg>
<h2 style="left:64px;top:72px;width:400px;font-size:124px;line-height:1.34;color:${I}" data-words>ใหญ่</h2>
<p style="left:470px;top:90px;width:160px;font-weight:600" data-animate>ช้างพังบุญมี ก้าวเดียวข้ามลำธาร</p>
<h2 style="left:1060px;top:574px;width:120px;font-size:30px" data-animate>เล็ก</h2>
<p style="left:690px;top:520px;width:280px;font-weight:600" data-animate>หนูนาตัวจิ๋วต้องกระโดดสิบครั้งจึงข้ามได้</p>`),

    s(8, "", "หน้าสุดท้าย", `
<svg class="d scene" viewBox="0 0 1280 680" aria-hidden="true">
<rect width="1280" height="680" fill="#172554"/><g class="tw">${stars(40, 600)}</g>
<path d="M1150 70a70 70 0 1 0 40 128a56 56 0 1 1-40-128z" fill="#fef3c7"/>
<path d="M0 600C300 570 700 590 1280 560V680H0z" fill="#1f3b3a"/>
<g stroke="${I}" stroke-width="4" stroke-linejoin="round"><rect x="780" y="300" width="380" height="290" fill="#3b4a6b"/><path d="M750 304 970 160 1190 304z" fill="#7c2d12"/>
<rect x="840" y="360" width="190" height="150" fill="#fde68a"/><circle cx="935" cy="436" r="80" fill="#fef9c3" stroke="none" opacity=".5"/>
<circle cx="900" cy="450" r="26" fill="${SKIN}"/><path d="M873 456C868 414 928 414 927 456V466C920 442 906 434 896 438C888 432 878 442 873 466z" fill="${I}"/><path d="M890 452q5-4 10 0" fill="none" stroke-width="2.5"/><path d="M860 510q40-36 80 0" fill="#f9a8d4"/>
<path d="M840 510h190" stroke-width="7"/><path d="M935 360v150M840 436h190" fill="none" stroke="#c2410c" stroke-width="5"/><rect x="972" y="474" width="34" height="36" rx="10" fill="#e0f2fe"/><circle cx="989" cy="492" r="9" fill="${Y}" stroke="none"/></g>
${use("pbTree", 700, 600, 0.9)}</svg>
<div class="lt" style="left:80px;top:100px;width:560px"><h2 style="font-size:56px" data-words>ราตรีสวัสดิ์<br>ข้าวปั้น</h2><p style="margin-top:16px;font-size:26px;font-weight:600" data-animate>ถ้าโคมของหนูพูดได้<br>คืนนี้มันจะเล่าเรื่องอะไร</p></div>
<p class="lt" style="left:80px;top:470px;width:520px;font-size:18px" data-animate>อ่านด้วยกันทุกคืนวันศุกร์ 19:00 ที่ห้องสมุดตำบลบ้านทุ่งฝ้าย เริ่ม 5 มิถุนายน 2569</p>`),
  ].join("\n"),
};
