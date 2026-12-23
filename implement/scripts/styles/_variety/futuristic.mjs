// Futuristic Signal Lab v2: a cinematic smart-city operating system briefing.
// Palette, angular cuts, telemetry grid and Oxanium/Chakra Petch identity are inherited from the catalog style.
const S = '[data-style="futuristic"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>NECTAR CITY OS</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · LIVE SYSTEM / 2573</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;

export default {
  id: "futuristic",
  extends: true,
  category: "tech",
  register: "product",
  transition: "wipe",
  routing: {
    useWhen: "A technology or public-sector team presents an AI, smart-city, sensing, or systems vision to decision-makers",
    fonts: "Oxanium EN · Chakra Petch TH",
    grammar: "telemetry field, coordinate labels, cut-corner control panels, cyan signal paths, city night imagery, data-drawn architecture",
    avoid: "random neon glow, monospace body copy, glowing every object, vague AI marketing, generic dashboard cards",
  },
  credits: "Aarhus city center by night from drone by SmartDrones Aarhus / Wikimedia Commons (CC0 1.0).",
  css: String.raw`
html${S}{--hdr-ink:#e9fbff;--hdr-muted:#91b9c8;--hdr-accent:#49d6ff;--ok:#5ee6a7;--warn:#ffb000;--bad:#ff6b7a;--media-r:0px;--person-r:50%;--slide-bg:#060d13}
${S} .slide{--slide-bg:radial-gradient(80% 110% at 82% 10%,rgba(73,214,255,.16),transparent 42%),radial-gradient(55% 70% at 8% 95%,rgba(255,176,0,.11),transparent 48%),linear-gradient(118deg,#071019,#05090f 48%,#081821);background-color:#060d13;isolation:isolate}
${S} .slide::before{height:2px;background:linear-gradient(90deg,#49d6ff 0 64%,#ffb000 64% 78%,transparent 78%)}
${S} .slide::after{top:auto;bottom:8%;right:3%;font-size:min(270px,31vh);opacity:.045;color:#49d6ff;-webkit-text-stroke:1px rgba(73,214,255,.24)}
${S} .content::before{content:"";position:absolute;inset:7% 2.5% 5% 2.5%;pointer-events:none;z-index:-1;opacity:.8;background:linear-gradient(90deg,transparent 0 5%,rgba(73,214,255,.08) 5% calc(5% + 1px),transparent calc(5% + 1px) 95%,rgba(73,214,255,.08) 95% calc(95% + 1px),transparent calc(95% + 1px)),repeating-linear-gradient(0deg,transparent 0 31px,rgba(73,214,255,.045) 31px 32px);mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}
${S} .content::after{content:"";position:absolute;left:0;right:0;top:12%;height:1px;z-index:-1;background:linear-gradient(90deg,transparent,rgba(73,214,255,.7),transparent);box-shadow:0 0 20px rgba(73,214,255,.45);opacity:.42;transform:translateY(-10px)}
${S} .slide.active .content::after{animation:futScan 5.8s linear infinite}
@keyframes futScan{0%{transform:translateY(-10px);opacity:0}12%{opacity:.52}85%{opacity:.2}100%{transform:translateY(500px);opacity:0}}
${S} .slide{padding-bottom:16px}
${S} .content{padding-top:12px!important;padding-bottom:0!important}
${S} .header{padding-bottom:12px;border-bottom:1px solid rgba(73,214,255,.18)}
${S} .mark{box-shadow:0 0 0 1px rgba(73,214,255,.65),8px 8px 0 rgba(73,214,255,.08);font-family:var(--display)}
${S} .brand-text strong{letter-spacing:.05em}
${S} .brand-text span,.kicker,.footer,.stat-label,.tag,.pill{letter-spacing:.06em}
${S} .kicker{color:#d3f5ff}
${S} .kicker b{color:#ffd36a}
${S} .footer{border-top:1px solid rgba(73,214,255,.16);padding-top:10px}
${S} .footer span:first-child{color:#c3dce6}
${S} .footer span:last-child{color:#49d6ff;font-weight:800}
${S} h1,${S} h2{text-shadow:0 10px 30px rgba(0,0,0,.4)}
${S} h2{font-size:clamp(31px,3.4vw,46px)}
${S} .lead{color:#c4dce8}
${S} p{color:#9fb8c7}
${S} .eyebrow{color:#8ce9ff!important;letter-spacing:.15em}
${S} .eyebrow::before{height:1px;background:linear-gradient(90deg,#49d6ff,transparent)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{color:#65e7ff;-webkit-text-fill-color:currentColor}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{position:relative;background:linear-gradient(145deg,rgba(15,38,50,.96),rgba(7,17,25,.98));border:1px solid rgba(73,214,255,.34);box-shadow:inset 0 1px 0 rgba(229,244,255,.08),0 24px 48px rgba(0,0,0,.28);clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,18px 100%,0 calc(100% - 18px))}
${S} .card::before,${S} .flow-step::before{content:"";position:absolute;left:18px;right:18px;top:0;height:2px;background:linear-gradient(90deg,#49d6ff,rgba(73,214,255,0));opacity:.75}
${S} .card:hover{border-color:rgba(73,214,255,.68);box-shadow:inset 0 1px 0 rgba(229,244,255,.12),0 28px 60px rgba(0,0,0,.36)}
${S} .card h3{color:#e9fbff}
${S} .tag,${S} .pill{background:rgba(73,214,255,.08);border-color:rgba(73,214,255,.35);color:#a8efff}
${S} .big-number{font-family:var(--display);font-size:clamp(38px,4vw,58px)}
${S} .banner{background:linear-gradient(120deg,rgba(13,44,56,.98),rgba(25,23,35,.98));border-color:rgba(255,176,0,.6);box-shadow:inset 4px 0 0 #ffb000,0 20px 50px rgba(0,0,0,.34)}
${S} .mini-table{border-radius:0;border-color:rgba(73,214,255,.34)}
${S} .mini-table th{background:#0b2734;color:#bff6ff;border-bottom-color:rgba(73,214,255,.38)}
${S} .mini-table td{border-bottom-color:rgba(73,214,255,.15)}
${S} .mini-table tr:last-child td{border-bottom:0}
${S} .mini-table td:first-child{color:#e9fbff}
${S} .track{height:11px;background:#102630;border:1px solid rgba(73,214,255,.16)}
${S} .fill{background:linear-gradient(90deg,#158ba8,#49d6ff 65%,#d3fbff);box-shadow:0 0 18px rgba(73,214,255,.4)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#a76600,#ffb000 70%,#ffe5a6)}
${S} .bar label{color:#d6f7ff}
${S} .bar strong{color:#8ed9eb}
${S} .ring{background:conic-gradient(var(--rc,#49d6ff) calc(var(--p,0)*1%),rgba(73,214,255,.12) 0);box-shadow:0 0 0 1px rgba(73,214,255,.22),inset 0 0 36px rgba(73,214,255,.08),0 20px 46px rgba(0,0,0,.3)}
${S} .ring::before{inset:13px;background:#07131c;border:1px solid rgba(73,214,255,.2)}
${S} .ring span{color:#e8fcff}
${S} .timeline{padding-top:42px}
${S} .timeline::before{top:13px;height:1px;background:linear-gradient(90deg,#49d6ff,#ffb000);box-shadow:0 0 16px rgba(73,214,255,.38)}
${S} .timeline li::before{top:-35px;background:#07131c;border-color:#49d6ff;box-shadow:0 0 0 5px rgba(73,214,255,.1),0 0 18px rgba(73,214,255,.5)}
${S} .timeline time{color:#7feaff;font-family:var(--display)}
${S} .timeline strong{color:#f1fdff}
${S} .timeline span{color:#a1bdca}
${S} .era{background:linear-gradient(145deg,rgba(13,29,40,.98),rgba(6,14,20,.98))}
${S} .era.old{opacity:.92;border-color:rgba(150,170,183,.28)}
${S} .era.now{border-color:rgba(73,214,255,.85);box-shadow:inset 0 0 0 1px rgba(73,214,255,.12),0 26px 60px rgba(0,0,0,.32)}
${S} .era h3{color:#e8fbff}
${S} .era li{color:#a9c4d2}
${S} .bento{gap:16px;grid-template-rows:repeat(2,minmax(0,1fr));height:min(48vh,350px)}
${S} .bento>.card{min-height:0;padding:18px 22px}
${S} .bento>.w2{background:linear-gradient(135deg,rgba(12,47,59,.98),rgba(10,23,33,.98))}
${S} .bento .cap-head{display:flex;align-items:center;gap:12px;margin-bottom:10px}
${S} .cap-icon{width:42px;height:42px;display:grid;place-items:center;flex:none;background:rgba(73,214,255,.08);border:1px solid rgba(73,214,255,.32);color:#63e5ff;clip-path:polygon(0 0,82% 0,100% 18%,100% 100%,0 100%)}
${S} .cap-icon .ph-icon{width:24px;height:24px}
${S} .cap-metric{font-family:var(--display);font-size:29px;color:#ffd36a;line-height:1;margin-top:8px}
${S} .fut-cover{--cover-ink:#f2feff;--scrim:linear-gradient(90deg,rgba(3,8,14,.93) 0%,rgba(3,8,14,.73) 46%,rgba(3,8,14,.28) 100%),linear-gradient(0deg,rgba(4,10,15,.82),transparent 44%)}
${S} .fut-cover .cover-media img{filter:saturate(.7) contrast(1.08)}
${S} .fut-cover .cover-media::before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,rgba(73,214,255,.12) 1px,transparent 1px),linear-gradient(rgba(73,214,255,.1) 1px,transparent 1px);background-size:54px 54px;mask-image:linear-gradient(90deg,#000,transparent 72%);opacity:.65}
${S} .fut-cover .content{max-width:none;padding-top:28px}
${S} .fut-cover-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(300px,.7fr);gap:clamp(28px,5vw,78px);align-items:center;width:100%}
${S} .fut-cover h1{font-size:clamp(44px,5.5vw,76px);max-width:760px}
${S} .fut-cover .lead{max-width:690px}
${S} .fut-hud{position:relative;padding:22px;background:linear-gradient(145deg,rgba(5,17,25,.88),rgba(4,10,16,.76));border:1px solid rgba(73,214,255,.36);box-shadow:inset 0 0 0 1px rgba(73,214,255,.06),0 30px 70px rgba(0,0,0,.35);clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)}
${S} .fut-hud::before{content:"";position:absolute;left:14px;right:14px;top:0;height:2px;background:linear-gradient(90deg,#49d6ff,#ffb000)}
${S} .hud-line{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid rgba(73,214,255,.14);font-size:13.6px;color:#b8dbe5}
${S} .hud-line:last-child{border-bottom:0}
${S} .hud-line b{color:#effeff;font-family:var(--display);font-weight:600}
${S} .hud-pulse{display:flex;align-items:center;gap:10px;margin-bottom:14px;color:#b9f7ff;font:800 13.6px/1.4 var(--sans);letter-spacing:.13em}
${S} .hud-pulse i{width:9px;height:9px;border-radius:50%;background:#5ee6a7;box-shadow:0 0 0 5px rgba(94,230,167,.1),0 0 18px rgba(94,230,167,.6);animation:hudBeat 2.8s ease-in-out infinite}
@keyframes hudBeat{50%{transform:scale(.72);opacity:.55}}
${S} .fut-cover .header{padding:8px 12px;margin:-8px -12px 0;background:rgba(2,9,15,.74);border-bottom-color:rgba(73,214,255,.3)}
${S} .fut-cover .credit{left:auto;right:30px;bottom:62px;max-width:min(430px,42vw);background:rgba(1,6,11,.92);border:1px solid rgba(73,214,255,.32);box-shadow:0 8px 24px rgba(0,0,0,.28);z-index:6;white-space:normal}
${S} .fut-arch{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(250px,.55fr);gap:24px;align-items:stretch;height:min(50vh,355px)}
${S} .fut-board{position:relative;min-height:0;padding:14px;background:radial-gradient(circle at 52% 50%,rgba(73,214,255,.1),transparent 44%),linear-gradient(150deg,rgba(7,24,34,.98),rgba(4,12,18,.98));border:1px solid rgba(73,214,255,.38);box-shadow:inset 0 0 0 1px rgba(73,214,255,.06),0 28px 60px rgba(0,0,0,.34);clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,0 100%)}
${S} .fut-board .hotspots{height:100%;min-height:0}
${S} .fut-board svg{width:100%;height:100%}
${S} .fut-board .hotspot{background:#0d3747;border-color:#bff8ff;color:#e9feff;box-shadow:0 0 0 5px rgba(73,214,255,.1),0 8px 24px rgba(0,0,0,.45)}
${S} .fut-board .hotspot[aria-expanded=true]{background:#ffb000;border-color:#fff3cf;color:#101008}
${S} .fut-board .hs-pop{background:#081923;border-color:rgba(73,214,255,.45);box-shadow:0 24px 50px rgba(0,0,0,.5)}
${S} .fut-board .hs-pop h3{color:#e8feff}
${S} .fut-side{padding:20px 20px 16px;background:linear-gradient(150deg,rgba(15,42,53,.96),rgba(6,16,24,.98));border-left:2px solid #ffb000;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
${S} .fut-side h3{font-size:16px;letter-spacing:.03em;color:#ffd36a}
${S} .fut-side ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:11px}
${S} .fut-side li{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;font-size:15px;line-height:1.5;color:#c6dce5}
${S} .fut-index{font-family:var(--display);font-size:13.6px;color:#49d6ff;border:1px solid rgba(73,214,255,.3);padding:3px 6px}
${S} .fut-chart-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(220px,.55fr);gap:18px;align-items:stretch}
${S} .fut-chart-card{position:relative;padding:12px 18px 8px;background:linear-gradient(150deg,rgba(11,31,42,.97),rgba(4,12,18,.98));border:1px solid rgba(73,214,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.05);clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)}
${S} .fut-chart-card svg{display:block;width:100%;max-height:285px}
${S} .fut-chart-card .gridline{stroke:rgba(73,214,255,.13);stroke-width:1}
${S} .fut-chart-card .axis{fill:#9abac7;font:11px var(--sans)}
${S} .fut-chart-card :is(.series,.line){fill:none;stroke:#49d6ff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 7px rgba(73,214,255,.5))}
${S} .fut-chart-card :is(.series,.line).alt{stroke:#ffb000;filter:drop-shadow(0 0 7px rgba(255,176,0,.35))}
${S} .fut-chart-card .area{fill:url(#futureArea)}
${S} .fut-chart-card .dot{fill:#eaffff;stroke:#49d6ff;stroke-width:3}
${S} .chart-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:8px}
${S} .chart-head strong{font-size:15px;color:#dffaff}
${S} .chart-head span{font:700 13.6px/1.4 var(--sans);color:#ffd36a}
${S} .fut-chart-note{padding:20px;background:linear-gradient(150deg,rgba(17,37,46,.98),rgba(9,18,25,.98));border:1px solid rgba(73,214,255,.24);box-shadow:inset 3px 0 0 #49d6ff}
${S} .fut-chart-note .big-number{font-size:48px;margin-bottom:4px}
${S} .fut-chart-note ul{margin:14px 0 0;padding-left:18px;color:#a8c4d0;font-size:13.5px;line-height:1.55}
${S} .fut-chart-note li{margin:5px 0;font-size:15px;line-height:1.52}
${S} .tabs [role=tablist]{gap:5px;margin-bottom:13px}
${S} .tabs [role=tab]{font-family:var(--sans);border-radius:0;border-color:rgba(73,214,255,.3);color:#bfeaf5;background:rgba(5,18,26,.6);clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)}
${S} .tabs [role=tab][aria-selected=true]{background:#49d6ff;border-color:#49d6ff;color:#041016}
${S} .fut-roadmap{position:relative}
${S} .fut-roadmap .timeline{grid-auto-columns:minmax(0,1fr)}
${S} .fut-roadmap .timeline li{padding:8px 10px 0;border-top:1px solid rgba(73,214,255,.16)}
${S} .fut-roadmap .timeline span{font-size:13.6px;line-height:1.45}
${S} .fut-roadmap .timeline time{font-size:clamp(18px,1.75vw,24px)}
${S} .fut-roadmap .timeline li::before{top:-36px}
${S} .fut-roadmap .timeline strong{font-size:14px;line-height:1.36}
${S} .fut-yearmark{position:absolute;right:1%;bottom:10px;overflow:hidden;font:900 clamp(100px,17vw,230px)/.8 var(--display);letter-spacing:-.08em;color:rgba(73,214,255,.055);-webkit-text-stroke:1px rgba(73,214,255,.12);pointer-events:none}
${S} .fut-compare-viz{display:flex;align-items:center;gap:8px;margin:14px 0 4px;min-height:55px}
${S} .fut-node{position:relative;width:34px;height:34px;border:1px solid rgba(73,214,255,.5);background:#0a2430;clip-path:polygon(0 0,80% 0,100% 20%,100% 100%,20% 100%,0 80%);box-shadow:inset 0 0 18px rgba(73,214,255,.08)}
${S} .fut-node::after{content:"";position:absolute;inset:10px;background:#49d6ff;opacity:.55}
${S} .fut-link{height:1px;flex:1;background:linear-gradient(90deg,#49d6ff,#ffb000);opacity:.65;position:relative}
${S} .fut-link::after{content:"";position:absolute;right:0;top:-3px;border-left:6px solid #ffb000;border-top:3px solid transparent;border-bottom:3px solid transparent}
${S} .fut-legacy{display:grid;gap:7px;margin-top:14px}
${S} .fut-legacy i{display:block;height:8px;background:rgba(182,195,205,.16);border-left:3px solid rgba(255,107,122,.65)}
${S} .fut-legacy i:nth-child(2){width:82%}.fut-legacy i:nth-child(3){width:57%}
${S} .fut-rings{display:grid;grid-template-columns:minmax(0,.9fr) minmax(340px,1.1fr);gap:28px;align-items:center}
${S} .fut-rings .rings{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
${S} .fut-rings .ring{width:min(210px,16vw);min-width:150px}
${S} .fut-rings .ring span{font-size:clamp(24px,2.7vw,38px);color:#f0feff}
${S} .fut-rings .ring-label{font-size:15px;color:#bfdce6;line-height:1.5}
${S} .fut-accuracy{position:relative;padding:24px 26px;background:linear-gradient(145deg,rgba(13,37,49,.97),rgba(5,13,20,.98));border:1px solid rgba(73,214,255,.32);box-shadow:inset 0 0 0 1px rgba(73,214,255,.05),0 24px 56px rgba(0,0,0,.3);clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)}
${S} .fut-accuracy::after{content:"99.98";position:absolute;right:12px;bottom:2px;font:900 95px/.8 var(--display);color:rgba(73,214,255,.05);letter-spacing:-.08em}
${S} .fut-accuracy h3{color:#e8fcff}
${S} .fut-accuracy p{font-size:15px;color:#a7c1ce}
${S} .fut-risk table{font-size:13.6px}
${S} .fut-risk .mini-table th:nth-child(1){width:21%}
${S} .fut-risk .mini-table th:nth-child(2){width:35%}
${S} .fut-risk .mini-table th:nth-child(3){width:20%}
${S} .fut-law{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}
${S} .fut-law div{padding:12px 14px;border:1px solid rgba(73,214,255,.2);background:rgba(7,22,31,.75);color:#c5dce4;font-size:13.6px;line-height:1.5}
${S} .fut-law b{display:block;color:#ffd36a;font-size:13.6px;letter-spacing:.08em;margin-bottom:3px}
${S} .fut-close{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(270px,.55fr);gap:34px;align-items:center}
${S} .fut-close h1{font-size:clamp(48px,7vw,96px);line-height:1.14;max-width:850px}
${S} .fut-sonar{position:relative;width:min(310px,24vw);aspect-ratio:1;margin:0 auto;border:1px solid rgba(73,214,255,.36);border-radius:50%;background:radial-gradient(circle,#49d6ff 0 2px,transparent 3px),repeating-radial-gradient(circle,transparent 0 26px,rgba(73,214,255,.16) 27px 28px);box-shadow:inset 0 0 60px rgba(73,214,255,.08),0 0 0 12px rgba(73,214,255,.03),0 35px 70px rgba(0,0,0,.25)}
${S} .fut-sonar::before{content:"";position:absolute;inset:12%;border-radius:50%;background:conic-gradient(from 0deg,rgba(73,214,255,.46),transparent 24%);animation:sonarSweep 4.8s linear infinite;mask-image:radial-gradient(circle,transparent 0 18%,#000 19%)}
${S} .fut-sonar::after{content:"";position:absolute;inset:43%;border-radius:50%;border:1px solid #ffb000;box-shadow:0 0 30px rgba(255,176,0,.28)}
@keyframes sonarSweep{to{transform:rotate(1turn)}}
${S} .fut-close .tagrow{margin-top:24px}
${S} .slide.active [data-animate]{animation-name:futReveal}
${S} .slide.active [data-words] .w{animation-name:futWord}
@keyframes futReveal{from{opacity:0;transform:translateY(20px) scale(.985);clip-path:inset(-.45em 0 100% -.45em);filter:brightness(1.45)}to{opacity:1;transform:none;clip-path:inset(-.45em);filter:none}}
@keyframes futWord{from{opacity:0;transform:translateY(.55em);filter:blur(7px);clip-path:inset(-.45em -.45em 100% -.45em)}to{opacity:1;transform:none;filter:none;clip-path:inset(-.45em)}}
${S} .slide.active .fut-board{animation:futBoardIn .9s cubic-bezier(.16,1,.3,1) both}
@keyframes futBoardIn{from{opacity:0;transform:perspective(1000px) rotateX(2deg) scale(.97);clip-path:inset(0 100% 0 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@media(max-width:1000px){
  ${S} .fut-cover-grid,${S} .fut-arch,${S} .fut-chart-grid,${S} .fut-rings,${S} .fut-close{grid-template-columns:1fr}
  ${S} .fut-hud{max-width:620px}
  ${S} .fut-rings .ring{width:170px}
}
@media(max-width:720px){
  ${S} .slide{background-color:#060d13}
  ${S} .slide:not(.s-cover){background:radial-gradient(80% 40% at 92% 0,rgba(73,214,255,.16),transparent 58%),linear-gradient(180deg,#07131d,#050a10)!important}
  ${S} .content::before,${S} .content::after,${S} .fut-yearmark{display:none}
  ${S} .fut-cover .content{padding:18px;background:rgba(2,9,15,.82);border:1px solid rgba(73,214,255,.28)}
  ${S} .fut-cover .credit{position:static;justify-self:start;left:auto;right:auto;bottom:auto;max-width:calc(100% - 32px);margin:2px 16px 8px;white-space:normal}
  ${S} .card,${S} .fut-board,${S} .fut-hud,${S} .fut-accuracy,${S} .fut-close{clip-path:none!important}
  ${S} .fut-arch{height:auto!important}
  ${S} .fut-board{min-height:0}
  ${S} .fut-board .hotspots{min-height:0;height:270px!important}
  ${S} .fut-board svg{height:100%!important;min-height:0}
  ${S} .hotspot{width:40px;height:40px;margin:-20px 0 0 -20px;font-size:16px;color:#fff!important;background:#0d3747;border-color:#e9feff}
  ${S} .fut-side{border-left-width:3px;border-top:1px solid rgba(255,176,0,.3)}
  ${S} .bento{height:auto!important;grid-template-rows:none!important;grid-auto-rows:auto!important}
  ${S} .bento>.card{min-height:0!important}
  ${S} .fut-law{grid-template-columns:1fr}
  ${S} .fut-rings .rings{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .fut-rings .ring{width:min(150px,40vw);min-width:0}
  ${S} .fut-sonar{width:230px}
  ${S} .fut-accuracy::after{display:none}
  ${S} .fut-close h1{font-size:clamp(38px,11vw,58px)}
}
@media print{${S} .content::after,${S} .fut-sonar::before{animation:none!important;opacity:.2!important}${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active s-cover fut-cover">
  <div class="cover-media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Aarhus_city_center_by_night_from_drone.jpg/1920px-Aarhus_city_center_by_night_from_drone.jpg" alt="ภาพทางอากาศของเมืองตอนกลางคืน" width="1920" height="1372" loading="eager" fetchpriority="high" decoding="async"></div>
  ${head("01", "SMART CITY / VISION 2030", "NECTAR CITY OS")}
  <div class="content">
    <div class="fut-cover-grid">
      <div>
        <div class="eyebrow" data-animate>NECTAR CITY OS / SHOWCASE DATA</div>
        <h1 data-words>เมืองที่คิดล่วงหน้า<br><span class="grad">ด้วย AI และข้อมูลเรียลไทม์</span></h1>
        <p class="lead" data-animate>NECTAR CITY OS เชื่อมเซนเซอร์ การจราจร และบริการสาธารณะเป็นระบบเดียว เพื่อให้ผู้บริหารเมืองเห็นสัญญาณผิดปกติก่อนเกิดเหตุ</p>
        <div class="tagrow" data-animate><span class="tag">1,200 จุดวัด</span><span class="tag">AI แบบอธิบายได้</span><span class="tag">SLA 99.98%</span></div>
      </div>
      <aside class="fut-hud" data-animate aria-label="สรุประบบภาพรวม">
        <div class="hud-pulse"><i></i>SYSTEM ONLINE / 07:42 ICT</div>
        <div class="hud-line"><span>พื้นที่นำร่อง</span><b>12 เขต</b></div>
        <div class="hud-line"><span>สัญญาณที่ประมวลผล</span><b>8.4 ล้าน/วัน</b></div>
        <div class="hud-line"><span>เวลาตอบสนองเฉลี่ย</span><b>1.8 วินาที</b></div>
        <div class="hud-line"><span>ความพร้อมระบบ</span><b>99.98%</b></div>
      </aside>
    </div>
  </div>
  <span class="credit">ภาพ: SmartDrones Aarhus / Wikimedia Commons (CC0 1.0)</span>
  ${foot("NECTAR CITY OS · ข้อมูลสาธิตสำหรับงานนำเสนอ", "01")}
</section>

<section class="slide">
  ${head("02", "SYSTEM ARCHITECTURE", "SENSE → DECIDE → ACT")}
  <div class="content">
    <div class="eyebrow" data-animate>SYSTEM MAP / HOTSPOTS</div>
    <h2 data-animate>สถาปัตยกรรมเดียว<br>ที่เชื่อมทุกจุดตัดสินใจ</h2>
    <div class="fut-arch">
      <div class="fut-board" data-animate>
        <div class="hotspots" aria-label="แผนผังระบบ NECTAR CITY OS">
          <svg viewBox="0 0 760 420" role="img" aria-label="แผนผังสี่ชั้นตั้งแต่เซนเซอร์ถึงการสั่งการ">
            <defs>
              <linearGradient id="archLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#49d6ff"/><stop offset="1" stop-color="#ffb000"/></linearGradient>
              <filter id="archGlow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <g opacity=".28" stroke="#49d6ff" stroke-width="1">
              <path d="M30 60h700M30 140h700M30 220h700M30 300h700M30 380h700"/>
              <path d="M70 24v372M190 24v372M310 24v372M430 24v372M550 24v372M670 24v372"/>
            </g>
            <g fill="none" stroke="url(#archLine)" stroke-width="3" stroke-linecap="round" filter="url(#archGlow)" data-draw>
              <path pathLength="1" d="M110 330H236V126H350"/>
              <path pathLength="1" d="M350 126H455V248H560"/>
              <path pathLength="1" d="M350 126H512V74H650"/>
              <path pathLength="1" d="M560 248H650V188"/>
            </g>
            <g font-family="Oxanium, sans-serif" font-size="15" fill="#dffcff" text-anchor="middle">
              <g><rect x="54" y="292" width="112" height="74" fill="#0a2632" stroke="#49d6ff"/><text x="110" y="324">EDGE SENSE</text><text x="110" y="344" font-size="11" fill="#8fb9c8">1,200 NODES</text></g>
              <g><rect x="306" y="88" width="132" height="74" fill="#12303b" stroke="#49d6ff"/><text x="372" y="120">TWIN CORE</text><text x="372" y="140" font-size="11" fill="#8fb9c8">REALTIME MODEL</text></g>
              <g><rect x="498" y="214" width="148" height="74" fill="#182c31" stroke="#ffb000"/><text x="572" y="246">ORCHESTRATE</text><text x="572" y="266" font-size="11" fill="#b7c8cd">POLICY ENGINE</text></g>
              <g><rect x="574" y="36" width="152" height="74" fill="#0b2633" stroke="#49d6ff"/><text x="650" y="68">CITY OPS</text><text x="650" y="88" font-size="11" fill="#8fb9c8">HUMAN APPROVAL</text></g>
            </g>
            <g fill="#5ee6a7"><circle cx="110" cy="292" r="4"/><circle cx="372" cy="88" r="4"/><circle cx="572" cy="214" r="4"/><circle cx="650" cy="36" r="4"/></g>
          </svg>
          <button class="hotspot" style="--x:14.5%;--y:78%" aria-controls="fut-hs1" aria-expanded="false">1</button>
          <button class="hotspot" style="--x:49%;--y:29%" aria-controls="fut-hs2" aria-expanded="false">2</button>
          <button class="hotspot" style="--x:75%;--y:61%" aria-controls="fut-hs3" aria-expanded="false">3</button>
          <div class="hs-pop" id="fut-hs1" style="--x:14.5%;--y:78%" hidden><h3>Edge Sense</h3><p>ประมวลผลภาพและเสียงที่จุดติดตั้ง เพื่อลดข้อมูลที่ต้องส่งกลับศูนย์กลาง</p></div>
          <div class="hs-pop" id="fut-hs2" style="--x:49%;--y:29%" hidden><h3>Twin Core</h3><p>แบบจำลองเมืองคู่ขนานทดสอบผลก่อนสั่งระบบจริง และเก็บเหตุผลของทุกคำแนะนำ</p></div>
          <div class="hs-pop left" id="fut-hs3" style="--x:75%;--y:61%" hidden><h3>Orchestrate</h3><p>แปลงคำแนะนำเป็นลำดับปฏิบัติงาน พร้อมจุดอนุมัติของเจ้าหน้าที่</p></div>
        </div>
      </div>
      <aside class="fut-side" data-animate>
        <h3>หลักควบคุม / CONTROL NOTES</h3>
        <ul>
          <li><span class="fut-index">01</span><span>ทุกคำแนะนำต้องมีเหตุผลและแหล่งข้อมูลย้อนกลับได้</span></li>
          <li><span class="fut-index">02</span><span>คำสั่งที่กระทบพื้นที่สาธารณะต้องมีมนุษย์อนุมัติ</span></li>
          <li><span class="fut-index">03</span><span>ระบบสำรองทำงานภายใน 30 วินาทีเมื่อขาดสัญญาณหลัก</span></li>
          <li><span class="fut-index">04</span><span>ข้อมูลส่วนบุคคลถูกแยกชั้นก่อนเข้าสู่แบบจำลอง</span></li>
        </ul>
      </aside>
    </div>
  </div>
  ${foot("สถาปัตยกรรมระบบ · แตะหมายเลขเพื่อดูรายละเอียด", "02")}
</section>

<section class="slide">
  ${head("03", "CAPABILITY BENTO", "WHAT THE CITY CAN DO")}
  <div class="content">
    <div class="eyebrow" data-animate>OPERATING PRIMITIVES</div>
    <h2 data-animate>สี่ความสามารถหลัก<br>ของเมืองที่มองเห็นอนาคต</h2>
    <div class="bento">
      <div class="card w2 h2 a1" data-animate>
        <div class="cap-head"><span class="cap-icon"><span class="ph-icon" data-phosphor-icon="broadcast" data-phosphor-weight="regular" aria-hidden="true"></span></span><h3>สัญญาณเมืองแบบเรียลไทม์</h3></div>
        <p>รวมข้อมูลจากกล้อง เซนเซอร์คุณภาพอากาศ ท่อระบายน้ำ และรถประจำทางในไทม์ไลน์เดียว</p>
        <div class="cap-metric" data-count="8.4" data-dec="1">8.4</div>
        <div class="stat-label">ล้านเหตุการณ์ที่ประมวลผลต่อวัน</div>
        <svg viewBox="0 0 390 80" class="chart" aria-hidden="true" style="margin-top:14px"><path class="line" pathLength="1" d="M4 66 42 58 80 62 118 40 156 46 194 28 232 32 270 18 308 24 346 10 386 14"/><path class="area" d="M4 66 42 58 80 62 118 40 156 46 194 28 232 32 270 18 308 24 346 10 386 14V80H4Z"/></svg>
      </div>
      <div class="card a2" data-animate>
        <div class="cap-head"><span class="cap-icon"><span class="ph-icon" data-phosphor-icon="intersect" data-phosphor-weight="light" aria-hidden="true"></span></span><h3>ตรวจเหตุผิดปกติ</h3></div>
        <div class="cap-metric">92%</div><div class="stat-label">ตรวจพบเหตุทดสอบก่อนแจ้งประชาชน</div>
      </div>
      <div class="card a3" data-animate>
        <div class="cap-head"><span class="cap-icon"><span class="ph-icon" data-phosphor-icon="git-branch" data-phosphor-weight="regular" aria-hidden="true"></span></span><h3>จำลองผลกระทบ</h3></div>
        <div class="cap-metric">4</div><div class="stat-label">สถานการณ์ที่ทดสอบก่อนปรับสัญญาณไฟ</div>
      </div>
      <div class="card a1" data-animate>
        <div class="cap-head"><span class="cap-icon"><span class="ph-icon" data-phosphor-icon="pulse" data-phosphor-weight="regular" aria-hidden="true"></span></span><h3>ติดตามระดับบริการ</h3></div>
        <div class="cap-metric">SLA</div><div class="stat-label">เห็นเวลาตอบสนองของทุกบริการในหน้าจอเดียว</div>
      </div>
      <div class="card a2" data-animate>
        <div class="cap-head"><span class="cap-icon"><span class="ph-icon" data-phosphor-icon="scan" data-phosphor-weight="light" aria-hidden="true"></span></span><h3>ทำแผนที่ความเสี่ยงรายพื้นที่</h3></div>
        <p>เชื่อมข้อมูลน้ำท่วม ความหนาแน่นประชาชน และระยะรถฉุกเฉิน เพื่อจัดลำดับจุดเฝ้าระวัง</p>
      </div>
    </div>
  </div>
  ${foot("ความสามารถหลักของระบบ", "03")}
</section>

<section class="slide">
  ${head("04", "ADOPTION CURVE", "AI DECISION LAYER")}
  <div class="content">
    <div class="eyebrow" data-animate>TREND / SELECT SEGMENT</div>
    <h2 data-animate>เส้นโค้งการใช้งาน<br>เร่งตัวหลังทดสอบนำร่อง</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกกลุ่มบริการ">
        <button role="tab" id="fut-t1" aria-controls="fut-p1" aria-selected="true">บริการประชาชน</button>
        <button role="tab" id="fut-t2" aria-controls="fut-p2">การจราจร</button>
        <button role="tab" id="fut-t3" aria-controls="fut-p3">ระบบสาธารณูปโภค</button>
      </div>
      <div role="tabpanel" id="fut-p1" aria-labelledby="fut-t1" class="fut-chart-grid">
        <div class="fut-chart-card">
          <div class="chart-head"><strong>สัดส่วนบริการที่ใช้ AI ช่วยตัดสินใจ</strong><span>% / 2026–2030</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟเส้นแสดงการใช้งานเพิ่มจาก 18 เป็น 96 เปอร์เซ็นต์">
            <defs><linearGradient id="futureArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#49d6ff" stop-opacity=".34"/><stop offset="1" stop-color="#49d6ff" stop-opacity="0"/></linearGradient></defs>
            <g class="gridline"><path d="M52 48H610M52 108H610M52 168H610M52 228H610M52 270H610"/></g>
            <g class="axis"><text x="14" y="52">100</text><text x="22" y="112">75</text><text x="22" y="172">50</text><text x="22" y="232">25</text><text x="28" y="274">0</text><text x="54" y="292">2026</text><text x="184" y="292">2027</text><text x="314" y="292">2028</text><text x="444" y="292">2029</text><text x="570" y="292">2030</text></g>
            <path class="area" d="M60 270 190 212 320 156 450 102 580 72V270Z"/>
            <path class="line" pathLength="1" d="M60 270 190 212 320 156 450 102 580 72"/>
            <g class="dot"><circle cx="60" cy="270" r="5"/><circle cx="190" cy="212" r="5"/><circle cx="320" cy="156" r="5"/><circle cx="450" cy="102" r="5"/><circle cx="580" cy="72" r="5"/></g>
          </svg>
        </div>
        <aside class="fut-chart-note"><div class="big-number">18→96%</div><div class="stat-label">การใช้งานในบริการนำร่อง</div><ul><li>นำร่อง 12 เขต</li><li>06 เดือนแรกวัดผลทุกรอบสัปดาห์</li><li>เกณฑ์หยุดระบบหากผลลัพธ์ต่ำกว่า 85%</li></ul></aside>
      </div>
      <div role="tabpanel" id="fut-p2" aria-labelledby="fut-t2" class="fut-chart-grid" hidden>
        <div class="fut-chart-card">
          <div class="chart-head"><strong>สัดส่วนทางแยกที่ใช้ AI ปรับรอบสัญญาณ</strong><span>% / 2026–2030</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟเส้นการจราจรเพิ่มจาก 12 เป็น 91 เปอร์เซ็นต์">
            <defs><linearGradient id="futureArea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb000" stop-opacity=".32"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></linearGradient></defs>
            <g class="gridline"><path d="M52 48H610M52 108H610M52 168H610M52 228H610M52 270H610"/></g>
            <g class="axis"><text x="14" y="52">100</text><text x="22" y="112">75</text><text x="22" y="172">50</text><text x="22" y="232">25</text><text x="28" y="274">0</text><text x="54" y="292">2026</text><text x="184" y="292">2027</text><text x="314" y="292">2028</text><text x="444" y="292">2029</text><text x="570" y="292">2030</text></g>
            <path class="area" style="fill:url(#futureArea2)" d="M60 270 190 250 320 208 450 116 580 84V270Z"/>
            <path class="line alt" pathLength="1" d="M60 270 190 250 320 208 450 116 580 84"/>
            <g class="dot"><circle cx="60" cy="270" r="5"/><circle cx="190" cy="250" r="5"/><circle cx="320" cy="208" r="5"/><circle cx="450" cy="116" r="5"/><circle cx="580" cy="84" r="5"/></g>
          </svg>
        </div>
        <aside class="fut-chart-note"><div class="big-number">12→91%</div><div class="stat-label">ทางแยกที่ปรับรอบอัตโนมัติ</div><ul><li>ทดลอง 48 ทางแยก</li><li>ลดเวลารถติดช่วงเร่งด่วน 17%</li><li>เจ้าหน้าที่ควบคุมได้ทุกโหมด</li></ul></aside>
      </div>
      <div role="tabpanel" id="fut-p3" aria-labelledby="fut-t3" class="fut-chart-grid" hidden>
        <div class="fut-chart-card">
          <div class="chart-head"><strong>สัดส่วนเหตุที่คาดการณ์ได้ล่วงหน้า</strong><span>% / 2026–2030</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟเส้นงานสาธารณูปโภคเพิ่มจาก 24 เป็น 88 เปอร์เซ็นต์">
            <defs><linearGradient id="futureArea3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ee6a7" stop-opacity=".32"/><stop offset="1" stop-color="#5ee6a7" stop-opacity="0"/></linearGradient></defs>
            <g class="gridline"><path d="M52 48H610M52 108H610M52 168H610M52 228H610M52 270H610"/></g>
            <g class="axis"><text x="14" y="52">100</text><text x="22" y="112">75</text><text x="22" y="172">50</text><text x="22" y="232">25</text><text x="28" y="274">0</text><text x="54" y="292">2026</text><text x="184" y="292">2027</text><text x="314" y="292">2028</text><text x="444" y="292">2029</text><text x="570" y="292">2030</text></g>
            <path class="area" style="fill:url(#futureArea3)" d="M60 270 190 228 320 180 450 112 580 78V270Z"/>
            <path class="line" style="stroke:#5ee6a7" pathLength="1" d="M60 270 190 228 320 180 450 112 580 78"/>
            <g class="dot"><circle cx="60" cy="270" r="5"/><circle cx="190" cy="228" r="5"/><circle cx="320" cy="180" r="5"/><circle cx="450" cy="112" r="5"/><circle cx="580" cy="78" r="5"/></g>
          </svg>
        </div>
        <aside class="fut-chart-note"><div class="big-number">24→88%</div><div class="stat-label">เหตุที่คาดการณ์ล่วงหน้าได้</div><ul><li>เฝ้าระวังน้ำท่วมและไฟฟ้า</li><li>แจ้งทีมซ่อมก่อนเหตุขัดข้อง</li><li>ทบทวนแบบจำลองทุก 7 วัน</li></ul></aside>
      </div>
    </div>
  </div>
  ${foot("กราฟเส้น · เลือกแท็บเพื่อดูแต่ละกลุ่มบริการ", "04")}
</section>

<section class="slide">
  ${head("05", "ROADMAP 2026–2030", "SCALE WITHOUT LOSING CONTROL")}
  <div class="content fut-roadmap">
    <div class="eyebrow" data-animate>FIVE-YEAR DEPLOYMENT</div>
    <h2 data-animate>ขยายจากนำร่อง<br>สู่ระบบเมืองเต็มรูปแบบ</h2>
    <ol class="timeline">
      <li data-animate><time>2026</time><strong>วางโครงเซนเซอร์</strong><span>ติดตั้ง 1,200 จุด และทำข้อมูลอ้างอิงกลาง</span></li>
      <li data-animate><time>2027</time><strong>นำร่อง AI ผู้ช่วย</strong><span>ทดสอบการจราจรและบริการประชาชน 12 เขต</span></li>
      <li data-animate><time>2028</time><strong>เปิด Digital Twin</strong><span>จำลองผลกระทบก่อนอนุมัติแผนปฏิบัติงาน</span></li>
      <li data-animate><time>2029</time><strong>เชื่อมหน่วยงาน</strong><span>เปิด API กลางให้ 18 หน่วยงานใช้งานร่วมกัน</span></li>
      <li data-animate><time>2030</time><strong>ขยายทั้งเมือง</strong><span>ประเมินผลอิสระและเปิดรายงานต่อสาธารณะ</span></li>
    </ol>
    <div class="fut-yearmark" aria-hidden="true">2030</div>
  </div>
  ${foot("แผนที่นำทางห้าปี · ข้อมูลสาธิต", "05")}
</section>

<section class="slide">
  ${head("06", "BEFORE / AFTER", "LEGACY VS AI-ENABLED")}
  <div class="content">
    <div class="eyebrow" data-animate>OPERATING MODEL SHIFT</div>
    <h2 data-animate>จากศูนย์ควบคุมแยกส่วน<br>สู่การตัดสินใจที่มองเห็นทั้งระบบ</h2>
    <div class="matrix">
      <div class="era old" data-animate>
        <h3>ระบบเดิม / LEGACY</h3>
        <p>ข้อมูลแยกตามหน่วยงาน เจ้าหน้าที่ต้องโทรประสานและรวบรวมรายงานด้วยมือ</p>
        <div class="fut-compare-viz" aria-hidden="true"><span class="fut-node"></span><span class="fut-link" style="opacity:.2"></span><span class="fut-node"></span><span class="fut-link" style="opacity:.2"></span><span class="fut-node"></span></div>
        <div class="fut-legacy" aria-hidden="true"><i></i><i></i><i></i></div>
        <ul><li>ใช้รายงานล่าช้า 2–6 ชั่วโมง</li><li>ไม่มีแบบจำลองผลกระทบร่วม</li><li>ตรวจย้อนหลังได้ไม่ครบทุกคำสั่ง</li></ul>
      </div>
      <div class="era now" data-animate>
        <h3>NECTAR CITY OS</h3>
        <p>ทุกทีมเห็นภาพเดียวกัน และระบบเสนอทางเลือกพร้อมเหตุผลที่ตรวจสอบได้</p>
        <div class="fut-compare-viz" aria-hidden="true"><span class="fut-node"></span><span class="fut-link"></span><span class="fut-node"></span><span class="fut-link"></span><span class="fut-node"></span></div>
        <p><strong>ผลนำร่อง:</strong> ลดเวลาตอบสนองเหตุจาก 22 นาทีเหลือ 8 นาที</p>
        <ul><li>สถานะเหตุการณ์สดในหน้าจอเดียว</li><li>จำลองผลกระทบก่อนสั่งการ</li><li>บันทึกทุกคำแนะนำและผู้อนุมัติ</li></ul>
      </div>
    </div>
  </div>
  ${foot("เปรียบเทียบรูปแบบการทำงาน", "06")}
</section>

<section class="slide">
  ${head("07", "PRECISION / RELIABILITY", "MODEL CONFIDENCE")}
  <div class="content fut-rings">
    <div>
      <div class="eyebrow" data-animate>MODEL HEALTH / 30 DAYS</div>
      <h2 data-animate>แม่นพอจะแนะนำ<br>เสถียรพอจะพึ่งพา</h2>
      <div class="rings">
        <div data-animate><div class="ring" data-ring="98.6" style="--rc:#49d6ff"><span><b data-count="98.6" data-dec="1">98.6</b>%</span></div><p class="ring-label">ความแม่นยำ<br>จากชุดทดสอบย้อนหลัง</p></div>
        <div data-animate><div class="ring" data-ring="99.98" style="--rc:#ffb000"><span><b data-count="99.98" data-dec="2">99.98</b>%</span></div><p class="ring-label">ความพร้อมใช้งาน<br>เทียบเป้าหมาย 99.95%</p></div>
      </div>
    </div>
    <aside class="fut-accuracy" data-animate>
      <h3>เกณฑ์กำกับแบบจำลอง</h3>
      <p>เมื่อความเชื่อมั่นต่ำกว่า 90% ระบบหยุดเสนอคำสั่งอัตโนมัติและส่งเรื่องให้เจ้าหน้าที่ตรวจสอบทุกครั้ง</p>
      <div class="fut-law"><div><b>CHECK</b>ทดสอบกับเหตุการณ์ย้อนหลัง 90 วัน</div><div><b>TRACE</b>เก็บเหตุผลของทุกคำแนะนำ</div><div><b>STOP</b>หยุดอัตโนมัติเมื่อผลเบี่ยงเกิน 5%</div></div>
    </aside>
  </div>
  ${foot("ความแม่นยำและความพร้อมใช้งานของระบบ", "07")}
</section>

<section class="slide fut-risk">
  ${head("08", "RISK & GOVERNANCE", "CONTROL BEFORE SPEED")}
  <div class="content">
    <div class="eyebrow">RISK REGISTER / GOV-02</div>
    <h2 data-animate>ความเสี่ยงที่ต้องควบคุม<br>ก่อนขยายทั้งเมือง</h2>
    <table class="mini-table" aria-label="ตารางความเสี่ยงและมาตรการกำกับ">
      <thead><tr><th>ความเสี่ยง</th><th>มาตรการควบคุม</th><th>ผู้กำกับ</th><th>เกณฑ์หยุดระบบ</th></tr></thead>
      <tbody>
        <tr data-step="1"><td><strong>อคติของข้อมูล</strong></td><td>ตรวจความครอบคลุมรายเขตก่อนฝึกแบบจำลอง</td><td><span class="status warn">คณะกรรมการจริยธรรม</span></td><td>คลาดเคลื่อนเกิน 5% ต่อกลุ่ม</td></tr>
        <tr data-step="2"><td><strong>คำสั่งผิดพลาด</strong></td><td>มนุษย์อนุมัติทุกคำสั่งที่กระทบพื้นที่สาธารณะ</td><td><span class="status">ศูนย์ปฏิบัติการ</span></td><td>คำแนะนำน้อยกว่า 90%</td></tr>
        <tr data-step="3"><td><strong>ข้อมูลส่วนบุคคล</strong></td><td>แยกข้อมูลก่อนเข้าสู่แบบจำลองและจำกัดสิทธิ์เข้าถึง</td><td><span class="status">เจ้าหน้าที่คุ้มครองข้อมูล</span></td><td>พบการเข้าถึงผิดสิทธิ์</td></tr>
        <tr><td><strong>ระบบล่ม</strong></td><td>สำรองข้อมูลและซ้อมสลับศูนย์ทุกไตรมาส</td><td><span class="status warn">ทีมโครงสร้างพื้นฐาน</span></td><td>ขาดสัญญาณเกิน 30 วินาที</td></tr>
      </tbody>
    </table>
    <div class="fut-law" data-animate><div><b>POLICY 01</b>มนุษย์เป็นผู้อนุมัติขั้นสุดท้าย</div><div><b>POLICY 02</b>เปิดบันทึกคำสั่งให้ตรวจย้อนหลัง</div><div><b>POLICY 03</b>รายงานผลอิสระทุก 6 เดือน</div></div>
  </div>
  ${foot("ทะเบียนความเสี่ยง · มาตรการควบคุมและเกณฑ์หยุดระบบ", "08")}
</section>

<section class="slide">
  ${head("09", "NEXT OPERATING MODE", "DECIDE WITH THE WHOLE CITY")}
  <div class="content fut-close">
    <div>
      <div class="eyebrow" data-animate>READY FOR PILOT / 12 DISTRICTS</div>
      <h1 data-words>เริ่มจากหนึ่งเขต<br><span class="grad">แล้วขยายด้วยหลักฐาน</span></h1>
      <p class="lead" data-animate>NECTAR CITY OS พร้อมเข้าสู่การทดสอบ 90 วัน โดยมีตัวชี้วัด ความเสี่ยง และจุดหยุดระบบที่ตรวจสอบได้ตั้งแต่วันแรก</p>
      <div class="tagrow" data-animate><span class="tag">ทดสอบ 90 วัน</span><span class="tag">รายงานผลทุกสัปดาห์</span><span class="tag">มนุษย์ควบคุมทุกคำสั่ง</span></div>
    </div>
    <div class="fut-sonar" aria-hidden="true"></div>
  </div>
  ${foot("NECTAR CITY OS · ติดต่อทีมนำร่อง", "09")}
</section>
`,
};
