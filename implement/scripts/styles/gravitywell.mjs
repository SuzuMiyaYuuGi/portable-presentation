// Gravity Well: one glowing sheet of spacetime fills every slide and is bent in a different place.
// The sheet is drawn on canvas from real masses; text floats where the sheet is flat. Slide 3 lets the audience squeeze a star.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const id = "gravitywell", S = `[data-style="${id}"]`;
const BG = "#05060f", B = "#7aa2ff", O = "#ff8a3d", INK = "#f2f4ff", MU = "#aab4dd";
const N = 8;
const s = (n, section, body) => slide({ cls: `gw g${n}`, brand: "หอดูดาวตัวอย่าง", section, foot: "บรรยายสาธารณะ · เมื่อมวลบิดเวลา", n, total: N, back: `<canvas class="sheet" data-scene="${n}" aria-hidden="true"></canvas>` }, body, n === 1);

export default {
  id, name: "Gravity Well", category: "science", register: "education", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Megrim&family=Anuphan:wght@300;400;600&display=swap",
  icons: [["planet", "fill"]],
  routing: {
    useWhen: "บรรยายฟิสิกส์ ดาราศาสตร์ งานวิจัยพื้นฐาน และเรื่องที่ต้องให้เห็นแรงที่มองไม่เห็น",
    fonts: "Megrim EN · Anuphan TH",
    grammar: "ผืนกาลอวกาศเรืองแสงเต็มจอ ยุบตัวตามมวลคนละตำแหน่งทุกหน้า ข้อความลอยบนส่วนที่ผืนราบ ผู้ฟังบีบดาวแล้วเห็นผืนยุบและเวลาช้าลงจริงตามสมการ",
    avoid: "ตารางแน่น เอกสารราชการ และภาพถ่ายสินค้า",
  },
  css: shellCss(id, { a1: B, a2: O, a3: "#c9d6ff", bg0: BG, bg1: "#0c1030", ink: INK, muted: MU, line: "rgba(122,162,255,.3)", soft: "#141a44" },
    { display: '"Megrim","Anuphan",sans-serif', stage: 660, sans: '"Anuphan","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:radial-gradient(90% 80% at 50% 18%,#121a4a,${BG} 72%)}
${S} .sheet{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} :is(h1,h2){font-family:"Anuphan",sans-serif;font-weight:300}
${S} h1{font-size:112px;letter-spacing:-.02em}${S} h2{font-size:52px;letter-spacing:-.01em}
${S} .en{display:block;font:400 34px/1.3 "Megrim";letter-spacing:.14em;color:${B}}
${S} p{font-size:19px;color:#c3cbee}
${S} .t p{margin-top:12px}
${S} strong{font-weight:600;color:${INK}}
html${S}${S} .header{left:56px;top:30px;padding:0}
${S} .header .mark{width:28px;height:28px;color:${O}}
${S} .brand-text strong{font:600 14px/1.4 "Anuphan"}${S} .brand-text span{font-size:13px}
html${S}${S} .footer{color:${MU}}
@keyframes gwIn{from{opacity:0;transform:translateY(46px) scale(.96)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:gwIn;animation-duration:1s}
${S} .slide.active [data-words] .w{animation-name:gwIn;animation-duration:1s}
${S} .val{font:300 60px/1.3 "Anuphan";color:${INK};letter-spacing:-.02em}
${S} .val small{font-size:20px;color:${MU};letter-spacing:0;margin-left:6px}
${S} .g1 .t{left:56px;top:120px;width:640px}${S} .g1 .t p{margin-top:16px;width:440px}
${S} .g2 .t{left:56px;top:88px;width:760px}
${S} .m3{width:250px;text-align:center}${S} .m3 b{display:block;font:600 20px/1.5 "Anuphan"}${S} .m3 .val{font-size:40px}
${S} .m3.a{left:70px;top:236px}${S} .m3.b{left:515px;top:236px}${S} .m3.c{left:920px;top:150px;width:310px}
${S} .g3 .t{left:56px;top:88px;width:620px}
${S} .rd{left:56px;top:300px;width:330px;display:grid;gap:14px}
${S} .rd div{border-left:2px solid ${B};padding-left:16px}${S} .rd span{font-size:15px;color:${MU};display:block}${S} .rd .val{font-size:34px}
${S} .rd div:last-child{border-color:${O}}
${S} .say3{right:56px;top:104px;width:330px;text-align:right;font-size:22px!important;line-height:1.55;color:${INK}!important}
${S} .rail3{left:430px;top:606px;width:560px;height:48px}
${S} .rail3::before{content:"";position:absolute;left:0;right:0;top:23px;height:2px;background:linear-gradient(90deg,${B},${O})}
${S} .rail3 i{position:absolute;top:16px;width:2px;height:16px;background:${MU}}
${S} .knob{position:absolute;left:var(--p,0%);top:2px;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:${O};box-shadow:0 0 0 8px rgba(255,138,61,.22);cursor:grab}
${S} :is(.knob,.lv button):focus-visible{outline:3px solid ${INK};outline-offset:4px}
${S} .rl{top:580px;width:120px;font-size:15px!important}${S} .rl.a{left:430px}${S} .rl.b{left:870px;text-align:right}
${S} .g4 .t{right:56px;top:96px;width:470px;text-align:right}
${S} .ray{left:0;top:0;width:1280px;height:660px}
${S} .g4 .n1{left:930px;top:470px;width:300px}
${S} .g5 .t{left:56px;top:92px;width:560px}
${S} .g5 .f{display:flex;gap:44px;right:56px;top:112px}${S} .g5 .f .val{font-size:40px}${S} .g5 .f span{font-size:15px;color:${MU}}
${S} .g6 .t{left:56px;top:92px;width:480px}
${S} .lv{left:690px;top:70px;width:540px;height:560px}
${S} .lv::before{content:"";position:absolute;left:21px;top:0;bottom:40px;width:1px;background:${MU}}
${S} .lv button{position:absolute;left:0;display:grid;grid-template-columns:44px auto;gap:18px;align-items:center;min-height:48px;padding:0;border:0;background:none;color:${INK};font:400 20px/1.4 "Anuphan";text-align:left;cursor:pointer}
${S} .lv button i{width:14px;height:14px;margin-left:15px;border-radius:50%;background:${B};transition:transform .35s}
${S} .lv button[aria-pressed=true]{font-weight:600}${S} .lv button[aria-pressed=true] i{transform:scale(2.6);background:${O}}
${S} .g6 .out{left:56px;top:300px;width:560px}${S} .g6 .out .val{font-size:92px}${S} .g6 .out p{margin-top:8px;font-size:20px}
${S} .g7 .t{left:56px;top:92px;width:520px}
${S} .bn{width:210px;padding:6px 10px;border-radius:8px;background:rgba(5,6,15,.72);font-size:16px!important}${S} .bn b{display:block;font-weight:600;color:${INK};font-size:19px}
${S} .g8 .t{left:240px;top:150px;width:800px;text-align:center}${S} .g8 .t p{margin:18px auto 0;width:560px}
@media(max-width:720px){
  ${S} .sheet{position:relative;width:100%;height:300px;order:0}${S} .slide{padding-top:0!important}
  ${S} h1{font-size:56px}${S} h2{font-size:34px}
  ${S} :is(.t,.say3,.m3){text-align:left!important}${S} :is(.g1 .t p,.g8 .t p){width:auto;margin-left:0}
  ${S} .g3 .rail3{margin:8px 44px 24px;padding:0!important}${S} .rl{padding-top:4px!important;padding-bottom:4px!important}
  ${S} .g4 .ray{display:none}
  ${S} .g5 .f{flex-wrap:wrap;gap:20px}
  ${S} .lv{height:auto!important;display:grid;gap:4px}${S} .lv::before{display:none}${S} .lv button{position:static}
}
`,
  slides: [
    s(1, "ปาฐกถาเปิด", `<div class="t"><span class="en">GRAVITY WELL</span><h1 data-words>เมื่อมวล<br>บิดเวลา</h1><p data-animate>ผืนกาลอวกาศไม่เคยราบ ของหนักทุกชิ้นกดมันลงไป แล้วทุกอย่างรอบข้างก็ไหลตาม</p></div>`),
    s(2, "สามหลุม", `<div class="t"><h2 data-words>หลุมลึกแค่ไหน ดูที่ความเร็วหนี</h2><p data-animate>ความเร็วต่ำสุดที่ต้องใช้เพื่อหลุดออกจากผิวดาว</p></div>
      <div class="m3 a" data-animate><b>โลก</b><span class="val">11.2<small>กม./วินาที</small></span></div>
      <div class="m3 b" data-animate><b>ดวงอาทิตย์</b><span class="val"><span data-count="618">618</span><small>กม./วินาที</small></span></div>
      <div class="m3 c" data-animate><b>ดาวนิวตรอน</b><span class="val"><span data-count="176000">176,000</span><small>กม./วินาที</small></span><p>มากกว่าครึ่งหนึ่งของความเร็วแสง</p></div>`),
    s(3, "ลองบีบดาว", `<div class="t"><h2 data-words>บีบดวงอาทิตย์ดูไหม</h2><p>มวลเท่าเดิม แค่ทำให้เล็กลง ดูว่าผืนรอบตัวจะลึกลงแค่ไหน และเวลาจะช้าลงเท่าไร</p></div>
      <div class="rd"><div><span>รัศมี</span><b class="val" id="gwR"></b></div><div><span>ความเร็วหนี</span><b class="val" id="gwV"></b></div><div><span>หนึ่งวันที่ผิวดาว นานกี่วันของเรา</span><b class="val" id="gwT"></b></div></div>
      <p class="say3" id="gwS"></p><p class="rl a">ขนาดจริง</p><p class="rl b">เล็กเท่าเมือง</p><div class="rail3"><i style="left:39%"></i><i style="left:89%"></i><div class="knob" id="gwK"></div></div>`),
    s(4, "แสงก็เลี้ยว", `<svg class="ray d" viewBox="0 0 1280 660" aria-hidden="true"><g fill="none" stroke="${O}" stroke-width="3" data-draw><path d="M1180 250C860 210 660 250 560 330S260 520 120 560"/><path d="M1180 250C900 330 720 470 580 480S300 540 120 560"/></g><path d="M1180 250L120 40" stroke="${MU}" stroke-dasharray="3 10" fill="none"/><circle cx="1180" cy="250" r="9" fill="${INK}"/><circle cx="120" cy="560" r="16" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="120" cy="560" r="5" fill="${INK}"/></svg>
      <div class="t"><h2 data-words>ดาวดวงเดียว<br>เห็นได้สองดวง</h2></div><p class="n1" data-animate><strong>1.75 พิลิปดา</strong><br>แสงที่เฉียดขอบดวงอาทิตย์เบนไปเท่านี้ วัดได้จริงครั้งแรกตอนสุริยุปราคาปี 1919</p>`),
    s(5, "คลื่นจากการชน", `<div class="t"><h2 data-words>ยิ่งใกล้ ยิ่งหมุนเร็ว<br>แล้วก็เงียบ</h2><p data-animate>ดาวคู่ที่วนเข้าหากันส่งคลื่นถี่ขึ้นเรื่อย ๆ จนรวมเป็นดวงเดียว</p></div>
      <div class="f" data-animate><div><span>ความถี่ตอนเริ่ม</span><div class="val">35<small>Hz</small></div></div><div><span>วินาทีที่ชน</span><div class="val">250<small>Hz</small></div></div></div>`),
    s(6, "ความแน่น", `<div class="t"><h2 data-words>หนึ่งช้อนชา<br>หนักเท่าไร</h2></div><div class="lv" id="gwL"></div><div class="out"><b class="val" id="gwD"></b><p id="gwE"></p></div>`),
    s(7, "ยืมแรงดาว", `<div class="t"><h2 data-words>ตกลงไปในหลุม<br>เพื่อออกมาให้เร็วกว่าเดิม</h2></div>
      <p class="bn" style="left:70px;top:430px" data-animate><b>ออกเดินทาง</b>จุดเครื่องยนต์ครั้งเดียว 14 นาที</p><p class="bn" style="left:420px;top:560px" data-animate><b>ดิ่งเข้าหลุม</b>ดับเครื่อง ปล่อยให้ตก</p><p class="bn" style="left:1010px;top:455px" data-animate><b>จุดต่ำสุด</b>เร่งสั้น ๆ ตรงนี้คุ้มที่สุด</p><p class="bn" style="left:1000px;top:150px" data-animate><b>เหวี่ยงออก</b>เร็วขึ้นโดยแทบไม่ใช้เชื้อเพลิง</p>`),
    s(8, "จบการบรรยาย", `<div class="t"><h1 data-words>เราเองก็กดผืนนี้อยู่</h1><p data-animate>เบามากจนไม่มีเครื่องมือใดวัดได้ แต่ไม่ใช่ศูนย์ ขอบคุณที่มาฟังคืนนี้</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const star={x:.25,z:.5,m:.16,hole:false,k:0};
  /* the sheet: rows go away from the viewer; a mass at (x,z) pulls it down by m/(distance+softness) */
  const dip=(ms,x,z)=>{let d=0;for(const [mx,mz,m,q=.09] of ms)d+=m/(Math.hypot(x-mx,(z-mz)*1.5)+q);return d};
  const at=(w,h,x,z,d,o)=>{const D=1+(1-z)*2.1;return[w*.5+x*w*.62/D,h*(o.hy??.3)+(h*(o.f??.52)+d*h*.2)/D]};
  function sheet(c,w,h,ms,t,o={}){
    const nx=o.nx??64,nz=o.nz??34,rip=(x,z)=>o.wave?o.wave(x,z,t):Math.sin(x*5+t*.8)*Math.cos(z*7-t*.6)*.012;
    const P=[];for(let j=0;j<=nz;j++){const row=[];for(let i=0;i<=nx;i++){const x=(i/nx*2-1)*2.3,z=j/nz*1.12,d=dip(ms,x,z)+rip(x,z);row.push([...at(w,h,x,z,d,o),d])}P.push(row)}
    c.lineJoin='round';
    /* cold blue to hot orange in 9 steps, drawn as light on light */
    const B9=Array.from({length:9},()=>[]),run=(pts,far)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],q=Math.min(8,Math.max(0,Math.round(((a[2]+b[2])/2-.12)*6.2)));B9[q].push(a,b)}};
    P.forEach((r,j)=>run(r,j/nz));for(let i=0;i<=nx;i++)run(P.map(r=>r[i]),.45);
    c.globalCompositeOperation='lighter';B9.forEach((L,q)=>{const k=q/8;c.beginPath();for(let i=0;i<L.length;i+=2){c.moveTo(L[i][0],L[i][1]);c.lineTo(L[i+1][0],L[i+1][1])}const col=[live.mix(74,255,Math.min(1,k*1.5)),live.mix(112,148,k),live.mix(235,62,k)].map(Math.round);c.strokeStyle='rgba('+col+','+(.36+.5*k)+')';c.lineWidth=.9+k*1.1;c.stroke();if(q>2){c.strokeStyle='rgba('+col+','+.09*k+')';c.lineWidth=9;c.stroke()}});c.globalCompositeOperation='source-over';
  }
  const ball=(c,x,y,r,col,glow=col)=>{r=Math.max(.5,r);const g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,glow);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=.55;c.fillStyle=g;c.beginPath();c.arc(x,y,r*4,0,7);c.fill();c.globalAlpha=1;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  const stars=(()=>{const r=live.rand(7);return Array.from({length:110},()=>[r(),r()*.42,r()*1.3+.4,r()*6])})();
  const sky=(c,w,h,t)=>{for(const [x,y,r,p] of stars){c.globalAlpha=.35+.35*Math.sin(t*1.3+p);c.fillStyle='#dfe6ff';c.beginPath();c.arc(x*w,y*h,r,0,7);c.fill()}c.globalAlpha=1};
  /* accretion ring: particles on tilted ellipses, brighter on the side that comes towards us */
  const ring=(()=>{const r=live.rand(3);return Array.from({length:44},(_,i)=>({q:.62+i*.022+r()*.01,dash:[20+r()*160,4+r()*40,60+r()*200,8+r()*60],a:.25+r()*.75}))})();
  function disc(c,x,y,R,t,front){const g=c.createLinearGradient(x-R*1.6,0,x+R*1.6,0);g.addColorStop(0,'#fff3df');g.addColorStop(.3,'#ffb066');g.addColorStop(.75,'#d9501f');g.addColorStop(1,'rgba(150,40,20,.35)');
    c.save();c.translate(x,y);c.rotate(-.1);c.translate(-x,-y);c.globalCompositeOperation='lighter';c.strokeStyle=g;
    for(const {q,dash,a} of ring){c.globalAlpha=a*Math.min(1,(1.62-q)*1.5)*.6;c.lineWidth=R*.024;c.setLineDash(dash.map(v=>v*R/170));c.lineDashOffset=-t*90/Math.pow(q,1.5);c.beginPath();c.ellipse(x,y,R*q*1.25,R*q*.27,0,front?0:Math.PI,front?Math.PI:Math.PI*2);c.stroke()}
    c.restore();c.globalAlpha=1}
  const scenes={
    1(c,w,h,t){const k=Math.max(.02,live.ease(t/2.2)),m=.5*k;sheet(c,w,h,[[.62,.5,m*.62,.1]],t);const [x,y]=at(w,h,.62,.5,m*3.1,{});disc(c,x,y,h*.24*k,t,false);c.fillStyle='#000';c.beginPath();c.arc(x,y,h*.105*k,0,7);c.fill();c.strokeStyle='rgba(255,226,196,.95)';c.lineWidth=2.5;c.stroke();for(const [q,a,l] of [[1.12,.5,5],[1.24,.28,10],[1.42,.13,20]]){c.strokeStyle='rgba(255,150,80,'+a+')';c.lineWidth=l;c.beginPath();c.arc(x,y,h*.105*k*q,Math.PI*1.02,Math.PI*1.98);c.stroke()}disc(c,x,y,h*.24*k,t,true)},
    2(c,w,h,t){const k=live.ease(t/1.8),ms=[[-1.05,.6,.05*k],[.0,.6,.15*k],[1.0,.42,.36*k,.09]];sheet(c,w,h,ms,t);[[9,'#7aa2ff'],[17,'#ffd9a8'],[7,'#ffffff']].forEach(([r,col],i)=>{const [mx,mz]=ms[i],p=at(w,h,mx,mz,i===2?dip(ms,mx,mz)*.8:dip(ms,mx,mz)*.45,{});ball(c,p[0],p[1],r*w/1280+2,col)})},
    3(c,w,h,t,p,dt){if(p.on){star.x+=(live.mix(-.9,1.5,p.x/w)-star.x)*Math.min(1,(dt||.2)*5);star.z+=(live.mix(.25,.9,p.y/h)-star.z)*Math.min(1,(dt||.2)*5)}
      const m=.05+star.k*star.k*.2,q=.2-.11*star.k;sheet(c,w,h,[[star.x,star.z,m,q]],t);let [x,y]=at(w,h,star.x,star.z,m/q*(star.hole?.9:.7),{});y=Math.min(y,h*.8);
      if(star.hole){disc(c,x,y,h*.15,t,false);c.fillStyle='#000';c.beginPath();c.arc(x,y,h*.062,0,7);c.fill();c.strokeStyle='#ffe2c4';c.lineWidth=2;c.stroke();disc(c,x,y,h*.15,t,true)}else ball(c,x,y,live.mix(h*.1,4,Math.sqrt(star.k)),star.k>.6?'#ffffff':'#ffc98f',star.k>.6?'#7aa2ff':'#ff8a3d')},
    4(c,w,h,t){sheet(c,w,h,[[-.12,.72,.3,.1]],t);const p=at(w,h,-.12,.72,1.4,{});ball(c,p[0],p[1],h*.055,'#ffd9a8','#ff8a3d')},
    5(c,w,h,t){const T=t%7,u=Math.min(1,T/5.2),r=.34*Math.pow(1-u*.985,.42),ph=10*(1-Math.pow(1-u*.985,.5))*3,done=u>=1;
      const a=[[.3+Math.cos(ph)*r,.62+Math.sin(ph)*r*.5],[.3-Math.cos(ph)*r,.62-Math.sin(ph)*r*.5]];
      sheet(c,w,h,done?[[.3,.62,.4,.09]]:a.map(p=>[...p,.18,.09]),t,{wave:(x,z)=>{const d=Math.hypot(x-.3,(z-.62)*1.5);return Math.sin(d*(9+u*14)-ph*2)*.05*Math.min(1,d*1.5)*(done?Math.max(0,1-(T-5.2)*.8):.4+u)}});
      for(const p of done?[[.3,.62]]:a){const q=at(w,h,p[0],p[1],1.5,{});ball(c,q[0],q[1],done?h*.03:h*.02,'#fff','#7aa2ff')}
      c.beginPath();for(let i=0;i<=600;i++){const v=i/600,f=1-Math.pow(1-v*.985,.5),y=h*.86-Math.sin(f*60)*h*.05*(.25+v*1.1)*(v>.96?(1-v)*25:1);if(v>u)break;i?c.lineTo(w*.05+v*w*.9,y):c.moveTo(w*.05,y)}c.strokeStyle='#ff8a3d';c.lineWidth=2.4;c.stroke()},
    6(c,w,h,t){const k=scenes.d??.2;scenes.e=(scenes.e??k)+(k-(scenes.e??k))*.08;if(live.still())scenes.e=k;sheet(c,w,h,[[-.35,.62,.03+scenes.e*.42,.09]],t)},
    7(c,w,h,t){const ms=[[.42,.7,.34,.09]];sheet(c,w,h,ms,t);const f=v=>{const a=live.mix(3.5,-.95,v),r=.42+Math.pow(Math.abs(v-.58)*2,2)*1.05;return[.42+Math.cos(a)*r,.7-Math.sin(a)*r*.36]};
      c.setLineDash([2,9]);c.lineCap='round';c.beginPath();for(let i=0;i<=90;i++){const [x,z]=f(i/90),p=at(w,h,x,z,dip(ms,x,z)-.12,{});i?c.lineTo(...p):c.moveTo(...p)}c.strokeStyle='#ff8a3d';c.lineWidth=3;c.stroke();c.setLineDash([]);
      const v=live.still()?.6:Math.pow((t%8)/8,.8),q=f(v),p=at(w,h,q[0],q[1],dip(ms,q[0],q[1])-.12,{});ball(c,p[0],p[1],7,'#fff','#ff8a3d')},
    8(c,w,h,t){sheet(c,w,h,[[0,.72,.012,.09]],t*.6);const p=at(w,h,0,.72,.1,{});ball(c,p[0],p[1],4,'#ff8a3d')},
  };
  live.canvas('.sheet',function(c,w,h,t,p,dt){const n=c.canvas.dataset.scene;sky(c,w,h,t);scenes[n](c,w,h,t,p,dt)},{rest:4});
  const $=i=>document.getElementById(i),sheetOf=n=>document.querySelector('.sheet[data-scene="'+n+'"]'),num=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
  const K=$('gwK');
  live.drag(K,{label:'ขนาดของดาว',min:0,max:100,step:1,value:0,text:v=>{const r=696000*Math.pow(2.9/696000,v/100);return 'รัศมี '+num(r)+' กิโลเมตร'},input(v,quiet){
    const r=696000*Math.pow(2.9/696000,v/100),rs=2.953,hole=r<=rs;star.k=v/100;star.hole=hole;K.style.setProperty('--p',v+'%');
    $('gwR').textContent=num(r,r<100?1:0)+' กม.';$('gwV').textContent=hole?'เกินแสง':num(299792*Math.sqrt(rs/r))+' กม./วิ';
    const g=hole?0:1/Math.sqrt(1-rs/r);$('gwT').textContent=hole?'ไม่สิ้นสุด':g<1.001?'1.00000'+(g-1<1e-5?Math.round((g-1)*1e6):'')+' วัน':num(g,3)+' วัน';
    $('gwS').textContent=hole?'แม้แต่แสงก็ออกไม่ได้ นี่คือหลุมดำ':r<20?'หนึ่งดวงอาทิตย์ในขนาดเท่าเมือง นี่คือดาวนิวตรอน':r<9000?'ขนาดพอ ๆ กับโลก นี่คือดาวแคระขาว':r<300000?'แน่นขึ้นเรื่อย ๆ แต่เวลายังแทบไม่ต่าง':'ดวงอาทิตย์อย่างที่เป็นวันนี้';
    if(!quiet&&live.still())sheetOf(3).redraw()}});
  const L=[['น้ำ','5 กรัม','เริ่มจากของที่เราคุ้นมือ',.04,0],['ตะกั่ว','57 กรัม','หนักกว่าน้ำสิบเอ็ดเท่า',.12,90],['ใจกลางดวงอาทิตย์','750 กรัม','แก๊สที่ถูกบีบจนแน่นกว่าทองคำ',.28,190],['ดาวแคระขาว','5 ตัน','ช้อนเดียวหนักเท่าช้างหนึ่งเชือก',.55,320],['ดาวนิวตรอน','2,000 ล้านตัน','ช้อนเดียวหนักเท่าภูเขาทั้งลูก',1,480]];
  $('gwL').innerHTML=L.map(l=>'<button style="top:'+l[4]+'px"><i></i><span>'+l[0]+'</span></button>').join('');
  live.pick('#gwL',i=>{$('gwD').textContent=L[i][1];$('gwE').textContent=L[i][2];scenes.d=L[i][3];if(live.still())sheetOf(6).redraw?.()},0);
}
`,
};
