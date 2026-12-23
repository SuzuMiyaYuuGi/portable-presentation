// Corporate Profile: confident modern corporate on one fixed frame. White and deep navy slides alternate,
// a vivid teal "signal square" marks the start of every rule, type and hairlines carry the hierarchy.
// Company, people and figures are fictional samples.
const S = '[data-style="corporate"]';
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">M</div><div class="brand-text"><strong>MERIDIAN / ตัวอย่าง</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length, cls = "") => `<div class="mc-cols ${cls}" style="--n:${n}">
${items.map((x, i) => `      <div class="mc-col" data-animate><div class="mc-no">${x[2] ?? String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const icon = (name) => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="regular" aria-hidden="true"></span>`;

export default {
  id: "corporate",
  name: "Corporate Profile",
  category: "corporate",
  register: "corporate",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Noto+Sans+Thai:wght@400;500;600;700&display=swap",
  icons: [["circles-four", "regular"]],
  routing: {
    useWhen: "A company introduces its purpose, scale, services, people and locations to clients, partners or new employees",
    fonts: "Instrument Sans EN · Noto Sans Thai TH",
    grammar: "white and deep navy slides alternating on one fixed frame, teal signal square at the start of every rule, numbered columns on full-height hairlines, big-number row, ruled service rows, zebra tables with a navy head row, full-bleed cover photo and a left-edge photo panel, takeaway line with a teal left rule",
    avoid: "cards, shadows, gradients on surfaces, icon grids, map illustrations, real client logos, vague superlatives, changing the frame between slides",
  },
  credits: "ภาพ: Matt Moloney / StockSnap (CC0 1.0); ภาพ: Verne Ho / StockSnap (CC0 1.0)",
  css: String.raw`
html${S}{--a1:#071d35;--a2:#08c8ad;--a3:#c7d5e4;--grad:linear-gradient(90deg,#08c8ad,#08c8ad);--bg0:#ffffff;--bg1:#ffffff;--ink:#071d35;--muted:#3f536a;--line:#c9d4df;--glass:#ffffff;--soft:#eef3f8;--on-a1:#ffffff;--slide-bg:#ffffff;--th-ink:#ffffff;--media-r:0px;
  --mc-teal:#047a6a;--mc-sq:#08c8ad;--mc-zebra:#eef3f8;
  --sans:"Instrument Sans","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans)}
${S} .bg{background:#ffffff}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 64px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before,${S} .slide::after{display:none}
${S} .slide.night{--ink:#ffffff;--muted:#bccbdc;--line:#2f4a68;--mc-teal:#5fe8d3;--mc-zebra:transparent;--slide-bg:#071d35}

/* frame */
${S} .header{min-height:36px;padding-bottom:12px;border-bottom:1px solid var(--line)}
${S} .kicker{display:flex;align-items:center;gap:12px;color:var(--mc-teal);font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:28px;height:3px;background:var(--mc-sq);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:var(--ink);color:var(--slide-bg);font-size:13px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:700;letter-spacing:.04em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:24px 0 0;overflow:visible}
${S} h2{font-size:42px;line-height:1.24;letter-spacing:-.015em;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.35;margin:0;font-weight:600;color:var(--ink)}
${S} .mc-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .mc-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .mc-body>*{flex:1}
${S} .mc-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:4px solid var(--mc-sq);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
/* Keep the page counter legible on both the white and navy variants. The
   accent teal is reserved for rules and labels where the background is fixed. */
${S} .footer span:last-child{color:var(--ink)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--mc-teal)}

/* signature: a teal square at the start of every rule */
${S} .mc-sqr{position:relative}
${S} .mc-sqr::before{content:"";position:absolute;left:0;top:-5px;width:10px;height:10px;background:var(--mc-sq)}

/* numbered columns on full-height hairlines */
${S} .mc-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%;border-top:1px solid var(--line)}
${S} .mc-col{position:relative;padding:26px 26px 6px 26px;border-left:1px solid var(--line)}
${S} .mc-col:first-child{padding-left:0;border-left:0}
${S} .mc-col:last-child{padding-right:0}
${S} .mc-col::before{content:"";position:absolute;left:-1px;top:-5px;width:10px;height:10px;background:var(--mc-sq)}
${S} .mc-col:first-child::before{left:0}
${S} .mc-col p{font-size:18px;line-height:1.55;margin:10px 0 0}
${S} .mc-no{margin-bottom:18px;font-size:15px;font-weight:700;letter-spacing:.14em;color:var(--mc-teal)}
${S} .mc-time .mc-no{font-size:56px;font-weight:600;letter-spacing:-.02em;line-height:1.05;margin-bottom:16px;color:var(--ink)}

/* big numbers */
${S} .mc-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%;border-top:1px solid var(--line)}
${S} .mc-stat{position:relative;padding:28px 28px 0;border-left:1px solid var(--line)}
${S} .mc-stat:first-child{padding-left:0;border-left:0}
${S} .mc-stat::before{content:"";position:absolute;left:-1px;top:-5px;width:10px;height:10px;background:var(--mc-sq)}
${S} .mc-stat:first-child::before{left:0}
${S} .mc-stat .big-number{display:inline;font-size:76px;font-weight:600;letter-spacing:-.03em;line-height:1.1;color:var(--ink)}
${S} .mc-stat .mc-unit{font-size:26px;font-weight:600;color:var(--mc-teal);margin-left:8px}
${S} .mc-stat h3{margin-top:14px}
${S} .mc-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: code · title · description */
${S} .mc-rows{display:flex;flex-direction:column;width:100%}
${S} .mc-row{flex:1;display:grid;grid-template-columns:var(--cols,10% 32% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .mc-row:last-child{border-bottom:1px solid var(--line)}
${S} .mc-row p{margin:0;font-size:18px;line-height:1.5}
${S} .mc-code{font-size:15px;font-weight:700;letter-spacing:.14em;color:var(--mc-teal)}
${S} .mc-row:first-child .mc-code::before{content:"";display:inline-block;width:10px;height:10px;margin-right:10px;background:var(--mc-sq)}

/* zebra table with a navy head row */
${S} .table-scroll{height:100%}
${S} .mc-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .mc-table th{background:#071d35;color:#ffffff;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px;border-left:4px solid #08c8ad}
${S} .mc-table th+th{border-left:0}
${S} .mc-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .mc-table td:first-child{width:28%;font-weight:700}
${S} .mc-table tbody tr:nth-child(even){background:var(--mc-zebra)}

/* photo panel at the left edge */
${S} .mc-figure{position:absolute;top:0;left:0;bottom:0;width:36%;margin:0;z-index:0;background:#071d35}
${S} .mc-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .mc-figure::after{content:"";position:absolute;right:0;top:0;width:10px;height:10px;background:#08c8ad}
${S} .mc-figure .credit{position:absolute;left:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(7,29,53,.88)}
${S} .slide.mc-photo{padding-left:calc(36% + 56px)}
${S} .mc-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .mc-item{display:grid;grid-template-columns:28px 1fr;gap:0 14px;border-top:1px solid var(--line);padding:14px 0}
${S} .mc-item .ph-icon{width:24px;height:24px;color:var(--mc-teal);margin-top:4px}
${S} .mc-item h3{font-size:20px}
${S} .mc-item p{font-size:18px;line-height:1.5;margin:4px 0 0}

/* quote band */
${S} .mc-quote{display:flex;flex-direction:column;justify-content:center;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:10px 0}
${S} .mc-quote blockquote{margin:0;font-size:40px;font-weight:600;line-height:1.4;color:var(--ink);max-width:980px}
${S} .mc-quote cite{margin-top:22px;font-style:normal;font-size:18px;color:var(--muted)}
${S} .mc-quote cite b{color:var(--mc-teal)}

/* full-bleed cover */
${S} .slide.mc-cover{padding:34px 64px 22px}
${S} .mc-cover .mc-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .mc-cover .mc-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .mc-cover .mc-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,29,53,.96) 0 42%,rgba(7,29,53,.7) 70%,rgba(7,29,53,.62))}
${S} .mc-cover .credit{position:absolute;left:auto;right:0;bottom:52px;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(7,29,53,.88)}
${S} .mc-cover .footer span:last-child{color:#ffffff}
${S} .mc-cover .header,${S} .mc-cover .content,${S} .mc-cover .footer{position:relative;z-index:1}
${S} .mc-cover .content{padding-top:56px;max-width:720px}
${S} .mc-cover h1{font-size:56px;line-height:1.24;letter-spacing:-.02em;margin:20px 0 20px;font-weight:600;color:#ffffff}
${S} .mc-cover .mc-sub{font-size:21px;color:#d5e0ec}
${S} .mc-facts{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0;margin-top:auto;border-top:1px solid #2f4a68}
${S} .mc-facts div{position:relative;padding:16px 34px 4px 0;font-size:15px;font-weight:600;letter-spacing:.08em;color:#bccbdc}
${S} .mc-facts div+div{padding-left:24px;border-left:1px solid #2f4a68}
${S} .mc-facts b{display:block;margin-top:4px;font-size:26px;letter-spacing:0;color:#ffffff}
${S} .mc-facts div:first-child::before{content:"";position:absolute;left:0;top:-5px;width:10px;height:10px;background:#08c8ad}
${S} .mc-contact{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:600;color:var(--ink)}
${S} .mc-contact .ph-icon{width:22px;height:22px;color:var(--mc-teal)}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:mcRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:mcWord;animation-duration:.55s}
@keyframes mcRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes mcWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.mc-photo,${S} .slide.mc-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .mc-sub{font-size:17px}
  ${S} .mc-cover h1{font-size:36px}
  ${S} .mc-cover .mc-bleed::after{background:rgba(7,29,53,.84)}
  ${S} .mc-cover .credit{top:0;bottom:auto}
  html${S}${S} .mc-cover .footer span:last-child{color:#ffffff!important}
  ${S} .mc-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .mc-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .mc-table{height:auto}
  ${S} .mc-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .mc-cols,${S} .mc-stats{grid-template-columns:1fr;border-top:0}
  ${S} .mc-col,${S} .mc-col:first-child,${S} .mc-stat,${S} .mc-stat:first-child{padding:20px 0 14px;border-left:0;border-top:1px solid var(--line)}
  ${S} .mc-col::before,${S} .mc-stat::before{left:0}
  ${S} .mc-time .mc-no{font-size:40px}
  ${S} .mc-stat .big-number{font-size:52px}
  ${S} .mc-quote blockquote{font-size:25px}
  ${S} .mc-facts{grid-template-columns:1fr}
  ${S} .mc-facts div+div{padding-left:0;border-left:0;border-top:1px solid #2f4a68}
  ${S} .mc-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--mc-teal)!important}
  html${S}${S} .mc-figure .credit,html${S}${S} .mc-cover .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S}${S} .footer span:last-child{color:var(--ink)!important}
}
`,
  slides: String.raw`
<section class="slide active night mc-cover">
  <figure class="mc-bleed"><img src="https://cdn.stocksnap.io/img-thumbs/960w/W6GFOSFAXA.jpg" alt="ผู้บริหารหญิงยิ้มในบรรยากาศทำงาน" style="object-position:72% 36%"><figcaption class="credit">ภาพ: Matt Moloney / StockSnap (CC0 1.0)</figcaption></figure>
  ${head("Company profile 2026", "Meridian Solutions")}
  <div class="content">
    <h1 data-words>งานที่ซับซ้อน<br>ถูกออกแบบให้<span class="nobr">เดินหน้าได้</span></h1>
    <p class="mc-sub" data-animate>เราช่วยองค์กรออกแบบระบบบริการและประสบการณ์ลูกค้าให้ชัดขึ้น เร็วขึ้น และวัดผลได้จริง</p>
    <div class="mc-facts" data-animate>
      <div>ก่อตั้ง<b>2012</b></div><div>ทีมงาน<b>320 คน</b></div><div>สำนักงาน<b>4 ภูมิภาค</b></div>
    </div>
  </div>
  ${foot("Meridian Solutions · ตัวอย่าง", 1)}
</section>

<section class="slide">
  ${head("Why Meridian", "สิ่งที่เรายึดถือ")}
  <div class="content">
    <h2 data-animate>สร้างความชัดเจน ก่อนลงทุนกับความเร็ว</h2>
    <p class="mc-sub" data-animate>เราเริ่มจากคำถามที่ตรงที่สุดของธุรกิจ แล้วออกแบบทีม ระบบ และบริการให้ทำงานสอดกัน</p>
    <div class="mc-body">${cols([
      ["วิสัยทัศน์", "ทำให้การตัดสินใจทางธุรกิจชัดเจนและลงมือได้จริง"],
      ["พันธกิจ", "ออกแบบข้อมูล กระบวนการ และประสบการณ์ให้ทีมเห็นภาพเดียวกัน แล้วแปลงเป็นผลลัพธ์ที่วัดได้"],
      ["วิธีทำงาน", "ทำงานกับลูกค้าแบบพันธมิตรระยะยาว ตรวจความคืบหน้าเป็นรอบ และปรับแผนจากหลักฐานจริง"],
    ])}</div>
    <div class="mc-take" data-animate>ชัดเจนในทุกข้อความ · มีเหตุผลจากข้อมูลจริง · รับผิดชอบจนถึงผลลัพธ์</div>
  </div>
  ${foot("วิสัยทัศน์และพันธกิจ", 2)}
</section>

<section class="slide night">
  ${head("Company at a glance", "ภาพรวมองค์กร")}
  <div class="content">
    <h2 data-animate>ขนาดที่พร้อม และ<span class="nobr">ลงลึก</span>ในทุกรายละเอียด</h2>
    <p class="mc-sub" data-animate>ตัวเลขสำคัญของ Meridian Solutions ณ ปี 2026</p>
    <div class="mc-body"><div class="mc-stats" style="--n:3">
      <div class="mc-stat" data-animate><div class="big-number" data-count="14">14</div><span class="mc-unit">ปี</span><h3>ประสบการณ์</h3><p>ทำงานร่วมกับลูกค้าภาคธุรกิจตั้งแต่ปี 2012</p></div>
      <div class="mc-stat" data-animate><div class="big-number" data-count="320">320</div><span class="mc-unit">คน</span><h3>ผู้เชี่ยวชาญ</h3><p>ด้านกลยุทธ์ ข้อมูล และการออกแบบบริการ</p></div>
      <div class="mc-stat" data-animate><div class="big-number" data-count="86">86</div><span class="mc-unit">องค์กร</span><h3>ลูกค้าต่อเนื่อง</h3><p>ใช้บริการต่อเนื่องในปีล่าสุด</p></div>
    </div></div>
    <div class="mc-take" data-animate>ทุกตัวเลขในเอกสารนี้เป็นข้อมูลตัวอย่างสำหรับเทมเพลต</div>
  </div>
  ${foot("ข้อมูลตัวอย่าง ณ 2026", 3)}
</section>

<section class="slide">
  ${head("Service system", "บริการของเรา")}
  <div class="content">
    <h2 data-animate>บริการที่ต่อกันเป็นระบบเดียว</h2>
    <p class="mc-sub" data-animate>ตั้งแต่กำหนดทิศทางจนถึงส่งมอบ ทุกบริการออกแบบให้ส่งงานต่อกันได้</p>
    <div class="mc-body"><div class="mc-rows">
      <div class="mc-row" data-animate><div class="mc-code">S·01</div><h3>Strategy &amp; Service Design</h3><p>กำหนดทิศทางธุรกิจและบริการ แล้วแปลงเป็นแผนที่ลงมือได้</p></div>
      <div class="mc-row" data-animate><div class="mc-code">S·02</div><h3>Customer Insight</h3><p>วิจัยและวิเคราะห์ข้อมูลลูกค้าเพื่อหาโจทย์ที่ใช่</p></div>
      <div class="mc-row" data-animate><div class="mc-code">S·03</div><h3>Data Platform</h3><p>วางข้อมูลให้พร้อมใช้สำหรับทุกทีมในองค์กร</p></div>
      <div class="mc-row" data-animate><div class="mc-code">S·04</div><h3>Journey Transformation</h3><p>ปรับเส้นทางบริการให้ลูกค้าใช้งานได้ราบรื่น</p></div>
      <div class="mc-row" data-animate><div class="mc-code">S·05</div><h3>Capability Building</h3><p>พัฒนาทีมของลูกค้าให้ทำงานต่อได้เอง</p></div>
    </div></div>
  </div>
  ${foot("บริการหลัก 5 กลุ่ม", 4)}
</section>

<section class="slide mc-photo">
  <figure class="mc-figure"><img src="https://cdn.stocksnap.io/img-thumbs/960w/7HRFNYC7GU.jpg" alt="อาคารสำนักงานสมัยใหม่ขององค์กรตัวอย่าง" loading="lazy" style="object-position:center 44%"><figcaption class="credit">ภาพ: Verne Ho / StockSnap (CC0 1.0)</figcaption></figure>
  ${head("Our footprint", "สำนักงาน")}
  <div class="content">
    <h2 data-animate>ใกล้ลูกค้าใน 4 ภูมิภาค</h2>
    <p class="mc-sub" data-animate>แต่ละสำนักงานมีบทบาทเฉพาะ และทำงานบนข้อมูลชุดเดียวกัน</p>
    <div class="mc-body"><div class="mc-list">
      <div class="mc-item" data-animate>${icon("map-pin")}<div><h3>กรุงเทพฯ · สำนักงานใหญ่</h3><p>ทีมกลยุทธ์ ข้อมูล และการเงิน</p></div></div>
      <div class="mc-item" data-animate>${icon("map-pin")}<div><h3>เชียงใหม่ · ภาคเหนือ</h3><p>งานวิจัยลูกค้าและบริการภาคสนาม</p></div></div>
      <div class="mc-item" data-animate>${icon("map-pin")}<div><h3>ขอนแก่น · ภาคอีสาน</h3><p>บริการภาครัฐและพันธมิตรชุมชน</p></div></div>
      <div class="mc-item" data-animate>${icon("map-pin")}<div><h3>หาดใหญ่ · ภาคใต้</h3><p>บริการลูกค้าภูมิภาคและพันธมิตร</p></div></div>
    </div></div>
  </div>
  ${foot("สำนักงาน 4 แห่ง · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide night">
  ${head("Our journey", "เส้นทางของเรา")}
  <div class="content">
    <h2 data-animate>เติบโตจากคำถามแรกของลูกค้าหนึ่งราย</h2>
    <p class="mc-sub" data-animate>สี่ช่วงสำคัญจากทีม 8 คน สู่ทีม 320 คนใน 4 ภูมิภาค</p>
    <div class="mc-body">${cols([
      ["เริ่มก่อตั้งในกรุงเทพฯ", "ทีม 8 คน เริ่มจากงานออกแบบบริการและกระบวนการ", "2012"],
      ["เปิดสำนักงานเชียงใหม่", "ขยายงานวิจัยลูกค้าและบริการภาคเหนือ", "2016"],
      ["เปิดทีม Data &amp; AI", "เชื่อมข้อมูลลูกค้ากับการตัดสินใจทางธุรกิจ", "2021"],
      ["ครบ 4 ภูมิภาค", "ทีมงาน 320 คน และพันธมิตรใน 4 ประเทศ", "2026"],
    ], 4, "mc-time")}</div>
    <div class="mc-take" data-animate>ทุกการขยายงานเริ่มจากโจทย์ของลูกค้าที่ทำงานกับเราอยู่แล้ว</div>
  </div>
  ${foot("ประวัติองค์กร", 6)}
</section>

<section class="slide">
  ${head("The people", "ทีมผู้บริหาร")}
  <div class="content">
    <h2 data-animate>ทีมที่คิดต่าง แต่ไปทางเดียวกัน</h2>
    <p class="mc-sub" data-animate>ผู้นำแต่ละสายงานดูแลโครงการร่วมกันตั้งแต่วันแรก</p>
    <div class="mc-body" data-animate><div class="table-scroll" style="width:100%"><table class="mc-table">
      <thead><tr><th>ชื่อ</th><th>ตำแหน่ง</th><th>ดูแลเรื่อง</th></tr></thead>
      <tbody>
        <tr><td>นภัส สุขสม</td><td>Chief Executive Officer</td><td>ทิศทางองค์กรและลูกค้าหลัก</td></tr>
        <tr><td>ธนกิตติ์ ใจดี</td><td>Head of Strategy</td><td>กลยุทธ์ธุรกิจและการออกแบบบริการ</td></tr>
        <tr><td>ปวีณา รุ่งเรือง</td><td>Head of Customer Insight</td><td>งานวิจัยลูกค้าและการทดสอบบริการ</td></tr>
        <tr><td>อาริสา แสงทอง</td><td>Head of Data &amp; AI</td><td>แพลตฟอร์มข้อมูลและการวัดผล</td></tr>
      </tbody>
    </table></div></div>
    <div class="mc-take" data-animate>ชื่อและบทบาทเป็นข้อมูลตัวอย่าง</div>
  </div>
  ${foot("ทีมผู้บริหาร", 7)}
</section>

<section class="slide">
  ${head("Selected partners", "ลูกค้าและพันธมิตร")}
  <div class="content">
    <h2 data-animate>ทำงานร่วมกับองค์กรที่หลากหลาย</h2>
    <p class="mc-sub" data-animate>ลูกค้าที่ใช้บริการต่อเนื่องในปีล่าสุด แยกตามอุตสาหกรรม</p>
    <div class="mc-body" data-animate><div class="table-scroll" style="width:100%"><table class="mc-table">
      <thead><tr><th>องค์กร</th><th>อุตสาหกรรม</th><th>ระยะเวลาที่ร่วมงาน</th></tr></thead>
      <tbody>
        <tr><td>Meridian Retail</td><td>ค้าปลีก</td><td>6 ปี</td></tr>
        <tr><td>Northline Bank</td><td>การเงิน</td><td>4 ปี</td></tr>
        <tr><td>Aster Logistics</td><td>โลจิสติกส์</td><td>3 ปี</td></tr>
        <tr><td>Vana Energy</td><td>พลังงาน</td><td>5 ปี</td></tr>
        <tr><td>Thrive Health</td><td>สุขภาพ</td><td>2 ปี</td></tr>
      </tbody>
    </table></div></div>
    <div class="mc-take" data-animate>ชื่อองค์กรทั้งหมดเป็นตัวอย่าง ไม่ใช่ลูกค้าจริง</div>
  </div>
  ${foot("ข้อมูลตัวอย่าง", 8)}
</section>

<section class="slide night">
  ${head("Voice from the field", "เสียงจากลูกค้า")}
  <div class="content">
    <h2 data-animate>สิ่งที่ลูกค้าเห็นหลังจบโครงการ</h2>
    <p class="mc-sub" data-animate>จากโครงการเปลี่ยนผ่านบริการของบริษัทบริการสุขภาพ</p>
    <div class="mc-body"><div class="mc-quote" data-animate>
      <blockquote>“สิ่งที่เปลี่ยนไม่ใช่แค่ระบบ แต่คือวิธีที่ทีมคุยกันและตัดสินใจร่วมกัน”</blockquote>
      <cite><b>ผู้บริหารลูกค้า (ตัวอย่าง)</b> · บริษัทบริการสุขภาพ</cite>
    </div></div>
    <div class="mc-take" data-animate>คำกล่าวตัวอย่าง ต้องได้รับอนุญาตจากลูกค้าก่อนเผยแพร่จริง</div>
  </div>
  ${foot("กรณีศึกษา", 9)}
</section>

<section class="slide">
  ${head("Let's build the next move", "ติดต่อเรา")}
  <div class="content">
    <h2 data-animate>มีโจทย์ที่ต้องทำให้ชัดและเดินหน้า?</h2>
    <p class="mc-sub" data-animate>เริ่มจากการคุย 45 นาที เพื่อทำความเข้าใจโจทย์และผลลัพธ์ที่ต้องการ</p>
    <div class="mc-body">${cols([
      ["นัดคุยโจทย์", `<span class="mc-contact">${icon("envelope-simple")}hello@meridian.example</span>`],
      ["โทรหาทีมงาน", `<span class="mc-contact">${icon("phone")}+66 2 000 0000</span>`],
      ["แวะสำนักงาน", `<span class="mc-contact">${icon("map-pin")}อาคารสำนักงานตัวอย่าง · กรุงเทพฯ</span>`],
    ])}</div>
    <div class="mc-take" data-animate>ฟังโจทย์ กำหนดผลลัพธ์ร่วม แล้วเริ่มงานจากหลักฐานจริง</div>
  </div>
  ${foot("MERIDIAN / 2026", 10)}
</section>`,
};
