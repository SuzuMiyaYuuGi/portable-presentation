// Korean Editorial: a 5:7 (or 7:5) split whose seam moves every slide, with an oversized rounded title tab
// sitting across the seam. Chat threads, stickers, a webtoon strip, a cafe menu and a month calendar.
import { shellCss, slide } from "./_shell.mjs";
const id = "koreaneditorial", S = `[data-style="${id}"]`;
const BG = "#f7f5f2", K = "#141414", M = "#555555", OR = "#ff5c35", BL = "#3650e8", ORD = "#ad360a", SOFT = "#ece9e3", YE = "#ffd23f", MINT = "#b8f2e6";
const N = 8, H = 680;
const s = (n, section, body) => slide({ cls: "ke", brand: "SEOUL COMMONS · ตัวอย่าง", section, foot: "ห้องอ่านหนังสือสาขาสอง · เปิด 1 ก.ย. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
// split panels and the tab across the seam
const split = (seam, lc, rc = BG) => `<i class="ke-p" aria-hidden="true" style="left:0;width:${seam}px;background:${lc}"></i><i class="ke-p" aria-hidden="true" style="left:${seam}px;width:${1280 - seam}px;background:${rc}"></i>`;
const tab = (seam, top, w, html, cls = "") => `<div class="ke-tab ${cls}" style="left:${seam - w / 2}px;top:${top}px;width:${w}px" data-animate>${html}</div>`;

// stickers: diameter grows with the square root of member votes (11 px per √vote)
const stk = [["ที่นั่งเงียบ", 412, 300, 300, OR, 0, -2], ["ปลั๊กทุกโต๊ะ", 356, 525, 215, K, 0, 2], ["เปิดถึงตีสอง", 298, 505, 450, BL, 0, -1], ["กาแฟรีฟิล", 214, 210, 520, YE, 1, 1], ["ตู้ล็อกเกอร์", 150, 718, 400, MINT, 0, 2], ["ห้องคุยงาน", 96, 170, 150, "#fff", 1, -2], ["เพลย์ลิสต์", 60, 720, 570, "#fff", 0, 0]];
const sticker = ([t, v, x, y, c, pill, rot]) => {
  const d = Math.round(11 * Math.sqrt(v)), w = pill ? Math.round(d * 1.6) : d, dark = c === K || c === BL;
  return `<div class="ke-st" style="left:${x - w / 2}px;top:${y - d / 2}px;width:${w}px;height:${d}px;background:${c};color:${dark ? "#fff" : K};transform:rotate(${rot}deg);font-size:${Math.max(15, Math.round(d / 9))}px"><span>${t}<b style="font-size:${Math.max(16, Math.round(d / 6))}px">${v}</b></span></div>`;
};

// webtoon: four cuts of one evening
const cuts = (() => {
  const rain = Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 340} ${6 + ((i * 53) % 120)}l-8 18"/>`).join("");
  const c1 = `<rect width="340" height="148" fill="#2d3a6b"/><g stroke="#9fb0ff" stroke-width="2" opacity=".7">${rain}</g><rect x="40" y="70" width="230" height="58" rx="10" fill="${OR}"/>${[0, 1, 2, 3].map((i) => `<rect x="${56 + i * 50}" y="80" width="38" height="22" rx="3" fill="#ffe1d6"/>`).join("")}<circle cx="80" cy="130" r="12" fill="${K}"/><circle cx="230" cy="130" r="12" fill="${K}"/><path d="M0 142h340" stroke="#121a35" stroke-width="12"/>`;
  const c2 = `<rect width="340" height="148" fill="${SOFT}"/><rect x="60" y="14" width="220" height="134" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="140" y="58" width="60" height="90" fill="${K}"/><circle cx="170" cy="34" r="16" fill="${OR}"/><rect x="78" y="58" width="46" height="46" fill="${MINT}" stroke="${K}" stroke-width="2"/><rect x="216" y="58" width="46" height="46" fill="${MINT}" stroke="${K}" stroke-width="2"/>`;
  const c3 = `<rect width="340" height="148" fill="#fff1c9"/><rect x="0" y="108" width="340" height="40" fill="#c98f5a"/><path d="M70 108l10-46h80l10 46z" fill="${K}"/><rect x="88" y="66" width="64" height="38" fill="${BL}"/><path d="M250 108V40l-30-14" fill="none" stroke="${K}" stroke-width="5"/><path d="M196 18l40 20-14 12z" fill="${OR}"/><rect x="200" y="86" width="22" height="22" rx="4" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="290" cy="76" r="26" fill="${K}"/><path d="M262 108q28-40 56 0z" fill="${K}"/>`;
  const c4 = `<rect width="340" height="148" fill="#141a33"/><circle cx="270" cy="40" r="18" fill="${YE}"/><circle cx="278" cy="34" r="16" fill="#141a33"/><circle cx="110" cy="74" r="54" fill="#fff" stroke="${OR}" stroke-width="6"/><path d="M110 74V112M110 74l18-18" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
  return [c1, c2, c3, c4].map((c, i) => `<g transform="translate(0 ${i * 164})"><svg width="340" height="148" overflow="hidden">${c}</svg><rect width="340" height="148" fill="none" stroke="${K}" stroke-width="3"/></g>`).join("");
})();
const toon = [["19:40", "ฝนตกหนัก รถเมล์ติดยาวสามป้าย ปาล์มเปิดแอปจองที่นั่ง"], ["20:05", "ถึง SEOUL COMMONS โต๊ะริมหน้าต่างยังว่างหนึ่งที่"], ["21:00–01:00", "อ่านบทที่ 4–7 ครบตามแผน รีฟิลกาแฟไปหนึ่งแก้ว"], ["01:30", "ปิดไฟ เดินกลับพร้อมเพื่อนร่วมโต๊ะสองคน"]];

// ranking: August 2570 at the first branch
const rank = [["ลาเต้ข้าวบาร์เลย์คั่ว", 1240], ["อเมริกาโนส้มยูซุ", 980], ["ชานมงาดำ", 760], ["ช็อกโกแลตเย็น", 540], ["ชาพุทราจีนร้อน", 410]];

// menu: ● iced  ○ hot
const menu = [["กาแฟ", [["อเมริกาโน", "●○", 65], ["ลาเต้ข้าวบาร์เลย์คั่ว", "●○", 85], ["อเมริกาโนส้มยูซุ", "●", 90], ["ดัลโกนา", "●", 95], ["ดริปเมล็ดประจำเดือน", "○", 110]]], ["ชาและนม", [["ชานมงาดำ", "●○", 80], ["ชาพุทราจีน", "○", 70], ["ชาเขียวข้าวคั่ว", "●○", 75], ["ช็อกโกแลต", "●○", 80]]], ["ของว่าง", [["ขนมปังกระเทียมครีม", "", 95], ["วาฟเฟิลเนยเกลือ", "", 85], ["ต็อกย่างน้ำผึ้ง", "", 70], ["คุกกี้งาดำ 2 ชิ้น", "", 55]]], ["สมาชิก", [["รีฟิลกาแฟวันละ 2 แก้ว", "●○", 0], ["ลด 10% ทุกเมนูของว่าง", "", 0]]]];

// calendar: September 2570 starts on a Wednesday (column 3 when the week starts on Sunday)
const C0 = 3, CW = 114, RH = 104, CX = 40, CY = 104;
const cell = (d) => [CX + ((d - 1 + C0) % 7) * CW, CY + Math.floor((d - 1 + C0) / 7) * RH];
const ranges = [[1, 4, "ทดลองเปิด", OR, K], [13, 19, "สัปดาห์สอบ เปิด 24 ชม.", BL, "#fff"], [27, 28, "ปิดทำความสะอาด", "#d8d3ca", K]];
const rangeBars = ranges.map(([a, b, t, c, ink]) => {
  let out = "", d = a;
  while (d <= b) { const [x, y] = cell(d); let e = d; while (e < b && (e + C0) % 7 !== 0) e++; out += `<div class="ke-rg" style="left:${x + 4}px;top:${y + 52}px;width:${(e - d + 1) * CW - 8}px;background:${c};color:${ink}">${d === a ? t : ""}</div>`; d = e + 1; }
  return out;
}).join("");

export default {
  id, name: "Korean Editorial", category: "story", register: "storytelling", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&family=Noto+Sans+Thai:wght@400;500;700&display=swap",
  icons: [["chat-circle-dots", "fill"]],
  routing: {
    useWhen: "คาเฟ่ ร้านหนังสือ แบรนด์ไลฟ์สไตล์ คอมมูนิตี้ หรือแคมเปญที่อยากได้น้ำเสียงนิตยสารเกาหลี สนุกแต่เรียบร้อย",
    fonts: "Noto Sans KR EN · Noto Sans Thai TH",
    grammar: "แบ่งจอ 5:7 รอยต่อย้ายทุกหน้า แท็บหัวเรื่องมนขนาดใหญ่คร่อมรอยต่อ แชต สติกเกอร์ เว็บตูน เมนูคาเฟ่ ปฏิทิน และโฟโต้การ์ด",
    avoid: "ตารางแน่น รูปถ่ายเต็มจอ และกราฟธุรกิจซับซ้อน",
  },
  css: shellCss(id, { a1: OR, a2: K, a3: BL, bg0: BG, bg1: "#fff", ink: K, muted: M, line: "rgba(20,20,20,.18)", soft: SOFT },
    { display: '"Noto Sans KR","Noto Sans Thai",sans-serif', stage: H, sans: '"Noto Sans Thai","Noto Sans KR",sans-serif' }) + String.raw`
html${S}${S} .header{left:auto;right:40px;top:24px;padding:0;background:none}
${S} .header .mark{width:30px;height:30px;min-width:30px;border-radius:50%;background:${OR};color:${K}}
${S} .brand-text strong{font:900 13px/1.4 "Noto Sans KR",var(--sans);letter-spacing:.06em}
${S} .brand-text span{font-size:13px;color:${K}}
@media(min-width:721px){${S} .header{--hdr-muted:${K};--hdr-ink:${K}}}
${S} h1{font:700 44px/1.4 var(--sans)}
${S} h2{font:700 38px/1.36 var(--sans)}
${S} h3{font:700 20px/1.45 var(--sans)}
${S} p{font-size:17px;color:${M}}
${S} .ke-p{display:block;top:0;height:${H}px}
${S} .ke-tab{border-radius:999px;background:#fff;border:2.5px solid ${K};padding:22px 40px;text-align:center;z-index:3;box-shadow:6px 6px 0 ${K}}
${S} .ke-tab p{font-size:15px;margin-top:2px}
${S} .ke-en{font:900 14px/1.4 "Noto Sans KR","Noto Sans Thai",sans-serif;letter-spacing:.12em;color:${OR}}
@keyframes keIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none;filter:none}}
@keyframes kePop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:keIn;animation-duration:.55s}
${S} .slide.active .ke-tab[data-animate]{animation-name:kePop;animation-timing-function:cubic-bezier(.3,1.6,.5,1)}

/* 1 · cropped word */
${S} .ke-crop{left:0;top:96px;width:1280px;height:330px;overflow:hidden}
${S} .ke-crop span{position:absolute;left:28px;top:-118px;font:900 480px/1 "Noto Sans KR","Noto Sans Thai",sans-serif;letter-spacing:-.04em;color:${K};white-space:nowrap}
${S} .ke-dot{display:block;left:880px;top:210px;width:250px;height:250px;border-radius:50%;background:${OR}}
${S} .c1{left:48px;top:466px;width:760px}
${S} .c1 p{margin-top:8px}
/* 2 · chat */
${S} .ke-chat{left:600px;top:64px;width:620px;display:flex;flex-direction:column;gap:14px}
${S} .ke-b{max-width:430px;padding:12px 20px;border-radius:22px;font-size:17px;line-height:1.5;color:${K}}
${S} .ke-b.me{align-self:flex-start;background:#fff;border:2px solid ${K};border-bottom-left-radius:4px}
${S} .ke-b.us{align-self:flex-end;background:${OR};border-bottom-right-radius:4px}
${S} .ke-b small{display:block;font-size:13px;color:${K}}
${S} .ke-q{left:60px;top:250px;font:900 300px/1 "Noto Sans KR","Noto Sans Thai",sans-serif;color:${K}}
${S} .ke-n2{left:60px;top:560px;width:420px;color:${K}}
/* 3 · stickers */
${S} .ke-stk{left:0;top:0;width:880px;height:${H}px}
${S} .ke-st{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:999px;border:2.5px solid ${K};line-height:1.35;font-weight:700}
${S} .ke-st b{display:block;font-family:"Noto Sans KR","Noto Sans Thai",sans-serif;font-weight:900}
${S} .ke-side{left:940px;width:300px}
/* 4 · webtoon */
${S} .ke-toon{left:640px;top:16px;width:340px;height:640px}
${S} .ke-cap{left:1010px;width:240px}
${S} .ke-cap b{display:block;font:900 18px/1.4 "Noto Sans KR","Noto Sans Thai",sans-serif;color:${ORD}}
${S} .ke-cap p{font-size:15px;color:${K}}
${S} .ke-who{left:48px;top:300px;width:300px;color:#fff}
${S} .ke-who p{color:#e6e6e6}
/* 5 · ranking */
${S} .ke-one{left:48px;top:160px;width:640px}
${S} .ke-one .n{font:900 300px/1 "Noto Sans KR","Noto Sans Thai",sans-serif;color:#e0401a;float:left;margin:-14px 26px 0 0}
${S} .ke-one h3{font-size:30px;line-height:1.4;padding-top:40px}
${S} .ke-one .big{font:900 56px/1.3 "Noto Sans KR","Noto Sans Thai",sans-serif;color:${K}}
${S} .ke-cmp{clear:both;padding-top:30px}
${S} .ke-cmp div{display:flex;align-items:center;gap:12px;font-size:15px;margin-top:8px}
${S} .ke-cmp i{height:18px;background:${K};border-radius:9px}
${S} .ke-rest{left:790px;top:190px;width:440px;list-style:none;margin:0;padding:0}
${S} .ke-rest li{display:grid;grid-template-columns:56px 1fr auto;align-items:center;padding:16px 0;border-bottom:2px solid ${K};font-size:18px}
${S} .ke-rest b{font:900 30px/1 "Noto Sans KR","Noto Sans Thai",sans-serif}
${S} .ke-rest span{font:700 16px "Noto Sans KR",var(--sans);color:${M}}
/* 6 · cafe menu */
${S} .ke-cup{left:70px;top:230px;width:380px;height:400px}
${S} .ke-menu{left:590px;top:200px;width:650px;columns:2;column-gap:44px}
${S} .ke-menu section{break-inside:avoid;margin-bottom:22px}
${S} .ke-menu h3{font-size:17px;display:inline-block;background:${K};color:#fff;border-radius:999px;padding:2px 14px;margin-bottom:6px}
${S} .ke-menu li{display:flex;align-items:baseline;gap:6px;list-style:none;font-size:16px;line-height:1.5;padding:3px 0}
${S} .ke-menu ul{margin:0;padding:0}
${S} .ke-menu li em{flex:1;border-bottom:2px dotted #9a9a9a;transform:translateY(-4px)}
${S} .ke-menu li i{font-style:normal;color:${ORD};font-size:14px;letter-spacing:.1em}
${S} .ke-menu li b{font:700 16px "Noto Sans KR","Noto Sans Thai",sans-serif}
${S} .ke-leg{left:590px;top:620px;width:650px;font-size:15px}
/* 7 · calendar */
${S} .ke-cal{left:0;top:0;width:880px;height:${H}px}
${S} .ke-dh{position:absolute;top:66px;width:${CW}px;text-align:center;font:700 15px/1.4 var(--sans);color:${M}}
${S} .ke-dd{position:absolute;width:${CW}px;height:${RH}px;border-top:2px solid ${K};padding:6px 8px;font:700 18px/1.3 "Noto Sans KR","Noto Sans Thai",sans-serif}
${S} .ke-dd.fri::after{content:"";position:absolute;left:40px;top:14px;width:12px;height:12px;border-radius:50%;background:${K}}
${S} .ke-rg{position:absolute;height:34px;border-radius:999px;padding:0 14px;font-size:15px;font-weight:700;line-height:34px;white-space:nowrap;border:2px solid ${K}}
${S} .ke-note{left:930px;width:310px}
${S} .ke-note li{list-style:none;display:flex;gap:10px;align-items:center;font-size:16px;padding:5px 0;color:${K}}
${S} .ke-note ul{margin:0;padding:0}
${S} .ke-note i{width:30px;height:14px;border-radius:7px;border:2px solid ${K};flex:none}
/* 8 · photocard */
${S} .ke-card{left:490px;top:40px;width:300px;height:470px;background:#fff;border:2.5px solid ${K};border-radius:20px;padding:14px;box-shadow:10px 10px 0 ${K}}
${S} .ke-card .ph{position:relative;height:300px;border-radius:12px;background:${BL};overflow:hidden}
${S} .ke-card .ph i{position:absolute;left:86px;top:96px;width:150px;height:150px;border-radius:50%;background:${OR}}
${S} .ke-card .ph span{position:absolute;left:14px;bottom:8px;font:900 50px/1 "Noto Sans KR","Noto Sans Thai",sans-serif;color:#fff;letter-spacing:-.03em}
${S} .ke-card .hole{position:absolute;left:136px;top:22px;width:28px;height:28px;border-radius:50%;background:${BG};border:2.5px solid ${K};z-index:2}
${S} .ke-card h3{margin-top:14px;font-size:19px}
${S} .ke-card p{font-size:15px;line-height:1.5}
${S} .ke-c8{left:340px;top:580px;width:600px;text-align:center}

@media(max-width:720px){
  ${S} .ke-p,${S} .ke-q,${S} .ke-dot{display:none}
  ${S} h2{font-size:28px}${S} h1{font-size:34px}
  ${S} .ke-tab{order:-1;margin:0 16px 10px;padding:16px 22px!important;border-radius:28px}
  ${S} .ke-crop{height:150px;padding:0}
  ${S} .ke-crop span{font-size:200px;top:-48px;left:10px}
  ${S} .ke-b{max-width:88%}
  ${S} .ke-stk{height:auto;display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px!important}
  ${S} .ke-st{position:static;width:auto!important;height:auto!important;padding:10px 16px;transform:none!important;font-size:15px!important}
  ${S} .ke-st b{display:inline;margin-left:8px;font-size:16px!important}
  ${S} .ke-toon{height:auto;padding:0}
  ${S} .ke-who{color:${K}}${S} .ke-who p{color:${M}}
  ${S} .ke-one .n{font-size:160px;margin:0 18px 0 0}
  ${S} .ke-one h3{padding-top:14px}
  ${S} .ke-cup{display:none}
  ${S} .ke-menu{columns:1}
  ${S} .ke-cal{height:auto;display:grid;grid-template-columns:repeat(7,1fr);padding:10px 12px!important}
  ${S} .ke-dh,${S} .ke-dd{position:static;width:auto;height:auto;font-size:14px;padding:6px 2px}
  ${S} .ke-dh{grid-row:1}
  ${S} .ke-rg{position:static;grid-column:1/-1;width:auto!important;margin-top:6px}${S} .ke-rg:empty,${S} .ke-dd.fri::after{display:none}
  ${S} .ke-card{margin:0 auto;width:300px!important}
}
`,
  slides: [
    s(1, "สาขาสอง", `
<div class="ke-crop" aria-hidden="true"><span>commons</span></div>
<i class="ke-dot" aria-hidden="true"></i>
<div class="c1" data-animate><p class="ke-en">SEOUL COMMONS · 2ND ROOM</p><h1 data-words>ห้องอ่านหนังสือที่เปิดถึงตีสอง</h1><p>สาขาสองเปิด 1 กันยายน 2570 ที่นั่ง 120 ที่ รับสมาชิกรุ่นแรก 300 คน</p></div>`),
    s(2, "คำถามในแชต", `
${split(533, OR)}
<p class="ke-q" aria-hidden="true">?</p>
${tab(533, 70, 440, `<h2 data-words>ถามบ่อยในแชต</h2><p>รวมจากข้อความ 1,860 ข้อความในเดือนสิงหาคม</p>`)}
<div class="ke-chat" style="top:240px" data-animate><p class="ke-b me">เปิดถึงกี่โมงคะ</p><p class="ke-b us">ทุกวันถึงตีสอง ช่วงสอบเปิด 24 ชั่วโมงค่ะ</p><p class="ke-b me">ค่าสมาชิกเดือนละเท่าไหร่</p><p class="ke-b us">890 บาท นั่งได้ไม่จำกัด รีฟิลกาแฟวันละ 2 แก้ว</p><p class="ke-b me">มีปลั๊กทุกโต๊ะไหม</p><p class="ke-b us">มีครบ 120 ที่นั่ง ไฟอ่านหนังสือแยกทุกโต๊ะ<small>ตอบกลับเฉลี่ยใน 6 นาที</small></p></div>`),
    s(3, "เสียงสมาชิก", `
${split(880, SOFT)}
<div class="ke-stk" data-animate role="img" aria-label="สติกเกอร์ขนาดตามคะแนนโหวต ที่นั่งเงียบ 412 ปลั๊กทุกโต๊ะ 356 เปิดถึงตีสอง 298 กาแฟรีฟิล 214 ตู้ล็อกเกอร์ 150 ห้องคุยงาน 96 เพลย์ลิสต์ 60">${stk.map(sticker).join("")}</div>
${tab(880, 110, 420, `<h2 data-words>สมาชิกอยากได้อะไร</h2>`)}
<div class="ke-side" style="top:290px" data-animate><h3>โหวตจากสมาชิก 612 คน</h3><p>เลือกได้คนละ 3 ข้อ ขนาดสติกเกอร์ตามจำนวนโหวต ทุกข้อที่เกิน 100 โหวตมีในสาขาสองแล้ว</p></div>`),
    s(4, "หนึ่งคืน", `
${split(400, K)}
${tab(400, 110, 400, `<h2 data-words>หนึ่งคืน<br>ของปาล์ม</h2>`)}
<div class="ke-who" data-animate><p class="ke-en">MEMBER STORY</p><h3>นักศึกษาปีสี่ เตรียมสอบใบอนุญาต</h3><p>มาเฉลี่ยสัปดาห์ละ 4 คืนตั้งแต่สาขาแรกเปิด</p></div>
<svg class="d ke-toon" data-animate viewBox="0 0 340 640" role="img" aria-label="การ์ตูนสี่ช่อง ฝนตกบนรถเมล์ หน้าร้าน โต๊ะอ่านหนังสือ และนาฬิกาตีหนึ่งครึ่ง">${cuts}</svg>
${toon.map(([t, d], i) => `<div class="ke-cap" data-animate style="top:${76 + i * 164}px"><b>${t}</b><p>${d}</p></div>`).join("")}`),
    s(5, "เมนูขายดี", `
${split(747, SOFT)}
${tab(747, 40, 460, `<h2 data-words>ขายดีเดือนสิงหาคม</h2>`)}
<div class="ke-one" data-animate><div class="n">1</div><h3>${rank[0][0]}</h3><div class="big">1,240 <small style="font-size:22px">แก้ว</small></div><p>ขายมากกว่าอันดับสอง 27% สั่งคู่กับวาฟเฟิลบ่อยที่สุด</p>
<div class="ke-cmp" role="img" aria-label="ยอดขายห้าอันดับ ${rank.map((r) => r[0] + " " + r[1]).join(" ")}">${rank.map(([t, v], i) => `<div><i style="width:${Math.round(v / 1240 * 420)}px;${i ? "background:#9a9a9a" : ""}"></i><span>${v.toLocaleString("en-US")}</span></div>`).join("")}</div></div>
<ol class="ke-rest" data-animate>${rank.slice(1).map(([t, v], i) => `<li><b>${i + 2}</b>${t}<span>${v.toLocaleString("en-US")} แก้ว</span></li>`).join("")}</ol>`),
    s(6, "เมนู", `
${split(533, BL)}
<svg class="d ke-cup" aria-hidden="true" viewBox="0 0 380 400"><g fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M80 120h220l-28 250H108z"/><path d="M60 120h260"/><path d="M90 84h200l10 36H80z"/><path d="M210 84l40-70h40"/><path d="M98 200h184"/></g><circle cx="190" cy="270" r="44" fill="${OR}"/></svg>
${tab(533, 60, 360, `<h2 data-words>เมนู</h2><p>● เย็น  ○ ร้อน</p>`)}
<div class="ke-menu" data-animate>${menu.map(([h, items]) => `<section><h3>${h}</h3><ul>${items.map(([n, m, p]) => `<li>${n}<em></em>${m ? `<i>${m}</i>` : ""}<b>${p ? p : "ฟรี"}</b></li>`).join("")}</ul></section>`).join("")}</div>
<p class="ke-leg" data-animate>ราคาเป็นบาท นมโอ๊ตเพิ่ม 15 บาท เมนูเย็นทุกแก้วใช้แก้วซ้ำได้</p>`),
    s(7, "ปฏิทินกันยายน", `
${split(880, "#fff", OR)}
<div class="ke-cal" data-animate role="img" aria-label="ปฏิทินกันยายน 2570 ทดลองเปิด 1 ถึง 4 สัปดาห์สอบเปิด 24 ชั่วโมง 13 ถึง 19 ปิดทำความสะอาด 27 ถึง 28 ฉายหนังทุกวันศุกร์">${["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((d, i) => `<span class="ke-dh" style="left:${CX + i * CW}px">${d}</span>`).join("")}${Array.from({ length: 30 }, (_, i) => { const [x, y] = cell(i + 1); return `<span class="ke-dd${(i + C0) % 7 === 5 ? " fri" : ""}" style="left:${x}px;top:${y}px">${i + 1}</span>`; }).join("")}${rangeBars}</div>
${tab(880, 548, 420, `<h2 data-words>กันยายน 2570</h2>`)}
<div class="ke-note" style="top:110px" data-animate><ul><li><i style="background:${OR}"></i>ทดลองเปิด ลด 50% ทุกเมนู</li><li><i style="background:${BL}"></i>สัปดาห์สอบ เปิด 24 ชั่วโมง</li><li><i style="background:#d8d3ca"></i>ปิดทำความสะอาดสองวัน</li><li><i style="background:${K};width:14px;border-radius:50%"></i>คืนวันศุกร์ ฉายหนัง 20:00</li></ul></div>`),
    s(8, "บัตรสมาชิก", `
<div class="ke-card" data-animate><span class="hole" aria-hidden="true"></span><div class="ph" aria-hidden="true"><i></i><span>commons</span></div><h3>MEMBER No. 0001</h3><p>สมาชิกรุ่นแรก สาขาสอง<br>เริ่มใช้ได้ 1 กันยายน 2570<br>890 บาทต่อเดือน</p></div>
<div class="ke-c8" style="top:560px" data-animate><h3>สมัครที่เคาน์เตอร์หรือโทร 02 000 0901</h3></div>`),
  ].join("\n"),
};
