// High-Tech Control v2: rugged edge-computing hardware shown like an industrial keynote.
// The light engineering field, violet side panel, cut corners and Exo 2/Chakra Petch identity are inherited.
const S = '[data-style="hightech"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>AEGIS INDUSTRIAL</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · EDGE-X4 / REV.04</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span style="color:#fff!important;-webkit-text-fill-color:#fff!important;background:#111725!important;padding:3px 7px">${n} / 10</span></div>`;

export default {
  id: "hightech",
  extends: true,
  category: "product",
  register: "product",
  transition: "shutter",
  routing: {
    useWhen: "A hardware team introduces an industrial computer, controller, robotics platform, or engineering system to technical buyers",
    fonts: "Exo 2 EN · Chakra Petch TH",
    grammar: "brushed-metal field, violet control bands, cut-corner hardware panels, PCB traces, exploded views, technical callouts",
    avoid: "green-terminal cosplay, generic SaaS cards, monospace body copy, claims without test conditions",
  },
  credits: "Engineering-lab photograph by ThisisEngineering / Unsplash (Unsplash License).",
  css: String.raw`
html${S}{--hdr-ink:#111725;--hdr-muted:#4d586b;--hdr-accent:#5d2fe3;--slide-bg:#eef1f6;--media-r:0px;--th-ink:#f4f7fd;--ok:#008678;--warn:#b36f00;--bad:#c64051}
${S} .slide{--slide-bg:linear-gradient(108deg,rgba(250,251,253,.98) 0 63%,rgba(16,21,34,.985) 63.2% 100%),repeating-linear-gradient(90deg,rgba(17,23,37,.035) 0 1px,transparent 1px 6px),linear-gradient(145deg,#f8f9fb,#dfe4ed);background-color:#eef1f6;isolation:isolate}
${S} .slide:nth-child(2n){--slide-bg:linear-gradient(104deg,rgba(247,249,252,.98) 0 67%,rgba(21,17,44,.985) 67.2% 100%),repeating-linear-gradient(0deg,rgba(17,23,37,.025) 0 1px,transparent 1px 7px),linear-gradient(145deg,#fbfbfc,#e8ebf1)}
${S} .slide::before{height:7px;background:linear-gradient(90deg,#6d39ff 0 54%,#00b8a9 54% 83%,#ffb000 83%)}
${S} .slide::after{top:40%;right:2%;font-size:min(255px,28vh);color:rgba(109,57,255,.06);-webkit-text-stroke:1px rgba(109,57,255,.16)}
${S} .content::before{content:"";position:absolute;right:0;top:8%;bottom:8%;width:29%;z-index:-1;pointer-events:none;background:linear-gradient(135deg,rgba(109,57,255,.26),transparent 48%),repeating-linear-gradient(0deg,transparent 0 31px,rgba(255,255,255,.08) 31px 32px),repeating-linear-gradient(90deg,transparent 0 31px,rgba(0,184,169,.08) 31px 32px);clip-path:polygon(12% 0,100% 0,100% 100%,0 100%);border-left:1px solid rgba(109,57,255,.32)}
${S} .content::after{content:"EDGE-X4";position:absolute;right:1.5%;bottom:8px;z-index:-1;font:800 clamp(38px,6vw,82px)/1 var(--display);letter-spacing:.08em;color:rgba(255,255,255,.055);writing-mode:vertical-rl;pointer-events:none}
${S} .slide{padding-bottom:16px}
${S} .content{padding-top:12px!important;padding-bottom:0!important}
${S} .content>h1,${S} .content>h2{color:#111725;-webkit-text-fill-color:#111725}
${S} .content>.eyebrow{align-self:flex-start;width:fit-content;padding:4px 8px;background:rgba(255,255,255,.9);color:#4f23cc!important}
${S} .header{padding-bottom:11px;border-bottom:1px solid rgba(17,23,37,.14)}
${S} .mark{box-shadow:5px 5px 0 #6d39ff,inset 0 0 0 1px rgba(255,255,255,.16)}
${S} .brand-text strong{letter-spacing:.055em}
${S} .kicker{color:#f2f5fb}
${S} .kicker b{color:#6df2e4}
${S} .footer{border-top:1px solid rgba(17,23,37,.12);padding-top:9px}
${S} .footer span:first-child{color:#111725}
${S} .footer span:last-child{color:#fff;background:#111725;padding:3px 7px;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,0 100%)}
${S} h1,${S} h2{letter-spacing:-.028em}
${S} h2{font-size:clamp(30px,3.15vw,43px)}
${S} .lead{color:#3f495a}
${S} p{color:#566074}
${S} .eyebrow{color:#5d2fe3!important;letter-spacing:.14em}
${S} .eyebrow::before{background:linear-gradient(90deg,#6d39ff,#00b8a9)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{color:#5d2fe3;-webkit-text-fill-color:currentColor}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{position:relative;background:linear-gradient(145deg,rgba(255,255,255,.99),rgba(235,239,246,.98));border:1px solid #a7afbd;box-shadow:inset 0 1px 0 #fff,0 18px 34px rgba(30,36,54,.1);clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%)}
${S} .card::before,${S} .flow-step::before{content:"";position:absolute;left:0;top:0;width:42%;height:4px;background:linear-gradient(90deg,#6d39ff,#00b8a9)}
${S} .card::after{content:"";position:absolute;right:12px;top:12px;width:7px;height:7px;border:1px solid #6d39ff;background:#d9d1ff}
${S} .card:hover{border-color:#6d39ff;box-shadow:inset 0 1px 0 #fff,0 22px 40px rgba(30,36,54,.14),0 0 0 1px rgba(109,57,255,.1)}
${S} .card:nth-child(2n){background:linear-gradient(145deg,#181d2c,#0e1320);border-color:#5a35c9;color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 42px rgba(17,23,37,.22)}
${S} .card:nth-child(2n)::before{background:linear-gradient(90deg,#00b8a9,#ffb000)}
${S} .card:nth-child(2n) h3,${S} .card:nth-child(2n) strong{color:#f6f8fc}
${S} .card:nth-child(2n) p,${S} .card:nth-child(2n) .stat-label,${S} .card:nth-child(2n) li{color:#cbd3e3}
${S} .card h3{color:#111725}
${S} .tag,${S} .pill{background:#f9fafc;border-color:#8e98aa;color:#111725;box-shadow:2px 2px 0 rgba(109,57,255,.16)}
${S} .banner{background:linear-gradient(120deg,#6d39ff,#4b25c4);border:0;box-shadow:8px 8px 0 #111725;clip-path:polygon(0 0,96% 0,100% 23%,100% 100%,0 100%)}
${S} .banner .num{color:#fff}
${S} .mini-table{border:1px solid #929bab;box-shadow:0 18px 34px rgba(30,36,54,.1)}
${S} .mini-table th{background:#151a28;color:#f4f7fd;border-bottom-color:#6d39ff;letter-spacing:.07em}
${S} .mini-table td{background:rgba(255,255,255,.92);border-bottom-color:#d4d9e2}
${S} .mini-table tr:last-child td:first-child{border-bottom-left-radius:0}
${S} .mini-table td:first-child{color:#111725}
${S} .track{height:12px;background:#d9dee7;border-radius:0;clip-path:polygon(0 0,100% 0,calc(100% - 4px) 100%,0 100%)}
${S} .fill{background:linear-gradient(90deg,#6d39ff,#00b8a9);border-radius:0}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#00b8a9,#7ff5e7)}
${S} .bar label{color:#252e3e}
${S} .bar strong{color:#4a5568}
${S} .timeline::before{top:11px;height:3px;background:linear-gradient(90deg,#6d39ff,#00b8a9,#ffb000)}
${S} .timeline li::before{top:-33px;background:#f7f9fb;border-color:#6d39ff;box-shadow:0 0 0 5px rgba(109,57,255,.08)}
${S} .timeline time{color:#5d2fe3}
${S} .timeline strong{color:#111725}
${S} .timeline span{color:#596477}
${S} .rail{gap:16px;padding-bottom:8px}
${S} .rail>.card{min-height:245px;padding:21px 20px}
${S} .ht-hero{display:grid;grid-template-columns:minmax(0,1.03fr) minmax(390px,.97fr);gap:clamp(26px,4vw,54px);align-items:center}
${S} .ht-hero h1{font-size:clamp(43px,5.25vw,70px);line-height:1.17;max-width:720px}
${S} .ht-hero .lead{max-width:650px}
${S} .ht-pillrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px}
${S} .ht-pillrow span{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;background:#fff;border:1px solid #9ba5b5;font-size:13.6px;font-weight:700;color:#232b39;box-shadow:2px 2px 0 rgba(109,57,255,.15)}
${S} .ht-product-stage{position:relative;padding:16px;background:linear-gradient(145deg,#161b2a,#0d111d);border:1px solid #7051de;box-shadow:16px 16px 0 rgba(109,57,255,.16),0 34px 70px rgba(17,23,37,.26);clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,0 100%)}
${S} .ht-product-stage::before{content:"";position:absolute;inset:10px;pointer-events:none;z-index:3;border:1px solid rgba(109,242,228,.28);clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)}
${S} .ht-product-stage{overflow:clip}
${S} .ht-product-stage::after{content:"";position:absolute;left:8%;right:8%;top:10%;height:2px;z-index:4;pointer-events:none;background:linear-gradient(90deg,transparent,#6df2e4,transparent);box-shadow:0 0 22px rgba(109,242,228,.7);animation:htScan 5.2s ease-in-out infinite}
@keyframes htScan{0%,12%{transform:translateY(0);opacity:0}20%{opacity:.75}82%{opacity:.35}100%{transform:translateY(290px);opacity:0}}
${S} .ht-product-photo{--ar:4/3;margin:0;border-radius:0;background:#0e1320;border:1px solid rgba(255,255,255,.12);transform-style:preserve-3d}
${S} .ht-product-photo img{filter:contrast(1.08) saturate(.72);object-position:50% 55%}
${S} .ht-product-photo .credit{left:10px;right:auto;bottom:8px;background:rgba(5,9,18,.78);font-size:10.5px}
${S} .ht-stage-label{position:absolute;left:25px;top:25px;z-index:5;color:#efffff;font:800 13.5px/1.4 var(--sans);letter-spacing:.14em;background:rgba(4,10,18,.7);padding:6px 9px;border-left:2px solid #00b8a9}
${S} .ht-stage-data{position:absolute;right:23px;bottom:22px;z-index:5;display:grid;gap:5px;color:#effffd;font-size:13.5px;text-align:right;background:rgba(3,8,17,.84);padding:9px 11px;border:1px solid rgba(109,242,228,.24);text-shadow:0 1px 4px #000}
${S} .ht-stage-data b{font-family:var(--display);font-size:20px;color:#7ff5e7}
${S} .ht-exploded{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(260px,.55fr);gap:20px;align-items:stretch;height:min(49vh,360px)}
${S} .ht-exploded>*{min-width:0;min-height:0;height:100%;overflow:hidden}
${S} .ht-bench{position:relative;min-height:0;padding:14px;background:linear-gradient(140deg,#f2f4f8,#dfe4ed);border:1px solid #8e98aa;box-shadow:12px 12px 0 rgba(109,57,255,.12),0 28px 56px rgba(30,36,54,.14);clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,0 100%)}
${S} .ht-bench .hotspots{height:100%;min-height:0;background:linear-gradient(145deg,#edf0f5,#d9dfe9);border:1px solid #b8c0ce}
${S} .ht-bench .hotspots svg{width:100%;height:100%}
${S} .ht-bench .hotspot{background:#6d39ff;border-color:#fff;box-shadow:0 0 0 6px rgba(109,57,255,.12),0 8px 20px rgba(40,23,94,.3);font-family:var(--display)}
${S} .ht-bench .hotspot[aria-expanded=true]{background:#111725;border-color:#6df2e4}
${S} .ht-bench .hs-pop{background:#101522;border-color:#6d39ff;color:#fff;box-shadow:0 24px 45px rgba(23,16,56,.35)}
${S} .ht-bench .hs-pop h3{color:#f7f9ff}
${S} .ht-bench .hs-pop p{color:#c7d0e2}
${S} .ht-callouts{min-height:0;padding:20px;background:linear-gradient(145deg,#171c2b,#0d1220);border-left:3px solid #00b8a9;box-shadow:0 24px 50px rgba(17,23,37,.22)}
${S} .ht-callouts h3{font-size:15px;color:#7ff5e7;letter-spacing:.08em}
${S} .ht-callouts ol{list-style:none;counter-reset:part;margin:12px 0 0;padding:0;display:grid;gap:9px}
${S} .ht-callouts li{counter-increment:part;display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:start;color:#dbe3ef;font-size:15px;line-height:1.5}
${S} .ht-callouts li::before{content:counter(part,decimal-leading-zero);display:grid;place-items:center;width:25px;height:25px;border:1px solid #6d39ff;color:#c4b9ff;font:700 13.5px/1 var(--sans)}
${S} .ht-spec-wrap{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(220px,.45fr);gap:22px;align-items:stretch}
${S} .ht-spec table{font-size:13.5px}
${S} .ht-spec .mini-table th:nth-child(1){width:28%}
${S} .ht-spec .mini-table th:nth-child(2){width:36%}
${S} .ht-spec .mini-table th:nth-child(3){width:36%}
${S} .ht-stat-tower{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px;background:linear-gradient(160deg,#6d39ff,#3f21a2);color:#fff;box-shadow:10px 10px 0 #111725;clip-path:polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,0 100%)}
${S} .ht-stat-tower::before{content:"";position:absolute;inset:10px;border:1px solid rgba(255,255,255,.24);pointer-events:none}
${S} .ht-stat-tower .big-number{font-size:clamp(55px,7vw,94px);color:#fff}
${S} .ht-stat-tower .stat-label{color:#e7e2ff}
${S} .ht-stat-tower .ph-icon{width:46px;height:46px;color:#7ff5e7;margin-bottom:12px}
${S} .ht-benchmark{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(250px,.65fr);gap:22px;align-items:stretch}
${S} .ht-benchmark .card{min-width:0;padding:24px 30px}
${S} .ht-measurements{margin:14px 0 0}
${S} .ht-measurements>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #a5bac7}
${S} .ht-measurements dt{font-size:16px;line-height:1.5}
${S} .ht-measurements dd{margin:0;font:700 19px/1.4 var(--mono);font-variant-numeric:tabular-nums}
${S} .ht-proof{position:relative;padding:23px;background:linear-gradient(150deg,#151a28,#0b101b);border:1px solid #6d39ff;box-shadow:10px 10px 0 rgba(109,57,255,.22);clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)}
${S} .ht-proof .big-number{font-size:56px;line-height:1.1;color:#7ff5e7}
${S} .ht-proof h3{color:#f5f8ff;margin-top:7px;margin-bottom:6px}
${S} .ht-proof p{color:#d2dae8}
${S} .ht-proof .status{color:#8affee}
${S} .ht-thermal-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(410px,1.15fr);gap:26px;align-items:center}
${S} .ht-thermal{padding:20px;background:linear-gradient(145deg,#171c2b,#0d1220);border:1px solid #6d39ff;box-shadow:12px 12px 0 rgba(109,57,255,.18),0 28px 58px rgba(17,23,37,.22);clip-path:polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,0 100%)}
${S} .ht-thermal .ba{border:1px solid rgba(255,255,255,.2);border-radius:0;background:#101522}
${S} .ht-thermal .ba .ba-label{font-size:13.6px;font-weight:800;background:rgba(3,8,17,.82)}
${S} .ht-thermal .ba::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px);background-size:34px 34px}
${S} .ba-pane{display:grid;place-items:center;overflow:hidden;color:#fff;position:relative}
${S} .ba-pane::after{position:relative;z-index:2;text-align:center;text-shadow:0 2px 12px rgba(0,0,0,.62);font:800 clamp(40px,5.4vw,70px)/1 var(--display);color:#fff}
${S} .ba-pane.hot::after{content:"91°C";text-shadow:0 2px 12px rgba(0,0,0,.85),0 0 0 6px rgba(60,5,12,.18)}
${S} .ba-pane.cool::after{content:"58°C";text-shadow:0 2px 12px rgba(0,0,0,.75),0 0 0 6px rgba(2,15,34,.2)}
${S} .ba-pane.hot{background:radial-gradient(circle at 56% 45%,#ffdf73 0 8%,#ff7b25 18%,#d82336 42%,#460f25 78%)}
${S} .ba-pane.cool{background:radial-gradient(circle at 56% 45%,#6df2e4 0 10%,#00b8a9 22%,#3f2bb0 48%,#121326 82%)}
${S} .ht-use-hero{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:14px}
${S} .ht-use-hero p{max-width:620px}
${S} .ht-use-stat{flex:none;padding:10px 14px;border:1px solid #6d39ff;background:#fff;box-shadow:4px 4px 0 rgba(109,57,255,.14);font:800 13.6px/1.4 var(--sans);color:#111725}
${S} .ht-use-art{height:82px;margin:8px 0 12px;position:relative;background:linear-gradient(145deg,#111725,#222947);border:1px solid #6d39ff;overflow:hidden}
${S} .ht-use-art::before{content:"";position:absolute;left:17px;right:17px;top:50%;height:2px;background:linear-gradient(90deg,#6d39ff,#00b8a9,#ffb000);box-shadow:0 0 10px rgba(109,242,228,.4)}
${S} .ht-use-art i{position:absolute;top:calc(50% - 9px);width:18px;height:18px;border:2px solid #6df2e4;background:#0e1320;transform:rotate(45deg)}
${S} .ht-use-art i:nth-child(1){left:12%}.ht-use-art i:nth-child(2){left:46%;border-color:#6d39ff}.ht-use-art i:nth-child(3){right:12%;border-color:#ffb000}
${S} .rail h3{font-size:18px;margin-top:3px}
${S} .rail p{font-size:15px;line-height:1.52}
${S} .rail .tag{margin-top:auto;align-self:flex-start}
${S} .ht-standards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
${S} .ht-standards .card{min-height:180px;padding:20px}
${S} .ht-standard-code{font:800 13.5px/1.5 var(--sans);letter-spacing:.12em;color:#6d39ff;margin-bottom:9px}
${S} .ht-standards .card:nth-child(2n) .ht-standard-code{color:#7ff5e7}
${S} .ht-standards .ph-icon{width:28px;height:28px;color:#00a494;margin-bottom:8px}
${S} .ht-footnote{margin-top:14px;padding:11px 14px;border-left:3px solid #ffb000;background:rgba(255,255,255,.9);color:#2f3948;font-size:15px;line-height:1.55}
${S} .ht-flow .flow-step{min-height:158px;text-align:left;padding:18px 18px 16px}
${S} .ht-flow .flow-step .pill{align-self:flex-start}
${S} .ht-flow .flow-step strong{color:#111725}
${S} .ht-flow .flow-step span{color:#566074}
${S} .ht-pricing .pricing{gap:15px}
${S} .ht-pricing .tier{min-height:300px;padding:22px 20px;background:linear-gradient(145deg,#fff,#e9edf4);box-shadow:0 20px 36px rgba(30,36,54,.13)}
${S} .ht-pricing .tier:nth-child(2n){background:linear-gradient(145deg,#171c2b,#0d1220);border-color:#6d39ff}
${S} .ht-pricing .tier:nth-child(2n) h3,${S} .ht-pricing .tier:nth-child(2n) .price{color:#fff}
${S} .ht-pricing .tier:nth-child(2n) p,${S} .ht-pricing .tier:nth-child(2n) li,${S} .ht-pricing .tier:nth-child(2n) small{color:#d7deeb}
${S} .ht-pricing .tier:nth-child(2n) .price small{color:#d7deeb}
${S} .ht-pricing .tier.featured{transform:translateY(-6px);box-shadow:10px 10px 0 rgba(109,57,255,.18),0 28px 50px rgba(30,36,54,.18)}
${S} .tier .price{font-size:clamp(31px,3.1vw,45px)}
${S} .tier .price small{font-size:14px;color:#4a5568}
${S} .ht-close{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(340px,.75fr);gap:34px;align-items:center}
${S} .ht-close h1{font-size:clamp(46px,6.2vw,88px);line-height:1.15;max-width:820px}
${S} .ht-device{position:relative;width:min(410px,31vw);aspect-ratio:1.18;margin:auto;background:linear-gradient(145deg,#22283a,#0b0f18);border:2px solid #6d39ff;box-shadow:18px 18px 0 rgba(109,57,255,.16),0 34px 60px rgba(17,23,37,.25);clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,0 100%)}
${S} .ht-device::before{content:"EDGE-X4";position:absolute;left:24px;top:22px;color:#7ff5e7;font:800 12px/1.4 var(--sans);letter-spacing:.15em}
${S} .ht-device::after{content:"";position:absolute;inset:58px 26px 26px;background:repeating-linear-gradient(0deg,#121827 0 14px,#192134 14px 18px),linear-gradient(90deg,#00b8a9 0 3px,transparent 3px);border:1px solid rgba(255,255,255,.09);box-shadow:inset 0 0 40px rgba(0,184,169,.1)}
${S} .ht-leds{position:absolute;right:28px;bottom:35px;z-index:2;display:flex;gap:7px}
${S} .ht-leds i{width:7px;height:7px;background:#6df2e4;box-shadow:0 0 10px #6df2e4}
${S} .ht-leds i:nth-child(2){background:#ffb000;box-shadow:0 0 10px #ffb000}
${S} .slide.active [data-animate]{animation-name:htLock}
${S} .slide.active [data-words] .w{animation-name:htWord}
@keyframes htLock{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}
@keyframes htWord{from{opacity:0;transform:translateY(.42em);clip-path:inset(-.45em -.45em 100% -.45em)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
${S} .slide.active .ht-product-stage{animation:htStageIn .9s cubic-bezier(.16,1,.3,1) both}
@keyframes htStageIn{from{opacity:0;transform:translateX(26px) scale(.97);clip-path:inset(0 0 0 100%)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
${S} .slide.active .ht-bench{animation:htBenchIn .8s cubic-bezier(.16,1,.3,1) .08s both}
@keyframes htBenchIn{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(-.45em)}}
@media(max-width:1100px){
  ${S} .ht-hero,${S} .ht-exploded,${S} .ht-spec-wrap,${S} .ht-benchmark,${S} .ht-thermal-grid,${S} .ht-close{grid-template-columns:1fr}
  ${S} .ht-device{width:340px}
}
@media(max-width:720px){
  ${S} .bg::before{display:none!important}
  ${S} .slide{background:radial-gradient(76% 34% at 100% 0,rgba(109,57,255,.13),transparent 62%),linear-gradient(145deg,#fafbfd,#e3e7ee)!important}
  ${S} .content::before,${S} .content::after{display:none}
  ${S} .card,${S} .ht-product-stage,${S} .ht-thermal,${S} .ht-proof,${S} .ht-device,${S} .ht-bench{clip-path:none!important}
  html${S} .footer span:last-child{background:#111725!important;color:#fff!important;padding:3px 7px}
  ${S} .ht-hero{gap:20px}
  ${S} .ht-hero .lead{margin-top:8px}
  ${S} .ht-pillrow{margin-top:10px}
${S} .ht-pillrow{gap:6px}${S} .ht-pillrow span{padding:6px 8px;font-size:13px;gap:4px}
  ${S} .ht-hero .ht-product-stage{padding:12px}
  ${S} .ht-product-stage{box-shadow:7px 7px 0 rgba(109,57,255,.14)}
  ${S} .ht-product-photo .credit{left:8px;bottom:8px;max-width:62%;font-size:10px}
  ${S} .ht-stage-data{bottom:70px;font-size:13.5px}
  ${S} .ht-exploded{height:auto!important}
  ${S} .ht-exploded>*{height:auto!important;min-height:0;overflow:visible!important}
  ${S} .ht-bench .hotspots{height:270px!important;min-height:0}
  ${S} .ht-callouts{overflow:visible!important}
  ${S} .ht-standards{grid-template-columns:1fr}
  ${S} .ht-pricing .tier.featured{transform:none}
  ${S} .ht-device{width:min(330px,82vw)}
  ${S} .ht-flow .flow-step{min-height:0}
  ${S} .rail{grid-auto-columns:84%}
  ${S} .ht-use-hero{display:block}
  ${S} .ht-use-stat{display:inline-block;margin-top:10px}
  ${S} .ht-measurements dt{font-size:15px}
  ${S} .ht-use-hero :is(p,.lead),${S} .ht-close .lead,${S} .content>.lead{color:#2f3948!important}
}
@media print{${S} .ht-product-stage::after{animation:none!important;opacity:.25!important}${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "EDGE COMPUTING PLATFORM", "INDUSTRIAL PRODUCT LAUNCH")}
  <div class="content ht-hero">
    <div>
      <div class="eyebrow" data-animate>EDGE-X4 / CONTROL AT THE SOURCE</div>
      <h1 data-words>ตัวควบคุมอุตสาหกรรม<br><span class="grad">ที่ตัดสินใจที่หน้างาน</span></h1>
      <p class="lead" data-animate>EDGE-X4 ประมวลผลภาพ เซนเซอร์ และสัญญาณเครื่องจักรในตู้เดียว ลดการส่งข้อมูลกลับศูนย์กลาง และทำงานต่อได้เมื่อเครือข่ายขาด</p>
      <div class="ht-pillrow" data-animate><span>ARM 8-core</span><span>-40 ถึง 70°C</span><span>2× 2.5GbE</span><span>IP66</span></div>
    </div>
    <div class="ht-product-stage" data-animate>
      <span class="ht-stage-label">EDGE-X4 / ENGINEERING BENCH</span>
      <figure class="media ht-product-photo" data-tilt="8">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&q=72&auto=format&fit=crop" alt="วิศวกรตรวจสอบระบบควบคุมในโรงงานอุตสาหกรรม" width="1600" height="1067" loading="eager" fetchpriority="high" decoding="async">
        <figcaption class="credit">ภาพ: ThisisEngineering / Unsplash (Unsplash License)</figcaption>
      </figure>
      <div class="ht-stage-data"><span>DUTY CYCLE</span><b>24/7</b><span>LATENCY / 8 CAM</span><b>14 ms</b></div>
    </div>
  </div>
  ${foot("AEGIS INDUSTRIAL · EDGE-X4 PRODUCT BRIEF", "01")}
</section>

<section class="slide">
  ${head("02", "EXPLODED VIEW", "ONE ENCLOSURE / FOUR CRITICAL LAYERS")}
  <div class="content">
    <div class="eyebrow" data-animate>THERMAL / ISOLATION / COMPUTE / I-O</div>
    <h2 data-animate>แยกชิ้นส่วนเพื่อดู<br>เส้นทางของความร้อนและสัญญาณ</h2>
    <div class="ht-exploded">
      <div class="ht-bench" data-animate>
        <div class="hotspots" aria-label="ภาพแยกชิ้นส่วน EDGE-X4">
          <svg viewBox="0 0 820 470" role="img" aria-label="แบบแยกชิ้นส่วนของตัวควบคุม EDGE-X4">
            <defs><linearGradient id="htBoard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f7"/><stop offset="1" stop-color="#c9d2df"/></linearGradient><linearGradient id="htViolet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d39ff"/><stop offset="1" stop-color="#3e2095"/></linearGradient></defs>
            <g opacity=".25" stroke="#6d39ff" stroke-width="1"><path d="M36 60h748M36 150h748M36 240h748M36 330h748M36 420h748"/><path d="M90 28v414M220 28v414M350 28v414M480 28v414M610 28v414M740 28v414"/></g>
            <g transform="translate(70 48) skewX(-7)">
              <rect x="35" y="0" width="510" height="78" fill="url(#htBoard)" stroke="#8f9aad"/>
              <g fill="#b9c3d2" stroke="#929eb2"><rect x="70" y="13" width="85" height="48"/><rect x="172" y="13" width="85" height="48"/><rect x="274" y="13" width="85" height="48"/><rect x="376" y="13" width="85" height="48"/></g>
              <text x="52" y="-9" fill="#5c6577" font-family="Exo 2" font-size="14">01 / I-O CARRIER</text>
            </g>
            <g transform="translate(70 148) skewX(-7)">
              <rect x="35" y="0" width="510" height="78" fill="url(#htViolet)" stroke="#32187f"/>
              <path d="M80 20h90v38H80zM190 20h90v38h-90z" fill="none" stroke="#b9aaff" stroke-width="2"/>
              <text x="52" y="-9" fill="#5d2fe3" font-family="Exo 2" font-size="14">02 / ISOLATION BARRIER</text>
            </g>
            <g transform="translate(70 248) skewX(-7)">
              <rect x="35" y="0" width="510" height="78" fill="url(#htBoard)" stroke="#8f9aad"/>
              <rect x="165" y="12" width="130" height="52" fill="#171d2b" stroke="#6d39ff" stroke-width="2"/>
              <g fill="#00b8a9"><circle cx="191" cy="31" r="4"/><circle cx="213" cy="31" r="4"/><circle cx="235" cy="31" r="4"/><circle cx="257" cy="31" r="4"/></g>
              <text x="52" y="-9" fill="#5c6577" font-family="Exo 2" font-size="14">03 / COMPUTE MODULE</text>
            </g>
            <g transform="translate(70 348) skewX(-7)">
              <rect x="35" y="0" width="510" height="74" fill="#d7dee8" stroke="#8793a6"/>
              <g stroke="#6e7b90" stroke-width="4" fill="none"><path d="M88 12v50M118 12v50M148 12v50M178 12v50M208 12v50M238 12v50M268 12v50M298 12v50M328 12v50M358 12v50M388 12v50M418 12v50M448 12v50M478 12v50"/></g>
              <text x="52" y="-9" fill="#5c6577" font-family="Exo 2" font-size="14">04 / THERMAL SPINE</text>
            </g>
            <g stroke="#6d39ff" stroke-width="2" fill="none" stroke-dasharray="5 6"><path d="M680 88v270"/><path d="M650 123h58M650 223h58M650 323h58"/></g>
            <g fill="#00a494" font-family="Chakra Petch" font-size="12"><text x="660" y="119">25°C</text><text x="660" y="219">48°C</text><text x="660" y="319">61°C</text></g>
          </svg>
          <button class="hotspot" style="--x:28%;--y:18%" aria-controls="ht-hs1" aria-expanded="false">1</button>
          <button class="hotspot" style="--x:37%;--y:42%" aria-controls="ht-hs2" aria-expanded="false">2</button>
          <button class="hotspot" style="--x:51%;--y:62%" aria-controls="ht-hs3" aria-expanded="false">3</button>
          <button class="hotspot" style="--x:40%;--y:82%" aria-controls="ht-hs4" aria-expanded="false">4</button>
          <div class="hs-pop" id="ht-hs1" style="--x:28%;--y:18%" hidden><h3>I/O Carrier</h3><p>พอร์ต RS-485, CAN FD และ Ethernet แยกกราวด์ตามกลุ่มสัญญาณ</p></div>
          <div class="hs-pop" id="ht-hs2" style="--x:37%;--y:42%" hidden><h3>Isolation Barrier</h3><p>แยกวงจรภาคสนามออกจาก Compute ช่วยป้องกันไฟกระชากและสัญญาณรบกวน</p></div>
          <div class="hs-pop" id="ht-hs3" style="--x:51%;--y:62%" hidden><h3>Compute Module</h3><p>ประมวลผลภาพสูงสุด 8 กล้อง พร้อม watchdog และระบบกู้คืนอัตโนมัติ</p></div>
          <div class="hs-pop left" id="ht-hs4" style="--x:40%;--y:82%" hidden><h3>Thermal Spine</h3><p>ตัวนำความร้อนเชื่อม CPU และ PMIC ไปยังตัวเครื่องอะลูมิเนียมโดยไม่ใช้พัดลม</p></div>
        </div>
      </div>
      <aside class="ht-callouts" data-animate>
        <h3>FOUR LAYERS / WHY IT MATTERS</h3>
        <ol>
          <li>ลด noise ในสายสัญญาณที่ยาวกว่า 30 เมตร</li>
          <li>ทำงานต่อเนื่องในตู้ควบคุมที่ไม่มีแอร์</li>
          <li>เปลี่ยน Compute Module ได้โดยไม่ต้องรื้อสายไฟ</li>
          <li>ตรวจอุณหภูมิภายในและแจ้งเตือนก่อนเกิด thermal throttle</li>
        </ol>
      </aside>
    </div>
  </div>
  ${foot("EXPLODED VIEW · เลือกหมายเลขเพื่อดูรายละเอียด", "02")}
</section>

<section class="slide ht-spec">
  ${head("03", "TECHNICAL SPECIFICATION", "RUGGED BY CONSTRUCTION")}
  <div class="content">
    <div class="eyebrow" data-animate>EDGE-X4 / DATASHEET SNAPSHOT</div>
    <h2 data-animate>สเปกที่ต้องรู้<br>ก่อนติดตั้งในไลน์ผลิต</h2>
    <div class="ht-spec-wrap">
      <table class="mini-table" data-animate aria-label="ตารางสเปก EDGE-X4">
        <thead><tr><th>รายการ</th><th>สเปก EDGE-X4</th><th>เหตุผลในหน้างาน</th></tr></thead>
        <tbody>
          <tr><td><strong>ประมวลผล</strong></td><td>ARM 8-core 2.4 GHz</td><td>รันกล้อง 8 ตัวพร้อมโมเดลตรวจชิ้นงาน</td></tr>
          <tr><td><strong>หน่วยความจำ</strong></td><td>16 GB LPDDR5 พร้อม ECC</td><td>ลดความผิดพลาดของข้อมูลในงานต่อเนื่อง</td></tr>
          <tr><td><strong>พื้นที่เก็บข้อมูล</strong></td><td>128 GB NVMe อุตสาหกรรม</td><td>สำรองข้อมูลย้อนหลัง 30 วัน</td></tr>
          <tr><td><strong>พอร์ตเชื่อมต่อ</strong></td><td>2× 2.5GbE, 4× RS-485, 2× CAN FD</td><td>เชื่อม PLC กล้อง และ Gateway ในตู้เดียว</td></tr>
          <tr><td><strong>อุณหภูมิใช้งาน</strong></td><td>-40 ถึง 70°C</td><td>ติดตั้งในห้องผลิตที่ควบคุมอุณหภูมิจำกัด</td></tr>
          <tr><td><strong>กำลังไฟ</strong></td><td>12–36V DC / 65W</td><td>รองรับไฟตู้ควบคุมมาตรฐานหลายระดับ</td></tr>
        </tbody>
      </table>
      <aside class="ht-stat-tower" data-animate>
        <span class="ph-icon" data-phosphor-icon="cpu" data-phosphor-weight="fill" aria-hidden="true"></span>
        <div class="big-number" data-count="70" data-dec="0">70</div>
        <div class="stat-label">องศาเซลเซียส<br>อุณหภูมิใช้งานสูงสุด</div>
      </aside>
    </div>
  </div>
  ${foot("DATASHEET · ตัวเลขตัวอย่างสำหรับผลิตภัณฑ์สาธิต", "03")}
</section>

<section class="slide ht-bench-slide">
  ${head("04", "BENCHMARK", "MEASURED AT THE EDGE")}
  <div class="content">
    <div class="eyebrow" data-animate>TEST BENCH / 55°C AMBIENT</div>
    <h2 data-animate>ทำงานเร็วพอ<br>ในสภาพที่ศูนย์ข้อมูลไม่พร้อม</h2>
    <div class="ht-benchmark">
      <div class="card" data-animate>
        <h3>ผลทดสอบ EDGE-X4</h3>
        <dl class="ht-measurements">
          <div><dt>ประมวลผลภาพจากกล้อง 8 ตัว</dt><dd>14 ms</dd></div>
          <div><dt>กู้คืนระบบหลังไฟกระชาก</dt><dd>3.2 s</dd></div>
          <div><dt>ปริมาณข้อมูลที่ส่งลดลง</dt><dd>92%</dd></div>
          <div><dt>ความพร้อมใช้งานใน 720 ชั่วโมง</dt><dd>99.7%</dd></div>
        </dl>
      </div>
      <aside class="ht-proof" data-animate>
        <div class="big-number">14 ms</div>
        <h3>จากภาพถึงคำสั่ง</h3>
        <p>วัดบนสายการทดสอบตัวอย่าง ที่อุณหภูมิแวดล้อม 55°C และกล้อง 1080p จำนวน 8 ตัว</p>
        <span class="status">ภายในเกณฑ์ 20 ms</span>
      </aside>
    </div>
  </div>
  ${foot("BENCHMARK · เงื่อนไขทดสอบระบุบนสไลด์", "04")}
</section>

<section class="slide">
  ${head("05", "THERMAL BEFORE / AFTER", "PASSIVE COOLING REDESIGN")}
  <div class="content ht-thermal-grid">
    <div>
      <div class="eyebrow" data-animate>THERMAL COMPARISON</div>
      <h2 data-animate>จาก 91°C<br>เหลือ 58°C ที่ภาระสูงสุด</h2>
      <p class="lead" data-animate>โครงใหม่ส่งความร้อนจาก Compute Module ไปยังผนังอะลูมิเนียมทั้งสี่ด้าน ระบบยังปิดผนึกโดยไม่ต้องเพิ่มพัดลมหรือช่องเปิดฝุ่น</p>
      <div class="tagrow" data-animate><span class="tag">ภาระ CPU 100%</span><span class="tag">แวดล้อม 55°C</span><span class="tag">ทดสอบ 60 นาที</span></div>
    </div>
    <div class="ht-thermal" data-animate>
      <div class="ba" data-label="เปรียบเทียบอุณหภูมิ EDGE-X4 ก่อนและหลังปรับระบบระบายความร้อน" aria-label="เปรียบเทียบอุณหภูมิก่อนและหลัง">
        <div class="ba-pane hot" aria-label="ก่อนปรับ 91 องศาเซลเซียส"></div>
        <div class="ba-pane cool" aria-label="หลังปรับ 58 องศาเซลเซียส"></div>
        <span class="ba-label l">ก่อนปรับ · 91°C</span><span class="ba-label r">หลังปรับ · 58°C</span>
      </div>
    </div>
  </div>
  ${foot("THERMAL TEST · ลากแถบเพื่อเทียบก่อน/หลัง", "05")}
</section>

<section class="slide ht-use">
  ${head("06", "USE-CASE RAIL", "WHERE THE CONTROLLER EARNS ITS PLACE")}
  <div class="content">
    <div class="ht-use-hero">
      <div>
        <div class="eyebrow" data-animate>FIELD DEPLOYMENTS</div>
        <h2 data-animate>หนึ่งตัวควบคุม<br>สำหรับสามสภาพหน้างาน</h2>
        <p data-animate>เลือกบริบทการติดตั้งเพื่อดูว่าจุดแข็งใดสำคัญที่สุด</p>
      </div>
      <div class="ht-use-stat" data-animate>3 ระบบงาน / 1 แพลตฟอร์ม</div>
    </div>
    <div class="rail" aria-label="ตัวอย่างการใช้งาน EDGE-X4">
      <article class="card" data-animate>
        <div class="ht-use-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="tag">SMART FACTORY</div>
        <h3>ตรวจชิ้นงานบนสายผลิต</h3>
        <p>กล้อง 8 ตัวส่งภาพเข้าโมเดลตรวจรอยขีดข่วน และสั่งแยกชิ้นงานภายใน 20 ms</p>
        <span class="tag">14 ms inference</span>
      </article>
      <article class="card" data-animate>
        <div class="ht-use-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="tag">COLD CHAIN</div>
        <h3>ควบคุมห้องเย็นและการแจ้งเตือน</h3>
        <p>อ่านเซนเซอร์อุณหภูมิและประตู เก็บ log ในเครื่อง และส่งเฉพาะเหตุผิดปกติ</p>
        <span class="tag">-40°C ready</span>
      </article>
      <article class="card" data-animate>
        <div class="ht-use-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="tag">REMOTE ENERGY</div>
        <h3>เฝ้าระวังโรงไฟฟ้าพลังงานแสงอาทิตย์</h3>
        <p>รวมข้อมูล inverter 24 ชุด และทำงานต่อได้เมื่อลิงก์ดาวเทียมขาด</p>
        <span class="tag">offline-first</span>
      </article>
      <article class="card" data-animate>
        <div class="ht-use-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="tag">WATER UTILITY</div>
        <h3>ตรวจแรงดันในสถานีสูบน้ำ</h3>
        <p>วิเคราะห์สัญญาณสั่นสะเทือนก่อนปั๊มเสีย และแจ้งทีมซ่อมล่วงหน้า</p>
        <span class="tag">predictive alert</span>
      </article>
    </div>
  </div>
  ${foot("USE CASES · เลื่อนแนวนอนเพื่อดูระบบงานเพิ่มเติม", "06")}
</section>

<section class="slide">
  ${head("07", "STANDARDS & TEST CRITERIA", "DESIGNED FOR THE CERTIFICATION LAB")}
  <div class="content">
    <div class="eyebrow" data-animate>GENERIC COMPLIANCE TARGETS</div>
    <h2 data-animate>ออกแบบจากเกณฑ์ทดสอบ<br>ไม่ใช่โฆษณาใบรับรอง</h2>
    <div class="ht-standards">
      <article class="card" data-animate>
        <span class="ph-icon" data-phosphor-icon="scan" data-phosphor-weight="regular" aria-hidden="true"></span>
        <div class="ht-standard-code">EMC / IEC 61000-4</div>
        <h3>ทนสัญญาณรบกวนในตู้ไฟ</h3>
        <p>วางเส้นทางกราวด์และตัวกรองสำหรับการทดสอบ ESD, surge และ conducted immunity</p>
      </article>
      <article class="card" data-animate>
        <span class="ph-icon" data-phosphor-icon="cpu" data-phosphor-weight="fill" aria-hidden="true"></span>
        <div class="ht-standard-code">INGRESS / IP66</div>
        <h3>กันฝุ่นและน้ำฉีด</h3>
        <p>ปิดช่องพัดลม ใช้ปะเก็นอะลูมิเนียม และทดสอบฝาครอบก่อนส่งตัวอย่าง</p>
      </article>
      <article class="card" data-animate>
        <span class="ph-icon" data-phosphor-icon="circuitry" data-phosphor-weight="bold" aria-hidden="true"></span>
        <div class="ht-standard-code">THERMAL / -40–70°C</div>
        <h3>ทำงานในห้องควบคุมไม่มีแอร์</h3>
        <p>ทดสอบ soak 60 นาทีในห้องอุณหภูมิ พร้อมเฝ้า CPU และ NVMe ไม่ให้ throttle</p>
      </article>
    </div>
    <p class="ht-footnote" data-animate>เกณฑ์นี้ใช้กับรุ่นสาธิต การรับรองจริงต้องทดสอบในห้องปฏิบัติการที่ได้รับการรับรองและระบุเลขใบรับรองในเอกสารส่งมอบ</p>
  </div>
  ${foot("STANDARDS · เกณฑ์ออกแบบ ไม่ใช่การรับรองแล้ว", "07")}
</section>

<section class="slide ht-flow">
  ${head("08", "DEPLOYMENT FLOW", "FIVE STEPS FROM CARTON TO PRODUCTION")}
  <div class="content">
    <div class="eyebrow" data-animate>COMMISSIONING SEQUENCE</div>
    <h2 data-animate>ติดตั้งห้าขั้น<br>โดยไม่หยุดไลน์นาน</h2>
    <div class="flow">
      <div class="flow-step" data-animate><span class="pill">01</span><strong>สำรวจตู้ควบคุม</strong><span>วัดไฟ โหลด และพื้นที่ติดตั้งก่อนส่งมอบ</span></div>
      <div class="flow-step" data-animate><span class="pill">02</span><strong>ยึดและต่อสาย</strong><span>ใช้ราง DIN และชุดต่อพอร์ตที่ระบุหมายเลขไว้</span></div>
      <div class="flow-step" data-animate><span class="pill">03</span><strong>ทดสอบ I/O</strong><span>ตรวจทุกช่องสัญญาณกับ PLC และกล้องจริง</span></div>
      <div class="flow-step" data-animate><span class="pill">04</span><strong>โหลดโมเดล</strong><span>ตั้งค่าเวลาและจำนวนภาพเปรียบเทียบที่ยอมรับได้</span></div>
      <div class="flow-step" data-animate><span class="pill">05</span><strong>ส่งมอบและเฝ้าระวัง</strong><span>ติดตามสัปดาห์แรกและปรับ threshold ร่วมกับทีมผลิต</span></div>
    </div>
  </div>
  ${foot("DEPLOYMENT · ลำดับติดตั้งในไลน์ผลิตตัวอย่าง", "08")}
</section>

<section class="slide ht-pricing">
  ${head("09", "EVALUATION BUNDLES", "START SMALL / SCALE BY SITE")}
  <div class="content">
    <div class="eyebrow" data-animate>PILOT TO FLEET</div>
    <h2 data-animate>เลือกชุดทดลอง<br>ตามจำนวนจุดติดตั้ง</h2>
    <div class="pricing">
      <article class="tier" data-animate>
        <h3>Bench Kit</h3>
        <div class="price">฿39,900 <small>/ ชุด</small></div>
        <p>สำหรับทดสอบในห้องแล็บก่อนขึ้นไลน์จริง</p>
        <ul><li>EDGE-X4 1 เครื่อง</li><li>ชุดจ่ายไฟและราง DIN</li><li>ทดสอบ I/O 8 ช่อง</li><li>อบรมออนไลน์ 4 ชั่วโมง</li></ul>
      </article>
      <article class="tier featured" data-animate>
        <h3>Site Pilot</h3>
        <div class="price">฿159,000 <small>/ ไซต์</small></div>
        <p>สำหรับนำร่องหนึ่งไลน์ผลิตหรือหนึ่งสถานีควบคุม</p>
        <ul><li>EDGE-X4 4 เครื่อง</li><li>ติดตั้งและทดสอบหน้างาน</li><li>ตั้งค่ากล้อง 8 ตัว</li><li>รายงานผล 90 วัน</li></ul>
      </article>
      <article class="tier" data-animate>
        <h3>Fleet Program</h3>
        <div class="price">ตามขอบเขต <small>/ สัญญา</small></div>
        <p>สำหรับหลายไซต์ที่ต้องมีมาตรฐานเดียวกัน</p>
        <ul><li>จัดส่งตามรอบการผลิต</li><li>ศูนย์ควบคุมเวอร์ชันกลาง</li><li>SLA  Replacement 24 ชั่วโมง</li><li>ทบทวนผลรายไตรมาส</li></ul>
      </article>
    </div>
  </div>
  ${foot("EVALUATION BUNDLES · ราคาตัวอย่างสำหรับงานนำเสนอ", "09")}
</section>

<section class="slide">
  ${head("10", "READY FOR LINE TRIAL", "TEST WITH REAL WORKLOADS")}
  <div class="content ht-close">
    <div>
      <div class="eyebrow" data-animate>30-DAY SITE EVALUATION</div>
      <h1 data-words>เริ่มทดสอบ EDGE-X4<br><span class="grad">กับงานจริงของคุณ</span></h1>
      <p class="lead" data-animate>ส่งแบบตู้ควบคุม ชนิดเซนเซอร์ และเป้าหมายการวัด ทีมวิศวกรรมจะประเมินขนาดระบบให้ภายในห้าวันทำการ</p>
      <div class="tagrow" data-animate><span class="tag">ทดสอบ 30 วัน</span><span class="tag">ตรวจ I/O หน้างาน</span><span class="tag">ส่งมอบพร้อม checklist</span></div>
    </div>
    <div class="ht-device" data-animate aria-hidden="true"><span class="ht-leds"><i></i><i></i></span></div>
  </div>
  ${foot("AEGIS INDUSTRIAL · ขอประเมินการติดตั้ง", "10")}
</section>
`,
};
