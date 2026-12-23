// Public Notice: friendly-official civic information on one fixed frame. Light sky paper and civic blue pages alternate;
// every slide keeps the same kicker row, headline, context line, one content band, takeaway rule and notice footer.
// Signature: a sunny yellow top band and a dotted application route between numbered steps.
const S = '[data-style="publicpr"]';
const TH = (n) => String(n).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const pg = (n) => TH(String(n).padStart(2, "0"));
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>สำนักบริการประชาชนตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${pg(n)} / ๐๙</span></div>`;
const rows = (items, cls = "") => `<div class="pu-rows">
${items.map((x) => `      <div class="pu-row${cls}" data-animate><div class="pu-code">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;
const fields = (items) => `<div class="pu-rows">
${items.map((x) => `      <div class="pu-row pu-label" data-animate><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const cols = (items, cls = "") => `<div class="pu-cols${cls}" style="--n:${items.length}">
${items.map((x) => `      <div class="pu-col" data-animate><div class="pu-no">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "publicpr",
  name: "Public Notice",
  category: "government",
  register: "government",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&family=K2D:wght@400;500;600;700&display=swap",
  icons: [["megaphone", "regular"]],
  routing: {
    useWhen: "A public-service office announces a new or changed service to citizens: who can apply, steps, documents, FAQ, rollout dates, channels and a QR to start",
    fonts: "Lexend EN · K2D TH",
    grammar: "light sky paper and civic blue pages on one fixed frame, a sunny yellow top band, blue-dash kickers (yellow on blue pages), Thai numerals throughout, numbered steps joined by a dotted application route, ruled eligibility, document and FAQ rows, before/after big-number row, rollout timeline columns, zebra channel table with a blue head row, office photo as a full-height edge panel, closing QR beside contact rows, takeaway line with a left rule, notice footer",
    avoid: "rounded panels, pictogram medallions, cards, shadows, gradients on surfaces, bouncing or looping motion, jargon or sales hype, changing the frame between slides",
  },
  credits: "ภาพถ่าย: Phoebus 28 / Wikimedia Commons (CC BY-SA 4.0) · ลิงก์แหล่งที่มาในสไลด์ ๒",
  css: String.raw`html${S}{--a1:#0b5cab;--a2:#ffd34d;--a3:#18a0a8;--grad:linear-gradient(90deg,#ffd34d,#ffd34d);--bg0:#f5f9ff;--bg1:#ffffff;--ink:#0a2a55;--muted:#3d5577;--line:#c9d8ec;--glass:#ffffff;--soft:#e6effa;--on-a1:#ffffff;--slide-bg:#f5f9ff;--th-ink:#ffffff;--media-r:0px;
  --pu-rule:#0b5cab;--pu-acc:#0b5cab;--pu-zebra:#e6effa;
  --sans:"Lexend","K2D","Leelawadee UI",Tahoma,sans-serif;--display:"Lexend","K2D","Leelawadee UI",sans-serif}
${S} .bg{background:#f5f9ff}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:#ffd34d;opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#ffffff;--muted:#dcecff;--line:#2d5f9e;--pu-acc:#ffd34d;--pu-rule:#ffd34d;--pu-zebra:transparent;--slide-bg:#073a78}

/* frame: kicker row, headline, context line, one band, takeaway, footer */
${S} .header{min-height:40px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ink);font-size:15px;font-weight:600;letter-spacing:.02em}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--pu-rule);flex:none}
${S} .header .brand{gap:12px}
${S} .header .mark{width:38px;height:38px;border-radius:50%;background:none;border:1px solid var(--pu-rule);color:var(--pu-acc);box-shadow:none}
${S} .header .mark .ph-icon{width:20px;height:20px}
${S} .brand-text strong{font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:13px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h1,${S} h2{font-family:var(--display)}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.36;margin:0;font-weight:700;color:var(--ink)}
${S} .pu-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1060px}
${S} .pu-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .pu-body>*{flex:1}
${S} .pu-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--pu-rule);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--pu-acc)}

/* numbered columns on hairlines */
${S} .pu-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .pu-col{padding:0 26px 6px 28px;border-left:1px solid var(--line)}
${S} .pu-col:first-child{padding-left:0;border-left:0}
${S} .pu-col:last-child{padding-right:0}
${S} .pu-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .pu-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-size:36px;font-weight:700;line-height:1.2;color:var(--pu-acc);font-family:var(--display)}
${S} .pu-no::after{content:"";flex:1;height:1px;background:var(--pu-rule)}
${S} .pu-time .pu-no{display:block;margin-bottom:14px;font-size:34px}
${S} .pu-time .pu-no::after{display:block;margin-top:12px}

/* big numbers */
${S} .pu-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:start}
${S} .pu-body>.pu-stats{align-self:center}
${S} .pu-stat{border-top:1px solid var(--pu-rule);padding-top:20px}
${S} .pu-stat .big-number{display:inline;font-family:var(--display);font-size:68px;font-weight:700;line-height:1.2;color:var(--pu-acc)}
${S} .pu-stat .pu-unit{font-size:24px;font-weight:700;color:var(--pu-acc);margin-left:8px}
${S} .pu-stat h3{margin-top:10px}
${S} .pu-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: number · title · description */
${S} .pu-rows{display:flex;flex-direction:column;width:100%}
${S} .pu-row{flex:1;display:grid;grid-template-columns:var(--cols,9% 38% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .pu-row:last-child{border-bottom:1px solid var(--line)}
${S} .pu-row p{margin:0;font-size:18px;line-height:1.5}
${S} .pu-code{font-family:var(--display);font-size:32px;font-weight:700;color:var(--pu-acc);line-height:1.2}
${S} .pu-code small{font-size:16px;margin-left:6px}
${S} .pu-label{--cols:18% 1fr}
${S} .pu-label h3{font-size:19px;color:var(--pu-acc)}
${S} .pu-label p{color:var(--ink)}
${S} .pu-money{--cols:19% 34% 1fr}
${S} .pu-share{display:block;height:4px;margin-top:10px;background:var(--line)}
${S} .pu-share i{display:block;height:100%;width:var(--w);background:var(--pu-rule)}

/* zebra table with a filled head row */
${S} .table-scroll{height:100%}
${S} .pu-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .pu-table th{background:#0b5cab;color:#ffffff;font-size:16px;font-weight:700;text-align:left;padding:11px 16px}
${S} .pu-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .pu-table td:first-child{width:34%;font-weight:700}
${S} .pu-table tbody tr:nth-child(odd){background:var(--pu-zebra)}
${S} .pu-st{font-weight:700}
${S} .pu-st::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:50%;background:currentColor;vertical-align:1px}
${S} .pu-ok{color:#22603f}${S} .pu-near{color:#7a520c}${S} .pu-low{color:#962f2f}

/* photo: full-height edge panel with credit */
${S} .slide.pu-photo{padding-right:calc(36% + 52px)}
${S} .pu-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#073a78}
${S} .pu-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .pu-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--pu-rule);z-index:1}
${S} .pu-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(0,0,0,.72)}
${S} .pu-figure .credit a{color:#ffffff}

/* cover and closing */
${S} .slide.pu-cover .content{padding-top:30px}
${S} .pu-cover h1{font-size:56px;line-height:1.26;margin:22px 0 0;font-weight:700;color:var(--ink);max-width:1060px}
${S} .pu-cover h1 em{color:var(--pu-acc)}
${S} .pu-cover .pu-body{align-items:flex-end;margin-bottom:26px}
${S} .pu-cover .pu-row{flex:none}
${S} .pu-emblem{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;border:1px solid var(--pu-rule);color:var(--pu-acc)}
${S} .pu-emblem .ph-icon{width:36px;height:36px}
${S} .pu-contact{display:grid;grid-template-columns:1fr auto;gap:56px;align-items:center;width:100%}
${S} .pu-contact .pu-rows{align-self:stretch}
${S} .pu-contact .qr{width:150px}

/* motion: one short, quiet rise that rests at the final state */
${S} .slide.active [data-animate]{animation-name:puRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:puWord;animation-duration:.55s}
@keyframes puRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes puWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}
/* the application route: dotted rules between step numbers */
${S} .pu-route .pu-no::after{height:0;background:none;border-top:3px dotted var(--pu-rule)}
${S} .pu-faq{--cols:6% 38% 1fr}
${S} .pu-faq h3{font-size:20px}
${S} .pu-doc{--cols:6% 30% 1fr}
${S} .pu-contact .pu-label{--cols:22% 1fr}
@media(max-width:720px){
  ${S} .slide,${S} .slide.pu-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .pu-sub{font-size:17px}
  ${S} .pu-cover h1{font-size:36px}
  ${S} .pu-figure{position:relative;width:auto;height:220px;margin:0 -22px 18px}
  ${S} .pu-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .pu-table{height:auto}
  ${S} .pu-row{flex:none}
  ${S} .pu-cols,${S} .pu-stats{grid-template-columns:1fr;gap:0}
  ${S} .pu-col,${S} .pu-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .pu-no{margin-bottom:10px;font-size:28px}
  ${S} .pu-stat{margin-bottom:22px}
  ${S} .pu-stat .big-number{font-size:48px}
  ${S} .pu-row,${S} .pu-money,${S} .pu-label{grid-template-columns:1fr;gap:4px}
  ${S} .pu-contact{grid-template-columns:1fr;gap:20px}
  ${S} .pu-take{margin:22px 0 14px}
  ${S} .pu-faq,${S} .pu-doc{grid-template-columns:1fr;gap:4px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;white-space:normal;color:var(--ink)!important}
  html${S}${S} .pu-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night pu-cover">
  ${head("ประกาศบริการใหม่", "บริการประชาชน")}
  <div class="content">
    <h1 data-words>ยื่นขอใบอนุญาตออนไลน์<br><em>รับผลได้ใน ๑ วัน</em></h1>
    <p class="pu-sub" data-animate>ไม่ต้องเดินทาง ไม่ต้องใช้สำเนากระดาษ เริ่มยื่นได้ทุกที่จากโทรศัพท์มือถือ</p>
    <div class="pu-body">${fields([
      ["เปิดให้บริการ", "ตั้งแต่ ๑ กุมภาพันธ์ ๒๕๖๙"],
      ["ขั้นตอน", "ยื่นคำขอ → ตรวจข้อมูล → รับผล"],
      ["สอบถาม", "สายด่วน ๑๑๑๑ กด ๒"],
    ])}</div>
  </div>
  ${foot("ประกาศบริการประชาชน · ตัวอย่างสำหรับจัดทำสไลด์", 1)}
</section>

<section class="slide pu-photo">
  <figure class="pu-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/%E0%B8%AA%E0%B8%99%E0%B8%87.%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9A%E0%B8%B6%E0%B8%87%E0%B8%81%E0%B8%B8%E0%B9%88%E0%B8%A1.jpg/1280px-%E0%B8%AA%E0%B8%99%E0%B8%87.%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9A%E0%B8%B6%E0%B8%87%E0%B8%81%E0%B8%B8%E0%B9%88%E0%B8%A1.jpg" alt="อาคารสำนักงานเขตของไทยที่ใช้เป็นภาพประกอบการติดต่อราชการ" loading="lazy"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:%E0%B8%AA%E0%B8%99%E0%B8%87.%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9A%E0%B8%B6%E0%B8%87%E0%B8%81%E0%B8%B8%E0%B9%88%E0%B8%A1.jpg" target="_blank" rel="noopener">ภาพ: Phoebus 28 / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
  ${head("คุณสมบัติ", "ใครยื่นได้บ้าง")}
  <div class="content">
    <h2 data-animate>ตรวจคุณสมบัติ ๓ ข้อ</h2>
    <p class="pu-sub" data-animate>ใช้เวลาไม่ถึง ๕ นาที ก็รู้ว่าคุณยื่นได้หรือไม่</p>
    <div class="pu-body">${rows([
      ["๑", "อายุ ๑๘ ปีขึ้นไป", "หรือเป็นผู้แทนนิติบุคคลที่ได้รับมอบอำนาจ"],
      ["๒", "มีเลขบัตรและ<span class=\"nobr\">เบอร์โทร</span>", "ระบบส่งรหัส OTP เพื่อยืนยันตัวตน"],
      ["๓", "ไม่มีใบอนุญาตเดิมค้าง", "ตรวจสถานะเดิมได้ก่อนเริ่มยื่นคำขอ"],
    ], " pu-doc")}</div>
    <div class="pu-take" data-animate>ไม่แน่ใจ โทร. ๑๑๑๑ กด ๒ ให้เจ้าหน้าที่ช่วยตรวจสอบ</div>
  </div>
  ${foot("คุณสมบัติผู้ยื่นคำขอ", 2)}
</section>

<section class="slide">
  ${head("ขั้นตอนบริการ", "ยื่นอย่างไร")}
  <div class="content">
    <h2 data-animate>๔ ขั้นตอนจบ ติดตามได้ทุกช่วง</h2>
    <p class="pu-sub" data-animate>ระบบแจ้งสถานะทุกครั้งที่คำขอเปลี่ยนขั้นตอน</p>
    <div class="pu-body">${cols([
      ["๑", "ยืนยันตัวตน", "เข้าสู่ระบบด้วยเลขบัตรประชาชนและ OTP"],
      ["๒", "กรอกคำขอ", "ระบบช่วยตรวจความครบถ้วนก่อนส่ง"],
      ["๓", "แนบหลักฐาน", "อัปโหลดไฟล์หรือถ่ายภาพจากมือถือ"],
      ["๔", "รับผลออนไลน์", "ดาวน์โหลดใบอนุญาตอิเล็กทรอนิกส์ได้ทันที"],
    ], " pu-route")}</div>
    <div class="pu-take" data-animate>ยื่นได้ตลอด ๒๔ ชั่วโมง ระบบบันทึกร่างไว้ ๙๐ วัน</div>
  </div>
  ${foot("ขั้นตอนการยื่นคำขอออนไลน์", 3)}
</section>

<section class="slide night">
  ${head("เอกสารประกอบ", "เตรียมให้พร้อม")}
  <div class="content">
    <h2 data-animate>เตรียม ๔ อย่าง ยื่นรอบเดียวผ่าน</h2>
    <p class="pu-sub" data-animate>ถ่ายภาพเอกสารด้วยโทรศัพท์ได้ ระบบปรับขนาดไฟล์ให้อัตโนมัติ</p>
    <div class="pu-body">${rows([
      ["๑", "บัตรประชาชน", "ภาพด้านหน้า อ่านตัวอักษรได้ชัด"],
      ["๒", "หลักฐานที่อยู่", "ออกไม่เกิน ๓ เดือนก่อนวันยื่น"],
      ["๓", "หนังสือรับรอง", "เฉพาะนิติบุคคลหรือผู้รับมอบอำนาจ"],
      ["๔", "ลายมือชื่ออิเล็กทรอนิกส์", "ลงชื่อในระบบได้ทันที"],
    ], " pu-doc")}</div>
  </div>
  ${foot("รายการเอกสารและหลักฐาน · ไฟล์ละไม่เกิน ๑๐ MB", 4)}
</section>

<section class="slide">
  ${head("คำถามที่พบบ่อย", "ไม่ต้องรอสาย")}
  <div class="content">
    <h2 data-animate>คำถามที่พบบ่อย</h2>
    <p class="pu-sub" data-animate>ต้องการคำแนะนำเพิ่มเติม โทรสายด่วนบริการประชาชน ๑๑๑๑</p>
    <div class="pu-body">${rows([
      ["๑", "ต้องไปยื่นที่สำนักงานหรือไม่", "ไม่จำเป็น ยื่นและแนบเอกสารออนไลน์ได้ทั้งหมด ยังใช้จุดบริการได้หากต้องการความช่วยเหลือ"],
      ["๒", "ใช้สำเนาบัตรประชาชนได้หรือไม่", "ใช้ภาพถ่ายบัตรที่ข้อมูลครบและอ่านได้ชัด ไม่ต้องรับรองสำเนา"],
      ["๓", "ติดตามสถานะคำขอได้ที่ไหน", "ดูที่เมนู “คำขอของฉัน” หรือรับข้อความแจ้งเตือนเมื่อสถานะเปลี่ยน"],
      ["๔", "ข้อมูลไม่ครบ ต้องเริ่มใหม่หรือไม่", "ไม่ต้อง ระบบบันทึกร่างไว้ ๙๐ วัน และแจ้งรายการที่ต้องแก้ไข"],
    ], " pu-faq")}</div>
  </div>
  ${foot("คำถามที่พบบ่อย", 5)}
</section>

<section class="slide">
  ${head("กำหนดการเปิดใช้", "เริ่มบริการเป็นระยะ")}
  <div class="content">
    <h2 data-animate>ทยอยเปิดใช้ ครบทุกจังหวัดภายในปี ๒๕๖๙</h2>
    <p class="pu-sub" data-animate>เริ่ม ๑ กุมภาพันธ์ พร้อมระบบแจ้งเตือนและศูนย์ช่วยเหลือทุกวัน</p>
    <div class="pu-body">${cols([
      ["ก.พ. ๒๕๖๙", "นำร่อง ๕ จังหวัด", "กรุงเทพมหานคร เชียงใหม่ ขอนแก่น ชลบุรี และสงขลา"],
      ["เม.ย. ๒๕๖๙", "เปิดบริการทุกภาค", "เพิ่มจังหวัดนำร่องอีก ๒๐ จังหวัด"],
      ["มิ.ย. ๒๕๖๙", "เปิดครบทุกจังหวัด", "ใช้งานร่วมกับศูนย์บริการประชาชนทั่วประเทศ"],
      ["ธ.ค. ๒๕๖๙", "ประเมินผลรอบแรก", "รับฟังความคิดเห็นและปรับขั้นตอนให้เร็วขึ้น"],
    ], " pu-time pu-route")}</div>
  </div>
  ${foot("กำหนดการเปิดให้บริการ", 6)}
</section>

<section class="slide night">
  ${head("ผลลัพธ์ที่ประชาชนได้รับ", "เร็วขึ้น ชัดเจนขึ้น")}
  <div class="content">
    <h2 data-animate>จาก ๗ วัน เหลือเพียง ๑ วัน</h2>
    <p class="pu-sub" data-animate>ระบบตรวจข้อมูลอัตโนมัติ และแจ้งผลทางโทรศัพท์</p>
    <div class="pu-body"><div class="pu-stats" style="--n:2">
      <div class="pu-stat" data-animate><div class="big-number">๗</div><span class="pu-unit">วัน</span><h3>ขั้นตอนเดิม</h3><p>ยื่นที่สำนักงานและรอตรวจเอกสารตามลำดับ</p></div>
      <div class="pu-stat" data-animate><div class="big-number">๑</div><span class="pu-unit">วัน</span><h3>บริการใหม่</h3><p>ตรวจข้อมูลอัตโนมัติ แจ้งผลทางโทรศัพท์</p></div>
    </div></div>
    <div class="pu-take" data-animate>ระยะเวลาเป็นตัวอย่าง อาจแตกต่างตามประเภทคำขอ</div>
  </div>
  ${foot("ผลลัพธ์ด้านระยะเวลาให้บริการ", 7)}
</section>

<section class="slide">
  ${head("ช่องทางติดต่อ", "เลือกช่องทางที่สะดวก")}
  <div class="content">
    <h2 data-animate>๔ ช่องทาง พร้อมดูแลคุณ</h2>
    <p class="pu-sub" data-animate>สอบถาม ยื่นคำขอ และติดตามสถานะได้จากช่องทางเดียวกัน</p>
    <div class="pu-body" data-animate><div class="table-scroll" style="width:100%"><table class="pu-table">
      <thead><tr><th>ช่องทาง</th><th>บริการ</th><th>ช่วงเวลา</th></tr></thead>
      <tbody>
        <tr><td>สายด่วน ๑๑๑๑</td><td>ให้คำแนะนำและตรวจสถานะคำขอ</td><td>ทุกวัน ๐๘.๐๐–๒๐.๐๐ น.</td></tr>
        <tr><td>เว็บไซต์</td><td>ยื่นคำขอและดาวน์โหลดใบอนุญาต</td><td>ตลอด ๒๔ ชั่วโมง</td></tr>
        <tr><td>แอปพลิเคชัน</td><td>ติดตามสถานะและรับการแจ้งเตือน</td><td>ตลอด ๒๔ ชั่วโมง</td></tr>
        <tr><td>จุดบริการ</td><td>ช่วยกรอกข้อมูลและสแกนเอกสาร</td><td>จันทร์–ศุกร์ ๐๘.๓๐–๑๖.๓๐ น.</td></tr>
      </tbody>
    </table></div></div>
    <div class="pu-take" data-animate>ไม่แน่ใจว่าเริ่มตรงไหน เจ้าหน้าที่ช่วยตรวจคุณสมบัติก่อนยื่นได้</div>
  </div>
  ${foot("ช่องทางให้บริการ · ตัวอย่างสำหรับจัดทำสไลด์", 8)}
</section>

<section class="slide night">
  ${head("เริ่มต้นใช้งาน", "ติดต่อและสแกน QR")}
  <div class="content">
    <h2 data-animate>เรื่องใบอนุญาต ให้เราช่วยคุณ</h2>
    <p class="pu-sub" data-animate>เปิดกล้องแล้วสแกนเพื่อเริ่มยื่นคำขอ หรือให้เจ้าหน้าที่ที่จุดบริการช่วยแนะนำ</p>
    <div class="pu-body"><div class="pu-contact">
      ${fields([
        ["เว็บไซต์", "example.org (ลิงก์ตัวอย่าง)"],
        ["สายด่วน", "๑๑๑๑ กด ๒"],
        ["อีเมล", "licence@example.org"],
      ])}
      <div data-animate><!-- SAMPLE_QR --></div>
    </div></div>
  </div>
  ${foot("สำนักบริการประชาชนตัวอย่าง พร้อมให้บริการทุกวันทำการ", 9)}
</section>
`,
};
