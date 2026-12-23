// The Low Tide Bar: a midnight cocktail counter lit in brass, teal and wine.
import { shellCss, slide } from "./_shell.mjs";

const id = "cocktailbar", S = `[data-style="${id}"]`;
const BG = "#12100e", WOOD = "#2a211c", GOLD = "#c8963e", CREAM = "#e9d8b8", WINE = "#9c3848", TEAL = "#3b6064";
const INK = "#f3e8d3", MUTED = "#cdbb9f";
const N = 8, brand = "THE LOW TIDE BAR";
const foot = "ดื่มอย่างมีสติ · เมนูและตัวเลขทั้งหมดเป็นเรื่องสมมติ";

const menu = [
  ["ชายฝั่ง", "340", "coupe"],
  ["จันทร์กำมะหยี่", "380", "highball"],
  ["เที่ยงทอง", "360", "martini"],
  ["หมอกเกลือ", "390", "rocks"],
  ["ค่ำสีชาด", "370", "flute"],
];
const mixDefs = [
  ["ยินจิน", 35, "gin"],
  ["บิตเตอร์ส้ม", 12, "bitter"],
  ["เวอร์มูต์แดง", 18, "vermouth"],
  ["โซดาอบเชย", 35, "soda"],
];
const presets = [
  { name: "ชายฝั่ง", a: [30, 10, 16, 44] },
  { name: "จันทร์กำมะหยี่", a: [34, 6, 24, 26] },
  { name: "เที่ยงทอง", a: [24, 16, 14, 46] },
];
const rings = [
  { t: "17:00", n: 4, x: 445, y: 205, r: 38, story: "ไฟยังสว่าง แก้วแรกเป็นของคนที่เพิ่งเลิกงาน" },
  { t: "18:00", n: 7, x: 615, y: 210, r: 56, story: "เพื่อนเริ่มมาถึง เสียงแก้วกระทบกันเบาลง" },
  { t: "19:00", n: 10, x: 785, y: 195, r: 70, story: "ดนตรีค่อย ๆ ขยับ คนเริ่มคุยข้ามโต๊ะ" },
  { t: "20:00", n: 14, x: 965, y: 255, r: 82, story: "โต๊ะริมหน้าต่างเต็ม แสงทองทอดยาวถึงปลายบาร์" },
  { t: "21:00", n: 12, x: 1160, y: 160, r: 72, story: "บาร์เต็มจังหวะ มือคนผสมทำงานเป็นจังหวะเดียว" },
  { t: "22:00", n: 11, x: 550, y: 438, r: 66, story: "วงสนทนาหลักย้ายมาใกล้เคาน์เตอร์มากขึ้น" },
  { t: "23:00", n: 9, x: 735, y: 490, r: 58, story: "แก้วสุดท้ายของคืนนี้ถูกสั่งช้าลง" },
  { t: "00:00", n: 5, x: 930, y: 445, r: 42, story: "ไฟหรี่ลง เหลือเพียงคนที่ยังไม่รีบกลับ" },
];
const sales = [
  { name: "ยินจิน", value: 86, shape: "round", liquid: "#70989a" },
  { name: "เวอร์มูต์", value: 64, shape: "tall", liquid: "#7d2f3e" },
  { name: "บิตเตอร์", value: 51, shape: "square", liquid: "#a45928" },
  { name: "ไรย์", value: 47, shape: "square", liquid: "#8b522a" },
  { name: "อาร์มัก", value: 39, shape: "round", liquid: "#99703c" },
  { name: "โซดา", value: 112, shape: "syphon", liquid: "#9ec2bd" },
];
const iceInfo = [
  { name: "ก้อนใหญ่", time: "34 นาที", cls: "i1" },
  { name: "ทรงกลม", time: "28 นาที", cls: "i2" },
  { name: "แท่งยาว", time: "24 นาที", cls: "i3" },
  { name: "เกล็ดละเอียด", time: "6 นาที", cls: "i4" },
];
const anats = [
  ["ผิวน้ำมัน", "ต่อมเล็กเก็บกลิ่นส้ม"],
  ["เนื้อขาว", "รสขมน้อยกว่าเปลือกนอก"],
  ["เส้นใย", "ยึดน้ำมันไว้จนกว่าจะบิด"],
  ["รอยตัด", "เฉือนบางเพื่อคลี่เป็นริบบิ้น"],
];

const mixHtml = mixDefs.map(([name, v], i) => `<div class="cb-frow"><span class="cb-fname">${name}</span><div class="cb-track"><span class="cb-rail"><span class="cb-knob" id="cbK${i}"></span></span></div><output class="cb-amt" id="cbA${i}">${v} มล.</output></div>`).join("");
const presetHtml = presets.map((p, i) => `<button class="cb-preset" type="button">${p.name}</button>`).join("");
const menuHtml = menu.map(([n, p], i) => `<div class="cb-menu-item m${i}" data-animate><span>${n}</span><b>${p}</b></div>`).join("");
const iceHtml = iceInfo.map((x, i) => `<div class="cb-ice-info ${x.cls}"><span>${x.name}</span><b>${x.time}</b></div>`).join("");
const saleHtml = sales.map((x, i) => `<div class="cb-sale s${i}"><span>${x.name}</span><b>${x.value}<small> ขวด</small></b></div>`).join("");
const ringHtml = rings.map((x, i) => `<button type="button" class="cb-ring" style="left:${x.x - x.r}px;top:${x.y - x.r}px;width:${x.r * 2}px;height:${x.r * 2}px" aria-label="${x.t} · ${x.n} แก้ว"><span>${x.t}</span></button>`).join("");
const anatHtml = anats.map(([b, d], i) => `<div class="cb-anat a${i}" data-animate><b>${b}</b><span>${d}</span></div>`).join("");

const s = (n, section, body) => slide({
  cls: `cb cb-${n}`,
  brand,
  section,
  foot,
  n,
  total: N,
  back: `<canvas class="cb-stage" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

export default {
  id,
  name: "The Low Tide Bar",
  category: "food",
  register: "luxury",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Fahkwang:wght@300;400;500&family=Gwendolyn:wght@400&display=swap",
  icons: [["wine", "thin"]],
  routing: {
    useWhen: "บาร์ค็อกเทลโรงแรม ร้านอาหารค่ำ เมนูเครื่องดื่มร่วมสมัย และเรื่องเล่าเชิง experiential ที่ต้องชวนดูใกล้",
    fonts: "Gwendolyn EN · Fahkwang TH",
    grammar: "แสงหลังเคาน์เตอร์เป็นแหล่งกำเนิด แก้วและโลหะมีขอบสะท้อน ข้อความอยู่บนพื้นที่เรียบของบาร์และป้ายกำกับ ตัวเลขทุกชุดมาจากสูตรเดียวกัน",
    avoid: "งานราชการ ตารางหนาแน่น ภาพถ่ายสีขาวจัด และข้อความยาวกว่า 45 คำ",
  },
  css: shellCss(id, {
    a1: GOLD, a2: WINE, a3: TEAL, bg0: BG, bg1: WOOD, ink: INK, muted: MUTED,
    line: "rgba(200,150,62,.34)", soft: "#221b17",
  }, {
    display: '"Fahkwang", "Leelawadee UI", sans-serif',
    sans: '"Fahkwang", "Leelawadee UI", sans-serif',
    stage: 660,
  }) + String.raw`
${S} .slide{background:${BG};color:${INK};overflow:hidden}
${S} .cb-stage{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:1}
html${S}${S} .header{left:56px;top:28px;z-index:4;gap:10px}
${S} .mark{width:28px;height:28px;border-radius:50%;background:${GOLD};border:2px solid ${CREAM};box-shadow:0 0 0 4px rgba(200,150,62,.16)}
${S} .brand-text strong{font:500 15px/1.4 "Fahkwang", sans-serif;letter-spacing:.03em;color:${INK}}
${S} .brand-text span{font:400 15px/1.4 "Fahkwang", sans-serif;color:${MUTED}}
html${S}${S} .footer{left:56px;right:56px;bottom:0;width:auto;height:60px;margin:0;padding:0;border-top:1px solid rgba(200,150,62,.42);background:linear-gradient(90deg,rgba(18,16,14,.94) 0 42%,rgba(18,16,14,.56) 58%,rgba(18,16,14,.94));color:#e2d1b7;font:400 15px/1.4 "Fahkwang", sans-serif;justify-content:space-between;gap:20px;z-index:4}
html${S}${S} .footer span:last-child{font-family:"Fahkwang",sans-serif;letter-spacing:.03em}
${S} h1{font:300 104px/1.34 "Fahkwang", sans-serif;letter-spacing:-.02em;color:${INK}}
${S} h2{font:300 50px/1.34 "Fahkwang", sans-serif;letter-spacing:-.015em;color:${INK}}
${S} p{font:400 19px/1.56 "Fahkwang", sans-serif;color:#ddcab0}
${S} strong{font-weight:500;color:${INK}}
${S} .cb-en{display:block;font:500 21px/1.2 "Fahkwang", sans-serif;letter-spacing:.04em;color:${GOLD}}
@keyframes cbRise{from{opacity:0;transform:translateY(30px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:cbRise .92s cubic-bezier(.18,.74,.22,1) both}
${S} .slide.active [data-words] .w{animation:cbRise .9s cubic-bezier(.18,.74,.22,1) both}
${S} :is(.cb-knob,.cb-preset,.cb-ring):focus-visible{outline:3px solid #fff7e9;outline-offset:4px}

/* shared title rhythm */
${S} .cb-cover{left:56px;top:96px;width:505px}
html${S}${S} .cb-cover h1{margin-top:10px;font-size:94px}
${S} .cb-cover p{margin-top:16px;width:430px;font-size:20px}
${S} .cb-title{left:56px;top:88px;width:350px}
${S} .cb-title h2{margin-top:6px;font-size:46px}
${S} .cb-title p{margin-top:10px;width:330px;font-size:18px}

/* 1 cover */
${S} .cb-1 .cb-cover p{max-width:410px}

/* 2 menu */
${S} .cb-menus{left:0;top:0;width:1280px;height:660px}
${S} .cb-menu-item{position:absolute;top:566px;width:148px;text-align:center;font:400 17px/1.3 "Fahkwang", sans-serif;color:#fffdf8;text-shadow:0 1px 4px rgba(7,5,4,.88)}
${S} .cb-menu-item span{display:block;white-space:nowrap}
${S} .cb-menu-item b{display:block;margin-top:2px;font:500 22px/1.25 "Fahkwang",sans-serif;color:#e8be73;letter-spacing:.02em}
${S} .cb-menu-item.m0{left:371px}${S} .cb-menu-item.m1{left:528px}${S} .cb-menu-item.m2{left:686px}${S} .cb-menu-item.m3{left:846px}${S} .cb-menu-item.m4{left:1006px}

/* 3 mix */
${S} .cb-3 .cb-title{width:500px}
${S} .cb-strength{right:auto;left:576px;top:82px;width:210px;text-align:left}
${S} .cb-strength > span{display:block;font:400 16px/1.4 "Fahkwang",sans-serif;color:${MUTED}}
${S} .cb-strength .cb-abv{display:flex;align-items:baseline;gap:7px;margin:0;font:300 34px/1.2 "Fahkwang",sans-serif;color:${GOLD};white-space:nowrap}
${S} .cb-strength .cb-abv small{font:300 34px/1.2 "Fahkwang",sans-serif;color:${CREAM}}
${S} .cb-strength p{display:block;margin-top:5px;padding:6px 0 0;border-top:1px solid ${GOLD};font:500 18px/1.4 "Fahkwang",sans-serif;color:${INK}}
${S} .cb-faders{left:56px;top:308px;width:430px;display:grid;gap:6px}
${S} .cb-frow{display:grid;grid-template-columns:92px 212px 84px;align-items:center;gap:10px;height:46px}
${S} .cb-fname{font:400 16px/1.4 "Fahkwang",sans-serif;color:${INK};white-space:nowrap}
${S} .cb-track{position:relative;height:44px;padding:0 22px;box-sizing:border-box}
${S} .cb-rail{position:relative;display:block;height:44px}
${S} .cb-rail::before{content:"";position:absolute;left:0;right:0;top:21px;height:2px;background:linear-gradient(90deg,${TEAL},${GOLD})}
${S} .cb-knob{position:absolute;left:var(--p,0%);top:0;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:${GOLD};border:3px solid ${CREAM};box-sizing:border-box;box-shadow:0 5px 12px rgba(0,0,0,.56),inset 0 0 0 3px ${WOOD};cursor:grab;z-index:2}
${S} .cb-knob:active{cursor:grabbing}
${S} .cb-amt{font:400 16px/1.4 "Fahkwang",sans-serif;color:${CREAM};text-align:right;white-space:nowrap}
${S} .cb-presets{left:56px;top:532px;width:430px;display:flex;gap:8px}
${S} .cb-preset{height:46px;min-width:44px;flex:1;border:1px solid #765b32;background:#231b16;color:${CREAM};font:500 15px/1.2 "Fahkwang",sans-serif;padding:0 8px;cursor:pointer}
${S} .cb-preset[aria-pressed="true"]{background:${GOLD};border-color:${CREAM};color:#1a130f}
${S} .cb-radar{left:490px;top:330px;width:260px;height:260px}
${S} .cb-radar svg{display:block;width:100%;height:100%}
${S} .cb-radar text{font-family:"Fahkwang",sans-serif;font-weight:500}

/* 4 ice */
${S} .cb-4 .cb-title{left:742px;width:482px;text-align:right}
${S} .cb-4 .cb-title p{margin-left:auto;width:400px}
${S} .cb-ices{left:0;top:0;width:1280px;height:660px}
${S} .cb-ice-info{position:absolute;top:566px;width:235px;text-align:center;color:${INK}}
${S} .cb-ice-info span{display:block;font:400 17px/1.35 "Fahkwang",sans-serif}
${S} .cb-ice-info b{display:block;margin-top:2px;font:400 28px/1.25 "Fahkwang",sans-serif;color:${GOLD}}
${S} .cb-ice-info.i1{left:62px}${S} .cb-ice-info.i2{left:338px}${S} .cb-ice-info.i3{left:612px}${S} .cb-ice-info.i4{left:914px}

/* 5 shelf */
${S} .cb-5 .cb-title{width:335px}
${S} .cb-sales{left:0;top:0;width:1280px;height:660px}
${S} .cb-sale{position:absolute;top:566px;width:118px;text-align:center;color:${INK}}
${S} .cb-sale span{display:block;font:400 16px/1.3 "Fahkwang",sans-serif;white-space:nowrap}
${S} .cb-sale b{display:block;margin-top:2px;font:400 28px/1.15 "Fahkwang",sans-serif;color:${GOLD}}
${S} .cb-sale small{font:400 15px/1.3 "Fahkwang",sans-serif;color:${CREAM}}
${S} .cb-sale.s0{left:411px}${S} .cb-sale.s1{left:535px}${S} .cb-sale.s2{left:659px}${S} .cb-sale.s3{left:783px}${S} .cb-sale.s4{left:907px}${S} .cb-sale.s5{left:1031px}

/* 6 rings */
${S} .cb-ringhead{left:56px;top:78px;width:315px}
${S} .cb-ringhead h2{margin-top:6px;font-size:46px}
${S} .cb-ringhead p{margin-top:8px;font-size:18px;width:300px}
${S} .cb-ringcopy{left:56px;top:318px;width:315px}
${S} .cb-ringcopy .cb-klabel{display:block;font:400 15px/1.4 "Fahkwang",sans-serif;color:${MUTED}}
${S} .cb-hour{display:block;margin-top:2px;font:300 88px/1.12 "Gwendolyn","Fahkwang",sans-serif;color:${GOLD};white-space:nowrap;letter-spacing:.01em}
${S} .cb-count{display:block;margin-top:2px;font:500 25px/1.35 "Fahkwang",sans-serif;color:${INK}}
${S} .cb-ringstory{margin-top:8px;font:400 18px/1.55 "Fahkwang",sans-serif;color:#dfceb3}
${S} .cb-rings{left:0;top:0;width:1280px;height:660px}
${S} .cb-ring{position:absolute;border:0;padding:0;border-radius:50%;background:transparent;color:${CREAM};font:500 16px/1 "Fahkwang",sans-serif;display:grid;place-items:center;cursor:pointer;z-index:2}
${S} .cb-ring span{pointer-events:none}
${S} .cb-ring[aria-pressed="true"]{box-shadow:0 0 0 3px rgba(233,216,184,.9),0 0 0 7px rgba(200,150,62,.24);color:#fff5df}
${S} .cb-ring:hover{color:#fff5df}

/* 7 peel */
${S} .cb-peel-head{right:56px;top:74px;width:470px;text-align:right}
${S} .cb-peel-head h2{margin-top:5px;font-size:46px}
${S} .cb-peel-head p{margin:8px 0 0 auto;width:350px;font-size:18px}
${S} .cb-anats{right:56px;top:294px;width:292px;display:grid;gap:12px}
${S} .cb-anat{position:relative;padding-left:24px;min-height:48px}
${S} .cb-anat::before{content:"";position:absolute;left:0;top:9px;width:9px;height:9px;border-radius:50%;background:${GOLD};box-shadow:0 0 0 4px rgba(200,150,62,.18)}
${S} .cb-anat b{display:block;font:500 18px/1.3 "Fahkwang",sans-serif;color:${INK}}
${S} .cb-anat span{display:block;margin-top:2px;font:400 16px/1.4 "Fahkwang",sans-serif;color:#d8c6aa}

/* 8 close */
${S} .cb-close{right:56px;top:78px;width:500px;text-align:right}
html${S}${S} .cb-close h1{margin-top:8px;font-size:90px}
${S} .cb-close p{margin:14px 0 0 auto;width:410px;font-size:19px}
${S} .cb-bill{left:842px;top:476px;width:326px;min-height:154px;padding:13px 16px 12px;background:${CREAM};color:#221911;box-shadow:0 13px 28px rgba(0,0,0,.46);transform:rotate(-1.5deg);font-family:"Fahkwang",sans-serif}
${S} .cb-bill-en{display:block;font:500 17px/1.2 "Fahkwang",sans-serif;letter-spacing:.02em;color:#6e4a21}
${S} .cb-billrow{display:flex;justify-content:space-between;gap:12px;margin-top:6px;font:400 15px/1.38 "Fahkwang",sans-serif}
${S} .cb-billrow span:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}
${S} .cb-billtotal{display:flex;justify-content:space-between;align-items:baseline;margin-top:5px;padding-top:5px;border-top:1px solid rgba(42,33,28,.42);font:500 16px/1.3 "Fahkwang",sans-serif}
${S} .cb-billtotal b{font:500 32px/1.1 "Fahkwang",sans-serif;white-space:nowrap}
${S} .cb-bill small{display:block;margin-top:5px;font:400 14px/1.35 "Fahkwang",sans-serif;color:#604a34}
${S} .cb-bill::after{content:"";position:absolute;right:0;top:0;width:24px;height:24px;background:#c7b28c;clip-path:polygon(0 0,100% 0,100% 100%)}

@media(max-width:720px){
  ${S} .slide{display:grid;padding:0;overflow:visible}
  ${S} .cb-stage{position:relative;width:100%;height:250px;order:0}
  html${S}${S}${S} .header{position:relative;inset:auto;width:auto;height:auto;transform:none;padding:14px 22px 10px;background:${BG}}
  ${S} .content{position:relative!important;inset:auto!important;height:auto!important;display:flex;flex-direction:column;align-items:stretch;padding:0}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;padding:12px 22px}
  html${S}${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;background:${BG};flex-wrap:wrap;justify-content:space-between;gap:6px 14px;font-size:13px}
  ${S} h1{font-size:46px!important}${S} h2{font-size:34px!important}
  ${S} .content p{width:auto!important;max-width:100%!important}
  ${S} .cb-en{font-size:18px}
  ${S} .cb-cover,.cb-title,.cb-ringhead,.cb-ringcopy,.cb-peel-head,.cb-close,.cb-strength{width:auto!important;text-align:left!important}
  ${S} .cb-cover h1{font-size:48px!important}
  ${S} .cb-close h1{font-size:44px!important}
  ${S} .cb-strength .cb-abv{font-size:34px}
  ${S} .cb-menus,.cb-ices,.cb-sales,.cb-rings{display:grid!important;gap:10px;width:auto!important;height:auto!important;padding:10px 22px 18px!important}
  ${S} .cb-menus{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .cb-ices{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .cb-sales{grid-template-columns:repeat(3,minmax(0,1fr))}
  ${S} :is(.cb-menu-item,.cb-ice-info,.cb-sale){position:relative!important;left:auto!important;top:auto!important;width:auto!important;text-align:left}
  ${S} .cb-menu-item{font-size:17px}
  ${S} .cb-menu-item span,.cb-sale span{white-space:normal}
  ${S} .cb-rings{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
  ${S} .cb-ring{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:58px!important;border-radius:14px;background:#231b16;border:1px solid #765b32}
  ${S} .cb-faders{width:auto!important;padding:8px 22px 12px!important;gap:5px}
  ${S} .cb-frow{grid-template-columns:88px minmax(0,1fr) 62px;gap:8px}
  ${S} .cb-presets{width:auto!important;padding:10px 22px!important;flex-wrap:wrap}
  ${S} .cb-preset{min-height:46px}
  ${S} .cb-radar{width:270px!important;margin:4px auto 10px;padding:0!important}
  ${S} .cb-anats{width:auto!important;padding:8px 22px 16px!important;gap:10px}
  ${S} .cb-bill{width:auto!important;margin:12px 22px 18px!important;padding:13px 16px!important;transform:none}
}
`,
  slides: [
    s(1, "ค็อกเทลริมน้ำค่ำนี้", `
      <div class="cb-cover">
        <span class="cb-en" data-animate>MIDNIGHT · 01</span>
        <h1 data-words>คืนนี้<br>ช้าเพียงพอ</h1>
        <p data-animate>ห้าแก้วจากแสงทองและน้ำลงช้า เสิร์ฟในบาร์เล็ก ๆ ริมท่า ก่อนคืนจะยาวขึ้น</p>
      </div>`),
    s(2, "ห้าแก้วจากแสงริมท่า", `
      <div class="cb-title">
        <span class="cb-en" data-animate>THE FIVE · 02</span>
        <h2 data-words>ห้าแก้ว<br>จากแสงริมท่า</h2>
        <p data-animate>แต่ละแก้วรับไฟคนละสี ตั้งแต่ทองอ่อนจนถึงแดงชาด</p>
      </div>
      <div class="cb-menus">${menuHtml}</div>`),
    s(3, "ผสมแก้วของคืนนี้", `
      <div class="cb-title">
        <span class="cb-en" data-animate>THE BUILD · 03</span>
        <h2 data-words>เทชั้นเดียว<br>ให้รสเปลี่ยน</h2>
        <p data-animate>สี่ส่วน สี่จังหวะ ขยับแล้วเห็นทั้งสี ความแรง และสมดุลในแก้ว</p>
      </div>
      <div class="cb-strength" data-animate>
        <span>ความแรงประมาณ</span>
        <b class="cb-abv"><span id="cbAbv">17.1</span><small>%</small></b>
        <p id="cbStrengthWord">กลาง · ชายฝั่ง</p>
      </div>
      <div class="cb-faders" id="cbFaders">${mixHtml}</div>
      <div class="cb-presets" id="cbPresets">${presetHtml}</div>
      <div class="cb-radar" id="cbRadarWrap" aria-label="แผนภูมิรสชาติ">
        <svg viewBox="0 0 280 270" role="img" aria-label="สมดุลรสชาติของสูตรผสม">
          <g fill="none" stroke="#7d694c" stroke-width="1.2">
            <polygon points="140,63 208,110 182,190 98,190 72,110"/>
            <polygon points="140,99 174,123 161,163 119,163 106,123"/>
            <polygon points="140,135 140,63 208,110 182,190 98,190 72,110" opacity=".32"/>
            <line x1="140" y1="135" x2="140" y2="63"/><line x1="140" y1="135" x2="208" y2="110"/><line x1="140" y1="135" x2="182" y2="190"/><line x1="140" y1="135" x2="98" y2="190"/><line x1="140" y1="135" x2="72" y2="110"/>
          </g>
          <polygon id="cbRadarShape" points="140,135 140,135 140,135 140,135 140,135" fill="rgba(200,150,62,.46)" stroke="#f1d79c" stroke-width="2.4"/>
          <g fill="#ead7b8" font-size="17" text-anchor="middle">
            <text x="140" y="24">หวาน</text><text x="246" y="103">เปรี้ยว</text><text x="205" y="221">ขม</text><text x="77" y="221">หอม</text><text x="34" y="103">เนื้อ</text>
          </g>
        </svg>
      </div>`),
    s(4, "น้ำแข็งสี่แบบ", `
      <div class="cb-title">
        <span class="cb-en" data-animate>ICE STUDY · 04</span>
        <h2 data-words>น้ำแข็งสี่แบบ<br>ละลายไม่พร้อมกัน</h2>
        <p data-animate>เนื้อแก้วคนละแบบ จึงปล่อยน้ำออกมาคนละจังหวะ</p>
      </div>
      <div class="cb-ices">${iceHtml}</div>`),
    s(5, "ชั้นขวดหลังบาร์", `
      <div class="cb-title">
        <span class="cb-en" data-animate>BACK BAR · 05</span>
        <h2 data-words>ขวดที่ขายดี<br>บอกคืนนี้</h2>
        <p data-animate>ความสูงของขวดคือจำนวนที่ขายได้ในคืนเดียว</p>
      </div>
      <div class="cb-sales">${saleHtml}</div>`),
    s(6, "แปดวงบนเคาน์เตอร์", `
      <div class="cb-ringhead">
        <span class="cb-en" data-animate>RING MARKS · 06</span>
        <h2 data-words>แปดวง<br>หนึ่งคืน</h2>
        <p data-animate>วงน้ำบนหินขัดคือร่องรอยของทุกชั่วโมงที่ผ่านไป</p>
      </div>
      <div class="cb-ringcopy" data-animate>
        <span class="cb-klabel">ชั่วโมงที่เลือก</span>
        <b class="cb-hour" id="cbHour">20:00</b>
        <span class="cb-count" id="cbCount">14 แก้ว</span>
        <p class="cb-ringstory" id="cbRingStory">โต๊ะริมหน้าต่างเต็ม แสงทองทอดยาวถึงปลายบาร์</p>
      </div>
      <div class="cb-rings" id="cbRings">${ringHtml}</div>`),
    s(7, "anatomy ของเปลือกส้ม", `
      <div class="cb-peel-head">
        <span class="cb-en" data-animate>ONE TWIST · 07</span>
        <h2 data-words>เปลือกเดียว<br>เปลี่ยนทิศกลิ่น</h2>
        <p data-animate>ผิวส้มหนึ่งเส้นเก็บกลิ่นไว้ทั้งแก้ว จนกว่ามือจะบิดมัน</p>
      </div>
      <div class="cb-anats">${anatHtml}</div>`),
    s(8, "ปิดคืนที่ปลายบาร์", `
      <div class="cb-close">
        <span class="cb-en" data-animate>LAST CALL · 08</span>
        <h1 data-words>เช้าวันถัดไป<br>แก้วยังเย็น</h1>
        <p data-animate>ดื่มอย่างมีสติ กลับบ้านอย่างปลอดภัย แล้วเรื่องเล่าจะรออยู่ที่เดิม</p>
      </div>
      <div class="cb-bill" data-animate>
        <span class="cb-bill-en">THE LOW TIDE BAR</span>
        <div class="cb-billrow"><span>ค็อกเทล 4 แก้ว</span><span>1,180</span></div>
        <div class="cb-billrow"><span>น้ำดื่ม 2 แก้ว</span><span>300</span></div>
        <div class="cb-billtotal"><span>รวม</span><b>1,480</b></div>
        <small>ยอดจำลอง · ไม่ใช่เงินจริง</small>
      </div>`),
  ].join(""),
  script: String.raw`const t=(()=>{const t=document.documentElement,o=matchMedia("(prefers-reduced-motion:reduce)"),r=()=>o.matches||"light"===t.dataset.motion||t.hasAttribute("data-static"),e=matchMedia("screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px)"),l=[],a=new Set,n=new IntersectionObserver(t=>{for(const o of t)o.isIntersecting?a.add(o.target):a.delete(o.target);d()}),s=o=>a.has(o.el)&&(e.matches||o.slide.classList.contains("active")||t.dataset.engine?.startsWith("scroll"));let i=0,c=0;function b(t){i=0;const o=Math.max(0,Math.min(50,t-c));c=t;let e=!1;for(const t of l)t.on&&t.frame&&!r()&&(t.t+=o/1e3,t.frame(t.el,t.t,o/1e3),e=!0);e&&!document.hidden&&(i=requestAnimationFrame(b))}function d(){for(const t of l){const o=t.on;t.on=s(t),t.on&&!o&&(t.t=0,t.enter?.(t.el),t.frame&&!r()&&t.frame(t.el,0,0)),!t.on&&o&&t.leave?.(t.el);const e=r()||!t.on;t.frame&&e&&!t.rested&&t.frame(t.el,t.rest,0),t.rested=e}i||document.hidden||r()||!l.some(t=>t.on&&t.frame)||(c=performance.now(),i=requestAnimationFrame(b))}const f=new MutationObserver(d);function g(t,o){for(const r of"string"==typeof t?document.querySelectorAll(t):[t]){const t={el:r,slide:r.closest(".slide"),t:0,rest:o.rest??4,on:!1,...o};l.push(t),n.observe(r)}d()}function p(t){t.dataset.noHud="",t.style.touchAction="pan-y";for(const o of["touchstart","touchend"])t.addEventListener(o,t=>t.stopPropagation(),{passive:!0});t.addEventListener("keydown",t=>{/^(Arrow|Home|End| |Enter)/.test(t.key)&&t.stopPropagation()})}return f.observe(t,{attributes:!0,attributeFilter:["data-motion","data-static","data-engine"]}),document.querySelectorAll(".slide").forEach(t=>f.observe(t,{attributes:!0,attributeFilter:["class"]})),o.addEventListener("change",d),e.addEventListener("change",d),document.addEventListener("visibilitychange",d),{scene:g,canvas:function(t,o,e={}){for(const l of document.querySelectorAll(t)){const t=l.getContext("2d"),a={x:0,y:0,on:!1};let n=0,s=0,i=e.rest??4;const c=(r,e)=>{n&&s&&(i=r,t.setTransform(l.width/n,0,0,l.height/s,0,0),t.clearRect(0,0,n,s),o(t,n,s,r,a,e))};new ResizeObserver(()=>{n=l.clientWidth,s=l.clientHeight;const t=Math.min(2,devicePixelRatio*Math.max(1,l.getBoundingClientRect().width/(n||1)));l.width=Math.round(n*t),l.height=Math.round(s*t),c(i,0)}).observe(l);const b=t=>{const o=l.getBoundingClientRect();o.width&&o.height&&n&&(a.x=(t.clientX-o.left)*n/o.width,a.y=(t.clientY-o.top)*s/o.height,a.on=!0,r()&&c(e.rest??4,0))};l.addEventListener("pointermove",b),l.addEventListener("pointerdown",b),l.addEventListener("pointerleave",()=>{a.on=!1,r()&&c(e.rest??4,0)}),g(l,{rest:e.rest,enter:e.enter,leave:e.leave,frame:(t,o,r)=>c(o,r)}),l.redraw=()=>c(i,0)}},drag:function(t,o){"string"==typeof t&&(t=document.querySelector(t));const{min:r=0,max:e=100,step:l=1,axis:a="x",text:n=t=>String(t)}=o;let s;p(t),"x"!==a&&(t.style.touchAction="none"),t.tabIndex=0,t.setAttribute("role","slider"),t.setAttribute("aria-label",o.label),t.setAttribute("aria-valuemin",r),t.setAttribute("aria-valuemax",e),"y"===a&&t.setAttribute("aria-orientation","vertical");const i=(a,i)=>{Number.isFinite(a)&&(a=+(a=Math.min(e,Math.max(r,r+Math.round((a-r)/l)*l))).toFixed(4))!==s&&(s=a,t.setAttribute("aria-valuenow",s),t.setAttribute("aria-valuetext",n(s)),o.input(s,!!i))},c=l=>{const n=("turn"===a?t:o.track??t.parentElement).getBoundingClientRect();if("turn"===a){const t=(180*Math.atan2(l.clientX-n.left-n.width/2,-(l.clientY-n.top-n.height/2))/Math.PI+360)%360,a=o.from??225,s=o.sweep??270;let i=(t-a+360)%360;return i>s&&(i=i>s+(360-s)/2?0:s),r+i/s*(e-r)}const s="x"===a?(l.clientX-n.left)/n.width:1-(l.clientY-n.top)/n.height;return r+s*(e-r)};let b=!1;const d="turn"===a?t:o.track??t;d!==t&&(p(d),d.style.touchAction="x"===a?"pan-y":"none"),d.addEventListener("pointerdown",o=>{o.button||(b=!0,d.setPointerCapture(o.pointerId),t.focus({preventScroll:!0}),i(c(o)))}),d.addEventListener("pointermove",t=>{b&&i(c(t))});for(const t of["pointerup","pointercancel"])d.addEventListener(t,()=>b=!1);return t.addEventListener("keydown",t=>{const o=(e-r)/10,a={ArrowRight:l,ArrowUp:l,ArrowLeft:-l,ArrowDown:-l,PageUp:o,PageDown:-o}[t.key];a?(t.preventDefault(),t.stopPropagation(),i(s+a)):"Home"!==t.key&&"End"!==t.key||(t.preventDefault(),t.stopPropagation(),i("Home"===t.key?r:e))}),i(o.value??r,!0),{set:i,get value(){return s}}},pick:function(t,o,r=0){"string"==typeof t&&(t=document.querySelector(t)),p(t);const e=[...t.querySelectorAll("button")],l=t=>{e.forEach((o,r)=>o.setAttribute("aria-pressed",r===t)),o(t,e[t])};return e.forEach((t,o)=>{t.type="button",t.addEventListener("click",()=>l(o)),t.addEventListener("keydown",t=>{const r={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(r){t.preventDefault();const a=(o+r+e.length)%e.length;e[a].focus(),l(a)}})}),l(r),l},keep:p,say:t=>{document.getElementById("sr-status").textContent=t},still:r,rand:(t=1)=>()=>(t=16807*t%2147483647)/2147483647,mix:(t,o,r)=>t+(o-t)*r,ease:t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3)}})();{const U=2*Math.PI,O=function(t){if(t.bp)return t;const o={bp:"beginPath",cp:"closePath",mv:"moveTo",ln:"lineTo",qc:"quadraticCurveTo",bc:"bezierCurveTo",ac:"arc",at:"arcTo",el:"ellipse",rc:"rect",fr:"fillRect",fi:"fill",sk:"stroke",cl:"clip",sv:"save",rs:"restore",tr:"translate",sc:"scale",rt:"rotate",lg:"createLinearGradient",rg:"createRadialGradient"};for(const r in o)t[r]=t[o[r]];return t},X=(t,o,r)=>Math.max(o,Math.min(r,t)),z=t.rand(71),G=Array.from({length:38},()=>({x:1280*z(),y:40+520*z(),r:.7+2.1*z(),p:6*z(),a:.08+.22*z()})),j=Array.from({length:26},()=>({x:z(),y:z(),r:.8+2.2*z(),p:6*z(),s:.07+.16*z()})),K=Array.from({length:48},()=>({y:z(),x:180*z(),l:180+420*z(),c:z(),p:6*z()})),N=Array.from({length:68},()=>({u:z(),q:z(),r:.7+1.7*z(),p:6*z()})),J=Array.from({length:28},()=>({u:z(),q:z(),l:4+12*z(),p:6*z()})),Q=Array.from({length:28},()=>({u:z(),dx:32*(z()-.5),dy:28*(z()-.5),sp:.5+1.5*z(),r:.9+1.8*z(),p:6*z()})),V=Array.from({length:44},()=>({x:z(),y:z(),s:.55+.8*z(),a:z()*U,p:6*z()})),Z=[{t:"17:00",n:4,x:445,y:205,r:38,story:"ไฟยังสว่าง แก้วแรกเป็นของคนที่เพิ่งเลิกงาน"},{t:"18:00",n:7,x:615,y:210,r:56,story:"เพื่อนเริ่มมาถึง เสียงแก้วกระทบกันเบาลง"},{t:"19:00",n:10,x:785,y:195,r:70,story:"ดนตรีค่อย ๆ ขยับ คนเริ่มคุยข้ามโต๊ะ"},{t:"20:00",n:14,x:965,y:255,r:82,story:"โต๊ะริมหน้าต่างเต็ม แสงทองทอดยาวถึงปลายบาร์"},{t:"21:00",n:12,x:1160,y:160,r:72,story:"บาร์เต็มจังหวะ มือคนผสมทำงานเป็นจังหวะเดียว"},{t:"22:00",n:11,x:550,y:438,r:66,story:"วงสนทนาหลักย้ายมาใกล้เคาน์เตอร์มากขึ้น"},{t:"23:00",n:9,x:735,y:490,r:58,story:"แก้วสุดท้ายของคืนนี้ถูกสั่งช้าลง"},{t:"00:00",n:5,x:930,y:445,r:42,story:"ไฟหรี่ลง เหลือเพียงคนที่ยังไม่รีบกลับ"}],$=[{name:"ยินจิน",value:86,shape:"round",liquid:"#70989a"},{name:"เวอร์มูต์",value:64,shape:"tall",liquid:"#7d2f3e"},{name:"บิตเตอร์",value:51,shape:"square",liquid:"#a45928"},{name:"ไรย์",value:47,shape:"square",liquid:"#8b522a"},{name:"อาร์มัก",value:39,shape:"round",liquid:"#99703c"},{name:"โซดา",value:112,shape:"syphon",liquid:"#9ec2bd"}],_=[{name:"ชายฝั่ง",a:[30,10,16,44]},{name:"จันทร์กำมะหยี่",a:[34,6,24,26]},{name:"เที่ยงทอง",a:[24,16,14,46]}],tt=["ยินจิน","บิตเตอร์ส้ม","เวอร์มูต์แดง","โซดาอบเชย"],ot={a:[35,12,18,35],hit:"ชายฝั่ง"};let rt=3;function o(t,o,r,e){O(t);const l=Math.max(o/1280,r/720),a=(o-1280*l)/2,n=(r-720*l)/2;t.sv(),t.tr(a,n),t.sc(l,l),t.bp(),t.rc(0,0,1280,720),t.cl(),e(),t.rs()}function r(t,o,r,e,l,a){if(e<=0)return;const n=t.rg(o,r,0,o,r,e);n.addColorStop(0,"rgba("+l+","+a+")"),n.addColorStop(.46,"rgba("+l+","+.42*a+")"),n.addColorStop(1,"rgba("+l+",0)"),t.fillStyle=n,t.bp(),t.ac(o,r,e,0,U),t.fi()}function e(t,o,r,e,l,a,n,s){t.bp(),t.el(o,r,Math.max(.5,e),Math.max(.5,l),0,0,U),a&&(t.fillStyle=a,t.fi()),n&&(t.strokeStyle=n,t.lineWidth=s||1,t.sk())}function l(t,o,r,e,l,a){a=Math.min(a,.5*e,.5*l),t.bp(),t.mv(o+a,r),t.at(o+e,r,o+e,r+l,a),t.at(o+e,r+l,o,r+l,a),t.at(o,r+l,o,r,a),t.at(o,r,o+e,r,a),t.cp()}function a(t,o,e,l,a,n,s){t.sv(),t.tr(o,e),t.sc(1,a/Math.max(1,l)),r(t,0,0,l,n,s),t.rs()}function n(t,o,r){const e=t.lg(0,0,0,720);e.addColorStop(0,r?"#102022":"#17120f"),e.addColorStop(.5,r?"#152b2d":"#1e1814"),e.addColorStop(1,"#0b0908"),t.fillStyle=e,t.fr(0,0,1280,720);for(let o=0;o<27;o++){const r=49*o-12;t.fillStyle=o%2?"rgba(233,216,184,.018)":"rgba(0,0,0,.08)",t.fr(r,0,22,600),t.strokeStyle="rgba(200,150,62,.035)",t.lineWidth=1,t.bp(),t.mv(r+25,0),t.ln(r+25,620),t.sk()}for(const r of G){const e=r.y+8*Math.sin(.24*o+r.p),l=r.a*(.72+.28*Math.sin(.55*o+r.p));t.fillStyle="rgba(233,216,184,"+l+")",t.bp(),t.ac(r.x,e,r.r,0,U),t.fi()}const l=t.lg(0,0,0,170);l.addColorStop(0,"rgba(0,0,0,.44)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.fr(0,0,1280,170)}function s(t,o,e,a,n,s,i){const c=(i=i||{}).rgb||"200,150,62",b=.88+.12*Math.sin(.48*s+(i.phase||0));r(t,o+.5*a,e+.42*n,.72*Math.max(a,n),c,.24*b);const d=t.lg(o,e,o+a,e+n);d.addColorStop(0,"rgba(59,96,100,.42)"),d.addColorStop(.42,"rgba(38,49,48,.26)"),d.addColorStop(.74,"rgba(156,56,72,.20)"),d.addColorStop(1,"rgba(20,16,14,.58)"),l(t,o,e,a,n,22),t.fillStyle=d,t.fi(),t.strokeStyle="rgba(200,150,62,.58)",t.lineWidth=2.4,t.sk(),l(t,o+12,e+12,a-24,n-24,14),t.strokeStyle="rgba(233,216,184,.15)",t.lineWidth=1.1,t.sk();for(let r=1;r<5;r++){const l=o+a*r/5,c=.5+.5*Math.sin(.55*s+r+i.phase||0);t.strokeStyle="rgba(233,216,184,.11)",t.lineWidth=1,t.bp(),t.mv(l,e+16),t.ln(l,e+n-16),t.sk(),t.fillStyle="rgba(233,216,184,"+(.035+.05*c)+")",t.fr(l-8,e+16,16,n-32)}const f=t.lg(o,0,o+a,0);f.addColorStop(0,"rgba(255,241,208,0)"),f.addColorStop(.38,"rgba(255,241,208,0)"),f.addColorStop(.5,"rgba(255,241,208,.13)"),f.addColorStop(.62,"rgba(255,241,208,0)"),f.addColorStop(1,"rgba(255,241,208,0)"),t.fillStyle=f,l(t,o+3,e+3,a-6,n-6,18),t.fi();for(let r=0;r<10;r++){const l=o+40+97*r%Math.max(80,a-80),i=e+30+53*r%Math.max(60,n-60),c=1+r%3*.75;t.fillStyle="rgba(245,227,188,"+(.1+.16*(.5+.5*Math.sin(.7*s+r)))+")",t.bp(),t.ac(l,i,c,0,U),t.fi()}}function i(t,o,r,e,l,n,s){s=s||{};const i=t.lg(0,o,0,720);s.cold?(i.addColorStop(0,"#273337"),i.addColorStop(.25,"#1a2022"),i.addColorStop(.7,"#101415"),i.addColorStop(1,"#090b0c")):(i.addColorStop(0,"#33251d"),i.addColorStop(.2,"#281e18"),i.addColorStop(.62,"#17110e"),i.addColorStop(1,"#0b0908")),t.fillStyle=i,t.fr(0,o,1280,720-o),t.fillStyle="rgba(0,0,0,.46)",t.fr(0,o-7,1280,7),t.fillStyle="rgba(200,150,62,.34)",t.fr(0,o-2,1280,2),t.fillStyle="rgba(233,216,184,.10)",t.fr(0,o+1,1280,1);for(const r of K){const e=o+14+r.y*(710-o),l=r.x-80,a=r.l*(.42+.58*r.c);t.strokeStyle="rgba(233,216,184,"+(.018+.05*r.c)+")",t.lineWidth=.6+1.3*r.c,t.bp(),t.mv(l,e),t.bc(l+.26*a,e-5*r.c,l+.64*a,e+6*r.c,l+a,e),t.sk()}for(const r of K){const e=o+20+r.y*(710-o),l=560+r.x,a=.5*r.l;t.strokeStyle="rgba(0,0,0,"+(.025+.055*r.c)+")",t.lineWidth=.9+r.c,t.bp(),t.mv(l,e+2),t.bc(l+.3*a,e-4,l+.7*a,e+5,l+a,e+1),t.sk()}a(t,e,o+56,l,Math.max(40,.21*l),n,(s.lightA??.1)+.03*Math.sin(.44*r));for(let e=0;e<18;e++){const l=84+68*e,a=o+4+2*Math.sin(1.7*e);t.fillStyle="rgba(233,216,184,"+(.06+.12*(.5+.5*Math.sin(.8*r+e)))+")",t.bp(),t.ac(l,a,1.2+e%3*.4,0,U),t.fi()}}function c(t,o,r,e,a,n){t.sv(),t.globalAlpha=n,t.fillStyle="#17120f",l(t,o-.42*e,r+.18*a,.84*e,.82*a,6),t.fi(),t.fr(o-.14*e,r,.28*e,.25*a),t.fillStyle="rgba(200,150,62,.22)",t.fr(o-.33*e,r+.48*a,.66*e,.25*a),t.fillStyle="rgba(233,216,184,.16)",t.fr(o-.31*e,r+.21*a,.09*e,.57*a),t.rs()}function b(t,o,e,l,a){const n=.62+.15*Math.sin(.7*l+a);r(t,o,e,58,"233,190,112",.22*n),t.fillStyle="rgba(240,205,146,"+n+")",t.bp(),t.ac(o,e,7,0,U),t.fi(),t.fillStyle="rgba(255,248,229,.72)",t.bp(),t.ac(o-2,e-2,2.1,0,U),t.fi()}function d(t,o,r,e,l){const a=l-r;t.bp(),t.mv(o-e,r),t.bc(o-.94*e,r+.62*a,o-.53*e,l,o,l),t.bc(o+.53*e,l,o+.94*e,r+.62*a,o+e,r),t.cp()}function f(t,o,r,l){const n=o.cx,s=o.rim,i=o.r,c=o.bottom,b=o.baseY,f=o.baseR||118,g=o.phase||0;l||(e(t,n,b+8,1.12*f,20,"rgba(0,0,0,.42)"),a(t,n,b+30,2.1*f,58,"200,150,62",.12));const p=t.lg(n-i,s,n+i,c);if(p.addColorStop(0,"rgba(233,216,184,.20)"),p.addColorStop(.25,"rgba(59,96,100,.07)"),p.addColorStop(.58,"rgba(233,216,184,.04)"),p.addColorStop(.82,"rgba(59,96,100,.17)"),p.addColorStop(1,"rgba(233,216,184,.26)"),d(t,n,s,i,c),t.fillStyle=p,t.fi(),o.empty){t.sv(),d(t,n,s,i,c),t.cl(),e(t,n,c-6,.37*i,11,"rgba(233,216,184,.14)");const o=c-38+(.11*r+g)%1*18;t.fillStyle="rgba(226,196,136,.62)",t.bp(),t.ac(n-15,o,4.2,0,U),t.fi(),t.fillStyle="rgba(255,246,223,.7)",t.bp(),t.ac(n-16.3,o-1.6,1.3,0,U),t.fi(),t.rs()}else{const l=o.pal||{top:"#e4b665",mid:"#c8963e",low:"#855224",foam:"#f3e6cb"};t.sv(),d(t,n,s,i,c),t.cl();const a=s+.31*(c-s)+3.2*Math.sin(.7*r+g),b=t.lg(0,a,0,c+12);b.addColorStop(0,l.top),b.addColorStop(.45,l.mid),b.addColorStop(1,l.low),t.fillStyle=b,t.fr(n-i,a,2*i,c+30-a),t.fillStyle=l.foam,t.globalAlpha=.86,e(t,n,a+2,.77*i,14,l.foam),t.globalAlpha=1,t.strokeStyle="rgba(255,247,228,.48)",t.lineWidth=2,t.bp(),t.el(n,a+1,.77*i,14,0,0,Math.PI),t.sk();for(const o of j){const e=c-8-(o.y+r*o.s+g)%1*(c-a-18);if(e<a+13)continue;const l=n+(2*o.x-1)*i*.48*(.35+.65*(e-a)/(c-a));t.strokeStyle="rgba(255,247,228,.32)",t.lineWidth=1,t.bp(),t.ac(l,e,o.r,0,U),t.sk()}t.rs()}t.sv(),d(t,n,s,i,c),t.cl();const h=t.lg(n-.72*i,0,n-.35*i,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,"rgba(255,255,255,.19)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fr(n-.72*i,s,.37*i,c-s),t.strokeStyle="rgba(255,250,236,.42)",t.lineWidth=2.2,t.bp(),t.mv(n-.73*i,s+18),t.bc(n-.68*i,s+.52*(c-s),n-.42*i,c-22,n-.22*i,c-10),t.sk(),t.rs(),d(t,n,s,i,c),t.strokeStyle="rgba(255,250,238,.66)",t.lineWidth=2.5,t.sk(),e(t,n,s,i,18,"rgba(255,250,238,.035)","rgba(255,250,238,.76)",2.2),t.strokeStyle="rgba(255,250,238,.22)",t.lineWidth=1.2,t.bp(),t.el(n,s,.94*i,14,0,0,Math.PI),t.sk(),!o.empty&&o.garnish&&(t.strokeStyle="#7c491d",t.lineWidth=8,t.lineCap="round",t.bp(),t.mv(n+.56*i,s+2),t.bc(n+.85*i,s-24,n+.92*i,s+32,n+.71*i,s+45),t.sk(),t.strokeStyle="#d69438",t.lineWidth=5,t.bp(),t.mv(n+.56*i,s+1),t.bc(n+.84*i,s-24,n+.9*i,s+30,n+.7*i,s+42),t.sk(),t.strokeStyle="rgba(255,237,196,.9)",t.lineWidth=1.7,t.bp(),t.mv(n+.58*i,s-1),t.bc(n+.84*i,s-25,n+.88*i,s+27,n+.7*i,s+37),t.sk(),t.lineCap="butt");const S=t.lg(n-8,0,n+8,0);S.addColorStop(0,"rgba(233,216,184,.32)"),S.addColorStop(.45,"rgba(255,250,238,.22)"),S.addColorStop(.56,"rgba(59,96,100,.42)"),S.addColorStop(1,"rgba(233,216,184,.50)"),t.bp(),t.mv(n-7,c-2),t.bc(n-5,c+44,n-5,b-40,n-8,b-8),t.ln(n+8,b-8),t.bc(n+5,b-40,n+5,c+44,n+7,c-2),t.cp(),t.fillStyle=S,t.fi(),t.strokeStyle="rgba(255,250,238,.46)",t.lineWidth=1.7,t.sk();const y=t.lg(n-f,b,n+f,b);y.addColorStop(0,"rgba(233,216,184,.20)"),y.addColorStop(.35,"rgba(255,250,238,.17)"),y.addColorStop(.62,"rgba(59,96,100,.34)"),y.addColorStop(1,"rgba(233,216,184,.38)"),e(t,n,b,f,20,y,"rgba(255,250,238,.66)",2.2),e(t,n,b,.67*f,12,"rgba(18,16,14,.14)","rgba(255,250,238,.22)",1.1)}function g(t,o,r){const e=t.lg(o,0,r,0);return e.addColorStop(0,"rgba(233,216,184,.20)"),e.addColorStop(.2,"rgba(255,250,238,.06)"),e.addColorStop(.52,"rgba(59,96,100,.06)"),e.addColorStop(.78,"rgba(233,216,184,.10)"),e.addColorStop(1,"rgba(233,216,184,.26)"),e}function p(t,o,r,l){e(t,o,r+6,.58*l,13,"rgba(0,0,0,.42)"),a(t,o,r+24,.95*l,34,"200,150,62",.1)}function h(t,o,r,a,n,s,i,c,b,d){d||p(t,o,a,s);const f=a-10,h=r+10;t.bp(),t.mv(o-.5*n+3,h),t.qc(o-.5*n,r,o-.5*n+10,r),t.ln(o+.5*n-10,r),t.qc(o+.5*n,r,o+.5*n-3,h),t.ln(o+.42*s,a-18),t.qc(o+.38*s,f,o+.28*s,f),t.ln(o-.28*s,f),t.qc(o-.38*s,f,o-.42*s,a-18),t.cp(),t.fillStyle=g(t,o-.5*s,o+.5*s),t.fi(),t.sv(),t.cl();const S=r+44+2.5*Math.sin(.66*c+b),y=t.lg(0,S,0,a);y.addColorStop(0,"rgba(138,176,179,.78)"),y.addColorStop(.55,i),y.addColorStop(1,"rgba(38,73,76,.94)"),t.fillStyle=y,t.fr(o-s,S,2*s,a-S+8),e(t,o,S,.44*n,9,"rgba(214,231,222,.60)");for(let e=0;e<3;e++){const a=o+18*(e-1),n=r+78+28*e+2*Math.sin(.5*c+e+b);t.sv(),t.tr(a,n),t.rt(.15*(e-1)+.03*Math.sin(.3*c+e)),l(t,-17,-17,34,34,4),t.fillStyle="rgba(233,216,184,.25)",t.fi(),t.strokeStyle="rgba(255,250,238,.54)",t.lineWidth=1.5,t.sk(),t.rs()}t.strokeStyle="rgba(255,250,238,.30)";for(const r of j.slice(0,18)){const e=a-8-(r.y+c*r.s)%1*(a-S);t.bp(),t.ac(o+(2*r.x-1)*s*.28,e,.8*r.r,0,U),t.sk()}t.rs(),t.strokeStyle="rgba(255,250,238,.66)",t.lineWidth=2.1,t.sk(),e(t,o,r,.5*n,11,"rgba(255,250,238,.03)","rgba(255,250,238,.74)",1.8),t.strokeStyle="rgba(255,255,255,.34)",t.lineWidth=3,t.bp(),t.mv(o-.38*n,r+22),t.ln(o-.33*s,a-26),t.sk(),t.strokeStyle="rgba(255,250,238,.38)",t.lineWidth=2,t.bp(),t.mv(o-.32*n,r-46),t.bc(o-.52*n,r-70,o-.36*n,r-92,o-.12*n,r-78),t.sk(),t.fillStyle="#c8963e",t.bp(),t.ac(o-.33*n,r-54,6,0,U),t.fi(),d||(t.fillStyle="rgba(255,246,225,.22)",t.fr(o-.42*s,a-14,.84*s,8))}function S(t,o,r,l,a,n,s,i,c){c||p(t,o,l,.58*a);const b=r+128;t.bp(),t.mv(o-.5*a,r),t.ln(o,r+128),t.ln(o+.5*a,r),t.cp(),t.fillStyle=g(t,o-.5*a,o+.5*a),t.fi(),t.sv(),t.cl();const d=r+29+2.2*Math.sin(.72*s+i),f=t.lg(0,d,0,b);f.addColorStop(0,"#e0b65f"),f.addColorStop(.58,n),f.addColorStop(1,"rgba(82,101,63,.88)"),t.fillStyle=f,t.fr(o-.6*a,d,1.2*a,b-d+5),e(t,o,d,.39*a,8,"rgba(244,225,176,.66)"),t.rs(),t.strokeStyle="rgba(255,250,238,.68)",t.lineWidth=2.2,t.sk(),e(t,o,r,.5*a,10,"rgba(255,250,238,.02)","rgba(255,250,238,.74)",1.8),t.strokeStyle="rgba(255,250,238,.34)",t.lineWidth=2.4,t.bp(),t.mv(o-.39*a,r+18),t.ln(o-.09*a,b-25),t.sk(),t.strokeStyle="rgba(234,230,220,.82)",t.lineWidth=2.2,t.bp(),t.mv(o-.12*a,r-48),t.ln(o+.29*a,b-30),t.sk(),t.fillStyle="#c8963e",t.bp(),t.ac(o+.1*a,r+22,10,0,U),t.fi(),t.strokeStyle="#6f441b",t.lineWidth=1.4,t.sk(),t.fillStyle="#9c3848",t.bp(),t.ac(o+.1*a+2,r+21,3.4,0,U),t.fi();const h=t.lg(o-8,0,o+8,0);h.addColorStop(0,"rgba(233,216,184,.3)"),h.addColorStop(.5,"rgba(255,250,238,.3)"),h.addColorStop(1,"rgba(233,216,184,.48)"),t.bp(),t.mv(o-6,b),t.bc(o-5,b+55,o-5,l-45,o-8,l-8),t.ln(o+8,l-8),t.bc(o+5,l-45,o+5,b+55,o+6,b),t.cp(),t.fillStyle=h,t.fi(),t.strokeStyle="rgba(255,250,238,.44)",t.lineWidth=1.5,t.sk(),e(t,o,l,.29*a,10,"rgba(233,216,184,.28)","rgba(255,250,238,.64)",1.8)}function y(t,o,r,a,n,s,i,c,b){b||p(t,o,a,.62*n),l(t,o-.5*n,r,n,a-r,10),t.fillStyle=g(t,o-.5*n,o+.5*n),t.fi(),t.sv(),t.cl();const d=r+48+2.6*Math.sin(.64*i+c),f=t.lg(0,d,0,a);f.addColorStop(0,"#d2aa58"),f.addColorStop(.55,s),f.addColorStop(1,"rgba(45,82,84,.94)"),t.fillStyle=f,t.fr(o-n,d,2*n,a-d+8),e(t,o,d,.45*n,9,"rgba(246,231,195,.58)"),t.sv(),t.tr(o+2,r+84),t.rt(.03*Math.sin(.28*i+c)-.11),l(t,-27,-27,54,54,5),t.fillStyle="rgba(233,216,184,.25)",t.fi(),t.strokeStyle="rgba(255,250,238,.62)",t.lineWidth=1.8,t.sk(),t.rs(),t.rs(),t.strokeStyle="rgba(255,250,238,.68)",t.lineWidth=2.2,t.sk(),l(t,o-.47*n,r+4,.94*n,a-r-12,7),t.strokeStyle="rgba(255,250,238,.17)",t.lineWidth=1.2,t.sk(),t.strokeStyle="rgba(255,255,255,.36)",t.lineWidth=4,t.bp(),t.mv(o-.39*n,r+20),t.ln(o-.39*n,a-30),t.sk(),t.strokeStyle="rgba(200,150,62,.82)",t.lineWidth=6,t.lineCap="round",t.bp(),t.mv(o+.39*n,r+1),t.bc(o+.7*n,r-14,o+.72*n,r+34,o+.46*n,r+42),t.sk(),t.lineCap="butt",e(t,o,r,.5*n,9,"rgba(255,250,238,.02)","rgba(255,250,238,.72)",1.8)}function u(t,o,r,l,a,n,s,i){i||p(t,o,l,62),t.bp(),t.mv(o-22,r),t.bc(o-18,r+62,o-34,r+138,o-23,r+160),t.qc(o,r+177,o+23,r+160),t.bc(o+34,r+138,o+18,r+62,o+22,r),t.cp(),t.fillStyle=g(t,o-30,o+30),t.fi(),t.sv(),t.cl();const c=r+35+2*Math.sin(.7*n+s),b=t.lg(0,c,0,r+168);b.addColorStop(0,"rgba(191,87,104,.88)"),b.addColorStop(.45,a),b.addColorStop(1,"rgba(83,24,38,.97)"),t.fillStyle=b,t.fr(o-40,c,80,170),e(t,o,c,18,6,"rgba(245,222,183,.58)");for(const e of j.slice(0,22)){const l=r+166-(e.y+n*e.s+s)%1*120;t.strokeStyle="rgba(245,222,183,.5)",t.lineWidth=1,t.bp(),t.ac(o+13*(2*e.x-1),l,.8*e.r,0,U),t.sk()}t.rs(),t.strokeStyle="rgba(255,250,238,.67)",t.lineWidth=2.1,t.sk(),e(t,o,r,22,8,"rgba(255,250,238,.02)","rgba(255,250,238,.74)",1.8),t.strokeStyle="rgba(255,255,255,.36)",t.lineWidth=2.8,t.bp(),t.mv(o-15,r+22),t.bc(o-12,r+70,o-22,r+128,o-17,r+150),t.sk(),t.bp(),t.mv(o-4,r+166),t.ln(o-4,l-10),t.ln(o+4,l-10),t.ln(o+4,r+166),t.cp(),t.fillStyle="rgba(233,216,184,.30)",t.fi(),t.strokeStyle="rgba(255,250,238,.44)",t.lineWidth=1.3,t.sk(),e(t,o,l,44,9,"rgba(233,216,184,.26)","rgba(255,250,238,.62)",1.7)}function m(t,o){n(t,o,!1),s(t,505,82,700,430,o,{phase:.2});for(let o=0;o<9;o++)c(t,540+76*o,236+o%2*20,42,116,.18);i(t,538,o,850,470,"200,150,62",{lightA:.075});const r={cx:862,rim:132,r:360,bottom:386,baseY:590,baseR:146,empty:!1,garnish:!0,phase:.4,pal:{top:"#e4b563",mid:"#c8963e",low:"#80501f",foam:"#f4e7cc"}};t.sv(),t.bp(),t.rc(0,r.baseY,1280,720-r.baseY),t.cl(),t.tr(0,1.88*r.baseY),t.sc(1,-.88),t.globalAlpha=.17,f(t,r,o,!0),t.rs(),a(t,r.cx,r.baseY+80,360,110,"233,190,112",.16+.04*Math.sin(.4*o)),f(t,r,o,!1);for(let e=0;e<20;e++){const l=e/20,a=1.05*l-.55,n=r.r*(.64+.22*Math.sin(l*Math.PI)),s=r.rim+54+23*e%88,i=r.cx+Math.cos(a)*n,c=s-32*Math.cos(a);c<r.bottom-24&&c>r.rim+28&&(t.fillStyle="rgba(255,250,232,"+(.18+.22*(.5+.5*Math.sin(.8*o+e)))+")",t.bp(),t.ac(i,c,1.2+e%3*.5,0,U),t.fi())}for(let r=0;r<18;r++){const e=520+39*r,l=115+9*Math.sin(1.8*r);t.fillStyle="rgba(233,216,184,"+(.08+.16*(.5+.5*Math.sin(.6*o+r)))+")",t.bp(),t.ac(e,l,1.4,0,U),t.fi()}t.strokeStyle="rgba(200,150,62,.20)",t.lineWidth=1.2,t.bp(),t.mv(548,620),t.bc(730,603,980,628,1194,600),t.sk()}function k(t,o){n(t,o,!1),s(t,392,104,836,360,o,{phase:1.3});for(let r=0;r<4;r++)b(t,516+212*r,128+r%2*10,o,.8*r);for(let o=0;o<14;o++)c(t,410+58*o,226+o%3*22,36,108,.19);t.fillStyle="rgba(0,0,0,.22)",t.fr(392,362,836,6),t.fillStyle="rgba(200,150,62,.22)",t.fr(392,360,836,2),i(t,520,o,740,260,"200,150,62",{lightA:.032}),t.fillStyle="rgba(200,150,62,.28)",t.fr(396,526,826,2),t.fillStyle="rgba(233,216,184,.08)",t.fr(396,529,826,1);for(let r=0;r<11;r++){const e=420+78*r,l=2.2+r%3*.6;t.fillStyle="rgba(233,216,184,"+(.08+.12*(.5+.5*Math.sin(.7*o+r)))+")",t.bp(),t.ac(e,522+3*Math.sin(r),l,0,U),t.fi()}const r=[{fn:r=>f(t,{cx:445,rim:282,r:88,bottom:392,baseY:552,baseR:56,empty:!1,phase:.1,pal:{top:"#e9c36c",mid:"#c8963e",low:"#8a5725",foam:"#f4e7cf"},garnish:!1},o,r),top:282,base:552},{fn:r=>h(t,602,252,552,84,66,"rgba(59,96,100,.94)",o,.4,r),top:252,base:552},{fn:r=>S(t,758,248,552,174,"rgba(200,150,62,.92)",o,.8,r),top:248,base:552},{fn:r=>y(t,918,372,552,132,"rgba(59,96,100,.93)",o,.3,r),top:372,base:552},{fn:r=>u(t,1080,226,552,"rgba(156,56,72,.96)",o,.6,r),top:226,base:552}];for(const o of r)t.sv(),t.bp(),t.rc(0,o.base,1280,720-o.base),t.cl(),t.tr(0,1.43*o.base),t.sc(1,-.43),t.globalAlpha=.15,o.fn(!0),t.rs();for(const t of r)t.fn(!1);for(let r=0;r<18;r++){const e=386+83*r%776,l=332+37*r%160,a=.07+.15*(.5+.5*Math.sin(.62*o+r));t.fillStyle="rgba(233,216,184,"+a+")",t.bp(),t.ac(e,l,1.1+r%3*.45,0,U),t.fi()}for(let r=0;r<24;r++){const e=398+36*r,l=150+14*Math.sin(2.1*r);t.fillStyle="rgba(233,216,184,"+(.07+.14*(.5+.5*Math.sin(.75*o+r)))+")",t.bp(),t.ac(e,l,1.3,0,U),t.fi()}}function v(t,o){n(t,o,!1),s(t,780,128,440,398,o,{phase:2.1});for(let o=0;o<7;o++)c(t,814+57*o,234+o%2*18,38,106,.2);i(t,530,o,958,420,"59,96,100",{lightA:.08}),e(t,635,461,137,134,"rgba(0,0,0,.42)");const r=t.rg(610,430,8,635,461,132);r.addColorStop(0,"#253537"),r.addColorStop(.72,"#141d1e"),r.addColorStop(1,"#0b1011"),e(t,635,461,129,126,r),t.strokeStyle="rgba(200,150,62,.55)",t.lineWidth=2,t.bp(),t.ac(635,461,124,0,U),t.sk();for(let o=0;o<36;o++){const r=o/36*U;t.strokeStyle="rgba(233,216,184,.14)",t.lineWidth=1,t.bp(),t.mv(635+114*Math.cos(r),461+114*Math.sin(r)),t.ln(635+121*Math.cos(r),461+121*Math.sin(r)),t.sk()}const l=566;t.sv(),t.bp(),t.rc(0,l,1280,154),t.cl(),t.tr(0,1.36*l),t.sc(1,-.36),t.globalAlpha=.14,C(t,1000,93,654,394,333,o,!0),t.rs(),p(t,955,l,208),C(t,1000,93,654,394,333,o,!1)}function C(t,o,r,n,s,i,c,b){b||a(t,o,n+24,260,72,"200,150,62",.15);const d=n-14;t.bp(),t.mv(o-.5*s,r+14),t.qc(o-.5*s,r,o-.5*s+15,r),t.ln(o+.5*s-15,r),t.qc(o+.5*s,r,o+.5*s,r+14),t.ln(o+.5*i,d-14),t.qc(o+.46*i,d,o+.3*i,d),t.ln(o-.3*i,d),t.qc(o-.46*i,d,o-.5*i,d-14),t.cp(),t.fillStyle=g(t,o-.5*i,o+.5*i),t.fi();const f=ot.a[0]+ot.a[1]+ot.a[2]+ot.a[3];if(!b&&f>0){t.sv(),t.cl();const r=292*X(f/140,.22,1);let e=d-10;const a=["rgba(143,183,192,.84)","rgba(166,68,48,.88)","rgba(125,43,59,.92)","rgba(213,181,112,.78)"],n=["#8fb7c0","#a64430","#7d2b3b","#d5b570"];for(let l=0;l<4;l++){const s=f>0?r*ot.a[l]/f:0;if(s<=.1)continue;const b=t.lg(0,e-s,0,e);b.addColorStop(0,a[l]),b.addColorStop(1,n[l]),t.fillStyle=b,t.bp(),t.mv(o-i,e+4);const d=t=>e+2.2*Math.sin(.028*t+.9*c+l);for(let r=0;r<=200;r++){const e=o-i+r*i*2/200;t.ln(e,d(r))}t.ln(o+i,e-s+3);for(let r=200;r>=0;r--){const l=o-i+r*i*2/200;t.ln(l,e-s+(r%2?1.5:-1.5))}t.cp(),t.fi(),t.strokeStyle="rgba(255,247,228,.18)",t.lineWidth=1.1,t.bp();for(let r=0;r<=200;r++){const e=o-i+r*i*2/200;r?t.ln(e,d(r)):t.mv(e,d(r))}t.sk(),e-=s}const s=ot.a,b=Math.max(1,s[0]+s[1]+s[2]+s[3]),g=Math.round((143*s[0]+166*s[1]+125*s[2]+213*s[3])/b),p=Math.round((183*s[0]+68*s[1]+43*s[2]+181*s[3])/b),h=Math.round((192*s[0]+48*s[1]+59*s[2]+112*s[3])/b);t.fillStyle="rgba("+g+","+p+","+h+",.16)",t.fr(o-i,d-r-8,2*i,r+18);for(let e=0;e<3;e++)t.sv(),t.tr(o+38*(e-1),d-.62*r+20*e),t.rt(.15*e-.12+.02*Math.sin(.35*c+e)),l(t,-27,-27,54,54,6),t.fillStyle="rgba(233,216,184,.20)",t.fi(),t.strokeStyle="rgba(255,250,238,.42)",t.lineWidth=1.6,t.sk(),t.rs();for(const e of j){const l=d-10-(e.y+c*e.s)%1*r*.8;t.strokeStyle="rgba(255,250,238,.26)",t.lineWidth=1,t.bp(),t.ac(o+(2*e.x-1)*i*.3,l,.85*e.r,0,U),t.sk()}t.rs()}t.strokeStyle="rgba(255,250,238,.68)",t.lineWidth=2.3,t.sk(),e(t,o,r,.5*s,14,"rgba(255,250,238,.025)","rgba(255,250,238,.78)",2),t.strokeStyle="rgba(255,255,255,.34)",t.lineWidth=4.5,t.bp(),t.mv(o-.37*s,r+22),t.ln(o-.36*i,d-26),t.sk(),t.strokeStyle="rgba(233,216,184,.22)",t.lineWidth=1.2;for(let e=1;e<=6;e++){const l=r+50+37*e;t.bp(),t.mv(o-.32*s,l),t.ln(o-.27*s,l),t.sk()}const p=.018*Math.sin(.24*c);t.sv(),t.tr(o+48,r-20),t.rt(.15+p),t.strokeStyle="rgba(241,226,196,.82)",t.lineWidth=5,t.lineCap="round",t.bp(),t.mv(0,0),t.ln(-74,340),t.sk(),t.strokeStyle="rgba(200,150,62,.86)",t.lineWidth=2,t.bp(),t.mv(-2,0),t.ln(-76,340),t.sk(),t.rs(),b||(t.fillStyle="rgba(255,246,225,.16)",t.fr(o-.48*i,n-16,.96*i,8))}function M(t,o,r,e,l){t.sv(),t.tr(o,r),t.rt(l),t.bp(),t.mv(.55*-e,.3*-e),t.ln(.12*-e,.55*-e),t.ln(.5*e,.28*-e),t.ln(.44*e,.3*e),t.ln(.32*-e,.48*e),t.cp(),t.fillStyle="rgba(198,226,228,.35)",t.fi(),t.strokeStyle="rgba(245,247,236,.48)",t.lineWidth=1.1,t.sk(),t.strokeStyle="rgba(255,255,255,.52)",t.lineWidth=1.2,t.bp(),t.mv(.34*-e,.22*-e),t.ln(.24*e,.22*-e),t.sk(),t.rs()}function x(t,o){n(t,o,!0),s(t,48,112,650,310,o,{phase:.7,rgb:"91,135,138"}),r(t,458,360,440,"91,135,138",.17),t.fillStyle="rgba(233,216,184,.04)";for(let o=0;o<44;o++){const r=78+173*o%1110,e=130+71*o%260;t.bp(),t.ac(r,e,1+o%3*.5,0,U),t.fi()}i(t,524,o,610,580,"91,135,138",{cold:!0,lightA:.08});for(let r=0;r<12;r++){const e=84+98*r,l=176+36*Math.sin(1.7*r);t.sv(),t.globalAlpha=.08+.035*(.5+.5*Math.sin(.5*o+r)),t.fillStyle="#e9d8b8",t.bp(),t.el(e,l,72,18,.22*Math.sin(r),0,U),t.fi(),t.rs()}for(let o=0;o<34;o++){const r=72+151*o%1112,e=128+67*o%286;t.strokeStyle="rgba(233,216,184,.12)",t.lineWidth=1,t.bp(),t.mv(r,e),t.ln(r+9-o%4*5,e+15+o%3*5),t.sk()}l(t,48,420,1184,156,28),t.fillStyle="rgba(8,10,10,.66)",t.fi(),t.strokeStyle="rgba(200,150,62,.25)",t.lineWidth=2,t.sk(),l(t,66,433,1148,128,21),t.strokeStyle="rgba(233,216,184,.07)",t.lineWidth=1,t.sk(),a(t,610,448,460,84,"110,164,164",.16+.03*Math.sin(.4*o)),p(t,190,540,170);const c=t.lg(98,380,282,548);c.addColorStop(0,"rgba(228,242,238,.48)"),c.addColorStop(.42,"rgba(126,174,180,.34)"),c.addColorStop(1,"rgba(43,83,88,.56)"),l(t,98,380,184,166,14),t.fillStyle=c,t.fi(),t.strokeStyle="rgba(245,248,236,.62)",t.lineWidth=2.4,t.sk(),t.bp(),t.mv(107,392),t.ln(265,382),t.ln(256,420),t.ln(128,432),t.cp(),t.fillStyle="rgba(255,255,248,.16)",t.fi(),t.bp(),t.mv(253,391),t.ln(274,416),t.ln(270,522),t.ln(242,535),t.cp(),t.fillStyle="rgba(21,55,61,.27)",t.fi(),t.strokeStyle="rgba(255,255,255,.34)",t.lineWidth=2,t.bp(),t.mv(116,401),t.ln(116,510),t.sk();for(let o=0;o<7;o++)t.strokeStyle="rgba(255,255,255,.16)",t.lineWidth=1,t.bp(),t.mv(132+16*o,464+6*Math.sin(o)),t.ln(150+14*o,492+o%3*4),t.sk();p(t,445,542,180);const b=t.rg(415,430,8,445,474,98);b.addColorStop(0,"rgba(255,255,250,.62)"),b.addColorStop(.38,"rgba(167,208,212,.38)"),b.addColorStop(.8,"rgba(58,103,108,.50)"),b.addColorStop(1,"rgba(17,42,46,.72)"),e(t,445,472,98,96,b,"rgba(245,248,236,.64)",2.4),t.strokeStyle="rgba(255,255,255,.44)",t.lineWidth=3,t.bp(),t.ac(445,472,85,1.04*Math.PI,1.58*Math.PI),t.sk(),t.strokeStyle="rgba(255,243,216,.35)",t.lineWidth=2,t.bp(),t.ac(445,472,66,.34,1.2),t.sk();for(let o=0;o<9;o++){const r=.72*o;t.fillStyle="rgba(255,255,255,.16)",t.bp(),t.ac(445+36*Math.cos(r),472+35*Math.sin(r),2+o%2,0,U),t.fi()}p(t,700,542,92);const d=t.lg(660,254,748,542);d.addColorStop(0,"rgba(240,248,241,.48)"),d.addColorStop(.45,"rgba(118,168,174,.36)"),d.addColorStop(1,"rgba(31,68,74,.62)"),t.bp(),t.mv(690,248),t.ln(724,274),t.ln(748,536),t.qc(700,553,650,536),t.ln(664,282),t.cp(),t.fillStyle=d,t.fi(),t.strokeStyle="rgba(245,248,236,.62)",t.lineWidth=2.3,t.sk(),t.bp(),t.mv(690,252),t.ln(724,276),t.ln(736,464),t.ln(709,478),t.cp(),t.fillStyle="rgba(255,255,248,.14)",t.fi(),t.strokeStyle="rgba(255,255,255,.42)",t.lineWidth=3,t.bp(),t.mv(681,286),t.ln(671,506),t.sk(),t.strokeStyle="rgba(255,243,216,.25)",t.lineWidth=1.3,t.bp(),t.mv(712,310),t.ln(724,493),t.sk(),p(t,1042,543,250);const f=t.rg(1038,448,12,1038,505,155);f.addColorStop(0,"rgba(233,242,235,.46)"),f.addColorStop(.52,"rgba(120,166,171,.36)"),f.addColorStop(1,"rgba(31,65,70,.68)"),e(t,1038,506,150,59,f);for(const r of V)M(t,900+276*r.x,430+110*r.y+(r.x<.5?0:12),16+21*r.s,r.a+.015*Math.sin(.2*o+r.p));for(let r=0;r<32;r++){const e=(.09*o+.071*r)%1,l=122+47*r%1090,a=548+29*e;t.fillStyle="rgba(220,235,228,"+.42*(1-e)+")",t.bp(),t.el(l,a,2.1,3.4+2*e,0,0,U),t.fi()}for(let r=0;r<14;r++){const e=150+83*r,l=360+20*Math.sin(1.9*r);t.fillStyle="rgba(233,216,184,"+(.06+.09*(.5+.5*Math.sin(.6*o+r)))+")",t.bp(),t.ac(e,l,1.5,0,U),t.fi()}}function W(t,o,r,e,l,a){const n=r-l,s=n+l*("tall"===a?.16:.19),i="tall"===a?.22*e:.27*e;t.bp(),t.mv(o-.43*e,r-10),t.qc(o-.51*e,r-16,o-.51*e,r-36),t.ln(o-.51*e,s+18),t.qc(o-.49*e,s,o-.32*e,s-5),t.qc(o-.17*e,s-17,o-.56*i,n+30),t.ln(o-.56*i,n+5),t.qc(o-.56*i,n,o,n),t.qc(o+.56*i,n,o+.56*i,n+5),t.ln(o+.56*i,n+30),t.qc(o+.17*e,s-17,o+.32*e,s-5),t.qc(o+.49*e,s,o+.51*e,s+18),t.ln(o+.51*e,r-36),t.qc(o+.51*e,r-16,o+.43*e,r-10),t.cp()}function w(t,o,r,n,s,i,c,b){const d="syphon"===s.shape?86:"tall"===s.shape?76:84,f=r-n,g=s.shape;b||(e(t,o,r+6,.68*d,15,"rgba(0,0,0,.45)"),a(t,o,r+25,1.15*d,36,"200,150,62",.1)),W(t,o,r,d,n,g);const p=t.lg(o-.52*d,0,o+.52*d,0);p.addColorStop(0,"rgba(233,216,184,.18)"),p.addColorStop(.22,"rgba(255,250,238,.12)"),p.addColorStop(.52,"rgba(59,96,100,.34)"),p.addColorStop(.8,"rgba(233,216,184,.10)"),p.addColorStop(1,"rgba(12,18,18,.58)"),t.fillStyle=p,t.fi(),t.sv(),W(t,o,r,d,n,g),t.cl();const h=f+n*("square"===g?.34:.29),S=t.lg(0,h,0,r);S.addColorStop(0,"rgba(233,216,184,.30)"),S.addColorStop(.16,s.liquid),S.addColorStop(1,"rgba(12,18,18,.82)"),t.fillStyle=S,t.fr(o-d,h,2*d,r-h+5),e(t,o,h,.47*d,7,"rgba(245,232,200,.32)");const y=h+.33*n,u=.26*n;l(t,o-.36*d,y,.72*d,u,4),t.fillStyle="rgba(233,216,184,.86)",t.fi(),t.strokeStyle="rgba(70,48,28,.40)",t.lineWidth=1,t.sk(),t.fillStyle="rgba(42,33,28,.78)",t.fr(o-.28*d,y+.22*u,.56*d,2),t.fr(o-.21*d,y+.43*u,.42*d,2),t.fillStyle="rgba(156,56,72,.75)",t.bp(),t.ac(o,y+.68*u,5,0,U),t.fi();for(let e=0;e<8;e++){const l=h+18+e*(r-h-30)/8;t.fillStyle="rgba(255,255,255,"+(.08+.12*(e%3==0))+")",t.fr(o-.42*d,l,2.2,13)}t.rs(),W(t,o,r,d,n,g),t.strokeStyle="rgba(255,250,238,.55)",t.lineWidth=1.8,t.sk(),t.strokeStyle="rgba(255,255,255,.32)",t.lineWidth=3,t.bp(),t.mv(o-.35*d,f+.25*n),t.ln(o-.35*d,r-50),t.sk();const m=t.lg(o-20,0,o+20,0);m.addColorStop(0,"#66441f"),m.addColorStop(.5,"#d5aa5c"),m.addColorStop(1,"#5b3a19"),l(t,o-.19*d,f-5,.38*d,32,5),t.fillStyle=m,t.fi(),t.strokeStyle="rgba(233,216,184,.45)",t.lineWidth=1,t.sk(),t.fillStyle="rgba(233,216,184,.28)",t.fr(o-.11*d,f+2,2,18);for(let r=0;r<5;r++){const e=o-.32*d+r*d*.16,l=.05+.26*(.5+.5*Math.sin(.75*i+c+r));t.fillStyle="rgba(255,250,238,"+l+")",t.bp(),t.ac(e,f+.4*n+13*r,1.5+r%2*.7,0,U),t.fi()}"syphon"===g&&(t.strokeStyle="rgba(232,231,220,.86)",t.lineWidth=5,t.lineCap="round",t.bp(),t.mv(o,f-2),t.qc(o+2,f-34,o+34,f-30),t.qc(o+62,f-26,o+58,f+8),t.sk(),t.lineCap="butt",t.fillStyle="rgba(233,216,184,.88)",t.bp(),t.ac(o,f-2,8,0,U),t.fi(),t.strokeStyle="rgba(70,48,25,.8)",t.lineWidth=1.4,t.sk())}let et=null;function A(t){O(t),n(t,0,!1),s(t,414,102,812,388,0,{phase:2.6}),t.fillStyle="rgba(0,0,0,.32)",t.fr(410,220,824,8),t.fr(410,372,824,8),t.fillStyle="rgba(200,150,62,.28)",t.fr(410,218,824,2),t.fr(410,370,824,2);for(let o=1;o<5;o++){const r=410+164*o;t.fillStyle="rgba(0,0,0,.30)",t.fr(r,118,7,360),t.fillStyle="rgba(233,216,184,.08)",t.fr(r+1,118,1.4,360)}for(let o=0;o<12;o++)c(t,432+63*o,172+o%3*16,36,104,.22);for(let o=0;o<13;o++)c(t,432+60*o,322+o%2*16,35,102,.18);i(t,508,0,760,280,"200,150,62",{lightA:.032});const o=[471,594,718,842,966,1090];for(let r=0;r<6;r++){const e=$[r],l=88+1.62*e.value;t.sv(),t.bp(),t.rc(0,552,1280,168),t.cl(),t.tr(0,750.72),t.sc(1,-.36),t.globalAlpha=.075,w(t,o[r],550,l,e,0,.7*r,!0),t.rs(),w(t,o[r],550,l,e,0,.7*r,!1)}}function q(t,o){et||(et=document.createElement("canvas"),et.width=1280,et.height=720,A(et.getContext("2d"))),t.drawImage(et,0,0);const r=414+.065*o%1*812;t.sv(),t.bp(),t.rc(410,110,824,446),t.cl();const e=t.lg(r-105,0,r+105,0);e.addColorStop(0,"rgba(255,243,211,0)"),e.addColorStop(.48,"rgba(255,243,211,.13)"),e.addColorStop(1,"rgba(255,243,211,0)"),t.fillStyle=e,t.fr(r-110,110,220,446),t.rs();for(let r=0;r<18;r++){const e=420+44*r,l=132+10*Math.sin(1.7*r);t.fillStyle="rgba(233,216,184,"+(.06+.14*(.5+.5*Math.sin(.7*o+r)))+")",t.bp(),t.ac(e,l,1.4,0,U),t.fi()}for(let r=0;r<6;r++){const e=[471,594,718,842,966,1090][r],l=550-(88+1.62*$[r].value)+34;t.fillStyle="rgba(255,246,220,"+(.08+.18*(.5+.5*Math.sin(.82*o+r)))+")",t.bp(),t.ac(e-18,l,2.2,0,U),t.fi()}}function E(t,o,r){const e=o.r*(r||1);t.bp();for(let r=0;r<=64;r++){const l=r/64*U,a=1+.022*Math.sin(3*l+.05*o.r)+.011*Math.sin(7*l+.02*o.y),n=o.x+Math.cos(l)*e*a,s=o.y+Math.sin(l)*e*a*.84;r?t.ln(n,s):t.mv(n,s)}t.cp()}function P(t,o){n(t,o,!1),i(t,112,o,1010,520,"200,150,62"),t.fillStyle="rgba(0,0,0,.22)",t.fr(0,0,1280,112),t.fillStyle="rgba(200,150,62,.30)",t.fr(0,108,1280,4),r(t,1040,130,420,"200,150,62",.13+.025*Math.sin(.35*o));for(let r=0;r<8;r++){const l=Z[r],a=r===rt;t.sv(),e(t,l.x+5,l.y+8,1.08*l.r,.91*l.r,"rgba(0,0,0,.28)");const n=t.rg(l.x,l.y,.1*l.r,l.x,l.y,l.r);n.addColorStop(0,"rgba(233,216,184,.015)"),n.addColorStop(.72,a?"rgba(200,150,62,.09)":"rgba(59,96,100,.06)"),n.addColorStop(1,"rgba(233,216,184,.13)"),E(t,l,1),t.fillStyle=n,t.fi();for(let o=0;o<3;o++)E(t,l,1-.11*o),t.strokeStyle=0===o?a?"rgba(244,216,155,.94)":"rgba(233,216,184,.60)":a?"rgba(200,150,62,.60)":"rgba(114,153,156,.45)",t.lineWidth=0===o?3.1:1.7,t.sk();t.strokeStyle=a?"rgba(255,244,216,.66)":"rgba(233,216,184,.20)",t.lineWidth=3,t.bp(),t.el(l.x,l.y,.86*l.r,.71*l.r,0,-2.6,-1.48),t.sk();for(let e=0;e<l.n;e++){const a=2.399*e+.7*r,n=l.r*(.18+37*e%100/100*.56),s=l.x+Math.cos(a)*n,i=l.y+Math.sin(a)*n*.82;t.fillStyle="rgba(233,216,184,"+(.13+.18*(.5+.5*Math.sin(.7*o+e)))+")",t.bp(),t.ac(s,i,1.2+e%3*.55,0,U),t.fi()}if(a){const r=.16*o%1;E(t,l,.86+.17*r),t.strokeStyle="rgba(244,216,155,"+.35*(1-r)+")",t.lineWidth=2,t.sk()}t.rs()}t.sv(),t.tr(1148,596),t.rt(-.08),l(t,-74,-31,148,62,5),t.fillStyle="rgba(16,18,18,.48)",t.fi(),t.strokeStyle="rgba(200,150,62,.24)",t.lineWidth=1.3,t.sk();for(let o=0;o<4;o++)t.strokeStyle="rgba(233,216,184,.09)",t.lineWidth=1,t.bp(),t.mv(13*o-57,-22),t.ln(13*o-57,21),t.sk();t.rs(),e(t,1215,588,35,35,"rgba(0,0,0,.25)"),t.strokeStyle="rgba(200,150,62,.42)",t.lineWidth=3,t.bp(),t.ac(1215,588,25,0,U),t.sk(),t.bp(),t.mv(1200,573),t.ln(1230,603),t.sk()}function L(t){
  // one orange-peel strip: 26px wide, two turns, the inner free end curling over
  const pt=u=>{
    const c=u>.84?(u-.84)/.16:0;
    const ang=.5+u*U*1.86+c*c*1.55;
    const rr=348-190*u-34*c*c;
    return [495+Math.cos(ang)*rr,355+Math.sin(ang)*rr*.62+24*(u-.5)];
  };
  const p=pt(t),q=pt(Math.min(1,t+.0025));
  let dx=q[0]-p[0],dy=q[1]-p[1];
  const b=Math.hypot(dx,dy)||1;dx/=b;dy/=b;
  let nx=-dy,ny=dx;
  if((p[0]-495)*nx+(p[1]-355)*ny>0){nx=-nx;ny=-ny;}
  return {x:p[0],y:p[1],nx:nx,ny:ny,w:26,ang:0};
}
function peelPath(c,t0,t1,half,steps){
  const A=[],B=[];
  for(let i=0;i<=steps;i++){
    const u=t0+(t1-t0)*i/steps,p=L(u);
    A.push([p.x+p.nx*half,p.y+p.ny*half]);
    B.push([p.x-p.nx*half,p.y-p.ny*half]);
  }
  c.bp();
  for(let i=0;i<A.length;i++){i?c.ln(A[i][0],A[i][1]):c.mv(A[i][0],A[i][1]);}
  for(let i=B.length-1;i>=0;i--){c.ln(B[i][0],B[i][1]);}
  c.cp();
}
function peelStrand(c,t0,t1,off,steps){
  c.bp();
  for(let i=0;i<=steps;i++){
    const u=t0+(t1-t0)*i/steps,p=L(u),x=p.x+p.nx*off,y=p.y+p.ny*off;
    i?c.ln(x,y):c.mv(x,y);
  }
  c.sk();
}
function peel(c,tm,refl){
  const g=c.lg(180,160,860,570);
  if(refl){g.addColorStop(0,"#6c3e1a");g.addColorStop(.45,"#c07b2e");g.addColorStop(1,"#5c3117");}
  else{g.addColorStop(0,"#a95d20");g.addColorStop(.16,"#d9852f");g.addColorStop(.4,"#f0ad4d");g.addColorStop(.62,"#e09136");g.addColorStop(.84,"#b66524");g.addColorStop(1,"#8d4a1b");}
  peelPath(c,0,.895,13,120);c.fillStyle=g;c.fi();
  const pg=c.lg(430,240,660,450);
  if(refl){pg.addColorStop(0,"#8a6a44");pg.addColorStop(.5,"#c2a97f");pg.addColorStop(1,"#6f5432");}
  else{pg.addColorStop(0,"#f2e2bf");pg.addColorStop(.42,"#fff8e4");pg.addColorStop(.8,"#f0debb");pg.addColorStop(1,"#d8be8b");}
  peelPath(c,.845,1,13,60);c.fillStyle=pg;c.fi();
  if(refl){
    c.strokeStyle="rgba(60,29,11,.4)";c.lineWidth=1.8;peelPath(c,0,.895,13,70);c.sk();
    return;
  }
  c.strokeStyle="rgba(52,25,9,.86)";c.lineWidth=1.7;peelPath(c,0,.895,13,120);c.sk();
  c.strokeStyle="rgba(255,231,175,.42)";c.lineWidth=2.6;peelStrand(c,.02,.88,5.6,110);
  c.strokeStyle="rgba(255,244,212,.2)";c.lineWidth=1.2;peelStrand(c,.03,.87,8.8,110);
  c.strokeStyle="rgba(88,40,13,.5)";c.lineWidth=2.2;peelStrand(c,.02,.89,-10.2,110);
  for(let i=0;i<150;i++){
    const u=.015+.86*((i*47)%150)/150;
    const v=(((i*83)%100)/100*2-1)*9.2;
    const p=L(u),x=p.x+p.nx*v,y=p.y+p.ny*v;
    const r=1+.95*((i*31)%100)/100;
    c.fillStyle=i%4?"rgba(104,50,18,"+(.24+.2*((i*17)%10)/10)+")":"rgba(255,227,162,"+(.16+.18*((i*13)%10)/10)+")";
    c.bp();c.ac(x,y,r,0,U);c.fi();
    if(i%6===0){c.fillStyle="rgba(255,240,198,.32)";c.bp();c.ac(x-.5,y-.5,r*.4,0,U);c.fi();}
  }
  c.strokeStyle="rgba(189,103,36,.95)";c.lineWidth=2.3;
  peelStrand(c,.848,.995,11.7,56);peelStrand(c,.848,.995,-11.7,56);
  c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=1;peelStrand(c,.86,.99,8.4,50);
  c.strokeStyle="rgba(171,130,69,.45)";c.lineWidth=.9;
  for(const f of [-7,-3.5,0,3.5,7]){peelStrand(c,.852,.993,f,56);}
  const f0=L(.845),f1=L(.862);
  c.strokeStyle="rgba(92,45,16,.7)";c.lineWidth=2.4;c.bp();
  c.mv(f0.x+f0.nx*13,f0.y+f0.ny*13);c.ln(f1.x-f1.nx*13,f1.y-f1.ny*13);c.sk();
  const e0=L(.012),e1=L(.026),ea=Math.atan2(e1.y-e0.y,e1.x-e0.x);
  c.sv();c.tr(e0.x,e0.y);c.rt(ea);
  c.fillStyle="#e79a3e";c.strokeStyle="rgba(70,33,11,.85)";c.lineWidth=1.7;
  c.bp();c.el(-1,0,4.2,12.2,0,0,U);c.fi();c.sk();
  c.fillStyle="rgba(255,225,165,.55)";c.bp();c.el(-2.2,-2,1.6,6.2,0,0,U);c.fi();
  c.rs();
  const h0=L(.978),h1=L(.99),ha=Math.atan2(h1.y-h0.y,h1.x-h0.x);
  c.sv();c.tr(h0.x,h0.y);c.rt(ha);
  c.fillStyle="#f6ecd4";c.strokeStyle="rgba(184,98,33,.95)";c.lineWidth=2.2;
  c.bp();c.el(0,0,4.6,12.2,0,0,U);c.fi();c.sk();
  c.strokeStyle="rgba(171,130,69,.5)";c.lineWidth=.8;
  for(const k of [-6,-2,2,6]){c.bp();c.mv(0,k);c.ln(3.2,k);c.sk();}
  c.rs();
}function I(t,o){n(t,o,!1),s(t,72,92,790,430,o,{phase:1.8}),i(t,564,o,515,520,"200,150,62",{lightA:.085}),e(t,528,505,408,119,"rgba(0,0,0,.46)");const r=t.lg(140,390,910,610);r.addColorStop(0,"#263133"),r.addColorStop(.45,"#161e20"),r.addColorStop(1,"#0c1112"),e(t,528,493,392,108,r,"rgba(200,150,62,.36)",2.1),e(t,528,487,360,89,"rgba(233,216,184,.035)","rgba(233,216,184,.08)",1.1);const l=[L(.50),L(.955),L(.45),L(0)],a=[315,373,431,489];
  for(let o=0;o<4;o++){
    const r=l[o],e=r.x-r.nx*r.w*.5,n=r.y-r.ny*r.w*.5;
    t.strokeStyle="rgba(200,150,62,.46)";t.lineWidth=1.3;t.bp();t.mv(e,n);t.bc(e+70,n,898,a[o]-4,916,a[o]);t.sk();
    t.fillStyle="rgba(233,216,184,.72)";t.bp();t.ac(e,n,3.2,0,U);t.fi();
  }
  t.sv();t.bp();t.rc(145,492,760,112);t.cl();t.tr(0,703.56);t.sc(1,-.43);t.globalAlpha=.16;
  peel(t,o,true);
  t.rs();
  t.sv();t.tr(8,12);t.globalAlpha=.4;t.fillStyle="#000";peelPath(t,0,.99,13,90);t.fi();t.rs();
  peel(t,o,false);for(const r of Q){const e=(.13*o+.15*r.p+.002*r.dx)%1,l=L(r.u),a=l.x-l.nx*l.w*.48+0*r.nx+r.dx*e*3.7+38*e,n=l.y-l.ny*l.w*.48+r.dy*e*2.1-26*e,s=.58*Math.sin(Math.PI*X(e,0,1))*(1-.18*e),i=Math.max(.7,r.r*(1-.48*e));t.fillStyle="rgba(238,188,87,"+s+")",t.bp(),t.ac(a,n,i,0,U),t.fi(),t.fillStyle="rgba(255,245,213,"+.68*s+")",t.bp(),t.ac(a-.6,n-.7,.36*i,0,U),t.fi()}for(let r=0;r<22;r++){const e=110+42*r,l=120+22*Math.sin(1.6*r);t.fillStyle="rgba(233,216,184,"+(.05+.11*(.5+.5*Math.sin(.6*o+r)))+")",t.bp(),t.ac(e,l,1.4,0,U),t.fi()}}function Y(t,o){n(t,o,!1),s(t,72,100,680,400,o,{phase:.4});for(let o=0;o<8;o++)c(t,120+72*o,236+o%2*28,42,122,.15);i(t,496,o,408,490,"200,150,62",{lightA:.075});const r={cx:390,rim:148,r:325,bottom:400,baseY:584,baseR:125,empty:!0,phase:.8};t.sv(),t.bp(),t.rc(0,r.baseY,1280,720-r.baseY),t.cl(),t.tr(0,1.84*r.baseY),t.sc(1,-.84),t.globalAlpha=.16,f(t,r,o,!0),t.rs(),a(t,r.cx,r.baseY+80,310,96,"233,190,112",.11+.05*(.5+.5*Math.sin(.38*o))),f(t,r,o,!1),t.strokeStyle="rgba(233,216,184,.11)",t.lineWidth=2.4,t.bp(),t.el(520,617,150,23,0,0,U),t.sk(),t.strokeStyle="rgba(200,150,62,.10)",t.lineWidth=1.4,t.bp(),t.el(520,617,136,18,0,0,U),t.sk();for(let r=0;r<20;r++){const e=92+34*r,l=128+17*Math.sin(1.8*r);t.fillStyle="rgba(233,216,184,"+(.035+.09*(.5+.5*Math.sin(.45*o+r)))+")",t.bp(),t.ac(e,l,1.3,0,U),t.fi()}t.strokeStyle="rgba(200,150,62,.16)",t.lineWidth=1.1,t.bp(),t.mv(80,625),t.bc(270,608,520,635,732,604),t.sk()}const lt={1:m,2:k,3:v,4:x,5:q,6:P,7:I,8:Y};t.canvas(".cb-stage",function(t,r,e,l,a,n){const s=+t.canvas.dataset.scene;o(t,r,e,function(){lt[s](t,l)})},{rest:4});const at=function(t){return document.getElementById(t)},nt=function(t){return document.querySelector('.cb-stage[data-scene="'+t+'"]')},st=function(t){const o=nt(t);o&&o.redraw&&o.redraw()},it=function(t,o){return t.toLocaleString("en-US",{minimumFractionDigits:o||0,maximumFractionDigits:o||0})};let ct=[],bt=!1;function F(){const t=ot.a,o=t[0]+t[1]+t[2]+t[3];return[X(t[2]/50*.7+t[0]/50*.12,0,1),X(t[1]/50*.95,0,1),X(t[1]/50*.2+t[2]/50*.46+t[0]/50*.08,0,1),X(t[0]/50*.68+t[2]/50*.38+t[3]/50*.06,0,1),X(o/145*.9+t[2]/50*.1,0,1)]}function D(t){const o=[];for(let r=0;r<5;r++){const e=-Math.PI/2+r*U/5,l=72*Math.max(.08,t[r]);o.push((140+Math.cos(e)*l).toFixed(1)+","+(135+Math.sin(e)*l).toFixed(1))}return o.join(" ")}function H(){const t=ot.a,o=t[0]+t[1]+t[2]+t[3],r=o?(.4*t[0]+.25*t[1]+.16*t[2])/o*100:0;return{abv:r,total:o,word:r<12?"เบา":r<18?"กลาง":"เข้ม"}}function T(){const o=H(),r=F();for(let t=0;t<4;t++){const o=at("cbA"+t);o&&(o.textContent=ot.a[t]+" มล.")}at("cbAbv").textContent=it(o.abv,1),at("cbStrengthWord").textContent=o.word+" · "+ot.hit,at("cbRadarShape").setAttribute("points",D(r));const e=at("cbRadarWrap");e&&e.setAttribute("aria-label","สมดุลรสชาติ "+ot.hit+" หวาน "+Math.round(100*r[0])+" เปรี้ยว "+Math.round(100*r[1])+" ขม "+Math.round(100*r[2])+" หอม "+Math.round(100*r[3])+" เนื้อ "+Math.round(100*r[4])),st(3),t.say("ความแรงประมาณ "+it(o.abv,1)+" เปอร์เซ็นต์ "+o.word+" สูตร "+ot.hit)}function B(){for(let t=0;t<_.length;t++){let o=!0;for(let r=0;r<4;r++)ot.a[r]!==_[t].a[r]&&(o=!1);if(o)return t}return-1}for(let dt=0;dt<4;dt++){const ft=at("cbK"+dt);ct.push(t.drag(ft,{label:"ปริมาณ"+tt[dt]+" หน่วยมิลลิลิตร",min:0,max:50,step:1,value:ot.a[dt],axis:"x",track:ft.parentElement,text:function(t){return t+" มิลลิลิตร"},input:function(t,o){if(ot.a[dt]=t,!bt){ot.hit="ผสมเอง";const t=document.querySelectorAll("#cbPresets button");for(const o of t)o.setAttribute("aria-pressed","false")}T()}}))}t.pick("#cbPresets",function(t){bt=!0,ot.hit=_[t].name;for(let o=0;o<4;o++)ct[o].set(_[t].a[o],!0);ot.a=_[t].a.slice(0,4),bt=!1,T()},0),t.pick("#cbRings",function(o){rt=o;const r=Z[o];at("cbHour").textContent=r.t,at("cbCount").textContent=r.n+" แก้ว",at("cbRingStory").textContent=r.story,st(6),t.say(r.t+" "+r.n+" แก้ว "+r.story)},3),T()}`,
};