// Op Art: black-and-white optical fields fill every slide, one flat window holds the words,
// one red element per slide. Six canvases move very slowly; two are playable.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "opart", S = `[data-style="${id}"]`;
const BG = "#ffffff", INK = "#0a0a0a", RED = "#ff2e4d";
const N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "");
const brand = "ห้องทดลองสายตา";
const foot = "โครงการตัวอย่างสำหรับสาธิต · ข้อมูลทั้งหมดเป็นข้อมูลสมมติ";
const s = (n, section, body) => slide({
  cls: `op op-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="op-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id,
  name: "Op Art",
  category: "creative",
  register: "community",
  transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Mitr:wght@400;500;600;700&display=swap",
  icons: [["eye", "fill"]],
  routing: {
    useWhen: "กิจกรรมชุมชนที่ชวนคนมองเห็นต่าง พิพิธภัณฑ์สายตา เวิร์กช็อปศิลปะ และงานที่ต้องอธิบายการรับรู้ด้วยภาพ",
    fonts: "Syncopate EN · Mitr TH",
    grammar: "พื้นขาวดำจัดเต็มด้วยลวดลายออปอาร์ต หน้าต่างข้อความแบนสีขาวหรือดำหนึ่งบาน และสีแดงเพียงชิ้นเดียวต่อหน้า ผู้ชมเลื่อนตารางวงซ้อนจนแถบมัวเร่เปลี่ยน แล้วซ่อนหรือเผยตัวเลขในเส้น",
    avoid: "เนื้อหาการเงิน เอกสารราชการ และภาพเหมือนสมจริง"
  },
  css: tightCss(shellCss(id, {
    a1: INK, a2: RED, a3: "#555555", bg0: BG, bg1: "#f4f4f4", ink: INK, muted: "#333333",
    line: "rgba(10,10,10,.28)", soft: "#e8e8e8"
  }, {
    display: '"Syncopate","Mitr",sans-serif',
    sans: '"Mitr","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${BG};color:${INK};overflow:hidden}
${S} .op-sheet{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
html${S}${S} .header{left:46px;top:24px;z-index:5;padding:5px 13px;border:2px solid ${INK};background:${BG};color:${INK};gap:10px}
${S} .header .mark{width:26px;height:26px;color:${INK}}
${S} .brand-text strong{font:700 14px/1.35 "Syncopate","Mitr",sans-serif;color:${INK}}
${S} .brand-text span{font:500 14px/1.35 "Mitr",sans-serif;color:#2a2a2a}
html${S}${S} .footer{left:46px;right:46px;bottom:0;height:60px;padding:0 12px;background:${BG};color:${INK};border-top:2px solid ${INK};font:500 14px/1.4 "Mitr",sans-serif;z-index:5}
html${S}${S} .footer span:last-child{font-family:"Syncopate","Mitr",sans-serif;letter-spacing:.05em}
${S} .content{z-index:2}
html${S}${S} h1{font-family:"Syncopate","Mitr",sans-serif;font-weight:700;line-height:1.34;letter-spacing:-.03em;color:${INK}}
html${S}${S} h2{font-family:"Mitr",sans-serif;font-weight:700;line-height:1.34;letter-spacing:-.015em;color:inherit}
html${S}${S} p{font-size:19px;line-height:1.55;color:#222222}
${S} .op-k{display:block;font:700 14px/1.5 "Syncopate","Mitr",sans-serif;letter-spacing:.1em;color:${INK}}
${S} .op-win{background:${BG};color:${INK};border:4px solid ${INK};padding:18px 20px;box-sizing:border-box}
${S} .op-win.dark{background:${INK};color:${BG};border-color:${INK}}
${S} .op-win.dark p{color:#ededed}
${S} .op-win.dark .op-k{color:${BG}}
${S} .op-win p{margin-top:10px}
@keyframes opPop{from{opacity:0;transform:translateY(18px) skewY(1.2deg)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:opPop .8s cubic-bezier(.2,.8,.2,1) both}
${S} .slide.active [data-words] .w{animation:opPop .8s cubic-bezier(.2,.8,.2,1) both}

/* 1 cover: bulging sphere of checks over a rotating sunburst */
${S} .op-1 .op-win{left:44px;top:246px;width:540px;height:388px;padding:20px 20px}
html${S}${S} .op-1 h1{margin-top:8px;font-size:88px}
${S} .op-1 p{margin-top:12px}

/* 2 converging stripes with a calm figure in the gap */
${S} .op-2 .op-win{left:48px;top:338px;width:404px;height:268px}
html${S}${S} .op-2 h2{margin-top:8px;font-size:46px}

/* 3 moire rings and the phase bench */
${S} .op-3 .op-win{left:48px;top:222px;width:404px;height:364px}
html${S}${S} .op-3 h2{margin-top:8px;font-size:46px}
${S} .op-read{display:flex;gap:30px;margin-top:12px;align-items:flex-end}
${S} .op-read span{display:block;font:500 15px/1.4 "Mitr",sans-serif;color:${BG}}
${S} .op-read b{display:block;font:700 56px/1.18 "Syncopate","Mitr",sans-serif;letter-spacing:-.04em;color:${BG};font-variant-numeric:tabular-nums}
${S} .op-bench{position:absolute;left:472px;top:516px;width:772px;height:104px;background:${BG};border:3px solid ${INK};box-sizing:border-box;z-index:3;padding:8px 16px}
${S} .op-rl{position:absolute;top:9px;margin:0;font:500 15px/1.4 "Mitr",sans-serif;color:#222222}
${S} .op-rl.a{left:16px}
${S} .op-rl.b{right:16px}
${S} .op-track{position:absolute;left:16px;right:16px;top:44px;height:46px}
${S} .op-track::before{content:"";position:absolute;left:0;right:0;top:21px;height:4px;background:${INK}}
${S} .op-track i{position:absolute;top:16px;width:2px;height:14px;margin-left:-1px;background:${INK}}
${S} .op-knob{position:absolute;left:var(--p,50%);top:0;width:46px;height:46px;margin-left:-23px;border:3px solid ${BG};border-radius:50%;background:${RED};box-shadow:0 0 0 3px ${INK};cursor:grab;z-index:2;box-sizing:border-box}
${S} .op-knob:focus-visible{outline:4px solid ${INK};outline-offset:4px}

/* 4 Muller-Lyer: two 900px lines, opposite fins, two equal budgets */
html${S}${S} .op-4 .op-win{left:48px;top:68px;width:400px;height:264px}
html${S}${S} .op-4 h2{margin-top:8px;font-size:46px}
${S} .op-4 .op-win p{margin-top:10px;font-size:18px;line-height:1.5}
${S} .op-tag{position:absolute;width:286px;background:${BG};padding:6px 12px;z-index:3;box-sizing:border-box}
${S} .op-tag span{display:block;font:500 15px/1.44 "Mitr",sans-serif;color:#222222}
${S} .op-tag b{display:block;margin-top:10px;font:700 56px/1.25 "Mitr",sans-serif;color:${INK};white-space:nowrap}
${S} .op-tag.a{left:470px;top:254px}
${S} .op-tag.b{left:470px;top:422px}

/* 5 six rotating-looking discs */
${S} .op-5 .op-win{left:48px;top:236px;width:336px;height:326px}
html${S}${S} .op-5 h2{margin-top:8px;font-size:46px}
${S} .op-5 .op-win p{margin-top:8px;font-size:18px}
${S} .op-bias{margin-top:10px;font:600 18px/1.45 "Mitr",sans-serif;color:${INK}}

/* 6 hidden number in the stripe phase */
${S} .op-6 .op-win{left:48px;top:72px;width:392px;height:266px}
html${S}${S} .op-6 h2{margin-top:8px;font-size:46px}
${S} .op-reveal{position:absolute;left:48px;top:354px;width:264px;min-height:58px;border:4px solid ${INK};background:${RED};color:${INK};font:600 21px/1.25 "Mitr",sans-serif;cursor:pointer;padding:8px 14px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;z-index:3;touch-action:manipulation}
${S} .op-reveal:focus-visible{outline:4px solid ${INK};outline-offset:4px;box-shadow:0 0 0 8px ${BG}}
${S} .op-secret{position:absolute;left:48px;top:428px;width:392px;min-height:60px;margin:0;padding:10px 14px;background:${BG};border:3px solid ${INK};font:700 24px/1.4 "Mitr",sans-serif;color:${INK}!important;box-sizing:border-box;z-index:3}

/* 7 impossible staircase of the four-step loop */
html${S}${S} .op-7 .op-win{left:48px;top:298px;width:352px;height:332px}
html${S}${S} .op-7 h2{margin-top:8px;font-size:46px}
${S} .op-steps{display:block;margin-top:8px;font:600 17px/1.45 "Mitr",sans-serif;color:${INK}}

/* 8 close: white field, one red dot */
${S} .op-close{left:84px;top:118px;width:1000px}
html${S}${S} .op-close h1{margin-top:12px;font-size:92px}

@media(max-width:720px){
  ${S} .op-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:-1}
  html${S}${S} .header{order:-2}
  html${S}${S} h1{font-size:50px!important;letter-spacing:-.02em}
  html${S}${S} h2{font-size:32px!important}
  ${S} .op-win{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;margin:12px 16px 18px!important;padding:14px 16px!important;border-width:3px!important}
  ${S} .op-win p{font-size:17px!important;line-height:1.55}
  ${S} .op-read b{font-size:46px}
  ${S} .op-read span{font-size:14px}
  ${S} .op-bench{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;margin:12px 16px 20px!important;padding:10px 14px 14px!important;display:grid!important;grid-template-columns:1fr auto;gap:8px 10px;z-index:2}
  ${S} .op-rl{position:static!important;font-size:14px}
  ${S} .op-rl.b{text-align:right}
  ${S} .op-track{position:relative!important;inset:auto!important;grid-column:1/-1;width:100%!important;height:46px}
  ${S} .op-tag{position:relative!important;inset:auto!important;width:auto!important;margin:10px 16px 0!important;padding:8px 12px!important}
  ${S} .op-tag b{font-size:44px}
  ${S} .op-reveal{position:relative!important;inset:auto!important;width:auto!important;margin:12px 16px 0!important;min-height:54px!important}
  ${S} .op-secret{position:relative!important;inset:auto!important;width:auto!important;margin:10px 16px 18px!important;font-size:22px!important}
  ${S} .op-close{position:relative!important;inset:auto!important;width:auto!important;padding:8px 20px 0!important;margin:0!important}
  ${S} .op-close h1{font-size:44px!important}
}
`),
  slides: [
    s(1, "การรับรู้", `
      <div class="op-win">
        <span class="op-k">OPTICAL FIELD · 01</span>
        <h1 data-words>เห็นต่างกัน<br>ไม่ใช่เรื่องผิด</h1>
        <p data-animate>ห้องทดลองสายตาชวนชุมชนลองมองเส้นเดียวกัน แล้วเล่าตาแต่ละคนพาไปถึงไหน</p>
      </div>`),
    s(2, "เส้นนำสายตา", `
      <div class="op-win dark">
        <span class="op-k">PERSPECTIVE · 02</span>
        <h2 data-words>จุดเดียวรวมเส้น<br>ขนาดจึงดูเปลี่ยน</h2>
        <p data-animate>สองข้างของช่องว่างดูแคบลง ทั้งที่ความกว้างจริงเท่าเดิม</p>
      </div>`),
    s(3, "วงซ้อนมัวเร่", `
      <div class="op-win dark">
        <span class="op-k">MOIRÉ · 03</span>
        <h2 data-words>ซ้อนวงสองชุด<br>เห็นช่องว่าง</h2>
        <p data-animate>เยื้องชุดละ 6 พิกเซล แถบมัวเร่เพิ่มขึ้นหนึ่งแถบทุกครั้ง</p>
        <div class="op-read"><div><b class="op-num" id="opGap">18</b><span>พิกเซล</span></div><div><b class="op-num" id="opFringe">3</b><span>แถบมัวเร่</span></div></div>
      </div>
      <div class="op-bench">
        <p class="op-rl a">ช่องเยื้อง</p><p class="op-rl b">0 – 36 หน่วย</p>
        <div class="op-track">
          <i style="left:0%"></i><i style="left:16.667%"></i><i style="left:33.333%"></i><i style="left:50%"></i><i style="left:66.667%"></i><i style="left:83.333%"></i><i style="left:100%"></i>
          <div class="op-knob" id="opKnob"></div>
        </div>
      </div>`),
    s(4, "งบเวลาเท่ากัน", `
      <div class="op-win">
        <span class="op-k">MÜLLER-LYER · 04</span>
        <h2 data-words>สองเส้นเท่ากัน<br>ทำไมดูไม่เท่า</h2>
        <p data-animate>งบ 120 ชั่วโมง แบ่งเป็นภาคสนาม 60 และเวิร์กช็อป 60 ชั่วโมงเท่ากัน</p>
      </div>
      <div class="op-tag a" data-animate><span>งานภาคสนาม</span><b>60 ชั่วโมง</b></div>
      <div class="op-tag b" data-animate><span>เวิร์กช็อป</span><b>60 ชั่วโมง</b></div>`),
    s(5, "อคติการมอง", `
      <div class="op-win">
        <span class="op-k">SIX DISCS · 05</span>
        <h2 data-words>หกวงหมุน<br>เส้นเดิมไม่ขยับ</h2>
        <p data-animate>วงแต่ละวงชวนตาไปหาเส้นอ้างอิงคนละแบบ</p>
        <div class="op-bias" data-animate>ยืนยัน · ยึดติด · เรียงลำดับ<br>กรอบเดิม · ตามกลุ่ม · เห็นพ้อง</div>
      </div>`),
    s(6, "เลขในเส้น", `
      <div class="op-win">
        <span class="op-k">PHASE SHIFT · 06</span>
        <h2 data-words>เส้นตรงซ่อนเลข<br>ไว้หนึ่งตัว</h2>
        <p data-animate>เมื่อทุกเส้นขยับพร้อมกัน ตัวเลขจะโผล่จากความต่างเพียงเล็กน้อย</p>
      </div>
      <button class="op-reveal" id="opReveal" type="button" aria-pressed="false">เผยเลขที่ซ่อน</button>
      <p class="op-secret" id="opSecret">ยังไม่เผยตัวเลข</p>`),
    s(7, "ขั้นตอนร่วม", `
      <div class="op-win">
        <span class="op-k">PROCESS LOOP · 07</span>
        <h2 data-words>สี่ขั้นที่วนกลับ<br>ไปยังจุดเริ่มต้น</h2>
        <p data-animate>ทุกขั้นสูงขึ้น แต่ปลายทางกลับเชื่อมกับจุดเดิมอย่างแนบเนียน</p>
        <span class="op-steps">ฟังข้อเสนอ → ร่างทางเลือก<br>ทดลองจริง → ปรับตามผล</span>
      </div>`),
    s(8, "ปิด", `
      <div class="op-close">
        <span class="op-k" data-animate>อีกมุมหนึ่งของการมอง</span>
        <h1 data-words>เมื่อมองต่างกัน<br>ชุมชนจึงเห็นมากกว่าเดิม</h1>
      </div>`),
  ].join(""),
  script: tightJs(liveJs + String.raw`
{
  const INK="#0a0a0a", WHT="#ffffff", RED="#ff2e4d", TAU=6.283185307179586;
  const state={gap:18,reveal:false};
  function circle(c,x,y,r,fill,stroke,lw){
    if(!(r>0))return;
    c.beginPath();c.arc(x,y,r,0,TAU);
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.stroke();}
  }
  function poly(c,pts,fill,stroke,lw){
    if(!pts.length)return;
    c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
    c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.stroke();}
  }
  function path2d(pts){
    const p=new Path2D();p.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)p.lineTo(pts[i][0],pts[i][1]);
    p.closePath();return p;
  }
  function diamond(c,x,y,w,h,fill,stroke,lw){
    poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],fill,stroke,lw);
  }
  function lg(c,x0,y0,x1,y1,stops){
    const g=c.createLinearGradient(x0,y0,x1,y1);
    for(const s of stops)g.addColorStop(s[0],s[1]);
    return g;
  }

  /* ---------- 1 · bulging sphere of checks over a rotating field ---------- */
  function scene1(c,t){
    const cx=922, cy=332, R=326;
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const NW=44, a0=t*0.018;
    c.fillStyle=INK;
    for(let i=0;i<NW;i+=2){
      const s0=a0+i*TAU/NW, s1=s0+TAU/NW;
      c.beginPath(); c.moveTo(cx,cy);
      c.lineTo(cx+Math.cos(s0)*1900, cy+Math.sin(s0)*1900);
      c.lineTo(cx+Math.cos(s1)*1900, cy+Math.sin(s1)*1900);
      c.closePath(); c.fill();
    }
    for(let i=0;i<4;i++){
      const rr=R+30+i*32;
      c.save(); c.translate(cx,cy); c.rotate((i%2?-1:1)*t*0.022*(i+1));
      c.strokeStyle=i%2?"#d4d4d4":"#ededed";
      c.lineWidth=4; c.setLineDash(i%2?[6,16]:[26,22]); c.lineDashOffset=i*13;
      c.beginPath(); c.arc(0,0,rr,0,TAU); c.stroke(); c.restore();
    }
    c.setLineDash([]);
    for(let i=0;i<36;i++){
      const a=-t*0.03+i*TAU/36, r0=R+40, r1=R+40+(i%3?8:15);
      c.strokeStyle=(i%3)?INK:"#bdbdbd"; c.lineWidth=i%3?2.6:3.6;
      c.beginPath(); c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0); c.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1); c.stroke();
    }
    for(let i=0;i<18;i++){
      const a=-t*0.05+i*TAU/18;
      const bx=cx+Math.cos(a)*(R+78), by=cy+Math.sin(a)*(R+78);
      if(i%2===0) circle(c,bx,by,6,INK);
      else circle(c,bx,by,7,WHT,INK,3);
    }
    c.save(); c.fillStyle="rgba(10,10,10,.16)";
    c.beginPath(); c.ellipse(cx+10,cy+R+22,R*0.66,18,0,0,TAU); c.fill(); c.restore();
    circle(c,cx,cy,R+17,WHT);
    circle(c,cx,cy,R+9,INK);
    circle(c,cx,cy,R,WHT);
    c.save(); c.beginPath(); c.arc(cx,cy,R,0,TAU); c.clip();
    const LAT=11, LON=18, ph=t*0.036, ct=Math.cos(0.3), st=Math.sin(0.3);
    for(let i=0;i<LAT;i++){
      const la0=-Math.PI/2+i*Math.PI/LAT, la1=la0+Math.PI/LAT;
      for(let j=0;j<LON;j++){
        if((i+j)%2)continue;
        const lo0=j*TAU/LON+ph, lo1=lo0+TAU/LON;
        const cs=[[la0,lo0],[la1,lo0],[la1,lo1],[la0,lo1]];
        const pts=[]; let vis=true;
        for(let k=0;k<4;k++){
          const la=cs[k][0], lo=cs[k][1];
          const x0=Math.cos(la)*Math.sin(lo), y0=Math.sin(la), z0=Math.cos(la)*Math.cos(lo);
          const y1=y0*ct-z0*st, z1=y0*st+z0*ct;
          if(z1<0.08)vis=false;
          pts.push([cx+x0*R, cy-y1*R]);
        }
        if(!vis)continue;
        c.fillStyle=INK; c.beginPath();
        c.moveTo(pts[0][0],pts[0][1]); c.lineTo(pts[1][0],pts[1][1]);
        c.lineTo(pts[2][0],pts[2][1]); c.lineTo(pts[3][0],pts[3][1]);
        c.closePath(); c.fill();
      }
    }
    let g=c.createRadialGradient(cx-R*0.38,cy-R*0.42,R*0.08,cx,cy,R*1.06);
    g.addColorStop(0,"rgba(255,255,255,.62)");
    g.addColorStop(0.36,"rgba(255,255,255,.10)");
    g.addColorStop(0.68,"rgba(10,10,10,.10)");
    g.addColorStop(1,"rgba(10,10,10,.48)");
    c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill();
    c.strokeStyle="rgba(255,255,255,.16)"; c.lineWidth=2;
    for(let k=1;k<5;k++){c.beginPath(); c.ellipse(cx,cy,R*(k*0.19),R,0,0,TAU); c.stroke();}
    c.strokeStyle="rgba(255,255,255,.9)"; c.lineWidth=13; c.lineCap="round";
    c.beginPath(); c.arc(cx,cy,R-30,Math.PI*1.07,Math.PI*1.44); c.stroke();
    c.restore();
    circle(c,cx,cy,R+9,null,INK,8);
    circle(c,cx,cy,R+1,null,WHT,5);
    circle(c,cx,cy,24,RED,WHT,5);
    circle(c,cx-8,cy-8,6,"rgba(255,255,255,.65)");
  }

  /* ---------- 2 · calm standing silhouette in the converging stripe gap ---------- */
  function person(c,cx,top,s){
    c.save(); c.translate(cx,top); c.scale(s,s); c.fillStyle=INK;
    c.beginPath(); c.ellipse(0,52,40,52,0,0,TAU); c.fill();
    c.beginPath(); c.moveTo(-17,92); c.lineTo(-20,116); c.lineTo(20,116); c.lineTo(17,92); c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(-20,110);
    c.bezierCurveTo(-58,112,-90,128,-98,170);
    c.bezierCurveTo(-94,216,-84,264,-72,314);
    c.bezierCurveTo(-78,360,-82,402,-76,452);
    c.lineTo(76,452);
    c.bezierCurveTo(82,402,78,360,72,314);
    c.bezierCurveTo(84,264,94,216,98,170);
    c.bezierCurveTo(90,128,58,112,20,110);
    c.closePath(); c.fill();
    const arm=()=>{
      c.beginPath(); c.moveTo(-84,134);
      c.bezierCurveTo(-110,178,-114,250,-108,330);
      c.bezierCurveTo(-105,366,-98,388,-84,394);
      c.bezierCurveTo(-71,399,-60,383,-62,358);
      c.bezierCurveTo(-66,310,-70,246,-72,196);
      c.closePath(); c.fill();
    };
    arm(); c.save(); c.scale(-1,1); arm(); c.restore();
    const leg=()=>{
      c.beginPath(); c.moveTo(-70,438);
      c.bezierCurveTo(-84,482,-78,540,-66,584);
      c.lineTo(-62,606);
      c.bezierCurveTo(-62,614,-92,616,-96,622);
      c.lineTo(-98,630); c.lineTo(-28,630);
      c.bezierCurveTo(-22,614,-26,592,-28,562);
      c.bezierCurveTo(-30,520,-22,482,-6,462);
      c.lineTo(0,462); c.lineTo(0,438); c.closePath(); c.fill();
    };
    leg(); c.save(); c.scale(-1,1); leg(); c.restore();
    c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=5; c.lineCap="round";
    c.beginPath(); c.arc(0,52,53,-2.55,-1.86); c.stroke();
    c.beginPath(); c.moveTo(-86,150); c.bezierCurveTo(-96,196,-97,258,-94,320); c.stroke();
    c.restore();
  }
  function scene2(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const gapL=520, gapR=920, pwr=1.8+0.07*Math.sin(t*0.3);
    for(let i=0;i<13;i++){
      const u0=i/13, u1=(i+0.5)/13;
      const xa=gapL*(1-Math.pow(1-u0,pwr)), xb=gapL*(1-Math.pow(1-u1,pwr));
      c.fillStyle=INK; c.fillRect(xa,0,Math.max(2,xb-xa),660);
      const ra=1280-(1280-gapR)*(1-Math.pow(1-u0,pwr));
      const rb=1280-(1280-gapR)*(1-Math.pow(1-u1,pwr));
      c.fillRect(rb,0,Math.max(2,ra-rb),660);
    }
    c.save(); c.strokeStyle="rgba(255,255,255,.55)"; c.lineWidth=3;
    for(const yy of [70,150,230,310,390,470,550,630]){
      c.beginPath(); c.moveTo(0,yy); c.lineTo(gapL-4,330+(yy-330)*((gapL-4)/720)); c.stroke();
      c.beginPath(); c.moveTo(1280,yy); c.lineTo(gapR+4,330+(yy-330)*((1280-gapR-4)/560)); c.stroke();
    }
    c.restore();
    c.fillStyle=INK;
    for(let k=0;k<8;k++){const yy=76+k*72; c.fillRect(526,yy,5,14); c.fillRect(909,yy,5,14);}
    c.save(); c.fillStyle="rgba(10,10,10,.16)";
    c.beginPath(); c.ellipse(720,612,112,14,0,0,TAU); c.fill(); c.restore();
    c.fillStyle=INK; c.fillRect(548,614,344,4);
    for(let k=0;k<8;k++)c.fillRect(564+k*44,618,3,10);
    circle(c,720,300,118,RED);
    c.save(); c.globalAlpha=0.35; c.strokeStyle=WHT; c.lineWidth=8;
    c.beginPath(); c.arc(720,300,102,Math.PI*1.06,Math.PI*1.42); c.stroke(); c.restore();
    person(c,720,108,0.796);
  }

  /* ---------- 3 · moire: two ring grids, fringes = offset / spacing ---------- */
  function scene3(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const g=state.gap, x1=822, y1=316, x2=x1+g*0.970, y2=y1+g*0.242;
    const bx=Math.sin(t*0.24)*2.2, by=Math.cos(t*0.19)*1.8;
    const sp=6, R=548;
    let gl=c.createRadialGradient(x1-190,y1-220,10,x1-190,y1-220,330);
    gl.addColorStop(0,"rgba(255,255,255,.5)"); gl.addColorStop(1,"rgba(255,255,255,0)");
    c.fillStyle=gl; c.beginPath(); c.arc(x1,y1,R+8,0,TAU); c.fill();
    c.strokeStyle=INK;
    c.lineWidth=2.6;
    for(let r=sp;r<=R;r+=sp){c.beginPath(); c.arc(x1+bx,y1+by,r,0,TAU); c.stroke();}
    c.lineWidth=1.7;
    for(let r=sp;r<=R;r+=sp){c.beginPath(); c.arc(x2-bx,y2-by,r,0,TAU); c.stroke();}
    circle(c,x1,y1,R+9,null,INK,5);
    circle(c,x2,y2,R+9,null,INK,2.5);
    c.strokeStyle="rgba(10,10,10,.28)"; c.lineWidth=10;
    c.beginPath(); c.arc(x1,y1,R+15,Math.PI*0.12,Math.PI*0.72); c.stroke();
    c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=4;
    c.beginPath(); c.arc(x1,y1,R+2,Math.PI*1.05,Math.PI*1.45); c.stroke();
    c.strokeStyle=INK; c.lineWidth=2.6;
    for(let k=0;k<24;k++){
      const a=k*TAU/24, r0=R+16, r1=R+16+(k%2?9:18);
      c.beginPath(); c.moveTo(x1+Math.cos(a)*r0,y1+Math.sin(a)*r0); c.lineTo(x1+Math.cos(a)*r1,y1+Math.sin(a)*r1); c.stroke();
    }
    c.strokeStyle=INK; c.lineWidth=3;
    for(const q of [[x1+bx,y1+by],[x2-bx,y2-by]]){
      c.beginPath(); c.moveTo(q[0]-16,q[1]); c.lineTo(q[0]+16,q[1]);
      c.moveTo(q[0],q[1]-16); c.lineTo(q[0],q[1]+16); c.stroke();
    }
    const N=Math.round(g/6);
    if(N>0){
      const L=Math.hypot(g*0.970,g*0.242), ux=(g*0.970)/L, uy=(g*0.242)/L;
      for(let k=1;k<=N;k++){
        const px=x1+ux*k*6, py=y1+uy*k*6;
        c.strokeStyle=WHT; c.lineWidth=8;
        c.beginPath(); c.moveTo(px+uy*15,py-ux*15); c.lineTo(px-uy*15,py+ux*15); c.stroke();
        c.strokeStyle=INK; c.lineWidth=3.5;
        c.beginPath(); c.moveTo(px+uy*15,py-ux*15); c.lineTo(px-uy*15,py+ux*15); c.stroke();
      }
    }
  }

  /* ---------- 4 · Muller-Lyer: two equal 900px lines, opposite fins ---------- */
  function scene4(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    c.save(); c.translate(640,360); c.rotate(-Math.PI/4);
    const off=(t*8)%44;
    c.fillStyle=INK;
    for(let x=-990+off;x<990;x+=44)c.fillRect(x,-990,22,1980);
    c.fillStyle="#d2d2d2";
    for(let x=-968+off;x<990;x+=44)c.fillRect(x,-990,10,1980);
    c.restore();
    const x1=330, x2=1230, y1=392, y2=560;
    const fins=(y,dir)=>{
      const L=46, V=29, sL=dir<0?-1:1, sR=dir<0?1:-1;
      return [[x1,y,x1+sL*L,y-V],[x1,y,x1+sL*L,y+V],[x2,y,x2+sR*L,y-V],[x2,y,x2+sR*L,y+V]];
    };
    const drawLine=(y,dir)=>{
      const F=fins(y,dir);
      c.save(); c.translate(10,12);
      c.strokeStyle="rgba(10,10,10,.22)"; c.lineCap="round";
      c.lineWidth=26; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
      c.lineWidth=22;
      for(let k=0;k<4;k++){c.beginPath(); c.moveTo(F[k][0],F[k][1]); c.lineTo(F[k][2],F[k][3]); c.stroke();}
      c.restore();
      c.strokeStyle=WHT; c.lineCap="round";
      c.lineWidth=30; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
      c.lineWidth=26;
      for(let k=0;k<4;k++){c.beginPath(); c.moveTo(F[k][0],F[k][1]); c.lineTo(F[k][2],F[k][3]); c.stroke();}
      c.strokeStyle=INK; c.lineCap="butt";
      c.lineWidth=12; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
      c.lineCap="round"; c.lineWidth=12;
      for(let k=0;k<4;k++){c.beginPath(); c.moveTo(F[k][0],F[k][1]); c.lineTo(F[k][2],F[k][3]); c.stroke();}
    };
    drawLine(y1,-1);
    drawLine(y2,1);
    c.save(); c.strokeStyle=RED; c.lineWidth=6; c.lineCap="butt";
    c.beginPath(); c.moveTo(x1,y1-36); c.lineTo(x1,y2+36); c.stroke();
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+26,y1); c.moveTo(x1,y2); c.lineTo(x1+26,y2); c.stroke();
    c.restore();
  }

  /* ---------- 5 · six rotating-looking discs over a breathing halftone ---------- */
  function patternDisc(c,cx,cy,R,i,a){
    c.strokeStyle=INK; c.fillStyle=INK;
    if(i===0){
      for(let k=0;k<12;k+=2){
        c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R+4,a+k*TAU/12,a+(k+1)*TAU/12); c.closePath(); c.fill();
      }
      circle(c,cx,cy,R*0.22,WHT,INK,4); circle(c,cx,cy,R*0.07,INK);
    }else if(i===1){
      for(let k=1;k<=10;k++){
        const rr=k*R/10.6;
        c.lineWidth=4.5+(k%2)*2.5;
        c.setLineDash([Math.max(8,rr*0.42),Math.max(6,rr*0.2)]);
        c.lineDashOffset=(k%2?1:-1)*a*rr;
        c.beginPath(); c.arc(cx,cy,rr,(k%2?1:-1)*a,(k%2?1:-1)*a+TAU); c.stroke();
      }
      c.setLineDash([]);
    }else if(i===2){
      const rings=8, sec=12;
      for(let k=0;k<rings;k++)for(let m=0;m<sec;m++){
        if((k+m)%2)continue;
        const r0=k*R/rings, r1=r0+R/rings, a0=a+m*TAU/sec, a1=a0+TAU/sec;
        c.beginPath(); c.arc(cx,cy,r1,a0,a1); c.arc(cx,cy,r0,a1,a0,true); c.closePath(); c.fill();
      }
      circle(c,cx,cy,R*0.12,WHT,INK,3);
    }else if(i===3){
      for(let k=0;k<32;k++){
        const ang=a+k*Math.PI/16, len=k%2?R*0.8:R*0.96;
        c.lineWidth=k%4?3:6;
        c.beginPath(); c.moveTo(cx+Math.cos(ang)*R*0.14,cy+Math.sin(ang)*R*0.14);
        c.lineTo(cx+Math.cos(ang)*len,cy+Math.sin(ang)*len); c.stroke();
      }
      circle(c,cx,cy,R*0.16,WHT,INK,4); circle(c,cx,cy,R*0.05,INK);
    }else if(i===4){
      for(let arm=0;arm<5;arm++)for(let k=1;k<=12;k++){
        const rr=R*0.12+k*R*0.068, ang=a+arm*TAU/5+k*0.24;
        circle(c,cx+Math.cos(ang)*rr,cy+Math.sin(ang)*rr,2.4+k*0.42,INK);
      }
      circle(c,cx,cy,R*0.1,WHT,INK,3);
    }else{
      for(let k=1;k<=9;k++){
        const rr=k*R/9.6, start=a+(k%2?0:Math.PI);
        c.lineWidth=6; c.beginPath(); c.arc(cx,cy,rr,start,start+Math.PI); c.stroke();
      }
      circle(c,cx,cy,R*0.14,WHT,INK,4); circle(c,cx,cy,R*0.05,INK);
    }
  }
  function scene5(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    for(let j=0;j<8;j++)for(let i=0;i<14;i++){
      const x=52+i*91+(j%2?20:0), y=42+j*84;
      const rr=1.6+1.5*(0.5+0.5*Math.sin(t*0.5+i*0.6+j*0.4));
      c.fillStyle="#bcbcbc"; c.beginPath(); c.arc(x,y,rr,0,TAU); c.fill();
    }
    c.save(); c.strokeStyle="#dedede"; c.lineWidth=2.5; c.setLineDash([8,12]);
    for(const rr of [246,368,486]){c.beginPath(); c.arc(860,339,rr,0,TAU); c.stroke();}
    c.restore();
    const cols=[590,860,1130], rows=[204,474], R=112, rot=t*0.11;
    for(let rI=0;rI<2;rI++)for(let cI=0;cI<3;cI++){
      const i=rI*3+cI, cx=cols[cI], cy=rows[rI];
      c.save(); c.fillStyle="rgba(10,10,10,.16)";
      c.beginPath(); c.ellipse(cx+12,cy+18,R+4,R+2,0,0,TAU); c.fill(); c.restore();
      c.strokeStyle=INK; c.lineWidth=2.5;
      for(let k=0;k<12;k++){
        const a=k*TAU/12+Math.PI/12;
        c.beginPath(); c.moveTo(cx+Math.cos(a)*(R+6),cy+Math.sin(a)*(R+6));
        c.lineTo(cx+Math.cos(a)*(R+15),cy+Math.sin(a)*(R+15)); c.stroke();
      }
      circle(c,cx+5,cy+7,R+4,INK);
      circle(c,cx+4,cy+6,R,"#b9b9b9");
      c.strokeStyle=INK; c.lineWidth=4; c.beginPath(); c.arc(cx+4,cy+6,R,0,TAU); c.stroke();
      circle(c,cx,cy,R,WHT);
      c.save(); c.beginPath(); c.arc(cx,cy,R,0,TAU); c.clip();
      patternDisc(c,cx,cy,R,i,rot*(i%2?-1:1)+i*0.5);
      let g=c.createRadialGradient(cx-R*0.4,cy-R*0.45,R*0.1,cx,cy,R*1.05);
      g.addColorStop(0,"rgba(255,255,255,.4)"); g.addColorStop(0.45,"rgba(255,255,255,0)");
      g.addColorStop(0.8,"rgba(10,10,10,.14)"); g.addColorStop(1,"rgba(10,10,10,.36)");
      c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill();
      c.restore();
      c.strokeStyle=INK; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke();
      c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=5; c.lineCap="round";
      c.beginPath(); c.arc(cx,cy,R-20,Math.PI*1.12,Math.PI*1.42); c.stroke();
    }
    circle(c,860,339,15,RED,INK,3);
    circle(c,855,334,4,"rgba(255,255,255,.65)");
  }

  /* ---------- 6 · a number hidden in the stripe offset, revealed by the button ---------- */
  function scene6(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const P=36, B=18, drift=Math.sin(t*0.32)*7;
    c.fillStyle=INK;
    for(let x=-P;x<1280+P;x+=P)c.fillRect(x+drift,0,B,720);
    c.fillStyle="#c9c9c9";
    for(let x=-P;x<1280+P;x+=P)c.fillRect(x+drift+B+2,0,4,720);
    c.strokeStyle="rgba(10,10,10,.35)"; c.lineWidth=2;
    for(let k=0;k<13;k++){const yy=96+k*42; c.beginPath(); c.moveTo(1236,yy); c.lineTo(1254,yy); c.stroke();}
    c.strokeStyle=INK; c.lineWidth=2.6;
    for(let k=0;k<18;k++){const xx=684+k*24; c.beginPath(); c.moveTo(xx,594); c.lineTo(xx,k%3?603:611); c.stroke();}
    const cx=884, cy=342;
    const seven=new Path2D();
    seven.moveTo(cx-212,cy-236); seven.lineTo(cx+212,cy-236); seven.lineTo(cx+212,cy-158);
    seven.lineTo(cx+26,cy+236); seven.lineTo(cx-98,cy+236); seven.lineTo(cx+78,cy-162);
    seven.lineTo(cx-212,cy-162); seven.closePath();
    const off=state.reveal?B:6;
    c.save(); c.clip(seven);
    c.fillStyle=WHT; c.fillRect(cx-230,cy-250,460,500);
    c.fillStyle=INK;
    for(let x=-P;x<1280+P;x+=P)c.fillRect(x+drift+off,0,B,720);
    c.fillStyle="#c9c9c9";
    for(let x=-P;x<1280+P;x+=P)c.fillRect(x+drift+off+B+2,0,4,720);
    if(state.reveal){
      let bg=c.createLinearGradient(cx-220,cy-240,cx+200,cy+240);
      bg.addColorStop(0,"rgba(255,255,255,.16)"); bg.addColorStop(.55,"rgba(255,255,255,0)"); bg.addColorStop(1,"rgba(10,10,10,.22)");
      c.fillStyle=bg; c.fillRect(cx-230,cy-250,460,500);
    }
    c.restore();
    if(state.reveal){
      c.save(); c.lineJoin="miter";
      c.strokeStyle=WHT; c.lineWidth=16; c.stroke(seven);
      c.strokeStyle=INK; c.lineWidth=7; c.stroke(seven);
      c.restore();
      for(let k=0;k<16;k++){
        const a=k*TAU/16+t*0.07, rx=314, ry=300;
        const x0=cx+Math.cos(a)*rx, y0=cy+Math.sin(a)*ry;
        const ext=16+6*(k%2);
        c.strokeStyle=INK; c.lineWidth=5; c.lineCap="round";
        c.beginPath(); c.moveTo(x0,y0); c.lineTo(cx+Math.cos(a)*(rx+ext),cy+Math.sin(a)*(ry+ext)); c.stroke();
      }
    }
  }

  /* ---------- 7 · true Penrose staircase (14 treads, four flights) ---------- */
  const PR={
    A:[[242,18],[205,28],[168,38],[131,48],[94,58],[57,68]],
    P1:[[279,36],[242,54],[242,46],[205,64],[205,56],[168,74],[168,66],[131,84],[131,76],[94,94],[94,86],[57,104],[57,181],[242,181]],
    T7:[[279,43]],
    P2:[[316,61],[316,68],[279,86],[279,79]],
    P3:[[316,104],[279,86],[279,79],[242,61],[242,160],[316,160]],
    D:[[94,78],[131,88],[168,98],[205,108],[242,118]],
    E:[[279,93],[316,68]],
    P4:[[353,86],[316,104],[316,111],[279,129],[279,136],[242,154],[242,267],[353,213]],
    P5:[[20,159],[20,86],[57,104],[57,96],[94,114],[94,106],[131,124],[131,116],[168,134],[168,126],[205,144],[205,136],[242,154],[242,146],[279,164],[279,277]],
    LOOP:[[57,68],[94,58],[131,48],[168,38],[205,28],[242,18],[279,43],[316,68],[279,93],[242,118],[205,108],[168,98],[131,88],[94,78]]
  };
  function scene7(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const dcx=866, dcy=332, wob=Math.sin(t*0.15)*0.02;
    c.save(); c.translate(dcx,dcy); c.rotate(Math.PI/4+wob);
    for(let i=0;i<15;i++){
      const q=322+i*58+Math.sin(t*0.22+i*0.3)*2.5;
      c.strokeStyle=INK; c.lineWidth=9; c.strokeRect(-q,-q,2*q,2*q);
      if(i<14){const q2=q+29; c.strokeStyle="#c9c9c9"; c.lineWidth=2.5; c.strokeRect(-q2,-q2,2*q2,2*q2);}
    }
    c.restore();
    const sc=1.85, ox=557, oy=86;
    const T=p=>[ox+(p[0]-20)*sc, oy+(p[1]-18)*sc];
    const PL=pts=>pts.map(T);
    const topD=(tx,ty)=>{const q=T([tx,ty]); const w=37*sc, h=18*sc; return [[q[0],q[1]],[q[0]+w,q[1]+h],[q[0],q[1]+2*h],[q[0]-w,q[1]+h]];};
    const wallPts=[PL(PR.P1),PL(PR.P2),PL(PR.P3),PL(PR.P4),PL(PR.P5)];
    const topPts=[].concat(PR.A,PR.T7,PR.D,PR.E).map(p=>topD(p[0],p[1]));
    c.save(); c.translate(16,13); c.lineJoin="round";
    for(const pts of wallPts.concat(topPts)) poly(c,pts,"rgba(10,10,10,.22)","rgba(10,10,10,.22)",22);
    c.restore();
    c.lineJoin="round";
    for(const pts of wallPts.concat(topPts)) poly(c,pts,WHT,WHT,24);
    const topDraw=(p,tone)=>poly(c,topD(p[0],p[1]),tone,INK,5.5);
    PR.A.forEach((p,i)=>topDraw(p,i%2?"#f3f3f3":"#ffffff"));
    poly(c,PL(PR.P1),lg(c,ox,oy,ox+333*sc,oy+259*sc,[[0,"#b9b9b9"],[0.55,"#8f8f8f"],[1,"#767676"]]),INK,5.5);
    topDraw(PR.T7[0],"#ffffff");
    poly(c,PL(PR.P2),"#7c7c7c",INK,4.5);
    poly(c,PL(PR.P3),lg(c,ox+242*sc,oy+61*sc,ox+316*sc,oy+160*sc,[[0,"#d2d2d2"],[1,"#a0a0a0"]]),INK,5.5);
    PR.D.forEach((p,i)=>topDraw(p,i%2?"#f3f3f3":"#ffffff"));
    PR.E.forEach((p,i)=>topDraw(p,i?"#f3f3f3":"#ffffff"));
    poly(c,PL(PR.P4),lg(c,ox+242*sc,oy+86*sc,ox+353*sc,oy+267*sc,[[0,"#a6a6a6"],[1,"#686868"]]),INK,5.5);
    poly(c,PL(PR.P5),lg(c,ox+20*sc,oy+86*sc,ox+279*sc,oy+277*sc,[[0,"#e2e2e2"],[0.5,"#cccccc"],[1,"#aeaeae"]]),INK,5.5);
    /* hatch + rivets for depth */
    const hatch=(pts,cols)=>{
      c.save(); c.clip(path2d(pts));
      for(let k=0;k<cols;k++){
        const yy=oy+80+k*26*sc;
        c.strokeStyle=k%2?"rgba(255,255,255,.42)":"rgba(10,10,10,.12)";
        c.lineWidth=3; c.beginPath(); c.moveTo(ox-20,yy); c.lineTo(ox+640,yy-180); c.stroke();
      }
      c.restore();
    };
    hatch(PL(PR.P5),10);
    hatch(PL(PR.P4),7);
    hatch(PL(PR.P1),5);
    for(const rp of [[80,150],[140,180],[200,210],[250,240],[110,230],[170,250]]){
      const q=T(rp); circle(c,q[0],q[1],3.5,"rgba(10,10,10,.45)");
    }
    for(const rp of [[260,220],[300,190],[280,200],[330,180],[300,140]]){
      const q=T(rp); circle(c,q[0],q[1],3.5,"rgba(255,255,255,.55)");
    }
    for(const rp of [[120,150],[180,150],[230,120],[90,165]]){
      const q=T(rp); circle(c,q[0],q[1],3.2,"rgba(255,255,255,.5)");
    }
    /* four step numbers on the loop */
    const badges=[[168,56],[316,86],[279,111],[168,116]];
    c.font='700 22px "Mitr",sans-serif'; c.textAlign="center"; c.textBaseline="middle";
    badges.forEach((bp,i)=>{
      const q=T(bp);
      circle(c,q[0],q[1],20,WHT,INK,4.5);
      c.fillStyle=INK; c.fillText(String(i+1),q[0],q[1]+1);
    });
    /* one red block slowly climbing the impossible loop */
    const p=(t*0.0115)%1, fi=p*14, i0=Math.floor(fi), f=fi-i0;
    const la=PR.LOOP[i0], lb=PR.LOOP[(i0+1)%14];
    const pos=[la[0]+(lb[0]-la[0])*f, la[1]+18+(lb[1]-la[1])*f];
    const q=T(pos), bw=18, bh=9, hg=15;
    poly(c,[[q[0]-bw,q[1]+bh+4],[q[0],q[1]+2*bh+4],[q[0]+bw,q[1]+bh+4],[q[0],q[1]+4]],"rgba(10,10,10,.25)");
    poly(c,[[q[0]-bw,q[1]+bh-hg],[q[0],q[1]+2*bh-hg],[q[0],q[1]+2*bh],[q[0]-bw,q[1]+bh]],"#b81f36",INK,2.5);
    poly(c,[[q[0]+bw,q[1]+bh-hg],[q[0],q[1]+2*bh-hg],[q[0],q[1]+2*bh],[q[0]+bw,q[1]+bh]],"#e22541",INK,2.5);
    poly(c,[[q[0],q[1]-hg-bh],[q[0]+bw,q[1]-hg],[q[0],q[1]-hg+bh],[q[0]-bw,q[1]-hg]],RED,INK,2.5);
  }

  /* ---------- 8 · white field with one red dot ---------- */
  function scene8(c,t){
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    const cx=1148, cy=392, r=34+2.2*Math.sin(t*0.5);
    for(let i=0;i<48;i++){
      const ring=Math.floor(i/12), k=i%12;
      const a=k*TAU/12+ring*0.26+(ring%2?1:-1)*t*0.035;
      const rr=64+ring*15+Math.sin(t*0.4+ring)*2;
      c.fillStyle=(i%3)?"#e5e5e5":"#d9d9d9";
      c.beginPath(); c.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*0.96,2.8,0,TAU); c.fill();
    }
    c.save(); c.fillStyle="rgba(10,10,10,.14)";
    c.beginPath(); c.ellipse(cx+9,cy+r+14,r*0.9,10,0,0,TAU); c.fill(); c.restore();
    circle(c,cx,cy,Math.max(1,r),RED);
    circle(c,cx-r*0.28,cy-r*0.3,r*0.16,"rgba(255,255,255,.55)");
  }

  const scenes={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7,8:scene8};
  live.canvas(".op-sheet",function(c,w,h,t){
    if(!w||!h)return;
    const n=+c.canvas.dataset.scene, k=Math.min(w/1280,h/720);
    c.save();
    c.fillStyle=WHT; c.fillRect(0,0,1280,720);
    c.translate((w-1280*k)/2,(h-720*k)/2); c.scale(k,k);
    (scenes[n]||scene1)(c,Math.max(0,t||0));
    c.restore();
  },{rest:6,fit:true});

  const K=document.getElementById("opKnob"), gapEl=document.getElementById("opGap"), fringeEl=document.getElementById("opFringe");
  const c3=document.querySelector('.op-sheet[data-scene="3"]');
  live.drag(K,{label:"ระยะเยื้องของตารางวง",min:0,max:36,step:6,value:18,text:v=>"เยื้อง "+v+" พิกเซล เห็นแถบมัวเร่ "+Math.round(v/6)+" แถบ",input(v,quiet){
    state.gap=v;
    K.style.setProperty("--p",(v/36*100)+"%");
    gapEl.textContent=String(v);
    fringeEl.textContent=String(Math.round(v/6));
    if(!quiet&&live.still()&&c3)c3.redraw();
    if(!quiet)live.say("เยื้อง "+v+" พิกเซล เห็นแถบมัวเร่ "+(v/6)+" แถบ");
  }});

  const B=document.getElementById("opReveal"), secret=document.getElementById("opSecret");
  const c6=document.querySelector('.op-sheet[data-scene="6"]');
  function paintSecret(){
    B.setAttribute("aria-pressed",state.reveal?"true":"false");
    B.textContent=state.reveal?"ซ่อนเลขอีกครั้ง":"เผยเลขที่ซ่อน";
    secret.textContent=state.reveal?"ตัวเลขที่ซ่อนคือ 7":"ยังไม่เผยตัวเลข";
    if(live.still()&&c6)c6.redraw();
  }
  B.addEventListener("click",()=>{
    state.reveal=!state.reveal;
    paintSecret();
    live.say(state.reveal?"ตัวเลขที่ซ่อนคือเจ็ด":"ซ่อนตัวเลขแล้ว");
  });
  paintSecret();
}
`)
};
