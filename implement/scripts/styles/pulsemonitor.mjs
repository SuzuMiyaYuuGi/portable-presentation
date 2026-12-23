// Pulse Monitor: one clinical telemetry world in deep green glass, with the same ECG trace at y=610 on every slide.
// The trace changes speed and tension as the story moves from vitals to activity, circulation, a day, triage and recovery.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "pulsemonitor", S = `[data-style="${id}"]`;
const BG = "#04110f", DEEP = "#0a211d", MINT = "#37f0a6", AMBER = "#ffd166", ROSE = "#ff6b7a", PALE = "#d8fff0", MU = "#a6c8bd";
const N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '').replace(/\s*([{};>,])\s*/g, '$1');
const tightJs = t => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '');
const brand = "คลินิกจังหวะดี";
const foot = "ข้อมูลสมมติสำหรับสาธิต · ไม่ใช่คำแนะนำทางการแพทย์";
const s = (n, section, body) => slide({
  cls: `pm pm-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="pm-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id,
  name: "Pulse Monitor",
  category: "health",
  register: "corporate",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@400;500;600&family=Athiti:wght@400;500;600&display=swap",
  icons: [["heart", "fill"]],
  routing: {
    useWhen: "นำเสนอระบบติดตามผู้ป่วย งานคุณภาพโรงพยาบาล และบริการสุขภาพที่ต้องทำให้ข้อมูลต่อเนื่องเห็นเป็นภาพเดียว",
    fonts: "Red Hat Mono EN · Athiti TH",
    grammar: "จอ telemetry สีเขียวเข้มเต็มจอ เส้น ECG เดียวอยู่ระดับเดียวกันทุกหน้าและเร่งหรือสงบตามเรื่อง ข้อความอยู่ในช่องว่างหรือบนแผงอ่านค่าของเครื่องมือ",
    avoid: "ภาพถ่ายการแพทย์ ตัวเลขที่อ้างผลจริง และข้อความโฆษณาแบบขายตรง"
  },
  css: tightCss(shellCss(id, {
    a1: MINT, a2: AMBER, a3: ROSE, bg0: BG, bg1: DEEP, ink: PALE, muted: MU,
    line: "rgba(55,240,166,.22)", soft: "#102f29"
  }, {
    display: '"Athiti","Leelawadee UI",sans-serif',
    sans: '"Athiti","Leelawadee UI",sans-serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${BG};overflow:hidden}
${S} .pm-sheet{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .header{left:46px;top:22px;z-index:4;align-items:center;gap:12px}
${S} .header .brand{gap:10px}
${S} .header .mark{width:28px;height:28px;color:${MINT}}
${S} .brand-text strong{font:600 15px/1.35 "Athiti"}${S} .brand-text span{font:400 14px/1.35 "Athiti";color:${MU}}
html${S}${S} .footer{left:46px;right:46px;bottom:0;height:60px;color:${MU};font:500 14px/1.4 "Athiti";z-index:4}
html${S}${S} .footer span:last-child{font-family:"Red Hat Mono","Athiti",monospace;letter-spacing:.04em}
${S} .content{z-index:1}
${S} h1{font:600 104px/1.34 "Athiti";letter-spacing:-.025em}
${S} h2{font:600 54px/1.34 "Athiti";letter-spacing:-.012em}
${S} p{font-size:19px;line-height:1.55;color:${MU}}
${S} .pm-k{display:block;font:500 15px/1.45 "Red Hat Mono","Athiti",monospace;letter-spacing:.11em;color:${MINT};text-transform:uppercase}
${S} .pm-num{font-family:"Red Hat Mono","Athiti",monospace;font-variant-numeric:tabular-nums}
${S} :is(.pm-num,.pm-big,.pm-mid) small{font:500 18px/1.4 "Athiti";color:${MU};letter-spacing:0}
@keyframes pmRise{from{opacity:0;transform:translateY(26px) scale(.985);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:pmRise;animation-duration:.9s;animation-timing-function:cubic-bezier(.2,.7,.2,1);animation-fill-mode:both}
${S} .slide.active [data-words] .w{animation-name:pmRise;animation-duration:.86s;animation-timing-function:cubic-bezier(.2,.7,.2,1);animation-fill-mode:both}
${S} .pm-cover{left:74px;top:94px;width:690px}
${S} .pm-cover h1{margin-top:16px;font-size:104px}
${S} .pm-cover p{margin-top:18px;width:540px;font-size:20px}
${S} .pm-readout{width:250px}
${S} .pm-readout>span{display:block;font:500 18px/1.45 "Athiti";color:${MU};margin-bottom:8px}
${S} .pm-big{display:block;margin:0;font:500 96px/1.12 "Red Hat Mono","Athiti",monospace;letter-spacing:-.045em;color:${PALE}}
${S} .pm-mid{display:block;margin:0;font:500 64px/1.16 "Red Hat Mono","Athiti",monospace;letter-spacing:-.035em;color:${PALE}}
${S} .pm-readout>small{display:block;margin-top:5px;margin-left:0;font-size:18px;line-height:1.35;color:${MU}}

/* cover */
${S} .pm-1 .pm-cover{border-left:2px solid rgba(55,240,166,.5);padding-left:24px}

/* slide 2: four channels */
${S} .pm-2 .pm-title{left:54px;top:68px;width:580px}
${S} .pm-2 .pm-sub{left:678px;top:80px;width:520px;font-size:20px}
${S} .pm-vital{left:54px;width:1172px;height:78px}
${S} .pm-vital.v1{top:244px}${S} .pm-vital.v2{top:332px}${S} .pm-vital.v3{top:420px}${S} .pm-vital.v4{top:508px}
${S} .pm-vital .lab{position:absolute;left:0;top:4px;width:270px;font:600 22px/1.35 "Athiti";color:${PALE}}
${S} .pm-vital .lab small{display:block;margin-top:2px;font:500 18px/1.35 "Red Hat Mono","Athiti",monospace;color:${MU};letter-spacing:.06em}
${S} .pm-vital .pm-mid{position:absolute;right:0;top:2px;width:390px;font-size:58px;line-height:1.05;text-align:right;white-space:nowrap}
${S} .pm-vital .pm-mid small{font-size:18px;margin-left:6px}
${S} .pm-2 .pm-sub strong{font-weight:600;color:${PALE}}

/* slide 3: activity */
${S} .pm-3 .pm-title{left:712px;top:56px;width:514px}
${S} .pm-3 .pm-title h2{font-size:56px}
${S} .pm-3 .pm-sub{left:712px;top:214px;width:508px;font-size:20px}
${S} .pm-console{left:702px;top:382px;width:526px;height:210px}
${S} .pm-console .pm-readout{position:absolute;top:6px;width:162px}
${S} .pm-console .pm-readout>span{font-size:18px;line-height:1.3;margin-bottom:2px}
${S} .pm-console .pm-readout>small{font-size:18px;line-height:1.25;margin-top:2px}
${S} .pm-console .r1{left:14px}${S} .pm-console .r2{left:180px;width:170px}${S} .pm-console .r3{left:356px;width:156px}
${S} .pm-console :is(.pm-big,.pm-mid){font-size:54px;line-height:1.18}
${S} .pm-say{left:712px;top:294px;width:510px;font:600 29px/1.4 "Athiti";color:${PALE}!important}
${S} .pm-a0{position:absolute;left:14px;top:126px;font:500 18px/1.4 "Red Hat Mono","Athiti",monospace;color:${MU}!important}
${S} .pm-a1{position:absolute;right:14px;left:auto;top:126px;width:130px;text-align:right;font:500 18px/1.4 "Red Hat Mono","Athiti",monospace;color:${MU}!important}
${S} .pm-rail{position:absolute;left:18px;top:158px;width:490px;height:54px;padding:0}
${S} .pm-rail::before{content:"";position:absolute;left:0;right:0;top:25px;height:2px;background:linear-gradient(90deg,${MINT},${AMBER} 55%,${ROSE})}
${S} .pm-rail::after{content:"";position:absolute;left:0;right:0;top:16px;height:20px;border-left:1px solid rgba(216,255,240,.45);border-right:1px solid rgba(216,255,240,.45);opacity:.55}
${S} .pm-knob{position:absolute;left:var(--p,45%);top:4px;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f3fff9,${MINT} 34%,#1b9f71 72%,#0a4e3c);box-shadow:0 0 0 7px rgba(55,240,166,.16),0 8px 18px rgba(0,0,0,.45);cursor:grab;z-index:2}
${S} .pm-knob::after{content:"";position:absolute;left:17px;top:15px;width:10px;height:10px;border-radius:50%;background:${BG};box-shadow:inset 0 0 0 2px rgba(216,255,240,.55)}
${S} :is(.pm-knob,.pm-strip):focus-visible{outline:3px solid ${PALE};outline-offset:4px}

/* slide 4: heart section */
${S} .pm-4 .pm-title{left:790px;top:66px;width:432px}
${S} .pm-4 .pm-sub{left:790px;top:222px;width:408px}
${S} .pm-ch{left:770px;width:450px;font:400 18px/1.5 "Athiti";color:${MU}}
${S} .pm-ch b{display:block;font:600 22px/1.35 "Athiti";color:${PALE}}
${S} .pm-ch small{display:inline-block;margin-left:8px;font:500 14px/1.2 "Red Hat Mono","Athiti",monospace;color:${MINT};letter-spacing:.08em}
${S} .pm-ch.a{top:320px}${S} .pm-ch.b{top:390px}${S} .pm-ch.c{top:460px}${S} .pm-ch.d{top:530px}

/* slide 5: day spiral */
${S} .pm-5 .pm-title{left:54px;top:80px;width:450px}
${S} .pm-5 .pm-sub{left:54px;top:236px;width:390px;font-size:20px}
${S} .pm-day{left:54px;top:342px;width:420px}
${S} .pm-day .pm-big{font-size:74px;line-height:1.12;margin-bottom:8px}
${S} .pm-day>span{display:block;font:500 18px/1.5 "Athiti";color:${MU}}
${S} .pm-hours{left:54px;top:468px;width:440px;display:grid;grid-template-columns:1fr 1fr;column-gap:22px;row-gap:10px;font:500 18px/1.35 "Athiti";color:${PALE}}
${S} .pm-hours span{display:flex;align-items:center;gap:9px;white-space:nowrap}
${S} .pm-hours i{display:block;width:22px;height:3px;flex:none;background:${MINT}}
${S} .pm-hours span:nth-child(2) i{background:${AMBER}}${S} .pm-hours span:nth-child(3) i{background:${MINT};opacity:.9}${S} .pm-hours span:nth-child(4) i{background:${ROSE}}

/* slide 6: triage strips */
${S} .pm-6 .pm-title{left:804px;top:66px;width:430px}
${S} .pm-6 .pm-sub{left:804px;top:220px;width:404px}
${S} .pm-list{left:48px;top:76px;width:720px;height:480px}
${S} .pm-strip{position:absolute;left:0;width:720px;height:78px;padding:0 18px 0 20px;border:0;border-bottom:1px solid rgba(55,240,166,.28);background:linear-gradient(90deg,rgba(4,17,15,.96) 0 300px,rgba(10,33,29,.26) 300px 100%);color:${PALE};font:600 21px/1.3 "Athiti";text-align:left;cursor:pointer;display:flex;align-items:center;justify-content:space-between;transition:background .25s,transform .25s}
${S} .pm-strip:nth-child(1){top:0}${S} .pm-strip:nth-child(2){top:96px}${S} .pm-strip:nth-child(3){top:192px}${S} .pm-strip:nth-child(4){top:288px}${S} .pm-strip:nth-child(5){top:384px}
${S} .pm-strip small{font:600 15px/1.2 "Red Hat Mono","Athiti",monospace;letter-spacing:.08em;color:${PALE};padding:5px 8px;background:${BG};border:1px solid rgba(55,240,166,.28);line-height:1.2}
${S} .pm-strip[aria-pressed=true]{background:linear-gradient(90deg,rgba(18,57,48,.96) 0 300px,rgba(55,240,166,.22) 300px 100%);box-shadow:inset 3px 0 0 ${MINT};transform:translateX(6px)}
${S} .pm-strip[aria-pressed=true] small{color:${PALE}}
${S} .pm-case{left:816px;top:334px;width:390px;font:600 26px/1.35 "Athiti";color:${PALE}}
${S} .pm-why{left:816px;top:384px;width:390px;font:400 19px/1.55 "Athiti";color:${MU}}
${S} .pm-next{left:816px;top:510px;width:390px;font:600 18px/1.45 "Athiti";color:${MINT}}

/* slide 7: recovery */
${S} .pm-7 .pm-title{left:54px;top:78px;width:390px}
${S} .pm-7 .pm-sub{left:54px;top:236px;width:370px;font-size:20px}
${S} .pm-week{left:54px;top:386px;width:370px}
${S} .pm-week .pm-big{font-size:82px;line-height:1.12;margin-bottom:8px}
${S} .pm-week>span{display:block;font:500 18px/1.5 "Athiti";color:${MU}}
${S} .pm-check{width:230px;padding-left:15px;border-left:2px solid ${MINT};font:400 18px/1.45 "Athiti";color:${MU}}
${S} .pm-check b{display:block;font:600 21px/1.35 "Athiti";color:${PALE}}
${S} .pm-check.c1{left:532px;top:462px}
${S} .pm-check.c2{left:752px;top:78px;width:250px;border-left-color:${AMBER}}
${S} .pm-check.c3{left:996px;top:318px;width:236px;border-left-color:${ROSE}}

/* slide 8: calm close */
${S} .pm-close{left:124px;top:108px;width:1032px;text-align:center}
${S} .pm-close h1{margin-top:12px;font-size:98px}
${S} .pm-close .pm-k{color:${MINT}}

@media(max-width:720px){
  ${S} .pm-sheet{position:relative;width:100%;height:210px;order:-1}
  html${S}${S}${S} .header{order:-2;padding:16px 22px 8px}
  html${S}${S}${S} .footer{font-size:14px;line-height:1.45;gap:12px;align-items:flex-start}
  ${S} h1{font-size:54px}${S} h2{font-size:36px}
  ${S} :is(.pm-cover,.pm-title,.pm-sub,.pm-close,.pm-ch){text-align:left!important}
  ${S} .pm-cover,.pm-close{padding-left:22px;padding-right:22px}
  ${S} .pm-1 .pm-cover{border-left:0;padding-left:22px}
  ${S} .pm-cover p,.pm-2 .pm-sub,.pm-3 .pm-sub,.pm-4 .pm-sub,.pm-5 .pm-sub,.pm-6 .pm-sub,.pm-7 .pm-sub{width:auto!important}
  ${S} .pm-2 .pm-vital{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;min-height:88px;padding:14px 22px!important;display:block!important}
  ${S} .pm-vital .lab{position:static!important;width:auto!important}
  ${S} .pm-vital .pm-mid{position:static!important;float:none!important;margin:6px 0 0!important;text-align:left!important;font-size:50px!important}
  ${S} .pm-readout{width:auto}
  ${S} .pm-big{font-size:64px}
  ${S} .pm-mid{font-size:52px}
  ${S} .pm-console{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:14px 22px!important;display:grid;gap:10px}
  ${S} .pm-console .pm-readout{position:static!important;width:auto!important}
  ${S} .pm-console :is(.pm-big,.pm-mid){font-size:58px}
  ${S} .pm-rail{position:relative!important;inset:auto!important;width:auto!important;height:54px;min-height:54px;margin:0!important;padding:0!important}
  ${S} .pm-a0,.pm-a1{position:static!important;padding:0!important}
  ${S} .pm-a1{text-align:left!important}
  ${S} .pm-ch{width:auto!important;padding-left:22px;padding-right:22px}
  ${S} .pm-ch.a,.pm-ch.b,.pm-ch.c,.pm-ch.d{position:relative!important;inset:auto!important}
  ${S} .pm-day,.pm-week{width:auto}
  ${S} .pm-hours{grid-template-columns:1fr;padding:14px 22px}
  ${S} .pm-list{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:14px 22px;display:grid;gap:10px}
  ${S} .pm-strip{position:relative!important;top:auto!important;width:100%!important;height:auto!important;min-height:64px;padding:14px 16px!important;background:${DEEP}!important;border:1px solid rgba(55,240,166,.3);transform:none!important}
  ${S} .pm-strip[aria-pressed=true]{box-shadow:inset 4px 0 0 ${MINT};background:#123930!important}
  ${S} .pm-case,.pm-why,.pm-next{width:auto!important}
  ${S} .pm-check{width:auto!important;margin-left:22px;padding-left:15px}
  ${S} .pm-check.c1,.pm-check.c2,.pm-check.c3{position:relative!important;inset:auto!important}
  ${S} .pm-close{text-align:left!important}
  ${S} .pm-close h1{font-size:54px}
}
`),
  slides: [
    s(1, "ภาพรวมระบบ", `
      <div class="pm-cover">
        <span class="pm-k">TELEMETRY · 01</span>
        <h1 data-words>อ่านจังหวะ<br>ก่อนเหตุจะเกิด</h1>
        <p data-animate>คลินิกจังหวะดีติดตามผู้ป่วยต่อเนื่อง 24 ชั่วโมง ให้ทีมเห็นการเปลี่ยนก่อนตัวเลขจะกลายเป็นวิกฤต</p>
      </div>`),
    s(2, "สัญญาณชีพ", `
      <div class="pm-title"><h2 data-words>สี่สัญญาณหลัก<br>บอกได้ก่อนวิกฤต</h2></div>
      <p class="pm-sub" data-animate>ค่าจากห้อง 04 ตัวอย่าง อัปเดตทุกห้าวินาที และคงข้อมูลย้อนหลังไว้แม้สัญญาณขาด</p>
      <div class="pm-vital v1" data-animate><span class="lab">ชีพจร<small>ECG · BPM</small></span><span class="pm-mid pm-num"><span id="pmHr">84</span><small>ครั้ง/นาที</small></span></div>
      <div class="pm-vital v2" data-animate><span class="lab">ออกซิเจน<small>SpO₂ · %</small></span><span class="pm-mid pm-num"><span id="pmO2">98</span><small>เปอร์เซ็นต์</small></span></div>
      <div class="pm-vital v3" data-animate><span class="lab">หายใจ<small>RESP · ครั้ง/นาที</small></span><span class="pm-mid pm-num"><span id="pmRr">16</span><small>ครั้ง/นาที</small></span></div>
      <div class="pm-vital v4" data-animate><span class="lab">ความดัน<small>NIBP · mmHg</small></span><span class="pm-mid pm-num"><span id="pmBp">118/76</span><small>มิลลิเมตรปรอท</small></span></div>`),
    s(3, "ระดับกิจกรรม", `
      <div class="pm-title"><h2 data-words>เร่งขึ้นอีกนิด<br>เกิดอะไรขึ้น</h2></div>
      <p class="pm-sub" data-animate>พลังงานที่เพิ่มขึ้นแสดงเป็นอัตราการเต้นและปริมาณเลือดที่หัวใจสูบออก</p>
      <p class="pm-say" id="pmSay">เดินเร็ว · หัวใจทำงานสม่ำเสมอ</p>
      <div class="pm-console">
        <div class="pm-readout r1"><span>ชีพจร</span><b class="pm-big pm-num" id="pmActHr">122</b><small>ครั้ง/นาที</small></div>
        <div class="pm-readout r2"><span>ปริมาณเลือด</span><b class="pm-mid pm-num" id="pmActCo">13.7</b><small>ลิตร/นาที</small></div>
        <div class="pm-readout r3"><span>โซนกิจกรรม</span><b class="pm-mid pm-num" id="pmZone">3</b><small>จาก 5</small></div>
        <p class="pm-a0">พัก</p><p class="pm-a1">วิ่งเต็มแรง</p>
        <div class="pm-rail"><div class="pm-knob" id="pmKnob"></div></div>
      </div>`),
    s(4, "การไหลเวียน", `
      <div class="pm-title"><h2 data-words>หัวใจสี่ห้อง<br>ทำงานเรียงจังหวะ</h2></div>
      <p class="pm-sub" data-animate>เลือดดำผ่านห้องขวาไปปอดก่อน แล้วกลับมาห้องซ้ายเพื่อส่งไปทั้งร่างกาย</p>
      <div class="pm-ch a" data-animate><b>ห้องบนขวา <small>RA</small></b>รับเลือดดำที่ไหลกลับจากร่างกาย</div>
      <div class="pm-ch b" data-animate><b>ห้องล่างขวา <small>RV</small></b>สูบเลือดไปแลกออกซิเจนที่ปอด</div>
      <div class="pm-ch c" data-animate><b>ห้องบนซ้าย <small>LA</small></b>รับเลือดที่เติมออกซิเจนแล้ว</div>
      <div class="pm-ch d" data-animate><b>ห้องล่างซ้าย <small>LV</small></b>ส่งเลือดไปเลี้ยงเนื้อเยื่อทั้งตัว</div>`),
    s(5, "รอบวัน", `
      <div class="pm-title"><h2 data-words>หนึ่งวัน<br>ย่อเป็นเกลียวเดียว</h2></div>
      <p class="pm-sub" data-animate>ตั้งแต่เที่ยงคืนถึงเที่ยงคืน ข้อมูลถูกบันทึกต่อเนื่องจนเห็นจังหวะชีวิตครบรอบ</p>
      <div class="pm-day" data-animate><b class="pm-big pm-num">24</b><span>ชั่วโมงต่อเนื่อง</span></div>
      <div class="pm-hours" data-animate>
        <span><i></i>00–06 หลับ</span><span><i></i>06–12 ฟื้น</span>
        <span><i></i>12–18 เคลื่อนไหว</span><span><i></i>18–24 พัก</span>
      </div>`),
    s(6, "จัดลำดับ", `
      <div class="pm-title"><h2 data-words>จัดคิวก่อน<br>คนที่เสี่ยงที่สุด</h2></div>
      <p class="pm-sub" data-animate>แต่ละแถบเก็บเหตุผลที่ใช้จัดลำดับ โดยไม่ซ่อนสัญญาณผิดปกติ</p>
      <div class="pm-list" id="pmList">
        <button class="pm-strip"><span>02 · เต้นเร็ว</span><small>RED</small></button>
        <button class="pm-strip"><span>04 · ออกซิเจนต่ำ</span><small>RED</small></button>
        <button class="pm-strip"><span>07 · ความดันตก</span><small>AMBER</small></button>
        <button class="pm-strip"><span>09 · ไข้สูง</span><small>AMBER</small></button>
        <button class="pm-strip"><span>11 · ติดตามปกติ</span><small>GREEN</small></button>
      </div>
      <p class="pm-case" id="pmCase"></p>
      <p class="pm-why" id="pmWhy"></p>
      <p class="pm-next" id="pmNext"></p>`),
    s(7, "ฟื้นตัว", `
      <div class="pm-title"><h2 data-words>ฟื้นตัวไม่ใช่<br>เส้นตรงเสมอ</h2></div>
      <p class="pm-sub" data-animate>สามจุดบนเส้นทาง 12 สัปดาห์ช่วยให้ทีมเห็นว่าก้าวต่อไปควรเบาหรือหนักขึ้น</p>
      <div class="pm-week" data-animate><b class="pm-big pm-num">12</b><span>สัปดาห์ · 3 เป้าหมาย</span></div>
      <div class="pm-check c1" data-animate><b>สัปดาห์ 2</b>เริ่มเดิน 5 นาที</div>
      <div class="pm-check c2" data-animate><b>สัปดาห์ 6</b>เดินต่อเนื่อง 20 นาที</div>
      <div class="pm-check c3" data-animate><b>สัปดาห์ 12</b>กลับไปทำงานได้</div>`),
    s(8, "สรุป", `
      <div class="pm-close">
        <span class="pm-k" data-animate>แนวทางการดูแล</span>
        <h1 data-words>เมื่อคลื่นสงบลง<br>ทุกการตัดสินใจจึงทันเวลา</h1>
      </div>`),
  ].join(""),
  script: tightJs(liveJs + String.raw`
{
  const S = '[data-style="pulsemonitor"]';
  const C = {bg:'#04110f',deep:'#0a211d',mint:'#37f0a6',amber:'#ffd166',rose:'#ff6b7a',pale:'#d8fff0',mu:'#a6c8bd'};
  const BASE = 610;
  const act = {k:0.45};
  const triage = {i:0};
  const heartLoops = [
    [[-102,-72],[-58,4],[-101,92],[-78,152],[-55,58],[-72,-42],[-92,-150]],
    [[94,-78],[55,4],[104,88],[80,144],[62,54],[92,-55],[105,-140]]
  ];
  const triageTrace = [
    {amp:42,freq:5.2,phase:.2,col:C.rose,label:'RED'},
    {amp:36,freq:3.8,phase:1.1,col:C.rose,label:'RED'},
    {amp:46,freq:4.5,phase:2.2,col:C.amber,label:'AMBER'},
    {amp:30,freq:2.6,phase:.7,col:C.amber,label:'AMBER'},
    {amp:32,freq:3.1,phase:1.8,col:C.mint,label:'GREEN'}
  ];
  const triageData = [
    ['ชีพจร 142 ครั้ง/นาที','ความดัน 86/54 หลังให้สารน้ำ','ตรวจซ้ำใน 10 นาที'],
    ['ออกซิเจน 91%','หายใจเร็วและยังต่ำกว่าเป้าหมาย','เปิดทางหายใจทันที'],
    ['ความดัน 82/50','ลดลงจากค่าตั้งต้นและเวียนหัว','ยืนยันซ้ำและแจ้งแพทย์'],
    ['ไข้ 39.4 องศา','หายใจเร็วร่วมกับการติดเชื้อ','ตรวจเพิ่มภายใน 30 นาที'],
    ['อยู่ในเกณฑ์เฝ้าระวัง','ไม่พบสัญญาณเตือน','วัดซ้ำตามรอบเดิม']
  ];
  const X = w => w/1280, Y = h => h/720;
  const mixHex = (a,b,k) => {
    const pa=a.match(/\w\w/g).map(v=>parseInt(v,16)), pb=b.match(/\w\w/g).map(v=>parseInt(v,16));
    return 'rgb(' + pa.map((v,i)=>Math.round(live.mix(v,pb[i],k))).join(',') + ')';
  };
  function field(c,w,h,t,accent){
    const g = c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'#061612'); g.addColorStop(.52,C.bg); g.addColorStop(1,'#07221d');
    c.fillStyle=g; c.fillRect(0,0,w,h);
    const hg = c.createRadialGradient(w*.66,h*.27,0,w*.66,h*.27,w*.66);
    hg.addColorStop(0,accent); hg.addColorStop(.16,'rgba(55,240,166,.10)'); hg.addColorStop(1,'rgba(4,17,15,0)');
    c.globalAlpha=.12; c.fillStyle=hg; c.fillRect(0,0,w,h); c.globalAlpha=1;
    const x = X(w), y = Y(h);
    c.strokeStyle='rgba(55,240,166,.06)'; c.lineWidth=Math.max(.5,x*.8);
    for(let gx=-20*x;gx<w+40*x;gx+=44*x){c.beginPath();c.moveTo(gx,52*y);c.lineTo(gx,636*y);c.stroke()}
    for(let gy=78*y;gy<650*y;gy+=44*y){c.beginPath();c.moveTo(24*x,gy);c.lineTo(w-24*x,gy);c.stroke()}
    // Measurement scales and grid crosshairs are the only small marks in the field.
    c.strokeStyle='rgba(216,255,240,.17)'; c.lineWidth=Math.max(.6,x);
    for(let i=0;i<24;i++){const px=34*x+i*52*x,l=i%4===0?12:7;c.beginPath();c.moveTo(px,624*y);c.lineTo(px,(624+l)*y);c.stroke()}
    for(let i=0;i<16;i++){const py=114*y+i*32*y,l=i%4===0?11:6;c.beginPath();c.moveTo(28*x,py);c.lineTo((28+l)*x,py);c.stroke()}
    for(let ix=0;ix<7;ix++)for(let iy=0;iy<4;iy++){
      const gx=(112+ix*168)*x, gy=(164+iy*102)*y;
      c.strokeStyle=(ix+iy)%3===0?'rgba(255,209,102,.19)':'rgba(216,255,240,.15)';
      c.beginPath();c.moveTo(gx-4*x,gy);c.lineTo(gx+4*x,gy);c.moveTo(gx,gy-4*y);c.lineTo(gx,gy+4*y);c.stroke();
    }
    c.strokeStyle='rgba(216,255,240,.13)'; c.lineWidth=Math.max(.6,x);
    c.beginPath(); c.moveTo(28*x,76*y); c.lineTo(1252*x,76*y); c.stroke();
    c.beginPath(); c.moveTo(28*x,642*y); c.lineTo(1252*x,642*y); c.stroke();
  }
  function glowLine(c,path,color,width,alpha){
    c.save(); c.globalCompositeOperation='lighter'; c.lineCap='round'; c.lineJoin='round';
    c.strokeStyle=color; c.globalAlpha=alpha*.14; c.lineWidth=width*5; c.stroke(path);
    c.globalAlpha=alpha*.34; c.lineWidth=width*2.4; c.stroke(path);
    c.globalAlpha=alpha; c.lineWidth=width; c.stroke(path);
    c.restore();
  }
  function ecg(ph){
    ph=ph-Math.floor(ph); let v=0;
    if(ph<.08) v=-.12*Math.sin(ph/.08*Math.PI);
    else if(ph<.16) v=0;
    else if(ph<.225) v=.16*Math.sin((ph-.16)/.065*Math.PI);
    else if(ph<.285) v=-1*Math.sin((ph-.225)/.06*Math.PI);
    else if(ph<.345) v=.38*Math.sin((ph-.285)/.06*Math.PI);
    else if(ph<.54) v=0;
    else if(ph<.72) v=.22*Math.sin((ph-.54)/.18*Math.PI);
    return v;
  }
  function sharedTrace(c,w,h,t,n,amp,accent,speed){
    const x=X(w), y=Y(h), base=BASE*y;
    c.save(); c.lineCap='round'; c.lineJoin='round';
    c.beginPath();
    for(let px=0;px<=w;px+=3*x){
      const u=px/w, v=ecg(u*n+(speed||0.18)*t)*amp*Math.min(x,y);
      if(px===0)c.moveTo(px,base-v);else c.lineTo(px,base-v);
    }
    c.strokeStyle='rgba(216,255,240,.18)'; c.lineWidth=Math.max(.7,1.4*x); c.stroke();
    c.strokeStyle=accent; c.globalAlpha=.28; c.lineWidth=Math.max(2,6*x); c.stroke(); c.globalAlpha=1;
    const hx=((t*.14+0.04)%1.15)*w, tail=180*x;
    c.beginPath();
    for(let px=Math.max(0,hx-tail);px<=Math.min(w,hx);px+=3*x){
      const u=px/w, v=ecg(u*n+(speed||0.18)*t)*amp*Math.min(x,y);
      if(px===Math.max(0,hx-tail))c.moveTo(px,base-v);else c.lineTo(px,base-v);
    }
    c.globalCompositeOperation='lighter'; c.strokeStyle=accent; c.globalAlpha=.18; c.lineWidth=9*x; c.stroke();
    c.globalAlpha=.92; c.lineWidth=2.2*x; c.stroke(); c.globalCompositeOperation='source-over';
    for(let i=0;i<14;i++){
      const u=(hx-tail*w*.72*((i+.5)/14))/w, v=ecg(u*n+(speed||0.18)*t)*amp*Math.min(x,y);
      if(u<0||u>1)continue; c.globalAlpha=.18+(i/14)*.68; c.fillStyle=C.pale; c.beginPath(); c.arc(u*w,base-v,Math.max(.8,1.6*x),0,6.283); c.fill();
    }
    c.globalAlpha=1; c.restore();
  }
  function scanner(c,w,h,t,ymin,ymax){
    const x=X(w), y=Y(h), sx=((t*.115)%1.1)*w;
    const g=c.createLinearGradient(sx-46*x,0,sx+6*x,0);
    g.addColorStop(0,'rgba(55,240,166,0)'); g.addColorStop(.86,'rgba(55,240,166,.075)'); g.addColorStop(1,'rgba(216,255,240,.22)');
    c.fillStyle=g; c.fillRect(sx-46*x,ymin*y,52*x,(ymax-ymin)*y);
    c.fillStyle=C.pale; c.beginPath(); c.arc(sx,ymin*y+4*y,2.1*x,0,6.283); c.fill();
  }
  function frame(c,w,h,t,accent){
    const x=X(w), y=Y(h);
    c.save(); c.strokeStyle='rgba(55,240,166,.28)'; c.lineWidth=Math.max(.7,x*1.2);
    const L=32*x, a=34*x, b=74*y, r=w-34*x, bot=634*y;
    c.beginPath(); c.moveTo(a,b+L); c.lineTo(a,b); c.lineTo(a+L,b); c.stroke();
    c.beginPath(); c.moveTo(r-L,b); c.lineTo(r,b); c.lineTo(r,b+L); c.stroke();
    c.beginPath(); c.moveTo(a,bot-L); c.lineTo(a,bot); c.lineTo(a+L,bot); c.stroke();
    c.beginPath(); c.moveTo(r-L,bot); c.lineTo(r,bot); c.lineTo(r,bot-L); c.stroke();
    for(let i=0;i<24;i++){
      const px=(70+i*48)*x, major=i%4===0;
      c.strokeStyle=major?'rgba(216,255,240,.28)':'rgba(55,240,166,.16)';
      c.beginPath(); c.moveTo(px,74*y); c.lineTo(px,(74+(major?12:7))*y); c.stroke();
      c.beginPath(); c.moveTo(px,634*y); c.lineTo(px,(634-(major?12:7))*y); c.stroke();
    }
    for(let i=0;i<18;i++){
      const py=(96+i*30)*y, major=i%3===0;
      c.strokeStyle=major?accent:'rgba(216,255,240,.16)';
      c.beginPath(); c.moveTo(34*x,py); c.lineTo((34+(major?11:6))*x,py); c.stroke();
      c.beginPath(); c.moveTo(1246*x,py); c.lineTo((1246-(major?11:6))*x,py); c.stroke();
    }
    c.restore();
  }
  function coverBeat(c,w,h,t){
    const x=X(w), y=Y(h), base=BASE*y, s=Math.min(x,y), up=440*s, down=80*s;
    const waveY=(u,u0,len,gain)=>{
      if(u<u0||u>u0+len)return base;
      const v=ecg((u-u0)/len)*gain;
      return base+(v<0?v*up:v*down);
    };
    // Layered echoes sit behind the bright primary beat and make the monitor field feel deep.
    const echoes=[[.18,.34,.44,C.mint,.19,1.5],[.34,.31,.65,C.amber,.23,1.8],[.44,.26,.78,C.mint,.28,2.1]];
    c.save(); c.lineCap='round'; c.lineJoin='round';
    echoes.forEach(([u0,len,gain,col,alpha,lw])=>{
      c.beginPath();
      for(let px=0;px<=w;px+=4*x){const py=waveY(px/w,u0,len,gain); px===0?c.moveTo(px,py):c.lineTo(px,py)}
      c.strokeStyle=col; c.globalAlpha=alpha; c.lineWidth=lw*x; c.stroke();
    });
    c.restore();
    const main=(u)=>waveY(u,.54,.30,1);
    const P=new Path2D();
    for(let px=0;px<=w;px+=3*x){const py=main(px/w); px===0?P.moveTo(px,py):P.lineTo(px,py)}
    glowLine(c,P,C.mint,3.2*x,.98);
    // A bright travelling head with a fading tail; every segment is part of the waveform, not stray dust.
    const headX=(((t*.10)+.08)%1.16)*w, tailW=300*x;
    for(let i=0;i<18;i++){
      const xb=Math.max(0,headX-tailW*(i+1)/18), xe=Math.max(0,headX-tailW*i/18);
      if(xb>=xe)continue;
      const seg=new Path2D();
      for(let px=xb;px<=xe+2*x;px+=3*x){const py=main(px/w); px===xb?seg.moveTo(px,py):seg.lineTo(px,py)}
      c.strokeStyle=C.pale; c.globalAlpha=.82*Math.pow(1-i/18,1.7); c.lineWidth=3*x; c.stroke(seg);
      c.strokeStyle=C.mint; c.globalAlpha=.30*Math.pow(1-i/18,1.6); c.lineWidth=13*x; c.stroke(seg);
      c.globalAlpha=1;
    }
    if(headX<=w){c.fillStyle=C.pale;c.beginPath();c.arc(headX,main(headX/w),6*x,0,6.284);c.fill();c.fillStyle=C.mint;c.globalAlpha=.2;c.beginPath();c.arc(headX,main(headX/w),19*x,0,6.284);c.fill();c.globalAlpha=1}
    // Six calibration rings mark the electrical phases of the beat.
    [[.585,.5],[.605,.75],[.616,1],[.628,.25],[.654,.45],[.705,.73]].forEach(([u,k])=>{
      const px=u*w, py=main(u); c.strokeStyle=C.amber; c.globalAlpha=.48; c.lineWidth=1*x; c.beginPath(); c.arc(px,py,5*x,0,6.284); c.stroke(); c.globalAlpha=1;
    });
  }
  function slide2(c,w,h,t){
    field(c,w,h,t,C.mint);
    const x=X(w), y=Y(h), rows=[302,390,478,566], x0=300*x, x1=868*x;
    const cols=[C.mint,'#79e6ff',C.amber,C.rose];
    rows.forEach((row,i)=>{
      const ry=row*y; c.strokeStyle='rgba(216,255,240,.14)'; c.lineWidth=Math.max(.5,x);
      c.beginPath(); c.moveTo(x0,ry); c.lineTo(x1,ry); c.stroke();
      const P=new Path2D();
      for(let px=x0;px<=x1;px+=3*x){
        const u=(px-x0)/(x1-x0); let v=0;
        if(i===0) v=ecg(u*4.1+t*.17)*23;
        else if(i===1) v=(Math.sin(u*29+t*2.1)*.8+Math.sin(u*58+t*2.1-1.1)*.18)*20;
        else if(i===2) v=Math.sin(u*12+t*.7)*27;
        else v=(Math.sin(u*22+t*1.4)*.75+gotPulse(u*4.1+t*.17))*24;
        if(px===x0)P.moveTo(px,ry-v*y);else P.lineTo(px,ry-v*y);
      }
      glowLine(c,P,cols[i],1.9*x,.92);
      for(let k=0;k<=5;k++){
        const px=x0+k*(x1-x0)/5;
        c.strokeStyle=k===0||k===5?'rgba(216,255,240,.35)':'rgba(216,255,240,.18)';
        c.lineWidth=Math.max(.6,x); c.beginPath(); c.moveTo(px,ry-34*y); c.lineTo(px,ry-24*y); c.stroke();
      }
      c.fillStyle=cols[i]; c.beginPath(); c.arc(x1+10*x,ry,4*x,0,6.283); c.fill();
      c.strokeStyle='rgba(216,255,240,.16)'; c.beginPath(); c.moveTo(x0,ry-45*y); c.lineTo(x0,ry+45*y); c.stroke();
    });
    scanner(c,w,h,t,258,594);
    sharedTrace(c,w,h,t,5,40,C.mint,.2);
  }
  function gotPulse(u){
    const p=u-Math.floor(u);
    if(p<.1) return -.08*Math.sin(p/.1*Math.PI);
    if(p>.22&&p<.34) return .28*Math.sin((p-.22)/.12*Math.PI);
    return 0;
  }
  function coreHeart(c,cx,cy,sc){
    c.save(); c.translate(cx,cy); c.rotate(-.18); c.scale(sc,sc);
    c.beginPath(); c.moveTo(-25,-58);
    c.bezierCurveTo(-72,-92,-132,-60,-134,-5);
    c.bezierCurveTo(-136,48,-78,92,0,132);
    c.bezierCurveTo(78,92,136,48,134,-5);
    c.bezierCurveTo(132,-60,72,-92,25,-58);
    c.bezierCurveTo(10,-44,-10,-44,-25,-58); c.closePath();
    c.fillStyle='rgba(4,17,15,.88)'; c.fill();
    c.strokeStyle=C.pale; c.lineWidth=9; c.stroke();
    c.globalAlpha=.38; c.strokeStyle=C.mint; c.lineWidth=16; c.stroke(); c.globalAlpha=1;
    c.restore();
  }
  function slide3(c,w,h,t){
    const k=act.k, acc=mixHex(C.mint,C.rose,Math.max(0,(k-.25)/.75));
    field(c,w,h,t,acc);
    const x=X(w), y=Y(h), u=Math.min(x,y);
    // Huge pulsing circulatory loop on the left; the activity waveform crosses the full width.
    const cx=320*x, cy=352*y, R=255*u, pulse=.5+.5*Math.sin(t*(1.2+k*3.4));
    c.save();
    for(let i=0;i<3;i++){
      c.strokeStyle=i===1?'rgba(216,255,240,.24)':'rgba(55,240,166,.17)';
      c.lineWidth=Math.max(.7,(i===1?1.8:1.1)*u);
      c.beginPath(); c.arc(cx,cy,R*(.72+i*.17+pulse*.012),0,6.283); c.stroke();
    }
    const zone=Math.min(4,Math.floor(k*5));
    const zcols=[C.mint,'#72f6bd',C.amber,'#ff9d61',C.rose];
    for(let i=0;i<5;i++){
      const a0=-Math.PI/2+i*2*Math.PI/5+.04, a1=a0+2*Math.PI/5-.08;
      c.strokeStyle=zcols[i]; c.globalAlpha=i===zone?1:.24; c.lineWidth=(i===zone?24:12)*u;
      c.beginPath(); c.arc(cx,cy,R,a0,a1); c.stroke();
    }
    c.globalAlpha=1;
    for(let i=0;i<40;i++){
      const a=i*Math.PI/20, major=i%5===0, rr=R*(1.04+pulse*.018);
      c.strokeStyle=major?'rgba(216,255,240,.52)':'rgba(216,255,240,.22)';
      c.lineWidth=Math.max(.7,(major?2:1)*u);
      c.beginPath(); c.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr); c.lineTo(cx+Math.cos(a)*(rr+(major?17:9)*u),cy+Math.sin(a)*(rr+(major?17:9)*u)); c.stroke();
    }
    // Inner heart beats faster and brighter as activity rises.
    const hs=(.72+.12*pulse+.1*k);
    coreHeart(c,cx,cy,hs*u);
    for(let i=0;i<3;i++){
      const rr=(160+i*44+pulse*20)*u;
      c.strokeStyle=i===0?acc:'rgba(216,255,240,.18)'; c.globalAlpha=i===0?.7:.32; c.lineWidth=(i===0?3:1.4)*u;
      c.beginPath(); c.arc(cx,cy,rr,Math.PI*1.08,Math.PI*1.92); c.stroke();
    }
    c.restore(); c.globalAlpha=1;
    // The activity trace stays in the open left field and ends before the readouts, so no frame is needed.
    const span=684*x, cycles=2.3+k*5.6, speed=.42+k*2.75, amp=(52+48*k)*u, base=500*y;
    const band=(yy,aa,col,lw,al)=>{
      const P=new Path2D();
      for(let px=0;px<=span;px+=3*x){
        const uu=px/span, v=Math.sin(uu*cycles*2*Math.PI+t*speed)*aa + .32*Math.sin(uu*cycles*4*Math.PI-t*speed*.7)*aa;
        const py=yy-v; px===0?P.moveTo(px,py):P.lineTo(px,py);
      }
      c.strokeStyle=col; c.globalAlpha=al*.18; c.lineWidth=lw*4.5; c.stroke(P);
      c.globalAlpha=al; c.lineWidth=lw; c.stroke(P); c.globalAlpha=1;
    };
    band(base+34*y,amp*.65,acc,1.4*x,.26);
    band(base-28*y,amp*.38,C.mint,1.2*x,.22);
    band(base,amp,acc,2.8*x,.96);
    // Bright cursor moves faster with activity and carries a short fading tail.
    const hx=((t*(.075+k*.20)+.1)%1)*span, tail=210*x;
    for(let i=0;i<14;i++){
      const ax=Math.max(0,hx-tail*(i+1)/14), bx=Math.max(0,hx-tail*i/14);
      if(ax>=bx)continue;
      c.beginPath();
      for(let px=ax;px<=bx+2*x;px+=3*x){
        const uu=px/span, v=Math.sin(uu*cycles*2*Math.PI+t*speed)*amp + .32*Math.sin(uu*cycles*4*Math.PI-t*speed*.7)*amp;
        const py=base-v; px===ax?c.moveTo(px,py):c.lineTo(px,py);
      }
      c.strokeStyle=C.pale; c.globalAlpha=.85*Math.pow(1-i/14,1.6); c.lineWidth=3*x; c.stroke();
      c.strokeStyle=acc; c.globalAlpha=.28*Math.pow(1-i/14,1.5); c.lineWidth=12*x; c.stroke();
    }
    c.globalAlpha=1;
    if(hx<=span){
      const uu=hx/span, v=Math.sin(uu*cycles*2*Math.PI+t*speed)*amp + .32*Math.sin(uu*cycles*4*Math.PI-t*speed*.7)*amp;
      c.fillStyle=C.pale; c.beginPath(); c.arc(hx,base-v,5.5*x,0,6.284); c.fill();
    }
    scanner(c,w,h,t,390,596);
    sharedTrace(c,w,h,t,1.5+k*5,42+k*54,acc,.18+k*1.15);
    // No panel frame here: the trace ends at x=684 and the readouts float in the calm right field.
  }
  function distanceAngle(a,b){let d=Math.abs(a-b)%6.283;return Math.min(d,6.283-d)}
  function chamferRect(c,x,y,w,h,cut){
    c.beginPath(); c.moveTo(x+cut,y); c.lineTo(x+w-cut,y); c.lineTo(x+w,y+cut);
    c.lineTo(x+w,y+h); c.lineTo(x,y+h); c.lineTo(x,y+cut); c.closePath();
  }
  function heartPoint(lx,ly,cx,cy,sc){
    const a=-.18, ca=Math.cos(a), sa=Math.sin(a);
    return [cx+(lx*ca-ly*sa)*sc,cy+(lx*sa+ly*ca)*sc];
  }
  function heartPath(c,sc){
    c.save(); c.scale(sc,sc);
    c.beginPath(); c.moveTo(-70,-168);
    c.bezierCurveTo(-155,-160,-210,-86,-192,20);
    c.bezierCurveTo(-178,108,-124,180,-52,218);
    c.bezierCurveTo(26,196,112,154,158,82);
    c.bezierCurveTo(206,-4,176,-125,92,-164);
    c.bezierCurveTo(38,-184,-20,-178,-70,-168); c.closePath();
    c.restore();
  }
  function slide4(c,w,h,t){
    field(c,w,h,t,C.rose);
    const x=X(w), y=Y(h), cx=410*x, cy=362*y, sc=1.13*Math.min(x,y*1.02);
    c.save(); c.strokeStyle='rgba(55,240,166,.14)'; c.lineWidth=Math.max(.6,x);
    chamferRect(c,112*x,92*y,642*x,512*y,22*x); c.stroke();
    for(let i=0;i<14;i++){
      const px=(126+i*44)*x; c.strokeStyle='rgba(216,255,240,.13)';
      c.beginPath(); c.moveTo(px,584*y); c.lineTo(px,594*y); c.stroke();
    }
    for(let i=0;i<9;i++){
      const py=(116+i*54)*y; c.strokeStyle='rgba(55,240,166,.12)';
      c.beginPath(); c.moveTo(122*x,py); c.lineTo(132*x,py); c.stroke();
    }
    c.restore();
    c.save(); c.translate(cx,cy); c.rotate(-.18); c.scale(sc,sc);
    const hg=c.createRadialGradient(-45,-40,0,0,0,300);
    hg.addColorStop(0,'rgba(255,107,122,.16)'); hg.addColorStop(1,'rgba(4,17,15,0)');
    c.fillStyle=hg; c.beginPath(); c.arc(0,0,310,0,6.283); c.fill();
    c.strokeStyle='#24151c'; c.lineWidth=8; c.lineCap='round'; c.lineJoin='round';
    c.beginPath(); c.moveTo(14,-150); c.bezierCurveTo(48,-228,112,-240,121,-177); c.bezierCurveTo(127,-141,107,-119,84,-124); c.stroke();
    c.beginPath(); c.moveTo(-22,-144); c.bezierCurveTo(-73,-222,-137,-224,-150,-170); c.stroke();
    c.beginPath(); c.moveTo(-128,-134); c.bezierCurveTo(-148,-198,-122,-232,-93,-221); c.stroke();
    c.beginPath(); c.moveTo(135,-76); c.bezierCurveTo(184,-104,200,-94,223,-119); c.stroke();
    c.beginPath(); c.moveTo(132,2); c.bezierCurveTo(176,17,196,11,222,29); c.stroke();
    c.strokeStyle='#b94e60'; c.lineWidth=15; c.beginPath(); c.moveTo(14,-150); c.bezierCurveTo(48,-228,112,-240,121,-177); c.bezierCurveTo(127,-141,107,-119,84,-124); c.stroke();
    c.strokeStyle='#2d9ea4'; c.lineWidth=14; c.beginPath(); c.moveTo(-22,-144); c.bezierCurveTo(-73,-222,-137,-224,-150,-170); c.stroke();
    c.strokeStyle='#4bb3ac'; c.lineWidth=15; c.beginPath(); c.moveTo(-128,-134); c.bezierCurveTo(-148,-198,-122,-232,-93,-221); c.stroke();
    c.strokeStyle='#bd5370'; c.lineWidth=10;
    c.beginPath(); c.moveTo(135,-76); c.bezierCurveTo(184,-104,200,-94,223,-119); c.stroke();
    c.beginPath(); c.moveTo(132,2); c.bezierCurveTo(176,17,196,11,222,29); c.stroke();

    heartPath(c,1); const body=c.createLinearGradient(-190,-170,180,210);
    body.addColorStop(0,'#5a2130'); body.addColorStop(.55,'#361520'); body.addColorStop(1,'#6d2638');
    c.fillStyle=body; c.fill(); c.strokeStyle='#d77b86'; c.lineWidth=4.5; c.stroke();
    heartPath(c,.91); c.fillStyle='#24141b'; c.fill(); c.strokeStyle='rgba(255,180,185,.3)'; c.lineWidth=2.4; c.stroke();

    function chamber(path,fill,hi){
      c.save(); c.fillStyle=fill; c.fill(path); c.strokeStyle='rgba(216,255,240,.55)'; c.lineWidth=2.2; c.stroke(path);
      c.globalAlpha=.22; c.fillStyle=hi; c.fill(path); c.restore();
    }
    const ra=new Path2D(); ra.moveTo(-114,-112); ra.bezierCurveTo(-62,-132,-16,-96,-28,-38); ra.bezierCurveTo(-46,5,-106,14,-142,-26); ra.bezierCurveTo(-164,-56,-151,-97,-114,-112); ra.closePath();
    const rv=new Path2D(); rv.moveTo(-155,15); rv.bezierCurveTo(-108,12,-65,31,-47,76); rv.bezierCurveTo(-28,122,-48,163,-67,184); rv.bezierCurveTo(-113,166,-153,108,-161,58); rv.closePath();
    const la=new Path2D(); la.moveTo(5,-122); la.bezierCurveTo(56,-146,116,-128,142,-88); la.bezierCurveTo(157,-61,150,-21,121,-14); la.bezierCurveTo(86,-8,47,-24,31,-54); la.bezierCurveTo(17,-80,12,-101,5,-122); la.closePath();
    const lv=new Path2D(); lv.moveTo(34,-4); lv.bezierCurveTo(85,-20,132,9,154,58); lv.bezierCurveTo(169,101,147,157,105,183); lv.bezierCurveTo(74,171,49,130,39,82); lv.bezierCurveTo(32,50,28,19,34,-4); lv.closePath();
    chamber(ra,'#125467','#8ce9ef'); chamber(rv,'#176b72','#7ce7da'); chamber(la,'#7f2743','#ffb1bf'); chamber(lv,'#a32e4c','#ffb5bb');

    c.fillStyle='#814252'; c.beginPath();
    c.moveTo(1,-128); c.bezierCurveTo(-5,-65,2,-5,21,31); c.bezierCurveTo(29,66,34,112,44,163); c.bezierCurveTo(55,118,51,62,43,20); c.bezierCurveTo(29,-22,17,-80,20,-126); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,196,201,.35)'; c.lineWidth=2; c.stroke();

    const valves=[[-52,5,.42,33,16],[51,4,-.34,31,15],[-12,-91,.18,25,13],[28,-108,-.15,22,12]];
    for(const [vx,vy,rot,rx,ry] of valves){
      c.save(); c.translate(vx,vy); c.rotate(rot); c.strokeStyle='rgba(216,255,240,.85)'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,rx,ry,0,0,6.283); c.stroke(); c.restore();
    }
    for(const [vx,vy,rot] of [[-52,5,.42],[51,4,-.34]]){
      c.save(); c.translate(vx,vy); c.rotate(rot); c.strokeStyle='#ffd8dc'; c.lineWidth=2; c.beginPath(); c.moveTo(-24,0); c.lineTo(0,12); c.lineTo(24,0); c.stroke(); c.restore();
    }
    // small wet highlights inside each chamber
    for(const [gx,gy,gr] of [[-102,-66,25],[-100,92,22],[89,-70,25],[101,88,24]]){
      const rg=c.createRadialGradient(gx-7,gy-8,0,gx,gy,gr); rg.addColorStop(0,'rgba(255,255,255,.34)'); rg.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=rg; c.beginPath(); c.arc(gx,gy,gr,0,6.283); c.fill();
    }
    // coronary branches on the outside
    c.strokeStyle='rgba(255,195,184,.7)'; c.lineWidth=3;
    for(const [ax,ay,bx,by,cxx,cyy] of [[-160,-25,-178,66,-194,20],[-142,85,-105,170,-157,131],[152,54,180,120,177,78],[122,146,80,188,117,177]]){
      c.beginPath(); c.moveTo(ax,ay); c.quadraticCurveTo(cxx,cyy,bx,by); c.stroke();
      c.beginPath(); c.arc(bx,by,4,0,6.283); c.stroke();
    }
    // blood paths through the chambers and out to vessels
    for(let li=0;li<heartLoops.length;li++){
      const pts=heartLoops[li], col=li===0?'#4be2e2':C.rose;
      c.strokeStyle=col; c.globalAlpha=.34; c.lineWidth=2; c.setLineDash([5,8]); c.beginPath();
      pts.forEach((p,i)=>{const q=heartPoint(p[0],p[1],0,0,1); if(i===0)c.moveTo(q[0],q[1]);else c.lineTo(q[0],q[1])});
      c.stroke(); c.setLineDash([]);
      for(let j=0;j<6;j++){
        const u=((t*.11+j/6+li*.17)%1)*pts.length, ix=Math.min(pts.length-2,Math.floor(u)), f=u-ix;
        const a=heartPoint(pts[ix][0],pts[ix][1],0,0,1), b=heartPoint(pts[ix+1][0],pts[ix+1][1],0,0,1);
        const px=live.mix(a[0],b[0],f), py=live.mix(a[1],b[1],f);
        c.globalAlpha=.85; c.fillStyle=col; c.beginPath(); c.arc(px,py,3.2,0,6.283); c.fill();
      }
    }
    c.globalAlpha=1;
    c.restore();

    const labels=[[-102,-66,342],[-101,92,410],[89,-70,478],[101,88,546]];
    labels.forEach((l,i)=>{
      const a=heartPoint(l[0],l[1],cx,cy,sc), ex=680*x, ey=l[2]*y;
      c.strokeStyle=i<2?'rgba(75,226,226,.45)':'rgba(255,107,122,.52)'; c.lineWidth=Math.max(.7,x);
      c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(ex,a[1]); c.lineTo(748*x,ey); c.stroke();
      c.fillStyle=i<2?'#4be2e2':C.rose; c.beginPath(); c.arc(a[0],a[1],3.2*x,0,6.283); c.fill();
    });
    scanner(c,w,h,t,270,592);
    sharedTrace(c,w,h,t,4,34,C.mint,.18);
  }
  function slide5(c,w,h,t){
    field(c,w,h,t,C.amber);
    const x=X(w), y=Y(h), u=Math.min(x,y), cx=844*x, cy=338*y, R=236*u, turns=3.25, inner=34*u;
    c.save();
    for(let i=0;i<3;i++){
      c.strokeStyle=i===1?'rgba(255,209,102,.16)':'rgba(55,240,166,.12)'; c.lineWidth=Math.max(.5,x);
      c.beginPath(); c.arc(cx,cy,R*(1-i*.24),0,6.283); c.stroke();
    }
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6; c.strokeStyle='rgba(216,255,240,.07)'; c.beginPath(); c.moveTo(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner); c.lineTo(cx+Math.cos(a)*R*1.08,cy+Math.sin(a)*R*1.08); c.stroke();
    }
    const seg=[C.mint,C.amber,C.mint,C.rose];
    for(let s=0;s<4;s++){
      c.beginPath();
      for(let i=0;i<=72;i++){
        const q=(s+i/72)/4, a=-Math.PI/2+q*turns*2*Math.PI, r=R-(R-inner)*q;
        const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r*.94;
        if(i===0)c.moveTo(px,py);else c.lineTo(px,py);
      }
      c.strokeStyle=seg[s]; c.globalAlpha=.18; c.lineWidth=13*u; c.stroke();
      c.globalAlpha=.64; c.lineWidth=3.4*u; c.stroke();
    }
    c.globalAlpha=1;
    for(let hh=0;hh<24;hh++){
      const q=(hh+.5)/24, a=-Math.PI/2+q*turns*2*Math.PI, r=R-(R-inner)*q;
      const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r*.94, tx=-Math.sin(a), ty=Math.cos(a)*.94;
      const len=(hh%3===0?17:10)*u;
      c.strokeStyle=hh%6===0?C.pale:'rgba(216,255,240,.48)'; c.lineWidth=Math.max(.7,(hh%6===0?2:1.2)*u);
      c.beginPath(); c.moveTo(px,py); c.lineTo(px+tx*len,py+ty*len); c.stroke();
      c.fillStyle=hh<6?C.mint:hh<12?C.amber:hh<18?'#85f6c3':C.rose;
      c.beginPath(); c.arc(px,py,hh%3===0?3.5*u:2.2*u,0,6.283); c.fill();
    }
    [2,6,10,13,17,21].forEach((hh,idx)=>{
      const q=(hh+.5)/24, a=-Math.PI/2+q*turns*2*Math.PI, r=R-(R-inner)*q;
      const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r*.94;
      c.strokeStyle=idx%2?C.rose:C.amber; c.lineWidth=2*u; c.beginPath(); c.arc(px,py,(7+2*Math.sin(t*2+idx))*u,0,6.283); c.stroke();
      c.fillStyle=C.pale; c.beginPath(); c.arc(px,py,2.4*u,0,6.283); c.fill();
    });
    const sq=(t*.028)%1;
    for(let j=0;j<10;j++){
      const q=(sq-j*.005+1)%1, a=-Math.PI/2+q*turns*2*Math.PI, r=R-(R-inner)*q;
      const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r*.94;
      c.fillStyle=j===0?C.pale:C.amber; c.globalAlpha=1-j*.085; c.beginPath(); c.arc(px,py,(4.8-j*.35)*u,0,6.283); c.fill();
    }
    c.globalAlpha=1;
    for(let hh=0;hh<24;hh++){
      const q=(hh+1)/24, a=-Math.PI/2+q*turns*2*Math.PI, r=R-(R-inner)*q;
      const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r*.94, tx=-Math.sin(a), ty=Math.cos(a)*.94;
      c.strokeStyle='rgba(216,255,240,.26)'; c.lineWidth=Math.max(.6,u);
      c.beginPath(); c.moveTo(px,py); c.lineTo(px+tx*6*u,py+ty*6*u); c.stroke();
    }
    c.restore(); c.globalAlpha=1;
    sharedTrace(c,w,h,t,4,30,C.mint,.16);
  }
  function slide6(c,w,h,t){
    field(c,w,h,t,C.rose);
    const x=X(w), y=Y(h), sel=triage.i, cols=[C.rose,C.rose,C.amber,C.amber,C.mint];
    for(let i=0;i<5;i++){
      const yy=(115+i*96)*y, a=triageTrace[i], active=i===sel;
      c.strokeStyle='rgba(216,255,240,.10)'; c.lineWidth=Math.max(.5,x);
      c.beginPath(); c.moveTo(306*x,yy); c.lineTo(752*x,yy); c.stroke();
      const P=new Path2D();
      for(let px=306*x;px<=752*x;px+=3*x){
        const uu=(px-306*x)/(446*x), v=ecg(uu*a.freq+a.phase+t*(.22+uu*.5))*a.amp + Math.sin(uu*12+t)*4;
        if(px===306*x)P.moveTo(px,yy-v*Math.min(x,y));else P.lineTo(px,yy-v*Math.min(x,y));
      }
      glowLine(c,P,cols[i],active?2.2*x:1.25*x,active?.96:.36);
      if(active){
        const hx=306*x+(((t*.16)%1.05)*446*x);
        c.fillStyle=C.pale; c.beginPath(); c.arc(hx,yy,3.5*x,0,6.283); c.fill();
        c.strokeStyle='rgba(255,209,102,.25)'; c.lineWidth=1*x;
        for(let j=0;j<8;j++){const px=330*x+j*50*x; c.beginPath(); c.moveTo(px,yy-33*y); c.lineTo(px,yy-24*y); c.stroke()}
      }
    }
    chamferRect(c,792*x,312*y,446*x,278*y,24*x);
    c.fillStyle='rgba(4,17,15,.9)'; c.fill(); c.strokeStyle=cols[sel]; c.lineWidth=1.6*x; c.stroke();
    c.fillStyle='rgba(255,255,255,.06)'; c.beginPath(); c.moveTo(814*x,334*y); c.lineTo(918*x,334*y); c.stroke();
    for(let i=0;i<5;i++){
      const py=(346+i*35)*y;
      c.fillStyle=i===sel?cols[i]:'rgba(216,255,240,.18)';
      c.fillRect(1208*x,py,18*x,5*y);
      c.fillStyle='rgba(216,255,240,.25)'; c.fillRect(1208*x,py+11*y,12*x,2*y);
    }
    c.strokeStyle='rgba(216,255,240,.34)'; c.lineWidth=1.5*x; c.beginPath();
    for(let i=0;i<=44;i++){
      const uu=i/44, px=(822+uu*374)*x, py=(562+Math.sin(uu*18+t*2.1)*12+Math.sin(uu*39-t)*4)*y;
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py);
    }
    c.stroke();
    scanner(c,w,h,t,262,590);
    sharedTrace(c,w,h,t,5,36,C.rose,.18);
  }
  const recovery=[[0,.16],[2,.30],[4,.52],[6,.72],[8,.66],[10,.86],[12,1.0]];
  function catmull(pts,u,lo,hi){
    const f=u*(pts.length-1), i=Math.min(pts.length-2,Math.floor(f)), q=f-i;
    const p0=pts[Math.max(0,i-1)][1],p1=pts[i][1],p2=pts[i+1][1],p3=pts[Math.min(pts.length-1,i+2)][1];
    const v=.5*((2*p1)+(-p0+p2)*q+(2*p0-5*p1+4*p2-p3)*q*q+(-p0+3*p1-3*p2+p3)*q*q*q);
    return lo+(hi-lo)*Math.max(0,Math.min(1,v));
  }
  function slide7(c,w,h,t){
    field(c,w,h,t,C.mint);
    const x=X(w), y=Y(h), x0=500*x, x1=1120*x, y0=160*y, y1=520*y;
    c.save(); c.strokeStyle='rgba(55,240,166,.13)'; c.lineWidth=Math.max(.5,x);
    for(let i=0;i<=12;i++){
      const px=x0+(x1-x0)*i/12; c.strokeStyle=i%2===0?'rgba(216,255,240,.16)':'rgba(55,240,166,.08)';
      c.beginPath(); c.moveTo(px,110*y); c.lineTo(px,558*y); c.stroke();
      if(i%2===0){c.fillStyle='rgba(216,255,240,.35)'; c.beginPath(); c.arc(px,558*y,1.5*x,0,6.283); c.fill()}
    }
    for(let i=0;i<=4;i++){
      const py=y1-(y1-y0)*i/4; c.strokeStyle='rgba(216,255,240,.13)';
      c.beginPath(); c.moveTo(x0,py); c.lineTo(x1+40*x,py); c.stroke();
      c.strokeStyle='rgba(216,255,240,.28)'; c.beginPath(); c.moveTo(x0-8*x,py); c.lineTo(x0,py); c.stroke();
    }
    const P=new Path2D();
    for(let i=0;i<=180;i++){
      const u=i/180, px=x0+(x1-x0)*u, val=catmull(recovery,u,0,1), py=y1-(y1-y0)*val;
      if(i===0)P.moveTo(px,py);else P.lineTo(px,py);
    }
    c.strokeStyle='rgba(55,240,166,.16)'; c.lineWidth=14*x; c.stroke(P);
    glowLine(c,P,C.mint,2.8*x,.92);
    const marks=[[2,642,436,C.amber],[6,810,278,C.mint],[12,1120,160,C.rose]];
    for(const [week,px,py,col] of marks){
      const nx=px*x, ny=py*y;
      c.strokeStyle='rgba(216,255,240,.18)'; c.lineWidth=1*x; c.setLineDash([3*x,7*x]); c.beginPath(); c.moveTo(nx,y0); c.lineTo(nx,y1); c.stroke(); c.setLineDash([]);
      c.fillStyle=col; c.globalAlpha=.2; c.beginPath(); c.arc(nx,ny,14*x,0,6.283); c.fill(); c.globalAlpha=1;
      c.strokeStyle=col; c.lineWidth=2.2*x; c.beginPath(); c.arc(nx,ny,8*x,0,6.283); c.stroke();
      c.fillStyle=C.pale; c.beginPath(); c.arc(nx,ny,3.2*x,0,6.283); c.fill();
    }
    const sweep=(t*.05)%1;
    for(let j=0;j<12;j++){
      const u=(sweep-j*.008+1)%1, px=x0+(x1-x0)*u, py=y1-(y1-y0)*catmull(recovery,u,0,1);
      c.fillStyle=j===0?C.pale:C.mint; c.globalAlpha=1-j*.07; c.beginPath(); c.arc(px,py,(4.2-j*.25)*x,0,6.283); c.fill();
    }
    c.globalAlpha=1;
    for(let i=0;i<14;i++){
      const px=(510+i*44)*x, hh=(8+Math.abs(Math.sin(t*.7+i)))*y;
      c.fillStyle=i%3===0?C.amber:C.mint; c.globalAlpha=.19; c.fillRect(px,556*y-hh,2*x,hh);
    }
    c.globalAlpha=1; c.restore();
    sharedTrace(c,w,h,t,5,32,C.mint,.17);
  }
  function slide8(c,w,h,t){
    field(c,w,h,t,C.mint);
    const x=X(w), y=Y(h), u=Math.min(x,y);
    const drawBand=(base,amp,cycles,phase,col,lw,alpha)=>{
      const P=new Path2D();
      for(let px=0;px<=w;px+=3*x){
        const uu=px/w, py=base+Math.sin(uu*cycles*2*Math.PI+t*phase)*amp;
        px===0?P.moveTo(px,py):P.lineTo(px,py);
      }
      c.strokeStyle=col; c.globalAlpha=alpha*.16; c.lineWidth=lw*4.5; c.stroke(P);
      c.globalAlpha=alpha; c.lineWidth=lw; c.stroke(P); c.globalAlpha=1;
    };
    // A broad calm closing wave spans the full slide width, with two echo bands behind it.
    drawBand(582*y,58*u,3.6, .13,'rgba(216,255,240,.44)',1.6*x,.28);
    drawBand(472*y,76*u,3.6, .13,C.amber,1.6*x,.26);
    drawBand(526*y,108*u,3.6, .13,C.mint,4*x,.96);
    const headX=((t*.055)+.1)%1.15*w, tail=310*x;
    for(let i=0;i<18;i++){
      const ax=Math.max(0,headX-tail*(i+1)/18), bx=Math.max(0,headX-tail*i/18);
      if(ax>=bx)continue;
      c.beginPath();
      for(let px=ax;px<=bx+2*x;px+=3*x){const uu=px/w, py=526*y+Math.sin(uu*3.6*2*Math.PI+t*.13)*108*u;px===ax?c.moveTo(px,py):c.lineTo(px,py)}
      c.strokeStyle=C.pale; c.globalAlpha=.82*Math.pow(1-i/18,1.7); c.lineWidth=3.2*x; c.stroke();
      c.globalAlpha=1;
    }
    if(headX<=w){
      const py=526*y+Math.sin((headX/w)*3.6*2*Math.PI+t*.13)*108*u;
      c.fillStyle=C.pale; c.beginPath(); c.arc(headX,py,5*x,0,6.284); c.fill();
    }
    // Whole-slide quiet measurement lines anchor the calm sine to the same monitor grid.
    c.strokeStyle='rgba(216,255,240,.12)'; c.lineWidth=Math.max(.6,x);
    for(let i=0;i<12;i++){const px=(72+i*104)*x; c.beginPath(); c.moveTo(px,394*y); c.lineTo(px,626*y); c.stroke()}
    sharedTrace(c,w,h,t,4,22,C.mint,.1);
  }
  const painters={1:coverSlide,2:slide2,3:slide3,4:slide4,5:slide5,6:slide6,7:slide7,8:slide8};
  function perspectiveGrid(c,w,h,t){
    const x=X(w), y=Y(h), vx=w*.5, vy=206*y, bot=640*y;
    c.save(); c.strokeStyle='rgba(55,240,166,.12)'; c.lineWidth=Math.max(.6,x);
    for(let i=-8;i<=8;i++){const bx=w*.5+i*w*.075; c.beginPath(); c.moveTo(vx,vy); c.lineTo(bx,bot); c.stroke()}
    for(let j=0;j<9;j++){
      const q=(j+1)/9, py=vy+(bot-vy)*q*q, half=w*.60*q;
      c.strokeStyle=j%2===0?'rgba(216,255,240,.14)':'rgba(55,240,166,.10)';
      c.beginPath(); c.moveTo(vx-half,py); c.lineTo(vx+half,py); c.stroke();
    }
    c.restore();
  }
  function coverSlide(c,w,h,t){
    field(c,w,h,t,C.mint); perspectiveGrid(c,w,h,t); frame(c,w,h,t,C.mint); coverBeat(c,w,h,t); scanner(c,w,h,t,96,626);
  }
  live.canvas('.pm-sheet',function(c,w,h,t,p,dt){
    if(!w||!h)return; const n=+c.canvas.dataset.scene; const fn=painters[n]||coverSlide; fn(c,w,h,t||0);
  },{rest:5.4});

  // Live vitals: subtle changes make the four readings feel connected to the traces.
  const hr=document.getElementById('pmHr'), o2=document.getElementById('pmO2'), rr=document.getElementById('pmRr'), bp=document.getElementById('pmBp');
  let lastTick=-1;
  live.scene('.pm-2',{rest:5,frame(el,sec){
    if(live.still()){hr.textContent='84';o2.textContent='98';rr.textContent='16';bp.textContent='118/76';return}
    const tick=Math.floor(sec*2); if(tick===lastTick)return; lastTick=tick;
    hr.textContent=String(84+Math.round(Math.sin(tick*.7)*2));
    o2.textContent=String(98-(tick%7===0?1:0));
    rr.textContent=String(16+Math.round(Math.sin(tick*.45+1)));
    bp.textContent=(118+Math.round(Math.sin(tick*.39)*2))+'/'+(76+Math.round(Math.sin(tick*.53+1)));
  }});

  // PLAY: activity slider. Heart rate and cardiac output share one continuous percentage.
  const K=document.getElementById('pmKnob'), actHr=document.getElementById('pmActHr'), actCo=document.getElementById('pmActCo'), zone=document.getElementById('pmZone'), say=document.getElementById('pmSay');
  const zoneNames=['พัก','เบา','เดินเร็ว','หนัก','เร่งเต็มแรง'];
  const zoneLine=['พักเต็มที่ · หัวใจทำงานเบา','เคลื่อนไหวเบา · หายใจสม่ำเสมอ','เดินเร็ว · หัวใจทำงานสม่ำเสมอ','ออกแรงหนัก · หัวใจเร่งรับออกซิเจน','วิ่งเต็มแรง · หัวใจทำงานใกล้ขีดสูงสุด'];
  const activityCanvas=document.querySelector('.pm-sheet[data-scene="3"]');
  live.drag(K,{label:'ระดับกิจกรรม',min:0,max:100,step:1,value:45,text:v=>{const z=Math.min(5,1+Math.floor(v/20));return 'ระดับกิจกรรม '+v+' เปอร์เซ็นต์ โซน '+z},input(v,quiet){
    const k=v/100, z=Math.min(5,1+Math.floor(v/20)), hr=Math.round(68+120*k), co=5.2+18.8*k;
    act.k=k; K.style.setProperty('--p',v+'%');
    actHr.textContent=String(hr); actCo.textContent=co.toFixed(1); zone.textContent=String(z); say.textContent=zoneLine[z-1];
    if(!quiet&&live.still()&&activityCanvas)activityCanvas.redraw();
    if(!quiet)live.say('กิจกรรม '+v+' เปอร์เซ็นต์ ชีพจร '+hr+' ครั้งต่อนาที โซน '+z);
  }});

  // ALSO: five patient strips; each reveals a different reason and changes the highlighted trace.
  const caseEl=document.getElementById('pmCase'), whyEl=document.getElementById('pmWhy'), nextEl=document.getElementById('pmNext');
  const triCanvas=document.querySelector('.pm-sheet[data-scene="6"]');
  live.pick('#pmList',i=>{
    triage.i=i; const d=triageData[i]; caseEl.textContent=d[0]; whyEl.textContent=d[1]; nextEl.textContent='ถัดไป · '+d[2];
    if(live.still()&&triCanvas)triCanvas.redraw();
    live.say('แถบที่ '+(i+1)+' '+d[0]+' '+d[1]+' '+d[2]);
  },0);
}
`)
};;
