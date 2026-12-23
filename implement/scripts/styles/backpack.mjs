// Backpack Scrapbook: a youth trip journal on the frame system. Every content slide keeps the same frame
// (kicker row → headline + one context line → one band → takeaway → footer); kraft-paper slides alternate with
// forest-night slides. Signature: hand-written Caveat numbers and stop markers, used on columns and rows only.
// The brand, budget and journal note are fictional samples.
const S = '[data-style="backpack"]';
const brand = "ตั๋วใบเดียว";
const wm = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;
const credit = (who, lic, file) => `<a href="${wm(file)}">ภาพ: ${who} / Wikimedia Commons (${lic})</a>`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">BP</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, lead = "") => `<div class="bp-cols" style="--n:${items.length}">
${items.map((x, i) => `      <div class="bp-col" data-animate><div class="bp-no">${lead}${i + 1}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "backpack",
  name: "Backpack Scrapbook",
  category: "travel",
  register: "tourism",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Itim&family=Nunito:wght@400;600;700;800;900&display=swap",
  icons: [["map-pin", "fill"], ["path", "bold"], ["notebook", "bold"], ["images", "bold"], ["wallet", "bold"], ["lightbulb", "fill"], ["backpack", "bold"], ["quotes", "fill"], ["paper-plane-tilt", "fill"]],
  routing: {
    useWhen: "A trip recap, youth travel journal, backpacking itinerary or friendly destination campaign should feel personal and tactile",
    fonts: "Nunito + Caveat EN · Itim TH",
    grammar: "kraft-paper slides alternating with forest-night slides on one fixed frame, full-bleed mountain cover and closing with a dark scrim, photo edge panels with credits, friendly Itim headlines, hand-written Caveat day numbers and stop markers on hairline columns and rows, a budget table with a forest head row, terracotta takeaway rule",
    avoid: "cards, shadows, tilted polaroids, tape strips, stickers, small framed photos, corporate grids, glossy luxury minimalism, confetti, changing the frame between slides",
  },
  credits: "Wikimedia Commons photos by Vyacheslav Argenberg (CC BY 4.0), Bernhard T (CC BY-SA 3.0), Nanthana Dathong (CC BY-SA 4.0), Tnppic (CC BY-SA 4.0) and -1g (CC BY-SA 3.0).",
  css: String.raw`
html${S}{--a1:#46694f;--a2:#cf684d;--a3:#e2b448;--a4:#3e7b86;--grad:linear-gradient(90deg,#cf684d,#cf684d);--bg0:#ead7b4;--bg1:#f6ead1;--ink:#302b24;--muted:#54493a;--line:#c8ad83;--glass:#f6ead1;--soft:#dfcaa6;--on-a1:#ffffff;--slide-bg:#efe0c3;--media-r:0;--th-ink:#ffffff;
  --bp-green:#35533c;--bp-clay:#a8472f;--bp-zebra:#e5d2ae;
  --sans:"Nunito","Itim","Leelawadee UI",Tahoma,sans-serif;--display:"Itim","Nunito","Leelawadee UI",sans-serif;--hand:"Caveat","Itim",cursive;--thai:"Itim","Leelawadee UI",sans-serif}
${S} .bg{background:#efe0c3}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink);font-family:var(--sans)}
${S} .slide::before{height:6px;background:var(--bp-clay);opacity:1;z-index:3}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fbf3e2;--muted:#e2dccb;--line:#56705b;--bp-green:#f0c96b;--bp-clay:#f29b7f;--bp-zebra:transparent;--slide-bg:#2b3f30}

/* frame */
${S} .header{min-height:36px;position:relative;z-index:2}
html${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--bp-green);font-family:"Nunito",sans-serif;font-size:13px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;border-radius:2px;background:var(--bp-clay);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;height:32px;border-radius:50%;background:var(--bp-green);color:var(--slide-bg);font-family:"Nunito",sans-serif;font-size:11px;font-weight:900;box-shadow:none}
html${S} .brand-text strong{font-family:var(--thai);font-size:16px;font-weight:400;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible;position:relative;z-index:1}
${S} h1,${S} h2{font-family:var(--display);font-weight:400;color:var(--ink);margin:0}
${S} h2{font-size:44px;line-height:1.32;letter-spacing:0;max-width:1080px}
${S} h3{font-family:var(--thai);font-size:23px;line-height:1.4;margin:0;font-weight:400;color:var(--ink)}
${S} .bp-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:6px 0 0;max-width:1040px}
${S} .bp-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .bp-body>*{flex:1}
${S} .bp-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--bp-clay);font-size:18px;font-weight:800;line-height:1.5;color:var(--ink)}
${S} .footer{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:800;letter-spacing:.04em;color:var(--muted)}
${S} .footer span,${S} .footer a{color:var(--muted)}
${S} p{color:var(--muted)}
${S} .bp-hand{font-family:var(--hand);font-weight:700;color:var(--bp-clay)}

/* numbered columns with hand-written numbers (signature) */
${S} .bp-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .bp-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .bp-col:first-child{padding-left:0;border-left:0}
${S} .bp-col:last-child{padding-right:0}
${S} .bp-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .bp-no{display:flex;align-items:center;gap:16px;margin-bottom:14px;font-family:var(--hand);font-size:52px;font-weight:700;line-height:1.1;color:var(--bp-clay)}
${S} .bp-no::after{content:"";flex:1;height:2px;background:var(--line)}

/* big numbers */
${S} .bp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%;border-top:4px solid var(--bp-green)}
${S} .bp-stat{padding:22px 28px 6px;border-left:1px solid var(--line)}
${S} .bp-stat:first-child{padding-left:0;border-left:0}
${S} .bp-big{font-family:"Nunito",sans-serif;font-size:88px;font-weight:900;letter-spacing:-.02em;line-height:1.1;color:var(--bp-green)}
${S} .bp-big small{font-family:var(--thai);font-size:28px;font-weight:400;letter-spacing:0;line-height:1.5;margin-left:8px}
${S} .bp-stat h3{margin-top:14px;font-size:24px}
${S} .bp-stat p{font-size:19px;line-height:1.55;margin:8px 0 0}

/* ruled rows: stop · place · note */
${S} .bp-rows{display:flex;flex-direction:column;width:100%}
${S} .bp-row{flex:1;display:grid;grid-template-columns:var(--cols,10% 26% 1fr);align-items:center;gap:0 20px;padding:10px 0;border-top:1px solid var(--line)}
${S} .bp-row:last-child{border-bottom:1px solid var(--line)}
${S} .bp-row p{margin:0;font-size:18px;line-height:1.5}
${S} .bp-row .bp-hand{font-size:46px;line-height:1.1}

/* table */
${S} .table-scroll{height:100%}
${S} .bp-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .bp-table th{background:#35533c;color:#ffffff;font-size:15.5px;font-weight:800;text-align:left;padding:11px 16px}
${S} .bp-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .bp-table td:first-child{width:22%;font-family:var(--thai);font-size:20px;color:var(--bp-green)}
${S} .bp-table td:last-child{font-family:"Nunito",sans-serif;font-size:21px;font-weight:900;color:var(--bp-green);white-space:nowrap}
${S} .bp-table tbody tr:nth-child(odd){background:var(--bp-zebra)}

/* photo edge panel */
${S} .bp-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#2b3f30}
${S} .bp-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .bp-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;line-height:1.5;color:#ffffff;background:rgba(28,34,26,.88)}
${S} .bp-figure .credit a{color:#ffffff}
${S} .slide.bp-photo{padding-right:calc(36% + 52px)}
${S} .bp-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .bp-item{display:grid;grid-template-columns:54px 1fr;gap:0 10px;align-items:baseline;border-top:1px solid var(--line);padding:12px 0}
${S} .bp-item:last-child{border-bottom:1px solid var(--line)}
${S} .bp-item .bp-hand{font-size:40px;line-height:1}
${S} .bp-item p{grid-column:2;font-size:18px;line-height:1.5;margin:2px 0 0}
${S} .bp-check{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;align-content:space-evenly;width:100%}
${S} .bp-check li{list-style:none;display:flex;gap:12px;align-items:baseline;padding:12px 0;border-top:1px solid var(--line);font-size:19px;line-height:1.5;color:var(--ink)}
${S} .bp-check li::before{content:"✓";font-family:var(--hand);font-size:28px;font-weight:700;line-height:1;color:var(--bp-clay)}
${S} .bp-check{margin:0;padding:0}
${S} .bp-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .bp-quote blockquote{margin:0;font-family:var(--display);font-size:38px;line-height:1.5;color:var(--ink)}
${S} .bp-quote p{font-size:18px;line-height:1.5;margin:16px 0 0}

/* full-bleed cover and closing */
${S} .slide.bp-bleed{--ink:#ffffff;--muted:#f4ecdc;--line:rgba(255,255,255,.42);--bp-green:#ffffff;--bp-clay:#f6b9a3;padding:34px 66px 22px}
${S} .bp-bleed .header .mark{background:#f0c96b;color:#2b3f30}
${S} .bp-photo-bg{position:absolute;inset:0;margin:0;z-index:0;background:#2b3f30}
${S} .bp-photo-bg img{width:100%;height:100%;object-fit:cover;display:block}
${S} .bp-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,30,22,.84) 0,rgba(22,30,22,0) 18%,rgba(22,30,22,0) 40%,rgba(22,30,22,.9) 100%),linear-gradient(90deg,rgba(22,30,22,.9) 0%,rgba(22,30,22,.76) 46%,rgba(22,30,22,.3) 84%)}
${S} .bp-bleed .content{max-width:760px;justify-content:flex-end}
html${S} .bp-bleed h1{font-size:64px;line-height:1.3;margin:0 0 14px;color:#ffffff}
${S} .bp-bleed .bp-sub{font-size:21px;color:#fbf6ea}
${S} .bp-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:30px 0 22px;border-top:1px solid var(--line)}
${S} .bp-facts div{padding:12px 18px 0 0}
${S} .bp-facts small{display:block;font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#f0c96b}
${S} .bp-facts b{display:block;margin-top:4px;font-size:19px;font-weight:700;line-height:1.5;color:#ffffff}
${S} .bp-contact{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
${S} .bp-contact .ph-icon{width:18px;height:18px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:bpRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:bpWord;animation-duration:.5s}
@keyframes bpRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes bpWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.bp-photo,${S} .slide.bp-bleed{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:31px}
  ${S} .bp-sub{font-size:17px}
  html${S} .bp-bleed h1{font-size:42px}
  ${S} .bp-photo-bg::after{background:rgba(22,30,22,.78)}
  ${S} .bp-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .bp-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .bp-table{height:auto}
  ${S} .bp-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .bp-cols,${S} .bp-stats,${S} .bp-facts,${S} .bp-check{grid-template-columns:1fr;gap:0}
  ${S} .bp-col,${S} .bp-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .bp-stats{border-top:0}
  ${S} .bp-stat,${S} .bp-stat:first-child{padding:16px 0;border-left:0;border-top:4px solid var(--bp-green)}
  ${S} .bp-no{margin-bottom:8px;font-size:42px}
  ${S} .bp-big{font-size:56px}
  ${S} .bp-quote blockquote{font-size:28px}
  ${S} .bp-table td:last-child{white-space:normal}
  ${S} .bp-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--bp-green)!important}
  html${S}${S} .bp-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S}${S} .footer a{color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active bp-bleed">
  <figure class="bp-photo-bg"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Doi_Pui_mountains%2C_Chiang_Mai%2C_Thailand.jpg/1280px-Doi_Pui_mountains%2C_Chiang_Mai%2C_Thailand.jpg" alt="ทิวเขาดอยปุย จังหวัดเชียงใหม่"></figure>
  <div class="header">
    <div class="kicker">Trip 04 · The north notebook</div>
    <div class="brand"><div class="mark brand-initials">BP</div><div class="brand-text"><strong>${brand}</strong><span>สมุดทริปเหนือ · 4 วัน 3 คืน</span></div></div>
  </div>
  <div class="content">
    <h1 data-words>หนาวนี้ ไปปายกัน</h1>
    <p class="bp-sub" data-animate>รถตู้คันเดียว กระเป๋าเล็กหนึ่งใบ กับตั๋วที่ไม่ได้ระบุว่าต้องไปให้ครบทุกที่</p>
    <div class="bp-facts" data-animate>
      <div><small>Route</small><b>เชียงใหม่ → ปาย</b></div>
      <div><small>Days</small><b>4 วัน 3 คืน</b></div>
      <div><small>Budget</small><b>ราว 5,000 บาท</b></div>
    </div>
  </div>
  ${foot(credit("Vyacheslav Argenberg", "CC BY 4.0", "Doi_Pui_mountains%2C_Chiang_Mai%2C_Thailand.jpg"), 1)}
</section>

<section class="slide">
  ${head("Route map", "แผนที่แบบขีด ๆ")}
  <div class="content">
    <h2 data-animate>ไม่มีอะไรต้องเป๊ะตามแผน</h2>
    <p class="bp-sub" data-animate>สี่จุดแวะ จากเชียงใหม่ขึ้นไปตามทางโค้ง แล้วเลือกเองว่าจะไปต่อหรือพัก</p>
    <div class="bp-body"><div class="bp-rows">
      <div class="bp-row" data-animate><span class="bp-hand">1</span><h3>เชียงใหม่</h3><p>เริ่มจากตลาดเช้าในเมือง ขึ้นรถตู้รอบ 08:30 แล้วนั่งชมทางโค้งสามชั่วโมง</p></div>
      <div class="bp-row" data-animate><span class="bp-hand">2</span><h3>ปาย</h3><p>สองคืนในบ้านไม้เล็ก ๆ เดินตลาดกลางคืน และเช่าจักรยานไปสะพานประวัติศาสตร์</p></div>
      <div class="bp-row" data-animate><span class="bp-hand">3</span><h3>บ่อน้ำร้อน</h3><p>แวะก่อนขึ้นดอย ระวังฝนบ่ายและถนนลื่น ช่วงที่เหมาะคือก่อนเที่ยง</p></div>
      <div class="bp-row" data-animate><span class="bp-hand">4</span><h3>แม่ฮ่องสอน</h3><p>จุดหมายสำรองวันสุดท้าย ขับจากปายประมาณสามชั่วโมงครึ่ง</p></div>
    </div></div>
    <div class="bp-take" data-animate>ถ้ายังมีแรงเหลือค่อยไปจุดที่ 4 ไม่ไปก็ยังเป็นทริปที่ดี</div>
  </div>
  ${foot("ตั๋วใบเดียว · Route map", 2)}
</section>

<section class="slide">
  ${head("Itinerary", "สี่หน้าของทริป")}
  <div class="content">
    <h2 data-animate>สี่วัน สี่หน้าในสมุด</h2>
    <p class="bp-sub" data-animate>วางแผนแค่พอให้ไม่หลง แล้วเว้นที่ว่างไว้สำหรับเรื่องที่ไม่ได้คาดไว้</p>
    <div class="bp-body">${cols([
      ["ตลาดเช้า แล้วออกเดินทาง", "ซื้อผลไม้ติดรถ ขึ้นรถตู้เที่ยว 08:30 ถึงปายก่อนบ่ายสาม"],
      ["จักรยานกับสะพานเก่า", "ขี่ไปสะพานประวัติศาสตร์ กินข้าวเที่ยงที่ตลาดเล็ก ๆ ริมทาง"],
      ["น้ำตกก่อนฝนตก", "ออกเจ็ดโมงไปน้ำตก แล้วกลับเข้าเมืองทันพระอาทิตย์ตก"],
      ["กาแฟริมถนน แล้วกลับบ้าน", "ไม่ต้องแวะจุดใหม่ เก็บเวลาไว้กินข้าวและรอรถกลับเชียงใหม่"],
    ], "Day ")}</div>
    <div class="bp-take" data-animate>เก็บหน้านี้ไว้ยุ่ง ๆ ได้ จดสิ่งที่เปลี่ยนจากแผนระหว่างทาง</div>
  </div>
  ${foot("ตั๋วใบเดียว · Itinerary", 3)}
</section>

<section class="slide bp-photo">
  <figure class="bp-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Pai_Canyon%2C_Thailand_2012-12-08_-_panoramio_%283%29.jpg/1280px-Pai_Canyon%2C_Thailand_2012-12-08_-_panoramio_%283%29.jpg" alt="สันเขาหินของปายแคนยอน" loading="lazy"><figcaption class="credit">${credit("Bernhard T", "CC BY-SA 3.0", "Pai_Canyon%2C_Thailand_2012-12-08_-_panoramio_%283%29.jpg")}</figcaption></figure>
  ${head("Film roll", "ม้วนฟิล์มจากทริป")}
  <div class="content">
    <h2 data-animate>ภาพที่ยังไม่ได้<br>เรียงให้สวย</h2>
    <p class="bp-sub" data-animate>สามที่ที่ควรเผื่อเวลาไว้ถ่ายรูปและนั่งเฉย ๆ</p>
    <div class="bp-body"><div class="bp-list">
      <div class="bp-item" data-animate><span class="bp-hand">a</span><h3>ขอบปายแคนยอน</h3><p>มาก่อนพระอาทิตย์ตกครึ่งชั่วโมง ทางเดินแคบ ใส่รองเท้าที่ยึดเกาะดี</p></div>
      <div class="bp-item" data-animate><span class="bp-hand">b</span><h3>บ่อน้ำร้อน</h3><p>แช่เท้าสักพักหลังขี่จักรยานทั้งวัน แล้วค่อยกลับเข้าเมือง</p></div>
      <div class="bp-item" data-animate><span class="bp-hand">c</span><h3>ถนนสาย 1263</h3><p>ทางโค้งกลางภูเขา จอดข้างทางได้เฉพาะจุดที่ไหล่ทางกว้าง</p></div>
    </div></div>
  </div>
  ${foot("ตั๋วใบเดียว · Film roll", 4)}
</section>

<section class="slide night">
  ${head("On the road", "ตัวเลขของทริป")}
  <div class="content">
    <h2 data-animate>ทางขึ้นปายในสามตัวเลข</h2>
    <p class="bp-sub" data-animate>ข้อมูลประกอบการวางแผน ตรวจรอบรถและสภาพถนนจริงก่อนออกเดินทาง</p>
    <div class="bp-body"><div class="bp-stats">
      <div class="bp-stat" data-animate><div class="bp-big"><span data-count="762">762</span><small>โค้ง</small></div><h3>จากเชียงใหม่ถึงปาย</h3><p>เตรียมยาแก้เมารถ และนั่งแถวหน้าถ้าเลือกได้</p></div>
      <div class="bp-stat" data-animate><div class="bp-big"><span data-count="3">3</span><small>ชั่วโมง</small></div><h3>บนรถตู้</h3><p>แวะพักครึ่งทางหนึ่งครั้ง ซื้อน้ำและของว่าง</p></div>
      <div class="bp-stat" data-animate><div class="bp-big"><span data-count="2">2</span><small>คืน</small></div><h3>ที่พักในปาย</h3><p>เลือกบ้านไม้ใกล้ถนนคนเดิน เดินไปตลาดได้</p></div>
    </div></div>
    <div class="bp-take" data-animate>ออกจากเชียงใหม่รอบเช้า จะถึงปายทันเช็กอินและเดินตลาด</div>
  </div>
  ${foot("ตั๋วใบเดียว · On the road", 5)}
</section>

<section class="slide">
  ${head("Money diary", "สรุปเงินในกระเป๋า")}
  <div class="content">
    <h2 data-animate>สี่วันไม่ต้องใช้เงินเก่ง</h2>
    <p class="bp-sub" data-animate>ตั้งวงเงินรวม 5,000 บาท แล้วแบ่งตามหมวดก่อนออกเดินทาง ตัวเลขเป็นตัวอย่าง</p>
    <div class="bp-body" data-animate><div class="table-scroll" style="width:100%"><table class="bp-table">
      <thead><tr><th>หมวด</th><th>ใช้กับอะไร</th><th>งบตัวอย่าง</th></tr></thead>
      <tbody>
        <tr><td>ที่พัก</td><td>บ้านไม้ในปาย 2 คืน และเกสต์เฮาส์เชียงใหม่ 1 คืน</td><td>฿1,650</td></tr>
        <tr><td>เดินทาง</td><td>รถตู้ไปกลับ และเช่าจักรยาน 2 วัน</td><td>฿1,200</td></tr>
        <tr><td>อาหาร</td><td>สามมื้อต่อวันแบบง่าย ๆ และกาแฟริมทาง</td><td>฿1,400</td></tr>
        <tr><td>กิจกรรม</td><td>ค่าเข้าบ่อน้ำร้อน และเผื่อของฝาก</td><td>฿600</td></tr>
      </tbody>
    </table></div></div>
    <div class="bp-take" data-animate>รวมราว 4,850 บาท ไม่ใช่ราคาจริงของผู้ให้บริการรายใด</div>
  </div>
  ${foot("ตั๋วใบเดียว · Money diary", 6)}
</section>

<section class="slide">
  ${head("Tips from the road", "ปัญหาที่เจอจริง")}
  <div class="content">
    <h2 data-animate>เราพลาดมาก่อน คุณไม่ต้องพลาดตาม</h2>
    <p class="bp-sub" data-animate>สามเรื่องที่เกิดบ่อยในทริปแรก กับวิธีกันไว้ตั้งแต่ก่อนออกจากบ้าน</p>
    <div class="bp-body">${cols([
      ["รถตู้เต็มตั้งแต่เช้า", "จองรอบ 07:30 หรือ 08:30 ล่วงหน้า 1 วัน และเก็บเบอร์คนขับไว้ในโทรศัพท์"],
      ["ฝนตกกลางทาง", "ใส่เสื้อกันฝนแบบพับได้ไว้ในกระเป๋าเล็กที่หยิบถึงตลอดเวลา"],
      ["งบเกินตั้งแต่วันแรก", "แบ่งเงินเป็นรายวัน ใส่ซองแยก แล้วใช้เฉพาะซองของวันนั้น"],
    ])}</div>
    <div class="bp-take" data-animate>เตรียมสามเรื่องนี้ไว้ ทริปจะเหลือแต่เรื่องสนุก</div>
  </div>
  ${foot("ตั๋วใบเดียว · Tips", 7)}
</section>

<section class="slide bp-photo">
  <figure class="bp-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Hiker_on_Doi_Pui_Luang%2C_Mae_Hong_Son%2C_Thailand.jpg/1280px-Hiker_on_Doi_Pui_Luang%2C_Mae_Hong_Son%2C_Thailand.jpg" alt="นักเดินป่าบนดอยปุยหลวง จังหวัดแม่ฮ่องสอน" loading="lazy"><figcaption class="credit">${credit("Nanthana Dathong", "CC BY-SA 4.0", "Hiker_on_Doi_Pui_Luang%2C_Mae_Hong_Son%2C_Thailand.jpg")}</figcaption></figure>
  ${head("Pack light", "เช็กลิสต์ก่อนออกเดินทาง")}
  <div class="content">
    <h2 data-animate>หยิบเท่าที่แบกเองได้จริง</h2>
    <p class="bp-sub" data-animate>แปดอย่างที่ใส่กระเป๋าใบเล็กได้ครบ</p>
    <div class="bp-body"><ul class="bp-check" data-animate>
      <li>เสื้อกันฝนพับได้</li><li>กระเป๋าสะพายข้างใบเล็ก</li>
      <li>ถุงเท้า 3 คู่</li><li>ยาประจำตัว</li>
      <li>กล้องหรือโทรศัพท์</li><li>ขวดน้ำพกพา</li>
      <li>ปลั๊กพ่วงขนาดเล็ก</li><li>ซองกันน้ำใส่เอกสาร</li>
    </ul></div>
    <div class="bp-take" data-animate>ถ้าใส่กระเป๋าไม่ลง ก็ทิ้งไว้ที่บ้าน</div>
  </div>
  ${foot("ตั๋วใบเดียว · Pack light", 8)}
</section>

<section class="slide bp-photo">
  <figure class="bp-figure"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Mountain_mist_at_Chiang_Mai_Thailand.jpg/1280px-Mountain_mist_at_Chiang_Mai_Thailand.jpg" alt="หมอกบาง ๆ ปกคลุมภูเขาเชียงใหม่" loading="lazy"><figcaption class="credit">${credit("Tnppic", "CC BY-SA 4.0", "Mountain_mist_at_Chiang_Mai_Thailand.jpg")}</figcaption></figure>
  ${head("Journal page 18", "ทริปที่ไม่ได้วางแผน")}
  <div class="content">
    <h2 data-animate>บันทึกหน้าที่ 18</h2>
    <p class="bp-sub" data-animate>ข้อความตัวอย่างจากสมุดบันทึกนักเดินทาง</p>
    <div class="bp-body"><div class="bp-quote" data-animate>
      <blockquote>“ทริปที่ดีไม่จำเป็นต้องสมบูรณ์<br>แค่ต้องเป็นของเรา”</blockquote>
      <p>นักเดินทางสมมติ · ข้อความสำหรับเทมเพลต ไม่ใช่รีวิวจริง</p>
    </div></div>
  </div>
  ${foot("ตั๋วใบเดียว · Journal page", 9)}
</section>

<section class="slide bp-bleed">
  <figure class="bp-photo-bg"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Mo_Paeng_waterfall%2C_Pai%2C_Mae_Hong_Son%2C_Thailand.jpg/1280px-Mo_Paeng_waterfall%2C_Pai%2C_Mae_Hong_Son%2C_Thailand.jpg" alt="น้ำตกแม่แปงในป่าใกล้ปาย" loading="lazy"></figure>
  ${head("Next page", "ออกเดินทางอีกครั้ง")}
  <div class="content">
    <h2 data-animate>เก็บกระเป๋า<br>แล้วออกไปเจอทางของตัวเอง</h2>
    <p class="bp-sub" data-animate>ไม่ต้องรอให้ทุกอย่างพร้อม เริ่มจากตั๋วใบเดียวและที่พักหนึ่งคืนก่อนก็พอ</p>
    <div class="bp-facts" data-animate>
      <div><small>Follow</small><b><span class="bp-contact"><span class="ph-icon" data-phosphor-icon="paper-plane-tilt" data-phosphor-weight="fill" aria-hidden="true"></span>example.travel</span></b></div>
      <div><small>Next trip</small><b>ทริป 05 · ภาคอีสาน</b></div>
      <div><small>Sample brand</small><b>${brand}</b></div>
    </div>
  </div>
  ${foot(credit("-1g", "CC BY-SA 3.0", "Mo_Paeng_waterfall%2C_Pai%2C_Mae_Hong_Son%2C_Thailand.jpg"), 10)}
</section>`,
};
