// Great Wave: a woodblock harbour world where layered claw waves enter from different edges.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "greatwave", S = `[data-style="${id}"]`;
const BG = "#f3e6cf", NAVY = "#1f3f66", BLUE = "#5b8db0", SAND = "#e7c9a0", RED = "#c8452e", INK = "#22303c";
const N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "");
const brand = "เมืองท่าคลื่นคราม";
const foot = "เมืองท่าและตัวเลขทั้งหมดเป็นข้อมูลสมมติสำหรับสาธิต";
const s = (n, section, body) => slide({
  cls: `gw gw-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="gw-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id,
  name: "Woodblock Wave",
  category: "culture",
  register: "tourism",
  transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Chonburi&family=Mitr:wght@300;400;600&family=Potta+One&display=swap",
  icons: [["waves", "bold"]],
  routing: {
    useWhen: "เมืองชายฝั่ง พิพิธภัณฑ์ภาพพิมพ์ ท่องเที่ยวทางน้ำ และงานเล่าประวัติศาสตร์ท้องถิ่นผ่านภาพ",
    fonts: "Potta One EN · Chonburi TH · Mitr",
    grammar: "ท้องฟ้าแบนแบบภาพพิมพ์ไม้ คลื่นเล็บหลายชั้นไหลคนละความเร็ว cartouche ครีมอยู่ขอบบน ระดับน้ำสามขั้นขยับเรือและชายฝั่งจริง",
    avoid: "ข้อมูลการเงิน ภาพถ่ายสมจริง และข้อความราชการยาว"
  },
  css: tightCss(shellCss(id, {
    a1: NAVY, a2: RED, a3: BLUE, bg0: BG, bg1: SAND, ink: INK, muted: "#43555e",
    line: "rgba(31,63,102,.28)", soft: "#ead9be"
  }, {
    display: '"Chonburi","Mitr",sans-serif',
    sans: '"Mitr","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${BG};color:${INK};overflow:hidden}
${S} .gw-sheet{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .header{left:46px;top:24px;z-index:4;gap:11px;background:${BG};border:1px solid ${NAVY};padding:3px 10px}
${S} .header .mark{width:28px;height:28px;color:${NAVY}}
${S} .brand-text strong{font:400 15px/1.35 "Chonburi","Mitr",sans-serif}
${S} .brand-text span{font:400 14px/1.35 "Mitr";color:#43555e}
html${S}${S} .footer{left:46px;right:46px;bottom:0;height:60px;padding:0 12px;background:${BG};color:${INK};border-top:2px solid ${NAVY};font:400 14px/1.4 "Mitr";z-index:4}
html${S}${S} .footer span:last-child{font-family:"Potta One","Mitr",sans-serif;letter-spacing:.05em}
${S} .content{z-index:1}
${S} h1{font:400 100px/1.34 "Chonburi","Mitr",sans-serif;letter-spacing:-.02em}
${S} h2{font:400 50px/1.34 "Chonburi","Mitr",sans-serif;letter-spacing:-.015em}
${S} p{font-size:19px;font-weight:400;line-height:1.6;color:#35474f}
${S} .gw-k{display:block;font:400 14px/1.5 "Potta One","Mitr",sans-serif;letter-spacing:.1em;color:${NAVY}}
${S} .gw-cartouche{background:${BG};border:3px solid ${NAVY};border-left:12px solid ${RED};padding:18px 22px;box-shadow:9px 9px 0 rgba(31,63,102,.18)}
${S} .gw-cartouche h1,.literal{white-space:normal}
${S} .gw-num{font-family:"Potta One","Mitr",sans-serif;font-variant-numeric:tabular-nums}
@keyframes gwUp{from{opacity:0;transform:translateY(42px) scale(.98)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:gwUp .9s cubic-bezier(.18,.74,.22,1) both}
${S} .slide.active [data-words] .w{animation:gwUp .88s cubic-bezier(.18,.74,.22,1) both}
${S} :is(.gw-knob,.gw-boats button):focus-visible{outline:4px solid ${RED};outline-offset:4px}

/* 1 cover */
${S} .gw-1 .gw-cartouche{left:54px;top:88px;width:505px}
${S} .gw-1 h1{margin-top:14px;font-size:94px}
${S} .gw-1 p{margin-top:16px;font-size:19px}

/* 2 five peaks */
${S} .gw-2 .gw-cartouche{left:54px;top:84px;width:560px;padding-top:12px;padding-bottom:12px}
${S} .gw-2 h2{font-size:46px}
${S} .gw-2 .gw-cartouche p{margin-top:4px}
${S} .gw-peak{width:166px;padding:8px 12px;background:${BG};border:2px solid ${NAVY};font:400 16px/1.3 "Mitr";color:#43555e}
${S} .gw-peak b{display:block;font:400 30px/1.1 "Potta One","Mitr",sans-serif;color:${NAVY};white-space:nowrap}
${S} .gw-peak.p1{left:54px;top:566px}
${S} .gw-peak.p2{left:300px;top:566px}
${S} .gw-peak.p3{left:546px;top:566px}
${S} .gw-peak.p4{left:792px;top:566px}
${S} .gw-peak.p5{left:1060px;top:566px}

/* 3 tide */
${S} .gw-3 .gw-cartouche{left:54px;top:80px;width:510px;padding-top:12px;padding-bottom:12px}
${S} .gw-3 h2{font-size:40px;margin-top:6px}
${S} .gw-3 .gw-cartouche p{margin-top:10px}
${S} .gw-warn{right:54px;top:80px;width:404px;padding:12px 20px;background:${BG};border:3px solid ${NAVY};border-left:12px solid ${BLUE}}
${S} .gw-warn[data-level="1"]{border-left-color:${SAND}}
${S} .gw-warn[data-level="2"]{border-left-color:${RED}}
${S} .gw-warn .gw-k{color:${INK}}
${S} .gw-warn b{display:block;margin-top:4px;font:400 34px/1.35 "Chonburi","Mitr",sans-serif;color:${NAVY}}
${S} .gw-warn p{margin-top:7px;font-size:19px;color:#35474f}
${S} .gw-tide{left:54px;top:558px;width:520px;padding:6px 12px;background:${BG};border:2px solid ${NAVY}}
${S} .gw-tide .ends{display:flex;justify-content:space-between;font:600 16px/1.3 "Mitr";color:${INK};margin-bottom:4px}
${S} .gw-rail{position:relative;height:54px;width:100%}
${S} .gw-rail::before{content:"";position:absolute;left:0;right:0;top:25px;height:5px;background:linear-gradient(90deg,${BLUE},${SAND} 52%,${RED})}
${S} .gw-rail::after{content:"";position:absolute;left:33.33%;top:15px;width:33.34%;height:26px;box-sizing:border-box;border:solid ${NAVY};border-width:0 2px}
${S} .gw-knob{position:absolute;left:var(--p,50%);top:4px;width:46px;height:46px;margin-left:-23px;border:3px solid ${BG};border-radius:50%;background:${NAVY};box-shadow:0 0 0 3px ${INK};cursor:grab;z-index:2}
${S} .gw-knob::after{content:"";position:absolute;left:15px;top:15px;width:10px;height:10px;border-radius:50%;background:${RED}}

/* 4 print stages */
${S} .gw-4 .gw-cartouche{left:54px;top:64px;width:690px}
${S} .gw-4 h2{font-size:46px}
${S} .gw-legend{left:54px;top:588px;width:1172px;display:flex;justify-content:space-between;gap:12px;padding:10px 16px;background:${BG};border:2px solid ${NAVY};font:600 17px/1.35 "Mitr";color:${INK}}
${S} .gw-legend span{white-space:nowrap}

/* 5 fish crates */
${S} .gw-5 .gw-cartouche{left:372px;top:58px;width:536px;padding-top:12px;padding-bottom:12px}
${S} .gw-5 h2{font-size:48px}
${S} .gw-5 .gw-cartouche p{margin-top:5px}
${S} .gw-list{left:54px;top:576px;width:1172px;display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
${S} .gw-list p{display:flex;justify-content:space-between;align-items:baseline;margin:0;padding:8px 18px;background:${BG};border:2px solid ${NAVY};font:600 18px/1.4 "Mitr";color:${INK}}
${S} .gw-list b{font-size:24px;color:${NAVY}}

/* 6 harbour boats */
${S} .gw-6 .gw-cartouche{left:350px;top:58px;width:580px;padding-top:12px;padding-bottom:12px}
${S} .gw-6 h2{font-size:46px}
${S} .gw-story{left:54px;top:280px;width:330px;padding:16px 18px;background:${BG};border:3px solid ${NAVY};font:400 19px/1.55 "Mitr";color:#35474f!important}
${S} .gw-boats{left:410px;top:574px;width:812px;height:58px;display:flex;gap:12px}
${S} .gw-boats button{flex:1;min-width:44px;min-height:54px;border:2px solid ${NAVY};background:${BG};color:${NAVY};font:600 17px/1.2 "Mitr";cursor:pointer}
${S} .gw-boats button[aria-pressed=true]{background:${NAVY};color:${BG};border-color:${RED}}

/* 7 rope knots */
${S} .gw-7 .gw-cartouche{left:360px;top:56px;width:560px;padding-top:12px;padding-bottom:12px}
${S} .gw-7 h2{font-size:46px}
${S} .gw-7 .gw-cartouche p{margin-top:6px}
${S} .gw-deal{width:220px;padding:8px 12px;background:${BG};border-top:3px solid ${NAVY};font:400 18px/1.42 "Mitr";color:${INK}}
${S} .gw-deal b{display:block;font:400 25px/1.2 "Potta One","Mitr",sans-serif;color:${RED}}
${S} .gw-deal.d1{left:106px;top:320px}
${S} .gw-deal.d2{left:374px;top:482px}
${S} .gw-deal.d3{left:650px;top:320px}
${S} .gw-deal.d4{left:944px;top:482px}

/* 8 calm close */
${S} .gw-8 .gw-cartouche{left:54px;top:88px;width:590px}
${S} .gw-8 h1{margin-top:12px;font-size:96px}
${S} .gw-8 p{margin-top:14px;font-size:20px}

@media(max-width:720px){
  ${S} .gw-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:-1}
  html${S}${S}${S} .header{order:-2;padding:16px 22px 8px}
  html${S}${S}${S} .footer{font-size:14px;padding:12px 22px;align-items:flex-start;gap:12px}
  ${S} h1{font-size:54px}${S} h2{font-size:34px}
  ${S} .gw-cartouche{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;margin:0 22px 12px!important;padding:14px 16px!important;box-shadow:5px 5px 0 rgba(31,63,102,.18)}
  ${S} .gw-1 h1,${S} .gw-8 h1{font-size:48px}
  ${S} [class*="gw-"] h1,${S} h2{font-size:34px}
  ${S} :is(.gw-peak,.gw-warn,.gw-legend,.gw-list,.gw-story,.gw-boats,.gw-deal,.gw-tide){position:relative!important;inset:auto!important;width:auto!important;height:auto!important}
  ${S} .gw-peak,.gw-warn,.gw-story,.gw-deal,.gw-tide{padding:14px 22px!important;margin:0!important}
  ${S} .gw-peak{display:flex;justify-content:space-between;align-items:center;border-left:0;border-right:0}
  ${S} .gw-peak b{font-size:26px}
  ${S} .gw-legend,.gw-list{padding:14px 22px!important;display:grid;gap:6px;text-align:left!important}
  ${S} .gw-legend span{white-space:normal}
  ${S} .gw-boats{padding:14px 22px!important;display:grid;gap:8px}
  ${S} .gw-boats button{width:100%;min-height:56px}
  ${S} .gw-tide{margin:14px 22px 26px!important}
  ${S} .gw-list{grid-template-columns:1fr 1fr!important}
  ${S} .gw-list p{padding:8px 12px;font-size:16px}
  ${S} .gw-list b{font-size:18px;white-space:nowrap}
  ${S} .gw-rail{width:auto}
  ${S} .gw-deal{width:auto!important}
}
`),
  slides: [
    s(1, "คลื่นลูกแรก", `
      <div class="gw-cartouche">
        <span class="gw-k">WOODBLOCK HARBOR · 01</span>
        <h1 data-words>คลื่นลูกใหญ่<br>พาเมืองไปต่อ</h1>
        <p data-animate>เมืองท่าคลื่นครามเล่าเรื่องคลื่น ลม และคนเรือผ่านภาพพิมพ์ไม้ที่สืบทอดจากรุ่นสู่รุ่น</p>
      </div>`),
    s(2, "หัวคลื่นห้าจังหวะ", `
      <div class="gw-cartouche">
        <span class="gw-k">FIVE PEAKS · 02</span>
        <h2 data-words>ห้าจังหวะของคลื่น</h2>
        <p data-animate>ความสูงของผิวน้ำในห้าช่วงเวลาของวัน</p>
      </div>
      <div class="gw-peak p1" data-animate><span>05:00</span><b>1.4 ม.</b></div>
      <div class="gw-peak p2" data-animate><span>08:00</span><b>3.6 ม.</b></div>
      <div class="gw-peak p3" data-animate><span>11:00</span><b>2.8 ม.</b></div>
      <div class="gw-peak p4" data-animate><span>15:00</span><b>5.2 ม.</b></div>
      <div class="gw-peak p5" data-animate><span>18:00</span><b>4.1 ม.</b></div>`),
    s(3, "ระดับน้ำสามขั้น", `
      <div class="gw-cartouche">
        <span class="gw-k">TIDE · 03</span>
        <h2 data-words>น้ำขึ้นหนึ่งขั้น<br>เมืองเปลี่ยนสามแบบ</h2>
        <p data-animate>ระดับน้ำขยับ ชายฝั่งและเรือเล็กตอบสนองต่างกัน</p>
      </div>
      <div class="gw-warn" id="gwWarn" data-level="1">
        <span class="gw-k">ระดับน้ำ</span><b id="gwLevel">กลาง</b><p id="gwWarnText">ระวังคลื่นชายฝั่ง</p>
      </div>
      <div class="gw-tide">
        <div class="ends"><span>ต่ำ</span><span>กลาง</span><span>สูง</span></div>
        <div class="gw-rail"><div class="gw-knob" id="gwKnob"></div></div>
      </div>`),
    s(4, "ห้าชั้นพิมพ์", `
      <div class="gw-cartouche">
        <span class="gw-k">FIVE BLOCKS · 04</span>
        <h2 data-words>ห้าชั้นพิมพ์ หนึ่งภาพเดียว</h2>
      </div>
      <div class="gw-legend" data-animate><span>1 แม่พิมพ์เส้น</span><span>2 น้ำทะเล</span><span>3 ฟ้าและทราย</span><span>4 แดงชาด</span><span>5 ภาพสำเร็จ</span></div>`),
    s(5, "ตลาดปลาเช้า", `
      <div class="gw-cartouche">
        <span class="gw-k">FISH MARKET · 05</span>
        <h2 data-words>คลังปลาเช้าตรู่</h2>
        <p data-animate>เช้านี้ขึ้นท่า 66 กิโลกรัม สัตว์น้ำหนึ่งตัวในลังแทน 3 กิโลกรัม</p>
      </div>
      <div class="gw-list" data-animate><p>ปลากะพง<b>18 กก.</b></p><p>ปลาทู<b>24 กก.</b></p><p>ปลาหมึก<b>15 กก.</b></p><p>ปลาเก๋า<b>9 กก.</b></p></div>`),
    s(6, "ท่าเรือสี่ลำ", `
      <div class="gw-cartouche">
        <span class="gw-k">HARBOR · 06</span>
        <h2 data-words>ท่าเรือสี่ลำ<br>สี่จังหวะของวัน</h2>
      </div>
      <p class="gw-story" id="gwStory"></p>
      <div class="gw-boats" id="gwBoats">
        <button>คลื่นคราม</button><button>สายน้ำ</button><button>ตลาดเกาะ</button><button>อาสา</button>
      </div>`),
    s(7, "เงื่อนข้อตกลง", `
      <div class="gw-cartouche">
        <span class="gw-k">FOUR KNOTS · 07</span>
        <h2 data-words>สี่เงื่อน<br>สี่ข้อตกลงร่วมกัน</h2>
        <p data-animate>ข้อตกลงของท่าเรือถูกผูกไว้ด้วยเชือกที่คนในชุมชนเปิดตรวจได้ทุกวัน</p>
      </div>
      <div class="gw-deal d1" data-animate><b>01</b>แบ่งเส้นทางเดินเรือ</div>
      <div class="gw-deal d2" data-animate><b>02</b>กำหนดเวลาเทียบเรือ</div>
      <div class="gw-deal d3" data-animate><b>03</b>ดูแลท่าเทียบ</div>
      <div class="gw-deal d4" data-animate><b>04</b>แจ้งเตือนคลื่นลม</div>`),
    s(8, "คืนคลื่นสงบ", `
      <div class="gw-cartouche">
        <span class="gw-k" data-animate>เมื่อน้ำกลับมานิ่ง</span>
        <h1 data-words>เมื่อคลื่นสงบ<br>เมืองท่ายังเดินต่อ</h1>
        <p data-animate>ทุกคนรู้จังหวะที่จะออกเรือ และจังหวะที่จะกลับบ้าน</p>
      </div>`),
  ].join(""),
  script: tightJs(liveJs + String.raw`
{
  const C={paper:'#f3e6cf',sand:'#e7c9a0',navy:'#1f3f66',blue:'#5b8db0',red:'#c8452e',ink:'#22303c',foam:'#fbf2df',deep:'#102b45'};
  const tide={k:50,level:1,now:50};
  const boats={i:0};
  const boatStories=[
    'เรือคลื่นครามออกก่อนฟ้าสาง กลับมาพร้อมปลาทู 24 กิโลกรัม',
    'เรือสายน้ำพาแขกชมปากคลองตอนน้ำนิ่ง',
    'เรือตลาดเกาะรับผักจากชาวเกาะทุกวันอังคาร',
    'เรืออาสาฝึกกู้ภัยและดูแลความปลอดภัยในวันหยุด'
  ];
  const X=w=>w/1280,Y=h=>h/720;
  function paper(c,w,h,t){
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#f6ead7');g.addColorStop(.56,'#e7d8bc');g.addColorStop(1,'#d4bd9c');c.fillStyle=g;c.fillRect(0,0,w,h);
    const x=X(w),y=Y(h);
    for(let i=0;i<16;i++){
      const yy=(26+i*43)*y;c.strokeStyle='rgba(70,48,35,.045)';c.lineWidth=(i%3===0?2:1)*x;
      c.beginPath();c.moveTo(0,yy);c.bezierCurveTo(w*.35,yy-14*y,w*.65,yy+14*y,w,yy);c.stroke();
    }
  }
  function sky(c,w,h,t){
    const g=c.createLinearGradient(0,0,0,h*.72);
    g.addColorStop(0,'#f6ead7');g.addColorStop(.52,'#c9d4cf');g.addColorStop(1,'#8cb1bf');c.fillStyle=g;c.fillRect(0,0,w,h);
    const x=X(w),y=Y(h);
    for(let i=0;i<12;i++){const yy=(44+i*34)*y;c.fillStyle=i%2?'rgba(255,250,235,.13)':'rgba(31,63,102,.035)';c.fillRect(0,yy,w,12*y)}
    for(let i=0;i<28;i++){const yy=(70+i*14)*y;c.strokeStyle='rgba(255,246,226,.10)';c.lineWidth=Math.max(.5,x);c.beginPath();c.moveTo(0,yy);c.bezierCurveTo(w*.32,yy-6*y,w*.68,yy+7*y,w,yy);c.stroke()}
  }
  function seaBand(c,w,h,base,amp,len,speed,phase,fill,line,t){
    speed/=160; // authored as a relative value: 8 = 18 px a second at 360 px
    const x=X(w),y=Y(h),pp=new Path2D();
    pp.moveTo(-len*x,h+20*y);
    for(let i=0;i<=180;i++){const px=-len*x+i*(w+2*len*x)/180,u=(px/(len*x))+t*speed+phase;const py=base*y+Math.sin(u*6.283)*amp*y+Math.sin(u*12.566+1.1)*amp*.28*y;i?pp.lineTo(px,py):pp.lineTo(px,py)}
    pp.lineTo(w+len*x,h+20*y);pp.closePath();c.fillStyle=fill;c.fill(pp);
    c.strokeStyle=line;c.lineWidth=Math.max(1.2,3*x);c.beginPath();
    for(let i=0;i<=180;i++){const px=-len*x+i*(w+2*len*x)/180,u=(px/(len*x))+t*speed+phase;const py=base*y+Math.sin(u*6.283)*amp*y+Math.sin(u*12.566+1.1)*amp*.28*y;i?c.lineTo(px,py):c.moveTo(px,py)}
    c.stroke();
  }
  const at=(b,u)=>{const v=1-u;return [0,1].map(k=>v*v*v*b[0][k]+3*v*v*u*b[1][k]+3*v*u*u*b[2][k]+u*u*u*b[3][k])};
  // one hooked finger of foam
  function hook(c,x,y,r,a){
    c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);c.beginPath();c.moveTo(-.42,-.2);c.bezierCurveTo(.3,-.75,1.25,-.5,1.3,.42);c.bezierCurveTo(1.02,.02,.72,-.02,.56,.12);c.bezierCurveTo(.76,.3,.78,.58,.66,.84);c.bezierCurveTo(.52,.5,.3,.36,.08,.36);c.bezierCurveTo(.16,.56,.1,.8,-.06,.98);c.bezierCurveTo(-.1,.6,-.3,.3,-.42,-.2);c.closePath();c.fillStyle=C.foam;c.fill();c.lineWidth=3.2/r;c.lineJoin='round';c.strokeStyle=C.ink;c.stroke();c.restore();
  }
  // claw wave: bands run from the trough to the lip, foam fingers hang from the crest
  function claw(c,x,y,s,dir,fill,mid,t){
    const sway=live.still()?0:Math.sin(t*.7)*9,O=[[420,300],[330,-310],[-110,-420],[-318+sway,-74+sway*.6]],I=[[-170,300],[60,215],[40,-160],[-282+sway,-46+sway*.6]];
    const line=v=>[0,1,2,3].map(k=>[0,1].map(q=>I[k][q]+(O[k][q]-I[k][q])*v)),N=36;
    c.save();c.translate(x,y);c.scale(-dir*s/330,s/330);c.lineJoin=c.lineCap='round';
    c.fillStyle=fill;c.beginPath();c.moveTo(420,298);c.bezierCurveTo(450,420,520,600,640,800);c.lineTo(-420,800);c.bezierCurveTo(-300,560,-230,420,-170,298);c.closePath();c.fill();
    const tone=[C.deep,mid,fill,'#8db4c6',fill,mid,C.deep,fill];
    for(let k=0;k<8;k++){const A=line(k/8),B=line((k+1)/8);c.beginPath();for(let i=0;i<=N;i++)c.lineTo(...at(A,i/N));for(let i=N;i>=0;i--)c.lineTo(...at(B,i/N));c.closePath();c.fillStyle=tone[k];c.fill();c.strokeStyle=tone[k];c.lineWidth=1;c.stroke()}
    for(const v of [.375,.5,.75]){const L=line(v);c.beginPath();for(let i=0;i<=N;i++)c.lineTo(...at(L,i/N));c.strokeStyle=C.foam;c.lineWidth=3;c.setLineDash([90,26,34,22]);c.lineDashOffset=live.still()?0:-t*46;c.stroke()}
    c.setLineDash([]);
    c.strokeStyle=C.ink;c.lineWidth=4.5;for(const L of [O,I]){c.beginPath();for(let i=0;i<=N;i++)c.lineTo(...at(L,i/N));c.stroke()}
    const crest=[];for(let i=0;i<15;i++){const u=.46+i*.0385,q=at(O,u);crest.push([q[0],q[1]+6,15+i*1.05+4*Math.sin(i*2.1)])}
    for(const [r,col] of [[4,C.ink],[0,C.foam]])for(const q of crest){c.fillStyle=col;c.beginPath();c.arc(q[0],q[1],q[2]+r,0,6.283);c.fill()}
    for(let i=0;i<9;i++){const u=.58+i*.0525,q=at(line(.93),u),w=live.still()?0:Math.sin(t*1.3+i)*.07;hook(c,q[0],q[1]+8,38+i*2.6,1.02+i*.09+w)}
    for(let i=0;i<13;i++){const a=i*2.4,g=live.still()?0:(t*16+i*31)%60;c.fillStyle=C.foam;c.beginPath();c.arc(-330-26*Math.cos(a)+i*9,-10+i*8+g+18*Math.sin(a),2.5+i%3*1.6,0,6.283);c.fill()}
    c.restore();
  }
  function fish(c,x,y,s,rot,body,t){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
    const p=new Path2D();p.moveTo(-.8,0);p.bezierCurveTo(-.45,-.42,.35,-.48,.82,0);p.bezierCurveTo(.35,.48,-.45,.42,-.8,0);p.closePath();c.fillStyle=body;c.fill(p);c.strokeStyle=C.ink;c.lineWidth=.065;c.stroke(p);
    c.fillStyle=body;c.beginPath();c.moveTo(-.72,0);c.lineTo(-1.16,-.32);c.lineTo(-1.08,0);c.lineTo(-1.18,.34);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-.05,-.37);c.lineTo(.15,-.62);c.lineTo(.32,-.32);c.closePath();c.fill();c.stroke();
    c.fillStyle=C.ink;c.beginPath();c.arc(.53,-.08,.055,0,6.283);c.fill();
    c.strokeStyle='rgba(34,48,60,.55)';c.lineWidth=.04;c.beginPath();c.arc(.24,-.02,.18,-1.3,1.3);c.stroke();c.beginPath();c.arc(.02,.02,.18,-1.3,1.3);c.stroke();
    c.restore();
  }
  function boat(c,x,y,s,type,active,t){
    c.save();c.translate(x,y+Math.sin(t*.8+x*.01)*2*s);c.scale(s,s);c.rotate(Math.sin(t*.55+x*.003)*.012);
    c.fillStyle='rgba(16,43,69,.22)';c.beginPath();c.ellipse(0,28,96,15,0,0,6.283);c.fill();
    const hull=new Path2D();hull.moveTo(-88,0);hull.bezierCurveTo(-55,26,57,27,92,0);hull.lineTo(72,-18);hull.lineTo(-68,-18);hull.closePath();
    c.fillStyle=type===2?C.sand:type===3?C.navy:C.deep;c.fill(hull);c.strokeStyle=C.ink;c.lineWidth=4;c.stroke(hull);
    c.strokeStyle='rgba(243,230,207,.55)';c.lineWidth=2;for(let i=0;i<6;i++){const xx=-58+i*24;c.beginPath();c.moveTo(xx,-10);c.lineTo(xx+2,12);c.stroke()}
    c.strokeStyle=C.foam;c.lineWidth=3;c.beginPath();c.moveTo(-77,-3);c.lineTo(78,-3);c.stroke();
    if(type===0){
      c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.moveTo(6,-52);c.lineTo(6,-16);c.stroke();
      c.fillStyle=C.paper;c.beginPath();c.moveTo(10,-52);c.lineTo(52,-37);c.lineTo(10,-24);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
      c.strokeStyle='rgba(34,48,60,.7)';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(12,-70+i*10);c.bezierCurveTo(32,-64+i*10,50,-50+i*10,68,-35+i*8);c.stroke()}
    } else if(type===1){
      c.fillStyle=C.sand;c.fillRect(-46,-62,92,10);c.strokeStyle=C.ink;c.lineWidth=3;c.strokeRect(-46,-62,92,10);
      for(const q of [-42,38]){c.beginPath();c.moveTo(q,-58);c.lineTo(q,-18);c.stroke()}
      c.fillStyle='rgba(91,141,176,.55)';c.fillRect(-36,-50,26,20);c.fillRect(2,-50,26,20);c.strokeRect(-36,-50,26,20);c.strokeRect(2,-50,26,20);
    } else if(type===2){
      c.fillStyle=C.sand;for(let i=0;i<4;i++){c.fillRect(-48+i*25,-46,20,22);c.strokeStyle=C.ink;c.lineWidth=2;c.strokeRect(-48+i*25,-46,20,22)}
      c.fillStyle=C.red;c.fillRect(-30,-68,60,12);
    } else if(type===3){
      c.fillStyle=C.red;c.fillRect(-54,-7,108,8);
      c.fillStyle=C.paper;c.beginPath();c.moveTo(-20,-20);c.lineTo(-20,-54);c.lineTo(25,-54);c.lineTo(36,-20);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=3;c.stroke();
      c.fillStyle='rgba(91,141,176,.7)';c.fillRect(-9,-44,20,14);c.strokeRect(-9,-44,20,14);
    }
    if(active){c.strokeStyle=C.red;c.lineWidth=5;c.beginPath();c.moveTo(8,-20);c.lineTo(8,-82);c.stroke();c.fillStyle=C.red;c.beginPath();c.moveTo(8,-82);c.lineTo(42,-70);c.lineTo(8,-58);c.closePath();c.fill();c.strokeStyle=C.red;c.lineWidth=2;c.beginPath();c.ellipse(20,25,62,15,0,0,6.283);c.stroke()}
    else{c.strokeStyle='rgba(243,230,207,.5)';c.lineWidth=2;c.beginPath();c.ellipse(12,18,48,11,0,0,6.283);c.stroke()}
    c.restore();
  }
  function scene1(c,w,h,t){
    sky(c,w,h,t);const x=X(w),y=Y(h);
    // sun and snow peak sit inside the hollow of the wave
    c.fillStyle=C.red;c.beginPath();c.arc(706*x,392*y,58*x,0,6.283);c.fill();
    c.fillStyle='#5f7f90';c.beginPath();c.moveTo(500*x,520*y);c.quadraticCurveTo(640*x,470*y,706*x,404*y);c.quadraticCurveTo(770*x,470*y,930*x,520*y);c.closePath();c.fill();
    c.fillStyle=C.foam;c.beginPath();c.moveTo(706*x,404*y);c.lineTo(748*x,444*y);c.lineTo(728*x,440*y);c.lineTo(714*x,456*y);c.lineTo(698*x,438*y);c.lineTo(672*x,448*y);c.lineTo(668*x,442*y);c.closePath();c.fill();
    seaBand(c,w,h,500,14,360,8,.1,'#9eb8c0',C.foam,t);
    claw(c,966*x,408*y,356*Math.min(x,y),-1,C.navy,'#35658c',t);
    seaBand(c,w,h,566,24,300,10,.33,C.blue,C.foam,t);
    boat(c,(664+Math.sin(t*.3)*10)*x,560*y,.72*Math.min(x,y),0,false,t);
    seaBand(c,w,h,606,24,250,13,.2,C.deep,C.foam,t);
    seaBand(c,w,h,638,16,280,16,.58,C.navy,C.foam,t);
  }
  function scene2(c,w,h,t){
    sky(c,w,h,t);const x=X(w),y=Y(h),k=Math.min(x,y);
    seaBand(c,w,h,548,12,360,7,.2,'#9eb8c0',C.foam,t);
    // wave height follows the measured height; the highest is drawn first
    [[850,5.2],[1112,4.1],[330,3.6],[590,2.8],[118,1.4]].forEach(([px,m],i)=>{const q=66+m*26;claw(c,px*x,(592-q*.9)*y,q*k,-1,i%2?C.deep:C.navy,'#35658c',t+i*.9)});
    seaBand(c,w,h,586,14,280,13,.41,C.navy,C.foam,t);
    seaBand(c,w,h,634,10,240,18,.72,C.deep,C.foam,t);
  }
  function house(c,px,base,wd,ht,roof,lit){
    c.strokeStyle=C.ink;c.lineWidth=3.5;c.fillStyle=C.paper;c.fillRect(px,base-ht,wd,ht);c.strokeRect(px,base-ht,wd,ht);
    c.fillStyle='#846a4d';c.fillRect(px+wd*.62,base-ht*.62,wd*.24,ht*.62);c.strokeRect(px+wd*.62,base-ht*.62,wd*.24,ht*.62);
    c.fillStyle=lit?'#f3b64d':C.blue;c.fillRect(px+wd*.12,base-ht*.66,wd*.36,ht*.34);c.strokeRect(px+wd*.12,base-ht*.66,wd*.36,ht*.34);c.beginPath();c.moveTo(px+wd*.3,base-ht*.66);c.lineTo(px+wd*.3,base-ht*.32);c.stroke();
    c.fillStyle=roof;c.beginPath();c.moveTo(px-20,base-ht+4);c.quadraticCurveTo(px+wd*.1,base-ht-8,px+wd*.24,base-ht-44);c.lineTo(px+wd*.76,base-ht-44);c.quadraticCurveTo(px+wd*.9,base-ht-8,px+wd+20,base-ht+4);c.closePath();c.fill();c.stroke();
    c.lineWidth=1.6;for(let i=1;i<6;i++){const q=px+wd*(.24+.52*i/6);c.beginPath();c.moveTo(q,base-ht-42);c.lineTo(px-20+(wd+40)*i/6,base-ht+2);c.stroke()}
  }
  function scene3(c,w,h,t,dt){
    sky(c,w,h,t);const k=tide.k;tide.now=live.still()?k:tide.now+(k-tide.now)*Math.min(1,(dt||.016)*4.2);
    const q=tide.now/100,surf=566-q*150,high=Math.max(0,q-.5)*2;
    c.save();c.scale(X(w),Y(h));
    c.fillStyle='#9cafb0';c.beginPath();c.moveTo(0,470);c.lineTo(190,300);c.lineTo(420,440);c.lineTo(560,380);c.lineTo(760,470);c.closePath();c.fill();
    if(high>.02)claw(c,206,surf+20+60*(1-high),128*(.35+.65*high),1,C.navy,'#35658c',t);
    // stone quay, stairs and four houses: the water covers them from below
    c.fillStyle='#a58d6d';c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.moveTo(748,436);for(let i=0;i<6;i++){c.lineTo(748-i*26,436+i*26);c.lineTo(748-(i+1)*26,436+i*26)}c.lineTo(592,720);c.lineTo(1290,720);c.lineTo(1290,436);c.closePath();c.fill();c.stroke();
    c.lineWidth=2;c.strokeStyle='rgba(34,48,60,.42)';for(let r=0;r<6;r++)for(let i=0;i<8;i++){const bx=760+i*70+(r%2)*34;c.strokeRect(bx,442+r*26,70,26)}
    [[782,106,86,C.navy],[916,92,66,C.red],[1036,112,92,'#35658c'],[1176,96,70,C.navy]].forEach(d=>house(c,d[0],436,d[1],d[2],d[3],q>.66));
    // tide gauge
    for(let i=0;i<3;i++){c.fillStyle=[C.blue,C.sand,C.red][i];c.fillRect(566,532-i*56,24,56);c.strokeStyle=C.ink;c.lineWidth=3;c.strokeRect(566,532-i*56,24,56);for(let j=1;j<4;j++){c.lineWidth=1.6;c.beginPath();c.moveTo(566,532-i*56+j*14);c.lineTo(566+(j===2?15:9),532-i*56+j*14);c.stroke()}}
    c.fillStyle=C.ink;c.fillRect(574,588,8,132);
    const pt=surf-6;c.fillStyle=C.red;c.beginPath();c.moveTo(562,pt);c.lineTo(538,pt-13);c.lineTo(538,pt+13);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=2.5;c.stroke();
    boat(c,318,surf+2,.98,0,false,t);boat(c,474,surf+6,.7,3,false,t);
    // warning pennant
    c.strokeStyle=C.ink;c.lineWidth=6;c.beginPath();c.moveTo(1150,436);c.lineTo(1150,262);c.stroke();
    const fl=live.still()?0:Math.sin(t*(1.4+q*3))*(4+q*8);c.fillStyle=[C.blue,C.sand,C.red][tide.level];c.beginPath();c.moveTo(1150,264);c.quadraticCurveTo(1100,266+fl,1046,284+fl);c.quadraticCurveTo(1100,298-fl,1150,310);c.closePath();c.fill();c.lineWidth=3;c.stroke();
    c.restore();
    c.globalAlpha=.9;seaBand(c,w,h,surf+4,7+q*9,340,9+q*6,.2,'#4f7e9f',C.foam,t);c.globalAlpha=1;
    seaBand(c,w,h,surf+46,10+q*10,270,13,.46,C.navy,C.foam,t);seaBand(c,w,h,Math.max(surf+92,560),12,300,17,.1,C.deep,C.foam,t);
  }
  function miniPrint(c,x,y,w,h,stage,t){
    c.save();c.translate(x+8*1,y+10*1);c.fillStyle='rgba(16,43,69,.22)';c.fillRect(0,0,w,h);c.restore();
    c.fillStyle=C.paper;c.fillRect(x,y,w,h);
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    if(stage>=3){c.fillStyle=stage>=4?'#d7c8ac':'#e9dbc2';c.fillRect(x,y,w,h*.54)}
    if(stage>=2){c.fillStyle=stage>=4?C.sand:'#edd9b8';c.fillRect(x,y+h*.30,w,h*.24)}
    if(stage>=2){c.fillStyle=stage>=4?C.red:'#d56a55';c.beginPath();c.arc(x+w*.68,y+h*.27,w*.15,0,6.283);c.fill()}
    else{c.strokeStyle=C.navy;c.lineWidth=3;c.beginPath();c.arc(x+w*.68,y+h*.27,w*.15,0,6.283);c.stroke()}
    if(stage>=2){c.fillStyle=stage>=4?C.blue:'#83a9bb';c.beginPath();c.moveTo(x,y+h*.54);for(let i=0;i<=22;i++){const px=x+w*i/22;c.lineTo(px,y+h*.54+Math.sin(i*.75+t*.2)*h*.065)}c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fill()}
    // curled wave outline is always printed first; the later blocks add colour underneath.
    const wp=new Path2D();wp.moveTo(x+w*.05,y+h*.74);wp.bezierCurveTo(x+w*.28,y+h*.62,x+w*.34,y+h*.37,x+w*.66,y+h*.35);wp.bezierCurveTo(x+w*.9,y+h*.35,x+w*.96,y+h*.55,x+w*.78,y+h*.61);wp.bezierCurveTo(x+w*.87,y+h*.51,x+w*.71,y+h*.47,x+w*.61,y+h*.59);wp.bezierCurveTo(x+w*.47,y+h*.74,x+w*.71,y+h*.82,x+w*.95,y+h*.76);wp.lineTo(x+w*.95,y+h*.92);wp.lineTo(x+w*.06,y+h*.92);wp.closePath();
    if(stage>=1){c.fillStyle=stage>=4?C.navy:'#37678b';c.fill(wp)}
    c.strokeStyle=C.navy;c.lineWidth=Math.max(2,w*.014);c.stroke(wp);
    for(let i=0;i<5;i++){const px=x+w*(.56+i*.055),py=y+h*(.37+i*.025);c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+w*.08,py-h*.08,px+w*.09,py+h*.03);c.strokeStyle=stage>=4?C.foam:C.navy;c.lineWidth=Math.max(1.2,w*.008);c.stroke()}
    if(stage>=3){c.fillStyle=stage>=4?C.red:C.sand;c.beginPath();c.moveTo(x+w*.18,y+h*.8);c.lineTo(x+w*.47,y+h*.8);c.lineTo(x+w*.41,y+h*.85);c.lineTo(x+w*.24,y+h*.85);c.closePath();c.fill();c.strokeStyle=C.navy;c.stroke()}
    for(let i=0;i<5;i++){const px=x+w*(.14+i*.17),py=y+h*(.9+.018*i);c.strokeStyle='rgba(243,230,207,.7)';c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(px+w*.09,py);c.stroke()}
    c.restore();
    c.strokeStyle=C.navy;c.lineWidth=4*1;c.strokeRect(x,y,w,h);
    const r=8*Math.min(1,1);
    for(const [rx,ry] of [[x-5,y-5],[x+w+5,y-5],[x-5,y+h+5],[x+w+5,y+h+5]]){c.strokeStyle=C.navy;c.lineWidth=2*1;c.beginPath();c.moveTo(rx-r,ry);c.lineTo(rx+r,ry);c.moveTo(rx,ry-r);c.lineTo(rx,ry+r);c.stroke()}
  }
  function scene4(c,w,h,t){
    paper(c,w,h,t);const x=X(w),y=Y(h);
    for(let i=4;i>=0;i--){
      const sx=(36+i*242)*x, sy=(198+(i%2)*44)*y;
      miniPrint(c,sx,sy,216*x,356*y,i,t);
    }
  }
  function crate(c,x,y,w,h,rot,fishKinds,t){
    c.save();c.translate(x,y);c.rotate(rot);
    c.fillStyle='rgba(16,43,69,.25)';c.fillRect(-w/2+10,h/2-8,w,h);
    const woods=['#9f7653','#b88b61','#8b6545','#c29a6e'];
    c.fillStyle=woods[0];c.fillRect(-w/2,-h/2,w,h);
    c.strokeStyle=C.ink;c.lineWidth=5;c.strokeRect(-w/2,-h/2,w,h);
    for(let i=0;i<5;i++){
      const yy=-h/2+(i+1)*h/6;c.strokeStyle='rgba(34,48,60,.42)';c.lineWidth=2;c.beginPath();c.moveTo(-w/2+6,yy);c.lineTo(w/2-6,yy);c.stroke();
    }
    c.fillStyle='#d4c6aa';c.fillRect(-w/2+18,-h/2+16,w-36,h-32);
    c.strokeStyle=C.ink;c.lineWidth=2;c.strokeRect(-w/2+18,-h/2+16,w-36,h-32);
    c.beginPath();c.rect(-w/2+19,-h/2+17,w-38,h-34);c.clip();
    for(let i=0;i<26;i++){
      const ix=-w*.46+(i*67%100)/100*w*.92,iy=-h*.44+(i*41%100)/100*h*.88;
      c.fillStyle=i%2?'#edf1e7':'#cdd9d7';c.beginPath();c.moveTo(ix,iy-13);c.lineTo(ix+22,iy-5);c.lineTo(ix+14,iy+18);c.lineTo(ix-12,iy+12);c.closePath();c.fill();c.strokeStyle='rgba(34,48,60,.22)';c.lineWidth=1.5;c.stroke();
    }
    // one animal stands for 3 kg
    const n=[6,8,5,3][fishKinds],rows=Math.ceil(n/2),r=Math.min(w*.17,h*.8/rows*.62),flip=live.still()?0:Math.sin(t*1.6+fishKinds)*.05;
    for(let i=0;i<n;i++){const lone=n%2&&i===n-1,fx=lone?0:(i%2?1:-1)*w*.215,fy=(Math.floor(i/2)-(rows-1)/2)*h*.8/rows,ro=(i%2?-.16:.12)+flip*(i%3-1);
      fishKinds===2?squid(c,fx,fy,r,ro+.2):fish(c,fx+r*.15,fy,r,ro,[C.red,C.blue,'',C.navy][fishKinds],t)}
    c.restore();
  }
  function squid(c,x,y,s,rot){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.strokeStyle=C.ink;c.lineCap='round';
    for(let i=0;i<5;i++){const q=(i-2)*.12;c.lineWidth=.15;c.beginPath();c.moveTo(.3,q);c.bezierCurveTo(.6,q*1.4,.8,q*2.6+.12,1.05,q*2.2-.06);c.stroke();c.strokeStyle=C.sand;c.lineWidth=.07;c.stroke();c.strokeStyle=C.ink}
    c.fillStyle=C.sand;c.lineWidth=.065;c.beginPath();c.moveTo(-1.05,0);c.lineTo(-.72,-.44);c.lineTo(-.5,-.2);c.bezierCurveTo(-.1,-.3,.3,-.26,.42,0);c.bezierCurveTo(.3,.26,-.1,.3,-.5,.2);c.lineTo(-.72,.44);c.closePath();c.fill();c.stroke();
    c.fillStyle=C.ink;c.beginPath();c.arc(.26,-.05,.06,0,6.283);c.fill();c.restore();
  }
  function scene5(c,w,h,t){
    paper(c,w,h,t);const x=X(w),y=Y(h);
    c.save();c.fillStyle='#7fa8b8';c.fillRect(0,0,w,174*y);
    seaBand(c,w,h,70,12,280,6,.1,C.blue,C.foam,t);
    c.fillStyle='#cdb68f';c.beginPath();c.moveTo(0,160*y);c.lineTo(w,160*y);c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fill();
    for(let i=0;i<12;i++){const yy=(186+i*43)*y;c.strokeStyle='rgba(34,48,60,.25)';c.lineWidth=2*x;c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();c.strokeStyle='rgba(34,48,60,.10)';c.beginPath();c.moveTo((i%2?94:40)*x,(174+i*43)*y);c.lineTo((i%2?94:40)*x,(217+i*43)*y);c.stroke()}
    [[190,-.02],[490,.015],[790,-.012],[1090,.02]].forEach(([px,rot],k)=>crate(c,px*x,410*y,272*x,290*y,rot,k,t));
    c.restore();
  }
  function scene6(c,w,h,t){
    sky(c,w,h,t);const x=X(w),y=Y(h);
    // distant shore and lighthouse
    c.fillStyle='#9fb2ae';c.beginPath();c.moveTo(0,440*y);c.lineTo(150*x,330*y);c.lineTo(345*x,400*y);c.lineTo(430*x,438*y);c.closePath();c.fill();
    c.fillStyle=C.paper;c.fillRect(108*x,286*y,30*x,132*y);c.fillStyle=C.red;c.fillRect(108*x,286*y,30*x,28*y);c.strokeStyle=C.ink;c.lineWidth=3*x;c.strokeRect(108*x,286*y,30*x,132*y);
    seaBand(c,w,h,472,20,380,7,.05,'#8cb0bd',C.foam,t);
    
    
    // dock on the left
    c.fillStyle='#9e7d59';c.beginPath();c.moveTo(0,350*y);c.lineTo(350*x,374*y);c.lineTo(330*x,438*y);c.lineTo(0,430*y);c.closePath();c.fill();c.strokeStyle=C.ink;c.lineWidth=4*x;c.stroke();
    for(let i=0;i<5;i++){const px=(34+i*62)*x;c.beginPath();c.moveTo(px,352*y+i*3*y);c.lineTo(px+4*x,430*y+i*y);c.stroke()}
const xs=[500*x,706*x,922*x,1130*x], types=[0,1,2,3], scales=[1.12,.98,1.12,1.04], yy=[478*y,484*y,480*y,486*y];
    xs.forEach((bx,i)=>boat(c,bx,yy[i],scales[i]*Math.min(x,y),types[i],i===boats.i,t+i*.37));
    seaBand(c,w,h,512,12,320,11,.25,C.blue,C.foam,t);seaBand(c,w,h,574,18,260,15,.55,C.navy,C.foam,t);
    // foreground ripples
    for(let i=0;i<26;i++){const px=(370+i*34)*x,py=(558+Math.sin(i*.7)*11)*y;c.strokeStyle='rgba(251,242,223,.55)';c.lineWidth=2.2*x;c.beginPath();c.moveTo(px,py);c.bezierCurveTo(px+20*x,py-5*y,px+44*x,py+5*y,px+68*x,py);c.stroke()}
  }
  function ropeStroke(c,pts,width,t,alpha){
    const x=1,y=1,p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));
    c.save();c.lineCap='round';c.lineJoin='round';
    c.strokeStyle='rgba(16,43,69,.28)';c.lineWidth=width+8*x;c.globalAlpha=alpha;c.translate(4*x,5*y);c.stroke(p);c.translate(-4*x,-5*y);
    c.strokeStyle=C.ink;c.lineWidth=width+6*x;c.stroke(p);
    c.strokeStyle=C.sand;c.lineWidth=width;c.stroke(p);
    c.strokeStyle=C.foam;c.globalAlpha=alpha*.48;c.lineWidth=width*.22;c.stroke(p);
    c.restore();
    // rope twist hatching along the same path
    let acc=0;const step=width*.34;
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
      let d=step-acc;while(d<len){
        const u=d/len,px=live.mix(a[0],b[0],u),py=live.mix(a[1],b[1],u),nx=-dy/len,ny=dx/len;
        c.strokeStyle='rgba(34,48,60,.58)';c.lineWidth=2.2*x;c.beginPath();c.moveTo(px-nx*width*.34,py-ny*width*.34);c.lineTo(px+nx*width*.34,py+ny*width*.34);c.stroke();d+=step;
      }
      acc=(len-(d-step))%step;
    }
  }
  function ropeLoop(c,cx,cy,rx,ry,rot,width,t){
    const pts=[];for(let i=0;i<=52;i++){const a=i/52*6.283,px=Math.cos(a)*rx,py=Math.sin(a)*ry,cq=Math.cos(rot),sq=Math.sin(rot);pts.push([cx+px*cq-py*sq,cy+px*sq+py*cq])}
    ropeStroke(c,pts,width,t,1);
  }
  function scene7(c,w,h,t){
    sky(c,w,h,t);const x=X(w),y=Y(h),u=Math.min(x,y);
    seaBand(c,w,h,568,20,360,8,.15,C.blue,C.foam,t);
    seaBand(c,w,h,620,26,300,12,.46,C.deep,C.foam,t);
    // long main rope with gentle slow movement
    const pts=[];for(let i=0;i<=140;i++){const px=25*x+i*(1230*x/140),py=(448+Math.sin(px/(210*x)+t*.24)*22*y)*1;pts.push([px,py])}
    ropeStroke(c,pts,42*u,t,1);
    const ks=[206,492,780,1068];
    ks.forEach((kx,i)=>{
      const cx=kx*x,cy=448*y+Math.sin(kx/(210)+t*.24)*22*y;
      if(i===0){ropeLoop(c,cx,cy,48*u,50*u,.25,42*u,t);ropeLoop(c,cx+42*u,cy+8*y,48*u,50*u,-.2,42*u,t)}
      else if(i===1){ropeLoop(c,cx,cy,54*u,36*u,.18,42*u,t);ropeLoop(c,cx+46*u,cy+4*y,54*u,36*u,-.1,42*u,t)}
      else if(i===2){ropeLoop(c,cx,cy+6*y,58*u,46*u,-.18,42*u,t);c.strokeStyle=C.sand;c.lineWidth=42*u;c.beginPath();c.moveTo(cx+48*u,cy+10*y);c.bezierCurveTo(cx+96*u,cy+50*y,cx+64*u,cy+88*y,cx+24*u,cy+58*y);c.stroke();ropeStroke(c,[[cx+48*u,cy+10*y],[cx+70*u,cy+32*y],[cx+65*u,cy+62*y],[cx+30*u,cy+66*y]],40*u,t,1)}
      else{
        c.fillStyle='#a47d51';c.strokeStyle=C.ink;c.lineWidth=4*u;c.beginPath();c.roundRect(cx-52*u,cy-44*u,104*u,88*u,18*u);c.fill();c.stroke();
        ropeLoop(c,cx,cy,58*u,28*u,.55,38*u,t);ropeLoop(c,cx,cy,58*u,28*u,-.55,38*u,t);
      }
      c.strokeStyle=C.red;c.lineWidth=15*u;c.beginPath();c.moveTo(cx-24*u,cy+52*u);c.lineTo(cx+24*u,cy+52*u);c.stroke();
      c.fillStyle=C.red;c.beginPath();c.arc(cx,cy-68*u,15*u,0,6.283);c.fill();
    });
  }
  function scene8(c,w,h,t){
    const x=X(w),y=Y(h);
    const sg=c.createLinearGradient(0,0,0,455*y);sg.addColorStop(0,'#f6ead7');sg.addColorStop(.62,'#d8d2bf');sg.addColorStop(1,'#a8c0c6');c.fillStyle=sg;c.fillRect(0,0,w,h);
    c.fillStyle=C.red;c.beginPath();c.arc(900*x,430*y,126*x,0,6.283);c.fill();
    c.fillStyle='rgba(255,243,221,.68)';for(let i=0;i<5;i++){const yy=(172+i*47)*y;c.beginPath();c.ellipse((260+i*145)*x,yy,(190-i*18)*x,(8+i)*y,0,0,6.283);c.fill()}
    seaBand(c,w,h,438,10,520,4,.1,C.blue,C.foam,t);
    seaBand(c,w,h,480,13,430,7,.28,'#3f7195',C.foam,t);
    seaBand(c,w,h,530,16,360,10,.42,C.navy,C.foam,t);
    seaBand(c,w,h,588,18,300,14,.62,C.deep,C.foam,t);
    const sea=c.createLinearGradient(0,442*y,0,h);sea.addColorStop(0,'rgba(91,141,176,.25)');sea.addColorStop(1,'rgba(16,43,69,.82)');c.fillStyle=sea;c.fillRect(0,442*y,w,(h-442*y));
    for(let i=0;i<18;i++){const yy=(456+i*13)*y,w=26+((i*19)%88);c.fillStyle=i%3===0?C.red:'rgba(251,242,223,.72)';c.fillRect((900-Math.sin(t*.35+i)*22)*x-w*x/2,yy,w*x,4*y)}
    for(let i=0;i<22;i++){const px=(40+i*58)*x,py=(520+i%4*28)*y;c.strokeStyle='rgba(251,242,223,.42)';c.lineWidth=2.4*x;c.beginPath();c.moveTo(px,py);c.bezierCurveTo(px+26*x,py-6*y,px+58*x,py+6*y,px+92*x,py);c.stroke()}
    // one small far boat barely touches the horizon
    c.fillStyle=C.deep;c.beginPath();c.moveTo(1050*x,456*y);c.lineTo(1118*x,456*y);c.lineTo(1100*x,470*y);c.lineTo(1064*x,470*y);c.closePath();c.fill();
    c.strokeStyle=C.deep;c.lineWidth=3*x;c.beginPath();c.moveTo(1082*x,456*y);c.lineTo(1082*x,428*y);c.stroke();
  }
  const scenes={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7,8:scene8};
  live.canvas('.gw-sheet',function(c,w,h,t,p,dt){
    if(!w||!h)return;const n=+c.canvas.dataset.scene;(scenes[n]||scene1)(c,w,h,t||0,dt||0);
  },{rest:5.5,fit:true});

  const K=document.getElementById('gwKnob'),warn=document.getElementById('gwWarn'),lvl=document.getElementById('gwLevel'),wtxt=document.getElementById('gwWarnText');
  const c3=document.querySelector('.gw-sheet[data-scene="3"]');
  const levelData=[['ต่ำ','ปลอดภัยสำหรับเรือเล็ก'],['กลาง','ระวังคลื่นชายฝั่ง'],['สูง','งดออกเรือและขึ้นบันไดสูง']];
  function setTide(v,quiet){
    const level=v<=33?0:v<=66?1:2,name=levelData[level][0],msg=levelData[level][1];
    tide.k=v;tide.level=level;K.style.setProperty('--p',v+'%');warn.dataset.level=String(level);lvl.textContent=name;wtxt.textContent=msg;
    if(live.still()&&c3)c3.redraw();
    if(!quiet)live.say('ระดับน้ำ'+name+' '+msg);
  }
  live.drag(K,{label:'ระดับน้ำ',min:0,max:100,step:1,value:50,text:v=>'ระดับน้ำ '+v+' เปอร์เซ็นต์ ระดับ'+(v<=33?'ต่ำ':v<=66?'กลาง':'สูง'),input:v=>setTide(v,false)});
  setTide(50,true);

  const story=document.getElementById('gwStory'),c6=document.querySelector('.gw-sheet[data-scene="6"]');
  live.pick('#gwBoats',i=>{boats.i=i;story.textContent=boatStories[i];if(live.still()&&c6)c6.redraw();live.say(boatStories[i])},0);
}
`)
};
