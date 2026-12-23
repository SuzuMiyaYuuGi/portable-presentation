// Hemicycle: a fictional civic chamber cut into eight views. Seats are built as real arcs;
// the vote board redistributes three blocs and four committee tables respond together.
// Native HTML/CSS/canvas only: the task's presentation stack needs no external UI library.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "hemicycle", S = `[data-style="${id}"]`;
const G = "#f5f1e8", N = "#1f2a44", BZ = "#8c6d3f", R = "#a23b3b", T = "#3f7d6e", S2 = "#c9c2b2";
const INK = "#1f2a44", MU = "#595a5a", TOTAL = 8;
const mark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 27h26M6 23h20M8 19a8 8 0 0 1 16 0M11 19v-8m5 8V7m5 12v-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const s = (n, section, body) => slide({
  cls: `hm hm${n}`, mark, brand: "สภาเยาวชนตัวอย่าง", section,
  foot: "ตัวอย่างสมมติ · ข้อมูลจำลอง", n, total: TOTAL,
  back: `<canvas class="hm-scene" data-scene="${n}" aria-hidden="true"></canvas>`,
}, body, n === 1);

const groups = [
  ["เยาวชนเขตเมือง", 105], ["สภาท้องถิ่น", 105], ["เครือข่ายการศึกษา", 90],
];
const groupHtml = groups.map(([name, seats], i) => `<div class="hm-vote-row">
  <span class="hm-group-name">${name}<b>${seats}</b></span>
  <div class="hm-pick" id="hmVote${i}" role="group" aria-label="${name}">
    <button type="button" data-v="for" aria-label="${name} เห็นชอบ">เห็นชอบ</button>
    <button type="button" data-v="against" aria-label="${name} ไม่เห็นชอบ">ไม่เห็นชอบ</button>
    <button type="button" data-v="abstain" aria-label="${name} งดออกเสียง">งด</button>
  </div>
</div>`).join("");

const committees = [
  ["งบและติดตามผล", "ทบทวนตัวเลข 14 รายการก่อนเสนอที่ประชุมใหญ่", 214, 222],
  ["กฎหมายและสิทธิ", "ตรวจถ้อยคำกับผู้มีส่วนได้ส่วนเสีย 3 รอบ", 252, 238],
  ["การศึกษาและเยาวชน", "ติดตามโครงการนำร่องใน 12 โรงเรียน", 232, 222],
  ["พื้นที่และสิ่งแวดล้อม", "ประสานข้อเสนอจาก 7 ชุมชนริมน้ำ", 224, 214],
];
const tableHtml = `<div class="hm-tables" id="hmTables">${committees.map(([name, note], i) =>
  `<button type="button" class="hm-tb tb${i + 1}" aria-label="คณะกรรมการ${name}"><span>${i + 1}</span></button>`).join("")}</div>`;

export default {
  id, name: "Hemicycle", category: "government", register: "government", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Libre+Bodoni:wght@500;600&family=Sarabun:wght@500&display=swap",
  icons: [["bank", "fill"]],
  routing: {
    useWhen: "ประชุมสภา คณะกรรมการ หรือเวทีเยาวชนที่ต้องเห็นองค์ประกอบ เสียงโหวต วาระ และกลไก deliberation",
    fonts: "Libre Bodoni EN · Sarabun TH",
    grammar: "ห้องประชุมครึ่งวงกลมหินและไม้โทนกระดาษ ภาพตัดต่างด้านทุกหน้า แต่ละหน้าที่นั่งคือชิ้นส่วนจริง เสียงโหวตย้ายกลุ่มได้ คณะกรรมการเลือกได้ และเวลาอภิปรายเทียบจากความยาวโค้ง",
    avoid: "สัญลักษณ์ทางการจริง รูปพรรคการเมือง ภาพถ่ายผู้แทน หรือตารางงบประมาณแบบเอกสารแน่น",
  },
  css: shellCss(id, {
    a1: BZ, a2: R, a3: T, bg0: G, bg1: "#eee7d9", ink: INK, muted: MU,
    line: "rgba(31,42,68,.22)", soft: "#e5ded0",
  }, { display: '"Libre Bodoni","Sarabun",serif', stage: 660, sans: '"Sarabun","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${G};overflow:hidden;color:${N}}
${S} .hm-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .content{color:${N}}
${S} :is(h1,h2,h3){font-family:"Libre Bodoni","Sarabun",serif;font-weight:600;color:${N};letter-spacing:-.015em}
${S} h1{font-size:110px;line-height:1.34;letter-spacing:-.025em}
${S} h2{font-size:52px;line-height:1.34}
${S} .content p{font:500 19px/1.62 "Sarabun","Leelawadee UI",sans-serif;color:${N}}
${S} .hm-en{display:block;margin-bottom:9px;font:500 16px/1.4 "Libre Bodoni",serif;letter-spacing:.18em;color:#70502c}
${S} .hm-k{font-weight:500;letter-spacing:.02em;color:#6f1f1f}
html${S}${S} .header{left:56px;top:26px;padding:0}
${S} .header .mark{width:31px;height:31px;color:${BZ}}
${S} .brand-text strong{font:600 15px/1.35 "Sarabun",sans-serif;color:${N}}
${S} .brand-text span{font:500 14px/1.4 "Sarabun",sans-serif;color:${MU}}
html${S}${S} .footer{right:34px;bottom:8px;height:40px;color:${MU}}
${S} .footer span{font:500 14px/1.4 "Sarabun",sans-serif;color:${MU};background:rgba(245,241,232,.92);padding:5px 10px;border-radius:99px}
@keyframes hmSettle{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none;filter:none}}
@keyframes hmSlide{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:hmSettle .9s cubic-bezier(.2,.72,.2,1) both}
${S} .slide.active [data-words] .w{animation:hmSlide .82s cubic-bezier(.2,.72,.2,1) both}

/* 1 cover: title lives on the speaker's desk, seats crop in from the upper right */
${S} .hm1 .t{left:64px;top:258px;width:550px;color:${G}}
${S} .hm1 .hm-en{color:#e8d7ae}
${S} .hm1 h1{font-size:88px;color:${G};text-shadow:0 2px 0 rgba(6,8,14,.18)}
${S} .hm1 .t p{color:#f5efe2;width:470px;margin-top:8px}
${S} .hm1 .tag{left:64px;top:108px;width:286px;padding:10px 0;font:500 18px/1.5 "Sarabun";color:${N}}
/* 2 agenda: three unequal benches orbit a shared light */
${S} .hm2 .t{left:68px;top:82px;width:474px}
${S} .hm2 .t p{width:410px;margin-top:10px}
${S} .hm2 .note{left:70px;top:512px;width:330px;padding-top:13px;border-top:2px solid ${BZ}}
${S} .hm2 .note b{display:block;font:600 54px/1.15 "Libre Bodoni","Sarabun";color:${R}}
${S} .hm2 .note span{display:block;margin-top:5px;font:500 18px/1.5 "Sarabun"}
/* 3 vote: tally board and three real choice groups */
${S} .hm3 .t{left:62px;top:78px;width:438px}
${S} .hm3 .t p{width:394px;margin-top:8px}
${S} .hm3 .board{left:62px;top:302px;width:416px;padding:18px 22px 16px;background:#fbf8f1;border:6px solid ${N};box-shadow:10px 12px 0 rgba(31,42,68,.12);box-sizing:border-box}
${S} .hm3 .board-top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
${S} .hm3 .board b{font:600 39px/1.15 "Libre Bodoni","Sarabun";color:${N};white-space:nowrap}
${S} .hm3 .board small{font:500 15px/1.4 "Sarabun";color:#4d4e4f;text-align:right}
${S} .hm3 .bar{width:100%;height:12px;margin:14px 0 10px;background:#ded7c8;position:relative}
${S} .hm3 .bar::after{content:"";position:absolute;left:50.333%;top:-6px;width:3px;height:24px;background:${BZ}}
${S} .hm3 .vote-result{font:500 18px/1.45 "Sarabun";color:${R}}
${S} .hm-votes{left:62px;top:462px;width:470px;display:grid;gap:7px}
${S} .hm-vote-row{display:grid;grid-template-columns:146px 1fr;align-items:center;gap:10px;min-height:48px}
${S} .hm-group-name{font:500 16px/1.35 "Sarabun";color:${N}}
${S} .hm-group-name b{display:block;font:600 17px/1.25 "Libre Bodoni","Sarabun";color:#6d4d27}
${S} .hm-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
${S} .hm-pick button,.hm-tb{min-width:44px;min-height:44px;border:0;font:500 15px/1.2 "Sarabun";cursor:pointer}
${S} .hm-pick button{padding:6px 4px;background:#e4ddcf;color:${N};border-radius:3px;box-shadow:0 3px 0 #b9af9e}
${S} .hm-pick button[aria-pressed=true]{background:${N};color:${G};box-shadow:0 3px 0 ${BZ};transform:translateY(-1px)}
${S} .hm-pick button[data-v=against][aria-pressed=true]{background:${R}}
${S} .hm-pick button[data-v=abstain][aria-pressed=true]{background:${T}}
${S} :is(.hm-pick button,.hm-tb):focus-visible{outline:3px solid ${BZ};outline-offset:3px}
/* 4 bill path */
${S} .hm4 .t{right:66px;top:82px;width:500px;text-align:right}
${S} .hm4 .t p{width:430px;margin:10px 0 0 auto}
${S} .hm-steps{left:65px;top:238px;width:450px;display:grid;grid-template-columns:1fr 1fr;gap:7px 20px}
${S} .hm-steps span{font:500 16px/1.4 "Sarabun";padding:2px 0;color:${N}}
${S} .hm4 .arrive{left:66px;top:390px;width:326px;padding:10px 0;box-sizing:border-box}
${S} .arrive b{display:block;font:600 66px/1.15 "Libre Bodoni","Sarabun";color:#245b50}
${S} .arrive span{display:block;font:500 18px/1.45 "Sarabun"}
/* 5 attendance heat */
${S} .hm5 .t{left:62px;top:80px;width:420px}
${S} .hm5 .t p{width:360px;margin-top:9px}
${S} .hm5 .heat-main{left:62px;top:310px;width:370px}
${S} .heat-main b{display:block;font:600 92px/1.15 "Libre Bodoni","Sarabun";color:${T};letter-spacing:-.03em}
${S} .heat-main span{display:block;font:500 19px/1.45 "Sarabun"}
${S} .heat-key{left:62px;top:482px;width:430px;display:grid;grid-template-columns:1fr 1fr;gap:7px 18px}
${S} .heat-key div{display:flex;align-items:center;gap:9px;font:500 15px/1.35 "Sarabun"}
${S} .heat-key i{display:block;width:18px;height:18px;border-radius:50%;border:1px solid rgba(31,42,68,.2)}
${S} .heat-key b{font-weight:500;color:${N};white-space:nowrap}
/* 6 committees */
${S} .hm6 .t{left:62px;top:80px;width:438px}
${S} .hm6 .t p{width:394px;margin-top:9px}
${S} .hm6 .panels{left:62px;top:308px;width:430px;min-height:228px;padding:20px 22px;box-sizing:border-box}
${S} .panels .num{display:block;font:500 15px/1.4 "Libre Bodoni",serif;letter-spacing:.14em;color:#4e381b}
${S} .panels #hmCommittee{display:block;margin-top:6px;font:600 33px/1.34 "Libre Bodoni","Sarabun";color:${N}}
${S} .panels p{margin-top:11px;font-size:19px;line-height:1.55;color:${N}}
${S} .hm-tables{left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .hm-tb{position:absolute;width:54px;height:54px;border-radius:50%;padding:0;background:${N};color:${G};font:600 22px/1 "Libre Bodoni",serif;pointer-events:auto;box-shadow:0 5px 0 ${BZ},0 12px 15px rgba(31,42,68,.18)}
${S} .hm-tb[aria-pressed=true]{background:${R};box-shadow:0 5px 0 #6e2727,0 0 0 7px rgba(162,59,59,.18);transform:scale(1.08)}
${S} .hm-tb.tb1{left:847px;top:196px}${S} .hm-tb.tb2{left:1053px;top:320px}
${S} .hm-tb.tb3{left:734px;top:428px}${S} .hm-tb.tb4{left:1000px;top:531px}
/* 7 speaking time */
${S} .hm7 .t{left:62px;top:82px;width:450px}
${S} .hm7 .t p{width:390px;margin-top:10px}
${S} .hm7 .total{left:62px;top:330px;width:300px}
${S} .hm7 .total b{display:block;font:600 88px/1.15 "Libre Bodoni","Sarabun";color:${N}}
${S} .hm7 .total span{display:block;font-size:18px;color:${MU}}
${S} .hm7 .times{left:62px;top:462px;width:440px;display:grid;gap:7px}
${S} .hm7 .times div{display:grid;grid-template-columns:12px 1fr auto;align-items:center;gap:11px;font:500 17px/1.35 "Sarabun"}
${S} .hm7 .times i{display:block;width:11px;height:11px;border-radius:50%}
${S} .hm7 .times b{font-weight:500;color:${N};white-space:nowrap}
${S} .hm7 .times span{color:${MU}}
/* 8 close */
${S} .hm8 .t{left:70px;top:132px;width:510px}
${S} .hm8 .t p{width:420px;margin-top:14px}
${S} .hm8 .sign{left:72px;top:468px;width:382px;padding:10px 14px;border-top:2px solid ${BZ};background:rgba(245,241,232,.96);font:500 16px/1.5 "Libre Bodoni","Sarabun";letter-spacing:.05em;color:#604421}

@media(max-width:720px){
  ${S} .hm-scene{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;max-width:100%}
  html${S}${S} .header{position:relative;inset:auto;padding:10px 22px 4px}
  ${S} .header .mark{width:27px;height:27px}
  ${S} .content{display:flex;flex-direction:column;padding:0 0 8px}
  ${S} .content>*{padding:10px 22px!important;width:auto!important;left:auto!important;right:auto!important;top:auto!important}
  ${S} :is(h1,h2){text-align:left!important}
  ${S} h1{font-size:58px;line-height:1.34}
  ${S} h2{font-size:38px;line-height:1.34}
  ${S} .content p{font-size:18px;line-height:1.56}
  ${S} :is(.hm1 .t,.hm4 .t,.hm6 .t):not(.x){text-align:left!important}
  ${S} :is(.hm1 .t p,.hm2 .t p,.hm3 .t p,.hm4 .t p,.hm5 .t p,.hm6 .t p,.hm7 .t p,.hm8 .t p){width:auto!important;margin-left:0!important;margin-right:0!important}
  ${S} .hm1 .t{color:${N}}${S} .hm1 .t h1{color:${N};text-shadow:none}${S} .hm1 .t p{color:${N}}${S} .hm1 .hm-en{color:#5d4122}
  ${S} .hm1 .tag{padding:8px 22px!important}
  ${S} .hm-votes{display:grid;gap:9px}
  ${S} .hm-vote-row{grid-template-columns:1fr;gap:4px}
  ${S} .hm-pick{grid-template-columns:repeat(3,minmax(0,1fr))}
  ${S} .hm-pick button{min-height:46px}
  ${S} .hm3 .board{padding:17px 18px!important}
  ${S} .hm3 .board b{font-size:34px}
  ${S} .hm-steps{grid-template-columns:1fr;gap:7px;padding-top:8px!important}
  ${S} .hm-tables{height:auto!important;display:grid;grid-template-columns:repeat(2,1fr);gap:12px;padding:8px 22px 14px!important;pointer-events:auto}
  ${S} .hm-tb{position:relative!important;left:auto!important;top:auto!important;width:100%;height:52px;border-radius:7px}
  ${S} .hm7 .times{grid-template-columns:1fr;gap:8px}
  ${S} .hm7 .total b{font-size:70px}
  html${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:12px 22px;gap:10px}
  ${S} .footer span{font-size:14px}
}
`,
  slides: [
    s(1, "เปิดสมัยประชุม", `<div class="tag" data-animate><span class="hm-k">ครั้งที่ 14</span><br>ที่ประชุมเด็กและเยาวชน<br>สามร้อยที่นั่ง หนึ่งเสียงร่วม</div>
      <div class="t"><span class="hm-en">14 · สมัยสามัญ</span><h1 data-words>ห้องนี้เริ่ม<br>ที่ทุกเสียง</h1><p data-animate>สมาชิก 300 คนจากสามเครือข่ายมาใช้หนึ่งสมัยประชุมเดียวกัน โดยไม่มีพรรคการเมืองหรือสัญลักษณ์ทางการใดอยู่ในภาพ</p></div>`),
    s(2, "วาระที่เสนอ", `<div class="t"><h2 data-words>สามวาระ<br>จึงต้องจัดลำดับ</h2><p data-animate>งบประมาณที่โปร่งใส สิทธิของนักเรียน และพื้นที่สีเขียว ใช้เสียงชุดเดียวกันในการจัดลำดับความสำคัญ</p></div>
      <div class="note"><b>204</b><span>เสียงสนับสนุนทั้งสามวาระ จากทั้งหมด 300 ที่นั่ง</span></div>`),
    s(3, "ลงคะแนน", `<div class="t"><h2 data-words>ปรับจุดยืน<br>ผลเปลี่ยนทันที</h2><p data-animate>เสียงเห็นชอบต้องมากกว่า 150 จาก 300 ที่นั่ง</p></div>
      <div class="board" data-animate><div class="board-top"><b id="hmFor">210</b><small id="hmSide">เห็นชอบ<br>จาก 300 ที่นั่ง</small></div><div class="bar"><i id="hmBar" style="display:block;height:100%;width:70%;background:${R}"></i></div><p class="vote-result" id="hmResult">เห็นชอบ 210 · ไม่เห็นชอบ 90 · งด 0</p></div>
      <div class="hm-votes">${groupHtml}</div>`),
    s(4, "เส้นทางร่างกฎหมาย", `<div class="t"><h2 data-words>หกประตู<br>หนึ่งข้อเสนอ</h2><p data-animate>ข้อเสนอผ่านการรับฟัง การกลั่นกรอง และการลงมติในหกประตู</p></div>
      <div class="arrive"><b>37 วัน</b><span>จากรับเรื่องถึงประกาศใช้</span></div>
      <div class="hm-steps"><span>1 · รับเรื่องประชาชน</span><span>2 · ตรวจสาระสำคัญ</span><span>3 · รับฟังสาธารณะ</span><span>4 · กลั่นกรองถ้อยคำ</span><span>5 · ลงคะแนนรายมาตรา</span><span>6 · ประกาศและติดตาม</span></div>`),
    s(5, "การเข้าร่วมสมัย", `<div class="t"><h2 data-words>ความถี่การเข้าร่วม<br>สะท้อนที่สีของที่นั่ง</h2><p data-animate>บันทึกการเข้าร่วมห้าการประชุม สมาชิกที่เข้าร่วมมากกว่าจะมีสีเขียวเข้มกว่า</p></div>
      <div class="heat-main"><b>55.5%</b><span>อัตราเข้าร่วมเฉลี่ยของทั้งสมัย</span></div>
      <div class="heat-key"><div><i style="background:#ded7c8"></i><b>ไม่เข้าร่วม 23</b></div><div><i style="background:#a9c9bd"></i><b>1 ครั้ง 38</b></div><div><i style="background:#78a99b"></i><b>2 ครั้ง 57</b></div><div><i style="background:#3f7d6e"></i><b>3 ครั้ง 84</b></div><div><i style="background:#285f57"></i><b>4 ครั้ง 62</b></div><div><i style="background:#173f3b"></i><b>5 ครั้ง 36</b></div></div>`),
    s(6, "คณะกรรมการ", `<div class="t"><h2 data-words>สี่โต๊ะ<br>ภารกิจไม่ซ้ำกัน</h2><p data-animate>แต่ละโต๊ะมีขอบเขตงานคนละแบบ จึงใช้เอกสาร จำนวนรอบ และเวลาต่างกัน</p></div>
      <div class="panels" data-animate><span class="num">คณะกรรมการ</span><strong id="hmCommittee">งบและติดตามผล</strong><p id="hmCommitteeNote">ทบทวนตัวเลข 14 รายการก่อนเสนอที่ประชุมใหญ่</p></div>${tableHtml}`),
    s(7, "เวลาอภิปราย", `<div class="t"><h2 data-words>เวลาอภิปราย<br>ตามเสียงจริง</h2><p data-animate>หนึ่งสมัยใช้เวลาอภิปราย 132 นาที แต่ละสีคือส่วนที่สมาชิกใช้จริง</p></div>
      <div class="total"><b>132</b><span>นาที · รวมทุกฝ่าย</span></div>
      <div class="times"><div><i style="background:${R}"></i><span>งบและติดตามผล</span><b>45 นาที</b></div><div><i style="background:${T}"></i><span>กฎหมายและสิทธิ</span><b>41 นาที</b></div><div><i style="background:${BZ}"></i><span>การศึกษาและเยาวชน</span><b>28 นาที</b></div><div><i style="background:${N}"></i><span>พื้นที่และสิ่งแวดล้อม</span><b>18 นาที</b></div></div>`),
    s(8, "ปิดสมัยประชุม", `<div class="t"><h1 data-words>ห้องเงียบลง<br>แต่เสียงยังอยู่</h1><p data-animate>เมื่อไฟปิดเหลือเพียงหนึ่งที่นั่งที่ยังสว่าง ที่นั่นคือคำถามที่ทุกคนรับกลับไป</p></div><div class="sign">ปิดสมัยที่ 14 · เปิดรับข้อเสนอรอบถัดไป</div>`),
  ].join(""),
  script: liveJs + String.raw`
{
  const W=1280,H=720,PI=Math.PI,tau=PI*2;
  const C={ground:'#f5f1e8',paper:'#fbf8f1',navy:'#1f2a44',bronze:'#8c6d3f',red:'#a23b3b',green:'#3f7d6e',stone:'#c9c2b2',dark:'#111a2d',cream:'#f5efe2',shade:'#d8cfbd'};
  const state={votes:['for','for','against'],committee:0,voteTick:0};
  const groupSizes=[105,105,90];
  const committeeData=[['งบและติดตามผล','ทบทวนตัวเลข 14 รายการก่อนเสนอที่ประชุมใหญ่'],['กฎหมายและสิทธิ','ตรวจถ้อยคำกับผู้มีส่วนได้ส่วนเสีย 3 รอบ'],['การศึกษาและเยาวชน','ติดตามโครงการนำร่องใน 12 โรงเรียน'],['พื้นที่และสิ่งแวดล้อม','ประสานข้อเสนอจาก 7 ชุมชนริมน้ำ']];
  const mix=(a,b,k)=>a+(b-a)*k,ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
  const rr=(c,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()};
  const fit=(c,w,h,fn)=>{const k=Math.max(w/W,h/H);c.save();c.translate((w-W*k)/2,(h-H*k)/2);c.scale(k,k);fn();c.restore()};
  const lin=(c,x0,y0,x1,y1,a,b)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const rad=(c,x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const seatRings=[24,30,36,40,42,44,44,40];
  function makeSeats(cx,cy,r0,dr,start,end,gap,ys=.92){
    const out=[];let idx=0;
    for(let j=0;j<seatRings.length;j++)for(let i=0;i<seatRings[j];i++){
      const q=(i+.5)/seatRings[j];
      const a=(start+(end-start)*q+(q>.5?gap:0)-gap*.5)*PI/180;
      const r=r0+dr*j+(i%2)*3;
      out.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r*ys,r:r,ring:j,angle:a,i:idx++});
    }
    return out;
  }
  const coverSeats=makeSeats(884,690,196,49,212,351,2.6,.92);
  const voteSeats=makeSeats(890,684,170,45,195,351,2.2,.94);
  const heatSeats=makeSeats(890,684,165,46,212,351,2.2,.94);
  const ringSeats=makeSeats(916,365,128,32,184,356,2.2,.82);
  const closeSeats=makeSeats(890,698,216,51,205,350,2.8,.9);
  const voteGroups=[[0,105],[105,105],[210,90]],HOT=[];
  const rnd=live.rand(91),heatDist=[23,38,57,84,62,36];
  heatDist.forEach((n,level)=>{for(let i=0;i<n;i++)HOT.push(level)});
  for(let i=HOT.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1)),q=HOT[i];HOT[i]=HOT[j];HOT[j]=q}
  const countHOT=()=>{const q=[0,0,0,0,0,0];for(let i=0;i<300;i++)q[HOT[i]]++;return q};const hotCounts=countHOT();
  const hotCol=['#ded7c8','#a9c9bd','#78a99b','#3f7d6e','#285f57','#173f3b'];
  const voteCol={for:C.red,against:C.navy,abstain:C.green};
  const voteSeatState=i=>{const v=state.votes[i<105?0:i<210?1:2];return v};
  const voteCounts=()=>{let f=0,a=0,b=0;groupSizes.forEach((g,i)=>{const v=state.votes[i];if(v==='for')f+=g;else if(v==='against')a+=g;else b+=g});return{f:f,a:a,b:b}};

  function background(c,n,t){
    c.fillStyle=rad(c,230,120,860,'#fffaf0',C.ground);c.fillRect(0,0,W,H);
    c.fillStyle=lin(c,0,0,1280,720,'rgba(140,109,63,.10)','rgba(31,42,68,.05)');c.fillRect(0,0,W,H);
    if(n!==1){c.fillStyle='rgba(140,109,63,.09)';for(let x=42;x<1280;x+=91)c.fillRect(x,0,1,H)}
    const g=c.createLinearGradient(0,590,0,720);g.addColorStop(0,'rgba(31,42,68,0)');g.addColorStop(1,'rgba(31,42,68,.10)');c.fillStyle=g;c.fillRect(0,590,W,130);
  }
  function dust(c,t,x0,y0,x1,y1,count,seed){
    const r=live.rand(seed);
    for(let i=0;i<count;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),a=.08+.15*r();c.fillStyle='rgba(140,109,63,'+(a*(.6+.4*Math.sin(t*.5+r()*6)))+')';c.beginPath();c.arc(x+Math.sin(t*.2+i)*2,y+Math.cos(t*.18+i)*2,1+r()*1.4,0,tau);c.fill()}
  }
  function lightBeam(c,x,y,ang,len,width,alpha){
    c.save();c.translate(x,y);c.rotate(ang);const g=c.createLinearGradient(0,0,len,0);g.addColorStop(0,'rgba(255,244,212,'+alpha+')');g.addColorStop(1,'rgba(255,244,212,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,-5);c.lineTo(len,-width);c.lineTo(len,width);c.lineTo(0,5);c.closePath();c.fill();c.restore();
  }
  function seat(c,p,scale,col,kind,t,i){
    const x=p.x,y=p.y,r=scale;
    c.fillStyle='rgba(18,24,38,.18)';c.beginPath();c.ellipse(x+4,y+5,r*1.38,r*.76,0,0,tau);c.fill();
    c.fillStyle=kind==='ghost'?'rgba(31,42,68,.10)':'#7b6547';c.beginPath();c.arc(x,y,r*1.05,0,tau);c.fill();
    const bh=.58+.06*Math.sin(t*.42+p.ring*.58);
    c.fillStyle=kind==='ghost'?'rgba(31,42,68,.12)':lin(c,x-r,y-r,x+r,y+r,rgb(col,.72),rgb(col,.98));c.beginPath();c.arc(x,y,r*.83,0,tau);c.fill();
    c.fillStyle=kind==='ghost'?'rgba(245,241,232,.08)':'rgba(255,248,226,'+(.14+.10*bh)+')';c.beginPath();c.arc(x-r*.22,y-r*.25,r*.37,0,tau);c.fill();
    c.strokeStyle=kind==='ghost'?'rgba(31,42,68,.08)':'rgba(18,24,38,.34)';c.lineWidth=Math.max(.55,r*.11);c.beginPath();c.arc(x,y,r*.83,0,tau);c.stroke();
    if(kind!=='ghost'){c.fillStyle='rgba(255,246,219,.30)';c.beginPath();c.arc(x-r*.45,y+r*.3,r*.12,0,tau);c.fill();c.fillStyle='rgba(18,24,38,.35)';c.beginPath();c.arc(x+r*.43,y-r*.22,r*.10,0,tau);c.fill()}
  }
  function rgb(hex,a){const h=hex.replace('#',''),v=h.length===3?h.split('').map(x=>x+x).join(''):h,n=parseInt(v,16);return'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
  function drawHemi(c,seats,{scale=8,ghost=false,rest=f=>'',t=0,clipY=660,color=C.stone}={}){
    c.save();c.beginPath();c.rect(0,0,W,clipY);c.clip();
    c.fillStyle='rgba(31,42,68,.07)';c.beginPath();c.ellipse(seats[160].x,seats[160].y+72,520,380,0,0,tau);c.fill();
    c.strokeStyle='rgba(140,109,63,.28)';c.lineWidth=2;for(let r=118;r<=500;r+=76){c.beginPath();c.ellipse(seats[0].x+seats[160].x?532:786,620,r*1.22,r*.78,0,PI,0);c.stroke()}
    for(const q of seats)seat(c,q,scale,rest(q)||color,ghost?'ghost':'normal',t,q.i);
    c.restore();
  }
  function desk(c,x,y,w,h,dark=true){
    c.fillStyle='rgba(12,18,31,.25)';rr(c,x+16,y+20,w,h,14);c.fill();
    c.fillStyle=dark?lin(c,x,y,x+w,y+h,'#17233a','#283650'):lin(c,x,y,x+w,y+h,'#9b7b4d','#6a5036');rr(c,x,y,w,h,16);c.fill();
    c.strokeStyle=dark?'rgba(255,245,215,.16)':'rgba(255,244,218,.42)';c.lineWidth=3;rr(c,x+7,y+7,w-14,h-14,11);c.stroke();
    c.fillStyle='rgba(245,241,232,.94)';rr(c,x+w-122,y+16,82,62,4);c.fill();c.fillStyle='rgba(140,109,63,.35)';for(let i=0;i<3;i++)c.fillRect(x+w-110,y+29+i*12,58-(i*9),3);
    c.fillStyle='rgba(140,109,63,.25)';c.beginPath();c.moveTo(x+w-30,y-2);c.lineTo(x+w-18,y-2);c.lineTo(x+w+10,y+50);c.lineTo(x+w-2,y+50);c.closePath();c.fill();
  }
  function readingDesk(c,x,y,w,h,tone=0){
    c.fillStyle='rgba(17,25,43,.19)';rr(c,x+14,y+18,w,h,18);c.fill();
    c.fillStyle=lin(c,x,y,x+w,y+h,tone?'#dfd1b3':'#e9dfc8',tone?'#beaa84':'#cdbf9f');rr(c,x,y,w,h,18);c.fill();
    c.strokeStyle='rgba(31,42,68,.48)';c.lineWidth=4;rr(c,x+5,y+5,w-10,h-10,13);c.stroke();
    c.strokeStyle='rgba(255,254,242,.58)';c.lineWidth=2;c.beginPath();c.moveTo(x+26,y+15);c.lineTo(x+w-26,y+15);c.stroke();
    c.strokeStyle='rgba(120,91,54,.17)';c.lineWidth=1.2;
    for(let i=0;i<11;i++){const yy=y+28+i*(h-48)/11;c.beginPath();c.moveTo(x+18,yy);c.bezierCurveTo(x+w*.32,yy-4,x+w*.64,yy+5,x+w-18,yy-1);c.stroke()}
    for(const q of [[x+18,y+18,1],[x+w-18,y+18,-1],[x+18,y+h-18,1],[x+w-18,y+h-18,-1]]){c.fillStyle='rgba(140,109,63,.45)';c.beginPath();c.arc(q[0],q[1],3.2,0,tau);c.fill()}
  }
  function benchPaper(c,x,y,w,h,rot,ink,i){
    c.save();c.translate(x,y);c.rotate(rot);c.fillStyle='rgba(18,25,40,.18)';rr(c,-w/2+3,-h/2+4,w,h,2);c.fill();
    c.fillStyle=lin(c,-w/2,-h/2,w/2,h/2,'#fffdf5','#e8dfc9');rr(c,-w/2,-h/2,w,h,2);c.fill();
    c.strokeStyle='rgba(31,42,68,.27)';c.lineWidth=.8;c.stroke();
    c.fillStyle=ink;c.fillRect(-w*.31,-h*.28,w*.54,1.1);c.fillRect(-w*.31,-h*.06,w*.42,1);c.fillRect(-w*.31,h*.16,w*.34,1);
    if(i%4===0){c.fillStyle='rgba(162,59,59,.75)';c.beginPath();c.arc(w*.31,h*.27,1.7,0,tau);c.fill()}
    c.restore();
  }
  function seatedPerson(c,x,y,ang,s,col,t,i){
    const bob=Math.sin(t*.7+i*.6)*1.2;
    c.save();c.translate(x,y+bob);c.rotate(ang+PI/2);
    c.fillStyle='rgba(17,25,43,.20)';c.beginPath();c.ellipse(4,8,18*s,10*s,0,0,tau);c.fill();
    c.fillStyle=lin(c,-17*s,-8*s,17*s,15*s,col,rgb(col,.76));rr(c,-16*s,-1*s,32*s,19*s,9*s);c.fill();
    c.strokeStyle='rgba(255,248,225,.42)';c.lineWidth=1.4;c.beginPath();c.moveTo(-10*s,2*s);c.quadraticCurveTo(0,5*s,11*s,1*s);c.stroke();
    c.fillStyle='#c9976f';c.beginPath();c.arc(0,-9*s,9.2*s,0,tau);c.fill();
    c.fillStyle=i%3===0?'#3c352d':i%3===1?'#6a4b2e':'#202a3a';c.beginPath();c.arc(-.8*s,-11.2*s,8.8*s,PI*1.02,PI*2.05);c.fill();
    c.fillStyle='rgba(255,237,205,.5)';c.beginPath();c.arc(-2.2*s,-9*s,2.2*s,0,tau);c.fill();
    c.fillStyle='rgba(31,42,68,.55)';c.beginPath();c.arc(-3*s,-9.6*s,1,0,tau);c.arc(3.4*s,-9.6*s,1,0,tau);c.fill();
    c.restore();
  }
  function aisleRibbon(c,t){
    const segs=[[[-40,640],[210,616],[430,585],[620,548]],[[620,548],[820,506],[1020,458],[1320,382]]];
    c.lineCap='round';
    c.strokeStyle='rgba(18,25,40,.19)';c.lineWidth=244;segs.forEach(q=>{c.beginPath();c.moveTo(...q[0]);c.bezierCurveTo(...q[1],...q[2],...q[3]);c.stroke()});
    segs.forEach(q=>{c.strokeStyle='#b7a683';c.lineWidth=230;c.beginPath();c.moveTo(...q[0]);c.bezierCurveTo(...q[1],...q[2],...q[3]);c.stroke()});
    segs.forEach(q=>{c.strokeStyle=lin(c,0,650,1280,390,'#eee5d0','#d8caaa');c.lineWidth=204;c.beginPath();c.moveTo(...q[0]);c.bezierCurveTo(...q[1],...q[2],...q[3]);c.stroke()});
    segs.forEach(q=>{c.strokeStyle='rgba(140,109,63,.74)';c.lineWidth=86;c.beginPath();c.moveTo(...q[0]);c.bezierCurveTo(...q[1],...q[2],...q[3]);c.stroke()});
    segs.forEach(q=>{c.strokeStyle='rgba(255,246,220,.48)';c.lineWidth=3;c.beginPath();c.moveTo(q[0][0],q[0][1]-43);c.bezierCurveTo(q[1][0],q[1][1]-43,q[2][0],q[2][1]-43,q[3][0],q[3][1]-43);c.stroke();c.beginPath();c.moveTo(q[0][0],q[0][1]+43);c.bezierCurveTo(q[1][0],q[1][1]+43,q[2][0],q[2][1]+43,q[3][0],q[3][1]+43);c.stroke()});
    for(let i=0;i<19;i++){const x=-20+i*68,y=634-(x/1280)*242;c.strokeStyle='rgba(31,42,68,.13)';c.lineWidth=1.5;c.beginPath();c.moveTo(x-14,y+24);c.lineTo(x+14,y-22);c.stroke()}
  }
  function chamberDoor(c,x,y,i,t){
    const w=94,h=200,glow=.12+.08*Math.sin(t*.62+i*1.15);
    c.save();c.translate(x,y);
    c.fillStyle='rgba(17,25,43,.22)';c.beginPath();c.ellipse(w/2+13,h+12,57,13,0,0,tau);c.fill();
    c.fillStyle=lin(c,0,0,w,h,'#8b6a3f','#513d27');rr(c,0,0,w,h,24);c.fill();c.strokeStyle='rgba(31,42,68,.72)';c.lineWidth=3;c.stroke();
    c.fillStyle=lin(c,10,10,w-10,h-10,'#263953','#15243b');rr(c,9,8,w-18,h-17,17);c.fill();
    c.strokeStyle='rgba(255,245,215,.34)';c.lineWidth=2;rr(c,12,11,w-24,h-23,14);c.stroke();
    c.fillStyle=lin(c,16,17,w-16,h-20,i%3===0?'#9d3a36':'#734d2f',i%3===0?'#652226':'#3e2d1f');rr(c,15,14,w-30,h-26,12);c.fill();
    c.strokeStyle='rgba(23,28,36,.62)';c.lineWidth=1.5;c.stroke();
    c.fillStyle='rgba(245,241,232,.16)';rr(c,22,48,w-44,54,6);c.fill();c.strokeStyle='rgba(255,246,221,.36)';c.lineWidth=1.5;c.stroke();
    c.fillStyle='rgba(245,241,232,.12)';rr(c,22,112,w-44,57,6);c.fill();c.stroke();
    c.fillStyle='rgba(255,248,226,.80)';rr(c,w-28,99,7,19,3);c.fill();c.fillStyle='rgba(31,42,68,.48)';c.beginPath();c.arc(w-25,102,3,0,tau);c.fill();
    for(let j=0;j<3;j++){c.fillStyle='rgba(223,188,113,.78)';rr(c,8,42+j*58,6,18,2);c.fill()}
    c.fillStyle='rgba(231,199,128,.88)';rr(c,w/2-14,13,28,13,4);c.fill();c.fillStyle='#3f3020';c.font='600 10px "Sarabun"';c.textAlign='center';c.fillText(String(i+1),w/2,23);
    c.fillStyle='rgba(255,235,181,'+glow+')';c.beginPath();c.ellipse(w/2,h+5,43,18,0,0,tau);c.fill();
    if(i===((Math.floor(t*.42)+2)%6)){c.fillStyle='rgba(255,235,181,.18)';c.beginPath();c.moveTo(12,22);c.lineTo(w-12,22);c.lineTo(w+70,h+15);c.lineTo(-62,h+15);c.closePath();c.fill()}
    c.restore();
  }
  function roundTable(c,x,y,R,active,t,idx){
    c.fillStyle='rgba(17,25,43,.20)';c.beginPath();c.ellipse(x+12,y+18,R*1.08,R*.82,0,0,tau);c.fill();
    for(let i=0;i<8;i++){const a=i/8*tau+.2;const sx=x+Math.cos(a)*R*1.22,sy=y+Math.sin(a)*R*1.04;c.fillStyle='rgba(31,42,68,.14)';c.beginPath();c.ellipse(sx+4,sy+6,18,13,a,0,tau);c.fill();c.fillStyle=i===idx&&active?C.red:C.stone;c.beginPath();c.arc(sx,sy,14,0,tau);c.fill();c.strokeStyle='rgba(31,42,68,.35)';c.lineWidth=2;c.stroke()}
    const g=c.createRadialGradient(x-R*.35,y-R*.42,4,x,y,R);g.addColorStop(0,'#fff8e8');g.addColorStop(.28,'#dccda8');g.addColorStop(.7,active?'#a07a43':'#82633a');g.addColorStop(1,active?'#684b27':'#4d3b26');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,tau);c.fill();c.strokeStyle='rgba(22,26,34,.55)';c.lineWidth=4;c.stroke();
    c.strokeStyle='rgba(255,247,223,.38)';c.lineWidth=2;c.beginPath();c.arc(x,y,R*.89,PI*1.02,PI*1.56);c.stroke();
    for(let i=0;i<7;i++){const a=i*2.31+idx;c.save();c.translate(x+Math.cos(a)*R*.57,y+Math.sin(a)*R*.54);c.rotate(a);c.fillStyle='rgba(251,248,241,.90)';rr(c,-12,-17,24,34,2);c.fill();c.fillStyle='rgba(31,42,68,.35)';c.fillRect(-7,-10,14,2);c.fillRect(-7,-5,10,2);c.restore()}
    if(active){c.strokeStyle=C.red;c.lineWidth=4;c.beginPath();c.arc(x,y,R+8,0,tau);c.stroke()}
  }
  function arcPath(c,x,y,r,a0,a1){c.beginPath();c.arc(x,y,r,a0,a1)}
  function ringSector(c,x,y,r0,r1,a0,a1,color,alpha){
    c.beginPath();c.arc(x,y,r1,a0,a1);c.arc(x,y,r0,a1,a0,true);c.closePath();c.fillStyle=rgb(color,alpha);c.fill();
  }

  const scenes={
    1(c,t){
      lightBeam(c,205,90,.45,680,220,.15);dust(c,t,510,70,1250,660,48,19);
      drawHemi(c,coverSeats,{scale:9.2,t,color:C.stone,rest:q=>q.ring%3===0?mix(C.stone,C.bronze,.24):C.stone});
      readingDesk(c,42,92,330,138,0);
      desk(c,48,246,558,378,true);
      c.fillStyle='rgba(255,245,218,.24)';c.beginPath();c.ellipse(327,250,196,26,0,0,tau);c.fill();
      for(let i=0;i<9;i++){const x=590+i*70,y=150+((i*53)%280);c.fillStyle='rgba(245,241,232,.16)';c.beginPath();c.arc(x,y,18,0,tau);c.fill()}
      for(let i=0;i<7;i++){const a=221+i*18;const x=884+Math.cos(a*PI/180)*560,y=690+Math.sin(a*PI/180)*530;c.fillStyle='rgba(255,246,220,'+(.24+.25*Math.sin(t*.48+i))+')';c.beginPath();c.arc(x,y,5,0,tau);c.fill()}
    },
    2(c,t){
      const cx=866,cy=792,ys=.84;
      lightBeam(c,440,26,1.25,800,300,.17);dust(c,t,520,360,1280,660,48,31);
      const benches=[
        {r:452,a0:188,a1:347,seats:34,col:'#8b6c43',accent:'#9c3a34'},
        {r:374,a0:194,a1:341,seats:30,col:'#765a37',accent:'#3f7d6e'},
        {r:296,a0:202,a1:335,seats:26,col:'#9a7a4c',accent:'#1f2a44'}
      ];
      c.fillStyle='rgba(31,42,68,.07)';c.beginPath();c.ellipse(cx,cy,510,170,0,0,tau);c.fill();
      benches.forEach((b,j)=>{
        const a0=b.a0*PI/180,a1=b.a1*PI/180;
        c.strokeStyle='rgba(21,27,37,.25)';c.lineWidth=66;arcPath(c,cx+12,cy+18,b.r,a0,a1);c.stroke();
        c.strokeStyle=b.col;c.lineWidth=58;arcPath(c,cx,cy,b.r,a0,a1);c.stroke();
        c.strokeStyle='rgba(39,31,23,.46)';c.lineWidth=8;arcPath(c,cx,cy+25,b.r,a0,a1);c.stroke();
        c.strokeStyle='rgba(255,246,220,.38)';c.lineWidth=5;arcPath(c,cx,cy-21,b.r,a0,a1);c.stroke();
        for(let s=0;s<17;s++){const a=a0+(a1-a0)*(s+.5)/17,r=b.r+Math.sin(t*.35+s*.8)*1.1,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*ys;if(s%4===0){c.fillStyle='rgba(31,42,68,.20)';c.beginPath();c.ellipse(x+5,y+12,8,15,a+PI/2,0,tau);c.fill()}}
        for(let i=0;i<b.seats;i++){
          const q=(i+.5)/b.seats,a=a0+(a1-a0)*q,r=b.r+Math.sin(t*.48+i*.83+j)*1.4;
          const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*ys-3;
          if(i%4===1)seatedPerson(c,x,y,a,.90,j===0?'#785a35':j===1?'#8c6c43':'#654d31',t,i+j*31);
          else benchPaper(c,x,y,31+(i%3)*3,18+(i%2)*2,a+PI/2,i%3===0?b.accent:'rgba(31,42,68,.62)',i);
        }
        for(let i=0;i<7;i++){const a=a0+(a1-a0)*(i+.5)/7,r=b.r-31;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*ys;c.fillStyle='rgba(255,241,201,'+(.16+.10*Math.sin(t*.55+i+j))+')';c.beginPath();c.arc(x,y,5,0,tau);c.fill()}
      });
      for(let i=0;i<18;i++){const a=(204+i*7.4)*PI/180,r=424+Math.sin(i*1.7)*20;c.fillStyle='rgba(140,109,63,.14)';c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r*ys,2.5,0,tau);c.fill()}
    },
    3(c,t){
      lightBeam(c,420,40,.85,600,170,.12);
      drawHemi(c,voteSeats,{scale:7.5,t,clipY:658,rest:q=>voteCol[voteSeatState(q.i)]});
      const vc=voteCounts(),width=Math.min(416,Math.max(0,vc.f/300*416));
      c.fillStyle='rgba(31,42,68,.12)';rr(c,72,506,416,12,2);c.fill();
      c.fillStyle=C.red;rr(c,72,506,width,12,2);c.fill();
      c.fillStyle=C.bronze;c.fillRect(72+416*151/300-2,486,4,58);
      c.fillStyle='rgba(251,248,241,.92)';rr(c,62,468,160,46,8);c.fill();c.fillStyle=C.navy;c.font='600 16px "Sarabun"';c.fillText('151 เสียงขึ้นไป',78,497);
      c.fillStyle='rgba(18,25,39,.14)';rr(c,60,468,484,166,8);c.fill();
      c.fillStyle='#fbf8f1';rr(c,53,458,484,166,8);c.fill();c.strokeStyle='rgba(31,42,68,.34)';c.lineWidth=2;c.stroke();
      for(let i=0;i<42;i++){const a=(190+i*4.1)*PI/180,r=485+Math.sin(i*1.7)*18;c.fillStyle='rgba(255,247,224,'+(.08+.07*Math.sin(t*.55+i))+')';c.beginPath();c.arc(890+Math.cos(a)*r,684+Math.sin(a)*r*.94,1.8+(i%3),0,tau);c.fill()}
      dust(c,t,540,80,1260,620,34,39);
    },
    4(c,t){
      lightBeam(c,560,18,1.18,820,260,.14);
      aisleRibbon(c,t);
      readingDesk(c,42,208,508,330,1);
      const doors=[594,706,818,930,1042,1154];
      doors.forEach((x,i)=>chamberDoor(c,x,430-i*25,i,t));
      const f=((t*.075)%1),u=f,u2=1-u;
      const bx=(u2*u2*u2*-20+3*u2*u2*u*300+3*u2*u*u*760+u*u*u*1320);
      const by=(u2*u2*u2*650+3*u2*u2*u*600+3*u2*u*u*520+u*u*u*420);
      c.fillStyle='rgba(17,25,43,.22)';c.beginPath();c.ellipse(bx+6,by+18,24,11,0,0,tau);c.fill();
      c.save();c.translate(bx,by);c.rotate(.16);c.fillStyle='#fffaf0';rr(c,-22,-15,44,30,4);c.fill();c.strokeStyle='rgba(31,42,68,.35)';c.lineWidth=1.5;c.stroke();c.fillStyle=C.red;c.beginPath();c.arc(13,-8,4,0,tau);c.fill();c.fillStyle='rgba(31,42,68,.48)';for(let k=0;k<3;k++)c.fillRect(-15,-9+k*8,23,2);c.restore();
      dust(c,t,560,80,1250,580,42,47);
    },
    5(c,t){
      lightBeam(c,370,20,.95,680,210,.1);
      drawHemi(c,heatSeats,{scale:7.4,t,rest:q=>hotCol[HOT[q.i]]});
      for(let i=0;i<hotCounts.length;i++){const a=-(96+i*20)*PI/180,x=878+Math.cos(a)*550,y=642+Math.sin(a)*510;c.fillStyle=hotCol[i];c.beginPath();c.arc(x,y,14,0,tau);c.fill();c.strokeStyle='rgba(31,42,68,.25)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(31,42,68,.7)';c.font='500 15px "Sarabun"';c.fillText(String(hotCounts[i]),x-7,y+29)}
      for(let i=0;i<18;i++){const a=(i%6)/6*tau+t*.06,x=890+Math.cos(a)*(190+Math.floor(i/6)*68),y=684+Math.sin(a)*(170+Math.floor(i/6)*54);c.strokeStyle='rgba(63,125,110,'+(.12+.1*Math.sin(t*.6+i))+')';c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,tau);c.stroke()}
      for(let i=0;i<38;i++){const a=(206+i*3.8)*PI/180,r=490+Math.sin(i*1.9)*16;c.fillStyle='rgba(255,249,231,'+(.10+.09*Math.sin(t*.5+i))+')';c.beginPath();c.arc(890+Math.cos(a)*r,684+Math.sin(a)*r*.94,1.8,0,tau);c.fill()}
    },
    6(c,t){
      lightBeam(c,540,50,1.05,730,230,.12);
      readingDesk(c,40,288,478,270,0);
      roundTable(c,874,223,112,state.committee===0,t,0);
      roundTable(c,1079,347,132,state.committee===1,t,1);
      roundTable(c,761,455,101,state.committee===2,t,2);
      roundTable(c,1027,558,118,state.committee===3,t,3);
      for(let i=0;i<10;i++){const x=650+((i*47)%560),y=120+((i*83)%490);if(y>120&&x>620){c.fillStyle='rgba(140,109,63,.15)';c.beginPath();c.arc(x,y,2,0,tau);c.fill()}}
      for(let i=0;i<4;i++){const x=[874,1079,761,1027][i],y=[223,347,455,558][i];const a=.35+Math.sin(t*.55+i)*.17;c.strokeStyle='rgba(140,109,63,'+a+')';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(540+(i%2)*60,90+i*55);c.stroke()}
    },
    7(c,t){
      lightBeam(c,500,30,1.1,720,230,.12);
      const x=948,y=350,R=284;c.fillStyle='rgba(17,25,43,.15)';c.beginPath();c.arc(x+16,y+24,R+38,0,tau);c.fill();
      c.fillStyle=lin(c,x-R,y-R,x+R,y+R,'#fbf8f1','#e4dac6');c.beginPath();c.arc(x,y,R+34,0,tau);c.fill();c.strokeStyle=C.navy;c.lineWidth=6;c.stroke();c.strokeStyle='rgba(140,109,63,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,R+21,0,tau);c.stroke();
      const mins=[45,41,28,18],cols=[C.red,C.green,C.bronze,C.navy],total=132;let a0=-PI/2;mins.forEach((m,i)=>{const a1=a0+m/total*tau-.025;c.fillStyle=cols[i];c.beginPath();c.arc(x,y,R,a0,a1);c.arc(x,y,R-66,a1,a0,true);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=2;c.beginPath();c.arc(x,y,R-3,a0+.01,a1-.01);c.stroke();a0=a1+.025});
      c.fillStyle=rad(c,x-24,y-30,18,'#fffdf6','#cbbf9f');c.beginPath();c.arc(x,y,R-76,0,tau);c.fill();c.strokeStyle='rgba(31,42,68,.5)';c.lineWidth=3;c.stroke();
      for(let i=0;i<60;i++){const a=i/60*tau,r0=R+5,r1=R+(i%5===0?16:10);c.strokeStyle=i%5===0?C.navy:'rgba(31,42,68,.45)';c.lineWidth=i%5===0?2:1;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}
      const hand=-PI/2+(t*.09)%tau;c.strokeStyle='rgba(16,23,38,.3)';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x+3,y+5);c.lineTo(x+Math.cos(hand)*195+7,y+Math.sin(hand)*195+10);c.stroke();c.strokeStyle=C.bronze;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(hand)*195,y+Math.sin(hand)*195);c.stroke();c.fillStyle=C.navy;c.beginPath();c.arc(x,y,10,0,tau);c.fill();
      for(let i=0;i<26;i++){const a=(190+i*6)*PI/180,r=190+Math.sin(i*2.2)*45;c.fillStyle='rgba(31,42,68,.10)';c.beginPath();c.arc(350+Math.cos(a)*r,410+Math.sin(a)*r*.65,4,0,tau);c.fill()}
    },
    8(c,t){
      lightBeam(c,950,40,2.12,760,270,.16);
      for(const q of closeSeats){const near=Math.hypot(q.x-810,q.y-280);seat(c,{...q},6.8,'rgba(31,42,68,.16)','ghost',t*.45,q.i);if(near<130){const glow=.15+.07*Math.sin(t*.8);c.fillStyle='rgba(255,239,187,'+glow+')';c.beginPath();c.arc(q.x,q.y,24,0,tau);c.fill()}}
      const hx=795,hy=304;lightBeam(c,hx,hy,.99,430,125,.19);
      c.fillStyle='rgba(15,22,37,.22)';c.beginPath();c.ellipse(hx+18,hy+53,88,38,0,0,tau);c.fill();
      c.fillStyle='rgba(140,109,63,.28)';c.beginPath();c.arc(hx,hy,185,0,tau);c.fill();
      c.fillStyle=lin(c,hx-72,hy-80,hx+72,hy+60,'#fff8dc','#c5984d');rr(c,hx-70,hy-78,140,146,46);c.fill();c.strokeStyle='rgba(31,42,68,.52)';c.lineWidth=6;c.stroke();
      c.fillStyle=lin(c,hx-55,hy-61,hx+55,hy+40,'#fffdf5','#d9c89f');rr(c,hx-53,hy-58,106,110,34);c.fill();
      c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.arc(hx-28,hy-26,26,0,tau);c.fill();c.fillStyle=C.red;c.beginPath();c.arc(hx,hy+2,12,0,tau);c.fill();
      for(let i=0;i<34;i++){const a=-(30+i*3.2)*PI/180,r=395-(i%7)*15;c.fillStyle='rgba(255,239,185,'+(.08+.1*Math.sin(t*.55+i))+')';c.beginPath();c.arc(874+Math.cos(a)*r,640+Math.sin(a)*r*.91,2+(i%3),0,tau);c.fill()}
      dust(c,t,600,50,1280,630,28,71);
    },
  };

  live.canvas('.hm-scene',function(c,w,h,t){
    const n=+c.canvas.dataset.scene;fit(c,w,h,function(){background(c,n,t);scenes[n](c,t)});
  },{rest:4,fit:true});

  const $=i=>document.getElementById(i), scene=n=>document.querySelector('.hm-scene[data-scene="'+n+'"]');
  const voteOrder=['for','against','abstain'];
  live.pick('#hmVote0',i=>{state.votes[0]=voteOrder[i];syncVote()},0);
  live.pick('#hmVote1',i=>{state.votes[1]=voteOrder[i];syncVote()},0);
  live.pick('#hmVote2',i=>{state.votes[2]=voteOrder[i];syncVote()},1);
  function syncVote(){
    const v=voteCounts(),tick=state.voteTick++;
    $('hmFor').textContent=String(v.f);$('hmSide').innerHTML='เห็นชอบ<br>จาก 300 ที่นั่ง';
    $('hmBar').style.width=(v.f/300*100)+'%';$('hmBar').style.background=v.f>150?C.red:C.navy;
    $('hmResult').textContent='เห็นชอบ '+v.f+' · ไม่เห็นชอบ '+v.a+' · งด '+v.b;
    $('hmBar').parentElement.dataset.tick=tick;
    live.say('ผลลงคะแนน เห็นชอบ '+v.f+' ไม่เห็นชอบ '+v.a+' งดออกเสียง '+v.b);
    if(live.still())scene(3).redraw?.();
  }
  live.pick('#hmTables',i=>{
    state.committee=i;$('hmCommittee').textContent=committeeData[i][0];$('hmCommitteeNote').textContent=committeeData[i][1];
    live.say('คณะกรรมการ '+committeeData[i][0]+' '+committeeData[i][1]);
    if(live.still())scene(6).redraw?.();
  },0);
  syncVote();
}
`,
};
