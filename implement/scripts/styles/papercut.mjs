// Paper Cut Lightbox: seven carved sheets fill every frame. Each sheet has its own tone,
// a lit 2px cut edge, a downward cast shadow and small cut details. The front paper opens
// differently on each slide while a single warm light stays behind the cut.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "papercut", S = `[data-style="${id}"]`;
const G = "#0f2a3d", TEAL = "#1d4e63", GOLD = "#f2a65a", SAND = "#f7d9a8", RED = "#f25f5c", INK = "#fff6e5";
const N = 8;
const s = (n, section, body) => slide({
  cls: `pc pc${n}`, brand: "โรงกระดาษกลางคืน", section,
  foot: "เรื่องเล่าสมมติ · ภาพประกอบเพื่อสาธิต", n, total: N,
  back: `<div class="pc-stage"><canvas class="pc-scene" data-scene="${n}" aria-hidden="true"></canvas></div>`
}, body, n === 1);

const names = ["ยายมี", "ลุงคำ", "ป้าดำ", "น้องฟ้า", "อาแปะ", "ปู่ทวด", "แม่ส้ม", "พ่อบุญ", "น้าแดง", "ลุงดวง", "ยายทอง", "บ้านดา"];
const nameXY = [[680, 130], [780, 130], [880, 130], [980, 130], [680, 215], [780, 215], [880, 215], [980, 215], [680, 300], [780, 300], [880, 300], [980, 300]];
const namesHtml = `<div class="pc-names">${names.map((n, i) => `<span class="pc-name" style="left:${nameXY[i][0]}px;top:${nameXY[i][1]}px">${n}</span>`).join("")}</div>`;

const stops = [
  { x: 560, y: 330, name: "ต้นน้ำ", note: "สายน้ำเริ่มจากช่องเขาแคบ ๆ ก่อนไหลลงสู่หมู่บ้าน" },
  { x: 720, y: 250, name: "โค้งมังกร", note: "แม่น้ำเลี้ยวก่อนทอดยาว เหมือนมังกรว่ายข้ามชั้นกระดาษ" },
  { x: 900, y: 260, name: "ท่าเรือ", note: "จุดที่คนข้ามฝั่งและส่งของขึ้นเรือในยามเย็น" },
  { x: 1090, y: 255, name: "ปากน้ำ", note: "สายน้ำรวมกับทะเล แสงสุดท้ายจึงเปิดกว้าง" },
];
const stopHtml = `<div class="pc-stops" id="pcStops">${stops.map((o, i) => `<button type="button" class="pc-stop" style="left:${o.x}px;top:${o.y}px" aria-label="จุดที่ ${i + 1} ${o.name}"><b>0${i + 1}</b></button>`).join("")}</div>`;

export default {
  id, name: "Paper Cut Lightbox", category: "culture", register: "storytelling", transition: "rise",
  fonts: "https://fonts.googleapis.com/css2?family=Spectral+SC:wght@400;600;800&family=Trirong:wght@300;400;500;600;700&display=swap",
  icons: [["circle", "fill"]],
  routing: {
    useWhen: "เล่าเรื่องชุมชน งานฝีมือ เทศกาลกลางคืน และนิทรรศการที่ต้องการบรรยากาศอบอุ่นและชั้นความลึก",
    fonts: "Spectral SC EN · Trirong TH",
    grammar: "เจ็ดชั้นกระดาษเต็มจอเจาะช่องเปิดไล่แสงจากด้านหลัง ทุกชั้นมีสี ขอบสว่าง เงา และลายตัด ช่องเปิดเปลี่ยนรูปทุกหน้า แสงจากโคมเปลี่ยนสีทั้งเจ็ดชั้น และภาพหลักเป็นบ้าน ภูเขา ต้นไม้ หรือแม่น้ำกระดาษ",
    avoid: "ตารางข้อมูลหนา งานขายราคา และภาพถ่ายสินค้าพื้นขาว",
  },
  css: shellCss(id, { a1: GOLD, a2: SAND, a3: RED, bg0: G, bg1: TEAL, ink: INK, muted: "#d5c7ad", line: "rgba(247,217,168,.34)", soft: "#183f52" },
    { display: '"Trirong","Noto Serif Thai",serif', stage: 660, sans: '"Trirong","Noto Serif Thai",serif' }) + String.raw`
${S} .slide{background:${G};color:${INK};overflow:hidden}
${S} .pc-stage{position:absolute;left:0;top:0;width:1280px;height:720px;z-index:0;overflow:hidden;background:${G}}
${S} .pc-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} .content{color:${INK};pointer-events:none}
${S} :is(button,.pc-rail){pointer-events:auto}
${S} :is(h1,h2,h3){font-family:"Trirong","Noto Serif Thai",serif;font-weight:600;color:${INK};letter-spacing:-.015em}
${S} h1{font-family:"Trirong","Noto Serif Thai",serif;font-size:96px;line-height:1.34}
${S} h2{font-size:52px;line-height:1.34}
${S} .content p{font:500 19px/1.6 "Trirong","Noto Serif Thai",serif;color:${INK}}
html${S}${S} h1{font-size:96px!important;line-height:1.34!important}
html${S}${S} h2{font-size:52px!important;line-height:1.34!important}
@keyframes pcRise{from{opacity:0;transform:translateY(30px) rotateX(7deg);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:pcRise;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.82,.22,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:pcRise;animation-duration:.82s;animation-timing-function:cubic-bezier(.2,.82,.22,1);animation-fill-mode:both}
${S} .pc-copy{left:56px;top:104px;width:520px}
${S} .pc-copy p{margin-top:12px;max-width:470px}
${S} .pc-kicker{display:block;margin-bottom:24px;font:600 15px/1.4 "Spectral SC",serif;letter-spacing:.16em;color:${SAND}}
${S} .pc1 .pc-copy{top:112px;width:530px}
${S} .pc1 .pc-copy p{width:440px;margin-top:18px}
${S} .pc2 .pc-copy{top:88px;width:520px}
${S} .pc2 .pc-copy p{width:420px}
${S} .pc3 .pc-copy{left:auto;right:56px;top:88px;width:500px;text-align:right}
${S} .pc3 .pc-copy p{margin-left:auto;width:430px}
${S} .pc-lamp-box{left:auto;right:56px;top:350px;width:480px;padding:18px 0 0;border-top:2px solid rgba(247,217,168,.72)}
${S} .pc-lamp-title{display:block;font:600 17px/1.45 "Trirong",serif;color:${SAND}}
${S} .pc-rail{position:relative;height:60px;width:440px;margin:8px 0 2px;touch-action:none}
${S} .pc-rail::before{content:"";position:absolute;left:0;right:0;top:29px;height:4px;border-radius:2px;background:linear-gradient(90deg,#fff0bd,${GOLD},#d26b4e,#50758c);box-shadow:0 2px 0 rgba(3,12,20,.55)}
${S} .pc-knob{position:absolute;left:var(--p,50%);top:5px;width:50px;height:50px;margin-left:-25px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff6e5 0 15%,${SAND} 17% 43%,${GOLD} 45% 76%,#9b5a32 79% 100%);border:2px solid ${G};box-shadow:0 8px 16px rgba(3,12,20,.48),0 0 0 6px rgba(242,166,90,.2);cursor:grab}
${S} .pc-knob::after{content:"";position:absolute;inset:13px;border:2px solid rgba(15,42,61,.28);border-radius:50%}
${S} .pc-knob:active{cursor:grabbing}
${S} .pc-knob:focus-visible{outline:3px solid ${INK};outline-offset:5px}
${S} .pc-time{display:block;margin-top:7px;font:800 58px/1.2 "Spectral SC",serif;color:${GOLD};white-space:nowrap}
${S} .pc-day{display:block;margin-top:16px;font:600 21px/1.4 "Trirong",serif;color:${INK}}
${S} .pc-day-note{display:block;margin-top:4px;font:500 18px/1.45 "Trirong",serif;color:${INK}}
${S} .pc4 .pc-copy{top:118px;width:500px}
${S} .pc-names{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .pc-name{position:absolute;width:80px;height:42px;display:grid;place-items:center;transform:translate(-50%,-50%) rotate(-2deg);font:600 16px/1.2 "Trirong",serif;color:${G};white-space:nowrap;border-radius:58% 42% 55% 45%;background:linear-gradient(145deg,${SAND},#e7b16b);box-shadow:inset 0 -3px 0 rgba(115,64,38,.22),0 2px 5px rgba(3,12,20,.26)}
${S} .pc-name:nth-child(3n+1){transform:translate(-50%,-50%) rotate(2deg)}
${S} .pc-name:nth-child(3n+2){transform:translate(-50%,-50%) rotate(-4deg)}
${S} .pc5 .pc-copy{top:88px;width:430px}
${S} .pc5 .pc-side{left:56px;top:390px;width:420px}
${S} .pc-stop-no{display:block;font:600 17px/1.4 "Trirong",serif;color:${SAND}}
${S} .pc-stop-name{display:block;margin-top:12px;font:600 31px/1.35 "Trirong",serif;color:${INK}}
${S} .pc-stop-note{display:block;margin-top:5px;font:500 18px/1.5 "Trirong",serif;color:${INK}}
${S} .pc-stops{left:0;top:0;width:1280px;height:660px}
${S} .pc-stop{position:absolute;width:54px;height:54px;transform:translate(-50%,-50%);border-radius:50%;border:3px solid ${G};background:${SAND};color:${G};font:800 17px/1 "Spectral SC",serif;cursor:pointer;box-shadow:0 7px 13px rgba(3,12,20,.42),0 0 0 5px rgba(247,217,168,.15)}
${S} .pc-stop[aria-pressed=true]{background:${G};border-color:${SAND};color:${INK};box-shadow:0 0 0 7px rgba(242,166,90,.32),0 8px 16px rgba(3,12,20,.44)}
${S} .pc-stop:focus-visible{outline:3px solid ${INK};outline-offset:5px}
${S} .pc6 .pc-copy{left:auto;right:56px;top:102px;width:420px;text-align:right}
${S} .pc6 .pc-copy p{margin-left:auto;width:390px}
${S} .pc7 .pc-copy{left:56px;top:118px;width:360px}
${S} .pc7 .pc-copy p{width:340px}
${S} .pc8 .pc-copy{left:56px;top:118px;width:420px}
${S} .pc8 .pc-copy p{width:350px}
html${S}${S} .header{left:56px;top:26px;padding:0}
${S} .header .brand{gap:11px;align-items:center}
${S} .header .mark{width:32px;height:32px;color:${GOLD}}
${S} .brand-text strong{font:600 16px/1.35 "Trirong",serif;letter-spacing:.02em;color:${INK}}
${S} .brand-text span{font:500 15px/1.35 "Trirong",serif;color:#ffffff}
html${S}${S} .footer{left:0;right:0;bottom:0;width:auto;height:60px;padding:0 36px;justify-content:space-between;background:linear-gradient(90deg,#0b2030,#153f52);border-top:2px solid rgba(242,166,90,.72);color:${SAND};pointer-events:none}
${S} .footer span{font:500 15px/1.35 "Trirong",serif;color:${SAND}}
@media(max-width:720px){
  ${S} .pc-stage{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;max-width:100%;order:0}
  ${S} .pc-scene{width:100%;height:100%}
  ${S} .slide{padding-top:0!important}
  html${S}${S} .header{position:relative;inset:auto;padding:12px 22px 8px;align-items:flex-start}
  ${S} .header .mark{width:30px;height:30px}
  ${S} .brand-text strong{font-size:15px}
  ${S} .brand-text span{font-size:15px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 12px}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;padding:10px 22px!important;text-align:left!important}
  html${S}${S} h1{font-size:50px!important;line-height:1.34!important}
  html${S}${S} h2{font-size:36px!important;line-height:1.34!important}
  ${S} .pc-copy,.pc-copy p,.pc3 .pc-copy p,.pc6 .pc-copy p,.pc7 .pc-copy p,.pc8 .pc-copy p{width:auto!important;max-width:none;margin-left:0}
  ${S} .pc-lamp-box{width:auto!important;margin:8px 0;padding:16px 22px 0!important}
  ${S} .pc-rail{width:auto!important;margin-right:12px}
  ${S} .pc-knob{width:48px;height:48px;margin-left:-24px;top:6px}
  ${S} .pc-time{font-size:50px}
  ${S} .pc-names{display:flex!important;flex-wrap:wrap;gap:8px;height:auto!important;padding:10px 22px!important}
  ${S} .pc-name{position:relative!important;left:auto!important;top:auto!important;transform:none!important;width:auto!important;height:auto;padding:6px 12px;border-radius:999px}
  ${S} .pc-stops{display:flex!important;flex-wrap:wrap;gap:10px;height:auto!important;padding:10px 22px 24px!important}
  ${S} .pc-stop{position:relative!important;left:auto!important;top:auto!important;transform:none!important;width:48px;height:48px}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;gap:10px;background:${G}}
  ${S} .footer span{font-size:15px}
}
`,
  slides: [
    s(1, "บ้านหลังเดียวในป่า", `<div class="pc-copy"><span class="pc-kicker" data-animate>เจ็ดชั้นกระดาษ · ป่ากลางคืน</span><h1 data-words>แสงเดียว<br>ในป่า</h1><p data-animate>เจ็ดแผ่นกระดาษซ้อนเป็นป่า ตรงกลางมีบ้านหลังเดียวที่ยังเปิดไฟรอคนกลับ</p></div>`),
    s(2, "ภูเขาห้าทศวรรษ", `<div class="pc-copy"><h2 data-words>ห้าทศวรรษ<br>ห้าชั้นภูเขา</h2><p data-animate>จากตู้โคมรุ่นแรกถึงแบบพับเจ็ดชั้น แต่ละรุ่นเพิ่มยอดเขาและทางสว่างให้ช่างรุ่นถัดไป</p></div>`),
    s(3, "โคมเดียวเปลี่ยนทั้งวัน", `<div class="pc-copy"><h2 data-words>โคมเดียว<br>เปลี่ยนทั้งวัน</h2><p data-animate>เมื่อแสงขยับจากริมซ้ายไปขวา กระดาษทุกชั้นเปลี่ยนสี พร้อมเงาที่ทอดเป็นจังหวะของวัน</p></div>
      <div class="pc-lamp-box" data-animate><span class="pc-lamp-title">โคมเดินจากรุ่งสางถึงค่ำ</span><div class="pc-rail"><div class="pc-knob" id="pcLamp"></div></div><b class="pc-time" id="pcTime">13:30</b><span class="pc-day" id="pcDay">กลางวัน · แสงตรง</span><span class="pc-day-note" id="pcDayNote">ช่องเปิดสว่างชัดที่สุด</span></div>`),
    s(4, "ต้นไม้สิบสองชื่อ", `<div class="pc-copy"><h2 data-words>ต้นไม้หนึ่งต้น<br>กับสิบสองชื่อ</h2><p data-animate>เจาะชื่อคนในชุมชนลงบนเนินกระดาษ แต่ละช่องคือคนที่ช่วยกันปลูกป่าริมคลอง</p></div>${namesHtml}`),
    s(5, "แม่น้ำรูปมังกร", `<div class="pc-copy"><h2 data-words>แม่น้ำรูปมังกร<br>ทะลุทั้งเจ็ดชั้น</h2><p data-animate>สายน้ำกระดาษเลื้อยผ่านทุกชั้นจากช่องเขา ก่อนเปิดออกสู่ทะเลเมื่อถึงปากน้ำ</p></div>${stopHtml}
      <div class="pc-side" aria-live="polite"><span class="pc-stop-no" id="pcStopNo">จุดที่ 01</span><b class="pc-stop-name" id="pcStopName">ต้นน้ำ</b><span class="pc-stop-note" id="pcStopNote">สายน้ำเริ่มจากช่องเขาแคบ ๆ ก่อนไหลลงสู่หมู่บ้าน</span></div>`),
    s(6, "โคมกระดาษหกด้าน", `<div class="pc-copy"><h2 data-words>โคมหกด้าน<br>คลี่เป็นเรื่องเดียว</h2><p data-animate>หนึ่งด้านหนึ่งเรื่อง หมุนรวมกันแล้วจึงเป็นโคมเดียวที่ส่องทางกลับบ้าน</p></div>`),
    s(7, "แผ่นบวกและแผ่นลบ", `<div class="pc-copy"><h2 data-words>แผ่นบวก<br>และแผ่นลบ</h2><p data-animate>แบบรวมส่งต่อเป็นแผ่นเจาะ แล้วจึงประกอบเป็นชั้นภาพ ช่องทุกช่องจึงต้องตรงกัน</p></div>`),
    s(8, "เหลือเพียงแสงเดียว", `<div class="pc-copy"><h2 data-words>ทุกชั้นยังอยู่<br>เหลือเพียงแสงเดียว</h2><p data-animate>เมื่อปิดเสียงในห้อง สิ่งที่คนเห็นคือแสงอุ่นที่ผ่านช่องกลางมาถึงหน้าเรา</p></div>`),
  ].join("").replace(/>\s+</g, "><").trim(),

  script: liveJs + String.raw`{
  var state={lamp:50,stop:0};
  var C={g:'#0f2a3d',deep:'#081c2a',teal:'#1d4e63',gold:'#f2a65a',sand:'#f7d9a8',red:'#f25f5c',ink:'#fff6e5'};
  var PAL=[
    ['#fff1bf','#f8d490','#efb26c','#cf8657','#946a57','#526970','#1a4253'],
    ['#fffae0','#f1dfb2','#d6c093','#a5afa0','#738f91','#3e6874','#18485a'],
    ['#ffd49e','#f4ad66','#df8154','#b65d4c','#835252','#4a5260','#172e45'],
    ['#7192a6','#557a91','#3d657e','#2b526b','#1d4058','#143349','#0b2437']
  ];
  var DAY_PAL=[[0,['#81758d','#cf9199','#e8a284','#c27e78','#935d6c','#614d66','#283854']],[18,['#8cbfca','#f8d9a8','#f1c684','#d4a46f','#a67868','#665c70','#2d4863']],[46,['#67b8db','#fff0b4','#f4dc96','#d4b77b','#a68b71','#69697a','#2c506d']],[70,['#735c78','#ea9067','#d67553','#aa544f','#764656','#483b55','#1d3450']],[100,['#254563','#224d73','#194164','#143755','#102e49','#0c253c','#081d31']]];
  var SKY_RAMP=[[0,['#71819d','#d38aa0','#ecaa86','#4e6678']],[18,['#84aec3','#f2cdb1','#e7ac7e','#637f82']],[46,['#61b8db','#fff0b4','#f8e09f','#7b938e']],[70,['#715a76','#e98d64','#cb6952','#6f5a69']],[100,['#0c2847','#224b70','#193c5e','#102d47']]];
  var LAND_PAL=[[0,['#a28a96','#806f87','#605875']],[18,['#88b4a3','#659590','#466f7b']],[46,['#84c69e','#5ca598','#307c82']],[70,['#b97d6b','#8f5e66','#5c4b66']],[100,['#315c70','#24465f','#17344f']]];
  var STOPS=[ [560,330], [720,250], [900,260], [1090,255] ];
  var NAMES=[[680,130],[780,130],[880,130],[980,130],[680,215],[780,215],[880,215],[980,215],[680,300],[780,300],[880,300],[980,300]];
  function clamp(v,a,b){a=a==null?0:a;b=b==null?1:b;return Math.max(a,Math.min(b,v))}
  function hex(h){if(h.charAt(0)==='#'){var n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255]}var m=h.match(/[\d.]+/g)||['0','0','0'];return [+m[0],+m[1],+m[2]]}
  function mix(a,b,k){var x=hex(a),y=hex(b);k=clamp(k);return 'rgb('+Math.round(x[0]+(y[0]-x[0])*k)+','+Math.round(x[1]+(y[1]-x[1])*k)+','+Math.round(x[2]+(y[2]-x[2])*k)+')'}
  function rng(seed){var n=seed|0||1;return function(){n=(n*16807)%2147483647;return (n-1)/2147483646}}
  function ramp(keys,x){x=clamp(x,0,100);var i=0;while(i<keys.length-2&&x>keys[i+1][0])i++;var a=keys[i],b=keys[i+1],u=clamp((x-a[0])/(b[0]-a[0]));return a[1].map(function(v,j){return mix(v,b[1][j],u)})}
  function palette(k){return ramp(DAY_PAL,clamp(k,0,1)*100)}
  function traceClosed(c,pts){var n=pts.length;if(!n)return;var a=pts[n-1],b=pts[0];c.moveTo((a[0]+b[0])*.5,(a[1]+b[1])*.5);for(var i=0;i<n;i++){a=pts[i];b=pts[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])*.5,(a[1]+b[1])*.5)}c.closePath()}
  function shapePoints(kind,cx,cy,rx,ry,seed,t){var pts=[],r=rng(seed*97+19),n=44;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,co=Math.cos(a),si=Math.sin(a),w=1+.035*Math.sin(a*3+seed)+.018*Math.sin(a*7+t*.18+seed),x=cx+co*rx*w,y=cy+si*ry*w;
    if(kind==='leaf'){y=cy+si*ry*w*(.42+.58*Math.abs(si));x=cx+co*rx*(1+.05*Math.abs(si))}
    if(kind==='hex'){var q=Math.round((a/(Math.PI/3))*1e4)/1e4,perp=(Math.PI/3)-Math.abs(a%(Math.PI/3)-Math.PI/6);var rad=Math.min(rx,ry)/Math.cos(perp);x=cx+Math.cos(a)*rad*1.08;y=cy+Math.sin(a)*rad*.88}
    if(kind==='valley'){y+=(si<0?-1:1)*Math.abs(si)*ry*.09*Math.sin(co*9+seed)}
    if(kind==='window'){var sq=Math.pow(Math.abs(co),3);x=cx+Math.sign(co)*Math.pow(Math.abs(co),.68)*rx;y=cy+Math.sign(si)*Math.pow(Math.abs(si),.72)*ry}
    if(kind==='river'){y+=Math.sin(i*.25+t*.25+seed)*16*Math.sin(i/n*Math.PI)}
    pts.push([x,y])}return pts}
  function pathSheet(c,pts){c.beginPath();c.rect(-80,-80,1440,880);traceClosed(c,pts)}
  function leafShape(c,x,y,s,a){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.62,s,0);c.quadraticCurveTo(0,s*.62,-s,0);c.closePath();c.restore()}
  function inSafe(x,y,safes){for(var i=0;i<safes.length;i++){var q=safes[i];if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true}return false}
  function cutEdge(c,pts,alpha){c.save();c.strokeStyle='rgba(4,12,19,.55)';c.lineWidth=11;c.translate(0,7);c.beginPath();traceClosed(c,pts);c.stroke();c.restore();c.strokeStyle='rgba(255,232,187,'+alpha+')';c.lineWidth=2.2;c.beginPath();traceClosed(c,pts);c.stroke()}
  function decorate(c,pts,col,l,n,safes,kind,t){c.save();pathSheet(c,pts);c.clip('evenodd');var r=rng(701+n*131+l*59),dark=mix(col,'#061724',.44),hi=mix(col,'#fff0c5',.5);for(var i=0;i<24;i++){var x=-30+r()*1340,y=-20+r()*760,len=6+r()*21,a=(r()-.5)*.7;if(inSafe(x,y,safes))continue;c.strokeStyle='rgba(255,239,202,'+(.035+r()*.035)+')';c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.5,y+Math.sin(a)*3,x+len,y+Math.sin(a)*len*.16);c.stroke();if(i%5===0){c.fillStyle='rgba(4,14,22,'+(.055+r()*.05)+')';c.beginPath();c.ellipse(x+10,y+8,2+r()*4,1+r()*2,a,0,7);c.fill()}}for(var i=0;i<7;i++){var x=70+r()*1120,y=45+r()*600;if(inSafe(x,y,safes))continue;c.strokeStyle=dark;c.globalAlpha=.15;c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+28,y-6,x+59,y+3);c.stroke();c.globalAlpha=1}var gl=c.createLinearGradient(0,0,1200,0);gl.addColorStop(0,'rgba(255,238,190,.13)');gl.addColorStop(.5,'rgba(255,238,190,0)');gl.addColorStop(1,'rgba(4,14,22,.12)');c.fillStyle=gl;c.fillRect(-40,-30,1360,780);c.restore()}
  function sheet(c,pts,col,l,n,safes,kind,t){c.save();c.strokeStyle='rgba(3,10,17,.44)';c.lineWidth=12+l;c.translate(0,8+l*1.4);c.beginPath();traceClosed(c,pts);c.stroke();c.restore();
    pathSheet(c,pts);var g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,mix(col,'#fff2ca',.06));g.addColorStop(.56,col);g.addColorStop(1,mix(col,'#05141f',.16));c.fillStyle=g;c.fill('evenodd');decorate(c,pts,col,l,n,safes,kind,t);cutEdge(c,pts,.5+.06*Math.sin(t*1.8+l*.5));c.save();pathSheet(c,pts);c.clip('evenodd');c.strokeStyle='rgba(3,12,20,.22)';c.lineWidth=1;c.beginPath();c.moveTo(-50,1);c.bezierCurveTo(350,15,720,-11,1330,3);c.stroke();c.restore()}
  function tunnel(c,n,pal,t,pointer,safes,config){var cfg=config||{kind:'arch',x:800,y:330,rx:390,ry:250},px=(pointer.on?pointer.x/1280-.5:0),py=(pointer.on?pointer.y/720-.5:0);
    for(var l=0;l<7;l++){var sc=.70+l*.047,dx=(l-3)*px*7,dy=(l-3)*py*4;var pts=shapePoints(cfg.kind,cfg.x+dx,cfg.y+dy,cfg.rx*sc,cfg.ry*sc,n*17+l*9,t,l);sheet(c,pts,pal[l],l,n,safes,cfg.kind,t)}}
  function radial(c,x,y,r,inner,mid,alpha){if(!(r>0))return;var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(.3,mid);g.addColorStop(.7,mid);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.globalAlpha=alpha;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.restore()}
  function base(c,pal,n,t){var g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,mix(pal[0],'#0a1b29',.28));g.addColorStop(.55,mix(pal[3],'#0b2232',.2));g.addColorStop(1,'#071826');c.fillStyle=g;c.fillRect(0,0,1280,720);var vg=c.createRadialGradient(640,300,120,640,300,760);vg.addColorStop(0,'rgba(255,233,177,.1)');vg.addColorStop(1,'rgba(3,11,18,.24)');c.fillStyle=vg;c.fillRect(0,0,1280,720)}
  function forestScene(c,t){var g=c.createLinearGradient(0,60,0,620);g.addColorStop(0,'#6d94a1');g.addColorStop(.42,'#f4bd93');g.addColorStop(.72,'#ffd89d');g.addColorStop(1,'#294a54');c.fillStyle=g;c.fillRect(0,0,1280,720);radial(c,925,170,330,'rgba(255,247,190,.96)','rgba(247,177,102,.3)',.94);c.fillStyle='rgba(255,244,197,.84)';c.beginPath();c.arc(925,156-8*Math.sin(t*.25),34,0,7);c.fill();for(var l=0;l<4;l++){var rr=rng(430+l*97),col=mix(C.teal,'#102d3b',.1+l*.17),light=mix(C.sand,C.gold,.25+l*.08),count=13-l;for(var i=0;i<count;i++){var x=80+(i/(count-1))*1120+(rr()-.5)*44,top=215+l*22+rr()*145,bottom=620+l*8,w=18-l*2+rr()*8;c.fillStyle=col;c.beginPath();c.moveTo(x-w,bottom);c.bezierCurveTo(x-w*.55,bottom-160,x-w*.34,top+75,x-w*.2,top);c.quadraticCurveTo(x-2,top-12,x+w*.28,top+3);c.bezierCurveTo(x+w*.42,top+120,x+w*.62,bottom-120,x+w,bottom);c.closePath();c.fill();c.fillStyle=light;c.globalAlpha=.18+.08*l;c.beginPath();c.moveTo(x-w*.72,bottom);c.bezierCurveTo(x-w*.36,bottom-160,x-w*.18,top+72,x-w*.08,top+4);c.lineTo(x+w*.02,top+3);c.bezierCurveTo(x-w*.02,top+170,x-w*.22,bottom-120,x-w*.34,bottom);c.closePath();c.fill();c.globalAlpha=1;for(var b=0;b<3;b++){var by=top+48+b*45,dir=(b%2?1:-1),ey=by-62-rr()*35,ex=x+dir*(48+rr()*54);c.strokeStyle=col;c.lineCap='round';c.lineWidth=Math.max(3,w*(.24-b*.04));c.beginPath();c.moveTo(x,by);c.quadraticCurveTo(x+dir*20,by-35,ex,ey);c.stroke();for(var q=0;q<4;q++){leafShape(c,ex+(q-1.5)*10,ey+(q%2)*7,11+l*1.2,(q%2?1:-1)*(.45+q*.08));c.fillStyle=mix(col,'#f2c07c',.12+q*.03);c.fill();}}} }var gr=c.createLinearGradient(0,430,0,660);gr.addColorStop(0,'rgba(70,91,84,.2)');gr.addColorStop(1,'#102f3b');c.fillStyle=gr;c.fillRect(0,470,1280,250);c.fillStyle=mix(C.sand,'#d97d55',.28);c.beginPath();c.moveTo(710,640);c.quadraticCurveTo(890,540,846,490);c.quadraticCurveTo(830,456,882,447);c.lineTo(939,443);c.quadraticCurveTo(895,479,922,520);c.quadraticCurveTo(970,580,1135,640);c.closePath();c.fill();c.strokeStyle='rgba(255,237,193,.56)';c.lineWidth=2;c.stroke();house(c,900,356,188,t);deer(c,724,493,74,t);for(var i=0;i<18;i++){var rr=rng(790+i),x=120+i*63+rr()*20,y=470+rr()*88;c.fillStyle=mix(C.teal,'#0a2635',.26+rr()*.18);c.beginPath();c.moveTo(x-18,y+76);c.quadraticCurveTo(x-12,y+24,x-4,y+8);c.lineTo(x+4,y+8);c.quadraticCurveTo(x+12,y+24,x+18,y+76);c.closePath();c.fill();for(var q=0;q<5;q++){leafShape(c,x+(q%2?9:-9),y+q*13,12,q%2?1:-1);c.fillStyle=mix(C.teal,'#0b2634',.18+q*.04);c.fill();}}}
  function deer(c,x,y,s,t){c.save();c.translate(x+Math.sin(t*.35)*2,y);c.fillStyle='rgba(4,14,22,.38)';c.beginPath();c.ellipse(0,40,s*.72,15,0,0,7);c.fill();c.fillStyle='#8c5a44';c.beginPath();c.moveTo(-s*.62,4);c.quadraticCurveTo(-s*.5,-25,-s*.08,-27);c.quadraticCurveTo(s*.38,-25,s*.58,-3);c.lineTo(s*.38,19);c.quadraticCurveTo(0,31,-s*.42,18);c.closePath();c.fill();c.beginPath();c.moveTo(s*.28,6);c.quadraticCurveTo(s*.51,-28,s*.57,-64);c.lineTo(s*.71,-61);c.quadraticCurveTo(s*.73,-22,s*.5,13);c.closePath();c.fill();c.beginPath();c.ellipse(s*.68,-72,s*.17,s*.12,-.18,0,7);c.fill();c.beginPath();c.moveTo(s*.78,-75);c.lineTo(s*.98,-71);c.lineTo(s*.82,-65);c.closePath();c.fill();c.fillStyle='#6c4437';for(var i=0;i<4;i++){var lx=(-.36+i*.25)*s;c.fillRect(lx,12,s*.075,45+s*.12*(i%2));c.fillRect(lx-s*.025,54+s*.12*(i%2),s*.125,7)}c.strokeStyle='#f3d39b';c.lineWidth=Math.max(2,s*.045);c.lineCap='round';for(var q=0;q<2;q++){c.beginPath();c.moveTo(s*.6,-83);c.quadraticCurveTo(s*(.45+q*.23),-105,s*(.48+q*.29),-124);c.moveTo(s*(.56+q*.06),-103);c.lineTo(s*(.42+q*.17),-110);c.stroke()}c.fillStyle=C.ink;c.beginPath();c.arc(s*.73,-75,Math.max(1.4,s*.025),0,7);c.fill();c.restore()}

  function skyPair(v){return ramp(SKY_RAMP,clamp(v,0,100))}
  function dayScene(c,v,t){
    var sky=skyPair(v),night=v>=82,bright=1-clamp((v-45)/25,0,1),g=c.createLinearGradient(0,20,0,650);
    g.addColorStop(0,sky[0]);g.addColorStop(.42,sky[1]);g.addColorStop(.76,sky[2]);g.addColorStop(1,sky[3]);c.fillStyle=g;c.fillRect(0,0,1280,720);
    var sx=165+v*5.1,sy=330-122*Math.sin(Math.PI*clamp(v/82,0,1)),mx=205+(v-82)*18,my=205-15*Math.sin((v-82)/18*Math.PI),cx=night?mx:sx,cy=night?my:sy;
    radial(c,cx,cy,night?210:285,night?'rgba(226,241,255,.95)':'rgba(255,251,203,.98)',night?'rgba(97,148,201,.3)':'rgba(255,183,101,.34)',.96);
    if(night){
      c.fillStyle='#fff5d4';c.beginPath();c.arc(mx,my,33,0,7);c.fill();c.fillStyle=sky[0];c.beginPath();c.arc(mx+13,my-7,30,0,7);c.fill();
      var rs=rng(880);for(var i=0;i<42;i++){var x=145+rs()*485,y=96+rs()*205,rr=1.3+rs()*1.8;c.fillStyle='rgba(255,246,210,'+(.45+.35*Math.sin(t*1.4+i))+')';c.beginPath();c.arc(x,y,rr,0,7);c.fill()}
    }else{
      c.fillStyle=v<22?'#fff0d0':'#fff9c6';c.beginPath();c.arc(sx,sy,v<22?30:39,0,7);c.fill();
      for(var q=0;q<3;q++){c.strokeStyle='rgba(255,245,199,'+(.27-q*.06)+')';c.lineWidth=3;c.beginPath();c.arc(sx,sy,48+q*10+3*Math.sin(t*.7+q),0,7);c.stroke()}
    }
    for(var i=0;i<9;i++){var rr=rng(910+i*17),x=105+rr()*530,y=105+rr()*120;for(var q=0;q<5;q++){c.fillStyle=night?'rgba(58,90,119,.22)':'rgba(255,245,221,'+(.18+.13*bright)+')';c.beginPath();c.ellipse(x+(q-2)*17,y+Math.sin(q*1.6+i)*5,27-q*2,10-q%3,0,0,7);c.fill()}}
    if(!night){for(var i=0;i<11;i++){var rr=rng(708+i),bx=180+i*34+rr()*8,by=126+rr()*88,flip=i%2?1:-1;c.fillStyle=v>68?'rgba(48,48,67,.66)':'rgba(24,50,65,.68)';c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+flip*14,by-12,bx+flip*28,by-2);c.quadraticCurveTo(bx+flip*13,by-5,bx,by);c.closePath();c.fill()}}
    var land=ramp(LAND_PAL,clamp(v,0,100));
    function ridge(l,x){return 337+l*42-Math.sin((x+30)*.011+l*.72)*24-Math.cos(x*.0205+l*.63)*10}
    for(var l=0;l<3;l++){
      var pts=[];for(var x=-20;x<=760;x+=24)pts.push([x,ridge(l,x)+Math.sin(t*.16+l)*2]);
      var hg=c.createLinearGradient(0,300+l*42,0,650);hg.addColorStop(0,mix(land[l],night?'#8fb7c7':'#fff1c8',night?.13:.25));hg.addColorStop(.52,land[l]);hg.addColorStop(1,mix(land[l],night?'#0e2a43':'#173e4d',night?.18:.12));
      c.beginPath();c.moveTo(pts[0][0],650);c.lineTo(pts[0][0],pts[0][1]);for(var q=1;q<pts.length-1;q++){var a=pts[q],b=pts[q+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])*.5,(a[1]+b[1])*.5)}c.lineTo(760,650);c.closePath();c.fillStyle=hg;c.fill();
      c.save();c.translate(0,8+l*2);c.strokeStyle='rgba(3,12,20,.28)';c.lineWidth=8;c.stroke();c.restore();c.strokeStyle='rgba(255,241,202,'+(.7-l*.06)+')';c.lineWidth=2;c.stroke();
      var tc=mix(land[l],night?'#9bc5d5':'#ffe2a0',night?.22:.31);
      for(var q=0;q<9;q++){var tx=58+q*70+(l%2)*13;if(Math.abs(tx-320)<26)continue;var ty=ridge(l,tx)+4,th=33+q%3*8+(l%2)*5;c.strokeStyle=tc;c.lineWidth=6+l;c.lineCap='round';c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx-4,ty-th*.55,tx+2,ty-th);c.stroke();for(var z=0;z<6;z++){leafShape(c,tx+(z%2?7:-7),ty-th+7+z*6,10+(z%2)*2,(z%2?.8:-.8));c.fillStyle=mix(tc,l===0?'#fff4d0':'#cde5d8',.18);c.fill();c.strokeStyle='rgba(255,248,219,.46)';c.lineWidth=1;c.stroke()}}
      for(var q=0;q<4;q++){var hx=95+q*155+(l%2)*24;if(Math.abs(hx-320)<34)hx=360;var hy=ridge(l,hx)+4,w=34+l*5,base=hy-16,hh=w*.5;radial(c,hx,base-22,w*1.6,'rgba(255,246,196,.48)','rgba(242,166,90,.12)',night?.8:.55);house(c,hx,base,w,t);c.save();c.strokeStyle='rgba(255,244,210,.7)';c.lineWidth=2;c.beginPath();c.moveTo(hx-w*.55,base-hh*.07);c.lineTo(hx-w*.1,base-hh*.45);c.lineTo(hx+w*.08,base-hh*.45);c.lineTo(hx+w*.53,base-hh*.05);c.stroke();c.restore()}
    }
    if(night){
      var lx=320,ly=ridge(2,lx)-1;radial(c,lx,ly-70,130,'rgba(255,243,181,.96)','rgba(242,166,90,.32)',.92);
      c.strokeStyle='#0c2638';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(lx,ly+16);c.lineTo(lx,ly-58);c.stroke();
      c.fillStyle='#f8d594';c.beginPath();c.moveTo(lx-18,ly-97);c.quadraticCurveTo(lx,ly-108,lx+18,ly-97);c.lineTo(lx+15,ly-59);c.quadraticCurveTo(lx,ly-50,lx-15,ly-59);c.closePath();c.fill();c.strokeStyle='#fff5d5';c.lineWidth=2;c.stroke();
      c.fillStyle='#f2a65a';c.fillRect(lx-21,ly-103,42,7);c.fillRect(lx-18,ly-59,36,6);
      for(var i=0;i<8;i++){var a=i*Math.PI/4;c.strokeStyle='rgba(255,239,174,.42)';c.lineWidth=2;c.beginPath();c.moveTo(lx+Math.cos(a)*28,ly-78+Math.sin(a)*20);c.lineTo(lx+Math.cos(a)*(40+2*Math.sin(t+i)),ly-78+Math.sin(a)*(30+2*Math.sin(t+i)));c.stroke()}
    }
  }
  function tinyScene(c,t){var g=c.createLinearGradient(0,70,0,610);g.addColorStop(0,'#6f98a8');g.addColorStop(.5,'#ffd5ad');g.addColorStop(.75,'#ffe3a3');g.addColorStop(1,'#264955');c.fillStyle=g;c.fillRect(0,0,1280,720);radial(c,840,175,270,'rgba(255,249,201,.95)','rgba(247,173,104,.28)',.94);c.fillStyle='#fff4c8';c.beginPath();c.arc(840,151-5*Math.sin(t*.3),27,0,7);c.fill();for(var l=0;l<3;l++){var y=396+l*47,rr=rng(675+l*31),col=mix(PAL[2][l+2],'#153844',.08+l*.12);c.beginPath();c.moveTo(510,590);for(var x=510;x<=1170;x+=28){c.lineTo(x,y-Math.sin(x*.017+l)*31+Math.cos(x*.025+l*.6)*17+rr()*5)}c.lineTo(1170,590);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(255,239,195,.62)';c.lineWidth=2;c.stroke();for(var q=0;q<7;q++){var tx=570+q*78+(l%2)*16,th=26+q%3*7;c.strokeStyle=mix(col,'#0b2633',.34);c.lineWidth=4;c.beginPath();c.moveTo(tx,y+51);c.lineTo(tx,y+51-th);c.stroke();for(var b=0;b<5;b++){leafShape(c,tx+(b%2?6:-6),y+48-th+b*6,7,b%2?.8:-.8);c.fillStyle=mix(col,'#f5c67e',.12);c.fill()}}}house(c,840,435,52,t);for(var i=0;i<8;i++){var rr=rng(838+i),x=640+i*49+rr()*6,y=170+rr()*90;c.fillStyle='rgba(32,64,75,.7)';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y-8,x+18,y-2);c.quadraticCurveTo(x+8,y-3,x,y);c.closePath();c.fill()}c.fillStyle=mix(C.sand,'#d47e54',.24);c.beginPath();c.moveTo(820,590);c.quadraticCurveTo(867,505,849,469);c.lineTo(887,459);c.quadraticCurveTo(882,510,936,590);c.closePath();c.fill()}
  function farTrees(c,pal,n,t){var r=rng(230+n*11);for(var i=0;i<24;i++){var x=-20+i*58+r()*18,h=74+r()*160,w=7+r()*14,y=350+r()*150,base=mix(pal[2+i%3],'#061a27',.48);c.fillStyle=base;c.beginPath();c.moveTo(x-w,y+h);c.quadraticCurveTo(x-w*.2,y+20,x-w*.35,y-h*.55);c.lineTo(x+w*.28,y-h*.55);c.quadraticCurveTo(x+w*.24,y+25,x+w,y+h);c.closePath();c.fill();c.fillStyle=mix(base,'#f8cf8a',.2);for(var q=0;q<4;q++){leafShape(c,x+(q%2?w*.45:-w*.45),y-h*.2+q*h*.12,9+q%2*2,q%2?1:-1);c.fill()}c.fillStyle=mix(pal[1],'#071a28',.5);for(var i2=0;i2<5;i2++){leafShape(c,x-26+i2*13,y-45-i2*4,11,i2*.5);c.fill()}}}
  function house(c,x,y,w,t){var h=w*.5,r=rng(733);c.save();c.translate(x,y);c.fillStyle='rgba(3,11,18,.46)';c.beginPath();c.ellipse(0,h+35,w*.7,26,0,0,Math.PI*2);c.fill();c.fillStyle='#8f4a3e';c.beginPath();c.moveTo(-w*.56,-h*.08);c.lineTo(-w*.1,-h*.46);c.lineTo(w*.08,-h*.46);c.lineTo(w*.54,-h*.06);c.lineTo(w*.43,h*.02);c.lineTo(-w*.44,h*.02);c.closePath();c.fill();c.strokeStyle='rgba(255,231,184,.72)';c.lineWidth=2;c.stroke();c.fillStyle='#1a4050';c.fillRect(w*.25,-h*.42,w*.13,h*.19);c.fillStyle='#b95f45';c.beginPath();c.moveTo(w*.2,-h*.47);c.lineTo(w*.44,-h*.47);c.lineTo(w*.38,-h*.36);c.closePath();c.fill();c.fillStyle='#e0a267';c.beginPath();c.moveTo(-w*.38,-h*.04);c.lineTo(w*.38,-h*.04);c.lineTo(w*.33,h*.31);c.lineTo(-w*.34,h*.31);c.closePath();c.fill();c.strokeStyle='rgba(255,236,194,.45)';c.lineWidth=2;c.stroke();for(var j=0;j<6;j++){var rx=-w*.36+j*w*.12;c.beginPath();c.moveTo(rx,-h*.04);c.quadraticCurveTo(rx+1,-h*.13,rx+w*.12,-h*.04);c.strokeStyle='rgba(84,39,34,.58)';c.lineWidth=2;c.stroke()}
    for(var q=0;q<2;q++){var wx=(q?-0.25:.11)*w,wy=-h*.02;c.fillStyle='#fff0b8';c.fillRect(wx,wy,w*.17,h*.14);c.strokeStyle='#6c3d33';c.lineWidth=4;c.strokeRect(wx,wy,w*.17,h*.14);c.strokeStyle='rgba(88,53,39,.7)';c.lineWidth=2;c.beginPath();c.moveTo(wx+w*.085,wy);c.lineTo(wx+w*.085,wy+h*.14);c.moveTo(wx,wy+h*.07);c.lineTo(wx+w*.17,wy+h*.07);c.stroke();radial(c,wx+w*.085,wy+h*.07,w*.19,'rgba(255,241,178,.78)','rgba(242,166,90,.22)',.8)}
    c.fillStyle='#123445';c.beginPath();c.moveTo(-w*.05,h*.31);c.lineTo(-w*.05,h*.11);c.quadraticCurveTo(0,h*.04,w*.05,h*.11);c.lineTo(w*.05,h*.31);c.closePath();c.fill();c.fillStyle='#e39650';c.beginPath();c.arc(w*.034,h*.2,4,0,7);c.fill();c.fillStyle='#0c2636';c.fillRect(-w*.51,h*.24,w*.12,9);c.fillRect(-w*.52,h*.19,7,34);c.fillRect(w*.39,h*.19,7,34);for(var j=0;j<3;j++){c.strokeStyle='rgba(255,232,185,'+(.16+j*.05)+')';c.lineWidth=4;c.beginPath();c.moveTo(w*.32+j*8,-h*.43-j*7);c.bezierCurveTo(w*.42+j*8,-h*.53-j*7,w*.23+j*8,-h*.59-j*6,w*.35+j*8,-h*.68-j*7);c.stroke()}c.restore()}
  function mountains(c,pal,t,safes){
    var ridges=[[[ -50,238],[90,178],[225,224],[360,142],[500,204],[650,158],[800,213],[960,164],[1110,220],[1320,178]],[[-50,318],[110,258],[260,308],[420,230],[585,288],[745,236],[915,298],[1080,242],[1320,282]],[[-50,398],[130,338],[300,394],[470,314],[640,370],[815,320],[985,382],[1150,326],[1320,370]],[[-50,480],[145,420],[320,476],[505,398],[690,456],[870,400],[1050,462],[1215,414],[1320,452]],[[-50,562],[150,506],[340,556],[535,486],[735,544],[910,492],[1090,548],[1235,508],[1320,546]]],tones=['#dceae1','#b8d9d0','#8ac4bf','#5ba6a6','#37818a'];
    function ry(r,x){for(var i=0;i<r.length-1;i++)if(x>=r[i][0]&&x<=r[i+1][0]){var u=(x-r[i][0])/(r[i+1][0]-r[i][0]);return r[i][1]+(r[i+1][1]-r[i][1])*u}return r[r.length-1][1]}
    for(var l=0;l<5;l++){
      var r=ridges[l],pts=[];for(var i=0;i<r.length;i++)pts.push([r[i][0],r[i][1]+Math.sin(i*1.7+l*.8+t*.12)*3]);
      c.save();c.strokeStyle='rgba(3,11,18,.3)';c.lineWidth=11+l*1.1;c.translate(0,8+l*1.2);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])*.5,(a[1]+b[1])*.5)}c.lineTo(1320,760);c.lineTo(-50,760);c.closePath();c.stroke();c.restore();
      var g=c.createLinearGradient(0,r[0][1],0,720);g.addColorStop(0,mix(tones[l],'#fff5dd',.2));g.addColorStop(.54,tones[l]);g.addColorStop(1,mix(tones[l],'#173b49',.12));
      c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])*.5,(a[1]+b[1])*.5)}c.lineTo(1320,760);c.lineTo(-50,760);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,242,211,'+(.76-l*.045)+')';c.lineWidth=2.3;c.stroke();
      var rr=rng(450+l*47),treeCol=mix(tones[l],l<2?'#fff2ce':'#dcece0',.34-l*.025);
      for(var q=0;q<11;q++){
        var tx=-12+q*126+(rr()-.5)*25,ty=ry(r,tx)+8,th=32+rr()*28,tw=8+rr()*5;if(inSafe(tx,ty-46,safes))continue;
        c.fillStyle=treeCol;c.beginPath();c.moveTo(tx-tw,ty+5);c.quadraticCurveTo(tx-tw*.35,ty-th*.45,tx-tw*.18,ty-th);c.lineTo(tx+tw*.24,ty-th+2);c.quadraticCurveTo(tx+tw*.34,ty-th*.35,tx+tw,ty+5);c.closePath();c.fill();
        c.strokeStyle='rgba(255,243,212,.68)';c.lineWidth=1.6;c.stroke();
        for(var j=0;j<7;j++){leafShape(c,tx+(j%2?tw*.48:-tw*.48),ty-th*.4+j*6,tw*.78,j%2?.8:-.8);c.fillStyle=mix(treeCol,'#fff0c5',.24);c.fill();c.strokeStyle='rgba(255,245,216,.58)';c.lineWidth=1;c.stroke()}
      }
      for(var q=0;q<2;q++){
        var hx=145+q*515+(l%2)*165,hy=ry(r,hx)+14,w=34+l*3,base=hy-18,hh=w*.5;if(inSafe(hx,base-40,safes))continue;
        radial(c,hx,base-16,w*1.45,'rgba(255,245,193,.48)','rgba(242,166,90,.1)',.64);house(c,hx,base,w,t);
        c.save();c.strokeStyle='rgba(255,245,215,.72)';c.lineWidth=2;c.beginPath();c.moveTo(hx-w*.55,base-hh*.07);c.lineTo(hx-w*.1,base-hh*.45);c.lineTo(hx+w*.08,base-hh*.45);c.lineTo(hx+w*.53,base-hh*.05);c.stroke();c.restore()
      }
    }
    var labs=['2520','2530','2540','2550','2560'],lx=[624,752,880,1008,1136],ly=[250,318,386,454,522];
    for(var i=0;i<5;i++){
      c.save();c.translate(lx[i],ly[i]);c.rotate((i%2?1:-1)*.025);c.fillStyle='rgba(3,12,20,.46)';c.fillRect(-39,-20,80,42);c.fillStyle=mix(C.sand,'#fff2c4',.2);c.beginPath();c.moveTo(-40,-20);c.lineTo(36,-22);c.lineTo(40,-4);c.lineTo(36,18);c.lineTo(-39,20);c.closePath();c.fill();c.strokeStyle='rgba(15,42,61,.68)';c.lineWidth=2;c.stroke();c.fillStyle=C.g;c.font='700 20px "Spectral SC",serif';c.textAlign='center';c.fillText(labs[i],0,-1);c.restore()
    }
  }
  function tree(c,pal,t,safes){
    var cx=850,base=632;c.save();c.fillStyle='rgba(3,11,18,.42)';c.beginPath();c.ellipse(cx,base,238,31,0,0,7);c.fill();
    function trunk(ox,oy){c.beginPath();c.moveTo(cx-42+ox,base+oy);c.bezierCurveTo(cx-31+ox,520+oy,cx-25+ox,412+oy,cx-16+ox,310+oy);c.lineTo(cx+19+ox,298+oy);c.bezierCurveTo(cx+27+ox,425+oy,cx+39+ox,530+oy,cx+51+ox,base+oy);c.closePath()}
    trunk(8,12);c.fillStyle='rgba(3,11,18,.42)';c.fill();trunk(0,0);var tg=c.createLinearGradient(cx-40,0,cx+48,0);tg.addColorStop(0,mix(pal[5],'#0a2030',.3));tg.addColorStop(.48,mix(pal[3],'#d78a55',.13));tg.addColorStop(1,mix(pal[5],'#071a27',.3));c.fillStyle=tg;c.fill();
    c.strokeStyle='rgba(255,239,196,.62)';c.lineWidth=2.3;c.beginPath();c.moveTo(cx-36,base-4);c.bezierCurveTo(cx-25,520,cx-20,415,cx-14,312);c.stroke();c.strokeStyle='rgba(4,13,21,.62)';c.lineWidth=2;c.beginPath();c.moveTo(cx+47,base-3);c.bezierCurveTo(cx+36,522,cx+25,420,cx+18,302);c.stroke();
    for(var i=0;i<26;i++){var yy=338+i*11,xx=cx+Math.sin(i*.7)*8;c.strokeStyle='rgba(255,238,196,'+(.11+.07*(i%3))+')';c.lineWidth=2;c.beginPath();c.moveTo(xx-10,yy);c.quadraticCurveTo(xx+2,yy+4,xx+10,yy+10);c.stroke()}
    function paperBranch(x0,y0,x1,y1,w){
      var dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;if(ny>0){nx=-nx;ny=-ny}var mx=(x0+x1)*.5-dy*.10,my=(y0+y1)*.5+dx*.06;
      function trace(ox,oy){c.beginPath();c.moveTo(x0+nx*w*.5+ox,y0+ny*w*.5+oy);c.quadraticCurveTo(mx+nx*w*.34+ox,my+ny*w*.34+oy,x1+nx*w*.15+ox,y1+ny*w*.15+oy);c.lineTo(x1-nx*w*.15+ox,y1-ny*w*.15+oy);c.quadraticCurveTo(mx-nx*w*.34+ox,my-ny*w*.34+oy,x0-nx*w*.5+ox,y0-ny*w*.5+oy);c.closePath()}
      trace(7,9);c.fillStyle='rgba(3,10,17,.4)';c.fill();trace(0,0);var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,mix(pal[5],'#081e2c',.28));g.addColorStop(.58,mix(pal[3],'#a96746',.15));g.addColorStop(1,mix(pal[2],'#d99b61',.11));c.fillStyle=g;c.fill();c.strokeStyle='rgba(4,13,21,.52)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,240,202,.6)';c.lineWidth=1.8;c.beginPath();c.moveTo(x0+nx*w*.4,y0+ny*w*.4);c.quadraticCurveTo(mx+nx*w*.26,my+ny*w*.26,x1+nx*w*.1,y1+ny*w*.1);c.stroke()
    }
    var branches=[];
    for(var b=0;b<14;b++){
      var a=-Math.PI+(b+.5)*Math.PI*2/14,lower=Math.sin(a)>.26,rr=(lower?.66:1)*(1+(b%3)*.055),ex=cx+Math.cos(a)*205*rr,ey=302+Math.sin(a)*(lower?132:158)*rr,sx=cx+(b%3-1)*5,sy=330+(b%4)*10;
      branches.push([sx,sy,ex,ey]);paperBranch(sx,sy,ex,ey,15-b%4*2);
      for(var z=0;z<3;z++){var q=.46+z*.19,px=sx+(ex-sx)*q,py=sy+(ey-sy)*q,side=z%2?1:-1,ang=Math.atan2(ey-sy,ex-sx)+side*(.66+z*.12),len=42+z*7,qx=px+Math.cos(ang)*len,qy=py+Math.sin(ang)*len;paperBranch(px,py,qx,qy,6.5-z);branches.push([px,py,qx,qy])}
    }
    for(var i=0;i<12;i++){var xy=NAMES[i];paperBranch(cx+(xy[0]-cx)*.12,340+(xy[1]-340)*.1,xy[0],xy[1],6)}
    for(var i=0;i<170;i++){
      var br=branches[i%branches.length],rr=rng(1200+i*17),q=.34+rr()*.78,dx=br[2]-br[0],dy=br[3]-br[1],off=(rr()-.5)*34,x=br[0]+dx*q-dy/(Math.hypot(dx,dy)||1)*off,y=br[1]+dy*q+dx/(Math.hypot(dx,dy)||1)*off,s=13+rr()*9,a=rr()*6.28,leaf=mix(pal[1+i%5],'#0f2b39',.07+rr()*.13);leafShape(c,x,y,s,a);c.fillStyle=leaf;c.fill();c.strokeStyle='rgba(255,241,204,.55)';c.lineWidth=1.35;c.stroke();c.strokeStyle='rgba(66,38,29,.38)';c.lineWidth=1;c.beginPath();c.moveTo(x-Math.cos(a)*s*.7,y-Math.sin(a)*s*.7);c.lineTo(x+Math.cos(a)*s*.7,y+Math.sin(a)*s*.7);c.stroke()
    }
    for(var i=0;i<12;i++){
      var xy=NAMES[i],a=(i%3-1)*.36+Math.sin(i*1.7)*.08;
      for(var q=0;q<7;q++){var ang=a+(q-3)*.72,rad=50+(q%2)*8,lx=xy[0]+Math.cos(ang)*rad,ly=xy[1]+Math.sin(ang)*rad*.72,s=13+(q%3)*2;leafShape(c,lx,ly,s,ang);c.fillStyle=mix(pal[2+q%4],'#143441',.07+q*.012);c.fill();c.strokeStyle='rgba(255,241,204,.5)';c.lineWidth=1.2;c.stroke()}
      leafShape(c,xy[0],xy[1],49,a);c.fillStyle=mix('#e8b165',C.sand,i%3*.15);c.fill();c.strokeStyle='#fff2cf';c.lineWidth=2;c.stroke();
    }
    c.restore()
  }
  function river(c,t,stop){var pts=[[500,405],[570,360],[660,292],[760,258],[870,305],[950,270],[1040,240],[1090,255],[1200,205],[1330,150]];var left=[],right=[],samples=[];for(var s=0;s<pts.length-1;s++){var p0=pts[Math.max(0,s-1)],p1=pts[s],p2=pts[s+1],p3=pts[Math.min(pts.length-1,s+2)];for(var j=0;j<14;j++){var u=j/14,u2=u*u,u3=u2*u;var x=.5*(2*p1[0]+(-p0[0]+p2[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*u3),y=.5*(2*p1[1]+(-p0[1]+p2[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*u3);samples.push([x,y])}}
    samples.push(pts[pts.length-1]);for(var i=0;i<samples.length;i++){var g=i/(samples.length-1),prev=samples[Math.max(0,i-1)],next=samples[Math.min(samples.length-1,i+1)],dx=next[0]-prev[0],dy=next[1]-prev[1],len=Math.hypot(dx,dy)||1,w=18+42*Math.pow(Math.sin(g*Math.PI),.55)+7*Math.sin(g*18+t*.4);left.push([samples[i][0]-dy/len*w,samples[i][1]+dx/len*w]);right.push([samples[i][0]+dy/len*w,samples[i][1]-dx/len*w])}var all=left.concat(right.reverse());c.save();c.translate(7,12);c.beginPath();traceClosed(c,all);c.fillStyle='rgba(3,10,17,.42)';c.fill();c.restore();var grad=c.createLinearGradient(60,0,1220,0);grad.addColorStop(0,C.sand);grad.addColorStop(.52,C.gold);grad.addColorStop(1,'#d16f4e');c.beginPath();traceClosed(c,all);c.fillStyle=grad;c.fill();c.strokeStyle='rgba(255,242,206,.75)';c.lineWidth=2;c.stroke();for(var i=3;i<samples.length-3;i+=6){var q=samples[i];c.strokeStyle='rgba(103,53,35,.44)';c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],10,Math.PI*.1,Math.PI*.9);c.stroke()}
    c.save();c.translate(1144,252);c.rotate(-.21);c.fillStyle=mix(C.gold,'#812f28',.26);c.beginPath();c.moveTo(-48,0);c.quadraticCurveTo(-24,-35,16,-24);c.lineTo(42,-18);c.lineTo(33,0);c.lineTo(43,15);c.lineTo(12,13);c.quadraticCurveTo(-17,23,-47,4);c.closePath();c.fill();c.strokeStyle='#ffe6af';c.lineWidth=2;c.stroke();c.fillStyle=C.g;c.beginPath();c.arc(5,-10,5,0,7);c.fill();c.fillStyle=C.ink;c.beginPath();c.arc(6,-11,1.7,0,7);c.fill();c.strokeStyle='#ffe6af';c.lineWidth=2;c.beginPath();c.moveTo(-36,6);c.quadraticCurveTo(-73,29,-102,8);c.stroke();c.beginPath();c.moveTo(-8,-22);c.lineTo(-24,-42);c.moveTo(11,-22);c.lineTo(18,-45);c.stroke();c.restore();
    var sp=STOPS[stop];c.save();c.strokeStyle='rgba(255,239,182,.8)';c.lineWidth=5;c.beginPath();c.arc(sp[0],sp[1],38+4*Math.sin(t*2.4),0,7);c.stroke();c.strokeStyle=C.red;c.lineWidth=2;c.beginPath();c.arc(sp[0],sp[1],47+3*Math.sin(t*2.4),0,7);c.stroke();c.restore()}
  function lantern(c,pal,t){radial(c,470,315,330,'rgba(255,239,174,.72)','rgba(242,166,90,.24)',.84);var centers=[255,350,445,540,635,730],w=94,h=320,top=152,bottom=475;for(var i=0;i<6;i++){var cx=centers[i],tilt=(i-2.5)*.026,ry=top+Math.sin(i*1.7)*4;c.save();c.translate(cx,(top+bottom)/2);c.rotate(tilt);var L=-w/2,R=w/2,T=-h/2,B=h/2;c.fillStyle='rgba(3,11,18,.38)';c.beginPath();c.moveTo(L+8,T+13);c.lineTo(R+10,T+8);c.lineTo(R+6,B+15);c.lineTo(L+8,B+12);c.closePath();c.fill();var g=c.createLinearGradient(L,0,R,0);g.addColorStop(0,mix(C.sand,C.gold,.2));g.addColorStop(.55,'#fff1c4');g.addColorStop(1,mix(C.gold,'#b35e42',.25));c.fillStyle=g;c.beginPath();c.moveTo(L+4,T);c.quadraticCurveTo(0,T-12,R-4,T);c.lineTo(R,B);c.quadraticCurveTo(0,B+11,L,B);c.closePath();c.fill();c.strokeStyle='rgba(15,42,61,.62)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,248,214,.72)';c.lineWidth=2;c.beginPath();c.moveTo(L+4,T+4);c.quadraticCurveTo(0,T-5,R-4,T+4);c.stroke();for(var r=0;r<5;r++){var yy=T+50+r*48;c.strokeStyle='rgba(125,65,38,.34)';c.lineWidth=2;c.beginPath();c.moveTo(L+8,yy);c.quadraticCurveTo(0,yy+6,R-8,yy);c.stroke()}c.fillStyle='rgba(15,42,61,.7)';c.beginPath();c.arc(0,0,22,0,7);c.fill();c.fillStyle='rgba(255,240,180,.85)';c.beginPath();if(i===0)c.arc(0,0,13,0,7);else if(i===1){leafShape(c,0,0,16,.4);c.fill()}else if(i===2){c.moveTo(-13,5);c.quadraticCurveTo(-6,-10,0,1);c.quadraticCurveTo(7,-10,14,5);c.closePath();c.fill()}else if(i===3){c.moveTo(-15,12);c.lineTo(-4,-15);c.lineTo(5,12);c.closePath();c.fill()}else if(i===4){c.moveTo(-15,4);c.quadraticCurveTo(-3,-8,15,4);c.lineTo(11,13);c.quadraticCurveTo(0,4,-11,13);c.closePath();c.fill()}else{c.rect(-9,-12,18,24)}c.fill();c.fillStyle=C.red;c.beginPath();c.arc(0,(i-2.5)*7,4,0,7);c.fill();c.restore()}
    c.strokeStyle='rgba(255,232,185,.7)';c.lineWidth=3;c.beginPath();c.moveTo(196,145);c.quadraticCurveTo(480,124,790,151);c.moveTo(200,482);c.quadraticCurveTo(470,500,786,476);c.stroke();for(var i=0;i<18;i++){var x=205+i*33;c.fillStyle='rgba(255,238,195,.66)';c.beginPath();c.arc(x,144+Math.sin(i)*3,2.5,0,7);c.fill()}}
  function paperSheet(c,cx,cy,w,h,rot,kind,col,t){c.save();c.translate(cx,cy);c.rotate(rot);var L=-w/2,R=w/2,T=-h/2,B=h/2;c.fillStyle='rgba(3,10,17,.45)';c.fillRect(L+14,T+17,w,h);c.fillStyle=mix(col,'#06141f',.5);c.fillRect(L-8,T-8,w+12,h+18);c.fillStyle=col;c.beginPath();c.moveTo(L,T);c.quadraticCurveTo(0,T-9,R,T+2);c.lineTo(R+2,B);c.quadraticCurveTo(0,B+11,L+1,B);c.closePath();c.fill();c.strokeStyle='rgba(15,42,61,.54)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,243,207,.72)';c.lineWidth=2;c.beginPath();c.moveTo(L+2,T+3);c.quadraticCurveTo(0,T-4,R-2,T+4);c.stroke();var cut=mix(col,'#061724',.52);if(kind===0){c.strokeStyle=cut;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-68,95);c.quadraticCurveTo(-44,20,0,45);c.quadraticCurveTo(42,-12,72,84);c.stroke();c.beginPath();c.moveTo(-72,112);c.quadraticCurveTo(0,74,76,112);c.stroke();for(var i=0;i<6;i++){leafShape(c,-60+i*24,30-Math.sin(i)*22,13,i*.4);c.fillStyle=cut;c.fill()}}else if(kind===1){c.fillStyle=cut;for(var i=0;i<3;i++){var yy=-66+i*66;c.beginPath();c.moveTo(-82,yy+25);c.quadraticCurveTo(-38,yy-18,0,yy+8);c.quadraticCurveTo(41,yy-18,83,yy+25);c.lineTo(83,yy+47);c.quadraticCurveTo(40,yy+7,0,yy+33);c.quadraticCurveTo(-40,yy+7,-82,yy+47);c.closePath();c.fill()}for(var i=0;i<7;i++){leafShape(c,-76+i*25,-92+Math.sin(i)*13,11,i);c.fill()}}else{for(var layer=0;layer<6;layer++){c.strokeStyle=['#e7b06b',C.gold,C.red,'#a95a4c',C.teal,C.g].at(-layer-1);c.lineWidth=10;c.beginPath();c.moveTo(-74+layer*3,90-layer*18);c.quadraticCurveTo(-18,40-layer*10,10,58-layer*16);c.quadraticCurveTo(42,14-layer*6,76-layer*4,82-layer*16);c.stroke()}for(var i=0;i<10;i++){leafShape(c,-70+i*15,-95+Math.sin(i)*18,10,i*.8);c.fillStyle=mix(C.sand,C.teal,i/12);c.fill()}}
    c.strokeStyle='rgba(255,240,201,.45)';c.lineWidth=1.5;c.strokeRect(L+8,T+8,w-16,h-16);c.restore()}
  function openingBits(c,pal,t,safes){/* intentional no-op: every detail now belongs to a landscape or paper sheet */}
  function landscapeInterior(c,pal,t){var g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,mix(pal[0],'#fff1bd',.55));g.addColorStop(.54,mix(pal[2],'#f6bd77',.34));g.addColorStop(1,mix(pal[4],'#173a4c',.48));c.fillStyle=g;c.fillRect(0,0,1280,720);radial(c,960,170,500,'rgba(255,239,176,.82)','rgba(242,166,90,.2)',.9);for(var l=0;l<5;l++){var y=390+l*42,rr=rng(510+l*23);c.beginPath();c.moveTo(-30,760);for(var x=-60;x<=1340;x+=35){var hh=90+l*16+Math.sin(x*.009+l*.8)*48+rr()*24;c.quadraticCurveTo(x-12,y-hh+16,x,y-hh)}c.lineTo(1340,760);c.closePath();c.fillStyle=mix(pal[Math.min(6,l+2)],'#0b2432',.12+l*.08);c.fill();c.strokeStyle='rgba(255,239,198,'+(.5-l*.07)+')';c.lineWidth=2;c.stroke()}var rr=rng(701);for(var i=0;i<26;i++){var x=20+rr()*1240,y=300+rr()*230,h=38+rr()*68;var col=mix(pal[5],'#0b2432',.26);c.strokeStyle=col;c.lineWidth=6+rr()*5;c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x-4,y+h*.35,x+4,y);c.stroke();for(var q=0;q<8;q++){leafShape(c,x+(q%2?8:-8),y+8+q*7,10+q%3*2,(q%2?1:-1)*.75);c.fillStyle=col;c.fill();c.strokeStyle='rgba(255,234,185,.34)';c.lineWidth=1;c.stroke()}}}
  function copyPatch(c,n){var pts=n===2?[[-40,-30],[536,-30],[592,44],[558,142],[574,250],[506,324],[278,338],[-40,356]]:[[-40,-30],[476,-30],[520,50],[492,142],[512,252],[452,324],[240,340],[-40,354]];c.save();c.strokeStyle='rgba(3,11,18,.46)';c.lineWidth=15;c.translate(0,10);c.beginPath();traceClosed(c,pts);c.fillStyle='rgba(3,11,18,.46)';c.fill();c.restore();var g=c.createLinearGradient(0,0,580,340);g.addColorStop(0,'#16465b');g.addColorStop(.55,'#0e3044');g.addColorStop(1,'#0a2233');c.beginPath();traceClosed(c,pts);c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,237,197,.7)';c.lineWidth=2.3;c.stroke();for(var i=0;i<18;i++){var x=14+i*27,y=18+((i*37)%266);c.strokeStyle='rgba(255,240,205,.055)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+18,y+3);c.stroke()}}
  function headerPatch(c){var pts=[[-40,-30],[430,-30],[396,27],[410,78],[265,88],[-40,82]];c.save();c.strokeStyle='rgba(3,11,18,.42)';c.lineWidth=11;c.translate(0,7);c.beginPath();traceClosed(c,pts);c.fillStyle='rgba(3,11,18,.42)';c.fill();c.restore();var g=c.createLinearGradient(0,0,410,80);g.addColorStop(0,'#123c52');g.addColorStop(1,'#0b293b');c.beginPath();traceClosed(c,pts);c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,235,191,.64)';c.lineWidth=2;c.stroke()}
  function draw(c,w,h,t,p,dt){if(!w||!h)return;var k=Math.max(w/1280,h/720),ox=(w-1280*k)/2,oy=(h-720*k)/2;c.save();c.translate(ox,oy);c.scale(k,k);var n=+c.canvas.dataset.scene,pp={on:p.on,x:(p.x-ox)/k,y:(p.y-oy)/k},pal,light=.9+.07*Math.sin(t*1.9)+.025*Math.sin(t*4.1),safes=[];
    if(n===3){pal=palette(state.lamp/100);safes=[[720,75,1225,270],[25,330,560,620]]}else{var which={1:2,2:3,4:1,5:2,6:3,7:1,8:3}[n];pal=PAL[which];safes=n===1?[[25,95,575,480]]:n===2?[[25,75,580,310]]:n===4?[[25,100,565,350]]:n===5?[[25,75,500,290],[700,395,1225,620]]:n===6?[[745,80,1225,300]]:n===7?[[25,95,410,360]]:[[25,95,490,360]]}
    base(c,pal,n,t);
    if(n===1){forestScene(c,t);tunnel(c,n,pal,t,pp,safes,{kind:'arch',x:900,y:330,rx:345,ry:260})}
    else if(n===2){radial(c,900,158,420,'rgba(255,232,177,.5)','rgba(242,166,90,.12)',light);mountains(c,pal,t,safes);copyPatch(c,2)}
    else if(n===3){dayScene(c,state.lamp,t);tunnel(c,n,pal,t,pp,safes,{kind:'cloud',x:390,y:305,rx:350,ry:238});headerPatch(c)}
    else if(n===4){radial(c,880,190,390,'rgba(255,240,184,.66)','rgba(242,166,90,.2)',light);farTrees(c,pal,4,t);tunnel(c,n,pal,t,pp,safes,{kind:'leaf',x:950,y:280,rx:315,ry:250});tree(c,pal,t,safes);headerPatch(c)}
    else if(n===5){radial(c,860,210,420,'rgba(255,244,190,.72)','rgba(242,166,90,.2)',light);landscapeInterior(c,pal,t);tunnel(c,n,pal,t,pp,safes,{kind:'river',x:870,y:290,rx:320,ry:225});river(c,t,state.stop)}
    else if(n===6){radial(c,475,310,370,'rgba(255,239,174,.82)','rgba(242,166,90,.28)',light);farTrees(c,pal,6,t);tunnel(c,n,pal,t,pp,safes,{kind:'hex',x:380,y:310,rx:340,ry:250});lantern(c,pal,t)}
    else if(n===7){radial(c,680,230,390,'rgba(255,240,186,.62)','rgba(242,166,90,.16)',light);landscapeInterior(c,pal,t);tunnel(c,n,pal,t,pp,safes,{kind:'window',x:900,y:320,rx:380,ry:250});paperSheet(c,535,332,236,340,-.035,0,mix(C.sand,'#e5ad70',.15),t);paperSheet(c,815+Math.sin(t*.5)*2,330,236,340,.028,1,mix(C.gold,'#d98c55',.25),t);paperSheet(c,1110,334,236,340,-.018,2,mix(C.sand,C.gold,.24),t);headerPatch(c)}
    else{tinyScene(c,t);tunnel(c,n,pal,t,pp,safes,{kind:'key',x:840,y:330,rx:300,ry:250})}
    c.restore()}
  live.canvas('.pc-scene',draw,{rest:4});
  var timeEl=document.getElementById('pcTime'),dayEl=document.getElementById('pcDay'),noteEl=document.getElementById('pcDayNote'),lamp=document.getElementById('pcLamp');
  var phases=['รุ่งสาง · แสงยังต่ำ','กลางวัน · แสงตรง','เย็น · แสงเอียง','กลางคืน · เหลือโคมเดียว'];
  var notes=['กระดาษด้านหลังอุ่นขึ้นทีละชั้น','ช่องเปิดสว่างชัดที่สุด','เงาของแต่ละชั้นยาวขึ้น','เหลือแสงเดียวที่นำทางกลับบ้าน'];
  function clock(v){var m=Math.round((360+v*9.6)/15)*15,h=Math.floor(m/60),mm=m%60;return String(h).padStart(2,'0')+':'+String(mm).padStart(2,'0')}
  function phase(v){return v<25?0:v<58?1:v<82?2:3}
  function redraw(n){var c=document.querySelector('.pc-scene[data-scene="'+n+'"]');if(c&&c.redraw)c.redraw()}
  function lampSet(v,quiet){state.lamp=v;if(lamp)lamp.style.setProperty('--p',v+'%');var q=phase(v);if(timeEl)timeEl.textContent=clock(v);if(dayEl)dayEl.textContent=phases[q];if(noteEl)noteEl.textContent=notes[q];if(live.still())redraw(3)}
  if(lamp)live.drag(lamp,{label:'เวลาและตำแหน่งของโคม',min:0,max:100,step:1,value:50,axis:'x',text:function(v){return phases[phase(v)]+' '+clock(v)},input:lampSet});
  var stopNo=document.getElementById('pcStopNo'),stopName=document.getElementById('pcStopName'),stopNote=document.getElementById('pcStopNote');
  var stopNames=['ต้นน้ำ','โค้งมังกร','ท่าเรือ','ปากน้ำ'];
  var stopNotes=['สายน้ำเริ่มจากช่องเขาแคบ ๆ ก่อนไหลลงสู่หมู่บ้าน','แม่น้ำเลี้ยวก่อนทอดยาว เหมือนมังกรว่ายข้ามชั้นกระดาษ','จุดที่คนข้ามฝั่งและส่งของขึ้นเรือในยามเย็น','สายน้ำรวมกับทะเล แสงสุดท้ายจึงเปิดกว้าง'];
  live.pick('#pcStops',function(i){state.stop=i;stopNo.textContent='จุดที่ 0'+(i+1);stopName.textContent=stopNames[i];stopNote.textContent=stopNotes[i];if(live.still())redraw(5)},0);
}`
};