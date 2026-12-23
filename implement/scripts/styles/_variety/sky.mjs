// Open Sky upgrade: a climate-conscious airline route launch told with altitude, daylight and paper-ticket precision.
// Identity stays Jost + Prompt, blue horizon and warm coral sunlight; every slide adds cloud depth, route drawing and flight artifacts.
import { readFileSync } from 'node:fs';
const skyBackdrop = phase => readFileSync(new URL('../../assets/art/sky/' + phase + '.webp', import.meta.url),'base64');
const S = '[data-style="sky"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>อัลติจูดแอร์ · เส้นทางใหม่</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · เที่ยวบินเริ่ม 1 มีนาคม 2571</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

const skyPhoto = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&h=900&q=72";
const parisPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Paris_skyline_view_%28Unsplash%29.jpg/1280px-Paris_skyline_view_%28Unsplash%29.jpg";
const parisAltPhoto = "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3Vwd2s2MjI0NTU5My13aWtpbWVkaWEtaW1hZ2Uta293czdidzcuanBn.jpg";
const wingPhoto = "https://cdn.stocksnap.io/img-thumbs/960w/DD10104D23.jpg";
const tokyoPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Tokyo_skyline_seen_from_Tokyo_Skytree.jpg/1280px-Tokyo_skyline_seen_from_Tokyo_Skytree.jpg";
const seoulPhoto = "https://upload.wikimedia.org/wikipedia/commons/6/61/Downtown_Seoul_and_Seoul_City_Wall.jpg";

export default {
  id: "sky",
  extends: true,
  category: "travel",
  register: "tourism",
  transition: "rise",
  credits: "Cover and closing: Ross Parmly / Unsplash (Unsplash License). Destinations: Anthony Delanoix / Wikimedia Commons (CC0 1.0); Ruthsic / Wikimedia Commons (CC BY-SA 4.0); 서울연구원 / Wikimedia Commons (CC BY 4.0); Rawpixel / Rawpixel (CC0 1.0). Aircraft detail: JESHOOTS.com / StockSnap (CC0 1.0). Route illustration is original inline SVG.",
  routing: {
    useWhen: "An airline, airport or sustainable-travel campaign launches a route and wants an optimistic, premium invitation",
    fonts: "Jost EN · Prompt TH",
    grammar: "open sky gradients, drawn flight arcs, paper-ticket cutouts, sunlit cabin bands, buoyant rise motion, destination photography",
    avoid: "pale-blue corporate default, cloud icons as card badges everywhere, price pressure without an experience, vague climate claims",
  },
  css: String.raw`
/* The incoming slide moves across a still outgoing scene. */
html${S}[data-transition] .deck[data-dir] .slide.leaving{animation:none}
html${S}{--a1:#0f5ec7;--a2:#ed7354;--a3:#edb33f;--grad:linear-gradient(90deg,#0f5ec7,#ed7354);--bg0:#dff2ff;--bg1:#f9fcff;--ink:#102c49;--muted:#4f6880;--line:rgba(16,44,73,.18);--glass:#fffdf7;--soft:#cfe7f5;--on-a1:#fff;--slide-bg:#eaf7ff;--media-r:28px 7px 28px 7px;--person-r:50%;--th-ink:#fff;
  --sans:"Jost","Prompt","Leelawadee UI",sans-serif;--display:"Jost","Prompt","Leelawadee UI",sans-serif}
${S} .bg{background:radial-gradient(ellipse at 78% 2%,rgba(237,179,63,.34),transparent 28%),linear-gradient(180deg,#9ed8f7 0%,#d9effc 47%,#fff7e9 100%)}
${S} .bg::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 16% 20%,rgba(255,255,255,.92) 0 7%,transparent 9%),radial-gradient(ellipse at 29% 24%,rgba(255,255,255,.7) 0 6%,transparent 8%),radial-gradient(ellipse at 82% 75%,rgba(255,255,255,.7) 0 9%,transparent 11%)}
${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:36px 56px 23px;background:
  radial-gradient(ellipse at 80% 6%,rgba(237,179,63,.24),transparent 26%),
  radial-gradient(ellipse at 18% 78%,rgba(255,255,255,.54),transparent 25%),
  linear-gradient(180deg,#e8f7ff,#fdfcf3 76%,#fff6e7)}
${S} .slide::before{left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#0f5ec7 0 19%,#ed7354 19% 27%,#edb33f 27% 34%,transparent 34%);opacity:1}
${S} .slide::after{right:5vw;top:13%;bottom:auto;font-family:var(--display);font-size:min(208px,22vh);color:rgba(15,94,199,.05);-webkit-text-stroke:0;letter-spacing:-.075em;font-weight:700}
${S} .header{height:58px;padding-bottom:11px;border-bottom:1px solid rgba(15,94,199,.17)}
${S} .brand-text strong{color:#102c49;font-size:15px}
${S} .brand-text span{color:#4f6880;font-size:11px;letter-spacing:.12em}
${S} .kicker{color:#456078;font-size:12.5px;letter-spacing:.07em}
${S} .kicker b{color:#0f5ec7}
${S} .mark{width:49px;height:49px;border-radius:50%;background:#f5fbff;color:#0f5ec7;border:1px solid rgba(15,94,199,.24);box-shadow:0 12px 27px rgba(17,75,112,.2),inset 0 0 0 4px rgba(255,255,255,.6)}
${S} .mark .ph-icon{width:25px;height:25px}
@media(min-width:721px){html${S}{--hdr-ink:#102c49;--hdr-muted:#4f6880;--hdr-accent:#0f5ec7}}
${S} h1,${S} h2,${S} h3{color:#102c49;font-family:var(--display);letter-spacing:-.02em}
${S} h1{font-size:clamp(44px,5.4vw,74px);line-height:1.24}
${S} h2{font-size:clamp(32px,3.4vw,47px);line-height:1.27;margin-bottom:11px}
${S} h3{line-height:1.36}
${S} p,${S} .lead,${S} .stat-label,${S} .card p,${S} .timeline span,${S} .itinerary p{color:#4f6880}
${S} .lead{color:#2d4d68;font-size:clamp(18px,1.7vw,22px);line-height:1.58}
${S} .eyebrow{color:#0f5ec7;letter-spacing:.12em;font-weight:700}
${S} .eyebrow::before{width:30px;height:3px;border-radius:99px;background:linear-gradient(90deg,#0f5ec7,#ed7354,#edb33f)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#0f5ec7;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .itinerary li,${S} .tier{border-radius:30px 7px 30px 7px;border:1px solid rgba(16,44,73,.13);background:#fffdf8;box-shadow:0 16px 34px rgba(22,81,121,.13),8px 10px 0 rgba(15,94,199,.08);backdrop-filter:none}
${S} .card{position:relative;overflow:hidden}
${S} .card::before{content:"";position:absolute;inset:8px;border:1px solid rgba(15,94,199,.09);border-radius:23px 3px 23px 3px;pointer-events:none}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid rgba(16,44,73,.13)}
${S} .card.a1::after,${S} .card.a2::after,${S} .card.a3::after{content:"";position:absolute;left:0;top:0;width:6px;height:59px;background:#0f5ec7;border-radius:0 0 6px}
${S} .card.a2::after{background:#ed7354}
${S} .card.a3::after{background:#edb33f}
${S} .banner{border-radius:56px 9px 56px 9px;background:#0f5ec7;border:0;box-shadow:10px 12px 0 rgba(23,78,126,.18)}
${S} .banner :is(h3,p,.num,strong){color:#fff!important}
${S} .tag,${S} .pill{border-radius:999px;background:#f8fcff;color:#173d5e;border:1px solid rgba(15,94,199,.24);backdrop-filter:none}
${S} .mini-table{overflow:hidden}
${S} .mini-table th{background:#0f5ec7;color:#fff;letter-spacing:.05em;text-transform:none}
${S} .mini-table td{color:#35536c;border-color:rgba(15,94,199,.14)}
${S} .fill{background:linear-gradient(90deg,#0f5ec7,#ed7354)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#edb33f,#0f5ec7)}
${S} .timeline::before{background:linear-gradient(90deg,#0f5ec7,#ed7354)}
${S} .timeline li::before{border-color:#0f5ec7;background:#f9fcff;box-shadow:0 0 0 5px rgba(15,94,199,.1)}
${S} .timeline time{color:#0f5ec7}
${S} .itinerary li{padding:18px 19px 20px}
${S} .itinerary .day{color:#c75940}
${S} .pricing{gap:16px}
${S} .tier{padding:22px 22px 20px;position:relative;overflow:hidden}
${S} .tier::before{content:"";position:absolute;right:-22px;top:-22px;width:90px;height:90px;border:1px solid rgba(15,94,199,.18);border-radius:50%}
${S} .tier.featured{background:#0f5ec7;border-color:#0f5ec7;transform:translateY(-7px);box-shadow:9px 12px 0 rgba(15,94,199,.24),0 24px 48px rgba(15,94,199,.2)}
${S} .tier.featured :is(h3,.price,li,.stat-label){color:#fff!important}
${S} .tier.featured .price small{color:#d6eaff!important}
${S} .tier.featured .tag{background:#fff2ce;border-color:#edb33f;color:#7a4f00}
${S} .tier .price{color:#0f5ec7}
${S} .ph-icon{width:25px;height:25px}
${S} .media{background:#b7dff5}
${S} .credit{background:#061d32;color:#fff;font-size:12.5px;padding:5px 9px;border-radius:7px}
${S} .slide.active [data-animate]{animation-name:skyLift;animation-duration:.8s}
${S} .slide.active [data-words] .w{animation-name:skyWord;animation-duration:.88s}
${S} [data-dir] .slide.active{animation-name:skyEnter}
@keyframes skyLift{0%{opacity:0;transform:translateY(26px) scale(.98);}65%{opacity:1;transform:translateY(-3px) scale(1.004)}100%{opacity:1;transform:none;}}
@keyframes skyWord{0%{opacity:0;transform:translateY(.5em);}62%{opacity:1;transform:translateY(-.03em);filter:none}100%{opacity:1;transform:none;filter:none}}
@keyframes skyEnter{from{opacity:0;transform:translateY(2.8%) scale(.996);}to{opacity:1;transform:none;filter:none}}
@keyframes skyShimmer{0%,100%{transform:translateX(0);opacity:0}12%,78%{opacity:.9}90%,100%{transform:translateX(720px);opacity:0}}
@keyframes skyArc{to{stroke-dashoffset:0}}

/* atmosphere: three cloud tiers plus fine airway lines */
${S} .fx{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
${S} .fx::before{content:"";position:absolute;inset:-14% -10%;background:
  radial-gradient(ellipse at 14% 25%,rgba(255,255,255,.72) 0 7%,transparent 15%),
  radial-gradient(ellipse at 32% 24%,rgba(255,255,255,.58) 0 6%,transparent 13%),
  radial-gradient(ellipse at 88% 60%,rgba(255,244,210,.42) 0 9%,transparent 18%);
  opacity:.65}
${S} .fx::after{content:"";position:absolute;left:-5%;right:-5%;bottom:-16%;height:45%;background:
  radial-gradient(ellipse at 12% 76%,rgba(255,255,255,.93) 0 18%,transparent 19%),
  radial-gradient(ellipse at 33% 86%,rgba(224,244,255,.94) 0 22%,transparent 23%),
  radial-gradient(ellipse at 58% 78%,rgba(255,255,255,.82) 0 18%,transparent 19%),
  radial-gradient(ellipse at 86% 86%,rgba(255,249,232,.94) 0 24%,transparent 25%);transform:rotate(-2deg)}
${S} .fx i{position:absolute;display:block;border:1px solid rgba(15,94,199,.12);border-radius:50%}
${S} .fx i:nth-child(1){width:280px;height:280px;right:-85px;top:-130px}
${S} .fx i:nth-child(2){width:160px;height:160px;left:22%;top:-90px;border-color:rgba(237,179,63,.2)}
${S} .fx i:nth-child(3){width:6px;height:6px;left:14%;top:31%;background:#fff;border:0;box-shadow:0 0 12px #0f5ec7,70px 88px 0 rgba(237,115,84,.6),230px 10px 0 rgba(255,255,255,.8),760px 130px 0 rgba(237,179,63,.7)}
${S} .fx b{position:absolute;left:10%;right:9%;top:24%;height:1px;background:linear-gradient(90deg,transparent,rgba(15,94,199,.18),transparent);box-shadow:0 200px rgba(15,94,199,.09),0 350px rgba(237,115,84,.1)}

/* cover */
${S} .s-cover{--cover-ink:#fffdf4;--cover-muted:#e5eff7;--scrim:linear-gradient(90deg,rgba(4,30,55,.95) 0%,rgba(4,30,55,.84) 38%,rgba(4,30,55,.66) 72%,rgba(4,30,55,.48) 100%)}
${S} .s-cover .content{max-width:min(840px,68vw)}
${S} .s-cover .cover-media img{filter:saturate(.86) contrast(1.04)}
${S} .sky-cover .content,.sky-close .content{justify-content:center;width:min(840px,70vw);padding:26px 30px 24px;background:#051d34;border-left:3px solid #edb33f;border-radius:0 42px 8px 0}
${S} .s-cover :is(h1,h2,h3,.brand-text strong){color:#fffdf4!important}
${S} .s-cover :is(.kicker,.brand-text span,.footer span){color:#e5eff7!important}
${S} .s-cover .eyebrow{color:#ffe1a1!important}
${S} .s-cover .lead{color:#f1f6fb!important}
${S} .s-cover :is(.kicker,.footer span){background:rgba(4,30,55,.86)!important;color:#fffdf4!important;padding:6px 11px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.18)}
${S} .s-cover .kicker b{color:#ffe1a1!important}
${S} .sky-cover .header,${S} .sky-cover .footer{border-color:rgba(255,255,255,.25)}
${S} .sky-cover .eyebrow{color:#ffe1a1}
${S} .sky-cover .lead{color:#f1f6fb}
${S} .cover-credit{position:absolute;right:0;bottom:74px;z-index:4;max-width:330px;color:#f2f3ee;background:#061d32;border:1px solid rgba(255,255,255,.18);border-radius:20px 4px 20px 4px;padding:7px 12px;font-size:12px;line-height:1.45}
${S} .flight-strip{display:flex;align-items:center;gap:14px;margin-top:22px;padding:10px 13px;border:1px solid rgba(255,255,255,.28);background:#062741;border-radius:999px;max-width:540px}
${S} .flight-strip b{font-size:18px;color:#fff}
${S} .flight-strip span{font-size:13.5px;color:#e4edf3}
${S} .flight-strip .ph-icon{width:24px;height:24px;color:#edb33f}
${S} .route-pill{display:inline-flex;gap:8px;align-items:center;white-space:nowrap}
${S} .route-pill::after{content:"";display:inline-block;width:44px;height:1px;background:#edb33f;box-shadow:0 0 8px rgba(237,179,63,.6)}

/* route map */
${S} .route-layout{display:grid;grid-template-columns:minmax(0,1.54fr) minmax(280px,.46fr);gap:22px;align-items:stretch;min-height:0}
${S} .route-map{position:relative;min-height:394px;border:1px solid rgba(15,94,199,.24);border-radius:42px 7px 42px 7px;overflow:hidden;background:#eef8ff;box-shadow:12px 15px 0 rgba(15,94,199,.1)}
${S} .route-map::before{content:"";position:absolute;inset:10px;border:1px solid rgba(15,94,199,.13);border-radius:34px 3px 34px 3px;z-index:1;pointer-events:none}
${S} .route-map svg{position:absolute;inset:0;width:100%;height:100%}
${S} .route-map .gridline{stroke:rgba(15,94,199,.11);stroke-width:1;fill:none}
${S} .route-map .globe-grid{fill:none;stroke:rgba(230,247,255,.25);stroke-width:1.15}
${S} .route-map .globe-rim{fill:none;stroke:rgba(237,179,63,.78);stroke-width:2}
${S} .route-map .globe-node{fill:#edb33f;stroke:#fff;stroke-width:2}
${S} .route-map .airway{fill:none;stroke:#8de4ff;stroke-width:3.6;stroke-linecap:round;pathLength:1;stroke-dasharray:1;stroke-dashoffset:1}
${S} .route-map .airway.warm{stroke:#ed7354}
${S} .slide.active .route-map .airway{animation:skyArc 1.8s cubic-bezier(.55,0,.2,1) both}
${S} .route-map .plane-dot{fill:#0f5ec7;stroke:#fff;stroke-width:2}
${S} .route-map .hotspot{width:37px;height:37px;margin:-18.5px 0 0 -18.5px;border:2px solid #fff;background:#042a4f;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.9);box-shadow:0 7px 18px rgba(8,42,74,.34),0 0 0 6px rgba(15,94,199,.14)}
${S} .route-map .hotspot::after{border-color:#ed7354}
${S} .route-map .hs-pop{background:#fffdf7;color:#102c49;border:1px solid rgba(15,94,199,.3);box-shadow:9px 10px 0 rgba(15,94,199,.12);border-radius:22px 5px 22px 5px}
${S} .route-map .hs-pop h3{font-size:16px;color:#102c49}
${S} .route-map .hs-pop p{font-size:15px;color:#4f6880}
${S} .route-side{display:flex;flex-direction:column;gap:12px}
${S} .route-fact{padding:16px 18px;border-radius:4px 23px 4px 23px;background:#f8fcff;border:1px solid rgba(15,94,199,.18);box-shadow:7px 9px 0 rgba(15,94,199,.08)}
${S} .route-fact b{display:block;font-family:var(--display);font-size:18px;color:#0f5ec7;margin-bottom:3px}
${S} .route-fact span{display:block;font-size:13.5px;line-height:1.5;color:#4f6880}
${S} .route-key{display:flex;align-items:center;gap:8px;font-size:13.5px;color:#375873}
${S} .route-key i{width:24px;height:2px;background:#0f5ec7;position:relative}
${S} .route-key i::after{content:"";position:absolute;right:-1px;top:-3px;width:7px;height:7px;border-radius:50%;background:#ed7354}

/* schedule */
${S} .schedule-hero{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;padding:15px 19px;margin-bottom:13px;background:#f2f9ff;border:1px solid rgba(15,94,199,.18);border-radius:30px 6px 30px 6px;box-shadow:7px 8px 0 rgba(15,94,199,.07)}
${S} .schedule-hero .time{font-family:var(--display);font-size:30px;color:#0f5ec7;line-height:1}
${S} .schedule-hero .time small{display:block;font-size:13.5px;color:#526a7e;margin-top:4px}
${S} .schedule-track{position:relative;height:36px;display:flex;align-items:center}
${S} .schedule-track::before{content:"";position:absolute;left:0;right:0;top:18px;height:2px;background:linear-gradient(90deg,#0f5ec7,#ed7354,#edb33f);opacity:.55}
${S} .schedule-track .ph-icon{position:absolute;left:48%;top:2px;width:28px;height:28px;color:#0f5ec7;background:#f4fbff;padding:2px;transform:rotate(9deg)}
${S} .schedule-track .duration{position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:13.5px;color:#3e5c75;white-space:nowrap}
${S} .mini-table td:first-child{font-weight:700;color:#173d5e}
${S} .status{color:#0a603d}${S} .status::before{background:#23a26d}${S} .status.warn{color:#8a5a00}${S} .status.warn::before{background:#edb33f}

/* spotlight */
${S} .sky-spot{display:grid;grid-template-columns:minmax(0,1.03fr) minmax(320px,.97fr);gap:28px;align-items:center;min-height:390px}
${S} .saved-orbit{position:relative;width:min(430px,100%);aspect-ratio:1;margin:auto;display:grid;place-items:center;border-radius:50%;background:#0b3f78;box-shadow:0 0 0 10px #f3fbff,0 0 0 12px #c7e4f5,0 20px 42px rgba(15,94,199,.18)}
${S} .saved-orbit::before{content:"";position:absolute;inset:18px;border:1px dashed rgba(15,94,199,.28);border-radius:50%;animation:orbit 26s linear infinite}
${S} .saved-orbit::after{content:"";position:absolute;width:55%;height:4px;background:linear-gradient(90deg,transparent,#0f5ec7,#ed7354,transparent);top:49%;left:23%;box-shadow:0 0 20px rgba(15,94,199,.25)}
@keyframes orbit{to{transform:rotate(1turn)}}
${S} .saved-orbit .ph-icon{position:absolute;width:42px;height:42px;color:#ffe09a;top:13%;left:15%;transform:rotate(-26deg);background:#0b3f78;border-radius:50%;padding:4px;box-shadow:0 8px 20px rgba(15,94,199,.18)}
${S} .saved-orbit .spot-num{color:#fffdf4!important;text-shadow:0 3px 18px rgba(0,0,0,.25)}${S} .saved-orbit .spot-num small{color:#ffe09a!important;background:transparent;border-radius:0;padding:0}
${S} .saved-orbit .spot-num{position:relative;z-index:2}
${S} .sky-facts{display:grid;gap:12px}
${S} .sky-facts .card{padding:18px 20px}
${S} .sky-facts .card p{font-size:15px}

/* cabin tabs */
${S} .cabin-tabs [role=tablist]{gap:8px;margin-bottom:14px}
${S} .cabin-tabs [role=tab]{border-radius:4px 18px 4px 18px;background:#f8fcff;border:1px solid #a9cae2;color:#173d5e;padding:9px 17px;transition:background-color .18s ease,color .18s ease,border-color .18s ease,transform .18s ease}
${S} .cabin-tabs [role=tab]:hover{background:#dcefff;border-color:#0f5ec7;color:#102c49}
${S} .cabin-tabs [role=tab]:active{background:#c4e3fb;border-color:#0b4b9c;color:#102c49;transform:translateY(1px)}
${S} .cabin-tabs [role=tab]:focus-visible{outline:3px solid #0f5ec7;outline-offset:3px}
${S} .cabin-tabs [role=tab][aria-selected=true],${S} .cabin-tabs [role=tab][aria-selected=true]:hover,${S} .cabin-tabs [role=tab][aria-selected=true]:active{background:#0f5ec7;border-color:#0f5ec7;color:#fff;box-shadow:0 7px 16px rgba(15,94,199,.2)}
${S} .cabin-view{display:grid;grid-template-columns:minmax(300px,.7fr) minmax(0,1.3fr);gap:20px;align-items:stretch;min-height:340px}
${S} .cabin-stage{position:relative;overflow:hidden;border-radius:44px 8px 44px 8px;background:#0a4288;border:1px solid rgba(15,94,199,.27);box-shadow:11px 14px 0 rgba(15,94,199,.14);padding:24px}
${S} .cabin-stage::before{content:"";position:absolute;right:-35px;top:-35px;width:190px;height:190px;border:1px solid rgba(255,255,255,.18);border-radius:50%;box-shadow:0 0 0 18px rgba(255,255,255,.035),0 0 0 52px rgba(255,255,255,.02)}
${S} .cabin-stage .cabin-label{font-size:13.5px;color:#fff7df;letter-spacing:.1em}
${S} .cabin-stage h3{font-size:31px;color:#fff;margin:4px 0 6px}
${S} .cabin-stage p{font-size:15px;color:#f2f9ff;line-height:1.55;text-shadow:0 1px 3px rgba(0,0,0,.7)}
${S} .seat-visual{position:relative;display:grid;grid-template-columns:repeat(3,56px);gap:8px;justify-content:center;margin:22px auto 15px;max-width:190px}
${S} .seat-visual i{display:block;height:52px;border-radius:15px 15px 7px 7px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);position:relative}
${S} .seat-visual i::after{content:"";position:absolute;left:9px;right:9px;bottom:8px;height:7px;border-radius:999px;background:rgba(237,179,63,.65)}
${S} .seat-visual i:nth-child(1),${S} .seat-visual i:nth-child(6){opacity:.5}
${S} .cabin-list{display:grid;gap:12px;align-content:center}
${S} .cabin-list .card{padding:18px 20px}
${S} .cabin-list .card h3{font-size:19px}
${S} .cabin-list .card p{font-size:15px}
${S} .cabin-diff{display:flex;flex-wrap:wrap;gap:8px;margin-top:5px}
${S} .cabin-diff span{padding:5px 9px;border-radius:999px;background:#e8f5fd;color:#24506e;font-size:13.5px;border:1px solid rgba(15,94,199,.14)}

/* destination rail */
${S} .rail-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:13px}
${S} .rail-head p{font-size:15px;max-width:600px}
@media(max-width:720px){
  ${S} .rail-head{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:start}
  ${S} .rail-head p{max-width:55ch;margin:0}
}
${S} .dest-rail{grid-auto-columns:390px;gap:18px;padding-bottom:9px}
${S} .dest-card{padding:0;overflow:visible;position:relative;display:flex;flex-direction:column;height:100%;min-height:0;border-radius:32px 7px 32px 7px;background:#fffdf8;border:1px solid rgba(15,94,199,.17);box-shadow:9px 11px 0 rgba(15,94,199,.08)}
${S} .dest-card .dest-media{display:grid;grid-template-rows:185px auto;height:auto;min-height:0;aspect-ratio:auto;--ar:auto;flex:none;border-radius:32px 0 0 0;overflow:hidden;background:#eaf5fd}
${S} .dest-card .dest-photo{position:relative;overflow:hidden;background:#a7d9f4}
${S} .dest-card .dest-photo img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.9)}
${S} .dest-card .dest-credit{position:static!important;display:block;width:auto;max-width:none;margin:0;padding:7px 16px 8px;border-top:1px solid #bfd9ec;border-radius:0;background:#eaf5fd;color:#284a64;font-size:12px;line-height:1.45;white-space:normal;overflow:visible;text-overflow:clip}
${S} .dest-card .dest-credit a{color:inherit}
${S} .dest-card .dest-copy{padding:14px 18px 16px;flex:1;display:flex;flex-direction:column;justify-content:space-between}
${S} .dest-card .dest-copy b{display:block;font-family:var(--display);font-size:25px;color:#102c49;line-height:1.2}
${S} .dest-card .dest-copy span{display:block;max-width:320px;font-size:13.5px;color:#4f6880;line-height:1.5}
${S} .dest-card .dest-meta{display:flex;justify-content:flex-start;gap:14px;align-items:center;margin-top:9px;font-size:13.5px;color:#0f5ec7;flex-wrap:wrap}
${S} .dest-card .dest-copy{padding-bottom:18px}
${S} .rail-note{display:flex;justify-content:space-between;gap:16px;margin-top:8px;font-size:13.5px;color:#3b5b74}

/* testimonial */
${S} .sky-quote{grid-template-columns:minmax(250px,.42fr) minmax(0,1fr);gap:30px;min-height:360px}
${S} .sky-quote .sky-quote-media{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:10px;width:100%;max-width:340px;margin:auto;--ar:auto;aspect-ratio:auto;border:0;border-radius:0;overflow:visible;background:none;box-shadow:none}
${S} .sky-quote .sky-quote-photo{position:relative;aspect-ratio:1;overflow:hidden;border-radius:50%;border:1px solid rgba(15,94,199,.25);background:#b7dff5;box-shadow:0 20px 42px rgba(18,70,105,.18),0 0 0 12px rgba(255,255,255,.4),0 0 0 13px rgba(15,94,199,.12)}
${S} .sky-quote .sky-quote-photo img{display:block;width:100%;height:100%;object-fit:cover}
${S} .sky-quote .sky-quote-credit{position:static;display:block;width:fit-content;max-width:100%;justify-self:center;margin:0;padding:5px 9px;border-radius:4px;background:#061d32;color:#fff;font-size:12px;line-height:1.4;text-align:center}
${S} .sky-quote .quote{font-size:clamp(28px,3.1vw,43px);color:#173d5e;margin-top:3px}
${S} .sky-quote .attrib{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:18px;font-size:14px;color:#35536b}
${S} .sky-quote .attrib b{color:#0f5ec7}
${S} .sky-quote .attrib .tag{font-size:13.5px}

/* pricing and booking */
${S} .fare-head{display:flex;justify-content:space-between;gap:18px;align-items:end;margin-bottom:12px}
${S} .fare-head p{font-size:15px;max-width:620px}
${S} .fare-grid{grid-template-columns:repeat(3,minmax(0,1fr));min-height:355px}
${S} .fare-grid .tier h3{font-size:22px}
${S} .fare-grid .tier .price{font-size:47px}
${S} .fare-grid .tier .price small{font-size:14px}
${S} .fare-grid .tier ul{padding-left:19px}
${S} .fare-grid .tier li{font-size:15px;margin:5px 0}
${S} .fare-foot{display:flex;justify-content:space-between;gap:16px;margin-top:10px;font-size:13.5px;color:#35536b}
${S} .sky-close .content{max-width:min(880px,70vw)}
${S} .booking-card{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:22px;align-items:center;margin-top:19px;padding:24px 26px;background:#062038;border:1px solid rgba(237,179,63,.42);border-radius:36px 7px 36px 7px;box-shadow:13px 15px 0 rgba(5,27,48,.34)}
${S} .booking-card h3{color:#fffdf4;font-size:25px;margin-bottom:6px}
${S} .booking-card p{color:#e3edf5;font-size:15px;line-height:1.55}
${S} .booking-card .fare{text-align:right}
${S} .booking-card .fare b{display:block;font-family:var(--display);font-size:36px;color:#ffe09a;line-height:1}
${S} .booking-card .fare span{display:block;font-size:13.5px;color:#dbe9f3;margin-top:4px}
${S} .booking-cta{display:inline-flex;align-items:center;gap:9px;margin-top:10px;padding:9px 14px;background:#edb33f;color:#102c49;border-radius:999px;font-weight:700;font-size:13.5px}
@media(max-width:1000px){
  ${S} .route-layout,${S} .sky-spot,${S} .cabin-view,${S} .sky-quote{grid-template-columns:1fr}
  ${S} .route-map{min-height:330px}
  ${S} .sky-quote .sky-quote-media{max-width:250px}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 25px;min-height:100svh;height:auto;overflow:visible}
  ${S} .content{overflow:visible}
  ${S} .header{height:auto;padding-bottom:12px}
  ${S} .sky-cover .content,.sky-close .content{width:100%;padding:20px 18px;background:#051d34;border-left:2px solid #edb33f}
  ${S} .cover-credit{position:static;max-width:none;margin-top:16px}
  ${S} .route-layout,${S} .sky-spot,${S} .cabin-view,${S} .sky-quote,${S} .fare-grid{grid-template-columns:1fr!important}
  ${S} .route-map{min-height:clamp(306px,61vw,430px)}
  ${S} .schedule-hero{grid-template-columns:1fr;gap:8px}
  ${S} .schedule-track{min-height:48px}
  ${S} .dest-rail{grid-auto-columns:84%}
  ${S} .fare-grid{grid-auto-flow:row}
  ${S} .booking-card{grid-template-columns:1fr}
  ${S} .booking-card .fare{text-align:left}
  ${S} .fx{display:none}
}
@media print{
  ${S} .fx{display:block}
  ${S} .cover-credit,${S} .credit{print-color-adjust:exact;-webkit-print-color-adjust:exact}
}
/* Fix round 1: deeper sky atmosphere, layered cloud banks, sun glow and photo-led content. */
html${S}{--bg0:#d7effd;--bg1:#fff9ec;--slide-bg:#e7f6ff;--line:rgba(15,94,199,.24);--muted:#435f77}
${S} .slide{padding:34px 56px 23px;background:
  radial-gradient(circle at 83% -2%,#fff5c8 0 4.5%,rgba(255,224,143,.84) 7%,rgba(255,207,117,.2) 18%,transparent 31%),
  radial-gradient(ellipse 54% 30% at 8% 37%,rgba(255,255,255,.78),transparent 68%),
  radial-gradient(ellipse 48% 26% at 94% 77%,rgba(255,247,224,.9),transparent 66%),
  linear-gradient(103deg,rgba(255,255,255,.42) 0 9%,transparent 9.4% 24%,rgba(15,94,199,.045) 24.4% 45%,transparent 45.4% 71%,rgba(237,179,63,.08) 71.4% 100%),
  linear-gradient(180deg,#b7e2fa 0%,#dff4ff 44%,#fff8e9 100%)!important;color:#102c49}
${S} .slide:nth-of-type(even){background:
  radial-gradient(circle at 13% 4%,#fff6c6 0 3.5%,rgba(255,221,133,.55) 8%,transparent 23%),
  radial-gradient(ellipse 58% 30% at 85% 40%,rgba(255,255,255,.72),transparent 68%),
  radial-gradient(ellipse 54% 32% at 0% 86%,rgba(229,247,255,.92),transparent 68%),
  linear-gradient(162deg,#c8e9fb 0%,#e8f7ff 58%,#fff5e5 100%)!important}
${S} .slide::before{height:7px;background:linear-gradient(90deg,#0f5ec7 0 17%,#ed7354 17% 24%,#edb33f 24% 31%,rgba(255,255,255,.82) 31% 100%);box-shadow:0 5px 18px rgba(15,94,199,.12)}
${S} .slide::after{right:4.8vw;top:12%;color:rgba(15,94,199,.075);-webkit-text-stroke:1px rgba(255,255,255,.28)}
${S} .content{position:relative;z-index:1}
${S} .fx::before{inset:-3% -3%;opacity:.9;background:
  radial-gradient(ellipse 18% 14% at 10% 31%,rgba(255,255,255,.94) 0 48%,transparent 56%),
  radial-gradient(ellipse 12% 10% at 23% 27%,rgba(255,255,255,.76) 0 52%,transparent 60%),
  radial-gradient(ellipse 15% 12% at 78% 22%,rgba(255,255,255,.7) 0 50%,transparent 58%),
  radial-gradient(ellipse 20% 13% at 91% 55%,rgba(255,248,230,.72) 0 48%,transparent 56%)}
${S} .fx::after{bottom:-22%;left:-10%;right:-10%;height:52%;background:
  radial-gradient(ellipse at 9% 65%,rgba(255,255,255,.98) 0 19%,transparent 27%),
  radial-gradient(ellipse at 28% 78%,rgba(222,244,255,.98) 0 23%,transparent 31%),
  radial-gradient(ellipse at 50% 67%,rgba(255,255,255,.9) 0 18%,transparent 26%),
  radial-gradient(ellipse at 71% 79%,rgba(246,251,255,.96) 0 22%,transparent 30%),
  radial-gradient(ellipse at 93% 68%,rgba(255,249,231,.98) 0 25%,transparent 33%);transform:rotate(-2deg)}
${S} .fx i:nth-child(1){width:430px;height:430px;right:-150px;top:-230px;border-color:rgba(255,255,255,.46);box-shadow:0 0 0 24px rgba(255,255,255,.08),0 0 0 68px rgba(255,255,255,.035)}
${S} .fx i:nth-child(2){width:220px;height:220px;left:19%;top:-135px;border-color:rgba(237,179,63,.34)}
${S} .fx i:nth-child(3){width:8px;height:8px;left:15%;top:23%;background:#fff;box-shadow:0 0 14px #0f5ec7,88px 106px 0 rgba(237,115,84,.62),286px 8px 0 rgba(255,255,255,.9),690px 132px 0 rgba(237,179,63,.82),902px 46px 0 rgba(255,255,255,.9)}
${S} .fx b{left:8%;right:7%;top:31%;background:linear-gradient(90deg,transparent,rgba(15,94,199,.26),rgba(237,115,84,.2),transparent);box-shadow:0 190px rgba(15,94,199,.10),0 326px rgba(237,115,84,.11)}
/* Keep the cloud banks painted once. A small glint follows the airway. */
${S} .fx b::after{content:"";position:absolute;left:8%;top:-2px;width:130px;height:5px;border-radius:50%;opacity:0;background:linear-gradient(90deg,transparent,#fff 85%,#ffd87e);animation:skyShimmer 7s ease-in-out infinite}
${S} .fx b::before{content:"";position:absolute;right:-42px;top:-225px;width:390px;height:390px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,218,.98) 0 7%,rgba(255,224,144,.66) 17%,rgba(255,211,106,.18) 42%,transparent 70%);pointer-events:none}
${S} h2{font-size:clamp(34px,3.5vw,49px);line-height:1.26;margin-bottom:13px}
html${S} .slide:not(.s-cover) .header .brand-text span{color:#122f47!important;font-weight:700}
${S} .kicker{color:#35536b}
${S} p,${S} .lead,${S} .stat-label{font-size:15px;line-height:1.58;color:#3f5b72}
${S} .lead{font-size:clamp(18px,1.65vw,21px);color:#284a65}
${S} .card p,${S} .cabin-list .card p,${S} .sky-facts .card p,${S} .dest-card .dest-copy span,${S} .route-fact span,${S} .fare-grid .tier li{font-size:15px;line-height:1.54}
${S} .route-fact{padding:14px 17px;background:#f8fcff;border-color:rgba(15,94,199,.24);box-shadow:0 0 0 3px rgba(255,255,255,.34),7px 9px 0 rgba(15,94,199,.08)}
${S} .route-fact b{font-size:19px}
${S} .route-key{font-size:15px}
${S} .route-postcard{position:relative;display:grid;grid-template-rows:minmax(0,1fr) auto;height:130px;min-height:130px;flex:none;border-radius:26px 6px 26px 6px;border:5px solid rgba(255,253,247,.92);box-shadow:0 10px 24px rgba(12,55,90,.18);overflow:hidden;--ar:auto}
${S} .route-postcard img{position:static;min-height:0;width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.04)}
${S} .route-postcard .credit{position:static!important;display:block;width:fit-content;max-width:calc(100% - 20px);justify-self:center;margin:4px auto;font-size:11.5px;line-height:1.4;padding:4px 8px;border-radius:4px;white-space:normal;overflow:visible;text-overflow:clip;background:#041e37;color:#f2f6fa}
${S} .schedule-layout{display:grid;grid-template-columns:minmax(0,1fr) 238px;gap:18px;align-items:stretch}
${S} .schedule-layout .table-scroll{min-width:0}
${S} .schedule-photo{position:relative;min-height:254px;height:100%;margin:0;border-radius:32px 7px 32px 7px;border:8px solid rgba(255,254,248,.9);box-shadow:0 0 0 1px rgba(15,94,199,.22),10px 13px 0 rgba(15,94,199,.1),0 22px 38px rgba(16,67,102,.14);overflow:hidden;--ar:auto;background:#a9d9f2}
${S} .schedule-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 56%}
${S} .schedule-photo .credit{left:10px;right:auto;bottom:9px;max-width:calc(100% - 20px);font-size:10.5px;line-height:1.35;padding:4px 7px}
${S} .sky-facts{gap:10px}
${S} .sky-carbon-photo{position:relative;height:94px;min-height:94px;margin:0;border-radius:25px 6px 25px 6px;overflow:hidden;border:5px solid rgba(255,253,247,.9);box-shadow:0 0 0 1px rgba(15,94,199,.18),8px 10px 0 rgba(15,94,199,.08)}
${S} .sky-carbon-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 62%}
${S} .sky-carbon-photo .credit{left:8px;bottom:7px;font-size:10.5px;padding:4px 7px}
${S} .cabin-stage{background:#0a4288;border-color:#e4f2fb;box-shadow:0 0 0 4px #eef8ff,11px 14px 0 #d5e6f3,0 26px 48px rgba(15,94,199,.17)}
${S} .cabin-stage::after{content:"";position:absolute;inset:10px;border:1px solid rgba(255,255,255,.2);border-radius:34px 4px 34px 4px;pointer-events:none}
${S} .cabin-stage>*{position:relative;z-index:2}
${S} .seat-visual i{background:rgba(255,255,255,.26);border-color:rgba(255,255,255,.7);box-shadow:0 8px 16px rgba(0,0,0,.12)}
${S} .cabin-list .card h3{font-size:20px}
${S} .cabin-diff span{font-size:14px}
${S} .dest-card .dest-copy b{font-size:26px}
${S} .dest-card .dest-copy span{color:#3f5b72}
${S} .dest-card .dest-meta{font-size:14px}
${S} .fare-head{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.72fr) 170px;gap:20px;align-items:center}
${S} .fare-photo{position:relative;height:102px;min-height:102px;margin:0;border-radius:28px 6px 28px 6px;border:5px solid rgba(255,254,248,.92);box-shadow:0 0 0 1px rgba(15,94,199,.18),8px 10px 0 rgba(15,94,199,.08);overflow:hidden}
${S} .fare-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 48%}
${S} .fare-photo .credit{left:7px;right:7px;bottom:7px;font-size:10.5px;line-height:1.35;padding:3px 6px;white-space:normal;overflow:visible;text-overflow:clip;background:#041e37}
${S} .fare-grid{gap:16px}
${S} .fare-grid .tier{padding:20px 20px 17px}
${S} .fare-grid .tier h3{font-size:21px}
${S} .fare-grid .tier .price{font-size:44px}
${S} .fare-grid .tier li{font-size:15px}
${S} .fare-foot{font-size:14px}
@media(max-width:1000px){
  ${S} .schedule-layout{grid-template-columns:1fr}
  ${S} .schedule-photo{min-height:220px}
  ${S} .fare-head{grid-template-columns:1fr 160px}
  ${S} .fare-head>p{grid-column:1/-1}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 25px!important;background:radial-gradient(circle at 84% 0%,#fff1b4 0 4%,rgba(255,220,130,.46) 8%,transparent 23%),radial-gradient(ellipse at 6% 45%,rgba(255,255,255,.82),transparent 42%),linear-gradient(180deg,#bde4f9,#e6f6ff 55%,#fff8eb)!important}
  ${S} .schedule-layout,.fare-head{grid-template-columns:1fr!important}
  ${S} .route-postcard{height:150px;min-height:150px}
  ${S} .schedule-photo{min-height:240px}
  ${S} .fare-photo{height:160px;min-height:160px}
  ${S} .fx{display:none}
}
@media(min-width:721px) and (max-width:1099px){
  ${S} .route-postcard{height:280px;min-height:280px}
}

/* Cached render of the two 1280x720 CSS skies above. Keep the small moving
   glint, live text, route and controls separate. Compact layouts retain CSS. */
@media(min-width:721px){
html${S} body .slide:nth-of-type(odd){background:#e7f6ff url("data:image/webp;base64,${skyBackdrop('odd')}") center/cover no-repeat!important}
html${S} body .slide:nth-of-type(even){background:#e7f6ff url("data:image/webp;base64,${skyBackdrop('even')}") center/cover no-repeat!important}
html${S} .slide .fx::before,html${S} .slide .fx::after,html${S} .slide .fx i,html${S} .slide .fx b::before{display:none}
html${S} .slide .fx b{background:none;box-shadow:none}
}
`,
  slides: String.raw`
<section class="slide s-cover sky-cover active">
  <div class="cover-media"><img src="${skyPhoto}" alt="ปีกเครื่องบินเหนือชั้นเมฆในแสงเย็น" loading="eager" fetchpriority="high" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("01", "เปิดเส้นทางบินตรง", "บินตรงสู่ 3 เมือง")}
  <div class="content">
    <div class="eyebrow" data-animate>อัลติจูดแอร์ · แคมเปญ Climate Conscious</div>
    <h1 data-words>บินไกลขึ้น<br>และเบาลงกับโลก</h1>
    <p class="lead" data-animate>เส้นทางตรง 3 เมือง ที่ลดการต่อเครื่องและใช้เชื้อเพลิงแบบประหยัดมากขึ้น พร้อมทางเลือกคาร์บอนต่ำสำหรับทุกการเดินทาง</p>
    <div class="flight-strip" data-animate><span class="ph-icon" data-phosphor-icon="airplane-tilt" data-phosphor-weight="fill" aria-hidden="true"></span><span class="route-pill">กรุงเทพฯ</span><span>ปารีส · โตเกียว · โซล</span></div>
  </div>
  <div class="cover-credit">ภาพ: Ross Parmly / Unsplash (Unsplash License)</div>
  ${foot("เส้นทางใหม่ · เริ่มจำหน่ายตั๋ว 1 กุมภาพันธ์ 2571", "01")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("02", "แผนที่เส้นทาง", "เส้นตรงที่สั้นกว่า")}
  <div class="content">
    <div class="route-layout">
      <div class="hotspots route-map" data-animate>
        <svg viewBox="0 0 760 430" preserveAspectRatio="none" role="img" aria-label="ลูกโลกแบบจุดและเส้นโค้งเส้นทางบินตรงจากกรุงเทพฯ ไปปารีส โตเกียว และโซล">
          <defs>
            <radialGradient id="skyGlobeFill" cx="38%" cy="30%" r="78%">
              <stop offset="0" stop-color="#267db7"/><stop offset=".5" stop-color="#0c4c86"/><stop offset="1" stop-color="#06284e"/>
            </radialGradient>
            <pattern id="skyGlobeDots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(219,245,255,.46)"/></pattern>
            <clipPath id="skyGlobeClip"><ellipse cx="380" cy="215" rx="318" ry="194"/></clipPath>
          </defs>
          <rect width="760" height="430" fill="#f8fcff"/>
          <g clip-path="url(#skyGlobeClip)">
            <ellipse cx="380" cy="215" rx="318" ry="194" fill="url(#skyGlobeFill)"/>
            <rect x="62" y="21" width="636" height="388" fill="url(#skyGlobeDots)" opacity=".62"/>
            <g class="globe-grid">
              <ellipse cx="380" cy="215" rx="272" ry="194"/>
              <ellipse cx="380" cy="215" rx="204" ry="194"/>
              <ellipse cx="380" cy="215" rx="118" ry="194"/>
              <path d="M380 21v388"/>
              <path d="M62 131c164 28 468 28 636 0"/>
              <path d="M62 215c164 30 468 30 636 0"/>
              <path d="M62 299c164-28 468-28 636 0"/>
              <path d="M95 76c82 18 130 34 194 36S420 98 534 62"/>
              <path d="M86 351c86-20 132-31 202-29S515 345 540 370"/>
            </g>
          </g>
          <ellipse class="globe-rim" cx="380" cy="215" rx="318" ry="194"/>
          <g data-draw>
            <path class="airway" pathLength="1" d="M165 320C214 276 282 174 390 126"/>
            <path class="airway warm" pathLength="1" d="M165 320C277 296 397 283 560 236"/>
            <path class="airway" pathLength="1" d="M165 320C247 348 337 353 438 328"/>
          </g>
          <g>
            <circle class="globe-node" cx="165" cy="320" r="6"/><circle class="globe-node" cx="390" cy="126" r="6"/><circle class="globe-node" cx="560" cy="236" r="6"/><circle class="globe-node" cx="438" cy="328" r="6"/>
          </g>
        </svg>
        <button class="hotspot" style="--x:21.7%;--y:74.4%" aria-controls="sky-hs1" aria-expanded="false">BKK</button>
        <div class="hs-pop" id="sky-hs1" style="--x:21.7%;--y:74.4%" hidden><h3>กรุงเทพฯ · BKK</h3><p>จุดเริ่มต้นเส้นทางใหม่ ออกเดินทางช่วงเย็นเพื่อเชื่อมต่อเที่ยวบินเช้าที่ปลายทาง</p></div>
        <button class="hotspot" style="--x:51.3%;--y:29.3%" aria-controls="sky-hs2" aria-expanded="false">PAR</button>
        <div class="hs-pop" id="sky-hs2" style="--x:51.3%;--y:29.3%" hidden><h3>ปารีส · PAR</h3><p>บินตรง 3 เที่ยวต่อสัปดาห์ ใช้เครื่องบินรุ่นประหยัดเชื้อเพลิงและลดการต่อเครื่อง</p></div>
        <button class="hotspot" style="--x:73.7%;--y:54.9%" aria-controls="sky-hs3" aria-expanded="false">TYO</button>
        <div class="hs-pop left" id="sky-hs3" style="--x:73.7%;--y:54.9%" hidden><h3>โตเกียว · TYO</h3><p>เที่ยวบินกลางวันพร้อมบริการคาร์บอนต่ำ และเลือกชดเชยเฉพาะส่วนที่เหลือได้</p></div>
        <button class="hotspot" style="--x:57.6%;--y:76.3%" aria-controls="sky-hs4" aria-expanded="false">SEL</button>
        <div class="hs-pop" id="sky-hs4" style="--x:57.6%;--y:76.3%" hidden><h3>โซล · SEL</h3><p>เส้นทางใหม่ที่ใช้เวลาเดินทางสั้นลง และมีแพ็กเกจที่พักใจกลางเมืองในราคาเดียว</p></div>
      </div>
      <aside class="route-side" data-animate>
        <div class="route-fact"><b>3 เส้นทาง · 1 จุดเริ่มต้น</b><span>ทุกเที่ยวบินออกจากกรุงเทพฯ โดยไม่ต้องต่อเครื่องระหว่างทาง</span></div>
        <div class="route-fact"><b>ลดรอบเดินเครื่องบนพื้น</b><span>ออกแบบเวลาจอดและเติมเชื้อเพลิงให้สอดคล้องกับเที่ยวบินขากลับ</span></div>
        <figure class="media route-postcard"><img src="${parisPhoto}" alt="เส้นขอบฟ้าปารีสในแสงเย็นตลอดเส้นทางบินตรง" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: Anthony Delanoix / Wikimedia Commons (CC0 1.0)</figcaption></figure>
        <div class="route-key"><i></i><span>สีฟ้าไปปารีสและโซล · สีส้มไปโตเกียว</span></div>
        <p class="stat-label">ภาพแสดงเส้นทางสมมติ ตำแหน่งเมืองไม่ได้อิงมาตราส่วนจริง</p>
      </aside>
    </div>
  </div>
  ${foot("แผนที่เส้นทาง · แตะหมุดเพื่อดูข้อมูลแต่ละเมือง", "02")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("03", "ตารางเที่ยวบิน", "เริ่มบิน 1 มีนาคม")}
  <div class="content">
    <h2 data-animate>บินตรงในเวลาที่<br>ออกแบบมาเพื่อวันพักผ่อน</h2>
    <div class="schedule-hero" data-animate><div class="time">BKK<small>กรุงเทพฯ</small></div><div class="schedule-track"><span class="duration">12 ชม. 45 นาที · ตัวอย่าง</span><span class="ph-icon" data-phosphor-icon="airplane-tilt" data-phosphor-weight="fill" aria-hidden="true"></span></div><div class="time" style="text-align:right">PAR<small>ปารีส</small></div></div>
    <div class="schedule-layout">
      <div class="table-scroll" data-animate>
        <table class="mini-table">
          <thead><tr><th>เส้นทาง</th><th>ออกเดินทาง</th><th>ถึงปลายทาง</th><th>วันให้บริการ</th><th>สถานะ</th></tr></thead>
          <tbody>
            <tr><td><strong>BKK → CDG</strong></td><td>23:55</td><td>06:40 (+1)</td><td>อังคาร · พฤหัส · เสาร์</td><td><span class="status">เปิดขาย</span></td></tr>
            <tr><td><strong>BKK → NRT</strong></td><td>09:20</td><td>17:05</td><td>ทุกวัน</td><td><span class="status">เปิดขาย</span></td></tr>
            <tr><td><strong>BKK → ICN</strong></td><td>08:10</td><td>15:25</td><td>จันทร์ · พุธ · ศุกร์</td><td><span class="status warn">รอยืนยันเวลา</span></td></tr>
            <tr><td><strong>CDG → BKK</strong></td><td>13:25</td><td>06:35 (+1)</td><td>พุธ · ศุกร์ · อาทิตย์</td><td><span class="status">เปิดขาย</span></td></tr>
          </tbody>
        </table>
      </div>
      <figure class="media schedule-photo" data-zoom><img src="${parisAltPhoto}" alt="หอไอเฟลในกรุงปารีส ปลายทางของเที่ยวบินตรงจากกรุงเทพฯ" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: Rawpixel / Rawpixel (CC0 1.0)</figcaption></figure>
    </div>
    <p class="stat-label" data-animate style="margin-top:11px">เวลาเป็นข้อมูลตัวอย่างตามเขตเวลาท้องถิ่น · ผู้โดยสารควรมาถึงสนามบินล่วงหน้า 3 ชั่วโมง</p>
  </div>
  ${foot("ตารางเที่ยวบิน · ตรวจสอบเวลาและวันให้บริการอีกครั้งก่อนจอง", "03")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("04", "คาร์บอนต่ำ", "เป้าหมายของเส้นทาง")}
  <div class="content">
    <div class="sky-spot">
      <div class="saved-orbit" data-animate>
        <span class="ph-icon" data-phosphor-icon="leaf" data-phosphor-weight="duotone" aria-hidden="true"></span>
        <div class="spot-num"><span data-count="28">28</span><small aria-hidden="true">%</small><span class="sr-only">เปอร์เซ็นต์</span></div>
      </div>
      <div>
        <div class="eyebrow" data-animate>ลดคาร์บอนต่อที่นั่งเมื่อเทียบเส้นทางเชื่อมต่อ</div>
        <h2 data-animate>ทุกเส้นตรง<br>คือการเดินทางที่เบาลง</h2>
        <p class="lead" data-animate>เที่ยวบินตรงช่วยลดการเดินเครื่องบนพื้นและการบินอ้อมเส้นทาง พร้อมเชื้อเพลิงที่วางแผนตามน้ำหนักผู้โดยสารและสินค้า</p>
        <div class="sky-facts">
          <div class="card a1" data-animate><div class="big-number"><span data-count="716">716</span></div><div class="stat-label">กก. CO₂ ต่อเที่ยวบินตัวอย่างที่ลดได้ ต่อหนึ่งเที่ยวบิน</div></div>
          <div class="card a2" data-animate><div class="big-number"><span data-count="42">42</span></div><div class="stat-label">เที่ยวบินต่อเดือนที่เข้าร่วมการตรวจวัดในโครงการนำร่อง</div></div>
          <figure class="media sky-carbon-photo" data-zoom><img src="${wingPhoto}" alt="ปีกเครื่องบินบินเหนือเมฆในแสงอาทิตย์อ่อน" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: JESHOOTS.com / StockSnap (CC0 1.0)</figcaption></figure>
        </div>
      </div>
    </div>
  </div>
  ${foot("ตัวเลขเป็นตัวอย่างเพื่ออธิบายแนวทาง · ไม่ใช่การรับรองผลลดคาร์บอน", "04")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("05", "บนเครื่อง", "เลือกประสบการณ์ของคุณ")}
  <div class="content">
    <h2 data-animate>ทุกชั้นโดยสาร<br>มีจังหวะพักที่ต่างกัน</h2>
    <div class="tabs cabin-tabs" data-animate>
      <div role="tablist" aria-label="เลือกชั้นโดยสาร">
        <button role="tab" id="sky-tab-1" aria-controls="sky-cabin-1" aria-selected="true">เอ็กโคโนมี</button>
        <button role="tab" id="sky-tab-2" aria-controls="sky-cabin-2">พรีเมียม</button>
        <button role="tab" id="sky-tab-3" aria-controls="sky-cabin-3">บิสซิเนส</button>
      </div>
      <div role="tabpanel" id="sky-cabin-1" aria-labelledby="sky-tab-1" class="cabin-view">
        <div class="cabin-stage"><span class="cabin-label">ECONOMY · ตัวอย่าง</span><h3>นั่งสบายในจังหวะเบา</h3><p>เบาะรองรับหลัง 3 ชั้น และหน้าต่างคู่สำหรับที่นั่งริมหน้าต่างในแถวที่เลือก</p><div class="seat-visual" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
        <div class="cabin-list"><div class="card"><h3>สิ่งที่รวมอยู่</h3><p>กระเป๋าถือ 1 ใบ · อาหารจานหลัก · อินเทอร์เน็ตข้อความฟรีตลอดเที่ยวบิน</p></div><div class="card"><h3>เหมาะกับ</h3><p>การเดินทางที่ต้องการน้ำหนักเบาและเวลาถึงปลายทางตรงที่สุด</p><div class="cabin-diff"><span>ปรับเบาะได้</span><span>ปลั๊ก USB-C</span><span>ชา/กาแฟไม่จำกัด</span></div></div></div>
      </div>
      <div role="tabpanel" id="sky-cabin-2" aria-labelledby="sky-tab-2" class="cabin-view" hidden>
        <div class="cabin-stage"><span class="cabin-label">PREMIUM · ตัวอย่าง</span><h3>พื้นที่ยาวขึ้น<br>ลมหายใจสบายขึ้น</h3><p>เบาะ reclining ถึง 120 องศา และลำดับขึ้นเครื่องก่อนเพื่อจัดกระเป๋าได้ไม่เร่งรีบ</p><div class="seat-visual" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
        <div class="cabin-list"><div class="card"><h3>สิ่งที่รวมอยู่</h3><p>น้ำหนักกระเป๋าเพิ่มขึ้น · ที่นั่งเลือกฟรี · ชุดอาหารคอร์สสั้น · ที่พักคอสมาร์ท</p></div><div class="card"><h3>เหมาะกับ</h3><p>เที่ยวบินกลางวันหรือการกลับมาทำงานในวันถัดไป</p><div class="cabin-diff"><span>ที่นั่งกว้างขึ้น</span><span>ขึ้นเครื่องก่อน</span><span>ลำดับอาหารพิเศษ</span></div></div></div>
      </div>
      <div role="tabpanel" id="sky-cabin-3" aria-labelledby="sky-tab-3" class="cabin-view" hidden>
        <div class="cabin-stage"><span class="cabin-label">BUSINESS · ตัวอย่าง</span><h3>ห้องพักเล็ก ๆ<br>ที่อยู่เหนือเมฆ</h3><p>ที่นั่งปรับนอนได้ และฉากกั้นส่วนตัวสำหรับการพักผ่อนหรือการประชุมช่วงสั้น</p><div class="seat-visual" aria-hidden="true"><i></i><i></i></div></div>
        <div class="cabin-list"><div class="card"><h3>สิ่งที่รวมอยู่</h3><p>เลานจ์ · ที่นั่งนอนราบ · อาหารตามสั่ง · บริการรับส่งจุดหมายในบางเมือง</p></div><div class="card"><h3>เหมาะกับ</h3><p>เที่ยวบินกลางคืนที่ต้องการพักให้เต็มก่อนถึงปารีส</p><div class="cabin-diff"><span>ที่นั่งนอนราบ</span><span>เข้าถึงเลานจ์</span><span>บริการรับส่ง</span></div></div></div>
      </div>
    </div>
  </div>
  ${foot("ชั้นโดยสาร · เลือกแท็บเพื่อเปรียบเทียบ", "05")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("06", "ปลายทาง", "เริ่มจากกรุงเทพฯ")}
  <div class="content">
    <div class="rail-head"><div><div class="eyebrow" data-animate>ฤดูใบไม้ผลิ · 3 เมือง</div><h2 data-animate>ไปให้ถึง<br>เมืองที่อยากเห็น</h2></div><p data-animate>แต่ละจุดหมายมีแพ็กเกจที่พักใกล้ระบบขนส่งหลัก และบริการรถรับส่งตามเงื่อนไขของแพ็กเกจ</p></div>
    <div class="rail dest-rail" data-animate>
      <article class="card dest-card"><figure class="media dest-media" data-zoom><div class="dest-photo"><img src="${parisPhoto}" alt="เส้นขอบฟ้าปารีสยามเย็น" loading="lazy" decoding="async"></div><figcaption class="credit dest-credit">ภาพ: Anthony Delanoix / Wikimedia Commons (CC0 1.0)</figcaption></figure><div class="dest-copy"><b>ปารีส</b><span>จากถนนริมแม่น้ำถึงย่านศิลปะ ใช้เวลาเดินทางในเมืองไม่ถึง 30 นาที</span><div class="dest-meta"><span>7 ชม. 15 น. โดยตรง</span><span>มี.ค.–พ.ค.</span></div></div></article>
      <article class="card dest-card"><figure class="media dest-media" data-zoom><div class="dest-photo"><img src="${tokyoPhoto}" alt="เส้นขอบฟ้าโตเกียวจากจุดชมวิว" loading="lazy" decoding="async"></div><figcaption class="credit dest-credit"><a href="https://commons.wikimedia.org/wiki/File:Tokyo_skyline_seen_from_Tokyo_Skytree.jpg" target="_blank" rel="noopener">ภาพ: Ruthsic / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure><div class="dest-copy"><b>โตเกียว</b><span>เริ่มจากตลาดเช้าและสวนสาธารณะ แล้วต่อรถไฟไปย่านดีไซน์ในเย็นวันเดียวกัน</span><div class="dest-meta"><span>6 ชม. 40 น. โดยตรง</span><span>เม.ย.–มิ.ย.</span></div></div></article>
      <article class="card dest-card"><figure class="media dest-media" data-zoom><div class="dest-photo"><img src="${seoulPhoto}" alt="เมืองโซลและแนวกำแพงเมืองเก่าในวันฟ้าใส" loading="lazy" decoding="async"></div><figcaption class="credit dest-credit"><a href="https://commons.wikimedia.org/wiki/File:Downtown_Seoul_and_Seoul_City_Wall.jpg" target="_blank" rel="noopener">ภาพ: 서울연구원 / Wikimedia Commons (CC BY 4.0)</a></figcaption></figure><div class="dest-copy"><b>โซล</b><span>เส้นทางเดินริมน้ำและย่านคาเฟ่ที่เชื่อมกับรถไฟใต้ดินสายหลัก</span><div class="dest-meta"><span>5 ชม. 55 น. โดยตรง</span><span>มี.ค.–มิ.ย.</span></div></div></article>
    </div>
    <div class="rail-note"><span>ปัดดูจุดหมายอื่น หรือแตะภาพเพื่อขยาย</span><span>ภาพและเวลาเดินทางเป็นข้อมูลตัวอย่าง</span></div>
  </div>
  ${foot("จุดหมายปลายทาง · เลื่อนแนวนอนเพื่อดูเมืองถัดไป", "06")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("07", "เสียงจากผู้เดินทาง", "บันทึกจากรอบทดลอง")}
  <div class="content">
    <div class="testimonial sky-quote">
      <figure class="media sky-quote-media" data-zoom data-animate><div class="sky-quote-photo"><img src="${parisAltPhoto}" alt="หอไอเฟลและบรรยากาศกรุงปารีสประกอบเรื่องเล่าการเดินทาง" loading="lazy" decoding="async"></div><figcaption class="credit sky-quote-credit">ภาพ: Rawpixel / Rawpixel (CC0 1.0)</figcaption></figure>
      <blockquote class="quote" data-words>“เที่ยวบินตรงทำให้วันแรกที่ปารีสมีเวลามากขึ้น และเรารู้สึกได้ว่าทริปไม่ได้เริ่มที่โรงแรม แต่เริ่มตั้งแต่ขึ้นเครื่อง”</blockquote>
      <div class="attrib"><b>นีรา อรุณพงษ์</b><span>นักวางแผนการเดินทาง · กลุ่มทดลอง 12 คน</span><span class="tag">ข้อความตัวอย่าง</span></div>
    </div>
  </div>
  ${foot("เรื่องเล่าผู้เดินทาง · ตัวละครและคำกล่าวเป็นตัวอย่าง", "07")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("08", "อัตราค่าโดยสาร", "เริ่มต้น ฿18,900")}
  <div class="content">
    <div class="fare-head"><div><div class="eyebrow" data-animate>ทุกชั้นโดยสาร · ราคาไป-กลับ</div><h2 data-animate>เลือกจังหวะที่<br>พอดีกับทริป</h2></div><p data-animate>ราคาตัวอย่างรวมภาษีและค่าธรรมเนียมสนามบิน แต่ไม่รวมบริการเสริมที่เลือกเพิ่ม</p><figure class="media fare-photo" data-zoom><img src="${tokyoPhoto}" alt="โตเกียวหนึ่งในจุดหมายของเส้นทางตรง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Tokyo_skyline_seen_from_Tokyo_Skytree.jpg" target="_blank" rel="noopener">ภาพ: Ruthsic / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure></div>
    <div class="pricing fare-grid">
      <article class="tier" data-animate><span class="tag">LIGHT</span><h3>เบาและคล่องตัว</h3><div class="price">฿18,900<small>ขึ้นไป</small></div><ul><li>กระเป๋าถือ 1 ใบ</li><li>เลือกที่นั่งได้</li><li>เปลี่ยนวันเดินทางได้ตามเงื่อนไข</li></ul><p class="stat-label">เปลี่ยนแปลงเที่ยวบินมีค่าธรรมเนียม</p></article>
      <article class="tier featured" data-animate><span class="tag">แนะนำ</span><h3>CLIMATE FLEX</h3><div class="price">฿23,900<small>ขึ้นไป</small></div><ul><li>กระเป๋าโหลด 1 ใบ</li><li>ชดเชยคาร์บอนส่วนที่เหลือรวมในราคา</li><li>เลือกที่นั่งมาตรฐานฟรี</li><li>เปลี่ยนเที่ยวบินได้ 1 ครั้ง</li></ul><p class="stat-label">เงื่อนไขเป็นตัวอย่างสำหรับเทมเพลต</p></article>
      <article class="tier" data-animate><span class="tag">PREMIUM</span><h3>พรีเมียมกลางเวหา</h3><div class="price">฿39,900<small>ขึ้นไป</small></div><ul><li>ที่นั่งพรีเมียมและขึ้นเครื่องก่อน</li><li>กระเป๋าโหลด 2 ใบ</li><li>อาหารคอร์สและเลานจ์</li></ul><p class="stat-label">จำนวนที่นั่งอาจจำกัดในฤดูท่องเที่ยว</p></article>
    </div>
    <div class="fare-foot"><span>ราคาเป็นตัวอย่างสำหรับเทมเพลต · ไม่ใช่ข้อเสนอที่เปิดขายจริง</span><span>ตรวจสอบเงื่อนไขการเปลี่ยนและยกเลิกก่อนจอง</span></div>
  </div>
  ${foot("อัตราค่าโดยสาร · ราคารวมภาษีและค่าธรรมเนียมตามเงื่อนไข", "08")}
</section>

<section class="slide s-cover sky-close">
  <div class="cover-media"><img src="${skyPhoto}" alt="เครื่องบินบินเหนือเมฆในแสงอาทิตย์อ่อน" loading="lazy" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("09", "จองที่นั่ง", "ราคาดีถึง 31 มี.ค.")}
  <div class="content">
    <div class="eyebrow" data-animate>เริ่มต้นทริปที่สั้นลง</div>
    <h1 data-words>ออกเดินทาง<br>จากจุดที่คุณยืนอยู่</h1>
    <div class="booking-card" data-animate><div><h3>รับข้อเสนอเส้นทาง Climate Conscious</h3><p>ลงทะเบียนเพื่อรับรายละเอียดที่นั่งและเงื่อนไขการชดเชยคาร์บอนจากทีมบริการ</p><a class="booking-cta" href="https://example.org" aria-label="จองเที่ยวบินตัวอย่าง">จองเที่ยวบิน <span class="ph-icon" data-phosphor-icon="arrow-up-right" data-phosphor-weight="bold" aria-hidden="true"></span></a></div><div class="fare"><b>฿18,900</b><span>ราคาเริ่มต้น · ไป-กลับ</span></div></div>
  </div>
  <div class="cover-credit">ภาพ: Ross Parmly / Unsplash (Unsplash License)</div>
  ${foot("อัลติจูดแอร์ · เส้นทางตัวอย่างสำหรับการเรียนรู้", "09")}
</section>
`,
};
