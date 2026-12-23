// Wellness Care: a clinic or health-service deck on the frame system. Every slide keeps one frame
// (kicker row → headline + context line → one content band → takeaway → footer).
// Soft sage paper alternates with deep teal slides; photographs sit only full-bleed on the cover
// or as one full-height edge panel. The signature detail is a small wave that replaces the kicker dash.
// Organisation, people, prices and figures are fictional samples; nothing here is medical advice.
const S = '[data-style="wellness"]';
const org = "ศูนย์สุขภาพสุขสบาย";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">สส</div><div class="brand-text"><strong>${org}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length) => `<div class="wc-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="wc-col" data-animate><div class="wc-no">${x[2] || String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const photo = (src, alt, page, credit, pos = "center") => `<figure class="wc-figure"><img src="${src}" alt="${alt}" loading="lazy" style="object-position:${pos}"><figcaption class="credit"><a href="${page}" target="_blank" rel="noopener">${credit}</a></figcaption></figure>`;

export default {
  id: "wellness",
  name: "Wellness Care",
  category: "health",
  register: "corporate",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&family=Nunito+Sans:wght@400;600;700&family=Noto+Sans+Thai+Looped:wght@400;500;600;700&display=swap",
  icons: [["calendar-heart", "regular"]],
  routing: {
    useWhen: "A clinic, hospital programme, or wellbeing service needs a caring corporate deck with a clear care pathway and reassuring service details",
    fonts: "Quicksand + Nunito Sans EN · Noto Sans Thai Looped TH",
    grammar: "one fixed frame per slide on soft sage paper alternating with deep teal slides, a small wave in place of the kicker dash, numbered columns on hairlines, big-number rows, menu-style package rows, zebra team table, full-bleed cover photo with a scrim and full-height care photos at the right edge with credits, takeaway with a teal left rule",
    avoid: "cards, rounded panels, shadows, gradients, orbiting circles, cold hospital blue, clinical fear imagery, unsupported medical claims, pill icons, anxious red alerts, changing the frame between slides",
  },
  credits: "ภาพ: Henry Söderlund / Wikimedia (CC BY 2.0); Shixart1985 / Wikimedia Commons (CC BY 2.0); Department of Foreign Affairs and Trade / Wikimedia Commons (CC BY 2.0); Harrison Keely / Wikimedia Commons (CC BY 4.0)",
  css: String.raw`
html${S}{--a1:#27665e;--a2:#65a99a;--a3:#d9b678;--a4:#bfd9ce;--grad:linear-gradient(90deg,#27665e,#27665e);--bg0:#eff6f1;--bg1:#f8fbf8;--ink:#17352f;--muted:#445c55;--line:#c3d8cd;--glass:#f8fbf8;--soft:#deebe4;--on-a1:#ffffff;--slide-bg:#f3f8f4;--th-ink:#ffffff;--media-r:0px;--person-r:50%;
  --wc-teal:#226058;--wc-sage:#65a99a;--wc-sand:#b9873a;--wc-zebra:#e3eee7;
  --sans:"Nunito Sans","Noto Sans Thai Looped","Leelawadee UI",Tahoma,sans-serif;--display:"Quicksand","Noto Sans Thai Looped","Leelawadee UI",Tahoma,sans-serif}
${S} .bg{background:#f3f8f4}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--wc-sage);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4faf6;--muted:#c6ddd4;--line:#3f716a;--wc-teal:#9fdacb;--wc-sage:#9fdacb;--wc-sand:#e6c286;--wc-zebra:transparent;--slide-bg:#1b4741}

/* frame; the kicker dash is a small wave (the signature) */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--wc-teal);font:700 14px/1.4 var(--display);letter-spacing:.06em}
${S} .kicker::before{content:"";width:40px;height:10px;flex:none;background:var(--wc-sage);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 10'%3E%3Cpath d='M1 5c4.5-5 8.5-5 13 0s8.5 5 13 0 8.5-5 12 0' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 10'%3E%3Cpath d='M1 5c4.5-5 8.5-5 13 0s8.5 5 13 0 8.5-5 12 0' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center/100% 100% no-repeat}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;height:32px;border-radius:50%;background:var(--wc-teal);color:var(--slide-bg);font-size:12px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font:700 40px/1.3 var(--display);margin:0;color:var(--ink);max-width:1080px}
${S} h3{font:700 22px/1.4 var(--display);margin:0;color:var(--ink)}
${S} .wc-sub{font-size:20px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .wc-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .wc-body>*{flex:1}
${S} .wc-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--wc-teal);font-size:18px;font-weight:700;line-height:1.55;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:700;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}

/* numbered columns on hairlines */
${S} .wc-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .wc-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .wc-col:first-child{padding-left:0;border-left:0}
${S} .wc-col:last-child{padding-right:0}
${S} .wc-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .wc-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font:700 34px/1.2 var(--display);color:var(--wc-teal)}
${S} .wc-no::after{content:"";flex:1;height:2px;background:var(--line)}
${S} .wc-col:last-child .wc-no::after{background:var(--wc-sage)}

/* big numbers */
${S} .wc-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-self:center}
${S} .wc-stat{border-top:4px solid var(--wc-teal);padding-top:18px}
${S} .wc-stat:last-child{border-color:var(--wc-sand)}
${S} .wc-stat .big-number{display:inline;font:700 72px/1.15 var(--display);color:var(--wc-teal)}
${S} .wc-stat .wc-unit{font:700 28px/1 var(--display);color:var(--wc-teal);margin-left:8px}
${S} .wc-stat h3{margin-top:10px}
${S} .wc-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: price/label · title · description */
${S} .wc-rows{display:flex;flex-direction:column;width:100%}
${S} .wc-row{flex:1;display:grid;grid-template-columns:var(--cols,20% 30% 1fr);align-items:center;gap:0 24px;padding:12px 0;border-top:1px solid var(--line)}
${S} .wc-row:last-child{border-bottom:1px solid var(--line)}
${S} .wc-row p{margin:0;font-size:18px;line-height:1.55}
${S} .wc-code{font:700 30px/1.2 var(--display);color:var(--wc-teal)}
${S} .wc-code small{display:block;font:600 14px/1.4 var(--sans);color:var(--muted)}
${S} .wc-row.wc-faq{--cols:44% 1fr}
${S} .wc-row.wc-faq h3{font-size:20px;font-weight:600}
${S} .wc-row.wc-faq h3::before{content:"ความเชื่อ";display:block;font:700 13px/1.4 var(--sans);letter-spacing:.06em;color:var(--wc-sand);margin-bottom:2px}
${S} .wc-row.wc-faq p::before{content:"ข้อเท็จจริง";display:block;font:700 13px/1.4 var(--sans);letter-spacing:.06em;color:var(--wc-teal);margin-bottom:2px}

/* table with a teal head row */
${S} .table-scroll{height:100%}
${S} .wc-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.5}
${S} .wc-table th{background:#1b4741;color:#ffffff;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .wc-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .wc-table td:first-child{width:28%;font-weight:700;color:var(--wc-teal)}
${S} .wc-table tbody tr:nth-child(odd){background:var(--wc-zebra)}

/* photo panel at the right edge */
${S} .wc-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#1b4741}
${S} .wc-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .wc-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(14,38,34,.86)}
${S} .wc-figure .credit a{color:#ffffff}
${S} .slide.wc-photo{padding-right:calc(36% + 52px)}
${S} .wc-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .wc-item{display:grid;grid-template-columns:64px 1fr;gap:0 14px;border-top:1px solid var(--line);padding:12px 0}
${S} .wc-item:last-child{border-bottom:1px solid var(--line)}
${S} .wc-item b{grid-row:span 2;font:700 26px/1.2 var(--display);color:var(--wc-teal)}
${S} .wc-item h3{overflow-wrap:anywhere}
${S} .wc-item p{font-size:18px;line-height:1.5;margin:2px 0 0}

/* cover: full-bleed photo under a flat scrim */
${S} .slide.wc-cover{padding:40px 70px 26px;background:#1b4741;--ink:#ffffff;--muted:#e2efe9;--line:rgba(255,255,255,.4);--wc-teal:#bdeadf;--wc-sage:#bdeadf}
${S} .wc-cover .wc-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .wc-cover .wc-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .wc-cover .wc-bleed::after{content:"";position:absolute;inset:0;background:rgba(14,40,36,.72)}
${S} .wc-cover .wc-bleed .credit{position:absolute;left:auto;right:0;top:6px;bottom:auto;width:auto;z-index:2;padding:7px 12px;font-size:12px;color:#ffffff;background:rgba(14,38,34,.9)}
${S} .wc-cover .wc-bleed .credit a{color:#ffffff}
${S} .wc-cover>:not(.wc-bleed){position:relative;z-index:1}
${S} .wc-cover .header .mark{background:#bdeadf;color:#1b4741}
${S} .wc-cover .content{padding-top:48px}
${S} .wc-cover h1{font:700 54px/1.3 var(--display);margin:18px 0 18px;color:#ffffff;max-width:860px}
${S} .wc-cover .wc-sub{font-size:21px;max-width:780px;color:#e2efe9}
${S} .wc-facts{display:grid;grid-template-columns:repeat(3,1fr);max-width:860px;margin-top:auto;margin-bottom:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .wc-facts div{padding:14px 16px;border-left:1px solid var(--line);font-size:18px;font-weight:700;color:#ffffff}
${S} .wc-facts div:first-child{border-left:0;padding-left:0}
${S} .wc-close .wc-take{font-size:22px}
${S} .wc-contact{display:inline-flex;align-items:center;gap:8px}
${S} .wc-contact .ph-icon{width:16px;height:16px}

/* motion: a short, quiet rise */
${S} .slide.active [data-animate]{animation-name:wcRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:wcWord;animation-duration:.55s}
@keyframes wcRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes wcWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.wc-photo,${S} .slide.wc-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .wc-sub{font-size:17px}
  ${S} .wc-cover h1{font-size:36px}
  ${S} .wc-cover .wc-bleed{position:relative;inset:auto;height:220px;margin:-28px -22px 18px}
  ${S} .wc-cover .wc-bleed::after{background:rgba(14,40,36,.25)}
  html${S}${S} .wc-cover .wc-bleed .credit{top:auto;bottom:0}
  ${S} .wc-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .wc-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .wc-table{height:auto}
  ${S} .wc-table{min-width:560px}
  ${S} .wc-row,${S} .wc-row.wc-faq{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .wc-cols,${S} .wc-stats{grid-template-columns:1fr;gap:0}
  ${S} .wc-col,${S} .wc-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .wc-no{margin-bottom:8px;font-size:28px}
  ${S} .wc-stat{margin-bottom:24px}
  ${S} .wc-stat .big-number{font-size:50px}
  ${S} .wc-facts{grid-template-columns:1fr}
  ${S} .wc-facts div{border-left:0;padding-left:0;border-top:1px solid var(--line)}
  ${S} .wc-take{margin:22px 0 14px}
  ${S} .wc-close .wc-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;letter-spacing:.04em;white-space:normal;color:var(--wc-teal)!important}
  html${S}${S} .wc-cover .content>.kicker{display:flex;width:auto;max-width:none;white-space:normal;justify-content:flex-start;text-align:left;font-size:13px}
  html${S}${S} .wc-figure .credit,html${S}${S} .wc-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer{flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active wc-cover">
  <figure class="wc-bleed"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Morning_park_walk_by_Henry_S%C3%B6derlund.jpg/1280px-Morning_park_walk_by_Henry_S%C3%B6derlund.jpg" alt="แสงเช้าส่องผ่านแนวต้นไม้ในสวน" width="1280" height="853" fetchpriority="high" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Morning_park_walk_by_Henry_S%C3%B6derlund.jpg" target="_blank" rel="noopener">ภาพ: Henry Söderlund / Wikimedia (CC BY 2.0)</a></figcaption></figure>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">สส</div><div class="brand-text"><strong>${org}</strong><span>คลินิกสุขภาวะสำหรับทุกช่วงชีวิต</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>โครงการดูแลต่อเนื่อง</div>
    <h1 data-words>ดูแลต่อเนื่อง<br>ให้ชีวิตกลับสู่จังหวะของตัวเอง</h1>
    <p class="wc-sub" data-animate>เส้นทางการดูแลที่เข้าใจง่าย ตั้งแต่คำถามแรกจนถึงการติดตามผล โดยไม่ทิ้งคุณไว้คนเดียว</p>
    <div class="wc-facts" data-animate><div>ฟังก่อนวินิจฉัย</div><div>ดูแลเป็นทีม</div><div>ติดตามผลสม่ำเสมอ</div></div>
  </div>
  ${foot("เอกสารตัวอย่าง · ไม่ใช่คำแนะนำทางการแพทย์", 1)}
</section>

<section class="slide wc-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Doctor_working_in_her_office_while_using_a_computer_and_taking_notes_during_a_consultation_with_a_patient.jpg/1280px-Doctor_working_in_her_office_while_using_a_computer_and_taking_notes_during_a_consultation_with_a_patient.jpg", "บุคลากรสุขภาพกำลังรับฟังและบันทึกข้อมูลระหว่างการปรึกษา", "https://commons.wikimedia.org/wiki/File:Doctor_working_in_her_office_while_using_a_computer_and_taking_notes_during_a_consultation_with_a_patient.jpg", "ภาพ: Shixart1985 / Wikimedia Commons (CC BY 2.0)", "40% center")}
  ${head("Care pathway", "เส้นทางการดูแล")}
  <div class="content">
    <h2 data-animate>ทุกก้าวมีคนช่วยถือแผนที่</h2>
    <p class="wc-sub" data-animate>สี่ขั้นตอนที่ทำให้คุณรู้ว่าอะไรจะเกิดขึ้นก่อนตัดสินใจ</p>
    <div class="wc-body"><div class="wc-list">
      <div class="wc-item" data-animate><b>01</b><h3>รับฟัง</h3><p>เริ่มจากคำถาม ความกังวล และเป้าหมายของคุณ โดยไม่รีบสรุป</p></div>
      <div class="wc-item" data-animate><b>02</b><h3>ประเมิน</h3><p>สอบถามประวัติและข้อมูลที่จำเป็นเพื่อเห็นภาพรวม</p></div>
      <div class="wc-item" data-animate><b>03</b><h3>จัดแผน</h3><p>อธิบายทางเลือกและเหตุผล แล้วตกลงขั้นตอนร่วมกัน</p></div>
      <div class="wc-item" data-animate><b>04</b><h3>ติดตาม</h3><p>นัดดูผลและปรับแผนเมื่อบริบทของคุณเปลี่ยน</p></div>
    </div></div>
    <div class="wc-take" data-animate>มีคนรับฟังก่อนมีแผน</div>
  </div>
  ${foot("ขั้นตอนบริการตัวอย่าง", 2)}
</section>

<section class="slide">
  ${head("Our services", "บริการของเรา")}
  <div class="content">
    <h2 data-animate>ไม่ใช่บริการแยกส่วน แต่คือทีมที่คุยกันเพื่อคุณ</h2>
    <p class="wc-sub" data-animate>ทุกบริการใช้ข้อมูลชุดเดียวกัน คุณจึงไม่ต้องเล่าเรื่องเดิมซ้ำ</p>
    <div class="wc-body">${cols([
      ["ปรึกษาแบบองค์รวม", "เริ่มจากเรื่องที่กังวลที่สุด แล้วเชื่อมข้อมูลด้านร่างกาย การนอน อาหาร และชีวิตประจำวัน"],
      ["ดูแลต่อเนื่อง", "ผู้ประสานงานช่วยเรียงนัดหมายและสรุปสิ่งที่ต้องทำต่อ ไม่ให้ข้อมูลตกหล่น"],
      ["ข้อมูลเป็นส่วนตัว", "จัดเก็บและส่งต่อข้อมูลตามความยินยอมของผู้รับบริการเท่านั้น"],
    ])}</div>
    <div class="wc-take" data-animate>คำแนะนำทุกข้อต้องทำได้จริงในบ้านของคุณ</div>
  </div>
  ${foot("ตัวอย่างบริการ", 3)}
</section>

<section class="slide night">
  ${head("Pilot outcomes", "ผลลัพธ์")}
  <div class="content">
    <h2 data-animate>การดูแลที่ต่อเนื่องวัดผลได้</h2>
    <p class="wc-sub" data-animate>ข้อมูลตัวอย่างจากโครงการนำร่อง ใช้สาธิตรูปแบบการนำเสนอตัวเลขเท่านั้น</p>
    <div class="wc-body"><div class="wc-stats" style="--n:3">
      <div class="wc-stat" data-animate><div class="big-number" data-count="12480">12,480</div><span class="wc-unit">ครั้ง</span><h3>การดูแลในโครงการ</h3><p>นับทุกนัดหมายและการติดตามผล</p></div>
      <div class="wc-stat" data-animate><div class="big-number" data-count="89">89</div><span class="wc-unit">%</span><h3>พอใจการสื่อสาร</h3><p>ให้คะแนนดีต่อคำอธิบายของทีม</p></div>
      <div class="wc-stat" data-animate><div class="big-number">3.2</div><span class="wc-unit">วัน</span><h3>ติดตามผลเร็ว</h3><p>ระยะเฉลี่ยก่อนการติดตามครั้งแรก</p></div>
    </div></div>
    <div class="wc-take" data-animate>ตัวเลขและผลลัพธ์ทั้งหมดในสไลด์นี้เป็นข้อมูลจำลอง</div>
  </div>
  ${foot("ผลลัพธ์ · ข้อมูลจำลอง", 4)}
</section>

<section class="slide">
  ${head("Care team", "ทีมดูแล")}
  <div class="content">
    <h2 data-animate>ทีมผสานความเชี่ยวชาญด้วยการสื่อสารเดียวกัน</h2>
    <p class="wc-sub" data-animate>ทุกคนเห็นแผนเดียวกัน และมีผู้ประสานงานหนึ่งคนเป็นจุดติดต่อ</p>
    <div class="wc-body" data-animate><div class="table-scroll" style="width:100%"><table class="wc-table">
      <thead><tr><th>ผู้ดูแล</th><th>สาขา</th><th>สิ่งที่ดูแล</th></tr></thead>
      <tbody>
        <tr><td>นพ.ธนวัฒน์ (ตัวอย่าง)</td><td>เวชศาสตร์ครอบครัว</td><td>ดูแลภาพรวมและประสานแผน</td></tr>
        <tr><td>พญ.ชุลีพร (ตัวอย่าง)</td><td>อายุรกรรม</td><td>ตีความข้อมูลและตอบคำถามที่ซับซ้อน</td></tr>
        <tr><td>ภก.ปรีชา (ตัวอย่าง)</td><td>เภสัชกรรม</td><td>ตรวจสอบการใช้ยาและอธิบายวิธีใช้</td></tr>
        <tr><td>คุณณัฐริกา (ตัวอย่าง)</td><td>พยาบาลผู้ประสานงาน</td><td>เชื่อมนัดหมายและข้อมูลระหว่างทีม</td></tr>
      </tbody>
    </table></div></div>
    <div class="wc-take" data-animate>ชื่อ บทบาท และองค์กรในสไลด์นี้เป็นตัวอย่าง</div>
  </div>
  ${foot("ทีมดูแล · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide">
  ${head("Service packages", "แพ็กเกจบริการ")}
  <div class="content">
    <h2 data-animate>เลือกความช่วยเหลือที่พอดีกับคุณ</h2>
    <p class="wc-sub" data-animate>แพ็กเกจตัวอย่างเพื่อให้เห็นโครงสร้างราคา ทุกแพ็กเกจเริ่มจากการรับฟัง</p>
    <div class="wc-body"><div class="wc-rows">
      <div class="wc-row" data-animate><div class="wc-code">฿1,900<small>ต่อครั้ง</small></div><h3>ปรึกษาครั้งแรก</h3><p>รับฟัง ประเมินภาพรวม และแนะนำช่องทางดูแลต่อ</p></div>
      <div class="wc-row" data-animate><div class="wc-code">฿5,400<small>ต่อ 4 สัปดาห์</small></div><h3>ดูแลต่อเนื่อง</h3><p>นัดติดตามตามแผน ประสานทีม และสรุปความคืบหน้าให้คุณ</p></div>
      <div class="wc-row" data-animate><div class="wc-code">฿8,900<small>ต่อ 4 สัปดาห์</small></div><h3>แผนสำหรับสองคน</h3><p>ปรึกษาแยกบุคคล วางแผนร่วมกันเมื่อจำเป็น และนัดคู่ขนาน</p></div>
    </div></div>
    <div class="wc-take" data-animate>ราคาและสิทธิประโยชน์เป็นข้อมูลสมมติ ไม่ใช่ข้อเสนอทางการ</div>
  </div>
  ${foot("แพ็กเกจบริการ · ราคาตัวอย่าง", 6)}
</section>

<section class="slide night">
  ${head("Myth / fact", "คำถามที่พบบ่อย")}
  <div class="content">
    <h2 data-animate>แยกความเชื่อออกจากข้อมูล</h2>
    <p class="wc-sub" data-animate>คำถามตัวอย่างเพื่อการเรียนรู้ ไม่ใช้แทนคำแนะนำจากบุคลากรสุขภาพ</p>
    <div class="wc-body"><div class="wc-rows">
      <div class="wc-row wc-faq" data-animate><h3>“พักผ่อนมาก ๆ แล้วจะหายเองได้ทุกอาการ”</h3><p>หากอาการรบกวนชีวิตประจำวันหรือไม่ดีขึ้น ควรปรึกษาบุคลากรสุขภาพ</p></div>
      <div class="wc-row wc-faq" data-animate><h3>“ข้อมูลออนไลน์ทดแทนการปรึกษาได้”</h3><p>ใช้ข้อมูลเพื่อเตรียมคำถาม แล้วเล่าอาการตามจริงเมื่อพบทีม</p></div>
      <div class="wc-row wc-faq" data-animate><h3>“ใช้ยาตามที่เพื่อนแนะนำได้”</h3><p>แจ้งประวัติแพ้ยาและยาที่ใช้อยู่ แล้วสอบถามผู้เชี่ยวชาญก่อนใช้</p></div>
      <div class="wc-row wc-faq" data-animate><h3>“ติดตามผลแล้วไม่ต้องถามอะไรอีก”</h3><p>บอกทีมว่าอะไรดีขึ้นและอะไรยังกังวล เพื่อปรับแผนร่วมกัน</p></div>
    </div></div>
    <div class="wc-take" data-animate>ข้อมูลที่ดีเริ่มจากคำถามที่ชัด</div>
  </div>
  ${foot("คำถามที่พบบ่อย · ไม่ใช่คำแนะนำทางการแพทย์", 7)}
</section>

<section class="slide wc-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Nurse_helps_patient_with_admission._jpg_%28SEC%3DUNCLASSIFIED%29_%2810711229516%29.jpg/1280px-Nurse_helps_patient_with_admission._jpg_%28SEC%3DUNCLASSIFIED%29_%2810711229516%29.jpg", "พยาบาลกำลังช่วยเหลือผู้รับบริการในระหว่างการรับเข้า", "https://commons.wikimedia.org/wiki/File:Nurse_helps_patient_with_admission._jpg_%28SEC%3DUNCLASSIFIED%29_%2810711229516%29.jpg", "ภาพ: Department of Foreign Affairs and Trade / Wikimedia Commons (CC BY 2.0)", "center 30%")}
  ${head("Client experience", "ประสบการณ์ผู้รับบริการ")}
  <div class="content">
    <h2 data-animate>วัดผลด้วยสิ่งที่ผู้รับบริการรู้สึกได้</h2>
    <p class="wc-sub" data-animate>ผลสำรวจตัวอย่างจากผู้รับบริการ 248 คน</p>
    <div class="wc-body"><div class="wc-list">
      <div class="wc-item" data-animate><b>94%</b><h3>พอใจการรับฟัง</h3><p>รู้สึกว่าทีมฟังคำถามโดยไม่รีบและอธิบายจนเข้าใจ</p></div>
      <div class="wc-item" data-animate><b>89%</b><h3>ติดตามผลตามแผน</h3><p>ได้รับการติดต่อตามนัดที่ตกลงไว้</p></div>
      <div class="wc-item" data-animate><b>91%</b><h3>จะแนะนำต่อ</h3><p>จะแนะนำบริการแก่คนที่ไว้ใจ</p></div>
    </div></div>
    <div class="wc-take" data-animate>“คำถามทุกข้อมีความหมาย” · คำรับรองตัวอย่าง</div>
  </div>
  ${foot("ประสบการณ์ผู้รับบริการ · ข้อมูลตัวอย่าง", 8)}
</section>

<section class="slide">
  ${head("4-week plan", "แผนดูแล 4 สัปดาห์")}
  <div class="content">
    <h2 data-animate>รู้ว่าสัปดาห์ถัดไปจะเกิดอะไรขึ้น</h2>
    <p class="wc-sub" data-animate>จังหวะที่คาดเดาได้ช่วยให้วางแผนชีวิตประจำวันได้ง่ายขึ้น</p>
    <div class="wc-body">${cols([
      ["รับฟังและตั้งเป้าหมาย", "ทำความรู้จักบริบทและสิ่งที่คุณอยากเปลี่ยน", "W1"],
      ["เริ่มแผนที่ตกลง", "เลือกขั้นตอนที่ทำได้จริงและกำหนดผู้รับผิดชอบ", "W2"],
      ["ตรวจความคืบหน้า", "ดูว่าอะไรช่วยได้ และอะไรควรปรับ", "W3"],
      ["สรุปและก้าวต่อไป", "ทบทวนผลและวางแผนดูแลระยะถัดไป", "W4"],
    ])}</div>
    <div class="wc-take" data-animate>ลำดับเวลานี้เป็นตัวอย่าง ไม่ใช่กำหนดการรักษาเฉพาะบุคคล</div>
  </div>
  ${foot("แผนดูแล 4 สัปดาห์ · ตัวอย่างโครงการ", 9)}
</section>

<section class="slide night wc-photo wc-close">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/A_patient_waiting_room_at_an_urgent_care_clinic_and_doctor%E2%80%99s_office_in_North_Carolina%2C_United_States_02.jpg/1920px-A_patient_waiting_room_at_an_urgent_care_clinic_and_doctor%E2%80%99s_office_in_North_Carolina%2C_United_States_02.jpg", "ห้องรอรับบริการของคลินิกที่จัดที่นั่งเป็นสัดส่วน", "https://commons.wikimedia.org/wiki/File:A_patient_waiting_room_at_an_urgent_care_clinic_and_doctor%E2%80%99s_office_in_North_Carolina%2C_United_States_02.jpg", "ภาพ: Harrison Keely / Wikimedia Commons (CC BY 4.0)")}
  ${head("Appointment", "นัดหมาย")}
  <div class="content">
    <h2 data-animate>พร้อมเริ่มต้นการดูแลที่ฟังคุณ</h2>
    <p class="wc-sub" data-animate>เลือกช่องทางที่สะดวก ทีมจะติดต่อกลับเพื่อยืนยันวันและเวลา</p>
    <div class="wc-body"><div class="wc-list">
      <div class="wc-item" data-animate><b>โทร</b><h3>02 000 0000</h3><p>จันทร์–ศุกร์ 08:30–17:30 น.</p></div>
      <div class="wc-item" data-animate><b>เว็บ</b><h3>example.health/appointment</h3><p>จองได้ตลอด 24 ชั่วโมง</p></div>
      <div class="wc-item" data-animate><b>ที่ตั้ง</b><h3>${org} (ตัวอย่าง)</h3><p>กรุงเทพฯ</p></div>
    </div></div>
    <div class="wc-take" data-animate>เริ่มต้นด้วยคำถามของคุณ</div>
  </div>
  ${foot(`<span class="wc-contact"><span class="ph-icon" data-phosphor-icon="calendar-heart" data-phosphor-weight="regular" aria-hidden="true"></span>ข้อมูลติดต่อตัวอย่าง</span>`, 10)}
</section>`,
};
