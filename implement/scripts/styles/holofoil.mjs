/*
DRAWING PLAN — Holo Foil / 1280 x 660 stage, 8 views of one fictional card world.

1 COVER  Left copy 56..486; right art stage 700x640 (48.6% of slide). One 420x590 AUREOLE card
  tilted -6deg over two foil card backs and a satin cushion. Light: magenta/cyan cone from the
  upper right, white metal bevel, dark grounded shadow. Motion: conic sweep behind art, radial
  glare translate over art, velvet flakes drift.
2 ANATOMY  Card and 7-layer foil stack at 476..836 x 66..566; six leader notes at 56 and 930.
  Hero card 360x500 with 54-facet crystal; each layer, rim, name band and serial is named.
  Light: cool key from top-left, warm bounce from lower-right. Motion: velvet flakes.
3 TILT  Copy 56..430, angle readout and 64px rail below; 560x620 stage with a 420x590 AUREOLE
  card. Coordinate grid and halo sit behind the card. Art stays visible; at +24deg the foil
  reveals a bright fact plaque. Light: halo behind card, edge-white. Motion: rail/keyboard changes
  tilt, canvas redraws card, vertical glare and radial glare move by transform.
4 BINDER  Copy 56..600; 600x628 binder at right (40.9% of slide). Three metal rings, translucent
  3x3 page, eight full-colour cards with different 54-facet crystals and one empty pocket.
  Light: cool strip from rings, coloured pocket bounce. Motion: conic sweep rotates, flakes drift.
5 FAN  Copy/detail 56..312; 970x590 fan at 300..1270. Seven 168x240 cards radiate around one
  pivot below the stage, overlapped in a true fan; each has its own crystal and perk. Selected
  card rises 34px and straightens. Light: circular halo under fan. Motion: sweep rotates,
  selection redraws the canvas, flakes drift.
6 RARITY  Copy and 55/25/15/5 key at left, total 100%; 790x610 pyramid at right. Ten bright
  silver card backs in rows 4+3+2+1, all with prism emblems and foil grain. Light: violet cone,
  white rim. Motion: velvet flakes drift.
7 GRADING  Large 580x620 slab at left with 360x506 AUREOLE, clear screws and silver seal label;
  score block right with 9.5 and four bars 9.6/9.5/9.4/9.5 (mean 9.5). Light: studio key left,
  glass edges. Motion: conic sweep rotates, flakes drift.
8 CLOSE  420x570 sealed silver-foil pack (rotated -2.5deg) at centre-left, copy at right. Intact
  crimped top/bottom, dashed tear line, PRISMON ribbon, IRIS 003, SOLSTICE crystal art. Light:
  blue-pink rim, contact shadow. Motion: conic sweep, radial glare, flakes drift.

MATERIAL RECIPE: every face is a light-silver gradient + conic-gradient (#ff9ad5,#ffe08a,
#9dffb0,#7fe3ff,#b9a2ff) under color-dodge/overlay + 5px micro-lines + an SVG sparkle grain made
from exactly 200 tiny triangles + a polished metal 5px rim. Every named card draws 9 crystals x
6 facets = 54 crystal facets, full colour, seeded by card name. No full-slide scrim.
*/

import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "holofoil", S = `[data-style="${id}"]`, N = 8;
const BG = "#0c0c14", PANEL = "#1b1b2a", INK = "#e8f6ff", BLUE = "#9be8ff", PINK = "#ffb3f0", LIME = "#f8ffb0";
const DARK = "#0b1222";

const PALETTES = [
  ["#ff4db8", "#ffbb55", "#d7ff6b", "#5fffe0", "#63c8ff", "#b68cff"],
  ["#7a5cff", "#48c7ff", "#62ffd1", "#f6ff8a", "#ff9ede", "#ffd36e"],
  ["#00c97a", "#9dff69", "#e9ff7c", "#45e2ff", "#7d89ff", "#ff6bcb"],
  ["#0ca8ff", "#5de8ff", "#a5fff1", "#ffd774", "#ff7fc3", "#8f83ff"],
  ["#ff5a3c", "#ffbd45", "#ffec72", "#ff84ba", "#b06aff", "#56cfff"],
  ["#ffd03d", "#fff27a", "#ff9b42", "#ff6b8a", "#bf75ff", "#61e6ff"],
  ["#8a6bff", "#d07cff", "#ff8bd5", "#ffc26e", "#75e8ff", "#98ffb3"],
  ["#55d6ff", "#90fff2", "#f4ffc4", "#ffe07b", "#ff90b9", "#a38aff"],
];

const CARDS = [
  { name: "AUREOLE", tier: "MYTHIC", short: "MYTH", no: "01/90", shape: 0, pal: 0 },
  { name: "LUNARK", tier: "LEGENDARY", short: "LEG", no: "04/90", shape: 1, pal: 1 },
  { name: "MOSSHEART", tier: "RARE", short: "RARE", no: "12/90", shape: 2, pal: 2 },
  { name: "TIDECLAW", tier: "ULTRA RARE", short: "ULTRA", no: "08/90", shape: 3, pal: 3 },
  { name: "CINDERWING", tier: "RARE", short: "RARE", no: "18/90", shape: 4, pal: 4 },
  { name: "SOLSTICE", tier: "SECRET", short: "SEC", no: "02/90", shape: 5, pal: 5 },
  { name: "VEILMOTH", tier: "UNCOMMON", short: "UNCOM", no: "33/90", shape: 6, pal: 6 },
  { name: "STARWHALE", tier: "LEGENDARY", short: "LEG", no: "21/90", shape: 7, pal: 7 },
];
const BY_NAME = Object.fromEntries(CARDS.map(c => [c.name, c]));

const PERKS = [
  ["ตรวจสภาพก่อนซื้อ", "ตรวจรอยขอบและฟอยล์ก่อนส่งต่อ"],
  ["จองภาพหน้าปก", "เลือกภาพหน้าปกจากภาพร่างสามแบบ"],
  ["ส่งฟรีหนึ่งครั้ง", "ส่งใบคะแนนสูงถึงบ้านโดยไม่คิดค่าส่ง"],
  ["ทำเวิร์กช็อปกับศิลปิน", "ลงสีอะคริลิกบนการ์ดเปล่าหนึ่งใบ"],
  ["ซ่อมกล่องสะสม", "เปลี่ยนฟิล์มกันรอยและลิ้นกล่อง"],
  ["เข้าคิวงานพบศิลปิน", "ได้คิวลงลายเซ็นรอบถัดไป"],
  ["โหวตภาพชุดถัดไป", "ร่วมเลือกธีมสวนดาวหรือทะเลแก้ว"],
];

const FORMS = [
  [17, .012, "198478655"],
  [24, .055, "569286473"],
  [21, .024, "468179385"],
  [25, .095, "367218695"],
  [20, .018, "158268471"],
  [22, -.09, "246879543"],
  [23, .04, "245689431"],
  [15, .12, "358797654"],
];

const INFO = Object.fromEntries(CARDS.map(c => [c.name, { s: c.shape, p: c.pal, sh: c.short, n: c.no }]));
const FAN_ANGLES = [-47, -31.3, -15.7, 0, 15.7, 31.3, 47];
const FAN_CX = 498, FAN_CY = 690, FAN_R = 440;

function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h) % 2000000000 + 1;
}
function rng(seed) {
  let s = seed % 2147483647 || 1;
  return () => (s = s * 16807 % 2147483647) / 2147483647;
}

function fanHits() {
  return CARDS.slice(0, 7).map((c, i) => {
    const a = FAN_ANGLES[i] * Math.PI / 180;
    const x = FAN_CX + Math.sin(a) * FAN_R, y = FAN_CY - Math.cos(a) * FAN_R;
    return `<button type="button" class="hf-hit" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px" data-name="${c.name}" data-a="${FAN_ANGLES[i]}" aria-label="${c.name} · ${PERKS[i][0]}"></button>`;
  }).join("");
}

function scene(n, cls, sw, sh, extra = "") {
  return `<div class="hf-scene ${cls}">${[1,3,4].includes(n)?'<span class="hf-sweep" aria-hidden="true"></span>':''}<canvas class="hf-stage" data-stage="${n}" data-sw="${sw}" data-sh="${sh}" aria-hidden="true"></canvas>${extra}</div>`;
}
function s(n, section, body) {
  body = body.replace(/\n\s*/g, "");
  return slide({ cls: `hf hf${n}`, brand: "PRISMON CARDS", section, foot: "ข้อมูลสาธิต · ชุดการ์ดสมมติ", n, total: N, back: `<canvas class="hf-velvet" data-hf="${n}" width="1280" height="720" aria-hidden="true"></canvas>` }, body, n === 1);
}
const compactScript = x => x.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^[ \t]*\/\/.*$/gm, "").replace(/^[ \t]+/gm, "").replace(/\n{2,}/g, "\n").trim();
function minJs(src) {
  let out = "", i = 0, q = "";
  const word = c => /[A-Za-z0-9_$]/.test(c || "");
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (q) {
      out += c;
      if (c === "\\") { out += n || ""; i += 2; continue; }
      if (c === q) q = "";
      i++; continue;
    }
    if (c === "'" || c === '"' || c === "`") { q = c; out += c; i++; continue; }
    if (c === "/" && n === "/") { i += 2; while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (/\s/.test(c)) {
      let j = i + 1; while (j < src.length && /\s/.test(src[j])) j++;
      const a = src[i - 1], b = src[j];
      if (word(a) && word(b)) out += " ";
      i = j; continue;
    }
    out += c; i++;
  }
  return out;
}
const packCss = x => x.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,>])\s*/g, "$1").replace(/;}/g, "}").replace(/\b0px\b/g, "0").replace(/(^|[^0-9])0\.(\d+)/g, "$1.$2").replace(/#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3\b/gi, "#$1$2$3").trim();

export default {
  id,
  name: "Holo Foil",
  category: "product",
  register: "sales",
  transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Zen+Dots&family=Chakra+Petch:wght@400;600&display=swap",
  icons: [["diamond", "fill"]],
  routing: {
    useWhen: "เปิดตัวสินค้าสะสม งานขายการ์ด และเรื่องที่ภาพเปลี่ยนสีตามมุมแสง",
    fonts: "Zen Dots EN · Chakra Petch 600 TH",
    grammar: "การ์ดพื้นเงินเคลือบฟอยล์เจ็ดชั้น ภาพคริสตัล 54 เหลี่ยมเปลี่ยนสีตามมุมแสง และชุดจัดวางต่างกันทุกหน้า",
    avoid: "เอกสารราชการ ตารางการเงิน และภาพสินค้าจริง",
  },
  css: packCss(shellCss(id, { a1: BLUE, a2: PINK, a3: LIME, bg0: BG, bg1: PANEL, ink: INK, muted: "#b7c3dd", line: "rgba(155,232,255,.25)", soft: "#25233c" }, { display: '"Zen Dots","Chakra Petch",sans-serif', stage: 660, sans: '"Chakra Petch","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:radial-gradient(90% 100% at 72% 26%,#25213f 0,${BG} 68%);color:${INK}}
${S} .hf-velvet{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;pointer-events:none}
html${S}${S} .header{left:56px;top:28px;padding:0;color:${INK};z-index:8}
html${S}${S} .header .mark{width:30px;height:30px;color:${PINK};display:grid;place-items:center}
html${S}${S} .header .mark svg{width:30px;height:30px;display:block}
html${S}${S} .brand-text strong{font:600 14px/1.3 "Zen Dots";letter-spacing:.06em;color:${INK}}
html${S}${S} .brand-text span{font:400 14px/1.4 "Chakra Petch";color:#c6d1ea}
html${S}${S} .footer{left:50px;right:50px;bottom:0;height:60px;padding:0;color:#c2cde6;font:400 15px/1.35 "Chakra Petch";z-index:8}
${S} .footer span:last-child{font-family:"Zen Dots";font-size:14px;color:${BLUE}}
${S} .content{z-index:4}
${S} :is(h1,h2,h3){font-family:"Chakra Petch","Leelawadee UI",sans-serif;font-weight:600;color:${INK};letter-spacing:-.018em}
${S} h1{font-size:104px;line-height:1.34}${S} h2{font-size:54px;line-height:1.34}
${S} p{font:400 19px/1.58 "Chakra Petch","Leelawadee UI",sans-serif;color:#eef4ff;margin:0}
${S} strong{font-weight:600;color:${INK}}
@keyframes hfEnter{from{opacity:0;transform:translateY(24px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes hfWord{from{opacity:0;transform:translateY(.5em) scale(.95)}to{opacity:1;transform:none;filter:none}}
@keyframes hfSpin{to{transform:rotate(360deg)}}
@keyframes hfGlint{0%,100%{transform:translate(-14%,-8%) rotate(-4deg) scale(1)}50%{transform:translate(12%,8%) rotate(4deg) scale(1.04)}}
${S} .slide.active [data-animate]{animation:hfEnter .9s cubic-bezier(.18,.78,.25,1.08) both}
${S} .slide.active [data-words] .w{display:inline-block;animation:hfWord .7s cubic-bezier(.18,.78,.25,1.08) both}
${S} .hf-kicker{display:block;font:600 15px/1.4 "Zen Dots";letter-spacing:.08em;color:${PINK};margin-bottom:5px}
${S} .hf-lead{max-width:440px;margin-top:14px}
${S} .hf-scene{position:absolute;z-index:2;display:block}
${S} .hf-stage{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:2}
${S} .hf-sweep{position:absolute;border-radius:50%;pointer-events:none;z-index:1;background:conic-gradient(#ff9ad5,#ffe08a,#9dffb0,#7fe3ff,#b9a2ff,#ff9ad5);mix-blend-mode:screen;opacity:.2;animation:hfSpin 17s linear infinite}
${S} .hf-glare{position:absolute;z-index:3;pointer-events:none;border-radius:50%;background:radial-gradient(ellipse at 34% 30%,#fff,#9be8ff73 18%,#ffb3f02e 38%,#0000 64%);mix-blend-mode:screen;opacity:.62;animation:hfGlint 7s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){${S} .hf-sweep,${S} .hf-glare{animation:none!important}}
html${S}[data-motion="light"] .hf-sweep,html${S}[data-motion="light"] .hf-glare{animation:none!important}
${S} .hf1 .hf-copy1{left:56px;top:114px;width:440px}${S} .hf1 .hf-copy1 h1{margin-top:3px}
${S} .hf-scene1{left:540px;top:18px;width:700px;height:640px}
${S} .hf-scene1 .hf-sweep{left:90px;top:34px;width:520px;height:520px}
${S} .hf-scene1 .hf-glare{left:166px;top:56px;width:368px;height:400px}
${S} .hf2 .hf-copy2{left:56px;top:92px;width:356px}${S} .hf2 .hf-copy2 p{margin-top:10px}
${S} .hf-note{position:absolute;z-index:5;width:286px;padding-top:8px;border-top:1px solid rgba(155,232,255,.68)}
${S} .hf-note b{display:block;font:600 18px/1.35 "Chakra Petch";color:${INK}}${S} .hf-note span{display:block;margin-top:3px;font:400 16px/1.45 "Chakra Petch";color:#d8e2f5}
${S} .hf-note1{left:56px;top:388px}${S} .hf-note2{left:56px;top:474px}${S} .hf-note3{left:56px;top:560px}
${S} .hf-note4{left:930px;top:118px}${S} .hf-note5{left:930px;top:242px}${S} .hf-note6{left:930px;top:366px}
${S} .hf-scene2{left:56px;top:34px;width:1168px;height:620px}
${S} .hf3 .hf-copy3{left:56px;top:84px;width:390px}${S} .hf3 .hf-copy3 p{margin-top:10px;max-width:380px}
${S} .hf-anglebox{left:56px;top:344px;width:330px}
${S} .hf-anglebox .k{display:block;font:600 15px/1.3 "Chakra Petch";color:${BLUE};letter-spacing:.08em}
${S} .hf-anglebox b{display:block;margin-top:2px;font:600 68px/1.2 "Zen Dots";color:${LIME};letter-spacing:-.045em;white-space:nowrap}
${S} .hf-anglebox .st{display:block;margin-top:1px;font:600 18px/1.45 "Chakra Petch";color:#e2eafb;white-space:nowrap}
${S} .hf-tiltrack{left:56px;top:556px;width:382px;height:64px;border-radius:999px;background:linear-gradient(180deg,rgba(33,31,58,.92),rgba(14,14,27,.94));box-shadow:inset 0 0 0 1px rgba(155,232,255,.34),0 10px 20px rgba(0,0,0,.32);cursor:ew-resize}
${S} .hf-tiltrack::before{content:"";position:absolute;left:22px;right:22px;top:29px;height:4px;border-radius:4px;background:linear-gradient(90deg,${BLUE},${PINK} 47%,${LIME} 74%,${BLUE})}
${S} .hf-tiltknob{position:absolute;left:var(--t,50%);top:6px;width:52px;height:52px;margin-left:-26px;border-radius:50%;border:2px solid #fff;background:radial-gradient(circle at 35% 30%,#fff 0,#ffb3f0 34%,#9be8ff 62%,#5a5892 100%);box-shadow:0 0 0 4px rgba(155,232,255,.28),0 8px 18px rgba(0,0,0,.48);cursor:grab;touch-action:none}
${S} .hf-tiltknob::after{content:"";position:absolute;inset:16px;border-radius:50%;background:${DARK};opacity:.72}
${S} .hf-tiltknob:focus-visible{outline:3px solid ${LIME};outline-offset:5px}
${S} .hf-scene3{left:560px;top:22px;width:620px;height:630px}
${S} .hf-scene3 .hf-sweep{left:80px;top:30px;width:460px;height:460px;opacity:.16}
${S} .hf4 .hf-copy4{left:56px;top:92px;width:510px}${S} .hf4 .hf-copy4 p{width:480px;margin-top:12px}
${S} .hf-scene4{left:638px;top:20px;width:602px;height:630px}
${S} .hf-scene4 .hf-sweep{left:110px;top:40px;width:400px;height:400px;opacity:.15}
${S} .hf5 .hf-copy5{left:56px;top:84px;width:260px}${S} .hf5 .hf-copy5 h2{font-size:48px}${S} .hf5 .hf-copy5 p{margin-top:10px}
${S} .hf-detail{left:56px;top:330px;width:258px;padding-left:15px;border-left:3px solid ${PINK}}
${S} .hf-perk-index{display:block;font:600 15px/1.3 "Zen Dots";color:${BLUE};letter-spacing:.03em}
${S} .hf-detail strong{display:block;margin-top:5px;font:600 24px/1.3 "Chakra Petch";color:${LIME}}
${S} .hf-detail span{display:block;margin-top:7px;font:400 18px/1.5 "Chakra Petch";color:#e2eafb}
${S} .hf-scene5{left:300px;top:50px;width:970px;height:590px}
${S} .hf-hit{position:absolute;width:92px;height:160px;padding:0;border:0;border-radius:18px;background:transparent;color:${INK};transform:translate(-50%,-50%);transition:transform .3s cubic-bezier(.16,.82,.28,1.08);cursor:pointer;z-index:4}
${S} .hf-hit[aria-pressed=true]{transform:translate(-50%,-50%) translateY(-34px)}
${S} .hf-hit:focus-visible{outline:3px solid ${LIME};outline-offset:4px;background:rgba(155,232,255,.07)}
${S} .hf6 .hf-copy6{left:56px;top:92px;width:356px}${S} .hf6 .hf-copy6 p{margin-top:10px}
${S} .hf-rare-list{left:56px;top:326px;width:326px}
${S} .hf-rare{display:grid;grid-template-columns:12px 88px 1fr;gap:10px;align-items:center;height:42px}
${S} .hf-rare i{width:12px;height:12px;transform:rotate(45deg);background:var(--c);box-shadow:0 0 12px var(--c)}
${S} .hf-rare b{font:600 25px/1 "Zen Dots";color:${INK};white-space:nowrap}${S} .hf-rare span{font:600 18px/1.35 "Chakra Petch";color:#e0e8f9}
${S} .hf-total{display:flex;align-items:baseline;gap:12px;margin-top:8px;padding-top:10px;border-top:1px solid rgba(155,232,255,.42)}
${S} .hf-total b{font:600 72px/1 "Zen Dots";color:${LIME};letter-spacing:-.04em}${S} .hf-total span{font:600 16px/1.3 "Chakra Petch";color:${INK}}
${S} .hf-scene6{left:430px;top:36px;width:790px;height:610px}
${S} .hf-scene7{left:52px;top:78px;width:640px;height:580px}
${S} .hf-score{left:700px;top:78px;width:520px}
${S} .hf-score h2{font-size:50px}${S} .hf-score>p{margin-top:10px;max-width:500px}
${S} .hf-totalrow{display:flex;align-items:flex-end;gap:18px;margin-top:12px}
${S} .hf-big{font:600 112px/1 "Zen Dots";color:${LIME};letter-spacing:-.06em;white-space:nowrap;text-shadow:0 0 28px rgba(155,232,255,.26)}
${S} .hf-totalnote{display:block;padding-bottom:12px;font:600 16px/1.35 "Chakra Petch";color:#e2eafb}
${S} .hf-bars{margin-top:8px;display:grid;gap:9px}
${S} .hf-bar{display:grid;grid-template-columns:126px 1fr 54px;gap:12px;align-items:center;height:30px}
${S} .hf-bar span{font:600 16px/1.2 "Chakra Petch";color:#e2eafb;white-space:nowrap}
${S} .hf-bar i{position:relative;display:block;height:7px;border-radius:7px;background:rgba(232,246,255,.17);overflow:hidden}
${S} .hf-bar i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--v);background:linear-gradient(90deg,${BLUE},${PINK} 56%,${LIME});box-shadow:0 0 12px rgba(155,232,255,.34)}
${S} .hf-bar b{font:600 20px/1 "Zen Dots";color:${INK};text-align:right;white-space:nowrap}
${S} .hf-scene8{left:260px;top:58px;width:500px;height:590px}
${S} .hf-scene8 .hf-glare{left:128px;top:94px;width:250px;height:270px}
${S} .hf-copy8{left:762px;top:112px;width:458px}${S} .hf-copy8 h1{font-size:88px;margin-top:4px}${S} .hf-copy8 p{margin-top:16px;max-width:438px}
@media(max-width:720px){
  html${S}${S} .header{position:relative;inset:auto;width:auto;height:auto;padding:14px 22px 10px;color:${INK};align-items:flex-start}
  ${S} .content{position:relative;inset:auto;display:flex;flex-direction:column;gap:0;padding:0 0 8px}
  ${S} .content>*{position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;inset:auto!important;width:auto!important;height:auto!important;margin:0;padding:14px 22px!important}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;display:flex;justify-content:space-between;gap:14px;color:#c2cde6}
  ${S} h1{font-size:56px;line-height:1.34}${S} h2{font-size:36px;line-height:1.34}${S} p{font-size:18px;line-height:1.58}
  ${S} .hf1 .hf-copy1,${S} .hf2 .hf-copy2,${S} .hf4 .hf-copy4,${S} .hf5 .hf-copy5,${S} .hf6 .hf-copy6,${S} .hf-copy8{width:auto!important;text-align:left!important}
  ${S} .hf-copy8 h1{font-size:52px}${S} .hf2 .hf-copy2 p,${S} .hf4 .hf-copy4 p,${S} .hf-copy8 p{width:auto;max-width:none}
  ${S} .hf-scene{width:100%!important;height:auto!important;margin:4px 0!important;padding:0!important}
  ${S} .hf-scene1{height:430px!important}.hf-scene1 .hf-sweep{left:10%;top:5%;width:80%;height:80%}.hf-scene1 .hf-glare{left:25%;top:9%;width:50%;height:66%}
  ${S} .hf-scene2{height:430px!important}
  ${S} .hf-note{width:auto!important;margin:0 22px;padding:12px 0 0!important}
  ${S} .hf-note1,${S} .hf-note2,${S} .hf-note3,${S} .hf-note4,${S} .hf-note5,${S} .hf-note6{left:auto!important;top:auto!important}
  ${S} .hf-anglebox{width:auto!important;padding-top:8px!important;padding-bottom:4px!important}${S} .hf-anglebox b{font-size:58px}
  ${S} .hf-tiltrack{width:auto!important;margin:4px 22px 14px!important;padding:0!important}
  ${S} .hf-scene3{height:460px!important;padding:0!important}.hf-scene3 .hf-sweep{left:15%;top:6%;width:70%;height:70%}
  ${S} .hf-scene4{height:470px!important}.hf-scene4 .hf-sweep{left:20%;top:10%;width:60%;height:60%}
  ${S} .hf-scene5{height:540px!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px;align-content:start;padding:12px!important}
  ${S} .hf-scene5 .hf-stage{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:1!important}
  ${S} .hf-hit{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important;aspect-ratio:168/240;transform:none!important;z-index:3!important}
  ${S} .hf-hit[aria-pressed=true]{transform:translateY(-10px)!important}
  ${S} .hf-rare-list{width:auto!important;display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;padding-top:6px!important}
  ${S} .hf-rare{grid-template-columns:12px 68px 1fr;height:38px}${S} .hf-rare b{font-size:20px}${S} .hf-rare span{font-size:16px}
  ${S} .hf-total{grid-column:1/-1;margin-top:4px}${S} .hf-total b{font-size:58px}
  ${S} .hf-scene6{height:390px!important}
  ${S} .hf-scene7{height:460px!important}
  ${S} .hf-score{width:auto!important;text-align:left!important;padding-top:8px!important}${S} .hf-score h2{font-size:36px}
  ${S} .hf-totalrow{gap:12px;margin-top:6px}${S} .hf-big{font-size:88px}${S} .hf-totalnote{font-size:15px;padding-bottom:8px}
  ${S} .hf-bar{grid-template-columns:108px 1fr 48px;gap:9px;height:32px}${S} .hf-bar span{font-size:15px}${S} .hf-bar b{font-size:18px}
  ${S} .hf-scene8{height:440px!important}.hf-scene8 .hf-glare{left:28%;top:14%;width:44%;height:56%}
}
`),
  slides: [
    s(1, "ชุดเปิดตัว", `<div class="hf-copy1"><span class="hf-kicker" data-animate>IRIS SERIES · 003</span><h1 data-words>แสงเปลี่ยน<br>ทุกมุมใบ</h1><p class="hf-lead" data-animate>ชุด Iris 003 เก็บฟอยล์เจ็ดชั้นไว้บนพื้นเงิน แสงจึงพาแต่ละสีไล่ข้ามผิวการ์ดตามมุมที่มอง</p></div>${scene(1, "hf-scene1", 700, 640, '<span class="hf-glare"></span>')}`),
    s(2, "โครงสร้างใบ", `<div class="hf-copy2"><h2 data-words>หนึ่งใบ<br>ประกอบจากหลายชั้น</h2><p data-animate>จากพื้นเงินถึงขอบขัดเงา แสงต้องผ่านครบเจ็ดชั้นก่อนถึงชื่อการ์ด</p></div>

      ${scene(2, "hf-scene2", 450, 620)}
      <div class="hf-note hf-note1"><b>01 · พื้นเงินอัด</b><span>โลหะเบา สะท้อนฟอยล์ทั่วใบ</span></div>
      <div class="hf-note hf-note2"><b>02 · คริสตัล 54 เหลี่ยม</b><span>คริสตัลสีเต็มแยกตามชื่อการ์ด</span></div>
      <div class="hf-note hf-note3"><b>03 · ฟอยล์เจ็ดชั้น</b><span>สีรุ้งเรียงซ้อนใต้ภาพคริสตัล</span></div>
      <div class="hf-note hf-note4"><b>04 · ขอบเมทัลขัดเงา</b><span>กรอบเงินกว้าง 5 พิกเซล กันแสงหลุด</span></div>
      <div class="hf-note hf-note5"><b>05 · แถบชื่อการ์ด</b><span>ชื่อ ระดับ และเลขกำกับอ่านชัด</span></div>
      <div class="hf-note hf-note6"><b>06 · SERIAL 01/90</b><span>SERIAL เดียวทั้งชุด 90 ใบ</span></div>`),
    s(3, "มุมแสง", `<div class="hf-copy3"><h2 data-words>เอียงหนึ่งมุม<br>เห็นอีกชั้นหนึ่ง</h2><p data-animate>ฟอยล์เปิดข้อมูลลับเมื่อมุมสะท้อนผ่าน 24 องศา ภาพคริสตัลยังอยู่ครบทั้งใบ</p></div>
      <div class="hf-anglebox"><span class="k">มุมสะท้อน</span><b id="hfAngle">0°</b><span class="st" id="hfState">ชั้นลับยังซ่อน</span></div>
      <div class="hf-tiltrack" id="hfTiltTrack"><span class="hf-tiltknob" id="hfTiltKnob" style="--t:50%"></span></div>
      ${scene(3, "hf-scene3", 560, 620)}`),
    s(4, "หน้าบินเดอร์", `<div class="hf-copy4"><h2 data-words>เก้าช่อง<br>เว้นไว้หนึ่งที่</h2><p data-animate>แปดใบในบินเดอร์ใช้ภาพคริสตัลคนละแบบ ช่องที่เก้ายังว่างสำหรับใบที่ยังไม่พบ</p></div>${scene(4, "hf-scene4", 548, 628)}`),
    s(5, "แฟนเจ็ดสิทธิ์", `<div class="hf-copy5"><h2 data-words>เจ็ดใบ<br>เจ็ดสิทธิ์</h2><p data-animate>การ์ดแต่ละใบพกสิทธิ์คนละหนึ่งข้อ ประโยชน์จึงต่างกันทั้งเจ็ดใบ</p></div>
      <div class="hf-detail"><span class="hf-perk-index" id="hfPerkIndex">01 / 07</span><strong id="hfPerk">ตรวจสภาพก่อนซื้อ</strong><span id="hfPerkCopy">ตรวจรอยขอบและฟอยล์ก่อนส่งต่อ</span></div>
      ${scene(5, "hf-scene5", 970, 590, fanHits())}`),
    s(6, "ปิรามิดความหายาก", `<div class="hf-copy6"><h2 data-words>สี่ระดับ<br>เรียงเป็นปิรามิด</h2><p data-animate>จากฐานถึงยอด จำนวนใบลดลงตามเปอร์เซ็นต์ ความหายากจึงเห็นได้ก่อนเปิดซอง</p></div>
      <div class="hf-rare-list"><div class="hf-rare"><i style="--c:${BLUE}"></i><b>55%</b><span>ธรรมดา</span></div><div class="hf-rare"><i style="--c:${LIME}"></i><b>25%</b><span>หายาก</span></div><div class="hf-rare"><i style="--c:${PINK}"></i><b>15%</b><span>พิเศษ</span></div><div class="hf-rare"><i style="--c:#b68cff"></i><b>5%</b><span>ลับ</span></div><div class="hf-total"><b>100%</b><span>รวมทั้งสี่ระดับ</span></div></div>
      ${scene(6, "hf-scene6", 790, 610)}`),
    s(7, "เกรดการ์ด", `${scene(7, "hf-scene7", 490, 570)}
      <div class="hf-score"><h2 data-words>คะแนนรวม<br>ตรวจครบสี่ด้าน</h2><p data-animate>สแล็บโปร่งใสยึดการ์ดไว้แน่น คะแนนรวม 9.5 คือค่าเฉลี่ยของสี่ด้านที่ตรวจ</p><div class="hf-totalrow"><div class="hf-big" data-animate>9.5</div><span class="hf-totalnote">เฉลี่ย 4 ด้าน</span></div><div class="hf-bars"><div class="hf-bar"><span>จัดกึ่งกลาง</span><i style="--v:96%"></i><b>9.6</b></div><div class="hf-bar"><span>มุมการ์ด</span><i style="--v:95%"></i><b>9.5</b></div><div class="hf-bar"><span>ขอบการ์ด</span><i style="--v:94%"></i><b>9.4</b></div><div class="hf-bar"><span>ผิวฟอยล์</span><i style="--v:95%"></i><b>9.5</b></div></div></div>`),
    s(8, "ซองปิดผนึก", `<div class="hf-copy8"><span class="hf-kicker" data-animate>SEALED · IRIS 003</span><h1 data-words>ก่อนฉีกซีล<br>ทุกใบยังเป็นไปได้</h1><p data-animate>ซอง Iris 003 ปิดผนึกเจ็ดชั้นขอบฟอยล์ เส้นฉีกยังไม่แตะ และภาพที่ได้ยังเป็นความลับ</p></div>${scene(8, "hf-scene8", 500, 590, '<span class="hf-glare"></span>')}`),
  ].join(""),
  script: compactScript(liveJs) + minJs(String.raw`
{
  const INFO=${JSON.stringify(INFO)},PALS=${JSON.stringify(PALETTES)},FORMS=${JSON.stringify(FORMS)},PERKS=${JSON.stringify(PERKS)};
  const TAU=Math.PI*2;
  const rnd=function(seed){let s=seed%2147483647||1;return function(){s=s*16807%2147483647;return s/2147483647};};
  const hash=function(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h)%2000000000+1;};
  const mix=function(a,b,t){const pa=a.replace('#',''),pb=b.replace('#','');let o='#';for(let i=0;i<6;i+=2){o+=Math.round(parseInt(pa.slice(i,i+2),16)*(1-t)+parseInt(pb.slice(i,i+2),16)*t).toString(16).padStart(2,'0');}return o;};
  const rr=function(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}};
  const tri=function(c,A,B,C,fill,alpha){c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.closePath();c.fillStyle=fill;c.globalAlpha=alpha==null?1:alpha;c.fill();c.globalAlpha=1;};
  const M=mix;
  const fitText=function(c,txt,x,y,max,size,font,weight,align){size=Math.max(size,14);c.font=weight+' '+size+'px '+font+',sans-serif';c.textBaseline='middle';c.textAlign=align||'left';const m=c.measureText(txt).width;if(m<=max){c.fillText(txt,x,y);return;}c.save();c.translate(x,y);c.scale(max/m,1);c.fillText(txt,0,0);c.restore();};
  const CN=Object.keys(INFO);
  const star=function(c,x,y,s){let g=c.createRadialGradient(x,y,0,x,y,s*3);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(155,232,255,.5)');g.addColorStop(.55,'rgba(255,179,240,.16)');g.addColorStop(1,'rgba(255,179,240,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,s*3,0,TAU);c.fill();c.save();c.translate(x,y);c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.moveTo(0,-s*2);c.lineTo(s*.42,-s*.42);c.lineTo(s*2,0);c.lineTo(s*.42,s*.42);c.lineTo(0,s*2);c.lineTo(-s*.42,s*.42);c.lineTo(-s*2,0);c.lineTo(-s*.42,-s*.42);c.closePath();c.fill();c.restore();};
  let grain=null;
  const gg=['','',''],gc=['#ffffff','#9be8ff','#ffb3f0'],gr=rnd(90210);
  for(let i=0;i<200;i++){const x=Math.round(4+gr()*412),y=Math.round(4+gr()*582),s=1+gr()*3.2,a=gr()*TAU,ax=Math.round(Math.cos(a)*s*2.4),ay=Math.round(Math.sin(a)*s*2.4),bx=Math.round(Math.cos(a+2.34)*s*1.5),by=Math.round(Math.sin(a+2.34)*s*1.5),cx=Math.round(Math.cos(a+4.12)*s*1.4),cy=Math.round(Math.sin(a+4.12)*s*1.4);gg[i%3]+='M'+x+' '+y+'l'+ax+' '+ay+'l'+(bx-ax)+' '+(by-ay)+'l'+(cx-bx)+' '+(cy-by)+'z';}
  const grainUrl='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="590" viewBox="0 0 420 590"><path fill="'+gc[0]+'" d="'+gg[0]+'"/><path fill="'+gc[1]+'" d="'+gg[1]+'"/><path fill="'+gc[2]+'" d="'+gg[2]+'"/></svg>');
  const gi=new Image();gi.onload=function(){grain=gi;paintAll();};gi.src=grainUrl;

  const lf=function(c,x,y,l,a,f,al){c.save();c.globalAlpha=al==null?1:al;c.fillStyle=f;c.beginPath();c.ellipse(x,y,l*.54,l*.2,a,0,TAU);c.fill();c.restore();};
  const dr=function(c,x,y,r,a,f,al){c.save();c.globalAlpha=al==null?1:al;c.fillStyle=f;c.beginPath();c.ellipse(x,y,r*.66,r*1.34,a,0,TAU);c.fill();c.restore();};
  function art(c,name,x,y,w,h){
    const q=INFO[name]||{s:0,p:0},P=PALS[q.p],r=rnd(hash(name)+q.s*113+7),k=q.s,cx=150,cy=176;
    c.save();c.translate(x,y);c.scale(w/300,h/360);
    let g=c.createLinearGradient(30,35,270,325);g.addColorStop(0,M(P[1],'#ffffff',.25));g.addColorStop(.45,P[0]);g.addColorStop(1,M(P[4],'#0c101d',.23));
    const fp=function(d,al){const p=new Path2D(d);c.save();if(al!=null)c.globalAlpha=al;c.fillStyle=g;c.fill(p);c.restore();return p;};
    let p;
    if(k===0){p=fp('M150 46L207 102L190 265L150 314L108 265L92 102Z');c.strokeStyle='rgba(255,255,255,.84)';c.lineWidth=1.7;c.stroke(p);}
    else if(k===1){p=new Path2D();p.arc(151,178,99,Math.PI*.56,Math.PI*1.54);p.arc(186,151,83,Math.PI*1.54,Math.PI*.56,true);p.closePath();c.fillStyle=g;c.fill(p);for(let i=0;i<3;i++){const t=i*2.1+1,d=92+r()*30,x=cx+Math.cos(t)*d,y=cy+Math.sin(t)*d*.8;tri(c,[x,y-3],[x+4,y],[x,y+3],P[i%6],.8);}}
    else if(k===2){fp('M132 316C145 258 145 204 134 154L154 171C164 213 163 265 170 316Z');c.strokeStyle=M(P[2],'#101220',.28);c.lineCap='round';for(let i=0;i<2;i++){const bx=[101,204][i],by=[162,154][i];c.lineWidth=7;c.beginPath();c.moveTo(150,236-i*30);c.quadraticCurveTo((150+bx)*.5,by+18,bx,by);c.stroke();}for(let i=0;i<12;i++){const t=i*2.5,d=20+r()*82,x=cx+Math.cos(t)*d,y=139+Math.sin(t)*d*.72+r()*12;lf(c,x,y,14+r()*15,t+.5,M(P[i%6],i%2?'#07101b':'#ffffff',.25+(i%3)*.06),.78);}}
    else if(k===3){for(let v=0;v<3;v++){c.save();c.translate(v*4,v*36-15);p=fp('M8 92C55 20 103 45 145 91C169 66 197 111 292 61L300 192L0 192Z',.86-v*.1);c.strokeStyle='rgba(255,255,255,.68)';c.lineWidth=2;c.stroke(p);c.restore();}for(let i=0;i<5;i++)dr(c,40+r()*220,112+r()*98,2+r()*4,(r()-.5)*1.5,P[i%6],.68);}
    else if(k===4){p=new Path2D('M152 45C199 99 232 143 214 202C207 237 185 273 159 307C130 279 98 266 83 229C62 178 108 137 125 80C137 107 145 105 152 45Z');for(let v=0;v<3;v++){c.save();c.translate(150,180);c.scale(1-v*.16,1-v*.15);c.translate(-150,-180);c.globalAlpha=.92-v*.16;c.fillStyle=g;c.fill(p);c.restore();}for(let i=0;i<5;i++){const t=r()*TAU,d=58+r()*60;dr(c,150+Math.cos(t)*d,174+Math.sin(t)*d*.96,2+r()*3.5,(r()-.5)*2,P[i%6],.7);}}
    else if(k===5){p=fp('M150 61L167 135L231 95L191 159L265 176L191 193L231 257L167 217L150 291L133 217L69 257L109 193L35 176L109 159L69 95L133 135Z');c.strokeStyle='rgba(255,255,255,.82)';c.lineWidth=1.3;c.stroke(p);for(let i=0;i<4;i++){const t=i*1.9,d=92+r()*28,x=cx+Math.cos(t)*d,y=cy+Math.sin(t)*d*.82;tri(c,[x,y-3],[x+4,y],[x,y+3],P[i%6],.82);}}
    else if(k===6){const wing='M145 178C101 105 43 77 28 121C64 124 91 153 111 189C77 177 45 193 34 227C80 216 123 223 150 205Z';fp(wing);c.save();c.translate(300,0);c.scale(-1,1);fp(wing);c.restore();fp('M150 163C170 159 184 169 187 184C178 213 165 254 150 288C135 254 122 213 113 184C116 169 130 158 150 163Z');for(let i=0;i<3;i++){const y=162+i*16;lf(c,70-i*6,y+i*6,34+i*5,2.1+i*.2,M(P[i%6],'#ffffff',.26),.76);lf(c,230+i*6,y+i*6,34+i*5,-2.1-i*.2,M(P[(i+2)%6],'#ffffff',.26),.76);}for(let i=0;i<3;i++){const t=i*2.2,d=76+r()*38,x=cx+Math.cos(t)*d,y=cy+Math.sin(t)*d*.7;tri(c,[x,y-3],[x+4,y],[x,y+3],P[i%6],.78);}}
    else{fp('M42 202C67 142 137 116 207 142C232 150 245 166 251 179C272 148 281 143 291 139C278 169 280 197 296 226C269 216 252 210 236 220C195 271 104 284 59 246C67 232 66 216 42 202Z');c.strokeStyle='rgba(255,255,255,.56)';c.lineWidth=1.2;for(let i=0;i<3;i++){const y=230+i*11;c.beginPath();c.moveTo(88-i*4,y);c.quadraticCurveTo(152,y+15,212-i*2,y-4);c.stroke();}for(let i=0;i<5;i++){const t=i/4,x=55+t*174,y=173+Math.sin(t*Math.PI)*37+r()*12-6;tri(c,[x,y-3],[x+4,y],[x,y+3],P[i%6],.8);}}
    c.restore();
  }

  function paintFace(c,x,y,w,h,r,angle,inner,P,tilt){
    P=P||PALS[0];const sh=Math.max(-1,Math.min(1,(tilt||0)/40)),X=x+w*(.56+sh*.16),Y=y+h*(.23-sh*.05);
    c.save();rr(c,x,y,w,h,r);c.clip();let g=c.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,M('#273448',P[0],.42));g.addColorStop(.34,M('#5f7189',P[2],.40));g.addColorStop(.68,M('#4d6078',P[1],.42));g.addColorStop(1,M('#1e2c40',P[4],.44));c.fillStyle=g;c.fillRect(x,y,w,h);
    c.globalCompositeOperation='overlay';c.globalAlpha=.56;g=c.createConicGradient(angle*.72+sh*.34,X,Y);g.addColorStop(0,P[0]);g.addColorStop(.14,'#ffe58f');g.addColorStop(.28,P[2]);g.addColorStop(.43,'#6ee9ff');g.addColorStop(.58,P[4]);g.addColorStop(.74,'#ff8bd7');g.addColorStop(.89,P[1]);g.addColorStop(1,P[0]);c.fillStyle=g;c.fillRect(x,y,w,h);
    c.globalCompositeOperation='screen';c.globalAlpha=.22;g=c.createLinearGradient(X-w*.32,y+h,X+w*.32,y);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.58)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x,y,w,h);
    c.globalCompositeOperation='source-over';c.globalAlpha=.15;c.strokeStyle='#ffffff';c.lineWidth=.55;c.beginPath();for(let d=-h;d<w+h;d+=5){c.moveTo(x+d,y);c.lineTo(x+d+h*.78,y+h);}c.stroke();
    if(grain){c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.58;c.translate(x,y);c.scale(w/420,h/590);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,420,590);c.restore();}
    c.globalCompositeOperation='source-over';c.globalAlpha=1;if(inner)inner(c,x,y,w,h);
    g=c.createRadialGradient(x+w*.3+sh*w*.1,y+h*.23,0,x+w*.3,y+h*.24,w*.92);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.45,'rgba(255,179,240,.07)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x,y,w,h);c.restore();
  }

  function frame(c,cx,cy,w,h,r,sel){
    c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(cx+w*.03,cy+h*.53,w*.55,h*.055,0,0,TAU);c.fill();
    if(sel){c.strokeStyle='#f8ffb0';c.lineWidth=3;rr(c,cx-w/2-3,cy-h/2-3,w+6,h+6,r+3);c.stroke();}
    const g=c.createLinearGradient(cx-w/2,cy-h/2,cx+w/2,cy+h/2);g.addColorStop(0,'#8491a7');g.addColorStop(.16,'#1d2737');g.addColorStop(.34,'#d7e2ee');g.addColorStop(.66,'#0b111c');g.addColorStop(1,'#334154');rr(c,cx-w/2,cy-h/2,w,h,r);c.fillStyle=g;c.fill();c.strokeStyle='rgba(238,246,255,.46)';c.lineWidth=1.1;c.stroke();
  }
  function drawCard(c,cx,cy,w,h,o){
    const name=o.name,info=INFO[name]||{sh:'MYTH',n:'01/90',p:0},P=PALS[info.p],rot=(o.rot||0)*Math.PI/180,r=Math.max(8,Math.min(26,w*.055)),b=Math.max(4,w*.016);
    c.save();c.translate(cx,cy);c.rotate(rot);frame(c,0,0,w,h,r,o.selected);
    const mh=Math.max(44,Math.min(88,h*.148)),ix=-w/2+b,iy=-h/2+b,iw=w-b*2,ih=h-b*2,ir=Math.max(6,r-b),mt=iy+ih-mh;
    paintFace(c,ix,iy,iw,ih,ir,o.angle||.3,function(cc,x,y,ww,hh){
      const pad=Math.max(5,ww*.026),ax=x+pad,ay=y+pad,aw=ww-pad*2,ah=Math.max(24,mt-ay-pad);cc.save();cc.beginPath();cc.rect(ax,ay,aw,ah);cc.clip();art(cc,name,ax,ay,aw,ah);cc.restore();
      if(o.reveal){const ph=Math.min(76,mh*.95),px=x+ww*.1,py=mt-ph-8,pw=ww*.8;let g=cc.createLinearGradient(px,py,px+pw,py+ph);g.addColorStop(0,'rgba(250,253,255,.97)');g.addColorStop(.48,'rgba(255,212,242,.95)');g.addColorStop(1,'rgba(196,255,228,.97)');rr(cc,px,py,pw,ph,10);cc.fillStyle=g;cc.fill();cc.strokeStyle='rgba(255,255,255,.95)';cc.lineWidth=1.2;cc.stroke();cc.fillStyle='#0a1326';fitText(cc,'HOLO LAYER 04',px+10,py+ph*.3,pw-20,15,'"Zen Dots"',600);fitText(cc,'ฟอยล์ 7 ชั้น · +'+Math.round(o.tilt||0)+'°',px+10,py+ph*.71,pw-20,14,'"Chakra Petch"',600);}
      if(o.meta!==false){let g=cc.createLinearGradient(x,mt,x+ww,mt+mh);g.addColorStop(0,M(P[0],'#050812',.65));g.addColorStop(1,M(P[4],'#050812',.65));cc.fillStyle=g;cc.fillRect(x,mt,ww,mh);cc.fillStyle=M(P[1],'#ffffff',.42);cc.fillRect(x,mt,ww,Math.max(2,b*.42));const small=w<145,pd=Math.max(5,ww*.022),mw=ww-pd*2;cc.fillStyle='#f8fbff';fitText(cc,name,x+pd,mt+mh*.33,mw,small?14:Math.min(30,mh*.36),small?'"Chakra Petch"':'"Zen Dots"',600);cc.fillStyle='#d7e4f5';fitText(cc,small?(info.sh+'·'+info.n):(info.sh+' · '+info.n),x+pd,mt+mh*.72,mw,Math.max(14,Math.min(16,mh*.21)),'"Chakra Petch"',600);}
    },P,o.tilt||0);c.restore();
  }
  function drawBack(c,cx,cy,w,h,rot,v){
    const P=PALS[v||0],r=Math.max(8,w*.07);c.save();c.translate(cx,cy);c.rotate((rot||0)*Math.PI/180);frame(c,0,0,w,h,r,false);
    const b=Math.max(4,w*.016),ix=-w/2+b,iy=-h/2+b,iw=w-b*2,ih=h-b*2,ir=Math.max(6,r-b);paintFace(c,ix,iy,iw,ih,ir,.7+v*.55,function(cc,x,y,ww,hh){
      const X=x+ww*.5,Y=y+hh*.53,R=Math.min(ww,hh)*.36;for(let i=0;i<12;i++){const a=i/12*TAU-.2,u=a+.32;tri(cc,[X+Math.cos(a)*R*.48,Y+Math.sin(a)*R*.48],[X+Math.cos(u)*R*.9,Y+Math.sin(u)*R*.9],[X+Math.cos(a-.14)*R*.42,Y+Math.sin(a-.14)*R*.42],M(P[i%6],'#ffffff',.18),.46+(i%4)*.09);}
      cc.save();cc.strokeStyle='rgba(255,255,255,.4)';cc.lineWidth=Math.max(1,ww*.009);for(let i=0;i<3;i++){const s=R*(.5+i*.4);cc.beginPath();cc.moveTo(X,Y-s);cc.lineTo(X+s,Y);cc.lineTo(X,Y+s);cc.lineTo(X-s,Y);cc.closePath();cc.stroke();}cc.restore();
      cc.save();cc.fillStyle='rgba(8,15,30,.86)';cc.textAlign='center';cc.textBaseline='middle';if(ww>105)fitText(cc,'PRISMON',X,y+hh*.075,ww*.7,Math.max(14,Math.min(18,ww*.11)),'"Zen Dots"',600,'center');if(ww>105)fitText(cc,'IRIS 003',X,y+hh*.93,ww*.6,14,'"Zen Dots"',600,'center');cc.restore();
    },P,0);c.restore();
  }

  function drawCover(c,w,h){
    const desktop=w>500,heroW=desktop?420:Math.min(w*.78,(h*.86)*420/590),heroH=heroW*590/420,ghW=heroW*.5,ghH=ghW*420/300;
    c.save();let g=c.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.5);g.addColorStop(0,'rgba(115,89,160,.52)');g.addColorStop(.55,'rgba(45,36,82,.24)');g.addColorStop(1,'rgba(12,12,20,0)');c.fillStyle=g;c.beginPath();c.ellipse(w*.5,h*.5,w*.45,h*.42,0,0,TAU);c.fill();c.restore();
    drawBack(c,w*.22,h*.51,ghW,ghH,-18,0);drawBack(c,w*.78,h*.49,ghW,ghH,15,1);drawCard(c,w*.5,h*.51,heroW,heroH,{name:'AUREOLE',rot:-6,angle:.35});c.save();c.strokeStyle='rgba(255,179,240,.24)';c.lineWidth=2;c.beginPath();c.ellipse(w*.5,h*.5,w*.39,h*.34,0,Math.PI*1.05,Math.PI*1.95);c.stroke();c.restore();star(c,w*.18,h*.21,5);star(c,w*.81,h*.17,4);star(c,w*.88,h*.72,5);star(c,w*.14,h*.76,3);
    c.save();c.fillStyle='rgba(255,255,255,.82)';for(let i=0;i<3;i++){const x=w*(.3+i*.2),y=h*(.2+i*.14),s=3+i*2;c.beginPath();c.moveTo(x,y-s*2);c.lineTo(x+s*.6,y);c.lineTo(x,y+s*2);c.lineTo(x-s*.6,y);c.closePath();c.fill();}c.restore();
  }

  function foilSheet(c,cx,cy,w,h,rot,i){const pal=PALS[i%8];c.save();c.translate(cx,cy);c.rotate(rot*Math.PI/180);rr(c,-w/2,-h/2,w,h,Math.min(20,w*.055));let g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,pal[0]);g.addColorStop(.34,pal[1]);g.addColorStop(.64,pal[3]);g.addColorStop(1,pal[5]);c.globalAlpha=.86;c.fillStyle=g;c.fill();c.globalAlpha=1;c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=1.2;c.stroke();c.save();c.clip();c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=.7;c.beginPath();for(let k=-h;k<w+h;k+=6){c.moveTo(-w/2+k,-h/2);c.lineTo(-w/2+k+h*.78,h/2);}c.stroke();c.restore();c.restore();}
  function drawAnatomy(c,w,h){
    const mobile=w<700,cardW=mobile?Math.min(w*.82,(h*.9)*420/590):420,cardH=cardW*590/420,cx=w*.5,cy=h*.5;
    for(let i=6;i>=0;i--)foilSheet(c,cx+(i-3)*1.2,cy+(i-3)*2.4,cardW*.98,cardH*.98,-2.2+i*.16,i);
    drawCard(c,cx,cy,cardW,cardH,{name:'AUREOLE',rot:-2.2,angle:.4});
    if(!mobile){
      const lines=[[286,372,374,300],[286,458,374,430],[286,544,374,520],[874,102,794,170],[874,226,794,280],[874,350,794,390]];
      c.save();c.strokeStyle='rgba(155,232,255,.82)';c.lineWidth=1.4;c.setLineDash([4,5]);for(let i=0;i<lines.length;i++){const q=lines[i];c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke();c.setLineDash([]);c.fillStyle='#ffb3f0';c.strokeStyle='#ffffff';c.lineWidth=1;c.beginPath();c.arc(q[2],q[3],4,0,TAU);c.fill();c.stroke();c.strokeStyle='rgba(155,232,255,.82)';c.lineWidth=1.4;c.setLineDash([4,5]);}c.restore();
    }else star(c,w*.12,h*.18,4),star(c,w*.88,h*.27,3),star(c,w*.86,h*.8,4);
  }
  function drawTilt(c,w,h){
    const cardW=Math.min(420,w*.76),cardH=cardW*590/420,f=view.tilt/40;
    c.save();let g=c.createRadialGradient(w*.5,h*.48,10,w*.5,h*.48,w*.48);g.addColorStop(0,'rgba(255,179,240,.34)');g.addColorStop(.45,'rgba(89,157,224,.18)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(w*.5,h*.48,w*.48,0,TAU);c.fill();c.restore();
    c.save();c.strokeStyle='rgba(155,232,255,.24)';c.lineWidth=1.2;for(let i=0;i<12;i++){const a=i/12*TAU;c.beginPath();c.moveTo(w*.5+Math.cos(a)*w*.32,h*.48+Math.sin(a)*w*.32);c.lineTo(w*.5+Math.cos(a)*w*.42,h*.48+Math.sin(a)*w*.42);c.stroke();}c.restore();
    c.save();c.translate(w*.5,h*.48);c.rotate(f*.028);c.scale(1-Math.abs(f)*.11,1);c.transform(1,f*.06,0,1,0,0);drawCard(c,0,0,cardW,cardH,{name:'AUREOLE',rot:0,angle:.42+f*.85,reveal:view.tilt>=24,tilt:view.tilt});c.restore();c.save();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();c.arc(w*.5,h*.48,w*.4,Math.PI*1.13,Math.PI*1.87);c.stroke();c.restore();star(c,w*.16,h*.26,4);star(c,w*.84,h*.3,5);star(c,w*.79,h*.76,3);
    c.save();c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.ellipse(w*.5,h*.94,w*.28,h*.018,0,0,TAU);c.fill();c.restore();
  }

  function drawBinder(c,w,h){
    const mobile=w<500,bx=w*.04,by=h*.025,bw=w*.91,bh=h*.95;
    c.save();rr(c,bx,by,bw,bh,Math.min(30,bw*.055));let g=c.createLinearGradient(bx,by,bx+bw,by+bh);g.addColorStop(0,'#413b60');g.addColorStop(.42,'#202039');g.addColorStop(.78,'#11111f');g.addColorStop(1,'#373052');c.fillStyle=g;c.fill();c.strokeStyle='#746b92';c.lineWidth=2;c.stroke();c.restore();
    for(let i=0;i<3;i++){const ry=by+bh*(.14+i*.34);c.save();c.strokeStyle='#e1ebf7';c.lineWidth=Math.max(4,bw*.012);c.beginPath();c.arc(bx-bw*.03,ry,bw*.052,Math.PI*.66,Math.PI*2.34);c.stroke();c.strokeStyle='#64738a';c.lineWidth=Math.max(2,bw*.006);c.beginPath();c.arc(bx-bw*.03,ry,bw*.052,Math.PI*.84,Math.PI*2.16);c.stroke();c.restore();}
    const px=bx+bw*.085,py=by+bh*.045,pw=bw*.86,ph=bh*.91,gap=Math.max(5,bw*.018),pad=Math.max(6,bw*.025);
    c.save();rr(c,px,py,pw,ph,Math.min(18,bw*.032));g=c.createLinearGradient(px,py,px+pw,py+ph);g.addColorStop(0,'rgba(241,247,255,.23)');g.addColorStop(1,'rgba(129,157,196,.10)');c.fillStyle=g;c.fill();c.strokeStyle='rgba(232,246,255,.35)';c.lineWidth=2;c.stroke();c.restore();
    const cw=(pw-pad*2-gap*2)/3,ch=(ph-pad*2-gap*2)/3;
    for(let r0=0;r0<3;r0++)for(let c0=0;c0<3;c0++){
      const x=px+pad+c0*(cw+gap),y=py+pad+r0*(ch+gap),idx=r0*3+c0;
      c.save();rr(c,x,y,cw,ch,Math.min(12,cw*.09));c.fillStyle='rgba(217,235,255,.12)';c.fill();c.strokeStyle='rgba(234,245,255,.38)';c.lineWidth=1.2;c.stroke();c.restore();
      if(idx<8){const cardW=cw*.89,cardH=Math.min(ch*.96,cardW*174/126),cx=x+cw*.5,cy=y+ch*.5;drawCard(c,cx,cy,cardW,cardH,{name:CN[idx],rot:(idx%2?3:-3),angle:.25+idx*.22,meta:true});}
      else{const ex=x+cw*.13,ey=y+ch*.12,ew=cw*.74,eh=ch*.76;c.save();c.setLineDash([7,5]);c.strokeStyle='rgba(248,255,176,.72)';c.lineWidth=2;rr(c,ex,ey,ew,eh,8);c.stroke();c.setLineDash([]);c.fillStyle='rgba(12,12,20,.6)';c.fillRect(ex+ew*.18,ey+eh*.42,ew*.64,eh*.16);c.fillStyle='#f8ffb0';c.font='600 '+Math.max(14,Math.min(16,ew*.15))+'px "Chakra Petch",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ว่าง 01',x+cw*.5,y+ch*.5);c.restore();}
    }
    for(let i=0;i<3;i++){c.save();rr(c,bx+bw*.955,by+bh*(.17+i*.25),bw*.052,bh*.085,6);c.fillStyle=['#9be8ff','#ffb3f0','#f8ffb0'][i];c.globalAlpha=.82;c.fill();c.restore();}star(c,bx+bw*.16,by+bh*.14,4);star(c,bx+bw*.82,by+bh*.2,3);star(c,bx+bw*.76,by+bh*.78,4);c.save();g=c.createLinearGradient(bx,by,bx+bw,by+bh);g.addColorStop(0,'rgba(255,255,255,.26)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(.75,'rgba(255,179,240,.11)');c.globalCompositeOperation='screen';c.fillStyle=g;c.fill();c.restore();
  }

  function drawFan(c,w,h,canvas){
    const fan=canvas.parentElement,fr=fan.getBoundingClientRect(),desktop=w>650;
    const hits=[].slice.call(fan.querySelectorAll('.hf-hit'));
    let list=[];
    hits.forEach(function(btn,i){const r=btn.getBoundingClientRect();let cx=r.width?r.left-fr.left+r.width*.5:FAN_CX+Math.sin(FAN_ANGLES[i]*Math.PI/180)*FAN_R,cy=r.width?r.top-fr.top+r.height*.5:FAN_CY-Math.cos(FAN_ANGLES[i]*Math.PI/180)*FAN_R;const cw=desktop?168:(r.width||110),ch=desktop?240:cw*240/168;list.push({name:btn.getAttribute('data-name'),a:parseFloat(btn.getAttribute('data-a')),cx:cx,cy:cy,cw:cw,ch:ch,sel:btn.getAttribute('aria-pressed')==='true'});});
    c.save();let g=c.createRadialGradient(w*.5,h*.9,10,w*.5,h*.9,w*.6);g.addColorStop(0,'rgba(155,232,255,.30)');g.addColorStop(.4,'rgba(255,179,240,.12)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(w*.5,h*.9,w*.55,h*.55,0,0,TAU);c.fill();c.restore();
    list.filter(function(x){return !x.sel;}).forEach(function(p,i){drawCard(c,p.cx,p.cy-(desktop?0:0),p.cw,p.ch,{name:p.name,rot:p.a,angle:.2+p.a*.025});});
    list.filter(function(x){return x.sel;}).forEach(function(p){drawCard(c,p.cx,p.cy-(desktop?34:10),p.cw,p.ch,{name:p.name,rot:0,angle:.75,selected:true});});
    c.save();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=2;c.beginPath();c.arc(w*.5,h*.95,w*.31,Math.PI*1.12,Math.PI*1.88);c.stroke();c.restore();for(let i=0;i<5;i++)star(c,w*(.23+i*.135),h*(.18+(i%2)*.12),3+(i%2));
  }

  function drawPyramid(c,w,h){
    const mobile=w<600,cw=mobile?Math.max(60,Math.min(74,(w-20)/4-6)):128,ch=cw*178/128,gap=mobile?6:14;
    c.save();let g=c.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.5);g.addColorStop(0,'rgba(141,102,205,.34)');g.addColorStop(.6,'rgba(49,35,88,.17)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(w*.5,h*.52,w*.48,h*.44,0,0,TAU);c.fill();c.restore();
    const rows=[1,2,3,4];
    rows.forEach(function(count,ri){const y=h*(mobile?.17+ri*.225:.174+ri*.222),total=count*cw+(count-1)*gap,start=w*.5-total*.5+cw*.5;c.save();let pg=c.createRadialGradient(w*.5,y+ch*.32,2,w*.5,y+ch*.32,total*.62);pg.addColorStop(0,'rgba(155,232,255,.22)');pg.addColorStop(.6,'rgba(255,179,240,.08)');pg.addColorStop(1,'rgba(255,179,240,0)');c.fillStyle=pg;c.beginPath();c.ellipse(w*.5,y+ch*.32,total*.62,ch*.18,0,0,TAU);c.fill();c.restore();for(let i=0;i<count;i++)drawBack(c,start+i*(cw+gap),y,cw,ch,(i-(count-1)/2)*4,(ri+i)%4);});star(c,w*.16,h*.2,4);star(c,w*.84,h*.23,3);star(c,w*.82,h*.72,4);star(c,w*.2,h*.76,3);
    c.save();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(w*.5,h*.955,w*.32,h*.016,0,0,TAU);c.fill();c.restore();
  }

  function drawSlab(c,w,h){
    const mobile=w<500,m=Math.max(8,w*.035),sx=m,sy=m,sw=w-m*2,sh=h-m*2;
    c.save();rr(c,sx,sy,sw,sh,Math.min(28,sw*.05));let g=c.createLinearGradient(sx,sy,sx+sw,sy+sh);g.addColorStop(0,'rgba(241,247,255,.31)');g.addColorStop(.45,'rgba(155,232,255,.11)');g.addColorStop(.76,'rgba(255,179,240,.15)');g.addColorStop(1,'rgba(232,246,255,.23)');c.fillStyle=g;c.fill();c.strokeStyle='rgba(232,246,255,.64)';c.lineWidth=2;c.stroke();c.restore();
    c.save();c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=1.5;c.beginPath();c.moveTo(sx+sw*.03,sy+sh*.12);c.lineTo(sx+sw*.03,sy+sh*.88);c.stroke();c.beginPath();c.moveTo(sx+sw*.97,sy+sh*.12);c.lineTo(sx+sw*.97,sy+sh*.88);c.stroke();c.restore();
    for(let i=0;i<4;i++){const x=i%2?sx+sw-18:sx+18,y=i<2?sy+18:sy+sh-18;c.save();c.fillStyle='#dbe5f1';c.beginPath();c.arc(x,y,9,0,TAU);c.fill();c.fillStyle='#596981';c.beginPath();c.arc(x,y,5,0,TAU);c.fill();c.strokeStyle='#2f3d53';c.lineWidth=1.5;c.beginPath();c.moveTo(x-4,y-2);c.lineTo(x+4,y+2);c.stroke();c.restore();}
    const lh=Math.max(40,sh*.082),lx=sx+sw*.12,ly=sy+6,lw=sw*.76;
    c.save();rr(c,lx,ly,lw,lh,8);g=c.createLinearGradient(lx,ly,lx+lw,ly+lh);g.addColorStop(0,'rgba(247,251,255,.97)');g.addColorStop(.55,'rgba(195,213,235,.96)');g.addColorStop(1,'rgba(242,247,255,.97)');c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.92)';c.stroke();c.fillStyle='#0b1222';c.textAlign='center';c.textBaseline='middle';fitText(c,'PRISMON GRADING',sx+sw*.5,ly+lh*.31,lw*.82,14,'"Chakra Petch"',600,'center');fitText(c,'SLAB 001 · VERIFIED',sx+sw*.5,ly+lh*.70,lw*.82,15,'"Chakra Petch"',600,'center');c.restore();
    const avail=sh-(ly+lh+20)-8,cardW=Math.min(sw*.66,360,avail*326/458),cardH=cardW*458/326,cy=ly+lh+20+cardH*.5;
    drawCard(c,sx+sw*.5,cy,cardW,cardH,{name:'AUREOLE',rot:.7,angle:.65});
    c.save();c.strokeStyle='rgba(255,255,255,.11)';c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(sx+sw*(.12+i*.08),sy+sh*(.12+i*.05));c.lineTo(sx+sw*(.46+i*.12),sy+sh*(.84+i*.02));c.stroke();}c.fillStyle='rgba(246,251,255,.9)';c.beginPath();c.arc(sx+sw*.11,sy+sh*.88,Math.min(28,sw*.05),0,TAU);c.fill();c.strokeStyle='rgba(155,232,255,.85)';c.lineWidth=2;c.stroke();c.strokeStyle='#7fe3ff';c.lineWidth=2;for(let i=0;i<8;i++){let a=i*TAU/8;c.beginPath();c.moveTo(sx+sw*.11,sy+sh*.88);c.lineTo(sx+sw*.11+Math.cos(a)*Math.min(20,sw*.036),sy+sh*.88+Math.sin(a)*Math.min(20,sw*.036));c.stroke();}c.restore();star(c,sx+sw*.8,sy+sh*.22,3);c.save();c.fillStyle='rgba(255,255,255,.32)';c.beginPath();c.moveTo(sx+sw*.22,sy+sh*.3);c.lineTo(sx+sw*.36,sy+sh*.1);c.lineTo(sx+sw*.42,sy+sh*.1);c.lineTo(sx+sw*.26,sy+sh*.34);c.closePath();c.fill();c.restore();
  }

  function drawPack(c,w,h){
    const mobile=w<500,pw=Math.min(420,w*.84),ph=pw*570/420,tx=w*.5,ty=h*.5;
    c.save();c.translate(tx,ty);c.rotate(-2.5*Math.PI/180);
    c.save();c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(pw*.03,ph*.5,pw*.55,ph*.07,0,0,TAU);c.fill();c.restore();
    const r=Math.min(24,pw*.055),b=Math.max(4,pw*.018);
    frame(c,0,0,pw,ph,r,false);
    const ix=-pw/2+b,iy=-ph/2+b,iw=pw-b*2,ih=ph-b*2,ir=Math.max(8,r-b);
    paintFace(c,ix,iy,iw,ih,ir,.45,function(cc,x,y,ww,hh){
      const pad=Math.max(5,ww*.026),ax=x+pad,ay=y+hh*.27,aw=ww-pad*2,ah=hh*.47;
      cc.save();cc.beginPath();cc.rect(ax,ay,aw,ah);cc.clip();art(cc,'SOLSTICE',ax,ay,aw,ah);cc.restore();
      const crimpH=Math.max(24,hh*.067);for(let s=0;s<2;s++){const cy=s?y+hh-crimpH:y;cc.save();rr(cc,x,cy,ww,crimpH,0);let cg=cc.createLinearGradient(x,cy,x,cy+crimpH);cg.addColorStop(0,'#f8fbff');cg.addColorStop(.48,'#aebed3');cg.addColorStop(1,'#e7eef8');cc.fillStyle=cg;cc.fill();cc.strokeStyle='rgba(39,50,72,.38)';cc.lineWidth=1;for(let k=x+2;k<x+ww;k+=6){cc.beginPath();cc.moveTo(k,cy+2);cc.lineTo(k,cy+crimpH-2);cc.stroke();}cc.restore();}
      const ty0=y+crimpH+6,th=Math.max(22,hh*.043);cc.save();cc.fillStyle='rgba(240,247,255,.87)';cc.fillRect(x+ww*.045,ty0,ww*.91,th);cc.strokeStyle='#1f2a40';cc.lineWidth=1.2;cc.setLineDash([5,4]);cc.beginPath();cc.moveTo(x+ww*.045,ty0+th*.5);cc.lineTo(x+ww*.955,ty0+th*.5);cc.stroke();cc.setLineDash([]);cc.fillStyle='#0b1222';fitText(cc,'SEALED · TEAR LINE 01',x+ww*.5,ty0+th*.5,ww*.84,14,'"Chakra Petch"',600,'center');cc.restore();
      const bandY=y+hh*.165,bh=Math.max(24,hh*.075);cc.save();rr(cc,x+ww*.08,bandY,ww*.84,bh,4);cc.fillStyle='rgba(245,250,255,.92)';cc.fill();cc.fillStyle='#0b1222';fitText(cc,'PRISMON',x+ww*.11,bandY+bh*.5,ww*.45,Math.max(14,Math.min(27,pw*.065)),'"Zen Dots"',600);cc.restore();
      cc.save();rr(cc,x+ww*.08,bandY+bh+3,ww*.84,bh*1.15,4);cc.fillStyle='rgba(245,250,255,.92)';cc.fill();cc.fillStyle='#0b1222';fitText(cc,'IRIS 003',x+ww*.11,bandY+bh*1.65,ww*.6,Math.max(18,Math.min(58,pw*.135)),'"Zen Dots"',600);cc.restore();
      cc.save();const sy=y+hh*.865,sh=Math.max(30,hh*.067);rr(cc,x+ww*.1,sy,ww*.8,sh,5);cc.fillStyle='rgba(248,252,255,.93)';cc.fill();cc.strokeStyle='rgba(255,255,255,.9)';cc.stroke();cc.fillStyle='#0b1222';fitText(cc,'SEALED · 5 CARDS · HOLO SERIES',x+ww*.5,sy+sh*.5,ww*.72,14,'"Chakra Petch"',600,'center');cc.restore();
    },PALS[5],0);
    c.save();c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=1.2;rr(c,0,0,pw,ph,r);c.stroke();c.strokeStyle='rgba(42,55,78,.32)';c.lineWidth=1;c.beginPath();c.moveTo(-pw*.44,-ph*.33);c.lineTo(-pw*.44,ph*.33);c.moveTo(pw*.44,-ph*.33);c.lineTo(pw*.44,ph*.33);c.stroke();c.fillStyle='#f8fbff';c.beginPath();c.moveTo(-pw*.5,-ph*.48);c.lineTo(-pw*.41,-ph*.48);c.lineTo(-pw*.47,-ph*.41);c.closePath();c.fill();c.restore();star(c,-pw*.34,-ph*.27,4);star(c,pw*.35,-ph*.16,3);star(c,pw*.29,ph*.27,4);star(c,-pw*.31,ph*.18,3);
    c.restore();
  }

  const view={tilt:0};
  function drawScene(c,w,h,n,canvas){
    c.clearRect(0,0,w,h);
    if(n===1)drawCover(c,w,h);else if(n===2)drawAnatomy(c,w,h);else if(n===3)drawTilt(c,w,h);else if(n===4)drawBinder(c,w,h);else if(n===5)drawFan(c,w,h,canvas);else if(n===6)drawPyramid(c,w,h);else if(n===7)drawSlab(c,w,h);else if(n===8)drawPack(c,w,h);
  }
  const stages=[].slice.call(document.querySelectorAll('canvas.hf-stage'));
  function paintStage(c){
    const w=c.clientWidth||+c.dataset.sw,h=c.clientHeight||+c.dataset.sh;if(!w||!h)return;const dpr=c.clientWidth?Math.min(2,window.devicePixelRatio||1):1;
    const tw=Math.round(w*dpr),th=Math.round(h*dpr);if(c.width!==tw)c.width=tw;if(c.height!==th)c.height=th;
    const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);drawScene(ctx,w,h,+c.dataset.stage,c);
  }
  function paintAll(){stages.forEach(paintStage);}
  const ro=new ResizeObserver(function(es){es.forEach(function(e){paintStage(e.target);});});
  stages.forEach(function(c){ro.observe(c);paintStage(c);});
  window.addEventListener('resize',paintAll);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paintAll);

  function drawVelvet(c,w,h,t,n){
    const r=rnd(7001+n*193);c.fillStyle='#0a0a13';c.fillRect(0,0,w,h);
    const fx=n===7?w*.27:n===4?w*.22:n===6?w*.2:w*.72,fy=h*(n===7?.3:.27);let g=c.createRadialGradient(fx,fy,12,fx,fy,w*.68);g.addColorStop(0,'rgba(104,84,148,.56)');g.addColorStop(.3,'rgba(58,46,104,.42)');g.addColorStop(.64,'rgba(25,22,48,.22)');g.addColorStop(1,'rgba(10,10,19,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<9;i++){const y0=h*(-.04+i*.125)+Math.sin(i*1.7+n)*h*.015,amp=h*(.18+(i%3)*.055),k=i/8;g=c.createLinearGradient(0,y0-40,0,y0+92);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.34,'rgba(172,152,224,'+(.03+k*.05).toFixed(3)+')');g.addColorStop(.62,'rgba(15,13,29,.20)');g.addColorStop(1,'rgba(0,0,0,.22)');c.fillStyle=g;c.beginPath();c.moveTo(-20,y0+h*.12);c.bezierCurveTo(w*.2,y0-amp*.42,w*.38,y0+amp*.38,w*.56,y0-amp*.18);c.bezierCurveTo(w*.72,y0-amp*.64,w*.88,y0+amp*.28,w+20,y0-amp*.12);c.lineTo(w+20,y0+136);c.lineTo(-20,y0+132);c.closePath();c.fill();}
    const pal=['#ff9ad5','#ffe08a','#9dffb0','#7fe3ff','#b9a2ff'];for(let i=0;i<56;i++){const bx=r()*w,by=h*(.06+r()*.82),ph=r()*TAU,sp=.45+r()*.85,x=bx+Math.sin(t*.1*sp+ph)*16,y=by+Math.cos(t*.09*sp+ph*1.7)*7,sz=1.1+r()*2.7,a=t*.035+ph,kind=i%4;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=pal[i%5];c.globalAlpha=.17+(i%5)*.065;if(kind===0){c.beginPath();c.moveTo(0,-sz*1.8);c.lineTo(sz*1.4,0);c.lineTo(0,sz*1.8);c.lineTo(-sz*1.4,0);c.closePath();c.fill();}else if(kind===1){c.beginPath();c.moveTo(-sz*1.7,sz);c.lineTo(sz*1.5,sz*.4);c.lineTo(-sz*.6,-sz*1.5);c.closePath();c.fill();}else if(kind===2){c.fillRect(-sz*1.7,-sz*.45,sz*3.4,sz*.9);}else{c.beginPath();c.arc(0,0,sz*.9,0,TAU);c.fill();}c.restore();}
  }
  live.canvas('.hf-velvet',function(c,w,h,t,p,dt){drawVelvet(c,w,h,t,+c.canvas.dataset.hf);},{rest:6});

  const $=function(i){return document.getElementById(i);};
  const knob=$('hfTiltKnob'),track=$('hfTiltTrack'),angle=$('hfAngle'),state=$('hfState'),tiltCanvas=document.querySelector('canvas[data-stage="3"]');
  live.drag(knob,{label:'เอียงการ์ดเพื่อดูชั้นฟอยล์',min:-40,max:40,step:1,value:0,axis:'x',track:track,text:function(v){return 'มุม '+(v>0?'+':'')+v+' องศา';},input:function(v,quiet){const shown=(v>0?'+':'')+v+'°';angle.textContent=shown;view.tilt=v;knob.style.setProperty('--t',((v+40)/80*100)+'%');state.textContent=v>=24?'เห็นเลเยอร์ลับที่ +'+v+'°':(v<0?'กลับด้าน · ชั้นลับยังปิด':'ชั้นลับยังซ่อน');paintStage(tiltCanvas);if(!quiet)live.say('มุม '+shown+' '+(v>=24?'เห็นเลเยอร์ลับ':'ชั้นลับยังซ่อน'));}});
  const fanCanvas=document.querySelector('canvas[data-stage="5"]');
  live.pick('.hf-scene5',function(i){$('hfPerkIndex').textContent='0'+(i+1)+' / 07';$('hfPerk').textContent=PERKS[i][0];$('hfPerkCopy').textContent=PERKS[i][1];paintStage(fanCanvas);live.say(PERKS[i][0]+' '+PERKS[i][1]);},0);
}
`),
};
