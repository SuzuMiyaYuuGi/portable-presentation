// Arena Sport: a season deck on one fixed frame. Every slide repeats the same kicker row →
// condensed headline + one context line → one content band → takeaway → footer, alternating
// stadium-black and court-white slides. Signature: slanted condensed jersey/scoreboard numerals.
// Team, players, scores and prices are fictional samples.
const S = '[data-style="arena"]';
const W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
const C = "https://commons.wikimedia.org/wiki/File:";
const ark = "Arkansas_State_vs._UT_Arlington_men%27s_basketball_2022_54_%28in-game_action%29.jpg";
const ntx = "North_Texas_vs._UT_Arlington_men%27s_basketball_2019_32_%28in-game_action%29.jpg";
const barera = "ภาพ: Michael Barera / Wikimedia Commons (CC BY-SA 4.0)";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">IW</div><div class="brand-text"><strong>IRONWAVE ARENA</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const player = (no, pos, name, stat) => `<div class="ar-row"><div class="ar-no">${no}</div><div><h3>${name}</h3><span class="ar-tag">${pos}</span></div><p>${stat}</p></div>`;

export default {
  id: "arena",
  name: "Arena Sport",
  category: "sport",
  register: "storytelling",
  transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800&family=Chakra+Petch:wght@400;500;600;700&display=swap",
  icons: [["basketball", "regular"]],
  credits: "ภาพ: Michael Barera / Wikimedia Commons (CC BY-SA 4.0); LabyrinthX / Flickr (CC BY-SA 2.0)",
  routing: {
    useWhen: "A sports team, tournament, esports roster, fitness brand, or season recap needs stadium energy and clear results",
    fonts: "Barlow Condensed EN · Chakra Petch TH",
    grammar: "stadium-black and court-white slides on one fixed frame, crimson-dash kickers, condensed uppercase headlines, slanted jersey and scoreboard numerals, big-number rows, zebra schedule table, squad tabs inside the band, month timeline columns, full-bleed and edge action photos, takeaway line with a crimson left rule",
    avoid: "cards, diagonal cuts, motion streaks, glow, gradients, generic medals, unverified performance claims, changing the frame between slides",
  },
  css: String.raw`
html${S}{--a1:#c8102e;--a2:#090b0e;--a3:#0b7a6c;--grad:linear-gradient(90deg,#c8102e,#c8102e);--bg0:#f4f3ef;--bg1:#ffffff;--ink:#0b0c0f;--muted:#43464d;--line:#d3d3cf;--glass:#ffffff;--soft:#e8e7e2;--on-a1:#fff;--slide-bg:#f4f3ef;--hdr-ink:#0b0c0f;--hdr-muted:#43464d;--hdr-accent:#c8102e;--th-ink:#fff;
  --ar-red:#c8102e;--ar-cyan:#0b6f63;--ar-zebra:#e8e7e2;
  --sans:"Chakra Petch","Leelawadee UI",Tahoma,sans-serif;--display:"Barlow Condensed","Chakra Petch","Arial Narrow",sans-serif}
${S} .bg{background:#f4f3ef}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--ar-red);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f8f7f3;--muted:#c6c8cc;--line:#33363d;--ar-red:#ff4561;--ar-cyan:#9dffec;--ar-zebra:transparent;--slide-bg:#08090b;--hdr-ink:#f8f7f3;--hdr-muted:#c6c8cc;--hdr-accent:#9dffec}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ar-red);font:700 15px/1.3 var(--display);letter-spacing:.2em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--ar-red);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:var(--ar-red);color:#fff;font:800 14px/1 var(--display);box-shadow:none}
${S} .brand-text strong{font:800 17px/1.1 var(--display);letter-spacing:.08em;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font:700 44px/1.24 var(--display);letter-spacing:.01em;margin:0;color:var(--ink);max-width:1080px;text-transform:uppercase}
${S} h3{font-size:20px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .ar-sub{font-size:19px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .ar-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .ar-body>*{flex:1}
${S} .ar-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--ar-red);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font:700 14px/1.4 var(--display);letter-spacing:.14em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--ar-red)}

/* signature: slanted condensed numerals */
${S} .ar-no,${S} .ar-stat .big-number,${S} .ar-big{font-family:var(--display);font-weight:800;font-style:italic;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
${S} .ar-tag{display:inline-block;margin-top:2px;font:700 14px/1.2 var(--display);letter-spacing:.16em;text-transform:uppercase;color:var(--ar-cyan)}

/* big numbers */
${S} .ar-stats{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:44px;width:100%;align-content:center}
${S} .ar-stat{border-top:4px solid var(--ar-red);padding-top:16px}
${S} .ar-stat .big-number{display:inline-block;vertical-align:baseline;margin-bottom:6px;font-size:96px;line-height:1;color:var(--ink)}
${S} .ar-stat .ar-unit{font:700 30px/1 var(--display);margin-left:6px;color:var(--ar-red)}
${S} .ar-stat h3{margin-top:12px}
${S} .ar-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}
${S} .ar-stats.score .big-number{font-size:200px}

/* ruled rows */
${S} .ar-rows{display:flex;flex-direction:column;width:100%}
${S} .ar-row{flex:1;display:grid;grid-template-columns:var(--cols,110px 34% 1fr);align-items:center;gap:0 22px;padding:10px 0;border-top:1px solid var(--line)}
${S} .ar-row:last-child{border-bottom:1px solid var(--line)}
${S} .ar-row p{margin:0;font-size:18px;line-height:1.5}
${S} .ar-row .ar-no{font-size:48px;line-height:1;color:var(--ar-red)}

/* squad tabs */
${S} .ar-tabs{display:flex;flex-direction:column;width:100%}
${S} .ar-tabs [role=tablist]{gap:0;margin:0 0 6px;border-bottom:1px solid var(--line)}
${S} .ar-tabs [role=tab]{border:0;border-bottom:4px solid transparent;border-radius:0;padding:6px 24px 8px 0;margin-right:22px;font:700 19px/1.3 var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);background:none}
${S} .ar-tabs [role=tab][aria-selected=true]{background:none;color:var(--ink);border-color:var(--ar-red)}
${S} .ar-tabs [role=tabpanel]:not([hidden]){flex:1;display:flex;animation:none}

/* columns */
${S} .ar-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .ar-col{padding:0 22px 6px 24px;border-left:1px solid var(--line)}
${S} .ar-col:first-child{padding-left:0;border-left:0}
${S} .ar-col:last-child{padding-right:0}
${S} .ar-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .ar-col .ar-no{margin-bottom:14px;font-size:58px;line-height:1;color:var(--ar-red)}
${S} .ar-col .ar-tag{display:block;margin-bottom:12px}
${S} .ar-col .ar-big{display:block;margin-bottom:10px;font-size:150px;line-height:1.1;color:var(--ink)}
${S} .ar-col:last-child .ar-big{color:var(--ar-red)}

/* table */
${S} .table-scroll{height:100%}
${S} .ar-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .ar-table th{background:#f8f7f3;color:#08090b;font:700 16px/1.3 var(--display);letter-spacing:.14em;text-transform:uppercase;text-align:left;padding:11px 16px}
${S} .ar-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .ar-table td:first-child,${S} .ar-table td:nth-child(4){font:800 italic 26px/1.1 var(--display);font-variant-numeric:tabular-nums}
${S} .ar-table td:last-child{font:700 16px/1.2 var(--display);letter-spacing:.16em;color:var(--ar-cyan)}
${S} .ar-table td.loss{color:var(--ar-red)}

/* photo edge panel */
${S} .ar-figure{position:absolute;top:0;right:0;bottom:0;width:38%;margin:0;z-index:0;background:#08090b}
${S} .ar-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ar-figure .credit,${S} .ar-bleed .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#fff;background:rgba(8,9,11,.88)}
${S} .credit a{color:#fff}
${S} .slide.ar-photo{padding-right:calc(38% + 52px)}

/* full-bleed cover */
${S} .ar-bleed{position:absolute;inset:0;margin:0;z-index:0;background:#08090b}
${S} .ar-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ar-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,11,.92) 0,rgba(8,9,11,.8) 10%,rgba(8,9,11,0) 20%,rgba(8,9,11,0) 80%,rgba(8,9,11,.92) 100%),linear-gradient(90deg,rgba(8,9,11,.95) 0,rgba(8,9,11,.86) 46%,rgba(8,9,11,.15) 80%)}
${S} .ar-bleed .credit{bottom:70px}
${S} .ar-cover{--muted:#dcdde0}
${S} .ar-cover .header{justify-content:flex-start}
${S} .night .header .mark{color:#08090b}
${S} .ar-cover .header .mark{width:56px;height:56px;font-size:24px}
${S} .ar-cover .content{max-width:640px;padding-top:36px}
${S} .ar-cover h1{font:800 italic 120px/1 var(--display);letter-spacing:-.01em;margin:16px 0 14px;color:var(--ink);text-transform:uppercase}
${S} .ar-cover .ar-sub{font-size:20px}
${S} .ar-meta{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0 40px;margin-top:auto;padding-top:14px;border-top:1px solid var(--line)}
${S} .ar-meta b{display:block;font:800 italic 44px/1.05 var(--display);color:var(--ink)}
${S} .ar-meta span{font:700 14px/1.3 var(--display);letter-spacing:.16em;color:var(--ar-red);text-transform:uppercase}
${S} .ar-contact{display:inline-flex;align-items:center;gap:8px}
${S} .ar-contact .ph-icon{width:16px;height:16px}

/* motion */
${S} .slide.active [data-animate]{animation-name:arRise;animation-duration:.45s}
${S} .slide.active [data-words] .w{animation-name:arWord;animation-duration:.45s}
@keyframes arRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes arWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} :is(.ar-no,.ar-meta b,td){white-space:nowrap}
  ${S} .slide,${S} .slide.ar-photo{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:32px}
  ${S} .ar-sub{font-size:17px}
  ${S} .ar-cover h1{font-size:64px}
  ${S} .ar-cover .content{max-width:none}
  ${S} .ar-meta{grid-template-columns:1fr 1fr;gap:10px 20px}
  html${S}${S} .content>.kicker{display:block;max-width:none;text-align:left;font-size:13px;letter-spacing:.12em}
  ${S} .content>.kicker::before{display:inline-block;vertical-align:middle;margin-right:12px}
  ${S} .ar-figure{position:relative;width:auto;height:260px;margin:0 -22px 18px;order:-1}
  ${S} .ar-bleed{position:relative;inset:auto;height:240px;margin:0 -22px 18px;order:-1}
  ${S} .ar-bleed::after{display:none}
  ${S} .ar-bleed .credit{bottom:0}
  ${S} .ar-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .ar-table{height:auto}
  ${S} .ar-row{flex:none;grid-template-columns:64px 1fr;gap:4px 14px}
  ${S} .ar-row>p{grid-column:2}
  ${S} .ar-row.ar-pkg{grid-template-columns:1fr}
  ${S} .ar-row.ar-pkg>p{grid-column:1}
  ${S} .ar-row .ar-no{font-size:36px}
  ${S} .ar-cols,${S} .ar-stats{grid-template-columns:1fr;gap:0}
  ${S} .ar-stats.score{grid-template-columns:1fr 1fr;gap:20px}
  ${S} .ar-stats.score .big-number{font-size:96px}
  ${S} .ar-col,${S} .ar-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .ar-col .ar-no{font-size:40px;margin-bottom:6px}
  ${S} .ar-col .ar-big{font-size:84px}
  ${S} .ar-stat{margin-bottom:24px}
  ${S} .ar-stat .big-number{font-size:64px}
  ${S} .ar-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:13px;letter-spacing:.1em;white-space:normal;color:var(--ar-red)!important}
  html${S}${S} .ar-figure .credit,html${S}${S} .ar-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night ar-cover">
  <figure class="ar-bleed"><img src="https://live.staticflickr.com/2005/1954775457_dde53e6ae8_b.jpg" alt="ห่วงบาสเกตบอลกลางแจ้งมองผ่านรั้วสนาม" loading="eager" decoding="async" style="object-position:70% center"><figcaption class="credit"><a href="https://www.flickr.com/photos/47833621@N00/1954775457" target="_blank" rel="noopener">ภาพ: LabyrinthX / Flickr (CC BY-SA 2.0)</a></figcaption></figure>
  <div class="header">
    <div class="brand"><div class="mark brand-initials">IW</div><div class="brand-text"><strong>IRONWAVE ARENA</strong><span>Basketball · Season 2026</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Basketball Season 2026 · Bangkok</div>
    <h1 data-words>Play louder.</h1>
    <p class="ar-sub" data-animate>ฤดูกาลใหม่ของ Ironwave เริ่มจากความเร็วที่สูงขึ้น การป้องกันที่แน่นขึ้น และสนามที่พร้อมดังกว่าเดิม</p>
    <div class="ar-meta" data-animate><div><span>Record</span><b>18–6</b></div><div><span>Home court</span><b>11–2</b></div><div><span>Next</span><b>21 DEC</b></div></div>
  </div>
  ${foot("IRONWAVE ARENA · SEASON 2026", 1)}
</section>

<section class="slide">
  ${head("Final · Pre-season showcase", "ผลการแข่งขัน")}
  <div class="content">
    <h2 data-animate>ชนะ Northstar ในเกมเปิดสนาม</h2>
    <p class="ar-sub" data-animate>เกมอุ่นเครื่องนัดสุดท้ายก่อนเปิดฤดูกาล ต่อหน้าแฟน 4,200 คน</p>
    <div class="ar-body"><div class="ar-stats score" style="--n:2">
      <div class="ar-stat" data-animate><div class="big-number" data-count="86">86</div><h3>IRONWAVE</h3><p>ยิง 3 คะแนนเข้า 14 ลูก</p></div>
      <div class="ar-stat" data-animate><div class="big-number" data-count="79">79</div><h3>NORTHSTAR</h3><p>เสีย turnover 17 ครั้ง</p></div>
    </div></div>
    <div class="ar-take" data-animate>ผลการแข่งขันเป็นข้อมูลตัวอย่างสำหรับเทมเพลต</div>
  </div>
  ${foot("FINAL · 12 DEC · HOME", 2)}
</section>

<section class="slide">
  ${head("By the numbers", "สถิติฤดูกาล")}
  <div class="content">
    <h2 data-animate>ฤดูกาลนี้ เร็วขึ้นในทุกด้าน</h2>
    <p class="ar-sub" data-animate>วัดจาก 24 เกมในฤดูกาลปกติ อยู่อันดับ 2 ของลีก</p>
    <div class="ar-body"><div class="ar-stats">
      <div class="ar-stat" data-animate><div class="big-number" data-count="18">18</div><span class="ar-unit">W</span><h3>ชนะจาก 24 นัด</h3><p>อันดับ 2 ของลีก</p></div>
      <div class="ar-stat" data-animate><div class="big-number" data-count="106.8" data-dec="1">106.8</div><h3>คะแนนเฉลี่ย</h3><p>ต่อเกม</p></div>
      <div class="ar-stat" data-animate><div class="big-number" data-count="44.2" data-dec="1">44.2</div><h3>Rebounds</h3><p>ต่อเกม</p></div>
      <div class="ar-stat" data-animate><div class="big-number" data-count="11.3" data-dec="1">11.3</div><h3>Steals</h3><p>ต่อเกม</p></div>
    </div></div>
    <div class="ar-take" data-animate>ตัวเลขเป็นข้อมูลสมมติสำหรับเทมเพลต</div>
  </div>
  ${foot("SEASON 2026 · REGULAR SEASON", 3)}
</section>

<section class="slide ar-photo">
  <figure class="ar-figure"><img src="${W}8/89/${ark}/1280px-${ark}" alt="ผู้เล่นบาสเกตบอลกำลังขับบอลในเกมแข่งขัน" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}${ark}" target="_blank" rel="noopener">${barera}</a></figcaption></figure>
  ${head("Win rate", "การป้องกัน")}
  <div class="content">
    <h2 data-animate>ชนะ 78.4% เมื่อคุมเกมรับได้</h2>
    <p class="ar-sub" data-animate>เมื่อคู่แข่งยิงนอกเขตได้ต่ำกว่า 32% ทีมชนะ 78.4% ของเกมในบ้าน</p>
    <div class="ar-body"><div class="ar-rows" style="--cols:150px 1fr">
      <div class="ar-row" data-animate><div class="ar-no">11–2</div><div><h3>Home</h3><p>แพ้ในบ้านเพียงสองนัด</p></div></div>
      <div class="ar-row" data-animate><div class="ar-no">7–4</div><div><h3>Away</h3><p>ชนะเกมเยือนมากกว่าครึ่ง</p></div></div>
      <div class="ar-row" data-animate><div class="ar-no">41.8</div><div><h3>FG% allowed</h3><p>ต่ำสุดเป็นอันดับ 3 ของลีก</p></div></div>
      <div class="ar-row" data-animate><div class="ar-no">98.4</div><div><h3>Pace</h3><p>จำนวน possession ต่อ 48 นาที</p></div></div>
    </div></div>
  </div>
  ${foot("SEASON 2026 · DEFENCE", 4)}
</section>

<section class="slide night">
  ${head("Schedule / results", "ตารางแข่งขัน")}
  <div class="content">
    <h2 data-animate>สี่นัดที่เปลี่ยนจังหวะฤดูกาล</h2>
    <p class="ar-sub" data-animate>เกมเหย้าเริ่ม 19:30 ประตูเปิด 18:00 ที่ Ironwave Home Court</p>
    <div class="ar-body" data-animate><div class="table-scroll" style="width:100%"><table class="ar-table">
      <thead><tr><th>Date</th><th>Opponent</th><th>Home / Away</th><th>Score</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>12 DEC</td><td>Northstar</td><td>Home</td><td>86–79</td><td>WIN</td></tr>
        <tr><td>18 DEC</td><td>Harbor City</td><td>Away</td><td>74–81</td><td class="loss">LOSS</td></tr>
        <tr><td>21 DEC</td><td>Eastline</td><td>Home</td><td>—</td><td>NEXT</td></tr>
        <tr><td>27 DEC</td><td>Metro Five</td><td>Away</td><td>—</td><td>UPCOMING</td></tr>
      </tbody>
    </table></div></div>
    <div class="ar-take" data-animate>นัดถัดไป 21 ธันวาคม เกมเหย้านัดสุดท้ายของปี</div>
  </div>
  ${foot("SEASON 2026 · DECEMBER", 5)}
</section>

<section class="slide">
  ${head("Meet the squad", "รายชื่อผู้เล่น")}
  <div class="content">
    <h2 data-animate>ทุกหมายเลขมีหน้าที่ของตัวเอง</h2>
    <p class="ar-sub" data-animate>เลือกตำแหน่งเพื่อดูผู้เล่นและสถิติหลัก</p>
    <div class="ar-body"><div class="tabs ar-tabs" data-animate>
      <div role="tablist" aria-label="เลือกตำแหน่งผู้เล่น">
        <button role="tab" id="ar-t1" aria-controls="ar-p1" aria-selected="true">Guards</button>
        <button role="tab" id="ar-t2" aria-controls="ar-p2">Wings</button>
        <button role="tab" id="ar-t3" aria-controls="ar-p3">Bigs</button>
      </div>
      <div role="tabpanel" id="ar-p1" aria-labelledby="ar-t1"><div class="ar-rows">
        ${player("04", "PG", "JAY NOOM", "Assist 7.8 · Steals 2.1")}
        ${player("11", "SG", "MEK T.", "3PT 39.6% · PTS 14.2")}
        ${player("21", "PG", "PAO S.", "Assist 5.4 · Minutes 26.1")}
        ${player("30", "SG", "NINE K.", "3PT 36.8% · Steals 1.5")}
      </div></div>
      <div role="tabpanel" id="ar-p2" aria-labelledby="ar-t2" hidden><div class="ar-rows">
        ${player("07", "SF", "ALEX V.", "PTS 15.7 · Rebounds 6.2")}
        ${player("13", "PF", "TON B.", "PTS 12.8 · FG 48.1%")}
        ${player("24", "SF", "KORN D.", "Deflections 3.4 · Minutes 28.8")}
        ${player("33", "PF", "MINT A.", "Rebounds 7.1 · FG 45.9%")}
      </div></div>
      <div role="tabpanel" id="ar-p3" aria-labelledby="ar-t3" hidden><div class="ar-rows">
        ${player("01", "C", "BIG NAM", "Rebounds 10.4 · Blocks 1.8")}
        ${player("55", "C", "TOON P.", "FG 54.2% · Rebounds 8.9")}
        ${player("44", "PF", "FRAME K.", "Blocks 1.4 · Minutes 24.3")}
        ${player("88", "C", "RUNE S.", "FG 51.7% · Rebounds 7.6")}
      </div></div>
    </div></div>
  </div>
  ${foot("SEASON 2026 · ROSTER", 6)}
</section>

<section class="slide">
  ${head("From first whistle", "เส้นทางฤดูกาล")}
  <div class="content">
    <h2 data-animate>จากวันแรก ถึงนัดสุดท้าย</h2>
    <p class="ar-sub" data-animate>ห้าเดือนที่ทีมเปลี่ยนจากการตามเกมเป็นการกำหนดเกม</p>
    <div class="ar-body"><div class="ar-cols" style="--n:5">
      <div class="ar-col" data-animate><div class="ar-no">OCT</div><h3>Training camp</h3><p>สร้างระบบป้องกันใหม่ และทดลอง lineup</p></div>
      <div class="ar-col" data-animate><div class="ar-no">NOV</div><h3>Season opener</h3><p>ชนะในบ้าน 84–77 ต่อ Eastline</p></div>
      <div class="ar-col" data-animate><div class="ar-no">JAN</div><h3>Six-game run</h3><p>ชนะติดกัน 6 เกม ขึ้น TOP 3</p></div>
      <div class="ar-col" data-animate><div class="ar-no">MAR</div><h3>Playoff push</h3><p>ชนะครบทั้ง 7 นัดสุดท้าย</p></div>
      <div class="ar-col" data-animate><div class="ar-no">APR</div><h3>Final home night</h3><p>ปิดฤดูกาลต่อหน้าผู้ชม 4,800 คน</p></div>
    </div></div>
    <div class="ar-take" data-animate>ข้อมูลและผลการแข่งขันเป็นตัวอย่างสำหรับเทมเพลต</div>
  </div>
  ${foot("SEASON 2026 · TIMELINE", 7)}
</section>

<section class="slide">
  ${head("The turn", "จุดเปลี่ยน")}
  <div class="content">
    <h2 data-animate>จากทีมที่ตามเกม เป็นทีมที่กำหนดเกม</h2>
    <p class="ar-sub" data-animate>เทียบ 10 เกมแรกกับ 14 เกมหลังเปลี่ยนระบบป้องกัน</p>
    <div class="ar-body"><div class="ar-cols" style="--n:2">
      <div class="ar-col" data-animate><span class="ar-tag">First 10 games</span><span class="ar-big">4–6</span><p>คะแนนเฉลี่ย 97.2 · turnover 15.8 ต่อเกม · ชนะในบ้าน 2 จาก 4 นัด</p></div>
      <div class="ar-col" data-animate><span class="ar-tag">Next 14 games</span><span class="ar-big">14–0</span><p>คะแนนเฉลี่ย 113.7 · turnover 11.1 ต่อเกม · ชนะในบ้าน 9 จาก 9 นัด</p></div>
    </div></div>
    <div class="ar-take" data-animate>FG% ที่คู่แข่งทำได้ลดลง 4.7 จุดหลังเปลี่ยนระบบ</div>
  </div>
  ${foot("SEASON 2026 · BEFORE / AFTER", 8)}
</section>

<section class="slide night">
  ${head("Stand with the team", "แพ็กเกจสปอนเซอร์")}
  <div class="content">
    <h2 data-animate>แบรนด์ของคุณ อยู่ใกล้ทุกเกม</h2>
    <p class="ar-sub" data-animate>สามแพ็กเกจต่อฤดูกาล ยังไม่รวมภาษีมูลค่าเพิ่ม</p>
    <div class="ar-body"><div class="ar-rows" style="--cols:250px 1fr">
      <div class="ar-row ar-pkg" data-animate><div><span class="ar-tag">Courtside</span><div class="ar-no">฿450K</div></div><p>โลโก้กลางสนาม · courtside 10 ที่นั่ง · social series 4 ตอน · player appearance 2 ครั้ง</p></div>
      <div class="ar-row ar-pkg" data-animate><div><span class="ar-tag">Prime</span><div class="ar-no">฿240K</div></div><p>โลโก้บนป้าย LED · 8 ที่นั่งทุกเกมเหย้า · reel highlights 2 ตอน</p></div>
      <div class="ar-row ar-pkg" data-animate><div><span class="ar-tag">Local</span><div class="ar-no">฿95K</div></div><p>บูธ community night · 4 ที่นั่งต่อเกม · matchday mention</p></div>
    </div></div>
    <div class="ar-take" data-animate>แพ็กเกจและราคาเป็นข้อมูลตัวอย่าง</div>
  </div>
  ${foot("SEASON 2026 · PARTNERS", 9)}
</section>

<section class="slide ar-photo">
  <figure class="ar-figure"><img src="${W}5/5c/${ntx}/1280px-${ntx}" alt="ผู้เล่นกำลังแข่งขันบาสเกตบอลใต้ไฟสนาม" loading="lazy" decoding="async"><figcaption class="credit"><a href="${C}${ntx}" target="_blank" rel="noopener">${barera}</a></figcaption></figure>
  ${head("21 DEC · 19:30", "เกมเหย้านัดสุดท้ายของปี")}
  <div class="content">
    <h2 data-animate>เจอกันที่สนามของเรา</h2>
    <p class="ar-sub" data-animate>Ironwave พบ Eastline พร้อมโซนกิจกรรมและ team store</p>
    <div class="ar-body"><div class="ar-cols" style="--n:3">
      <div class="ar-col" data-animate><div class="ar-no">21</div><h3>ธันวาคม 2569</h3><p>เกมเหย้านัดสุดท้ายของปี</p></div>
      <div class="ar-col" data-animate><div class="ar-no">18:00</div><h3>ประตูเปิด</h3><p>เข้าโซนกิจกรรมก่อนเกม</p></div>
      <div class="ar-col" data-animate><div class="ar-no">19:30</div><h3>Tip-off</h3><p>นั่งประจำที่ก่อน 19:15</p></div>
    </div></div>
    <div class="ar-take" data-animate>บัตรเปิดขายที่ team store และ example.org</div>
  </div>
  ${foot(`<span class="ar-contact"><span class="ph-icon" data-phosphor-icon="basketball" aria-hidden="true"></span>IRONWAVE ARENA · tickets@example.org</span>`, 10)}
</section>`,
};
