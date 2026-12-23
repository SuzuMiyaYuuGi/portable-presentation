// Deep Sea Observatory v2: a cinematic marine-science expedition report.
// Abyss palette, curved capsule geometry, Krona One/Prompt type and bioluminescent motifs are inherited.
const S = '[data-style="deepsea"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>MARE-7 EXPEDITION</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · SAMPLE FIELD LOG</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;

export default {
  id: "deepsea",
  extends: true,
  category: "science",
  register: "storytelling",
  transition: "rise",
  routing: {
    useWhen: "An expedition, marine-science team, aquarium, or ocean-conservation group tells an evidence-led story from the deep",
    fonts: "Krona One EN · Prompt TH",
    grammar: "abyss depth, rising light, caustic arcs, rounded capsules, specimen frames, sonar rings, bioluminescent reveals",
    avoid: "generic blue gradients, aquarium clip-art, neon on every card, unsupported ecological claims",
  },
  credits: "Jake Gaviola ijakegaviola / Wikimedia Commons (CC0 1.0); Jerry Reid, USFWS / Wikimedia Commons (Public Domain); Randel Kreitsberg / Wikimedia Commons (CC BY 4.0); NOAA National Marine Sanctuaries / Wikimedia Commons (Public Domain); Charles J. Sharp / Wikimedia Commons (CC BY-SA 4.0); Matthew T Rader / Wikimedia Commons (CC BY-SA 4.0); Diego Delso / Wikimedia Commons (CC BY-SA 4.0); Nata Mostova / Wikimedia Commons (CC BY-SA 4.0).",
  css: String.raw`
/* Keep the departing scene still while the incoming panel travels over it. */
html${S}[data-transition] .deck[data-dir] .slide.leaving{animation:none}

html${S}{--hdr-ink:#e6fbff;--hdr-muted:#9fc4d3;--hdr-accent:#43e6d8;--ok:#7af2c0;--warn:#ffd36a;--bad:#ff8d9f;--slide-bg:#020b1b;--media-r:28px;--person-r:50%}
${S} .slide{--slide-bg:radial-gradient(80% 60% at 88% 8%,rgba(67,230,216,.12),transparent 48%),radial-gradient(55% 70% at 8% 80%,rgba(124,108,255,.13),transparent 52%),linear-gradient(180deg,#061b31,#031326 56%,#010712);background-color:#020b1b;isolation:isolate}
${S} .slide:nth-child(2n){--slide-bg:radial-gradient(58% 54% at 14% 6%,rgba(124,108,255,.15),transparent 52%),radial-gradient(70% 70% at 92% 90%,rgba(67,230,216,.1),transparent 54%),linear-gradient(160deg,#071b31,#020d1c 58%,#010611)}
${S} .slide::before{height:1px;background:linear-gradient(90deg,transparent,#43e6d8 25%,#7c6cff 76%,transparent);box-shadow:0 0 18px rgba(67,230,216,.35)}
${S} .slide::after{top:41%;right:3%;font-size:min(240px,27vh);color:rgba(67,230,216,.042);-webkit-text-stroke:1px rgba(67,230,216,.14)}
${S} .content::before{content:"";position:absolute;inset:4% 1% 2%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 72% 4%,rgba(185,247,255,.09),transparent 23%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1100 510' preserveAspectRatio='none'%3E%3Cg fill='none' stroke='%2343e6d8' stroke-opacity='.075' stroke-width='1.3'%3E%3Cellipse cx='572' cy='-40' rx='78' ry='49'/%3E%3Cellipse cx='572' cy='-40' rx='156' ry='98'/%3E%3Cellipse cx='572' cy='-40' rx='234' ry='147'/%3E%3Cellipse cx='572' cy='-40' rx='312' ry='196'/%3E%3Cellipse cx='572' cy='-40' rx='390' ry='245'/%3E%3Cellipse cx='572' cy='-40' rx='468' ry='294'/%3E%3Cellipse cx='572' cy='-40' rx='546' ry='343'/%3E%3Cellipse cx='572' cy='-40' rx='624' ry='392'/%3E%3Cellipse cx='572' cy='-40' rx='702' ry='441'/%3E%3Cellipse cx='572' cy='-40' rx='780' ry='490'/%3E%3C/g%3E%3C/svg%3E") center/100% 100% no-repeat;opacity:.64}
${S} .content::after{content:"";position:absolute;left:66%;bottom:2%;width:2px;height:62%;z-index:-1;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(185,247,255,.55),transparent);box-shadow:0 0 18px rgba(67,230,216,.3);opacity:.26;transform:none}
${S} .slide.active .content::after{animation:deepRiseLine 6.5s ease-in-out infinite}
@keyframes deepRiseLine{0%{transform:translateY(16px);opacity:0}18%{opacity:.45}78%{opacity:.16}100%{transform:translateY(-80px);opacity:0}}
${S} .slide{padding-bottom:18px}
${S} .content{padding-top:12px!important;padding-bottom:0!important}
${S} .header{padding-bottom:11px;border-bottom:1px solid rgba(67,230,216,.16)}
${S} .mark{box-shadow:0 0 0 6px rgba(67,230,216,.05),0 0 28px rgba(67,230,216,.18);font-family:var(--display)}
${S} .brand-text strong{letter-spacing:.06em}
${S} .kicker{color:#d6fbff;letter-spacing:.06em}
${S} .kicker b{color:#9bf9ef}
${S} .footer{border-top:1px solid rgba(67,230,216,.14);padding-top:10px}
${S} .footer span:first-child{color:#bddde6}
${S} .footer span:last-child{color:#43e6d8;font-weight:800}
${S} h1,${S} h2{font-family:var(--display);line-height:1.24;text-shadow:0 12px 30px rgba(0,3,12,.6)}
${S} h2{font-size:clamp(30px,3.25vw,44px)}
${S} .lead{color:#c7e8ef}
${S} p{color:#a9c9d4}
${S} .eyebrow{color:#9bf9ef!important;letter-spacing:.13em}
${S} .eyebrow::before{height:1px;background:linear-gradient(90deg,#43e6d8,transparent)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{color:#6cf4e8;-webkit-text-fill-color:currentColor}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{position:relative;background:linear-gradient(145deg,rgba(11,48,74,.97),rgba(5,25,44,.98));border:1px solid rgba(67,230,216,.33);box-shadow:inset 0 1px 0 rgba(230,251,255,.06),0 24px 44px rgba(0,3,12,.35)}
${S} .card::before,${S} .era::before,${S} .flow-step::before{content:"";position:absolute;left:22px;right:22px;top:0;height:2px;background:linear-gradient(90deg,#43e6d8,rgba(124,108,255,0));opacity:.7}
${S} .card:hover{border-color:rgba(67,230,216,.62);box-shadow:inset 0 1px 0 rgba(230,251,255,.08),0 30px 58px rgba(0,3,12,.42)}
${S} .card h3{color:#e8fdff}
${S} .tag,${S} .pill{background:rgba(67,230,216,.08);border-color:rgba(67,230,216,.3);color:#c9fbff}
${S} .banner{background:linear-gradient(120deg,rgba(62,112,166,.92),rgba(53,45,113,.96));border-color:#43e6d8;box-shadow:8px 8px 0 rgba(2,10,23,.65)}
${S} .mini-table{background:rgba(6,27,48,.96);border-radius:24px 24px 8px 8px;border-color:rgba(67,230,216,.3)}
${S} .mini-table th{background:#0e3a55;color:#d9fdff;border-bottom-color:rgba(67,230,216,.3);text-transform:none;letter-spacing:.04em}
${S} .mini-table td{color:#b8d9e3;border-bottom-color:rgba(67,230,216,.12)}
${S} .mini-table td:first-child{color:#e8fdff}
${S} .track{height:12px;background:#0b2b47;border:1px solid rgba(67,230,216,.12);border-radius:99px}
${S} .fill{background:linear-gradient(90deg,#1a93a7,#43e6d8 62%,#b9f7ff);box-shadow:0 0 18px rgba(67,230,216,.35)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#6758d1,#9c8eff)}
${S} .bar label{color:#d2f0f6}
${S} .bar strong{color:#93c2d0}
${S} .ring{background:conic-gradient(var(--rc,#43e6d8) calc(var(--p,0)*1%),rgba(67,230,216,.1) 0);box-shadow:0 0 0 1px rgba(67,230,216,.22),inset 0 0 38px rgba(67,230,216,.08),0 20px 44px rgba(0,3,12,.36)}
${S} .ring::before{inset:13px;background:#071e35;border:1px solid rgba(67,230,216,.22)}
${S} .ring span{color:#effeff}
${S} .timeline::before{background:linear-gradient(180deg,#43e6d8,#7c6cff)}
${S} .timeline li::before{background:#061a32;border-color:#43e6d8;box-shadow:0 0 0 5px rgba(67,230,216,.08),0 0 18px rgba(67,230,216,.35)}
${S} .timeline time{color:#8af8ed;font-family:var(--display)}
${S} .timeline strong{color:#effeff}
${S} .timeline span{color:#a6c8d3}
${S} .era.old{border-color:rgba(150,177,189,.28);opacity:.94}
${S} .era.now{border-color:rgba(67,230,216,.72);box-shadow:inset 0 0 0 1px rgba(67,230,216,.08),0 28px 56px rgba(0,3,12,.4)}
${S} .era h3{color:#effeff}
${S} .era li{color:#afd0da}
${S} .tabs [role=tab]{border-radius:999px;border-color:rgba(67,230,216,.3);color:#d8fbff;background:rgba(7,28,49,.82)}
${S} .tabs [role=tab][aria-selected=true]{background:#8af8ed;border-color:#8af8ed;color:#000}
${S} .deep-cover .cover-media{background:#031326}
${S} .deep-cover{--cover-ink:#f2ffff;--scrim:linear-gradient(90deg,rgba(1,7,17,.95) 0%,rgba(1,7,17,.75) 46%,rgba(1,7,17,.16) 100%),linear-gradient(0deg,rgba(1,7,17,.92),transparent 50%)}
${S} .deep-cover .cover-media img{opacity:.78}
${S} .deep-cover .cover-media::before{content:"";position:absolute;inset:0;z-index:2;background:radial-gradient(ellipse at 76% 16%,rgba(185,247,255,.12),transparent 24%),linear-gradient(120deg,transparent 40%,rgba(67,230,216,.055) 54%,transparent 64%);pointer-events:none}
${S} .deep-cover .content{max-width:none}
${S} .deep-cover-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(285px,.6fr);gap:clamp(30px,5vw,80px);align-items:center;width:100%}
${S} .deep-cover h1{font-size:clamp(43px,5.1vw,72px);max-width:780px}
${S} .deep-cover .lead{max-width:700px}
${S} .deep-gauge{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:24px 22px;background:linear-gradient(160deg,rgba(7,34,57,.8),rgba(2,13,27,.82));border:1px solid rgba(67,230,216,.34);box-shadow:inset 0 0 50px rgba(67,230,216,.05),0 28px 60px rgba(0,3,12,.4);border-radius:100px 100px 22px 22px}
${S} .deep-gauge-kicker{font:800 13.6px/1.5 var(--sans);letter-spacing:.13em;color:#9bf9ef;text-align:center;margin-bottom:5px}
${S} .deep-gauge-line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(67,230,216,.14);font-size:13.6px;color:#9ec6d2}
${S} .deep-gauge-line:last-child{border-bottom:0}
${S} .deep-gauge-line b{font-family:var(--display);color:#efffff;font-size:14px;font-weight:400}
${S} .deep-gauge-mark{display:flex;justify-content:center;gap:7px;margin-bottom:4px}
${S} .deep-gauge-mark i{width:8px;height:8px;border-radius:50%;background:#43e6d8;box-shadow:0 0 12px rgba(67,230,216,.7)}
${S} .deep-gauge-mark i:nth-child(2){opacity:.42}.deep-gauge-mark i:nth-child(3){opacity:.2}
${S} .deep-cover .credit{left:auto;right:28px;top:122px;bottom:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#020912!important;color:#fff!important;border:1px solid rgba(67,230,216,.5);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.42)}
${S} .deep-depth-grid{display:grid;grid-template-columns:minmax(0,.72fr) minmax(430px,1.28fr);gap:30px;align-items:center}
${S} .deep-depth-panel{position:relative;padding:18px 20px 16px 50px;background:linear-gradient(160deg,rgba(7,34,56,.82),rgba(2,14,29,.9));border:1px solid rgba(67,230,216,.26);box-shadow:inset 0 0 60px rgba(67,230,216,.035),0 28px 55px rgba(0,3,12,.35);border-radius:100px 25px 25px 25px}
${S} .deep-depth-scale{position:absolute;left:16px;top:24px;bottom:20px;display:flex;flex-direction:column;justify-content:space-between;color:#78b9c7;font:700 10px/1 var(--sans);letter-spacing:.04em}
${S} .deep-depth-scale span{display:flex;align-items:center;gap:7px}
${S} .deep-depth-scale span::before{content:"";width:14px;height:1px;background:rgba(67,230,216,.48)}
${S} .deep-depth-panel .timeline.vertical{gap:10px;padding-left:30px}
${S} .deep-depth-panel .timeline.vertical::before{left:7px}
${S} .deep-depth-panel .timeline.vertical li{padding:11px 14px;background:linear-gradient(145deg,rgba(11,46,71,.72),rgba(4,24,43,.85));border:1px solid rgba(67,230,216,.14);border-radius:14px 18px 18px 14px}
${S} .deep-depth-panel .timeline.vertical li::before{left:-28px;top:18px}
${S} .deep-depth-panel .timeline strong{font-size:15.6px}
${S} .deep-depth-panel .timeline span{font-size:14px;line-height:1.5}
${S} .deep-species{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(250px,.5fr);gap:22px;align-items:stretch;height:min(50vh,365px)}
${S} .deep-species>*{min-width:0;min-height:0;height:100%;overflow:hidden}
${S} .deep-species-board{position:relative;width:100%;min-width:0;height:100%;padding:13px;background:linear-gradient(145deg,rgba(8,37,61,.96),rgba(2,15,30,.98));border:1px solid rgba(67,230,216,.34);box-shadow:0 28px 56px rgba(0,3,12,.36);border-radius:34px 34px 14px 14px}
${S} .deep-species-board .hotspots{height:100%;min-height:0;overflow:hidden;border-radius:24px 24px 8px 8px;background:linear-gradient(145deg,#0a4561,#021326)}
${S} .deep-species-board .hotspots>img{width:100%;height:100%;object-fit:cover}
${S} .deep-species-board .hotspot{background:#0a5f72;border-color:#e4feff;color:#fff;box-shadow:0 0 0 5px rgba(67,230,216,.12),0 8px 18px rgba(0,3,12,.45)}
${S} .deep-species-board .hotspot[aria-expanded=true]{background:#7c6cff;border-color:#d9d4ff}
${S} .deep-species-board .hs-pop{background:#071e35;border-color:rgba(67,230,216,.44);box-shadow:0 24px 45px rgba(0,3,12,.55);border-radius:18px 18px 6px 18px}
${S} .deep-species-board .hs-pop h3{color:#efffff}
${S} .deep-species-board .hs-pop p{color:#b7d9e3}
${S} .deep-species-board .credit{right:12px;left:auto;bottom:12px}
${S} .deep-species-aside{height:100%;padding:20px;background:linear-gradient(155deg,rgba(13,49,72,.9),rgba(4,22,41,.94));border-left:2px solid #7c6cff;border-radius:14px 60px 14px 14px}
${S} .deep-species-aside h3{font-size:16px;color:#b9b0ff}
${S} .deep-species-aside ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}
${S} .deep-species-aside li{display:grid;grid-template-columns:30px 1fr;gap:9px;font-size:15px;line-height:1.5;color:#afd1dc}
${S} .deep-species-aside li b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:rgba(67,230,216,.09);border:1px solid rgba(67,230,216,.3);color:#a4fff6;font:700 13.6px/1 var(--sans)}
${S} .deep-health{display:grid;grid-template-columns:minmax(300px,.65fr) minmax(0,1.35fr);gap:24px;align-items:stretch}
${S} .deep-coral-frame{position:relative;width:100%;min-width:0;margin:0;min-height:0;height:100%;background:#071e35;border:1px solid rgba(67,230,216,.26);border-radius:140px 140px 18px 18px;overflow:hidden;box-shadow:0 28px 58px rgba(0,3,12,.38)}
${S} .deep-coral-frame img{width:100%;height:100%;object-fit:cover;filter:saturate(.88) contrast(1.05)}
${S} .deep-coral-frame::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(2,12,25,.72),transparent 52%);pointer-events:none}
${S} .deep-health-panel{padding:24px;background:linear-gradient(155deg,rgba(9,44,67,.83),rgba(3,19,37,.92));border:1px solid rgba(67,230,216,.24);border-radius:28px 28px 10px 28px;box-shadow:inset 0 0 56px rgba(67,230,216,.035),0 28px 55px rgba(0,3,12,.35)}
${S} .deep-health-panel .rings{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
${S} .deep-health-panel .ring{width:min(170px,12vw);min-width:112px}
${S} .deep-health-panel .ring span{font-size:clamp(20px,2.3vw,30px)}
${S} .deep-health-panel .ring-label{font-size:15px;line-height:1.5;color:#c3e2ea}
${S} .deep-chart-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(240px,.45fr);gap:20px;align-items:stretch}
${S} .deep-chart-card{position:relative;padding:13px 18px 8px;background:linear-gradient(150deg,rgba(10,43,67,.94),rgba(2,16,31,.96));border:1px solid rgba(67,230,216,.24);border-radius:26px 26px 8px 26px;box-shadow:0 24px 50px rgba(0,3,12,.32)}
${S} .deep-chart-card svg{width:100%;max-height:258px;overflow:visible}
${S} .deep-chart-card .gridline{stroke:rgba(67,230,216,.12);stroke-width:1}
${S} .deep-chart-card .axis{fill:#9ec7d2;font:11px var(--sans)}
${S} .deep-chart-card .line{fill:none;stroke:#43e6d8;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px rgba(67,230,216,.4))}
${S} .deep-chart-card .line.alt{stroke:#9b8cff;filter:drop-shadow(0 0 6px rgba(124,108,255,.35))}
${S} .deep-chart-card .area{fill:rgba(67,230,216,.12)}
${S} .deep-chart-card .dot{fill:#e8ffff;stroke:#43e6d8;stroke-width:3}.deep-chart-card .dot.alt{fill:#fff;stroke:#9b8cff}
${S} .deep-chart-note{padding:21px;background:linear-gradient(155deg,rgba(18,47,73,.94),rgba(8,22,43,.96));border:1px solid rgba(67,230,216,.22);border-radius:10px 54px 20px 20px;box-shadow:inset 3px 0 0 #7c6cff}
${S} .deep-chart-note .big-number{font-size:42px;margin-bottom:4px}
${S} .deep-chart-note ul{margin:12px 0 0;padding-left:18px;color:#bddce4;font-size:15px;line-height:1.5}
${S} .deep-chart-note li{margin:7px 0}
${S} .deep-chart-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13.6px;color:#c3e2ea;margin-top:2px}
${S} .deep-chart-legend span{display:inline-flex;align-items:center;gap:6px}
${S} .deep-chart-legend i{width:18px;height:3px;border-radius:4px;background:#43e6d8}.deep-chart-legend span:nth-child(2) i{background:#9b8cff}
${S} .deep-mosaic .media{border:1px solid rgba(67,230,216,.3);box-shadow:0 20px 42px rgba(0,3,12,.38)}
${S} .deep-mosaic .media::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(1,8,18,.55),transparent 42%);pointer-events:none}
${S} .deep-mosaic .credit{font-size:10px;padding:2px 6px;background:rgba(1,8,18,.74)}
${S} .deep-mosaic .species-cap{position:absolute;left:12px;bottom:36px;z-index:2;font-size:13.6px;font-weight:700;color:#f7ffff;background:rgba(1,8,18,.8);border:1px solid rgba(67,230,216,.18);padding:3px 7px;border-radius:6px;line-height:1.4}
${S} .deep-compare .era{padding:18px;border-radius:28px 28px 10px 28px}
${S} .deep-era-photo{position:relative;width:100%;aspect-ratio:auto;height:150px;margin-bottom:14px;border-radius:18px 18px 5px 18px;overflow:hidden;background:#071e35}
${S} .deep-era-photo img{width:100%;height:100%;object-fit:cover}
${S} .deep-era-photo .credit{font-size:10px;padding:2px 6px}
${S} .deep-compare h3{font-size:22px}
${S} .deep-compare .era ul{padding-left:18px}
${S} .deep-met{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0 8px}
${S} .deep-met div{padding:9px 8px;background:rgba(67,230,216,.055);border:1px solid rgba(67,230,216,.15);border-radius:12px;text-align:center}
${S} .deep-met b{display:block;font:400 21px/1.2 var(--display);color:#93f9ef}
${S} .deep-met span{display:block;font-size:13.5px;line-height:1.35;color:#c1dfe7;margin-top:3px}
${S} .deep-team{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(280px,.7fr);gap:26px;align-items:center}
${S} .deep-team .team{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
${S} .deep-team .person{padding:15px 12px;background:#0a253b;border:1px solid rgba(67,230,216,.17);border-radius:72px 72px 14px 14px;text-align:center}
${S} .deep-team .avatar{width:80px;margin:0 auto;background:#104458;border:1px solid rgba(67,230,216,.38);box-shadow:0 0 0 7px rgba(67,230,216,.035),0 0 28px rgba(67,230,216,.13);color:#e7ffff;font-family:var(--display)}
${S} .deep-team .person strong{color:#efffff;font-size:14px}
${S} .deep-team .person span{color:#c0dfe7;font-size:13.6px;line-height:1.45}
${S} .deep-protocol{padding:22px;background:linear-gradient(155deg,rgba(17,49,75,.9),rgba(7,21,40,.94));border-left:2px solid #43e6d8;border-radius:16px 86px 16px 16px}
${S} .deep-protocol h3{color:#c8fff9;font-size:16px}
${S} .deep-protocol ol{margin:12px 0 0;padding-left:18px;color:#a9ced9;font-size:15px;line-height:1.55}
${S} .deep-protocol li{margin:6px 0}
${S} .deep-close{position:relative;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.55fr);gap:38px;align-items:center;padding:34px;background:radial-gradient(ellipse at 82% 20%,rgba(67,230,216,.12),transparent 40%),linear-gradient(135deg,rgba(9,39,61,.92),rgba(2,11,24,.92));border:1px solid rgba(67,230,216,.26);border-radius:100px 22px 22px 100px;box-shadow:inset 0 0 80px rgba(67,230,216,.035),0 34px 70px rgba(0,3,12,.38)}
${S} .deep-close h1{font-size:clamp(44px,6.4vw,88px);line-height:1.28;max-width:850px}
${S} .deep-sonar{position:relative;width:min(290px,24vw);aspect-ratio:1;margin:auto;border-radius:50%;border:1px solid rgba(67,230,216,.34);background:radial-gradient(circle,#b9f7ff 0 3px,transparent 4px),repeating-radial-gradient(circle,transparent 0 23px,rgba(67,230,216,.15) 24px 25px);box-shadow:inset 0 0 62px rgba(67,230,216,.08),0 0 0 13px rgba(67,230,216,.025),0 30px 60px rgba(0,3,12,.3)}
${S} .deep-sonar::before{content:"";position:absolute;inset:12%;border-radius:50%;background:conic-gradient(from 0deg,rgba(67,230,216,.45),transparent 26%);animation:deepSweep 5s linear infinite;mask-image:radial-gradient(circle,transparent 0 17%,#000 18%)}
${S} .deep-sonar::after{content:"551 m";position:absolute;inset:0;display:grid;place-items:center;font:400 clamp(24px,3.3vw,42px)/1 var(--display);color:#eaffff;text-shadow:0 0 18px rgba(67,230,216,.45)}
@keyframes deepSweep{to{transform:rotate(1turn)}}
${S} .slide.active [data-animate]{animation-name:deepSurge}
${S} .slide.active [data-words] .w{animation-name:deepWord}
@keyframes deepSurge{from{opacity:0;transform:translateY(30px) scale(.985)}to{opacity:1;transform:none}}
@keyframes deepWord{from{opacity:0;transform:translateY(.65em);filter:none}to{opacity:1;transform:none;filter:none}}
${S} .slide.active .deep-coral-frame{animation:deepPhotoRise .85s cubic-bezier(.16,1,.3,1) .38s both}
@keyframes deepPhotoRise{from{opacity:0;transform:translateY(28px);clip-path:inset(18% 0 0 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@media(max-width:1100px){
  ${S} .deep-cover-grid,${S} .deep-depth-grid,${S} .deep-species,${S} .deep-health,${S} .deep-chart-grid,${S} .deep-team,${S} .deep-close{grid-template-columns:1fr}
  ${S} .deep-coral-frame{height:320px}
  ${S} .deep-health-panel .ring{width:150px}
  ${S} .deep-sonar{width:240px}
}
@media(max-width:720px){
  ${S} .slide{--slide-bg:radial-gradient(70% 40% at 90% 0,rgba(67,230,216,.12),transparent 62%),linear-gradient(180deg,#071b31,#020b1b)}
  ${S} .content::before,${S} .content::after{display:none}
  ${S} .deep-cover .credit{right:14px;top:90px;bottom:auto;left:auto;max-width:calc(100% - 28px)}
  ${S} .deep-cover .content{padding-top:52px!important}
  ${S} .deep-gauge{max-width:430px}
  ${S} .deep-depth-panel{padding-left:44px}
  ${S} .deep-species{height:auto}
  ${S} .deep-species-board .hotspots{min-height:0;height:260px}
  ${S} .deep-species-board .hotspots>img{height:100%}
  ${S} .deep-species-board .credit{top:10px;bottom:auto;left:10px;right:auto;max-width:calc(100% - 20px)}
  ${S} .deep-health-panel .rings{grid-template-columns:1fr;gap:18px}
  ${S} .deep-health-panel .ring{width:155px}
  ${S} .deep-team .team{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .deep-met{grid-template-columns:1.35fr 1fr 1fr;gap:4px}
  ${S} .deep-met div{padding:9px 2px}
  ${S} .deep-compare .era{padding:13px}
  ${S} .deep-compare h3{font-size:clamp(16px,4.3vw,21px)}
  ${S} .deep-close{padding:24px;border-radius:54px 18px 18px 18px}
  ${S} .deep-close h1{font-size:clamp(38px,11vw,56px)}
  ${S} .deep-sonar{width:220px}
}
@media print{${S} .content::after,${S} .deep-sonar::before{animation:none!important;opacity:.2!important}${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active s-cover deep-cover">
  <div class="cover-media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Sharks-underwater-oslob_%28Unsplash%29.jpg/1920px-Sharks-underwater-oslob_%28Unsplash%29.jpg" alt="ฉลามว่ายในน้ำทะเลสีน้ำเงินลึก" width="1920" height="1079" loading="eager" fetchpriority="high" decoding="async"></div>
  ${head("01", "EXPEDITION REPORT / 2026", "ABYSS OBSERVATORY")}
  <div class="content">
    <div class="deep-cover-grid">
      <div>
        <div class="eyebrow" data-animate>MARE-7 / FIELD LOG 01</div>
        <h1 data-words>551 เมตรใต้ผิวน้ำ<br><span class="grad">สิ่งที่เราเห็นเปลี่ยนวิธีเข้าใจทะเล</span></h1>
        <p class="lead" data-animate>รายงานสำรวจแนวปะการังและเขตแสงน้อยของทีม MARE-7 ชี้ว่าสิ่งมีชีวิตในเขตเปลี่ยนผ่านตอบสนองต่ออุณหภูมิเร็วกว่าที่ทีมคาดไว้</p>
        <div class="tagrow" data-animate><span class="tag">ข้อมูลสาธิต</span><span class="tag">สำรวจ 18 วัน</span><span class="tag">4 สถานี</span></div>
      </div>
      <aside class="deep-gauge" data-animate aria-label="สรุปข้อมูลการสำรวจ">
        <div class="deep-gauge-mark" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="deep-gauge-kicker">DIVE PROFILE / SAMPLE DATA</div>
        <div class="deep-gauge-line"><span>ความลึกสูงสุด</span><b>551 m</b></div>
        <div class="deep-gauge-line"><span>อุณหภูมิน้ำ</span><b>8.4°C</b></div>
        <div class="deep-gauge-line"><span>เวลาสำรวจ</span><b>18 วัน</b></div>
        <div class="deep-gauge-line"><span>สถานีวัด</span><b>4 จุด</b></div>
      </aside>
    </div>
  </div>
  <span class="credit">ภาพ: Jake Gaviola ijakegaviola / Wikimedia Commons (CC0 1.0)</span>
  ${foot("MARE-7 EXPEDITION · รายงานตัวอย่างเพื่อสาธิตรูปแบบ", "01")}
</section>

<section class="slide">
  ${head("02", "DEPTH ZONES", "LIGHT DISAPPEARS / LIFE CHANGES")}
  <div class="content deep-depth-grid">
    <div>
      <div class="eyebrow" data-animate>FROM SUNLIGHT TO ABYSS</div>
      <h2 data-animate>สี่เขตความลึก<br>ที่ระบบนิเวศไม่เหมือนกัน</h2>
      <p class="lead" data-animate>แสงคือตัวแปรแรกที่เปลี่ยนไป เมื่อลงลึกมากขึ้น อุณหภูมิลดลง อาหารกระจายตัว และสิ่งมีชีวิตต้องใช้กลยุทธ์ใหม่เพื่ออยู่รอด</p>
      <div class="tagrow" data-animate><span class="tag">0–200 m</span><span class="tag">200–1,000 m</span><span class="tag">1,000–4,000 m</span><span class="tag">4,000 m+</span></div>
    </div>
    <div class="deep-depth-panel" data-animate>
      <div class="deep-depth-scale" aria-hidden="true"><span>0 m</span><span>200 m</span><span>1,000 m</span><span>4,000 m</span><span>6,000 m</span></div>
      <ol class="timeline vertical">
        <li><time>SUNLIGHT · 0–200 m</time><strong>เขตแสงเต็ม</strong><span>แพลงก์ตอนพืชใช้แสงสร้างอาหาร เป็นจุดเริ่มต้นของสายใยอาหารในทะเล</span></li>
        <li><time>TWILIGHT · 200–1,000 m</time><strong>แสงเหลือน้อยกว่า 1%</strong><span>สัตว์หลายชนิดอพยพขึ้นลงตามแสงและใช้แสงจากร่างกายสื่อสารกัน</span></li>
        <li><time>MIDNIGHT · 1,000–4,000 m</time><strong>ไร้แสงแดด</strong><span>อาหารตกลงมาจากชั้นบน สิ่งมีชีวิตใช้กลิ่นและแรงสั่นสะเทือน</span></li>
        <li><time>ABYSS · 4,000 m+</time><strong>แรงดันสูงและหนาวจัด</strong><span>อุณหภูมิใกล้ 2–4°C และระบบนิเวศฟื้นตัวช้ามาก</span></li>
      </ol>
    </div>
  </div>
  ${foot("แผนที่ความลึก · ตัวเลขเป็นค่าอ้างอิงทั่วไป", "02")}
</section>

<section class="slide">
  ${head("03", "SPECIES HOTSPOTS", "READ THE REEF LIKE A MAP")}
  <div class="content">
    <div class="eyebrow" data-animate>STATION B / REEF TRANSECT</div>
    <h2 data-animate>จุดเล็ก ๆ บนแนวปะการัง<br>คือหลักฐานของทั้งระบบ</h2>
    <div class="deep-species">
      <div class="deep-species-board" data-animate>
        <div class="hotspots" aria-label="ภาพแนวปะการังพร้อมจุดสำรวจ">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Coral_Reef.jpg/1920px-Coral_Reef.jpg" alt="แนวปะการังและฝูงปลาในน้ำทะเลใส" width="1920" height="1283" loading="eager" decoding="async">
          <button class="hotspot" style="--x:28%;--y:64%" aria-controls="deep-hs1" aria-expanded="false">1</button>
          <button class="hotspot" style="--x:62%;--y:42%" aria-controls="deep-hs2" aria-expanded="false">2</button>
          <button class="hotspot" style="--x:77%;--y:72%" aria-controls="deep-hs3" aria-expanded="false">3</button>
          <div class="hs-pop" id="deep-hs1" style="--x:28%;--y:64%" hidden><h3>ปะการังโครงสร้าง</h3><p>เป็นที่อยู่อาศัยและตัวลดพลังงานคลื่น จุดนี้ใช้ประเมินความต่อเนื่องของแนวปะการัง</p></div>
          <div class="hs-pop" id="deep-hs2" style="--x:62%;--y:42%" hidden><h3>ฝูงปลาขนาดเล็ก</h3><p>ความหนาแน่นของปลาวัยอ่อนบอกคุณภาพแหล่งอนุบาลและอาหารในแนว</p></div>
          <div class="hs-pop left" id="deep-hs3" style="--x:77%;--y:72%" hidden><h3>ฟองน้ำและตัวกรองน้ำ</h3><p>ตัวกรองตามธรรมชาติช่วยหมุนเวียนสารอาหารและลดความขุ่นของน้ำ</p></div>
          <span class="credit">ภาพ: Jerry Reid, USFWS / Wikimedia Commons (Public Domain)</span>
        </div>
      </div>
      <aside class="deep-species-aside" data-animate>
        <h3>FIELD NOTES / สถานี B</h3>
        <ul>
          <li><b>1</b><span>แนวปะการังต่อเนื่อง 62% ของเส้นสำรวจตัวอย่าง</span></li>
          <li><b>2</b><span>พบปลาวัยอ่อน 37 ชนิดในรอบสำรวจ 5 วัน</span></li>
          <li><b>3</b><span>ฟองน้ำหนาแน่นที่ขอบแนวด้านตะวันออก</span></li>
        </ul>
      </aside>
    </div>
  </div>
  ${foot("SPECIES MAP · แตะหมายเลขเพื่ออ่านบันทึกภาคสนาม", "03")}
</section>

<section class="slide">
  ${head("04", "CORAL HEALTH", "ONE REEF / THREE SIGNALS")}
  <div class="content deep-health">
    <figure class="deep-coral-frame media" data-zoom>
      <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg/1280px-Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg" alt="ปะการังกิ่งสีน้ำตาลอ่อนใต้น้ำ" width="1280" height="1280" loading="lazy" decoding="async">
      <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg" target="_blank" rel="noopener">ภาพ: Diego Delso / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
    </figure>
    <div class="deep-health-panel" data-animate>
      <div class="eyebrow">STATION B / 2025 SAMPLE</div>
      <h2>สุขภาพแนวปะการัง<br>ต้องอ่านสามค่าควบคู่กัน</h2>
      <div class="rings">
        <div><div class="ring" data-ring="62" style="--rc:#43e6d8"><span><b data-count="62">62</b>%</span></div><p class="ring-label">ปะการังมีชีวิต<br>ในเส้นสำรวจ</p></div>
        <div><div class="ring" data-ring="18" style="--rc:#ffd36a"><span><b data-count="18">18</b>%</span></div><p class="ring-label">พื้นที่ฟอกขาว<br>จากตัวอย่าง</p></div>
        <div><div class="ring" data-ring="84" style="--rc:#9b8cff"><span><b data-count="84">84</b>%</span></div><p class="ring-label">ความหลากหลายปลา<br>เทียบค่าฐาน</p></div>
      </div>
    </div>
  </div>
  ${foot("CORAL HEALTH · ค่าตัวอย่างจากสถานี B", "04")}
</section>

<section class="slide">
  ${head("05", "TEMPERATURE SERIES", "2015–2025 / THREE STATIONS")}
  <div class="content">
    <div class="eyebrow" data-animate>WATER TEMPERATURE / WEEKLY MEAN</div>
    <h2 data-animate>อุณหภูมิไม่ได้เพิ่มแค่ที่ผิวน้ำ<br>แต่ลึกลงไปก็อุ่นขึ้น</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกสถานีสำรวจ">
        <button role="tab" id="deep-t1" aria-controls="deep-p1" aria-selected="true">สถานี A</button>
        <button role="tab" id="deep-t2" aria-controls="deep-p2">สถานี B</button>
        <button role="tab" id="deep-t3" aria-controls="deep-p3">สถานี C</button>
      </div>
      <div role="tabpanel" id="deep-p1" aria-labelledby="deep-t1" class="deep-chart-grid">
        <div class="deep-chart-card">
          <div class="chart-head"><strong>อุณหภูมิน้ำรายสัปดาห์</strong><span>°C / 2015–2025</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟอุณหภูมิน้ำสถานี A ผิวน้ำและความลึก 20 เมตร">
            <g class="gridline"><path d="M52 46H610M52 106H610M52 166H610M52 226H610M52 268H610"/></g>
            <g class="axis"><text x="16" y="50">30</text><text x="16" y="110">29</text><text x="16" y="170">28</text><text x="16" y="230">27</text><text x="22" y="272">26</text><text x="58" y="292">2015</text><text x="180" y="292">2018</text><text x="302" y="292">2021</text><text x="424" y="292">2023</text><text x="558" y="292">2025</text></g>
            <path class="area" d="M60 226 188 208 316 176 444 132 572 98V268H60Z"/>
            <path class="line" pathLength="1" d="M60 226 188 208 316 176 444 132 572 98"/>
            <path class="line alt" pathLength="1" d="M60 248 188 238 316 214 444 184 572 152"/>
            <g class="dot"><circle cx="60" cy="226" r="5"/><circle cx="188" cy="208" r="5"/><circle cx="316" cy="176" r="5"/><circle cx="444" cy="132" r="5"/><circle cx="572" cy="98" r="5"/></g>
          </svg>
          <div class="deep-chart-legend"><span><i></i>ผิวน้ำ</span><span><i></i>ความลึก 20 m</span></div>
        </div>
        <aside class="deep-chart-note"><div class="big-number">+1.4°C</div><div class="stat-label">ผิวน้ำ / 10 ปี</div><ul><li>ค่าสูงสุดในฤดูร้อนเพิ่มชัดเจน</li><li>ความลึก 20 m อุ่นขึ้น 0.8°C</li><li>ข้อมูลสาธิตสำหรับรูปแบบรายงาน</li></ul></aside>
      </div>
      <div role="tabpanel" id="deep-p2" aria-labelledby="deep-t2" class="deep-chart-grid" hidden>
        <div class="deep-chart-card">
          <div class="chart-head"><strong>อุณหภูมิน้ำรายสัปดาห์</strong><span>°C / 2015–2025</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟอุณหภูมิน้ำสถานี B ผิวน้ำและความลึก 20 เมตร">
            <g class="gridline"><path d="M52 46H610M52 106H610M52 166H610M52 226H610M52 268H610"/></g>
            <g class="axis"><text x="16" y="50">30</text><text x="16" y="110">29</text><text x="16" y="170">28</text><text x="16" y="230">27</text><text x="22" y="272">26</text><text x="58" y="292">2015</text><text x="180" y="292">2018</text><text x="302" y="292">2021</text><text x="424" y="292">2023</text><text x="558" y="292">2025</text></g>
            <path class="area" d="M60 232 188 220 316 188 444 142 572 104V268H60Z"/>
            <path class="line" pathLength="1" d="M60 232 188 220 316 188 444 142 572 104"/>
            <path class="line alt" pathLength="1" d="M60 252 188 244 316 220 444 192 572 164"/>
            <g class="dot"><circle cx="60" cy="232" r="5"/><circle cx="188" cy="220" r="5"/><circle cx="316" cy="188" r="5"/><circle cx="444" cy="142" r="5"/><circle cx="572" cy="104" r="5"/></g>
          </svg>
          <div class="deep-chart-legend"><span><i></i>ผิวน้ำ</span><span><i></i>ความลึก 20 m</span></div>
        </div>
        <aside class="deep-chart-note"><div class="big-number">+1.2°C</div><div class="stat-label">ผิวน้ำ / 10 ปี</div><ul><li>อุณหภูมิเกินค่าฐาน 8 สัปดาห์</li><li>ความลึก 20 m อุ่นขึ้น 0.7°C</li><li>ข้อมูลสาธิตสำหรับรูปแบบรายงาน</li></ul></aside>
      </div>
      <div role="tabpanel" id="deep-p3" aria-labelledby="deep-t3" class="deep-chart-grid" hidden>
        <div class="deep-chart-card">
          <div class="chart-head"><strong>อุณหภูมิน้ำรายสัปดาห์</strong><span>°C / 2015–2025</span></div>
          <svg class="chart" viewBox="0 0 640 300" role="img" aria-label="กราฟอุณหภูมิน้ำสถานี C ผิวน้ำและความลึก 20 เมตร">
            <g class="gridline"><path d="M52 46H610M52 106H610M52 166H610M52 226H610M52 268H610"/></g>
            <g class="axis"><text x="16" y="50">30</text><text x="16" y="110">29</text><text x="16" y="170">28</text><text x="16" y="230">27</text><text x="22" y="272">26</text><text x="58" y="292">2015</text><text x="180" y="292">2018</text><text x="302" y="292">2021</text><text x="424" y="292">2023</text><text x="558" y="292">2025</text></g>
            <path class="area" d="M60 214 188 204 316 174 444 150 572 116V268H60Z"/>
            <path class="line" pathLength="1" d="M60 214 188 204 316 174 444 150 572 116"/>
            <path class="line alt" pathLength="1" d="M60 244 188 234 316 206 444 188 572 170"/>
            <g class="dot"><circle cx="60" cy="214" r="5"/><circle cx="188" cy="204" r="5"/><circle cx="316" cy="174" r="5"/><circle cx="444" cy="150" r="5"/><circle cx="572" cy="116" r="5"/></g>
          </svg>
          <div class="deep-chart-legend"><span><i></i>ผิวน้ำ</span><span><i></i>ความลึก 20 m</span></div>
        </div>
        <aside class="deep-chart-note"><div class="big-number">+1.0°C</div><div class="stat-label">ผิวน้ำ / 10 ปี</div><ul><li>ความแปรปรวนสูงสุดในรอบ 10 ปี</li><li>ความลึก 20 m อุ่นขึ้น 0.6°C</li><li>ข้อมูลสาธิตสำหรับรูปแบบรายงาน</li></ul></aside>
      </div>
    </div>
  </div>
  ${foot("TEMPERATURE SERIES · เลือกแท็บเพื่อดูแต่ละสถานี", "05")}
</section>

<section class="slide deep-mosaic">
  ${head("06", "SPECIMEN MOSAIC", "FIVE VIEWS OF MARINE LIFE")}
  <div class="content">
    <div class="eyebrow" data-animate>MARINE LIFE / PHOTO ATLAS</div>
    <h2 data-animate>ชีวิตใต้ทะเล<br>ผ่านภาพถ่ายห้ามุมมอง</h2>
    <div class="mosaic m5">
      <figure class="media" data-zoom>
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea_5.jpg/1280px-Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea_5.jpg" alt="ฉลามครีบดำว่ายใกล้ผิวน้ำจนเห็นเงาสะท้อน" width="1280" height="853" loading="lazy" decoding="async">
        <span class="species-cap">ฉลามครีบดำ</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea_5.jpg" target="_blank" rel="noopener">Charles J. Sharp / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Anglerfish.jpg/1280px-Anglerfish.jpg" alt="ปลาตกเบ็ดอ้าปากกว้างบนโต๊ะ" width="1280" height="853" loading="lazy" decoding="async">
        <span class="species-cap">ปลาตกเบ็ด</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Anglerfish.jpg" target="_blank" rel="noopener">Randel Kreitsberg / Wikimedia Commons (CC BY 4.0)</a></figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Pink_Jellyfish_%2843101678440%29.jpg/1280px-Pink_Jellyfish_%2843101678440%29.jpg" alt="แมงกะพรุนสีชมพูใต้น้ำ" width="1280" height="720" loading="lazy" decoding="async">
        <span class="species-cap">แมงกะพรุน</span><figcaption class="credit">NOAA National Marine Sanctuaries / Wikimedia Commons (PD)</figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Whale_Shark_%28Rhincodon_typus%29_with_open_mouth_in_La_Paz%2C_Mexico.jpg/1280px-Whale_Shark_%28Rhincodon_typus%29_with_open_mouth_in_La_Paz%2C_Mexico.jpg" alt="ฉลามวาฬอ้าปากในทะเล" width="1280" height="960" loading="lazy" decoding="async">
        <span class="species-cap">ฉลามวาฬ</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Whale_Shark_%28Rhincodon_typus%29_with_open_mouth_in_La_Paz%2C_Mexico.jpg" target="_blank" rel="noopener">Matthew T Rader / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg/1280px-Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg" alt="ปะการังแท่งสีอ่อนในทะเล" width="1280" height="1280" loading="lazy" decoding="async">
        <span class="species-cap">ปะการัง Acropora</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg" target="_blank" rel="noopener">Diego Delso / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
      </figure>
    </div>
  </div>
  ${foot("ภาพจากหลายแหล่ง · เลือกภาพเพื่อขยาย", "06")}
</section>

<section class="slide deep-compare">
  ${head("07", "REEF / 2015 VS 2025", "TEN YEARS BETWEEN TWO TRANSECTS")}
  <div class="content">
    <div class="eyebrow" data-animate>ILLUSTRATIVE COMPARISON</div>
    <h2 data-animate>สิบปีผ่านไป<br>แนวปะการังเปลี่ยนไปอย่างไร</h2>
    <div class="matrix">
      <div class="era old" data-animate>
        <figure class="deep-era-photo media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Coral_Reef.jpg/1280px-Coral_Reef.jpg" alt="แนวปะการังและฝูงปลา" width="1280" height="855" loading="lazy" decoding="async"><figcaption class="credit">Jerry Reid, USFWS / Wikimedia Commons (PD)</figcaption></figure>
        <h3>2015 / BASELINE</h3>
        <div class="deep-met"><div><b>78%</b><span>ปะการังมีชีวิต</span></div><div><b>6%</b><span>ฟอกขาว</span></div><div><b>51</b><span>ชนิดปลา</span></div></div>
        <ul><li>แนวปะการังต่อเนื่องและมีโครงสร้างซับซ้อน</li><li>น้ำทะเลเย็นลงช้ากว่าในรอบหลัง</li></ul>
      </div>
      <div class="era now" data-animate>
        <figure class="deep-era-photo media"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Pink_coral_reef_underwater.jpg/1280px-Pink_coral_reef_underwater.jpg" alt="ภาพประกอบแนวปะการังสีชมพู" width="1280" height="960" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Pink_coral_reef_underwater.jpg" target="_blank" rel="noopener">ภาพ: Nata Mostova / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
        <h3>2025 / FOLLOW-UP</h3>
        <div class="deep-met"><div><b>62%</b><span>ปะการังมีชีวิต</span></div><div><b>18%</b><span>ฟอกขาว</span></div><div><b>37</b><span>ชนิดปลา</span></div></div>
        <ul><li>แนวปะการังแตกเป็นหย่อมและฟื้นตัวช้า</li><li>แหล่งหลบภัยของปลาวัยอ่อนลดลง</li></ul>
      </div>
    </div>
  </div>
  ${foot("ข้อมูลสมมติ · ภาพประกอบถ่ายคนละพื้นที่", "07")}
</section>

<section class="slide">
  ${head("08", "RESEARCH TEAM", "SCIENCE NEEDS A WATCH ROSTER")}
  <div class="content deep-team">
    <div>
      <div class="eyebrow" data-animate>MARE-7 / FIELD CREW</div>
      <h2 data-animate>แบ่งหน้าที่ให้ชัด<br>ตรวจสอบข้อมูลย้อนหลังได้</h2>
      <div class="team">
        <figure class="person" data-animate><div class="avatar">NS</div><figcaption><strong>ดร. นิล สมุทร</strong><span>หัวหน้าคณะสำรวจ · ผังชนิดพันธุ์</span></figcaption></figure>
        <figure class="person" data-animate><div class="avatar">PK</div><figcaption><strong>ปิยะ ขจร</strong><span>นักวิทยาศาสตร์ทางทะเล · อุณหภูมิ</span></figcaption></figure>
        <figure class="person" data-animate><div class="avatar">AM</div><figcaption><strong>อร มณี</strong><span>นักถ่ายภาพใต้ทะเล · ภาพถ่ายแนวปะการัง</span></figcaption></figure>
        <figure class="person" data-animate><div class="avatar">TN</div><figcaption><strong>ธน นาวา</strong><span>ผู้ดูแลเครื่องมือ · CTD และเซนเซอร์</span></figcaption></figure>
      </div>
    </div>
    <aside class="deep-protocol" data-animate>
      <h3>FIELD PROTOCOL / 4 ขั้น</h3>
      <ol>
        <li>วัดอุณหภูมิก่อนถ่ายภาพทุกสถานี</li>
        <li>บันทึกภาพแนวนอนและแนวตั้งที่จุดเดิม</li>
        <li>เก็บตัวอย่างน้ำเพื่อตรวจแพลงก์ตอน</li>
        <li>สอบทานข้อมูลสองคนก่อนเผยแพร่</li>
      </ol>
    </aside>
  </div>
  ${foot("RESEARCH TEAM · ชื่อและบทบาทเป็นข้อมูลสมมติ", "08")}
</section>

<section class="slide">
  ${head("09", "JOIN THE NEXT TRANSECT", "TURN OBSERVATION INTO ACTION")}
  <div class="content">
    <div class="deep-close">
      <div>
        <div class="eyebrow" data-animate>NEXT EXPEDITION / Q2 2027</div>
        <h1 data-words>ทุกหนึ่งองศา<br><span class="grad">เปลี่ยนสิ่งที่เรามองเห็นใต้ทะเล</span></h1>
        <p class="lead" data-animate>MARE-7 เปิดรับทีมวิจัยและอาสาสมัครภาคสนามสำหรับการสำรวจรอบถัดไป เพื่อเปรียบเทียบแนวปะการังเดิมในฤดูกาลที่ต่างกัน</p>
        <div class="tagrow" data-animate><span class="tag">ร่วมสำรวจ 14 วัน</span><span class="tag">ฝึกใช้ CTD</span><span class="tag">ติดต่อผ่าน example.org</span></div>
      </div>
      <div class="deep-sonar" aria-hidden="true"></div>
    </div>
  </div>
  ${foot("MARE-7 EXPEDITION · ติดต่อทีมสำรวจ", "09")}
</section>
`,
};
