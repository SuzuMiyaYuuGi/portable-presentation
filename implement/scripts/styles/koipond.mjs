// Koi Pond: a calm overhead pond for a long-horizon wealth story.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "koipond", S = `[data-style="${id}"]`;
const BG = "#1f4a45", MID = "#2f6b62", CREAM = "#f4efe4", ORANGE = "#e4572e", GOLD = "#f6c28b", DEEP = "#0f2b29";
const N = 8;
const tightCss = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};:,>])\s*/g, "$1").replace(/;}/g, "}").trim();
const tightJs = t => {
  t=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/^\s*\/\/.*$/gm,"");
  let o="",q="",esc=false,re=false,cls=false;
  const open=/[(=,:;!?&|{}[\]]$/;
  for(let i=0;i<t.length;i++){
    const ch=t[i],nx=t[i+1];
    if(q){o+=ch;if(esc)esc=false;else if(ch==="\\")esc=true;else if(ch===q)q="";continue}
    if(re){o+=ch;if(esc)esc=false;else if(ch==="\\")esc=true;else if(ch==="[")cls=true;else if(ch==="]")cls=false;else if(ch==="/"&&!cls){re=false;while(/[a-z]/i.test(t[i+1]||""))o+=t[++i]}continue}
    if(ch==="'"||ch==='"'||ch==="`"){q=ch;o+=ch;continue}
    if(ch==="/"&&nx!=="/"&&nx!=="*"&&(!o||open.test(o[o.length-1]))){re=true;cls=false;o+=ch;continue}
    if(/\s/.test(ch)){
      let j=i+1;while(j<t.length&&/\s/.test(t[j]))j++;
      const n=t[j]||"",p=o[o.length-1]||"";
      if(!p||!n||/[([{,;:=?&|+\-*%^~<>!]/.test(p)||/[)}\],;.:?&|+\-*%^~<>!=]/.test(n)){i=j-1;continue}
      if(!/\s$/.test(o))o+=" ";i=j-1;continue
    }
    o+=ch
  }
  return o
};
const pack=src=>`(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;

const brand = "STILLWATER WEALTH";
const foot = "ผลตอบแทนและความเสี่ยงเป็นตัวอย่างสมมติ · ไม่รับประกันผลลัพธ์";
const s = (n, section, body) => slide({
  cls: `kp kp-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="kp-sheet" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

export default {
  id,
  name: "Koi Pond",
  category: "finance",
  register: "luxury",
  transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Taviraj:wght@300;400;600&display=swap",
  icons: [["fish", "fill"]],
  routing: {
    useWhen: "การลงทุนระยะยาว การจัดการความมั่งคั่ง และการอธิบายพอร์ตด้วยจังหวะของน้ำแบบสงบ",
    fonts: "Gowun Batang EN · Taviraj TH",
    grammar: "สระมองจากด้านบนที่มีปลาคาร์ป แผ่นบัว หิน และตลิ่งเข้ามาจากคนละมุม ข้อความอยู่บนหินหรือผิวน้ำนิ่ง ผู้ชมให้อาหารเพื่อเปลี่ยนสัดส่วน ผลตอบแทน และความเสี่ยง",
    avoid: "ตัวเลขผลตอบแทนที่อ้างจริง ข้อความเร่งขาย และภาพการเงินแบบกราฟแท่ง"
  },
  css: tightCss(shellCss(id, {
    a1: GOLD, a2: ORANGE, a3: CREAM, bg0: BG, bg1: DEEP, ink: CREAM, muted: "#c9d8d0",
    line: "rgba(244,239,228,.24)", soft: MID
  }, {
    display: '"Taviraj","Leelawadee UI",serif',
    sans: '"Taviraj","Leelawadee UI",serif',
    stage: 660
  }) + String.raw`
${S} .slide{background:${BG};color:${CREAM};overflow:hidden}
${S} .kp-sheet{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .header{left:46px;top:24px;z-index:4;gap:10px;background:${DEEP};padding:4px 10px}
${S} .header .mark{width:27px;height:27px;color:${GOLD}}
${S} .brand-text strong{font:700 15px/1.35 "Gowun Batang","Taviraj",serif;letter-spacing:.05em}
${S} .brand-text span{font:400 14px/1.35 "Taviraj";color:#e4ece7}
html${S}${S} .footer{left:46px;right:46px;bottom:0;height:60px;padding:0 12px;background:${DEEP};color:#e4ece7;border-top:1px solid rgba(244,239,228,.28);font:400 14px/1.4 "Taviraj";z-index:4}
html${S}${S} .footer span:last-child{font-family:"Gowun Batang","Taviraj",serif;letter-spacing:.05em}
${S} .content{z-index:1}
${S} h1{font:300 100px/1.34 "Taviraj";letter-spacing:-.025em;color:${CREAM}}
${S} h2{font:300 50px/1.34 "Taviraj";letter-spacing:-.02em;color:${CREAM}}
${S} p{font-size:19px;font-weight:400;line-height:1.62;color:#f8f4eb}
${S} .kp-k{display:block;font:700 14px/1.5 "Gowun Batang","Taviraj",serif;letter-spacing:.13em;color:#ffffff;text-transform:uppercase}
${S} .kp-num{font-family:"Gowun Batang","Taviraj",serif;font-variant-numeric:tabular-nums}
${S} .kp-big{display:block;font:300 90px/1.32 "Taviraj";color:${CREAM};white-space:nowrap}
${S} .kp-mid{display:block;font:600 54px/1.35 "Taviraj";color:${CREAM};white-space:nowrap}
@keyframes kpFloat{from{opacity:0;transform:translateY(26px) scale(.985);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:kpFloat .95s cubic-bezier(.2,.7,.2,1) both}
${S} .slide.active [data-words] .w{animation:kpFloat .9s cubic-bezier(.2,.7,.2,1) both}
${S} :is(.kp-pond,.kp-stones button):focus-visible{outline:4px solid ${GOLD};outline-offset:4px}

/* 1 cover */
${S} .kp-1 .kp-stone{left:54px;top:88px;width:470px;text-shadow:0 2px 14px rgba(4,22,20,.82)}
${S} .kp-1 h1{margin-top:14px;font-size:102px}
${S} .kp-1 p{margin-top:18px;width:405px;color:#fbf8f0}

/* 2 pads */
${S} .kp-2 .kp-copy{left:54px;top:88px;width:390px}
${S} .kp-2 h2{margin-top:16px;font-size:46px}
${S} .kp-2 p{margin-top:16px;width:350px}
${S} .kp-alloc{left:54px;top:370px;width:368px}
${S} .kp-alloc div{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid rgba(244,239,228,.23);font:400 18px/1.35 "Taviraj";color:#f8f4eb}
${S} .kp-alloc b{font-weight:600;color:#ffffff;white-space:nowrap}
${S} .kp-dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:9px;background:var(--c,${MID})}

/* 3 feed */
${S} .kp-3 .kp-copy{left:54px;top:88px;width:408px}
${S} .kp-3 h2{margin-top:14px;font-size:46px}
${S} .kp-3 .kp-copy p{margin-top:12px;width:370px}
${S} .kp-data{left:54px;top:364px;width:376px}
${S} .kp-zone small{display:block;margin-bottom:8px;font:400 16px/1.4 "Taviraj";color:#f2eee5}
${S} .kp-zone b{display:block;font:300 34px/1.35 "Taviraj";color:${GOLD}}
${S} .kp-metrics{display:flex;gap:32px;margin-top:12px}
${S} .kp-metrics span{display:block;font:400 16px/1.35 "Taviraj";color:#f6f1e8}
${S} .kp-metrics b{display:block;font:600 50px/1.36 "Gowun Batang","Taviraj",serif;color:${CREAM};white-space:nowrap}
${S} .kp-mix{margin-top:14px;font:400 18px/1.55 "Taviraj";color:#f8f4eb}
${S} .kp-pond{position:absolute;left:472px;top:74px;width:758px;height:522px;z-index:2;cursor:crosshair;touch-action:none;border-radius:46% 54% 49% 51% / 48% 47% 53% 52%}
${S} .kp-pond[aria-label]{outline:none}
${S} .kp-pond:focus-visible{box-shadow:inset 0 0 0 4px ${GOLD}}

/* 4 ripples */
${S} .kp-4 .kp-copy{left:54px;top:88px;width:390px}
${S} .kp-4 h2{margin-top:14px;font-size:46px}
${S} .kp-4 .kp-copy p{margin-top:14px;width:350px}
${S} .kp-effects{left:54px;top:370px;width:368px}
${S} .kp-effect{display:grid;grid-template-columns:64px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid rgba(244,239,228,.23);font:400 18px/1.4 "Taviraj";color:#f8f4eb}
${S} .kp-effect b{font:700 18px/1.4 "Gowun Batang","Taviraj",serif;color:#ffffff}

/* 5 depth */
${S} .kp-5 .kp-copy{left:54px;top:88px;width:405px}
${S} .kp-5 h2{margin-top:14px;font-size:46px}
${S} .kp-5 .kp-copy p{margin-top:13px;width:355px}
${S} .kp-levels{left:54px;top:370px;width:368px}
${S} .kp-level{padding:10px 0 10px 15px;border-left:2px solid ${GOLD};margin-bottom:8px}
${S} .kp-level b{display:block;font:600 21px/1.35 "Taviraj";color:${CREAM}}
${S} .kp-level span{display:block;font:400 17px/1.45 "Taviraj";color:#f5f0e7}

/* 6 stepping stones */
${S} .kp-6 .kp-copy{left:54px;top:88px;width:356px}
${S} .kp-6 h2{margin-top:14px;font-size:44px}
${S} .kp-6 .kp-copy p{margin-top:12px;width:310px}
${S} .kp-step{left:54px;top:364px;width:330px}
${S} .kp-step b{display:block;font:300 32px/1.35 "Taviraj";color:${GOLD}}
${S} .kp-step p{margin-top:8px;font-size:19px;color:#f8f4eb}
${S} .kp-stones{left:430px;top:88px;width:812px;height:520px}
${S} .kp-stones button{position:absolute;width:150px;height:112px;padding:0;border:0;border-radius:44% 52% 46% 54% / 50% 45% 53% 48%;background:transparent;color:#fff8ef;cursor:pointer;touch-action:manipulation}
${S} .kp-stones button b{position:absolute;left:0;right:0;top:22px;display:block;font:700 18px/1.2 "Gowun Batang","Taviraj",serif;color:#ffffff;text-align:center;text-shadow:0 0 3px #02110f,0 2px 4px #02110f}
${S} .kp-stones button span{position:absolute;left:13px;right:13px;bottom:23px;display:block;font:600 15px/1.25 "Taviraj";color:#ffffff;text-align:center;text-shadow:0 0 3px #02110f,0 2px 4px #02110f}
${S} .kp-stones button[aria-pressed=true]{color:#fff;transform:none}
${S} .kp-stones button:nth-child(1){left:0;top:398px}
${S} .kp-stones button:nth-child(2){left:162px;top:312px}
${S} .kp-stones button:nth-child(3){left:322px;top:342px}
${S} .kp-stones button:nth-child(4){left:448px;top:216px}
${S} .kp-stones button:nth-child(5){left:604px;top:248px}
${S} .kp-stones button:nth-child(6){left:646px;top:86px}

/* 7 growth */
${S} .kp-7 .kp-copy{left:54px;top:88px;width:390px}
${S} .kp-7 h2{margin-top:14px;font-size:46px}
${S} .kp-7 .kp-copy p{margin-top:14px;width:355px}
${S} .kp-five{left:54px;top:380px;width:260px}
${S} .kp-five .kp-big{display:inline;font-size:92px}
${S} .kp-five span{font:300 36px/1.35 "Taviraj";color:${GOLD};margin-left:8px}
${S} .kp-year{position:absolute;font:700 17px/1.3 "Gowun Batang","Taviraj",serif;color:#fff8ea;padding-left:11px;border-left:2px solid ${ORANGE};text-shadow:0 0 3px #02110f,0 2px 4px #02110f}
${S} .kp-year.y1{left:436px;top:610px}
${S} .kp-year.y2{left:600px;top:610px}
${S} .kp-year.y3{left:764px;top:610px}
${S} .kp-year.y4{left:928px;top:610px}
${S} .kp-year.y5{left:1092px;top:610px}

/* 8 close */
${S} .kp-close{left:54px;top:120px;width:590px;text-shadow:0 2px 14px rgba(2,15,14,.86)}
${S} .kp-close h1{margin-top:14px;font-size:96px}
${S} .kp-close p{margin-top:18px;width:450px;font-size:20px;color:#fbf8f0}

@media(max-width:720px){
  ${S} .kp-sheet{position:relative;width:100%;height:215px;order:-1}
  html${S}${S}${S} .header{order:-2;padding:16px 22px 8px}
  html${S}${S}${S} .footer{font-size:14px;padding:12px 22px;align-items:flex-start;gap:12px}
  ${S} h1{font-size:54px}${S} h2{font-size:34px}
  ${S} :is(.kp-stone,.kp-copy,.kp-data,.kp-alloc,.kp-effects,.kp-levels,.kp-step,.kp-close){position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:14px 22px!important}
  ${S} .kp-1 h1,${S} .kp-8 h1{font-size:48px}
  ${S} .kp-2 h2,${S} .kp-3 h2,${S} .kp-4 h2,${S} .kp-5 h2,${S} .kp-6 h2,${S} .kp-7 h2{font-size:34px}
  ${S} .kp-1 p,${S} .kp-2 p,${S} .kp-3 .kp-copy p,${S} .kp-4 .kp-copy p,${S} .kp-5 .kp-copy p,${S} .kp-6 .kp-copy p,${S} .kp-7 .kp-copy p,${S} .kp-close p{width:auto!important}
  ${S} .kp-pond{position:relative!important;inset:auto!important;width:auto!important;height:150px!important;margin:14px 22px 18px!important;border-radius:34px;border:2px solid rgba(244,239,228,.4)}
  ${S} .kp-pond::after{content:"จุดอาหาร";position:absolute;left:18px;bottom:12px;font:600 17px/1.2 "Taviraj";color:${CREAM}}
  ${S} .kp-data{margin-top:4px}
  ${S} .kp-metrics b{font-size:46px}
  ${S} .kp-stones{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:14px 22px!important;display:grid;grid-template-columns:1fr 1fr;gap:10px}
  ${S} .kp-stones button{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:112px;border-radius:38px 44px 40px 46px;background:radial-gradient(circle at 35% 28%,#3b675b 0,#234a41 58%,#102d28 100%);border:1px solid rgba(246,194,139,.42)}
  ${S} .kp-stones button b{top:14px}
  ${S} .kp-stones button span{bottom:14px}
  ${S} .kp-big{font-size:64px}
  ${S} .kp-five .kp-big{font-size:64px}
  ${S} .kp-year{position:relative!important;inset:auto!important;margin:0 22px;padding:8px 0 8px 10px;text-shadow:none}
}
`),
  slides: [
    s(1, "ผิวน้ำมั่นคง", `
      <div class="kp-stone">
        <span class="kp-k">STILLWATER · 01</span>
        <h1 data-words>เห็นจังหวะ<br>ใต้ผิวน้ำ</h1>
        <p data-animate>เราดูแลพอร์ตอย่างสงบ ด้วยการอ่านวัฏจักรและจังหวะของเวลา</p>
      </div>`),
    s(2, "สัดส่วนของบ่อ", `
      <div class="kp-copy">
        <span class="kp-k">PORTFOLIO PADS · 02</span>
        <h2 data-words>สี่แผ่นใบ<br>สี่สัดส่วนพอร์ต</h2>
        <p data-animate>ขนาดของใบสะท้อนน้ำหนักในพอร์ต ความต่างจึงเห็นได้ก่อนอ่านตัวเลข</p>
      </div>
      <div class="kp-alloc" data-animate>
        <div><span><i class="kp-dot" style="--c:${CREAM}"></i>ตราสารหนี้</span><b>45%</b></div>
        <div><span><i class="kp-dot" style="--c:${ORANGE}"></i>หุ้นคุณภาพ</span><b>30%</b></div>
        <div><span><i class="kp-dot" style="--c:${GOLD}"></i>สินทรัพย์จริง</span><b>15%</b></div>
        <div><span><i class="kp-dot" style="--c:#7f9d93"></i>เงินสด</span><b>10%</b></div>
      </div>`),
    s(3, "อาหารและสมดุล", `
      <div class="kp-copy">
        <span class="kp-k">FEED THE POND · 03</span>
        <h2 data-words>อาหารหนึ่งกำมือ<br>เปลี่ยนสมดุลทั้งบ่อ</h2>
        <p data-animate>ตำแหน่งที่อาหารตกลงไปสะท้อนว่าพอร์ตจะเอียงไปทางใด</p>
      </div>
      <div class="kp-data">
        <div class="kp-zone"><small>จุดอาหาร</small><b id="kpZoneName">ขอบสระ</b></div>
        <div class="kp-metrics">
          <div><span>ผลตอบแทนคาดหมาย</span><b class="kp-num" id="kpReturn">3.2%</b></div>
          <div><span>ความเสี่ยง</span><b class="kp-num" id="kpRisk">2.8</b></div>
        </div>
        <p class="kp-mix" id="kpMix">ตราสารหนี้ 70% · หุ้นคุณภาพ 25% · สินทรัพย์จริง 5%</p>
      </div>
      <div class="kp-pond" id="kpPond" tabindex="0" role="application" aria-label="พื้นที่หย่อนอาหารสำหรับปรับสัดส่วนพอร์ต"></div>`),
    s(4, "วงน้ำของเวลา", `
      <div class="kp-copy">
        <span class="kp-k">FOUR RIPPLES · 04</span>
        <h2 data-words>หนึ่งการตัดสินใจ<br>สี่จังหวะของเวลา</h2>
        <p data-animate>ผลของมันกระจายเหมือนวงน้ำ ไม่ได้จบในวันเดียว</p>
      </div>
      <div class="kp-effects" data-animate>
        <div class="kp-effect"><b>วันนี้</b><span>เริ่มลงมือ</span></div>
        <div class="kp-effect"><b>3 เดือน</b><span>เงินสำรองโต</span></div>
        <div class="kp-effect"><b>1 ปี</b><span>ภาระหนี้ลดลง</span></div>
        <div class="kp-effect"><b>3 ปี</b><span>ทางเลือกเพิ่มขึ้น</span></div>
      </div>`),
    s(5, "สามระดับความลึก", `
      <div class="kp-copy">
        <span class="kp-k">DEPTH · 05</span>
        <h2 data-words>สามชั้นน้ำ<br>สามระยะการลงทุน</h2>
        <p data-animate>สินทรัพย์แต่ละแบบอยู่ลึกไม่เท่ากัน จึงตอบสนองต่อเวลาและความเสี่ยงต่างกัน</p>
      </div>
      <div class="kp-levels" data-animate>
        <div class="kp-level"><b>ผิวน้ำ · สภาพคล่อง</b><span>เงินสดพร้อมใช้เมื่อจำเป็น</span></div>
        <div class="kp-level"><b>กลางน้ำ · สมดุล</b><span>หุ้นคุณภาพและตราสารหนี้</span></div>
        <div class="kp-level"><b>ก้นบ่อ · ระยะยาว</b><span>สินทรัพย์จริงที่โตช้าแต่มั่นคง</span></div>
      </div>`),
    s(6, "หินก้าวหกขั้น", `
      <div class="kp-copy">
        <span class="kp-k">STEPPING STONES · 06</span>
        <h2 data-words>หกก้าวข้ามบ่อ<br>สู่แผนที่ยังยืน</h2>
        <p data-animate>แต่ละแผ่นหินคือขั้นตอนที่ต้องมั่นคงก่อนก้าวต่อไป</p>
      </div>
      <div class="kp-step"><b id="kpStepName"></b><p id="kpStepText"></p></div>
      <div class="kp-stones" id="kpStones">
        <button><b>01</b><span>วางเป้าหมาย</span></button>
        <button><b>02</b><span>เลือกสินทรัพย์</span></button>
        <button><b>03</b><span>กระจายความเสี่ยง</span></button>
        <button><b>04</b><span>ตรวจสมดุล</span></button>
        <button><b>05</b><span>ปรับตามแผน</span></button>
        <button><b>06</b><span>ทบทวนระยะยาว</span></button>
      </div>`),
    s(7, "ปลาเติบโตตามปี", `
      <div class="kp-copy">
        <span class="kp-k">FIVE YEARS · 07</span>
        <h2 data-words>การเติบโต<br>ใช้เวลาห้าปี</h2>
        <p data-animate>ปลาแต่ละตัวโตขึ้นตามเวลา เช่นเดียวกับพอร์ตที่ดูแลอย่างต่อเนื่อง</p>
      </div>
      <div class="kp-five" data-animate><b class="kp-big kp-num">5</b><span>ปี</span></div>
      <span class="kp-year y1" data-animate>ปี 1</span><span class="kp-year y2" data-animate>ปี 2</span><span class="kp-year y3" data-animate>ปี 3</span><span class="kp-year y4" data-animate>ปี 4</span><span class="kp-year y5" data-animate>ปี 5</span>`),
    s(8, "ผิวน้ำนิ่ง", `
      <div class="kp-close">
        <span class="kp-k" data-animate>STILL WATER</span>
        <h1 data-words>การเติบโตที่ดี<br>ไม่จำเป็นต้องรีบ</h1>
        <p data-animate>ปล่อยให้เวลาและวินัยทำงาน เหมือนใบบัวที่ค่อย ๆ คลี่บนผิวน้ำนิ่ง</p>
      </div>`),
  ].join(""),
  script: pack(tightJs(liveJs + String.raw`
{
  const TAU=Math.PI*2, PI=Math.PI;
  const C={bg:'#1f4a45',mid:'#2f6b62',cream:'#f4efe4',orange:'#e4572e',gold:'#f6c28b',deep:'#0f2b29',ink:'#0b211f'};
  const feed={x:790,y:320,fade:0,zone:0,focus:false};
  const fishState=[
    {x:760,y:290,px:760,py:290,rot:0},{x:1010,y:255,px:1010,py:255,rot:1.4},
    {x:1060,y:470,px:1060,py:470,rot:2.6},{x:750,y:470,px:750,py:470,rot:1.9}
  ];
  const stones={i:0};
  const stoneData=[
    ['วางเป้าหมาย','กำหนดเป้าหมายการลงทุนและกรอบเวลาที่รับได้'],
    ['เลือกสินทรัพย์','เลือกสินทรัพย์ที่เข้าใจและเหมาะกับเป้าหมาย'],
    ['กระจายความเสี่ยง','กระจายน้ำหนักไม่ให้ผลลัพธ์ขึ้นกับสิ่งเดียว'],
    ['ตรวจสมดุล','เทียบสัดส่วนจริงกับแผนอย่างสม่ำเสมอ'],
    ['ปรับตามแผน','ปรับเมื่อเป้าหมายหรือสภาพตลาดเปลี่ยน'],
    ['ทบทวนระยะยาว','คงวินัยและปล่อยให้เวลาทำงาน']
  ];
  const zones=[
    ['ขอบสระ',3.2,2.8,[70,25,5]],
    ['กลางสระ',4.8,5.4,[50,35,15]],
    ['ใต้ตอไม้',6.1,7.8,[30,40,30]]
  ];
  const X=w=>w/1280,Y=h=>h/720;
  const rnd=n=>{const v=Math.sin(n*127.1+n*n*.017)*43758.5453;return v-Math.floor(v)};
  const lerp=(a,b,k)=>a+(b-a)*k;

  function smoothClosed(pts){
    const p=new Path2D(),n=pts.length;
    p.moveTo((pts[n-1][0]+pts[0][0])/2,(pts[n-1][1]+pts[0][1])/2);
    for(let i=0;i<n;i++){
      const a=pts[i],b=pts[(i+1)%n];
      p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);
    }
    p.closePath();return p;
  }
  function curvePath(c,pts){
    c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);
    }
    c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
  }
  function blob(c,cx,cy,rx,ry,rot,seed,fill){
    const pts=[];
    for(let i=0;i<10;i++){
      const a=i/10*TAU, q=.68+rnd(seed+i*2.3)*.48;
      pts.push([cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q]);
    }
    const p=smoothClosed(pts);
    c.save();c.translate(cx,cy);c.rotate(rot);c.translate(-cx,-cy);
    c.fillStyle=fill;c.fill(p);c.restore();
  }
  function ripple(c,cx,cy,r,alpha,col,lw){
    if(r<=0)return;
    c.save();c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=lw;
    c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();
    if(alpha>.2){
      c.globalAlpha=Math.min(.9,alpha*1.3);c.lineWidth=Math.max(1,lw*.46);
      c.beginPath();c.arc(cx,cy,r,PI*1.05,PI*1.72);c.stroke();
      c.globalAlpha=alpha*.5;c.beginPath();c.arc(cx,cy,r*.96,PI*.08,PI*.48);c.stroke();
    }
    c.restore();
  }
  function caustics(c,w,h,t,alpha=1){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    c.save();
    for(let k=0;k<13;k++){
      const pts=[];
      const base=(k+.5)*h/13;
      for(let i=0;i<=22;i++){
        const px=i/22*w;
        const py=base+Math.sin(i*.72+t*(.28+k%3*.04)+k*1.1)*16*y*(1+(k%3)*.22);
        pts.push([px,py]);
      }
      curvePath(c,pts);
      c.strokeStyle=k%3===0?'rgba(246,194,139,'+(.072*alpha)+')':'rgba(240,250,235,'+(.048*alpha)+')';
      c.lineWidth=(k%3===0?1.8:1.1)*x;c.stroke();
    }
    for(let k=0;k<9;k++){
      const pts=[];
      const base=(k+.5)*w/9;
      for(let i=0;i<=20;i++){
        const py=i/20*h;
        const px=base+Math.cos(i*.69-t*(.22+k%2*.04)+k*.8)*24*x*(1+(k%2)*.25);
        pts.push([px,py]);
      }
      curvePath(c,pts);
      c.strokeStyle=k%2===0?'rgba(246,194,139,'+(.045*alpha)+')':'rgba(236,250,240,'+(.037*alpha)+')';
      c.lineWidth=1.15*x;c.stroke();
    }
    for(let i=0;i<26;i++){
      const gx=(.05+.9*rnd(i+1))*w+Math.sin(t*.3+i*1.2)*10*x;
      const gy=(.05+.88*rnd(i+41))*h+Math.cos(t*.26+i)*8*y;
      c.strokeStyle='rgba(255,248,225,'+((.09+.045*Math.sin(t*.7+i))*alpha)+')';
      c.lineWidth=1.35*x;c.beginPath();c.arc(gx,gy,(5+i%4*2)*u,.2,1.15);c.stroke();
    }
    c.restore();
  }
  function pondBg(c,w,h,t,dark){
    const g=c.createLinearGradient(0,0,w*.35,h);
    if(dark){g.addColorStop(0,'#071b18');g.addColorStop(.5,'#0b2925');g.addColorStop(1,'#061714')}
    else{g.addColorStop(0,'#3a766c');g.addColorStop(.48,'#245a52');g.addColorStop(1,'#0d2e2a')}
    c.fillStyle=g;c.fillRect(0,0,w,h);
    const x=X(w),y=Y(h),u=Math.min(x,y);
    caustics(c,w,h,t,dark?.38:.88);
    for(let i=0;i<9;i++){
      const yy=(72+i*76)*y,pts=[];
      for(let j=0;j<=18;j++){
        const px=j/18*w;
        const py=yy+Math.sin(j*.62+t*.22+i*1.3)*18*y;
        pts.push([px,py]);
      }
      curvePath(c,pts);c.strokeStyle=i%3===0?'rgba(246,194,139,.075)':'rgba(244,239,228,.045)';
      c.lineWidth=(i%3===0?1.7:1)*x;c.stroke();
    }
    for(let i=0;i<12;i++){
      const px=(.08+.86*rnd(i*7+8))*w,py=(.08+.82*rnd(i*9+2))*h;
      c.fillStyle='rgba(248,232,204,'+(.045+.02*Math.sin(t*.5+i))+')';
      c.beginPath();c.ellipse(px,py,(16+i%4*8)*u,(4+i%3*2)*u,-.35,0,TAU);c.fill();
    }
  }
  function bankRock(c,x,y,rx,ry,seed){
    c.save();c.translate(x,y);
    const pts=[];
    for(let i=0;i<10;i++){
      const a=i/10*TAU,q=.78+rnd(seed+i*3)*.34;
      pts.push([Math.cos(a)*rx*q,Math.sin(a)*ry*q]);
    }
    const p=smoothClosed(pts);
    c.save();c.translate(rx*.09,ry*.13);c.fillStyle='rgba(2,15,13,.42)';c.fill(p);c.restore();
    const g=c.createLinearGradient(-rx,-ry,rx,ry);
    g.addColorStop(0,'#608578');g.addColorStop(.35,'#365e55');g.addColorStop(.72,'#1e433c');g.addColorStop(1,'#102d29');
    c.fillStyle=g;c.fill(p);c.strokeStyle='rgba(226,222,200,.3)';c.lineWidth=Math.max(1,rx*.045);c.stroke(p);
    c.save();c.clip(p);
    c.fillStyle='rgba(255,247,219,.17)';c.beginPath();c.ellipse(-rx*.25,-ry*.36,rx*.48,ry*.16,-.22,0,TAU);c.fill();
    c.fillStyle='rgba(4,22,19,.25)';c.beginPath();c.ellipse(rx*.2,ry*.5,rx*.56,ry*.2,0,0,TAU);c.fill();
    c.strokeStyle='rgba(8,28,25,.42)';c.lineWidth=Math.max(1,rx*.03);
    for(let k=0;k<2;k++){
      c.beginPath();c.moveTo((-.28+k*.35)*rx,(-.1-k*.08)*ry);c.lineTo((.15+k*.18)*rx,(.14+k*.12)*ry);c.lineTo((.26+k*.12)*rx,(.04+k*.16)*ry);c.stroke();
    }
    c.restore();
    for(let k=0;k<5;k++){
      c.fillStyle=k%2?'#668957':'#426c4f';
      c.beginPath();c.ellipse(-rx*.45+rnd(seed+k)*rx*.7,-ry*.38+rnd(seed+k+8)*ry*.18,rx*.13,ry*.06,0,0,TAU);c.fill();
    }
    c.restore();
  }
  function mossClump(c,x,y,rx,ry,seed){
    for(let i=0;i<13;i++){
      const a=i/13*TAU,rr=.25+rnd(seed+i)*.75;
      const px=x+Math.cos(a)*rx*rr,py=y+Math.sin(a)*ry*rr;
      c.fillStyle=i%3===0?'#789657':i%3===1?'#4f7950':'#345f45';
      c.beginPath();c.ellipse(px,py,rx*(.15+.12*rnd(seed+i+20)),ry*(.14+.12*rnd(seed+i+40)),a,0,TAU);c.fill();
    }
    for(let i=0;i<5;i++){
      c.fillStyle='rgba(202,220,151,.55)';
      c.beginPath();c.arc(x+(rnd(seed+i+70)-.5)*rx*1.2,y+(rnd(seed+i+80)-.5)*ry*1.2,Math.max(1,rx*.035),0,TAU);c.fill();
    }
  }
  function grassTuft(c,x,y,height,count,seed,t,u){
    for(let i=0;i<count;i++){
      const f=i/(count-1)-.5;
      const bx=x+f*height*.72;
      const bh=height*(.58+.38*rnd(seed+i*5));
      const bend=Math.sin(t*.72+seed+i*.8)*height*.07+(rnd(seed+i*3)-.5)*height*.22;
      const tx=bx+bend+f*height*.15,ty=y-bh;
      c.beginPath();c.moveTo(bx,y);c.quadraticCurveTo(bx+bend*.35,y-bh*.54,tx,ty);
      c.strokeStyle=i%2?'#70925e':'#4d7d55';c.lineWidth=(2.5+i%2)*u;c.lineCap='round';c.stroke();
      c.beginPath();c.moveTo(bx-1*u,y-2*u);c.quadraticCurveTo(bx+bend*.35-1*u,y-bh*.54,tx-1*u,ty);
      c.strokeStyle='rgba(203,225,156,.38)';c.lineWidth=.9*u;c.stroke();
    }
  }
  function bank(c,w,h,corner,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    let pts;
    if(corner===0)pts=[[0,0],[408*x,0],[372*x,58*y],[284*x,108*y],[194*x,150*y],[96*x,188*y],[0,214*y]];
    else if(corner===1)pts=[[w,0],[w,214*y],[w-96*x,188*y],[w-194*x,150*y],[w-284*x,108*y],[w-372*x,58*y],[w-408*x,0]];
    else if(corner===2)pts=[[w,h],[w,h-258*y],[w-110*x,h-204*y],[w-238*x,h-142*y],[w-366*x,h-78*y],[w-438*x,h]];
    else pts=[[0,h],[0,h-258*y],[110*x,h-204*y],[238*x,h-142*y],[366*x,h-78*y],[438*x,h]];
    const p=smoothClosed(pts);
    const g=c.createLinearGradient(corner===1||corner===2?w:0,corner>=2?h:0,corner===1||corner===2?w-380*x:380*x,corner>=2?h-220*y:220*y);
    g.addColorStop(0,'#224a42');g.addColorStop(.55,'#163b35');g.addColorStop(1,'#0c2a26');
    c.fillStyle=g;c.fill(p);c.strokeStyle='rgba(246,194,139,.2)';c.lineWidth=2.4*x;c.stroke(p);
    const rx=corner===0||corner===3?1:-1, ry=corner<2?1:-1, ox=corner===0||corner===3?0:w, oy=corner<2?0:h;
    const rocks=[[74,58,52,32],[172,70,43,27],[276,46,38,24],[112,144,35,21],[42,182,27,18],[334,92,31,20]];
    rocks.forEach((r,i)=>bankRock(c,ox+rx*r[0]*x,oy+ry*r[1]*y,r[2]*x,r[3]*y,i+corner*17+3));
    const peb=[[28,104,18,10],[198,110,20,10],[252,76,16,9],[54,156,14,8],[358,68,13,8],[138,188,17,9]];
    peb.forEach((r,i)=>{c.fillStyle=i%2?'#426a5e':'#638276';c.beginPath();c.ellipse(ox+rx*r[0]*x,oy+ry*r[1]*y,r[2]*x,r[3]*y,-.2,0,TAU);c.fill();c.strokeStyle='rgba(244,239,228,.18)';c.lineWidth=x;c.stroke()});
    mossClump(c,ox+rx*112*x,oy+ry*118*y,52*x,17*y,corner*20+1);
    mossClump(c,ox+rx*304*x,oy+ry*72*y,44*x,14*y,corner*20+2);
    mossClump(c,ox+rx*60*x,oy+ry*190*y,32*x,12*y,corner*20+3);
    grassTuft(c,ox+rx*92*x,oy+ry*118*y,92*y,10,corner*22+4,t,u);
    grassTuft(c,ox+rx*292*x,oy+ry*82*y,72*y,8,corner*22+9,t,u);
  }
  function petal(c,x,y,r,rot,tone,t){
    c.save();c.translate(x,y);c.rotate(rot+Math.sin(t*.3+x*.01)*.16);
    c.fillStyle='rgba(3,20,17,.18)';c.beginPath();c.ellipse(2,4,r*.86,r*.42,0,0,TAU);c.fill();
    c.beginPath();c.moveTo(-r*.95,0);c.bezierCurveTo(-r*.45,-r*.68,r*.35,-r*.62,r*.98,0);c.bezierCurveTo(r*.34,r*.48,-r*.44,r*.42,-r*.95,0);c.closePath();
    c.fillStyle=tone;c.fill();
    c.strokeStyle='rgba(255,248,234,.4)';c.lineWidth=Math.max(1,r*.07);c.stroke();
    c.strokeStyle='rgba(164,93,72,.33)';c.lineWidth=Math.max(1,r*.045);c.beginPath();c.moveTo(-r*.72,0);c.quadraticCurveTo(0,-r*.18,r*.72,0);c.stroke();
    c.fillStyle='rgba(255,251,242,.35)';c.beginPath();c.ellipse(-r*.12,-r*.2,r*.36,r*.08,-.18,0,TAU);c.fill();
    c.restore();
  }
  function floatPetals(c,w,h,t,x0,y0,x1,y1,count,seed){
    const x=X(w),y=Y(h),u=Math.min(x,y),cols=['#f0c5b8','#f8ded1','#eab29d','#fff0e3','#f2c49d'];
    for(let i=0;i<count;i++){
      const qx=(i*173+seed*47)%997/997,qy=(i*263+seed*71)%991/991;
      const px=lerp(x0,x1,qx)*x+Math.sin(t*.24+i*1.9)*18*u;
      const py=lerp(y0,y1,qy)*y+Math.cos(t*.2+i*1.3)*10*u;
      petal(c,px,py,(10+rnd(i+seed)*8)*u,i*1.7+seed*.4,cols[(i+seed)%cols.length],t);
    }
  }
  function lotus(c,x,y,r,rot,t){
    ripple(c,x,y,r*1.3,.2,'rgba(248,214,188,.75)',2);
    for(let layer=0;layer<3;layer++){
      const n=[9,7,5][layer],rr=[1,.76,.53][layer];
      for(let i=0;i<n;i++){
        const a=rot+layer*.38+i*TAU/n+Math.sin(t*.3+i)*.02;
        c.save();c.translate(x,y);c.rotate(a);
        c.beginPath();c.moveTo(r*.08,0);
        c.bezierCurveTo(r*.26,-r*.27*rr,r*.74,-r*.24*rr,r*.98*rr,0);
        c.bezierCurveTo(r*.72,r*.25*rr,r*.25,r*.27*rr,r*.08,0);c.closePath();
        c.fillStyle=layer===0?'#edc2b6':layer===1?'#f8dcd0':'#fff0e2';c.fill();
        c.strokeStyle='rgba(173,91,70,.45)';c.lineWidth=Math.max(1,r*.035);c.stroke();
        c.strokeStyle='rgba(255,248,236,.5)';c.beginPath();c.moveTo(r*.2,0);c.quadraticCurveTo(r*.5,-r*.06*rr,r*.82*rr,0);c.stroke();
        c.restore();
      }
    }
    for(let i=0;i<12;i++){
      const a=i/12*TAU,rr=r*.19;
      c.strokeStyle='rgba(235,185,85,.72)';c.lineWidth=Math.max(1,r*.025);c.beginPath();c.moveTo(x+Math.cos(a)*rr*.35,y+Math.sin(a)*rr*.35);c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);c.stroke();
      c.fillStyle=i%2?'#ffe4a4':'#e9ad4f';c.beginPath();c.arc(x+Math.cos(a)*rr*1.12,y+Math.sin(a)*rr*1.12,r*.055,0,TAU);c.fill();
    }
    c.fillStyle='#c88c32';c.beginPath();c.arc(x,y,r*.11,0,TAU);c.fill();
    c.fillStyle='#ffe8aa';c.beginPath();c.arc(x-r*.025,y-r*.025,r*.045,0,TAU);c.fill();
  }
  function pad(c,x,y,r,rot,t,shade,flower){
    const bob=Math.sin(t*.64+rot*2)*2.1;
    c.save();c.translate(x,y+bob);c.rotate(rot+Math.sin(t*.34+rot)*.02);
    ripple(c,0,0,r*1.11,.21,'rgba(246,194,139,.72)',Math.max(1.5,r*.018));
    c.fillStyle='rgba(3,19,17,.34)';c.beginPath();c.arc(r*.07,r*.12,r,0,TAU);c.fill();
    const p=new Path2D();p.arc(0,0,r,rot+.22,rot+TAU-.22,false);p.lineTo(0,0);p.closePath();
    const g=c.createRadialGradient(-r*.38,-r*.4,r*.04,0,0,r);
    g.addColorStop(0,'#5b8e77');g.addColorStop(.42,shade||'#3b7162');g.addColorStop(.82,'#255848');g.addColorStop(1,'#143d34');
    c.fillStyle=g;c.fill(p);c.strokeStyle='rgba(4,25,22,.7)';c.lineWidth=Math.max(1.4,r*.018);c.stroke(p);
    c.save();c.clip(p);
    for(let i=0;i<11;i++){
      const a=rot+.46+i*(TAU-.92)/10;
      c.strokeStyle='rgba(244,239,228,.26)';c.lineWidth=Math.max(1,r*.008);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a+.08)*r*.48,Math.sin(a+.08)*r*.48,Math.cos(a)*r*.88,Math.sin(a)*r*.88);c.stroke();
      if(i%2===0){c.beginPath();c.moveTo(Math.cos(a)*r*.45,Math.sin(a)*r*.45);c.lineTo(Math.cos(a+.13)*r*.64,Math.sin(a+.13)*r*.64);c.stroke()}
    }
    c.fillStyle='rgba(10,45,37,.28)';c.beginPath();c.ellipse(r*.3,r*.42,r*.52,r*.32,.25,0,TAU);c.fill();
    c.restore();
    c.strokeStyle='rgba(246,194,139,.5)';c.lineWidth=Math.max(1.2,r*.016);c.beginPath();c.arc(0,0,r*.95,rot+.3,rot+2.35);c.stroke();
    c.fillStyle='rgba(255,251,235,.23)';c.beginPath();c.ellipse(-r*.32,-r*.38,r*.28,r*.095,-.38,0,TAU);c.fill();
    for(let i=0;i<2;i++){
      const dx=(-.24+i*.48)*r,dy=(-.34+i*.58)*r,dr=r*(.055+i*.016);
      c.fillStyle='rgba(238,247,238,.34)';c.beginPath();c.arc(dx,dy,dr,0,TAU);c.fill();
      c.strokeStyle='rgba(255,255,245,.55)';c.lineWidth=1;c.stroke();
      c.fillStyle='rgba(255,255,245,.85)';c.beginPath();c.arc(dx-dr*.28,dy-dr*.3,dr*.27,0,TAU);c.fill();
    }
    c.restore();
    if(flower)lotus(c,x+Math.sin(t*.4+rot)*2,y+bob+Math.cos(t*.35+rot)*2,r*.39,rot+.45,t);
  }
  const kinds=[
    {hi:'#fff8e9',mid:'#efddc1',lo:'#b48f6e',patch:'#e75a31',patch2:'#f49a68',sub:'#242321',fin:'#e7a17c'},
    {hi:'#fff7e8',mid:'#ead2ad',lo:'#987456',patch:'#e35a33',patch2:'#f3ad7e',sub:'#20211f',fin:'#d98e69'},
    {hi:'#4d4b45',mid:'#262722',lo:'#111714',patch:'#e75c35',patch2:'#f8e8cf',sub:'#090d0c',fin:'#d77c62'},
    {hi:'#fff1c8',mid:'#edc277',lo:'#9a612c',patch:'#e25a2d',patch2:'#ffe7ba',sub:'#31251c',fin:'#eeb271'}
  ];
  function fishPatches(c,idx,bend,side){
    const k=kinds[idx%4],seed=idx*13+5,base=side?-.11:0;
    const sets=[
      [[-.62,-.03,.19,.075,-.12,'patch'],[-.12,-.07,.17,.082,.15,'patch'],[.35,.01,.18,.078,-.14,'patch']],
      [[-.58,.025,.18,.08,.13,'patch'],[-.14,-.055,.16,.08,-.14,'patch'],[.32,.045,.16,.075,.12,'patch'],[-.34,-.16,.055,.03,.16,'sub']],
      [[-.70,-.035,.13,.062,.08,'patch'],[-.4,.035,.15,.07,-.1,'patch'],[.02,-.06,.15,.075,.14,'patch'],[.42,.02,.12,.06,-.16,'patch']],
      [[-.62,-.06,.17,.075,-.1,'patch'],[-.18,.015,.15,.075,.13,'patch'],[.28,-.045,.16,.075,-.1,'patch'],[.03,.15,.05,.028,.2,'sub']]
    ];
    sets[idx%4].forEach((q,j)=>{const px=q[0],py=base+q[1]+bend(px);blob(c,px,py,q[2],q[3],q[4],seed+j*9,k[q[5]])});
  }
  function bodyHalf(xx){
    if(xx>.72)return Math.max(.018,(1.04-xx)*.414);
    if(xx>.2)return .132+(.72-xx)/.52*.118;
    if(xx>-.3)return .25;
    if(xx>-.75)return .25-(-.3-xx)/.45*.1;
    return Math.max(.045,.15-(-.75-xx)/.25*.105);
  }
  function drawScales(c,idx,alpha,bend){
    const k=kinds[idx%4];
    c.save();c.globalAlpha=alpha;c.strokeStyle='rgba(21,30,25,.46)';c.lineWidth=.02;
    for(let col=0;col<8;col++){
      const gx=-.82+col*.2;
      for(let row=-1;row<=1;row++){
        const gy=row*.105+(col%2)*.025;
        if(Math.abs(gy)+.035>bodyHalf(gx))continue;
        const yy=bend(gx)+gy;
        c.beginPath();c.arc(gx,yy,.074,-1.22,1.22);c.stroke();
        c.strokeStyle='rgba(255,248,228,.2)';c.lineWidth=.011;c.beginPath();c.arc(gx-.006,yy-.009,.07,-1.12,1.05);c.stroke();
        c.strokeStyle='rgba(21,30,25,.46)';c.lineWidth=.02;
      }
    }
    c.restore();
  }
  function koi(c,x,y,size,rot,phase,idx,t,alpha){
    const sc=size/3,a=alpha??1,k=kinds[idx%4],b=q=>Math.sin(q*2.25+t*2.15+phase)*.085;
    c.save();c.globalAlpha=.58*a;c.translate(x+size*.04,y+size*.11);c.rotate(rot);c.scale(sc*1.65,sc*.48);
    const sg=c.createRadialGradient(0,0,0,0,0,1);sg.addColorStop(0,'rgba(2,15,14,.34)');sg.addColorStop(.68,'rgba(2,15,14,.2)');sg.addColorStop(1,'rgba(2,15,14,0)');
    c.fillStyle=sg;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore();
    c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.globalAlpha=a;
    const tw=Math.sin(t*2.1+phase)*.18,ty=b(-.98);
    c.save();c.globalAlpha=.64;const tg=c.createLinearGradient(-.9,0,-2,0);tg.addColorStop(0,k.fin);tg.addColorStop(.54,k.patch);tg.addColorStop(1,'rgba(241,186,149,.58)');
    c.fillStyle=tg;c.strokeStyle='rgba(13,32,27,.58)';c.lineWidth=.034;
    c.beginPath();c.moveTo(-.84,ty-.035);c.bezierCurveTo(-1.18,ty-.28+tw,-1.6,ty-.52+tw,-2,ty-.38+tw);c.bezierCurveTo(-1.72,ty-.18+tw,-1.38,ty-.01+tw,-.91,ty+.015);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-.84,ty+.035);c.bezierCurveTo(-1.18,ty+.3+tw,-1.62,ty+.5+tw,-2,ty+.38+tw);c.bezierCurveTo(-1.66,ty+.25+tw,-1.34,ty+.08+tw,-.91,ty-.01);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(255,239,211,.32)';c.lineWidth=.018;
    for(let i=0;i<4;i++){c.beginPath();c.moveTo(-.99,ty);c.quadraticCurveTo(-1.34,ty-.17+i*.12+tw*.6,-1.7+i*.03,ty-.32+i*.2+tw);c.stroke();c.beginPath();c.moveTo(-1,ty+.02);c.quadraticCurveTo(-1.34,ty+.16+i*.1+tw*.6,-1.62+i*.03,ty+.42+i*.03+tw);c.stroke()}
    c.restore();
    const fl=.82+Math.sin(t*1.9+phase)*.18,fy=b(.24);
    for(const side of [-1,1]){
      c.save();c.globalAlpha=.66;c.fillStyle=k.fin;c.strokeStyle='rgba(12,32,27,.58)';c.lineWidth=.03;
      const yy=fy+.19*side;
      c.beginPath();c.moveTo(.26,yy);c.bezierCurveTo(.13,yy+.22*side*fl,-.08,yy+.35*side*fl,-.22,yy+.22*side);c.bezierCurveTo(-.12,yy+.12*side,-.01,yy+.06*side,.26,yy);c.closePath();c.fill();c.stroke();
      c.strokeStyle='rgba(255,243,216,.34)';c.lineWidth=.013;for(let i=0;i<3;i++){c.beginPath();c.moveTo(.17,yy+.02*side);c.lineTo(-.05-i*.035,yy+(.17+i*.055)*side*fl);c.stroke()}
      c.restore();
    }
    const body=new Path2D();body.moveTo(1.03,b(1.03));
    body.bezierCurveTo(.82,b(.82)-.17,.43,b(.43)-.25,.05,b(.05)-.25);body.bezierCurveTo(-.34,b(-.34)-.24,-.72,b(-.72)-.17,-.99,b(-.99)-.045);
    body.bezierCurveTo(-1.03,b(-1.03),-1.03,b(-1.03),-.99,b(-.99)+.045);body.bezierCurveTo(-.72,b(-.72)+.17,-.34,b(-.34)+.24,.05,b(.05)+.25);
    body.bezierCurveTo(.43,b(.43)+.25,.82,b(.82)+.17,1.03,b(1.03));body.closePath();
    const bg=c.createLinearGradient(.1,-.3,.2,.3);bg.addColorStop(0,k.hi);bg.addColorStop(.35,k.mid);bg.addColorStop(.8,k.lo);bg.addColorStop(1,'#5d4737');
    c.fillStyle=bg;c.fill(body);c.strokeStyle='rgba(8,27,23,.84)';c.lineWidth=.045;c.stroke(body);
    c.save();c.clip(body);fishPatches(c,idx,b,false);drawScales(c,idx,.84,b);
    for(let i=0;i<3;i++){const hx=-.42+i*.43;c.fillStyle='rgba(255,247,217,'+(.1+i*.022)+')';c.beginPath();c.ellipse(hx,b(hx)-.08+Math.sin(i*2.2+phase)*.08,.21,.052,.14,0,TAU);c.fill()}
    c.strokeStyle='rgba(255,248,227,.32)';c.lineWidth=.02;c.beginPath();c.moveTo(-.78,b(-.78)-.07);c.bezierCurveTo(-.34,b(-.34)-.17,.34,b(.34)-.16,.79,b(.79)-.06);c.stroke();
    c.restore();
    c.strokeStyle='rgba(32,36,29,.58)';c.lineWidth=.022;c.beginPath();c.moveTo(.55,b(.55)-.17);c.quadraticCurveTo(.64,b(.55),.54,b(.55)+.17);c.stroke();
    const ex=.78,ey=b(ex);
    for(const sy of [-1,1]){
      const yy=ey+.075*sy;c.fillStyle='#08130f';c.beginPath();c.arc(ex,yy,.03,0,TAU);c.fill();c.strokeStyle='rgba(236,207,149,.62)';c.lineWidth=.011;c.stroke();
      c.fillStyle='rgba(255,252,232,.9)';c.beginPath();c.arc(ex-.008,yy-.007,.009,0,TAU);c.fill();
      c.strokeStyle='rgba(8,24,20,.66)';c.lineWidth=.02;c.beginPath();c.moveTo(.97,b(.97)+.035*sy);c.quadraticCurveTo(1.09,b(1.09)+.085*sy,1.16,b(1.16)+.095*sy);c.stroke();
    }
    c.fillStyle='rgba(255,250,236,.34)';c.beginPath();c.ellipse(.37,b(.37)-.17,.17,.045,-.12,0,TAU);c.fill();
    c.restore();
  }
  function koiSide(c,x,y,size,rot,phase,idx,t,alpha){
    const sc=size/3,a=alpha??1,k=kinds[idx%4],b=q=>Math.sin(q*2.25+t*2.05+phase)*.08;
    c.save();c.globalAlpha=.18*a;c.translate(x+size*.04,y+size*.12);c.rotate(rot);c.scale(sc*1.6,sc*.52);
    c.fillStyle='#031512';c.beginPath();c.ellipse(-.05,.02,1.1,.32,0,0,TAU);c.fill();c.restore();
    c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.globalAlpha=a;
    const tw=Math.sin(t*1.95+phase)*.17,ty=b(-.98);
    c.save();c.globalAlpha=.67;const tg=c.createLinearGradient(-.9,0,-2,0);tg.addColorStop(0,k.fin);tg.addColorStop(.58,k.patch);tg.addColorStop(1,'rgba(240,180,140,.55)');
    c.fillStyle=tg;c.strokeStyle='rgba(8,25,21,.58)';c.lineWidth=.034;
    c.beginPath();c.moveTo(-.88,ty-.03);c.bezierCurveTo(-1.25,ty-.29+tw,-1.67,ty-.52+tw,-2.02,ty-.37+tw);c.bezierCurveTo(-1.68,ty-.18+tw,-1.34,ty+.01+tw,-.9,ty+.035);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-.88,ty+.035);c.bezierCurveTo(-1.26,ty+.28+tw,-1.64,ty+.48+tw,-1.98,ty+.39+tw);c.bezierCurveTo(-1.58,ty+.29+tw,-1.2,ty+.13+tw,-.88,ty-.02);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(255,244,219,.34)';c.lineWidth=.016;
    for(let i=0;i<4;i++){c.beginPath();c.moveTo(-1,ty+.02);c.quadraticCurveTo(-1.36,ty-.15+i*.12+tw*.6,-1.74+i*.03,ty-.31+i*.2+tw);c.stroke();c.beginPath();c.moveTo(-1,ty+.04);c.quadraticCurveTo(-1.36,ty+.18+i*.1+tw*.6,-1.62+i*.03,ty+.44+i*.03+tw);c.stroke()}
    c.restore();
    c.save();c.globalAlpha=.66;c.fillStyle=k.fin;c.strokeStyle='rgba(8,25,21,.58)';c.lineWidth=.03;
    const db=b(-.26)-.22,df=Math.sin(t*1.7+phase)*.06;
    c.beginPath();c.moveTo(-.56,db);c.bezierCurveTo(-.5,db-.27+df,-.06,db-.33,.16,db-.02);c.bezierCurveTo(-.1,db+.03,-.36,db+.04,-.56,db);c.closePath();c.fill();c.stroke();
    c.restore();
    c.save();c.globalAlpha=.64;c.fillStyle=k.fin;c.strokeStyle='rgba(8,25,21,.58)';c.lineWidth=.03;
    const pf=.84+Math.sin(t*1.8+phase)*.17,py=b(.16)+.16;
    c.beginPath();c.moveTo(.08,py);c.bezierCurveTo(.24,py+.25*pf,.04,py+.46*pf,-.12,py+.24);c.bezierCurveTo(-.04,py+.16,-.03,py+.08,.08,py);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(255,247,225,.34)';c.lineWidth=.013;for(let i=0;i<3;i++){c.beginPath();c.moveTo(.06,py+.03);c.lineTo(-.05-i*.03,py+(.19+i*.05)*pf);c.stroke()}
    c.restore();
    const body=new Path2D();body.moveTo(1.03,b(1.03));
    body.bezierCurveTo(.84,b(.84)-.16,.48,b(.48)-.25,.04,b(.04)-.25);body.bezierCurveTo(-.36,b(-.36)-.22,-.73,b(-.73)-.15,-1,b(-1)-.045);
    body.bezierCurveTo(-1.04,b(-1),-1.04,b(-1),-1,b(-1)+.045);body.bezierCurveTo(-.73,b(-.73)+.15,-.36,b(-.36)+.21,.04,b(.04)+.21);
    body.bezierCurveTo(.48,b(.48)+.21,.84,b(.84)+.17,1.03,b(1.03));body.closePath();
    const bg=c.createLinearGradient(0,-.3,0,.27);bg.addColorStop(0,k.hi);bg.addColorStop(.32,k.mid);bg.addColorStop(.78,k.lo);bg.addColorStop(1,'#4d392b');
    c.fillStyle=bg;c.fill(body);c.strokeStyle='rgba(7,24,20,.86)';c.lineWidth=.044;c.stroke(body);
    c.save();c.clip(body);fishPatches(c,idx,b,true);drawScales(c,idx,.74,b);
    for(let i=0;i<3;i++){const hx=-.44+i*.47;c.fillStyle='rgba(255,247,219,'+(.09+i*.024)+')';c.beginPath();c.ellipse(hx,b(hx)-.09+Math.sin(i*2.1+phase)*.07,.22,.055,.08,0,TAU);c.fill()}
    c.strokeStyle='rgba(255,247,225,.34)';c.lineWidth=.021;c.beginPath();c.moveTo(-.78,b(-.78)-.1);c.bezierCurveTo(-.26,b(-.26)-.16,.38,b(.38)-.12,.78,b(.78)-.05);c.stroke();
    c.restore();
    c.strokeStyle='rgba(29,32,26,.62)';c.lineWidth=.022;c.beginPath();c.moveTo(.55,b(.55)-.17);c.quadraticCurveTo(.63,b(.55),.53,b(.55)+.14);c.stroke();
    const ex=.8,ey=b(ex)-.075;
    c.fillStyle='#08130f';c.beginPath();c.arc(ex,ey,.036,0,TAU);c.fill();c.strokeStyle='rgba(247,216,151,.72)';c.lineWidth=.013;c.stroke();
    c.fillStyle='rgba(255,253,239,.9)';c.beginPath();c.arc(ex-.009,ey-.009,.011,0,TAU);c.fill();
    c.strokeStyle='rgba(8,24,20,.68)';c.lineWidth=.02;c.beginPath();c.moveTo(.96,b(.96)+.02);c.quadraticCurveTo(1.07,b(1.07)+.06,1.12,b(1.12)+.09);c.stroke();
    c.fillStyle='rgba(255,250,233,.32)';c.beginPath();c.ellipse(.35,b(.35)-.15,.22,.05,-.14,0,TAU);c.fill();
    c.restore();
  }
  function dragonfly(c,x,y,s,t,rot){
    const u=s/90,bob=Math.sin(t*1.6)*5*u,yy=y+bob,flap=.72+.25*Math.sin(t*7.2);
    c.save();c.globalAlpha=.26;c.fillStyle='#031512';c.beginPath();c.ellipse(x+18*u,yy+62*u,42*u,7*u,-.18,0,TAU);c.fill();c.restore();
    c.save();c.translate(x,yy);c.rotate(rot);
    for(let side=-1;side<=1;side+=2){
      for(let i=0;i<2;i++){
        c.save();c.scale(1,side);c.rotate(-.38-i*.28);
        const g=c.createLinearGradient(0,0,84*u,24*u);g.addColorStop(0,'rgba(231,247,238,.7)');g.addColorStop(.6,'rgba(197,226,224,.36)');g.addColorStop(1,'rgba(246,194,139,.26)');
        c.fillStyle=g;c.strokeStyle='rgba(238,248,242,.64)';c.lineWidth=1.1*u;
        c.beginPath();c.moveTo(0,0);c.bezierCurveTo(28*u,-18*u,68*u,-17*u,88*u,-2*u);c.bezierCurveTo(60*u,12*u,24*u,10*u,0,0);c.closePath();c.fill();c.stroke();
        c.strokeStyle='rgba(255,247,229,.48)';c.lineWidth=.8*u;
        for(let k=0;k<3;k++){c.beginPath();c.moveTo(5*u,0);c.quadraticCurveTo((32+k*12)*u,(-10+k*4)*u,(76+k*2)*u,(-4+k*2)*u);c.stroke()}
        c.restore();
      }
    }
    for(let i=0;i<7;i++){
      c.fillStyle=i%2?'#d6a44c':'#60856e';c.strokeStyle='rgba(7,26,22,.7)';c.lineWidth=.8*u;
      c.beginPath();c.ellipse(-2*u-i*8*u,0,(7-i*.55)*u,(3.5-i*.2)*u,0,0,TAU);c.fill();c.stroke();
    }
    c.fillStyle='#292d26';c.beginPath();c.ellipse(8*u,0,10*u,7*u,0,0,TAU);c.fill();
    c.fillStyle='#718d6e';c.beginPath();c.ellipse(18*u,0,8*u,6*u,0,0,TAU);c.fill();
    for(const sy of [-1,1]){c.fillStyle='#1a2821';c.beginPath();c.arc(23*u,4*u*sy,3.6*u,0,TAU);c.fill();c.fillStyle='rgba(255,245,205,.74)';c.beginPath();c.arc(22*u,3*u*sy,1.1*u,0,TAU);c.fill()}
    c.strokeStyle='rgba(15,39,31,.78)';c.lineWidth=.8*u;
    for(let i=0;i<3;i++){c.beginPath();c.moveTo(4*u+i*3*u,4*u);c.quadraticCurveTo(8*u+i*3*u,13*u,3*u+i*4*u,17*u);c.stroke();c.beginPath();c.moveTo(4*u+i*3*u,-4*u);c.quadraticCurveTo(8*u+i*3*u,-13*u,3*u+i*4*u,-17*u);c.stroke()}
    c.restore();
  }
  function stone(c,cx,cy,rx,ry,seed,active,t){
    const u=Math.min(rx/70,ry/50);
    c.save();c.translate(cx,cy);
    if(active){
      const hg=c.createRadialGradient(0,0,rx*.2,0,0,rx*1.7);
      hg.addColorStop(0,'rgba(246,194,139,.36)');hg.addColorStop(.6,'rgba(246,194,139,.14)');hg.addColorStop(1,'rgba(246,194,139,0)');
      c.fillStyle=hg;c.beginPath();c.ellipse(0,0,rx*1.68,ry*1.62,0,0,TAU);c.fill();
      ripple(c,0,0,rx*(1.28+Math.sin(t*1.7)*.02),.54,'rgba(246,194,139,.9)',2.2*u);
      ripple(c,0,0,rx*1.5,.22,'rgba(244,239,228,.75)',1.4*u);
    }
    c.save();c.globalAlpha=active?.3:.18;c.fillStyle='rgba(64,111,77,.6)';c.beginPath();c.ellipse(-rx*.05,ry*1.25,rx*.74,ry*.15,0,0,TAU);c.fill();c.restore();
    c.fillStyle='rgba(3,18,16,.42)';c.beginPath();c.ellipse(rx*.12,ry*.26,rx*1.04,ry*.86,0,0,TAU);c.fill();
    const pts=[];
    for(let i=0;i<11;i++){
      const a=i/11*TAU,q=.8+rnd(seed+i*3)*.32;
      pts.push([Math.cos(a)*rx*q,Math.sin(a)*ry*q]);
    }
    const p=smoothClosed(pts);
    const g=c.createLinearGradient(-rx,-ry,rx*.6,ry);
    g.addColorStop(0,'#7d9889');g.addColorStop(.25,'#536f64');g.addColorStop(.62,'#294b42');g.addColorStop(1,'#102d27');
    c.fillStyle=g;c.fill(p);c.strokeStyle='rgba(244,239,228,.34)';c.lineWidth=2.3*u;c.stroke(p);
    c.save();c.clip(p);
    for(let i=0;i<5;i++){
      const fx=(-.7+i*.34)*rx,fy=(-.42+(i%2)*.62)*ry;
      c.fillStyle=i%2?'rgba(255,246,218,.11)':'rgba(4,20,17,.2)';
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+rx*.56,fy-ry*.26);c.lineTo(fx+rx*.5,fy+ry*.34);c.closePath();c.fill();
    }
    c.strokeStyle='rgba(7,24,20,.48)';c.lineWidth=1.6*u;
    for(let i=0;i<2;i++){c.beginPath();c.moveTo((-0.32+i*.2)*rx,(-.28+i*.25)*ry);c.lineTo((-0.04+i*.25)*rx,(-.1+i*.14)*ry);c.lineTo((.18+i*.2)*rx,(-.3+i*.22)*ry);c.stroke()}
    c.fillStyle='rgba(8,27,23,.42)';c.beginPath();c.ellipse(rx*.18,ry*.5,rx*.8,ry*.26,0,0,TAU);c.fill();
    c.restore();
    mossClump(c,-rx*.26,-ry*.46,rx*.33,ry*.14,seed+20);
    c.strokeStyle=active?'rgba(255,231,180,.92)':'rgba(246,194,139,.38)';c.lineWidth=(active?2.6:1.4)*u;
    c.beginPath();c.arc(0,0,rx*.94,PI*1.05,PI*1.72);c.stroke();
    if(active){c.strokeStyle='rgba(246,194,139,.9)';c.lineWidth=2.6*u;c.stroke(p)}
    c.restore();
  }
  const stoneRects=[[0,398],[162,312],[322,342],[448,216],[604,248],[646,86]];
  function scene1(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,3,t);
    const cx=840*x,cy=355*y;
    for(let i=0;i<2;i++){
      const a=t*.15+i*PI+.4,px=cx+Math.cos(a)*270*x,py=cy+Math.sin(a)*198*y;
      const rot=Math.atan2(Math.cos(a)*198*y,-Math.sin(a)*270*x);
      koi(c,px,py,420*u,rot,i*2.7+.55,i,t,1);
      for(let j=1;j<=2;j++)ripple(c,px-Math.cos(rot)*(92+j*34)*u,py-Math.sin(rot)*(92+j*34)*u,(42+j*25)*u,.12/j,'rgba(244,239,228,.7)',(1.7-j*.22)*x);
    }
    pad(c,1128*x,310*y,112*u,.7,t,'#3e7565',true);
    pad(c,1010*x,586*y,88*u,1.2,t,'#31685a',false);
    pad(c,1182*x,530*y,72*u,2.1,t,'#467d6c',true);
    pad(c,672*x,610*y,62*u,2.7,t,'#306758',false);
    floatPetals(c,w,h,t,.47,.09,.96,.86,15,2);
    dragonfly(c,610*x,112*y,88*u,t,-.35);
    for(let i=0;i<4;i++)ripple(c,(690+i*128)*x,(170+(i%2)*385)*y,(28+i*8)*u,.14,'rgba(244,239,228,.66)',1.7*x);
  }
  function scene2(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,2,t);
    const fish=[[700,238,188,-.12],[888,495,212,.09],[1070,362,176,2.7]];
    fish.forEach((f,i)=>koi(c,f[0]*x,f[1]*y,f[2]*u,f[3]+Math.sin(t*.24+i)*.08,i*1.6,i,t,1));
    [
      [812,356,184,.44,'#3e7565',true],
      [1110,238,150,1.25,'#326a5c',false],
      [1096,536,104,2.1,'#467d6c',true],
      [582,555,86,2.75,'#2f6758',false]
    ].forEach((p,i)=>pad(c,p[0]*x+Math.sin(t*.2+i)*4*u,p[1]*y,p[2]*u,p[3],t,p[4],p[5]));
    floatPetals(c,w,h,t,.44,.1,.96,.86,13,5);
    dragonfly(c,1192*x,94*y,70*u,t,-.48);
    for(let i=0;i<5;i++)ripple(c,(580+i*142)*x,(110+(i%3)*170)*y,(20+i%4*8)*u,.15,'rgba(244,239,228,.65)',1.5*x);
  }
  function scene3(c,w,h,t,dt,still){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,2,t);
    const fx=feed.x*x,fy=feed.y*y;
    c.save();
    const pc=new Path2D();pc.ellipse(850*x,338*y,374*x,256*y,0,0,TAU);c.clip(pc);
    if(still)feed.fade=1;else feed.fade=Math.max(0,feed.fade-Math.max(0,dt||0)/5.5);
    if(feed.fade>0){
      const q=1-feed.fade;
      ripple(c,fx,fy,(30+q*126)*u,Math.min(1,feed.fade*1.4)+.1,C.gold,3*x);
      ripple(c,fx,fy,(52+q*162)*u,feed.fade*.48,'rgba(244,239,228,.86)',2*x);
      for(let i=0;i<14;i++){
        const a=i*2.399,r=(8+Math.sqrt(i)*12)*u,px=fx+Math.cos(a)*r,py=fy+Math.sin(a)*r*.72;
        c.fillStyle=i%3?'#f6c28b':'#fff2cf';c.beginPath();c.arc(px,py,(3.8+i%3)*u,0,TAU);c.fill();
      }
    }
    const bounds=[[744,284],[1016,250],[1058,486],[746,484]];
    fishState.forEach((f,i)=>{
      let tx,ty;
      if(feed.fade>0){
        const a=t*(.8+i*.08)+i*PI*.5,rr=136+i*28;
        tx=Math.max(610,Math.min(1120,feed.x+Math.cos(a)*rr));
        ty=Math.max(190,Math.min(548,feed.y+Math.sin(a)*rr*.72));
      }else{
        const a=t*.24+i*1.57;
        tx=Math.max(620,Math.min(1120,bounds[i][0]+Math.sin(a)*70));
        ty=Math.max(190,Math.min(545,bounds[i][1]+Math.cos(a)*52));
      }
      if(still){f.x=tx;f.y=ty;f.px=tx;f.py=ty;f.rot=Math.atan2(ty-f.py,tx-f.px)||f.rot}
      else{
        const k=Math.min(1,.028+(dt||0)*1.45);f.px=f.x;f.py=f.y;
        f.x+=(tx-f.x)*k;f.y+=(ty-f.y)*k;
        if(Math.hypot(f.x-f.px,f.y-f.py)>.4)f.rot=Math.atan2(f.y-f.py,f.x-f.px);
      }
      koi(c,f.x*x,f.y*y,(198+i*14)*u,f.rot,i*1.8+0.4,i,t,1);
      ripple(c,f.x*x,f.y*y,(58+i*9)*u,.11,'rgba(244,239,228,.68)',1.6*x);
    });
    const cursor=feed.focus?.88:.38;
    c.strokeStyle=C.gold;c.globalAlpha=cursor;c.lineWidth=2.6*x;
    c.beginPath();c.arc(fx,fy,25*u,0,TAU);c.stroke();
    c.beginPath();c.moveTo(fx-38*u,fy);c.lineTo(fx-17*u,fy);c.moveTo(fx+17*u,fy);c.lineTo(fx+38*u,fy);c.moveTo(fx,fy-38*u);c.lineTo(fx,fy-17*u);c.moveTo(fx,fy+17*u);c.lineTo(fx,fy+38*u);c.stroke();
    c.globalAlpha=1;c.restore();
    [
      [580,148,72,.5,'#3d7464',true],
      [1174,520,86,1.4,'#32695a',false],
      [640,585,62,2.2,'#447b6b',true],
      [1140,158,64,2.8,'#2e6557',false]
    ].forEach((p,i)=>pad(c,p[0]*x,p[1]*y,p[2]*u,p[3],t,p[4],p[5]));
    floatPetals(c,w,h,t,.44,.15,.96,.83,11,9);
  }
  function scene4(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,2,t);
    const cx=850*x,cy=338*y;
    koi(c,1090*x,206*y,220*u,-.2+Math.sin(t*.2)*.06,1.2,1,t,1);
    koi(c,660*x,548*y,250*u,.16+Math.sin(t*.22+1)*.06,3.4,3,t,1);
    [96,174,252,330].forEach((rr,i)=>{
      const r=(rr+Math.sin(t*.44-i*.5)*4)*u;
      ripple(c,cx,cy,r,.74-i*.1,'rgba(244,239,228,.86)',(5.2-i*.75)*x);
      ripple(c,cx,cy,r+9*u,.42-i*.06,C.gold,(2.3-i*.25)*x);
      const a=-2.25+i*.83+t*(.04+i*.015),px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;
      c.fillStyle=i%2?C.gold:C.cream;c.beginPath();c.arc(px,py,6.5*u,0,TAU);c.fill();
      c.strokeStyle='rgba(7,31,27,.6)';c.lineWidth=1.5*x;c.stroke();
      lotus(c,px,py,13*u,a+.6,t);
    });
    c.fillStyle='rgba(7,27,24,.28)';c.beginPath();c.arc(cx,cy,18*u,0,TAU);c.fill();
    c.fillStyle=C.gold;c.beginPath();c.arc(cx,cy,9*u,0,TAU);c.fill();
    c.fillStyle=C.cream;c.beginPath();c.arc(cx-2*x,cy-2*y,3.2*u,0,TAU);c.fill();
    [
      [542,132,80,.7,'#3d7464',true],[1160,535,88,1.3,'#346b5c',false],
      [690,590,62,2.2,'#43786a',false],[1180,330,64,2.7,'#326859',true]
    ].forEach((p,i)=>pad(c,p[0]*x,p[1]*y,p[2]*u,p[3],t,p[4],p[5]));
    floatPetals(c,w,h,t,.42,.12,.95,.88,12,13);
  }
  function underwaterPlants(c,w,h,t,xs,baseY,u){
    xs.forEach((px,i)=>{
      const base=baseY+rnd(i+5)*10*Y(h);
      const height=(150+rnd(i+21)*150)*Y(h);
      const sway=Math.sin(t*.6+i*.8)*10*u;
      for(let k=0;k<4;k++){
        const f=(k-1.5)*10;
        c.strokeStyle=k%2?'#3f7a5c':'#2d6651';c.lineWidth=(2.4-k*.25)*u;
        c.beginPath();c.moveTo(px*X(w)+f*X(w),base);
        c.bezierCurveTo(px*X(w)-14*X(w)+sway*.4,base-height*.42,px*X(w)+18*X(w)+sway,base-height*.74,px*X(w)+f*X(w)+sway,base-height);
        c.stroke();
        for(let j=0;j<4;j++){
          const q=.34+j*.17,lx=px*X(w)+sway*q+(j%2?12:-12)*X(w),ly=base-height*q;
          c.fillStyle=j%2?'#5c8c67':'#376e56';
          c.beginPath();c.ellipse(lx,ly,12*u,5*u,j%2?.55:-.55,0,TAU);c.fill();
        }
      }
    });
  }
  function scene5(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    let air=c.createLinearGradient(0,0,0,110*y);air.addColorStop(0,'#486e67');air.addColorStop(1,'#86ada1');
    c.fillStyle=air;c.fillRect(0,0,w,112*y);
    let water=c.createLinearGradient(0,104*y,0,h);water.addColorStop(0,'#3c8074');water.addColorStop(.34,'#275f55');water.addColorStop(.7,'#153f38');water.addColorStop(1,'#092521');
    c.fillStyle=water;c.fillRect(0,104*y,w,h-104*y);
    c.save();c.beginPath();c.rect(0,104*y,w,100*y);c.clip();caustics(c,w,h*.32,t,.9);c.restore();
    for(let i=0;i<7;i++){
      const bx=(476+i*118)*x,sw=Math.sin(t*.3+i)*14*x,tw=(38+i%3*15)*x;
      const sg=c.createLinearGradient(0,104*y,0,640*y);sg.addColorStop(0,i%2?'rgba(255,238,178,.17)':'rgba(255,246,210,.12)');sg.addColorStop(.55,'rgba(246,194,139,.065)');sg.addColorStop(1,'rgba(246,194,139,0)');
      c.fillStyle=sg;c.beginPath();c.moveTo(bx,104*y);c.lineTo(bx+tw,104*y);c.lineTo(bx+sw+tw*2.1,660*y);c.lineTo(bx+sw+tw*.72,660*y);c.closePath();c.fill();
    }
    for(let i=0;i<4;i++){
      const lx=(548+i*205)*x,ly=(110+i%2*5)*y,st=Math.sin(t*.31+i)*12*x;
      c.strokeStyle='rgba(62,111,82,.34)';c.lineWidth=(3-i*.2)*x;c.beginPath();c.moveTo(lx,ly);c.bezierCurveTo(lx+st,ly+150*y,lx-st*.7,ly+330*y,lx+st,642*y);c.stroke();
      c.fillStyle='rgba(15,53,43,.4)';c.beginPath();c.ellipse(lx,ly+8*y,52*x,12*y,-.05,0,TAU);c.fill();c.strokeStyle='rgba(246,194,139,.22)';c.lineWidth=1.4*x;c.stroke();
    }
    for(let row=0;row<2;row++){
      const pts=[];const yy=(104+row*8)*y;
      for(let i=0;i<=30;i++)pts.push([i/30*w,yy+Math.sin(i*.52+t*.7+row)*6*y]);
      curvePath(c,pts);c.strokeStyle=row?'rgba(255,242,205,.38)':'rgba(244,239,228,.56)';c.lineWidth=(row?2.4:4.2)*x;c.stroke();
    }
    underwaterPlants(c,w,h,t,[.56,.65,.74,.83,.92,1.02],642*y,u*.72);
    let bed=new Path2D();bed.moveTo(0,650*y);bed.bezierCurveTo(280*x,610*y,560*x,670*y,820*x,634*y);bed.bezierCurveTo(1010*x,608*y,1140*x,654*y,w,630*y);bed.lineTo(w,h);bed.lineTo(0,h);bed.closePath();
    const bgr=c.createLinearGradient(0,610*y,0,h);bgr.addColorStop(0,'#2c554a');bgr.addColorStop(.35,'#173d35');bgr.addColorStop(1,'#0a231f');c.fillStyle=bgr;c.fill(bed);
    for(let i=0;i<24;i++){
      const px=(.36+rnd(i+31)*.62)*w,py=(632+rnd(i+56)*62)*y,r=(5+rnd(i+77)*12)*u;
      c.fillStyle=i%3?'#496b5e':'#2f5449';c.beginPath();c.ellipse(px,py,r,r*.62,(i%5)*.4,0,TAU);c.fill();
      c.strokeStyle='rgba(236,229,205,.18)';c.lineWidth=x;c.stroke();
    }
    [[.48,610,70,36],[.72,592,76,34],[.96,608,88,38]].forEach((p,i)=>{
      bankRock(c,p[0]*w,p[1]*y,p[2]*u,p[3]*u,70+i*11);
    });
    underwaterPlants(c,w,h,t,[.47,.57,.68,.79,.9,1.01],648*y,u);
    for(let i=0;i<22;i++){
      const phase=(t*.12+rnd(i+90)*4)%1;
      const bx=(.43+rnd(i+120)*.55)*w+Math.sin(t*.7+i)*8*x,by=(648-phase*500)*y;
      const r=(3.2+rnd(i+140)*4.2)*u;
      c.strokeStyle='rgba(245,248,232,.42)';c.lineWidth=1.2*x;c.beginPath();c.arc(bx,by,r,0,TAU);c.stroke();
      c.fillStyle='rgba(255,251,236,.72)';c.beginPath();c.arc(bx-r*.25,by-r*.25,r*.23,0,TAU);c.fill();
    }
    [
      [832,236,254,.03,0,1],[1080,416,292,-.08,2,3],[752,556,266,.06,1,2]
    ].forEach((f,i)=>koiSide(c,f[0]*x+Math.sin(t*.34+i)*26*x,f[1]*y,f[2]*u,f[3]+Math.sin(t*.25+i)*.045,i*1.9,f[4],t,1));
    // solid earth cutaway left: supports the text without a floating panel
    const bankPts=new Path2D();bankPts.moveTo(0,0);bankPts.lineTo(512*x,0);bankPts.bezierCurveTo(497*x,112*y,479*x,188*y,478*x,264*y);bankPts.bezierCurveTo(476*x,356*y,499*x,414*y,478*x,506*y);bankPts.bezierCurveTo(470*x,586*y,490*x,658*y,440*x,720*y);bankPts.lineTo(0,720*y);bankPts.closePath();
    const eg=c.createLinearGradient(0,0,512*x,0);eg.addColorStop(0,'#102e29');eg.addColorStop(.72,'#143a34');eg.addColorStop(1,'#0b2723');
    c.fillStyle=eg;c.fill(bankPts);c.strokeStyle='rgba(246,194,139,.22)';c.lineWidth=2.2*x;c.stroke(bankPts);
    c.save();c.clip(bankPts);
    for(let i=0;i<7;i++){
      const yy=(64+i*84)*y,pts=[];
      for(let j=0;j<=12;j++)pts.push([j/12*512*x,yy+Math.sin(j*.62+i)*11*y]);
      curvePath(c,pts);c.strokeStyle=i%2?'rgba(246,194,139,.09)':'rgba(244,239,228,.055)';c.lineWidth=(1.4+i%3*.45)*x;c.stroke();
    }
    for(let i=0;i<16;i++){
      const px=(350+rnd(i+170)*148)*x,py=(80+rnd(i+200)*555)*y;
      c.fillStyle=i%3?'rgba(76,112,91,.28)':'rgba(7,27,23,.36)';c.beginPath();c.ellipse(px,py,(8+rnd(i+220)*18)*u,(4+rnd(i+230)*8)*u,i*.6,0,TAU);c.fill();
    }
    c.restore();
    [[452,104,38,23],[463,292,42,25],[448,466,40,24],[462,596,36,21]].forEach((r,i)=>bankRock(c,r[0]*x,r[1]*y,r[2]*u,r[3]*u,100+i*13));
    mossClump(c,476*x,68*y,34*u,15*u,51);
    mossClump(c,482*x,554*y,28*u,12*u,52);
  }
  function scene6(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,2,t);
    koi(c,728*x+Math.sin(t*.24)*24*x,574*y,206*u,Math.sin(t*.21)*.14,1.1,1,t,1);
    koi(c,1012*x+Math.sin(t*.26+2)*28*x,466*y,228*u,2.3+Math.sin(t*.19)*.08,3.3,3,t,1);
    [
      [552,126,74,.5,'#3d7464',true],[1178,492,88,1.4,'#32695a',false],
      [610,600,62,2.2,'#447b6b',false],[1160,144,68,2.8,'#2e6557',true]
    ].forEach((p,i)=>pad(c,p[0]*x,p[1]*y,p[2]*u,p[3],t,p[4],p[5]));
    stoneRects.forEach(([lx,ly],i)=>{
      stone(c,(430+lx+75)*x,(88+ly+56)*y,66*x,48*y,35+i*17,i===stones.i,t);
    });
    floatPetals(c,w,h,t,.42,.12,.95,.88,12,17);
  }
  function scene7(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,false);bank(c,w,h,1,t);bank(c,w,h,2,t);
    const fish=[
      [470,500,155,-.1,0],[630,456,210,-.16,1],[790,408,260,-.21,2],
      [955,344,320,-.24,3],[1112,270,360,-.27,4]
    ];
    fish.forEach((f,i)=>{
      const bob=Math.sin(t*.55+i)*4*u;
      koi(c,f[0]*x+Math.sin(t*.18+i*1.4)*10*u,f[1]*y+bob,f[2]*u,f[3]+Math.sin(t*.25+i)*.025,i*1.6+0.3,i,t,1);
      ripple(c,f[0]*x,f[1]*y+bob,f[2]*.43*u,.12,'rgba(244,239,228,.63)',1.6*x);
    });
    [
      [1218,596,62,.7,'#3e7565',false],[488,644,56,1.4,'#326a5c',true],
      [1188,470,66,2.1,'#43786a',false],[746,92,62,2.8,'#356c5e',true]
    ].forEach((p,i)=>pad(c,p[0]*x,p[1]*y,p[2]*u,p[3],t,p[4],p[5]));
    floatPetals(c,w,h,t,.43,.1,.95,.88,13,21);
  }
  function scene8(c,w,h,t){
    const x=X(w),y=Y(h),u=Math.min(x,y);
    pondBg(c,w,h,t,true);bank(c,w,h,1,t);
    const cx=938*x,cy=356*y,r=214*u;
    for(let i=0;i<3;i++)ripple(c,cx,cy,(r*(1.18+i*.16)+Math.sin(t*.42+i)*5*u),.28-i*.07,'rgba(246,194,139,.72)',(3.2-i*.55)*x);
    pad(c,cx,cy,r,.68,t,'#356d5d',false);
    c.save();c.translate(cx,cy);
    c.strokeStyle='rgba(255,245,214,.26)';c.lineWidth=2*x;
    for(let i=0;i<3;i++){
      const a=.72+i*2.05;c.beginPath();c.arc(0,0,r*.89,a,a+.72);c.stroke();
    }
    for(let i=0;i<3;i++){
      const dx=(-.35+i*.37)*r,dy=(-.25+i%2*.48)*r,dr=r*(.036+i*.012);
      c.fillStyle='rgba(245,251,241,.43)';c.beginPath();c.arc(dx,dy,dr,0,TAU);c.fill();
      c.strokeStyle='rgba(255,255,246,.76)';c.lineWidth=1.1*x;c.stroke();
      c.fillStyle='rgba(255,255,250,.9)';c.beginPath();c.arc(dx-dr*.26,dy-dr*.3,dr*.27,0,TAU);c.fill();
    }
    c.restore();
    floatPetals(c,w,h,t,.54,.13,.96,.88,10,29);
    for(let i=0;i<7;i++)ripple(c,(620+i%3*75)*x,(150+i*66)*y,(22+i%3*10)*u,.11,'rgba(246,194,139,.62)',1.4*x);
  }
  const scenes={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7,8:scene8};
  live.canvas('.kp-sheet',function(c,w,h,t,p,dt){
    if(!w||!h)return;const n=+c.canvas.dataset.scene;(scenes[n]||scene1)(c,w,h,t||0,dt||0,live.still());
  },{rest:5.6});

  const pond=document.getElementById('kpPond'),pn=document.getElementById('kpZoneName'),pr=document.getElementById('kpReturn'),prisk=document.getElementById('kpRisk'),pmix=document.getElementById('kpMix');
  const c3=document.querySelector('.kp-sheet[data-scene="3"]');
  function setZone(z){
    const q=zones[z];feed.zone=z;feed.fade=1;pn.textContent=q[0];pr.textContent=q[1].toFixed(1)+'%';prisk.textContent=q[2].toFixed(1);
    pmix.textContent='ตราสารหนี้ '+q[3][0]+'% · หุ้นคุณภาพ '+q[3][1]+'% · สินทรัพย์จริง '+q[3][2]+'%';
    if(live.still()&&c3)c3.redraw();live.say('จุดอาหาร'+q[0]+' ผลตอบแทนคาดหมาย '+q[1].toFixed(1)+' เปอร์เซ็นต์ ความเสี่ยง '+q[2].toFixed(1));
  }
  function placeFeed(nx,ny){
    const cx=Math.max(0,Math.min(1,nx)),cy=Math.max(0,Math.min(1,ny));
    feed.x=472+cx*758;feed.y=74+cy*522;setZone(cx<.34?0:cx<.68?1:2);
  }
  live.keep(pond);
  pond.addEventListener('pointermove',e=>{
    const r=pond.getBoundingClientRect();if(!r.width||!r.height)return;feed.x=472+(e.clientX-r.left)/r.width*758;feed.y=74+(e.clientY-r.top)/r.height*522;if(live.still()&&c3)c3.redraw();
  });
  pond.addEventListener('click',e=>{const r=pond.getBoundingClientRect();if(!r.width||!r.height)return;placeFeed((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)});
  pond.addEventListener('focus',()=>{feed.focus=true;if(live.still()&&c3)c3.redraw()});
  pond.addEventListener('blur',()=>{feed.focus=false;if(live.still()&&c3)c3.redraw()});
  pond.addEventListener('keydown',e=>{
    const step=48;let nx=(feed.x-472)/758,ny=(feed.y-74)/522;
    if(e.key==='ArrowLeft')nx-=step/758;else if(e.key==='ArrowRight')nx+=step/758;else if(e.key==='ArrowUp')ny-=step/522;else if(e.key==='ArrowDown')ny+=step/522;
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();placeFeed(nx,ny);return}
    if(/^Arrow/.test(e.key)){e.preventDefault();feed.x=472+Math.max(0,Math.min(1,nx))*758;feed.y=74+Math.max(0,Math.min(1,ny))*522;if(live.still()&&c3)c3.redraw()}
  });
  setZone(0);

  const stepName=document.getElementById('kpStepName'),stepText=document.getElementById('kpStepText'),c6=document.querySelector('.kp-sheet[data-scene="6"]');
  live.pick('#kpStones',i=>{
    stones.i=i;stepName.textContent=stoneData[i][0];stepText.textContent=stoneData[i][1];
    if(live.still()&&c6)c6.redraw();live.say(stoneData[i][0]+' '+stoneData[i][1]);
  },0);
}

`))
};
