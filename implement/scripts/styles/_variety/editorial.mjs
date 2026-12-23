// Editorial Review upgrade: a long-form city/food feature. Ink, newsprint, crop marks,
// a red editorial rule, photographic spreads, and restrained magazine motion.
const S = '[data-style="editorial"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>นครา / NAKHARA</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ฉบับที่ ๑๘</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / ๐๙</span></div>`;
const icon = (name, weight = 'regular') => `<span class="ph-icon ed-icon" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span>`;

export default {
  id: "editorial",
  extends: true,
  category: "story",
  register: "storytelling",
  transition: "fade",
  routing: {
    useWhen: "A long-form research narrative or magazine feature needs the pace of a cover story, with photographs, evidence and pull quotes",
    fonts: "Lora EN · Prompt TH",
    grammar: "newsprint field, ink-red rules, crop marks, variable columns, editorial captions, photographic spreads, quiet fade",
    avoid: "dashboard cards, symmetrical feature grids, ornamental UI, stock-photo collages without captions or credit",
  },
  credits: "ภาพ: Radek Kucharski / Wikimedia Commons (CC BY 2.0); Marcin Konsek / Wikimedia Commons (CC BY-SA 4.0); Streets of Food / Wikimedia Commons (CC BY 2.0); PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0); Alex Kovacheva / Wikimedia Commons (CC BY-SA 4.0); avlxyz / Wikimedia Commons (CC BY-SA 2.0)",
  css: String.raw`
html${S}{
  --a1:#c72525;--a2:#181614;--a3:#a99b7b;--bg0:#e8e2d6;--bg1:#f7f3ea;--ink:#181614;--muted:#5d574f;--line:rgba(24,22,20,.25);--glass:#f2ecdf;--soft:#ddd3c0;--slide-bg:#f4efe5;--media-r:2px;--person-r:4px;
  --paper:#f4efe5;--paper2:#ebe3d4;--red:#c72525;--red-dark:#8f1717;--black:#181614;--rule-soft:rgba(24,22,20,.16);
  --sans:"Lora","Prompt","Leelawadee UI",Georgia,serif;--display:"Lora","Prompt","Noto Serif Thai",Georgia,serif;
}
${S} .bg{background:radial-gradient(1000px 500px at 8% 0%,rgba(199,37,37,.11),transparent 66%),radial-gradient(800px 500px at 94% 100%,rgba(24,22,20,.15),transparent 70%),linear-gradient(135deg,#e5ddcf,#f8f4eb 54%,#e9e1d4)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:32px 54px 22px;background:
  radial-gradient(circle at 88% 16%,rgba(199,37,37,.09),transparent 27%),
  linear-gradient(90deg,rgba(24,22,20,.025) 1px,transparent 1px) 0 0/calc((100% - 108px)/12) 100%,
  linear-gradient(180deg,#f8f4eb,#eee7da);}
${S} .slide::before{inset:18px 26px;height:auto;background:
  linear-gradient(90deg,transparent 0 17px,var(--red) 17px 18px,transparent 18px) left top/40px 1px no-repeat,
  linear-gradient(180deg,var(--red) 0 18px,transparent 18px) left top/1px 40px no-repeat,
  linear-gradient(270deg,transparent 0 17px,var(--black) 17px 18px,transparent 18px) right bottom/40px 1px no-repeat,
  linear-gradient(0deg,var(--black) 0 18px,transparent 18px) right bottom/1px 40px no-repeat;
  opacity:.9;pointer-events:none;}
${S} .slide::after{top:44%;right:52px;bottom:auto;font-family:var(--display);font-size:min(200px,22vh);color:transparent;-webkit-text-stroke:1px rgba(199,37,37,.14);opacity:1;letter-spacing:-.08em}
${S} .header{border-bottom:4px solid var(--black);padding-bottom:9px;align-items:flex-end}
${S} .header::after{content:"เมือง · รสชาติ · ความทรงจำ";font-size:9px;line-height:1;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);position:absolute;left:0;bottom:-15px}
${S} .mark{width:42px;height:42px;border-radius:0;background:var(--black);color:#fff;box-shadow:4px 4px 0 var(--red);transform:rotate(-2deg)}
${S} .brand-text strong{font-size:16px;letter-spacing:.01em;color:var(--black)}
${S} .brand-text span{font-size:13.5px;letter-spacing:.12em;color:var(--muted)}
${S} .kicker{font-size:13.5px;letter-spacing:.08em;color:var(--muted);text-transform:uppercase}
html${S} .header .kicker{font-size:13.5px!important}
html${S} .header .brand-text span{font-size:13.5px!important}
${S} .kicker b{color:var(--red)}
${S} .footer{border-top:1px solid var(--black);padding-top:7px;font-size:13.5px;letter-spacing:.06em;color:var(--muted);text-transform:uppercase}
html${S} .footer span{font-size:13.5px!important}
${S} h1,${S} h2,${S} h3,${S} .quote{font-family:var(--display);color:var(--black)}
${S} h1{font-size:clamp(46px,5.7vw,78px);line-height:1.24;letter-spacing:-.035em}
${S} h2{font-size:clamp(32px,3.7vw,51px);line-height:1.26;letter-spacing:-.025em}
${S} h3{font-size:20px;line-height:1.4}
${S} p,${S} li{font-size:15.5px;line-height:1.7;color:var(--muted)}
${S} .lead{font-size:clamp(18px,1.75vw,22px);line-height:1.65;color:#39332d}
${S} .eyebrow{background:none;color:var(--red);-webkit-text-fill-color:currentColor;font-size:13.5px;letter-spacing:.13em;font-weight:700;padding:0}
${S} .eyebrow::before{width:34px;height:2px;background:var(--red);margin-right:9px}
${S} .content{padding-top:22px;justify-content:center}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .itinerary li{border-radius:0;background:linear-gradient(145deg,rgba(247,243,234,.92),rgba(229,220,205,.96));border:1px solid rgba(24,22,20,.28);box-shadow:5px 6px 0 rgba(24,22,20,.1);backdrop-filter:none}
${S} .card{position:relative;padding:22px 22px 20px;overflow:hidden}
${S} .card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--red)}
${S} .card::after{content:"";position:absolute;right:-38px;top:-38px;width:88px;height:88px;border:1px solid rgba(199,37,37,.35);border-radius:50%}
${S} .card:nth-child(2n)::before{background:var(--black)}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid rgba(24,22,20,.28)}
${S} .tag,${S} .pill,${S} .tabs [role=tab]{border-radius:0;background:transparent;color:var(--black);border:1px solid rgba(24,22,20,.36);backdrop-filter:none;font-family:var(--sans);font-size:12px;letter-spacing:.03em}
${S} .tag{border:0;border-bottom:2px solid var(--red);padding:4px 0;margin-right:14px}
${S} .big-number,${S} .spot-num,${S} .banner .num,${S} .quote::before{background:none;color:var(--red);-webkit-text-fill-color:currentColor;animation:none;font-family:var(--display)}
${S} .mini-table{overflow:hidden}
${S} .mini-table th{background:var(--black);color:#fff;text-transform:uppercase;letter-spacing:.08em;font-size:11px}
${S} .mini-table td{color:var(--muted);border-bottom-color:rgba(24,22,20,.16)}
${S} .mini-table tr:nth-child(even) td{background:rgba(199,37,37,.045)}
${S} .fill{background:var(--red);border-radius:0}
${S} .bar:nth-child(2n) .fill{background:var(--black)}
${S} .ring::before{background:var(--paper)}
${S} .timeline::before{background:var(--black)}
${S} .timeline li::before{background:var(--paper);border-color:var(--red);box-shadow:0 0 0 5px rgba(199,37,37,.13)}
${S} .timeline time{color:var(--red);font-size:clamp(20px,2vw,27px)}
${S} .timeline strong{font-size:17px;color:var(--black)}
${S} .timeline span{color:var(--muted);font-size:14px;line-height:1.55}
${S} .quote{font-size:clamp(28px,3.3vw,45px);line-height:1.46;font-weight:700}
${S} .quote::before{font-size:88px;margin-bottom:13px}
${S} .media{border-radius:0;border:1px solid rgba(24,22,20,.35);box-shadow:10px 12px 0 rgba(24,22,20,.13);background:linear-gradient(145deg,#c8bda9,#8a7f6d)}
${S} .media::after{content:"";position:absolute;inset:8px;border:1px solid rgba(255,255,255,.34);pointer-events:none}
${S} .media img{filter:saturate(.92) contrast(1.02)}
${S} .credit{left:9px;bottom:8px;border-radius:0;background:rgba(24,22,20,.82);font-family:var(--sans);font-size:13.5px;letter-spacing:.01em;line-height:1.35}
${S} .media[data-zoom]:focus-visible{outline-color:var(--red)}
${S} .ed-icon{width:22px;height:22px;color:var(--red)}
${S} .slide.active [data-animate]{animation-name:edSpread}
${S} .slide.active [data-words] .w{animation-name:edWord}
@keyframes edSpread{from{opacity:0;transform:translateY(15px);clip-path:inset(0 0 24% 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes edWord{from{opacity:0;transform:translateX(-.35em);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes edRule{from{transform:scaleX(0)}to{transform:scaleX(1)}}
/* cover */
${S} .s-cover{--cover-ink:#fff;--cover-muted:#f0e7d9;--scrim:linear-gradient(90deg,rgba(10,8,6,.89) 0%,rgba(10,8,6,.67) 42%,rgba(10,8,6,.12) 78%),linear-gradient(0deg,rgba(10,8,6,.45),transparent 36%)}
${S} .s-cover .cover-media img{filter:saturate(.88) contrast(1.08)}
${S} .s-cover::before{inset:22px;background:
  linear-gradient(90deg,rgba(255,255,255,.65) 0 48px,transparent 48px) left top/1px 1px no-repeat,
  linear-gradient(0deg,rgba(255,255,255,.65) 0 34px,transparent 34px) left top/1px 1px no-repeat,
  linear-gradient(270deg,rgba(255,255,255,.45) 0 48px,transparent 48px) right bottom/1px 1px no-repeat,
  linear-gradient(0deg,rgba(255,255,255,.45) 0 34px,transparent 34px) right bottom/1px 1px no-repeat;opacity:1}
${S} .s-cover::after{display:none}
${S} .s-cover .header{border-bottom-color:rgba(255,255,255,.55)}
${S} .s-cover .header::after{color:rgba(255,255,255,.66)}
${S} .s-cover .brand-text strong{color:#fff}
${S} .s-cover .brand-text span,${S} .s-cover .kicker,${S} .s-cover .footer{color:rgba(255,255,255,.8)}
${S} .s-cover .kicker b{color:#ffb7a9}${S} .s-cover[data-n="01"] .header .kicker{color:#fff!important;-webkit-text-fill-color:#fff!important}
${S} .s-cover .footer{border-top-color:rgba(255,255,255,.42)}
html${S} .s-cover .footer span:last-child{background:#07111f!important;color:#fff!important;padding:3px 7px;box-shadow:0 0 0 1px rgba(255,255,255,.28)}
${S} .s-cover .mark{background:#fff;color:var(--red);box-shadow:4px 4px 0 var(--red)}
${S} .s-cover .content{max-width:min(700px,62vw)}
${S} .s-cover h1,${S} .s-cover h2{color:#fff}
${S} .ed-cover-content{display:flex;flex-direction:column;justify-content:center;gap:18px}
${S} .ed-cover-content h1{max-width:690px}
${S} .ed-cover-content h1 em{font-style:normal;color:#f0b6a8;display:block}
${S} .ed-cover-content .lead{max-width:620px;color:#f2e9dc}
${S} .ed-cover-rail{display:inline-flex;align-items:center;gap:12px;width:max-content;padding:7px 10px;border:1px solid rgba(255,255,255,.5);font-size:13.5px;letter-spacing:.13em;text-transform:uppercase;color:#fff;background:rgba(24,22,20,.3)}
${S} .ed-cover-rail::before{content:"";width:28px;height:1px;background:var(--red)}
${S} .ed-cover-bottom{display:grid;grid-template-columns:1fr 1fr;gap:22px;max-width:650px;border-top:1px solid rgba(255,255,255,.45);padding-top:13px}
${S} .ed-cover-bottom strong{display:block;font-size:13.5px;letter-spacing:.09em;text-transform:uppercase;color:#ffb7a9;margin-bottom:3px}
${S} .ed-cover-bottom span{font-size:13.5px;color:#f0e7d9;line-height:1.55}
${S} .ed-cover-credit{right:26px;top:94px;bottom:auto;left:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#07111f!important;color:#fff!important;border:1px solid rgba(255,255,255,.5);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.34)}
/* poster / standfirst */
${S} .ed-poster{display:grid;grid-template-columns:minmax(0,1fr) 210px;gap:42px;align-items:stretch}
${S} .ed-poster-copy{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:8px 0 0 24px;border-left:8px solid var(--red)}
${S} .ed-poster h2{font-size:clamp(42px,5.4vw,74px);max-width:930px;line-height:1.24}
${S} .ed-poster h2 span{color:var(--red)}
${S} .ed-poster .lead{max-width:760px;margin-top:18px}
${S} .ed-poster-note{display:flex;gap:18px;align-items:center;margin-top:23px;max-width:760px;border-top:1px solid rgba(24,22,20,.25);padding-top:13px}
${S} .ed-poster-note .ph-icon{width:30px;height:30px;color:var(--red);flex:none}
${S} .ed-poster-note span{font-size:13.5px;line-height:1.55;color:var(--muted)}
${S} .ed-edition{position:relative;border:1px solid rgba(24,22,20,.3);background:
  radial-gradient(circle at 50% 38%,rgba(199,37,37,.15),transparent 33%),
  linear-gradient(160deg,#201b17,#3a3028);display:flex;flex-direction:column;justify-content:space-between;padding:22px;box-shadow:12px 14px 0 rgba(24,22,20,.12);overflow:hidden}
${S} .ed-edition::before{content:"18";position:absolute;right:-12px;top:12px;font-family:var(--display);font-size:188px;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.22)}
${S} .ed-edition::after{content:"";position:absolute;left:22px;right:22px;bottom:75px;height:1px;background:linear-gradient(90deg,var(--red),transparent)}
${S} .ed-edition-top{position:relative;z-index:1;font-size:13.5px;letter-spacing:.12em;text-transform:uppercase;color:#f0b6a8}
${S} .ed-edition-main{position:relative;z-index:1;color:#fff;font-family:var(--display);font-size:32px;line-height:1.32}
${S} .ed-edition-main small{display:block;margin-top:12px;font-family:var(--sans);font-size:13.5px;line-height:1.55;color:#fff8ee}
${S} .ed-edition-foot{position:relative;z-index:1;font-size:13.5px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
/* article spread */
${S} .ed-article{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(320px,.82fr);gap:30px;align-items:stretch;min-height:0}
${S} .ed-article-copy{display:grid;grid-template-columns:1fr 1fr;gap:19px 28px;align-content:start}
${S} .ed-article-copy h2{grid-column:1/-1;max-width:820px;font-size:clamp(31px,3.45vw,47px)}
${S} .ed-article-copy p:first-of-type::first-letter{float:left;font-family:var(--display);font-size:60px;line-height:.9;padding:7px 8px 0 0;color:var(--red)}
${S} .ed-pull{grid-column:1/-1;padding:15px 18px 15px 23px;border-left:5px solid var(--red);background:rgba(199,37,37,.055);font-family:var(--display);font-size:22px;line-height:1.48;color:var(--black)}
${S} .ed-article-figure{position:relative;min-height:0;display:flex;flex-direction:column;justify-content:flex-end}
${S} .ed-article-figure .media{height:100%;min-height:410px;--ar:auto}
${S} .ed-article-caption{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:10px;padding-top:8px;border-top:1px solid rgba(24,22,20,.28);font-size:13.5px;letter-spacing:.05em;text-transform:uppercase;color:#453f38}
${S} .ed-article-caption b{color:var(--red-dark)}
/* chart + tabs */
${S} .ed-data-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:13px}
${S} .ed-data-head h2{margin:0;max-width:760px}
${S} .ed-data-head p{max-width:310px;font-size:15px;line-height:1.55;text-align:right;border-right:3px solid var(--red);padding-right:12px}
${S} .ed-data-grid{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(230px,.58fr);gap:24px;align-items:stretch;min-height:0}
${S} .ed-chart-card{position:relative;padding:20px 22px 14px;background:linear-gradient(150deg,#f7f3ea,#e4dbc9);border:1px solid rgba(24,22,20,.3);box-shadow:7px 8px 0 rgba(24,22,20,.1);overflow:hidden}
${S} .ed-chart-card::before{content:"FIG. 02";position:absolute;right:13px;top:11px;font-size:13.5px;letter-spacing:.12em;color:var(--red)}
${S} .tabs [role=tablist]{gap:4px;margin:0 0 6px;border-bottom:1px solid rgba(24,22,20,.28);padding-bottom:8px}
${S} .tabs [role=tab]{border:0;border-bottom:3px solid transparent;padding:7px 11px;font-size:13.5px;background:transparent;color:var(--muted);font-weight:700}
${S} .tabs [role=tab][aria-selected=true]{background:transparent;color:var(--black);border-bottom-color:var(--red)}
${S} .ed-chart-svg{display:block;width:100%;height:auto;max-height:240px;overflow:visible}
${S} .ed-chart-svg .grid{stroke:rgba(24,22,20,.15);stroke-width:1}
${S} .ed-chart-svg .axis{fill:#665f55;font:10px var(--sans);letter-spacing:.03em}
${S} .ed-chart-svg .line{stroke:var(--red);stroke-width:3.5;fill:none}
${S} .ed-chart-svg .line.second{stroke:var(--black);stroke-width:1.6;stroke-dasharray:6 5}
${S} .ed-chart-svg .area{fill:rgba(199,37,37,.12)}
${S} .ed-chart-svg .dot{fill:var(--paper);stroke:var(--red);stroke-width:2.5}
${S} .ed-chart-caption{display:flex;justify-content:space-between;gap:18px;margin-top:7px;padding-top:8px;border-top:1px solid rgba(24,22,20,.22);font-size:13.5px;line-height:1.45;color:var(--muted);letter-spacing:.01em}
${S} .ed-data-side{display:flex;flex-direction:column;justify-content:space-between;gap:12px}
${S} .ed-data-card{padding:17px 18px;background:var(--black);color:#fff;border-left:5px solid var(--red);box-shadow:6px 7px 0 rgba(199,37,37,.2)}
${S} .ed-data-card small{display:block;font-size:13.5px;letter-spacing:.1em;text-transform:uppercase;color:#f0b6a8;margin-bottom:8px}
${S} .ed-data-card strong{display:block;font-family:var(--display);font-size:24px;line-height:1.45;color:#fff;font-weight:600}
${S} .ed-data-side .card{padding:16px 18px}
${S} .ed-data-side .card h3{font-size:16px;margin-bottom:4px}
${S} .ed-data-side .card p{font-size:15px;line-height:1.55}
/* mosaic */
${S} .ed-mosaic-head{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:28px;align-items:end;margin-bottom:14px}
${S} .ed-mosaic-head h2{margin:0;font-size:clamp(31px,3.5vw,47px)}
${S} .ed-mosaic-head p{padding-left:14px;border-left:3px solid var(--red);font-size:15px;line-height:1.55}
${S} .ed-mosaic{height:min(47vh,402px);gap:9px}
${S} .ed-mosaic .media{box-shadow:4px 5px 0 rgba(24,22,20,.15);border-color:rgba(24,22,20,.38)}
${S} .ed-mosaic .media:nth-child(2){transform:translateY(8px)}
${S} .ed-mosaic .media:nth-child(4){transform:translateY(-7px)}
${S} .ed-mosaic .media::after{inset:6px}
/* testimonial */
${S} .ed-interview{display:grid;grid-template-columns:minmax(280px,.7fr) minmax(0,1.3fr);gap:42px;align-items:center}
${S} .ed-portrait-wrap{position:relative;padding:12px 12px 0 0}
${S} .ed-portrait-wrap::before{content:"";position:absolute;right:0;top:0;width:72%;height:78%;background:var(--red);opacity:.16;transform:translate(10px,-8px)}
${S} .ed-portrait-wrap .media{--ar:4/5;height:min(45vh,410px);position:relative}
${S} .ed-portrait-label{position:absolute;left:0;bottom:14px;z-index:3;background:var(--black);color:#fff;padding:8px 12px;font-size:13.5px;letter-spacing:.09em;text-transform:uppercase;box-shadow:4px 4px 0 var(--red)}
${S} .ed-portrait-wrap .credit{top:20px;bottom:auto;left:20px}
${S} .ed-interview-copy{position:relative;padding-left:28px;border-left:1px solid rgba(24,22,20,.25)}
${S} .ed-interview-copy::before{content:"“";position:absolute;left:-22px;top:-46px;font-family:var(--display);font-size:150px;line-height:1;color:rgba(199,37,37,.18)}
${S} .ed-interview-copy .quote{max-width:760px}
${S} .ed-byline{display:flex;align-items:center;gap:16px;margin-top:22px;padding-top:12px;border-top:1px solid rgba(24,22,20,.28);font-size:13.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}
${S} .ed-byline strong{color:var(--black);font-size:13.5px;letter-spacing:.03em}
${S} .ed-byline span+span::before{content:"·";margin-right:12px;color:var(--red)}
/* timeline */
${S} .ed-timeline{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:42px;align-items:center}
${S} .ed-timeline h2{max-width:520px}
${S} .ed-timeline .lead{max-width:490px}
${S} .ed-years{font-family:var(--display);font-size:clamp(66px,9vw,126px);line-height:1;color:var(--red);letter-spacing:-.06em;margin-top:18px}
${S} .ed-years small{font-size:.18em;letter-spacing:.12em;vertical-align:middle;color:var(--muted);margin-left:12px;text-transform:uppercase}
${S} .ed-timeline .timeline{padding-top:34px}
${S} .ed-timeline .timeline li{padding-right:8px}
${S} .ed-timeline .timeline li::after{content:"";position:absolute;top:25px;left:17px;right:-18px;height:1px;background:repeating-linear-gradient(90deg,rgba(24,22,20,.25) 0 4px,transparent 4px 8px)}
${S} .ed-timeline .timeline li:last-child::after{display:none}
/* facts bento */
${S} .ed-facts-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:14px}
${S} .ed-facts-head h2{margin:0;max-width:760px}
${S} .ed-facts-head .ed-fact-label{font-size:13.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--red-dark);padding:5px 9px;border:1px solid var(--red-dark)}
${S} .ed-facts{grid-template-columns:1.35fr .85fr 1fr;grid-auto-rows:minmax(132px,auto);gap:12px}
${S} .ed-facts .card{display:flex;flex-direction:column;justify-content:space-between;min-width:0}
${S} .ed-facts .card h3{font-size:18px}
${S} .ed-facts .card p{font-size:15px;line-height:1.58}
${S} .ed-facts .card .ph-icon{width:32px;height:32px;margin-bottom:16px}
${S} .ed-facts .w2{grid-column:span 2}
${S} .ed-facts .h2{grid-row:span 2}
${S} .ed-facts .ed-fact-no{font-family:var(--display);font-size:54px;line-height:1.2;color:var(--red);letter-spacing:-.05em;margin-bottom:8px}
${S} .ed-facts .ed-fact-dark{background:linear-gradient(145deg,#26201b,#171411);color:#fff}
${S} .ed-facts .ed-fact-dark::before{background:var(--red)}
${S} .ed-facts .ed-fact-dark h3,${S} .ed-facts .ed-fact-dark .ed-fact-no{color:#fff}
${S} .ed-facts .ed-fact-dark p{color:#d8ccbe}
${S} .ed-facts .ed-fact-accent{background:linear-gradient(145deg,#c72525,#8f1717);color:#fff}
${S} .ed-facts .ed-fact-accent::before{background:#fff}
${S} .ed-facts .ed-fact-accent h3,${S} .ed-facts .ed-fact-accent .ed-fact-no,${S} .ed-facts .ed-fact-accent p{color:#fff}
${S} .ed-facts .ed-fact-accent .ph-icon{color:#fff}
${S} .ed-frag{font-size:13.5px;line-height:1.5;color:var(--muted);margin-top:5px;padding-top:5px;border-top:1px solid rgba(24,22,20,.18)}
/* sources closing */
${S} .ed-closing{--hdr-ink:#f3e9dd;--hdr-muted:#d8cbbd;--cover-ink:#fff;--cover-muted:#d8cbbd;background:
  radial-gradient(circle at 76% 28%,rgba(199,37,37,.28),transparent 33%),
  linear-gradient(120deg,#171311,#2b211b 62%,#171311)}
${S} .ed-closing::before{inset:22px;background:
  linear-gradient(90deg,rgba(255,255,255,.4) 0 42px,transparent 42px) left top/1px 1px no-repeat,
  linear-gradient(0deg,rgba(255,255,255,.4) 0 32px,transparent 32px) left top/1px 1px no-repeat,
  linear-gradient(270deg,rgba(199,37,37,.8) 0 42px,transparent 42px) right bottom/1px 1px no-repeat,
  linear-gradient(0deg,rgba(199,37,37,.8) 0 32px,transparent 32px) right bottom/1px 1px no-repeat}
${S} .ed-closing .header{border-bottom-color:rgba(255,255,255,.35)}
${S} .ed-closing .brand-text strong,${S} .ed-closing .kicker,${S} .ed-closing .footer,${S} .ed-closing .brand-text span{color:#f3e9dd}
${S} .ed-closing .header::after{color:rgba(255,255,255,.52)}
${S} .ed-closing .mark{background:var(--red);color:#fff;box-shadow:4px 4px 0 #fff}
${S} .ed-closing .footer{border-top-color:rgba(255,255,255,.3)}
html${S} .ed-closing .footer span{color:#f3e9dd!important;background:none!important}
${S} .ed-closing .content{color:#fff}
${S} .ed-closing h2,${S} .ed-closing h3,${S} .ed-closing .quote{color:#fff}
${S} .ed-closing .eyebrow{color:#ffb7a9;-webkit-text-fill-color:currentColor}
${S} .ed-closing .kicker b{color:#ffb7a9}
html${S} .ed-closing .kicker,html${S} .ed-closing .kicker b{color:#fff!important;-webkit-text-fill-color:#fff!important}
${S} .ed-sources{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:44px;align-items:center}
${S} .ed-sources h2{color:#fff;font-size:clamp(38px,4.4vw,60px);max-width:640px}
${S} .ed-sources .lead{color:#d9cbbd;max-width:610px;font-size:16px}
${S} .ed-source-list{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:8px;counter-reset:src}
${S} .ed-source-list li{display:grid;grid-template-columns:24px 1fr;gap:10px;font-size:15px;line-height:1.6;color:#d9cbbd;border-top:1px solid rgba(255,255,255,.17);padding-top:7px}
${S} .ed-source-list li::before{counter-increment:src;content:counter(src,decimal-leading-zero);color:#ffb7a9;font-size:9px;letter-spacing:.08em}
${S} .ed-sources-card{padding:20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.22);box-shadow:8px 8px 0 rgba(199,37,37,.28)}
${S} .ed-sources-card h3{color:#fff;font-size:17px}
${S} .ed-sources-card p{color:#d9cbbd;font-size:15px;line-height:1.6}
${S} .ed-sources-card .ph-icon{width:42px;height:42px;color:#ffb7a9;margin-bottom:14px}
${S} .ed-source-note{margin-top:14px;font-size:13.5px;line-height:1.5;color:#baa997;letter-spacing:.01em}
${S} .ed-closing .credit{background:rgba(0,0,0,.7)}
@media(max-width:1000px){
  ${S} .ed-poster,${S} .ed-article,${S} .ed-data-grid,${S} .ed-interview,${S} .ed-timeline,${S} .ed-sources{grid-template-columns:1fr}
  ${S} .ed-edition{min-height:210px}
  ${S} .ed-article-figure .media{min-height:300px}
  ${S} .ed-mosaic{height:auto}
  ${S} .ed-facts{grid-template-columns:1fr 1fr}
  ${S} .ed-timeline .timeline{grid-auto-flow:row;grid-template-columns:1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:26px 22px 22px;background:linear-gradient(180deg,#f8f4eb,#eee7da)}
  ${S} .slide::before{inset:10px 12px}
  ${S} .header{height:auto;border-bottom-width:3px}
  ${S} .header::after{display:none}
  ${S} .content{padding-top:18px}
  ${S} .s-cover .cover-media::after{background:linear-gradient(180deg,rgba(10,8,6,.72),rgba(10,8,6,.91))!important}
  ${S} .s-cover .content{max-width:none;padding:20px 16px;background:linear-gradient(180deg,rgba(10,8,6,.16),rgba(10,8,6,.5))}
  ${S} .s-cover :is(h1,h2,.lead,.eyebrow,.footer span,.ed-cover-bottom span){color:#fff!important}
  ${S} .s-cover h1 em{color:#ffd2c5!important}
  ${S} .s-cover .footer span{background:none!important}
  ${S} .ed-closing{background:radial-gradient(circle at 76% 28%,rgba(199,37,37,.28),transparent 33%),linear-gradient(120deg,#171311,#2b211b 62%,#171311)!important}
  ${S} .ed-closing :is(h2,h3,.lead,.eyebrow,.footer span,.source-note){color:#fff!important}
  html${S} body .ed-closing .header .brand-text strong,html${S} body .ed-closing .header .brand-text span{color:#fff!important}
  html${S} body .ed-closing .footer,html${S} body .ed-closing .footer span{color:#fff!important}
  html${S} body .ed-closing .footer span{background:none!important}
  ${S} .ed-cover-rail{width:auto;max-width:100%;box-sizing:border-box;font-size:13.5px;line-height:1.5;white-space:normal}${S} .ed-cover-rail::before{flex:none}
  ${S} .ed-cover-bottom{grid-template-columns:1fr;gap:10px}
  ${S} .ed-poster-copy{padding-left:16px;border-left-width:5px}
  ${S} .ed-article-copy{grid-template-columns:1fr}
  ${S} .ed-article-figure .media{min-height:270px}
  ${S} .ed-mosaic-head{grid-template-columns:1fr}
  ${S} .ed-mosaic .media:nth-child(2),${S} .ed-mosaic .media:nth-child(4){transform:none}
  ${S} .ed-interview-copy{padding-left:18px}
  ${S} .ed-interview-copy::before{font-size:100px;top:-32px}
  ${S} .ed-facts{grid-template-columns:1fr!important}
  ${S} .ed-facts .w2{grid-column:auto}
  ${S} .ed-facts .h2{grid-row:auto}
  ${S} .ed-data-head{align-items:flex-start}
  ${S} .ed-data-head p{text-align:left;border-right:0;border-left:3px solid var(--red);padding-left:10px}
  ${S} .ed-chart-svg{max-height:none}
  ${S} .ed-source-list{grid-template-columns:1fr}
}
@media print{${S} .slide::before,${S} .s-cover .cover-media img{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide s-cover active" data-n="01">
  <div class="cover-media"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Bangkok_Street_Food.jpg/1920px-Bangkok_Street_Food.jpg" alt="แผงอาหารริมถนนในกรุงเทพฯ ยามค่ำ" fetchpriority="high" decoding="async"></div>
  ${head("๑", "เรื่องปก", "เมืองและผู้คน")}
  <div class="content ed-cover-content">
    <div class="ed-cover-rail" data-animate>Field Notes · วัฒนธรรมอาหารในเมือง</div>
    <div class="eyebrow" data-animate>เรื่องปก · ฉบับพิเศษ</div>
    <h1 lang="th" data-words>เมืองที่กินได้<br><em>และความทรงจำที่เปลี่ยนไป</em></h1>
    <p class="lead" data-animate>จากกลิ่นกระทะยามเย็นถึงโต๊ะอาหารในห้างใหม่ ผู้คนในเมืองยังใช้รสชาติเป็นแผนที่นำทางกลับบ้าน</p>
    <div class="ed-cover-bottom" data-animate>
      <span><strong>เรื่อง</strong>ธัญญา ศรีสุวรรณ</span>
      <span><strong>ภาพ</strong>บันทึกภาคสนามตลอดหนึ่งฤดูฝน</span>
    </div>
  </div>
  <div class="footer"><span>นครา · เรื่องปก</span><span>๐๑ / ๐๙</span></div>
  <span class="credit ed-cover-credit"><a href="https://commons.wikimedia.org/wiki/File:Bangkok_Street_Food.jpg" target="_blank" rel="noopener">ภาพ: Radek Kucharski / Wikimedia Commons (CC BY 2.0)</a></span>
</section>

<section class="slide" data-n="02">
  ${head("๒", "บทนำ", "คำประกาศของฉบับ")}
  <div class="content ed-poster">
    <div class="ed-poster-copy">
      <div class="eyebrow" data-animate>Standfirst · สิ่งที่เมืองกำลังบอกเรา</div>
      <h2 lang="th" data-words>ย่านเก่าอาจเปลี่ยนเร็ว<br>แต่<span>รสชาติ</span>ยังเป็นแผนที่ความทรงจำ</h2>
      <p class="lead" data-animate>อาหารริมทางไม่ใช่แค่ของกินระหว่างทาง หากเป็นห้องรับแขกของเมือง ที่คนแปลกหน้าพูดคุยกันได้ด้วยชามเดียวกัน</p>
      <div class="ed-poster-note" data-animate>
        <span class="ph-icon" data-phosphor-icon="fork-knife" data-phosphor-weight="regular" aria-hidden="true"></span>
        <span><strong>บันทึกจากกองบรรณาธิการ:</strong> บทความนี้ใช้ข้อมูลภาคสนามตัวอย่าง เพื่อสาธิตจังหวะการเล่าเรื่องแบบสารคดี ไม่ใช่ผลสำรวจเชิงสถิติ</span>
      </div>
    </div>
    <aside class="ed-edition" data-animate aria-label="ข้อมูลฉบับ">
      <div class="ed-edition-top">Nakhara Field Issue</div>
      <div class="ed-edition-main">๑๘<small>หนึ่งเมือง หลายรสชาติ และผู้คนที่ทำให้ย่านยังมีชีวิต</small></div>
      <div class="ed-edition-foot">ธันวาคม ๒๕๖๙ · กรุงเทพฯ</div>
    </aside>
  </div>
  ${foot("บทนำ · แผนที่ความทรงจำ", "๐๒")}
</section>

<section class="slide" data-n="03">
  ${head("๓", "สารคดี", "บทที่ ๑ · โต๊ะริมถนน")}
  <div class="content ed-article">
    <div class="ed-article-copy">
      <h2 lang="th" data-animate>เมื่อเมืองขยายตัว<br>โต๊ะอาหารก็ย้ายตามไปด้วย</h2>
      <p data-animate>หกโมงเย็นที่เยาวราช หน้าร้านที่รูดประตูเหล็กลงแล้วกลายเป็นครัว กลิ่นพริกไทยลอยข้ามตรอก เสียงพ่อค้ากลบเสียงรถ</p>
      <p data-animate>ผู้คนยืนรอโดยไม่ต้องดูเมนู พวกเขาจำจังหวะการปรุงได้จากกลิ่น และจำเจ้าของร้านได้จากมือ</p>
      <p data-animate>ความอร่อยในที่นี้จึงไม่ใช่รสเดียว แต่คือการประสานระหว่างความเร็วของเมืองกับความอดทนของคนที่ยังยอมยืนรอ</p>
      <div class="ed-pull" data-animate>“เมืองที่เปลี่ยนทุกปี ยังต้องมีที่ให้กลิ่นเดิมกลับมาได้ทุกเย็น”</div>
    </div>
    <figure class="ed-article-figure">
      <div class="media tall" data-zoom data-animate>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat%2C_Uliczne_jedzenie_%2801%29.jpg/1280px-2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat%2C_Uliczne_jedzenie_%2801%29.jpg" alt="แผงอาหารและผู้คนบนถนนเยาวราช" loading="lazy" decoding="async">
        <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:2016_Bangkok%2C_Dystrykt_Samphanthawong%2C_Ulica_Yaowarat%2C_Uliczne_jedzenie_%2801%29.jpg" target="_blank" rel="noopener">ภาพ: Marcin Konsek / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
      </div>
      <div class="ed-article-caption"><span><b>ภาพประกอบ ๐๑</b> · เยาวราช</span><span>กดภาพเพื่อขยาย</span></div>
    </figure>
  </div>
  ${foot("โต๊ะริมถนน · สารคดี", "๐๓")}
</section>

<section class="slide" data-n="04">
  ${head("๔", "หลักฐาน", "บทที่ ๒ · เวลาของรสชาติ")}
  <div class="content">
    <div class="ed-data-head">
      <h2 lang="th" data-animate>เมืองกินกันตอนไหน<br>และรสชาติเปลี่ยนตามเวลาแค่ไหน</h2>
      <p data-animate>ข้อมูลตัวอย่างจากบันทึกภาคสนามของกองบรรณาธิการ ๑๔ วัน ในพื้นที่เมืองสามแห่ง</p>
    </div>
    <div class="ed-data-grid">
      <div class="ed-chart-card tabs" data-animate>
        <div role="tablist" aria-label="เลือกช่วงเวลาของวัน">
          <button role="tab" id="ed-t1" aria-controls="ed-p1" aria-selected="true">เช้า</button>
          <button role="tab" id="ed-t2" aria-controls="ed-p2">เย็น</button>
          <button role="tab" id="ed-t3" aria-controls="ed-p3">หลังเที่ยงคืน</button>
        </div>
        <div role="tabpanel" id="ed-p1" aria-labelledby="ed-t1">
          <svg class="chart ed-chart-svg" viewBox="0 0 620 245" role="img" aria-label="กราฟเส้นแสดงบรรยากาศรสชาติช่วงเช้า">
            <path class="area" d="M54 196 C130 170 164 183 222 126 S326 103 382 143 S500 77 568 88 L568 214 L54 214 Z"></path>
            <g aria-hidden="true"><path class="grid" d="M54 55H568M54 111H568M54 167H568M54 214H568"></path><text class="axis" x="24" y="59">สูง</text><text class="axis" x="24" y="218">ต่ำ</text><text class="axis" x="54" y="239">05:00</text><text class="axis" x="227" y="239">07:00</text><text class="axis" x="399" y="239">09:00</text><text class="axis" x="544" y="239">11:00</text></g>
            <path class="line" pathLength="1" data-draw d="M54 196 C130 170 164 183 222 126 S326 103 382 143 S500 77 568 88"></path>
            <path class="line second" pathLength="1" data-draw d="M54 183 C128 180 188 145 253 158 S369 168 419 121 S514 132 568 110"></path>
            <circle class="dot" cx="222" cy="126" r="5"></circle><circle class="dot" cx="382" cy="143" r="5"></circle><circle class="dot" cx="568" cy="88" r="5"></circle>
          </svg>
          <div class="ed-chart-caption"><span>เส้นแดง: ความหนาแน่นของผู้ใช้พื้นที่<br>เส้นประ: จำนวนร้านที่เปลี่ยนเมนูรายวัน</span><span>ช่วงเช้า · ๐๕:๐๐–๑๑:๐๐</span></div>
        </div>
        <div role="tabpanel" id="ed-p2" aria-labelledby="ed-t2" hidden>
          <svg class="chart ed-chart-svg" viewBox="0 0 620 245" role="img" aria-label="กราฟแท่งแสดงช่วงเย็น">
            <g aria-hidden="true"><path class="grid" d="M54 55H568M54 111H568M54 167H568M54 214H568"></path><text class="axis" x="24" y="59">สูง</text><text class="axis" x="24" y="218">ต่ำ</text><text class="axis" x="70" y="239">16:00</text><text class="axis" x="218" y="239">18:00</text><text class="axis" x="366" y="239">20:00</text><text class="axis" x="516" y="239">22:00</text></g>
            <g fill="#c72525" opacity=".9"><rect x="86" y="143" width="66" height="71"></rect><rect x="216" y="103" width="66" height="111"></rect><rect x="346" y="74" width="66" height="140"></rect><rect x="476" y="118" width="66" height="96"></rect></g>
          </svg>
          <div class="ed-chart-caption"><span>แท่งสีแดง: จำนวนโต๊ะที่เปิดใช้เทียบกับช่วงเย็นสูงสุด<br>ข้อมูลเชิงสาธิต ไม่ได้ใช้แทนสถิติของเมือง</span><span>ช่วงเย็น · ๑๖:๐๐–๒๒:๐๐</span></div>
        </div>
        <div role="tabpanel" id="ed-p3" aria-labelledby="ed-t3" hidden>
          <svg class="chart ed-chart-svg" viewBox="0 0 620 245" role="img" aria-label="กราฟเส้นแสดงช่วงหลังเที่ยงคืน">
            <path class="area" d="M54 192 C130 203 160 138 225 159 S328 87 388 118 S499 185 568 61 L568 214 L54 214 Z"></path>
            <g aria-hidden="true"><path class="grid" d="M54 55H568M54 111H568M54 167H568M54 214H568"></path><text class="axis" x="24" y="59">สูง</text><text class="axis" x="24" y="218">ต่ำ</text><text class="axis" x="54" y="239">23:00</text><text class="axis" x="224" y="239">00:00</text><text class="axis" x="395" y="239">01:00</text><text class="axis" x="531" y="239">03:00</text></g>
            <path class="line" pathLength="1" data-draw d="M54 192 C130 203 160 138 225 159 S328 87 388 118 S499 185 568 61"></path>
            <circle class="dot" cx="225" cy="159" r="5"></circle><circle class="dot" cx="388" cy="118" r="5"></circle><circle class="dot" cx="568" cy="61" r="5"></circle>
          </svg>
          <div class="ed-chart-caption"><span>หลังเที่ยงคืน: กลุ่มผู้ใช้พื้นที่เปลี่ยนจากครอบครัวเป็นแรงงานกะกลางคืน<br>แสดงเฉพาะแนวโน้มจากบันทึกตัวอย่าง</span><span>กลางคืน · ๒๓:๐๐–๐๓:๐๐</span></div>
        </div>
      </div>
      <aside class="ed-data-side">
        <div class="ed-data-card" data-animate><small>Pattern insight</small><strong>รสชาติไม่เคยหยุดนิ่ง<br>แต่จังหวะของเมืองจำได้</strong></div>
        <div class="card" data-animate><h3>อ่านกราฟอย่างไร</h3><p>เส้นหลักคือความหนาแน่นของผู้คนในช่วงเวลา ส่วนเส้นประคือร้านที่เปลี่ยนเมนูรายวัน เลือกแท็บเพื่อดูช่วงเวลาอื่น</p></div>
      </aside>
    </div>
  </div>
  ${foot("หลักฐาน · ช่วงเวลาของรสชาติ", "๐๔")}
</section>

<section class="slide" data-n="05">
  ${head("๕", "ภาพเล่าเรื่อง", "บทที่ ๓ · แสงและควัน")}
  <div class="content">
    <div class="ed-mosaic-head">
      <h2 lang="th" data-animate>ห้าภาพจากย่านหนึ่งคืน<br>ที่กลิ่นยังนำทางได้</h2>
      <p data-animate>บันทึกภาพภาคสนามระหว่างรอยต่อของมื้อเย็นและมื้อดึก ทุกภาพกดขยายได้</p>
    </div>
    <div class="mosaic m5 ed-mosaic" data-animate>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Bangkok_street_food_-_Jay_Fai_-_51444507052.jpg/1280px-Bangkok_street_food_-_Jay_Fai_-_51444507052.jpg" alt="พ่อค้าอาหารริมถนนกำลังทำงานในครัว" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Bangkok_street_food_-_Jay_Fai_-_51444507052.jpg" target="_blank" rel="noopener">Streets of Food / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/DZ3_0648_Grilled_chicken_wings_and_skewered_seafood_sizzle_over_coals_at_a_busy_Thai_street_food_stall.jpg/1280px-DZ3_0648_Grilled_chicken_wings_and_skewered_seafood_sizzle_over_coals_at_a_busy_Thai_street_food_stall.jpg" alt="ปีกไก่และซีฟู้ดย่างบนเตาถ่าน" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DZ3_0648_Grilled_chicken_wings_and_skewered_seafood_sizzle_over_coals_at_a_busy_Thai_street_food_stall.jpg" target="_blank" rel="noopener">PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/DSCF0483_Street_food_buffet_trays_filled_with_steaming_noodle_dishes_and_tongs_ready_for_serving_at_a_busy_night_market.jpg/1280px-DSCF0483_Street_food_buffet_trays_filled_with_steaming_noodle_dishes_and_tongs_ready_for_serving_at_a_busy_night_market.jpg" alt="ถาดบะหมี่ร้อน ๆ ในตลาดกลางคืน" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DSCF0483_Street_food_buffet_trays_filled_with_steaming_noodle_dishes_and_tongs_ready_for_serving_at_a_busy_night_market.jpg" target="_blank" rel="noopener">PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/DSCF0925_Entrance_to_a_lively_night_market_brightly_lit_with_string_lights_and_stalls_under_a_blue_sign_in_Thai.jpg/1280px-DSCF0925_Entrance_to_a_lively_night_market_brightly_lit_with_string_lights_and_stalls_under_a_blue_sign_in_Thai.jpg" alt="ทางเข้าตลาดกลางคืนที่ประดับไฟ" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DSCF0925_Entrance_to_a_lively_night_market_brightly_lit_with_string_lights_and_stalls_under_a_blue_sign_in_Thai.jpg" target="_blank" rel="noopener">PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Pad_Thai_tofu_and_veg_-_Mint_Thai_AUD9.jpg/1280px-Pad_Thai_tofu_and_veg_-_Mint_Thai_AUD9.jpg" alt="จานผัดไทยที่ปรุงเสร็จแล้ว" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Pad_Thai_tofu_and_veg_-_Mint_Thai_AUD9.jpg" target="_blank" rel="noopener">avlxyz / Wikimedia Commons (CC BY-SA 2.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("ภาพเล่าเรื่อง · แสงและควัน", "๐๕")}
</section>

<section class="slide" data-n="06">
  ${head("๖", "บทสัมภาษณ์", "บทที่ ๔ · คนที่ยังยืนอยู่")}
  <div class="content ed-interview">
    <div class="ed-portrait-wrap" data-animate>
      <div class="media" data-zoom>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Bangkok_Thailand_Street_Food_Seller.JPG/1280px-Bangkok_Thailand_Street_Food_Seller.JPG" alt="พ่อค้าอาหารริมถนนในกรุงเทพฯ" loading="lazy" decoding="async">
        <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Bangkok_Thailand_Street_Food_Seller.JPG" target="_blank" rel="noopener">ภาพ: Alex Kovacheva / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
      </div>
      <span class="ed-portrait-label">เสียงจากแผงลอย</span>
    </div>
    <div class="ed-interview-copy">
      <div class="eyebrow" data-animate>สัมภาษณ์ · ตัวอย่างบทสนทนา</div>
      <blockquote class="quote" data-words>“ถ้าลูกค้าจำรสได้<br>เขาจะกลับมาเอง<br>ไม่ต้องมีป้ายใหญ่”</blockquote>
      <div class="ed-byline" data-animate><strong>ป้าสมศรี · พ่อค้าตัวอย่าง</strong><span>เยาวราช</span><span>บันทึกเมื่อ ๒๒ พฤศจิกายน ๒๕๖๙</span></div>
    </div>
  </div>
  ${foot("บทสัมภาษณ์ · คนที่ยังยืนอยู่", "๐๖")}
</section>

<section class="slide" data-n="07">
  ${head("๗", "ลำดับเวลา", "บทที่ ๕ · เมืองในสี่จังหวะ")}
  <div class="content ed-timeline">
    <div>
      <div class="eyebrow" data-animate>Timeline · จากกลิ่นสู่แผนที่</div>
      <h2 lang="th" data-animate>สี่จังหวะที่ทำให้</h2>
      <h2 lang="th" data-animate>ย่านหนึ่งกลายเป็นความทรงจำ</h2>
      <div class="ed-years" aria-hidden="true">๐๔<small>ยุคของรสชาติ</small></div>
    </div>
    <ol class="timeline" data-animate>
      <li><time>ทศวรรษ ๒๕๑๐</time><strong>ตลาดเช้าย้ายถนน</strong><span>ครัวเรือนเริ่มใช้ทางเท้าเป็นพื้นที่พบปะ</span></li>
      <li><time>ทศวรรษ ๒๕๓๐</time><strong>รุ่นที่สองรับช่วง</strong><span>สูตรเดิมถูกจดจำผ่านการลงมือทำ ไม่ใช่ตำรา</span></li>
      <li><time>ทศวรรษ ๒๕๕๐</time><strong>เมืองเร่งความเร็ว</strong><span>เวลาเปิดร้านสั้นลง แต่ช่วงดึกยาวขึ้น</span></li>
      <li><time>๒๕๖๙</time><strong>รสชาติกลับมาเป็นแผนที่</strong><span>คนรุ่นใหม่ตามหากลิ่นเดิมผ่านเรื่องเล่าและภาพ</span></li>
    </ol>
  </div>
  ${foot("ลำดับเวลา · เมืองในสี่จังหวะ", "๐๗")}
</section>

<section class="slide" data-n="08">
  ${head("๘", "บันทึกข้างเรื่อง", "บทที่ ๖ · สิ่งที่พบระหว่างทาง")}
  <div class="content">
    <div class="ed-facts-head">
      <h2 lang="th" data-animate>สิ่งที่กลิ่นบอกเรา<br>ก่อนแผนที่จะเริ่มพูด</h2>
      <span class="ed-fact-label" data-animate>Field notes · ๐๘</span>
    </div>
    <div class="bento ed-facts">
      <div class="card ed-fact-dark h2" data-animate><span class="ph-icon" data-phosphor-icon="map-pin-line" data-phosphor-weight="regular" aria-hidden="true"></span><div><div class="ed-fact-no">๓</div><h3>พื้นที่เมืองที่กลิ่นอาหารทำหน้าที่เป็นป้ายนำทาง</h3><p>แม้หมายเลขบ้านจะเปลี่ยน ผู้คนยังใช้ร้านอาหารและกลิ่นเป็นจุดอ้างอิงของย่าน</p></div></div>
      <div class="card" data-animate><span class="ph-icon" data-phosphor-icon="clock" data-phosphor-weight="regular" aria-hidden="true"></span><h3>ความเร็วเป็นส่วนผสม</h3><p>ครัวที่เร็วที่สุดมักอยู่ตรงจุดตัดของการเดินทาง ไม่ใช่จุดที่คนตั้งใจมา</p></div>
      <div class="card ed-fact-accent" data-animate><span class="ph-icon" data-phosphor-icon="users-three" data-phosphor-weight="regular" aria-hidden="true"></span><h3>โต๊ะคือห้องรับแขก</h3><p>คนแปลกหน้าแชร์ความเห็นเรื่องรสชาติโดยไม่ต้องรู้ชื่อกัน</p></div>
      <div class="card w2" data-animate><span class="ph-icon" data-phosphor-icon="notebook" data-phosphor-weight="regular" aria-hidden="true"></span><h3>บันทึกจากกองบรรณาธิการ</h3><p>ข้อสังเกตเหล่านี้เป็นบันทึกภาคสนามเชิงบรรยาย ไม่ได้สรุปแทนประสบการณ์ของทุกคนในเมือง</p><span class="ed-frag" data-step="1">ข้อสังเกตเพิ่มเติม: เวลาที่คนยอมยืนรอ มักบอกความสำคัญของร้านได้แม่นกว่าป้ายโฆษณา</span></div>
    </div>
  </div>
  ${foot("บันทึกข้างเรื่อง · สิ่งที่พบระหว่างทาง", "๐๘")}
</section>

<section class="slide ed-closing" data-n="09">
  ${head("๙", "แหล่งข้อมูล", "ปิดฉบับ")}
  <div class="content ed-sources">
    <div>
      <div class="eyebrow" data-animate>Sources · Credits</div>
      <h2 lang="th" data-animate>เรื่องนี้ไม่ได้จบที่โต๊ะอาหาร</h2>
      <p class="lead" data-animate>เมื่อภาพและความทรงจำถูกจัดเก็บอย่างรับผิดชอบ เมืองก็มีหลักฐานให้คนรุ่นต่อไปได้กลับมาอ่านและตั้งคำถามใหม่</p>
      <ol class="ed-source-list">
        <li>บันทึกภาคสนามตัวอย่างของกองบรรณาธิการ นครา ฉบับที่ ๑๘</li>
        <li>บทสนทนาตัวอย่างจากพื้นที่เยาวราชและตลาดกลางคืน (ข้อมูลสาธิต)</li>
        <li>ภาพจาก Wikimedia Commons ผ่าน Openverse ตามเครดิตที่กำกับใต้ภาพ</li>
      </ol>
      <div class="ed-source-note">เทมเพลตตัวอย่าง: ชื่อบุคคล องค์กร และข้อมูลภาคสนามเป็นเนื้อหาสมมติเพื่อสาธิตการเล่าเรื่อง</div>
    </div>
    <aside class="ed-sources-card" data-animate>
      <span class="ph-icon" data-phosphor-icon="books" data-phosphor-weight="regular" aria-hidden="true"></span>
      <h3>เครดิตภาพ</h3>
      <p>Radek Kucharski · Marcin Konsek · Streets of Food · PattayaPatrol · Alex Kovacheva · avlxyz</p><p>ภาพทุกภาพใช้ภายใต้ CC BY, CC BY-SA หรือ CC0 ตามที่ระบุใต้ภาพ</p>
    </aside>
  </div>
  ${foot("นครา · ฉบับที่ ๑๘", "๐๙")}
</section>
`,
};
