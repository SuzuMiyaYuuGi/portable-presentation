// Plan, slide by slide, in a 1280x720 world. The black room, rain window and blind slats are continuous;
// the window side and slat angle change every slide. One red object per slide. Hero boxes are kept in code comments.
// 1 Cover: window right, 9 beams leftward; detective silhouette + fedora x620..1280 y10..710. Red hatband.
// 2 Desk: overhead walnut desk x48..1232 y58..660; five clues at 490,710 / 860,190 / 745,345 / 380,470 / 690,510.
// 3 Torch: dark evidence board x68..805 y86..580; six clues at x135..685, pool radius 176; control x810..1210 y490..620.
// 4 Smoke: one smoke timeline x50..1230 y170..555 with five time pins; red matchbook x104 y520.
// 5 Line-up: height wall x58..1026 y138..640, five full silhouettes at x145/342/539/736/933, base 622; red tie on #3.
// 6 Phone: rotary phone x54..560 y118..645, three address cards x612..1180 y278..604; DOM flip card x912..1166 y292..596.
// 7 Corridor: four wall doors in perspective plus end door, vanishing point 640,278; four chalk X, one red hanging tag.
// 8 Close: chair x620..1220 y170..696 with fedora x702..1130 y92..374; red hatband. Calm copy x56..530 y130..430.
// Light source is the rainy window; shadow layers are black-blue, mid charcoal, and warm beige rim light.
// Depth pass adds rain streaks/droplets, wall seams, wood grain, contact shadows, worn edges, smoke, and reflection highlights.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "noirdetective", S = `[data-style="${id}"]`, N = 8;
const mark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14c2-7 7-10 12-10s10 3 12 10H4zm2 3h20v3H6z" fill="currentColor"/><circle cx="16" cy="21" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 17v5l4 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const s = (n, section, body) => slide({
  cls: `nd nd${n}`, mark, brand: "สำนักสืบหมวกดำ", section,
  foot: "เรื่องสมมติ · บุคคลและข้อมูลทั้งหมดเป็นตัวอย่าง", n, total: N,
  back: `<canvas class="nd-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const base = shellCss(id, {
  a1: "#d8d2c4", a2: "#7a7466", a3: "#4d4a43", bg0: "#0b0b0d", bg1: "#1a1a1f",
  ink: "#d8d2c4", muted: "#a39d8f", line: "rgba(216,210,196,.26)", soft: "#1a1a1f",
}, {
  display: '"Poller One","Trirong",serif', stage: 660,
  sans: '"Trirong","Leelawadee UI",sans-serif',
});

export default {
  id, name: "Noir Detective", category: "story", register: "storytelling", transition: "shutter",
  fonts: "https://fonts.googleapis.com/css2?family=Poller+One&family=Trirong:wght@400;500;600&display=swap",
  icons: [["detective", "fill"]],
  routing: {
    useWhen: "เล่าเรื่อง mysteries หลักฐาน คำให้การ และการหาตัวเลือกสุดท้ายด้วยบรรยากาศห้องมืด",
    fonts: "Poller One EN · Trirong TH",
    grammar: "ห้องดำกับฝนบนกระจกเป็นโลกเดียว แสงบานเกล็ดย้ายด้านและมุมทุกหน้า มีสีแดงเพียงชิ้นเดียว ภาพใช้มุมมองสลับบน-เฉียง-มุมมองลึก และผู้ชมขยับไฟฉายกับพลิกบัตรเพื่อเปลี่ยนข้อสรุป",
    avoid: "กราฟการเงิน งานทางการ ตัวการ์ตูนขี้เล่น และหน้าจอสว่างแบบเอกสาร",
  },
  css: base + String.raw`
${S} .slide{background:#0b0b0d;overflow:hidden;color:#d8d2c4}
${S} .bg{background:#0b0b0d}
${S} .nd-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{color:#d8d2c4;z-index:2}
${S} :is(h1,h2,h3){font-family:"Poller One","Trirong",serif;font-weight:500;color:#d8d2c4;letter-spacing:0}
${S} h1{font-size:92px;line-height:1.34;text-shadow:0 4px 18px rgba(0,0,0,.72)}
${S} h2{font-size:52px;line-height:1.34;text-shadow:0 3px 14px rgba(0,0,0,.7)}
${S} .content p{font:500 19px/1.62 "Trirong","Leelawadee UI",serif;color:#d8d2c4;text-shadow:0 2px 10px rgba(0,0,0,.8)}
${S} .nd-kick{display:block;margin-bottom:13px;font:400 14px/1.45 "Poller One","Trirong",serif;letter-spacing:.16em;color:#b8b1a2;text-transform:uppercase;text-shadow:0 2px 8px #000}
${S} strong{font-weight:600;color:#f0eadc}
${S} .copy{box-sizing:border-box}
html${S}${S} .header{left:56px;top:24px;padding:0;align-items:center}
${S} .header .brand{gap:11px}
${S} .header .mark{width:32px;height:32px;color:#d8d2c4;filter:drop-shadow(0 3px 5px #000)}
${S} .brand-text strong{font:400 15px/1.35 "Trirong",serif;color:#efe9da;text-shadow:0 2px 8px #000}
${S} .brand-text span{font:500 14px/1.35 "Trirong",serif;color:#c0b9aa;text-shadow:0 2px 8px #000}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:60px;padding:0 38px;justify-content:space-between;background:#0b0b0d;border-top:1px solid rgba(216,210,196,.18);color:#b8b1a2}
${S} .footer span{font:400 14px/1.4 "Trirong",serif;color:#b8b1a2}
@keyframes ndBlast{from{opacity:0;transform:translateY(24px) scale(.985);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes ndSlats{from{opacity:0;clip-path:inset(0 0 100% 0)}60%{opacity:1}to{opacity:1;clip-path:inset(-20%);transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ndBlast;animation-duration:.9s}
${S} .slide.active [data-words] .w{animation-name:ndBlast;animation-duration:.8s}

/* 1: left copy, right silhouette in the blind light */
${S} .nd1 .copy{left:56px;top:106px;width:510px}
${S} .nd1 h1{font-size:96px;width:500px}
${S} .nd1 .copy p{width:430px;margin-top:16px;font-size:20px}
/* 2: overhead desk, copy rests in the dark upper-left */
${S} .nd2 .copy{left:56px;top:88px;width:388px}
${S} .nd2 .copy p{width:350px;margin-top:12px}
${S} .nd2 .evidence-note{left:56px;top:490px;width:320px;padding:14px 18px 15px;background:rgba(11,11,13,.92);border-left:2px solid #7a7466;box-shadow:0 12px 34px rgba(0,0,0,.45)}
${S} .evidence-note b{display:block;font:600 20px/1.4 "Trirong",serif;color:#efe9da}
${S} .evidence-note span{display:block;margin-top:4px;font-size:16px;line-height:1.5;color:#b8b1a2}
/* 3: light on left, readable conclusion and torch control on right */
${S} .nd3 .copy{left:812px;top:84px;width:410px;text-align:right}
${S} .nd3 .copy p{width:380px;margin:10px 0 0 auto}
${S} .nd3 .read3{left:812px;top:300px;width:412px;height:190px;text-align:right;padding:11px 0 11px;border-top:1px solid rgba(216,210,196,.3);border-bottom:1px solid rgba(216,210,196,.3)}
${S} .read3 span{display:block;font:500 14px/1.4 "Trirong",serif;color:#b8b1a2}
${S} .read3 b{display:block;margin-top:10px;font:400 50px/1.34 "Trirong",serif;color:#efe9da;white-space:nowrap}
${S} .read3 p{width:auto;min-height:54px;margin:10px 0 0!important;font-size:18px!important;line-height:1.5!important}
${S} .nd3 .ctl3{left:812px;top:504px;width:410px;height:126px}
${S} .ctl3 .lbl{display:block;font:500 14px/1.4 "Trirong",serif;color:#b8b1a2;color:#efe9da}
${S} .rail3{position:relative;width:410px;height:58px;margin-top:6px;touch-action:pan-y}
${S} .rail3::before{content:"";position:absolute;left:0;right:0;top:28px;height:2px;background:linear-gradient(90deg,#5e5a51,#d8d2c4,#5e5a51)}
${S} .rail3::after{content:"";position:absolute;left:0;right:0;top:21px;height:16px;background:repeating-linear-gradient(90deg,transparent 0 39px,#7a7466 39px 40px);opacity:.75}
${S} .nd-torch{position:absolute;left:var(--p,45%);top:4px;width:50px;height:50px;margin-left:-25px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff8e7 0 18%,#d8d2c4 20% 49%,#4d4a43 52% 72%,#151518 75%);border:2px solid #0b0b0d;box-shadow:0 0 0 5px rgba(216,210,196,.18),0 9px 20px #000;cursor:grab}
${S} .nd-torch::after{content:"";position:absolute;left:22px;top:21px;width:7px;height:7px;border-radius:50%;background:#7a7466}
${S} .nd-torch:active{cursor:grabbing;transform:scale(.96)}
${S} .nd-torch:focus-visible{outline:3px solid #efe9da;outline-offset:5px}
/* 4: a moving smoke line at mid-height, copy in the upper right quiet zone */
${S} .nd4 .copy{left:650px;top:86px;width:574px;text-align:right}
${S} .nd4 .copy p{width:510px;margin:12px 0 0 auto}
${S} .nd4 .stamp4{left:56px;top:94px;width:270px;padding:13px 16px 12px;border:1px solid rgba(216,210,196,.32);background:rgba(11,11,13,.9);transform:rotate(-1.2deg)}
${S} .stamp4 b{display:block;font:400 17px/1.4 "Poller One","Trirong",serif;letter-spacing:.08em;color:#efe9da}
${S} .stamp4 span{display:block;margin-top:3px;font-size:16px;line-height:1.45;color:#b8b1a2}
/* 5: centred heading above a full-width height line-up */
${S} .nd5 .copy{left:280px;top:64px;width:720px;text-align:center}
${S} .nd5 h2{font-size:50px}
${S} .nd5 .copy p{width:610px;margin:8px auto 0}
${S} .nd5 .result5{left:886px;top:548px;width:320px;padding:12px 16px 13px;border:1px solid rgba(216,210,196,.28);background:rgba(11,11,13,.92);box-shadow:0 10px 28px rgba(0,0,0,.4)}
${S} .result5 b{display:block;font-size:17px;font-weight:600;color:#efe9da}
${S} .result5 span{display:block;margin-top:2px;font-size:15px;line-height:1.45;color:#b8b1a2}
/* 6: phone left, copy above cards, one real flip button */
${S} .nd6 .copy{left:680px;top:66px;width:544px;text-align:right}
${S} .nd6 .copy p{width:490px;margin:8px 0 0 auto}
${S} .nd6 .note6{left:612px;top:526px;width:270px;text-align:left}
${S} .note6 span{display:block;font-size:14px;line-height:1.4;color:#b8b1a2}
${S} .note6 b{display:block;min-height:58px;margin-top:4px;font:600 18px/1.5 "Trirong",serif;color:#efe9da}
@keyframes ndCardTurn{0%{transform:rotateY(0)}46%{transform:rotateY(88deg)}54%{transform:rotateY(-88deg)}100%{transform:rotateY(0)}}
${S} .nd-flip{position:absolute;left:912px;top:288px;width:254px;height:304px;padding:0;border:0;background:transparent;color:#1a1a1f;cursor:pointer;transform-origin:50% 50%;transform-style:preserve-3d}
${S} .nd-flip.is-turning{animation:ndCardTurn .72s cubic-bezier(.3,.72,.24,1)}
${S} .nd-flip:focus-visible{outline:3px solid #efe9da;outline-offset:8px}
${S} .nd-flip::after{content:"↻";position:absolute;right:-15px;top:-15px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#d8d2c4;color:#1a1a1f;font:400 24px/1 "Trirong",serif;box-shadow:0 7px 18px #000}
${S} .nd-card-body{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:24px 20px 22px;box-sizing:border-box;background:linear-gradient(145deg,#e4dfd1,#c7c0af 56%,#a9a291);border:1px solid rgba(255,255,255,.42);box-shadow:0 18px 36px rgba(0,0,0,.55);text-align:left}
${S} .nd-flip[aria-pressed=true] .nd-card-body{background:linear-gradient(145deg,#d7d0c0,#b1aa99 60%,#8f897b)}
${S} .nd-card-body small{font-size:14px;line-height:1.35;color:#514d45;letter-spacing:.04em}
${S} .nd-card-body b{font:600 24px/1.42 "Trirong",serif;color:#1a1a1f}
${S} .nd-card-body p{font:500 17px/1.58 "Trirong",serif;color:#2f2e2a!important;text-shadow:none!important;margin:0!important}
/* 7: wide corridor perspective, copy in the upper-left wall break */
${S} .nd7 .copy{left:56px;top:84px;width:430px;text-align:left}
${S} .nd7 .copy p{width:372px;margin-top:10px}
${S} .nd7 .elim7{left:970px;top:94px;width:254px;text-align:right;padding-top:10px;border-top:2px solid #7a7466}
${S} .elim7 b{display:block;font:600 20px/1.45 "Trirong",serif;color:#efe9da}
${S} .elim7 span{display:block;margin-top:3px;font-size:15px;line-height:1.45;color:#b8b1a2}
/* 8: close, hat and chair right; shallow closing copy left */
${S} .nd8 .copy{left:56px;top:136px;width:520px}
${S} .nd8 h1{font-size:84px;width:500px}
${S} .nd8 .copy p{width:430px;margin-top:18px;font-size:20px}
${S} .nd8 .sign8{left:56px;top:468px;width:338px;padding-top:11px;border-top:1px solid rgba(216,210,196,.34);font:400 14px/1.55 "Trirong",serif;letter-spacing:.08em;color:#b8b1a2}

@media(max-width:720px){
  ${S} .slide{display:grid;padding-top:0}
  ${S} .nd-scene{position:relative;width:100%;height:auto!important;aspect-ratio:16/9}
  html${S}${S} .header{position:relative;inset:auto;width:auto;height:auto;transform:none;padding:11px 22px 8px;background:#0b0b0d;align-items:center}
  ${S} .header .mark{width:30px;height:30px}
  ${S} .brand-text strong{font-size:14px}
  ${S} .brand-text span{font-size:14px}
  ${S} .content{display:flex;flex-direction:column;align-items:stretch;height:auto;padding:0 0 14px;background:#0b0b0d}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;margin-left:22px;margin-right:22px;padding:12px 0}
  ${S} :is(h1,h2){text-align:left!important}
  ${S} h1,.nd1 h1,.nd8 h1{font-size:50px!important;width:auto!important}
  ${S} h2,.nd5 h2{font-size:37px!important;width:auto!important}
  ${S} .copy{text-align:left!important}
  ${S} .copy p,.nd1 .copy p,.nd2 .copy p,.nd3 .copy p,.nd4 .copy p,.nd5 .copy p,.nd6 .copy p,.nd7 .copy p,.nd8 .copy p{width:auto!important;margin-left:0!important;margin-right:0!important}
  ${S} .nd-kick{font-size:14px}
  ${S} .nd3 .read3{text-align:left!important}
  ${S} .read3 b{font-size:52px}
  ${S} .ctl3{height:auto!important}
  ${S} .rail3{width:100%;max-width:410px}
  ${S} .nd4 .stamp4{transform:none}
  ${S} .nd-flip{left:auto!important;top:auto!important;width:254px;height:304px;margin:10px 22px 18px!important}
  ${S} .result5,.evidence-note,.sign8{padding:12px 0!important}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:14px 22px;background:#0b0b0d}
}
`,
  slides: [
    s(1, "คืนฝนตก · แฟ้มคดี 09", `<div class="copy"><span class="nd-kick">กรณีบ้านเลขที่เก้า</span><h1 data-words>คืนนั้น<br>ฝนไม่ได้ลบรอยใคร</h1><p data-animate>หมวกดำวางบนโต๊ะก่อนเสียงระฆังตีหนึ่ง แล้วประตูหลังบ้านก็เปิดค้างไว้</p></div>`),
    s(2, "หลักฐานบนโต๊ะ", `<div class="copy"><h2 data-words>ห้าหลักฐาน<br>ชี้ไปคนเดิม</h2><p data-animate>ทุกชิ้นถูกวางไว้ในลำแสงเดียวกัน แต่ไม่มีใครแตะโต๊ะนี้หลังจากเที่ยงคืน</p></div>
      <div class="evidence-note" data-animate><b>รอยครั่งยังนุ่ม</b><span>ซองถูกเปิดหลังฝนเริ่มตก ไม่ถึงห้านาที</span></div>`),
    s(3, "ห้องหลักฐาน · ไฟฉาย", `<div class="copy"><h2 data-words>ย้ายลำแสง<br>แล้วอ่านความมืด</h2><p>หกจุดบนกระดานจะสว่างเมื่อลำแสงผ่าน</p></div>
      <div class="read3"><span>ร่องรอยที่เห็น</span><b id="ndCount">3 / 6</b><p id="ndSay">ไฟฉายจับได้สามจุด ยังต้องตรวจอีกสามที่</p></div>
      <div class="ctl3"><span class="lbl">ทิศลำแสง</span><div class="rail3"><div id="ndTorch" class="nd-torch" role="slider" aria-label="เลื่อนลำแสงไปตามห้องหลักฐาน" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45"></div></div></div>`),
    s(4, "เส้นเวลาคำให้การ", `<div class="copy"><h2 data-words>ควันจับเวลา<br>ได้ดีกว่าเสียง</h2><p data-animate>คำให้การต่างกันเจ็ดนาที แต่ควันไต่ถึงกรอบหน้าต่างเวลา 23:14 พอดี</p></div>
      <div class="stamp4"><b>23:02 → 23:26</b><span>ห้าจุดบนเส้นควัน หนึ่งช่วงที่ไม่มีใครอธิบายได้</span></div>`),
    s(5, "แถวผู้ต้องสงสัย", `<div class="copy"><h2 data-words>ห้าคนยืนในแสงเดียวกัน</h2><p data-animate>ส่วนสูงต่างกันสิบสี่เซนติเมตร แต่เงาเสื้อคลุมของคนที่สามตัดกับกรอบประตูพอดี</p></div>
      <div class="result5"><b>คนที่สามสูง 178 ซม.</b><span>กรอบประตูสูง 180 ซม. · ช่องว่าง 2 ซม.</span></div>`),
    s(6, "สายโทรศัพท์", `<div class="copy"><h2 data-words>หมายเลขหนึ่ง<br>ในสมุดโทรศัพท์</h2><p>รายการโทรขึ้นเวลา 23:11 นานสี่นาที ก่อนคำให้การจะเริ่มต้นขึ้น</p></div>
      <div class="note6"><span>ข้อความหลังบัตร</span><b id="ndCardNote">ที่อยู่บนซองตรงกับบ้านเลขที่เก้า</b></div>
      <button id="ndFlip" class="nd-flip" type="button" aria-label="พลิกบัตรที่อยู่เพื่อดูข้อความด้านหลัง" aria-pressed="false"><span class="nd-card-body"><small id="ndCardTop">บัตรที่อยู่ · ด้านหน้า</small><b id="ndCardBig">บ้านเลขที่ 9</b><p id="ndCardSmall">ซอยฝนหลวง · แขวงตัวอย่าง</p></span></button>`),
    s(7, "ทางเดินผู้ต้องสงสัย", `<div class="copy"><h2 data-words>ประตูทุกบาน<br>ตัดตัวเลือกออก</h2><p>สี่บานถูกขีดทิ้งจากคำให้การ เหลือเพียงบานที่มีป้ายห้อยอยู่</p></div>
      <div class="elim7"><b>สี่ประตูถูกตัดออก</b><span>เหลือหนึ่งบาน หลังประตูที่โคมยังติด</span></div>`),
    s(8, "ปิดแฟ้ม", `<div class="copy"><h1 data-words>หมวกยังอยู่<br>ที่เดิม</h1><p data-animate>คนที่เดินออกไปไม่ใช่เจ้าของหมวก และฝนก็ยังไม่หยุดตก</p></div>
      <div class="sign8">คดี 09 · ปิดเมื่อเวลา 02:03 · สำนักงานยังเปิดไฟดวงเดียว</div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const C={bg:"#0b0b0d",wall:"#1a1a1f",paper:"#d8d2c4",red:"#b3202a",dust:"#7a7466",deep:"#050507",rim:"#efe9da"};
  const T=Math.PI*2, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const rr=live.rand(1109);
  const rain=Array.from({length:54},()=>({x:rr(),y:rr(),l:12+rr()*34,s:7+rr()*10,a:.12+rr()*.26}));
  const drops=Array.from({length:26},()=>({x:rr(),y:rr(),r:1+rr()*2.8,s:2+rr()*5,a:.16+rr()*.25}));
  let torchP=.45, cardOn=0;
  const CLUES=[[150,212],[270,352],[390,235],[510,438],[630,308],[750,166]],TORCH_R=176,found=new Set();
  const q=(c,p,fill,stroke,lw)=>{c.beginPath();p.forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}};
  const line=(c,x1,y1,x2,y2,col,lw=1,a=1)=>{c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()};
  const glow=(c,x,y,r,col)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,T);c.fill()};
  const shadow=(c,x,y,rx,ry,a=.35)=>{c.save();c.globalAlpha=a;c.fillStyle="#000";c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fill();c.restore()};
  function wall(c,t,side,tilt){
    let g=c.createLinearGradient(side<0?0:1280,0,side<0?1280:0,0);g.addColorStop(0,C.wall);g.addColorStop(.55,"#111116");g.addColorStop(1,"#08080a");
    c.fillStyle=g;c.fillRect(0,0,1280,720);
    for(let i=0;i<8;i++){let x=i*180-12;line(c,x,0,x,720,"rgba(216,210,196,.022)",1,1);line(c,x+3,0,x+3,720,"rgba(0,0,0,.28)",4,1)}
    for(let i=0;i<8;i++){let y=70+i*78;line(c,0,y,1280,y+12,"rgba(0,0,0,.25)",2,1);line(c,0,y+3,1280,y+15,"rgba(216,210,196,.025)",1,1)}
    const wx=side<0?32:916, wy=34, ww=332, wh=546;
    c.save();c.shadowColor="rgba(216,210,196,.18)";c.shadowBlur=34;c.fillStyle="#0b1015";c.fillRect(wx-9,wy-9,ww+18,wh+18);c.restore();
    let wg=c.createLinearGradient(wx,wy,wx+ww,wy+wh);wg.addColorStop(0,"#26313a");wg.addColorStop(.45,"#111921");wg.addColorStop(1,"#05070a");c.fillStyle=wg;c.fillRect(wx,wy,ww,wh);
    c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();
    for(const d of rain){let x=wx+d.x*ww,y=wy+((d.y*wh+t*d.s)%(wh+36))-18;line(c,x,y,x-5,y+d.l,"rgba(190,205,210,"+d.a+")",1.2,1)}
    for(const d of drops){let y=wy+((d.y*wh+t*d.s*.55)%wh),x=wx+d.x*ww;c.globalAlpha=d.a;c.strokeStyle="#c8d0d0";c.lineWidth=.9;c.beginPath();c.arc(x,y,d.r,0,T);c.stroke();c.globalAlpha=1}
    let roll=(t*22)%(wh+120)-60;line(c,wx+18,wy+roll,wx+28,wy+roll+90,"rgba(216,210,196,.09)",3,1);line(c,wx+76,wy+roll-30,wx+88,wy+roll+65,"rgba(216,210,196,.05)",2,1);
    c.restore();
    line(c,wx-12,wy-12,wx+ww+12,wy-12,"#34343b",12,1);line(c,wx-12,wy+wh+12,wx+ww+12,wy+wh+12,"#101014",14,1);line(c,wx-12,wy-12,wx-12,wy+wh+12,"#303037",12,1);line(c,wx+ww+12,wy-12,wx+ww+12,wy+wh+12,"#121216",12,1);line(c,wx+ww/2,wy,wx+ww/2,wy+wh,"#090b0d",14,1);line(c,wx,wy+wh*.46,wx+ww,wy+wh*.46,"#090b0d",10,1);
    c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();c.translate(wx+ww/2,wy+wh/2);c.rotate(tilt);for(let i=-3;i<18;i++){let y=-wh/2+i*34;c.fillStyle=i%3===0?"#0a0a0d":"#101116";c.fillRect(-ww, y, ww*2, 19);line(c,0,y+1,0,0,"transparent",1,0);line(c,-ww,y+2,ww,y+2,"rgba(216,210,196,.18)",1,1);line(c,-ww,y+18,ww,y+18,"rgba(0,0,0,.72)",3,1)}c.restore();
    c.save();c.globalCompositeOperation="screen";for(let i=0;i<11;i++){
      let ys=wy+27+i*46, dy=(side<0?1:-1)*tilt*780, th=22;let x0=side<0?wx+ww:wx,x1=side<0?1280:0;
      let lg=c.createLinearGradient(x0,ys,x1,ys+dy);lg.addColorStop(0,"rgba(216,210,196,.23)");lg.addColorStop(.58,"rgba(216,210,196,.115)");lg.addColorStop(1,"rgba(216,210,196,.015)");
      q(c,[[x0,ys],[x1,ys+dy],[x1,ys+dy+th],[x0,ys+th]],lg);
    }c.restore();
    return {wx,wy,ww,wh};
  }
  function smoke(c,t,path,alpha){
    c.save();c.globalCompositeOperation="screen";c.lineCap="round";c.lineJoin="round";
    for(let j=0;j<7;j++){let p=j*.4;c.beginPath();path(c,t,j);c.strokeStyle="rgba(122,116,102,"+(alpha*(.32+.09*j))+")";c.lineWidth=1.2+j*.75;c.stroke()}
    c.restore();
  }
  function fedora(c,x,y,s,redBand){
    c.save();c.translate(x,y);c.scale(s,s);
    c.beginPath();c.moveTo(-166,54);c.bezierCurveTo(-100,27,-52,14,0,10);c.bezierCurveTo(70,9,120,31,174,55);c.bezierCurveTo(104,87,-93,88,-166,54);c.closePath();c.fillStyle="#09090b";c.fill();c.strokeStyle="rgba(216,210,196,.35)";c.lineWidth=2;c.stroke();
    c.beginPath();c.moveTo(-104,-8);c.bezierCurveTo(-106,-52,-78,-100,-46,-116);c.bezierCurveTo(-15,-131,54,-126,75,-98);c.bezierCurveTo(93,-71,100,-33,107,-7);c.closePath();c.fillStyle="#0c0c0f";c.fill();c.strokeStyle="rgba(216,210,196,.23)";c.lineWidth=1.5;c.stroke();
    c.beginPath();c.moveTo(-90,-56);c.bezierCurveTo(-35,-73,42,-72,96,-51);c.lineTo(103,-27);c.bezierCurveTo(43,-48,-34,-47,-102,-31);c.closePath();c.fillStyle=redBand?C.red:"#27272c";c.fill();
    c.beginPath();c.moveTo(-64,-98);c.bezierCurveTo(-35,-106,22,-107,56,-94);c.strokeStyle="rgba(239,233,218,.26)";c.lineWidth=2;c.stroke();
    c.restore();
  }
  function silhouette(c){
    shadow(c,1020,690,295,42,.66);
    c.beginPath();c.moveTo(620,720);c.bezierCurveTo(657,548,750,402,893,337);c.bezierCurveTo(934,313,951,276,965,236);c.bezierCurveTo(926,256,913,205,936,158);c.bezierCurveTo(950,128,982,111,1001,86);c.bezierCurveTo(1025,73,1061,75,1085,92);c.bezierCurveTo(1130,107,1166,130,1178,170);c.bezierCurveTo(1193,211,1172,250,1148,237);c.bezierCurveTo(1171,316,1243,494,1278,720);c.closePath();c.fillStyle="#08080a";c.fill();
    c.strokeStyle="rgba(216,210,196,.33)";c.lineWidth=3;c.stroke();
    c.beginPath();c.moveTo(906,420);c.bezierCurveTo(956,454,1002,459,1041,448);c.bezierCurveTo(1096,451,1145,483,1176,540);c.strokeStyle="rgba(216,210,196,.16)";c.lineWidth=2;c.stroke();
    c.beginPath();c.moveTo(986,452);c.lineTo(1020,592);c.moveTo(1102,466);c.lineTo(1060,608);c.strokeStyle="rgba(216,210,196,.12)";c.stroke();
    fedora(c,1040,128,1.04,true);
    c.beginPath();c.moveTo(964,222);c.bezierCurveTo(950,250,954,277,979,294);c.strokeStyle="rgba(216,210,196,.2)";c.lineWidth=2;c.stroke();
    /* second pass: foreground blind edge, coat sheen and 26 suspended dust motes */
    c.save();c.globalCompositeOperation="screen";c.fillStyle="rgba(216,210,196,.055)";c.fillRect(0,476,690,9);c.fillStyle="rgba(216,210,196,.035)";c.fillRect(0,508,590,6);for(let i=0;i<26;i++){let x=90+(i*73)%610,y=150+(i*47)%410,a=.05+(i%4)*.018;c.globalAlpha=a;c.fillStyle=C.paper;c.beginPath();c.arc(x,y,1+(i%3)*.5,0,T);c.fill()}c.restore();
    c.strokeStyle="rgba(239,233,218,.2)";c.lineWidth=2;c.beginPath();c.moveTo(1058,376);c.bezierCurveTo(1102,432,1145,520,1173,628);c.stroke();
  }
  function desk(c,t,side,tilt){
    let g=c.createLinearGradient(0,0,1280,720);g.addColorStop(0,"#111114");g.addColorStop(.52,"#1a1a1d");g.addColorStop(1,"#08080a");c.fillStyle=g;c.fillRect(0,0,1280,720);
    for(let i=0;i<28;i++){let y=42+i*23;c.beginPath();for(let x=0;x<=1280;x+=40){let yy=y+Math.sin(x*.014+i*.76)*5;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.strokeStyle=i%4?"rgba(122,116,102,.08)":"rgba(216,210,196,.05)";c.lineWidth=1;c.stroke()}
    c.save();c.globalCompositeOperation="screen";let wx=side<0?0:940;for(let i=0;i<8;i++){let ys=96+i*68,dy=(side<0?1:-1)*tilt*480;let lg=c.createLinearGradient(wx,ys,wx+(side<0?1100:-1100),ys+dy);lg.addColorStop(0,"rgba(216,210,196,.25)");lg.addColorStop(1,"rgba(216,210,196,.025)");q(c,[[wx,ys],[wx+(side<0?1150:-1150),ys+dy],[wx+(side<0?1150:-1150),ys+dy+26],[wx,ys+28]],lg)}c.restore();
    c.save();c.translate(2,0);line(c,0,0,0,0,"transparent",1,0);c.restore();
    const paper=(x,y,w,h,rot)=>{c.save();c.translate(x+w/2,y+h/2);c.rotate(rot);shadow(c,8,12,w*.53,h*.54,.42);let pg=c.createLinearGradient(-w/2,-h/2,w/2,h/2);pg.addColorStop(0,"#e1dbcc");pg.addColorStop(.6,"#b6b09f");pg.addColorStop(1,"#817b6d");c.fillStyle=pg;c.fillRect(-w/2,-h/2,w,h);c.strokeStyle="rgba(255,255,255,.32)";c.lineWidth=1.5;c.strokeRect(-w/2,-h/2,w,h);for(let i=0;i<6;i++)line(c,-w*.39,-h*.25+i*13,w*(.12+((i*7)%3)*.1),-h*.25+i*13,"rgba(31,31,34,.28)",1.5,.85);c.restore()};
    /* envelope and red sealing wax */
    c.save();c.translate(622,184);c.rotate(-.09);shadow(c,14,20,155,95,.52);let eg=c.createLinearGradient(-140,-86,145,88);eg.addColorStop(0,"#ded8ca");eg.addColorStop(.55,"#aaa393");eg.addColorStop(1,"#69655b");c.fillStyle=eg;c.fillRect(-146,-84,292,168);c.strokeStyle="rgba(255,255,255,.34)";c.lineWidth=2;c.strokeRect(-146,-84,292,168);c.beginPath();c.moveTo(-146,-84);c.lineTo(0,24);c.lineTo(146,-84);c.strokeStyle="rgba(24,24,27,.45)";c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(-146,84);c.lineTo(-28,1);c.moveTo(146,84);c.lineTo(28,1);c.strokeStyle="rgba(24,24,27,.22)";c.stroke();c.fillStyle=C.red;c.beginPath();for(let i=0;i<13;i++){let a=i/13*T,r=18+Math.sin(i*2.7)*3;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.strokeStyle="rgba(255,255,255,.26)";c.lineWidth=2;c.stroke();c.fillStyle="rgba(239,233,218,.44)";c.beginPath();c.arc(-5,-5,5,0,T);c.fill();c.restore();
    /* open notebook */
    c.save();c.translate(1018,190);c.rotate(.07);shadow(c,10,18,142,86,.48);for(let k=0;k<2;k++){let sg=k?1:-1;c.fillStyle=k?"#c3bdad":"#d6d0c2";q(c,[[0,-80],[sg*142,-69],[sg*134,73],[0,82]],k?"#c3bdad":"#d6d0c2","rgba(255,255,255,.3)",2);for(let i=0;i<6;i++)line(c,sg*18,-47+i*17,sg*116,-43+i*17,"rgba(26,26,30,.33)",1.4,.8)}line(c,0,-80,0,82,"rgba(26,26,30,.55)",4,1);c.restore();
    /* magnifier */
    c.save();c.translate(766,365);c.rotate(.24);shadow(c,12,24,55,55,.5);c.strokeStyle="#b8b1a2";c.lineWidth=12;c.beginPath();c.arc(0,0,46,0,T);c.stroke();c.strokeStyle="rgba(255,255,255,.38)";c.lineWidth=2;c.beginPath();c.arc(-5,-8,41,Math.PI*1.05,Math.PI*1.55);c.stroke();c.strokeStyle="#7a7466";c.lineWidth=14;c.lineCap="round";c.beginPath();c.moveTo(34,34);c.lineTo(113,116);c.stroke();c.strokeStyle="rgba(239,233,218,.32)";c.lineWidth=3;c.beginPath();c.moveTo(41,39);c.lineTo(113,113);c.stroke();c.restore();
    /* brass key */
    c.save();c.translate(390,476);c.rotate(-.38);shadow(c,6,10,100,25,.4);c.strokeStyle="#b8b1a2";c.lineWidth=11;c.beginPath();c.arc(-80,0,25,0,T);c.stroke();line(c,-56,0,107,0,"#a49d8f",10,1);line(c,74,0,74,31,"#989183",9,1);line(c,91,0,91,26,"#989183",9,1);line(c,-8,0,-8,-23,"#a49d8f",9,1);c.restore();
    /* fingerprint card */
    c.save();c.translate(690,524);c.rotate(.055);shadow(c,12,17,128,74,.5);c.fillStyle="#c9c3b4";c.fillRect(-128,-72,256,144);c.strokeStyle="rgba(255,255,255,.34)";c.lineWidth=2;c.strokeRect(-128,-72,256,144);c.strokeStyle="rgba(34,34,38,.58)";c.lineWidth=1.7;for(let i=0;i<12;i++){c.beginPath();c.ellipse(-32,-3,10+i*3.1,14+i*4.15,.2,Math.PI*1.04,Math.PI*2.08);c.stroke()}for(let i=0;i<4;i++)line(c,52,-42+i*24,106,-42+i*24,"rgba(34,34,38,.4)",2,.8);c.restore();
    /* corner chips and loose dust carry wear */
    for(let i=0;i<22;i++){let x=60+(i*97)%1160,y=60+(i*53)%570,rad=1+(i%3);c.globalAlpha=.11;c.fillStyle=C.paper;c.beginPath();c.arc(x,y,rad,0,T);c.fill()}c.globalAlpha=1;
    /* second pass: table edge wear, grain catches and paper fibres */
    line(c,24,654,1256,654,"rgba(216,210,196,.16)",2,1);for(let i=0;i<32;i++){let x=42+(i*79)%1170,y=636+(i%5)*4;line(c,x,y,x+9+(i%4)*6,y,"rgba(216,210,196,.075)",1,1)}for(let i=0;i<16;i++){let x=500+(i*47)%468,y=145+(i*31)%194;line(c,x,y,x+8,y+2,"rgba(255,255,255,.09)",1,1)}
  }
  function clueIcon(c,kind,x,y,b){
    c.save();c.translate(x,y);c.rotate((kind%3-1)*.08);c.globalAlpha=b;
    if(kind===0){ /* letter */
      c.fillStyle="#d8d2c4";c.fillRect(-42,-28,84,56);line(c,-42,-28,0,5,"rgba(19,19,22,.65)",2,1);line(c,42,-28,0,5,"rgba(19,19,22,.65)",2,1);line(c,-26,-13,16,-13,"rgba(19,19,22,.4)",2,1)
    }else if(kind===1){ /* key */
      c.strokeStyle="#d8d2c4";c.lineWidth=5;c.beginPath();c.arc(-24,0,14,0,T);c.stroke();line(c,-10,0,33,0,"#d8d2c4",5,1);line(c,26,0,26,14,"#d8d2c4",4,1);line(c,36,0,36,11,"#d8d2c4",4,1)
    }else if(kind===2){ /* glass slide */
      c.fillStyle="rgba(100,130,140,.38)";c.fillRect(-38,-24,76,48);c.strokeStyle="#d8d2c4";c.lineWidth=2;c.strokeRect(-38,-24,76,48);line(c,-23,-13,23,-13,"rgba(255,255,255,.55)",2,1);line(c,-20,10,28,10,"rgba(255,255,255,.34)",1,1)
    }else if(kind===3){ /* torn photo */
      c.fillStyle="#c8c1b1";c.fillRect(-36,-24,72,48);q(c,[[26,-24],[37,-11],[31,0]],"#59564f");c.fillStyle="#37363a";c.beginPath();c.arc(-9,-4,7,0,T);c.fill();q(c,[[-29,21],[-13,-2],[1,21]],"#494846");q(c,[[9,21],[21,0],[34,21]],"#595650")
    }else if(kind===4){ /* notebook */
      c.fillStyle="#d8d2c4";q(c,[[-32,-27],[30,-22],[33,27],[-29,24]],"#d8d2c4","#e8e2d4",1.5);for(let i=0;i<4;i++)line(c,-19,-14+i*11,18,-13+i*11,"rgba(25,25,29,.44)",1.6,1);line(c,-14,-27,-13,25,"rgba(25,25,29,.62)",3,1)
    }else{ /* ash fragment */
      q(c,[[-31,12],[-21,-19],[-2,-27],[17,-12],[31,13],[10,25],[-11,21]],"#a6a091","rgba(216,210,196,.5)",1.5);line(c,-12,-8,15,4,"rgba(34,34,38,.34)",2,1);line(c,-18,8,9,16,"rgba(34,34,38,.28)",1,1)
    }
    c.restore();
  }
  function evidenceRoom(c,t){
    wall(c,t,1,.08);c.save();c.fillStyle="rgba(0,0,0,.42)";c.fillRect(0,0,1280,720);c.restore();
    /* board and its worn frame */
    shadow(c,438,600,390,42,.64);c.fillStyle="#27251f";c.fillRect(58,72,752,520);c.fillStyle="#3b382f";c.fillRect(77,91,714,482);for(let i=0;i<36;i++){let x=88+(i*91)%690,y=104+(i*67)%452;line(c,x,y,x+22+(i%3)*9,y+(i%4-2),"rgba(216,210,196,.08)",1,1)}
    /* string shadows connect six clue zones */
    const pos=CLUES;
    c.strokeStyle="rgba(216,210,196,.14)";c.lineWidth=1.5;c.beginPath();pos.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    const cx=105+torchP*665, rad=TORCH_R, cy=322;
    const beam=rad*.74;
    {const lit=c.createRadialGradient(cx,cy,0,cx,cy,rad*1.12);lit.addColorStop(0,"rgba(250,238,205,.5)");lit.addColorStop(.7,"rgba(240,226,190,.26)");lit.addColorStop(1,"rgba(240,226,190,0)");c.fillStyle=lit;c.beginPath();c.arc(cx,cy,rad*1.12,0,T);c.fill()}
    for(let i=0;i<6;i++){
      let p=pos[i],dist=Math.hypot(p[0]-cx,p[1]-cy),inner=dist<beam,covered=dist<rad;
      let bright=inner?1:covered?clamp(1.08-dist/(rad*1.4),.56,.88):found.has(i)?.42:.11;
      let ring=inner?67:covered?57:46,iconScale=inner?1.42:covered?1.12:.78;
      glow(c,p[0],p[1],inner?112:90,"rgba(216,210,196,"+(.06+bright*.16)+")");
      c.fillStyle=inner?"rgba(10,10,13,.9)":"rgba(12,12,15,.86)";c.beginPath();c.arc(p[0],p[1],ring,0,T);c.fill();
      c.strokeStyle="rgba(216,210,196,"+(.18+bright*.54)+")";c.lineWidth=inner?3.2:1.6;c.stroke();
      c.save();c.translate(p[0],p[1]);c.scale(iconScale,iconScale);clueIcon(c,i,0,0,bright);c.restore();
      c.fillStyle=inner?"#f3eee1":"#d8d2c4";c.beginPath();c.arc(p[0],p[1]-ring-7,inner?6:4,0,T);c.fill()
    }
    /* calibrated torch cone and the single red torch head at its mouth */
    c.save();c.globalCompositeOperation="screen";let cone=c.createLinearGradient(920,606,cx,cy);cone.addColorStop(0,"rgba(239,233,218,.34)");cone.addColorStop(.36,"rgba(239,233,218,.14)");cone.addColorStop(1,"rgba(239,233,218,0)");q(c,[[872,614],[928,578],[cx+rad,cy-rad*.34],[cx+rad,cy+rad*.34],[cx-rad,cy+rad*.42],[cx-rad,cy-rad*.45]],cone);glow(c,cx,cy,rad,"rgba(239,233,218,.22)");c.restore();
    c.save();c.translate(912,594);c.rotate(-.58);c.fillStyle=C.red;c.beginPath();c.moveTo(-18,15);c.lineTo(-72,-35);c.lineTo(-43,-72);c.lineTo(6,-27);c.closePath();c.fill();c.fillStyle="#d8d2c4";c.beginPath();c.ellipse(-57,-51,25,12,-.62,0,T);c.fill();c.fillStyle="rgba(239,233,218,.35)";c.beginPath();c.ellipse(-57,-51,19,8,-.62,0,T);c.fill();c.strokeStyle="rgba(255,255,255,.24)";c.lineWidth=2;c.beginPath();c.moveTo(-13,10);c.lineTo(-54,-29);c.stroke();c.restore();
    /* second pass: frame rivets, board fibres and torch glass glint */
    for(let i=0;i<12;i++){let x=74+i*67,y=82;c.fillStyle="rgba(216,210,196,.24)";c.beginPath();c.arc(x,y,2,0,T);c.fill();c.fillStyle="#141416";c.beginPath();c.arc(x,y+584,2,0,T);c.fill()}for(let i=0;i<20;i++){let x=92+(i*59)%676,y=104+(i*43)%442;line(c,x,y,x+11,y+2,"rgba(216,210,196,.055)",1,1)}c.save();c.globalCompositeOperation="screen";glow(c,862,539,24,"rgba(239,233,218,.08)");c.restore();
  }
  function alibi(c,t){
    wall(c,t,1,-.09);smoke(c,t,(c,tt,j)=>{let ph=tt*.45+j*.33;c.moveTo(42,468);c.bezierCurveTo(230,362+Math.sin(ph)*28,354,205+Math.cos(ph)*18,540,294);c.bezierCurveTo(711,377,799,486+Math.sin(ph)*24,966,300);c.bezierCurveTo(1083,171+Math.cos(ph)*15,1176,187,1240,244)},.16);
    /* secondary smoke shadow gives body without becoming a scrim */
    smoke(c,t+1.7,(c,tt,j)=>{let ph=tt*.35+j*.21;c.moveTo(72,500);c.bezierCurveTo(242,421+Math.sin(ph)*34,400,252,568,319);c.bezierCurveTo(745,391,805,522,999,340);c.bezierCurveTo(1080,259,1154,202,1220,232)},.052);
    const pins=[[152,454,"23:02"],[382,286,"23:07"],[574,310,"23:14"],[792,448,"23:19"],[1019,296,"23:26"]];
    c.font='400 15px "Poller One","Trirong",serif';c.textAlign="center";c.textBaseline="middle";
    pins.forEach((p,i)=>{glow(c,p[0],p[1],34,"rgba(216,210,196,.17)");c.fillStyle="#d8d2c4";c.beginPath();c.arc(p[0],p[1],7,0,T);c.fill();c.fillStyle="#0b0b0d";c.beginPath();c.arc(p[0],p[1],3,0,T);c.fill();c.fillStyle="#d8d2c4";c.fillText(p[2],p[0],p[1]-24);c.strokeStyle="rgba(216,210,196,.32)";c.lineWidth=1;c.beginPath();c.moveTo(p[0],p[1]+9);c.lineTo(p[0],p[1]+25);c.stroke()});
    /* one red matchbook at the origin of the testimony */
    c.save();c.translate(118,548);c.rotate(-.2);shadow(c,10,13,73,40,.45);c.fillStyle=C.red;c.fillRect(-68,-38,136,76);c.fillStyle="#d8d2c4";c.beginPath();c.moveTo(-52,-20);c.lineTo(45,-20);c.lineTo(34,-8);c.lineTo(-43,-8);c.closePath();c.fill();line(c,-44,12,39,12,"rgba(239,233,218,.35)",2,1);c.restore();
    /* second pass: a dim wall clock, ash motes and raking reflection under the smoke */
    c.save();c.globalAlpha=.28;c.strokeStyle="#d8d2c4";c.lineWidth=2;c.beginPath();c.arc(468,165,57,0,T);c.stroke();c.setLineDash([2,7]);c.beginPath();c.arc(468,165,47,0,T);c.stroke();c.setLineDash([]);line(c,468,165,468,130,"#d8d2c4",2,1);line(c,468,165,494,176,"#d8d2c4",2,1);c.beginPath();c.arc(468,165,4,0,T);c.fill();c.restore();for(let i=0;i<26;i++){let x=118+(i*47)%1040,y=170+(i*41)%400;c.globalAlpha=.035+(i%3)*.015;c.fillStyle=C.paper;c.beginPath();c.arc(x,y,1+(i%2)*.6,0,T);c.fill()}c.globalAlpha=1;
  }
  function person(c,x,base,h,i){
    const sh=h*.34,hd=h*.12,sw=h*([.23,.21,.24,.28,.20][i]),cfg=[
      {lean:-.022,shoulder:-7,hem:-.11,hat:"homburg",profile:-1,arm:"pocket"},
      {lean:.055,shoulder:13,hem:-.35,hat:"flatcap",profile:1,arm:"lapel"},
      {lean:-.012,shoulder:3,hem:-.12,hat:"fedora",profile:-1,arm:"belt"},
      {lean:.072,shoulder:-15,hem:-.26,hat:"slouch",profile:1,arm:"crossed"},
      {lean:-.058,shoulder:17,hem:-.18,hat:"cap",profile:-1,arm:"pockets"}
    ][i];
    c.save();c.translate(x,base);c.rotate(cfg.lean);
    shadow(c,4,7,72+(i===3?14:0),13,.58);
    const sx=cfg.shoulder,top=-h*.73,legY=-h*.34,hem=h*cfg.hem;
    /* trousers and shoes keep the five postures anchored to the same floor */
    c.strokeStyle="#0b0b0e";c.lineWidth=Math.max(15,h*.075);c.lineCap="round";
    c.beginPath();c.moveTo(-sw*.22,legY);c.lineTo(-sw*(i===4?.42:.31),-5);c.moveTo(sw*.22,legY);c.lineTo(sw*(i===1?.46:.34),-5);c.stroke();
    c.strokeStyle="rgba(216,210,196,.12)";c.lineWidth=2;c.beginPath();c.moveTo(-sw*.30,legY+9);c.lineTo(-sw*.34,-14);c.stroke();
    /* five different coat silhouettes: long trench, short jacket, belted coat, broad cape, narrow suit */
    const g=c.createLinearGradient(-sw,0,sw,0);g.addColorStop(0,"#17171c");g.addColorStop(.42,"#08080a");g.addColorStop(.72,"#050507");g.addColorStop(1,"#18181d");
    c.fillStyle=g;c.beginPath();c.moveTo(-sw*.58,hem);c.lineTo(-sw*(.48+(i===3?.13:0)),-h*.40);c.bezierCurveTo(-sw*.56,-h*.58,-sw*.52,-h*.69,sx-sw*.32,top);c.bezierCurveTo(sx-sw*.14,-h*.79,sx+sw*.12,-h*.79,sx+sw*.34,top);c.bezierCurveTo(sw*.51,-h*.69,sw*.56,-h*.52,sw*(i===1?.50:.43),-h*.37);c.lineTo(sw*.61,hem);if(i===3){c.lineTo(sw*.18,hem+11);c.lineTo(-sw*.22,hem+7)}c.closePath();c.fill();c.strokeStyle="rgba(216,210,196,.25)";c.lineWidth=1.8;c.stroke();
    /* waist, lapels, pockets and buttons identify each garment */
    c.strokeStyle="rgba(216,210,196,.18)";c.lineWidth=2;
    c.beginPath();c.moveTo(sx-sw*.28,-h*.68);c.lineTo(sx-sw*.09,-h*.51);c.lineTo(sx-sw*.22,-h*.37);c.moveTo(sx+sw*.29,-h*.68);c.lineTo(sx+sw*.10,-h*.51);c.lineTo(sx+sw*.23,-h*.36);c.stroke();
    if(i===0||i===2){let belt=-h*.43;line(c,-sw*.49,belt,sw*.46,belt,"rgba(216,210,196,.25)",6,1);c.fillStyle="#bdb7a8";c.fillRect(-6,belt-5,13,10)}
    if(i===1){line(c,-sw*.40,-h*.40,sw*.27,-h*.39,"rgba(216,210,196,.24)",2,1);line(c,sx-4,-h*.65,sx+2,-h*.42,"rgba(0,0,0,.7)",3,1)}
    if(i===3){c.save();c.beginPath();c.moveTo(sx-sw*.55,-h*.64);c.lineTo(sx-sw*.70,-h*.34);c.lineTo(sx-sw*.19,-h*.22);c.lineTo(sx+sw*.15,-h*.30);c.closePath();c.fillStyle="#101014";c.fill();c.strokeStyle="rgba(216,210,196,.23)";c.lineWidth=2;c.stroke();c.restore()}
    for(let j=0;j<(i===1?3:4);j++){let yy=-h*(.57-j*.095),xx=sx+sw*.09+j%2*6;c.fillStyle="rgba(216,210,196,.31)";c.beginPath();c.arc(xx,yy,i===1?3:2.2,0,T);c.fill()}
    /* hands and arms change silhouette: pocket, lapel, belt, crossed, both pockets */
    c.strokeStyle="#0b0b0e";c.lineWidth=Math.max(13,h*.062);c.lineCap="round";
    if(cfg.arm==="crossed"){c.beginPath();c.moveTo(sx-sw*.43,-h*.64);c.lineTo(-sw*.18,-h*.49);c.lineTo(sw*.34,-h*.55);c.moveTo(sx+sw*.43,-h*.64);c.lineTo(sw*.22,-h*.43);c.lineTo(-sw*.35,-h*.50);c.stroke()}
    else{c.beginPath();c.moveTo(sx-sw*.41,-h*.66);c.lineTo(-sw*.56,-h*.43);c.lineTo(cfg.arm==="belt"?-sw*.34:-sw*.46,-h*.30);c.moveTo(sx+sw*.42,-h*.66);c.lineTo(sw*.54,-h*.46);c.lineTo(cfg.arm==="lapel"?sx+sw*.17:-sw*.41,-h*(cfg.arm==="lapel"?.49:.30));c.stroke()}
    c.fillStyle="rgba(216,210,196,.2)";c.beginPath();c.arc(cfg.arm==="lapel"?sx+sw*.17:-sw*.43,-h*(cfg.arm==="lapel"?.49:.30),5,0,T);c.fill();
    /* neck, profile and jaw are turned differently so the faces catch split light separately */
    let hy=top+5,faceX=sx;
    c.fillStyle="#0a0a0d";c.fillRect(faceX-hd*.30,top-2,hd*.60,h*.11);
    c.beginPath();c.moveTo(faceX-hd*.73,hy-hd*.34);c.bezierCurveTo(faceX-hd*.55,hy-hd*1.22,faceX+hd*.48,hy-hd*1.22,faceX+hd*.74,hy-hd*.30);c.lineTo(faceX+hd*.69,hy+hd*.31);c.lineTo(faceX+hd*.23,hy+hd*.61);c.lineTo(faceX-hd*.45,hy+hd*.48);c.bezierCurveTo(faceX-hd*.84,hy+hd*.17,faceX-hd*.84,hy-hd*.04,faceX-hd*.73,hy-hd*.34);c.closePath();c.fill();c.strokeStyle="rgba(216,210,196,.28)";c.lineWidth=1.7;c.stroke();
    c.beginPath();let nx=faceX+cfg.profile*hd*.77;c.moveTo(nx,hy-hd*.04);c.lineTo(nx+cfg.profile*hd*.20,hy+hd*.19);c.lineTo(nx-cfg.profile*hd*.03,hy+hd*.33);c.fillStyle="#0a0a0d";c.fill();
    /* each hat has its own outline rather than swapping only a crown colour */
    c.fillStyle="#15151a";c.strokeStyle="rgba(216,210,196,.29)";c.lineWidth=1.7;
    if(cfg.hat==="fedora"){c.beginPath();c.ellipse(faceX,hy-hd*.94,hd*1.18,hd*.28,-.05,0,T);c.fill();c.stroke();c.beginPath();c.moveTo(faceX-hd*.72,hy-hd*.96);c.quadraticCurveTo(faceX-hd*.61,hy-hd*1.62,faceX-hd*.12,hy-hd*1.61);c.quadraticCurveTo(faceX+hd*.65,hy-hd*1.52,faceX+hd*.72,hy-hd*.94);c.closePath();c.fill();c.stroke()}
    else if(cfg.hat==="homburg"){c.beginPath();c.ellipse(faceX,hy-hd*.98,hd*1.13,hd*.23,0,0,T);c.fill();c.stroke();c.beginPath();c.moveTo(faceX-hd*.69,hy-hd*.97);c.lineTo(faceX-hd*.58,hy-hd*1.48);c.quadraticCurveTo(faceX,hy-hd*1.62,faceX+hd*.58,hy-hd*1.48);c.lineTo(faceX+hd*.69,hy-hd*.97);c.closePath();c.fill();c.stroke()}
    else if(cfg.hat==="flatcap"){c.beginPath();c.moveTo(faceX-hd*.84,hy-hd*1.00);c.quadraticCurveTo(faceX-hd*.44,hy-hd*1.54,faceX+hd*.42,hy-hd*1.34);c.quadraticCurveTo(faceX+hd*.91,hy-hd*1.24,faceX+hd*1.14,hy-hd*1.02);c.lineTo(faceX+hd*.52,hy-hd*.93);c.closePath();c.fill();c.stroke()}
    else if(cfg.hat==="slouch"){c.beginPath();c.ellipse(faceX,hy-hd*.98,hd*1.38,hd*.26,.06,0,T);c.fill();c.stroke();c.beginPath();c.moveTo(faceX-hd*.80,hy-hd*.98);c.lineTo(faceX-hd*.37,hy-hd*1.55);c.lineTo(faceX+hd*.49,hy-hd*1.49);c.lineTo(faceX+hd*.79,hy-hd*.98);c.closePath();c.fill();c.stroke()}
    else{c.beginPath();c.moveTo(faceX-hd*.80,hy-hd*1.00);c.quadraticCurveTo(faceX-hd*.57,hy-hd*1.50,faceX+hd*.25,hy-hd*1.43);c.quadraticCurveTo(faceX+hd*.75,hy-hd*1.27,faceX+hd*1.04,hy-hd*.96);c.lineTo(faceX+hd*.42,hy-hd*1.06);c.closePath();c.fill();c.stroke()}
    /* a narrow raking light picks one shoulder and one side of every face */
    c.save();c.globalCompositeOperation="screen";c.strokeStyle="rgba(239,233,218,.26)";c.lineWidth=2;c.beginPath();c.moveTo(faceX-hd*.67,hy-hd*.32);c.quadraticCurveTo(faceX-hd*.84,hy,faceX-hd*.52,hy+hd*.47);c.stroke();c.beginPath();c.moveTo(sx-sw*.34,top+3);c.quadraticCurveTo(-sw*.52,-h*.62,-sw*.46,-h*.39);c.stroke();c.restore();
    if(i===2){c.fillStyle=C.red;c.beginPath();c.moveTo(sx-4,-h*.65);c.lineTo(sx+7,-h*.65);c.lineTo(sx+10,-h*.43);c.lineTo(sx-1,-h*.37);c.lineTo(sx-10,-h*.43);c.closePath();c.fill();c.strokeStyle="rgba(255,255,255,.22)";c.lineWidth=1.5;c.stroke()}
    c.restore();
  }
  function lineup(c,t){
    wall(c,t,-1,.07);c.fillStyle="rgba(0,0,0,.27)";c.fillRect(0,0,1280,720);
    /* height wall and natural slat beams */
    c.fillStyle="#141418";c.fillRect(48,122,1038,518);c.strokeStyle="rgba(216,210,196,.24)";c.lineWidth=2;c.strokeRect(48,122,1038,518);
    for(let i=0;i<12;i++){let y=150+i*40;line(c,76,y,1054,y,i%4===0?"rgba(216,210,196,.22)":"rgba(216,210,196,.1)",i%4===0?2:1,1);if(i%4===0){c.font='400 14px "Poller One","Trirong",serif';c.fillStyle="#9d9789";c.fillText(String(190-i*10),54,y+5)}}
    line(c,112,152,112,618,"rgba(216,210,196,.48)",3,1);for(let i=0;i<24;i++){let y=156+i*20;line(c,96,y,112,y,"rgba(216,210,196,.32)",1,1)}
    const xs=[177,365,553,741,929], hs=[386,408,442,418,382];
    for(let i=0;i<5;i++){glow(c,xs[i]+55,basePlane(i),120,"rgba(216,210,196,.055)");person(c,xs[i],622,hs[i],i)}
    /* shallow floor reflections and scuffs */
    for(let i=0;i<40;i++){let x=70+i*25,y=632+(i%4)*4;line(c,x,y,x+14+(i%3)*5,y,"rgba(216,210,196,.13)",1,1)}
    /* second pass: wall chalk, garment stitches and pooled contact shadows */
    for(let i=0;i<24;i++){let x=124+(i*37)%900,y=150+(i*29)%450;line(c,x,y,x+10+(i%4)*2,y+3,"rgba(216,210,196,.055)",1,1)}for(let i=0;i<5;i++){let x=xs[i],h=hs[i];for(let j=0;j<6;j++)line(c,x-24+j*8,622-h*.61,x-20+j*8,622-h*.35,"rgba(0,0,0,.34)",1,1);c.save();c.globalCompositeOperation="screen";glow(c,x,624,84,"rgba(216,210,196,.035)");c.restore()}line(c,64,618,1072,618,"rgba(216,210,196,.18)",2,1);
  }
  const basePlane=i=>570-i*2;
  function phone(c,t){
    wall(c,t,-1,-.06);c.fillStyle="rgba(0,0,0,.22)";c.fillRect(0,0,1280,720);
    line(c,34,646,580,646,"rgba(216,210,196,.15)",2,1);
    /* long coiled line cord hangs behind the set, then enters the base */
    c.save();c.strokeStyle="rgba(0,0,0,.66)";c.lineWidth=8;c.beginPath();c.moveTo(144,303);c.bezierCurveTo(72,316,62,364,73,402);c.stroke();c.restore();
    for(let i=0;i<29;i++){
      let yy=386+i*7.2,xx=76+Math.sin(i*.17)*4;
      c.strokeStyle="#09090b";c.lineWidth=5;c.beginPath();c.ellipse(xx,yy,19,7,.28,0,T);c.stroke();
      c.strokeStyle="rgba(216,210,196,.28)";c.lineWidth=1.2;c.beginPath();c.ellipse(xx-2,yy-2,16,5,.28,Math.PI*1.04,Math.PI*1.82);c.stroke()
    }
    c.strokeStyle="#09090b";c.lineWidth=6;c.beginPath();c.moveTo(78,588);c.bezierCurveTo(98,613,116,601,151,568);c.stroke();
    /* heavy bell-shaped base: the widest silhouette sits on four small feet */
    shadow(c,302,629,249,38,.72);
    c.fillStyle="#070709";for(const x of [124,190,406,479])c.beginPath(),c.ellipse(x,628,28,10,0,0,T),c.fill();
    c.beginPath();c.moveTo(84,574);c.bezierCurveTo(77,515,103,448,168,402);c.bezierCurveTo(197,380,248,354,302,347);c.bezierCurveTo(371,345,449,379,497,432);c.bezierCurveTo(535,477,532,552,482,604);c.lineTo(149,628);c.bezierCurveTo(113,618,91,605,84,574);c.closePath();let pg=c.createLinearGradient(77,348,535,631);pg.addColorStop(0,"#3a3a41");pg.addColorStop(.42,"#202026");pg.addColorStop(.75,"#101014");pg.addColorStop(1,"#050507");c.fillStyle=pg;c.fill();c.strokeStyle="rgba(216,210,196,.31)";c.lineWidth=3;c.stroke();
    /* raised cradle saddle and the two hooked forks that actually hold the handset */
    c.save();c.beginPath();c.moveTo(136,402);c.bezierCurveTo(180,356,430,351,479,400);c.lineTo(458,431);c.bezierCurveTo(398,395,219,395,157,431);c.closePath();c.fillStyle="#18181d";c.fill();c.strokeStyle="rgba(216,210,196,.26)";c.lineWidth=2;c.stroke();
    c.strokeStyle="#0b0b0e";c.lineWidth=21;c.lineCap="round";c.beginPath();c.moveTo(151,401);c.bezierCurveTo(136,377,139,350,158,332);c.moveTo(455,401);c.bezierCurveTo(470,377,466,348,446,329);c.stroke();
    c.strokeStyle="rgba(216,210,196,.29)";c.lineWidth=3;c.beginPath();c.moveTo(146,391);c.bezierCurveTo(137,369,140,350,153,338);c.moveTo(460,390);c.bezierCurveTo(468,365,461,347,450,337);c.stroke();c.restore();
    /* rotary dial: separate finger plate, ten real hole wells, numbers and a metal stop */
    glow(c,296,502,112,"rgba(216,210,196,.09)");
    const dg=c.createRadialGradient(272,477,8,296,502,91);dg.addColorStop(0,"#47474f");dg.addColorStop(.55,"#25252b");dg.addColorStop(1,"#09090c");c.fillStyle=dg;c.beginPath();c.arc(296,502,89,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.48)";c.lineWidth=3;c.stroke();
    c.strokeStyle="rgba(216,210,196,.18)";c.lineWidth=1.5;c.beginPath();c.arc(296,502,78,0,T);c.stroke();
    const nums=["1","2","3","4","5","6","7","8","9","0"];
    c.font='400 16px "Poller One","Trirong",serif';c.textAlign="center";c.textBaseline="middle";
    for(let i=0;i<10;i++){let a=-2.58+i*T/10,hx=296+Math.cos(a)*57,hy=502+Math.sin(a)*57;c.fillStyle="#07070a";c.beginPath();c.arc(hx,hy,16,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.35)";c.lineWidth=1.6;c.stroke();c.fillStyle="rgba(216,210,196,.34)";c.beginPath();c.arc(hx-4,hy-5,3,0,T);c.fill();let nx=296+Math.cos(a)*78,ny=502+Math.sin(a)*78;c.fillStyle="#d8d2c4";c.fillText(nums[i],nx,ny)}
    c.save();c.translate(296,502);c.rotate(-1.29);c.fillStyle="#b9b2a3";c.beginPath();c.roundRect(-7,-49,14,24,5);c.fill();c.strokeStyle="rgba(0,0,0,.5)";c.lineWidth=2;c.stroke();c.restore();
    const hub=c.createRadialGradient(286,491,3,296,502,34);hub.addColorStop(0,"#4c4c54");hub.addColorStop(.7,"#1c1c21");hub.addColorStop(1,"#070709");c.fillStyle=hub;c.beginPath();c.arc(296,502,34,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.32)";c.stroke();
    /* the one red element in this scene: a small numbered dial centre */
    c.save();c.translate(296,502);c.rotate(cardOn?1.6:0);c.fillStyle=C.red;c.beginPath();c.arc(0,0,14,0,T);c.fill();c.strokeStyle="rgba(255,255,255,.32)";c.lineWidth=2;c.beginPath();c.arc(0,0,14,.2*(cardOn?1:0),2.5);c.stroke();c.restore();
    /* one-piece 1940s handset seated across the cradle: earpiece left, mouthpiece right */
    c.save();c.translate(302,283);c.rotate(-.055);shadow(c,7,14,207,29,.6);c.beginPath();c.moveTo(-190,10);c.bezierCurveTo(-198,-25,-177,-55,-147,-56);c.bezierCurveTo(-116,-57,-86,-39,-58,-24);c.bezierCurveTo(-28,-49,28,-49,58,-24);c.bezierCurveTo(88,-42,125,-56,157,-53);c.bezierCurveTo(187,-48,200,-14,188,25);c.bezierCurveTo(154,43,119,18,77,17);c.bezierCurveTo(39,15,11,27,-8,28);c.bezierCurveTo(-37,25,-65,18,-97,21);c.bezierCurveTo(-139,14,-164,45,-190,10);c.closePath();let rg=c.createLinearGradient(0,-62,0,42);rg.addColorStop(0,"#43434b");rg.addColorStop(.40,"#1b1b20");rg.addColorStop(1,"#050507");c.fillStyle=rg;c.fill();c.strokeStyle="rgba(216,210,196,.34)";c.lineWidth=2.7;c.stroke();
    /* flared earpiece rim and perforated mouth grille */
    c.fillStyle="#202027";c.beginPath();c.ellipse(-148,3,33,40,-.20,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.34)";c.lineWidth=2.2;c.stroke();c.fillStyle="#09090c";c.beginPath();c.ellipse(-148,5,18,23,-.20,0,T);c.fill();
    c.fillStyle="#25252b";c.beginPath();c.ellipse(149,5,35,36,.13,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.34)";c.lineWidth=2;c.stroke();for(let row=-1;row<=1;row++)for(let col=-1;col<=1;col++){c.fillStyle="#050507";c.beginPath();c.arc(149+col*10,5+row*10,3.1,0,T);c.fill()}
    c.strokeStyle="rgba(216,210,196,.23)";c.lineWidth=2.5;c.beginPath();c.moveTo(-94,-15);c.bezierCurveTo(-43,-30,34,-31,92,-15);c.stroke();c.restore();
    /* address card lying beside the telephone; its DOM flip control sits above it */
    const card=(x,y,w,h,rot,fill)=>{c.save();c.translate(x+w/2,y+h/2);c.rotate(rot);shadow(c,12,17,w*.52,h*.53,.48);let g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#d6d0c2");g.addColorStop(.62,fill);g.addColorStop(1,"#756f62");c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);c.strokeStyle="rgba(255,255,255,.27)";c.lineWidth=2;c.strokeRect(-w/2,-h/2,w,h);for(let i=0;i<4;i++)line(c,-w*.37,-h*.3+i*17,w*(.2+(i%2)*.13),-h*.3+i*17,"rgba(36,35,34,.38)",2,1);c.restore()};
    card(618,274,184,226,.04,"#aaa393");
    /* secondary wear: bell rivets, chrome glint and desk scratches */
    for(let i=0;i<7;i++){let a=.24+i*.34,x=296+Math.cos(a)*220,y=576+Math.sin(a)*26;c.fillStyle="rgba(216,210,196,.26)";c.beginPath();c.arc(x,y,2.2,0,T);c.fill()}
    c.save();c.globalCompositeOperation="screen";c.strokeStyle="rgba(239,233,218,.19)";c.lineWidth=2.2;c.beginPath();c.moveTo(116,434);c.bezierCurveTo(172,390,230,369,290,363);c.stroke();c.beginPath();c.moveTo(112,243);c.bezierCurveTo(190,215,260,211,324,226);c.stroke();c.restore();
    for(let i=0;i<30;i++){let x=55+(i*67)%520,y=603+(i%5)*7;line(c,x,y,x+12+(i%3)*5,y+2,"rgba(216,210,196,.07)",1,1)}
  }
  function corridor(c,t){
    wall(c,t,1,.075);c.fillStyle="rgba(0,0,0,.22)";c.fillRect(0,0,1280,720);
    const vx=640,vy=278;
    /* corridor shell */
    q(c,[[0,0],[1280,0],[1120,112],[160,112]],"#101115");q(c,[[0,720],[1280,720],[1120,592],[160,592]],"#17171b");
    q(c,[[0,0],[160,112],[160,592],[0,720]],"#202027");q(c,[[1280,0],[1120,112],[1120,592],[1280,720]],"#18181e");
    /* ceiling and floor perspective seams */
    for(let i=0;i<8;i++){let f=i/7;let bx=160+f*960;line(c,bx,112,vx+(bx-vx)*.1,vy-45,"rgba(216,210,196,.12)",1,1);let by=592+((i%3)-1)*33;line(c,160+f*960,by,vx+(f-.5)*140,vy+48,"rgba(216,210,196,.09)",1,1)}
    for(let i=0;i<10;i++){line(c,0,720-i*10,1280,720-i*10,"rgba(0,0,0,.22)",2,1)}
    /* doors on side walls, back-to-front for occlusion */
    const doors=[
      {side:-1,a:.20,b:.43,x:180,label:1},{side:1,a:.22,b:.48,x:960,label:2},
      {side:-1,a:.48,b:.72,x:310,label:3},{side:1,a:.52,b:.77,x:815,label:4}
    ];
    doors.forEach((d,i)=>{let x0=d.x, w=d.side<0?118:118, y0=180+i*5, h=310+i*20;c.save();c.transform(1,0,d.side*.12,1,0,0);shadow(c,x0+w*.52,y0+h+20,w*.62,24,.46);c.fillStyle="#0c0c10";c.fillRect(x0-7,y0-7,w+14,h+14);let dg=c.createLinearGradient(x0,y0,x0+w,y0+h);dg.addColorStop(0,"#3e3c38");dg.addColorStop(.48,"#27262a");dg.addColorStop(1,"#111115");c.fillStyle=dg;c.fillRect(x0,y0,w,h);c.strokeStyle="rgba(216,210,196,.27)";c.lineWidth=2;c.strokeRect(x0+12,y0+16,w-24,h-38);c.fillStyle="#c7c0b1";c.beginPath();c.arc(x0+(d.side<0?w-19:19),y0+h*.52,6,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.24)";c.lineWidth=1.5;c.beginPath();c.moveTo(x0+w*.23,y0+45);c.lineTo(x0+w*.77,y0+h*.45);c.moveTo(x0+w*.77,y0+45);c.lineTo(x0+w*.23,y0+h*.45);c.stroke();c.restore()});
    /* end door with one red tag */
    const x0=564,y0=154,w=154,h=330;shadow(c,642,500,102,25,.56);c.fillStyle="#09090c";c.fillRect(x0-9,y0-9,w+18,h+18);let dg=c.createLinearGradient(x0,y0,x0+w,y0+h);dg.addColorStop(0,"#343330");dg.addColorStop(.55,"#202024");dg.addColorStop(1,"#111115");c.fillStyle=dg;c.fillRect(x0,y0,w,h);c.strokeStyle="rgba(216,210,196,.28)";c.lineWidth=2;c.strokeRect(x0+15,y0+18,w-30,h-44);for(let i=0;i<4;i++){c.fillStyle="#0b0b0e";c.fillRect(x0+28,y0+42+i*68,w-56,42);c.strokeStyle="rgba(216,210,196,.12)";c.strokeRect(x0+28,y0+42+i*68,w-56,42)}c.fillStyle="#a29b8d";c.beginPath();c.arc(x0+w-20,y0+h*.55,7,0,T);c.fill();
    /* the one red tag */
    c.strokeStyle="#d8d2c4";c.lineWidth=1.5;c.beginPath();c.moveTo(x0+w-22,y0+h*.53);c.lineTo(x0+w-38,y0+h*.53+40);c.stroke();c.save();c.translate(x0+w-42,y0+h*.53+57);c.rotate(-.08);q(c,[[-13,-17],[12,-17],[17,20],[-17,20]],C.red,"rgba(255,255,255,.25)",1.5);c.fillStyle="#0b0b0d";c.beginPath();c.arc(0,-8,3,0,T);c.fill();c.restore();
    /* two close door jambs give depth, kept away from the copy */
    q(c,[[60,160],[108,132],[108,646],[60,680]],"#09090d","rgba(216,210,196,.13)",2);q(c,[[1220,150],[1184,126],[1184,650],[1220,684]],"#09090d","rgba(216,210,196,.11)",2);
    /* floor dust */
    for(let i=0;i<26;i++){let x=130+(i*83)%1010,y=610+(i%6)*9;line(c,x,y,x+16+(i%4)*4,y,"rgba(216,210,196,.07)",1,1)}
    /* second pass: wall sconce pools, door metal glints and floor reflections */
    c.save();c.globalCompositeOperation="screen";for(let i=0;i<5;i++){let side=i%2?-1:1,x=side<0?178+i*15:1102-i*15,y=176+(i%3)*128;glow(c,x,y,82,"rgba(216,210,196,.055)");c.fillStyle="rgba(239,233,218,.34)";c.beginPath();c.ellipse(x,y,10,21,0,0,T);c.fill()}for(let i=0;i<8;i++){let y=636+i*7;line(c,300-i*19,y,980+i*19,y,"rgba(216,210,196,.055)",1,1)}c.restore();for(let i=0;i<18;i++){let x=220+(i*83)%820,y=144+(i*53)%430;line(c,x,y,x+1.5,y+19,"rgba(216,210,196,.09)",1,1)}
  }
  function chairAndHat(c,t){
    wall(c,t,1,-.115);c.fillStyle="rgba(0,0,0,.12)";c.fillRect(0,0,1280,720);
    /* chair shadow and floor line */
    shadow(c,900,680,330,38,.72);line(c,540,656,1280,656,"rgba(216,210,196,.14)",2,1);
    /* chair wood parts with worn highlights */
    const wood=(x,y,w,h,rot)=>{c.save();c.translate(x,y);c.rotate(rot);let g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"#19171a");g.addColorStop(.48,"#332b27");g.addColorStop(1,"#0c0b0d");c.fillStyle=g;c.beginPath();c.roundRect(-w/2,-h/2,w,h,15);c.fill();c.strokeStyle="rgba(216,210,196,.2)";c.lineWidth=2;c.stroke();for(let i=0;i<4;i++)line(c,-w*.32+i*w*.15,-h*.4,-w*.3+i*w*.15,h*.4,"rgba(216,210,196,.06)",1,1);c.restore()};
    wood(840,238,500,52,-.03);wood(560,352,160,56,-.18);wood(1120,352,160,56,.18);wood(590,458,54,400,-.03);wood(1090,458,54,400,.03);wood(840,336,440,76,.02);
    /* seat cushion is dark, with red represented only by the hatband */
    c.save();c.translate(840,442);c.rotate(.02);shadow(c,7,14,220,32,.55);let sg=c.createLinearGradient(0,-50,0,50);sg.addColorStop(0,"#3a3130");sg.addColorStop(.48,"#1c191b");sg.addColorStop(1,"#09090b");c.fillStyle=sg;c.beginPath();c.roundRect(-250,-43,500,86,24);c.fill();c.strokeStyle="rgba(216,210,196,.25)";c.lineWidth=2;c.stroke();for(let i=0;i<6;i++){c.fillStyle="#09090c";c.beginPath();c.arc(-200+i*64,-12,4,0,T);c.fill()}c.restore();
    /* rain shadow from window falls between the chair rails */
    c.save();c.globalCompositeOperation="screen";for(let i=0;i<4;i++){let a=66+i*42;let lg=c.createLinearGradient(1130,a,760,a+180);lg.addColorStop(0,"rgba(216,210,196,.12)");lg.addColorStop(1,"rgba(216,210,196,0)");q(c,[[1130,a],[1130,a+14],[760,a+194],[760,a+180]],lg)}c.restore();
    /* hat resting on seat, same red band as the cover */
    fedora(c,910,215,1.12,true);
    c.strokeStyle="rgba(216,210,196,.28)";c.lineWidth=2;c.beginPath();c.arc(910,215,190,Math.PI*.13,Math.PI*.58);c.stroke();
    /* still smoke from a cup on the side table */
    smoke(c,t,(c,tt,j)=>{let ph=tt*.4+j*.31;c.moveTo(557,525);c.bezierCurveTo(570+Math.sin(ph)*12,472,534+Math.cos(ph)*12,425,564,374)},.08);
    /* cup */
    shadow(c,567,586,39,10,.56);c.fillStyle="#1c1c20";c.beginPath();c.ellipse(561,566,31,9,0,0,T);c.fill();c.fillStyle="#0b0b0d";c.beginPath();c.ellipse(561,565,24,6,0,0,T);c.fill();c.strokeStyle="rgba(216,210,196,.28)";c.lineWidth=2;c.beginPath();c.arc(592,554,14,Math.PI*.55,Math.PI*1.55);c.stroke();
    /* small watermark scratches at the lower edge */
    for(let i=0;i<18;i++)line(c,590+(i*41)%620,610+(i%5)*9,620+(i*41)%620,610+(i%5)*9,"rgba(216,210,196,.07)",1,1);
    /* second pass: chair-leg reflections, wood grain and a cold window rim around the hat */
    c.save();c.globalCompositeOperation="screen";for(let i=0;i<4;i++){let x=826+i*61;let lg=c.createLinearGradient(x,648,x,706);lg.addColorStop(0,"rgba(216,210,196,.13)");lg.addColorStop(1,"rgba(216,210,196,0)");c.fillStyle=lg;c.fillRect(x-7,648,14,58)}for(let i=0;i<12;i++){let y=212+i*13;line(c,780,y,1078,y,"rgba(216,210,196,.035)",1,1)}c.restore();c.strokeStyle="rgba(239,233,218,.2)";c.lineWidth=2;c.beginPath();c.arc(910,215,178,Math.PI*.16,Math.PI*.47);c.stroke();
  }
  const scenes={1:silhouette,2:desk,3:evidenceRoom,4:alibi,5:lineup,6:phone,7:corridor,8:chairAndHat};
  live.canvas(".nd-scene",function(c,w,h,t){
    const k=w/1280;c.save();c.scale(k,k);c.clearRect(0,0,1280,720);
    const n=+c.canvas.dataset.scene;
    if(n===1){wall(c,t,1,-.105);silhouette(c)}
    else if(n===2)desk(c,t,1,.095);
    else if(n===3)evidenceRoom(c,t);
    else if(n===4)alibi(c,t);
    else if(n===5)lineup(c,t);
    else if(n===6)phone(c,t);
    else if(n===7)corridor(c,t);
    else if(n===8)chairAndHat(c,t);
    c.restore();
  },{rest:4});

  const torch=document.getElementById("ndTorch"), cnt=document.getElementById("ndCount"), say=document.getElementById("ndSay");
  function torchText(v){
    /* a clue stays found once the light has touched it */
    CLUES.forEach(([x,y],i)=>{if(Math.hypot(x-105-v*6.65,y-322)<TORCH_R)found.add(i)});const left=6-found.size;
    cnt.textContent=found.size+" / 6";say.textContent=left?"ความมืดยังเก็บไว้อีก "+left+" จุด":"เห็นครบหกจุดแล้ว ทุกอย่างชี้ไปที่ประตูหลังบ้าน";torch.setAttribute("aria-valuetext","ลำแสงอยู่ที่ "+Math.round(v)+" เปอร์เซ็นต์ พบ "+found.size+" จาก 6");
  }
  live.drag(torch,{label:"เลื่อนลำแสงไปตามห้องหลักฐาน",min:0,max:100,step:1,value:45,text:function(v){return "ลำแสงอยู่ที่ "+v+" เปอร์เซ็นต์"},track:torch.parentElement,input:function(v){torchP=v/100;torch.style.setProperty("--p",v+"%");torchText(v);if(live.still()){const s=document.querySelector('.nd-scene[data-scene="3"]');if(s&&s.redraw)s.redraw()}}});
  torch.style.setProperty("--p","45%");torchText(45);

  const flip=document.getElementById("ndFlip"),note=document.getElementById("ndCardNote"),cardTop=document.getElementById("ndCardTop"),cardBig=document.getElementById("ndCardBig"),cardSmall=document.getElementById("ndCardSmall");
  function flipCard(){
    cardOn=cardOn?0:1;flip.setAttribute("aria-pressed",cardOn?"true":"false");
    cardTop.textContent=cardOn?"ข้อความด้านหลัง":"บัตรที่อยู่ · ด้านหน้า";
    cardBig.textContent=cardOn?"โทร 23:11":"บ้านเลขที่ 9";
    cardSmall.textContent=cardOn?"สายเส้นเดิมเรียกกลับมาอีกครั้ง":"ซอยฝนหลวง · แขวงตัวอย่าง";
    note.textContent=cardOn?"สาย 23:11 มาจากหมายเลขเดียวกับบ้านเลขที่เก้า":"ที่อยู่บนซองตรงกับบ้านเลขที่เก้า";
    flip.classList.remove("is-turning");void flip.offsetWidth;flip.classList.add("is-turning");
    const s=document.querySelector('.nd-scene[data-scene="6"]');if(s&&s.redraw)s.redraw();
  }
  flip.addEventListener("click",flipCard);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){document.querySelectorAll(".nd-scene").forEach(function(c){if(c.redraw)c.redraw()})});
}
`,
};
