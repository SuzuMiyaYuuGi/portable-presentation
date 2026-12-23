// Fireworks Night — drawing plan written before implementation.
//
// Shared world (all 1280×720, stage 660): #070b1e night sky with 120 small stars, lit smoke,
// far blue skyline at y=360..540, mid temple roofs / bridge / towers with warm windows,
// near crowd silhouette at y=590..680, and a dark river from y=560 to 720. Every scene has
// cool sky light, warm city/burst light and dark foreground, with 40+ loop-drawn parts.
// Motion is canvas-only: drifting smoke, open/fade bursts, ember fall, water shimmer, glow pulse.
// At live.still() and light motion every burst is frozen fully open; only ambient shapes remain.
//
// 1 COVER — huge 600px / 565px / 490px peony bursts at (230,190), (720,160), (1030,290),
//    overlapping behind an 108px two-line title in a quiet centre-left pocket. Tail arcs run
//    down to three barges; 220 lit windows, 96 reflection strokes and 52 crowd shapes.
// 2 KINDS — five 220×220px open specimen panels across x=40..1240: peony, willow, ring,
//    palm and crossette; 150–190 trails each, real relative spread, labels at y=462.
// 3 PLAY — 300–619px chosen burst at a tap target, launch tail rising from barge at (640,607),
//    three 52px shell buttons at x=820..1180,y=540; three number lines at left y=286..560.
//    Big ring/peony resizes from 380..520px, smoke cloud and water reflection follow.
// 4 SCORE — full-width 8-minute scale x=70..1210 at y=402; four barge lanes y=268..350,
//    note heads 28px and 82px bars in six colours, a 5px playhead, 64 tick/light details.
// 5 SPOTS — oblique promenade x=36..1244,y=250..600, five 52px pin buttons at actual river
//    bends, view cones 180–360px, one highlighted 400px burst; info line y=250 updates.
// 6 SAFETY — three concentric half-circles r=150/250/350px centred (760,568), 22 crowd
//    figures, 4 barges, wind arrows; 21px/48px data labels in the calm left column.
// 7 SALTS — six exactly 180px-high layered flames on 92px lab jars at x=110..1170,y=390;
//    150 smoke wisps, glass glints and six wavelength labels; flame base y=390, top y=210.
// 8 CLOSE — 400px spent burst ring at (840,270), 82px last ember with 250px falling trail
//    and 310px water reflection; three distant boats; title in calm left-lower region.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "fireworks", S = `[data-style="${id}"]`;
const BG = "#070b1e", MID = "#131a3f", RED = "#ff5a5f", GOLD = "#ffd166", CYAN = "#4cc9f0", INK = "#f8f4ff", MU = "#b9c1e7";
const N = 8;
const mark = `<span aria-hidden="true">F</span>`;
const s = (n, section, body, cls = "") => slide({
  cls: `fw fw-${n} ${cls}`, mark, brand: "คืนพลุริมน้ำ", section,
  foot: "เรื่องและตัวเลขสมมุติ · เทศกาลริมน้ำ", n, total: N,
  back: `<canvas class="fw-cv" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

const slides = [
  s(1, "เทศกาลกลางคืน", `
    <div class="fw-cover-title"><span class="fw-en">RIVER NIGHT</span><h1 data-words>คืนพลุ<br>ริมน้ำ</h1><p data-animate>หกสีเหนือน้ำ หนึ่งฤดูร้อนของตลาดริมฝั่ง และความจำที่ทุกคนเงยหน้าไปพร้อมกัน</p></div>`),
  s(2, "ห้าแบบบนฟ้า", `
    <div class="fw-title"><h2 data-words>ห้าแบบ ห้าจังหวะบนฟ้า</h2></div>
    <p class="fw-kind k0" data-animate><strong>พีโอนี</strong><span>กลมสม่ำเสมอ</span></p>
    <p class="fw-kind k1" data-animate><strong>วิลโลว์</strong><span>หางร่วงยาว</span></p>
    <p class="fw-kind k2" data-animate><strong>วงแหวน</strong><span>ขอบคมชัด</span></p>
    <p class="fw-kind k3" data-animate><strong>ปาล์ม</strong><span>กิ่งแผ่กว้าง</span></p>
    <p class="fw-kind k4" data-animate><strong>ครอสเซตต์</strong><span>แตกซ้อนสี่ทาง</span></p>`),
  s(3, "ลองยิงหนึ่งนัด", `
    <div class="fw-title fw-title-right"><h2 data-words>หนึ่งนัด<br>เห็นทั้งจังหวะและงบ</h2><p>แต่ละชนิดให้เวลาและรูปทรงต่างกัน จุดเปิดบนฟ้าก็ย้ายตามจังหวะของชุดนั้น</p></div>
    <div class="fw-metric m1"><span>เวลาต่อลูก</span><b class="fw-val" id="fwTime">2.4</b><small>วินาที</small></div>
    <div class="fw-metric m2"><span>จำนวนในชุด</span><b class="fw-val" id="fwShells">18</b><small>ลูก</small></div>
    <div class="fw-metric m3"><span>งบทั้งชุด</span><b class="fw-val" id="fwBudget">7,560</b><small>หน่วยสมมุติ</small></div>
    <button class="fw-aim" id="fwAim" type="button" aria-label="เปิดพลุกลางท้องฟ้า"></button>
    <div class="fw-pick" id="fwPick" aria-label="รูปแบบพลุ">
      <button type="button"><strong>พีโอนี</strong><span>กลม</span></button>
      <button type="button"><strong>วิลโลว์</strong><span>ร่วง</span></button>
      <button type="button"><strong>ครอส</strong><span>แตกซ้อน</span></button>
    </div>`),
  s(4, "ผังการยิง", `
    <div class="fw-title"><h2 data-words>แกนเวลาสี่เรือ หนึ่งแปดนาที</h2><p>แต่ละแถบคือช่วงยิงของเรือหนึ่งลำ สีเดียวกันใช้รูปแบบพลุเดียวกัน</p></div>
    <div class="fw-total" data-animate><strong>4</strong><span>ลำ</span><strong>36</strong><span>นัด</span><strong>8:00</strong><span>นาที</span></div>`),
  s(5, "ห้าจุดริมน้ำ", `
    <div class="fw-title"><h2 data-words>ห้าจุด<br>หนึ่งแนวสายตา</h2></div>
    <div class="fw-spotinfo" aria-live="polite"><span>จุดชม</span><strong id="fwSpotName">ท่าเรือเก่า</strong><b id="fwSpotDist">280 ม.</b><p id="fwSpotView">มุมกว้าง 62 องศา</p><p id="fwSpotNote">เห็นสะพานและเงาพลุลงน้ำ</p></div>
    <div class="fw-spots" id="fwSpots" aria-label="จุดชมพลุ">
      <button class="sp0" type="button" aria-label="จุดชม 1 ท่าเรือเก่า"><span>01</span></button>
      <button class="sp1" type="button" aria-label="จุดชม 2 ระเบียงตลาด"><span>02</span></button>
      <button class="sp2" type="button" aria-label="จุดชม 3 สะพานเหล็ก"><span>03</span></button>
      <button class="sp3" type="button" aria-label="จุดชม 4 ลานวัด"><span>04</span></button>
      <button class="sp4" type="button" aria-label="จุดชม 5 สวนปลายคลอง"><span>05</span></button>
    </div>`),
  s(6, "ระยะกันชน", `
    <div class="fw-title"><h2 data-words>เว้นที่ให้ประกายร่วง</h2><p>ผังตัวอย่างแยกวงเรือออกจากแนวผู้ชมเป็นสามชั้น เพื่อให้ภาพกับตัวเลขพูดเรื่องเดียวกัน</p></div>
    <div class="fw-safe-stats">
      <p><b>150 ม.</b><span>วงใน · ควันและสะเก็ด</span></p>
      <p><b>250 ม.</b><span>วงกลาง · แนวเรือและสายจอด</span></p>
      <p><b>350 ม.</b><span>ขอบนอก · แนวชมริมน้ำ</span></p>
    </div>`),
  s(7, "สีจากเกลือ", `
    <div class="fw-title fw-center"><h2 data-words>โลหะในเปลวไฟ หกสีที่มองเห็น</h2></div>
    <p class="fw-salt c0" data-animate><strong>SrCl₂</strong><span>แดง · 640 nm</span></p>
    <p class="fw-salt c1" data-animate><strong>BaCl₂</strong><span>เขียว · 520 nm</span></p>
    <p class="fw-salt c2" data-animate><strong>NaCl</strong><span>เหลือง · 589 nm</span></p>
    <p class="fw-salt c3" data-animate><strong>CuCl₂</strong><span>ฟ้า · 475 nm</span></p>
    <p class="fw-salt c4" data-animate><strong>CaCl₂</strong><span>ส้ม · 610 nm</span></p>
    <p class="fw-salt c5" data-animate><strong>KCl</strong><span>ม่วง · 420 nm</span></p>`),
  s(8, "จบการแสดง", `
    <div class="fw-close-title"><span class="fw-en">LAST LIGHT</span><h1 data-words>ประกายสุดท้าย<br>ยังจำได้</h1><p data-animate>ท้องฟ้ากลับเป็นสีเดิม แต่วันธรรมดาของเมืองก็มีเรื่องให้เงยหน้าอีกครั้ง ขอบคุณที่อยู่จนจบ</p></div>`)
].join("");

const css = shellCss(id, {
  a1: RED, a2: GOLD, a3: CYAN, bg0: BG, bg1: MID, ink: INK, muted: MU,
  line: "rgba(76,201,240,.32)", soft: "#202859"
}, {
  display: '"Sriracha","Kanit",sans-serif', stage: 660,
  sans: '"Kanit","Leelawadee UI",sans-serif'
}) + String.raw`
${S} .slide{background:${BG};isolation:isolate;overflow:hidden}
${S} .fw-cv{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0}
${S} .content{z-index:1}
${S} :is(h1,h2){font-family:"Sriracha","Kanit",sans-serif;font-weight:400;line-height:1.34;text-shadow:0 2px 18px ${BG},0 0 34px rgba(7,11,30,.88)}
${S} h1{font-size:108px;line-height:1.08}${S} h2{font-size:52px}
${S} .fw-close-title h1{font-size:88px;line-height:1.1}
${S} p{font-size:19px;line-height:1.55;font-weight:400}
${S} .fw-en{display:block;margin-bottom:16px;font:400 26px/1.3 "Monoton";letter-spacing:.12em;color:#e9fbff;text-shadow:0 0 18px rgba(76,201,240,.55)}
${S} strong{font-weight:600}
html${S}${S} .header{left:56px;top:28px;height:44px;color:${INK};text-shadow:0 1px 10px ${BG}}
${S} .header .mark{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:${RED};color:${BG};font:600 17px/1 "Monoton";box-shadow:0 0 22px rgba(255,90,95,.62)}
${S} .brand-text strong{font:600 15px/1.35 "Kanit";color:${INK}}${S} .brand-text span{font-size:14px;color:#f1f4ff}
html${S}${S} .fw-1 .header .brand{padding:5px 11px;border-radius:24px;background:${BG}}
html${S}${S} .footer{right:0;bottom:0;height:60px;padding:0 38px;background:linear-gradient(180deg,rgba(7,11,30,.18),rgba(7,11,30,.94) 48%);color:${INK};font-size:14px}
${S} .footer span:first-child{color:${MU}}
@keyframes fwIn{from{opacity:0;transform:translateY(34px) scale(.97);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes fwTitleIn{from{opacity:0;transform:translateY(18px);letter-spacing:.08em}to{opacity:1;transform:none;letter-spacing:0;filter:none}}
${S} .slide.active [data-animate]{animation:fwIn .95s cubic-bezier(.2,.72,.2,1) both}
${S} .slide.active [data-words] .w{animation:fwTitleIn .8s cubic-bezier(.2,.72,.2,1) both}
${S} .fw-title{left:56px;top:86px;width:720px}
${S} .fw-title h2{max-width:720px}
${S} .fw-title p{width:620px;margin-top:16px;color:#dfe5fb}
${S} .fw-title-right{left:820px;top:86px;width:400px;text-align:right}
${S} .fw-title-right h2{max-width:400px}${S} .fw-title-right p{width:270px;margin-left:auto}
${S} .fw-center{left:140px;top:80px;width:1000px;text-align:center}${S} .fw-center h2{max-width:1000px}
${S} .fw-cover-title{left:72px;top:280px;width:580px}
${S} .fw-cover-title .fw-en{margin-bottom:18px;font-size:22px}${S} .fw-cover-title h1{max-width:560px;font-size:86px;line-height:1.12}${S} .fw-cover-title p{width:500px;margin-top:14px;color:#eef1ff}
${S} .fw-2 .fw-title{left:150px;top:78px;width:980px;text-align:center}${S} .fw-2 .fw-title h2{max-width:980px}
${S} .fw-kind{top:462px;width:224px;margin:0;text-align:center;color:${INK};font-size:18px!important}
${S} .fw-kind strong{display:block;font-size:20px;color:${INK};text-shadow:0 2px 10px ${BG}}
${S} .fw-kind span{display:block;margin-top:4px;font-size:16px;color:${MU}}
${S} .fw-kind.k0{left:28px}${S} .fw-kind.k1{left:276px}${S} .fw-kind.k2{left:524px}${S} .fw-kind.k3{left:772px}${S} .fw-kind.k4{left:1020px}
${S} .fw-metric{width:346px;color:${INK};text-shadow:0 2px 12px ${BG}}
${S} .m1{left:56px;top:275px}${S} .m2{left:56px;top:372px}${S} .m3{left:56px;top:469px}
${S} .fw-metric span{display:block;margin-bottom:8px;font-size:16px;color:${MU}}
${S} .fw-val{display:inline-block;font:600 48px/1.15 "Kanit";color:${GOLD};letter-spacing:.01em;white-space:nowrap}
${S} .fw-metric small{margin-left:9px;font-size:16px;color:${MU}}
${S} .fw-aim{left:410px;top:184px;width:390px;height:316px;padding:0;border:0;border-radius:36px;background:transparent;cursor:crosshair}
${S} .fw-aim::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border:2px solid rgba(248,244,255,.82);border-radius:50%;box-shadow:0 0 0 9px rgba(76,201,240,.12)}
${S} :is(.fw-aim,.fw-pick button,.fw-spots button):focus-visible{outline:3px solid ${INK};outline-offset:4px}
${S} .fw-pick{left:812px;top:536px;width:404px;display:flex;gap:8px;justify-content:flex-end}
${S} .fw-pick button{min-width:112px;height:54px;padding:6px 10px;border:1px solid rgba(248,244,255,.5);border-radius:28px;background:rgba(19,26,63,.9);color:${INK};font-family:"Kanit";cursor:pointer}
${S} .fw-pick button strong{display:block;font-size:17px;font-weight:600}${S} .fw-pick button span{display:block;font-size:14px;color:${MU}}
${S} .fw-pick button[aria-pressed=true]{background:${RED};border-color:${INK};color:${BG};box-shadow:0 0 24px rgba(255,90,95,.52)}${S} .fw-pick button[aria-pressed=true] span{color:#2c0d1c}
${S} .fw-4 .fw-title{top:92px;width:760px}${S} .fw-4 .fw-title h2{font-size:50px}${S} .fw-4 .fw-title p{width:650px}
${S} .fw-total{right:56px;top:94px;width:360px;text-align:right;color:${INK};font-size:16px}
${S} .fw-5 .fw-title{width:350px}${S} .fw-5 .fw-title h2{max-width:350px}
${S} .fw-total strong{display:inline-block;font:600 42px/1.15 "Kanit";color:${GOLD};margin-left:14px;white-space:nowrap}
${S} .fw-total span{display:inline-block;margin-left:5px;color:${MU}}
${S} .fw-spotinfo{left:56px;top:238px;width:285px;color:${INK};text-shadow:0 2px 12px ${BG}}
${S} .fw-spotinfo>span{display:block;margin-bottom:8px;font-size:15px;color:${CYAN}}
${S} .fw-spotinfo strong{display:block;margin-top:2px;font:400 34px/1.3 "Sriracha";color:${INK}}
${S} .fw-spotinfo b{display:block;margin-top:16px;font:600 48px/1.15 "Kanit";color:${GOLD};white-space:nowrap}
${S} .fw-spotinfo p{margin-top:8px;font-size:18px;width:270px}
${S} .fw-spots{left:340px;top:0;width:880px;height:660px}
${S} .fw-spots button{position:absolute;width:52px;height:52px;padding:0;border:2px solid ${INK};border-radius:50%;background:${MID};color:${INK};font:600 18px/1 "Kanit";box-shadow:0 0 0 7px rgba(76,201,240,.2),0 10px 20px rgba(0,0,0,.35);cursor:pointer}
${S} .fw-spots button[aria-pressed=true]{background:${GOLD};color:${BG};box-shadow:0 0 0 9px rgba(255,209,102,.24),0 0 28px rgba(255,209,102,.75)}
${S} .fw-spots .sp0{left:30px;top:398px}${S} .fw-spots .sp1{left:218px;top:443px}${S} .fw-spots .sp2{left:407px;top:466px}${S} .fw-spots .sp3{left:597px;top:423px}${S} .fw-spots .sp4{left:764px;top:351px}
${S} .fw-6 .fw-title{top:94px;width:330px}${S} .fw-6 .fw-title h2{font-size:50px}${S} .fw-6 .fw-title p{width:310px}
${S} .fw-safe-stats{left:56px;top:348px;width:310px;display:grid;gap:16px;color:${INK};text-shadow:0 2px 12px ${BG}}
${S} .fw-safe-stats p{display:grid;grid-template-columns:112px 1fr;gap:12px;align-items:baseline;margin:0}
${S} .fw-safe-stats b{font:600 34px/1.2 "Kanit";color:${GOLD};white-space:nowrap}${S} .fw-safe-stats span{font-size:17px;color:#e5eaff;line-height:1.4}
${S} .fw-salt{top:492px;width:190px;text-align:center;color:${INK};font-size:17px!important}
${S} .fw-salt strong{display:block;font:600 24px/1.25 "Kanit";color:${INK};text-shadow:0 2px 12px ${BG}}
${S} .fw-salt span{display:block;margin-top:3px;font-size:16px;color:${MU}}
${S} .fw-salt.c0{left:15px}${S} .fw-salt.c1{left:228px}${S} .fw-salt.c2{left:441px}${S} .fw-salt.c3{left:654px}${S} .fw-salt.c4{left:867px}${S} .fw-salt.c5{left:1080px}
${S} .fw-close-title{left:72px;top:84px;width:520px}
${S} .fw-close-title h1{max-width:510px}${S} .fw-close-title p{width:430px;margin-top:18px;color:#e9edff}
@media(max-width:720px){
  ${S} .fw-cv{position:relative!important;width:100%!important;height:276px!important;z-index:0}
  ${S} .slide{padding:0!important}
  ${S} :is(h1,h2){font-size:38px!important;line-height:1.34}${S} .fw-close-title h1{font-size:37px!important}
  ${S} .fw-cover-title,.fw-title,.fw-title-right,.fw-center,.fw-spotinfo,.fw-close-title{left:auto!important;top:auto!important;width:auto!important;text-align:left!important}
  ${S} .fw-title p,.fw-title-right p,.fw-cover-title p,.fw-close-title p,.fw-spotinfo p{width:auto!important;margin-left:0!important}
  ${S} .fw-title.fw-center{text-align:center!important}
  ${S} .fw-en{font-size:19px}
  ${S} .fw-metric,.fw-total{position:relative!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;text-align:left!important}
  ${S} .fw-metric{margin-bottom:10px}
  ${S} .fw-aim{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:250px!important}
  ${S} .fw-pick{position:relative!important;left:auto!important;top:auto!important;width:auto!important;display:flex;flex-wrap:wrap;justify-content:flex-start!important}
  ${S} :is(.fw-kind,.fw-salt){position:relative!important;left:auto!important;top:auto!important;width:auto!important;margin:0!important}
  ${S} .fw-spots{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:auto!important;min-height:210px;display:flex;flex-wrap:wrap;gap:22px;padding-top:24px!important;padding-bottom:24px!important}
  ${S} .fw-spots button{position:relative!important;left:auto!important;top:auto!important}
  ${S} .fw-safe-stats{left:auto!important;top:auto!important;width:auto!important}
  ${S} .fw-safe-stats p{grid-template-columns:96px 1fr}
  html${S}${S}${S} .footer{font-size:14px;padding:12px 20px}
}
`;

export default {
  id, name: "Fireworks Night", category: "event", register: "community", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Kanit:wght@200;400;600&family=Monoton&family=Sriracha&display=swap",
  icons: [["sparkle", "fill"]],
  routing: {
    useWhen: "งานเฉลิมฉลองชุมชน เทศกาลริมน้ำ และเรื่องการร่วมมือที่ต้องเห็นภาพรวมของคืนงาน",
    fonts: "Monoton + Sriracha (display) · Kanit (body)",
    grammar: "ท้องฟ้าและทางน้ำเดียวกันเปลี่ยนมุมมองตามแผนงาน พลุคือแผนภูมิของรูปทรง เวลา งบ ระยะและสี ตัวเลขทุกตัวผูกกับภาพที่เปลี่ยนตาม",
    avoid: "เอกสารราชการ การเงินเชิงกติกา และสไลด์ที่ต้องใช้ตารางหนาแน่น"
  },
  css, slides,
  script: liveJs + String.raw`
{
  const TAU=Math.PI*2, RED='#ff5a5f', BG='#070b1e', MID='#131a3f', INK='#f8f4ff', GOLD='#ffd166', CYAN='#4cc9f0';
  const PAL=['#ff5a5f','#ffd166','#4cc9f0','#f8f4ff','#bb8cff','#62efae','#ff9c52'];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const mix=live.mix, ease=live.ease;
  const seed=initial=>{let s=initial%2147483647;return()=>{s=s*16807%2147483647;return s/2147483647}};
  const rgb={};
  PAL.forEach(h=>{rgb[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)].join(',')});
  const rng=seed(47);
  const stars=Array.from({length:120},()=>({x:rng()*1280,y:rng()*410,s:.6+rng()*1.45,p:rng()*8,a:.28+rng()*.58}));
  const blds=Array.from({length:19},(_,i)=>({x:-18+i*69+rng()*18,w:42+rng()*28,h:48+rng()*146,c:rng()}));
  const ripples=Array.from({length:38},()=>({x:rng()*1280,y:576+rng()*126,w:28+rng()*112,p:rng()*8}));
  const crowd=Array.from({length:38},()=>({x:rng()*1280,y:602+rng()*35,r:5+rng()*3,p:rng()*8}));
  const state={shell:0,launchAt:0,tx:640,ty:268,view:0};
  const shells=[
    {name:'พีโอนี',kind:'peony',time:2.4,count:18,budget:7560,r:260,col:PAL[0]},
    {name:'วิลโลว์',kind:'willow',time:3.6,count:12,budget:6240,r:260,col:PAL[1]},
    {name:'ครอสเซตต์',kind:'crossette',time:4.2,count:9,budget:5940,r:260,col:PAL[2]}
  ];
  const views=[
    {name:'ท่าเรือเก่า',dist:'280 ม.',view:'มุมกว้าง 62 องศา',note:'เห็นสะพานและเงาพลุลงน้ำ',x:396,y:424,bx:690},
    {name:'ระเบียงตลาด',dist:'190 ม.',view:'มุมแคบ 48 องศา',note:'พลุอยู่ใกล้และควันหนากว่า',x:584,y:469,bx:730},
    {name:'สะพานเหล็ก',dist:'340 ม.',view:'มุมกว้าง 70 องศา',note:'เห็นเรือทั้งสี่ลำอยู่กลางเฟรม',x:773,y:492,bx:700},
    {name:'ลานวัด',dist:'410 ม.',view:'มุมยาว 56 องศา',note:'หลังคาวัดซ้อนกับพลุสีทอง',x:963,y:449,bx:760},
    {name:'สวนปลายคลอง',dist:'520 ม.',view:'มุมไกล 52 องศา',note:'เงาสะท้อนยาวกว่าดอกพลุ',x:1130,y:377,bx:820}
  ];
  const grad=(c,y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const poly=(c,pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
  const rr=(c,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const glow=(c,x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.35,'rgba('+col+','+(a*.48)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
  const line=(c,x1,y1,x2,y2,col,a,w)=>{c.strokeStyle='rgba('+col+','+a+')';c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const qline=(c,x1,y1,cx,cy,x2,y2,col,a,w)=>{c.strokeStyle='rgba('+col+','+a+')';c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(cx,cy,x2,y2);c.stroke()};
  function sky(c,t){
    c.fillStyle=grad(c,0,620,'#050817','#14204a');c.fillRect(0,0,1280,720);
    c.fillStyle='rgba(70,95,170,.12)';c.beginPath();c.ellipse(230,430,410,115,0,0,TAU);c.fill();c.beginPath();c.ellipse(1010,398,360,105,0,0,TAU);c.fill();
    for(const s of stars){const a=s.a*(.72+.28*Math.sin(t*1.1+s.p));c.fillStyle='rgba(218,229,255,'+a+')';c.fillRect(s.x,s.y,s.s,s.s)}for(let i=0;i<24;i++){const x=(i*173+91)%1280,y=68+(i*61)%390,a=.045+.085*(.5+.5*Math.sin(t*.9+i*1.7));c.fillStyle='rgba(255,216,150,'+a+')';c.fillRect(x+Math.sin(t*.42+i)*3,y,1.4,3.2+(i%3))}
  }
  function temple(c,x,y,s,col){
    c.fillStyle=col;
    c.fillRect(x-36*s,y-36*s,72*s,36*s);
    for(let i=0;i<3;i++){const w=(44-i*8)*s,h=17*s,yy=y-(34+i*19)*s;c.beginPath();c.moveTo(x-w,yy);c.quadraticCurveTo(x-w*.55,yy-h,x,yy-h*1.4);c.quadraticCurveTo(x+w*.55,yy-h,x+w,yy);c.closePath();c.fill();c.fillRect(x-(w-8*s),yy,2*w-16*s,11*s)}
    c.fillRect(x-2*s,y-113*s,4*s,29*s);
  }
  function bridge(c,y){
    c.strokeStyle='rgba(17,25,61,.98)';c.lineWidth=13;c.beginPath();c.moveTo(404,y+16);c.quadraticCurveTo(730,y-30,1054,y+16);c.stroke();
    c.lineWidth=3;c.strokeStyle='rgba(68,88,142,.72)';c.beginPath();c.moveTo(410,y-8);c.quadraticCurveTo(730,y-67,1048,y-8);c.stroke();
    for(const x of [486,730,974]){c.fillStyle='#101939';c.fillRect(x-8,y-59,16,65);c.fillStyle='#ffd166';c.fillRect(x-3,y-72,6,6);line(c,x,y-58,x-70,y+8,'42,54,104',.52,2);line(c,x,y-58,x+70,y+8,'42,54,104',.52,2)}
    for(let i=0;i<13;i++){const x=428+i*50;c.fillStyle='rgba(255,209,102,.72)';c.beginPath();c.arc(x,y-8,2.2,0,TAU);c.fill()}
  }
  function city(c,t,flashX=640,flashCol=GOLD,o={}){
    const hy=o.hy||520, shift=o.shift||0;
    c.fillStyle='#08102a';c.beginPath();c.moveTo(0,hy);c.lineTo(0,hy-32);for(let i=0;i<=12;i++){const x=i*112,y=hy-46-24*Math.sin(i*1.17+.7);c.quadraticCurveTo(x-52,y-18,x,y)}c.lineTo(1280,hy);c.closePath();c.fill();
    for(const b of blds){const x=b.x+shift,y=hy-b.h;c.fillStyle='#0d1737';c.fillRect(x,y,b.w,b.h+35);c.fillStyle='rgba(69,91,152,.24)';c.fillRect(x+b.w-5,y,5,b.h+35);
      const cols=Math.max(2,Math.floor(b.w/15)),rows=Math.max(3,Math.floor(b.h/19));
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const wx=x+8+i*(b.w-13)/cols,wy=y+11+j*18,on=Math.sin((i+1)*12.3+(j+1)*7.1+b.c*31)>.1;
        const near=Math.max(0,1-Math.abs(wx-flashX)/340), a=on?.24+.48*Math.sin(t*.55+b.c*9+i*j)**2+.28*near:0;if(a>0){c.fillStyle='rgba(255,205,109,'+Math.min(.95,a)+')';c.fillRect(wx,wy,5,7)}}
    }
    temple(c,274+shift,hy-12,.92,'#111c42');temple(c,905+shift,hy-5,.8,'#121d45');
    bridge(c,hy-28);
    for(const x of [654,706,760]){c.fillStyle='#0d1737';c.fillRect(x,hy-186-(x-654)*.2,48,150);c.fillStyle='rgba(255,209,102,.76)';for(let i=0;i<3;i++)c.fillRect(x+10+i*11,hy-164,5,7)}
    c.fillStyle=grad(c,hy+28,720,'#0b1940','#050916');c.beginPath();c.moveTo(0,hy+36);c.quadraticCurveTo(640,hy+84,1280,hy+30);c.lineTo(1280,720);c.lineTo(0,720);c.closePath();c.fill();
    for(const r of ripples){const yy=Math.max(r.y,hy+48);const a=.08+.12*(.5+.5*Math.sin(t*1.2+r.p));c.fillStyle='rgba(78,156,214,'+a+')';c.fillRect(r.x,yy,r.w,1.2)}
    for(const p of crowd){const y=Math.max(p.y,hy+78),r=p.r;c.fillStyle='rgba(3,6,18,.94)';c.beginPath();c.arc(p.x,y-r*2.8,r,0,TAU);c.fill();c.beginPath();c.ellipse(p.x,y-r*.8,r*2,r*2.5,0,Math.PI,TAU);c.fill();c.fillRect(p.x-r*2,y-r*.8,r*4,r*3.2)}
    for(let i=0;i<16;i++){const x=30+i*82,y=hy+43;c.fillStyle='rgba(5,8,22,.92)';c.fillRect(x,y,5,28);c.fillStyle='rgba(255,209,102,'+(.35+.25*Math.sin(t*.8+i))+')';c.beginPath();c.arc(x+2.5,y-5,4,0,TAU);c.fill();glow(c,x+2.5,y-5,22,rgb[GOLD],.05)}
  }
  function litSmoke(c,x,y,r,col,age,t,seedv=5){
    if(age<.25)return;const R=seed(seedv),a=Math.min(1,age)*.52;c.save();c.globalCompositeOperation='source-over';
    for(let i=0;i<11;i++){const ang=R()*TAU,rr=r*(.1+R()*.68),px=x+Math.cos(ang)*rr+Math.sin(t*.3+R()*7)*8,py=y+Math.sin(ang)*rr*.62+Math.cos(t*.26+R()*5)*6,rad=r*(.12+R()*.23);const g=c.createRadialGradient(px,py,0,px,py,rad);g.addColorStop(0,'rgba('+col+','+(a*.16)+')');g.addColorStop(.42,'rgba(91,98,130,'+(a*.1)+')');g.addColorStop(1,'rgba(38,43,70,0)');c.fillStyle=g;c.beginPath();c.arc(px,py,rad,0,TAU);c.fill()}
    c.restore();
  }
  function burst(c,x,y,r,kind,col,age,t,opt={}){
    if(r<=0)return;const R=seed(opt.seed||Math.round(x+y+r));
    const u=clamp(age/1.65,0,1),show=clamp(age/.24,0,1),fade=age>6.2?clamp(1-(age-6.2)/2.2,0,1):1,alpha=(opt.alpha??1)*show*fade;
    if(alpha<=0)return;const cr=rgb[col]||rgb[GOLD],count=opt.count||175,reach=Math.max(1,r*u),trail=r*(kind==='willow'?.52:.24);
    litSmoke(c,x,y,r,cr,u,t,opt.seed||19);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;c.lineCap='round';
    if(kind==='peony'){
      for(let i=0;i<count;i++){const a=R()*TAU,rr=reach*(.42+.58*Math.sqrt(R())),sx=x+Math.cos(a)*rr*(.58+R()*.12),sy=y+Math.sin(a)*rr*(.58+R()*.12),ex=x+Math.cos(a)*(rr+trail*(.3+R()*.7)),ey=y+Math.sin(a)*(rr+trail*(.3+R()*.7))+(R()-.5)*8;qline(c,sx,sy,x+Math.cos(a+.04)*rr,y+Math.sin(a+.04)*rr,ex,ey,cr,.26+R()*.48,1.2+R()*1.5);if(i%4===0){c.fillStyle='rgba(255,245,222,'+(.48+R()*.45)+')';c.beginPath();c.arc(ex,ey,1+R()*1.7,0,TAU);c.fill()}}
    }else if(kind==='willow'){
      for(let i=0;i<count;i++){const a=R()*TAU,rr=reach*(.36+.64*Math.sqrt(R())),drop=r*(.28+.42*R()),sx=x+Math.cos(a)*rr*.28,sy=y+Math.sin(a)*rr*.28,ex=x+Math.cos(a)*rr,ey=y+Math.sin(a)*rr+drop;qline(c,sx,sy,x+Math.cos(a)*rr*.79,y+Math.sin(a)*rr*.79+drop*.18,ex,ey,cr,.2+R()*.44,1+R()*1.3);if(i%3===0){c.fillStyle='rgba(255,235,173,'+(.38+R()*.55)+')';c.beginPath();c.arc(ex,ey,1+R()*1.5,0,TAU);c.fill()}}
    }else if(kind==='ring'){
      for(let i=0;i<count;i++){const a=i/count*TAU+R()*.017,rr=reach*(.85+R()*.15),sx=x+Math.cos(a)*rr*.82,sy=y+Math.sin(a)*rr*.82,ex=x+Math.cos(a)*rr,ey=y+Math.sin(a)*rr;line(c,sx,sy,ex,ey,cr,.48+R()*.5,2+R()*1.8);c.fillStyle='rgba(255,250,230,'+(.6+R()*.35)+')';c.beginPath();c.arc(ex,ey,1.4+R()*1.6,0,TAU);c.fill()}
      for(let i=0;i<38;i++){const a=R()*TAU,rr=reach*(.2+.55*R());c.fillStyle='rgba('+cr+','+(.3+R()*.36)+')';c.beginPath();c.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,1+R()*1.2,0,TAU);c.fill()}
    }else if(kind==='palm'){
      for(let b=0;b<11;b++){const a=b/11*TAU+R()*.08,rr=reach*(.68+R()*.3),ex=x+Math.cos(a)*rr,ey=y+Math.sin(a)*rr;qline(c,x,y,x+Math.cos(a)*rr*.56,y+Math.sin(a)*rr*.56,ex,ey,cr,.42,3.2);
        for(let i=0;i<14;i++){const f=.48+R()*.58,px=x+Math.cos(a)*rr*f,py=y+Math.sin(a)*rr*f,side=(R()-.5)*r*.34,dx=-Math.sin(a),dy=Math.cos(a),ex2=px+dx*side+Math.cos(a)*r*.12,ey2=py+dy*side+Math.sin(a)*r*.12;qline(c,px,py,px+dx*side*.5,py+dy*side*.5,ex2,ey2,cr,.22+R()*.42,1+R()*1.2);if(i%3===0){c.fillStyle='rgba(255,244,220,'+(.5+R()*.4)+')';c.beginPath();c.arc(ex2,ey2,1.2+R()*1.4,0,TAU);c.fill()}}
      }
    }else{
      for(let a=0;a<10;a++){const ang=a/10*TAU+R()*.05,rr=reach*(.72+R()*.28),mx=x+Math.cos(ang)*rr*.53,my=y+Math.sin(ang)*rr*.53,ex=x+Math.cos(ang)*rr,ey=y+Math.sin(ang)*rr;line(c,x,y,mx,my,cr,.38,2.6);
        for(let k=0;k<4;k++){const aa=ang+[-.92,-.31,.31,.92][k];for(let j=0;j<4;j++){const f=.12+j*.12,sx=mx+Math.cos(aa)*r*f*1.4,sy=my+Math.sin(aa)*r*f*1.4,ex2=sx+Math.cos(aa)*r*(.15+R()*.11),ey2=sy+Math.sin(aa)*r*(.15+R()*.11);qline(c,sx,sy,(sx+ex2)/2+Math.cos(aa+.4)*5,(sy+ey2)/2,ex2,ey2,cr,.26+R()*.48,1+R()*1.2);if(j===3){c.fillStyle='rgba(255,250,225,'+(.5+R()*.4)+')';c.beginPath();c.arc(ex2,ey2,1.3+R()*1.2,0,TAU);c.fill()}}}
      }
    }
    const g=c.createRadialGradient(x,y,0,x,y,Math.max(1,r*.27));g.addColorStop(0,'rgba(255,255,245,'+(.88*Math.min(1,u)*fade)+')');g.addColorStop(.2,'rgba('+cr+','+(.52*Math.min(1,u)*fade)+')');g.addColorStop(1,'rgba('+cr+',0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*.27,0,TAU);c.fill();c.restore();
  }
  function reflection(c,x,y0,r,col,t,strength=1){
    const cr=rgb[col]||rgb[GOLD],R=seed(Math.round(x+r));c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<22;i++){const yy=578+i*6.1,w=(18+R()*r*.45)*(1-i*.018),xx=x+(R()-.5)*w*.65+Math.sin(t*.8+i*.7)*5,a=(.2+.38*(1-i/22))*(.62+.38*Math.sin(t*1.2+i*1.1)**2)*strength;c.fillStyle='rgba('+cr+','+Math.max(0,a)+')';c.fillRect(xx-w/2,yy,w,1.3+R()*2.1)}
    glow(c,x,592,r*.35,cr,.08*strength);c.restore();
  }
  function barge(c,x,y,scale=1,col=RED){
    c.save();c.translate(x,y);c.scale(scale,scale);c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(0,30,84,15,0,0,TAU);c.fill();
    c.fillStyle='#20294d';c.beginPath();c.moveTo(-76,0);c.lineTo(72,0);c.lineTo(52,25);c.lineTo(-55,25);c.closePath();c.fill();c.fillStyle='#39456f';c.fillRect(-62,-20,104,17);
    c.fillStyle='#111a3b';c.fillRect(-44,-52,38,32);c.fillRect(2,-42,36,22);c.fillStyle='rgba(255,209,102,.84)';c.fillRect(-35,-42,13,8);c.fillRect(12,-34,12,7);
    c.fillStyle='#080d20';c.fillRect(-66,-25,11,7);c.fillRect(-30,7,10,10);c.fillRect(-10,7,10,10);c.fillRect(50,-3,12,11);
    c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=2;c.beginPath();c.moveTo(-54,-21);c.lineTo(38,-21);c.stroke();c.fillStyle=col;c.beginPath();c.arc(-4,-26,3,0,TAU);c.fill();c.restore();
  }
  function launchTrail(c,x1,y1,x2,y2,col,t,u=1){
    const cr=rgb[col]||rgb[GOLD];c.save();c.globalCompositeOperation='lighter';const R=seed(91);
    for(let i=0;i<15;i++){const f=i/14,px=mix(x1,x2,f)+Math.sin(f*Math.PI)*36*(R()-.5),py=mix(y1,y2,f)+Math.sin(f*3)*6*(R()-.5);c.fillStyle='rgba('+cr+','+(.04+.09*(1-f))+')';c.beginPath();c.arc(px,py,3+R()*7*f,0,TAU);c.fill()}
    qline(c,x1,y1,x1+34,y2+(y1-y2)*.47,x2,y2,cr,.34,1.6);qline(c,x1,y1,x1+45,y2+(y1-y2)*.5,x2,y2,'255,250,230',.34,.7);c.restore();
  }
  function person(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.arc(x,y-s*13,s*4.1,0,TAU);c.fill();c.beginPath();c.ellipse(x,y-s*5,s*8.5,s*10,0,Math.PI,TAU);c.fill();c.fillRect(x-s*8,y-s*5,s*17,s*10)}
  function scenes1(c,t){sky(c,t);city(c,t,700,GOLD);barge(c,220,606,.74,RED);barge(c,710,618,.78,GOLD);barge(c,1050,604,.72,CYAN);
    const age=(o)=>live.still()?4:(t+o)%9;burst(c,350,72,155,'peony',RED,age(0),t,{count:160,seed:101});burst(c,760,70,180,'willow',GOLD,age(.8),t,{count:155,seed:223});burst(c,1050,245,198,'peony',CYAN,age(1.5),t,{count:150,seed:349});
    reflection(c,220,584,230,RED,t,1);reflection(c,730,584,220,GOLD,t,.9);reflection(c,1050,584,210,CYAN,t,.9);
    c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<34;i++){const x=(i*83+37)%1280,y=555+Math.sin(i*1.7)*8;c.fillRect(x,y,4,4)}}
  function scenes2(c,t){sky(c,t);city(c,t,640,CYAN,{hy:558,crowd:false});c.fillStyle=grad(c,430,536,'#121a42','#070b1e');c.fillRect(0,430,1280,106);c.fillStyle='rgba(76,201,240,.16)';c.fillRect(0,430,1280,3);c.strokeStyle='rgba(185,193,231,.13)';c.lineWidth=1;for(let i=0;i<15;i++){const x=28+i*88;c.beginPath();c.moveTo(x,444);c.lineTo(x-10,528);c.stroke()}for(let i=0;i<8;i++){const x=68+i*174;c.fillStyle='rgba(255,209,102,.74)';c.beginPath();c.arc(x,449,3.5,0,TAU);c.fill()}const data=[['peony',RED,110,1],['willow',GOLD,96,.8],['ring',CYAN,110,1],['palm','#62efae',112,.7],['crossette','#bb8cff',105,.9]];
    data.forEach((d,i)=>{const x=140+i*248,y=278,age=live.still()?4:(t+i*.35)%7.2;burst(c,x,y,d[2],d[0],d[1],age,t,{count:150,seed:400+i*37});/* */
      c.strokeStyle='rgba(248,244,255,.22)';c.lineWidth=1;c.beginPath();c.moveTo(x-116,166);c.lineTo(x-116,398);c.moveTo(x-122,166);c.lineTo(x-110,166);c.moveTo(x-122,398);c.lineTo(x-110,398);c.stroke()})}
  function scenes3(c,t){sky(c,t);city(c,t,state.tx,shells[state.shell].col);barge(c,640,607,1.05,shells[state.shell].col);
    const d=shells[state.shell],active=state.launchAt>0,age=live.still()||!active?4:(Math.max(0,performance.now()/1000-state.launchAt));
    launchTrail(c,640,574,state.tx,state.ty,d.col,t,age);
    if(active&&age<1.15&&!live.still()){const f=ease(age/1.15),x=mix(640,state.tx,f),y=mix(574,state.ty,f);burst(c,x,y,8+f*12,'ring',d.col,age+.2,t,{count:45,alpha:.9});glow(c,x,y,22,rgb[d.col],.42)}
    burst(c,state.tx,state.ty,d.r,d.kind,d.col,active?Math.max(1.25,age):4,t,{count:210,seed:710+state.shell*50});reflection(c,state.tx,584,d.r*.76,d.col,t,1.15);
    c.strokeStyle='rgba(248,244,255,.42)';c.setLineDash([5,8]);c.lineWidth=1.3;c.beginPath();c.arc(state.tx,state.ty,34,0,TAU);c.stroke();c.setLineDash([]);line(c,state.tx-46,state.ty,state.tx-23,state.ty,'248,244,255',.48,1);line(c,state.tx+23,state.ty,state.tx+46,state.ty,'248,244,255',.48,1)}
  function timeline(c,t){
    const x0=72,x1=1208,y0=300,lanes=[356,428,500,572],sched=[
      [[.2,1.5,6,RED,'peony'],[5.3,6.4,4,GOLD,'willow']],
      [[1.1,2.2,5,CYAN,'ring'],[3.0,4.2,5,GOLD,'palm']],
      [[2.0,3.1,4,RED,'crossette'],[6.1,7.2,4,CYAN,'peony']],
      [[.8,1.8,4,GOLD,'crossette'],[4.2,5.5,4,RED,'willow']]
    ];
    c.save();c.strokeStyle='rgba(185,193,231,.24)';c.lineWidth=1;
    for(let i=0;i<=8;i++){const x=mix(x0,x1,i/8);c.beginPath();c.moveTo(x,282);c.lineTo(x,606);c.stroke();c.fillStyle='rgba(248,244,255,.76)';c.font='600 18px Kanit, sans-serif';c.textAlign='center';c.fillText(i+(i===8?' นาที':''),x,270)}
    c.textAlign='left';c.font='600 19px Kanit, sans-serif';c.fillStyle=INK;for(let r=0;r<4;r++)c.fillText('เรือ '+(r+1),55,lanes[r]+23);
    sched.forEach((row,r)=>{row.forEach((b,i)=>{const xa=mix(x0,x1,b[0]/8),xb=mix(x0,x1,b[1]/8),cr=rgb[b[3]],y=lanes[r]-19;c.fillStyle='rgba('+cr+',.9)';rr(c,xa,y,xb-xa,38,14);c.fill();glow(c,(xa+xb)/2,lanes[r],72,cr,.13);c.fillStyle='#fff8ec';c.beginPath();c.arc(xa+13,lanes[r],10,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(xa+13,lanes[r],15,0,TAU);c.stroke();c.fillStyle='#0b1028';c.font='600 18px Kanit, sans-serif';c.fillText(b[2]+' นัด',xa+32,lanes[r]+7);if(i===0){c.fillStyle='rgba(248,244,255,.80)';c.font='17px Kanit, sans-serif';c.fillText(b[4],xa+4,lanes[r]-29)}})});
    const ph=live.still()?4.25:(t%8),px=mix(x0,x1,ph/8);c.strokeStyle=GOLD;c.lineWidth=4;c.beginPath();c.moveTo(px,286);c.lineTo(px,608);c.stroke();c.fillStyle=GOLD;c.beginPath();c.moveTo(px-8,278);c.lineTo(px+8,278);c.lineTo(px,293);c.closePath();c.fill();c.restore()}
  function scenes4(c,t){sky(c,t);city(c,t,820,GOLD,{hy:558});
    const age=live.still()?4:(t%7.6);burst(c,790,140,68,'ring',CYAN,age,t,{count:120,seed:801});timeline(c,t);reflection(c,790,584,130,CYAN,t,.45)}
  function viewMap(c,t){
    c.fillStyle=grad(c,0,370,'#071029','#172252');c.fillRect(0,0,1280,720);
    for(const s of stars){const a=s.a*.45*(.8+.2*Math.sin(t+s.p));c.fillStyle='rgba(218,229,255,'+a+')';c.fillRect(s.x,s.y*.62,s.s,s.s)}
    c.fillStyle='#0b1435';for(let i=0;i<13;i++){const x=i*105,h=38+Math.sin(i*1.7)*28;c.fillRect(x,304-h,82,h+70);if(i%2===0){c.fillStyle='rgba(255,209,102,.72)';for(let j=0;j<3;j++)c.fillRect(x+14+j*18,284-h,6,8);c.fillStyle='#0b1435'}}
    const bank=(x)=>418+Math.sin((x-100)/1050*Math.PI)*62-30*Math.sin((x-80)/260);
    c.fillStyle='#1b214d';c.beginPath();c.moveTo(0,365);for(let x=0;x<=1280;x+=20)c.lineTo(x,bank(x)-26);for(let x=1280;x>=0;x-=20)c.lineTo(x,bank(x)+25);c.closePath();c.fill();
    c.fillStyle=grad(c,340,720,'#0c214c','#06102a');c.beginPath();c.moveTo(0,390);for(let x=0;x<=1280;x+=20)c.lineTo(x,bank(x)+23);c.lineTo(1280,720);c.lineTo(0,720);c.closePath();c.fill();
    c.strokeStyle='rgba(97,143,214,.28)';c.lineWidth=2;c.beginPath();for(let x=0;x<=1280;x+=16){const y=bank(x)+46+Math.sin(x*.025+t*.5)*10;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
    for(let i=0;i<18;i++){const x=25+i*74,y=bank(x)-20;c.fillStyle='#080e25';c.fillRect(x,y-37,4,37);c.fillStyle='rgba(255,209,102,.86)';c.beginPath();c.arc(x+2,y-42,4.5,0,TAU);c.fill();glow(c,x+2,y-42,24,rgb[GOLD],.08)}for(let i=0;i<7;i++){const x=150+i*158,y=bank(x)+98+Math.sin(i*1.8+t*.35)*9;c.strokeStyle='rgba(157,207,242,'+(.12+.06*Math.sin(t+i))+')';c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,28+i%3*7,5,0,0,TAU);c.stroke()}
    const v=views[state.view],col=PAL[(state.view+1)%PAL.length],cx=v.bx,cy=190;
    c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba('+rgb[col]+',.09)';c.beginPath();c.moveTo(v.x,v.y);c.lineTo(cx-118,cy-76);c.lineTo(cx+118,cy-76);c.lineTo(cx+118,cy+72);c.closePath();c.fill();c.restore();
    for(let i=0;i<3;i++)burst(c,500+i*240,146+i*14,72+i*10,i===1?'ring':'peony',PAL[(state.view+i)%PAL.length],live.still()?4:(t+i*.7)%7,t,{count:105,seed:930+i*31,alpha:i===2?.58:.74});
    burst(c,cx,cy,150,state.view%2?'peony':'ring',col,live.still()?4:(t+.5)%7,t,{count:165,seed:1000+state.view});reflection(c,cx,580,105,col,t,.95);
    c.strokeStyle='rgba(255,209,102,.8)';c.lineWidth=3;c.setLineDash([7,7]);c.beginPath();c.moveTo(v.x,v.y);c.lineTo(cx,cy);c.stroke();c.setLineDash([]);glow(c,v.x,v.y,42,rgb[GOLD],.16)}
  function scenes5(c,t){viewMap(c,t)}
  function scenes6(c,t){sky(c,t);city(c,t,760,GOLD,{hy:558});const cx=820,cy=568,rs=[184,307,430],distances=[150,250,350],cols=[RED,GOLD,CYAN];c.save();
    rs.slice().reverse().forEach((r,i)=>{const k=2-i,cr=rgb[cols[k]];c.fillStyle='rgba('+cr+',.055)';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,Math.PI,TAU);c.closePath();c.fill();c.strokeStyle='rgba('+cr+',.8)';c.lineWidth=4;c.setLineDash([12,9]);c.lineDashOffset=-t*12;c.beginPath();c.arc(cx,cy,r,Math.PI,TAU);c.stroke()});
    c.setLineDash([]);for(let a=0;a<9;a++){const ang=Math.PI+a*Math.PI/8;line(c,cx,cy,cx+Math.cos(ang)*430,cy+Math.sin(ang)*430,'248,244,255',.13,1)}
    for(const [i,r] of rs.entries()){const y=cy-r-10;c.fillStyle=INK;c.textAlign='center';c.font='600 26px Kanit, sans-serif';c.lineWidth=6;c.strokeStyle=BG;c.strokeText(distances[i]+' ม.',cx,y);c.fillText(distances[i]+' ม.',cx,y);if(i===0){c.fillStyle=RED;c.beginPath();c.arc(cx,y-38,11,0,TAU);c.fill()}}
    for(let i=0;i<22;i++){const a=Math.PI+i/21*Math.PI,x=cx+Math.cos(a)*430,y=cy+Math.sin(a)*430;if(y<cy-2)person(c,x,y,1,'rgba(3,6,18,.94)')}
    for(let i=0;i<4;i++){const x=cx-134+i*88,y=553+Math.sin(i*1.7)*5;barge(c,x,y,.24,cols[i%3]);glow(c,x,y-18,36,rgb[cols[i%3]],.12)}
    c.strokeStyle='rgba(248,244,255,.55)';c.lineWidth=2;for(let i=0;i<4;i++){const y=205+i*15;qline(c,cx-232+i*20,y+24,cx-152+i*25,y-23,cx-72+i*28,y+18,'248,244,255',.35,2);c.beginPath();c.moveTo(cx-80+i*28,y+10);c.lineTo(cx-72+i*28,y+18);c.lineTo(cx-84+i*28,y+20);c.stroke()}
    c.restore();reflection(c,cx,582,300,GOLD,t,.7)}
  function flame(c,x,base,height,col,seedv,t){
    const cr=rgb[col]||rgb[GOLD],R=seed(seedv);c.save();c.globalCompositeOperation='lighter';
    for(let k=0;k<5;k++){const f=1-k*.16,h=height*f,w=(32+R()*9)*f,sway=Math.sin(t*1.5+k*.7+seedv)*6*f,top=base-h;c.fillStyle='rgba('+cr+','+(.12+k*.085)+')';c.beginPath();c.moveTo(x-w,base);c.bezierCurveTo(x-w*1.2,base-h*.34,x+sway-w*.35,base-h*.68,x+sway,top);c.bezierCurveTo(x+sway+w*.35,base-h*.68,x+w*1.2,base-h*.34,x+w,base);c.closePath();c.fill()}
    c.fillStyle='rgba(255,255,240,.86)';c.beginPath();c.ellipse(x,base-30,12,34,0,0,TAU);c.fill();c.restore()}
  function scenes7(c,t){sky(c,t);city(c,t,640,GOLD,{hy:558});
    c.fillStyle=grad(c,470,580,'#171a38','#090d22');c.fillRect(0,470,1280,155);c.fillStyle='rgba(248,244,255,.14)';c.fillRect(0,470,1280,3);
    const cols=[RED,'#62efae',GOLD,CYAN,'#ff9c52','#bb8cff'];
    for(let i=0;i<6;i++){const x=110+i*212,R=seed(110+i*23);for(let j=0;j<25;j++){const yy=202-(t*8+j*7)%120,xx=x+Math.sin(j*2.1+i+t*.4)*(10+j*.7),a=(.05+.1*(1-j/25));c.fillStyle='rgba(205,210,231,'+a+')';c.beginPath();c.arc(xx,yy,5+R()*9,0,TAU);c.fill()}
      /* glass jar with salt mound */
      c.fillStyle='rgba(70,93,148,.52)';rr(c,x-46,389,92,80,13);c.fill();c.strokeStyle='rgba(196,220,255,.72)';c.lineWidth=3;c.stroke();c.fillStyle='rgba(248,244,255,.16)';rr(c,x-37,397,13,58,7);c.fill();c.fillStyle=cols[i];c.beginPath();c.moveTo(x-36,461);c.quadraticCurveTo(x,438,x+36,461);c.lineTo(x+36,468);c.lineTo(x-36,468);c.closePath();c.fill();
      flame(c,x,389,180,cols[i],130+i*17,t);glow(c,x,275,90,rgb[cols[i]],.12);
      c.strokeStyle='rgba(248,244,255,.42)';c.lineWidth=1;for(let j=0;j<4;j++){c.beginPath();c.moveTo(x+39,435+j*8);c.lineTo(x+47,435+j*8);c.stroke()}}
  }
  function scenes8(c,t){sky(c,t);city(c,t,840,GOLD,{hy:628});
    burst(c,840,270,200,'ring',GOLD,live.still()?7.2:(t+5.2)%7.5,t,{count:172,seed:1401,alpha:.36});reflection(c,840,584,190,GOLD,t,.44);
    const f=live.still()?.58:(t%7)/7,x=840+92*Math.sin(f*Math.PI),y=214+318*f;c.save();c.globalCompositeOperation='lighter';const cr=rgb[RED];
    for(let i=0;i<7;i++){const q=i/7;line(c,x-52*q-10*Math.sin(q*4),y-74*q-10*q,x-52*(q+.07),y-74*(q+.07),cr,.05+.08*(1-q),2.8-q*1.5)}
    for(let i=0;i<9;i++){const q=(i+.5)/9;c.fillStyle='rgba('+cr+','+(.11+.12*Math.sin(t*2+i))+')';c.beginPath();c.arc(x-52*q+Math.sin(q*6)*7,y-74*q,2+i*.35,0,TAU);c.fill()}
    glow(c,x,y,54,cr,.48);c.fillStyle='#fff8dc';c.beginPath();c.arc(x,y,5.5,0,TAU);c.fill();c.restore();
    for(const [bx,by,sc] of [[230,610,.34],[500,594,.43],[1120,606,.36]]){c.fillStyle='rgba(7,11,30,.95)';c.beginPath();c.moveTo(bx-46*sc,by);c.lineTo(bx+46*sc,by);c.lineTo(bx+31*sc,by+15*sc);c.lineTo(bx-31*sc,by+15*sc);c.closePath();c.fill();c.strokeStyle='rgba(255,209,102,.58)';c.lineWidth=2;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by-42*sc);c.stroke() ;c.fillStyle='rgba(255,209,102,.8)';c.beginPath();c.arc(bx,by-44*sc,4*sc+2,0,TAU);c.fill()}
    glow(c,1110,650,160,rgb[CYAN],.03)}
  const scenes={1:scenes1,2:scenes2,3:scenes3,4:scenes4,5:scenes5,6:scenes6,7:scenes7,8:scenes8};
  live.canvas('.fw-cv',function(c,w,h,t,p,dt){
    const n=Number(c.canvas.dataset.scene),sx=w/1280,sy=h/720;c.save();c.scale(sx,sy);scenes[n](c,t,p,dt);c.restore();
  },{rest:4});

  const byId=i=>document.getElementById(i), cvOf=n=>document.querySelector('.fw-cv[data-scene="'+n+'"]');
  const fmt=v=>v.toLocaleString('en-US');
  const aim=byId('fwAim'),cv3=cvOf(3);
  const setShell=(i,quiet)=>{
    state.shell=i;const d=shells[i];byId('fwTime').textContent=d.time.toFixed(1);byId('fwShells').textContent=fmt(d.count);byId('fwBudget').textContent=fmt(d.budget);
    if(!quiet){state.launchAt=performance.now()/1000;}
    if(live.still()&&cv3)cv3.redraw?.();
    if(!quiet)live.say(d.name+' '+d.time+' วินาที '+d.count+' ลูก งบ '+fmt(d.budget)+' หน่วย');
  };
  live.pick('#fwPick',(i)=>setShell(i,false),0);
  aim.addEventListener('click',e=>{
    let x=640,y=268,cr=cv3?cv3.getBoundingClientRect():null;
    if(e.detail && cr && !live.still()){x=clamp((e.clientX-cr.left)*1280/cr.width,460,940);y=clamp((e.clientY-cr.top)*720/cr.height,164,362)}
    state.tx=x;state.ty=y;state.launchAt=performance.now()/1000;if(cv3&&live.still())cv3.redraw?.();live.say('พลุ'+shells[state.shell].name+'เปิดที่ '+Math.round(x)+' '+Math.round(y));
  });
  const setView=(i,quiet)=>{state.view=i;const v=views[i];byId('fwSpotName').textContent=v.name;byId('fwSpotDist').textContent=v.dist;byId('fwSpotView').textContent=v.view;byId('fwSpotNote').textContent=v.note;if(live.still()&&cvOf(5))cvOf(5).redraw?.();if(!quiet)live.say(v.name+' '+v.dist+' '+v.view)};
  live.pick('#fwSpots',(i)=>setView(i,false),0);
}
`,
};
