// Chapter Story: a documentary told in chapters on one fixed frame. Every slide repeats the same
// kicker row → serif headline + one context line → one content band → takeaway → footer, alternating
// night-black and river-paper slides. Signature: amber timecodes ("CH 02 · 00:01:40") on kickers, rows and stills.
// Photos are Openverse/Wikimedia Commons; the photographer, years and episodes are fictional samples.
const S = '[data-style="chapter"]';
const IMG = {
  chaoBoats: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Chao_Phraya_River%2C_Boats%2C_Bangkok%2C_Thailand.jpg/1280px-Chao_Phraya_River%2C_Boats%2C_Bangkok%2C_Thailand.jpg",
  boatman: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Boatman_on_the_Chao_Phraya_river_in_Nonthaburi_province_Thailand.jpg/1280px-Boatman_on_the_Chao_Phraya_river_in_Nonthaburi_province_Thailand.jpg",
  longtail: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Long-tail_boat%2C_Khwae_Yai_River%2C_Kanchanaburi%2C_Thailand_%287115199985%29.jpg/1280px-Long-tail_boat%2C_Khwae_Yai_River%2C_Kanchanaburi%2C_Thailand_%287115199985%29.jpg",
  houseboats: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Houseboats%2C_Khwae_Yai_River%2C_Kanchanaburi%2C_Thailand_%286969120070%29.jpg/1280px-Houseboats%2C_Khwae_Yai_River%2C_Kanchanaburi%2C_Thailand_%286969120070%29.jpg",
  boatTaxi: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bangkok_river_boat_taxi%2C_Khlong_Saen_Saep%2C_Bangkok%2C_Thailand.jpg/1280px-Bangkok_river_boat_taxi%2C_Khlong_Saen_Saep%2C_Bangkok%2C_Thailand.jpg",
  misty: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/River_Kwai_misty_morning_as_our_raft_is_towed_upstream_by_a_longtail_%283187726136%29.jpg/1280px-River_Kwai_misty_morning_as_our_raft_is_towed_upstream_by_a_longtail_%283187726136%29.jpg",
  kudi: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Kudi_Chin_Riverwalk_-_%E0%B8%97%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%94%E0%B8%B4%E0%B8%99%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%A2%E0%B9%88%E0%B8%B2%E0%B8%99%E0%B8%81%E0%B8%B8%E0%B8%8E%E0%B8%B5%E0%B8%88%E0%B8%B5%E0%B8%99_%282024%29_-_img_14.jpg/1280px-Kudi_Chin_Riverwalk_-_%E0%B8%97%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%94%E0%B8%B4%E0%B8%99%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%A2%E0%B9%88%E0%B8%B2%E0%B8%99%E0%B8%81%E0%B8%B8%E0%B8%8E%E0%B8%B5%E0%B8%88%E0%B8%B5%E0%B8%99_%282024%29_-_img_14.jpg",
  kong: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Riverside_community_of_Kong_subdistrict%2C_Kong_Krailat_%282026%29_-_img_01.jpg/1280px-Riverside_community_of_Kong_subdistrict%2C_Kong_Krailat_%282026%29_-_img_01.jpg",
  chanthabun: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Chanthabun_Waterfront.jpg/1280px-Chanthabun_Waterfront.jpg",
  chanthaburiBuildings: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Riverside_Buildings_in_Chanthaburi_%2849955346811%29.jpg/1280px-Riverside_Buildings_in_Chanthaburi_%2849955346811%29.jpg",
  longtails: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Longtail_boats%2C_Chao_Phraya_River%2C_Bangkok%2C_Thailand_%287053016143%29.jpg/1280px-Longtail_boats%2C_Chao_Phraya_River%2C_Bangkok%2C_Thailand_%287053016143%29.jpg",
  sunset: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Bangkok_08_-_19_-_taking_a_sunset_boat_tour_%283166227121%29.jpg/1280px-Bangkok_08_-_19_-_taking_a_sunset_boat_tour_%283166227121%29.jpg",
};
const file = (u) => `https://commons.wikimedia.org/wiki/File:${u.split("/")[8]}`;
const cr = (u, who) => `<figcaption class="credit"><a href="${file(u)}" target="_blank" rel="noopener">${who}</a></figcaption>`;
const fig = (cls, u, alt, who, pos = "center") => `<figure class="${cls}"><img src="${u}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${pos}">${cr(u, `ภาพ: ${who}`)}</figure>`;
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">RR</div><div class="brand-text"><strong>THE RIVER REMEMBERS</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;

export default {
  id: "chapter",
  name: "Chapter Story",
  category: "story",
  register: "storytelling",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;600&family=Trirong:wght@400;600&display=swap",
  icons: [["film-strip", "regular"]],
  routing: {
    useWhen: "A brand story, documentary, keynote, or case story needs a slow cinematic arc with photographic memory",
    fonts: "EB Garamond EN · Trirong TH",
    grammar: "night-black and river-paper slides on one fixed frame, amber-dash kickers with timecodes, serif headlines, full-bleed stills with a scrim, full-height photo edge panels, timeline columns by year, a hairline archive strip, a two-photo comparison slider inside the band, takeaway line with an amber left rule",
    avoid: "cards, letterbox bars, glow, faux film grain, photo collages without credits, neon cues, more than one accent, changing the frame between slides",
  },
  credits: "Wikimedia Commons photos by Vyacheslav Argenberg (CC BY 4.0), Sgroey (CC BY-SA 4.0), David McKelvey (CC BY 2.0), SeaDave (CC BY 2.0), Chainwit. (CC BY 4.0), Narongchaiv (CC BY-SA 4.0), toastal (CC BY-SA 2.0), McKay Savage (CC BY 2.0).",
  css: String.raw`
html${S}{--a1:#7a4e15;--a2:#f3eadb;--a3:#7d5126;--grad:linear-gradient(90deg,#7a4e15,#7a4e15);--bg0:#f3eadb;--bg1:#faf5ec;--ink:#1b1712;--muted:#4f463b;--line:#d9ccb8;--glass:#faf5ec;--soft:#e9dfcf;--on-a1:#fff;--slide-bg:#f3eadb;--media-r:0px;--person-r:0px;--th-ink:#fff;
  --ch-amber:#7a4e15;--ch-zebra:#e9dfcf;
  --sans:"EB Garamond","Trirong","Noto Serif Thai",Georgia,serif;--display:"EB Garamond","Trirong","Noto Serif Thai",Georgia,serif}
${S} .bg{background:#f3eadb}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:3px;background:var(--ch-amber);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f4eee3;--muted:#cfc3b3;--line:#4a4238;--ch-amber:#e3ac5f;--ch-zebra:transparent;--slide-bg:#0d0c0a}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--ch-amber);font-size:13.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:2px;background:var(--ch-amber);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:var(--ch-amber);color:var(--slide-bg);font-size:11px;font-weight:600;box-shadow:none}
${S} .brand-text strong{font-size:13.5px;font-weight:600;letter-spacing:.14em;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:42px;line-height:1.3;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:23px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .ch-sub{font-size:20px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .ch-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .ch-body>*{flex:1}
${S} .ch-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:3px solid var(--ch-amber);font-size:18.5px;font-weight:600;line-height:1.55;color:var(--ink)}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;font-weight:600;letter-spacing:.1em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:italic;color:var(--ch-amber)}

/* signature: amber timecode */
${S} .ch-tc{display:block;margin-bottom:6px;line-height:1.3;font-size:15px;font-weight:600;letter-spacing:.14em;font-variant-numeric:tabular-nums;color:var(--ch-amber)}

/* ruled rows */
${S} .ch-rows{display:flex;flex-direction:column;width:100%}
${S} .ch-row{flex:1;display:grid;grid-template-columns:var(--cols,22% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .ch-row:last-child{border-bottom:1px solid var(--line)}
${S} .ch-row p{margin:0;font-size:18.5px;line-height:1.55}

/* timeline columns */
${S} .ch-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .ch-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .ch-col:first-child{padding-left:0;border-left:0}
${S} .ch-col:last-child{padding-right:0}
${S} .ch-col p{font-size:18px;line-height:1.6;margin:8px 0 0}
${S} .ch-year{margin:4px 0 16px;font-size:60px;font-weight:400;line-height:1.05;color:var(--ink)}

/* big numbers */
${S} .ch-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:48px;width:100%;align-content:center}
${S} .ch-stat{border-top:1px solid var(--ch-amber);padding-top:18px}
${S} .ch-stat .big-number{display:inline;font-size:72px;font-weight:400;line-height:1.1;color:var(--ch-amber)}
${S} .ch-stat .ch-unit{font-size:24px;margin-left:8px;color:var(--ch-amber)}
${S} .ch-stat h3{margin-top:8px}
${S} .ch-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* table */
${S} .table-scroll{height:100%}
${S} .ch-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.5}
${S} .ch-table th{background:#f4eee3;color:#0d0c0a;font-size:15.5px;font-weight:600;letter-spacing:0;text-align:left;padding:11px 16px}
${S} .ch-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .ch-table td:first-child{font-size:22px;color:var(--ch-amber);width:14%}
${S} .ch-table td:nth-child(3){font-variant-numeric:tabular-nums}

/* photo edge panel */
${S} .ch-figure{position:absolute;top:0;right:0;bottom:0;width:38%;margin:0;z-index:0;background:#0d0c0a}
${S} .ch-figure.left{right:auto;left:0}
${S} .ch-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ch-figure .credit,${S} .ch-strip .credit,${S} .ch-bleed .credit,${S} .ch-ba-wrap .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-size:12px;color:#fff;background:rgba(13,12,10,.88)}
${S} .credit a{color:#fff}
${S} .slide.ch-photo{padding-right:calc(38% + 52px)}
${S} .slide.ch-photo-l{padding-left:calc(38% + 52px)}

/* full-bleed still */
${S} .ch-bleed{position:absolute;inset:0;margin:0;z-index:0;background:#0d0c0a}
${S} .ch-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .ch-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,12,10,.92) 0,rgba(13,12,10,.8) 10%,rgba(13,12,10,0) 20%,rgba(13,12,10,0) 80%,rgba(13,12,10,.92) 100%),linear-gradient(90deg,rgba(13,12,10,.94) 0,rgba(13,12,10,.86) 44%,rgba(13,12,10,.15) 78%)}
${S} .ch-bleed .credit{bottom:70px}
${S} .ch-still{--muted:#e2d8ca;--ch-amber:#f0bc72}
${S} .ch-still .content{max-width:640px}
${S} .ch-still .ch-rows{margin-top:auto}

/* archive strip */
${S} .ch-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}
${S} .ch-strip>div{display:flex;flex-direction:column;min-height:0;padding:0 14px;border-left:1px solid var(--line)}
${S} .ch-strip>div:first-child{padding-left:0;border-left:0}
${S} .ch-strip>div:last-child{padding-right:0}
${S} .ch-strip figure{position:relative;flex:1;min-height:0;margin:0 0 12px;background:#1d1a16}
${S} .ch-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${S} .ch-strip .credit{left:0;padding:5px 8px}
${S} .ch-strip p{margin:4px 0 0;font-size:17.5px;line-height:1.5;color:var(--ink)}

/* quote */
${S} .ch-quote{display:flex;flex-direction:column;justify-content:center;width:100%;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .ch-quote blockquote{margin:0;font-size:32px;line-height:1.55;color:var(--ink)}
${S} .ch-quote cite{margin-top:18px;font-size:17px;font-style:normal;font-weight:600;color:var(--muted)}

/* then / now slider inside the band */
${S} .ch-ba-wrap{position:relative;width:100%;display:flex;flex-direction:column}
${S} .ch-ba-wrap .ba{flex:1;aspect-ratio:auto;min-height:0;border-radius:0}
${S} .ch-ba-wrap .ba-label{background:rgba(13,12,10,.84);border-radius:0;font-size:13px;letter-spacing:.12em}
${S} .ch-ba-wrap .ch-credits{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:8px;font-size:13px}
${S} .ch-ba-wrap .ch-credits a{color:var(--muted)}

/* cover */
${S} .ch-cover{--muted:#e2d8ca;--ch-amber:#f0bc72}
${S} .ch-cover .header{justify-content:flex-start}
${S} .ch-cover .header .mark{width:56px;height:56px;font-size:18px}
${S} .ch-cover .content{max-width:640px;padding-top:40px}
${S} .ch-cover h1{font-size:60px;line-height:1.24;margin:18px 0 16px;font-weight:600;color:var(--ink)}
${S} .ch-cover h1 .ch-th{display:block;font-size:36px;font-weight:400;color:var(--ch-amber)}
${S} .ch-cover .ch-sub{font-size:21px}
${S} .ch-meta{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0 36px;margin-top:auto;padding-top:16px;border-top:1px solid var(--line);font-size:18px;color:var(--ink)}
${S} .ch-contact{display:inline-flex;align-items:center;gap:8px}
${S} .ch-contact .ph-icon{width:16px;height:16px}

/* motion */
${S} .slide.active [data-animate]{animation-name:chRise;animation-duration:.6s}
${S} .slide.active [data-words] .w{animation-name:chWord;animation-duration:.6s}
@keyframes chRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes chWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.ch-photo,${S} .slide.ch-photo-l{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:30px}
  ${S} .ch-sub{font-size:17px}
  ${S} .ch-cover h1{font-size:38px}
  ${S} .ch-cover h1 .ch-th{font-size:26px}
  ${S} .ch-cover .content,${S} .ch-still .content{max-width:none}
  ${S} .ch-meta{grid-template-columns:1fr;gap:6px}
  html${S}${S} .content>.kicker{display:block;max-width:none;text-align:left;font-size:12px;letter-spacing:.12em}
  ${S} .content>.kicker::before{display:inline-block;vertical-align:middle;margin-right:12px}
  ${S} .ch-figure{position:relative;width:auto;height:280px;margin:0 -22px 18px;order:-1}
  ${S} .ch-bleed{position:relative;inset:auto;height:260px;margin:0 -22px 18px;order:-1}
  ${S} .ch-bleed::after{display:none}
  ${S} .ch-bleed .credit{bottom:0}
  ${S} .ch-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .ch-table{height:auto}
  ${S} .ch-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .ch-cols,${S} .ch-stats{grid-template-columns:1fr;gap:0}
  ${S} .ch-col,${S} .ch-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .ch-year{font-size:42px;margin-bottom:8px}
  ${S} .ch-stat{margin-bottom:24px}
  ${S} .ch-stat .big-number{font-size:52px}
  ${S} .ch-strip{grid-template-columns:1fr 1fr;gap:18px 0}
  ${S} .ch-strip>div,${S} .ch-strip>div:first-child,${S} .ch-strip>div:last-child{padding:0 8px;border-left:0}
  ${S} .ch-strip figure{flex:none;height:200px}
  ${S} .ch-ba-wrap .ba{flex:none;aspect-ratio:4/3}
  ${S} .ch-quote blockquote{font-size:24px}
  ${S} .ch-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.1em;white-space:normal;color:var(--ch-amber)!important}
  html${S}${S} .ch-figure .credit,html${S}${S} .ch-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night ch-cover ch-still">
  ${fig("ch-bleed", IMG.chaoBoats, "เรือหลายลำจอดเรียงบนแม่น้ำเจ้าพระยาในกรุงเทพฯ", "Vyacheslav Argenberg / Wikimedia Commons (CC BY 4.0)")}
  <div class="header">
    <div class="brand"><div class="mark brand-initials">RR</div><div class="brand-text"><strong>THE RIVER REMEMBERS</strong><span>สารคดีตัวอย่าง · แม่น้ำยังจำได้</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Episode 01 · 00:00:00</div>
    <h1 data-words>The River Remembers<span class="ch-th">แม่น้ำยังจำได้</span></h1>
    <p class="ch-sub" data-animate>เรื่องของช่างภาพคนหนึ่ง ชุมชนริมน้ำ และภาพถ่ายที่กลับบ้านช้ากว่าที่ควร</p>
    <div class="ch-meta" data-animate><div><span class="ch-tc">EPISODE</span>01</div><div><span class="ch-tc">RUNTIME</span>06:40</div><div><span class="ch-tc">VOICE</span>นภา สายน้ำ (ตัวอย่าง)</div></div>
  </div>
  ${foot("CHAPTER STORY · EPISODE 01", 1)}
</section>

<section class="slide ch-photo">
  ${fig("ch-figure", IMG.boatman, "คนพายเรือบนแม่น้ำเจ้าพระยาในจังหวัดนนทบุรี", "Sgroey / Wikimedia Commons (CC BY-SA 4.0)")}
  ${head("CH 01 · 00:00:40", "ก่อนเสียงเครื่องยนต์")}
  <div class="content">
    <h2 data-animate>ก่อนเสียงเครื่องยนต์</h2>
    <p class="ch-sub" data-animate>ทุกฤดูน้ำหลาก แม่น้ำเขียนแผนที่ใหม่บนตลิ่ง ชาวบ้านอ่านมันได้จากสามสัญญาณ</p>
    <div class="ch-body"><div class="ch-rows">
      <div class="ch-row" data-animate><div><span class="ch-tc">00:00:52</span><h3>เสียงน้ำ</h3></div><p>น้ำกระทบเสาท่าเรือเร็วขึ้น แปลว่าน้ำจากเหนือกำลังมา</p></div>
      <div class="ch-row" data-animate><div><span class="ch-tc">00:01:05</span><h3>รอยโคลน</h3></div><p>รอยบนเสาบ้านบอกว่าปีนี้น้ำจะสูงกว่าปีก่อนหรือไม่</p></div>
      <div class="ch-row" data-animate><div><span class="ch-tc">00:01:18</span><h3>สีของน้ำ</h3></div><p>น้ำขุ่นแดงมาก่อนน้ำหลากเสมอ คนเรือรู้ก่อนวิทยุ</p></div>
    </div></div>
    <div class="ch-take" data-animate>ความรู้ชุดนี้ไม่เคยถูกเขียนไว้ มันอยู่ในภาพถ่าย</div>
  </div>
  ${foot("CH 01 · ริมแม่น้ำเจ้าพระยา นนทบุรี", 2)}
</section>

<section class="slide night ch-photo-l">
  ${fig("ch-figure left", IMG.longtail, "เรือหางยาวแล่นบนแม่น้ำแควใหญ่ จังหวัดกาญจนบุรี", "David McKelvey / Wikimedia Commons (CC BY 2.0)")}
  ${head("CH 02 · 00:01:40", "ตัวละคร")}
  <div class="content">
    <h2 data-animate>ผู้หญิงที่ได้ยินแม่น้ำก่อนใคร</h2>
    <p class="ch-sub" data-animate>นภาเริ่มถ่ายภาพเรือและผืนน้ำเมื่อปี 1995 และกลับมาที่ท่าเดิมทุกครั้งที่น้ำเปลี่ยนสี</p>
    <div class="ch-body"><div class="ch-stats">
      <div class="ch-stat" data-animate><div class="big-number" data-count="30">30</div><span class="ch-unit">ปี</span><h3>ที่ท่าเรือเดิม</h3><p>ถ่ายจากจุดเดียวกันทุกฤดูน้ำ</p></div>
      <div class="ch-stat" data-animate><div class="big-number" data-count="1800">1,800</div><span class="ch-unit">ภาพ</span><h3>ฟิล์มเนกาทีฟ</h3><p>เก็บในกล่องไม้ใต้ถุนบ้าน</p></div>
      <div class="ch-stat" data-animate><div class="big-number" data-count="1">1</div><span class="ch-unit">กล้อง</span><h3>ตัวเดิม</h3><p>ไม่เคยเปลี่ยนเลนส์</p></div>
    </div></div>
    <div class="ch-take" data-animate>ตัวเลขและตัวละครทั้งหมดเป็นข้อมูลตัวอย่างสำหรับแม่แบบ</div>
  </div>
  ${foot("CH 02 · แม่น้ำแควใหญ่", 3)}
</section>

<section class="slide">
  ${head("CH 03 · 00:02:30", "สามทศวรรษ")}
  <div class="content">
    <h2 data-animate>สีของน้ำเปลี่ยนไปทุกทศวรรษ</h2>
    <p class="ch-sub" data-animate>สี่ปีที่ภาพถ่ายของนภาเปลี่ยนจากงานส่วนตัวเป็นความทรงจำของชุมชน</p>
    <div class="ch-body"><div class="ch-cols" style="--n:4">
      <div class="ch-col" data-animate><span class="ch-tc">00:02:34</span><div class="ch-year">1995</div><h3>กล้องตัวแรก</h3><p>ถ่ายเรือข้ามฟากลำแรก ภาพที่ต่อมากลายเป็นหลักฐานของท่าที่หายไป</p></div>
      <div class="ch-col" data-animate><span class="ch-tc">00:02:58</span><div class="ch-year">1998</div><h3>ภาพที่ไม่มีชื่อ</h3><p>ฟิล์มหนึ่งม้วนถูกเก็บในกล่อง เพราะไม่มีใครกล้าเขียนคำบรรยาย</p></div>
      <div class="ch-col" data-animate><span class="ch-tc">00:03:21</span><div class="ch-year">2019</div><h3>ชุมชนเปิดคลังภาพ</h3><p>ชาวบ้านช่วยระบุสถานที่และชื่อคนในภาพ</p></div>
      <div class="ch-col" data-animate><span class="ch-tc">00:03:47</span><div class="ch-year">2025</div><h3>กลับสู่ริมน้ำ</h3><p>ภาพถูกติดตั้งที่ท่าเรือ ให้ทั้งชุมชนยืนอ่านพร้อมกัน</p></div>
    </div></div>
    <div class="ch-take" data-animate>ภาพเดิมไม่เปลี่ยน แต่คนที่มองมันเปลี่ยนไป</div>
  </div>
  ${foot("CH 03 · 1995–2025", 4)}
</section>

<section class="slide night ch-still">
  ${fig("ch-bleed", IMG.misty, "แพถูกเรือหางยาวลากผ่านหมอกยามเช้าบนแม่น้ำแคว", "SeaDave / Wikimedia Commons (CC BY 2.0)", "60% center")}
  ${head("CH 04 · 00:04:05", "ภาพที่เปลี่ยนทุกอย่าง")}
  <div class="content">
    <h2 data-animate>ปีที่ภาพหนึ่ง<br>เปลี่ยนทุกอย่าง</h2>
    <p class="ch-sub" data-animate>แพและเรือหางยาวแล่นผ่านหมอกยามเช้าบนแม่น้ำแควใหญ่</p>
    <div class="ch-body"><div class="ch-rows" style="--cols:34% 1fr">
      <div class="ch-row" data-animate><span class="ch-tc">FRAME</span><p>Morning mist · 35 มม.</p></div>
      <div class="ch-row" data-animate><span class="ch-tc">NEGATIVE</span><p>ม้วนที่ 17 ภาพที่ 4</p></div>
      <div class="ch-row" data-animate><span class="ch-tc">FOUND</span><p>ในกล่องฟิล์มเก่า ปี 1998</p></div>
    </div></div>
  </div>
  ${foot("CH 04 · แม่น้ำแคว กาญจนบุรี", 5)}
</section>

<section class="slide ch-photo">
  ${fig("ch-figure", IMG.houseboats, "เรือนแพเรียงริมแม่น้ำแควใหญ่", "David McKelvey / Wikimedia Commons (CC BY 2.0)")}
  ${head("CH 05 · 00:04:50", "เสียงของนภา")}
  <div class="content">
    <h2 data-animate>เมื่อภาพเริ่มพูดแทนคน</h2>
    <p class="ch-sub" data-animate>ภาพจากปี 1998 ไม่ได้บอกว่าอะไรจะเกิด แต่บอกว่าใครยืนอยู่ตรงนั้น</p>
    <div class="ch-body"><div class="ch-quote" data-animate>
      <blockquote>“ฉันไม่ได้ถ่ายแม่น้ำ ฉันถ่ายคนที่รอแม่น้ำ ภาพพวกนั้นจึงยังมีชีวิตอยู่”</blockquote>
      <cite>นภา สายน้ำ · ช่างภาพ (ตัวละครและคำกล่าวเป็นข้อมูลตัวอย่าง)</cite>
    </div></div>
  </div>
  ${foot("CH 05 · เรือนแพ แม่น้ำแควใหญ่", 6)}
</section>

<section class="slide night">
  ${head("CH 06 · 00:05:20", "คลังภาพของชุมชน")}
  <div class="content">
    <h2 data-animate>ภาพที่ถูกเก็บไว้ ไม่ได้มีไว้ให้คนเดียว</h2>
    <p class="ch-sub" data-animate>สี่ภาพจากคลัง ตั้งแต่บ้านริมน้ำจนถึงท่าเรือที่เราคุ้นเคย</p>
    <div class="ch-body"><div class="ch-strip">
      <div data-animate><figure><img src="${IMG.kudi}" alt="ทางเดินริมน้ำย่านกุฎีจีนในกรุงเทพฯ" loading="lazy" decoding="async">${cr(IMG.kudi, "Chainwit. (CC BY 4.0)")}</figure><span class="ch-tc">00:05:24</span><p>ทางเดินริมน้ำ กุฎีจีน</p></div>
      <div data-animate><figure><img src="${IMG.longtails}" alt="เรือหางยาวหลายลำบนแม่น้ำเจ้าพระยา" loading="lazy" decoding="async">${cr(IMG.longtails, "David McKelvey (CC BY 2.0)")}</figure><span class="ch-tc">00:05:31</span><p>เรือหางยาว เจ้าพระยา</p></div>
      <div data-animate><figure><img src="${IMG.boatTaxi}" alt="เรือโดยสารในคลองแสนแสบ กรุงเทพฯ" loading="lazy" decoding="async">${cr(IMG.boatTaxi, "Vyacheslav Argenberg (CC BY 4.0)")}</figure><span class="ch-tc">00:05:38</span><p>เรือคลองแสนแสบ</p></div>
      <div data-animate><figure><img src="${IMG.chanthabun}" alt="บ้านเรือนริมน้ำจันทบูร" loading="lazy" decoding="async">${cr(IMG.chanthabun, "Narongchaiv (CC BY-SA 4.0)")}</figure><span class="ch-tc">00:05:45</span><p>ริมน้ำจันทบูร</p></div>
    </div></div>
  </div>
  ${foot("ARCHIVE · ภาพจาก Wikimedia Commons", 7)}
</section>

<section class="slide">
  ${head("CH 07 · 00:05:55", "สองชุมชนริมน้ำ")}
  <div class="content">
    <h2 data-animate>สองชุมชน กับจังหวะชีวิตริมน้ำ</h2>
    <p class="ch-sub" data-animate>ลากเส้นแบ่งเพื่อเทียบภาพสองจังหวัด บ้านริมน้ำต่างที่ แต่ยังหันหน้าเข้าหาสายน้ำเหมือนกัน</p>
    <div class="ch-body" data-animate><div class="ch-ba-wrap">
      <div class="ba" data-label="ริมน้ำจันทบุรีและชุมชนกง สุโขทัย">
        <img src="${IMG.chanthaburiBuildings}" alt="อาคารริมน้ำจันทบุรีที่ยังใช้งานอยู่ในชุมชน" loading="lazy" decoding="async">
        <img src="${IMG.kong}" alt="บ้านเรือนและทางเดินริมน้ำของชุมชนในวันนี้" loading="lazy" decoding="async">
        <span class="ba-label l">จันทบุรี</span><span class="ba-label r">กงไกรลาศ สุโขทัย</span>
      </div>
      <p class="ch-credits"><a href="${file(IMG.chanthaburiBuildings)}" target="_blank" rel="noopener">ภาพซ้าย: toastal / Wikimedia Commons (CC BY-SA 2.0)</a><a href="${file(IMG.kong)}" target="_blank" rel="noopener">ภาพขวา: Chainwit. / Wikimedia Commons (CC BY 4.0)</a></p>
    </div></div>
  </div>
  ${foot("CH 07 · TWO RIVERSIDES", 8)}
</section>

<section class="slide night">
  ${head("Series · 4 episodes", "ตอนทั้งหมด")}
  <div class="content">
    <h2 data-animate>หนึ่งแม่น้ำ สี่ตอน</h2>
    <p class="ch-sub" data-animate>แต่ละตอนตามภาพหนึ่งชุดกลับไปหาคนในภาพ</p>
    <div class="ch-body" data-animate><div class="table-scroll" style="width:100%"><table class="ch-table">
      <thead><tr><th>ตอน</th><th>ชื่อตอน</th><th>ความยาว</th><th>สถานะ</th></tr></thead>
      <tbody>
        <tr><td>01</td><td>แม่น้ำยังจำได้</td><td>06:40</td><td>ตอนนี้</td></tr>
        <tr><td>02</td><td>เสียงจากฝั่งตรงข้าม</td><td>07:15</td><td>ตอนถัดไป</td></tr>
        <tr><td>03</td><td>ท่าเรือที่หายไป</td><td>06:55</td><td>ตัดต่อ</td></tr>
        <tr><td>04</td><td>คนเก็บภาพ</td><td>08:10</td><td>ถ่ายทำ</td></tr>
      </tbody>
    </table></div></div>
    <div class="ch-take" data-animate>ข้อมูลตอนเป็นตัวอย่างสำหรับแม่แบบ</div>
  </div>
  ${foot("CHAPTER STORY · SERIES GUIDE", 9)}
</section>

<section class="slide night ch-still">
  ${fig("ch-bleed", IMG.sunset, "ล่องเรือบนแม่น้ำเจ้าพระยาตอนพระอาทิตย์ตก", "McKay Savage / Wikimedia Commons (CC BY 2.0)")}
  ${head("Next · Episode 02", "ติดตามตอนต่อไป")}
  <div class="content">
    <h2 data-animate>ติดตามตอนต่อไป</h2>
    <p class="ch-sub" data-animate>ตอนที่ 02 · เสียงจากฝั่งตรงข้าม</p>
    <div class="ch-body"><div class="ch-rows" style="--cols:34% 1fr">
      <div class="ch-row" data-animate><span class="ch-tc">NEXT</span><p>เสียงจากฝั่งตรงข้าม · 07:15</p></div>
      <div class="ch-row" data-animate><span class="ch-tc">ARCHIVE</span><p>1,800 negatives เปิดให้ชุมชนดู</p></div>
      <div class="ch-row" data-animate><span class="ch-tc">CONTACT</span><p>archive@example.org</p></div>
    </div></div>
  </div>
  ${foot(`<span class="ch-contact"><span class="ph-icon" data-phosphor-icon="film-strip" aria-hidden="true"></span>THE RIVER REMEMBERS · EPISODE 01</span>`, 10)}
</section>`,
};
