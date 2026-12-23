// Brass Orrery: one dark planetarium and one brass orbital instrument, seen from a different crop on every slide.
// The deck teaches true orbital periods, scale, eclipse geometry and moon phases; slide 3 and 6 are playable.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "orrery", S = `[data-style="${id}"]`;
const BG = "#0a1024", DEEP = "#141d3d", BRASS = "#d9b36a", INK = "#f3e8cf", SKY = "#8fb7d9", MUTE = "#c8c2b7";
const N = 8, brand = "ท้องฟ้าจำลองวงแหวน";
const foot = "ชื่อและโครงการเป็นเรื่องสมมติ · ใช้เพื่อการเรียนรู้";
const s = (n, section, body, kicker = "") => slide({
  cls: `orr or${n}`, mark: "◉", brand, section, kicker, foot, n, total: N,
  back: `<canvas class="orr-sky" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Brass Orrery", category: "science", register: "education", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Cormorant+SC:wght@500;600&family=Fahkwang:wght@300;400;500;600&display=swap",
  icons: [["planet", "fill"]],
  routing: {
    useWhen: "คาบเรียนดาราศาสตร์ นิทรรศการวิทยาศาสตร์ และเรื่องที่ต้องอธิบายเวลา ขนาด และวงโคจรด้วยภาพเดียวกัน",
    fonts: "Cormorant SC EN · Fahkwang TH",
    grammar: "ท้องฟ้าจำลองมืดล้อมหุ่นทองเหลืองที่ย้ายศูนย์กลางและมุมเอียงทุกหน้า ข้อความอยู่ในพื้นที่มืดและไม่ทับตัวหุ่น ผู้ชมเลื่อนปีหรือเลือกเม็ดดาวแล้วเห็นทั้งข้อความและภาพเปลี่ยนตาม",
    avoid: "งานขายสินค้า เอกสารงบประมาณ หรือหน้าที่ต้องใช้ตารางตัวเลขหนาแน่น"
  },
  css: shellCss(id, {
    a1: SKY, a2: BRASS, a3: INK, bg0: BG, bg1: DEEP, ink: INK, muted: MUTE,
    line: "rgba(217,179,106,.38)", soft: "#1a264d"
  }, {
    display: '"Cormorant SC","Fahkwang",serif',
    sans: '"Fahkwang","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:radial-gradient(90% 90% at 68% 24%,#19244d 0,${BG} 62%,#070b18 100%)}
${S} .orr-sky{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} :is(h1,h2){font-family:"Fahkwang",sans-serif;font-weight:500;color:${INK};text-shadow:0 2px 14px #050815}
${S} h1{font-size:98px;line-height:1.34;letter-spacing:-.02em}
${S} h2{font-size:50px;line-height:1.34;letter-spacing:-.015em}
${S} p{font-size:18px;line-height:1.62;color:${INK};text-shadow:0 2px 10px #050815}
${S} strong{font-weight:600;color:${BRASS}}
${S} .en{display:block;margin-bottom:10px;font:600 23px/1.2 "Cormorant SC",serif;letter-spacing:.16em;color:${BRASS}}
${S} .t p{margin-top:16px;max-width:520px}
html${S}${S} .header{left:48px;top:22px;padding:0}
${S} .header .mark{width:30px;height:30px;color:${BRASS};font-size:24px;line-height:1}
${S} .brand-text strong{font:500 14px/1.4 "Fahkwang";letter-spacing:.02em}
${S} .brand-text span{font-size:12px;color:${MUTE}}
html${S}${S} .footer{color:${MUTE};font-size:12px}
${S} .or1 .t{left:56px;top:264px;width:570px}
${S} .or1 .t p{width:430px}
${S} .or2 .t{left:56px;top:86px;width:590px}
${S} .or2 .cap{top:536px;padding:9px 14px 9px 16px;border-left:2px solid ${BRASS};background:rgba(7,11,26,.86)}
${S} .or2 .cap b{display:block;font:500 22px/1.35 "Fahkwang";color:${INK}}
${S} .or2 .cap span{display:block;margin-top:3px;font:500 17px/1.45 "Fahkwang";color:${MUTE}}
${S} .or2 .cap.a{left:72px;width:310px}${S} .or2 .cap.b{left:635px;width:360px}
${S} .or3 .t{left:56px;top:86px;width:310px}
${S} .or3 h2{font-size:46px}${S} .or3 .t p{margin-top:12px}
${S} .or3 .year{left:56px;top:320px;width:310px;padding:8px 0 8px 16px;border-left:3px solid ${BRASS}}
${S} .or3 .year>span{display:block;font-size:16px;color:${MUTE}}
${S} .or3 .year b{display:block;font:500 68px/1.08 "Fahkwang";color:${INK};letter-spacing:-.03em;white-space:nowrap}
${S} .or3 .year small{font-size:22px;color:${BRASS};margin-left:6px;letter-spacing:0}
${S} .or3 .align{left:56px;top:444px;width:310px;font-size:20px!important;line-height:1.5;color:${INK}!important}
${S} .or3 .period{left:56px;top:520px;width:280px;font-size:16px!important;line-height:1.5;color:${MUTE}!important}
${S} .or3 .side{display:none}
${S} .or3 .side b{display:block;font:600 20px/1.4 "Fahkwang";color:${BRASS};letter-spacing:.02em}
${S} .or3 .side p{margin-top:12px}
${S} .lever{left:56px;top:560px;width:310px;height:58px;touch-action:pan-y}
${S} .lever::before{content:"";position:absolute;left:0;right:0;top:28px;height:2px;background:linear-gradient(90deg,${SKY},${BRASS})}
${S} .lever i{position:absolute;top:20px;width:2px;height:18px;background:${MUTE}}
${S} .knob{position:absolute;left:var(--p,0%);top:4px;width:48px;height:48px;margin-left:-24px;border-radius:50%;border:2px solid ${INK};background:radial-gradient(circle at 35% 28%,#fff0c7,${BRASS} 44%,#6b481f 100%);cursor:grab}
${S} :is(.knob,.bead):focus-visible{outline:3px solid ${INK};outline-offset:4px}
${S} .rl{top:616px;width:120px;font-size:14px!important;color:${MUTE}!important}
${S} .rl.a{left:56px}${S} .rl.b{left:246px;text-align:right}
${S} .or4 .t{left:56px;top:86px;width:260px}
${S} .or4 .note{left:56px;top:338px;width:260px;padding-left:16px;border-left:2px solid ${BRASS}}
${S} .or4 .note b{display:block;font:500 22px/1.4 "Fahkwang";color:${INK}}
${S} .or4 .note span{display:block;margin-top:6px;font-size:16px;line-height:1.55;color:${MUTE}}
${S} .time{position:absolute;width:112px;padding:6px 12px;background:rgba(6,10,24,.82);border-left:2px solid ${BRASS};font:500 22px/1.35 "Fahkwang";color:${INK};text-shadow:0 2px 8px #050815}
${S} .time.t6{left:520px;top:64px}${S} .time.t12{left:994px;top:154px}
${S} .time.t18{left:684px;top:570px}${S} .time.t0{left:150px;top:458px}
${S} .or5 .t{left:360px;top:68px;width:430px}
${S} .or5 h2{font-size:46px}
${S} .or5 .t p{max-width:430px}
${S} .tag{position:absolute;width:150px;padding:8px 12px;background:rgba(6,10,24,.82);border-left:2px solid ${BRASS};font:500 18px/1.4 "Fahkwang";color:${INK}}
${S} .tag.a{left:620px;top:382px}${S} .tag.b{left:892px;top:468px}
${S} .or5 .scale{display:none}
${S} .or6 .t{left:260px;top:86px;width:520px;text-align:center}
${S} .or6 .t p{margin-left:auto;margin-right:auto;max-width:500px}
${S} .beadbox{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .bead{position:absolute;left:var(--px);top:var(--py);width:48px;height:48px;padding:0;border:2px solid transparent;border-radius:50%;background:none;color:${INK};pointer-events:auto;cursor:pointer}
${S} .bead[aria-pressed=true]{border-color:${BRASS};box-shadow:0 0 0 5px rgba(217,179,106,.18)}
${S} .or6 .out{left:820px;top:86px;width:400px;padding:8px 16px;border-left:3px solid ${BRASS};background:rgba(6,10,24,.92)}
${S} .or6 .out span{display:block;font-size:16px;color:${MUTE}}
${S} .or6 .out b{display:block;font:500 34px/1.28 "Fahkwang";color:${INK}}
${S} .or6 .out .val{display:block;font:500 48px/1.2 "Fahkwang";color:${BRASS};letter-spacing:-.02em;white-space:nowrap}
${S} .or6 .out small{display:block;font-size:17px;color:${MUTE};margin-top:2px}
${S} .or6 .scaleNote{left:56px;top:548px;width:400px;padding-left:16px;border-left:2px solid ${BRASS}}
${S} .or6 .scaleNote b{display:block;font:500 21px/1.45 "Fahkwang";color:${INK}}
${S} .or6 .scaleNote span{display:block;margin-top:5px;font-size:16px;line-height:1.5;color:${MUTE}}
${S} .or7 .t{left:56px;top:86px;width:360px}
${S} .or7 .phase{left:56px;top:366px;width:360px;padding-left:16px;border-left:2px solid ${BRASS}}
${S} .or7 .phase b{display:block;font:500 19px/1.5 "Fahkwang";color:${INK}}
${S} .or7 .phase span{display:block;margin-top:8px;font-size:18px;line-height:1.6;color:${MUTE}}
${S} .or8 .t{left:84px;top:178px;width:760px}
${S} .or8 h1{font-size:94px}
${S} .or8 .t p{max-width:520px;margin-top:18px}
@keyframes orrIn{from{opacity:0;transform:translateY(24px) scale(.975);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:orrIn;animation-duration:1s}
${S} .slide.active [data-words] .w{animation-name:orrIn;animation-duration:.9s}
@media(max-width:720px){
  ${S} .orr-sky{position:relative;width:100%;height:auto;aspect-ratio:16/9}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:54px}${S} h2{font-size:34px}
  ${S} .or2 .cap,.or6 .out,.or3 .year{background:rgba(6,10,24,.62)}
  ${S} .time{position:relative!important;left:auto!important;top:auto!important;display:inline-block;margin:5px 6px 0 0;width:auto!important}
  ${S} .beadbox{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;height:auto!important;padding:18px 22px!important}
  ${S} .bead{position:relative!important;left:auto!important;top:auto!important;width:48px!important;height:48px!important;border-color:${BRASS};background:rgba(20,29,61,.92);pointer-events:auto}
  ${S} .bead::after{content:attr(data-n);font:500 18px/44px "Fahkwang";color:${INK}}
  ${S} .lever{height:58px!important;margin:12px 22px 12px;padding:0!important;left:auto!important;top:auto!important;width:auto!important}
  ${S} .t p{max-width:none!important;width:auto!important}
  ${S} .rl{top:auto!important;left:auto!important;width:auto!important;text-align:left!important}
}
`,
  slides: [
    s(1, "ปาฐกถาเปิด", `<div class="t"><span class="en">BRASS ORRERY</span><h1 data-words>จักรวาล<br>หมุนรอบดวงอาทิตย์</h1><p data-animate>หุ่นทองเหลืองนี้ย่อวงโคจรทั้งระบบให้อยู่ในกำมือ แล้วค่อย ๆ คลี่เวลาให้เห็น</p></div>`, "หอดูดาวจำลอง"),
    s(2, "ขนาดจริง", `<div class="t"><h2 data-words>เส้นผ่านศูนย์กลาง<br>ต่างกัน 3.86 เท่า</h2><p data-animate>โลกกับดาวเนปจูนวาดตามสัดส่วนจริงจากข้อมูลดาวเคราะห์</p></div>
      <div class="cap a" data-animate><b>โลก</b><span>เส้นผ่านศูนย์กลาง 12,742 กม.</span></div>
      <div class="cap b" data-animate><b>ดาวเนปจูน</b><span>เส้นผ่านศูนย์กลาง 49,244 กม.</span></div>`, "เปรียบเทียบดาวเคราะห์"),
    s(3, "คันเวลา", `<div class="t"><h2 data-words>หนึ่งปีคือ<br>หนึ่งรอบโคจร</h2><p>ดาวพฤหัสบดีใช้เวลา 11.86 ปี</p></div>
      <div class="year" data-animate><span>จำลองเวลา</span><b><span id="orY">0.0</span><small>ปี</small></b></div>
      <p class="align" id="orS"></p>
      <div class="lever" id="orLever"><i style="left:0"></i><i style="left:50%"></i><i style="left:100%"></i><div class="knob" id="orKnob" lang="th" aria-label="เลือกปีที่จำลอง"></div></div>
      <p class="rl a">เริ่มต้น</p><p class="rl b">30 ปี</p>`, "คันเวลา"),
    s(4, "หนึ่งวัน", `<div class="t"><h2 data-words>หนึ่งวัน<br>ของโลก</h2><p data-animate>ด้านที่รับแสงคือกลางวัน อีกด้านอยู่ในเงา</p></div>
      <div class="note" data-animate><b>เส้นแบ่งวันและคืน</b><span>ขอบระหว่างสว่างกับมืดเคลื่อนไปตามการหมุนของโลก</span></div>
      <p class="time t6" data-animate>06:00</p><p class="time t12" data-animate>12:00</p>
      <p class="time t18" data-animate>18:00</p><p class="time t0" data-animate>00:00</p>`, "โลกในหนึ่งวัน"),
    s(5, "สุริยุปราคา", `<div class="t"><h2 data-words>เงาของดวงจันทร์</h2><p data-animate>ภาพย่อให้เห็นแนวแสงจากขอบดวงจันทร์ถึงโลก</p></div>
      <p class="tag a" data-animate>เงามืด</p><p class="tag b" data-animate>เงาหม่น</p>
`, "เรขาคณิตของเงา"),
    s(6, "ระยะแสง", `<div class="t"><h2 data-words>แสงใช้เวลาเดินทาง<br>ต่างกันแค่ไหน</h2><p data-animate>ระยะจริงจากดวงอาทิตย์ สเกลลอการิทึมช่วยให้เห็นครบทั้งแปดดวง</p></div>
      <div class="beadbox" id="orBeads"></div>
      <div class="out" data-animate><span>แสงจากดวงอาทิตย์ถึง</span><b id="orN">โลก</b><strong class="val" id="orT">8.3 นาที</strong><small id="orA">1.00 AU</small></div>
      <div class="scaleNote" data-animate><b>สเกลระยะแบบลอการิทึม</b><span>เส้นเชือกย่อช่วงดาวเคราะห์ใกล้และกางช่วงดาวเคราะห์ไกลออกมา</span></div>`, "เส้นระยะแสง"),
    s(7, "รอบจันทร์", `<div class="t"><h2 data-words>หนึ่งเดือน<br>คือหนึ่งรอบจันทร์</h2><p data-animate>โครงการส่องฟ้าเดือนมีนาคมแบ่งครบ 8 ขั้น ตามรอบดวงจันทร์ 29.5 วัน</p></div>
      <div class="phase" data-animate><b>แปดช่วงของดวงจันทร์</b><span>ข้างขึ้น: จันทร์ดับ · เสี้ยว · ครึ่งดวง · คางหมู</span><span>เต็มดวงอยู่กลางรอบ · ข้างแรม: คางหมู · ครึ่งดวง · เสี้ยว</span></div>`, "เดือนมีนาคมในโครงการ"),
    s(8, "จบการบรรยาย", `<div class="t"><h1 data-words>แล้วเราก็กลับมา<br>ที่บ้านหลังเดิม</h1><p data-animate>ทุกวงโคจรในหุ่นนี้พาเรากลับมาที่โลก จุดเล็ก ๆ ทางขวาของท้องฟ้า</p></div>`, "กลับสู่โลก"),
  ].join(""),
  script: liveJs + String.raw`
{
  const TAU=Math.PI*2, PI=Math.PI, INK='#f3e8cf';
  const $=i=>document.getElementById(i), skyOf=n=>document.querySelector('.orr-sky[data-scene="'+n+'"]');
  const state={year:0,bead:3};
  const fmt=(v,d=1)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
  const rnd=live.rand(20261223);
  const stars=Array.from({length:132},()=>({x:rnd(),y:rnd(),r:.35+rnd()*1.25,p:rnd()*TAU,s:.35+rnd()*1.05,k:rnd()}));
  const dust=Array.from({length:46},()=>({x:rnd(),y:rnd(),r:.25+rnd()*.9,p:rnd()*TAU,a:.07+rnd()*.16}));
  const starCol=['#f3e8cf','#b8d5ee','#e5c27d'];
  function sky(c,w,h,t){
    const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#070b18');bg.addColorStop(.48,'#0a1024');bg.addColorStop(1,'#111b3b');
    c.fillStyle=bg;c.fillRect(0,0,w,h);
    let g=c.createRadialGradient(w*.68,h*.22,0,w*.68,h*.22,w*.72);
    g.addColorStop(0,'rgba(42,62,118,.42)');g.addColorStop(.44,'rgba(20,29,61,.18)');g.addColorStop(1,'rgba(10,16,36,0)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(const s of stars){
      const a=.22+.52*(.5+.5*Math.sin(t*s.s+s.p));
      c.globalAlpha=a;c.fillStyle=starCol[s.k<.72?0:s.k<.9?1:2];
      c.beginPath();c.arc(s.x*w,s.y*h,Math.max(.35,s.r*(.8+.2*Math.sin(t*s.s+s.p))),0,TAU);c.fill();
    }
    c.globalAlpha=1;
    for(const d of dust){c.fillStyle='rgba(217,179,106,'+d.a+')';c.beginPath();c.arc(d.x*w,d.y*h,d.r,0,TAU);c.fill();}
  }
  function veil(c,w,h,x0,y0,x1,y1,a=.82){
    const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(6,10,24,'+a+')');g.addColorStop(.66,'rgba(6,10,24,'+(a*.72)+')');g.addColorStop(1,'rgba(6,10,24,0)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  }
  function glow(c,x,y,r,col,a=.5){
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.28,col.replace('1)','.55)'));g.addColorStop(1,'rgba(0,0,0,0)');
    c.save();c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.restore();
  }
  function ball(c,x,y,r,type,t,light=0,col=null){
    r=Math.max(.7,r);c.save();
    let g=c.createRadialGradient(x-r*.34,y-r*.38,r*.06,x,y,r*1.14);
    if(type==='bead'){g.addColorStop(0,'#fff8e6');g.addColorStop(.26,col||'#d9b36a');g.addColorStop(1,'#081329');}
    else if(type==='earth'){g.addColorStop(0,'#d9f2ff');g.addColorStop(.22,'#6ca8d0');g.addColorStop(.68,'#28557d');g.addColorStop(1,'#0a1b35');}
    else if(type==='neptune'){g.addColorStop(0,'#b7dbff');g.addColorStop(.28,'#5f95dc');g.addColorStop(.72,'#294d9f');g.addColorStop(1,'#0a1947');}
    else if(type==='sun'){g.addColorStop(0,'#fff7da');g.addColorStop(.38,'#f3c56c');g.addColorStop(.78,'#c87925');g.addColorStop(1,'#6b2c12');}
    else if(type==='moon'){g.addColorStop(0,'#fff7dd');g.addColorStop(.62,'#c9b995');g.addColorStop(1,'#5a4e3b');}
    else {g.addColorStop(0,'#fff0c7');g.addColorStop(.42,'#d9b36a');g.addColorStop(1,'#4d3319');}
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
    if(type==='earth'){
      c.fillStyle='rgba(103,157,98,.85)';
      for(const p of [[-.48,-.1,.32,.2,.25],[.05,-.35,.24,.15,-.18],[-.18,.28,.36,.18,.32],[.38,.28,.22,.13,.12]]){
        c.beginPath();c.ellipse(x+p[0]*r,y+p[1]*r,p[2]*r,p[3]*r,p[4],0,TAU);c.fill();
      }
      c.strokeStyle='rgba(243,232,207,.46)';c.lineWidth=Math.max(1,r*.045);
      for(let i=0;i<5;i++){c.beginPath();c.ellipse(x+(i-2)*r*.26,y-r*.12+(i%2)*r*.22,r*.34,r*.09,-.35,0,PI);c.stroke();}
    }else if(type==='neptune'){
      c.fillStyle='rgba(14,34,86,.35)';
      for(let i=0;i<7;i++){c.fillRect(x-r,y-r+i*r*.3,r*2,r*.085);}
      c.fillStyle='rgba(213,233,255,.34)';c.beginPath();c.ellipse(x+r*.18,y+r*.1,r*.23,r*.12,-.25,0,TAU);c.fill();
      c.strokeStyle='rgba(225,240,255,.22)';c.lineWidth=Math.max(1,r*.025);
      for(let i=0;i<4;i++){c.beginPath();c.ellipse(x,y,r*(.88-i*.17),r*.27,-.2,0,TAU);c.stroke();}
    }else if(type==='sun'){
      for(let i=0;i<34;i++){const a=i*.83+t*.08,q=.15+.78*((i*37)%100)/100,rr=.06+r*.05*((i*17)%7)/7;
        c.fillStyle=i%3?'rgba(255,235,170,.20)':'rgba(120,48,15,.16)';c.beginPath();c.arc(x+Math.cos(a)*r*q,y+Math.sin(a)*r*q,rr,0,TAU);c.fill();}
    }else if(type==='moon'){
      for(let i=0;i<9;i++){const a=i*2.1,q=.1+.66*((i*29)%100)/100;c.fillStyle='rgba(74,62,48,.18)';c.beginPath();c.arc(x+Math.cos(a)*r*q,y+Math.sin(a)*r*q,r*(.04+.05*(i%3)),0,TAU);c.fill();}
    }else if(type==='planet'){
      c.fillStyle='rgba(255,240,198,.25)';c.fillRect(x-r,y-r*.12,r*2,r*.08);c.fillRect(x-r,y+r*.18,r*2,r*.05);
    }
    const sh=c.createLinearGradient(x+r*light,y-r,x-r*light,y+r);
    sh.addColorStop(0,'rgba(5,9,24,0)');sh.addColorStop(.48,'rgba(5,9,24,.08)');sh.addColorStop(1,'rgba(5,9,24,.72)');
    c.fillStyle=sh;c.fillRect(x-r,y-r,r*2,r*2);
    c.restore();
    c.strokeStyle='rgba(255,239,198,.36)';c.lineWidth=Math.max(1,r*.035);c.beginPath();c.arc(x,y,r*.94,PI*1.02,PI*1.62);c.stroke();
    c.restore();
  }
  function ring(c,cx,cy,rx,ry,rot,front,width=11,seg=42,alpha=.9){
    c.save();c.translate(cx,cy);c.rotate(rot);const a0=front?0:PI,a1=front?PI:TAU;
    c.lineCap='round';
    c.strokeStyle='rgba(2,5,15,.75)';c.lineWidth=width+5;c.beginPath();c.ellipse(0,0,rx,ry,0,a0,a1);c.stroke();
    for(let i=0;i<seg;i++){
      const u0=a0+(a1-a0)*i/seg,u1=a0+(a1-a0)*(i+1.02)/seg,a=(u0+u1)/2;
      const lit=.36+.64*(.5+.5*Math.cos(a-.7));
      const col='rgb('+Math.round(live.mix(95,245,lit))+','+Math.round(live.mix(76,209,lit))+','+Math.round(live.mix(54,132,lit))+')';
      c.strokeStyle=col;c.globalAlpha=alpha*(.55+.42*lit);c.lineWidth=width*(.7+.35*lit);
      c.beginPath();c.ellipse(0,0,rx,ry,0,u0,u1);c.stroke();
    }
    c.globalAlpha=1;c.strokeStyle='rgba(255,240,196,.46)';c.lineWidth=Math.max(1,width*.16);
    c.beginPath();c.ellipse(0,0,rx*.985,ry*.985,0,a0,a1);c.stroke();
    c.restore();
  }
  function ringTicks(c,cx,cy,rx,ry,rot,count,inner=.93,outer=1.04,alpha=.55){
    c.save();c.translate(cx,cy);c.rotate(rot);c.strokeStyle='rgba(243,232,207,'+alpha+')';
    c.lineWidth=.8;c.beginPath();for(let i=0;i<count;i++)if(i%4){const a=i/count*TAU;c.moveTo(Math.cos(a)*rx*inner,Math.sin(a)*ry*inner);c.lineTo(Math.cos(a)*rx*outer,Math.sin(a)*ry*outer);}c.stroke();
    c.lineWidth=1.5;c.beginPath();for(let i=0;i<count;i+=4){const a=i/count*TAU;c.moveTo(Math.cos(a)*rx*inner,Math.sin(a)*ry*inner);c.lineTo(Math.cos(a)*rx*outer,Math.sin(a)*ry*outer);}c.stroke();
    c.restore();
  }
  function orrery(c,w,h,t,o){
    const cx=o.x,cy=o.y,sc=o.s,tilt=o.tilt??.38,rot=o.rot??-.14,year=o.year??t*.12;
    const radii=[.18,.27,.36,.45,.54].map(v=>v*sc), periods=[.241,.615,1,1.88,11.86,29.46,84.01,164.8];
    const baseY=cy+sc*.37;
    c.save();
    // shadow and three brass feet
    c.fillStyle='rgba(1,3,10,.62)';c.beginPath();c.ellipse(cx,baseY+18,sc*.45,sc*.085,0,0,TAU);c.fill();
    for(let i=0;i<3;i++){const a=-PI/2+i*TAU/3;const fx=cx+Math.cos(a)*sc*.25,fy=baseY+Math.sin(a)*sc*.055;
      c.strokeStyle='rgba(91,65,30,.8)';c.lineWidth=sc*.022;c.beginPath();c.moveTo(cx,fy);c.lineTo(fx,fy+sc*.07);c.stroke();
      c.strokeStyle='rgba(236,194,112,.65)';c.lineWidth=sc*.007;c.beginPath();c.moveTo(cx,fy-3);c.lineTo(fx,fy+sc*.07-3);c.stroke();}
    // central post
    const pg=c.createLinearGradient(cx-sc*.03,0,cx+sc*.03,0);pg.addColorStop(0,'#3f2b17');pg.addColorStop(.45,'#d9b36a');pg.addColorStop(.68,'#f6d995');pg.addColorStop(1,'#5c3b1d');
    c.strokeStyle=pg;c.lineWidth=sc*.035;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx,baseY);c.stroke();
    // base plate and rivets
    c.fillStyle='#171d2e';c.beginPath();c.ellipse(cx,baseY,sc*.42,sc*.075,0,0,TAU);c.fill();
    c.fillStyle='#8c6530';c.beginPath();c.ellipse(cx,baseY-4,sc*.41,sc*.07,0,0,TAU);c.fill();
    c.fillStyle='#d9b36a';c.beginPath();c.ellipse(cx,baseY-8,sc*.37,sc*.056,0,0,TAU);c.fill();
    c.fillStyle='rgba(10,16,36,.7)';c.beginPath();c.ellipse(cx,baseY-8,sc*.31,sc*.042,0,0,TAU);c.fill();
    for(let i=0;i<26;i++){const a=i/26*TAU,x=cx+Math.cos(a)*sc*.365,y=baseY-8+Math.sin(a)*sc*.055;
      c.fillStyle=i%3?'rgba(255,236,181,.82)':'rgba(74,47,20,.85)';c.beginPath();c.arc(x,y,Math.max(1.2,sc*.006),0,TAU);c.fill();}
    // back half of orbits
    radii.forEach((r,i)=>ring(c,cx,cy,r,r*tilt,rot,false,Math.max(5,sc*.011+i*.5),12,.78));
    // radial brass arms behind planets
    for(let i=0;i<periods.length;i++){
      const a=-PI/2+year*TAU/periods[i],rr=radii[Math.min(radii.length-1,i)],rx=Math.cos(a)*rr,ry=Math.sin(a)*rr*tilt;
      c.save();c.translate(cx,cy);c.rotate(rot);
      c.strokeStyle='rgba(3,6,16,.8)';c.lineWidth=sc*.012;c.beginPath();c.moveTo(0,0);c.lineTo(rx,ry);c.stroke();
      c.strokeStyle='rgba(222,181,102,.62)';c.lineWidth=sc*.005;c.beginPath();c.moveTo(0,0);c.lineTo(rx,ry);c.stroke();c.restore();
    }
    // central sun
    glow(c,cx,cy,sc*.17,'rgba(255,193,92,1)',.58);
    ball(c,cx,cy,Math.max(8,sc*.052),'sun',t,0);
    c.strokeStyle='rgba(255,225,157,.55)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,sc*.082,0,TAU);c.stroke();
    // planets
    const pcols=['#bdb7a8','#d7b184','#6e9fd0','#bf6a4f','#d4aa75','#d8bd81','#8fc7d3','#4f7ed1'];
    const psizes=[.012,.016,.017,.014,.033,.028,.023,.023];
    for(let i=0;i<8;i++){
      const a=-PI/2+year*TAU/periods[i],rr=radii[Math.min(radii.length-1,i)],rx=Math.cos(a)*rr,ry=Math.sin(a)*rr*tilt;
      const x=cx+rx*Math.cos(rot)-ry*Math.sin(rot),y=cy+rx*Math.sin(rot)+ry*Math.cos(rot),pr=Math.max(3.2,sc*psizes[i]);
      glow(c,x,y,pr*2.5,'rgba(217,179,106,1)',.18);ball(c,x,y,pr,i===2?'earth':'planet',t,0);
      if(i===5){c.strokeStyle='rgba(243,232,207,.46)';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y,pr*1.85,pr*.46,-.32,0,TAU);c.stroke();}
    }
    // front half of orbits and engraved ticks
    radii.forEach((r,i)=>ring(c,cx,cy,r,r*tilt,rot,true,Math.max(5,sc*.011+i*.5),12,.9));
    ringTicks(c,cx,cy,radii[radii.length-1],radii[radii.length-1]*tilt,rot,48,.94,1.06,.5);
    c.fillStyle='rgba(243,232,207,.55)';c.font='500 '+Math.max(10,sc*.021)+'px "Cormorant SC",serif';c.textAlign='center';
    for(let i=0;i<12;i++){const a=i/12*TAU,r=radii[radii.length-1]*1.13,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*tilt;c.fillText(String(i+1),x,y+4);}
    c.restore();
  }
  function diameterLine(c,w,h,y,t){
    const x0=72,x1=1208;
    c.strokeStyle='rgba(2,5,15,.72)';c.lineWidth=7;c.beginPath();c.moveTo(x0,y+3);c.lineTo(x1,y+3);c.stroke();
    c.strokeStyle='rgba(217,179,106,.8)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();
    for(let i=0;i<=48;i++){const x=x0+(x1-x0)*i/48,len=i%4===0?15:8;c.strokeStyle=i%4===0?'rgba(243,232,207,.65)':'rgba(217,179,106,.4)';c.lineWidth=i%4===0?1.4:.8;c.beginPath();c.moveTo(x,y-len);c.lineTo(x,y+len);c.stroke();}
    for(let i=0;i<26;i++){const x=x0+(x1-x0)*i/25;c.fillStyle='rgba(143,183,217,'+(.1+.08*Math.sin(t+i))+')';c.beginPath();c.arc(x,y,1.2,0,TAU);c.fill();}
  }
  function earth(c,x,y,r,t){
    glow(c,x,y,r*1.8,'rgba(143,183,217,1)',.22);ball(c,x,y,r,'earth',t,0);
    c.strokeStyle='rgba(143,183,217,.52)';c.lineWidth=Math.max(1.2,r*.035);c.beginPath();c.arc(x,y,r*1.07,0,TAU);c.stroke();
  }
  function phaseMoon(c,x,y,r,i,t){
    c.save();
    c.fillStyle='#18213c';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    c.strokeStyle='rgba(243,232,207,.22)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
    c.beginPath();c.arc(x,y,r-1,0,TAU);c.clip();
    const lit=c.createRadialGradient(x-r*.28,y-r*.32,r*.05,x,y,r*1.15);lit.addColorStop(0,'#fff8dd');lit.addColorStop(.68,'#d9c9a6');lit.addColorStop(1,'#786a52');
    c.fillStyle=lit;c.beginPath();c.arc(x,y,r-1,0,TAU);c.fill();
    c.fillStyle='#0b1228';
    if(i===0){c.fillRect(x-r,y-r,r*2,r*2);}
    else if(i===1){c.beginPath();c.arc(x-r*.47,y,r,0,TAU);c.fill();}
    else if(i===2){c.beginPath();c.arc(x-r,y,r,0,TAU);c.fill();}
    else if(i===3){c.beginPath();c.arc(x-r*1.58,y,r,0,TAU);c.fill();}
    else if(i===5){c.beginPath();c.arc(x+r*1.58,y,r,0,TAU);c.fill();}
    else if(i===6){c.beginPath();c.arc(x+r,y,r,0,TAU);c.fill();}
    else if(i===7){c.beginPath();c.arc(x+r*.47,y,r,0,TAU);c.fill();}
    if(i!==0&&i!==4){c.fillStyle='rgba(70,58,42,.16)';for(let k=0;k<4;k++){const a=k*1.7;c.beginPath();c.arc(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,r*.07,0,TAU);c.fill();}}
    c.restore();
  }
  const bodies=[
    {n:'ดาวพุธ',au:.39,min:3.2,lt:'3.2 นาที',col:'#bdb7a8',r:7},
    {n:'ดาวศุกร์',au:.72,min:6.0,lt:'6.0 นาที',col:'#d7b184',r:10},
    {n:'โลก',au:1.00,min:8.3,lt:'8.3 นาที',col:'#6e9fd0',r:11},
    {n:'ดาวอังคาร',au:1.52,min:12.7,lt:'12.7 นาที',col:'#bf6a4f',r:8},
    {n:'ดาวพฤหัสบดี',au:5.20,min:43.2,lt:'43.2 นาที',col:'#d4aa75',r:22},
    {n:'ดาวเสาร์',au:9.58,min:79.3,lt:'1 ชั่วโมง 19 นาที',col:'#d8bd81',r:19},
    {n:'ดาวยูเรนัส',au:19.2,min:159.6,lt:'2 ชั่วโมง 40 นาที',col:'#8fc7d3',r:15},
    {n:'ดาวเนปจูน',au:30.1,min:250.0,lt:'4 ชั่วโมง 10 นาที',col:'#4f7ed1',r:15}
  ];
  const logMin=Math.log(.39),logMax=Math.log(30.1);
  function beadPos(i,w=1280,h=660){
    const b=bodies[i],t=(Math.log(b.au)-logMin)/(logMax-logMin),x=76+t*(w-152),base=232+t*36,sag=260*4*t*(1-t),y=base+sag*(h/660);
    return[x,y,t];
  }
  function cordY(x,w=1280,h=660){const t=(x-76)/(w-152),base=232+t*36,sag=260*4*t*(1-t);return base+sag*(h/660);}
  const scenes={
    1(c,w,h,t){orrery(c,w,h,t,{x:820,y:280,s:830,tilt:.37,rot:-.15});veil(c,w,h,0,255,640,720,.84);},
    2(c,w,h,t){
      diameterLine(c,w,h,334,t);
      const rE=45,rN=rE*49244/12742;
      glow(c,262,334,165,'rgba(143,183,217,1)',.24);earth(c,262,334,rE,t);
      c.strokeStyle='rgba(217,179,106,.46)';c.lineWidth=2;c.beginPath();c.ellipse(822,334,rN*1.55,rN*.34,-.28,0,TAU);c.stroke();
      glow(c,822,334,rN*1.8,'rgba(77,125,211,1)',.32);ball(c,822,334,rN,'neptune',t,0);
      c.strokeStyle='rgba(196,224,255,.66)';c.lineWidth=2;c.beginPath();c.arc(822,334,rN*1.04,0,TAU);c.stroke();
      for(let i=0;i<20;i++){const a=i/20*TAU,x=822+Math.cos(a)*rN*1.18,y=334+Math.sin(a)*rN*.35;c.fillStyle='rgba(243,232,207,.28)';c.beginPath();c.arc(x,y,1.4,0,TAU);c.fill();}
    },
    3(c,w,h,t){
      orrery(c,w,h,t,{x:800,y:300,s:780,tilt:.37,rot:-.16,year:state.year});
    },
    4(c,w,h,t){
      const cx=740,cy=360,rx=400,ry=240,rot=-.32;
      glow(c,1210,300,270,'rgba(255,198,105,1)',.58);
      ball(c,1300,300,132,'sun',t,0);
      c.save();c.translate(cx,cy);c.rotate(rot);c.lineCap='round';
      c.strokeStyle='rgba(2,5,15,.82)';c.lineWidth=42;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.stroke();
      const cr=Math.cos(rot),sr=Math.sin(rot);
      for(let i=0;i<84;i++){
        const a0=i/84*TAU,a1=(i+1.02)/84*TAU,a=(a0+a1)/2;
        const wx=Math.cos(a)*rx*cr-Math.sin(a)*ry*sr,lit=.18+.82*(.5+.5*wx/rx);
        const col='rgb('+Math.round(live.mix(30,248,lit))+','+Math.round(live.mix(42,204,lit))+','+Math.round(live.mix(74,126,lit))+')';
        c.strokeStyle=col;c.globalAlpha=.72+.26*lit;c.lineWidth=25+8*lit;c.beginPath();c.ellipse(0,0,rx,ry,0,a0,a1);c.stroke();
      }
      c.globalAlpha=1;c.strokeStyle='rgba(255,242,202,.8)';c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,rx*.98,ry*.98,0,0,TAU);c.stroke();c.restore();
      ringTicks(c,cx,cy,rx,ry,rot,56,.95,1.055,.56);
      for(let i=0;i<4;i++){const a=i*PI/2;const lx=Math.cos(a)*rx,ly=Math.sin(a)*ry,x=cx+lx*Math.cos(rot)-ly*Math.sin(rot),y=cy+lx*Math.sin(rot)+ly*Math.cos(rot);
        glow(c,x,y,30,'rgba(243,232,207,1)',.42);c.fillStyle=INK;c.beginPath();c.arc(x,y,7,0,TAU);c.fill();}
      earth(c,cx,cy,118,t);
      c.save();c.beginPath();c.arc(cx,cy,118,0,TAU);c.clip();const nsh=c.createLinearGradient(cx-118,0,cx+118,0);nsh.addColorStop(0,'rgba(5,9,24,.84)');nsh.addColorStop(.48,'rgba(5,9,24,.34)');nsh.addColorStop(.58,'rgba(5,9,24,0)');c.fillStyle=nsh;c.fillRect(cx-118,cy-118,236,236);c.restore();
      for(let i=0;i<20;i++){const a=i/20*TAU,rr=118+10*Math.sin(t+i);c.strokeStyle='rgba(255,216,144,'+(.10+.18*(.5+.5*Math.cos(a)))+')';c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,rr,a,a+.09);c.stroke();}
    },
    5(c,w,h,t){
      const sy=320,mx=500,my=320,mr=46,ex=1090,ey=320,er=122;
      glow(c,-8,sy,350,'rgba(255,185,79,1)',.86);
      ball(c,-12,sy,232,'sun',t,0);
      for(let i=0;i<56;i++){const a=i/56*TAU,x=-12+Math.cos(a)*232,y=sy+Math.sin(a)*232;c.strokeStyle='rgba(255,224,150,'+(.22+.24*Math.sin(t+i))+')';c.lineWidth=i%3?1.2:2.4;c.beginPath();c.moveTo(x,y);c.lineTo(-12+Math.cos(a)*(268+22*Math.sin(t+i)),sy+Math.sin(a)*(268+22*Math.sin(t+i)));c.stroke();}
      // penumbra: a wide bright-edged cone
      c.fillStyle='rgba(243,232,207,.16)';c.strokeStyle='rgba(243,232,207,.82)';c.lineWidth=3;c.beginPath();c.moveTo(mx,my-mr);c.lineTo(1260,my-220);c.lineTo(1260,my+220);c.lineTo(mx,my+mr);c.closePath();c.fill();c.stroke();
      // umbra: a dark, strongly edged cone reaching Earth
      c.fillStyle='rgba(10,16,36,.92)';c.strokeStyle='rgba(243,232,207,.96)';c.lineWidth=3;c.beginPath();c.moveTo(mx,my-mr);c.lineTo(1004,my);c.lineTo(mx,my+mr);c.closePath();c.fill();c.stroke();
      for(let i=0;i<22;i++){const k=(i-10.5)/10.5,sx=-12+Math.cos(k*1.35)*232,sy1=sy+Math.sin(k*1.35)*232;
        c.strokeStyle='rgba(255,224,150,.18)';c.lineWidth=1;c.beginPath();c.moveTo(sx,sy1);c.lineTo(1260,sy+k*175);c.stroke();}
      glow(c,mx,my,mr*2.4,'rgba(217,179,106,1)',.24);ball(c,mx,my,mr,'moon',t,0);
      glow(c,ex,ey,200,'rgba(143,183,217,1)',.34);earth(c,ex,ey,er,t);
      c.save();c.beginPath();c.arc(ex,ey,er,0,TAU);c.clip();c.fillStyle='rgba(4,7,18,.78)';c.beginPath();c.ellipse(1004,my,30,72,-.08,0,TAU);c.fill();c.restore();
      c.strokeStyle='rgba(243,232,207,.9)';c.lineWidth=2.5;c.setLineDash([8,9]);c.beginPath();c.moveTo(mx,my-mr);c.lineTo(1004,my);c.lineTo(mx,my+mr);c.stroke();c.setLineDash([]);
    },
    6(c,w,h,t){
      const pts=[];for(let i=0;i<=120;i++){const x=76+(w-152)*i/120;pts.push([x,cordY(x,w,h)]);}
      c.lineCap='round';c.strokeStyle='rgba(2,4,12,.82)';c.lineWidth=11;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]+4):c.moveTo(p[0],p[1]+4));c.stroke();
      const cg=c.createLinearGradient(0,0,w,0);cg.addColorStop(0,'#8fb7d9');cg.addColorStop(.5,'#f3e8cf');cg.addColorStop(1,'#d9b36a');
      c.strokeStyle=cg;c.lineWidth=4;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
      for(let i=0;i<30;i++){const t0=i/30,x=76+(w-152)*t0,y=cordY(x,w,h);c.fillStyle='rgba(243,232,207,.62)';c.beginPath();c.arc(x,y,1.8,0,TAU);c.fill();}
      for(let i=0;i<bodies.length;i++){
        const b=bodies[i],p=beadPos(i,w,h),x=p[0],y=p[1],sel=i===state.bead;
        c.strokeStyle='rgba(217,179,106,'+(sel?.9:.48)+')';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y+10);c.lineTo(x,y+34+12*(i%3));c.stroke();
        if(sel){for(let q=0;q<3;q++){c.strokeStyle='rgba(243,232,207,'+(.56-q*.14)+')';c.lineWidth=2.2;c.beginPath();c.arc(x,y,b.r+10+q*7+2*Math.sin(t*2+q),0,TAU);c.stroke();}glow(c,x,y,b.r*4.4,'rgba(217,179,106,1)',.42);}
        ball(c,x,y,b.r,'bead',t,0,b.col);
        if(i===5){c.strokeStyle='rgba(243,232,207,.68)';c.lineWidth=1.8;c.beginPath();c.ellipse(x,y,b.r*1.9,b.r*.45,-.25,0,TAU);c.stroke();}
        const ly=y+b.r+28;c.textAlign='center';c.font='500 16px "Fahkwang",sans-serif';c.lineWidth=3;c.strokeStyle='rgba(6,10,24,.94)';c.strokeText(b.n,x,ly);c.fillStyle=INK;c.fillText(b.n,x,ly);
      }
    },
    7(c,w,h,t){
      const cx=730,cy=352,orbit=262;
      glow(c,w*.95,cy,210,'rgba(255,198,105,1)',.42);
      c.strokeStyle='rgba(217,179,106,.42)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,orbit,0,TAU);c.stroke();
      ringTicks(c,cx,cy,orbit,orbit,0,64,.97,1.035,.46);
      for(let i=0;i<30;i++){const a=-PI/2+i/30*TAU,r=orbit+18;c.strokeStyle='rgba(143,183,217,.32)';c.lineWidth=i%5===0?2:1;c.beginPath();c.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.lineTo(cx+Math.cos(a)*(r+9),cy+Math.sin(a)*(r+9));c.stroke();}
      earth(c,cx,cy,58,t);
      for(let i=0;i<8;i++){
        const a=-i*PI/4,x=cx+Math.cos(a)*orbit,y=cy+Math.sin(a)*orbit;
        c.strokeStyle='rgba(217,179,106,.38)';c.lineWidth=1.4;c.beginPath();c.moveTo(cx+Math.cos(a)*70,cy+Math.sin(a)*70);c.lineTo(cx+Math.cos(a)*(orbit-48),cy+Math.sin(a)*(orbit-48));c.stroke();
        phaseMoon(c,x,y,42,i,t);
        c.fillStyle='rgba(243,232,207,.52)';c.beginPath();c.arc(x,y,2.6,0,TAU);c.fill();
      }
      for(let i=0;i<16;i++){const a=i/16*TAU,x=cx+Math.cos(a)*orbit,y=cy+Math.sin(a)*orbit;c.strokeStyle='rgba(143,183,217,'+(.22+.16*Math.sin(t+i))+')';c.lineWidth=1.2;c.beginPath();c.arc(x,y,48+4*Math.sin(t+i),a,a+.06);c.stroke();}
      veil(c,w,h,0,0,420,660,.84);
    },
    8(c,w,h,t){
      const cx=1112,cy=348;
      glow(c,cx,cy,310,'rgba(143,183,217,1)',.26);
      for(let i=0;i<5;i++){
        const rr=150+i*72;c.strokeStyle='rgba(217,179,106,'+(.32-i*.045)+')';c.lineWidth=2+i*.4;
        c.beginPath();c.arc(cx,cy,rr,PI*.72+i*.12,PI*1.68+i*.08);c.stroke();
        ringTicks(c,cx,cy,rr,rr,0,48,.98,1.02,.22);
      }
      for(let i=0;i<7;i++){const a=PI*(.82+i*.13),rr=150+(i%3)*72,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;ball(c,x,y,5+(i%3)*2,i===2?'earth':'planet',t,0);}
      earth(c,cx,cy,58,t);
      for(let i=0;i<20;i++){const a=i/20*TAU,r=76+18*Math.sin(t+i);c.strokeStyle='rgba(255,220,145,'+(.08+.1*(.5+.5*Math.cos(a)))+')';c.lineWidth=1.1;c.beginPath();c.arc(cx,cy,r,a,a+.1);c.stroke();}
      veil(c,w,h,0,120,800,660,.82);
    }
  };
  live.canvas('.orr-sky',function(c,w,h,t,p,dt){
    const n=+c.canvas.dataset.scene;sky(c,w,h,t);if(scenes[n])scenes[n](c,w,h,t,p,dt);
  },{rest:4,fit:true});

  // PLAY 1: the year lever scrubs 0..30 years; six planets follow real sidereal periods.
  const knob=$('orKnob'),lever=$('orLever');
  live.drag(knob,{label:'เลือกปีที่จำลอง',min:0,max:30,step:.5,value:0,axis:'x',track:lever,text:v=>'ปีที่ '+fmt(v),input(v,quiet){
    state.year=v;knob.style.setProperty('--p',(v/30*100)+'%');$('orY').textContent=fmt(v);
    const e=(v/1)%1,m=(v/1.88)%1;let d=Math.abs(e-m);d=Math.min(d,1-d)*360;
    const sentence=d<8?'โลกกับดาวอังคารเรียงเกือบตรงกัน':d<45?'โลกกับดาวอังคารกำลังเข้าใกล้แนวเดียวกัน':'โลกกับดาวอังคารห่างกัน '+Math.round(d)+' องศาบนวงโคจร';
    $('orS').textContent=sentence;live.say('ปีที่ '+fmt(v)+' '+sentence);
    if(!quiet&&live.still()&&skyOf(3))skyOf(3).redraw();
  }});

  // *also*: eight planet beads on the sagging distance cord. Selecting one updates its real light time.
  const box=$('orBeads');
  box.innerHTML=bodies.map(function(b,i){
    const p=beadPos(i),px=(p[0]-24).toFixed(1),py=(p[1]-24).toFixed(1),mx=(p[0]/1280*100).toFixed(2),my=(p[1]/660*100).toFixed(2);
    return '<button class="bead" lang="th" data-n="'+(i+1)+'" aria-label="'+b.n+' แสงใช้เวลา '+b.lt+'" style="--px:'+px+'px;--py:'+py+'px;--mx:'+mx+'%;--my:'+my+'%"></button>';
  }).join('');
  live.pick('#orBeads',function(i){
    state.bead=i;const b=bodies[i];$('orN').textContent=b.n;$('orT').textContent=b.lt;$('orA').textContent=fmt(b.au,2)+' AU';live.say(b.n+' แสงจากดวงอาทิตย์ใช้เวลา '+b.lt);
    if(live.still()&&skyOf(6))skyOf(6).redraw();
  },3);
}
`,
};
