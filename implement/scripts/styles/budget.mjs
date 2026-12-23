// Budget Scorecard: a civic budget and performance report on one fixed frame. White survey paper and deep teal pages alternate;
// every slide keeps the same kicker row, headline, context line, one content band, takeaway rule and source footer.
// Signature: status shown only as a dot plus a word (green / amber / red), used for status and nothing else.
const S = '[data-style="budget"]';
const TH = (n) => String(n).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const pg = (n) => TH(String(n).padStart(2, "0"));
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>สำนักงานแผนงานและงบประมาณตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${pg(n)} / ๐๙</span></div>`;
const st = (tone, word) => `<span class="bd-st bd-${tone}">${word}</span>`;
const fields = (items) => `<div class="bd-rows">
${items.map((x) => `      <div class="bd-row bd-label" data-animate><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "budget",
  name: "Budget Scorecard",
  category: "government",
  register: "government",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Krub:wght@400;500;600;700&display=swap",
  icons: [["gauge", "regular"]],
  credits: "ภาพ: Sodacan / Wikimedia Commons (CC BY-SA 3.0)",
  routing: {
    useWhen: "A planning or budget office reports spending, indicators and corrective actions to an executive board, with figures that must be read precisely",
    fonts: "Figtree EN · Krub TH",
    grammar: "white survey paper and deep teal pages on one fixed frame, a 4px teal top rule and teal-dash kickers, Thai numerals throughout, big-number scorecard rows with targets, quarter rows, spending rows with hairline share bars, zebra indicator table with a deep teal head row, problem → remedy ruled rows, status only as a dot plus a word (green, amber, red), photo edge panel on the cover, takeaway line with a teal left rule, source footer",
    avoid: "colour-only status, RAG colours used as decoration, tiles or cards, shadows, gradients on surfaces, background grids behind numbers, decorative motion, changing the frame between slides",
  },
  css: String.raw`html${S}{--a1:#0a625b;--a2:#173c38;--a3:#8ea9a4;--grad:linear-gradient(90deg,#0a625b,#0a625b);--bg0:#f8fbf9;--bg1:#ffffff;--ink:#102321;--muted:#465855;--line:#cfdcd8;--glass:#ffffff;--soft:#e3ece9;--ok:#2d7b58;--warn:#8a5d0f;--bad:#a73c3c;--on-a1:#ffffff;--slide-bg:#f8fbf9;--th-ink:#ffffff;--media-r:0px;
  --bd-rule:#0a625b;--bd-acc:#0a625b;--bd-zebra:#e8f0ed;
  --sans:"Figtree","Krub","Leelawadee UI",Tahoma,sans-serif;--display:"Figtree","Krub","Leelawadee UI",sans-serif}
${S} .bg{background:#f8fbf9}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:4px;background:#0a625b;opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f3f8f6;--muted:#c2d6d1;--line:#3d625c;--bd-acc:#7fd3c4;--bd-rule:#7fd3c4;--bd-zebra:transparent;--slide-bg:#173c38}

/* frame: kicker row, headline, context line, one band, takeaway, footer */
${S} .header{min-height:40px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ink);font-size:15px;font-weight:600;letter-spacing:.02em}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--bd-rule);flex:none}
${S} .header .brand{gap:12px}
${S} .header .mark{width:38px;height:38px;border-radius:6px;background:none;border:1px solid var(--bd-rule);color:var(--bd-acc);box-shadow:none}
${S} .header .mark .ph-icon{width:20px;height:20px}
${S} .brand-text strong{font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:13px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h1,${S} h2{font-family:var(--display)}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.36;margin:0;font-weight:700;color:var(--ink)}
${S} .bd-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1060px}
${S} .bd-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .bd-body>*{flex:1}
${S} .bd-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--bd-rule);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--bd-acc)}

/* numbered columns on hairlines */
${S} .bd-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .bd-col{padding:0 26px 6px 28px;border-left:1px solid var(--line)}
${S} .bd-col:first-child{padding-left:0;border-left:0}
${S} .bd-col:last-child{padding-right:0}
${S} .bd-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .bd-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-size:36px;font-weight:700;line-height:1.2;color:var(--bd-acc);font-family:var(--display)}
${S} .bd-no::after{content:"";flex:1;height:1px;background:var(--bd-rule)}
${S} .bd-time .bd-no{display:block;margin-bottom:14px;font-size:34px}
${S} .bd-time .bd-no::after{display:block;margin-top:12px}

/* big numbers */
${S} .bd-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:start}
${S} .bd-body>.bd-stats{align-self:center}
${S} .bd-stat{border-top:1px solid var(--bd-rule);padding-top:20px}
${S} .bd-stat .big-number{display:inline;font-family:var(--display);font-size:68px;font-weight:700;line-height:1.2;color:var(--bd-acc)}
${S} .bd-stat .bd-unit{font-size:24px;font-weight:700;color:var(--bd-acc);margin-left:8px}
${S} .bd-stat h3{margin-top:10px}
${S} .bd-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: number · title · description */
${S} .bd-rows{display:flex;flex-direction:column;width:100%}
${S} .bd-row{flex:1;display:grid;grid-template-columns:var(--cols,9% 38% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .bd-row:last-child{border-bottom:1px solid var(--line)}
${S} .bd-row p{margin:0;font-size:18px;line-height:1.5}
${S} .bd-code{font-family:var(--display);font-size:32px;font-weight:700;color:var(--bd-acc);line-height:1.2}
${S} .bd-code small{font-size:16px;margin-left:6px}
${S} .bd-label{--cols:18% 1fr}
${S} .bd-label h3{font-size:19px;color:var(--bd-acc)}
${S} .bd-label p{color:var(--ink)}
${S} .bd-money{--cols:19% 34% 1fr}
${S} .bd-share{display:block;height:4px;margin-top:10px;background:var(--line)}
${S} .bd-share i{display:block;height:100%;width:var(--w);background:var(--bd-rule)}

/* zebra table with a filled head row */
${S} .table-scroll{height:100%}
${S} .bd-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .bd-table th{background:#173c38;color:#ffffff;font-size:16px;font-weight:700;text-align:left;padding:11px 16px}
${S} .bd-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .bd-table td:first-child{width:34%;font-weight:700}
${S} .bd-table tbody tr:nth-child(odd){background:var(--bd-zebra)}
${S} .bd-st{font-weight:700}
${S} .bd-st::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:50%;background:currentColor;vertical-align:1px}
${S} .bd-ok{color:#22603f}${S} .bd-near{color:#7a520c}${S} .bd-low{color:#962f2f}

/* photo: full-height edge panel with credit */
${S} .slide.bd-photo{padding-right:calc(36% + 52px)}
${S} .bd-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#173c38}
${S} .bd-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .bd-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--bd-rule);z-index:1}
${S} .bd-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(0,0,0,.72)}
${S} .bd-figure .credit a{color:#ffffff}

/* cover and closing */
${S} .slide.bd-cover .content{padding-top:30px}
${S} .bd-cover h1{font-size:56px;line-height:1.26;margin:22px 0 0;font-weight:700;color:var(--ink);max-width:1060px}
${S} .bd-cover h1 em{color:var(--bd-acc)}
${S} .bd-cover .bd-body{align-items:flex-end;margin-bottom:26px}
${S} .bd-cover .bd-row{flex:none}
${S} .bd-emblem{display:grid;place-items:center;width:76px;height:76px;border-radius:6px;border:1px solid var(--bd-rule);color:var(--bd-acc)}
${S} .bd-emblem .ph-icon{width:36px;height:36px}
${S} .bd-contact{display:grid;grid-template-columns:1fr auto;gap:56px;align-items:center;width:100%}
${S} .bd-contact .bd-rows{align-self:stretch}
${S} .bd-contact .qr{width:150px}

/* motion: one short, quiet rise that rests at the final state */
${S} .slide.active [data-animate]{animation-name:bdRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:bdWord;animation-duration:.55s}
@keyframes bdRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes bdWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}
${S} .bd-target{display:block;margin-top:4px;font-size:16px;font-weight:600;color:var(--muted)}
${S} .bd-quarter{--cols:17% 26% 1fr}
${S} .bd-quarter h3 .bd-st{display:block;margin-top:2px;font-size:16px}
${S} .bd-pair{--cols:6% 1fr 1fr}
${S} .bd-pair h3{font-size:19px;line-height:1.45}
${S} .bd-money{--cols:16% 40% 1fr}
${S} .bd-money .bd-code{font-size:28px}
${S} .bd-money h3{font-size:19px}
${S} .bd-money .bd-row,${S} .bd-rows.bd-money>.bd-row{padding:8px 0}
${S} .bd-cover h1{font-size:48px}
${S} .night .bd-ok{color:#8fe0b4}${S} .night .bd-near{color:#f0c46a}${S} .night .bd-low{color:#ff9d92}
@media(max-width:720px){
  ${S} .slide,${S} .slide.bd-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .bd-sub{font-size:17px}
  ${S} .bd-cover h1{font-size:36px}
  ${S} .bd-figure{position:relative;width:auto;height:220px;margin:0 -22px 18px}
  ${S} .bd-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .bd-table{height:auto}
  ${S} .bd-row{flex:none}
  ${S} .bd-cols,${S} .bd-stats{grid-template-columns:1fr;gap:0}
  ${S} .bd-col,${S} .bd-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .bd-no{margin-bottom:10px;font-size:28px}
  ${S} .bd-stat{margin-bottom:22px}
  ${S} .bd-stat .big-number{font-size:48px}
  ${S} .bd-row,${S} .bd-money,${S} .bd-label{grid-template-columns:1fr;gap:4px}
  ${S} .bd-contact{grid-template-columns:1fr;gap:20px}
  ${S} .bd-take{margin:22px 0 14px}
  ${S} .bd-quarter,${S} .bd-pair,${S} .bd-money{grid-template-columns:1fr;gap:4px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;white-space:normal;color:var(--ink)!important}
  html${S}${S} .bd-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active bd-cover bd-photo">
  <figure class="bd-figure"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Government_House_of_Thailand.JPG/1920px-Government_House_of_Thailand.JPG" alt="อาคารทำเนียบรัฐบาลไทย กรุงเทพมหานคร" style="object-position:40% center"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Government_House_of_Thailand.JPG" target="_blank" rel="noopener">ภาพ: Sodacan / Wikimedia Commons (CC BY-SA 3.0)</a></figcaption></figure>
  ${head("รายงานผลการดำเนินงาน", "ปีงบประมาณ พ.ศ. ๒๕๗๐")}
  <div class="content">
    <h1 data-words>ผลการดำเนินงาน<br><em>และการเบิกจ่ายงบประมาณ</em></h1>
    <p class="bd-sub" data-animate>เบิกจ่ายสะสมร้อยละ ๘๖.๘ จากแผนการใช้จ่าย ๔๘๐.๐ ล้านบาท</p>
    <div class="bd-body">${fields([
      ["เสนอ", "คณะกรรมการบริหาร"],
      ["รอบรายงาน", "ไตรมาสที่ ๔ ปีงบประมาณ พ.ศ. ๒๕๗๐"],
      ["หน่วยงาน", "สำนักงานแผนงานและงบประมาณตัวอย่าง"],
    ])}</div>
  </div>
  ${foot("รายงานผลการดำเนินงานและการเบิกจ่ายงบประมาณ", 1)}
</section>

<section class="slide night">
  ${head("สรุปผู้บริหาร", "การเบิกจ่ายสะสม")}
  <div class="content">
    <h2 data-animate>เบิกจ่ายสะสมนำแผนอยู่ ๒.๔ จุด</h2>
    <p class="bd-sub" data-animate>หมวดครุภัณฑ์และระบบดิจิทัลเร่งตัวขึ้นในช่วงไตรมาสสุดท้าย</p>
    <div class="bd-body"><div class="bd-stats" style="--n:3">
      <div class="bd-stat" data-animate><div class="big-number">๘๖.๘</div><span class="bd-unit">%</span><h3>เบิกจ่ายสะสม</h3><p>ณ สิ้นไตรมาสที่ ๔ เทียบแผนสะสมร้อยละ ๘๔.๔</p></div>
      <div class="bd-stat" data-animate><div class="big-number">+๒.๔</div><span class="bd-unit">จุด</span><h3>สูงกว่าแผนสะสม</h3><p>จากการเร่งรัดสัญญาที่ลงนามแล้ว</p></div>
      <div class="bd-stat" data-animate><div class="big-number">๑๘</div><span class="bd-unit">โครงการ</span><h3>สัญญาที่เร่งรัด</h3><p>ลงนามและส่งมอบงวดงานได้ภายในปี</p></div>
    </div></div>
    <div class="bd-take" data-animate>${st("ok", "สูงกว่าเป้าหมาย")} โดยยังต้องติดตามโครงการที่เลื่อนส่งมอบ</div>
  </div>
  ${foot("สรุปผู้บริหาร · หน่วย: ร้อยละ", 2)}
</section>

<section class="slide">
  ${head("ตัวชี้วัดหลัก", "ผลลัพธ์ ๔ มิติ")}
  <div class="content">
    <h2 data-animate>สี่ตัวชี้วัดที่บอกสุขภาพแผนงาน</h2>
    <p class="bd-sub" data-animate>ผ่านเป้าหมายสามมิติ ผลลัพธ์ตามกำหนดเวลายังต่ำกว่าเป้า ๒ จุด</p>
    <div class="bd-body"><div class="bd-stats" style="--n:4">
      <div class="bd-stat" data-animate><div class="big-number">๘๖.๘</div><span class="bd-unit">%</span><h3>การเงิน</h3><p>อัตราการเบิกจ่ายสะสม</p><span class="bd-target">เป้าหมาย ๘๔.๔% · ${st("ok", "ผ่าน")}</span></div>
      <div class="bd-stat" data-animate><div class="big-number">๙๔</div><span class="bd-unit">%</span><h3>ผลผลิต</h3><p>ตัวชี้วัดระดับผลผลิตที่สำเร็จ</p><span class="bd-target">เป้าหมาย ๙๐% · ${st("ok", "ผ่าน")}</span></div>
      <div class="bd-stat" data-animate><div class="big-number">๗๘</div><span class="bd-unit">%</span><h3>ผลลัพธ์</h3><p>โครงการที่ส่งมอบผลลัพธ์ตามกำหนด</p><span class="bd-target">เป้าหมาย ๘๐% · ${st("near", "ใกล้เป้า")}</span></div>
      <div class="bd-stat" data-animate><div class="big-number">๙๑.๒</div><span class="bd-unit">%</span><h3>คุณภาพ</h3><p>ความพึงพอใจของผู้รับบริการ</p><span class="bd-target">เป้าหมาย ๘๕% · ${st("ok", "ผ่าน")}</span></div>
    </div></div>
    <div class="bd-take" data-animate>ผลผลิตสูงกว่าผลลัพธ์ ๑๖ จุด เพราะบางโครงการยังรอผลหลังส่งมอบ</div>
  </div>
  ${foot("ตัวชี้วัดหลัก · มิติการเงิน ผลผลิต ผลลัพธ์ และคุณภาพ", 3)}
</section>

<section class="slide">
  ${head("แนวโน้มรายไตรมาส", "แผนเทียบผลเบิกจ่าย")}
  <div class="content">
    <h2 data-animate>ต่ำกว่าแผนในไตรมาสแรก แล้วนำแผนจนปิดปี</h2>
    <p class="bd-sub" data-animate>อัตราเบิกจ่ายสะสม ณ สิ้นแต่ละไตรมาส เทียบกับแผนการใช้จ่าย</p>
    <div class="bd-body"><div class="bd-rows">
      <div class="bd-row bd-quarter" data-animate><div class="bd-code">๗๑.๕<small>%</small></div><h3>ไตรมาส ๑ ${st("low", "ต้องเร่งรัด")}</h3><p>ต่ำกว่าแผน ๒.๒ จุด จากการเลื่อนลงนามสัญญาระบบสารสนเทศ</p></div>
      <div class="bd-row bd-quarter" data-animate><div class="bd-code">๗๗.๘<small>%</small></div><h3>ไตรมาส ๒ ${st("ok", "ตามเป้าหมาย")}</h3><p>สูงกว่าแผน ๐.๖ จุด หลังลงนามสัญญาครุภัณฑ์ส่วนใหญ่แล้ว</p></div>
      <div class="bd-row bd-quarter" data-animate><div class="bd-code">๘๒.๒<small>%</small></div><h3>ไตรมาส ๓ ${st("ok", "สูงกว่าเป้าหมาย")}</h3><p>สูงกว่าแผน ๑.๘ จุด แต่ต้องติดตามการส่งมอบงวดสุดท้าย</p></div>
      <div class="bd-row bd-quarter" data-animate><div class="bd-code">๘๖.๘<small>%</small></div><h3>ไตรมาส ๔ ${st("ok", "สูงกว่าเป้าหมาย")}</h3><p>ปิดปีสูงกว่าแผน ๒.๔ จุด มีเงินเหลือจากโครงการที่เลื่อนส่งมอบ</p></div>
    </div></div>
  </div>
  ${foot("แนวโน้มรายไตรมาส · หน่วย: ร้อยละของแผนการใช้จ่าย", 4)}
</section>

<section class="slide night">
  ${head("การใช้จ่ายตามแผนงาน", "ภาพรวม ๖ แผนงาน")}
  <div class="content">
    <h2 data-animate>สองแผนงานหลักใช้จ่ายเกินกึ่งหนึ่ง</h2>
    <p class="bd-sub" data-animate>รวมแผนการใช้จ่าย ๔๘๐.๐ ล้านบาท สองแผนงานหลักคิดเป็นร้อยละ ๕๖.๗</p>
    <div class="bd-body"><div class="bd-rows bd-money">
      <div class="bd-row" data-animate><div class="bd-code">๑๔๘.๒</div><div><h3>บริการภาครัฐจุดเดียว</h3><span class="bd-share"><i style="--w:100%"></i></span></div><p>แผนงานหลัก ร้อยละ ๓๐.๙</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๑๒๔.๐</div><div><h3>ระบบข้อมูลและดิจิทัล</h3><span class="bd-share"><i style="--w:84%"></i></span></div><p>แผนงานหลัก ร้อยละ ๒๕.๘</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๗๙.๖</div><div><h3>พัฒนาบุคลากร</h3><span class="bd-share"><i style="--w:54%"></i></span></div><p>ร้อยละ ๑๖.๖</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๕๘.๒</div><div><h3>ติดตามและประเมินผล</h3><span class="bd-share"><i style="--w:39%"></i></span></div><p>ร้อยละ ๑๒.๑</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๔๖.๐</div><div><h3>บริหารสำนักงาน</h3><span class="bd-share"><i style="--w:31%"></i></span></div><p>ร้อยละ ๙.๖</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๒๔.๐</div><div><h3>สำรองงบประมาณ</h3><span class="bd-share"><i style="--w:16%"></i></span></div><p>ร้อยละ ๕.๐</p></div>
    </div></div>
  </div>
  ${foot("การใช้จ่ายตามแผนงาน · หน่วย: ล้านบาท", 5)}
</section>

<section class="slide">
  ${head("ตารางตัวชี้วัด", "สถานะ ณ สิ้นปีงบประมาณ")}
  <div class="content">
    <h2 data-animate>เป้าหมายที่ผ่าน และจุดที่ต้องแก้ไข</h2>
    <p class="bd-sub" data-animate>อ่านสถานะร่วมกับตัวเลขและคำอธิบายเสมอ</p>
    <div class="bd-body" data-animate><div class="table-scroll" style="width:100%"><table class="bd-table">
      <thead><tr><th>ตัวชี้วัด</th><th>เป้าหมาย</th><th>ผล</th><th>สถานะ</th></tr></thead>
      <tbody>
        <tr><td>อัตราการเบิกจ่ายสะสม</td><td>ร้อยละ ๘๔.๔</td><td>ร้อยละ ๘๖.๘</td><td>${st("ok", "สูงกว่าเป้า")}</td></tr>
        <tr><td>ผลผลิตตามแผนงาน</td><td>ร้อยละ ๙๐</td><td>ร้อยละ ๙๔</td><td>${st("ok", "บรรลุเป้า")}</td></tr>
        <tr><td>ผลลัพธ์ตามกำหนดเวลา</td><td>ร้อยละ ๘๐</td><td>ร้อยละ ๗๘</td><td>${st("near", "ใกล้เป้า")}</td></tr>
        <tr><td>ความพึงพอใจผู้รับบริการ</td><td>ร้อยละ ๘๕</td><td>ร้อยละ ๙๑.๒</td><td>${st("ok", "บรรลุเป้า")}</td></tr>
        <tr><td>การปิดข้อทักท้วงผู้ตรวจสอบ</td><td>ร้อยละ ๑๐๐</td><td>ร้อยละ ๖๘</td><td>${st("low", "ต่ำกว่าเป้า")}</td></tr>
      </tbody>
    </table></div></div>
    <div class="bd-take" data-animate>ข้อทักท้วงคงค้าง ๙ จาก ๒๘ เรื่อง ต้องกำหนดเจ้าภาพและวันแล้วเสร็จรายเรื่อง</div>
  </div>
  ${foot("ตารางตัวชี้วัด · ผ่านเป้าหมายหลัก ๓ จาก ๕ ด้าน", 6)}
</section>

<section class="slide night">
  ${head("ติดตามผลลัพธ์", "ผลผลิตไม่เท่ากับผลลัพธ์")}
  <div class="content">
    <h2 data-animate>ส่งมอบครบแล้ว ยังต้องวัดผลต่ออีก ๖ เดือน</h2>
    <p class="bd-sub" data-animate>ตัวเลขผลผลิตที่สูงต้องอ่านคู่กับกำหนดเวลาและหลักฐานที่เกิดกับผู้รับบริการ</p>
    <div class="bd-body"><div class="bd-cols bd-time" style="--n:3">
      <div class="bd-col" data-animate><div class="bd-no">เดือนที่ ๐</div><h3>ส่งมอบและปิดกิจกรรม</h3><p>บันทึกผลผลิต ค่าตั้งต้น และผู้รับผิดชอบติดตามของแต่ละโครงการ</p></div>
      <div class="bd-col" data-animate><div class="bd-no">เดือนที่ ๓</div><h3>ทบทวนผลลัพธ์</h3><p>เทียบการเปลี่ยนแปลงกับค่าตั้งต้น และแก้จุดที่ยังไม่เกิดผล</p></div>
      <div class="bd-col" data-animate><div class="bd-no">เดือนที่ ๖</div><h3>ประเมินผลลัพธ์</h3><p>รายงานผลต่อคณะกรรมการ และใช้ประกอบการจัดทำแผนปีถัดไป</p></div>
    </div></div>
    <div class="bd-take" data-animate>ผลลัพธ์ตามกำหนดเวลาร้อยละ ๗๘ · คุณภาพบริการร้อยละ ๙๑.๒</div>
  </div>
  ${foot("ตัวชี้วัดเชิงผลลัพธ์ · จุดติดตามผลหลังส่งมอบ", 7)}
</section>

<section class="slide">
  ${head("ปัญหาอุปสรรค", "แนวทางแก้ไข")}
  <div class="content">
    <h2 data-animate>ปัญหาที่พบ และมาตรการแก้ไขคู่กัน</h2>
    <p class="bd-sub" data-animate>ทุกรายการติดตามความคืบหน้าในรอบรายงานถัดไป</p>
    <div class="bd-body"><div class="bd-rows">
      <div class="bd-row bd-pair" data-animate><div class="bd-code">๑</div><h3>สัญญาระบบสารสนเทศล่าช้า เสี่ยงต่อกำหนดส่งมอบ</h3><p>ตั้งคณะติดตามสัญญารายสัปดาห์ และกำหนดแผนสำรองสำหรับระบบสำคัญ</p></div>
      <div class="bd-row bd-pair" data-animate><div class="bd-code">๒</div><h3>ข้อมูลผลลัพธ์หลังส่งมอบยังไม่ครบตามระยะติดตาม</h3><p>กำหนดจุดติดตามผล ๓ และ ๖ เดือน พร้อมตัวชี้วัดและผู้รับผิดชอบ</p></div>
      <div class="bd-row bd-pair" data-animate><div class="bd-code">๓</div><h3>ข้อทักท้วงคงค้างไม่มีกำหนดปิดรายเรื่อง</h3><p>จัดทำทะเบียนปิดข้อทักท้วงรายข้อ กำหนดวันแล้วเสร็จและผู้บริหารเจ้าภาพ</p></div>
    </div></div>
    <div class="bd-take" data-animate>ซ้าย: ปัญหาอุปสรรค · ขวา: แนวทางแก้ไข</div>
  </div>
  ${foot("ปัญหาอุปสรรค · แนวทางแก้ไข · ติดตามรายไตรมาส", 8)}
</section>

<section class="slide night">
  ${head("ปิดรายงาน", "ข้อสั่งการที่ขอ")}
  <div class="content">
    <h2 data-animate>ขับเคลื่อนปีถัดไปจากหลักฐานชุดนี้</h2>
    <p class="bd-sub" data-animate>ขอรับข้อสั่งการเพื่อปิดประเด็นสำคัญก่อนจัดทำแผนปีงบประมาณถัดไป</p>
    <div class="bd-body"><div class="bd-rows">
      <div class="bd-row" data-animate><div class="bd-code">๑</div><h3>จัดทำแผนปิดข้อทักท้วง</h3><p>ให้หน่วยงานจัดทำแผนปิดข้อทักท้วงภายใน ๓๐ วัน</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๒</div><h3>อนุมัติกลไกติดตามผล</h3><p>ติดตามผล ๓ และ ๖ เดือนสำหรับทุกโครงการ</p></div>
      <div class="bd-row" data-animate><div class="bd-code">๓</div><h3>รายงานต่อคณะกรรมการ</h3><p>รายงานความคืบหน้าทุกไตรมาส</p></div>
    </div></div>
    <div class="bd-take" data-animate>จึงเรียนมาเพื่อโปรดพิจารณา</div>
  </div>
  ${foot("ติดต่อ ๐ ๒๐๐๐ ๐๐๐๐ ต่อ ๑๒๓๔ · รายงานผลการดำเนินงาน ปีงบประมาณ พ.ศ. ๒๕๗๐", 9)}
</section>
`,
};
