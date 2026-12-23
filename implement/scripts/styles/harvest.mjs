// Harvest Field: a community rice enterprise tells a farm-to-table story on the frame system. Every content slide
// keeps the same frame (kicker row → headline + one context line → one band → takeaway → footer); sunlit cream
// slides alternate with deep rice-green slides. Signature: a wavy straw field line, used on numbered columns only.
// Enterprise, members, figures and prices are fictional samples; no certification is claimed.
const S = '[data-style="harvest"]';
const brand = "Harvest Field";
const us = (who, label = "ภาพ") => `${label}: ${who} / Unsplash (Unsplash License)`;
const wave = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='8' viewBox='0 0 28 8'%3E%3Cpath d='M0 4 Q7 0 14 4 T28 4' fill='none' stroke='%23000' stroke-width='2'/%3E%3C/svg%3E\")";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">HF</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items) => `<div class="hv-cols" style="--n:${items.length}">
${items.map((x, i) => `      <div class="hv-col" data-animate><div class="hv-no">${String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "harvest",
  name: "Harvest Field",
  category: "agriculture",
  register: "community",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=KoHo:wght@400;500;600;700&display=swap",
  icons: [["plant", "duotone"], ["hand-heart", "duotone"], ["path", "duotone"], ["sun-horizon", "duotone"], ["grains", "duotone"], ["package", "duotone"], ["seal-check", "duotone"], ["arrows-left-right", "duotone"], ["users-three", "duotone"], ["storefront", "duotone"]],
  routing: {
    useWhen: "An agricultural cooperative, community enterprise or OTOP producer tells a farm-to-table story with facts and wholesale terms",
    fonts: "Hanken Grotesk EN · KoHo TH",
    grammar: "sunlit cream slides alternating with deep rice-green slides on one fixed frame, full-bleed rice-field cover and closing with a dark scrim, photo edge panels with credits, numbered columns joined by a wavy straw field line, ruled season rows, big-number row, wholesale table with a green head row, straw-rule takeaway, grounded community voice",
    avoid: "cards, shadows, rounded photo blobs, leaf icons on every block, poverty clichés, romanticised labour, invented certification logos, corporate bragging, changing the frame between slides",
  },
  credits: "Unsplash photos by Fajru Kutamian, Rens D, Md. Nafish Sadik, Boudewijn Huysmans and Nopparuj Lamaikul (Unsplash License)",
  css: String.raw`
html${S}{--a1:#356a45;--a2:#c69a4c;--a3:#7b4c2e;--grad:linear-gradient(90deg,#c69a4c,#c69a4c);--bg0:#f5f2e1;--bg1:#fbf7e8;--ink:#1f2d1e;--muted:#46553f;--line:#cfd3b4;--glass:#fbf7e8;--soft:#dce3c4;--on-a1:#fff9eb;--slide-bg:#f5f2e1;--media-r:0;--th-ink:#fff9ea;
  --hv-green:#2f6040;--hv-straw:#b2822f;--hv-zebra:#e9ead2;
  --sans:"Hanken Grotesk","KoHo","Leelawadee UI",sans-serif;--display:"KoHo","Hanken Grotesk","Leelawadee UI",sans-serif;--thai:"KoHo","Leelawadee UI",sans-serif}
${S} .bg{background:#f5f2e1}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink);font-family:var(--sans)}
${S} .slide::before{height:6px;background:var(--hv-straw);opacity:1;z-index:3}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fff9ea;--muted:#dbe5cf;--line:#4f7457;--hv-green:#e2c27f;--hv-straw:#e2c27f;--hv-zebra:transparent;--slide-bg:#1f3d2a}

/* frame */
${S} .header{min-height:36px;position:relative;z-index:2}
html${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--hv-green);font-family:"Hanken Grotesk",sans-serif;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--hv-straw);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;min-width:0;height:30px;border-radius:50%;background:var(--hv-green);color:var(--slide-bg);font-family:"Hanken Grotesk",sans-serif;font-size:11px;font-weight:800;box-shadow:none}
html${S} .brand-text strong{font-family:"Hanken Grotesk",sans-serif;font-size:15px;font-weight:800;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible;position:relative;z-index:1}
${S} h1,${S} h2{font-family:var(--display);font-weight:700;color:var(--ink);margin:0}
${S} h2{font-size:44px;line-height:1.3;letter-spacing:0;max-width:1080px}
${S} h3{font-family:var(--thai);font-size:23px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .hv-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:6px 0 0;max-width:1040px}
${S} .hv-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .hv-body>*{flex:1}
${S} .hv-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--hv-straw);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:700;letter-spacing:.05em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted);font-size:18px}
${S} em{font-style:normal;color:var(--hv-green)}

/* numbered columns joined by the wavy field line (signature) */
${S} .hv-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .hv-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .hv-col:first-child{padding-left:0;border-left:0}
${S} .hv-col:last-child{padding-right:0}
${S} .hv-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .hv-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-family:"Hanken Grotesk",sans-serif;font-size:38px;font-weight:800;line-height:1.2;color:var(--hv-green)}
${S} .hv-no::after{content:"";flex:1;height:8px;background:var(--hv-straw);-webkit-mask:${wave} repeat-x left center/28px 8px;mask:${wave} repeat-x left center/28px 8px}

/* big numbers */
${S} .hv-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%;border-top:4px solid var(--hv-straw)}
${S} .hv-stat{padding:22px 28px 6px;border-left:1px solid var(--line)}
${S} .hv-stat:first-child{padding-left:0;border-left:0}
${S} .hv-big{font-family:"Hanken Grotesk",sans-serif;font-size:92px;font-weight:800;letter-spacing:-.02em;line-height:1.3;margin:-9px 0;color:var(--hv-green)}
${S} .hv-big small{font-family:var(--thai);font-size:28px;font-weight:700;letter-spacing:0;line-height:1.5;margin-left:8px}
${S} .hv-stat h3{margin-top:14px;font-size:24px}
${S} .hv-stat p{font-size:19px;line-height:1.55;margin:8px 0 0}

/* ruled rows */
${S} .hv-rows{display:flex;flex-direction:column;width:100%}
${S} .hv-row{flex:1;display:grid;grid-template-columns:var(--cols,24% 28% 1fr);align-items:center;gap:0 20px;padding:10px 0;border-top:1px solid var(--line)}
${S} .hv-row:last-child{border-bottom:1px solid var(--line)}
${S} .hv-row p{margin:0;font-size:18px;line-height:1.5}
${S} .hv-code{font-family:var(--thai);font-size:22px;font-weight:700;line-height:1.35;color:var(--hv-green)}

/* table */
${S} .table-scroll{height:100%}
${S} .hv-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .hv-table th{background:#2f6040;color:#fff9ea;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .hv-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .hv-table td:first-child{width:26%;font-weight:700;font-size:19px;color:var(--hv-green)}
${S} .hv-table td:last-child{font-family:"Hanken Grotesk",sans-serif;font-size:22px;font-weight:800;color:var(--hv-green)}
${S} .hv-table tbody tr:nth-child(odd){background:var(--hv-zebra)}

/* photo edge panel */
${S} .hv-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#1f3d2a}
${S} .hv-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .hv-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;line-height:1.4;color:#ffffff;background:rgba(20,38,26,.88)}
${S} .slide.hv-photo{padding-right:calc(36% + 52px)}
${S} .hv-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .hv-item{border-top:1px solid var(--line);padding:14px 0}
${S} .hv-item:last-child{border-bottom:1px solid var(--line)}
${S} .hv-item h3{font-size:22px}
${S} .hv-item h3 b{color:var(--hv-green);margin-right:10px}
${S} .hv-item p{font-size:18px;line-height:1.5;margin:4px 0 0}

/* full-bleed cover and closing */
${S} .slide.hv-bleed{--ink:#ffffff;--muted:#f1eedf;--line:rgba(255,255,255,.42);--hv-green:#ffffff;--hv-straw:#e2c27f;padding:34px 66px 22px}
${S} .hv-photo-bg{position:absolute;inset:0;margin:0;z-index:0;background:#1f3d2a}
${S} .hv-photo-bg img{width:100%;height:100%;object-fit:cover;display:block}
${S} .hv-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,36,24,.84) 0,rgba(18,36,24,0) 18%,rgba(18,36,24,0) 40%,rgba(18,36,24,.9) 100%),linear-gradient(90deg,rgba(18,36,24,.9) 0%,rgba(18,36,24,.76) 46%,rgba(18,36,24,.3) 84%)}
${S} .hv-bleed .header .mark{background:#e2c27f;color:#1f3d2a}
${S} .hv-bleed .content{max-width:760px;justify-content:flex-end}
html${S} .hv-bleed h1{font-size:62px;line-height:1.28;margin:0 0 14px;color:#ffffff}
${S} .hv-bleed .hv-sub{font-size:21px;color:#f8f5ea}
${S} .hv-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:30px 0 22px;border-top:1px solid var(--line)}
${S} .hv-facts div{padding:12px 18px 0 0}
${S} .hv-facts small{display:block;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#e2c27f}
${S} .hv-facts b{display:block;margin-top:4px;font-size:19px;font-weight:700;line-height:1.5;color:#ffffff}
${S} .hv-contact{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
${S} .hv-contact .ph-icon{width:18px;height:18px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:hvRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:hvWord;animation-duration:.55s}
@keyframes hvRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes hvWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.hv-photo,${S} .slide.hv-bleed{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:30px}
  ${S} .hv-sub{font-size:17px}
  html${S} .hv-bleed h1{font-size:40px}
  ${S} .hv-photo-bg::after{background:rgba(18,36,24,.78)}
  ${S} .hv-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .hv-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .hv-table{height:auto}
  ${S} .hv-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .hv-cols,${S} .hv-stats,${S} .hv-facts{grid-template-columns:1fr;gap:0}
  ${S} .hv-col,${S} .hv-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .hv-stats{border-top:0}
  ${S} .hv-stat,${S} .hv-stat:first-child{padding:16px 0;border-left:0;border-top:4px solid var(--hv-straw)}
  ${S} .hv-no{margin-bottom:10px;font-size:30px}
  ${S} .hv-big{font-size:56px}
  ${S} .hv-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--hv-green)!important}
  html${S}${S} .hv-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active hv-bleed">
  <figure class="hv-photo-bg"><img src="https://images.unsplash.com/photo-1602989106211-81de671c23a9?w=1600&q=70&auto=format&fit=crop" alt="รวงข้าวสีทองในทุ่งเขียวภายใต้แสงแดดอ่อน"></figure>
  <div class="header">
    <div class="kicker">Community enterprise · Suphan Buri</div>
    <div class="brand"><div class="mark brand-initials">HF</div><div class="brand-text"><strong>${brand}</strong><span>ข้าวหอมมะลิ · วิสาหกิจชุมชน</span></div></div>
  </div>
  <div class="content">
    <h1 data-words>จากทุ่งนา<br>สู่โต๊ะอาหาร</h1>
    <p class="hv-sub" data-animate>ข้าวหอมมะลิจากสมาชิกวิสาหกิจชุมชนตัวอย่าง ปลูกตามจังหวะฤดู เก็บเกี่ยวด้วยมือ และแบ่งรายได้กลับสู่ครอบครัวในพื้นที่</p>
    <div class="hv-facts" data-animate>
      <div><small>Product</small><b>ข้าวหอมมะลิ 105</b></div>
      <div><small>Members</small><b>24 ครัวเรือน</b></div>
      <div><small>Province</small><b>สุพรรณบุรี (ตัวอย่าง)</b></div>
    </div>
  </div>
  ${foot(us("Fajru Kutamian"), 1)}
</section>

<section class="slide">
  ${head("Farm to table", "กระบวนการ")}
  <div class="content">
    <h2 data-animate>ทุกขั้นตอนมีคนดูแล</h2>
    <p class="hv-sub" data-animate>เส้นทางที่ตรวจสอบได้ ตั้งแต่ดินในแปลงจนถึงข้าวสารในถุง</p>
    <div class="hv-body">${cols([
      ["เตรียมดิน", "ไถกลบตอซังและปล่อยดินพักก่อนเริ่มรอบปลูก"],
      ["ดูแลแปลง", "ตรวจน้ำและแมลงศัตรูพืชทุกสัปดาห์ร่วมกับทีมชุมชน"],
      ["เก็บเกี่ยว", "เลือกช่วงรวงสุก และลดการสูญเสียหลังการเก็บ"],
      ["คัดและบรรจุ", "คัดเมล็ด ตรวจความชื้น และบรรจุในโรงคัดของชุมชน"],
    ])}</div>
    <div class="hv-take" data-animate>กระบวนการเป็นตัวอย่างการเล่าเรื่อง ไม่ได้อ้างการรับรองจากหน่วยงานใด</div>
  </div>
  ${foot("Harvest Field · Farm to table", 2)}
</section>

<section class="slide">
  ${head("Season", "ปฏิทินการปลูก")}
  <div class="content">
    <h2 data-animate>ฤดูหนึ่ง คือบทเรียนหนึ่ง</h2>
    <p class="hv-sub" data-animate>ทำงานตามจังหวะของฟ้าและดิน ช่วงเวลาเป็นตัวอย่างสำหรับเทมเพลต</p>
    <div class="hv-body"><div class="hv-rows">
      <div class="hv-row" data-animate><div class="hv-code">พฤษภาคม</div><h3>เตรียมดินและเมล็ด</h3><p>เริ่มเพาะกล้าและวางแผนน้ำร่วมกับสมาชิก</p></div>
      <div class="hv-row" data-animate><div class="hv-code">มิถุนายน–สิงหาคม</div><h3>ดูแลต้นข้าว</h3><p>ติดตามน้ำและศัตรูพืชทุกสัปดาห์</p></div>
      <div class="hv-row" data-animate><div class="hv-code">กันยายน</div><h3>รวงเริ่มสุก</h3><p>ประเมินความชื้นและเตรียมทีมเก็บเกี่ยว</p></div>
      <div class="hv-row" data-animate><div class="hv-code">ตุลาคม</div><h3>เก็บเกี่ยว</h3><p>เก็บในวันที่อากาศเหมาะ ไม่ตากนานเกินจำเป็น</p></div>
      <div class="hv-row" data-animate><div class="hv-code">พฤศจิกายน</div><h3>คัดคุณภาพและส่งมอบ</h3><p>ชั่งน้ำหนัก ตรวจตัวอย่าง และจัดส่งรอบแรก</p></div>
    </div></div>
  </div>
  ${foot("Harvest Field · Season", 3)}
</section>

<section class="slide">
  ${head("Spotlight", "ผลลัพธ์ร่วมกัน")}
  <div class="content">
    <h2 data-animate>ผลลัพธ์หลังเข้าร่วมโครงการ</h2>
    <p class="hv-sub" data-animate>ข้อมูลตัวอย่าง เทียบรอบปลูกก่อนและหลังเริ่มขายตรงให้ร้านค้าในเมือง</p>
    <div class="hv-body"><div class="hv-stats">
      <div class="hv-stat" data-animate><div class="hv-big"><span data-count="32">32</span><small>%</small></div><h3>รายได้สุทธิเพิ่มขึ้น</h3><p>จากการคัดขนาดผลผลิต และแบ่งรอบส่งมอบที่ลดต้นทุนขนส่ง</p></div>
      <div class="hv-stat" data-animate><div class="hv-big"><span data-count="18">18</span><small>%</small></div><h3>ผลผลิตต่อไร่เพิ่มขึ้น</h3><p>หลังฟื้นฟูดินและวางแผนน้ำร่วมกันทั้งกลุ่ม</p></div>
      <div class="hv-stat" data-animate><div class="hv-big"><span data-count="24">24</span><small>ครัวเรือน</small></div><h3>ร่วมกำหนดราคา</h3><p>สมาชิกตัดสินใจราคาและแผนส่งมอบในที่ประชุมเดียวกัน</p></div>
    </div></div>
    <div class="hv-take" data-animate>รายได้ส่วนเกินทั้งหมดกลับเข้ากองทุนชุมชน ตัวเลขทั้งหมดเป็นตัวอย่าง</div>
  </div>
  ${foot("Harvest Field · Spotlight", 4)}
</section>

<section class="slide hv-photo">
  <figure class="hv-figure"><img src="https://images.unsplash.com/photo-1643622357625-c013987d90e7?w=900&q=70&auto=format&fit=crop" alt="เม็ดข้าวหอมมะลิสีขาวนวลในระยะใกล้" loading="lazy"><figcaption class="credit">${us("Rens D", "ภาพพื้นผิว")}</figcaption></figure>
  ${head("Product", "ข้าวสารบรรจุถุง")}
  <div class="content">
    <h2 data-animate>ข้าวหอมมะลิ<br>ที่ยังมีชื่อคนปลูก</h2>
    <p class="hv-sub" data-animate>ข้าวหอมมะลิ 105 บรรจุในชุมชน ตัวอย่างผลิตภัณฑ์</p>
    <div class="hv-body"><div class="hv-list">
      <div class="hv-item" data-animate><h3><b>5 kg · 1 kg</b>สองขนาดบรรจุ</h3><p>ถุงสุญญากาศ ปิดผนึกในโรงคัดของชุมชน</p></div>
      <div class="hv-item" data-animate><h3><b>ฉลาก</b>เลขรอบผลิตและชื่อแปลง</h3><p>ผู้ซื้อตรวจสอบย้อนกลับถึงสมาชิกที่ปลูกในรอบนั้นได้</p></div>
      <div class="hv-item" data-animate><h3><b>รสชาติ</b>หุงสุกง่าย หอมอ่อน ๆ</h3><p>เมล็ดร่วน เหมาะกับข้าวผัดและอาหารไทย</p></div>
    </div></div>
  </div>
  ${foot("Harvest Field · Product", 5)}
</section>

<section class="slide night">
  ${head("Standards", "มาตรฐานชุมชน")}
  <div class="content">
    <h2 data-animate>คุณภาพที่ตรวจสอบได้<br>ไม่ใช่แค่คำว่า “จากชุมชน”</h2>
    <p class="hv-sub" data-animate>มาตรฐานภายในที่สมาชิกตกลงร่วมกัน</p>
    <div class="hv-body">${cols([
      ["ตรวจเมล็ดและความชื้น", "สุ่มตรวจทุกออเดอร์ก่อนบรรจุ"],
      ["บรรจุในโรงคัดชุมชน", "ใช้ถุงสุญญากาศและฉลากรอบผลิต"],
      ["ลดขยะในกระบวนการ", "นำถุงและวัสดุมาทำความสะอาดและใช้ซ้ำ"],
      ["แบ่งปันผลตอบแทน", "ชุมชนกำหนดหลักเกณฑ์การแบ่งรายได้ร่วมกัน"],
    ])}</div>
    <div class="hv-take" data-animate>เป็นมาตรฐานภายใน ไม่ได้แสดงถึงการรับรองจากหน่วยงานภายนอก</div>
  </div>
  ${foot("Harvest Field · Standards", 6)}
</section>

<section class="slide hv-photo">
  <figure class="hv-figure"><img src="https://images.unsplash.com/photo-1647879826700-cfc5fd9d9a31?w=1200&q=70&auto=format&fit=crop" alt="แปลงนาสีเขียวหลังการฟื้นฟูและการดูแลดิน" loading="lazy"><figcaption class="credit">${us("Md. Nafish Sadik")}</figcaption></figure>
  ${head("Soil care", "ฟื้นฟูดิน")}
  <div class="content">
    <h2 data-animate>ดินที่เคยปล่อยให้เหนื่อย</h2>
    <p class="hv-sub" data-animate>แปลงสาธิตของชุมชน ภาพเป็นตัวอย่างเชิงบรรยากาศ</p>
    <div class="hv-body"><div class="hv-list">
      <div class="hv-item" data-animate><h3><b>ก่อน</b>ผิวดินแข็ง</h3><p>อินทรียวัตถุต่ำ น้ำซึมลงดินช้า (ตัวอย่าง)</p></div>
      <div class="hv-item" data-animate><h3><b>วิธี</b>ไถกลบและคลุมดิน</h3><p>ไถกลบตอซัง ปลูกพืชคลุมดิน และฟื้นรอบน้ำตามจังหวะฝน</p></div>
      <div class="hv-item" data-animate><h3><b>หลัง</b>ต้นข้าวยืนต้นสม่ำเสมอ</h3><p>เห็นผลชัดในรอบปลูกถัดไปของแปลงสาธิต</p></div>
    </div></div>
  </div>
  ${foot("Harvest Field · Soil care", 7)}
</section>

<section class="slide hv-photo">
  <figure class="hv-figure"><img src="https://images.unsplash.com/photo-1599638906177-f175b1dcdb3f?w=900&q=70&auto=format&fit=crop" alt="ชาวนาเดินกลับจากแปลงนาหลังเลิกงาน" loading="lazy"><figcaption class="credit">${us("Boudewijn Huysmans")}</figcaption></figure>
  ${head("Team", "คนในชุมชน")}
  <div class="content">
    <h2 data-animate>ข้าวทุกถุงมีคนดูแลอยู่</h2>
    <p class="hv-sub" data-animate>ชื่อและบทบาทเป็นตัวอย่างสำหรับเทมเพลต</p>
    <div class="hv-body"><div class="hv-list">
      <div class="hv-item" data-animate><h3>คุณนภาพร</h3><p>หัวหน้ากลุ่มปลูก ดูแลรอบน้ำของทุกแปลง</p></div>
      <div class="hv-item" data-animate><h3>คุณสมชาย</h3><p>ผู้ประสานงานโรงคัด</p></div>
      <div class="hv-item" data-animate><h3>คุณมณี</h3><p>ตรวจคุณภาพและบรรจุ</p></div>
      <div class="hv-item" data-animate><h3>คุณกิตติ</h3><p>ดูแลการส่งมอบและลูกค้า</p></div>
    </div></div>
  </div>
  ${foot("Harvest Field · Team", 8)}
</section>

<section class="slide">
  ${head("Wholesale", "ราคาขายส่ง")}
  <div class="content">
    <h2 data-animate>ราคาเริ่มต้นสำหรับร้านค้า</h2>
    <p class="hv-sub" data-animate>สั่งขั้นต่ำ 10 ถุง ส่งทั่วประเทศ หรือนัดรับที่ศูนย์คัดของชุมชน (ตัวอย่าง)</p>
    <div class="hv-body" data-animate><div class="table-scroll" style="width:100%"><table class="hv-table">
      <thead><tr><th>ขนาด</th><th>สั่งขั้นต่ำ</th><th>เหมาะกับ</th><th>ราคาต่อหน่วย</th></tr></thead>
      <tbody>
        <tr><td>ข้าว 1 kg</td><td>20 ถุง</td><td>ร้านของฝากและร้านค้าปลีก</td><td>฿78</td></tr>
        <tr><td>ข้าว 5 kg</td><td>10 ถุง</td><td>ร้านอาหารและร้านค้าชุมชน</td><td>฿345</td></tr>
        <tr><td>ข้าว 25 kg</td><td>4 กระสอบ</td><td>ครัวกลางและโรงอาหาร</td><td>฿1,620</td></tr>
      </tbody>
    </table></div></div>
    <div class="hv-take" data-animate>ราคาขายส่งเป็นตัวอย่าง ยืนยันรอบผลิตก่อนสั่งซื้อทุกครั้ง</div>
  </div>
  ${foot("Harvest Field · Wholesale", 9)}
</section>

<section class="slide hv-bleed">
  <figure class="hv-photo-bg"><img src="https://images.unsplash.com/photo-1710262210837-bdda56e84a3a?w=900&q=70&auto=format&fit=crop" alt="ทุ่งข้าวสีทองท่ามกลางเนินเขาเขียว" loading="lazy"></figure>
  ${head("Thank you", "ติดต่อสั่งซื้อ")}
  <div class="content">
    <h2 data-animate>ขอบคุณที่เลือกท้องถิ่น</h2>
    <p class="hv-sub" data-animate>ข้าวดีจากคนในชุมชน ติดต่อสั่งซื้อหรือนัดเยี่ยมแปลงได้ทุกช่องทาง</p>
    <div class="hv-facts" data-animate>
      <div><small>Call</small><b><span class="hv-contact"><span class="ph-icon" data-phosphor-icon="phone" data-phosphor-weight="duotone" aria-hidden="true"></span>000 000 0000</span></b></div>
      <div><small>LINE</small><b>@harvestfield</b></div>
      <div><small>Web</small><b>www.example.coop</b></div>
    </div>
  </div>
  ${foot(us("Nopparuj Lamaikul"), 10)}
</section>`,
};
