// Gold Mosaic: one continuous mosaic wall, restored across eight views. Every hero form is laid in
// curved andamento rows of individual tesserae; copy sits on reserved plaster, never on a card.
// The slider lays a 560px tree of life tile by tile, and four floor rooms light in turn.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";
const id="goldmosaic",S=`[data-style="${id}"]`,N=8;
const BG="#0f2438",GO="#c8982f",LI="#efd58a",RE="#7a1f2b",TE="#2f6b6b",PA="#f4ead2",INK="#0f2438";
const BRAND="โครงการหอทองคำ";
const mark=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z"/></svg>`;
const mounts={1:`<div class="gm-mount gm-m1"></div>`,2:`<div class="gm-mount gm-m2"></div>`,3:`<div class="gm-mount gm-m3"></div>`,4:`<div class="gm-mount gm-m4a"></div><div class="gm-mount gm-m4b"></div>`,5:`<div class="gm-mount gm-m5"></div>`,6:`<div class="gm-mount gm-m6a"></div><div class="gm-mount gm-m6b"></div>`,7:`<div class="gm-mount gm-m7"></div>`,8:`<div class="gm-mount gm-m8"></div>`};
const s=(n,section,body)=>slide({cls:`gm s${n}`,mark,brand:BRAND,section,foot:"โครงการหอทองคำ · โครงการและตัวเลขสมมติ",n,total:N,back:`${mounts[n]}<canvas class="gm-scene" data-scene="${n}" aria-hidden="true"></canvas>`},body,n===1);
const minCss=src=>{let o="",q="",i=0,p=false;const d=c=>!c||"{};,".includes(c);while(i<src.length){const c=src[i],n=src[i+1];if(q){o+=c;if(c==="\\"&&i+1<src.length)o+=src[++i];else if(c===q)q="";i++;continue}if(c==="/"&&n==="*"){i+=2;while(i<src.length&&!(src[i]==="*"&&src[i+1]==="/"))i++;i+=2;continue}if(c==='"'||c==="'"){if(p&&!d(o[o.length-1]))o+=" ";p=false;q=c;o+=c;i++;continue}if(/\s/.test(c)){p=true;i++;continue}if(p){if(!d(o[o.length-1])&&!d(c))o+=" ";p=false}o+=c;i++}return o.trim()};
const minJs=src=>{let o="",q="",i=0,p=false;const w=c=>!!c&&/[A-Za-z0-9_$\u0080-\uffff]/.test(c);const rs=()=>{const t=o.trimEnd(),c=t[t.length-1]||"";if(!t||"=(:,[!&|?{};".includes(c))return true;return /(?:^|[^A-Za-z0-9_$])(?:return|throw|case|delete|void|typeof|yield|await|new|in|of|instanceof)$/.test(t)};while(i<src.length){const c=src[i],n=src[i+1];if(q){o+=c;if(c==="\\"&&i+1<src.length)o+=src[++i];else if(c===q)q="";i++;continue}if(c==="/"&&n==="*"){i+=2;while(i<src.length&&!(src[i]==="*"&&src[i+1]==="/"))i++;i+=2;continue}if(c==="/"&&n==="/"){i+=2;while(i<src.length&&src[i]!=="\n"&&src[i]!=="\r")i++;continue}if(c==='"'||c==="'"||c==="`"){if(p&&(w(o[o.length-1])||/(?:return|throw|case|yield|await)$/.test(o)))o+=" ";p=false;q=c;o+=c;i++;continue}if(c==="/"&&rs()){if(p&&(w(o[o.length-1])||/(?:return|throw|case|yield|await)$/.test(o)))o+=" ";p=false;o+=c;i++;let cl=false;while(i<src.length){const x=src[i];o+=x;if(x==="\\"&&i+1<src.length){o+=src[++i];i++;continue}if(x==="[")cl=true;else if(x==="]")cl=false;else if(x==="/"&&!cl){i++;while(i<src.length&&/[a-z]/i.test(src[i]))o+=src[i++];break}i++}continue}if(/\s/.test(c)){p=true;i++;continue}if(p){if(w(o[o.length-1])&&w(c))o+=" ";p=false}o+=c;i++}return o.trim()};
const pack=src=>`(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;

export default {
 id,name:"Gold Mosaic",category:"culture",register:"luxury",transition:"zoom",
 fonts:"https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Pridi:wght@400;600&display=swap",
 icons:[["diamond","fill"]],
 routing:{useWhen:"ระดมทุนงานอนุรักษ์ศิลปะหรือเปิดตัวโครงการมรดกที่ต้องให้ผู้ชมเห็นคุณค่าวัสดุและฝีมือทีละชิ้น",fonts:"Cinzel Decorative EN · Pridi TH",grammar:"ผนังและโดมสร้างจากเทสเซอรีสี่เหลี่ยมหลายพันชิ้นที่เรียงตามแนวโค้งของรูปทรง ข้อความอยู่บนปูนเรียบ ภาพต้นไม้ นก ผังห้อง และรอยแตกร้าวเกิดจากการเรียงกระเบื้องจริง",avoid:"สไลด์ขายแบบด่วน เอกสารการเงินยาว และภาพถ่ายสินค้า"},
 css:minCss(shellCss(id,{a1:LI,a2:GO,a3:TE,bg0:BG,bg1:"#18354d",ink:PA,muted:"#b8aa8f",line:"rgba(239,213,138,.28)",soft:"#18354d"},{display:'"Pridi","Leelawadee UI",sans-serif',stage:660,sans:'"Pridi","Leelawadee UI",sans-serif'})+String.raw`
${S} .slide{background:radial-gradient(85% 75% at 42% 22%,#1a3d56,${BG} 76%);overflow:hidden}
${S} .gm-mount{position:absolute;z-index:1;background:#e8dcc3;pointer-events:none}
${S} .gm-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .gm-m1{left:-8px;top:426px;width:1296px;height:208px}
${S} .gm-m2{left:-8px;top:82px;width:418px;height:574px;clip-path:polygon(0 0,96% 0,99% 3%,97% 11%,100% 20%,98% 35%,100% 48%,97% 62%,99% 78%,96% 100%,0 100%)}
${S} .gm-m3{left:-8px;top:82px;width:510px;height:574px;clip-path:polygon(0 0,96% 0,99% 4%,97% 14%,100% 26%,98% 38%,100% 51%,97% 66%,99% 80%,96% 100%,0 100%)}
${S} .gm-m4a{left:-8px;top:82px;width:370px;height:574px;clip-path:polygon(0 0,95% 0,99% 5%,97% 17%,100% 31%,98% 45%,100% 59%,97% 74%,99% 88%,96% 100%,0 100%)}
${S} .gm-m4b{left:682px;top:60px;width:614px;height:168px;clip-path:polygon(0 5%,8% 0,24% 4%,41% 1%,58% 6%,77% 2%,100% 7%,100% 100%,4% 97%,0 84%)}
${S} .gm-m5{left:-8px;top:82px;width:422px;height:574px;clip-path:polygon(0 0,96% 0,99% 4%,97% 15%,100% 27%,98% 39%,100% 52%,97% 66%,99% 82%,96% 100%,0 100%)}
${S} .gm-m6a{left:-10px;top:82px;width:388px;height:407px;clip-path:polygon(0 0,94% 0,99% 6%,97% 19%,100% 35%,98% 52%,100% 70%,97% 87%,94% 100%,0 100%)}
${S} .gm-m6b{left:-8px;top:486px;width:1296px;height:168px;clip-path:polygon(0 4%,9% 0,24% 5%,39% 1%,55% 5%,73% 1%,89% 6%,100% 2%,100% 100%,0 100%)}
${S} .gm-m7{left:-8px;top:82px;width:422px;height:574px;clip-path:polygon(0 0,96% 0,99% 4%,97% 15%,100% 28%,98% 43%,100% 57%,97% 72%,99% 87%,96% 100%,0 100%)}
${S} .gm-m8{left:-8px;top:82px;width:718px;height:574px;clip-path:polygon(0 0,96% 0,99% 4%,97% 16%,100% 30%,98% 45%,100% 60%,97% 76%,99% 89%,96% 100%,0 100%)}
html${S}${S} .header{z-index:7;left:52px;top:24px;padding:0}
${S} .header .brand{gap:10px}${S} .header .mark{width:30px;height:30px;color:${LI}}
${S} .brand-text strong{font:600 15px/1.35 "Pridi",sans-serif;color:${PA}}
${S} .brand-text span{font-size:14px;color:${LI}}
html${S}${S} .footer{z-index:8;left:0;right:0;bottom:0;width:auto;height:60px;padding:0 42px;color:${LI};background:transparent}
html${S}${S}${S} .slide .footer>span{color:${LI}!important;background:transparent!important;padding:0!important;border-radius:0!important}
${S} .content{z-index:2}${S} .content>*{box-sizing:border-box}
${S} :is(h1,h2,h3){font-family:"Pridi","Leelawadee UI",sans-serif;font-weight:600;color:${INK};line-height:1.36;letter-spacing:-.015em}
${S} h1{font-size:88px}${S} h2{font-size:50px}
${S} p,li{font:400 18px/1.56 "Pridi","Leelawadee UI",sans-serif;color:${INK}}
${S} .content p,${S} .content li{color:${INK}}
${S} .gm-kick{display:block;margin-bottom:6px;font:700 14px/1.35 "Cinzel Decorative",serif;letter-spacing:.055em;color:${RE}}
${S} .gm-num{font-family:"Cinzel Decorative",serif;font-weight:700;letter-spacing:-.04em}
${S} .gm-panel{background:#e8dcc3!important;box-shadow:none!important;border:0!important;padding:0!important;color:${INK}}
${S} .gm-cover{left:56px;top:450px;width:930px;background:#e8dcc3}
${S} .gm-cover h1{font-size:88px;line-height:1.34;white-space:nowrap;margin-top:2px}
${S} .s2 .gm-panel{left:54px;top:108px;width:312px}
${S} .s2 .gm-panel h2{font-size:47px}
${S} .s2 .gm-panel p{margin-top:12px}
${S} .s3 .gm-panel{left:54px;top:108px;width:386px}
${S} .s3 .gm-panel h2{font-size:47px}
${S} .gm-metrics{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:10px;border-top:2px solid rgba(15,36,56,.3);color:${INK}}
${S} .gm-metrics div{padding:10px 0;border-bottom:1px solid rgba(15,36,56,.2)}
${S} .gm-metrics span{display:block;font-size:15px;line-height:1.5;color:#425362}
${S} .gm-metrics b{display:block;margin-top:5px;font:700 32px/1.32 "Cinzel Decorative",serif;white-space:nowrap}
${S} .gm-slider{left:55px;top:471px;width:390px;height:54px}
${S} .gm-slider::before{content:"";position:absolute;left:0;right:0;top:25px;height:5px;background:${GO};box-shadow:0 0 0 1px rgba(15,36,56,.42)}
${S} .gm-slider i{position:absolute;top:20px;width:2px;height:15px;background:rgba(15,36,56,.45)}
${S} .gm-knob{position:absolute;left:var(--p,72%);top:2px;width:50px;height:50px;margin-left:-25px;border:2px solid ${PA};border-radius:2px;background:linear-gradient(135deg,${LI},${GO} 55%,#8a641d);box-shadow:0 3px 0 rgba(15,36,56,.35);cursor:grab;transform:rotate(4deg)}
${S} .gm-knob::after{content:"";position:absolute;inset:13px;border:2px solid ${INK};transform:rotate(45deg)}
${S} .s4 .gm-head{left:748px;top:88px;width:436px;background:#e8dcc3}
${S} .s4 .gm-head h2{font-size:46px}
${S} .gm-tag{position:absolute;background:#e8dcc3;padding:0 0 0 12px;color:${INK};border-left:3px solid ${RE}}
${S} .gm-tag b{display:block;font:600 19px/1.3 "Pridi",sans-serif}
${S} .gm-tag span{display:block;font-size:16px;line-height:1.4;color:#344758}
${S} .s4 .gm-tag{left:48px;width:284px}
${S} .s4 .t1{top:250px}.s4 .t2{top:326px}.s4 .t3{top:402px}.s4 .t4{top:478px}.s4 .t5{top:558px}
${S} .s5 .gm-panel{left:54px;top:108px;width:300px}
${S} .s5 .gm-panel h2{font-size:47px}
${S} .gm-rooms{left:54px;top:292px;width:294px;display:grid;gap:7px}
${S} .gm-room-btn{min-height:58px;padding:6px 11px;border:0;border-left:4px solid ${GO};background:none;color:${INK};font:400 16px/1.3 "Pridi",sans-serif;text-align:left;cursor:pointer}
${S} .gm-room-btn b{display:block;color:inherit;font-weight:600;font-size:18px}
${S} .gm-room-btn[aria-pressed=true]{background:linear-gradient(90deg,${GO},#d9ab45);border-left-color:${RE};padding-left:13px}
${S} .gm-room-btn[aria-pressed=true] b{color:${INK}}
${S} :is(.gm-knob,.gm-room-btn):focus-visible{outline:3px solid ${RE};outline-offset:3px}
${S} .s5 .gm-say{left:54px;top:558px;width:294px;border-left:5px solid ${RE};padding-left:12px;font-size:18px;background:#e8dcc3}
${S} .s6 .gm-head{left:54px;top:108px;width:286px;background:#e8dcc3}
${S} .s6 .gm-head h2{font-size:46px}
${S} .gm-birdlab{position:absolute;background:#e8dcc3;color:${INK};padding:0 0 0 13px;border-left:4px solid ${GO}}
${S} .gm-birdlab b{display:block;font:700 34px/1.15 "Cinzel Decorative",serif}
${S} .gm-birdlab span{display:block;font:400 17px/1.4 "Pridi",sans-serif}
${S} .s6 .b1{left:393px;top:520px;width:260px}.s6 .b2{left:690px;top:520px;width:270px}.s6 .b3{left:1004px;top:520px;width:236px;border-color:${RE}}
${S} .s7 .gm-panel{left:54px;top:108px;width:306px}
${S} .s7 .gm-panel h2{font-size:46px}
${S} .s7 .gm-big{display:block;margin:12px 0 12px;font:700 72px/1.22 "Cinzel Decorative",serif;color:${RE}}
${S} .s7 .gm-mini{left:54px;top:510px;width:306px;padding-left:13px;border-left:4px solid ${RE};background:#e8dcc3;color:${INK}}
${S} .s7 .gm-mini b{display:block;font:600 20px/1.3 "Pridi",sans-serif}
${S} .s7 .gm-mini span{display:block;font-size:17px;line-height:1.42}
${S} .s8 .gm-panel{left:54px;top:108px;width:570px}
${S} .s8 .gm-panel h2{font-size:56px}
${S} .s8 .gm-panel p{margin-top:15px;width:470px}
@keyframes gmIn{from{opacity:0;transform:translateY(20px) scale(.96)}68%{transform:translateY(-3px) scale(1.008)}to{opacity:1;transform:none;filter:none}}
@keyframes gmWord{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:gmIn;animation-duration:.78s}
${S} .slide.active [data-words] .w{animation-name:gmWord;animation-duration:.58s}
@media(max-width:720px){
 ${S} .slide{display:grid;grid-template-columns:1fr;padding:0;background:${BG}}
 ${S} .gm-mount{display:none}
 ${S} .gm-scene{position:relative;order:1;width:100%;height:auto;aspect-ratio:16/9;padding:0}
 html${S}${S}${S} .header{order:0;position:relative;inset:auto;margin:0;width:auto;max-width:none;padding:12px 22px;background:${BG}}
 ${S} .content{order:2;position:relative;inset:auto;height:auto;display:flex;flex-direction:column;background:#e8dcc3}
 ${S} .content>*{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;margin:0;padding:18px 22px}
 html${S}${S}${S} .footer{order:3;position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;background:${BG}}
 ${S} h1{font-size:46px;white-space:normal!important}${S} h2{font-size:35px}
 ${S} .gm-tag,.gm-birdlab,.gm-say,.gm-mini{padding:12px 18px!important}
 ${S} .gm-slider{height:78px;width:auto;margin:12px 22px 18px;padding:0!important}
 ${S} .gm-rooms{gap:7px;padding:12px 22px!important}
 ${S} .gm-room-btn{min-height:58px}
 ${S} .gm-metrics{grid-template-columns:1fr 1fr}
 ${S} .s8 .gm-panel p{width:auto}
}
`),
 slides:[
  s(1,"โดมทองคำ",`<div class="gm-cover" data-animate><span class="gm-kick">HALL OF GOLD</span><h1>หอทองคำกลางคืน</h1></div>`),
  s(2,"จำนวนเทสเซอรี",`<div class="gm-panel" data-animate><span class="gm-kick">18,400 TESSERAE</span><h2>หนึ่งผนัง<br>หนึ่งหมื่นแปดพันชิ้น</h2><p>ตัวเลขแต่ละชิ้นคือเทสเซอรีหนึ่งแผ่นที่ต้องเรียงให้ตรงแนว</p></div>`),
  s(3,"เรียงต้นไม้ด้วยมือ",`<div class="gm-panel" data-animate><span class="gm-kick">MOSAIC IN PROGRESS</span><h2>ต้นไม้ค่อย ๆ<br>สมบูรณ์</h2><div class="gm-metrics"><div><span>ความคืบหน้า</span><b id="gmPct">72%</b></div><div><span>เทสเซอรี</span><b id="gmTiles">13,248</b></div><div><span>พื้นที่</span><b id="gmSqm">106.6 ตร.ม.</b></div><div><span>ผู้สนับสนุน</span><b id="gmDonors">69 คน</b></div></div></div><div class="gm-slider" data-animate><div class="gm-knob" id="gmLay" aria-label="ความคืบหน้าการเรียงเทสเซอรี"></div></div>`),
  s(4,"ห้าแนวขอบ",`<div class="gm-head" data-animate><span class="gm-kick">FIVE FRIEZES</span><h2>ขอบเดียวเล่าได้ห้าความหมาย</h2></div><div class="gm-tag t1" data-animate><b>คลื่น</b><span>การเดินทางมาถึงเมืองท่า</span></div><div class="gm-tag t2" data-animate><b>ข้าวหลามตัด</b><span>ความรู้ที่ผ่านมือหลายรุ่น</span></div><div class="gm-tag t3" data-animate><b>ทางเดิน</b><span>เส้นทางของผู้มาเยือน</span></div><div class="gm-tag t4" data-animate><b>ดอกไม้</b><span>ฤดูที่วัสดุกลับมาสดใส</span></div><div class="gm-tag t5" data-animate><b>แสงดาว</b><span>คืนที่ผนังเริ่มก่อสร้าง</span></div>`),
  s(5,"ผังห้องจากด้านบน",`<div class="gm-panel" data-animate><span class="gm-kick">FOUR ROOMS</span><h2>สี่ห้องในผังเดียว</h2></div><div class="gm-rooms" id="gmRooms" data-animate><button class="gm-room-btn" aria-label="ดูห้องโถงกลาง"><b>โถงกลาง</b>พื้นที่ 54 ตร.ม.</button><button class="gm-room-btn" aria-label="ดูห้องอ่าน"><b>ห้องอ่าน</b>พื้นที่ 31 ตร.ม.</button><button class="gm-room-btn" aria-label="ดูห้องประชุม"><b>ห้องประชุม</b>พื้นที่ 39 ตร.ม.</button><button class="gm-room-btn" aria-label="ดูห้องเก็บวัสดุ"><b>ห้องเก็บวัสดุ</b>พื้นที่ 24 ตร.ม.</button></div><p class="gm-say" id="gmRoomSay" data-animate>โถงกลาง 54 ตร.ม. อยู่ติดทางเข้าหลัก</p>`),
  s(6,"สามระดับผู้สนับสนุน",`<div class="gm-head" data-animate><span class="gm-kick">DONOR LEVELS</span><h2>นกสามตัว<br>แทนสามระดับ</h2></div><div class="gm-birdlab b1" data-animate><b>84 × 1</b><span>ตร.ม. · ผู้เริ่มต้น</span></div><div class="gm-birdlab b2" data-animate><b>8 × 3</b><span>ตร.ม. · ผู้ร่วมทาง</span></div><div class="gm-birdlab b3" data-animate><b>4 × 10</b><span>ตร.ม. · ผู้ค้ำจุน</span></div>`),
  s(7,"แผนรอยแตก",`<div class="gm-panel" data-animate><span class="gm-kick">MISSING TESSERAE</span><h2>รอยแตกยังเหลือให้ปิด</h2><b class="gm-big">8%</b><p>หนึ่งพันสี่ร้อยเจ็ดสิบสองชิ้นจากทั้งหมด 18,400 ชิ้น</p></div><div class="gm-mini" data-animate><b>ผนังส่วนที่ยังหาย</b><span>แนวรอยแตกไล่จากขอบซ้ายล่างไปขวาบน</span></div>`),
  s(8,"หนึ่งชิ้นสุดท้าย",`<div class="gm-panel" data-animate><span class="gm-kick">ONE LAST TILE</span><h2>หนึ่งชิ้น<br>ยังเป็นส่วนของผนัง</h2><p>เมื่อวางชิ้นสุดท้าย เรื่องของหอทองคำจึงครบหนึ่งรอบ</p></div>`),
 ].join("\n"),
 script:pack(liveJs+String.raw`
{
 const GO="#c8982f",LI="#efd58a",RE="#7a1f2b",TE="#2f6b6b",GR="#477b64",PA="#f4ead2",BG="#0f2438",DK="#081724";
 const $=i=>document.getElementById(i),GM={p:72,room:0},cache={};
 const hv=(x,y,k=0)=>{let n=Math.sin(x*127.1+y*311.7+k*74.7)*43758.5453;return n-Math.floor(n)};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const mix=(a,b,k)=>a+(b-a)*k;
 const poly=(p,x,y)=>{let a=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];if(((yi>y)!=(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))a=!a}return a};
 const segd=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],q=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-dx*q,y-a[1]-dy*q)};
 const pathd=(x,y,p)=>{let d=1e9;for(let i=1;i<p.length;i++)d=Math.min(d,segd(x,y,p[i-1],p[i]));return d};
 const tile=(c,q,shine)=>{const x=q.x!==undefined?q.x:q[0],y=q.y!==undefined?q.y:q[1],w=q.w!==undefined?q.w:q[2],h=q.h!==undefined?q.h:q[3],a=q.a!==undefined?q.a:(q[4]||0),col=q.col!==undefined?q.col:q[5];c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.fillRect(-w/2+1,-h/2+1,w-2,h-2);
  c.fillStyle="rgba(255,250,220,.18)";c.fillRect(-w/2+2,-h/2+2,w-4,1.3);
  c.fillStyle="rgba(0,0,0,.22)";c.fillRect(-w/2+2,h/2-3.5,w-4,1.6);
  if(shine){c.fillStyle="rgba(255,250,226,.42)";c.beginPath();c.moveTo(-w/2+2,-h/2+2);c.lineTo(-w/2+w*.34,-h/2+2);c.lineTo(-w/2+2,-h/2+h*.4);c.closePath();c.fill()}
  c.restore()};
 const wall=(c,t,lx=0)=>{const g=c.createLinearGradient(lx*1280,0,(1-lx)*1280,720);g.addColorStop(0,"#17364c");g.addColorStop(.48,BG);g.addColorStop(1,"#081522");c.fillStyle=g;c.fillRect(0,0,1280,720);
  c.fillStyle=DK;c.fillRect(0,0,1280,720);for(let y=0;y<720;y+=22)for(let x=((y/22|0)%2)*-11;x<1296;x+=22){const q=hv(x,y,2),s=x%8===0&&y%7===0;c.fillStyle=q>.83?"#174156":q<.24?"#0c2639":q<.52?"#123248":"#102c40";c.fillRect(x+1.2,y+1.2,19.6,19.6);if(s&&q>.6){c.fillStyle="rgba(239,213,138,"+(.12+.12*Math.sin(t*.8+q*8)).toFixed(3)+")";c.fillRect(x+2,y+2,18,18)}};
  c.save();c.globalAlpha=.04;c.fillStyle=LI;c.beginPath();c.moveTo(lx*1280-100,0);c.lineTo(lx*1280+150,0);c.lineTo(lx*1280+560,720);c.lineTo(lx*1280+310,720);c.closePath();c.fill();c.restore()};
 const plaster=(c,x,y,w,h,seed=1,side="r")=>{const a=[];a.push([x,y+4]);for(let i=1;i<9;i++){const q=i/8,yy=y+h*q;const jag=(hv(seed,i,8)-.5)*17;if(side==="r")a.push([x+w+jag,yy]);else a.push([x+jag,yy])}a.push([x+w,y+h-4]);a.push([x+w-5,y+h-10]);a.push([x,y+h-10]);c.save();c.beginPath();c.moveTo(a[0][0],a[0][1]);for(let i=1;i<a.length;i++)c.lineTo(a[i][0],a[i][1]);c.closePath();const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,"#eee2c8");g.addColorStop(.56,"#dfd0b4");g.addColorStop(1,"#cbb99a");c.fillStyle=g;c.fill();c.clip();
  for(let i=0;i<95;i++){const qx=x+hv(i,seed,3)*w,qy=y+hv(seed,i,4)*h;c.strokeStyle=i%4===0?"rgba(90,72,48,.16)":"rgba(255,250,230,.17)";c.lineWidth=i%4===0?1.2:.7;c.beginPath();c.moveTo(qx,qy);c.lineTo(qx+4+hv(i,7,seed)*15,qy+(hv(4,i,seed)-.5)*7);c.stroke()}
  for(let i=0;i<12;i++){const qx=x+hv(seed+9,i)*w,qy=y+hv(i,seed+11)*h;c.fillStyle="rgba(74,59,40,.12)";c.beginPath();c.ellipse(qx,qy,3+hv(i,3)*8,1+hv(i,6)*3,.4,0,7);c.fill()}c.restore()};
 const plasterTop=(c,x,y,w,h,seed)=>{const pts=[[x,y+4]];for(let i=1;i<10;i++)pts.push([x+w*(i/10),y+4+Math.sin(i*1.7+seed)*8]);pts.push([x+w,y+h]);pts.push([x+6,y+h]);pts.push([x,y+h-8]);c.save();c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,"#eee2c8");g.addColorStop(1,"#cfbd9d");c.fillStyle=g;c.fill();c.clip();for(let i=0;i<70;i++){const qx=x+hv(i,seed)*w,qy=y+hv(seed,i)*h;c.fillStyle=i%3?"rgba(255,248,226,.14)":"rgba(87,69,44,.12)";c.fillRect(qx,qy,4+hv(i,9)*14,1.2)}c.restore()};
 const tg=(x,y,w,h,a,col,k=0)=>[x,y,w,h,a,col,k];
 const leaf=(c,q,visible,outline)=>{const a=q[4],x=q[0],y=q[1],len=q[2],wid=q[3];c.save();c.translate(x,y);c.rotate(a);if(!visible){c.strokeStyle="rgba(74,103,81,.27)";c.lineWidth=1.2;c.beginPath();c.moveTo(-len/2,0);c.quadraticCurveTo(0,-wid/2,len/2,0);c.quadraticCurveTo(0,wid/2,-len/2,0);c.stroke();c.restore();return}
  c.fillStyle=outline;c.beginPath();c.moveTo(-len/2,0);c.quadraticCurveTo(0,-wid/2,len/2,0);c.quadraticCurveTo(0,wid/2,-len/2,0);c.closePath();c.fill();c.fillStyle=q[5];c.beginPath();c.moveTo(-len/2+1.8,0);c.quadraticCurveTo(0,-wid/2+1.8,len/2-1.8,0);c.quadraticCurveTo(0,wid/2-1.8,-len/2+1.8,0);c.closePath();c.fill();c.fillStyle="rgba(255,248,214,.33)";c.fillRect(-len*.2,-wid*.17,len*.35,1.3);c.restore()};
 const ellHit=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
 const segHit=(x,y,a,b,r)=>segd(x,y,a,b)<=r;
 const deerHit=(x,y,bx,by,bw,bh,flip)=>{
  let u=(x-bx)/bw,v=(y-by)/bh;if(flip)u=1-u;if(u<0||u>1||v<0||v>1)return false;
  const body=ellHit(u,v,.46,.60,.255,.135),neck=poly([[.58,.50],[.72,.31],[.83,.34],[.77,.61],[.57,.70]],u,v),head=poly([[.73,.29],[.86,.25],[.97,.32],[.90,.39],[.75,.39]],u,v);
  const ear1=poly([[.77,.27],[.76,.15],[.83,.27]],u,v),ear2=poly([[.85,.27],[.89,.16],[.92,.30]],u,v);
  const antler=segHit(u,v,[.79,.25],[.75,.05],.016)||segHit(u,v,[.75,.12],[.66,.03],.013)||segHit(u,v,[.87,.26],[.91,.06],.016)||segHit(u,v,[.91,.13],[.98,.04],.013);
  const legs=segHit(u,v,[.34,.67],[.29,.96],.034)||segHit(u,v,[.42,.68],[.39,.99],.034)||segHit(u,v,[.55,.67],[.58,.98],.034)||segHit(u,v,[.63,.63],[.70,.96],.034);
  const tail=poly([[.23,.54],[.08,.66],[.13,.76],[.30,.66]],u,v);
  return body||neck||head||ear1||ear2||antler||legs||tail;
 };
 const coverTiles=(()=>{
  const A=[],cell=10,map=new Map(),centers=[[640,185,78],[560,205,68],[720,205,68],[495,250,58],[585,270,68],[695,270,68],[785,250,58],[645,275,74],[530,160,58],[750,160,58]];
  const branches=[[[640,320],[575,270],[520,235]],[[640,310],[620,240],[600,190]],[[645,310],[700,260],[750,205]],[[650,325],[725,290],[785,245]],[[642,285],[665,225]]];
  for(let y=0;y<426;y+=cell)for(let x=80;x<1200;x+=cell){
   const xx=x+cell/2,yy=y+cell/2,dx=xx-640,dy=yy-426,rr=Math.hypot(dx,dy);if(rr>540||dy>0)continue;
   const ix=Math.round((x-80)/cell),iy=Math.round(y/cell);let kind=0,cluster=0;
   const tx=640+8*Math.sin((397-yy)/40),tw=10+(397-yy)*.062;if(yy>=230&&yy<=398&&Math.abs(xx-tx)<tw)kind=3;
   for(const br of branches)if(pathd(xx,yy,br)<7)kind=3;
   for(let i=0;i<centers.length;i++){const q=centers[i];if(ellHit(xx,yy,q[0],q[1],q[2],q[2]*.74)){kind=4;cluster=i;break}}
   if(deerHit(xx,yy,215,205,190,200,false))kind=5;else if(deerHit(xx,yy,875,205,190,200,true))kind=6;
   const sunR=Math.hypot(xx-640,yy-126),ang=Math.atan2(yy-126,xx-640),phase=(((ang+Math.PI)%(Math.PI/8)))/(Math.PI/8);if(sunR<=50)kind=1;else if(sunR>54&&sunR<110&&phase<.5)kind=2;
   if(yy>=404)kind=7;else if(rr>526)kind=8;
   map.set(ix+','+iy,{x:xx,y:yy,kind,cluster,ph:Math.floor(hv(x,y,5)*31)});
  }
  const at=(ix,iy)=>map.get(ix+','+iy);
  for(const q of map.values()){
   if(q.kind===0){let near=false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=at(Math.round((q.x-85)/cell),Math.round((q.y-5)/cell)+j);if(n&&n.kind>=1&&n.kind<=6)near=true}if(near)q.kind=9}
  }
  for(const q of map.values()){
   let col=(Math.floor(q.x/cell)+Math.floor(q.y/cell))%2?'#12364b':'#0e2d42';
   if(q.kind===1)col=q.ph%3?LI:GO;
   else if(q.kind===2)col=(Math.floor(Math.atan2(q.y-126,q.x-640)/(Math.PI/8))+32)%2?LI:GO;
   else if(q.kind===3)col=q.ph%3?RE:GO;
   else if(q.kind===4)col=[GR,TE,GO,'#3e7564'][q.cluster%4];
   else if(q.kind===5)col=GO;
   else if(q.kind===6)col=LI;
   else if(q.kind===7)col=(Math.floor(q.x/20)%3===0)?RE:((Math.floor(q.x/20)%3===1)?GO:LI);
   else if(q.kind===8)col=(Math.floor((Math.atan2(q.y-426,q.x-640)+Math.PI)/(Math.PI/16))%2)?GO:DK;
   else if(q.kind===9)col=DK;
   A.push([q.x,q.y,8.8,8.8,(hv(q.x,q.y)-.5)*.08,col,q.ph]);
  }
  return A;
 })();
 const numberTiles=(()=>{
  const A=[],M={"1":["00100","01100","00100","00100","00100","00100","11111"],"8":["01110","10001","10001","01110","10001","10001","01110"],"4":["00010","00110","01010","10010","11111","00010","00010"],"0":["01110","10001","10011","10101","11001","10001","01110"],",":["00000","00000","00000","00000","00100","00100","01000"]};
  const text="18,400",cell=21,x0=480,y0=252,adv=119,lit=(ci,q,r)=>q>=0&&q<5&&r>=0&&r<7&&M[text[ci]][r][q]==="1";
  for(let ci=0;ci<text.length;ci++)for(let r=-1;r<=7;r++)for(let q=-1;q<=5;q++){
   let on=lit(ci,q,r),edge=false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(lit(ci,q+i,r+j))edge=true;
   const x=x0+ci*adv+(q+.5)*cell,y=y0+(r+.5)*cell;let col=on?[LI,GO,LI,GO,LI,GO][ci]:edge?DK:(hv(x,y)>.5?"#15384d":"#102d42");
   A.push([x,y,17.4,17.4,(hv(x,y)-.5)*.08,col,Math.floor(hv(x,y,3)*29)]);
  }
  return A;
 })();
 const branchDefs=[[[885,450],[800,392],[720,330],[650,248]],[[885,430],[860,350],[840,250],[800,168]],[[892,420],[940,350],[1000,296],[1040,208]],[[900,438],[1010,390],[1110,350],[1180,288]],[[884,380],[900,300],[920,218]],[[800,392],[760,320],[744,250]],[[940,350],[960,270],[990,190]],[[1010,390],[1065,315],[1090,242]]];
 const clusterDefs=[[646,244,62,48,1],[716,244,60,46,2],[790,182,62,46,3],[865,145,58,42,4],[930,206,60,46,5],[1002,170,60,44,6],[1064,214,60,44,7],[1140,246,62,46,8],[1186,302,58,44,9],[1106,366,62,48,10],[1010,338,62,48,11],[898,300,66,50,12]];
 const treeParts=(()=>{
  const A=[];
  for(let y=620;y>=382;y-=10){const t=(620-y)/238,cx=886+16*Math.sin(t*2.8),ww=mix(50,15,t),n=Math.max(2,Math.round(ww/9)),step=ww/n;for(let i=0;i<n;i++){const x=cx-ww/2+step*(i+.5);A.push({x,y,w:10.5,h:10.5,a:.06+(hv(x,y)-.5)*.08,col:hv(x,y,3)>.64?GO:TE,order:.01+.072*t,kind:"tile",ph:Math.floor(hv(x,y)*31)})}}
  for(const p of branchDefs)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/9),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let q=0;q<=n;q++){const k=q/n,x=mix(a[0],b[0],k),y=mix(a[1],b[1],k),ww=mix(13,5,k);A.push({x,y,w:ww,h:9.5,a:ang+(hv(x,y)-.5)*.08,col:hv(x,y,4)>.64?RE:GO,order:.075+(i-1)*.009+k*.009,kind:"tile",ph:Math.floor(hv(x,y)*31)})}}
  return A;
 })();
 const crownClusters=clusterDefs.map((d,i)=>{
  const [cx,cy,rx,ry,seed]=d,leaves=[],fruits=[];
  for(let j=0;j<46;j++){
   const ring=Math.sqrt((j+.5)/46)*.93,ang=j*2.399963+seed*.91;
   const x=cx+Math.cos(ang)*rx*ring,y=cy+Math.sin(ang)*ry*ring;
   const a=Math.atan2(Math.sin(ang)*ry,Math.cos(ang)*rx)+Math.PI/2+(hv(x,y,5)-.5)*.38;
   const col=[GR,TE,GO,GR][(j+i*2)%4];
   leaves.push([x,y,17+hv(x,y,8)*5,8.5+hv(x,y,10)*2.5,a,col]);
  }
  for(let j=0;j<3;j++){
   const ang=j*2.094+seed*.67,ring=.25+.24*hv(seed,j,6),x=cx+Math.cos(ang)*rx*ring,y=cy+Math.sin(ang)*ry*ring;
   fruits.push({x,y,a:hv(x,y,4)*1.2-.6,ph:Math.floor(hv(x,y,9)*31)});
  }
  return {x:cx,y:cy,rx,ry,rot:(hv(cx,cy,2)-.5)*.13,seed,leaves,fruits,start:.10+i*.075,span:.075};
 });
 const pencilCluster=(c,q)=>{
  c.save();c.strokeStyle="rgba(72,85,69,.25)";c.lineWidth=1.6;c.setLineDash([7,5]);
  c.beginPath();c.ellipse(q.x,q.y,q.rx*.80,q.ry*.84,q.rot,0,7);c.stroke();c.setLineDash([]);
  for(let j=0;j<5;j++)leaf(c,q.leaves[(j*9+q.seed)%q.leaves.length],false,"rgba(74,103,81,.27)");
  c.restore();
 };
 const birdShape=(u,v)=>{
  const body=ellHit(u,v,.47,.52,.24,.155),neck=poly([[.57,.47],[.64,.35],[.72,.31],[.77,.43],[.70,.59],[.57,.62]],u,v),head=ellHit(u,v,.74,.305,.094,.089),beak=poly([[.815,.285],[.94,.32],[.82,.35]],u,v),wing=poly([[.30,.45],[.48,.38],[.65,.47],[.61,.60],[.45,.64],[.30,.56]],u,v),tail=poly([[.06,.43],[.32,.44],[.34,.50],[.29,.55],[.07,.56]],u,v);
  const legs=segHit(u,v,[.43,.64],[.42,.92],.020)||segHit(u,v,[.55,.64],[.56,.91],.020),feet=segHit(u,v,[.36,.92],[.48,.92],.018)||segHit(u,v,[.52,.91],[.64,.91],.018),eye=Math.hypot((u-.785)/.018,(v-.29)/.016)<=1;
  return {inside:body||neck||head||beak||wing||tail||legs||feet,wing,eye};
 };
 const makeBird=(ox,oy,w,h,body,wing,seed)=>{
  const A=[],cell=12,cols=Math.ceil(w/cell),rows=Math.ceil(h/cell),cw=w/cols,ch=h/rows,grid=new Map();
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const u=(k+.5)/cols,v=(r+.5)/rows,q=birdShape(u,v);if(q.inside)grid.set(k+','+r,{k,r,x:k*cw,y:r*ch,u,v,q})}
  const tw=cw*.86,th=ch*.86;
  for(const q of grid.values()){let col=q.q.wing?wing:body;if(q.q.eye)col=DK;A.push([ox+q.x+cw/2,oy+q.y+ch/2,tw,th,(hv(q.x,q.y,seed)-.5)*.04,col,Math.floor(hv(q.x,q.y,seed)*31)])}
  return A;
 };
 const birdLayout=[{x:370,y:100,w:230,h:208,body:GO,wing:RE,seed:2},{x:660,y:100,w:230,h:208,body:TE,wing:LI,seed:3},{x:950,y:100,w:230,h:208,body:RE,wing:GO,seed:1}];
 const birds=birdLayout.map(b=>makeBird(b.x,b.y,b.w,b.h,b.body,b.wing,b.seed));
 const bandData=[[0,238,62,13,2.1,0],[1,312,54,8,3.1,1],[2,387,68,20,1.7,2],[3,468,58,10,2.7,3],[4,550,64,15,2.2,4]].flatMap(b=>{const A=[],row=b[0],y0=b[1],bh=b[2],amp=b[3],fr=b[4],ph=b[5];for(let x=346;x<1252;x+=15){const u=(x-342)/908,Y=y0+Math.sin(u*Math.PI*fr+ph)*amp,der=Math.cos(u*Math.PI*fr+ph)*amp*Math.PI*fr/864,ang=Math.atan2(der,1);for(let j=0;j<Math.ceil(bh/14);j++){const yy=Y-7+j*14;let col=GO;if(row===0)col=Math.sin(x*.032)>0?TE:LI;else if(row===1)col=((Math.floor(x/15)+j)%4<2)?GO:RE;else if(row===2)col=j===1?LI:TE;else if(row===3)col=(Math.sin(x*.055+j)%3<1)?RE:GO;else col=((Math.floor(x/15)+j)%5===0)?LI:GO;A.push([x+7,yy,12.8,12.2,ang,col,Math.floor(hv(x,yy,row)*29)])}}return A});
 const roomData=(()=>{const A=[];for(let r=0;r<30;r++)for(let q=0;q<42;q++){const x=430+q*17+8.5,y=98+r*17+8.5,cx=773+17*Math.sin((y-98)/85),cy=353+14*Math.sin((x-430)/122);if(Math.abs(x-cx)<9||Math.abs(y-cy)<9)continue;const room=(y<cy?0:2)+(x<cx?0:1);A.push([x,y,14.5,14.5,(hv(q,r)-.5)*.08,room,Math.floor(hv(q,r)*31)])}return A})();
 const crackDefs=[[[445,594],[578,548],[684,473],[788,408],[875,329],[943,259],[1044,180],[1205,104]],[[684,473],[700,386],[690,306],[738,221]],[[875,329],[978,354],[1080,306],[1188,241]],[[684,473],[744,518],[835,548],[938,541]],[[943,259],[912,177],[876,120]]];
 const crackTiles=(()=>{const A=[],x0=426,y0=82,cell=18;for(let r=0;r<31;r++)for(let q=0;q<45;q++){const x=x0+q*cell+9,y=y0+r*cell+9,d=Math.min.apply(null,crackDefs.map(p=>pathd(x,y,p)));A.push({x,y,w:15.5,h:15.5,a:(hv(q,r)-.5)*.10,d,ph:Math.floor(hv(q,r)*31),col:hv(q,r,5)>.76?GO:hv(q,r,7)>.55?TE:"#173a50"})}A.sort((a,b)=>a.d-b.d);const cut=Math.floor(A.length*.08);A.forEach((q,i)=>q.miss=i<cut);return A})();
 const drawList=(c,A,t,speed=1.2)=>{for(const q of A){let sh=false;if(q.length===7&&q[6]!==undefined)sh=((q[6]+Math.floor(t*speed))%37)===0;else if(q.ph!==undefined)sh=((q.ph+Math.floor(t*speed))%37)===0;tile(c,q,sh)}};
 const scenes={
  1(c,t){let base=cache.c1;if(!base){base=document.createElement("canvas");base.width=1280;base.height=720;const b=base.getContext("2d");wall(b,0,.18);plaster(b,-12,426,1300,206,11,"r");for(let y=636;y<660;y+=12)for(let x=0;x<1280;x+=16){const yy=y+Math.sin(x*.035)*3;tile(b,[x+7,yy+5,13,11,.05,((Math.floor(x/16)+Math.floor(y/12))%4<2)?GO:LI,0],false)}b.strokeStyle="rgba(4,13,21,.52)";b.lineWidth=18;b.beginPath();b.arc(640,426,552,Math.PI,Math.PI*2);b.stroke();drawList(b,coverTiles,0,0);const sg=b.createRadialGradient(640,126,12,640,126,176);sg.addColorStop(0,"rgba(255,244,205,.18)");sg.addColorStop(.45,"rgba(239,213,138,.07)");sg.addColorStop(1,"rgba(239,213,138,0)");b.save();b.globalCompositeOperation="lighter";b.fillStyle=sg;b.fillRect(450,0,380,300);b.restore();b.fillStyle="rgba(2,8,13,.24)";b.fillRect(0,414,1280,12);b.strokeStyle="rgba(255,248,226,.34)";b.lineWidth=2;b.beginPath();b.moveTo(0,430);b.lineTo(1280,430);b.stroke();b.strokeStyle="rgba(239,213,138,.74)";b.lineWidth=4;b.beginPath();b.arc(640,426,540,Math.PI,Math.PI*2);b.stroke();cache.c1=base}c.drawImage(base,0,0);const q=((t*.38)%1);c.save();c.globalCompositeOperation="lighter";const g=c.createLinearGradient(120+q*900,0,250+q*900,0);g.addColorStop(0,"rgba(255,244,205,0)");g.addColorStop(.5,"rgba(255,244,205,.14)");g.addColorStop(1,"rgba(255,244,205,0)");c.fillStyle=g;c.fillRect(100,0,1100,424);c.restore()},
  2(c,t){wall(c,t,.82);plaster(c,-10,80,400,574,22,"r");for(let k=0;k<3;k++){const y=k===0?128:k===1?186:446;for(let x=414;x<1254;x+=17)tile(c,[x+8,y+4+Math.sin(x*.018+k)*4,14,12,.04,((x/17|0)+k)%3?TE:GO,Math.floor(hv(x,y,k)*31)],((Math.floor(hv(x,y,k)*31)+Math.floor(t*1.1))%41)===0)}
   c.fillStyle="rgba(2,9,15,.58)";c.fillRect(456,236,748,184);c.strokeStyle="rgba(239,213,138,.34)";c.lineWidth=3;c.strokeRect(460,240,740,176);c.strokeStyle="rgba(255,250,225,.12)";c.lineWidth=1;c.strokeRect(465,245,730,166);const g=c.createLinearGradient(456,236,1204,420);g.addColorStop(0,"rgba(239,213,138,.16)");g.addColorStop(.52,"rgba(15,36,56,0)");g.addColorStop(1,"rgba(0,0,0,.28)");c.fillStyle=g;c.fillRect(456,236,748,184);
   for(const q of numberTiles){c.fillStyle="rgba(3,10,17,.42)";c.fillRect(q[0]-q[2]/2+5,q[1]-q[3]/2+7,q[2],q[3])}drawList(c,numberTiles,t,1.1);for(let k=0;k<9;k++){const x=1214-Math.cos(k*.72)*18,y=328+Math.sin(k*.72)*18;c.fillStyle=k%2?GO:RE;c.fillRect(x-5,y-5,10,10)}},
  3(c,t){wall(c,t,.2);plaster(c,-10,80,504,574,33,"r");plaster(c,556,82,722,566,31,"r");c.strokeStyle="rgba(71,123,100,.16)";c.lineWidth=2;for(const p of branchDefs){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()}
   for(const q of crownClusters){const local=clamp((GM.p/100-q.start)/q.span,0,1);if(local<1)pencilCluster(c,q)}
   for(const q of treeParts){if(q.order<=GM.p/100){c.save();c.translate(q.x+5,q.y+6);c.rotate(q.a);c.fillStyle="rgba(3,11,18,.26)";c.fillRect(-q.w/2+1,-q.h/2+1,q.w-2,q.h-2);c.restore();tile(c,q,((q.ph+Math.floor(t*1.1))%37)===0)}else{c.save();c.translate(q.x,q.y);c.rotate(q.a);c.strokeStyle="rgba(112,83,39,.26)";c.strokeRect(-q.w/2,-q.h/2,q.w,q.h);c.restore()}}
   for(const cl of crownClusters){const local=clamp((GM.p/100-cl.start)/cl.span,0,1);for(let j=0;j<cl.leaves.length;j++){if(local<=(j+.5)/cl.leaves.length*.84)continue;const q=cl.leaves[j];c.fillStyle="rgba(3,11,18,.20)";c.beginPath();c.ellipse(q[0]+4,q[1]+5,q[2]*.48,q[3]*.62,q[4],0,7);c.fill();leaf(c,q,true,"rgba(15,36,56,.78)");if((j*7+Math.floor(hv(q[0],q[1])*31)+Math.floor(t*1.3))%37===0){c.save();c.translate(q[0],q[1]);c.rotate(q[4]);c.fillStyle="rgba(255,248,208,.46)";c.fillRect(-2,-2,6,2);c.restore()}}for(let j=0;j<cl.fruits.length;j++){if(local<.82+j*.052)continue;const q=cl.fruits[j];c.fillStyle="rgba(3,11,18,.28)";c.beginPath();c.arc(q.x+4,q.y+5,7,0,7);c.fill();c.fillStyle="rgba(15,36,56,.82)";c.beginPath();c.arc(q.x,q.y,7,0,7);c.fill();c.fillStyle=RE;c.beginPath();c.arc(q.x,q.y,5.2,0,7);c.fill();c.fillStyle="rgba(255,244,212,.76)";c.beginPath();c.arc(q.x-1.5,q.y-1.8,1.5,0,7);c.fill()}}
   if(GM.p===100){c.strokeStyle="rgba(239,213,138,.44)";c.lineWidth=2;c.beginPath();c.moveTo(574,582);c.quadraticCurveTo(842,690,1206,572);c.stroke()}},
  4(c,t){wall(c,t,.48);plaster(c,-12,80,360,574,44,"r");plasterTop(c,684,62,602,158,47);for(const b of [[0,238,62,13,2.1,0],[1,312,54,8,3.1,1],[2,387,68,20,1.7,2],[3,468,58,10,2.7,3],[4,550,64,15,2.2,4]]){c.strokeStyle="rgba(2,8,13,.32)";c.lineWidth=b[2]+12;c.lineCap="butt";c.beginPath();for(let x=342;x<=1252;x+=9){const u=(x-342)/908,y=b[1]+Math.sin(u*Math.PI*b[4]+b[5])*b[3]+6;x===360?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.strokeStyle="#07131f";c.lineWidth=b[2]+6;c.lineCap="butt";c.beginPath();for(let x=342;x<=1252;x+=9){const u=(x-342)/908,y=b[1]+Math.sin(u*Math.PI*b[4]+b[5])*b[3];x===360?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.strokeStyle="rgba(255,248,222,.16)";c.lineWidth=2;c.beginPath();for(let x=342;x<=1252;x+=12){const u=(x-342)/908,y=b[1]-b[2]/2+Math.sin(u*Math.PI*b[4]+b[5])*b[3]-2;x===360?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.strokeStyle="rgba(122,31,43,.55)";c.lineWidth=3;c.beginPath();for(let x=342;x<=1252;x+=12){const u=(x-342)/908,y=b[1]-b[2]/2+Math.sin(u*Math.PI*b[4]+b[5])*b[3]+2;x===360?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}drawList(c,bandData,t,1)},
  5(c,t){wall(c,t,.8);plaster(c,-12,80,414,574,55,"r");c.fillStyle="rgba(2,9,15,.42)";c.fillRect(428,94,834,566);c.fillStyle=DK;c.fillRect(414,80,848,574);c.strokeStyle="#07131f";c.lineWidth=12;c.strokeRect(414,80,848,574);for(const q of roomData){const x=q[0],y=q[1],room=q[5],sel=room===GM.room;let col;if(sel){const pal=room===0?[GO,LI]:room===1?[GR,TE]:room===2?[RE,"#9f3547"]:[LI,GO];col=pal[Math.floor(hv(x,y,4)*2)]}else col=hv(x,y,6)>.52?"#173a50":"#102b40";tile(c,[x,y,15.4,15.4,q[4],col,q[6]],((q[6]+Math.floor(t*1.15))%33)===0&&sel)}const glowX=GM.room===1?620:GM.room===2?620:950,glowY=GM.room===0?353:GM.room===3?548:353;const rg=c.createRadialGradient(glowX,glowY,10,glowX,glowY,310);rg.addColorStop(0,"rgba(239,213,138,.12)");rg.addColorStop(1,"rgba(239,213,138,0)");c.save();c.globalCompositeOperation="lighter";c.fillStyle=rg;c.fillRect(420,86,836,562);c.restore();c.fillStyle="rgba(2,8,13,.34)";c.fillRect(424,90,6,554);c.fillRect(1242,90,6,554);c.fillStyle="rgba(239,213,138,.42)";c.fillRect(426,92,2,550);c.fillRect(1244,92,2,550);const cx=773,cy=353;c.strokeStyle=GM.room===0?LI:"rgba(239,213,138,.28)";c.lineWidth=5;c.beginPath();c.moveTo(cx,96);c.bezierCurveTo(cx+22,220,cx-20,480,cx,638);c.moveTo(428,cy);c.bezierCurveTo(600,cy+18,950,cy-18,1260,cy);c.stroke();c.fillStyle=RE;c.beginPath();c.arc(cx,cy,15,0,7);c.fill();c.strokeStyle=LI;c.lineWidth=3;c.beginPath();c.arc(cx,cy,23,0,7);c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;c.fillStyle=i%2?GO:LI;c.fillRect(cx+Math.cos(a)*34-3,cy+Math.sin(a)*34-3,6,6)}for(let i=0;i<8;i++){const x=474+i*17;tile(c,[x,618,13,11,.12,i%2?LI:GO,i],((i+Math.floor(t*1.2))%17)===0)}c.strokeStyle="rgba(239,213,138,.42)";c.lineWidth=3;c.strokeRect(420,86,836,562)},
  6(c,t){wall(c,t,.4);plaster(c,-10,80,370,402,66,"r");plasterTop(c,0,486,1280,166,68);c.fillStyle="rgba(2,9,15,.34)";c.fillRect(370,82,880,404);
   for(let i=0;i<birdLayout.length;i++){const px=birdLayout[i].x-8,pw=birdLayout[i].w+16;for(let x=px;x<px+pw;x+=15)tile(c,[x+7,304,13,10,.02,i===0?GO:i===1?TE:LI,Math.floor(hv(x,i,7)*31)],((Math.floor(hv(x,i,7)*31)+Math.floor(t*1.2))%37)===0);c.fillStyle="rgba(2,8,13,.28)";c.fillRect(px,312,pw,6)}
   for(let i=0;i<birds.length;i++){for(const q of birds[i]){c.fillStyle="rgba(2,9,15,.28)";c.fillRect(q[0]-q[2]/2+6,q[1]-q[3]/2+8,q[2],q[3])}drawList(c,birds[i],t,1.05);
    for(let k=0;k<7;k++){const q=birds[i][Math.min(birds[i].length-1,(i*83+k*29)%birds[i].length)];if((Math.floor(t*1.25)+q[6]+k)%31===0){c.fillStyle="rgba(255,250,222,.46)";c.fillRect(q[0]-3,q[1]-2,6,2)}}}
   c.strokeStyle="rgba(239,213,138,.34)";c.lineWidth=3;c.beginPath();c.moveTo(374,470);c.lineTo(1248,470);c.stroke()},
  7(c,t){wall(c,t,.15);plaster(c,-12,80,444,574,77,"r");c.fillStyle="rgba(2,8,13,.45)";c.fillRect(432,94,812,558);c.fillStyle="#897258";c.beginPath();c.moveTo(420,82);c.lineTo(1248,82);c.lineTo(1216,640);c.lineTo(420,640);c.closePath();c.fill();for(const q of crackTiles){if(q.miss){c.fillStyle="rgba(6,16,24,.55)";c.fillRect(q.x-8.6,q.y-6,16.2,16.4);c.fillStyle=(q.ph%4?RE:"#5f1820");c.fillRect(q.x-7.2,q.y-7.2,14.2,14.2);c.fillStyle="rgba(239,213,138,.15)";c.fillRect(q.x-6,q.y-6,11,2)}else{if(q.d<56){c.fillStyle="rgba(2,8,13,.28)";c.fillRect(q.x-5.5,q.y-5.5,15.5,15.5)}tile(c,[q.x,q.y,q.w,q.h,q.a,q.col,q.ph],((q.ph+Math.floor(t*1.3))%37)===0)}}c.strokeStyle="rgba(239,213,138,.20)";c.lineWidth=2;c.lineCap="round";for(const p of crackDefs){c.beginPath();c.moveTo(p[0][0]+2,p[0][1]+2);for(let i=1;i<p.length;i++)c.lineTo(p[i][0]+2,p[i][1]+2);c.stroke()}c.strokeStyle="#2a1418";c.lineWidth=5;c.lineCap="round";for(const p of crackDefs){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()}c.lineCap="butt"},
  8(c,t){wall(c,t,.68);plaster(c,-12,80,718,574,88,"r");const x=1010,y=360,w=382,h=382,rot=-.07+.008*Math.sin(t*.55);const warm=c.createRadialGradient(x-42,y-62,8,x-42,y-62,320);warm.addColorStop(0,"rgba(255,244,205,.18)");warm.addColorStop(1,"rgba(239,213,138,0)");c.save();c.globalCompositeOperation="lighter";c.fillStyle=warm;c.fillRect(680,40,600,640);c.restore();const shg=c.createRadialGradient(x+20,y+34,25,x+20,y+34,290);shg.addColorStop(0,"rgba(0,0,0,.45)");shg.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=shg;c.beginPath();c.ellipse(x+22,y+48,290,174,rot,0,7);c.fill();c.save();c.translate(x+22,y+36);c.rotate(rot);c.fillStyle="rgba(0,0,0,.34)";c.fillRect(-w/2,-h/2,w,h);c.fillStyle="rgba(0,0,0,.22)";c.beginPath();c.ellipse(0,h*.58,w*.52,24,0,0,7);c.fill();c.restore();c.save();c.translate(x,y);c.rotate(rot);
   const gs=c.createLinearGradient(-w/2,-h/2,w/2,h/2);gs.addColorStop(0,LI);gs.addColorStop(.34,GO);gs.addColorStop(.75,"#9b711f");gs.addColorStop(1,"#6d4c14");c.fillStyle="#4e3711";c.beginPath();c.moveTo(w/2,-h/2);c.lineTo(w/2+28,-h/2+18);c.lineTo(w/2+28,h/2+18);c.lineTo(w/2,h/2);c.closePath();c.fill();c.fillStyle="#6f5117";c.beginPath();c.moveTo(-w/2,h/2);c.lineTo(w/2,h/2);c.lineTo(w/2+28,h/2+18);c.lineTo(-w/2+20,h/2+18);c.closePath();c.fill();
   c.beginPath();c.moveTo(-w/2+8,-h/2);c.lineTo(w/2-18,-h/2);c.lineTo(w/2-4,-h/2+12);c.lineTo(w/2,-h/2+20);c.lineTo(w/2,h/2-8);c.lineTo(w/2-8,h/2);c.lineTo(-w/2+28,h/2);c.lineTo(-w/2+15,h/2-9);c.lineTo(-w/2,-h/2+28);c.lineTo(-w/2+10,-h/2+10);c.closePath();c.fillStyle=gs;c.fill();c.save();c.clip();const sx=-w+((t*.34)%1)*w*2;const gl=c.createLinearGradient(sx-70,0,sx+70,0);gl.addColorStop(0,"rgba(255,255,235,0)");gl.addColorStop(.5,"rgba(255,255,235,.42)");gl.addColorStop(1,"rgba(255,255,235,0)");c.fillStyle=gl;c.fillRect(-w/2,-h/2,w,h);for(let i=0;i<34;i++){const px=-w/2+hv(i,3)*w,py=-h/2+hv(3,i)*h;c.fillStyle=i%3?"rgba(255,244,196,.12)":"rgba(77,48,12,.12)";c.beginPath();c.ellipse(px,py,5+hv(i,9)*12,2+hv(i,5)*5,hv(i,7)*3,0,7);c.fill()}c.restore();
   c.strokeStyle="rgba(255,249,220,.72)";c.lineWidth=4;c.beginPath();c.moveTo(-w/2+10,-h/2+10);c.lineTo(-w/2+10,-h/2+36);c.moveTo(-w/2+10,-h/2+10);c.lineTo(-w/2+42,-h/2+10);c.stroke();c.strokeStyle="rgba(56,36,8,.62)";c.lineWidth=5;c.beginPath();c.moveTo(-w/2+20,h/2-7);c.lineTo(w/2-10,h/2-7);c.moveTo(w/2-7,-h/2+24);c.lineTo(w/2-7,h/2-8);c.stroke();c.strokeStyle="rgba(255,248,210,.32)";c.lineWidth=2;c.strokeRect(-w/2+13,-h/2+13,w-28,h-28);c.restore()}
 };
 live.canvas(".gm-scene",function(c,w,h,t){const n=+c.canvas.dataset.scene;c.save();c.scale(w/1280,h/720);scenes[n](c,t);c.restore()},{rest:4});
 const redraw=n=>document.querySelectorAll('.gm-scene[data-scene="'+n+'"]').forEach(c=>{if(live.still()&&c.redraw)c.redraw()});
 live.drag("#gmLay",{label:"ความคืบหน้าการเรียงเทสเซอรี",min:0,max:100,step:1,value:72,text:v=>v+" เปอร์เซ็นต์",input(v){GM.p=v;const tiles=Math.round(184*v),sqm=(148*v/100).toFixed(1),don=Math.round(96*v/100);$("gmLay").style.setProperty("--p",v+"%");$("gmPct").textContent=v+"%";$("gmTiles").textContent=tiles.toLocaleString("en-US");$("gmSqm").textContent=sqm+" ตร.ม.";$("gmDonors").textContent=don+" คน";redraw(3);live.say("เรียงแล้ว "+v+" เปอร์เซ็นต์ "+tiles+" ชิ้น "+sqm+" ตารางเมตร "+don+" คน")}});
 const rooms=["โถงกลาง 54 ตร.ม. อยู่ติดทางเข้าหลัก","ห้องอ่าน 31 ตร.ม. รับแสงจากช่องเหนือประตู","ห้องประชุม 39 ตร.ม. อยู่ตรงข้ามห้องอ่าน","ห้องเก็บวัสดุ 24 ตร.ม. ควบคุมความชื้นทั้งปี"];
 live.pick("#gmRooms",function(i){GM.room=i;$("gmRoomSay").textContent=rooms[i];redraw(5);live.say(rooms[i])},0);
}
`)};
