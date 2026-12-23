// Impact Report: a nonprofit year-in-review on the frame system. Every slide keeps one frame
// (kicker row → headline + context line → one content band → takeaway → footer).
// Sunlit cream paper alternates with deep leaf-green slides; documentary photographs sit only
// full-bleed on the cover or as one full-height edge panel with a credit.
// The signature detail is a hand-drawn underline under one word of each headline.
// Organisation, partners and figures are fictional samples.
const S = '[data-style="impact"]';
const org = "มูลนิธิรากร่วมใจ (ตัวอย่าง)";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">รร</div><div class="brand-text"><strong>${org}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const u = w => `<span class="ip-u">${w}</span>`;
const cols = (items, n = items.length) => `<div class="ip-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="ip-col" data-animate><div class="ip-no">${x[2] || String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const photo = (src, alt, page, credit, pos = "center") => `<figure class="ip-figure"><img src="${src}" alt="${alt}" loading="lazy" style="object-position:${pos}"><figcaption class="credit"><a href="${page}" target="_blank" rel="noopener">${credit}</a></figcaption></figure>`;

export default {
  id: "impact",
  name: "Impact Report",
  category: "nonprofit",
  register: "community",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Sarabun:wght@400;500;600;700&display=swap",
  icons: [["hand-heart", "regular"]],
  routing: {
    useWhen: "A nonprofit, CSR team or community coalition reports a year of impact through people, places and measurable progress",
    fonts: "Newsreader EN · Sarabun TH",
    grammar: "one fixed frame per slide on sunlit cream paper alternating with deep leaf-green slides, terracotta-dash kickers, one hand-drawn underline under a word of each headline, big-number rows, quarter timeline columns, progress rows with thin goal bars, zebra partner table, full-bleed documentary cover and full-height photos at the right edge with credits, takeaway with a terracotta left rule",
    avoid: "cards, overlapping photo frames, tilted photos, shadows, gradients, official SDG icons, poverty clichés, corporate self-praise, uncredited photos, changing the frame between slides",
  },
  credits: "ภาพ: Oceanflynn / Wikimedia Commons (CC BY-SA 4.0); ภาพ: The Big Lunch / Wikimedia Commons (CC BY-SA 2.0); ภาพ: Scottish Government / Wikimedia Commons (CC BY 2.0); ภาพ: JoshuaThoreson / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{--a1:#b64b2d;--a2:#416844;--a3:#e8a949;--grad:linear-gradient(90deg,#b64b2d,#b64b2d);--bg0:#fbf2e2;--bg1:#fffaf0;--ink:#302a22;--muted:#56493b;--line:#e2cfb4;--glass:#fff9ed;--soft:#efdfca;--on-a1:#fffaf0;--slide-bg:#fbf4e6;--th-ink:#fffaf0;--media-r:0px;--person-r:50%;
  --ip-terra:#963a22;--ip-leaf:#3c6340;--ip-sun:#d98f2b;--ip-zebra:#f3e6d0;
  --sans:"Sarabun","Leelawadee UI",Tahoma,sans-serif;--display:"Newsreader","Sarabun","Noto Serif Thai",serif}
${S} .bg{background:#fbf4e6}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--ip-terra);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#fffaf0;--muted:#e3dccb;--line:#5b7a5c;--ip-terra:#f0a07f;--ip-leaf:#bfe0b8;--ip-sun:#f1c06b;--ip-zebra:transparent;--slide-bg:#2b4630}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ip-leaf);font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--ip-terra);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:32px;min-width:0;height:32px;border-radius:50%;background:var(--ip-terra);color:var(--slide-bg);font-size:12px;font-weight:700;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:700;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font:600 42px/1.3 var(--display);margin:0;color:var(--ink);max-width:1080px}
${S} h3{font-size:21px;line-height:1.4;margin:0;font-weight:700;color:var(--ink)}
${S} .ip-sub{font-size:20px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .ip-body{display:flex;flex:1 1 auto;margin:26px 0 22px;min-height:0}
${S} .ip-body>*{flex:1}
${S} .ip-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--ip-terra);font-size:18px;font-weight:700;line-height:1.55;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:700;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}

/* signature: one hand-drawn underline under a headline word, below the glyphs, never behind them */
${S} .ip-u{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12' preserveAspectRatio='none'%3E%3Cpath d='M3 8c40-5 90-7 140-4 20 1 36 2 54 0' fill='none' stroke='%23d98f2b' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E") left bottom/100% .16em no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone}
${S} .night .ip-u,${S} .ip-cover .ip-u{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12' preserveAspectRatio='none'%3E%3Cpath d='M3 8c40-5 90-7 140-4 20 1 36 2 54 0' fill='none' stroke='%23f1c06b' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E")}

/* numbered columns on hairlines */
${S} .ip-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .ip-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .ip-col:first-child{padding-left:0;border-left:0}
${S} .ip-col:last-child{padding-right:0}
${S} .ip-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .ip-no{display:flex;align-items:center;gap:16px;margin-bottom:20px;font:600 32px/1.2 var(--display);color:var(--ip-terra)}
${S} .ip-no::after{content:"";flex:1;height:2px;background:var(--line)}
${S} .ip-col:last-child .ip-no::after{background:var(--ip-sun)}

/* big numbers */
${S} .ip-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:48px;width:100%;align-self:center}
${S} .ip-stat{border-top:4px solid var(--ip-leaf);padding-top:18px}
${S} .ip-stat:last-child{border-color:var(--ip-terra)}
${S} .ip-stat .big-number{display:inline;font:600 70px/1.15 var(--display);color:var(--ip-leaf)}
${S} .ip-stat .ip-unit{font-size:26px;font-weight:700;color:var(--ip-leaf);margin-left:8px}
${S} .ip-stat h3{margin-top:10px}
${S} .ip-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}
${S} .ip-label{display:block;font-size:13px;font-weight:700;letter-spacing:.1em;color:var(--muted);margin-bottom:4px}

/* progress rows: value · title · goal with a thin bar */
${S} .ip-rows{display:flex;flex-direction:column;width:100%}
${S} .ip-row{flex:1;display:grid;grid-template-columns:var(--cols,16% 30% 1fr);align-items:center;gap:0 24px;padding:12px 0;border-top:1px solid var(--line)}
${S} .ip-row:last-child{border-bottom:1px solid var(--line)}
${S} .ip-row p{margin:0;font-size:18px;line-height:1.55}
${S} .ip-code{font:600 40px/1.1 var(--display);color:var(--ip-sun)}
${S} .slide:not(.night) .ip-code{color:var(--ip-terra)}
${S} .ip-bar{position:relative;display:block;height:8px;margin-top:10px;background:var(--line)}
${S} .ip-bar i{display:block;height:100%;width:var(--w);background:var(--ip-sun)}
${S} .ip-bar b{position:absolute;top:-6px;left:var(--goal);width:2px;height:20px;background:var(--ink)}

/* partner table */
${S} .table-scroll{height:100%}
${S} .ip-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.5}
${S} .ip-table th{background:#2b4630;color:#fffaf0;font-size:15.5px;font-weight:700;text-align:left;padding:11px 16px}
${S} .ip-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .ip-table td:first-child{width:30%;font-weight:700;color:var(--ip-terra)}
${S} .ip-table tbody tr:nth-child(odd){background:var(--ip-zebra)}

/* photo panel at the right edge */
${S} .ip-figure{position:absolute;top:0;right:0;bottom:0;width:36%;margin:0;z-index:0;background:#2b4630}
${S} .ip-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ip-figure .credit{position:absolute;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#fffaf0;background:rgba(36,30,22,.86)}
${S} .ip-figure .credit a{color:#fffaf0}
${S} .slide.ip-photo{padding-right:calc(36% + 52px)}
${S} .ip-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .ip-item{border-top:1px solid var(--line);padding:12px 0}
${S} .ip-item:last-child{border-bottom:1px solid var(--line)}
${S} .ip-item h3{color:var(--ip-terra)}
${S} .ip-item p{font-size:18px;line-height:1.55;margin:4px 0 0}
${S} .ip-quote{display:flex;flex-direction:column;justify-content:center;gap:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0}
${S} .ip-quote blockquote{margin:0;font:500 30px/1.55 var(--display);color:var(--ink)}
${S} .ip-quote cite{font-style:normal;font-size:17px;font-weight:700;color:var(--ip-leaf)}

/* cover: full-bleed documentary photo under a flat scrim */
${S} .slide.ip-cover{padding:40px 70px 26px;background:#2b4630;--ink:#fffaf0;--muted:#efe6d4;--line:rgba(255,250,240,.42);--ip-leaf:#d7ecd0;--ip-terra:#f0a07f;--ip-sun:#f1c06b}
${S} .ip-cover .header .mark{color:#2b4630}
${S} .ip-cover .ip-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .ip-cover .ip-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ip-cover .ip-bleed::after{content:"";position:absolute;inset:0;background:rgba(32,40,26,.7)}
${S} .ip-cover .ip-bleed .credit{position:absolute;left:auto;right:0;top:6px;bottom:auto;width:auto;z-index:2;padding:7px 12px;font-size:12px;color:#fffaf0;background:rgba(36,30,22,.9)}
${S} .ip-cover .ip-bleed .credit a{color:#fffaf0}
${S} .ip-cover>:not(.ip-bleed){position:relative;z-index:1}
${S} .ip-cover .content{padding-top:48px}
${S} .ip-cover h1{font:600 58px/1.3 var(--display);margin:18px 0 18px;color:#fffaf0;max-width:900px}
${S} .ip-cover .ip-sub{font-size:21px;max-width:780px;color:#efe6d4}
${S} .ip-facts{display:grid;grid-template-columns:repeat(3,1fr);max-width:880px;margin-top:auto;margin-bottom:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .ip-facts div{padding:12px 16px;border-left:1px solid var(--line);font-size:16px;color:#efe6d4}
${S} .ip-facts div:first-child{border-left:0;padding-left:0}
${S} .ip-facts b{display:block;font:600 30px/1.2 var(--display);color:#f1c06b}
${S} .ip-close .ip-take{font-size:22px}
${S} .ip-note{display:inline-flex;align-items:center;gap:8px}
${S} .ip-note .ph-icon{width:16px;height:16px}

/* motion: a short, quiet rise */
${S} .slide.active [data-animate]{animation-name:ipRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:ipWord;animation-duration:.55s}
@keyframes ipRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes ipWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.ip-photo,${S} .slide.ip-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .ip-sub{font-size:17px}
  ${S} .ip-cover h1{font-size:38px}
  ${S} .ip-cover .ip-bleed{position:relative;inset:auto;height:220px;margin:-28px -22px 18px}
  ${S} .ip-cover .ip-bleed::after{background:rgba(32,40,26,.2)}
  ${S} .ip-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .ip-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .ip-table{height:auto}
  ${S} .ip-table{min-width:560px}
  ${S} .ip-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .ip-cols,${S} .ip-stats{grid-template-columns:1fr;gap:0}
  ${S} .ip-col,${S} .ip-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .ip-no{margin-bottom:8px;font-size:26px}
  ${S} .ip-stat{margin-bottom:24px}
  ${S} .ip-stat .big-number{font-size:50px}
  ${S} .ip-quote blockquote{font-size:22px}
  ${S} .ip-facts{grid-template-columns:1fr}
  ${S} .ip-facts div{border-left:0;padding-left:0;border-top:1px solid var(--line)}
  ${S} .ip-take{margin:22px 0 14px}
  ${S} .ip-close .ip-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;letter-spacing:.06em;white-space:normal;color:var(--ip-leaf)!important}
  html${S}${S} .ip-cover .content>.kicker{display:flex;width:auto;max-width:none;white-space:normal;justify-content:flex-start;text-align:left;font-size:13px}
  html${S}${S} .ip-figure .credit,html${S}${S} .ip-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .ip-cover .ip-bleed .credit{top:auto;bottom:0}
  html${S}${S} .footer{flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active ip-cover">
  <figure class="ip-bleed"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Parkdale_Community_garden_volunteer_day.JPG/1920px-Parkdale_Community_garden_volunteer_day.JPG" alt="อาสาสมัครร่วมกันดูแลสวนชุมชนในวันทำกิจกรรม" style="object-position:center 48%" fetchpriority="high" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Parkdale_Community_garden_volunteer_day.JPG" target="_blank" rel="noopener">ภาพ: Oceanflynn / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">รร</div><div class="brand-text"><strong>${org}</strong><span>รายงานผลกระทบปี 2569</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Roots in community · 2569</div>
    <h1 data-animate>การเปลี่ยนแปลง<br>เริ่มจาก${u("คน")}ที่อยู่ตรงนั้น</h1>
    <p class="ip-sub" data-animate>หนึ่งปีจากน้ำมืออาสาสมัคร ภาคีพื้นที่ และคนในชุมชน</p>
    <div class="ip-facts" data-animate>
      <div><b>12,480</b>คนมีส่วนร่วม</div>
      <div><b>24</b>พื้นที่ทำงาน</div>
      <div><b>9</b>จังหวัด</div>
    </div>
  </div>
  ${foot("รายงานผลกระทบ · ข้อมูลตัวอย่าง", 1)}
</section>

<section class="slide ip-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/The_Big_Walk_AR_%28cropped%29.jpg/1920px-The_Big_Walk_AR_%28cropped%29.jpg", "ผู้คนในชุมชนเดินรวมตัวกันในกิจกรรมกลางแจ้ง", "https://commons.wikimedia.org/wiki/File:The_Big_Walk_AR_%28cropped%29.jpg", "ภาพ: The Big Lunch / Wikimedia Commons (CC BY-SA 2.0)")}
  ${head("Chapter 01", "ฟังเสียงจากพื้นที่")}
  <div class="content">
    <h2 data-animate>พื้นที่ที่${u("ฟัง")}และลงมือร่วมกัน</h2>
    <p class="ip-sub" data-animate>เราเริ่มจากคำถามของชุมชน ไม่ใช่คำตอบที่เตรียมมาจากที่ทำงาน</p>
    <div class="ip-body"><div class="ip-list">
      <div class="ip-item" data-animate><h3>ฟังก่อนวางแผน</h3><p>ประชุมชุมชน 24 แห่ง ก่อนเลือกโครงการนำร่อง</p></div>
      <div class="ip-item" data-animate><h3>ลงมือด้วยกัน</h3><p>อาสาสมัครและคนในพื้นที่เป็นเจ้าของงานตั้งแต่วันแรก</p></div>
      <div class="ip-item" data-animate><h3>คืนข้อมูลให้พื้นที่</h3><p>ผลทุกตัวเลขกลับไปให้ชุมชนตรวจทานก่อนเผยแพร่</p></div>
    </div></div>
    <div class="ip-take" data-animate>ชุมชนตั้งคำถาม มูลนิธิช่วยหาคำตอบ</div>
  </div>
  ${foot("บทที่ 01 · ฟังเสียงจากพื้นที่", 2)}
</section>

<section class="slide night">
  ${head("People reached", "ผลลัพธ์ด้านผู้เข้าร่วม")}
  <div class="content">
    <h2 data-animate>ทุก${u("คน")}คือจุดเริ่มต้น</h2>
    <p class="ip-sub" data-animate>นับจากทะเบียนผู้เข้าร่วมที่พื้นที่ทั้ง 24 แห่งยืนยันแล้ว</p>
    <div class="ip-body"><div class="ip-stats" style="--n:3">
      <div class="ip-stat" data-animate><div class="big-number" data-count="12480">12,480</div><span class="ip-unit">คน</span><h3>ผู้เข้าร่วม</h3><p>เข้าร่วมกิจกรรมและใช้บริการของภาคีพื้นที่</p></div>
      <div class="ip-stat" data-animate><div class="big-number" data-count="24">24</div><span class="ip-unit">พื้นที่</span><h3>ชุมชนที่ทำงานด้วย</h3><p>แต่ละแห่งมีผู้ประสานงานจากคนในพื้นที่</p></div>
      <div class="ip-stat" data-animate><div class="big-number" data-count="9">9</div><span class="ip-unit">จังหวัด</span><h3>ขอบเขตงาน</h3><p>ทั้งพื้นที่ป่า ลุ่มน้ำ และสวนชุมชนในเมือง</p></div>
    </div></div>
    <div class="ip-take" data-animate>ตัวเลขไม่ใช่ยอดรวมลอย ๆ ทุกชื่อผ่านการยืนยันจากพื้นที่</div>
  </div>
  ${foot("ผลลัพธ์ด้านผู้เข้าร่วม · ตัวเลขตัวอย่าง", 3)}
</section>

<section class="slide">
  ${head("Year in numbers", "ตัวชี้วัดปีนี้")}
  <div class="content">
    <h2 data-animate>วัดผลจากสิ่งที่${u("เปลี่ยน")}ในชีวิตประจำวัน</h2>
    <p class="ip-sub" data-animate>สี่ตัวชี้วัดที่ชุมชนเลือกเองว่าสำคัญ และเก็บข้อมูลร่วมกับเรา</p>
    <div class="ip-body"><div class="ip-stats" style="--n:4;gap:36px">
      <div class="ip-stat" data-animate><span class="ip-label">VOLUNTEERS</span><div class="big-number" data-count="640">640</div><p>อาสาสมัครที่ร่วมกิจกรรมอย่างน้อย 2 ครั้ง</p></div>
      <div class="ip-stat" data-animate><span class="ip-label">NATIVE TREES</span><div class="big-number" data-count="18500">18,500</div><p>ต้นไม้พื้นถิ่นที่ปลูกและติดตามการรอด</p></div>
      <div class="ip-stat" data-animate><span class="ip-label">WATER SAMPLES</span><div class="big-number" data-count="320">320</div><p>ตัวอย่างน้ำที่ชุมชนเก็บและตรวจร่วมกับโรงเรียน</p></div>
      <div class="ip-stat" data-animate><span class="ip-label">HOURS OF CARE</span><div class="big-number" data-count="9680">9,680</div><p>ชั่วโมงดูแลพื้นที่และกิจกรรมชุมชน</p></div>
    </div></div>
    <div class="ip-take" data-animate>ตัวเลขทั้งหมดเป็นข้อมูลตัวอย่างสำหรับ<span class="nobr">แม่แบบ</span></div>
  </div>
  ${foot("ตัวชี้วัดผลกระทบ · ข้อมูลตัวอย่าง", 4)}
</section>

<section class="slide">
  ${head("Land restoration", "พื้นที่ฟื้นตัว")}
  <div class="content">
    <h2 data-animate>เมื่อดินได้พัก ป่าก็เริ่ม${u("กลับมา")}</h2>
    <p class="ip-sub" data-animate>สามขั้นที่ใช้ในแปลงฟื้นฟูตัวอย่างทุกแปลง</p>
    <div class="ip-body">${cols([
      ["หยุดรบกวนดิน", "กันพื้นที่ไม่ให้ไถหรือเผาซ้ำ เพื่อให้หน้าดินได้ฟื้นตัว"],
      ["ปลูกไม้พื้นถิ่น", "เลือกพันธุ์ไม้ร่วมกับผู้รู้ในชุมชน และเพาะกล้าในพื้นที่"],
      ["ติดตามทุกฤดู", "ชุมชนนับต้นที่รอดและบันทึกภาพทุกแปลง"],
    ])}</div>
    <div class="ip-take" data-animate>24 แปลงติดตาม · รอบประเมิน 3 ปี</div>
  </div>
  ${foot("พื้นที่ฟื้นตัว · ข้อมูลตัวอย่าง", 5)}
</section>

<section class="slide ip-photo">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Leven_River_restoration_-_Climate_Adaptation_Plan_Launch_%2854020730953%29.jpg/1920px-Leven_River_restoration_-_Climate_Adaptation_Plan_Launch_%2854020730953%29.jpg", "ผู้ร่วมงานยืนรวมกันริมพื้นที่ฟื้นฟูลุ่มน้ำ", "https://commons.wikimedia.org/wiki/File:Leven_River_restoration_-_Climate_Adaptation_Plan_Launch_%2854020730953%29.jpg", "ภาพ: Scottish Government / Wikimedia Commons (CC BY 2.0)")}
  ${head("Story from the field", "เรื่องเล่าจากพื้นที่")}
  <div class="content">
    <h2 data-animate>เสียงของผู้ร่วม${u("งาน")}</h2>
    <p class="ip-sub" data-animate>โครงการฟื้นฟูลุ่มน้ำ ปีที่สองของการเก็บข้อมูลโดยชุมชน</p>
    <div class="ip-body"><div class="ip-quote" data-animate>
      <blockquote>“เมื่อคนในชุมชนเป็นคนเก็บข้อมูลเอง เราก็เริ่มไว้ใจตัวเลขนั้น และกล้าตัดสินใจจากมัน”</blockquote>
      <cite>เจ้าหน้าที่ภาคสนาม (ตัวอย่าง) · โครงการฟื้นฟูลุ่มน้ำ</cite>
    </div></div>
    <div class="ip-take" data-animate>ข้อมูลที่ชุมชนเก็บเองถูกใช้จริงในการตัดสินใจ</div>
  </div>
  ${foot("เรื่องเล่าจากพื้นที่ · บุคคลและข้อความเป็นตัวอย่าง", 6)}
</section>

<section class="slide">
  ${head("The year in motion", "เส้นทางการทำงาน")}
  <div class="content">
    <h2 data-animate>หนึ่งปีที่ค่อย ๆ ${u("หยั่งราก")}</h2>
    <p class="ip-sub" data-animate>365 วันของการฟัง ลงมือ และติดตามผลร่วมกับชุมชน</p>
    <div class="ip-body">${cols([
      ["ฟังและทำแผน", "ประชุมชุมชน 24 แห่ง และคัดเลือกโครงการนำร่อง", "ม.ค.–มี.ค."],
      ["ลงมือฟื้นฟู", "ปลูกไม้พื้นถิ่น เริ่มเก็บข้อมูลดิน น้ำ และการมีส่วนร่วม", "เม.ย.–มิ.ย."],
      ["เรียนรู้ข้ามพื้นที่", "ชุมชนแลกเปลี่ยนวิธีทำงานและแก้ปัญหาร่วมกัน", "ก.ค.–ก.ย."],
      ["ประเมินและคืนข้อมูล", "คืนผลให้ชุมชน และวางแผนปีถัดไปร่วมกัน", "ต.ค.–ธ.ค."],
    ])}</div>
    <div class="ip-take" data-animate>ทุกไตรมาสจบด้วยการคืนข้อมูลให้พื้นที่</div>
  </div>
  ${foot("เส้นทางการทำงานตลอดปี 2569", 7)}
</section>

<section class="slide">
  ${head("Goal progress", "เป้าหมายปีถัดไป")}
  <div class="content">
    <h2 data-animate>เป้าหมายที่ยัง${u("เดินต่อ")}</h2>
    <p class="ip-sub" data-animate>ความคืบหน้าปี 2569 เทียบกับเป้าหมาย เส้นตั้งคือเป้าที่ตั้งไว้</p>
    <div class="ip-body"><div class="ip-rows">
      <div class="ip-row" data-animate><div class="ip-code">72%</div><h3>การรอดของต้นไม้</h3><p>เป้าหมาย 80% ภายในปี 2570<span class="ip-bar"><i style="--w:72%"></i><b style="--goal:80%"></b></span></p></div>
      <div class="ip-row" data-animate><div class="ip-code">64%</div><h3>อาสาสมัครกลับมาร่วมซ้ำ</h3><p>เป้าหมาย 75% ในรอบถัดไป<span class="ip-bar"><i style="--w:64%"></i><b style="--goal:75%"></b></span></p></div>
      <div class="ip-row" data-animate><div class="ip-code">81%</div><h3>ข้อมูลที่ชุมชนตรวจทาน</h3><p>เป้าหมาย 90% ก่อนเผยแพร่รายงาน<span class="ip-bar"><i style="--w:81%"></i><b style="--goal:90%"></b></span></p></div>
    </div></div>
    <div class="ip-take" data-animate>ยังไม่ถึงเป้าทั้งสามข้อ และเราบอกตรง ๆ ในรายงานนี้</div>
  </div>
  ${foot("ความคืบหน้าเป้าหมาย · ตัวเลขตัวอย่าง", 8)}
</section>

<section class="slide">
  ${head("Partners", "ภาคีเครือข่าย")}
  <div class="content">
    <h2 data-animate>ขอบคุณภาคีที่${u("ร่วมทาง")}</h2>
    <p class="ip-sub" data-animate>การเปลี่ยนแปลงที่ยั่งยืนเกิดจากความไว้ใจและการลงมือร่วมกัน</p>
    <div class="ip-body" data-animate><div class="table-scroll" style="width:100%"><table class="ip-table">
      <thead><tr><th>ภาคี</th><th>บทบาท</th><th>พื้นที่</th></tr></thead>
      <tbody>
        <tr><td>ป่าภูเขา</td><td>ดูแลแปลงฟื้นฟูและเพาะกล้าไม้พื้นถิ่น</td><td>ภาคเหนือ</td></tr>
        <tr><td>ลุ่มน้ำเพื่อชีวิต</td><td>เก็บตัวอย่างน้ำร่วมกับโรงเรียน</td><td>ลุ่มน้ำภาคกลาง</td></tr>
        <tr><td>สวนชุมชนตะวันออก</td><td>เปิดพื้นที่เรียนรู้และสวนผักชุมชน</td><td>ภาคตะวันออก</td></tr>
        <tr><td>อาสารุ่นใหม่</td><td>ระดมอาสาสมัครและบันทึกชั่วโมงดูแล</td><td>ทุกพื้นที่</td></tr>
      </tbody>
    </table></div></div>
    <div class="ip-take" data-animate>ชื่อภาคีและบทบาทในสไลด์นี้เป็นตัวอย่าง</div>
  </div>
  ${foot("ขอบคุณภาคีเครือข่าย · ข้อมูลตัวอย่าง", 9)}
</section>

<section class="slide night ip-photo ip-close">
  ${photo("https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Delview_Leos_volunteering_at_the_Earthwise_Society_Garden.jpg/1920px-Delview_Leos_volunteering_at_the_Earthwise_Society_Garden.jpg", "อาสาสมัครรุ่นเยาว์ช่วยกันดูแลสวน", "https://commons.wikimedia.org/wiki/File:Delview_Leos_volunteering_at_the_Earthwise_Society_Garden.jpg", "ภาพ: JoshuaThoreson / Wikimedia Commons (CC BY-SA 4.0)")}
  ${head("Together, we grow", "ปีถัดไป")}
  <div class="content">
    <h2 data-animate>ปีหน้า เราอยากเดินไป${u("ด้วยกัน")}</h2>
    <p class="ip-sub" data-animate>สามทางที่คุณร่วมได้ตั้งแต่วันนี้</p>
    <div class="ip-body"><div class="ip-list">
      <div class="ip-item" data-animate><h3>ร่วมเป็นอาสาสมัคร</h3><p>ลงพื้นที่อย่างน้อย 2 ครั้งต่อปีกับภาคีใกล้บ้าน</p></div>
      <div class="ip-item" data-animate><h3>ร่วมสนับสนุนแปลงฟื้นฟู</h3><p>ทุกการสนับสนุนผูกกับแปลงที่ติดตามผลได้</p></div>
      <div class="ip-item" data-animate><h3>ร่วมตรวจทานข้อมูล</h3><p>อ่านรายงานฉบับร่างและให้ความเห็นก่อนเผยแพร่</p></div>
    </div></div>
    <div class="ip-take" data-animate>ขอบคุณทุกคนที่อยู่ตรงนั้น</div>
  </div>
  ${foot(`<span class="ip-note"><span class="ph-icon" data-phosphor-icon="hand-heart" data-phosphor-weight="regular" aria-hidden="true"></span>${org}</span>`, 10)}
</section>`,
};
