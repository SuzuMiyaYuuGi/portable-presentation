// Patisserie: one warm shop-window world, rebuilt around real patisserie volume.
// DRAWING PLAN (1280x720, stage y=0..660, footer y=660..720)
// 1 | far: striped shop wall + lamp; middle: 900x560 glass window and 5-tier tower (x342..1242,y70..630); near: counter, mini cakes, crumbs. Light: warm pendant left + cool glass reflection. Motion: icing glint, glass sheen.
// 2 | hero: one 7-layer cut slice and plate (bbox 400..1230,70..630, height 560). Round/tapered body, sponge pores, cream piping, drip glaze, berries, sugar flower. Text and 7 weights in calm left column.
// 3 | PLAY round three-tier cake (bbox 500..1210,75..630, actual cake height 460), changed by sponge/cream/top. Metrics left; no floating label. Light: pendant; motion: piping drops and sugar sparkle.
// 4 | oven interior (bbox 430..1230,60..630): tiles, 12 coils, golden light, growing loaf silhouette following an oven curve, 45 seeds, tray, steam. Text on calm cream wall.
// 5 | 12 macarons, four flavours, diameter 80..110px by 12 monthly sales, in a 760x500 box. Satin ribbon and divider, reflections; total and peak left.
// 6 | glass display counter (bbox 410..1230,85..630) with five distinct cakes: mille-feuille, tart, bundt, opera, charlotte. ALSO cuts one 100g slice and redraws both notch and plate.
// 7 | satin order ribbon crossing four pinned paper dates (bbox 420..1240,65..630). Folds, gold stitches, bow, sheen and sugar thread. Text stays upright.
// 8 | close table with scalloped plate, 40+ crumbs/seeds, cream smear and a true 4-tine fork (bbox 390..1220,150..640). Doily changes position behind title.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "patisserie", S = `[data-style="${id}"]`;
const BG = "#fbeee6", PINK = "#f7d1cd", WINE = "#6b2737", BROWN = "#b08968";
const BLUSH = "#e8a598", AQUA = "#7fb7be", GOLD = "#d5a35f", INK = "#4f2934", N = 8;
const compact = css => css.replace(/\s+/g, " ").replace(/\s*([{}:;,>+~])\s*/g, "$1").trim();
const minifyJs = src => {
  let out = "", i = 0, quote = "", regex = false, cls = false, esc = false;
  const word = ch => !!ch && /[A-Za-z0-9_$]/.test(ch);
  const regexStart = () => {
    const t = out.trimEnd(), ch = t[t.length - 1] || "";
    return !t || "=(:,[!&|?{;".includes(ch) || /(?:^|\W)(?:return|throw|case|delete|typeof|void|new|in|of)\s*$/.test(t);
  };
  while (i < src.length) {
    const ch = src[i], nx = src[i + 1] || "";
    if (quote) {
      out += ch;
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === quote) quote = "";
      i++; continue;
    }
    if (regex) {
      out += ch;
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === "[") cls = true;
      else if (ch === "]") cls = false;
      else if (ch === "/" && !cls) regex = false;
      i++; continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { quote = ch; out += ch; i++; continue; }
    if (ch === "/" && nx === "/") { i += 2; while (i < src.length && src[i] !== "\n") i++; continue; }
    if (ch === "/" && nx === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (ch === "/" && regexStart()) { regex = true; cls = false; esc = false; out += ch; i++; continue; }
    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < src.length && /\s/.test(src[j])) j++;
      const a = out[out.length - 1] || "", b = src[j] || "";
      if (word(a) && word(b)) out += " ";
      else if ((a === "+" && b === "+") || (a === "-" && b === "-")) out += " ";
      i = j; continue;
    }
    out += ch; i++;
  }
  return out;
};
const s = (n, section, body) => slide({
  cls: `pt pt${n}`, brand: "MAISON BEURRE", section,
  foot: "ข้อมูลสาธิต · ร้านขนมสมมติ", n, total: N,
  back: `<canvas class="pt-scene" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id, name: "Patisserie", category: "food", register: "food", transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Playfair+Display+SC&family=Sriracha&family=Krub:wght@400;500&display=swap",
  icons: [["cake", "fill"]],
  routing: {
    useWhen: "นำเสนอขนมอบ เค้กตามสั่ง เมนูหน้าร้าน และเรื่องรสชาติที่ต้องเทียบส่วนผสมเป็นตัวเลข",
    fonts: "Playfair Display SC EN · Sriracha TH",
    grammar: "หน้าต่างร้านแก้วอบอุ่น เค้กมีปริมาตรจริง ตัดแบ่งได้ และทุกตัวเลขมาจากสูตรหรือข้อมูลสาธิตชุดเดียว",
    avoid: "เอกสารราชการ งานก่อสร้าง และบทวิเคราะห์หุ้น"
  },
  css: compact(shellCss(id, {
    a1: WINE, a2: BLUSH, a3: AQUA, bg0: BG, bg1: PINK, ink: WINE,
    muted: "#714f57", line: "#6b27373d", soft: "#f9e5df"
  }, {
    display: '"Sriracha","Playfair Display SC",serif', stage: 660,
    sans: '"Krub","Leelawadee UI",sans-serif'
  }) + String.raw`
${S} .slide{background:${BG};overflow:hidden}
${S} .pt-scene{position:absolute;z-index:0;left:0;top:0;width:1280px;height:720px;display:block}
${S} .content{z-index:2}
html${S}${S} .header{left:56px;top:22px;padding:0;color:${WINE};background:none}
${S} .header .mark{width:30px;height:30px;color:${BROWN}}
${S} .brand-text strong{font:500 16px/1.35 "Krub",sans-serif;color:${WINE};letter-spacing:.04em}
${S} .brand-text span{font:400 14px/1.4 "Krub",sans-serif;color:#6f4b52}
html${S}${S} .footer{left:42px;right:42px;bottom:0;height:60px;color:${WINE};font:400 14px/1.4 "Krub",sans-serif}
${S} :is(h1,h2){font-family:"Sriracha",sans-serif;font-weight:400;color:${WINE};margin:0}
${S} h1{font-size:94px;line-height:1.34;letter-spacing:-.015em}
${S} h2{font-size:52px;line-height:1.34;letter-spacing:-.01em}
${S} p{font-size:19px;line-height:1.58;color:${INK};margin:0}
${S} strong{font-weight:500;color:${WINE}}
${S} .en{display:block;font:700 16px/1.3 "Playfair Display SC",serif;letter-spacing:.18em;color:${WINE}}
${S} .pt-copy{position:absolute;box-sizing:border-box}
${S} .pt-copy p{margin-top:14px}
${S} .pc1{left:48px;top:152px;width:330px}
${S} .pc1 h1{font-size:92px}${S} .pt-copy p{color:#32151f}
${S} .pc1 .en{margin-bottom:16px}${S} .pc1 p{width:276px}
${S} .pc2{left:56px;top:94px;width:350px}
${S} .pt2 h2{font-size:49px}
${S} .pc3{left:56px;top:88px;width:405px}
${S} .pt3 h2{font-size:48px}
${S} .pc4{left:56px;top:94px;width:360px}
${S} .pc5{left:56px;top:92px;width:350px}
${S} .pc6{left:56px;top:90px;width:350px}
${S} .pc7{left:56px;top:92px;width:350px}
${S} .pc8{left:56px;top:124px;width:350px}
${S} .pc8 h1{font-size:88px}
${S} .pt-list{position:absolute;left:56px;top:376px;width:358px}
${S} .pt-row{display:grid;grid-template-columns:22px 1fr auto;align-items:center;gap:9px;min-height:36px;border-bottom:1px solid #6b27372b;font:400 16px/1.25 "Krub",sans-serif;color:${INK}}
${S} .pt-row i{display:block;width:11px;height:11px;border-radius:50%;box-shadow:inset -2px -2px 2px #33131d47,1px 1px 0 #ffffffb2}
${S} .pt-row b{font-weight:500;color:#541c2c;white-space:nowrap}
${S} .pt3-total{position:absolute;left:56px;top:336px;width:370px}
${S} .pt3-total .big{display:block;height:104px;font:400 78px/1.30 "Sriracha",sans-serif;color:${WINE};letter-spacing:-.03em}
${S} .pt3-total .big small{font:400 19px/1 "Krub",sans-serif;margin-left:7px;color:${INK}}
${S} .pt3-total p{margin-top:10px;font-size:18px;line-height:1.45}
${S} .pt3-controls{position:absolute;left:56px;top:490px;width:390px;display:grid;gap:9px}
${S} .pt-opt{display:grid;grid-template-columns:60px 1fr 1fr;gap:8px;align-items:center}
${S} .pt-opt>span{font-size:16px;color:${INK}}
${S} .pt-chip{min-width:0;min-height:46px;padding:6px 10px;border:1px solid #6b273785;border-radius:23px;background:#fff8f0;color:${WINE};font:400 16px/1.25 "Krub",sans-serif;cursor:pointer;transition:background .25s,color .25s,transform .25s}
${S} .pt-chip[aria-pressed=true]{background:${WINE};color:#fff8f0;transform:translateY(-1px);box-shadow:inset 0 -3px 0 #24081138}
${S} .pt-chip:focus-visible,${S} .pt-seg:focus-visible{outline:3px solid ${AQUA};outline-offset:3px}
${S} .pt5-sum{position:absolute;left:56px;top:347px;width:335px}
${S} .pt5-sum .big{display:block;height:108px;font:400 80px/1.30 "Sriracha",sans-serif;color:${WINE};letter-spacing:-.03em}
${S} .pt5-sum .big small{font:400 19px/1 "Krub",sans-serif;margin-left:5px;color:${INK}}
${S} .pt5-sum p{font-size:18px}
${S} .pt6-buttons{position:absolute;left:56px;top:404px;width:330px;display:flex;gap:10px}
${S} .pt-seg{flex:1;min-height:48px;border:1px solid ${WINE};border-radius:6px 18px 6px 18px;background:#fff8f0;color:${WINE};font:400 17px/1.3 "Krub",sans-serif;cursor:pointer}
${S} .pt-seg[aria-pressed=true]{background:${WINE};color:#fff8f0}
${S} .pt6-info{position:absolute;left:56px;top:474px;width:345px}
${S} .pt6-info b{display:block;font:400 34px/1.35 "Sriracha",sans-serif;color:${WINE}}
${S} .pt6-info span{display:block;margin-top:4px;font-size:17px;color:${INK}}
${S} .pt-date{position:absolute;width:152px;min-height:74px;padding:8px 11px 7px;background:#fff8ef;color:${WINE};box-shadow:0 5px 0 #6b27371f,0 10px 18px #5d2d371f;font:400 16px/1.25 "Krub",sans-serif}
${S} .pt-date::before{content:"";position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:${GOLD};box-shadow:inset -2px -2px 2px #8e622e}
${S} .pt-date b{display:block;font:400 23px/1.2 "Sriracha",sans-serif;color:${WINE}}
${S} .d1{left:518px;top:132px}.d2{left:704px;top:414px}.d3{left:902px;top:150px}.d4{left:1084px;top:426px}
@keyframes ptIn{from{opacity:0;transform:translateY(34px) scale(.97)}to{opacity:1;transform:none;filter:none}}
@keyframes ptWord{from{opacity:0;transform:translateY(.55em)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:ptIn .9s both}
${S} .slide.active [data-words] .w{display:inline-block;animation:ptWord .72s both}
@media screen and (max-width:720px),screen and (orientation:portrait) and (max-width:1199px){
  ${S} .slide{padding-top:0}
  ${S} .pt-scene{position:relative;width:100%;height:auto;aspect-ratio:16/9}
  ${S} h1{font-size:56px}${S} h2{font-size:35px}
  ${S} :is(.pt-copy,.pt-list,.pt3-total,.pt3-controls,.pt5-sum,.pt6-buttons,.pt6-info){position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:14px 22px!important;text-align:left!important}
  ${S} .pc1 h1,${S} .pc8 h1{font-size:52px}
  ${S} .pt-row{min-height:44px}
  ${S} .pt3-controls{gap:10px}
  ${S} .pt-opt{grid-template-columns:64px 1fr 1fr}
  ${S} .pt-date{position:relative!important;left:auto!important;top:auto!important;width:auto!important;min-height:0;margin:8px 22px!important}
  ${S} .pt-date::before{display:none}
  ${S} .pt6-buttons{flex-wrap:wrap}
}
`),
  slides: [
    s(1, "หน้าต่างร้าน", `
      <div class="pt-copy pc1" data-animate><span class="en">MAISON BEURRE</span><h1 data-words>ชั้นนี้<br>สูงขึ้นทีละรส</h1><p>เค้กหอเจ็ดชั้นในตู้หน้าร้าน เริ่มขายชิ้นแรกสิบโมงเช้า</p></div>`),
    s(2, "เค้กภาคตัด", `
      <div class="pt-copy pc2" data-animate><h2 data-words>เจ็ดชั้น<br>หนักรวม 580 กรัม</h2><p>ทุกชั้นรับหน้าที่คนละรส ทั้งเนื้อโปร่ง ครีมหนา และเปลือกเงา</p></div>
      <div class="pt-list" data-animate>${[
        ["สปันจ์ช็อกโกแลต","180 กรัม","#8a493f"],["ครีมชา","120 กรัม","#d7bd87"],
        ["สปันจ์วนิลา","95 กรัม","#e6c98d"],["ครีมกาแฟ","70 กรัม","#ad7551"],
        ["กานาช","60 กรัม","#522831"],["ไส้ส้ม","35 กรัม","#e9a36a"],["เคลือบกับท็อป","20 กรัม","#d9a35f"]
      ].map(q=>`<div class="pt-row"><i style="background:${q[2]}"></i><span>${q[0]}</span><b>${q[1]}</b></div>`).join("")}</div>`),
    s(3, "ประกอบเค้ก", `
      <div class="pt-copy pc3" data-animate><h2 data-words>เลือกสามชั้น<br>ได้เค้กหนึ่งชิ้น</h2><p>เปลี่ยนเนื้อ ครีม และท็อปปิง แล้วราคา แคลอรี และเวลาเตรียมจะขยับตาม</p></div>
      <div class="pt3-total" data-animate><span class="big"><span id="ptPrice">240</span><small>บาท</small></span><p><b id="ptKcal">540 แคลอรี</b> · <span id="ptTime">ใช้เวลา 32 นาที</span></p></div>
      <div class="pt3-controls" data-animate>
        <div class="pt-opt"><span>สปันจ์</span><button class="pt-chip" aria-label="สปันจ์ช็อกโกแลต">ช็อกโกแลต</button><button class="pt-chip" aria-label="สปันจ์วานิลลา">วานิลลา</button></div>
        <div class="pt-opt"><span>ครีม</span><button class="pt-chip" aria-label="ครีมชาเขียว">ชาเขียว</button><button class="pt-chip" aria-label="ครีมส้ม">ส้ม</button></div>
        <div class="pt-opt"><span>ท็อป</span><button class="pt-chip" aria-label="ท็อปผลเบอร์รี่">เบอร์รี่</button><button class="pt-chip" aria-label="ท็อปดอกน้ำตาล">ดอกน้ำตาล</button></div>
      </div>`),
    s(4, "กราฟเตาอบ", `
      <div class="pt-copy pc4" data-animate><h2 data-words>ความร้อนช้า<br>ทำให้ขนมขึ้นสูง</h2><p>เตาอบคงที่ 165 องศา ยี่สิบสองนาที ขนมปังค่อยพองเป็นเส้นโค้งขึ้นทางขวา</p></div>`),
    s(5, "กล่องมาคารอง", `
      <div class="pt-copy pc5" data-animate><h2 data-words>สิบสองเดือน<br>อยู่ในกล่องเดียว</h2><p>มาคารองหนึ่งชิ้นแทนหนึ่งเดือน ขนาดชิ้นคือจำนวนกล่องที่ขายได้</p></div>
      <div class="pt5-sum" data-animate><span class="big"><span id="ptSales">1,220</span><small>กล่อง</small></span><p>ยอดรวมปีนี้ · เดือนธันวาคมมากที่สุด <b>156 กล่อง</b></p></div>`),
    s(6, "เคาน์เตอร์เค้ก", `
      <div class="pt-copy pc6" data-animate><h2 data-words>ห้าเค้ก<br>คนละจังหวะเนื้อ</h2><p>ชั้นพัฟ กรอบทาร์ต บันต์ช็อกโกแลต โอเปรา และชาร์ล็อตเรียงอยู่ตู้เดียว</p></div>
      <div class="pt6-buttons" id="ptSlice" data-animate><button class="pt-seg" aria-label="ดูเค้กทั้งก้อน">ทั้งก้อน</button><button class="pt-seg" aria-label="ตัดเค้กหนึ่งชิ้น">ตัดหนึ่งชิ้น</button></div>
      <div class="pt6-info" data-animate><b id="ptSliceName">ทั้งก้อน 1.2 กก.</b><span id="ptSliceNote">ยังไม่ตัด · แบ่งออกได้สิบสองชิ้น</span></div>`),
    s(7, "ริบบิ้นคำสั่งซื้อ", `
      <div class="pt-copy pc7" data-animate><h2 data-words>สี่วันที่<br>ผูกอยู่บนริบบิ้น</h2><p>งานหนึ่งชิ้นเดินจากโต๊ะรับแบบ ผ่านเตาอบ ถึงกล่องผูกโบว์ในสี่วัน</p></div>
      <div class="pt-date d1" data-animate><b>03 ม.ค.</b><span>รับแบบและมัดจำ</span></div>
      <div class="pt-date d2" data-animate><b>06 ม.ค.</b><span>ชิมรสและปรับไส้</span></div>
      <div class="pt-date d3" data-animate><b>08 ม.ค.</b><span>อบและประกอบเค้ก</span></div>
      <div class="pt-date d4" data-animate><b>10 ม.ค.</b><span>ผูกโบว์ส่งถึงงาน</span></div>`),
    s(8, "จานสุดท้าย", `
      <div class="pt-copy pc8" data-animate><h1 data-words>ชิ้นสุดท้าย<br>ยังมีเรื่องเล่า</h1><p>เศษสปันจ์ เม็ดเบอร์รี่ และครีมที่ติดส้อม คือร่องรอยของคนที่ได้ชิมแล้ว</p></div>`)
  ].join(""),
  script: minifyJs(liveJs + String.raw`
{
  const C={bg:"#fbeee6",cream:"#fff8ef",pink:"#f7d1cd",wine:"#6b2737",brown:"#b08968",blush:"#e8a598",aqua:"#7fb7be",gold:"#d5a35f",ink:"#4f2934"};
  const state={sponge:0,cream:0,top:0,slice:0};
  const RR=live.rand(73),dust=Array.from({length:54},()=>[RR(),RR(),RR(),RR()]);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.roundRect(x,y,w,h,r)}
  function path(c,pts,close){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(close!==false)c.closePath()}
  function lerp(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
  function shadow(c,x,y,rx,ry,a){c.save();c.globalAlpha=a;c.fillStyle="#642f3b";c.beginPath();c.ellipse(x,y,Math.max(1,rx),Math.max(1,ry),0,0,7);c.fill();c.restore()}
  function room(c,scene,t){
    const g=c.createLinearGradient(0,0,0,660);g.addColorStop(0,"#fff9f2");g.addColorStop(.62,"#faebe3");g.addColorStop(1,"#efd2cb");
    c.fillStyle=g;c.fillRect(0,0,1280,660);
    for(let i=0;i<12;i++){c.fillStyle=i%2?"#f7d1cd42":"#fff8ef38";c.fillRect(i*108-10,0,108,660)}
    for(let i=0;i<34;i++){const d=dust[i],x=(d[0]*1280+scene*71)%1280,y=(d[1]*590+scene*43)%610;c.fillStyle=i%3?"#b0896814":"#6b27370e";c.beginPath();c.ellipse(x,y,1+d[2]*2,1+d[3]*3,d[0]*2,0,7);c.fill()}
    const lg=c.createRadialGradient(120,10,0,120,10,430);lg.addColorStop(0,"#ffdfa68f");lg.addColorStop(1,"#ffdfa600");c.fillStyle=lg;c.fillRect(0,0,580,520);
    for(let i=0;i<8;i++){const x=80+i*58,y=26+Math.sin(t*.7+i)*2;c.strokeStyle="#6b273717";c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x-5,52);c.stroke()}
  }
  function footer(c,t){
    const g=c.createLinearGradient(0,660,0,720);g.addColorStop(0,"#faebe3");g.addColorStop(1,C.bg);c.fillStyle=g;c.fillRect(0,660,1280,60);
    c.fillStyle="#d5a35fb8";c.fillRect(0,660,1280,1.5);
    for(let i=0;i<16;i++){const x=34+i*80;c.strokeStyle="#6b27370f";c.lineWidth=1;c.beginPath();c.moveTo(x,664);c.lineTo(x+34+(i%3)*13,718);c.stroke()}
  }
  function doily(c,x,y,r,rot){
    c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle="#fff8efe0";
    c.beginPath();for(let i=0;i<=96;i++){const a=i/96*Math.PI*2,q=r*(i%4<2?1:1.055);c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();
    c.strokeStyle="#d5a35f59";c.lineWidth=2;c.beginPath();c.arc(0,0,r*.91,0,7);c.stroke();
    for(let i=0;i<28;i++){const a=i/28*Math.PI*2,xx=Math.cos(a)*r*.82,yy=Math.sin(a)*r*.82;c.fillStyle=i%2?"#d5a35f47":"#7fb7be3d";c.beginPath();c.ellipse(xx,yy,r*.06,r*.028,a,0,7);c.fill();c.strokeStyle="#fff8efbf";c.lineWidth=1;c.beginPath();c.arc(xx,yy,r*.032,0,7);c.stroke()}
    c.strokeStyle="#6b27371c";c.lineWidth=1.3;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*r*.18,Math.sin(a)*r*.18);c.lineTo(Math.cos(a)*r*.68,Math.sin(a)*r*.68);c.stroke();for(let k=0;k<3;k++){const q=r*(.4+k*.1),b=a+.22;c.beginPath();c.arc(Math.cos(b)*q,Math.sin(b)*q,r*.025,0,7);c.stroke()}}
    c.restore();
  }
  function counter(c,y,tint){
    const g=c.createLinearGradient(0,y-42,0,660);g.addColorStop(0,tint||"#d8b798");g.addColorStop(.14,"#c79f7d");g.addColorStop(1,"#a77761");c.fillStyle=g;c.fillRect(0,y,1280,660-y);
    c.fillStyle="#fff7e775";c.fillRect(0,y,1280,8);
    for(let i=0;i<18;i++){c.strokeStyle=i%3?"#56302713":"#fff0db21";c.lineWidth=1+c%2;c.beginPath();const yy=y+14+i*7;c.moveTo(0,yy);for(let x=0;x<=1280;x+=80)c.lineTo(x,yy+Math.sin(x*.013+i)*2);c.stroke()}
  }
  function creamSwirl(c,x,y,r,color,rot){
    c.save();c.translate(x,y);c.rotate(rot||0);
    c.fillStyle="#4e202b29";c.beginPath();c.arc(1.5,r*.32,r*1.05,0,7);c.fill();
    c.fillStyle=color||"#fff4e3";c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r*1.2,-r*.9,-r*.15,-r*1.25,0,-r*.58);c.bezierCurveTo(r*.25,-r*1.2,r*1.1,-r*.72,r*.82,0);c.bezierCurveTo(r*.55,r*.62,0,r*.5,-r*.36,r*.22);c.closePath();c.fill();
    c.fillStyle="#ffffffa3";c.beginPath();c.ellipse(-r*.28,-r*.48,r*.34,r*.13,-.45,0,7);c.fill();
    c.strokeStyle="#986b5347";c.lineWidth=Math.max(1,r*.06);c.beginPath();c.arc(0,-r*.07,r*.36,.2,4.7);c.stroke();c.restore();
  }
  function berry(c,x,y,r,col,shine){
    const g=c.createRadialGradient(x-r*.35,y-r*.42,r*.08,x,y,r);g.addColorStop(0,shine||"#ffc4c8");g.addColorStop(.34,col);g.addColorStop(1,"#541b31");
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle="#360f1d61";c.lineWidth=1;c.stroke();
    c.fillStyle="#ffffffad";c.beginPath();c.ellipse(x-r*.32,y-r*.38,r*.18,r*.09,-.6,0,7);c.fill();
    for(let i=0;i<4;i++){const a=i*1.57+.4;c.fillStyle="#742a3180";c.beginPath();c.ellipse(x+Math.cos(a)*r*.47,y+Math.sin(a)*r*.42,r*.055,r*.025,a,0,7);c.fill()}
  }
  function sugarFlower(c,x,y,r,color,rot){
    c.save();c.translate(x,y);c.rotate(rot||0);for(let i=0;i<5;i++){c.save();c.rotate(i*Math.PI*2/5);c.fillStyle=i%2?"#fff7e9":color||"#f3b8bf";c.beginPath();c.ellipse(0,-r*.62,r*.42,r*.72,0,0,7);c.fill();c.strokeStyle="#8642524c";c.lineWidth=1;c.stroke();c.strokeStyle="#ffffff80";c.beginPath();c.moveTo(0,-r*.44);c.lineTo(0,-r*.94);c.stroke();c.restore()}c.fillStyle=C.gold;c.beginPath();c.arc(0,0,r*.28,0,7);c.fill();for(let i=0;i<7;i++){c.fillStyle=i%2?"#fff2c9":"#b67c36";c.beginPath();c.arc(Math.cos(i)*r*.12,Math.sin(i)*r*.12,r*.035,0,7);c.fill()}c.restore();
  }
  function spongeDots(c,x0,y0,x1,y1,n,seed){const r=live.rand(seed);c.save();c.beginPath();c.rect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0),Math.abs(y1-y0));c.clip();for(let i=0;i<n;i++){const x=x0+(x1-x0)*r(),y=y0+(y1-y0)*r(),q=2+r()*5;c.fillStyle=i%3?"#441b1b33":"#ffebbe45";c.beginPath();c.ellipse(x,y,q,q*(.35+r()*.35),r()*3,0,7);c.fill()}c.restore()}
  /* A tier is a true cylinder: elliptical top, curved side, horizontal bands, piping and irregular drips. */
  function tier(c,cx,top,w,h,body,fill,icing,opts){
    opts=opts||{};const seed=opts.seed??Math.round(cx/7),ry=w*.095,y1=top+h;
    shadow(c,cx,y1+ry*.55,w*.52,ry*.82,.18);
    const bodyPath=()=>{c.beginPath();c.moveTo(cx-w/2,top);c.lineTo(cx-w/2,y1-ry*.2);c.bezierCurveTo(cx-w*.35,y1+ry*1.25,cx+w*.35,y1+ry*1.25,cx+w/2,y1-ry*.2);c.lineTo(cx+w/2,top);c.closePath()};
    const g=c.createLinearGradient(cx-w/2,0,cx+w/2,0);g.addColorStop(0,"#3e182047");g.addColorStop(.18,body);g.addColorStop(.44,"#fff5db");g.addColorStop(.54,body);g.addColorStop(.86,"#4c1c243d");g.addColorStop(1,"#2a0e186b");
    c.fillStyle=g;bodyPath();c.fill();
    c.save();bodyPath();c.clip();fill.forEach((f,i)=>{const y0=top+f[0]*h,yy=top+f[1]*h;c.fillStyle=f[2];c.fillRect(cx-w/2-2,y0,w+4,yy-y0+1);c.fillStyle="#ffffff26";c.fillRect(cx-w*.42,y0+3,w*.84,Math.max(2,(yy-y0)*.08));if(f[3])spongeDots(c,cx-w*.46,y0+3,cx+w*.46,yy-2,14,seed+i*9)});c.restore();
    c.fillStyle=icing;c.beginPath();c.ellipse(cx,top,w/2,ry,0,0,7);c.fill();
    c.strokeStyle="#5b2a3352";c.lineWidth=Math.max(1,w*.006);c.stroke();
    c.fillStyle="#ffffff61";c.beginPath();c.ellipse(cx-w*.18,top-ry*.25,w*.16,ry*.22,-.2,0,7);c.fill();
    const count=opts.pipe??Math.max(7,Math.round(w/33));
    for(let i=0;i<count;i++){const u=i/(count-1||1),x0=cx-w*.46+u*w*.92,yy=top+ry*Math.sqrt(Math.max(.05,1-Math.pow((x0-cx)/(w/2),2)));creamSwirl(c,x0,yy+2,w*.024+1,opts.cream||"#fff4df",(u-.5)*.35)}
    const dripN=opts.dripN??Math.max(5,Math.round(w/55));
    c.fillStyle=opts.drip||icing;c.beginPath();c.moveTo(cx-w/2,top+1);for(let i=0;i<=dripN;i++){const u=i/dripN,x=cx-w/2+u*w,y=top+ry*.72+Math.pow(Math.sin((i+seed)*1.9),2)*(opts.dripH??30);c.lineTo(x,y);if(i<dripN)c.lineTo(cx-w/2+(i+.55)/dripN*w,top+ry*(.35+.55*Math.sin(i))*1.5)}c.lineTo(cx+w/2,top+1);c.closePath();c.fill();
    c.strokeStyle="#ffffff6b";c.lineWidth=2;c.beginPath();c.moveTo(cx-w*.35,top+ry*.42);c.quadraticCurveTo(cx,top+ry*1.08,cx+w*.34,top+ry*.46);c.stroke();
  }
  function macaron(c,cx,cy,d,style,t){
    const r=d/2,top=-r*.28,bot=r*.12;
    c.save();c.translate(cx,cy);c.scale(1,.78);shadow(c,0,r*.82,r*1.04,r*.44,.18);
    const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,style[0]);g.addColorStop(.48,style[1]);g.addColorStop(1,style[2]);
    c.fillStyle=g;c.beginPath();c.moveTo(-r,top);c.bezierCurveTo(-r*1.08,top-r*.72,-r*.45,top-r*.94,0,top-r*.92);c.bezierCurveTo(r*.48,top-r*.94,r*1.08,top-r*.7,r,top);c.bezierCurveTo(r*.96,top+r*.35,-r*.96,top+r*.35,-r,top);c.closePath();c.fill();
    c.fillStyle=style[3]||style[1];rr(c,-r*.94,top+r*.26,r*1.88,r*.42,r*.18);c.fill();
    for(let i=0;i<18;i++){const a=i/18*7,x=Math.cos(a)*r*.88,y=top+r*.3+Math.sin(a)*r*.14;c.fillStyle=i%2?"#ffffff73":style[0];c.beginPath();c.arc(x,y,r*.075,0,7);c.fill()}
    c.fillStyle=g;c.beginPath();c.moveTo(-r,bot);c.bezierCurveTo(-r*1.04,bot-r*.4,-r*.54,bot-r*.53,0,bot-r*.48);c.bezierCurveTo(r*.56,bot-r*.53,r*1.04,bot-r*.38,r,bot);c.bezierCurveTo(r*.96,bot+r*.24,r*.5,bot+r*.44,0,bot+r*.42);c.bezierCurveTo(-r*.52,bot+r*.44,-r*.96,bot+r*.24,-r,bot);c.closePath();c.fill();
    for(let i=0;i<16;i++){const x=-r*.8+i*r*.1,y=bot+r*.18+Math.sin(i*1.7)*r*.08;c.fillStyle=style[0];c.beginPath();c.arc(x,y,r*.074,0,7);c.fill()}
    c.fillStyle="#ffffff8f";c.beginPath();c.ellipse(-r*.28,top-r*.48,r*.29,r*.09,-.4,0,7);c.fill();
    const z=live.rand(seedOf(cx));
    for(let i=0;i<13;i++){c.fillStyle="#50272a1a";c.beginPath();c.arc((z()*2-1)*r*.76,top-r*.48+z()*r*.24,r*.018,0,7);c.fill()}
    c.restore();
  }
  function seedOf(x){return Math.round((x+17)*3.17)}
  function sliceScene(c,t){
    const TL=[470,166],TR=[800,204],BR=[835,588],BL=[472,552],BT=[1188,92],BB=[1170,464];
    shadow(c,810,584,410,46,.18);
    const plate=c.createLinearGradient(390,520,1220,620);plate.addColorStop(0,"#f9efe1");plate.addColorStop(.5,"#fffaf0");plate.addColorStop(1,"#c7a98d");
    c.fillStyle=plate;c.beginPath();c.ellipse(806,565,418,62,0,0,7);c.fill();c.strokeStyle=C.gold;c.lineWidth=6;c.stroke();c.strokeStyle="#ffffffb8";c.lineWidth=2;c.beginPath();c.ellipse(806,560,366,42,0,0,7);c.stroke();
    c.save();c.beginPath();c.moveTo(...TL);c.lineTo(...TR);c.lineTo(...BT);c.lineTo(...BB);c.lineTo(...BR);c.lineTo(...BL);c.closePath();c.clip();
    const f=[0,.24,.42,.56,.68,.80,.93,1],cols=["#8a493f","#e3caa0","#d9b76e","#c08a64","#542733","#eaa56c","#d5a05f"],pore=[1,0,1,0,0,0,0];
    for(let i=0;i<7;i++){
      const a=f[i],b=f[i+1];
      const ps=[lerp(TL,BL,a),lerp(TR,BR,a),lerp(TR,BR,b),lerp(TL,BL,b)];const g=c.createLinearGradient(470,0,835,0);g.addColorStop(0,"#2f121b52");g.addColorStop(.22,cols[i]);g.addColorStop(.54,i%2?"#f6dfb5":cols[i]);g.addColorStop(.78,cols[i]);g.addColorStop(1,"#3b151d57");c.fillStyle=g;path(c,ps);c.fill();
      if(pore[i])spongeDots(c,472,160+i*54,833,610,46,61+i*7);
      const ss=[lerp(TR,BT,a),lerp(BR,BB,a),lerp(BR,BB,b),lerp(TR,BT,b)];c.fillStyle=i%2?"#603030db":cols[i];path(c,ss);c.fill();c.strokeStyle="#ffffff26";c.lineWidth=2;c.beginPath();c.moveTo(ss[0][0]+5,ss[0][1]+2);c.lineTo(ss[3][0]+5,ss[3][1]-2);c.stroke();
    }
    c.restore();
    /* piped cream along the cut face and side seam */
    for(let i=0;i<15;i++){const p=lerp(TR,BR,i/14);creamSwirl(c,p[0]+2,p[1],10,i%2?"#fff4df":"#f4dcb4",1.1)}
    for(let i=0;i<12;i++){const p=lerp(TR,BT,i/11),q=lerp(BR,BB,i/11);creamSwirl(c,p[0]+2,p[1]+18,8,"#f8e5c3",.8);creamSwirl(c,q[0]-1,q[1]-18,8,"#f8e5c3",-.8)}
    /* glaze top plane with irregular drips over side */
    const glaze=c.createLinearGradient(480,140,1170,330);glaze.addColorStop(0,"#f7d49b");glaze.addColorStop(.42,"#d99668");glaze.addColorStop(1,"#8a3544");c.fillStyle=glaze;path(c,[TL,TR,BT, [1040,105]]);c.fill();c.strokeStyle="#5e252d61";c.lineWidth=2;c.stroke();
    c.fillStyle="#9c4655";c.beginPath();c.moveTo(...TR);for(let i=0;i<=16;i++){const p=lerp(TR,BT,i/16),y=p[1]+Math.pow(Math.sin(i*2.2),2)*62;c.lineTo(p[0],y);c.lineTo(p[0]+10,p[1]+9)}c.lineTo(...BT);c.lineTo(...TR);c.closePath();c.fill();
    c.strokeStyle="#ffffff80";c.lineWidth=3;c.beginPath();c.moveTo(500,166);c.lineTo(770,198);c.stroke();
    /* fruit, flowers and glints */
    const fruit=[[535,142,24,"#d94a62"],[592,132,28,"#b9274e"],[655,150,22,"#e67885"],[720,166,20,"#9c2f5e"],[575,100,18,"#d83559"]];
    fruit.forEach((q,i)=>berry(c,q[0],q[1]+Math.sin(t*1.3+i)*1.5,q[2],q[3],"#ffd1d3"));
    for(let i=0;i<11;i++){const x=495+i*28,y=157+Math.sin(i*1.8)*10;c.fillStyle=i%3?"#416b45":"#5f8b56";c.beginPath();c.ellipse(x,y,17,6,i*.4-1,0,7);c.fill();c.strokeStyle="#ffffff59";c.lineWidth=1;c.stroke()}
    sugarFlower(c,761,151,23,"#f4b5bc",.4+t*.06);sugarFlower(c,681,109,18,"#fff1df",-.2);
    for(let i=0;i<12;i++){const x=495+(i*67)%610,y=160+(i*41)%350;c.fillStyle="#ffffff38";c.beginPath();c.arc(x,y,2+i%4,0,7);c.fill()}for(let i=0;i<26;i++){const x=462+(i*83)%738,y=550+(i*31)%48;c.fillStyle=i%3?"#d5a35fc7":"#fffaebe6";c.beginPath();c.ellipse(x,y,3+(i%3),1.5+(i%2),i,0,7);c.fill()}
  }
  function buildCake(c,t){
    const sp=[["#5a2830","#8d4a40","#c38162"],["#9d7a46","#d4b46e","#f1dca1"]][state.sponge];
    const cr=[["#96a56f","#c8d09b","#f3f0c7"],["#dd7d58","#f2aa75","#ffd8a2"]][state.cream];
    const ic=state.top?"#f5c5c0":"#8f2e48",drip=state.top?"#fff0dc":"#b8455e";
    shadow(c,857,603,360,54,.22);
    c.fillStyle="#d9c2a6";c.beginPath();c.ellipse(857,596,308,38,0,0,7);c.fill();c.strokeStyle=C.gold;c.lineWidth=8;c.stroke();
    c.fillStyle="#ffffff91";c.beginPath();c.ellipse(800,586,239,18,0,0,7);c.fill();
    const stand=c.createLinearGradient(820,520,894,600);stand.addColorStop(0,"#f7e1b1");stand.addColorStop(.45,"#bc8c4d");stand.addColorStop(1,"#69401f");c.fillStyle=stand;rr(c,821,527,72,72,15);c.fill();c.fillStyle="#d7ae6c";c.beginPath();c.ellipse(857,592,74,20,0,0,7);c.fill();
    tier(c,857,350,420,196,sp[1],[[0,.2,"#ffffff2e"],[.2,.46,sp[0],1],[.46,.62,cr[1]],[.62,.83,sp[2],1],[.83,1,sp[0],1]],ic,{cream:"#fff0da",drip:drip,dripH:34,pipe:13});
    tier(c,857,238,330,132,sp[1],[[0,.3,sp[2],1],[.3,.48,cr[0]],[.48,.72,sp[0],1],[.72,1,cr[2]]],ic,{cream:"#fff0da",drip:drip,dripH:31,pipe:11});
    tier(c,857,136,228,118,sp[1],[[0,.22,ic],[.22,.48,sp[1],1],[.48,.66,cr[1]],[.66,1,sp[0],1]],ic,{cream:"#fff0da",drip:drip,dripH:29,pipe:9});
    if(state.top){sugarFlower(c,857,103,34,"#f2b3ba",t*.07);sugarFlower(c,816,116,18,"#fff4e3",-.3);}
    else {[[822,105,25,"#b92f52"],[866,95,29,"#d84862"],[901,117,22,"#8e2750"]].forEach((q,i)=>berry(c,q[0],q[1]+Math.sin(t+i)*2,q[2],q[3],"#ffd1d3"));}
    for(let i=0;i<8;i++){const x=748+i*31,y=124+Math.sin(i*1.8)*6;c.fillStyle="#52784d";c.beginPath();c.ellipse(x,y,14,5,i*.5-1,0,7);c.fill()}
    for(let i=0;i<24;i++){const x=674+(i*57)%360,y=130+(i*47)%380;c.fillStyle=i%4?"#ffffff4c":"#ffdca580";c.beginPath();c.arc(x,y,1.5+(i%3),0,7);c.fill()}for(let i=0;i<22;i++){const x=652+(i*37)%410,y=216+Math.sin(i*1.7)*158;c.fillStyle=i%2?"#fff1d3a8":"#d5a35fb8";c.beginPath();c.arc(x,y,2+(i%3),0,7);c.fill()}for(let i=0;i<16;i++){const x=675+(i*51)%365,y=350+Math.sin(i*2.1)*9;c.fillStyle="#fff1d3ab";c.beginPath();c.ellipse(x,y,7,3,0,0,7);c.fill()}
    for(let i=0;i<13;i++){const x=664+(i*39)%405,y=566+Math.sin(i*1.2)*10;c.fillStyle=i%2?C.gold:C.blush;c.beginPath();c.ellipse(x,y,7+i%3,3,0,0,7);c.fill()}
  }
  function loaf(c,t){
    const trayY=534;const curve=u=>500-262*((Math.exp(u*2.7)-1)/(Math.exp(2.7)-1))-22*Math.sin(u*Math.PI);
    shadow(c,835,554,440,55,.28);
    c.fillStyle="#3d2522";rr(c,430,518,790,58,17);c.fill();c.fillStyle="#ffebbe29";rr(c,448,526,754,11,5);c.fill();
    const top=[];for(let i=0;i<=60;i++){const u=i/60,x=485+u*690,y=curve(u);top.push([x,y+Math.sin(t*.8+u*6)*1.4])}
    c.beginPath();c.moveTo(485,trayY-6);top.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(1175,trayY-6);c.closePath();const g=c.createLinearGradient(0,curve(.2),0,530);g.addColorStop(0,"#f2ba72");g.addColorStop(.26,"#d98d4b");g.addColorStop(.72,"#a95431");g.addColorStop(1,"#5f2b24");c.fillStyle=g;c.fill();c.strokeStyle="#521e1980";c.lineWidth=3;c.stroke();
    c.beginPath();top.forEach((p,i)=>i?c.lineTo(p[0],p[1]-8):c.moveTo(p[0],p[1]-8));c.strokeStyle="#ffe9bc85";c.lineWidth=7;c.stroke();
    for(let i=0;i<7;i++){const x=640+i*75,y=curve((x-485)/690)-18;c.strokeStyle="#5d251b87";c.lineWidth=9;c.beginPath();c.moveTo(x-28,y+18);c.quadraticCurveTo(x+2,y-21,x+39,y-16);c.stroke();c.strokeStyle="#ffd29561";c.lineWidth=3;c.beginPath();c.moveTo(x-25,y+10);c.quadraticCurveTo(x+4,y-27,x+37,y-23);c.stroke()}
    const r=live.rand(13);for(let i=0;i<50;i++){const u=r(),x=495+u*675,y=curve(u)+12+r()*130;c.fillStyle=i%3?"#ffe8b1b8":"#67301f80";c.beginPath();c.ellipse(x,y,2.5+r()*2,1+r()*1.2,r()*3,0,7);c.fill()}
    for(let i=0;i<12;i++){const ph=(t*.42+i*.37)%4,u=clamp(ph/4,0,1),x=570+i*49+Math.sin(t+i)*8,y=curve((x-485)/690)-22-u*150;c.strokeStyle="rgba(255,244,222,"+(.4*(1-u))+")";c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-18,y-28,x+20,y-48,x-4,y-82);c.stroke()}
  }
  const macStyles=[["#e9a0ad","#f6c7cf","#c95a77","#fff0e8"],["#abc5a3","#d3e3c2","#6d9470","#f2f2d7"],["#f2d17e","#fff0b0","#d6a849","#fff9df"],["#aab8cf","#d7e0ef","#6f83a6","#eef1f8"]];
  const sales=[72,84,78,90,88,96,92,104,110,118,132,156];
  function salesBox(c,t){
    const x=448,y=90,w=770,h=518;c.fillStyle="#7fb7be45";c.beginPath();c.moveTo(x-55,y+390);c.bezierCurveTo(x+40,y+438,x+18,y+560,x+122,y+572);c.lineTo(x+736,y+592);c.bezierCurveTo(x+820,y+574,x+842,y+420,x+912,y+384);c.closePath();c.fill();c.strokeStyle="#ffffff61";c.lineWidth=2;c.stroke();shadow(c,835,y+h+10,406,34,.19);
    const bg=c.createLinearGradient(x,y,x+w,y+h);bg.addColorStop(0,"#8e3445");bg.addColorStop(.5,"#6e2c39");bg.addColorStop(1,"#4a1d2b");c.fillStyle=bg;rr(c,x,y,w,h,24);c.fill();c.strokeStyle=C.gold;c.lineWidth=5;c.stroke();
    c.fillStyle="#f4d9bc";rr(c,x+18,y+18,w-36,h-36,13);c.fill();c.fillStyle="#763d3221";rr(c,x+26,y+26,w-52,h-52,10);c.fill();
    const gx=x+28,gy=y+28,gw=w-56,gh=h-56,cw=gw/4,ch=gh/3;
    /* twelve real cells: every position has one macaron and one month number */
    for(let m=0;m<12;m++){
      const col=m%4,row=Math.floor(m/4),cx0=gx+col*cw+4,cy0=gy+row*ch+4;
      c.fillStyle=(m+row)%2?"#faeed9":"#f1d9ba";rr(c,cx0,cy0,cw-8,ch-8,11);c.fill();
      c.strokeStyle="#8b46555c";c.lineWidth=1.5;c.stroke();
      c.fillStyle="#ffffff73";rr(c,cx0+5,cy0+5,cw-18,8,4);c.fill();
    }
    for(let i=1;i<4;i++){const xx=gx+i*cw;c.fillStyle="#70313e4d";c.fillRect(xx-2,gy+4,4,gh-8)}
    for(let i=1;i<3;i++){const yy=gy+i*ch;c.fillStyle="#70313e4d";c.fillRect(gx+4,yy-2,gw-8,4)}
    for(let m=0;m<12;m++){
      const col=m%4,row=Math.floor(m/4),cx=gx+(col+.5)*cw,cy=gy+row*ch+ch*.445;
      const size=80+30*(sales[m]-72)/84;
      macaron(c,cx,cy-Math.sin(t*.6+m)*1.4,size,macStyles[(col+row)%4],t);
      c.fillStyle="#6b2737";c.font="500 17px Krub, sans-serif";c.textAlign="center";c.textBaseline="alphabetic";
      c.fillText(String(m+1).padStart(2,"0"),cx,gy+(row+1)*ch-13);
    }
    const sheen=-260+((t*.85)%900);const sg=c.createLinearGradient(sheen,0,sheen+140,0);sg.addColorStop(0,"#ffffff00");sg.addColorStop(.5,"#ffffff2e");sg.addColorStop(1,"#ffffff00");c.save();rr(c,x+4,y+4,w-8,h-8,21);c.clip();c.fillStyle=sg;c.fillRect(x,y,w,h);c.restore();
    const bow=c.createLinearGradient(x+30,y-20,x+150,y+70);bow.addColorStop(0,"#e8bfc0");bow.addColorStop(.5,"#f4d4be");bow.addColorStop(1,"#c98587");c.fillStyle=bow;c.beginPath();c.moveTo(x+55,y+26);c.bezierCurveTo(x-24,y-20,x-8,y+86,x+70,y+50);c.closePath();c.fill();c.beginPath();c.moveTo(x+86,y+30);c.bezierCurveTo(x+168,y-26,x+172,y+86,x+82,y+54);c.closePath();c.fill();c.fillStyle="#b3576a";c.beginPath();c.arc(x+70,y+39,17,0,7);c.fill();
  }
  function cakeCut(c,cx,base,w,h,kind,cut,t){
    shadow(c,cx,base+4,w*.55,w*.15,.19);
    if(kind==="mille"){const x=cx-w/2;for(let i=0;i<3;i++){const yy=base-25-i*36;const g=c.createLinearGradient(x,yy,x+w,yy);g.addColorStop(0,"#bc7d3f");g.addColorStop(.5,"#e3ad62");g.addColorStop(1,"#8d542f");c.fillStyle=g;rr(c,x,yy,w,24,6);c.fill();c.strokeStyle="#ffeec373";c.lineWidth=2;c.stroke();for(let k=0;k<8;k++){c.fillStyle="#5f341d40";c.beginPath();c.arc(x+12+k*(w-24)/8,yy+10+(k%2)*5,2,0,7);c.fill()}if(i<2){for(let k=0;k<6;k++)creamSwirl(c,x+18+k*(w-36)/5,yy-8,11,"#fff0d5",.1)} }c.fillStyle="#ffffffbd";for(let i=0;i<30;i++){c.beginPath();c.arc(x+8+(i*29)% (w-16),base-108+(i*17)%104,1.5,0,7);c.fill()}}
    if(kind==="tart"){const ry=w*.17;c.fillStyle="#c58a4f";c.beginPath();c.ellipse(cx,base-55,w*.5,ry,0,0,7);c.fill();c.fillStyle="#b47842";c.beginPath();c.ellipse(cx,base-48,w*.48,ry*.86,0,0,7);c.fill();c.fillStyle="#f1cf88";c.beginPath();c.ellipse(cx,base-64,w*.41,ry*.72,0,0,7);c.fill();for(let i=0;i<12;i++){const a=i/12*7,r=w*.32;berry(c,cx+Math.cos(a)*r,base-73+Math.sin(a)*ry*.55,14,i%3?"#bc284c":"#702258","#ffd1d3")}c.fillStyle="#557c4d";for(let i=0;i<4;i++){c.beginPath();c.ellipse(cx-8+i*12,base-93,16,6,i*.6-1,0,7);c.fill()}}
    if(kind==="bundt"){const cy=base-78;c.save();for(let ring=0;ring<2;ring++){for(let i=0;i<16;i++){const a=i/16*7,x=cx+Math.cos(a)*w*.38,y=cy+Math.sin(a)*w*.16;const g=c.createRadialGradient(x-8,y-10,2,x,y,26);g.addColorStop(0,"#a35c40");g.addColorStop(.5,"#62312c");g.addColorStop(1,"#351c22");c.fillStyle=g;c.beginPath();c.ellipse(x,y,25,43+(ring*8),a+Math.PI/2,0,7);c.fill();c.strokeStyle="#ffce9a2b";c.lineWidth=2;c.stroke()}}c.fillStyle="#53252a";c.beginPath();c.ellipse(cx,cy,w*.25,w*.13,0,0,7);c.fill();c.restore();c.fillStyle="#8e3849";for(let i=0;i<10;i++){const a=i/10*7,x=cx+Math.cos(a)*w*.33,y=cy-4+Math.sin(a)*w*.11;c.beginPath();c.ellipse(x,y+Math.sin(i)*12,9,14+Math.sin(i*2)*7,0,0,7);c.fill()}for(let i=0;i<15;i++){c.fillStyle=i%2?"#f0d2a0":"#fff0cf";c.beginPath();c.arc(cx-68+i*9,base-106+Math.sin(i)*6,3.5,0,7);c.fill()}}
    if(kind==="opera"){const x=cx-w/2;const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,"#3c1e26");g.addColorStop(.45,"#5c2e33");g.addColorStop(1,"#2b151e");c.fillStyle=g;rr(c,x,base-128,w,116,10);c.fill();for(let i=0;i<5;i++){c.fillStyle=i%2?"#e1c699":"#6f3935";c.fillRect(x+4,base-119+i*21,w-8,13)}c.fillStyle="#3b1824";rr(c,x,base-132,w,23,8);c.fill();c.fillStyle="#ffffff5c";c.fillRect(x+8,base-126,w-16,3);for(let i=0;i<8;i++){const px=x+12+i*(w-24)/7;c.fillStyle="#e2bc69bf";c.beginPath();c.ellipse(px,base-122,5,1.5,i*.7,0,7);c.fill()}c.fillStyle="#d5a35f";c.beginPath();c.moveTo(x+24,base-136);c.lineTo(x+42,base-119);c.lineTo(x+30,base-111);c.closePath();c.fill()}
    if(kind==="charlotte"){const cy=base-100;shadow(c,cx,base-1,w*.46,18,.19);c.fillStyle="#f0d7ad";c.beginPath();c.ellipse(cx,base-18,w*.42,25,0,0,7);c.fill();for(let i=0;i<18;i++){const a=Math.PI+i/18*Math.PI,xx=cx+Math.cos(a)*w*.38,yy=cy+Math.sin(a)*w*.18+28;c.save();c.translate(xx,yy);c.rotate(a-Math.PI/2);const g=c.createLinearGradient(-11,0,11,0);g.addColorStop(0,"#c58d47");g.addColorStop(.5,"#f4d999");g.addColorStop(1,"#a66a34");c.fillStyle=g;rr(c,-12,-54,24,92,8);c.fill();c.fillStyle="#fff7d699";rr(c,-8,-47,8,78,4);c.fill();c.restore()}c.fillStyle="#fff2db";c.beginPath();c.ellipse(cx,cy-35,w*.36,w*.16,0,0,7);c.fill();for(let i=0;i<10;i++)berry(c,cx-68+i*15,cy-58-Math.sin(i*.9)*11,13,i%3?"#b8294f":"#74235b","#ffd2d5");if(cut){c.fillStyle="#e9cda1";c.beginPath();c.moveTo(cx,cy-35);c.lineTo(cx+74,cy-20);c.lineTo(cx+58,cy+16);c.lineTo(cx+12,cy+25);c.closePath();c.fill();c.fillStyle="#fff4dd";c.beginPath();c.moveTo(cx+8,cy-19);c.lineTo(cx+62,cy-10);c.lineTo(cx+48,cy+10);c.lineTo(cx+18,cy+11);c.closePath();c.fill();for(let i=0;i<3;i++)berry(c,cx+27+i*10,cy-25+i*4,9,"#b9274d","#ffd1d3")}}
  }
  function cakeCutScaled(c,cx,base,w,h,kind,cut,t){c.save();c.translate(cx,base);c.scale(1.4,1.4);cakeCut(c,0,0,w,h,kind,cut,t);c.restore()}
  function glassCounter(c,t){
    const x=404,y=82,w=820,h=536;
    const back=c.createLinearGradient(x,y,x+w,y+h);back.addColorStop(0,"#fff7ed");back.addColorStop(.5,"#dcebee");back.addColorStop(1,"#a7c6ca");c.fillStyle=back;rr(c,x,y,w,h,18);c.fill();
    const lamp=c.createRadialGradient(817,y+12,0,817,y+12,390);lamp.addColorStop(0,"#ffebb9b8");lamp.addColorStop(1,"#ffebb900");c.fillStyle=lamp;c.fillRect(x,y,w,h);
    for(const xx of [x+w*.32,x+w*.67]){c.fillStyle="#612e338c";c.fillRect(xx-5,y,10,h);c.fillStyle="#fff2d352";c.fillRect(xx-9,y,2,h)}
    c.strokeStyle=C.gold;c.lineWidth=6;rr(c,x+8,y+8,w-16,h-16,13);c.stroke();rr(c,x+24,y+28,w-48,h-78,10);c.stroke();
    /* two glass shelves: upper is the added shelf in the empty glass, lower holds the foreground row */
    const shelves=[330,502];
    for(const sy of shelves){
      c.fillStyle="#8e60445c";rr(c,x+34,sy+4,w-68,14,7);c.fill();
      const sh=c.createLinearGradient(0,sy-5,0,sy+12);sh.addColorStop(0,"#fffceb");sh.addColorStop(.45,"#d4e8e8");sh.addColorStop(1,"#86aeb5");c.fillStyle=sh;rr(c,x+34,sy-5,w-68,13,6);c.fill();c.strokeStyle="#4f747b";c.lineWidth=2;c.stroke();
      for(let i=0;i<5;i++){const bx=x+82+i*(w-164)/4;c.fillStyle="#b58c5b";c.fillRect(bx,sy+6,5,23);c.fillStyle="#fff4d48b";c.fillRect(bx+1,sy+7,1.5,19)}
    }
    c.fillStyle="#63303145";c.fillRect(x+10,y+h-104,w-20,86);
    /* five distinct cakes, each 1.4x larger than the accepted version */
    cakeCutScaled(c,572,330,142,184,"charlotte",state.slice===1,t);
    cakeCutScaled(c,1000,330,170,158,"bundt",false,t);
    cakeCutScaled(c,520,502,145,116,"tart",false,t);
    cakeCutScaled(c,812,502,150,140,"opera",false,t);
    cakeCutScaled(c,1084,502,128,132,"mille",false,t);
    for(const [px,py] of [[572,335],[1000,335],[520,507],[812,507],[1084,507]]){
      c.fillStyle="#481d2480";rr(c,px-43,py,86,12,5);c.fill();c.fillStyle=C.gold;rr(c,px-39,py+1,78,8,4);c.fill();c.fillStyle="#fff8dab2";for(let k=0;k<6;k++)c.fillRect(px-29+k*10,py+4,5,1.5);
    }
    if(state.slice===1){
      c.fillStyle="#fff6e8";c.beginPath();c.ellipse(604,596,84,16,0,0,7);c.fill();c.strokeStyle=C.gold;c.lineWidth=2;c.stroke();
      c.save();c.translate(593,584);c.rotate(-.17);c.fillStyle="#efd7a5";c.beginPath();c.moveTo(-38,-9);c.lineTo(35,-19);c.lineTo(43,29);c.lineTo(-25,36);c.closePath();c.fill();c.fillStyle="#fff3dd";c.beginPath();c.moveTo(-28,-6);c.lineTo(27,-14);c.lineTo(33,16);c.lineTo(-12,23);c.closePath();c.fill();c.fillStyle="#b72d50";for(let i=0;i<3;i++){c.beginPath();c.arc(-18+i*19,-8-i*3,7,0,7);c.fill()}c.restore();
    }
    const sy=y+h-56;for(let i=0;i<18;i++){const xx=x+42+i*(w-84)/17;c.fillStyle=i%2?"#f3d6ab":"#bc8e63";c.fillRect(xx,sy,8,26);c.fillStyle="#ffffff66";c.fillRect(xx+1,sy+2,2,20)}
    c.save();rr(c,x+7,y+7,w-14,h-14,13);c.clip();const sx=-120+((t*90)%1020);const rg=c.createLinearGradient(sx,0,sx+100,0);rg.addColorStop(0,"#ffffff00");rg.addColorStop(.5,"#ffffff3d");rg.addColorStop(1,"#ffffff00");c.fillStyle=rg;c.fillRect(x,y,w,h);c.restore();
    c.fillStyle="#fff9ee4c";for(let i=0;i<8;i++){const x1=x+40+i*44;c.beginPath();c.moveTo(x1,y+22);c.lineTo(x1+17,y+22);c.lineTo(x1+94,y+h*.35);c.lineTo(x1+77,y+h*.35);c.closePath();c.fill()}
    c.fillStyle="#b88e66";rr(c,x-12,y+h-42,w+24,54,12);c.fill();c.fillStyle="#fff0d461";rr(c,x-7,y+h-44,w+14,8,5);c.fill();
  }
  function ribbonPath(c,t){
    /* cake box: top plane and front plane, both crisp and lightly shaded */
    const bx=432,by=286,bw=796,ty=354,bt=588;
    shadow(c,bx+bw*.5,bt+9,bw*.47,25,.2);
    const topPts=[[bx,by],[bx+bw-52,by],[bx+bw,ty],[bx+42,ty]];
    const tg=c.createLinearGradient(bx,by,bx+bw,ty);tg.addColorStop(0,"#fffaf2");tg.addColorStop(.55,"#f8e9d7");tg.addColorStop(1,"#ecd0bc");c.fillStyle=tg;path(c,topPts);c.fill();c.strokeStyle="#9b6d5a8c";c.lineWidth=3;c.stroke();
    const fg=c.createLinearGradient(0,ty,0,bt);fg.addColorStop(0,"#fff8ec");fg.addColorStop(.42,"#f4dfce");fg.addColorStop(1,"#dfb8a5");c.fillStyle=fg;rr(c,bx+42,ty,bw-42,bt-ty,7);c.fill();c.strokeStyle="#8e5d5294";c.lineWidth=3;c.stroke();
    c.fillStyle="#ffffff85";c.fillRect(bx+58,ty+10,bw-74,4);c.fillStyle="#9d6c5b24";for(let i=0;i<9;i++){c.fillRect(bx+64+i*(bw-90)/8,ty+4,1.5,bt-ty-12)}
    c.strokeStyle=C.gold;c.lineWidth=4;c.beginPath();c.moveTo(bx+42,ty);c.lineTo(bx+bw,ty);c.stroke();c.strokeStyle="#ffffff9e";c.lineWidth=2;c.beginPath();c.moveTo(bx+48,ty+6);c.lineTo(bx+bw-8,ty+6);c.stroke();
    for(let i=0;i<7;i++){const xx=bx+62+i*(bw-104)/6,yy=by+16;c.fillStyle=i%2?"#d5a35f":"#b97a62";c.beginPath();c.arc(xx,yy,3.5,0,7);c.fill();c.fillStyle="#ffffffa3";c.beginPath();c.arc(xx-1,yy-1,1.1,0,7);c.fill()}

    /* one flat satin ribbon on the lid, with exactly two twists and V-cut ends */
    function P(u){const a=1-u;return [a*a*a*486+3*a*a*u*650+3*a*u*u*1018+u*u*u*1182,a*a*a*316+3*a*a*u*294+3*a*u*u*342+u*u*u*316]}
    function frame(u){
      const p=P(u),q=P(Math.min(1,u+.001)),r=P(Math.max(0,u-.001)),dx=q[0]-r[0],dy=q[1]-r[1],den=Math.hypot(dx,dy)||1;
      const t1=.35,t2=.69,flip=u>t1&&u<t2?-1:1;
      const pinch=1-.94*Math.exp(-Math.pow((u-t1)/.048,2))-.94*Math.exp(-Math.pow((u-t2)/.048,2));
      const hw=31*Math.max(.06,pinch);return {p,nx:-dy/den*flip,ny:dx/den*flip,hw};
    }
    const N=56,left=[],right=[];
    for(let i=0;i<=N;i++){const u=i/N,f=frame(u);left.push([f.p[0]+f.nx*f.hw,f.p[1]+f.ny*f.hw]);right.push([f.p[0]-f.nx*f.hw,f.p[1]-f.ny*f.hw])}
    c.beginPath();c.moveTo(left[0][0],left[0][1]);const v0=P(.06);c.lineTo(v0[0],v0[1]);c.lineTo(right[0][0],right[0][1]);for(let i=1;i<=N;i++)c.lineTo(right[i][0],right[i][1]);const v1=P(.94);c.lineTo(v1[0],v1[1]);for(let i=N-1;i>=0;i--)c.lineTo(left[i][0],left[i][1]);c.closePath();
    const sat=c.createLinearGradient(480,0,1190,0);sat.addColorStop(0,"#9b3854");sat.addColorStop(.32,"#d16a82");sat.addColorStop(.55,"#aa405d");sat.addColorStop(.8,"#d77a8e");sat.addColorStop(1,"#92334f");c.fillStyle=sat;c.fill();c.strokeStyle="#5f20357a";c.lineWidth=2;c.stroke();
    /* light stripes run along the length, never across the width */
    for(const f of [-.72,-.36,.04,.46]){c.beginPath();for(let i=0;i<=N;i++){const u=i/N,q=frame(u),xx=q.p[0]+q.nx*q.hw*f,yy=q.p[1]+q.ny*q.hw*f;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.strokeStyle="rgba(255,239,225,.44)";c.lineWidth=2.2;c.stroke()}
    for(const f of [-.86,.79]){c.beginPath();for(let i=0;i<=N;i++){const u=i/N,q=frame(u),xx=q.p[0]+q.nx*q.hw*f,yy=q.p[1]+q.ny*q.hw*f;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.strokeStyle="rgba(83,22,47,.46)";c.lineWidth=1.6;c.stroke()}
    for(const tau of [.35,.69]){const q=frame(tau);c.save();c.translate(q.p[0],q.p[1]);c.rotate(-.1);c.fillStyle="#7b2942";c.beginPath();c.moveTo(-8,-7);c.lineTo(8,-4);c.lineTo(10,8);c.lineTo(-7,6);c.closePath();c.fill();c.fillStyle="#ffd6dc69";c.fillRect(-4,-4,3,11);c.restore()}

    /* tied bow: flat loops, hole through each loop, crisp knot and two V-cut tails */
    const kx=848,ky=318;
    c.fillStyle="#94334f";c.beginPath();c.moveTo(kx,ky-2);c.bezierCurveTo(kx-46,-65,kx-111,-50,kx-119,-10);c.bezierCurveTo(kx-127,29,kx-61,44,kx-2,11);c.closePath();c.fill();
    const lh=c.createLinearGradient(kx-120,0,kx,0);lh.addColorStop(0,"#7f2b45");lh.addColorStop(.55,"#cf657d");lh.addColorStop(1,"#8d304c");c.fillStyle=lh;c.beginPath();c.moveTo(kx,ky-2);c.bezierCurveTo(kx-46,-65,kx-111,-50,kx-119,-10);c.bezierCurveTo(kx-127,29,kx-61,44,kx-2,11);c.closePath();c.moveTo(kx-17,ky+1);c.bezierCurveTo(kx-48,-28,kx-87,-27,kx-92,-4);c.bezierCurveTo(kx-96,18,kx-54,24,kx-23,8);c.closePath();c.fill("evenodd");
    c.beginPath();c.moveTo(kx+1,ky-2);c.bezierCurveTo(kx+53,-64,kx+111,-49,kx+121,-8);c.bezierCurveTo(kx+131,31,kx+60,43,kx+3,11);c.closePath();c.fill();
    const rh=c.createLinearGradient(kx,0,kx+122,0);rh.addColorStop(0,"#8c304c");rh.addColorStop(.48,"#dd7990");rh.addColorStop(1,"#902f4c");c.fillStyle=rh;c.beginPath();c.moveTo(kx+1,ky-2);c.bezierCurveTo(kx+53,-64,kx+111,-49,kx+121,-8);c.bezierCurveTo(kx+131,31,kx+60,43,kx+3,11);c.closePath();c.moveTo(kx+18,ky+1);c.bezierCurveTo(kx+48,-28,kx+86,-27,kx+92,-4);c.bezierCurveTo(kx+97,18,kx+54,24,kx+24,8);c.closePath();c.fill("evenodd");
    for(const sgn of [-1,1]){c.beginPath();c.moveTo(kx+sgn*29,ky-25);c.quadraticCurveTo(kx+sgn*75,ky-8,kx+sgn*96,ky-3);c.strokeStyle="#ffe7eb7a";c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(kx+sgn*25,ky+14);c.quadraticCurveTo(kx+sgn*68,ky+24,kx+sgn*92,ky+19);c.strokeStyle="#6d203c6b";c.lineWidth=3;c.stroke()}
    c.fillStyle="#9c3855";c.beginPath();c.moveTo(kx-15,ky-15);c.quadraticCurveTo(kx,ky-24,kx+16,ky-14);c.quadraticCurveTo(kx+22,ky+6,kx+12,ky+24);c.quadraticCurveTo(kx-2,ky+31,kx-16,ky+21);c.quadraticCurveTo(kx-24,ky+2,kx-15,ky-15);c.closePath();c.fill();c.strokeStyle="#5e1d3566";c.lineWidth=2;c.stroke();c.strokeStyle="#ffd8df7c";c.lineWidth=2.2;c.beginPath();c.moveTo(kx-7,ky-11);c.quadraticCurveTo(kx+1,ky-14,kx+7,ky-8);c.stroke();
    for(const [dxa,dxb,dxc,dxd,col] of [[-8,-61,-29,-34,"#8c304c"], [8,57,34,28,"#a9425e"]]){
      c.fillStyle=col;c.beginPath();c.moveTo(kx+dxa,ky+17);c.lineTo(kx+dxb,ky+76);c.lineTo(kx+dxc+9,ky+64);c.lineTo(kx+dxc+18,ky+83);c.lineTo(kx+dxd+14,ky+25);c.closePath();c.fill();c.strokeStyle="#591c3566";c.lineWidth=2;c.stroke();c.strokeStyle="#ffe4e95e";c.lineWidth=2;c.beginPath();c.moveTo(kx+(dxa+dxb)*.5,ky+31);c.lineTo(kx+dxb+12,ky+73);c.stroke()
    }
  }
  function tableClose(c,t){
    const g=c.createLinearGradient(0,0,0,660);g.addColorStop(0,"#f9e5df");g.addColorStop(.55,"#f3d6cc");g.addColorStop(1,"#dfb8ac");c.fillStyle=g;c.fillRect(0,0,1280,660);
    for(let i=0;i<14;i++){c.strokeStyle=i%3?"#ffffff3d":"#6b27370f";c.lineWidth=i%3?1:2;c.beginPath();c.moveTo(i*112-120,0);c.lineTo(i*112+260,660);c.stroke();c.beginPath();c.moveTo(1280-i*112+120,0);c.lineTo(1280-i*112-260,660);c.stroke()}
    for(let i=0;i<30;i++){const d=dust[i],x=(d[0]*1280+30)%1280,y=(d[1]*660+30)%650;c.fillStyle="#6b27370a";c.beginPath();c.arc(x,y,1+d[2]*2,0,7);c.fill()}
    shadow(c,785,522,392,134,.2);const y=482;const pg=c.createRadialGradient(690,410,30,780,475,390);pg.addColorStop(0,"#fffdf8");pg.addColorStop(.62,"#f5dfd1");pg.addColorStop(1,"#bd9586");c.fillStyle=pg;c.beginPath();c.ellipse(785,y,370,150,0,0,7);c.fill();c.strokeStyle=C.gold;c.lineWidth=8;c.stroke();c.strokeStyle="#ffffffb2";c.lineWidth=3;c.beginPath();c.ellipse(785,y-5,326,121,0,0,7);c.stroke();c.fillStyle="#fff9f178";c.beginPath();c.ellipse(785,y+5,300,102,0,0,7);c.fill();
    for(let i=0;i<40;i++){const a=i/40*7,x=785+Math.cos(a)*340,yy=y+Math.sin(a)*133;c.fillStyle=i%2?"#d5a35f52":"#ffffff94";c.beginPath();c.arc(x,yy,2.5,0,7);c.fill()}
    /* fork: handle, curved neck, four separate tines */
    c.save();c.translate(1130,596);c.rotate(-.72);
    c.save();c.translate(17,11);c.globalAlpha=.2;c.fillStyle="#3e2028";rr(c,-15,-244,30,250,14);c.fill();c.beginPath();c.moveTo(-14,-245);c.quadraticCurveTo(-19,-286,-32,-328);c.lineTo(32,-328);c.quadraticCurveTo(19,-286,14,-245);c.closePath();c.fill();c.restore();
    const fg=c.createLinearGradient(-28,0,28,0);fg.addColorStop(0,"#70443d");fg.addColorStop(.22,"#d0a574");fg.addColorStop(.48,"#fff0c9");fg.addColorStop(.72,"#c48b54");fg.addColorStop(1,"#5e3531");
    c.fillStyle=fg;rr(c,-14,-245,28,246,14);c.fill();c.strokeStyle="#4923228c";c.lineWidth=2;c.stroke();c.strokeStyle="#ffffff87";c.lineWidth=4;c.beginPath();c.moveTo(-5,-229);c.lineTo(-5,-27);c.stroke();
    c.fillStyle=fg;c.beginPath();c.moveTo(-14,-244);c.bezierCurveTo(-14,-272,-27,-292,-37,-326);c.lineTo(37,-326);c.bezierCurveTo(27,-292,14,-272,14,-244);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-30,-322);c.bezierCurveTo(-47,-356,-48,-392,-36,-426);c.lineTo(-27,-426);c.bezierCurveTo(-33,-388,-29,-354,-15,-324);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(-10,-324);c.bezierCurveTo(-14,-372,-13,-406,-8,-430);c.lineTo(1,-430);c.bezierCurveTo(-5,-398,-5,-361,3,-324);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(8,-324);c.bezierCurveTo(11,-363,13,-401,9,-432);c.lineTo(18,-432);c.bezierCurveTo(23,-399,19,-359,19,-324);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(24,-324);c.bezierCurveTo(33,-355,39,-390,36,-426);c.lineTo(45,-426);c.bezierCurveTo(50,-390,43,-352,31,-322);c.closePath();c.fill();c.stroke();
    c.restore();
    /* crumbs: irregular sponge pieces, cream smear, berry seeds */
    for(let i=0;i<44;i++){const a=dust[i%36],ang=a[1]*7,rad=55+a[0]*235,x=785+Math.cos(ang)*rad,y=485+Math.sin(ang)*rad*.42+(a[2]?.5:0)*40;c.save();c.translate(x,y);c.rotate(a[3]*7);c.fillStyle=i%4===0?"#8a4c3d":i%4===1?"#d5a065":i%4===2?"#fff0c2":"#c27d50";c.beginPath();c.moveTo(-5-i%4,-3);c.lineTo(4,-5+i%3);c.lineTo(6+i%3,3);c.lineTo(-3,5);c.closePath();c.fill();c.fillStyle="#ffffff57";c.beginPath();c.arc(-1,-2,1.2,0,7);c.fill();c.restore()}
    c.strokeStyle="#fff4e1c7";c.lineWidth=11;c.lineCap="round";c.beginPath();c.moveTo(650,536);c.bezierCurveTo(706,514,747,548,803,527);c.stroke();c.strokeStyle="#c4877459";c.lineWidth=3;c.stroke();
    for(let i=0;i<12;i++){const x=598+i*27,y=506+Math.sin(i*1.3)*33;c.fillStyle="#7d2c40";c.beginPath();c.ellipse(x,y,4,2,i*.7,0,7);c.fill()}
    for(let i=0;i<16;i++){const a=dust[i],x=675+(a[0]*2-1)*250,y=470+(a[1]*2-1)*68;c.fillStyle=i%2?"#fffbefe6":"#d5a35fc7";c.beginPath();c.moveTo(x-3,y);c.lineTo(x,y-4);c.lineTo(x+4,y-1);c.lineTo(x+1,y+3);c.closePath();c.fill()}c.fillStyle="#ffffffa6";c.beginPath();c.arc(912,449+Math.sin(t*1.2)*2,4,0,7);c.fill();c.strokeStyle="#fff7dc85";c.lineWidth=2;c.beginPath();c.moveTo(1044,470);c.lineTo(950,573);c.stroke();
  }
  const scenes={
    1(c,t){room(c,1,t);doily(c,226,278,166,.12);const x=342,y=70,w=900,h=560;shadow(c,x+w/2,y+h-10,w*.47,24,.2);const glass=c.createLinearGradient(x,y,x+w,y+h);glass.addColorStop(0,"#fffaf3");glass.addColorStop(.55,"#f7ddd3");glass.addColorStop(1,"#dfbfb7");c.fillStyle=glass;rr(c,x,y,w,h,20);c.fill();
      for(const yy of [y+214,y+376]){c.fillStyle="#6b27373d";c.fillRect(x+6,yy,w-12,8);c.fillStyle="#fff4e073";c.fillRect(x+6,yy,w-12,2)}
      /* back shelf pastries */
      for(let i=0;i<12;i++){const xx=x+55+i*68,yy=y+194;const cols=[C.pink,C.aqua,C.brown,C.blush];c.fillStyle="#6b273729";c.beginPath();c.ellipse(xx+25,yy+15,30,8,0,0,7);c.fill();c.fillStyle=cols[i%4];c.beginPath();c.ellipse(xx+25,yy,22,12,0,0,7);c.fill();c.fillStyle="#fffaea85";c.beginPath();c.arc(xx+19,yy-4,4,0,7);c.fill()}
      /* glass counter */
      c.fillStyle="#7fb7be3b";rr(c,x+20,y+385,w-40,142,10);c.fill();c.strokeStyle="#fff9e8d1";c.lineWidth=4;c.stroke();for(let i=0;i<5;i++){const xx=x+110+i*170;c.fillStyle=[C.pink,C.aqua,C.brown,C.blush,C.wine][i];c.beginPath();c.ellipse(xx,y+472,48,16,0,0,7);c.fill();c.fillStyle="#ffffff6b";c.beginPath();c.ellipse(xx-12,y+464,17,5,-.3,0,7);c.fill()}
      /* five tiers, total visible height 490px including crown and stand */
      tier(c,795,466,420,118,"#a2624e",[[0,.2,"#f2d89d"],[.2,.48,"#7d3840",1],[.48,.64,"#f5dec2"],[.64,.86,"#b66f57",1],[.86,1,"#6e3038"]],"#8e2e48",{cream:"#fff0dc",drip:"#b5445e",dripH:25,pipe:13,seed:3});
      tier(c,795,376,350,110,"#c38a63",[[0,.18,"#f2c99d"],[.18,.4,"#8a3541",1],[.4,.56,"#fff0da"],[.56,.8,"#d79d70",1],[.8,1,"#7d3440"]],"#f7ccbc",{cream:"#fff0dc",drip:"#d5a35f",dripH:24,pipe:11,seed:4});
      tier(c,795,306,286,90,"#97505a",[[0,.18,"#f4c8ab"],[.18,.42,"#692839",1],[.42,.62,"#fff0dc"],[.62,.82,"#b85c6f",1],[.82,1,"#592234"]],"#8e2e48",{cream:"#fff0dc",drip:"#c74f68",dripH:22,pipe:9,seed:5});
      tier(c,795,250,222,76,"#d5a064",[[0,.22,"#fff0df"],[.22,.48,"#a25e4c",1],[.48,.64,"#f3c5c1"],[.64,1,"#71303a",1]],"#f7d0be",{cream:"#fff0dc",drip:"#d7a65e",dripH:20,pipe:8,seed:6});
      tier(c,795,188,154,82,"#8d3f4f",[[0,.2,"#f3c8c9"],[.2,.5,"#722d3d",1],[.5,.7,"#f8e0c8"],[.7,1,"#5b2733",1]],"#9d3551",{cream:"#fff0dc",drip:"#c74864",dripH:18,pipe:7,seed:7});
      for(let i=0;i<8;i++){const xx=744+i*14,yy=178-Math.abs(i-3.5)*3;berry(c,xx,yy+Math.sin(t+i)*1.2,13,i%2?"#b72850":"#d64e69","#ffd0d4")}sugarFlower(c,795,144,27,"#f5b7be",t*.05);
      /* stand */
      const sg=c.createLinearGradient(700,548,890,624);sg.addColorStop(0,"#fff0c0");sg.addColorStop(.4,"#c6934f");sg.addColorStop(1,"#6e431f");c.fillStyle=sg;c.beginPath();c.moveTo(720,558);c.lineTo(870,558);c.lineTo(838,610);c.lineTo(752,610);c.closePath();c.fill();rr(c,710,596,170,20,7);c.fill();
      /* small cakes around tower */
      cakeCut(c,446,588,100,104,"tart",false,t);cakeCut(c,529,602,110,122,"opera",false,t);cakeCut(c,1058,600,116,130,"bundt",false,t);cakeCut(c,1144,610,116,148,"charlotte",false,t);
      for(let i=0;i<3;i++)macaron(c,x+90+i*38,y+476+i%2*22,49,macStyles[i],t);
      /* frames and reflections */
      for(let i=0;i<24;i++){const u=i/24,x1=x+18+u*(w-36),y1=i%2?y+16:y+h-16;c.fillStyle=i%3?"#ffe7b1b8":"#6f342a7a";c.beginPath();c.arc(x1,y1,2.2+i%2,0,7);c.fill();c.beginPath();c.arc(y1,y1+y*0,1,0,7);c.fill()}
      c.strokeStyle="#6e2a3c";c.lineWidth=15;rr(c,x,y,w,h,18);c.stroke();c.strokeStyle=C.gold;c.lineWidth=4;rr(c,x+10,y+10,w-20,h-20,13);c.stroke();c.fillStyle="#ffffff36";path(c,[[x+30,y+20],[x+150,y+20],[x+420,y+h-20],[x+300,y+h-20]]);c.fill();path(c,[[x+500,y+20],[x+560,y+20],[x+720,y+h-20],[x+660,y+h-20]]);c.fill();
      /* striped awning only on cover */
      for(let i=0;i<12;i++){c.fillStyle=i%2?"#fff4e5":"#9c3e54";c.beginPath();c.moveTo(325+i*78,50);c.lineTo(275+i*86,144);c.lineTo(345+i*86,154);c.lineTo(403+i*78,50);c.closePath();c.fill();c.strokeStyle="#4e192a38";c.lineWidth=2;c.stroke()}
      c.fillStyle="#fff0ed";c.beginPath();for(let i=0;i<12;i++){const xx=275+i*86;c.arc(xx+35,151,43,0,Math.PI)}c.closePath();c.fill();c.strokeStyle="#6122304c";c.lineWidth=3;c.stroke();c.fillStyle="#c79447";c.font='700 29px "Playfair Display SC",serif';c.textAlign="center";c.textBaseline="middle";c.save();c.translate(792,95);c.fillText("MAISON BEURRE",0,0);c.restore();
      c.fillStyle="#e6b968";c.font='700 18px "Playfair Display SC",serif';c.fillText("PÂTISSERIE  ·  DEPUIS 1987",x+w*.5,y+48);footer(c,t)},
    2(c,t){room(c,2,t);doily(c,230,335,202,-.08);sliceScene(c,t);footer(c,t)},
    3(c,t){room(c,3,t);doily(c,231,364,195,.06);buildCake(c,t);const sp=c.createRadialGradient(600,500,0,600,500,290);sp.addColorStop(0,"#ffe2a761");sp.addColorStop(1,"#ffe2a700");c.fillStyle=sp;c.fillRect(490,280,720,360);footer(c,t)},
    4(c,t){room(c,4,t);doily(c,228,354,190,-.13);const x=420,y=58,w=810,h=568;shadow(c,x+w/2,y+h+6,w*.49,28,.22);c.fillStyle="#48241f";rr(c,x,y,w,h,28);c.fill();c.strokeStyle="#6d3a2b";c.lineWidth=18;c.stroke();c.fillStyle="#7e4b35";rr(c,x+22,y+22,w-44,h-44,12);c.fill();const og=c.createLinearGradient(0,y,0,y+h);og.addColorStop(0,"#24110f");og.addColorStop(.5,"#5a2b22");og.addColorStop(1,"#8d5034");c.fillStyle=og;rr(c,x+36,y+36,w-72,h-72,8);c.fill();
      for(let i=0;i<8;i++){c.strokeStyle="#ffc06b1c";c.lineWidth=1.5;c.beginPath();c.moveTo(x+38,y+74+i*60);c.lineTo(x+w-38,y+74+i*60);c.stroke();for(let k=0;k<9;k++){c.beginPath();c.moveTo(x+42+k*89,y+38);c.lineTo(x+42+k*89,y+h-38);c.stroke()}}
      for(let i=0;i<12;i++){const yy=y+72+Math.floor(i/4)*30,xx=x+64+(i%4)*188,glow=.6+.3*Math.sin(t*2+i);c.strokeStyle="rgba(255,125,54,"+glow+")";c.lineWidth=11;c.beginPath();c.moveTo(xx,yy);c.bezierCurveTo(xx+40,yy-20,xx+80,yy+20,xx+124,yy);c.stroke();c.strokeStyle="#ffe7aab8";c.lineWidth=3;c.stroke()}
      for(let i=0;i<14;i++){c.strokeStyle="#e2aa6d33";c.lineWidth=2;c.beginPath();c.moveTo(x+44+i*49,y+36);c.lineTo(x+44+i*49,y+h-36);c.stroke()}for(let i=0;i<4;i++){c.strokeStyle="#ffd89a42";c.lineWidth=3;c.beginPath();c.moveTo(x+38,y+110+i*118);c.lineTo(x+w-38,y+110+i*118);c.stroke()}c.fillStyle="#ffffff17";c.beginPath();c.moveTo(x+50,y+40);c.lineTo(x+210,y+40);c.lineTo(x+70,y+h-40);c.lineTo(x+40,y+h-40);c.closePath();c.fill();const lamp=c.createRadialGradient(x+w*.54,y+80,0,x+w*.54,y+80,390);lamp.addColorStop(0,"#ffd2826b");lamp.addColorStop(1,"#ffd28200");c.fillStyle=lamp;c.fillRect(x,y,w,h);loaf(c,t);
      /* thermometer */
      c.fillStyle="#f7e3c0";rr(c,x+48,y+h-170,88,126,15);c.fill();c.strokeStyle="#8c5336";c.lineWidth=4;c.stroke();c.fillStyle="#532a24";c.font='500 15px Krub,sans-serif';c.textAlign="center";c.fillText("165°C",x+92,y+h-132);c.fillStyle="#d55b43";rr(c,x+84,y+h-112,16,48,8);c.fill();
      c.fillStyle="#6f2a3d";c.font='500 16px Krub,sans-serif';!!c.fillText("0 นาที",x+110,y+h-40);c.fillText("22 นาที",x+w-130,y+h-40);footer(c,t)},
    5(c,t){room(c,5,t);doily(c,231,354,194,.1);salesBox(c,t);footer(c,t)},
    6(c,t){room(c,6,t);doily(c,230,352,194,-.07);glassCounter(c,t);footer(c,t)},
    7(c,t){room(c,7,t);doily(c,226,348,194,.09);counter(c,574,"#d8b394");ribbonPath(c,t);for(let i=0;i<38;i++){const p=dust[i%36],ang=p[1]*7,rad=420+p[0]*70,x=790+Math.cos(ang)*rad,y=320+Math.sin(ang)*rad*.42;c.fillStyle=i%3?"#ffefd199":"#d5a35fbf";c.beginPath();c.arc(x,y,1.5+p[2]*2,0,7);c.fill()}footer(c,t)},
    8(c,t){room(c,8,t);doily(c,226,351,195,-.12);tableClose(c,t);footer(c,t)}
  };
  live.canvas(".pt-scene",function(c,w,h,t,p,dt){if(!w||!h)return;c.save();c.scale(w/1280,h/720);const n=+c.canvas.dataset.scene;if(scenes[n])scenes[n](c,t);c.restore()},{rest:4});
  const $=i=>document.getElementById(i),redraw=n=>document.querySelector('.pt-scene[data-scene="'+n+'"]')?.redraw?.();
  const opts=[{price:268,kcal:610,min:38},{price:35,kcal:45,min:7}];
  function total(){
    const base=240+[0,35][state.sponge]+[0,28][state.cream]+[0,42][state.top];
    const kcal=540+[0,35][state.sponge]+[0,28][state.cream]+[0,42][state.top];
    const mins=32+[0,7][state.sponge]+[0,5][state.cream]+[0,9][state.top];
    $("ptPrice").textContent=base;$("ptKcal").textContent=kcal+" แคลอรี";$("ptTime").textContent="ใช้เวลา "+mins+" นาที";return[base,kcal,mins];
  }
  const groups=[...document.querySelectorAll(".pt3-controls .pt-opt")];
  live.pick(groups[0],i=>{state.sponge=i;total();live.say("เปลี่ยนเนื้อเค้กเป็น"+(i?"วานิลลา":"ช็อกโกแลต"));if(live.still())redraw(3)},0);
  live.pick(groups[1],i=>{state.cream=i;total();live.say("เปลี่ยนครีมเป็น"+(i?"รสส้ม":"ชาเขียว"));if(live.still())redraw(3)},0);
  live.pick(groups[2],i=>{state.top=i;const v=total();live.say("ราคา "+v[0]+" บาท "+v[1]+" แคลอรี");if(live.still())redraw(3)},0);
  live.pick("#ptSlice",i=>{state.slice=i;$("ptSliceName").textContent=i?"ตัด 1 ชิ้น 100 กรัม":"ทั้งก้อน 1.2 กก.";$("ptSliceNote").textContent=i?"เหลือ 11 ชิ้น · ชิ้นละ 100 บาท":"ยังไม่ตัด · แบ่งออกได้สิบสองชิ้น";live.say(i?"ตัดเค้กหนึ่งชิ้น 100 กรัม":"แสดงเค้กทั้งก้อน 1.2 กิโลกรัม");if(live.still())redraw(6)},0);
  $("ptSales").textContent=sales.reduce((a,b)=>a+b,0).toLocaleString("en-US");
}
`)
};
