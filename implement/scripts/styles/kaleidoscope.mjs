// Kaleidoscope: one mirrored glass eyepiece changes scale and position on every slide.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "kaleidoscope", S = `[data-style^=kal]`;
const BG = "#1a0b2e", PK = "#ff4f8b", GO = "#ffb52e", TL = "#27d3c3", VI = "#7a4dff", CR = "#fff3e6";
const MU = "#d7c9e5", N = 8;
const dist = [
  { name: "ลานประตู", rays: 5, desc: "ห้ากลีบกว้าง วงนอกสีชมพูตัดทอง · 5 แฉก" },
  { name: "เรือนแก้ว", rays: 6, desc: "หกกลีบมน สีทองและคราม · 6 แฉก" },
  { name: "สวนแสง", rays: 7, desc: "เจ็ดเพชรเรียงเป็นวง มีเส้นทะเล · 7 แฉก" },
  { name: "โรงสี", rays: 8, desc: "แปดกลีบซ้อน สลับชมพูกับม่วง · 8 แฉก" },
  { name: "ท่าเรือ", rays: 10, desc: "สิบรัศมีถี่ เปิดช่องท้องฟ้า · 10 แฉก" },
];
const distPos = [[550, 488], [700, 438], [850, 412], [1000, 438], [1150, 488]];
const distBtns = dist.map((d, i) => `<button class="distbtn" type="button" aria-label="ย่าน ${i + 1} ${d.name}" aria-pressed="${i === 0}" style="left:${distPos[i][0] - 75}px;top:${distPos[i][1] - 75}px"><span>0${i + 1}</span></button>`).join("");

const s = (n, section, body) => slide({
  cls: `kl g${n}`,
  brand: "เทศกาลแก้วสี",
  section,
  foot: "เทศกาลตัวอย่าง · ข้อมูลสมมติ",
  n, total: N,
  back: `<canvas class="kl-cv" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1).replace('<div class="mark"></div>', '<span class="mark" aria-hidden="true"></span>');

export default {
  id, name: "Kaleidoscope", category: "event", register: "community", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Limelight&family=Prompt:wght@400;500;600;700&family=Sriracha&display=swap",
  icons: [["diamond", "fill"]],
  routing: {
    useWhen: "เทศกาลแสงสี ศิลปะจัดวาง ดนตรีกลางคืน และงานชุมชนที่อยากให้ทุกคนเห็นตัวเองสะท้อนในลวดลายเดียวกัน",
    fonts: "Limelight + Sriracha EN/TH · Prompt TH",
    grammar: "ช่องมองกระจกกลมเปลี่ยนขนาดและตำแหน่งทุกหน้า ซีกกระจกสะท้อนเป็นลวดลายสมมาตร ข้อความอยู่บนพื้นม่วงเข้ม ผู้ชมหมุนท่อและเลือกย่านได้จริง",
    avoid: "รายงานหนาแน่น ข้อมูลการเงิน และภาพสินค้าบนพื้นขาว",
  },
  css: shellCss(id, { a1: PK, a2: GO, a3: TL, bg0: BG, bg1: "#2b1548", ink: CR, muted: MU, line: "rgba(255,243,230,.28)", soft: "#402364" },
    { display: '"Sriracha","Limelight",cursive', stage: 660, sans: '"Prompt","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG};color:${CR};overflow:hidden}
${S} .kl-cv{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .content{z-index:2}
html${S}${S} .header{left:42px;top:18px;padding:0;z-index:6;align-items:center}
html${S}${S} .header .mark{display:inline-block;width:26px;height:26px;min-width:26px;flex:none;background:${PK};clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);box-shadow:none;border:0}
${S} .brand-text strong{font:600 14px/1.35 var(--sans);color:${CR}}
${S} .brand-text span{font:400 14px/1.35 var(--sans);color:${MU}}
html${S}${S} .footer{position:absolute;left:0;right:0;top:662px;bottom:auto;width:auto;height:58px;margin:0;padding:0 42px;border-top:1px solid rgba(255,243,230,.28);background:${BG};display:flex;justify-content:space-between;align-items:center;font:400 14px/1.3 var(--sans);color:${MU};z-index:6}
${S} .ttl{font-family:var(--display);font-weight:400;line-height:1.38;color:${CR};letter-spacing:0}
${S} .copy{position:absolute}
${S} .copy p{font-size:19px;line-height:1.55;color:#eadff2;margin-top:22px}
${S} .eyebrow{display:block;font:400 14px/1.35 "Limelight",cursive;letter-spacing:.16em;color:${GO};margin-bottom:18px}
${S} .num{font:400 1em/1.05 "Limelight",cursive;color:${GO}}
${S} .g1 .copy{left:56px;top:94px;width:410px}
${S} .g1 .ttl{font-size:88px;line-height:1.34}
${S} .g1 .copy p{width:385px}
${S} .g1 .meta{left:56px;top:588px;width:390px;padding-top:11px;border-top:2px solid ${PK};font-size:16px;line-height:1.32;color:${MU}}
${S} .g2 .copy{left:56px;top:84px;width:410px}
${S} .g2 .ttl{font-size:48px}
${S} .g2 .copy p{width:355px}
${S} .spec{position:absolute;width:184px;line-height:1.25}
${S} .spec i{display:inline-block;width:14px;height:14px;margin-right:7px;background:var(--c);vertical-align:-1px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
${S} .spec b{display:inline-block;font:600 18px/1.35 var(--sans);color:${CR};margin-left:0;vertical-align:top}
${S} .spec small{display:block;font:400 14px/1.38 var(--sans);color:${MU};margin-left:21px;margin-top:1px}
${S} .spec.l1{left:48px;top:318px;--c:${CR}}${S} .spec.l2{left:48px;top:398px;--c:${PK}}${S} .spec.l3{left:48px;top:478px;--c:${GO}}
${S} .spec.r1{left:1036px;top:230px;--c:${TL}}${S} .spec.r2{left:1036px;top:356px;--c:${VI}}${S} .spec.r3{left:1036px;top:482px;--c:${GO}}
${S} .g3 .copy{left:56px;top:76px;width:425px}
${S} .g3 .ttl{font-size:48px}
${S} .g3 .copy p{width:370px}
${S} .tubeState{left:56px;top:306px;width:390px;display:flex;align-items:baseline;gap:12px;border-bottom:2px solid ${PK};padding-bottom:5px}
${S} .tubeState .num{font-size:54px;color:${GO}}
${S} .tubeState b{font:600 19px/1.35 var(--sans);color:${CR}}
${S} .tubeState em{font:500 16px/1.35 var(--sans);font-style:normal;color:${TL};margin-left:auto}
${S} .zones{left:56px;top:376px;width:412px}
${S} .zone{display:grid;grid-template-columns:74px 1fr;gap:4px 12px;padding:10px 0;border-top:1px solid rgba(255,243,230,.24);color:${MU}}
${S} .zone b{font:400 20px/1.3 "Limelight",cursive;color:${GO}}
${S} .zone strong{font:600 18px/1.35 var(--sans);color:${CR}}
${S} .zone small{font:400 14px/1.3 var(--sans);color:${MU}}
${S} .zone.on{border-top-color:${PK};color:${CR}}
${S} .zone.on strong{color:${PK}}
${S} .dial{position:absolute;left:1154px;top:500px;width:84px;height:84px;border-radius:50%;background:${GO};border:6px solid ${CR};box-shadow:0 0 0 8px rgba(255,181,46,.18),inset 0 0 0 4px ${PK};cursor:grab;touch-action:none;z-index:4}
${S} .dial::before,.dial::after{content:"";position:absolute;background:${BG};border-radius:2px}
${S} .dial::before{left:34px;top:8px;width:4px;height:62px}
${S} .dial::after{left:8px;top:34px;width:62px;height:4px}
${S} .dial:focus-visible{outline:3px solid ${TL};outline-offset:5px}
${S} .g4 .copy{left:56px;top:84px;width:430px}
${S} .g4 .ttl{font-size:50px}
${S} .g4 .copy p{width:370px}
${S} .roselabel{left:56px;top:330px;width:350px;display:grid;grid-template-columns:116px 1fr;gap:4px 14px;align-items:center;border-top:2px solid ${TL};padding-top:10px}
${S} .roselabel .num{font-size:72px;color:${TL}}
${S} .roselabel b{display:block;font:600 18px/1.4 var(--sans);color:${CR}}
${S} .roselabel span{display:block;font:400 15px/1.45 var(--sans);color:${MU}}
${S} .g5 .copy{left:56px;top:82px;width:390px}
${S} .g5 .ttl{font-size:48px}
${S} .g5 .copy p{width:340px}
${S} .dinfo{left:56px;top:312px;width:355px;border-top:2px solid ${GO};padding-top:8px}
${S} .dinfo .num{display:block;font-size:68px;line-height:1.18;color:${GO}}
${S} .dinfo strong{display:block;font:600 22px/1.35 var(--sans);color:${CR};margin-top:12px}
${S} .dinfo p{font-size:16px;line-height:1.45;color:${MU};margin-top:3px}
${S} .distUI{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .distbtn{position:absolute;width:150px;height:150px;padding:0;border-radius:50%;border:2px solid rgba(255,243,230,.26);background:transparent;color:${CR};pointer-events:auto;cursor:pointer;box-shadow:0 0 0 0 rgba(255,181,46,0);transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
${S} .distbtn span{position:absolute;right:5px;bottom:5px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#130820;border:2px solid rgba(255,243,230,.58);font:400 14px/1 "Limelight",cursive;color:${CR}}
${S} .distbtn[aria-pressed=true]{border-color:${GO};box-shadow:0 0 0 5px rgba(255,181,46,.22),inset 0 0 24px rgba(255,181,46,.12);transform:translateY(-4px)}
${S} .distbtn[aria-pressed=true] span{background:${GO};color:${BG};border-color:${CR}}
${S} .distbtn:focus-visible{outline:3px solid ${TL};outline-offset:6px}
${S} .g6 .copy{left:56px;top:82px;width:395px}
${S} .g6 .ttl{font-size:50px}
${S} .g6 .copy p{width:350px}
${S} .mixlist{left:56px;top:304px;width:360px}
${S} .mixrow{display:grid;grid-template-columns:52px 1fr 66px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid rgba(255,243,230,.25);font-size:17px;color:${CR}}
${S} .mixrow i{display:block;height:10px;background:var(--c)}
${S} .mixrow b{font:400 26px/1 "Limelight",cursive;color:var(--c);text-align:right}
${S} .g7 .copy{left:56px;top:80px;width:430px}
${S} .g7 .ttl{font-size:48px}
${S} .g7 .copy p{width:360px}
${S} .plabel{position:absolute;font:600 17px/1.4 var(--sans);padding-top:6px;border-top:2px solid var(--c);color:${CR};width:122px}
${S} .plabel.l{left:520px;top:84px;--c:${TL}}
${S} .plabel.r{left:770px;top:84px;--c:${PK}}
${S} .g8 .copy{left:56px;top:106px;width:430px}
${S} .g8 .ttl{font-size:96px;line-height:1.34}
${S} .g8 .copy p{width:340px}
${S} .g8 .closing{left:56px;top:520px;width:330px;padding-top:10px;border-top:2px solid ${TL};font-size:16px;line-height:1.45;color:${MU}}
@media(max-width:720px){
  html${S}${S} .header{order:1;left:auto;top:auto;position:relative;padding:16px 20px 8px;background:${BG}}
  ${S} .kl-cv{order:2;position:relative;width:100%;height:auto;aspect-ratio:16/9}
  ${S} .content{order:3;padding-bottom:12px;background:${BG}}
  html${S}${S} .footer{order:4;position:relative;inset:auto;width:auto;height:auto;min-height:52px;padding:12px 20px;background:${BG};gap:14px}
  ${S} .copy,${S} .g1 .copy,${S} .g2 .copy,${S} .g3 .copy,${S} .g4 .copy,${S} .g5 .copy,${S} .g6 .copy,${S} .g7 .copy,${S} .g8 .copy{top:auto!important;left:auto!important;right:auto!important;width:auto!important}
  ${S} .ttl,${S} .g1 .ttl,${S} .g8 .ttl{font-size:35px!important;line-height:1.38}
  ${S} .copy p{width:auto!important}
  ${S} .g1 .meta,${S} .tubeState,${S} .zones,${S} .roselabel,${S} .dinfo,${S} .mixlist,${S} .g8 .closing{position:relative!important;inset:auto!important;width:auto!important;margin-top:14px}
  ${S} .spec{position:relative!important;inset:auto!important;width:auto!important;margin-top:10px}
  ${S} .dial{position:relative!important;left:auto!important;top:auto!important;margin:18px auto 0}
  ${S} .distUI{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 10px;padding:16px 22px!important;pointer-events:auto}
  ${S} .distbtn{position:relative!important;left:auto!important;top:auto!important;width:78px!important;height:78px!important;justify-self:center;transform:none!important;border-color:rgba(255,243,230,.42)}
  ${S} .distbtn span{right:2px;bottom:2px;width:28px;height:28px;font-size:14px}
  ${S} .plabel{position:relative!important;inset:auto!important;display:inline-block;margin:10px 12px 0 0}
}
`,
  slides: [
    s(1, "เทศกาล", `
<div class="copy" data-animate><span class="eyebrow">KALEIDOSCOPE NIGHT · 2570</span><h1 class="ttl" data-words>สีหมุน<br>เป็นเรื่องเดียว</h1><p>เทศกาลแก้วสีคืนเดียว 12 ซีกกระจก และคนทั้งลาน</p></div>
<div class="meta" data-animate>22 พฤษภาคม 2570 · ลานแก้วกลางเมือง<br>18:00–23:00 · เข้าฟรี</div>`),
    s(2, "หนึ่งซีก", `
<div class="copy" data-animate><h2 class="ttl" data-words>ชิ้นเดียว<br>สร้างทั้งลวดลาย</h2><p>ซีกกระจกหนึ่งชิ้นถูกตัดเป็นสิบสองส่วน แต่ละส่วนสะท้อนสีและแสงต่างกัน</p></div>
<div class="spec l1" data-animate><i></i><b>กระจกใส</b><small>สะท้อนแสงครบไม่เปลี่ยนสี</small></div>
<div class="spec l2" data-animate><i></i><b>แก้วชมพู</b><small>ให้โทนเช้าที่อบอุ่น</small></div>
<div class="spec l3" data-animate><i></i><b>แก้วอำพัน</b><small>สว่างเมื่อผ่านไฟทอง</small></div>
<div class="spec r1" data-animate><i></i><b>สีทะเล</b><small>พาดเส้นเย็นระหว่างซีก</small></div>
<div class="spec r2" data-animate><i></i><b>แก้วม่วง</b><small>สร้างเงาลึกด้านใน</small></div>
<div class="spec r3" data-animate><i></i><b>ขอบทอง</b><small>คุมขอบทุกชิ้นให้คม</small></div>`),
    s(3, "หมุนท่อ", `
<div class="copy" data-animate><h2 class="ttl" data-words>หมุนท่อ<br>แล้วโซนเปลี่ยน</h2><p>ทุก 120 องศา จะเปลี่ยนจังหวะดนตรีและสีของทั้งสิบสองซีก</p></div>
<div class="tubeState" data-animate><b class="num" id="klAngle">30°</b><b id="klZone">โซน 1 · เปิดเบา</b><em id="klMood">6 เวที</em></div>
<div class="zones" id="klZones"><div class="zone on"><b>01</b><div><strong>เปิดเบา</strong><small>18:00–19:30 · ลานประตู</small></div></div><div class="zone"><b>02</b><div><strong>จังหวะสว่าง</strong><small>19:30–21:15 · สวนแสง</small></div></div><div class="zone"><b>03</b><div><strong>แสงดึก</strong><small>21:15–23:00 · โรงสี</small></div></div></div>
<div class="dial" id="klDial" role="slider" tabindex="0" aria-label="หมุนท่อคาไลโดสโคป"></div>`),
    s(4, "สิบสองกลีบ", `
<div class="copy" data-animate><h2 class="ttl" data-words>สิบสองกลีบ<br>คือสิบสองชั่วโมง</h2><p>ชั่วโมงที่เตรียมงานยังมืด ชั่วโมงแสดงสว่างขึ้นตามลำดับรอบวง</p></div>
<div class="roselabel" data-animate><b class="num">12</b><div><b>ชั่วโมงในหนึ่งวัน</b><span>12:00–17:00 ซ้อมเปิดเวที<br>18:00–23:00 โปรแกรมแสดงจริง</span></div></div>`),
    s(5, "ห้าย่าน", `
<div class="copy" data-animate><h2 class="ttl" data-words>ห้าย่าน<br>คนละลวดลาย</h2><p>แต่ละย่านมีจำนวนแฉกและสีต่างกัน เลือกหนึ่งวงเพื่อขยายดูแพตเทิร์น</p></div>
<div class="dinfo" data-animate><b class="num" id="klNo">01</b><strong id="klName">ลานประตู</strong><p id="klDesc">ห้ากลีบกว้าง วงนอกสีชมพูตัดทอง · 5 แฉก</p></div>
<div class="distUI" id="klDist">${distBtns}</div>`),
    s(6, "ขวดสี", `
<div class="copy" data-animate><h2 class="ttl" data-words>สีต่างกัน<br>อยู่ในขวดเดียว</h2><p>ผู้ชม 100 ชิ้นสีในตัวอย่างถูกนับรวมเป็นหนึ่งภาพ ไม่มีสีใดหายไป</p></div>
<div class="mixlist" data-animate><div class="mixrow" style="--c:${PK}"><i></i>ครอบครัว<b>42%</b></div><div class="mixrow" style="--c:${GO}"><i></i>นักเรียน<b>27%</b></div><div class="mixrow" style="--c:${TL}"><i></i>นักสะสม<b>18%</b></div><div class="mixrow" style="--c:${VI}"><i></i>ผู้ผ่านทาง<b>13%</b></div></div>`),
    s(7, "เส้นกระจก", `
<div class="copy" data-animate><h2 class="ttl" data-words>วางแผนซ้าย<br>เห็นผลขวา</h2><p>เส้นกระจกกลางภาพสะท้อนแผนที่เขียนไว้ ให้กลายเป็นแสงสีที่เห็นจริงในคืนงาน</p></div>
<div class="plabel l" data-animate>แบบร่าง</div><div class="plabel r" data-animate>แสงจริง</div>`),
    s(8, "ปิดงาน", `
<div class="copy" data-animate><h1 class="ttl" data-words>เก็บแสงไว้<br>แล้วไปต่อ</h1><p>เมื่อท่อหยุดหมุน เศษแก้วทุกชิ้นก็กลับมารวมกันที่ก้นหลอด ขอบคุณที่มาร่วมคืนนี้</p></div>
<div class="closing" data-animate>แล้วพบกันใหม่ 21 พฤษภาคม 2571<br>ลานแก้วกลางเมือง</div>`),
  ].join("\n"),
  script: liveJs + String.raw`
{
const BG='#1a0b2e',PK='#ff4f8b',GO='#ffb52e',TL='#27d3c3',VI='#7a4dff',CR='#fff3e6',MU='#d7c9e5';
const cols=[PK,GO,TL,VI,CR];
const D=[{n:'ลานประตู',ray:5,desc:'ห้ากลีบกว้าง วงนอกสีชมพูตัดทอง · 5 แฉก'},{n:'เรือนแก้ว',ray:6,desc:'หกกลีบมน สีทองและคราม · 6 แฉก'},{n:'สวนแสง',ray:7,desc:'เจ็ดเพชรเรียงเป็นวง มีเส้นทะเล · 7 แฉก'},{n:'โรงสี',ray:8,desc:'แปดกลีบซ้อน สลับชมพูกับม่วง · 8 แฉก'},{n:'ท่าเรือ',ray:10,desc:'สิบรัศมีถี่ เปิดช่องท้องฟ้า · 10 แฉก'}];
const ROSE=[
 {n:5,k:0,c:[PK,GO,CR,TL]},
 {n:6,k:1,c:[TL,GO,PK,CR]},
 {n:7,k:2,c:[GO,PK,TL,VI]},
 {n:8,k:3,c:[VI,PK,GO,CR]},
 {n:10,k:4,c:[TL,GO,PK,VI]}
];
const ARC=[[550,488],[700,438],[850,412],[1000,438],[1150,488]];
const layers=[
 {pct:13,c:VI,n:2},
 {pct:18,c:TL,n:2},
 {pct:27,c:GO,n:3},
 {pct:42,c:PK,n:4}
];
const rnd=live.rand(83);
const fall=Array.from({length:10},(_,i)=>({x:rnd(),a:rnd()*6.28,s:.72+rnd()*.55,c:cols[i%5],d:rnd(),o:i}));
let rot=30,zone=0,pick=0;
const cv=n=>document.querySelector('.kl-cv[data-scene="'+n+'"]');
const redraw=n=>{const x=cv(n);if(x&&x.redraw)x.redraw()};
function vadd(a,b){return[a[0]+b[0],a[1]+b[1]]}
function vmix(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
function vsub(a,b){return[a[0]-b[0],a[1]-b[1]]}
function vperp(a){return[-a[1],a[0]]}
function norm(a){const m=Math.hypot(a[0],a[1])||1;return[a[0]/m,a[1]/m]}
function path(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()}
function glassFacet(c,pts,col,alpha=1){
 if(!pts||pts.length<3)return;
 let cx=0,cy=0,minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;
 for(const p of pts){cx+=p[0];cy+=p[1];minx=Math.min(minx,p[0]);maxx=Math.max(maxx,p[0]);miny=Math.min(miny,p[1]);maxy=Math.max(maxy,p[1])}
 cx/=pts.length;cy/=pts.length;const dim=Math.max(maxx-minx,maxy-miny);
 c.save();c.globalAlpha*=alpha;
 /* contact shadow, transparent body and one bright refractive face */
 c.fillStyle='rgba(8,3,18,.36)';path(c,pts.map(p=>[p[0]+4,p[1]+5]));c.fill();
 c.fillStyle=col;path(c,pts);c.fill();
 if(pts.length>=4){path(c,[pts[2],pts[3],[cx,cy]]);c.fillStyle='rgba(255,255,255,.24)';c.fill();}
 /* inner pane and polished edge, then a refraction streak */
 const inner=pts.map(p=>[cx+(p[0]-cx)*.74,cy+(p[1]-cy)*.74]);
 path(c,inner);c.fillStyle='rgba(255,255,255,.1)';c.fill();c.strokeStyle='rgba(255,243,230,.46)';c.lineWidth=Math.max(.8,Math.min(2,dim*.02));c.stroke();
 if(pts.length>=4){const a=vmix(pts[0],pts[1],.28),b=vmix(pts[3],pts[2],.72);c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=Math.max(.8,Math.min(3.2,dim*.038));c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();if(dim>38){const a2=vmix(pts[0],pts[1],.54),b2=vmix(pts[3],pts[2],.48);c.strokeStyle='rgba(255,243,230,.2)';c.lineWidth=Math.max(.7,Math.min(2,dim*.022));c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke();}}
 path(c,pts);c.strokeStyle='rgba(255,243,230,.7)';c.lineWidth=Math.max(1,Math.min(2.4,dim*.022));c.stroke();
 if(dim>18){const gx=pts[0][0]*.72+cx*.28,gy=pts[0][1]*.72+cy*.28;c.fillStyle='rgba(255,255,255,.76)';c.beginPath();c.arc(gx,gy,Math.max(1.2,Math.min(3.2,dim*.038)),0,7);c.fill();}
 c.restore();
}
function shard(c,x,y,w,h,a,col,alpha=1){
 const q=[[-w*.42,-h*.5],[w*.48,-h*.28],[w*.34,h*.5],[-w*.5,h*.26]],cs=Math.cos(a),sn=Math.sin(a);
 glassFacet(c,q.map(p=>[x+p[0]*cs-p[1]*sn,y+p[0]*sn+p[1]*cs]),col,alpha);
}
function eye(c,w,h,cx,cy,r,t,o={}){
 const u=Math.min(w,h)/720;r=Math.max(18,r*u);cx*=w/1280;cy*=h/720;
 const colsZ=o.zone===1?[TL,GO,PK,CR]:o.zone===2?[VI,PK,GO,TL]:[PK,GO,TL,VI];
 c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();
 const g=c.createRadialGradient(cx-r*.3,cy-r*.35,r*.08,cx,cy,r);g.addColorStop(0,'#3b1c5d');g.addColorStop(.62,'#1d0c3c');g.addColorStop(1,'#0f0620');c.fillStyle=g;c.fillRect(cx-r,cy-r,r*2,r*2);
 const rr=r*(o.rot??0),n=o.wedges??12,tau=6.2831853;
 for(let k=0;k<n;k++){
  const a=rr+k*tau/n,span=tau/n;
  for(let j=0;j<5;j++){
   const q=a+(j-2)*span*.17,rad=r*(.18+j*.145),ww=r*(.19-j*.018),hh=r*(.3-j*.025),co=colsZ[(k+j)%4];
   shard(c,cx+Math.cos(q)*rad,cy+Math.sin(q)*rad,ww,hh,q+span*.5,co,.74+.2*Math.sin(t*.6+k+j));
   if(j%2===0)shard(c,cx-Math.cos(q)*rad,cy-Math.sin(q)*rad,ww*.56,hh*.48,q+span*.5+2.9,co,.5);
  }
  const q=a+span*.5;
  c.strokeStyle='rgba(255,243,230,.18)';c.lineWidth=Math.max(1,r*.006);c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(q)*r*.96,cy+Math.sin(q)*r*.96);c.stroke();
 }
 for(const f of [.28,.54,.79]){c.strokeStyle='rgba(255,243,230,'+(f===.79?.3:.2)+')';c.lineWidth=Math.max(1,r*.009);c.beginPath();c.arc(cx,cy,r*f,0,7);c.stroke()}
 for(let i=0;i<12;i++){const a=i*tau/12+rr*.35;c.strokeStyle='rgba(255,243,230,.32)';c.lineWidth=Math.max(1,r*.01);c.beginPath();c.moveTo(cx+Math.cos(a)*r*.84,cy+Math.sin(a)*r*.84);c.lineTo(cx+Math.cos(a)*r*.91,cy+Math.sin(a)*r*.91);c.stroke();}
 const rg=c.createRadialGradient(cx-r*.65,cy-r*.7,2,cx-r*.65,cy-r*.7,r*.75);rg.addColorStop(0,'rgba(255,243,230,.42)');rg.addColorStop(.45,'rgba(255,243,230,.05)');rg.addColorStop(1,'rgba(255,243,230,0)');c.fillStyle=rg;c.fillRect(cx-r,cy-r,r*2,r*2);
 c.restore();
 c.strokeStyle='#080313';c.lineWidth=r*.06;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
 c.strokeStyle=GO;c.lineWidth=Math.max(2,r*.014);c.beginPath();c.arc(cx,cy,r*1.01,0,7);c.stroke();
 for(let i=0;i<38;i++){const a=i*6.2831853/38;c.save();c.translate(cx+Math.cos(a)*r*1.055,cy+Math.sin(a)*r*1.055);c.rotate(a);c.fillStyle=i%4?GO:CR;c.fillRect(-r*.012,-r*.032,r*.024,r*.064);c.restore()}
 for(let i=0;i<12;i++){const a=i*tau/12+t*.015;c.fillStyle=i%3?'rgba(255,243,230,.78)':'rgba(255,181,46,.86)';c.beginPath();c.arc(cx+Math.cos(a)*r*.86,cy+Math.sin(a)*r*.86,Math.max(2,r*.026),0,7);c.fill();}
 if(o.marks){for(const m of o.marks){const a=rr+m.a;c.strokeStyle=m.c;c.lineWidth=Math.max(3,r*.024);c.beginPath();c.arc(cx,cy,r*1.13,a,a+m.n);c.stroke();}}
}
function drawWedge(c,cx,cy,len,t){
 const half=.34,r0=38,bands=6,colsN=2,u=Math.min(c.w||1280,1280)/720;
 const pal=[CR,PK,GO,TL,VI,GO];
 const at=(r,a)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];
 c.save();
 /* a dark glass mirror bed, then twelve large cut pieces */
 c.fillStyle='rgba(8,3,18,.45)';path(c,[at(r0,-half),at(len,-half),at(len,half),at(r0,half)]);c.fill();
 c.fillStyle='#130822';path(c,[at(r0,-half),at(len,-half),at(len,half),at(r0,half)]);c.fill();
 for(let j=0;j<bands;j++)for(let s=0;s<colsN;s++){
  const ra=r0+(len-r0)*j/bands+3,rb=r0+(len-r0)*(j+1)/bands-3;
  const aa=-half+s*(half*2/colsN)+.012,ab=-half+(s+1)*(half*2/colsN)-.012;
  const pts=[[...at(ra,aa)],[...at(rb,aa)],[...at(rb,ab)],[...at(ra,ab)]];
  const glint=.86+.1*Math.sin(t*.75+j*1.4+s*2.1);
  glassFacet(c,pts,pal[j],glint);
  const lab=at((ra+rb)*.5,(aa+ab)*.5);
  c.save();c.translate(lab[0],lab[1]);c.rotate((aa+ab)*.5);c.fillStyle='rgba(26,11,46,.82)';c.font='400 16px Limelight,cursive';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+(j+1),0,0);c.restore();
 }
 /* pale mirror edges and a gold catch on the outer rim */
 for(const a of [-half,0,half]){c.strokeStyle=a===0?'rgba(255,243,230,.9)':'rgba(255,181,46,.78)';c.lineWidth=a===0?4:5;c.beginPath();c.moveTo(...at(8,a));c.lineTo(...at(len,a));c.stroke();}
 c.strokeStyle=GO;c.lineWidth=6;c.beginPath();c.arc(cx,cy,len,-half,half);c.stroke();
 c.strokeStyle=CR;c.lineWidth=2;c.beginPath();c.arc(cx,cy,len*.975,-half*.86,half*.86);c.stroke();
 c.strokeStyle='rgba(255,255,255,.34)';c.lineWidth=8;c.beginPath();c.arc(cx,cy,len*.55,-.28,-.08);c.stroke();
 for(let i=0;i<=12;i++){const a=-half+i*2*half/12,ll=i%3?7:13;c.strokeStyle=i%3?'rgba(255,243,230,.56)':CR;c.lineWidth=i%3?1.5:2.2;c.beginPath();c.moveTo(cx+Math.cos(a)*(len-4),cy+Math.sin(a)*(len-4));c.lineTo(cx+Math.cos(a)*(len-4-ll),cy+Math.sin(a)*(len-4-ll));c.stroke();}
 c.fillStyle='rgba(255,243,230,.8)';c.beginPath();c.arc(cx+Math.cos(-.12)*len*.84,cy+Math.sin(-.12)*len*.84,7,0,7);c.fill();
 c.restore();
}
function petalPts(cx,cy,a,r,w1,w2,tipOff=0){
 const d=[Math.cos(a),Math.sin(a)],p=vperp(d),r0=r*.15,rm=r*.52,rt=r*.91;
 return [[cx+d[0]*r0,cy+d[1]*r0],[cx+d[0]*rm+p[0]*w1,cy+d[1]*rm+p[1]*w1],[cx+d[0]*rt+p[0]*tipOff,cy+d[1]*rt+p[1]*tipOff],[cx+d[0]*rm-p[0]*w1,cy+d[1]*rm-p[1]*w1]];
}
function miniRose(c,cx,cy,r,cfg,t,sel){
 const n=cfg.n,k=cfg.k,tau=6.2831853;
 c.save();
 const g=c.createRadialGradient(cx-r*.3,cy-r*.35,r*.05,cx,cy,r);g.addColorStop(0,'#3b1c5d');g.addColorStop(.65,'#1b0b36');g.addColorStop(1,'#0f061d');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*.95,0,7);c.fill();
 for(let i=0;i<n;i++){
  const a=i*tau/n+Math.sin(t*.2+i*.7)*.025,co=cfg.c[i%cfg.c.length],co2=cfg.c[(i+1)%cfg.c.length];
  if(k===0){
   glassFacet(c,petalPts(cx,cy,a,r,r*.15,r*.04),co,.9+.06*Math.sin(t*.6+i));
  }else if(k===1){
   const d=[Math.cos(a),Math.sin(a)],p=vperp(d),r0=r*.18,rm=r*.68,rt=r*.9;
   const q=[[cx+d[0]*r0,cy+d[1]*r0],[cx+d[0]*rm+p[0]*r*.18,cy+d[1]*rm+p[1]*r*.18],[cx+d[0]*rt+p[0]*r*.14,cy+d[1]*rt+p[1]*r*.14],[cx+d[0]*rt-p[0]*r*.14,cy+d[1]*rt-p[1]*r*.14],[cx+d[0]*rm-p[0]*r*.18,cy+d[1]*rm-p[1]*r*.18]];
   glassFacet(c,q,co,.88);
  }else if(k===2){
   const d=[Math.cos(a),Math.sin(a)],p=vperp(d),r0=r*.16,rm=r*.5,rt=r*.94;
   glassFacet(c,[[cx+d[0]*r0,cy+d[1]*r0],[cx+d[0]*rm+p[0]*r*.19,cy+d[1]*rm+p[1]*r*.19],[cx+d[0]*rt,cy+d[1]*rt],[cx+d[0]*rm-p[0]*r*.19,cy+d[1]*rm-p[1]*r*.19]],co,.9);
  }else if(k===3){
   glassFacet(c,petalPts(cx,cy,a,r,r*.09,r*.015),co,.86);
   glassFacet(c,petalPts(cx,cy,a+.2,r*.62,r*.18,r*.05),co2,.58);
   glassFacet(c,petalPts(cx,cy,a-.2,r*.62,r*.18,r*.05),co,.52);
  }else{
   glassFacet(c,petalPts(cx,cy,a,r,r*.075,r*.01),co,.88+.08*Math.sin(t*.55+i));
   const rr=r*.68;c.fillStyle=co2;c.beginPath();c.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,r*.105,0,7);c.fill();c.strokeStyle='rgba(255,243,230,.66)';c.lineWidth=1.2;c.stroke();
  }
 }
 for(let i=0;i<n;i++){
  const a=i*tau/n+1.2+t*.012,rr=r*(k===4?.32:.38);
  const d=[Math.cos(a),Math.sin(a)],p=vperp(d);
  glassFacet(c,[[cx+d[0]*rr-p[0]*r*.1,cy+d[1]*rr-p[1]*r*.1],[cx+d[0]*(rr+r*.14),cy+d[1]*(rr+r*.14)],[cx+d[0]*rr+p[0]*r*.1,cy+d[1]*rr+p[1]*r*.1],[cx+d[0]*(rr-r*.1),cy+d[1]*(rr-r*.1)]],cfg.c[(i+1)%cfg.c.length],.66);
 }
 const core=r*.23;c.fillStyle='#160922';c.strokeStyle=CR;c.lineWidth=Math.max(1.5,r*.025);c.beginPath();for(let i=0;i<n;i++){const a=i*tau/n,rr=i%2?core*.62:core;const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill();c.stroke();
 c.fillStyle=GO;c.beginPath();c.arc(cx,cy,core*.34,0,7);c.fill();
 /* glass rim and refraction halo */
 c.strokeStyle=sel?GO:'rgba(255,243,230,.7)';c.lineWidth=sel?Math.max(4,r*.055):Math.max(2,r*.022);c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
 if(sel){c.strokeStyle='rgba(255,181,46,.34)';c.lineWidth=Math.max(6,r*.09);c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();}
 c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=Math.max(1.3,r*.022);c.beginPath();c.arc(cx,cy,r*.82,-2.35,-.95);c.stroke();
 const hg=c.createLinearGradient(cx-r,cy-r,cx+r*.25,cy+r*.4);hg.addColorStop(0,'rgba(255,255,255,.3)');hg.addColorStop(.42,'rgba(255,255,255,.04)');hg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=hg;c.beginPath();c.arc(cx-r*.16,cy-r*.2,r*.5,0,7);c.fill();
 c.restore();
}
const scenes={};
scenes[1]=function(c,w,h,t){
 const u=Math.min(w,h)/720;
 c.fillStyle='rgba(0,0,0,0)';c.fillRect(0,0,w,h);
 c.save();c.beginPath();c.rect(0,0,w,h-58*u);c.clip();
 eye(c,w,h,886,318,380,t,{rot:t*.04,zone:0});
 c.restore();
};
scenes[2]=function(c,w,h,t){
 const u=Math.min(w,h)/720;
 const g=c.createRadialGradient(w*.62,h*.46,0,w*.62,h*.46,w*.48);g.addColorStop(0,'rgba(122,77,255,.2)');g.addColorStop(.55,'rgba(255,79,139,.055)');g.addColorStop(1,'rgba(26,11,46,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
 drawWedge(c,w*.4,h*.5,520*u,t);
 /* the wedge is exactly 520px on the 1280 stage and each of its 6 bands has 2 glass pieces. */
};
scenes[3]=function(c,w,h,t){
 eye(c,w,h,865,335,280,t,{rot:rot*.0175+(live.still()?0:t*.045),zone,w:12,marks:[{a:0,n:2.094,c:PK},{a:2.094,n:2.094,c:GO},{a:4.189,n:2.094,c:TL}]});
 const u=Math.min(w,h)/720,cxs=w*.9,cy=h*.76;c.strokeStyle=GO;c.lineWidth=3;c.beginPath();c.moveTo(w*.81,h*.58);c.quadraticCurveTo(w*.88,h*.68,cxs,cy);c.stroke();
 const ex=865*w/1280,ey=335*h/720,er=280*u*1.17;
 for(const [a0,a1,co] of [[-2.52,-1.62,PK],[-1.42,-.52,GO],[-.32,.6,TL]]){c.strokeStyle=co;c.lineWidth=5;c.beginPath();c.arc(ex,ey,er,a0,a1);c.stroke();}
};
scenes[4]=function(c,w,h,t){
 const u=Math.min(w,h)/720,cx=w*.69,cy=h*.47,R=254*u,tau=6.2831853;
 c.fillStyle='rgba(9,3,20,.5)';c.beginPath();c.arc(cx,cy,R*1.1,0,7);c.fill();
 c.strokeStyle='rgba(255,181,46,.36)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,R*1.05,0,7);c.stroke();
 for(let i=0;i<12;i++){
  const hh=12+i,a=-Math.PI/2+i*tau/12,act=hh>=18,co=act?[PK,GO,TL][i%3]:VI,co2=act?CR:TL;
  const pts=petalPts(cx,cy,a,R,R*(act?.16:.135),R*(act?.07:.045));
  glassFacet(c,pts,co,act?.92:.42+0.05*Math.sin(t*.5+i));
  if(act)glassFacet(c,petalPts(cx,cy,a,R*.64,R*.065,R*.022),co2,.45+.1*Math.sin(t*.7+i));
  const lx=cx+Math.cos(a)*R*1.14,ly=cy+Math.sin(a)*R*1.14;
  c.fillStyle=act?CR:MU;c.font='400 17px Limelight,cursive';c.textAlign='center';c.textBaseline='middle';c.fillText(hh,lx,ly);
 }
 for(let i=0;i<24;i++){const a=-Math.PI/2+i*tau/24,ll=i%2?R*.025:R*.045;c.strokeStyle=i%2?'rgba(255,243,230,.28)':'rgba(255,181,46,.56)';c.lineWidth=i%2?1.2:2;c.beginPath();c.moveTo(cx+Math.cos(a)*R*1.18,cy+Math.sin(a)*R*1.18);c.lineTo(cx+Math.cos(a)*(R*1.18+ll),cy+Math.sin(a)*(R*1.18+ll));c.stroke();}
 for(let i=0;i<12;i++){const a=i*tau/12+t*.012;const rr=R*.3;c.fillStyle=i%3?PK:GO;c.beginPath();c.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,R*.075,0,7);c.fill();c.strokeStyle=CR;c.lineWidth=1.4;c.stroke();}
 c.fillStyle=PK;c.beginPath();c.arc(cx,cy,R*.14,0,7);c.fill();c.fillStyle=GO;c.beginPath();c.arc(cx,cy,R*.07,0,7);c.fill();c.strokeStyle=CR;c.lineWidth=2;c.beginPath();c.arc(cx,cy,R*.14,0,7);c.stroke();
};
scenes[5]=function(c,w,h,t){
 const u=Math.min(w,h)/720;
 for(let i=0;i<5;i++){
  const x=ARC[i][0]*w/1280,y=ARC[i][1]*h/720,r=75*u;
  miniRose(c,x,y,r,ROSE[i],t,i===pick);
 }
 const bx=w*.77,by=h*.285,br=108*u;
 c.strokeStyle='rgba(255,243,230,.24)';c.lineWidth=2;c.beginPath();c.arc(bx,by,br*1.05,0,7);c.stroke();
 miniRose(c,bx,by,br,ROSE[pick],t,true);
};
scenes[6]=function(c,w,h,t){
 const u=Math.min(w,h)/720,x0=w*.54,x1=w*.94,top=h*.13,bot=h*.85,cx=(x0+x1)*.5;
 c.fillStyle='rgba(8,3,18,.5)';c.beginPath();c.ellipse(cx,bot+10*u,(x1-x0)*.43,25*u,0,0,7);c.fill();
 const body=()=>{c.beginPath();c.moveTo(x0+32*u,top+62*u);c.bezierCurveTo(x0-7*u,top+128*u,x0-7*u,bot-56*u,x0+40*u,bot-14*u);c.quadraticCurveTo(cx,bot+15*u,x1-40*u,bot-14*u);c.bezierCurveTo(x1+7*u,bot-56*u,x1+7*u,top+128*u,x1-32*u,top+62*u);c.closePath()};
 const inner=()=>{c.beginPath();c.moveTo(x0+39*u,top+88*u);c.bezierCurveTo(x0+3*u,top+154*u,x0+5*u,bot-62*u,x0+46*u,bot-28*u);c.quadraticCurveTo(cx,bot+2*u,x1-46*u,bot-28*u);c.bezierCurveTo(x1-5*u,bot-62*u,x1-3*u,top+154*u,x1-39*u,top+88*u);c.closePath()};
 c.fillStyle='rgba(255,243,230,.08)';body();c.fill();c.strokeStyle='rgba(255,243,230,.76)';c.lineWidth=5;c.stroke();
 c.fillStyle='#211039';inner();c.fill();
 const innerBottom=bot-30*u,innerTop=top+86*u,innerH=innerBottom-innerTop;
 let yCur=innerBottom;
 c.save();inner();c.clip();
 for(const L of layers){
  const lh=innerH*L.pct/100,yt=yCur-lh,mid=(yt+yCur)*.5,gapY=5*u;
  c.fillStyle='rgba(255,243,230,.035)';c.fillRect(x0+20*u,yt,x1-x0-40*u,lh);
  const usable=x1-x0-92*u,cell=usable/L.n;
  for(let i=0;i<L.n;i++){
   const px=x0+46*u+i*cell+5*u,pw=cell-10*u,ph=lh-15*u,py=mid-ph*.5+Math.sin(t*.35+i+L.n)*1.2*u;
   const q=[[px+8*u,py+2*u],[px+pw-8*u,py],[px+pw-3*u,py+ph-2*u],[px+10*u,py+ph]];
   glassFacet(c,q,L.c,.92+.05*Math.sin(t*.5+i*1.7));
  }
  c.strokeStyle='rgba(255,243,230,.16)';c.lineWidth=1.5;c.beginPath();c.moveTo(x0+36*u,yt);c.lineTo(x1-36*u,yt);c.stroke();
  c.strokeStyle='rgba(255,181,46,.74)';c.lineWidth=2;c.beginPath();c.moveTo(x1-2*u,mid);c.lineTo(x1+17*u,mid);c.stroke();
  c.fillStyle=CR;c.font='600 16px Prompt,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(L.pct+'%',x1+23*u,mid);
  yCur=yt;
 }
 /* sedimented caustic at the bottom and glass wall reflections stay inside the vessel */
 const ca=c.createLinearGradient(0,innerBottom-40*u,0,innerBottom+15*u);ca.addColorStop(0,'rgba(255,255,255,0)');ca.addColorStop(1,'rgba(255,243,230,.2)');c.fillStyle=ca;c.fillRect(x0+34*u,innerBottom-40*u,x1-x0-68*u,55*u);
 c.restore();
 /* neck, lip and a thick inner bevel, then long reflected streaks on both walls */
 c.fillStyle='rgba(255,243,230,.09)';c.strokeStyle='rgba(255,243,230,.78)';c.lineWidth=5;c.beginPath();c.ellipse(cx,top+52*u,(x1-x0)*.25,19*u,0,0,7);c.fill();c.stroke();
 c.strokeStyle='rgba(255,243,230,.34)';c.lineWidth=2;c.beginPath();c.ellipse(cx,top+52*u,(x1-x0)*.2,12*u,0,0,7);c.stroke();
 c.strokeStyle=GO;c.lineWidth=4;c.beginPath();c.ellipse(cx,top+34*u,(x1-x0)*.22,16*u,0,0,7);c.stroke();
 c.strokeStyle='rgba(255,243,230,.3)';c.lineWidth=2;c.beginPath();c.ellipse(cx,bot-13*u,(x1-x0)*.37,10*u,0,0,7);c.stroke();
 c.fillStyle='rgba(255,243,230,.11)';c.beginPath();c.moveTo(x0+22*u,top+112*u);c.quadraticCurveTo(x0+8*u,((top+bot)*.5),x0+34*u,bot-48*u);c.quadraticCurveTo(x0+28*u,((top+bot)*.5),x0+42*u,top+112*u);c.closePath();c.fill();
 c.strokeStyle='rgba(255,255,255,.48)';c.lineWidth=3;c.beginPath();c.moveTo(x0+23*u,top+118*u);c.quadraticCurveTo(x0+13*u,((top+bot)*.5),x0+38*u,bot-54*u);c.stroke();
 c.strokeStyle='rgba(255,255,255,.27)';c.lineWidth=2;c.beginPath();c.moveTo(x1-20*u,top+128*u);c.quadraticCurveTo(x1-7*u,((top+bot)*.5),x1-34*u,bot-64*u);c.stroke();
};

scenes[7]=function(c,w,h,t){
 const mx=w*.585,cy=h*.49,R=Math.min(w,h)*.34,u=Math.min(w,h)/720;
 c.strokeStyle=GO;c.lineWidth=5;c.beginPath();c.moveTo(mx,h*.1);c.lineTo(mx,h*.86);c.stroke();
 c.strokeStyle=CR;c.lineWidth=1.5;c.beginPath();c.moveTo(mx,h*.1);c.lineTo(mx,h*.86);c.stroke();
 for(let i=0;i<18;i++){const y=h*.12+i*h*.7/17;c.strokeStyle=i%3?GO:'rgba(255,243,230,.65)';c.lineWidth=i%3?2:3;c.beginPath();c.moveTo(mx-10*u,y);c.lineTo(mx+10*u,y);c.stroke();}
 c.save();c.beginPath();c.rect(0,0,mx,h);c.clip();c.strokeStyle=TL;c.lineWidth=2.2;
 for(let i=0;i<12;i++){const a=i*6.2831853/12+t*.018;c.beginPath();c.moveTo(mx,cy);c.lineTo(mx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke();}
 for(let k=1;k<=4;k++){c.beginPath();c.arc(mx,cy,R*k/4,0,7);c.stroke();}
 for(let i=0;i<12;i++){const a=i*.52+t*.01,rr=R*(.28+.5*((i*3)%5)/5);c.fillStyle='rgba(39,211,195,.24)';c.beginPath();c.arc(mx+Math.cos(a)*rr,cy+Math.sin(a)*rr,7*u,0,7);c.fill();}
 c.restore();
 c.save();c.beginPath();c.rect(mx,0,w-mx,h);c.clip();
 for(let k=0;k<12;k++){const a=k*6.2831853/12+t*.025;for(let j=0;j<4;j++){const rad=R*(.22+j*.2),q=a+j*.19;shard(c,mx+Math.cos(q)*rad,cy+Math.sin(q)*rad,34*u,58*u,q+1.4,[PK,GO,TL,VI,CR][(k+j)%5],.8);}}
 c.restore();
 c.strokeStyle='rgba(255,243,230,.58)';c.lineWidth=2;c.beginPath();c.arc(mx,cy,R*1.1,0,7);c.stroke();
 for(let i=0;i<12;i++){const a=i*6.2831853/12+t*.025,rr=R*.94;glassFacet(c,[[mx+Math.cos(a)*rr,cy+Math.sin(a)*rr-R*.03],[mx+Math.cos(a+.06)*rr,cy+Math.sin(a+.06)*rr],[mx+Math.cos(a)*rr,cy+Math.sin(a)*rr+R*.03],[mx+Math.cos(a-.06)*rr,cy+Math.sin(a-.06)*rr]],[PK,GO,TL,VI,CR][i%5],.9);}
 c.strokeStyle=GO;c.lineWidth=3;c.beginPath();c.moveTo(mx,h*.1);c.lineTo(mx,h*.86);c.stroke();
};
scenes[8]=function(c,w,h,t){
 const cx=w*.685,cy=h*.46,R=Math.min(w,h)*.4,u=Math.min(w,h)/720;
 c.fillStyle='rgba(8,3,18,.5)';c.beginPath();c.ellipse(cx,cy+R*.98,R*.78,R*.16,0,0,7);c.fill();
 /* the tube: a deep glass well with a gold outside band */
 c.fillStyle='#0f061d';c.strokeStyle='#080313';c.lineWidth=R*.075;c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.stroke();
 c.strokeStyle=GO;c.lineWidth=R*.028;c.beginPath();c.arc(cx,cy,R*.98,0,7);c.stroke();
 c.strokeStyle='rgba(255,243,230,.55)';c.lineWidth=R*.014;c.beginPath();c.arc(cx,cy,R*.9,3.45,5.45);c.stroke();
 c.save();c.beginPath();c.arc(cx,cy,R*.9,0,7);c.clip();
 for(let k=0;k<12;k++){
  const a=k*6.2831853/12+t*.016;
  for(let j=0;j<3;j++){const rr=R*(.34+j*.16),q=a+j*.22;shard(c,cx+Math.cos(q)*rr,cy+Math.sin(q)*rr,24*u,43*u,q+1.2,[PK,GO,TL,VI,CR][(k+j)%5],.2+.1*Math.sin(t*.4+k+j));}
 }
 /* thirty-two large pieces rest in four rows at the bottom of the tube */
 for(let i=0;i<32;i++){
  const layer=Math.floor(i/8),row=i%8,spread=R*(.7-layer*.065),arc=((row-3.5)/3.5)*spread;
  const bx=cx+arc,by=cy+R*.42+layer*R*.094+Math.sin(t*.36+i)*1.2*u;
  shard(c,bx,by,R*.15+layer*R*.008,R*.23+layer*R*.008,(row%3-1)*.4+layer*.14,[PK,GO,TL,VI,CR][(i+layer)%5],.93);
 }
 /* ten brighter pieces are still falling into the pile; in the still view they have landed */
 for(let i=0;i<fall.length;i++){
  const p=fall[i],startY=cy-R*.69,endY=cy+R*.49+(p.o%4)*R*.07;
  const u2=live.still()?1:Math.min(1,((t*.19+p.d*.53)%1));
  const sy=startY+(endY-startY)*live.ease(u2),sx=cx+(p.x*2-1)*R*.58+Math.sin(t*.5+i)*R*.025;
  if(sy<R*.08+cy+R)shard(c,sx,sy,R*.15*p.s,R*.23*p.s,p.a+t*.025,p.c,.92);
 }
 c.restore();
 for(let i=0;i<12;i++){const a=i*6.2831853/12;c.fillStyle=i%3?'rgba(255,243,230,.62)':'rgba(255,181,46,.78)';c.beginPath();c.arc(cx+Math.cos(a)*R*.98,cy+Math.sin(a)*R*.98,3+(i%3),0,7);c.fill();}
};
live.canvas('.kl-cv',function(c,w,h,t){if(!w||!h)return;c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);const n=Number(c.canvas.dataset.scene);if(scenes[n])scenes[n](c,w,h,t)},{rest:5,fit:true});
function setZone(v){rot=v;zone=Math.min(2,Math.floor(v/120));const z=zone;const zoneEl=document.getElementById('klZone'),ang=document.getElementById('klAngle'),mood=document.getElementById('klMood');if(ang)ang.textContent=v+'°';if(zoneEl)zoneEl.textContent=['โซน 1 · เปิดเบา','โซน 2 · จังหวะสว่าง','โซน 3 · แสงดึก'][z];if(mood)mood.textContent=['6 เวที','8 เวที','5 เวที'][z];const rows=[...document.querySelectorAll('#klZones .zone')];rows.forEach((r,i)=>r.classList.toggle('on',i===z));redraw(3);}
const dial=document.getElementById('klDial');if(dial)live.drag(dial,{label:'หมุนท่อคาไลโดสโคป',min:0,max:345,step:15,value:rot,axis:'turn',from:225,sweep:270,text:v=>'หมุน '+v+' องศา',input:v=>setZone(v)});
setZone(30);
const db=[...document.querySelectorAll('.distbtn')];const dEls=[document.getElementById('klNo'),document.getElementById('klName'),document.getElementById('klDesc')];
function showDist(i){pick=i;if(dEls[0])dEls[0].textContent='0'+(i+1);if(dEls[1])dEls[1].textContent=D[i].n;if(dEls[2])dEls[2].textContent=D[i].desc;redraw(5);}
if(db.length)live.pick('#klDist',showDist,0);
}
`,
};
