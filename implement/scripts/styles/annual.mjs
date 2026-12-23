// Annual Report: premium financial print on one fixed frame. Cream stock and ink-green plates alternate,
// a gold double rule frames the header and the folio, serif numerals carry the figures.
// Company, people and figures are fictional samples.
const S = '[data-style="annual"]';
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">อภ</div><div class="brand-text"><strong>อรุณภัณฑ์ โฮลดิ้งส์</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>FY2026 · ${src}</span><span>หน้า ${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length, cls = "") => `<div class="ar-cols ${cls}" style="--n:${n}">
${items.map((x, i) => `      <div class="ar-col" data-animate><div class="ar-no">${x[2] ?? String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const icon = (name) => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="regular" aria-hidden="true"></span>`;

export default {
  id: "annual",
  name: "Annual Report",
  category: "finance",
  register: "corporate",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&family=Source+Sans+3:wght@400;500;600;700&family=Noto+Serif+Thai:wght@400;500;600;700&display=swap",
  icons: [["seal-check", "regular"]],
  credits: "ภาพ: Direct Media / StockSnap (CC0 1.0)",
  routing: {
    useWhen: "An annual report, investor results deck, or board review needs a premium financial-print identity",
    fonts: "Libre Caslon Text EN · Source Sans 3 EN · Noto Serif Thai TH",
    grammar: "cream stock and ink-green plates alternating on one fixed frame, gold double rule under the header and above the folio, serif financial numerals, big-number row, hairline bar chart, ledger tables with an ink-green head row, ruled figure rows, a right-edge portrait panel, takeaway line with a gold left rule",
    avoid: "cards, shadows, guilloché or textured fields, gradients, decorative stock-market charts, white dashboards, unverified superlatives",
  },
  css: String.raw`
html${S}{--a1:#8a6812;--a2:#0d3028;--a3:#799489;--grad:linear-gradient(90deg,#c8a447,#c8a447);--bg0:#f3eee2;--bg1:#f7f1e5;--ink:#10251f;--muted:#4c5a54;--line:#cfc6b0;--glass:#f7f1e5;--soft:#e9e2d2;--on-a1:#ffffff;--slide-bg:#f3eee2;--th-ink:#f4eddc;--media-r:0px;
  --ar-gold:#7d5e10;--ar-rule:#c8a447;--ar-zebra:#ebe4d3;
  --sans:"Source Sans 3","Noto Serif Thai","Leelawadee UI",Tahoma,sans-serif;--display:"Libre Caslon Text","Noto Serif Thai","Leelawadee UI",Georgia,serif}
${S} .bg{background:#f3eee2}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 64px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before,${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4eddc;--muted:#cdd3c6;--line:#3b5a50;--ar-gold:#e2c66e;--ar-zebra:transparent;--slide-bg:#0d3028}

/* frame; signature: a gold double rule under the header and above the folio */
${S} .header{min-height:36px;padding-bottom:12px;border-bottom:3px double var(--ar-rule)}
${S} .kicker{display:flex;align-items:center;gap:12px;color:var(--ar-gold);font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:28px;height:2px;background:var(--ar-rule);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;min-width:0;height:34px;border-radius:50%;background:none;border:1px solid var(--ar-rule);color:var(--ar-gold);font-family:var(--display);font-size:13px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-family:var(--display);font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:24px 0 0;overflow:visible}
${S} h1,${S} h2,${S} h3{font-family:var(--display)}
${S} h2{font-size:40px;line-height:1.3;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:21px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .ar-sub{font-size:19.5px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .ar-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .ar-body>*{flex:1}
${S} .ar-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--ar-rule);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:3px double var(--ar-rule);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} .ar-num{font-family:"Libre Caslon Text",Georgia,serif;font-variant-numeric:lining-nums}

/* numbered columns */
${S} .ar-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .ar-col{padding:0 26px 6px;border-left:1px solid var(--line)}
${S} .ar-col:first-child{padding-left:0;border-left:0}
${S} .ar-col:last-child{padding-right:0}
${S} .ar-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .ar-no{margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line);font-family:"Libre Caslon Text",Georgia,serif;font-size:40px;line-height:1.15;color:var(--ar-gold)}

/* big numbers */
${S} .ar-stats{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));width:100%}
${S} .ar-stat{padding:0 24px;border-left:1px solid var(--line)}
${S} .ar-stat:first-child{padding-left:0;border-left:0}
${S} .ar-stat .ar-big{display:block;font-family:"Libre Caslon Text",Georgia,serif;font-size:62px;line-height:1.1;color:var(--ink)}
${S} .ar-stat .ar-unit{display:block;margin-top:6px;font-size:16px;font-weight:700;letter-spacing:.06em;color:var(--ar-gold)}
${S} .ar-stat h3{margin-top:22px;padding-top:14px;border-top:1px solid var(--line)}
${S} .ar-stat p{font-size:17.5px;line-height:1.55;margin:6px 0 0}

/* hairline bar chart */
${S} .ar-bars{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 34px;width:100%;border-bottom:1px solid var(--ink)}
${S} .ar-bar{display:flex;flex-direction:column;justify-content:flex-end;min-height:0}
${S} .ar-bar b{font-family:"Libre Caslon Text",Georgia,serif;font-size:26px;font-weight:400;color:var(--ink);margin-bottom:8px}
${S} .ar-bar i{display:block;flex:none;height:calc(var(--h) * .84%);background:#c9b78a}
${S} .ar-bar:last-child i{background:#0d3028}
${S} .ar-bar:last-child b{font-weight:700}
${S} .ar-years{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 34px;padding-top:8px;font-size:16px;font-weight:700;color:var(--muted)}
${S} .ar-chart{display:flex;flex-direction:column;width:100%}
${S} .ar-chart .ar-bars{flex:1}

/* ruled rows: figure · title · description */
${S} .ar-rows{display:flex;flex-direction:column;width:100%}
${S} .ar-row{flex:1;display:grid;grid-template-columns:var(--cols,22% 26% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .ar-row:last-child{border-bottom:1px solid var(--line)}
${S} .ar-row p{margin:0;font-size:18px;line-height:1.5}
${S} .ar-code{font-family:"Libre Caslon Text",Georgia,serif;font-size:34px;line-height:1.15;color:var(--ar-gold)}
${S} .ar-code small{font-family:var(--sans);font-size:16px;font-weight:700;margin-left:6px}

/* ledger table */
${S} .table-scroll{height:100%}
${S} .ar-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .ar-table th{background:#0d3028;color:#f4eddc;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px;border-bottom:3px double #c8a447}
${S} .ar-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .ar-table td:first-child{width:34%;font-weight:700}
${S} .ar-table .r{text-align:right;font-family:"Libre Caslon Text",Georgia,serif;font-variant-numeric:lining-nums tabular-nums}
${S} .ar-table th.r{font-family:var(--sans)}
${S} .ar-table tbody tr:nth-child(even){background:var(--ar-zebra)}
${S} .night .ar-table th{background:#081f1a}

/* photo panel at the right edge */
${S} .ar-figure{position:absolute;top:0;right:0;bottom:0;width:34%;margin:0;z-index:0;background:#0d3028;border-left:3px double #c8a447}
${S} .ar-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ar-figure .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(13,48,40,.9)}
${S} .slide.ar-photo{padding-right:calc(34% + 54px)}
${S} .ar-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .ar-item{border-top:1px solid var(--line);padding:13px 0}
${S} .ar-item p{font-size:18px;line-height:1.55;margin:0;color:var(--ink)}
${S} .ar-sign{font-family:var(--display);font-size:19px;font-weight:700;color:var(--ink)}
${S} .ar-sign span{display:block;font-family:var(--sans);font-size:15px;font-weight:600;color:var(--muted)}

/* cover */
${S} .ar-cover .content{padding-top:42px}
${S} .ar-cover .ar-mast{font-family:"Libre Caslon Text",Georgia,serif;font-size:22px;letter-spacing:.2em;text-transform:uppercase;color:var(--ar-gold)}
${S} .ar-cover h1{font-size:58px;line-height:1.3;margin:18px 0 18px;font-weight:700;color:var(--ink);max-width:900px}
${S} .ar-cover .ar-sub{font-size:21px;max-width:860px}
${S} .ar-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:auto;margin-bottom:18px;border-top:1px solid var(--line)}
${S} .ar-facts div{padding:16px 24px 0;border-left:1px solid var(--line);font-size:15px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .ar-facts div:first-child{padding-left:0;border-left:0}
${S} .ar-facts b{display:block;margin-top:4px;font-family:"Libre Caslon Text",Georgia,serif;font-size:34px;font-weight:400;letter-spacing:0;color:var(--ink)}
${S} .ar-contact{display:flex;align-items:center;gap:10px;font-size:18.5px;font-weight:600;color:var(--ink);word-break:break-word}
${S} .ar-contact .ph-icon{width:22px;height:22px;flex:none;color:var(--ar-gold)}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:arRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:arWord;animation-duration:.55s}
@keyframes arRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes arWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.ar-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .ar-sub{font-size:17px}
  ${S} .ar-cover h1{font-size:36px}
  ${S} .ar-figure{position:relative;width:auto;height:240px;margin:0 -22px 18px;border-left:0}
  ${S} .ar-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .ar-table{height:auto}
  ${S} .ar-table{font-size:16px}
  ${S} .ar-table th,${S} .ar-table td{padding:9px 8px}
  ${S} .ar-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .ar-cols,${S} .ar-stats,${S} .ar-facts{grid-template-columns:1fr}
  ${S} .ar-col,${S} .ar-col:first-child,${S} .ar-stat,${S} .ar-stat:first-child,${S} .ar-facts div,${S} .ar-facts div:first-child{padding:16px 0;border-left:0}
  ${S} .ar-stat .ar-big{font-size:46px}
  ${S} .ar-stat h3{margin-top:10px}
  ${S} .ar-bars,${S} .ar-years{gap:0 10px}
  ${S} .ar-bars{height:auto}
  ${S} .ar-bar i{height:calc(var(--h) * 2.2px)}
  ${S} .ar-bar b{font-size:17px}
  ${S} .ar-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--ar-gold)!important}
  html${S}${S} .ar-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night ar-cover">
  ${head("Annual report", "รายงานประจำปี 2569")}
  <div class="content">
    <div class="ar-mast" data-animate>Annual Report 2026</div>
    <h1 data-words>เติบโตอย่างมีวินัย<br>สร้างคุณค่าอย่างยั่งยืน</h1>
    <p class="ar-sub" data-animate>บริษัท อรุณภัณฑ์ โฮลดิ้งส์ จำกัด (มหาชน) · รายงานต่อผู้ถือหุ้น ฉบับสมบูรณ์</p>
    <div class="ar-facts" data-animate>
      <div>รายได้รวม<b>36.8 พันล้านบาท</b></div><div>EBITDA<b>+18.4%</b></div><div>เงินปันผลที่เสนอ<b>1.35 บาท/หุ้น</b></div>
    </div>
  </div>
  ${foot("ข้อมูลสมมติเพื่อสาธิตเทมเพลต", 1)}
</section>

<section class="slide ar-photo">
  <figure class="ar-figure"><img src="https://cdn.stocksnap.io/img-thumbs/960w/FPQIEQBMPA.jpg" alt="ผู้บริหารหญิงในฉากทำงานระดับองค์กร" loading="lazy" style="object-position:center 30%"><figcaption class="credit">ภาพ: Direct Media / StockSnap (CC0 1.0)</figcaption></figure>
  ${head("Letter to shareholders", "สารจากผู้บริหาร")}
  <div class="content">
    <h2 data-animate>เราเลือกเติบโตในสิ่งที่วัดผลได้</h2>
    <p class="ar-sub" data-animate>ปีนี้เราเพิ่มคุณภาพของกำไร ไม่ได้เพิ่มเพียงขนาดของรายได้</p>
    <div class="ar-body"><div class="ar-list">
      <div class="ar-item" data-animate><p>ธุรกิจการเงินขยายฐานลูกค้าองค์กร และคุมค่าใช้จ่ายต่อรายได้ให้อยู่ในกรอบที่วางไว้</p></div>
      <div class="ar-item" data-animate><p>พอร์ตพลังงานหมุนเวียนส่งไฟฟ้าเชิงพาณิชย์ได้มากขึ้น และผ่านการตรวจความปลอดภัยภายใน</p></div>
      <div class="ar-item" data-animate><p>คณะกรรมการอนุมัติกรอบลงทุนใหม่ โดยคงวินัยหนี้สินและคืนทุนผู้ถือหุ้นอย่างสมดุล</p></div>
      <div class="ar-item ar-sign" data-animate>นวพร สุทธิวงศ์<span>ประธานเจ้าหน้าที่บริหาร</span></div>
    </div></div>
  </div>
  ${foot("สารจากประธานเจ้าหน้าที่บริหาร", 2)}
</section>

<section class="slide night">
  ${head("Scorecard", "ผลการดำเนินงาน")}
  <div class="content">
    <h2 data-animate>สี่ตัวเลขที่บอกคุณภาพของการเติบโต</h2>
    <p class="ar-sub" data-animate>รายได้รวมปี 2569 เติบโต 12.6% จากปีก่อน พร้อมกระแสเงินสดที่แข็งแรงขึ้น</p>
    <div class="ar-body"><div class="ar-stats" style="--n:4">
      <div class="ar-stat" data-animate><span class="ar-big">36.8</span><span class="ar-unit">พันล้านบาท</span><h3>รายได้รวม</h3><p>เพิ่มขึ้น 12.6% จากปี 2568</p></div>
      <div class="ar-stat" data-animate><span class="ar-big">8.9</span><span class="ar-unit">พันล้านบาท</span><h3>EBITDA</h3><p>เติบโต 18.4% จากโครงสร้างต้นทุนที่ดีขึ้น</p></div>
      <div class="ar-stat" data-animate><span class="ar-big">7.4</span><span class="ar-unit">พันล้านบาท</span><h3>เงินสดดำเนินงาน</h3><p>รองรับการลงทุนรอบใหม่</p></div>
      <div class="ar-stat" data-animate><span class="ar-big">0.68</span><span class="ar-unit">เท่า</span><h3>หนี้สินสุทธิต่อทุน</h3><p>ต่ำกว่ากรอบนโยบาย 1.0 เท่า</p></div>
    </div></div>
    <div class="ar-take" data-animate>ตัวเลขทั้งหมดเป็นข้อมูลสมมติสำหรับเทมเพลต ไม่ใช่ข้อมูลของบริษัทจริง</div>
  </div>
  ${foot("งบการเงินรวม", 3)}
</section>

<section class="slide">
  ${head("Financial trajectory", "แนวโน้มรายได้")}
  <div class="content">
    <h2 data-animate>รายได้เติบโตต่อเนื่องห้าปี</h2>
    <p class="ar-sub" data-animate>รายได้รวมรายปี หน่วยพันล้านบาท · อัตราเติบโตเฉลี่ยต่อปี (CAGR) 12.9%</p>
    <div class="ar-body" data-animate><div class="ar-chart" role="img" aria-label="รายได้รวม 2565 ถึง 2569: 22.6, 25.6, 29.0, 32.7 และ 36.8 พันล้านบาท">
      <div class="ar-bars">
        <div class="ar-bar" style="--h:61"><b>22.6</b><i></i></div>
        <div class="ar-bar" style="--h:70"><b>25.6</b><i></i></div>
        <div class="ar-bar" style="--h:79"><b>29.0</b><i></i></div>
        <div class="ar-bar" style="--h:89"><b>32.7</b><i></i></div>
        <div class="ar-bar" style="--h:100"><b>36.8</b><i></i></div>
      </div>
      <div class="ar-years"><span>2565</span><span>2566</span><span>2567</span><span>2568</span><span>2569</span></div>
    </div></div>
    <div class="ar-take" data-animate>อัตรากำไรสุทธิปี 2569 อยู่ที่ 11.4% สูงขึ้นจาก 10.4% ในปีก่อน</div>
  </div>
  ${foot("รายได้รวม 5 ปี", 4)}
</section>

<section class="slide">
  ${head("Portfolio mix", "สัดส่วนธุรกิจ")}
  <div class="content">
    <h2 data-animate>สามกลุ่มธุรกิจสร้างสมดุลรายได้</h2>
    <p class="ar-sub" data-animate>แต่ละกลุ่มมีตัวชี้วัดการคืนทุนและกรอบความเสี่ยงของตนเอง</p>
    <div class="ar-body"><div class="ar-rows">
      <div class="ar-row" data-animate><div class="ar-code">23.3<small>63%</small></div><h3>การเงิน</h3><p>สินเชื่อองค์กร บริการบริหารเงิน ประกันและความมั่งคั่ง</p></div>
      <div class="ar-row" data-animate><div class="ar-code">10.0<small>27%</small></div><h3>พลังงาน</h3><p>ไฟฟ้าจากแสงอาทิตย์ ชีวมวล และโซลูชันพลังงานอุตสาหกรรม · 410 MW</p></div>
      <div class="ar-row" data-animate><div class="ar-code">3.5<small>10%</small></div><h3>โครงสร้างพื้นฐาน</h3><p>ศูนย์ข้อมูล โลจิสติกส์อัจฉริยะ และบริการเมือง · 7 โครงการกำลังก่อสร้าง</p></div>
    </div></div>
    <div class="ar-take" data-animate>คณะกรรมการทบทวนพอร์ตทุกไตรมาส เพื่อกระจายความเสี่ยงโดยไม่เสียโฟกัส</div>
  </div>
  ${foot("หน่วย: พันล้านบาท · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide night">
  ${head("Income statement", "งบกำไรขาดทุน")}
  <div class="content">
    <h2 data-animate>รายได้และต้นทุนในภาพเดียว</h2>
    <p class="ar-sub" data-animate>งบการเงินรวมก่อนรายการระหว่างกัน เทียบปี 2569 กับปี 2568</p>
    <div class="ar-body" data-animate><div class="table-scroll" style="width:100%"><table class="ar-table">
      <thead><tr><th>รายการ</th><th class="r">2569</th><th class="r">2568</th><th class="r">เปลี่ยนแปลง</th></tr></thead>
      <tbody>
        <tr><td>รายได้รวม</td><td class="r">36.8</td><td class="r">32.7</td><td class="r">+12.6%</td></tr>
        <tr><td>ต้นทุนขายและบริการ</td><td class="r">25.1</td><td class="r">22.9</td><td class="r">+9.6%</td></tr>
        <tr><td>กำไรขั้นต้น</td><td class="r">11.7</td><td class="r">9.8</td><td class="r">+19.4%</td></tr>
        <tr><td>ค่าใช้จ่ายขายและบริหาร</td><td class="r">4.9</td><td class="r">4.6</td><td class="r">+6.5%</td></tr>
        <tr><td>กำไรสุทธิ</td><td class="r">4.2</td><td class="r">3.4</td><td class="r">+23.5%</td></tr>
      </tbody>
    </table></div></div>
    <div class="ar-take" data-animate>อัตรากำไรขั้นต้น 31.8% · อัตรากำไรสุทธิ 11.4%</div>
  </div>
  ${foot("หน่วย: พันล้านบาท · ตัวเลขสมมติ", 6)}
</section>

<section class="slide">
  ${head("Capital discipline", "ฐานทุน")}
  <div class="content">
    <h2 data-animate>ทุนที่แข็งแรงเปิดทางลงทุนรอบใหม่</h2>
    <p class="ar-sub" data-animate>กรอบลงทุนปี 2570 มูลค่า 9.5 พันล้านบาท กระจายในสามกลุ่มธุรกิจ</p>
    <div class="ar-body"><div class="ar-rows">
      <div class="ar-row" data-animate><div class="ar-code">62.4<small>%</small></div><h3>รายได้ประจำ</h3><p>รายได้จากบริการแบบรายรับประจำ ทำให้คาดการณ์ได้ดีขึ้น</p></div>
      <div class="ar-row" data-animate><div class="ar-code">410<small>MW</small></div><h3>กำลังผลิต</h3><p>พลังงานหมุนเวียนที่เปิดดำเนินการแล้ว</p></div>
      <div class="ar-row" data-animate><div class="ar-code">0.68<small>เท่า</small></div><h3>หนี้สินสุทธิต่อทุน</h3><p>ต่ำกว่ากรอบนโยบาย และยังมีวงเงินลงทุนเหลือ</p></div>
      <div class="ar-row" data-animate><div class="ar-code">1.35<small>บาท</small></div><h3>เงินปันผลต่อหุ้น</h3><p>อัตราที่คณะกรรมการเสนอต่อที่ประชุมผู้ถือหุ้น</p></div>
    </div></div>
  </div>
  ${foot("โครงสร้างเงินทุน", 7)}
</section>

<section class="slide">
  ${head("ESG scorecard", "ความยั่งยืน")}
  <div class="content">
    <h2 data-animate>เป้าหมายที่วัดได้ ไม่ใช่เพียงคำสัญญา</h2>
    <p class="ar-sub" data-animate>คณะกรรมการกำหนดตัวชี้วัดรายปี และให้ผู้ตรวจภายในกับผู้ประเมินภายนอกทบทวน</p>
    <div class="ar-body" data-animate><div class="table-scroll" style="width:100%"><table class="ar-table">
      <thead><tr><th>ตัวชี้วัด</th><th>เป้าหมาย</th><th class="r">ผลปี 2569</th></tr></thead>
      <tbody>
        <tr><td>ก๊าซเรือนกระจก Scope 1–2</td><td>ลดลง 30% ภายในปี 2573</td><td class="r">−12%</td></tr>
        <tr><td>ผู้บริหารหญิงระดับองค์กร</td><td>40% ภายในปี 2571</td><td class="r">36%</td></tr>
        <tr><td>โรงงานหลักผ่านการประเมินความปลอดภัย</td><td>100% ทุกปี</td><td class="r">100%</td></tr>
        <tr><td>กรรมการอิสระในคณะกรรมการ</td><td>อย่างน้อยครึ่งหนึ่ง</td><td class="r">55%</td></tr>
      </tbody>
    </table></div></div>
    <div class="ar-take" data-animate>ตัวเลขเป็นข้อมูลสมมติ ใช้แสดงรูปแบบรายงานเท่านั้น</div>
  </div>
  ${foot("รายงานความยั่งยืน", 8)}
</section>

<section class="slide night">
  ${head("The year in motion", "เหตุการณ์สำคัญ")}
  <div class="content">
    <h2 data-animate>สี่ไตรมาสที่ต่อยอดกันเป็นเรื่องเดียว</h2>
    <p class="ar-sub" data-animate>เหตุการณ์สำคัญระหว่างปี 2569 ที่ส่งผลต่อรายได้และฐานทุน</p>
    <div class="ar-body">${cols([
      ["แพลตฟอร์มบริหารเงิน", "เปิดตัวและเชื่อมต่อลูกค้าองค์กรรายใหญ่ 38 ราย", "Q1"],
      ["พลังงานแสงอาทิตย์", "ปิดดีลเพิ่มกำลังผลิต 120 MW ในนิคมอุตสาหกรรม", "Q2"],
      ["หุ้นกู้เพื่อความยั่งยืน", "วงเงิน 4 พันล้านบาท เพื่อรีไฟแนนซ์โครงการ", "Q3"],
      ["แผนลงทุนปี 2570", "อนุมัติกรอบ 9.5 พันล้านบาท ในสามกลุ่มธุรกิจ", "Q4"],
    ], 4)}</div>
    <div class="ar-take" data-animate>ทุกการลงทุนผ่านกรอบความเสี่ยงที่คณะกรรมการอนุมัติไว้</div>
  </div>
  ${foot("เหตุการณ์สำคัญปี 2569", 9)}
</section>

<section class="slide">
  ${head("Investor relations", "นักลงทุนสัมพันธ์")}
  <div class="content">
    <h2 data-animate>ขอบคุณที่ร่วมสร้างการเติบโตอย่างมีวินัย</h2>
    <p class="ar-sub" data-animate>ติดตามข้อมูลนักลงทุนและเอกสารประกอบการประชุมผู้ถือหุ้นได้ทุกช่องทาง</p>
    <div class="ar-body">${cols([
      ["ติดต่อนักลงทุนสัมพันธ์", `<span class="ar-contact">${icon("envelope-simple")}ir@arunphand-example.com</span>`],
      ["เอกสารและงบการเงิน", `<span class="ar-contact">${icon("globe-simple")}arunphand-example.com/investors</span>`],
      ["ประชุมผู้ถือหุ้น", `<span class="ar-contact">${icon("calendar-check")}เมษายน 2570 · กรุงเทพฯ</span>`],
    ])}</div>
    <div class="ar-take" data-animate>องค์กร ตัวเลข และบุคคลในรายงานนี้เป็นข้อมูลสมมติทั้งหมด</div>
  </div>
  ${foot("Arunphand Holdings", 10)}
</section>`,
};
