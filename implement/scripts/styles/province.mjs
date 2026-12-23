// Provincial Plan: a provincial five-year development plan on one fixed frame. Rice-paper cream and forest pages alternate;
// every slide keeps the same kicker row, headline, context line, one content band, takeaway rule and plan footer.
// Signature: a three-colour woven band (forest, rice gold, terracotta) along the top edge, and countryside photos as edge panels.
const S = '[data-style="province"]';
const TH = (n) => String(n).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const pg = (n) => TH(String(n).padStart(2, "0"));
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>สำนักงานพัฒนาจังหวัดตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${pg(n)} / ๐๙</span></div>`;
const photo = (src, alt, credit, href, pos = "center") => `<figure class="pv-figure"><img src="${src}" alt="${alt}" loading="lazy" style="object-position:${pos}"><figcaption class="credit"><a href="${href}" target="_blank" rel="noopener">ภาพ: ${credit}</a></figcaption></figure>`;
const rows = (items) => `<div class="pv-rows">
${items.map((x) => `      <div class="pv-row" data-animate><div class="pv-code">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;
const fields = (items) => `<div class="pv-rows">
${items.map((x) => `      <div class="pv-row pv-label" data-animate><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "province",
  name: "Provincial Plan",
  category: "government",
  register: "government",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Bai+Jamjuree:wght@400;500;600;700&display=swap",
  icons: [["mountains", "regular"]],
  credits: "ภาพ: Earng.oi / Wikimedia Commons (CC BY-SA 4.0); Eerin25 / Wikimedia Commons (CC0 1.0); Narongchaiv / Wikimedia Commons (CC BY-SA 4.0); Vyacheslav Argenberg / Wikimedia Commons (CC BY 4.0); Setawut / Wikimedia Commons (CC BY 4.0)",
  routing: {
    useWhen: "A province, district or local development office presents a multi-year area plan, pilot projects by district, budget by strategy, and a call for community participation",
    fonts: "Albert Sans EN · Bai Jamjuree TH",
    grammar: "rice-paper cream and forest pages on one fixed frame, a three-colour woven band (forest, rice gold, terracotta) along the top edge, gold-dash kickers, Thai numerals throughout, countryside photography as full-height edge panels with credits, four development pillars on hairline columns, district project zebra table with a forest head row, growth-engine and budget rows with hairline share bars, five-year timeline columns, takeaway line with a gold left rule, plan footer",
    avoid: "map art behind copy, small framed photos or mosaics, cards, shadows, gradients on surfaces, animated woven bands, sales language, changing the frame between slides",
  },
  css: String.raw`html${S}{--a1:#1e523a;--a2:#c4933f;--a3:#b45d3d;--grad:linear-gradient(90deg,#1e523a,#c4933f);--bg0:#f7f0dd;--bg1:#fbf6e8;--ink:#183026;--muted:#4f5f54;--line:#d6c9a8;--glass:#fbf6e8;--soft:#ece2c8;--on-a1:#ffffff;--slide-bg:#f7f0dd;--th-ink:#ffffff;--media-r:0px;
  --pv-rule:#c4933f;--pv-acc:#1e523a;--pv-zebra:#eee4cb;
  --sans:"Albert Sans","Bai Jamjuree","Leelawadee UI",Tahoma,sans-serif;--display:"Albert Sans","Bai Jamjuree","Leelawadee UI",sans-serif}
${S} .bg{background:#f7f0dd}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:5px;background:linear-gradient(90deg,#1e523a 0 34%,#c4933f 34% 67%,#b45d3d 67%);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f7f0dd;--muted:#cfd8c8;--line:#3f604d;--pv-acc:#e2b763;--pv-rule:#e2b763;--pv-zebra:transparent;--slide-bg:#173a2a}

/* frame: kicker row, headline, context line, one band, takeaway, footer */
${S} .header{min-height:40px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ink);font-size:15px;font-weight:600;letter-spacing:.02em}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--pv-rule);flex:none}
${S} .header .brand{gap:12px}
${S} .header .mark{width:38px;min-width:0;height:38px;border-radius:50%;background:none;border:1px solid var(--pv-rule);color:var(--pv-acc);box-shadow:none}
${S} .header .mark .ph-icon{width:20px;height:20px}
${S} .brand-text strong{font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:13px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h1,${S} h2{font-family:var(--display)}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.36;margin:0;font-weight:700;color:var(--ink)}
${S} .pv-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1060px}
${S} .pv-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .pv-body>*{flex:1}
${S} .pv-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--pv-rule);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--pv-acc)}

/* numbered columns on hairlines */
${S} .pv-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .pv-col{padding:0 26px 6px 28px;border-left:1px solid var(--line)}
${S} .pv-col:first-child{padding-left:0;border-left:0}
${S} .pv-col:last-child{padding-right:0}
${S} .pv-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .pv-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-size:36px;font-weight:700;line-height:1.2;color:var(--pv-acc);font-family:var(--display)}
${S} .pv-no::after{content:"";flex:1;height:1px;background:var(--pv-rule)}
${S} .pv-time .pv-no{display:block;margin-bottom:14px;font-size:34px}
${S} .pv-time .pv-no::after{display:block;margin-top:12px}

/* big numbers */
${S} .pv-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:start}
${S} .pv-body>.pv-stats{align-self:center}
${S} .pv-stat{border-top:1px solid var(--pv-rule);padding-top:20px}
${S} .pv-stat .big-number{display:inline;font-family:var(--display);font-size:68px;font-weight:700;line-height:1.2;color:var(--pv-acc)}
${S} .pv-stat .pv-unit{font-size:24px;font-weight:700;color:var(--pv-acc);margin-left:8px}
${S} .pv-stat h3{margin-top:10px}
${S} .pv-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: number · title · description */
${S} .pv-rows{display:flex;flex-direction:column;width:100%}
${S} .pv-row{flex:1;display:grid;grid-template-columns:var(--cols,9% 38% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .pv-row:last-child{border-bottom:1px solid var(--line)}
${S} .pv-row p{margin:0;font-size:18px;line-height:1.5}
${S} .pv-code{font-family:var(--display);font-size:32px;font-weight:700;color:var(--pv-acc);line-height:1.2}
${S} .pv-code small{font-size:16px;margin-left:6px}
${S} .pv-label{--cols:18% 1fr}
${S} .pv-label h3{font-size:19px;color:var(--pv-acc)}
${S} .pv-label p{color:var(--ink)}
${S} .pv-money{--cols:19% 34% 1fr}
${S} .pv-share{display:block;height:4px;margin-top:10px;background:var(--line)}
${S} .pv-share i{display:block;height:100%;width:var(--w);background:var(--pv-rule)}

/* zebra table with a filled head row */
${S} .table-scroll{height:100%}
${S} .pv-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .pv-table th{background:#1e523a;color:#ffffff;font-size:16px;font-weight:700;text-align:left;padding:11px 16px}
${S} .pv-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .pv-table td:first-child{width:34%;font-weight:700}
${S} .pv-table tbody tr:nth-child(odd){background:var(--pv-zebra)}
${S} .pv-st{font-weight:700}
${S} .pv-st::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:50%;background:currentColor;vertical-align:1px}
${S} .pv-ok{color:#22603f}${S} .pv-near{color:#7a520c}${S} .pv-low{color:#962f2f}

/* photo: full-height edge panel with credit */
${S} .slide.pv-photo{padding-right:calc(36% + 52px)}
${S} .pv-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#173a2a}
${S} .pv-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .pv-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--pv-rule);z-index:1}
${S} .pv-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(0,0,0,.72)}
${S} .pv-figure .credit a{color:#ffffff}

/* cover and closing */
${S} .slide.pv-cover .content{padding-top:30px}
${S} .pv-cover h1{font-size:56px;line-height:1.26;margin:22px 0 0;font-weight:700;color:var(--ink);max-width:1060px}
${S} .pv-cover h1 em{color:var(--pv-acc)}
${S} .pv-cover .pv-body{align-items:flex-end;margin-bottom:26px}
${S} .pv-cover .pv-row{flex:none}
${S} .pv-emblem{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;border:1px solid var(--pv-rule);color:var(--pv-acc)}
${S} .pv-emblem .ph-icon{width:36px;height:36px}
${S} .pv-contact{display:grid;grid-template-columns:1fr auto;gap:56px;align-items:center;width:100%}
${S} .pv-contact .pv-rows{align-self:stretch}
${S} .pv-contact .qr{width:150px}

/* motion: one short, quiet rise that rests at the final state */
${S} .slide.active [data-animate]{animation-name:pvRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:pvWord;animation-duration:.55s}
@keyframes pvRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes pvWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}
${S} .pv-dist{--cols:16% 38% 1fr}
${S} .pv-cover h1{font-size:46px}
${S} .pv-engine .pv-row{--cols:17% 33% 1fr}
${S} .pv-dist .pv-code{font-size:28px}
${S} .pv-money{--cols:18% 44% 1fr}
${S} .pv-money .pv-code{font-size:30px}
${S} .pv-time .pv-col{padding-left:22px;padding-right:18px}
${S} .pv-time .pv-col:first-child{padding-left:0}
${S} .pv-time h3{font-size:20px}
${S} .pv-time .pv-col p{font-size:17px}
@media(max-width:720px){
  ${S} .slide,${S} .slide.pv-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .pv-sub{font-size:17px}
  ${S} .pv-cover h1{font-size:36px}
  ${S} .pv-figure{position:relative;width:auto;height:220px;margin:0 -22px 18px}
  ${S} .pv-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .pv-table{height:auto}
  ${S} .pv-row{flex:none}
  ${S} .pv-cols,${S} .pv-stats{grid-template-columns:1fr;gap:0}
  ${S} .pv-col,${S} .pv-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .pv-no{margin-bottom:10px;font-size:28px}
  ${S} .pv-stat{margin-bottom:22px}
  ${S} .pv-stat .big-number{font-size:48px}
  ${S} .pv-row,${S} .pv-money,${S} .pv-label{grid-template-columns:1fr;gap:4px}
  ${S} .pv-contact{grid-template-columns:1fr;gap:20px}
  ${S} .pv-take{margin:22px 0 14px}
  ${S} .pv-dist,${S} .pv-engine .pv-row{grid-template-columns:1fr;gap:4px}
  ${S} .pv-time .pv-col,${S} .pv-time .pv-col:first-child{padding:16px 0}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;white-space:normal;color:var(--ink)!important}
  html${S}${S} .pv-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active pv-cover pv-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/A_grass_field_or_rice_fields_during_sunrise_with_a_tree_background_in_Thailand.jpg/1280px-A_grass_field_or_rice_fields_during_sunrise_with_a_tree_background_in_Thailand.jpg", "ทุ่งนาและต้นไม้ในยามพระอาทิตย์ขึ้นในประเทศไทย", "Earng.oi / Wikimedia Commons (CC BY-SA 4.0)", "https://commons.wikimedia.org/wiki/File:A_grass_field_or_rice_fields_during_sunrise_with_a_tree_background_in_Thailand.jpg", "55% center")}
  ${head("แผนพัฒนาจังหวัด ๕ ปี", "จังหวัดตัวอย่าง")}
  <div class="content">
    <h1 data-words>เกษตรยั่งยืน <span class="nobr">เมืองน่าอยู่</span><br><em>ชุมชนอยู่ร่วมกับธรรมชาติ</em></h1>
    <p class="pv-sub" data-animate>แผนพัฒนาจังหวัดตัวอย่าง พ.ศ. ๒๕๗๐–๒๕๗๔</p>
    <div class="pv-body">${fields([
      ["วิสัยทัศน์", "เศรษฐกิจฐานรากโตด้วยเกษตรมูลค่าสูง และทุกอำเภอได้ประโยชน์อย่างเป็นธรรม"],
      ["ระยะเวลา", "๕ ปี จากศักยภาพสู่ผลลัพธ์"],
      ["สถานะ", "ฉบับรับฟังความคิดเห็น"],
    ])}</div>
  </div>
  ${foot("แผนพัฒนาจังหวัดตัวอย่าง ๕ ปี · ฉบับรับฟังความคิดเห็น", 1)}
</section>

<section class="slide night pv-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Rice_paddy_in_Thailand.jpg/1280px-Rice_paddy_in_Thailand.jpg", "ทุ่งนาและสะพานไม้ไผ่ในภาคเหนือของประเทศไทย", "Eerin25 / Wikimedia Commons (CC0 1.0)", "https://commons.wikimedia.org/wiki/File:Rice_paddy_in_Thailand.jpg")}
  ${head("ระเบียบวาระ", "โครงสร้างการนำเสนอ")}
  <div class="content">
    <h2 data-animate>สี่วาระ จากภาพใหญ่<br>สู่พื้นที่จริง</h2>
    <p class="pv-sub" data-animate>เส้นทางจากวิสัยทัศน์สู่โครงการรายอำเภอ</p>
    <div class="pv-body">${rows([
      ["๑", "สถานการณ์และศักยภาพ", "ฐานเศรษฐกิจ ทรัพยากร และความท้าทายเชิงพื้นที่"],
      ["๒", "ประเด็นการพัฒนา", "สี่เสาหลัก เกษตร ท่องเที่ยว โครงสร้างพื้นฐาน คุณภาพชีวิต"],
      ["๓", "โครงการเชิงพื้นที่", "โครงการนำร่องรายอำเภอและตัวชี้วัดร่วม"],
      ["๔", "งบประมาณและกลไก", "การจัดสรรงบ การติดตาม และการมีส่วนร่วมของชุมชน"],
    ])}</div>
  </div>
  ${foot("ระเบียบวาระ · แผนพัฒนาจังหวัด ๕ ปี", 2)}
</section>

<section class="slide">
  ${head("ประเด็นการพัฒนา", "๔ เสาหลัก · ๑ ทิศทาง")}
  <div class="content">
    <h2 data-animate>สี่เสาหลักที่ต้องเดินไปพร้อมกัน</h2>
    <p class="pv-sub" data-animate>ทุกเสาหลักมีตัวชี้วัดของตนเอง และวัดผลร่วมกันทุกปี</p>
    <div class="pv-body"><div class="pv-cols" style="--n:4">
      <div class="pv-col" data-animate><div class="pv-no">๑</div><h3>เกษตรมูลค่าสูง</h3><p>มาตรฐาน การแปรรูป และตลาดกลางจังหวัด ให้เกษตรกรขายได้ราคาเป็นธรรม</p><p><em>รายได้เกษตรกร +๑๕%</em></p></div>
      <div class="pv-col" data-animate><div class="pv-no">๒</div><h3>ท่องเที่ยวชุมชน</h3><p>เส้นทางธรรมชาติและงานประเพณีท้องถิ่นที่ชุมชนร่วมบริหาร</p><p><em>๑๒ เส้นทางนำร่อง</em></p></div>
      <div class="pv-col" data-animate><div class="pv-no">๓</div><h3>โครงสร้างพื้นฐาน</h3><p>ถนน ระบบน้ำ และโลจิสติกส์ที่เชื่อมพื้นที่การผลิต</p><p><em>๔ โครงการหลัก</em></p></div>
      <div class="pv-col" data-animate><div class="pv-no">๔</div><h3>คุณภาพชีวิต</h3><p>สาธารณสุข การศึกษา และพื้นที่สีเขียวที่เข้าถึงได้</p><p><em>๑๘ ตำบลนำร่อง</em></p></div>
    </div></div>
    <div class="pv-take" data-animate>เป้าหมายร่วม: รายได้เกษตรกรเพิ่มขึ้นร้อยละ ๑๕ ภายในปี ๒๕๗๔</div>
  </div>
  ${foot("ประเด็นการพัฒนา ๔ ด้าน · กรอบแผนพัฒนา ๕ ปี", 3)}
</section>

<section class="slide">
  ${head("โครงการเชิงพื้นที่", "๔ อำเภอ · ๔ โครงการนำร่อง")}
  <div class="content">
    <h2 data-animate>แผนพัฒนาตามบริบทของแต่ละอำเภอ</h2>
    <p class="pv-sub" data-animate>ชื่ออำเภอและโครงการเป็นข้อมูลสมมติสำหรับแม่แบบ</p>
    <div class="pv-body" data-animate><div class="table-scroll" style="width:100%"><table class="pv-table">
      <thead><tr><th>อำเภอ</th><th>โครงการนำร่อง</th><th>งบประมาณ</th><th>เป้าหมาย</th></tr></thead>
      <tbody>
        <tr><td>๑ ทุ่งทอง</td><td>ศูนย์รวบรวมและคัดเกรดผลผลิตชุมชน</td><td>๑๒๐ ล้านบาท</td><td>เกษตรกร ๘๐๐ ราย</td></tr>
        <tr><td>๒ ป่าโปร่ง</td><td>เส้นทางท่องเที่ยวเชิงนิเวศเชื่อมชุมชน</td><td>๘๕ ล้านบาท</td><td>ผู้เยี่ยมชม ๑๒๐,๐๐๐ คนต่อปี</td></tr>
        <tr><td>๓ เวียงนา</td><td>ระบบน้ำเพื่อเกษตรและคลองส่งน้ำย่อย</td><td>๑๘๐ ล้านบาท</td><td>พื้นที่เกษตร ๑๘,๐๐๐ ไร่</td></tr>
        <tr><td>๔ หลักชัย</td><td>ตลาดกลางและระบบโลจิสติกส์ชุมชน</td><td>๙๕ ล้านบาท</td><td>เชื่อมผลผลิตสู่ตลาดภูมิภาค</td></tr>
      </tbody>
    </table></div></div>
    <div class="pv-take" data-animate>สี่โครงการนำร่องรวม ๔๘๐ ล้านบาท เริ่มในอำเภอที่ชุมชนพร้อม</div>
  </div>
  ${foot("โครงการเชิงพื้นที่ · ข้อมูลสมมติ", 4)}
</section>

<section class="slide night pv-photo">
  ${photo("https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Chanthabun_Waterfront.jpg/1280px-Chanthabun_Waterfront.jpg", "บ้านเรือนชุมชนริมน้ำจันทบูร จังหวัดจันทบุรี", "Narongchaiv / Wikimedia Commons (CC BY-SA 4.0)", "https://commons.wikimedia.org/wiki/File:Chanthabun_Waterfront.jpg", "42% center")}
  ${head("ศักยภาพเศรษฐกิจ", "อัตราการเติบโตของจังหวัด")}
  <div class="content">
    <h2 data-animate>การเติบโตต้องกระจาย<br>ถึงฐานราก</h2>
    <p class="pv-sub" data-animate>เป้าหมาย GPP เฉลี่ย ๔.๒% ต่อปี มาจากสามเครื่องยนต์หลัก</p>
    <div class="pv-body pv-engine">${rows([
      ["๑.๘%", "เกษตรแปรรูป", "สินค้าชุมชนที่ผ่านมาตรฐานและขายผ่านตลาดกลาง"],
      ["๑.๔%", "ท่องเที่ยวเชิงนิเวศ", "เส้นทางธรรมชาติและวัฒนธรรมที่ชุมชนบริหาร"],
      ["๑.๐%", "ตลาดและโลจิสติกส์", "ตลาดกลางจังหวัดและระบบขนส่งผลผลิต"],
    ])}</div>
    <div class="pv-take" data-animate>ให้ภาคเกษตรและบริการชุมชนได้ผลตอบแทนสูงขึ้น</div>
  </div>
  ${foot("ศักยภาพเศรษฐกิจ · ตัวเลขสมมติ", 5)}
</section>

<section class="slide">
  ${head("เส้นทาง ๕ ปี", "จากฐานรากสู่การขยายผล")}
  <div class="content">
    <h2 data-animate>ห้าปีที่มีลำดับ ไม่ใช่เร่งทุกอย่างพร้อมกัน</h2>
    <p class="pv-sub" data-animate>แต่ละปีส่งต่อผลให้ปีถัดไป และวัดผลด้วยตัวชี้วัดเดียวกัน</p>
    <div class="pv-body"><div class="pv-cols pv-time" style="--n:5">
      <div class="pv-col" data-animate><div class="pv-no">๒๕๗๐</div><h3>วางฐานข้อมูล</h3><p>ทะเบียนโครงการและมาตรฐานชุมชน</p></div>
      <div class="pv-col" data-animate><div class="pv-no">๒๕๗๑</div><h3>นำร่อง ๔ อำเภอ</h3><p>เปิดศูนย์ผลผลิต เส้นทาง และตลาดกลาง</p></div>
      <div class="pv-col" data-animate><div class="pv-no">๒๕๗๒</div><h3>เชื่อมระบบจังหวัด</h3><p>บูรณาการข้อมูล งบประมาณ และการตลาด</p></div>
      <div class="pv-col" data-animate><div class="pv-no">๒๕๗๓</div><h3>ขยายผล</h3><p>เพิ่มพื้นที่และสินค้าที่ผ่านมาตรฐาน</p></div>
      <div class="pv-col" data-animate><div class="pv-no">๒๕๗๔</div><h3>ประเมินและส่งต่อ</h3><p>สรุปผลลัพธ์และจัดทำแผนรุ่นถัดไป</p></div>
    </div></div>
    <div class="pv-take" data-animate>ห้าปีแห่งการเรียนรู้ และขยายผลอย่างมีหลักฐาน</div>
  </div>
  ${foot("เส้นทาง ๕ ปี · พ.ศ. ๒๕๗๐–๒๕๗๔", 6)}
</section>

<section class="slide night">
  ${head("กรอบงบประมาณ", "การจัดสรรตามประเด็นการพัฒนา")}
  <div class="content">
    <h2 data-animate>งบประมาณ ๒,๔๘๐ ล้านบาท ตามสี่ประเด็นการพัฒนา</h2>
    <p class="pv-sub" data-animate>ร้อยละ ๓๕ เพื่อเกษตรและตลาดชุมชน</p>
    <div class="pv-body"><div class="pv-rows">
      <div class="pv-row pv-money" data-animate><div class="pv-code">๘๖๐</div><div><h3>เกษตรมูลค่าสูงและตลาดชุมชน</h3><span class="pv-share"><i style="--w:100%"></i></span></div><p>ร้อยละ ๓๔.๗</p></div>
      <div class="pv-row pv-money" data-animate><div class="pv-code">๖๒๐</div><div><h3>ท่องเที่ยวและเศรษฐกิจสร้างสรรค์</h3><span class="pv-share"><i style="--w:72%"></i></span></div><p>ร้อยละ ๒๕.๐</p></div>
      <div class="pv-row pv-money" data-animate><div class="pv-code">๕๒๐</div><div><h3>โครงสร้างพื้นฐานและน้ำ</h3><span class="pv-share"><i style="--w:60%"></i></span></div><p>ร้อยละ ๒๑.๐</p></div>
      <div class="pv-row pv-money" data-animate><div class="pv-code">๔๘๐</div><div><h3>คุณภาพชีวิตและสิ่งแวดล้อม</h3><span class="pv-share"><i style="--w:56%"></i></span></div><p>ร้อยละ ๑๙.๔</p></div>
    </div></div>
    <div class="pv-take" data-animate>งบประมาณต้องเห็นทั้งโครงการและผลลัพธ์</div>
  </div>
  ${foot("กรอบงบประมาณ ๕ ปี · หน่วย: ล้านบาท · ตัวเลขสมมติ", 7)}
</section>

<section class="slide pv-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Thai_Rural_Road_CM_3029.jpg/1280px-Thai_Rural_Road_CM_3029.jpg", "ถนนชนบทและพืชสวนในภาคเหนือของประเทศไทย", "Setawut / Wikimedia Commons (CC BY 4.0)", "https://commons.wikimedia.org/wiki/File:Thai_Rural_Road_CM_3029.jpg")}
  ${head("จากแผนสู่การลงมือ", "ข้อเสนอ")}
  <div class="content">
    <h2 data-animate>เริ่มจากสิ่งที่พร้อม<br>และวัดผลได้จริง</h2>
    <p class="pv-sub" data-animate>ร่วมจัดทำรายละเอียดก่อนนำเข้าสู่กระบวนการอนุมัติตามลำดับ</p>
    <div class="pv-body">${rows([
      ["๑", "ตั้งคณะทำงานบูรณาการ", "ระดับจังหวัด ภายใน ๓๐ วัน"],
      ["๒", "จัดทำรายละเอียดโครงการ", "๔ โครงการนำร่องและตัวชี้วัดพื้นที่"],
      ["๓", "รับฟังความคิดเห็นชุมชน", "ก่อนจัดทำคำของบประมาณ"],
    ])}</div>
    <div class="pv-take" data-animate>จึงเรียนมาเพื่อโปรดพิจารณา</div>
  </div>
  ${foot("ข้อเสนอ · เอกสารฉบับรับฟังความคิดเห็น", 8)}
</section>

<section class="slide night pv-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Doi_Inthanon%2C_View_of_the_mountains%2C_Thailand.jpg/1280px-Doi_Inthanon%2C_View_of_the_mountains%2C_Thailand.jpg", "ทิวเขาดอยอินทนนท์ในประเทศไทย", "Vyacheslav Argenberg / Wikimedia Commons (CC BY 4.0)", "https://commons.wikimedia.org/wiki/File:Doi_Inthanon%2C_View_of_the_mountains%2C_Thailand.jpg")}
  ${head("ช่องทางประสานงาน", "ติดต่อ")}
  <div class="content">
    <h2 data-animate>ร่วมให้ความเห็นต่อแผนพัฒนาจังหวัด</h2>
    <p class="pv-sub" data-animate>ส่งความเห็นได้ตลอดช่วงรับฟังความคิดเห็น</p>
    <div class="pv-body">${fields([
      ["หน่วยงาน", "สำนักงานพัฒนาจังหวัดตัวอย่าง · กองยุทธศาสตร์และแผนงาน"],
      ["โทรศัพท์", "๐ ๕๐๐๐ ๐๐๐๐ ต่อ ๑๒๓๔"],
      ["อีเมล", "yutthasat@example.go.th"],
    ])}</div>
  </div>
  ${foot("จังหวัดตัวอย่าง · แผนพัฒนา ๕ ปี พ.ศ. ๒๕๗๐–๒๕๗๔", 9)}
</section>
`,
};
