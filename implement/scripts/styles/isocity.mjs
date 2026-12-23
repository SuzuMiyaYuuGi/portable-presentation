// Isometric City: one 30-degree grid, floating district tiles, cars and boats in constant slow motion.
// Each slide cuts a different footprint; labels stand on poles and the two interactions change the model.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const id = "isocity", S = `[data-style="${id}"]`;
const BG = "#dfeee9", PAPER = "#f7faf8", INK = "#1f4b5b", OR = "#f28f3b", TE = "#2a9d8f", BR = "#c8553d", MU = "#557078";
const N = 8;
const s = (n, section, body) => slide({
  cls: `ic ic-s${n}`, brand: "เทศบาลเมืองลานน้ำ", section,
  foot: "เทศบาลสมมติ · ข้อมูลตัวอย่างเพื่อสาธิต", n, total: N,
  back: `<canvas class="ic-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Isometric City", category: "government", register: "government", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai+Looped:wght@400;500;600&family=Red+Rose:wght@400;500&display=swap",
  icons: [["buildings", "fill"]],
  routing: {
    useWhen: "อธิบายผังเมือง บริการสาธารณะ งบประมาณท้องถิ่น หรือโครงการโครงสร้างพื้นฐานที่ต้องเห็นความสัมพันธ์ของพื้นที่ทั้งหมด",
    fonts: "Red Rose EN · IBM Plex Sans Thai Looped TH",
    grammar: "ทุกหน้ามีตาราง 30° และแท่นเมืองลอยรูปต่างกัน อาคาร ทาง ถ้ำท่อ และเส้นทางเป็นวัตถุสามมิติเดียวกัน ป้ายยืนบนเสาและแผนที่มีสภาวะให้สลับดู",
    avoid: "งานบันเทิงที่ต้องใช้ตัวละคร expressive งานขายอสังหาริมทรัพย์ที่ต้องถ่ายภาพจริง และเนื้อหาที่ไม่มีข้อมูลเชิงพื้นที่"
  },
  css: shellCss(id, { a1: OR, a2: TE, a3: BR, bg0: BG, bg1: "#eef5f1", ink: INK, muted: MU, line: "rgba(31,75,91,.22)", soft: "#d5e8e3" },
    { display: '"IBM Plex Sans Thai Looped","Red Rose",sans-serif', stage: 660, sans: '"IBM Plex Sans Thai Looped","Leelawadee UI",sans-serif' }) + String.raw`
html${S}{--hdr-muted:#304f57!important;--hdr-ink:${INK}!important}
${S} .slide{background:${BG};color:${INK}}
${S} .ic-sheet{position:absolute;inset:0;width:1280px;height:720px;display:block;background:${BG}}
${S} :is(h1,h2,h3){font-family:"IBM Plex Sans Thai Looped",sans-serif;font-weight:600;letter-spacing:-.035em;color:${INK}}
${S} h1{font-size:90px;line-height:1.34}
${S} h2{font-size:50px;line-height:1.34}
${S} p{font-size:19px;line-height:1.58;font-weight:400;color:#304f57}
${S} .ic-lead{font-size:20px;line-height:1.55;color:#27444c}
${S} .ic-head h2{margin-bottom:12px}
${S} .content *{text-shadow:0 0 6px rgba(247,250,248,.9),0 0 16px rgba(247,250,248,.72)}
${S} :is(.ic-label,.ic-modes button,.ic-floors button) *{text-shadow:none}
html${S}${S} .header{left:48px;top:26px;padding:6px 34px 9px 0;background:linear-gradient(90deg,rgba(223,238,233,.98),rgba(223,238,233,.9) 70%,rgba(223,238,233,0))}
html${S}${S} .header .brand-text strong{font:600 14px/1.4 "IBM Plex Sans Thai Looped",sans-serif;color:${INK};opacity:1}
html${S}${S} .header .brand-text span{font:500 14px/1.4 "IBM Plex Sans Thai Looped",sans-serif;color:#304f57!important;font-size:14px!important;opacity:1}
${S} .header .mark{width:31px;height:31px;color:${OR}}
${S} .brand{gap:12px}
${S} .brand-text strong{font:600 14px/1.35 "IBM Plex Sans Thai Looped",sans-serif;letter-spacing:.02em;color:${INK}}
${S} .brand-text span{font:400 13px/1.35 "IBM Plex Sans Thai Looped",sans-serif;color:#35535a}
html${S}${S} .footer{right:38px;color:#425e65;font:500 14px/1.35 "IBM Plex Sans Thai Looped",sans-serif;gap:22px;text-shadow:0 0 9px ${BG},0 0 18px ${BG}}
@keyframes icZoom{from{opacity:0;transform:translateY(36px) scale(.94);filter:blur(1px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:icZoom;animation-duration:.92s;animation-timing-function:cubic-bezier(.2,.82,.2,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:icZoom;animation-duration:.82s;animation-timing-function:cubic-bezier(.2,.82,.2,1);animation-fill-mode:both}
${S} .ic-label{position:absolute;z-index:2;min-width:84px;padding:4px 9px 5px;background:${PAPER};border:1.5px solid ${INK};border-radius:3px;box-shadow:0 3px 0 rgba(31,75,91,.16);font:500 16px/1.28 "IBM Plex Sans Thai Looped",sans-serif;color:${INK};text-align:center;text-shadow:none}
${S} .ic-label::after{content:"";position:absolute;left:50%;top:100%;width:2px;height:22px;margin-left:-1px;background:${INK}}
${S} .ic-label::before{content:"";position:absolute;left:50%;top:calc(100% + 18px);width:9px;height:9px;margin-left:-4.5px;background:${OR};border:1.5px solid ${INK};transform:rotate(45deg);z-index:1}
${S} .ic-s1 .ic-head{left:56px;top:94px;width:520px}
${S} .ic-s1 .ic-head h1{font-size:62px;white-space:nowrap}
${S} .ic-s1 .ic-head p{width:270px;margin-top:14px}
${S} .ic-s2 .ic-head{left:56px;top:94px;width:350px}
${S} .ic-s2 .ic-head p{width:320px}
${S} .ic-pipe.l1{left:526px;top:80px}.ic-pipe.l2{left:1084px;top:272px}
${S} .ic-pipe.l3{left:1010px;top:544px}.ic-pipe.l4{left:474px;top:438px}
${S} .ic-s3 .ic-head{left:56px;top:94px;width:390px}
${S} .ic-s3 .ic-head p{width:350px}
${S} .ic-metrics{left:56px;top:314px;width:292px;display:grid;gap:7px}
${S} .ic-metric{display:flex;align-items:baseline;justify-content:space-between;gap:14px;padding:5px 0 6px;border-top:1px solid rgba(31,75,91,.28)}
${S} .ic-metric span{font-size:16px;line-height:1.35;color:#3e5b62;white-space:nowrap}
${S} .ic-metric b{font:500 26px/1.2 "Red Rose",sans-serif;color:${INK};white-space:nowrap}
${S} .ic-modes{left:56px;top:506px;width:292px;display:grid;grid-template-columns:1fr 1fr;gap:8px}
html${S}${S} .content :is(.ic-modes button,.ic-floors button){text-shadow:none}
${S} .ic-modes button,.ic-floors button{min-height:52px;border:1.5px solid rgba(31,75,91,.38);border-radius:5px;background:rgba(247,250,248,.94);color:${INK};font:500 17px/1.15 "IBM Plex Sans Thai Looped",sans-serif;cursor:pointer;text-shadow:none;transition:transform .18s,background .18s,color .18s,border-color .18s}
${S} .ic-modes button[aria-pressed=true],.ic-floors button[aria-pressed=true]{background:${INK};color:${PAPER};border-color:${INK};transform:translateY(-3px)}
${S} .ic-modes button:focus-visible,.ic-floors button:focus-visible{outline:3px solid ${OR};outline-offset:4px}
${S} .ic-s4 .ic-head{left:56px;top:94px;width:360px}
${S} .ic-s4 .ic-head p{width:320px}
${S} .ic-tower{width:120px;min-width:0;font-size:15px;line-height:1.25}
${S} .ic-tower.t1{left:574px;top:83px}${S} .ic-tower.t2{left:669px;top:154px}${S} .ic-tower.t3{left:764px;top:224px}${S} .ic-tower.t4{left:860px;top:294px}${S} .ic-tower.t5{left:955px;top:365px}
${S} .ic-budget{left:56px;top:354px;width:310px}
${S} .ic-budget b{display:block;font:500 68px/1.25 "Red Rose",sans-serif;letter-spacing:-.03em;color:${INK}}
${S} .ic-budget span{display:block;font-size:18px;line-height:1.45;color:${INK};margin-top:5px}
${S} .ic-s5 .ic-head{left:56px;top:94px;width:420px}
${S} .ic-s5 .ic-head p{width:360px}
${S} .ic-stop{width:160px;min-width:0;font-size:15px;line-height:1.25}
${S} .ic-stop.s1{left:896px;top:266px}${S} .ic-stop.s2{left:1038px;top:386px}${S} .ic-stop.s3{left:806px;top:550px}${S} .ic-stop.s4{left:498px;top:414px}${S} .ic-stop.s5{left:576px;top:212px}
${S} .ic-s6 .ic-head{left:56px;top:94px;width:400px}
${S} .ic-s6 .ic-head p{width:350px}
${S} .ic-floors{left:56px;top:350px;width:318px;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
${S} .ic-floors button{min-height:54px;padding:0;font-size:18px}
${S} .ic-floor-read{left:56px;top:426px;width:356px}
${S} .ic-floor-read b{display:block;font:500 22px/1.35 "IBM Plex Sans Thai Looped",sans-serif;color:${INK};margin-bottom:4px}
${S} .ic-floor-read p{font-size:18px;line-height:1.48;color:#304f57}
${S} .ic-s7 .ic-head{left:56px;top:94px;width:390px}
${S} .ic-s7 .ic-copy{left:690px;top:98px;width:500px;font-size:20px;line-height:1.55}
${S} .ic-compare{width:230px;min-width:0;top:236px;font-size:16px}
${S} .ic-compare.before{left:184px}${S} .ic-compare.after{left:770px}
${S} .ic-s8 .ic-head{left:56px;top:124px;width:420px}
${S} .ic-s8 h1{font-size:88px;line-height:1.34}
${S} .ic-s8 .ic-head p{width:350px;margin-top:16px}
@media(max-width:720px){
  ${S} .ic-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:0}
  ${S} .slide{padding-top:0!important}
  ${S} h1,${S} .ic-s1 .ic-head h1,${S} .ic-s8 h1{font-size:46px;white-space:normal}${S} h2{font-size:34px}
  ${S} .ic-s1 .ic-head,${S} .ic-s2 .ic-head,${S} .ic-s3 .ic-head,${S} .ic-metrics,${S} .ic-modes,${S} .ic-s4 .ic-head,${S} .ic-budget,${S} .ic-s5 .ic-head,${S} .ic-s6 .ic-head,${S} .ic-floors,${S} .ic-floor-read,${S} .ic-s7 .ic-head,${S} .ic-s7 .ic-copy,${S} .ic-s8 .ic-head{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important}
  ${S} .ic-s1 .ic-head p,${S} .ic-s2 .ic-head p,${S} .ic-s3 .ic-head p,${S} .ic-s4 .ic-head p,${S} .ic-s5 .ic-head p,${S} .ic-s6 .ic-head p,${S} .ic-s8 .ic-head p{width:auto}
  ${S} .ic-label{position:relative!important;inset:auto!important;width:auto!important;min-width:0;text-align:left!important;margin:0 0 8px}
  ${S} .ic-label::after,${S} .ic-label::before{display:none}
  ${S} .ic-modes{grid-template-columns:1fr 1fr!important}
  ${S} .ic-floors{grid-template-columns:repeat(5,minmax(0,1fr))!important}
  ${S} .ic-budget b{font-size:52px}
}
`,
  slides: [
    s(1, "ผังเมืองรวม", `<div class="ic-head"><h1 data-words>ทั้งเมือง<br>ในระนาบเดียว</h1><p class="ic-lead" data-animate>ย่าน ศาลา และสายน้ำเรียงอยู่บนระนาบเดียวกัน ทุกจุดเชื่อมถึงกันด้วยถนนและคลอง</p></div>`),
    s(2, "ตัดถนน", `<div class="ic-head"><h2 data-words>ใต้ถนน<br>มีเมืองซ่อนอยู่</h2><p data-animate>ใต้ผิวทางมีน้ำ ไฟ ท่อระบายน้ำ และรถไฟที่ทำงานพร้อมกัน โดยคนบนถนนมองไม่เห็น</p></div><p class="ic-label ic-pipe l1">น้ำประปา</p><p class="ic-label ic-pipe l2">ไฟฟ้า</p><p class="ic-label ic-pipe l3">ท่อระบายน้ำ</p><p class="ic-label ic-pipe l4">รถไฟใต้ดิน</p>`),
    s(3, "สี่สภาวะ", `<div class="ic-head"><h2 data-words>หนึ่งย่าน<br>สี่สภาวะ</h2><p data-animate>เลือกภาวะของเมือง แล้วดูการเดินทาง แสงสว่าง น้ำ และจำนวนคนบนถนนเปลี่ยนตาม</p></div><div class="ic-metrics" aria-live="polite"><div class="ic-metric"><span>การจราจร</span><b id="icTraffic">46%</b></div><div class="ic-metric"><span>ไฟที่เปิด</span><b id="icLights">28%</b></div><div class="ic-metric"><span>น้ำท่วมขัง</span><b id="icWater">0%</b></div><div class="ic-metric"><span>คนบนถนน</span><b id="icPeople">8,400</b></div></div><div class="ic-modes" id="icModes" role="group" aria-label="เลือกสภาวะของย่าน"><button type="button" aria-label="สภาวะกลางวัน">กลางวัน</button><button type="button" aria-label="สภาวะชั่วโมงเร่งด่วน">เร่งด่วน</button><button type="button" aria-label="สภาวะกลางคืน">กลางคืน</button><button type="button" aria-label="สภาวะน้ำท่วม">น้ำท่วม</button></div>`),
    s(4, "งบประมาณห้าบริการ", `<div class="ic-head"><h2 data-words>งบเดียว<br>ยืนห้าบริการ</h2><p data-animate>ความสูงของตึกคือส่วนแบ่งงบประมาณรวม 100% ทุกตึกจึงเทียบกันได้ในสายตาเดียว</p></div><div class="ic-budget"><b>100%</b><span>แบ่งครบห้าบริการของเมือง</span></div><p class="ic-label ic-tower t1">น้ำ 28%</p><p class="ic-label ic-tower t2">ถนน 24%</p><p class="ic-label ic-tower t3">สุขภาพ 20%</p><p class="ic-label ic-tower t4">ขยะ 16%</p><p class="ic-label ic-tower t5">สวน 12%</p>`),
    s(5, "เส้นทางรถเมล์", `<div class="ic-head"><h2 data-words>เส้นทางวน<br>หนึ่งรอบห้าป้าย</h2><p data-animate>รถหนึ่งคันวนผ่านห้าป้ายตลอดวัน ตัวเลขข้างป้ายคือเวลารอเฉลี่ยในแต่ละจุด</p></div><p class="ic-label ic-stop s1">สถานีเหนือ · 4 นาที</p><p class="ic-label ic-stop s2">ตลาด · 6 นาที</p><p class="ic-label ic-stop s3">โรงพยาบาล · 3 นาที</p><p class="ic-label ic-stop s4">โรงเรียน · 7 นาที</p><p class="ic-label ic-stop s5">สวน · 5 นาที</p>`),
    s(6, "แยกตึกห้าชั้น", `<div class="ic-head"><h2 data-words>ตึกหนึ่งหลัง<br>ห้าชั้นแยกดู</h2><p data-animate>ทุกชั้นมีงานคนละแบบ การแยกชั้นทำให้เห็นว่าบริการใดอยู่ใกล้ประชาชนที่สุด</p></div><div class="ic-floors" id="icFloors" role="group" aria-label="เลือกชั้นของอาคาร"><button type="button" aria-label="ชั้น 1">1</button><button type="button" aria-label="ชั้น 2">2</button><button type="button" aria-label="ชั้น 3">3</button><button type="button" aria-label="ชั้น 4">4</button><button type="button" aria-label="ชั้น 5">5</button></div><div class="ic-floor-read" aria-live="polite"><b id="icFloorName">ชั้น 3 · วางแผนเมือง</b><p id="icFloorNote">ดูแลผังเมือง 14 ย่าน และปรับทางเชื่อมทุกไตรมาส</p></div>`),
    s(7, "ก่อนและหลัง", `<div class="ic-head"><h2 data-words>แปลงเดียว<br>สองอนาคต</h2></div><p class="ic-copy" data-animate>ก่อนเป็นลานแข็ง หลังกลายเป็นสวนร่มรื่น สองไทล์เดียวกันจึงเทียบเป็นภาพเดียวได้</p><p class="ic-label ic-compare before">ก่อน · พื้นแข็ง 82%</p><p class="ic-label ic-compare after">หลัง · ร่มเงา 64%</p>`),
    s(8, "พื้นที่พัก", `<div class="ic-head"><h1 data-words>พื้นที่หนึ่ง<br>ให้คนพัก</h1><p class="ic-lead" data-animate>เมืองที่ออกแบบดีไม่จำเป็นต้องใหญ่เสมอไป แค่มีหนึ่งมุมให้หยุดหายใจ ก็เพียงพอแล้ว</p></div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const IC={mode:0,floor:2};
  const C={bg:'#dfeee9',paper:'#f7faf8',ink:'#1f4b5b',or:'#f28f3b',te:'#2a9d8f',br:'#c8553d',mid:'#6f9395',dark:'#15343c'};
  const SH={paper:['#8ab3af','#6f9e9c',C.paper],te:['#1d7e77','#176b66','#41b5a9'],or:['#cf7530','#ad5d24','#f5a456'],br:['#a74333','#883529','#d86b58'],ink:['#163942','#102f36','#285665']};
  const rr=(i,k)=>{const v=Math.sin((i+1)*12.9898+(k+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function base(c,w,h,lx=.62,ly=.12){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);c.fillStyle=C.bg;c.fillRect(0,0,w,h);
    let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#edf7f3');g.addColorStop(.55,C.bg);g.addColorStop(1,'#c7e1dc');c.fillStyle=g;c.fillRect(0,0,w,h);
    g=c.createRadialGradient(lx*w,ly*h,0,lx*w,ly*h,w*.7);g.addColorStop(0,'rgba(255,255,255,.68)');g.addColorStop(.5,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(42,89,96,.12)');c.fillStyle=g;c.fillRect(0,0,w,h);
    // the 30-degree grid runs edge to edge as the common ground plane
    c.save();c.strokeStyle='rgba(31,75,91,.085)';c.lineWidth=1;const sp=58,cx=w*.58,cy=-40,k=.5773503;
    for(let i=-22;i<=30;i++){const x=cx+i*sp;c.beginPath();c.moveTo(x,cy);c.lineTo(x+h/k,cy+h);c.stroke();c.beginPath();c.moveTo(x,cy);c.lineTo(x-h/k,cy+h);c.stroke()}
    c.strokeStyle='rgba(42,157,143,.07)';for(let i=-8;i<=8;i++){const y=cy+i*sp;c.beginPath();c.moveTo(0,y);c.lineTo(w,y+h*.58);c.stroke();c.beginPath();c.moveTo(w,y);c.lineTo(0,y+h*.58);c.stroke()}c.restore();
  }
  function iso(g,x,y,z=0){return[g.ox+(x-y)*.8660254*g.s,g.oy+(x+y)*.5*g.s-z*g.s]}
  function poly(c,pts,fill,stroke=null,lw=1){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke()}}
  function line(c,a,b,col,lw=1,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore()}
  function shadow(c,x,y,rx,ry,a=.18){if(!(rx>0&&ry>0))return;c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(19,49,57,'+a+')');g.addColorStop(.58,'rgba(19,49,57,'+a*.48+')');g.addColorStop(1,'rgba(19,49,57,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}
  function tile(c,g,foot,thick,topFill=C.paper){
    const top=foot.map(p=>iso(g,p[0],p[1],0)),bot=foot.map(p=>iso(g,p[0],p[1],-thick));
    const xs=top.map(p=>p[0]),ys=top.map(p=>p[1]);shadow(c,(Math.min(...xs)+Math.max(...xs))*.5,Math.max(...ys)+8,(Math.max(...xs)-Math.min(...xs))*.43,48,.17);
    for(let i=0;i<foot.length;i++){
      const j=(i+1)%foot.length,p=foot[i],q=foot[j],south=q[1]===p[1]&&q[0]>p[0],east=q[0]===p[0]&&q[1]>p[1];
      if(south||east)poly(c,[top[i],top[j],bot[j],bot[i]],south?'#9ebfbb':'#7ea7a6',C.ink,1.1);
    }
    poly(c,top,topFill,C.ink,1.6);c.save();c.strokeStyle='rgba(255,255,255,.76)';c.lineWidth=1.2;c.beginPath();c.moveTo(top[foot.length-1][0],top[foot.length-1][1]);let best=top[0];for(let i=1;i<top.length;i++)if(top[i][1]<best[1])best=top[i];c.lineTo(best[0],best[1]);c.stroke();c.restore();
  }
  function box(c,g,x,y,w,d,z0,h,sh,lit=false){
    const A=iso(g,x,y,z0+h),B=iso(g,x+w,y,z0+h),C0=iso(g,x+w,y+d,z0+h),D=iso(g,x,y+d,z0+h);
    const B0=iso(g,x+w,y,z0),C2=iso(g,x+w,y+d,z0),D0=iso(g,x,y+d,z0);
    poly(c,[D,C0,C2,D0],sh[0],C.ink,1.1);poly(c,[C0,B,B0,C2],sh[1],C.ink,1.1);poly(c,[A,B,C0,D],sh[2],C.ink,1.2);
    const fl=Math.max(0,Math.floor(h/.62));
    for(let k=0;k<fl;k++){const z=z0+.2+k*.62;if(z+.22>z0+h)break;const off=(k*3+Math.round(x*10))%7===0;if(off)continue;const win=lit?'#ffd888':'#b7d6d4';
      poly(c,[iso(g,x+w*.2,y+d,z),iso(g,x+w*.8,y+d,z),iso(g,x+w*.8,y+d,z+.22),iso(g,x+w*.2,y+d,z+.22)],win,null);
      poly(c,[iso(g,x+w,y+d*.2,z),iso(g,x+w,y+d*.8,z),iso(g,x+w,y+d*.8,z+.22),iso(g,x+w,y+d*.2,z+.22)],win,null);
    }
  }
  function road(c,g,x0,y0,x1,y1,axis,t=0,water=false){
    const z=.025;let pts;
    if(axis==='x')pts=[iso(g,x0,y0,z),iso(g,x1,y0,z),iso(g,x1,y1,z),iso(g,x0,y1,z)];else pts=[iso(g,x0,y0,z),iso(g,x1,y0,z),iso(g,x1,y1,z),iso(g,x0,y1,z)];
    poly(c,pts,water?'#74b7ba':C.paper,water?'#3d8890':'#9bb8b5',1);
    if(!water){const mid=(axis==='x'?(y0+y1)/2:(x0+x1)/2),a=axis==='x'?x0:x0,b=axis==='x'?x1:x1;if(axis==='x'){for(let x=x0+.2;x<x1-.2;x+=.58)line(c,iso(g,x,mid,z+.01),iso(g,Math.min(x+.28,x1),mid,z+.01),'rgba(31,75,91,.38)',1.2)}else{for(let y=y0+.2;y<y1-.2;y+=.58)line(c,iso(g,mid,y,z+.01),iso(g,mid,Math.min(y+.28,y1),z+.01),'rgba(31,75,91,.38)',1.2)}}
  }
  function car(c,g,x,y,dir,color,night=false,scale=1){
    const w=dir==='x'?.75*scale:.38*scale,d=dir==='x'?.38*scale:.75*scale,z=.08;
    poly(c,[iso(g,x-w*.55,y-d*.55,.02),iso(g,x+w*.55,y-d*.55,.02),iso(g,x+w*.55,y+d*.55,.02),iso(g,x-w*.55,y+d*.55,.02)],'rgba(19,49,57,.18)',null);
    box(c,g,x-w*.5,y-d*.5,w,d,z,.24,SH.ink,false);
    const cw=dir==='x'?w*.48:w*.72,cd=dir==='x'?d*.72:d*.48,cx=x-cw*.5,cy=y-cd*.5;
    box(c,g,cx,cy,cw,cd,z+.24,.2,color==='or'?SH.or:color==='br'?SH.br:color==='te'?SH.te:SH.paper,night);
    if(night){const hp=dir==='x'?iso(g,x+w*.55,y,z+.16):iso(g,x,y+d*.55,z+.16);c.save();const gg=c.createRadialGradient(hp[0],hp[1],0,hp[0],hp[1],26);gg.addColorStop(0,'rgba(255,218,139,.55)');gg.addColorStop(1,'rgba(255,218,139,0)');c.fillStyle=gg;c.beginPath();c.arc(hp[0],hp[1],26,0,7);c.fill();c.restore()}
  }
  function boat(c,g,x,y,s,t,ph=0){
    const p=iso(g,x,y,.12),yo=p[1]+Math.sin(t*.6+ph)*2;
    c.save();c.strokeStyle='rgba(247,250,248,.62)';c.lineWidth=1.6;for(let k=0;k<2;k++){c.beginPath();c.moveTo(p[0]-42*s,p[1]+15+k*7);c.quadraticCurveTo(p[0],p[1]+8+k*7,p[0]+46*s,p[1]+15+k*7);c.stroke()}
    poly(c,[iso(g,x-.55,y-.15,.1),iso(g,x+.62,y-.15,.1),iso(g,x+.44,y+.2,.1),iso(g,x-.42,y+.2,.1)].map((q,i)=>[q[0],q[1]+(yo-p[1])]),C.or,C.ink,1.1);
    box(c,g,x-.25,y-.11,.48,.22,.12,.3,SH.paper,false);line(c,iso(g,x,y,.42),iso(g,x,y,.78),C.ink,1.5);poly(c,[[p[0],p[1]-38*s],[p[0]+28*s,p[1]-22*s],[p[0],p[1]-10*s]],C.br,C.ink,1);c.restore();
  }
  function tree(c,g,x,y,sc,t,ph=0,lit=false){
    const p=iso(g,x,y,.05);shadow(c,p[0],p[1]+4,25*sc,10*sc,.16);
    box(c,g,x-.08*sc,y-.08*sc,.16*sc,.16*sc,0,.85*sc,SH.ink,false);
    const sway=Math.sin(t*.45+ph)*.06;
    for(let k=0;k<9;k++){const a=k*.7+ph,r=(.28+rr(k+ph*4,2)*.34)*sc,px=p[0]+Math.cos(a)*r*30,py=p[1]-.9*sc*25-Math.sin(a*.7)*17*sc;c.save();c.translate(px,py);c.rotate(a+sway);c.fillStyle=[C.te,'#3bb3a3','#1e827c',C.ink][k%4];c.beginPath();c.moveTo(-9*sc,0);c.quadraticCurveTo(0,-8*sc,12*sc,0);c.quadraticCurveTo(0,8*sc,-9*sc,0);c.fill();c.restore()}
  }
  function tinyPerson(c,g,x,y,color,t,ph=0){
    const p=iso(g,x,y,0);shadow(c,p[0],p[1]+2,10,4,.14);
    box(c,g,x-.12,y-.1,.24,.2,0,.42,color==='or'?SH.or:color==='br'?SH.br:SH.te,false);
    const h=iso(g,x,y,.6);c.fillStyle='#f1d3a6';c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.moveTo(h[0]-6,h[1]);c.lineTo(h[0],h[1]-7);c.lineTo(h[0]+6,h[1]);c.lineTo(h[0],h[1]+6);c.closePath();c.fill();c.stroke();c.fillStyle=C.ink;c.beginPath();c.moveTo(h[0]-7,h[1]-2);c.lineTo(h[0],h[1]-10);c.lineTo(h[0]+7,h[1]-2);c.closePath();c.fill();
  }
  function bench(c,g,x,y,color=C.or){
    const z=.7;shadow(c,iso(g,x,y,.02)[0],iso(g,x,y,.02)[1],90,28,.16);
    for(const dx of [-1.25,1.25]){box(c,g,x+dx-.08,y-.35,.16,.7,0,z,SH.ink,false)}
    for(let k=0;k<4;k++)box(c,g,x-1.32,y-.36+k*.18,2.64,.14,z,.1,k%2?SH.or:SH.br,false);
    for(let k=0;k<4;k++){const zz=.92+k*.2;poly(c,[iso(g,x-1.3,y+.42,zz),iso(g,x+1.3,y+.42,zz),iso(g,x+1.3,y+.42,zz+.13),iso(g,x-1.3,y+.42,zz+.13)],k%2?C.or:C.br,C.ink,1)}
    for(const dx of [-1.28,1.28]){box(c,g,x+dx-.06,y-.35,.12,.82,z+.25,.12,SH.ink,false);box(c,g,x+dx-.06,y-.35,.12,.12,z,.95,SH.ink,false)}
    const b=iso(g,x+1.28,y-.38,.95);c.fillStyle=C.paper;c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.arc(b[0],b[1],2.5,0,7);c.fill();c.stroke();
  }
  function bush(c,g,x,y,sc,t,ph=0){for(let k=0;k<5;k++){const p=iso(g,x+(rr(k+ph,1)-.5)*.4*sc,y+(rr(k+ph,2)-.5)*.4*sc,.15+rr(k+ph,3)*.28);c.fillStyle=[C.te,'#56b7a7','#1d7d77'][k%3];c.strokeStyle=C.ink;c.lineWidth=.7;c.beginPath();c.moveTo(p[0]-8*sc,p[1]);c.quadraticCurveTo(p[0],p[1]-10*sc,p[0]+9*sc,p[1]);c.quadraticCurveTo(p[0],p[1]+7*sc,p[0]-8*sc,p[1]);c.fill();c.stroke()}}
  function lp(c,g,x,y,t,ph=0){
    const p=iso(g,x,y,0);shadow(c,p[0],p[1]+2,12,5,.14);box(c,g,x-.05,y-.05,.1,.1,0,1.5,SH.ink,false);
    const a=iso(g,x-.28,y,.1),b=iso(g,x+.28,y,.1);line(c,a,b,C.ink,2.5);const l=iso(g,x,y,1.5);c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.arc(l[0],l[1],6,0,7);c.fill();c.stroke();
    const gd=c.createRadialGradient(l[0],l[1],0,l[0],l[1],35);gd.addColorStop(0,'rgba(242,143,59,.22)');gd.addColorStop(1,'rgba(242,143,59,0)');c.fillStyle=gd;c.beginPath();c.arc(l[0],l[1],35,0,7);c.fill();
  }
  function loopPoint(a,cx,cy,rx,ry){return[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]}
  function bus(c,g,a,t,offset=0){
    const ang=a+offset,w0=loopPoint(ang,6,4,4.25,2.55),w1=loopPoint(ang+.04,6,4,4.25,2.55),dx=w1[0]-w0[0],dy=w1[1]-w0[1],L=Math.hypot(dx,dy)||1,tx=dx/L,ty=dy/L,nx=-ty,ny=tx;
    const len=.72,wid=.36,foot=[[w0[0]+tx*len+nx*wid,w0[1]+ty*len+ny*wid],[w0[0]-tx*len+nx*wid,w0[1]-ty*len+ny*wid],[w0[0]-tx*len-nx*wid,w0[1]-ty*len-ny*wid],[w0[0]+tx*len-nx*wid,w0[1]+ty*len-ny*wid]],T=foot.map(p=>iso(g,p[0],p[1],.68)),B=foot.map(p=>iso(g,p[0],p[1],.14));
    poly(c,[B[0],B[1],T[1],T[0]],SH.or[0],C.ink,1.1);poly(c,[B[1],B[2],T[2],T[1]],SH.or[1],C.ink,1.1);poly(c,[B[2],B[3],T[3],T[2]],SH.or[0],C.ink,1.1);poly(c,T,C.or,C.ink,1.2);
    for(let k=0;k<3;k++){const f0=(k+.15)/3,f1=(k+.75)/3,wi=foot.map(p=>p),p0=[w0[0]+tx*len*(1-2*f0),w0[1]+ty*len*(1-2*f0)],p1=[w0[0]+tx*len*(1-2*f1),w0[1]+ty*len*(1-2*f1)];poly(c,[iso(g,p0[0]+nx*wid*.75,p0[1]+ny*wid*.75,.36),iso(g,p1[0]+nx*wid*.75,p1[1]+ny*wid*.75,.36),iso(g,p1[0]+nx*wid*.75,p1[1]+ny*wid*.75,.56),iso(g,p0[0]+nx*wid*.75,p0[1]+ny*wid*.75,.56)],'#d6ebe8',null)}
  }
  const scene={
    1(c,w,h,t){
      base(c,w,h,.63,.12);const g={ox:730,oy:115,s:46};tile(c,g,[[0,0],[12,0],[12,10],[0,10]],.8);
      road(c,g,.25,1.95,11.75,2.85,'x',t);road(c,g,5.7,.2,6.5,9.8,'y',t);
      // river and bridge
      const upper=[],lower=[];for(let i=0;i<=24;i++){const x=i/24*12,yc=5.65+Math.sin(x*.62)*.35;upper.push(iso(g,x,yc-.95,.03));lower.unshift(iso(g,x,yc+.95,.03))}poly(c,upper.concat(lower),'#67afb4','#3e8790',1.4);
      for(let i=0;i<6;i++){const x=.6+i*1.85,y=5.65+Math.sin(x*.62)*.35;line(c,iso(g,x,y-.45,.04),iso(g,x+.7,y-.45,.04),'rgba(247,250,248,.6)',1.5)}
      poly(c,[iso(g,5.65,4.45,.22),iso(g,6.55,4.45,.22),iso(g,6.55,7.1,.22),iso(g,5.65,7.1,.22)],C.paper,C.ink,1.4);for(let yy=4.55;yy<7;yy+=.35)line(c,iso(g,5.65,yy,.25),iso(g,6.55,yy,.25),'rgba(31,75,91,.25)',.8);
      const lots=[];
      for(let ay=0;ay<6;ay++)for(let ax=0;ax<6;ax++){const x=.8+ax*1.82+rr(ax*9+ay,2)*.25,y=.72+ay*1.72+rr(ax+ay*7,3)*.23;if(Math.abs(x-6.1)<1.05||Math.abs(y-2.4)<.65||(y>4.25&&y<7.15))continue;lots.push({x,y,h:.65+rr(ax*5+ay,4)*2.35,w:.72+rr(ax+ay,5)*.35,d:.65+rr(ax*3+ay,6)*.35,col:rr(ax*7+ay*4,7)});}
      lots.sort((a,b)=>(a.x+a.y)-(b.x+b.y));
      for(const b of lots){const sh=[SH.paper,SH.te,SH.or,SH.br,SH.ink][Math.floor(b.col*5)];box(c,g,b.x,b.y,b.w,b.d,0,b.h,sh,false)}
      for(const [x,y] of [[2.2,8.7],[9.7,1.1],[10.3,8.7],[1.1,4.0]])tree(c,g,x,y,.76,t,x+y,false);
      for(let i=0;i<4;i++){const x=(t*.34+i*.26)%1*11.2;car(c,g,Math.max(.3,x),2.3,'x',i%2?'or':'br',false,.9)}
      for(let i=0;i<2;i++){const y=(t*.25+i*.48)%1*8.8;car(c,g,6.1,Math.max(.4,y),'y',i?'te':'or',false,.85)}
      for(let i=0;i<3;i++){const x=.4+((t*.075+i*.31)%1)*10.8,y=5.65+Math.sin(x*.62)*.35;boat(c,g,x,y,.85,t,i*1.8)}
    },
    2(c,w,h,t){
      base(c,w,h,.62,.12);const g={ox:700,oy:85,s:52},thick=2.25,foot=[[0,0],[11,0],[11,6],[0,6]],top=foot.map(p=>iso(g,p[0],p[1],0)),bot=foot.map(p=>iso(g,p[0],p[1],-thick));
      shadow(c,(top[0][0]+top[2][0])*.5,top[2][1]+16,(top[2][0]-top[0][0])*1.05,62,.17);
      // top slab then three visible cut faces
      poly(c,[top[0],top[1],top[2],top[3]],C.paper,C.ink,1.6);
      const sf={a:iso(g,0,6,0),b:iso(g,11,6,0),c:iso(g,11,6,-thick),d:iso(g,0,6,-thick)};
      const ef={a:iso(g,11,6,0),b:iso(g,11,0,0),c:iso(g,11,0,-thick),d:iso(g,11,6,-thick)};
      for(let k=0;k<3;k++){const z0=-k*thick/3,z1=-(k+1)*thick/3,sc=[C.paper,'#d5c6a8','#8ba5a2'][k],ec=[C.paper,'#c8b795','#76918f'][k];poly(c,[iso(g,0,6,z0),iso(g,11,6,z0),iso(g,11,6,z1),iso(g,0,6,z1)],sc,C.ink,1);poly(c,[iso(g,11,6,z0),iso(g,11,0,z0),iso(g,11,0,z1),iso(g,11,6,z1)],ec,C.ink,1)}
      // pipes, cables, sewer on the long cut face
      for(let i=0;i<7;i++){const x=.7+i*1.45;line(c,iso(g,x,6,-.55),iso(g,x+1.1,6,-.55),C.or,7);line(c,iso(g,x,6,-.55),iso(g,x+1.1,6,-.55),'#ffd494',2);line(c,iso(g,x,6,-1.25),iso(g,x+1.2,6,-1.25),C.ink,10);line(c,iso(g,x,6,-1.25),iso(g,x+1.2,6,-1.25),C.te,4)}
      for(let k=0;k<3;k++){c.save();c.strokeStyle=[C.br,C.or,C.te][k];c.lineWidth=2;c.beginPath();for(let i=0;i<=16;i++){const p=iso(g,i/16*11,6,-.9+Math.sin(i*.8+k*2+t*.5)*.06);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();c.restore()}
      // metro tube on the short end, with a moving train
      line(c,iso(g,11,5.2,-1.55),iso(g,11,.8,-1.55),C.dark,34);line(c,iso(g,11,5.2,-1.55),iso(g,11,.8,-1.55),C.mid,22);
      const tr=(t*.13)%1*4.2+.7;poly(c,[iso(g,11,tr,-1.7),iso(g,11,tr+.7,-1.7),iso(g,11,tr+.7,-1.35),iso(g,11,tr,-1.35)],C.br,C.ink,1.2);for(let k=0;k<2;k++)poly(c,[iso(g,11,tr+.08+k*.3,-1.65),iso(g,11,tr+.26+k*.3,-1.65),iso(g,11,tr+.26+k*.3,-1.48),iso(g,11,tr+.08+k*.3,-1.48)],'#d6ebe8',null);
      // surface street and small buildings on top
      road(c,g,.3,2.8,10.7,3.65,'x',t);box(c,g,1.0,1.1,1.4,1.2,0,1.35,SH.ink,false);box(c,g,7.3,1.0,1.5,1.35,0,1.6,SH.paper,false);tree(c,g,4.3,1.2,.62,t,1,false);tree(c,g,9.9,4.8,.6,t,2,false);
      for(let i=0;i<3;i++){const x=.5+((t*.32+i*.33)%1)*10;car(c,g,x,3.22,'x',i%2?'te':'br',false,.8)}
      for(let i=0;i<12;i++){const x=.5+rr(i,3)*10,face=i%2?6:11,z=-.25-rr(i,4)*1.8;if(face===6)poly(c,[iso(g,x,6,z),iso(g,x+.16,6,z),iso(g,x+.12,6,z-.14),iso(g,x-.04,6,z-.14)],'rgba(247,250,248,.28)',null);else poly(c,[iso(g,11,4.8-rr(i,5)*4,z),iso(g,11,4.82-rr(i,5)*4,z),iso(g,11,4.82-rr(i,5)*4,z-.14),iso(g,11,4.8-rr(i,5)*4,z-.14)],'rgba(247,250,248,.22)',null)}
    },
    3(c,w,h,t){
      base(c,w,h,.63,.12);const g={ox:830,oy:155,s:50},m=IC.mode,nite=m===2,flood=m===3,top=m===0?'#f7faf8':m===1?'#edf3ee':m===2?'#bfd8d5':'#d7ebe6';tile(c,g,[[0,0],[10,0],[10,5],[6.4,5],[6.4,9],[0,9]],.95,top);
      road(c,g,.2,2.15,9.8,2.95,'x',t,flood);road(c,g,2.7,.2,3.5,8.8,'y',t,flood);
      const bs=[[1.1,1.0,1.2,1.0,2.1], [4.8,1.0,1.3,1.15,2.8],[7.2,1.1,1.2,1.0,1.7],[8.9,1.4,1.0,1.1,2.4],[1.15,3.8,1.1,1.0,1.8],[4.7,3.7,1.45,1.2,2.6],[8.1,3.5,1.2,1.2,2.2],[1.2,5.7,1.3,1.0,2.0],[4.9,5.4,1.25,1.05,3.1],[1.2,7.3,1.3,1.05,1.6],[4.8,7.2,1.15,1.0,2.4]];
      for(let i=0;i<bs.length;i++){const b=bs[i],sh=[SH.paper,SH.te,SH.or,SH.br,SH.ink][(i+(nite?2:0))%5];box(c,g,b[0],b[1],b[2],b[3],0,b[4],sh,nite)}
      for(const [x,y] of [[6.2,1.5],[6.0,3.9],[6.0,6.1]])tree(c,g,x,y,.72,t,x+y,nite);
      for(const [x,y] of [[4.4,1.1],[4.4,6.8],[9.3,1.1],[9.3,3.8]])lp(c,g,x,y,t,x);
      if(m===0){car(c,g,.9,2.55,'x','or',false,.95);car(c,g,6.2,1.2,'y','te',false,.9)}
      if(m===1){for(let i=0;i<5;i++)car(c,g,.8+i*1.75,2.55,'x',i%2?'or':'br',false,.9);car(c,g,3.1,5.4,'y','or',false,.9)}
      if(m===2){car(c,g,(t*.3)%1*9,2.55,'x','te',true,.9);car(c,g,3.1,(t*.25)%1*8,'y','br',true,.9)}
      if(m===3){for(let i=0;i<5;i++){const x=1+i*1.85;line(c,iso(g,x,2.1,.07),iso(g,x+1.2,2.1,.07),'rgba(247,250,248,.64)',1.5);line(c,iso(g,x,2.9,.07),iso(g,x+1.2,2.9,.07),'rgba(247,250,248,.64)',1.5)}car(c,g,6.1,1.7,'y','br',false,.9)}
    },
    4(c,w,h,t){
      base(c,w,h,.62,.12);const g={ox:650,oy:170,s:38};tile(c,g,[[0,0],[18,0],[18,6],[0,6]],.7);
      road(c,g,.3,4.7,17.5,5.5,'x',t);const shares=[28,24,20,16,12],cols=[SH.te,SH.or,SH.br,SH.ink,[SH.te[0],SH.te[1],'#68c5b5']];
      for(let i=0;i<5;i++){const x=2.5+i*2.9,y=2.35,w0=1.55,d=1.3,h=.65+shares[i]*.105;box(c,g,x,y,w0,d,0,h,cols[i],false);const roof=iso(g,x+w0*.5,y+d*.5,h);c.fillStyle=C.paper;c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.arc(roof[0],roof[1],5,0,7);c.fill();c.stroke()}
      tree(c,g,1.3,3.4,.7,t,1,false);tree(c,g,17.1,2.0,.72,t,2,false);tree(c,g,16.8,4.2,.6,t,3,false);
      for(let i=0;i<3;i++)car(c,g,.8+((t*.3+i*.32)%1)*15.8,5.1,'x',i%2?'te':'br',false,.8);
      for(let i=0;i<8;i++)bush(c,g,2.2+i*1.9,1.2,.75,t,i);
    },
    5(c,w,h,t){
      base(c,w,h,.62,.12);const g={ox:780,oy:190,s:45};tile(c,g,[[0,0],[12,0],[12,8],[0,8]],.75,'#edf5f0');
      // simple blocks around the loop
      const bs=[[.8,.7,1.2,1.0,1.8],[9.9,.8,1.3,1.0,2.4],[.9,6.3,1.3,1.0,2.0],[10.0,6.0,1.2,1.2,1.7],[4.7,6.5,1.2,1.0,2.2],[7.0,.8,1.15,1.0,1.5]];
      for(let i=0;i<bs.length;i++){const b=bs[i];box(c,g,b[0],b[1],b[2],b[3],0,b[4],[SH.paper,SH.te,SH.or,SH.br,SH.ink,SH.te][i],false)}
      for(const [x,y] of [[2.4,1.1],[8.0,7.1],[1.2,4.2],[10.8,3.2]])tree(c,g,x,y,.7,t,x+y,false);
      // loop path with 72 sampled points, not a polyline corner
      const pts=Array.from({length:73},(_,i)=>loopPoint(i/72*6.2831853,6,4,4.25,2.55)).map(p=>iso(g,p[0],p[1],.1));
      c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=C.ink;c.lineWidth=20;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.strokeStyle=C.paper;c.lineWidth=14;c.stroke();c.strokeStyle=rgba(C.te,.95);c.lineWidth=2.6;c.setLineDash([10,9]);c.lineDashOffset=-t*12;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();
      const angs=[0,1.2566,2.5133,3.7699,5.0265];
      for(let i=0;i<5;i++){const p=loopPoint(angs[i],6,4,4.25,2.55),s=iso(g,p[0],p[1],0);shadow(c,s[0],s[1]+2,20,8,.14);box(c,g,p[0]-.12,p[1]-.12,.24,.24,0,.75,SH.ink,false);const a=iso(g,p[0],p[1],.85);c.fillStyle=C.or;c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.moveTo(a[0],a[1]-13);c.lineTo(a[0]+13,a[1]);c.lineTo(a[0],a[1]+13);c.lineTo(a[0]-13,a[1]);c.closePath();c.fill();c.stroke();c.fillStyle=C.ink;c.font='600 13px "Red Rose",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(i+1),a[0],a[1]+1);for(let k=0;k<2;k++)tinyPerson(c,g,p[0]+.28+k*.32,p[1]+.45,['or','br','te'][(i+k)%3],t,i*2+k)}
      bus(c,g,(t*.12)%6.2832,t,0);bus(c,g,(t*.12+3.1416)%6.2832,t,0);
    },
    6(c,w,h,t){
      base(c,w,h,.64,.12);const g={ox:760,oy:222,s:46},sel=IC.floor;tile(c,g,[[0,0],[8,0],[8,8],[0,8]],.8,'#edf5f0');road(c,g,.3,6.3,7.7,7.1,'x',t);
      // core shaft and cable spine
      box(c,g,3.7,3.7,.6,.6,-.04,5.45,SH.ink,false);for(let k=1;k<5;k++)box(c,g,3.82,3.82,.36,.36,k*1.25,.12,[SH.or[0],SH.or[1],C.te],false);
      const liftZ=.25+((t*.17)%1)*5.15;box(c,g,3.82,3.82,.36,.36,liftZ,.22,SH.paper,true);
      for(let i=0;i<5;i++){
        const z=.22+i*1.25,dx=i===sel?1.25:0,dy=i===sel?-.35:0,dz=i===sel?.35:0;
        shadow(c,iso(g,4+dx,4+dy,z)[0],iso(g,4+dx,4+dy,z)[1]+6,88,26,.11);
        box(c,g,2+dx,2+dy,4,4,z,0.22,i%2?SH.paper:SH.te,i===sel);
        box(c,g,2.2+dx,2.3+dy,1.1,.7,z+.22,.32,[SH.ink[0],SH.ink[1],C.or],false);
        box(c,g,4.6+dx,3.1+dy,.8,.9,z+.22,.36,[SH.ink[0],SH.ink[1],C.te],false);
        box(c,g,3.1+dx,4.2+dy,1.1,.55,z+.22,.28,[SH.ink[0],SH.ink[1],C.paper],false);
        const p=iso(g,4+dx,4+dy,z+.25);c.fillStyle=i===sel?C.or:C.ink;c.font='600 17px "Red Rose",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(i+1),p[0],p[1]);
        if(i===sel){const a=iso(g,4,4,z+.35),b=iso(g,4+dx,4+dy,z+.35);line(c,a,b,C.or,2.4,[5,4])}
      }
      tree(c,g,1.15,1.1,.68,t,1,false);tree(c,g,6.8,1.15,.68,t,2,false);bush(c,g,1.0,5.1,.8,t,2);tinyPerson(c,g,2.0,6.7,'br',t,.4);tinyPerson(c,g,2.55,6.7,'te',t,.8);
    },
    7(c,w,h,t){
      base(c,w,h,.64,.12);const g1={ox:320,oy:290,s:42},g2={ox:930,oy:290,s:42};
      tile(c,g1,[[0,0],[8,0],[8,8],[0,8]],.85,'#d7e2df');tile(c,g2,[[0,0],[8,0],[8,8],[0,8]],.9,'#d2e8df');
      // before: hard plaza with parking bays
      for(let i=0;i<6;i++){line(c,iso(g1,.8+i*1.25,1.0,.03),iso(g1,.8+i*1.25,3.2,.03),'rgba(247,250,248,.86)',2);line(c,iso(g1,1.05+i*1.25,1.0,.03),iso(g1,1.05+i*1.25,3.2,.03),'rgba(247,250,248,.86)',2)}
      road(c,g1,.3,5.2,7.7,6.05,'x',t);box(c,g1,5.4,.9,1.0,1.0,0,1.1,SH.ink,false);tree(c,g1,2.2,6.3,.55,t,1,false);
      car(c,g1,1.1,2.0,'y','br',false,.9);car(c,g1,.8+((t*.28)%1)*6.6,5.62,'x','or',false,.85);
      // after: park with lawn, pond, path, trees, benches and people
      const lawn=iso(g2,5.9,4.2,.03);shadow(c,lawn[0],lawn[1],120,64,.08);road(c,g2,.3,4.9,7.7,5.35,'x',t);
      const pond=[];for(let i=0;i<20;i++){const a=i/20*6.283;pond.push(iso(g2,5.5+Math.cos(a)*1.45,2.4+Math.sin(a)*.9,.04))}poly(c,pond,'#74b8bc','#397f88',1.3);for(let k=0;k<3;k++)line(c,iso(g2,4.6+k*.6,2.4,.06),iso(g2,5.0+k*.6,2.4,.06),'rgba(247,250,248,.7)',1.2);
      for(const [x,y,sc] of [[1.2,1.2,.75],[3.0,1.4,.64],[6.5,1.2,.7],[7.0,3.6,.68],[1.2,6.7,.72],[3.4,6.8,.63],[6.4,6.7,.72]])tree(c,g2,x,y,sc,t,x+y,false);
      for(const [x,y] of [[2.7,4.7],[5.9,5.9],[6.8,2.7]])bench(c,g2,x,y);
      for(const [x,y,col] of [[2.0,5.2,'or'],[2.5,5.2,'te'],[4.0,4.6,'br'],[4.0,6.0,'te'],[6.2,4.6,'or'],[6.4,6.0,'br']])tinyPerson(c,g2,x,y,col,t,x);
      bush(c,g2,1.1,3.5,.8,t,3);bush(c,g2,7.0,6.2,.7,t,4);
    },
    8(c,w,h,t){
      base(c,w,h,.62,.12);const g={ox:850,oy:160,s:55};tile(c,g,[[0,0],[8,0],[8,8],[0,8]],1.0,'#d5e9e1');
      // one quiet path and paving stones
      const path=[];for(let i=0;i<=20;i++){const u=i/20,y=.6+u*6.4,x=2.9+Math.sin(u*3.14)*.8;path.push(iso(g,x,y,.04))}
      c.save();c.strokeStyle='#efe5ce';c.lineWidth=28;c.lineCap='round';c.beginPath();path.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.strokeStyle='rgba(31,75,91,.16)';c.lineWidth=2;c.setLineDash([12,10]);c.beginPath();path.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();
      tree(c,g,6.15,5.15,.95,t,1,false);lp(c,g,2.1,1.6,t,2);bush(c,g,5.7,1.0,.75,t,3);bush(c,g,1.0,6.6,.8,t,4);bush(c,g,7.0,2.2,.75,t,5);
      bench(c,g,4.05,4.65);
      for(let i=0;i<5;i++){const a=i*1.3,x=4.05+Math.cos(a)*2.05,y=4.65+Math.sin(a)*1.8;if(x>0.5&&x<7.5&&y>0.5&&y<7.5)bush(c,g,x,y,.55,t,i)}
    }
  };
  live.canvas('.ic-sheet',function(c,w,h,t){const n=+c.canvas.dataset.scene;c.lineCap='round';c.lineJoin='round';scene[n](c,w,h,t)},{rest:4,fit:true});
  const $=i=>document.getElementById(i),redraw=n=>{const c=document.querySelector('.ic-sheet[data-scene="'+n+'"]');if(c&&c.redraw)c.redraw()};
  const MODE=[
    {tr:'46%',li:'28%',wa:'0%',pe:'8,400'},
    {tr:'88%',li:'32%',wa:'0%',pe:'14,200'},
    {tr:'31%',li:'92%',wa:'0%',pe:'3,900'},
    {tr:'22%',li:'61%',wa:'38%',pe:'2,600'}
  ];
  live.pick('#icModes',i=>{IC.mode=i;const m=MODE[i];$('icTraffic').textContent=m.tr;$('icLights').textContent=m.li;$('icWater').textContent=m.wa;$('icPeople').textContent=m.pe;if(live.still())redraw(3)},0);
  const FLOOR=[
    {n:'ชั้น 1 · บริการประชาชน',d:'เปิดทุกวัน 08:30–16:30 และมีเคาน์เตอร์ยื่นเรื่อง 4 ช่อง'},
    {n:'ชั้น 2 · ทะเบียนและข้อมูล',d:'ออกเอกสารตัวอย่าง 6 แบบและตรวจสิทธิ์ในวันเดียว'},
    {n:'ชั้น 3 · วางแผนเมือง',d:'ดูแลผังเมือง 14 ย่าน และปรับทางเชื่อมทุกไตรมาส'},
    {n:'ชั้น 4 · ควบคุมงาน',d:'ตรวจโครงการก่อสร้าง 23 แห่งตามแผนประจำปี'},
    {n:'ชั้น 5 · ศูนย์ข้อมูลกลาง',d:'รวมข้อมูลบริการทุกหน่วยไว้ในระบบเดียวสำหรับผู้บริหาร'}
  ];
  live.pick('#icFloors',i=>{IC.floor=i;$('icFloorName').textContent=FLOOR[i].n;$('icFloorNote').textContent=FLOOR[i].d;if(live.still())redraw(6)},2);
  live.say('แผนที่เมืองพร้อมแล้ว');
}
`,
};
