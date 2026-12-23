// Bauhaus: no header bar and no cards. Every slide is a field of flat colour blocks and primitive shapes,
// the title moves to a different block each time, and the brand is a small square at the bottom left.
import { shellCss, slide } from "./_shell.mjs";
const id = "bauhaus", S = `[data-style="${id}"]`;
const R = "#c62222", B = "#003049", Y = "#fcbf49", K = "#17202a", P = "#f8f1df", W = "#fffdf7";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "bh " + cls, brand: "PRIMA FORM · ตัวอย่าง", section, foot: "หลักสูตรออกแบบพื้นฐาน 2569 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
// 10 × 6 woven cells; each colour is one kind of studio hour, so the pattern is the chart.
const weave = [["r", 24], ["b", 18], ["y", 12], ["k", 6]].flatMap(([c, k]) => Array(k).fill(c));
const cells = Array.from({ length: 60 }, (_, i) => weave[(i * 23) % 60]);

export default {
  id, name: "Bauhaus Primary", category: "creative", register: "education", transition: "shutter",
  fonts: "https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800&family=Chonburi&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap",
  icons: [["shapes", "fill"]],
  routing: {
    useWhen: "เปิดหลักสูตรออกแบบ นิทรรศการ เวิร์กช็อป งานศิลปะที่อยากให้รูปทรงเล่าเรื่องแทนรูปถ่าย",
    fonts: "League Spartan EN · Chonburi + IBM Plex Sans Thai TH",
    grammar: "บล็อกสีเต็มพื้นที่ รูปทรงพื้นฐานขนาดใหญ่ หัวเรื่องย้ายบล็อกทุกหน้า โปสเตอร์แนวเฉียง 45 องศา ไม่มีการ์ดและแถบหัว",
    avoid: "การ์ดมนมีเงา ไล่สี และเนื้อหายาวหลายย่อหน้า",
  },
  css: shellCss(id, { a1: R, a2: B, a3: Y, bg0: P, bg1: W, ink: K, muted: "#46505d", line: "#17202a", soft: "#f2e7c9" },
    { display: '"League Spartan","Chonburi","Leelawadee UI",sans-serif', stage: 656, sans: '"IBM Plex Sans Thai","Leelawadee UI",sans-serif' }) + String.raw`
html${S}${S} .header{left:0;bottom:0;width:320px;height:64px;padding:0;background:${K}}
@media(min-width:721px){${S} .header{--hdr-ink:#fff;--hdr-muted:#e8ddc3}}
${S} .header .brand{gap:0}
${S} .header .mark{width:64px;height:64px;border-radius:0;background:${R};color:#fff}
${S} .brand-text{padding-left:16px}
${S} .brand-text strong{font:700 15px/1.3 var(--sans)}
${S} .brand-text span{font-size:13px}
${S} h1{font-size:86px;font-weight:400}
${S} h2{font-size:46px;font-weight:400}
${S} h3{font-size:25px;font-weight:400}
${S} p{font-size:17px}
${S} .r{background:${R};color:#fff}${S} .b{background:${B};color:#fff}${S} .y{background:${Y};color:${K}}${S} .k{background:${K};color:#fff}${S} .w0{background:${W};color:${K}}
${S} .en{font:800 15px/1.3 "League Spartan","IBM Plex Sans Thai",sans-serif;letter-spacing:.08em}
@keyframes bhGrow{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active .grow[data-animate]{animation-name:bhGrow}

/* 1 · three forms interlock; the title stands on the yellow column */
${S} .c1-y{left:0;top:0;width:470px;height:656px;padding:64px 0 0 56px}
${S} .c1-art{left:470px;top:0;width:810px;height:656px}
${S} .c1-lead{left:56px;top:452px;width:360px;font-size:19px;line-height:1.6}
/* 2 · three equal strips, one 260px form each */
${S} .t2{left:0;top:0;width:1280px;height:150px;padding:44px 56px 0}
${S} .strip{top:150px;width:427px;height:506px;padding:304px 40px 0 56px}
${S} .strip svg{position:absolute;left:56px;top:28px;width:250px;height:250px}
/* 3 · 45 degree poster; the words stay upright */
${S} .diag{left:0;top:0;width:1280px;height:656px;overflow:hidden}
${S} .d-title{left:56px;top:52px;width:480px}
${S} .d-note{width:270px;padding:18px 20px}
/* 4 · woven chart */
${S} .weave{left:0;top:0;width:800px;height:656px;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(6,1fr);background:${P}}
${S} .weave i{display:block}
${S} .weave i:nth-child(odd){margin:14px 0}${S} .weave i:nth-child(even){margin:0 14px}
${S} .w-side{left:848px;top:48px;width:384px}
${S} .key{list-style:none;margin:26px 0 0;padding:0}
${S} .key li{display:grid;grid-template-columns:34px 1fr auto;gap:14px;align-items:center;padding:13px 0;border-top:3px solid ${K};font-size:17px}
${S} .key i{width:34px;height:34px}${S} .key b{font:800 30px/1.3 "League Spartan","IBM Plex Sans Thai",sans-serif}
/* 5 · rings: learn from the outside in */
${S} .rings5{left:-150px;top:0;width:656px;height:656px}
${S} .ring-l{width:480px;left:642px;padding-left:64px}
${S} .ring-l::before{content:"";position:absolute;left:0;top:8px;width:40px;height:40px;border-radius:50%;background:var(--c)}
/* 6 · lamp from primitives */
${S} .lamp{left:420px;top:0;width:470px;height:656px}
${S} .part{width:300px;padding-top:12px;border-top:4px solid ${K}}
/* 7 · timetable drawn in thick bars */
${S} .bar7{height:74px;padding:0 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:17px;font-weight:600}
${S} .hour{top:204px;font:800 17px/1.3 "League Spartan","IBM Plex Sans Thai",sans-serif;border-left:3px solid ${K};height:452px;padding-left:8px}
/* 8 · one quarter circle */
${S} .q8{right:0;top:0;width:700px;height:656px;border-radius:0 0 0 656px}
${S} .q8-t{right:56px;top:72px;width:470px}
${S} .c8{left:56px;top:92px;width:440px}${S} .c8 .en{margin-bottom:10px}

@media(max-width:720px){
  ${S} .header .mark{width:44px;height:44px}
  ${S} h1{font-size:54px}${S} h2{font-size:33px}
  ${S} .c1-y{order:-2;height:auto;padding:34px 22px 28px}${S} .c1-art,${S} .lamp,${S} .rings5{height:340px;padding:0;overflow:hidden}
  ${S} .strip{height:auto;padding:206px 22px 26px}${S} .strip svg{left:22px;top:24px;width:166px;height:166px}
  ${S} .t2{height:auto}
  ${S} .content>.diag{position:absolute!important;inset:0!important;height:100%;padding:0;opacity:.14}
  ${S} .d-note{margin:0 22px 14px}
  ${S} .weave{height:300px;padding:0;order:2}
  ${S} .content>.ring-l{margin:0 22px;padding:12px 0 12px 60px}${S} .ring-l::before{top:16px}
  ${S} .lamp-bg{display:none}${S} .lamp{background:${Y}}
  ${S} .content>.part{margin:0 22px 18px;padding:12px 0 0}
  ${S} .hour{display:none}${S} .bar7{height:auto;padding:16px 22px;margin:0 0 6px}
  ${S} .q8{display:none}${S} .q8-t{order:-1;background:${R};border-radius:0 0 0 160px;padding:26px 22px 34px 64px!important;font-size:44px!important}
}
`,
  slides: [
    s(1, "", "เปิดภาคเรียน", `
<div class="c1-y y"><h1 data-words>รูปทรง<br>คือภาษา</h1></div>
<svg class="d c1-art grow" data-animate viewBox="0 0 810 656" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="810" height="720" fill="${P}"/><circle cx="330" cy="330" r="290" fill="${R}"/><path d="M330 40 810 720H120z" fill="${B}"/><path d="M330 40a290 290 0 0 1 208 492L330 180 178 577a290 290 0 0 1 152-537z" fill="${R}"/><rect x="450" y="360" width="250" height="250" fill="${Y}"/><path d="M450 360h162l88 125v125H450z" fill="${K}"/><circle cx="700" cy="130" r="58" fill="${K}"/></svg>
<p class="c1-lead" data-animate>เวิร์กช็อปออกแบบพื้นฐาน 12 สัปดาห์ สำหรับคนที่อยากคิดด้วยมือก่อนเปิดคอมพิวเตอร์</p>`),
    s(2, "", "สามรูปทรง", `
<h2 class="t2" data-words>เริ่มจากรูปที่ทุกคนวาดได้</h2>
<div class="strip y" style="left:0" data-animate><svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill="${B}"/></svg><h3>วงกลม · เคลื่อนที่</h3><p>ไม่มีด้านไหนสำคัญกว่ากัน จึงใช้กับสิ่งที่หมุนและเริ่มใหม่ได้</p></div>
<div class="strip r" style="left:427px" data-animate><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .3 10 10H0z" fill="${Y}"/></svg><h3>สามเหลี่ยม · ชี้ทาง</h3><p>ปลายแหลมพาสายตาไปทางเดียว ใช้เมื่อต้องการให้คนตัดสินใจ</p></div>
<div class="strip b" style="left:854px;width:426px" data-animate><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M0 0h10v10H0z" fill="${R}"/></svg><h3>สี่เหลี่ยม · รับน้ำหนัก</h3><p>วางซ้อนกันได้และไม่ล้ม ใช้เก็บข้อมูลที่ต้องอ่านซ้ำ</p></div>`),
    s(3, "", "โปสเตอร์ประจำภาค", `
<svg class="d diag" viewBox="0 0 1280 656" aria-hidden="true"><g transform="translate(640 360) rotate(-45)"><rect x="-900" y="-60" width="1500" height="150" fill="${R}"/><rect x="-420" y="120" width="1500" height="44" fill="${K}"/><rect x="-100" y="196" width="1100" height="110" fill="${Y}"/><rect x="60" y="-190" width="900" height="70" fill="${B}"/><circle cx="330" cy="15" r="170" fill="${B}"/><circle cx="330" cy="15" r="86" fill="${P}"/></g></svg>
<h2 class="d-title" data-words>ทุกชิ้นงาน<br>ต้องมีเหตุผล</h2>
<div class="d-note w0" style="left:56px;top:258px" data-animate><h3>ตัดออกก่อน</h3><p>ถ้าลบแล้วความหมายยังอยู่ แปลว่าไม่ต้องมี</p></div>
<div class="d-note k" style="left:640px;top:492px" data-animate><h3>วัสดุพูดเอง</h3><p>ไม้ให้เห็นลาย เหล็กให้เห็นรอยเชื่อม</p></div>
<div class="d-note w0" style="left:954px;top:300px" data-animate><h3>ทำซ้ำได้</h3><p>คนอื่นต้องสร้างตามแบบแล้วได้ผลเท่ากัน</p></div>`),
    s(4, "", "ชั่วโมงเรียน", `
<div class="weave grow" data-animate role="img" aria-label="ผังทอ 60 ช่อง แทน 60 ชั่วโมง ลงมือทำ 24 วิจารณ์งาน 18 ทฤษฎี 12 นำเสนอ 6">${cells.map((c) => `<i class="${c}"></i>`).join("")}</div>
<div class="w-side"><h2 data-words>60 ชั่วโมง<br>ทอเป็นผืนเดียว</h2><ul class="key" data-animate><li><i class="r"></i>ลงมือทำในโรงงาน<b>24</b></li><li><i class="b"></i>วิจารณ์งานร่วมกัน<b>18</b></li><li><i class="y"></i>ทฤษฎีสีและวัสดุ<b>12</b></li><li><i class="k"></i>นำเสนอต่อผู้ใช้จริง<b>6</b></li></ul></div>`),
    s(5, "", "เส้นทางเรียน", `
<svg class="d rings5 grow" data-animate viewBox="0 0 860 860" aria-hidden="true"><circle cx="430" cy="430" r="430" fill="${Y}"/><circle cx="430" cy="430" r="325" fill="${R}"/><circle cx="430" cy="430" r="220" fill="${B}"/><circle cx="430" cy="430" r="112" fill="${W}"/><circle cx="430" cy="430" r="26" fill="${K}"/><path d="M430 430h430" stroke="${K}" stroke-width="6"/></svg>
<h2 style="left:642px;top:48px;width:500px" data-words>เดินจากวงนอก<br>เข้าหาแกน</h2>
<div class="ring-l" style="top:222px;--c:${Y}" data-animate><h3>สัปดาห์ 1–3 · วัสดุ</h3><p>จับ ตัด พับ และจดว่าอะไรรับแรงได้</p></div>
<div class="ring-l" style="top:326px;--c:${R}" data-animate><h3>สัปดาห์ 4–7 · รูปทรง</h3><p>สร้างของใช้หนึ่งชิ้นจากรูปทรงพื้นฐาน</p></div>
<div class="ring-l" style="top:430px;--c:${B}" data-animate><h3>สัปดาห์ 8–10 · ผู้ใช้</h3><p>ให้คนอื่นใช้งานจริง แล้วแก้สามรอบ</p></div>
<div class="ring-l" style="top:534px;--c:${K}" data-animate><h3>สัปดาห์ 11–12 · แกน</h3><p>อธิบายงานทั้งหมดด้วยประโยคเดียว</p></div>`),
    s(6, "", "ชิ้นงานตัวอย่าง", `
<div class="y lamp-bg" style="left:420px;top:0;width:470px;height:656px" aria-hidden="true"></div>
<svg class="d lamp grow" data-animate viewBox="0 0 470 656" role="img" aria-label="โคมตั้งโต๊ะประกอบจากครึ่งวงกลม แท่ง และจาน"><path d="M75 260a160 160 0 0 1 320 0z" fill="${R}"/><circle cx="235" cy="278" r="42" fill="${W}"/><rect x="222" y="300" width="26" height="230" fill="${K}"/><rect x="115" y="530" width="240" height="40" fill="${B}"/><path d="M300 260v120" stroke="${K}" stroke-width="4"/><circle cx="300" cy="392" r="13" fill="${R}"/></svg>
<h2 style="left:56px;top:52px;width:340px" data-words>โคมหนึ่งดวง<br>สี่ชิ้นส่วน</h2>
<div class="part" style="left:56px;top:236px" data-animate><h3>ครึ่งวงกลม</h3><p>ฝาครอบเหล็กพ่นสี บังแสงไม่ให้แยงตา</p></div>
<div class="part" style="left:56px;top:420px" data-animate><h3>แท่งตรง</h3><p>ท่อเดียวรับน้ำหนักและซ่อนสายไฟ</p></div>
<div class="part" style="left:924px;top:236px" data-animate><h3>ทรงกลม</h3><p>หลอดแก้วขุ่น กระจายแสงเท่ากันทุกด้าน</p></div>
<div class="part" style="left:924px;top:420px" data-animate><h3>จานฐาน</h3><p>หนัก 1.8 กิโลกรัม ดึงสายแล้วไม่ล้ม</p></div>`),
    s(7, "", "ตารางวันเสาร์", `
<h2 style="left:56px;top:46px;width:760px" data-words>หนึ่งวันในโรงงาน</h2><p style="left:56px;top:122px;width:640px" data-animate>เริ่ม 9 โมง เลิก 5 โมงเย็น พักเที่ยงพร้อมกันทุกกลุ่ม</p>
${["9:00", "11:00", "13:00", "15:00", "17:00"].map((h, i) => `<div class="hour" aria-hidden="true" style="left:${56 + i * 280}px">${h}</div>`).join("")}
<div class="bar7 r" style="left:56px;top:246px;width:420px" data-animate><span>ตัดและประกอบ</span><span>3 ชม.</span></div>
<div class="bar7 y" style="left:476px;top:328px;width:140px" data-animate><span>พักเที่ยง</span></div>
<div class="bar7 b" style="left:616px;top:410px;width:350px" data-animate><span>ทดลองกับผู้ใช้</span><span>2.5 ชม.</span></div>
<div class="bar7 k" style="left:966px;top:492px;width:210px" data-animate><span>วิจารณ์งาน</span></div>
<div class="bar7 w0" style="left:56px;top:574px;width:1120px" data-animate><span>ครูช่างประจำโรงงานอยู่ตลอดวัน</span><span>8 ชม.</span></div>`),
    s(8, "", "สมัครเรียน", `
<div class="q8 r grow" data-animate></div>
<h2 class="q8-t" style="font-size:64px;color:#fff" data-words>เริ่มจาก<br>เส้นแรก<br>ของคุณ</h2>
<div class="c8" data-animate><p class="en">OPEN STUDIO</p><h3 style="font-size:32px">เปิดบ้านวันเสาร์ที่ 16 มกราคม 2570</h3><p style="margin-top:14px">รับ 24 คนต่อรุ่น ค่าเรียน 9,600 บาท รวมวัสดุทุกชิ้น</p></div>
<div class="c8" style="top:392px" data-animate><h3>นำมาแค่สองอย่าง</h3><p style="margin-top:8px">ดินสอหนึ่งแท่ง กับของใช้ในบ้านที่คุณอยากออกแบบใหม่</p></div>`),
  ].join("\n"),
};
