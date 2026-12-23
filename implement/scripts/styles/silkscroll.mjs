/* Silk Handscroll — drawing plan
   1 cover: peak 710x605 at right, 4 ridges, bamboo and 60px traveller; light upper-left, mist at foot.
   2 village: bridge 500x130 across five tile-roof houses 660x180, traveller 60px, smoke and reeds; calm text left.
   3 travel: bank and path 720x480, moving red sun 90px, bamboo, 60px traveller; 430x58 brush slider at y520.
   4 waterfall: twin cliffs 720x570, five plunge steps 120px wide, mist pools; left text and 5 heights.
   5 pavilion: 420x300 roof with 60 tile strokes on a 760x510 scene; four seasonal overlays and four 100x50 buttons.
   6 ford: three boats 660x360 with 70px boatmen, oars, mast, bamboo raft, wake lines; three choices at left.
   7 risk: cliff and 700px leaning pine across 800x580, roots and 180 fine needles; calm text field at left.
   8 close: low far shore 700x180, large blank silk field, drifting mist; title low-left and one seal.
   Measured hero envelopes (1280x720): S1 520..1230 x 50..655 (46.6% area); S2 520..1260 x 130..640 (41.0%);
   S3 510..1260 x 130..630 (40.7%); S4 500..1250 x 70..650 (47.2%); S5 510..1250 x 90..630 (43.4%);
   S6 540..1240 x 120..660 (41.0%); S7 480..1250 x 70..650 (48.5%); S8 far shore 550..1230 x 430..620 (calm close).
   Shared ink method: paper fibres and woven lines; ridgeY(worldX,layer) is continuous across 1280px segments;
   every ridge gets 55-95 irregular strokes, parallel dry hairs and a fade to transparent mist at the foot. */
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "silkscroll", S = `[data-style="${id}"]`, N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "");
const pack=src=>`(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;
const P = "#e9e1cf", M = "#cfc4ab", K = "#22262a", T = "#6d7f7a", R = "#a8322a";
const brand = "หอภาพม้วนหมอก";
const foot = "ชื่อและโครงการเป็นเรื่องสมมติ · ภาพม้วนหมึกตัวอย่าง";
const mark = `<svg viewBox="0 0 34 34" width="32" height="32" aria-hidden="true"><path d="M5 8c7 2 12 1 23-2M8 16c6 2 12 1 19-1M5 25c8 3 17 2 25-2M12 5c5 8 6 17 2 25M21 5c-1 8 1 17 7 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const s = (n, section, body) => slide({
  cls: `ss ss${n}`, mark, brand, section, foot, n, total: N,
  back: `<canvas class="ss-field" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Silk Handscroll", category: "culture", register: "storytelling", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Charm:wght@700&family=Ma+Shan+Zheng&family=Pridi:wght@400&display=swap",
  icons: [["scroll", "fill"]],
  routing: {
    useWhen: "นิทรรศการศิลปะ เรื่องเล่าท้องถิ่น และงานวัฒนธรรมที่ต้องการผูกผู้ชมให้เดินผ่านภูมิทัศน์ผืนเดียวอย่างต่อเนื่อง",
    fonts: "Ma Shan Zheng EN · Charm TH · Pridi",
    grammar: "ภาพหมึกผืนยาวต่อจากขอบขวาสู่หน้าถัดไป ภูเขาสี่ชั้นมีเส้นแปรงแห้งและจางหายในหมอก ช่องหมอกเป็นที่ให้ข้อความโดยไม่วางแผงทึบ",
    avoid: "แดชบอร์ด ตัวเลขหนาแน่น ภาพถ่ายสินค้า และข้อความราชการยาว"
  },
  css: tightCss(shellCss(id, {
    a1: K, a2: R, a3: T, bg0: P, bg1: M, ink: K, muted: "#4d5350", line: "rgba(34,38,42,.24)", soft: "#d8ceba"
  }, {
    display: '"Charm","Pridi",serif', sans: '"Pridi","Leelawadee UI",sans-serif', stage: 660
  }) + String.raw`
${S} .slide{background:${P};color:${K};overflow:hidden}
${S} .ss-field{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:1}
${S} :is(h1,h2){font-family:"Charm","Pridi",serif;font-weight:700;line-height:1.34;letter-spacing:-.015em;color:${K}}
${S} h1{font-size:100px}${S} h2{font-size:52px}
${S} p{font-size:19px;line-height:1.62;color:${K};font-weight:400}
${S} strong{font-weight:400;color:${R}}
${S} .en{display:block;margin-bottom:9px;font:400 25px/1.25 "Ma Shan Zheng",cursive;letter-spacing:.08em;color:${R}}
html${S}${S} .header{left:52px;top:24px;padding:0;gap:10px}
${S} .header .mark{width:32px;height:32px;color:${K};border:2px solid ${R};padding:2px;box-sizing:border-box}
${S} .brand-text strong{font:400 14px/1.35 "Charm","Pridi",serif;color:${K}}
${S} .brand-text span{font:400 13px/1.35 "Pridi";color:#4d5350}
${S} .kicker{font:400 14px/1.35 "Pridi";color:#4d5350}
html${S}${S} .footer{left:42px;right:42px;bottom:0;height:60px;color:${K};font:400 14px/1.4 "Pridi"}
${S} .ss-title,.ss-read,.ss-poem,.ss-steps,.ss-risk,.ss-choices{text-align:left}
${S} .ss-title p{margin-top:12px}
${S} .ss1 .ss-title{left:56px;top:112px;width:570px}
${S} .ss1 .ss-title h1{font-size:104px;margin-top:4px}
${S} .ss1 .ss-title p{width:430px;margin-top:14px}
${S} .ss2 .ss-title{left:56px;top:88px;width:460px}
${S} .ss2 .ss-title p{margin-top:12px;width:405px}
${S} .ss3 .ss-title{left:56px;top:86px;width:450px}
${S} .ss3 .ss-title p{margin-top:10px;width:405px}
${S} .ss-read{left:56px;top:284px;width:400px;padding-left:17px;border-left:3px solid ${R}}
${S} .ss-read > span{display:block;font-size:18px;line-height:1.35;color:#4d5350}
${S} .ss-read b{display:block;margin-top:2px;font:700 33px/1.35 "Charm","Pridi",serif;color:${K};white-space:nowrap}
${S} .ss-poem{left:56px;top:404px;width:430px;font-size:20px!important;line-height:1.6;color:${K}!important}
${S} .ss-track{position:absolute;left:56px;top:518px;width:430px;height:64px;touch-action:pan-y}
${S} .ss-track::before{content:"";position:absolute;left:0;right:0;top:29px;height:3px;background:linear-gradient(90deg,rgba(109,127,122,.45),${K} 55%,${R})}
${S} .ss-track i{position:absolute;top:20px;width:2px;height:22px;background:${T}}
${S} .ss-knob{position:absolute;left:24px;top:6px;width:48px;height:48px;margin-left:-24px;border:3px solid ${P};border-radius:50%;background:${R};box-shadow:0 0 0 2px ${K};cursor:grab;z-index:2}
${S} .ss-knob::after{content:"";position:absolute;inset:13px;border-radius:50%;border:2px solid rgba(233,225,207,.9)}
${S} .ss4 .ss-title{left:56px;top:86px;width:440px}
${S} .ss4 .ss-steps{left:56px;top:310px;width:398px;padding-left:17px;border-left:3px solid ${T}}
${S} .ss4 .ss-steps b{display:block;font:700 24px/1.45 "Charm","Pridi",serif;color:${K}}
${S} .ss4 .ss-steps span{display:block;margin-top:5px;font-size:19px;line-height:1.58;color:#3f514f}
${S} .ss5 .ss-title{left:56px;top:86px;width:450px}
${S} .ss5 .ss-read{top:280px;width:390px}
${S} .ss6 .ss-title{left:56px;top:86px;width:480px}
${S} .ss6 .ss-title p{width:420px;margin-top:10px}
${S} .ss-choices{left:56px;top:326px;width:430px;display:grid;gap:14px}
${S} .ss-choice{padding-left:17px;border-left:2px solid ${T}}
${S} .ss-choice b{display:block;font:700 22px/1.35 "Charm","Pridi",serif;color:${K}}
${S} .ss-choice span{display:block;font-size:18px;line-height:1.5;color:#3f514f}
${S} .ss7 .ss-title{left:56px;top:86px;width:455px}
${S} .ss7 .ss-risk{left:56px;top:302px;width:395px;padding-left:17px;border-left:3px solid ${R}}
${S} .ss7 .ss-risk b{display:block;font:700 24px/1.4 "Charm","Pridi",serif;color:${K}}
${S} .ss7 .ss-risk span{display:block;margin-top:4px;font-size:19px;line-height:1.58;color:#3f514f}
${S} .ss8 .ss-title{left:64px;top:126px;width:630px}
${S} .ss8 .ss-title h1{font-size:100px}
${S} .ss8 .ss-title p{width:470px;margin-top:15px}
${S} .ss-seasons{left:56px;top:492px;width:438px;height:58px;display:flex;gap:8px}
${S} .ss-seasons button{flex:1;min-width:44px;min-height:50px;padding:0 6px;border:2px solid ${K};background:rgba(233,225,207,.92);color:${K};font:400 17px/1.2 "Pridi";cursor:pointer}
${S} .ss-seasons button[aria-pressed=true]{background:${K};color:${P};border-color:${R}}
${S} .ss-note{display:block;margin-top:5px;font-size:16px;color:#4d5350}
${S} :is(.ss-knob,.ss-seasons button):focus-visible{outline:3px solid ${R};outline-offset:4px}
@keyframes ssIn{from{opacity:0;transform:translateX(36px);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:ssIn .95s cubic-bezier(.2,.74,.24,1) both}
${S} .slide.active [data-words] .w{animation:ssIn .9s cubic-bezier(.2,.74,.24,1) both}
@media(max-width:720px),(orientation:portrait) and (max-width:1199px){
  ${S} .ss-field{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:-1}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:54px}${S} h2{font-size:34px}${S} .ss1 .ss-title h1,${S} .ss8 .ss-title h1{font-size:50px}
  ${S} .content>*{margin-left:22px;margin-right:22px}
  ${S} .ss-title,.ss-read,.ss-poem,.ss-steps,.ss-risk,.ss-choices{margin-top:0!important}
  ${S} .ss-title p{width:auto!important;max-width:100%}
  ${S} .ss-track{margin:14px 22px 24px!important;padding:0!important}
  ${S} .ss-seasons{height:auto!important;display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin:12px 22px 26px!important}
  ${S} .ss-seasons button{min-height:52px}
  ${S} body${S} [class*="ss"] h1,${S} body${S} [class*="ss"] h2{font-size:34px}
}
`),
  slides: [
    s(1, "ม้วนภาพเปิด", `<div class="ss-title"><span class="en">SILK HANDSCROLL</span><h1 data-words>เดินผ่าน<br>ผืนหมึก</h1><p data-animate>ผู้เดินทางตัวเล็กก้าวผ่านภูเขาและสายหมอก เรื่องราวจึงค่อย ๆ เปิดทีละม้วน</p></div>`),
    s(2, "หมู่บ้านริมสะพาน", `<div class="ss-title"><h2 data-words>ข้ามสะพาน<br>ถึงบ้านริมน้ำ</h2><p data-animate>หลังคาห้าเรือนเกาะไหล่เขา เสียงน้ำบอกว่าหมู่บ้านยังตื่นอยู่</p></div>`),
    s(3, "เดินทาง", `<div class="ss-title"><h2 data-words>เดินไปตาม<br>เส้นหมึก</h2><p>ทุกช่วงของม้วนเปลี่ยนวัน ระยะทาง และบทกวีบนทาง</p></div>
      <div class="ss-read"><span id="ssDay">วันที่ 1</span><b id="ssDist">0.0 กิโลเมตร</b></div>
      <p class="ss-poem" id="ssPoem">หมอกยังหลับอยู่ข้างทาง</p>
      <div class="ss-track" id="ssTrack"><i style="left:0"></i><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i><i style="left:100%"></i><div class="ss-knob" id="ssKnob" lang="th"></div></div>`),
    s(4, "น้ำตกเป็นความเติบโต", `<div class="ss-title"><h2 data-words>น้ำตกไหลลง<br>ทีละชั้น</h2><p data-animate>ผาห้าขั้นส่งน้ำจากยอดเขาสู่แอ่งด้านล่าง แต่ละชั้นยกระดับขึ้นอีกช่วงหนึ่ง</p></div>
      <div class="ss-steps"><b>ห้าขั้นของสายน้ำ</b><span>1.2 · 2.4 · 3.6 · 4.8 · 6.0 เมตร</span></div>`),
    s(5, "ศาลาสี่ฤดู", `<div class="ss-title"><h2 data-words>ศาลาเดียว<br>เห็นสี่ฤดู</h2><p data-animate>หลังคาเดิมรับฝน แดด ใบไม้ และหิมะสลับกันตามปี</p></div>
      <div class="ss-read"><b id="ssSeason">ฤดูฝน</b><span id="ssSeasonText">สายฝนตีหลังคาและรวมตัวเป็นสายน้ำ</span></div>
      <div class="ss-seasons" id="ssSeasons"><button type="button">ฝน</button><button type="button">ร้อน</button><button type="button">ใบไม้</button><button type="button">หิมะ</button></div>`),
    s(6, "ท่าสามทาง", `<div class="ss-title"><h2 data-words>ท่าสามลำ<br>สามทางข้าม</h2><p data-animate>เรือแต่ละลำพาไปคนละจังหวะ ขึ้นกับเวลาและน้ำหนักที่ต้องแบก</p></div>
      <div class="ss-choices"><div class="ss-choice"><b>เรือใบ</b><span>ออกก่อนฟ้าสาง แต่ต้องรอลม</span></div><div class="ss-choice"><b>เรือพาย</b><span>ข้ามช้าและเห็นตลิ่งชัดที่สุด</span></div><div class="ss-choice"><b>แพไม้ไผ่</b><span>แบกของหนักข้ามได้ในเช้าเดียว</span></div></div>`),
    s(7, "สนบนผา", `<div class="ss-title"><h2 data-words>ต้นสนเอน<br>เหนียวแน่น</h2><p data-animate>กิ่งยื่นออกไปหาที่ว่าง ส่วนรากบางเส้นยังเกาะหินไว้แน่น</p></div>
      <div class="ss-risk"><b>ความเสี่ยงบนผา</b><span>ลมแรงและหินร่วน แต่รากยึดรอยแตกสามชั้นไว้ครบ</span></div>`),
    s(8, "ฝั่งไกล", `<div class="ss-title"><h1 data-words>ถึงฝั่ง<br>ที่ยังว่าง</h1><p data-animate>ม้วนภาพเหลือผืนกระดาษให้ผู้เดินทางคนถัดไปเขียนต่อ</p></div>`),
  ].join(""),
  script: pack(tightJs(liveJs + String.raw`
{
  const $=i=>document.getElementById(i), C={p:'#e9e1cf',m:'#cfc4ab',k:'#22262a',t:'#6d7f7a',r:'#a8322a'};
  const state={travel:0,season:0}, baseCache=new Map(), TAU=Math.PI*2;
  let fogCanvas=null;
  const mix=live.mix, smooth=k=>k*k*(3-2*k);
  const feature=(x,c,w,h)=>{const d=(x-c)/w;return Math.exp(-d*d)*h};
  /* Four continuous ridges. The same world coordinate is used at the right edge of one slide and the left edge of the next. */
  function height(wx,j){
    const base=[344,412,482,548][j], amp=[30,46,54,27][j];
    const wave=Math.sin(wx*.00215+j*.8)*amp+Math.sin(wx*.0052+j*1.7)*amp*.34+Math.cos(wx*.00127-j*1.1)*amp*.25;
    const sets=[
      [[690,320,165],[955,175,140],[1170,180,145],[2050,320,115],[3220,330,105],[4500,350,205],[5880,330,105],[7040,300,78],[8310,350,135],[9670,330,70]],
      [[790,270,155],[980,175,165],[1168,170,112],[2190,260,110],[3640,250,72],[4580,270,225],[6000,250,92],[7180,240,84],[8220,290,165],[9570,260,72]],
      [[650,220,88],[2070,200,70],[3730,190,48],[4650,220,126],[6080,200,80],[7240,180,58],[8100,230,110],[9630,220,36]],
      [[530,240,22],[2870,230,28],[4210,250,34],[5720,240,24],[8490,260,34],[9870,250,18]]
    ];
    return base-wave-(sets[j]||[]).reduce((a,q)=>a+feature(wx,q[0],q[1],q[2]),0);
  }
  function paper(c,w,h){
    const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f2ebdc');g.addColorStop(.5,'#e9e1cf');g.addColorStop(1,'#d8cfba');c.fillStyle=g;c.fillRect(0,0,w,h);
    const rnd=live.rand(117);
    for(let i=0;i<190;i++){
      const x=rnd()*w,y=rnd()*h,l=8+rnd()*82,a=.025+rnd()*.055;
      c.strokeStyle=(i%4===0?'rgba(109,127,122,':'rgba(95,79,61,')+a+')';c.lineWidth=.5+rnd()*1.1;
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+l*.3,y+(rnd()-.5)*7,x+l*.72,y+(rnd()-.5)*8,x+l,y+(rnd()-.5)*4);c.stroke();
    }
    const we=live.rand(28);
    for(let i=0;i<28;i++){
      const yy=14+i*25+(we()-.5)*8;c.strokeStyle='rgba(109,127,122,'+(.025+we()*.035)+')';c.lineWidth=.7+we()*.8;
      c.beginPath();c.moveTo(0,yy);c.bezierCurveTo(w*.27,yy-5*we(),w*.64,yy+6*we(),w,yy+(we()-.5)*7);c.stroke();
    }
    for(let i=0;i<70;i++){c.fillStyle='rgba(55,48,39,'+(.018+we()*.04)+')';c.beginPath();c.arc(we()*w,we()*h,.5+we()*1.6,0,TAU);c.fill()}
  }
  function ridgePoints(off,w,j,step=8){
    const pts=[];for(let x=0;x<=w+step;x+=step){const wx=off+x;pts.push([x,height(wx,j)+(j===3?Math.sin(wx*.0105)*7:0)])}return pts;
  }
  function dryHair(c,pts,width,rnd,alpha){
    for(let k=0;k<5;k++){
      c.beginPath();let pen=false;c.lineWidth=Math.max(.45,width*(.17+.12*rnd()));
      for(let i=1;i<pts.length;i++){
        if(rnd()<.16){pen=false;continue}
        const a=pts[i-1],b=pts[i],oy=(k-2)*1.55+(rnd()-.5)*1.2;
        if(!pen){c.moveTo(a[0]+(rnd()-.5)*8,a[1]+oy);pen=true}else c.lineTo(a[0],a[1]+oy);
        if(rnd()<.12)c.stroke();
        c.lineTo(b[0],b[1]+oy);
      }
      c.strokeStyle='rgba(34,38,42,'+alpha+')';c.stroke();
    }
  }
  function inkMountain(c,off,j,w,h,mask){
    const rgb=[[109,127,122],[86,105,101],[49,63,63],[34,38,42]][j], topA=[.16,.24,.43,.65][j];
    const pts=ridgePoints(off,w,j);
    const g=c.createLinearGradient(0,height(off+w*.5,j),0,Math.min(h,height(off+w*.5,j)+270));
    g.addColorStop(0,'rgba('+rgb+','+topA+')');g.addColorStop(.38,'rgba('+rgb+','+topA*.42+')');g.addColorStop(1,'rgba('+rgb+',0)');
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle=g;c.fill();
    const rnd=live.rand(41+j*97+off*.013);
    /* Ridge contour: 24 calligraphic strokes, each with five parallel dry hairs. */
    for(let q=0;q<24;q++){
      const a=Math.floor(rnd()*(pts.length-10)),n=7+Math.floor(rnd()*16),seg=pts.slice(a,Math.min(pts.length,a+n)).map((p,i)=>[p[0],p[1]+(rnd()-.5)*4]);
      c.beginPath();seg.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));
      c.strokeStyle='rgba('+rgb+','+(.20+.20*rnd())+')';c.lineWidth=.7+1.9*rnd();c.lineCap='round';c.stroke();
      dryHair(c,seg,.75+.55*rnd(),rnd,.07+.08*rnd());
    }
    /* Wet wash runs and cun texture strokes drop down the faces, 55 to 88 per ridge. */
    for(let q=0;q<30;q++){
      const x=rnd()*w,top=height(off+x,j)+6+rnd()*18,len=32+rnd()*126;
      if(mask.some(r=>x>r[0]-10&&x<r[0]+r[2]+10&&top<r[1]+r[3]+20))continue;
      const g2=c.createLinearGradient(x,top,x+8,top+len);g2.addColorStop(0,'rgba('+rgb+','+(.11+.16*rnd())+')');g2.addColorStop(1,'rgba('+rgb+',0)');
      c.fillStyle=g2;c.beginPath();c.moveTo(x-2,top);c.quadraticCurveTo(x+4+rnd()*6,top+len*.55,x+1,top+len);c.quadraticCurveTo(x+9,top+len*.48,x+8,top);c.closePath();c.fill();
    }
    const count=[58,68,78,92][j];
    for(let q=0;q<count;q++){
      const x=rnd()*w,wx=off+x,top=height(wx,j)+8+rnd()*132;
      if(mask.some(r=>x>r[0]-6&&x<r[0]+r[2]+6&&top>r[1]-8&&top<r[1]+r[3]+12))continue;
      const lean=(rnd()-.42)*.7,len=13+rnd()*42,alpha=(.10+.25*rnd())*(j===0?.55:1);
      for(let k=0;k<3;k++){
        const qx=x+(k-1)*2.1,qy=top+(k%2)*1.2;
        c.strokeStyle='rgba('+rgb+','+(alpha*(1-k*.2))+')';c.lineWidth=.55+rnd()*1.25;
        c.beginPath();c.moveTo(qx,qy);c.quadraticCurveTo(qx+lean*len*.4,qy+len*.55,qx+lean*len,qy+len);c.stroke();
      }
    }
  }
  function mountainField(c,w,h,off,masks){
    for(let j=0;j<4;j++){
      inkMountain(c,off,j,w,h,masks||[]);
      if(j<3){
        const g=c.createLinearGradient(0,470,0,h);g.addColorStop(0,'rgba(233,225,207,0)');g.addColorStop(.68,'rgba(233,225,207,.18)');g.addColorStop(1,'rgba(233,225,207,.36)');c.fillStyle=g;c.fillRect(0,450,w,h-450);
      }
    }
  }
  function mistGap(c,r){
    const [x,y,w,h]=r,pad=150;
    if(!fogCanvas){fogCanvas=document.createElement('canvas');fogCanvas.width=1280;fogCanvas.height=720}
    const m=fogCanvas.getContext('2d');m.save();m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,1280,720);
    const x0=x-pad,y0=y-pad,x1=x+w+pad,y1=y+h+pad,cx=(x0+x1)*.5,cy=(y0+y1)*.5,rx=(x1-x0)*.5,ry=(y1-y0)*.5;
    m.beginPath();for(let i=0;i<=64;i++){const a=i/64*TAU,ca=Math.cos(a),sa=Math.sin(a),px=Math.sign(ca)*Math.pow(Math.abs(ca),1/3)*rx,py=Math.sign(sa)*Math.pow(Math.abs(sa),1/3)*ry;i?m.lineTo(cx+px,cy+py):m.moveTo(cx+px,cy+py)}
    m.closePath();m.fillStyle='rgba(233,225,207,.96)';m.fill();
    m.globalCompositeOperation='destination-in';
    let g=m.createLinearGradient(x0,0,x,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');m.fillStyle=g;m.fillRect(0,0,1280,720);
    g=m.createLinearGradient(x+w,0,x1,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.fillRect(0,0,1280,720);
    g=m.createLinearGradient(0,y0,0,y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');m.fillStyle=g;m.fillRect(0,0,1280,720);
    g=m.createLinearGradient(0,y+h,0,y1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.fillRect(0,0,1280,720);
    m.restore();c.drawImage(fogCanvas,0,0);
  }
  function leaf(c,x,y,len,ang,alpha,sway){const a=ang+(sway||0);c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(34,38,42,'+alpha+')';c.beginPath();c.moveTo(-len*.5,0);c.quadraticCurveTo(0,-len*.18,len*.5,0);c.quadraticCurveTo(0,len*.17,-len*.5,0);c.closePath();c.fill();c.strokeStyle='rgba(34,38,42,'+(alpha*.8)+')';c.lineWidth=Math.max(.5,len*.035);c.beginPath();c.moveTo(-len*.42,0);c.lineTo(len*.48,0);c.stroke();c.restore()}
  function bamboo(c,x,y,hh,seed,off){
    const rnd=live.rand(seed);for(let q=0;q<6;q++){
      const bx=x+q*19+(rnd()-.5)*14,lean=-12+rnd()*25,top=y-hh*(.65+rnd()*.3),w=3+rnd()*2;
      c.strokeStyle='rgba(34,38,42,'+(.52+rnd()*.3)+')';c.lineWidth=w;c.beginPath();c.moveTo(bx,y);c.bezierCurveTo(bx+lean*.25,y-hh*.36,bx+lean*.76,top+40,bx+lean,top);c.stroke();
      for(let k=0;k<7;k++){const u=(k+1)/8,px=bx+lean*Math.pow(u,1.5)*.65,py=y-hh*u;c.strokeStyle='rgba(233,225,207,.45)';c.lineWidth=1.1;c.beginPath();c.moveTo(px-4,py);c.lineTo(px+4,py-1);c.stroke();if(k%2===1){for(let z=0;z<5;z++)leaf(c,px+(rnd()-.5)*28,py-8-rnd()*35,20+rnd()*20,(z%2?-.45:.35)+(rnd()-.5)*.5,.42+rnd()*.34,Math.sin(off*.001+px*.01)*.05)}}
    }
  }
  function reeds(c,x,y,count,seed,t){
    const rnd=live.rand(seed);for(let i=0;i<count;i++){
      const bx=x+rnd()*150,by=y+rnd()*22,hh=28+rnd()*55,lean=-12+rnd()*24+Math.sin(t*.35+i)*1.8;
      c.strokeStyle='rgba(34,38,42,'+(.28+rnd()*.32)+')';c.lineWidth=.7+rnd()*.8;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+lean*.4,by-hh*.55,bx+lean,by-hh);c.stroke();
      if(i%3===0){c.fillStyle='rgba(109,127,122,.33)';c.beginPath();c.ellipse(bx+lean,by-hh+9,3.3,12,lean*.025,0,TAU);c.fill()}
    }
  }
  function seal(c,x,y,n){
    c.save();c.translate(x,y);c.rotate((n%3-1)*.025);
    c.fillStyle='#a8322a';c.beginPath();c.roundRect(0,0,54,54,4);c.fill();
    c.globalCompositeOperation='source-atop';c.fillStyle='rgba(233,225,207,.20)';for(let i=0;i<8;i++){const xx=(i*17+n*7)%50,yy=(i*23+n*11)%50;c.fillRect(xx,yy,4+(i%3),2+(i%2))}c.globalCompositeOperation='source-over';
    c.strokeStyle='rgba(233,225,207,.92)';c.lineWidth=2.5;c.lineCap='square';
    for(let i=0;i<5;i++){const yy=10+i*8;c.beginPath();c.moveTo(9+(i+n)%2*4,yy);c.lineTo(22+((i*3+n)%5)*4,yy);c.moveTo(32,yy);c.lineTo(45-((i+n)%3)*4,yy);c.stroke()}
    c.strokeStyle='rgba(233,225,207,.65)';c.lineWidth=1.2;c.strokeRect(4.5,4.5,45,45);c.restore();
  }
  function mistRibbon(c,x,y,len,th,a,phase){
    const g=c.createLinearGradient(x,0,x+len,0);g.addColorStop(0,'rgba(233,225,207,0)');g.addColorStop(.25,'rgba(233,225,207,'+a+')');g.addColorStop(.55,'rgba(207,196,171,'+(a*.52)+')');g.addColorStop(.84,'rgba(233,225,207,'+(a*.84)+')');g.addColorStop(1,'rgba(233,225,207,0)');
    c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+len*.24,y-th+phase,x+len*.68,y+th-phase,x+len,y-3);c.bezierCurveTo(x+len*.68,y+th+phase,x+len*.24,y-th-phase+4,x,y);c.closePath();c.fill();
  }
  function mist(c,w,h,t,seed,minY,maxY){
    const rnd=live.rand(seed);for(let i=0;i<8;i++){
      const len=240+rnd()*390,sp=4+rnd()*8,span=w+len+120,px=((i*173+rnd()*120+t*sp)%span)-len,y=minY+(maxY-minY)*(i/7)+Math.sin(t*.2+i)*5;
      mistRibbon(c,px,y,len,10+rnd()*15,.17+rnd()*.13,Math.sin(t*.36+i)*3);
    }
  }
  function water(c,w,h,t,y,x0,x1,count,seed){
    const rnd=live.rand(seed);for(let i=0;i<count;i++){
      const px=x0+rnd()*(x1-x0),py=y+rnd()*54,ln=34+rnd()*58,dy=Math.sin(t*.55+i)*3;
      c.strokeStyle='rgba(109,127,122,'+(.24+rnd()*.23)+')';c.lineWidth=1+rnd()*.7;c.beginPath();c.moveTo(px,py);c.bezierCurveTo(px+ln*.3,py-5+dy,px+ln*.65,py+5-dy,px+ln,py);c.stroke();
    }
  }
  function traveller(c,x,y,s,step,lean){
    s*=1.22;c.save();c.translate(x,y);c.scale(s,s);c.rotate(lean||0);
    c.fillStyle='rgba(34,38,42,.16)';c.beginPath();c.ellipse(0,29,18,4,0,0,TAU);c.fill();
    c.strokeStyle=C.k;c.lineCap='round';c.lineJoin='round';c.lineWidth=4.4;c.beginPath();c.moveTo(14,-28);c.lineTo(22,27);c.stroke();c.lineWidth=2.1;c.beginPath();c.moveTo(10,-10);c.lineTo(20,-1);c.stroke();
    c.fillStyle=C.k;c.beginPath();c.moveTo(-22,-24);c.quadraticCurveTo(0,-39,22,-24);c.quadraticCurveTo(0,-29,-22,-24);c.closePath();c.fill();c.beginPath();c.arc(0,-30,5.4,0,TAU);c.fill();
    c.beginPath();c.moveTo(-9,-20);c.quadraticCurveTo(-14,-5,-13,16);c.lineTo(-4,20);c.lineTo(5,17);c.quadraticCurveTo(12,4,10,-18);c.lineTo(0,-24);c.closePath();c.fill();
    c.strokeStyle='rgba(109,127,122,.65)';c.lineWidth=2;c.beginPath();c.moveTo(-8,-13);c.quadraticCurveTo(0,-7,7,-14);c.stroke();
    c.strokeStyle=C.k;c.lineWidth=3.2;c.beginPath();c.moveTo(-7,17);c.lineTo(-9+(step>0?5:-4),28);c.moveTo(4,17);c.lineTo(8-(step>0?4:5),28);c.stroke();
    c.fillStyle='rgba(168,50,42,.85)';c.beginPath();c.roundRect(-5,-2,11,4,2);c.fill();c.restore();
  }
  function tileRoof(c,x,y,w,hh,alpha){
    c.fillStyle='rgba(34,38,42,'+alpha+')';c.beginPath();c.moveTo(x-w*.58,y+hh*.42);c.quadraticCurveTo(x-w*.42,y-hh*.1,x,y-hh*.72);c.quadraticCurveTo(x+w*.44,y-hh*.13,x+w*.6,y+hh*.42);c.quadraticCurveTo(x+w*.25,y+hh*.25,x,y+hh*.36);c.quadraticCurveTo(x-w*.25,y+hh*.18,x-w*.58,y+hh*.42);c.closePath();c.fill();
    c.strokeStyle='rgba(233,225,207,.35)';c.lineWidth=1;
    for(let i=0;i<11;i++){const u=i/10,px=x+(u-.5)*w*.86,py=y-hh*.2+Math.sin(u*Math.PI)*hh*.28;c.beginPath();c.moveTo(x+(u-.5)*w*.13,y-hh*.63);c.quadraticCurveTo(px,y-hh*.32,px,y+hh*.31);c.stroke()}
    roofMarks(c,x,y,w,hh);
    c.strokeStyle='rgba(34,38,42,.82)';c.lineWidth=2.1;c.beginPath();c.moveTo(x-w*.58,y+hh*.42);c.quadraticCurveTo(x-w*.42,y-hh*.1,x,y-hh*.72);c.quadraticCurveTo(x+w*.44,y-hh*.13,x+w*.6,y+hh*.42);c.stroke();
    c.strokeStyle='rgba(109,127,122,.55)';c.lineWidth=1.2;for(let i=0;i<6;i++){const yy=y-hh*.2+i*hh*.1;c.beginPath();c.moveTo(x-w*.43+i*4,yy);c.quadraticCurveTo(x,yy+hh*.1,x+w*.44-i*4,yy);c.stroke()}
  }
  function gableRoof(c,x,y,w,hh,alpha){
    const peak=y-hh*.68,eave=y+hh*.3;
    c.fillStyle='rgba(34,38,42,'+alpha+')';c.beginPath();c.moveTo(x-w*.58,eave);c.quadraticCurveTo(x-w*.48,y-hh*.12,x-w*.22,peak);c.lineTo(x+w*.14,peak-hh*.03);c.quadraticCurveTo(x+w*.42,y-hh*.16,x+w*.57,eave+hh*.03);c.quadraticCurveTo(x+w*.26,y+hh*.18,x,y+hh*.27);c.quadraticCurveTo(x-w*.27,y+hh*.13,x-w*.58,eave);c.closePath();c.fill();
    c.strokeStyle='rgba(233,225,207,.30)';c.lineWidth=1.1;c.beginPath();c.moveTo(x-w*.22,peak);c.lineTo(x+w*.14,peak-hh*.03);c.stroke();
    for(let i=0;i<15;i++){const u=i/14,px=x+(u-.56)*w*.92,py=peak+hh*.18;c.strokeStyle='rgba(109,127,122,.30)';c.lineWidth=.8;c.beginPath();c.moveTo(x+(u-.5)*w*.36,py);c.quadraticCurveTo(px+(u-.5)*w*.25,py+hh*.24,px,eave+hh*.01);c.stroke()}
    for(let i=0;i<6;i++){const yy=peak+hh*.16+i*hh*.09;c.strokeStyle='rgba(34,38,42,.42)';c.lineWidth=1;c.beginPath();c.moveTo(x-w*.43,yy+hh*.03);c.quadraticCurveTo(x,yy+hh*.08,x+w*.43,yy);c.stroke()}
  }
  function hipRoof(c,x,y,w,hh,alpha){
    const top=y-hh*.64,eave=y+hh*.3;
    c.fillStyle='rgba(34,38,42,'+alpha+')';c.beginPath();c.moveTo(x-w*.58,eave);c.quadraticCurveTo(x-w*.52,y+hh*.02,x-w*.22,top);c.lineTo(x+w*.20,top+hh*.02);c.quadraticCurveTo(x+w*.50,y+hh*.02,x+w*.58,eave);c.quadraticCurveTo(x+w*.25,y+hh*.20,x,y+hh*.29);c.quadraticCurveTo(x-w*.25,y+hh*.20,x-w*.58,eave);c.closePath();c.fill();
    c.strokeStyle='rgba(233,225,207,.28)';c.lineWidth=1.1;c.beginPath();c.moveTo(x-w*.22,top);c.lineTo(x+w*.20,top+hh*.02);c.stroke();
    for(let i=0;i<14;i++){const u=i/13,px=x+(u-.5)*w*.92,py=top+hh*.18+Math.sin(u*Math.PI)*hh*.12;c.strokeStyle='rgba(109,127,122,.28)';c.lineWidth=.8;c.beginPath();c.moveTo(x+(u-.5)*w*.32,top+hh*.08);c.quadraticCurveTo(px+(u-.5)*w*.16,py,eave+(u-.5)*w*.88,eave+hh*.01);c.stroke()}
    for(let i=0;i<6;i++){const yy=top+hh*.17+i*hh*.09;c.strokeStyle='rgba(34,38,42,.40)';c.lineWidth=1;c.beginPath();c.moveTo(x-w*.45+i*3,yy);c.quadraticCurveTo(x,yy+hh*.07,x+w*.45-i*3,yy);c.stroke()}
  }
  function house(c,x,y,w,hh,seed,style){
    const far=seed<224,mid=seed<227,wa=far?.66:mid?.78:.9,oa=far?.55:mid?.72:.84;
    c.fillStyle='rgba(34,38,42,.12)';c.beginPath();c.ellipse(x+8,y+hh+8,w*.46,hh*.08,0,0,TAU);c.fill();
    c.fillStyle='rgba(233,225,207,'+wa+')';c.fillRect(x-w*.34,y+10,w*.68,hh);c.strokeStyle='rgba(34,38,42,'+oa+')';c.lineWidth=1.8;c.strokeRect(x-w*.34,y+10,w*.68,hh);
    c.fillStyle='rgba(34,38,42,'+oa+')';c.fillRect(x-w*.34,y+10,4,hh);c.fillRect(x+w*.34-4,y+10,4,hh);c.fillRect(x-w*.27,y+hh*.58,w*.54,3);
    for(let i=0;i<2;i++){const wx=x-w*.21+i*w*.27,wy=y+hh*.22;c.fillStyle='rgba(109,127,122,.24)';c.fillRect(wx,wy,w*.16,hh*.25);c.strokeRect(wx,wy,w*.16,hh*.25);c.beginPath();c.moveTo(wx+w*.08,wy);c.lineTo(wx+w*.08,wy+hh*.25);c.stroke()}
    if(style===1)gableRoof(c,x,y,w,hh*.78,.86);else if(style===2)hipRoof(c,x,y,w,hh*.78,.86);else tileRoof(c,x,y,w,hh*.78,.86);
    if(seed%2===0){c.fillStyle='rgba(34,38,42,.7)';c.fillRect(x+w*.22,y-hh*.46,4,hh*.35)}
  }
  function bridge(c,x,y,w){
    c.fillStyle='rgba(233,225,207,.85)';c.beginPath();c.moveTo(x-40,y);c.quadraticCurveTo(x+w*.5,y-78,x+w+40,y);c.lineTo(x+w+40,y+25);c.quadraticCurveTo(x+w*.5,y-32,x-40,y+25);c.closePath();c.fill();
    c.strokeStyle='rgba(34,38,42,.78)';c.lineWidth=4;c.beginPath();c.moveTo(x-36,y);c.quadraticCurveTo(x+w*.5,y-78,x+w+36,y);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(x+22,y+18);c.quadraticCurveTo(x+w*.5,y-35,x+w-22,y+18);c.stroke();
    for(let i=0;i<9;i++){const u=i/9,px=x+u*w,py=y-38*Math.sin(u*Math.PI);c.strokeStyle='rgba(34,38,42,.68)';c.lineWidth=2.4;c.beginPath();c.moveTo(px,py);c.lineTo(px,py-33);c.stroke();c.lineWidth=1.1;c.beginPath();c.moveTo(px-2,py-28);c.lineTo(px+8,py-20);c.stroke()}
    c.strokeStyle='rgba(109,127,122,.46)';c.lineWidth=1.3;c.beginPath();c.moveTo(x-22,y+31);c.quadraticCurveTo(x+w*.5,y-22,x+w+22,y+31);c.stroke();
    for(let i=0;i<16;i++){const u=(i+.5)/16,px=x+u*w,py=y-44*Math.sin(u*Math.PI)+7;c.strokeStyle='rgba(34,38,42,.28)';c.lineWidth=1;c.beginPath();c.moveTo(px-8,py+8);c.lineTo(px+8,py-4);c.stroke()}
    for(let i=0;i<3;i++){const px=x+40+i*w*.42;c.fillStyle='rgba(34,38,42,.28)';c.fillRect(px-12,y+10,24,34);c.fillStyle='rgba(233,225,207,.30)';c.fillRect(px-7,y+15,6,24)}
  }
  function cliff(c,x,y,w,h,seed,dark){
    const rnd=live.rand(seed),prof=[.12,.48,.36,.72,.56,.9,.68,.84,.58,.74,.42,.28,.1],pts=[],x0=x-w*.53,x1=x+w*.53;
    for(let i=0;i<prof.length;i++){const u=i/(prof.length-1);pts.push([x0+u*(x1-x0),y+h*(1-prof[i])+(rnd()-.5)*h*.035])}
    const shape=()=>{c.beginPath();c.moveTo(x0,y+h);for(const q of pts)c.lineTo(q[0],q[1]);c.lineTo(x1,y+h);c.closePath()};
    shape();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(34,38,42,'+(dark?.72:.52)+')');g.addColorStop(.35,'rgba(49,63,63,'+(dark?.62:.46)+')');g.addColorStop(.72,'rgba(86,105,101,'+(dark?.36:.28)+')');g.addColorStop(1,'rgba(233,225,207,0)');c.fillStyle=g;c.fill();
    c.save();shape();c.clip();
    for(let i=0;i<96;i++){
      const u=rnd(),px=x0+u*(x1-x0),py=y+h*(.08+rnd()*.76),len=h*(.05+rnd()*.11),lean=(u-.5)*w*.15+(rnd()-.5)*w*.07,isLight=i%5===0;
      for(let k=0;k<3;k++){
        const ox=(k-1)*(1+rnd()*.8),oy=(rnd()-.5)*1.6,al=(.09+rnd()*.2)*(isLight?.8:1)*(1-k*.16);
        c.strokeStyle=isLight?'rgba(233,225,207,'+al+')':'rgba(34,38,42,'+al+')';c.lineWidth=.55+rnd()*.9;c.lineCap='round';
        c.beginPath();c.moveTo(px+ox,py+oy);c.quadraticCurveTo(px+lean*.38+ox*.5,py+len*.52,px+lean+ox*1.5,py+len);c.stroke();
      }
    }
    for(let i=0;i<22;i++){
      let px=x0+rnd()*(x1-x0),py=y+h*(.12+rnd()*.56);c.strokeStyle='rgba(2,8,12,'+(.34+rnd()*.32)+')';c.lineWidth=1+rnd()*1.5;c.beginPath();c.moveTo(px,py);
      for(let k=0;k<4;k++){px+=(rnd()-.5)*w*.045;py+=h*(.04+rnd()*.06);c.lineTo(px,py)}c.stroke();
    }
    for(let i=0;i<24;i++){
      const px=x0+rnd()*(x1-x0),py=y+h*(.1+rnd()*.62),ln=8+rnd()*30;
      c.strokeStyle='rgba(233,225,207,'+(.08+rnd()*.16)+')';c.lineWidth=.7+rnd()*1.1;c.beginPath();c.moveTo(px,py);c.lineTo(px+(rnd()-.5)*w*.05,py+ln);c.stroke();
    }
    for(let i=0;i<18;i++){
      const yy=y+h*(.16+i*.038),px=x0+rnd()*w*.7,ln=w*(.18+rnd()*.42);
      c.strokeStyle='rgba(34,38,42,'+(.18+rnd()*.2)+')';c.lineWidth=1+rnd()*1.6;c.beginPath();c.moveTo(px,yy);c.quadraticCurveTo(px+ln*.5,yy+h*.028,px+ln,yy-h*.012);c.stroke();
    }
    const mf=c.createLinearGradient(0,y+h*.64,0,y+h);mf.addColorStop(0,'rgba(233,225,207,0)');mf.addColorStop(1,'rgba(233,225,207,.86)');c.fillStyle=mf;c.fillRect(x0,y+h*.64,x1-x0,h*.36);
    c.restore();
    for(let i=1;i<pts.length;i++){
      c.strokeStyle='rgba(233,225,207,.38)';c.lineWidth=1.7;c.beginPath();c.moveTo(pts[i-1][0],pts[i-1][1]);c.lineTo(pts[i][0],pts[i][1]);c.stroke();
    }
    for(let i=0;i<18;i++){
      const q=pts[1+Math.floor(rnd()*(pts.length-2))],ln=8+rnd()*22;
      c.strokeStyle='rgba(233,225,207,'+(.18+rnd()*.25)+')';c.lineWidth=1+rnd();c.beginPath();c.moveTo(q[0],q[1]+2);c.lineTo(q[0]+(rnd()-.5)*12,q[1]+ln);c.stroke();
    }
  }
  function waterfallStatic(c,w,h,off){
    cliff(c,715,70,280,560,71,true);cliff(c,1135,100,250,530,99,true);
    for(let k=0;k<5;k++){
      const yy=128+k*94,cx=875+(k%2?18:-12),rnd=live.rand(300+k);
      c.fillStyle='rgba(233,225,207,.94)';c.beginPath();c.ellipse(cx,yy+68,72-k*3,12,0,0,TAU);c.fill();
      c.strokeStyle='rgba(34,38,42,.32)';c.lineWidth=1.4;c.stroke();
      for(let i=0;i<14;i++){
        const px=cx-60+i*9.2+(rnd()-.5)*4,py=yy-26+rnd()*12,len=68+rnd()*24;
        c.strokeStyle='rgba(34,38,42,.18)';c.lineWidth=2.1;c.beginPath();c.moveTo(px+1.2,py);c.bezierCurveTo(px-8+1.2,py+len*.36,px+8+1.2,py+len*.68,px-2+1.2,py+len);c.stroke();
        c.strokeStyle='rgba(244,239,226,'+(.48+.36*rnd())+')';c.lineWidth=.7+.8*rnd();c.beginPath();c.moveTo(px,py);c.bezierCurveTo(px-8,py+len*.34,px+8,py+len*.68,px-2,py+len);c.stroke();
        c.strokeStyle='rgba(255,252,242,'+(.28+.24*rnd())+')';c.lineWidth=.5+.55*rnd();c.beginPath();c.moveTo(px-3,py+8);c.bezierCurveTo(px-10,py+len*.4,px+4,py+len*.7,px-5,py+len-4);c.stroke();
      }
      for(let q=0;q<16;q++){
        const px=cx-66+rnd()*132,py=yy+61+rnd()*22,rr=1.4+rnd()*3.2;
        c.fillStyle='rgba(244,239,226,'+(.28+.34*rnd())+')';c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();
      }
      for(let q=0;q<5;q++){
        const px=cx-56+q*26,py=yy+66+Math.sin(q*1.7)*3;
        c.strokeStyle='rgba(244,239,226,.42)';c.lineWidth=1.1;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px-8,py-7,px,py-12);c.stroke();
      }
    }
    boulder(c,636,592,120,64,311,.45,true);boulder(c,1164,590,136,72,333,.50,true);smallPine(c,620,188,116,41);smallPine(c,1168,214,132,43);
    for(let i=0;i<18;i++){const px=795+i*21;c.strokeStyle='rgba(109,127,122,'+(.16+i%3*.05)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(px,116+(i%4)*5);c.quadraticCurveTo(px-14,124+(i%4)*5,px-18,132+(i%4)*5);c.stroke()}
  }
  function pavilion(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='rgba(34,38,42,.16)';c.beginPath();c.ellipse(0,174,226,28,0,0,TAU);c.fill();
    c.fillStyle='rgba(233,225,207,.94)';c.fillRect(-204,126,408,26);c.strokeStyle='rgba(34,38,42,.74)';c.lineWidth=3;c.strokeRect(-204,126,408,26);
    for(let k=0;k<3;k++){c.fillStyle='rgba(207,196,171,.82)';c.fillRect(-90-k*12,152+k*16,180+k*24,12);c.strokeStyle='rgba(34,38,42,.48)';c.lineWidth=1.4;c.strokeRect(-90-k*12,152+k*16,180+k*24,12)}
    for(const px of [-176,-65,65,176]){c.fillStyle='rgba(78,71,59,.86)';c.fillRect(px-9,-74,18,202);c.strokeStyle='rgba(34,38,42,.82)';c.lineWidth=2.2;c.strokeRect(px-9,-74,18,202);c.fillStyle='rgba(233,225,207,.26)';c.fillRect(px-5,-66,4,184)}
    for(let k=0;k<7;k++){const px=-155+k*52;c.strokeStyle='rgba(34,38,42,.58)';c.lineWidth=3;c.beginPath();c.moveTo(px,44);c.lineTo(px,116);c.stroke();c.lineWidth=1.3;c.beginPath();c.moveTo(px-22,72);c.lineTo(px+22,72);c.stroke()}
    tileRoof(c,0,-94,454,130,.86);tileRoof(c,0,-155,330,94,.76);
    c.strokeStyle='rgba(34,38,42,.86)';c.lineWidth=4;c.beginPath();c.moveTo(-232,-68);c.quadraticCurveTo(-170,-102,0,-190);c.quadraticCurveTo(170,-102,232,-68);c.stroke();
    for(const side of [-1,1]){c.beginPath();c.moveTo(side*225,-70);c.quadraticCurveTo(side*258,-65,side*262,-88);c.stroke();c.fillStyle='rgba(34,38,42,.7)';c.beginPath();c.arc(side*262,-92,6,0,TAU);c.fill()}
    c.fillStyle='rgba(168,50,42,.72)';c.beginPath();c.roundRect(-110,-25,18,42,4);c.fill();c.restore();
  }
  function boatman(c,x,y,s,lean,pole){
    c.save();c.translate(x,y);c.scale(s,s);c.rotate(lean||0);c.fillStyle=C.k;c.beginPath();c.moveTo(-12,-29);c.quadraticCurveTo(0,-39,13,-29);c.quadraticCurveTo(0,-32,-12,-29);c.closePath();c.fill();c.beginPath();c.arc(0,-33,4,0,TAU);c.fill();c.beginPath();c.moveTo(-6,-25);c.quadraticCurveTo(-11,-4,-7,13);c.lineTo(7,13);c.quadraticCurveTo(10,-6,5,-24);c.closePath();c.fill();c.strokeStyle=C.k;c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(8,-20);c.lineTo(pole?27:18,-6);c.stroke();if(pole){c.lineWidth=1.8;c.beginPath();c.moveTo(24,-29);c.lineTo(30,20);c.stroke()}c.restore();
  }
  function boat(c,x,y,s,kind,t){
    c.save();c.translate(x,y+Math.sin(t*.72+x*.008)*3*s);c.rotate(Math.sin(t*.5+x*.004)*.012);c.scale(s,s);
    c.fillStyle='rgba(34,38,42,.17)';c.beginPath();c.ellipse(0,28,110,17,0,0,TAU);c.fill();
    if(kind===2){
      for(let i=0;i<7;i++){c.strokeStyle='rgba(75,65,50,'+(.64-i*.035)+')';c.lineWidth=8;c.beginPath();c.moveTo(-98,14-i*4);c.quadraticCurveTo(0,34-i*3,101,12-i*4);c.stroke();c.strokeStyle='rgba(233,225,207,.28)';c.lineWidth=1;c.beginPath();c.moveTo(-94,10-i*4);c.quadraticCurveTo(0,27-i*3,96,9-i*4);c.stroke()}
      for(let i=0;i<4;i++){c.strokeStyle='rgba(34,38,42,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-76+i*47,-23);c.lineTo(-72+i*47,22);c.stroke()}
      for(let i=0;i<5;i++){c.strokeStyle='rgba(109,127,122,.25)';c.lineWidth=1;c.beginPath();c.moveTo(-86+i*39,-6);c.lineTo(-58+i*41,16);c.stroke()}
      boatman(c,52,-22,1.05,-.08,true);
    }else{
      c.fillStyle='rgba(34,38,42,.70)';c.beginPath();c.moveTo(-112,-6);c.quadraticCurveTo(-68,35,96,20);c.quadraticCurveTo(120,19,137,-10);c.quadraticCurveTo(80,5,-92,-16);c.closePath();c.fill();
      c.strokeStyle='rgba(233,225,207,.42)';c.lineWidth=2;c.beginPath();c.moveTo(-96,-4);c.quadraticCurveTo(0,22,122,-8);c.stroke();
      for(let i=0;i<8;i++){const px=-76+i*23;c.strokeStyle='rgba(233,225,207,.18)';c.lineWidth=.8;c.beginPath();c.moveTo(px,-2);c.lineTo(px+8,20);c.stroke()}
      if(kind===0){c.strokeStyle=C.k;c.lineWidth=4.5;c.beginPath();c.moveTo(10,-9);c.lineTo(4,-112);c.stroke();c.fillStyle='rgba(233,225,207,.82)';c.beginPath();c.moveTo(8,-110);c.quadraticCurveTo(58,-80,74,-20);c.quadraticCurveTo(34,-30,8,-16);c.closePath();c.fill();c.strokeStyle='rgba(34,38,42,.68)';c.lineWidth=1.5;c.stroke();for(let i=0;i<5;i++){c.strokeStyle='rgba(109,127,122,.42)';c.lineWidth=1;c.beginPath();c.moveTo(10,-100+i*15);c.quadraticCurveTo(42,-86+i*12,66,-24+i*2);c.stroke()}}
      if(kind===1){c.strokeStyle=C.k;c.lineWidth=3;c.beginPath();c.moveTo(-42,-8);c.lineTo(-102,-48);c.stroke();c.beginPath();c.moveTo(-42,-8);c.lineTo(-112,18);c.stroke()}
      boatman(c,50,-16,1.05,.04,kind===1);
    }
    if(kind===0){c.fillStyle='rgba(98,82,61,.78)';c.beginPath();c.roundRect(-48,-11,34,26,4);c.fill();c.strokeStyle='rgba(34,38,42,.62)';c.lineWidth=1.2;c.stroke();for(let i=0;i<3;i++){c.beginPath();c.moveTo(-44,-6+i*7);c.lineTo(-19,-6+i*7);c.stroke()}}
    if(kind===2){for(let i=0;i<3;i++){const bx=-36+i*34;c.fillStyle='rgba(109,127,122,.54)';c.beginPath();c.ellipse(bx,-12,10,7,-.12,0,TAU);c.fill();c.strokeStyle='rgba(34,38,42,.55)';c.lineWidth=1;c.beginPath();c.arc(bx,-12,6,0,TAU);c.stroke()}}
    c.fillStyle='rgba(168,50,42,.72)';c.beginPath();c.arc(92,-28,5,0,TAU);c.fill();c.strokeStyle='rgba(34,38,42,.55)';c.lineWidth=1.2;c.beginPath();c.moveTo(92,-36);c.lineTo(92,-24);c.stroke();
    c.strokeStyle='rgba(233,225,207,.64)';c.lineWidth=2;c.beginPath();c.ellipse(0,26,120,16,0,0,TAU);c.stroke();c.restore();
  }
  function pineBranch(c,x,y,dx,dy,len,seed,t,fanCount){
    const rnd=live.rand(seed),ang=Math.atan2(dy,dx),ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len;
    c.strokeStyle='rgba(34,38,42,.83)';c.lineCap='round';c.lineWidth=6+rnd()*3;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+dx*.35+12,y+dy*.3-8,ex-dx*.2,ey-dy*.18,ex,ey);c.stroke();
    c.strokeStyle='rgba(109,127,122,.38)';c.lineWidth=1.3;c.beginPath();c.moveTo(x+2,y+2);c.bezierCurveTo(x+dx*.4+17,y+dy*.35-6,ex-dx*.22,ey-dy*.18+3,ex+3,ey+3);c.stroke();
    for(let q=0;q<fanCount;q++){
      const a=ang-.9+q/fanCount*1.8+Math.sin(t*.35+q)*.035,rr=14+rnd()*25;
      c.strokeStyle='rgba(34,38,42,'+(.56+rnd()*.34)+')';c.lineWidth=.7+rnd()*.9;c.beginPath();c.moveTo(ex,ey);c.quadraticCurveTo(ex+Math.cos(a)*rr*.6,ey+Math.sin(a)*rr*.6-4,ex+Math.cos(a)*rr,ey+Math.sin(a)*rr);c.stroke();
      if(q%3===0)leaf(c,ex+Math.cos(a)*rr*.58,ey+Math.sin(a)*rr*.58,17,a,.42,0);
    }
    c.fillStyle='rgba(34,38,42,.72)';c.beginPath();c.arc(x,y,5.8,0,TAU);c.fill();c.fillStyle='rgba(109,127,122,.78)';c.beginPath();c.arc(x-1,y-1,2.2,0,TAU);c.fill();
  }
  function birds(c,x,y,count,seed,spread,alpha){
    const rnd=live.rand(seed);for(let i=0;i<count;i++){
      const px=x+(rnd()-.5)*spread,py=y+(rnd()-.5)*spread*.22,s=5+rnd()*7;
      c.strokeStyle='rgba(34,38,42,'+(alpha*(.6+rnd()*.4))+')';c.lineWidth=.8+rnd()*1.1;c.lineCap='round';
      c.beginPath();c.moveTo(px-s,py);c.quadraticCurveTo(px-s*.38,py-s*.62,px,py);c.quadraticCurveTo(px+s*.38,py-s*.58,px+s,py);c.stroke();
    }
  }
  function boulder(c,x,y,w,hh,seed,alpha,paperCut){
    const rnd=live.rand(seed);c.fillStyle='rgba(34,38,42,'+(alpha||.48)+')';c.beginPath();c.moveTo(x-w*.5,y+hh*.25);c.lineTo(x-w*.32,y-hh*.42);c.lineTo(x+w*.04,y-hh*.55);c.lineTo(x+w*.38,y-hh*.22);c.lineTo(x+w*.52,y+hh*.28);c.closePath();c.fill();
    for(let i=0;i<13;i++){const px=x+(rnd()-.5)*w*.78,py=y+(rnd()-.4)*hh;c.strokeStyle='rgba(233,225,207,'+(.08+rnd()*.15)+')';c.lineWidth=.7+rnd();c.beginPath();c.moveTo(px,py);c.lineTo(px+(rnd()-.5)*w*.24,py+hh*(.15+rnd()*.38));c.stroke()}
    c.strokeStyle='rgba(109,127,122,.35)';c.lineWidth=1.2;for(let i=0;i<4;i++){const px=x-w*.25+i*w*.16;c.beginPath();c.moveTo(px,y-hh*.22);c.quadraticCurveTo(px+w*.11,y-hh*.32,px+w*.16,y-hh*.12);c.stroke()}
    if(paperCut){c.fillStyle='rgba(233,225,207,.88)';c.beginPath();c.ellipse(x-w*.26,y+hh*.23,w*.28,hh*.14,.06,0,TAU);c.fill()}
  }
  function pathStones(c,x0,x1,y,count,seed){
    const rnd=live.rand(seed);for(let i=0;i<count;i++){
      const u=i/Math.max(1,count-1),px=mix(x0,x1,u),py=y-Math.sin(u*Math.PI)*43+(rnd()-.5)*16;
      c.fillStyle='rgba(109,127,122,'+(.16+rnd()*.14)+')';c.beginPath();c.ellipse(px,py,7+rnd()*10,2.2+rnd()*2.8,(rnd()-.5)*.22,0,TAU);c.fill();
      c.strokeStyle='rgba(34,38,42,'+(.18+rnd()*.16)+')';c.lineWidth=.7;c.beginPath();c.moveTo(px-8,py+.5);c.lineTo(px+8,py-.5);c.stroke();
    }
  }
  function smallPine(c,x,y,hh,seed){
    const rnd=live.rand(seed);c.strokeStyle='rgba(34,38,42,.70)';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-10,y-hh*.48,x+7,y-hh);c.stroke();
    for(let q=0;q<7;q++){const yy=y-hh*(.24+q*.1),side=q%2?1:-1,len=hh*(.24-q*.013);pineBranch(c,x+side*2,yy,side*len,-len*.28,len,seed+q,0,10)}
    c.fillStyle='rgba(109,127,122,.35)';c.beginPath();c.ellipse(x-3,y+5,hh*.16,4,.03,0,TAU);c.fill();
  }
  function roofMarks(c,x,y,w,hh){
    c.strokeStyle='rgba(34,38,42,.22)';c.lineWidth=1;for(let i=0;i<18;i++){
      const u=(i+.5)/18,px=x+(u-.5)*w*.86,top=y-hh*.58+Math.sin(u*Math.PI)*hh*.16,bot=y+hh*.30;c.beginPath();c.moveTo(x+(u-.5)*w*.14,top);c.quadraticCurveTo(px,top+hh*.22,px,bot);c.stroke();
    }
    for(let i=0;i<7;i++){const yy=y-hh*.28+i*hh*.095;c.strokeStyle='rgba(109,127,122,.25)';c.lineWidth=.8;c.beginPath();c.moveTo(x-w*.44,yy);c.quadraticCurveTo(x,yy+hh*.12,x+w*.44,yy);c.stroke()}
  }
  function sun(c,x,y,r,k){
    const g=c.createRadialGradient(x-r*.2,y-r*.2,3,x,y,r);g.addColorStop(0,'rgba(168,50,42,.66)');g.addColorStop(.72,'rgba(168,50,42,.44)');g.addColorStop(1,'rgba(168,50,42,.08)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    c.strokeStyle='rgba(168,50,42,.36)';c.lineWidth=2;c.setLineDash([18,7,42,9]);c.beginPath();c.arc(x,y,r+7,0,TAU);c.stroke();c.setLineDash([]);
  }
  const HOUSES2=[
    {x:646,y:310,w:66,hh:80,seed:221,roof:0,group:0},{x:706,y:300,w:62,hh:76,seed:222,roof:1,group:0},{x:766,y:318,w:74,hh:88,seed:223,roof:2,group:0},
    {x:838,y:362,w:94,hh:110,seed:224,roof:1,group:1},{x:916,y:378,w:102,hh:120,seed:225,roof:0,group:1},{x:982,y:368,w:88,hh:104,seed:226,roof:2,group:1},
    {x:1084,y:428,w:146,hh:168,seed:227,roof:2,group:2},{x:1190,y:448,w:110,hh:126,seed:228,roof:1,group:2}
  ];
  function splinePts(cps,count){
    const out=[];for(let i=0;i<count;i++){const u=i/(count-1)*(cps.length-1),k=Math.min(cps.length-2,Math.floor(u)),f=u-k,p0=cps[Math.max(0,k-1)],p1=cps[k],p2=cps[k+1],p3=cps[Math.min(cps.length-1,k+2)],f2=f*f,f3=f2*f,q=(a,b,c,d)=>.5*(2*b+(-a+c)*f+(2*a-5*b+4*c-d)*f2+(-a+3*b-3*c+d)*f3);out.push([q(p0[0],p1[0],p2[0],p3[0]),q(p0[1],p1[1],p2[1],p3[1])])}return out;
  }
  function pineLimb(c,ctrl,w0,w1,seed,bark){
    const pts=splinePts(ctrl,Math.max(18,(ctrl.length-1)*10)),lp=[],rp=[],ws=[];
    for(let i=0;i<pts.length;i++){const t=i/(pts.length-1),a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],p=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,sw=(mix(w0,w1,t)+Math.sin(t*15+seed)*w0*.07+Math.sin(t*31+seed*.7)*w0*.025)*.5;ws.push(sw);lp.push([p[0]+nx*sw,p[1]+ny*sw]);rp.push([p[0]-nx*sw,p[1]-ny*sw])}
    const path=()=>{c.beginPath();c.moveTo(lp[0][0],lp[0][1]);for(let i=1;i<lp.length;i++)c.lineTo(lp[i][0],lp[i][1]);for(let i=rp.length-1;i>=0;i--)c.lineTo(rp[i][0],rp[i][1]);c.closePath()};
    path();c.fillStyle='rgba(34,38,42,.86)';c.fill();c.save();path();c.clip();const rnd=live.rand(seed);
    for(let i=0;i<bark;i++){const j=2+Math.floor(rnd()*(pts.length-6)),p=pts[j],q=pts[Math.min(pts.length-1,j+2)],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,nx=-uy,ny=ux,off=(rnd()-.5)*ws[j]*1.5,x=p[0]+nx*off,y=p[1]+ny*off,len=(8+rnd()*24)*(.7+Math.min(1,ws[j]/10));c.strokeStyle=i%4===0?'rgba(233,225,207,'+(.12+rnd()*.12)+')':'rgba(9,14,16,'+(.28+rnd()*.32)+')';c.lineWidth=.7+rnd()*1.5;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+ux*len*.45+nx*(rnd()-.5)*3,y+uy*len*.45+ny*(rnd()-.5)*3,x+ux*len,y+uy*len);c.stroke()}
    c.restore();c.strokeStyle='rgba(233,225,207,.19)';c.lineWidth=1.1;c.beginPath();for(let i=2;i<lp.length-2;i++)i===2?c.moveTo(lp[i][0],lp[i][1]):c.lineTo(lp[i][0],lp[i][1]);c.stroke();
  }
  function needlePad(c,x,y,rx,ry,seed){
    const rnd=live.rand(seed);c.save();c.translate(x,y);
    c.fillStyle='rgba(34,38,42,.18)';for(let q=0;q<5;q++){c.beginPath();c.ellipse(-rx*.64+q*rx*.32,(q%2)*ry*.15,rx*.35,ry*.5,0,0,TAU);c.fill()}
    for(let f=0;f<6;f++){const fx=-rx*.7+f*(rx*1.4/5),fy=ry*.12+Math.sin(f*1.9+seed)*ry*.17;for(let k=0;k<12;k++){const a=-Math.PI*.97+k/11*Math.PI*.94+(rnd()-.5)*.14,len=ry*(1.85+rnd()*.95)+rx*.05;c.strokeStyle=(k%4===0?'rgba(109,127,122,':'rgba(34,38,42,')+(.42+rnd()*.36)+')';c.lineWidth=.65+rnd()*.8;c.lineCap='round';c.beginPath();c.moveTo(fx+(rnd()-.5)*rx*.06,fy);c.quadraticCurveTo(fx+Math.cos(a)*len*.55,fy+Math.sin(a)*len*.55-ry*.16,fx+Math.cos(a)*len,fy+Math.sin(a)*len);c.stroke()}}
    for(let k=0;k<18;k++){const fx=-rx*.82+rnd()*rx*1.64,fy=ry*.14+rnd()*ry*.22,a=Math.PI*.1+rnd()*Math.PI*.8,len=ry*(.55+rnd()*.65);c.strokeStyle=(k%5===0?'rgba(109,127,122,':'rgba(34,38,42,')+(.35+rnd()*.32)+')';c.lineWidth=.55+rnd()*.65;c.lineCap='round';c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+Math.cos(a)*len,fy+Math.sin(a)*len);c.stroke()}
    c.strokeStyle='rgba(34,38,42,.34)';c.lineWidth=1.2;c.beginPath();c.ellipse(0,ry*.28,rx*.68,ry*.26,0,0,Math.PI);c.stroke();c.restore();
  }
  function drawCliffPine(c){
    const roots=[[[1034,443],[1096,458],[1162,488],[1218,512]],[[1028,446],[980,473],[910,498],[858,520]],[[1038,448],[1014,492],[1046,536]],[[1020,443],[928,450],[854,468],[806,492]],[[1046,448],[1110,464],[1170,470]],[[1030,452],[974,491],[932,532]],[[1038,445],[1070,430],[1120,425]]];
    for(let i=0;i<roots.length;i++)pineLimb(c,roots[i],16-i%3*2,2.6,820+i,13);
    const branches=[[[922,335],[1005,272],[1074,188]],[[864,282],[752,246],[654,252]],[[978,374],[1060,340],[1130,286]],[[884,356],[820,378],[764,392]],[[780,215],[804,158],[858,138]]];
    for(let i=0;i<branches.length;i++)pineLimb(c,branches[i],15-i%2*2,3.2,860+i,20);
    pineLimb(c,[[1034,447],[996,398],[936,350],[878,290],[822,232],[782,184],[738,142]],38,11,780,76);
    for(const k of [[1008,410,7],[932,342,9],[850,268,6],[788,202,5]]){c.fillStyle='rgba(10,15,17,.72)';c.beginPath();c.ellipse(k[0],k[1],k[2],k[2]*.72,-.4,0,TAU);c.fill();c.strokeStyle='rgba(233,225,207,.15)';c.lineWidth=1.2;c.beginPath();c.ellipse(k[0],k[1],k[2]*1.45,k[2],-.4,0,TAU);c.stroke()}
    const pads=[[738,134,66,14,7001],[858,138,66,14,7002],[654,252,76,15,7003],[728,242,64,14,7004],[840,242,66,14,7005],[960,212,76,15,7006],[1074,184,72,15,7007],[1036,332,74,15,7008],[1130,286,64,14,7009],[860,362,70,15,7010],[764,390,68,14,7011],[948,356,62,13,7012]];
    for(const p of pads)needlePad(c,p[0],p[1],p[2],p[3],p[4]);
  }

  function base(n,c,w,h,off){
    paper(c,w,h);
    if(n===1){mountainField(c,w,h,off,[[38,90,555,310]]);mistGap(c,[38,86,560,440]);bamboo(c,1040,612,320,11,off);for(let i=0;i<11;i++){const x=500+i*62, y=height(off+x,2)+25;for(let k=0;k<5;k++){c.strokeStyle='rgba(34,38,42,.18)';c.lineWidth=1;c.beginPath();c.moveTo(x+Math.random()*2,y);c.lineTo(x+(k-2)*8,y+45+k*9);c.stroke()}}}
    if(n===2){mountainField(c,w,h,off,[[34,80,470,285]]);mistGap(c,[34,76,474,420]);for(const h of HOUSES2)if(h.group===0)house(c,h.x,h.y,h.w,h.hh,h.seed,h.roof);for(const h of HOUSES2)if(h.group===1)house(c,h.x,h.y,h.w,h.hh,h.seed,h.roof);bridge(c,600,470,510);for(const h of HOUSES2)if(h.group===2)house(c,h.x,h.y,h.w,h.hh,h.seed,h.roof);pathStones(c,520,650,493,13,202);for(let i=0;i<18;i++){const px=640+i*30,py=442+Math.sin(i*.5)*4;c.strokeStyle='rgba(233,225,207,.52)';c.lineWidth=1.1;c.beginPath();c.moveTo(px,py);c.lineTo(px+13,py+4);c.stroke()}bamboo(c,530,610,270,33,off);reeds(c,1050,612,28,9,0);smallPine(c,1180,360,112,211)}
    if(n===3){mountainField(c,w,h,off,[[34,80,456,310]]);mistGap(c,[34,70,468,565]);for(let i=0;i<24;i++){const x=560+i*22,y=595-Math.sin(i/23*Math.PI)*36;c.fillStyle='rgba(109,127,122,'+(.17+(i%3)*.06)+')';c.beginPath();c.ellipse(x,y,18,4,Math.sin(i)*.1,0,TAU);c.fill()}bamboo(c,500,620,355,53,off);smallPine(c,1010,420,140,351);for(let i=0;i<5;i++){const x=880+i*45;c.fillStyle='rgba(34,38,42,.7)';c.beginPath();c.moveTo(x,360+i*6);c.lineTo(x+28,338+i*6);c.lineTo(x+10,369+i*6);c.closePath();c.fill()}boulder(c,1125,594,142,66,303,.45,true);smallPine(c,1172,410,126,304);pathStones(c,560,1110,594,19,315);for(let i=0;i<22;i++){const px=550+i*25,py=558+Math.sin(i*.8)*19;c.fillStyle='rgba(34,38,42,.24)';c.beginPath();c.moveTo(px,py);c.lineTo(px+5,py-17-i%3*4);c.lineTo(px+8,py+1);c.closePath();c.fill()}}
    if(n===4){mountainField(c,w,h,off,[[34,74,460,300]]);mistGap(c,[34,70,466,420]);waterfallStatic(c,w,h,off)}
    if(n===5){mountainField(c,w,h,off,[[32,74,462,310]]);mistGap(c,[32,70,470,525]);for(let i=0;i<7;i++){const px=610+i*91;c.strokeStyle='rgba(34,38,42,.65)';c.lineWidth=3;c.beginPath();c.moveTo(px,630);c.lineTo(px+(i%2?5:-4),500-Math.sin(i*.8)*40);c.stroke();for(let k=0;k<4;k++)leaf(c,px+(k-2)*6,520-k*11,20,(k-1)*.45,.35,0)}pavilion(c,900,348,1.0);boulder(c,1190,594,132,66,403,.46,true);smallPine(c,1120,270,138,404);for(let i=0;i<16;i++){const px=670+i*34,py=574+Math.sin(i*.45)*10;c.strokeStyle='rgba(109,127,122,.22)';c.lineWidth=1.2;c.beginPath();c.moveTo(px,py);c.lineTo(px+17,py-2);c.stroke()}}
    if(n===6){mountainField(c,w,h,off,[[32,70,485,315]]);mistGap(c,[32,70,488,510]);cliff(c,1230,310,230,300,62,false);for(let i=0;i<4;i++){c.fillStyle='rgba(109,127,122,.24)';c.beginPath();c.ellipse(700+i*140,612-Math.sin(i)*10,90,8,0,0,TAU);c.fill()}for(let i=0;i<7;i++){const px=560+i*84;c.fillStyle='rgba(91,78,59,.80)';c.fillRect(px,590,52,10);c.strokeStyle='rgba(34,38,42,.48)';c.lineWidth=1;c.strokeRect(px,590,52,10);c.strokeStyle='rgba(34,38,42,.65)';c.lineWidth=4;c.beginPath();c.moveTo(px+42,592);c.lineTo(px+42,536-i%2*12);c.stroke()}boulder(c,1210,612,126,62,603,.45,true);reeds(c,1010,620,34,27,0)}
    if(n===7){mountainField(c,w,h,off,[[28,72,478,360]]);mistGap(c,[28,68,480,445]);cliff(c,930,260,590,390,77,true);drawCliffPine(c);for(let i=0;i<10;i++){const px=505+i*66,py=585+Math.sin(i*.6)*14;boulder(c,px,py,72,34,700+i,.38,true)}
    }
    if(n===8){for(let j=0;j<2;j++){const pts=[];for(let x=0;x<=w;x+=10)pts.push([x,height(off+x,j)+108]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.lineTo(w,h);c.lineTo(0,h);c.closePath();const g=c.createLinearGradient(0,380,0,h);g.addColorStop(0,'rgba(109,127,122,.13)');g.addColorStop(.5,'rgba(109,127,122,.06)');g.addColorStop(1,'rgba(109,127,122,0)');c.fillStyle=g;c.fill()}reeds(c,1110,610,28,121,0);mistGap(c,[42,104,650,430]);c.strokeStyle='rgba(34,38,42,.38)';c.lineWidth=3;c.beginPath();c.moveTo(788,602);c.quadraticCurveTo(862,622,944,594);c.stroke();c.lineWidth=1.2;c.strokeStyle='rgba(34,38,42,.46)';for(let i=0;i<5;i++){c.beginPath();c.moveTo(816+i*24,600+i%2*3);c.lineTo(822+i*25,585+i%2*4);c.stroke()}c.strokeStyle='rgba(109,127,122,.30)';for(let i=0;i<11;i++){const px=720+i*40,py=566+Math.sin(i*.4)*6;c.beginPath();c.moveTo(px,py);c.lineTo(px+26,py-4);c.stroke()}}
  }
  function cacheFor(n){
    let b=baseCache.get(n);if(b)return b;b=document.createElement('canvas');b.width=1280;b.height=720;const x=b.getContext('2d');base(n,x,1280,720,(n-1)*1280);baseCache.set(n,b);return b;
  }
  function sceneOverlay(c,n,w,h,t,off){
    const k=w/1280;
    if(n===1){mist(c,w,h,t,11,430,625);birds(c,760+Math.sin(t*.14)*24,156+Math.sin(t*.31)*8,6,111,128,.48);water(c,w,h,t,590,660,1140,11,2);traveller(c,1010*w/1280,525*h/720,Math.min(w/1280,h/720),Math.sin(t*2.2),Math.sin(t*1.4)*.025);for(let i=0;i<7;i++){const x=(580+i*84)*w/1280,y=(height(off+ (580+i*84),1)+120)*h/720;c.strokeStyle='rgba(109,127,122,'+(.16+Math.sin(t*.3+i)*.05)+')';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+44*k,y-9*h/720);c.stroke()}}
    if(n===2){mist(c,w,h,t,22,420,625);birds(c,552+Math.sin(t*.17)*18,168+Math.sin(t*.27)*6,4,222,92,.40);water(c,w,h,t,520,470,1210,13,5);for(let i=0;i<HOUSES2.length;i++){const hh=HOUSES2[i],hx=hh.x*w/1280,hy=(hh.y-hh.hh*.58)*h/720;for(let q=0;q<3;q++){const yy=hy-(6+q*15)*h/720+Math.sin(t*.5+i+q)*3*h/720;c.strokeStyle='rgba(109,127,122,'+(.18-q*.03)+')';c.lineWidth=1.15*k;c.beginPath();c.moveTo(hx+22*k,yy);c.quadraticCurveTo(hx+36*k,yy-10*h/720,hx+25*k,yy-19*h/720);c.stroke()}}traveller(c,570*w/1280,492*h/720,Math.min(k,h/720),Math.sin(t*2),.04)}
    if(n===3){mist(c,w,h,t,33,400,625);birds(c,740+Math.sin(t*.16)*32,205+Math.sin(t*.29)*9,5,333,120,.44);const p=state.travel/100,sx=(1080-180*p)*w/1280,sy=(255-105*Math.sin(p*Math.PI))*h/720;sun(c,sx,sy,48*k,p);for(let q=0;q<7;q++){const x=(520+q*86+p*120)*w/1280,y=(300+Math.sin(q*1.9)*62)*h/720;c.strokeStyle='rgba(34,38,42,.25)';c.beginPath();c.moveTo(x,y);c.lineTo(x+33*k,y-17*h/720);c.lineTo(x+14*k,y-23*h/720);c.stroke()}const tx=(535+p*540)*w/1280,ty=(590-Math.sin(p*Math.PI)*34)*h/720;water(c,w,h,t,548,500,1180,14,7);traveller(c,tx,ty,Math.min(k,h/720),Math.sin(t*2.4+p*9),Math.sin(t*1.5)*.025);for(let i=0;i<9;i++){const x=(540+((i*73)%520))*w/1280;if(Math.abs(x-tx)>40*k){c.fillStyle='rgba(168,50,42,'+(.12+(i%3)*.05)+')';c.beginPath();c.ellipse(x,592*h/720,8*k,2.4*k,0,0,TAU);c.fill()}}}
    if(n===4){mist(c,w,h,t,44,330,625);for(let k2=0;k2<5;k2++){const yy=(128+k2*94)*h/720,cx=(875+(k2%2?18:-12))*w/1280;for(let i=0;i<10;i++){const px=cx-58+i*12,phase=(t*(.42+i*.025)+i*.37)%1;const py=yy-26+phase*94;c.strokeStyle='rgba(233,225,207,'+(.25+.5*Math.sin(phase*Math.PI))+')';c.lineWidth=(1.2+i%3)*k;c.beginPath();c.moveTo(px*w/1280,py*h/720);c.lineTo((px-2+(i%2)*4)*w/1280,(py+38)*h/720);c.stroke()}for(let q=0;q<7;q++){const px=cx-60+((q*27+t*15)%120),py=yy+66+Math.sin(t*1.5+q)*3;c.fillStyle='rgba(233,225,207,'+(.30+.25*Math.sin(t+q))+')';c.beginPath();c.arc(px*w/1280,py*h/720,(4+q%3*2)*k,0,TAU);c.fill()}}water(c,w,h,t,610,730,1100,9,9)}
    if(n===5){mist(c,w,h,t,55,330,625);const s=state.season;
      if(s===0){for(let i=0;i<62;i++){const px=610+((i*73+t*95)%610),py=90+((i*47+t*170)%520);c.strokeStyle='rgba(109,127,122,'+(.18+(i%4)*.05)+')';c.lineWidth=1.2*k;c.beginPath();c.moveTo(px*w/1280,py*h/720);c.lineTo((px-22)*w/1280,(py+52)*h/720);c.stroke()}}
      if(s===1){sun(c,1086*w/1280,196*h/720,62*k,1);for(let i=0;i<18;i++){const px=720+i*25,py=250+i%3*22;c.strokeStyle='rgba(168,50,42,.22)';c.lineWidth=1;c.beginPath();c.moveTo(px*w/1280,py*h/720);c.lineTo((px+22)*w/1280,(py-18)*h/720);c.stroke()}}
      if(s===2){for(let i=0;i<34;i++){const ph=(t*.12+i*.13)%1,px=620+((i*83)%590)+Math.sin(t+i)*20,py=100+ph*500;leaf(c,px*w/1280,py*h/720,19*k,i*.43,.34+((i%5)*.08),Math.sin(t*.8+i)*.5)}}
      if(s===3){for(let i=0;i<70;i++){const px=600+((i*97+t*21)%640),py=90+((i*61+t*88)%510);c.fillStyle='rgba(233,225,207,'+(.42+(i%3)*.12)+')';c.beginPath();c.arc(px*w/1280,py*h/720,(1.4+i%3*.7)*k,0,TAU);c.fill()}c.fillStyle='rgba(233,225,207,.82)';c.beginPath();c.moveTo(720*w/1280,260*h/720);c.quadraticCurveTo(900*w/1280,190*h/720,1080*w/1280,264*h/720);c.quadraticCurveTo(900*w/1280,242*h/720,720*w/1280,260*h/720);c.fill()}}
    if(n===6){mist(c,w,h,t,66,360,625);water(c,w,h,t,552,500,1210,17,13);boat(c,720*w/1280,374*h/720,.92*Math.min(k,h/720),0,t);boat(c,910*w/1280,512*h/720,.82*Math.min(k,h/720),1,t+1.1);boat(c,1095*w/1280,566*h/720,.76*Math.min(k,h/720),2,t+2.2);for(let i=0;i<14;i++){const px=(520+i*48)*w/1280,py=(590+(i%3)*15)*h/720;c.strokeStyle='rgba(233,225,207,'+(.18+.12*Math.sin(t+i))+')';c.lineWidth=1.5*k;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+25*k,py-7*h/720,px+52*k,py);c.stroke()}}
    if(n===7){mist(c,w,h,t,77,360,625);for(let i=0;i<9;i++){const px=580+i*72,py=430+i%4*34;mistRibbon(c,px*w/1280,py*h/720,150*k,9*k,.17,Math.sin(t+i)*4)}}
    if(n===8){mist(c,w,h,t,88,350,620);birds(c,820+Math.sin(t*.12)*20,270+Math.sin(t*.23)*7,4,888,94,.32);water(c,w,h,t,584,560,1160,8,21);for(let i=0;i<5;i++){const px=(700+i*95+t*3)%520+640;c.strokeStyle='rgba(34,38,42,.43)';c.lineWidth=1.3*k;c.beginPath();c.moveTo(px*w/1280,559*h/720);c.quadraticCurveTo((px+22)*w/1280,540*h/720,(px+58)*w/1280,562*h/720);c.stroke()}}
  }
  const sealAt={1:[1184,602],2:[1178,592],3:[1180,588],4:[1186,604],5:[1180,596],6:[1186,600],7:[1182,604],8:[1176,596]};
  live.canvas('.ss-field',function(c,w,h,t){
    if(!w||!h)return;const n=+c.canvas.dataset.scene,off=(n-1)*1280,base=cacheFor(n);
    c.drawImage(base,0,0,w,h);sceneOverlay(c,n,w,h,t||0,off);
    for(let j=0;j<4;j++){c.strokeStyle='rgba('+(j<2?'109,127,122':'34,38,42')+','+(.12+j*.13)+')';c.lineWidth=(1.2+j*.7)*w/1280;for(const xx of [0,w-1]){const wx=off+(xx?1280:0),yy=height(wx,j)*h/720;c.beginPath();c.moveTo(xx,yy-18*h/720);c.quadraticCurveTo(xx+(xx?4:-4)*w/1280,yy,xx,yy+24*h/720);c.stroke()}}
    const s=sealAt[n];seal(c,s[0]*w/1280,s[1]*h/720,n);
  },{rest:4});

  const knob=$('ssKnob'),track=$('ssTrack'),poems=['หมอกยังหลับอยู่ข้างทาง','ก้าวแรกแตะสะพานหิน','น้ำไหลผ่านใต้เท้าเบา','ยอดเขาค่อยเปิดหน้าผา','บ้านปลายทางยังไม่ไกล','ถึงฝั่งแล้ว ความเงียบยังตามมา'];
  const placeKnob=()=>{const tw=track.clientWidth||430;knob.style.left=(24+state.travel/100*(tw-48))+'px'};
  live.drag(knob,{label:'ตำแหน่งบนม้วนภาพ',min:0,max:100,step:1,axis:'x',track,text:v=>'เดินทาง '+v+' เปอร์เซ็นต์',input(v,quiet){
    state.travel=v;const day=1+Math.floor(v/100*11),dist=v*.18,pi=Math.min(5,Math.floor(v/20));
    placeKnob();$('ssDay').textContent='วันที่ '+day;$('ssDist').textContent=dist.toFixed(1)+' กิโลเมตร';$('ssPoem').textContent=poems[pi];live.say('วันที่ '+day+' ระยะทาง '+dist.toFixed(1)+' กิโลเมตร '+poems[pi]);
  }});
  window.addEventListener('resize',placeKnob);

  const seasons=[['ฤดูฝน','สายฝนตีหลังคาและรวมตัวเป็นสายน้ำ'],['ฤดูร้อน','แดดจ้าเปิดให้เห็นเส้นขอบฟ้า'],['ฤดูใบไม้ร่วง','ใบไม้เปลี่ยนสีและปลิวผ่านหลังคา'],['ฤดูหิมะ','หิมะบาง ๆ ปกคลุมยอดศาลา']];
  live.pick('#ssSeasons',i=>{state.season=i;$('ssSeason').textContent=seasons[i][0];$('ssSeasonText').textContent=seasons[i][1];live.say(seasons[i][0]+' '+seasons[i][1])},0);
}
`))
};;
