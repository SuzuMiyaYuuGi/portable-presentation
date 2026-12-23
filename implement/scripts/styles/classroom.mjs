// Classroom: a workshop deck on the frame system. Every slide keeps one frame
// (kicker row → headline + context line → one content band → takeaway → footer with Thai page numbers).
// Warm notebook paper alternates with deep green slides. The signature detail is the notebook's
// red margin rule running down the left gutter of every slide; Sriracha is used only for the step numerals.
const S = '[data-style="classroom"]';
const school = "สถาบันเรียนรู้ตัวอย่าง";
const th = n => String(n).replace(/\d/g, d => "๐๑๒๓๔๕๖๗๘๙"[d]);
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">สร</div><div class="brand-text"><strong>${school}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${th(n)} / ๑๐</span></div>`;
const cols = (items, n = items.length) => `<div class="nb-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="nb-col" data-animate><div class="nb-no">${th(i + 1)}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const flip = (i, q, a, why) => `<button class="flip nb-flip" type="button" data-print="back" aria-label="เปิดคำตอบ: ${q.replace(/<[^>]+>/g, "")}"><span class="flip-front"><span class="nb-no">${th(i)}</span><strong>${q}</strong>
<small data-print="hide">แตะเพื่อดูคำตอบ</small></span>
<span class="flip-back"><span class="nb-no">${th(i)}</span><strong>${a}</strong>
<span class="nb-why">${why}</span>
<small data-print="hide">แตะอีกครั้งเพื่อกลับ</small></span></button>`;

export default {
  id: "classroom",
  name: "Classroom",
  category: "education",
  register: "education",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=IBM+Plex+Sans+Thai+Looped:wght@400;500;600;700&family=Sriracha&display=swap",
  icons: [["pencil-simple", "regular"]],
  routing: {
    useWhen: "A lesson, training session, workshop, or classroom activity needs a warm notebook rhythm and clear checks for understanding",
    fonts: "Atkinson Hyperlegible EN · IBM Plex Sans Thai Looped TH · Sriracha step numerals",
    grammar: "one fixed frame per slide on warm notebook paper alternating with deep green slides, a red notebook margin rule down the left gutter, kickers with a red dash, hand-lettered Thai step numerals on hairline columns, flip questions inside the columns, ruled example rows, zebra glossary table, takeaway with a red left rule, Thai page numbers",
    avoid: "cards, sticky notes, tape, shadows, gradients, cartoon mascots, rainbow palettes, chalkboard clichés, rotated elements, dense lecture notes, changing the frame between slides",
  },
  credits: "ไม่มีภาพภายนอก องค์ประกอบทั้งหมดเป็น CSS ต้นฉบับของแม่แบบ",
  css: String.raw`
html${S}{--a1:#315b57;--a2:#d4554b;--a3:#d9aa36;--grad:linear-gradient(90deg,#315b57,#315b57);--bg0:#f7f2e7;--bg1:#fffdf8;--ink:#29251f;--muted:#5a534a;--line:#ddd3c2;--glass:#fffdf8;--soft:#f1eadc;--on-a1:#ffffff;--slide-bg:#fbf7ee;--th-ink:#ffffff;--media-r:3px;--person-r:3px;
  --nb-green:#2d5a55;--nb-red:#b23d33;--nb-zebra:#f2ebdd;
  --sans:"Atkinson Hyperlegible","IBM Plex Sans Thai Looped","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans);--hand:"Sriracha","IBM Plex Sans Thai Looped",cursive}
${S} .bg{background:#fbf7ee}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px 84px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--nb-green);opacity:1}
/* signature: the red notebook margin rule in the left gutter, never behind copy */
${S} .slide{box-shadow:inset 52px 0 0 var(--slide-bg),inset 54px 0 0 var(--nb-red)}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fbf7ee;--muted:#d2ddd6;--line:#4f736d;--nb-green:#a9dccf;--nb-red:#ff8f80;--nb-zebra:transparent;--slide-bg:#234640}
${S} .slide.night::before{background:#ff8f80}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--nb-green);font-size:14px;font-weight:700;letter-spacing:.04em}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--nb-red);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;height:30px;border-radius:3px;background:var(--nb-green);color:var(--slide-bg);font-size:12px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:40px;line-height:1.3;margin:0;font-weight:700;color:var(--ink);max-width:1060px}
${S} h3{font-size:22px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .nb-sub{font-size:20px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1020px}
${S} .nb-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .nb-body>*{flex:1}
${S} .nb-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--nb-red);font-size:18px;font-weight:700;line-height:1.55;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:700;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}

/* numbered columns on hairlines, hand-lettered Thai numerals */
${S} .nb-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .nb-col,${S} .nb-flip{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .nb-col:first-child,${S} .nb-flip:first-child{padding-left:0;border-left:0}
${S} .nb-col:last-child,${S} .nb-flip:last-child{padding-right:0}
${S} .nb-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .nb-no{display:flex;align-items:center;gap:16px;margin-bottom:18px;font:400 42px/1.2 var(--hand);color:var(--nb-green)}
${S} .nb-no::after{content:"";flex:1;height:2px;background:var(--line)}
${S} .nb-col:last-child .nb-no::after,${S} .nb-flip:last-child .nb-no::after{background:var(--nb-red)}
${S} .nb-col ul{margin:12px 0 0;padding:0;list-style:none}
${S} .nb-col li{font-size:18px;line-height:1.5;color:var(--ink);padding:10px 0;border-top:1px solid var(--line)}
${S} .nb-col li:last-child{border-bottom:1px solid var(--line)}

/* flip questions live in the same columns */
${S} .nb-flip{display:grid;align-content:start;text-align:left;min-height:100%}
${S} .nb-flip>span{display:flex;flex-direction:column;gap:10px;background:var(--slide-bg)}
${S} .nb-flip strong{font-size:22px;line-height:1.45;color:var(--ink)}
${S} .nb-flip .flip-back strong{color:var(--nb-green)}
${S} .nb-why{font-size:18px;line-height:1.6;color:var(--muted)}
${S} .nb-flip small{font-size:14px;font-weight:700;color:var(--nb-red)}

/* big numbers */
${S} .nb-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-self:center}
${S} .nb-stat{border-top:4px solid var(--nb-green);padding-top:18px}
${S} .nb-stat.nb-low{border-color:var(--nb-red)}
${S} .nb-stat .big-number{display:inline;font-size:76px;font-weight:700;line-height:1.15;color:var(--nb-green)}
${S} .nb-stat.nb-low .big-number,${S} .nb-stat.nb-low .nb-unit{color:var(--nb-red)}
${S} .nb-stat .nb-unit{font-size:30px;font-weight:700;color:var(--nb-green);margin-left:6px}
${S} .nb-stat h3{margin-top:10px}
${S} .nb-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: code · title · description */
${S} .nb-rows{display:flex;flex-direction:column;width:100%}
${S} .nb-row{flex:1;display:grid;grid-template-columns:var(--cols,12% 30% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .nb-row:last-child{border-bottom:1px solid var(--line)}
${S} .nb-row p{margin:0;font-size:18px;line-height:1.55}
${S} .nb-row.nb-ex{--cols:8% 46% 1fr}
${S} .nb-row.nb-ex h3{font-size:20px;font-weight:600}
${S} .nb-code{font:400 32px/1.2 var(--hand);color:var(--nb-red)}

/* glossary table */
${S} .table-scroll{height:100%}
${S} .nb-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.5}
${S} .nb-table th{background:#2d5a55;color:#ffffff;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .nb-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .nb-table td:first-child{width:18%;font-weight:700;color:var(--nb-green)}
${S} .nb-table tbody tr:nth-child(odd){background:var(--nb-zebra)}

/* cover: question panel at the right edge */
${S} .slide.nb-cover{padding:40px calc(38% + 60px) 26px 84px}
${S} .nb-panel{position:absolute;top:0;right:0;bottom:0;width:38%;margin:0;padding:64px 48px;display:flex;flex-direction:column;justify-content:center;gap:22px;background:#234640;color:#fbf7ee}
${S} .nb-panel .nb-no{color:#a9dccf;margin:0}
${S} .nb-panel blockquote{margin:0;font-size:30px;line-height:1.5;font-weight:700;color:#fbf7ee}
${S} .nb-panel p{margin:0;font-size:18px;line-height:1.6;color:#d2ddd6}
${S} .nb-cover .content{padding-top:44px}
${S} .nb-cover h1{font-size:54px;line-height:1.3;margin:18px 0 18px;font-weight:700;color:var(--ink)}
${S} .nb-cover .nb-sub{font-size:21px}
${S} .nb-facts{display:grid;grid-template-columns:repeat(3,1fr);margin-top:auto;margin-bottom:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .nb-facts div{padding:12px 14px;border-left:1px solid var(--line)}
${S} .nb-facts div:first-child{border-left:0;padding-left:0}
${S} .nb-facts b{display:block;font-size:20px;color:var(--nb-green)}
${S} .nb-facts span{font-size:16px;color:var(--muted)}
${S} .nb-close .nb-take{font-size:22px}
${S} .nb-note{display:inline-flex;align-items:center;gap:8px}
${S} .nb-note .ph-icon{width:16px;height:16px}

/* motion: a short, quiet rise */
${S} .slide.active [data-animate]{animation-name:nbRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:nbWord;animation-duration:.55s}
@keyframes nbRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes nbWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.nb-cover{padding:28px 20px 22px 34px}
  ${S} .slide{box-shadow:inset 9px 0 0 var(--slide-bg),inset 11px 0 0 var(--nb-red)}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .nb-sub{font-size:17px}
  ${S} .nb-cover h1{font-size:36px}
  ${S} .nb-panel{position:relative;width:auto;margin:0 -20px 18px -34px;padding:28px 22px 28px 34px}
  ${S} .nb-panel blockquote{font-size:22px}
  ${S} .nb-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .nb-table{height:auto}
  ${S} .nb-table{min-width:560px}
  ${S} .nb-row,${S} .nb-row.nb-ex{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .nb-code{line-height:1;padding-bottom:6px}
  ${S} .nb-cols,${S} .nb-stats{grid-template-columns:1fr;gap:0}
  ${S} .nb-col,${S} .nb-col:first-child,${S} .nb-flip,${S} .nb-flip:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .nb-no{margin-bottom:8px;font-size:32px}
  ${S} .nb-stat{margin-bottom:24px}
  ${S} .nb-stat .big-number{font-size:50px}
  ${S} .nb-facts{grid-template-columns:1fr}
  ${S} .nb-facts div{border-left:0;padding-left:0;border-top:1px solid var(--line)}
  ${S} .nb-take{margin:22px 0 14px}
  ${S} .nb-close .nb-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;letter-spacing:.02em;white-space:normal;color:var(--nb-green)!important}
  html${S}${S} .nb-cover .content>.kicker{display:flex;width:auto;max-width:none;white-space:normal;justify-content:flex-start;text-align:left;font-size:13px}
  html${S}${S} .footer{flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active nb-cover">
  <aside class="nb-panel" data-animate>
    <div class="nb-no">คำถามตั้งต้น</div>
    <blockquote>“ถ้าผู้ฟังจำได้เพียงหนึ่งประโยค เราอยากให้เป็นประโยคอะไร?”</blockquote>
    <p>ถามได้ทุกนาที และร่างก่อนค่อยทำให้สวย</p>
  </aside>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">สร</div><div class="brand-text"><strong>${school}</strong><span>หลักสูตรระยะสั้น · ครั้งที่ ๑</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>เวิร์กช็อป ๙๐ นาที · เรียนแบบลงมือทำ</div>
    <h1 data-words>เล่าเรื่องด้วยข้อมูล<br>ให้คนจำได้</h1>
    <p class="nb-sub" data-animate>เริ่มจากคำถามที่ดี เลือกหลักฐานให้ตรงประเด็น แล้วออกแบบสไลด์ที่พาผู้ฟังไปถึงข้อสรุปได้เอง</p>
    <div class="nb-facts" data-animate>
      <div><b>๑๘–๒๔ คน</b><span>ผู้เรียนต่อรุ่น</span></div>
      <div><b>ไม่ต้องมี</b><span>พื้นฐานก่อนเรียน</span></div>
      <div><b>๑ ชุดสไลด์</b><span>ผลงานหลังเรียน</span></div>
    </div>
  </div>
  ${foot("การเล่าเรื่องด้วยข้อมูล · ฉบับผู้เรียน", 1)}
</section>

<section class="slide">
  ${head("เป้าหมายการเรียนรู้", "แผนของวันนี้")}
  <div class="content">
    <h2 data-animate>เมื่อจบชั่วโมงนี้ คุณจะทำสิ่งเหล่านี้ได้</h2>
    <p class="nb-sub" data-animate>ทุกคนจะได้ร่างสไลด์ ๑ หน้า พร้อมให้เพื่อนหนึ่งคนช่วยตรวจ</p>
    <div class="nb-body">${cols([
      ["ตั้งคำถามนำเรื่องให้ชัด", "แยกเรื่องที่อยากเล่า ออกจากข้อสรุปที่ผู้ฟังต้องได้"],
      ["เลือกหลักฐานหนึ่งชิ้น", "ใช้ตัวเลข ภาพ หรือคำพูดที่ตอบคำถามได้ตรงที่สุด"],
      ["เรียงเรื่องใน ๔ จังหวะ", "บริบท จุดพลิก หลักฐาน และสิ่งที่ควรทำต่อ"],
      ["ตรวจงานด้วยเช็กลิสต์", "อ่านออกใน ๗ วินาที โดยไม่ต้องเดาความหมายเอง"],
    ])}</div>
    <div class="nb-take" data-animate>ไม่ต้องรอให้พร้อมค่อยเริ่ม ร่างแรกมีไว้ให้แก้</div>
  </div>
  ${foot("เป้าหมายการเรียนรู้", 2)}
</section>

<section class="slide night">
  ${head("แนวคิดหลัก", "หนึ่งเรื่อง หนึ่งคำถาม")}
  <div class="content">
    <h2 data-animate>เรื่องที่ดีไม่ได้เริ่มจากข้อมูล แต่เริ่มจากคำถาม</h2>
    <p class="nb-sub" data-animate>เมื่อคำถามชัด ข้อมูลทุกชิ้นจะมีหน้าที่ และรู้ว่าอะไรควรอยู่ในภาคผนวก</p>
    <div class="nb-body"><div class="nb-rows">
      <div class="nb-row" data-animate><div class="nb-code">ก</div><h3>ผู้ฟัง</h3><p>เขารู้อะไรอยู่แล้ว และยังสงสัยอะไร</p></div>
      <div class="nb-row" data-animate><div class="nb-code">ข</div><h3>หลักฐาน</h3><p>ข้อมูลใดตอบคำถามได้ตรงที่สุด</p></div>
      <div class="nb-row" data-animate><div class="nb-code">ค</div><h3>ข้อสรุป</h3><p>หนึ่งประโยคที่อยากให้ผู้ฟังจำ</p></div>
      <div class="nb-row" data-animate><div class="nb-code">ง</div><h3>การกระทำ</h3><p>หลังฟังจบ ผู้ฟังต้องทำอะไรต่อ</p></div>
    </div></div>
    <div class="nb-take" data-animate>ลองถามว่า “แล้วไง?” กับทุกประโยคบนสไลด์</div>
  </div>
  ${foot("แนวคิดหลัก · แผนที่ความคิด", 3)}
</section>

<section class="slide">
  ${head("ขั้นตอน", "จากคำถามถึงสไลด์")}
  <div class="content">
    <h2 data-animate>ทำตาม ๔ ขั้น แล้วเรื่องจะคมขึ้น</h2>
    <p class="nb-sub" data-animate>ทำทีละขั้น แล้วร่างตามในสมุดของคุณ</p>
    <div class="nb-body">${cols([
      ["เขียนคำถาม", "หนึ่งคำถามที่ระบุผู้ฟังและสิ่งที่อยากให้เปลี่ยน"],
      ["เลือกหลักฐาน", "หยิบข้อมูลเพียง ๑–๒ ชิ้นที่ตอบคำถามตรงที่สุด"],
      ["เรียง ๔ จังหวะ", "บริบท → จุดพลิก → หลักฐาน → การกระทำ"],
      ["ตัดให้เหลือ", "ลบทุกอย่างที่ไม่ช่วยให้ผู้ฟังเข้าใจหรือตัดสินใจ"],
    ])}</div>
    <div class="nb-take" data-animate>ขั้นที่ ๔ สำคัญที่สุด สไลด์ดีขึ้นเพราะสิ่งที่ตัดออก</div>
  </div>
  ${foot("ขั้นตอนการทำ", 4)}
</section>

<section class="slide">
  ${head("ตรวจความเข้าใจ", "คำถามสั้น ๆ")}
  <div class="content">
    <h2 data-animate>ลองตอบในใจก่อน แล้วแตะเพื่อดูเฉลย</h2>
    <p class="nb-sub" data-animate>ถ้ายังตอบ “แล้วไง?” ไม่ได้ ให้กลับไปตั้งคำถามให้ชัดขึ้นอีกครั้ง</p>
    <div class="nb-body"><div class="nb-cols" style="--n:3">
      ${flip(1, "หัวข้อกับข้อสรุป ต่างกันอย่างไร?", "หัวข้อบอกเรื่อง ข้อสรุปบอกความคิด", "“ยอดขายรายไตรมาส” คือหัวข้อ ส่วน “ยอดขายโตเพราะลูกค้าเดิมกลับมาซื้อซ้ำ” คือข้อสรุป")}
      ${flip(2, "ข้อมูลมากกว่า ดีกว่าเสมอหรือไม่?", "ไม่เสมอไป", "ข้อมูลควรพอสำหรับการตัดสินใจหนึ่งครั้ง ถ้าเพิ่มแล้วไม่ช่วย ผู้ฟังจะเหนื่อยขึ้น")}
      ${flip(3, "ทำไมต้องปิดด้วย “การกระทำ”?", "เพื่อให้เรื่องจบที่การตัดสินใจ", "บอกให้ชัดว่าหลังจบสไลด์ ผู้ฟังควรอนุมัติ ลองทำ หรือถามอะไรต่อ")}
    </div></div>
    <div class="nb-take" data-animate>ตอบผิดไม่เป็นไร คำถามมีไว้ให้รู้ว่าต้องกลับไปทบทวนตรงไหน</div>
  </div>
  ${foot("ตรวจความเข้าใจ · แตะเพื่อเฉลย", 5)}
</section>

<section class="slide">
  ${head("ตัวอย่างเทียบเคียง", "ประโยคนำเรื่อง")}
  <div class="content">
    <h2 data-animate>ตัวอย่าง ก ข ค จากข้อมูลชุดเดียวกัน</h2>
    <p class="nb-sub" data-animate>ประโยคที่ดีไม่ได้ยาวขึ้น แต่พาผู้ฟังไปถึงข้อสรุปได้เร็วขึ้น</p>
    <div class="nb-body"><div class="nb-rows">
      <div class="nb-row nb-ex" data-animate><div class="nb-code">ก</div><h3>“แบบสำรวจผู้เรียนมีผู้ตอบ ๑๒๘ คน”</h3><p>เป็นข้อเท็จจริง แต่ผู้ฟังต้องเดาเองว่าสำคัญอย่างไร</p></div>
      <div class="nb-row nb-ex" data-animate><div class="nb-code">ข</div><h3>“ผู้ตอบ ๗๒% อยากเห็นตัวอย่างงานจริงมากขึ้น”</h3><p>มีบริบทและทิศทาง แต่ยังไม่บอกว่าจะเปลี่ยนอะไร</p></div>
      <div class="nb-row nb-ex" data-animate><div class="nb-code">ค</div><h3>“ผู้เรียน ๗๒% อยากเห็นงานจริง เราจึงเพิ่มกรณีศึกษาทุกโมดูล”</h3><p>มีหลักฐาน ข้อสรุป และการกระทำ ผู้ฟังรู้ทันทีว่าต้องสนับสนุนอะไร</p></div>
    </div></div>
    <div class="nb-take" data-animate>ลองเขียนประโยคของคุณให้ถึงระดับ ค ก่อนทำสไลด์</div>
  </div>
  ${foot("ตัวอย่างเทียบเคียง", 6)}
</section>

<section class="slide night">
  ${head("เทียบให้เห็น", "ผิดตรงไหน แก้อย่างไร")}
  <div class="content">
    <h2 data-animate>สไลด์เดียวกัน ต่างกันที่ลำดับความคิด</h2>
    <p class="nb-sub" data-animate>หน้าแรกควรมี “เรื่อง” ไม่ใช่แค่ “ชื่อเรื่อง”</p>
    <div class="nb-body"><div class="nb-cols" style="--n:2">
      <div class="nb-col" data-animate><div class="nb-no">✕</div><h3>แบบที่ทำให้ผู้ฟังต้องเดา</h3><ul>
        <li>ขึ้นด้วยชื่อรายงานและวันที่</li><li>ใส่ตาราง ๔ หน้าไว้ในสไลด์เดียว</li><li>จบด้วย “ขอบคุณ” โดยไม่มีข้อสรุป</li></ul></div>
      <div class="nb-col" data-animate><div class="nb-no">✓</div><h3>แบบที่พาไปถึงข้อสรุป</h3><ul>
        <li>เริ่มด้วยคำถามหรือข้อค้นพบ</li><li>เลือกตัวเลข ๑ ชุด แล้วอธิบายความหมาย</li><li>ปิดด้วยสิ่งที่ขอให้ผู้ฟังตัดสินใจ</li></ul></div>
    </div></div>
    <div class="nb-take" data-animate>ถ้าผู้ฟังต้องถามว่า “แล้วเราต้องทำอะไร?” แปลว่ายังไม่จบ</div>
  </div>
  ${foot("เทียบก่อน–หลัง", 7)}
</section>

<section class="slide">
  ${head("คำศัพท์", "พูดให้ตรงกันก่อนลงมือ")}
  <div class="content">
    <h2 data-animate>๔ คำที่ใช้บ่อยในชั่วโมงนี้</h2>
    <p class="nb-sub" data-animate>ใช้ให้ตรงกันทั้งทีม แล้วการให้ความเห็นจะเร็วขึ้น</p>
    <div class="nb-body" data-animate><div class="table-scroll" style="width:100%"><table class="nb-table">
      <thead><tr><th>คำ</th><th>ความหมายในบริบทนี้</th><th>ตัวอย่าง</th></tr></thead>
      <tbody>
        <tr><td>ข้อสรุป</td><td>สิ่งที่ผู้ฟังควรคิดหลังเห็นหลักฐาน</td><td>“ลูกค้าเดิมคือช่องทางเติบโตหลัก”</td></tr>
        <tr><td>หลักฐาน</td><td>ข้อมูลที่ตอบคำถามได้ตรงและตรวจสอบได้</td><td>ยอดซื้อซ้ำ ๓ ไตรมาสติดกัน</td></tr>
        <tr><td>บริบท</td><td>ข้อมูลพื้นฐานที่ทำให้ตัวเลขมีความหมาย</td><td>เทียบช่วงเวลาและกลุ่มเดียวกัน</td></tr>
        <tr><td>การกระทำ</td><td>สิ่งที่อยากให้ผู้ฟังทำหลังจบการนำเสนอ</td><td>อนุมัติทดลองโครงการ ๖ สัปดาห์</td></tr>
      </tbody>
    </table></div></div>
    <div class="nb-take" data-animate>จำเป็นคู่: ข้อสรุปกับหลักฐาน · บริบทกับการกระทำ</div>
  </div>
  ${foot("อภิธานศัพท์", 8)}
</section>

<section class="slide">
  ${head("ประเมินตนเอง", "ก่อนออกจากห้อง")}
  <div class="content">
    <h2 data-animate>ให้คะแนนตัวเองตามจริง</h2>
    <p class="nb-sub" data-animate>ไม่ใช่คะแนนสอบ แต่เป็นแผนว่ากลับไปฝึกอะไรต่อ</p>
    <div class="nb-body"><div class="nb-stats" style="--n:3">
      <div class="nb-stat" data-animate><div class="big-number">๘๒</div><span class="nb-unit">%</span><h3>ตั้งคำถามนำเรื่องได้ชัด</h3><p>กลับไปดูตัวอย่างหน้า ๔</p></div>
      <div class="nb-stat nb-low" data-animate><div class="big-number">๖๘</div><span class="nb-unit">%</span><h3>เลือกหลักฐานได้ตรงประเด็น</h3><p>ฝึกตัดข้อมูลส่วนเกินเพิ่ม</p></div>
      <div class="nb-stat" data-animate><div class="big-number">๗๖</div><span class="nb-unit">%</span><h3>ตรวจงานด้วยเช็กลิสต์ได้เอง</h3><p>ใช้รายการท้ายชั่วโมง</p></div>
    </div></div>
    <div class="nb-take" data-animate>ข้อที่ต่ำกว่า ๗๐% คือเรื่องแรกที่ควรกลับไปฝึก</div>
  </div>
  ${foot("ประเมินตนเอง · ข้อมูลตัวอย่าง", 9)}
</section>

<section class="slide night nb-close">
  ${head("งานที่ต้องส่ง", "แบบฝึกหัด ๓๐ นาที")}
  <div class="content">
    <h2 data-animate>แต่งสไลด์ ๑ หน้า จากเรื่องที่คุณกำลังทำอยู่</h2>
    <p class="nb-sub" data-animate>อัปโหลดไฟล์ PDF ๑ หน้าในห้องเรียนออนไลน์ก่อนเที่ยงคืน</p>
    <div class="nb-body">${cols([
      ["คำถามนำเรื่อง", "เขียน ๑ ประโยคที่ระบุผู้ฟังและสิ่งที่อยากให้เปลี่ยน"],
      ["หลักฐาน ๑ ชิ้น", "พร้อมแหล่งที่มาที่ตรวจสอบได้"],
      ["ข้อสรุป", "ไม่เกิน ๒ บรรทัด"],
      ["การกระทำ", "สิ่งที่ต้องการจากผู้ฟังหลังจบสไลด์"],
    ])}</div>
    <div class="nb-take" data-animate>ไม่ต้องสมบูรณ์แบบ ขอให้เพื่อนอ่านแล้วเข้าใจข้อสรุป</div>
  </div>
  ${foot(`<span class="nb-note"><span class="ph-icon" data-phosphor-icon="pencil-simple" data-phosphor-weight="regular" aria-hidden="true"></span>${school}</span>`, 10)}
</section>`,
};
