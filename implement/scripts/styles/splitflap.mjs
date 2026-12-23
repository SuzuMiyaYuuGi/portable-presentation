// Split-Flap Terminal: a night departures hall where every board is made of hinged cards.
// Canvas supplies the hall, steel frames, reflections, baggage and clocks; DOM copy stays crisp and audible.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "splitflap", S = `[data-style="${id}"]`, N = 8;
const BG = "#0e0f11", PAN = "#17191d", INK = "#f4f1e6", YE = "#ffc21a", RE = "#e2483d";
const BRAND = "สถานีปลายฟ้า";
const mark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 2.6c-.7-.7-1.9-.6-2.8.3L15 6.5l-8.8-2.1-2 2 7.1 4.1-4 4-3.2-.5-1.4 1.4 4.1 2.1 2.1 4.1 1.4-1.4-.5-3.2 4-4 4.1 7.1 2-2L14 9.8l3.6-3.6c.9-.9 1-2.1.3-2.8Z"/></svg>`;
const seg = new Intl.Segmenter("th", { granularity: "grapheme" });
const esc = (v) => v.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function flip(text, seed = 0) {
  return [...seg.segment(text)].map(({ segment: g }, i) => {
    if (/\s/.test(g)) return `<span class="sf-cell sf-space" aria-hidden="true"></span>`;
    return `<span class="sf-cell" data-f="${esc(g)}" style="--i:${i + seed}">${esc(g)}</span>`;
  }).join("");
}
const gh = (text, cls = "sf-word") => `<span class="${cls}">${flip(text)}</span>`;
const ci = (text, seed = 0) => flip(text, seed);
const s = (n, section, body) => slide({
  cls: `sf s${n}`,
  mark,
  brand: BRAND,
  section,
  foot: "สนามบินสมมติ · เวลา ราคา และตัวเลขเป็นข้อมูลตัวอย่าง",
  n,
  total: N,
  back: `<canvas class="sf-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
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
      if (pending && (word(out[out.length - 1]) || /(?:return|throw|case|yield|await)$/.test(out))) out += " ";
      pending = false; out += c; i++; let cls = false;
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

export default {
  id,
  name: "Split-Flap Terminal",
  category: "travel",
  register: "tourism",
  transition: "shutter",
  fonts: "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800&family=K2D:wght@400;600;700&display=swap",
  icons: [["airplane-tilt", "fill"]],
  routing: {
    useWhen: "นำเสนอเที่ยวบิน เส้นทางท่องเที่ยว และประสบการณ์เดินทางที่อยากให้ผู้ชมรู้สึกถึงการรอออกเดินทาง",
    fonts: "Big Shoulders Display EN · K2D TH",
    grammar: "โถงสนามบินตอนกลางคืน กระดานป้ายแยกแผ่นห้อยจากเพดาน แสงไฟสะท้อนพื้น ตัวอักษรพลิกเป็นแผ่นทีละใบ และแถบสีเหลืองพาทางผู้ชมจากต้นทางถึงปลายทาง",
    avoid: "เอกสารทางการ ตารางงบการเงิน และงานที่ต้องการความเรียบนิ่งแบบพิพิธภัณฑ์",
  },
  css: minCss(shellCss(id, {
    a1: YE, a2: RE, a3: INK, bg0: BG, bg1: PAN, ink: INK, muted: "#b9b5a8",
    line: "rgba(244,241,230,.18)", soft: PAN,
  }, { display: '"K2D","Leelawadee UI",sans-serif', stage: 660, sans: '"K2D","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:radial-gradient(85% 75% at 30% 10%,#22252b,${BG} 72%)}
${S} .sf-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .header{z-index:7;left:34px;top:18px;padding:7px 16px 7px 10px;background:rgba(14,15,17,.94);border-left:3px solid ${YE};border-radius:3px;max-width:330px}
${S} .header .brand{gap:9px}
${S} .header .mark{width:31px;height:31px;color:${YE}}
${S} .brand-text strong{font:700 14px/1.35 "K2D","Leelawadee UI",sans-serif;color:${INK}}
${S} .brand-text span{font-size:13px;color:#c6c2b6}
${S} .content{z-index:2}
${S} .content>*{box-sizing:border-box}
${S} :is(h1,h2,h3){font-family:"K2D","Leelawadee UI",sans-serif;font-weight:700;color:${INK};line-height:1.34}
${S} h1{font-size:88px;letter-spacing:-.025em}
${S} h2{font-size:52px;letter-spacing:-.015em}
${S} p{font:400 18px/1.56 "K2D","Leelawadee UI",sans-serif;color:${INK}}
${S} .sf-num{font-family:"Big Shoulders Display","K2D",sans-serif;font-weight:800}
${S} .sf-small{font-size:16px;line-height:1.5}
${S} :is(.sf-btn,.sf-clock-btn):focus-visible{outline:3px solid ${INK};outline-offset:3px}
html${S}${S} .footer{z-index:8;left:0;right:0;bottom:0;width:auto;height:60px;padding:0 40px;background:transparent;color:${PAN};font:600 14px/1.4 "K2D","Leelawadee UI",sans-serif;border-top:0;box-shadow:none}
html${S}${S}${S} .slide .footer>span{color:${PAN}!important;background:transparent!important;padding:0!important;border-radius:0!important}
${S} .sf-cell{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:.78em;height:1.12em;margin:.015em 1.5px;padding:0 .045em;border-radius:.075em;background:radial-gradient(circle at 4px 50%,#08090b 0 1.5px,transparent 2px),radial-gradient(circle at calc(100% - 4px) 50%,#08090b 0 1.5px,transparent 2px),linear-gradient(#41454e 0 48%,#08090b 48.5% 51.5%,#24272d 52% 100%);box-shadow:inset 0 1px rgba(255,255,255,.3),inset 0 -2px #090a0c,0 2px 0 #08090b;line-height:1!important;vertical-align:-.05em;font-weight:inherit;letter-spacing:0;color:inherit;perspective:180px;text-align:center;transform-origin:50% 50%}
${S} .sf-cell::after{content:attr(data-c);position:absolute;left:0;right:0;top:0;height:50%;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;border-radius:.075em .075em 0 0;background:linear-gradient(#4c515b,#2c3036);color:inherit;opacity:0;transform-origin:50% 100%;pointer-events:none}
${S} .sf-space{visibility:hidden;background:none;box-shadow:none}
${S} .sf-cell.turn::after{animation:sfFold 70ms ease-in both}
${S} .sf-word{display:inline}
${S} .sf-line{display:block}
${S} .sf-tag{display:inline-block;padding:3px 9px;border-radius:2px;background:${YE};color:${PAN};font:700 14px/1.45 "Big Shoulders Display","K2D",sans-serif;letter-spacing:.08em}
@keyframes sfIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none;filter:none}}
@keyframes sfWord{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none;filter:none}}
@keyframes sfCellFlip{0%{transform:rotateX(-58deg)}55%{transform:rotateX(8deg)}100%{transform:none;filter:none}}
@keyframes sfFold{0%{opacity:1;transform:rotateX(0)}55%{opacity:1;transform:rotateX(-82deg)}100%{opacity:0;transform:rotateX(-88deg)}}
@keyframes sfBoardTurn{0%{transform:perspective(1200px) rotateX(-1.2deg);filter:brightness(.82)}48%{transform:perspective(1200px) rotateX(3.2deg) scaleY(.972);filter:brightness(1.08)}100%{transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:sfIn;animation-duration:.78s}
${S} .slide.active [data-words] .w{animation-name:sfWord;animation-duration:.62s}
${S} .slide.active .sf-cell{animation:none}
${S} .sf-board[data-turn="1"]{animation:sfBoardTurn .56s cubic-bezier(.2,.8,.2,1) both}

/* 1 — four-line board */
${S} .s1 .sf-cover{left:126px;top:128px;width:654px;height:474px}
${S} .s1 h1{font-size:88px;line-height:1.34;text-shadow:0 2px 0 rgba(0,0,0,.36)}
${S} .s1 .sf-cover h1{font-size:88px!important}
${S} .s1 .sf-cover h1 .sf-cell{min-width:.74em;height:100px;padding:0 .045em;margin:.015em 1.5px}
${S} .s1 .sf-side{left:822px;top:154px;width:326px;text-align:right;border-right:3px solid ${YE};padding-right:18px}
${S} .s1 .sf-side .sf-tag{margin-bottom:22px}
${S} .s1 .sf-side b{display:block;font:800 112px/1.02 "Big Shoulders Display",sans-serif;color:${YE};letter-spacing:-.03em}
${S} .s1 .sf-side p{margin-top:16px;font-size:19px}

/* 2 — departures table */
${S} .s2 .sf-head{left:84px;top:130px;width:680px}
${S} .s2 .sf-head h2{font-size:54px}
${S} .s2 .sf-sub{right:88px;top:151px;width:360px;text-align:right;font-size:17px;color:#cbc6b7}
${S} .sf-table{left:84px;top:220px;width:1112px;font:400 18px/1.4 "K2D",sans-serif;color:${INK}}
${S} .sf-row{display:grid;grid-template-columns:1.14fr .82fr .54fr .94fr 1.08fr;align-items:center;min-height:45px;border-bottom:1px solid rgba(244,241,230,.13)}
${S} .sf-row.sf-th{min-height:36px;font-weight:700;color:${YE};font-size:15px;letter-spacing:.04em;border-bottom:2px solid rgba(255,194,26,.6)}
${S} .sf-row span{padding:0 10px;white-space:nowrap}
${S} .sf-state{font-weight:700;font-size:19px}
${S} .sf-on{color:${YE}}
${S} .sf-late{color:${RE}}
${S} .sf-boarding{color:${INK}}
${S} .sf-on::before,${S} .sf-late::before,${S} .sf-boarding::before{content:"";display:inline-block;width:8px;height:8px;margin-right:9px;border-radius:50%;background:currentColor;vertical-align:.08em}
${S} .s2 .sf-note{left:90px;top:566px;width:720px;font-size:15px;color:#c5c0b2}

/* 3 — gate selector */
${S} .s3 .sf-board>*{position:absolute}
${S} .s3 .sf-board{left:68px;top:112px;width:1144px;height:488px}
${S} .s3 .sf-board>.sf-head{left:36px;top:44px;width:620px}
${S} .s3 .sf-head h2{font-size:54px}
${S} .s3 .sf-board>.sf-weather-say{right:40px;top:56px;width:420px;text-align:right;font-size:18px}
${S} .sf-readout{left:36px;top:128px;width:1072px;height:250px;display:grid;grid-template-columns:repeat(4,1fr);background:#101214;border:1px solid rgba(244,241,230,.14)}
${S} .sf-gauge{padding:20px 24px 16px;border-left:1px solid rgba(244,241,230,.16);min-width:0}
${S} .sf-gauge:first-child{border-left:0}
${S} .sf-gauge>span{display:block;color:${INK};font:600 15px/1.4 "K2D",sans-serif;letter-spacing:.04em;text-transform:uppercase}
${S} .sf-gauge b{display:block;margin-top:4px;font:800 82px/1.02 "Big Shoulders Display",sans-serif;color:${INK};letter-spacing:-.02em;white-space:nowrap}
${S} .sf-gauge b .sf-cell{min-width:.6em;font-size:.74em;line-height:1!important}
${S} .sf-gauge em{display:block;margin-top:4px;font:600 19px/1.4 "K2D",sans-serif;color:${YE};font-style:normal;white-space:nowrap}
${S} .sf-gauge.sf-w b{font-size:68px}
${S} .sf-choices{left:104px;top:522px;width:1072px;display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
${S} .sf-btn{min-width:0;height:62px;padding:7px 6px;border:2px solid rgba(244,241,230,.34);border-radius:3px;background:${PAN};color:${INK};font:600 15px/1.25 "K2D",sans-serif;cursor:pointer}
${S} .sf-btn b{display:block;font:700 17px/1.25 "K2D",sans-serif}
${S} .sf-btn[aria-pressed=true]{background:${YE};border-color:${YE};color:${PAN}}
${S} .sf-btn:hover{border-color:${INK}}

/* 4 — tall countdown */
${S} .s4 .sf-title{left:118px;top:126px;width:340px}
${S} .s4 .sf-title h2{font-size:50px}
${S} .sf-clocknum{left:116px;top:266px;width:344px;font:800 86px/1.08 "Big Shoulders Display",sans-serif;color:${INK};letter-spacing:-.03em;white-space:nowrap}
${S} .sf-clocknum .sf-cell{min-width:.68em;font-size:.95em}
${S} .sf-clocknum small{font-size:30px;color:${YE};letter-spacing:.02em;margin-left:8px}
${S} .s4 .sf-clockcap{left:120px;top:408px;width:336px;font-size:18px}
${S} .sf-progress{left:120px;top:486px;width:330px;height:16px;background:rgba(244,241,230,.12);border:1px solid rgba(244,241,230,.24)}
${S} .sf-progress i{position:absolute;left:0;top:0;bottom:0;width:72%;background:linear-gradient(90deg,${RE},${YE})}
${S} .s4 .sf-gate{left:120px;top:536px;width:330px;font:700 18px/1.4 "K2D",sans-serif;color:${INK}}
${S} .sf-facts{left:570px;top:122px;width:636px}
${S} .sf-fact{height:148px;padding:13px 0 12px 38px;border-left:2px solid rgba(244,241,230,.24)}
${S} .sf-fact b{display:block;font:800 72px/1.02 "Big Shoulders Display",sans-serif;color:${YE};letter-spacing:-.02em}
${S} .sf-fact span{display:block;margin-top:2px;font:600 19px/1.45 "K2D",sans-serif;color:${INK}}

/* 5 — baggage carousel */
${S} .s5 .sf-title{left:84px;top:130px;width:738px}
${S} .s5 .sf-title h2{font-size:44px;white-space:nowrap}
${S} .s5 .sf-total{right:90px;top:138px;width:270px;text-align:right;font:600 18px/1.4 "K2D",sans-serif;color:${YE}}
${S} .sf-legend{left:842px;top:144px;width:350px;padding:18px 20px 16px;background:rgba(23,25,29,.96);border-left:4px solid ${YE};border-radius:2px}
${S} .sf-legend>strong{display:block;margin-bottom:10px;font:700 24px/1.4 "K2D",sans-serif;color:${INK}}
${S} .sf-leg{display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:center;height:35px;font:400 17px/1.3 "K2D",sans-serif;color:${INK}}
${S} .sf-leg i{display:block;width:20px;height:20px;border:1px solid rgba(244,241,230,.35)}
${S} .sf-leg b{font:700 18px/1.3 "Big Shoulders Display",sans-serif;color:${YE}}
${S} .sf-leg.total{border-top:1px solid rgba(244,241,230,.24);margin-top:7px;padding-top:4px;height:40px}
${S} .sf-legend p{margin-top:12px;font-size:17px}
${S} .sf-c1{background:${YE}}${S} .sf-c2{background:${RE}}${S} .sf-c3{background:${INK}}
${S} .sf-c4{background:repeating-linear-gradient(45deg,${YE} 0 5px,${PAN} 5px 10px)}
${S} .sf-c5{background:repeating-linear-gradient(45deg,${RE} 0 5px,${PAN} 5px 10px)}
${S} .sf-c6{background:repeating-linear-gradient(45deg,${INK} 0 5px,${PAN} 5px 10px)}

/* 6 — world clocks */
${S} .s6 .sf-head{left:86px;top:130px;width:690px}
${S} .s6 .sf-head h2{font-size:48px;white-space:nowrap}
${S} .sf-ref{right:88px;top:145px;width:430px;text-align:right;font:600 18px/1.45 "K2D",sans-serif;color:${INK}}
${S} .sf-ref b{color:${YE}}
${S} .sf-clocks{left:82px;top:208px;width:1116px;display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
${S} .sf-clock-btn{position:relative;height:236px;padding:6px 4px 4px;border:0;border-radius:4px;background:transparent;color:${INK};font-family:"K2D",sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center}
${S} .sf-clock-btn .sf-dial{display:block;width:142px;height:142px;flex:none}
${S} .sf-city{display:block;margin-top:4px;font:700 18px/1.4 "K2D",sans-serif;color:${INK}}
${S} .sf-digital{display:block;font:700 19px/1.35 "Big Shoulders Display",sans-serif;color:#c9c4b5;letter-spacing:.06em}
${S} .sf-clock-btn[aria-pressed=true]{background:rgba(255,194,26,.08)}
${S} .sf-clock-btn[aria-pressed=true] .sf-city,${S} .sf-clock-btn[aria-pressed=true] .sf-digital{color:${YE}}
${S} .sf-clock-btn:hover .sf-city{color:${YE}}
${S} .s6 .sf-note{left:88px;top:466px;width:690px;font-size:17px}

/* 7 — boarding pass */
${S} .sf-pass{left:190px;top:154px;width:900px;height:390px;color:${PAN};font-family:"K2D",sans-serif}
${S} .sf-pass-main{position:absolute;left:28px;top:20px;width:556px;height:350px;border-right:0}
${S} .sf-pass h2{font-size:50px;color:${PAN};line-height:1.34}
${S} .s7 .sf-pass h2{white-space:nowrap}
${S} .s7 .sf-pass h2 .sf-cell{height:1.44em;color:${INK}}
${S} .sf-route{margin-top:10px;font:700 22px/1.4 "K2D",sans-serif;color:${PAN}}
${S} .sf-route i{display:inline-block;margin:0 9px;font-style:normal;color:${RE};font-family:"Big Shoulders Display",sans-serif}
${S} .sf-times{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:19px;border-top:2px solid rgba(23,25,29,.25);border-bottom:1px solid rgba(23,25,29,.18);padding:12px 0}
${S} .sf-times b{display:block;font:800 45px/1.08 "Big Shoulders Display",sans-serif;color:${PAN}}
${S} .sf-times span{display:block;font:600 16px/1.4 "K2D",sans-serif;color:#3b3d40}
${S} .sf-pass-note{margin-top:20px;font:600 17px/1.55 "K2D",sans-serif;color:${PAN}}
${S} .sf-stub{position:absolute;left:648px;top:20px;width:224px;height:350px;padding-left:8px}
${S} .sf-stub>span{display:block;font:600 15px/1.4 "K2D",sans-serif;color:#4a4b4d}
${S} .sf-stub .sf-gatebig{display:block;font:800 88px/1.02 "Big Shoulders Display",sans-serif;color:${PAN};margin:4px 0 12px}
${S} .sf-stub .sf-pair{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(23,25,29,.2);padding:8px 0}
${S} .sf-stub .sf-pair b{font:800 31px/1.05 "Big Shoulders Display",sans-serif;color:${PAN}}
${S} .sf-stub .sf-price{font:800 38px/1.05 "Big Shoulders Display",sans-serif;color:${RE};letter-spacing:-.02em}
${S} .sf-stub .sf-price small{font:700 15px/1.2 "K2D",sans-serif;color:${PAN};margin-left:4px}
${S} .s7 .sf-pass-foot{left:218px;top:570px;width:860px;font-size:17px;color:#d5d0c1}
${S} .s7 .sf-pass-foot b{color:${YE}}

/* 8 — one tiny board */
${S} .s8 .sf-last{left:404px;top:286px;width:472px;text-align:center}
${S} .s8 .sf-last h2{font-size:46px;line-height:1.34;color:${INK};white-space:nowrap}

@media(max-width:720px){
  ${S} .slide{display:grid;grid-template-columns:1fr;padding:0;background:${BG}}
  ${S} .sf-scene{position:relative;order:1;width:100%;height:auto;aspect-ratio:16/9;padding:0}
  html${S}${S}${S} .header{order:0;position:relative;inset:auto;margin:0;max-width:none;width:auto;padding:12px 22px;border-left:5px solid ${YE};background:${PAN}}
  ${S} .content{order:2;position:relative;inset:auto;height:auto;display:flex;flex-direction:column;gap:0}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;left:auto!important;right:auto!important;top:auto!important;margin:0;padding:18px 22px}
  html${S}${S}${S} .footer{order:3;position:relative;inset:auto;width:auto;height:auto;min-height:58px;padding:12px 22px;background:${YE};color:${PAN};justify-content:space-between}
  ${S} h1{font-size:48px}${S} h2{font-size:34px}
  ${S} .sf-cell{min-width:.64em}
  ${S} .s1 .sf-cover h1{font-size:48px!important}
  ${S} .s1 .sf-cover h1 .sf-cell{min-width:.6em;height:1.12em;padding:0 .045em;margin:.015em 1.5px}
  ${S} .s1 .sf-side,${S} .s2 .sf-sub,${S} .s3 .sf-weather-say,${S} .s6 .sf-ref{text-align:left}
  ${S} .s1 .sf-side{border-right:0;border-left:3px solid ${YE};padding-right:0;padding-left:16px}
  ${S} .s1 .sf-side b{font-size:68px}
  ${S} .sf-table{overflow:visible}
  ${S} .sf-row{grid-template-columns:1.2fr .9fr .55fr .95fr 1.05fr;min-height:52px}
  ${S} .sf-row span{padding:0 4px;font-size:14px}
  ${S} .sf-row:first-child span{font-size:12px}
  ${S} .s3 .sf-board{width:auto!important;height:auto!important}
  ${S} .s3 .sf-board>*{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;margin:0;padding:14px 0}
  ${S} .sf-readout{display:grid;grid-template-columns:1fr 1fr;height:auto!important;width:auto!important}
  ${S} .sf-gauge{padding:14px 12px;border-left:0;border-top:1px solid rgba(244,241,230,.16)}
  ${S} .sf-gauge b{font-size:54px}${S} .sf-gauge.sf-w b{font-size:48px}
  ${S} .sf-choices{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  ${S} .sf-btn{height:60px}
  ${S} .sf-clocknum{font-size:70px;white-space:normal}
  ${S} .sf-clocknum .sf-cell{min-width:.55em}
  ${S} .sf-clocknum small{font-size:24px}
  ${S} .sf-facts{display:grid;gap:12px}
  ${S} .sf-fact{height:auto;min-height:112px}
  ${S} .sf-legend{width:auto}
  ${S} .sf-clocks{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
  ${S} .sf-clock-btn{height:220px}
  ${S} .sf-pass{height:auto;padding:0;background:${INK};border-radius:4px;box-shadow:0 8px 0 rgba(23,25,29,.35)}
  ${S} .sf-pass-main,${S} .sf-stub{position:relative;left:auto;top:auto;width:auto;height:auto;padding:18px 16px}
  ${S} .sf-pass-main{border-bottom:2px dashed ${PAN}}
  ${S} .sf-pass h2{font-size:36px}
  ${S} .sf-times b{font-size:36px}
  ${S} .sf-stub .sf-gatebig{font-size:64px}
  ${S} .s8 .sf-last h2{white-space:normal}
}
`),
  slides: [
    s(1, "ออกเดินทางคืนนี้", `
      <div class="sf-cover" data-animate><h1>${gh("ออกเดินทาง","sf-line")}${gh("จากปลายฟ้า","sf-line")}${gh("ก่อนฟ้าสาง","sf-line")}${gh("เปลี่ยนสี","sf-line")}</h1></div>
      <div class="sf-side" data-animate><span class="sf-tag">DEPARTURES · 06</span><b class="sf-num">06</b><p>เที่ยวบินในคืนนี้<br>เริ่มจากบอร์ดนี้</p></div>`),
    s(2, "เที่ยวบินเย็นนี้", `
      <div class="sf-head"><h2 data-animate>${gh("เที่ยวบินเย็นนี้","sf-line")}</h2></div>
      <p class="sf-sub" data-animate>สถานีปลายฟ้า · วันเดินทางตัวอย่าง</p>
      <div class="sf-table" data-animate>
        <div class="sf-row sf-th"><span>ปลายทาง</span><span>ออก</span><span>ประตู</span><span>ราคา/คน</span><span>สถานะ</span></div>
        <div class="sf-row"><span>เกาะแก้ว</span><span>17:40</span><span>G2</span><span>2,480 บาท</span><span class="sf-state sf-on">ตรงเวลา</span></div>
        <div class="sf-row"><span>หมู่บ้านคลื่น</span><span>18:15</span><span>G5</span><span>1,960 บาท</span><span class="sf-state sf-boarding">ขึ้นเครื่อง</span></div>
        <div class="sf-row"><span>ทุ่งไผ่</span><span>18:50</span><span>G1</span><span>2,240 บาท</span><span class="sf-state sf-late">เลื่อน 30 นาที</span></div>
        <div class="sf-row"><span>ปากอ่าว</span><span>19:35</span><span>G4</span><span>2,760 บาท</span><span class="sf-state sf-on">ตรงเวลา</span></div>
        <div class="sf-row"><span>เนินเมฆ</span><span>20:10</span><span>G3</span><span>2,180 บาท</span><span class="sf-state sf-late">เลื่อน 20 นาที</span></div>
        <div class="sf-row"><span>ดาวเหนือ</span><span>21:05</span><span>G6</span><span>3,120 บาท</span><span class="sf-state sf-on">ตรงเวลา</span></div>
      </div>
      <p class="sf-note" data-animate>สีเหลืองคือตรงเวลา สีแดงคือเวลาเปลี่ยน ส่วนสีขาวคือกำลังขึ้นเครื่อง</p>`),
    s(3, "เลือกประตู", `
      <div class="sf-board" id="sfBoard3">
        <div class="sf-head"><h2 id="sfTitle" data-animate>${gh("ประตูนี้พาไปไหน")}</h2></div>
        <p class="sf-weather-say" id="sfSay">คืนนี้ผ่านเกาะแก้ว อากาศ 26°C ฝนปรอย</p>
        <div class="sf-readout">
          <div class="sf-gauge"><span>ออกเดินทาง</span><b id="sfTime">${ci("17:40",2)}</b><em id="sfDay">วันนี้</em></div>
          <div class="sf-gauge"><span>ประตู</span><b id="sfGate">${ci("G2",5)}</b><em id="sfWalk">เดิน 4 นาที</em></div>
          <div class="sf-gauge"><span>ราคาต่อคน</span><b id="sfPrice">${ci("2,480",8)}</b><em>บาท</em></div>
          <div class="sf-gauge sf-w"><span>อากาศปลายทาง</span><b id="sfTemp">${ci("26°C",11)}</b><em id="sfMood">ฝนปรอย</em></div>
        </div>
      </div>
      <div class="sf-choices" id="sfDest" data-animate>
        <button class="sf-btn" aria-label="เลือกเกาะแก้ว"><b>เกาะแก้ว</b>17:40</button>
        <button class="sf-btn" aria-label="เลือกหมู่บ้านคลื่น"><b>หมู่บ้านคลื่น</b>18:15</button>
        <button class="sf-btn" aria-label="เลือกทุ่งไผ่"><b>ทุ่งไผ่</b>18:50</button>
        <button class="sf-btn" aria-label="เลือกปากอ่าว"><b>ปากอ่าว</b>19:35</button>
        <button class="sf-btn" aria-label="เลือกเนินเมฆ"><b>เนินเมฆ</b>20:10</button>
        <button class="sf-btn" aria-label="เลือกดาวเหนือ"><b>ดาวเหนือ</b>21:05</button>
      </div>`),
    s(4, "ก่อนประตูปิด", `
      <div class="sf-title"><h2 data-animate>${gh("ประตูปิด","sf-line")}${gh("ในอีก","sf-line")}</h2></div>
      <div class="sf-clocknum" data-animate>${ci("02:14",2)}<small>นาที</small></div>
      <p class="sf-clockcap" id="sfCountSay" data-animate>นาฬิกาของประตู G2 เดินไปแล้ว</p>
      <div class="sf-progress" data-animate aria-hidden="true"><i></i></div>
      <p class="sf-gate" data-animate>17:10 ปิดประตู · เที่ยวบิน 1740</p>
      <div class="sf-facts" data-animate>
        <div class="sf-fact"><b class="sf-num">4 นาที</b><span>เดินจากจุดตรวจถึงประตู G2</span></div>
        <div class="sf-fact"><b class="sf-num">2 จุด</b><span>เติมน้ำก่อนเข้ามาที่ห้องรอ</span></div>
        <div class="sf-fact"><b class="sf-num">46 ที่</b><span>ที่นั่งพักภายในห้องรอ</span></div>
      </div>`),
    s(5, "กระเป๋าและผู้โดยสาร", `
      <div class="sf-title"><h2 data-animate>${gh("กระเป๋าบอกจำนวนคน","sf-line")}</h2></div>
      <p class="sf-total" data-animate>6 ใบ · รวม 100%</p>
      <div class="sf-legend" data-animate>
        <strong>ผู้โดยสารคืนนี้</strong>
        <div class="sf-leg"><i class="sf-c1"></i><span>ครอบครัว</span><b>24%</b></div>
        <div class="sf-leg"><i class="sf-c2"></i><span>คู่เดินทาง</span><b>20%</b></div>
        <div class="sf-leg"><i class="sf-c3"></i><span>เดินคนเดียว</span><b>17%</b></div>
        <div class="sf-leg"><i class="sf-c4"></i><span>กลุ่มเพื่อน</span><b>15%</b></div>
        <div class="sf-leg"><i class="sf-c5"></i><span>ผู้สูงวัย</span><b>13%</b></div>
        <div class="sf-leg"><i class="sf-c6"></i><span>ทีมทำงาน</span><b>11%</b></div>
        <div class="sf-leg total"><i></i><span>รวม</span><b>100%</b></div>
        <p>พื้นที่กระเป๋าแต่ละใบแทนส่วนแบ่งผู้โดยสารจากทั้งหมด</p>
      </div>`),
    s(6, "ห้านาฬิกา", `
      <div class="sf-head"><h2 data-animate>${gh("ห้าเมือง หนึ่งเวลา","sf-line")}</h2></div>
      <p class="sf-ref" id="sfRef" data-animate><b>อ้างอิง กรุงเทพฯ · 18:20 น.</b><br>เวลาท้องถิ่นในเดือนธันวาคม</p>
      <div class="sf-clocks" id="sfClockBtns" data-animate>
        <button class="sf-clock-btn" aria-label="ตั้งนาฬิกาอ้างอิงเป็นกรุงเทพฯ"><span class="sf-dial" aria-hidden="true"></span><b class="sf-city">กรุงเทพฯ</b><span class="sf-digital">18:20</span></button>
        <button class="sf-clock-btn" aria-label="ตั้งนาฬิกาอ้างอิงเป็นโตเกียว"><span class="sf-dial" aria-hidden="true"></span><b class="sf-city">โตเกียว</b><span class="sf-digital">20:20</span></button>
        <button class="sf-clock-btn" aria-label="ตั้งนาฬิกาอ้างอิงเป็นลอนดอน"><span class="sf-dial" aria-hidden="true"></span><b class="sf-city">ลอนดอน</b><span class="sf-digital">11:20</span></button>
        <button class="sf-clock-btn" aria-label="ตั้งนาฬิกาอ้างอิงเป็นนิวยอร์ก"><span class="sf-dial" aria-hidden="true"></span><b class="sf-city">นิวยอร์ก</b><span class="sf-digital">06:20</span></button>
        <button class="sf-clock-btn" aria-label="ตั้งนาฬิกาอ้างอิงเป็นมุมไบ"><span class="sf-dial" aria-hidden="true"></span><b class="sf-city">มุมไบ</b><span class="sf-digital">16:50</span></button>
      </div>
      <p class="sf-note" data-animate>เมืองอ้างอิงเริ่มที่ 18:20 น. ส่วนเมืองอื่นเลื่อนตามเวลาเขตของตน</p>`),
    s(7, "แผนเดินทาง", `
      <div class="sf-pass" data-animate>
        <div class="sf-pass-main">
          <h2 data-animate>${gh("แผนเดินทางคืนนี้","sf-line")}</h2>
          <p class="sf-route">ปลายฟ้า<i>→</i>เกาะแก้ว</p>
          <div class="sf-times">
            <div><b class="sf-num">17:10</b><span>ประตูปิด</span></div>
            <div><b class="sf-num">18:15</b><span>เริ่มขึ้นเครื่อง</span></div>
            <div><b class="sf-num">20:05</b><span>ถึงปลายทาง</span></div>
          </div>
          <p class="sf-pass-note">ประตู G2 · ห้องรอช่อง 4<br>ราคาต่อคน 2,480 บาท</p>
        </div>
        <div class="sf-stub">
          <span>ประตู</span><b class="sf-gatebig sf-num">G2</b>
          <div class="sf-pair"><span>ที่นั่ง</span><b class="sf-num">12A</b></div>
          <div class="sf-pair"><span>เที่ยวบิน</span><b class="sf-num">1740</b></div>
          <div class="sf-pair"><span>ราคา</span><b class="sf-price">2,480<small>บาท</small></b></div>
        </div>
      </div>
      <p class="sf-pass-foot" data-animate><b>พร้อมขึ้นเครื่อง 18:15</b> · กระเป๋าใบใหญ่ 7 กิโลกรัม · ทางเข้าห้องรออยู่ตรงประตู G2</p>`),
    s(8, "ปลายทาง", `
      <div class="sf-last"><h2 data-animate>${gh("เที่ยวบินไปต่อ","sf-line")}</h2></div>`),
  ].join("\n"),
  script: packScript(minJs(liveJs + String.raw`
{
  const $=i=>document.getElementById(i);
  const SF={dest:0,clock:0,clockOffs:[420,540,0,-300,330],turnAt:-9999};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const rr=(c,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const rnd=live.rand(47);
  const motes=Array.from({length:58},()=>[rnd(),rnd(),1+rnd()*2.4,.5+rnd()*1.8,rnd()*7]);
  const scratches=Array.from({length:52},()=>[rnd(),rnd(),18+rnd()*120,.05+rnd()*.12]);
  const boards={1:{x:92,y:100,w:1096,h:524,rods:[250,1010]},2:{x:46,y:116,w:1188,h:512,rods:[230,1050]},3:{x:68,y:112,w:1144,h:488,rods:[240,1040]},4:{x:90,y:102,w:410,h:532,rods:[188,402]},5:{x:56,y:114,w:748,h:516,rods:[198,662]},6:{x:52,y:118,w:1176,h:486,rods:[210,1070]},7:{x:170,y:116,w:940,h:516,rods:[270,1010]},8:{x:390,y:248,w:500,h:150,rods:[510,770]}};
  const dest=[
    {n:"เกาะแก้ว",t:"17:40",g:"G2",p:"2,480",temp:"26°C",mood:"ฝนปรอย",say:"คืนนี้ผ่านเกาะแก้ว อากาศ 26°C ฝนปรอย",walk:"เดิน 4 นาที",day:"วันนี้"},
    {n:"หมู่บ้านคลื่น",t:"18:15",g:"G5",p:"1,960",temp:"28°C",mood:"ลมทะเล",say:"คืนนี้ผ่านหมู่บ้านคลื่น อากาศ 28°C ลมทะเล",walk:"เดิน 6 นาที",day:"วันนี้"},
    {n:"ทุ่งไผ่",t:"18:50",g:"G1",p:"2,240",temp:"23°C",mood:"หมอกบาง",say:"คืนนี้ผ่านทุ่งไผ่ อากาศ 23°C หมอกบาง",walk:"เดิน 3 นาที",day:"วันนี้"},
    {n:"ปากอ่าว",t:"19:35",g:"G4",p:"2,760",temp:"27°C",mood:"ฟ้าโปร่ง",say:"คืนนี้ผ่านปากอ่าว อากาศ 27°C ฟ้าโปร่ง",walk:"เดิน 5 นาที",day:"วันนี้"},
    {n:"เนินเมฆ",t:"20:10",g:"G3",p:"2,180",temp:"19°C",mood:"ลมเย็น",say:"คืนนี้ผ่านเนินเมฆ อากาศ 19°C ลมเย็น",walk:"เดิน 7 นาที",day:"วันนี้"},
    {n:"ดาวเหนือ",t:"21:05",g:"G6",p:"3,120",temp:"14°C",mood:"อากาศใส",say:"คืนนี้ผ่านดาวเหนือ อากาศ 14°C อากาศใส",walk:"เดิน 8 นาที",day:"วันนี้"},
  ];

  function hall(c,t,n){
    const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,"#1d2025");g.addColorStop(.52,"#121417");g.addColorStop(1,"#0b0c0e");c.fillStyle=g;c.fillRect(0,0,1280,720);
    /* ceiling ribs and hanging rails: far layer */
    c.lineCap="round";
    for(let i=0;i<16;i++){const x=28+i*84;c.strokeStyle="rgba(244,241,230,"+(i%3?.045:.075)+")";c.lineWidth=i%4?2:4;c.beginPath();c.moveTo(x,0);c.lineTo(x+(x-640)*.06,112);c.stroke()}
    c.strokeStyle="rgba(244,241,230,.11)";c.lineWidth=3;for(const y of [28,58,92]){c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke()}
    for(let i=0;i<12;i++){const x=40+i*108;c.fillStyle="#32353b";c.fillRect(x,24,52,9);c.fillStyle="rgba(255,194,26,.22)";c.fillRect(x+9,28,34,2)}
    /* side columns and recessed bays: middle layer */
    for(const x of [0,1198]){const bg=c.createLinearGradient(x,0,x+82,0);bg.addColorStop(0,"#0a0b0d");bg.addColorStop(.46,"#24272d");bg.addColorStop(1,"#0c0d10");c.fillStyle=bg;c.fillRect(x,0,82,660);for(let y=92;y<640;y+=118){c.strokeStyle="rgba(244,241,230,.08)";c.lineWidth=2;c.beginPath();c.moveTo(x+8,y);c.lineTo(x+74,y);c.stroke()}}
    /* warm cone from the left service lamp */
    const cg=c.createLinearGradient(180,0,360,640);cg.addColorStop(0,"rgba(255,194,26,.18)");cg.addColorStop(.62,"rgba(255,194,26,.045)");cg.addColorStop(1,"rgba(255,194,26,0)");c.fillStyle=cg;c.beginPath();c.moveTo(140,0);c.lineTo(300,0);c.lineTo(680,660);c.lineTo(50,660);c.closePath();c.fill();
    c.fillStyle="rgba(244,241,230,.055)";c.beginPath();c.moveTo(900,0);c.lineTo(1000,0);c.lineTo(1260,660);c.lineTo(790,660);c.closePath();c.fill();
    /* floor in perspective */
    const fg=c.createLinearGradient(0,540,0,720);fg.addColorStop(0,"#1d1f22");fg.addColorStop(.45,"#131518");fg.addColorStop(1,"#090a0c");c.fillStyle=fg;c.fillRect(0,540,1280,180);
    for(let i=-8;i<=8;i++){c.strokeStyle="rgba(244,241,230,.055)";c.lineWidth=1.2;c.beginPath();c.moveTo(640,535);c.lineTo(640+i*150,720);c.stroke()}
    for(const y of [558,585,620,666,716]){c.strokeStyle="rgba(244,241,230,.055)";c.lineWidth=1.2;c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke()}
    /* moving reflection bands; these keep the hall alive after the entrance */
    c.save();c.globalCompositeOperation="lighter";
    for(let k=0;k<4;k++){const x=(t*(24+k*11)+k*370)%1760-260;const rg=c.createLinearGradient(x-140,0,x+160,0);rg.addColorStop(0,"rgba(255,194,26,0)");rg.addColorStop(.5,"rgba(255,194,26,"+(.028+k*.008)+")");rg.addColorStop(1,"rgba(255,194,26,0)");c.fillStyle=rg;c.beginPath();c.moveTo(x-100,540);c.lineTo(x+190,540);c.lineTo(x+280,660);c.lineTo(x-190,660);c.closePath();c.fill()}
    c.restore();
    /* air and distance: small irregular dust, drawn in perspective */
    for(const [x,y,r,a,p] of motes){const dx=Math.sin(t*.42+p)*9,dy=Math.cos(t*.31+p)*5;c.globalAlpha=a*(.45+.25*Math.sin(t*1.1+p));c.fillStyle=Math.sin(p)>.84?"#ffc21a":"#f4f1e6";c.beginPath();c.arc(x*1280+dx,74+y*530+dy,r,0,7);c.fill()}c.globalAlpha=1;
  }

  function hanger(c,b,t){
    for(const rx of b.rods){
      const rg=c.createLinearGradient(rx-12,0,rx+12,0);rg.addColorStop(0,"#0b0c0e");rg.addColorStop(.5,"#464950");rg.addColorStop(1,"#0b0c0e");
      c.fillStyle=rg;c.fillRect(rx-10,0,20,b.y+4);
      c.fillStyle="#2a2d33";rr(c,rx-24,18,48,16,3);c.fill();
      c.fillStyle="rgba(244,241,230,.24)";c.fillRect(rx-18,22,36,2);
      c.fillStyle="#30343a";rr(c,rx-20,b.y-12,40,28,4);c.fill();
      for(const yy of [b.y-4,b.y+7]){c.fillStyle="#0e0f11";c.beginPath();c.arc(rx,yy,3.5,0,7);c.fill();c.fillStyle="rgba(244,241,230,.35)";c.beginPath();c.arc(rx-1,yy-1,1.2,0,7);c.fill()}
    }
  }

  function drawBoard(c,b,t,o={}){
    hanger(c,b,t);
    /* cast shadow onto the wall and below */
    const sh=c.createLinearGradient(0,b.y+b.h,0,b.y+b.h+54);sh.addColorStop(0,"rgba(0,0,0,.58)");sh.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=sh;rr(c,b.x-16,b.y+b.h+8,b.w+32,48,14);c.fill();
    rr(c,b.x-14,b.y-12,b.w+28,b.h+24,14);c.fillStyle="#090a0c";c.fill();
    const mg=c.createLinearGradient(0,b.y,0,b.y+b.h);mg.addColorStop(0,"#3a3d44");mg.addColorStop(.05,"#22252b");mg.addColorStop(.5,"#15171b");mg.addColorStop(.96,"#282b31");mg.addColorStop(1,"#0c0d0f");rr(c,b.x-7,b.y-6,b.w+14,b.h+12,10);c.fillStyle=mg;c.fill();
    rr(c,b.x+2,b.y+1,b.w-4,b.h-2,7);c.fillStyle="#101215";c.fill();
    const top=c.createLinearGradient(0,b.y,0,b.y+30);top.addColorStop(0,"rgba(244,241,230,.16)");top.addColorStop(1,"rgba(0,0,0,.3)");c.fillStyle=top;c.fillRect(b.x+8,b.y+4,b.w-16,24);
    /* board lamps and their tiny grilles */
    const lamps=Math.max(5,Math.floor(b.w/92));
    for(let i=0;i<lamps;i++){const x=b.x+20+i*((b.w-40)/Math.max(1,lamps-1)),y=b.y+11,on=(i+Math.floor(t*1.4))%5===0;c.fillStyle=on?"rgba(255,194,26,.9)":"rgba(244,241,230,.24)";c.beginPath();c.arc(x,y,2.4,0,7);c.fill();c.fillStyle="rgba(0,0,0,.35)";c.fillRect(x-3,y+5,6,2)}
    /* inset glass / board bed and hatch seams */
    const ix=b.x+22,iy=b.y+34,iw=b.w-44,ih=b.h-52;
    rr(c,ix,iy,iw,ih,5);c.fillStyle=o.bed||"#0e1012";c.fill();
    c.strokeStyle="rgba(244,241,230,.11)";c.lineWidth=1;c.stroke();
    const seam=o.seams??5;for(let i=1;i<seam;i++){const y=iy+ih*i/seam;c.strokeStyle="rgba(244,241,230,.05)";c.beginPath();c.moveTo(ix+6,y);c.lineTo(ix+iw-6,y);c.stroke()}
    /* powder-coat scuffs and rivets: edges read as built metal, not a flat rectangle */
    c.save();rr(c,b.x-5,b.y-4,b.w+10,b.h+8,8);c.clip();for(const [sx,sy,sw,a] of scratches){c.strokeStyle="rgba(244,241,230,"+a+")";c.lineWidth=.7;c.beginPath();c.moveTo(b.x+sx*b.w,b.y+sy*b.h);c.lineTo(b.x+sx*b.w+sw,b.y+sy*b.h+1.1);c.stroke()}c.restore();
    const stepX=Math.max(58,b.w/16),stepY=Math.max(52,b.h/7);for(let x=b.x+18;x<=b.x+b.w-14;x+=stepX){for(const y of [b.y+17,b.y+b.h-17]){c.fillStyle="#090a0c";c.beginPath();c.arc(x,y,3.3,0,7);c.fill();c.fillStyle="rgba(244,241,230,.22)";c.beginPath();c.arc(x-1,y-1,1.1,0,7);c.fill()}}for(let y=b.y+28;y<=b.y+b.h-24;y+=stepY){for(const x of [b.x+12,b.x+b.w-12]){c.fillStyle="#090a0c";c.beginPath();c.arc(x,y,3,0,7);c.fill();c.fillStyle="rgba(244,241,230,.2)";c.beginPath();c.arc(x-1,y-1,1,0,7);c.fill()}}
    c.fillStyle="rgba(255,194,26,.62)";c.fillRect(b.x+18,b.y+b.h-7,Math.min(150,b.w*.3),2);
    c.fillStyle="rgba(244,241,230,.14)";c.fillRect(b.x+b.w-118,b.y+b.h-7,94,2);
    return {x:ix,y:iy,w:iw,h:ih};
  }

  function baseStrip(c,t){
    const g=c.createLinearGradient(0,660,0,720);g.addColorStop(0,"#ffc21a");g.addColorStop(1,"#d99e08");c.fillStyle=g;c.fillRect(0,660,1280,60);
    c.fillStyle="rgba(23,25,29,.22)";c.fillRect(0,660,1280,3);
    for(let i=0;i<48;i++){const x=i*30;c.strokeStyle="rgba(23,25,29,.16)";c.lineWidth=2;c.beginPath();c.moveTo(x,669);c.lineTo(x+(i%2?13:-9),697-(i%4)*3);c.stroke()}
    const ink="#17191d";
    c.strokeStyle=ink;c.fillStyle=ink;c.lineWidth=3.2;c.lineCap="round";c.lineJoin="round";
    const px=[526,594,662,730,798];
    /* plane */
    c.beginPath();c.moveTo(px[0]-15,701);c.lineTo(px[0]+14,686);c.lineTo(px[0]+7,704);c.lineTo(px[0]-2,698);c.lineTo(px[0]-8,708);c.closePath();c.fill();
    /* right arrow */
    c.beginPath();c.moveTo(px[1]-15,698);c.lineTo(px[1]+12,698);c.moveTo(px[1]+3,689);c.lineTo(px[1]+13,698);c.lineTo(px[1]+3,707);c.stroke();
    /* gate */
    c.beginPath();c.moveTo(px[2]-14,706);c.lineTo(px[2]-14,686);c.lineTo(px[2]+13,686);c.moveTo(px[2]+5,681);c.lineTo(px[2]+13,686);c.lineTo(px[2]+5,691);c.stroke();c.beginPath();c.moveTo(px[2]-12,707);c.lineTo(px[2]+12,707);c.stroke();
    /* suitcase */
    rr(c,px[3]-14,687,28,20,4);c.stroke();c.beginPath();c.moveTo(px[3]-5,687);c.lineTo(px[3]-5,681);c.lineTo(px[3]+5,681);c.lineTo(px[3]+5,687);c.stroke();
    /* clock */
    c.beginPath();c.arc(px[4],697,12,0,7);c.stroke();c.beginPath();c.moveTo(px[4],697);c.lineTo(px[4],689);c.moveTo(px[4],697);c.lineTo(px[4]+7,701);c.stroke();
    for(let i=0;i<20;i++){const x=80+i*18;c.fillStyle="rgba(23,25,29,.17)";c.fillRect(x,707,8,2)}
    for(let i=0;i<16;i++){const x=880+i*17;c.fillStyle="rgba(23,25,29,.15)";c.fillRect(x,674,9,2)}
  }

  function suitcase(c,x,y,w,h,kind,share,rot){
    c.save();c.translate(x,y);c.rotate(rot);
    const body=kind===1?"#ffc21a":kind===2?"#e2483d":kind===3?"#f4f1e6":kind===4?"#ffc21a":kind===5?"#e2483d":"#f4f1e6";
    c.fillStyle="rgba(0,0,0,.28)";rr(c,-w/2+5,-h/2+7,w,h,9);c.fill();
    c.fillStyle=body;rr(c,-w/2,-h/2,w,h,9);c.fill();
    c.strokeStyle="rgba(23,25,29,.48)";c.lineWidth=2;c.stroke();
    c.strokeStyle=kind===3||kind===6?"rgba(23,25,29,.35)":"rgba(23,25,29,.55)";c.lineWidth=3;
    for(let i=1;i<4;i++){const xx=-w/2+w*i/4;c.beginPath();c.moveTo(xx,-h/2+7);c.lineTo(xx,h/2-7);c.stroke()}
    c.fillStyle="rgba(244,241,230,.34)";c.fillRect(-w/2+5,-h/2+5,w-10,3);
    c.strokeStyle=kind===2||kind===5?"#f4f1e6":"#17191d";c.lineWidth=4;c.beginPath();c.arc(0,-h/2-4,w*.24,Math.PI,0);c.stroke();
    c.fillStyle="#17191d";for(const wx of [-w*.31,w*.31]){c.beginPath();c.arc(wx,h/2+5,4.2,0,7);c.fill()}
    c.fillStyle="#f4f1e6";rr(c,-w*.22,-h*.14,w*.44,Math.max(20,h*.34),3);c.fill();
    c.fillStyle="#17191d";c.font='700 '+Math.max(13,Math.min(21,h*.18))+'px K2D, sans-serif';c.textAlign="center";c.textBaseline="middle";c.fillText(share+"%",0,1);
    c.fillStyle="#e2483d";rr(c,w*.22,-h*.38,Math.max(13,w*.25),Math.max(20,h*.23),2);c.fill();
    c.strokeStyle="#17191d";c.lineWidth=2;c.beginPath();c.moveTo(w*.31,-h*.3);c.lineTo(w*.31,-h*.1);c.stroke();
    c.restore();
  }

  function clockFace(c,cx,cy,r,hour,minute,selected,idx,t){
    c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.arc(cx+3,cy+5,r+7,0,7);c.fill();
    c.fillStyle=selected?"#22252b":"#17191d";c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
    c.strokeStyle=selected?"#ffc21a":"rgba(244,241,230,.46)";c.lineWidth=selected?5:3;c.beginPath();c.arc(cx,cy,r-3,0,7);c.stroke();
    c.strokeStyle="rgba(244,241,230,.18)";c.lineWidth=1;c.beginPath();c.arc(cx,cy,r-13,0,7);c.stroke();
    for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2,big=i%3===0;const r1=r-(big?22:16),r2=r-8;c.strokeStyle=big?"#f4f1e6":"rgba(244,241,230,.48)";c.lineWidth=big?3:1.6;c.beginPath();c.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);c.stroke()}
    const ha=((hour%12)+minute/60)*Math.PI/6-Math.PI/2,ma=(minute/60)*Math.PI*2-Math.PI/2,sa=((t*8+idx*37)%60)/60*Math.PI*2-Math.PI/2;
    c.strokeStyle="#f4f1e6";c.lineWidth=6;c.lineCap="round";c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ha)*r*.46,cy+Math.sin(ha)*r*.46);c.stroke();
    c.strokeStyle=selected?"#ffc21a":"#f4f1e6";c.lineWidth=3.5;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ma)*r*.7,cy+Math.sin(ma)*r*.7);c.stroke();
    c.strokeStyle="#e2483d";c.lineWidth=1.6;c.beginPath();c.moveTo(cx-Math.cos(sa)*r*.16,cy-Math.sin(sa)*r*.16);c.lineTo(cx+Math.cos(sa)*r*.78,cy+Math.sin(sa)*r*.78);c.stroke();
    c.fillStyle=selected?"#ffc21a":"#f4f1e6";c.beginPath();c.arc(cx,cy,5.5,0,7);c.fill();
  }

  const scenes={
    1(c,t){
      const b=boards[1],p=drawBoard(c,b,t,{seams:4});
      /* four letter bays, aligned with the four DOM lines */
      for(let r=0;r<4;r++){const y=p.y+8+r*112;rr(c,p.x+12,y,p.w*.62,101,4);c.fillStyle="rgba(23,25,29,.94)";c.fill();c.strokeStyle="rgba(244,241,230,.08)";c.lineWidth=1;c.stroke();c.fillStyle="rgba(255,194,26,.7)";c.fillRect(p.x+18,y+50,4,2)}
      /* three compact labelled services sit below the DOM cover block; no empty rails */
      const sx=p.x+p.w*.67,sy=p.y+16,list=[["17:40","เกาะแก้ว","G2"],["18:15","หมู่บ้านคลื่น","G5"],["18:50","ทุ่งไผ่","G1"]];
      c.fillStyle="rgba(14,15,17,.86)";rr(c,sx,sy,p.w*.29,p.h-32,4);c.fill();
      list.forEach((d,i)=>{const yy=sy+292+i*44,hot=i===Math.floor((t*.7)%3);c.fillStyle=hot?"rgba(255,194,26,.14)":"rgba(244,241,230,.035)";rr(c,sx+10,yy,p.w*.29-20,36,3);c.fill();c.fillStyle=hot?"#ffc21a":"rgba(244,241,230,.42)";c.beginPath();c.arc(sx+23,yy+18,3,0,7);c.fill();c.font='800 22px "Big Shoulders Display",sans-serif';c.fillStyle=hot?"#ffc21a":"#f4f1e6";c.textAlign="left";c.textBaseline="middle";c.fillText(d[0],sx+34,yy+18);c.font='600 16px "K2D",sans-serif';c.fillStyle="rgba(244,241,230,.9)";c.fillText(d[1],sx+102,yy+18);c.font='700 17px "Big Shoulders Display",sans-serif';c.fillStyle="#ffc21a";c.fillText(d[2],sx+p.w*.29-38,yy+18)});
      /* floor reflection below the long board */
      c.save();rr(c,90,624,1100,34,8);c.clip();const rg=c.createLinearGradient(0,624,0,658);rg.addColorStop(0,"rgba(255,194,26,.2)");rg.addColorStop(1,"rgba(255,194,26,0)");c.fillStyle=rg;c.fillRect(90,624,1100,34);for(let i=0;i<18;i++){const x=118+i*59+Math.sin(t*.5+i)*3;c.fillStyle="rgba(244,241,230,"+(.08+.03*Math.sin(t+i))+")";c.fillRect(x,628+Math.sin(i)*3,38,2)}c.restore();
    },
    2(c,t){
      const b=boards[2],p=drawBoard(c,b,t,{seams:7});
      const x0=84,x1=1196,y0=220,hh=36,rh=45;
      const cuts=[362,567,700,930];
      for(let i=0;i<7;i++){const yy=y0+(i?hh+(i-1)*rh:0),h=i?rh:hh;c.fillStyle=i?"rgba(255,194,26,.025)":"rgba(255,194,26,.07)";c.fillRect(x0,yy,x1-x0,h);c.strokeStyle="rgba(244,241,230,.11)";c.lineWidth=1;c.beginPath();c.moveTo(x0,yy+h);c.lineTo(x1,yy+h);c.stroke()}
      for(const x of cuts){c.strokeStyle="rgba(244,241,230,.07)";c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+hh+rh*6);c.stroke()}
      for(let i=0;i<6;i++){const yy=y0+hh+i*rh+5;const col=i===1?"#f4f1e6":i===2||i===4?"#e2483d":"#ffc21a";c.fillStyle=col;c.globalAlpha=.68;c.fillRect(932,yy,4,rh-10);c.globalAlpha=1}
      c.strokeStyle="rgba(255,194,26,.55)";c.lineWidth=2;c.beginPath();c.moveTo(x0,y0+hh+rh*6);c.lineTo(x1,y0+hh+rh*6);c.stroke();
    },
    3(c,t){
      const b=boards[3],p=drawBoard(c,b,t,{seams:4});
      const d=dest[SF.dest];
      /* one board lamp cluster moves with the chosen destination */
      for(let i=0;i<6;i++){const x=p.x+30+i*34;c.fillStyle=i===SF.dest?"#ffc21a":"rgba(244,241,230,.18)";rr(c,x,p.y+14,22,8,2);c.fill()}
      c.fillStyle="#101214";rr(c,104,240,1072,250,3);c.fill();
      const accent=SF.dest===2?"#e2483d":SF.dest===4?"#ffc21a":"#f4f1e6";
      c.fillStyle=accent;c.fillRect(104,240,6,250);
      /* destination pulse sweeps horizontally behind the gauges */
      const sx=104+((t*94)%1060);const sg=c.createLinearGradient(sx-90,0,sx+90,0);sg.addColorStop(0,"rgba(255,194,26,0)");sg.addColorStop(.5,"rgba(255,194,26,.11)");sg.addColorStop(1,"rgba(255,194,26,0)");c.fillStyle=sg;c.fillRect(sx-90,240,180,250);
      /* small route dots echo a gate display */
      for(let i=0;i<42;i++){const x=118+i*25,y=584-(Math.sin(i*.7)*4);c.fillStyle=i%11===SF.dest*2?"rgba(255,194,26,.8)":"rgba(244,241,230,.12)";c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}
    },
    4(c,t){
      const b=boards[4],p=drawBoard(c,b,t,{seams:5});
      /* tall column has six mechanical flaps and a descending amber marker */
      for(let i=0;i<6;i++){const y=p.y+18+i*72;rr(c,p.x+12,y,p.w-24,54,3);c.fillStyle=i%2?"rgba(244,241,230,.025)":"rgba(14,15,17,.8)";c.fill();c.strokeStyle="rgba(244,241,230,.07)";c.lineWidth=1;c.stroke()}
      const yy=p.y+10+((t*28)%(p.h-28));c.fillStyle="rgba(255,194,26,.78)";c.fillRect(p.x+p.w-16,yy,5,26);
      /* vertical route beside the board */
      c.strokeStyle="rgba(244,241,230,.23)";c.lineWidth=2;c.beginPath();c.moveTo(556,112);c.lineTo(556,606);c.stroke();
      for(const y of [182,330,478]){c.fillStyle="#17191d";c.beginPath();c.arc(556,y,12,0,7);c.fill();c.strokeStyle="#ffc21a";c.lineWidth=3;c.beginPath();c.arc(556,y,12,0,7);c.stroke();const glow=.2+.2*Math.sin(t*2.1+y);c.fillStyle="rgba(255,194,26,"+glow+")";c.beginPath();c.arc(556,y,27,0,7);c.fill()}
      const pulse=482+((t*18)%112);c.fillStyle="rgba(255,194,26,.75)";c.beginPath();c.arc(556,pulse,4,0,7);c.fill();
    },
    5(c,t){
      const b=boards[5],p=drawBoard(c,b,t,{seams:5});
      const cx=430,cy=424,rx=270,ry=144;
      /* oval belt, shadow and rim */
      c.fillStyle="rgba(0,0,0,.36)";c.beginPath();c.ellipse(cx+4,cy+13,rx+8,ry+10,0,0,7);c.fill();
      c.strokeStyle="#2d3036";c.lineWidth=40;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.stroke();
      c.strokeStyle="#17191d";c.lineWidth=31;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.stroke();
      c.strokeStyle="rgba(244,241,230,.16)";c.lineWidth=2;c.beginPath();c.ellipse(cx,cy,rx-15,ry-15,0,0,7);c.stroke();
      for(let i=0;i<54;i++){const a=i/54*Math.PI*2+t*.08;const r1=.965,r2=.995;const x1=cx+Math.cos(a)*rx*r1,y1=cy+Math.sin(a)*ry*r1,x2=cx+Math.cos(a)*rx*r2,y2=cy+Math.sin(a)*ry*r2;c.strokeStyle=i%4===0?"rgba(255,194,26,.65)":"rgba(244,241,230,.2)";c.lineWidth=2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
      /* direction chevrons ride around the belt */
      for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.28;const x=cx+Math.cos(a)*rx*.78,y=cy+Math.sin(a)*ry*.78;c.save();c.translate(x,y);c.rotate(a+Math.PI/2);c.strokeStyle="rgba(255,194,26,.55)";c.lineWidth=3;c.beginPath();c.moveTo(-8,-4);c.lineTo(0,4);c.lineTo(8,-4);c.stroke();c.restore()}
      const shares=[24,20,17,15,13,11],angles=[-2.65,-1.88,-1.1,-.28,.6,1.55];
      for(let i=0;i<6;i++){const s=shares[i],area=s*420,w=Math.sqrt(area*.66),h=w/.66,a=angles[i]+Math.sin(t*.23+i)*.018;const x=cx+Math.cos(a)*(rx-42),y=cy+Math.sin(a)*(ry-30);suitcase(c,x,y,w,h,i+1,s,a+Math.PI/2)}
      /* a slow scanning beam glides across the belt */
      const bx=cx+Math.sin(t*.71)*rx*.68;c.fillStyle="rgba(255,194,26,.07)";c.beginPath();c.moveTo(bx-22,232);c.lineTo(bx+22,232);c.lineTo(bx+54,596);c.lineTo(bx-46,596);c.closePath();c.fill();
    },
    6(c,t){
      const b=boards[6],p=drawBoard(c,b,t,{seams:7});
      const centers=[189.6,414.8,640,865.2,1090.4];
      const areas=[{x:82,y:214,w:215,h:142},{x:298,y:214},{x:513,y:214},{x:728,y:214},{x:943,y:214}];
      /* recessed dial bays and routing lines */
      for(let i=0;i<5;i++){rr(c,centers[i]-78,236,156,168,5);c.fillStyle="rgba(14,15,17,.72)";c.fill();c.strokeStyle="rgba(244,241,230,.07)";c.lineWidth=1;c.stroke()}
      c.strokeStyle="rgba(244,241,230,.12)";c.beginPath();c.moveTo(110,444);c.lineTo(1170,444);c.stroke();
      const ref=SF.clock,base=18*60+20;
      for(let i=0;i<5;i++){let mins=(base+SF.clockOffs[i]-SF.clockOffs[ref])%1440;if(mins<0)mins+=1440;const hh=Math.floor(mins/60),mm=mins%60;clockFace(c,centers[i],286,66,hh,mm,i===ref,i,t)}
      for(let i=0;i<9;i++){const x=92+i*135;c.fillStyle=i===ref?"rgba(255,194,26,.55)":"rgba(244,241,230,.11)";c.fillRect(x,570,82,3)}
    },
    7(c,t){
      const b=boards[7],p=drawBoard(c,b,t,{seams:4});
      const x=190,y=154,w=900,h=390,tear=610;
      /* two sheets with matching zipper-torn edges */
      c.fillStyle="rgba(0,0,0,.48)";rr(c,x+6,y+11,w,h,15);c.fill();
      const paper=c.createLinearGradient(0,y,0,y+h);paper.addColorStop(0,"#faf7ee");paper.addColorStop(.55,"#f4f1e6");paper.addColorStop(1,"#ded9c9");
      c.fillStyle=paper;c.beginPath();c.moveTo(x+15,y);c.lineTo(x+tear,y);for(let i=1;i<=12;i++)c.lineTo(x+tear+(i%2?4:-3),y+h*i/12);c.lineTo(x+15,y+h);c.quadraticCurveTo(x,y+h,x,y+h-15);c.lineTo(x,y+15);c.quadraticCurveTo(x,y,x+15,y);c.closePath();c.fill();
      c.fillStyle=paper;c.beginPath();c.moveTo(x+tear+7,y);c.lineTo(x+w-15,y);c.quadraticCurveTo(x+w,y,x+w,y+15);c.lineTo(x+w,y+h-15);c.quadraticCurveTo(x+w,y+h,x+w-15,y+h);c.lineTo(x+tear+7,y+h);for(let i=11;i>=0;i--)c.lineTo(x+tear+7+(i%2?-4:3),y+h*(i+1)/12);c.closePath();c.fill();
      /* fibers, security guilloche and tiny creases */
      for(let i=0;i<40;i++){const yy=y+8+i*9.2;c.strokeStyle=i%3?"rgba(23,25,29,.035)":"rgba(23,25,29,.06)";c.lineWidth=.7;c.beginPath();c.moveTo(x+14,yy+Math.sin(i)*2);c.lineTo(x+w-16,yy+Math.cos(i*.7)*2);c.stroke()}
      for(let i=0;i<7;i++){c.strokeStyle="rgba(226,72,61,"+(.15+i*.02)+")";c.lineWidth=1;c.beginPath();c.ellipse(x+488,y+285,110-i*8,28-i*2,-.28,0,7);c.stroke()}
      c.strokeStyle="rgba(23,25,29,.36)";c.lineWidth=1.5;c.setLineDash([2,7]);c.beginPath();c.moveTo(x+tear+3,y+9);c.lineTo(x+tear+3,y+h-9);c.stroke();c.setLineDash([]);
      /* barcode on the stub */
      for(let i=0;i<35;i++){const bw=i%4===0?4:i%3===0?2.5:1.3;c.fillStyle="#17191d";c.fillRect(x+668+i*5.3,y+326+Math.sin(i)*1.2,bw,48)}
      /* moving scan light across the paper */
      c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const sx=x+((t*76)%(w+240))-120;const sg=c.createLinearGradient(sx-80,0,sx+80,0);sg.addColorStop(0,"rgba(255,255,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.16)");sg.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=sg;c.save();c.transform(1,0,-.35,1,0,0);c.fillRect(sx-80,y,220,h);c.restore();c.restore();
      /* small tear triangles */
      for(let i=0;i<12;i++){const yy=y+h*(i+.5)/12;c.fillStyle="rgba(23,25,29,.16)";c.beginPath();c.moveTo(x+tear,yy-4);c.lineTo(x+tear+(i%2?8:-7),yy);c.lineTo(x+tear,yy+4);c.closePath();c.fill()}
    },
    8(c,t){
      const b=boards[8];drawBoard(c,b,t,{seams:2});
      /* empty hall: distant arch, floor pools, near seat silhouettes, no crowd */
      c.fillStyle="rgba(14,15,17,.42)";rr(c,340,94,600,518,34);c.fill();c.strokeStyle="rgba(244,241,230,.07)";c.lineWidth=2;c.stroke();
      c.fillStyle="rgba(255,194,26,.055)";c.beginPath();c.ellipse(640,646,390,42,0,0,7);c.fill();
      for(const side of [0,1]){const ox=side?1280:0,flip=side?-1:1;for(let i=0;i<4;i++){const x=ox+flip*(48+i*72),y=564+i*18;c.fillStyle="rgba(5,6,8,"+(.78+i*.04)+")";rr(c,x-28,y,72,18,8);c.fill();c.fillRect(x-22,y+16,7,24);c.fillRect(x+25,y+16,7,24)}}
      for(let i=0;i<18;i++){const x=160+i*57,y=622+Math.sin(i*.7)*8;c.strokeStyle="rgba(244,241,230,.5)";c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-17);c.stroke();c.strokeStyle="rgba(244,241,230,.2)";c.beginPath();c.moveTo(x-10,y-9);c.lineTo(x+10,y-9);c.stroke()}
      const pulse=.12+.08*Math.sin(t*1.8);c.fillStyle="rgba(255,194,26,"+pulse+")";c.beginPath();c.arc(640,622,90,0,7);c.fill();
    },
  };

  live.canvas(".sf-scene",function(c,w,h,t){
    const n=+c.canvas.dataset.scene;c.save();c.scale(w/1280,h/720);hall(c,t,n);scenes[n](c,t);baseStrip(c,t);c.restore();
  },{rest:4});

  /* Every title is built from hinged cards. Four interim glyphs fold down from the top, left to right. */
  const thai=/[\u0e00-\u0e7f]/,seg=new Intl.Segmenter("th",{granularity:"grapheme"});
  const safe=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function cardHTML(text,seed){
    let n=0,out="";for(const x of seg.segment(text)){const g=x.segment;if(/\s/.test(g)){out+='<span class="sf-cell sf-space" aria-hidden="true"></span>';continue}const q=safe(g);out+='<span class="sf-cell" data-f="'+q+'" style="--i:'+(n+seed)+'">'+q+'</span>';n++}return out;
  }
  function putCards(el,text,seed){el.innerHTML=cardHTML(text,seed||0)}
  const thaiAlphabet=[...seg.segment("กขคฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ")].map(function(x){return x.segment});
  const digitAlphabet=[..."0123456789"],latinAlphabet=[..."ABCDEFGHJKLMNPQRSTUVWXYZ"];
  function neighbours(final){
    let seq=digitAlphabet,base=final;
    if(thai.test(final)){
      const first=[...seg.segment(final)][0].segment,at=thaiAlphabet.indexOf(first);
      if(at>=0){seq=thaiAlphabet;const out=[seq[(at+seq.length-1)%seq.length],seq[(at+1)%seq.length],seq[(at+2)%seq.length]];return out.filter(Boolean)}
    }else if(/[A-Za-z]/.test(final)){
      seq=latinAlphabet;const first=final[0].toUpperCase(),at=seq.indexOf(first);
      if(at>=0)return [seq[(at+seq.length-1)%seq.length],seq[(at+1)%seq.length],seq[(at+2)%seq.length]];
    }else if(/[0-9]/.test(final)){
      const at=digitAlphabet.indexOf(final[0]);if(at>=0)return [digitAlphabet[(at+9)%10],digitAlphabet[(at+1)%10],digitAlphabet[(at+2)%10]];
    }else return digitAlphabet.slice(1,4);
    return [digitAlphabet[1],digitAlphabet[2],digitAlphabet[3]];
  }
  const flipRuns=new WeakMap();
  function turnLetters(root){
    const cells=[...root.querySelectorAll(".sf-cell[data-f]")],run=(flipRuns.get(root)||0)+1;flipRuns.set(root,run);
    const items=cells.map(function(e,i){return {e,final:e.dataset.f||e.textContent,pool:neighbours(e.dataset.f||e.textContent),delay:Math.min(1000,i*28),step:-1}});
    function settle(){for(const it of items){it.e.textContent=it.final;it.e.classList.remove("turn");it.e.removeAttribute("data-c");it.step=4}}
    if(live.still()){settle();return}
    for(const it of items){it.e.classList.remove("turn");it.e.removeAttribute("data-c");it.e.textContent=it.final}
    const start=performance.now();
    function frame(now){
      if(flipRuns.get(root)!==run)return;
      if(live.still()){settle();return}
      let running=false;
      for(const it of items){
        const elapsed=now-start-it.delay;
        if(elapsed<0){running=true;continue}
        if(elapsed>=280){if(it.step!==4){it.e.textContent=it.final;it.e.classList.remove("turn");it.e.removeAttribute("data-c");it.step=4}continue}
        const step=Math.min(3,Math.floor(elapsed/70));
        if(step!==it.step){it.step=step;const g=it.pool[step%it.pool.length];it.e.textContent=g;it.e.dataset.c=g;it.e.classList.remove("turn");void it.e.offsetWidth;it.e.classList.add("turn")}
        running=true;
      }
      if(running)requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  /* Slide entry comes from the deck runtime, so hidden-slide and cell-class mutations never restart a run. */
  document.querySelectorAll(".slide").forEach(function(slideEl){live.scene(slideEl,{enter:function(){turnLetters(slideEl)},rest:0})});

  /* PLAY — six gates. Each pick changes the readout and flips the physical board. */
  live.pick("#sfDest",function(i){
    SF.dest=i;const d=dest[i],b=$("sfBoard3");
    putCards($("sfTitle"),"ประตูนี้พาไปไหน",0);putCards($("sfTime"),d.t,2);putCards($("sfGate"),d.g,6);putCards($("sfPrice"),d.p,10);putCards($("sfTemp"),d.temp,15);
    $("sfMood").textContent=d.mood;$("sfSay").textContent=d.say;$("sfWalk").textContent=d.walk;$("sfDay").textContent=d.day;
    b.dataset.turn="0";requestAnimationFrame(function(){b.dataset.turn="1";setTimeout(function(){b.dataset.turn="0"},600)});turnLetters(b);
    SF.turnAt=performance.now();document.querySelectorAll(".sf-scene[data-scene=\"3\"]").forEach(function(c){if(live.still()&&c.redraw)c.redraw()});
    live.say(d.n+" เวลา "+d.t+" น. ประตู "+d.g+" ราคา "+d.p+" บาท อากาศ "+d.temp+" "+d.mood);
  },0);

  /* *also* — choose a reference city; all five analog faces reset to that city's 18:20. */
  const city=["กรุงเทพฯ","โตเกียว","ลอนดอน","นิวยอร์ก","มุมไบ"];
  const two=v=>String(v).padStart(2,"0");
  function clockTimes(ref){return SF.clockOffs.map((off,i)=>{let m=(18*60+20+off-SF.clockOffs[ref])%1440;if(m<0)m+=1440;return two(Math.floor(m/60))+":"+two(m%60)})}
  live.pick("#sfClockBtns",function(i){
    SF.clock=i;const times=clockTimes(i);document.querySelectorAll("#sfClockBtns .sf-digital").forEach(function(e,k){e.textContent=times[k]});
    $("sfRef").innerHTML="<b>อ้างอิง "+city[i]+" · 18:20 น.</b><br>เวลาท้องถิ่นในเดือนธันวาคม";
    document.querySelectorAll(".sf-scene[data-scene=\"6\"]").forEach(function(c){if(live.still()&&c.redraw)c.redraw()});
    live.say("อ้างอิง "+city[i]+" เวลา 18:20 น. "+city.map(function(n,k){return n+" "+times[k]}).join(" "));
  },0);
}
`)),
};
