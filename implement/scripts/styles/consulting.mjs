// Consulting Proposal: a quiet Swiss proposal system. Every slide uses the same frame
// (kicker row → headline + one-line context → one content band → takeaway rule → source footer),
// thin rules instead of cards, large readable type, and light/dark slides as the only rhythm.
// Client, presenter and figures are fictional samples.
const S = '[data-style="consulting"]';
const client = "สยามโลจิสติกส์ตัวอย่าง";
const presenter = "Northbridge Advisory";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">SL</div><div class="brand-text"><strong>${client}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length) => `<div class="cx-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="cx-col" data-animate><div class="cx-no">${String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "consulting",
  name: "Consulting Proposal",
  category: "corporate",
  register: "corporate",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Noto+Sans+Thai:wght@400;500;700&display=swap",
  icons: [["circle", "regular"]],
  routing: {
    useWhen: "A consulting, IT or professional-services firm proposes scope, roadmap, governance and commercial terms to a client, or answers a TOR",
    fonts: "DM Sans EN · Noto Sans Thai TH",
    grammar: "warm paper and deep pine slides, 6px orange top rule, orange-dash kickers, one fixed frame per slide, numbered columns on hairlines, zebra tables with a dark head row, takeaway line with an orange left rule, TOR/source footer",
    avoid: "cards, shadows, gradients, icon grids, decorative motion, more than one idea per slide, changing the frame between slides",
  },
  credits: "ภาพ: Startup Stock Photos / StockSnap (CC0 1.0); Verne Ho / StockSnap (CC0 1.0)",
  css: String.raw`
html${S}{--a1:#0a7356;--a2:#e3621a;--a3:#0b3e37;--bg0:#f6f7f3;--bg1:#ffffff;--ink:#113c37;--muted:#3d5a56;--grad:linear-gradient(90deg,var(--a2),var(--a2));--line:color-mix(in srgb,var(--a1) 24%,var(--bg0));--glass:var(--bg1);--soft:color-mix(in srgb,var(--a1) 9%,var(--bg0));--on-a1:#ffffff;--slide-bg:var(--bg0);--th-ink:#ffffff;
  --cx-green:var(--a1);--cx-orange:var(--a2);--cx-zebra:color-mix(in srgb,var(--a1) 6%,var(--bg0));--cx-rule:color-mix(in srgb,var(--a1) 28%,var(--bg0));
  --sans:"DM Sans","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans)}
${S} .bg{background:var(--bg0)}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--cx-orange);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#ffffff;--muted:color-mix(in srgb,#ffffff 80%,var(--a3));--line:color-mix(in srgb,#ffffff 28%,var(--a3));--cx-green:color-mix(in srgb,var(--a1) 45%,#ffffff);--cx-orange:color-mix(in srgb,var(--a2) 82%,#ffffff);--cx-zebra:transparent;--slide-bg:var(--a3)}

/* frame: kicker row, headline, context line, one band, takeaway, source footer */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--cx-green);font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--cx-orange);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:4px;background:var(--cx-green);color:var(--slide-bg);font-size:11px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:700;color:var(--ink)}
html${S}${S} .slide .brand-text span{font-size:13px;color:var(--muted)}
html${S}${S} .slide .header .kicker{font-size:13px}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:40px;line-height:1.24;letter-spacing:-.01em;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.35;margin:0;font-weight:700;color:var(--ink)}
${S} .cx-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .cx-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .cx-body>*{flex:1}
${S} .cx-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--cx-orange);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--cx-green)}

/* numbered columns on hairlines */
${S} .cx-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .cx-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .cx-col:first-child{padding-left:0;border-left:0}
${S} .cx-col:last-child{padding-right:0}
${S} .cx-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .cx-no{display:flex;align-items:center;gap:16px;margin-bottom:22px;font-size:36px;font-weight:700;line-height:1.15;color:var(--cx-green)}
${S} .cx-no::after{content:"";flex:1;height:3px;background:var(--line)}
${S} .cx-col:last-child .cx-no::after{background:var(--cx-orange)}
${S} .cx-time .cx-no{display:block;margin-bottom:14px;font-size:60px;line-height:1.05;color:var(--cx-orange)}
${S} .cx-time .cx-no::after{display:none}
${S} .cx-time .cx-no small{display:block;margin-bottom:4px;font-size:13px;font-weight:700;letter-spacing:.08em;color:var(--muted)}

/* big numbers */
${S} .cx-stats{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:64px;width:100%}
${S} .cx-stat{border-top:4px solid var(--cx-green);padding-top:18px}
${S} .cx-stat:last-child{border-color:var(--cx-orange)}
${S} .cx-stat .big-number{display:inline;font-size:64px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:var(--cx-green)}
${S} .cx-stat .cx-unit{font-size:30px;font-weight:700;color:var(--cx-green);margin-left:8px}
${S} .cx-stat h3{margin-top:10px}
${S} .cx-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: code · title · description */
${S} .cx-rows{display:flex;flex-direction:column;width:100%}
${S} .cx-row{flex:1;display:grid;grid-template-columns:var(--cols,15% 30% 1fr);align-items:center;gap:0 20px;padding:13px 0;border-top:1px solid var(--line)}
${S} .cx-row:last-child{border-bottom:1px solid var(--line)}
${S} .cx-row p{margin:0;font-size:18px;line-height:1.5}
${S} .cx-code{font-size:24px;font-weight:700;color:var(--cx-orange);line-height:1.2}
${S} .cx-code .big-number{display:inline;font-size:30px;font-weight:700;color:var(--cx-green);letter-spacing:0}
${S} .cx-row.cx-pay{--cols:14% 18% 1fr}
${S} .cx-pay .cx-code{color:var(--cx-green)}
${S} .cx-contact{display:inline-flex;align-items:center;gap:8px}
${S} .cx-contact .ph-icon{width:16px;height:16px}

/* table with a dark head row */
${S} .table-scroll{height:100%}
${S} .cx-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .cx-table th{background:var(--a3);color:#ffffff;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .cx-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--cx-rule);color:var(--ink);}
${S} .cx-table td:first-child{width:24%;font-weight:700;color:var(--cx-green)}
${S} .cx-table tbody tr:nth-child(odd){background:var(--cx-zebra)}

/* photo panel at the right edge with the two-colour edge bar */
${S} .cx-figure{position:absolute;top:0;right:0;bottom:0;width:34%;margin:0;z-index:0;background:var(--a3)}
${S} .cx-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .cx-figure::before,${S} .cx-figure::after{content:"";position:absolute;left:0;width:12px;z-index:1}
${S} .cx-figure::before{top:0;height:72%;background:var(--a1)}
${S} .cx-figure::after{bottom:0;height:28%;background:var(--a2)}
${S} .cx-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:color-mix(in srgb,var(--a3) 88%,transparent)}
${S} .cx-figure .credit a{color:#ffffff}
${S} .slide.cx-photo{padding-right:calc(34% + 52px)}
${S} .cx-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .cx-item{border-top:1px solid var(--line);padding:14px 0}
${S} .cx-item h3{color:var(--cx-green);font-size:20px}
${S} .cx-item p{font-size:18px;line-height:1.5;margin:4px 0 0}

/* cover */
${S} .slide.cx-cover{padding:40px calc(42% + 60px) 26px 70px;background:var(--bg1)}
${S} .slide.cx-cover::before{display:none}
${S} .cx-cover .cx-figure{width:42%}
${S} .cx-cover .header .mark{width:auto;min-width:60px;height:60px;padding:0 12px;font-size:20px;border-radius:6px}
${S} .cx-cover .header{justify-content:flex-start}
${S} .cx-cover .content{padding-top:44px}
${S} .cx-cover h1{font-size:54px;line-height:1.24;letter-spacing:-.01em;margin:20px 0 22px;font-weight:700;color:var(--ink);max-width:620px}
${S} .cx-cover .cx-sub{font-size:22px;line-height:1.45}
${S} .cx-who{margin-top:auto;padding-top:18px;border-top:2px solid var(--line);font-size:19px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .cx-company{margin:6px 0 10px;font-size:15px;color:var(--muted)}
${S} .cx-close .cx-take{font-size:23px}

/* motion: a short, quiet rise; it rests at the final state */
${S} .slide.active [data-animate]{animation-name:cxRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:cxWord;animation-duration:.55s}
@keyframes cxRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes cxWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.cx-photo,${S} .slide.cx-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .cx-sub{font-size:17px}
  ${S} .cx-cover h1{font-size:34px;max-width:none}
  ${S} .cx-figure,${S} .cx-cover .cx-figure{position:relative;width:auto;height:230px;margin:-28px -22px 18px}
  ${S} .cx-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .cx-table{height:auto}
  ${S} .cx-row{flex:none}
  ${S} .cx-cols,${S} .cx-stats{grid-template-columns:1fr;gap:0}
  ${S} .cx-col,${S} .cx-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .cx-no{margin-bottom:10px;font-size:28px}
  ${S} .cx-time .cx-no{font-size:44px}
  ${S} .cx-stat{margin-bottom:24px}
  ${S} .cx-stat .big-number{font-size:48px}
  ${S} .cx-row,${S} .cx-row.cx-pay{grid-template-columns:1fr;gap:4px}
  ${S} .cx-take{margin:22px 0 14px}
  ${S} .cx-close .cx-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;letter-spacing:.1em;white-space:normal;color:var(--cx-green)!important}
  html${S}${S} .cx-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S} .cx-who{margin-top:28px}
  ${S} .cx-cover .content>.kicker{white-space:nowrap}
  ${S} .table-scroll .cx-table{min-width:600px}
}
`,
  slides: String.raw`
<section class="slide active cx-cover">
  <figure class="cx-figure"><img src="https://cdn.stocksnap.io/img-thumbs/960w/JBW2PXDOL6.jpg" alt="ทีมงานกำลังประชุมวางแผนร่วมกันในสำนักงาน" style="object-position:58% center"><figcaption class="credit">ภาพ: Startup Stock Photos / StockSnap (CC0 1.0)</figcaption></figure>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">SL</div><div class="brand-text"><strong>${client}</strong><span>ข้อเสนองานที่ปรึกษา</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Consulting proposal</div>
    <h1 data-words>ยกระดับงาน<span class="nobr">คลังสินค้า</span><br>ด้วยข้อมูลจริง</h1>
    <p class="cx-sub" data-animate>Operations Excellence Program<br><em>ระยะ 12 เดือน · 3 คลังนำร่อง</em></p>
    <div class="cx-who" data-animate>ข้อเสนองานที่ปรึกษาสำหรับ <span class="nobr">บริษัท ${client} จำกัด</span></div>
    <p class="cx-company" data-animate>${presenter} (ตัวอย่าง) · ธันวาคม 2569</p>
  </div>
  ${foot("ข้อเสนอเลขที่ NB-2569-014", 1)}
</section>

<section class="slide cx-photo">
  <figure class="cx-figure"><img src="https://cdn.stocksnap.io/img-thumbs/960w/7HRFNYC7GU.jpg" alt="อาคารสำนักงานของบริษัทตัวอย่าง" loading="lazy" style="object-position:center 44%"><figcaption class="credit">ภาพ: Verne Ho / StockSnap (CC0 1.0)</figcaption></figure>
  ${head("Client context", "บริบทของลูกค้า")}
  <div class="content">
    <h2 data-animate>คลังสินค้าต้องส่งของ<br>ให้ตรงเวลาทุกวัน</h2>
    <p class="cx-sub" data-animate>${client} ดูแลคลัง 3 แห่ง รองรับคำสั่งซื้อจากร้านค้าปลีกกว่า 1,200 สาขา</p>
    <div class="cx-body"><div class="cx-list">
      <div class="cx-item" data-animate><h3>ทีมปฏิบัติการคลัง</h3><p>ต้องรู้ว่าคำสั่งซื้อใดเสี่ยงล่าช้าก่อนรถออกจากคลัง</p></div>
      <div class="cx-item" data-animate><h3>ทีมวางแผน</h3><p>ต้องใช้ตัวเลขสต็อกชุดเดียวกับหน้างานในการสั่งซื้อ</p></div>
      <div class="cx-item" data-animate><h3>เป้าหมายร่วม</h3><p>ส่งของครบและตรงเวลา โดยไม่เพิ่มพนักงานในช่วงเทศกาล</p></div>
    </div></div>
    <div class="cx-take" data-animate>ลดความล่าช้าโดยแก้ที่ข้อมูลก่อน แล้วจึงเปลี่ยนเครื่องมือ</div>
  </div>
  ${foot("TOR 1.1–1.3", 2)}
</section>

<section class="slide">
  ${head("Existing baseline", "ระบบและมาตรฐานเดิม")}
  <div class="content">
    <h2 data-animate>ต่อยอดจากระบบและมาตรฐานเดิม</h2>
    <p class="cx-sub" data-animate>ใช้สิ่งที่มีอยู่เป็นจุดตั้งต้น แล้วตรวจขอบเขตที่ใช้จริงร่วมกับทีมของลูกค้า</p>
    <div class="cx-body" data-animate><div class="table-scroll" style="width:100%"><table class="cx-table">
      <thead><tr><th>จุดตั้งต้น</th><th>สิ่งที่ตรวจร่วมกัน</th><th>สิ่งที่นำมาใช้ต่อ</th></tr></thead>
      <tbody>
        <tr><td>ระบบ WMS เดิม</td><td>ข้อมูลตำแหน่งจัดเก็บและประวัติการหยิบสินค้า</td><td>ฐานข้อมูลสำหรับวัดเวลาหยิบต่อคำสั่งซื้อ</td></tr>
        <tr><td>ISO 9001:2015</td><td>ขั้นตอนรับสินค้าและการจัดการของเสีย</td><td>จุดควบคุมคุณภาพที่ใช้ต่อได้ทันที</td></tr>
        <tr><td>รายงานรายวัน</td><td>นิยามตัวเลข ส่งตรงเวลา ของแต่ละคลัง</td><td>นิยามเดียวสำหรับทั้งสามคลัง</td></tr>
        <tr><td>สัญญาขนส่ง</td><td>รอบรถและเงื่อนไขค่าปรับ</td><td>เวลาตัดรอบที่ใช้วางแผนการหยิบ</td></tr>
      </tbody>
    </table></div></div>
    <div class="cx-take" data-animate>ขอบเขตตาม TOR คืองานคลังและข้อมูล <span class="nobr">ไม่รวม</span>การเปลี่ยนระบบ ERP</div>
  </div>
  ${foot("TOR 2.1, 4.1.1", 3)}
</section>

<section class="slide night">
  ${head("Delivery roadmap", "แผนดำเนินงาน")}
  <div class="content">
    <h2 data-animate>แผนงาน 12 เดือน แบ่งส่งมอบ 4 ระยะ</h2>
    <p class="cx-sub" data-animate>นับจากวันลงนามในสัญญา ทุกระยะมีรายงานและการประชุมทบทวนร่วมกัน</p>
    <div class="cx-body"><div class="cx-cols cx-time" style="--n:4">
      <div class="cx-col" data-animate><div class="cx-no"><small>ภายในวันที่</small>90</div><h3>วินิจฉัย</h3><p>เก็บข้อมูลจริง จัดลำดับปัญหา ส่งแผนปรับปรุง</p></div>
      <div class="cx-col" data-animate><div class="cx-no"><small>ภายในวันที่</small>180</div><h3>นำร่อง</h3><p>ทดลองในคลังแรก วัดผลเทียบกับค่าตั้งต้น</p></div>
      <div class="cx-col" data-animate><div class="cx-no"><small>ภายในวันที่</small>270</div><h3>ขยายผล</h3><p>ใช้วิธีที่ได้ผลกับอีกสองคลังพร้อมคู่มือ</p></div>
      <div class="cx-col" data-animate><div class="cx-no"><small>ภายในวันที่</small>360</div><h3>ส่งมอบ</h3><p>ถ่ายทอดงานให้ทีมลูกค้าและสรุปผลทั้งโครงการ</p></div>
    </div></div>
    <div class="cx-take" data-animate>นัดผู้บริหารทบทวนทุกสิ้นระยะ เพื่อยืนยันผลก่อนเริ่มระยะถัดไป</div>
  </div>
  ${foot("TOR 4.2, 5.1–5.4", 4)}
</section>

<section class="slide">
  ${head("Diagnostic", "การวินิจฉัย")}
  <div class="content">
    <h2 data-animate>ภายใน <span class="nobr">90 วันแรก</span> ต้องรู้ว่าจะ<span class="nobr">แก้อะไร</span>ก่อน</h2>
    <p class="cx-sub" data-animate>เทียบขั้นตอนที่เขียนไว้กับงานจริงในคลัง แล้วจัดลำดับตามผลต่อการส่งของ</p>
    <div class="cx-body">${cols([
      ["ตกลงขอบเขต", "ยืนยันคลัง สินค้า และตัวชี้วัดที่ใช้ร่วมกันตั้งแต่สัปดาห์แรก"],
      ["ตามรอยงานจริง", "ตามคำสั่งซื้อตัวอย่างจากรับเข้าจนถึงขึ้นรถ จับเวลาทุกจุด"],
      ["จัดทำแผนแก้ไข", "แยกเรื่องที่ต้องแก้ พร้อมเจ้าของงาน กำหนดเสร็จ และวิธีวัดผล"],
    ])}</div>
    <div class="cx-take" data-animate>ส่งมอบรายงานช่องว่าง ข้อเสนอแนะ และแผนปรับปรุงภายในวันที่ 90</div>
  </div>
  ${foot("TOR 4.1.1–4.1.4", 5)}
</section>

<section class="slide">
  ${head("Expected outcome", "ผลลัพธ์ที่วัดได้")}
  <div class="content">
    <h2 data-animate>เป้าหมายที่วัดได้เมื่อจบโครงการ</h2>
    <p class="cx-sub" data-animate>วัดจากข้อมูลระบบ WMS เทียบกับค่าตั้งต้นที่ตกลงกันในระยะวินิจฉัย</p>
    <div class="cx-body"><div class="cx-stats" style="--n:3">
      <div class="cx-stat" data-animate><div class="big-number" data-count="98">98</div><span class="cx-unit">%</span><h3>ส่งตรงเวลา</h3><p>คำสั่งซื้อที่ส่งถึงสาขาภายในรอบที่กำหนด</p></div>
      <div class="cx-stat" data-animate><div class="big-number" data-count="25">25</div><span class="cx-unit">%</span><h3>เวลาหยิบลดลง</h3><p>เวลาเฉลี่ยต่อคำสั่งซื้อในคลังนำร่อง</p></div>
      <div class="cx-stat" data-animate><div class="big-number" data-count="12">12</div><span class="cx-unit">คน</span><h3>ผู้ดูแลต่อ</h3><p>พนักงานลูกค้าที่ผ่านการอบรมและดูแลระบบต่อได้</p></div>
    </div></div>
    <div class="cx-take" data-animate>ตัวเลขเป็นเป้าหมายตัวอย่าง ยืนยันค่าจริงหลังได้ค่าตั้งต้นในวันที่ 90</div>
  </div>
  ${foot("TOR 6.1–6.3", 6)}
</section>

<section class="slide night">
  ${head("Order walkthrough", "ตัวอย่างการทำงาน")}
  <div class="content">
    <h2 data-animate>หนึ่งคำสั่งซื้อ ผ่าน<span class="nobr">สี่จุดตรวจ</span></h2>
    <p class="cx-sub" data-animate>กรณีสมมติ: สาขาสั่งสินค้าด่วนก่อนเทศกาล และต้องได้ของภายในวันถัดไป</p>
    <div class="cx-body"><div class="cx-rows">
      <div class="cx-row" data-animate><div class="cx-code">ORD-1042</div><h3>รับคำสั่งซื้อ</h3><p>ระบบแจ้งความเสี่ยงล่าช้าเมื่อสต็อกในตำแหน่งหยิบไม่พอ</p></div>
      <div class="cx-row" data-animate><div class="cx-code">PCK-118</div><h3>หยิบและแพ็ก</h3><p>หัวหน้ากะเห็นคิวงานตามรอบรถ ไม่ใช่ตามลำดับเข้า</p></div>
      <div class="cx-row" data-animate><div class="cx-code">QC-07</div><h3>ตรวจก่อนขึ้นรถ</h3><p>สแกนยืนยันจำนวนและบันทึกเหตุผลเมื่อของไม่ครบ</p></div>
      <div class="cx-row" data-animate><div class="cx-code">DLV-31</div><h3>ส่งถึงสาขา</h3><p>สาขายืนยันรับของ ข้อมูลกลับเข้ารายงานรายวันทันที</p></div>
    </div></div>
    <div class="cx-take" data-animate>ทุกจุดอ้างอิงรหัสเดียวกัน จึงตามหาสาเหตุความล่าช้าได้ในไม่กี่นาที</div>
  </div>
  ${foot("TOR 4.1.5–4.1.8", 7)}
</section>

<section class="slide">
  ${head("Project governance", "การกำกับโครงการ")}
  <div class="content">
    <h2 data-animate>ใครรับผิดชอบการตัดสินใจในแต่ละช่วง</h2>
    <p class="cx-sub" data-animate>${presenter} ให้คำปรึกษาและนำการปรับปรุง ส่วนการอนุมัติเป็นของลูกค้า</p>
    <div class="cx-body" data-animate><div class="table-scroll" style="width:100%"><table class="cx-table">
      <thead><tr><th>ผู้รับผิดชอบ</th><th>บทบาท</th><th>สิ่งที่ส่งต่อ</th></tr></thead>
      <tbody>
        <tr><td>คณะกรรมการโครงการ</td><td>อนุมัติขอบเขต ลำดับงาน และงบประมาณ</td><td>มติและผู้รับผิดชอบ</td></tr>
        <tr><td>ผู้จัดการคลัง</td><td>ทดลองใช้จริง ยืนยันผลในแต่ละคลัง</td><td>บันทึกผลทดลองและข้อจำกัด</td></tr>
        <tr><td>ทีมที่ปรึกษา</td><td>วินิจฉัย ออกแบบวิธีทำงาน และฝึกทีม</td><td>แผนปรับปรุงและรายงานความก้าวหน้า</td></tr>
        <tr><td>ฝ่ายไอที</td><td>ตั้งค่าระบบและดูแลสิทธิ์การเข้าถึงข้อมูล</td><td>รายงานข้อมูลและสิทธิ์ผู้ใช้</td></tr>
      </tbody>
    </table></div></div>
    <div class="cx-take" data-animate>ประชุมทบทวนทุกเดือน เรื่องที่ค้างต้องมีเจ้าของงานและวันที่ตามผล</div>
  </div>
  ${foot("TOR 3.1, 4.1.9", 8)}
</section>

<section class="slide">
  ${head("Commercial terms", "เงื่อนไขการชำระเงิน")}
  <div class="content">
    <h2 data-animate>การจ่ายค่าจ้าง 4 งวดตามผลงานที่ส่งมอบ</h2>
    <p class="cx-sub" data-animate>ราคาเป็นเงินบาทรวมภาษีมูลค่าเพิ่ม ชำระเมื่อคณะกรรมการตรวจรับงานแต่ละงวด</p>
    <div class="cx-body"><div class="cx-rows">
      <div class="cx-row cx-pay" data-animate><div class="cx-code"><span class="big-number" data-count="20">20</span>%</div><h3>งวดที่ 1</h3><p>เมื่อตรวจรับรายงานวินิจฉัยและแผนปรับปรุง (วันที่ 90)</p></div>
      <div class="cx-row cx-pay" data-animate><div class="cx-code"><span class="big-number" data-count="30">30</span>%</div><h3>งวดที่ 2</h3><p>เมื่อตรวจรับผลการนำร่องในคลังแรก (วันที่ 180)</p></div>
      <div class="cx-row cx-pay" data-animate><div class="cx-code"><span class="big-number" data-count="30">30</span>%</div><h3>งวดที่ 3</h3><p>เมื่อตรวจรับการขยายผลสองคลังพร้อมคู่มือ (วันที่ 270)</p></div>
      <div class="cx-row cx-pay" data-animate><div class="cx-code"><span class="big-number" data-count="20">20</span>%</div><h3>งวดที่ 4</h3><p>เมื่อตรวจรับรายงานสรุปและการถ่ายทอดงาน (วันที่ 360)</p></div>
    </div></div>
    <div class="cx-take" data-animate>มูลค่ารวมแยกไว้ในข้อเสนอด้านราคา ตามเงื่อนไขของ TOR</div>
  </div>
  ${foot("TOR 7.1–7.4", 9)}
</section>

<section class="slide night cx-close">
  ${head("Next steps", "ขั้นตอนถัดไป")}
  <div class="content">
    <h2 data-animate>สามเรื่องที่ขอตกลงร่วมกันเมื่อเริ่มโครงการ</h2>
    <p class="cx-sub" data-animate>ยืนยันได้ในการประชุมเริ่มโครงการ ภายใน 14 วันหลังลงนาม</p>
    <div class="cx-body">${cols([
      ["ขอบเขตคลัง", "ยืนยันคลังนำร่องแห่งแรกและกลุ่มสินค้าที่ใช้วัดผล"],
      ["ทีมร่วมงาน", "ระบุผู้จัดการคลังและผู้ประสานงานฝ่ายไอทีของแต่ละคลัง"],
      ["ข้อมูลตั้งต้น", "เปิดสิทธิ์อ่านข้อมูล WMS ย้อนหลัง 6 เดือนให้ทีมที่ปรึกษา"],
    ])}</div>
    <div class="cx-take" data-animate>เริ่มจากข้อมูลจริง แล้ววัดผลทุกระยะร่วมกัน</div>
  </div>
  ${foot(`<span class="cx-contact"><span class="ph-icon" data-phosphor-icon="envelope-simple" data-phosphor-weight="bold" aria-hidden="true"></span>${presenter} (ตัวอย่าง) · proposal@example.org</span>`, 10)}
</section>`,
};
