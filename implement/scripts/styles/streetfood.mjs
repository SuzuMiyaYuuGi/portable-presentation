// Street Market: a Thai night-market stall pitch on the frame system. Every content slide keeps the same frame
// (kicker row → headline + one context line → one band → takeaway → footer); warm enamel slides alternate with
// charcoal wok-night slides. Signature: a red-and-cream market awning stripe along the top edge of every slide.
// Stall, menu, prices and the customer note are fictional samples.
const S = '[data-style="streetfood"]';
const brand = "Street Market";
const us = (who) => `ภาพ: ${who} / Unsplash (Unsplash License)`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">SM</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;

export default {
  id: "streetfood",
  name: "Street Market",
  category: "food",
  register: "sales",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=Pattaya&family=Thasadith:wght@400;700&display=swap",
  icons: [["flame", "fill"], ["storefront", "fill"], ["bowl-food", "fill"], ["pepper", "fill"], ["map-pin", "fill"], ["ticket", "fill"], ["chat-circle-dots", "fill"], ["scooter", "fill"], ["clock", "fill"]],
  routing: {
    useWhen: "A Thai street-food vendor, night market or food-court stall pitches dishes, combos and delivery channels",
    fonts: "Bricolage Grotesque EN · Pattaya TH display · Thasadith TH body",
    grammar: "warm enamel slides alternating with charcoal wok-night slides on one fixed frame, a red-and-cream market awning stripe on the top edge, brush-script Pattaya headlines, full-bleed market photo cover and closing with a dark scrim, photo edge panels with credits, menu rows with big chili-red prices, numbered columns on hairlines, an opening-hours table with a dark head row, chili-red takeaway rule",
    avoid: "cards, shadows, stickers, gradients on surfaces, small framed food photos or carousels, fake rankings, trademark logos, neon, English-only menus, changing the frame between slides",
  },
  credits: "Unsplash photos by Vernon Raineil Cenzon, Thavatchai Samui, Kelvin Zyteng, Yoav Aziz and Streets of Food (Unsplash License)",
  css: String.raw`
html${S}{--a1:#d92d1b;--a2:#f3bd27;--a3:#b9d83f;--grad:linear-gradient(90deg,#d92d1b,#d92d1b);--bg0:#f2e0b8;--bg1:#fff0ca;--ink:#1d1712;--muted:#382820;--line:#d3b98a;--glass:#fff0ca;--soft:#efd29a;--on-a1:#fff9eb;--slide-bg:#f4e4c1;--media-r:0;--th-ink:#fff8e9;
  --sf-red:#b3231a;--sf-hot:#d92d1b;--sf-zebra:#ecd8ad;
  --sans:"Bricolage Grotesque","Thasadith","Leelawadee UI",sans-serif;--display:"Pattaya","Bricolage Grotesque","Thasadith",sans-serif;--thai:"Thasadith","Leelawadee UI",sans-serif}
${S} .bg{background:#f4e4c1}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:34px 66px 20px;background:var(--slide-bg);color:var(--ink);font-family:var(--sans)}
${S} .slide::before{height:10px;opacity:1;z-index:3;background:repeating-linear-gradient(90deg,#d92d1b 0 34px,#fff0ca 34px 68px)}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fff8e9;--muted:#ecdcc4;--line:#5b4a3d;--sf-red:#f3bd27;--sf-hot:#ff7a5c;--sf-zebra:transparent;--slide-bg:#1d1712}

/* frame */
${S} .header{min-height:36px;position:relative;z-index:2}
html${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--sf-red);font-family:"Bricolage Grotesque",sans-serif;font-size:13px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--sf-hot);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;min-width:0;height:32px;border-radius:50%;background:var(--sf-hot);color:#fff8e9;font-family:"Bricolage Grotesque",sans-serif;font-size:12px;font-weight:800;box-shadow:none}
html${S} .brand-text strong{font-family:"Bricolage Grotesque",sans-serif;font-size:15px;font-weight:800;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:18px 0 0;overflow:visible;position:relative;z-index:1}
${S} h1,${S} h2{font-family:var(--display);font-weight:400;color:var(--ink);margin:0}
${S} h2{font-size:44px;line-height:1.36;letter-spacing:0;max-width:1080px}
${S} h3{font-family:var(--thai);font-size:22px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .sf-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:6px 0 0;max-width:1040px}
${S} .sf-body{display:flex;flex:1 1 auto;margin:24px 0 22px;min-height:0}
${S} .sf-body>*{flex:1}
${S} .sf-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--sf-hot);font-size:18px;font-weight:700;line-height:1.5;color:var(--ink)}
${S} .footer{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} .sf-price{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;color:var(--sf-red);letter-spacing:-.01em}

/* numbered columns */
${S} .sf-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .sf-col{display:flex;flex-direction:column;padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .sf-col:first-child{padding-left:0;border-left:0}
${S} .sf-col:last-child{padding-right:0}
${S} .sf-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .sf-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font-family:"Bricolage Grotesque",sans-serif;font-size:36px;font-weight:800;line-height:1.2;color:var(--sf-red)}
${S} .sf-no::after{content:"";flex:1;height:3px;background:var(--line)}
${S} .sf-col:last-child .sf-no::after{background:var(--sf-hot)}
${S} .sf-col .sf-foot{margin-top:auto;padding-top:14px;border-top:1px solid var(--line);font-size:17px;line-height:1.5}
${S} .sf-col .sf-foot .sf-price{display:block;font-size:44px;line-height:1.15}

/* menu rows: price · dish · ingredients */
${S} .sf-rows{display:flex;flex-direction:column;width:100%}
${S} .sf-row{flex:1;display:grid;grid-template-columns:var(--cols,14% 30% 1fr);align-items:center;gap:0 20px;padding:10px 0;border-top:1px solid var(--line)}
${S} .sf-row:last-child{border-bottom:1px solid var(--line)}
${S} .sf-row p{margin:0;font-size:18px;line-height:1.5}
${S} .sf-row .sf-price{font-size:32px;line-height:1.2}
${S} .sf-row h3{font-size:23px}

/* table */
${S} .table-scroll{height:100%}
${S} .sf-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .sf-table th{background:#1d1712;color:#fff8e9;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .sf-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .sf-table td:first-child{width:24%;font-weight:700;font-size:19px;color:var(--sf-red)}
${S} .sf-table tbody tr:nth-child(odd){background:var(--sf-zebra)}

/* photo edge panel */
${S} .sf-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#1d1712}
${S} .sf-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .sf-figure::before{content:"";position:absolute;left:0;top:0;bottom:0;width:8px;z-index:1;background:#d92d1b}
${S} .sf-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;line-height:1.4;color:#ffffff;background:rgba(20,15,11,.88)}
${S} .slide.sf-photo{padding-right:calc(36% + 52px)}
${S} .sf-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .sf-item{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:0 18px;border-top:1px solid var(--line);padding:12px 0}
${S} .sf-item:last-child{border-bottom:1px solid var(--line)}
${S} .sf-item h3{font-size:22px}
${S} .sf-item .sf-price{font-size:30px;line-height:1.2}
${S} .sf-item p{grid-column:1 / -1;font-size:18px;line-height:1.5;margin:2px 0 0}
${S} .sf-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .sf-quote blockquote{margin:0;font-family:var(--display);font-size:36px;line-height:1.5;color:var(--ink)}
${S} .sf-quote p{font-size:18px;line-height:1.5;margin:16px 0 0}

/* full-bleed cover and closing */
${S} :is(.night,.sf-bleed) .header .mark{color:#1d1712}
${S} .slide.sf-bleed{--ink:#ffffff;--muted:#f6ead6;--line:rgba(255,255,255,.42);--sf-red:#f3bd27;--sf-hot:#ff7a5c;padding:38px 66px 22px}
${S} .sf-photo-bg{position:absolute;inset:0;margin:0;z-index:0;background:#1d1712}
${S} .sf-photo-bg img{width:100%;height:100%;object-fit:cover;display:block}
${S} .sf-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,16,11,.84) 0,rgba(22,16,11,0) 18%,rgba(22,16,11,0) 40%,rgba(22,16,11,.9) 100%),linear-gradient(90deg,rgba(22,16,11,.9) 0%,rgba(22,16,11,.76) 46%,rgba(22,16,11,.3) 84%)}
${S} .sf-bleed .content{max-width:760px;justify-content:flex-end}
html${S} .sf-bleed h1{font-size:62px;line-height:1.36;margin:0 0 14px;color:#ffffff}
${S} .sf-bleed .sf-sub{font-size:21px;color:#fbf2e2}
${S} .sf-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:30px 0 22px;border-top:1px solid var(--line)}
${S} .sf-facts div{padding:12px 18px 0 0}
${S} .sf-facts small{display:block;font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#f3bd27}
${S} .sf-facts b{display:block;margin-top:4px;font-size:19px;font-weight:700;line-height:1.5;color:#ffffff}
${S} .sf-contact{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
${S} .sf-contact .ph-icon{width:18px;height:18px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:sfRise;animation-duration:.45s}
${S} .slide.active [data-words] .w{animation-name:sfWord;animation-duration:.45s}
@keyframes sfRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes sfWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.sf-photo,${S} .slide.sf-bleed{padding:30px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:31px}
  ${S} .sf-sub{font-size:17px}
  html${S} .sf-bleed h1{font-size:40px}
  ${S} .sf-photo-bg::after{background:rgba(22,16,11,.78)}
  ${S} .sf-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .sf-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .sf-table{height:auto}
  ${S} .sf-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .sf-cols,${S} .sf-facts{grid-template-columns:1fr;gap:0}
  ${S} .sf-col,${S} .sf-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .sf-no{margin-bottom:10px;font-size:30px}
  ${S} .sf-col .sf-foot .sf-price{font-size:34px}
  ${S} .sf-quote blockquote{font-size:27px}
  ${S} .sf-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--sf-red)!important}
  html${S}${S} .sf-figure .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active sf-bleed">
  <figure class="sf-photo-bg"><img src="https://images.unsplash.com/photo-1552912470-ee2e96439539?w=1600&q=70&auto=format&fit=crop" alt="ของกินสีสันสดใสวางเรียงรายในตลาดกลางคืน"></figure>
  <div class="header">
    <div class="kicker">Night market · Bangkok</div>
    <div class="brand"><div class="mark brand-initials">SM</div><div class="brand-text"><strong>${brand}</strong><span>Ratchada 32 · ศุกร์–อาทิตย์</span></div></div>
  </div>
  <div class="content">
    <h1 data-words>ของสดจากตลาด<br>รสจัดจ้านจากเตา</h1>
    <p class="sf-sub" data-animate>ราคาสบายกระเป๋า แวะมาชิมได้ทุกวันศุกร์ถึงวันอาทิตย์ ตั้งแต่หกโมงเย็น</p>
    <div class="sf-facts" data-animate>
      <div><small>Open</small><b>18:00–00:30</b></div>
      <div><small>Seats</small><b>โต๊ะริมทาง 12 โต๊ะ</b></div>
      <div><small>Delivery</small><b>ส่งถึงบ้านทุกคืน</b></div>
    </div>
  </div>
  ${foot(us("Vernon Raineil Cenzon"), 1)}
</section>

<section class="slide sf-photo">
  <figure class="sf-figure"><img src="https://images.unsplash.com/photo-1679541946014-a47f1ec0dc1a?w=900&q=70&auto=format&fit=crop" alt="จานผัดไทยกุ้งสดกับถั่วงอกและมะนาว" loading="lazy"><figcaption class="credit">${us("Thavatchai Samui")}</figcaption></figure>
  ${head("Tonight's picks", "คืนนี้ต้องลอง")}
  <div class="content">
    <h2 data-animate>สี่จานที่ลูกค้าสั่งบ่อย</h2>
    <p class="sf-sub" data-animate>ราคารวมเครื่องเคียง ทุกจานทำสดทีละกระทะ</p>
    <div class="sf-body"><div class="sf-list">
      <div class="sf-item" data-animate><h3>ผัดไทยกุ้งสด</h3><span class="sf-price">฿89</span><p>เส้นจันท์เหนียวนุ่ม กุ้งตัวโต ไข่ไก่ และมะนาวคั้นสด</p></div>
      <div class="sf-item" data-animate><h3>หมูกระทะรวม</h3><span class="sf-price">฿129</span><p>หมูหมัก น้ำจิ้มแจ่ว และผักสดเติมได้หนึ่งครั้ง</p></div>
      <div class="sf-item" data-animate><h3>ปลาเผาเกลือ</h3><span class="sf-price">฿159</span><p>เนื้อหวาน เสิร์ฟกับน้ำจิ้มสมุนไพรครบรส</p></div>
      <div class="sf-item" data-animate><h3>คอหมูย่าง</h3><span class="sf-price">฿119</span><p>ย่างถ่านจนขอบกรอบ เสิร์ฟกับข้าวเหนียวร้อน ๆ</p></div>
    </div></div>
  </div>
  ${foot("Street Market · ราคาเป็นตัวอย่าง", 2)}
</section>

<section class="slide">
  ${head("Menu board", "สั่งได้ทุกจาน")}
  <div class="content">
    <h2 data-animate>ราคาเป็นกันเอง ทุกจานทำสด</h2>
    <p class="sf-sub" data-animate>วัตถุดิบอาจเปลี่ยนตามของที่ได้จากตลาดเช้าในแต่ละวัน</p>
    <div class="sf-body"><div class="sf-rows">
      <div class="sf-row" data-animate><span class="sf-price">฿89</span><h3>ผัดไทยกุ้งสด</h3><p>เส้นจันท์ · กุ้ง · ไข่ · ถั่วงอก · มะนาว</p></div>
      <div class="sf-row" data-animate><span class="sf-price">฿129</span><h3>ต้มยำทะเลน้ำข้น</h3><p>กุ้ง · หมึก · เห็ดฟาง · พริกขี้หนู · ตะไคร้</p></div>
      <div class="sf-row" data-animate><span class="sf-price">฿79</span><h3>ข้าวเหนียวไก่ย่าง</h3><p>ไก่หมักสมุนไพร · ข้าวเหนียว · น้ำจิ้มแจ่ว</p></div>
      <div class="sf-row" data-animate><span class="sf-price">฿109</span><h3>หมูกรอบคั่วพริกเกลือ</h3><p>หมูกรอบ · พริก · กระเทียม · ใบมะกรูด</p></div>
      <div class="sf-row" data-animate><span class="sf-price">฿45</span><h3>น้ำมะนาวปั่น</h3><p>มะนาวสด · น้ำเชื่อม · โซดา · น้ำแข็ง</p></div>
    </div></div>
    <div class="sf-take" data-animate>มีเมนูเผ็ดน้อยสำหรับเด็ก แจ้งพนักงานก่อนสั่ง</div>
  </div>
  ${foot("Street Market · Menu board", 3)}
</section>

<section class="slide">
  ${head("Know your bite", "ความเผ็ดและสารก่อภูมิแพ้")}
  <div class="content">
    <h2 data-animate>เผ็ดแค่ไหน บอกได้ก่อนสั่ง</h2>
    <p class="sf-sub" data-animate>พนักงานจะยืนยันระดับความเผ็ดและสิ่งที่ต้องเลี่ยงก่อนเริ่มปรุงทุกจาน</p>
    <div class="sf-body"><div class="sf-cols" style="--n:3">
      <div class="sf-col" data-animate><div class="sf-no">01</div><h3>ระดับความเผ็ด</h3><p>เลือกได้ 3 ระดับ ไม่เผ็ด เผ็ดน้อย หรือเผ็ดตามสูตรครัว จากพริกขี้หนูสด</p></div>
      <div class="sf-col" data-animate><div class="sf-no">02</div><h3>สารก่อภูมิแพ้</h3><p>เมนูส่วนใหญ่มีถั่วลิสง ปลา และซอสหอยนางรม เส้นบางชนิดมีกลูเตน</p></div>
      <div class="sf-col" data-animate><div class="sf-no">03</div><h3>มังสวิรัติ</h3><p>ผัดผักรวม เต้าหู้ย่าง และข้าวเหนียว ใช้ซีอิ๊วสูตรมังสวิรัติ เสิร์ฟแยกน้ำจิ้ม</p></div>
    </div></div>
    <div class="sf-take" data-animate>ครัวใช้พื้นที่ร่วมกับเนื้อสัตว์ ผู้แพ้รุนแรงโปรดแจ้งทุกครั้ง</div>
  </div>
  ${foot("Street Market · ข้อมูลเป็นตัวอย่าง", 4)}
</section>

<section class="slide sf-photo">
  <figure class="sf-figure"><img src="https://images.unsplash.com/photo-1758346972201-f8b5f851bc87?w=900&q=70&auto=format&fit=crop" alt="พ่อค้าเตรียมอาหารหน้าเขียงในตลาดกลางคืน" loading="lazy"><figcaption class="credit">${us("Kelvin Zyteng")}</figcaption></figure>
  ${head("One night", "จำนวนชาม")}
  <div class="content">
    <h2 data-animate>ไฟแรง แต่ไม่รีบ</h2>
    <p class="sf-sub" data-animate>ข้อมูลตัวอย่างจากคืนวันศุกร์หนึ่งคืน</p>
    <div class="sf-body"><div class="sf-list">
      <div class="sf-item" data-animate><h3>ชามที่เสิร์ฟในคืนเดียว</h3><span class="sf-price"><span data-count="320">320</span> ชาม</span><p>ตั้งแต่หกโมงเย็นจนครัวปิดตอนเที่ยงคืน</p></div>
      <div class="sf-item" data-animate><h3>เวลาจากเตาถึงโต๊ะ</h3><span class="sf-price">2 นาที</span><p>ผัดทีละกระทะ แล้วเสิร์ฟร้อนทันที</p></div>
      <div class="sf-item" data-animate><h3>กระทะต่อหนึ่งจาน</h3><span class="sf-price">1 กระทะ</span><p>ไม่ผัดรวมหลายจาน รสชาติจึงเท่ากันทุกชาม</p></div>
    </div></div>
  </div>
  ${foot("Street Market · ตัวเลขเป็นตัวอย่าง", 5)}
</section>

<section class="slide night">
  ${head("Market map", "หาเราที่นี่")}
  <div class="content">
    <h2 data-animate>สามซุ้มในซอย 7</h2>
    <p class="sf-sub" data-animate>เข้าจากฝั่งถนนใหญ่ แล้วเดินตามหมายเลขซุ้ม</p>
    <div class="sf-body"><div class="sf-rows">
      <div class="sf-row" data-animate><span class="sf-price">01</span><h3>ซุ้มผัดไทย</h3><p>จ่ายเงินหน้าร้าน รับคิว 5–10 นาที ชำระเงินสดหรือ QR</p></div>
      <div class="sf-row" data-animate><span class="sf-price">02</span><h3>ซุ้มหมูกระทะ</h3><p>มีโต๊ะนั่ง 12 โต๊ะ สั่งชุดรวมหรือจานแยกได้</p></div>
      <div class="sf-row" data-animate><span class="sf-price">03</span><h3>ซุ้มเครื่องดื่ม</h3><p>น้ำมะนาวปั่น ชาไทย และน้ำเปล่า แก้วใช้ซ้ำราคา 20 บาท</p></div>
    </div></div>
    <div class="sf-take" data-animate>แผนที่และชื่อซุ้มเป็นตัวอย่าง ตรวจเส้นทางจริงก่อนเดินทาง</div>
  </div>
  ${foot("Street Market · Market map", 6)}
</section>

<section class="slide">
  ${head("Combo sets", "กินคุ้มกว่า")}
  <div class="content">
    <h2 data-animate>เลือกชุดตามจำนวนคน</h2>
    <p class="sf-sub" data-animate>ทุกชุดทำสดใหม่ เพิ่มข้าวเหนียวได้ห่อละ 15 บาท</p>
    <div class="sf-body"><div class="sf-cols" style="--n:3">
      <div class="sf-col" data-animate><div class="sf-no">01</div><h3>คู่หู · 2 คน</h3><p>ผัดไทย 1 จาน ไก่ย่าง 1 ส่วน และน้ำมะนาว 2 แก้ว</p><div class="sf-foot"><span class="sf-price">฿199</span>ต่อชุด</div></div>
      <div class="sf-col" data-animate><div class="sf-no">02</div><h3>แก๊งกลางคืน · 3–4 คน</h3><p>เมนูขายดี 3 อย่าง ข้าวเหนียว 4 ห่อ และน้ำมะนาว 4 แก้ว</p><div class="sf-foot"><span class="sf-price">฿459</span>ต่อชุด</div></div>
      <div class="sf-col" data-animate><div class="sf-no">03</div><h3>โต๊ะยาว · 5–6 คน</h3><p>เมนูรวม 5 อย่าง ข้าวเหนียวไม่จำกัด น้ำแข็งและน้ำจิ้มเติมฟรี</p><div class="sf-foot"><span class="sf-price">฿799</span>ต่อชุด</div></div>
    </div></div>
    <div class="sf-take" data-animate>ราคาเป็นตัวอย่าง ไม่รวมค่าบริการเดลิเวอรี</div>
  </div>
  ${foot("Street Market · Combo sets", 7)}
</section>

<section class="slide sf-photo">
  <figure class="sf-figure"><img src="https://images.unsplash.com/photo-1672934325197-e039291c7b46?w=900&q=70&auto=format&fit=crop" alt="พ่อค้าแม่ค้ากำลังเสิร์ฟอาหารให้ลูกค้าในตลาดกลางคืน" loading="lazy"><figcaption class="credit">${us("Yoav Aziz")}</figcaption></figure>
  ${head("Customer note", "เสียงจากโต๊ะ")}
  <div class="content">
    <h2 data-animate>มากับเพื่อน สั่งชุดเดียว</h2>
    <p class="sf-sub" data-animate>ข้อความตัวอย่าง ไม่ใช่รีวิวลูกค้าจริง</p>
    <div class="sf-body"><div class="sf-quote" data-animate>
      <blockquote>“สั่งชุดเดียวแล้วแบ่งกันกิน อิ่มจนเดินกลับไม่ไหว”</blockquote>
      <p>ลูกค้าประจำ (นามสมมติ) · ตัวอย่างรีวิว</p>
    </div></div>
    <div class="sf-take" data-animate>จองโต๊ะล่วงหน้าสำหรับกลุ่ม 4 คนขึ้นไป</div>
  </div>
  ${foot("Street Market · Customer note", 8)}
</section>

<section class="slide">
  ${head("Opening hours", "วันและเวลา")}
  <div class="content">
    <h2 data-animate>เปิดสามคืนต่อสัปดาห์</h2>
    <p class="sf-sub" data-animate>วันจันทร์ถึงพฤหัสบดีปิดร้านเพื่อเตรียมวัตถุดิบ</p>
    <div class="sf-body" data-animate><div class="table-scroll" style="width:100%"><table class="sf-table">
      <thead><tr><th>วัน</th><th>เวลา</th><th>หมายเหตุ</th></tr></thead>
      <tbody>
        <tr><td>ศุกร์–อาทิตย์</td><td>18:00–00:30</td><td>ครัวปิดรับออเดอร์ 00:00</td></tr>
        <tr><td>เดลิเวอรี</td><td>18:30–23:30</td><td>ผ่าน LINE และแอปเดลิเวอรีที่รองรับ</td></tr>
        <tr><td>จองโต๊ะกลุ่ม</td><td>ก่อน 17:00</td><td>กลุ่ม 4 คนขึ้นไป แจ้งจำนวนคนทาง LINE</td></tr>
        <tr><td>จันทร์–พฤหัสบดี</td><td>ปิดทำการ</td><td>เตรียมวัตถุดิบและซื้อของจากตลาดเช้า</td></tr>
      </tbody>
    </table></div></div>
    <div class="sf-take" data-animate>มาก่อนสองทุ่มจะได้โต๊ะริมทางโดยไม่ต้องรอคิว</div>
  </div>
  ${foot("Street Market · Opening hours", 9)}
</section>

<section class="slide sf-bleed">
  <figure class="sf-photo-bg"><img src="https://images.unsplash.com/photo-1628324716243-0c9c29971a58?w=1600&q=70&auto=format&fit=crop" alt="แผงขายอาหารและลูกค้าในตลาดกลางคืนบรรยากาศอบอุ่น" loading="lazy"></figure>
  ${head("Order now", "เจอกันคืนนี้")}
  <div class="content">
    <h2 data-animate>หิวแล้ว ทักมาเลย</h2>
    <p class="sf-sub" data-animate>สั่งผ่าน LINE หรือแอปเดลิเวอรี หรือเดินมาที่ตลาดเพื่อกินร้อน ๆ จากกระทะ</p>
    <div class="sf-facts" data-animate>
      <div><small>LINE</small><b><span class="sf-contact"><span class="ph-icon" data-phosphor-icon="chat-circle-dots" data-phosphor-weight="fill" aria-hidden="true"></span>@streetmarket</span></b></div>
      <div><small>Delivery</small><b>แอปเดลิเวอรีที่รองรับ</b></div>
      <div><small>Walk-in</small><b>ซอย 7 · โต๊ะริมทาง</b></div>
    </div>
  </div>
  ${foot(us("Streets of Food"), 10)}
</section>`,
};
