// Estate Gallery: a restrained architectural presentation on one fixed frame. Stone and charcoal slides
// alternate, brass hairlines and mono "plate" codes are the only ornament, photos sit full-bleed or as edge panels.
// Project, prices and schedule are fictional samples.
const S = '[data-style="estate"]';
const head = (plate, kicker, section) => `<div class="header">
    <div class="kicker"><span class="es-plate">${plate}</span><span>${kicker}</span></div>
    <div class="brand"><div class="mark brand-initials">EG</div><div class="brand-text"><strong>อารยะ ดีเวลลอปเมนต์</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const cols = (items, n = items.length, cls = "") => `<div class="es-cols ${cls}" style="--n:${n}">
${items.map((x, i) => `      <div class="es-col" data-animate><div class="es-no">${x[2] ?? String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
const icon = (name) => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="light" aria-hidden="true"></span>`;
const credit = (name) => `<figcaption class="credit">ภาพ: ${name} / Unsplash (Unsplash License)</figcaption>`;

export default {
  id: "estate",
  name: "Estate Gallery",
  category: "lifestyle",
  register: "luxury",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
  icons: [["buildings", "light"]],
  routing: {
    useWhen: "A premium residence, architecture studio, property launch or investor preview needs the pace and restraint of architectural editorial",
    fonts: "Space Grotesk + IBM Plex Mono EN · IBM Plex Sans Thai",
    grammar: "cool stone and charcoal slides alternating on one fixed frame, brass hairlines, mono plate codes in the kicker and row codes, full-bleed cover and closing photos with a scrim, edge photo panels, numbered columns, big-number row, price register table with a charcoal head row, milestone columns, takeaway line with a brass left rule",
    avoid: "framed photos inside cards, gold gradients, blueprint or grid textures, glass panels, estate-agent brochure clutter, dense sales copy",
  },
  credits: "Unsplash photos by Michael Brown, Branislav Rodman, Declan Sun, Zac Gudakov, John Fornander (Unsplash License)",
  css: String.raw`
html${S}{--a1:#6f5128;--a2:#202826;--a3:#73837c;--grad:linear-gradient(90deg,#a88651,#a88651);--bg0:#e6e9e4;--bg1:#eef0ec;--ink:#1b2421;--muted:#46554f;--line:#bfc6bf;--glass:#eef0ec;--soft:#dde1db;--on-a1:#ffffff;--slide-bg:#e6e9e4;--th-ink:#eef0ec;--media-r:0px;
  --es-brass:#6f5128;--es-rule:#a88651;--es-zebra:#dde1db;
  --sans:"Space Grotesk","IBM Plex Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:var(--sans);--mono:"IBM Plex Mono","IBM Plex Sans Thai",monospace}
${S} .bg{background:#e6e9e4}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:32px 64px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before,${S} .slide::after{display:none}
${S} .slide.night{--ink:#eef0ec;--muted:#bcc5bf;--line:#46524d;--es-brass:#d2b483;--es-zebra:transparent;--slide-bg:#202826}

/* frame; signature: mono plate codes on brass hairlines */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:12px;color:var(--ink);font-family:var(--mono);font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase}
${S} .kicker::before{content:"";width:32px;height:1px;background:var(--es-rule);flex:none;order:1}
${S} .es-plate{order:0;color:var(--es-brass)}
${S} .es-cover .es-plate{color:#ead7b0}
${S} .kicker{flex-wrap:nowrap}
${S} .kicker>:not(.es-plate){order:2}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:none;border:1px solid var(--es-rule);color:var(--es-brass);font-family:var(--mono);font-size:11px;font-weight:500;box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:600;color:var(--ink)}
${S} .brand-text span{font-size:12px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:22px 0 0;overflow:visible}
${S} h2{font-size:42px;line-height:1.24;letter-spacing:-.02em;margin:0;font-weight:500;color:var(--ink);max-width:1080px}
${S} h3{font-size:21px;line-height:1.4;margin:0;font-weight:600;color:var(--ink)}
${S} .es-sub{font-size:19.5px;line-height:1.55;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .es-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .es-body>*{flex:1}
${S} .es-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:2px solid var(--es-rule);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .footer{border-top:1px solid var(--es-rule);padding-top:10px;font-family:var(--mono);font-size:13px;font-weight:500;letter-spacing:.06em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}

/* numbered columns on brass-topped hairlines */
${S} .es-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .es-col{padding:0 26px 6px;border-left:1px solid var(--line)}
${S} .es-col:first-child{padding-left:0;border-left:0}
${S} .es-col:last-child{padding-right:0}
${S} .es-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .es-no{margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--es-rule);font-family:var(--mono);font-size:14px;font-weight:500;letter-spacing:.12em;color:var(--es-brass)}
${S} .es-time .es-no{font-family:var(--sans);font-size:44px;font-weight:400;letter-spacing:-.02em;line-height:1.1;color:var(--ink)}
${S} .es-time .es-no small{display:block;margin-bottom:6px;font-family:var(--mono);font-size:13px;letter-spacing:.12em;color:var(--es-brass)}

/* big numbers */
${S} .es-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .es-stat{padding:0 28px;border-left:1px solid var(--line)}
${S} .es-stat:first-child{padding-left:0;border-left:0}
${S} .es-stat .es-big{font-size:80px;font-weight:300;letter-spacing:-.04em;line-height:1.05;color:var(--ink)}
${S} .es-stat .es-unit{margin-left:8px;font-family:var(--mono);font-size:16px;color:var(--es-brass)}
${S} .es-stat h3{margin-top:20px;padding-top:14px;border-top:1px solid var(--es-rule)}
${S} .es-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* ruled rows: plate code · title · description */
${S} .es-rows{display:flex;flex-direction:column;width:100%}
${S} .es-row{flex:1;display:grid;grid-template-columns:var(--cols,20% 32% 1fr);align-items:center;gap:0 22px;padding:12px 0;border-top:1px solid var(--line)}
${S} .es-row:last-child{border-bottom:1px solid var(--line)}
${S} .es-row p{margin:0;font-size:18px;line-height:1.5}
${S} .es-code{font-size:40px;font-weight:300;letter-spacing:-.03em;line-height:1.1;color:var(--ink)}
${S} .es-code small{margin-left:6px;font-family:var(--mono);font-size:14px;letter-spacing:.08em;color:var(--es-brass)}

/* price register */
${S} .table-scroll{height:100%}
${S} .es-table{width:100%;height:100%;border-collapse:collapse;font-size:17.5px;line-height:1.45}
${S} .es-table th{background:#202826;color:#eef0ec;font-family:var(--mono);font-size:14px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;text-align:left;padding:12px 16px}
${S} .es-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink)}
${S} .es-table td:first-child{width:30%;font-weight:600}
${S} .es-table td.es-price{font-size:22px;font-weight:500;color:var(--es-brass);white-space:nowrap}
${S} .es-table tbody tr:nth-child(even){background:var(--es-zebra)}

/* edge photo panel */
${S} .es-figure{position:absolute;top:0;bottom:0;width:38%;margin:0;z-index:0;background:#202826}
${S} .es-figure.r{right:0}
${S} .es-figure.l{left:0}
${S} .es-figure img{width:100%;height:100%;object-fit:cover;display:block}
${S} .es-figure .credit,${S} .es-bleed .credit{position:absolute;left:auto;right:0;bottom:0;z-index:2;padding:7px 12px;font-family:var(--mono);font-size:12px;color:#ffffff;background:rgba(32,40,38,.9)}
${S} .slide.es-pr{padding-right:calc(38% + 54px)}
${S} .slide.es-pl{padding-left:calc(38% + 54px)}
${S} .es-list{display:flex;flex-direction:column;justify-content:space-evenly;width:100%}
${S} .es-item{display:grid;grid-template-columns:132px 1fr;align-items:baseline;gap:0 18px;border-top:1px solid var(--line);padding:14px 0}
${S} .es-item:last-child{border-bottom:1px solid var(--line)}
${S} .es-item b{font-size:34px;font-weight:300;letter-spacing:-.03em;color:var(--ink)}
${S} .es-item h3{font-size:20px}
${S} .es-item p{font-size:18px;line-height:1.5;margin:4px 0 0}

/* full-bleed cover and closing */
${S} .slide.es-cover{padding:32px 64px 22px}
${S} .es-bleed{position:absolute;inset:0;margin:0;z-index:0}
${S} .es-bleed img{width:100%;height:100%;object-fit:cover;display:block}
${S} .es-bleed::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(24,30,28,.95) 0 36%,rgba(24,30,28,.72) 70%,rgba(24,30,28,.8))}
${S} .es-cover .es-bleed .credit{bottom:auto;top:76px}
${S} .es-cover .header,${S} .es-cover .content,${S} .es-cover .footer{position:relative;z-index:1}
${S} .es-cover .content{justify-content:flex-end;padding-bottom:8px}
${S} .es-cover h1{font-size:64px;line-height:1.24;letter-spacing:-.03em;margin:0 0 14px;font-weight:400;color:#ffffff;max-width:860px}
${S} .es-cover .es-sub{color:#d3dad5;font-size:20px;max-width:760px}
${S} .es-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:26px;border-top:1px solid #a88651}
${S} .es-facts div{padding:14px 24px 0;border-left:1px solid #5a6661;font-family:var(--mono);font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#d2b483}
${S} .es-facts div:first-child{padding-left:0;border-left:0}
${S} .es-facts b{display:block;margin-top:4px;font-family:var(--sans);font-size:22px;font-weight:500;letter-spacing:0;text-transform:none;color:#ffffff}
${S} .es-facts b.es-contact,${S} .es-contact{display:flex;align-items:center;gap:10px;font-size:18.5px;font-weight:500;color:#ffffff}
${S} .es-contact .ph-icon{width:22px;height:22px;color:#d2b483}

/* motion: one quiet rise */
${S} .slide.active [data-animate]{animation-name:esRise;animation-duration:.6s}
${S} .slide.active [data-words] .w{animation-name:esWord;animation-duration:.6s}
@keyframes esRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes esWord{from{opacity:0;transform:translateY(.2em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.es-pr,${S} .slide.es-pl,${S} .slide.es-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:29px}
  ${S} .es-sub{font-size:17px}
  ${S} .es-cover h1{font-size:40px}
  ${S} .es-bleed::after{background:rgba(24,30,28,.86)}
  html${S}${S} .es-cover .es-bleed .credit{top:auto;bottom:0}
  html${S}${S} .slide.es-cover{padding-bottom:54px}
  ${S} .es-figure{position:relative;width:auto;height:230px;margin:0 -22px 18px}
  ${S} .es-figure.l,${S} .es-figure.r{left:auto;right:auto}
  ${S} .es-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .es-table{height:auto}
  ${S} .es-table{font-size:16px}
  ${S} .es-table th,${S} .es-table td{padding:9px 8px}
  ${S} .es-table td.es-price{font-size:17px}
  ${S} .es-row{flex:none;grid-template-columns:1fr;gap:4px}
  ${S} .es-cols,${S} .es-stats,${S} .es-facts{grid-template-columns:1fr}
  ${S} .es-col,${S} .es-col:first-child,${S} .es-stat,${S} .es-stat:first-child,${S} .es-facts div,${S} .es-facts div:first-child{padding:14px 0;border-left:0}
  ${S} .es-stat .es-big{font-size:54px}
  ${S} .es-time .es-no{font-size:34px}
  ${S} .es-item{grid-template-columns:1fr}
  ${S} .es-take{margin:22px 0 14px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.08em;white-space:normal;color:var(--ink)!important}
  html${S}${S} .es-cover .header .kicker{color:#ffffff!important}
  html${S}${S} .es-figure .credit,html${S}${S} .es-bleed .credit{left:auto;right:0;width:auto}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
  html${S}${S} .es-cover .footer span{color:#d3dad5!important}
}
`,
  slides: String.raw`
<section class="slide active night es-cover">
  <figure class="es-bleed"><img src="https://images.unsplash.com/photo-1757524492552-d47a66a2b63e?w=1600&q=70&auto=format&fit=crop" alt="บ้านสมัยใหม่ไฟอบอุ่นในยามพลบค่ำ" style="object-position:center 60%">${credit("Michael Brown")}</figure>
  ${head("A-01", "Private preview", "ตัวอย่างโครงการ")}
  <div class="content">
    <h1 data-words>ป่าแสง Residences</h1>
    <p class="es-sub" data-animate>บ้านเพียง 24 หลังที่ใช้แสงธรรมชาติเป็นวัสดุหลัก ระหว่างความเงียบของสวนและเส้นขอบเมือง</p>
    <div class="es-facts" data-animate>
      <div>Location<b>พระโขนง · กรุงเทพฯ</b></div><div>Residences<b>24 Private Homes</b></div><div>Preview<b>2026</b></div>
    </div>
  </div>
  ${foot("Estate Gallery · Preview 2026", 1)}
</section>

<section class="slide es-pr">
  <figure class="es-figure r"><img src="https://images.unsplash.com/photo-1758369637013-352ed7636c33?w=1600&q=70&auto=format&fit=crop" alt="พื้นที่ภายในสถาปัตยกรรมสมัยใหม่ที่มีผนังกระจกและสะพานเชื่อม" loading="lazy">${credit("Branislav Rodman")}</figure>
  ${head("A-02", "The quiet architecture", "แนวคิดการออกแบบ")}
  <div class="content">
    <h2 data-animate>บ้านที่ออกแบบให้แสงเป็นวัสดุ</h2>
    <p class="es-sub" data-animate>ลดเส้นสายลง จนเหลือเพียงพื้นที่ที่ให้ธรรมชาติเป็นพระเอก</p>
    <div class="es-body"><div class="es-list">
      <div class="es-item" data-animate><b>2.9 m</b><div><h3>ความสูงฝ้าเพดาน</h3><p>ห้องหลักโปร่งและรับแสงได้ทั้งวัน</p></div></div>
      <div class="es-item" data-animate><b>24</b><div><h3>บ้านส่วนตัว</h3><p>จำนวนจำกัด เพื่อรักษาความเป็นส่วนตัว</p></div></div>
      <div class="es-item" data-animate><b>100%</b><div><h3>ลมผ่านทุกห้อง</h3><p>วางช่องเปิดให้ลมไหลผ่านตามธรรมชาติ</p></div></div>
    </div></div>
  </div>
  ${foot("Plate A-02 · Light &amp; Structure", 2)}
</section>

<section class="slide">
  ${head("A-03", "Location", "ทำเลที่ตั้ง")}
  <div class="content">
    <h2 data-animate>ใกล้เมืองพอ ที่จะหายใจได้</h2>
    <p class="es-sub" data-animate>อยู่ในซอยเงียบของพระโขนง แต่ใช้เวลาไม่ถึงครึ่งชั่วโมงถึงใจกลางสีลมในวันธรรมดา</p>
    <div class="es-body"><div class="es-rows">
      <div class="es-row" data-animate><div class="es-code">06<small>MIN</small></div><h3>BTS พระโขนง</h3><p>ทางเข้าโครงการเชื่อมกับถนนสายหลัก</p></div>
      <div class="es-row" data-animate><div class="es-code">09<small>MIN</small></div><h3>โรงเรียนนานาชาติตัวอย่าง</h3><p>มีบริการรับส่งในช่วงเช้าและเย็น</p></div>
      <div class="es-row" data-animate><div class="es-code">12<small>MIN</small></div><h3>โรงพยาบาลตัวอย่าง</h3><p>เส้นทางตรงผ่านถนนสุขุมวิท</p></div>
    </div></div>
    <div class="es-take" data-animate>ระยะเวลาเป็นข้อมูลตัวอย่าง ไม่ใช่การรับประกันเวลาเดินทาง</div>
  </div>
  ${foot("Phra Khanong · Sukhumvit", 3)}
</section>

<section class="slide">
  ${head("A-04", "Ground floor · Type A", "ผังชั้นล่าง")}
  <div class="content">
    <h2 data-animate>พื้นที่ที่ไม่ต้องพูดมาก</h2>
    <p class="es-sub" data-animate>ชั้นล่างของแบบบ้าน Type A กว้าง 12.4 เมตร ลึก 8.1 เมตร แบ่งเป็นสี่พื้นที่หลัก</p>
    <div class="es-body">${cols([
      ["Living Pavilion", "ห้องนั่งเล่นเปิดสู่ลานสวน ฝ้าสูง 2.9 เมตร และกระจกบานเลื่อนเต็มความสูง", "SP-01"],
      ["Dining + Kitchen", "ครัวเปิดพร้อมเกาะกลางหินธรรมชาติ สำหรับมื้อประจำวันและรับแขก", "SP-02"],
      ["Courtyard", "ลานกลางบ้านแบบส่วนตัว ดึงแสงและลมเข้าไปถึงพื้นที่ด้านใน", "SP-03"],
      ["Guest Suite", "ห้องพักแขกพร้อมห้องน้ำในตัว แยกทางเข้าจากพื้นที่ส่วนตัว", "SP-04"],
    ], 4)}</div>
    <div class="es-take" data-animate>ผังเป็นตัวอย่างประกอบการนำเสนอ ขนาดจริงยืนยันตามแบบก่อสร้าง</div>
  </div>
  ${foot("Typical ground floor · sample plan", 4)}
</section>

<section class="slide es-pl">
  <figure class="es-figure l"><img src="https://images.unsplash.com/photo-1758800601206-11fe50fb1da8?w=1600&q=70&auto=format&fit=crop" alt="บันไดไม้สมัยใหม่ที่มีแสงไฟโทนอุ่น" loading="lazy">${credit("Declan Sun")}</figure>
  ${head("A-05", "Material study", "วัสดุและแสง")}
  <div class="content">
    <h2 data-animate>แสงเปลี่ยน อารมณ์ทั้งหลังเปลี่ยนตาม</h2>
    <p class="es-sub" data-animate>วัสดุอุ่นและกระจกทำงานต่างกันเมื่อแสงธรรมชาติเปลี่ยนเป็นแสงประดิษฐ์</p>
    <div class="es-body"><div class="es-list">
      <div class="es-item" data-animate><b>Oak</b><div><h3>พื้นไม้โอ๊ก</h3><p>ให้ความอุ่นในแสงเย็นและแสงไฟ</p></div></div>
      <div class="es-item" data-animate><b>Stone</b><div><h3>หินธรรมชาติ</h3><p>ใช้ที่เกาะกลางครัวและห้องน้ำหลัก</p></div></div>
      <div class="es-item" data-animate><b>9.6 m</b><div><h3>โถงบันไดสูงสองชั้น</h3><p>พาแสงจากหลังคาลงถึงชั้นล่าง</p></div></div>
    </div></div>
  </div>
  ${foot("Plate A-05 · 06:00 / 19:00", 5)}
</section>

<section class="slide night">
  ${head("A-06", "Homes at a glance", "แบบบ้าน")}
  <div class="content">
    <h2 data-animate>สามแบบบ้าน หนึ่งมาตรฐาน</h2>
    <p class="es-sub" data-animate>พื้นที่ใช้สอยของแต่ละแบบ ทุกหลังใช้วัสดุและงานระบบชุดเดียวกัน</p>
    <div class="es-body"><div class="es-stats" style="--n:3">
      <div class="es-stat" data-animate><span class="es-big">238</span><span class="es-unit">SQ.M.</span><h3>Garden Court</h3><p>3 ห้องนอน · ลานสวนส่วนตัว</p></div>
      <div class="es-stat" data-animate><span class="es-big">286</span><span class="es-unit">SQ.M.</span><h3>Canopy House</h3><p>3 ห้องนอน + Study · หลังคาไม้และสวนชั้นบน</p></div>
      <div class="es-stat" data-animate><span class="es-big">342</span><span class="es-unit">SQ.M.</span><h3>Light Pavilion</h3><p>4 ห้องนอน · เพดานสูงสองชั้นและสระส่วนตัว</p></div>
    </div></div>
    <div class="es-take" data-animate>พื้นที่เป็นข้อมูลตัวอย่าง ไม่ใช่ข้อเสนอขายจริง</div>
  </div>
  ${foot("Schedule A · Collection 2026", 6)}
</section>

<section class="slide">
  ${head("A-07", "Price register", "ราคาเริ่มต้น")}
  <div class="content">
    <h2 data-animate>เลือกแบบบ้านตามจังหวะชีวิต</h2>
    <p class="es-sub" data-animate>ราคาเริ่มต้นต่อหลัง ยังไม่รวมค่าธรรมเนียมการโอนและค่าส่วนกลาง</p>
    <div class="es-body" data-animate><div class="table-scroll" style="width:100%"><table class="es-table">
      <thead><tr><th>Collection</th><th>ห้องนอน</th><th>พื้นที่</th><th>ราคาเริ่มต้น</th></tr></thead>
      <tbody>
        <tr><td>01 · Garden Court</td><td>3 ห้องนอน</td><td>238 ตร.ม.</td><td class="es-price">฿18.9 ล้าน</td></tr>
        <tr><td>02 · Canopy House</td><td>3 ห้องนอน + Study</td><td>286 ตร.ม.</td><td class="es-price">฿22.5 ล้าน</td></tr>
        <tr><td>03 · Light Pavilion</td><td>4 ห้องนอน</td><td>342 ตร.ม.</td><td class="es-price">฿27.8 ล้าน</td></tr>
      </tbody>
    </table></div></div>
    <div class="es-take" data-animate>ราคาเป็นตัวอย่างสำหรับเทมเพลต การจองจริงต้องยืนยันกับโครงการ</div>
  </div>
  ${foot("Araya Development · Collection 2026", 7)}
</section>

<section class="slide">
  ${head("A-08", "Milestones", "แผนก่อสร้าง")}
  <div class="content">
    <h2 data-animate>ทุกช่วงเวลามีหลักฐานให้ตรวจ</h2>
    <p class="es-sub" data-animate>กำหนดการก่อสร้างตัวอย่าง พร้อมงานที่ผู้ซื้อตรวจได้ในแต่ละช่วง</p>
    <div class="es-body">${cols([
      ["ปรับพื้นที่และฐานราก", "ตรวจดิน วางผังโครงสร้าง และเริ่มงานฐานราก", "<small>Q1</small> 2026"],
      ["โครงสร้างหลักเสร็จ", "ตรวจแนวเสา คาน และระบบกันซึมชั้นใต้ดิน", "<small>Q3</small> 2026"],
      ["ติดตั้งเปลือกอาคาร", "เริ่มงานกระจก หลังคา และระบบระบายอากาศ", "<small>Q1</small> 2027"],
      ["ส่งมอบระยะแรก", "ตรวจงานเก็บผิว ระบบไฟฟ้า และส่งมอบบ้าน 8 หลัง", "<small>Q4</small> 2027"],
    ], 4, "es-time")}</div>
    <div class="es-take" data-animate>กำหนดการเป็นตัวอย่าง วันส่งมอบจริงระบุในสัญญาจะซื้อจะขาย</div>
  </div>
  ${foot("Sample schedule", 8)}
</section>

<section class="slide">
  ${head("A-09", "Private viewing", "การเยี่ยมชม")}
  <div class="content">
    <h2 data-animate>ชมบ้านตัวอย่างแบบส่วนตัวในสามขั้น</h2>
    <p class="es-sub" data-animate>ทุกการนัดหมายดูแลโดยทีมออกแบบ ใช้เวลาประมาณ 90 นาที</p>
    <div class="es-body">${cols([
      ["นัดหมายล่วงหน้า", "เลือกช่วงเช้าหรือเย็น เพื่อดูแสงในช่วงเวลาที่คุณใช้ชีวิตจริง"],
      ["เดินชมบ้านตัวอย่าง", "สัมผัสวัสดุจริง และดูการวางผังของแบบบ้านทั้งสามแบบ"],
      ["คุยกับทีมออกแบบ", "ปรับรายละเอียดภายในให้เข้ากับครอบครัวของคุณ"],
    ])}</div>
    <div class="es-take" data-animate>รับนัดหมายวันละไม่เกินสี่รอบ เพื่อให้แต่ละครอบครัวมีเวลาเต็มที่</div>
  </div>
  ${foot("By appointment", 9)}
</section>

<section class="slide night es-cover">
  <figure class="es-bleed"><img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=70&auto=format&fit=crop" alt="บ้านวิลล่าสีขาวพร้อมสระว่ายน้ำและพื้นที่นั่งเล่นกลางแจ้ง" loading="lazy">${credit("John Fornander")}</figure>
  ${head("A-10", "Private viewing", "ติดต่อโครงการ")}
  <div class="content">
    <h1 data-animate>มาดูแสงจริง<br>ก่อนตัดสินใจ</h1>
    <p class="es-sub" data-animate>นัดหมายเยี่ยมชมโครงการ และคุยเรื่องแบบบ้านที่เหมาะกับคุณกับทีมออกแบบของเรา</p>
    <div class="es-facts" data-animate>
      <div>Email<b class="es-contact">${icon("envelope-simple")}hello@example.estate</b></div>
      <div>Phone<b class="es-contact">${icon("phone")}+66 2 000 0000</b></div>
      <div>Hours<b>จันทร์–เสาร์ 10:00–18:00</b></div>
    </div>
  </div>
  ${foot("ตัวอย่างช่องทางติดต่อ", 10)}
</section>`,
};
