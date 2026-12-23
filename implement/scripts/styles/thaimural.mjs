// Temple Mural: a flat, oblique folk-mural world on deep green plaster.
// Zigzag bands and drifting clouds frame each scene; no perspective, no sacred figures.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "").replace(/\s*([{};>,])\s*/g, "$1");
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "");
const id = "thaimural", S = `[data-style="${id}"]`;
const BG = "#2d4a3e", RD = "#a63d2f", GD = "#d9a93a", CR = "#f0e0bd", BL = "#3f6f8c", INK = "#1f1a17", MU = "#b6c4b0";
const N = 8;
const s = (n, section, body) => slide({
  cls: `tm tm-s${n}`, brand: "กลุ่มอนุรักษ์ผนังเก่า", section,
  foot: "เรื่องสมมติ · ข้อมูลและตัวเลขเพื่อสาธิต", n, total: N,
  back: `<canvas class="tm-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Temple Mural", category: "culture", register: "tourism", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Chonburi&family=Trade+Winds&family=Trirong:wght@400;500;600&display=swap",
  icons: [["buildings", "fill"]],
  routing: {
    useWhen: "เล่าเรื่องสถานที่ วัฒนธรรม ประวัติชุมชน หรือเส้นทางท่องเที่ยวที่ต้องให้ภาพรวมเป็น mural หลายฉากต่อเนื่อง",
    fonts: "Trade Winds EN · Chonburi TH · Trirong TH",
    grammar: "ผนังเขียวเข้มแบบ mural ไม่มี perspective คั่นด้วยลายซิกแซกและเมฆไทย ภาพเมือง เรือ ตลาด และศาลาเป็นแถบสีแบน ข้อความอยู่ในแถบสงบและขยับตามฉาก",
    avoid: "ภาพพระพุทธรูปหรือสัญลักษณ์ศักดิ์สิทธิ์ งานขายแบบตลาดสมัยใหม่ และงานที่ต้องใช้ภาพถ่ายสมจริง"
  },
  css: tightCss(shellCss(id, { a1: GD, a2: RD, a3: BL, bg0: BG, bg1: "#365a4c", ink: CR, muted: MU, line: "rgba(240,224,189,.28)", soft: "#244137" },
    { display: '"Chonburi","Trade Winds",serif', stage: 660, sans: '"Trirong","Leelawadee UI",serif' }) + String.raw`
${S} .slide{background:${BG};color:${CR}}
${S} .tm-sheet{position:absolute;inset:0;width:1280px;height:720px;display:block;background:${BG}}
${S} :is(h1,h2,h3){font-family:"Chonburi",serif;font-weight:400;letter-spacing:-.015em;color:${CR}}
${S} h1{font-size:92px;line-height:1.34;letter-spacing:-.025em}
${S} h2{font-size:52px;line-height:1.34;letter-spacing:-.02em}
${S} p{font-family:"Trirong",serif;font-size:19px;line-height:1.62;color:${CR}}
${S} .tm-lead{font-size:20px;line-height:1.6;color:${CR}}
${S} .tm-head h2{margin-bottom:12px}
${S} .content *{text-shadow:0 1px 0 rgba(31,26,23,.65),0 0 10px rgba(31,26,23,.32)}
${S} :is(.tm-figs button,.tm-rail *,.tm-pigment,.tm-stop) *{text-shadow:none}
html${S}${S} .header{left:50px;top:25px;padding:6px 34px 9px 0;background:linear-gradient(90deg,rgba(45,74,62,.98),rgba(45,74,62,.9) 72%,rgba(45,74,62,0))}
${S} .header .mark{width:31px;height:31px;color:${GD}}
${S} .brand{gap:12px}
${S} .brand-text strong{font:500 14px/1.35 "Trirong",serif;letter-spacing:.03em;color:${CR}}
${S} .brand-text span{font:400 13px/1.35 "Trirong",serif;color:${MU}}
html${S}${S} .footer{right:38px;color:${MU};font:500 13px/1.35 "Trirong",serif;gap:22px;text-shadow:0 1px 2px ${BG},0 0 10px ${BG}}
@keyframes tmUnroll{from{opacity:0;transform:scaleY(.08) translateY(-18px);transform-origin:50% 0;filter:blur(1px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:tmUnroll;animation-duration:.94s;animation-timing-function:cubic-bezier(.18,.8,.22,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:tmUnroll;animation-duration:.82s;animation-timing-function:cubic-bezier(.18,.8,.22,1);animation-fill-mode:both}
${S} .tm-s1 .tm-head{left:56px;top:102px;width:720px}
${S} .tm-s1 .tm-head h1{font-size:88px}
${S} .tm-s1 .tm-head p{width:500px;margin-top:14px}
${S} .tm-s2 .tm-head{left:762px;top:100px;width:462px}
${S} .tm-peak{left:56px;top:104px;width:462px}
${S} .tm-peak b{display:block;font:400 76px/1.28 "Trade Winds","Chonburi",serif;letter-spacing:-.02em;color:${GD}}
${S} .tm-peak span{display:block;font:500 20px/1.45 "Trirong",serif;color:${CR};margin-top:10px}
${S} .tm-s3 .tm-head{left:56px;top:100px;width:400px}
${S} .tm-s3 .tm-head h2{font-size:46px}
${S} .tm-s3 .tm-head p{width:340px}
${S} .tm-s3 .tm-restored{top:312px}
${S} .tm-restored{left:56px;top:292px;width:330px}
${S} .tm-restored b{display:block;font:400 84px/1.38 "Trade Winds","Chonburi",serif;letter-spacing:-.02em;color:${GD}}
${S} .tm-restored span{display:block;font:500 19px/1.45 "Trirong",serif;color:${CR};margin-top:10px}
${S} .tm-find{left:56px;top:482px;width:324px;font-size:18px;line-height:1.5;color:${CR}}
${S} .tm-rail{left:56px;top:546px;width:340px;height:44px;cursor:ew-resize;touch-action:pan-y}
${S} .tm-rail::before{content:"";position:absolute;left:22px;right:22px;top:21px;height:3px;background:linear-gradient(90deg,${RD},${GD},${CR})}
${S} .tm-knob{position:absolute;left:var(--p,0%);top:0;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:${GD};border:4px solid ${BG};box-shadow:0 0 0 2px ${GD},0 4px 10px rgba(31,26,23,.35);cursor:grab}
${S} .tm-knob::after{content:"";position:absolute;left:12px;top:12px;width:12px;height:12px;border-radius:50%;background:${RD}}
${S} .tm-knob:focus-visible{outline:3px solid ${CR};outline-offset:4px}
${S} .tm-rl{position:absolute;top:598px;font:600 16px/1.35 "Trirong",serif;color:${CR};padding:2px 8px 3px;background:${BG};border-bottom:2px solid ${GD}}
${S} .tm-rl.a{left:54px}${S} .tm-rl.b{left:270px;width:126px;text-align:right;padding-right:12px}
${S} .tm-s4 .tm-head{left:56px;top:100px;width:470px}
${S} .tm-pigment{position:absolute;width:340px;font-family:"Trirong",serif;color:${CR}}
${S} .tm-pigment b{display:block;font-size:18px;line-height:1.35;font-weight:600;color:${CR}}
${S} .tm-pigment b i{display:inline-block;width:26px;font-style:normal;color:${CR}}
${S} .tm-pigment span{display:block;font-size:16px;line-height:1.35;color:${CR};margin-left:26px}
${S} .tm-pigment.p1{left:56px;top:496px}${S} .tm-pigment.p2{left:440px;top:496px}${S} .tm-pigment.p3{left:824px;top:496px}
${S} .tm-pigment.p4{left:56px;top:566px}${S} .tm-pigment.p5{left:440px;top:566px}${S} .tm-pigment.p6{left:824px;top:566px}
${S} .tm-s5 .tm-head{left:56px;top:98px;width:432px}
${S} .tm-person-read{left:788px;top:104px;width:430px}
${S} .tm-person-read b{display:block;font:400 22px/1.38 "Chonburi",serif;color:${CR};border-left:4px solid ${GD};padding-left:12px}
${S} .tm-person-read p{font-size:19px;line-height:1.5;margin-top:6px}
${S} .tm-figs{left:112px;top:558px;width:966px;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}
${S} .tm-figs button{min-height:52px;padding:0;border:1.5px solid rgba(240,224,189,.42);border-radius:50%;background:rgba(31,26,23,.82);color:${CR};font:600 17px/1 "Trirong",serif;cursor:pointer;text-shadow:none;transition:transform .18s,background .18s,border-color .18s,color .18s}
${S} .tm-figs button[aria-pressed=true]{background:${GD};color:${INK};border-color:${CR};transform:translateY(-4px)}
${S} .tm-figs button:focus-visible{outline:3px solid ${CR};outline-offset:4px}
${S} .tm-s6 .tm-head{left:56px;top:98px;width:470px}
${S} .tm-s6 .tm-agecopy{left:690px;top:108px;width:470px;font-size:20px;line-height:1.55}
${S} .tm-age-label{position:absolute;top:262px;width:246px;text-align:center;font:500 18px/1.35 "Trirong",serif;color:${CR}}
${S} .tm-age-label.a1{left:96px}${S} .tm-age-label.a2{left:370px}${S} .tm-age-label.a3{left:644px}${S} .tm-age-label.a4{left:918px}
${S} .tm-s7 .tm-head{left:760px;top:414px;width:464px}
${S} .tm-s7 .tm-head h2{font-size:48px}
${S} .tm-s7 .tm-head p{margin-top:8px}
${S} .tm-stop{position:absolute;width:106px;font:500 16px/1.32 "Trirong",serif;color:${CR}}
${S} .tm-stop b{display:block;font:400 24px/1.15 "Trade Winds","Chonburi",serif;color:${GD};font-weight:400}
${S} .tm-stop.s1{left:56px;top:520px}${S} .tm-stop.s2{left:168px;top:538px}${S} .tm-stop.s3{left:280px;top:512px}${S} .tm-stop.s4{left:392px;top:534px}${S} .tm-stop.s5{left:504px;top:514px}
${S} .tm-s8 .tm-head{left:56px;top:134px;width:472px}
${S} .tm-s8 h1{font-size:88px;line-height:1.34;white-space:nowrap}
${S} .tm-s8 .tm-head p{width:380px;margin-top:14px}
@media(max-width:720px){
  ${S} .tm-sheet{position:relative;width:100%;height:auto;aspect-ratio:16/9;order:0}
  ${S} .slide{padding-top:0!important}
  ${S} h1{font-size:46px}${S} h2{font-size:34px}
  ${S} .tm-s1 .tm-head,${S} .tm-s2 .tm-head,${S} .tm-peak,${S} .tm-s3 .tm-head,${S} .tm-restored,${S} .tm-find,${S} .tm-s4 .tm-head,${S} .tm-pigment,${S} .tm-s5 .tm-head,${S} .tm-person-read,${S} .tm-s6 .tm-head,${S} .tm-s6 .tm-agecopy,${S} .tm-age-label,${S} .tm-s7 .tm-head,${S} .tm-stop,${S} .tm-s8 .tm-head{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important}
  ${S} .tm-s1 .tm-head p,${S} .tm-s3 .tm-head p,${S} .tm-s8 .tm-head p{width:auto}
  ${S} .tm-s1 .tm-head h1,${S} .tm-s8 .tm-head h1{font-size:44px;line-height:1.34}
  ${S} .tm-restored b{font-size:58px}
  ${S} .tm-rail{position:relative!important;inset:auto!important;width:auto!important;margin-right:12px}
  ${S} .tm-rl{position:relative!important;inset:auto!important;display:inline-block;width:auto!important;text-align:left!important;margin:8px 18px 0 0}
  ${S} .tm-pigment span{margin-left:0}
  ${S} .tm-figs{position:relative!important;inset:auto!important;width:auto!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
  ${S} .tm-figs button{min-height:50px}
  ${S} .tm-stop{display:inline-block;margin:0 14px 10px 0}
}
`),
  slides: [
    s(1, " mural เมือง", `<div class="tm-head"><h1 data-words>เมืองหนึ่ง<br>ในลวดลายเดียว</h1><p class="tm-lead" data-animate>กำแพง ศาลา และสายน้ำถูกเล่าต่อกันบนผนังแผ่นเดียว โดยไม่ต้องมีจุดรวมสายตา</p></div>`),
    s(2, "ขบวนเรือ", `<div class="tm-peak"><b>45,000</b><span>คนในเดือนธันวาคม · ตัวอย่างข้อมูล</span></div><div class="tm-head"><h2 data-words>หนึ่งปี<br>ผ่านขบวนเรือสิบสองลำ</h2><p data-animate>เรือแต่ละลำใหญ่ตามจำนวนผู้มาเยือนของเดือนนั้น ขบวนจึงอ่านจังหวะทั้งปีได้ในสายเดียว</p></div>`),
    s(3, "คืนสีผนัง", `<div class="tm-head"><h2 data-words>หน้าต่างเดียว<br>คืนสีผนัง</h2><p data-animate>เมื่อเลื่อนหน้าต่างตรวจสภาพ สีเดิมจะค่อย ๆ กลับมา พร้อมร่องรอยที่พบใต้ฝุ่น</p></div><div class="tm-restored"><b id="tmPct">60%</b><span>ผนังที่คืนสีแล้ว</span></div><p class="tm-find" id="tmFind" aria-live="polite">พบเส้นทองใต้ฝุ่นหนา 2 ชั้น</p><div class="tm-rail" id="tmRail"><div class="tm-knob" id="tmK"></div></div><p class="tm-rl a">ยังซีด</p><p class="tm-rl b">สีกลับมาครบ</p>`),
    s(4, "หกแร่", `<div class="tm-head"><h2 data-words>หกแร่<br>ทำให้ผนังมีชีวิต</h2><p data-animate>สีทุกโทนมาจากหินและดินที่บดละเอียด แล้วผสมด้วยน้ำและตัวยึดในท้องถิ่น</p></div><p class="tm-pigment p1"><b><i>01</i>ดินแดง</b><span>เหล็ก(III) ออกไซด์</span></p><p class="tm-pigment p2"><b><i>02</i>หินมาลาคีต์</b><span>ทองแดงคาร์บอเนต</span></p><p class="tm-pigment p3"><b><i>03</i>หินอะซูไรต์</b><span>ทองแดงคาร์บอเนต</span></p><p class="tm-pigment p4"><b><i>04</i>ดินเหลือง</b><span>เหล็ก(III) ไฮดรอกไซด์</span></p><p class="tm-pigment p5"><b><i>05</i>หินปูนขาว</b><span>แคลเซียมคาร์บอเนต</span></p><p class="tm-pigment p6"><b><i>06</i>แร่ไพโรลูไซต์</b><span>แมงกานีสออกไซด์</span></p>`),
    s(5, "ตลาดผนัง", `<div class="tm-head"><h2 data-words>แปดคน<br>ในตลาดเดียว</h2><p data-animate>แต่ละคนพาข้าวของและเรื่องราวของตัวเองเข้ามาในภาพเดียวกัน</p></div><div class="tm-person-read" aria-live="polite"><b id="tmPName">พ่อค้าข้าว</b><p id="tmPNote">แบกกระสอบข้าวสารไปวางที่แผงกลางตลาด</p></div><div class="tm-figs" id="tmFigs" role="group" aria-label="เลือกคนในตลาด"><button type="button" aria-label="พ่อค้าข้าว">01</button><button type="button" aria-label="แม่ค้าผ้า">02</button><button type="button" aria-label="ช่างปั้นหม้อ">03</button><button type="button" aria-label="คนขายปลา">04</button><button type="button" aria-label="คนขายผลไม้">05</button><button type="button" aria-label="ช่างตีมีด">06</button><button type="button" aria-label="เด็กส่งน้ำ">07</button><button type="button" aria-label="คนเก็บค่าเรือ">08</button></div>`),
    s(6, "ผนังแก่ตัว", `<div class="tm-head"><h2 data-words>ผนังไม่ได้จาง<br>ในคืนเดียว</h2></div><p class="tm-agecopy" data-animate>ความชื้นและแสงค่อย ๆ เปลี่ยนสีผนังจากสดเป็นซีด แล้วลอกหลุดในที่สุด</p><p class="tm-age-label a1">สีสด</p><p class="tm-age-label a2">ปูนบาน</p><p class="tm-age-label a3">สีซีด</p><p class="tm-age-label a4">ลอกหลุด</p>`),
    s(7, "เส้นทางศาลา", `<div class="tm-head"><h2 data-words>ห้าศาลา<br>หนึ่งเส้นทางซิกแซก</h2><p data-animate>เส้นทางของผู้มาเยือนไม่ตรง แต่ทุกรอยเลี้ยวพาไปพบเรื่องเล่าถัดไปบนผนัง</p></div><p class="tm-stop s1"><b>01</b>ประตูเมือง</p><p class="tm-stop s2"><b>02</b>ศาลาริมน้ำ</p><p class="tm-stop s3"><b>03</b>โรงช่างสี</p><p class="tm-stop s4"><b>04</b>ตลาดเก่า</p><p class="tm-stop s5"><b>05</b>หอชมภาพ</p>`),
    s(8, "ท้องฟ้าทอง", `<div class="tm-head"><h1 data-words>ท้องฟ้าทอง<br>นกตัวเดียวบินต่อ</h1><p class="tm-lead" data-animate>หลังเรื่องเล่าทั้งหมดบนผนัง ยังเหลือท้องฟ้าทองและนกตัวเดียวที่พาเราเดินทางต่อ</p></div>`),
  ].join(""),
  script: tightJs(liveJs + String.raw`
{
  const T={pct:60};
  const M={
    bg:'#2d4a3e',red:'#a63d2f',red2:'#7e2e25',gold:'#d9a93a',gold2:'#b78a2e',cream:'#f0e0bd',cream2:'#d4be98',
    blue:'#3f6f8c',blue2:'#2e566d',ink:'#1f1a17',green:'#2f5b48',green2:'#234638',fade:'#b9ac92',plaster:'#c9bda6'
  };
  const rr=(i,k)=>{const v=Math.sin((i+1)*12.9898+(k+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function base(c,w,h,lx=.25,ly=.15){
    c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);c.clearRect(0,0,w,h);c.fillStyle=M.bg;c.fillRect(0,0,w,h);
    let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#355949');g.addColorStop(.55,M.bg);g.addColorStop(1,'#20382f');c.fillStyle=g;c.fillRect(0,0,w,h);
    g=c.createRadialGradient(lx*w,ly*h,0,lx*w,ly*h,w*.72);g.addColorStop(0,'rgba(122,151,115,.25)');g.addColorStop(.45,'rgba(77,115,88,.07)');g.addColorStop(1,'rgba(18,36,28,.24)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.lineCap='round';
    // plaster fibres and hairline cracks are part of the wall, not random dust
    for(let i=0;i<38;i++){let x=rr(i,1)*w,y=rr(i,2)*h;c.strokeStyle='rgba(240,224,189,'+(.022+rr(i,3)*.035)+')';c.lineWidth=.55;c.beginPath();c.moveTo(x,y);for(let q=1;q<4;q++){x+=(rr(i,4+q)-.5)*20;y+=(rr(i,8+q)-.5)*12;c.lineTo(x,y)}c.stroke()}
  }
  function sinthao(c,w,y){
    const step=32,h=11;
    c.save();
    for(let i=0;i<Math.ceil(w/step)+1;i++){
      const x=i*step,col=[M.red,M.gold,M.blue][i%3];
      c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+step*.5,y+h);c.lineTo(x+step,y);c.lineTo(x+step*.5,y-h);c.closePath();c.fill();
      c.strokeStyle=M.ink;c.lineWidth=2;c.stroke();c.strokeStyle='rgba(240,224,189,.78)';c.lineWidth=1;c.stroke();
      c.strokeStyle=M.gold;c.lineWidth=1;c.beginPath();c.moveTo(x+step*.24,y);c.lineTo(x+step*.5,y+h*.58);c.lineTo(x+step*.76,y);c.stroke();
      c.fillStyle=M.cream;c.beginPath();c.arc(x+step*.5,y,1.7,0,7);c.fill();
    }
    c.strokeStyle=M.gold;c.lineWidth=2.2;c.beginPath();c.moveTo(0,y-h-5);c.lineTo(w,y-h-5);c.moveTo(0,y+h+5);c.lineTo(w,y+h+5);c.stroke();
    c.strokeStyle='rgba(240,224,189,.7)';c.lineWidth=.9;c.beginPath();c.moveTo(0,y-h-8);c.lineTo(w,y-h-8);c.moveTo(0,y+h+8);c.lineTo(w,y+h+8);c.stroke();
    c.restore();
  }
  function cloud(c,x,y,s,col,t,ph=0){
    c.save();c.translate(x+t*4.2,y+Math.sin(t*.18+ph)*2);c.scale(s,s);c.fillStyle=col;c.globalAlpha=.94;
    c.beginPath();c.moveTo(-72,22);c.bezierCurveTo(-52,-5,-20,-12,1,-6);c.bezierCurveTo(18,-31,57,-30,67,4);c.bezierCurveTo(84,-3,95,15,80,27);c.bezierCurveTo(48,36,-10,31,-52,38);c.bezierCurveTo(-60,32,-69,27,-72,22);c.closePath();c.fill();
    c.strokeStyle=M.ink;c.lineWidth=2.2;c.stroke();c.strokeStyle='rgba(240,224,189,.86)';c.lineWidth=1;c.stroke();
    c.strokeStyle=M.gold;c.lineWidth=3.2;c.globalAlpha=.9;c.beginPath();c.moveTo(-39,15);c.bezierCurveTo(-54,-18,-7,-31,8,-8);c.bezierCurveTo(22,-25,49,-16,44,10);c.stroke();
    c.lineWidth=1.3;c.beginPath();c.arc(12,7,9,0,7);c.stroke();c.beginPath();c.arc(12,7,3,0,7);c.stroke();
    for(let i=0;i<7;i++){c.fillStyle=i%2?M.gold:M.cream;c.beginPath();c.arc(-52+i*19,22+Math.sin(i)*3,2.2,0,7);c.fill()}
    c.restore();
  }
  function shadow(c,x,y,rx,ry,a=.28){if(!(rx>0&&ry>0))return;c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(15,24,19,'+a+')');g.addColorStop(.58,'rgba(15,24,19,'+a*.55+')');g.addColorStop(1,'rgba(15,24,19,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}
  function poly(c,pts,fill,stroke=null,lw=1){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
  function line(c,a,b,col,lw=1,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore()}
  function wave(c,x,y,w,col,t,ph=0){c.save();c.strokeStyle=col;c.lineWidth=3;c.lineCap='round';for(let i=0;i<3;i++){const yy=y+i*13,x0=x+((t*12+ph*31+i*90)%90);c.beginPath();c.moveTo(x0,yy);c.bezierCurveTo(x0+40,yy-10,x0+78,yy+10,x0+116,yy-2);c.stroke()}c.restore()}
  function boat(c,x,y,s,hull,sail,t,ph=0,flip=1){
    c.save();c.translate(x,y+Math.sin(t*.55+ph)*4);c.rotate(Math.sin(t*.3+ph)*.025);c.scale(s*flip,s);
    shadow(c,8,36,85,16,.22);
    c.fillStyle=hull;c.beginPath();c.moveTo(-72,-12);c.quadraticCurveTo(-51,35,0,40);c.quadraticCurveTo(51,35,75,-12);c.quadraticCurveTo(42,19,0,23);c.quadraticCurveTo(-42,19,-72,-12);c.closePath();c.fill();
    c.strokeStyle=M.cream;c.lineWidth=2;c.beginPath();c.moveTo(-55,2);c.quadraticCurveTo(0,27,58,2);c.stroke();
    line(c,[0,22],[0,-72],M.ink,3);
    poly(c,[[3,-70],[52,-35],[6,-11]],sail,M.ink,1.4);
    poly(c,[[-4,-53],[-43,-25],[-4,-11]],M.cream,M.ink,1.1);
    poly(c,[[0,-72],[17,-63],[0,-56]],M.gold,null);
    line(c,[-4,-16],[72,25],M.gold2,2.1);line(c,[4,-12],[-73,26],M.gold2,2.1);
    c.strokeStyle=M.cream;c.lineWidth=1;c.beginPath();c.moveTo(-37,-1);c.lineTo(48,-1);c.stroke();c.restore();
  }
  function pavilion(c,x,y,s,roof,t,ph=0){
    const under=roof===M.red?M.gold:roof===M.gold?M.red2:M.gold;
    c.save();c.translate(x,y+Math.sin(t*.35+ph)*1.4);c.scale(s,s);shadow(c,8,70,98,23,.34);
    // raised platform, slender posts and open patterned panels
    poly(c,[[-89,64],[89,64],[98,78],[-98,78]],M.gold2,M.ink,2.1);
    line(c,[-86,68],[86,68],M.cream,1.2);line(c,[-78,74],[78,74],M.gold,1.3);
    for(let i=-4;i<=4;i++){c.fillStyle=i%2?M.gold:M.cream;c.beginPath();c.arc(i*19,72,2.1,0,7);c.fill()}
    for(let i=-2;i<=2;i++){
      poly(c,[[i*27-4,18],[i*27+4,18],[i*27+5,63],[i*27-5,63]],M.red,M.ink,1.4);
      line(c,[i*27-1,22],[i*27-1,59],M.cream,1);
    }
    for(let i=-2;i<2;i++){
      const x0=i*27+6;poly(c,[[x0,27],[x0+15,27],[x0+15,57],[x0,57]],M.blue2,M.ink,1.1);
      for(let k=0;k<3;k++)line(c,[x0+2,32+k*8],[x0+13,36+k*8],M.gold,1.2);
      line(c,[x0+7,29],[x0+7,55],M.cream,1);
    }
    // Three steep Thai gables overlap from the broad lower eave to the narrow ridge.
    const gables=[{eave:31,half:92,ridge:-10,rh:21,h:41},{eave:5,half:68,ridge:-37,rh:14,h:42},{eave:-20,half:48,ridge:-64,rh:8,h:44}];
    for(let gi=0;gi<gables.length;gi++){
      const g=gables[gi],tone=[M.red,M.green][gi%2];
      const gable=()=>{c.beginPath();c.moveTo(-g.half,g.eave);c.bezierCurveTo(-g.half*.7,g.eave-g.h*.28,-g.rh*2.1,g.ridge-g.h*.08,-g.rh,g.ridge);c.quadraticCurveTo(0,g.ridge-4,g.rh,g.ridge);c.bezierCurveTo(g.rh*2.1,g.ridge-g.h*.08,g.half*.7,g.eave-g.h*.28,g.half,g.eave);c.closePath()};
      c.save();gable();c.clip();
      c.fillStyle=tone;c.fillRect(-g.half-4,g.ridge-8,g.half*2+8,g.h+12);
      // Alternating orange and green clay tile rows run across every gable.
      for(let row=0;row<8;row++){
        const y0=g.eave-(row+1)*g.h/8;c.fillStyle=(row+gi)%2?M.green:M.red;c.fillRect(-g.half-4,y0,g.half*2+8,g.h/8+1.5);
        c.strokeStyle=row%2?'rgba(240,224,189,.32)':'rgba(31,26,23,.30)';c.lineWidth=1;c.beginPath();c.moveTo(-g.half,y0+g.h/8);c.quadraticCurveTo(0,y0+g.h/8+5,g.half,y0+g.h/8);c.stroke();
      }
      // A deep shaded plane makes the steep roof read in depth.
      c.fillStyle='rgba(31,26,23,.18)';c.beginPath();c.moveTo(g.rh,g.ridge);c.bezierCurveTo(g.rh*1.8,g.ridge+9,g.half*.7,g.eave-g.h*.3,g.half,g.eave);c.lineTo(g.half,g.eave+4);c.lineTo(g.rh,g.ridge+5);c.closePath();c.fill();c.restore();
      gable();c.fillStyle=tone;c.fill();c.strokeStyle=M.ink;c.lineWidth=3;c.stroke();
      // Thick gold bargeboards and a pale inner edge follow both steep curved slopes.
      for(const d of [-1,1]){
        c.beginPath();c.moveTo(d*g.half,g.eave);c.bezierCurveTo(d*g.half*.7,g.eave-g.h*.28,d*g.rh*2.1,g.ridge-g.h*.08,d*g.rh,g.ridge);c.strokeStyle=M.ink;c.lineWidth=7.5;c.stroke();c.strokeStyle=M.gold;c.lineWidth=4.6;c.stroke();c.strokeStyle=M.cream;c.lineWidth=1.15;c.stroke();
      }
      line(c,[-g.rh,g.ridge],[g.rh,g.ridge],M.gold,4);line(c,[-g.rh+2,g.ridge-2],[g.rh-2,g.ridge-2],M.cream,1);
      // Slim, upward-curving ridge finials: longer on the top gable, shorter on the tiers below.
      const fin=gi===2?34:17;
      for(const d of [-1,1]){
        c.beginPath();c.moveTo(d*(g.rh-2),g.ridge+1);c.bezierCurveTo(d*(g.rh+8),g.ridge-5,d*(g.rh+7),g.ridge-fin*.62,d*(g.rh+15),g.ridge-fin);c.bezierCurveTo(d*(g.rh+11),g.ridge-fin*.54,d*(g.rh+5),g.ridge-10,d*(g.rh-1),g.ridge-5);c.closePath();c.fillStyle=M.gold;c.fill();c.strokeStyle=M.ink;c.lineWidth=1.5;c.stroke();
      }
    }
    c.restore();
  }
  function tree(c,x,y,s,t,ph=0){
    c.save();c.translate(x,y);c.scale(s,s);shadow(c,8,49,62,17,.24);
    // tapered trunk and three visible limbs
    c.beginPath();c.moveTo(-8,45);c.bezierCurveTo(-4,11,-10,-25,-1,-63);c.lineTo(8,-62);c.bezierCurveTo(8,-20,13,12,10,45);c.closePath();c.fillStyle=M.gold2;c.fill();c.strokeStyle=M.ink;c.lineWidth=1.8;c.stroke();c.strokeStyle=M.cream;c.lineWidth=.8;c.stroke();
    for(const [bx,by,ex,ey] of [[0,-31,-34,-58],[1,-41,35,-69],[0,-24,-47,-34],[3,-42,6,-83]]){line(c,[bx,by],[ex,ey],M.ink,5);line(c,[bx,by],[ex,ey],M.gold,2.4)}
    const clusters=[[-37,-61,23],[-7,-79,22],[31,-66,24],[-53,-35,19],[49,-39,21]];
    for(let q=0;q<clusters.length;q++){
      const [cx,cy,rad]=clusters[q],base=[M.green,M.red,M.gold,M.blue,M.green][q];
      for(let i=0;i<10;i++){
        const a=-2.9+i*.62+rr(q*13+i,3)*.3,r=rad*(.38+rr(q*17+i,4)*.68);
        const lx=cx+Math.cos(a)*r,ly=cy+Math.sin(a)*r*.66;
        c.save();c.translate(lx,ly);c.rotate(a+Math.sin(t*.4+ph+q)*.03);c.scale(.62+rr(q*19+i,5)*.34,.62+rr(q*23+i,6)*.34);
        c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(0,-10,16,0);c.quadraticCurveTo(0,10,-14,0);c.closePath();c.fillStyle=base;c.fill();c.strokeStyle=M.ink;c.lineWidth=1.5;c.stroke();c.strokeStyle='rgba(240,224,189,.9)';c.lineWidth=.75;c.stroke();
        line(c,[-11,0],[13,0],M.gold,1.1);c.restore();
      }
    }
    // a few fruit and dew points keep the clusters from reading as plain dabs
    for(let i=0;i<8;i++){c.fillStyle=i%2?M.gold:M.red;c.beginPath();c.arc(-58+rr(i,8)*116,-87+rr(i,9)*62,2.2+rr(i,10)*1.3,0,7);c.fill();c.strokeStyle=M.cream;c.lineWidth=.7;c.stroke()}
    c.restore();
  }
  function figure(c,x,y,s,shirt,item=0,t=0,ph=0,active=false){
    c.save();c.translate(x,y+Math.sin(t*.5+ph)*2+(active?-8:0));c.scale(s,s);
    if(active){c.strokeStyle=M.gold;c.lineWidth=5;c.beginPath();c.ellipse(0,52,39,14,0,0,7);c.stroke();c.strokeStyle=M.cream;c.lineWidth=1;c.stroke()}
    shadow(c,0,60,36,11,.26);
    // Jongkraben: a wrap-around lower garment with a folded front panel and tied waist.
    const jk=[M.blue,M.red,M.green][item%3];
    c.fillStyle=M.ink;c.beginPath();c.ellipse(-11,67,10,4,0,0,7);c.fill();c.beginPath();c.ellipse(12,67,10,4,0,0,7);c.fill();
    poly(c,[[-22,38],[22,38],[30,65],[-30,65]],jk,M.ink,1.5);
    c.save();c.beginPath();c.moveTo(-22,38);c.lineTo(22,38);c.lineTo(30,65);c.lineTo(-30,65);c.closePath();c.clip();
    for(let i=0;i<5;i++)line(c,[-30+i*15,38],[-18+i*13,66],i%2?M.cream:M.gold,1.35);
    poly(c,[[-8,37],[8,37],[13,64],[-13,64]],M.cream2,M.ink,1.1);
    for(let i=0;i<4;i++)line(c,[-7+i*4,40],[0+i*4,62],i%2?M.gold:M.red,1.2);
    c.restore();
    // Loose sleeves and the folded top edge of the jongkraben.
    poly(c,[[-23,14],[-38,34],[-31,42],[-14,25]],M.cream2,M.ink,1.3);poly(c,[[23,14],[38,34],[31,42],[14,25]],M.cream2,M.ink,1.3);
    line(c,[-34,34],[-25,26],M.gold,2);line(c,[34,34],[25,26],M.gold,2);line(c,[-26,38],[26,38],M.gold,4);line(c,[-25,40],[25,40],M.cream,1);
    // wrapped torso with one of three woven patterns
    c.beginPath();c.moveTo(-18,8);c.quadraticCurveTo(0,4,18,8);c.lineTo(25,47);c.quadraticCurveTo(0,54,-25,47);c.closePath();c.fillStyle=shirt;c.fill();
    c.save();c.clip();c.strokeStyle=item%3===0?M.gold:item%3===1?M.cream:M.blue;c.lineWidth=item%3===0?3:2;
    if(item%3===0){for(let i=0;i<6;i++)line(c,[-30,12+i*8],[30,16+i*8],M.gold,2.3)}
    else if(item%3===1){for(let i=0;i<7;i++)line(c,[-30+i*10,7],[-20+i*10,52],M.cream,1.6);for(let i=0;i<5;i++)line(c,[-25,14+i*9],[25,9+i*9],M.gold,1.2)}
    else {for(let i=0;i<5;i++){line(c,[-26,12+i*9],[0,18+i*9],M.cream,1.5);line(c,[0,18+i*9],[26,11+i*9],M.gold,1.5)}}
    c.restore();
    c.strokeStyle=M.ink;c.lineWidth=1.6;c.stroke();c.strokeStyle='rgba(240,224,189,.85)';c.lineWidth=.8;c.stroke();
    // Sabai cloth crosses one shoulder and trails past the opposite hip.
    poly(c,[[-21,8],[-8,3],[24,40],[15,49]],M.cream,M.ink,1.3);line(c,[-17,10],[18,41],M.gold,2.2);line(c,[-13,7],[21,36],M.red,1.1);
    poly(c,[[-20,8],[-34,18],[-27,29],[-14,17]],M.gold,M.ink,1.1);line(c,[-29,19],[-20,13],M.cream,1.1);
    // patterned waist sash and collar
    line(c,[-22,40],[22,40],M.gold,4);line(c,[-21,42],[21,42],M.cream,1);
    c.beginPath();c.moveTo(-14,9);c.lineTo(0,22);c.lineTo(14,9);c.strokeStyle=M.ink;c.lineWidth=3;c.stroke();c.strokeStyle=M.cream;c.lineWidth=1.1;c.stroke();
    // Neck, face, and three everyday hair wraps instead of repeated pointed hats.
    poly(c,[[-5,1],[5,1],[7,13],[-7,13]],M.cream,M.ink,1.1);
    c.fillStyle=M.cream;c.beginPath();c.ellipse(0,-11,15,18,0,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1.4;c.stroke();c.strokeStyle='rgba(240,224,189,.9)';c.lineWidth=.7;c.stroke();
    c.fillStyle=M.ink;c.beginPath();c.moveTo(-17,-17);c.quadraticCurveTo(-17,-29,-6,-31);c.quadraticCurveTo(3,-37,12,-28);c.quadraticCurveTo(19,-25,17,-15);c.quadraticCurveTo(4,-22,-17,-17);c.closePath();c.fill();
    if(item%3===0){
      // Square cloth folded low across the crown, with one short loose end.
      poly(c,[[-18,-24],[-3,-33],[17,-25],[15,-17],[-12,-17]],M.gold,M.ink,1.35);line(c,[-13,-22],[11,-21],M.red,1.4);poly(c,[[13,-22],[24,-16],[19,-7],[11,-14]],M.cream,M.ink,1.1);
    }else if(item%3===1){
      // Side-swept hair and a small tied topknot.
      c.fillStyle=M.ink;c.beginPath();c.arc(-8,-31,7,0,7);c.fill();c.strokeStyle=M.cream2;c.lineWidth=1.8;c.beginPath();c.arc(-8,-31,7,0,7);c.stroke();
      line(c,[-12,-26],[10,-22],M.cream2,1.3);
    }else{
      // Center-parted hair with a narrow woven band, no brim or cone.
      line(c,[-1,-31],[1,-21],M.cream,1.2);line(c,[-16,-21],[16,-20],M.gold,2.5);line(c,[-15,-19],[15,-18],M.cream,.9);
    }
    line(c,[-9,-8],[-4,-7],M.ink,1.6);line(c,[4,-7],[9,-8],M.ink,1.6);line(c,[-4,2],[4,2],M.red2,1.4);
    // role-specific goods, each with a white highlight and gold tie
    if(item===0){poly(c,[[25,20],[48,15],[51,47],[28,52]],M.gold2,M.ink,1.4);line(c,[30,22],[44,19],M.cream,1.5);line(c,[29,44],[49,40],M.gold,2)}
    else if(item===1){poly(c,[[-45,15],[24,5],[42,35],[-21,47]],M.red,M.ink,1.4);for(let i=0;i<3;i++)line(c,[-35+i*18,22+i*2],[27+i*5,31+i*2],i%2?M.cream:M.gold,2)}
    else if(item===2){c.strokeStyle=M.gold;c.lineWidth=5;c.beginPath();c.arc(-35,35,14,0,7);c.stroke();c.strokeStyle=M.cream;c.lineWidth=1;c.stroke()}
    else if(item===3){poly(c,[[29,22],[53,16],[57,41],[32,49]],M.blue,M.ink,1.4);c.strokeStyle=M.cream;c.lineWidth=1.2;c.beginPath();c.moveTo(35,28);c.quadraticCurveTo(43,22,49,32);c.stroke()}
    else if(item===4){poly(c,[[23,12],[44,5],[51,26],[28,33]],M.gold,M.ink,1.4);for(let i=0;i<3;i++){c.fillStyle=i===1?M.red:M.cream;c.beginPath();c.arc(30+i*7,19+i*2,4,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1;c.stroke()}}
    else if(item===5){line(c,[29,8],[45,50],M.cream,5);line(c,[29,8],[45,50],M.ink,1)}
    else if(item===6){poly(c,[[-27,18],[-48,9],[-52,25],[-29,34]],M.blue,M.ink,1.4);line(c,[-43,14],[-34,28],M.cream,1.4)}
    else if(item===7){c.fillStyle=M.gold;c.beginPath();c.arc(34,24,12,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1.4;c.stroke();c.fillStyle=M.red2;c.beginPath();c.arc(34,24,4,0,7);c.fill()}
    c.restore();
  }
  function roofHall(c,x,y,s,roof,t,ph=0){pavilion(c,x,y,s,roof,t,ph)}
  function cityWall(c,x0,x1,y,t){
    c.save();c.fillStyle=M.gold;c.fillRect(x0,y,x1-x0,72);c.fillStyle=M.red;c.fillRect(x0,y+64,x1-x0,22);
    for(let x=x0+7;x<x1;x+=42){poly(c,[[x,y],[x+26,y],[x+26,y-22],[x,y-22]],M.gold,M.ink,1.4);c.strokeStyle='rgba(240,224,189,.9)';c.lineWidth=.8;c.stroke();line(c,[x+13,y-16],[x+13,y-5],M.red,2)}
    for(let x=x0+58;x<x1-40;x+=128){poly(c,[[x,y+30],[x+34,y+30],[x+34,y+65],[x,y+65]],M.ink,1);poly(c,[[x+8,y+36],[x+26,y+36],[x+26,y+65],[x+8,y+65]],M.red2,M.cream,.7)}
    for(let x=x0+82;x<x1-54;x+=204){const yy=y-23;line(c,[x,yy+18],[x,yy-16],M.cream,1.5);poly(c,[[x,yy-16],[x+24,yy-8],[x,yy+2]],x%2?M.blue:M.red,M.ink,1);line(c,[x+3,yy-13],[x+18,yy-8],M.gold,1)}
    for(let x=x0+12;x<x1;x+=24)line(c,[x,y+37],[x+10,y+44],x%2?M.cream:M.gold,1);
    line(c,[x0,y+17],[x1,y+17],M.cream,1.5);line(c,[x0,y+62],[x1,y+62],M.gold,2.2);c.restore();
  }
  function wallMural(c,x,y,w,h,t,age=0){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=M.gold;c.fillRect(x,y,w,h);
    c.fillStyle=M.green;c.fillRect(x,y+h*.48,w,h*.52);
    let g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(240,224,189,.2)');g.addColorStop(1,'rgba(31,26,23,.16)');c.fillStyle=g;c.fillRect(x,y,w,h);
    c.fillStyle=M.blue;c.beginPath();c.moveTo(x,y+h*.68);c.bezierCurveTo(x+w*.28,y+h*.53,x+w*.58,y+h*.78,x+w,y+h*.58);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fill();
    for(let i=0;i<4;i++)wave(c,x+w*(.08+i*.22),y+h*(.68+(i%2)*.06),w*.18,M.cream,t,i);
    cloud(c,x+w*.16,y+h*.18,w*.0028,M.cream,t,1);cloud(c,x+w*.63,y+h*.15,w*.0025,M.cream,t,2);
    cityWall(c,x+w*.04,x+w*.96,y+h*.43,t);
    pavilion(c,x+w*.28,y+h*.30,w*.0026,M.red,t,.3);pavilion(c,x+w*.7,y+h*.27,w*.0024,M.gold,t,1.6);
    tree(c,x+w*.12,y+h*.57,w*.0022,t,1.3);tree(c,x+w*.89,y+h*.56,w*.0021,t,2.2);
    figure(c,x+w*.46,y+h*.63,w*.0016,M.red,0,t,0,false);figure(c,x+w*.55,y+h*.6,w*.0015,M.blue,1,t,1,false);
    if(age>0){
      c.fillStyle='rgba(240,224,189,'+(age*.18)+')';c.fillRect(x,y,w,h);
      for(let i=0;i<6+age*5;i++){const px=x+rr(i,age+11)*w,py=y+rr(i,age+17)*h,r=8+rr(i,age+20)*24;c.fillStyle='rgba(201,189,166,'+(.15+age*.08)+')';c.beginPath();c.arc(px,py,r,0,7);c.fill()}
      c.strokeStyle='rgba(31,26,23,'+(.15+age*.12)+')';c.lineWidth=1;for(let i=0;i<3+age*3;i++){const px=x+rr(i,30)*w;c.beginPath();c.moveTo(px,y+h*(.05+rr(i,31)*.4));c.lineTo(px+10,y+h*.48);c.lineTo(px-4,y+h*.8);c.stroke()}
    }
    c.restore();
  }
  function boatProcession(c,w,h,t){
    c.save();c.fillStyle=M.blue2;c.beginPath();c.moveTo(0,h*.45);c.bezierCurveTo(w*.25,h*.39,w*.56,h*.53,w,h*.39);c.lineTo(w,h*.9);c.lineTo(0,h*.9);c.closePath();c.fill();c.restore();
    for(let i=0;i<9;i++)wave(c,34+i*156,512+(i%2)*35,190,'rgba(240,224,189,.58)',t,i*.2);
    const vals=[18,21,26,42,36,29,27,25,24,31,38,45],months=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
    const linePts=[];for(let i=0;i<12;i++){const x=80+i*101,y=438+Math.sin(i*1.08)*50;linePts.push([x,y,vals[i],months[i]])}
    c.save();c.strokeStyle='rgba(31,26,23,.42)';c.lineWidth=7;c.beginPath();linePts.forEach((p,i)=>i?c.lineTo(p[0],p[1]-18):c.moveTo(p[0],p[1]-18));c.stroke();c.strokeStyle=M.gold;c.lineWidth=3;c.setLineDash([7,7]);c.beginPath();linePts.forEach((p,i)=>i?c.lineTo(p[0],p[1]-18):c.moveTo(p[0],p[1]-18));c.stroke();c.restore();
    for(let i=0;i<linePts.length;i++){
      const [x,y,v,m]=linePts[i],s=.34+v/115;
      c.save();c.strokeStyle='rgba(240,224,189,.62)';c.lineWidth=1.4;for(let q=0;q<3;q++){c.beginPath();c.moveTo(x-48-q*11,y+24+q*6);c.quadraticCurveTo(x-28-q*8,y+32+q*5,x-7-q*5,y+24+q*5);c.stroke()}c.restore();
      boat(c,x,y,s,i%3===0?M.red:(i%3===1?M.gold:M.blue),i%2?M.cream:M.gold,t,i*.55,i%2?-1:1);
      c.save();c.textAlign='center';c.textBaseline='middle';c.font='600 20px "Trirong",serif';c.lineWidth=4;c.strokeStyle=M.ink;c.strokeText(m,x,562);c.fillStyle=M.cream;c.fillText(m,x,562);c.strokeStyle=M.gold;c.lineWidth=1.5;c.beginPath();c.moveTo(x-17,578);c.lineTo(x+17,578);c.stroke();c.restore();
    }
  }
  function pigments(c,w,h,t){
    const cols=[M.red,M.green,M.blue,M.gold,M.cream,M.ink],xs=[120,320,520,720,920,1110];
    c.save();c.fillStyle='rgba(31,26,23,.16)';c.beginPath();c.moveTo(54,444);c.bezierCurveTo(324,425,752,463,1218,433);c.lineTo(1218,480);c.bezierCurveTo(756,505,338,474,54,487);c.closePath();c.fill();c.restore();
    for(let i=0;i<6;i++){
      const x=xs[i],y=390+Math.sin(i*1.2)*8,r=75+rr(i,1)*8;
      // powder heap first: a mound built from many true grains, not a blurred disc
      const heapY=461+Math.sin(i*1.7)*3;
      c.save();c.fillStyle=rgba(cols[i],.18);c.beginPath();c.ellipse(x,heapY,92,23,0,0,7);c.fill();
      for(let k=0;k<18;k++){const gx=x-70+rr(i*29+k,2)*140,gy=heapY-12+rr(i*31+k,3)*18,gr=2.1+rr(i*37+k,4)*3.6;c.fillStyle=cols[i];c.beginPath();c.arc(gx,gy,gr,0,7);c.fill();c.strokeStyle='rgba(240,224,189,.58)';c.lineWidth=.6;c.stroke()}
      c.restore();
      c.save();c.translate(x,y+Math.sin(t*.36+i)*1.8);
      const g=c.createRadialGradient(-r*.35,-r*.35,4,0,0,r*1.75);g.addColorStop(0,rgba(cols[i],.3));g.addColorStop(.52,rgba(cols[i],.08));g.addColorStop(1,rgba(cols[i],0));c.fillStyle=g;c.beginPath();c.arc(0,0,r*1.8,0,7);c.fill();
      shadow(c,9,r+15,r*1.08,r*.37,.32);
      const pts=Array.from({length:10},(_,k)=>{const a=-Math.PI/2+k/10*6.283,rr2=.78+rr(i*11+k,5)*.25;return[Math.cos(a)*r*rr2,Math.sin(a)*r*.78*rr2]});
      poly(c,pts,cols[i],M.ink,2.8);c.strokeStyle='rgba(240,224,189,.9)';c.lineWidth=.85;c.stroke();
      // lit plane, shadow plane, and three purposeful facets
      poly(c,[[pts[8][0]*.72,pts[8][1]*.68],[-r*.18,-r*.63],[r*.28,-r*.45],[r*.58,-r*.02],[pts[0][0]*.75,pts[0][1]*.7]],rgba(M.cream,.58),null);
      poly(c,[[r*.26,-r*.46],[r*.67,-r*.16],[r*.69,r*.24],[r*.42,r*.55],[r*.1,r*.2]],rgba(M.ink,.2),null);
      for(let k=0;k<5;k++){const a=-2.6+k*.55,ex=Math.cos(a)*r*.62,ey=Math.sin(a)*r*.48;line(c,[r*.08,-r*.12],[ex,ey],k%2?rgba(M.cream,.72):rgba(M.ink,.54),k===1?2:1.1)}
      line(c,[-r*.36,r*.05],[r*.02,-r*.33],M.gold,2.6);line(c,[r*.02,-r*.33],[r*.42,-r*.1],M.gold,2.1);
      // chipped fragments around the base
      for(let k=0;k<5;k++){const a=2.5+k*.35,dx=Math.cos(a)*r*1.1,dy=Math.sin(a)*r*.48+8;c.save();c.translate(dx,dy);c.rotate(a);poly(c,[[-8,-4],[7,-5],[9,4],[-6,6]],cols[i],M.ink,1.1);c.restore()}
      c.fillStyle=M.cream;c.strokeStyle=M.ink;c.lineWidth=2;c.beginPath();c.arc(-r*.52,-r*.4,15,0,7);c.fill();c.stroke();c.fillStyle=M.ink;c.font='600 15px "Trirong",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+(i+1),-r*.52,-r*.4+1);
      c.restore();
    }
  }
  function market(c,w,h,t){
    c.save();c.fillStyle='rgba(240,224,189,.1)';c.fillRect(0,330,1280,288);c.fillStyle='rgba(31,26,23,.12)';c.fillRect(0,330,1280,18);line(c,[0,348],[1280,348],M.gold,2);line(c,[0,353],[1280,353],'rgba(240,224,189,.72)',.9);
    for(let i=0;i<32;i++){const x=10+i*40;c.fillStyle=i%2?M.cream:M.gold;c.beginPath();c.arc(x,342,2.1,0,7);c.fill()}
    c.restore();
    // eight awnings, shelves and townspeople
    for(let i=0;i<8;i++){
      const x=88+i*142,y=348+(i%2)*8,col=[M.red,M.gold,M.blue][i%3];
      poly(c,[[x,y],[x+116,y],[x+104,y+34],[x+12,y+34]],col,M.ink,1.5);
      for(let k=0;k<4;k++)poly(c,[[x+8+k*27,y+34],[x+20+k*27,y+34],[x+15+k*27,y+48],[x+3+k*27,y+48]],M.cream2,null);
      line(c,[x+14,y+38],[x+14,y+128],M.ink,2);line(c,[x+101,y+38],[x+101,y+128],M.ink,2);
      if(i%2===0)poly(c,[[x+10,y+78],[x+108,y+78],[x+100,y+98],[x+18,y+98]],M.gold2,M.ink,1.2);
      else poly(c,[[x+10,y+88],[x+108,y+88],[x+102,y+106],[x+16,y+106]],M.red2,M.ink,1.2);
      // actual wares on every shelf: sacks, folded cloth, pots, fish, fruit, blades, jars and market tokens
      for(let k=0;k<3;k++){
        const gx=x+25+k*34,gy=y+73+(i%2)*8;
        if(i%4===0){c.fillStyle=M.cream;c.beginPath();c.moveTo(gx-12,gy+20);c.quadraticCurveTo(gx-15,gy-9,gx,gy-14);c.quadraticCurveTo(gx+15,gy-9,gx+12,gy+20);c.closePath();c.fill();c.strokeStyle=M.ink;c.lineWidth=1.4;c.stroke();line(c,[gx-9,gy-6],[gx+9,gy-7],M.red,3);line(c,[gx-8,gy+10],[gx+8,gy+10],M.gold,1.5)}
        else if(i%4===1){poly(c,[[gx-13,gy-8],[gx+13,gy-12],[gx+15,gy+15],[gx-11,gy+19]],k===1?M.blue:M.red,M.ink,1.3);for(let q=0;q<3;q++)line(c,[gx-10,gy-2+q*7],[gx+12,gy-5+q*7],q%2?M.cream:M.gold,1.5)}
        else if(i%4===2){c.fillStyle=[M.red2,M.blue,M.gold2][k];c.beginPath();c.ellipse(gx,gy+8,14,19,0,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1.5;c.stroke();c.fillStyle=M.ink;c.beginPath();c.ellipse(gx,gy-10,8,5,0,0,7);c.fill();line(c,[gx-10,gy+7],[gx+10,gy+7],M.cream,1.3);c.strokeStyle=M.gold;c.beginPath();c.arc(gx,gy+12,5,0,7);c.stroke()}
        else {c.strokeStyle=M.cream;c.lineWidth=13;c.beginPath();c.moveTo(gx-15,gy+10);c.quadraticCurveTo(gx,gy-4,gx+17,gy+8);c.stroke();c.strokeStyle=M.ink;c.lineWidth=2;c.beginPath();c.moveTo(gx+16,gy+1);c.lineTo(gx+24,gy+15);c.lineTo(gx+12,gy+17);c.closePath();c.fillStyle=M.gold;c.fill();c.stroke();c.fillStyle=M.ink;c.beginPath();c.arc(gx-7,gy+6,2,0,7);c.fill()}
      }
    }
    // five near baskets form the front plane and carry the market's textile pattern
    for(let i=0;i<5;i++){const bx=158+i*230,by=526+(i%2)*5;c.save();c.fillStyle=i%2?M.gold2:M.red2;c.beginPath();c.ellipse(bx,by,38,23,0,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=2;c.stroke();c.strokeStyle=M.cream;c.lineWidth=1;c.stroke();for(let k=0;k<7;k++){line(c,[bx-32+k*9,by-14],[bx-27+k*9,by+17],k%2?M.cream:M.gold,1.2);line(c,[bx-32,by-8+k*4],[bx+32,by-8+k*4],M.ink,1)}c.fillStyle=M.cream;c.beginPath();c.arc(bx-12,by-12,6,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1;c.stroke();c.fillStyle=M.red;c.beginPath();c.arc(bx+8,by-14,7,0,7);c.fill();c.stroke();c.restore()}
    for(let i=0;i<8;i++){const x=172+i*126,y=462+(i%2)*8;figure(c,x,y,.82,[M.red,M.gold,M.blue,M.green][i%4],i,t,i*.47,i===T.fig)}
    for(let i=0;i<5;i++)cloud(c,180+i*225,330+Math.sin(i)*18,.72,M.gold,t,i*.6);
    c.save();c.fillStyle=M.blue2;c.beginPath();c.moveTo(90,558);c.bezierCurveTo(390,538,800,574,1190,548);c.lineTo(1190,568);c.lineTo(90,568);c.closePath();c.fill();c.restore();
  }
  function route(c,w,h,t){
    const pts=[[150,336],[372,208],[592,340],[814,204],[1044,286]];
    c.save();
    c.strokeStyle='rgba(31,26,23,.46)';c.lineWidth=13;c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.strokeStyle=M.gold;c.lineWidth=4;c.setLineDash([12,9]);c.lineDashOffset=-t*10;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.strokeStyle='rgba(240,224,189,.85)';c.lineWidth=1;c.setLineDash([3,18]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();
    // townspeople standing directly on the gold route
    for(let i=0;i<6;i++){
      const seg=Math.min(3,Math.floor(i/1.5)),q=(i%2?.34:.68),a=pts[seg],b=pts[seg+1];
      figure(c,a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q+12,.55,[M.red,M.gold,M.blue,M.green][i%4],i,t,i*.6,false);
    }
    // small trail stones and dyed banners punctuate the turns without competing with the people
    for(let i=0;i<12;i++){const q=(i%4)/4,a=pts[Math.floor(i/4)],b=pts[Math.floor(i/4)+1],x=a[0]+(b[0]-a[0])*q+((i%2)?18:-18),y=a[1]+(b[1]-a[1])*q+18;c.fillStyle=i%2?M.gold:M.cream;c.beginPath();c.ellipse(x,y,8,4,i*.3,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1;c.stroke()}
    for(let i=0;i<4;i++){const x=110+i*320,y=134+(i%2)*18;line(c,[x,y],[x,y+82],M.cream,2);poly(c,[[x,y+2],[x+42,y+15],[x,y+32]],i%2?M.red:M.blue,M.ink,1.4);line(c,[x+4,y+9],[x+28,y+16],M.gold,1.5)}
    const roofs=[M.red,M.gold,M.blue,M.red2,M.gold];
    for(let i=0;i<5;i++){
      const [x,y]=pts[i];pavilion(c,x,y,.98,roofs[i],t,i*.7);
      c.save();c.fillStyle=M.cream;c.strokeStyle=M.ink;c.lineWidth=2.2;c.beginPath();c.arc(x+72,y-62,23,0,7);c.fill();c.stroke();c.strokeStyle=M.gold;c.lineWidth=1;c.stroke();c.fillStyle=M.ink;c.font='600 17px "Trirong",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('0'+(i+1),x+72,y-61);c.restore();
    }
    cloud(c,238,126,.86,M.cream,t,.2);cloud(c,690,108,.68,M.gold,t,1.1);cloud(c,1030,138,.7,M.cream,t,2);
  }
  function bird(c,x,y,s,t){
    const flap=Math.sin(t*.68)*.035;
    c.save();c.translate(x,y);c.scale(s,s);
    // offset cast shadow gives the flat mural bird a readable silhouette
    c.save();c.translate(9,12);c.fillStyle='rgba(31,26,23,.24)';c.beginPath();c.ellipse(16,8,108,63,.12,0,7);c.fill();c.restore();
    // two long trailing legs with joint and three toes each
    for(const [ox,oy] of [[0,0],[20,11]]){
      line(c,[82+ox,30+oy],[164+ox,99+oy],M.ink,8);line(c,[82+ox,30+oy],[164+ox,99+oy],M.gold,4.5);
      line(c,[164+ox,99+oy],[202+ox,88+oy],M.ink,5);line(c,[164+ox,99+oy],[202+ox,88+oy],M.cream,2.3);
      line(c,[202+ox,88+oy],[218+ox,82+oy],M.gold,2);line(c,[202+ox,88+oy],[210+ox,105+oy],M.gold,2);line(c,[202+ox,88+oy],[190+ox,106+oy],M.cream,1.5);
    }
    // modest tail: four distinct feathers, unlike the old fan-like silhouette
    for(let i=0;i<4;i++){
      c.save();c.translate(83,19+i*7);c.rotate(.2+i*.11);c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(58,-20,91,-4);c.quadraticCurveTo(58,13,0,9);c.closePath();c.fillStyle=i%2?M.blue:M.red2;c.fill();c.strokeStyle=M.ink;c.lineWidth=2;c.stroke();c.strokeStyle=M.cream;c.lineWidth=.8;c.stroke();line(c,[10,0],[78,-1],M.gold,1.4);c.restore();
    }
    // raised wing behind the body, with twelve individually shaped feathers
    c.save();c.translate(-12,-7);c.rotate(flap);c.translate(12,7);
    c.beginPath();c.moveTo(-18,16);c.quadraticCurveTo(-54,-58,-12,-147);c.quadraticCurveTo(27,-230,100,-203);c.quadraticCurveTo(109,-123,72,-30);c.closePath();c.fillStyle=M.gold;c.fill();c.strokeStyle=M.ink;c.lineWidth=3.2;c.stroke();c.strokeStyle='rgba(240,224,189,.95)';c.lineWidth=1.1;c.stroke();
    for(let i=0;i<12;i++){
      const a=-2.56+i*.145,L=108+Math.sin(i*1.3)*24,w=10+i%3*3;
      c.save();c.translate(-4+i*4,-28-i*8);c.rotate(a);
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.28,-w,L*.74,-w*.9,L,0);c.bezierCurveTo(L*.73,w*.82,L*.24,w*.72,0,0);c.closePath();
      c.fillStyle=[M.cream,M.red,M.blue][i%3];c.fill();c.strokeStyle=M.ink;c.lineWidth=1.5;c.stroke();c.strokeStyle='rgba(255,249,225,.8)';c.lineWidth=.7;c.stroke();line(c,[8,0],[L*.84,0],M.gold,1.3);c.restore();
    }
    c.restore();
    // body and curved long neck form one obvious heron silhouette
    c.beginPath();c.moveTo(-62,-10);c.bezierCurveTo(-10,-42,70,-32,112,8);c.bezierCurveTo(128,31,110,59,76,68);c.bezierCurveTo(13,88,-58,54,-81,19);c.closePath();
    c.fillStyle=M.red;c.fill();c.strokeStyle=M.ink;c.lineWidth=3.2;c.stroke();c.strokeStyle='rgba(240,224,189,.95)';c.lineWidth=1;c.stroke();
    // wing/body feather rows
    for(let i=0;i<7;i++){const xx=-42+i*22,yy=18+Math.sin(i*.8)*12;c.beginPath();c.arc(xx,yy,16,3.35,6.05);c.strokeStyle=i%2?M.gold:M.cream;c.lineWidth=2;c.stroke()}
    line(c,[-52,18],[79,37],M.gold,3);line(c,[-60,26],[82,46],'rgba(240,224,189,.8)',1.2);
    c.beginPath();c.moveTo(-62,-9);c.bezierCurveTo(-106,-21,-128,-67,-143,-113);c.bezierCurveTo(-149,-135,-170,-160,-186,-147);c.bezierCurveTo(-201,-135,-183,-113,-167,-113);c.bezierCurveTo(-151,-80,-137,-20,-76,14);c.closePath();
    c.fillStyle=M.cream;c.fill();c.strokeStyle=M.ink;c.lineWidth=3.1;c.stroke();c.strokeStyle='rgba(255,250,231,.9)';c.lineWidth=.9;c.stroke();
    line(c,[-75,-2],[-158,-132],M.gold,2.4);
    // head, black eye, white glint and long two-tone bill
    c.beginPath();c.moveTo(-179,-162);c.quadraticCurveTo(-153,-177,-133,-160);c.quadraticCurveTo(-129,-141,-153,-132);c.quadraticCurveTo(-174,-135,-179,-162);c.closePath();c.fillStyle=M.cream;c.fill();c.strokeStyle=M.ink;c.lineWidth=3;c.stroke();
    c.beginPath();c.moveTo(-176,-155);c.lineTo(-236,-173);c.lineTo(-178,-139);c.closePath();c.fillStyle=M.gold2;c.fill();c.strokeStyle=M.ink;c.lineWidth=2.2;c.stroke();line(c,[-180,-153],[-225,-169],M.cream,1.1);
    c.fillStyle=M.ink;c.beginPath();c.arc(-158,-154,5.2,0,7);c.fill();c.fillStyle='#fff8e8';c.beginPath();c.arc(-160,-156,1.7,0,7);c.fill();
    c.beginPath();c.moveTo(-174,-166);c.quadraticCurveTo(-157,-177,-141,-166);c.strokeStyle=M.red2;c.lineWidth=4;c.stroke();
    // gold rim light and fine white contour on the upper wing
    c.beginPath();c.moveTo(-8,-139);c.quadraticCurveTo(34,-205,91,-190);c.strokeStyle=M.gold;c.lineWidth=2.2;c.stroke();
    c.restore();
  }
  function scene1(c,w,h,t){base(c,w,h,.72,.14);cloud(c,880,150,1.55,M.cream,t,.2);cloud(c,1120,230,1.15,M.gold,t,1.1);sinthao(c,w,84);
    cityWall(c,0,1280,474,t);pavilion(c,935,356,1.08,M.red,t,.2);pavilion(c,1102,386,.86,M.gold,t,1.5);tree(c,700,514,.9,t,1);tree(c,1200,522,.82,t,2);
    c.save();c.fillStyle=M.blue;c.beginPath();c.moveTo(0,556);c.bezierCurveTo(330,520,720,606,1280,548);c.lineTo(1280,630);c.lineTo(0,630);c.closePath();c.fill();c.restore();
    for(let i=0;i<5;i++)wave(c,80+i*250,582+(i%2)*18,190,'rgba(240,224,189,.62)',t,i*.4);
    for(let i=0;i<26;i++){const x=70+rr(i,111)*1140,y=584+rr(i,112)*38;c.strokeStyle=i%3?M.cream:M.gold;c.globalAlpha=.3+rr(i,113)*.4;c.lineWidth=1.2;c.beginPath();c.moveTo(x-10,y);c.lineTo(x+10,y+1);c.stroke()}c.globalAlpha=1;
    for(let i=0;i<4;i++){const bx=[280,535,790,1070][i],by=[596,610,598,614][i];c.save();c.strokeStyle='rgba(240,224,189,.42)';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.ellipse(bx,by+k*7,38-k*8,6,0,0,7);c.stroke()}c.restore()}
    boat(c,280,588,.62,M.red,M.gold,t,.2,1);boat(c,535,602,.56,M.gold,M.cream,t,1.1,-1);boat(c,790,590,.68,M.blue,M.gold,t,1.8,1);boat(c,1070,606,.50,M.red,M.cream,t,2.7,-1);
  }
  function scene2(c,w,h,t){base(c,w,h,.74,.12);sinthao(c,w,80);cloud(c,620,224,.92,M.gold,t,.2);cloud(c,584,288,.68,M.cream,t,1);boatProcession(c,w,h,t);}
  function scene3(c,w,h,t){
    base(c,w,h,.52,.12);sinthao(c,w,80);
    const X=420,Y=108,W=806,H=482,pct=T.pct,cx=X+W*pct/100,ww=230,wh=190,wx=cx-ww/2,wy=Y+146;
    // restored mural in safekeeping window; faded mural elsewhere
    wallMural(c,X,Y,W,H,t,0);
    c.save();c.beginPath();c.rect(X,Y,W,H);c.clip();c.fillStyle='rgba(201,189,166,.68)';c.fillRect(X,Y,W,H);
    for(let i=0;i<22;i++){const px=X+rr(i,41)*W,py=Y+rr(i,42)*H,r=12+rr(i,43)*35;c.fillStyle='rgba(201,189,166,'+(.18+rr(i,44)*.2)+')';c.beginPath();c.arc(px,py,r,0,7);c.fill()}
    c.strokeStyle='rgba(31,26,23,.32)';c.lineWidth=1.2;for(let i=0;i<8;i++){const px=X+rr(i,51)*W;c.beginPath();c.moveTo(px,Y);c.lineTo(px+rr(i,52)*18,Y+H*.5);c.lineTo(px-8,Y+H);c.stroke()}c.restore();
    c.save();c.beginPath();c.rect(X,Y,cx-X,H);c.clip();wallMural(c,X,Y,W,H,t,0);c.restore();
    c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();wallMural(c,X,Y,W,H,t,0);c.restore();
    c.save();c.strokeStyle=M.gold;c.lineWidth=5;c.strokeRect(wx,wy,ww,wh);c.strokeStyle=M.cream;c.lineWidth=1;c.strokeRect(wx+9,wy+9,ww-18,wh-18);c.fillStyle=M.red;c.fillRect(wx-8,wy-8,28,12);c.fillRect(wx+ww-20,wy+wh-10,28,12);c.restore();
    // rivets, a small brush and paint flakes make the conservation action visible without touching the copy area
    c.save();for(let k=0;k<16;k++){const rx=X+22+(k%8)*(W-44)/7,ry=k<8?Y+20:Y+H-20;c.fillStyle=k%2?M.gold:M.cream;c.beginPath();c.arc(rx,ry,3.2,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1;c.stroke()}
    for(let k=0;k<10;k++){const fx=840+rr(k,71)*300,fy=584+rr(k,72)*20;poly(c,[[fx,fy],[fx+9,fy-4],[fx+14,fy+5],[fx+3,fy+8]],k%2?M.gold:M.red,M.ink,1)}
    c.translate(1030,602);c.rotate(-.12);poly(c,[[-52,-4],[28,-7],[43,5],[28,13],[-52,8]],M.cream,M.ink,1.7);for(let k=0;k<7;k++)line(c,[-48+k*10,-2],[-48+k*10,8],M.gold,1.5);poly(c,[[34,-4],[58,-7],[70,2],[45,12],[30,8]],M.red2,M.ink,1.6);line(c,[39,0],[65,0],M.cream,2);c.restore();
    line(c,[cx,Y+18],[cx,Y+64],M.gold,3);line(c,[cx,Y+H-64],[cx,Y+H-18],M.gold,3);
  }
  function scene4(c,w,h,t){
    base(c,w,h,.56,.15);sinthao(c,w,80);pigments(c,w,h,t);
    // A calm painted register carries the six mineral names; it belongs to the wall and does not veil the scene.
    c.save();c.fillStyle='#233f35';c.fillRect(42,488,1196,134);
    c.fillStyle=M.red;c.fillRect(42,484,1196,7);c.fillStyle=M.gold;c.fillRect(42,622,1196,5);
    c.strokeStyle=M.cream;c.lineWidth=1;c.beginPath();c.moveTo(46,492);c.lineTo(1234,492);c.stroke();
    for(const x of [416,800,1184]){line(c,[x,492],[x,620],M.gold,1.4);line(c,[x+4,496],[x+4,616],'rgba(240,224,189,.55)',.8)}
    for(let i=0;i<6;i++){c.fillStyle=i%2?M.gold:M.red;c.beginPath();c.arc(56+i*232,487,3.4,0,7);c.fill();c.strokeStyle=M.ink;c.lineWidth=1;c.stroke()}
    c.restore();
  }
  function scene5(c,w,h,t){base(c,w,h,.65,.13);sinthao(c,w,80);market(c,w,h,t);}
  function scene6(c,w,h,t){
    base(c,w,h,.52,.13);sinthao(c,w,80);
    for(let i=0;i<4;i++){
      const x=96+i*274,y=296,wdt=246,hgt=322;
      c.save();shadow(c,x+wdt/2,y+hgt+12,wdt*.48,22,.28);c.restore();
      wallMural(c,x,y,wdt,hgt,t,i);
      // each generation gains more peeling patches and loose flakes at its foot
      for(let k=0;k<i*3;k++){const px=x+28+rr(i*17+k,81)*(wdt-56),py=y+34+rr(i*19+k,82)*(hgt*.48),rw=13+rr(i*23+k,83)*23,rh=7+rr(i*29+k,84)*13;c.save();c.translate(px,py);c.rotate(rr(i*31+k,85)*.8);poly(c,[[-rw,-rh*.4],[-rw*.2,-rh],[rw*.75,-rh*.55],[rw,rh*.35],[rw*.15,rh],[-rw*.8,rh*.5]],k%3===0?M.cream2:M.plaster,M.ink,1.4);line(c,[-rw*.5,0],[rw*.45,-rh*.1],M.gold,1.2);c.restore()}
      for(let k=0;k<3+i*3;k++){const fx=x+16+rr(i*37+k,91)*(wdt-32),fy=y+hgt+10+rr(i*41+k,92)*32;poly(c,[[fx,fy],[fx+7+rr(k,93)*6,fy-4],[fx+15,fy+2],[fx+5,fy+7]],k%2?M.cream2:M.gold,M.ink,1.1)}
      c.save();c.strokeStyle=M.gold;c.lineWidth=2;c.strokeRect(x,y,wdt,hgt);c.strokeStyle=M.ink;c.lineWidth=i===3?5:2;c.beginPath();c.moveTo(x+(i===3?wdt*.78:wdt*.84),y);c.lineTo(x+wdt*(.72-i*.05),y+hgt*.46);c.lineTo(x+wdt*.84,y+hgt);c.stroke();c.restore();
    }
  }
  function scene7(c,w,h,t){base(c,w,h,.58,.14);sinthao(c,w,80);cloud(c,140,150,.9,M.cream,t,.4);cloud(c,640,124,.8,M.gold,t,1.2);tree(c,70,414,.58,t,1.3);tree(c,1210,390,.54,t,2.4);route(c,w,h,t);}
  function scene8(c,w,h,t){
    base(c,w,h,.7,.12);sinthao(c,w,84);
    c.save();c.fillStyle=M.gold;c.fillRect(570,102,630,514);let g=c.createLinearGradient(570,102,1200,616);g.addColorStop(0,'#e4bc53');g.addColorStop(.55,M.gold);g.addColorStop(1,'#b98b2e');c.fillStyle=g;c.fillRect(570,102,630,514);c.restore();
    c.save();c.strokeStyle=M.red;c.lineWidth=8;c.strokeRect(570,102,630,514);c.strokeStyle=M.cream;c.lineWidth=2;c.strokeRect(583,115,604,488);
    // sun halo, fine rays and corner leaf rosettes give the gold field layers without adding a busy label
    c.fillStyle='rgba(240,224,189,.13)';c.beginPath();c.arc(850,342,152,0,7);c.fill();c.strokeStyle='rgba(240,224,189,.62)';c.lineWidth=1.5;for(const rr2 of [164,198,226]){c.beginPath();c.arc(850,342,rr2,0,7);c.stroke()}
    for(let i=0;i<24;i++){const a=i/24*6.283;c.strokeStyle=i%2?'rgba(31,26,23,.42)':'rgba(240,224,189,.72)';c.lineWidth=i%2?1.3:2;c.beginPath();c.moveTo(850+Math.cos(a)*168,342+Math.sin(a)*168);c.lineTo(850+Math.cos(a)*(195+i%3*11),342+Math.sin(a)*(195+i%3*11));c.stroke()}
    for(const [px,py] of [[614,146],[1156,146],[614,574],[1156,574]]){for(let i=0;i<5;i++){const a=-2.6+i*.65;c.save();c.translate(px,py);c.rotate(a);poly(c,[[0,0],[13,-5],[18,4],[3,7]],i%2?M.red:M.cream,M.ink,1);line(c,[2,1],[14,0],M.gold,1);c.restore()}c.fillStyle=M.blue;c.beginPath();c.arc(px,py,5,0,7);c.fill();c.strokeStyle=M.cream;c.lineWidth=1;c.stroke()}
    c.restore();
    cloud(c,658,174,.85,M.cream,t,.4);cloud(c,1124,525,.82,M.red,t,1.1);cloud(c,1070,178,.68,M.cream,t,1.7);cloud(c,688,526,.62,M.red2,t,2.1);
    bird(c,850,342,1.11,t);
  }
  const scene={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7,8:scene8};
  live.canvas('.tm-sheet',function(c,w,h,t){const n=+c.canvas.dataset.scene;c.lineCap='round';c.lineJoin='round';scene[n](c,w,h,t);sinthao(c,w,640)},{rest:4,fit:true});
  const $=i=>document.getElementById(i),redraw=n=>{const c=document.querySelector('.tm-sheet[data-scene="'+n+'"]');if(c&&c.redraw)c.redraw()};
  const K=$('tmK');
  live.drag(K,{label:'หน้าต่างคืนสีผนัง',min:18,max:90,step:1,value:58,track:$('tmRail'),text:v=>'คืนสีแล้ว '+Math.round(18+v*.72)+' เปอร์เซ็นต์',input(v,quiet){const pct=Math.round(18+v*.72);T.pct=pct;K.style.setProperty('--p',((v-18)/72*100)+'%');$('tmPct').textContent=pct+'%';$('tmFind').textContent=pct<32?'ยังไม่พบรอยสีใต้ฝุ่นหนา':pct<55?'พบโทนแดงจากดินแดงที่ขอบภาพ':pct<78?'พบเส้นทองใต้ฝุ่นหนา 2 ชั้น':'พบคราบน้ำเงินจากแร่อะซูไรต์';if(live.still())redraw(3)}});
  const FIG=[
    {n:'พ่อค้าข้าว',d:'แบกกระสอบข้าวสารไปวางที่แผงกลางตลาด'},
    {n:'แม่ค้าผ้า',d:'คลี่ผ้าสองสีให้ลูกค้าดูลายทอ'},
    {n:'ช่างปั้นหม้อ',d:'ปั้นหม้อดินด้วยมือทั้งสองข้าง'},
    {n:'คนขายปลา',d:'วางปลาใหม่ลงในเข่งริมทางน้ำ'},
    {n:'คนขายผลไม้',d:'ยกตะกร้าผลไม้สุกขึ้นตั้งโชว์'},
    {n:'ช่างตีมีด',d:'ถือเหล็กตีมีดคร่อมแท่นช่าง'},
    {n:'เด็กส่งน้ำ',d:'พาหม้อน้ำเล็กเดินผ่านแผงผ้า'},
    {n:'คนเก็บค่าเรือ',d:'ยืนรับค่าโดยสารที่ท่าเรือปลายตลาด'}
  ];
  live.pick('#tmFigs',i=>{T.fig=i;$('tmPName').textContent=FIG[i].n;$('tmPNote').textContent=FIG[i].d;if(live.still())redraw(5)},0);
  live.say('ผนังภาพพร้อมแล้ว');
}
`),
};
