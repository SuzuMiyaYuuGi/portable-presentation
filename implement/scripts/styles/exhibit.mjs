// Museum Exhibit: an object study on one fixed frame. Every slide repeats the same kicker row →
// serif headline + one context line → one content band → takeaway → footer, on chalk and
// gallery-umber slides. Signature: accession labels (brass hairline + "ACC." code) on rows and photos.
// Photos are Wikimedia Commons; the museum, object data and visitor details are fictional samples.
const S = '[data-style="exhibit"]';
const CDN = "https://commons.wikimedia.org/wiki/Special:Redirect/file/";
const img = (name, width = 1280) => `${CDN}${name}?width=${width}`;
const C = "https://commons.wikimedia.org/wiki/File:";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">ME</div><div class="brand-text"><strong>MUSEUM OF EVERYDAY THINGS</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const fig = (cls, name, alt, who, w = 1280) => `<figure class="${cls}"><img src="${img(name, w)}" alt="${alt}" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}${name}" target="_blank" rel="noopener">ภาพ: ${who}</a></figcaption></figure>`;

export default {
  id: "exhibit",
  name: "Museum Exhibit",
  category: "culture",
  register: "storytelling",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Spectral:wght@400;600&family=Noto+Sans+Thai+Looped:wght@400;600&family=Charm:wght@400&display=swap",
  icons: [["map-pin", "regular"], ["clock", "regular"], ["ticket", "regular"], ["envelope-simple", "regular"]],
  routing: {
    useWhen: "An object, place, artwork, or concept should be introduced as a curated exhibition rather than a product pitch",
    fonts: "Spectral EN · Noto Sans Thai Looped TH · Charm accent (curator signature only)",
    grammar: "chalk and gallery-umber slides on one fixed frame, brass-dash kickers, serif headlines, accession codes on ruled rows and object labels, full-height photo edge panels, one full-bleed gallery room, close-looking hotspots, zebra table with an umber head row",
    avoid: "cards, plinth boxes, shadows, gradients, fake museum certification, uncredited images, excessive gold, changing the frame between slides",
  },
  credits: "ภาพ: Gary Todd (CC0 1.0); Josep M. Gracia (CC BY-SA 4.0); QueenCityCebu (CC BY-SA 4.0); Ken Lund (CC BY-SA 2.0); Andre Carrotflower (CC BY-SA 4.0); JIP (CC BY-SA 4.0). Source: Wikimedia Commons via Openverse. Object study and exhibition copy are fictional samples.",
  css: String.raw`
html${S}{--a1:#8a5a23;--a2:#38564d;--a3:#f6f0e4;--grad:linear-gradient(90deg,#8a5a23,#8a5a23);--bg0:#f1ebe0;--bg1:#faf6ee;--ink:#221d17;--muted:#4a4136;--line:#d3c6b1;--glass:#faf6ee;--soft:#e7dece;--on-a1:#fff9ef;--slide-bg:#f1ebe0;--media-r:0px;--person-r:0px;--th-ink:#fff;
  --ex-brass:#8a5a23;--ex-green:#38564d;--ex-zebra:#e7dece;
  --sans:"Spectral","Noto Sans Thai Looped","Noto Serif Thai",Georgia,serif;--display:"Spectral","Noto Sans Thai Looped","Noto Serif Thai",Georgia,serif;--accent:"Charm","Noto Sans Thai Looped",cursive}
${S} .bg{background:#f1ebe0}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:4px;background:var(--ex-brass);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4ede0;--muted:#d5c9b6;--line:#5a4f42;--ex-brass:#dcb47c;--ex-green:#9cc3b5;--ex-zebra:transparent;--slide-bg:#2b251e}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ex-brass);font-size:13px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:2px;background:var(--ex-brass);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:var(--ex-green);color:#fff;font-size:11px;font-weight:600;box-shadow:none}
${S} .night .header .mark{color:#1d2a26}
${S} .brand-text strong{font-size:13px;font-weight:600;letter-spacing:.12em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:42px;line-height:1.26;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.38;margin:0;font-weight:600;color:var(--ink)}
${S} .ex-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .ex-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .ex-body>*{flex:1}
${S} .ex-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--ex-brass);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.08em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:italic;color:var(--ex-brass)}

/* signature: accession code above a brass hairline */
${S} .ex-acc{display:block;padding-bottom:6px;border-bottom:1px solid var(--ex-brass);font-size:14px;font-weight:600;letter-spacing:.14em;color:var(--ex-brass);text-transform:uppercase}

/* ruled rows: accession · title · description */
${S} .ex-rows{display:flex;flex-direction:column;width:100%}
${S} .ex-row{flex:1;display:grid;grid-template-columns:var(--cols,20% 30% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .ex-row:last-child{border-bottom:1px solid var(--line)}
${S} .ex-row p{margin:0;font-size:18px;line-height:1.5}
${S} .ex-row .ex-acc{display:flex;align-items:center;border:0;padding:0}
${S} .ex-row .ph-icon{width:22px;height:22px;color:var(--ex-brass);margin-right:10px;vertical-align:-4px}

/* numbered columns */
${S} .ex-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .ex-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .ex-col:first-child{padding-left:0;border-left:0}
${S} .ex-col:last-child{padding-right:0}
${S} .ex-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .ex-no{margin-bottom:18px;font-size:54px;font-weight:400;line-height:1.1;color:var(--ex-brass)}
${S} .ex-col .ex-acc{margin-bottom:16px}

/* big numbers */
${S} .ex-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-content:center}
${S} .ex-stat{border-top:1px solid var(--ex-brass);padding-top:18px}
${S} .ex-stat .big-number{display:inline-block;vertical-align:baseline;margin-bottom:6px;font-size:76px;font-weight:400;line-height:1.1;color:var(--ex-brass)}
${S} .ex-stat .ex-unit{font-size:26px;margin-left:8px;color:var(--ex-brass)}
${S} .ex-stat h3{margin-top:10px}
${S} .ex-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* table */
${S} .table-scroll{height:100%}
${S} .ex-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.5}
${S} .ex-table th{background:#f4ede0;color:#2b251e;font-size:15.5px;font-weight:600;letter-spacing:0;text-align:left;padding:11px 16px}
${S} .ex-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .ex-table td:first-child{width:38%;color:var(--muted)}
${S} .ex-table td:last-child{font-weight:600}

/* photo edge panel */
${S} .ex-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#2b251e}
${S} .ex-figure.left{right:auto;left:0}
${S} .ex-figure.wide{width:44%}
${S} .ex-figure img,${S} .ex-figure .hotspots{width:100%;height:100%;object-fit:cover;display:block;border-radius:0}
${S} .ex-figure .credit,${S} .ex-strip .credit,${S} .ex-bleed .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#fff;background:rgba(33,28,22,.88)}
${S} .ex-figure .credit a,${S} .ex-strip .credit a,${S} .ex-bleed .credit a{color:#fff}
${S} .slide.ex-photo{padding-right:calc(36% + 52px)}
${S} .slide.ex-photo-l{padding-left:calc(36% + 52px)}
${S} .slide.ex-photo-w{padding-left:calc(44% + 52px)}
${S} .hotspot{border:2px solid #f4ede0;background:#8a5a23;box-shadow:none;font-family:var(--sans)}
${S} .hotspot::after{display:none}
${S} .hs-pop{border-radius:0;box-shadow:none;background:#faf6ee;color:#221d17;border:1px solid #8a5a23}
${S} .hs-pop h3{font-size:18px;color:#221d17}
${S} .hs-pop p{font-size:15px;color:#4a4136}

/* related objects strip */
${S} .ex-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}
${S} .ex-strip>div{display:flex;flex-direction:column;min-height:0;padding:0 14px;border-left:1px solid var(--line)}
${S} .ex-strip>div:first-child{padding-left:0;border-left:0}
${S} .ex-strip>div:last-child{padding-right:0}
${S} .ex-strip figure{position:relative;flex:1;min-height:0;margin:0 0 12px;background:#2b251e}
${S} .ex-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${S} .ex-strip .credit{left:0;padding:5px 8px}
${S} .ex-strip h3{font-size:20px;margin-top:6px}
${S} .ex-strip p{margin:2px 0 0;font-size:17px;line-height:1.45}

/* full-bleed gallery room */
${S} .ex-bleed{position:absolute;inset:0;margin:0;z-index:0;background:#2b251e}
${S} .ex-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ex-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,28,22,.92) 0,rgba(33,28,22,.8) 10%,rgba(33,28,22,0) 20%,rgba(33,28,22,0) 82%,rgba(33,28,22,.92) 100%),linear-gradient(90deg,rgba(33,28,22,.94) 0,rgba(33,28,22,.86) 46%,rgba(33,28,22,.15) 78%)}
${S} .ex-bleed .credit{bottom:70px}
${S} .ex-room{--muted:#e6dccd;--ex-brass:#e7c38e}
${S} .ex-room .content{max-width:620px}
${S} .ex-room .ex-cols{margin-top:auto}

/* cover */
${S} .slide.ex-cover{padding:40px calc(44% + 60px) 26px 70px}
${S} .ex-cover .ex-figure{width:44%;background:#e7dece}
${S} .ex-cover .header{justify-content:flex-start}
${S} .ex-cover .header .mark{width:56px;height:56px;font-size:18px}
${S} .ex-cover .content{padding-top:40px}
${S} .ex-cover h1{font-size:54px;line-height:1.26;margin:18px 0 20px;font-weight:600;color:var(--ink)}
${S} .ex-cover .ex-sub{font-size:21px}
${S} .ex-who{margin-top:auto;padding-top:16px;border-top:1px solid var(--line);font-size:17px;line-height:1.6;color:var(--muted)}
${S} .ex-who b{display:block;font-size:18px;color:var(--ink)}
${S} .ex-sign{font:400 30px/1.4 var(--accent);color:var(--ex-brass)}
${S} .ex-contact{display:inline-flex;align-items:center;gap:8px}

/* motion */
${S} .slide.active [data-animate]{animation-name:exRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:exWord;animation-duration:.55s}
@keyframes exRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes exWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.ex-photo,${S} .slide.ex-photo-l,${S} .slide.ex-photo-w,${S} .slide.ex-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:30px}
  ${S} .ex-sub{font-size:17px}
  ${S} .ex-cover h1{font-size:36px}
  html${S}${S} .content>.kicker{display:block;max-width:none;text-align:left;font-size:12px;letter-spacing:.12em}
  ${S} .content>.kicker::before{display:inline-block;vertical-align:middle;margin-right:12px}
  ${S} .ex-figure,${S} .ex-figure.wide,${S} .ex-cover .ex-figure{position:relative;width:auto;height:280px;margin:0 -22px 18px;order:-1}
  ${S} .ex-room .content{max-width:none}
  ${S} .ex-bleed::after{background:rgba(33,28,22,.86)}
  ${S} .ex-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .ex-table{height:auto}
  ${S} .ex-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .ex-cols,${S} .ex-stats{grid-template-columns:1fr;gap:0}
  ${S} .ex-col,${S} .ex-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .ex-no{font-size:40px;margin-bottom:8px}
  ${S} .ex-stat{margin-bottom:24px}
  ${S} .ex-stat .big-number{font-size:54px}
  ${S} .ex-strip{grid-template-columns:1fr 1fr;gap:18px 0}
  ${S} .ex-strip>div,${S} .ex-strip>div:first-child,${S} .ex-strip>div:last-child{padding:0 8px;border-left:0}
  ${S} .ex-strip figure{flex:none;height:200px}
  ${S} .ex-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--ex-brass)!important}
  html${S}${S} .ex-figure .credit,html${S}${S} .ex-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active ex-cover">
  ${fig("ex-figure", "Ancient_Greece_Bronze_Age_Ceramic_Vessel_%2828510983261%29.jpg", "ภาชนะเซรามิกดินเผายุคสำริดกรีซบนพื้นหลังเรียบ", "Gary Todd / Wikimedia Commons (CC0 1.0)")}
  <div class="header">
    <div class="brand"><div class="mark brand-initials">ME</div><div class="brand-text"><strong>MUSEUM OF EVERYDAY THINGS</strong><span>พิพิธภัณฑ์วัตถุและความทรงจำ (ตัวอย่าง)</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Exhibition 03 · Room 03 / Ceramics</div>
    <h1 data-words>ภาชนะดินเผา<br>กับห้องที่มันจำได้</h1>
    <p class="ex-sub" data-animate>แนะนำวัตถุหนึ่งชิ้นผ่านพื้นผิว รอยร้าว และเรื่องของคนที่เคยใช้มัน</p>
    <div class="ex-who" data-animate><span class="ex-acc">ACC. EX-2026-014</span><b>ภาชนะดินเผายุคสำริด</b>เซรามิกดินเผา · ข้อมูลตัวอย่าง · เปิด 10:00–18:00</div>
  </div>
  ${foot("EXHIBITION 03 · OBJECT STUDY", 1)}
</section>

<section class="slide ex-photo-l">
  ${fig("ex-figure left", "BAR_-_Main_interior_gallery_of_the_Bardo_National_Museum%2C_Tunis%2C_2018.jpg", "ห้องโถงหลักของพิพิธภัณฑ์บาร์โดพร้อมเสาและงานจัดแสดง", "Josep M. Gracia / Wikimedia Commons (CC BY-SA 4.0)")}
  ${head("Curatorial idea", "แนวคิดนิทรรศการ")}
  <div class="content">
    <h2 data-animate>พิพิธภัณฑ์ไม่ได้เก็บอดีต<br>แต่ทำให้มันมีที่ยืน</h2>
    <p class="ex-sub" data-animate>ผู้ชมเริ่มจากความใกล้ ก่อนเห็นความสัมพันธ์รอบวัตถุ</p>
    <div class="ex-body"><div class="ex-rows" style="--cols:18% 1fr">
      <div class="ex-row" data-animate><span class="ex-acc">STEP 1</span><div><h3>มองใกล้</h3><p>รูปทรง สี และผิวสัมผัสของวัตถุตรงหน้า</p></div></div>
      <div class="ex-row" data-animate><span class="ex-acc">STEP 2</span><div><h3>มองรอบ</h3><p>วัตถุชิ้นอื่นในตู้เดียวกันพูดภาษาเดียวกันอย่างไร</p></div></div>
      <div class="ex-row" data-animate><span class="ex-acc">STEP 3</span><div><h3>ถามต่อ</h3><p>ใครทำมัน ใครใช้มัน และใครเลือกเก็บมันไว้</p></div></div>
    </div></div>
    <div class="ex-take" data-animate>วัตถุไม่ได้เล่าเรื่องแทนคน แต่เป็นจุดเริ่มของคำถาม</div>
  </div>
  ${foot("EXHIBITION 03 · CURATORIAL IDEA", 2)}
</section>

<section class="slide ex-photo-w">
  <figure class="ex-figure left wide">
    <div class="hotspots" aria-label="จุดสังเกตในตู้จัดแสดงภาชนะดินเผา">
      <img src="${img("Ancient_Cyprus_Ceramic_Vessels_%2828138977534%29.jpg")}" alt="ภาชนะดินเผาโบราณจากไซปรัสในตู้จัดแสดง มีทั้งชาม ภาชนะมีหูจับ และไหเขียนลาย" loading="lazy" decoding="async">
      <button class="hotspot" style="--x:74%;--y:40%" aria-controls="ex-hs1" aria-expanded="false" aria-label="ไหเขียนลาย">1</button>
      <div class="hs-pop left" id="ex-hs1" style="--x:74%;--y:40%" hidden><h3>ไหเขียนลาย</h3><p>แถบลายรอบไหมีรูปสัตว์เรียงอยู่ระหว่างเส้นขนาน</p></div>
      <button class="hotspot" style="--x:22%;--y:46%" aria-controls="ex-hs2" aria-expanded="false" aria-label="ชามปากกว้าง">2</button>
      <div class="hs-pop" id="ex-hs2" style="--x:22%;--y:46%" hidden><h3>ชามปากกว้าง</h3><p>ขอบปากกว้าง ก้นแคบ ต่างจากไหคอสูงอีกฝั่ง</p></div>
      <button class="hotspot" style="--x:46%;--y:72%" aria-controls="ex-hs3" aria-expanded="false" aria-label="ภาชนะมีขา">3</button>
      <div class="hs-pop" id="ex-hs3" style="--x:46%;--y:72%" hidden><h3>ภาชนะมีขา</h3><p>สองใบด้านหน้าตั้งอยู่บนขาสั้น มีแถบลายคาดรอบตัว</p></div>
    </div>
    <figcaption class="credit"><a href="${C}Ancient_Cyprus_Ceramic_Vessels_%2828138977534%29.jpg" target="_blank" rel="noopener">ภาพ: Gary Todd / Wikimedia Commons (CC0 1.0)</a></figcaption>
  </figure>
  ${head("Close looking", "มองใกล้")}
  <div class="content">
    <h2 data-animate>มองใกล้ขึ้น<br>แล้ววัตถุจะเริ่มเล่า</h2>
    <p class="ex-sub" data-animate>แตะหมายเลขบนภาพ เพื่อเทียบสามจุดในตู้เดียวกัน</p>
    <div class="ex-body"><div class="ex-rows" style="--cols:14% 1fr">
      <div class="ex-row" data-animate><span class="ex-acc">01</span><div><h3>ไหเขียนลาย</h3><p>ลายบนผิวบอกช่างและท้องถิ่นที่ทำ</p></div></div>
      <div class="ex-row" data-animate><span class="ex-acc">02</span><div><h3>ชามปากกว้าง</h3><p>รูปปากบอกว่าใช้เท ใช้ตัก หรือใช้เก็บ</p></div></div>
      <div class="ex-row" data-animate><span class="ex-acc">03</span><div><h3>ภาชนะมีขา</h3><p>ฐานบอกว่าวางบนพื้น โต๊ะ หรือในเตา</p></div></div>
    </div></div>
  </div>
  ${foot("ROOM 03 · ไซปรัส สมัยโบราณ", 3)}
</section>

<section class="slide night">
  ${head("Common beliefs", "ความเชื่อหน้าตู้กระจก")}
  <div class="content">
    <h2 data-animate>เรื่องเล่าที่มักติดอยู่ในตู้กระจก</h2>
    <p class="ex-sub" data-animate>สี่ความเชื่อที่ผู้ชมพกมา และสิ่งที่วัตถุบอกเราจริง ๆ</p>
    <div class="ex-body" data-animate><div class="table-scroll" style="width:100%"><table class="ex-table">
      <thead><tr><th>ความเชื่อ</th><th>สิ่งที่วัตถุบอก</th></tr></thead>
      <tbody>
        <tr><td>วัตถุสมบูรณ์แบบคือวัตถุที่ดีที่สุด</td><td>รอยร้าวบอกการใช้งาน การเคลื่อนย้าย และการซ่อม</td></tr>
        <tr><td>ป้ายคือคำตอบสุดท้าย</td><td>ป้ายที่ดีเปิดคำถามใหม่ ไม่ปิดเรื่องในสองบรรทัด</td></tr>
        <tr><td>ต้องเป็นเรื่องยิ่งใหญ่จึงควรจัดแสดง</td><td>ถ้วยและช้อนเผยชีวิตคนที่ไม่ถูกบันทึก</td></tr>
        <tr><td>พิพิธภัณฑ์คือห้องที่หยุดเวลา</td><td>ทุกการจัดแสดงเป็นทางเลือกที่ต้องอธิบาย</td></tr>
      </tbody>
    </table></div></div>
    <div class="ex-take" data-animate>นิทรรศการนี้ตั้งใจเปิดคำถาม มากกว่าให้คำตอบ</div>
  </div>
  ${foot("EXHIBITION 03 · CURATOR NOTES", 4)}
</section>

<section class="slide">
  ${head("Object journey", "เส้นทางของวัตถุ")}
  <div class="content">
    <h2 data-animate>ของใช้หนึ่งชิ้น เดินทางมากกว่าที่คิด</h2>
    <p class="ex-sub" data-animate>จากดินริมแม่น้ำถึงตู้กระจก ภาชนะใบเดียวผ่านมือคนอย่างน้อยสี่กลุ่ม</p>
    <div class="ex-body"><div class="ex-cols" style="--n:4">
      <div class="ex-col" data-animate><span class="ex-acc">Stage 01</span><div class="ex-no">ดิน</div><h3>ช่างปั้น</h3><p>เลือกดิน ขึ้นรูป และเขียนลายด้วยมือ</p></div>
      <div class="ex-col" data-animate><span class="ex-acc">Stage 02</span><div class="ex-no">บ้าน</div><h3>ผู้ใช้</h3><p>ใช้เก็บน้ำ ธัญพืช หรือใช้ในพิธี</p></div>
      <div class="ex-col" data-animate><span class="ex-acc">Stage 03</span><div class="ex-no">หลุม</div><h3>นักขุดค้น</h3><p>บันทึกตำแหน่งและชั้นดินที่พบ</p></div>
      <div class="ex-col" data-animate><span class="ex-acc">Stage 04</span><div class="ex-no">ห้อง</div><h3>ภัณฑารักษ์</h3><p>เลือกว่าจะวางคู่กับอะไร และเล่าอย่างไร</p></div>
    </div></div>
    <div class="ex-take" data-animate>ทุกช่วงทิ้งร่องรอยไว้บนผิวภาชนะ ให้ผู้ชมอ่านได้</div>
  </div>
  ${foot("EXHIBITION 03 · OBJECT JOURNEY", 5)}
</section>

<section class="slide night ex-room">
  <figure class="ex-bleed"><img src="${img("Light_blue_room_at_Nordiska_museet_in_October_2023.jpg")}" alt="ห้องจัดแสดงผนังสีฟ้าอ่อนในพิพิธภัณฑ์นอร์ดิสกา" loading="lazy" decoding="async" style="object-position:60% center"><figcaption class="credit"><a href="${C}Light_blue_room_at_Nordiska_museet_in_October_2023.jpg" target="_blank" rel="noopener">ภาพ: JIP / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
  ${head("The room", "ห้องจัดแสดง")}
  <div class="content">
    <h2 data-animate>ห้องก็เป็นส่วนหนึ่ง<br>ของเรื่องเล่า</h2>
    <p class="ex-sub" data-animate>สีผนัง แสง และระยะเดินกำหนดว่าผู้ชมจะหยุดมองตรงไหน</p>
    <div class="ex-body"><div class="ex-rows" style="--cols:30% 1fr">
      <div class="ex-row" data-animate><span class="ex-acc">Wall</span><p>โทนเดียวทั้งห้อง ให้วัตถุเป็นสีเดียวที่ต่าง</p></div>
      <div class="ex-row" data-animate><span class="ex-acc">Light</span><p>แสงจากด้านข้าง เพื่อให้ผิวดินเผามีเงา</p></div>
      <div class="ex-row" data-animate><span class="ex-acc">Pace</span><p>ม้านั่งทุก 12 เมตร ชวนให้เดินช้าลง</p></div>
    </div></div>
  </div>
  ${foot("ROOM 03 · GALLERY DESIGN", 6)}
</section>

<section class="slide">
  ${head("Related objects", "วัตถุที่เกี่ยวข้อง")}
  <div class="content">
    <h2 data-animate>วัตถุอื่นที่พูดภาษาเดียวกัน</h2>
    <p class="ex-sub" data-animate>สี่ห้องในคลังภาพที่ผู้ชมเดินต่อได้หลังห้อง 03</p>
    <div class="ex-body"><div class="ex-strip">
      <div data-animate><figure><img src="${img("Ancient_Earthenware_Pottery_Museum_Display.jpg", 960)}" alt="ภาชนะดินเผาโบราณหลายใบในตู้จัดแสดง" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}Ancient_Earthenware_Pottery_Museum_Display.jpg" target="_blank" rel="noopener">QueenCityCebu (CC BY-SA 4.0)</a></figcaption></figure><span class="ex-acc">ACC. 03-A</span><h3>ภาชนะดินเผาโบราณ</h3><p>รูปทรงที่มาจากการใช้งาน</p></div>
      <div data-animate><figure><img src="${img("Ancient_Magsuhot_Earthenware_Burial_Jar.jpg", 960)}" alt="ไหดินเผาโบราณสำหรับฝังศพ" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}Ancient_Magsuhot_Earthenware_Burial_Jar.jpg" target="_blank" rel="noopener">QueenCityCebu (CC BY-SA 4.0)</a></figcaption></figure><span class="ex-acc">ACC. 03-B</span><h3>ไหในพิธีกรรม</h3><p>ร่องรอยที่ขอบปาก</p></div>
      <div data-animate><figure><img src="${img("Roman_Sculptures%2C_Royal_Ontario_Museum%2C_Toronto%2C_Ontario_%2829969294906%29.jpg", 960)}" alt="ประติมากรรมโรมันเรียงในห้องจัดแสดง" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}Roman_Sculptures%2C_Royal_Ontario_Museum%2C_Toronto%2C_Ontario_%2829969294906%29.jpg" target="_blank" rel="noopener">Ken Lund (CC BY-SA 2.0)</a></figcaption></figure><span class="ex-acc">ACC. 04-A</span><h3>ประติมากรรมโรมัน</h3><p>ลำดับชั้นของห้อง</p></div>
      <div data-animate><figure><img src="${img("Heineman_Gallery%2C_Corning_Museum_of_Glass%2C_Corning%2C_New_York_-_20230117.jpg", 960)}" alt="ห้องจัดแสดงงานแก้วที่มีแสงสะท้อน" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}Heineman_Gallery%2C_Corning_Museum_of_Glass%2C_Corning%2C_New_York_-_20230117.jpg" target="_blank" rel="noopener">Andre Carrotflower (CC BY-SA 4.0)</a></figcaption></figure><span class="ex-acc">ACC. 05-A</span><h3>หอแก้วและแสง</h3><p>แสงสะท้อนเปลี่ยนการมอง</p></div>
    </div></div>
  </div>
  ${foot("ARCHIVE · ภาพจาก Wikimedia Commons", 7)}
</section>

<section class="slide ex-photo">
  ${fig("ex-figure", "Teotihuacan_Ceramic_Vessel_of_Storm_God_Tlaloc%2C_Valley_of_Mexico%2C_150_BC-750_AD.jpg", "ภาชนะดินเผารูปเทพเจ้าแห่งพายุจากเตโอตีวากัน", "Gary Todd / Wikimedia Commons (CC0 1.0)", 960)}
  ${head("Object label", "ป้ายวัตถุ")}
  <div class="content">
    <h2 data-animate>ข้อมูลวัตถุ<br>อ่านได้จากป้ายเดียว</h2>
    <p class="ex-sub" data-animate>ป้ายตัวอย่างของภาชนะดินเผาเมโสอเมริกา วัตถุศึกษาในห้อง 03</p>
    <div class="ex-body"><div class="ex-rows" style="--cols:24% 1fr">
      <div class="ex-row" data-animate><span class="ex-acc">Object</span><h3>ภาชนะรูปเทพเจ้าแห่งพายุ</h3></div>
      <div class="ex-row" data-animate><span class="ex-acc">Material</span><p>เซรามิกดินเผา เขียนสีหลังเผา</p></div>
      <div class="ex-row" data-animate><span class="ex-acc">Date</span><p>150 ปีก่อนคริสตกาล – ค.ศ. 750</p></div>
      <div class="ex-row" data-animate><span class="ex-acc">Access</span><p>EX-2026-021 · Gallery 03 (ข้อมูลตัวอย่าง)</p></div>
    </div></div>
    <div class="ex-take" data-animate>ป้ายบอกข้อเท็จจริงสั้น ๆ แล้วปล่อยให้ผู้ชมมองต่อเอง</div>
  </div>
  ${foot("OBJECT LABEL · SAMPLE", 8)}
</section>

<section class="slide night">
  ${head("Exhibition in numbers", "นิทรรศการในตัวเลข")}
  <div class="content">
    <h2 data-animate>นิทรรศการเล็ก ที่ตั้งใจให้เดินช้า</h2>
    <p class="ex-sub" data-animate>ตัวเลขตัวอย่างสำหรับวางแผนการเข้าชมหนึ่งรอบ</p>
    <div class="ex-body"><div class="ex-stats">
      <div class="ex-stat" data-animate><div class="big-number" data-count="3">3</div><span class="ex-unit">ห้อง</span><h3>ห้องจัดแสดง</h3><p>เรียงจากวัตถุชิ้นเดียวไปสู่คลังภาพ</p></div>
      <div class="ex-stat" data-animate><div class="big-number" data-count="24">24</div><span class="ex-unit">ชิ้น</span><h3>วัตถุที่จัดแสดง</h3><p>ทุกชิ้นมีป้ายและเลขทะเบียน</p></div>
      <div class="ex-stat" data-animate><div class="big-number" data-count="45">45</div><span class="ex-unit">นาที</span><h3>เวลาเดินชม</h3><p>รวมเวลานั่งพักในห้อง 03</p></div>
    </div></div>
    <div class="ex-take" data-animate>มีคำบรรยายภาษาไทยและอังกฤษทุกห้อง</div>
  </div>
  ${foot("EXHIBITION 03 · VISITOR GUIDE", 9)}
</section>

<section class="slide night ex-photo">
  ${fig("ex-figure", "Blue_exhbit_room_at_Nordiska_museet.jpg", "ห้องจัดแสดงสีน้ำเงินเข้มในพิพิธภัณฑ์นอร์ดิสกา", "JIP / Wikimedia Commons (CC BY-SA 4.0)", 960)}
  ${head("Plan your visit", "ข้อมูลการเข้าชม")}
  <div class="content">
    <h2 data-animate>แวะมาฟังเรื่องจากวัตถุ</h2>
    <p class="ex-sub" data-animate>เปิดให้เดินช้า ๆ ใช้เวลาไม่เกิน 45 นาที</p>
    <div class="ex-body"><div class="ex-rows" style="--cols:30% 1fr">
      <div class="ex-row" data-animate><span class="ex-acc"><span class="ph-icon" data-phosphor-icon="map-pin" aria-hidden="true"></span>Address</span><p>ถนนตัวอย่าง 03 (ข้อมูลสมมติ)</p></div>
      <div class="ex-row" data-animate><span class="ex-acc"><span class="ph-icon" data-phosphor-icon="clock" aria-hidden="true"></span>Hours</span><p>อังคาร–อาทิตย์ · 10:00–18:00</p></div>
      <div class="ex-row" data-animate><span class="ex-acc"><span class="ph-icon" data-phosphor-icon="ticket" aria-hidden="true"></span>Admission</span><p>ผู้ใหญ่ 120 บาท · นักเรียน 60 บาท</p></div>
      <div class="ex-row" data-animate><span class="ex-acc"><span class="ph-icon" data-phosphor-icon="envelope-simple" aria-hidden="true"></span>Contact</span><p>hello@example.museum</p></div>
    </div></div>
    <div class="ex-sign" data-animate>ภัณฑารักษ์ห้อง 03</div>
  </div>
  ${foot("CURATOR NOTE · SAMPLE COPY · 2026", 10)}
</section>`,
};
