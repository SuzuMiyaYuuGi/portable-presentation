// Product Stage: a premium product launch on one fixed frame. Graphite stage slides alternate with pale fog
// slides; a mint precision leader (hairline ending in a dot) marks kickers and figures. Specs and prices are samples.
const S = '[data-style="showcase"]';
const hpCover = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=85";
const hpDetail = "https://pd.w.org/2024/06/18766603c1a649014.64885589-2048x1365.jpg";
const hpGraphite = "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTgwMzYxMC13aWtpbWVkaWEtaW1hZ2Uta293cTFicm0uanBn.jpg";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">A</div><div class="brand-text"><strong>AURALIS AUDIO</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length, cls = "") => `<div class="sh-cols ${cls}" style="--n:${n}">
${items.map((x, i) => `      <div class="sh-col" data-animate><div class="sh-no">${x[2] ?? String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const icon = (name) => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="light" aria-hidden="true"></span>`;

export default {
  id: "showcase",
  name: "Product Stage",
  category: "product",
  register: "product",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=Prompt:wght@400;500;600&display=swap",
  icons: [["wave-sine", "light"]],
  credits: "Photos: C D-X / Unsplash (Unsplash License); Nilo Velez / WordPress Photo Directory (CC0 1.0); Rawpixel / Rawpixel (CC0 1.0).",
  routing: {
    useWhen: "A premium product launch needs a stage-like reveal, product close-ups, specs, and model comparison",
    fonts: "Sora EN · Prompt TH",
    grammar: "graphite stage and pale fog slides alternating on one fixed frame, mint precision leader (hairline ending in a dot) on kickers and figure tops, big spec numbers, ruled spec sheet, comparison table with a graphite head row, edge product photo panels and a full-bleed cover and closing, price columns, launch timeline, takeaway line with a mint left rule",
    avoid: "spotlight glows, giant outlined slide numbers, grid textures, cards, white e-commerce grids, soft pastel SaaS surfaces, unverified benchmark claims",
  },
  css: String.raw`
html${S}{--a1:#0a7560;--a2:#79f2d0;--a3:#8d9dff;--grad:linear-gradient(90deg,#79f2d0,#79f2d0);--bg0:#0b0f11;--bg1:#12171b;--ink:#0b1114;--muted:#45525a;--line:#c6cfd2;--glass:#eef1f0;--soft:#e2e7e6;--on-a1:#ffffff;--slide-bg:#eef1f0;--th-ink:#ffffff;--media-r:0px;
  --sh-mint:#0a7560;--sh-dot:#0a7560;--sh-zebra:#e2e7e6;
  --sans:"Sora","Prompt","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans)}
${S} .bg{background:#0b0f11}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 64px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before,${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4f7f8;--muted:#b8c3ca;--line:#2f3a40;--sh-mint:#79f2d0;--sh-dot:#79f2d0;--sh-zebra:transparent;--slide-bg:#0b0f11}

/* frame; signature: a mint precision leader that ends in a dot */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:12px;color:var(--sh-mint);font-size:13px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
${S} .kicker::before,${S} .sh-lead::before{content:"";width:40px;height:8px;flex:none;background:radial-gradient(circle at calc(100% - 4px) 50%,var(--sh-dot) 3.5px,transparent 4px),linear-gradient(var(--sh-dot),var(--sh-dot)) left center/calc(100% - 6px) 1px no-repeat}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;min-width:0;height:30px;border-radius:50%;background:var(--ink);color:var(--slide-bg);font-size:13px;font-weight:600;box-shadow:none}
${S} .brand-text strong{font-size:13.5px;font-weight:600;letter-spacing:.12em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:24px 0 0;overflow:visible}
${S} h2{font-size:42px;line-height:1.24;letter-spacing:-.02em;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:21px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .sh-sub{font-size:19.5px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .sh-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .sh-body>*{flex:1}
${S} .sh-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--sh-mint);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:500;letter-spacing:.08em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}

/* columns */
${S} .sh-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .sh-col{padding:0 26px 6px;border-left:1px solid var(--line)}
${S} .sh-col:first-child{padding-left:0;border-left:0}
${S} .sh-col:last-child{padding-right:0}
${S} .sh-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .sh-no{display:flex;align-items:center;gap:12px;margin-bottom:18px;font-size:14px;font-weight:600;letter-spacing:.16em;color:var(--sh-mint)}
${S} .sh-time .sh-no{display:block;font-size:44px;font-weight:300;letter-spacing:-.03em;line-height:1.1;color:var(--ink)}
${S} .sh-time .sh-no small{display:block;margin-bottom:4px;font-size:13px;font-weight:600;letter-spacing:.16em;color:var(--sh-mint)}
${S} .sh-price .sh-no{display:block;font-size:48px;font-weight:300;letter-spacing:-.03em;line-height:1.1;color:var(--ink)}
${S} .sh-price .sh-col:nth-child(2) .sh-no{color:var(--sh-mint)}

/* big numbers with a leader on top */
${S} .sh-stats{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));width:100%}
${S} .sh-stat{padding:0 26px;border-left:1px solid var(--line)}
${S} .sh-stat:first-child{padding-left:0;border-left:0}
${S} .sh-stat .sh-lead{display:flex;margin-bottom:18px}
${S} .sh-stat .sh-lead::before{width:100%}
${S} .sh-stat .sh-big{font-size:76px;font-weight:300;letter-spacing:-.04em;line-height:1.05;color:var(--ink)}
${S} .sh-stat .sh-unit{margin-left:6px;font-size:22px;font-weight:500;color:var(--sh-mint)}
${S} .sh-stat h3{margin-top:16px}
${S} .sh-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled spec rows */
${S} .sh-rows{display:flex;flex-direction:column;width:100%}
${S} .sh-row{flex:1;display:grid;grid-template-columns:var(--cols,18% 24% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .sh-row:last-child{border-bottom:1px solid var(--line)}
${S} .sh-row p{margin:0;font-size:18px;line-height:1.5}
${S} .sh-code{font-size:13px;font-weight:600;letter-spacing:.16em;color:var(--sh-mint)}
${S} .sh-row h3{font-size:30px;font-weight:400;letter-spacing:-.02em}

/* comparison table */
${S} .table-scroll{height:100%}
${S} .sh-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .sh-table th{background:#1a2226;color:#ffffff;font-size:15px;font-weight:600;letter-spacing:.04em;text-align:left;padding:12px 16px}
${S} .sh-table th:last-child{color:#79f2d0}
${S} .sh-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .sh-table td:first-child{width:26%;font-weight:600;color:var(--muted)}
${S} .sh-table td:last-child{font-weight:600;color:var(--sh-mint)}
${S} .sh-table tbody tr:nth-child(even){background:var(--sh-zebra)}

/* edge photo panel */
${S} .sh-figure{position:absolute;top:0;bottom:0;width:40%;margin:0;z-index:0;background:#0b0f11}
${S} .sh-figure.r{right:0}
${S} .sh-figure.l{left:0}
${S} .sh-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .sh-figure .credit,${S} .sh-bleed .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(11,15,17,.9)}
${S} .slide.sh-pr{padding-right:calc(40% + 54px)}
${S} .slide.sh-pl{padding-left:calc(40% + 54px)}
${S} .sh-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .sh-item{display:grid;grid-template-columns:30px 1fr;gap:0 14px;border-top:1px solid var(--line);padding:14px 0}
${S} .sh-item:last-child{border-bottom:1px solid var(--line)}
${S} .sh-item .ph-icon{width:26px;height:26px;color:var(--sh-mint);margin-top:2px}
${S} .sh-item i{display:block;width:22px;height:22px;margin-top:3px;border-radius:50%;border:1px solid var(--line)}
${S} .sh-item h3{font-size:20px}
${S} .sh-item p{font-size:18px;line-height:1.5;margin:4px 0 0}

/* full-bleed cover and closing */
${S} .slide.sh-cover{padding:30px 64px 22px}
${S} .sh-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .sh-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .sh-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,11,13,.96) 0 38%,rgba(8,11,13,.55) 66%,rgba(8,11,13,.25))}
${S} .sh-bleed .credit{bottom:52px}
${S} .sh-cover .header,${S} .sh-cover .content,${S} .sh-cover .footer{position:relative;z-index:1}
${S} .sh-cover .content{justify-content:center;max-width:600px}
${S} .slide.sh-hero{padding-right:calc(46% + 54px)}
${S} .sh-hero .sh-figure{width:46%}
${S} .sh-cover h1{font-size:62px;line-height:1.24;letter-spacing:-.03em;margin:0 0 18px;font-weight:600;color:#ffffff}
${S} .sh-cover .sh-sub{color:#c9d3d8;font-size:20px}
${S} .sh-model{margin-top:30px;padding-top:16px;border-top:1px solid #2f3a40;font-size:14px;font-weight:600;letter-spacing:.18em;color:#79f2d0}
${S} .sh-model b{display:block;margin-top:4px;font-size:24px;letter-spacing:.06em;color:#ffffff}
${S} .sh-cover .header .brand-text strong{color:#ffffff}
${S} .sh-cover .header .brand-text span,${S} .sh-cover .footer span{color:#c9d3d8}
${S} .sh-cover .header .mark{background:#ffffff;color:#0b0f11}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:shRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:shWord;animation-duration:.55s}
@keyframes shRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes shWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.sh-pr,${S} .slide.sh-pl,${S} .slide.sh-cover,${S} .slide.sh-hero{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .sh-sub{font-size:17px}
  ${S} .sh-cover h1{font-size:40px}
  ${S} .sh-bleed::after{background:rgba(8,11,13,.8)}
  ${S} .sh-figure,${S} .sh-hero .sh-figure{position:relative;width:auto;height:240px;margin:0 -22px 18px}
  ${S} .sh-figure.l,${S} .sh-figure.r{left:auto;right:auto}
  ${S} .sh-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .sh-table{height:auto}
  ${S} .sh-table{font-size:16px}
  ${S} .sh-table th,${S} .sh-table td{padding:9px 8px}
  ${S} .sh-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .sh-cols,${S} .sh-stats{grid-template-columns:1fr}
  ${S} .sh-col,${S} .sh-col:first-child,${S} .sh-stat,${S} .sh-stat:first-child{padding:14px 0;border-left:0}
  ${S} .sh-stat .sh-lead{margin-bottom:10px}
  ${S} .sh-stat .sh-big{font-size:52px}
  ${S} .sh-time .sh-no,${S} .sh-price .sh-no{font-size:36px}
  ${S} .sh-take{margin:22px 0 14px}
  html${S}${S} .slide.sh-cover{padding-bottom:54px}
  html${S}${S} .sh-bleed .credit{bottom:0}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--sh-mint)!important}
  html${S}${S} .sh-figure .credit,html${S}${S} .sh-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S}${S} .sh-cover .footer span{color:#c9d3d8!important}
}
`,
  slides: String.raw`
<section class="slide active night sh-cover sh-hero">
  <figure class="sh-figure r"><img src="${hpCover}" alt="หูฟังครอบศีรษะแบบ over-ear วางบนพื้นหลังสตูดิโอ" style="object-position:center"><figcaption class="credit">ภาพ: C D-X / Unsplash (Unsplash License)</figcaption></figure>
  ${head("The next listening room", "Studio Series")}
  <div class="content">
    <h1 data-words>ฟังความเงียบ<br>ที่ทรงพลัง</h1>
    <p class="sh-sub" data-animate>หูฟังครอบศีรษะที่วางเสียงทุกชั้นไว้ถูกที่ ให้คุณได้ยินรายละเอียดที่เคยหายไป</p>
    <div class="sh-model" data-animate>OVER-EAR / 2026<b>AURALIS ONE</b></div>
  </div>
  ${foot("Product launch · AURALIS AUDIO", 1)}
</section>

<section class="slide">
  ${head("Battery, rethought", "แบตเตอรี่และเสียง")}
  <div class="content">
    <h2 data-animate>ฟังได้ยาวกว่าทริปหนึ่งสัปดาห์</h2>
    <p class="sh-sub" data-animate>แบตเตอรี่ใหญ่ขึ้นในตัวเครื่องที่ยังเบาพอสำหรับฟังทั้งวัน</p>
    <div class="sh-body"><div class="sh-stats" style="--n:4">
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">48</span><span class="sh-unit">ชม.</span><h3>แบตเตอรี่</h3><p>เมื่อเปิดโหมดตัดเสียงรบกวน</p></div>
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">6</span><span class="sh-unit">ตัว</span><h3>ไมโครโฟน</h3><p>แยกเสียงพูดออกจากเสียงรอบข้าง</p></div>
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">40</span><span class="sh-unit">มม.</span><h3>ไดรเวอร์</h3><p>ไดนามิกเคลือบไทเทเนียม</p></div>
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">320</span><span class="sh-unit">กรัม</span><h3>น้ำหนัก</h3><p>เบาพอสำหรับฟังยาวทั้งวัน</p></div>
    </div></div>
    <div class="sh-take" data-animate>ชาร์จผ่าน USB-C 10 นาที ฟังต่อได้ 6 ชั่วโมง</div>
  </div>
  ${foot("ข้อมูลตัวอย่าง · ตรวจกับใบสเปกจริงก่อนเผยแพร่", 2)}
</section>

<section class="slide sh-pl">
  <figure class="sh-figure l"><img src="${hpDetail}" alt="ภาพระยะใกล้หูฟังครอบศีรษะ AURALIS ONE" loading="lazy" style="object-position:center"><figcaption class="credit">ภาพ: Nilo Velez / WordPress Photo Directory (CC0 1.0)</figcaption></figure>
  ${head("Engineered to disappear", "งานออกแบบ")}
  <div class="content">
    <h2 data-animate>ทุกดีเทลตั้งใจฟัง</h2>
    <p class="sh-sub" data-animate>โครงสร้างกระจายน้ำหนักไปที่ศีรษะ ไม่กดไว้ที่หูทั้งวัน</p>
    <div class="sh-body"><div class="sh-list">
      <div class="sh-item" data-animate>${icon("headphones")}<div><h3>Earcup ที่ไม่กด</h3><p>โฟมสองชั้นปรับรูปตามศีรษะ ใส่แว่นได้โดยไม่กดขาแว่น</p></div></div>
      <div class="sh-item" data-animate>${icon("wrench")}<div><h3>Yoke อะลูมิเนียม</h3><p>ขึ้นรูปชิ้นเดียว ลดแรงสั่นสะเทือนและคงรูปทรงได้นาน</p></div></div>
      <div class="sh-item" data-animate>${icon("bluetooth")}<div><h3>เชื่อมต่อสองเครื่อง</h3><p>สลับแล็ปท็อปกับโทรศัพท์ได้ทันที ไม่ต้องตัดการเชื่อมต่อ</p></div></div>
    </div></div>
  </div>
  ${foot("Design details", 3)}
</section>

<section class="slide">
  ${head("Spec sheet", "สเปก")}
  <div class="content">
    <h2 data-animate>สเปกที่ไม่ต้องเดา</h2>
    <p class="sh-sub" data-animate>ค่าหลักของ AURALIS ONE Gen 2 ในหน้าเดียว</p>
    <div class="sh-body"><div class="sh-rows">
      <div class="sh-row" data-animate><div class="sh-code">01 / DRIVER</div><h3>40 มม.</h3><p>ไดรเวอร์ไดนามิกเคลือบไทเทเนียม</p></div>
      <div class="sh-row" data-animate><div class="sh-code">02 / ANC</div><h3>−40 dB</h3><p>ตัดเสียงรบกวนสูงสุด พร้อมไมโครโฟนตัดเสียงลม</p></div>
      <div class="sh-row" data-animate><div class="sh-code">03 / MICS</div><h3>6 ตัว</h3><p>สำหรับโทรและตัดเสียงรอบข้าง</p></div>
      <div class="sh-row" data-animate><div class="sh-code">04 / WEIGHT</div><h3>320 กรัม</h3><p>น้ำหนักตัวเครื่องไม่รวมเคส</p></div>
      <div class="sh-row" data-animate><div class="sh-code">05 / RATING</div><h3>IPX4</h3><p>กันเหงื่อและละอองน้ำ</p></div>
    </div></div>
  </div>
  ${foot("ตัวเลขทุกค่าเป็นข้อมูลตัวอย่าง", 4)}
</section>

<section class="slide night">
  ${head("Gen 1 vs Gen 2", "เทียบรุ่นก่อนหน้า")}
  <div class="content">
    <h2 data-animate>เทียบรุ่นก่อนหน้า เห็นความต่างชัด</h2>
    <p class="sh-sub" data-animate>เพิ่มความสามารถในการแยกเสียงพูด โดยไม่เพิ่มขนาดตัวเครื่อง</p>
    <div class="sh-body" data-animate><div class="table-scroll" style="width:100%"><table class="sh-table">
      <thead><tr><th>รายการ</th><th>AURALIS ONE Gen 1</th><th>AURALIS ONE Gen 2</th></tr></thead>
      <tbody>
        <tr><td>ตัดเสียงรบกวน</td><td>สูงสุด −32 dB</td><td>สูงสุด −40 dB</td></tr>
        <tr><td>แบตเตอรี่</td><td>36 ชั่วโมง</td><td>48 ชั่วโมง</td></tr>
        <tr><td>ไมโครโฟน</td><td>4 ตัว</td><td>6 ตัว</td></tr>
        <tr><td>การเชื่อมต่อ</td><td>1 อุปกรณ์</td><td>2 อุปกรณ์พร้อมกัน</td></tr>
        <tr><td>น้ำหนัก</td><td>320 กรัม</td><td>320 กรัม</td></tr>
      </tbody>
    </table></div></div>
    <div class="sh-take" data-animate>น้ำหนักเท่าเดิม แต่ฟังได้นานขึ้น 12 ชั่วโมง</div>
  </div>
  ${foot("Gen 2 · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide sh-pr">
  <figure class="sh-figure r"><img src="${hpGraphite}" alt="หูฟังครอบศีรษะ AURALIS ONE สี graphite วางบนพื้นหลังโทนดำ" loading="lazy"><figcaption class="credit">ภาพ: Rawpixel / Rawpixel (CC0 1.0)</figcaption></figure>
  ${head("Finish system", "สีและผิวสัมผัส")}
  <div class="content">
    <h2 data-animate>เลือกสีที่ใช่</h2>
    <p class="sh-sub" data-animate>สามผิวสัมผัส ใช้โครงอะลูมิเนียมและเบาะชุดเดียวกัน</p>
    <div class="sh-body"><div class="sh-list">
      <div class="sh-item" data-animate><i style="background:#3a3f43"></i><div><h3>Graphite</h3><p>อะลูมิเนียมยิงทรายสีเทากราไฟต์ ผิวด้าน ไม่เก็บรอยนิ้วมือ</p></div></div>
      <div class="sh-item" data-animate><i style="background:#d8c7a8"></i><div><h3>Sand</h3><p>โทนทรายด้านที่สะท้อนแสงอ่อน เข้ากับแสงธรรมชาติ</p></div></div>
      <div class="sh-item" data-animate><i style="background:#c9d0d4"></i><div><h3>Chrome</h3><p>โครเมียมขัดเงาที่เล่นกับแสง ตัดกับเบาะสีดำด้าน</p></div></div>
    </div></div>
  </div>
  ${foot("Finish 01 · Graphite", 6)}
</section>

<section class="slide">
  ${head("Three models", "รุ่นและราคา")}
  <div class="content">
    <h2 data-animate>สามรุ่น สามระดับการฟัง</h2>
    <p class="sh-sub" data-animate>ราคาขายปลีกแนะนำ รวมภาษีมูลค่าเพิ่ม</p>
    <div class="sh-body">${cols([
      ["AURALIS ONE", "ANC รุ่นแรก · แบตเตอรี่ 36 ชั่วโมง · Graphite / Sand", "฿8,990"],
      ["AURALIS ONE Pro", "ANC −40 dB · แบตเตอรี่ 48 ชั่วโมง · เชื่อมต่อ 2 อุปกรณ์ · ทั้งสามสี", "฿11,990"],
      ["AURALIS ONE Studio", "โหมด monitor · สาย USB-C แบบถัก · เคสเดินทางแบบแข็ง", "฿14,990"],
    ], 3, "sh-price")}</div>
    <div class="sh-take" data-animate>ONE Pro คือรุ่นที่แนะนำสำหรับการฟังและโทรประชุมทุกวัน</div>
  </div>
  ${foot("ราคาตัวอย่าง", 7)}
</section>

<section class="slide">
  ${head("From first listen to your door", "กำหนดการเปิดตัว")}
  <div class="content">
    <h2 data-animate>จากพรีออร์เดอร์ถึงมือคุณ</h2>
    <p class="sh-sub" data-animate>สี่ช่วงของการเปิดตัว AURALIS ONE ในประเทศไทย</p>
    <div class="sh-body">${cols([
      ["เปิดพรีออร์เดอร์", "รับสิทธิ์ ONE Pro รุ่นแรก", "<small>01</small>15 JAN"],
      ["ฟังได้ที่ pop-up", "ทดลองเสียงที่สตูดิโอของเรา", "<small>02</small>22 JAN"],
      ["เริ่มจัดส่ง", "ส่งตามลำดับการสั่งซื้อ", "<small>03</small>05 FEB"],
      ["วางจำหน่ายทั่วไป", "ที่ร้านพันธมิตรและออนไลน์", "<small>04</small>19 FEB"],
    ], 4, "sh-time")}</div>
    <div class="sh-take" data-animate>วันและราคาเป็นข้อมูลสมมติ แทนที่ด้วยกำหนดการจริงก่อนใช้งาน</div>
  </div>
  ${foot("Launch 2026", 8)}
</section>

<section class="slide">
  ${head("The difference you hear", "โหมดตัดเสียง")}
  <div class="content">
    <h2 data-animate>เปิดโหมดตัดเสียง แล้วเงียบขึ้นทันที</h2>
    <p class="sh-sub" data-animate>ไมโครโฟนและไดรเวอร์ปรับร่วมกัน ลดเสียงแวดล้อมโดยยังเก็บรายละเอียดดนตรีไว้ครบ</p>
    <div class="sh-body"><div class="sh-stats" style="--n:3">
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">−18</span><span class="sh-unit">dB</span><h3>เสียงรบกวนลดลง</h3><p>ค่าเฉลี่ยในห้องโดยสารรถไฟฟ้า</p></div>
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">+12</span><span class="sh-unit">%</span><h3>เสียงกลางชัดขึ้น</h3><p>เสียงร้องและเสียงพูดเด่นขึ้น</p></div>
      <div class="sh-stat" data-animate><span class="sh-lead"></span><span class="sh-big">2</span><span class="sh-unit">โหมด</span><h3>ตัดเสียงและฟังรอบข้าง</h3><p>สลับได้ด้วยการแตะครั้งเดียว</p></div>
    </div></div>
    <div class="sh-take" data-animate>ตัวเลขเป็นข้อมูลตัวอย่าง ต้องอ้างผลทดสอบจริงก่อนเผยแพร่</div>
  </div>
  ${foot("Active noise cancelling", 9)}
</section>

<section class="slide night sh-cover">
  <figure class="sh-bleed"><img src="${hpDetail}" alt="หูฟังครอบศีรษะ AURALIS ONE สำหรับช่วงเปิดตัว" loading="lazy" style="object-position:65% center"><figcaption class="credit">ภาพ: Nilo Velez / WordPress Photo Directory (CC0 1.0)</figcaption></figure>
  ${head("Ready to listen", "Book a listening session")}
  <div class="content">
    <h1 data-animate>ได้ยินความต่าง<br>ด้วยตัวเอง</h1>
    <p class="sh-sub" data-animate>เริ่มฟัง AURALIS ONE ได้ที่สตูดิโอของเราและร้านพันธมิตรที่ร่วมรายการ</p>
    <div class="sh-model" data-animate>BOOK A LISTENING SESSION<b>listen@auralis.example</b></div>
  </div>
  ${foot("ใช้ข้อมูลติดต่อจริงของคุณที่นี่", 10)}
</section>`,
};
