const S = '[data-style="geometric"]';
const head = (section, topic) => `<div class="header">
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>บริษัท โครงสร้าง ร่วมสร้าง จำกัด</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · COMPANY PROFILE 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "geometric",
  extends: true,
  category: "corporate",
  register: "corporate",
  transition: "wipe",
  routing: {
    useWhen: "A B2B services firm needs a confident company profile or service catalogue for clients and partners",
    fonts: "Red Hat Display EN · IBM Plex Sans Thai TH",
    grammar: "red diamond architecture, navy structural fields, framed people and workplaces, numbered service plates, cartographic hotspots, bold geometric wipe",
    avoid: "many colours, shapes behind the copy column, clip-art icons, soft glass cards, decorative gradients without structure",
  },
  credits: "ภาพ: Direct Media / StockSnap (CC0 1.0) — W6PNBNYHM6, FPQIEQBMPA, XP4FYCFL1N, HXDODYZKFS",
  css: String.raw`
html${S}{--a1:#d62839;--a2:#0b1f3a;--a3:#f4a3ab;--grad:linear-gradient(90deg,#d62839,#d62839);--bg0:#f5f2ea;--bg1:#fff;--ink:#0b1f3a;--muted:#46536a;--line:rgba(11,31,58,.18);--glass:#fff;--soft:#e7e9ed;--on-a1:#fff;--slide-bg:#f5f2ea;--media-r:0px;--person-r:0px;--th-ink:#fff;--sans:"Red Hat Display","IBM Plex Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:"Red Hat Display","IBM Plex Sans Thai","Leelawadee UI",sans-serif}
${S} .bg{background:#0b1f3a}
${S} .bg::before{display:none}
${S} .bg::after{display:block;opacity:.25;background-image:linear-gradient(135deg,rgba(255,255,255,.14) 1px,transparent 1px);background-size:28px 28px}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 64px 24px;background-color:#f5f2ea;background-image:
  radial-gradient(circle at 13% 3%,rgba(214,40,57,.14),transparent 27%),
  radial-gradient(circle at 74% 100%,rgba(11,31,58,.11),transparent 28%),
  repeating-linear-gradient(135deg,rgba(11,31,58,.035) 0 1px,transparent 1px 34px);
  border-left:1px solid rgba(11,31,58,.08)}
${S} .slide::before{left:auto;right:-11vh;top:17vh;width:46vh;height:46vh;border-radius:0;background:linear-gradient(135deg,#d62839,#a9162a);transform:rotate(45deg);opacity:.96;box-shadow:0 0 0 16px rgba(214,40,57,.08)}
${S} .slide::after{left:auto;right:3.3vw;bottom:auto;top:16%;font-size:min(210px,24vh);color:rgba(255,255,255,.14);-webkit-text-stroke:1px rgba(255,255,255,.16);font-weight:900}
${S} .slide.geo-dark{background-color:#0b1f3a;--ink:#fff;--muted:#c9d3e3;--hdr-ink:#fff;--hdr-muted:#dbe4f2;--hdr-accent:#ffb5bd;background-image:
  radial-gradient(circle at 13% 9%,rgba(214,40,57,.32),transparent 31%),
  radial-gradient(circle at 84% 82%,rgba(71,101,145,.45),transparent 29%),
  repeating-linear-gradient(45deg,rgba(255,255,255,.055) 0 1px,transparent 1px 30px),
  linear-gradient(118deg,#0b1f3a,#102c53 62%,#071529)}
${S} .slide.geo-dark::before{right:-9vh;top:-12vh;background:linear-gradient(135deg,#d62839,#f06470);opacity:.9}
${S} .slide.geo-dark h1,${S} .slide.geo-dark h2,${S} .slide.geo-dark h3,${S} .slide.geo-dark strong,${S} .slide.geo-dark .big-number{color:#fff}
${S} .slide.geo-dark p,${S} .slide.geo-dark .lead,${S} .slide.geo-dark .stat-label,${S} .slide.geo-dark li,${S} .slide.geo-dark .person span{color:#c9d3e3}
${S} .slide.geo-dark .brand-text strong,${S} .slide.geo-dark .footer span{color:#fff}
${S} .slide.geo-dark .brand-text span{color:#dbe4f2}
${S} .content{max-width:72vw;padding-top:14px}
${S} .header{position:relative;z-index:5}
${S} .header .brand-text strong{color:#0b1f3a;font-weight:700}
${S} .kicker{color:#fff!important;background:#0b1f3a;border-left:6px solid #d62839;padding:7px 11px;letter-spacing:.08em;text-transform:none;font-weight:700}
${S} .kicker b{color:#ffd3d7!important;-webkit-text-fill-color:currentColor!important;background:none!important}
${S} .geo-dark .kicker{background:#0b1f3a;border-left-color:#ffb3ba}
${S} .mark{width:42px;height:42px;margin:4px;border-radius:5px;background:#d62839;color:#fff;box-shadow:6px 6px 0 rgba(11,31,58,.2);transform:rotate(45deg)}
${S} .mark .ph-icon{width:23px;height:23px;transform:rotate(-45deg)}
${S} .footer{border-top:1px solid rgba(11,31,58,.18);padding-top:9px;font-weight:700;letter-spacing:.03em}
${S} .footer span:first-child{color:#0b1f3a}
${S} .footer span:last-child{color:#fff;background:#d62839;padding:3px 10px;border-radius:0}
${S} .geo-dark .footer{border-top-color:rgba(255,255,255,.25)}
${S} .geo-dark .footer span:first-child{color:#dbe4f2}
${S} h1,${S} h2{font-weight:900;letter-spacing:-.035em;color:#0b1f3a}
${S} h1{font-size:clamp(46px,5.8vw,80px);line-height:1.08;text-transform:none}
${S} h1::after,${S} .content>h2::after{content:"";display:block;width:82px;height:8px;margin-top:16px;background:linear-gradient(90deg,#d62839 0 68%,#0b1f3a 68%)}
${S} h2{font-size:clamp(32px,3.7vw,52px);line-height:1.16}
${S} h3{color:#0b1f3a;font-weight:700}
${S} .lead{color:#344158}
${S} .eyebrow{color:#b01d30;font-weight:700;letter-spacing:.1em}
${S} .eyebrow::before{width:12px;height:12px;border-radius:0;transform:rotate(45deg);background:#d62839}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#d62839}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table{background:#fff;border:1px solid rgba(11,31,58,.16);border-radius:0;box-shadow:8px 8px 0 rgba(11,31,58,.08);backdrop-filter:none;border-left:6px solid #0b1f3a;position:relative}
${S} .card:hover{transform:translate(-3px,-3px);box-shadow:12px 12px 0 rgba(214,40,57,.13);border-left-color:#d62839}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid rgba(11,31,58,.16)}
${S} .banner{border-radius:0;background:#0b1f3a;border:0;box-shadow:10px 10px 0 rgba(214,40,57,.22)}
${S} .tag,${S} .pill{border-radius:0;background:#0b1f3a;color:#fff;border:0;backdrop-filter:none;font-weight:700}
${S} .mini-table{--th-ink:#fff;border-left:0;overflow:hidden}
${S} .mini-table th{background:#0b1f3a;color:#fff;text-transform:none;letter-spacing:.06em}
${S} .mini-table tr:nth-child(even) td{background:rgba(214,40,57,.055)}
${S} .mini-table td{color:#35425a}
${S} .fill{background:#d62839}
${S} .track{border-radius:0;height:12px;background:#e3e6eb}
${S} .bar label{color:#344158;font-weight:700}
${S} .bar strong{color:#0b1f3a}
${S} .tabs [role=tab]{border-radius:0;border:1px solid rgba(11,31,58,.2);background:#fff;color:#0b1f3a;font-family:var(--sans);font-weight:700}
${S} .tabs [role=tab][aria-selected=true]{background:#d62839;border-color:#d62839;color:#fff}
${S} .slide.active [data-animate]{animation-name:geoCut}
${S} .slide.active [data-words] .w{animation-name:geoWord}
${S} [data-dir] .slide.active{animation-name:geoPage}
@keyframes geoCut{from{opacity:0;transform:translateX(-26px);clip-path:polygon(0 0,0 0,0 100%,0 100%)}to{opacity:1;transform:none;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}}
@keyframes geoWord{from{opacity:0;transform:translateY(.38em) rotate(-2deg)}to{opacity:1;transform:none}}
@keyframes geoPage{from{opacity:0;transform:translateX(-2%)}}
/* the engine's wipe ground would flatten the architecture: retain the whole scene */
html[data-style="geometric"][data-transition="wipe"] .deck[data-dir] .slide.active{
  background-color:#f5f2ea;background-image:
    radial-gradient(circle at 13% 3%,rgba(214,40,57,.14),transparent 27%),
    radial-gradient(circle at 74% 100%,rgba(11,31,58,.11),transparent 28%),
    repeating-linear-gradient(135deg,rgba(11,31,58,.035) 0 1px,transparent 1px 34px)}
html[data-style="geometric"][data-transition="wipe"] .deck[data-dir] .slide.geo-dark.active{
  background-color:#0b1f3a;background-image:
    radial-gradient(circle at 13% 9%,rgba(214,40,57,.32),transparent 31%),
    radial-gradient(circle at 84% 82%,rgba(71,101,145,.45),transparent 29%),
    repeating-linear-gradient(45deg,rgba(255,255,255,.055) 0 1px,transparent 1px 30px),
    linear-gradient(118deg,#0b1f3a,#102c53 62%,#071529)}

/* split hero: framed people, a red diamond and one diagonal cut */
${S} .geo-hero-slide .content{overflow:visible}
${S} .geo-hero{grid-template-columns:minmax(0,1.15fr) minmax(340px,.85fr);gap:clamp(26px,3.2vw,42px);align-items:center}
${S} .geo-hero-copy{padding:12px 0 20px}
${S} .geo-hero-copy h1{max-width:700px;font-size:clamp(42px,4.7vw,64px)}
${S} .geo-hero-copy .lead{max-width:620px;margin-top:10px;font-size:19px}
${S} .geo-hero-meta{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px}
${S} .geo-hero-meta span{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:#344158}
${S} .geo-hero-meta i{display:block;width:9px;height:9px;background:#d62839;transform:rotate(45deg)}
${S} .geo-hero-stage{position:relative;min-height:380px}
${S} .geo-hero-photo{position:absolute;right:0;top:0;width:92%;height:360px;aspect-ratio:auto;border:8px solid #fff;box-shadow:18px 18px 0 rgba(11,31,58,.14);--ar:auto}
${S} .geo-hero-photo img{object-position:center 38%}
${S} .geo-hero-photo .credit{left:auto;right:10px;top:10px;bottom:auto;width:max-content;max-width:calc(100% - 20px);white-space:normal;line-height:1.35;background:#08172b!important;color:#fff!important;border:1px solid rgba(255,255,255,.32);z-index:5;box-sizing:border-box}
${S} .geo-hero-diamond{position:absolute;left:0;bottom:4px;width:158px;height:158px;background:#d62839;transform:rotate(45deg);display:grid;place-items:center;color:#fff;box-shadow:12px 12px 0 rgba(11,31,58,.16);z-index:3}
${S} .geo-hero-diamond div{transform:rotate(-45deg);text-align:center;width:122px}
${S} .geo-hero-diamond b{display:block;font-size:38px;line-height:1;letter-spacing:-.05em}
${S} .geo-hero-diamond span{display:block;margin-top:7px;font-size:12px;line-height:1.35;font-weight:700}
${S} .geo-hero-stage::before{content:"";position:absolute;left:15%;top:12%;width:62%;height:62%;border:1px solid rgba(11,31,58,.18);transform:rotate(45deg);z-index:0}

/* service catalogue as unequal structural plates */
${S} .geo-services-head{display:flex;justify-content:space-between;align-items:end;gap:28px;margin-bottom:12px}
${S} .geo-services-head .lead{max-width:520px;margin:0;font-size:15.5px;position:relative;z-index:2;padding:7px 10px 7px 12px;background:rgba(245,242,234,.96);border-left:3px solid #d62839;color:#344158;box-shadow:5px 5px 0 rgba(11,31,58,.07)}
${S} .geo-services-slide .content{padding-top:12px}
${S} .geo-services{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(132px,auto);gap:9px}
${S} .geo-services .card{padding:13px 16px 11px;display:flex;flex-direction:column;justify-content:space-between;min-height:0}
${S} .geo-services .card:nth-child(1),${S} .geo-services .card:nth-child(2){grid-column:span 2}
${S} .geo-services .card:nth-child(3),${S} .geo-services .card:nth-child(4),${S} .geo-services .card:nth-child(5){grid-column:span 1}
${S} .geo-services .card:nth-child(1){background:#d62839;border-left-color:#fff;color:#fff;box-shadow:10px 10px 0 rgba(11,31,58,.12)}
${S} .geo-services .card:nth-child(2){background:#0b1f3a;border-left-color:#d62839;color:#fff;box-shadow:10px 10px 0 rgba(214,40,57,.13)}
${S} .geo-services .card:nth-child(1) h3,${S} .geo-services .card:nth-child(2) h3{color:#fff}
${S} .geo-services .card:nth-child(1) p,${S} .geo-services .card:nth-child(2) p{color:#fff}
${S} .geo-services .card:nth-child(2) p{color:#c7d2e2}
${S} .geo-icon{width:46px;height:46px;display:grid;place-items:center;background:#0b1f3a;color:#fff;transform:rotate(45deg);margin:2px 0 9px 5px;box-shadow:5px 5px 0 rgba(214,40,57,.19)}
${S} .geo-icon .ph-icon{width:23px;height:23px;transform:rotate(-45deg)}
${S} .geo-services .card:nth-child(2) .geo-icon{background:#d62839;box-shadow:5px 5px 0 rgba(255,255,255,.16)}
${S} .geo-services h3{font-size:18px;line-height:1.35;margin:0 0 5px}
${S} .geo-services p{font-size:15px;line-height:1.48;margin:0;color:#455168}
${S} .geo-services .pill{position:absolute;right:14px;top:14px;font-size:12px;padding:4px 7px;background:#fff;color:#0b1f3a}
${S} .geo-services .card:nth-child(n+3) .pill{display:none}

/* numbers: oversized, architectural, with secondary proof */
${S} .geo-number-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(280px,.85fr);gap:clamp(28px,4vw,64px);align-items:center}
${S} .geo-number-hero .spot-num{display:block;font-size:clamp(140px,17vw,220px);line-height:1.22;color:#0b1f3a;text-shadow:13px 13px 0 rgba(214,40,57,.16);letter-spacing:-.09em;margin:24px 0 24px}
${S} .geo-number-hero .spot-num small{font-size:.27em;color:#d62839;letter-spacing:0}
${S} .geo-number-hero h2{max-width:570px;margin-bottom:12px}
${S} .geo-number-hero .lead{max-width:560px;font-size:17px}
${S} .geo-proof-stack{display:grid;gap:14px}
${S} .geo-proof{display:grid;grid-template-columns:72px 1fr;gap:18px;align-items:center;padding:19px 20px;background:#fff;border-left:7px solid #0b1f3a;box-shadow:10px 10px 0 rgba(11,31,58,.08)}
${S} .geo-proof:nth-child(2){border-left-color:#d62839;transform:translateX(18px)}
${S} .geo-proof b{font-size:36px;line-height:1;color:#d62839;letter-spacing:-.05em}
${S} .geo-proof span{font-size:14px;line-height:1.5;color:#3f4b62}
${S} .geo-proof:nth-child(2) b{color:#0b1f3a}

/* milestones: a diagonal road through the company story */
${S} .geo-timeline-wrap{position:relative;padding:22px 26px 24px;background:#0b1f3a;box-shadow:14px 14px 0 rgba(214,40,57,.18);overflow:hidden}
${S} .geo-timeline-wrap::before{content:"SINCE 2551";position:absolute;right:-22px;top:-24px;font-size:66px;font-weight:900;letter-spacing:-.07em;color:rgba(255,255,255,.045);white-space:nowrap}
${S} .geo-timeline-wrap .timeline{margin-top:8px}
${S} .geo-timeline-wrap .timeline::before{background:#d62839;height:4px}
${S} .geo-timeline-wrap .timeline li::before{background:#0b1f3a;border-color:#f4a3ab;width:17px;height:17px;border-radius:0;transform:rotate(45deg)}
${S} .geo-timeline-wrap .timeline time{color:#ffb3ba}
${S} .geo-timeline-wrap .timeline strong{color:#fff}
${S} .geo-timeline-wrap .timeline span{color:#c6d2e3}
${S} .geo-timeline-title{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:14px;color:#fff}
${S} .geo-timeline-title h2{color:#fff;margin:0}
${S} .geo-timeline-title p{color:#c9d3e3;font-size:15px;line-height:1.5;max-width:300px;margin:0}

/* process: red diamonds linked by a strong rail */
${S} .geo-process-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:20px}
${S} .geo-process-head .lead{max-width:530px;margin:0;font-size:15.5px}
${S} .geo-process{grid-auto-columns:minmax(0,1fr);gap:22px;position:relative}
${S} .geo-process::before{content:"";position:absolute;left:6%;right:6%;top:48px;height:3px;background:linear-gradient(90deg,#d62839,#0b1f3a);z-index:0}
${S} .geo-process .flow-step{background:#fff;border:0;border-top:5px solid #0b1f3a;text-align:left;min-height:196px;padding:20px 17px 17px;box-shadow:9px 9px 0 rgba(11,31,58,.08);z-index:1}
${S} .geo-process .flow-step:nth-child(even){transform:translateY(16px);border-top-color:#d62839}
${S} .geo-process .flow-step:not(:last-child)::after{display:none}
${S} .geo-process .geo-diamond{width:44px;height:44px;background:#d62839;color:#fff;display:grid;place-items:center;transform:rotate(45deg);font-weight:900;margin-bottom:18px;box-shadow:5px 5px 0 rgba(11,31,58,.13)}
${S} .geo-process .geo-diamond span{transform:rotate(-45deg);font-size:15px;color:#fff!important;-webkit-text-fill-color:#fff}
${S} .geo-process .flow-step strong{font-size:18px;line-height:1.35;color:#0b1f3a}
${S} .geo-process .flow-step span:not(.pill){color:#455168;font-size:13.5px;line-height:1.5}

/* people: offset framed portraits */
${S} .geo-team-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:16px}
${S} .geo-team-head .lead{max-width:470px;margin:0;font-size:15.5px}
${S} .geo-team{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;max-width:930px}
${S} .geo-team .person{position:relative;padding:10px 10px 14px;background:#fff;border-left:6px solid #0b1f3a;box-shadow:10px 10px 0 rgba(11,31,58,.08)}
${S} .geo-team .person:nth-child(2){margin-top:28px;border-left-color:#d62839}
${S} .geo-team .person .media{--ar:1;height:178px;border-radius:0;border:1px solid rgba(11,31,58,.14)}
${S} .geo-team .person .avatar{height:178px;border-radius:0;background:#d62839;color:#fff;font-size:48px}
${S} .geo-team .person strong{font-size:17px;color:#0b1f3a}
${S} .geo-team .person span{font-size:13.5px;line-height:1.45;color:#46536a}
${S} .geo-team .credit{font-size:10px;padding:3px 6px;background:#08172b!important;color:#fff!important;border:1px solid rgba(255,255,255,.25)}
${S} .geo-team .person::after{content:"";position:absolute;right:12px;top:12px;width:11px;height:11px;background:#d62839;transform:rotate(45deg)}

/* sectors rail: horizontal catalogue with big numerals */
${S} .geo-rail-slide .content{overflow:visible}
${S} .geo-rail-wrap{padding:24px 26px 22px;background:#e9e5dd;border:1px solid rgba(11,31,58,.13);box-shadow:12px 12px 0 rgba(11,31,58,.08);overflow:visible}
${S} .geo-rail-head{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:14px}
${S} .geo-rail-head .lead{max-width:480px;margin:0;font-size:15px}
${S} .geo-rail{grid-auto-columns:minmax(230px,27%);gap:12px;padding-bottom:8px}
${S} .geo-rail .card{padding:19px 18px;min-height:190px;display:flex;flex-direction:column;justify-content:space-between;background:#fff;border-left:5px solid #0b1f3a;box-shadow:6px 6px 0 rgba(11,31,58,.06)}
${S} .geo-rail .card:nth-child(2n){border-left-color:#d62839;background:#0b1f3a;color:#fff}
${S} .geo-rail .card:nth-child(2n) h3{color:#fff}
${S} .geo-rail .card:nth-child(2n) p{color:#c7d2e2}
${S} .geo-rail .geo-sector-no{font-size:38px;font-weight:900;line-height:1;color:#d62839;letter-spacing:-.06em}
${S} .geo-rail .card:nth-child(2n) .geo-sector-no{color:#ffb3ba}
${S} .geo-rail h3{font-size:19px;line-height:1.35;margin:12px 0 7px}
${S} .geo-rail p{font-size:15px;line-height:1.5;color:#46536a}
${S} .geo-rail .ph-icon{width:24px;height:24px;color:currentColor}
${S} .geo-rail-hint{font-size:15px;color:#3f4b60;margin-top:6px}

/* testimonial: a human counterweight to the geometry */
${S} .geo-testimonial{grid-template-columns:minmax(260px,.4fr) minmax(0,1fr);gap:clamp(30px,5vw,72px);align-items:center}
${S} .geo-testimonial .media{border:10px solid #fff;box-shadow:14px 14px 0 rgba(214,40,57,.2);--ar:1}
${S} .geo-testimonial .quote{font-size:clamp(28px,3.5vw,48px);line-height:1.5;font-weight:700;color:#0b1f3a;max-width:760px}
${S} .geo-testimonial .quote::before{color:#d62839;font-size:100px;margin-bottom:12px}
${S} .geo-testimonial .quote::after{content:"";display:block;width:110px;height:8px;margin-top:22px;background:linear-gradient(90deg,#d62839 0 65%,#0b1f3a 65%)}
${S} .geo-testimonial-meta{display:flex;justify-content:space-between;align-items:end;gap:18px;margin-top:18px}
${S} .geo-testimonial-meta strong{display:block;color:#0b1f3a;font-size:16px}
${S} .geo-testimonial-meta span{font-size:13.5px;color:#536078}
${S} .geo-testimonial .media .credit{background:#08172b!important;color:#fff!important;border:1px solid rgba(255,255,255,.3)}
${S} .geo-testimonial-meta .credit{position:static;background:#08172b!important;color:#fff!important;font-size:10px;border-radius:0}

/* map: a cartographic plate with three offices */
${S} .geo-map-grid{display:grid;grid-template-columns:minmax(0,.68fr) minmax(0,1.32fr);gap:clamp(28px,4vw,60px);align-items:center}
${S} .geo-map-copy h2{max-width:470px}
${S} .geo-map-copy .lead{max-width:460px;font-size:16px}
${S} .geo-map-facts{display:grid;gap:10px;margin-top:18px}
${S} .geo-map-facts div{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;padding:12px 14px;background:#fff;border-left:5px solid #d62839;box-shadow:6px 6px 0 rgba(11,31,58,.06);font-size:13.5px;line-height:1.45;color:#3f4b62}
${S} .geo-map-facts b{font-size:13.5px;letter-spacing:.09em;color:#d62839}
${S} .geo-map{height:420px;background:linear-gradient(145deg,#0b1f3a,#16365f);border:10px solid #fff;box-shadow:14px 14px 0 rgba(214,40,57,.18);--media-r:0px}
${S} .geo-map svg{width:100%;height:100%;display:block}
${S} .geo-map .hotspot{width:38px;height:38px;border-radius:0;transform:rotate(45deg);border:5px solid #fff;background:#d62839;box-shadow:6px 6px 0 rgba(0,0,0,.24);font-weight:900}
${S} .geo-map .hotspot span{transform:rotate(-45deg)}
${S} .geo-map .hotspot::after{border-radius:0;border-color:#ffb3ba;animation-duration:2.8s}
${S} .geo-map .hotspot[aria-expanded=true]{background:#fff;color:#0b1f3a}
${S} .geo-map .hs-pop{border-radius:0;background:#fff;border:1px solid rgba(11,31,58,.2);border-top:5px solid #d62839;box-shadow:10px 10px 0 rgba(0,0,0,.22)}
${S} .geo-map .hs-pop h3{font-size:17px;color:#0b1f3a}
${S} .geo-map .hs-pop p{font-size:15px;color:#46536a}

/* closing contact: decisive, warm and human */
${S} .geo-close{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.55fr);gap:clamp(30px,5vw,74px);align-items:center}
${S} .geo-close h2{color:#fff;font-size:clamp(48px,6vw,82px);line-height:1.06;margin-bottom:16px}
${S} .geo-close .lead{color:#d0daea;max-width:650px;font-size:18px}
${S} .geo-close-card{position:relative;padding:26px 26px 24px;background:#f5f2ea;color:#0b1f3a;border-left:8px solid #d62839;box-shadow:14px 14px 0 rgba(0,0,0,.22)}
${S} .geo-close-card::before{content:"";position:absolute;right:-30px;top:-30px;width:82px;height:82px;background:#d62839;transform:rotate(45deg)}
${S} .geo-close-card h3{font-size:24px;margin-bottom:12px;color:#0b1f3a!important}
${S} .geo-close-card ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
${S} .geo-close-card li{display:grid;grid-template-columns:24px 1fr;gap:10px;align-items:start;color:#35425a;font-size:15px;line-height:1.5}
${S} .geo-close-card .ph-icon{width:20px;height:20px;color:#d62839;margin-top:2px}
${S} .geo-close-label{font-size:13.5px;font-weight:900;letter-spacing:.14em;color:#ffb3ba!important;text-transform:uppercase;margin-bottom:12px}

@media(max-width:1000px){
  ${S} .content{max-width:100%}
  ${S} .geo-hero,${S} .geo-number-grid,${S} .geo-map-grid,${S} .geo-close{grid-template-columns:1fr}
  ${S} .geo-hero-stage{min-height:390px;max-width:680px}
  ${S} .geo-services{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .geo-services .card:nth-child(n){grid-column:span 1}
  ${S} .geo-team{grid-template-columns:repeat(3,minmax(0,1fr))}
  ${S} .geo-process .flow-step:nth-child(even){transform:none}
}
@media(max-width:720px){
  html${S} .slide{padding:26px 22px 20px}
  html${S}[data-transition="wipe"] .deck[data-dir] .slide.active,html${S}[data-transition="wipe"] .deck[data-dir] .slide.geo-dark.active{background-color:#f5f2ea;background-image:linear-gradient(180deg,#f8f4ec,#f1eee7 72%,#e9e6df);--ink:#0b1f3a;--muted:#46536a;--hdr-ink:#0b1f3a;--hdr-muted:#46536a}
  ${S} .slide::before{display:none}
  ${S} .slide::after{display:none}
  ${S} .content,.geo-hero{max-width:100%}
  ${S} .geo-dark h1,${S} .geo-dark h2,${S} .geo-dark h3,${S} .geo-dark strong,${S} .geo-dark .big-number{color:#0b1f3a!important}
  ${S} .geo-dark p,${S} .geo-dark .lead,${S} .geo-dark li,${S} .geo-dark .stat-label,${S} .geo-dark .person span{color:#46536a!important}
  ${S} .geo-dark .brand-text strong,${S} .geo-dark .brand-text span{color:#0b1f3a!important}
  ${S} .geo-dark .kicker{background:#0b1f3a!important;color:#fff!important;border-left:6px solid #d62839!important}
  ${S} .footer span:last-child{background:#fff!important;color:#0b1f3a!important;border:1px solid rgba(11,31,58,.18)}
  ${S} .geo-dark .footer span,${S} .geo-dark .footer span:first-child{color:#0b1f3a!important;background:#fff!important}
  ${S} .geo-hero-copy{padding-bottom:10px}
  ${S} .geo-hero-copy h1{font-size:clamp(35px,9.5vw,44px)}
  ${S} .geo-hero-copy .lead{font-size:16px;line-height:1.5;margin-top:10px}
  ${S} .geo-hero-meta{gap:9px;margin-top:6px}
  ${S} .geo-hero-stage{min-height:unset}
  ${S} .geo-hero-photo{position:relative;width:100%;height:196px}
  ${S} .geo-hero-diamond{width:88px;height:88px;left:4px;bottom:-12px}
  ${S} .geo-hero-diamond div{width:68px}
  ${S} .geo-hero-diamond b{font-size:23px}
  ${S} .geo-services,${S} .geo-team{grid-template-columns:1fr!important}
  ${S} .geo-services .card{grid-column:auto!important;min-height:155px}
  ${S} .geo-process{grid-template-columns:1fr!important}
  ${S} .geo-process::before{display:none}
  ${S} .geo-process .flow-step{transform:none!important;margin-bottom:10px}
  ${S} .geo-team .person,.geo-team .person:nth-child(2){margin-top:0}
  ${S} .geo-team .person .media,${S} .geo-team .person .avatar{height:230px}
  ${S} .geo-rail{grid-auto-columns:82%}
  ${S} .geo-rail-wrap{padding:20px 16px}
  ${S} .geo-map{height:310px}
  ${S} .geo-testimonial{grid-template-columns:1fr!important}
  ${S} .geo-testimonial .media{max-width:280px}
  ${S} .geo-number-hero .spot-num{font-size:clamp(110px,35vw,190px)}
  ${S} .geo-proof:nth-child(2){transform:none}
  ${S} .geo-close-card{box-shadow:10px 10px 0 rgba(0,0,0,.16)}
  ${S} .geo-close-label{color:#b01d30!important}
}
@media print{${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active geo-hero-slide">
  ${head("ภาพรวมองค์กร", "Professional services")}
  <div class="content l-split wide geo-hero">
    <div class="geo-hero-copy">
      <div class="eyebrow" data-animate>BUSINESS TRANSFORMATION PARTNER</div>
      <h1 data-words>สร้างธุรกิจ<br>ที่พร้อมสำหรับ<br>การเปลี่ยนแปลง</h1>
      <p class="lead" data-animate>เราช่วยองค์กรไทยออกแบบกลยุทธ์ ปรับกระบวนการ และสร้างทีมที่ลงมือทำได้จริง ตั้งแต่วิเคราะห์ปัญหาจนถึงวัดผลลัพธ์</p>
      <div class="geo-hero-meta" data-animate>
        <span><i></i>96 โครงการใน 8 อุตสาหกรรม</span>
        <span><i></i>ทีมที่ปรึกษา 42 คน</span>
      </div>
    </div>
    <div class="geo-hero-stage" data-animate>
      <figure class="media geo-hero-photo" data-tilt="6">
        <img src="https://cdn.stocksnap.io/img-thumbs/960w/W6PNBNYHM6.jpg" alt="ทีมที่ปรึกษากำลังประชุมวางแผนธุรกิจรอบโต๊ะทำงาน" width="960" height="640" loading="eager">
        <figcaption class="credit">ภาพ: Direct Media / StockSnap (CC0 1.0)</figcaption>
      </figure>
      <div class="geo-hero-diamond" aria-hidden="true"><div><b>8 ปี</b><span>เติบโตไปกับลูกค้า<br>อย่างต่อเนื่อง</span></div></div>
    </div>
  </div>
  ${foot("บริษัท โครงสร้าง ร่วมสร้าง จำกัด · Company profile", "01")}
</section>

<section class="slide geo-services-slide">
  ${head("บริการ", "Service catalogue")}
  <div class="content">
    <div class="geo-services-head">
      <div><div class="eyebrow" data-animate>สิ่งที่เราทำ</div><h2 data-animate>บริการที่เชื่อมกลยุทธ์<br>กับการลงมือทำ</h2></div>
      <p class="lead" data-animate>เริ่มจากโจทย์จริง แล้วเลือกบริการที่ทีมลงมือได้</p>
    </div>
    <div class="bento geo-services">
      <div class="card" data-animate><span class="pill">01</span><div><div class="geo-icon"><span class="ph-icon" data-phosphor-icon="target" data-phosphor-weight="bold" aria-hidden="true"></span></div><h3>Strategy &amp; Transformation</h3><p>วางกลยุทธ์และ roadmap ที่ผูกกับการจัดสรรทรัพยากรจริง</p></div></div>
      <div class="card" data-animate><span class="pill">02</span><div><div class="geo-icon"><span class="ph-icon" data-phosphor-icon="flow-arrow" data-phosphor-weight="bold" aria-hidden="true"></span></div><h3>Operations Excellence</h3><p>ออกแบบกระบวนการใหม่และลดงานซ้ำซ้อนตลอดสายงาน</p></div></div>
      <div class="card" data-animate><div><div class="geo-icon"><span class="ph-icon" data-phosphor-icon="chart-bar" data-phosphor-weight="bold" aria-hidden="true"></span></div><h3>Digital &amp; Data</h3><p>แดชบอร์ดและ data products ที่ช่วยให้ทุกทีมเห็นภาพเดียวกัน</p></div></div>
      <div class="card" data-animate><div><div class="geo-icon"><span class="ph-icon" data-phosphor-icon="columns" data-phosphor-weight="bold" aria-hidden="true"></span></div><h3>People &amp; Change</h3><p>ออกแบบโครงสร้าง บทบาท และแผนการเปลี่ยนผ่าน</p></div></div>
      <div class="card" data-animate><div><div class="geo-icon"><span class="ph-icon" data-phosphor-icon="buildings" data-phosphor-weight="bold" aria-hidden="true"></span></div><h3>Market Expansion</h3><p>ประเมินตลาดใหม่และเตรียมทีมสำหรับการขยายธุรกิจ</p></div></div>
    </div>
  </div>
  ${foot("ขอบเขตบริการ · เลือกใช้ตามโจทย์ขององค์กร", "02")}
</section>

<section class="slide">
  ${head("ผลลัพธ์", "Evidence at a glance")}
  <div class="content geo-number-grid">
    <div class="geo-number-hero" data-animate>
      <div class="eyebrow">TRACK RECORD</div>
      <div class="spot-num"><span data-count="96">96</span><small>+</small></div>
      <h2>โครงการที่ส่งมอบ<br>พร้อมตัวชี้วัดร่วมกับลูกค้า</h2>
      <p class="lead">ทุกโครงการเริ่มจาก baseline และปิดด้วยผลลัพธ์ที่ทีมผู้บริหารตรวจสอบได้ ไม่ใช่เพียงรายงานข้อเสนอ</p>
    </div>
    <div class="geo-proof-stack">
      <div class="geo-proof" data-animate><b>14</b><span>อุตสาหกรรมที่ทีมงานมีประสบการณ์ลงมือทำจริง</span></div>
      <div class="geo-proof" data-animate><b>87%</b><span>ลูกค้าต่อสัญญาเฟสต่อไปหรือแนะนำเราให้องค์กรอื่น</span></div>
      <div class="geo-proof" data-animate><b>42</b><span>ที่ปรึกษาเฉพาะทาง ครอบคลุมกลยุทธ์ ปฏิบัติการ และเทคโนโลยี</span></div>
    </div>
  </div>
  ${foot("ผลลัพธ์ภาพรวม · ข้อมูลตัวอย่างสำหรับแคตตาล็อก", "03")}
</section>

<section class="slide">
  ${head("เส้นทางองค์กร", "Milestones")}
  <div class="content">
    <div class="geo-timeline-wrap" data-animate>
      <div class="geo-timeline-title">
        <h2>จากทีมเล็ก<br>สู่พันธมิตรของผู้นำธุรกิจ</h2>
        <p>เราขยายความเชี่ยวชาญตามปัญหาที่ลูกค้าไว้ใจให้เราแก้ ไม่ได้ขยายตามกระแสเพียงอย่างเดียว</p>
      </div>
      <ol class="timeline">
        <li data-animate><time>2551</time><strong>ก่อตั้งในกรุงเทพฯ</strong><span>เริ่มจากทีม Operations 6 คนและลูกค้าภาคการผลิต</span></li>
        <li data-animate><time>2560</time><strong>เปิด practice ด้าน Data</strong><span>เชื่อมการวิเคราะห์เข้ากับการตัดสินใจของผู้บริหาร</span></li>
        <li data-animate><time>2566</time><strong>ขยายสู่ภูมิภาค</strong><span>เปิดทีมที่ระยองและเชียงใหม่เพื่ออยู่ใกล้ลูกค้า</span></li>
        <li data-animate><time>2570</time><strong>Growth partner</strong><span>ให้บริการครบทั้งกลยุทธ์ การเปลี่ยนผ่าน และการวัดผล</span></li>
      </ol>
    </div>
  </div>
  ${foot("ประวัติองค์กร · ข้อมูลสมมติสำหรับตัวอย่าง", "04")}
</section>

<section class="slide">
  ${head("วิธีการทำงาน", "How we deliver")}
  <div class="content">
    <div class="geo-process-head">
      <div><div class="eyebrow" data-animate>OUR METHOD</div><h2 data-animate>สี่จังหวะที่พาทีม<br>จากโจทย์สู่ผลลัพธ์</h2></div>
      <p class="lead" data-animate>ทุกเฟสมี deliverable และจุดตัดสินใจชัดเจน ทีมลูกค้าร่วมทำงานกับเราเพื่อไม่ให้ความรู้อยู่กับที่ปรึกษาเพียงฝ่ายเดียว</p>
    </div>
    <div class="flow geo-process">
      <div class="flow-step" data-animate><div class="geo-diamond"><span>01</span></div><strong>Diagnose</strong><span>เปิดโจทย์ ตรวจข้อมูล และหาคอขวดที่แท้จริง</span></div>
      <div class="flow-step" data-animate><div class="geo-diamond"><span>02</span></div><strong>Design</strong><span>ออกแบบทางเลือกพร้อมเกณฑ์การตัดสินใจร่วมกัน</span></div>
      <div class="flow-step" data-animate><div class="geo-diamond"><span>03</span></div><strong>Mobilise</strong><span>ตั้งทีมดำเนินงานและเปลี่ยนแผนให้เป็น sprint</span></div>
      <div class="flow-step" data-animate><div class="geo-diamond"><span>04</span></div><strong>Measure &amp; Scale</strong><span>ติดตามผลและขยายสิ่งที่ได้ผลไปทั้งองค์กร</span></div>
    </div>
  </div>
  ${foot("วิธีการทำงาน · 4 phases", "05")}
</section>

<section class="slide">
  ${head("ทีมงาน", "People behind the work")}
  <div class="content">
    <div class="geo-team-head">
      <div><div class="eyebrow" data-animate>LEADERSHIP TEAM</div><h2 data-animate>คนที่ลงมืออยู่กับโจทย์<br>จริงกับลูกค้าทุกวัน</h2></div>
      <p class="lead" data-animate>ทีมหลักของเราผสมประสบการณ์จากภาคอุตสาหกรรม ที่ปรึกษา และเทคโนโลยี เพื่อให้คำแนะนำที่นำไปใช้ได้จริง</p>
    </div>
    <div class="team geo-team">
      <figure class="person" data-animate><div class="media"><img src="https://cdn.stocksnap.io/img-thumbs/960w/FPQIEQBMPA.jpg" alt="ภาพพอร์ตเทรตของที่ปรึกษาหญิงในชุดทำงาน" width="960" height="640"><span class="credit">ภาพ: Direct Media / StockSnap (CC0 1.0)</span></div><figcaption><strong>นภัสสร วีระชัย</strong><span>Managing Partner · Strategy</span></figcaption></figure>
      <figure class="person" data-animate><div class="media"><img src="https://cdn.stocksnap.io/img-thumbs/960w/XP4FYCFL1N.jpg" alt="ภาพพอร์ตเทรตของที่ปรึกษาหญิงในสำนักงาน" width="960" height="640"><span class="credit">ภาพ: Direct Media / StockSnap (CC0 1.0)</span></div><figcaption><strong>ปิยะดา อรรถกุล</strong><span>Partner · Operations &amp; Data</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-label="ภาพแทนทีมงาน">กภ</div><figcaption><strong>กฤตภาส ตั้งมั่น</strong><span>Partner · People &amp; Change</span></figcaption></figure>
    </div>
  </div>
  ${foot("ทีมผู้บริหาร · ภาพบุคคลตัวอย่างจาก StockSnap", "06")}
</section>

<section class="slide geo-rail-slide">
  ${head("กลุ่มลูกค้า", "Sectors we serve")}
  <div class="content">
    <div class="geo-rail-wrap" data-animate>
      <div class="geo-rail-head">
        <div><div class="eyebrow">CLIENT SECTORS</div><h2>โจทย์ธุรกิจใน<br>5 อุตสาหกรรม</h2></div>
        <p class="lead">เราปรับวิธีทำงานให้เข้ากับข้อจำกัดของแต่ละธุรกิจ ตั้งแต่สายการผลิตไปจนถึงการดูแลผู้ป่วย</p>
      </div>
      <div class="rail geo-rail" aria-label="อุตสาหกรรมที่ให้บริการ">
        <div class="card"><div><div class="geo-sector-no">01</div><h3>Manufacturing</h3><p>เพิ่มผลผลิตและใช้ข้อมูลโรงงานวางแผนธุรกิจ</p></div><span class="ph-icon" data-phosphor-icon="buildings" data-phosphor-weight="bold" aria-hidden="true"></span></div>
        <div class="card"><div><div class="geo-sector-no">02</div><h3>Financial Services</h3><p>ออกแบบบริการใหม่และกระบวนการที่ตอบโจทย์ลูกค้า</p></div><span class="ph-icon" data-phosphor-icon="chart-bar" data-phosphor-weight="bold" aria-hidden="true"></span></div>
        <div class="card"><div><div class="geo-sector-no">03</div><h3>Healthcare</h3><p>ปรับเส้นทางบริการและใช้ข้อมูลเพื่อตัดสินใจอย่างปลอดภัย</p></div><span class="ph-icon" data-phosphor-icon="target" data-phosphor-weight="bold" aria-hidden="true"></span></div>
        <div class="card"><div><div class="geo-sector-no">04</div><h3>Consumer</h3><p>วางกลยุทธ์ตลาดและปรับประสบการณ์ลูกค้าให้ต่อเนื่อง</p></div><span class="ph-icon" data-phosphor-icon="flow-arrow" data-phosphor-weight="bold" aria-hidden="true"></span></div>
        <div class="card"><div><div class="geo-sector-no">05</div><h3>Energy &amp; Green</h3><p>เตรียมโมเดลธุรกิจและการเปลี่ยนผ่านสู่เศรษฐกิจคาร์บอนต่ำ</p></div><span class="ph-icon" data-phosphor-icon="columns" data-phosphor-weight="bold" aria-hidden="true"></span></div>
      </div>
      <div class="geo-rail-hint">ตัวอย่างงานจาก 5 กลุ่มธุรกิจ</div>
    </div>
  </div>
  ${foot("อุตสาหกรรมที่ให้บริการ · ตัวอย่างโครงการ", "07")}
</section>

<section class="slide">
  ${head("เสียงลูกค้า", "Client voice")}
  <div class="content testimonial geo-testimonial">
    <figure class="media circle" data-animate>
      <img src="https://cdn.stocksnap.io/img-thumbs/960w/HXDODYZKFS.jpg" alt="ภาพพอร์ตเทรตของทีมผู้บริหารในสำนักงาน" width="960" height="1440">
    </figure>
    <div>
      <blockquote class="quote" data-words>“การเปลี่ยนผ่านครั้งนี้ไม่ใช่แค่ทำโครงการให้จบ แต่ทำให้ทีมเราเห็นสิ่งที่ต้องทำต่อได้ด้วยตัวเอง”</blockquote>
      <div class="geo-testimonial-meta"><div><strong>ลูกค้าตัวอย่าง · กลุ่มธุรกิจการผลิต</strong><span>ผู้บริหารฝ่ายปฏิบัติการ</span></div><span class="credit">ภาพ: Direct Media / StockSnap (CC0 1.0)</span></div>
    </div>
  </div>
  ${foot("ความคิดเห็นลูกค้าตัวอย่าง · ใช้เพื่อสาธิตสไตล์เท่านั้น", "08")}
</section>

<section class="slide">
  ${head("พื้นที่ให้บริการ", "Our offices")}
  <div class="content geo-map-grid">
    <div class="geo-map-copy">
      <div class="eyebrow" data-animate>WHERE WE WORK</div>
      <h2 data-animate>ใกล้ลูกค้า<br>ในสามฐานธุรกิจสำคัญ</h2>
      <p class="lead" data-animate>ทีมงานเข้าพื้นที่ได้เร็ว และทำงานร่วมกับเครือข่ายผู้เชี่ยวชาญในแต่ละภูมิภาค</p>
      <div class="geo-map-facts">
        <div data-animate><b>BKK</b><span>สำนักงานใหญ่ · Strategy &amp; Data</span></div>
        <div data-animate><b>RYG</b><span>ทีม Operations ในเขตอุตสาหกรรมระยอง</span></div>
        <div data-animate><b>CNX</b><span>ทีมภาคเหนือ · Healthcare &amp; Consumer</span></div>
      </div>
    </div>
    <div class="hotspots geo-map" data-animate aria-label="แผนที่สำนักงานสามแห่ง">
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <defs><pattern id="geoGrid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1"/></pattern><linearGradient id="geoLand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4d4d8"/><stop offset="1" stop-color="#f4a3ab"/></linearGradient></defs>
        <rect width="700" height="440" fill="url(#geoGrid)"/>
        <path d="M258 32 L310 58 L335 102 L327 147 L359 185 L350 226 L388 260 L374 310 L328 342 L303 395 L259 415 L231 376 L206 333 L185 300 L203 258 L181 225 L202 190 L191 153 L221 116 L220 73Z" fill="url(#geoLand)" stroke="#fff" stroke-width="3" opacity=".92"/>
        <path d="M335 102 L407 120 L445 164 L452 216 L432 256 L388 260 L359 185 L327 147Z" fill="rgba(244,163,171,.36)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>
        <path d="M210 195 C310 160 380 205 480 150 M200 285 C300 250 400 315 500 245" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-dasharray="6 8"/>
        <rect x="510" y="64" width="108" height="108" fill="none" stroke="rgba(255,255,255,.2)" transform="rotate(45 564 118)"/>
      </svg>
      <button class="hotspot" style="--x:42%;--y:42%" aria-controls="geo-hs1" aria-label="ดูรายละเอียดสำนักงานกรุงเทพฯ"><span>1</span></button>
      <div class="hs-pop" id="geo-hs1" style="--x:42%;--y:42%" hidden><h3>กรุงเทพฯ · สำนักงานใหญ่</h3><p>ทีม Strategy, Data และ Client Success ทำงานร่วมกันในพื้นที่กลางเมือง</p></div>
      <button class="hotspot" style="--x:55%;--y:57%" aria-controls="geo-hs2" aria-label="ดูรายละเอียดสำนักงานระยอง"><span>2</span></button>
      <div class="hs-pop" id="geo-hs2" style="--x:55%;--y:57%" hidden><h3>ระยอง · Operations hub</h3><p>ทีมหน้างานสำหรับการผลิต โลจิสติกส์ และการเปลี่ยนผ่านอุตสาหกรรม</p></div>
      <button class="hotspot" style="--x:36%;--y:22%" aria-controls="geo-hs3" aria-label="ดูรายละเอียดสำนักงานเชียงใหม่"><span>3</span></button>
      <div class="hs-pop left" id="geo-hs3" style="--x:36%;--y:22%" hidden><h3>เชียงใหม่ · Northern team</h3><p>ทีมที่ดูแลลูกค้าภาคเหนือในธุรกิจสุขภาพและสินค้าอุปโภคบริโภค</p></div>
    </div>
  </div>
  ${foot("เครือข่ายสำนักงาน · กดหมุดเพื่อดูบทบาทของแต่ละพื้นที่", "09")}
</section>

<section class="slide geo-dark">
  ${head("ติดต่อ", "Let’s build forward")}
  <div class="content geo-close">
    <div data-animate>
      <div class="geo-close-label">START A CONVERSATION</div>
      <h2>มองเห็นโอกาส<br>แล้วลงมือให้เป็นจริง</h2>
      <p class="lead">เล่าโจทย์ที่กำลังขวางการเติบโตให้เราฟัง เราจะกลับมาพร้อมกรอบคิดและทีมที่เหมาะกับช่วงเวลาของคุณภายใน 5 วันทำการ</p>
    </div>
    <div class="geo-close-card" data-animate>
      <h3>ติดต่อทีม</h3>
      <ul>
        <li><span class="ph-icon" data-phosphor-icon="buildings" data-phosphor-weight="bold" aria-hidden="true"></span><span>บริษัท โครงสร้าง ร่วมสร้าง จำกัด<br>ชั้น 18 อาคารตัวอย่าง กรุงเทพฯ</span></li>
        <li><span class="ph-icon" data-phosphor-icon="arrow-right" data-phosphor-weight="bold" aria-hidden="true"></span><span>hello@structure-forward.example</span></li>
        <li><span class="ph-icon" data-phosphor-icon="target" data-phosphor-weight="bold" aria-hidden="true"></span><span>โทรศัพท์ 0 2000 7755</span></li>
      </ul>
    </div>
  </div>
  ${foot("บริษัท โครงสร้าง ร่วมสร้าง จำกัด · hello@structure-forward.example", "10")}
</section>
`,
};
