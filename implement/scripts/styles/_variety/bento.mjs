const S = '[data-style="bento"]';
const head = (section, topic) => `<div class="header">
    <div class="brand"><div class="mark"></div><div class="brand-text"><strong>Orbit Workspace</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · Q4 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "bento",
  extends: true,
  category: "product",
  register: "product",
  transition: "zoom",
  routing: {
    useWhen: "A product team briefs stakeholders on quarterly progress, adoption, new capabilities, and the next release",
    fonts: "Geist EN · Noto Sans Thai TH",
    grammar: "asymmetric rounded tiles, layered product surfaces, one warm tinted tile, dashboard fragments, staged UI mockups, zooms into evidence",
    avoid: "equal-size card rows, borders and shadows on every tile, more than two signal tints, decorative UI that hides the product claim",
  },
  credits: "ภาพ: Startup Stock Photos / StockSnap (CC0 1.0) — JBW2PXDOL6",
  css: String.raw`
html${S}{--a1:#2f5bea;--a2:#18181b;--a3:#f97316;--grad:linear-gradient(90deg,#2f5bea,#2f5bea);--bg0:#e9e8e4;--bg1:#fff;--ink:#18181b;--muted:#4f5058;--line:rgba(24,24,27,.12);--glass:#fff;--soft:#efeee9;--on-a1:#fff;--slide-bg:#e9e8e4;--media-r:22px;--person-r:50%;--th-ink:#fff;--sans:"Geist","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:"Geist","Noto Sans Thai","Leelawadee UI",sans-serif}
${S} .bg{background:#0f1014}
${S} .bg::after{display:block;opacity:.2;background-image:radial-gradient(rgba(255,255,255,.35) 1px,transparent 1px);background-size:24px 24px}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:24px 40px 18px;background-color:#e9e8e4;background-image:
  radial-gradient(circle at 9% 7%,rgba(47,91,234,.17),transparent 24%),
  radial-gradient(circle at 92% 82%,rgba(249,115,22,.14),transparent 22%),
  radial-gradient(rgba(24,24,27,.12) 1px,transparent 1.2px);
  background-size:auto,auto,22px 22px;
  background-position:0 0,0 0,0 0}
${S} .slide::before{left:auto;right:-90px;top:-120px;width:330px;height:330px;border-radius:80px;background:linear-gradient(145deg,rgba(47,91,234,.12),rgba(255,255,255,0));transform:rotate(18deg);opacity:1;box-shadow:none}
${S} .slide::after{right:28px;top:38%;bottom:auto;font-size:min(170px,20vh);font-weight:800;letter-spacing:-.06em;color:rgba(24,24,27,.045);-webkit-text-stroke:0}
${S} .slide.bt-cover{background-color:#101116;background-image:
  radial-gradient(circle at 75% 12%,rgba(47,91,234,.54),transparent 34%),
  radial-gradient(circle at 22% 84%,rgba(249,115,22,.2),transparent 28%),
  linear-gradient(135deg,#101116,#171c34 54%,#0c0d13);
  --ink:#fff;--muted:#c4cad8;--hdr-ink:#fff;--hdr-muted:#dfe4ee;--hdr-accent:#93aaff}
${S} .slide.bt-cover::before{right:-12vw;top:-20vh;width:60vw;height:86vh;border-radius:38% 0 0 38%;background:linear-gradient(120deg,rgba(47,91,234,.22),rgba(47,91,234,0));transform:rotate(-8deg)}
${S} .slide.bt-cover::after,.slide.bt-close::after{display:none}
${S} .slide.bt-close{background-color:#111216;background-image:
  radial-gradient(circle at 82% 20%,rgba(47,91,234,.44),transparent 31%),
  radial-gradient(circle at 18% 83%,rgba(249,115,22,.23),transparent 27%),
  linear-gradient(128deg,#111216,#1c2032 58%,#0d0e13);
  --ink:#fff;--muted:#c5cbda;--hdr-ink:#fff;--hdr-muted:#dfe4ee;--hdr-accent:#93aaff}
${S} .slide.bt-cover h1,${S} .slide.bt-cover h2,${S} .slide.bt-cover h3,${S} .slide.bt-cover strong,${S} .slide.bt-close h1,${S} .slide.bt-close h2,${S} .slide.bt-close h3,${S} .slide.bt-close strong{color:#fff}
${S} .slide.bt-cover p,${S} .slide.bt-close p,${S} .slide.bt-close .lead{color:#c5cbda}
${S} .slide.bt-cover .brand-text strong,${S} .slide.bt-close .brand-text strong{color:#fff}
${S} .slide.bt-cover .brand-text span,${S} .slide.bt-close .brand-text span{color:#dfe4ee}
${S} .content{max-width:calc(100vw - 80px);padding-top:8px}
${S} .header{background:rgba(255,255,255,.86);border:1px solid rgba(24,24,27,.12);border-radius:20px;padding:8px 14px 8px 8px;box-shadow:0 8px 20px rgba(20,22,30,.07)}
${S} .bt-cover .header,${S} .bt-close .header{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.18);box-shadow:none}
${S} .header .brand-text strong{color:#18181b;font-weight:600}
${S} .kicker{color:#3e4048;font-weight:600;letter-spacing:.06em;text-transform:none}
${S} .kicker b{color:#234ad9!important;-webkit-text-fill-color:currentColor!important;background:none!important}
${S} .bt-cover .kicker,${S} .bt-close .kicker{color:#eef1f8}
${S} .bt-cover .kicker b,${S} .bt-close .kicker b{color:#aabaff!important}
${S} .mark{width:42px;height:42px;border-radius:13px;background:#18181b;color:#fff;box-shadow:0 7px 14px rgba(20,22,30,.16)}
${S} .bt-cover .mark,${S} .bt-close .mark{background:#2f5bea;box-shadow:0 8px 18px rgba(0,0,0,.2)}
${S} .footer{color:#52545d;font-weight:600;padding:0 6px}
${S} .bt-cover .footer span,${S} .bt-close .footer span{color:#c8cedb}
${S} .bt-cover .footer span:last-child,${S} .bt-close .footer span:last-child{color:#18181b;background:#fff;border-radius:999px;padding:3px 10px}
${S} h1,${S} h2{font-weight:600;letter-spacing:-.045em;color:#18181b}
${S} h1{font-size:clamp(52px,6.4vw,88px);line-height:1.04}
${S} h2{font-size:clamp(34px,4.1vw,56px);line-height:1.12}
${S} h3{color:#18181b;font-weight:600}
${S} .lead{color:#3f3f46}
${S} .eyebrow{color:#234ad9;font-weight:650;letter-spacing:.09em}
${S} .eyebrow::before{width:11px;height:11px;border-radius:3px;background:#f97316}
${S} .grad,${S} .big-number,${S} .quote::before{background:none;color:#2f5bea}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table{background:linear-gradient(145deg,#fff,#f5f4f0);border:1px solid rgba(24,24,27,.1);border-radius:22px;box-shadow:0 12px 28px rgba(22,24,34,.075);backdrop-filter:none}
${S} .card:hover{transform:translateY(-4px);border-color:rgba(47,91,234,.28);box-shadow:0 18px 34px rgba(22,24,34,.11)}
${S} .bt-tint{background:linear-gradient(145deg,#e7ecff,#f9f8f4)!important;border-color:rgba(47,91,234,.28)!important}
${S} .bt-warm{background:linear-gradient(145deg,#fff0e6,#fff9f3)!important;border-color:rgba(249,115,22,.3)!important}
${S} .bt-ink-tile{background:linear-gradient(145deg,#17181d,#252b3d)!important;border-color:rgba(255,255,255,.2)!important;color:#fff!important}
${S} .bt-ink-tile h3,${S} .bt-ink-tile strong,${S} .bt-ink-tile .big-number{color:#fff!important}
${S} .bt-ink-tile p,${S} .bt-ink-tile .stat-label{color:#c7cede!important}
${S} .tag,${S} .pill{border-radius:999px;background:#fff;color:#25262c;border:1px solid rgba(24,24,27,.12);backdrop-filter:none;font-weight:600}
${S} .bt-ink-tile .pill,${S} .bt-cover .pill{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);color:#fff}
${S} .mini-table{--th-ink:#fff;border-collapse:separate;border-spacing:0;overflow:hidden;border-radius:20px}
${S} .mini-table th{background:#18181b;color:#fff;text-transform:none;letter-spacing:.05em}
${S} .mini-table tr:nth-child(even) td{background:rgba(47,91,234,.045)}
${S} .mini-table td{color:#3f4048}
${S} .ring{background:conic-gradient(var(--rc,#2f5bea) calc(var(--p,0)*1%),#e3e4e9 0)}
${S} .ring::before{background:#fff}
${S} .ring span{background:none;color:#18181b;padding:0}
${S} .ring-label{font-size:13.5px;color:#4f5058}
${S} .tabs [role=tablist]{gap:5px;padding:5px;background:rgba(255,255,255,.78);border:1px solid rgba(24,24,27,.1);border-radius:999px;width:max-content;max-width:100%}
${S} .tabs [role=tab]{border-radius:999px;border:0;background:transparent;color:#35363d;font-family:var(--sans);font-weight:600;padding:9px 16px}
${S} .tabs [role=tab][aria-selected=true]{background:#18181b;color:#fff;box-shadow:0 5px 12px rgba(24,24,27,.15)}
${S} .slide.active [data-animate]{animation-name:btTileIn}
${S} .slide.active [data-words] .w{animation-name:btWord}
${S} [data-dir] .slide.active{animation-name:btPage}
@keyframes btTileIn{from{opacity:0;transform:translateY(18px) scale(.965);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes btWord{from{opacity:0;transform:translateY(.32em) scale(.94)}to{opacity:1;transform:none}}
@keyframes btPage{from{opacity:0;transform:scale(.985)}}

/* cover: a real product scene made of active tiles, not a title card */
${S} .bt-cover-grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(470px,.98fr);gap:clamp(32px,4vw,62px);align-items:center}
${S} .bt-cover-copy{display:grid;align-content:center;gap:17px}
${S} .bt-cover-copy h1{max-width:670px;line-height:1.24}
${S} .bt-cover-copy .lead{font-size:19px;line-height:1.55;max-width:620px;color:#d2d7e3}
${S} .bt-release-chip{display:inline-flex;align-items:center;gap:10px;width:max-content;padding:8px 13px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#dfe4ee;font-size:13.5px;font-weight:650}
${S} .bt-release-chip i{width:9px;height:9px;border-radius:3px;background:#f97316;display:block}
${S} .bt-cover-stage{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:170px 130px;gap:11px;transform:perspective(1200px) rotateY(-4deg) rotateX(2deg)}
${S} .bt-stage-tile{position:relative;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.16);background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.04));box-shadow:0 18px 38px rgba(0,0,0,.18);padding:16px}
${S} .bt-stage-main{grid-column:span 3;background:linear-gradient(145deg,#f7f7f4,#e9ecf5);border-color:rgba(255,255,255,.5);color:#18181b}
${S} .bt-stage-main .bt-ui-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:11px;font-size:13.5px;font-weight:700;color:#60636c}
${S} .bt-stage-main .bt-ui-dots{display:flex;gap:5px}
${S} .bt-stage-main .bt-ui-dots i{display:block;width:7px;height:7px;border-radius:50%;background:#c7c9d1}
${S} .bt-stage-main svg{width:100%;height:95px;display:block}
${S} .bt-stage-main .chart .line{stroke:#2f5bea;stroke-width:4}
${S} .bt-stage-main .chart .area{fill:rgba(47,91,234,.14);opacity:1}
${S} .bt-stage-version{grid-column:span 1;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(145deg,#2f5bea,#1c3fb5);color:#fff}
${S} .bt-stage-version>div{display:flex;flex-direction:column;gap:3px}
${S} .bt-stage-version b{display:block;font-size:40px;line-height:1.12;letter-spacing:-.06em;margin-top:6px}
${S} .bt-stage-version{justify-content:center;gap:7px;padding:14px 12px;background:linear-gradient(145deg,#1f4ce0,#12308f)!important}
${S} .bt-stage-version span{font-size:13.5px;line-height:1.3;color:#fff!important}
${S} .bt-stage-photo{grid-column:span 2;padding:0;background:#1a1b21}
${S} .bt-stage-photo img{width:100%;height:100%;object-fit:cover;display:block;opacity:.88}
${S} .bt-stage-photo .credit{font-size:9px;left:8px;bottom:7px;background:rgba(0,0,0,.72)}
${S} .bt-stage-kpi{grid-column:span 2;padding:16px 18px;background:linear-gradient(145deg,#fff0e6,#ffd7bd);color:#18181b;border-color:rgba(249,115,22,.35)}
${S} .bt-stage-kpi b{display:block;font-size:42px;line-height:1;letter-spacing:-.06em;color:#c64c0b}
${S} .bt-stage-kpi span{display:block;font-size:13.5px;line-height:1.4;color:#5e3928;margin-top:7px}
${S} .bt-stage-kpi .bt-mini-bars{display:flex;align-items:flex-end;gap:4px;height:24px;margin-top:9px}
${S} .bt-stage-kpi .bt-mini-bars i{display:block;width:14%;height:var(--h);background:#f97316;border-radius:3px}
${S} .bt-shimmer{position:relative;overflow:hidden}
${S} .bt-shimmer::after{content:"";position:absolute;inset:-40% auto -40% -35%;width:24%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.24),transparent);transform:skewX(-18deg);animation:btShimmer 5s ease-in-out infinite}
@keyframes btShimmer{0%,72%{transform:translateX(0) skewX(-18deg)}88%{transform:translateX(620%) skewX(-18deg)}100%{transform:translateX(620%) skewX(-18deg)}}

/* shared product furniture */
${S} .bt-head{display:flex;justify-content:space-between;align-items:end;gap:28px;margin-bottom:15px}
${S} .bt-head .lead{max-width:520px;margin:0;font-size:15.5px;color:#30323a}
${S} .bt-tile-icon{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#2f5bea;color:#fff;box-shadow:0 7px 16px rgba(47,91,234,.2);margin-bottom:13px}
${S} .bt-tile-icon .ph-icon{width:22px;height:22px}
${S} .bt-tile-icon.warm{background:#f97316;box-shadow:0 7px 16px rgba(249,115,22,.2)}
${S} .bt-tile-icon.ink{background:#18181b;box-shadow:none}

/* kpi bento: mixed tile sizes and one dominant measure */
${S} .bt-kpi{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:12px;min-height:0}
${S} .bt-kpi .card{padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;min-height:0;position:relative;overflow:hidden}
${S} .bt-kpi .card:first-child{grid-column:span 2;background:linear-gradient(145deg,#e8edff,#f9f8f4);border-color:rgba(47,91,234,.28);padding:18px 20px 16px}
${S} .bt-kpi .card:nth-child(2){grid-column:span 2;background:linear-gradient(145deg,#18181b,#252a3b);color:#fff;border-color:rgba(255,255,255,.15)}
${S} .bt-kpi .card:nth-child(2) h3,${S} .bt-kpi .card:nth-child(2) .big-number,${S} .bt-kpi .card:nth-child(2) strong{color:#fff}
${S} .bt-kpi .card:nth-child(2) p,${S} .bt-kpi .card:nth-child(2) .stat-label{color:#c5ccdc}
${S} .bt-kpi .card:nth-child(3),${S} .bt-kpi .card:nth-child(4){grid-column:span 1}
${S} .bt-kpi .card:nth-child(5){grid-column:span 2}
${S} .bt-kpi .big-number{font-size:clamp(40px,4.2vw,62px);line-height:1.12;letter-spacing:-.06em;margin-top:8px}
${S} .bt-kpi .card:first-child .bt-tile-icon,${S} .bt-kpi .card:nth-child(2) .bt-tile-icon,${S} .bt-kpi .card:nth-child(5) .bt-tile-icon{position:absolute;right:18px;top:16px;margin:0}
${S} .bt-kpi .card:first-child .big-number{font-size:clamp(50px,5.2vw,72px);line-height:1.05;margin-top:16px}
${S} .bt-kpi .stat-label{font-size:13.5px;line-height:1.45}
${S} .bt-kpi h3{font-size:17px;margin-bottom:2px}
${S} .bt-kpi .card p{font-size:15px;line-height:1.4;margin-top:3px}
${S} .bt-spark{display:flex;align-items:flex-end;gap:4px;height:24px;margin-top:6px}
${S} .bt-spark i{display:block;width:7%;height:var(--h);border-radius:3px 3px 0 0;background:#9db2f7}
${S} .bt-kpi .card:first-child .bt-spark{display:none}
${S} .bt-kpi .card:first-child .bt-spark i{background:#2f5bea}
${S} .bt-kpi .card:nth-child(2) .bt-spark i{background:#738cf0}

/* chart tile */
${S} .bt-chart-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(265px,.45fr);gap:14px;align-items:stretch}
${S} .bt-chart-tile{padding:21px 24px 16px;border-radius:24px;background:linear-gradient(145deg,#f8f8f5,#eef0f5);border:1px solid rgba(24,24,27,.1);box-shadow:0 16px 32px rgba(22,24,34,.08);display:flex;flex-direction:column}
${S} .bt-chart-tile .chart{height:260px;margin-top:10px}
${S} .bt-chart-tile .chart .line{stroke:#2f5bea;stroke-width:4}
${S} .bt-chart-tile .chart .area{fill:rgba(47,91,234,.16);opacity:1}
${S} .bt-chart-title{display:flex;justify-content:space-between;align-items:start;gap:20px}
${S} .bt-chart-title h3{font-size:20px;margin:0}
${S} .bt-chart-title b{font-size:38px;line-height:1;letter-spacing:-.05em;color:#2f5bea}
${S} .bt-chart-title span{font-size:13.5px;color:#5b5d66;display:block;margin-top:4px}
${S} .bt-legend{display:flex;gap:18px;font-size:13.5px;color:#4d4f58;margin-top:2px}
${S} .bt-legend span{display:flex;align-items:center;gap:7px}
${S} .bt-legend i{display:block;width:22px;height:3px;border-radius:2px;background:#2f5bea}
${S} .bt-legend span:last-child i{background:#f97316}
${S} .bt-insight-stack{display:grid;grid-template-rows:1fr 1fr;gap:12px}
${S} .bt-insight{padding:19px;border-radius:22px;background:linear-gradient(145deg,#fff,#f4f3ef);border:1px solid rgba(24,24,27,.1);box-shadow:0 12px 24px rgba(22,24,34,.065);display:flex;flex-direction:column;justify-content:space-between}
${S} .bt-insight b{display:block;font-size:42px;line-height:1;letter-spacing:-.05em;color:#2f5bea}
${S} .bt-insight.warm b{color:#c64c0b}
${S} .bt-insight span{font-size:13.5px;line-height:1.45;color:#4f5058}

/* platform tabs and feature tiles */
${S} .bt-platform{margin-top:2px}
${S} .bt-feature-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;min-height:300px}
${S} .bt-feature{position:relative;padding:21px 21px 18px;border-radius:24px;background:linear-gradient(145deg,#fff,#f3f2ee);border:1px solid rgba(24,24,27,.1);box-shadow:0 14px 28px rgba(22,24,34,.07);overflow:hidden}
${S} .bt-feature:nth-child(2){background:linear-gradient(145deg,#e8edff,#f8f8f5);border-color:rgba(47,91,234,.25)}
${S} .bt-feature:nth-child(3){background:linear-gradient(145deg,#fff0e6,#fff9f3);border-color:rgba(249,115,22,.24)}
${S} .bt-feature h3{font-size:21px;line-height:1.35;margin:18px 0 8px;max-width:320px}
${S} .bt-feature p{font-size:15px;line-height:1.5;color:#50515a;max-width:360px}
${S} .bt-ui-mini{margin-top:20px;padding:12px;border-radius:15px;background:rgba(255,255,255,.75);border:1px solid rgba(24,24,27,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}
${S} .bt-ui-mini .barline{height:8px;border-radius:999px;background:#d9dce6;margin:6px 0}
${S} .bt-ui-mini .barline.b1{width:72%;background:#2f5bea}
${S} .bt-ui-mini .barline.b2{width:48%;background:#a9b8ed}
${S} .bt-ui-mini .barline.b3{width:62%;background:#d4d8e2}
${S} .bt-ui-mini .chiprow{display:flex;gap:5px;margin-top:11px}
${S} .bt-ui-mini .chiprow i{display:block;height:18px;border-radius:6px;background:#eef0f4;flex:1}
${S} .bt-ui-mini .chiprow i:first-child{background:#f97316;flex:.7}
${S} .bt-tab-panel{animation:btPanel .35s ease both}
@keyframes btPanel{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

/* release timeline with fragments */
${S} .bt-release-board{position:relative;padding:22px 24px 23px;border-radius:26px;background:linear-gradient(130deg,#16171c,#252b3f);color:#fff;box-shadow:0 18px 36px rgba(15,16,22,.2);overflow:hidden}
${S} .bt-release-board::before{content:"RELEASE";position:absolute;right:-14px;top:-24px;font-size:74px;font-weight:800;letter-spacing:-.08em;color:rgba(255,255,255,.035)}
${S} .bt-release-board .timeline{position:relative;z-index:1;padding-top:38px;gap:12px}
${S} .bt-release-board .timeline::before{background:#f97316;height:3px}
${S} .bt-release-board .timeline li{padding:14px 14px 12px;border-radius:15px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)}
${S} .bt-release-board .timeline li::before{top:-37px;width:16px;height:16px;border-radius:5px;background:#16171c;border-color:#f97316}
${S} .bt-release-board .timeline time{color:#ffb78d;font-size:24px}
${S} .bt-release-board .timeline strong{color:#fff;font-size:16px;margin-top:2px}
${S} .bt-release-board .timeline span{color:#d7dce8;font-size:13.5px;line-height:1.45}
${S} .bt-release-title{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:10px;position:relative;z-index:1}
${S} .bt-release-title h2{color:#fff;margin:0}
${S} .bt-release-title p{font-size:15px;line-height:1.45;color:#c8cede;max-width:310px;margin:0}

/* adoption rings */
${S} .bt-ring-layout{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:14px;align-items:stretch}
${S} .bt-ring-board{padding:22px;border-radius:26px;background:linear-gradient(145deg,#fff,#f2f1ed);border:1px solid rgba(24,24,27,.1);box-shadow:0 16px 32px rgba(22,24,34,.075);display:grid;grid-template-columns:1.18fr 1fr 1fr;gap:12px;align-items:center}
${S} .bt-ring-board .ring{width:clamp(120px,12vw,164px)}
${S} .bt-ring-board>div:nth-child(2) .ring{width:104px;--rc:#f97316}
${S} .bt-ring-board>div:nth-child(3) .ring{width:104px;--rc:#18181b}
${S} .bt-ring-board .ring span{font-size:20px}
${S} .bt-ring-board .ring-label{font-size:13.5px;line-height:1.45;max-width:150px;margin:10px auto 0}
${S} .bt-adoption-copy{padding:23px;border-radius:26px;background:linear-gradient(145deg,#e8edff,#f9f8f5);border:1px solid rgba(47,91,234,.25);box-shadow:0 16px 32px rgba(22,24,34,.07);display:flex;flex-direction:column;justify-content:space-between}
${S} .bt-adoption-copy h3{font-size:27px;line-height:1.3;max-width:460px;margin-bottom:12px}
${S} .bt-adoption-copy p{font-size:15px;line-height:1.55;color:#4f5058}
${S} .bt-adoption-proof{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}
${S} .bt-adoption-proof div{padding:12px 10px;border-radius:13px;background:rgba(255,255,255,.72);border:1px solid rgba(47,91,234,.14)}
${S} .bt-adoption-proof b{display:block;font-size:20px;line-height:1.1;color:#2f5bea;margin-bottom:4px}
${S} .bt-adoption-proof span{font-size:13.5px;line-height:1.4;color:#4f5058}

/* before / after: two product interfaces in one draggable frame */
${S} .bt-ba-layout{display:grid;grid-template-columns:minmax(0,.55fr) minmax(0,1.45fr);gap:20px;align-items:center}
${S} .bt-ba-copy h2{max-width:470px}
${S} .bt-ba-copy .lead{color:#25252c!important;font-size:15.5px;max-width:430px}
${S} .bt-ba-points{display:grid;gap:9px;margin-top:18px}
${S} .bt-ba-points div{display:grid;grid-template-columns:auto 1fr;gap:10px;padding:10px 12px;border-radius:13px;background:linear-gradient(145deg,#fff,#f4f3ef);border:1px solid rgba(24,24,27,.08);font-size:13.5px;line-height:1.45;color:#444650}
${S} .bt-ba-points b{color:#2f5bea}
${S} .bt-ba{--ar:16/9.8;border-radius:24px;border:1px solid rgba(24,24,27,.14);box-shadow:0 18px 36px rgba(22,24,34,.13);background:#e9ebf2;aspect-ratio:16/9.8}
${S} .bt-ba .ba-pane svg{width:100%;height:100%;display:block}
${S} .bt-ba .ba-label{border-radius:999px;font-size:13.5px;font-weight:600;padding:5px 11px;background:rgba(17,18,22,.76)}
${S} .bt-ba::after{width:2px;background:#fff;box-shadow:0 0 0 4px rgba(47,91,234,.18)}
${S} .bt-ba-caption{display:flex;justify-content:space-between;gap:18px;margin-top:11px;font-size:13.5px;color:#50515a}

/* roadmap table */
${S} .bt-roadmap{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(245px,.65fr);gap:14px;align-items:stretch}
${S} .bt-roadmap-table{padding:16px;border-radius:24px;background:linear-gradient(145deg,#fff,#f3f2ee);border:1px solid rgba(24,24,27,.1);box-shadow:0 16px 32px rgba(22,24,34,.075);display:flex;flex-direction:column;justify-content:center}
${S} .bt-roadmap-table .mini-table{border:0;box-shadow:none}
${S} .bt-roadmap-side{display:grid;grid-template-rows:1fr 1fr;gap:12px}
${S} .bt-roadmap-stat{padding:20px;border-radius:22px;background:linear-gradient(145deg,#e8edff,#faf9f6);border:1px solid rgba(47,91,234,.2);display:flex;flex-direction:column;justify-content:space-between}
${S} .bt-roadmap-stat.warm{background:linear-gradient(145deg,#fff0e6,#fffaf5);border-color:rgba(249,115,22,.25)}
${S} .bt-roadmap-stat b{font-size:46px;line-height:1.15;letter-spacing:-.06em;color:#2f5bea;margin-bottom:8px}
${S} .bt-roadmap-stat.warm b{color:#c64c0b}
${S} .bt-roadmap-stat span{font-size:13.5px;line-height:1.45;color:#4f5058}
${S} .status{font-size:13.5px}
${S} .status::before{width:8px;height:8px}

/* closing */
${S} .bt-close-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(390px,.95fr);gap:clamp(32px,4vw,60px);align-items:center}
${S} .bt-close-copy h2{color:#fff;font-size:clamp(48px,6.1vw,84px);line-height:1.06;max-width:720px;margin-bottom:16px}
${S} .bt-close-copy .lead{color:#c9cfdd;max-width:660px;font-size:18px}
${S} .bt-next-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
${S} .bt-next-tile{min-height:150px;padding:20px;border-radius:23px;background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.16);box-shadow:0 16px 30px rgba(0,0,0,.16);display:flex;flex-direction:column;justify-content:space-between}
${S} .bt-next-tile b{color:#fff;font-size:34px;line-height:1;letter-spacing:-.05em}
${S} .bt-next-tile span{font-size:13.5px;line-height:1.45;color:#c9cfdd}
${S} .bt-next-tile.warm{background:linear-gradient(145deg,#ffe2d0,#ffc7a5);border-color:rgba(255,255,255,.25)}
${S} .bt-next-tile.warm b,${S} .bt-next-tile.warm span{color:#4a1d00!important}
${S} .bt-next-tile.blue span{color:#fff!important}
${S} .bt-next-tile span{font-size:13.5px}
${S} .bt-next-tile.blue{background:linear-gradient(145deg,#1237a8,#0d2879);border-color:rgba(255,255,255,.25)}

@media(max-width:1000px){
  ${S} .content{max-width:100%}
  ${S} .bt-cover-grid,${S} .bt-chart-layout,${S} .bt-ring-layout,${S} .bt-ba-layout,${S} .bt-roadmap,${S} .bt-close-grid{grid-template-columns:1fr}
  ${S} .bt-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .bt-kpi .card:first-child{grid-column:span 2}
  ${S} .bt-kpi .card:nth-child(2){grid-column:span 2}
  ${S} .bt-kpi .card:nth-child(5){grid-column:span 2}
  ${S} .bt-feature-row{grid-template-columns:1fr}
  ${S} .bt-feature-row .bt-feature{min-height:200px}
  ${S} .bt-ring-board{grid-template-columns:1.18fr 1fr 1fr}
  ${S} .bt-next-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:20px 18px 18px}
  ${S} .slide::before,${S} .slide::after{display:none}
  ${S} .header{background:#fff!important;border:1px solid rgba(24,24,27,.12)!important;box-shadow:0 7px 18px rgba(20,22,30,.07)!important}
  ${S} .bt-cover .header,${S} .bt-close .header{background:rgba(15,16,22,.88)!important;border-color:rgba(255,255,255,.18)!important}
  ${S} .bt-cover .brand-text strong,${S} .bt-close .brand-text strong{color:#fff!important}
  ${S} .bt-cover .brand-text span,${S} .bt-close .brand-text span{color:#dfe4ee!important}
  ${S} .bt-cover .kicker,${S} .bt-close .kicker{color:#eef1f8!important}
  ${S} .bt-cover .kicker b,${S} .bt-close .kicker b{color:#aabaff!important}
  ${S} .bt-cover .footer span,${S} .bt-close .footer span{background:#fff!important;color:#18181b!important;padding:3px 8px;border-radius:999px}
  ${S} .bt-cover .footer,${S} .bt-close .footer{--ink:#18181b;--muted:#46536a}
  ${S} .bt-cover .footer span:last-child,${S} .bt-close .footer span:last-child{color:#18181b!important;background:#fff!important}
  ${S} .bt-cover-grid,${S} .bt-kpi,${S} .bt-feature-row,${S} .bt-ring-board,${S} .bt-ba-layout,${S} .bt-roadmap,${S} .bt-close-grid,${S} .bt-next-grid{grid-template-columns:1fr!important}
  ${S} .bt-cover-stage{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:150px 120px 110px;transform:none}
  ${S} .bt-stage-main{grid-column:span 2}
  ${S} .bt-stage-version{grid-column:span 1}
  ${S} .bt-stage-photo{grid-column:span 1}
  ${S} .bt-stage-kpi{grid-column:span 2}
  ${S} .bt-kpi .card{grid-column:auto!important;grid-row:auto!important;min-height:150px}
  ${S} .bt-feature-row .bt-feature{min-height:0}
  ${S} .bt-ring-board{grid-template-columns:1fr!important;text-align:center}
  ${S} .bt-ring-board>div{display:grid;justify-items:center}
  ${S} .bt-ring-board .ring{width:132px}
  ${S} .bt-ba{aspect-ratio:1.24}
  ${S} .bt-ba-caption{display:grid}
  ${S} .bt-next-grid{grid-template-columns:1fr!important}
  ${S} .bt-next-tile{min-height:120px}
}
@media print{${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active bt-cover">
  ${head("Quarterly product update", "Product · Q4")}
  <div class="content bt-cover-grid">
    <div class="bt-cover-copy">
      <div class="bt-release-chip" data-animate><i></i>Orbit Workspace v4.0 · ปล่อยแล้ววันนี้</div>
      <h1 data-words>ทุกทีมเห็นงาน<br>ในหน้าเดียว</h1>
      <p class="lead" data-animate>อัปเดตไตรมาสนี้รวมงาน ความร่วมมือ และ automation ไว้ใน workspace เดียว แดชบอร์ดผู้บริหารอ่านสถานะได้ในไม่กี่วินาที</p>
      <div class="tags" data-animate><span class="tag">32 releases</span><span class="tag">3 platform surfaces</span><span class="tag">4.8x faster follow-up</span></div>
    </div>
    <div class="bt-cover-stage" data-animate>
      <div class="bt-stage-tile bt-stage-main"><div class="bt-ui-bar"><span>Team pulse · ภาพรวมไตรมาส</span><span class="bt-ui-dots"><i></i><i></i><i></i></span></div><svg class="chart" viewBox="0 0 500 120" aria-hidden="true"><path class="area" d="M10 94 L78 90 L146 76 L214 78 L282 56 L350 48 L418 30 L488 20 L488 116 L10 116Z"/><path class="line" pathLength="1" d="M10 94 L78 90 L146 76 L214 78 L282 56 L350 48 L418 30 L488 20"/></svg></div>
      <div class="bt-stage-tile bt-stage-version bt-shimmer"><span>LATEST</span><div><b>v4.0</b><span>Ship-quality,<br>not slide-only.</span></div></div>
      <div class="bt-stage-tile bt-stage-photo"><img src="https://cdn.stocksnap.io/img-thumbs/960w/JBW2PXDOL6.jpg" alt="ทีมงานกำลังประชุมและใช้แล็ปท็อปในสำนักงาน" width="960" height="640"><span class="credit">ภาพ: Startup Stock Photos / StockSnap (CC0 1.0)</span></div>
      <div class="bt-stage-tile bt-stage-kpi"><b>28.4k</b><span>ทีมที่ active ในไตรมาสนี้</span><div class="bt-mini-bars" aria-hidden="true"><i style="--h:38%"></i><i style="--h:52%"></i><i style="--h:64%"></i><i style="--h:78%"></i><i style="--h:92%"></i></div></div>
    </div>
  </div>
  ${foot("Orbit Workspace · quarterly stakeholder update", "01")}
</section>

<section class="slide">
  ${head("KPI overview", "ผลลัพธ์ไตรมาส")}
  <div class="content">
    <div class="bt-head">
      <div><div class="eyebrow" data-animate>QUARTER AT A GLANCE</div><h2 data-animate>การเติบโตมาจาก<br>การใช้งานจริง</h2></div>
      <p class="lead" data-animate>ตัวชี้วัดหลักเพิ่มขึ้นทั้งการกลับมาใช้งาน ความร่วมมือ และการสร้างงานใหม่ โดยไม่ต้องแลกกับคุณภาพของ experience</p>
    </div>
    <div class="bento bt-kpi">
      <div class="card" data-animate><div><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="chart-bar" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Active teams</h3><div class="big-number"><span data-count="28.4" data-dec="1">28.4</span>k</div><div class="stat-label">ทีมที่ active รายเดือน · <strong>+22% QoQ</strong></div></div><div class="bt-spark" aria-hidden="true"><i style="--h:38%"></i><i style="--h:49%"></i><i style="--h:58%"></i><i style="--h:64%"></i><i style="--h:76%"></i><i style="--h:84%"></i><i style="--h:100%"></i></div></div>
      <div class="card" data-animate><div><div class="bt-tile-icon ink"><span class="ph-icon" data-phosphor-icon="columns" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Weekly collaborative sessions</h3><div class="big-number"><span data-count="162">162</span>k</div><p>ครั้งต่อสัปดาห์ เพิ่มขึ้น 31% จากไตรมาสก่อน</p></div><div class="bt-spark" aria-hidden="true"><i style="--h:34%"></i><i style="--h:47%"></i><i style="--h:62%"></i><i style="--h:72%"></i><i style="--h:88%"></i><i style="--h:100%"></i></div></div>
      <div class="card bt-tint" data-animate><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="arrows-out-cardinal" data-phosphor-weight="regular" aria-hidden="true"></span></div><div><div class="big-number">4.8×</div><div class="stat-label">เร็วขึ้นในการติดตามงาน<br>จาก automation ที่เปิดใช้</div></div></div>
      <div class="card bt-warm" data-animate><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="chart-donut" data-phosphor-weight="regular" aria-hidden="true"></span></div><div><div class="big-number">74%</div><div class="stat-label">ของทีมกลับมาใช้งาน<br>อย่างน้อยสัปดาห์ละครั้ง</div></div></div>
      <div class="card" data-animate><div><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="target" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>สร้างโปรเจกต์ที่สอง</h3><div class="big-number">61%</div><p>ของทีมใหม่สร้างงานต่อเนื่องภายใน 30 วัน</p></div></div>
    </div>
  </div>
  ${foot("KPI overview · ข้อมูลตัวอย่างสำหรับ stakeholder update", "02")}
</section>

<section class="slide">
  ${head("Demand signal", "การเติบโตของผู้ใช้")}
  <div class="content bt-chart-layout">
    <div class="bt-chart-tile" data-animate>
      <div class="bt-chart-title"><div><h3>การใช้งานรายสัปดาห์</h3><div class="bt-legend"><span><i></i>Active teams</span><span><i></i>งานที่ปิดแล้ว</span></div></div><div style="text-align:right"><b>+22%</b><span>QoQ growth</span></div></div>
      <svg class="chart" viewBox="0 0 720 260" role="img" aria-label="กราฟการใช้งานรายสัปดาห์เพิ่มขึ้นต่อเนื่องจาก 14,000 ทีมเป็น 28,400 ทีม">
        <g stroke="rgba(24,24,27,.12)" stroke-width="1"><line x1="25" y1="45" x2="695" y2="45"/><line x1="25" y1="105" x2="695" y2="105"/><line x1="25" y1="165" x2="695" y2="165"/><line x1="25" y1="225" x2="695" y2="225"/></g>
        <path class="area" d="M25 196 L118 184 L211 170 L304 153 L397 118 L490 94 L583 72 L676 42 L676 225 L25 225Z"/>
        <path class="line" pathLength="1" d="M25 196 L118 184 L211 170 L304 153 L397 118 L490 94 L583 72 L676 42"/>
        <g fill="#fff" stroke="#2f5bea" stroke-width="3"><circle cx="25" cy="196" r="5"/><circle cx="118" cy="184" r="5"/><circle cx="211" cy="170" r="5"/><circle cx="304" cy="153" r="5"/><circle cx="397" cy="118" r="5"/><circle cx="490" cy="94" r="5"/><circle cx="583" cy="72" r="5"/><circle cx="676" cy="42" r="6"/></g>
      </svg>
    </div>
    <div class="bt-insight-stack">
      <div class="bt-insight" data-animate><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="chart-line-up" data-phosphor-weight="regular" aria-hidden="true"></span></div><div><b>2.2×</b><span>งานที่ปิดต่อสัปดาห์<br>เทียบกับช่วงเปิดตัว</span></div></div>
      <div class="bt-insight warm" data-animate><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="squares-four" data-phosphor-weight="regular" aria-hidden="true"></span></div><div><b>3.1</b><span>average workspaces<br>ต่อองค์กร</span></div></div>
    </div>
  </div>
  ${foot("Demand signal · ข้อมูลสรุปจาก production dashboard", "03")}
</section>

<section class="slide">
  ${head("Feature spotlight", "โดยแพลตฟอร์ม")}
  <div class="content bt-platform tabs">
    <div class="bt-head">
      <div><div class="eyebrow" data-animate>NEW IN v4.0</div><h2 data-animate>ฟีเจอร์ที่ทำให้งาน<br>เดินต่อได้ทุกที่</h2></div>
      <p class="lead" data-animate>เลือกดูตาม surface ที่ทีมของคุณใช้มากที่สุด แต่ละแพลตฟอร์มใช้ข้อมูลและสิทธิ์ชุดเดียวกัน</p>
    </div>
    <div role="tablist" aria-label="เลือกแพลตฟอร์ม">
      <button role="tab" id="bt-t1" aria-controls="bt-p1" aria-selected="true">Web</button>
      <button role="tab" id="bt-t2" aria-controls="bt-p2">Mobile</button>
      <button role="tab" id="bt-t3" aria-controls="bt-p3">Integrations</button>
    </div>
    <div role="tabpanel" id="bt-p1" aria-labelledby="bt-t1" class="bt-feature-row">
      <article class="bt-feature" data-animate><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="columns" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Command Center</h3><p>รวมงานทุกโปรเจกต์ในมุมมองเดียว พร้อมตัวกรองตามเจ้าของและ deadline</p><div class="bt-ui-mini"><div class="barline b1"></div><div class="barline b2"></div><div class="barline b3"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature" data-animate><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="squares-four" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Split View</h3><p>เปิดรายละเอียดงานและเอกสารเทียบกันได้โดยไม่ต้องสลับหน้าจอ</p><div class="bt-ui-mini"><div class="barline b1" style="width:42%"></div><div class="barline b3" style="width:86%"></div><div class="barline b2" style="width:58%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature" data-animate><div class="bt-tile-icon ink"><span class="ph-icon" data-phosphor-icon="flow-arrow" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Batch Actions</h3><p>ย้ายมอบหมาย หรือเปลี่ยนสถานะงานหลายรายการได้ในครั้งเดียว</p><div class="bt-ui-mini"><div class="barline b3"></div><div class="barline b1" style="width:64%"></div><div class="barline b2" style="width:36%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
    </div>
    <div role="tabpanel" id="bt-p2" aria-labelledby="bt-t2" class="bt-feature-row" hidden>
      <article class="bt-feature"><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="chart-line-up" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Glanceable Updates</h3><p>เห็นสถานะสำคัญและสิ่งที่ต้องตัดสินใจได้จากการเปิดแอปครั้งแรก</p><div class="bt-ui-mini"><div class="barline b1"></div><div class="barline b3" style="width:82%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature"><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="sparkle" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Voice Notes</h3><p>อัดเสียงสรุปงานหรือ feedback แล้วแนบเข้ากับ task ได้ทันที</p><div class="bt-ui-mini"><div class="barline b2" style="width:70%"></div><div class="barline b3" style="width:92%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature"><div class="bt-tile-icon ink"><span class="ph-icon" data-phosphor-icon="arrow-right" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Approvals on the go</h3><p>อนุมัติคำขอสำคัญจากมือถือ พร้อมประวัติการตัดสินใจที่ตรวจสอบได้</p><div class="bt-ui-mini"><div class="barline b1" style="width:58%"></div><div class="barline b3" style="width:84%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
    </div>
    <div role="tabpanel" id="bt-p3" aria-labelledby="bt-t3" class="bt-feature-row" hidden>
      <article class="bt-feature"><div class="bt-tile-icon"><span class="ph-icon" data-phosphor-icon="columns" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Two-way Sync</h3><p>เชื่อมงานกับระบบลูกค้าและอัปเดตสถานะกลับโดยไม่ต้องคัดลอกซ้ำ</p><div class="bt-ui-mini"><div class="barline b1"></div><div class="barline b2" style="width:54%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature"><div class="bt-tile-icon warm"><span class="ph-icon" data-phosphor-icon="flow-arrow" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Webhooks</h3><p>ส่ง event สำคัญไปยัง Slack, CRM หรือระบบภายในได้แบบ real time</p><div class="bt-ui-mini"><div class="barline b3"></div><div class="barline b1" style="width:66%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
      <article class="bt-feature"><div class="bt-tile-icon ink"><span class="ph-icon" data-phosphor-icon="target" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>Audit Log</h3><p>ทุกการเปลี่ยนแปลงมีบันทึกผู้ทำ เวลา และเหตุผลที่ตรวจสอบย้อนหลังได้</p><div class="bt-ui-mini"><div class="barline b2" style="width:42%"></div><div class="barline b3" style="width:90%"></div><div class="chiprow"><i></i><i></i><i></i></div></div></article>
    </div>
  </div>
  ${foot("Feature spotlight · เลือกแท็บเพื่อดูตามแพลตฟอร์ม", "04")}
</section>

<section class="slide">
  ${head("Release timeline", "ส่งอะไรไปแล้ว")}
  <div class="content bt-release-board">
    <div class="bt-release-title"><h2>สี่ไตรมาส<br>ที่ประกอบเป็น v4.0</h2><p>จากรุ่นทดสอบไตรมาสแรกสู่การเปิดใช้งานรุ่นเต็ม</p></div>
    <ol class="timeline">
      <li data-step="1"><time>Q1</time><strong>Foundations</strong><span>สิทธิ์และ workspace model ใหม่<br>พร้อม migration tool</span></li>
      <li data-step="2"><time>Q2</time><strong>Collaboration</strong><span>split view, comments และ shared views</span></li>
      <li data-step="3"><time>Q3</time><strong>Automation</strong><span>rules, templates และ batch actions</span></li>
      <li data-step="4"><time>Q4</time><strong>Analytics</strong><span>team pulse, adoption dashboard และ exports</span></li>
    </ol>
  </div>
  ${foot("กำหนดการเปิดตัวรุ่น 4.0", "05")}
</section>

<section class="slide">
  ${head("Adoption", "การยอมรับของผู้ใช้")}
  <div class="content bt-ring-layout">
    <div class="bt-ring-board" data-animate>
      <div><div class="ring" data-ring="74"><span><b data-count="74">74</b>%</span></div><div class="ring-label">กลับมาใช้งานทุกสัปดาห์</div></div>
      <div><div class="ring" data-ring="61"><span><b data-count="61">61</b>%</span></div><div class="ring-label">สร้างโปรเจกต์ที่สอง</div></div>
      <div><div class="ring" data-ring="43"><span><b data-count="43">43</b>%</span></div><div class="ring-label">ใช้ automation เป็นประจำ</div></div>
    </div>
    <div class="bt-adoption-copy" data-animate>
      <div><div class="eyebrow">HABIT LOOPS</div><h3>ผู้ใช้กลับมาเพราะงานเสร็จเร็วขึ้น ไม่ใช่เพราะ notification มากขึ้น</h3><p>ทีมที่ใช้ template อย่างน้อยหนึ่งครั้งมีอัตราการสร้างโปรเจกต์ต่อเนื่องสูงกว่าทีมอื่นชัดเจน</p></div>
      <div class="bt-adoption-proof"><div><b>+18 pt</b><span>retention ของทีมที่เริ่มจาก template</span></div><div><b>2.7×</b><span>การใช้งาน automation ในเดือนที่สอง</span></div><div><b>31k</b><span>งานที่ปิดผ่าน mobile flow</span></div></div>
    </div>
  </div>
  ${foot("Adoption · ข้อมูลตัวอย่างจาก cohort dashboard", "06")}
</section>

<section class="slide">
  ${head("Redesigned screen", "Before / after")}
  <div class="content bt-ba-layout">
    <div class="bt-ba-copy">
      <div class="eyebrow" data-animate>WORKSPACE HOME</div>
      <h2 data-animate>ลดความหนาแน่น<br>โดยไม่ซ่อนข้อมูลสำคัญ</h2>
      <p class="lead" data-animate>หน้าแรกแสดงงานเร่งด่วนไว้ด้านบน เว้นระยะให้สแกนรายการได้ง่าย และแสดงรายละเอียดเมื่อเปิดงานนั้น</p>
      <div class="bt-ba-points"><div data-animate><b>01</b><span>สรุปที่ต้องตัดสินใจก่อนรายการงานทั้งหมด</span></div><div data-animate><b>02</b><span>แยกประวัติกิจกรรมออกจากงานที่รอดำเนินการ</span></div><div data-animate><b>03</b><span>ใช้สีเดียวเป็นสัญญาณ ไม่ใช้ทุกสีพร้อมกัน</span></div></div>
    </div>
    <div>
      <div class="ba bt-ba" data-label="เปรียบเทียบหน้าแรกก่อนและหลังปรับโฉม" data-animate>
        <div class="ba-pane" aria-hidden="true"><svg viewBox="0 0 760 466"><rect width="760" height="466" fill="#ecebe7"/><rect x="20" y="18" width="720" height="42" rx="12" fill="#fff"/><rect x="20" y="76" width="180" height="370" rx="16" fill="#deddd8"/><rect x="216" y="76" width="244" height="170" rx="16" fill="#fff"/><rect x="476" y="76" width="264" height="170" rx="16" fill="#fff"/><rect x="216" y="262" width="524" height="60" rx="12" fill="#fff"/><rect x="216" y="338" width="524" height="40" rx="10" fill="#fff"/><rect x="216" y="394" width="524" height="40" rx="10" fill="#fff"/><g fill="#c8c7c2"><rect x="36" y="104" width="112" height="10" rx="5"/><rect x="36" y="128" width="146" height="10" rx="5"/><rect x="36" y="152" width="96" height="10" rx="5"/><rect x="238" y="104" width="150" height="12" rx="6"/><rect x="238" y="128" width="180" height="10" rx="6"/><rect x="500" y="104" width="95" height="12" rx="6"/><rect x="500" y="128" width="140" height="10" rx="6"/><rect x="238" y="288" width="320" height="10" rx="5"/><rect x="238" y="354" width="410" height="10" rx="5"/></g><rect x="36" y="372" width="128" height="40" rx="10" fill="#2f5bea" opacity=".45"/></svg></div>
        <div class="ba-pane" aria-hidden="true"><svg viewBox="0 0 760 466"><defs><linearGradient id="btAfter" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f8ff"/><stop offset="1" stop-color="#ebefff"/></linearGradient></defs><rect width="760" height="466" fill="url(#btAfter)"/><rect x="20" y="18" width="720" height="42" rx="12" fill="#fff"/><rect x="20" y="76" width="176" height="370" rx="18" fill="#18181b"/><rect x="212" y="76" width="316" height="196" rx="18" fill="#fff"/><rect x="544" y="76" width="196" height="92" rx="18" fill="#2f5bea"/><rect x="544" y="180" width="196" height="92" rx="18" fill="#fff"/><rect x="212" y="288" width="528" height="158" rx="18" fill="#fff"/><g fill="#c7ccda"><rect x="36" y="104" width="108" height="10" rx="5"/><rect x="36" y="128" width="140" height="10" rx="5"/><rect x="36" y="152" width="88" height="10" rx="5"/><rect x="232" y="102" width="160" height="14" rx="7"/><rect x="232" y="128" width="220" height="10" rx="5"/><rect x="232" y="151" width="196" height="10" rx="5"/><rect x="232" y="316" width="206" height="12" rx="6"/><rect x="232" y="342" width="380" height="10" rx="5"/><rect x="232" y="366" width="330" height="10" rx="5"/><rect x="562" y="105" width="72" height="10" rx="5"/><rect x="562" y="128" width="112" height="10" rx="5"/></g><path d="M232 230 L290 214 L350 220 L410 188 L470 178 L502 158" fill="none" stroke="#2f5bea" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="#2f5bea" stroke-width="3"><circle cx="290" cy="214" r="4"/><circle cx="410" cy="188" r="4"/><circle cx="502" cy="158" r="5"/></g><rect x="562" y="206" width="76" height="30" rx="8" fill="#f97316"/></svg></div>
        <span class="ba-label l">Before</span><span class="ba-label r">After</span>
      </div>
      <div class="bt-ba-caption" data-animate><span>ลากเส้นแบ่งเพื่อเปรียบเทียบ</span><span>Home screen · v3 → v4</span></div>
    </div>
  </div>
  ${foot("Redesigned screen · before/after interaction", "07")}
</section>

<section class="slide">
  ${head("Roadmap", "สิ่งที่กำลังมาถึง")}
  <div class="content bt-roadmap">
    <div class="bt-roadmap-table" data-animate>
      <div class="bt-head" style="margin-bottom:10px"><div><div class="eyebrow">NEXT 12 MONTHS</div><h2 style="font-size:clamp(28px,3vw,42px)">ลำดับงานที่ชัดเจน<br>เพื่อรักษาความเร็ว</h2></div></div>
      <div class="table-scroll"><table class="mini-table"><thead><tr><th>ไตรมาส</th><th>หัวใจของงาน</th><th>ผลลัพธ์</th><th>สถานะ</th></tr></thead><tbody><tr><td><strong>Q1 2571</strong></td><td>Permission model 2.0</td><td>บริหารสิทธิ์ระดับ workspace</td><td><span class="status">Shipped</span></td></tr><tr><td><strong>Q2 2571</strong></td><td>AI summaries</td><td>สรุปความคืบหน้าอัตโนมัติ</td><td><span class="status warn">Beta</span></td></tr><tr><td><strong>Q3 2571</strong></td><td>Planning views</td><td>Timeline และ capacity planning</td><td><span class="status warn">In design</span></td></tr><tr><td><strong>Q4 2571</strong></td><td>Enterprise analytics</td><td>Metric builder และ scheduled exports</td><td><span class="status bad">Planned</span></td></tr></tbody></table></div>
    </div>
    <div class="bt-roadmap-side">
      <div class="bt-roadmap-stat" data-animate><div><div class="eyebrow">CONFIDENCE</div><b>92%</b></div><span>ของ scope Q1–Q2 มี owner และ acceptance criteria แล้ว</span></div>
      <div class="bt-roadmap-stat warm" data-animate><div><div class="eyebrow">CUSTOMER SIGNAL</div><b>147</b></div><span>คำขอจากลูกค้าที่ถูกจัดกลุ่มและเชื่อมกับ roadmap นี้</span></div>
    </div>
  </div>
  ${foot("Roadmap · ข้อมูลตัวอย่างสำหรับ stakeholder review", "08")}
</section>

<section class="slide bt-close">
  ${head("Next release", "v4.1 preview")}
  <div class="content bt-close-grid">
    <div class="bt-close-copy">
      <div class="eyebrow" data-animate style="color:#aabaff">WHAT CHANGES NEXT</div>
      <h2 data-words>v4.1 จะทำให้ข้อมูล<br>กลายเป็นการตัดสินใจ</h2>
      <p class="lead" data-animate>โฟกัสถัดไปคือ AI summaries, planning views และ metric builder เพื่อให้ผู้บริหารติดตามผลได้เองโดยไม่ต้องรอรายงาน</p>
    </div>
    <div class="bt-next-grid" data-animate>
      <div class="bt-next-tile blue"><b>Q1 2571</b><span>Permission model 2.0<br>และ audit-ready controls</span></div>
      <div class="bt-next-tile"><b>3 features</b><span>AI summary, planning view และ metric builder</span></div>
      <div class="bt-next-tile warm"><b>96%</b><span>ของทีมภายในพร้อมเริ่มใช้ next release</span></div>
      <div class="bt-next-tile"><b>ขอบคุณ</b><span>ทีม Product, Design, Data และ Customer Success</span></div>
    </div>
  </div>
  ${foot("Orbit Workspace · product@orbit-workspace.example", "09")}
</section>
`,
};
