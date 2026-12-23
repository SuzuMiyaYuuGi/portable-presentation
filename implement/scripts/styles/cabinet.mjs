// Cabinet Memo: a Thai official memorandum (บันทึกข้อความ) on one fixed frame. Cream paper and charcoal pages alternate;
// every slide keeps the same kicker row, headline, context line, one content band, takeaway rule and memo footer.
// Signature: memo field labels and red hanging Thai numerals. No photographs, no official emblems or seals.
const S = '[data-style="cabinet"]';
const TH = (n) => String(n).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const pg = (n) => TH(String(n).padStart(2, "0"));
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>สำนักเลขาธิการคณะกรรมการตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${pg(n)} / ๐๙</span></div>`;
const cols = (items, n = items.length) => `<div class="cb-cols" style="--n:${n}">
${items.map((x) => `      <div class="cb-col" data-animate><div class="cb-no">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;
const rows = (items) => `<div class="cb-rows">
${items.map((x) => `      <div class="cb-row" data-animate><div class="cb-code">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;
const fields = (items) => `<div class="cb-rows">
${items.map((x) => `      <div class="cb-row cb-label" data-animate><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "cabinet",
  name: "Cabinet Memo",
  category: "government",
  register: "government",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&family=Niramit:wght@400;500;600;700&display=swap",
  icons: [["file-text", "regular"]],
  credits: "ไม่ใช้ภาพถ่ายหรือตราทางราชการ",
  routing: {
    useWhen: "A secretariat or ministry submits a memorandum, options paper or decision request to a cabinet, board or committee and needs a formal, document-like deck",
    fonts: "Source Serif 4 EN · Niramit TH",
    grammar: "cream memo paper and charcoal pages on one fixed frame, a charcoal top rule with a red lead segment, red-dash kickers, memo field labels (ส่วนราชการ · ที่ · วันที่ · เรื่อง) on the cover, red hanging Thai numerals in ruled rows and hairline columns, two-option comparison columns, zebra options table, evidence big-number row, dated approval timeline, takeaway line with a red left rule, memo footer",
    avoid: "approval stamps or implied resolutions, Garuda or real seals, cards, shadows, paper textures behind copy, gradients on surfaces, decorative motion, changing the frame between slides",
  },
  css: String.raw`html${S}{--a1:#9f2f2b;--a2:#28251f;--a3:#b8a37b;--grad:linear-gradient(90deg,#9f2f2b,#9f2f2b);--bg0:#f2ead8;--bg1:#fbf5e7;--ink:#25221d;--muted:#5f584d;--line:#cbbd9f;--glass:#fbf5e7;--soft:#e5d8bf;--on-a1:#ffffff;--slide-bg:#f2ead8;--th-ink:#ffffff;--media-r:0px;
  --cb-rule:#9f2f2b;--cb-acc:#8a2824;--cb-zebra:#e8ddc6;
  --sans:"Source Serif 4","Niramit","Leelawadee UI",Tahoma,serif;--display:"Source Serif 4","Niramit","Leelawadee UI",serif}
${S} .bg{background:#f2ead8}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:5px;background:linear-gradient(90deg,#9f2f2b 0 132px,#25221d 132px);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f2ead8;--muted:#cfc4ad;--line:#4f483e;--cb-acc:#e8907f;--cb-rule:#d0574d;--cb-zebra:transparent;--slide-bg:#25221d}

/* frame: kicker row, headline, context line, one band, takeaway, footer */
${S} .header{min-height:40px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ink);font-size:15px;font-weight:600;letter-spacing:.02em}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--cb-rule);flex:none}
${S} .header .brand{gap:12px}
${S} .header .mark{width:38px;height:38px;border-radius:2px;background:none;border:1px solid var(--cb-rule);color:var(--cb-acc);box-shadow:none}
${S} .header .mark .ph-icon{width:20px;height:20px}
${S} .brand-text strong{font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:13px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h1,${S} h2{font-family:var(--display)}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.36;margin:0;font-weight:700;color:var(--ink)}
${S} .cb-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1060px}
${S} .cb-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .cb-body>*{flex:1}
${S} .cb-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--cb-rule);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--cb-acc)}

/* numbered columns on hairlines */
${S} .cb-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .cb-col{padding:0 26px 6px 28px;border-left:1px solid var(--line)}
${S} .cb-col:first-child{padding-left:0;border-left:0}
${S} .cb-col:last-child{padding-right:0}
${S} .cb-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .cb-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-size:36px;font-weight:700;line-height:1.2;color:var(--cb-acc);font-family:var(--display)}
${S} .cb-no::after{content:"";flex:1;height:1px;background:var(--cb-rule)}
${S} .cb-time .cb-no{display:block;margin-bottom:14px;font-size:34px}
${S} .cb-time .cb-no::after{display:block;margin-top:12px}

/* big numbers */
${S} .cb-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:start}
${S} .cb-body>.cb-stats{align-self:center}
${S} .cb-stat{border-top:1px solid var(--cb-rule);padding-top:20px}
${S} .cb-stat .big-number{display:inline;font-family:var(--display);font-size:68px;font-weight:700;line-height:1.2;color:var(--cb-acc)}
${S} .cb-stat .cb-unit{font-size:24px;font-weight:700;color:var(--cb-acc);margin-left:8px}
${S} .cb-stat h3{margin-top:10px}
${S} .cb-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: number · title · description */
${S} .cb-rows{display:flex;flex-direction:column;width:100%}
${S} .cb-row{flex:1;display:grid;grid-template-columns:var(--cols,9% 38% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .cb-row:last-child{border-bottom:1px solid var(--line)}
${S} .cb-row p{margin:0;font-size:18px;line-height:1.5}
${S} .cb-code{font-family:var(--display);font-size:32px;font-weight:700;color:var(--cb-acc);line-height:1.2}
${S} .cb-code small{font-size:16px;margin-left:6px}
${S} .cb-label{--cols:18% 1fr}
${S} .cb-label h3{font-size:19px;color:var(--cb-acc)}
${S} .cb-label p{color:var(--ink)}
${S} .cb-money{--cols:19% 34% 1fr}
${S} .cb-share{display:block;height:4px;margin-top:10px;background:var(--line)}
${S} .cb-share i{display:block;height:100%;width:var(--w);background:var(--cb-rule)}

/* zebra table with a filled head row */
${S} .table-scroll{height:100%}
${S} .cb-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .cb-table th{background:#25221d;color:#ffffff;font-size:16px;font-weight:700;text-align:left;padding:11px 16px}
${S} .cb-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .cb-table td:first-child{width:34%;font-weight:700}
${S} .cb-table tbody tr:nth-child(odd){background:var(--cb-zebra)}
${S} .cb-st{font-weight:700}
${S} .cb-st::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:50%;background:currentColor;vertical-align:1px}
${S} .cb-ok{color:#2d6a45}${S} .cb-near{color:#7d5410}${S} .cb-low{color:#9f2f2b}

/* photo: full-height edge panel with credit */
${S} .slide.cb-photo{padding-right:calc(36% + 52px)}
${S} .cb-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#25221d}
${S} .cb-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .cb-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--cb-rule);z-index:1}
${S} .cb-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(0,0,0,.72)}
${S} .cb-figure .credit a{color:#ffffff}

/* cover and closing */
${S} .slide.cb-cover .content{padding-top:30px}
${S} .cb-cover h1{font-size:56px;line-height:1.26;margin:22px 0 0;font-weight:700;color:var(--ink);max-width:1060px}
${S} .cb-cover h1 em{color:var(--cb-acc)}
${S} .cb-cover .cb-body{align-items:flex-end;margin-bottom:26px}
${S} .cb-cover .cb-row{flex:none}
${S} .cb-emblem{display:grid;place-items:center;width:76px;height:76px;border-radius:2px;border:1px solid var(--cb-rule);color:var(--cb-acc)}
${S} .cb-emblem .ph-icon{width:36px;height:36px}
${S} .cb-contact{display:grid;grid-template-columns:1fr auto;gap:56px;align-items:center;width:100%}
${S} .cb-contact .cb-rows{align-self:stretch}
${S} .cb-contact .qr{width:150px}

/* motion: one short, quiet rise that rests at the final state */
${S} .slide.active [data-animate]{animation-name:cbRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:cbWord;animation-duration:.55s}
@keyframes cbRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes cbWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}
/* options table on charcoal pages takes the red head row */
${S} .night .cb-table th{background:#9f2f2b}
${S} .cb-note{font-size:16px;font-weight:600;color:var(--muted);margin:0 0 12px}
@media(max-width:720px){
  ${S} .slide,${S} .slide.cb-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .cb-sub{font-size:17px}
  ${S} .cb-cover h1{font-size:36px}
  ${S} .cb-figure{position:relative;width:auto;height:220px;margin:0 -22px 18px}
  ${S} .cb-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .cb-table{height:auto}
  ${S} .cb-row{flex:none}
  ${S} .cb-cols,${S} .cb-stats{grid-template-columns:1fr;gap:0}
  ${S} .cb-col,${S} .cb-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .cb-no{margin-bottom:10px;font-size:28px}
  ${S} .cb-stat{margin-bottom:22px}
  ${S} .cb-stat .big-number{font-size:48px}
  ${S} .cb-row,${S} .cb-money,${S} .cb-label{grid-template-columns:1fr;gap:4px}
  ${S} .cb-contact{grid-template-columns:1fr;gap:20px}
  ${S} .cb-take{margin:22px 0 14px}
  
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;white-space:normal;color:var(--ink)!important}
  html${S}${S} .cb-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active cb-cover">
  ${head("บันทึกข้อความ · ฉบับเสนอเพื่อพิจารณา", "กองยุทธศาสตร์และบริการ")}
  <div class="content">
    <h1 data-words>ขอความเห็นชอบ<br><em>แผนนำร่องบริการจุดเดียว</em></h1>
    <p class="cb-sub" data-animate>เสนอคณะกรรมการขับเคลื่อนบริการภาครัฐ ครั้งที่ ๒/๒๕๗๐</p>
    <div class="cb-body">${fields([
      ["ส่วนราชการ", "สำนักงานปลัดกระทรวงตัวอย่าง · กองยุทธศาสตร์และบริการ"],
      ["ที่", "อก. ๐๐๐๑/๒๕๗๐"],
      ["วันที่", "๑๒ กุมภาพันธ์ ๒๕๗๐"],
      ["เรื่อง", "กรอบการนำร่องศูนย์บริการภาครัฐจุดเดียว ระยะที่ ๑"],
    ])}</div>
  </div>
  ${foot("บันทึกข้อความ · เรื่องเสนอเพื่อพิจารณา", 1)}
</section>

<section class="slide night">
  ${head("ระเบียบวาระ", "วาระที่ ๑–๔")}
  <div class="content">
    <h2 data-animate>ระเบียบวาระการประชุม</h2>
    <p class="cb-sub" data-animate>พุธที่ ๑๙ กุมภาพันธ์ ๒๕๗๐ เวลา ๐๙.๓๐ น. ห้องประชุมชั้น ๑๒ อาคารสำนักงานกลาง</p>
    <div class="cb-body">${rows([
      ["๑", "ความเป็นมาและข้อเท็จจริง", "บริบทบริการหลายช่องทางและภาระของประชาชน"],
      ["๒", "ทางเลือกในการดำเนินการ", "เปรียบเทียบทางเลือกเร่งรัดและทางเลือกครบวงจร"],
      ["๓", "งบประมาณและความเสี่ยง", "กรอบวงเงิน ๔๖.๕ ล้านบาท และมาตรการควบคุม"],
      ["๔", "ข้อเสนอเพื่อพิจารณา", "ขอความเห็นชอบกรอบนำร่องและมอบหมายหน่วยงาน"],
    ])}</div>
    <div class="cb-take" data-animate>ผลที่ต้องได้: ข้อสรุปทางเลือก กรอบงบประมาณ และผู้รับผิดชอบแต่ละขั้นตอน</div>
  </div>
  ${foot("ผู้เสนอ กองยุทธศาสตร์และบริการ · เอกสารประกอบ ๔ ฉบับ · นำเสนอ ๒๕ นาที", 2)}
</section>

<section class="slide">
  ${head("ส่วนที่ ๑ · สาระสำคัญ", "ข้อเท็จจริงและข้อกฎหมาย")}
  <div class="content">
    <h2 data-animate>จากเรื่องเดิมถึงข้อวินิจฉัย</h2>
    <p class="cb-sub" data-animate>ประชาชนติดต่อเฉลี่ย ๓.๔ หน่วยงานต่อเรื่อง และใช้เวลา ๑๑ วันทำการ</p>
    <div class="cb-body">${cols([
      ["๑.๑", "เรื่องเดิม", "ที่ประชุมเมื่อ ๘ มกราคม ๒๕๗๐ ให้ศึกษาบริการจุดเดียวที่ลดการยื่นเอกสารซ้ำ"],
      ["๑.๒", "ข้อเท็จจริง", "การเดินทางและการส่งเอกสารซ้ำคือภาระหลักของผู้รับบริการ"],
      ["๑.๓", "ข้อกฎหมาย", "ต้องสอดคล้องกับกฎหมายบริการภาครัฐผ่านระบบดิจิทัลและประกาศที่เกี่ยวข้อง"],
      ["๑.๔", "ข้อพิจารณา", "เริ่มจากบริการปริมาณสูง ๕ กลุ่ม แล้วขยายผลเมื่อมีตัวชี้วัดที่ชัด"],
    ])}</div>
    <div class="cb-take" data-animate>ระบบกลาง มาตรฐานข้อมูล และการคุ้มครองข้อมูลส่วนบุคคลต้องเดินพร้อมกัน</div>
  </div>
  ${foot("หลักฐาน: แบบสำรวจผู้รับบริการและบันทึกประชุมกลุ่มย่อย ๕ ครั้ง", 3)}
</section>

<section class="slide">
  ${head("ส่วนที่ ๒ · ทางเลือก", "เปรียบเทียบทางเลือก ๑ และ ๒")}
  <div class="content">
    <h2 data-animate>สองทางเลือกที่ต้องชั่งน้ำหนัก</h2>
    <p class="cb-sub" data-animate>เทียบระยะเตรียมการ ขอบเขตบริการ และความยั่งยืนของผลลัพธ์</p>
    <div class="cb-body"><div class="cb-cols" style="--n:2">
      <div class="cb-col" data-animate><div class="cb-no">ทางเลือก ๑ · เร่งรัด</div><h3>เปิดศูนย์ประสานด้วยระบบเดิมภายใน ๓ เดือน</h3><p>ใช้บริการเพียง ๒ กลุ่ม และไม่ปรับมาตรฐานข้อมูลกลาง งบประมาณต่ำ แต่ผลลัพธ์ขึ้นกับหน่วยงานเจ้าของระบบ</p><p><em>ข้อเด่น</em> เริ่มได้ทันที · <em>ข้อจำกัด</em> ขยายผลยาก</p></div>
      <div class="cb-col" data-animate><div class="cb-no">ทางเลือก ๒ · ครบวงจร</div><h3>จัดทำมาตรฐานข้อมูลและศูนย์บริการร่วมเป็นแกนกลาง</h3><p>นำร่อง ๕ กลุ่มบริการพร้อมตัวชี้วัดระดับรายการ ลงทุนสูงขึ้น แต่รองรับการขยายผลและลดงานซ้ำได้ยั่งยืน</p><p><em>ข้อเด่น</em> ควบคุมคุณภาพได้ · <em>ข้อจำกัด</em> ใช้เวลาเตรียมการ</p></div>
    </div></div>
    <div class="cb-take" data-animate>ทางเลือก ๒ คุ้มค่ากว่าในระยะ ๓ ปี แม้ต้นทุนเริ่มต้นสูงกว่า ๑๘.๔ ล้านบาท</div>
  </div>
  ${foot("ข้อยืนยันเพื่อการตัดสินใจ", 4)}
</section>

<section class="slide night">
  ${head("ส่วนที่ ๓ · บัญชีเปรียบเทียบ", "ทางเลือกและกรอบงบประมาณ")}
  <div class="content">
    <h2 data-animate>ต้นทุนและความคุ้มค่าของแต่ละทางเลือก</h2>
    <p class="cb-sub" data-animate>ส่วนต่างการลงทุน ๑๘.๔ ล้านบาท เพื่อรองรับการขยายผลและลดงานซ้ำ</p>
    <div class="cb-body" data-animate><div class="table-scroll" style="width:100%"><table class="cb-table">
      <thead><tr><th>รายการ</th><th>ทางเลือก ๑ · เร่งรัด</th><th>ทางเลือก ๒ · ครบวงจร</th></tr></thead>
      <tbody>
        <tr><td>งบลงทุนเริ่มต้น</td><td>๒๘.๑ ล้านบาท</td><td>๔๖.๕ ล้านบาท</td></tr>
        <tr><td>ระยะเตรียมการ</td><td>๓ เดือน</td><td>๙ เดือน</td></tr>
        <tr><td>จำนวนบริการนำร่อง</td><td>๒ กลุ่ม</td><td>๕ กลุ่ม</td></tr>
        <tr><td>ภาระเอกสารซ้ำที่คาดลด</td><td>ร้อยละ ๑๘</td><td>ร้อยละ ๓๖</td></tr>
        <tr><td>ความเสี่ยงด้านข้อมูล</td><td>ปานกลาง</td><td>ควบคุมได้</td></tr>
      </tbody>
    </table></div></div>
    <div class="cb-take" data-animate>เกณฑ์ตัดสิน: ภาระประชาชน ๓ ปี ความพร้อมข้อมูล และศักยภาพในการขยายผล</div>
  </div>
  ${foot("ฐานประมาณการ: ราคากลางระบบ จำนวนผู้รับบริการ และแผนนำร่องฉบับร่าง", 5)}
</section>

<section class="slide">
  ${head("ส่วนที่ ๔ · เหตุผลประกอบ", "หลักฐาน ๓ ชั้น")}
  <div class="content">
    <h2 data-animate>จากภาระประชาชน สู่ข้อเสนอที่ตรวจสอบได้</h2>
    <p class="cb-sub" data-animate>ชั่งน้ำหนักข้อพิจารณาได้ ๘.๖ จาก ๑๐ คะแนน หลังหักต้นทุนและความเสี่ยงที่ควบคุมได้</p>
    <div class="cb-body"><div class="cb-stats" style="--n:3">
      <div class="cb-stat" data-animate><div class="big-number">๓.๔</div><span class="cb-unit">หน่วยงาน</span><h3>ภาระผู้รับบริการ</h3><p>หน่วยงานที่ต้องติดต่อต่อหนึ่งเรื่อง จากแบบสำรวจ ๑๒๐ ราย</p></div>
      <div class="cb-stat" data-animate><div class="big-number">๑๘.๔</div><span class="cb-unit">ล้านบาท</span><h3>ต้นทุนส่วนเพิ่ม</h3><p>ส่วนต่างการลงทุนเทียบกับทางเลือกเร่งรัด</p></div>
      <div class="cb-stat" data-animate><div class="big-number">๕ × ๑๒</div><h3>แผนตรวจสอบ</h3><p>กลุ่มบริการ × เดือนนำร่อง พร้อมจุดทบทวนทุกไตรมาส</p></div>
    </div></div>
    <div class="cb-take" data-animate>จึงเสนอทางเลือก ๒</div>
  </div>
  ${foot("เหตุผลประกอบ · หลักฐาน ๓ ชั้น", 6)}
</section>

<section class="slide night">
  ${head("ส่วนที่ ๕ · ข้อเสนอ", "มติที่ขอรับ")}
  <div class="content">
    <h2 data-animate>ข้อเสนอเพื่อพิจารณาในการประชุมครั้งนี้</h2>
    <p class="cb-sub" data-animate>สถานะเอกสาร: รอการพิจารณา ไม่ถือเป็นมติหรือการอนุมัติ</p>
    <div class="cb-body">${rows([
      ["๑", "เห็นชอบกรอบนำร่องตามทางเลือก ๒", "ดำเนินการ ๕ กลุ่มบริการ ๑๒ เดือน คณะทำงานกำกับทุกไตรมาส"],
      ["๒", "อนุมัติวงเงิน ๔๖.๕ ล้านบาท", "จัดทำคำของบประมาณและแผนจัดซื้อจัดจ้างตามระเบียบ"],
      ["๓", "มอบหมายหน่วยงานหลักและหน่วยงานสนับสนุน", "กองยุทธศาสตร์และบริการเป็นหน่วยงานหลัก ประสานสำนักงานคณะกรรมการข้อมูลภาครัฐ"],
    ])}</div>
    <div class="cb-take" data-animate>จึงเรียนมาเพื่อโปรดพิจารณา</div>
  </div>
  ${foot("ข้อเสนอเพื่อพิจารณา · รอการพิจารณา", 7)}
</section>

<section class="slide">
  ${head("หลังการพิจารณา", "ลำดับการอนุมัติและติดตาม")}
  <div class="content">
    <h2 data-animate>จากมติที่ประชุม สู่การเริ่มนำร่องใน ๙๐ วัน</h2>
    <p class="cb-sub" data-animate>รายงานความคืบหน้าต่อคณะกรรมการทุกเดือน</p>
    <div class="cb-body"><div class="cb-cols cb-time" style="--n:4">
      <div class="cb-col" data-animate><div class="cb-no">ก.พ. ๒๕๗๐</div><h3>คณะกรรมการให้<span class="nobr">ความเห็นชอบ</span></h3><p>บันทึกมติและมอบหมายผู้รับผิดชอบ</p></div>
      <div class="cb-col" data-animate><div class="cb-no">มี.ค. ๒๕๗๐</div><h3>ตรวจกรอบงบประมาณ</h3><p>ประสานสำนักงบประมาณและจัดทำแผนจัดซื้อ</p></div>
      <div class="cb-col" data-animate><div class="cb-no">เม.ย. ๒๕๗๐</div><h3>เสนอคณะรัฐมนตรี</h3><p>เสนอเพื่อพิจารณากรอบและระยะเวลานำร่อง</p></div>
      <div class="cb-col" data-animate><div class="cb-no">พ.ค. ๒๕๗๐</div><h3>เริ่มบริการนำร่อง</h3><p>เปิดใช้ระบบและติดตามตัวชี้วัดรายเดือน</p></div>
    </div></div>
    <div class="cb-take" data-animate>ข้อมูลส่วนบุคคล ระบบสำรอง และช่องทางรับเรื่องต้องผ่านการทดสอบก่อนเปิดบริการ</div>
  </div>
  ${foot("ลำดับการอนุมัติและติดตาม", 8)}
</section>

<section class="slide night">
  ${head("ส่วนลงท้าย", "ช่องลงนามและผู้ประสานงาน")}
  <div class="content">
    <h2 data-animate>จึงเรียนมาเพื่อโปรดพิจารณา</h2>
    <p class="cb-sub" data-animate>การลงนามและมติจะบันทึกโดยผู้มีอำนาจตามขั้นตอนของหน่วยงาน</p>
    <div class="cb-body">${fields([
      ["ลงชื่อ", "…………………………………… ผู้จัดทำเอกสาร"],
      ["ตำแหน่ง", "หัวหน้ากลุ่มงานยุทธศาสตร์"],
      ["ประสานงาน", "กองยุทธศาสตร์และบริการ สำนักงานปลัดกระทรวงตัวอย่าง"],
      ["โทรศัพท์", "๐ ๒๐๐๐ ๐๐๐๐ ต่อ ๑๒๓๔ · strategy@example.go.th"],
    ])}</div>
  </div>
  ${foot("ช่องลงนามสำหรับจัดทำเอกสาร · ไม่ใช่ลายมือชื่อจริง · อก. ๐๐๐๑/๒๕๗๐", 9)}
</section>
`,
};
