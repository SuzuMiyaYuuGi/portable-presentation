// Heritage Ledger upgrade: an 80-year archive exhibition for a fictional camera house.
// Aged paper, oxblood and forest-green inks, catalogue labels, brass rules, and archival motion.
const S = '[data-style="heritage"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>บูรพาภาพถ่าย</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · คลังหมายเลข 080</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;
const seal = (value) => `<span class="h-seal"><b>${value}</b><small>ARCHIVE</small></span>`;

export default {
  id: "heritage",
  extends: true,
  category: "culture",
  register: "storytelling",
  transition: "page",
  routing: {
    useWhen: "A legacy brand history or archive exhibition must make age feel evidenced through continuity, provenance and material memory",
    fonts: "Old Standard TT EN · Pridi TH",
    grammar: "aged-paper ledger, catalogue numbers, oxblood and forest inks, brass rules, archival photography, page-turn pace",
    avoid: "distressed texture as a filter, nostalgia without evidence, fake official seals, unlabelled heirlooms",
  },
  credits: "ภาพ: Rijksmuseum / Wikimedia Commons (CC0 1.0); Mr.Sayompoo Setabhrahmana / Wikimedia Commons (CC BY-SA 4.0); Roger Jones / Wikimedia Commons (CC BY-SA 2.0); PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0); RAMANATHANSOLAI / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{
  --a1:#7d3948;--a2:#35493f;--a3:#9a743e;--bg0:#d8c7a5;--bg1:#eadfc8;--ink:#302b25;--muted:#4d4438;--line:rgba(48,43,37,.34);--glass:#eadfc8;--soft:#cbb994;--slide-bg:#e8dcc4;--media-r:0px;--person-r:2px;--on-a1:#fff;--th-ink:#fff;
  --paper:#eadfc8;--paper-deep:#d8c7a5;--oxblood:#7d3948;--forest:#35493f;--brass:#9a743e;--ink-dark:#302b25;
  --sans:"Old Standard TT","Pridi","Noto Serif Thai",serif;--display:"Old Standard TT","Pridi","Noto Serif Thai",serif;
}
${S} .bg{background:
  radial-gradient(circle at 76% 20%,rgba(154,116,62,.22),transparent 32%),
  radial-gradient(circle at 15% 90%,rgba(53,73,63,.18),transparent 35%),
  linear-gradient(145deg,#cdbb97,#eadfc8 52%,#d4c09a)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:40px 62px 24px;background:
  radial-gradient(circle at 88% 20%,rgba(125,57,72,.08),transparent 28%),
  repeating-linear-gradient(0deg,rgba(53,73,63,.035) 0 1px,transparent 1px 31px),
  linear-gradient(180deg,#f0e5d0,#e4d6ba)}
${S} .slide::before{inset:15px 20px;height:auto;background:
  linear-gradient(90deg,var(--brass) 0 1px,transparent 1px) 13px 0/1px calc(100% - 26px) no-repeat,
  linear-gradient(0deg,var(--brass) 0 1px,transparent 1px) 0 13px/calc(100% - 26px) 1px no-repeat,
  linear-gradient(90deg,var(--brass) 0 1px,transparent 1px) right 13px top 0/1px calc(100% - 26px) no-repeat,
  linear-gradient(0deg,var(--brass) 0 1px,transparent 1px) right 0 bottom 13px/calc(100% - 26px) 1px no-repeat;border:1px solid rgba(154,116,62,.25);opacity:.8;pointer-events:none}
${S} .slide::after{top:43%;right:48px;bottom:auto;font-family:var(--display);font-size:min(200px,22vh);color:rgba(53,73,63,.055);-webkit-text-stroke:0;opacity:1;letter-spacing:-.06em}
${S} .header{border-bottom:1px solid var(--brass);padding-bottom:10px}
${S} .header::after{content:"ARCHIVE · 2489—2569";position:absolute;left:0;bottom:-17px;font-size:10px;letter-spacing:.22em;color:var(--brass)}
${S} .mark{border-radius:0;background:var(--oxblood);color:var(--paper);box-shadow:4px 4px 0 var(--brass);font-family:var(--display);border:1px solid rgba(48,43,37,.35)}
${S} .brand-text strong{font-size:17px;letter-spacing:.015em;color:var(--ink-dark)}
${S} .brand-text span{font-size:13.5px;letter-spacing:.08em;text-transform:none;color:var(--muted)}
${S} .kicker{font-size:13.5px;letter-spacing:.07em;text-transform:none;color:var(--muted)}
${S} .kicker b{color:var(--oxblood)}
${S} .footer{border-top:1px solid var(--brass);padding-top:7px;font-size:13.5px;letter-spacing:.06em;color:var(--muted)}
html${S} .footer span{font-size:13.5px!important}
${S} h1,${S} h2,${S} h3,${S} .quote{font-family:var(--display);color:var(--ink-dark)}
${S} h1{font-size:clamp(45px,5.3vw,72px);line-height:1.26;letter-spacing:-.02em}
${S} h2{font-size:clamp(31px,3.6vw,48px);line-height:1.28;letter-spacing:-.015em}
${S} h3{font-size:19px;line-height:1.4}
${S} p,${S} li{font-size:15.5px;line-height:1.7;color:var(--muted)}
${S} .lead{font-size:clamp(17px,1.6vw,21px);line-height:1.68;color:#4f463b}
${S} .eyebrow{background:none;color:var(--oxblood);-webkit-text-fill-color:currentColor;font-size:13.5px;letter-spacing:.12em;font-weight:600}
${S} .eyebrow::before{width:30px;height:1px;background:var(--brass);margin-right:9px}
${S} .content{padding-top:22px;justify-content:center}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{border-radius:0;background:linear-gradient(145deg,rgba(248,239,221,.9),rgba(225,210,181,.95));border:1px solid #8f7f65;box-shadow:5px 7px 0 rgba(48,43,37,.11);backdrop-filter:none}
${S} .card{position:relative;padding:22px 23px;overflow:hidden}
${S} .card::before{content:"";position:absolute;inset:7px;border:1px solid rgba(154,116,62,.32);pointer-events:none}
${S} .card::after{content:"";position:absolute;right:-24px;top:-24px;width:74px;height:74px;border-radius:50%;border:1px solid rgba(125,57,72,.25)}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top-color:#8f7f65}
${S} .tag,${S} .pill,${S} .tabs [role=tab]{border-radius:0;background:rgba(234,223,200,.7);color:var(--ink-dark);border:1px solid #8f7f65;backdrop-filter:none;font-size:13.5px}
${S} .big-number,${S} .spot-num,${S} .banner .num,${S} .quote::before{background:none;color:var(--oxblood);-webkit-text-fill-color:currentColor;animation:none;font-family:var(--display)}
${S} .mini-table{overflow:hidden}
${S} .mini-table th{background:var(--forest);color:#f2e7d1;text-transform:uppercase;letter-spacing:.07em;font-size:12.5px}
${S} .mini-table td{color:var(--muted);border-bottom-color:rgba(48,43,37,.2);font-size:15px}
${S} .mini-table tr:nth-child(even) td{background:rgba(154,116,62,.08)}
${S} .fill{background:var(--oxblood)}
${S} .bar:nth-child(2n) .fill{background:var(--forest)}
${S} .ring::before{background:var(--paper)}
${S} .media{border-radius:0;border:1px solid rgba(48,43,37,.45);box-shadow:8px 10px 0 rgba(53,73,63,.12),0 0 0 6px rgba(234,223,200,.55);background:linear-gradient(145deg,#b8a476,#7b6a4b)}
${S} .media::after{content:"";position:absolute;inset:7px;border:1px solid rgba(255,248,232,.5);pointer-events:none}
${S} .media img{filter:sepia(.18) saturate(.78) contrast(1.02)}
${S} .credit{left:10px;bottom:9px;border-radius:0;background:rgba(32,28,24,.83);font-size:13.5px;line-height:1.35}
${S} .timeline::before{background:linear-gradient(180deg,var(--oxblood),var(--brass))}
${S} .timeline.vertical{grid-auto-flow:row;padding:0 0 0 42px;gap:13px}
${S} .timeline.vertical::before{left:11px;right:auto;top:0;bottom:0;width:2px;height:auto}
${S} .timeline.vertical li::before{top:5px;left:-39px;width:16px;height:16px;border-radius:50%;background:var(--paper);border:3px double var(--oxblood);box-shadow:0 0 0 5px rgba(154,116,62,.13)}
${S} .timeline time{color:var(--oxblood);font-size:22px;letter-spacing:.02em}
${S} .timeline strong{font-size:17px;color:var(--ink-dark)}
${S} .timeline span{font-size:13.5px;line-height:1.55;color:var(--muted)}
${S} .quote{font-size:clamp(28px,3.15vw,44px);line-height:1.52;font-weight:600}
${S} .quote::before{font-size:86px;margin-bottom:12px;color:var(--brass)}
${S} .slide.active [data-animate]{animation-name:herPage}
${S} .slide.active [data-words] .w{animation-name:herWord}
@keyframes herPage{from{opacity:0;transform:translateY(11px) rotateX(-2deg);clip-path:inset(0 0 20% 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes herWord{from{opacity:0;transform:translateY(.28em);filter:sepia(.45)}to{opacity:1;transform:none;filter:none}}
/* cover */
${S} .s-cover{--hdr-ink:#f7ebd8;--hdr-muted:#f7ebd8;--hdr-accent:#d8b37a;--cover-ink:#fbf2e1;--cover-muted:#e5d7c3;--scrim:linear-gradient(90deg,rgba(26,28,23,.94) 0%,rgba(26,28,23,.78) 44%,rgba(26,28,23,.22) 82%),linear-gradient(0deg,rgba(53,73,63,.48),transparent 38%)}
${S} .s-cover .cover-media img{filter:sepia(.32) saturate(.55) contrast(1.05)}
${S} .s-cover::before{inset:20px;background:
  linear-gradient(90deg,rgba(234,223,200,.72) 0 56px,transparent 56px) left top/1px 1px no-repeat,
  linear-gradient(0deg,rgba(234,223,200,.72) 0 40px,transparent 40px) left top/1px 1px no-repeat,
  linear-gradient(270deg,rgba(154,116,62,.9) 0 56px,transparent 56px) right bottom/1px 1px no-repeat,
  linear-gradient(0deg,rgba(154,116,62,.9) 0 40px,transparent 40px) right bottom/1px 1px no-repeat;border:1px solid rgba(234,223,200,.28);opacity:1}
${S} .s-cover::after{display:none}
${S} .s-cover .header{border-bottom-color:rgba(234,223,200,.44);background:linear-gradient(90deg,rgba(26,28,23,.92),rgba(26,28,23,.64));padding:8px 12px 9px;margin:-8px -12px 0}
html${S} .s-cover .kicker{color:#f7ebd8!important;background:rgba(26,28,23,.88)!important;padding:4px 8px!important;border-radius:0!important}
html${S} .s-cover .kicker b{color:#d8b37a!important}
${S} .s-cover .header::after{color:rgba(234,223,200,.65)}
${S} .s-cover .brand-text strong,${S} .s-cover .brand-text span,${S} .s-cover .kicker,${S} .s-cover .footer{color:#f7ebd8}
${S} .s-cover .kicker b{color:#d8b37a!important}
${S} .s-cover .eyebrow{color:#ffd3bd!important;-webkit-text-fill-color:currentColor}
html${S} .s-cover .footer span{color:#f7ebd8!important;background:none!important}
${S} .s-cover .footer{border-top-color:rgba(234,223,200,.4);background:rgba(26,28,23,.76);padding:7px 10px;margin:0 -10px -7px}
${S} .s-cover .mark{background:var(--paper);color:var(--oxblood);box-shadow:4px 4px 0 #9a743e}
${S} .s-cover h1,${S} .s-cover h2{color:#fff8ec}
${S} .s-cover .content{max-width:min(760px,64vw)}
${S} .h-cover{display:flex;flex-direction:column;justify-content:center;gap:17px}
${S} .h-cover-ribbon{display:inline-flex;align-items:center;gap:12px;width:max-content;max-width:100%;padding:8px 12px;background:rgba(53,73,63,.66);border:1px solid rgba(234,223,200,.55);font-size:13.5px;letter-spacing:.14em;color:#f3e7d5;text-transform:uppercase}
${S} .h-cover-ribbon::before{content:"2489";padding:3px 7px;background:var(--brass);color:#211c17;font-size:12px;letter-spacing:.05em}
${S} .h-cover h1{max-width:740px}
${S} .h-cover .lead{max-width:650px;color:#f3e7d5}
${S} .h-cover-meta{display:grid;grid-template-columns:1.2fr .8fr;gap:22px;max-width:700px;border-top:1px solid rgba(234,223,200,.5);padding-top:12px}
${S} .h-cover-meta strong{display:block;color:#f3d49a;font-size:13.5px;letter-spacing:.08em;margin-bottom:3px}
${S} .h-cover-meta span{color:#f3e7d5;font-size:13.5px;line-height:1.55}
${S} .h-cover-credit{right:24px;top:114px;bottom:auto;left:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#07111f!important;color:#fff!important;border:1px solid rgba(255,255,255,.44);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.34)}
/* poster 80 */
${S} .h-poster{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(270px,.95fr);gap:36px;align-items:center}
${S} .h-poster-copy{padding-left:24px;border-left:7px solid var(--oxblood)}
${S} .h-poster h2{font-size:clamp(34px,4.2vw,56px);max-width:720px}
${S} .h-poster .lead{max-width:650px;margin-top:14px}
${S} .h-poster-year{display:flex;align-items:flex-end;gap:18px;margin-top:12px;padding-top:8px;border-top:1px solid rgba(48,43,37,.3)}
${S} .h-poster-year b{font-family:var(--display);font-size:clamp(64px,7vw,92px);line-height:1;color:var(--oxblood);letter-spacing:-.05em}
${S} .h-poster-year span{max-width:250px;padding-bottom:12px;color:var(--muted);font-size:13.5px;line-height:1.55}
${S} .h-poster-stack{position:relative;min-height:300px;display:flex;align-items:center;justify-content:center}
${S} .h-file-card{position:relative;z-index:2;width:min(330px,90%);min-height:260px;padding:24px;background:linear-gradient(145deg,#f2e7cf,#ddcba8);border:1px solid #8f7f65;box-shadow:12px 14px 0 rgba(53,73,63,.14),-16px 16px 0 rgba(53,73,63,.06);transform:rotate(-2deg)}
${S} .h-file-card::before{content:"CAT. BPH—001";position:absolute;left:18px;top:14px;font-size:13.5px;letter-spacing:.12em;color:var(--oxblood)}
${S} .h-file-card::after{content:"";position:absolute;inset:9px;border:1px solid rgba(154,116,62,.35);pointer-events:none}
${S} .h-file-lines{height:100%;padding-top:31px;background:repeating-linear-gradient(0deg,transparent 0 21px,rgba(53,73,63,.15) 21px 22px)}
${S} .h-file-card h3{font-size:25px;line-height:1.4;margin-top:12px;max-width:230px;color:#302b25}
${S} .h-file-card p{font-size:15px;line-height:1.6;margin-top:11px;color:#3f372e}
${S} .h-seal{display:inline-grid;place-items:center;width:82px;height:82px;border:3px double var(--oxblood);border-radius:50%;color:var(--oxblood);background:#eadfc8;transform:rotate(-7deg)}
${S} .h-seal b{font-family:var(--display);font-size:24px;line-height:1}
${S} .h-seal small{font-size:13.5px;line-height:1.25;letter-spacing:.06em;margin-top:3px;color:#302b25;background:#eadfc8;padding:1px 4px}
/* timeline */
${S} .h-timeline{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:38px;align-items:start}
${S} .h-timeline-copy{padding-top:10px}
${S} .h-timeline-copy h2{max-width:430px}
${S} .h-timeline-copy .lead{margin-top:14px;max-width:430px}
${S} .h-era-tiles{display:flex;gap:6px;margin-top:20px;flex-wrap:wrap}
${S} .h-era-tiles span{padding:6px 9px;border:1px solid rgba(143,127,101,.8);background:rgba(234,223,200,.45);font-size:13.5px!important;color:var(--muted)}
${S} .h-timeline .timeline span{font-size:13.5px!important}
${S} .h-timeline .timeline.vertical{gap:9px}
${S} .h-timeline .timeline{padding-top:0}
${S} .h-timeline .timeline li{border-top:1px solid rgba(48,43,37,.17);padding:4px 0 4px 2px}
${S} .h-timeline .timeline li::before{top:10px;left:-39px}
${S} .h-timeline .timeline strong{font-size:18px}
/* before after */
${S} .h-compare{display:grid;grid-template-columns:minmax(260px,.62fr) minmax(0,1.38fr);gap:32px;align-items:center}
${S} .h-compare h2{max-width:460px}
${S} .h-compare .lead{margin-top:13px;max-width:430px}
${S} .h-compare-key{display:grid;gap:9px;margin-top:16px;padding-top:12px;border-top:1px solid rgba(48,43,37,.25);font-size:13.5px;color:var(--muted)}
${S} .h-compare-key b{color:var(--oxblood)}
${S} .h-ba-shell{position:relative;padding:12px;background:linear-gradient(145deg,#f4ead6,#d6c39d);border:1px solid #8f7f65;box-shadow:10px 12px 0 rgba(53,73,63,.13)}
${S} .h-ba-shell::before{content:"THEN / NOW";position:absolute;right:18px;top:-12px;background:var(--forest);color:#f2e7d1;padding:4px 8px;font-size:10px;letter-spacing:.16em}
${S} .h-ba-shell .ba{height:min(42vh,330px);aspect-ratio:auto}
${S} .h-ba-shell .ba>img{filter:sepia(.25) saturate(.8)}
${S} .h-ba-shell .ba>:nth-child(2){filter:none}
${S} .h-ba-shell .ba .ba-label{border-radius:0;background:rgba(48,43,37,.88);font-size:13.5px!important}
${S} .h-ba-caption{display:flex;justify-content:space-between;gap:16px;margin-top:10px;font-size:13.5px;color:#3f372e;border-top:1px solid rgba(48,43,37,.25);padding-top:7px}
${S} .h-ba-caption span{font-size:13.5px!important;color:#3f372e}
${S} .h-compare-key span{font-size:13.5px!important}
${S} .h-ba-caption b{color:var(--oxblood)}
/* mosaic */
${S} .h-mosaic-head{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:26px;align-items:end;margin-bottom:13px}
${S} .h-mosaic-head h2{margin:0;font-size:clamp(31px,3.6vw,48px)}
${S} .h-mosaic-head p{padding-left:14px;border-left:2px solid var(--brass);font-size:15px;line-height:1.55;color:var(--muted)}
${S} .h-mosaic{height:min(48vh,410px);gap:10px}
${S} .h-mosaic .media{box-shadow:5px 6px 0 rgba(53,73,63,.16);border-color:#8f7f65}
${S} .h-mosaic .media:nth-child(2){transform:translateY(7px)}
${S} .h-mosaic .media:nth-child(4){transform:translateY(-5px)}
${S} .h-cat{position:absolute;left:9px;top:9px;z-index:3;background:rgba(53,73,63,.92);color:#f2e7d1;padding:4px 7px;font-size:13.5px;letter-spacing:.08em}
/* object hotspots */
${S} .h-object{display:grid;grid-template-columns:minmax(300px,.88fr) minmax(0,1.12fr);gap:34px;align-items:center}
${S} .h-object-visual{padding:10px;background:linear-gradient(145deg,#f0e5ce,#d2bf98);border:1px solid #8f7f65;box-shadow:9px 11px 0 rgba(125,57,72,.12)}
${S} .h-object .hotspots{width:100%;height:min(46vh,360px);border-radius:0;overflow:visible;border:1px solid rgba(48,43,37,.35)}
${S} .h-object .hotspots>img{width:100%;height:100%;object-fit:cover;filter:sepia(.15) saturate(.85) contrast(1.03)}
${S} .h-object .credit{left:auto;right:9px;top:9px;bottom:auto}
${S} .h-object .hotspot{border:2px solid var(--paper);background:var(--oxblood);box-shadow:0 5px 0 rgba(48,43,37,.28);font-family:var(--display);font-size:13.5px;line-height:1.35!important}
${S} .h-object .hotspot::after{border-color:var(--brass)}
${S} .h-object .hs-pop{border-radius:0;background:#f4ead7;border:1px solid #8f7f65;box-shadow:8px 10px 0 rgba(53,73,63,.18)}
${S} .h-object .hs-pop h3{font-size:16px;color:var(--oxblood)}
${S} .h-object .hs-pop p{font-size:15px;line-height:1.55}
${S} .h-object-copy h2{max-width:540px}
${S} .h-object-copy .lead{margin-top:12px}
${S} .h-object-list{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:7px;counter-reset:obj}
${S} .h-object-list li{display:grid;grid-template-columns:25px 1fr;gap:10px;border-top:1px solid rgba(48,43,37,.2);padding-top:6px;font-size:15px;line-height:1.55}
${S} .h-object-list li::before{counter-increment:obj;content:counter(obj);display:grid;place-items:center;width:20px;height:20px;border:1px solid var(--oxblood);border-radius:50%;font-size:10px;color:var(--oxblood)}
${S} .h-object-hint{font-size:15px;line-height:1.55;color:#4a3922;margin-top:12px}
/* founder quote */
${S} .h-quote{display:grid;grid-template-columns:minmax(280px,.72fr) minmax(0,1.28fr);gap:40px;align-items:center}
${S} .h-founder-plate{position:relative;min-height:360px;padding:26px;background:linear-gradient(155deg,#2f3e35,#1f2a24);border:1px solid #8f7f65;box-shadow:12px 14px 0 rgba(154,116,62,.28);display:flex;align-items:center;justify-content:center}
${S} .h-founder-plate::before{content:"FOUNDER · 2489";position:absolute;left:18px;top:16px;font-size:10px;letter-spacing:.18em;color:#d8b37a}
${S} .h-founder-plate::after{content:"";position:absolute;inset:10px;border:1px solid rgba(234,223,200,.25)}
${S} .h-founder-medallion{width:190px;height:190px;border-radius:50%;display:grid;place-items:center;text-align:center;border:1px solid rgba(234,223,200,.6);box-shadow:0 0 0 10px rgba(154,116,62,.14),0 0 0 18px rgba(234,223,200,.06);color:#f4ead7;position:relative;z-index:2}
${S} .h-founder-medallion .ph-icon{width:54px;height:54px;color:#d8b37a}
${S} .h-founder-medallion strong{display:block;font-family:var(--display);font-size:24px;line-height:1.35;margin-top:10px}
${S} .h-founder-medallion span{display:block;font-size:13.5px;line-height:1.35;letter-spacing:.08em;margin-top:4px;color:#d8b37a}
${S} .h-founder-copy{padding-left:26px;border-left:1px solid rgba(48,43,37,.28)}
${S} .h-founder-copy .quote{max-width:770px}
${S} .h-founder-byline{margin-top:18px;padding-top:12px;border-top:1px solid rgba(48,43,37,.28);font-size:13.5px;color:var(--muted)}
${S} .h-founder-byline strong{color:var(--oxblood);font-size:15px}
/* spotlight 80 */
${S} .h-anniversary{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(280px,.88fr);gap:34px;align-items:center}
${S} .h-anniversary .spot-num{font-size:clamp(116px,15vw,205px);color:var(--oxblood)}
${S} .h-anniversary .spot-num small{font-size:.2em;color:#70451f;letter-spacing:.06em}
${S} .h-anniversary h2{max-width:560px}
${S} .h-anniversary .lead{margin-top:12px;max-width:570px}
${S} .h-gen-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
${S} .h-gen{padding:9px 10px;border:1px solid rgba(143,127,101,.75);background:rgba(234,223,200,.45);font-size:15px;line-height:1.45;color:var(--muted)}
${S} .h-gen b{display:inline;color:var(--forest);font-size:15px;margin-right:5px}
${S} .h-anniversary-figure{position:relative;padding:12px 0 0 12px}
${S} .h-anniversary-figure::before{content:"";position:absolute;left:0;top:0;width:58%;height:60%;border-left:1px solid var(--brass);border-top:1px solid var(--brass)}
${S} .h-anniversary-figure .media{--ar:4/5;height:min(46vh,390px)}
/* ledger table */
${S} .h-ledger-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:13px}
${S} .h-ledger-head h2{margin:0;max-width:760px}
${S} .h-ledger-head p{max-width:300px;padding-right:12px;border-right:2px solid var(--brass);font-size:15px;line-height:1.55;text-align:right}
${S} .h-ledger-wrap{position:relative;padding:12px;background:linear-gradient(145deg,#f3e8d3,#d9c8a4);border:1px solid #8f7f65;box-shadow:8px 10px 0 rgba(53,73,63,.1)}
${S} .h-ledger-wrap::before{content:"LEDGER · MILESTONES";position:absolute;right:16px;top:-11px;background:var(--oxblood);color:#f6ecda;padding:4px 8px;font-size:10px;letter-spacing:.14em}
${S} .h-ledger-wrap .mini-table{box-shadow:none}
${S} .h-table-note{margin-top:9px;font-size:13.5px;color:var(--muted)}
/* closing */
${S} .h-closing{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:38px;align-items:center}
${S} .h-closing h2{max-width:590px}
${S} .h-closing .lead{margin-top:14px;max-width:590px}
${S} .h-visit{display:grid;gap:8px;margin-top:18px;padding-top:13px;border-top:1px solid rgba(48,43,37,.25);font-size:13.5px;color:var(--muted)}
${S} .h-visit span{display:flex;gap:10px;align-items:flex-start}
${S} .h-visit .ph-icon{width:20px;height:20px;color:var(--oxblood);flex:none;margin-top:2px}
${S} .h-closing-photo{position:relative;padding:10px;background:linear-gradient(145deg,#f1e5cf,#d6c39d);border:1px solid #8f7f65;box-shadow:10px 12px 0 rgba(125,57,72,.12)}
${S} .h-closing-photo .media{height:min(50vh,410px);--ar:4/5}
${S} .h-closing-photo .media img{filter:sepia(.25) saturate(.75) contrast(1.04)}
${S} .h-closing-stamp{position:absolute;right:18px;bottom:22px;z-index:4}
${S} .h-archive-note{position:absolute;left:18px;top:18px;z-index:4;background:rgba(53,73,63,.9);color:#f2e7d1;padding:5px 9px;font-size:13.5px;letter-spacing:.08em}
@media(max-width:1000px){
  ${S} .h-poster,${S} .h-timeline,${S} .h-compare,${S} .h-object,${S} .h-quote,${S} .h-anniversary,${S} .h-closing{grid-template-columns:1fr}
  ${S} .h-poster-stack{min-height:360px}
  ${S} .h-mosaic{height:auto}
  ${S} .h-anniversary-figure .media,${S} .h-closing-photo .media{height:330px}
}
@media(max-width:720px){
  ${S} .slide{padding:27px 22px 22px;background:linear-gradient(180deg,#f1e6d0,#e3d4b7)}
  ${S} .slide::before{inset:9px 11px}
  ${S} .header{height:auto}
  ${S} .header::after{display:none}
  ${S} .content{padding-top:19px}
  ${S} .s-cover .cover-media::after{background:linear-gradient(180deg,rgba(26,28,23,.74),rgba(26,28,23,.93))!important}
  ${S} .s-cover .content{max-width:none;padding:20px 16px;background:linear-gradient(180deg,rgba(26,28,23,.16),rgba(26,28,23,.54))}
  ${S} .s-cover :is(h1,h2,.lead,.eyebrow,.footer span,.h-cover-meta span){color:#fff4e3!important}
  ${S} .s-cover .footer span{background:none!important}
  ${S} .h-cover-ribbon{background:rgba(26,28,23,.86);color:#fff4e3}
  ${S} .h-table-note{color:#3f372e}
  ${S} .h-cover-meta{grid-template-columns:1fr}
  ${S} .h-poster-copy{padding-left:16px;border-left-width:5px}
  ${S} .h-poster-stack{min-height:300px}
  ${S} .h-file-card{position:relative;transform:none!important;margin:8px auto;min-height:230px;width:100%}
  ${S} .h-file-card:nth-child(n+2){display:none}
  ${S} .h-mosaic-head{grid-template-columns:1fr}
  ${S} .h-mosaic .media:nth-child(2),${S} .h-mosaic .media:nth-child(4){transform:none}
  ${S} .h-object .hotspots{height:290px}
  ${S} .h-gen-list{grid-template-columns:1fr}
  ${S} .h-ledger-head{align-items:flex-start}
  ${S} .h-ledger-head p{text-align:left;border-right:0;border-left:2px solid var(--brass);padding-left:10px;padding-right:0}
  ${S} .h-founder-copy{padding-left:18px}
  ${S} .h-closing-photo .media{width:100%;height:300px;--ar:auto}
  ${S} .h-closing-stamp{right:14px;top:14px;bottom:auto}
  ${S} .h-cover-credit{display:block;right:14px;top:90px;bottom:auto;left:auto;max-width:calc(100% - 28px)}
  ${S} .h-ba-shell .ba{height:260px}
}
@media print{${S} .slide::before,${S} .media{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide s-cover active" data-n="01">
  <div class="cover-media"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Siam._Bangkok-Klong._Native_houses%2C_RP-F-F02691.jpg/1920px-Siam._Bangkok-Klong._Native_houses%2C_RP-F-F02691.jpg" alt="ภาพถ่ายเก่าบ้านเรือนริมคลองในกรุงเทพฯ" fetchpriority="high" decoding="async"></div>
  ${head("1", "นิทรรศการคลังภาพ", "เรื่องราวแปดสิบปี")}
  <div class="content h-cover">
    <div class="h-cover-ribbon" data-animate>2489—2569 · 80 ปีบูรพาภาพถ่าย</div>
    <div class="eyebrow" data-animate>Archive Exhibition · ฉบับสมบูรณ์</div>
    <h1 lang="th" data-words>แปดสิบปี<br>บันทึกภาพความทรงจำ</h1>
    <p class="lead" data-animate>จากร้านซ่อมกล้องหลังตึกแถวหนึ่งห้อง สู่คลังภาพที่ช่วยให้ผู้คนเก็บรักษาชีวิตไว้ได้นานกว่าแผ่นฟิล์ม</p>
    <div class="h-cover-meta" data-animate>
      <span><strong>ผู้จัดทำ</strong>บูรพาภาพถ่ายและหอจดหมายเหตุเมือง</span>
      <span><strong>สถานที่</strong>หอแสดงภาพ ชั้น 2 · เปิด 10:00—18:00</span>
    </div>
  </div>
  <div class="footer"><span>บูรพาภาพถ่าย · แปดสิบปี</span><span>01 / 10</span></div>
  <span class="credit h-cover-credit">ภาพ: Rijksmuseum / Wikimedia Commons (CC0 1.0)</span>
</section>

<section class="slide" data-n="02">
  ${head("2", "บทนำ", "จดหมายเหตุและความต่อเนื่อง")}
  <div class="content h-poster">
    <div class="h-poster-copy">
      <div class="eyebrow" data-animate>Statement · สิ่งที่เรายังคงทำ</div>
      <h2 lang="th" data-words>เราไม่ได้เก็บอดีตไว้<br>เพื่อหยุดเวลา แต่เพื่อให้มันยังทำงานได้</h2>
      <p class="lead" data-animate>บูรพาภาพถ่ายเริ่มจากผ้าใบกันแสงหนึ่งผืนและกล้องหนึ่งตัว เราซ่อม เก็บรักษา และส่งต่อภาพถ่ายมาตั้งแต่วันแรก</p>
      <div class="h-poster-year" data-animate><b>80</b><span>ปีของงานช่างภาพ การดูแลวัตถุ และการส่งต่อเรื่องเล่าให้คนรุ่นถัดไป</span></div>
    </div>
    <div class="h-poster-stack" data-animate aria-label="บัตรแคตตาล็อกคลังภาพ">
      <div class="h-file-card"><div class="h-file-lines"><h3>จากชั้นวางหนึ่งมุม<br>สู่คลังความทรงจำ</h3><p>ซองเนกาตีฟถูกจัดเรียงตามปี ลูกค้า และเหตุการณ์ ภาพครอบครัวจึงถูกเก็บเป็นหลักฐานของชีวิตประจำวัน ไม่ใช่เพียงสินค้า</p>${seal('80')}</div></div>
    </div>
  </div>
  ${foot("บทนำ · จดหมายเหตุและความต่อเนื่อง", "02")}
</section>

<section class="slide" data-n="03">
  ${head("3", "ลำดับยุค", "ห้ายุคของงานช่างภาพ")}
  <div class="content h-timeline">
    <div class="h-timeline-copy">
      <div class="eyebrow" data-animate>Timeline · From repair to archive</div>
      <h2 lang="th" data-animate>ทุกยุคเปลี่ยนเครื่องมือ<br>แต่ไม่เปลี่ยนความระวัง</h2>
      <p class="lead" data-animate>เส้นทางของร้านไม่ได้ขยายตามขนาดหน้าร้านอย่างเดียว แต่ขยายตามความรับผิดชอบต่อภาพที่ผู้คนฝากไว้</p>
      <div class="h-era-tiles" data-animate><span>ซ่อมกล้อง</span><span>ห้องมืด</span><span>ภาพสี</span><span>ดิจิทัล</span><span>คลังภาพ</span></div>
    </div>
    <ol class="timeline vertical" data-animate>
      <li><time>2489</time><strong>ร้านซ่อมกล้องหลังตึกแถว</strong><span>เครื่องมือช่างวางบนโต๊ะไม้แผ่นเดียว งานแรกคือการทำให้ภาพยังเกิดขึ้นได้</span></li>
      <li><time>2512</time><strong>ห้องมืดและบริการอัดภาพ</strong><span>กลิ่นน้ำยาล้างฟิล์มกลายเป็นจังหวะประจำวัน ลูกค้าเริ่มฝากเรื่องเล่าไว้กับภาพ</span></li>
      <li><time>2535</time><strong>รุ่นที่สองและภาพสี</strong><span>เครื่องอัดภาพสีมาถึง แต่มาตรฐานการจัดซองและการลงเลขยังคงเดิม</span></li>
      <li><time>2558</time><strong>เปลี่ยนผ่านสู่ดิจิทัล</strong><span>ไฟล์ภาพเริ่มถูกจัดเก็บคู่กับเนกาตีฟ เพื่อไม่ให้ประวัติศาสตร์ขึ้นอยู่กับสื่อเดียว</span></li>
      <li><time>2569</time><strong>เปิดคลังภาพให้คนรุ่นใหม่</strong><span>นิทรรศการและระบบค้นคืนทำให้เรื่องราวของครอบครัวกลับมาเดินได้อีกครั้ง</span></li>
    </ol>
  </div>
  ${foot("ลำดับยุค · ห้ายุคของงานช่างภาพ", "03")}
</section>

<section class="slide" data-n="04">
  ${head("4", "แล้วและตอนนี้", "ภาพเดียวกันในสองเวลา")}
  <div class="content h-compare">
    <div>
      <div class="eyebrow" data-animate>Before / After · เมืองและร้าน</div>
      <h2 lang="th" data-animate>เมืองเปลี่ยนเส้นทาง<br>ร้านยังอยู่ในความทรงจำเดิม</h2>
      <p class="lead" data-animate>เลื่อนแถบเปรียบเทียบเพื่อดูภาพคลองกรุงเทพฯ ในอดีตกับย่านการค้าที่เติบโตขึ้นในพื้นที่ใกล้เคียง</p>
      <div class="h-compare-key" data-animate><span><b>ซ้าย</b> ภาพจากหอจดหมายเหตุ</span><span><b>ขวา</b> ภาพย่านเยาวราชร่วมสมัย</span><span><b>หมายเหตุ</b> ภาพตัวอย่างเพื่อสาธิตการเปรียบเทียบ ไม่ได้อ้างว่าเป็นสถานที่เดียวกัน</span></div>
    </div>
    <div class="h-ba-shell" data-animate>
      <div class="ba" data-label="เปรียบเทียบภาพอดีตกับย่านร่วมสมัย">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Menam-rivier_in_Bangkok_met_gebouwen_en_boten%2C_gezien_vanaf_de_Royal_Dock_Yard_Menam_River_from_the_Royal_Dock_Yard%2C_B%28..%29ok_%28titel_op_object%29%2C_RP-F-F01197-X.jpg/1280px-Menam-rivier_in_Bangkok_met_gebouwen_en_boten%2C_gezien_vanaf_de_Royal_Dock_Yard_Menam_River_from_the_Royal_Dock_Yard%2C_B%28..%29ok_%28titel_op_object%29%2C_RP-F-F01197-X.jpg" alt="ภาพเก่าแม่น้ำเจ้าพระยาและเรือในกรุงเทพฯ" loading="lazy" decoding="async">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Bangkok_Yaowarat1.jpg/1280px-Bangkok_Yaowarat1.jpg" alt="ย่านเยาวราชร่วมสมัย" loading="lazy" decoding="async">
        <span class="ba-label l">อดีต</span><span class="ba-label r">ปัจจุบัน</span>
        <input type="range" min="0" max="100" value="50" aria-label="เลื่อนเปรียบเทียบภาพอดีตและปัจจุบัน">
      </div>
      <div class="h-ba-caption"><span><b>ภาพ:</b> <a href="https://commons.wikimedia.org/wiki/File:Menam-rivier_in_Bangkok_met_gebouwen_en_boten%2C_gezien_vanaf_de_Royal_Dock_Yard_Menam_River_from_the_Royal_Dock_Yard%2C_B%28..%29ok_%28titel_op_object%29%2C_RP-F-F01197-X.jpg" target="_blank" rel="noopener">Rijksmuseum (CC0 1.0)</a> · <a href="https://commons.wikimedia.org/wiki/File:Bangkok_Yaowarat1.jpg" target="_blank" rel="noopener">Mr.Sayompoo Setabhrahmana (CC BY-SA 4.0)</a></span><span>ลาก หรือใช้ลูกศร</span></div>
    </div>
  </div>
  ${foot("แล้วและตอนนี้ · ภาพเดียวกันในสองเวลา", "04")}
</section>

<section class="slide" data-n="05">
  ${head("5", "คลังภาพ", "แคตตาล็อกความทรงจำ")}
  <div class="content">
    <div class="h-mosaic-head">
      <h2 lang="th" data-animate>สี่วัตถุ ที่ทำให้เวลา<br>มีที่ให้กลับมาอ่าน</h2>
      <p data-animate>ทุกภาพมีหมายเลขแคตตาล็อกและเครดิต กดภาพเพื่อเปิดดูรายละเอียดเต็มจอ</p>
    </div>
    <div class="mosaic h-mosaic" data-animate>
      <figure class="media" data-zoom><span class="h-cat">BPH—001</span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Siam._Bangkok-Klong._Native_houses%2C_RP-F-F02691.jpg/1280px-Siam._Bangkok-Klong._Native_houses%2C_RP-F-F02691.jpg" alt="ภาพถ่ายเก่าบ้านเรือนริมคลอง" loading="lazy" decoding="async"><figcaption class="credit">Rijksmuseum / Wikimedia Commons (CC0 1.0)</figcaption></figure>
      <figure class="media" data-zoom><span class="h-cat">BPH—014</span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Hoofdgebouw_van_het_tempelcomplex_van_Wat_Pra_Keo_%28Tempel_van_de_Smaragdgroene_Boeddha%29_in_Bangkok%2C_RP-F-F01197-AC.jpg/1280px-Hoofdgebouw_van_het_tempelcomplex_van_Wat_Pra_Keo_%28Tempel_van_de_Smaragdgroene_Boeddha%29_in_Bangkok%2C_RP-F-F01197-AC.jpg" alt="ภาพเก่าพระอุโบสถวัดพระแก้ว" loading="lazy" decoding="async"><figcaption class="credit">Rijksmuseum / Wikimedia Commons (CC0 1.0)</figcaption></figure>
      <figure class="media" data-zoom><span class="h-cat">BPH—032</span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg/1280px-Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg" alt="กล้องฟิล์ม vintage ในตู้จัดแสดง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg" target="_blank" rel="noopener">Roger Jones / Wikimedia Commons (CC BY-SA 2.0)</a></figcaption></figure>
      <figure class="media" data-zoom><span class="h-cat">BPH—047</span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/DFC_6086_A_vintage_turquoise_car_tucked_among_retro_signs_and_memorabilia_in_a_cluttered_Thai_antique_shop.jpg/1280px-DFC_6086_A_vintage_turquoise_car_tucked_among_retro_signs_and_memorabilia_in_a_cluttered_Thai_antique_shop.jpg" alt="ของเก่าและป้ายโฆษณาในร้าน antique" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DFC_6086_A_vintage_turquoise_car_tucked_among_retro_signs_and_memorabilia_in_a_cluttered_Thai_antique_shop.jpg" target="_blank" rel="noopener">PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("คลังภาพ · แคตตาล็อกความทรงจำ", "05")}
</section>

<section class="slide" data-n="06">
  ${head("6", "วัตถุชิ้นสำคัญ", "รายละเอียดที่ต้องสังเกต")}
  <div class="content h-object">
    <div class="h-object-visual" data-animate>
      <div class="hotspots">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg/1280px-Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg" alt="ตู้จัดแสดงกล้องฟิล์มหลายรุ่น" loading="lazy" decoding="async">
        <span class="credit"><a href="https://commons.wikimedia.org/wiki/File:Vintage_Cameras_at_the_Camera_Museum%2C_London_W1_-_geograph.org.uk_-_7696424.jpg" target="_blank" rel="noopener">ภาพ: Roger Jones / Wikimedia Commons (CC BY-SA 2.0)</a></span>
        <button class="hotspot" style="--x:31%;--y:38%" aria-controls="h-hs1">1</button>
        <div class="hs-pop" id="h-hs1" style="--x:31%;--y:38%" hidden><h3>บอดี้กล้อง</h3><p>รอยสึกที่ขอบบอดี้บอกการใช้งานต่อเนื่องมากกว่าความเก่าเพียงอย่างเดียว</p></div>
        <button class="hotspot" style="--x:58%;--y:55%" aria-controls="h-hs2">2</button>
        <div class="hs-pop left" id="h-hs2" style="--x:58%;--y:55%" hidden><h3>เม็ดเลนส์</h3><p>ความใสและการสะท้อนบนผิวเลนส์เป็นจุดที่ช่างภาพรุ่นก่อนตรวจละเอียดที่สุด</p></div>
        <button class="hotspot" style="--x:73%;--y:72%" aria-controls="h-hs3">3</button>
        <div class="hs-pop left" id="h-hs3" style="--x:73%;--y:72%" hidden><h3>ป้ายและหมายเลข</h3><p>ป้ายรุ่นถูกเก็บคู่กับเลขซ่อม เพื่อให้ตรวจย้อนประวัติของวัตถุได้</p></div>
      </div>
    </div>
    <div class="h-object-copy">
      <div class="eyebrow" data-animate>Object detail · BPH—032</div>
      <h2 lang="th" data-animate>กล้องไม่ได้มีค่า<br>เพราะเก่า แต่เพราะยังเล่าได้</h2>
      <p class="lead" data-animate>กดจุดหมายเลขบนภาพเพื่อดูรายละเอียดที่นักอนุรักษ์ใช้บันทึกก่อนจัดเก็บ</p>
      <ol class="h-object-list" data-animate>
        <li>ตรวจสภาพบอดี้และบันทึกรอยสึกตามตำแหน่งจริง</li>
        <li>ทำความสะอาดเลนส์ด้วยวัสดุที่ไม่ทำปฏิกิริยากับสารเคลือบ</li>
        <li>แยกป้าย หมายเลขซ่อม และเอกสารเจ้าของไว้ในซองเดียวกัน</li>
      </ol>
      <p class="h-object-hint" data-animate>แตะหมุดเพื่อสำรวจรายละเอียดของชิ้นงาน</p>
    </div>
  </div>
  ${foot("วัตถุชิ้นสำคัญ · รายละเอียดที่ต้องสังเกต", "06")}
</section>

<section class="slide" data-n="07">
  ${head("7", "เสียงจากผู้ก่อตั้ง", "ข้อความจากบันทึก 2498")}
  <div class="content h-quote">
    <div class="h-founder-plate" data-animate>
      <div class="h-founder-medallion"><div><span class="ph-icon" data-phosphor-icon="camera" data-phosphor-weight="regular" aria-hidden="true"></span><strong>บูรพา<br>ภาพถ่าย</strong><span>FOUNDED 2489</span></div></div>
    </div>
    <div class="h-founder-copy">
      <div class="eyebrow" data-animate>Founder's note · ข้อความตัวอย่าง</div>
      <blockquote class="quote" data-words>“ภาพหนึ่งใบอาจมีอายุสั้น<br>แต่ความรับผิดชอบต่อภาพนั้น<br>ต้องอยู่นานกว่านั้น”</blockquote>
      <div class="h-founder-byline" data-animate><strong>บูรพา อินทรสุวรรณ</strong> · ผู้ก่อตั้ง (ตัวละครสมมติ) · บันทึกประจำร้าน พ.ศ. 2498</div>
    </div>
  </div>
  ${foot("เสียงจากผู้ก่อตั้ง · บันทึก 2498", "07")}
</section>

<section class="slide" data-n="08">
  ${head("8", "ตัวเลขแห่งการส่งต่อ", "แปดสิบปี สี่รุ่น")}
  <div class="content h-anniversary">
    <div>
      <div class="eyebrow" data-animate>Legacy spotlight · 2489—2569</div>
      <div class="spot-num" data-animate><span data-count="80">80</span><small>ปี</small></div>
      <h2 lang="th" data-animate>จากมือคู่แรก<br>ถึงมือรุ่นที่สี่</h2>
      <p class="lead" data-animate>ส่งต่อทั้งเครื่องมือ วิธีอ่านร่องรอย และเรื่องราวที่ซ่อนอยู่ในภาพ</p>
      <div class="h-gen-list" data-animate><div class="h-gen"><b>รุ่นที่ 1</b>ซ่อมและถ่ายภาพ</div><div class="h-gen"><b>รุ่นที่ 2</b>อัดภาพและจัดหมวด</div><div class="h-gen"><b>รุ่นที่ 3</b>ดูแลดิจิทัล</div><div class="h-gen"><b>รุ่นที่ 4</b>เปิดคลังให้สาธารณะ</div></div>
    </div>
    <figure class="h-anniversary-figure" data-animate>
      <div class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Facade_of_the_Vintage_Camera_Museum_20170820.jpg/1280px-Facade_of_the_Vintage_Camera_Museum_20170820.jpg" alt="หน้าร้านพิพิธภัณฑ์กล้อง vintage" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Facade_of_the_Vintage_Camera_Museum_20170820.jpg" target="_blank" rel="noopener">ภาพ: RAMANATHANSOLAI / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></div>
    </figure>
  </div>
  ${foot("ตัวเลขแห่งการส่งต่อ · แปดสิบปี สี่รุ่น", "08")}
</section>

<section class="slide" data-n="09">
  ${head("9", "บัญชีเหตุการณ์", "หลักฐานจากหอจดหมายเหตุ")}
  <div class="content">
    <div class="h-ledger-head">
      <h2 lang="th" data-animate>เหตุการณ์สำคัญที่ทำให้<br>ร้านยังเดินต่อได้</h2>
      <p data-animate>บันทึกจากสมุดทะเบียนตัวอย่างของบูรพาภาพถ่าย · ไม่ใช่ข้อมูลองค์กรจริง</p>
    </div>
    <div class="h-ledger-wrap" data-animate>
      <table class="mini-table">
        <thead><tr><th>ปี พ.ศ.</th><th>เหตุการณ์</th><th>หลักฐานในคลัง</th><th>สถานะ</th></tr></thead>
        <tbody>
          <tr><td>2489</td><td><strong>เปิดร้านซ่อมกล้อง</strong><br>ตึกแถวหนึ่งห้อง</td><td>ป้ายร้านและเครื่องมือชุดแรก</td><td><span class="status">ขึ้นทะเบียน</span></td></tr>
          <tr><td>2512</td><td><strong>เพิ่มห้องมืด</strong><br>บริการอัดภาพขาวดำ</td><td>ถาดน้ำยาและสมุดรับงาน</td><td><span class="status">ขึ้นทะเบียน</span></td></tr>
          <tr><td>2535</td><td><strong>ขยายงานภาพสี</strong><br>เริ่มจัดซองแบบถาวร</td><td>ตัวอย่างซองและเลขทะเบียน</td><td><span class="status warn">รอตรวจสภาพ</span></td></tr>
          <tr><td>2558</td><td><strong>เริ่มสแกนเนกาตีฟ</strong><br>เก็บคู่กับต้นฉบับ</td><td>ดิสก์สำรองรุ่นแรก</td><td><span class="status">ขึ้นทะเบียน</span></td></tr>
          <tr><td>2569</td><td><strong>เปิดหอแสดงภาพ</strong><br>ให้คนรุ่นใหม่เข้าถึง</td><td>แคตตาล็อกดิจิทัลชุดเปิด</td><td><span class="status bad">กำลังจัดแสดง</span></td></tr>
        </tbody>
      </table>
      <div class="h-table-note">สีเขียวหมายถึงขึ้นทะเบียนครบ · สีเหลืองหมายถึงรอตรวจสภาพ · สีแดงหมายถึงอยู่ในระหว่างการจัดแสดง</div>
    </div>
  </div>
  ${foot("บัญชีเหตุการณ์ · หลักฐานจากหอจดหมายเหตุ", "09")}
</section>

<section class="slide" data-n="10">
  ${head("10", "เข้าชม", "แผนที่และเวลาติดต่อ")}
  <div class="content h-closing">
    <div>
      <div class="eyebrow" data-animate>Visit the archive · เข้าชมคลังภาพ</div>
      <h2 lang="th" data-animate>แปดสิบปีไม่ใช่จุดสิ้นสุด<br>แต่คือจุดที่เรื่องเล่าถูกส่งต่อ</h2>
      <p class="lead" data-animate>คลังภาพเปิดให้ผู้ที่สนใจค้นคว้าเรื่องราวครอบครัวและประวัติเมือง โดยต้องจองล่วงหน้าเพื่อรักษาสภาพวัตถุ</p>
      <div class="h-visit" data-animate>
        <span><span class="ph-icon" data-phosphor-icon="map-pin" data-phosphor-weight="regular" aria-hidden="true"></span>หอแสดงภาพบูรพา · ชั้น 2 ถนนมหาไชย ตัวอย่าง</span>
        <span><span class="ph-icon" data-phosphor-icon="clock" data-phosphor-weight="regular" aria-hidden="true"></span>อังคาร—อาทิตย์ 10:00—18:00 · ปิดวันจันทร์</span>
        <span><span class="ph-icon" data-phosphor-icon="ticket" data-phosphor-weight="regular" aria-hidden="true"></span>เข้าชมนัดหมายล่วงหน้า · โทร 0 2000 0800</span>
      </div>
    </div>
    <div class="h-closing-photo" data-animate>
      <div class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Facade_of_the_Vintage_Camera_Museum_20170820.jpg/1280px-Facade_of_the_Vintage_Camera_Museum_20170820.jpg" alt="อาคารพิพิธภัณฑ์กล้องเก่า" loading="lazy" decoding="async"><span class="h-archive-note">BPH—EXHIBIT 2026</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Facade_of_the_Vintage_Camera_Museum_20170820.jpg" target="_blank" rel="noopener">ภาพ: RAMANATHANSOLAI / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></div>
      <div class="h-closing-stamp">${seal('80')}</div>
    </div>
  </div>
  ${foot("หอแสดงภาพบูรพา · นัดหมายล่วงหน้า", "10")}
</section>
`,
};
