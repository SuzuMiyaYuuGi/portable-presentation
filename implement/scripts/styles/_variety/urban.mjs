// Urban Grid upgrade: a city-mobility and district-regeneration proposal with civic signage, transit geometry and hard lateral motion.
// Keeps Oswald + Prompt and the concrete/orange/lime palette, then adds street-section maps, photo evidence and layered municipal texture.
const S = '[data-style="urban"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>เขตเมืองตัวอย่าง · โครงการย่าน 07</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ประชาพิจารณ์ 18 ธ.ค. 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

const coverPhoto = "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&h=900&q=72";
const beforePhoto = "https://upload.wikimedia.org/wikipedia/commons/2/28/Belfast_City_-_Intersection_Callender_Street_%26_Castle_Lane_%285701726095%29.jpg";
const plazaPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Pedestrian_Plaza_%28221090079%29.jpeg/1280px-Pedestrian_Plaza_%28221090079%29.jpeg";
const heraldPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Herald_Square_td_%282022-11-13%29_006_-_Pedestrian_Plaza.jpg/1280px-Herald_Square_td_%282022-11-13%29_006_-_Pedestrian_Plaza.jpg";
const squarePhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Republic_Square_%2813807400154%29.jpg/1280px-Republic_Square_%2813807400154%29.jpg";
const skylinePhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/San_Jose_Skyline_Silicon_Valley.jpg/1280px-San_Jose_Skyline_Silicon_Valley.jpg";
const bikePhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Arcovia_City_Bicycle_Lane.jpg/1280px-Arcovia_City_Bicycle_Lane.jpg";

export default {
  id: "urban",
  extends: true,
  category: "project",
  register: "project",
  transition: "slide",
  credits: "Cover: Sean Pollock / Unsplash (Unsplash License). Street evidence: William Murphy / Wikimedia Commons (CC BY-SA 2.0); Francisco Anzola / Wikimedia Commons (CC BY 3.0); Tdorante10 / Wikimedia Commons (CC BY-SA 4.0); Jorge Láscar / Wikimedia Commons (CC BY 2.0); Michael / Wikimedia Commons (CC BY 2.0); Matthew Gan / Wikimedia Commons (CC BY-SA 4.0). Transit map and street diagrams are original inline SVG.",
  routing: {
    useWhen: "A city authority, mobility team or regeneration project needs to explain a district intervention with evidence and accountability",
    fonts: "Oswald EN · Prompt TH",
    grammar: "concrete grid fields, municipal sign blocks, transit lines, orange safety marks, lime wayfinding, hard lateral reveals",
    avoid: "generic graffiti fonts, faux grime, unreadable collisions, decorative maps that show no route logic",
  },
  css: String.raw`
/* Keep the departing scene still while the incoming panel travels over it. */
html${S}[data-transition] .deck[data-dir] .slide.leaving{animation:none}

html${S}{--a1:#ff5a1f;--a2:#17191a;--a3:#d7ff39;--grad:linear-gradient(90deg,#ff5a1f,#d7ff39);--bg0:#aaaeb0;--bg1:#e3e3dc;--ink:#151718;--muted:#404649;--line:#17191a;--glass:#e9e9e1;--soft:#c1c5c4;--on-a1:#fff;--slide-bg:#d1d3d0;--media-r:2px;--person-r:2px;--th-ink:#fff;
  --sans:"Oswald","Prompt","Leelawadee UI",sans-serif;--display:"Oswald","Prompt","Leelawadee UI",sans-serif}
${S} .bg{background:linear-gradient(125deg,#bfc3c4,#e5e4dc 48%,#aeb4b5)}
${S} .bg::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 82% 4%,rgba(255,90,31,.17),transparent 31%),radial-gradient(ellipse at 8% 80%,rgba(215,255,57,.15),transparent 26%)}
${S} .bg::after{opacity:.28;background-image:linear-gradient(90deg,#17191a 1px,transparent 1px),linear-gradient(#17191a 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(90deg,#000,transparent 65%)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:32px 44px 21px;background:
  linear-gradient(115deg,rgba(255,255,255,.35),transparent 38%),
  radial-gradient(ellipse at 84% 13%,rgba(255,90,31,.1),transparent 23%),
  repeating-linear-gradient(90deg,rgba(23,25,26,.035) 0 1px,transparent 1px 72px),
  linear-gradient(135deg,#d6d7d2,#bfc4c3 58%,#d9d8ce)}
${S} .slide::before{left:0;right:0;top:0;height:14px;background:repeating-linear-gradient(90deg,#17191a 0 72px,#d7ff39 72px 104px,#ff5a1f 104px 114px);opacity:1}
${S} .slide::after{right:15px;top:9%;bottom:auto;font-family:var(--display);font-size:min(250px,27vh);font-weight:700;color:rgba(255,90,31,.08);-webkit-text-stroke:1px rgba(23,25,26,.16);letter-spacing:-.06em}
${S} .header{height:58px;padding-bottom:10px;border-bottom:3px solid #17191a;position:relative}
${S} .header::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:3px;background:linear-gradient(90deg,#ff5a1f 0 22%,#17191a 22% 100%)}
${S} .brand-text strong{color:#151718;font-size:14px;text-transform:uppercase;letter-spacing:.03em}
${S} .brand-text span{color:#444a4c;font-size:11px;letter-spacing:.1em}
${S} .kicker{color:#151718;font-size:12.5px;letter-spacing:.06em}
${S} .kicker b{color:#b83a10}
${S} .mark{width:49px;height:49px;border-radius:0;background:#17191a;color:#d7ff39;border:3px solid #17191a;box-shadow:7px 7px 0 #ff5a1f;transform:rotate(-1deg)}
${S} .mark .ph-icon{width:26px;height:26px}
@media(min-width:721px){html${S}{--hdr-ink:#151718;--hdr-muted:#444a4c;--hdr-accent:#b83a10}}
${S} h1,${S} h2,${S} h3{color:#151718;font-family:var(--display);text-transform:uppercase;letter-spacing:-.025em}
${S} h1{font-size:clamp(42px,5.2vw,73px);line-height:1.24;font-weight:700}
${S} h2{font-size:clamp(31px,3.4vw,47px);line-height:1.27;margin-bottom:12px;font-weight:700}
${S} h3{line-height:1.35;font-weight:600}
${S} p,${S} .lead,${S} .stat-label,${S} .card p,${S} .timeline span,${S} .itinerary p{color:#404649}
${S} .lead{color:#2d3436;font-size:clamp(18px,1.7vw,22px);line-height:1.58}
${S} .eyebrow{color:#b83a10;letter-spacing:.1em;font-weight:700}
${S} .eyebrow::before{width:30px;height:4px;border-radius:0;background:#ff5a1f}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#b83a10;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .itinerary li,${S} .tier{border-radius:0;border:3px solid #17191a;background:linear-gradient(145deg,#eeeee6,#d3d6d3);box-shadow:8px 8px 0 #17191a;backdrop-filter:none;position:relative;overflow:hidden}
${S} .card::before{content:"";position:absolute;inset:7px;border:1px solid rgba(23,25,26,.18);pointer-events:none}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:3px solid #17191a}
${S} .card.a1::after,${S} .card.a2::after,${S} .card.a3::after{content:"";position:absolute;left:0;top:0;width:7px;height:64px;background:#ff5a1f}
${S} .card.a2::after{background:#d7ff39}${S} .card.a3::after{background:#17191a}
${S} .banner{border-radius:0;background:linear-gradient(135deg,#ff5a1f,#e44512);border:4px solid #17191a;box-shadow:10px 10px 0 #17191a;color:#151718}
${S} .banner :is(h3,p,.num,strong){color:#151718!important}
${S} .tag,${S} .pill{border-radius:0;background:#17191a;color:#fff;border:2px solid #17191a;backdrop-filter:none;font-weight:600}
${S} .mini-table th{background:#17191a;color:#fff;letter-spacing:.05em;text-transform:none}
${S} .mini-table td{color:#303638;border-color:rgba(23,25,26,.24)}
${S} .fill{background:linear-gradient(90deg,#ff5a1f,#d7ff39)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#d7ff39,#ff5a1f)}
${S} .timeline::before{background:linear-gradient(90deg,#ff5a1f,#17191a,#d7ff39)}
${S} .timeline li::before{border-radius:0;border-color:#17191a;background:#d7ff39;box-shadow:4px 4px 0 #17191a}
${S} .timeline time{color:#b83a10}
${S} .pricing{gap:16px}
${S} .tier{padding:21px;overflow:hidden}
${S} .tier.featured{background:linear-gradient(145deg,#d7ff39,#b5dd1f);transform:translateY(-6px);box-shadow:10px 10px 0 #17191a}
${S} .tier .price{color:#151718}
${S} .tier.featured :is(h3,.price,li,.stat-label){color:#151718!important}
${S} .status{color:#2e4320}
${S} .status::before{border-radius:0;background:#2f7a36}
${S} .status.warn{color:#6f3b00}${S} .status.warn::before{background:#ff8b1a}${S} .status.bad{color:#8b1b1b}${S} .status.bad::before{background:#c72b2b}
${S} .ph-icon{width:25px;height:25px}
${S} .slide.active [data-animate]{animation-name:urbanBuild;animation-duration:.74s}
${S} .slide.active [data-words] .w{animation-name:urbanWord;animation-duration:.82s}
${S} [data-dir] .slide.active{animation-name:urbanEnter}
@keyframes urbanBuild{0%{opacity:0;transform:translate(-28px,8px);clip-path:inset(-.25em 100% -.25em -.25em)}62%{opacity:1;transform:translate(4px,0);clip-path:inset(-.25em)}100%{opacity:1;transform:none;clip-path:inset(-.25em)}}
@keyframes urbanWord{0%{opacity:0;transform:translateX(-.45em);clip-path:inset(-.2em 100% -.2em -.2em)}68%{opacity:1;transform:translateX(.04em);clip-path:inset(-.2em)}100%{opacity:1;transform:none;clip-path:inset(-.2em)}}
@keyframes urbanEnter{from{opacity:0;transform:translateX(4%);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes urbanShimmer{0%,54%{transform:translateX(-135%) skewX(-16deg)}100%{transform:translateX(235%) skewX(-16deg)}}
@keyframes urbanDash{to{stroke-dashoffset:0}}
@keyframes urbanSignal{0%,100%{opacity:.55}50%{opacity:1}}

/* street texture layers: grid, large plan number, signal bands and warning marks */
${S} .fx{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
${S} .fx::before{content:"";position:absolute;inset:-12% -8%;background:
  radial-gradient(ellipse at 11% 16%,rgba(255,255,255,.22),transparent 24%),
  radial-gradient(ellipse at 79% 4%,rgba(255,90,31,.12),transparent 22%),
  repeating-linear-gradient(135deg,rgba(23,25,26,.055) 0 2px,transparent 2px 17px)}
${S} .fx::after{content:"";position:absolute;right:-3%;top:-2%;width:31%;height:105%;background:linear-gradient(90deg,transparent,rgba(255,90,31,.06)),repeating-linear-gradient(0deg,rgba(23,25,26,.07) 0 1px,transparent 1px 58px);clip-path:polygon(20% 0,100% 0,100% 100%,0 100%)}
${S} .fx i{position:absolute;display:block}
${S} .fx i:nth-child(1){width:9px;height:9px;right:2.2%;top:30%;background:#ff5a1f;box-shadow:0 98px 0 #17191a,0 160px 0 #d7ff39,0 262px 0 #ff5a1f;animation:urbanSignal 3.6s steps(2,end) infinite}
${S} .fx i:nth-child(2){width:250px;height:250px;right:-80px;bottom:-120px;border:2px solid rgba(23,25,26,.18);border-radius:50%}
${S} .fx i:nth-child(3){left:8%;right:8%;top:24%;height:1px;background:linear-gradient(90deg,transparent,rgba(23,25,26,.18),transparent);box-shadow:0 210px rgba(23,25,26,.1),0 370px rgba(255,90,31,.13)}
${S} .fx b{position:absolute;left:42%;top:-25%;width:12%;height:150%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.15),transparent);transform:rotate(12deg);animation:urbanShimmer 9s ease-in-out infinite}

/* cover */
${S} .s-cover{--cover-ink:#f7f6ed;--cover-muted:#e3e1d7;--scrim:linear-gradient(90deg,rgba(9,12,13,.95) 0%,rgba(9,12,13,.83) 38%,rgba(9,12,13,.58) 72%,rgba(9,12,13,.32) 100%)}
${S} .s-cover .content{max-width:min(860px,70vw)}
${S} .s-cover .cover-media img{opacity:.92}
${S} .urban-cover .content{justify-content:center;width:min(880px,72vw);padding:26px 30px 24px;background:linear-gradient(90deg,rgba(9,12,13,.9),rgba(9,12,13,.61) 76%,rgba(9,12,13,.1));border-left:7px solid #ff5a1f;box-shadow:12px 12px 0 rgba(23,25,26,.25)}
${S} .s-cover :is(h1,h2,h3,.brand-text strong){color:#f7f6ed!important}
${S} .s-cover .brand-text span{color:#d7ff39!important;background:#17191a!important;padding:3px 8px;display:inline-block}
${S} .s-cover .lead{color:#eeece4!important}
${S} .s-cover .eyebrow{color:#d7ff39!important}
${S} .s-cover :is(.kicker,.footer span){background:#17191a!important;color:#f7f6ed!important;padding:6px 11px;border-radius:0;box-shadow:4px 4px 0 #ff5a1f}
${S} .s-cover .kicker b{color:#d7ff39!important}
${S} .cover-credit{position:absolute;right:0;bottom:75px;z-index:4;max-width:360px;color:#f2f1ea;background:rgba(9,12,13,.82);border:2px solid #ff5a1f;padding:7px 11px;font-size:12px;line-height:1.45}
${S} .urban-cover .cover-facts{display:flex;gap:9px;flex-wrap:wrap;margin-top:19px}
${S} .urban-cover .cover-facts span{background:rgba(23,25,26,.78);border:1px solid rgba(215,255,57,.55);padding:7px 10px;font-size:13.5px;color:#f3f2e9}
${S} .urban-cover .route-tag{display:flex;align-items:center;gap:8px;margin-top:17px;color:#f6f5ed;font-size:13.5px;text-transform:uppercase;letter-spacing:.04em;background:rgba(23,25,26,.86);padding:8px 10px;width:fit-content}
${S} .urban-cover .route-tag span{background:#17191a!important;color:#fff!important;padding:4px 7px}
${S} .urban-cover .route-tag::before{content:"";width:56px;height:3px;background:#ff5a1f;box-shadow:62px 0 #d7ff39}

/* problem stats */
${S} .problem-grid{display:grid;grid-template-columns:minmax(300px,.78fr) minmax(0,1.22fr);gap:18px;min-height:0;align-items:stretch}
${S} .problem-hero{position:relative;padding:24px;background:linear-gradient(145deg,#17191a,#2e3131);color:#f7f6ed;border:4px solid #17191a;box-shadow:10px 10px 0 #ff5a1f;overflow:hidden}
${S} .problem-hero::after{content:"47";position:absolute;right:-13px;bottom:-45px;font-family:var(--display);font-size:190px;line-height:1;color:rgba(215,255,57,.1);letter-spacing:-.06em}
${S} .problem-hero .eyebrow{display:inline-block;background:#17191a;color:#d7ff39!important;padding:5px 8px}
${S} .problem-hero h2{color:#fff;font-size:clamp(33px,3.4vw,47px);margin:0 0 9px;position:relative;z-index:2}
${S} .problem-hero p{color:#ddded9;font-size:15px}
${S} .problem-big{font-family:var(--display);font-size:clamp(100px,13vw,168px);line-height:1.12;letter-spacing:-.05em;color:#d7ff39;position:relative;z-index:1;display:block;margin:16px 0 28px;padding:0 0 24px}
${S} .problem-big small{font-size:.28em;color:#ff8b58}
${S} .problem-note{position:relative;z-index:1;display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13.5px;color:#f0efe7}
${S} .problem-note .ph-icon{color:#ff5a1f}
${S} .problem-cards{display:grid;grid-template-columns:1fr 1fr;gap:13px}
${S} .problem-cards .card{padding:17px 18px;min-height:0}
${S} .problem-cards .ph-icon{margin-bottom:9px;color:#b83a10}
${S} .problem-cards .big-number{font-size:clamp(38px,4vw,55px);line-height:1}
${S} .problem-cards .stat-label{font-size:13.5px;line-height:1.48}

/* transit map */
${S} .transit-layout{display:grid;grid-template-columns:minmax(0,1.52fr) minmax(280px,.48fr);gap:20px;align-items:stretch;min-height:0}
${S} .transit-map{position:relative;min-height:390px;border:4px solid #17191a;background:linear-gradient(145deg,#e8e8df,#c4c9c6);box-shadow:11px 11px 0 #ff5a1f;overflow:hidden}
${S} .transit-map::before{content:"";position:absolute;inset:9px;border:1px solid rgba(23,25,26,.24);z-index:1;pointer-events:none}
${S} .transit-map svg{position:absolute;inset:0;width:100%;height:100%}
${S} .transit-map .gridline{stroke:rgba(23,25,26,.14);stroke-width:1;fill:none}
${S} .transit-map .zone{fill:rgba(215,255,57,.13);stroke:rgba(23,25,26,.25);stroke-width:1;stroke-dasharray:6 7}
${S} .transit-map .line-a{fill:none;stroke:#ff5a1f;stroke-width:12;stroke-linecap:square;stroke-linejoin:bevel;pathLength:1;stroke-dasharray:1;stroke-dashoffset:1}
${S} .transit-map .line-b{fill:none;stroke:#17191a;stroke-width:8;stroke-linecap:square;stroke-linejoin:bevel;pathLength:1;stroke-dasharray:1;stroke-dashoffset:1}
${S} .transit-map .line-c{fill:none;stroke:#8eb40c;stroke-width:7;stroke-linecap:square;stroke-linejoin:bevel;pathLength:1;stroke-dasharray:1;stroke-dashoffset:1}
${S} .slide.active .transit-map [data-draw] path{animation:urbanDash 1.7s cubic-bezier(.6,0,.2,1) both}
${S} .transit-map .station{fill:#e9e9e0;stroke:#17191a;stroke-width:3}
${S} .transit-map .hub{fill:#d7ff39;stroke:#17191a;stroke-width:4}
${S} .transit-map .hotspot{width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:0;border:3px solid #17191a;background:#ff5a1f;color:#17191a;box-shadow:5px 5px 0 #17191a;font-size:13.5px}
${S} .transit-map .hotspot::after{border-radius:0;border-color:#17191a}
${S} .transit-map .hs-pop{background:#eeeee6;color:#17191a;border:3px solid #17191a;box-shadow:8px 8px 0 #ff5a1f;border-radius:0}
${S} .transit-map .hs-pop h3{font-size:16px;color:#17191a}
${S} .transit-map .hs-pop p{font-size:15px;color:#3e4446}
${S} .transit-side{display:flex;flex-direction:column;gap:12px}
${S} .transit-note{padding:15px 16px;background:#17191a;color:#f7f6ed;border-left:6px solid #d7ff39;box-shadow:6px 6px 0 #ff5a1f}
${S} .transit-note b{display:block;font-family:var(--display);font-size:19px;margin-bottom:3px;text-transform:uppercase}
${S} .transit-note span{display:block;font-size:13.5px;line-height:1.5;color:#e4e4de}
${S} .transit-key{display:flex;gap:9px;align-items:center;font-size:13.5px;color:#303638}
${S} .transit-key i{width:28px;height:5px;background:#ff5a1f;display:inline-block}
${S} .transit-key i:nth-child(2){background:#17191a}${S} .transit-key i:nth-child(3){background:#8eb40c}

/* before after */
${S} .redesign-wrap{display:grid;grid-template-columns:minmax(0,1.38fr) minmax(270px,.62fr);gap:20px;align-items:stretch;min-height:0}
${S} .street-ba{height:320px;min-height:0;--ar:16/8;border:4px solid #17191a;box-shadow:12px 12px 0 #ff5a1f;background:#a9adaa}
${S} .street-ba::before{content:"";position:absolute;inset:8px;z-index:2;border:1px solid rgba(255,255,255,.32);pointer-events:none}
${S} .street-ba .ba-label{background:#17191a;color:#fff;border-radius:0;border:2px solid #d7ff39;padding:6px 10px;font-size:13.5px}
${S} .street-ba .ba-label.r{border-color:#ff5a1f}
${S} .street-credit{font-size:13.5px;line-height:1.38;color:#303638;margin-top:5px}
${S} .street-credit a,${S} .cover-credit a{color:inherit;text-decoration:underline;text-decoration-color:rgba(255,90,31,.62);text-underline-offset:2px}
${S} .redesign-note{padding:21px 22px;border:4px solid #17191a;background:linear-gradient(145deg,#d7ff39,#b5dd1f);box-shadow:9px 9px 0 #17191a;display:flex;flex-direction:column;justify-content:center}
${S} .redesign-note .redesign-num{font-family:var(--display);font-size:70px;line-height:1.05;color:#17191a;letter-spacing:-.04em;padding-bottom:10px}
${S} .redesign-note h3{font-size:22px;margin:12px 0 7px}
${S} .redesign-note p{font-size:15px;line-height:1.56;color:#27300e}
${S} .redesign-note .tag{background:#17191a;border-color:#17191a;color:#d7ff39;margin-top:12px}

/* phased timeline */
${S} .phase-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:15px}
${S} .phase-head p{font-size:15px;max-width:600px}
${S} .phase-timeline{padding-top:42px;gap:14px;margin-top:4px}
${S} .phase-timeline::before{height:5px;background:linear-gradient(90deg,#ff5a1f,#17191a 54%,#d7ff39)}
${S} .phase-timeline li::before{top:-38px;width:22px;height:22px}
${S} .phase-timeline time{font-size:24px}
${S} .phase-timeline li{padding:15px 13px 13px;background:rgba(236,236,226,.86);border:2px solid #17191a;box-shadow:5px 5px 0 rgba(23,25,26,.22)}
${S} .phase-timeline strong{font-size:16px}
${S} .phase-timeline span{font-size:13.5px}
${S} .phase-sign{display:inline-flex;align-items:center;gap:8px;padding:7px 11px;margin-top:14px;background:#17191a;color:#fff;font-size:13.5px;border-left:5px solid #ff5a1f}

/* mosaic */
${S} .mosaic-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:11px}
${S} .mosaic-head p{font-size:15px;max-width:590px}
${S} .urban-mosaic{height:min(49vh,445px);gap:9px}
${S} .urban-mosaic .media{border:3px solid #17191a;border-radius:0;box-shadow:5px 5px 0 rgba(23,25,26,.35)}
${S} .urban-mosaic .media::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(8,11,12,.54),transparent 40%);pointer-events:none}
${S} .urban-mosaic .credit{font-size:12px;background:rgba(9,12,13,.88);border-radius:0;max-width:calc(100% - 12px)}
${S} .mosaic-caption{display:flex;justify-content:space-between;gap:16px;margin-top:8px;font-size:13.5px;color:#303638}
${S} .mosaic-caption .ph-icon{width:19px;height:19px;color:#b83a10}

/* budget */
${S} .budget-layout{display:grid;grid-template-columns:minmax(280px,.58fr) minmax(0,1.42fr);gap:22px;align-items:center;min-height:0}
${S} .budget-total{padding:23px 23px 20px;background:#17191a;color:#fff;border:4px solid #17191a;box-shadow:10px 10px 0 #d7ff39;position:relative;overflow:hidden}
${S} .budget-total::after{content:"฿";position:absolute;right:-17px;bottom:-54px;font-family:var(--display);font-size:180px;color:rgba(255,90,31,.18)}
${S} .budget-total .budget-label{display:inline-flex;width:fit-content;background:#d7ff39;color:#17191a;border-color:#d7ff39;padding:5px 8px;font-size:13.5px}
${S} .budget-total .budget-num{font-family:var(--display);font-size:clamp(65px,8vw,104px);line-height:1.04;color:#ff6f3b;letter-spacing:-.04em;position:relative;z-index:1;display:block;margin:12px 0 10px;padding-bottom:8px}
${S} .budget-total h3{color:#fff;font-size:21px;position:relative;z-index:1;margin-top:14px}
${S} .budget-total p{color:#d9dbd5;font-size:15px;position:relative;z-index:1}
${S} .budget-chart{padding:21px 22px;border:3px solid #17191a;background:rgba(236,236,226,.88);box-shadow:8px 8px 0 #17191a}
${S} .budget-chart .bar{grid-template-columns:190px 1fr 72px;gap:11px;margin:7px 0}
${S} .budget-chart .bar label{font-size:13.5px;color:#303638}
${S} .budget-chart .track{border-radius:0;height:15px;background:#c4c8c5;border:1px solid #17191a}
${S} .budget-chart .fill{border-radius:0}
${S} .budget-chart .bar strong{font-size:13.5px;color:#303638}
${S} .budget-foot{display:flex;justify-content:space-between;gap:14px;margin-top:12px;font-size:13.5px;color:#303638}

/* stakeholder compare */
${S} .stake-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:12px}
${S} .stake-head p{font-size:15px;max-width:620px}
${S} .urban-compare{grid-template-columns:1.08fr .92fr;align-items:stretch}
${S} .urban-compare .era{padding:20px 21px;box-shadow:7px 7px 0 #17191a}
${S} .urban-compare .era.old{background:linear-gradient(145deg,#c6c9c7,#afb4b2)}
${S} .urban-compare .era.now{background:linear-gradient(145deg,#eef0d5,#d7e8a0);border-color:#17191a}
${S} .urban-compare .era h3{font-size:23px;margin-bottom:5px}
${S} .urban-compare .era p{font-size:15px;line-height:1.55}
${S} .urban-compare .era ul{margin-top:9px;font-size:15.5px;line-height:1.52;color:#303638}
${S} .urban-compare .era li{margin:5px 0}
${S} .compare-role{display:flex;align-items:center;gap:8px;font-size:13.5px;color:#303638;margin-top:14px;padding-top:10px;border-top:2px solid #17191a}
${S} .compare-role .ph-icon{color:#b83a10}
${S} .compare-stamp{align-self:flex-end;margin-top:auto;padding:6px 10px;border:2px solid #17191a;font-weight:700;font-size:13.5px;background:#ff5a1f;color:#17191a;width:fit-content}
${S} .compare-stamp.now{background:#d7ff39}
${S} .urban-compare .era.col{display:flex;flex-direction:column}

/* KPI table */
${S} .kpi-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:11px}
${S} .kpi-head p{font-size:15px;max-width:600px;color:#17191a;font-weight:500}
${S} .kpi-table th{background:#17191a}
${S} .kpi-table td:first-child{font-weight:700;color:#17191a}
${S} .kpi-table tr:nth-child(2n) td{background:rgba(215,255,57,.08)}
${S} .kpi-table .status{font-size:13.5px}
${S} .kpi-foot{display:flex;justify-content:space-between;gap:14px;margin-top:9px;font-size:13.5px;color:#303638}

/* close */
${S} .urban-close .content{justify-content:center;width:min(880px,72vw);padding:25px 29px 23px;background:linear-gradient(90deg,rgba(9,12,13,.92),rgba(9,12,13,.66) 76%,rgba(9,12,13,.1));border-left:7px solid #d7ff39;box-shadow:12px 12px 0 rgba(23,25,26,.3)}
${S} .urban-close .closing-box{display:grid;grid-template-columns:minmax(0,1.1fr) auto;gap:20px;align-items:center;margin-top:18px;padding:19px 20px;background:rgba(23,25,26,.8);border:2px solid #ff5a1f}
${S} .urban-close .closing-box h3{color:#fff;font-size:23px;margin-bottom:4px}
${S} .urban-close .closing-box p{color:#e2e1d9;font-size:15px}
${S} .urban-close .closing-meta{display:grid;gap:7px;font-size:13.5px;color:#f1f0e7}
${S} .urban-close .closing-meta span{display:flex;gap:7px;align-items:center}
${S} .urban-close .closing-meta .ph-icon{width:19px;height:19px;color:#d7ff39}
${S} .urban-close .tag{display:inline-block;background:#d7ff39;color:#17191a;border-color:#d7ff39;margin-top:16px;position:relative}
html${S} .urban-close .kicker,html${S} .urban-close .kicker b{color:#fff!important;-webkit-text-fill-color:#fff!important}
html${S} .urban-close .kicker{background:#17191a!important;padding:4px 7px}
html${S} .urban-close .header .kicker,html${S} .urban-close .header .kicker b{color:#fff!important;-webkit-text-fill-color:#fff!important}
html${S} .slide.s-cover.urban-close .header .kicker{background:#17191a!important;color:#fff!important}
html${S} .slide.s-cover.urban-close .header .kicker b{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
@media(max-width:1000px){
  ${S} .problem-grid,${S} .transit-layout,${S} .redesign-wrap,${S} .budget-layout{grid-template-columns:1fr}
  ${S} .problem-cards{grid-template-columns:1fr 1fr}
  ${S} .transit-map{min-height:330px}
  ${S} .urban-close .closing-box{grid-template-columns:1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:27px 21px 25px;min-height:100svh;height:auto;overflow:visible}
  ${S} .content{overflow:visible}
  ${S} .header{height:auto;padding-bottom:12px}
  ${S} .urban-cover .content,.urban-close .content{width:100%;padding:20px 17px;border-left:4px solid #ff5a1f;box-shadow:7px 7px 0 rgba(23,25,26,.25)}
  ${S} .cover-credit{position:static;max-width:none;margin-top:15px}
  ${S} .problem-grid,${S} .problem-cards,${S} .transit-layout,${S} .redesign-wrap,${S} .budget-layout,${S} .urban-compare{grid-template-columns:1fr!important}
  ${S} .transit-map{min-height:430px}
  ${S} .problem-hero{min-height:300px}
  ${S} .problem-cards .card{min-height:145px}
  ${S} .street-ba{height:auto;min-height:0;max-height:none;aspect-ratio:16/10}
  ${S} .urban-mosaic{height:auto;grid-template-columns:1fr!important}
  ${S} .urban-mosaic .media{aspect-ratio:4/3}
  ${S} .budget-chart .bar{grid-template-columns:1fr auto}
  ${S} .budget-chart .bar label{grid-column:1/-1}
  ${S} .phase-timeline{grid-auto-flow:row;padding:0 0 0 34px}
  ${S} .phase-timeline::before{left:9px;right:auto;top:0;bottom:0;width:4px;height:auto;transform:none}
  ${S} .phase-timeline li::before{top:7px;left:-31px}
  ${S} .urban-close .closing-box{grid-template-columns:1fr}
  ${S} .fx{display:none}
}
@media print{
  ${S} .fx{display:block}
  ${S} .cover-credit,${S} .credit{print-color-adjust:exact;-webkit-print-color-adjust:exact}
}
`,
  slides: String.raw`
<section class="slide s-cover urban-cover active">
  <div class="cover-media"><img src="${coverPhoto}" alt="ภาพมุมสูงของถนนและอาคารในย่านเมือง" loading="eager" fetchpriority="high" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("01", "แผนฟื้นฟูย่าน", "ย่าน 07 · 1.8 ตร.กม.")}
  <div class="content">
    <div class="eyebrow" data-animate>เมืองที่เดินได้ · เมืองที่หายใจได้</div>
    <h1 data-words>คืนถนน<br>ให้คนเดิน</h1>
    <p class="lead" data-animate>แผนปรับย่านใจกลางเมือง 1.8 ตร.กม. ที่เริ่มจากทางเท้า จุดข้ามถนน และการเชื่อมต่อรถไฟฟ้า ไม่ใช่ทางด่วนอีกสาย</p>
    <div class="route-tag" data-animate><span>ทางเดินหลัก 4.2 กม. · 12 จุดเชื่อมต่อ</span></div>
    <div class="cover-facts" data-animate><span>งบประมาณ 248 ล้านบาท</span><span>ประชาพิจารณ์ 3 รอบ</span><span>เริ่มก่อสร้าง ก.พ. 2571</span></div>
  </div>
  <div class="cover-credit">ภาพ: Sean Pollock / Unsplash (Unsplash License)</div>
  ${foot("โครงการย่าน 07 · แผนปรับปรุงพื้นที่สาธารณะ", "01")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("02", "ปัญหาในพื้นที่", "หลักฐานจากฐานข้อมูลตัวอย่าง")}
  <div class="content">
    <div class="problem-grid">
      <div class="problem-hero" data-animate>
        <div class="eyebrow">ทางเท้าที่ขาดตอน</div>
        <div class="problem-big"><span data-count="47">47</span><small>%</small></div>
        <h2>ของถนนสายหลัก<br>ไม่มีทางเท้าใช้งานได้</h2>
        <p>ประชาชนต้องเดินปนกับรถจักรยานยนต์ใน 3 ช่วงเสี่ยงที่สุดของย่าน</p>
        <div class="problem-note"><span class="ph-icon" data-phosphor-icon="warning" data-phosphor-weight="regular" aria-hidden="true"></span><span>ช่วงเวลาเร่งด่วน 17:00–19:00 น.</span></div>
      </div>
      <div class="problem-cards">
        <div class="card a1" data-animate><span class="ph-icon" data-phosphor-icon="person-simple-walk" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="2.8" data-dec="1">2.8</span>x</div><div class="stat-label">ความเสี่ยงจากการเดินปนเลนรถจักรยานยนต์</div></div>
        <div class="card a2" data-animate><span class="ph-icon" data-phosphor-icon="bus" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="7">7</span></div><div class="stat-label">จุดเชื่อมต่อรถเมล์ที่ไม่มีร่มเงาและทางข้ามปลอดภัย</div></div>
        <div class="card a3" data-animate><span class="ph-icon" data-phosphor-icon="tree" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="18">18</span>%</div><div class="stat-label">พื้นที่ร่มเงาเทียบกับพื้นที่ทางเดินทั้งย่าน</div></div>
        <div class="card a1" data-animate><span class="ph-icon" data-phosphor-icon="users-three" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="24">24</span>K</div><div class="stat-label">คนเดินผ่านย่านนี้ในวันทำการทั่วไป</div></div>
      </div>
    </div>
  </div>
  ${foot("ปัญหาหน้างาน · ตัวเลขตัวอย่างเพื่อประกอบการตัดสินใจ", "02")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("03", "โครงข่ายการเดินทาง", "แตะสถานีเพื่อดูข้อมูล")}
  <div class="content">
    <div class="transit-layout">
      <div class="hotspots transit-map" data-animate>
        <svg viewBox="0 0 760 430" role="img" aria-label="แผนที่โครงข่ายรถไฟฟ้าและทางเดินในย่าน 07">
          <g aria-hidden="true"><path class="gridline" d="M0 72h760M0 145h760M0 218h760M0 291h760M0 364h760M76 0v430M152 0v430M228 0v430M304 0v430M380 0v430M456 0v430M532 0v430M608 0v430M684 0v430"/></g>
          <path class="zone" d="M64 300 104 196l96-64 113 27 54 96-42 100-145 53z"/>
          <g data-draw><path class="line-a" pathLength="1" d="M64 328 182 251l102 9 102-117 153 27 135-72"/><path class="line-b" pathLength="1" d="M144 383 205 281l119-51 110 41 132-9"/><path class="line-c" pathLength="1" d="M104 132 213 194l111 36 92 105 188 36"/></g>
          <g aria-hidden="true"><circle class="station" cx="182" cy="251" r="8"/><circle class="station" cx="284" cy="260" r="8"/><circle class="hub" cx="386" cy="143" r="12"/><circle class="station" cx="539" cy="170" r="8"/><circle class="station" cx="325" cy="335" r="8"/><circle class="station" cx="454" cy="380" r="8"/></g>
          <text x="34" y="37" fill="#17191a" font-family="Oswald, Prompt, sans-serif" font-size="24" font-weight="700">DISTRICT 07 · MOVE</text>
          <text x="36" y="56" fill="#404649" font-family="Oswald, Prompt, sans-serif" font-size="11" letter-spacing="3">TRANSIT + WALKING NETWORK</text>
          <text x="647" y="407" fill="#404649" font-family="Oswald, Prompt, sans-serif" font-size="10">N ↑</text>
        </svg>
        <button class="hotspot" style="--x:24%;--y:58%" aria-controls="urban-hs1" aria-expanded="false">01</button>
        <div class="hs-pop" id="urban-hs1" style="--x:24%;--y:58%" hidden><h3>สถานีกลางย่าน</h3><p>ทางออกใหม่ 2 จุด ลดระยะเดินข้ามถนนจาก 180 เมตร เหลือ 60 เมตร</p></div>
        <button class="hotspot" style="--x:50%;--y:34%" aria-controls="urban-hs2" aria-expanded="false">02</button>
        <div class="hs-pop" id="urban-hs2" style="--x:50%;--y:34%" hidden><h3>จุดเปลี่ยนเส้นทาง</h3><p>เชื่อมรถไฟฟ้าสายหลักกับรถเมล์สายรอง พร้อมทางเท้าร่มเงา</p></div>
        <button class="hotspot" style="--x:72%;--y:43%" aria-controls="urban-hs3" aria-expanded="false">03</button>
        <div class="hs-pop left" id="urban-hs3" style="--x:72%;--y:43%" hidden><h3>ทางเข้าโรงพยาบาล</h3><p>ปรับทางลาด 4 จุด และเพิ่มสัญญาณข้ามที่กดได้สำหรับผู้ใช้รถเข็น</p></div>
      </div>
      <aside class="transit-side" data-animate>
        <div class="transit-note"><b>4.2 กม. ที่เชื่อมกันจริง</b><span>ทางเดินหลักจะเชื่อมสถานี โรงเรียน โรงพยาบาล และตลาดเช้าเป็นเส้นเดียว</span></div>
        <div class="transit-note" style="border-left-color:#ff5a1f"><b>ไม่ใช่แค่ทางเท้า</b><span>ทุกสถานีมีจุดพัก ทางลาด และป้ายนำทางที่อ่านได้ในระยะ 20 เมตร</span></div>
        <div class="transit-key"><i></i><i></i><i></i><span>เส้นส้ม: ทางเดินหลัก · ดำ: รถไฟฟ้า · เขียว: เส้นทางจักรยาน</span></div>
        <p class="stat-label">แผนที่และจุดเชื่อมต่อเป็นตัวอย่างสำหรับการนำเสนอ</p>
      </aside>
    </div>
  </div>
  ${foot("แผนที่โครงข่าย · แตะหมุดเพื่อดูรายละเอียด", "03")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("04", "ปรับถนนใหม่", "ลากเส้นเทียบภาพ")}
  <div class="content">
    <h2 data-animate>จากถนนที่แบ่งเมือง<br>เป็นถนนที่รวมผู้คน</h2>
    <div class="redesign-wrap">
      <div data-animate>
        <div class="ba street-ba" data-label="ภาพถนนก่อนและหลังการปรับปรุง">
          <img src="${beforePhoto}" alt="ถนนในเมืองที่มีรถยนต์และคนเดินก่อนการปรับปรุง" loading="lazy" decoding="async">
          <img src="${plazaPhoto}" alt="ภาพถนนหลังการปรับปรุงเป็นพื้นที่คนเดิน" loading="lazy" decoding="async">
          <span class="ba-label l">ก่อนปรับปรุง</span><span class="ba-label r">หลังปรับปรุง · แนวคิด</span>
        </div>
        <div class="street-credit"><span>ภาพก่อนปรับปรุง: <a href="https://commons.wikimedia.org/wiki/File:Belfast_City_-_Intersection_Callender_Street_%26_Castle_Lane_%285701726095%29.jpg" target="_blank" rel="noopener">William Murphy / Wikimedia Commons (CC BY-SA 2.0)</a>.</span><br><span>ภาพแนวคิด: <a href="https://commons.wikimedia.org/wiki/File:Pedestrian_Plaza_%28221090079%29.jpeg" target="_blank" rel="noopener">Francisco Anzola / Wikimedia Commons (CC BY 3.0)</a>. ภาพจำลองต่างพื้นที่</span></div>
      </div>
      <aside class="redesign-note" data-animate>
        <div class="redesign-num"><span data-count="60">60</span>%</div>
        <h3>พื้นที่ถนนคืนให้การเดิน</h3>
        <p>ลดช่องจราจรจาก 4 เหลือ 2 ช่อง เพิ่มทางเท้าและพื้นที่รอรถเมล์ โดยยังคงทางเข้าสำหรับรถพยาบาลและรถส่งของ</p>
        <span class="tag">ทดลอง 90 วัน</span>
      </aside>
    </div>
  </div>
  ${foot("ทางเลือกการออกแบบ · เลื่อนแถบตรงกลางเพื่อเทียบภาพ", "04")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("05", "ลำดับดำเนินงาน", "แผน 18 เดือน")}
  <div class="content">
    <div class="phase-head"><div><div class="eyebrow" data-animate>ทดลองก่อนลงทุนเต็มรูปแบบ</div><h2 data-animate>ทำทีละช่วง<br>เพื่อให้เมืองยังเดินได้</h2></div><p data-animate>ทุกช่วงมีจุดตรวจวัดคนเดิน ความเร็วรถ และเสียงรบกวน ก่อนอนุมัติช่วงถัดไป</p></div>
    <ol class="timeline phase-timeline">
      <li data-animate><time>ม.ค. 2571</time><strong>ทดลองปิดช่องจราจร</strong><span>ติดตั้งชานชาลาชั่วคราว 12 จุด</span></li>
      <li data-animate><time>เม.ย. 2571</time><strong>ปรับทางเท้าและร่มเงา</strong><span>ปลูกต้นไม้ 180 ต้น พร้อมระบบน้ำ</span></li>
      <li data-animate><time>ส.ค. 2571</time><strong>เปิดจุดเชื่อมสถานี</strong><span>ทางลาด ป้ายนำทาง และไฟส่องสว่าง</span></li>
      <li data-animate><time>ธ.ค. 2571</time><strong>ประเมินผลรอบแรก</strong><span>รายงานต่อสภาอำเภอและชุมชน</span></li>
      <li data-animate><time>มิ.ย. 2572</time><strong>ขยายสู่ถนนสายรอง</strong><span>ปรับปรุง 3 ช่วงตามผลทดลอง</span></li>
    </ol>
    <div class="phase-sign" data-animate><span class="ph-icon" data-phosphor-icon="calendar-check" data-phosphor-weight="regular" aria-hidden="true"></span><span>หยุดงานช่วงเทศกาลและเปิดทางเข้าอาคารทุกวัน</span></div>
  </div>
  ${foot("แผนดำเนินงาน · ระยะเวลาและงบประมาณเป็นข้อมูลตัวอย่าง", "05")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("06", "ชีวิตของย่าน", "ภาพจากพื้นที่ใกล้เคียง")}
  <div class="content">
    <div class="mosaic-head"><div><div class="eyebrow" data-animate>ผู้คนคือตัวชี้วัดสำคัญ</div><h2 data-animate>ย่านนี้ไม่ได้มีแค่ถนน</h2></div><p data-animate>ภาพชุดนี้ใช้เล่าเส้นทางชีวิตประจำวัน ได้แก่ ทางเท้า ลานพัก ร้านค้า และทางเชื่อมที่ต้องทำงานร่วมกัน</p></div>
    <div class="mosaic urban-mosaic" data-animate>
      <figure class="media" data-zoom><img src="${coverPhoto}" alt="ภาพมุมสูงของเมืองและเส้นทางเดิน" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: Sean Pollock / Unsplash (Unsplash License)</figcaption></figure>
      <figure class="media" data-zoom><img src="${heraldPhoto}" alt="พื้นที่คนเดินในย่านเมืองที่มีผู้คนสัญจร" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Herald_Square_td_%282022-11-13%29_006_-_Pedestrian_Plaza.jpg" target="_blank" rel="noopener">ภาพ: Tdorante10 / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="${squarePhoto}" alt="ลานสาธารณะและอาคารโดยรอบในเมือง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Republic_Square_%2813807400154%29.jpg" target="_blank" rel="noopener">ภาพ: Jorge Láscar / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure>
      <figure class="media" data-zoom><img src="${bikePhoto}" alt="เส้นทางจักรยานในเมืองพร้อมทางเดินข้างเคียง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Arcovia_City_Bicycle_Lane.jpg" target="_blank" rel="noopener">ภาพ: Matthew Gan / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
    </div>
    <div class="mosaic-caption"><span><span class="ph-icon" data-phosphor-icon="magnifying-glass-plus" data-phosphor-weight="regular" aria-hidden="true"></span> คลิกภาพเพื่อขยาย</span><span>ภาพจากหลายเมือง · ใช้เพื่ออธิบายบรรยากาศ ไม่ใช่พื้นที่เดียวกัน</span></div>
  </div>
  ${foot("ชีวิตของย่าน · ภาพประกอบแนวคิดการปรับปรุง", "06")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("07", "งบประมาณ", "กรอบวงเงิน 248 ล้านบาท")}
  <div class="content">
    <div class="budget-layout">
      <div class="budget-total" data-animate><span class="tag budget-label">งบรวม 18 เดือน</span><div class="budget-num"><span data-count="248">248</span></div><h3>ล้านบาท</h3><p>พร้อมเงินสำรอง 12% สำหรับงานใต้ดินและงานปรับทางลาด</p></div>
      <div class="budget-chart" data-animate><div class="bars">
        <div class="bar"><label>ทางเท้าและทางข้าม</label><div class="track"><div class="fill" style="--w:100%"></div></div><strong>86 ล้าน</strong></div>
        <div class="bar"><label>ร่มเงาและพืชพรรณ</label><div class="track"><div class="fill" style="--w:54%"></div></div><strong>46 ล้าน</strong></div>
        <div class="bar"><label>จุดเชื่อมรถไฟฟ้า</label><div class="track"><div class="fill" style="--w:68%"></div></div><strong>58 ล้าน</strong></div>
        <div class="bar"><label>ระบบนำทางและไฟ</label><div class="track"><div class="fill" style="--w:39%"></div></div><strong>34 ล้าน</strong></div>
        <div class="bar"><label>บริหารโครงการและสำรอง</label><div class="track"><div class="fill" style="--w:28%"></div></div><strong>24 ล้าน</strong></div>
      </div></div>
    </div>
    <div class="budget-foot"><span>ตัวเลขเป็นประมาณการเพื่อการสื่อสาร · ต้องผ่านการตรวจแบบและราคากลาง</span><span>ไม่รวมค่าจัดซื้อที่ดิน</span></div>
  </div>
  ${foot("กรอบงบประมาณ · ต้องผ่านกระบวนการจัดซื้อจัดจ้าง", "07")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("08", "ผู้มีส่วนได้ส่วนเสีย", "สิทธิและหน้าที่")}
  <div class="content">
    <div class="stake-head"><div><div class="eyebrow" data-animate>ออกแบบบทบาทให้ชัด</div><h2 data-animate>ถนนที่ดี<br>ต้องมีเจ้าภาพหลายคน</h2></div><p data-animate>โครงการนี้ไม่ใช่แค่การก่อสร้าง แต่คือข้อตกลงเรื่องพื้นที่จอด การส่งของ และเวลาทำงานของร้านค้า</p></div>
    <div class="matrix urban-compare">
      <article class="era old col" data-animate><div class="eyebrow">แบบเดิม</div><h3>อาศัยเพียงการบังคับใช้</h3><p>แต่ละหน่วยงานดูแลคนละช่วง ถนนจึงไม่มีเจ้าภาพเดียวและข้อขัดแย้งตกถึงผู้เดินเท้า</p><ul><li>เทศบาลดูแลทางเท้า</li><li>ตำรวจจราจรดูแลการจอด</li><li>ร้านค้าจัดส่งบนช่องทางเดิน</li></ul><div class="compare-role"><span class="ph-icon" data-phosphor-icon="warning" data-phosphor-weight="regular" aria-hidden="true"></span><span>ผลลัพธ์: ทางเท้าไม่ต่อเนื่อง</span></div><span class="compare-stamp">ต้องประสานหลายฝ่าย</span></article>
      <article class="era now col" data-animate><div class="eyebrow">แบบที่เสนอ</div><h3>คณะทำงานย่านเดียว</h3><p>กำหนดเจ้าภาพรายช่วงถนนและช่องทางร้องเรียนเดียว ผู้เดินเท้าเห็นผลภายใน 7 วัน</p><ul><li>เทศบาลเป็นเจ้าภาพผังรวม</li><li>ร้านค้าร่วมกำหนดเวลาส่งของ</li><li>ชุมชนตรวจรับงานทุกช่วง</li></ul><div class="compare-role"><span class="ph-icon" data-phosphor-icon="users-three" data-phosphor-weight="regular" aria-hidden="true"></span><span>ผลลัพธ์: มีเจ้าภาพและเวลาตอบกลับ</span></div><span class="compare-stamp now">ทดลอง 12 เดือน</span></article>
    </div>
  </div>
  ${foot("บทบาทผู้มีส่วนได้ส่วนเสีย · คณะทำงานและกำหนดการเป็นข้อเสนอ", "08")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("09", "ตัวชี้วัด", "ติดตามทุก 3 เดือน")}
  <div class="content">
    <div class="kpi-head"><div><div class="eyebrow" data-animate>วัดผลที่คนรู้สึกได้</div><h2 data-animate>ไม่ใช่แค่รถเร็วขึ้น<br>แต่ต้องเดินง่ายขึ้น</h2></div><p data-animate>ใช้ข้อมูลสำรวจภาคสนามร่วมกับเซนเซอร์นับคนเดิน เพื่อไม่ให้ตัวเลขขึ้นอยู่กับความรู้สึกของฝ่ายใดฝ่ายหนึ่ง</p></div>
    <div class="table-scroll" data-animate>
      <table class="mini-table kpi-table">
        <thead><tr><th>ตัวชี้วัด</th><th>ฐานก่อนเริ่ม</th><th>เป้าหมาย 12 เดือน</th><th>ผู้เก็บข้อมูล</th><th>สถานะ</th></tr></thead>
        <tbody>
          <tr><td>จำนวนคนเดินบนทางเท้าหลัก</td><td>3,800 คน/วัน</td><td>5,500 คน/วัน</td><td>เทศบาล + เซนเซอร์</td><td><span class="status warn">รอวัดรอบแรก</span></td></tr>
          <tr><td>อุบัติเหตุระหว่างคนเดินกับรถ</td><td>11 ครั้ง/ปี</td><td>ไม่เกิน 4 ครั้ง/ปี</td><td>สถานีตำรวจพื้นที่</td><td><span class="status">ติดตามได้</span></td></tr>
          <tr><td>พื้นที่ร่มเงาตามแนวทางเดิน</td><td>18%</td><td>35%</td><td>สำนักสิ่งแวดล้อม</td><td><span class="status warn">อยู่ระหว่างปลูก</span></td></tr>
          <tr><td>เวลาข้ามถนนเฉลี่ย</td><td>4 นาที 30 วินาที</td><td>ไม่เกิน 2 นาที</td><td>ทีมสำรวจชุมชน</td><td><span class="status bad">ยังไม่ผ่าน</span></td></tr>
          <tr><td>ข้อร้องเรียนที่ปิดภายใน 7 วัน</td><td>ไม่มีข้อมูล</td><td>ร้อยละ 90</td><td>ศูนย์รับเรื่องย่าน</td><td><span class="status">ตั้งระบบแล้ว</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="kpi-foot"><span>ข้อมูลในตารางเป็นตัวอย่างสำหรับเทมเพลต</span><span>รายงานสาธารณะทุกไตรมาส</span></div>
  </div>
  ${foot("ตัวชี้วัด · วัดผลร่วมกับชุมชนและหน่วยงานพื้นที่", "09")}
</section>

<section class="slide s-cover urban-close">
  <div class="cover-media"><img src="${skylinePhoto}" alt="เส้นขอบฟ้าเมืองและพื้นที่สีเขียวโดยรอบ" loading="lazy" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("10", "ร่วมออกแบบย่าน", "รับฟังถึง 31 ม.ค. 2571")}
  <div class="content">
    <div class="eyebrow" data-animate>ถนนเป็นของทุกคน</div>
    <h1 data-words>ส่งเสียงของคุณ<br>ลงบนแผนที่เมือง</h1>
    <div class="closing-box" data-animate><div><h3>ร่วมประชาพิจารณ์รอบที่ 3</h3><p>ตรวจแบบทางเท้า เส้นทางรถเมล์ และจุดจอดส่งของ ก่อนคณะกรรมการอนุมัติแบบก่อสร้าง</p><span class="tag">ลงทะเบียนเข้าร่วม</span></div><div class="closing-meta"><span><span class="ph-icon" data-phosphor-icon="calendar-check" data-phosphor-weight="regular" aria-hidden="true"></span>18 ธ.ค. 2570 · 18:00 น.</span><span><span class="ph-icon" data-phosphor-icon="map-pin" data-phosphor-weight="regular" aria-hidden="true"></span>ศูนย์ชุมชนย่าน 07</span><span><span class="ph-icon" data-phosphor-icon="envelope-simple" data-phosphor-weight="regular" aria-hidden="true"></span>district07@example.org</span></div></div>
  </div>
  <div class="cover-credit">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:San_Jose_Skyline_Silicon_Valley.jpg" target="_blank" rel="noopener">Michael / Wikimedia Commons (CC BY 2.0)</a></div>
  ${foot("ร่วมออกแบบย่าน · ความคิดเห็นของคุณจะถูกบันทึกเป็นเอกสารสาธารณะ", "10")}
</section>
`,
};
