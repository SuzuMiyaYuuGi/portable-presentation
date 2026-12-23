// Summit Event: a conference deck on one fixed frame. Every slide repeats the same kicker row →
// headline + one context line → one content band → takeaway → footer, alternating violet-black
// stage slides and pale lilac paper. Signature: ticket perforation (a dashed rule) between time and session.
// No photographs; event, speakers, prices and figures are fictional samples.
const S = '[data-style="summit"]';
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">S/A</div><div class="brand-text"><strong>SUMMIT / ASCEND</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const row = (t, title, desc, tag = "", anim = " data-animate") => `<div class="su-row"${anim}><div class="su-time">${t}</div><div><h3>${title}</h3><p>${desc}</p></div>${tag ? `<span class="su-tag">${tag}</span>` : ""}</div>`;

export default {
  id: "summit",
  name: "Summit Event",
  category: "event",
  register: "product",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap",
  icons: [["ticket", "regular"]],
  credits: "ไม่มีภาพถ่าย · ชื่องาน ผู้พูด ราคา และตัวเลขเป็นข้อมูลตัวอย่าง",
  routing: {
    useWhen: "A conference, festival, product summit, or ticketed event needs a clear stage identity, agenda, speakers and ticket call to action",
    fonts: "Syne EN · Prompt TH",
    grammar: "violet-black stage slides and pale lilac paper on one fixed frame, lime-dash kickers, big Syne numerals, agenda rows with a dashed ticket perforation between time and session, day tabs inside the band, hairline speaker columns with monograms, zebra package table, takeaway line with a lime left rule",
    avoid: "cards, glow, conic beams, gradients, pastel conference styling, more than two accent colours, photos without a licence, changing the frame between slides",
  },
  css: String.raw`
html${S}{--a1:#5a2a8c;--a2:#d61d78;--a3:#c7ff3f;--grad:linear-gradient(90deg,#5a2a8c,#5a2a8c);--bg0:#f6f3fb;--bg1:#ffffff;--ink:#13081d;--muted:#4a3f57;--line:#d8cfe5;--glass:#ffffff;--soft:#ece6f5;--on-a1:#ffffff;--slide-bg:#f6f3fb;--hdr-ink:#13081d;--hdr-muted:#4a3f57;--hdr-accent:#5a2a8c;--th-ink:#fff;
  --su-acc:#5a2a8c;--su-rule:#5a2a8c;--su-hot:#d61d78;--su-zebra:#ece6f5;
  --sans:"Prompt","Leelawadee UI",Tahoma,sans-serif;--display:"Syne","Prompt","Leelawadee UI",sans-serif}
${S} .bg{background:#f6f3fb}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--su-rule);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fbf7ff;--muted:#cbc2d6;--line:#3b2d4c;--su-acc:#c7ff3f;--su-rule:#c7ff3f;--su-hot:#ff5aa8;--su-zebra:transparent;--slide-bg:#0b0711;--hdr-ink:#fbf7ff;--hdr-muted:#cbc2d6;--hdr-accent:#c7ff3f}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--su-acc);font:700 13px/1.3 var(--display);letter-spacing:.18em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--su-rule);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;height:30px;border-radius:0;background:var(--su-rule);color:var(--slide-bg);font:800 11px/1 var(--display);box-shadow:none}
${S} .brand-text strong{font:800 14px/1.2 var(--display);letter-spacing:.06em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:40px;line-height:1.26;letter-spacing:-.005em;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:21px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .su-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .su-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .su-body>*{flex:1}
${S} .su-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--su-rule);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font:700 13px/1.4 var(--display);letter-spacing:.08em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--su-acc)}

/* agenda rows: time | ticket perforation | session | tag */
${S} .su-rows{display:flex;flex-direction:column;width:100%}
${S} .su-row{flex:1;display:grid;grid-template-columns:150px 1fr auto;align-items:center;gap:0 26px;padding:12px 0;border-top:1px solid var(--line)}
${S} .su-row:last-child{border-bottom:1px solid var(--line)}
${S} .su-row p{margin:2px 0 0;font-size:18px;line-height:1.5}
${S} .su-time{align-self:stretch;display:flex;align-items:center;padding-right:24px;border-right:2px dashed var(--su-hot);font:800 30px/1.1 var(--display);color:var(--su-acc);font-variant-numeric:tabular-nums}
${S} .su-time small{display:block;font-size:13px;letter-spacing:.12em;color:var(--muted)}
${S} .su-tag{font:700 13px/1 var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--su-acc)}

/* day tabs inside the band */
${S} .su-tabs{display:flex;flex-direction:column;width:100%}
${S} .su-tabs [role=tablist]{gap:0;margin:0 0 6px;border-bottom:1px solid var(--line)}
${S} .su-tabs [role=tab]{border:0;border-bottom:4px solid transparent;border-radius:0;padding:8px 22px 10px 0;margin-right:22px;font:700 16px/1.4 var(--display);letter-spacing:.06em;color:var(--muted);background:none}
${S} .su-tabs [role=tab][aria-selected=true]{background:none;color:var(--ink);border-color:var(--su-rule)}
${S} .su-tabs [role=tabpanel]:not([hidden]){flex:1;display:flex;animation:none}

/* numbered columns */
${S} .su-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .su-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .su-col:first-child{padding-left:0;border-left:0}
${S} .su-col:last-child{padding-right:0}
${S} .su-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .su-no{margin-bottom:11px;font:800 54px/1.3 var(--display);letter-spacing:-.02em;color:var(--su-acc);font-variant-numeric:lining-nums tabular-nums}
${S} .su-no small{display:block;margin-bottom:-1px;font-size:13px;letter-spacing:.14em;color:var(--muted)}
${S} .su-mono{display:flex;align-items:center;justify-content:center;width:88px;height:88px;margin-bottom:20px;border:2px solid var(--su-acc);border-radius:50%;font:800 20px/1 var(--display);color:var(--su-acc)}

/* big numbers */
${S} .su-stats{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:40px;width:100%;align-content:center}
${S} .su-stat{border-top:4px solid var(--su-rule);padding-top:18px}
${S} .su-stat:nth-child(2){border-top-color:var(--su-hot)}
${S} .su-stat .big-number{display:inline;font:800 64px/1.1 var(--display);letter-spacing:-.02em;color:var(--su-acc)}
${S} .su-stat .su-unit{font:800 28px/1 var(--display);margin-left:4px;color:var(--su-acc)}
${S} .su-stat p{font-size:18px;line-height:1.55;margin:8px 0 0}

/* table */
${S} .table-scroll{height:100%}
${S} .su-table{width:100%;height:100%;border-collapse:collapse;font-size:17px;line-height:1.45}
${S} .su-table th{background:#13081d;color:#fbf7ff;font-size:15px;font-weight:600;text-align:left;padding:11px 16px}
${S} .su-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .su-table td:first-child{font:800 20px/1.2 var(--display);letter-spacing:.08em;color:var(--su-acc)}
${S} .su-table td:nth-child(2){font-weight:600;white-space:nowrap}
${S} .su-table tbody tr:nth-child(odd){background:var(--su-zebra)}

/* quote */
${S} .su-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .su-quote blockquote{margin:0;font-size:34px;line-height:1.5;font-weight:500;color:var(--ink)}
${S} .su-quote cite{margin-top:18px;font-size:17px;font-style:normal;font-weight:600;color:var(--muted)}

/* cover */
${S} .su-cover .header{justify-content:flex-start}
${S} .su-cover .header .mark{width:62px;height:56px;font-size:18px}
${S} .su-cover h1{font:800 92px/1.04 var(--display);letter-spacing:-.03em;margin:22px 0 14px;color:var(--ink)}
${S} .su-cover h1 .su-h1b{color:var(--su-acc)}
${S} .su-cover .su-sub{max-width:760px;font-size:21px}
${S} .su-ticket{display:grid;grid-template-columns:repeat(3,auto) 1fr;margin-top:auto;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .su-ticket>div{padding:16px 34px 16px 0;margin-right:34px;border-right:2px dashed var(--su-hot);font-size:18px;color:var(--ink)}
${S} .su-ticket>div:last-child{border-right:0;margin-right:0}
${S} .su-ticket b{display:block;font:800 30px/1.15 var(--display);color:var(--su-acc)}
${S} .su-ticket p{margin:0;font-size:16px;line-height:1.55}
${S} .su-cover .su-ticket{margin-bottom:22px}
${S} .su-contact{display:inline-flex;align-items:center;gap:8px}
${S} .su-contact .ph-icon{width:16px;height:16px}

/* motion */
${S} .slide.active [data-animate]{animation-name:suRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:suWord;animation-duration:.5s}
@keyframes suRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes suWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .su-sub{font-size:17px}
  html${S}${S} .su-cover h1{font-size:24px;max-width:100%;overflow-wrap:normal}
  html${S}${S} .su-cover h1 .w{display:inline}
  html${S}${S} .content>.kicker{display:block;max-width:none;text-align:left;font-size:12px;letter-spacing:.12em}
  ${S} .content>.kicker::before{display:inline-block;vertical-align:middle;margin-right:12px}
  ${S} .su-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .su-table{height:auto}
  ${S} .su-row{flex:none;grid-template-columns:1fr;gap:6px}
  ${S} .su-time{border-right:0;border-bottom:2px dashed var(--su-hot);padding:0 0 6px;font-size:24px}
  ${S} .su-cols,${S} .su-stats{grid-template-columns:1fr;gap:0}
  ${S} .su-col,${S} .su-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .su-no{font-size:40px;margin-bottom:8px}
  ${S} .su-mono{width:64px;height:64px;font-size:16px;margin-bottom:10px}
  ${S} .su-stat{margin-bottom:24px}
  ${S} .su-stat .big-number{font-size:48px}
  ${S} .su-ticket{grid-template-columns:1fr}
  ${S} .su-ticket>div{border-right:0;margin-right:0;padding:12px 0;border-bottom:2px dashed var(--su-hot)}
  ${S} .su-quote blockquote{font-size:24px}
  ${S} .su-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--su-acc)!important}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night su-cover">
  <div class="header">
    <div class="brand"><div class="mark brand-initials">S/A</div><div class="brand-text"><strong>SUMMIT / ASCEND</strong><span>Bangkok 2026</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Three days · Three stages</div>
    <h1 data-words>ASCEND <span class="su-h1b">TOGETHER</span></h1>
    <p class="su-sub" data-animate>สามวันของคนสร้างอนาคต รวมนักออกแบบ ผู้ก่อตั้ง นักลงทุน และทีมเทคโนโลยีที่พร้อมลงมือจริง</p>
    <div class="su-ticket" data-animate>
      <div><b>28–30</b>พฤศจิกายน 2569</div>
      <div><b>BITEC</b>Hall 101 · Bangkok</div>
      <div><b>3</b>stages</div>
      <div><p>Nara Wong · Pavin S. · Mira Tan<br>Kim Ariya · Tor Chai · June K.</p></div>
    </div>
  </div>
  ${foot("SUMMIT 2026 · BANGKOK INTERNATIONAL TRADE &amp; EXHIBITION CENTRE", 1)}
</section>

<section class="slide">
  ${head("14 days to go", "วันงาน")}
  <div class="content">
    <h2 data-animate>อีกสองสัปดาห์ เวทีนี้จะเป็นของคุณ</h2>
    <p class="su-sub" data-animate>ลงทะเบียนแล้วรับ badge ดิจิทัล และเลือก track ล่วงหน้าเพื่อเข้าห้องได้โดยไม่ต้องรอ</p>
    <div class="su-body"><div class="su-cols" style="--n:4">
      <div class="su-col" data-animate><div class="su-no"><small>DAY 01</small>09:00</div><h3>Early access</h3><p>รับ badge และเลือกที่นั่ง workshop ก่อนใคร</p></div>
      <div class="su-col" data-animate><div class="su-no"><small>DAY 01</small>09:30</div><h3>Main stage</h3><p>Opening keynote กับ Nara Wong</p></div>
      <div class="su-col" data-animate><div class="su-no"><small>DAY 02</small>13:00</div><h3>Studio</h3><p>Workshop ลงมือทำ ต้องสำรองที่นั่ง</p></div>
      <div class="su-col" data-animate><div class="su-no"><small>DAY 03</small>18:30</div><h3>Community night</h3><p>ปิดงานด้วย meetup และดนตรีสด</p></div>
    </div></div>
    <div class="su-take" data-animate>ประตูเปิด 08:30 ทุกวัน · ทางเข้า Hall 101</div>
  </div>
  ${foot("SUMMIT 2026 · DOORS OPEN", 2)}
</section>

<section class="slide night">
  ${head("Programme", "ตารางเวที")}
  <div class="content">
    <h2 data-animate>เลือกเส้นทางที่ตรงกับสิ่งที่คุณสร้าง</h2>
    <p class="su-sub" data-animate>เลือกวันเพื่อดูไฮไลต์ของแต่ละเวที</p>
    <div class="su-body"><div class="tabs su-tabs" data-animate>
      <div role="tablist" aria-label="เลือกวันงาน">
        <button role="tab" id="su-t1" aria-controls="su-p1" aria-selected="true">Day 01 · Build</button>
        <button role="tab" id="su-t2" aria-controls="su-p2">Day 02 · Scale</button>
        <button role="tab" id="su-t3" aria-controls="su-p3">Day 03 · Connect</button>
      </div>
      <div role="tabpanel" id="su-p1" aria-labelledby="su-t1"><div class="su-rows">
        ${row("09:30", "Opening keynote", "ออกแบบอนาคตที่คนอยากใช้จริง กับ Nara Wong", "Main", "")}
        ${row("11:15", "จาก prototype สู่ production", "Workshop 90 นาที สำหรับทีม product และ design", "Studio", "")}
        ${row("15:00", "Founder stories", "สามทีม เล่าสามการตัดสินใจที่เปลี่ยนทิศทางธุรกิจ", "Arena", "")}
      </div></div>
      <div role="tabpanel" id="su-p2" aria-labelledby="su-t2" hidden><div class="su-rows">
        ${row("09:30", "Scale without losing trust", "ระบบทำงานของทีมที่โตเร็ว แต่ยังส่งงานคุณภาพ", "Main", "")}
        ${row("13:00", "AI ในงานจริง", "สาม use case ที่วัดผลได้ ตั้งแต่ support ถึง operations", "Studio", "")}
        ${row("17:30", "Investor open mic", "ถามตรง รับ feedback ตรง จากนักลงทุนและ operator", "Arena", "")}
      </div></div>
      <div role="tabpanel" id="su-p3" aria-labelledby="su-t3" hidden><div class="su-rows">
        ${row("09:30", "Demo morning", "ทีมที่ผ่านการคัดเลือกสาธิตผลงานจริงบนเวที", "Main", "")}
        ${row("13:00", "Partner matching", "นัดคุย 20 นาที กับทีมที่กำลังหาพันธมิตร", "Studio", "")}
        ${row("18:30", "Community night", "ปิดงานด้วย meetup และดนตรีสด", "Arena", "")}
      </div></div>
    </div></div>
  </div>
  ${foot("SUMMIT 2026 · PROGRAMME", 3)}
</section>

<section class="slide">
  ${head("On stage", "ผู้พูด")}
  <div class="content">
    <h2 data-animate>เสียงจริงจากคนที่ลงมือสร้างมาแล้ว</h2>
    <p class="su-sub" data-animate>42 ผู้พูดบนสามเวที นี่คือสี่คนที่เปิดแต่ละช่วง</p>
    <div class="su-body"><div class="su-cols" style="--n:4">
      <div class="su-col" data-animate><div class="su-mono" aria-hidden="true">NW</div><h3>Nara Wong</h3><p>Head of Product · Example Labs</p></div>
      <div class="su-col" data-animate><div class="su-mono" aria-hidden="true">PS</div><h3>Pavin S.</h3><p>Founder · Northstar Studio</p></div>
      <div class="su-col" data-animate><div class="su-mono" aria-hidden="true">MT</div><h3>Mira Tan</h3><p>Design Director · Field Notes</p></div>
      <div class="su-col" data-animate><div class="su-mono" aria-hidden="true">KA</div><h3>Kim Ariya</h3><p>AI Lead · Common Thread</p></div>
    </div></div>
    <div class="su-take" data-animate>ชื่อผู้พูดและองค์กรเป็นข้อมูลตัวอย่าง</div>
  </div>
  ${foot("SUMMIT 2026 · SPEAKERS", 4)}
</section>

<section class="slide night">
  ${head("Find your room", "ผังงาน")}
  <div class="content">
    <h2 data-animate>ทุกเวทีอยู่ในระยะเดินถึงกัน</h2>
    <p class="su-sub" data-animate>สี่โซนใน BITEC เดินจากเวทีหลักถึงทุกห้องได้ภายในห้านาที</p>
    <div class="su-body"><div class="su-rows">
      ${row("01", "Main Stage · Hall 101", "Keynote และ panel หลัก ความจุ 1,200 ที่นั่ง")}
      ${row("02", "Studio · Hall 102", "Workshop แบบลงมือทำ ต้องสำรองที่นั่งล่วงหน้า")}
      ${row("03", "Food Court · Zone C", "เปิด 11:00–20:00 มีทางเลือก vegetarian และ halal")}
      ${row("04", "Community Stage · Zone D", "Lightning talks และ meetup ของชุมชน")}
    </div></div>
    <div class="su-take" data-animate>ทุกโซนรองรับวีลแชร์ และมี quiet room ข้าง Hall 102</div>
  </div>
  ${foot("SUMMIT 2026 · VENUE", 5)}
</section>

<section class="slide">
  ${head("Partner with us", "แพ็กเกจสปอนเซอร์")}
  <div class="content">
    <h2 data-animate>เลือกพื้นที่ที่ตรงกับเป้าหมายของแบรนด์</h2>
    <p class="su-sub" data-animate>สามแพ็กเกจ ราคาต่อแพ็กเกจ ยังไม่รวมภาษีมูลค่าเพิ่ม</p>
    <div class="su-body" data-animate><div class="table-scroll" style="width:100%"><table class="su-table">
      <thead><tr><th>แพ็กเกจ</th><th>ราคา</th><th>บนเวที</th><th>บูธ</th><th>บัตรผู้แทน</th></tr></thead>
      <tbody>
        <tr><td>GOLD</td><td>฿280K</td><td>โลโก้บน Main stage</td><td>6×3 ม.</td><td>8 ใบ + รายงานหลังงาน</td></tr>
        <tr><td>SILVER</td><td>฿160K</td><td>Stage holding slide</td><td>3×3 ม.</td><td>4 ใบ + โพสต์ 2 ครั้ง</td></tr>
        <tr><td>BRONZE</td><td>฿85K</td><td>Community stage credit</td><td>Digital directory</td><td>2 ใบ + newsletter</td></tr>
      </tbody>
    </table></div></div>
    <div class="su-take" data-animate>ราคาและสิทธิประโยชน์เป็นข้อมูลตัวอย่างสำหรับเทมเพลต</div>
  </div>
  ${foot("SUMMIT 2026 · SPONSORSHIP", 6)}
</section>

<section class="slide night">
  ${head("Community signal", "ผลจากปีที่แล้ว")}
  <div class="content">
    <h2 data-animate>ปีที่แล้วเราได้อะไรกลับบ้านไป</h2>
    <p class="su-sub" data-animate>จากแบบสอบถามหลังงาน Summit 2025 (ตัวเลขตัวอย่าง)</p>
    <div class="su-body"><div class="su-stats">
      <div class="su-stat" data-animate><div class="big-number" data-count="96">96</div><span class="su-unit">%</span><p>ของผู้เข้าร่วมบอกว่าจะกลับมาอีก</p></div>
      <div class="su-stat" data-animate><div class="big-number" data-count="1240">1,240</div><p>ผู้เข้าร่วมจาก 18 ประเทศ</p></div>
      <div class="su-stat" data-animate><div class="big-number" data-count="42">42</div><p>ผู้พูดบน 3 เวที</p></div>
      <div class="su-stat" data-animate><div class="big-number" data-count="38">38</div><p>workshop เต็มก่อนวันงาน</p></div>
    </div></div>
    <div class="su-take" data-animate>ปีนี้เพิ่ม Studio อีกห้อง เพื่อรับ workshop ได้มากขึ้น</div>
  </div>
  ${foot("SUMMIT 2025 · POST-EVENT SURVEY", 7)}
</section>

<section class="slide">
  ${head("Make your own track", "จัดตารางของคุณ")}
  <div class="content">
    <h2 data-animate>หนึ่งวัน สี่เซสชัน ที่เลือกเองได้</h2>
    <p class="su-sub" data-animate>ตัวอย่างตารางของผู้เข้าร่วมสาย product ในวันที่ 28 พฤศจิกายน</p>
    <div class="su-body"><div class="su-rows">
      ${row("10:30", "Designing for trust", "Main Stage · Nara Wong", "Product")}
      ${row("11:45", "Ship the first mile", "Studio · Pavin S.", "Build")}
      ${row("13:20", "Motion with meaning", "Community · Mira Tan", "Craft")}
      ${row("15:10", "AI in the loop", "Arena · Kim Ariya", "AI")}
    </div></div>
    <div class="su-take" data-animate>บันทึกตารางในแอปแล้ว ระบบจะเตือนก่อนเริ่ม 10 นาที</div>
  </div>
  ${foot("SUMMIT 2026 · MY TRACK", 8)}
</section>

<section class="slide night">
  ${head("Field note", "เสียงจากผู้เข้าร่วม")}
  <div class="content">
    <h2 data-animate>สิ่งที่ผู้เข้าร่วมพาออกไป</h2>
    <p class="su-sub" data-animate>หนึ่งข้อความจากแบบสอบถามหลังงาน</p>
    <div class="su-body"><div class="su-quote" data-animate>
      <blockquote>“ฉันกลับไปพร้อมแผนงาน และเพื่อนร่วมทีมที่พร้อมเริ่มด้วยกันใน<span class="nobr">เช้าวันจันทร์</span>”</blockquote>
      <cite>Korn P. · Product lead, Example Works (คำรับรองสมมติสำหรับเทมเพลต)</cite>
    </div></div>
  </div>
  ${foot("SUMMIT 2025 · FIELD NOTE", 9)}
</section>

<section class="slide night">
  ${head("Ready to ascend?", "จองบัตร")}
  <div class="content">
    <h2 data-animate>เจอกันที่ Summit 2026</h2>
    <p class="su-sub" data-animate>เลือกบัตรวันเดียวหรือบัตรสามวัน แล้วจัดตารางหัวข้อที่อยากฟังได้ล่วงหน้า</p>
    <div class="su-body"><div class="su-cols" style="--n:3">
      <div class="su-col" data-animate><div class="su-no"><small>EARLY BIRD</small>21 พ.ย.</div><h3>ราคาพิเศษ</h3><p>เปิดถึง 21 พฤศจิกายน 2569 หรือจนกว่าจะเต็ม</p></div>
      <div class="su-col" data-animate><div class="su-no"><small>EVENT</small>28–30</div><h3>พฤศจิกายน 2569</h3><p>BITEC · Hall 101 กรุงเทพฯ</p></div>
      <div class="su-col" data-animate><div class="su-no"><small>REGISTER</small>3 วัน</div><h3>บัตรสามวัน</h3><p>เข้าได้ทุกเวที รวม Community night</p></div>
    </div></div>
    <div class="su-take" data-animate>จองตั๋ว Early Bird ที่ example.org (ลิงก์ตัวอย่าง)</div>
  </div>
  ${foot(`<span class="su-contact"><span class="ph-icon" data-phosphor-icon="ticket" aria-hidden="true"></span>SUMMIT / ASCEND · hello@example.org</span>`, 10)}
</section>`,
};
