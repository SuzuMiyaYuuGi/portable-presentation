// Lighthouse — HARBOUR & KEEL: one dark coast, one lamp, one beam that reveals what it touches.
// Plan (1280x660 stage, 1280x720 canvas): 1 cover tower right+beam left over lit mist+title 106px;
// 2 rocks far tower right, wet lit cliff x0..560 with 4 threats, 4 sea rocks at 600/806/1004/742, rain;
// 3 beam close tower left (110,792,640px), brass dial 56,474, 5 ships 563..984 x 501..238, moving caption;
// 4 section cut-away tower x378 y52..648 (lantern/dome, 5 rooms, masonry, stair, gears), lit mist right;
// 5 lens Fresnel section left (392,330), prisms+rays, beams right to mist+copy; 6 logbook on desk, 7 tabs,
// porthole weather, desk items; 7 full-slide sea chart, beam from 1202,52 lights copy swath;
// 8 dawn, lamp off, tower right+sun 792,436, gulls, dawn mist left carrying title 100px.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";
const tightCss=t=>t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").replace(/\s*([{};,>])\s*/g,"$1").replace(/:\s+/g,":").replace(/;}/g,"}").trim();
const tightJs=t=>{t=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/^\s*\/\/.*$/gm,"");let o="",q="",esc=0,re=0,cls=0;const open=/[(=,:;!?&|{}[\]]$/;for(let i=0;i<t.length;i++){const ch=t[i],nx=t[i+1];if(q){o+=ch;if(esc)esc=0;else if(ch==="\\")esc=1;else if(ch===q)q="";continue}if(re){o+=ch;if(esc)esc=0;else if(ch==="\\")esc=1;else if(ch==="[")cls=1;else if(ch==="]")cls=0;else if(ch==="/"&&!cls){re=0;while(/[a-z]/i.test(t[i+1]||""))o+=t[++i]}continue}if(ch==="'"||ch==='"'||ch==="`"){q=ch;o+=ch;continue}if(ch==="/"&&nx!=="/"&&nx!=="*"&&(!o||open.test(o[o.length-1]))){re=1;cls=0;o+=ch;continue}if(/\s/.test(ch)){let j=i+1;while(j<t.length&&/\s/.test(t[j]))j++;const n=t[j]||"",p=o[o.length-1]||"";if(!p||!n||/[([{,;:=?&|+\-*%^~<>!]/.test(p)||/[)}\]\,;.:?&|+\-*%^~<>!=]/.test(n)){i=j-1;continue}if(!/\s$/.test(o))o+=" ";i=j-1;continue}o+=ch}return o};
const pack=src=>`(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;
const id="lighthouse",S=`[data-style="${id}"]`;
const BG="#0d1b2a",SEA="#1b3a4b",GOLD="#ffe8a3",CREAM="#f4f1ea",RED="#c44536",INK="#0d1b2a",MUTED="#cbc3ad";
const N=8,BRAND="HARBOUR & KEEL",FOOT="เรื่องเล่าองค์กรสมมติ · ภาพและบันทึกเพื่อการบรรยาย";
const MARK=`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M8 29h16M10 29l2-17h8l2 17M13 12h6M12 5h8l-1 4h-6zM16 1v4M2 6l9 3M30 6l-9 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="9" r="1.9" fill="#c44536"/></svg>`;
const s=(n,section,body)=>slide({cls:`lh lh${n}`,mark:MARK,brand:BRAND,section,foot:FOOT,n,total:N,back:`<canvas class="lh-back" data-scene="${n}" aria-hidden="true"></canvas>`},body,n===1);
export default {
  id,name:"Lighthouse",category:"corporate",register:"storytelling",transition:"fade",
  fonts:"https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;600&family=Oranienbaum&display=swap",
  icons:[["lighthouse","fill"]],
  routing:{
    useWhen:"เรื่องเล่าองค์กร การตัดสินใจท่ามกลางความไม่แน่นอน และงานนำเสนอที่พาคนดูเห็นทางทีละลำ",
    fonts:"Oranienbaum EN · Anuphan TH",
    grammar:"ชายฝั่งคืนมืดมีประภาคารเป็นแหล่งสว่างเดียว ลำแสงตกลงบนหมอก โขดหิน กระดาษบันทึก และแผนที่ ข้อความจึงอยู่ในบริเวณที่แสงส่องถึง ผู้ชมหมุนลำแสงหรือเลือกคืนในบันทึกแล้วทั้งภาพและคำบรรยายเปลี่ยนตาม",
    avoid:"สไลด์ขายสินค้าที่ต้องสว่างเต็มจอ ตารางการเงินหนาแน่น และภาพถ่ายสินค้า"
  },
  css:tightCss(shellCss(id,{a1:GOLD,a2:RED,a3:CREAM,bg0:BG,bg1:SEA,ink:CREAM,muted:MUTED,line:"rgba(255,232,163,.3)",soft:"#17303f"},{display:'"Oranienbaum","Anuphan",serif',sans:'"Anuphan","Leelawadee UI",sans-serif',stage:660})+String.raw`
${S} .slide{background:${BG}}
${S} .lh-back{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;pointer-events:none}
${S} .content{color:${INK}}
${S} :is(h1,h2){font-family:"Anuphan",sans-serif;font-weight:600;color:${INK};letter-spacing:-.015em;text-shadow:none}
${S} h1{font-size:104px;line-height:1.34}
html${S}${S} h1:lang(th){font-size:104px}
${S} h2{font-size:52px;line-height:1.36}
${S} p{font-size:19px;line-height:1.62;color:${INK};font-weight:400}
${S} strong,b{font-weight:600}
${S} .en{display:block;margin-bottom:10px;font:400 21px/1.25 "Oranienbaum",serif;letter-spacing:.16em;color:#43150f;text-transform:uppercase}
html${S}${S} .header{left:48px;top:22px;padding:0}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;height:32px;min-width:32px;color:${GOLD};background:none;border:0;box-shadow:none;border-radius:0}
${S} .header .mark svg{width:32px;height:32px;display:block}
${S} .brand-text strong{font:600 14px/1.4 "Anuphan";letter-spacing:.08em;color:${CREAM}}
${S} .brand-text span{font-size:13px;line-height:1.3;color:#cdbf9e;margin-top:2px}
html${S}${S} .footer{color:${MUTED};font-size:13px}
html${S}${S} .slide .footer span{color:${MUTED}!important}
html${S}${S} .slide .footer span:last-child{color:${GOLD}!important}
${S} .lh1 .t{left:56px;top:158px;width:630px}
${S} .lh1 h1{font-size:106px;line-height:1.34}
html${S}${S} .lh1 h1:lang(th){font-size:106px}
${S} .lh1 .t p{margin-top:18px;width:440px}
${S} .lh2 .t{left:56px;top:90px;width:470px}
${S} .lh2 .t p{margin-top:12px;width:400px;font-size:18px}
${S} .threats{left:56px;top:318px;width:440px}
${S} .thr{display:grid;grid-template-columns:34px 1fr;gap:10px;margin-bottom:14px}
${S} .thr i{font:600 20px/1.45 "Oranienbaum",serif;font-style:normal;color:#43150f}
${S} .thr b{display:block;font:600 22px/1.35 "Anuphan";color:${INK}}
${S} .thr span{display:block;font-size:17px;line-height:1.5;color:${INK}}
${S} .lh3 .t{left:264px;top:92px;width:340px}
${S} .lh3 h2{font-size:50px}
${S} .lh3 .t p{margin-top:12px;width:310px;font-size:18px}
${S} .lh3 .dial{left:56px;top:474px;width:152px;height:152px;border-radius:50%;border:2px solid ${GOLD};background:radial-gradient(circle at 50% 50%,rgba(22,48,63,.94) 0 44%,rgba(10,21,33,.82) 45% 100%);box-shadow:inset 0 0 0 9px rgba(255,232,163,.12),0 12px 26px rgba(0,0,0,.45)}
${S} .lh3 .knob{position:absolute;left:20px;top:20px;width:112px;height:112px;border-radius:50%;border:3px solid ${GOLD};background:radial-gradient(circle at 36% 30%,#fff0c4,#d7b36c 42%,#7a5a28 78%,#3a2a12);box-shadow:0 6px 18px rgba(0,0,0,.5);cursor:grab;transform:rotate(var(--turn,0deg))}
${S} .lh3 .knob::before{content:"";position:absolute;left:50%;top:8px;width:6px;height:34px;margin-left:-3px;border-radius:3px;background:${BG};box-shadow:0 0 0 1px rgba(255,232,163,.65)}
${S} :is(.lh3 .knob,.tabs button):focus-visible{outline:3px solid ${CREAM};outline-offset:4px;box-shadow:0 0 0 7px rgba(255,232,163,.55)}
${S} .lh3 .bearing{left:230px;top:522px;width:204px;font-size:17px!important;line-height:1.5;color:${INK}!important;white-space:nowrap}
${S} .lh3 .cap{left:628px;top:540px;width:280px}
${S} .lh3 .cap .vn{display:block;font:600 16px/1.5 "Anuphan";letter-spacing:.04em;color:#43150f}
${S} .lh3 .cap b{display:block;margin-top:2px;font:600 26px/1.3 "Anuphan";color:${INK}}
${S} .lh3 .cap span:last-child{display:block;margin-top:4px;font-size:18px;line-height:1.5;color:${INK}}
${S} .lh4 .t{left:790px;top:96px;width:450px}
${S} .lh4 h2{font-size:50px}
${S} .lh4 .t p{margin-top:12px;width:370px;font-size:18px}
${S} .lh4 .floors{left:790px;top:308px;width:430px}
${S} .floor{display:grid;grid-template-columns:32px 1fr;gap:10px;margin-bottom:2px}
${S} .floor i{font:600 20px/1.45 "Oranienbaum",serif;font-style:normal;color:#43150f}
${S} .floor b{display:block;font:600 22px/1.35 "Anuphan";color:${INK}}
${S} .floor span{display:block;font-size:17px;line-height:1.5;color:${INK}}
${S} .lh5 .t{left:790px;top:150px;width:450px}
${S} .lh5 h2{font-size:50px;line-height:1.36}
${S} .lh5 .t p{margin-top:12px;width:385px;font-size:18px}
${S} .lh5 .notes{left:790px;top:448px;width:440px}
${S} .note{margin-bottom:12px;padding-left:14px;border-left:2px solid #43150f}
${S} .note b{display:block;font:600 19px/1.45 "Anuphan";color:${INK}}
${S} .note span{display:block;font-size:16.5px;line-height:1.5;color:${INK}}
${S} .lh6 .tabs{left:404px;top:114px;width:392px;display:flex;gap:6px;z-index:2}
${S} .tabs button{width:50px;height:50px;min-width:44px;min-height:44px;padding:0;border:2px solid ${GOLD};border-radius:7px 7px 3px 3px;background:linear-gradient(#edd39a,#bf9a55);color:${INK};font:600 20px/1 "Oranienbaum","Anuphan",serif;cursor:pointer}
${S} .tabs button[aria-pressed=true]{background:${BG};color:${GOLD};border-color:${GOLD};box-shadow:0 0 0 3px rgba(255,232,163,.28)}
${S} .lh6 .entry{left:426px;top:200px;width:342px}
${S} .lh6 .entry .k{display:block;font:600 20px/1.4 "Anuphan";color:#43150f}
${S} .lh6 .entry b{display:block;margin-top:8px;font:600 26px/1.42 "Anuphan";color:${INK}}
${S} .lh6 .t{left:852px;top:190px;width:336px}
${S} .lh6 h2{font-size:46px;line-height:1.38}
${S} .lh6 .t p{margin-top:12px;width:306px;font-size:18px}
${S} .lh6 .pg{left:1012px;top:558px;width:200px;font-size:16px;line-height:1.5;color:${INK}}
${S} .lh7 .t{left:96px;top:250px;width:560px}
${S} .lh7 .en{margin-bottom:8px}
${S} .lh7 h2{font-size:50px;line-height:1.36}
${S} .lh7 .t p{margin-top:12px;width:436px;font-size:18px}
${S} .lh7 .legend{left:96px;top:510px;width:540px}
${S} .lg{display:flex;align-items:baseline;gap:10px;margin-bottom:7px;font-size:16.5px;line-height:1.45;color:${INK}}
${S} .lg i{flex:none;width:22px;height:6px;border-radius:3px}
${S} .lg i.a{background:#8c3125}${S} .lg i.b{background:#6d5a2c}${S} .lg i.c{background:#2c5a66}
${S} .lg b{font-weight:600;color:${INK}}
${S} .lh8 .t{left:56px;top:242px;width:650px}
${S} .lh8 h1{font-size:100px;line-height:1.34}
html${S}${S} .lh8 h1:lang(th){font-size:100px}
${S} .lh8 .t p{margin-top:16px;width:430px}
@keyframes lhIn{from{opacity:0;transform:translateY(22px) scale(.985);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:lhIn;animation-duration:1s;animation-timing-function:cubic-bezier(.2,.7,.2,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:lhIn;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.7,.2,1);animation-fill-mode:both}
@media(max-width:720px){
${S} .lh-back{position:relative;width:100%;height:300px}
${S} .slide{padding-top:0!important}
html${S}${S} h1:lang(th),html${S}${S} .lh8 h1:lang(th){font-size:54px}
html${S}${S} h2{font-size:34px}
${S} .content{color:${CREAM}}
${S} .content :is(h1,h2,p,b,span,strong,i,.k,.vn){color:${CREAM}!important}
${S} .content .en{color:${GOLD}!important}
${S} .content .thr i,${S} .content .floor i,${S} .content .entry .k,${S} .content .cap .vn{color:${GOLD}!important}
${S} .content .tabs button{color:${INK}!important;background:linear-gradient(#edd39a,#bf9a55)}
${S} .content .tabs button[aria-pressed=true]{color:${GOLD}!important;background:${BG}}
${S} .notes{margin-top:6px}
${S} .note{padding-left:12px;border-left-color:${GOLD}}
${S} .lh3 .dial{position:relative!important;left:auto!important;top:auto!important;margin:16px 22px 8px}
${S} .lh3 .bearing{position:relative!important;left:auto!important;top:22px!important;width:auto!important;margin:0 22px;white-space:normal;color:${CREAM}!important}
${S} .lh3 .cap{position:relative!important;inset:auto!important;margin:0 22px;width:auto!important}
${S} .threats,.floors,.notes,.legend,.entry{position:relative!important;inset:auto!important;width:auto!important}
${S} .tabs,.lg{flex-wrap:wrap}
${S} .t p{width:auto!important;max-width:none!important}
}`),
  slides:[
    s(1,"คืนเปิดท่า",`<div class="t"><span class="en">HARBOUR &amp; KEEL</span><h1 data-words>แลเห็นทาง<br>ในคืนมืด</h1><p data-animate>ประภาคารไม่ได้บอกว่าต้องแล่นไปทางไหน มันทำให้ทางเลือกที่ปลอดภัยมองเห็นได้ชัดขึ้น</p></div>`),
    s(2,"อุปสรรคชายฝั่ง",`<div class="t"><h2 data-words>หินสี่ก้อน<br>ที่น้ำซ่อนไว้</h2><p data-animate>ก่อนจะเห็นทาง ต้องรู้ก่อนว่าอะไรขวางอยู่</p></div><div class="threats"><div class="thr" data-animate><i>1</i><div><b>น้ำตื้น</b><span>คลื่นสั้นและแรงกว่าเรือคาด</span></div></div><div class="thr" data-animate><i>2</i><div><b>ลมกลับ</b><span>พัดสวนทางในช่องแคบ</span></div></div><div class="thr" data-animate><i>3</i><div><b>กระแสลึกลับ</b><span>ไหลเฉียงใต้ผิวน้ำในคืนมืด</span></div></div><div class="thr" data-animate><i>4</i><div><b>แนวปะการัง</b><span>โผล่พ้นน้ำแค่ตอนน้ำลง</span></div></div></div>`),
    s(3,"ลำแสงชี้ทาง",`<div class="t"><h2 data-words>ลำแสงชี้<br>ทางเลือกหนึ่ง</h2><p data-animate>เรือแต่ละลำอยู่ในสถานะต่างกัน คำตัดสินจึงต้องต่างกันด้วย</p></div><div class="dial" id="lhDial"><div class="knob" id="lhKnob" lang="th" aria-label="ทิศของลำแสง"></div></div><p class="bearing" id="lhBear">ทิศลำแสง 32°</p><div class="cap" id="lhCap"><span class="vn" id="lhNum">ลำที่ 1 จาก 5</span><b id="lhShip">เรือสินค้า</b><span id="lhDec">ลดความเร็ว รอคลื่นลูกถัดไป</span></div>`),
    s(4,"ตัดอาคาร",`<div class="t"><h2 data-words>ห้าชั้น<br>ห้าหน้าที่</h2><p data-animate>ตั้งแต่ฐานหินถึงห้องโคม แต่ละชั้นทำงานต่อกันให้แสงเดินได้ทั้งคืน</p></div><div class="floors"><div class="floor" data-animate><i>5</i><div><b>ห้องโคม</b><span>รวมแสงและหมุนลำแสง</span></div></div><div class="floor" data-animate><i>4</i><div><b>ห้องเฝ้า</b><span>จดบันทึกและส่งสัญญาณ</span></div></div><div class="floor" data-animate><i>3</i><div><b>ที่พักยาม</b><span>ผลัดกันพักระหว่างกะ</span></div></div><div class="floor" data-animate><i>2</i><div><b>คลังน้ำมัน</b><span>เก็บน้ำมัน เครื่องมือ และเชือก</span></div></div><div class="floor" data-animate><i>1</i><div><b>ฐานและห้องเครื่อง</b><span>รับน้ำหนักและดึงกลไกหมุน</span></div></div></div>`),
    s(5,"เลนส์และลำแสง",`<div class="t"><span class="en">THE LENS</span><h2 data-words>แก้วรวมแสง<br>ให้เดินไกล</h2><p data-animate>เลนส์ Fresnel เรียงปริซึมเป็นวงแหวน แสงหลอดเดียวจึงออกไปไกลโดยไม่ต้องใช้กระจกโค้งทั้งแผ่น</p></div><div class="notes"><div class="note" data-animate><b>ปริซึมเรียงชั้น</b><span>หักแสงให้เป็นลำขนาน</span></div><div class="note" data-animate><b>หลอดอยู่ตรงกลาง</b><span>ให้แสงสว่างรอบแกน</span></div><div class="note" data-animate><b>ลำแคบไปไกล</b><span>ยิ่งแคบยิ่งเห็นไกลในคืนชัด</span></div></div>`),
    s(6,"บันทึกเจ็ดคืน",`<div class="tabs" id="lhTabs" role="group" aria-label="เจ็ดคืนในบันทึก" lang="th"><button lang="th" aria-label="คืนที่ 1">1</button><button lang="th" aria-label="คืนที่ 2">2</button><button lang="th" aria-label="คืนที่ 3">3</button><button lang="th" aria-label="คืนที่ 4">4</button><button lang="th" aria-label="คืนที่ 5">5</button><button lang="th" aria-label="คืนที่ 6">6</button><button lang="th" aria-label="คืนที่ 7">7</button></div><div class="entry"><span class="k" id="lhN">คืนที่ 1 · ลมสงบ</span><b id="lhNote">เห็นเรือประมงสามลำนอกแนวโขดหิน</b></div><div class="t"><h2 data-words>เจ็ดคืน<br>เจ็ดบันทึก</h2><p data-animate>ทุกคืนยามจดสิ่งที่เห็น เพราะคลื่นกับลมไม่เคยเหมือนเดิม</p></div><p class="pg" id="lhPg">คืนที่ 1 จาก 7</p>`),
    s(7,"แผนที่ความลึก",`<div class="t"><span class="en">SEA CHART</span><h2 data-words>ช่องทางแคบ<br>ที่พอให้ผ่าน</h2><p data-animate>ตัวเลขในแผนที่คือความลึกเป็นเมตร แนวสีแดงคือช่องทางที่กำหนดให้เรือแล่นผ่าน</p></div><div class="legend"><div class="lg" data-animate><i class="a"></i><b>ช่องทาง 14 ม.</b><span>กว้างพอสำหรับเรือสินค้า</span></div><div class="lg" data-animate><i class="b"></i><b>น้ำตื้น 2–5 ม.</b><span>หินและแนวปะการัง</span></div><div class="lg" data-animate><i class="c"></i><b>น้ำลึก 20–38 ม.</b><span>ปลอดภัยแต่พ้นแนวไฟ</span></div></div>`),
    s(8,"รุ่งเช้า",`<div class="t"><span class="en">DAWN · LAMP OFF</span><h1 data-words>ฟ้าสว่างพอ<br>ก็ดับไฟ</h1><p data-animate>ประภาคารทำหน้าที่เสร็จ เมื่อมีแสงพอให้เห็นฝั่งด้วยตา</p></div>`),
  ].join(""),
  script: pack(tightJs(liveJs + String.raw`{
const PI=Math.PI,TA=PI*2,INK='#0d1b2a',GOLD='#ffe8a3',CREAM='#f4f1ea',RED='#c44536';
const mk=s=>{let v=s||1;return()=>(v=v*16807%2147483647)/2147483647},cl=(v,a,b)=>v<a?a:v>b?b:v,A=(c,a)=>'rgba('+c+','+(a<0?0:a)+')';
const G=a=>A('255,226,160',a),Y=a=>A('255,235,180',a),W=a=>A('250,244,226',a),M=a=>A('247,235,203',a),B=a=>A('175,218,232',a),K=a=>A('6,14,22',a),D=a=>A('13,27,42',a),Pc=a=>A('78,56,26',a);
const st=[],dr=[],mt=[];
for(let i=0;i<80;i++){const r=mk(i*137+11),x=r();st.push([x,r()*.74,r()*.5+.45,r()*TA,r()*.35+.35,r()])}
for(let i=0;i<60;i++){const r=mk(i*197+5);dr.push([r(),r(),r()*44+16,r()*320+300,r()*.11+.05])}
for(let i=0;i<52;i++){const r=mk(i*83+41),d=r(),q=r()*2-1,f=r()*.4,p=r()*TA,s=r()*.8+.3;mt.push([d,q,f+1.2,p,s])}
const lg=(c,a,b,d,e,p)=>{const q=c.createLinearGradient(a,b,d,e);for(const s of p)q.addColorStop(s[0],s[1]);return q},rg=(c,x,y,a,d,p)=>{const q=c.createRadialGradient(x,y,a,x,y,d);for(const s of p)q.addColorStop(s[0],s[1]);return q};
const R=(c,x,y,w,h,f,s,lw)=>{c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.strokeStyle=s;c.lineWidth=lw||1;c.strokeRect(x,y,w,h)}};
const C=(c,x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,Math.max(.05,r),0,TA);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke()}};
const E=(c,x,y,a,b,t,f,s,w)=>{c.beginPath();c.ellipse(x,y,Math.max(.05,a),Math.max(.05,b),t||0,0,TA);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke()}};
const P=(c,p,f,s,w,op)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(op!==0)c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke()}};
const L=(c,p,s,w)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=s;c.lineWidth=w||1;c.stroke()};
const Ar=(c,x,y,r,a,b,s,w)=>{c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=s;c.lineWidth=w||1;c.stroke()},El=(c,x,y,a,b,t,a0,a1,s,w)=>{c.beginPath();c.ellipse(x,y,a,b,t||0,a0,a1);c.strokeStyle=s;c.lineWidth=w||1;c.stroke()};
const rr=(c,x,y,w,h,r,f,s,lw)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||1;c.stroke()}};
const Tx=(c,t,x,y,f,fo,al)=>{c.font=f;c.fillStyle=fo;c.textAlign=al||'left';c.fillText(t,x,y)};
const gl=(c,x,y,r,a,col,mid)=>{if(!(r>0)||!(a>0))return;mid=mid||.32;col=col||'255,226,160';c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,x,y,0,r,[[0,A(col,a)],[mid,A(col,a*.42)],[1,A(col,0)]]);c.beginPath();c.arc(x,y,r,0,TA);c.fill();c.restore()};
const fg=(c,bs,col,alpha)=>{if(!bs||!bs.length)return;col=col||'238,225,194';alpha=alpha===undefined?.94:alpha;for(const b of bs){const rr=b[4]||0,rx=b[2]*1.42,ry=Math.min(b[3]*1.42,Math.max(24,678-b[1]));c.save();c.translate(b[0],b[1]);c.rotate(rr);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,A('255,228,166',.13*alpha));g.addColorStop(.48,A('255,228,166',.085*alpha));g.addColorStop(.78,A('255,228,166',.03*alpha));g.addColorStop(1,A('255,228,166',0));c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TA);c.fill();c.restore()}for(let i=0;i<bs.length;i++){const b=bs[i],rr=b[4]||0,ry=Math.min(b[3]+2,Math.max(24,678-b[1])),ox=Math.sin(i*2.17+b[0]*.011)*3,oy=Math.cos(i*1.63+b[1]*.013)*3;c.save();c.translate(b[0]+ox,b[1]+oy);c.rotate(rr);c.scale(b[2]+2,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,A(col,alpha*.94));g.addColorStop(.56,A(col,alpha*.89));g.addColorStop(.74,A(col,alpha*.75));g.addColorStop(.86,A(col,alpha*.52));g.addColorStop(.95,A(col,alpha*.12));g.addColorStop(1,A(col,0));c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TA);c.fill();c.restore()}c.save();c.globalCompositeOperation='lighter';for(let i=0;i<Math.min(4,bs.length);i++){const b=bs[i];c.fillStyle=rg(c,b[0],b[1],0,Math.max(70,Math.min(b[2],b[3])*1.25),[[0,A('255,246,222',.035)],[.6,A('255,246,222',.018)],[1,A('255,246,222',0)]]);c.beginPath();c.arc(b[0],b[1],Math.max(70,Math.min(b[2],b[3])*1.25),0,TA);c.fill()}c.restore()};
const wp=(c,a,t,col)=>{c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const w of a){const al=w[4]*(.62+.38*Math.sin(t*1.05+w[0]*.04)),r=w[3],l=w[2],x=w[0],y=w[1];c.strokeStyle=A(col||'255,247,222',al);c.lineWidth=w[5]||1.6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(r)*l*.5-Math.sin(r)*l*.2,y+Math.sin(r)*l*.5+Math.cos(r)*l*.2,x+Math.cos(r)*l,y+Math.sin(r)*l);c.stroke()}c.restore()};
const bm=(c,x,y,an,sp,len,t,o)=>{o=o||{};const wb=o.wob===undefined?.014:o.wob,al=o.alpha===undefined?1:o.alpha,col=o.col||'255,228,160',a=an+Math.sin(t*.33+(o.ph||0))*wb;c.save();c.translate(x,y);c.rotate(a);c.globalCompositeOperation='lighter';for(const n of[[1.55,.04],[1.05,.07],[.62,.105],[.27,.15]]){const hw=Math.tan(sp*n[0])*len,aa=al*n[1];c.fillStyle=lg(c,0,0,len,0,[[0,A(col,aa*1.9)],[.16,A(col,aa*1.25)],[.62,A(col,aa*.62)],[1,A(col,0)]]);c.beginPath();c.moveTo(-6,-6);c.lineTo(len,-hw);c.lineTo(len,hw);c.lineTo(-6,6);c.closePath();c.fill()}c.lineCap='round';for(let i=0;i<8;i++){const q=i/7*2-1;L(c,[0,0,len,Math.tan(sp*q)*len],A(col,al*.045*(1-Math.abs(q)*.55)),2)}const n=o.dust||30;for(let i=0;i<n;i++){const d=mt[i%mt.length],u=(d[0]+t*(.015+d[4]*.028))%1;C(c,u*len,Math.tan(sp)*u*len*d[1],d[2],A('255,244,212',al*.42*(1-u)*(.55+.45*Math.sin(t*1.7+d[3]))))}c.restore()};
const sf=(c,n,t,h)=>{for(let i=0;i<n;i++){const s=st[i%st.length],a=.22+.55*(.5+.5*Math.sin(t*s[4]*1.3+s[3]));c.globalAlpha=a*(s[5]>.86?.5:1);C(c,s[0]*1280,Math.pow(s[1],1.28)*h,s[2]*(.8+.2*Math.sin(t*s[4]+s[3])),'#f2ecd9')}c.globalAlpha=1};
const se=(c,hy,t,o)=>{o=o||{};R(c,0,hy,1280,720-hy,lg(c,0,hy,0,720,[[0,o.top||'#1e4559'],[.34,o.mid||'#15384b'],[1,o.bot||'#081722']]));if(o.glow)gl(c,o.gx||640,hy,o.gr||300,o.ga===undefined?.35:o.ga);const n=o.waves||40,r=mk(o.seed||9);for(let i=0;i<n;i++){const u=i/(n-1),y=hy+5+Math.pow(u,1.45)*(714-hy),x=r()*1380-50,l=34+u*122+Math.sin(t*.6+i*1.7)*(4+u*10)*.5,am=1.4+u*4.6;c.strokeStyle=A(o.col||'186,220,230',(.09+u*.23)*(.66+.34*Math.sin(t*.9+i*2.1)));c.lineWidth=.8+u*1.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y-am,x+l,y);c.stroke()}};
const rn=(c,t,o)=>{o=o||{};const n=o.n||56,x0=o.x0||0,x1=o.x1||1280,y0=o.y0||0,y1=o.y1||660,al=o.a||1,sl=o.slant===undefined?.18:o.slant,sp=o.speed||1,W=x1-x0,H=y1-y0;c.save();c.lineCap='round';for(let i=0;i<n;i++){const d=dr[i%dr.length],y=y0+((d[1]*H+t*d[3]*sp)%H),x=x0+(((d[0]*W-t*d[3]*sl*sp)%W)+W)%W;L(c,[x,y,x-d[2]*sl,y+d[2]],A(o.col||'214,232,240',d[4]*al),1)}c.restore()};
const fm=(c,x,y,a,b,t,n,sd,al)=>{const r=mk(sd||5);n=n||9;for(let i=0;i<n;i++){const u=i/n*TA+.4+r()*.3,rr=.72+.36*r();c.strokeStyle=A('236,246,243',(al||.5)*(.42+.4*Math.sin(t*1.2+i*1.7)));c.lineWidth=1.4+r()*1.2;c.beginPath();c.arc(x+Math.cos(u)*a*rr,y+Math.sin(u)*b*rr,4+r()*10,u,u+.75+r()*.5);c.stroke()}};
const cb=(c,y,w,sd,n,al)=>{const r=mk(sd);for(let i=0;i<n;i++)E(c,r()*1380-60,y+(r()-.5)*34,w*(.55+r()*.9)*.5,8+r()*24,0,A('14,30,46',al))};
function wv(c,x,y,l,am,ph,col,a,wd){c.strokeStyle=A(col,a*(.65+.35*Math.sin(ph)));c.lineWidth=wd;c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-am,x+l,y);c.stroke()}
const mm=(c,bs,t,n)=>{for(let i=0;i<n;i++){const b=bs[i%bs.length],a=i*2.399+t*.12,rr=Math.sqrt((i*.618)%1)*.92,x=b[0]+Math.cos(a)*b[2]*rr+Math.sin(t*.55+i)*5,y=b[1]+Math.sin(a)*b[3]*rr*.9;C(c,x,y,.8+(i%3)*.55,A('255,247,218',.1+.18*(.5+.5*Math.sin(t*1.5+i))))}};
const sg=(c,hy,t,n,col,al)=>{const r=mk(13);for(let i=0;i<n;i++){const x=r()*1260+10,y=hy+18+Math.pow(r(),1.25)*(700-hy-24),l=14+r()*46+Math.sin(t*1.1+i)*6;c.strokeStyle=A(col||'255,228,170',(al||.2)*(.4+.6*(.5+.5*Math.sin(t*.9+i*2.1))));c.lineWidth=1.2+r()*1.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y-2,x+l,y);c.stroke()}};
function tw(c,x,base,H,o){
o=o||{};const sc=H/340,on=o.on!==false,tn=o.tone===undefined?1:o.tone;c.save();c.translate(x,base);c.scale(sc,sc);
E(c,0,5,62,12,0,'rgba(0,0,0,.34)');for(let i=0;i<5;i++)R(c,-54+i*22,-16-i%3*2.5,20,19,i%2?'#233c4c':'#142a39',K(.85),1.3);
const tp=[-48,0,-45,-45,-40,-100,-34,-165,-29,-225,-27,-260,27,-260,29,-225,34,-165,40,-100,45,-45,48,0];
P(c,tp,lg(c,-48,0,48,0,[[0,tn<.5?'#0c1a26':'#1c3243'],[.27,'#385b70'],[.5,'#27475b'],[.8,'#122536'],[1,'#0a1722']]));
P(c,tp,lg(c,0,-270,0,10,[[0,A('255,224,156',.24*tn+(on?.05:0))],[.55,A('255,224,156',.03)],[1,'rgba(4,10,18,.55)']]));
c.save();P(c,tp,'#000');c.clip();
for(const by of[-74,-186])R(c,-62,by-30,124,30,tn<.5?'#38201f':'#8d332a');
const mr=mk(311);let ro=0;for(let y=-6;y>-258;y-=28){ro++;const h=30+Math.abs(y)/260*18;L(c,[-h,y,h,y],K(.55),1.1);for(let k=0;k<4;k++){const jx=-h+((k+ro%2*.5+.05*(mr()-.5))/4)*h*2;L(c,[jx,y,jx,y-28],K(.4),.9)}if(ro%2===0)L(c,[-h*.5,y-26,h*.4,y-26],'rgba(232,236,220,.1)',.9)}c.restore();
let wi=0;for(const q of[[-13,-70],[12,-116],[-11,-166],[12,-214]]){const a=q[0],b=q[1];c.fillStyle='#06121c';c.beginPath();c.moveTo(a-6,b+16);c.lineTo(a-6,b-6);c.quadraticCurveTo(a,b-17,a+6,b-6);c.lineTo(a+6,b+16);c.closePath();c.fill();c.strokeStyle=tn<.5?'rgba(150,170,180,.3)':Y(.55);c.lineWidth=1.4;c.stroke();if(on&&wi++%2===0)R(c,a-4,b,8,11,'rgba(255,220,150,.34)')}
c.beginPath();c.moveTo(-13,0);c.lineTo(-13,-38);c.quadraticCurveTo(0,-62,13,-38);c.lineTo(13,0);c.closePath();c.fillStyle='#3d2b1e';c.fill();c.strokeStyle=tn<.5?'#3d4e59':'#d8b877';c.lineWidth=2.2;c.stroke();C(c,5,-24,1.7,GOLD);if(on){gl(c,0,-64,14,.5);C(c,0,-63,1.4,'#ffe9b8')}
for(let i=0;i<6;i++){const bx=-50+i*19.5;P(c,[bx-4,-260,bx+4,-260,bx,-243],'#142b3b')}
E(c,0,-263,67,12,0,'#0e202d');E(c,0,-267,64,10,0,tn<.5?'#5b5548':'#c9a363');E(c,0,-268,54,6.4,0,tn<.5?'#8c7a5e':'#ffdf9b');
for(let i=0;i<7;i++){const a=PI*i/6,px=Math.cos(a)*61,py=-268-Math.sin(a)*6;L(c,[px,py,px,py-26],'rgba(19,39,54,.96)',2.4);L(c,[px+1,py,px+1,py-26],Y(.45),1)}
L(c,[-61,-294,0,-297,61,-294],'rgba(201,163,99,.92)',2.4);R(c,-29,-273,58,7,'#0f2331');
P(c,[-24,-273,-22,-335,22,-335,24,-273],tn<.5?'rgba(120,140,150,.14)':'rgba(255,226,160,.16)');for(let i=-2;i<=2;i++){const xx=i*9.4;L(c,[xx,-273,xx*.9,-335],'rgba(17,38,52,.96)',2.1);L(c,[xx+1,-275,xx*.9+1,-333],Y(.34),.8)}
L(c,[-26,-273,26,-273,-24,-331,24,-331],'#c9a363',2.4);for(let i=0;i<3;i++)El(c,0,-300,8+i*4.2,14+i*3.2,0,0,TA,i===1&&on?'rgba(255,246,212,.95)':Y(.52),2);
if(on){gl(c,0,-302,72,.68);E(c,0,-302,6,10,0,'#fff6d9')}
c.fillStyle=tn<.5?'#1a2631':'#8d3a2d';c.beginPath();c.moveTo(-29,-333);c.quadraticCurveTo(-20,-361,0,-364);c.quadraticCurveTo(20,-361,29,-333);c.closePath();c.fill();for(let i=-1;i<=1;i++)L(c,[i*15,-336,i*7,-355,0,-362],'rgba(255,220,170,.34)',1.2);
L(c,[-29,-333,29,-333],K(.55),1.5);L(c,[0,-364,0,-379],'#c9a363',2.2);C(c,0,-374,2.4,'#e6c27b');L(c,[-10,-380,10,-380],Y(.85),1.6);if(on)gl(c,0,-302,34,.55);
c.restore();return{x:x,y:base-302*sc,sc:sc}}
function lf(c,x,y,r,t){const f=.85+.1*Math.sin(t*2.1)+.05*Math.sin(t*5.3);gl(c,x,y,r*3.2,.5);gl(c,x,y,r*1.15,.9,'255,248,225',.25);C(c,x,y,r*.17,'#fff9e6')}
function sh(c,ty,x,y,s,lit,t,fl,ph){
const L0=cl(lit,0,1),bo=Math.sin(t*.75+(ph||0)+x*.01)*2.4*s,rim=Y(.18+L0*.62),hc=lg(c,0,-22,0,4,[[0,L0>.1?'#7b6242':'#1a3344'],[.5,L0>.1?'#423120':'#102636'],[1,L0>.1?'#1d140d':'#07131e']]);c.save();c.translate(x,y+bo);c.scale(s*(fl?-1:1),s);
c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++)L(c,[-28-i*10,4+i*6,-8-i*4,3+i*6,-2,4+i*6],A(L0>.2?'255,226,160':'190,220,228',(.06+L0*.1)*(1-i/7)*(.6+.4*Math.sin(t*1.2+i))),1.6+i*.3);for(let i=0;i<7;i++)L(c,[-38+i*11,6,-38+i*11+Math.sin(t*.7+i)*2,13+(i%3)*4],A(L0>.2?'255,214,140':'90,130,145',(L0>.2?.13+L0*.16:.1)*(.6+.4*Math.sin(t*1.4+i))),2.4);c.restore();
fm(c,ty==='cruise'||ty==='cargo'?48:30,4,18,4.5,t,5,x+7,.25+L0*.35);
if(ty==='cargo'){P(c,[-58,-16,48,-16,58,-8,58,2,-52,3],hc);L(c,[-58,-16,48,-16,58,1],rim,1.7);R(c,-58,-21,124,3,L0>.1?'#7c5a3a':'#123041');R(c,-44,-44,20,26,L0>.1?'#d5b27c':'#1a3a4c');R(c,-31,-51,8,11,L0>.1?'#b5523a':'#163242');for(let i=0;i<6;i++){const cx=-22+i%3*15,cy=-34-(i/3|0)*13;c.globalAlpha=L0>.1?.92:.4;R(c,cx,cy,13,11,['#a34c37','#3a6c74','#c69a54'][i%3]);c.globalAlpha=1}L(c,[40,-18,40,-62],rim,1.4);C(c,40,-63,2,L0>.1?GOLD:'#7f97a3')}
else if(ty==='fishing'){P(c,[-40,-12,30,-12,44,-6,40,3,-36,3],hc);L(c,[-40,-12,30,-12,44,1],rim,1.7);R(c,-16,-37,26,26,L0>.1?'#d8b77d':'#173648');R(c,-12,-45,17,9,L0>.1?'#f0d392':'#1c4054');R(c,-10,-32,7,6,K(.7));R(c,0,-32,7,6,K(.7));L(c,[10,-14,32,-56,24,-16],L0>.1?'#8d6a3f':'#214456',2.2);for(let i=0;i<3;i++)C(c,8+i*8,-22-i*2,1.7,L0>.1?Y(.8):B(.7));for(let i=0;i<3;i++)Ar(c,-20-i*9,-2,10+i*5,PI*.15,PI*.85,A('233,242,240',.2+L0*.3),1);C(c,16,-46,1.8,GOLD)}
else if(ty==='cruise'){P(c,[-64,-17,56,-17,70,-10,64,3,-58,4],hc);L(c,[-64,-17,56,-17,70,2],rim,1.7);for(let k=0;k<3;k++){const y0=-40-k*14,hd=k*5;P(c,[-48+hd,y0,42-hd,y0,48-hd,y0+15,-54+hd,y0+15],L0>.1?'#e2c690':'#18394c',L0>.1?Y(.55):Y(.25),1);for(let i=0;i<6;i++)R(c,-36+hd+i*12,y0+5,3.6,3.2,L0>.1?Y(.75):'rgba(70,110,128,.45)')}R(c,-34,-78,9,20,L0>.1?'#a94d38':'#143243');R(c,-36,-80,13,4,L0>.1?'#d6b47f':'#1b3b4d');for(let i=0;i<3;i++)L(c,[-20+i*18,-76,-20+i*18,-90],rim,1.4)}
else if(ty==='rescue'){P(c,[-46,-12,28,-12,46,-6,52,2,-42,3],hc);R(c,-46,-17,92,5,L0>.1?'#c9582f':'#5a2c21');L(c,[-46,-12,28,-12,46,1],rim,1.7);R(c,-20,-37,34,24,L0>.1?'#e6cc98':'#1a3c50');R(c,-12,-33,11,8,L0>.1?'#10253a':'#0a1a27');R(c,3,-33,11,8,L0>.1?'#10253a':'#0a1a27');L(c,[6,-37,6,-58],rim,1.6);Ar(c,6,-57,4.2,0,TA,L0>.1?Y(.9):B(.7),1.4);for(let i=0;i<3;i++)C(c,-34+i*24,-6,2,L0>.1?GOLD:'#6d8b9b');gl(c,20,-44,22,.1+L0*.55)}
else{P(c,[-36,-11,-38,0,-30,2,28,2,40,-8,36,-12],hc);L(c,[-36,-11,36,-11],rim,1.6);L(c,[2,-12,2,-86],L0>.1?'#ecd39a':'#1b3d50',2);P(c,[5,-16,5,-80,38,-18],L0>.1?'rgba(252,235,192,.82)':'rgba(52,82,100,.5)');P(c,[-1,-16,-1,-70,-32,-16],L0>.1?'rgba(240,216,166,.62)':'rgba(40,68,86,.42)');L(c,[2,-84,30,-18,2,-84,-26,-16],L0>.1?W(.55):B(.55),.9);P(c,[2,-86,12,-82,2,-78],L0>.1?RED:'#5a2e2a');C(c,2,-86,1.5,L0>.1?GOLD:'#7f97a3')}
if(L0>.25)gl(c,0,-30,55,.16+.2*L0);c.restore()}
function rk(c,cx,base,w,h,seed,lit,t){
const r=mk(seed),x0=cx-w*.55,x1=cx+w*.55,prof=[0,.2,.56,.38,.76,.64,.98,.79,.9,.58,.73,.43,.25,.11,0],top=[],pts=[];
for(let i=0;i<prof.length;i++){const u=i/(prof.length-1),px=x0+u*(x1-x0),py=base-Math.max(0,prof[i])*h*(.88+r()*.18);top.push(px,py);pts.push([px,py])}
const sil=()=>{c.beginPath();c.moveTo(x0,base+2);for(const q of pts)c.lineTo(q[0],q[1]);c.lineTo(x1,base+2);c.closePath()};
c.save();c.fillStyle=A('3,10,17',.46);c.beginPath();c.ellipse(cx,base+7,w*.55,h*.1,0,0,TA);c.fill();c.restore();
sil();c.fillStyle=lg(c,0,base-h,0,base+8,[[0,lit>.3?'#263d49':'#152935'],[.42,'#122632'],[1,'#040d15']]);c.fill();c.save();sil();c.clip();
for(let i=0;i<10;i++){const px=x0+w*(.08+r()*.84),ty=base-h*(.58+r()*.34),bx=px+(r()-.5)*w*.22;c.fillStyle=i%3?'rgba(4,12,19,.24)':'rgba(97,126,136,'+(.08+.08*lit)+')';c.beginPath();c.moveTo(px,base+4);c.lineTo(bx,ty);c.lineTo(bx+w*(.07+r()*.09),base+4);c.closePath();c.fill()}
for(let i=0;i<56;i++){const px=x0+r()*w,py=base-h*(.08+r()*.78),ln=8+r()*28,lean=(r()-.5)*15;c.strokeStyle=i%5?'rgba(3,10,16,'+(.18+r()*.34)+')':'rgba(160,185,190,'+(.06+.12*lit)+')';c.lineWidth=.7+r()*1.4;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+lean*.35,py+ln*.45,px+lean,py+ln);c.stroke()}
for(let i=0;i<6;i++){let px=x0+w*(.12+r()*.76),py=base-h*(.65+r()*.28);c.strokeStyle='rgba(2,8,14,'+(.42+r()*.28)+')';c.lineWidth=1.2+r()*1.3;c.beginPath();c.moveTo(px,py);for(let k=0;k<4;k++){px+=(r()-.5)*14;py+=h*(.06+r()*.07);c.lineTo(px,py)}c.stroke()}
c.restore();
L(c,top,lit>.2?'rgba(255,226,160,'+(.32+.46*lit)+')':'rgba(104,137,149,.34)',1.9);
if(lit>.2){c.save();c.globalCompositeOperation='lighter';L(c,top,A('255,214,142',.12+.13*lit),5.5);c.restore()}
for(let i=0;i<32;i++){const px=x0+r()*w,py=base+2+r()*10,ln=8+r()*26;c.strokeStyle=A('230,243,242',(.18+.24*lit)*(.55+.45*Math.sin(t*1.5+i*1.7)));c.lineWidth=1+r()*1.4;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+ln*.5,py-5-r()*5,px+ln,py+(r()-.5)*4);c.stroke()}
for(let i=0;i<16;i++)C(c,x0+8+r()*(w-16),base-h*(.04+r()*.2),.9+r()*1.8,A('236,246,243',.2+.28*lit*(.5+.5*Math.sin(t*1.4+i))));
fm(c,cx,base+3,w*.5,h*.1,t,16,seed+3,.48+lit*.34);if(lit>.25)gl(c,cx,base-h*.58,w*.48,.08+.1*lit,'255,226,160',.45)}
function gr(c,x,y,r,teeth,rot,lit){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<teeth*2;i++){const a=i/(teeth*2)*TA,rr=i%2?r:r+r*.16;i?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fillStyle=lit?'#d6ae67':'#8f6f3d';c.fill();c.strokeStyle=Pc(.65);c.lineWidth=1.2;c.stroke();C(c,0,0,r*.68,lit?'#f0d18e':'#b08c54');C(c,0,0,r*.3,Pc(.8));for(let i=0;i<4;i++){const a=i/4*TA+.4;C(c,Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.1,Y(.55))}c.restore()}
const S1={L:{x:1092,y:268},P:[[150,185,150,80],[320,220,300,150],[300,360,320,185],[320,500,300,160],[540,330,220,190],[520,490,220,140],[240,570,250,110]]};
function s1(c){
R(c,0,0,1280,720,lg(c,0,0,0,430,[[0,'#07121d'],[.52,'#0d2133'],[.86,'#173649'],[1,'#1d4053']]));cb(c,190,420,5,7,.3);cb(c,268,620,17,6,.22);cb(c,336,380,29,8,.24);gl(c,420,410,420,.08,'255,206,140',.5);
for(let i=0;i<3;i++){const px=[846,884,1005][i],py=[480,486,470][i],w=[52,34,40][i],h=[28,20,22][i];P(c,[px-w/2,py,px-w*.1,py-h,px+w*.1,py-h*.92,px+w*.32,py-h*.5,px+w/2,py],'#0c1c29')}
se(c,404,0,{top:'#1c4357',mid:'#0f2c3e',bot:'#06131e',waves:48,seed:11});
for(let i=0;i<22;i++)wv(c,1092+Math.sin(i*1.7)*6+i*.5,414+i*4.9,26+i*3.6,2,'','255,222,150',.2*(1-i/26),1.4+i*.07);
const mo=[850,720,884,662,928,606,982,574,1046,564,1102,566,1168,574,1220,604,1258,664,1274,720];P(c,mo,lg(c,0,560,0,720,[[0,'#1b303c'],[.4,'#122633'],[1,'#06121b']]));
c.save();P(c,mo,'#000');c.clip();for(let i=0;i<8;i++){const y=574+i*17;c.strokeStyle=K(.16+.1*(i%3));c.lineWidth=1.2+i*.1;c.beginPath();c.moveTo(870,y);c.quadraticCurveTo(1040,y+7+i%3*3,1280,y-3);c.stroke()}c.restore();
const mr=mk(77);for(let i=0;i<26;i++){const u=mr(),x=900+u*330,y=590+Math.sin(u*PI)*-14+7,a=-PI/2+(mr()-.5)*.8,h=8+mr()*16;L(c,[x,y,x+Math.cos(a)*h*.5+2,y+Math.sin(a)*h*.6,x+Math.cos(a)*h,y+Math.sin(a)*h],i%3?'rgba(24,52,46,.95)':'rgba(11,34,30,.95)',1.6);L(c,[x+1,y,x+Math.cos(a)*h*.8+2,y+Math.sin(a)*h*.8],Y(.1+.12*(i%3)),.7)}
L(c,[884,662,928,606,982,574,1046,564,1102,566,1168,574],Y(.3),2);
const T=tw(c,S1.L.x,570,340,{on:true});S1.L.x=T.x;S1.L.y=T.y;sh(c,'sail',752,458,.42,.55,0,false,2);gl(c,760,300,150,.1,'255,226,160',.5);gl(c,560,340,180,.09,'255,226,160',.5);for(let i=0;i<7;i++){c.strokeStyle=A('255,226,160',.075);c.lineWidth=2;c.beginPath();c.moveTo(1092,268);c.quadraticCurveTo(700,286+i*18,320,332+i*22);c.stroke()}fg(c,S1.P);
for(let i=0;i<12;i++){const q=S1.P[i%S1.P.length],u=((i*37)%100)/100,x=q[0]+(u-.5)*q[2]*1.2,y=q[1]+(((i*53)%100)/100-.5)*q[3]*1.1;L(c,[x,y,x-34-i*2,y+9],W(.1+.08*(i%3)),1.3)}}
function d1(c,t){sf(c,70,t,360);const T=S1.L;bm(c,T.x,T.y,3.02,.30,1140,t,{ph:1.3,dust:50,wob:.012});lf(c,T.x,T.y,22,t);wp(c,[[120,150,160,.42,.18],[190,210,220,.36,.16],[140,300,240,.32,.2],[210,380,190,.38,.15],[160,470,210,.4,.17],[260,520,170,.35,.14],[400,250,180,.3,.16],[420,430,200,.36,.15],[520,320,160,.32,.13],[95,560,140,.3,.12]],t);
for(let i=0;i<16;i++)wv(c,Math.sin(i*2.3+t*.35)*140+420+i*8,430+i*11,62,2,i*1.3,'255,228,166',(.08+.12*(.5+.5*Math.sin(t*1.3+i*1.9)))*(1-i/24),1.5);rn(c,t,{n:16,x0:820,x1:1270,y0:20,y1:640,a:.45,slant:.12});mm(c,S1.P,t,16);sg(c,404,t,18,'255,228,170',.22)}
const S2={L:{x:1178,y:289},cl:[0,0,0,720,548,720,556,652,532,601,552,542,525,491,548,431,523,381,550,331,527,281,548,231,511,186,529,141,497,101,505,72,432,62,332,49,180,53,0,61]};
function s2(c){
R(c,0,0,1280,720,lg(c,0,0,0,430,[[0,'#05101a'],[.5,'#0c2030'],[.86,'#153547'],[1,'#1a3e50']]));cb(c,150,520,7,7,.34);cb(c,230,700,23,6,.22);sf(c,54,0,220);
P(c,[986,414,1060,398,1130,404,1220,398,1280,412,1280,478,986,478],'#0b1d2a');L(c,[992,413,1100,400,1210,407],Y(.22),1.6);
const T=tw(c,S2.L.x,422,148,{on:true});S2.L.x=T.x;S2.L.y=T.y;se(c,394,0,{top:'#1b4154',mid:'#0e2a3c',bot:'#06121c',waves:56,seed:23});
rk(c,600,512,172,106,21,.95,0);rk(c,806,486,216,150,33,.8,0);rk(c,1004,478,182,120,45,.85,0);rk(c,742,628,144,74,57,.12,0);for(const q of[[600,512,88],[806,486,108],[1004,478,92]])gl(c,q[0],q[1]-q[2]*.45,q[2]*.85,.1,'255,226,160',.5);
for(const n of[[600,398,'1',.95],[806,326,'2',.8],[1004,346,'3',.85]]){Tx(c,n[2],n[0],n[1],'600 23px "Oranienbaum","Anuphan",serif','rgba(6,15,23,.85)','center');c.strokeStyle='rgba(6,15,23,.85)';c.lineWidth=4;c.strokeText(n[2],n[0],n[1]);Tx(c,n[2],n[0],n[1],'600 23px "Oranienbaum","Anuphan",serif',Y(.55+.4*n[3]),'center')}c.textAlign='left';
P(c,S2.cl,lg(c,0,0,560,0,[[0,'#0c1d29'],[.5,'#152c39'],[.8,'#1b3542'],[1,'#0d1f2b']]));c.save();P(c,S2.cl,'#000');c.clip();
for(let k=0;k<14;k++){const y=56+k*46;c.strokeStyle=K(.2+.12*(k%3));c.lineWidth=1.4+(k%3)*.6;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(150,y+16,330,y-14,540,y+8);c.stroke()}
const cr=mk(88);for(let k=0;k<12;k++){const sx=cr()*470,sy=70+cr()*560;P(c,[sx,sy,sx+8+cr()*14,sy+18+cr()*26,sx-4+cr()*12,sy+44+cr()*30],0,K(.36),1.6,0)}for(let k=0;k<36;k++)C(c,20+cr()*480,80+cr()*590,1.2+cr()*2.2,A('140,166,176',.12+cr()*.16));for(let k=0;k<14;k++){const rx=120+cr()*400,ry=70+cr()*170;L(c,[rx,ry,rx-2+cr()*4,ry+80+cr()*120],lg(c,0,ry,0,ry+200,[[0,'rgba(190,220,228,.16)'],[1,'rgba(190,220,228,0)']]),1.4+cr()*2)}
fg(c,[[242,178,276,112],[250,300,286,134],[250,432,290,140],[250,560,280,120],[428,330,170,158]],'239,226,195');
for(let k=0;k<8;k++){const y=96+k*64;c.strokeStyle='rgba(84,62,34,.16)';c.lineWidth=1.8;c.beginPath();c.moveTo(28,y);c.bezierCurveTo(170,y+14,360,y-12,500,y+7);c.stroke()}for(let k=0;k<10;k++){const x=60+cr()*400,y=100+cr()*520;L(c,[x,y,x+10,y+22],W(.3),1.2)}c.restore();
L(c,[432,62,505,72,497,101,529,141,511,186,548,231,527,281,550,331,523,381,548,431,525,491,552,542,532,601,556,652],Y(.4),2.4)}
function d2(c,t){
sf(c,44,t,200);const T=S2.L;bm(c,T.x,T.y,3.06,.255,1100,t,{ph:2.1,dust:44,wob:.01});lf(c,T.x,T.y,8.5,t);rn(c,t,{n:66,x0:500,x1:1276,y0:-20,y1:640,a:.95});
for(const q of[[600,514,88],[806,490,110],[1004,482,92],[742,632,72]])fm(c,q[0],q[1],q[2],10,t,6,q[0]+3,.45);
for(let i=0;i<22;i++){const u=((i*37+t*24)%300)/300;c.fillStyle=A('236,246,243',.16*(1-u));c.beginPath();c.arc(600+(i*53)%410-20+u*70,500+(i*29)%90-u*34-u*u*18,1.2,0,TA)}wp(c,[[90,200,150,.35,.15],[120,330,180,.3,.14],[80,470,140,.4,.12],[220,260,170,.33,.13],[240,520,160,.35,.12],[350,140,130,.32,.12],[360,580,140,.28,.12]],t);mm(c,[[242,178,276,112],[250,300,286,134],[250,432,290,140],[250,560,280,120]],t,12);sg(c,394,t,14,'200,226,232',.16);for(const q of[[600,512,88],[806,486,110],[1004,478,92],[742,628,72]])for(let k=0;k<3;k++)wv(c,q[0]+Math.sin(t*1.3+k+q[0])*8,q[1]+7+k*6,q[2]*.92,3,t+k+q[0],'236,246,243',.24*(.5+.5*Math.sin(t*1.6+k)),2.2)}
const S3={L:{x:110,y:223.7},S:[['cargo',415,415,1.52,.2],['fishing',612,448,1.44,1.5],['cruise',841,433,1.36,2.7],['rescue',1041,355,1.26,.9],['sail',1150,242,1.18,3.4]],A:[32,24,16,8,1],C:[[628,540,280],[628,500,280],[628,96,280],[950,392,280],[760,96,280]]};
const S3N=['เรือสินค้า','เรือประมง','เรือสำราญ','เรือช่วยเหลือ','เรือใบเล็ก'],S3D=['ลดความเร็ว รอคลื่นลูกถัดไป','เลี่ยงโขดหิน เข้าใกล้ฝั่ง','คงเส้นทาง เพิ่มระยะเฝ้าระวัง','เปิดไฟฉุกเฉิน แจ้งพิกัด','กลับเข้าอ่าวก่อนลมเปลี่ยน'];
const shIx=v=>{const a=32-v*.31;let b=0,d=99;for(let i=0;i<5;i++){const q=Math.abs(a-S3.A[i]);if(q<d){d=q;b=i}}return b};
function s3(c){
R(c,0,0,1280,720,lg(c,0,0,0,120,[[0,'#06111c'],[.7,'#0d2233'],[1,'#17384a']]));sf(c,58,0,118);cb(c,62,640,31,5,.26);se(c,92,0,{top:'#1c465a',mid:'#113245',bot:'#071620',waves:70,seed:41,glow:true,gx:220,gy:94,gr:420,ga:.16});
for(let i=0;i<20;i++)wv(c,128+Math.sin(i*1.4)*8,112+i*6.2,20+i*4.4,2,i,'255,226,156',.18*(1-i/28),1.6+i*.08);
for(let i=0;i<7;i++){const y=628+i*11;c.strokeStyle=A('160,200,214',.12-i*.01);c.lineWidth=2.2;c.beginPath();c.moveTo(190+i*20,y);c.quadraticCurveTo(660,y-10-i*2,1270,y+3);c.stroke()}
const T=tw(c,110,792,640,{on:true});S3.L.x=T.x;S3.L.y=T.y;
C(c,132,550,88,'rgba(8,19,28,.9)');Ar(c,132,550,84,0,TA,'rgba(201,163,99,.9)',5);Ar(c,132,550,78,0,TA,Y(.35),1.6);for(let i=0;i<10;i++){const a=i/10*TA;C(c,132+Math.cos(a)*84,550+Math.sin(a)*84,3.4,'#e6c27b');C(c,133+Math.cos(a)*84,551+Math.sin(a)*84,1.4,'rgba(20,32,40,.6)')}
rr(c,216,506,236,62,8,lg(c,216,506,216,568,[[0,'#efd79c'],[.38,'#cda55f'],[.7,'#e7c783'],[1,'#8e6c37']]),'rgba(60,40,16,.55)',2);R(c,228,511,212,3,'rgba(255,248,214,.32)');for(const q of[[227,515],[441,515],[227,559],[441,559]]){C(c,q[0],q[1],3.2,'#7a5a2c');C(c,q[0]-.8,q[1]-.8,1.3,'rgba(255,240,200,.7)')}
for(const q of S3.S)sh(c,q[0],q[1],q[2],q[3],.14,0,false,q[4]);fg(c,[[360,165,190,105],[410,265,220,120],[350,335,180,100]],'238,225,194');gl(c,110,223,230,.11,'255,226,160',.35);for(let i=0;i<6;i++)wv(c,166+i*23,638+i*6,50+i*8,2,i,'200,226,232',.14,1.8);
for(let i=0;i<8;i++)L(c,[298+((i*37)%80),126+i*26,510-((i*23)%60),120+i*26],W(.12),1.4);R(c,0,660,1280,60,'rgba(4,12,19,.42)')}
function d3(c,t){
sf(c,44,t,104);const ai=shIx(state.beam),q=S3.S[ai],an=S3.A[ai]*PI/180,T=S3.L,cp=S3.C[ai],cx=cp[0]+cp[2]/2,cy=cp[1]+45;
fg(c,[[cx,cy,250,105,0]],'241,228,197',.95);
bm(c,T.x,T.y,an,.105,1220,t,{ph:1.1,dust:46,wob:.007});lf(c,T.x,T.y,17,t);
for(let i=0;i<5;i++){const s2=S3.S[i],lit=i===ai?1:.05;sh(c,s2[0],s2[1],s2[2],s2[3],lit,t,false,s2[4])}gl(c,q[1],q[2]-18,90,.22);
wp(c,[[300,140,140,.2,.16],[310,230,160,.16,.15],[290,320,150,.18,.14],[430,170,130,.15,.13],[420,300,150,.12,.12]],t);
for(let i=0;i<18;i++)wv(c,190+((i*37)%100)/100*330+t*2,210+i*11,48,3,i,'255,226,160',.17*(.5+.5*Math.sin(t*1.2+i)),1.7);const ka=(225+ai*25*2.7)*PI/180;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=Y(.7);c.lineWidth=3.4;c.beginPath();c.arc(132,550,84,225*PI/180-PI/2,ka-PI/2);c.stroke();C(c,132+Math.sin(ka)*84,550-Math.cos(ka)*84,4,Y(.95));c.restore();for(let i=0;i<5;i++){const a=(225+2.7*[0,25,50,75,100][i])*PI/180;C(c,132+Math.sin(a)*95,550-Math.cos(a)*95,2.2,Y(.5))}for(let i=0;i<9;i++)wv(c,q[1]+Math.sin(t*1.4+i)*3,q[2]+16+i*4.2,22-i*1.6,2,i+q[2],'255,220,150',.3*(1-i/10)*(.6+.4*Math.sin(t*1.6+i)),2.2-i*.15);mm(c,[[360,165,190,105],[410,265,220,120],[350,335,180,100]],t,10)}
const S4={L:{x:378,y:126},P:[[820,160,170,100],[1000,150,220,105],[870,330,220,150],[1010,350,220,165],[870,500,220,140],[1010,525,230,140],[1150,300,150,180],[1140,520,150,105]]};
const hw4=y=>112+70*Math.pow(cl((y-168)/482,0,1),1.05),ih4=y=>Math.max(1,hw4(y)-20);
function s4(c){
R(c,0,0,1280,720,lg(c,0,0,0,580,[[0,'#05101a'],[.5,'#0c2030'],[.86,'#143447'],[1,'#1a3c4f']]));sf(c,46,0,260);cb(c,180,520,43,6,.3);se(c,566,0,{top:'#1c4255',mid:'#0f2b3c',bot:'#06131d',waves:30,seed:61});
const cx=378,base=648,mo=[70,720,130,672,230,640,380,632,520,640,610,676,650,720];P(c,mo,lg(c,0,630,0,720,[[0,'#1a303d'],[.45,'#10232f'],[1,'#06121b']]));
for(let i=0;i<7;i++){const bx=236+i*40;P(c,[bx-6,168,bx+6,168,bx,186],'#102331')}
rr(c,208,158,340,10,4,'#0b1b27');rr(c,208,156,340,6,3,'#b58f55');R(c,214,157,328,2,Y(.55));for(let i=0;i<9;i++)C(c,222+i*38,166,1.7,i%2?'rgba(30,50,62,.9)':Y(.28));
P(c,[252,96,300,60,378,54,456,60,504,96],lg(c,250,0,506,0,[[0,'#3b2620'],[.35,'#8f3d2e'],[.62,'#b5553c'],[1,'#2e1d19']]));for(let i=-1;i<=1;i++)L(c,[378+i*58,96,378,55],'rgba(255,224,166,.3)',2);
L(c,[252,96,504,96],K(.55),2);L(c,[378,54,378,26],'#c9a363',3);C(c,378,34,4,'#e6c27b');L(c,[360,22,396,22],Y(.9),2);
P(c,[266,96,270,156,486,156,490,96],'rgba(255,226,160,.14)');R(c,262,96,232,8,'#0b1b27');for(let i=-2;i<=2;i++){const bx=378+i*37;L(c,[bx+(bx-378)*.02,98,bx+(bx-378)*.06,156],'rgba(20,42,56,.96)',3)}
L(c,[264,126,492,126],'#b58f55',3.4);gl(c,378,128,84,.55);for(let i=0;i<3;i++)El(c,378,128,26-i*7,32-i*6,0,0,TA,i===1?'rgba(255,248,216,.96)':Y(.66),2.4);E(c,378,128,10,16,0,'rgba(255,247,216,.95)');R(c,364,148,28,8,'#c9a363');
for(let sd=0;sd<2;sd++){for(let i=0;i<4;i++){const bx=sd?496+i*9:260-i*9;L(c,[bx,158,bx,128],'rgba(28,50,64,.96)',2.4)}L(c,[sd?488:268,128,540,128],'rgba(201,163,99,.95)',2.4)}
for(let sd=0;sd<2;sd++){c.beginPath();for(let y=168;y<=base;y+=24)c.lineTo(cx+sd*hw4(y),y);for(let y=base;y>=168;y-=24)c.lineTo(cx+sd*ih4(y),y);c.closePath();c.fillStyle=lg(c,cx-190,0,cx+190,0,[[0,'#22394a'],[.45,'#3c5c6e'],[.7,'#273f50'],[1,'#0f2230']]);c.fill()}
for(let row=0;row<12;row++){const y=170+row*40,oh=hw4(y),ih=ih4(y);L(c,[cx-oh,y,cx-ih,y,cx+ih,y,cx+oh,y],K(.62),1.2);for(let sd=-1;sd<=1;sd+=2)L(c,[cx+sd*(ih+(oh-ih)*.55),y,cx+sd*(ih+(oh-ih)*.55),y+40],K(.45),1);L(c,[cx-ih,y,cx-ih,y+40],'rgba(255,232,180,.16)',1.2);L(c,[cx+ih,y,cx+ih,y+40],'rgba(255,232,180,.16)',1.2)}
c.save();c.beginPath();c.moveTo(cx-ih4(168),168);c.lineTo(cx+ih4(168),168);for(let y=168;y<=642;y+=24)c.lineTo(cx+ih4(y),y);c.lineTo(cx-ih4(642),642);for(let y=642;y>=168;y-=24)c.lineTo(cx-ih4(y),y);c.closePath();c.clip();
R(c,cx-200,160,400,500,lg(c,0,168,0,648,[[0,'#3e3325'],[.3,'#2a2a29'],[.65,'#16242d'],[1,'#0b1721']]));c.save();c.globalCompositeOperation='lighter';R(c,cx-200,160,400,500,rg(c,378,220,0,430,[[0,'rgba(255,208,136,.4)'],[.4,'rgba(255,196,120,.14)'],[1,'rgba(255,196,120,0)']]));c.restore();
for(let i=0;i<11;i++)L(c,[cx-200,180+i*44,cx+200,180+i*44],K(.28),1);
// F5 lamp room
R(c,350,214,56,9,'#8a6a3c');R(c,356,222,44,24,'#c9a363');for(let i=0;i<3;i++)El(c,378,198,25-i*6,25-i*5,0,0,TA,Y(.7),2);R(c,352,246,52,5,'#f2d694');C(c,346,238,4,Y(.6));C(c,410,238,6,'#2a2018');Ar(c,410,238,6,0,TA,'#d8b877',2);
// F4 watch room
P(c,[290,292,290,282,304,270,318,282,318,292],'#0a1722',Y(.6),1.6);R(c,322,326,118,7,'#7d5a36');R(c,328,333,6,15,'#553a24');R(c,430,333,6,15,'#553a24');P(c,[352,326,386,321,392,326,358,328],'#f2e3c2');R(c,398,316,8,10,'#1e140d');C(c,402,314,3,'#c9a363');L(c,[440,326,440,304,430,326,430,344,440,326,440,344],'#8c6a40',3);L(c,[336,303,288,282],'#e6c27b',5);L(c,[326,304,316,340,326,304,338,340],'#4a3a24',2);C(c,424,286,11,'#f2e6c8','#8a6a3c',2.6);L(c,[424,286,424,278,424,286,430,289],'#2a2018',1.6);for(let i=0;i<3;i++)L(c,[293+i*8,326,297+i*8,300],B(.42),1);
// F3 quarters
R(c,318,398,118,8,'#6f4b2d');R(c,320,409,114,26,'#222f38');P(c,[322,410,378,402,430,412,432,435,322,437],'#33495a');for(let i=0;i<3;i++)L(c,[336+i*32,412,339+i*32,424,334+i*32,435],B(.25),1.2);E(c,332,410,15,7,-.1,'#ead9b6');L(c,[316,392,316,437,444,392,444,437,316,396,444,396],'#c9a363',2.2);R(c,454,414,24,7,'#795535');R(c,460,421,5,20,'#4d3521');R(c,464,404,8,10,'#d9b36a');E(c,468,400,5,7,0,'#ffe9b5');gl(c,468,400,30,.4);L(c,[424,372,424,388],'#c9a363',1.4);C(c,424,393,5,'#ffe9b5');gl(c,424,393,24,.38);E(c,372,447,52,7,0,'rgba(150,60,42,.55)');
// F2 store
for(const y of[478,502,526])R(c,312,y,118,5,'#5b3f27');R(c,314,478,5,68,'#5b3f27');R(c,425,478,5,68,'#5b3f27');for(let i=0;i<4;i++){const bx=328+i*24,by=511-(i%2)*24;rr(c,bx,by,12,18,3,i%2?'#b26a3c':'#8f9c93');R(c,bx+2,by+2,2,11,Y(.35));R(c,bx+4,by-3,4,4,'#e6c27b')}
for(let i=0;i<3;i++)El(c,350,539,15-i*3,9-i*2,0,0,TA,i%2?'#d9b87e':'#9b7a48',2);rr(c,436,510,34,30,6,'#73502f');L(c,[436,520,470,520,436,530,470,530],'#b58f55',2);R(c,392,530,32,13,'#3d5262');
// F1 engine
P(c,[288,642,288,600,304,578,320,600,320,642],'#0a1722',Y(.55),2);gr(c,378,604,19,10,.3,true);gr(c,414,618,13,8,-.4,true);C(c,445,604,10,'#c9a363');C(c,445,604,5.5,'#253746');L(c,[445,604,459,598],Y(.7),1.4);L(c,[486,566,486,608],'rgba(201,163,99,.8)',2);R(c,477,608,18,24,'#46505a');R(c,479,610,3,20,Y(.2));R(c,336,624,28,14,'#6f4b2d');Ar(c,346,606,8,0,TA,'#b58f55',2);L(c,[346,606,350,602],Y(.7),1.4);
// stairs + inner edge lines
for(let i=0;i<14;i++){const sy=606-i*29,sx=466-i*6;P(c,[sx-24,sy,sx+20,sy,sx+20,sy+7,sx-24,sy+7],i%2?'#5c4028':'#4b3320');L(c,[sx-24,sy,sx+20,sy],Y(.55),1.6)}
for(let i=0;i<7;i++){const sy=604-i*58,sx=482-i*12;L(c,[sx,sy,sx,sy-26],'rgba(30,52,66,.95)',2.4)}L(c,[484,578,378,166],'rgba(201,163,99,.95)',2.6);
L(c,[cx-ih4(168),168,cx-ih4(330),330,cx-ih4(500),500,cx-ih4(642),642],Y(.62),2.2);L(c,[cx+ih4(168),168,cx+ih4(330),330,cx+ih4(500),500,cx+ih4(642),642],Y(.62),2.2);c.restore();
for(const q of[[252,261],[362,370],[458,466],[552,559],[638,648]]){const y0=q[0],y1=q[1],h=hw4(y0)-20;R(c,cx-h,y1,2*h,7,'#0a1620');R(c,cx-h,y1+6,2*h,6,K(.56));P(c,[cx-h-.5,y0,cx+h+.5,y0,cx+h+2,y1,cx-h-2,y1],'#b58f55');R(c,cx-h,y0,2*h,2.2,Y(.55));for(let k=0;k<4;k++)C(c,cx-h+22+k*(2*h-44)/3,y0+4.6,1.5,k%2?'rgba(40,56,62,.7)':Y(.45))}
L(c,[cx-hw4(168),168,cx-hw4(330),330,cx-hw4(500),500,cx-hw4(648),648],Y(.5),2);L(c,[cx+hw4(168),168,cx+hw4(330),330,cx+hw4(500),500,cx+hw4(648),648],Y(.5),2);
P(c,[cx-206,648,cx+206,648,cx+214,664,cx-214,664],'#1a303d');R(c,cx-205,648,410,2.4,Y(.28));
const mg=mk(404);for(let i=0;i<14;i++){const u=mg(),x=140+u*420,y=655+Math.abs(u-.5)*-22+mg()*8;L(c,[x,y,x+3,y-10,x+(mg()-.5)*10,y-18-mg()*8],i%3?'rgba(24,52,46,.95)':'rgba(9,30,27,.95)',1.6)}
fg(c,S4.P);for(let i=0;i<6;i++)L(c,[820+((i*61)%100),132+i*72,1180-((i*37)%90),122+i*72],W(.12),1.5);
R(c,0,634,1280,86,lg(c,0,634,0,690,[[0,'rgba(6,14,22,0)'],[.55,'rgba(6,14,22,.8)'],[1,'rgba(6,14,22,.97)']]))}
function d4(c,t){
sf(c,36,t,240);const T=S4.L;bm(c,T.x,T.y,.36,.42,960,t,{ph:2.6,dust:42,wob:.01});lf(c,T.x,T.y,20,t);rn(c,t,{n:40,x0:0,x1:1280,y0:-20,y1:640,a:.72,speed:1.1});
for(let i=0;i<10;i++){const u=((i*.049+t*.035)%1);C(c,386+Math.sin(u*6+i)*34,176+u*440,1.3+i%2,Y(.22*(1-u)*(.6+.4*Math.sin(t*1.7+i))))}
wp(c,[[840,160,150,.1,.12],[880,300,140,.12,.11],[860,460,150,.1,.12],[900,600,140,.12,.1]],t);mm(c,S4.P,t,14)}
const S5={L:{x:392,y:330},P:[[860,160,125,62],[850,250,150,90],[960,250,150,90],[880,360,170,85],[1010,360,170,85],[1100,360,120,70],[900,490,150,80],[1030,500,140,80],[900,580,150,70],[840,590,120,60]]};
const lh=y=>198-62*Math.pow(Math.abs(y-330)/230,1.55);
function s5(c){
R(c,0,0,1280,720,lg(c,0,0,0,720,[[0,'#071320'],[.45,'#0c2030'],[1,'#081420']]));
for(let i=0;i<3;i++){const px=38+i*196,w=164,top=112,bot=590;c.save();c.beginPath();c.moveTo(px,bot);c.lineTo(px,top+34);c.quadraticCurveTo(px+w/2,top-24,px+w,top+34);c.lineTo(px+w,bot);c.closePath();c.clip();R(c,px,top-30,w,bot-top+40,lg(c,0,top,0,bot,[[0,'#071726'],[.55,'#102f42'],[.74,'#1a3d4f'],[1,'#0a1f2c']]));sf(c,8,0,220);for(let k=0;k<4;k++)L(c,[px+4,430+k*24,px+w-4,430+k*24],B(.14),1.4);for(let k=0;k<4;k++){const rx=px+16+((k*43)%(w-32)),ry=top+40+((k*67)%340);L(c,[rx,ry,rx-5,ry+22],B(.22),1)}c.restore();c.strokeStyle='#0a1722';c.lineWidth=10;c.beginPath();c.moveTo(px,bot);c.lineTo(px,top+34);c.quadraticCurveTo(px+w/2,top-24,px+w,top+34);c.lineTo(px+w,bot);c.stroke();c.strokeStyle=Y(.3);c.lineWidth=2;c.beginPath();c.moveTo(px+6,bot);c.lineTo(px+6,top+34);c.quadraticCurveTo(px+w/2,top-14,px+w-6,top+34);c.stroke();L(c,[px+w/2,top-10,px+w/2,bot],'#0a1722',6)}
const cx=392,cy=330;E(c,cx,588,238,18,0,'rgba(5,13,20,.55)');L(c,[176,120,200,100,236,96,176,120,204,146,240,148],'#b58f55',3);L(c,[608,120,584,100,548,96,608,120,580,146,544,148],'#b58f55',3);
P(c,[266,566,518,566,536,640,248,640],lg(c,260,566,530,566,[[0,'#4c371b'],[.3,'#b68f54'],[.55,'#f0d08a'],[.78,'#a58048'],[1,'#3e2c16']]));R(c,274,572,232,4,Y(.35));for(let i=0;i<8;i++)C(c,276+i*31,584,2.3,Pc(.75));E(c,cx,642,142,16,0,'#0e1e2a');E(c,cx,634,136,14,0,'#b58f55');E(c,cx,630,116,8,0,'#e5c17b');gr(c,356,606,18,9,-.3,true);gr(c,418,616,12,7,.55,true);C(c,478,600,11,'#c9a363');C(c,478,600,6,'#26373f');L(c,[478,600,496,594],'rgba(255,240,196,.8)',2);
for(let sd=0;sd<2;sd++){const px=sd?616:160;R(c,px,96,16,470,lg(c,px,0,px+16,0,[[0,'#4d381b'],[.32,'#c69d5b'],[.58,'#f4d896'],[1,'#6f5225']]));for(let k=0;k<9;k++){C(c,px+8,116+k*50,2.2,Pc(.75));C(c,px+7,115+k*50,1,Y(.8))}}
El(c,cx,94,236,22,0,0,PI,'#c9a363',15);El(c,cx,90,233,19,0,0,PI,'#f1d391',5);
for(let i=0;i<7;i++){const y0=112+i*64,y1=y0+60,hf=lh((y0+y1)/2),inn=Math.max(26,hf-48);for(let sd=-1;sd<=1;sd+=2){const ox=sd*hf,ix=sd*inn;c.beginPath();c.moveTo(cx+ix,y0+2);c.lineTo(cx+ox,y0+10);c.lineTo(cx+ox+sd*3,y1-10);c.lineTo(cx+ix,y1-2);c.closePath();c.globalAlpha=.82;c.fillStyle=lg(c,cx-40,y0,cx+40,y1,[[0,'#9bd2d6'],[.35,'#e8efdb'],[.55,'#ffe6ac'],[.8,'#fff4cf'],[1,'#b7a57d']]);c.fill();c.globalAlpha=1;c.strokeStyle='rgba(255,244,208,.82)';c.lineWidth=1.6;c.stroke();L(c,[cx+ox-sd*8,y0+12,cx+ox-sd*10,y1-12],'rgba(255,255,240,.55)',2.6);L(c,[cx+ox-sd*18,y0+16,cx+ox-sd*20,y1-16],'rgba(255,255,245,.22)',1.4)}L(c,[cx-hf-4,y1+1,cx+hf+4,y1+1],'rgba(92,66,28,.8)',3)}
E(c,cx,cy,72,58,0,'rgba(255,226,158,.14)');for(let i=0;i<3;i++)El(c,cx,cy,80-i*24,50-i*14,0,0,TA,i===1?'rgba(255,250,228,.95)':Y(.7),2.6);
R(c,cx-18,cy+30,36,24,'#8d6a3b');R(c,cx-22,cy+52,44,7,'#c9a363');R(c,cx-9,cy+14,18,20,'#e6c27b');gl(c,cx,cy,96,.62);E(c,cx,cy-3,13,22,0,'rgba(255,224,150,.95)');E(c,cx,cy+2,5.5,13,0,'rgba(255,248,224,.98)');
for(let i=0;i<7;i++){const yy=130+i*62,sd=i%2?1:-1;L(c,[cx,cy,cx+sd*(lh(yy)-26),yy+18],G(.22),1.3);L(c,[cx+sd*(lh(yy)-4),yy+22,cx+sd*640,yy+22],G(.22),1.3)}
const g2=mk(515);for(let i=0;i<16;i++){const yy=124+g2()*392,sd=i%2?1:-1,ix=sd*(lh(yy)-16-g2()*30);L(c,[cx+ix-5,yy-5,cx+ix+5,yy+5,cx+ix+5,yy-5,cx+ix-5,yy+5],W(.25+g2()*.5),1.6)}
fg(c,S5.P);for(let i=0;i<6;i++)L(c,[840+((i*53)%80),160+i*76,1180-((i*29)%90),152+i*76],W(.11),1.5)}
function d5(c,t){
bm(c,640,318,0,.34,690,t,{ph:1.2,dust:38,wob:.004,alpha:.95});bm(c,640,292,-.055,.11,700,t,{ph:2.1,dust:10,wob:.004,alpha:.8});bm(c,640,368,.055,.11,700,t,{ph:3.2,dust:10,wob:.004,alpha:.8});
const f=.86+.1*Math.sin(t*2.3)+.04*Math.sin(t*5.1);gl(c,392,330,100*f,.45,undefined,.3);gl(c,392,330,40*f,.8,'255,250,230',.24);E(c,392,332,5.5,13,0,'#fff9e9');
const g2=mk(9001);for(let i=0;i<12;i++){const y0=126+g2()*392,sd=i%2?1:-1,ix=sd*(lh(y0)-18-g2()*36),s=2+g2()*4,al=.2+.5*(.5+.5*Math.sin(t*(1.4+g2()*1.8)+i*2.1));L(c,[392+ix-s,y0,392+ix+s,y0,392+ix,y0-s,392+ix,y0+s],W(al),1.6)}
wp(c,[[860,190,150,0,.11],[860,340,160,0,.12],[860,500,150,0,.11],[1010,610,140,0,.1],[1120,280,130,0,.1]],t);mm(c,S5.P,t,12)}
const S6={p:{x:916,y:520,r:42},b:{x:108,y:226}};
function s6(c){
R(c,0,0,1280,720,lg(c,0,0,0,480,[[0,'#07131f'],[.55,'#0d2130'],[1,'#122c3b']]));
for(let i=0;i<6;i++)L(c,[40+i*210,66,40+i*210,470],'rgba(255,226,160,.045)',2);for(let i=0;i<6;i++)L(c,[0,86+i*62,1280,86+i*62],K(.4),2);
c.save();c.beginPath();c.moveTo(46,430);c.lineTo(46,152);c.quadraticCurveTo(186,52,326,152);c.lineTo(326,430);c.closePath();c.clip();R(c,40,60,296,380,lg(c,0,80,0,440,[[0,'#061421'],[.5,'#0d2638'],[.72,'#173b4f'],[1,'#0a2130']]));sf(c,16,0,240);R(c,40,352,300,80,'#0e2c3d');for(let i=0;i<6;i++){const y=360+i*9;c.strokeStyle=B(.14);c.lineWidth=1.2;c.beginPath();c.moveTo(56,y);c.quadraticCurveTo(180,y-4,314,y+2);c.stroke()}P(c,[52,350,320,150,320,196,60,392],lg(c,20,330,320,150,[[0,G(0)],[.6,G(.22)],[1,G(.05)]]));for(let i=0;i<8;i++)L(c,[60+((i*47)%244),100+((i*61)%290),55+((i*47)%244),124+((i*61)%290)],B(.28),1);c.restore();
c.strokeStyle='#0a1722';c.lineWidth=15;c.beginPath();c.moveTo(46,430);c.lineTo(46,152);c.quadraticCurveTo(186,52,326,152);c.lineTo(326,430);c.stroke();c.strokeStyle=Y(.34);c.lineWidth=2.4;c.beginPath();c.moveTo(55,430);c.lineTo(55,152);c.quadraticCurveTo(186,64,317,152);c.lineTo(317,430);c.stroke();L(c,[186,86,186,430],'#0a1722',7);L(c,[46,294,326,294],'#0a1722',7);
rr(c,28,432,318,14,4,'#2a3e4b');R(c,36,434,300,3,Y(.25));
R(c,0,470,1280,250,lg(c,0,470,0,720,[[0,'#3a291b'],[.22,'#2c1f15'],[.7,'#1a120d'],[1,'#0d0906']]));for(let i=0;i<4;i++)L(c,[80+i*400,470,66+i*400,720],K(.5),3);
const gr=mk(606);for(let i=0;i<14;i++){const x=gr()*1280,y=490+gr()*200;L(c,[x,y,x+60,y+4,x+140+gr()*60,y+2],'rgba(255,222,160,.06)',1.4)}gl(c,800,380,500,.16,'255,208,134',.4);
E(c,800,618,460,24,0,'rgba(0,0,0,.45)');rr(c,352,146,892,474,18,lg(c,350,0,1250,0,[[0,'#4b241c'],[.3,'#6b3528'],[.52,'#53271e'],[.74,'#743c2c'],[1,'#3d1c16']]));rr(c,360,150,880,456,12,0,'rgba(255,214,150,.42)',2);rr(c,372,164,856,428,9,0,'rgba(255,214,150,.24)',1.4);
for(let i=0;i<4;i++)P(c,[386+i*2,600+i*2.1,1216-i*2,600+i*2.1,1212-i*2,604+i*2.1,392+i*2,604+i*2.1],i%2?'#d8c49a':'#c4ae82');
c.beginPath();c.moveTo(388,164);c.quadraticCurveTo(590,154,800,168);c.lineTo(800,590);c.quadraticCurveTo(590,604,392,592);c.quadraticCurveTo(382,378,388,164);c.closePath();c.fillStyle=lg(c,388,0,800,0,[[0,'#e9d6ad'],[.08,'#f6e9cb'],[.55,'#fbf1d7'],[.86,'#f3e3bf'],[1,'#c9b38a']]);c.fill();
c.beginPath();c.moveTo(800,168);c.quadraticCurveTo(1006,154,1210,164);c.quadraticCurveTo(1216,378,1206,592);c.quadraticCurveTo(1002,604,800,590);c.closePath();c.fillStyle=lg(c,800,0,1210,0,[[0,'#c9b38a'],[.14,'#f3e3bf'],[.48,'#fbf1d7'],[.92,'#f6e9cb'],[1,'#e3cfa4']]);c.fill();
R(c,770,164,60,428,lg(c,770,0,830,0,[[0,'rgba(60,40,20,0)'],[.42,'rgba(60,40,20,.42)'],[.5,'rgba(40,26,12,.6)'],[.58,'rgba(60,40,20,.42)'],[1,'rgba(60,40,20,0)']]));
for(let i=0;i<13;i++){const y=220+i*28;L(c,[410,y,790,y,838,y,1196,y],'rgba(110,86,52,.14)',1)}L(c,[412,196,412,580],'rgba(150,60,44,.22)',1.2);L(c,[838,196,838,580],'rgba(150,60,44,.22)',1.2);
const hr=mk(707);for(let r=0;r<3;r++){let x=428,y=410+r*32;while(x<730){const w=24+hr()*48;c.strokeStyle='rgba(42,28,16,.5)';c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.35,y-6,x+w*.62,y+1);c.quadraticCurveTo(x+w*.82,y+4,x+w,y-1);c.stroke();x+=w+10+hr()*8}}
for(let r=0;r<2;r++){let x=870,y=430+r*22;while(x<1080){const w=22+hr()*36;L(c,[x,y,x+w*.5,y-4,x+w,y+1],'rgba(42,28,16,.42)',1.5);x+=w+9}}
Ar(c,742,558,16,0,TA,'rgba(150,58,44,.5)',2);C(c,742,558,7,'rgba(150,58,44,.22)');
P(c,[798,158,812,158,816,652,806,636,796,652],'#7b2c24');
for(let i=0;i<7;i++)rr(c,402+i*56,112,54,54,8,'rgba(20,12,8,.5)');
C(c,916,520,52,'#0a1722');Ar(c,916,520,50,0,TA,'#c9a363',5);Ar(c,916,520,46,PI*1.05,PI*1.85,Y(.55),1.6);C(c,916,520,42,'#06131d');
// desk: inkwell+quill, mug, compass
rr(c,150,570,38,48,7,lg(c,150,566,186,566,[[0,'#0a1d28'],[.4,'#316071'],[.7,'#1a3b48'],[1,'#081820']]));rr(c,154,588,30,26,5,'#0b0f12');R(c,151,566,36,10,'#d3ac69');R(c,154,568,8,6,Y(.5));L(c,[176,590,214,500,268,430],'#e8d7b2',3);for(let i=0;i<7;i++){const u=i/7,x=176+92*u+Math.sin(u*3)*6,y=590-160*u;L(c,[x,y,x+Math.cos(-.9+u*.5)*18+14,y+Math.sin(-.9+u*.5)*16-6],A('245,235,210',.55+.3*Math.sin(i)),1.4)}
rr(c,70,576,44,52,7,lg(c,70,560,116,560,[[0,'#1b3a46'],[.5,'#4c7885'],[1,'#14303b']]));Ar(c,118,600,15,-1.1,1.1,'#5e8894',6);E(c,92,577,20,6,0,'rgba(9,18,24,.8)');
C(c,1196,620,23,'#0f202b');Ar(c,1196,620,20,0,TA,'#c9a363',4);L(c,[1196,606,1200,622,1196,634,1192,622],RED,2.4);C(c,1196,607,2,GOLD);P(c,[1194,164,1210,164,1206,180],'#f9efd2','rgba(120,90,50,.3)',1);E(c,690,566,7,4,.4,'rgba(30,20,14,.5)');C(c,704,572,2.4,'rgba(30,20,14,.45)');Ar(c,858,560,20,0,TA,'rgba(110,70,35,.22)',3);L(c,[1194,180,1188,560],'rgba(255,250,230,.35)',2);for(let i=0;i<4;i++)L(c,[794+i*4,164,798+i*4,190],'rgba(60,40,20,.18)',2)}
function d6(c,t){
const a=.30+(state.night-3)*.014+Math.sin(t*.3)*.01;bm(c,S6.b.x,S6.b.y,a,.205,1060,t,{ph:1.4,dust:36,wob:.008,alpha:.6});gl(c,880+state.night*8,330,250,.07+.02*Math.sin(t*1.1),'255,226,166',.4);
c.save();c.beginPath();c.rect(52,96,268,330);c.clip();rn(c,t,{n:26,x0:52,x1:320,y0:80,y1:430,a:.75,slant:.16,speed:1.15});c.restore();
const p=S6.p,n=state.night|0,g=mk(909+n*31),X=p.x-p.r,Y0=p.y-p.r;c.save();c.beginPath();c.arc(p.x,p.y,p.r,0,TA);c.clip();R(c,X,Y0,p.r*2,p.r*2,'#0b1c29');
if(n===0||n===6){for(let i=0;i<9;i++)C(c,X+g()*p.r*2,Y0+g()*p.r*2,1+g()*1.3,Y(.5+.4*Math.sin(t*1.5+i)));L(c,[p.x-20,p.y-24,p.x-14,p.y+2],'rgba(255,236,180,.85)',9);if(n===0){L(c,[p.x-30,p.y+12,p.x,p.y+8+Math.sin(t)*2,p.x+30,p.y+12],B(.6),1.4)}else{L(c,[p.x-10,p.y-28,p.x-4,p.y-36,p.x+2,p.y-28,p.x-4,p.y-20],'rgba(255,236,180,.9)',1.5);C(c,p.x+12,p.y-16,2.2,'rgba(255,236,180,.9)')}}
else if(n===1){for(let i=0;i<3;i++)E(c,p.x+Math.sin(t*.3+i)*6,p.y-18+i*15,38-i*4,8,0,A('150,178,188',.16+.05*Math.sin(t*.8+i)))}
else if(n===2){R(c,X,p.y+8,p.r*2,p.r,'rgba(12,44,60,.9)');for(let i=0;i<3;i++){c.strokeStyle=B(.35+.2*Math.sin(t*1.5+i));c.lineWidth=2;c.beginPath();c.moveTo(p.x-38,p.y+6+i*13);c.quadraticCurveTo(p.x,p.y-8+i*13+Math.sin(t*2+i)*3,p.x+38,p.y+6+i*13);c.stroke()}}
else if(n===3){E(c,p.x,p.y-22,36,12,0,'rgba(90,110,118,.4)');for(let i=0;i<6;i++){const x=p.x-32+((i*19+t*20)%64);L(c,[x,p.y-18,x-5,p.y+8+(i%3)*8],B(.45),1.2)}}
else if(n===4){R(c,X,p.y+14,p.r*2,p.r,'rgba(10,36,50,.8)');for(let i=0;i<4;i++){const x=p.x-28+((i*29+t*30)%56);L(c,[x,p.y-24+i*7,x+12,p.y-32+i*7,x+24,p.y-26+i*7],'rgba(230,214,180,.42)',1.5)}P(c,[p.x-6,p.y+8,p.x-6,p.y-8,p.x+12,p.y+4],0,'rgba(255,228,170,.7)',2,0)}
else{R(c,X,p.y-4,p.r*2,p.r+4,'rgba(16,58,74,.95)');for(let i=0;i<3;i++){c.strokeStyle=B(.4+.2*Math.sin(t*1.6+i));c.lineWidth=2;c.beginPath();c.moveTo(p.x-38,p.y-2+i*13);c.quadraticCurveTo(p.x-8,p.y-14+i*13,p.x+16,p.y-4+i*13);c.quadraticCurveTo(p.x+30,p.y+3+i*13,p.x+40,p.y-4+i*13);c.stroke()}}
c.restore();Ar(c,p.x,p.y,38,PI*1.08,PI*1.62,'rgba(255,246,220,.35)',2);
for(let i=0;i<2;i++){const x=84+i*12;c.strokeStyle=A('230,238,236',.16+.06*Math.sin(t*1.3+i));c.lineWidth=1.8;c.beginPath();c.moveTo(x,574);c.quadraticCurveTo(x-7,558,x+2,540);c.quadraticCurveTo(x+8,528,x-2,516);c.stroke()}
for(let i=0;i<4;i++)C(c,[166,204,1196,478][i],[570,606,604,600][i],1.6+i%2,W(.2+.4*(.5+.5*Math.sin(t*1.6+i*2))));
for(let i=0;i<7;i++){const u=((i*.14+t*.02)%1);C(c,420+u*640,250+Math.sin(u*7+i)*40+u*80,1.2,Y(.18*(.5+.5*Math.sin(t*1.2+i))))}mm(c,[[820,330,210,120],[900,520,150,90]],t,8)}
const L7={lamp:{x:1202,y:52},P:[[180,300,170,115],[330,300,230,115],[320,430,260,140],[230,475,190,90],[320,560,240,120],[520,380,190,150],[520,560,190,115],[170,560,180,95]],sh:[[70,300,105],[640,92,74],[940,622,90],[1212,560,92],[250,652,112]],ld:[[0,30,140,40,230,66,286,110,250,152,190,172,150,206,80,212,0,224],[1280,232,1196,256,1130,304,1098,368,1112,436,1150,486,1188,544,1216,608,1280,632]],ch:[752,648,806,596,866,548,910,488,928,428,970,372,1022,330,1072,300]};
L7.path=(()=>{const p=L7.ch,o=[];for(let i=0;i<=48;i++){const u=i/48*(p.length/2-1),k=Math.floor(u),f=u-k,j=Math.max(0,k-1)*2,l=k*2,m=Math.min(p.length/2-1,k+1)*2,n=Math.min(p.length/2-1,k+2)*2,f2=f*f,f3=f2*f;o.push([.5*(2*p[l]+(-p[j]+p[m])*f+(2*p[j]-5*p[l]+4*p[m]-p[n])*f2+(-p[j]+3*p[l]-3*p[m]+p[n])*f3),.5*(2*p[l+1]+(-p[j+1]+p[m+1])*f+(2*p[j+1]-5*p[l+1]+4*p[m+1]-p[n+1])*f2+(-p[j+1]+3*p[l+1]-3*p[m+1]+p[n+1])*f3)])}return o})();
const lt7=(x,y)=>{let m=0;for(const b of L7.P){const d=Math.hypot((x-b[0])/b[2],(y-b[1])/b[3]);m=Math.max(m,1-cl((d-.72)/.28,0,1))}return m*m*(3-2*m)},cl7=(x,y)=>cl(.22+Math.hypot(Math.max(84-x,x-664,0),Math.max(236-y,y-650,0))/14,.22,1);
const in7=(x,y)=>{for(const p of L7.ld){let q=0;for(let a=0,b=p.length-2;a<p.length;b=a,a+=2)if((p[a+1]>y)!=(p[b+1]>y)&&x<(p[b]-p[a])*(y-p[a+1])/(p[b+1]-p[a+1])+p[a])q^=1;if(q)return 1}return 0};
const dep7=(x,y)=>{let d=30+3*Math.sin(x*.011)+2*Math.cos(y*.013);for(const s of L7.sh){const q=Math.hypot(x-s[0],y-s[1])/s[2];if(q<1.55)d-=(1.55-q)*16}return cl(Math.round(d),2,38)};
const S7s=[];for(let i=0,g=0;i<40&&g<900;g++){const r=mk(701+g*13),x=36+r()*1212,y=40+r()*600;if(x>74&&x<680&&y>228&&y<656)continue;if(in7(x,y)||Math.hypot(x-1010,y-178)<110)continue;if(y>612&&x>686&&x<980)continue;S7s.push([x,y,dep7(x,y)]);i++}
function l7(c,x0,y0,x1,y1,m,w,al){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/26));c.lineWidth=w;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,xa=x0+(x1-x0)*u,ya=y0+(y1-y0)*u,xb=x0+(x1-x0)*v,yb=y0+(y1-y0)*v,mx=(xa+xb)/2,my=(ya+yb)/2,a=(m?lt7(mx,my):1-lt7(mx,my))*al*cl7(mx,my);if(a<.005)continue;c.strokeStyle=m?'rgba(20,39,45,'+a+')':'rgba(226,199,134,'+a+')';c.beginPath();c.moveTo(xa,ya);c.lineTo(xb,yb);c.stroke()}}
function ch7(c,m){
for(let g=100;g<=1200;g+=110)l7(c,g,28,g,692,m,1,m?.24:.14);for(let g=100;g<=640;g+=110)l7(c,28,g,1252,g,m,1,m?.24:.14);
for(let i=0;i<12;i++){const a=-PI/2+i/12*TA,dx=Math.cos(a),dy=Math.sin(a);let t=900;if(dx>0)t=Math.min(t,240/dx);if(dx<0)t=Math.min(t,980/-dx);if(dy>0)t=Math.min(t,512/dy);if(dy<0)t=Math.min(t,148/-dy);l7(c,1010+dx*90,178+dy*90,1010+dx*t,178+dy*t,m,1,m?.15:.07)}
for(let s=0;s<L7.sh.length;s++){const sh=L7.sh[s];for(let g=0;g<2;g++){const R0=sh[2]*(.58+g*.42);for(let k=0;k<28;k++){const a0=k/28*TA,a1=(k+1)/28*TA,f=((a)=>R0*(1+.16*Math.sin(3*a+s*1.7+g*.5)+.07*Math.sin(5*a+s*.8)))(a0),f1=((a)=>R0*(1+.16*Math.sin(3*a+s*1.7+g*.5)+.07*Math.sin(5*a+s*.8)))(a1);l7(c,sh[0]+Math.cos(a0)*f,sh[1]+Math.sin(a0)*f,sh[0]+Math.cos(a1)*f1,sh[1]+Math.sin(a1)*f1,m,g?.95:1.5,g?.78:.5)}}}
for(const q of S7s){const k=lt7(q[0],q[1]),a=(m?k:1-k)*cl7(q[0],q[1]);if(a<.09)continue;c.fillStyle=m?'rgba(20,39,45,'+a+')':'rgba(232,206,146,'+a+')';c.font='500 13.5px "Oranienbaum","Anuphan",serif';c.textAlign='center';c.fillText(q[2],q[0],q[1])}c.textAlign='left'}
function s7(c){
R(c,0,0,1280,720,lg(c,0,0,1280,720,[[0,'#0d2835'],[.46,'#0b2430'],[1,'#071923']]));R(c,0,0,1280,720,rg(c,640,360,120,760,[[0,'rgba(36,70,86,.24)'],[1,'rgba(2,8,13,.55)']]));
const fr=mk(771);for(let i=0;i<60;i++){const x=fr()*1280,y=fr()*700;L(c,[x,y,x+4+fr()*12,y+(fr()-.5)*3],'rgba(228,204,150,'+(.03+fr()*.05)+')',1)}
for(const s of L7.sh)gl(c,s[0],s[1],s[2]*1.1,.14);ch7(c,0);fg(c,L7.P);ch7(c,1);
for(const p of L7.ld){P(c,p,lg(c,0,60,0,240,[[0,'#1b3d38'],[.6,'#14312e'],[1,'#0d2226']]));P(c,p,0,'rgba(226,199,134,.72)',2,0);for(let i=0;i<p.length;i+=2){const nx=p[(i+2)%p.length],ny=p[(i+3)%p.length],ax=p[i],ay=p[i+1],l=Math.hypot(nx-ax,ny-ay),u=-(ny-ay)/l,v=(nx-ax)/l,n=Math.floor(l/18);for(let k=0;k<n;k++){const t=(k+.5)/n;L(c,[ax+(nx-ax)*t,ay+(ny-ay)*t,ax+(nx-ax)*t+u*8,ay+(ny-ay)*t+v*8],'rgba(226,199,134,.4)',1.1)}}}
for(const q of[[690,238],[824,604]])L(c,[q[0]-8,q[1]-8,q[0]+8,q[1]+8,q[0]+8,q[1]-8,q[0]-8,q[1]+8],'rgba(230,120,92,.8)',2);
const p7=L7.path,tr=(w,s,da)=>{c.save();c.strokeStyle=s;c.lineWidth=w;if(da)c.setLineDash(da);c.beginPath();for(let i=0;i<p7.length;i++)i?c.lineTo(p7[i][0],p7[i][1]):c.moveTo(p7[i][0],p7[i][1]);c.stroke();c.restore()};tr(25,'rgba(213,92,67,.1)');tr(2.1,'rgba(236,112,82,.92)',[11,9]);
for(let i=0;i<4;i++){const q=p7[6+i*11],g=i%2;P(c,[q[0]-5,q[1]-11,q[0]+5,q[1]-11,q[0]+7,q[1]+4,q[0]-7,q[1]+4],g?'#3e8d76':'#c44536','rgba(255,240,200,.72)',1.2);C(c,q[0],q[1]-13,2.4,g?'#b6ffe2':'#ffd7a1');gl(c,q[0],q[1]-13,18,.3)}
for(const ix of[14,32]){const q=p7[ix],a2=p7[ix+1],tx=a2[0]-q[0],ty=a2[1]-q[1],l=Math.hypot(tx,ty)||1,ux=tx/l,uy=ty/l;L(c,[q[0]-ux*7+uy*7,q[1]-uy*7-ux*7,q[0]+ux*7,q[1]+uy*7,q[0]-ux*7-uy*7,q[1]-uy*7+ux*7],'rgba(255,206,150,.85)',2.4)}
c.save();c.setLineDash([6,10]);c.strokeStyle='rgba(255,226,160,.28)';c.lineWidth=1.6;for(const r of[130,200])Ar(c,1202,44,r,PI*.72,PI*1.02,'rgba(255,226,160,.28)',1.6);c.setLineDash([]);c.restore();c.save();c.translate(880,552);c.rotate(.85);Tx(c,'14',0,0,'600 16px "Oranienbaum",serif','#d8b877','center');c.restore();c.textAlign='left';c.strokeStyle='rgba(255,240,200,.06)';c.lineWidth=2;c.beginPath();c.moveTo(662,22);c.lineTo(662,700);c.moveTo(22,418);c.lineTo(1258,418);c.stroke();const cx=1010,cy=178,R0=78;C(c,cx,cy,R0,'rgba(8,26,34,.6)');for(const r of[R0,R0-7,R0*.5])Ar(c,cx,cy,r,0,TA,'rgba(226,199,134,'+(r===R0?.8:.45)+')',r===R0?2:1);for(let i=0;i<12;i++){const a=-PI/2+i/12*TA;L(c,[cx+Math.cos(a)*(R0-12),cy+Math.sin(a)*(R0-12),cx+Math.cos(a)*(R0-2),cy+Math.sin(a)*(R0-2)],'rgba(232,206,146,.6)',i%3?1:1.8)}
for(let i=0;i<8;i++){const a=-PI/2+i*PI/4,r1=i%2?42:66,sw=PI/9;for(let sd=-1;sd<=1;sd+=2)P(c,[cx,cy,cx+Math.cos(a+sd*sw)*15,cy+Math.sin(a+sd*sw)*15,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1],i%2===0?(sd<0?'#d6b26b':'#8c3a2d'):(sd<0?'#c9a363':'#223c47'),'rgba(255,238,196,.55)',1)}
for(let i=0;i<8;i++){const a=-PI/2+i*PI/4+PI/8;P(c,[cx,cy,cx+Math.cos(a+PI/8)*12,cy+Math.sin(a+PI/8)*12,cx+Math.cos(a)*28,cy+Math.sin(a)*28],'rgba(210,184,128,.55)','rgba(255,238,196,.4)',1)}C(c,cx,cy,8,'#e6c27b');C(c,cx,cy,3.6,'#0c222c');Tx(c,'N',cx,cy-R0-10,'600 16px "Oranienbaum",serif','#ffe8a3','center');c.textAlign='left';
const sx=704,sy=632;for(let i=0;i<4;i++)R(c,sx+i*45,sy,45,10,i%2?'#d9c186':'#0d232d','rgba(226,199,134,.7)',1.2);for(let i=0;i<=2;i++)Tx(c,''+i*4,sx+i*90,sy-4,'500 13.5px "Oranienbaum","Anuphan",serif','#e7cf97','center');Tx(c,'ไมล์ทะเล',sx+200,sy+10,'500 13.5px "Oranienbaum","Anuphan",serif','#e7cf97');c.textAlign='left';
c.strokeStyle='rgba(226,199,134,.72)';c.lineWidth=2.4;c.strokeRect(12,12,1256,696);c.strokeStyle='rgba(226,199,134,.5)';c.lineWidth=1.1;c.strokeRect(20,20,1240,680);for(let x=20;x<=1260;x+=40){const k=(x-20)%200?7:13;L(c,[x,12,x,12+k],'rgba(232,206,146,.5)',1);L(c,[x,708,x,708-k],'rgba(232,206,146,.5)',1)}for(let y=20;y<=700;y+=40){const k=(y-20)%200?7:13;L(c,[12,y,12+k,y],'rgba(232,206,146,.5)',1);L(c,[1268,y,1268-k,y],'rgba(232,206,146,.5)',1)}
P(c,[1193,72,1198,30,1206,30,1211,72],'#c9a363');R(c,1196,50,14,7,'#8c3a2d');R(c,1198,37,10,13,'#ffe8a3');L(c,[1190,33,1214,33],'#c9a363',2);P(c,[1190,25,1202,13,1214,25],'#8c3a2d');gl(c,1202,44,34,.6)}
function d7(c,t){
const T=L7.lamp;bm(c,T.x,T.y,2.75,.30,1040,t,{ph:1.8,dust:46,wob:.009,alpha:.9});gl(c,T.x,T.y-14,26,.55+.12*Math.sin(t*1.9));
const u=(t*.032+.36)%1,ix=Math.floor(u*(L7.path.length-2)),A0=L7.path[ix],B0=L7.path[ix+1],a2=Math.atan2(B0[1]-A0[1],B0[0]-A0[0]),bx=A0[0],by=A0[1]+Math.sin(t*1.3)*1.6;
c.save();c.translate(bx,by);c.rotate(a2);for(let i=0;i<2;i++)L(c,[-12-i*6,4+i*2,-20-i*7,5+i*2],'rgba(230,244,240,.4)',1.4);P(c,[-11,0,11,0,7,6,-8,6],'#e3cc98');R(c,-6,-3,10,3,'#9c3c2d');L(c,[1,-2,1,-15],'#ffe8a3',1.4);C(c,1,-16,2,'#ffe8a3');c.restore();gl(c,bx,by-16,22,.35);
for(let i=0;i<8;i++)L(c,[760+((i*63)%460),300+((i*97)%330),774+((i*63)%460),300+((i*97)%330)],Y(.1+.1*Math.sin(t*1.3+i)),1.2);
wp(c,[[210,290,120,.05,.1],[330,470,130,.06,.09],[500,600,120,.05,.08]],t);mm(c,L7.P,t,14)}
const S8={sun:{x:792,y:436},tw:{x:1088,b:592,H:322},P:[[150,275,150,85],[330,320,270,120],[300,450,310,130],[280,570,280,115],[480,420,190,160],[510,560,170,110]],g:[[520,248,1.2],[610,214,.9],[700,262,1.1],[850,212,.85],[790,286,1],[430,304,.8],[960,302,.85]]};
function s8(c){
R(c,0,0,1280,720,lg(c,0,0,0,470,[[0,'#0b1a2b'],[.4,'#182e44'],[.68,'#4d4d60'],[.87,'#a87564'],[.96,'#eeb578'],[1,'#f9d59e']]));sf(c,30,0,180);cb(c,200,520,51,6,.34);cb(c,270,680,63,5,.3);
for(let i=0;i<9;i++){const y=308+i*12,ww=190+((i*73)%240),xx=40+((i*181)%1120),hh=7+((i*11)%10);E(c,xx,y,ww*.5,hh,0,'rgba(36,48,66,'+(.42+.14*(i%3))+')');E(c,xx+8,y+hh*.62,ww*.42,hh*.28,0,'rgba(255,200,142,.24)')}
c.save();c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.21;c.strokeStyle=A('255,214,150',.06);c.lineWidth=10-i*.7;c.beginPath();c.moveTo(792+Math.cos(a)*40,436+Math.sin(a)*40);c.lineTo(792+Math.cos(a)*430,436+Math.sin(a)*430);c.stroke()}c.restore();gl(c,792,436,420,.42,'255,190,116',.24);gl(c,792,436,165,.62,'255,208,142',.3);C(c,792,436,36,'#fff0c6');for(let i=0;i<5;i++)E(c,140+i*240,316+i%2*16,120+i*14,6,0,'rgba(255,198,140,.22)');
R(c,0,438,1280,282,lg(c,0,438,0,720,[[0,'#e8b27d'],[.14,'#b07d66'],[.34,'#4e545e'],[.62,'#1f3347'],[1,'#091724']]));
for(let i=0;i<40;i++){const u=i/39,y=446+Math.pow(u,1.5)*230,ww=18+u*92,xx=792+Math.sin(i*1.9)*12;wv(c,xx,y,ww,2,i,'255,214,150',(.42-.34*u)*(.65+.35*Math.sin(i*1.4)),1.5+u*2)}
for(let i=0;i<34;i++){const u=i/33,y=450+Math.pow(u,1.35)*262,x0=((i*137)%1240)-40,len=60+u*190,am=1+u*3.4;c.strokeStyle=A(i%3?'180,206,214':'255,210,156',(.08+u*.16)*(.6+.4*Math.sin(i*2.3)));c.lineWidth=.9+u*1.4;c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo(x0+len*.5,y-am,x0+len,y);c.stroke()}
L(c,[0,439,1280,439],'rgba(255,206,148,.35)',1.6);
const hl=[922,720,950,656,992,614,1048,580,1100,568,1168,572,1230,592,1280,632,1280,720];P(c,hl,lg(c,0,570,0,720,[[0,'#26343c'],[.34,'#18262f'],[1,'#08141d']]));c.save();P(c,hl,'#000');c.clip();for(let k=0;k<9;k++){const y=586+k*14;c.strokeStyle=K(.16+.1*(k%3));c.lineWidth=1.6;c.beginPath();c.moveTo(940,y);c.quadraticCurveTo(1100,y+6,1290,y-2);c.stroke()}c.restore();
const gg=mk(808);for(let i=0;i<24;i++){const x=970+gg()*250,y=584+Math.sin((x-970)/250*PI)*-12+6,a=-PI/2+(gg()-.5)*.75,h=9+gg()*18;L(c,[x,y,x+3,y-h*.5,x+Math.cos(a)*h,y+Math.sin(a)*h],i%3?'rgba(32,46,34,.95)':'rgba(14,28,24,.95)',1.6);L(c,[x+1,y,x+Math.cos(a)*h*.8+3,y+Math.sin(a)*h*.8],'rgba(255,196,130,'+(.2+.2*(i%3))+')',.9)}
L(c,[950,656,992,614,1048,580,1100,568,1168,572,1230,592],'rgba(255,198,132,.42)',2.2);
const T=tw(c,S8.tw.x,S8.tw.b,S8.tw.H,{on:false,tone:0}),sc=S8.tw.H/340,tx=S8.tw.x,tb=S8.tw.b;
c.save();c.globalCompositeOperation='lighter';P(c,[tx-48*sc,tb,tx-27*sc,tb-260*sc,tx-16*sc,tb-260*sc,tx-33*sc,tb],lg(c,tx-70*sc,0,tx-20*sc,0,[[0,'rgba(255,190,126,.5)'],[.55,'rgba(255,190,126,.16)'],[1,'rgba(255,190,126,0)']]));L(c,[tx-48*sc,tb,tx-27*sc,tb-260*sc],'rgba(255,200,136,.55)',2.2);El(c,tx,tb-268*sc,56*sc,7*sc,0,PI*.98,PI*1.85,'rgba(255,200,136,.4)',2);c.restore();L(c,[tx-12*sc,tb-322*sc,tx-9*sc,tb-286*sc],'rgba(160,196,208,.48)',1.6);
sh(c,'sail',640,486,.46,1,0,false,1.2);sh(c,'fishing',430,458,.34,.85,0,false,2.4);for(let i=0;i<9;i++)wv(c,1072+Math.sin(i)*7,606+i*9,20+i*4,2,i,'255,210,150',.16*(1-i/11),3);
P(c,[0,650,70,638,148,666,178,720,0,720],'#0a1822');c.strokeStyle='rgba(255,196,132,.32)';c.lineWidth=2;c.beginPath();c.moveTo(0,650);c.quadraticCurveTo(70,638,148,666);c.stroke();
fg(c,S8.P,'251,231,190');for(let i=0;i<8;i++)L(c,[90+((i*53)%90),288+i*44,560-((i*37)%70),282+i*44],'rgba(255,244,216,.16)',1.6)}
function d8(c,t){
gl(c,792,436,200+10*Math.sin(t*.7),.16+.05*Math.sin(t*1.1),'255,204,140',.3);
for(let i=0;i<20;i++){const u=(i*.043+t*.012)%1,y=448+Math.pow(u,1.5)*224,ww=14+u*78;wv(c,792+Math.sin(t*.9+i*1.6)*10,y,ww,2,i,'255,226,172',(.2+.22*(.5+.5*Math.sin(t*1.4+i)))*(1-u*.7),1.6+u*2)}
for(let i=0;i<22;i++){const y=452+((i*37)%240),x=((i*113+t*10)%1260),w=26+i%5*10;L(c,[x,y,x+w,y+Math.sin(t+i)*1.2],'rgba(255,232,190,'+(.12+.14*(.5+.5*Math.sin(t*1.2+i*1.7)))+')',1.6)}
for(let i=0;i<S8.g.length;i++){const g=S8.g[i],x=g[0]+Math.sin(t*.22+i*1.7)*26+i*4,y=g[1]+Math.sin(t*.6+i)*5,w=13*g[2],fl=Math.sin(t*2.1+i*1.4)*.25;L(c,[x-w,y+fl*6,x-w*.42,y-4-fl*5,x,y,x+w*.42,y-4-fl*5,x+w,y+fl*6],'rgba(20,30,40,.82)',2.2);E(c,x,y+2,3.6*g[2],2*g[2],0,'rgba(20,30,40,.85)');P(c,[x+w*.93,y+2,x+w*1.58,y+4,x+w*.9,y+4],'rgba(255,196,130,.9)')}
wp(c,[[110,290,150,-.08,.18],[150,380,170,-.05,.16],[120,470,180,-.06,.15],[210,560,150,-.04,.13],[420,300,140,-.08,.14],[460,470,160,-.05,.13],[360,590,130,-.04,.11]],t,'255,247,224');
fm(c,74,664,72,10,t,7,44,.4);fm(c,642,496,26,5,t,4,77,.32);fm(c,432,464,20,4,t,4,83,.28);mm(c,S8.P,t,12)}
const bgc=new WeakMap();
function bgl(c,f){const el=c.canvas;let e=bgc.get(el);if(!e||e.w!==el.width||e.h!==el.height){const cv=document.createElement('canvas');cv.width=el.width;cv.height=el.height;const x=cv.getContext('2d');x.setTransform(el.width/1280,0,0,el.height/720,0,0);f(x);e={w:el.width,h:el.height,o:cv};bgc.set(el,e)}return e.o}
const state={beam:0,night:0},SCN=[0,s1,s2,s3,s4,s5,s6,s7,s8],DYN=[0,d1,d2,d3,d4,d5,d6,d7,d8];
live.canvas('.lh-back',function(c,w,h,t,p,dt){c.save();c.scale(w/1280,h/720);const n=+c.canvas.dataset.scene;if(SCN[n]){c.drawImage(bgl(c,SCN[n]),0,0,1280,720);DYN[n](c,t,dt)}c.restore()},{rest:4});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{document.querySelectorAll('.lh-back').forEach(cv=>{bgc.delete(cv);if(cv.redraw)cv.redraw()})});
const $=i=>document.getElementById(i);
function redrawAll(){const cs=document.querySelectorAll('.lh-back');for(let i=0;i<cs.length;i++)if(cs[i].redraw)cs[i].redraw()}
const knob=$('lhKnob');
live.drag(knob,{label:'ทิศของลำแสง',min:0,max:100,step:1,value:0,axis:'turn',from:225,sweep:270,text:v=>{const i=shIx(v);return 'ลำแสง '+S3.A[i]+' องศา ชี้ '+S3N[i]},input:(v,q)=>{
state.beam=v;const i=shIx(v),cp=S3.C[i];knob.style.setProperty('--turn',(225+i*25*2.7)+'deg');
$('lhBear').textContent='ทิศลำแสง '+S3.A[i]+'°';$('lhNum').textContent='ลำที่ '+(i+1)+' จาก 5';$('lhShip').textContent=S3N[i];$('lhDec').textContent=S3D[i];
const cap=$('lhCap');cap.style.left=cp[0]+'px';cap.style.top=cp[1]+'px';cap.style.width=cp[2]+'px';live.say(S3N[i]+' '+S3D[i]);if(live.still())redrawAll()}});
const nights=[['คืนที่ 1 · ลมสงบ','เห็นเรือประมงสามลำนอกแนวโขดหิน'],['คืนที่ 2 · หมอกหนา','แสงแตะผิวน้ำ แต่เห็นเพียงเงาเรือ'],['คืนที่ 3 · คลื่นสูง','คลื่นลอดใต้โขดหิน ยามเดินตรวจถี่ขึ้น'],['คืนที่ 4 · ฝนปรอย','ละอองน้ำทำให้ลำแสงกว้างและสั้นลง'],['คืนที่ 5 · ลมกลับ','เรือสินค้าเปลี่ยนทิศ ลำแสงต้องกวาดช้า'],['คืนที่ 6 · น้ำขึ้น','แนวโขดหินจม แต่กระแสกลับแรงขึ้น'],['คืนที่ 7 · ฟ้าเปิด','เห็นดาวเหนือ และเรือกลับเข้าท่าได้ตามแผน']];
live.pick('#lhTabs',i=>{state.night=i;$('lhN').textContent=nights[i][0];$('lhNote').textContent=nights[i][1];$('lhPg').textContent='คืนที่ '+(i+1)+' จาก 7';live.say(nights[i][0]+' '+nights[i][1]);if(live.still())redrawAll()},0);
}

`
)),
};
