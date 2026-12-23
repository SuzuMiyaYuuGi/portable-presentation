// Project Blueprint: an engineering funding proposal on the frame system. Every slide keeps one frame
// (mono kicker row → headline + context line → one content band → takeaway → title-block footer).
// Drafting-paper light slides alternate with deep drafting-blue slides; the signature detail is the
// dimension line (a hairline with end ticks) above numbered columns. Original CSS/SVG only; no photos.
const S = '[data-style="blueprint"]';
const org = "MERIDIAN / WATER SYSTEMS";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">MW</div><div class="brand-text"><strong>${org}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>BP-2607 · REV C · SHEET ${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length) => `<div class="bp-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="bp-col" data-animate><div class="bp-no">${String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "blueprint",
  name: "Project Blueprint",
  category: "project",
  register: "project",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600&family=Bai+Jamjuree:wght@400;600&family=JetBrains+Mono:wght@400;600&display=swap",
  icons: [["stamp", "regular"]],
  routing: {
    useWhen: "A funding request, infrastructure pitch, or engineering project needs the rigour of a drawing sheet",
    fonts: "Space Grotesk EN · Bai Jamjuree TH · JetBrains Mono labels",
    grammar: "one fixed frame per slide on pale drafting paper alternating with deep drafting-blue slides, mono kickers with an orange dash, dimension lines with end ticks above numbered columns, big-number rows, zebra tables with a navy head row, budget rows with thin share bars, takeaway with an orange left rule, title-block footer with sheet number",
    avoid: "cards, shadows, gradients, background grids behind copy, decorative motion, fake engineering certification, more than one accent, changing the frame between slides",
  },
  credits: "No external photographs. All diagrams and schematics are original CSS/SVG made for this template.",
  css: String.raw`
html${S}{--a1:#0f4c8a;--a2:#e86a12;--a3:#0a2540;--grad:linear-gradient(90deg,#e86a12,#e86a12);--bg0:#eef3f8;--bg1:#ffffff;--ink:#0a2540;--muted:#3b5370;--line:#b9c9db;--glass:#ffffff;--soft:#e2eaf3;--on-a1:#ffffff;--slide-bg:#eef3f8;--th-ink:#ffffff;--media-r:2px;--person-r:2px;
  --bp-blue:#0f4c8a;--bp-orange:#e86a12;--bp-zebra:#e2eaf3;
  --sans:"Space Grotesk","Bai Jamjuree","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans);--mono:"JetBrains Mono","Bai Jamjuree",monospace}
${S} .bg{background:#eef3f8}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--bp-orange);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4f9ff;--muted:#bcd0e4;--line:#3a5d82;--bp-blue:#9cc8f2;--bp-orange:#ff8a33;--bp-zebra:transparent;--slide-bg:#062240}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--bp-blue);font:600 13px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--bp-orange);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;height:30px;border-radius:2px;background:var(--bp-blue);color:var(--slide-bg);font:600 12px/1 var(--mono);box-shadow:none}
${S} .brand-text strong{font:600 13px/1.3 var(--mono);letter-spacing:.06em;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:40px;line-height:1.24;letter-spacing:-.01em;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.35;margin:0;font-weight:600;color:var(--ink)}
${S} .bp-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .bp-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .bp-body>*{flex:1}
${S} .bp-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--bp-orange);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font:600 13px/1.4 var(--mono);letter-spacing:.04em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--bp-blue)}

/* numbered columns under a dimension line (the signature: hairline with end ticks) */
${S} .bp-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .bp-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .bp-col:first-child{padding-left:0;border-left:0}
${S} .bp-col:last-child{padding-right:0}
${S} .bp-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .bp-no{display:flex;align-items:center;gap:14px;margin-bottom:22px;font:600 34px/1.15 var(--mono);color:var(--bp-blue)}
${S} .bp-no::after{content:"";flex:1;height:12px;border:solid var(--line);border-width:0 2px;background:linear-gradient(var(--line),var(--line)) center/100% 2px no-repeat}
${S} .bp-col:last-child .bp-no::after{border-color:var(--bp-orange);background-image:linear-gradient(var(--bp-orange),var(--bp-orange))}
${S} .bp-time .bp-no{display:block;margin-bottom:14px;font-size:44px;line-height:1.1}
${S} .bp-time .bp-no::after{display:block;margin-top:10px}
${S} .bp-time .bp-no small{display:block;margin-bottom:4px;font-size:13px;letter-spacing:.1em;color:var(--muted)}
${S} .bp-col ul{margin:12px 0 0;padding:0;list-style:none}
${S} .bp-col li{font-size:18px;line-height:1.5;color:var(--ink);padding:9px 0;border-top:1px solid var(--line)}
${S} .bp-col li:last-child{border-bottom:1px solid var(--line)}

/* big numbers */
${S} .bp-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%}
${S} .bp-stats{align-self:center}
${S} .bp-stat{border-top:4px solid var(--bp-blue);padding-top:18px}
${S} .bp-stat:last-child{border-color:var(--bp-orange)}
${S} .bp-stat .big-number{display:inline;font:600 76px/1.1 var(--mono);letter-spacing:-.03em;color:var(--bp-blue)}
${S} .bp-stat .bp-unit{font-size:26px;font-weight:600;color:var(--bp-blue);margin-left:8px}
${S} .bp-stat h3{margin-top:10px}
${S} .bp-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}
${S} .bp-label{display:block;font:600 13px/1.4 var(--mono);letter-spacing:.12em;color:var(--muted);margin-bottom:6px}

/* ruled rows: amount · title · description (+ share bar) */
${S} .bp-rows{display:flex;flex-direction:column;width:100%}
${S} .bp-row{flex:1;display:grid;grid-template-columns:var(--cols,17% 30% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .bp-row:last-child{border-bottom:1px solid var(--line)}
${S} .bp-row p{margin:0;font-size:18px;line-height:1.5}
${S} .bp-code{font:600 30px/1.2 var(--mono);color:var(--bp-orange)}
${S} .bp-code small{font-size:15px;margin-left:6px;color:var(--muted)}
${S} .bp-bar{display:block;height:6px;margin-top:8px;background:var(--line)}
${S} .bp-bar i{display:block;height:100%;width:var(--w);background:var(--bp-orange)}

/* table with a navy head row */
${S} .table-scroll{height:100%}
${S} .bp-table{width:100%;height:100%;border-collapse:collapse;font-size:17px;line-height:1.45}
${S} .bp-table th{background:#0a2540;color:#ffffff;font:600 14px/1.4 var(--mono);letter-spacing:.06em;text-align:left;padding:11px 16px}
${S} .bp-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .bp-table td:first-child{width:24%;font-weight:600;color:var(--bp-blue)}
${S} .bp-table td.bp-gate{font-family:var(--mono);font-size:15px;color:var(--ink)}
${S} .bp-table tbody tr:nth-child(odd){background:var(--bp-zebra)}

/* cover: a section drawing as the right edge panel */
${S} .slide.bp-cover{padding:40px calc(40% + 60px) 26px 70px}
${S} .bp-figure{position:absolute;top:0;right:0;bottom:0;width:40%;margin:0;background:#041a31;border-left:1px solid #3a5d82;color:#9cc8f2}
${S} .bp-figure svg{display:block;width:100%;height:100%}
${S} .bp-figure figcaption{position:absolute;left:24px;bottom:22px;font:600 12px/1.4 var(--mono);letter-spacing:.1em;color:#bcd0e4}
${S} .bp-cover .content{padding-top:40px}
${S} .bp-cover h1{font-size:52px;line-height:1.24;letter-spacing:-.01em;margin:20px 0 20px;font-weight:600;color:var(--ink)}
${S} .bp-cover .bp-sub{font-size:21px}
${S} .bp-facts{display:grid;grid-template-columns:repeat(3,1fr);margin-top:auto;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .bp-facts div{padding:12px 16px 12px 0;border-left:1px solid var(--line);padding-left:16px}
${S} .bp-facts div:first-child{border-left:0;padding-left:0}
${S} .bp-facts b{display:block;font:600 26px/1.2 var(--mono);color:var(--bp-orange)}
${S} .bp-facts span{font-size:16px;color:var(--muted)}
${S} .bp-cover .bp-facts{margin-bottom:18px}
${S} .bp-close .bp-take{font-size:22px}
${S} .bp-sign{display:inline-flex;align-items:center;gap:8px}
${S} .bp-sign .ph-icon{width:16px;height:16px}

/* motion: a short, quiet rise */
${S} .slide.active [data-animate]{animation-name:bpRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:bpWord;animation-duration:.55s}
@keyframes bpRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes bpWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.bp-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .bp-sub{font-size:17px}
  ${S} .bp-cover h1{font-size:34px}
  ${S} .bp-figure{position:relative;width:auto;height:200px;margin:0 -22px 18px;border-left:0}
  ${S} .bp-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .bp-table{height:auto}
  ${S} .bp-table{min-width:600px}
  ${S} .bp-figure{height:240px}
  ${S} .bp-figure figcaption{display:none}
  ${S} .bp-row{flex:none}
  ${S} .bp-cols,${S} .bp-stats{grid-template-columns:1fr;gap:0}
  ${S} .bp-col,${S} .bp-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .bp-no{margin-bottom:10px;font-size:26px}
  ${S} .bp-time .bp-no{font-size:34px}
  ${S} .bp-stat{margin-bottom:24px}
  ${S} .bp-stat .big-number{font-size:46px}
  ${S} .bp-row{grid-template-columns:1fr;gap:4px}
  ${S} .bp-facts{grid-template-columns:1fr}
  ${S} .bp-facts div{border-left:0;padding-left:0;border-top:1px solid var(--line)}
  ${S} .bp-take{margin:22px 0 14px}
  ${S} .bp-close .bp-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.08em;white-space:normal;color:var(--bp-blue)!important}
  html${S}${S} .bp-cover .content>.kicker{display:flex;width:auto;max-width:none;white-space:normal;justify-content:flex-start;text-align:left;font-size:12px;letter-spacing:.08em}
  html${S}${S} .footer{flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night bp-cover">
  <figure class="bp-figure" aria-hidden="true">
    <svg viewBox="0 0 480 720" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M0 520h480" stroke-width="2"/><path d="M0 470c60-10 120 10 180 0s120-10 180 0 90 8 120 2" stroke="#ff8a33" stroke-width="2"/>
      <path d="M0 520l60-30 70 6 50-26h300" opacity=".6"/>
      <path d="M300 520V250M286 250h28M292 290h16v40h-16z"/><circle cx="300" cy="236" r="10"/><path d="M300 226v-40M286 196l14-10 14 10"/>
      <path d="M380 470v-220M372 470h16M372 250h16" stroke="#ff8a33"/><path d="M60 600h240M60 592v16M300 592v16"/>
      <path d="M120 520v40M180 520v40M240 520v40" opacity=".5"/>
    </g><g fill="currentColor" font-family="JetBrains Mono,monospace" font-size="13" letter-spacing="1.5">
      <text x="392" y="366">+2.40 m</text><text x="140" y="628">STA. 01 — 12 / 240 m</text><text x="24" y="460">HWL</text><text x="318" y="246">GAUGE</text>
    </g></svg>
    <figcaption>SECTION A–A · COASTAL MONITORING · SCALE 1:200</figcaption>
  </figure>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">MW</div><div class="brand-text"><strong>${org}</strong><span>สำนักออกแบบโครงสร้างพื้นฐาน (ตัวอย่าง)</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Funding proposal · Phase 01</div>
    <h1 data-words>โครงข่ายน้ำชายฝั่ง<br>ที่อ่านความเสี่ยง<br>ก่อนน้ำขึ้น</h1>
    <p class="bp-sub" data-animate>ติดตั้งสถานีตรวจวัด 12 จุด เชื่อมข้อมูลกับศูนย์ปฏิบัติการ และแจ้งเตือนชุมชนล่วงหน้า 60 นาที</p>
    <div class="bp-facts" data-animate>
      <div><b>48.5</b><span>ล้านบาท</span></div>
      <div><b>24</b><span>สัปดาห์</span></div>
      <div><b>3</b><span>อำเภอนำร่อง</span></div>
    </div>
  </div>
  ${foot("ข้อเสนอเพื่อขออนุมัติ · ข้อมูลตัวอย่าง", 1)}
</section>

<section class="slide">
  ${head("Problem statement", "ที่มาและปัญหา")}
  <div class="content">
    <h2 data-animate>น้ำท่วมซ้ำ เพราะระบบยังแยกกันทำงาน</h2>
    <p class="bp-sub" data-animate>สถานีวัดน้ำ 4 ระบบใช้มาตรฐานต่างกัน ข้อมูลจึงถึงศูนย์ช้ากว่าเหตุการณ์จริง</p>
    <div class="bp-body"><div class="bp-stats" style="--n:3">
      <div class="bp-stat" data-animate><div class="big-number" data-count="45">45</div><span class="bp-unit">นาที</span><h3>ข้อมูลมาช้า</h3><p>สถานีส่งข้อมูลทุก 15 นาที แต่ศูนย์ประมวลผลอีก 30 นาทีถัดไป</p></div>
      <div class="bp-stat" data-animate><div class="big-number" data-count="4">4</div><span class="bp-unit">ระบบ</span><h3>มาตรฐานไม่ตรงกัน</h3><p>แต่ละหน่วยใช้หน่วยวัดและเกณฑ์เฝ้าระวังต่างกัน เทียบระดับน้ำทันทีไม่ได้</p></div>
      <div class="bp-stat" data-animate><div class="big-number" data-count="6">6</div><span class="bp-unit">พื้นที่</span><h3>คำสั่งไม่ถึงทีม</h3><p>ทีมหน้างานต้องโทรยืนยันซ้ำก่อนสั่งปิดเส้นทางในพื้นที่เสี่ยง</p></div>
    </div></div>
    <div class="bp-take" data-animate>ปัญหาไม่ได้อยู่ที่จำนวนสถานี แต่อยู่ที่ข้อมูลที่ไม่ไหลถึงคนตัดสินใจ</div>
  </div>
  ${foot("ค่าเฉลี่ยตัวอย่าง · ปีงบประมาณ 2569", 2)}
</section>

<section class="slide">
  ${head("Objectives", "วัตถุประสงค์")}
  <div class="content">
    <h2 data-animate>ลงทุนครั้งเดียวเพื่อตอบ 4 คำถามสำคัญ</h2>
    <p class="bp-sub" data-animate>ทุกข้อวัดผลได้ในรอบซ้อมภาคสนาม และตรวจสอบย้อนหลังได้ทุกสัปดาห์</p>
    <div class="bp-body">${cols([
      ["รู้ก่อนน้ำขึ้น 60 นาที", "เชื่อมข้อมูลสถานีกับแบบจำลองระดับน้ำ แล้วแจ้งเตือนเจาะจงพื้นที่"],
      ["เห็นจุดเสี่ยงในแผนที่เดียว", "ถนน โรงเรียน โรงพยาบาล และจุดอพยพอยู่บนหน้าจอปฏิบัติการร่วม"],
      ["สั่งการใน 90 วินาที", "มอบหมายงาน ปิดเส้นทาง และบันทึกการตอบสนองในรายการเดียว"],
      ["ตัดสินใจจากหลักฐาน", "รายงานผลรายจุด พร้อมตัวชี้วัดที่ตรวจย้อนหลังได้"],
    ])}</div>
    <div class="bp-take" data-animate>ทั้ง 4 ข้อเป็นเกณฑ์ตรวจรับเดียวกันในสไลด์ตัวชี้วัด</div>
  </div>
  ${foot("วาระที่ 1–4", 3)}
</section>

<section class="slide night">
  ${head("Scope · Phase 01", "ขอบเขตโครงการ")}
  <div class="content">
    <h2 data-animate>ขอบเขตที่ชัดเจนคือจุดเริ่มต้นของความเร็ว</h2>
    <p class="bp-sub" data-animate>สิ่งที่อยู่นอกขอบเขตต้องผ่านคณะกรรมการควบคุมการเปลี่ยนแปลงก่อนทุกครั้ง</p>
    <div class="bp-body"><div class="bp-cols" style="--n:2">
      <div class="bp-col" data-animate><div class="bp-no">IN</div><h3>ส่งมอบในระยะนี้</h3><ul>
        <li>สถานีตรวจวัด 12 จุด พร้อมไฟฟ้าสำรอง</li><li>ศูนย์ข้อมูลกลางและหน้าจอปฏิบัติการ 3 อำเภอ</li><li>ขั้นตอนแจ้งเตือน ปิดเส้นทาง และบันทึกผล</li></ul></div>
      <div class="bp-col" data-animate><div class="bp-no">OUT</div><h3>ไม่รวมในระยะนี้</h3><ul>
        <li>เขื่อนหรือโครงสร้างป้องกันถาวร</li><li>กล้อง AI ตรวจภาพทั่วทั้งจังหวัด</li><li>ระบบหน่วยงานอื่นที่ยังไม่มี API มาตรฐาน</li></ul></div>
    </div></div>
    <div class="bp-take" data-animate>งานนอกขอบเขตย้ายไประยะที่ 2 พร้อมประมาณการแยก</div>
  </div>
  ${foot("ทบทวนโดย PMO (ตัวอย่าง)", 4)}
</section>

<section class="slide">
  ${head("Method · 4 stages", "วิธีดำเนินการ")}
  <div class="content">
    <h2 data-animate>แผนที่ทดสอบได้ทุกสัปดาห์ตลอดโครงการ</h2>
    <p class="bp-sub" data-animate>สี่ระยะต่อกันโดยไม่ทับซ้อน แต่ละระยะจบด้วยหลักฐานที่ตรวจรับได้</p>
    <div class="bp-body"><div class="bp-cols bp-time" style="--n:4">
      <div class="bp-col" data-animate><div class="bp-no"><small>WEEK</small>01–06</div><h3>สำรวจ</h3><p>รวมชั้นข้อมูลจุดเสี่ยง เลือกตำแหน่งสถานีร่วมกับ 3 อำเภอ</p></div>
      <div class="bp-col" data-animate><div class="bp-no"><small>WEEK</small>07–14</div><h3>ติดตั้ง</h3><p>เซนเซอร์น้ำ ฝน และลม แบตเตอรี่สำรอง 72 ชั่วโมง สอบเทียบทุกจุด</p></div>
      <div class="bp-col" data-animate><div class="bp-no"><small>WEEK</small>15–20</div><h3>เชื่อมระบบ</h3><p>แปลงข้อมูลเป็นมาตรฐานเดียว ตั้งเกณฑ์เตือน และซ้อม 2 รอบ</p></div>
      <div class="bp-col" data-animate><div class="bp-no"><small>WEEK</small>21–24</div><h3>รับรองผล</h3><p>ตรวจรับรายจุด อบรมผู้ดูแล และส่งรายงานปิดระยะ</p></div>
    </div></div>
    <div class="bp-take" data-animate>ทุกสถานีใช้เช็กลิสต์ตรวจรับชุดเดียวกันทั้ง 12 จุด</div>
  </div>
  ${foot("วิธีดำเนินการ · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide">
  ${head("Schedule · Decision gates", "กำหนดการ")}
  <div class="content">
    <h2 data-animate>24 สัปดาห์ พร้อมจุดตัดสินใจ 4 จุด</h2>
    <p class="bp-sub" data-animate>ไม่เริ่มงานถัดไปจนกว่าจุดตัดสินใจก่อนหน้าจะมีหลักฐานครบ</p>
    <div class="bp-body" data-animate><div class="table-scroll" style="width:100%"><table class="bp-table">
      <thead><tr><th>WORK PACKAGE</th><th>ช่วงเวลา</th><th>จุดตัดสินใจ</th><th>หลักฐานที่ใช้ผ่าน</th></tr></thead>
      <tbody>
        <tr><td>สำรวจและแผนที่ฐาน</td><td class="bp-gate">W01–06</td><td class="bp-gate">GATE 01</td><td>อนุมัติแบบติดตั้งทั้ง 12 จุด</td></tr>
        <tr><td>ติดตั้งสถานี</td><td class="bp-gate">W07–14</td><td class="bp-gate">GATE 02</td><td>ผลสอบเทียบผ่านครบทุกจุด</td></tr>
        <tr><td>เชื่อมข้อมูลและหน้าจอ</td><td class="bp-gate">W15–20</td><td class="bp-gate">GATE 03</td><td>ซ้อมสั่งการไม่เกิน 90 วินาที</td></tr>
        <tr><td>ตรวจรับและส่งมอบ</td><td class="bp-gate">W21–24</td><td class="bp-gate">GATE 04</td><td>รายงานปิดระยะและคู่มือดูแล</td></tr>
      </tbody>
    </table></div></div>
    <div class="bp-take" data-animate>ทุกจุดตัดสินใจมีเจ้าของงานและวันที่ประชุมกำหนดไว้ล่วงหน้า</div>
  </div>
  ${foot("กำหนดการ · ข้อมูลตัวอย่าง", 6)}
</section>

<section class="slide night">
  ${head("Budget · THB million", "งบประมาณ")}
  <div class="content">
    <h2 data-animate>งบ 48.5 ล้านบาท ผูกกับผลลัพธ์ 4 หมวด</h2>
    <p class="bp-sub" data-animate>เบิกจ่ายตามหลักฐานส่งมอบและผลทดสอบจริงของแต่ละจุดตัดสินใจ</p>
    <div class="bp-body"><div class="bp-rows">
      <div class="bp-row" data-animate><div class="bp-code">27.2<small>56%</small></div><h3>สถานีและระบบสำรอง</h3><p>อุปกรณ์ 12 จุด เสา กล่องควบคุม และไฟฟ้าสำรอง<span class="bp-bar"><i style="--w:56%"></i></span></p></div>
      <div class="bp-row" data-animate><div class="bp-code">11.6<small>24%</small></div><h3>ศูนย์ข้อมูลและหน้าจอ</h3><p>การเชื่อม API หน้าจอปฏิบัติการ และระบบแจ้งเตือน<span class="bp-bar"><i style="--w:24%"></i></span></p></div>
      <div class="bp-row" data-animate><div class="bp-code">6.8<small>14%</small></div><h3>ทดสอบและถ่ายโอนความรู้</h3><p>ซ้อมภาคสนาม 4 รอบ อบรมผู้ดูแล และคู่มือ<span class="bp-bar"><i style="--w:14%"></i></span></p></div>
      <div class="bp-row" data-animate><div class="bp-code">2.9<small>6%</small></div><h3>สำรองความเสี่ยง</h3><p>ใช้ได้เมื่อคณะกรรมการกำกับอนุมัติเท่านั้น<span class="bp-bar"><i style="--w:6%"></i></span></p></div>
    </div></div>
    <div class="bp-take" data-animate>ตัวเลขสมมติเพื่อการนำเสนอ รวมภาษีมูลค่าเพิ่มแล้ว</div>
  </div>
  ${foot("งบประมาณ · ตัวเลขสมมติ", 7)}
</section>

<section class="slide">
  ${head("Risk register", "ความเสี่ยง")}
  <div class="content">
    <h2 data-animate>ความเสี่ยง 4 ด้าน มีทางออกก่อนเกิดเหตุ</h2>
    <p class="bp-sub" data-animate>ทุกความเสี่ยงมีเจ้าของคนเดียว และทบทวนทุกจุดตัดสินใจ</p>
    <div class="bp-body" data-animate><div class="table-scroll" style="width:100%"><table class="bp-table">
      <thead><tr><th>ความเสี่ยง</th><th>แนวทางจัดการ</th><th>OWNER</th></tr></thead>
      <tbody>
        <tr><td>อุปกรณ์ล่าช้า</td><td>สั่งล็อตแรกก่อนลงนามครบทุกจุด เผื่อเวลาส่งมอบ 12 สัปดาห์</td><td class="bp-gate">PROCUREMENT</td></tr>
        <tr><td>ข้อมูลไม่ต่อเนื่อง</td><td>เก็บข้อมูลในเครื่องเมื่อสัญญาณขาด แล้วส่งย้อนหลังอัตโนมัติ</td><td class="bp-gate">DATA OPS</td></tr>
        <tr><td>ชุมชนยังไม่เชื่อถือ</td><td>ให้ตัวแทนชุมชนร่วมกำหนดข้อความแจ้งเตือนตั้งแต่ระยะสำรวจ</td><td class="bp-gate">FIELD TEAM</td></tr>
        <tr><td>คำสั่งซ้ำซ้อน</td><td>ใช้เลขเหตุการณ์เดียวและเจ้าของคำสั่งเดียวต่อเหตุ</td><td class="bp-gate">INCIDENT CMD</td></tr>
      </tbody>
    </table></div></div>
    <div class="bp-take" data-animate>ความเสี่ยงใหม่ต้องเข้าทะเบียนภายใน 48 ชั่วโมงหลังพบ</div>
  </div>
  ${foot("ทะเบียนความเสี่ยง · ตัวอย่าง", 8)}
</section>

<section class="slide">
  ${head("KPI & acceptance", "ตัวชี้วัด")}
  <div class="content">
    <h2 data-animate>ตัวชี้วัดที่ทำให้ตัดสินใจต่อได้</h2>
    <p class="bp-sub" data-animate>ต้องผ่านครบทั้ง 4 ตัวในรอบซ้อมเดียวกัน จึงเริ่มนับระยะดูแลหลังส่งมอบ</p>
    <div class="bp-body"><div class="bp-stats" style="--n:4;gap:40px">
      <div class="bp-stat" data-animate><span class="bp-label">LEAD TIME</span><div class="big-number" data-count="60">60</div><span class="bp-unit">นาที</span><p>ข้อมูลถึงศูนย์ก่อนระดับน้ำถึงจุดวิกฤต</p></div>
      <div class="bp-stat" data-animate><span class="bp-label">STATIONS</span><div class="big-number" data-count="12">12</div><span class="bp-unit">จุด</span><p>สถานีที่สอบเทียบและส่งข้อมูลครบ</p></div>
      <div class="bp-stat" data-animate><span class="bp-label">RESPONSE</span><div class="big-number" data-count="90">90</div><span class="bp-unit">วินาที</span><p>จากยืนยันเหตุถึงคำสั่งปิดเส้นทาง</p></div>
      <div class="bp-stat" data-animate><span class="bp-label">ACCEPTANCE</span><div class="big-number" data-count="85">85</div><span class="bp-unit">%</span><p>ตัวแทนชุมชนยอมรับข้อความแจ้งเตือน</p></div>
    </div></div>
    <div class="bp-take" data-animate>ค่าทั้งหมดเป็นตัวอย่างสำหรับแม่แบบ ยืนยันค่าจริงที่ GATE 01</div>
  </div>
  ${foot("ตัวชี้วัด · ค่าตัวอย่าง", 9)}
</section>

<section class="slide night bp-close">
  ${head("Decision required", "ข้อเสนอเพื่อพิจารณา")}
  <div class="content">
    <h2 data-animate>อนุมัติ 3 ข้อ เพื่อเริ่มนับสัปดาห์ที่ 1</h2>
    <p class="bp-sub" data-animate>ผู้ตัดสินใจ: กองทุนนวัตกรรมภูมิภาค (ตัวอย่าง) · ทบทวนทุก 4 สัปดาห์</p>
    <div class="bp-body">${cols([
      ["เห็นชอบแผน 24 สัปดาห์", "รวมจุดตัดสินใจ 4 จุด และเกณฑ์ตรวจรับรายสถานี"],
      ["อนุมัติกรอบงบ 48.5 ล้านบาท", "เบิกจ่ายตามหลักฐานส่งมอบและผลทดสอบจริง"],
      ["แต่งตั้งคณะกรรมการกำกับ", "มีอำนาจอนุมัติเปลี่ยนขอบเขตและใช้งบสำรอง"],
    ])}</div>
    <div class="bp-take" data-animate>มติครบ 3 ข้อวันนี้ ทีมติดตั้งเริ่มสำรวจได้ในสัปดาห์ถัดไป</div>
  </div>
  ${foot(`<span class="bp-sign"><span class="ph-icon" data-phosphor-icon="stamp" data-phosphor-weight="regular" aria-hidden="true"></span>เอกสารตัวอย่าง ไม่มีผลผูกพัน</span>`, 10)}
</section>`,
};
