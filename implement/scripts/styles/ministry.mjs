// Ministry Briefing: a calm Thai government briefing on one fixed frame. Ivory paper and royal navy slides alternate;
// every slide keeps the same kicker row, headline, context line, one content band, takeaway rule and docket footer.
// Signature: a thin gold rule and Thai numerals. The emblem slot is a neutral placeholder: never draw a Garuda or a real seal.
const S = '[data-style="ministry"]';
const TH = (n) => String(n).replace(/\d/g, (d) => "๐๑๒๓๔๕๖๗๘๙"[d]);
const pg = (n) => TH(String(n).padStart(2, "0"));
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>กระทรวงตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${pg(n)} / ๑๐</span></div>`;
const cols = (items, n = items.length) => `<div class="mn-cols" style="--n:${n}">
${items.map((x) => `      <div class="mn-col" data-animate><div class="mn-no">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("\n")}
    </div>`;
const fig = (id, img, alt, credit, href) => `<figure class="mn-figure mn-fig${id}"><img src="${img}" alt="${alt}" loading="lazy"><figcaption class="credit"><a href="${href}" target="_blank" rel="noopener">ภาพ: ${credit}</a></figcaption></figure>`;
const region = (id, name, sat, uses, points, hidden = "") => `<div class="mn-panel" role="tabpanel" id="mn-p${id}" aria-labelledby="mn-t${id}"${hidden}>
        <div class="mn-stats" style="--n:3">
          <div class="mn-stat"><div class="big-number">${sat}</div><span class="mn-unit">%</span><h3>ความพึงพอใจ</h3><p>เป้าหมายกระทรวง<span class="nobr">ร้อยละ ๘๕</span></p></div>
          <div class="mn-stat"><div class="big-number">${uses}</div><span class="mn-unit">ล้านครั้ง</span><h3>การใช้บริการสะสม</h3><p>นับตั้งแต่เปิดระบบกลาง</p></div>
          <div class="mn-stat"><div class="big-number">${points}</div><span class="mn-unit">จังหวัด</span><h3>จุดบริการร่วม</h3><p>เปิดครบทุกจังหวัดใน${name}</p></div>
        </div>
      </div>`;

export default {
  id: "ministry",
  name: "Ministry Briefing",
  category: "government",
  register: "government",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600;700&family=Sarabun:wght@400;500;600;700;800&display=swap",
  icons: [["bank", "regular"]],
  routing: {
    useWhen: "A ministry, department, or agency briefs executives or the public on policy, plans, budgets, and results, and the occasion calls for ceremony",
    fonts: "IBM Plex Sans EN · Sarabun TH",
    grammar: "ivory paper and royal navy slides on one fixed frame, a thin gold top rule and gold-dash kickers, Thai numerals throughout, neutral emblem placeholder in a hairline ring, numbered columns on hairlines, big-number row, ruled agenda and decision rows, zebra indicator table with a navy head row, region tabs with a full-height photo edge panel, takeaway line with a gold left rule, docket footer",
    avoid: "Garuda or real seals, approval stamps on proposals, slang or sales language, cards, shadows, glass, gradients on surfaces, decorative motion behind copy, changing the frame between slides",
  },
  credits: "ภาพภูมิภาค: Paktaotik123456 / Wikimedia Commons (CC BY-SA 4.0), Benh LIEU SONG / Wikimedia Commons (CC BY-SA 3.0), Phuketian.S / Flickr (CC BY 2.0) · ลิงก์แหล่งที่มาในสไลด์ ๖",
  css: String.raw`
html${S}{--a1:#1d3f7a;--a2:#b08a35;--a3:#0c2550;--grad:linear-gradient(90deg,#b08a35,#b08a35);--bg0:#f7f4ec;--bg1:#ffffff;--ink:#0c2550;--muted:#3f4a63;--line:#d6cdb5;--glass:#ffffff;--soft:#ece6d6;--on-a1:#ffffff;--slide-bg:#f7f4ec;--th-ink:#ffffff;--media-r:0px;
  --mn-gold:#b08a35;--mn-acc:#7a5812;--mn-zebra:#ece6d6;
  --sans:"IBM Plex Sans","Sarabun","Leelawadee UI",Tahoma,sans-serif;--display:"Sarabun","IBM Plex Sans","Leelawadee UI",sans-serif}
${S} .bg{background:#f7f4ec}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:3px;background:var(--mn-gold);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f7f1e3;--muted:#c9d2e3;--line:#3b5482;--mn-acc:#e2c06e;--mn-gold:#d4af5a;--mn-zebra:transparent;--slide-bg:#0c2550}

/* frame: kicker row, headline, context line, one band, takeaway, docket footer */
${S} .header{min-height:40px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ink);font-size:15px;font-weight:600;letter-spacing:.02em}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--mn-gold);flex:none}
${S} .header .brand{gap:12px}
${S} .header .mark{width:38px;height:38px;border-radius:50%;background:none;border:1px solid var(--mn-gold);color:var(--mn-acc);box-shadow:none}
${S} .header .mark .ph-icon{width:20px;height:20px}
${S} .brand-text strong{font-size:15px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:13px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h1,${S} h2{font-family:var(--display)}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.36;margin:0;font-weight:700;color:var(--ink)}
${S} .mn-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1060px}
${S} .mn-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .mn-body>*{flex:1}
${S} .mn-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--mn-gold);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--mn-acc)}

/* numbered columns on hairlines */
${S} .mn-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .mn-col{padding:0 26px 6px 28px;border-left:1px solid var(--line)}
${S} .mn-col:first-child{padding-left:0;border-left:0}
${S} .mn-col:last-child{padding-right:0}
${S} .mn-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .mn-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-size:36px;font-weight:700;line-height:1.2;color:var(--mn-acc);font-family:var(--display)}
${S} .mn-no::after{content:"";flex:1;height:1px;background:var(--mn-gold)}
${S} .mn-time .mn-no{display:block;margin-bottom:14px;font-size:34px}
${S} .mn-time .mn-no::after{display:block;margin-top:12px;height:1px}

/* big numbers */
${S} .mn-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:start}
${S} .mn-stat{border-top:1px solid var(--mn-gold);padding-top:20px}
${S} .mn-stat .big-number{display:inline;font-family:var(--display);font-size:68px;font-weight:700;line-height:1.2;color:var(--mn-acc)}
${S} .mn-stat .mn-unit{font-size:24px;font-weight:700;color:var(--mn-acc);margin-left:8px}
${S} .mn-stat h3{margin-top:10px}
${S} .mn-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}
${S} .mn-body>.mn-stats{align-self:center}

/* ruled rows: number · title · description */
${S} .mn-rows{display:flex;flex-direction:column;width:100%}
${S} .mn-row{flex:1;display:grid;grid-template-columns:var(--cols,9% 38% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .mn-row:last-child{border-bottom:1px solid var(--line)}
${S} .mn-row p{margin:0;font-size:18px;line-height:1.5}
${S} .mn-code{font-family:var(--display);font-size:32px;font-weight:700;color:var(--mn-acc);line-height:1.2}
${S} .mn-code small{font-size:16px;margin-left:6px}
${S} .mn-money{--cols:17% 36% 1fr}
${S} .mn-share{display:block;height:4px;margin-top:10px;background:var(--line)}
${S} .mn-share i{display:block;height:100%;width:var(--w);background:var(--mn-gold)}

/* zebra table with a navy head row */
${S} .table-scroll{height:100%}
${S} .mn-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .mn-table th{background:#0c2550;color:#ffffff;font-size:16px;font-weight:700;text-align:left;padding:11px 16px}
${S} .mn-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid #cfc5aa;color:var(--ink)}
${S} .mn-table td:first-child{width:38%;font-weight:700}
${S} .mn-table tbody tr:nth-child(odd){background:var(--mn-zebra)}
${S} .mn-st{font-weight:700}
${S} .mn-st::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:50%;background:currentColor;vertical-align:1px}
${S} .mn-ok{color:#1f6b45}${S} .mn-near{color:#7a5812}${S} .mn-low{color:#a2302a}

/* region tabs with a full-height photo edge panel */
${S} .slide.mn-photo{padding-right:calc(36% + 52px)}
/* the photo follows the selected region tab */
${S} .mn-fig2,${S} .mn-fig3,${S} .mn-photo:has(#mn-t2[aria-selected=true]) .mn-fig1,${S} .mn-photo:has(#mn-t3[aria-selected=true]) .mn-fig1{display:none}
${S} .mn-photo:has(#mn-t2[aria-selected=true]) .mn-fig2,${S} .mn-photo:has(#mn-t3[aria-selected=true]) .mn-fig3{display:block}
${S} .mn-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#0c2550}
${S} .mn-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .mn-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#d4af5a;z-index:1}
${S} .mn-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(8,22,48,.86)}
${S} .mn-figure .credit a{color:#ffffff}
${S} .mn-tabs{display:flex;flex-direction:column;width:100%}
${S} .mn-tabs [role=tablist]{display:flex;gap:28px;margin:0 0 26px;border-bottom:1px solid var(--line)}
${S} .mn-tabs [role=tab]{min-height:44px;padding:6px 0 10px;border:0;border-bottom:3px solid transparent;border-radius:0;background:none;color:var(--muted);font:600 18px/1.4 var(--sans);cursor:pointer;margin-bottom:-1px}
${S} .mn-tabs [role=tab][aria-selected=true]{background:none;color:var(--ink);border-bottom-color:var(--mn-gold)}
${S} .mn-tabs [role=tabpanel]:not([hidden]){animation:mnRise .4s ease both}
${S} .mn-tabs .mn-stats{gap:36px}
${S} .mn-tabs .mn-stat .big-number{font-size:56px}

/* cover and closing */
${S} .slide.mn-cover .content{padding-top:30px}
${S} .mn-emblem{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;border:1px solid #d4af5a;color:#e2c06e}
${S} .mn-emblem .ph-icon{width:36px;height:36px}
${S} .mn-cover h1{font-size:56px;line-height:1.26;margin:26px 0 0;font-weight:700;color:var(--ink)}
${S} .mn-cover h1 em{color:var(--mn-acc)}
${S} .mn-cover .mn-body{align-items:flex-end;margin-bottom:26px}
${S} .mn-cover .mn-row{--cols:16% 1fr;flex:none;padding:12px 0}
${S} .mn-cover .mn-row h3{font-size:20px;color:var(--mn-acc)}
${S} .mn-cover .mn-row p{font-size:19px;color:var(--ink)}
${S} .mn-contact{display:grid;grid-template-columns:1fr auto;gap:56px;align-items:center;width:100%}
${S} .mn-contact .mn-rows{align-self:stretch}
${S} .mn-contact .mn-row{--cols:20% 1fr}
${S} .mn-contact .mn-row h3{font-size:19px;color:var(--mn-acc)}
${S} .mn-contact .mn-row p{color:var(--ink)}
${S} .mn-contact .qr{width:150px}

/* motion: one short, quiet rise that rests at the final state */
${S} .slide.active [data-animate]{animation-name:mnRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:mnWord;animation-duration:.55s}
@keyframes mnRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes mnWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.mn-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .mn-sub{font-size:17px}
  ${S} .mn-cover h1{font-size:36px}
  ${S} .mn-figure{position:relative;width:auto;height:220px;margin:0 -22px 18px}
  ${S} .mn-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .mn-table{height:auto}
  ${S} .mn-row{flex:none}
  ${S} .mn-cols,${S} .mn-stats,${S} .mn-tabs .mn-stats{grid-template-columns:1fr;gap:0}
  ${S} .mn-col,${S} .mn-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .mn-no{margin-bottom:10px;font-size:28px}
  ${S} .mn-stat{margin-bottom:22px}
  ${S} .mn-stat .big-number,${S} .mn-tabs .mn-stat .big-number{font-size:48px}
  ${S} .mn-row,${S} .mn-money,${S} .mn-cover .mn-row,${S} .mn-contact .mn-row{grid-template-columns:1fr;gap:4px}
  ${S} .mn-tabs [role=tablist]{gap:18px;flex-wrap:wrap}
  ${S} .mn-contact{grid-template-columns:1fr;gap:20px}
  ${S} .mn-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;white-space:normal;color:var(--ink)!important}
  html${S}${S} .mn-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night mn-cover">
  ${head("รายงานเพื่อโปรดพิจารณา", "สำนักงานปลัดกระทรวง")}
  <div class="content">
    <div class="mn-emblem" data-animate role="img" aria-label="ตำแหน่งตราหน่วยงาน (แทนที่ด้วยตราที่หน่วยงานอนุญาต)"><span class="ph-icon" data-phosphor-icon="bank" data-phosphor-weight="regular" aria-hidden="true"></span></div>
    <h1 data-words>แนวทางการขับเคลื่อน<br><em>บริการภาครัฐดิจิทัล</em> ระยะที่ ๒</h1>
    <p class="mn-sub" data-animate>เอกสารประกอบการประชุมผู้บริหาร ปีงบประมาณ พ.ศ. ๒๕๗๐</p>
    <div class="mn-body"><div class="mn-rows">
      <div class="mn-row" data-animate><h3>เสนอ</h3><p>ที่ประชุมผู้บริหารระดับสูง</p></div>
      <div class="mn-row" data-animate><h3>วันที่</h3><p>๑๕ มกราคม ๒๕๗๐</p></div>
      <div class="mn-row" data-animate><h3>โดย</h3><p>กองยุทธศาสตร์และแผนงาน สำนักงานปลัดกระทรวงตัวอย่าง</p></div>
    </div></div>
  </div>
  ${foot("สำนักงานปลัดกระทรวงตัวอย่าง · เอกสารประกอบการประชุมผู้บริหาร", 1)}
</section>

<section class="slide">
  ${head("ระเบียบวาระ", "วาระการประชุม")}
  <div class="content">
    <h2 data-animate>ระเบียบวาระการ<span class="nobr">นำเสนอ</span></h2>
    <p class="mn-sub" data-animate>สี่วาระ เรียงจากข้อเท็จจริงไปสู่ข้อเสนอที่ขอให้ที่ประชุมพิจารณา</p>
    <div class="mn-body"><div class="mn-rows">
      <div class="mn-row" data-animate><div class="mn-code">๑</div><h3>ความเป็นมาและข้อเท็จจริง</h3><p>มติคณะรัฐมนตรีและผลการดำเนินงานระยะที่ ๑</p></div>
      <div class="mn-row" data-animate><div class="mn-code">๒</div><h3>ผลการดำเนินงานและตัวชี้วัด</h3><p>การเบิกจ่ายงบประมาณและผลสัมฤทธิ์ตามแผน</p></div>
      <div class="mn-row" data-animate><div class="mn-code">๓</div><h3>แผนการดำเนินงานระยะที่ ๒</h3><p>ตุลาคม ๒๕๖๙ ถึงกันยายน ๒๕๗๐</p></div>
      <div class="mn-row" data-animate><div class="mn-code">๔</div><h3>ข้อเสนอเพื่อพิจารณา</h3><p>กรอบงบประมาณและการมอบหมายหน่วยงาน</p></div>
    </div></div>
    <div class="mn-take" data-animate>ใช้เวลานำเสนอ ๒๕ นาที และพิจารณาข้อเสนอ ๑๕ นาที</div>
  </div>
  ${foot("ระเบียบวาระการประชุม", 2)}
</section>

<section class="slide">
  ${head("ระเบียบวาระที่ ๑", "ความเป็นมา")}
  <div class="content">
    <h2 data-animate>ความเป็นมาและ<span class="nobr">ข้อเท็จจริง</span></h2>
    <p class="mn-sub" data-animate>ระยะที่ ๑ เชื่อมโยงบริการได้ใกล้เป้าหมาย จึงเสนอขยายผลสู่ระดับจังหวัด</p>
    <div class="mn-body">${cols([
      ["๑.๑", "เรื่องเดิม", "คณะรัฐมนตรีมีมติเห็นชอบแผนพัฒนาบริการภาครัฐดิจิทัล เพื่อให้ประชาชนเข้าถึงบริการได้ในจุดเดียว"],
      ["๑.๒", "ข้อเท็จจริง", "ระยะที่ ๑ เชื่อมโยงบริการแล้ว ๑๑๒ รายการ จากเป้าหมาย ๑๒๐ รายการ คิดเป็นร้อยละ ๙๓.๓"],
      ["๑.๓", "ข้อพิจารณา", "ควรขยายผลสู่บริการระดับจังหวัด และกำหนดมาตรฐานข้อมูลกลางให้ทุกหน่วยงานใช้ร่วมกัน"],
    ])}</div>
    <div class="mn-take" data-animate>อ้างอิงพระราชบัญญัติการบริหารงานและการให้บริการภาครัฐผ่านระบบดิจิทัล</div>
  </div>
  ${foot("มติคณะรัฐมนตรี (ตัวอย่าง) · ยุทธศาสตร์ชาติด้านการบริหารจัดการภาครัฐ", 3)}
</section>

<section class="slide night">
  ${head("ระเบียบวาระที่ ๒", "ผลการดำเนินงาน")}
  <div class="content">
    <h2 data-animate>เบิกจ่ายสูงกว่าเป้าหมาย<span class="nobr">ไตรมาสที่ ๓</span></h2>
    <p class="mn-sub" data-animate>เป้าหมายร้อยละ ๗๕ จากวงเงินที่ได้รับจัดสรร ๑๒๘.๕ ล้านบาท</p>
    <div class="mn-body"><div class="mn-stats" style="--n:3">
      <div class="mn-stat" data-animate><div class="big-number">๘๗.๔</div><span class="mn-unit">%</span><h3>เบิกจ่ายสะสม</h3><p>สูงกว่าเป้าหมายไตรมาสที่ ๓ อยู่ ๑๒.๔ จุด</p></div>
      <div class="mn-stat" data-animate><div class="big-number">๑๑๒</div><span class="mn-unit">บริการ</span><h3>เชื่อมโยงแล้ว</h3><p>จากเป้าหมาย ๑๒๐ บริการในระบบกลาง</p></div>
      <div class="mn-stat" data-animate><div class="big-number">๔.๖</div><span class="mn-unit">ล้านครั้ง</span><h3>การใช้บริการ</h3><p>จำนวนครั้งที่ประชาชนใช้บริการผ่านระบบ</p></div>
    </div></div>
    <div class="mn-take" data-animate>ผลการเบิกจ่ายเป็นไปตามแผน จึงพร้อมเสนอกรอบงบประมาณระยะที่ ๒</div>
  </div>
  ${foot("ผลการดำเนินงาน ณ สิ้นไตรมาสที่ ๓", 4)}
</section>

<section class="slide">
  ${head("ระเบียบวาระที่ ๒", "ตัวชี้วัด")}
  <div class="content">
    <h2 data-animate>ผลการดำเนินงานตามตัวชี้วัดระดับกระทรวง</h2>
    <p class="mn-sub" data-animate>บรรลุเป้าหมาย ๒ ตัวชี้วัด ใกล้เป้าหมาย ๑ และต้องเร่งรัด ๑ ตัวชี้วัด</p>
    <div class="mn-body" data-animate><div class="table-scroll" style="width:100%"><table class="mn-table">
      <thead><tr><th>ตัวชี้วัด</th><th>เป้าหมาย</th><th>ผลการดำเนินงาน</th><th>สถานะ</th></tr></thead>
      <tbody>
        <tr><td>บริการที่เชื่อมโยงในระบบกลาง</td><td>๑๒๐ บริการ</td><td>๑๑๒ บริการ</td><td><span class="mn-st mn-near">ใกล้เป้าหมาย</span></td></tr>
        <tr><td>ความพึงพอใจของผู้รับบริการ</td><td>ร้อยละ ๘๕</td><td>ร้อยละ ๘๘.๒</td><td><span class="mn-st mn-ok">บรรลุเป้าหมาย</span></td></tr>
        <tr><td>ระยะเวลาให้บริการเฉลี่ยต่อเรื่อง</td><td>ไม่เกิน ๓ วัน</td><td>๒.๔ วัน</td><td><span class="mn-st mn-ok">บรรลุเป้าหมาย</span></td></tr>
        <tr><td>หน่วยงานที่ใช้มาตรฐานข้อมูลกลาง</td><td>๔๐ หน่วยงาน</td><td>๒๑ หน่วยงาน</td><td><span class="mn-st mn-low">ต่ำกว่าเป้าหมาย</span></td></tr>
      </tbody>
    </table></div></div>
    <div class="mn-take" data-animate>มาตรฐานข้อมูลกลางเป็นเรื่องเร่งด่วนของระยะที่ ๒</div>
  </div>
  ${foot("ผลการดำเนินงานตามตัวชี้วัด · ข้อมูลสมมติ", 5)}
</section>

<section class="slide mn-photo">
  ${fig(1, "https://upload.wikimedia.org/wikipedia/commons/5/5d/Sunrise_Above_the_Sea_of_Mist.jpg", "แสงยามเช้าเหนือทะเลหมอกและแนวเขาในภาคเหนือ", "Paktaotik123456 / Wikimedia Commons (CC BY-SA 4.0)", "https://commons.wikimedia.org/wiki/File:Sunrise_Above_the_Sea_of_Mist.jpg")}
  ${fig(2, "https://upload.wikimedia.org/wikipedia/commons/5/52/Phanom_Rung_Wikimedia_Commons.jpg", "ระเบียงหินทรายและปราสาทพนมรุ้ง จังหวัดบุรีรัมย์", "Benh LIEU SONG / Wikimedia Commons (CC BY-SA 3.0)", "https://commons.wikimedia.org/wiki/File:Phanom_Rung_Wikimedia_Commons.jpg")}
  ${fig(3, "https://live.staticflickr.com/4488/37765142792_0959516870_b.jpg", "ผาหินปูนเหนือผืนน้ำในอ่าวพังงา", "Phuketian.S / Flickr (CC BY 2.0)", "https://www.flickr.com/photos/124790945@N06/37765142792")}
  ${head("ระเบียบวาระที่ ๒", "ผลรายภูมิภาค")}
  <div class="content">
    <h2 data-animate>ผลการให้บริการจำแนกตาม<span class="nobr">ภูมิภาค</span></h2>
    <p class="mn-sub" data-animate>เลือกภูมิภาคเพื่อเปรียบเทียบผลกับเป้าหมายกระทรวง</p>
    <div class="mn-body"><div class="mn-tabs tabs" data-animate>
      <div role="tablist" aria-label="เลือกภูมิภาค">
        <button role="tab" id="mn-t1" aria-controls="mn-p1" aria-selected="true">ภาคเหนือ</button>
        <button role="tab" id="mn-t2" aria-controls="mn-p2" aria-selected="false" tabindex="-1">ภาคตะวันออกเฉียงเหนือ</button>
        <button role="tab" id="mn-t3" aria-controls="mn-p3" aria-selected="false" tabindex="-1">ภาคใต้</button>
      </div>
      ${region(1, "ภาคเหนือ", "๙๑", "๑.๒", "๑๗")}
      ${region(2, "ภาคตะวันออกเฉียงเหนือ", "๘๖", "๑.๖", "๒๐", " hidden")}
      ${region(3, "ภาคใต้", "๘๙", "๐.๙", "๑๔", " hidden")}
    </div></div>
    <div class="mn-take" data-animate>ทุกภูมิภาคผ่านเป้าหมายความพึงพอใจร้อยละ ๘๕</div>
  </div>
  ${foot("ผลการให้บริการรายภูมิภาค · ข้อมูลสมมติ", 6)}
</section>

<section class="slide night">
  ${head("ระเบียบวาระที่ ๓", "แผนการดำเนินงาน")}
  <div class="content">
    <h2 data-animate>แผนการดำเนินงานระยะที่ ๒</h2>
    <p class="mn-sub" data-animate>ตุลาคม ๒๕๖๙ ถึงกันยายน ๒๕๗๐ ส่งมอบเป็นสี่ช่วง</p>
    <div class="mn-body"><div class="mn-cols mn-time" style="--n:4">
      <div class="mn-col" data-animate><div class="mn-no">ต.ค. ๒๕๖๙</div><h3>จัดทำมาตรฐานข้อมูลกลาง</h3><p>ประกาศใช้มาตรฐานและคู่มือสำหรับหน่วยงาน</p></div>
      <div class="mn-col" data-animate><div class="mn-no">ม.ค. ๒๕๗๐</div><h3>ขยายบริการระดับจังหวัด</h3><p>นำร่อง ๑๐ จังหวัด พร้อมศูนย์บริการร่วม</p></div>
      <div class="mn-col" data-animate><div class="mn-no">เม.ย. ๒๕๗๐</div><h3>เชื่อมโยงระบบส่วนภูมิภาค</h3><p>บูรณาการข้อมูลกับองค์กรปกครองส่วนท้องถิ่น</p></div>
      <div class="mn-col" data-animate><div class="mn-no">ก.ย. ๒๕๗๐</div><h3>ประเมินผลและรายงาน</h3><p>รายงานผลต่อคณะรัฐมนตรีเพื่อทราบ</p></div>
    </div></div>
    <div class="mn-take" data-animate>เป้าหมายปลายทาง ประชาชนใช้บริการได้ครบ ๑๒๐ บริการผ่านจุดเดียว</div>
  </div>
  ${foot("แผนการดำเนินงาน ปีงบประมาณ พ.ศ. ๒๕๗๐", 7)}
</section>

<section class="slide">
  ${head("ระเบียบวาระที่ ๓", "กรอบงบประมาณ")}
  <div class="content">
    <h2 data-animate>งบประมาณ ๙๖.๕ ล้านบาท จำแนกตามแผนงาน</h2>
    <p class="mn-sub" data-animate>ร้อยละ ๔๒ ใช้สำหรับการขยายบริการระดับจังหวัด</p>
    <div class="mn-body"><div class="mn-rows">
      <div class="mn-row mn-money" data-animate><div class="mn-code">๔๐.๕<small>ล้านบาท</small></div><div><h3>ขยายบริการระดับจังหวัด</h3><span class="mn-share"><i style="--w:100%"></i></span></div><p>ศูนย์บริการร่วม ๑๐ จังหวัดนำร่อง</p></div>
      <div class="mn-row mn-money" data-animate><div class="mn-code">๒๕.๑<small>ล้านบาท</small></div><div><h3>มาตรฐานข้อมูลกลาง</h3><span class="mn-share"><i style="--w:62%"></i></span></div><p>มาตรฐาน คู่มือ และระบบตรวจสอบข้อมูล</p></div>
      <div class="mn-row mn-money" data-animate><div class="mn-code">๑๘.๖<small>ล้านบาท</small></div><div><h3>เชื่อมโยงระบบท้องถิ่น</h3><span class="mn-share"><i style="--w:46%"></i></span></div><p>เชื่อมข้อมูลกับองค์กรปกครองส่วนท้องถิ่น</p></div>
      <div class="mn-row mn-money" data-animate><div class="mn-code">๑๒.๓<small>ล้านบาท</small></div><div><h3>พัฒนาบุคลากร</h3><span class="mn-share"><i style="--w:30%"></i></span></div><p>อบรมเจ้าหน้าที่ศูนย์บริการและผู้ดูแลระบบ</p></div>
    </div></div>
    <div class="mn-take" data-animate>หน่วยงานเจ้าของแผนงานจัดทำคำขอตามขั้นตอนเมื่อที่ประชุมอนุมัติกรอบวงเงิน</div>
  </div>
  ${foot("กรอบงบประมาณ · หน่วย: ล้านบาท", 8)}
</section>

<section class="slide">
  ${head("ระเบียบวาระที่ ๔", "ข้อเสนอ")}
  <div class="content">
    <h2 data-animate>ข้อเสนอเพื่อพิจารณา</h2>
    <p class="mn-sub" data-animate>ขอให้ที่ประชุมพิจารณาสามเรื่อง ตามรายละเอียดระเบียบวาระที่ ๓</p>
    <div class="mn-body"><div class="mn-rows">
      <div class="mn-row" data-animate><div class="mn-code">๑</div><h3>เห็นชอบกรอบแผนการดำเนินงานระยะที่ ๒</h3><p>ตามแผนสี่ช่วง ตุลาคม ๒๕๖๙ ถึงกันยายน ๒๕๗๐</p></div>
      <div class="mn-row" data-animate><div class="mn-code">๒</div><h3>อนุมัติกรอบวงเงินงบประมาณ ๙๖.๕ ล้านบาท</h3><p>ให้หน่วยงานเจ้าของแผนงานจัดทำคำขอตามขั้นตอนต่อไป</p></div>
      <div class="mn-row" data-animate><div class="mn-code">๓</div><h3>มอบหมายกองยุทธศาสตร์และแผนงานเป็นหน่วยงานหลัก</h3><p>ติดตามและรายงานผลต่อที่ประชุมทุกไตรมาส</p></div>
    </div></div>
    <div class="mn-take" data-animate>จึงเรียนมาเพื่อโปรดพิจารณา</div>
  </div>
  ${foot("ข้อเสนอเพื่อพิจารณา · รอการพิจารณา", 9)}
</section>

<section class="slide night">
  ${head("สอบถามเพิ่มเติม", "ติดต่อประสานงาน")}
  <div class="content">
    <h2 data-animate>ขอขอบคุณ</h2>
    <p class="mn-sub" data-animate>สอบถามรายละเอียดหรือขอเอกสารประกอบเพิ่มเติมได้ที่ผู้ประสานงาน</p>
    <div class="mn-body"><div class="mn-contact">
      <div class="mn-rows">
        <div class="mn-row" data-animate><h3>หน่วยงาน</h3><p>กองยุทธศาสตร์และแผนงาน สำนักงานปลัดกระทรวงตัวอย่าง</p></div>
        <div class="mn-row" data-animate><h3>โทรศัพท์</h3><p>๐ ๒๐๐๐ ๐๐๐๐ ต่อ ๑๒๓๔</p></div>
        <div class="mn-row" data-animate><h3>เว็บไซต์</h3><p>example.org (ลิงก์ตัวอย่าง)</p></div>
      </div>
      <div data-animate><!-- SAMPLE_QR --></div>
    </div></div>
  </div>
  ${foot("กองยุทธศาสตร์และแผนงาน · สำนักงานปลัดกระทรวงตัวอย่าง", 10)}
</section>
`,
};
