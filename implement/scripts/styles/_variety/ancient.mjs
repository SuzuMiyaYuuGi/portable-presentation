// Ancient Relic upgrade: a visitor-and-student exhibition on Dvaravati culture.
// Carved sandstone frames, mineral pigments, archaeological maps, object labels and zoom-through pacing.
const S = '[data-style="ancient"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>พิพิธภัณฑ์ตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · นิทรรศการชั่วคราว</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;

export default {
  id: "ancient",
  extends: true,
  category: "education",
  register: "storytelling",
  transition: "zoom",
  routing: {
    useWhen: "A museum exhibition or classroom story introduces an ancient civilisation through places, objects, evidence and careful labels",
    fonts: "Marcellus EN · Noto Serif Thai TH",
    grammar: "carved stone frames, mineral ochre and teal, archaeological maps, catalogue labels, reliquary gold, zoom-through pace",
    avoid: "fake treasure maps, unreadable runes, muddy brown everywhere, unlabelled reproductions or invented inscriptions",
  },
  credits: "Openverse/Wikimedia Commons — Ninaras (CC BY 4.0); Ak524 (CC BY-SA 4.0); Disthan (CC BY-SA 4.0); Hiart (CC0 1.0)",
  css: String.raw`
html${S}{
  --a1:#b4762d;--a2:#21445a;--a3:#7d3028;--bg0:#cbb98e;--bg1:#dbcaa1;--ink:#2e281d;--muted:#3c3324;--line:rgba(46,40,29,.45);--glass:#dbcaa1;--soft:#b8a476;--slide-bg:#d7c69e;--media-r:1px;--person-r:1px;--on-a1:#fff8e8;--th-ink:#f1e2bd;
  --stone:#d7c69e;--stone-light:#e4d6b4;--stone-dark:#a28a5e;--teal:#21445a;--ochre:#b4762d;--rust:#6f251f;--ink-dark:#2e281d;--gold:#c89b56;
  --sans:"Marcellus","Noto Serif Thai","Th Sarabun New",serif;--display:"Marcellus","Noto Serif Thai","Th Sarabun New",serif;
}
html${S} body{--muted:#3c3324}
${S} .bg{background:
  radial-gradient(circle at 82% 17%,rgba(180,118,45,.28),transparent 31%),
  radial-gradient(circle at 9% 86%,rgba(33,68,90,.21),transparent 38%),
  linear-gradient(145deg,#c2ae81,#ddcda8 56%,#c6b180)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 62px 24px;background:
  radial-gradient(circle at 88% 20%,rgba(125,48,40,.09),transparent 29%),
  repeating-linear-gradient(90deg,rgba(46,40,29,.025) 0 2px,transparent 2px 17px),
  linear-gradient(180deg,#e4d6b4,#d3c196)}
${S} .slide::before{inset:14px 20px;height:auto;border:7px double rgba(89,69,36,.48);background:
  linear-gradient(45deg,transparent 0 14px,rgba(180,118,45,.8) 14px 15px,transparent 15px) left top/38px 38px no-repeat,
  linear-gradient(-45deg,transparent 0 14px,rgba(180,118,45,.8) 14px 15px,transparent 15px) right top/38px 38px no-repeat,
  linear-gradient(135deg,transparent 0 14px,rgba(125,48,40,.75) 14px 15px,transparent 15px) left bottom/38px 38px no-repeat,
  linear-gradient(-135deg,transparent 0 14px,rgba(125,48,40,.75) 14px 15px,transparent 15px) right bottom/38px 38px no-repeat;opacity:1;pointer-events:none}
${S} .slide::after{top:44%;right:50px;bottom:auto;font-family:var(--display);font-size:min(200px,22vh);color:rgba(33,68,90,.06);-webkit-text-stroke:0;opacity:1;letter-spacing:-.05em}
${S} .header{border-bottom:1px solid rgba(89,69,36,.45);padding-bottom:9px;position:relative}
${S} .header::after{content:"DVĀRAVATĪ · VISITOR EDITION";position:absolute;left:0;bottom:-17px;font-size:10px;letter-spacing:.18em;color:var(--ochre)}
${S} .mark{border-radius:50%;background:var(--teal);color:var(--stone);border:4px double var(--ochre);box-shadow:0 5px 0 rgba(46,40,29,.18);font-family:var(--display)}
${S} .brand-text strong{font-size:17px;color:var(--ink-dark)}
${S} .brand-text span{font-size:13.5px;text-transform:none;letter-spacing:.05em;color:var(--muted)}
${S} .kicker{font-size:13.5px;text-transform:none;letter-spacing:.05em;color:var(--muted)}
${S} .kicker b{color:var(--rust)}
${S} .footer{border-top:1px solid rgba(89,69,36,.45);padding-top:7px;font-size:13.5px;color:var(--muted)}
html${S} .footer span{font-size:13.5px!important}
${S} h1,${S} h2,${S} h3,${S} .quote{font-family:var(--display);color:var(--ink-dark)}
${S} h1{font-size:clamp(44px,5.3vw,72px);line-height:1.27;letter-spacing:-.015em}
${S} h2{font-size:clamp(31px,3.55vw,47px);line-height:1.3;letter-spacing:-.01em}
${S} h3{font-size:19px;line-height:1.42}
${S} p,${S} li{font-size:15.5px;line-height:1.7;color:var(--muted)}
${S} .lead{font-size:clamp(17px,1.6vw,21px);line-height:1.68;color:#443b2d}
${S} .eyebrow{background:none;color:var(--rust);-webkit-text-fill-color:currentColor;font-size:13.5px;letter-spacing:.11em;font-weight:600}
${S} .eyebrow::before{width:28px;height:2px;background:linear-gradient(90deg,var(--ochre),transparent);margin-right:9px}
${S} .content{padding-top:21px;justify-content:center}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table{background:linear-gradient(145deg,rgba(226,212,176,.96),rgba(196,174,131,.94));border:1px solid #7f6a43;box-shadow:5px 8px 0 rgba(46,40,29,.12),inset 0 0 0 5px rgba(234,222,189,.36);border-radius:1px;backdrop-filter:none}
${S} .card{position:relative;padding:21px 22px;overflow:hidden}
${S} .card::before{content:"";position:absolute;left:7px;top:7px;bottom:7px;width:3px;background:linear-gradient(var(--ochre),var(--rust));opacity:.75}
${S} .card::after{content:"";position:absolute;right:-30px;bottom:-30px;width:92px;height:92px;border:1px solid rgba(33,68,90,.22);border-radius:50%}
${S} .tag,${S} .pill,${S} .tabs [role=tab]{border-radius:1px;background:rgba(219,202,161,.7);color:var(--ink-dark);border:1px solid #7f6a43;backdrop-filter:none;font-size:13.5px}
${S} .big-number,${S} .spot-num,${S} .banner .num,${S} .quote::before{background:none;color:var(--rust);-webkit-text-fill-color:currentColor;animation:none;font-family:var(--display)}
${S} .mini-table{overflow:hidden}
${S} .mini-table th{background:var(--teal);color:#f1e2bd;text-transform:uppercase;letter-spacing:.07em;font-size:12.5px}
${S} .mini-table td{color:var(--muted);border-bottom-color:rgba(46,40,29,.22);font-size:15px}
${S} .mini-table tr:nth-child(even) td{background:rgba(180,118,45,.09)}
${S} .fill{background:linear-gradient(90deg,var(--ochre),var(--rust))}
${S} .bar:nth-child(2n) .fill{background:var(--teal)}
${S} .ring::before{background:var(--stone)}
${S} .timeline::before{background:linear-gradient(90deg,var(--ochre),var(--rust))}
${S} .timeline li::before{background:var(--stone);border-color:var(--rust);box-shadow:0 0 0 5px rgba(180,118,45,.16)}
${S} .timeline time{color:var(--rust);font-size:21px}
${S} .timeline strong{font-size:17px;color:var(--ink-dark)}
${S} .timeline span{font-size:13.5px;line-height:1.55;color:var(--muted)}
${S} .media{border-radius:1px;border:1px solid #7f6a43;box-shadow:8px 10px 0 rgba(33,68,90,.15),inset 0 0 0 5px rgba(239,227,197,.4);background:linear-gradient(145deg,#ad9668,#6f5b3a)}
${S} .media::after{content:"";position:absolute;inset:7px;border:1px solid rgba(255,244,214,.47);pointer-events:none}
${S} .media img{filter:saturate(.92) contrast(1.02)}
${S} .credit{left:9px;bottom:8px;border-radius:1px;background:rgba(30,33,29,.85);font-size:13.5px;line-height:1.35;color:#fff}
${S} .quote{font-size:clamp(28px,3.2vw,44px);line-height:1.5;font-weight:600}
${S} .quote::before{font-size:84px;margin-bottom:12px;color:var(--ochre)}
${S} .slide.active [data-animate]{animation-name:anRelief}
${S} .slide.active [data-words] .w{animation-name:anGlyph}
@keyframes anRelief{from{opacity:0;transform:translateY(12px) scale(.985);clip-path:inset(12% 0 0 0);filter:sepia(.55)}to{opacity:1;transform:none;clip-path:inset(-.45em);filter:none}}
@keyframes anGlyph{from{opacity:0;transform:translateY(.34em) scale(.97);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
/* cover */
${S} .s-cover{--hdr-ink:#fff4dd;--hdr-muted:#ead9bb;--hdr-accent:#e1b46b;--cover-ink:#fff8e8;--cover-muted:#efe1c8;--scrim:linear-gradient(90deg,rgba(17,26,31,.92) 0%,rgba(17,26,31,.73) 44%,rgba(17,26,31,.15) 82%),linear-gradient(0deg,rgba(33,68,90,.45),transparent 38%)}
${S} .s-cover .cover-media img{filter:saturate(.88) contrast(1.08)}
${S} .s-cover::before{inset:20px;border:1px solid rgba(235,221,189,.35);background:
  linear-gradient(45deg,transparent 0 16px,rgba(180,118,45,.9) 16px 17px,transparent 17px) left top/44px 44px no-repeat,
  linear-gradient(-45deg,transparent 0 16px,rgba(180,118,45,.9) 16px 17px,transparent 17px) right top/44px 44px no-repeat,
  linear-gradient(135deg,transparent 0 16px,rgba(235,221,189,.65) 16px 17px,transparent 17px) left bottom/44px 44px no-repeat,
  linear-gradient(-135deg,transparent 0 16px,rgba(235,221,189,.65) 16px 17px,transparent 17px) right bottom/44px 44px no-repeat;opacity:1}
${S} .s-cover::after{display:none}
${S} .s-cover .header{border-bottom-color:rgba(235,221,189,.45);background:linear-gradient(90deg,rgba(17,26,31,.9),rgba(17,26,31,.55));padding:8px 12px 9px;margin:-8px -12px 0}
html${S} .s-cover .kicker{color:#fff4dd!important;background:rgba(17,26,31,.84)!important;padding:4px 8px!important}
html${S} .s-cover .kicker b{color:#e1b46b!important}
${S} .s-cover .header::after{color:rgba(235,221,189,.7)}
${S} .s-cover .brand-text strong,${S} .s-cover .brand-text span,${S} .s-cover .footer{color:#f7ead2}
${S} .s-cover .footer{border-top-color:rgba(235,221,189,.38);background:rgba(17,26,31,.74);padding:7px 10px;margin:0 -10px -7px}
html${S} .s-cover .footer span{color:#f7ead2!important;background:none!important}
${S} .s-cover .mark{background:#eadcbe;color:var(--teal);border-color:var(--ochre);box-shadow:4px 4px 0 var(--rust)}
${S} .s-cover h1,${S} .s-cover h2{color:#fff8e8}
${S} .s-cover .content{max-width:min(760px,63vw)}
${S} .an-cover{display:flex;flex-direction:column;justify-content:center;gap:17px}
${S} .an-cover-ribbon{display:inline-flex;align-items:center;gap:10px;width:max-content;max-width:100%;padding:7px 11px;border:1px solid rgba(235,221,189,.5);background:rgba(33,68,90,.55);font-size:13.5px;letter-spacing:.12em;text-transform:uppercase;color:#f4e6cc}
${S} .an-cover-ribbon::before{content:"";width:26px;height:1px;background:#e1b46b}
${S} .an-cover h1{max-width:720px}
${S} .an-cover .lead{max-width:650px;color:#f1e2c9}
${S} .an-cover-meta{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:700px;border-top:1px solid rgba(235,221,189,.5);padding-top:12px}
${S} .an-cover-meta strong{display:block;font-size:13.5px;letter-spacing:.08em;color:#e1b46b;margin-bottom:3px}
${S} .an-cover-meta span{display:block;font-size:13.5px;line-height:1.55;color:#f1e2c9}
${S} .an-cover-credit{right:24px;top:112px;bottom:auto;left:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#07111f!important;color:#fff!important;border:1px solid rgba(255,255,255,.42);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.32)}
/* chapter poster */
${S} .an-chapter{display:grid;grid-template-columns:minmax(0,.9fr) minmax(280px,1.1fr);gap:38px;align-items:center}
${S} .an-chapter-copy{padding-left:24px;border-left:7px double var(--ochre)}
${S} .an-chapter h2{font-size:clamp(36px,4.5vw,60px);max-width:640px}
${S} .an-chapter .lead{max-width:620px;margin-top:14px}
${S} .an-period{display:flex;align-items:flex-end;gap:20px;margin-top:20px;padding-top:12px;border-top:1px solid rgba(89,69,36,.4)}
${S} .an-period b{font-family:var(--display);font-size:clamp(48px,5vw,64px);line-height:1.25;color:var(--rust);letter-spacing:-.03em}
${S} .an-period span{max-width:250px;padding-bottom:10px;font-size:13.5px!important;line-height:1.55;color:var(--muted)}
${S} .an-plaque{position:relative;min-height:350px;display:grid;place-items:center;background:
  radial-gradient(circle at 50% 45%,rgba(235,221,189,.35),transparent 33%),
  linear-gradient(135deg,#304d5e,#1a303f);border:1px solid #7f6a43;box-shadow:12px 14px 0 rgba(46,40,29,.14),inset 0 0 0 8px rgba(235,221,189,.08);overflow:hidden}
${S} .an-plaque::before{content:"ทวารวดี";position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-size:min(15vw,170px);color:rgba(235,221,189,.08);letter-spacing:.05em;transform:rotate(-8deg)}
${S} .an-plaque::after{content:"";position:absolute;inset:14px;border:1px solid rgba(225,180,107,.45);clip-path:polygon(0 0,88% 0,100% 12%,100% 100%,12% 100%,0 88%)}
${S} .an-relief-wheel{position:relative;z-index:2;width:230px;height:230px;border-radius:50%;border:2px solid rgba(225,180,107,.75);box-shadow:0 0 0 12px rgba(225,180,107,.08),0 0 0 24px rgba(235,221,189,.05);display:grid;place-items:center}
${S} .an-relief-wheel svg{width:100%;height:100%;color:#e1b46b}
${S} .an-relief-caption{position:absolute;left:26px;bottom:24px;z-index:4;font-size:13.5px;letter-spacing:.05em;color:#fff4dd;background:rgba(17,26,31,.86);padding:6px 8px;max-width:285px;line-height:1.5}
/* map hotspots */
${S} .an-map{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(260px,.72fr);gap:30px;align-items:center}
${S} .an-map-shell{position:relative;padding:12px;background:linear-gradient(145deg,#e9dbb9,#c9b68b);border:1px solid #7f6a43;box-shadow:9px 11px 0 rgba(33,68,90,.14)}
${S} .an-map-shell::before{content:"MAP 01 · SYMBOLIC";position:absolute;right:15px;top:-12px;background:var(--teal);color:#f1e2bd;padding:4px 8px;font-size:10px;letter-spacing:.14em}
${S} .an-map .hotspots{height:min(44vh,355px);border-radius:1px;overflow:visible;background:
  radial-gradient(ellipse at 40% 43%,rgba(235,221,189,.28),transparent 22%),
  repeating-linear-gradient(25deg,rgba(33,68,90,.05) 0 1px,transparent 1px 22px),#cbb98f;border:1px solid rgba(46,40,29,.38)}
${S} .an-map .hotspots>svg{width:100%;height:100%;display:block}
${S} .an-map .hotspot{background:var(--rust);border:2px solid #f4e6cc;box-shadow:0 4px 0 rgba(46,40,29,.25);font-family:var(--display);font-size:13.5px;line-height:1.35!important}
${S} .an-map .hs-pop{border-radius:1px;background:#e9dbb9;border:1px solid #7f6a43;box-shadow:8px 9px 0 rgba(33,68,90,.16)}
${S} .an-map .hs-pop h3{font-size:16px;color:var(--rust)}
${S} .an-map .hs-pop p{font-size:15px;line-height:1.55}
${S} .an-map-copy h2{max-width:530px}
${S} .an-map-copy .lead{margin-top:12px}
${S} .an-site-list{list-style:none;margin:15px 0 0;padding:0;display:grid;gap:6px}
${S} .an-site-list li{display:block;border-top:1px solid rgba(46,40,29,.2);padding-top:6px;font-size:15px;line-height:1.55}
${S} .an-site-list b{color:var(--rust)}
${S} .an-map-note{font-size:15.5px;line-height:1.55;color:#43331f;margin-top:10px}
/* timeline */
${S} .an-time{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:38px;align-items:center}
${S} .an-time h2{max-width:450px}
${S} .an-time .lead{max-width:440px;margin-top:12px}
${S} .an-time-mark{display:flex;align-items:center;gap:12px;margin-top:18px;padding-top:12px;border-top:1px solid rgba(89,69,36,.35);font-size:13.5px;color:var(--muted)}
${S} .an-time-mark .ph-icon{width:30px;height:30px;color:var(--rust);flex:none}
${S} .an-time .timeline{padding-top:34px}
/* artefact hotspots */
${S} .an-object{display:grid;grid-template-columns:minmax(310px,.86fr) minmax(0,1.14fr);gap:34px;align-items:center}
${S} .an-object-visual{padding:10px;background:linear-gradient(145deg,#e9dbb9,#c7b181);border:1px solid #7f6a43;box-shadow:10px 12px 0 rgba(125,48,40,.13)}
${S} .an-object .hotspots{height:min(47vh,380px);border-radius:1px;overflow:visible;background:linear-gradient(160deg,#b9a477,#7f6a43);border:1px solid rgba(46,40,29,.4)}
${S} .an-object .hotspots>img{width:100%;height:100%;object-fit:cover;filter:saturate(.9) contrast(1.03)}
${S} .an-object .credit{left:auto;right:9px;top:9px;bottom:auto}
${S} .an-object .hotspot{background:var(--rust);border:2px solid #f4e6cc;box-shadow:0 4px 0 rgba(46,40,29,.26);font-family:var(--display);font-size:13.5px;line-height:1.35!important}
${S} .an-object .hotspot::after{border-color:var(--ochre)}
${S} .an-object .hotspot .hs-no{display:block;font:inherit;line-height:1;color:inherit}
${S} .an-object .hs-pop{border-radius:1px;background:#e9dbb9;border:1px solid #7f6a43;box-shadow:8px 9px 0 rgba(33,68,90,.16)}
${S} .an-object .hs-pop h3{font-size:16px;color:var(--rust)}
${S} .an-object .hs-pop p{font-size:15px;line-height:1.55}
${S} .an-object-copy h2{max-width:560px}
${S} .an-object-copy .lead{margin-top:11px}
${S} .an-label-list{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:7px}
${S} .an-label-list li{padding:7px 9px;border-top:1px solid rgba(46,40,29,.22);font-size:15px;line-height:1.45;color:var(--muted)}
${S} .an-label-list b{display:block;color:var(--rust);font-size:13.5px}
${S} .an-object-hint{font-size:15.5px;line-height:1.55;color:#41351f;margin-top:11px}
${S} .status{color:#183627;-webkit-text-fill-color:currentColor}
${S} .status.warn{color:#4d3510}
${S} .status.bad{color:#5b1e1a}
${S} .an-table-wrap .mini-table td{color:#2f281d}
/* flip */
${S} .an-flip-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:14px}
${S} .an-flip-head h2{margin:0;max-width:760px}
${S} .an-flip-head p{max-width:300px;border-right:2px solid var(--ochre);padding-right:12px;font-size:15px;line-height:1.55;text-align:right}
${S} .an-flips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
${S} .an-flip{min-height:270px}
${S} .an-flip .flip-front,${S} .an-flip .flip-back{height:100%;padding:22px;border:1px solid #7f6a43;background:linear-gradient(145deg,#e8d9b7,#cdb98f);box-shadow:6px 8px 0 rgba(46,40,29,.12),inset 0 0 0 5px rgba(237,225,195,.38);display:flex;flex-direction:column;justify-content:center;visibility:hidden}
${S} .an-flip .flip-front{visibility:visible}
${S} .an-flip.flipped .flip-front{visibility:hidden}
${S} .an-flip.flipped .flip-back{visibility:visible}
${S} .an-flip .flip-back{background:linear-gradient(145deg,#29495b,#1b323f);color:#f1e2bd}
${S} .an-flip .flip-back h3{color:#f1e2bd}
${S} .an-flip .flip-back p{color:#dfcfad}
${S} .an-flip .an-fact-tag{font-size:13.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--rust);margin-bottom:12px}
${S} .an-flip .flip-back .an-fact-tag{color:#f0c986}
${S} .an-flip h3{font-size:22px;line-height:1.45;max-width:250px}
${S} .an-flip p{font-size:15px;line-height:1.6;margin-top:10px}
${S} .an-flip .flip-hint{margin-top:auto;padding-top:14px;font-size:15px;line-height:1.45;color:#43331f}
${S} .an-flip .flip-back .flip-hint{color:#f0c986}
/* mosaic */
${S} .an-mosaic-head{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:26px;align-items:end;margin-bottom:13px}
${S} .an-mosaic-head h2{margin:0;font-size:clamp(31px,3.55vw,47px)}
${S} .an-mosaic-head p{padding-left:14px;border-left:2px solid var(--ochre);font-size:15px;line-height:1.55;color:var(--muted)}
${S} .an-mosaic{height:min(48vh,410px);gap:9px}
${S} .an-mosaic .media{box-shadow:5px 7px 0 rgba(33,68,90,.14);border-color:#7f6a43}
${S} .an-mosaic .media:nth-child(2){transform:translateY(7px)}
${S} .an-mosaic .media:nth-child(4){transform:translateY(-5px)}
${S} .an-cat{position:absolute;left:9px;top:9px;z-index:3;background:rgba(33,68,90,.9);color:#f1e2bd;padding:4px 7px;font-size:13.5px;letter-spacing:.07em}
/* table */
${S} .an-table-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:13px}
${S} .an-table-head h2{margin:0;max-width:760px}
${S} .an-table-head p{max-width:300px;border-right:2px solid var(--ochre);padding-right:12px;font-size:15px;line-height:1.55;text-align:right}
${S} .an-table-wrap{padding:12px;background:linear-gradient(145deg,#e9dbb9,#cbb88d);border:1px solid #7f6a43;box-shadow:8px 10px 0 rgba(46,40,29,.12)}
${S} .an-table-wrap .mini-table{box-shadow:none}
${S} .an-table-note{margin-top:9px;font-size:13.5px;line-height:1.5;color:var(--muted)}
/* inscription quote */
${S} .an-inscription{display:grid;grid-template-columns:minmax(290px,.78fr) minmax(0,1.22fr);gap:38px;align-items:center}
${S} .an-stone{position:relative;min-height:380px;display:grid;place-items:center;background:
  radial-gradient(circle at 52% 40%,rgba(235,221,189,.28),transparent 38%),
  linear-gradient(145deg,#9b855c,#665334);border:1px solid #4f432b;box-shadow:12px 14px 0 rgba(46,40,29,.15),inset 0 0 0 8px rgba(235,221,189,.11);overflow:hidden}
${S} .an-stone::after{content:"";position:absolute;inset:15px;border:1px solid rgba(235,221,189,.26)}
${S} .an-stone-glyph{font-family:var(--display);font-size:138px;line-height:1;color:rgba(241,226,189,.18);transform:rotate(-7deg)}
${S} .an-stone-label{position:absolute;left:24px;bottom:22px;color:#fff0cf;background:rgba(46,40,29,.78);padding:5px 8px;font-size:13.5px;letter-spacing:.05em;max-width:250px;line-height:1.5}
${S} .an-quote-copy{padding-left:26px;border-left:1px solid rgba(89,69,36,.4)}
${S} .an-quote-copy .quote{max-width:760px}
${S} .an-source{margin-top:18px;padding-top:12px;border-top:1px solid rgba(89,69,36,.35);font-size:15.5px;line-height:1.6;color:var(--muted)}
${S} .an-source strong{color:var(--rust)}
/* closing */
${S} .an-closing{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(310px,.98fr);gap:38px;align-items:center}
${S} .an-closing h2{max-width:600px}
${S} .an-closing .lead{margin-top:13px;max-width:600px}
${S} .an-visit{display:grid;gap:8px;margin-top:17px;padding-top:12px;border-top:1px solid rgba(89,69,36,.38);font-size:13.5px;color:var(--muted)}
${S} .an-visit span{display:flex;gap:10px;align-items:flex-start}
${S} .an-visit .ph-icon{width:20px;height:20px;color:var(--rust);flex:none;margin-top:2px}
${S} .an-closing-photo{position:relative;padding:10px;background:linear-gradient(145deg,#e9dbb9,#c9b58b);border:1px solid #7f6a43;box-shadow:11px 13px 0 rgba(33,68,90,.14)}
${S} .an-closing-photo .media{--ar:4/5;height:min(49vh,400px)}
${S} .an-closing-tag{position:absolute;left:18px;top:18px;z-index:4;background:rgba(33,68,90,.88);color:#f1e2bd;padding:5px 9px;font-size:13.5px;letter-spacing:.07em}
@media(max-width:1000px){
  ${S} .an-chapter,${S} .an-map,${S} .an-time,${S} .an-object,${S} .an-inscription,${S} .an-closing{grid-template-columns:1fr}
  ${S} .an-plaque{min-height:340px}
  ${S} .an-mosaic{height:auto}
  ${S} .an-closing-photo .media{height:330px}
}
@media(max-width:720px){
  ${S} .slide{padding:27px 22px 22px;background:linear-gradient(180deg,#e5d7b6,#d2c094)}
  ${S} .slide::before{inset:9px 11px;border-width:5px}
  ${S} .header{height:auto}
  ${S} .header::after{display:none}
  ${S} .content{padding-top:18px}
  ${S} .s-cover .cover-media::after{background:linear-gradient(180deg,rgba(17,26,31,.74),rgba(17,26,31,.93))!important}
  ${S} .s-cover .content{max-width:none;padding:20px 16px;background:linear-gradient(180deg,rgba(17,26,31,.16),rgba(17,26,31,.54))}
  ${S} .s-cover :is(h1,h2,.lead,.eyebrow,.footer span,.an-cover-meta span){color:#fff4dd!important}
  ${S} .s-cover .footer span{background:none!important}
  ${S} .an-table-note{color:#3f372e}
  ${S} .an-cover-meta{grid-template-columns:1fr}
  ${S} .an-chapter-copy{padding-left:16px;border-left-width:5px}
  ${S} .an-plaque{min-height:280px}
  ${S} .an-relief-wheel{width:180px;height:180px}
  ${S} .an-mosaic-head{grid-template-columns:1fr}
  ${S} .an-flips{grid-template-columns:1fr!important}
  ${S} .an-flip{min-height:230px}
  ${S} .an-object .hotspots,.an-map .hotspots{height:290px}
  ${S} .an-label-list{grid-template-columns:1fr}
  ${S} .an-table-head,.an-flip-head{align-items:flex-start}
  ${S} .an-table-head p,.an-flip-head p{text-align:left;border-right:0;border-left:2px solid var(--ochre);padding-left:10px;padding-right:0}
  ${S} .an-closing-photo .media{height:300px}
  ${S} .an-mosaic .media:nth-child(2),${S} .an-mosaic .media:nth-child(4){transform:none}
  ${S} .an-cover-credit{display:block;right:14px;top:90px;bottom:auto;left:auto;max-width:calc(100% - 28px)}
  ${S} .an-object .credit{display:block;left:auto;right:8px;top:8px;bottom:auto;width:max-content;max-width:calc(100% - 16px);font-size:12.5px;line-height:1.3;white-space:normal;text-align:left;z-index:6}
  ${S} .an-object .hotspot[style*="--y:19%"]{--y:27%!important}
}
@media print{${S} .slide::before,${S} .media,.an-stone{print-color-adjust:exact;-webkit-print-color-adjust:exact}${S} .an-flip .flip-back{visibility:visible!important}${S} .an-flip .flip-front{visibility:hidden!important}}
`.replace(/\n\s*/g,""),
  slides: String.raw`
<section class="slide s-cover active" data-n="01">
  <div class="cover-media"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Si_Chum_in_Sukhothai_Historical_Park_05.jpg?width=1920" alt="พระพุทธรูปขนาดใหญ่ในวัดศรีชุม จังหวัดสุโขทัย" fetchpriority="high" decoding="async"></div>
  ${head("1", "นิทรรศการ", "ทวารวดีและรากวัฒนธรรม")}
  <div class="content an-cover">
    <div class="an-cover-ribbon" data-animate>DVĀRAVATĪ · VISITOR EDITION</div>
    <div class="eyebrow" data-animate>นิทรรศการชั่วคราว · สำหรับผู้เข้าชมและนักเรียน</div>
    <h1 lang="th" data-words>ทวารวดี<br>เมือง ผู้คน และศรัทธา</h1>
    <p class="lead" data-animate>หิน ดินเผา และผังเมืองในลุ่มน้ำเจ้าพระยา เก็บร่องรอยของผู้คนและวัฒนธรรมที่ยังสืบทอดมาถึงวันนี้</p>
    <div class="an-cover-meta" data-animate><span><strong>ช่วงเวลา</strong>พุทธศตวรรษที่ 11–16</span><span><strong>พื้นที่</strong>ภาคกลางและลุ่มน้ำเจ้าพระยา</span></div>
  </div>
  <div class="footer"><span>ทวารวดี · นิทรรศการชั่วคราว</span><span>01 / 10</span></div>
  <span class="credit an-cover-credit"><a href="https://commons.wikimedia.org/wiki/File:Wat_Si_Chum_in_Sukhothai_Historical_Park_05.jpg" target="_blank" rel="noopener">ภาพ: Ninaras / Wikimedia Commons (CC BY 4.0)</a></span>
</section>

<section class="slide" data-n="02">
  ${head("2", "บทนำ", "อ่านเมืองจากวัตถุ")}
  <div class="content an-chapter">
    <div class="an-chapter-copy">
      <div class="eyebrow" data-animate>Chapter 01 · Before the kingdom</div>
      <h2 lang="th" data-words>ทวารวดีไม่ใช่ชื่อ<br>ของเมืองเดียว แต่คือเครือข่ายของผู้คน</h2>
      <p class="lead" data-animate>หลักฐานโบราณคดีเผยให้เห็นชุมชนที่มีภาษา ศิลปะ และความเชื่อร่วมกัน การค้าและศรัทธาเชื่อมเมืองเหล่านี้เข้าหากัน</p>
      <div class="an-period" data-animate><b>11–16</b><span>พุทธศตวรรษ · ช่วงเวลาที่หลักฐานหลายสายทำให้เรามองเห็นวัฒนธรรมร่วมได้ชัดขึ้น</span></div>
    </div>
    <div class="an-plaque" data-animate>
      <div class="an-relief-wheel" aria-hidden="true">
        <svg viewBox="0 0 240 240"><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="120" cy="120" r="84"/><circle cx="120" cy="120" r="48"/><path d="M120 36V204M36 120H204M61 61L179 179M61 179L179 61"/><circle cx="120" cy="120" r="12" fill="currentColor" stroke="none"/></g></svg>
      </div>
      <div class="an-relief-caption">วงล้อธรรมจักร · สัญลักษณ์ที่พบบ่อยในศิลปะทวารวดี<br>(ภาพวาดเชิงสัญลักษณ์)</div>
    </div>
  </div>
  ${foot("บทนำ · อ่านเมืองจากวัตถุ", "02")}
</section>

<section class="slide" data-n="03">
  ${head("3", "แผนที่", "เมืองและเส้นทาง")}
  <div class="content an-map">
    <div class="an-map-shell" data-animate>
      <div class="hotspots">
        <svg viewBox="0 0 620 390" role="img" aria-label="แผนผังเชิงสัญลักษณ์ของพื้นที่วัฒนธรรมทวารวดี">
          <defs><linearGradient id="anLand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6d7b1"/><stop offset="1" stop-color="#b9a172"/></linearGradient></defs>
          <path d="M54 86 C152 51 243 82 327 64 C429 40 512 80 574 145 C536 223 509 296 413 329 C314 365 203 312 122 279 C73 259 53 205 42 156 Z" fill="url(#anLand)" stroke="#7f6a43" stroke-width="2"/>
          <path d="M327 83 C293 148 277 214 300 306 M238 101 C253 169 221 251 222 295 M411 102 C385 172 406 252 393 305" fill="none" stroke="#21445a" stroke-width="4" opacity=".38"/>
          <path d="M184 172 C273 144 379 154 485 209 M159 238 C252 218 347 241 459 272" fill="none" stroke="#7d3028" stroke-width="2" stroke-dasharray="6 7" opacity=".48"/>
          <text x="41" y="366" font-family="Marcellus,Noto Serif Thai,serif" font-size="13" fill="#5d513c">แผนผังไม่แสดงพรมแดนหรือระยะทางจริง</text>
        </svg>
        <button class="hotspot" style="--x:41%;--y:48%" aria-controls="an-hs1">1</button>
        <div class="hs-pop" id="an-hs1" style="--x:41%;--y:48%" hidden><h3>เมืองนครปฐม</h3><p>พื้นที่สำคัญของทวารวดีตอนกลาง พบหลักฐานศาสนสถานและงานประติมากรรมหลายชุด</p></div>
        <button class="hotspot" style="--x:58%;--y:36%" aria-controls="an-hs2">2</button>
        <div class="hs-pop left" id="an-hs2" style="--x:58%;--y:36%" hidden><h3>เมืองอู่ทอง</h3><p>เมืองโบราณในลุ่มน้ำท่าจีน มีหลักฐานการตั้งถิ่นฐานและศิลปะร่วมสมัยทวารวดี</p></div>
        <button class="hotspot" style="--x:67%;--y:63%" aria-controls="an-hs3">3</button>
        <div class="hs-pop left" id="an-hs3" style="--x:67%;--y:63%" hidden><h3>เมืองศรีเทพ</h3><p>ชุมชนโบราณสำคัญที่เชื่อมเส้นทางวัฒนธรรมระหว่างพื้นที่ตอนในและลุ่มน้ำภาคกลาง</p></div>
        <button class="hotspot" style="--x:28%;--y:68%" aria-controls="an-hs4">4</button>
        <div class="hs-pop" id="an-hs4" style="--x:28%;--y:68%" hidden><h3>เมืองละโว้</h3><p>เมืองในลุ่มน้ำเจ้าพระยาที่มีลำดับการอยู่อาศัยต่อเนื่องและรับวัฒนธรรมจากหลายยุค</p></div>
      </div>
    </div>
    <div class="an-map-copy">
      <div class="eyebrow" data-animate>Map · Four entry points</div>
      <h2 lang="th" data-animate>เส้นทางหลายสาย<br>ทำให้วัฒนธรรมหนึ่งเดินได้</h2>
      <p class="lead" data-animate>กดหมายเลขบนแผนผังเพื่อดูความสำคัญของเมืองแต่ละแห่ง ข้อมูลบนแผนผังเป็นการย่อส่วนเพื่อการเรียนรู้ ไม่ใช่แผนที่ภูมิศาสตร์</p>
      <ul class="an-site-list" data-animate>
        <li><span><b>นครปฐม</b> · ศาสนสถานและประติมากรรม</span></li>
        <li><span><b>อู่ทอง</b> · เมืองและเส้นทางน้ำ</span></li>
        <li><span><b>ศรีเทพ</b> · ชุมชนและศาสนสถาน</span></li>
        <li><span><b>ละโว้</b> · การอยู่อาศัยต่อเนื่อง</span></li>
      </ul>
      <p class="an-map-note" data-animate>popover สรุปข้อมูลเพื่อการเรียนรู้ ไม่ระบุพิกัดหรือขอบเขตเมือง</p>
    </div>
  </div>
  ${foot("แผนที่ · เมืองและเส้นทาง", "03")}
</section>

<section class="slide" data-n="04">
  ${head("4", "ลำดับสมัย", "จากทวารวดีถึงปัจจุบัน")}
  <div class="content an-time">
    <div>
      <div class="eyebrow" data-animate>Timeline · Long view</div>
      <h2 lang="th" data-animate>วัฒนธรรมไม่ได้หยุด<br>เมื่อชื่อเมืองเปลี่ยน</h2>
      <p class="lead" data-animate>ช่วงเวลาต่อไปนี้เป็นกรอบกว้างเพื่อช่วยผู้เข้าชมเห็นความต่อเนื่อง ไม่ใช่เส้นแบ่งที่เกิดขึ้นพร้อมกันทั่วทั้งภูมิภาค</p>
      <div class="an-time-mark" data-animate><span class="ph-icon" data-phosphor-icon="hourglass" data-phosphor-weight="regular" aria-hidden="true"></span><span>อ่านเวลาจากซ้ายไปขวา · ใช้พุทธศตวรรษเป็นหลัก</span></div>
    </div>
    <ol class="timeline" data-animate>
      <li><time>พุทธศตวรรษ 11–16</time><strong>ทวารวดี</strong><span>เครือข่ายเมืองและวัฒนธรรมร่วมในลุ่มน้ำเจ้าพระยา</span></li>
      <li><time>พุทธศตวรรษ 18</time><strong>สุโขทัย</strong><span>ศูนย์กลางใหม่ที่ต่อยอดงานช่างและพุทธศิลป์</span></li>
      <li><time>พุทธศตวรรษ 19–23</time><strong>อยุธยา</strong><span>เมืองท่าและศูนย์กลางการค้าที่เชื่อมภูมิภาค</span></li>
      <li><time>พุทธศตวรรษ 24–ปัจจุบัน</time><strong>รัตนโกสินทร์</strong><span>การอนุรักษ์ การศึกษา และการตีความใหม่</span></li>
    </ol>
  </div>
  ${foot("ลำดับสมัย · จากทวารวดีถึงปัจจุบัน", "04")}
</section>

<section class="slide" data-n="05">
  ${head("5", "วัตถุชิ้นสำคัญ", "อ่านพระพุทธรูปอย่างมีหลักฐาน")}
  <div class="content an-object">
    <div class="an-object-visual" data-animate>
      <div class="hotspots">
        <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Buddha_image_in_Dvaravati_style.jpg?width=1280" alt="พระพุทธรูปแบบทวารวดี" loading="lazy" decoding="async">
        <span class="credit"><a href="https://commons.wikimedia.org/wiki/File:Buddha_image_in_Dvaravati_style.jpg" target="_blank" rel="noopener">ภาพ: Ak524 / Wikimedia Commons (CC BY-SA 4.0)</a></span>
        <button class="hotspot" style="--x:48%;--y:19%" aria-controls="an-obj1" aria-label="รายละเอียดจุดที่ 1"><span class="hs-no" aria-hidden="true">01</span></button>
        <div class="hs-pop" id="an-obj1" style="--x:48%;--y:19%" hidden><h3>พระเศียร</h3><p>สังเกตรูปทรงพระพักตร์ พระเกศา และเส้นขอบที่แสดงว่าช่างปรับรูปแบบจากต้นแบบอินเดียให้เป็นท้องถิ่น</p></div>
        <button class="hotspot" style="--x:56%;--y:43%" aria-controls="an-obj2" aria-label="รายละเอียดจุดที่ 2"><span class="hs-no" aria-hidden="true">02</span></button>
        <div class="hs-pop left" id="an-obj2" style="--x:56%;--y:43%" hidden><h3>พระหัตถ์</h3><p>ท่าทางของพระหัตถ์ช่วยบอกเรื่องราวหรือธรรมะที่งานชิ้นนั้นต้องการสื่อ</p></div>
        <button class="hotspot" style="--x:45%;--y:65%" aria-controls="an-obj3" aria-label="รายละเอียดจุดที่ 3"><span class="hs-no" aria-hidden="true">03</span></button>
        <div class="hs-pop left" id="an-obj3" style="--x:45%;--y:65%" hidden><h3>ชายจีวร</h3><p>เส้นจีวรที่เรียบและเป็นระเบียบเป็นลักษณะสำคัญที่ช่วยเชื่อมงานชิ้นนี้กับศิลปะทวารวดี</p></div>
        <button class="hotspot" style="--x:50%;--y:84%" aria-controls="an-obj4" aria-label="รายละเอียดจุดที่ 4"><span class="hs-no" aria-hidden="true">04</span></button>
        <div class="hs-pop left" id="an-obj4" style="--x:50%;--y:84%" hidden><h3>ฐานบัว</h3><p>ฐานและลวดลายใต้พระพุทธรูปช่วยบอกช่วงเวลาและเทคนิคของช่าง</p></div>
      </div>
    </div>
    <div class="an-object-copy">
      <div class="eyebrow" data-animate>Object study · BB—014</div>
      <h2 lang="th" data-animate>พระพุทธรูปคือหลักฐาน<br>ไม่ใช่เพียงภาพแทนศรัทธา</h2>
      <p class="lead" data-animate>กดจุดบนภาพเพื่ออ่านรายละเอียดที่นักโบราณคดีและภัณฑารักษ์ใช้สังเกต</p>
      <ul class="an-label-list" data-animate>
        <li><b>วัสดุ</b>หิน / สำริด ตามชิ้นงาน</li>
        <li><b>รูปแบบ</b>ทวารวดี</li>
        <li><b>ประโยชน์</b>ศึกษาศิลปะและความเชื่อ</li>
        <li><b>ข้อควรระวัง</b>อย่าตัดสินอายุจากภาพถ่ายเพียงอย่างเดียว</li>
      </ul>
      <p class="an-object-hint" data-animate>ภาพจาก Wikimedia Commons · ป้ายและหมายเลขเป็นข้อมูลสมมติ</p>
    </div>
  </div>
  ${foot("วัตถุชิ้นสำคัญ · อ่านพระพุทธรูปอย่างมีหลักฐาน", "05")}
</section>

<section class="slide" data-n="06">
  ${head("6", "แยกความจริง", "ความเชื่อผิด ๆ และหลักฐาน")}
  <div class="content">
    <div class="an-flip-head">
      <h2 lang="th" data-animate>ความเชื่อที่ควรตรวจ<br>ก่อนเล่าเป็นเรื่องจริง</h2>
      <p data-animate>กดการ์ดเพื่อพลิกอ่านข้อเท็จจริง · คำตอบเป็นข้อสรุปเพื่อการเรียนรู้ ไม่ใช่ข้อโต้แย้งทางวิชาการทั้งหมด</p>
    </div>
    <div class="an-flips">
      <div class="flip an-flip" tabindex="0" role="button" aria-pressed="false" data-animate>
        <div class="flip-front"><div class="an-fact-tag">Myth or fact?</div><h3>“ทวารวดีเป็นอาณาจักรเดียวที่มีเมืองหลวงเดียว”</h3><p class="flip-hint">กดเพื่อดูหลักฐาน →</p></div>
        <div class="flip-back"><div class="an-fact-tag">หลักฐานชี้ว่า</div><h3>เป็นเครือข่ายเมืองและวัฒนธรรม</h3><p>หลักฐานแสดงเมืองหลายแห่งที่มีความสัมพันธ์กัน ไม่ใช่โครงสร้างการปกครองแบบรัฐศูนย์กลางเดียวที่ชัดเจน</p></div>
      </div>
      <div class="flip an-flip" tabindex="0" role="button" aria-pressed="false" data-animate>
        <div class="flip-front"><div class="an-fact-tag">Myth or fact?</div><h3>“พระพุทธรูปทวารวดีลอกแบบอินเดียทั้งหมด”</h3><p class="flip-hint">กดเพื่อดูหลักฐาน →</p></div>
        <div class="flip-back"><div class="an-fact-tag">หลักฐานชี้ว่า</div><h3>รับอิทธิพลและปรับเป็นภาษาท้องถิ่น</h3><p>ช่างท้องถิ่นเลือก ปรับ และผสมรูปแบบจนเกิดลักษณะเฉพาะ เช่น พระพักตร์และเส้นจีวรที่เรียบขึ้น</p></div>
      </div>
      <div class="flip an-flip" tabindex="0" role="button" aria-pressed="false" data-animate>
        <div class="flip-front"><div class="an-fact-tag">Myth or fact?</div><h3>“จารึกเป็นหลักฐานที่เชื่อได้ทันทีโดยไม่ต้องตรวจ”</h3><p class="flip-hint">กดเพื่อดูหลักฐาน →</p></div>
        <div class="flip-back"><div class="an-fact-tag">หลักฐานชี้ว่า</div><h3>ต้องอ่านร่วมกับบริบทและอายุของวัตถุ</h3><p>จารึกเป็นหลักฐานชั้นต้นที่มีคุณค่า แต่ต้องตรวจที่มา ภาษา วัสดุ และบริบทก่อนสรุปความหมาย</p></div>
      </div>
    </div>
  </div>
  ${foot("แยกความจริง · ความเชื่อผิด ๆ และหลักฐาน", "06")}
</section>

<section class="slide" data-n="07">
  ${head("7", "คลังวัตถุ", "รายละเอียดจากหอศิลป์")}
  <div class="content">
    <div class="an-mosaic-head">
      <h2 lang="th" data-animate>สี่ภาพ ที่ช่วยให้เห็น<br>ความต่างของงานช่าง</h2>
      <p data-animate>แตะภาพเพื่อดูรายละเอียดของโบราณวัตถุแต่ละชิ้น</p>
    </div>
    <div class="mosaic an-mosaic" data-animate>
      <figure class="media" data-zoom><span class="an-cat">BB—001</span><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Dvaravati_art_2.jpg?width=1280" alt="งานศิลปะทวารวดีในพิพิธภัณฑ์" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Dvaravati_art_2.jpg" target="_blank" rel="noopener">Disthan / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
      <figure class="media" data-zoom><span class="an-cat">BB—014</span><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Limestone_head_of_Buddha_from_Thailand,_Mon_Dvaravati_style,_8th-10th_century,_HAA.JPG?width=1280" alt="พระเศียรหินปูนแบบทวารวดี" loading="lazy" decoding="async"><figcaption class="credit">Hiart / Wikimedia Commons (CC0 1.0)</figcaption></figure>
      <figure class="media" data-zoom><span class="an-cat">BB—032</span><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Bronze_standing_Buddha,_Thailand,_Mon_Dvaravati_style,_7th-8th_century,_HAA.JPG?width=1280" alt="พระพุทธรูปยืนสำริดแบบทวารวดี" loading="lazy" decoding="async"><figcaption class="credit">Hiart / Wikimedia Commons (CC0 1.0)</figcaption></figure>
      <figure class="media" data-zoom><span class="an-cat">BB—061</span><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Si_Chum_in_Sukhothai_Historical_Park_01.jpg?width=1280" alt="พระพุทธรูปในวัดศรีชุม" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Wat_Si_Chum_in_Sukhothai_Historical_Park_01.jpg" target="_blank" rel="noopener">Ninaras / Wikimedia Commons (CC BY 4.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("คลังวัตถุ · รายละเอียดจากหอศิลป์", "07")}
</section>

<section class="slide" data-n="08">
  ${head("8", "ป้ายวัตถุ", "อ่านป้ายให้ครบก่อนอ่านเรื่อง")}
  <div class="content">
    <div class="an-table-head">
      <h2 lang="th" data-animate>ป้ายวัตถุที่ดี<br>ต้องบอกที่มาและข้อจำกัด</h2>
      <p data-animate>ตารางตัวอย่างสำหรับการจัดนิทรรศการ · หมายเลขและที่มาเป็นข้อมูลสาธิต</p>
    </div>
    <div class="an-table-wrap" data-animate>
      <table class="mini-table">
        <thead><tr><th>หมายเลข</th><th>วัตถุ</th><th>สมัย / วัสดุ</th><th>ที่มา</th><th>สถานะป้าย</th></tr></thead>
        <tbody>
          <tr><td>BB—001</td><td><strong>งานศิลปะทวารวดี</strong></td><td>ทวารวดี · หิน</td><td>คลังตัวอย่าง</td><td><span class="status">ครบถ้วน</span></td></tr>
          <tr><td>BB—014</td><td><strong>พระเศียรพระพุทธรูป</strong></td><td>ทวารวดี · หินปูน</td><td>คลังตัวอย่าง</td><td><span class="status">ครบถ้วน</span></td></tr>
          <tr><td>BB—032</td><td><strong>พระพุทธรูปยืน</strong></td><td>ทวารวดี · สำริด</td><td>คลังตัวอย่าง</td><td><span class="status warn">รอตรวจอายุ</span></td></tr>
          <tr><td>BB—047</td><td><strong>ซากศาสนสถาน</strong></td><td>สุโขทัย · หิน</td><td>อุทยานตัวอย่าง</td><td><span class="status">ครบถ้วน</span></td></tr>
          <tr><td>BB—061</td><td><strong>พระพุทธรูปในวัด</strong></td><td>สุโขทัย · ปูนปั้น</td><td>อุทยานตัวอย่าง</td><td><span class="status bad">ภาพอ้างอิง</span></td></tr>
        </tbody>
      </table>
      <p class="an-table-note">หมายเหตุ: ป้ายในนิทรรศการจริงควรระบุชื่อภัณฑารักษ์ วันที่ตรวจสภาพ และสิทธิ์ในการเผยแพร่ภาพให้ครบถ้วน</p>
    </div>
  </div>
  ${foot("ป้ายวัตถุ · อ่านป้ายให้ครบก่อนอ่านเรื่อง", "08")}
</section>

<section class="slide" data-n="09">
  ${head("9", "จารึกและเสียง", "ข้อความจากอดีต")}
  <div class="content an-inscription">
    <div class="an-stone" data-animate>
      <div class="an-stone-glyph" aria-hidden="true">ศ</div>
      <div class="an-stone-label">ภาพจำลองเชิงสัญลักษณ์<br>ไม่ใช่ภาพถ่ายจารึกจริง</div>
    </div>
    <div class="an-quote-copy">
      <div class="eyebrow" data-animate>Inscription · Paraphrase</div>
      <blockquote class="quote" data-words>“ในน้ำมีปลา ในนามีข้าว<br>ผู้คนจึงมีที่ให้เริ่มต้นชีวิตใหม่”</blockquote>
      <p class="an-source" data-animate><strong>ที่มา:</strong> ถอดความบางส่วนจากจารึกพ่อขุนรามคำแหง หลักที่ 1 · ใช้เพื่อสาธิตการอ้างอิงในนิทรรศการ ไม่ใช่การแปลเต็มจำนวน</p>
    </div>
  </div>
  ${foot("จารึกและเสียง · ข้อความจากอดีต", "09")}
</section>

<section class="slide" data-n="10">
  ${head("10", "เข้าชม", "เวลาและเส้นทาง")}
  <div class="content an-closing">
    <div>
      <div class="eyebrow" data-animate>Visit · ทวารวดี: เมือง ผู้คน และศรัทธา</div>
      <h2 lang="th" data-animate>ออกจากนิทรรศการ<br>พร้อมคำถามที่ดีขึ้น</h2>
      <p class="lead" data-animate>นิทรรศการนี้ออกแบบให้ผู้เข้าชมอ่านหลักฐานก่อนสรุปเรื่องราว เพื่อให้ทุกภาพและทุกวัตถุมีบริบทของตัวเอง</p>
      <div class="an-visit" data-animate>
        <span><span class="ph-icon" data-phosphor-icon="map-pin" data-phosphor-weight="regular" aria-hidden="true"></span>พิพิธภัณฑ์ตัวอย่าง · ห้องนิทรรศการชั่วคราว 1</span>
        <span><span class="ph-icon" data-phosphor-icon="clock" data-phosphor-weight="regular" aria-hidden="true"></span>อังคาร—อาทิตย์ 09:30—17:00 · ปิดวันจันทร์</span>
        <span><span class="ph-icon" data-phosphor-icon="ticket" data-phosphor-weight="regular" aria-hidden="true"></span>เข้าชมฟรี · กิจกรรมสำหรับนักเรียนต้องจองล่วงหน้า</span>
      </div>
    </div>
    <div class="an-closing-photo" data-animate>
      <div class="media" data-zoom><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Si_Chum_in_Sukhothai_Historical_Park_01.jpg?width=1280" alt="พระพุทธรูปในวัดศรีชุม จังหวัดสุโขทัย" loading="lazy" decoding="async"><span class="an-closing-tag">ARCHIVE · VISIT 2026</span><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Wat_Si_Chum_in_Sukhothai_Historical_Park_01.jpg" target="_blank" rel="noopener">ภาพ: Ninaras / Wikimedia Commons (CC BY 4.0)</a></figcaption></div>
    </div>
  </div>
  ${foot("พิพิธภัณฑ์ตัวอย่าง · ห้องนิทรรศการชั่วคราว 1", "10")}
</section>
`,
};
