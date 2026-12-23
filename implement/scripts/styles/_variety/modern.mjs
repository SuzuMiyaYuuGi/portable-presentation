const S = '[data-style="modern"]';
const head = (section, topic) => `<div class="header">
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>บริษัท ฬานนท์ แอนด์ พาร์ทเนอร์ส</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · กลยุทธ์ 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "modern",
  extends: true,
  category: "corporate",
  register: "corporate",
  transition: "slide",
  routing: {
    useWhen: "Executive teams need a sharp, evidence-led path from market signal to a clear strategic decision",
    fonts: "Manrope EN · Prompt TH",
    grammar: "cobalt editorial spine, ivory graph paper, oversized evidence numerals, framed analytics, decisive recommendation journal, lateral slide transition",
    avoid: "generic three-card rows, soft glass panels, gradient headlines, decorative icons without evidence",
  },
  credits: "ภาพ: Swami Stream / Flickr (CC BY 2.0)",
  css: String.raw`
html${S}{--a1:#185adb;--a2:#111827;--a3:#bf3724;--grad:linear-gradient(90deg,#185adb,#185adb);--bg0:#eef2f7;--bg1:#fff;--ink:#111827;--muted:#485366;--line:rgba(17,24,39,.18);--glass:#fff;--soft:#e3e7ed;--on-a1:#fff;--slide-bg:#eef2f7;--media-r:3px;--person-r:3px;--th-ink:#fff;--sans:"Manrope","Prompt","Leelawadee UI",Tahoma,sans-serif;--display:"Manrope","Prompt","Leelawadee UI",sans-serif}
${S} .bg{background:#e9edf4}
${S} .bg::before{display:none}
${S} .bg::after{display:none;opacity:0;background-image:none}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 64px 24px;background-color:#f4f1e9;background-image:
  radial-gradient(circle at 8% 7%,rgba(24,90,219,.18),transparent 25%),
  radial-gradient(circle at 72% 101%,rgba(216,71,47,.13),transparent 31%),
  linear-gradient(90deg,#f4f1e9 0 79.9%,#0d1c35 80% 81%,#185adb 81% 100%);
  border-left:1px solid rgba(17,24,39,.08)}
${S} .slide::before{content:"";position:absolute;right:-10vw;top:-16vh;width:22vw;height:138vh;background:linear-gradient(90deg,rgba(255,255,255,.08),rgba(255,255,255,.45) 35%,rgba(255,255,255,.02));transform:rotate(8deg);opacity:.62;pointer-events:none}
${S} .slide::after{right:2.6vw;top:20%;bottom:auto;font-size:min(210px,24vh);color:rgba(255,255,255,.11);-webkit-text-stroke:1px rgba(255,255,255,.15);letter-spacing:-.07em}
${S} .slide.mx-cover{background-color:#0b172c;--ink:#fff;--muted:#d5e1f5;--hdr-ink:#fff;--hdr-muted:#dfe7fa;--hdr-accent:#ffd27d}
${S} .slide.mx-cover::before{right:0;top:0;width:100%;height:100%;background:linear-gradient(115deg,rgba(9,19,37,.94) 0 52%,rgba(9,19,37,.34) 75%,rgba(9,19,37,.7));transform:none;opacity:1}
${S} .slide.mx-cover::after{display:none}
${S} .slide.mx-dark{background-color:#0a1830;--ink:#fff;--muted:#cbd7ec;--hdr-ink:#fff;--hdr-muted:#c6d4ef;background-image:
  radial-gradient(circle at 21% 12%,rgba(64,131,255,.34),transparent 34%),
  radial-gradient(circle at 89% 70%,rgba(232,79,55,.21),transparent 30%),
  linear-gradient(126deg,#0a1830,#122b51 58%,#08152b)}
${S} .slide.mx-dark::before{opacity:0;background:none}
${S} .slide.mx-dark .brand-text strong,${S} .slide.mx-dark .footer span{color:#fff}
${S} .slide.mx-dark .brand-text span{color:#c6d4ef}
${S} .slide.mx-dark .kicker{color:#fff}
${S} .slide.mx-dark h1,${S} .slide.mx-dark h2,${S} .slide.mx-dark h3,${S} .slide.mx-dark strong{color:#fff}
${S} .slide.mx-dark p,${S} .slide.mx-dark .lead,${S} .slide.mx-dark .stat-label,${S} .slide.mx-dark .flow-step span,${S} .slide.mx-dark .era li{color:#cbd7ec}
${S} .content{max-width:72vw;padding-top:14px}
${S} .header{position:relative;z-index:5}
${S} .header .brand-text strong{color:#111827;font-weight:800;letter-spacing:-.02em}
${S} .kicker{color:#fff;background:#0d1c35;border-left:3px solid #bf3724;padding:7px 10px;letter-spacing:.03em;text-transform:none;font-weight:700}
${S} .mark{width:48px;height:48px;border-radius:3px;background:#111827;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mark .ph-icon{width:24px;height:24px}
${S} .footer{border-top:1px solid rgba(17,24,39,.15);padding-top:9px;font-weight:700;letter-spacing:.03em}
${S} .footer span:first-child{color:#111827}
${S} .footer span:last-child{color:#fff;background:#0d1c35;padding:3px 10px;border-radius:3px}
${S} h1,${S} h2{letter-spacing:-.045em;color:#111827}
${S} h1{font-size:clamp(50px,6.2vw,88px);line-height:1.03}
${S} h2{font-size:clamp(34px,4vw,56px);line-height:1.12}
${S} h3{color:#111827;letter-spacing:-.018em}
${S} .lead{color:#354157}
${S} .eyebrow{color:#0f45aa;font-weight:800;letter-spacing:.1em}
${S} .eyebrow::before{width:34px;height:3px;background:#bf3724;border-radius:0}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{color:#185adb;background:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table{background:#fff;border:1px solid rgba(17,24,39,.14);border-radius:3px;box-shadow:0 8px 18px rgba(0,0,0,.08);backdrop-filter:none}
${S} .card{position:relative;overflow:hidden}
${S} .card::before{content:"";position:absolute;left:0;top:0;width:6px;height:100%;background:linear-gradient(#185adb,#bf3724)}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid rgba(17,24,39,.14)}
${S} .card:hover{transform:translateY(-4px);border-color:rgba(24,90,219,.55);box-shadow:0 24px 44px rgba(0,0,0,.17)}
${S} .banner{border-radius:3px;background:#0c1b35;border-left:8px solid #bf3724;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .tag,${S} .pill{border-radius:2px;background:rgba(255,255,255,.85);color:#111827;border:1px solid rgba(17,24,39,.18);backdrop-filter:none}
${S} .mini-table{--th-ink:#fff;overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mini-table th{background:#0d1c35;color:#fff;letter-spacing:.03em;text-transform:none;font-weight:700}
${S} .mini-table tr:nth-child(even) td{background:rgba(24,90,219,.055)}
${S} .mini-table td{color:#303b4e}
${S} .fill{background:linear-gradient(90deg,#185adb,#4a8dff)}
${S} .track{height:12px;border-radius:2px;background:#dce2ec;border:1px solid rgba(17,24,39,.08)}
${S} .bar{grid-template-columns:190px 1fr 74px}
${S} .bar label{color:#313d52;font-weight:700}
${S} .bar strong{color:#111827;font-weight:800}
${S} .agenda li{border-bottom-color:rgba(17,24,39,.18)}
${S} .timeline::before{background:#185adb;height:3px}
${S} .timeline li::before{border-color:#bf3724;background:#f4f1e9}
${S} .timeline time{color:#0f45aa;letter-spacing:-.03em}
${S} .flow{grid-auto-columns:minmax(0,1fr);gap:20px}
${S} .flow-step{text-align:left;min-height:178px;padding:20px 18px 18px;overflow:hidden}
${S} .flow-step::before{content:"";position:absolute;left:0;top:0;width:100%;height:5px;background:linear-gradient(90deg,#185adb 0 58%,#bf3724 58%)}
${S} .flow-step:not(:last-child)::after{content:"›";right:-15px;color:#185adb;font-size:38px}
${S} .flow-step .pill{margin:0 0 12px;background:#0d1c35;color:#fff;border:0}
${S} .flow-step strong{font-size:17px;line-height:1.38;color:#111827}
${S} .flow-step span{color:#465267}
${S} .tabs [role=tablist]{gap:4px;padding:4px;background:rgba(255,255,255,.72);border:1px solid rgba(17,24,39,.12);border-radius:3px;width:max-content;max-width:100%}
${S} .tabs [role=tab]{border-radius:1px;border:0;background:transparent;color:#111827;font-family:var(--sans);padding:9px 15px}
${S} .tabs [role=tab][aria-selected=true]{background:#185adb;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .slide.active [data-animate]{animation-name:mxReveal}
${S} .slide.active [data-words] .w{animation-name:mxWord}
@media screen and (prefers-reduced-motion:no-preference){
  html${S}[data-transition="slide"] .deck[data-dir] .slide.active{animation-name:mxPage;animation-duration:.48s}
  html${S}[data-transition="slide"] .deck[data-dir=prev] .slide.active{--mx-offset:-6%}
  html${S}[data-transition="slide"] .deck[data-dir] .slide.leaving{animation:none}
}
@keyframes mxReveal{from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:none}}
@keyframes mxWord{from{opacity:0;transform:translateY(.34em) skewX(-4deg)}to{opacity:1;transform:none}}
@keyframes mxPage{from{opacity:0;transform:translateX(var(--mx-offset,6%))}to{opacity:1;transform:none}}


/* Reserve the cobalt index strip for the landscape stage. */
@media(min-width:721px){
html[data-style="modern"][data-transition="slide"] .deck[data-dir] .slide.active:not(.mx-cover):not(.mx-dark){
  background-color:#f4f1e9;background-image:
    radial-gradient(circle at 8% 7%,rgba(24,90,219,.18),transparent 25%),
    radial-gradient(circle at 72% 101%,rgba(216,71,47,.13),transparent 31%),
    linear-gradient(90deg,#f4f1e9 0 79.9%,#0d1c35 80% 81%,#185adb 81% 100%);
}
html[data-style="modern"][data-transition="slide"] .deck .slide:not(.mx-cover):not(.mx-dark)::after{
  top:36%;right:0;width:19%;text-align:center;opacity:1;font-size:122px;line-height:1.3;color:rgba(255,255,255,.26);font-weight:700;letter-spacing:-.05em
}
}
html[data-style="modern"][data-transition="slide"] .deck[data-dir] .slide.mx-cover.active{background:#0b172c;--slide-bg:#0b172c}
html[data-style="modern"][data-transition="slide"] .deck[data-dir] .slide.mx-dark.active{
  background-color:#0a1830;background-image:
    radial-gradient(circle at 21% 12%,rgba(64,131,255,.34),transparent 34%),
    radial-gradient(circle at 89% 70%,rgba(232,79,55,.21),transparent 30%),
    linear-gradient(126deg,#0a1830,#122b51 58%,#08152b);
}

/* cover: city as argument, not wallpaper; copy sits on a deep editorial field */
${S} .slide.s-cover{--scrim:linear-gradient(90deg,rgba(8,17,32,.96) 0%,rgba(8,17,32,.83) 48%,rgba(8,17,32,.22) 82%)}
${S} .slide.s-cover .cover-media img{object-position:center 40%;filter:saturate(.82) contrast(1.04)}
${S} .slide.s-cover .cover-media::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(8,17,32,.08),rgba(8,17,32,.54))}
${S} .slide.s-cover .content{max-width:min(940px,72vw);padding:26px 30px 20px;background:linear-gradient(105deg,rgba(7,15,29,.93),rgba(7,15,29,.78));border-left:6px solid #bf3724;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .slide.s-cover .header .brand-text strong{color:#fff}
${S} .slide.s-cover .brand-text span,${S} .slide.s-cover .footer span{color:#dbe5fb}
${S} .slide.s-cover .mark{background:#fff;color:#185adb;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mx-cover-copy{display:grid;align-content:center;gap:18px}
${S} .mx-cover-copy h1{color:#fff;max-width:900px;text-shadow:0 2px 22px rgba(0,0,0,.3)}
${S} .slide.s-cover .eyebrow{color:#a9c8ff}
${S} .mx-cover-copy h1 mark{background:none;color:#a9c8ff;padding:0}
${S} .mx-cover-deck{font-size:clamp(18px,1.8vw,24px);line-height:1.55;color:#dbe5fb;max-width:760px}
${S} .mx-cover-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:10px;border-top:1px solid rgba(255,255,255,.28);border-bottom:1px solid rgba(255,255,255,.28)}
${S} .mx-cover-metrics>div{padding:16px 18px 14px;border-right:1px solid rgba(255,255,255,.2)}
${S} .mx-cover-metrics>div:last-child{border-right:0}
${S} .mx-cover-metrics b{display:block;color:#fff;font-size:clamp(27px,3vw,42px);line-height:1;letter-spacing:-.045em}
${S} .mx-cover-metrics span{display:block;color:#b8c8e8;font-size:13.5px;line-height:1.45;margin-top:7px}
${S} .mx-photo-credit{left:auto;right:22px;bottom:62px;max-width:min(380px,38vw);background:rgba(8,17,32,.94);border:1px solid rgba(255,255,255,.28);font-size:12px;box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:6;white-space:normal}

/* shared editorial furniture */
${S} .mx-rule{height:8px;display:grid;grid-template-columns:2.5fr 1fr;gap:4px;margin:3px 0 18px}
${S} .mx-rule::before{content:"";background:#185adb}
${S} .mx-rule::after{content:"";background:#bf3724}
${S} .mx-kickerline{display:flex;align-items:center;gap:12px;color:#36465f;font-size:13.5px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;margin-bottom:18px}
${S} .mx-kickerline::before{content:"";width:34px;height:2px;background:#bf3724}
${S} .mx-note{position:relative;padding:20px 22px 20px 26px;border-left:5px solid #bf3724;background:linear-gradient(135deg,rgba(255,255,255,.86),rgba(236,241,249,.9));box-shadow:0 14px 30px rgba(0,0,0,.1)}
${S} .mx-note strong{display:block;font-size:18px;margin-bottom:6px}
${S} .mx-note p{font-size:15px;line-height:1.55;color:#485366}
${S} .mx-icon-medal{width:46px;height:46px;display:grid;place-items:center;border-radius:2px;background:#0d1c35;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08);margin-bottom:14px}
${S} .mx-icon-medal .ph-icon{width:23px;height:23px}

/* spotlight: an oversized situation number and a second evidence column */
${S} .mx-spotlight{grid-template-columns:minmax(0,1.02fr) minmax(340px,.78fr);gap:clamp(28px,4vw,68px)}
${S} .mx-spotlight .spot-num{font-size:clamp(130px,15vw,190px);line-height:1.18;color:#0d1c35;text-shadow:0 10px 30px rgba(0,0,0,.16);letter-spacing:-.08em;margin:4px 0 22px}
${S} .mx-spotlight .spot-num small{font-size:.27em;color:#bf3724;margin-left:.04em;text-shadow:none}
${S} .mx-spotlight-copy h2{max-width:710px;margin-bottom:16px}
${S} .mx-spotlight-copy .lead{max-width:700px}
${S} .mx-evidence-stack{display:grid;gap:12px}
${S} .mx-evidence{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;padding:17px 18px;background:#fff;border:1px solid rgba(17,24,39,.13);box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mx-evidence b{font-size:30px;line-height:1;color:#185adb;letter-spacing:-.04em}
${S} .mx-evidence span{font-size:14.5px;line-height:1.5;color:#3f4b60}
${S} .mx-evidence:nth-child(2) b{color:#bf3724}
${S} .mx-orbit{position:absolute;right:5.4vw;bottom:7vh;width:19vw;aspect-ratio:1;border:1px solid rgba(255,255,255,.21);border-radius:50%;pointer-events:none}
${S} .mx-orbit::before,${S} .mx-orbit::after{content:"";position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.15)}
${S} .mx-orbit::before{inset:16%}.mx-orbit::after{inset:33%}

/* market bars: an architectural evidence sheet with scenario tabs */
${S} .mx-bars-layout{display:grid;grid-template-columns:minmax(0,.63fr) minmax(0,1.37fr);gap:clamp(26px,4vw,58px);align-items:center}
${S} .mx-bars-copy h2{max-width:530px}
${S} .mx-bars-copy .lead{max-width:500px}
${S} .mx-bars-panel{position:relative;padding:26px 28px 22px;background:#0d1c35;border:1px solid rgba(24,90,219,.3);box-shadow:0 8px 18px rgba(0,0,0,.08);overflow:hidden}
${S} .mx-bars-panel::before{content:"";position:absolute;right:-50px;top:-80px;width:230px;height:230px;border:1px solid rgba(255,255,255,.12);transform:rotate(45deg)}
${S} .mx-bars-panel .tabs [role=tablist]{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.15);position:relative;z-index:1}
${S} .mx-bars-panel .tabs [role=tab]{color:#d7e2f6}
${S} .mx-bars-panel .tabs [role=tab][aria-selected=true]{background:#eef3ff;color:#111827;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mx-bars-panel .bar label{color:#eef3ff}
${S} .mx-bars-panel .bar strong{color:#fff}
${S} .mx-bars-panel .track{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.11)}
${S} .mx-bars-panel .fill{background:linear-gradient(90deg,#3f83ff,#9fc0ff)}
${S} .mx-bars-panel .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#bf3724,#ff8a76)}
${S} .mx-panel-total{display:flex;justify-content:space-between;align-items:end;margin:20px 0 17px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.19)}
${S} .mx-panel-total b{color:#fff;font-size:38px;line-height:1.18;letter-spacing:-.04em;white-space:nowrap}
${S} .mx-panel-total span{color:#adbfdf;font-size:13.5px;max-width:150px;line-height:1.4;text-align:right}

/* chart: draw-on evidence over a cobalt plate */
${S} .mx-chart-grid{display:grid;grid-template-columns:minmax(0,1.48fr) minmax(260px,.52fr);gap:clamp(24px,3.6vw,52px);align-items:center}
${S} .mx-chart-panel{position:relative;padding:24px 26px 18px;background:linear-gradient(145deg,#0a1831,#163764);border:1px solid rgba(24,90,219,.45);box-shadow:0 8px 18px rgba(0,0,0,.08);overflow:hidden}
${S} .mx-chart-panel::before{content:"CAGR";position:absolute;right:22px;top:10px;font-size:74px;font-weight:900;letter-spacing:-.06em;color:rgba(255,255,255,.04)}
${S} .mx-chart{height:250px}
${S} .chart .line{stroke:#83b1ff;stroke-width:4}
${S} .chart .area{fill:rgba(66,124,239,.26)}
${S} .mx-chart-grid line{stroke:rgba(255,255,255,.14)}
${S} .mx-chart-panel .chart text{fill:#c7d5ec;font-family:var(--sans);font-size:13px;font-weight:700}
${S} .mx-chart-legend{display:flex;gap:18px;color:#c7d5ec;font-size:15px;margin-top:4px}
${S} .mx-chart-legend span{display:flex;align-items:center;gap:7px}
${S} .mx-chart-legend i{display:block;width:24px;height:3px;background:#83b1ff}
${S} .mx-chart-legend span:last-child i{background:#ff8a76}
${S} .mx-chart-copy h2{max-width:470px;margin-bottom:14px}
${S} .mx-chart-stat{font-size:clamp(70px,7vw,104px);font-weight:900;line-height:.9;letter-spacing:-.07em;color:#185adb;margin:22px 0 10px}
${S} .mx-chart-stat small{font-size:.3em;color:#bf3724;letter-spacing:0}
${S} .mx-chart-copy p{font-size:15.5px;line-height:1.6;color:#465267}

/* options: 2x2 decision bento, graphic and unequal */
${S} .mx-option-bento{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(116px,1fr);gap:10px}
${S} .mx-option-bento .card{display:flex;flex-direction:column;justify-content:space-between;min-height:0;padding:10px 14px 9px}
${S} .mx-option-bento .card:nth-child(1),${S} .mx-option-bento .card:nth-child(2){grid-column:span 2}
${S} .mx-option-bento .card:nth-child(3),${S} .mx-option-bento .card:nth-child(4){grid-column:span 2}
${S} .mx-option-bento .card:nth-child(2),${S} .mx-option-bento .card:nth-child(3){background:#0d1c35;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mx-option-bento .card:nth-child(2) h3,${S} .mx-option-bento .card:nth-child(3) h3{color:#fff}
${S} .mx-option-bento .card:nth-child(2) p,${S} .mx-option-bento .card:nth-child(3) p{color:#cbd7ea}
${S} .mx-option-head{display:flex;justify-content:space-between;align-items:start;gap:16px}
${S} .mx-option-head b{font-size:44px;line-height:1;color:#185adb;letter-spacing:-.07em;margin-bottom:8px}
${S} .mx-option-bento .card:nth-child(2) .mx-option-head b,${S} .mx-option-bento .card:nth-child(3) .mx-option-head b{color:#7ba9ff}
${S} .mx-option-head .pill{margin:0}
${S} .mx-option-bento h3{font-size:19px;line-height:1.32;margin:7px 0 5px}
${S} .mx-option-bento p{font-size:15px;line-height:1.5;max-width:440px}
${S} .mx-option-bento .mx-mini{display:flex;align-items:flex-end;height:18px;gap:4px;margin-top:7px}
${S} .mx-option-bento .mx-mini i{display:block;width:12%;height:var(--h);background:#bfd2fb}
${S} .mx-option-bento .card:nth-child(2) .mx-mini i,${S} .mx-option-bento .card:nth-child(3) .mx-mini i{background:#729dff}

/* compare: two futures, one hinge */
${S} .mx-compare{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0;position:relative}
${S} .mx-compare .era{border-radius:0;padding:28px 30px;min-height:270px}
${S} .mx-compare .era.old{background:rgba(255,255,255,.7);border-right:0}
${S} .mx-compare .era.now{background:#0d1c35;border:none;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08)}
${S} .mx-compare .era.now h3,${S} .mx-compare .era.now strong{color:#fff}
${S} .mx-compare .era.now li{color:#cbd7ea}
${S} .mx-compare .era h3{font-size:28px;margin-bottom:16px}
${S} .mx-compare .era ul{list-style:none;margin:0;padding:0;display:grid;gap:13px}
${S} .mx-compare .era li{font-size:16px;line-height:1.6;display:grid;grid-template-columns:28px 1fr;gap:10px}
${S} .mx-compare .era li::before{content:"—";color:#bf3724;font-weight:900}
${S} .mx-compare .era.now li::before{content:"↗";color:#8db4ff}
${S} .mx-compare-hinge{position:absolute;left:50%;top:50%;z-index:3;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:#bf3724;color:#fff;border:5px solid #f4f1e9;font-size:26px;font-weight:900;box-shadow:0 15px 32px rgba(17,24,39,.25)}
${S} .mx-compare-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:8px}
${S} .mx-compare-head>div:first-child{flex:1 1 62%;min-width:0}
${S} .mx-compare-head .lead{flex:0 1 38%;min-width:320px;font-size:15px;line-height:1.5}
${S} .mx-compare-head .lead{max-width:550px;margin:0}

/* roadmap fragments: staircase of implementation phases */
${S} .mx-flow-head{display:flex;align-items:end;justify-content:space-between;gap:28px;margin-bottom:18px}
${S} .mx-flow-head .lead{max-width:590px;margin:0}
${S} .mx-flow-card{position:relative;padding:22px 22px 18px;border-top:7px solid #185adb;border-radius:0;background:rgba(255,255,255,.88);box-shadow:0 18px 32px rgba(0,0,0,.12)}
${S} .mx-flow-card:nth-child(2){transform:translateY(13px)}
${S} .mx-flow-card:nth-child(3){transform:translateY(26px)}
${S} .mx-flow-card:nth-child(4){transform:translateY(39px)}
${S} .mx-flow-card .mx-step-no{font-family:var(--display);font-size:38px;font-weight:800;line-height:1;color:#185adb;letter-spacing:-.05em}
${S} .mx-flow-card h3{font-size:18px;margin:12px 0 7px}
${S} .mx-flow-card p{font-size:15px;line-height:1.5;color:#4a566a}
${S} .mx-flow-card .mx-phase-time{display:inline-block;margin-top:12px;font-size:15px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:#354157}
${S} .mx-fragments-note{margin-top:50px;display:flex;justify-content:space-between;gap:24px;align-items:center;border-top:1px solid rgba(17,24,39,.18);padding-top:12px;color:#32415a;font-size:13.5px}
/* Keep the dense executive pages inside the fixed 1280×720 stage. */
${S} .slide:not(.s-cover) .content{padding-top:4px;padding-bottom:0}
${S} .slide:not(.s-cover) h2{font-size:clamp(31px,3.35vw,47px);line-height:1.24}
${S} .slide:not(.s-cover) .lead{font-size:15px;line-height:1.45}
${S} .mx-spotlight{gap:24px}
${S} .mx-spotlight .spot-num{font-size:clamp(112px,13vw,166px);margin:0 0 18px}
${S} .mx-evidence-stack{gap:9px}
${S} .mx-evidence{padding:13px 15px}
${S} .mx-evidence span{font-size:13.5px;line-height:1.4}
${S} .mx-note{padding:14px 16px 14px 20px}
${S} .mx-note p{font-size:15px;line-height:1.45}
${S} .mx-bars-layout,.mx-chart-grid{gap:24px}
${S} .mx-bars-copy .lead{line-height:1.4}
${S} .mx-bars-panel{padding:18px 20px 16px}
${S} .mx-panel-total{margin:12px 0 12px;padding-bottom:9px}
${S} .mx-panel-total b{font-size:32px}
${S} .mx-chart-panel{padding:16px 18px 12px}
${S} .mx-chart{height:200px}
${S} .mx-chart-copy .mx-chart-stat{margin:12px 0 7px}
${S} .mx-flow-head{margin-bottom:9px}
${S} .mx-flow-card{min-height:142px;padding:14px 15px 12px}
${S} .mx-flow-card:nth-child(2){transform:translateY(7px)}
${S} .mx-flow-card:nth-child(3){transform:translateY(14px)}
${S} .mx-flow-card:nth-child(4){transform:translateY(21px)}
${S} .mx-flow-card .mx-step-no{font-size:32px}
${S} .mx-flow-card h3{font-size:16px;margin:8px 0 4px}
${S} .mx-flow-card p{font-size:15px;line-height:1.4}
${S} .mx-flow-card .mx-phase-time{margin-top:7px;font-size:13.5px}
${S} .mx-fragments-note{margin-top:22px;padding-top:8px;font-size:12px}

/* financial table: the number leads, the detail supports */
${S} .mx-fin-grid{display:grid;grid-template-columns:minmax(220px,.56fr) minmax(0,1.44fr);gap:clamp(24px,3vw,46px);align-items:center}
${S} .mx-fin-hero{padding:22px 0 18px;border-top:8px solid #185adb;border-bottom:1px solid rgba(17,24,39,.18)}
${S} .mx-fin-hero b{display:block;font-size:clamp(60px,7.5vw,104px);line-height:.9;letter-spacing:-.075em;color:#111827}
${S} .mx-fin-hero b small{font-size:18px;line-height:1.1;color:#a62b1b;letter-spacing:0}
${S} .mx-fin-hero span{display:block;margin-top:14px;font-size:14.5px;line-height:1.55;color:#465267;max-width:280px}
${S} .mx-fin-table .mini-table th:first-child{width:35%}
${S} .mx-fin-table td:last-child strong{color:#0f45aa}
${S} .mx-fin-foot{display:flex;justify-content:space-between;gap:20px;margin-top:12px;color:#263246;font-size:15px}

/* decision: one clear recommendation, with evidence embedded in the frame */
${S} .mx-decision-grid{display:grid;grid-template-columns:minmax(0,1.32fr) minmax(280px,.68fr);gap:clamp(24px,3.4vw,54px);align-items:center}
${S} .mx-decision{position:relative;padding:30px 32px;background:#0d1c35;border:1px solid rgba(24,90,219,.38);box-shadow:0 8px 18px rgba(0,0,0,.08);overflow:hidden}
${S} .mx-decision::before{content:"";position:absolute;right:-90px;top:-90px;width:270px;height:270px;border:1px solid rgba(255,255,255,.12);transform:rotate(45deg)}
${S} .mx-decision h2{color:#fff;max-width:700px;margin-bottom:18px;font-size:clamp(34px,3.7vw,50px)}
${S} .mx-decision-list{display:grid;gap:1px;background:rgba(255,255,255,.14)}
${S} .mx-decision-list>div{display:grid;grid-template-columns:44px 1fr;gap:16px;padding:15px 16px;background:#102442;align-items:start}
${S} .mx-decision-list b{font-size:24px;line-height:1;color:#8db4ff}
${S} .mx-decision-list strong{display:block;color:#fff;font-size:16px;margin-bottom:3px}
${S} .mx-decision-list span{color:#b8c8e2;font-size:13.5px;line-height:1.45}
${S} .mx-decision-side{display:grid;gap:14px}
${S} .mx-decision-side .mx-note{border-left-color:#185adb}
${S} .mx-decision-side .mx-note strong{font-size:20px}
${S} .mx-token{display:flex;align-items:center;gap:12px;padding:16px 18px;background:#a62b1b;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.08);font-weight:800;line-height:1.4}
${S} .mx-token .ph-icon{width:24px;height:24px}

/* closing: a forward-looking index page */
${S} .mx-close{position:relative;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(250px,.5fr);gap:clamp(26px,3.4vw,48px);align-items:center}
${S} .mx-close h2{color:#fff;font-size:clamp(38px,4.3vw,54px);line-height:1.12;margin-bottom:10px}
${S} .mx-close .lead{color:#c9d6ea;max-width:660px}
${S} .mx-close-index{position:relative;z-index:1;border-left:1px solid rgba(255,255,255,.22);padding:16px 0 16px 24px;display:grid;gap:8px}
${S} .mx-close-index div{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;color:#d7e3f6;font-size:13.5px;line-height:1.45;padding:4px 6px}
${S} .mx-close-index b{color:#8db4ff;font-size:15px;letter-spacing:.1em}
${S} .mx-close .footer{border-top-color:rgba(255,255,255,.2)}
${S} .mx-close .footer span:first-child{color:#d7e3f6}
${S} .mx-close .mx-kickerline{color:#a9c2ed!important}
${S} .mx-close .footer span:last-child{background:#fff;color:#0d1c35}

@media(max-width:1000px){
  ${S} .content{max-width:100%}
  ${S} .mx-spotlight,${S} .mx-bars-layout,${S} .mx-chart-grid,${S} .mx-fin-grid,${S} .mx-decision-grid,${S} .mx-close{grid-template-columns:1fr}
  ${S} .mx-option-bento{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .mx-flow-card:nth-child(2),${S} .mx-flow-card:nth-child(3),${S} .mx-flow-card:nth-child(4){transform:none}
}
@media(max-width:720px){
  ${S} .slide{padding:26px 22px 20px;background-color:#f6f2e8;background-image:linear-gradient(180deg,#f6f2e8,#edf1f7 70%,#e4ebf6)}
  ${S} .slide.mx-cover{--ink:#fff;--muted:#d5e1f5;--hdr-ink:#fff;--hdr-muted:#dfe7fa}
  ${S} .slide.mx-dark{--ink:#fff;--muted:#cbd7ec;--hdr-ink:#fff;--hdr-muted:#c6d4ef}
  ${S} .slide.mx-cover .content{background:rgba(255,255,255,.86);border-left:5px solid #bf3724;box-shadow:0 8px 18px rgba(0,0,0,.08);padding:22px}
  ${S} .slide.mx-cover h1,${S} .slide.mx-dark h1,${S} .slide.mx-dark h2,${S} .slide.mx-dark h3,${S} .slide.mx-dark strong{color:#fff!important}
  ${S} .slide.mx-cover .content h1{color:#111827!important}
  ${S} .slide.mx-dark p,${S} .slide.mx-dark .lead,${S} .slide.mx-dark .mx-close-index div{color:#d7e3f6!important}
  ${S} .kicker{background:#0d1c35!important;border-left:3px solid #bf3724!important;padding:7px 10px!important;color:#fff!important}
  ${S} .slide::before{display:none}
  ${S} .slide::after{display:none}
  ${S} .content,.slide.s-cover .content{max-width:100%}
  ${S} .slide.mx-cover .header .brand-text strong,${S} .slide.mx-dark .header .brand-text strong{color:#fff!important}
  ${S} .slide.mx-cover .header .brand-text span,${S} .slide.mx-dark .header .brand-text span{color:#dfe7fa!important}
  ${S} .footer span:last-child{background:#fff!important;color:#111827!important;border:1px solid rgba(17,24,39,.18)}
  ${S} .slide.s-cover .footer span,${S} .slide.mx-dark .footer span{background:#fff!important;color:#111827!important;padding:3px 8px;border-radius:3px}
  ${S} .mx-close-index{border-left:0;padding-left:0;border-top:1px solid rgba(17,24,39,.2);padding-top:14px}
  ${S} .mx-close-index b{color:#a9c8ff!important}
  ${S} .mx-close-index div{color:#3e4a60!important}
  ${S} .slide.mx-cover .mx-cover-metrics b{color:#111827!important}
  ${S} .slide.mx-cover .mx-cover-metrics span{color:#3e4a60!important}
  ${S} .slide.mx-cover .mx-cover-deck{color:#313d52!important}
  ${S} .slide.mx-cover .mx-cover-copy h1 mark{color:#0f45aa!important}
  ${S} .slide.mx-cover .eyebrow{color:#0f45aa!important}
  ${S} .mx-close .mx-kickerline{color:#a9c2ed!important}
  ${S} .mx-cover-metrics,${S} .mx-option-bento,${S} .mx-compare{grid-template-columns:1fr!important}
  ${S} .mx-cover-metrics>div{border-right:0;border-bottom:1px solid rgba(255,255,255,.2)}
  ${S} .mx-cover-metrics>div:last-child{border-bottom:0}
  ${S} .mx-compare .era.old{border-right:1px solid rgba(17,24,39,.14);border-bottom:0}
  ${S} .mx-compare-hinge{display:none}
  ${S} .mx-option-bento .card{grid-column:auto!important;min-height:160px}
  ${S} .mx-flow-card{margin-bottom:10px}
  ${S} .mx-fragments-note{margin-top:0}
  ${S} .mx-spotlight .spot-num{font-size:clamp(92px,30vw,150px)}
  ${S} .mx-chart{height:220px}
  ${S} .mx-close-index{border-left:0;padding-left:0;border-top:1px solid rgba(255,255,255,.22);padding-top:18px}
  ${S} .mx-orbit{display:none}
  ${S} .mx-photo-credit{position:static;justify-self:start;max-width:100%;margin:0 0 10px;white-space:normal}
}
@media print{${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active mx-cover s-cover">
  <div class="cover-media"><img src="https://live.staticflickr.com/3023/2831379609_534f4a9268_b.jpg" alt="ย่านธุรกิจกรุงเทพฯ และโค้งแม่น้ำเจ้าพระยาในเวลาเย็น" width="1024" height="683" fetchpriority="high" decoding="async"></div>
  ${head("Executive summary", "กลยุทธ์ขยายตลาด")}
  <div class="content mx-cover-copy">
    <h1 data-words>โตอีก <mark>18%</mark><br>ด้วยสามสนามตลาดใหม่</h1>
    <p class="mx-cover-deck" data-animate>เราแนะนำสามตลาดใหม่: สุขภาพ อุตสาหกรรมสีเขียว และข้อมูล B2B เริ่มจากสามเมืองที่มีความต้องการชัดเจน</p>
    <div class="mx-cover-metrics" data-animate>
      <div><b>฿182 ล้าน</b><span>มูลค่าตลาดที่เข้าถึงได้ใน 24 เดือน</span></div>
      <div><b>3 เมือง</b><span>กรุงเทพฯ เชียงใหม่ และระยอง</span></div>
      <div><b>Q2 2570</b><span>จุดเริ่มต้นลงทุนระยะนำร่อง</span></div>
    </div>
  </div>
  <div class="credit mx-photo-credit"><a href="https://www.flickr.com/photos/21063397@N00/2831379609" target="_blank" rel="noopener">ภาพ: Swami Stream / Flickr (CC BY 2.0)</a></div>
  ${foot("บริษัท ฬานนท์ แอนด์ พาร์ทเนอร์ส · เอกสารภายใน", "01")}
</section>

<section class="slide mx-spotlight-slide">
  ${head("สถานการณ์", "Opportunity signal")}
  <div class="content l-spotlight mx-spotlight">
    <div class="mx-spotlight-copy" data-animate>
      <div class="mx-kickerline">สัญญาณจากตลาด</div>
      <div class="spot-num"><span data-count="37">37</span><small>%</small></div>
      <h2>ของลูกค้าองค์กรพร้อมจ่ายเพิ่ม<br>เพื่อบริการที่วัดผลได้</h2>
      <p class="lead">แต่ข้อเสนอบริการของเรายังกระจุกในงานที่ปรึกษาแบบโครงการ ทำให้ไม่สามารถต่อยอดรายได้ recurring ได้เต็มศักยภาพ</p>
    </div>
    <div class="mx-evidence-stack">
      <div class="mx-evidence" data-animate><b>2.4×</b><span>โอกาสเพิ่มมูลค่าสัญญาเมื่อผูกบริการข้อมูลเข้ากับงานที่ปรึกษา</span></div>
      <div class="mx-evidence" data-animate><b>41%</b><span>ของตลาดเป้าหมายยังไม่มีผู้ให้บริการที่เชื่อมกลยุทธ์กับการลงมือทำครบวงจร</span></div>
      <div class="mx-note" data-animate><strong>ข้อสังเกตของทีม</strong><p>ลูกค้าไม่ได้ขาดผู้ให้คำแนะนำ แต่ต้องการพันธมิตรที่ทำให้ผลลัพธ์เกิดเร็วและตรวจวัดได้</p></div>
    </div>
    <div class="mx-orbit" aria-hidden="true"></div>
  </div>
  ${foot("สถานการณ์และโอกาส · ที่มา: แบบสอบถามลูกค้าตัวอย่าง 42 ราย", "02")}
</section>

<section class="slide">
  ${head("ขนาดตลาด", "Market sizing")}
  <div class="content mx-bars-layout">
    <div class="mx-bars-copy" data-animate>
      <div class="mx-kickerline">ตลาดเป้าหมาย</div>
      <h2>สามสนามที่ให้ทั้งขนาด<br>และความเร็วในการเข้าถึง</h2>
      <p class="lead">ตลาดสุขภาพมีขนาดใหญ่ที่สุด ส่วนตลาดอุตสาหกรรมสีเขียวเติบโตเร็วที่สุด และบริการข้อมูล B2B ใช้ฐานลูกค้าเดิมได้ทันที</p>
      <div class="mx-rule" data-animate></div>
      <p class="stat-label">หน่วย: ล้านบาท · ประมาณการจากข้อมูลตลาดและสมมติฐานของทีม</p>
    </div>
    <div class="mx-bars-panel tabs" data-animate>
      <div class="mx-panel-total"><b>฿182 ล้าน</b><span>มูลค่ารวมที่เข้าถึงได้ในกรณีฐาน</span></div>
      <div role="tablist" aria-label="เลือกสถานการณ์ตลาด">
        <button role="tab" id="mx-t1" aria-controls="mx-p1" aria-selected="true">กรณีฐาน</button>
        <button role="tab" id="mx-t2" aria-controls="mx-p2">เร่งขยาย</button>
        <button role="tab" id="mx-t3" aria-controls="mx-p3">ระมัดระวัง</button>
      </div>
      <div role="tabpanel" id="mx-p1" aria-labelledby="mx-t1">
        <div class="bars">
          <div class="bar"><label>ตลาดสุขภาพ</label><div class="track"><div class="fill" style="--w:100%"></div></div><strong>82</strong></div>
          <div class="bar"><label>อุตสาหกรรมสีเขียว</label><div class="track"><div class="fill" style="--w:73%"></div></div><strong>60</strong></div>
          <div class="bar"><label>บริการข้อมูล B2B</label><div class="track"><div class="fill" style="--w:49%"></div></div><strong>40</strong></div>
        </div>
      </div>
      <div role="tabpanel" id="mx-p2" aria-labelledby="mx-t2" hidden>
        <div class="bars">
          <div class="bar"><label>ตลาดสุขภาพ</label><div class="track"><div class="fill" style="--w:100%"></div></div><strong>104</strong></div>
          <div class="bar"><label>อุตสาหกรรมสีเขียว</label><div class="track"><div class="fill" style="--w:82%"></div></div><strong>85</strong></div>
          <div class="bar"><label>บริการข้อมูล B2B</label><div class="track"><div class="fill" style="--w:57%"></div></div><strong>59</strong></div>
        </div>
      </div>
      <div role="tabpanel" id="mx-p3" aria-labelledby="mx-t3" hidden>
        <div class="bars">
          <div class="bar"><label>ตลาดสุขภาพ</label><div class="track"><div class="fill" style="--w:100%"></div></div><strong>62</strong></div>
          <div class="bar"><label>อุตสาหกรรมสีเขียว</label><div class="track"><div class="fill" style="--w:65%"></div></div><strong>40</strong></div>
          <div class="bar"><label>บริการข้อมูล B2B</label><div class="track"><div class="fill" style="--w:47%"></div></div><strong>29</strong></div>
        </div>
      </div>
    </div>
  </div>
  ${foot("ขนาดตลาด · เลือกแท็บเพื่อเปรียบเทียบสถานการณ์", "03")}
</section>

<section class="slide">
  ${head("แนวโน้ม", "Demand curve")}
  <div class="content mx-chart-grid">
    <div class="mx-chart-panel" data-animate>
      <svg class="chart mx-chart" viewBox="0 0 620 250" role="img" aria-label="กราฟรายได้คาดการณ์เติบโตจาก 86 ล้านบาทเป็น 182 ล้านบาทภายในปี 2572">
        <defs><linearGradient id="mxArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d96ff" stop-opacity=".5"/><stop offset="1" stop-color="#5d96ff" stop-opacity=".03"/></linearGradient></defs>
        <g stroke="rgba(255,255,255,.14)" stroke-width="1"><line x1="20" y1="50" x2="600" y2="50"/><line x1="20" y1="110" x2="600" y2="110"/><line x1="20" y1="170" x2="600" y2="170"/><line x1="20" y1="220" x2="600" y2="220"/></g>
        <path class="area" style="fill:url(#mxArea)" d="M28 186 L130 176 L232 154 L334 126 L436 84 L538 58 L594 35 L594 220 L28 220 Z"/>
        <path class="line" pathLength="1" d="M28 186 L130 176 L232 154 L334 126 L436 84 L538 58 L594 35"/>
        <g fill="#0a1831" stroke="#83b1ff" stroke-width="3"><circle cx="28" cy="186" r="5"/><circle cx="130" cy="176" r="5"/><circle cx="232" cy="154" r="5"/><circle cx="334" cy="126" r="5"/><circle cx="436" cy="84" r="5"/><circle cx="538" cy="58" r="5"/><circle cx="594" cy="35" r="6"/></g>
        <g fill="#c7d5ec"><text x="28" y="242">2567</text><text x="226" y="242">2568</text><text x="424" y="242">2569</text><text x="558" y="242">2572</text></g>
      </svg>
      <div class="mx-chart-legend"><span><i></i>รายได้กรณีฐาน</span><span><i></i>ช่วงขึ้นลงของตลาด</span></div>
    </div>
    <div class="mx-chart-copy" data-animate>
      <div class="mx-kickerline">เส้นทางรายได้</div>
      <h2>ตลาดใหม่ต้องสร้างรายได้<br>ที่ไม่ขึ้นกับโครงการเดี่ยว</h2>
      <div class="mx-chart-stat">12.4<small>%</small></div>
      <p>อัตราเติบโตทบต้นคาดการณ์ในช่วง 5 ปี โดยมีบริการข้อมูล B2B เป็นตัวเร่งการเติบโตและสร้างรายได้ประจำ</p>
      <p class="stat-label">ประมาณการจากฐานรายได้ปี 2569 และสมมติฐานอัตราคงอยู่ของลูกค้า 82%</p>
    </div>
  </div>
  ${foot("แนวโน้มรายได้ · สมมติฐานกรณีฐาน", "04")}
</section>

<section class="slide">
  ${head("ทางเลือก", "Strategic options")}
  <div class="content">
    <div class="mx-compare-head">
      <div><div class="mx-kickerline">แผนที่ทางเลือก</div><h2>เลือกจุดเล่นที่ความเร็ว<br>และความเสี่ยงสมดุลกัน</h2></div>
      <p class="lead">ประเมินจากความพร้อมของทีม ความสามารถในการใช้ฐานลูกค้าเดิม และความเร็วในการพิสูจน์ผลลัพธ์</p>
    </div>
    <div class="bento mx-option-bento">
      <div class="card" data-animate>
        <div class="mx-option-head"><b>01</b><span class="pill">เร็วที่สุด</span></div>
        <div><h3>ขยายบริการข้อมูล B2B</h3><p>ต่อยอดลูกค้าที่มีอยู่ด้วยแดชบอร์ดและบริการติดตามผลรายเดือน</p><div class="mx-mini"><i style="--h:40%"></i><i style="--h:62%"></i><i style="--h:80%"></i><i style="--h:100%"></i></div></div>
      </div>
      <div class="card" data-animate>
        <div class="mx-option-head"><b>02</b><span class="pill">ใหญ่ที่สุด</span></div>
        <div><h3>ตลาดสุขภาพ</h3><p>ผูกข้อเสนอกับการเพิ่มประสิทธิภาพเครือข่ายโรงพยาบาลและบริการผู้ป่วยนอก</p><div class="mx-mini"><i style="--h:26%"></i><i style="--h:48%"></i><i style="--h:82%"></i><i style="--h:100%"></i></div></div>
      </div>
      <div class="card" data-animate>
        <div class="mx-option-head"><b>03</b><span class="pill">โตเร็ว</span></div>
        <div><h3>อุตสาหกรรมสีเขียว</h3><p>ให้บริการวางแผนเส้นทางลดคาร์บอนที่เชื่อมกับการลงทุนจริง</p><div class="mx-mini"><i style="--h:35%"></i><i style="--h:54%"></i><i style="--h:72%"></i><i style="--h:94%"></i></div></div>
      </div>
      <div class="card" data-animate>
        <div class="mx-option-head"><b>04</b><span class="pill">ต้องอาศัยพันธมิตร</span></div>
        <div><h3>บริการครบวงจรข้ามพรมแดน</h3><p>ใหญ่แต่ใช้เวลาและเงินลงทุนสูง เหมาะเป็นเฟสถัดไปเมื่อมีพันธมิตรท้องถิ่น</p><div class="mx-mini"><i style="--h:20%"></i><i style="--h:34%"></i><i style="--h:52%"></i><i style="--h:66%"></i></div></div>
      </div>
    </div>
  </div>
  ${foot("ทางเลือกเชิงกลยุทธ์ · ประเมิน 4 มิติ", "05")}
</section>

<section class="slide">
  ${head("จุดเปลี่ยน", "แนวทางปรับธุรกิจ")}
  <div class="content">
    <div class="mx-compare-head">
      <div><div class="mx-kickerline">รูปแบบการทำงาน</div><h2>จากงานรายโครงการ<br>สู่แพลตฟอร์มที่ต่อยอดได้</h2></div>
      <p class="lead">เปลี่ยนจากการคิดค่าที่ปรึกษารายชั่วโมงเป็นบริการรายเดือนที่ช่วยให้ลูกค้าติดตามผลได้ต่อเนื่อง</p>
    </div>
    <div class="matrix mx-compare">
      <div class="era old" data-animate>
        <h3>ปัจจุบัน · รับงานเป็นโครงการ</h3>
        <ul>
          <li><span>รายได้ผูกกับโครงการและการต่อสัญญาเป็นรายครั้ง</span></li>
          <li><span>ข้อมูลของลูกค้ากระจายอยู่ในเอกสารและทีมที่แตกต่างกัน</span></li>
          <li><span>การขายบริการใหม่เริ่มจากศูนย์แทบทุกครั้ง</span></li>
        </ul>
      </div>
      <div class="era now" data-animate>
        <h3>เป้าหมาย · ใช้ข้อมูลต่อยอดบริการ</h3>
        <ul>
          <li><span>บริการติดตามผลรายเดือนช่วยให้บริษัทมีรายได้ประจำ</span></li>
          <li><span>ทุกทีมใช้ข้อมูลลูกค้าจากแหล่งเดียวกัน</span></li>
          <li><span>ทีมใช้ข้อมูลนี้ออกแบบบริการให้ตรงกับความต้องการของลูกค้า</span></li>
        </ul>
      </div>
      <div class="mx-compare-hinge" aria-hidden="true">→</div>
    </div>
  </div>
  ${foot("จากปัจจุบันสู่เป้าหมาย · โมเดลรายได้", "06")}
</section>

<section class="slide">
  ${head("แผนดำเนินงาน", "90-day rollout")}
  <div class="content">
    <div class="mx-flow-head">
      <div><div class="mx-kickerline">ลำดับการลงมือ</div><h2>เริ่มเล็ก แต่เชื่อมทุกเฟส<br>ให้เป็นเส้นทางเดียว</h2></div>
      <p class="lead">แต่ละเฟสมีผลลัพธ์ที่ตัดสินใจได้ชัดเจน เพื่อไม่ให้การขยายตลาดกลายเป็นโครงการที่ไม่มีจุดจบ</p>
    </div>
    <div class="flow mx-flow">
      <div class="flow-step mx-flow-card" data-step="1"><span class="pill">PHASE 01</span><div class="mx-step-no">01</div><h3>เลือก 12 ลูกค้านำร่อง</h3><p>คัดลูกค้าที่มีข้อมูลพร้อมและมีปัญหาที่วัดผลได้</p><span class="mx-phase-time">0–45 วัน</span></div>
      <div class="flow-step mx-flow-card" data-step="2"><span class="pill">PHASE 02</span><div class="mx-step-no">02</div><h3>เปิด Insight Layer</h3><p>เชื่อมข้อมูลผลลัพธ์รายเดือนและสร้างแดชบอร์ดร่วม</p><span class="mx-phase-time">46–90 วัน</span></div>
      <div class="flow-step mx-flow-card" data-step="3"><span class="pill">PHASE 03</span><div class="mx-step-no">03</div><h3>ทดสอบข้อเสนอใหม่</h3><p>ทดลองแพ็กเกจสุขภาพและอุตสาหกรรมสีเขียวกับกลุ่มนำร่อง</p><span class="mx-phase-time">91–150 วัน</span></div>
      <div class="flow-step mx-flow-card" data-step="4"><span class="pill">PHASE 04</span><div class="mx-step-no">04</div><h3>ขยายสู่ 3 เมือง</h3><p>ใช้ playbook เดียวกันและตั้งทีมขายเฉพาะอุตสาหกรรม</p><span class="mx-phase-time">151–240 วัน</span></div>
    </div>
    <div class="mx-fragments-note" data-animate><span>เฟสทั้งหมดเชื่อมด้วยตัวชี้วัดเดียวกัน</span><span>ผู้รับผิดชอบแผน · ผู้อำนวยการฝ่ายกลยุทธ์ · ทบทวนทุก 30 วัน</span></div>
  </div>
  ${foot("แผนดำเนินงาน · ผลลัพธ์และจุดทบทวนของแต่ละเฟส", "07")}
</section>

<section class="slide">
  ${head("ผลกระทบการเงิน", "Investment case")}
  <div class="content mx-fin-grid">
    <div class="mx-fin-hero" data-animate>
      <div class="mx-kickerline">กรณีฐาน</div>
      <b>฿182<small> ล้าน</small></b>
      <span>รายได้ใหม่สะสมภายในปี 2572 หลังหักต้นทุนขยายตลาดและทีมขายเฉพาะอุตสาหกรรม</span>
      <div class="mx-rule" aria-hidden="true"></div>
      <p class="stat-label">ROI 2.9 เท่า · ระยะคืนทุน 15 เดือน · ใช้เงินลงทุนเริ่มต้น ฿32 ล้าน</p>
    </div>
    <div class="mx-fin-table" data-animate>
      <div class="table-scroll">
        <table class="mini-table">
          <thead><tr><th>รายการ</th><th>2570</th><th>2571</th><th>2572</th></tr></thead>
          <tbody>
            <tr><td><strong>รายได้ใหม่</strong></td><td>฿18 ล้าน</td><td>฿61 ล้าน</td><td>฿103 ล้าน</td></tr>
            <tr><td><strong>ต้นทุนขยายตลาด</strong></td><td>฿12 ล้าน</td><td>฿18 ล้าน</td><td>฿21 ล้าน</td></tr>
            <tr><td><strong>กำไรขั้นต้น</strong></td><td>฿6 ล้าน</td><td>฿43 ล้าน</td><td>฿82 ล้าน</td></tr>
            <tr><td><strong>อัตรากำไรขั้นต้น</strong></td><td>33%</td><td>70%</td><td>80%</td></tr>
          </tbody>
        </table>
      </div>
      <div class="mx-fin-foot"><span>สมมติฐาน: ราคาเฉลี่ยต่อลูกค้าเพิ่ม 14% ต่อปี</span><span>ช่วงความเชื่อมั่น ±12%</span></div>
    </div>
  </div>
  ${foot("ผลกระทบการเงิน · ประมาณการกรณีฐาน", "08")}
</section>

<section class="slide">
  ${head("ข้อเสนอ", "Decision")}
  <div class="content mx-decision-grid">
    <div class="mx-decision" data-animate>
      <div class="mx-kickerline" style="color:#a9c2ed">ข้อตัดสินใจที่ขอ</div>
      <h2>อนุมัติการลงทุนนำร่อง<br>และตั้งทีมขยายตลาดร่วม</h2>
      <div class="mx-decision-list">
        <div><b>01</b><span><strong>อนุมัติงบประมาณ ฿32 ล้าน</strong><span>สำหรับ 3 เฟสแรกและทีมขายเฉพาะอุตสาหกรรม</span></span></div>
        <div><b>02</b><span><strong>ตั้งทีม Growth Council</strong><span>ประกอบด้วย Strategy, Data, Sales และ Delivery</span></span></div>
        <div><b>03</b><span><strong>กำหนดจุดตัดสินใจที่ 90 วัน</strong><span>ประเมินจากรายได้นำร่องและอัตราการใช้งาน Insight Layer</span></span></div>
      </div>
    </div>
    <aside class="mx-decision-side">
      <div class="mx-note" data-animate><strong>ทำไมต้องเริ่มตอนนี้</strong><p>ตลาดสีเขียวจะแข่งขันสูงในอีก 3 ไตรมาส เราควรมีข้อมูลลูกค้าและ playbook ก่อน เพื่อตั้งราคาและเลือกพันธมิตรได้ดีกว่า</p></div>
      <div class="mx-token" data-animate><span class="ph-icon" data-phosphor-icon="sparkle" data-phosphor-weight="bold" aria-hidden="true"></span><span>ผลลัพธ์ที่ต้องการ: รายได้ประจำ 30% ของรายได้ใหม่ภายในปี 2572</span></div>
    </aside>
  </div>
  ${foot("ข้อเสนอเพื่ออนุมัติ · ทีมกลยุทธ์และพัฒนาธุรกิจ", "09")}
</section>

<section class="slide mx-dark">
  ${head("Next move", "ติดต่อทีมกลยุทธ์")}
  <div class="content mx-close">
    <div data-animate>
      <div class="mx-kickerline" style="color:#a9c2ed">พร้อมเริ่มเมื่อได้รับอนุมัติ</div>
      <h2>จากแผนที่ดี<br>สู่การลงมือที่วัดผลได้</h2>
      <p class="lead">ทีมงานพร้อมจัด workshop กับคณะผู้บริหารภายใน 10 วันหลังได้รับอนุมัติ เพื่อล็อกขอบเขตนำร่องและเจ้าของตัวชี้วัด</p>
    </div>
    <div class="mx-close-index" data-animate>
      <div><b>01</b><span>นัดหมาย workshop เตรียมความพร้อม<br>ภายในสัปดาห์ที่ 1</span></div>
      <div><b>02</b><span>ยืนยันลูกค้านำร่อง 12 ราย<br>ภายในวันที่ 15</span></div>
    </div>
  </div>
  ${foot("บริษัท ฬานนท์ แอนด์ พาร์ทเนอร์ส · strategy@lanon-partners.example · 0 2000 1848", "10")}
</section>
`,
};
