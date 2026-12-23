// Comic Panel: a comic book page. Irregular panels with white gutters, yellow caption boxes, speech balloons,
// no header bar: the brand sits in the bottom-left corner like the price box on a comic cover.
import { shellCss, slide } from "./_shell.mjs";
const id = "comicpanel", S = `[data-style="${id}"]`;
const R = "#e11d48", K = "#0f172a", Y = "#facc15", P = "#fff7ed", W = "#fffdf5", G = "#16a34a", BL = "#2563eb", SK = "#f6c7a0";
const N = 8;
const s = (n, section, body) => slide({ cls: "cp", brand: "BOLD BUBBLE · ตัวอย่าง", section, foot: "การ์ตูนชุมชนตลาดเช้าบ้านคลองใส · เรื่องสมมติ", n, total: N }, body, n === 1);

// geometry helpers (deterministic)
const pts = (a) => a.map((p) => p.join(",")).join(" ");
const panel = (a, fill = W) => `<polygon points="${pts(a)}" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
const clip = (cid, a) => `<clipPath id="${cid}"><polygon points="${pts(a)}"/></clipPath>`;
const rays = (cx, cy, n, r, c1, c2) => Array.from({ length: n }, (_, i) => { const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI; return `<path d="M${cx} ${cy}L${(cx + r * Math.cos(a0)).toFixed(0)} ${(cy + r * Math.sin(a0)).toFixed(0)}L${(cx + r * Math.cos(a1)).toFixed(0)} ${(cy + r * Math.sin(a1)).toFixed(0)}z" fill="${i % 2 ? c1 : c2}"/>`; }).join("");
const burst = (cx, cy, n, r1, r2, fill, sw = 5) => `<polygon points="${Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? r2 : r1 * (1 - (i % 4 === 0 ? 0.08 : 0)), a = (i / (n * 2)) * 2 * Math.PI - Math.PI / 2; return `${(cx + r * Math.cos(a)).toFixed(0)},${(cy + r * 0.82 * Math.sin(a)).toFixed(0)}`; }).join(" ")}" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
const dots = (pid, c, sz = 12, r = 2.6) => `<pattern id="${pid}" width="${sz}" height="${sz}" patternUnits="userSpaceOnUse"><circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="${c}"/></pattern>`;
// hero: a wheelie bin with a mask, a cape and four coloured squares on the chest; origin = ground centre
const heroG = (fist = true) => `<g id="cpHero" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M-60-292C-140-250-190-140-236-34L-150-66-118-18-66-250z" fill="${R}"/>
<path d="M-78-282H78L66-18Q64 0 48 0H-48Q-64 0-66-18z" fill="${G}"/>
<path d="M-40-250V-40M0-250V-40M40-250V-40" stroke="#15803d" stroke-width="7"/>
<rect x="-92" y="-318" width="184" height="40" rx="10" fill="#15803d"/><rect x="-30" y="-334" width="60" height="18" rx="6" fill="#15803d"/>
<rect x="-77" y="-252" width="154" height="44" fill="${R}"/><ellipse cx="-30" cy="-230" rx="17" ry="12" fill="#fff"/><ellipse cx="30" cy="-230" rx="17" ry="12" fill="#fff"/><circle cx="-26" cy="-229" r="6" fill="${K}" stroke="none"/><circle cx="34" cy="-229" r="6" fill="${K}" stroke="none"/>
<path d="M-34-182Q0-148 34-182z" fill="#fff"/>
<rect x="-32" y="-134" width="30" height="30" fill="${Y}"/><rect x="2" y="-134" width="30" height="30" fill="${BL}"/><rect x="-32" y="-100" width="30" height="30" fill="${R}"/><rect x="2" y="-100" width="30" height="30" fill="#fff"/>
${fist ? `<path d="M-74-196Q-138-226-150-318" stroke-width="24"/><path d="M-74-196Q-138-226-150-318" stroke="${G}" stroke-width="13"/><circle cx="-150" cy="-330" r="23" fill="${G}"/>` : `<path d="M-74-196Q-122-150-92-104" stroke-width="24"/><path d="M-74-196Q-122-150-92-104" stroke="${G}" stroke-width="13"/>`}
<path d="M74-196Q124-150 92-104" stroke-width="24"/><path d="M74-196Q124-150 92-104" stroke="${G}" stroke-width="13"/>
<circle cx="-48" cy="0" r="22" fill="${K}"/><circle cx="48" cy="0" r="22" fill="${K}"/><circle cx="-48" cy="0" r="7" fill="#94a3b8" stroke="none"/><circle cx="48" cy="0" r="7" fill="#94a3b8" stroke="none"/></g>`;
// villain: a tied black rubbish bag with an angry grin
const villainG = `<g id="cpVil" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M-40-300C-70-340-112-372-94-404C-62-386-30-346 0-322C30-346 62-386 94-404C112-372 70-340 40-300z" fill="#334155"/>
<path d="M-150 0C-200-70-178-226-84-284L-40-300H40L84-284C178-226 200-70 150 0z" fill="#334155"/>
<path d="M-106-206Q-84-150-114-84M96-222Q118-160 86-106M-10-280Q6-250-6-226" fill="none" stroke="#64748b" stroke-width="5"/>
<path d="M-86-206-22-182-30-150-88-164z" fill="#fff"/><path d="M86-206 22-182 30-150 88-164z" fill="#fff"/><circle cx="-46" cy="-172" r="9" fill="${R}" stroke="none"/><circle cx="46" cy="-172" r="9" fill="${R}" stroke="none"/>
<path d="M-96-226-18-196M96-226 18-196" stroke="${R}" stroke-width="9"/>
<path d="M-74-112-54-90-34-112-14-90 6-112 26-90 46-112 66-90Q0-30-74-112z" fill="#fff"/></g>`;
// people: simple round-headed townsfolk; arms "up" when lifting something
const personG = (up) => `<g id="${up ? "cpUp" : "cpMan"}" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<rect x="-17" y="-58" width="14" height="56" rx="5" fill="#334155"/><rect x="3" y="-58" width="14" height="56" rx="5" fill="#334155"/>
<path d="M-28-6h22M6-6h22" stroke-width="9"/>
${up ? `<path d="M-22-104-40-166M22-104 40-166" stroke-width="14"/><path d="M-22-104-40-166M22-104 40-166" stroke="${SK}" stroke-width="7"/>` : `<path d="M-24-100-34-56M24-100 34-56" stroke-width="14"/><path d="M-24-100-34-56M24-100 34-56" stroke="${SK}" stroke-width="7"/>`}
<rect x="-27" y="-118" width="54" height="66" rx="14" fill="currentColor"/>
<circle cx="0" cy="-142" r="24" fill="${SK}"/><path d="M-24-146A24 24 0 0 1 24-146Q8-156-6-150Q-16-160-24-146z" fill="${K}"/>
<circle cx="-8" cy="-140" r="3" fill="${K}" stroke="none"/><circle cx="8" cy="-140" r="3" fill="${K}" stroke="none"/><path d="M-8-130Q0-124 8-130" fill="none" stroke-width="3"/></g>`;
const bagG = `<path id="cpBag" d="M-30 0C-44-16-36-44-12-50L-8-62 0-54 8-62 12-50C36-44 44-16 30 0z" fill="currentColor" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
const use = (ref, x, y, k = 1, c = "") => `<use href="#${ref}" transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ""}"${c ? ` color="${c}"` : ""}/>`;
const hero = (x, y, k) => use("cpHero", x, y, k), villain = (x, y, k) => use("cpVil", x, y, k), person = (x, y, c, up) => use(up ? "cpUp" : "cpMan", x, y, 1, c), bagBlob = (x, y, k, c = "#334155") => use("cpBag", x, y, k, c);
const DEFS = heroG() + villainG + personG(true) + personG(false) + bagG;

// slide 4 chart: kilograms per week, bars are computed from the values
const waste = [["เศษอาหาร", 420, G], ["พลาสติก", 180, Y], ["กระดาษ", 90, BL], ["แก้วและกระป๋อง", 40, "#94a3b8"]];
const kpx = 380 / 420, chx = [470, 690, 910, 1130];
const bars = waste.map(([, v, c], i) => { const h = v * kpx, x = chx[i]; return `<rect x="${x - 40}" y="${450 - h}" width="80" height="${h}" fill="${c}" stroke="${K}" stroke-width="5"/>${Array.from({ length: Math.floor(v / 50) }, (_, j) => `<path d="M${x - 40} ${(450 - (j + 1) * 50 * kpx).toFixed(0)}h80" stroke="${K}" stroke-width="2" opacity=".45"/>`).join("")}${person(x, 620, ["#f97316", "#a78bfa", "#38bdf8", "#fb7185"][i], true)}`; }).join("");

// slide 7 machine cutaway parts
const gear = (cx, cy, r, n, fill) => `<polygon points="${Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * 2 * Math.PI, rr = i % 4 < 2 ? r : r - 10; return `${(cx + rr * Math.cos(a)).toFixed(0)},${(cy + rr * Math.sin(a)).toFixed(0)}`; }).join(" ")}" fill="${fill}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${K}"/>`;
const paddles = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * 2 * Math.PI + 0.3; return `<path d="M${(680 + 18 * Math.cos(a)).toFixed(0)} ${(400 + 18 * Math.sin(a)).toFixed(0)}L${(680 + 104 * Math.cos(a)).toFixed(0)} ${(400 + 104 * Math.sin(a)).toFixed(0)}" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`; }).join("");
const coil = `M490 524${Array.from({ length: 16 }, (_, i) => `L${500 + i * 20} ${i % 2 ? 524 : 506}`).join("")}`;
const crumbs = Array.from({ length: 28 }, (_, i) => `<circle cx="${(600 + ((i * 37) % 160)).toFixed(0)}" cy="${(388 + ((i * 53) % 90)).toFixed(0)}" r="${3 + (i % 3)}" fill="${i % 2 ? "#92400e" : "#65a30d"}"/>`).join("");

// slide 6 step icons, each in a 160 x 150 box
const ic = [
  `<rect x="22" y="70" width="70" height="72" rx="6" fill="${G}" stroke="${K}" stroke-width="4"/><path d="M18 66h78" stroke="${K}" stroke-width="7" stroke-linecap="round"/><g transform="rotate(-28 108 40)"><ellipse cx="108" cy="40" rx="44" ry="11" fill="#fff" stroke="${K}" stroke-width="4"/></g><circle cx="68" cy="50" r="5" fill="#b45309"/><circle cx="56" cy="34" r="4" fill="#65a30d"/><circle cx="78" cy="30" r="4" fill="#b45309"/>`,
  `<path d="M40 22h64v18H84v14" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M84 66v10M80 88v8M88 88v8" stroke="${BL}" stroke-width="5" stroke-linecap="round"/><path d="M58 98h56l-8 46H66z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`,
  `<path d="M14 70l34-16 34 16v52l-34 16-34-16z" fill="#d6a46b" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M48 86v52M14 70l34 16 34-16" fill="none" stroke="${K}" stroke-width="4"/><path d="M92 100h18" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M106 92l8 8-8 8" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><rect x="120" y="94" width="34" height="48" fill="#d6a46b" stroke="${K}" stroke-width="4"/>`,
  `<rect x="44" y="76" width="76" height="66" rx="6" fill="${Y}" stroke="${K}" stroke-width="4"/><path d="M38 72h88" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M58 14h14v10l6 8v32H52V32l6-8z" fill="#7dd3fc" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="88" y="30" width="26" height="36" rx="4" fill="#cbd5e1" stroke="${K}" stroke-width="4"/>`,
  `<rect x="30" y="118" width="100" height="22" rx="4" fill="#cbd5e1" stroke="${K}" stroke-width="4"/><path d="M80 118v-12" stroke="${K}" stroke-width="6"/><rect x="40" y="40" width="80" height="62" rx="6" fill="${G}" stroke="${K}" stroke-width="4"/><circle cx="80" cy="129" r="0"/><circle cx="122" cy="30" r="22" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M122 30l10-12" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`,
  `<rect x="22" y="30" width="116" height="104" rx="8" fill="#fff" stroke="${K}" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${48 + (i % 3) * 32}" cy="${64 + Math.floor(i / 3) * 40}" r="12" fill="${i < 4 ? Y : "none"}" stroke="${K}" stroke-width="3"/>`).join("")}`,
];

export default {
  id, name: "Comic Panel", category: "creative", register: "storytelling", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Bangers&family=Mitr:wght@400;500;700&display=swap",
  icons: [["chat-circle-text", "fill"]],
  routing: {
    useWhen: "เล่าเรื่องชุมชน รณรงค์ หรือสอนขั้นตอนให้คนทุกวัยอ่านจบ ด้วยหน้าการ์ตูน ตัวละคร และคำพูด",
    fonts: "Bangers EN · Mitr TH",
    grammar: "หน้าการ์ตูนช่องเอียง ร่องขาว กล่องบรรยายเหลือง บอลลูนคำพูด ตัวละครถือกราฟ ไม่มีแถบหัว แบรนด์อยู่มุมหน้าเหมือนกล่องราคา",
    avoid: "รายงานตัวเลขละเอียดหลายตาราง เนื้อหาทางการที่ต้องการน้ำเสียงนิ่ง",
  },
  css: shellCss(id, { a1: R, a2: K, a3: Y, bg0: P, bg1: W, ink: K, muted: "#475569", line: K, soft: "#ffe4e6" },
    { display: '"Mitr","Bangers",sans-serif', stage: 676, sans: '"Mitr","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:20px;bottom:6px;height:34px;padding:0 12px 0 0;background:${Y};border:3px solid ${K};box-shadow:4px 4px 0 ${K}}
${S} .header .brand{gap:0;height:100%}
${S} .header .mark{width:34px;height:100%;border-radius:0;background:${K};color:${Y}}
${S} .brand-text{display:flex;gap:10px;align-items:baseline;padding-left:10px}
${S} .brand-text strong{font:400 17px/1.3 "Bangers","Mitr",sans-serif;letter-spacing:.06em}
${S} .brand-text span{font-size:13px;font-weight:500}
html${S}${S} .footer{right:24px}
${S} .footer span{font-weight:500}
${S} .content p{font-size:16px;line-height:1.55}
${S} .cp-art{left:0;top:0;width:1280px;height:676px}
${S} .cap{background:${Y};border:3px solid ${K};padding:10px 14px;box-shadow:4px 4px 0 ${K}}
${S} .cap h2{font-size:24px;font-weight:700}
${S} .cap h3{font-size:19px;font-weight:700}
${S} :is(h2,h3)+p{margin-top:8px}
${S} .ink{background:${K};color:#fff;border:3px solid ${K};padding:14px 18px}
${S} .ink h2{color:#fff}
${S} .bal{background:#fff;border:3px solid ${K};border-radius:50%/46%;padding:16px 24px;text-align:center}
${S} .bal::after{content:"";position:absolute;width:26px;height:30px;background:#fff;border:3px solid ${K};border-top:0;border-left:0;left:var(--tx,30%);bottom:-17px;transform:skewX(-28deg) rotate(18deg)}
${S} .bal.rt::after{left:auto;right:-14px;bottom:auto;top:50%;margin-top:-15px;transform:rotate(-45deg) skew(14deg,14deg)}
${S} .bal b{display:block;margin-bottom:4px;font:700 30px/1.3 "Mitr",sans-serif}
${S} .bal p{font-size:16px}
${S} .en{font:400 22px/1.3 "Bangers","Mitr",sans-serif;letter-spacing:.08em}
${S} .sfx{font:700 190px/1.34 "Mitr",sans-serif;color:${R};-webkit-text-stroke:5px ${K};paint-order:stroke fill;text-shadow:10px 10px 0 ${K}}
${S} .sfx span{display:inline-block;transform:rotate(-3deg)}
@keyframes cpPop{0%{opacity:0;transform:scale(.7)}70%{opacity:1;transform:scale(1.05)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:cpPop;animation-duration:.5s}
/* cover */
${S} .c1-t{left:52px;top:40px;width:560px;font-size:112px;font-weight:700;line-height:1.34;color:${K};text-shadow:6px 6px 0 #fff}
${S} .c1-issue{left:1076px;top:42px;width:160px;background:#fff;border:4px solid ${K};padding:8px 12px;text-align:center}
${S} .c1-issue b{display:block;font:700 26px/1.34 "Mitr",sans-serif}
${S} .content .c1-tag{left:96px;top:452px;width:330px;text-align:center;color:#fff;font-size:30px;font-weight:700;line-height:1.4}
${S} .c1-sub{left:52px;top:330px;width:440px;background:#fff;border:3px solid ${K};padding:10px 14px}
/* chart */
${S} .c4-t{left:40px;top:44px;width:240px}
${S} .c4-t h2{font-size:30px;font-weight:700;line-height:1.4}
${S} .c4-t p{margin-top:14px}
${S} .c4-b{width:200px;padding:12px 16px}
/* villain vs hero */
${S} .content .vs{left:584px;top:262px;width:132px;font:400 84px/1.3 "Bangers","Mitr",sans-serif;text-align:center;color:${K}}
/* steps */
${S} .st{top:206px;width:196px;padding:0 14px}
${S} .st em{position:absolute;left:-6px;top:-22px;width:44px;height:44px;border-radius:50%;background:${R};color:#fff;border:3px solid ${K};font:700 22px/38px "Mitr",sans-serif;font-style:normal;text-align:center}
${S} .st svg{display:block;width:168px;height:158px;margin:30px auto 16px}
${S} .st p{font-size:17px}
${S} .content .st .sec{position:absolute;left:14px;top:384px;font:700 34px/1.34 "Mitr",sans-serif;color:${R}}
/* cutaway */
${S} .co{width:300px;padding-top:8px;border-top:4px solid ${K}}
${S} .co h3{font-size:19px;font-weight:700}
${S} .co p{font-size:16px}
/* close */
${S} .tbc{left:56px;top:452px;width:620px}
${S} .tbc h2{font-size:46px;font-weight:700}
${S} .next{left:850px;top:70px;width:370px;background:#fff;border:5px solid ${K};box-shadow:10px 10px 0 ${K};padding:0 0 18px}
${S} .next svg{display:block;width:100%;height:230px;border-bottom:5px solid ${K}}
${S} .next .in{padding:14px 20px 0}
${S} .next h3{font-size:26px;font-weight:700;line-height:1.4}

@media(max-width:720px){
  html${S}${S}${S} .header{background:${Y};border:3px solid ${K};margin:0 22px 12px;padding:0}
  ${S} .content>.cp-art{height:auto;aspect-ratio:1280/676;padding:0;margin:0 16px}
  ${S} .content>:is(.cap,.ink,.bal,.c1-issue,.c1-sub,.next){margin:10px 22px;padding:12px 16px}
  ${S} .bal{border-radius:26px}${S} .bal::after{display:none}
  ${S} .c1-t{order:-1;font-size:64px;text-shadow:none}
  ${S} .content .c1-tag{color:${K};font-size:26px;text-align:left}
  ${S} .content .vs{display:none}
  ${S} .content>.st{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;padding:12px 22px 12px 34px}
  ${S} .st svg{width:96px;height:90px;margin:0;grid-row:span 2}${S} .content .st .sec{position:static;font-size:22px}${S} .st em{left:8px;top:8px}
  ${S} .content>.co{margin:6px 22px;padding:10px 0 0}
  ${S} .next svg{height:180px}
}
`,
  slides: [
    s(1, "ฉบับที่ 7", `
<svg class="d cp-art" viewBox="0 0 1280 676" aria-hidden="true"><defs>${DEFS}${clip("cp1", [[20, 18], [1260, 18], [1260, 658], [20, 658]])}${dots("cpd1", "#f59e0b", 14, 3)}</defs>
<g clip-path="url(#cp1)"><rect width="1280" height="676" fill="${Y}"/>${rays(860, 330, 32, 1100, "#fde68a", Y)}<rect width="1280" height="676" fill="url(#cpd1)" opacity=".35"/>
${burst(260, 540, 14, 210, 150, R)}${hero(880, 640, 1.42)}
<path d="M560 640h640" stroke="${K}" stroke-width="6"/>${[0, 1, 2].map((i) => `<path d="M${1060 + i * 22} ${150 - i * 30}l40-${30 - i * 6}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g>
${panel([[20, 18], [1260, 18], [1260, 658], [20, 658]], "none")}</svg>
<h1 class="c1-t" data-words>กัปตัน<br>ถังแยก</h1>
<div class="c1-issue" data-animate><span class="en">ISSUE 07</span><b>ฉบับที่ 7</b><span>มีนาคม 2569</span></div>
<p class="c1-sub" data-animate>การ์ตูนแจกฟรีทุกแผงในตลาดเช้าบ้านคลองใส อ่านจบในห้านาที</p>
<p class="c1-tag" data-animate>ศึกขยะ<br>ล้นตลาดเช้า!</p>`),

    s(2, "ตอนที่ 1 · ปัญหา", `
<svg class="d cp-art" viewBox="0 0 1280 676" aria-hidden="true"><defs>
${clip("cp2a", [[20, 18], [700, 18], [660, 226], [20, 226]])}${clip("cp2b", [[716, 18], [1260, 18], [1260, 226], [676, 226]])}${clip("cp2c", [[20, 242], [1260, 242], [1260, 440], [20, 440]])}${clip("cp2d", [[20, 456], [520, 456], [560, 658], [20, 658]])}${clip("cp2e", [[536, 456], [1260, 456], [1260, 658], [576, 658]])}${dots("cpd2", "#93c5fd", 12, 2.4)}</defs>
<g clip-path="url(#cp2a)"><rect width="1280" height="676" fill="#fde68a"/><circle cx="560" cy="226" r="90" fill="#fb923c"/>${Array.from({ length: 3 }, (_, k) => { const x0 = 290 + k * 130; return `<path d="M${x0} 120h110v20${Array.from({ length: 5 }, (_, j) => `a11 11 0 0 1-22 0`).join("")}z" fill="${k % 2 ? "#fff" : R}" stroke="${K}" stroke-width="4"/><path d="M${x0 + 8} 140v86M${x0 + 102} 140v86" stroke="${K}" stroke-width="5"/><rect x="${x0}" y="190" width="110" height="36" fill="#d6a46b" stroke="${K}" stroke-width="4"/>${[0, 1, 2].map((j) => `<circle cx="${x0 + 25 + j * 30}" cy="184" r="12" fill="${[G, "#f97316", Y][j]}" stroke="${K}" stroke-width="3"/>`).join("")}`; }).join("")}</g>
<g clip-path="url(#cp2b)"><rect width="1280" height="676" fill="#e2e8f0"/>${[0, 1, 2].map((i) => `<rect x="${960 + i * 92}" y="${120}" width="78" height="106" fill="${G}" stroke="${K}" stroke-width="4"/><rect x="${952 + i * 92}" y="${102}" width="94" height="16" rx="4" fill="#15803d" stroke="${K}" stroke-width="4" transform="rotate(${[-14, 9, -6][i]} ${999 + i * 92} 110)"/>`).join("")}${[[985, 116, 1], [1030, 96, 1.1], [1080, 112, 0.9], [1130, 92, 1.2], [1180, 118, 1], [1060, 70, 0.9], [1110, 54, 0.8], [1012, 64, 0.8], [1160, 66, 0.9], [1220, 200, 1], [930, 210, 0.9]].map(([x, y, k]) => bagBlob(x, y, k)).join("")}</g>
<g clip-path="url(#cp2c)"><rect width="1280" height="676" fill="#bfdbfe"/><rect x="0" y="242" width="1280" height="200" fill="url(#cpd2)"/><rect x="0" y="370" width="1280" height="80" fill="#3b82f6"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 84} 372q21-12 42 0t42 0" fill="none" stroke="${K}" stroke-width="4"/>`).join("")}${[[640, 380, 0.8], [760, 386, 0.7], [900, 376, 0.9], [1040, 390, 0.7], [1150, 380, 0.8]].map(([x, y, k]) => bagBlob(x, y, k)).join("")}<path d="M520 300q60-20 120 0M560 330q60-20 120 0M500 270q50-16 100 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><g stroke="${K}" stroke-width="4" stroke-linejoin="round"><path d="M1000 424q30-22 60 0q-30 22-60 0z" fill="#fb923c"/><path d="M1000 424l-16-12v24z" fill="#fb923c"/></g><circle cx="1044" cy="420" r="3" fill="${K}"/></g>
<g clip-path="url(#cp2d)"><rect width="1280" height="676" fill="#fce7f3"/>${person(400, 660, "#a78bfa")}<path d="M260 560q-16-20 0-40t0-40M300 590q-16-20 0-40t0-40M220 600q-16-20 0-40" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>${bagBlob(170, 650, 1.2)}${bagBlob(90, 656, 1)}</g>
<g clip-path="url(#cp2e)"><rect width="1280" height="676" fill="#fff"/><path d="M576 610H1260" stroke="${K}" stroke-width="5"/><g stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M920 500h210l40 40v62H920z" fill="${G}"/><path d="M1130 500v102" fill="none"/><path d="M1170 540h50q22 0 26 22l6 40h-82z" fill="#fff"/><path d="M1186 552h36l8 30h-44z" fill="#bfdbfe"/><circle cx="980" cy="604" r="26" fill="${K}"/><circle cx="1196" cy="604" r="26" fill="${K}"/></g><circle cx="980" cy="604" r="9" fill="#94a3b8"/><circle cx="1196" cy="604" r="9" fill="#94a3b8"/><path d="M890 530h-60M900 560h-90M890 590h-50" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>
${panel([[20, 18], [700, 18], [660, 226], [20, 226]], "none")}${panel([[716, 18], [1260, 18], [1260, 226], [676, 226]], "none")}${panel([[20, 242], [1260, 242], [1260, 440], [20, 440]], "none")}${panel([[20, 456], [520, 456], [560, 658], [20, 658]], "none")}${panel([[536, 456], [1260, 456], [1260, 658], [576, 658]], "none")}</svg>
<div class="cap" style="left:36px;top:32px;width:250px" data-animate><h2>05:00 ตลาดเปิด</h2><p>86 แผงตั้งร้านพร้อมกัน</p></div>
<div class="cap" style="left:700px;top:32px;width:210px" data-animate><h3>08:30</h3><p>ถังรวม 12 ใบเต็มก่อนสาย</p></div>
<div class="cap" style="left:36px;top:258px;width:430px" data-animate><p>ถุงที่ล้นถังถูกลมพัดลงคลอง วันละราว 9 ถุง ปลาในคลองหน้าตลาดเริ่มหายไป</p></div>
<div class="bal rt" style="left:36px;top:470px;width:250px" data-animate><p>กลิ่นแบบนี้ ลูกค้าเดินเลี่ยงแผงป้าหมด</p></div>
<div class="cap" style="left:600px;top:472px;width:290px" data-animate><p>รถเก็บขยะของเทศบาลมาแค่วันจันทร์กับวันพฤหัสบดี</p></div>`),

    s(3, "ตอนที่ 1 · ถล่ม", `
<svg class="d cp-art" viewBox="0 0 1280 676" aria-hidden="true"><defs>${clip("cp3", [[20, 20], [1260, 36], [1246, 658], [34, 646]])}${dots("cpd3", "#fca5a5", 16, 3)}</defs>
<g clip-path="url(#cp3)"><rect width="1280" height="676" fill="#fef3c7"/>${Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 2 * Math.PI; return `<path d="M${(820 + 260 * Math.cos(a)).toFixed(0)} ${(330 + 260 * Math.sin(a)).toFixed(0)}L${(820 + 900 * Math.cos(a)).toFixed(0)} ${(330 + 900 * Math.sin(a)).toFixed(0)}" stroke="${K}" stroke-width="${i % 3 ? 2 : 5}" opacity=".5"/>`; }).join("")}
<rect y="470" width="1280" height="220" fill="url(#cpd3)"/>
${villain(820, 560, 1.32)}
${[[560, 640, 1.6], [660, 620, 1.3], [740, 660, 1.7], [900, 650, 1.5], [1010, 628, 1.3], [1100, 662, 1.7], [1190, 640, 1.2], [470, 662, 1.2], [1000, 680, 1.8]].map(([x, y, k], i) => bagBlob(x, y, k, i % 3 ? "#334155" : "#475569")).join("")}
<g fill="${K}">${[[1080, 200], [1140, 260], [560, 250], [600, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/><ellipse cx="${x - 7}" cy="${y - 9}" rx="7" ry="4" fill="#fff" stroke="${K}" stroke-width="2"/>`).join("")}</g></g>
${panel([[20, 20], [1260, 36], [1246, 658], [34, 646]], "none")}<text x="70" y="250" transform="rotate(-3 70 250)" font-family="Mitr" font-weight="700" font-size="190" fill="${R}" stroke="${K}" stroke-width="7" paint-order="stroke" style="filter:drop-shadow(10px 10px 0 ${K})">โครม!</text></svg>
<div class="cap" style="left:60px;top:500px;width:400px" data-animate><h2>เช้าวันจันทร์ที่ 2 มีนาคม 2569</h2><p>กองถุงสูงเกินหัวคนพังลงกลางทางเดิน แล้วมหาถุงดำก็ลุกขึ้นมา</p></div>`),

    s(4, "ตอนที่ 2 · ใครถืออะไร", `
<svg class="d cp-art" viewBox="0 0 1280 676" role="img" aria-label="กราฟแท่งขยะต่อสัปดาห์ เศษอาหาร 420 กิโลกรัม พลาสติก 180 กระดาษ 90 แก้วและกระป๋อง 40 รวม 730 กิโลกรัม"><defs>${clip("cp4", [[346, 18], [1260, 18], [1260, 658], [306, 658]])}${dots("cpd4", "#e2e8f0", 14, 3)}</defs>
<polygon points="20,18 330,18 290,658 20,658" fill="${Y}"/>
<g clip-path="url(#cp4)"><rect width="1280" height="676" fill="#fff"/><rect width="1280" height="676" fill="url(#cpd4)"/><path d="M300 622H1260" stroke="${K}" stroke-width="5"/>${bars}</g>
${panel([[20, 18], [330, 18], [290, 658], [20, 658]], "none")}${panel([[346, 18], [1260, 18], [1260, 658], [306, 658]], "none")}</svg>
<div class="c4-t"><h2 data-words>ขยะ 730 กิโลกรัม<br>ต่อสัปดาห์<br>ใครแบกอะไรอยู่</h2><p data-animate>ชั่งที่หลังตลาดทุกวันตลอดเดือนกุมภาพันธ์ 2569 แล้วเฉลี่ยเป็นรายสัปดาห์ หนึ่งขีดบนแท่งเท่ากับ 50 กิโลกรัม</p></div>
${waste.map(([t, v], i) => { const top = 450 - v * kpx; const pos = i === 0 ? `left:${chx[0] + 60}px;top:${top + 10}px;--tx:6%` : `left:${chx[i] - 100}px;top:${top - 112}px;--tx:44%`; return `<div class="bal c4-b" style="${pos}" data-animate><b>${v} กก.</b><p>${t}</p></div>`; }).join("")}`),

    s(5, "ตอนที่ 2 · ปะทะ", `
<svg class="d cp-art" viewBox="0 0 1280 676" aria-hidden="true"><defs>${clip("cp5a", [[20, 18], [860, 18], [420, 658], [20, 658]])}${clip("cp5b", [[880, 18], [1260, 18], [1260, 658], [440, 658]])}${dots("cpd5", "#9f1239", 14, 3.4)}</defs>
<g clip-path="url(#cp5a)"><rect width="1280" height="676" fill="${R}"/><rect width="1280" height="676" fill="url(#cpd5)"/>${villain(250, 650, 1)}</g>
<g clip-path="url(#cp5b)"><rect width="1280" height="676" fill="${BL}"/>${rays(1020, 420, 24, 900, "#3b82f6", BL)}${hero(1040, 650, 1)}</g>
${panel([[20, 18], [860, 18], [420, 658], [20, 658]], "none")}${panel([[880, 18], [1260, 18], [1260, 658], [440, 658]], "none")}${burst(650, 330, 12, 120, 82, "#fff", 6)}</svg>
<div class="ink" style="left:44px;top:40px;width:380px" data-animate><h2 style="font-size:34px">มหาถุงดำ</h2><p>พลังพิเศษ: รวมทุกอย่างไว้ในถุงเดียวจนแยกไม่ได้ ยิ่งปนยิ่งหนัก</p></div>
<p class="vs" aria-hidden="true">VS</p>
<div class="cap" style="left:870px;top:40px;width:360px" data-animate><h2 style="font-size:34px">กัปตันถังแยก</h2><p>พลังพิเศษ: ถังสี่สีวางคู่กันครบ 12 จุดในตลาด ใครทิ้งก็แยกได้ทันที</p></div>
<div class="bal" style="left:470px;top:470px;width:300px;--tx:80%" data-animate><p>จุดอ่อนของเจ้าคือการแยกตั้งแต่ที่แผง!</p></div>`),

    s(6, "ตอนที่ 3 · วิธีสู้", `
<svg class="d cp-art c6f" viewBox="0 0 1280 676" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((i) => panel([[20 + i * 209, 180], [215 + i * 209, 180], [215 + i * 209, 658], [20 + i * 209, 658]], i % 2 ? "#fff" : "#fefce8")).join("")}</svg>
<div class="cap" style="left:20px;top:22px;width:760px" data-animate><h2 style="font-size:32px">แยกขยะหกจังหวะ ใช้เวลาไม่ถึงหนึ่งนาที</h2><p>รวม 45 วินาทีต่อรอบ เริ่มทุกแผงวันจันทร์ที่ 16 มีนาคม 2569</p></div>
<p class="en" style="left:860px;top:40px;width:380px;font-size:44px;line-height:1.3;color:${R}" aria-hidden="true">HOW TO FIGHT!</p>
${["เทเศษอาหารลงถังเขียว ไม่ต้องใส่ถุง", "ล้างแก้วพลาสติกพอหายเหนียว", "พับกล่องกระดาษให้แบนก่อนทิ้ง", "ขวดและกระป๋องลงถังเหลือง", "วางถังหน้าแผง ทีมเก็บรอบ 11:00", "รับหนึ่งแต้มต่อหนึ่งกิโลกรัม"].map((t, i) => `<div class="st" style="left:${26 + i * 209}px" data-animate><em>${i + 1}</em><svg viewBox="0 0 160 150" aria-hidden="true">${ic[i]}</svg><p>${t}</p><p class="sec">${[10, 12, 8, 6, 5, 4][i]} วินาที</p></div>`).join("")}`),

    s(7, "ตอนที่ 3 · อาวุธลับ", `
<svg class="d cp-art" viewBox="0 0 1280 676" role="img" aria-label="ภาพตัดเครื่องหมักเศษอาหาร มีช่องเติม ใบมีดบด ถังหมุน ขดลวดความร้อน พัดลมกรองกลิ่น และลิ้นชักปุ๋ย"><defs>${dots("cpd7", "#cbd5e1", 12, 2.2)}<pattern id="cph7" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v10" stroke="${K}" stroke-width="3"/></pattern></defs>
${panel([[20, 18], [1260, 18], [1260, 658], [20, 658]])}<rect x="23" y="21" width="1234" height="634" fill="url(#cpd7)"/>
<g stroke="${K}" stroke-linejoin="round"><path d="M480 196l-14-82h176l-22 82z" fill="#94a3b8" stroke-width="5"/><path d="M466 114l-30-40" stroke-width="6" stroke-linecap="round"/>
<rect x="440" y="190" width="420" height="390" rx="18" fill="#cbd5e1" stroke-width="6"/><rect x="452" y="202" width="396" height="366" rx="10" fill="url(#cph7)" stroke="none"/><rect x="468" y="218" width="364" height="334" rx="8" fill="#f8fafc" stroke-width="4"/>
${gear(530, 262, 30, 8, "#e2e8f0")}${gear(590, 262, 30, 8, "#e2e8f0")}
<circle cx="680" cy="400" r="124" fill="#fde68a" stroke-width="6"/>${crumbs}${paddles}<circle cx="680" cy="400" r="20" fill="#475569" stroke-width="4"/>
<path d="${coil}" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>
<circle cx="784" cy="262" r="32" fill="#fff" stroke-width="4"/>${[0, 1, 2, 3].map((i) => `<path d="M784 262q${[20, -14, -20, 14][i]} ${[-14, -20, 14, 20][i]} ${[30, 0, -30, 0][i]} ${[0, -30, 0, 30][i]}" fill="#94a3b8" stroke-width="3"/>`).join("")}<circle cx="784" cy="262" r="6" fill="${K}"/>
<path d="M860 240h52M860 262h60M860 284h52" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M930 226q14-16 0-32t0-32M952 236q14-16 0-32" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
<rect x="590" y="566" width="180" height="44" rx="6" fill="#d6a46b" stroke-width="5"/><path d="M650 588h60" stroke-width="6" stroke-linecap="round"/><path d="M600 568q30-30 60-6q30-26 56-2q30-18 48 6z" fill="#92400e" stroke-width="4"/>
<rect x="470" y="580" width="40" height="32" fill="#475569" stroke-width="5"/><rect x="790" y="580" width="40" height="32" fill="#475569" stroke-width="5"/></g>
<g fill="none" stroke="${K}" stroke-width="3"><path d="M344 158H480"/><path d="M344 298H520"/><path d="M344 478H500"/><path d="M920 98 800 236"/><path d="M920 338H800"/><path d="M920 540 770 590"/></g>
<g fill="${R}" stroke="${K}" stroke-width="3">${[[480, 158], [520, 298], [500, 478], [800, 236], [800, 338], [770, 590]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")}</g></svg>
<h2 class="cap" style="left:44px;top:40px;width:330px;font-size:26px" data-animate>ข้างในเครื่องหมักเร็ว</h2>
${[["ช่องเติม", "รับเศษอาหารได้ครั้งละ 50 กิโลกรัม", 150], ["ใบมีดบดคู่", "บดจนชิ้นเล็กกว่า 2 เซนติเมตร", 290], ["ขดลวดความร้อน", "คุมไว้ที่ 65 องศา ฆ่าเชื้อและไล่ความชื้น", 470]].map(([h, p, y]) => `<div class="co" style="left:44px;top:${y}px" data-animate><h3>${h}</h3><p>${p}</p></div>`).join("")}
${[["พัดลมกรองกลิ่น", "อากาศผ่านถ่านก่อนออกนอกเครื่อง", 90], ["ถังหมุนผสม", "หมุนทุก 15 นาที คลุกกับขี้เลื่อย", 330], ["ลิ้นชักปุ๋ย", "ได้ปุ๋ยราวหนึ่งในห้าของน้ำหนักเดิม ภายใน 24 ชั่วโมง", 532]].map(([h, p, y]) => `<div class="co" style="left:930px;top:${y}px" data-animate><h3>${h}</h3><p>${p}</p></div>`).join("")}`),

    s(8, "โปรดติดตาม", `
<svg class="d cp-art" viewBox="0 0 1280 676" aria-hidden="true"><defs>${clip("cp8", [[20, 18], [800, 18], [760, 658], [20, 658]])}</defs>
<g clip-path="url(#cp8)"><rect width="1280" height="676" fill="#fdba74"/>${rays(420, 420, 28, 900, "#fed7aa", "#fdba74")}<circle cx="420" cy="420" r="110" fill="${Y}" stroke="${K}" stroke-width="5"/><rect y="420" width="1280" height="260" fill="#3b82f6"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 84} 440q21-12 42 0t42 0" fill="none" stroke="#bfdbfe" stroke-width="4"/>`).join("")}<path d="M0 420h800" stroke="${K}" stroke-width="5"/>${hero(560, 420, 0.62)}</g>
${panel([[20, 18], [800, 18], [760, 658], [20, 658]], "none")}</svg>
<div class="cap tbc" data-animate><h2>โปรดติดตามตอนต่อไป…</h2><p>สองสัปดาห์แรก ถุงที่ลงคลองลดจากวันละ 9 ใบเหลือ 2 ใบ แต่ปุ๋ยเริ่มกองเต็มหลังตลาด</p></div>
<div class="next" data-animate><svg viewBox="0 0 370 230" aria-hidden="true"><rect width="370" height="230" fill="${G}"/>${rays(185, 250, 18, 400, "#22c55e", G)}<path d="M120 230l16-84h98l16 84z" fill="#c2410c" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="128" y="130" width="114" height="24" rx="5" fill="#ea580c" stroke="${K}" stroke-width="5"/><path d="M185 130V70" stroke="${K}" stroke-width="6"/><path d="M185 92q-50-10-62-52q46 0 62 52zM185 80q44-12 56-56q-44 2-56 56z" fill="#86efac" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text x="20" y="44" font-family="Bangers" font-size="34" fill="#fff" stroke="${K}" stroke-width="2" paint-order="stroke">NEXT ISSUE</text></svg>
<div class="in"><p class="en" style="color:${R}">ISSUE 08 · ฉบับที่ 8</p><h3>ปุ๋ยจากตลาด<br>กลับไปสวนริมคลอง</h3><p>แจกทุกแผง วันจันทร์ที่ 4 พฤษภาคม 2569</p></div></div>`),
  ].join("\n"),
};
