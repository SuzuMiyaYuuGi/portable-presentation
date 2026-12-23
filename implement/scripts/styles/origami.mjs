// Origami Fold: one square of ivory paper turns into folded creatures and plans.
// Every hero is built from flat polygons with two-tone faces, fold shadows and crisp creases.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const id = "origami", S = `[data-style="${id}"]`;
const BG = "#f7f3ec", OR = "#e5532d", BL = "#1f4e79", YE = "#f2b632", INK = "#22252b", MUTED = "#55575c";
const N = 8;
const s = (n, section, body) => slide({
  cls: `og og-s${n}`, brand: "PAPERCRANE PARTNERS", section,
  foot: "บริษัทสมมติ · เรื่องเล่าและตัวเลขเพื่อสาธิต", n, total: N,
  back: `<canvas class="og-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Origami Fold", category: "corporate", register: "corporate", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Bai+Jamjuree:wght@400;500;600&family=Marcellus+SC&display=swap",
  icons: [["paper-plane-tilt", "fill"]],
  routing: {
    useWhen: "นำเสนอแผนงาน กลยุทธ์ หรือขั้นตอนทำงานที่ต้องทำให้เห็นว่าชิ้นส่วนเล็ก ๆ ประกอบเป็นผลลัพธ์เดียวได้อย่างไร",
    fonts: "Marcellus SC EN · Bai Jamjuree TH",
    grammar: "กระดาษงาช้างกับรอยพับจริง ทุกหน้ามีวัตถุพับจาก facet สองสี เงาสัมผัส และเส้นพับคม ข้อความวางตามแนวรอยพับโดยไม่ปิดรูปหลัก",
    avoid: "งานขายที่ต้องใช้ภาพสินค้าจริง ตารางงบการเงินหนาแน่น และเรื่องที่ต้องการอารมณ์หรูหราแบบภาพถ่าย"
  },
  css: shellCss(id, { a1: OR, a2: BL, a3: YE, bg0: BG, bg1: "#eee4d6", ink: INK, muted: MUTED, line: "rgba(34,37,43,.22)", soft: "#e8ddce" },
    { display: '"Marcellus SC","Bai Jamjuree",serif', stage: 660, sans: '"Bai Jamjuree","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${BG}}
${S} .og-sheet{position:absolute;inset:0;width:1280px;height:720px;display:block;background:${BG}}
${S} :is(h1,h2,h3){font-family:"Bai Jamjuree",sans-serif;font-weight:500;letter-spacing:-.025em;color:${INK}}
${S} h1{font-size:96px;line-height:1.34;letter-spacing:-.04em}
${S} h2{font-size:50px;line-height:1.34;letter-spacing:-.035em}
${S} h3{font-size:27px;line-height:1.35;margin:0}
${S} p{font-size:18px;line-height:1.6;color:#404247}
${S} .og-lead{font-size:20px;line-height:1.58;color:#34363b}
${S} .og-head h2{margin-bottom:14px}
${S} .content *{text-shadow:0 0 2px ${BG},0 0 8px ${BG},0 0 16px rgba(247,243,236,.94)}
${S} :is(.og-units button,.og-rail *,.og-team,.og-zone) *{text-shadow:none}
html${S}${S} .header{left:48px;top:26px;padding:6px 32px 10px 0;background:linear-gradient(90deg,rgba(247,243,236,.97),rgba(247,243,236,.9) 72%,rgba(247,243,236,0))}
${S} .header .mark{width:30px;height:30px;color:${OR}}
${S} .brand{gap:12px}
${S} .brand-text strong{font:500 14px/1.35 "Marcellus SC","Bai Jamjuree",serif;letter-spacing:.06em;color:${INK}}
${S} .brand-text span{font:500 13px/1.35 "Bai Jamjuree",sans-serif;color:${MUTED}}
html${S}${S} .footer{right:38px;color:#44474c;font:500 13px/1.35 "Bai Jamjuree",sans-serif;gap:22px;text-shadow:0 0 8px ${BG},0 0 18px ${BG}}
@keyframes ogFlap{from{opacity:0;transform:perspective(900px) rotateX(-70deg) translateY(18px);transform-origin:50% 100%;filter:blur(1px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ogFlap;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.82,.22,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:ogFlap;animation-duration:.82s;animation-timing-function:cubic-bezier(.2,.82,.22,1);animation-fill-mode:both}
${S} .og-s1 .og-cover{left:56px;top:246px;width:590px}
${S} .og-s1 .og-cover p{width:520px;margin-top:16px}
${S} .og-s2 .og-head{left:56px;top:342px;width:440px}
${S} .og-zone{position:absolute;font:500 20px/1.35 "Bai Jamjuree",sans-serif;color:${INK};padding:4px 11px 5px;background:rgba(247,243,236,.94);border-left:3px solid ${OR}}
${S} .og-zone.z1{left:840px;top:112px;transform:rotate(-12deg);border-color:${OR}}
${S} .og-zone.z2{left:608px;top:246px;transform:rotate(-12deg);border-color:${BL}}
${S} .og-zone.z3{left:948px;top:382px;transform:rotate(-12deg);border-color:${YE}}
${S} .og-zone.z4{left:652px;top:500px;transform:rotate(-12deg);border-color:${INK}}
${S} .og-s3 .og-head{left:56px;top:94px;width:440px}
${S} .og-stage{left:56px;top:322px;width:410px;min-height:168px}
${S} .og-step{display:block;font:500 72px/1.2 "Bai Jamjuree",sans-serif;letter-spacing:-.06em;color:${OR}}
${S} .og-stage h3{margin-top:4px;color:${INK}}
${S} .og-stage p{margin-top:5px;width:390px;font-size:18px;line-height:1.48}
${S} .og-rail{left:56px;top:538px;width:430px;height:44px;cursor:ew-resize;touch-action:pan-y}
${S} .og-rail::before{content:"";position:absolute;left:22px;right:22px;top:21px;height:2px;background:linear-gradient(90deg,${OR},${YE},${BL})}
${S} .og-knob{position:absolute;left:var(--p,0%);top:0;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:${INK};border:4px solid ${BG};box-shadow:0 0 0 2px ${INK};cursor:grab}
${S} .og-knob::after{content:"";position:absolute;left:12px;top:12px;width:12px;height:12px;border-radius:50%;background:${YE}}
${S} .og-knob:focus-visible{outline:3px solid ${BL};outline-offset:4px}
${S} .og-rl{position:absolute;top:592px;font:500 16px/1.4 "Bai Jamjuree",sans-serif;color:${MUTED}}
${S} .og-rl.a{left:56px}${S} .og-rl.b{left:362px;width:120px;text-align:right}
${S} .og-s4 .og-head{left:56px;top:96px;width:430px}
${S} .og-team{position:absolute;width:204px;padding:5px 10px 6px;background:rgba(247,243,236,.95);border-left:3px solid ${OR};font:500 19px/1.35 "Bai Jamjuree",sans-serif;color:${INK};box-shadow:0 3px 0 rgba(34,37,43,.08)}
${S} .og-team.t1{left:716px;top:86px;transform:rotate(-2deg);border-color:${OR}}
${S} .og-team.t2{left:1016px;top:310px;transform:rotate(2deg);border-color:${YE}}
${S} .og-team.t3{left:56px;top:398px;transform:rotate(-2deg);border-color:${BL}}
${S} .og-team.t4{left:606px;top:366px;transform:rotate(2deg);border-color:${INK}}
${S} .og-s5 .og-head{left:56px;top:96px;width:480px}
${S} .og-stat{left:56px;top:342px;width:140px}
${S} .og-stat b{display:block;font:500 108px/1.18 "Bai Jamjuree",sans-serif;letter-spacing:-.08em;color:${OR}}
${S} .og-stat span{display:block;font:500 20px/1.35 "Bai Jamjuree",sans-serif;color:${INK};margin-top:8px}
${S} .og-weeks{left:56px;top:544px;width:150px;font:500 17px/1.45 "Bai Jamjuree",sans-serif;color:${MUTED}}
${S} .og-s6 .og-head{left:56px;top:96px;width:410px}
${S} .og-units{left:56px;top:332px;width:258px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
${S} .og-units button{min-height:56px;padding:0;border:1.5px solid rgba(34,37,43,.34);border-radius:4px;background:rgba(247,243,236,.95);color:${INK};font:500 20px/1 "Bai Jamjuree",sans-serif;cursor:pointer;text-shadow:none;transition:transform .18s,background .18s,color .18s,border-color .18s}
${S} .og-units button:nth-child(3n+1){border-bottom-color:${OR}}${S} .og-units button:nth-child(3n+2){border-bottom-color:${BL}}${S} .og-units button:nth-child(3n){border-bottom-color:${YE}}
${S} .og-units button[aria-pressed=true]{background:${INK};color:${BG};transform:translateY(-3px) rotate(-1deg)}
${S} .og-units button:focus-visible{outline:3px solid ${BL};outline-offset:4px}
${S} .og-risk{left:56px;top:484px;width:350px}
${S} .og-risk b{display:block;font:500 22px/1.35 "Bai Jamjuree",sans-serif;color:${INK};margin-bottom:5px}
${S} .og-risk p{font-size:18px;line-height:1.48;color:#404247}
${S} .og-s7 .og-head{left:760px;top:404px;width:464px}
${S} .og-s7 .og-head h2{font-size:48px}
${S} .og-turns{left:56px;top:574px;width:310px;font:500 18px/1.45 "Bai Jamjuree",sans-serif;color:${INK}}
${S} .og-s8 .og-head{left:56px;top:118px;width:550px}
${S} .og-s8 h1{font-size:92px;line-height:1.34}
${S} .og-s8 .og-head p{width:470px;margin-top:16px}
@media(max-width:720px){
  ${S} .og-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:0}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:48px}${S} h2{font-size:34px}${S} h3{font-size:23px}
  ${S} .og-s1 .og-cover,${S} .og-s2 .og-head,${S} .og-s3 .og-head,${S} .og-stage,${S} .og-rail,${S} .og-s4 .og-head,${S} .og-team,${S} .og-s5 .og-head,${S} .og-stat,${S} .og-weeks,${S} .og-s6 .og-head,${S} .og-units,${S} .og-risk,${S} .og-s7 .og-head,${S} .og-turns,${S} .og-s8 .og-head{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important;transform:none!important}
  ${S} .og-s1 .og-cover p,${S} .og-s8 .og-head p,${S} .og-stage p{width:auto}
  ${S} .og-zone{position:relative!important;inset:auto!important;transform:none!important;width:auto!important}
  ${S} .og-rail{width:auto!important;margin-right:12px}
  ${S} .og-rl{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important;display:inline-block;margin-right:18px}
  ${S} .og-units{grid-template-columns:repeat(3,minmax(0,1fr))!important}
  ${S} .og-units button{min-height:52px}
  ${S} .og-stat b{font-size:72px}
}
`,
  slides: [
    s(1, "พับหนึ่งแผ่น", `<div class="og-cover"><h1 data-words>พับหนึ่งแผ่น<br>ให้เป็นทีม</h1><p class="og-lead" data-animate>ทุกโครงการเริ่มจากกระดาษแผ่นเดียว แล้วค่อยพับเป็นรูปร่างที่คนทั้งทีมยอมรับร่วมกัน</p></div>`),
    s(2, "แผนรอยพับ", `<div class="og-head"><h2 data-words>รอยพับคือแผนที่<br>ก่อนลงมือ</h2><p data-animate>สี่โซนหลักบอกว่าแผ่นใดรับน้ำหนัก ส่วนใดเปิดเป็นปีก และส่วนใดกลายเป็นแกนกลาง</p></div><p class="og-zone z1">คอ</p><p class="og-zone z2">ปีก</p><p class="og-zone z3">ลำตัว</p><p class="og-zone z4">หลัง</p>`),
    s(3, "ทดลองพับ", `<div class="og-head"><h2 data-words>หกครั้ง<br>จากแผ่นถึงนก</h2><p data-animate>แต่ละรอยพับพาโครงการข้ามขั้น ตั้งแต่กำหนดขอบเขต ไปจนพร้อมส่งมอบ</p></div><div class="og-stage" aria-live="polite"><span class="og-step" id="ogStep">01</span><h3 id="ogName">กระดาษแผ่นเรียบ</h3><p id="ogDesc">กำหนดขอบเขตงานและสิ่งที่ต้องเก็บไว้</p></div><div class="og-rail" id="ogRail"><div class="og-knob" id="ogK"></div></div><p class="og-rl a">แผ่นเรียบ</p><p class="og-rl b">นกกระเรียน</p>`),
    s(4, "สี่ทีม", `<div class="og-head"><h2 data-words>สี่ทีม<br>สี่ทิศทางการพับ</h2><p data-animate>สัตว์กระดาษแต่ละตัวทำหน้าที่คนละมุม แต่วิ่งอยู่ในฝูงเดียวกัน</p></div><p class="og-team t1">ทีมออกแบบ</p><p class="og-team t2">ทีมก่อสร้าง</p><p class="og-team t3">ทีมการเงิน</p><p class="og-team t4">ทีมดูแลลูกค้า</p>`),
    s(5, "แปดสัปดาห์", `<div class="og-head"><h2 data-words>แปดรอยพับ<br>เท่ากับแปดสัปดาห์</h2><p data-animate>ทุกช่วงหนึ่งสัปดาห์คือหนึ่งรอยพับที่ทำให้แผนไปข้างหน้าได้พอดี</p></div><div class="og-stat"><b>8</b><span>สัปดาห์</span></div><p class="og-weeks" data-animate>01–08<br>หนึ่งรอยพับต่อหนึ่งสัปดาห์</p>`),
    s(6, "ดาวหกหน่วย", `<div class="og-head"><h2 data-words>หกชิ้นต่อกัน<br>เป็นดาวหนึ่งดวง</h2><p data-animate>แต่ละหน่วยต้องพึ่งกัน หากชิ้นใดคลาด อีกห้าชิ้นก็ไม่ลงล็อก</p></div><div class="og-units" id="ogUnits" role="group" aria-label="เลือกหน่วยของดาว"><button type="button" aria-label="หน่วยที่ 1 กระดาษฉีก">01</button><button type="button" aria-label="หน่วยที่ 2 รอยพับคลาด">02</button><button type="button" aria-label="หน่วยที่ 3 กาวไม่พอ">03</button><button type="button" aria-label="หน่วยที่ 4 สีซีด">04</button><button type="button" aria-label="หน่วยที่ 5 ส่งช้า">05</button><button type="button" aria-label="หน่วยที่ 6 ขนาดเกิน">06</button></div><div class="og-risk" aria-live="polite"><b id="ogRiskName">กระดาษฉีก</b><p id="ogRiskCopy">ต้องเปลี่ยนชิ้นใหม่ ใช้เวลา 1 วันทำการ</p></div>`),
    s(7, "เส้นทางเครื่องบิน", `<div class="og-head"><h2 data-words>สามเลี้ยว<br>ก่อนถึงปลายทาง</h2><p data-animate>กระดาษไม่เคยบินตรง ทุกเลี้ยวจึงมีจุดหมายร่วมกัน</p></div><p class="og-turns" data-animate>3 จุดเปลี่ยน · 1 ปลายทาง</p>`),
    s(8, "รอยพับแรก", `<div class="og-head"><h1 data-words>จบที่แผ่นเรียบ<br>พร้อมรอยพับแรก</h1><p class="og-lead" data-animate>ทุกงานที่ซับซ้อนเริ่มจากแผ่นเดียว และความกล้าที่จะลองพับครั้งแรก</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const O={step:0,unit:0};
  const P={bg:'#f7f3ec',or:'#e5532d',or2:'#c84225',or3:'#f16a43',bl:'#1f4e79',bl2:'#173a59',bl3:'#2d628d',ye:'#f2b632',ye2:'#d79b25',ink:'#22252b',edge:'rgba(34,37,43,.86)',hi:'rgba(255,250,236,.72)'};
  const rr=(i,k)=>{const v=Math.sin((i+1)*12.9898+(k+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function paper(c,w,h,lx=.2,ly=.13){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);c.fillStyle=P.bg;c.fillRect(0,0,w,h);
    let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fdfbf6');g.addColorStop(.5,P.bg);g.addColorStop(1,'#eee5d7');c.fillStyle=g;c.fillRect(0,0,w,h);
    g=c.createRadialGradient(lx*w,ly*h,0,lx*w,ly*h,w*.68);g.addColorStop(0,'rgba(255,255,250,.86)');g.addColorStop(.5,'rgba(255,253,247,.18)');g.addColorStop(1,'rgba(190,179,160,.15)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.lineCap='round';
    for(let i=0;i<72;i++){const x=rr(i,1)*w,y=rr(i,2)*h,l=2+rr(i,3)*9,a=rr(i,4)*6.283;c.strokeStyle='rgba(83,73,58,'+(.025+rr(i,5)*.04)+')';c.lineWidth=.4+rr(i,6)*.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+Math.sin(a)*2,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
  }
  function shadow(c,x,y,rx,ry,a=.18){
    if(!(rx>0)||!(ry>0))return;c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(57,47,35,'+a+')');g.addColorStop(.55,'rgba(57,47,35,'+a*.52+')');g.addColorStop(1,'rgba(57,47,35,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore();
  }
  function tf(pts,x,y,s,rot=0){const cs=Math.cos(rot),sn=Math.sin(rot);return pts.map(p=>[x+(p[0]*cs-p[1]*sn)*s,y+(p[0]*sn+p[1]*cs)*s])}
  function rotP(p,piv,a){const cs=Math.cos(a),sn=Math.sin(a),dx=p[0]-piv[0],dy=p[1]-piv[1];return[piv[0]+dx*cs-dy*sn,piv[1]+dx*sn+dy*cs]}
  function poly(c,pts,fill,stroke=P.edge,lw=1.35){
    c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke()}
  }
  function line(c,a,b,col,lw=1.2,dash){
    c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore();
  }
  function sheet(c,cx,cy,size,rot,alpha=1,grid=3,one=false,t=0){
    shadow(c,cx+30,cy+45,size*.54,size*.34,.14*alpha);
    const h=size*.5,q=tf([[-h,-h],[h,-h],[h,h],[-h,h]],cx,cy,1,rot);
    poly(c,[q[0],q[1],q[2]],'rgba(251,248,242,'+alpha+')',null);
    poly(c,[q[0],q[2],q[3]],'rgba(239,230,217,'+alpha+')',null);
    poly(c,q,'rgba(0,0,0,0)',P.edge,1.1);
    c.save();c.globalAlpha=.28*alpha;
    if(one){line(c,q[0],q[2],P.or,2.6,[4,0]);line(c,q[0],q[2],P.hi,1.1)}
    else{
      for(let i=1;i<grid*2;i++){const u=i/(grid*2);line(c,[cx-h+u*size,cy-h],[cx-h+u*size,cy+h],P.edge,.9)}
      for(let i=1;i<grid*2;i++){const u=i/(grid*2);line(c,[cx-h,cy-h+u*size],[cx+h,cy-h+u*size],P.edge,.9)}
      line(c,q[0],q[2],'rgba(229,83,45,.72)',1.7);
      line(c,q[1],q[3],'rgba(31,78,121,.62)',1.5);
    }
    c.restore();
    if(!one){const lift=Math.sin(t*.24)*1.4;line(c,[cx-h+lift,cy+h],[cx+h,cy-h-lift],P.hi,1.1)}
  }
  const CRANE=[
    {p:[[-25,-45],[15,-250],[155,-220],[82,-58]],f:P.bl2,g:'fw'},
    {p:[[82,-58],[155,-220],[230,-150],[140,-38]],f:P.bl,g:'fw'},
    {p:[[140,-38],[330,-125],[302,-68],[170,18]],f:P.or2},
    {p:[[170,18],[302,-68],[240,60],[150,70]],f:P.or},
    {p:[[82,58],[150,70],[240,60],[170,128]],f:P.ye2},
    {p:[[-118,-38],[0,-80],[20,-5],[-88,45]],f:P.or},
    {p:[[0,-80],[140,-38],[88,68],[20,-5]],f:P.or2},
    {p:[[-88,45],[20,-5],[50,118],[-38,98]],f:P.or3},
    {p:[[20,-5],[88,68],[156,118],[50,118]],f:P.or2},
    {p:[[-38,98],[50,118],[18,160],[-44,136]],f:P.ye},
    {p:[[50,118],[156,118],[108,164],[18,160]],f:P.or},
    {p:[[-90,-65],[0,-300],[110,-270],[46,-92]],f:P.or3,g:'wing'},
    {p:[[0,-300],[110,-270],[90,-170],[46,-92]],f:P.or2,g:'wing'},
    {p:[[-90,-65],[46,-92],[0,-165],[-32,-160]],f:P.ye,g:'wing'},
    {p:[[46,-92],[90,-170],[210,-185],[154,-78]],f:P.or,g:'wing'},
    {p:[[90,-170],[110,-270],[210,-185]],f:P.or2,g:'wing'},
    {p:[[46,-92],[154,-78],[128,-18],[60,-30]],f:P.or3,g:'wing'},
    {p:[[-105,-48],[-152,-168],[-128,-198],[-52,-82]],f:P.or},
    {p:[[-152,-168],[-205,-238],[-172,-210],[-128,-198]],f:P.or3},
    {p:[[-105,-48],[-52,-82],[-72,-35],[-124,-20]],f:P.or2},
    {p:[[-205,-238],[-315,-188],[-245,-170],[-172,-210]],f:P.ye},
    {p:[[-205,-238],[-172,-210],[-128,-198]],f:P.or},
    {p:[[-245,-170],[-172,-210],[-205,-238]],f:P.ye2}
  ];
  function drawCrane(c,x,y,s,t,lift=1){
    shadow(c,x+25*s,y+212*s,250*s,52*s,.2);
    const wa=Math.sin(t*.54)*.03*lift;
    for(const f of CRANE){
      let pts=f.p;if(f.g==='wing')pts=pts.map(q=>rotP(q,[35,-70],wa));else if(f.g==='fw')pts=pts.map(q=>rotP(q,[35,-70],-wa*.45));
      poly(c,tf(pts,x,y,s,0),f.f);
    }
    const wl=[[-90,-65],[46,-92],[110,-270]].map(q=>rotP(q,[35,-70],wa));
    line(c,tf([wl[0],wl[1]],x,y,s,0)[0],tf([wl[0],wl[1]],x,y,s,0)[1],P.hi,1.7);
    line(c,tf([wl[1],wl[2]],x,y,s,0)[0],tf([wl[1],wl[2]],x,y,s,0)[1],P.hi,1.3);
    line(c,tf([[-118,-38],[0,-80],[140,-38]],x,y,s,0)[0],tf([[-118,-38],[0,-80],[140,-38]],x,y,s,0)[2],'rgba(255,226,180,.42)',1.2);
  }
  const BOAT=[
    {p:[[-270,40],[-170,-35],[-80,100],[-170,160]],f:P.or2},
    {p:[[270,40],[170,-35],[80,100],[170,160]],f:P.or3},
    {p:[[-170,160],[-80,100],[80,100],[170,160]],f:P.ye2},
    {p:[[-270,40],[-170,-35],[170,-35],[270,40]],f:P.or},
    {p:[[-170,-35],[-80,-200],[0,-35]],f:P.or3,g:'sail'},
    {p:[[-170,-35],[-80,-200],[-20,-60]],f:P.ye,g:'sail'},
    {p:[[170,-35],[80,-200],[0,-35]],f:P.or3,g:'sail'},
    {p:[[170,-35],[80,-200],[20,-60]],f:P.ye,g:'sail'},
    {p:[[0,-35],[-20,-60],[20,-60]],f:P.or2,g:'sail'},
    {p:[[-270,40],[-170,160],[-80,100]],f:P.or2},
    {p:[[270,40],[170,160],[80,100]],f:P.or2}
  ];
  function drawBoat(c,x,y,s,t,fold=0){
    shadow(c,x,y+134*s,250*s,44*s,.2);
    for(const f of BOAT){let pts=f.p;if(f.g==='sail')pts=pts.map(q=>q[1]<-35?[q[0],-35+(q[1]+35)*(1-fold*.58)]:q);poly(c,tf(pts,x,y,s,Math.sin(t*.3)*.012),f.f)}
    c.save();c.strokeStyle='rgba(31,78,121,.26)';c.lineWidth=2;for(let i=0;i<3;i++){const yy=y+150*s+i*16;c.beginPath();c.moveTo(x-260*s+i*28,yy);c.bezierCurveTo(x-120*s,yy-20,x+100*s,yy+18,x+250*s-i*24,yy);c.stroke()}c.restore();
  }
  const FOX=[
    {p:[[-92,-72],[-58,-152],[-28,-62]],f:P.or2},{p:[[-78,-76],[-58,-128],[-42,-68]],f:P.ye},
    {p:[[40,-62],[72,-152],[98,-62]],f:P.or2},{p:[[55,-68],[72,-126],[86,-68]],f:P.ye},
    {p:[[-92,-72],[-28,-62],[-45,-18]],f:P.or3},{p:[[-28,-62],[-10,-98],[15,-98],[40,-62],[10,18],[-45,-18]],f:P.or},
    {p:[[40,-62],[98,-62],[65,-10],[10,18]],f:P.or3},{p:[[-45,-18],[10,18],[64,-10],[15,56],[-22,44]],f:P.or},
    {p:[[0,48],[27,45],[15,68]],f:P.ink},{p:[[-35,40],[28,50],[82,106],[54,174],[-20,150],[-60,96]],f:P.or2},
    {p:[[-35,40],[28,50],[10,112],[-48,96]],f:P.or3},{p:[[28,50],[82,106],[10,112]],f:P.or},
    {p:[[52,104],[120,60],[165,72],[178,124],[122,158],[78,130]],f:P.bl},
    {p:[[52,104],[120,60],[78,130]],f:P.bl3},{p:[[120,60],[165,72],[122,158]],f:P.bl2},
    {p:[[55,124],[92,126],[92,176],[58,174]],f:P.or2},{p:[[-20,146],[14,146],[14,180],[-26,176]],f:P.or2},
    {p:[[-48,-42],[-35,-51],[-37,-34]],f:P.ink},{p:[[18,-46],[28,-51],[24,-34]],f:P.ink}
  ];
  const FROG=[
    {p:[[-142,20],[-92,-40],[-45,-88],[-20,-45],[-70,-5],[-120,25]],f:P.or2},{p:[[-142,20],[-92,-40],[-70,-5],[-120,25]],f:P.ye},
    {p:[[142,20],[92,-40],[45,-88],[20,-45],[70,-5],[120,25]],f:P.or2},{p:[[142,20],[92,-40],[70,-5],[120,25]],f:P.ye},
    {p:[[-70,-5],[-20,-45],[20,-45],[70,-5],[35,48],[-35,48]],f:P.or},
    {p:[[-70,-5],[-20,-45],[0,20],[-35,48]],f:P.or2},{p:[[-20,-45],[20,-45],[0,20]],f:P.ye},{p:[[20,-45],[70,-5],[35,48],[0,20]],f:P.or3},
    {p:[[-120,25],[-70,-5],[-35,48],[35,48],[70,-5],[120,25],[90,86],[0,118],[-90,86]],f:P.ye},
    {p:[[-120,25],[-70,-5],[-35,48],[0,60],[-55,84],[-90,86]],f:P.or3},{p:[[-35,48],[35,48],[0,60]],f:P.or2},
    {p:[[70,-5],[120,25],[90,86],[55,84],[0,60],[35,48]],f:P.ye2},
    {p:[[-150,45],[-120,25],[-90,86],[-132,120],[-160,92]],f:P.bl},{p:[[150,45],[120,25],[90,86],[132,120],[160,92]],f:P.bl3},
    {p:[[-25,105],[10,110],[24,150],[-10,150]],f:P.or2},{p:[[10,110],[40,100],[56,144],[24,150]],f:P.or3},
    {p:[[-120,-28],[-108,-44],[-95,-30]],f:P.ink},{p:[[95,-30],[108,-44],[120,-28]],f:P.ink}
  ];
  const WHALE=[
    {p:[[-200,5],[-150,-68],[-15,-78],[-50,10]],f:P.bl2},{p:[[-15,-78],[140,-55],[180,5],[60,20],[-50,10]],f:P.bl},
    {p:[[-200,5],[-50,10],[-55,112],[-150,74]],f:P.bl3},{p:[[-50,10],[60,20],[100,96],[-55,112]],f:P.ye},
    {p:[[60,20],[180,5],[125,98],[100,96]],f:P.or3},
    {p:[[168,0],[255,-76],[226,-8],[170,-12]],f:P.bl},{p:[[170,10],[264,78],[226,18],[170,22]],f:P.bl3},
    {p:[[20,35],[80,124],[112,38]],f:P.bl2},{p:[[20,35],[80,124],[58,46]],f:P.bl3},
    {p:[[-142,-30],[-128,-42],[-126,-20]],f:P.ink}
  ];
  function drawSet(c,list,x,y,s,rot,t,ph=0){
    shadow(c,x,y+125*s,155*s,40*s,.18);
    const r=rot+Math.sin(t*.33+ph)*.018;
    for(const f of list)poly(c,tf(f.p,x,y,s,r),f.f);
  }
  function drawPlane(c,x,y,s,rot){
    shadow(c,x+16,y+72,s*165,s*26,.17);
    const FAC=[
      {p:[[230,0],[-200,-90],[-80,-15],[-150,0]],f:P.bl},
      {p:[[-80,-15],[110,-8],[230,0],[-150,0]],f:P.bl3},
      {p:[[230,0],[-190,72],[-70,18],[-150,0]],f:P.ye},
      {p:[[-70,18],[115,7],[230,0],[-150,0]],f:P.or3},
      {p:[[230,0],[-5,-6],[-50,0],[-5,6]],f:P.ink}
    ];
    for(const f of FAC)poly(c,tf(f.p,x,y,s,rot),f.f);
  }
  const ROUTE=[[42,372],[352,196],[632,354],[912,154],[1180,74]];
  function routeAt(u){
    u=clamp(u,0,.9999)*3;const i=Math.floor(u),f=u-i,p0=ROUTE[Math.max(0,i-1)],p1=ROUTE[i],p2=ROUTE[Math.min(4,i+1)],p3=ROUTE[Math.min(4,i+2)];
    const f2=f*f,f3=f2*f,q=p=>.5*((2*p1[0])+(-p0[0]+p2[0])*f+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*f2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*f3),r=p=>.5*((2*p1[1])+(-p0[1]+p2[1])*f+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*f2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*f3);
    return[q(0),r(0)];
  }
  function drawRoute(c,w,h,t){
    const pts=Array.from({length:81},(_,i)=>routeAt(i/81));
    c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(31,78,121,.12)';c.lineWidth=16;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke();
    c.setLineDash([10,9]);c.lineDashOffset=-t*8;c.strokeStyle='rgba(31,78,121,.62)';c.lineWidth=2.4;c.stroke();c.restore();
    for(let i=1;i<4;i++){
      const p=ROUTE[i],co=[P.or,P.ye,P.bl][i-1];poly(c,[[p[0],p[1]-13],[p[0]+13,p[1]],[p[0],p[1]+13],[p[0]-13,p[1]]],co,P.edge,1.4);
      c.save();c.translate(p[0],p[1]);c.fillStyle=P.bg;c.font='500 16px "Bai Jamjuree",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+i,0,1);c.restore();
    }
    const u=(t*.036+.1)%1,a=routeAt(u),b=routeAt(u+.012),rot=Math.atan2(b[1]-a[1],b[0]-a[0]);drawPlane(c,a[0],a[1],.48,rot);
    c.save();c.fillStyle=P.ink;c.beginPath();c.arc(ROUTE[4][0],ROUTE[4][1],8,0,7);c.fill();c.fillStyle=P.ye;c.beginPath();c.arc(ROUTE[4][0]-2,ROUTE[4][1]-2,3,0,7);c.fill();c.restore();
  }
  function drawAccordion(c,w,h,t){
    const xs=Array.from({length:9},(_,i)=>188+i*119),yt=Array.from({length:9},(_,i)=>326+(i%2?42:0)+Math.sin(t*.34+i)*5),yb=Array.from({length:9},(_,i)=>534-(i%2?34:0)+Math.cos(t*.29+i)*4);
    c.save();c.fillStyle='rgba(54,44,32,.15)';c.beginPath();c.moveTo(xs[0]+18,yt[0]+48);for(let i=1;i<9;i++)c.lineTo(xs[i]+18,yt[i]+48);for(let i=8;i>=0;i--)c.lineTo(xs[i]+18,yb[i]+48);c.closePath();c.filter='none';c.fill();c.restore();
    const cols=[[P.or,P.or2],[P.bl,P.bl2],[P.ye,P.ye2],[P.or3,P.or2]];
    for(let i=0;i<8;i++){
      const q=[[xs[i],yt[i]],[xs[i+1],yt[i+1]],[xs[i+1],yb[i+1]],[xs[i],yb[i]]],co=cols[i%4];
      poly(c,[q[0],q[1],q[3]],co[0],P.edge,1.35);poly(c,[q[1],q[2],q[3]],co[1],P.edge,1.35);
      line(c,[xs[i],yt[i]],[xs[i],yb[i]],'rgba(255,247,231,.54)',1.5);
      const mx=(xs[i]+xs[i+1])*.5,my=(yt[i]+yt[i+1]+yb[i]+yb[i+1])*.25;
      c.save();c.translate(mx,my);c.rotate(-.025);c.fillStyle=i%4===2?P.ink:'#fff8eb';c.font='500 24px "Bai Jamjuree",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+(i+1),0,0);c.restore();
      poly(c,[[xs[i+1]-7,yt[i+1]],[xs[i+1],yt[i+1]+10],[xs[i+1]+7,yt[i+1]]],'rgba(255,250,238,.66)',null);
    }
  }
  function drawStar(c,x,y,t,sel){
    shadow(c,x+10,y+42,240,95,.18);
    const turn=Math.sin(t*.22)*.012;
    c.save();c.translate(x,y);c.rotate(turn);c.translate(-x,-y);
    for(let ring=0;ring<2;ring++)for(let i=0;i<6;i++){
      const a=-Math.PI/2+i*Math.PI/3, picked=i===sel, pull=picked?36:0,cx=x+Math.cos(a)*pull,cy=y+Math.sin(a)*pull,ang=a+(picked?-.055:0),co=[[P.or,P.or2],[P.bl,P.bl3],[P.ye,P.ye2]][i%3];
      const M=[[[20,0],[110,-58],[150,0]],[[110,-58],[270,0],[150,0]],[[20,0],[150,0],[110,58]],[[150,0],[270,0],[110,58]]];
      for(let k=0;k<4;k++)poly(c,tf(M[k],cx,cy,1,ang),co[k%2],P.edge,1.25);
      c.save();c.translate(cx+Math.cos(ang)*110,cy+Math.sin(ang)*110);c.rotate(ang);c.fillStyle=P.bg;c.font='500 18px "Bai Jamjuree",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+(i+1),0,0);c.restore();
    }
    c.restore();
    const hex=tf(Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return[Math.cos(a)*42,Math.sin(a)*42]}),x,y,1,turn);poly(c,hex,P.ink,P.edge,1.5);shadow(c,x-8,y-10,26,22,.22);
  }
  const scene={
    1(c,w,h,t){paper(c,w,h,.16,.1);sheet(c,930,320,680,-.065,.86,3,false,t);drawCrane(c,816,408,1.32,t,1);},
    2(c,w,h,t){paper(c,w,h,.2,.12);sheet(c,840,322,540,-.115,.96,5,false,t);const ex=Array.from({length:4},(_,i)=>{const a=.25+i*1.1,L=Math.sin(t*.25+i)*6;return{x:840+Math.cos(a)*(260+12*i),y:322+Math.sin(a)*(260+12*i),l:L}});for(const e of ex){c.strokeStyle='rgba(229,83,45,.34)';c.lineWidth=2;c.beginPath();c.moveTo(e.x-5,e.y);c.lineTo(e.x+5,e.y+e.l);c.stroke()}},
    3(c,w,h,t){
      paper(c,w,h,.74,.12);sheet(c,850,330,600,.025,.8,3,false,t);
      if(O.step===0){shadow(c,870,410,240,90,.18);const sq=tf([[-220,-220],[220,-220],[220,220],[-220,220]],870,340,1,-.09+Math.sin(t*.24)*.01);poly(c,[sq[0],sq[1],sq[2]],'#fbf8f2');poly(c,[sq[0],sq[2],sq[3]],'#f0e7d9');poly(c,sq,'rgba(0,0,0,0)',P.edge,1.6);line(c,sq[0],sq[2],P.or,2.4);line(c,sq[1],sq[3],P.bl,2)}
      else if(O.step===1){shadow(c,870,440,260,90,.18);const sq=tf([[-260,-130],[260,-130],[260,130],[-260,130]],870,400,1,-.08+Math.sin(t*.25)*.012);poly(c,[sq[0],sq[1],sq[3]],P.or);poly(c,[sq[1],sq[2],sq[3]],P.or2);poly(c,sq,'rgba(0,0,0,0)',P.edge,1.6);line(c,sq[0],sq[2],P.hi,1.5);line(c,sq[1],sq[3],P.hi,1.3)}
      else if(O.step<4){const fold=O.step===3?.62:0;drawBoat(c,850,360,1.18,t,fold)}
      else{drawCrane(c,850,382,1.02,t,O.step===4?.45:1)}
      shadow(c,850,560,250,36,.07);
    },
    4(c,w,h,t){paper(c,w,h,.62,.12);sheet(c,790,334,680,-.075,.74,3,false,t);drawCrane(c,920,210,.45,t,.8);drawSet(c,FOX,1050,470,.58,.06,t,.8);drawSet(c,FROG,350,485,.57,-.04,t,2.1);drawSet(c,WHALE,704,522,.54,.03,t,3.4)},
    5(c,w,h,t){paper(c,w,h,.3,.1);sheet(c,830,360,550,-.04,.42,3,false,t);drawAccordion(c,w,h,t)},
    6(c,w,h,t){paper(c,w,h,.72,.14);sheet(c,850,342,620,.055,.72,3,false,t);drawStar(c,846,338,t,O.unit)},
    7(c,w,h,t){paper(c,w,h,.22,.12);sheet(c,500,230,470,-.03,.58,3,false,t);drawRoute(c,w,h,t)},
    8(c,w,h,t){paper(c,w,h,.3,.14);const cx=900,cy=345,size=520,rot=-.08+Math.sin(t*.2)*.004;shadow(c,cx+24,cy+42,size*.55,size*.34,.16);const q=tf([[-260,-260],[260,-260],[260,260],[-260,260]],cx,cy,1,rot);const mid=[(q[0][0]+q[2][0])*.5,(q[0][1]+q[2][1])*.5],lifted=rotP(q[1],mid,Math.sin(t*.28)*.035);shadow(c,cx,cy+30,260,90,.11);poly(c,[q[0],lifted,q[2]],'#fcf9f3',P.edge,1.35);poly(c,[q[0],q[2],q[3]],'#efe6d8',P.edge,1.35);line(c,q[0],q[2],P.or,3);line(c,q[0],q[2],P.hi,1.25);line(c,q[0],lifted,P.hi,1);line(c,lifted,q[2],P.hi,1)},
  };
  live.canvas('.og-sheet',function(c,w,h,t){const n=+c.canvas.dataset.scene;c.lineCap='round';c.lineJoin='round';scene[n](c,w,h,t)},{rest:4,fit:true});
  const $=i=>document.getElementById(i),redraw=n=>{const c=document.querySelector('.og-sheet[data-scene="'+n+'"]');if(c&&c.redraw)c.redraw()};
  const STAGES=[
    {n:'กระดาษแผ่นเรียบ',d:'กำหนดขอบเขตงานและสิ่งที่ต้องเก็บไว้'},
    {n:'พับครึ่ง',d:'ตกลงสมมติฐานร่วมกันทั้งทีม'},
    {n:'พับเป็นเรือ',d:'วางโครงสร้างหลักให้รับน้ำหนักได้'},
    {n:'เก็บปีกเรือ',d:'ตัดรายละเอียดที่ไม่ช่วยการเดินทาง'},
    {n:'ยกคอและหาง',d:'กำหนดทิศทางและจุดส่งต่อ'},
    {n:'นกกระเรียนพร้อมบิน',d:'ส่งมอบงานที่ทีมใช้ต่อได้ทันที'}
  ];
  const K=$('ogK');
  live.drag(K,{label:'ขั้นของการพับกระดาษ',min:0,max:5,step:1,value:0,track:$('ogRail'),text:v=>'ขั้นที่ '+(v+1)+' '+STAGES[v].n,input(v,quiet){const i=clamp(Math.round(v),0,5);O.step=i;K.style.setProperty('--p',(i/5*100)+'%');$('ogStep').textContent='0'+(i+1);$('ogName').textContent=STAGES[i].n;$('ogDesc').textContent=STAGES[i].d;if(live.still())redraw(3)}});
  const RISKS=[
    {n:'กระดาษฉีก',d:'ต้องเปลี่ยนชิ้นใหม่ ใช้เวลา 1 วันทำการ'},
    {n:'รอยพับคลาด',d:'แก้ผังพับก่อนประกอบใหม่'},
    {n:'กาวไม่พอ',d:'หยุดประกอบชั่วคราวระหว่างรอวัสดุ'},
    {n:'สีซีด',d:'ยอมรับได้ แต่ต้องบันทึกตัวอย่างไว้'},
    {n:'ส่งช้า',d:'เลื่อนกำหนดประกอบ 2 วันทำการ'},
    {n:'ขนาดเกิน',d:'ตัดขอบและตรวจขนาดอีกครั้ง'}
  ];
  live.pick('#ogUnits',i=>{O.unit=i;$('ogRiskName').textContent=RISKS[i].n;$('ogRiskCopy').textContent=RISKS[i].d;if(live.still())redraw(6)},0);
  live.say('สนามกระดาษพับพร้อมแล้ว');
}
`,
};
