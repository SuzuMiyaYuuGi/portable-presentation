// Mega Type upgrade: a campaign pitch that behaves like a stack of printed posters. The catalog identity stays:
// Anton + Kanit, oxblood field, blush accent, condensed all-caps display, hairline corner meta and bold icons.
// New signature: a halftone lens and offset poster plates that create depth without glossy app chrome.
const S = '[data-style="megatype"]';
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>ใจไฟ สตูดิโอ · ตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · Campaign pitch 2027</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;

export default {
  id: "megatype",
  extends: true,
  category: "creative",
  register: "sales",
  transition: "shutter",
  routing: {
    useWhen: "A creative agency, campaign studio, or portfolio needs a poster-loud pitch with unforgettable claims and visible work",
    fonts: "Anton EN · Kanit TH",
    grammar: "deep oxblood press sheet, blush and amber inks, giant condensed headlines, offset poster plates, halftone lens, crop marks and corner registration",
    avoid: "long paragraphs, multiple accent colours, dashboard chrome, timid sizing, uncredited portfolio images or magazine layouts without a claim",
  },
  credits: "ภาพ: Fred Romero / Wikimedia Commons (CC BY 2.0); TaylorStudiosInc / Wikimedia Commons (CC BY-SA 2.0); Geoff McKay / Wikimedia Commons (CC BY 2.0); Mike Lidgley / Wikimedia Commons (CC0 1.0)",
  css: String.raw`
html${S}{--a1:#ff8fa3;--a2:#f6e7d8;--a3:#ffc145;--grad:linear-gradient(90deg,#ff8fa3,#ffc145);--bg0:#43060d;--bg1:#5c0a14;--ink:#fbefe6;--muted:#ecd0c9;--line:rgba(251,239,230,.26);--glass:#67111d;--soft:#7b1c29;--on-a1:#2a0409;--slide-bg:#5c0a14;--media-r:2px;--person-r:2px;--th-ink:#5c0a14;
  --sans:"Anton","Kanit","Leelawadee UI",Tahoma,sans-serif;--display:"Anton","Kanit","Arial Narrow",Impact,sans-serif}
${S} .bg{background:
  radial-gradient(circle at 88% 14%,rgba(255,143,163,.33),transparent 25%),
  radial-gradient(circle at 3% 96%,rgba(255,193,69,.18),transparent 34%),
  linear-gradient(128deg,#43060d 0%,#620c18 58%,#3b050b 100%)}
${S} .bg::before{inset:0;right:0;width:auto;background:
  repeating-linear-gradient(90deg,rgba(251,239,230,.045) 0 1px,transparent 1px 8.5vw),
  repeating-linear-gradient(0deg,rgba(251,239,230,.032) 0 1px,transparent 1px 8.5vw);
  mask-image:linear-gradient(105deg,transparent 0 24%,#000 56%,#000 100%)}
${S} .bg::after{display:block;inset:-20vh -14vw auto auto;width:64vw;height:64vw;border-radius:50%;opacity:.34;mask-image:none;background:radial-gradient(circle,#ff8fa3 0 1px,transparent 1.5px) 0 0/12px 12px;transform:rotate(-12deg);animation:megaHalftone 32s linear infinite}
@keyframes megaHalftone{to{transform:rotate(348deg) scale(1.04)}}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:24px 48px 18px;isolation:isolate}
${S} .slide::before{content:"";inset:10px;height:auto;background:
  linear-gradient(135deg,rgba(255,255,255,.045),transparent 32%,rgba(255,143,163,.055)),
  repeating-linear-gradient(90deg,rgba(251,239,230,.028) 0 1px,transparent 1px 128px);
  border:1px solid rgba(251,239,230,.18);opacity:1}
${S} .slide::after{display:block;top:36%;right:-14px;bottom:auto;font-family:var(--display);font-size:280px;font-weight:400;color:transparent;-webkit-text-stroke:1px rgba(255,143,163,.13);opacity:1}
${S} .header{border-bottom:1px solid rgba(251,239,230,.34);padding:4px 0 10px}
${S} .mark{width:42px;height:42px;background:#ff8fa3;color:#43060d;border:1px solid #f6e7d8;box-shadow:5px 5px 0 #ffc145}
${S} .brand-text strong{font-size:13px;letter-spacing:.03em;text-transform:uppercase}
${S} .brand-text span{font-size:10px;letter-spacing:.13em}
${S} .kicker{font-size:10.5px;letter-spacing:.13em}
${S} .footer{border-top:1px solid rgba(251,239,230,.34);padding-top:8px;font-size:10.5px;letter-spacing:.13em}
${S} .content{padding:18px 0 4px}
${S} h1,${S} h2{font-family:var(--display);font-weight:400;text-transform:uppercase;letter-spacing:0;font-synthesis:none}
${S} :is(h1,h2):lang(th),${S} :is(h1,h2):has([lang="th"]){font-family:"Kanit",sans-serif;font-weight:800;text-transform:none;letter-spacing:-.025em}
${S} h1{font-size:clamp(64px,9.3vw,142px);line-height:1.15;max-width:1100px}
${S} h2{font-size:clamp(38px,4.5vw,68px);line-height:1.22;margin-bottom:12px}
${S} h3{text-transform:uppercase;font-weight:700;letter-spacing:.02em}
${S} .lead{max-width:760px;color:#f3dcd5;line-height:1.62;font-size:clamp(15px,1.4vw,18px)}
${S} .eyebrow{font-size:11.5px;font-weight:700;letter-spacing:.2em;color:#ffb3c3;-webkit-text-fill-color:currentColor;background:none}
${S} .eyebrow::before{width:38px;height:2px;background:#ffc145}
${S} .card,${S} .era,${S} .flow-step,${S} .tier,${S} .mini-table{box-sizing:border-box}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{position:relative;border-radius:0;background:linear-gradient(145deg,rgba(111,18,32,.94),rgba(75,8,17,.96));border:1px solid rgba(251,239,230,.30);box-shadow:8px 8px 0 rgba(0,0,0,.20);backdrop-filter:none}
${S} .card::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,#ff8fa3 0 62%,#ffc145 62%);opacity:.88}
${S} .tag,${S} .pill{border-radius:0;background:transparent;color:#fbefe6;border-color:rgba(251,239,230,.48);text-transform:uppercase;letter-spacing:.09em;backdrop-filter:none}
${S} .big-number,${S} .spot-num,${S} .banner .num{background:none;color:#ff8fa3;-webkit-text-fill-color:currentColor;font-family:var(--display);font-weight:400;letter-spacing:0}
${S} .big-number{font-size:clamp(52px,6vw,84px);line-height:1.1}
${S} .mini-table{background:#5c0a14;border:1px solid rgba(251,239,230,.30);box-shadow:8px 8px 0 rgba(0,0,0,.18);backdrop-filter:none}
${S} .mini-table th{background:#ff8fa3;color:#5c0a14;text-transform:uppercase;letter-spacing:.08em}
${S} .mini-table td{border-color:rgba(251,239,230,.16)}
${S} .tier.featured{background:linear-gradient(155deg,#ff8fa3,#ffc3cd);color:#2a0409;border-color:#f6e7d8;box-shadow:10px 10px 0 #ffc145}
${S} .tier.featured :is(h3,.price,li,small,.tag){color:#2a0409}
${S} .tier.featured .price small{color:#5c2630}
${S} .tier .price{font-family:var(--display);font-weight:400;text-transform:uppercase;letter-spacing:0;color:#fbefe6}
${S} .flow-step strong{font-size:16px;line-height:1.42}
${S} .flow-step span{font-size:13.5px;line-height:1.5;color:#f3dcd5}
${S} .flow-step .pill{width:44px;height:32px;display:grid;place-items:center;margin:0 0 10px;font-family:var(--display);font-size:16px;color:#5c0a14;background:#ffc145;border:0}
${S} .rail{gap:15px;padding-bottom:10px;scrollbar-color:#ff8fa3 #43060d}
${S} .slide.active [data-animate]{animation-name:megaPress;animation-duration:.64s}
${S} .slide.active [data-words] .w{animation-name:megaInk;animation-duration:.8s}
@keyframes megaPress{from{opacity:0;transform:translateY(30px) skewY(.6deg)}to{opacity:1;transform:none}}
@keyframes megaInk{from{opacity:0;transform:translateY(.42em) scaleY(1.16);filter:none}to{opacity:1;transform:none;filter:none}}
/* cover plate */
${S} .mega-cover{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(330px,.94fr);gap:32px;align-items:center}
${S} .mega-cover h1{max-width:760px;text-wrap:balance}
${S} .mega-cover .lead{max-width:650px;margin-top:12px}
${S} .mega-cover-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}
${S} .mega-cover-meta span{padding:7px 10px;border:1px solid rgba(251,239,230,.34);font-size:13.5px;letter-spacing:.08em;text-transform:uppercase;color:#f3dcd5}
${S} .mega-plates{position:relative;min-height:440px}
${S} .mega-lens{position:absolute;left:50%;top:46%;width:min(360px,88%);aspect-ratio:1;transform:translate(-50%,-50%) rotate(-7deg);border-radius:50%;background:
  radial-gradient(circle at 38% 38%,#ffc145 0 6%,#ff8fa3 7% 32%,#5c0a14 33% 58%,#ff8fa3 59% 61%,#3d050a 62%);
  box-shadow:0 0 0 1px #f6e7d8,0 28px 60px rgba(0,0,0,.34);overflow:hidden}
${S} .mega-lens::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,#43060d 0 1px,transparent 1.6px) 0 0/9px 9px;mix-blend-mode:multiply;opacity:.58}
${S} .mega-lens-word{position:absolute;left:40%;top:24%;transform:translate(-50%,-50%);white-space:nowrap;font-family:var(--display);font-size:clamp(30px,3.5vw,50px);color:#f6e7d8;text-align:center;line-height:1;text-shadow:3px 3px 0 #43060d}
${S} .mega-slip{position:absolute;width:190px;min-height:238px;padding:16px;border:1px solid #f6e7d8;box-shadow:10px 12px 0 rgba(0,0,0,.22);display:flex;flex-direction:column;justify-content:space-between}
${S} .mega-slip.one{right:2%;top:1%;background:#ffc145;color:#43060d;transform:rotate(6deg)}
${S} .mega-slip.two{left:0;bottom:2%;background:#f6e7d8;color:#5c0a14;transform:rotate(-5deg)}
${S} .mega-slip b{font-family:var(--display);font-size:45px;line-height:.92;text-transform:uppercase;font-weight:400}
${S} .mega-slip small{font-size:10.5px;line-height:1.45;letter-spacing:.08em;text-transform:uppercase}
/* insight */
${S} .mega-insight{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:center}
${S} .mega-insight .spot-num{font-size:clamp(150px,23vw,300px);line-height:1;color:#ff8fa3;text-shadow:7px 7px 0 rgba(255,193,69,.22)}
${S} .mega-insight .spot-num small{font-size:.22em;color:#ffc145;font-family:var(--display);vertical-align:top;margin-left:.06em}
${S} .mega-insight-copy{position:relative;padding-left:28px;border-left:1px solid rgba(251,239,230,.42)}
${S} .mega-insight-copy::before{content:"";position:absolute;left:-5px;top:0;width:9px;height:52px;background:#ffc145}
${S} .mega-insight-copy h2{font-size:clamp(32px,3.6vw,54px)}
${S} .mega-insight-copy p{font-size:15px;line-height:1.6;color:#f3dcd5;margin-top:12px}
${S} .mega-source{margin-top:18px;padding-top:10px;border-top:1px solid rgba(251,239,230,.22);font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#f3dcd5}
/* campaign idea */
${S} .mega-idea{position:relative;justify-content:center;min-height:0}
${S} .mega-idea h1{font-size:clamp(56px,8.5vw,108px);line-height:1.06;max-width:920px}
${S} .mega-idea h1 span{color:#ff8fa3}
${S} .mega-idea .lead{max-width:720px;margin-top:12px}
${S} .mega-stamp{position:absolute;right:2%;top:48%;width:190px;aspect-ratio:1;border:2px solid #ffc145;border-radius:50%;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:25px;line-height:1.05;color:#ffc145;transform:rotate(-12deg);box-shadow:inset 0 0 0 9px rgba(255,193,69,.12)}
${S} .mega-stamp::before{content:"";position:absolute;inset:13px;border:1px solid rgba(255,193,69,.55);border-radius:50%}
${S} .mega-ticker{position:absolute;left:0;right:0;bottom:3px;overflow:hidden;white-space:nowrap;border-top:1px solid rgba(251,239,230,.28);border-bottom:1px solid rgba(251,239,230,.28);padding:5px 0;font-size:10px;letter-spacing:.2em;color:#f3dcd5}
${S} .mega-ticker span{display:inline-block;animation:megaTick 20s linear infinite}
@keyframes megaTick{to{transform:translateX(-50%)}}
/* work rail */
${S} .mega-rail .work-card{width:100%;background:#5c0a14;border:1px solid rgba(251,239,230,.3);padding:9px;box-shadow:7px 8px 0 rgba(0,0,0,.2)}
${S} .mega-rail .media{height:270px;--ar:auto;border-radius:0}
${S} .mega-rail .work-meta{display:grid;gap:4px;padding:11px 4px 3px}
${S} .mega-rail .work-meta b{font-family:var(--display);font-weight:400;font-size:29px;line-height:1;color:#ff8fa3;text-transform:uppercase}
${S} .mega-rail .work-meta span{font-size:13.5px;line-height:1.42;color:#f3dcd5}
${S} .mega-rail .credit{font-size:9px}
${S} .rail-hint{margin-top:8px;font-size:15px;letter-spacing:.06em;color:#f3dcd5;text-transform:uppercase}
/* brand refresh */
${S} .mega-refresh{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);align-items:center}
${S} .mega-refresh .ba{width:100%;height:min(46vh,380px);border:1px solid rgba(251,239,230,.32);box-shadow:8px 9px 0 rgba(0,0,0,.22);background:#43060d}
${S} .mega-refresh .ba-pane{display:grid;place-items:center;padding:24px}
${S} .ba-art{display:block;width:100%;height:100%}
${S} .ba-design.after{background:#ff8fa3;border-color:#5c0a14;color:#43060d;transform:rotate(-2deg)}
${S} .ba-design b{font-family:var(--display);font-size:32px;line-height:.95;text-transform:uppercase}
${S} .ba-design .tagline{font-size:11px;letter-spacing:.12em;text-transform:uppercase;line-height:1.5}
${S} .ba-design .disc{width:82px;height:82px;border-radius:50%;border:2px solid currentColor;display:grid;place-items:center;font-family:var(--display);font-size:22px;line-height:1;text-align:center}
${S} .mega-refresh .ba-label{background:#43060d;border:1px solid rgba(251,239,230,.5);border-radius:0;font-size:13.5px;letter-spacing:.06em;text-transform:uppercase}
/* results */
${S} .mega-stats .card{padding:18px 16px;min-height:160px;display:flex;flex-direction:column;justify-content:center;gap:5px}
${S} .mega-stats .card:nth-child(2n){background:#ff8fa3;color:#43060d;border-color:#f6e7d8}
${S} .mega-stats .card:nth-child(2n) :is(.big-number,.stat-label,h3){color:#43060d}
${S} .mega-stats .card:nth-child(3){background:#ffc145}${S} .mega-stats .card:nth-child(3) :is(.big-number,.stat-label){color:#43060d}
${S} .mega-stats .big-number{font-size:clamp(45px,4.8vw,68px);line-height:1.22;margin-bottom:2px}
${S} .mega-stats .stat-label{font-size:13.5px;line-height:1.46;margin-top:7px}
/* flow */
${S} .mega-flow .flow-step{min-height:190px;text-align:left;padding:18px 17px;justify-content:flex-start}
${S} .mega-flow .flow-step:not(:last-child)::after{content:"→";font-family:var(--display);font-size:30px;color:#ffc145;background:none;-webkit-text-fill-color:#ffc145}
/* client quote */
${S} .mega-quote{display:grid;grid-template-columns:minmax(0,.3fr) minmax(0,1fr);gap:24px;align-items:center}
${S} .mega-quote-mark{font-family:var(--display);font-size:clamp(150px,20vw,270px);line-height:1;color:#ff8fa3;text-shadow:8px 8px 0 rgba(255,193,69,.18)}
${S} .mega-quote .quote{font-size:clamp(32px,4.25vw,66px);line-height:1.34;max-width:none;color:#fbefe6}
${S} .mega-quote .quote::before{display:none}
${S} .mega-quote-meta{margin-top:18px;display:flex;justify-content:space-between;gap:20px;align-items:flex-end;padding-top:12px;border-top:1px solid rgba(251,239,230,.3)}
${S} .mega-quote-meta strong{font-size:15px}${S} .mega-quote-meta span{font-size:13.5px;letter-spacing:.06em;text-transform:uppercase;color:#f3dcd5}
/* pricing */
${S} .mega-pricing .tier{padding:20px 20px 18px;min-height:270px}
${S} .mega-pricing .tier .tag{align-self:flex-start;padding:4px 7px;font-size:10px}
${S} .mega-pricing .tier .price{font-size:clamp(40px,4vw,60px);line-height:1.05}
${S} .mega-pricing .tier ul{font-size:15px;line-height:1.55}
${S} .mega-pricing .tier.featured{transform:translateY(-8px)}
${S} .mega-pricing .tier.featured .tag{background:#43060d;color:#f6e7d8;border-color:#43060d}
/* CTA */
${S} .mega-cta{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.65fr);gap:34px;align-items:center}
${S} .mega-cta h2{font-size:clamp(48px,6vw,92px);line-height:1.1;max-width:800px}
${S} .mega-cta .lead{font-size:16px}
${S} .mega-contact{position:relative;padding:24px;border:1px solid rgba(251,239,230,.34);background:#ffc145;color:#43060d;box-shadow:11px 12px 0 rgba(0,0,0,.22);transform:rotate(2deg)}
${S} .mega-contact::before{content:"";position:absolute;right:18px;top:-13px;width:54px;height:26px;background:rgba(251,239,230,.62);transform:rotate(-8deg);border-left:1px solid rgba(67,6,13,.16);border-right:1px solid rgba(67,6,13,.16)}
${S} .mega-contact h3{font-family:var(--display);font-size:42px;line-height:.95;font-weight:400;text-transform:uppercase;margin-bottom:10px}
${S} .mega-contact p{font-size:15px;line-height:1.5;color:#43060d}
${S} .mega-contact a{display:inline-block;margin-top:15px;padding:10px 13px;background:#43060d;color:#f6e7d8;text-decoration:none;font-size:13.5px;letter-spacing:.06em;text-transform:uppercase}
@media(max-width:1000px){
  ${S} .mega-cover,${S} .mega-insight,${S} .mega-refresh,${S} .mega-quote,${S} .mega-cta{grid-template-columns:1fr}
  ${S} .mega-lens-word{left:76%;top:21%;font-size:clamp(20px,2.8vw,30px)}
  ${S} .mega-plates{min-height:350px;max-width:560px;margin:0 auto}
  ${S} .mega-insight-copy{padding-left:20px}
  ${S} .mega-stamp{position:relative;right:auto;top:auto;margin:18px 0 0 auto;transform:rotate(-6deg)}
  ${S} .mega-rail .media{height:225px}
  ${S} .mega-pricing{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:18px 16px 18px}
  ${S} .slide::before{inset:5px}
  ${S} .content{padding-top:14px}
  ${S} .mega-cover h1{font-size:clamp(46px,14vw,68px);line-height:1.2}
  ${S} .mega-plates{min-height:310px}
  ${S} .mega-lens{width:250px}
  ${S} .mega-lens-word{left:75%;top:21%;font-size:20px}
  ${S} .mega-slip{width:140px;min-height:180px;padding:12px}
  ${S} .mega-slip b{font-size:33px}
  ${S} .mega-insight .spot-num{font-size:clamp(130px,46vw,210px)}
  ${S} .mega-idea h1{font-size:clamp(44px,13vw,66px);line-height:1.2}
  ${S} .mega-stamp{width:140px;font-size:19px}
  ${S} .mega-rail .media{height:220px}
  ${S} .mega-refresh .ba{height:300px}
  ${S} .mega-stats{grid-template-columns:1fr!important}
  ${S} .mega-pricing{grid-template-columns:1fr!important}
  ${S} .mega-pricing .tier.featured{transform:none}
  ${S} .mega-quote{display:block}
  ${S} .mega-quote-mark{font-size:120px;line-height:.7;margin-bottom:8px}
  ${S} .mega-quote .quote{font-size:clamp(29px,9vw,44px)}
  ${S} .mega-quote-meta{display:grid}
  ${S} .mega-contact{transform:none}
}
@media print{${S} .mega-ticker span,${S} .bg::after{animation:none}${S} .slide::before{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Campaign pitch", "บริษัทนกน้ำ · ตัวอย่าง")}
  <div class="content mega-cover">
    <div>
      <div class="eyebrow" data-animate>Brand campaign · 2027</div>
      <h1 data-words>งานที่คนจำได้<br>ไม่ต้อง<br>ตะโกน</h1>
      <p class="lead" data-animate>ใจไฟเสนอแพลตฟอร์มแคมเปญที่เปลี่ยนคำถามของลูกค้าให้เป็นบทสนทนาที่แบรนด์อยากถูกพูดถึง</p>
      <div class="mega-cover-meta" data-animate><span>Ask-first campaign</span><span>Brand refresh</span><span>3-month launch</span></div>
    </div>
    <div class="mega-plates" data-animate aria-hidden="true">
      <div class="mega-lens"><span class="mega-lens-word">ASK FIRST</span></div>
      <div class="mega-slip one"><b>ASK<br>FIRST</b><small>Campaign platform / 2027</small></div>
      <div class="mega-slip two"><b>ไม่ต้อง<br>ดัง</b><small>แค่ทำให้คนอยากเล่าต่อ</small></div>
    </div>
  </div>
  ${foot("ใจไฟ สตูดิโอ · ขอเสนอไอเดียที่คนอยากส่งต่อ", "01")}
</section>

<section class="slide">
  ${head("02", "Insight", "สิ่งที่ทำให้แคมเปญติดปาก")}
  <div class="content l-spotlight mega-insight">
    <div aria-hidden="true"><div class="spot-num"><span data-count="68">68</span><small>%</small></div></div>
    <div class="mega-insight-copy">
      <div class="eyebrow" data-animate>Consumer signal / ตัวอย่าง</div>
      <h2 data-animate>คนจำแบรนด์ได้<br>เมื่อแบรนด์ถามก่อนขาย</h2>
      <p data-animate>ผลทดสอบแนวคิดกับผู้บริโภค 3 กลุ่มพบว่า แบรนด์ที่เปิดด้วยคำถามจริงได้รับความสนใจนานกว่าข้อความขายตรงถึง 2.4 เท่า</p>
      <p class="mega-source" data-animate>ผลทดลองแนวคิดแบบสมมติ · ใช้เพื่อสาธิต template เท่านั้น</p>
    </div>
  </div>
  ${foot("Insight · เริ่มจากคำถามที่คนอยากตอบ", "02")}
</section>

<section class="slide">
  ${head("03", "Big idea", "ASK FIRST")}
  <div class="content l-poster mega-idea">
    <div class="eyebrow" data-animate>The campaign platform</div>
    <h1 data-words>แคมเปญ<br>ที่<span>กล้าถาม</span><br>ก่อนซื้อ</h1>
    <p class="lead" data-animate>เปลี่ยนทุกจุดสัมผัสให้เป็นพื้นที่สนทนา ตั้งแต่ป้ายนอกห้างถึงหน้าจอ checkout</p>
    <p class="rail-hint" data-animate style="max-width:680px;text-transform:none;letter-spacing:0;font-size:15px">ใช้คำถามหนึ่งข้อที่ทำให้คนหยุดคิดก่อนเลื่อนผ่าน</p>
    <div class="mega-stamp" aria-hidden="true">ASK<br>FIRST<br>2027</div>
    <div class="mega-ticker" aria-hidden="true"><span>ASK WHAT THEY REALLY NEED · MAKE THE QUESTION VISIBLE · LISTEN BEFORE YOU SELL · ASK WHAT THEY REALLY NEED · MAKE THE QUESTION VISIBLE · LISTEN BEFORE YOU SELL ·</span></div>
  </div>
  ${foot("Big idea · campaign platform", "03")}
</section>

<section class="slide">
  ${head("04", "Portfolio", "ผลงานที่เปิดบทสนทนา")}
  <div class="content">
    <div class="eyebrow" data-animate>Selected work</div>
    <h2 data-animate>ผลงานที่<br>ไม่เคยเงียบ</h2>
    <div class="rail mega-rail" data-animate>
      <article class="work-card">
        <figure class="media kb" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Zagreb_-_Art_Park_%2843718430410%29.jpg/1280px-Zagreb_-_Art_Park_%2843718430410%29.jpg" alt="งานจัดวางศิลปะกลางสวนสาธารณะ" loading="eager" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Zagreb_-_Art_Park_%2843718430410%29.jpg" target="_blank" rel="noopener">ภาพ: Fred Romero / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure>
        <div class="work-meta"><b>01 / Art Park</b><span>พื้นที่ศิลปะที่ชวนคนเดินเข้ามาถามว่า “นี่คืออะไร”</span></div>
      </article>
      <article class="work-card">
        <figure class="media kb" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/D._Geneva_History_Center_exhibition_design.jpg/1280px-D._Geneva_History_Center_exhibition_design.jpg" alt="การออกแบบนิทรรศการภายในพิพิธภัณฑ์" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:D._Geneva_History_Center_exhibition_design.jpg" target="_blank" rel="noopener">ภาพ: TaylorStudiosInc / Wikimedia Commons (CC BY-SA 2.0)</a></figcaption></figure>
        <div class="work-meta"><b>02 / Memory Room</b><span>นิทรรศการที่ให้ผู้ชมเป็นผู้เล่าเรื่องต่อ</span></div>
      </article>
      <article class="work-card">
        <figure class="media kb" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/DSC1118_Square_Edge_Arts_Centre_%2847075405752%29.jpg/1280px-DSC1118_Square_Edge_Arts_Centre_%2847075405752%29.jpg" alt="ทางเข้าและพื้นที่จัดแสดงของศูนย์ศิลปะ" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DSC1118_Square_Edge_Arts_Centre_%2847075405752%29.jpg" target="_blank" rel="noopener">ภาพ: Geoff McKay / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure>
        <div class="work-meta"><b>03 / Open House</b><span>identity ที่พาคนเข้าอาคารด้วยป้ายเดียว</span></div>
      </article>
      <article class="work-card">
        <figure class="media kb" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Village_Underground%2C_London_EC2_%2854060233005%29.jpg/1280px-Village_Underground%2C_London_EC2_%2854060233005%29.jpg" alt="พื้นที่จัดแสดงดนตรีใต้หลังคาอาคารอิฐ" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: Mike Lidgley / Wikimedia Commons (CC0 1.0)</figcaption></figure>
        <div class="work-meta"><b>04 / Under One Roof</b><span>แคมเปญเปิดฤดูกาลที่ทำให้ตั๋วกลายเป็นเรื่องเล่า</span></div>
      </article>
    </div>
    <p class="rail-hint">เลื่อนดูผลงานเพิ่มเติม · แตะภาพเพื่อขยาย</p>
  </div>
  ${foot("Portfolio · ภาพประกอบผลงานสมมติ พร้อมเครดิต", "04")}
</section>

<section class="slide">
  ${head("05", "Brand refresh", "ก่อนและหลัง")}
  <div class="content l-split wide mega-refresh">
    <div>
      <div class="eyebrow" data-animate>Identity shift</div>
      <h2 data-animate>จากแบรนด์<br>ที่พูดคนเดียว<br>เป็นแบรนด์<br>ที่ชวนคุย</h2>
      <p class="lead" data-animate>เราไม่เปลี่ยนแค่โลโก้ แต่เปลี่ยนจังหวะการพูดจาก “เราดีกว่า” เป็น “คุณกำลังมองหาอะไร”</p>
      <div class="mega-cover-meta"><span>Before: corporate blue</span><span>After: warm signal</span><span>Voice: direct</span></div>
    </div>
    <div class="ba" data-label="ก่อนและหลังปรับแบรนด์">
      <div class="ba-pane">
        <svg class="ba-art" viewBox="0 0 520 300" role="img" aria-label="แบรนด์เดิม: NAMNOK HOME ในกรอบสีน้ำเงินเข้ม">
          <rect width="520" height="300" fill="#dfe6f2"/>
          <rect x="24" y="24" width="472" height="252" fill="none" stroke="#0f1b35" stroke-width="3"/>
          <rect x="45" y="45" width="430" height="210" fill="#0f1b35" opacity=".08"/>
          <text x="54" y="103" fill="#0f1b35" font-family="Arial Narrow, Arial, sans-serif" font-size="62" font-weight="700">NAMNOK</text>
          <text x="54" y="158" fill="#0f1b35" font-family="Arial, sans-serif" font-size="34" letter-spacing="8">HOME</text>
          <text x="54" y="223" fill="#0f1b35" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">QUALITY YOU CAN TRUST</text>
          <circle cx="411" cy="213" r="41" fill="none" stroke="#0f1b35" stroke-width="2"/>
          <text x="411" y="208" text-anchor="middle" fill="#0f1b35" font-family="Arial, sans-serif" font-size="12">SINCE</text>
          <text x="411" y="227" text-anchor="middle" fill="#0f1b35" font-family="Arial, sans-serif" font-size="18">1998</text>
          <path d="M24 276h472" stroke="#0f1b35"/>
        </svg>
      </div>
      <div class="ba-pane">
        <svg class="ba-art" viewBox="0 0 520 300" role="img" aria-label="แบรนด์ใหม่: ASK NAMNOK บนพื้นชมพูส้มพร้อมวงคำว่า LISTEN FIRST">
          <rect width="520" height="300" fill="#ff8fa3"/>
          <circle cx="387" cy="155" r="102" fill="#ffc145"/>
          <path d="M48 42h126M48 260h424" stroke="#43060d" stroke-width="3"/>
          <text x="48" y="116" fill="#43060d" font-family="Arial Black, Arial, sans-serif" font-size="98" font-weight="900">ASK</text>
          <text x="48" y="207" fill="#43060d" font-family="Arial Black, Arial, sans-serif" font-size="74" font-weight="900">NAMNOK</text>
          <text x="50" y="241" fill="#43060d" font-family="Arial, sans-serif" font-size="16" letter-spacing="3">WHAT ARE YOU MAKING ROOM FOR?</text>
          <circle cx="387" cy="155" r="72" fill="none" stroke="#43060d" stroke-width="3"/>
          <text x="387" y="147" text-anchor="middle" fill="#43060d" font-family="Arial, sans-serif" font-size="14" font-weight="700">LISTEN</text>
          <text x="387" y="169" text-anchor="middle" fill="#43060d" font-family="Arial, sans-serif" font-size="14" font-weight="700">FIRST</text>
        </svg>
      </div>
      <span class="ba-label l">Before</span><span class="ba-label r">After</span>
    </div>
  </div>
  ${foot("Brand refresh · เลื่อนแถบเพื่อเทียบก่อนและหลัง", "05")}
</section>

<section class="slide">
  ${head("06", "Results", "ตัวเลขที่ทำให้ไอเดียมีหลักฐาน")}
  <div class="content">
    <div class="eyebrow" data-animate>Campaign scorecard</div>
    <h2 data-animate>คำว่าแคมเปญดี<br>ต้องมีตัวเลขรองรับ</h2>
    <div class="grid-4 mega-stats">
      <div class="card" data-animate><div class="big-number"><span data-count="4.3" data-dec="1">4.3</span>×</div><div class="stat-label">อัตราการจำแบรนด์เทียบกับโฆษณารูปแบบเดิม</div></div>
      <div class="card" data-animate><div class="big-number"><span data-count="240">240</span>K</div><div class="stat-label">ยอดรับชม organic content ในช่วงเปิดตัว</div></div>
      <div class="card" data-animate><div class="big-number"><span data-count="37">37</span>%</div><div class="stat-label">ผู้เข้าร่วมแคมเปญส่งข้อความถึงแบรนด์</div></div>
      <div class="card" data-animate><div class="big-number"><span data-count="18">18</span>K</div><div class="stat-label">บทสนทนาที่ถูกเก็บเป็น customer insight</div></div>
    </div>
  </div>
  ${foot("Results · ตัวเลขตัวอย่างสำหรับ template", "06")}
</section>

<section class="slide">
  ${head("07", "Process", "สามจังหวะที่ทำให้คนร่วมบทสนทนา")}
  <div class="content">
    <div class="eyebrow" data-animate>How it moves</div>
    <h2 data-animate>จาก insight สู่แคมเปญ<br>ที่คนอยากส่งต่อ</h2>
    <div class="flow mega-flow">
      <div class="flow-step" data-step="1"><span class="pill">01</span><strong>ASK</strong><span>ค้นหาคำถามที่ลูกค้าถามตัวเองก่อนตัดสินใจ แล้วยกให้เป็นพาดหัวหลัก</span></div>
      <div class="flow-step" data-step="2"><span class="pill">02</span><strong>MAKE</strong><span>แปลงคำถามเป็นภาพ ป้าย และ experience ที่ตอบได้จากทุกจุดสัมผัส</span></div>
      <div class="flow-step" data-step="3"><span class="pill">03</span><strong>LISTEN</strong><span>เก็บเสียงตอบกลับเป็น insight แล้วเลือกทำแคมเปญถัดไปจากสิ่งที่ได้ยิน</span></div>
    </div>
  </div>
  ${foot("Process · Ask / Make / Listen", "07")}
</section>

<section class="slide">
  ${head("08", "Client voice", "คำรับรองตัวอย่าง")}
  <div class="content mega-quote">
    <div class="mega-quote-mark" aria-hidden="true">“</div>
    <div>
      <blockquote class="quote" data-words>แคมเปญนี้ทำให้ลูกค้าเริ่มถามเราก่อน<br>และนั่นคือจุดเริ่มต้นของการขายที่ดีกว่า</blockquote>
      <div class="mega-quote-meta" data-animate><div><strong>ฝ่ายการตลาด บริษัทนกน้ำ (สมมติ)</strong><br><span>คำรับรองตัวอย่างสำหรับสาธิต template</span></div><span>QM / 2027</span></div>
    </div>
  </div>
  ${foot("Client voice · ไม่ได้อ้างอิงลูกค้าจริง", "08")}
</section>

<section class="slide">
  ${head("09", "Engagement", "เลือกความกล้าให้พอดีโจทย์")}
  <div class="content">
    <div class="eyebrow" data-animate>Ways to work together</div>
    <h2 data-animate>เลือกความกล้า<br>ให้พอดีกับโจทย์</h2>
    <div class="pricing mega-pricing">
      <div class="tier" data-animate><span class="tag">SPRINT</span><h3>Campaign Lab</h3><div class="price">฿180K</div><ul><li>workshop 2 วัน</li><li>big idea 3 ทาง</li><li>campaign platform</li><li>plan 4 สัปดาห์</li></ul></div>
      <div class="tier featured" data-animate><span class="tag">MVP</span><h3>Launch Crew</h3><div class="price">฿420K</div><ul><li>brand refresh</li><li>campaign system</li><li>3 deliverables</li><li>launch support</li></ul></div>
      <div class="tier" data-animate><span class="tag">RETAINER</span><h3>Creative Partner</h3><div class="price">฿95K / ด.</div><ul><li>monthly art direction</li><li>content studio</li><li>quarterly campaign</li><li>insight digest</li></ul></div>
    </div>
    <p class="rail-hint" data-animate>ราคาตัวอย่างสำหรับ template · ขอบเขตจริงขึ้นกับโจทย์และทีมที่ต้องใช้</p>
  </div>
  ${foot("Engagement · sprint / launch / retainer", "09")}
</section>

<section class="slide">
  ${head("10", "Next move", "เริ่มจากโจทย์ที่กล้องเห็นได้")}
  <div class="content mega-cta">
    <div>
      <div class="eyebrow" data-animate>Pitch day</div>
      <h2 data-words>มี brief ที่ยังไม่กล้าเริ่ม?<br>เอามาให้เราถาม</h2>
      <p class="lead" data-animate>เริ่มจากโจทย์จริงใน 30 นาที เราเปลี่ยนเป็นคำถามที่ทีมอยากตอบ แล้วเลือกไอเดียที่ควรลงมือก่อน</p>
    </div>
    <aside class="mega-contact" data-animate>
      <h3>BOOK A<br>PITCH DAY</h3>
      <p>30 นาที · Wardrobe room หรือ video call<br>วันจันทร์–พฤหัสบดี 10:00–17:00</p>
      <a href="mailto:hello@jaifai.example">จองวันแคมเปญรีวิว</a>
    </aside>
  </div>
  ${foot("ใจไฟ สตูดิโอ · ขอบคุณที่กล้าถาม", "10")}
</section>
`,
};
