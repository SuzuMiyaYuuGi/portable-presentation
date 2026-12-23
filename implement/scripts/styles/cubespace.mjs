// Cube Space: a soft product studio built around one modular cube.
// DRAWING PLAN — 1: 760x610 stage, 460px cube, three face gradients, screws/vents/port and floor contact. 2: 660x610 net, six 220x152 faces with seams and sockets. 3: 410px cube, four real module faces, exact 90-degree snap so text ends upright. 4: 522x505 25-degree isometric 3x3x3, depth sorted by x+y+z, 9 red + 18 white. 5: four towers of 2/4/6/8 cubes at 68px model size. 6: open tray plus three rising modules and sockets. 7: four isometric cubes 260/190/135/90px wide. 8: 472px top square with print mark, barcode, bevel and offset shadow. Light: upper left, cool floor shadow lower right, all scenes share a slow moving studio sheen. Motion: moving ruled floor and sheen; cube shadows breathe, selected module lifts, tower crowns pulse.
// UX/UI decision: native HTML, CSS, SVG and canvas are sufficient and stay dependency-free; catalog CSS-effect/icon libraries add weight without improving the single-file offline deck.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "cubespace", S = `[data-style="${id}"]`, N = 8;
const BG = "#e9ecf2", WH = "#ffffff", INK = "#15171c", RE = "#ff3d2e", BL = "#2b59ff", YE = "#ffc400";
const BRAND = "KUBO SYSTEM";
const mark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2 8 4.6v9.2L12 22l-8-6.2V6.6L12 2Zm0 2.3L6.2 7.8 12 11.1l5.8-3.3L12 4.3Zm-6 5.3v5.7l5 3.9v-5.7L6 9.6Zm7 3.9v5.7l5-3.9V9.6l-5 3.9Z"/></svg>`;
const s = (n, section, body, cls = "") => slide({
  cls: `cs s${n} ${cls}`, mark, brand: BRAND, section,
  foot: "KUBO SYSTEM · แบบจำลองผลิตภัณฑ์ · ข้อมูลสาธิต",
  n, total: N, back: `<canvas class="cs-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const minCss = (src) => {
  let out = "", quote = "", i = 0, pending = false;
  const drop = (c) => !c || "{};,>:".includes(c);
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (quote) { out += c; if (c === "\\" && i + 1 < src.length) out += src[++i]; else if (c === quote) quote = ""; i++; continue; }
    if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (c === '"' || c === "'") { if (pending && !drop(out[out.length - 1])) out += " "; pending = false; quote = c; out += c; i++; continue; }
    if (/\s/.test(c)) { pending = true; i++; continue; }
    if (pending) { if (!drop(out[out.length - 1]) && !drop(c)) out += " "; pending = false; }
    out += c; i++;
  }
  return out.trim();
};
const minJs = (src) => {
  let out = "", quote = "", i = 0, pending = false;
  const word = (c) => !!c && /[A-Za-z0-9_$\u0080-\uffff]/.test(c);
  const regexStart = () => {
    const t = out.trimEnd(), c = t[t.length - 1] || "";
    if (!t || "=(:,[!&|?{};".includes(c)) return true;
    return /(?:^|[^A-Za-z0-9_$])(?:return|throw|case|delete|void|typeof|yield|await|new|in|of|instanceof)$/.test(t);
  };
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (quote) { out += c; if (c === "\\" && i + 1 < src.length) out += src[++i]; else if (c === quote) quote = ""; i++; continue; }
    if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (c === "/" && n === "/") { i += 2; while (i < src.length && src[i] !== "\n" && src[i] !== "\r") i++; continue; }
    if (c === '"' || c === "'" || c === "`") { if (pending && (word(out[out.length - 1]) || /(?:return|throw|case|yield|await)$/.test(out))) out += " "; pending = false; quote = c; out += c; i++; continue; }
    if (c === "/" && regexStart()) {
      if (pending && (word(out[out.length - 1]) || /(?:return|throw|case|yield|await)$/.test(out))) out += " "; pending = false; out += c; i++; let cls = false;
      while (i < src.length) { const q = src[i]; out += q; if (q === "\\" && i + 1 < src.length) { out += src[++i]; i++; continue; } if (q === "[") cls = true; else if (q === "]") cls = false; else if (q === "/" && !cls) { i++; while (i < src.length && /[a-z]/i.test(src[i])) out += src[i++]; break; } i++; }
      continue;
    }
    if (/\s/.test(c)) { pending = true; i++; continue; }
    if (pending) { if (word(out[out.length - 1]) && word(c)) out += " "; pending = false; }
    out += c; i++;
  }
  return out.trim();
};
const packScript = (src) => `(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;

const net = [
  ["แกนใน", "ล็อกทุกด้าน", "c3-b"],
  ["ชั้นบน", "ถอดได้ใน 2 วินาที", "c3-y"],
  ["หน้าตรวจ", "เห็นสถานะทันที", "c3-r"],
  ["ด้านข้าง", "ต่อพ่วงได้ 3 ชิ้น", "c3-w"],
  ["ฐานล่าง", "ยึดกับพื้น", "c3-b"],
  ["ฝาด้านหลัง", "พับเก็บแน่น", "c3-y"],
];

export default {
  id, name: "Cube Space", category: "product", register: "product", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Gabarito:wght@600;700;800&family=IBM+Plex+Sans+Thai:wght@500;700&display=swap",
  icons: [["cube", "fill"]],
  routing: {
    useWhen: "เปิดตัวผลิตภัณฑ์แบบโมดูลาร์ อธิบายสถาปัตยกรรมสินค้า และนำเสนอ roadmap ที่ให้ผู้ชมเห็นทุกมุม",
    fonts: "Gabarito EN · IBM Plex Sans Thai TH",
    grammar: "ลูกบาศก์ 3 มิติหนึ่งชิ้นเป็นพระเอกของทุกหน้า เปลี่ยนมุม แผ่ออก ตัดเป็น 27 ชิ้น และเปิดกล่องให้เห็นชิ้นส่วน ข้อความอยู่บนหน้าลูกบาศก์หรือพื้นที่ว่างรอบเงา",
    avoid: "เนื้อหาที่ไม่มีโครงสร้างเป็นชิ้นส่วน บทความยาว และภาพถ่ายสินค้า",
  },
  css: minCss(shellCss(id, { a1: RE, a2: BL, a3: YE, bg0: BG, bg1: WH, ink: INK, muted: "#596273", line: "rgba(21,23,28,.2)", soft: "#dce2ec" },
    { display: '"Gabarito","IBM Plex Sans Thai",sans-serif', stage: 660, sans: '"IBM Plex Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG}}
${S} .cs-scene{position:absolute;inset:0;width:1280px;height:720px;display:block;z-index:0}
${S} .header{z-index:7;left:56px;top:28px;padding:6px 12px 6px 7px;background:rgba(255,255,255,.92);border:2px solid ${INK};border-radius:5px;max-width:330px}
${S} .header .brand{gap:9px}
${S} .header .mark{width:31px;height:31px;color:${RE}}
${S} .brand-text strong{font:800 14px/1.35 "Gabarito",sans-serif;color:${INK}}
${S} .brand-text span{font-size:13px;color:#4c5565}
${S} .content{z-index:2}
${S} .content>*{box-sizing:border-box}
${S} :is(h1,h2,h3){font-family:"Gabarito","IBM Plex Sans Thai",sans-serif;font-weight:800;color:${INK};line-height:1.34;letter-spacing:-.025em}
${S} h1{font-size:92px}${S} h2{font-size:52px}
${S} p{font:700 18px/1.55 "IBM Plex Sans Thai","Leelawadee UI",sans-serif;color:${INK}}
${S} .cs-kicker{font:700 16px/1.4 "Gabarito",sans-serif;letter-spacing:.12em;color:${INK}}
${S} .cs-stage{display:grid;place-items:center;perspective:1100px}
${S} .cs-cube{--sz:460px;position:relative;width:var(--sz);height:var(--sz);transform-style:preserve-3d;transform:rotateX(-16deg) rotateY(27deg) rotateZ(10deg);transition:transform .55s cubic-bezier(.2,.82,.2,1)}
${S} .cs-face{--f0:#fff;--f1:#f8faff;--f2:#d8deea;--ed:rgba(21,23,28,.22);position:absolute;inset:0;overflow:hidden;border:3px solid ${INK};border-radius:10px;background:linear-gradient(145deg,var(--f1) 0%,var(--f0) 48%,var(--f2) 100%);box-shadow:inset 0 0 0 7px rgba(255,255,255,.25),inset 14px 16px 34px rgba(255,255,255,.34),inset -16px -20px 34px rgba(21,23,28,.15),0 0 0 1px rgba(21,23,28,.08);backface-visibility:hidden}
${S} .cs-face::before{content:"";position:absolute;inset:14px;border:1px solid var(--ed);border-radius:4px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),0 0 18px rgba(21,23,28,.035);pointer-events:none}
${S} .cs-face::after{content:"";position:absolute;inset:-22% -12%;background:linear-gradient(112deg,transparent 28%,rgba(255,255,255,.42) 42%,rgba(255,255,255,.05) 54%,transparent 66%);transform:translateX(-38%);opacity:.48;pointer-events:none}
${S} .cs-f-front{transform:translateZ(calc(var(--sz)/2));--f0:${WH};--f1:#fff;--f2:#e4e8ef;border-color:${INK}}
${S} .cs-f-back{transform:rotateY(180deg) translateZ(calc(var(--sz)/2));--f0:${BL};--f1:#6b8cff;--f2:#173cb6;--ed:rgba(255,255,255,.32)}
${S} .cs-f-right{transform:rotateY(90deg) translateZ(calc(var(--sz)/2));--f0:${RE};--f1:#ff776c;--f2:#cf2f23;--ed:rgba(21,23,28,.26)}
${S} .cs-f-left{transform:rotateY(-90deg) translateZ(calc(var(--sz)/2));--f0:${YE};--f1:#ffdc57;--f2:#d9a400;--ed:rgba(21,23,28,.24)}
${S} .cs-f-top{transform:rotateX(90deg) translateZ(calc(var(--sz)/2));--f0:#fff;--f1:#fff;--f2:#dce2eb;--ed:rgba(21,23,28,.2)}
${S} .cs-f-bottom{transform:rotateX(-90deg) translateZ(calc(var(--sz)/2));--f0:${INK};--f1:#343b47;--f2:#0c0e12;--ed:rgba(255,255,255,.16)}
${S} .cs-shadow{position:absolute;left:50%;top:calc(50% + var(--sz)*.48);width:calc(var(--sz)*1.14);height:calc(var(--sz)*.3);transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse at 48% 44%,rgba(21,23,28,.27),rgba(21,23,28,.13) 48%,rgba(21,23,28,0) 73%);filter:none;transition:transform .55s cubic-bezier(.2,.8,.2,1)}
${S} .cs-screw{position:absolute;z-index:3;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 15%,#b9c0c9 24%,#747d88 58%,#20242b 100%);box-shadow:0 1px 2px rgba(21,23,28,.42),inset 0 0 0 1px rgba(21,23,28,.35);pointer-events:none}
${S} .cs-screw::after{content:"";position:absolute;left:2px;right:2px;top:3px;border-top:1px solid rgba(21,23,28,.72);transform:rotate(42deg)}
${S} .cs-screw.a{left:19px;top:17px}${S} .cs-screw.b{right:19px;top:17px}${S} .cs-screw.c{right:19px;bottom:17px}${S} .cs-screw.d{left:19px;bottom:17px}
${S} .cs-ribs{position:absolute;right:30px;bottom:31px;width:58px;height:27px;background:repeating-linear-gradient(90deg,rgba(21,23,28,.45) 0 3px,transparent 3px 8px);opacity:.72}
${S} .cs-port{position:absolute;right:26px;bottom:24px;width:38px;height:19px;border:2px solid ${INK};border-radius:4px;background:linear-gradient(#4f5967,#171c24);box-shadow:inset 0 0 0 3px rgba(255,255,255,.13),0 2px 0 rgba(255,255,255,.3)}
${S} .cs-face h1{position:relative;z-index:2;font-size:88px;line-height:1.34;margin:0;padding:28px 30px;color:${INK}}
${S} .cs-face small{position:absolute;z-index:2;left:28px;bottom:34px;padding:4px 7px;border:1px solid rgba(21,23,28,.24);border-radius:3px;background:${WH};font:700 15px/1.2 "Gabarito",sans-serif;letter-spacing:.12em;color:${INK}}
${S} .cs-f-front .cs-print{position:absolute;z-index:2;right:29px;top:27px;width:54px;height:18px;background:repeating-linear-gradient(90deg,${INK} 0 2px,transparent 2px 5px);opacity:.78}
${S} .cs-f-right .cs-ribs{right:28px;bottom:27px;opacity:.35}
${S} .cs-f-left .cs-port{right:28px;bottom:26px}
@keyframes csIn{from{opacity:0;transform:translateY(34px) scale(.96)}to{opacity:1;transform:none;filter:none}}
@keyframes csWord{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:csIn;animation-duration:.72s}
${S} .slide.active [data-words] .w{animation-name:csWord;animation-duration:.65s}
${S} .cs-copy{left:56px;top:118px;width:600px}
${S} .cs-copy p{margin-top:14px;max-width:480px}
${S} .cs-note{font-size:17px;color:#3f4755}
${S} .s1 .cs-stage{left:300px;top:40px;width:760px;height:610px}
${S} .s1 .cs-cube{transform:rotateX(-16deg) rotateY(27deg) rotateZ(10deg)}
${S} .s2 .cs-copy{left:56px;top:126px;width:430px}
${S} .s2 .cs-copy h2{font-size:54px}
${S} .cs-net{left:526px;top:46px;width:660px;height:610px;display:grid;grid-template-columns:repeat(3,220px);grid-template-rows:repeat(4,152px);gap:0;perspective:900px}
${S} .cs-netface{--tf0:#fff;--tf1:#fafcff;--tf2:#dce2ec;position:relative;display:flex;flex-direction:column;justify-content:space-between;padding:16px 18px;border:3px solid ${INK};background:linear-gradient(145deg,var(--tf1),var(--tf0) 52%,var(--tf2));box-shadow:8px 9px 0 rgba(21,23,28,.12),inset 0 0 0 5px rgba(255,255,255,.22),inset -10px -12px 22px rgba(21,23,28,.1);font:700 15px/1.35 "IBM Plex Sans Thai",sans-serif;color:${INK}}
${S} .cs-netface::before{content:"";position:absolute;inset:9px;border:1px solid rgba(21,23,28,.2);border-radius:2px;pointer-events:none}
${S} .cs-netface::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 12px 12px,#7b8490 0 2.4px,transparent 2.8px),radial-gradient(circle at calc(100% - 12px) 12px,#7b8490 0 2.4px,transparent 2.8px),radial-gradient(circle at 12px calc(100% - 12px),#7b8490 0 2.4px,transparent 2.8px),radial-gradient(circle at calc(100% - 12px) calc(100% - 12px),#7b8490 0 2.4px,transparent 2.8px);opacity:.75;pointer-events:none}
${S} .cs-netface b,.cs-netface span,.cs-netface i{position:relative;z-index:1}
${S} .cs-netface b{display:block;font-size:19px;line-height:1.3}
${S} .cs-netface i{font:700 14px/1.2 "Gabarito",sans-serif;font-style:normal;letter-spacing:.08em}
${S} .cs-net .n1{grid-column:2;grid-row:1}${S} .cs-net .n2{grid-column:1;grid-row:2}${S} .cs-net .n3{grid-column:2;grid-row:2}${S} .cs-net .n4{grid-column:3;grid-row:2}${S} .cs-net .n5{grid-column:2;grid-row:3}${S} .cs-net .n6{grid-column:2;grid-row:4}
${S} .c3-b{--tf0:#e2e9ff;--tf1:#f8faff;--tf2:#cbd8ff;color:${INK}}
${S} .c3-y{--tf0:#fff3b9;--tf1:#fffbec;--tf2:#f4df87;color:${INK}}
${S} .c3-r{--tf0:#ffe0dc;--tf1:#fff7f5;--tf2:#ffc8c1;color:${INK}}
${S} .c3-w{--tf0:${WH};--tf1:#fff;--tf2:#dfe4ed;color:${INK}}
${S} .s3 .cs-spin{left:40px;top:58px;width:680px;height:590px;touch-action:none;cursor:grab}
${S} .s3 .cs-cube{--sz:350px;transform:rotateX(-10deg) rotateY(-24deg)}
${S} .s3 .cs-face{backface-visibility:hidden}
${S} .cs-spin{user-select:none;-webkit-user-select:none}
${S} .s3 .cs-face{display:grid;place-items:center;text-align:center}
${S} .s3 .cs-module{position:relative;overflow:hidden;--pf0:#fff;--pf1:#fbfcff;--pf2:#e4e8ef;width:calc(100% - 30px);height:calc(100% - 30px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;border:2px solid rgba(21,23,28,.72);border-radius:7px;background:linear-gradient(145deg,var(--pf1),var(--pf0) 55%,var(--pf2));box-shadow:0 8px 0 rgba(21,23,28,.12),inset 0 0 0 5px rgba(255,255,255,.25),inset -10px -12px 24px rgba(21,23,28,.09)}
${S} .cs-module small{position:static;font:700 15px/1.3 "Gabarito",sans-serif;letter-spacing:.12em;color:#173cb6}
${S} .cs-module b{display:block;margin-top:10px;font:800 60px/1.2 "Gabarito",sans-serif;color:${INK}}
${S} .cs-module span{display:block;margin-top:12px;font:700 18px/1.4 "IBM Plex Sans Thai",sans-serif;color:#3f4755;white-space:nowrap}
${S} .s3 .cs-module::before{content:"";position:absolute;inset:9px;border:1px solid rgba(21,23,28,.18);border-radius:3px;pointer-events:none}
${S} .s3 .cs-module::after{content:"";position:absolute;right:18px;bottom:16px;width:42px;height:20px;background:repeating-linear-gradient(90deg,rgba(21,23,28,.42) 0 2px,transparent 2px 6px);opacity:.65}
${S} .cs-f-right .cs-module{--pf1:#fff4f2;--pf2:#f0d5d0}
${S} .cs-f-left .cs-module{--pf1:#fffbe0;--pf2:#eee2a6}
${S} .cs-f-back .cs-module{--pf1:#f2f5ff;--pf2:#cfd9f2}
${S} .cs-spin:focus-visible{outline:4px solid ${RE};outline-offset:-4px;border-radius:8px}
${S} .s3 .cs-panel{right:59px;top:108px;width:440px}
${S} .s3 .cs-panel h2{font-size:48px}
${S} .cs-read{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:24px;border-top:3px solid ${INK};border-bottom:1px solid rgba(21,23,28,.3)}
${S} .cs-read div{padding:15px 0}
${S} .cs-read span{display:block;font:700 15px/1.4 "IBM Plex Sans Thai",sans-serif;color:#525b6b}
${S} .cs-read b{display:block;font:800 43px/1.1 "Gabarito",sans-serif;color:${INK}}
${S} .s3 .cs-say{margin-top:20px;font-size:20px}
${S} .s4 .cs-copy{left:56px;top:118px;width:470px}
${S} .s4 .cs-big{display:block;margin-top:22px;font:800 112px/1 "Gabarito",sans-serif;color:${BL};letter-spacing:-.04em}
${S} .s4 .cs-key{display:flex;gap:24px;margin-top:18px}
${S} .s4 .cs-key b{font:800 48px/1.1 "Gabarito",sans-serif}
${S} .s4 .cs-key span{display:block;font-size:16px;color:#4e5767}
${S} .s5 .cs-copy{left:56px;top:120px;width:500px}
${S} .s5 .cs-growth{display:flex;gap:28px;margin-top:26px}
${S} .s5 .cs-growth div{border-top:3px solid ${INK};padding-top:8px}
${S} .s5 .cs-growth b{display:block;font:800 34px/1.15 "Gabarito",sans-serif}
${S} .s5 .cs-growth span{font-size:16px;color:#4e5767}
${S} .s6 .cs-copy{left:56px;top:108px;width:430px}
${S} .cs-parts{left:882px;top:136px;width:328px;display:grid;gap:12px}
${S} .cs-part{position:relative;height:84px;padding:10px 38px 10px 16px;border:3px solid ${INK};border-left:10px solid var(--pc,${RE});background:${WH};text-align:left;cursor:pointer;color:${INK};font-family:"IBM Plex Sans Thai",sans-serif}
${S} .cs-part b{display:block;font-size:20px;line-height:1.35}${S} .cs-part span{font-size:15px;line-height:1.3;color:#4e5767}
${S} .cs-part[aria-pressed=true]{background:${INK};color:${WH};border-color:${INK};border-left-color:${YE}}
${S} .cs-part[aria-pressed=true] span{color:#e2e6ee}
${S} .cs-part::after{content:"";position:absolute;right:14px;top:50%;width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-54%) rotate(-45deg);transition:transform .22s ease}
${S} .cs-part[aria-pressed=true]::after{border-color:${YE};transform:translate(4px,-54%) rotate(-45deg)}
${S} :is(.cs-part,.cs-spin):focus-visible{outline:4px solid ${BL};outline-offset:3px}
${S} .s6 .cs-say{left:58px;top:530px;width:420px;padding:14px 18px;background:${WH};border-left:6px solid ${RE};font-size:19px}
${S} .s7 .cs-copy{left:56px;top:104px;width:450px}
${S} .cs-road{left:70px;top:542px;width:1140px;display:grid;grid-template-columns:repeat(4,1fr);gap:26px}
${S} .cs-road div{border-top:3px solid ${INK};padding-top:9px}
${S} .cs-road b{display:block;font:800 25px/1.2 "Gabarito",sans-serif}
${S} .cs-road span{font:700 16px/1.4 "IBM Plex Sans Thai",sans-serif;color:${INK}}
${S} .s8 .cs-copy{left:70px;top:190px;width:610px}
${S} .s8 .cs-copy h2{font-size:56px}
${S} .s8 .cs-copy p{margin-top:18px;font-size:19px}
@media(max-width:720px){
  ${S} .slide{display:grid;grid-template-columns:1fr;padding:0;background:${BG}}
  ${S} .cs-scene{position:relative;order:1;width:100%;height:auto;aspect-ratio:16/9;padding:0}
  html${S}${S}${S} .header{order:0;position:relative;inset:auto;margin:0;max-width:none;width:auto;padding:12px 22px;border:0;border-left:5px solid ${RE};border-radius:0}
  ${S} .content{order:2;position:relative;inset:auto;height:auto;display:flex;flex-direction:column;gap:0}
  ${S} .content>*{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;margin:0;padding:16px 22px}
  html${S}${S}${S} .footer{order:3;position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;background:${BG}}
  ${S} h1{font-size:48px}${S} h2{font-size:34px}
  ${S} .cs-stage{height:340px!important;width:auto!important;padding:16px}
  ${S} .cs-cube{--sz:min(260px,66vw)}
  ${S} .s3 .cs-cube{--sz:190px}
  ${S} .s3 .cs-module{width:calc(100% - 14px);height:calc(100% - 14px);padding:8px}
  ${S} .s3 .cs-module b{font-size:34px}
  ${S} .s3 .cs-module span{font-size:13px;white-space:normal}
  ${S} .cs-face h1{font-size:44px;padding:14px}
  ${S} .cs-net{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,110px);height:auto!important;width:auto!important;padding:10px 22px 18px}
  ${S} .cs-netface{padding:8px;font-size:13px}
  ${S} .cs-netface b{font-size:15px}
  ${S} .cs-module b{font-size:46px}
  ${S} .cs-screw{width:7px;height:7px}${S} .cs-screw.a{left:10px;top:9px}${S} .cs-screw.b{right:10px;top:9px}${S} .cs-screw.c{right:10px;bottom:9px}${S} .cs-screw.d{left:10px;bottom:9px}
  ${S} .cs-parts{display:grid;gap:10px}
  ${S} .cs-road{display:grid;grid-template-columns:1fr 1fr;gap:18px}
  ${S} .cs-read{grid-template-columns:1fr 1fr}
  ${S} .cs-growth{flex-wrap:wrap}
}
`),
  slides: [
    s(1, "ลูกบาศก์โมดูลาร์", `
      <div class="cs-stage" data-animate>
        <div class="cs-shadow"></div>
        <div class="cs-cube" aria-label="ลูกบาศก์ KUBO SYSTEM">
          <div class="cs-face cs-f-front"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><span class="cs-print" aria-hidden="true"></span><h1>ลูกบาศก์<br>ที่ประกอบได้</h1><small>MODULAR CORE / 01</small><span class="cs-ribs" aria-hidden="true"></span></div>
          <div class="cs-face cs-f-back"></div>
          <div class="cs-face cs-f-right"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><span class="cs-ribs" aria-hidden="true"></span></div>
          <div class="cs-face cs-f-left"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><span class="cs-port" aria-hidden="true"></span></div>
          <div class="cs-face cs-f-top"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i></div>
          <div class="cs-face cs-f-bottom"></div>
        </div>
      </div>`),
    s(2, "แผ่ออกเป็นหกหน้า", `
      <div class="cs-copy" data-animate><span class="cs-kicker">6 FACES / 1 SYSTEM</span><h2>คลี่ออกแล้ว<br>เห็นครบทั้งระบบ</h2><p class="cs-note">ทุกหน้าใช้งานร่วมกันได้ และเปลี่ยนชิ้นใดชิ้นหนึ่งโดยไม่ต้องรื้อทั้งกล่อง</p></div>
      <div class="cs-net" data-animate>${net.map((f, i) => `<div class="cs-netface ${f[2]} n${i + 1}"><i>0${i + 1}</i><b>${f[0]}</b><span>${f[1]}</span></div>`).join("")}</div>`),
    s(3, "หมุนดูทุกโมดูล", `
      <div class="cs-stage cs-spin" id="csSpin" data-animate>
        <div class="cs-shadow"></div>
        <div class="cs-cube" id="csCube">
          <div class="cs-face cs-f-front"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><div class="cs-module"><small>MODULE 01</small><b>แกน</b><span>4 ชิ้น · 2.1 กก.</span></div></div>
          <div class="cs-face cs-f-right"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><div class="cs-module"><small>MODULE 02</small><b>ชั้นบน</b><span>3 ชั้น · 1.4 กก.</span></div></div>
          <div class="cs-face cs-f-back"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><div class="cs-module"><small>MODULE 03</small><b>ฝา</b><span>1 ฝา · 0.8 กก.</span></div></div>
          <div class="cs-face cs-f-left"><i class="cs-screw a"></i><i class="cs-screw b"></i><i class="cs-screw c"></i><i class="cs-screw d"></i><div class="cs-module"><small>MODULE 04</small><b>ลิ้นชัก</b><span>2 ลิ้นชัก · 1.2 กก.</span></div></div>
          <div class="cs-face cs-f-top"></div><div class="cs-face cs-f-bottom"></div>
        </div>
      </div>
      <div class="cs-panel" data-animate><h2>หนึ่งมุม<br>หนึ่งหน้าที่</h2>
        <div class="cs-read"><div><span>ชิ้นส่วน</span><b id="csPartsN">4</b></div><div><span>น้ำหนัก</span><b id="csKg">2.1</b></div></div>
        <p class="cs-say" id="csSay">แกนกลางรับแรงจากทุกหน้า</p>
      </div>`),
    s(4, "ยี่สิบเจ็ดชิ้น", `
      <div class="cs-copy" data-animate><span class="cs-kicker">27 UNIT CELLS</span><h2>ลูกบาศก์เดียว<br>แบ่งได้ยี่สิบเจ็ดชิ้น</h2><span class="cs-big">33%</span><div class="cs-key"><div><b>9</b><span>ชิ้นสีแดง</span></div><div><b>18</b><span>ชิ้นสีขาว</span></div></div></div>`),
    s(5, "เติบโตทุกไตรมาส", `
      <div class="cs-copy" data-animate><span class="cs-kicker">QUARTER BY QUARTER</span><h2>โตขึ้นทีละชั้น<br>ไม่ต้องรื้อของเดิม</h2><div class="cs-growth"><div><b>2 → 8</b><span>ชั้นต่อหน่วย</span></div><div><b>20</b><span>กล่องในแผน</span></div><div><b>4</b><span>ไตรมาส</span></div></div><p class="cs-note">ทุกไตรมาสเพิ่มสองชั้นบนฐานเดิม</p></div>`),
    s(6, "เปิดกล่อง", `
      <div class="cs-copy" data-animate><span class="cs-kicker">OPEN / 3 PARTS</span><h2>เปิดฝาออก<br>เห็นสามชิ้นที่ขยับได้</h2><p class="cs-note">ฐานเดิม ยังอยู่กับที่ ส่วนที่ยกขึ้นคือชิ้นที่เปลี่ยนได้</p></div>
      <div class="cs-parts" id="csParts" data-animate>
        <button class="cs-part" style="--pc:${RE}" aria-label="ดูชิ้นส่วนแผงควบคุม"><b>แผงควบคุม</b><span>ไฟ 18 ดวง · 4 ปุ่ม</span></button>
        <button class="cs-part" style="--pc:${BL}" aria-label="ดูชิ้นส่วนแบตเตอรี่"><b>แบตเตอรี่</b><span>8 ชั่วโมง · 2 ก้อน</span></button>
        <button class="cs-part" style="--pc:${YE}" aria-label="ดูชิ้นส่วนเซ็นเซอร์"><b>เซ็นเซอร์</b><span>อุณหภูมิ · การเคลื่อนไหว</span></button>
      </div>
      <p class="cs-say" id="csPartSay" data-animate>แผงควบคุมยกออกได้เป็นชิ้นแรก</p>`),
    s(7, "สี่ช่วง-roadmap", `
      <div class="cs-copy" data-animate><span class="cs-kicker">7-WEEK ROADMAP</span><h2>จากกล่องใหญ่<br>สู่หน่วยที่เล็กลง</h2><p class="cs-note">ทุกช่วงลดขนาดลงหนึ่งขั้น แต่ยังต่อกับฐานเดิมได้</p></div>
      <div class="cs-road" data-animate><div><b>สัปดาห์ 1</b><span>ประกอบแกน<br>120 มม.</span></div><div><b>สัปดาห์ 3</b><span>ใส่ชั้นบน<br>96 มม.</span></div><div><b>สัปดาห์ 5</b><span>ติดฝาด้านข้าง<br>72 มม.</span></div><div><b>สัปดาห์ 7</b><span>เริ่มใช้งานจริง<br>54 มม.</span></div></div>`),
    s(8, "มุมบนสุด", `
      <div class="cs-copy"><span class="cs-kicker">TOP VIEW</span><h2>จากทุกมุม<br>กลับมาเป็นสี่เหลี่ยม</h2><p>หนึ่งช่อง หนึ่งหน้าที่ หนึ่งหน่วยที่ไม่เปลี่ยนรูป</p></div>`),
  ].join("\n"),
  script: packScript(minJs(liveJs + String.raw`
{
  const $=i=>document.getElementById(i),PI=Math.PI,TAU=PI*2;
  const V={ax:Math.cos(25*PI/180),ay:Math.sin(25*PI/180),az:Math.cos(25*PI/180)};
  const C3={ang:0,mod:0,part:0};
  const INK="#15171c",RE="#ff3d2e",BL="#2b59ff",YE="#ffc400",WH="#ffffff";
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const rgba=(h,a)=>{const v=rgb(h);return "rgba("+v[0]+","+v[1]+","+v[2]+","+a+")"};
  const tone=(h,k)=>{const v=rgb(h),t=k>=0?255:0,a=Math.min(1,Math.abs(k));return "rgb("+v.map(x=>Math.round(x+(t-x)*a)).join(",")+")"};
  const lum=h=>{const v=rgb(h);return (.2126*v[0]+.7152*v[1]+.0722*v[2])/255};
  const poly=(c,p,fill,stroke,lw)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}};
  const shadow=(c,x,y,rx,ry,a)=>{rx=Math.max(1,rx);ry=Math.max(1,ry);c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,rx*.08,0,0,rx);g.addColorStop(0,"rgba(21,23,28,"+(a||.22)+")");g.addColorStop(.52,"rgba(21,23,28,"+((a||.22)*.48)+")");g.addColorStop(1,"rgba(21,23,28,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore()};
  const glow=(c,x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  function isoCube(c,cx,cy,L,col,o){
    o=o||{};const ax=V.ax,ay=V.ay,az=V.az,hw=ax*L,hh=ay*L,vh=az*L;
    const A=[cx,cy-hh],B=[cx+hw,cy],C0=[cx,cy+hh],D=[cx-hw,cy];
    const Cb=[C0[0],C0[1]+vh],Bb=[B[0],B[1]+vh],Db=[D[0],D[1]+vh];
    let g=c.createLinearGradient(D[0],cy,Cb[0],Cb[1]);g.addColorStop(0,tone(col,.12));g.addColorStop(1,tone(col,-.28));poly(c,[D,C0,Cb,Db],g,rgba(INK,.55),Math.max(1,L*.016));
    g=c.createLinearGradient(C0[0],C0[1],Bb[0],Bb[1]);g.addColorStop(0,tone(col,-.06));g.addColorStop(1,tone(col,-.38));poly(c,[C0,B,Bb,Cb],g,rgba(INK,.58),Math.max(1,L*.016));
    g=c.createLinearGradient(cx-hw,cy-hh,cx+hw,cy+hh);g.addColorStop(0,tone(col,.26));g.addColorStop(.52,tone(col,.07));g.addColorStop(1,tone(col,-.04));poly(c,[A,B,C0,D],g,rgba(INK,.6),Math.max(1,L*.018));
    const light=lum(col)>.55?rgba(INK,.25):rgba("#ffffff",.28);
    const k=.68;
    c.strokeStyle=light;c.lineWidth=Math.max(.8,L*.009);c.beginPath();c.moveTo(cx,cy-hh*k);c.lineTo(cx+hw*k,cy);c.lineTo(cx,cy+hh*k);c.lineTo(cx-hw*k,cy);c.closePath();c.stroke();
    c.strokeStyle=rgba("#ffffff",.42);c.lineWidth=Math.max(.8,L*.012);c.beginPath();c.moveTo(A[0]+Math.max(2,L*.03),A[1]+Math.max(1,L*.02));c.lineTo(D[0]+Math.max(2,L*.03),D[1]);c.stroke();
    const rr=Math.max(1.1,L*.018);
    const dots=[[cx,cy-hh*.36],[cx+hw*.36,cy],[cx,cy+hh*.36],[cx-hw*.36,cy]];
    for(const q of dots){c.fillStyle=rgba(INK,.46);c.beginPath();c.arc(q[0],q[1],rr,0,TAU);c.fill();c.fillStyle="rgba(255,255,255,.55)";c.beginPath();c.arc(q[0]-rr*.25,q[1]-rr*.25,rr*.34,0,TAU);c.fill()}
    c.strokeStyle=rgba(INK,.2);c.lineWidth=Math.max(.7,L*.008);
    for(let i=0;i<3;i++){const f=.18+i*.14;c.beginPath();c.moveTo(D[0]+hw*f,D[1]+hh*f+vh*.25);c.lineTo(C0[0]-hw*f,C0[1]-hh*f+vh*.25);c.stroke();c.beginPath();c.moveTo(C0[0]+hw*f,C0[1]-hh*f+vh*.25);c.lineTo(B[0]-hw*f,B[1]+hh*f+vh*.25);c.stroke()}
    if(o.label){c.save();c.fillStyle=lum(col)>.57?INK:WH;c.font="800 "+Math.max(13,Math.round(L*.19))+"px Gabarito, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(o.label,cx,cy+1);c.restore()}
    return {top:[A,B,C0,D],bottomY:Math.max(Cb[1],Bb[1],Db[1])};
  }
  function studio(c,t,n){
    let g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,"#fafbfd");g.addColorStop(.58,"#e9ecf2");g.addColorStop(1,"#d6dde9");c.fillStyle=g;c.fillRect(0,0,1280,720);
    c.fillStyle="rgba(43,89,255,.045)";poly(c,[[144,0],[676,0],[974,660],[-130,660]],"rgba(43,89,255,.045)");
    c.fillStyle="rgba(255,61,46,.048)";poly(c,[[920,0],[1204,0],[1452,660],[820,660]],"rgba(255,61,46,.048)");
    c.strokeStyle="rgba(21,23,28,.085)";c.lineWidth=1.1;for(let i=0;i<22;i++){const x=i*64+((t*2.2)%64);c.beginPath();c.moveTo(x,552);c.lineTo(x+208,720);c.stroke()}
    for(let i=0;i<12;i++){const y=552+i*16;c.strokeStyle="rgba(21,23,28,"+(.045+i*.005)+")";c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke()}
    c.strokeStyle="rgba(21,23,28,.25)";c.lineWidth=1.4;c.beginPath();c.moveTo(58,584);c.lineTo(1222,584);c.stroke();
    for(let i=0;i<=58;i++){const x=58+i*20,major=i%5===0;c.strokeStyle=major?"rgba(21,23,28,.45)":"rgba(21,23,28,.22)";c.lineWidth=major?1.5:1;c.beginPath();c.moveTo(x,584);c.lineTo(x,584+(major?15:8));c.stroke()}
    const sweep=((t/9)%1),sx=-260+sweep*1820;g=c.createLinearGradient(sx-170,0,sx+170,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.32)");g.addColorStop(1,"rgba(255,255,255,0)");c.save();c.transform(1,0,-.33,1,0,0);c.fillStyle=g;c.fillRect(sx,0,340,625);c.restore();
    if(n===3){c.strokeStyle="rgba(21,23,28,.26)";c.lineWidth=2;c.setLineDash([3,10]);c.beginPath();c.arc(382,356,238,0,TAU);c.stroke();c.setLineDash([]);for(let i=0;i<36;i++){const a=i*TAU/36,long=i%3===0;c.strokeStyle=long?RE:rgba(INK,.3);c.lineWidth=long?3:1.4;c.beginPath();c.moveTo(382+Math.cos(a)*(long?224:230),356+Math.sin(a)*(long?224:230));c.lineTo(382+Math.cos(a)*240,356+Math.sin(a)*240);c.stroke()}for(let k=0;k<4;k++){const a=-PI/2+k*PI/2,x=382+Math.cos(a)*242,y=356+Math.sin(a)*242,tx=-Math.sin(a)*10,ty=Math.cos(a)*10,nx=Math.cos(a)*6,ny=Math.sin(a)*6;poly(c,[[x+tx,y+ty],[x+nx,y+ny],[x-nx,y-ny]],RE,rgba(INK,.55),1.2)}}
  }
  function openBox(c,t){
    const cx=690,cy=414,hw=168,hh=82,vh=62;
    const A=[cx,cy-hh],B=[cx+hw,cy],C=[cx,cy+hh],D=[cx-hw,cy],Cb=[C[0],C[1]+vh],Bb=[B[0],B[1]+vh],Db=[D[0],D[1]+vh];
    shadow(c,690,596,232,32,.24);
    let g=c.createLinearGradient(D[0],cy,Cb[0],Cb[1]);g.addColorStop(0,"#f7faff");g.addColorStop(.55,"#cfd8ea");g.addColorStop(1,"#8192ba");poly(c,[D,C,Cb,Db],g,rgba(INK,.65),3);
    g=c.createLinearGradient(C[0],C[1],Bb[0],Bb[1]);g.addColorStop(0,"#6f87b9");g.addColorStop(1,"#2c4476");poly(c,[C,B,Bb,Cb],g,rgba(INK,.7),3);
    g=c.createLinearGradient(cx-hw,cy-hh,cx+hw,cy+hh);g.addColorStop(0,"#ffffff");g.addColorStop(.56,"#e5eaf3");g.addColorStop(1,"#bfc9da");poly(c,[A,B,C,D],g,rgba(INK,.75),3);
    const k=.82, A2=[cx,cy-hh*k],B2=[cx+hw*k,cy],C2=[cx,cy+hh*k],D2=[cx-hw*k,cy];
    g=c.createLinearGradient(cx,cy-hh,cx,cy+hh);g.addColorStop(0,"#111723");g.addColorStop(.58,"#303b50");g.addColorStop(1,"#1a2231");poly(c,[A2,B2,C2,D2],g,rgba(INK,.8),3);
    c.strokeStyle="rgba(255,255,255,.48)";c.lineWidth=2;c.beginPath();c.moveTo(A2[0]+2,A2[1]+5);c.lineTo(B2[0]-5,B2[1]);c.stroke();
    for(let i=0;i<9;i++){const f=.1+i*.1;c.strokeStyle="rgba(21,23,28,.24)";c.lineWidth=1.2;c.beginPath();c.moveTo(D[0]+hw*f,D[1]+hh*f+7);c.lineTo(D[0]+hw*f,Db[1]-hh*f-7);c.stroke();c.beginPath();c.moveTo(C[0]+hw*f,C[1]-hh*f+7);c.lineTo(C[0]+hw*f,Cb[1]+hh*f-7);c.stroke()}
    for(let i=0;i<10;i++){const f=i/9;const x=cx-hw+f*hw*2;const y=f<.5?cy-hh+f*hh*2:cy+hh-(f-.5)*hh*2;c.fillStyle=rgba(INK,.48);c.beginPath();c.arc(x,y+4,2.1,0,TAU);c.fill();c.fillStyle="rgba(255,255,255,.65)";c.beginPath();c.arc(x-.5,y+3.4,.7,0,TAU);c.fill()}
    const socks=[[576,441],[657,421],[738,441]];for(let i=0;i<3;i++){const col=[RE,BL,YE][i],x=socks[i][0],y=socks[i][1];poly(c,[[x,y-15],[x+25,y],[x,y+15],[x-25,y]],rgba(INK,.58),rgba(col,.72),2);c.fillStyle=rgba(col,.72);c.beginPath();c.arc(x,y,4,0,TAU);c.fill()}
    const mods=[{x:576,y:238,L:52,col:RE,n:"01"},{x:657,y:150,L:56,col:BL,n:"02"},{x:738,y:226,L:48,col:YE,n:"03"}];
    for(let i=0;i<3;i++){
      const m=mods[i],sel=C3.part===i,lift=sel?28+Math.sin(t*1.7+i)*3:Math.sin(t*.8+i)*1.5;
      shadow(c,m.x+5,m.y-lift+56,m.L*.72,m.L*.18,sel?.16:.08);
      if(sel){glow(c,m.x,m.y-lift+22,m.L*1.42,m.col,.2);c.strokeStyle=m.col;c.lineWidth=3;c.setLineDash([7,6]);c.beginPath();c.moveTo(m.x,m.y-lift+60);c.lineTo(socks[i][0],socks[i][1]-18);c.stroke();c.setLineDash([])}
      else{c.strokeStyle=rgba(INK,.16);c.lineWidth=1.5;c.setLineDash([3,8]);c.beginPath();c.moveTo(m.x,m.y+56);c.lineTo(socks[i][0],socks[i][1]-18);c.stroke();c.setLineDash([])}
      isoCube(c,m.x,m.y-lift,m.L,m.col,{label:m.n});
      if(sel){c.strokeStyle=rgba(m.col,.88);c.lineWidth=3;c.beginPath();c.moveTo(m.x-m.L*.62,m.y-lift-38);c.lineTo(m.x,m.y-lift-48);c.lineTo(m.x+m.L*.62,m.y-lift-38);c.stroke()}
    }
  }
  function printCube(c,cx,cy,r,ink,accent){
    const pts=[[0,-r],[r*.86,-r*.5],[r*.86,r*.5],[0,r],[-r*.86,r*.5],[-r*.86,-r*.5]];
    c.strokeStyle=ink;c.lineWidth=10;c.lineJoin="round";c.beginPath();c.moveTo(cx+pts[0][0],cy+pts[0][1]);for(let i=1;i<6;i++)c.lineTo(cx+pts[i][0],cy+pts[i][1]);c.closePath();c.stroke();
    c.lineWidth=8;c.beginPath();c.moveTo(cx+pts[5][0],cy+pts[5][1]);c.lineTo(cx,cy);c.lineTo(cx+pts[1][0],cy+pts[1][1]);c.moveTo(cx,cy);c.lineTo(cx+pts[3][0],cy+pts[3][1]);c.stroke();
    c.fillStyle=accent;c.beginPath();c.arc(cx,cy,r*.17,0,TAU);c.fill();
  }
  const scenes={
    1(c,t){
      shadow(c,682+Math.sin(t*.7)*6,637,274,35,.25);shadow(c,682,636,154,17,.18);
      c.fillStyle="rgba(255,255,255,.2)";for(let i=0;i<15;i++)c.fillRect(530+i*21,650,12,3);
      for(let i=0;i<9;i++){const col=[RE,BL,YE][i%3],x=552+i*27;poly(c,[[x,646],[x+16,646],[x+42,661],[x+26,661]],rgba(col,.14-i*.009))}
    },
    2(c,t){
      c.save();c.translate(16,18);c.fillStyle="rgba(21,23,28,.105)";c.fillRect(526,46,660,610);c.restore();
      c.strokeStyle=rgba(INK,.13);c.lineWidth=1.5;c.strokeRect(526,46,660,610);
      for(let i=0;i<10;i++){const x=550+i*67;c.fillStyle=rgba(RE,.16);c.fillRect(x+7,62,23,5);c.fillRect(x+7,638,23,5)}
      for(let i=0;i<9;i++){const y=76+i*65;c.fillStyle=rgba(INK,.17);c.beginPath();c.arc(539,y+10,3,0,TAU);c.fill();c.beginPath();c.arc(1173,y+10,3,0,TAU);c.fill()}
      c.strokeStyle=rgba(BL,.16);c.lineWidth=1;c.setLineDash([4,8]);c.beginPath();c.moveTo(746,46);c.lineTo(746,656);c.moveTo(966,46);c.lineTo(966,656);c.stroke();c.setLineDash([]);
      for(let i=0;i<6;i++){const x=560+i*106,y=650;poly(c,[[x,y],[x+22,y],[x+30,y+8],[x+8,y+8]],i%2?rgba(BL,.2):rgba(RE,.17),rgba(INK,.26),1)}
    },
    3(c,t){
      shadow(c,382+Math.sin(t*.8)*5,621,224,31,.23);
      c.strokeStyle=rgba(INK,.12);c.lineWidth=2;c.beginPath();c.ellipse(382,617,235,38,0,0,TAU);c.stroke();
      c.strokeStyle=rgba(BL,.2);c.lineWidth=1.6;c.beginPath();c.ellipse(382,617,194,29,0,0,TAU);c.stroke();
      for(let i=0;i<12;i++){const x=196+i*34;c.fillStyle=i%3===0?RE:rgba(INK,.24);c.fillRect(x,636,4,i%3===0?10:6)}
    },
    4(c,t){
      const L=96,ox=900,oy=298,red=new Set([0,2,4,6,9,11,14,18,22]),cells=[];
      for(let z=0;z<3;z++)for(let y=0;y<3;y++)for(let x=0;x<3;x++)cells.push({x,y,z,id:x+y*3+z*9});
      cells.sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z));
      shadow(c,900,592,252,33,.23);
      for(const q of cells){const cx=ox+(q.x-q.y)*V.ax*L,cy=oy+(q.x+q.y)*V.ay*L-q.z*V.az*L;isoCube(c,cx,cy,L,red.has(q.id)?RE:WH,{label:""})}
      c.strokeStyle=rgba(BL,.36);c.lineWidth=2;c.beginPath();c.moveTo(672,594);c.lineTo(900,608);c.lineTo(1136,594);c.stroke();
      c.save();c.beginPath();c.rect(634,80,534,512);c.clip();const sx=650+((t*36)%520),sg=c.createLinearGradient(sx-35,0,sx+35,0);sg.addColorStop(0,"rgba(255,255,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.22)");sg.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=sg;c.fillRect(sx-35,70,70,530);c.restore();
    },
    5(c,t){
      const L=68,xs=[680,845,1005,1155],hs=[2,4,6,8],cols=[YE,BL,RE,INK],base=558;
      shadow(c,918,606,318,36,.22);
      c.strokeStyle=rgba(INK,.28);c.lineWidth=1.5;c.beginPath();c.moveTo(604,98);c.lineTo(604,622);c.stroke();
      for(let i=0;i<=44;i++){const y=98+i*11.9,long=i%4===0;c.strokeStyle=long?rgba(INK,.48):rgba(INK,.22);c.lineWidth=long?1.6:1;c.beginPath();c.moveTo(604,y);c.lineTo(604+(long?14:8),y);c.stroke()}
      c.fillStyle=rgba(INK,.48);c.font="700 13px Gabarito, sans-serif";c.textAlign="right";for(let i=0;i<5;i++)c.fillText(String(i*2),590,624-i*122);
      for(let q=0;q<4;q++){
        const x=xs[q],h=hs[q],col=cols[q];
        poly(c,[[x-61,615],[x+61,615],[x+82,634],[x-40,634]],rgba(col,.11));
        for(let z=0;z<h;z++){const y=base-z*V.az*L;isoCube(c,x,y,L,col,{label:""})}
        const ty=base-(h-1)*V.az*L;glow(c,x,ty-V.ay*L*.45,L*.62,col,.18+.06*Math.sin(t*.8+q));
        c.fillStyle=INK;c.font="800 18px Gabarito, sans-serif";c.textAlign="center";c.fillText("Q"+(q+1),x,644);
      }
    },
    6(c,t){openBox(c,t)},
    7(c,t){
      const cubes=[{x:660,b:452,w:260,col:RE,n:"01"},{x:900,b:458,w:190,col:BL,n:"02"},{x:1070,b:464,w:135,col:YE,n:"03"},{x:1170,b:470,w:90,col:INK,n:"04"}];
      c.strokeStyle=rgba(INK,.24);c.lineWidth=1.3;c.beginPath();c.moveTo(522,500);c.lineTo(1218,500);c.stroke();
      for(let i=0;i<28;i++){const x=522+i*25.8;c.strokeStyle=i%4===0?rgba(INK,.45):rgba(INK,.2);c.lineWidth=i%4===0?1.5:1;c.beginPath();c.moveTo(x,500);c.lineTo(x,500+(i%4===0?12:7));c.stroke()}
      for(const q of cubes){const L=q.w/(2*V.ax),ty=q.b-L*(2*V.ay+V.az);shadow(c,q.x+7,q.b+3,q.w*.48,q.w*.105,.21);poly(c,[[q.x-q.w*.38,q.b+3],[q.x+q.w*.38,q.b+3],[q.x+q.w*.5,q.b+14],[q.x-q.w*.26,q.b+14]],rgba(q.col,.1));isoCube(c,q.x,ty,L,q.col,{label:q.n})}
    },
    8(c,t){
      const X=720,Y=104,W=472,sw=.5+.5*Math.sin(t*.8);
      c.fillStyle="rgba(21,23,28,"+(.17+.018*sw)+")";c.fillRect(X+22,Y+23,W,W);
      let g=c.createLinearGradient(X,Y,X+W,Y+W);g.addColorStop(0,"#ffffff");g.addColorStop(.46,"#f1f4f8");g.addColorStop(1,"#d4dbe6");c.fillStyle=g;c.fillRect(X,Y,W,W);
      c.strokeStyle="rgba(255,255,255,.86)";c.lineWidth=3;c.strokeRect(X+5,Y+5,W-10,W-10);
      c.strokeStyle=INK;c.lineWidth=6;c.strokeRect(X,Y,W,W);
      c.strokeStyle="rgba(21,23,28,.22)";c.lineWidth=2;c.strokeRect(X+22,Y+22,W-44,W-44);
      for(let i=0;i<12;i++){const px=X+18+(i%4)*145,py=Y+18+Math.floor(i/4)*218;c.fillStyle=rgba(INK,.18);c.beginPath();c.arc(px,py,2.4,0,TAU);c.fill()}
      for(const q of [[750,134],[1162,134],[750,546],[1162,546]]){c.fillStyle=rgba(INK,.56);c.beginPath();c.arc(q[0],q[1],5,0,TAU);c.fill();c.fillStyle="rgba(255,255,255,.72)";c.beginPath();c.arc(q[0]-1.4,q[1]-1.4,1.6,0,TAU);c.fill()}
      printCube(c,956,300,70,INK,RE);
      c.fillStyle=INK;c.font="800 60px Gabarito, sans-serif";c.textAlign="center";c.textBaseline="alphabetic";c.fillText("KUBO",956,431);
      c.fillStyle=rgba(INK,.55);c.font="700 16px Gabarito, sans-serif";c.fillText("SYSTEM / TOP 01",956,458);
      c.fillStyle=INK;c.font="700 15px Gabarito, sans-serif";c.textAlign="left";c.fillText("KU-027-08",760,493);
      for(let i=0;i<42;i++){const x=760+i*(392/42),w=2+(i%5);c.fillStyle=INK;c.fillRect(x,512,w,31)}
      for(let i=0;i<32;i++){const x=X+12+i*14.6;c.strokeStyle=i%4===0?INK:rgba(INK,.38);c.lineWidth=i%4===0?2:1;c.beginPath();c.moveTo(x,Y+W-10);c.lineTo(x,Y+W-(i%4===0?22:15));c.stroke()}
      c.save();c.beginPath();c.rect(X,Y,W,W);c.clip();const sx=X-150+((t/7)%1)*(W+300);g=c.createLinearGradient(sx-55,0,sx+55,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.48)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.transform(1,0,-.25,1,0,0);c.fillRect(sx,Y,110,W);c.restore();
    }
  };
  live.canvas(".cs-scene",function(c,w,h,t,p,dt){const n=+c.canvas.dataset.scene;c.save();c.scale(w/1280,h/720);studio(c,t,n);scenes[n](c,t);c.restore()},{rest:4});
  const mods=[["แกน","4 ชิ้น · 2.1 กก.","แกนกลางรับแรงจากทุกหน้า",4,2.1],["ชั้นบน","3 ชั้น · 1.4 กก.","ชั้นบนเพิ่มช่องเก็บได้สามระดับ",3,1.4],["ฝา","1 ฝา · 0.8 กก.","ฝาปิดล็อกด้วยแม่เหล็กสองจุด",1,0.8],["ลิ้นชัก","2 ลิ้นชัก · 1.2 กก.","ลิ้นชักสองช่องดึงออกได้พร้อมกัน",2,1.2]];
  const faces=["front","right","back","left"].map(f=>[...document.querySelectorAll("#csCube .cs-f-"+f+" .cs-module>*")]);
  // three quarter turns over the whole range, as far as the hand moves: every quarter brings the next module to the front
  live.drag("#csSpin",{label:"หมุนลูกบาศก์เพื่อดูโมดูล",min:0,max:100,step:1,axis:"turn",value:0,text:v=>{const m=mods[Math.round(v*.03)];return m[0]+" · "+m[1]+" · หมุน "+Math.round(v*2.7)+" องศา"},input(v,quiet){
    const i=Math.round(v*.03),m=mods[i],turned=i!==C3.mod;C3.ang=v*2.7;C3.mod=i;
    $("csCube").style.transform="rotateX(-10deg) rotateY("+(-24-C3.ang)+"deg)";
    // a face that is turned away holds no words, so nothing unreadable is left behind the cube
    [0,1,2,3].forEach(k=>{const seen=Math.cos((k*90-24-C3.ang)*PI/180)>.05,t=seen?["MODULE 0"+(k+1),mods[k][0],mods[k][1]]:["","",""];faces[k].forEach((n,j)=>{if(n.textContent!==t[j])n.textContent=t[j]})});
    $("csPartsN").textContent=m[3];$("csKg").textContent=m[4].toFixed(1);$("csSay").textContent=m[2];
    document.querySelectorAll(".cs-scene[data-scene=\"3\"]").forEach(c=>{if(live.still()&&c.redraw)c.redraw()});if(!quiet&&turned)live.say(m[0]+" "+m[1]+" "+m[2]);
  }});
  const parts=[["แผงควบคุมยกออกได้เป็นชิ้นแรก","ไฟ 18 ดวงและปุ่ม 4 ปุ่มอยู่บนแผงเดียวกัน"],["แบตเตอรี่สองก้อนให้เวลาใช้งานรวม 8 ชั่วโมง","ถอดก้อนเดียวก็ยังทำงานได้ต่อ"],["เซ็นเซอร์อุณหภูมิและการเคลื่อนไหวอยู่ใต้ฝา","ชิ้นนี้เปลี่ยนได้โดยไม่ต้องเปิดแกน"]];
  live.pick("#csParts",function(i){C3.part=i;$("csPartSay").textContent=parts[i][0]+" · "+parts[i][1];document.querySelectorAll(".cs-scene[data-scene=\"6\"]").forEach(c=>{if(live.still()&&c.redraw)c.redraw()});live.say(parts[i][0])},0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){document.querySelectorAll(".cs-scene").forEach(function(c){if(c.redraw)c.redraw()})});
}
`)),
};
