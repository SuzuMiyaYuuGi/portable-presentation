// Voyage Journal: a slow-travel magazine issue on the frame system. Every content slide keeps the same
// frame (kicker row → headline + one context line → one band → takeaway → issue footer); sand and deep-ocean
// slides are the only rhythm. Signature: a dashed route line with a stop dot, used on numbered columns only.
// Brand, prices and the traveller note are fictional samples.
const S = '[data-style="voyage"]';
const brand = "Voyage Journal";
const wm = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">VY</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const credit = (who, lic, file) => `<a href="${wm(file)}">ภาพ: ${who} / Wikimedia Commons (${lic})</a>`;
const cols = (items, cls = "") => `<div class="vy-cols ${cls}" style="--n:${items.length}">
${items.map((x, i) => `      <div class="vy-col" data-animate><div class="vy-no">${x[2] || String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "voyage",
  name: "Voyage Journal",
  category: "travel",
  register: "tourism",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Serif+Display&family=Taviraj:wght@300;400;500;600;700&display=swap",
  icons: [["compass", "thin"], ["map-trifold", "thin"], ["sun-horizon", "light"], ["path", "thin"], ["images", "light"], ["thermometer-simple", "light"], ["quotes", "light"], ["suitcase-rolling", "light"], ["arrow-up-right", "light"], ["airplane-tilt", "light"]],
  routing: {
    useWhen: "A destination, island, resort or curated travel itinerary needs to feel like a collectible luxury magazine issue",
    fonts: "DM Serif Display + DM Sans EN · Taviraj TH",
    grammar: "warm sand and deep-ocean slides on one fixed frame, full-bleed photo cover and closing with a dark scrim, photo edge panels with credits, serif headlines, numbered day columns joined by a dashed terracotta route line, ruled stop rows, a season table with an ocean head row, takeaway line with a brass left rule, issue footer",
    avoid: "cards, shadows, glass, gradient surfaces, small framed photos or photo grids, crowded day-by-day lists, changing the frame between slides",
  },
  credits: "Fabio Achilli / Wikimedia Commons (CC BY 2.0); kallerna / Wikimedia Commons (CC BY-SA 4.0); eric molina / Wikimedia Commons (CC BY 2.0); Victor Filippov / Wikimedia Commons (CC0 1.0); Alexey Komarov / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{--a1:#164f56;--a2:#a77c43;--a3:#c66d4e;--grad:linear-gradient(90deg,#a77c43,#a77c43);--bg0:#f1e4cd;--bg1:#f6eddc;--ink:#142727;--muted:#443e34;--line:#cdbb9b;--glass:#f6eddc;--soft:#e8d8bc;--on-a1:#ffffff;--slide-bg:#f1e4cd;--media-r:0;--th-ink:#ffffff;
  --vy-sea:#164f56;--vy-route:#b0563a;--vy-brass:#a77c43;--vy-zebra:#e9dbc0;
  --sans:"DM Sans","Taviraj","Leelawadee UI",Tahoma,sans-serif;--display:"DM Serif Display","Taviraj","Noto Serif Thai",Georgia,serif;--thai:"Taviraj","Leelawadee UI",serif}
${S} .bg{background:#f1e4cd}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink);font-family:var(--sans)}
${S} .slide::before{height:5px;background:var(--vy-sea);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#ffffff;--muted:#d3e2de;--line:#4d7c80;--vy-sea:#e8c48e;--vy-route:#f09a78;--vy-brass:#e8c48e;--vy-zebra:transparent;--slide-bg:#0f3a40}
${S} .slide.night::before{background:#e8c48e}

/* frame */
${S} .header{min-height:36px;position:relative;z-index:2}
html${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--vy-sea);font-family:var(--sans);font-size:13px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:3px;background:var(--vy-brass);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;min-width:0;height:30px;border-radius:50%;background:var(--vy-sea);color:var(--slide-bg);font-family:var(--display);font-size:13px;font-weight:400;box-shadow:none}
html${S} .brand-text strong{font-family:var(--display);font-size:15px;font-weight:400;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible;position:relative;z-index:1}
${S} h1,${S} h2{font-family:var(--display);font-weight:600;color:var(--ink);margin:0}
${S} h2{font-size:42px;line-height:1.28;letter-spacing:0;max-width:1080px}
${S} h3{font-family:var(--thai);font-size:22px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .vy-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .vy-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .vy-body>*{flex:1}
${S} .vy-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--vy-brass);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .footer span,${S} .footer a{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--vy-sea)}

/* numbered columns; the day variant draws the route line */
${S} .vy-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .vy-col{display:flex;flex-direction:column;padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .vy-col:first-child{padding-left:0;border-left:0}
${S} .vy-col:last-child{padding-right:0}
${S} .vy-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .vy-no{display:flex;align-items:center;gap:14px;margin-bottom:20px;font-family:var(--display);font-size:36px;line-height:1.2;color:var(--vy-sea)}
${S} .vy-no::after{content:"";flex:1;height:1px;background:var(--line)}
${S} .vy-route .vy-col{border-left:0}
${S} .vy-route .vy-no::before{content:"";order:2;width:11px;height:11px;border-radius:50%;border:2px solid var(--vy-route);flex:none}
${S} .vy-route .vy-no::after{order:3;height:0;background:none;border-top:2px dashed var(--vy-route)}
${S} .vy-route .vy-col:last-child .vy-no::after{border-top-style:solid;max-width:40px}
${S} .vy-no small{display:block;font-family:var(--sans);font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
${S} .vy-col .vy-meta{display:block;margin-top:auto;padding-top:12px;border-top:1px solid var(--line);font-size:15px;font-weight:600;letter-spacing:.04em;color:var(--vy-sea)}
@media(min-width:721px){${S} .vy-route .vy-meta{min-height:60px}${S} .vy-facts:has(.vy-contact){grid-template-columns:1.35fr 1fr 1fr}}
${S} .vy-price{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);font-family:var(--display);font-size:44px;line-height:1.2;color:var(--vy-sea)}
${S} .vy-price small{font-family:var(--sans);font-size:15px;color:var(--muted);margin-left:6px}

/* big numbers */
${S} .vy-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%;border-top:3px solid var(--vy-sea)}
${S} .vy-stat{padding:22px 28px 6px;border-left:1px solid var(--line)}
${S} .vy-stat:first-child{padding-left:0;border-left:0}
${S} .vy-big{font-family:var(--display);font-size:88px;line-height:1.1;color:var(--vy-sea)}
${S} .vy-big small{font-family:var(--sans);font-size:26px;margin-left:6px}
${S} .vy-stat h3{margin-top:16px;font-size:24px}
${S} .vy-stat p{font-size:19px;line-height:1.55;margin:8px 0 0}

/* ruled rows: code · title · description */
${S} .vy-rows{display:flex;flex-direction:column;width:100%}
${S} .vy-row{flex:1;display:grid;grid-template-columns:var(--cols,16% 28% 1fr);align-items:center;gap:0 20px;padding:12px 0;border-top:1px solid var(--line)}
${S} .vy-row:last-child{border-bottom:1px solid var(--line)}
${S} .vy-row p{margin:0;font-size:18px;line-height:1.5}
${S} .vy-code{font-family:var(--display);font-size:30px;line-height:1.2;color:var(--vy-route)}
${S} .vy-code small{display:block;font-family:var(--sans);font-size:14px;letter-spacing:.06em;color:var(--muted)}

/* table */
${S} .table-scroll{height:100%}
${S} .vy-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .vy-table th{background:#164f56;color:#ffffff;font-size:15.5px;font-weight:600;text-align:left;padding:11px 16px}
${S} .vy-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid #c7b291;color:var(--ink)}
${S} .vy-table td:first-child{width:22%;font-family:var(--display);font-size:22px;color:var(--vy-sea)}
${S} .vy-table tbody tr:nth-child(odd){background:var(--vy-zebra)}

/* photo edge panel */
${S} .vy-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#0f3a40}
${S} .vy-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .vy-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;line-height:1.4;color:#ffffff;background:rgba(8,30,33,.88)}
${S} .vy-figure .credit a{color:#ffffff}
${S} .slide.vy-photo{padding-right:calc(36% + 52px)}
${S} .vy-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .vy-item{display:grid;grid-template-columns:56px 1fr;gap:0 8px;border-top:1px solid var(--line);padding:14px 0}
${S} .vy-item b{font-family:var(--display);font-size:24px;font-weight:400;line-height:1.3;color:var(--vy-route)}
${S} .vy-item h3{font-size:21px}
${S} .vy-item p{grid-column:2;font-size:18px;line-height:1.5;margin:2px 0 0}
${S} .vy-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .vy-quote blockquote{margin:0;font-family:var(--display);font-size:36px;line-height:1.45;color:var(--ink)}
${S} .vy-quote p{font-size:18px;line-height:1.5;margin:18px 0 0}

/* full-bleed cover and closing */
${S} .slide.vy-bleed{--ink:#ffffff;--muted:#ece3d2;--line:rgba(255,255,255,.42);--vy-sea:#ffffff;--vy-brass:#e8c48e;--slide-bg:#0f3a40;padding:34px 66px 22px}
${S} .slide.vy-bleed::before{display:none}
${S} .vy-photo-bg{position:absolute;inset:0;margin:0;z-index:0;background:#0f3a40}
${S} .vy-photo-bg img{width:100%;height:100%;object-fit:cover;display:block}
${S} .vy-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,30,34,.82) 0,rgba(7,30,34,0) 17%,rgba(7,30,34,0) 42%,rgba(7,30,34,.88) 100%),linear-gradient(90deg,rgba(7,30,34,.9) 0%,rgba(7,30,34,.76) 46%,rgba(7,30,34,.28) 84%)}
${S} .vy-bleed .content{max-width:720px;justify-content:flex-end}
html${S} .vy-bleed h1{font-size:60px;line-height:1.28;margin:22px 0 18px;color:#ffffff}
html${S} .vy-bleed h1 .vy-en{display:block;font-family:"DM Serif Display",Georgia,serif;font-size:36px;font-weight:400;color:#e8c48e}
${S} .vy-bleed .vy-sub{font-size:21px;color:#f6f1e7}
${S} .vy-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:34px;margin-bottom:22px;border-top:1px solid var(--line)}
${S} .vy-facts div{padding:12px 18px 0 0}
${S} .vy-facts small{display:block;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#e8c48e}
${S} .vy-facts b{display:block;margin-top:4px;font-size:19px;font-weight:600;line-height:1.45;color:#ffffff}
${S} .vy-contact{display:inline-flex;align-items:center;gap:8px}
${S} .vy-contact .ph-icon{width:18px;height:18px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:vyRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:vyWord;animation-duration:.55s}
@keyframes vyRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes vyWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.vy-photo,${S} .slide.vy-bleed{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .vy-sub{font-size:17px}
  html${S} .vy-bleed h1{font-size:38px}
  html${S} .vy-bleed h1 .vy-en{font-size:26px}
  ${S} .vy-photo-bg::after{background:rgba(7,30,34,.78)}
  ${S} .vy-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .vy-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .vy-table{height:auto}
  ${S} .vy-row{flex:none}
  ${S} .vy-cols,${S} .vy-stats,${S} .vy-facts{grid-template-columns:1fr;gap:0}
  ${S} .vy-col,${S} .vy-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .vy-route .vy-col{border-top:0}
  ${S} .vy-no{margin-bottom:10px;font-size:30px}
  ${S} .vy-stats{border-top:0}
  ${S} .vy-stat,${S} .vy-stat:first-child{padding:16px 0;border-left:0;border-top:3px solid var(--vy-sea)}
  ${S} .vy-big{font-size:50px}
  ${S} .vy-row{grid-template-columns:1fr;gap:4px}
  ${S} .vy-quote blockquote{font-size:26px}
  ${S} .vy-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--vy-sea)!important}
  html${S}${S} .vy-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S}${S} .footer a{color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active vy-bleed">
  <figure class="vy-photo-bg"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Koh_Phangan%2C_Bottle_Beach_%286217794395%29.jpg/1280px-Koh_Phangan%2C_Bottle_Beach_%286217794395%29.jpg" alt="หาดบอทเทิล เกาะพะงัน ในแสงเช้าวันใส" style="object-position:center 55%"></figure>
  <div class="header">
    <div class="kicker">The Gulf Edition · Issue 07</div>
    <div class="brand"><div class="mark brand-initials">VY</div><div class="brand-text"><strong>${brand}</strong><span>ฉบับที่ 07 · Slow Travel</span></div></div>
  </div>
  <div class="content">
    <h1 data-animate>เกาะพะงัน <span class="vy-en">Island Hours</span></h1>
    <p class="vy-sub" data-animate>ตื่นมาพร้อมแสงแรกที่ทอดเหนืออ่าว ใช้ทั้งวันไปกับการรอเรือลำเดียว และปล่อยให้ค่ำคืนมาถึงช้ากว่าที่เคย</p>
    <div class="vy-facts" data-animate>
      <div><small>Coordinates</small><b>9.73° N · 100.00° E</b></div>
      <div><small>Journey</small><b>4 วัน 3 คืน</b></div>
      <div><small>Season</small><b>มกราคม–เมษายน</b></div>
    </div>
  </div>
  ${foot(credit("Fabio Achilli", "CC BY 2.0", "Koh_Phangan,_Bottle_Beach_(6217794395).jpg"), 1)}
</section>

<section class="slide vy-photo">
  <figure class="vy-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Phasawan_viewpoint_Ko_Pha_Ngan_1.jpg/1280px-Phasawan_viewpoint_Ko_Pha_Ngan_1.jpg" alt="จุดชมวิวพาสวรรค์มองเห็นอ่าวและป่าบนเกาะพะงัน" loading="lazy"><figcaption class="credit">${credit("kallerna", "CC BY-SA 4.0", "Phasawan_viewpoint_Ko_Pha_Ngan_1.jpg")}</figcaption></figure>
  ${head("In this issue", "สารบัญ")}
  <div class="content">
    <h2 data-animate>สี่วันบนเกาะ<br>ที่เวลาช้าลง</h2>
    <p class="vy-sub" data-animate>ฉบับนี้พาเดินทางจากท่าเรือถึงอ่าวลับ ในจังหวะที่ไม่ต้องรีบ</p>
    <div class="vy-body"><div class="vy-list">
      <div class="vy-item" data-animate><b>01</b><h3>จุดหมายที่ถูกเลือก</h3><p>อ่าว น้ำใส และจังหวะของเกาะ</p></div>
      <div class="vy-item" data-animate><b>02</b><h3>เส้นทางสี่วัน</h3><p>จากท่าเรือถึงอ่าวลับ</p></div>
      <div class="vy-item" data-animate><b>03</b><h3>สี่จุดที่ควรแวะ</h3><p>ใช้เวลาให้เต็มในแต่ละอ่าว</p></div>
      <div class="vy-item" data-animate><b>04</b><h3>แพ็กเกจการเดินทาง</h3><p>จัดวันตามจังหวะที่คุณต้องการ</p></div>
    </div></div>
  </div>
  ${foot("Voyage Journal · In this issue", 2)}
</section>

<section class="slide">
  ${head("Destination", "จุดหมายที่ถูกเลือก")}
  <div class="content">
    <h2 data-animate>แสงเช้า ทะเลเงียบ และวันที่ไม่ต้องรีบ</h2>
    <p class="vy-sub" data-animate>มกราคมถึงเมษายน เกาะเขียว ทะเลสงบ และถนนว่างพอสำหรับจักรยานคันเดียว</p>
    <div class="vy-body"><div class="vy-stats">
      <div class="vy-stat" data-animate><div class="vy-big">06:15</div><h3>พระอาทิตย์ขึ้น</h3><p>แสงแรกเหนืออ่าวฝั่งตะวันออก ช่วงเวลาที่ทะเลนิ่งที่สุดของวัน</p></div>
      <div class="vy-stat" data-animate><div class="vy-big">3.8<small>km</small></div><h3>ทางเดินสู่หาดลับ</h3><p>เดินเลียบชายฝั่งไปหาดที่เข้าถึงได้ด้วยเท้าหรือเรือเท่านั้น</p></div>
      <div class="vy-stat" data-animate><div class="vy-big">27<small>°C</small></div><h3>ลมทะเลตลอดวัน</h3><p>อากาศเย็นพอให้ขี่จักรยานรอบเกาะได้โดยไม่ต้องหลบแดด</p></div>
    </div></div>
    <div class="vy-take" data-animate>จอดดูพระอาทิตย์ตกได้ทุกอ่าว โดยไม่ต้องเร่งเวลา</div>
  </div>
  ${foot("Voyage Journal · Destination", 3)}
</section>

<section class="slide">
  ${head("Itinerary", "สี่วันบนเกาะ")}
  <div class="content">
    <h2 data-animate>สี่วัน หนึ่งเส้นทางส่วนตัว</h2>
    <p class="vy-sub" data-animate>เริ่มจากท่าเรือ แล้วค่อย ๆ ใช้เวลากับทุกจุด เว้นที่ว่างไว้สำหรับนั่งมองทะเล</p>
    <div class="vy-body">${cols([
      ["ถึงท่าเรือ ปล่อยกระเป๋าไว้", "เช็กอินบ่ายสาม เดินลงหาดหน้าที่พัก กินข้าวเย็นริมน้ำก่อนพระอาทิตย์ตก</p><p class=\"vy-meta\">Thong Sala · 35 min", "<small>Day</small>01"],
      ["ขี่รอบเหนือ ถึงอ่าวลับ", "ออกจากโฉลกหลำแต่เช้าไปหาดบอทเทิล แวะร้านกาแฟริมเนินก่อนแดดจัด</p><p class=\"vy-meta\">Chaloklum → Bottle Beach · 45 min", "<small>Day</small>02"],
      ["ข้ามอ่าว สู่ท้องนายปาน", "นั่งเรือหางยาวไปอีกฝั่งที่เงียบกว่า มีเวลาส่วนตัวบนน้ำครึ่งวัน</p><p class=\"vy-meta\">Bottle Beach → Thong Nai Pan · 25 min", "<small>Day</small>03"],
      ["เก็บแสงสุดท้าย", "ไม่ต้องแวะจุดใหม่ นั่งกินข้าวเช้า<span class=\"nobr\">ช้า ๆ</span> แล้วกลับท่าเรือรอบบ่าย</p><p class=\"vy-meta\">Thong Nai Pan → Thong Sala · 40 min", "<small>Day</small>04"],
    ], "vy-route")}</div>
    <div class="vy-take" data-animate>เวลาเดินทางเป็นตัวอย่าง ปรับตามรอบเรือและสภาพอากาศจริง</div>
  </div>
  ${foot("Voyage Journal · Itinerary", 4)}
</section>

<section class="slide night">
  ${head("Field map", "สี่จุดที่ควรแวะ")}
  <div class="content">
    <h2 data-animate>เส้นทางที่ไม่ต้องแข่งกับใคร</h2>
    <p class="vy-sub" data-animate>สี่จุดตามเส้นทางรวมประมาณ 38 กิโลเมตร ใช้เวลาแต่ละจุดให้เต็มก่อนไปต่อ</p>
    <div class="vy-body"><div class="vy-rows">
      <div class="vy-row" data-animate><div class="vy-code">01<small>Thong Sala</small></div><h3>ท่าเรือท้องศาลา</h3><p>จุดเริ่มต้น ใช้เวลา 35 นาทีจากสนามบินสมุยเมื่อรวมเรือข้ามฟาก</p></div>
      <div class="vy-row" data-animate><div class="vy-code">02<small>Chaloklum</small></div><h3>อ่าวโฉลกหลำ</h3><p>ช่วงเช้าน้ำนิ่ง เหมาะกับพายบอร์ดและถ่ายเงาภูเขาบนผิวน้ำ</p></div>
      <div class="vy-row" data-animate><div class="vy-code">03<small>Bottle Beach</small></div><h3>หาดบอทเทิล</h3><p>เข้าถึงด้วยเรือหรือทางเดินป่า จุดพักกลางวันก่อนข้ามอ่าว</p></div>
      <div class="vy-row" data-animate><div class="vy-code">04<small>Thong Nai Pan</small></div><h3>ท้องนายปาน</h3><p>ที่พักสองคืนสุดท้าย เงียบกว่าฝั่งใต้ และมีร้านอาหารเปิดถึงค่ำ</p></div>
    </div></div>
    <div class="vy-take" data-animate>ออกจากท่าเรือก่อนเที่ยง เพื่อเลี่ยงแดดจัดบนถนนสายเหนือ</div>
  </div>
  ${foot("Voyage Journal · Field map", 5)}
</section>

<section class="slide vy-photo">
  <figure class="vy-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Thong_Nai_Pan_beach_Ko_Phangan.jpg/1280px-Thong_Nai_Pan_beach_Ko_Phangan.jpg" alt="หาดท้องนายปานและน้ำทะเลสีฟ้า" loading="lazy"><figcaption class="credit">${credit("kallerna", "CC BY-SA 4.0", "Thong_Nai_Pan_beach_Ko_Phangan.jpg")}</figcaption></figure>
  ${head("Light study", "แสงและน้ำ")}
  <div class="content">
    <h2 data-animate>ท้องนายปาน<br>อ่าวที่แสงเปลี่ยนทั้งวัน</h2>
    <p class="vy-sub" data-animate>สามช่วงเวลาที่ควรอยู่บนหาดนี้ เมื่อมีเวลาเหลือในวันที่สาม</p>
    <div class="vy-body"><div class="vy-list">
      <div class="vy-item" data-animate><b>07</b><h3>น้ำใสที่สุด</h3><p>เจ็ดโมงเช้า ลมยังไม่มา มองเห็นพื้นทรายจากบนเรือ</p></div>
      <div class="vy-item" data-animate><b>14</b><h3>เงาต้นไม้ริมอ่าว</h3><p>บ่ายสองโมง หลบแดดใต้แนวต้นไม้และอ่านหนังสือ</p></div>
      <div class="vy-item" data-animate><b>18</b><h3>แสงทองบนเนินเขา</h3><p>หกโมงเย็น แสงสุดท้ายส่องเนินฝั่งตะวันออกของอ่าว</p></div>
    </div></div>
  </div>
  ${foot("Voyage Journal · Light study", 6)}
</section>

<section class="slide">
  ${head("The best window", "ฤดูกาลที่ควรไป")}
  <div class="content">
    <h2 data-animate>เลือกเดือนที่ทะเลสงบที่สุด</h2>
    <p class="vy-sub" data-animate>ข้อมูลสภาพอากาศเป็นตัวอย่าง ตรวจพยากรณ์จริงก่อนจองเรือทุกครั้ง</p>
    <div class="vy-body" data-animate><div class="table-scroll" style="width:100%"><table class="vy-table">
      <thead><tr><th>ช่วงเดือน</th><th>ทะเลและท้องฟ้า</th><th>เหมาะกับ</th></tr></thead>
      <tbody>
        <tr><td>ม.ค.–เม.ย.</td><td>คลื่นเบา ท้องฟ้าโปร่ง น้ำทะเลราว 28°C</td><td>ลงเรือหางยาวตอนเช้าและเดินป่าไปหาดลับ</td></tr>
        <tr><td>พ.ค.–ก.ย.</td><td>ฝนบ้างช่วงบ่าย ทะเลยังเรียบในตอนเช้า</td><td>พักริมหาดและขี่จักรยานรอบเกาะ</td></tr>
        <tr><td>ต.ค.–ธ.ค.</td><td>มรสุมตะวันออกเฉียงเหนือ คลื่นแรง</td><td>คาเฟ่และที่พักฝั่งตะวันตก งดออกเรือ</td></tr>
      </tbody>
    </table></div></div>
    <div class="vy-take" data-animate>มกราคมถึงเมษายนคือช่วงที่เรือออกได้เกือบทุกเช้า เวลา 07:30</div>
  </div>
  ${foot("Voyage Journal · Best window", 7)}
</section>

<section class="slide vy-photo">
  <figure class="vy-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Ko_Pha_Ngan%2C_Thailand_%28Unsplash%29.jpg/1280px-Ko_Pha_Ngan%2C_Thailand_%28Unsplash%29.jpg" alt="นักเดินทางยืนอยู่ริมน้ำที่เกาะพะงัน" loading="lazy"><figcaption class="credit"><a href="${wm("Ko_Pha_Ngan,_Thailand_(Unsplash).jpg")}">ภาพ: Victor Filippov / Wikimedia Commons (CC0 1.0)</a></figcaption></figure>
  ${head("Traveller's note", "เสียงจากนักเดินทาง")}
  <div class="content">
    <h2 data-animate>สิ่งที่จำได้หลังกลับบ้าน</h2>
    <p class="vy-sub" data-animate>ตัวอย่างข้อความ ไม่ใช่รีวิวจริง</p>
    <div class="vy-body"><div class="vy-quote" data-animate>
      <blockquote>“สิ่งที่จำได้ที่สุดไม่ใช่จุดหมาย แต่คือวันที่เราไม่มีกำหนดการ”</blockquote>
      <p>บันทึกนักเดินทางตัวอย่าง · นักเขียนสมมติสำหรับเทมเพลต · ทริป 4 วัน 3 คืน</p>
    </div></div>
    <div class="vy-take" data-animate>ข้อความนี้สาธิตโทนของหน้าสัมภาษณ์ ห้ามอ้างเป็นประสบการณ์จริง</div>
  </div>
  ${foot("Voyage Journal · Traveller's note", 8)}
</section>

<section class="slide">
  ${head("Private journeys", "แพ็กเกจการเดินทาง")}
  <div class="content">
    <h2 data-animate>เลือกจังหวะการเดินทางของคุณ</h2>
    <p class="vy-sub" data-animate>ราคาต่อคนสำหรับทริป 4 วัน 3 คืน เป็นราคาตัวอย่างสำหรับเทมเพลต</p>
    <div class="vy-body"><div class="vy-cols" style="--n:3">
      <div class="vy-col" data-animate><div class="vy-no"><small>The quiet edit</small></div><h3>Slow Escape</h3><p>ที่พักริมทะเล 3 คืน รถรับส่งท่าเรือ และแผนที่เส้นทางส่วนตัว</p><div class="vy-price">฿18,900<small>/ คน</small></div></div>
      <div class="vy-col" data-animate><div class="vy-no"><small>Most selected</small></div><h3>Island Hours</h3><p>ที่พักวิวทะเล 3 คืน เรือหางยาวส่วนตัว 1 วัน ดินเนอร์ชายหาด 1 มื้อ และรถรับส่ง</p><div class="vy-price">฿27,500<small>/ คน</small></div></div>
      <div class="vy-col" data-animate><div class="vy-no"><small>By arrangement</small></div><h3>The Whole Island</h3><p>วิลล่าส่วนตัว 4 คืน เชฟและไกด์ประจำทริป เส้นทางที่ออกแบบเฉพาะ</p><div class="vy-price">เฉพาะกลุ่ม</div></div>
    </div></div>
    <div class="vy-take" data-animate>สอบถามรูปแบบและราคาจริงก่อนยืนยันการจอง</div>
  </div>
  ${foot("Voyage Journal · Private journeys", 9)}
</section>

<section class="slide vy-bleed">
  <figure class="vy-photo-bg"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Sunset_over_Gulf_of_Thailand%2C_Ko_Pha_Ngan%2C_April%2C_2018-1.jpg/1280px-Sunset_over_Gulf_of_Thailand%2C_Ko_Pha_Ngan%2C_April%2C_2018-1.jpg" alt="พระอาทิตย์ตกเหนืออ่าวไทยที่เกาะพะงัน" loading="lazy"></figure>
  ${head("Departure", "เก็บแสงสุดท้าย")}
  <div class="content">
    <h2 data-animate>เก็บแสงสุดท้าย<br>ไว้ที่อ่าวไทย</h2>
    <p class="vy-sub" data-animate>ออกเดินทางในจังหวะของคุณ แล้วปล่อยให้เกาะเป็นคนกำหนดเวลาที่เหลือ</p>
    <div class="vy-facts" data-animate>
      <div><small>Plan your issue</small><b><span class="vy-contact"><span class="ph-icon" data-phosphor-icon="envelope-simple" data-phosphor-weight="light" aria-hidden="true"></span>hello@example.travel</span></b></div>
      <div><small>Private itinerary</small><b>นัดหมายล่วงหน้า</b></div>
      <div><small>Sample brand</small><b>${brand}</b></div>
    </div>
  </div>
  ${foot(credit("Alexey Komarov", "CC BY-SA 4.0", "Sunset_over_Gulf_of_Thailand,_Ko_Pha_Ngan,_April,_2018-1.jpg"), 10)}
</section>`,
};
