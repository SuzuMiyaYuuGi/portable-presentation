// Promo Blast: a retail offer deck on one fixed frame. Warm white and red-black slides alternate,
// oversized prices carry the energy, and a dashed coupon perforation is the one signature rule.
// Prices, codes, dates and the review are samples to replace before publishing.
const S = '[data-style="promo"]';
const img = (id) => `https://images.rawpixel.com/editor_1024/${id}`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">N</div><div class="brand-text"><strong>NOVA SOUND</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length, cls = "") => `<div class="pr-cols ${cls}" style="--n:${n}">
${items.map((x, i) => `      <div class="pr-col" data-animate><div class="pr-no">${x[2] ?? String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const prod = (src, alt, name, sub, price) => `<div class="pr-prod" data-animate><img src="${img(src)}" alt="${alt}" loading="lazy"><h3>${name}</h3><p>${sub}</p><b>${price}</b></div>`;

export default {
  id: "promo",
  name: "Promo Blast",
  category: "product",
  register: "sales",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700;800&family=Kanit:wght@400;500;600;700&display=swap",
  icons: [["megaphone", "bold"]],
  credits: "ภาพ: Nilo Velez / WordPress Photo Directory (CC0 1.0); Rawpixel / Rawpixel (CC0 1.0)",
  routing: {
    useWhen: "A retail promotion, offer campaign, bundle sale, or buyer-facing pitch needs fast energy and clear prices",
    fonts: "Rubik EN · Kanit TH",
    grammar: "warm white and red-black slides alternating on one fixed frame, hot red and signal yellow accents, dashed coupon perforation under the header and between price rows, oversized prices, product columns with photos on hairlines, price table with a red head row, full-bleed cover and closing photos, takeaway line with a yellow-red left rule",
    avoid: "diagonal bands, starbursts, glows, marquee motion, countdown pressure, unverified scarcity, more than one call to action per slide, more than one exclamation mark per slide, formal procurement language",
  },
  css: String.raw`
html${S}{--a1:#c8101c;--a2:#ffd400;--a3:#ff8a00;--grad:linear-gradient(90deg,#ff3039,#ff3039);--bg0:#fff8f2;--bg1:#ffffff;--ink:#1d0709;--muted:#5a3d3f;--line:#ead3cb;--glass:#ffffff;--soft:#fbebe3;--on-a1:#ffffff;--slide-bg:#fff8f2;--th-ink:#ffffff;--media-r:0px;
  --pr-red:#c8101c;--pr-mark:#ff3039;--pr-perf:#d9a79f;--pr-zebra:#fbebe3;
  --sans:"Rubik","Kanit","Leelawadee UI",sans-serif;--display:"Rubik","Kanit","Leelawadee UI",sans-serif}
${S} .bg{background:#fff8f2}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 64px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:linear-gradient(90deg,#ff3039 0 78%,#ffd400 78%);opacity:1;box-shadow:none}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fff7f5;--muted:#f2cdc8;--line:#4a1a1e;--pr-red:#ffd400;--pr-perf:#7a2c32;--pr-zebra:transparent;--slide-bg:#170405}

/* frame; signature: a dashed coupon perforation */
${S} .header{min-height:36px;padding-bottom:12px;border-bottom:2px dashed var(--pr-perf)}
${S} .kicker{display:flex;align-items:center;gap:12px;color:var(--pr-red);font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:28px;height:4px;background:var(--pr-mark);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;min-width:0;height:32px;border-radius:50%;background:#ffd400;color:#1d0709;font-size:14px;font-weight:800;box-shadow:none;border:0}
${S} .brand-text strong{font-size:14px;font-weight:800;letter-spacing:.06em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:22px 0 0;overflow:visible}
${S} h2{font-size:44px;line-height:1.24;letter-spacing:-.01em;margin:0;font-weight:700;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.35;margin:0;font-weight:600;color:var(--ink)}
${S} .pr-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .pr-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .pr-body>*{flex:1}
${S} .pr-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid #ff3039;box-shadow:inset 5px 0 0 #ffd400;font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} .pr-strike{text-decoration:line-through;text-decoration-thickness:2px;color:var(--muted)}

/* columns */
${S} .pr-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .pr-col{padding:0 24px 6px;border-left:1px solid var(--line)}
${S} .pr-col:first-child{padding-left:0;border-left:0}
${S} .pr-col:last-child{padding-right:0}
${S} .pr-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .pr-no{display:inline-flex;align-items:center;justify-content:center;min-width:52px;height:52px;margin-bottom:20px;border-radius:50%;background:#ffd400;color:#1d0709;font-size:22px;font-weight:800}

/* product columns */
${S} .pr-prods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}
${S} .pr-prod{display:flex;flex-direction:column;min-height:0;padding:0 20px;border-left:1px solid var(--line)}
${S} .pr-prod:first-child{padding-left:0;border-left:0}
${S} .pr-prod:last-child{padding-right:0}
${S} .pr-prod img{flex:1 1 auto;min-height:0;width:100%;object-fit:cover;display:block;margin-bottom:14px;background:#2a0b0e}
${S} .pr-prod p{font-size:17px;line-height:1.5;margin:4px 0 0}
${S} .pr-prod b{display:block;margin-top:8px;font-size:34px;font-weight:800;letter-spacing:-.01em;color:var(--pr-red)}

/* big numbers */
${S} .pr-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .pr-stat{padding:0 28px;border-left:1px solid var(--line)}
${S} .pr-stat:first-child{padding-left:0;border-left:0}
${S} .pr-stat .pr-big{font-size:96px;font-weight:800;letter-spacing:-.04em;line-height:1;color:var(--pr-red)}
${S} .pr-stat .pr-unit{margin-left:6px;font-size:30px;font-weight:700;color:var(--ink)}
${S} .pr-stat h3{margin-top:18px;padding-top:14px;border-top:2px dashed var(--pr-perf)}
${S} .pr-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* bundle rows on perforations */
${S} .pr-rows{display:flex;flex-direction:column;width:100%}
${S} .pr-row{flex:1;display:grid;grid-template-columns:var(--cols,18% 1fr 22%);align-items:center;gap:0 24px;padding:12px 0;border-top:2px dashed var(--pr-perf)}
${S} .pr-row:last-child{border-bottom:2px dashed var(--pr-perf)}
${S} .pr-row p{margin:4px 0 0;font-size:18px;line-height:1.5}
${S} .pr-code{font-size:14px;font-weight:700;letter-spacing:.14em;color:var(--pr-red)}
${S} .pr-price{justify-self:end;font-size:44px;font-weight:800;letter-spacing:-.02em;color:var(--ink)}
${S} .pr-row.hot .pr-price{color:var(--pr-red)}
${S} .pr-row.hot .pr-code::after{content:" · แนะนำ";color:var(--ink)}

/* price table */
${S} .table-scroll{height:100%}
${S} .pr-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .pr-table th{background:#c8101c;color:#ffffff;font-size:15.5px;font-weight:700;text-align:left;padding:12px 16px}
${S} .pr-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .pr-table td:first-child{width:30%;font-weight:700}
${S} .pr-table td.pr-now{font-size:24px;font-weight:800;color:var(--pr-red)}
${S} .pr-table tbody tr:nth-child(even){background:var(--pr-zebra)}

/* edge photo panel */
${S} .pr-figure{position:absolute;top:0;right:0;bottom:0;width:38%;margin:0;z-index:0;background:#170405}
${S} .pr-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .pr-figure .credit,${S} .pr-bleed .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(23,4,5,.9)}
${S} .slide.pr-photo{padding-right:calc(38% + 54px)}
${S} .slide.pr-photo::before{right:38%}
${S} .pr-quote{display:flex;flex-direction:column;justify-content:center;border-top:2px dashed var(--pr-perf);border-bottom:2px dashed var(--pr-perf);padding:10px 0}
${S} .pr-quote blockquote{margin:0;font-size:34px;font-weight:600;line-height:1.45;color:var(--ink)}
${S} .pr-quote .pr-stars{font-size:22px;letter-spacing:.2em;color:#c8101c;margin-bottom:12px}
${S} .pr-quote cite{margin-top:18px;font-style:normal;font-size:18px;color:var(--muted)}

/* full-bleed cover and closing */
${S} .slide.pr-cover{padding:30px 64px 22px}
${S} .pr-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .pr-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .pr-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(23,4,5,.96) 0 44%,rgba(23,4,5,.72) 72%,rgba(23,4,5,.6))}
${S} .pr-bleed .credit{bottom:52px}
${S} .pr-cover .header,${S} .pr-cover .content,${S} .pr-cover .footer{position:relative;z-index:1}
${S} .pr-cover .content{justify-content:center;max-width:720px}
${S} .pr-cover h1{font-size:70px;line-height:1.24;letter-spacing:-.02em;margin:0 0 16px;font-weight:800;color:#ffffff}
${S} .pr-cover h1 span{color:#ffd400}
${S} .pr-cover .pr-sub{color:#f2cdc8;font-size:21px}
${S} .pr-deal{display:flex;align-items:baseline;gap:18px;margin-top:26px;padding-top:16px;border-top:2px dashed #7a2c32}
${S} .pr-deal b{font-size:88px;font-weight:800;letter-spacing:-.04em;line-height:1;color:#ffd400}
${S} .pr-deal span{font-size:19px;font-weight:600;line-height:1.45;color:#ffffff;max-width:340px}
${S} .pr-cta{display:inline-flex;align-items:center;gap:10px;margin-top:22px;font-size:20px;font-weight:700;color:#ffd400;border-bottom:2px solid #ffd400;padding-bottom:4px;align-self:flex-start}
${S} .pr-cta .ph-icon{width:20px;height:20px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:prRise;animation-duration:.45s}
${S} .slide.active [data-words] .w{animation-name:prWord;animation-duration:.5s}
@keyframes prRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes prWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.pr-photo,${S} .slide.pr-cover{padding:28px 22px 22px}
  ${S} .slide.pr-photo::before{right:0}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:30px}
  ${S} .pr-sub{font-size:17px}
  ${S} .pr-cover h1{font-size:44px}
  ${S} .pr-bleed::after{background:rgba(23,4,5,.86)}
  ${S} .pr-deal{flex-direction:column;gap:6px}
  ${S} .pr-deal b{font-size:64px}
  ${S} .pr-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .pr-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .pr-table{height:auto}
  ${S} .pr-table{font-size:16px}
  ${S} .pr-table th,${S} .pr-table td{padding:9px 8px}
  ${S} .pr-table td.pr-now{font-size:18px}
  ${S} .pr-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .pr-price{justify-self:start;font-size:36px}
  ${S} .pr-cols,${S} .pr-stats{grid-template-columns:1fr}
  ${S} .pr-prods{grid-template-columns:1fr 1fr;gap:20px 0}
  ${S} .pr-prod,${S} .pr-prod:first-child{padding:0 10px;border-left:0}
  ${S} .pr-prod img{flex:none;aspect-ratio:1/1;height:auto}
  ${S} .pr-prod b{font-size:26px}
  ${S} .pr-col,${S} .pr-col:first-child,${S} .pr-stat,${S} .pr-stat:first-child{padding:14px 0;border-left:0}
  ${S} .pr-no{min-width:42px;height:42px;font-size:18px;margin-bottom:12px}
  ${S} .pr-stat .pr-big{font-size:64px}
  ${S} .pr-quote blockquote{font-size:24px}
  ${S} .pr-take{margin:22px 0 14px}
  html${S}${S} .slide.pr-cover{padding-bottom:54px}
  html${S}${S} .pr-bleed .credit{bottom:0}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--pr-red)!important}
  html${S}${S} .pr-figure .credit,html${S}${S} .pr-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night pr-cover">
  <figure class="pr-bleed"><img src="https://pd.w.org/2024/06/18766603c1a649014.64885589-2048x1365.jpg" alt="หูฟัง NOVA SOUND ในแสงสตูดิโอสีแดงเข้ม" style="object-position:70% center"><figcaption class="credit">ภาพ: Nilo Velez / WordPress Photo Directory (CC0 1.0)</figcaption></figure>
  ${head("48-hour sample event", "Promo 2026")}
  <div class="content">
    <h1 data-words>ฟังเต็ม<br><span>จ่ายเบาลง</span></h1>
    <p class="pr-sub" data-animate>อัปเกรดหูฟังที่ใช้ทุกวันในราคาที่ดีกว่า พร้อมของแถมที่ใช้ได้จริงตั้งแต่แกะกล่อง</p>
    <div class="pr-deal" data-animate><b>40%</b><span>ลดสูงสุดเมื่อเลือกหูฟัง ลำโพง หรือชุดฟังส่วนตัว</span></div>
  </div>
  ${foot("NOVA SOUND · แคมเปญตัวอย่าง", 1)}
</section>

<section class="slide">
  ${head("Before / after", "ทำไมต้องอัปเกรด")}
  <div class="content">
    <h2 data-animate>เสียงรบกวนไม่ควรเป็นค่าใช้จ่ายแถม</h2>
    <p class="pr-sub" data-animate>สามเรื่องที่เสียไปทุกวันกับหูฟังรุ่นเก่า และสิ่งที่เปลี่ยนเมื่ออัปเกรด</p>
    <div class="pr-body" data-animate><div class="table-scroll" style="width:100%"><table class="pr-table">
      <thead><tr><th>เรื่อง</th><th>ก่อนอัปเกรด</th><th>หลังอัปเกรด</th></tr></thead>
      <tbody>
        <tr><td>ความดัง</td><td>ต้องเร่งเสียงจนปวดหูเวลาอยู่ในที่คนเยอะ</td><td>ตั้งเสียงเท่าเดิม แต่ได้ยินรายละเอียดชัดกว่า</td></tr>
        <tr><td>การเชื่อมต่อ</td><td>สายพันกันทุกครั้งที่หยิบออกจากกระเป๋า</td><td>ไร้สายสองเครื่อง สลับงานได้ทันที</td></tr>
        <tr><td>แบตเตอรี่</td><td>หมดก่อนถึงครึ่งวันทำงาน</td><td>อยู่ยาวตลอดวันทำงาน</td></tr>
      </tbody>
    </table></div></div>
    <div class="pr-take" data-animate>อัปเกรดครั้งเดียว ได้ทั้งเสียง ความสะดวก และเวลาฟังที่ยาวขึ้น</div>
  </div>
  ${foot("เทียบหูฟังแบบมีสายทั่วไป", 2)}
</section>

<section class="slide">
  ${head("The line-up", "สินค้าในแคมเปญ")}
  <div class="content">
    <h2 data-animate>เลือกสิ่งที่ตรงกับวันของคุณ</h2>
    <p class="pr-sub" data-animate>สี่รุ่นที่ร่วมแคมเปญ ราคาปกติก่อนส่วนลด</p>
    <div class="pr-body"><div class="pr-prods">
      ${prod("cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzNzczLWltYWdlLmpwZw.jpg", "หูฟัง NOVA SOUND สำหรับทำงาน", "NOVA ON-EAR", "เบา ไร้สาย สำหรับโต๊ะทำงาน", "฿5,990")}
      ${prod("cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzNzc0LWltYWdlLmpwZw.jpg", "หูฟัง NOVA SOUND รุ่น Pro", "NOVA OVER-EAR", "ตัดเสียงรบกวน ฟังเพลงและประชุม", "฿7,990")}
      ${prod("cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzNzgzLWltYWdlLmpwZw.jpg", "หูฟัง NOVA SOUND รุ่นพกพา", "NOVA POCKET", "พกง่ายสำหรับวันยาว ๆ", "฿4,490")}
      ${prod("cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzNzgxLWltYWdlLmpwZw.jpg", "หูฟัง NOVA SOUND รุ่น Limited", "NOVA LIMITED", "สีพิเศษสำหรับแคมเปญนี้", "฿6,490")}
    </div></div>
  </div>
  ${foot("ภาพสินค้า: Rawpixel / Rawpixel (CC0 1.0)", 3)}
</section>

<section class="slide">
  ${head("Bundles", "ชุดสุดคุ้ม")}
  <div class="content">
    <h2 data-animate>ซื้อเป็นชุด คุ้มกว่าแยกซื้อ</h2>
    <p class="pr-sub" data-animate>ทุกชุดได้เคสพกพาและประกันศูนย์ตามเงื่อนไขของแต่ละสินค้า</p>
    <div class="pr-body"><div class="pr-rows">
      <div class="pr-row" data-animate><div class="pr-code">SOLO PAIR</div><div><h3>คู่เดี่ยว</h3><p>NOVA ON-EAR · เคสพกพา · ประกัน 1 ปี</p></div><div class="pr-price">฿5,990</div></div>
      <div class="pr-row hot" data-animate><div class="pr-code">DUO SOUND</div><div><h3>คู่หู</h3><p>NOVA ON-EAR + POCKET · เคสสองใบ · สายชาร์จสำรอง</p></div><div class="pr-price">฿9,990</div></div>
      <div class="pr-row" data-animate><div class="pr-code">ROOM BUNDLE</div><div><h3>ยกห้อง</h3><p>NOVA OVER-EAR · ลำโพงตั้งโต๊ะ · ชุดสายและอะแดปเตอร์</p></div><div class="pr-price">฿18,990</div></div>
    </div></div>
    <div class="pr-take" data-animate>ชุดคู่หูราคาแคมเปญ ฿8,490 ถูกกว่าซื้อสองชิ้นแยกในราคาปกติ ฿1,990</div>
  </div>
  ${foot("ราคาตัวอย่าง", 4)}
</section>

<section class="slide night">
  ${head("The offer", "สิทธิ์ในแคมเปญ")}
  <div class="content">
    <h2 data-animate>สามสิทธิ์ในรอบนี้</h2>
    <p class="pr-sub" data-animate>ใช้ร่วมกันได้ภายในช่วงแคมเปญตัวอย่าง 48 ชั่วโมง</p>
    <div class="pr-body"><div class="pr-stats" style="--n:3">
      <div class="pr-stat" data-animate><span class="pr-big">40</span><span class="pr-unit">%</span><h3>ส่วนลดสูงสุด</h3><p>เมื่อเลือกชุดคู่หูหรือชุดยกห้อง</p></div>
      <div class="pr-stat" data-animate><span class="pr-big">10</span><span class="pr-unit">%</span><h3>โค้ด NOVA10</h3><p>ลดเพิ่มกับสินค้าราคาปกติหนึ่งชิ้น เมื่อซื้อชุดในแคมเปญ</p></div>
      <div class="pr-stat" data-animate><span class="pr-big">48</span><span class="pr-unit">ชม.</span><h3>ระยะเวลา</h3><p>นับจากวันเริ่มแคมเปญที่ประกาศ</p></div>
    </div></div>
    <div class="pr-take" data-animate>วันหมดอายุและเงื่อนไขต้องยืนยันก่อนใช้จริง</div>
  </div>
  ${foot("ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide">
  ${head("Campaign prices", "ราคาหลังลด")}
  <div class="content">
    <h2 data-animate>ราคาปกติกับราคาแคมเปญ</h2>
    <p class="pr-sub" data-animate>สินค้าและชุดที่ลดมากที่สุดในรอบนี้</p>
    <div class="pr-body" data-animate><div class="table-scroll" style="width:100%"><table class="pr-table">
      <thead><tr><th>สินค้า</th><th>ราคาปกติ</th><th>ราคาแคมเปญ</th><th>ประหยัด</th></tr></thead>
      <tbody>
        <tr><td>NOVA ON-EAR</td><td><span class="pr-strike">฿5,990</span></td><td class="pr-now">฿4,190</td><td>฿1,800</td></tr>
        <tr><td>NOVA OVER-EAR</td><td><span class="pr-strike">฿7,990</span></td><td class="pr-now">฿5,990</td><td>฿2,000</td></tr>
        <tr><td>DUO SOUND</td><td><span class="pr-strike">฿9,990</span></td><td class="pr-now">฿8,490</td><td>฿1,500</td></tr>
      </tbody>
    </table></div></div>
    <div class="pr-take" data-animate>ราคาตัวอย่างสำหรับเทมเพลต แทนที่ด้วยราคาจริงก่อนเผยแพร่</div>
  </div>
  ${foot("ราคารวมภาษีมูลค่าเพิ่ม · ตัวอย่าง", 6)}
</section>

<section class="slide">
  ${head("How to redeem", "วิธีรับสิทธิ์")}
  <div class="content">
    <h2 data-animate>รับสิทธิ์ได้ในสี่ขั้นตอน</h2>
    <p class="pr-sub" data-animate>ทำได้ครบในหน้าชำระเงินเดียว ทั้งหน้าร้านและออนไลน์</p>
    <div class="pr-body">${cols([
      ["เลือกสินค้า", "เลือกหูฟังหรือชุดที่ต้องการ"],
      ["ใส่โค้ด", "ใช้รหัส NOVA10 ที่หน้าชำระเงิน"],
      ["ตรวจสอบยอด", "เห็นส่วนลดและของแถมก่อนกดยืนยัน"],
      ["รับสิทธิ์", "รับของแถมตามเงื่อนไขแคมเปญ"],
    ], 4)}</div>
    <div class="pr-take" data-animate>หนึ่งคำสั่งซื้อใช้โค้ดได้หนึ่งครั้ง</div>
  </div>
  ${foot("ขั้นตอนตัวอย่าง", 7)}
</section>

<section class="slide pr-photo">
  <figure class="pr-figure"><img src="${img("cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzNzgxLWltYWdlLmpwZw.jpg")}" alt="หูฟัง NOVA SOUND รุ่น Limited" loading="lazy"><figcaption class="credit">ภาพ: Rawpixel / Rawpixel (CC0 1.0)</figcaption></figure>
  ${head("Customer voice", "เสียงจากผู้ใช้")}
  <div class="content">
    <h2 data-animate>ใส่ทั้งวันแล้วยังสบาย</h2>
    <p class="pr-sub" data-animate>รีวิวจากผู้ใช้ NOVA LIMITED</p>
    <div class="pr-body"><div class="pr-quote" data-animate>
      <div class="pr-stars" aria-label="ห้าดาว">★★★★★</div>
      <blockquote>“ใส่ทั้งวันแล้วไม่ปวดหู และได้ยินเสียงประชุมชัดขึ้นจริง”</blockquote>
      <cite>คุณพิมพ์ชนก · ผู้ใช้ตัวอย่าง</cite>
    </div></div>
    <div class="pr-take" data-animate>รีวิวตัวอย่าง ต้องได้รับอนุญาตและอ้างแหล่งที่มาจริงก่อนเผยแพร่</div>
  </div>
  ${foot("Sample review", 8)}
</section>

<section class="slide">
  ${head("Terms", "เงื่อนไข")}
  <div class="content">
    <h2 data-animate>เงื่อนไขสั้น ๆ ก่อนชำระเงิน</h2>
    <p class="pr-sub" data-animate>อ่านครั้งเดียวจบ เพื่อไม่ให้พลาดสิทธิ์</p>
    <div class="pr-body"><div class="pr-rows">
      <div class="pr-row" data-animate style="--cols:18% 1fr"><div class="pr-code">PERIOD</div><p>แคมเปญตัวอย่าง 48 ชั่วโมง ตามวันและเวลาที่ประกาศ</p></div>
      <div class="pr-row" data-animate style="--cols:18% 1fr"><div class="pr-code">CODE</div><p>NOVA10 ใช้กับสินค้าราคาปกติหนึ่งชิ้น เมื่อซื้อชุดในแคมเปญ</p></div>
      <div class="pr-row" data-animate style="--cols:18% 1fr"><div class="pr-code">GIFT</div><p>ของแถมมีจำนวนจำกัดตามสต็อกจริงของแต่ละสาขา</p></div>
      <div class="pr-row" data-animate style="--cols:18% 1fr"><div class="pr-code">WARRANTY</div><p>ประกันศูนย์ตามเงื่อนไขปกติของแต่ละสินค้า</p></div>
    </div></div>
  </div>
  ${foot("เงื่อนไขตัวอย่าง · ยืนยันก่อนใช้จริง", 9)}
</section>

<section class="slide night pr-cover">
  <figure class="pr-bleed"><img src="${img("czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxNjUwOS1pbWFnZS1rd3Z3dHIxai5qcGc.jpg")}" alt="หูฟัง NOVA SOUND ในภาพแคมเปญปิดท้าย" loading="lazy" style="object-position:70% center"><figcaption class="credit">ภาพ: Rawpixel / Rawpixel (CC0 1.0)</figcaption></figure>
  ${head("The drop ends soon", "ปิดท้าย")}
  <div class="content">
    <h1 data-animate>ฟังให้คุ้ม<br><span>ก่อนรอบนี้ปิด</span></h1>
    <p class="pr-sub" data-animate>เลือกหูฟังที่ตรงกับวันที่คุณใช้จริง แล้วรับสิทธิ์ในราคาแคมเปญตัวอย่างนี้</p>
    <a class="pr-cta" href="#" data-animate>ดูข้อเสนอทั้งหมด<span class="ph-icon" data-phosphor-icon="arrow-right" data-phosphor-weight="bold" aria-hidden="true"></span></a>
  </div>
  ${foot("NOVA SOUND · ใส่ลิงก์ร้านค้าจริงที่นี่", 10)}
</section>`,
};
