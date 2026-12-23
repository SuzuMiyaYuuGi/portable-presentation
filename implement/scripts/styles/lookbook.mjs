// Lookbook: an editorial fashion lookbook on one fixed frame. Every slide repeats the same
// kicker row → serif headline + one context line → one content band → takeaway → footer,
// with off-white paper and ink-black slides as the only rhythm. Signature: italic serif "No." look numerals.
// Photos are museum objects on Wikimedia Commons; MAISON ARUN, prices and quotes are fictional samples.
const S = '[data-style="lookbook"]';
const W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
const C = "https://commons.wikimedia.org/wiki/File:";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">MA</div><div class="brand-text"><strong>MAISON ARUN</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const fig = (cls, src, alt, file, who, pos = "center") => `<figure class="${cls}"><img src="${src}" alt="${alt}" loading="lazy" style="object-position:${pos}"><figcaption class="credit"><a href="${C}${file}" target="_blank" rel="noopener">ภาพ: ${who}</a></figcaption></figure>`;

export default {
  id: "lookbook",
  name: "Lookbook",
  category: "lifestyle",
  register: "luxury",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter+Tight:wght@400;500;600&family=Noto+Serif+Thai:wght@400;500;600&display=swap",
  icons: [["arrow-right", "light"]],
  credits: "Rijksmuseum / Wikimedia Commons (Public domain); Rhododendrites / Wikimedia Commons (CC BY-SA 4.0); Hunt Museum and Eamonn O’Mahony / Wikimedia Commons (CC0 1.0); Regan Vercruysse / Wikimedia Commons (CC BY 2.0); Rebeccananonof / Wikimedia Commons (CC0 1.0); The Metropolitan Museum of Art / Wikimedia Commons (CC0 1.0)",
  routing: {
    useWhen: "A fashion, beauty, furniture, or lifestyle collection needs an editorial lookbook with pace and negative space",
    fonts: "Playfair Display EN · Inter Tight EN · Noto Serif Thai TH",
    grammar: "off-white paper and ink-black slides on one fixed frame, dusty-rose dash kickers, serif headlines, italic serif \"No.\" look numerals over hairline columns, full-height photo edge panels and a full-bleed chapter photo, a zebra line sheet, takeaway line with a rose left rule",
    avoid: "cards, shadows, gradients, mosaic grids of small framed photos, discount language, gold-luxury clichés, changing the frame between slides",
  },
  css: String.raw`
html${S}{--a1:#784842;--a2:#191714;--a3:#cab8a4;--grad:linear-gradient(90deg,#784842,#784842);--bg0:#f5f0e7;--bg1:#faf7f0;--ink:#1a1714;--muted:#514b43;--line:#d6cbbb;--glass:#faf7f0;--soft:#ece4d7;--on-a1:#fffaf4;--slide-bg:#f5f0e7;--media-r:0px;--person-r:50%;--th-ink:#fff;
  --lb-rose:#784842;--lb-zebra:#ece4d7;
  --sans:"Inter Tight","Noto Serif Thai","Leelawadee UI",sans-serif;--display:"Playfair Display","Noto Serif Thai","Leelawadee UI",serif}
${S} .bg{background:#f5f0e7}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:1px;background:var(--ink);opacity:.5;top:14px;left:66px;right:66px}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f5f0e7;--muted:#d2c6b8;--line:#4d4640;--lb-rose:#e3b2a8;--lb-zebra:transparent;--slide-bg:#1a1714}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--lb-rose);font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:2px;background:var(--lb-rose);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:none;border:1px solid var(--ink);color:var(--ink);font:500 12px/1 var(--display);letter-spacing:.08em;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:600;letter-spacing:.16em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-family:var(--display);font-size:42px;line-height:1.26;letter-spacing:0;margin:0;font-weight:500;color:var(--ink);max-width:1080px}
${S} h3{font-family:var(--display);font-size:23px;line-height:1.35;margin:0;font-weight:500;color:var(--ink)}
${S} .lb-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .lb-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .lb-body>*{flex:1}
${S} .lb-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--lb-rose);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13px;font-weight:600;letter-spacing:.12em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:italic;font-family:var(--display);color:var(--lb-rose)}

${S} h2 em{font-style:normal}

/* signature: italic serif look numerals over hairline columns */
${S} .lb-no{display:flex;align-items:baseline;gap:14px;margin-bottom:18px;font:italic 400 44px/1.1 var(--display);color:var(--lb-rose)}
${S} .lb-no small{font:600 13px/1 var(--sans);font-style:normal;letter-spacing:.2em;color:var(--muted)}
${S} .lb-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .lb-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .lb-col:first-child{padding-left:0;border-left:0}
${S} .lb-col:last-child{padding-right:0}
${S} .lb-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .lb-sw{height:10px;margin:0 0 20px;background:var(--sw)}

/* ruled rows: number · title · description */
${S} .lb-rows{display:flex;flex-direction:column;width:100%}
${S} .lb-row{flex:1;display:grid;grid-template-columns:var(--cols,12% 34% 1fr);align-items:center;gap:0 20px;padding:12px 0;border-top:1px solid var(--line)}
${S} .lb-row:last-child{border-bottom:1px solid var(--line)}
${S} .lb-row p{margin:0;font-size:18px;line-height:1.5}
${S} .lb-row .lb-no{margin:0;font-size:36px}

/* line sheet */
${S} .table-scroll{height:100%}
${S} .lb-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .lb-table th{background:#1a1714;color:#f5f0e7;font-size:15px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;text-align:left;padding:11px 16px}
${S} .lb-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .lb-table td:first-child{font:italic 400 24px/1.2 var(--display);color:var(--lb-rose)}
${S} .lb-table td:last-child{font-weight:600;white-space:nowrap}
${S} .lb-table tbody tr:nth-child(odd){background:var(--lb-zebra)}

/* photo edge panel (full height, one side) */
${S} .lb-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#2a2521}
${S} .lb-figure.left{right:auto;left:0}
${S} .lb-figure img,${S} .lb-figure .hotspots{width:100%;height:100%;object-fit:cover;display:block;border-radius:0}
${S} .lb-figure .hotspots img{object-fit:cover}
${S} .lb-figure .credit,${S} .lb-strip .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(26,23,20,.86)}
${S} .lb-figure .credit a,${S} .lb-strip .credit a{color:#ffffff}
${S} .slide.lb-photo{padding-right:calc(36% + 52px)}
${S} .slide.lb-photo-l{padding-left:calc(36% + 52px)}
${S} .hotspot{border:2px solid #f5f0e7;background:#784842;box-shadow:none;font-family:var(--sans)}
${S} .hotspot::after{display:none}
${S} .hs-pop{border-radius:0;box-shadow:none;background:#faf7f0;color:#1a1714;border:1px solid #1a1714}
${S} .hs-pop h3{font-size:18px;color:#1a1714}
${S} .hs-pop p{font-size:15px;color:#514b43}

/* look strip: photos fill the band edge to edge, divided by hairlines */
${S} .lb-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;width:100%}
${S} .lb-strip>div{display:flex;flex-direction:column;min-height:0;padding:0 14px;border-left:1px solid var(--line)}
${S} .lb-strip>div:first-child{padding-left:0;border-left:0}
${S} .lb-strip>div:last-child{padding-right:0}
${S} .lb-strip figure{position:relative;flex:1;min-height:0;margin:0;background:#2a2521}
${S} .lb-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${S} .lb-strip .credit{left:0;padding:5px 8px}
${S} .lb-strip .lb-no{margin:12px 0 0;font-size:30px}
${S} .lb-strip p{margin:2px 0 0;font-size:17px;line-height:1.45}

/* full-bleed chapter photo with scrim */
${S} .lb-bleed{position:absolute;inset:0;margin:0;z-index:0;background:#1a1714}
${S} .lb-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .lb-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,23,20,.92) 0,rgba(26,23,20,.8) 10%,rgba(26,23,20,0) 20%,rgba(26,23,20,0) 82%,rgba(26,23,20,.9) 100%),linear-gradient(90deg,rgba(26,23,20,.94) 0,rgba(26,23,20,.86) 44%,rgba(26,23,20,.2) 76%)}
${S} .lb-bleed .credit{position:absolute;left:auto;right:0;bottom:70px;z-index:2;padding:7px 12px;font-size:12px;color:#fff;background:rgba(26,23,20,.86)}
${S} .lb-bleed .credit a{color:#fff}
${S} .lb-chapter{--lb-rose:#f0c9c0;--muted:#e4dacd}
${S} .lb-chapter .content{max-width:640px}
${S} .lb-chapter .lb-big{font:italic 400 150px/1 var(--display);color:var(--lb-rose);margin:auto 0 8px}

/* quote */
${S} .lb-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .lb-quote blockquote{margin:0;font:400 32px/1.5 var(--display);color:var(--ink)}
${S} .lb-quote cite{margin-top:18px;font-size:17px;font-style:normal;font-weight:600;color:var(--muted)}

/* cover */
${S} .slide.lb-cover{padding:40px calc(44% + 60px) 26px 70px}
${S} .lb-cover .lb-figure{width:44%}
${S} .lb-cover .header{justify-content:flex-start}
${S} .lb-cover .header .mark{width:56px;height:56px;font-size:18px}
${S} .lb-cover .content{padding-top:40px}
${S} .lb-cover h1{font-family:var(--display);font-size:56px;line-height:1.26;margin:18px 0 20px;font-weight:500;color:var(--ink)}
${S} .lb-cover h1 em{display:block;font-size:30px;line-height:1.2;margin-bottom:6px}
${S} .lb-cover .lb-sub{font-size:21px}
${S} .lb-who{margin-top:auto;padding-top:18px;border-top:1px solid var(--line);font-size:18px;font-weight:600;letter-spacing:.06em;line-height:1.6;color:var(--ink)}
${S} .lb-who span{display:block;font-size:15px;font-weight:400;letter-spacing:0;color:var(--muted)}
${S} .lb-contact{display:inline-flex;align-items:center;gap:8px}
${S} .lb-contact .ph-icon{width:16px;height:16px}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:lbRise;animation-duration:.55s}
${S} .slide.active [data-words] .w{animation-name:lbWord;animation-duration:.55s}
@keyframes lbRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes lbWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.lb-photo,${S} .slide.lb-photo-l,${S} .slide.lb-cover{padding:28px 22px 22px}
  ${S} .slide::before{left:22px;right:22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:30px}
  ${S} .lb-sub{font-size:17px}
  html${S}${S} .content>.kicker{display:block;max-width:none;text-align:left;font-size:12px;letter-spacing:.12em}
  ${S} .content>.kicker::before{display:inline-block;vertical-align:middle;margin-right:12px}
  ${S} .lb-cover h1{font-size:36px}
  ${S} .lb-cover h1 em{font-size:24px}
  ${S} .lb-figure,${S} .lb-cover .lb-figure{position:relative;width:auto;height:300px;margin:0 -22px 18px;order:-1}
  ${S} .lb-chapter .content{max-width:none}
  ${S} .lb-chapter .lb-big{font-size:96px;margin-top:40px}
  ${S} .lb-bleed::after{background:rgba(26,23,20,.86)}
  ${S} .lb-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .lb-table{height:auto}
  ${S} .lb-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .lb-cols{grid-template-columns:1fr;gap:0}
  ${S} .lb-col,${S} .lb-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .lb-strip{grid-template-columns:1fr 1fr;gap:18px 0}
  ${S} .lb-strip>div,${S} .lb-strip>div:first-child,${S} .lb-strip>div:last-child{padding:0 8px;border-left:0}
  ${S} .lb-strip figure{flex:none;height:220px}
  ${S} .lb-quote blockquote{font-size:24px}
  ${S} .lb-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.12em;white-space:normal;color:var(--lb-rose)!important}
  html${S}${S} .lb-figure .credit,html${S}${S} .lb-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active lb-cover">
  ${fig("lb-figure", `${W}7/73/BK-1986-58_-_Cocktail_gown_%281951%29_probably_designed_by_Crist%C3%B3bal_Balenciaga.jpg/1280px-BK-1986-58_-_Cocktail_gown_%281951%29_probably_designed_by_Crist%C3%B3bal_Balenciaga.jpg`, "ชุดราตรีผ้าแทฟเฟต้าสีดำบนหุ่นจัดแสดงในสตูดิโอ", "BK-1986-58_-_Cocktail_gown_(1951)_probably_designed_by_Crist%C3%B3bal_Balenciaga.jpg", "Rijksmuseum / Wikimedia Commons (Public domain)", "center 30%")}
  <div class="header">
    <div class="brand"><div class="mark brand-initials">MA</div><div class="brand-text"><strong>MAISON ARUN</strong><span>Lookbook SS/27</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Collection 05 · Spring–Summer 2027</div>
    <h1 data-words><em>No. 05</em>เงา รูปทรง<br>และความเงียบ</h1>
    <p class="lb-sub" data-animate>คอลเลกชันที่พูดเบา แต่ทิ้งร่องรอยไว้ในความจำ เสื้อผ้าที่อยู่กับร่างกายเหมือนแสงตอนเช้า</p>
    <div class="lb-who" data-animate>18 LOOKS · OFF-WHITE / INK / DUSTY ROSE<span>MAISON ARUN (ตัวอย่าง) · Studio series</span></div>
  </div>
  ${foot("MAISON ARUN · COLLECTION 05", 1)}
</section>

<section class="slide lb-photo">
  ${fig("lb-figure", `${W}9/95/Dress_by_Jonathan_Anderson_for_Loewe_%2851444%29.jpg/1280px-Dress_by_Jonathan_Anderson_for_Loewe_%2851444%29.jpg`, "ชุดเดรสผ้าไหมซาตินสีขาวบนหุ่นจัดแสดง", "Dress_by_Jonathan_Anderson_for_Loewe_(51444).jpg", 'Rhododendrites / Wikimedia Commons (CC BY-SA 4.0)')}
  ${head("Collection statement", "แนวคิดของคอลเลกชัน")}
  <div class="content">
    <h2 data-animate>เสื้อผ้า<br>ที่ไม่ต้องดัง</h2>
    <p class="lb-sub" data-animate>รูปทรงเรียบง่ายถูกจัดใหม่ด้วยน้ำหนักผ้าและระยะห่างจากร่างกาย</p>
    <div class="lb-body"><div class="lb-rows" style="--cols:16% 1fr">
      <div class="lb-row" data-animate><div class="lb-no">i.</div><div><h3>Form</h3><p>โครงเสื้อลดลง ปล่อยให้ไหล่และแขนเป็นคนวางรูปทรง</p></div></div>
      <div class="lb-row" data-animate><div class="lb-no">ii.</div><div><h3>Fall</h3><p>เลือกผ้าจากวิธีที่มันตกลงบนร่างกาย ไม่ใช่จากสีบนชั้นวาง</p></div></div>
      <div class="lb-row" data-animate><div class="lb-no">iii.</div><div><h3>Line</h3><p>เส้นตะเข็บน้อยลง ทุกเส้นที่เหลือต้องมีหน้าที่</p></div></div>
    </div></div>
    <div class="lb-take" data-animate>ทุกชิ้นเปิดพื้นที่ให้ผู้สวมใส่เป็นเจ้าของลุคของตัวเอง</div>
  </div>
  ${foot("MAISON ARUN · STATEMENT", 2)}
</section>

<section class="slide night">
  ${head("The first edit", "ลุคเปิดฤดูกาล")}
  <div class="content">
    <h2 data-animate>สี่ลุคแรก <em>ของฤดูกาล</em></h2>
    <p class="lb-sub" data-animate>ลำดับเปิดโชว์ เริ่มจากโครงตรงแล้วค่อยคลายไปสู่ผ้าที่เคลื่อนไหว</p>
    <div class="lb-body"><div class="lb-strip">
      <div data-animate><figure><img src="${W}5/51/Halston_dress_at_the_Met_%2852698%29.jpg/1280px-Halston_dress_at_the_Met_%2852698%29.jpg" alt="ชุดเดรสผ้าเรียบโครงตรงบนหุ่นจัดแสดง" loading="lazy"><figcaption class="credit"><a href="${C}Halston_dress_at_the_Met_(52698).jpg" target="_blank" rel="noopener">Rhododendrites (CC BY-SA 4.0)</a></figcaption></figure><div class="lb-no">No. 01</div><p>Column dress · โครงตรง</p></div>
      <div data-animate><figure><img src="${W}6/67/Alexander_McQueen_clamshell_dress_%2851590%29.jpg/1280px-Alexander_McQueen_clamshell_dress_%2851590%29.jpg" alt="ชุดเดรสทรงประติมากรรมจากผ้าฝ้ายปักลาย" loading="lazy"><figcaption class="credit"><a href="${C}Alexander_McQueen_clamshell_dress_(51590).jpg" target="_blank" rel="noopener">Rhododendrites (CC BY-SA 4.0)</a></figcaption></figure><div class="lb-no">No. 02</div><p>Shell form · รูปทรงปั้น</p></div>
      <div data-animate><figure><img src="${W}1/1a/Pink_Ice_Gown_by_Sybil_Connolly_-_Torso_Detail.jpg/1280px-Pink_Ice_Gown_by_Sybil_Connolly_-_Torso_Detail.jpg" alt="รายละเอียดช่วงลำตัวของชุดราตรีผ้าซาตินสีชมพู" loading="lazy"><figcaption class="credit"><a href="${C}Pink_Ice_Gown_by_Sybil_Connolly_-_Torso_Detail.jpg" target="_blank" rel="noopener">Hunt Museum (CC0)</a></figcaption></figure><div class="lb-no">No. 03</div><p>Dust rose · ซาตินมัว</p></div>
      <div data-animate><figure><img src="${W}7/74/Heiress_dress_1957_by_Sybil_Connolly_-_Ruffle_detail.jpg/1280px-Heiress_dress_1957_by_Sybil_Connolly_-_Ruffle_detail.jpg" alt="รายละเอียดผ้าลินินจับจีบซ้อนกันเป็นชั้น" loading="lazy"><figcaption class="credit"><a href="${C}Heiress_dress_1957_by_Sybil_Connolly_-_Ruffle_detail.jpg" target="_blank" rel="noopener">Hunt Museum (CC0)</a></figcaption></figure><div class="lb-no">No. 04</div><p>Pleated linen · จีบซ้อน</p></div>
    </div></div>
  </div>
  ${foot("MAISON ARUN · THE FIRST EDIT", 3)}
</section>

<section class="slide">
  ${head("Runway order", "ลำดับบนรันเวย์")}
  <div class="content">
    <h2 data-animate>เรียงลุคตามจังหวะของหนึ่งวัน</h2>
    <p class="lb-sub" data-animate>18 ลุคแบ่งเป็นสี่ช่วง น้ำหนักผ้าและโทนสีเข้มขึ้นทีละน้อยจนถึงกลางคืน</p>
    <div class="lb-body"><div class="lb-cols" style="--n:4">
      <div class="lb-col" data-animate><div class="lb-no">01–04 <small>MORNING</small></div><h3>Tailored ink</h3><p>แจ็คเก็ตผ้าขนสัตว์และกระโปรงตรง ใส่ไปทำงานได้จริง</p></div>
      <div class="lb-col" data-animate><div class="lb-no">05–09 <small>NOON</small></div><h3>Soft volume</h3><p>ทรงบาบี้ดอลล์และลินินฟอก ปล่อยให้ลมผ่านตัวเสื้อ</p></div>
      <div class="lb-col" data-animate><div class="lb-no">10–14 <small>DUSK</small></div><h3>Fluid fall</h3><p>ผ้าซูเอดและไหมมัวสีชมพูฝุ่นที่ทิ้งตัวตามการเดิน</p></div>
      <div class="lb-col" data-animate><div class="lb-no">15–18 <small>NIGHT</small></div><h3>Deep fold</h3><p>แทฟเฟต้าสีเข้มจับจีบลึก ปิดโชว์ด้วยเงาแทนประกาย</p></div>
    </div></div>
    <div class="lb-take" data-animate>ผู้ชมเห็นคอลเลกชันเปลี่ยนตามแสง ไม่ใช่ตามประเภทสินค้า</div>
  </div>
  ${foot("MAISON ARUN · RUNWAY ORDER", 4)}
</section>

<section class="slide lb-photo-l">
  <figure class="lb-figure left">
    <div class="hotspots" aria-label="รายละเอียดของลุคในคอลเลกชัน">
      <img src="${W}d/d1/Mushanana_light_blue_dress_on_mannequin.jpg/1280px-Mushanana_light_blue_dress_on_mannequin.jpg" alt="ชุดเดรสสีฟ้าอ่อนบนหุ่นสำหรับศึกษารายละเอียดไหล่ เอว และชายผ้า" loading="lazy">
      <button class="hotspot" style="--x:40%;--y:24%" aria-controls="lu-hs1" aria-expanded="false" aria-label="รายละเอียดไหล่">1</button>
      <div class="hs-pop" id="lu-hs1" style="--x:40%;--y:24%" hidden><h3>Soft shoulder</h3><p>ไหล่ที่ลดโครงลงเพื่อให้แสงและเงาทำงานบนผ้า</p></div>
      <button class="hotspot" style="--x:56%;--y:48%" aria-controls="lu-hs2" aria-expanded="false" aria-label="รายละเอียดเอว">2</button>
      <div class="hs-pop left" id="lu-hs2" style="--x:56%;--y:48%" hidden><h3>Quiet waist</h3><p>แนวเอวขยับลงเล็กน้อย สัดส่วนจึงดูยาวโดยไม่รัดรูป</p></div>
      <button class="hotspot" style="--x:44%;--y:74%" aria-controls="lu-hs3" aria-expanded="false" aria-label="รายละเอียดชายผ้า">3</button>
      <div class="hs-pop" id="lu-hs3" style="--x:44%;--y:74%" hidden><h3>Weighted hem</h3><p>ชายผ้าถ่วงน้ำหนักให้การเคลื่อนไหวมีจังหวะ</p></div>
    </div>
    <figcaption class="credit"><a href="${C}Mushanana_light_blue_dress_on_mannequin.jpg" target="_blank" rel="noopener">ภาพ: Rebeccananonof / Wikimedia Commons (CC0 1.0)</a></figcaption>
  </figure>
  ${head("Detail study", "เนื้อผ้าและการตัด")}
  <div class="content">
    <h2 data-animate>สัมผัสที่มองไม่เห็น</h2>
    <p class="lb-sub" data-animate>แตะหมายเลขบนภาพเพื่อดูว่าผ้าตกลงบนร่างกายอย่างไร</p>
    <div class="lb-body"><div class="lb-rows" style="--cols:14% 1fr">
      <div class="lb-row" data-animate><div class="lb-no">01</div><div><h3>Washed linen</h3><p>ลินินฟอกนุ่มที่ทิ้งรอยยับอย่างตั้งใจ</p></div></div>
      <div class="lb-row" data-animate><div class="lb-no">02</div><div><h3>Bias cut</h3><p>ตัดเฉียงเพื่อให้เนื้อผ้าเคลื่อนตามร่างกาย</p></div></div>
      <div class="lb-row" data-animate><div class="lb-no">03</div><div><h3>Hand-finished seam</h3><p>เก็บขอบด้วยมือในสตูดิโอตัวอย่าง</p></div></div>
    </div></div>
    <div class="lb-take" data-animate>รายละเอียดอยู่ที่วิธีที่ผ้าคืนตัว ไม่ใช่การตกแต่ง</div>
  </div>
  ${foot("MAISON ARUN · DETAIL STUDY", 5)}
</section>

<section class="slide night lb-chapter">
  <figure class="lb-bleed"><img src="${W}f/f0/Digitalis_evening_dress_by_Mary_Katrantzou_%2851441%29.jpg/1280px-Digitalis_evening_dress_by_Mary_Katrantzou_%2851441%29.jpg" alt="ชุดราตรีพิมพ์ลายรูปทรงประติมากรรมบนหุ่นจัดแสดง" loading="lazy" style="object-position:70% 30%"><figcaption class="credit"><a href="${C}Digitalis_evening_dress_by_Mary_Katrantzou_(51441).jpg" target="_blank" rel="noopener">ภาพ: Rhododendrites / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
  ${head("Chapter two", "รูปทรงและวัสดุ")}
  <div class="content">
    <h2 data-animate>รูปทรง<br>ก่อนเสียง</h2>
    <p class="lb-sub" data-animate>บทที่สองเริ่มจากน้ำหนักของผ้า แล้วปล่อยให้เงาเป็นคนเล่าเรื่อง</p>
    <div class="lb-big" data-animate aria-hidden="true">02</div>
    <div class="lb-take" data-animate>ลายพิมพ์ใหญ่ใช้เพียงลุคเดียว เพื่อให้ทั้งบทยังเงียบ</div>
  </div>
  ${foot("MAISON ARUN · CHAPTER 02", 6)}
</section>

<section class="slide">
  ${head("Colour story", "โทนสีของฤดูกาล")}
  <div class="content">
    <h2 data-animate>สี่โทน หนึ่งฤดูกาล</h2>
    <p class="lb-sub" data-animate>แต่ละโทนผูกกับผ้าหนึ่งชนิด ลูกค้าจึงจับคู่ข้ามลุคได้โดยไม่ต้องคิดมาก</p>
    <div class="lb-body"><div class="lb-cols" style="--n:4">
      <div class="lb-col" data-animate><div class="lb-sw" style="--sw:#e8dfd0"></div><div class="lb-no">Bone</div><h3>ฝ้ายทอแน่น</h3><p>ฐานของคอลเลกชัน รับแสงนุ่มและซ้อนชั้นได้ง่าย</p></div>
      <div class="lb-col" data-animate><div class="lb-sw" style="--sw:#b7a58f"></div><div class="lb-no">Oat</div><h3>ลินินฟอก</h3><p>สัมผัสแห้ง ใช้กับชิ้นใส่กลางวัน</p></div>
      <div class="lb-col" data-animate><div class="lb-sw" style="--sw:#a1746d"></div><div class="lb-no">Dust rose</div><h3>ไหมมัว</h3><p>โทนเดียวที่มีประกาย เก็บไว้ช่วงเย็น</p></div>
      <div class="lb-col" data-animate><div class="lb-sw" style="--sw:#25211f"></div><div class="lb-no">Ink</div><h3>ฝ้ายหนัก</h3><p>ให้โครงลึกกับแจ็คเก็ตและชุดปิดโชว์</p></div>
    </div></div>
    <div class="lb-take" data-animate>ไม่มีสีสดในคอลเลกชันนี้ ความต่างมาจากเนื้อผ้า</div>
  </div>
  ${foot("MAISON ARUN · MATERIAL NOTES", 7)}
</section>

<section class="slide night lb-photo">
  ${fig("lb-figure", `${W}1/11/Lavender_evening_gown_by_Sybil_Connolly_neck_detail.jpg/1280px-Lavender_evening_gown_by_Sybil_Connolly_neck_detail.jpg`, "รายละเอียดคอเสื้อและผ้าทอสีม่วงเข้ม", "Lavender_evening_gown_by_Sybil_Connolly_neck_detail.jpg", "Hunt Museum and Eamonn O’Mahony / Wikimedia Commons (CC0 1.0)")}
  ${head("From the atelier", "บันทึกจากสตูดิโอ")}
  <div class="content">
    <h2 data-animate>เสียงของผู้ออกแบบ</h2>
    <p class="lb-sub" data-animate>บันทึกที่ 05 เขียนไว้ระหว่างลองชุดครั้งสุดท้าย</p>
    <div class="lb-body"><div class="lb-quote" data-animate>
      <blockquote>“เราไม่ได้ออกแบบเสื้อผ้าให้เป็นเสียงดัง แต่ให้เป็นพื้นที่ที่เจ้าของมันได้ยินตัวเองชัดขึ้น”</blockquote>
      <cite>อารัญ · ผู้ก่อตั้ง MAISON ARUN (ข้อความตัวอย่าง)</cite>
    </div></div>
  </div>
  ${foot("MAISON ARUN · ATELIER NOTE", 8)}
</section>

<section class="slide lb-photo">
  ${fig("lb-figure", `${W}5/59/Fabulous_Fashion_PMA%2895%29.jpg/1280px-Fabulous_Fashion_PMA%2895%29.jpg`, "ชุดราตรีผ้าแทฟเฟต้าจับจีบเป็นชั้นบนหุ่นจัดแสดง", "Fabulous_Fashion_PMA(95).jpg", 'Regan Vercruysse / Wikimedia Commons (CC BY 2.0)')}
  ${head("Line sheet", "รายการสั่งผลิตตัวอย่าง")}
  <div class="content">
    <h2 data-animate>รายการลุคสำหรับ<br>การสั่งผลิตตัวอย่าง</h2>
    <p class="lb-sub" data-animate>ราคาขายปลีกแนะนำ รวมภาษีมูลค่าเพิ่ม</p>
    <div class="lb-body" data-animate><div class="table-scroll" style="width:100%"><table class="lb-table">
      <thead><tr><th>Look</th><th>Piece</th><th>Material</th><th>Price</th></tr></thead>
      <tbody>
        <tr><td>01</td><td>Column dress</td><td>Washed linen</td><td>฿12,900</td></tr>
        <tr><td>02</td><td>Bias slip</td><td>Silk blend</td><td>฿14,500</td></tr>
        <tr><td>03</td><td>Soft utility</td><td>Cotton twill</td><td>฿9,900</td></tr>
        <tr><td>04</td><td>Ink layer</td><td>Heavy cotton</td><td>฿11,500</td></tr>
      </tbody>
    </table></div></div>
    <div class="lb-take" data-animate>สั่งขั้นต่ำ 6 ชิ้นต่อลุค ส่งมอบภายใน 8 สัปดาห์</div>
  </div>
  ${foot("MAISON ARUN · LINE SHEET · SAMPLE PRICES", 9)}
</section>

<section class="slide night lb-photo">
  ${fig("lb-figure", `${W}f/f2/Dressing_gown_MET_29.1014_detail_CP4.jpg/1280px-Dressing_gown_MET_29.1014_detail_CP4.jpg`, "รายละเอียดผ้าทอสีเข้มที่ทิ้งตัวเป็นชั้น", "Dressing_gown_MET_29.1014_detail_CP4.jpg", "The Metropolitan Museum of Art / Wikimedia Commons (CC0 1.0)")}
  ${head("Until next season", "นัดชมคอลเลกชัน")}
  <div class="content">
    <h2 data-animate>จนกว่าจะถึง<em> ฤดูกาลหน้า</em></h2>
    <p class="lb-sub" data-animate>นัดชมแบบตัวต่อตัวที่สตูดิโอ ใช้เวลาประมาณหนึ่งชั่วโมง</p>
    <div class="lb-body"><div class="lb-cols" style="--n:3">
      <div class="lb-col" data-animate><div class="lb-no">i.</div><h3>เลือกวัน</h3><p>นัดได้ทุกวันพฤหัสถึงเสาร์ ช่วงบ่าย</p></div>
      <div class="lb-col" data-animate><div class="lb-no">ii.</div><h3>ลองชุด</h3><p>ลองได้ทุกลุคพร้อมช่างตัดในห้อง</p></div>
      <div class="lb-col" data-animate><div class="lb-no">iii.</div><h3>รับชุดภาพ</h3><p>ส่งไฟล์ภาพลุคของฤดูกาลหลังนัด</p></div>
    </div></div>
    <div class="lb-take" data-animate>Book a private viewing ภายใน 31 มีนาคม</div>
  </div>
  ${foot(`<span class="lb-contact"><span class="ph-icon" data-phosphor-icon="arrow-right" data-phosphor-weight="light" aria-hidden="true"></span>MAISON ARUN (ตัวอย่าง) · studio@example.org</span>`, 10)}
</section>`,
};
