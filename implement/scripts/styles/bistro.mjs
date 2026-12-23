// Bistro Noir: a chef's tasting-menu restaurant on the frame system. Every content slide keeps the same frame
// (kicker row → headline + one context line → one band → takeaway → footer); candlelit noir slides alternate with
// cream menu-paper slides. Signature: the menu dotted leader between a dish and its price, used on menu rows only.
// Restaurant, chef, prices and the critic note are fictional samples.
const S = '[data-style="bistro"]';
const brand = "Bistro Noir";
const us = (who) => `ภาพ: ${who} / Unsplash (Unsplash License)`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">BN</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const dishes = (items) => `<ul class="bn-menu">
${items.map((d) => `          <li><div class="bn-dish"><span>${d[0]}</span><i aria-hidden="true"></i><b>${d[1]}</b></div><p>${d[2]}</p></li>`).join("\n")}
        </ul>`;
const cols = (items) => `<div class="bn-cols" style="--n:${items.length}">
${items.map((x, i) => `      <div class="bn-col" data-animate><div class="bn-no">${String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;

export default {
  id: "bistro",
  name: "Bistro Noir",
  category: "food",
  register: "food",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=Maitree:wght@300;400;500;600;700&display=swap",
  icons: [["moon-stars", "thin"], ["chef-hat", "thin"], ["book-open-text", "thin"], ["fire", "thin"], ["plant", "thin"], ["images-square", "thin"], ["quotes", "thin"], ["wine", "thin"], ["calendar-blank", "thin"]],
  routing: {
    useWhen: "A chef's tasting-menu restaurant presents its story, seasonal menu, provenance and private dining",
    fonts: "Fraunces EN · Maitree TH",
    grammar: "near-black candlelit slides alternating with cream menu-paper slides on one fixed frame, full-bleed dish photo cover and closing with a dark scrim, photo edge panels with credits, serif headlines, menu rows with a dotted leader to the price inside course tabs, numbered provenance columns on hairlines, a private-dining table with a dark head row, gold-rule takeaway, quiet fade",
    avoid: "cards, shadows, glass, gold gradients, small framed dish photos or mosaics, menu clutter, discount language, unverified awards, changing the frame between slides",
  },
  credits: "Unsplash photos by Jay Wennington, Edward Howell, Mads Eneqvist, Casey Lee, Ionela Mat, Mantra Media and Vitor Paladini (Unsplash License)",
  css: String.raw`
html${S}{--a1:#d5ad64;--a2:#f1dfbf;--a3:#9a5b35;--grad:linear-gradient(90deg,#d5ad64,#d5ad64);--bg0:#0c0b09;--bg1:#14120f;--ink:#f5eee2;--muted:#d4c6b0;--line:#4a4031;--glass:#14120f;--soft:#292319;--on-a1:#15110b;--slide-bg:#0c0b09;--media-r:0;--th-ink:#15110b;
  --bn-gold:#d5ad64;--bn-dot:#8a7348;--bn-zebra:transparent;
  --sans:"Fraunces","Maitree","Leelawadee UI",serif;--display:"Fraunces","Maitree","Noto Serif Thai",serif;--thai:"Maitree","Noto Serif Thai",serif}
${S} .bg{background:#0c0b09}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink);font-family:var(--thai)}
${S} .slide::before{height:3px;background:var(--bn-gold);opacity:1}
${S} .slide::after{display:none}
${S} .slide.paper{--ink:#1c1812;--muted:#4a4033;--line:#cbbb9d;--bn-gold:#6c4716;--bn-dot:#a08a62;--bn-zebra:#ece2cf;--slide-bg:#f4ecdc}

/* frame */
${S} .header{min-height:36px;position:relative;z-index:2}
html${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--bn-gold);font-family:"Fraunces",serif;font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:1px;background:var(--bn-gold);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;min-width:0;height:30px;border-radius:50%;background:transparent;border:1px solid var(--bn-gold);color:var(--bn-gold);font-family:"Fraunces",serif;font-size:11px;font-weight:600;box-shadow:none}
html${S} .brand-text strong{font-family:"Fraunces",serif;font-size:15px;font-weight:600;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible;position:relative;z-index:1}
${S} h1,${S} h2{font-family:var(--display);font-weight:600;color:var(--ink);margin:0}
${S} h2{font-size:42px;line-height:1.3;letter-spacing:0;max-width:1080px}
${S} h3{font-family:var(--thai);font-size:22px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .bn-sub{font-size:20px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .bn-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .bn-body>*{flex:1}
${S} .bn-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--bn-gold);font-size:18px;font-weight:600;line-height:1.55;color:var(--ink)}
${S} .footer{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:10px;font-family:"Fraunces","Maitree",serif;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--bn-gold)}

/* menu rows: dish ····· price (signature) */
${S} .bn-menu{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:space-evenly;height:100%}
${S} .bn-menu li{padding:12px 0;border-top:1px solid var(--line)}
${S} .bn-menu li:last-child{border-bottom:1px solid var(--line)}
${S} .bn-dish{display:flex;align-items:baseline;gap:14px;font-size:25px;font-weight:600;line-height:1.4;color:var(--ink)}
${S} .bn-dish i{flex:1;min-width:30px;border-bottom:2px dotted var(--bn-dot);transform:translateY(-6px)}
${S} .bn-dish b{font-family:"Fraunces",serif;font-weight:600;color:var(--bn-gold)}
${S} .bn-menu p{margin:4px 0 0;font-size:18px;line-height:1.5}
${S} .bn-tabs{display:flex;flex-direction:column;width:100%}
${S} .bn-tabs [role=tablist]{display:flex;gap:34px;border-bottom:1px solid var(--line);margin-bottom:6px}
${S} .bn-tabs [role=tab]{appearance:none;border-radius:0;background:none;border:0;border-bottom:3px solid transparent;margin-bottom:-1px;padding:6px 0 10px;font-family:var(--thai);font-size:19px;font-weight:600;color:var(--muted);cursor:pointer}
${S} .bn-tabs [role=tab][aria-selected=true]{color:var(--ink);border-bottom-color:var(--bn-gold)}
${S} .bn-tabs [role=tab]:focus-visible{outline:2px solid var(--bn-gold);outline-offset:4px}
${S} .bn-tabs [role=tabpanel]{flex:1}
${S} .bn-tabs [role=tabpanel][hidden]{display:none}

/* numbered columns */
${S} .bn-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .bn-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .bn-col:first-child{padding-left:0;border-left:0}
${S} .bn-col:last-child{padding-right:0}
${S} .bn-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .bn-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-family:"Fraunces",serif;font-size:36px;font-weight:400;line-height:1.2;color:var(--bn-gold)}
${S} .bn-no::after{content:"";flex:1;height:1px;background:var(--line)}

/* big numbers */
${S} .bn-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%;border-top:1px solid var(--bn-gold)}
${S} .bn-stat{padding:22px 28px 6px;border-left:1px solid var(--line)}
${S} .bn-stat:first-child{padding-left:0;border-left:0}
${S} .bn-big{font-family:"Fraunces",serif;font-size:96px;font-weight:400;line-height:1.1;color:var(--bn-gold)}
${S} .bn-big small{font-family:var(--thai);font-size:24px;line-height:1.5;margin-left:8px}
${S} .bn-stat h3{margin-top:18px;font-size:24px}
${S} .bn-stat p{font-size:19px;line-height:1.55;margin:8px 0 0}
/* ruled rows */
${S} .bn-rows{display:flex;flex-direction:column;width:100%}
${S} .bn-row{flex:1;display:grid;grid-template-columns:var(--cols,26% 30% 1fr);align-items:center;gap:0 20px;padding:12px 0;border-top:1px solid var(--line)}
${S} .bn-row:last-child{border-bottom:1px solid var(--line)}
${S} .bn-row p{margin:0;font-size:18px;line-height:1.5}
${S} .bn-code{font-family:var(--thai);font-size:22px;font-weight:600;color:var(--bn-gold)}
${S} .bn-times{font-family:"Fraunces",serif;font-size:28px;color:var(--ink);letter-spacing:.02em}

/* table */
${S} .table-scroll{height:100%}
${S} .bn-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .bn-table th{background:#1c1812;color:#f5eee2;font-size:15.5px;font-weight:600;text-align:left;padding:11px 16px}
${S} .bn-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .bn-table td:first-child{width:22%;font-family:"Fraunces","Maitree",serif;font-size:22px;font-weight:600;color:var(--bn-gold)}
${S} .bn-table td:last-child{font-family:"Fraunces",serif;font-size:20px;font-weight:600;white-space:nowrap}
${S} .bn-table tbody tr:nth-child(odd){background:var(--bn-zebra)}

/* photo edge panel */
${S} .bn-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#14120f}
${S} .bn-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .bn-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-family:"Fraunces","Maitree",serif;font-size:12px;line-height:1.4;color:#ffffff;background:rgba(10,9,7,.88)}
${S} .slide.bn-photo{padding-right:calc(36% + 52px)}
${S} .bn-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .bn-item{border-top:1px solid var(--line);padding:14px 0}
${S} .bn-item:last-child{border-bottom:1px solid var(--line)}
${S} .bn-item h3{font-size:21px;color:var(--ink)}
${S} .bn-item h3 b{font-family:"Fraunces",serif;font-weight:600;color:var(--bn-gold);margin-right:12px}
${S} .bn-item p{font-size:18px;line-height:1.5;margin:4px 0 0}
${S} .bn-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .bn-quote blockquote{margin:0;font-family:var(--display);font-size:34px;font-weight:400;line-height:1.5;color:var(--ink)}
${S} .bn-quote p{font-size:18px;line-height:1.5;margin:18px 0 0}

/* full-bleed cover and closing */
${S} .slide.bn-bleed{--ink:#ffffff;--muted:#efe6d6;--line:rgba(255,255,255,.4);--bn-gold:#e6c27f;padding:34px 66px 22px}
${S} .slide.bn-bleed::before{display:none}
${S} .bn-photo-bg{position:absolute;inset:0;margin:0;z-index:0;background:#0c0b09}
${S} .bn-photo-bg img{width:100%;height:100%;object-fit:cover;display:block}
${S} .bn-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,9,7,.84) 0,rgba(10,9,7,0) 18%,rgba(10,9,7,0) 40%,rgba(10,9,7,.9) 100%),linear-gradient(90deg,rgba(10,9,7,.9) 0%,rgba(10,9,7,.74) 46%,rgba(10,9,7,.3) 84%)}
${S} .bn-bleed .content{max-width:740px;justify-content:flex-end}
html${S} .bn-bleed h1{font-size:58px;line-height:1.3;margin:0 0 16px;color:#ffffff}
${S} .bn-bleed .bn-sub{font-size:21px;color:#f6efe2}
${S} .bn-facts{display:grid;grid-template-columns:1.35fr 1fr 1fr;margin:34px 0 22px;border-top:1px solid var(--line)}
${S} .bn-facts div{padding:12px 18px 0 0}
${S} .bn-facts small{display:block;font-family:"Fraunces",serif;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#e6c27f}
${S} .bn-facts b{display:block;margin-top:4px;font-size:19px;font-weight:600;line-height:1.5;color:#ffffff}
${S} .bn-contact{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
${S} .bn-contact .ph-icon{width:18px;height:18px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:bnRise;animation-duration:.6s}
${S} .slide.active [data-words] .w{animation-name:bnWord;animation-duration:.6s}
@keyframes bnRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes bnWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.bn-photo,${S} .slide.bn-bleed{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .bn-sub{font-size:17px}
  html${S} .bn-bleed h1{font-size:36px}
  ${S} .bn-photo-bg::after{background:rgba(10,9,7,.78)}
  ${S} .bn-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .bn-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .bn-table{height:auto}
  ${S} .bn-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .bn-cols,${S} .bn-stats,${S} .bn-facts{grid-template-columns:1fr;gap:0}
  ${S} .bn-col,${S} .bn-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .bn-no{margin-bottom:10px;font-size:30px}
  ${S} .bn-stats{border-top:0}
  ${S} .bn-stat,${S} .bn-stat:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--bn-gold)}
  ${S} .bn-big{font-size:52px}
  ${S} .bn-dish{font-size:20px}
  ${S} .bn-tabs [role=tablist]{gap:22px}
  ${S} .bn-quote blockquote{font-size:25px}
  ${S} .bn-table td:last-child{white-space:normal}
  ${S} .bn-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--bn-gold)!important}
  html${S}${S} .bn-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active bn-bleed">
  <figure class="bn-photo-bg"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=70&auto=format&fit=crop" alt="จานอาหารไฟน์ไดนิ่งและไวน์ขาวบนโต๊ะในแสงไฟสลัว"></figure>
  <div class="header">
    <div class="kicker">Chef's table · Bangkok</div>
    <div class="brand"><div class="mark brand-initials">BN</div><div class="brand-text"><strong>${brand}</strong><span>Seasonal tasting menu · 8 courses</span></div></div>
  </div>
  <div class="content">
    <h1 data-words>คอร์สชิมรสตามฤดูกาล<br>หลังพระอาทิตย์ตก</h1>
    <p class="bn-sub" data-animate>${brand} เปิดครัวหลังพระอาทิตย์ตก สำหรับคนที่อยากใช้เวลากับอาหารอย่างเต็มที่</p>
    <div class="bn-facts" data-animate>
      <div><small>Opening</small><b>อังคาร–อาทิตย์ · 18:00–23:00</b></div>
      <div><small>Seats</small><b>24 ที่นั่ง · สำรองล่วงหน้า</b></div>
      <div><small>Address</small><b>ซอยสุขุมวิท 31 (ตัวอย่าง)</b></div>
    </div>
  </div>
  ${foot(us("Jay Wennington"), 1)}
</section>

<section class="slide paper">
  ${head("The chef", "From fire to plate")}
  <div class="content">
    <h2 data-animate>เชฟทำอาหารจากความจำของบ้าน</h2>
    <p class="bn-sub" data-animate>เชฟนภัสเริ่มจากครัวของยายในเชียงราย แล้วเปิดครัวเล็ก ๆ ในกรุงเทพฯ ที่เลือกวัตถุดิบจากคนรู้จักในแต่ละฤดู</p>
    <div class="bn-body"><div class="bn-stats">
      <div class="bn-stat" data-animate><div class="bn-big"><span data-count="12">12</span><small>ปี</small></div><h3>ในครัวไฟน์ไดนิ่ง</h3><p>ทำงานในครัวคอร์สชิมรสก่อนเปิดร้านของตัวเอง</p></div>
      <div class="bn-stat" data-animate><div class="bn-big"><span data-count="9">9</span><small>ไร่</small></div><h3>ทำสัญญาตรงกับเกษตรกร</h3><p>ผักและสมุนไพรส่งตรงจากแปลง ไม่ผ่านคลังใหญ่</p></div>
      <div class="bn-stat" data-animate><div class="bn-big"><span data-count="1">1</span><small>โต๊ะ</small></div><h3>ที่เชฟดูแลเองทุกคืน</h3><p>เชฟเสิร์ฟและเล่าที่มาของจานให้โต๊ะเชฟด้วยตัวเอง</p></div>
    </div></div>
    <div class="bn-take" data-animate>ชื่อเชฟและตัวเลขเป็นข้อมูลตัวอย่างสำหรับเทมเพลต</div>
  </div>
  ${foot("Bistro Noir · The chef", 2)}
</section>

<section class="slide">
  ${head("Tasting menu", "Three courses")}
  <div class="content">
    <h2 data-animate>เลือกจังหวะที่คุณชอบ</h2>
    <p class="bn-sub" data-animate>เมนูตัวอย่าง ราคารวมภาษี เลือกแท็บเพื่อดูแต่ละคอร์ส</p>
    <div class="bn-body" data-animate><div class="tabs bn-tabs">
      <div role="tablist" aria-label="เลือกคอร์สเมนู">
        <button type="button" role="tab" id="bis-t1" aria-controls="bis-p1" aria-selected="true">คอร์ส 01 · จานเปิด</button>
        <button type="button" role="tab" id="bis-t2" aria-controls="bis-p2" aria-selected="false">คอร์ส 02 · ไฟและเตา</button>
        <button type="button" role="tab" id="bis-t3" aria-controls="bis-p3" aria-selected="false">คอร์ส 03 · ของหวาน</button>
      </div>
      <div role="tabpanel" id="bis-p1" aria-labelledby="bis-t1">
        ${dishes([
          ["หอยเชลล์ย่างถ่าน", "฿420", "น้ำส้มสายชูหมักพืชสวน · ผักชีลาว · น้ำมันกระเทียมดำ"],
          ["ข้าวเหนียวดำกรอบ", "฿320", "ครีมเห็ดป่า · ต้นหอมย่าง · ใบสะระแหน่"],
          ["ปลาเทราต์ทอดหนังกรอบ", "฿480", "น้ำยำมะม่วงดิบ · เม็ดมัสตาร์ด · ดอกผัก"],
        ])}
      </div>
      <div role="tabpanel" id="bis-p2" aria-labelledby="bis-t2" hidden>
        ${dishes([
          ["เนื้อวัวเคี่ยว 8 ชั่วโมง", "฿880", "ซอสไวน์แดง · มันฝรั่งบดกลิ่นโรสแมรี · หัวหอมย่าง"],
          ["ปลากะพงย่างฟืน", "฿760", "น้ำซุปกระดูกปลา · ผักกาดขาวย่าง · ใบเตย"],
          ["เห็ดย่างในเปลือกเกลือ", "฿620", "ข้าวเหนียวดำย่าง · ครีมถั่วลิสงคั่ว · พริกไทยสด"],
        ])}
      </div>
      <div role="tabpanel" id="bis-p3" aria-labelledby="bis-t3" hidden>
        ${dishes([
          ["ช็อกโกแลตครีมอุ่น", "฿360", "เกลือทะเล · น้ำมันมะกอก · ขนมปังข้าวไรย์กรอบ"],
          ["พุดดิ้งข้าวหอมมะลิ", "฿320", "มะม่วงน้ำดอกไม้ · กะทิคั่ว · ใบเตย"],
          ["ไอศกรีมครีมสด", "฿280", "น้ำผึ้งป่า · ผลไม้ตามฤดู · ถั่วเฮเซลนัท"],
        ])}
      </div>
    </div></div>
    <div class="bn-take" data-animate>มีสารก่อภูมิแพ้ในบางจาน โปรดแจ้งทีมบริการก่อนเริ่มคอร์ส</div>
  </div>
  ${foot("Bistro Noir · Tasting menu", 3)}
</section>

<section class="slide paper bn-photo">
  <figure class="bn-figure"><img src="https://images.unsplash.com/photo-1623073284788-0d846f75e329?w=900&q=70&auto=format&fit=crop" alt="จานเนื้อและผักที่จัดวางข้างแก้วไวน์บนโต๊ะอาหาร" loading="lazy"><figcaption class="credit">${us("Mads Eneqvist")}</figcaption></figure>
  ${head("Signature", "The long braise")}
  <div class="content">
    <h2 data-animate>8 ชั่วโมงที่เปลี่ยน<br>เนื้อให้เป็นความนุ่ม</h2>
    <p class="bn-sub" data-animate>จานซิกเนเจอร์ของครัว ข้อมูลเมนูเป็นตัวอย่าง</p>
    <div class="bn-body"><div class="bn-list">
      <div class="bn-item" data-animate><h3><b>72°C</b>เคี่ยวไฟอ่อน</h3><p>อุณหภูมิต่ำคงที่จนเนื้อคลายตัวโดยไม่แห้ง</p></div>
      <div class="bn-item" data-animate><h3><b>20 min</b>พักเนื้อ</h3><p>ให้น้ำในเนื้อกลับเข้าที่ก่อนชาร์จผิวด้วยไฟแรง</p></div>
      <div class="bn-item" data-animate><h3><b>1 คำ</b>กลิ่นไวน์แดง</h3><p>กลิ่นซอสจะค่อย ๆ เปิดตัวหลังคำแรก</p></div>
    </div></div>
  </div>
  ${foot("Bistro Noir · Signature", 4)}
</section>

<section class="slide">
  ${head("Provenance", "Farm to kitchen")}
  <div class="content">
    <h2 data-animate>จากแปลงผัก ถึงจานของคุณ</h2>
    <p class="bn-sub" data-animate>วัตถุดิบหลักเปลี่ยนทุก 6 สัปดาห์ตามฤดูกาล ทุกขั้นตอนใช้เวลาให้สั้นที่สุด</p>
    <div class="bn-body">${cols([
      ["แปลงเกษตร", "เก็บในเช้าวันเดียวกัน เลือกเฉพาะผลที่สุกพอดี"],
      ["ตลาดเช้า", "ส่งตรงถึงครัว ไม่ผ่านคลังสินค้าขนาดใหญ่"],
      ["ครัวเตรียม", "ล้างและตัดแต่งตามรอบเสิร์ฟ ไม่ทำล่วงหน้าทั้งสัปดาห์"],
      ["จานสุดท้าย", "ปรุงและเสิร์ฟภายในนาทีที่รสชาติยังสด"],
    ])}</div>
    <div class="bn-take" data-animate>ชื่อแปลงและผู้ปลูกเป็นตัวอย่างประกอบการนำเสนอ</div>
  </div>
  ${foot("Bistro Noir · Provenance", 5)}
</section>

<section class="slide paper bn-photo">
  <figure class="bn-figure"><img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=70&auto=format&fit=crop" alt="จานแซลมอนและซูกีนีจัดวางอย่างเรียบหรู" loading="lazy"><figcaption class="credit">${us("Casey Lee")}</figcaption></figure>
  ${head("A night in courses", "Gallery")}
  <div class="content">
    <h2 data-animate>คืนหนึ่งในครัว</h2>
    <p class="bn-sub" data-animate>จานเล็กที่เล่าเรื่องของไฟ วัตถุดิบ และเวลาที่ใช้</p>
    <div class="bn-body"><div class="bn-list">
      <div class="bn-item" data-animate><h3><b>18:00</b>เปิดครัว</h3><p>จานเปิดสามคำ เสิร์ฟพร้อมเครื่องดื่มต้อนรับ</p></div>
      <div class="bn-item" data-animate><h3><b>19:30</b>ไฟและเตา</h3><p>จานหลักจากเตาฟืน แขกเห็นการย่างจากโต๊ะเชฟ</p></div>
      <div class="bn-item" data-animate><h3><b>21:00</b>ปิดท้าย</h3><p>ของหวานและชาสมุนไพรจากแปลงเดียวกับผัก</p></div>
    </div></div>
  </div>
  ${foot("Bistro Noir · A night in courses", 6)}
</section>

<section class="slide bn-photo">
  <figure class="bn-figure"><img src="https://images.unsplash.com/photo-1703849133132-98c23595b981?w=900&q=70&auto=format&fit=crop" alt="ของหวานผลไม้และไอศกรีมในจานสีขาว" loading="lazy"><figcaption class="credit">${us("Ionela Mat")}</figcaption></figure>
  ${head("Guest note", "A critic's table")}
  <div class="content">
    <h2 data-animate>เสียงจากโต๊ะอาหาร</h2>
    <p class="bn-sub" data-animate>ข้อความตัวอย่าง ไม่ใช่คำวิจารณ์จริง</p>
    <div class="bn-body"><div class="bn-quote" data-animate>
      <blockquote>“รสชาติไม่ได้ตะโกนใส่โต๊ะ แต่ค่อย ๆ เล่าเรื่องของไฟและฤดูกาลในทุกคำ”</blockquote>
      <p>นักวิจารณ์อาหาร (นามสมมติ) · ตัวอย่างคำวิจารณ์</p>
    </div></div>
    <div class="bn-take" data-animate>ห้ามนำข้อความนี้ไปอ้างเป็นรางวัลหรือรีวิวจริง</div>
  </div>
  ${foot("Bistro Noir · Guest note", 7)}
</section>

<section class="slide paper">
  ${head("Private dining", "Reserve the room")}
  <div class="content">
    <h2 data-animate>โต๊ะส่วนตัวสำหรับคืนที่ไม่ต้องรีบ</h2>
    <p class="bn-sub" data-animate>ราคาต่อห้อง เครื่องดื่มแยกตามการเลือก ราคาและเงื่อนไขเป็นตัวอย่าง</p>
    <div class="bn-body" data-animate><div class="table-scroll" style="width:100%"><table class="bn-table">
      <thead><tr><th>ห้อง</th><th>จำนวนแขก</th><th>สิ่งที่รวม</th><th>ราคาต่อห้อง</th></tr></thead>
      <tbody>
        <tr><td>The Salon</td><td>2–4 ท่าน</td><td>คอร์ส 6 จังหวะ โต๊ะริมหน้าต่าง เสิร์ฟ 18:00 หรือ 20:30</td><td>฿6,800</td></tr>
        <tr><td>The Cellar</td><td>6–8 ท่าน</td><td>คอร์ส 8 จังหวะ ห้องไวน์ส่วนตัว จองล่วงหน้า 7 วัน</td><td>฿14,800</td></tr>
        <tr><td>Chef's Table</td><td>10–14 ท่าน</td><td>คอร์ส 9 จังหวะ เมนูออกแบบเฉพาะ พูดคุยกับเชฟก่อนจอง</td><td>฿24,500</td></tr>
      </tbody>
    </table></div></div>
    <div class="bn-take" data-animate>แจ้งอาการแพ้อาหารและโอกาสพิเศษเมื่อยืนยันการจอง</div>
  </div>
  ${foot("Bistro Noir · Private dining", 8)}
</section>

<section class="slide">
  ${head("Service hours", "Seatings")}
  <div class="content">
    <h2 data-animate>รอบเสิร์ฟในแต่ละสัปดาห์</h2>
    <p class="bn-sub" data-animate>เปิดรับสำรองที่นั่งล่วงหน้า 14 วัน ไม่รับ walk-in ในคืนวันศุกร์และเสาร์</p>
    <div class="bn-body"><div class="bn-rows">
      <div class="bn-row" data-animate><div class="bn-code">อังคาร–พฤหัสบดี</div><div class="bn-times">18:00 · 20:00</div><p>สองรอบต่อคืน รอบหลังปิดครัว 22:30</p></div>
      <div class="bn-row" data-animate><div class="bn-code">ศุกร์–เสาร์</div><div class="bn-times">17:30 · 19:30 · 21:30</div><p>สามรอบ รอบสุดท้ายเป็นคอร์สสั้น 6 จังหวะ</p></div>
      <div class="bn-row" data-animate><div class="bn-code">อาทิตย์</div><div class="bn-times">17:30 · 19:30</div><p>เมนูครอบครัว แชร์จานกลางโต๊ะ</p></div>
      <div class="bn-row" data-animate><div class="bn-code">จันทร์</div><div class="bn-times">ปิด</div><p>ครัวเตรียมวัตถุดิบและทดลองเมนูใหม่</p></div>
    </div></div>
    <div class="bn-take" data-animate>มาถึงก่อนรอบ 10 นาที เพื่อเริ่มคอร์สพร้อมกันทั้งโต๊ะ</div>
  </div>
  ${foot("Bistro Noir · Service hours", 9)}
</section>

<section class="slide bn-bleed">
  <figure class="bn-photo-bg"><img src="https://images.unsplash.com/photo-1608816042754-d69cb2271bea?w=1600&q=70&auto=format&fit=crop" alt="โต๊ะอาหารที่จัดเตรียมไว้ในร้านอาหารบรรยากาศอบอุ่นยามค่ำ" loading="lazy"></figure>
  ${head("Reservations", "Join us tonight")}
  <div class="content">
    <h2 data-animate>คืนนี้ มีโต๊ะให้คุณ</h2>
    <p class="bn-sub" data-animate>สำรองที่นั่งทางโทรศัพท์หรือข้อความ แล้วปล่อยให้ครัวดูแลเวลาที่เหลือ</p>
    <div class="bn-facts" data-animate>
      <div><small>Call</small><b><span class="bn-contact"><span class="ph-icon" data-phosphor-icon="phone" data-phosphor-weight="light" aria-hidden="true"></span>02 000 0000 (ตัวอย่าง)</span></b></div>
      <div><small>Line</small><b>@bistronoir (ตัวอย่าง)</b></div>
      <div><small>Note</small><b>แจ้งอาการแพ้อาหารล่วงหน้า</b></div>
    </div>
  </div>
  ${foot(us("Vitor Paladini"), 10)}
</section>`,
};
