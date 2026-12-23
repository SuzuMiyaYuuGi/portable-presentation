// Storm Watch: one storm radar world moves closer on every slide; the quiet zones hold public-safety instructions.
// Slide 3 scrubs the forecast clock; slide 6 opens a shelter on the map. All figures and places are fictional.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "stormchaser", S = `[data-style="${id}"]`;
const BG = "#16202b", DEEP = "#24384a", INK = "#e8eef2", YEL = "#ffb703", RED = "#e63946", BLUE = "#6fb1d6";
const N = 8, brand = "ศูนย์เตือนภัยอ่าวตัวอย่าง";
const foot = "ข้อมูล สถานี และพื้นที่ทั้งหมดเป็นเรื่องสมมติ · ใช้เพื่อการอบรม";
const mark = `<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 3C11 3 4 9 4 18c0 10 8 19 16 19s16-9 16-19c0-9-7-15-16-15Zm0 11c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7Z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M8 14C2 17 2 24 8 27M32 14c6 3 6 10 0 13"/></svg>`;

const s = (n, section, body, kicker = "") => slide({
cls: `sc sc${n}`, mark, brand, section, kicker, foot, n, total: N,
back: `<canvas class="sc-wx" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

const row = (tone, time, actor) => `<div class="row" style="--c:${tone}"><i></i><time>${time}</time><span>${actor}</span></div>`;

export default {
id, name: "Storm Watch", category: "government", register: "government", transition: "wipe",
fonts: "https://fonts.googleapis.com/css2?family=Sofia+Sans+Condensed:wght@600;700&family=Bai+Jamjuree:wght@400;600&display=swap",
icons: [["cloud-lightning", "fill"]],
routing: {
useWhen: "ศูนย์เตือนภัย หน่วยราชการ และทีมป้องกันสาธารณภัยที่ต้องสื่อสารเวลา คำสั่ง และพื้นที่หลบภัยจากภาพพายุชุดเดียว",
fonts: "Sofia Sans Condensed EN · Bai Jamjuree TH",
grammar: "แผนที่เรดาร์เต็มจอที่ดวงตาพายุเข้ามาใกล้ทีละหน้า ข้อความอยู่ในช่องสงบของแผนที่ ผู้ชมเลื่อนเวลาเห็นลม ฝน คำสั่ง และจำนวนผู้ต้องอพยพเปลี่ยนตรงกัน หรือเปิดดูศูนย์พักพิงบนแผนที่",
avoid: "งานบันเทิง เรื่องแต่งขายสินค้า และข้อมูลจริงที่อ้างเป็นคำพยากรณ์ของหน่วยงาน"
},
css: shellCss(id, {
a1: YEL, a2: BLUE, a3: RED, bg0: BG, bg1: DEEP, ink: INK, muted: "#b8c6d0",
line: "rgba(111,177,214,.34)", soft: "#1f3242"
}, {
display: '"Sofia Sans Condensed","Bai Jamjuree",sans-serif',
sans: '"Bai Jamjuree","Leelawadee UI",sans-serif',
stage: 660
}) + String.raw`
${S} .slide{background:linear-gradient(160deg,#111b25 0%,${BG} 48%,#1d3040 100%)}
${S} .sc-wx{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}
${S} :is(h1,h2){font-family:"Bai Jamjuree",sans-serif;font-weight:600;color:${INK};letter-spacing:-.015em;text-shadow:0 2px 12px rgba(6,12,18,.7)}
${S} h1{font-size:88px;line-height:1.34;letter-spacing:-.025em}
${S} h2{font-size:50px;line-height:1.34}
${S} p{font-size:19px;line-height:1.55;color:${INK};text-shadow:0 2px 8px rgba(6,12,18,.64)}
${S} strong{font-weight:600;color:${YEL}}
${S} .en{display:block;font:700 22px/1.2 "Sofia Sans Condensed",sans-serif;letter-spacing:.18em;color:${YEL}}
${S} .val{font:600 60px/1.18 "Bai Jamjuree",sans-serif;color:${INK};letter-spacing:-.025em;white-space:nowrap}
${S} .val small{font-size:20px;letter-spacing:0;color:${BLUE};margin-left:6px}
html${S}${S} .header{left:48px;top:22px;padding:0}
${S} .header .mark{width:30px;height:30px;color:${YEL}}
${S} .header .mark svg{display:block;width:100%;height:100%}
${S} .brand-text strong{font:600 14px/1.4 "Bai Jamjuree",sans-serif}
${S} .brand-text span{font-size:12px;color:#b8c6d0}
html${S}${S} .footer{left:48px;right:48px;justify-content:space-between;color:#d8e2e8;font-size:13px;background:#111b25;border-top:1px solid rgba(111,177,214,.28)}
${S} .t p{margin-top:14px;max-width:390px}
${S} .eye-title{left:700px;top:136px;width:344px;text-align:center}
${S} .eye-title .en{margin-bottom:6px}
${S} .cover-note{left:704px;top:454px;width:336px;text-align:center;font-size:19px!important}
${S} .sc2 .t{left:56px;top:88px;width:390px}
${S} .sc2 .t p{width:350px}
${S} .landing{left:56px;top:350px;width:350px;padding-left:18px;border-left:3px solid ${YEL}}
${S} .landing>span{display:block;font-size:17px;color:#b8c6d0}
${S} .landing .val{font-size:60px}
${S} .landing p{margin-top:4px}
${S} .days{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .day{position:absolute;width:92px;font:600 16px/1.4 "Bai Jamjuree",sans-serif;color:${INK};text-shadow:0 2px 8px #071019;white-space:nowrap}
${S} .d1{left:966px;top:442px}${S} .d2{left:880px;top:397px}${S} .d3{left:789px;top:349px}${S} .d4{left:693px;top:299px}${S} .d5{left:592px;top:247px}
${S} .sc3 .t{left:56px;top:88px;width:430px}
${S} .order{left:56px;top:320px;width:400px;padding-left:18px;border-left:3px solid ${YEL}}
${S} .order>span{display:block;font-size:17px;color:#b8c6d0}
${S} .order>b{display:block;font:600 68px/1.18 "Bai Jamjuree",sans-serif;color:${INK};letter-spacing:-.025em;white-space:nowrap}
${S} .order strong{display:block;margin-top:4px;font:600 27px/1.4 "Bai Jamjuree",sans-serif}
${S} .metrics{right:52px;top:92px;width:304px;display:grid;gap:10px}
${S} .metrics div{padding:5px 0 7px 15px;border-left:2px solid ${BLUE}}
${S} .metrics span{display:block;font-size:16px;color:#b8c6d0}
${S} .metrics b{display:block;font:600 34px/1.3 "Bai Jamjuree",sans-serif;color:${INK};letter-spacing:-.02em;white-space:nowrap}
${S} .metrics div:last-child{border-color:${RED}}
${S} .lever{left:56px;top:572px;width:420px;height:54px;touch-action:pan-y}
${S} .lever::before{content:"";position:absolute;left:0;right:0;top:27px;height:3px;background:linear-gradient(90deg,${BLUE},${YEL},${RED})}
${S} .lever i{position:absolute;top:20px;width:2px;height:17px;background:#c7d3da}
${S} .knob{position:absolute;left:var(--p,0%);top:3px;width:48px;height:48px;margin-left:-24px;border:2px solid ${INK};border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff3c4,${YEL} 48%,#9b5e00 100%);cursor:grab}
${S} .knob:focus-visible,${S} .hot:focus-visible{outline:3px solid ${INK};outline-offset:4px}
${S} .lima,.limb{top:628px;width:130px;font-size:15px!important;color:#b8c6d0!important}
${S} .lima{left:56px}${S} .limb{left:346px;text-align:right}
${S} .sc4 .t{left:56px;top:88px;width:385px}
${S} .sc4 .t p{width:330px}
${S} .levels{left:56px;top:350px;width:334px;display:grid;gap:9px}
${S} .levels div{display:flex;align-items:baseline;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(111,177,214,.38)}
${S} .levels span{font-size:17px;color:#b8c6d0}
${S} .levels b{font:600 29px/1.3 "Bai Jamjuree",sans-serif;color:${INK};white-space:nowrap}
${S} .heights{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .hl{position:absolute;left:1172px;width:76px;text-align:right;font:600 15px/1.4 "Bai Jamjuree",sans-serif;color:${INK};text-shadow:0 2px 8px #071019;white-space:nowrap}
${S} .h11{top:101px}${S} .h6{top:304px}${S} .h48{top:353px}${S} .h0{top:527px}
${S} .sc5 .t{left:56px;top:88px;width:780px}
${S} .sc5 .intro{left:56px;top:166px;width:650px}
${S} .stations{left:56px;top:552px;width:1168px;display:grid;grid-template-columns:repeat(6,1fr);text-align:center}
${S} .stations div{min-width:0}
${S} .stations span{display:block;font-size:17px;line-height:1.35;color:#c7d3da;white-space:nowrap}
${S} .stations b{display:block;font:600 25px/1.35 "Bai Jamjuree",sans-serif;color:${INK};white-space:nowrap}
${S} .sc6 .t{left:56px;top:88px;width:350px}
${S} .sc6 .t p{width:310px}
${S} .room{left:56px;top:334px;width:326px;padding-left:18px;border-left:3px solid ${YEL}}
${S} .room>span{display:block;font:600 20px/1.4 "Bai Jamjuree",sans-serif;color:#c7d3da}
${S} .room>b{display:block;font:600 72px/1.15 "Bai Jamjuree",sans-serif;color:${INK};letter-spacing:-.03em;white-space:nowrap}
${S} .room b small{font-size:22px;margin-left:5px;color:${BLUE}}
${S} .room p{margin-top:3px}
${S} .shelter-hot{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .hot{position:absolute;left:calc(var(--x) - 24px);top:calc(var(--y) - 24px);width:48px;height:48px;padding:0;border:2px solid ${INK};border-radius:50%;background:rgba(22,32,43,.86);color:${INK};font:700 17px/1 "Sofia Sans Condensed",sans-serif;cursor:pointer;pointer-events:auto}
${S} .hot[aria-pressed=true]{border-color:${INK};background:${YEL};color:#17212a;box-shadow:0 0 0 6px rgba(255,183,3,.24)}
${S} .sc7 .t{left:56px;top:88px;width:370px}
${S} .tl{left:56px;top:304px;width:394px;display:grid;gap:7px}
${S} .row{position:relative;display:grid;grid-template-columns:60px 1fr;gap:12px;align-items:center;min-height:48px;padding-left:24px;border-left:2px solid var(--c)}
${S} .row i{position:absolute;left:-7px;top:17px;width:12px;height:12px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px rgba(15,25,34,.85)}
${S} .row time{font:700 18px/1.44 "Sofia Sans Condensed",sans-serif;color:${INK};white-space:nowrap}
${S} .row span{font:400 18px/1.42 "Bai Jamjuree",sans-serif;color:${INK}}
${S} .sc8 .t{left:610px;top:218px;width:570px}
${S} .sc8 .t p{max-width:430px;margin-top:12px}
@keyframes scIn{from{opacity:0;transform:translateX(-28px);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:scIn;animation-duration:.9s}
${S} .slide.active [data-words] .w{animation-name:scIn;animation-duration:.82s}
@media(max-width:720px){
${S} .sc-wx{position:relative;width:100%;height:auto;aspect-ratio:16/9}
${S} .slide{padding-top:0!important}
${S} h1{font-size:54px}${S} h2{font-size:34px}
${S} :is(.eye-title,.cover-note,.sc2 .t,.landing,.sc3 .t,.order,.metrics,.sc4 .t,.levels,.sc5 .t,.sc5 .intro,.sc6 .t,.room,.sc7 .t,.tl,.sc8 .t){left:auto!important;top:auto!important;right:auto!important;width:auto!important;text-align:left!important}
${S} .eye-title{order:-1}
${S} .days{position:relative!important;inset:auto!important;display:flex;flex-wrap:wrap;gap:8px;height:auto!important;padding:14px 22px!important}
${S} .day{position:relative!important;inset:auto!important;width:auto!important}
${S} .heights{position:relative!important;inset:auto!important;display:grid;grid-template-columns:1fr 1fr;gap:8px;height:auto!important;padding:14px 22px!important}
${S} .hl{position:relative!important;inset:auto!important;width:auto!important;text-align:left!important}
${S} .metrics{display:grid;grid-template-columns:1fr}
${S} .lever{position:relative!important;left:auto!important;top:auto!important;width:auto!important;margin:14px 22px 8px;padding:0!important}
${S} .lima,.limb{position:relative!important;left:auto!important;top:auto!important;display:inline-block;width:auto!important;padding:4px 22px 10px!important}
${S} .stations{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 6px}
${S} .stations span{white-space:normal}
${S} .shelter-hot{position:relative!important;inset:auto!important;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;height:auto!important;padding:14px 22px!important;pointer-events:auto}
${S} .hot{position:relative!important;inset:auto!important;flex:0 0 48px}
${S} .row{grid-template-columns:54px 1fr}
${S} :is(.t p,.sc5 .intro,.room p,.landing p){width:auto!important;max-width:none!important}
}
`,
slides: [
s(1, "ศูนย์ปฏิบัติการพายุ", `<div class="eye-title"><span class="en">STORM WATCH</span><h1 data-words>พายุ<br>เข้าใกล้</h1></div>
<p class="cover-note" data-animate>ดวงตาพายุยังเห็นชัด แต่แถบฝนด้านนอกกำลังไล่เข้าหาฝั่งภายใน 48 ชั่วโมง</p>`, "จับตาอ่าวตัวอย่าง"),

s(2, "กรวยพยากรณ์ 5 วัน", `<div class="t"><h2 data-words>กรวยพยากรณ์<br>ห้าวันข้างหน้า</h2><p data-animate>ขอบกรวยครอบพื้นที่ที่ศูนย์พายุอาจเคลื่อนผ่าน ไม่ใช่ขอบเขตฝนที่แน่นอน</p></div>
<div class="landing" data-animate><span>ช่วงขึ้นฝั่งโดยประมาณ</span><b class="val">27 ธ.ค.</b><p>ระหว่าง 04:00–10:00 · ฝนหนักก่อนขึ้นฝั่ง 12 ชั่วโมง</p></div>
<div class="days"><span class="day d1">24 ธ.ค.</span><span class="day d2">25 ธ.ค.</span><span class="day d3">26 ธ.ค.</span><span class="day d4">27 ธ.ค.</span><span class="day d5">28 ธ.ค.</span></div>`, "แนวโน้มการเคลื่อนที่"),

s(3, "เวลาสั่งการ", `<div class="t"><h2 data-words>เลื่อนเวลา<br>ดูคำสั่งเปลี่ยน</h2><p data-animate>ตัวเลขลม ฝน และจำนวนผู้ต้องย้ายใช้ชุดสมมติเดียวกันทั้งภาพและข้อความ</p></div>
<div class="order" data-animate><span>ชั่วโมงถึงฝั่ง</span><b id="scHour">−48 ชม.</b><strong id="scOrder">เตรียมอพยพ</strong></div>
<div class="metrics" data-animate><div><span>ลมกระโชก</span><b id="scWind">65 กม./ชม.</b></div><div><span>ฝนสะสม 6 ชม.</span><b id="scRain">28 มม.</b></div><div><span>ประชาชนต้องย้าย</span><b id="scPeople">12,000 คน</b></div></div>
<div class="lever" id="scLever"><i style="left:0"></i><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i><i style="left:100%"></i><div class="knob" id="scKnob" aria-label="เลือกเวลาสัมพัทธ์ก่อนหรือหลังพายุขึ้นฝั่ง"></div></div>
<p class="lima">−48 ชม.</p><p class="limb">+12 ชม.</p>`, "คันเวลาพายุ"),

s(4, "ภาพตัดแนวตั้งของเมฆ", `<div class="t"><h2 data-words>ข้างในเมฆ<br>ลมขึ้นกับฝนลง</h2><p data-animate>กระแสลมอุ่นยกตัวเป็นแนวดิ่ง แล้วตกลงพร้อมฝนหนักในอีกฟากของเมฆ</p></div>
<div class="levels" data-animate><div><span>ยอดเมฆ</span><b>11.8 กม.</b></div><div><span>ฝนหนักที่สุด</span><b>6.2 กม.</b></div><div><span>ระดับเยือกแข็ง</span><b>4.8 กม.</b></div></div>
<div class="heights"><span class="hl h11">11.8 กม.</span><span class="hl h6">6.2 กม.</span><span class="hl h48">4.8 กม.</span><span class="hl h0">0 กม.</span></div>`, "โครงสร้างเมฆฝน"),

s(5, "ฝนตามสถานี", `<div class="t"><h2 data-words>ฝนตกหนักสุดที่สถานีไหน</h2></div><p class="intro" data-animate>ค่าฝนสะสม 6 ชั่วโมงจากสถานีสมมติ 6 แห่ง — สูงสุด 190 มม. ที่ประภาคาร</p>
<div class="stations" data-animate><div><span>ประภาคาร</span><b>190 มม.</b></div><div><span>คลองเหนือ</span><b>164 มม.</b></div><div><span>ตัวเมือง</span><b>128 มม.</b></div><div><span>ท่าเรือ</span><b>96 มม.</b></div><div><span>ไร่ฝั่งใต้</span><b>72 มม.</b></div><div><span>ด่านภูเขา</span><b>44 มม.</b></div></div>`, "แนววัดปริมาณฝน"),

s(6, "แผนที่ศูนย์พักพิง", `<div class="t"><h2 data-words>ศูนย์พักพิง<br>ยังเหลือที่เท่าไร</h2><p data-animate>เลือกหมุดบนแผนที่เพื่อดูจำนวนที่นั่งว่างของศูนย์แต่ละแห่ง</p></div>
<div class="room" data-animate><span id="scShelterName">โรงเรียนบ้านท่าเรือ</span><b><span id="scRoom">210</span><small>ที่</small></b><p id="scCap">ว่างจาก 900 ที่นั่ง</p></div>
<div class="shelter-hot" id="scShelters"></div>`, "ศูนย์พักพิง 5 แห่ง"),

s(7, "นาฬิกาตัดสินใจ", `<div class="t"><h2 data-words>ใครลงมือ<br>ก่อนใคร</h2><p data-animate>ภารกิจต้องเริ่มก่อนพายุถึงฝั่ง ไม่ใช่รอให้ฝนตกก่อน</p></div>
<div class="tl" data-animate>${row("#ffd166", "−48 ชม.", "ศูนย์เตือนภัยประกาศเฝ้าระวัง")}${row(YEL, "−36 ชม.", "ท่าเรือระงับเที่ยวเดินเรือ")}${row("#ee8b1a", "−24 ชม.", "โรงเรียนและโรงพยาบาลย้าย")}${row("#e95d37", "−12 ชม.", "เปิดศูนย์พักพิงทุกแห่ง")}${row(RED, "0 ชม.", "กองอำนวยการรวมสั่งการ")}</div>`, "ลำดับการปฏิบัติ"),

s(8, "ปิดการแถลง", `<div class="t"><h1 data-words>ฟ้าจะเปิด<br>เมื่อพายุผ่าน</h1><p data-animate>หลังแนวฝนสุดท้ายผ่านไป เครื่องตรวจลมยังทำงานต่อเพื่อยืนยันว่าพายุสิ้นสุดจริง</p></div>`, "ฟ้าเปิดอีกครั้ง")
].join(""),
script: liveJs + String.raw`
{
const TAU=Math.PI*2,PI=Math.PI, $=i=>document.getElementById(i);
const BLUE=[111,177,214],YEL=[255,183,3],RED=[230,57,70],INK=[232,238,242],DEEP=[36,56,74];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rgba=(rgb,a)=>'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+a+')';
const rnd=live.rand(5703);
const drops=Array.from({length:112},()=>({x:rnd(),y:rnd(),l:4+rnd()*12,s:.45+rnd()*.95,p:rnd()*TAU,a:.12+rnd()*.32}));
const grit=Array.from({length:64},()=>({x:rnd(),y:rnd(),r:.5+rnd()*1.4,p:rnd()*TAU}));
const cloudPuffs=Array.from({length:138},(_,i)=>{
const tier=i%5,a=(i/138)*TAU+.37,spread=18+rnd()*22;
return {x:690+Math.cos(a)*150+(i%7)*10+(rnd()-.5)*spread,y:215+Math.sin(a)*115+(rnd()-.5)*spread,r:19+rnd()*28,p:rnd()*TAU,t:tier};
});
const cloudTop=Array.from({length:54},(_,i)=>({x:516+i*11.7+(rnd()-.5)*12,y:125+Math.sin(i/53*PI)*22+(rnd()-.5)*16,r:22+rnd()*23,t:i%4}));
const stationBlocks=Array.from({length:72},(_,i)=>{const x=478+(i%12)*59+(rnd()-.5)*22,y=126+Math.floor(i/12)*63+(rnd()-.5)*20;return{x,y,w:10+rnd()*23,h:5+rnd()*15,a:.15+rnd()*.25}});

const isQuiet=(q,x,y)=>q&&q.some(r=>x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]);
const none=()=>false;
const base=(c,w,h,o={})=>{
const g=c.createLinearGradient(0,0,w*.4,h);
g.addColorStop(0,o.sky0||'#101923');g.addColorStop(.56,o.sky1||'#16202b');g.addColorStop(1,o.sky2||'#24384a');
c.fillStyle=g;c.fillRect(0,0,w,h);
for(const d of grit){const x=d.x*w,y=d.y*h;c.globalAlpha=.06+.08*(.5+.5*Math.sin(d.p));c.fillStyle='#b8d4e3';c.beginPath();c.arc(x,y,d.r,0,TAU);c.fill()}
c.globalAlpha=1;
};
function iso(c,cx,cy,rx,ry,phase,col,lw,alpha,q){
c.lineWidth=lw;c.strokeStyle='rgba('+col[0]+','+col[1]+','+col[2]+','+alpha+')';c.beginPath();let on=false;
for(let i=0;i<=144;i++){
const a=i/144*TAU,wob=1+.026*Math.sin(a*3+phase)+.016*Math.sin(a*7-phase*.6),x=cx+Math.cos(a)*rx*wob,y=cy+Math.sin(a)*ry*wob;
if(q&&q(x,y)){on=false;continue}if(!on){c.moveTo(x,y);on=true}else c.lineTo(x,y);
}c.stroke();
}
function ring(c,cx,cy,r,phase,col,lw,alpha,q){iso(c,cx,cy,r,r,phase,col,lw,alpha,q)}
function windBarb(c,x,y,ang,len,alpha,col){
const ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len,px=-Math.sin(ang),py=Math.cos(ang);
c.strokeStyle=rgba(col,alpha);c.lineWidth=1.35;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.stroke();
c.fillStyle=rgba(col,alpha*.9);c.beginPath();c.arc(x,y,1.9,0,TAU);c.fill();
for(let k=0;k<3;k++){
const f=.27+k*.25,bx=x+(ex-x)*f,by=y+(ey-y)*f,fl=8+k*3;
c.globalAlpha=.72;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-px*fl*Math.cos(.7)+Math.cos(ang)*fl*.58,by-py*fl*Math.cos(.7)+Math.sin(ang)*fl*.58);c.stroke();
}c.globalAlpha=1;
}
function radarGrid(c,cx,cy,R,t,q){
for(let i=0;i<7;i++)ring(c,cx,cy,R*(.27+i*.105),i*.71+(t*.025),BLUE,1,i==0?.34:.18,q);
c.strokeStyle='rgba(111,177,214,.2)';c.lineWidth=1;
for(let i=0;i<36;i++){const a=i/36*TAU+t*.018;c.beginPath();let on=false;for(let k=0;k<=10;k++){const u=k/10,x=live.mix(cx+Math.cos(a)*R*.18,cx+Math.cos(a)*R*.98,u),y=live.mix(cy+Math.sin(a)*R*.18,cy+Math.sin(a)*R*.98,u);if(q&&q(x,y)){on=false;continue}if(!on){c.moveTo(x,y);on=true}else c.lineTo(x,y)}c.stroke()}
const sw=t*.42%TAU;
for(let i=0;i<7;i++){const a=sw-i*.045;c.strokeStyle='rgba(232,238,242,'+(.13-i*.015)+')';c.lineWidth=i?1:2;c.beginPath();let on=false;for(let k=0;k<=12;k++){const u=k/12,x=cx+Math.cos(a)*R*.92*u,y=cy+Math.sin(a)*R*.92*u;if(q&&q(x,y)){on=false;continue}if(!on){c.moveTo(x,y);on=true}else c.lineTo(x,y)}c.stroke()}
for(let i=0;i<28;i++){
const a=i/28*TAU+.09,rr=R*(.76+.06*Math.sin(i*2.3));const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
if(!(q&&q(x,y)))windBarb(c,x,y,a+.55,20, .42,BLUE);
}
}
function storm(c,cx,cy,ro,ri,t,o={}){
const hot=o.hot??1,q=o.q||none,flatten=o.flatten??.84;
for(let n=0;n<5;n++)ring(c,cx,cy,ro*(1.05+n*.075),n*.87+t*.02,n<2?RED:BLUE,n<2?1.2:.9,.22,q);
const arcs=9;
for(let arm=0;arm<arcs;arm++){
const spans=[[0,.22,[255,86,72]],[.22,.44,[255,183,3]],[.44,.69,[145,205,230]],[.69,1,[111,177,214]]];
for(const sp of spans){
const a0=sp[0],a1=sp[1],col=sp[2];
for(const pass of [0,1]){
c.beginPath();let on=false;
for(let j=0;j<=30;j++){
const u=live.mix(a0,a1,j/30),rr=live.mix(ri,ro,u)*(1+.018*Math.sin(u*23+arm)),a=arm*TAU/arcs+u*5.25+t*.11;
const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*flatten;
if(q(x,y)){on=false;continue}if(!on){c.moveTo(x,y);on=true}else c.lineTo(x,y);
}
if(pass===0){c.strokeStyle='rgba(6,13,20,.48)';c.lineWidth=7+hot*2;c.lineCap='round'}else{c.strokeStyle=rgba(col,.42+.48*hot*(1-a0*.65));c.lineWidth=2.5+hot*2.3;c.lineCap='round'}
c.stroke();
}
}
for(let j=0;j<10;j++){
const u=.08+j*.09+.03*Math.sin(arm*3+j),rr=live.mix(ri,ro,u),a=arm*TAU/arcs+u*5.25+t*.11+Math.sin(j+arm)*.12;
const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*flatten;
if(q(x,y))continue;
c.strokeStyle=rgba(j<3?RED:YEL,.32+.2*hot);c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.lineTo(cx+Math.cos(a+.025)*(rr+7),cy+Math.sin(a+.025)*(rr+7)*flatten);c.stroke();
}
}
c.save();c.lineCap='round';for(let i=0;i<30;i++){const a=i/30*TAU+.05*Math.sin(i*1.7)+t*.012,s=.2+.07*(i%3),r=ri+13+(i%3)*11,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*flatten;if(q(cx+Math.cos(a+s*.5)*r,cy+Math.sin(a+s*.5)*r*flatten))continue;const x1=cx+Math.cos(a+s*.5)*(r+8),y1=cy+Math.sin(a+s*.5)*(r+8)*flatten,x2=cx+Math.cos(a+s)*(r+2),y2=cy+Math.sin(a+s)*(r+2)*flatten;c.strokeStyle='rgba(6,13,20,.6)';c.lineWidth=10+(i%3)*3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,x2,y2);c.stroke();c.strokeStyle=rgba(i%4?[185,218,233]:[255,196,65],.28+.2*hot);c.lineWidth=4+(i%2)*2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,x2,y2);c.stroke();c.strokeStyle='rgba(232,238,242,'+(.12+.16*hot)+')';c.lineWidth=1.4;c.beginPath();c.moveTo(x-1,y-2);c.quadraticCurveTo(x1-1,y1-3,x2-1,y2-2);c.stroke()}c.restore();
const glowBlocked=q&&[q(cx,cy),q(cx+ri+72,cy),q(cx-ri-72,cy),q(cx,cy+ri+72),q(cx,cy-ri-72)].some(Boolean);
if(!glowBlocked){const g=c.createRadialGradient(cx,cy,Math.max(1,ri-18),cx,cy,ri+72);g.addColorStop(0,'rgba(255,183,3,0)');g.addColorStop(.45,'rgba(255,183,3,'+(.14+.12*hot)+')');g.addColorStop(1,'rgba(230,57,70,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,ri+72,0,TAU);c.fill()}
if(!glowBlocked){c.strokeStyle=rgba(YEL,.52+.25*hot);c.lineWidth=2;c.beginPath();c.arc(cx,cy,ri+2,0,TAU);c.stroke()}
}
function wind(c,w,h,t,q,o={}){
const travel=o.travel??62,alpha=o.alpha??1;
for(const d of drops){
const x=((d.x*(w+160)+t*travel*d.s)% (w+160))-80,y=d.y*h+Math.sin(t*.55+d.p)*13;
if(q(x,y))continue;
const len=d.l*(o.short?.65:1);
c.strokeStyle='rgba(150,205,230,'+(d.a*alpha)+')';c.lineWidth=1.05;c.beginPath();c.moveTo(x,y);c.lineTo(x-len*.82,y+len*.48);c.stroke();
}
}
function coast(c,w,h,style){
c.beginPath();
if(style===2){c.moveTo(0,0);c.lineTo(510,0);c.bezierCurveTo(470,82,538,145,474,228);c.bezierCurveTo(430,286,512,330,478,408);c.bezierCurveTo(448,480,514,532,488,660);c.lineTo(0,660);c.closePath()}
else{c.moveTo(0,0);c.lineTo(490,0);c.bezierCurveTo(450,72,530,130,478,210);c.bezierCurveTo(424,282,512,344,466,426);c.bezierCurveTo(430,490,502,548,474,660);c.lineTo(0,660);c.closePath()}
const g=c.createLinearGradient(0,0,560,660);g.addColorStop(0,'#1d2d39');g.addColorStop(1,'#14212b');c.fillStyle=g;c.fill();
c.strokeStyle='rgba(111,177,214,.52)';c.lineWidth=3;c.stroke();
c.strokeStyle='rgba(255,183,3,.16)';c.lineWidth=1;
for(let j=0;j<12;j++){c.beginPath();for(let i=0;i<=20;i++){const x=20+i*22,y=42+j*46+Math.sin(i*.47+j)*12;if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke()}
for(let i=0;i<24;i++){const x=38+(i%6)*68,y=72+Math.floor(i/6)*112;c.fillStyle='rgba(111,177,214,.12)';c.fillRect(x,y,16+(i%3)*5,7+(i%2)*4)}
}
function sea(c,w,h,t,x0,q){
c.strokeStyle='rgba(111,177,214,.12)';c.lineWidth=1.2;
for(let j=0;j<24;j++){
const y=118+j*22,off=6*Math.sin(t*.25+j);c.beginPath();let on=false;
for(let k=0;k<=12;k++){const u=k/12,x=live.mix(x0+30,w,u),yy=y+4*Math.sin(j*.7)+off*Math.sin(u*PI);if(q&&q(x,yy)){on=false;continue}if(!on){c.moveTo(x,yy);on=true}else c.lineTo(x,yy)}c.stroke()
}
}
function cloudPuff(c,x,y,r,tone,alpha=.95){
const blob=(dx,dy)=>{c.beginPath();for(let i=0;i<=18;i++){const a=i/18*TAU,q=1+.14*Math.sin(a*4+tone*.9)+.085*Math.sin(a*7-tone*.7),px=Math.cos(a)*r*.96*q,py=Math.sin(a)*r*.73*q;i?c.lineTo(dx+px,dy+py):c.moveTo(dx+px,dy+py)}c.closePath()},z=[['#84a3b1','#365567','#102431'],['#a8c1cb','#527487','#17303e'],['#d0e0e5','#7597a7','#1f3c4b'],['#f0f4f4','#a2bdc9','#2c4d5e']][tone%4];
c.save();c.translate(x,y);c.globalAlpha=.46*alpha;c.fillStyle='#07141e';blob(7,11);c.fill();const g=c.createRadialGradient(-r*.28,-r*.36,r*.08,0,r*.05,r*1.1);g.addColorStop(0,z[0]);g.addColorStop(.5,z[1]);g.addColorStop(1,z[2]);c.globalAlpha=alpha;c.fillStyle=g;blob(0,0);c.fill();c.save();c.clip();const l=c.createLinearGradient(0,-r*.55,0,r*.75);l.addColorStop(0,'rgba(247,251,252,'+(.28+.14*(tone%2))+')');l.addColorStop(.45,'rgba(173,205,216,0)');l.addColorStop(1,'rgba(4,14,22,'+(.46+.07*(tone%3))+')');c.fillStyle=l;c.fillRect(-r*1.35,-r,r*2.7,r*2);c.restore();c.strokeStyle='rgba(240,247,249,'+(.18+.08*(tone%2))+')';c.lineWidth=2;c.beginPath();c.moveTo(-r*.64,r*.04);c.quadraticCurveTo(-r*.2,-r*.25,r*.58,-r*.08);c.stroke();c.restore()
}
const coneAt=u=>[live.mix(1060,580,u),live.mix(500,260,u)];
function cone(c,t){
const pts=[];for(let i=0;i<=44;i++){const u=i/44,p=coneAt(u),hw=18+u*310;pts.push([p[0]+.447*hw,p[1]+.894*hw])}
for(let i=44;i>=0;i--){const u=i/44,p=coneAt(u),hw=18+u*310;pts.push([p[0]-.447*hw,p[1]-.894*hw])}
c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
c.fillStyle='rgba(255,183,3,.075)';c.fill();c.strokeStyle='rgba(255,183,3,.58)';c.lineWidth=2;c.stroke();
c.setLineDash([8,9]);c.strokeStyle='rgba(232,238,242,.72)';c.lineWidth=2;c.beginPath();for(let i=0;i<=48;i++){const p=coneAt(i/48);if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])}c.stroke();c.setLineDash([]);
for(let i=1;i<=5;i++){const u=i/5,p=coneAt(u),w=18+u*310;c.strokeStyle='rgba(232,238,242,.28)';c.lineWidth=1;c.beginPath();c.moveTo(p[0]+.447*w,p[1]+.894*w);c.lineTo(p[0]-.447*w,p[1]-.894*w);c.stroke()}
}
const coneMarks=[.22,.4,.59,.79,1].map(u=>coneAt(u));
function mapBench(c,w,h,t,q){
const g=c.createLinearGradient(455,100,1220,600);g.addColorStop(0,'#2c4b59');g.addColorStop(1,'#1d3948');c.fillStyle=g;c.beginPath();c.moveTo(470,96);c.bezierCurveTo(700,82,924,145,1250,112);c.lineTo(1250,610);c.bezierCurveTo(990,585,704,630,452,556);c.closePath();c.fill();c.strokeStyle='rgba(111,177,214,.92)';c.lineWidth=5;c.stroke();
for(const b of stationBlocks)if(!q(b.x,b.y)){c.fillStyle='rgba(205,225,232,'+(.5+b.a)+')';c.fillRect(b.x,b.y,b.w,b.h);c.strokeStyle='rgba(255,224,139,.46)';c.lineWidth=1.2;c.beginPath();c.moveTo(b.x+1,b.y);c.lineTo(b.x+b.w*.52,b.y-b.h*.45);c.lineTo(b.x+b.w-1,b.y);c.stroke()}
for(let r=0;r<7;r++){c.strokeStyle=r%2?'rgba(255,196,65,.6)':'rgba(151,205,232,.62)';c.lineWidth=r%3?2.7:5.2;c.beginPath();for(let i=0;i<=44;i++){const x=482+i*16.8,y=140+r*55+Math.sin(i*.22+r*.8)*35;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.strokeStyle='rgba(111,177,214,.94)';c.lineWidth=9;c.beginPath();c.moveTo(560,610);c.bezierCurveTo(710,482,820,560,1240,365);c.stroke();c.strokeStyle='rgba(232,238,242,.5)';c.lineWidth=2;c.beginPath();c.moveTo(560,607);c.bezierCurveTo(710,479,820,557,1240,362);c.stroke()
}
const shelters=[
{n:'โรงเรียนบ้านท่าเรือ',cap:900,left:210,x:650,y:236,letter:'A'},
{n:'วัดคลองใหม่',cap:620,left:85,x:860,y:310,letter:'B'},
{n:'ศูนย์กีฬาเขต 2',cap:1200,left:480,x:1040,y:438,letter:'C'},
{n:'อาคารเทศบาล',cap:760,left:145,x:790,y:476,letter:'D'},
{n:'สถานีรถไฟเก่า',cap:500,left:0,x:560,y:414,letter:'E'}
];
function drawShelter(c,s,i,sel,t){
c.save();c.translate(s.x,s.y);
c.fillStyle='rgba(7,13,19,.5)';c.beginPath();c.ellipse(5,20,42,13,0,0,TAU);c.fill();
c.fillStyle=i%2?'#b9a17e':'#9eb8c5';c.beginPath();c.moveTo(-29,4);c.lineTo(0,-20);c.lineTo(29,4);c.closePath();c.fill();c.strokeStyle='rgba(240,246,248,.58)';c.lineWidth=1.6;c.stroke();
c.fillStyle='#edf0ed';c.fillRect(-22,3,44,27);c.fillStyle='#728793';c.fillRect(-4,15,9,15);
c.fillStyle=YEL;for(let k=0;k<4;k++)if(k!==1||i!==3)c.fillRect(-17+k*10,8,5,7);
c.strokeStyle=sel?YEL:'rgba(111,177,214,.7)';c.lineWidth=sel?3:1.3;if(sel){const rr=35+3*Math.sin(t*2.2);c.beginPath();c.arc(0,1,rr,0,TAU);c.stroke()}
c.fillStyle=rgba(BLUE,.7);for(let k=0;k<4;k++){const a=k/4*TAU;c.beginPath();c.arc(Math.cos(a)*33,Math.sin(a)*20,1.3,0,TAU);c.fill()}
c.restore();
}
const gauges=[190,164,128,96,72,44];
function gauge(c,x,mm,t,i){
const top=252,bottom=538,w=116,h=bottom-top;
c.fillStyle='rgba(5,12,18,.55)';c.beginPath();c.ellipse(x,bottom+7,w*.57,13,0,0,TAU);c.fill();
const glass=c.createLinearGradient(x-w/2,0,x+w/2,0);glass.addColorStop(0,'rgba(63,95,113,.85)');glass.addColorStop(.16,'rgba(214,233,241,.25)');glass.addColorStop(.5,'rgba(31,55,70,.82)');glass.addColorStop(.84,'rgba(111,177,214,.18)');glass.addColorStop(1,'rgba(10,22,31,.9)');
c.fillStyle=glass;c.strokeStyle='rgba(206,229,237,.56)';c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,top,w,h,18);c.fill();c.stroke();
const waterH=(mm/190)*(h-22),wy=bottom-waterH-9;
const wg=c.createLinearGradient(0,wy,0,bottom);wg.addColorStop(0,'rgba(111,177,214,.75)');wg.addColorStop(1,'rgba(36,120,169,.78)');
c.save();c.beginPath();c.roundRect(x-w/2+8,top+8,w-16,h-17,13);c.clip();c.fillStyle=wg;c.fillRect(x-w/2+8,wy,w-16,waterH+9);
c.fillStyle='rgba(232,238,242,.4)';c.beginPath();c.ellipse(x,wy,w/2-11,7,0,0,TAU);c.fill();
for(let k=0;k<7;k++){const bx=x-31+((k*29+i*17)%60),by=bottom-12-((k*31+i*9)%Math.max(20,waterH));c.strokeStyle='rgba(232,238,242,.35)';c.lineWidth=1;c.beginPath();c.arc(bx,by,1.5+((k+i)%3),0,TAU);c.stroke()}
c.restore();
c.strokeStyle='rgba(232,238,242,.5)';c.lineWidth=1;for(let k=0;k<=10;k++){const y=bottom-14-k*(h-32)/10,len=k%2?8:15;c.beginPath();c.moveTo(x+w/2-len,y);c.lineTo(x+w/2-2,y);c.stroke()}
c.fillStyle='rgba(232,238,242,.24)';c.fillRect(x-w/2+14,top+18,5,h-42);
c.fillStyle='#263b49';c.beginPath();c.roundRect(x-38,bottom-3,76,11,4);c.fill();
c.fillStyle=rgba(RED,.8);c.beginPath();c.arc(x+w/2+17,top+36,6,0,TAU);c.fill();
c.fillStyle='rgba(232,238,242,.72)';c.font='600 14px "Sofia Sans Condensed",sans-serif';c.textAlign='left';c.fillText(String(mm),x+w/2+10,bottom-18);
}
function clockFace(c,cx,cy,R,t){
c.fillStyle='rgba(14,25,34,.58)';c.beginPath();c.arc(cx,cy,R+16,0,TAU);c.fill();
c.strokeStyle='rgba(111,177,214,.38)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,R+16,0,TAU);c.stroke();
for(let i=0;i<72;i++){const a=i/72*TAU,inner=R-(i%6===0?18:8),outer=R+3;c.strokeStyle=i%6===0?'rgba(232,238,242,.7)':'rgba(111,177,214,.35)';c.lineWidth=i%6===0?2:1;c.beginPath();c.moveTo(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner);c.lineTo(cx+Math.cos(a)*outer,cy+Math.sin(a)*outer);c.stroke()}
ring(c,cx,cy,R-44,0,BLUE,1,.25);ring(c,cx,cy,R-78,1.2,BLUE,1,.18);
const cols=[[255,209,102],[255,183,3],[238,139,26],[233,93,55],[230,57,70]];
const start=210*PI/180,span=300*PI/180;
for(let s=0;s<5;s++){
const a0=start+s*span/4,a1=start+(s+1)*span/4;
for(let j=0;j<9;j++){const b0=live.mix(a0,a1,j/9),b1=live.mix(a0,a1,(j+1.03)/9);c.strokeStyle=rgba(cols[s],.72);c.lineWidth=12;c.lineCap='round';c.beginPath();c.arc(cx,cy,R-30,b0,b1);c.stroke()}
if(s<4){const a=a1,x=cx+Math.cos(a)*(R+9),y=cy+Math.sin(a)*(R+9);c.fillStyle=YEL;c.beginPath();c.arc(x,y,5,0,TAU);c.fill()}
}
const labels=['−48','−36','−24','−12','0'];
for(let s=0;s<5;s++){
const a=start+s*span/4,x=cx+Math.cos(a)*(R+42),y=cy+Math.sin(a)*(R+42)+6;
c.font='700 19px "Sofia Sans Condensed",sans-serif';c.textAlign='center';c.fillStyle='rgba(232,238,242,.85)';c.fillText(labels[s],x,y);
}
const sw=start+((t*.11)%1)*span;
for(let i=0;i<16;i++){const a=sw-i*.035;c.strokeStyle='rgba(232,238,242,'+(.15-i*.007)+')';c.lineWidth=1.2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*(R-58),cy+Math.sin(a)*(R-58));c.stroke()}
const g=c.createRadialGradient(cx-12,cy-14,2,cx,cy,72);g.addColorStop(0,'#dbeeef');g.addColorStop(.25,"#6fb1d6");g.addColorStop(1,'#162b3d');c.fillStyle=g;c.beginPath();c.arc(cx,cy,47,0,TAU);c.fill();
c.strokeStyle='rgba(232,238,242,.72)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,52,0,TAU);c.stroke();
for(let i=0;i<8;i++){const a=i/8*TAU+t*.15;c.strokeStyle=rgba(RED,.45);c.lineWidth=2;c.beginPath();c.arc(cx,cy,28+6*(i%3),a,a+.35);c.stroke()}
}
function barbHero(c,x,y,t){
const top=154,baseY=526;
c.fillStyle='rgba(4,10,15,.56)';c.beginPath();c.ellipse(x,baseY+16,102,20,0,0,TAU);c.fill();
const pole=c.createLinearGradient(x-15,0,x+15,0);pole.addColorStop(0,'#172731');pole.addColorStop(.46,'#b9cbd2');pole.addColorStop(.62,'#eef2f2');pole.addColorStop(1,'#243944');
c.strokeStyle=pole;c.lineWidth=13;c.beginPath();c.moveTo(x,baseY);c.lineTo(x,top);c.stroke();
for(let i=0;i<20;i++){const yy=baseY-34-i*17;c.strokeStyle='rgba(255,183,3,'+(i%5? .36:.7)+')';c.lineWidth=i%5?1:2;c.beginPath();c.moveTo(x-14,yy);c.lineTo(x+14,yy);c.stroke()}
const bx=x+274,by=98;
const bar=c.createLinearGradient(x,top,bx,by);bar.addColorStop(0,'#d7e3e7');bar.addColorStop(1,'#8dacba');
c.strokeStyle='rgba(6,12,18,.52)';c.lineWidth=14;c.beginPath();c.moveTo(x+4,top+4);c.lineTo(bx+4,by+4);c.stroke();
c.strokeStyle=bar;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x,top);c.lineTo(bx,by);c.stroke();
for(let k=0;k<3;k++){
const q=.72+k*.13,fx=live.mix(x,bx,q),fy=live.mix(top,by,q),len=88-k*19;
c.strokeStyle='rgba(8,16,22,.55)';c.lineWidth=10;c.beginPath();c.moveTo(fx+3,fy+3);c.lineTo(fx-42+3,fy-len+3);c.stroke();
c.strokeStyle=k===0?YEL:INK;c.lineWidth=6;c.beginPath();c.moveTo(fx,fy);c.lineTo(fx-42,fy-len);c.stroke();
}
c.strokeStyle='rgba(232,238,242,.8)';c.lineWidth=3;c.beginPath();c.arc(x,top,25,0,TAU);c.stroke();c.fillStyle='#172a38';c.beginPath();c.arc(x,top,18,0,TAU);c.fill();c.fillStyle=YEL;c.beginPath();c.arc(x,top,6+2*Math.sin(t*2),0,TAU);c.fill();
c.fillStyle='#213643';c.beginPath();c.ellipse(x,baseY+7,83,17,0,0,TAU);c.fill();c.fillStyle='rgba(255,183,3,.8)';for(let i=0;i<12;i++){const a=i/12*TAU;c.beginPath();c.arc(x+Math.cos(a)*69,baseY+7+Math.sin(a)*12,2,0,TAU);c.fill()}
}

function extra(c,w,h,t,n,q=none){
c.save();c.lineCap='round';
if(n===1){
for(let i=0;i<34;i++){const a=i/34*TAU+t*.025,r=312+(i*47)%220,x=870+Math.cos(a)*r,y=335+Math.sin(a)*r*.88;if(q(x,y))continue;c.strokeStyle='rgba(170,220,240,.2)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(a)*15,y-Math.sin(a)*15*.88);c.stroke()}
for(let i=0;i<18;i++){const x=120+(i%6)*190,y=558+Math.floor(i/6)*28;c.strokeStyle='rgba(111,177,214,.17)';c.beginPath();c.arc(x,y,12+(i%3)*5,PI*1.05,PI*1.95);c.stroke()}
}else if(n===2){
for(let i=0;i<18;i++){const u=((i%9)+1)/10,p=coneAt(u),side=i<9?-1:1,off=side*(22+u*120),x=p[0]+.447*off,y=p[1]+.894*off;if(q(x,y))continue;c.strokeStyle='rgba(255,183,3,.34)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x-10,y+5);c.stroke();c.beginPath();c.moveTo(x-10,y+5);c.lineTo(x-4,y+5);c.lineTo(x-7,y);c.stroke()}
for(let i=0;i<18;i++){const x=60+(i%6)*73,y=310+Math.floor(i/6)*73;if(q(x,y))continue;c.fillStyle='rgba(255,183,3,.34)';c.fillRect(x,y,4+(i%3),2);c.strokeStyle='rgba(232,238,242,.14)';c.lineWidth=1;c.beginPath();c.moveTo(x-12,y);c.lineTo(x+18,y);c.stroke()}
}else if(n===3){
for(let i=0;i<16;i++){const y=170+i*23,x=492+13*Math.sin(i*.9);c.strokeStyle='rgba(255,183,3,.4)';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x-18,y+7);c.stroke()}
const k=(state.hour+48)/60,sx=live.mix(1080,520,k),sy=live.mix(282,410,k);for(let i=0;i<14;i++){const x=sx-88+((i*37)%176),y=sy-58+((i*53)%116);if(q(x,y))continue;c.strokeStyle='rgba(159,216,239,.28)';c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y+11);c.stroke()}
}else if(n===4){
for(let i=0;i<26;i++){const x=552+(i*19)%540,y=92+(i*17)%78;c.strokeStyle='rgba(232,238,242,.3)';c.lineWidth=1;c.beginPath();c.moveTo(x-4,y+5);c.lineTo(x+4,y-5);c.moveTo(x-1,y-5);c.lineTo(x+1,y+5);c.stroke()}
for(let i=0;i<14;i++){const x=654+i*29,y=538;c.strokeStyle='rgba(111,177,214,.44)';c.lineWidth=1;c.beginPath();c.arc(x,y,4+(i%3)*2,PI*1.08,PI*1.92);c.stroke()}
}else if(n===5){
for(let i=0;i<6;i++){const x=56+(i+.5)*1168/6;for(let k=0;k<4;k++){c.strokeStyle='rgba(111,177,214,'+(.36-k*.07)+')';c.lineWidth=1;c.beginPath();c.ellipse(x,540,16+k*8,4+k*2,0,PI,TAU);c.stroke()}}
c.strokeStyle='rgba(255,183,3,.34)';c.lineWidth=1;c.beginPath();c.moveTo(56,545);c.lineTo(1224,545);c.stroke();for(let i=0;i<61;i++){const x=56+i*1168/60;c.beginPath();c.moveTo(x,545);c.lineTo(x,i%5?548:552);c.stroke()}
}else if(n===6){
const sh=shelters[state.shelter];for(let i=0;i<18;i++){const a=i/18*TAU,r=78+(i%4)*44,x=sh.x+Math.cos(a)*r,y=sh.y+Math.sin(a)*r*.58;if(q(x,y))continue;const dx=sh.x-x,dy=sh.y-y,l=Math.hypot(dx,dy),px=dx/l,py=dy/l;c.strokeStyle='rgba(255,183,3,.34)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+px*15,y+py*15);c.stroke();c.beginPath();c.moveTo(x+px*15,y+py*15);c.lineTo(x+px*8-py*4,y+py*8+px*4);c.moveTo(x+px*15,y+py*15);c.lineTo(x+px*8+py*4,y+py*8-px*4);c.stroke()}
}else if(n===7){
for(let i=0;i<30;i++){const a=i/30*TAU+t*.04,r=305+(i%3)*10;const x=905+Math.cos(a)*r,y=345+Math.sin(a)*r;if(q(x,y))continue;c.strokeStyle='rgba(111,177,214,.26)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(905+Math.cos(a)*(r-18),345+Math.sin(a)*(r-18));c.stroke()}
for(let i=0;i<5;i++){const a=210*PI/180+i*75*PI/180,x=905+Math.cos(a)*176,y=345+Math.sin(a)*176;c.strokeStyle='rgba(232,238,242,.22)';c.beginPath();c.arc(x,y,9+(i%2)*3,0,TAU);c.stroke()}
}else if(n===8){
for(let i=0;i<34;i++){const x=38+i*16,y=540;const hh=9+(i*7)%17;c.strokeStyle='rgba(111,177,214,.34)';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4,y-hh*.6,x+9,y-hh);c.stroke()}
for(let i=0;i<18;i++){const x=590+(i%9)*72,y=551+Math.floor(i/9)*22;c.strokeStyle='rgba(255,183,3,.24)';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+24+(i%3)*8,y);c.stroke()}
}
c.restore();
}
const scenes={
1(c,w,h,t){
base(c,w,h);
const cx=870,cy=335,ri=282,ro=580,q=(x,y)=>Math.hypot(x-cx,(y-cy)/.88)<ri-6;
radarGrid(c,cx,cy,665,t,q);sea(c,w,h,t,300);
const eye=c.createRadialGradient(cx-40,cy-45,10,cx,cy,ri);eye.addColorStop(0,'#1c3040');eye.addColorStop(.68,'#162733');eye.addColorStop(1,'#111d27');c.fillStyle=eye;c.beginPath();c.arc(cx,cy,ri,0,TAU);c.fill();
storm(c,cx,cy,ro,ri,t,{hot:1,flatten:.88,q});
wind(c,w,h,t,(x,y)=>Math.hypot(x-cx,(y-cy)/.88)<ri+12,{travel:58,alpha:.72});
c.strokeStyle='rgba(255,183,3,.7)';c.lineWidth=2;for(let i=0;i<28;i++){const a=i/28*TAU+t*.04;c.beginPath();c.arc(cx,cy,ro*(.48+.025*Math.sin(i*3)),a,a+.18);c.stroke()}
windBarb(c,404,512,.72,58,.7,BLUE);extra(c,w,h,t,1,q);
},
2(c,w,h,t){
base(c,w,h,{sky0:'#182b39',sky1:'#1e3445',sky2:'#10202c'});sea(c,w,h,t,430);coast(c,w,h,2);
const q=(x,y)=>isQuiet([[0,70,455,250],[0,320,440,220]],x,y);
radarGrid(c,1060,500,360,t,q);cone(c,t);
storm(c,1060,500,179,44,t,{hot:.86,flatten:.72,q});
wind(c,w,h,t,q,{travel:52,alpha:.72});
coneMarks.forEach((p,i)=>{const sel=i===4;c.strokeStyle=sel?YEL:'rgba(232,238,242,.6)';c.lineWidth=sel?3:1.6;c.beginPath();c.arc(p[0],p[1],sel?13:8,0,TAU);c.stroke();c.fillStyle=sel?RED:YEL;c.beginPath();c.arc(p[0],p[1],sel?6:4,0,TAU);c.fill();c.strokeStyle='rgba(232,238,242,.48)';c.lineWidth=1;c.beginPath();c.moveTo(p[0]+16,p[1]-4);c.lineTo(p[0]+38,p[1]-10);c.stroke()});
for(let i=0;i<22;i++){const x=560+(i%11)*61,y=132+Math.floor(i/11)*16;c.strokeStyle='rgba(111,177,214,.16)';c.beginPath();c.moveTo(x,y);c.lineTo(x+34,y+3);c.stroke()}
const dayPos=[[966,442],[880,397],[789,349],[693,299],[592,247]];for(const p of dayPos){c.fillStyle='#101b25';c.fillRect(p[0]-5,p[1]-1,86,25);c.fillStyle=YEL;c.fillRect(p[0]-5,p[1]-1,3,25)}extra(c,w,h,t,2,q);
},
3(c,w,h,t){
base(c,w,h,{sky0:'#132230',sky1:'#1c3040',sky2:'#0f1b25'});
const q=(x,y)=>isQuiet([[40,76,445,242],[900,74,328,250],[40,302,445,268],[40,558,480,102]],x,y);
sea(c,w,h,t,440,q);coast(c,w,h,3);
const k=(state.hour+48)/60,x=live.mix(1080,520,k),y=live.mix(282,410,k),intensity=live.mix(.54,1,clamp((state.wind-65)/90,0,1)),ro=156+intensity*54,ri=40+(1-intensity)*9;
radarGrid(c,800,330,500,t,q);
c.strokeStyle='rgba(232,238,242,.55)';c.lineWidth=2;c.setLineDash([8,10]);c.beginPath();let on=false;for(let i=0;i<=36;i++){const u=i/36,px=live.mix(1080,520,u),py=live.mix(282,410,u);if(q(px,py)){on=false;continue}if(!on){c.moveTo(px,py);on=true}else c.lineTo(px,py)}c.stroke();c.setLineDash([]);
for(let i=0;i<=10;i++){const u=i/10,px=live.mix(1080,520,u),py=live.mix(282,410,u);if(q(px,py))continue;c.fillStyle=i/10<=k?'rgba(255,183,3,.8)':'rgba(111,177,214,.35)';c.beginPath();c.arc(px,py,i/10<=k?4:2.4,0,TAU);c.fill()}
storm(c,x,y,ro,ri,t,{hot:intensity,flatten:.74,q});
const lead=clamp(1-k/.34,0,1);
if(lead>0){c.save();c.beginPath();c.rect(1110,330,170,232);c.clip();c.translate(1388,410);c.scale(1,.79);c.lineCap='round';for(let b=0;b<8;b++){const r=150+b*23,a=2.62+.02*Math.sin(b),z=3.48-.02*Math.cos(b),col=b%4?b%3?BLUE:YEL:RED;c.strokeStyle='rgba(6,13,20,'+(.38+.34*lead)+')';c.lineWidth=12+b;c.beginPath();c.arc(0,0,r,a,z);c.stroke();c.strokeStyle=rgba(col,(.24+.52*lead)*(1-b*.05));c.lineWidth=6+b;c.beginPath();c.arc(0,0,r,a,z);c.stroke()}c.restore()}
wind(c,w,h,t,q,{travel:70,alpha:.88});
c.strokeStyle='rgba(255,183,3,.7)';c.lineWidth=2;c.beginPath();c.arc(454,426,88+5*Math.sin(t),-1.25,-.05);c.stroke();
for(let i=0;i<13;i++){const bx=1000-i*34,by=132+(i%4)*23;if(!q(bx,by))windBarb(c,bx,by,.8,24,.35,BLUE)}extra(c,w,h,t,3,q);
},
4(c,w,h,t){
base(c,w,h,{sky0:'#183044',sky1:'#1e3a4c',sky2:'#0e1821'});
const q=(x,y)=>isQuiet([[38,76,392,490],[1148,80,104,490]],x,y);
wind(c,w,h,t,q,{travel:42,alpha:.42,short:true});
c.fillStyle='#14242f';c.fillRect(0,538,w,122);c.strokeStyle='rgba(111,177,214,.4)';c.lineWidth=2;c.beginPath();c.moveTo(410,538);c.lineTo(w,538);c.stroke();
for(let i=0;i<36;i++){const x=436+(i%12)*67,y=554+Math.floor(i/12)*18;c.strokeStyle='rgba(111,177,214,.16)';c.beginPath();c.moveTo(x,y);c.lineTo(x+34,y+2);c.stroke()}
for(const p of cloudTop)cloudPuff(c,p.x,p.y,p.r,p.t,.94);
for(const p of cloudPuffs){const x=p.x,y=p.y+(live.still()?0:1.2*Math.sin(t*.4+p.p));cloudPuff(c,x,y,p.r,p.t,.96)}
for(const p of cloudTop){if(p.x>1000)cloudPuff(c,p.x,p.y+9,p.r*.8,0,.8)}
const rg=c.createLinearGradient(0,350,0,540);rg.addColorStop(0,'rgba(111,177,214,.3)');rg.addColorStop(1,'rgba(111,177,214,0)');c.fillStyle=rg;c.beginPath();c.moveTo(702,344);c.lineTo(1030,344);c.lineTo(980,540);c.lineTo(630,540);c.closePath();c.fill();
for(let i=0;i<96;i++){const u=(i+.3)/96,x=680+u*350,y=((i*19)%100)/100*200+338,speed=(t*(85+i%9*5))%230;const yy=y+speed;if(yy>546)continue;c.strokeStyle='rgba(159,216,239,'+(.14+(i%5)*.05)+')';c.lineWidth=1.2;c.beginPath();c.moveTo(x+yy*.08,yy);c.lineTo(x+yy*.08-5,yy+12);c.stroke()}
for(let i=0;i<18;i++){const x=760+i*13,y=352+((i*37)%60);c.fillStyle='rgba(215,237,244,.48)';c.beginPath();c.arc(x,y,2+(i%3),0,TAU);c.fill()}
c.lineCap='round';c.strokeStyle='rgba(255,183,3,.24)';c.lineWidth=20;c.beginPath();c.moveTo(704,522);c.bezierCurveTo(666,410,728,272,714,184);c.stroke();
c.strokeStyle=rgba(YEL,.82);c.lineWidth=6;c.setLineDash([16,14]);c.lineDashOffset=-t*42;c.beginPath();c.moveTo(704,522);c.bezierCurveTo(666,410,728,272,714,184);c.stroke();c.setLineDash([]);c.fillStyle=YEL;c.beginPath();c.moveTo(714,145);c.lineTo(693,198);c.lineTo(735,196);c.closePath();c.fill();
c.strokeStyle='rgba(111,177,214,.33)';c.lineWidth=18;c.beginPath();c.moveTo(942,190);c.bezierCurveTo(980,288,900,404,930,520);c.stroke();c.strokeStyle=rgba(BLUE,.86);c.lineWidth=5;c.setLineDash([12,16]);c.lineDashOffset=t*40;c.beginPath();c.moveTo(942,190);c.bezierCurveTo(980,288,900,404,930,520);c.stroke();c.setLineDash([]);c.fillStyle=BLUE;c.beginPath();c.moveTo(930,546);c.lineTo(910,500);c.lineTo(951,500);c.closePath();c.fill();
c.strokeStyle='rgba(232,238,242,.32)';c.lineWidth=1;c.beginPath();c.moveTo(1165,538);c.lineTo(1165,90);c.stroke();for(let i=0;i<=24;i++){const y=538-i*18.6;c.beginPath();c.moveTo(1165,y);c.lineTo(i%4===0?1152:1158,y);c.stroke()}
c.strokeStyle='rgba(255,183,3,.7)';c.lineWidth=2;c.beginPath();c.moveTo(750,164);c.lineTo(805,214);c.setLineDash([7,5]);c.stroke();c.setLineDash([]);
c.strokeStyle='rgba(111,177,214,.38)';c.lineWidth=1;for(let i=0;i<15;i++){const x=500+i*41;c.beginPath();c.moveTo(x,92);c.lineTo(x+18,64);c.stroke()}extra(c,w,h,t,4,q);
},
5(c,w,h,t){
base(c,w,h,{sky0:'#122432',sky1:'#1c3444',sky2:'#10202b'});
wind(c,w,h,t,(x,y)=>isQuiet([[42,74,760,132]],x,y),{travel:55,alpha:.74});
c.fillStyle='#13222d';c.fillRect(0,538,w,122);c.strokeStyle='rgba(111,177,214,.4)';c.lineWidth=2;c.beginPath();c.moveTo(0,538);c.lineTo(w,538);c.stroke();
for(let i=0;i<48;i++){const x=36+(i%16)*80,y=568+Math.floor(i/16)*22;c.strokeStyle='rgba(111,177,214,.15)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+34,y+3);c.stroke()}
for(let i=0;i<6;i++){const x=56+(i+.5)*1168/6;gauge(c,x,gauges[i],t,i)}
for(let i=0;i<6;i++){const x=56+(i+.5)*1168/6;c.strokeStyle='rgba(255,183,3,.38)';c.lineWidth=2;c.beginPath();c.arc(x,244,29,0,TAU);c.stroke();c.fillStyle=YEL;c.beginPath();c.arc(x,244,5,0,TAU);c.fill()}
for(let i=0;i<22;i++){const x=170+(i%11)*98,y=238+Math.floor(i/11)*16;c.strokeStyle='rgba(111,177,214,.17)';c.beginPath();c.moveTo(x,y);c.lineTo(x+30,y);c.stroke()}extra(c,w,h,t,5,(x,y)=>isQuiet([[42,74,760,132]],x,y));
},
6(c,w,h,t){
base(c,w,h,{sky0:'#142431',sky1:'#1b3140',sky2:'#0f1c26'});
const q=(x,y)=>isQuiet([[34,76,398,500]],x,y);
wind(c,w,h,t,q,{travel:36,alpha:.35,short:true});mapBench(c,w,h,t,q);
shelters.forEach((sh,i)=>drawShelter(c,sh,i,state.shelter===i,t));
c.strokeStyle='rgba(232,238,242,.22)';c.lineWidth=2;c.setLineDash([6,8]);c.beginPath();c.moveTo(492,520);c.bezierCurveTo(670,470,900,520,1204,356);c.stroke();c.setLineDash([]);
for(let i=0;i<18;i++){const x=500+(i%9)*75,y=470+Math.floor(i/9)*62;c.strokeStyle='rgba(111,177,214,.25)';c.lineWidth=1;c.beginPath();c.arc(x,y,2.2,0,TAU);c.stroke()}extra(c,w,h,t,6,q);
},
7(c,w,h,t){
base(c,w,h,{sky0:'#132634',sky1:'#1c3343',sky2:'#0f1c26'});
const q=(x,y)=>isQuiet([[38,76,420,505]],x,y);wind(c,w,h,t,q,{travel:38,alpha:.32,short:true});
radarGrid(c,905,345,300,t,q);clockFace(c,905,345,246,t);
for(let i=0;i<24;i++){const a=i/24*TAU+t*.025;c.strokeStyle='rgba(255,183,3,'+(.09+(i%3)*.03)+')';c.lineWidth=2;c.beginPath();c.moveTo(905+Math.cos(a)*335,345+Math.sin(a)*335);c.lineTo(905+Math.cos(a+0.1)*365,345+Math.sin(a+0.1)*365);c.stroke()}
for(let i=0;i<28;i++){const a=i/28*TAU,rr=330+(i%4)*11,x=905+Math.cos(a)*rr,y=345+Math.sin(a)*rr;if(!q(x,y))windBarb(c,x,y,a+.7,22,.42,BLUE)}extra(c,w,h,t,7,q);
},
8(c,w,h,t){
const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#101f2d');g.addColorStop(.55,'#27485d');g.addColorStop(1,'#09131c');c.fillStyle=g;c.fillRect(0,0,w,h);
const sg=c.createRadialGradient(1170,96,4,1170,96,300);sg.addColorStop(0,'rgba(255,225,163,.82)');sg.addColorStop(.2,'rgba(255,183,3,.28)');sg.addColorStop(1,'rgba(255,183,3,0)');c.fillStyle=sg;c.fillRect(780,0,500,430);
c.fillStyle='rgba(255,228,170,.72)';c.beginPath();c.arc(1170,96,54,0,TAU);c.fill();
c.strokeStyle='rgba(232,238,242,.12)';for(let i=0;i<9;i++){const y=54+i*39;c.beginPath();c.moveTo(40,y);c.bezierCurveTo(150,y-18,250,y+16,420,y-2);c.stroke()}
c.fillStyle='#12212c';c.fillRect(0,540,w,122);c.strokeStyle='rgba(111,177,214,.38)';c.lineWidth=2;c.beginPath();c.moveTo(0,540);c.lineTo(w,540);c.stroke();
for(let i=0;i<30;i++){const x=40+(i%15)*70,y=558+Math.floor(i/15)*22;c.strokeStyle='rgba(255,183,3,.12)';c.beginPath();c.moveTo(x,y);c.lineTo(x+42,y+2);c.stroke()}
barbHero(c,250,520,t);wind(c,w,h,t,(x,y)=>isQuiet([[590,190,640,340]],x,y),{travel:36,alpha:.22,short:true});
for(let i=0;i<18;i++){const x=330+(i%9)*26,y=92+Math.floor(i/9)*21,a=live.mix(.3,.85,(i%5)/4);c.strokeStyle='rgba(232,238,242,'+(.08+.06*(i%3))+')';c.lineWidth=1;c.beginPath();c.arc(x,y,18+i%4,a,a+.35);c.stroke()}
for(let i=0;i<9;i++){const x=600+i*63;c.fillStyle='rgba(255,183,3,.24)';c.beginPath();c.moveTo(x,540);c.lineTo(x+46,540);c.lineTo(x+26,577);c.lineTo(x-20,577);c.closePath();c.fill()}extra(c,w,h,t,8,(x,y)=>isQuiet([[590,190,640,340]],x,y));
}
};

live.canvas('.sc-wx',function(c,w,h,t,p,dt){
const n=+c.canvas.dataset.scene,fn=scenes[n];if(fn)fn(c,w,h,t,p,dt);
},{rest:5,fit:true});

const fmt=n=>n.toLocaleString('en-US');
const state={hour:-48,wind:65,rain:28,people:12000,order:'เตรียมอพยพ',shelter:0};
const wxOf=n=>document.querySelector('.sc-wx[data-scene="'+n+'"]');
const L=$('scLever'), K=$('scKnob');
const clampV=v=>Math.max(-48,Math.min(12,v));
function mixLine(h,a,b,av,bv){const k=clamp((h-a)/(b-a),0,1);return live.mix(av,bv,k)}
function stageAt(h){
const a=[-48,-24,0,12];
const w=[65,105,155,78],r=[28,72,190,60],p=[12000,18000,29000,29000];
let j=0;for(let i=0;i<a.length-1;i++)if(h>=a[i]&&h<=a[i+1])j=i;
return {
wind:Math.round(mixLine(h,a[j],a[j+1],w[j],w[j+1])),
rain:Math.round(mixLine(h,a[j],a[j+1],r[j],r[j+1])),
people:Math.round(mixLine(h,a[j],a[j+1],p[j],p[j+1])/500)*500,
order:h<=-30?'เตรียมอพยพ':h<=-8?'เริ่มอพยพ':h<=6?'อพยพทันที':'ตรวจพื้นที่'
};
}
live.drag(K,{label:'เวลาเทียบกับเวลาที่พายุขึ้นฝั่ง',min:-48,max:12,step:1,value:-48,axis:'x',track:L,text:v=>{
const q=stageAt(v);return (v<0?'ก่อนถึงฝั่ง '+(v*-1):'หลังขึ้นฝั่ง '+v)+' ชั่วโมง สั่ง'+q.order+' ผู้ต้องย้าย '+fmt(q.people)+' คน';
},input(v,quiet){
v=clampV(v);const q=stageAt(v);state.hour=v;state.wind=q.wind;state.rain=q.rain;state.people=q.people;state.order=q.order;
K.style.setProperty('--p',((v+48)/60*100)+'%');
$('scHour').textContent=(v<0?'−'+(v*-1):'+'+v)+' ชม.';$('scOrder').textContent=q.order;
$('scWind').textContent=q.wind+' กม./ชม.';$('scRain').textContent=q.rain+' มม.';$('scPeople').textContent=fmt(q.people)+' คน';
live.say((v<0?'ก่อนถึงฝั่ง '+(v*-1):'หลังขึ้นฝั่ง '+v)+' ชั่วโมง '+q.order+' ลม '+q.wind+' กิโลเมตรต่อชั่วโมง ฝน '+q.rain+' มิลลิเมตร ผู้ต้องย้าย '+fmt(q.people)+' คน');
if(!quiet&&live.still()&&wxOf(3))wxOf(3).redraw();
}});

$('scShelters').innerHTML=shelters.map(function(s,i){
return '<button class="hot" type="button" style="--x:'+s.x+'px;--y:'+s.y+'px" aria-label="ศูนย์พักพิง '+s.letter+' '+s.n+' เหลือ '+s.left+' ที่">'+s.letter+'</button>';
}).join('');
live.pick('#scShelters',function(i){
state.shelter=i;const s=shelters[i];$('scShelterName').textContent=s.n;$('scRoom').textContent=fmt(s.left);$('scCap').textContent='ว่างจาก '+fmt(s.cap)+' ที่นั่ง';live.say(s.n+' เหลือ '+fmt(s.left)+' ที่ จากทั้งหมด '+fmt(s.cap)+' ที่');
if(live.still()&&wxOf(6))wxOf(6).redraw();
},0);
}
`,
};
