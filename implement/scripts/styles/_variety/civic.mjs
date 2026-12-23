// Civic Dossier upgrade: a public-consultation fieldbook for a city sidewalk project.
// Warm paper, municipal blue/red, map plates and accessible native interactions. All project
// facts, dates, organisations and images are illustrative sample content.
const S = '[data-style="civic"]';
const THD = "๐๑๒๓๔๕๖๗๘๙";
const thaiText = html => {
  const pins = [];
  const pin = n => { let s = ""; do { s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26) - 1; } while (n >= 0); return `__LICPIN_${s}__`; };
  let out = html.replace(/CC BY(?:-SA)? [0-9]\.[0-9]/g, m => { pins.push(m); return pin(pins.length - 1); });
  out = out.replace(/>([^<]*[0-9][^<]*)</g, (_, text) => `>${text.replace(/[0-9]/g, d => THD[+d])}<`);
  return out.replace(/__LICPIN_([A-Z]+)__/g, (_, letters) => { let n = 0; for (const ch of letters) n = n * 26 + ch.charCodeAt(0) - 65 + 1; return pins[n - 1] || _; });
};
const I = (name, weight = "regular") => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span>`;
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>เทศบาลนครตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · การรับฟังความคิดเห็น</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "civic",
  extends: true,
  category: "government",
  register: "government",
  transition: "slide",
  routing: {
    useWhen: "A city or public agency consults citizens on a street, transport, park or neighbourhood project before a decision",
    fonts: "Public Sans EN · Sarabun TH",
    grammar: "warm civic paper, municipal blue/red rules, map plates, before/after comparison, flip FAQs, comment channels, explicit undecided status",
    avoid: "implying approval or consensus, official seals, dense legal text, decorative patriotism, inaccessible photo overlays",
  },
  credits: "ภาพ: PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0); Sharon Hahn Darlin / Wikimedia Commons (CC BY 2.0)",
  css: String.raw`
html${S}{--a1:#1f3f72;--a2:#8b1e2d;--a3:#c5a15a;--grad:linear-gradient(90deg,#1f3f72,#1f3f72);--bg0:#efe6d2;--bg1:#faf4e5;--ink:#14243a;--muted:#4e5a69;--line:rgba(31,63,114,.28);--glass:#fbf4e5;--soft:#dfd2b9;--on-a1:#fff;--slide-bg:#f1e7d2;--media-r:3px;--person-r:3px;--th-ink:#fff9eb;
  --sans:"Public Sans","Sarabun","Leelawadee UI",Tahoma,sans-serif;--display:"Public Sans","Sarabun","Leelawadee UI",sans-serif}
${S} .bg{background:#efe6d2}
${S} .bg::after{opacity:.2;background-image:linear-gradient(rgba(31,63,114,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(31,63,114,.35) 1px,transparent 1px);background-size:100% 34px,34px 100%;mask-image:linear-gradient(to bottom,transparent,#000 18%,#000 82%,transparent)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 58px 26px;background:
  radial-gradient(ellipse 55% 70% at 91% 4%,rgba(197,161,90,.30),transparent 66%),
  radial-gradient(ellipse 44% 55% at 2% 100%,rgba(31,63,114,.13),transparent 72%),
  linear-gradient(118deg,#f7eedc,#fbf5e7 62%,#f0e2c8);
  background-color:#f1e7d2}
${S} .slide::before{inset:12px;height:auto;background:
  repeating-linear-gradient(90deg,rgba(31,63,114,.045) 0 1px,transparent 1px 48px),
  repeating-linear-gradient(0deg,rgba(31,63,114,.045) 0 1px,transparent 1px 48px);
  border:1px solid rgba(31,63,114,.42);opacity:1;clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,0 100%)}
${S} .slide::after{right:42px;bottom:-40px;color:transparent;-webkit-text-stroke:1px rgba(31,63,114,.10);font-size:210px;font-weight:800;letter-spacing:-.08em}
html${S} .deck>.slide:nth-of-type(1)::after{content:"๐๑"}
html${S} .deck>.slide:nth-of-type(2)::after{content:"๐๒"}
html${S} .deck>.slide:nth-of-type(3)::after{content:"๐๓"}
html${S} .deck>.slide:nth-of-type(4)::after{content:"๐๔"}
html${S} .deck>.slide:nth-of-type(5)::after{content:"๐๕"}
html${S} .deck>.slide:nth-of-type(6)::after{content:"๐๖"}
html${S} .deck>.slide:nth-of-type(7)::after{content:"๐๗"}
html${S} .deck>.slide:nth-of-type(8)::after{content:"๐๘"}
html${S} .deck>.slide:nth-of-type(9)::after{content:"๐๙"}
${S} .header{position:relative;z-index:4;margin:0;padding:5px 0 11px;border-bottom:2px solid #1f3f72;background:transparent;min-width:0}
${S} .header::after{content:"";position:absolute;left:0;bottom:-5px;width:38%;height:3px;background:#8b1e2d}
${S} .header .brand{min-width:0;gap:12px}
${S} .header .brand-text{min-width:0}
${S} .header .kicker{min-width:0;max-width:300px;text-align:right;line-height:1.45;color:#39475a;font-size:11.5px;text-transform:none;letter-spacing:.04em}
${S} .header .kicker b{white-space:normal;background:none;color:#8b1e2d;-webkit-text-fill-color:currentColor}
${S} .mark{width:46px;height:46px;border-radius:0;background:#1f3f72;color:#fff9eb;box-shadow:inset 0 0 0 4px #fbf4e5,0 8px 20px rgba(20,36,58,.18);border:1px solid #1f3f72;font-family:var(--display);font-size:14px;position:relative}
${S} .mark::after{content:"";position:absolute;right:-7px;bottom:-7px;width:14px;height:14px;background:#8b1e2d}
${S} .brand-text strong{color:#14243a;font-size:14px;letter-spacing:.015em}
${S} .brand-text span{color:#68717e;font-size:10.5px;letter-spacing:.08em}
@media(min-width:721px){html${S}{--hdr-ink:#14243a;--hdr-muted:#4e5a69;--hdr-accent:#8b1e2d}}
${S} .footer{border-top:1px solid rgba(31,63,114,.32);padding-top:8px;color:#5c6876;font-size:11.5px;position:relative;z-index:4}
${S} .footer span:first-child{color:#1f3f72}
${S} h1,${S} h2,${S} h3{font-family:var(--display);color:#14243a}
${S} h1{font-size:clamp(42px,5.1vw,66px);line-height:1.24;letter-spacing:-.03em;max-width:850px}
${S} h2{font-size:clamp(30px,3.3vw,45px);line-height:1.28;letter-spacing:-.02em;margin-bottom:16px}
${S} h3{font-size:18px;line-height:1.42}
${S} p,${S} li{color:#4e5a69;line-height:1.62}
${S} .lead{color:#23364d;font-size:clamp(17px,1.8vw,22px);max-width:900px}
${S} .eyebrow{background:none;color:#8b1e2d;-webkit-text-fill-color:currentColor;letter-spacing:.1em;font-size:11.5px;font-weight:800}
${S} .eyebrow::before{width:32px;height:2px;background:#1f3f72;margin-bottom:4px}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#8b1e2d;-webkit-text-fill-color:currentColor;animation:none}
${S} .content{padding:18px 0 6px}
${S} .content::before{content:"";position:absolute;left:-14px;top:0;bottom:0;width:5px;background:linear-gradient(180deg,#1f3f72,#1f3f72 48%,#c5a15a 48% 70%,#8b1e2d 70%);opacity:.9;pointer-events:none}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{border-radius:2px;background:linear-gradient(145deg,rgba(251,244,229,.97),rgba(239,226,201,.93));border:1px solid rgba(31,63,114,.34);box-shadow:7px 8px 0 rgba(31,63,114,.12),0 18px 40px rgba(20,36,58,.12);backdrop-filter:none;position:relative;overflow:hidden}
${S} .card::before,${S} .era::before{content:"แฟ้มสาธารณะ";position:absolute;right:10px;top:8px;font-size:13.5px;line-height:1;letter-spacing:.12em;color:#8b1e2d;font-weight:800;opacity:.8}
${S} .card::after{content:"";position:absolute;left:0;top:0;width:100%;height:4px;background:linear-gradient(90deg,#1f3f72 0 62%,#c5a15a 62% 80%,#8b1e2d 80%)}
${S} .card:hover{transform:translateY(-4px) rotate(-.15deg);border-color:rgba(31,63,114,.58)}
${S} .mini-table{border-radius:2px;background:#fbf4e5;border:1px solid rgba(31,63,114,.4);box-shadow:8px 8px 0 rgba(31,63,114,.10),0 18px 38px rgba(20,36,58,.1);backdrop-filter:none}
${S} .mini-table th{background:#1f3f72;color:#fff9eb;text-transform:none;letter-spacing:.04em;font-size:13.5px;border-bottom:1px solid #c5a15a}
${S} .mini-table td{color:#344458;border-bottom-color:rgba(31,63,114,.18);font-size:15px}
${S} .mini-table tr:nth-child(even) td{background:rgba(197,161,90,.10)}
${S} .mini-table strong{color:#14243a}
${S} .tag,${S} .pill{border-radius:0;background:#fbf4e5;color:#1f3f72;border:1px solid #1f3f72;backdrop-filter:none;font-weight:700}
${S} .media{border-radius:2px;border:1px solid rgba(31,63,114,.5);box-shadow:9px 10px 0 rgba(31,63,114,.12),0 22px 44px rgba(20,36,58,.14);overflow:hidden;background:#dfd2b9}
${S} .media::after{content:"";position:absolute;inset:7px;border:1px solid rgba(255,249,235,.54);pointer-events:none}
${S} .media .credit{left:8px;bottom:8px;background:#14243a;color:#fff9eb;border:1px solid rgba(197,161,90,.45);font-size:13.5px;line-height:1.35;max-width:calc(100% - 16px)}
${S} .slide.active [data-animate]{animation-name:civicSheetIn;animation-duration:.82s}
${S} .slide.active [data-words] .w{animation-name:civicWordIn;animation-duration:.9s}
@keyframes civicSheetIn{from{opacity:0;transform:translateY(16px) rotate(.35deg);clip-path:inset(0 0 88% 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes civicWordIn{from{opacity:0;transform:translateX(-.35em);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
${S} .civic-band{display:inline-flex;align-items:center;gap:8px;padding:7px 11px;background:#1f3f72;color:#fff9eb;font-size:13.5px;line-height:1.35;font-weight:700;letter-spacing:.02em;box-shadow:5px 5px 0 rgba(139,30,45,.18)}
${S} .civic-band .ph-icon{width:18px;height:18px}
${S} .civic-notdecided{display:grid;grid-template-columns:38px 1fr;gap:12px;align-items:center;padding:13px 15px;background:linear-gradient(90deg,#8b1e2d,#6f1623);color:#fff9eb;border:2px solid #8b1e2d;box-shadow:7px 7px 0 rgba(197,161,90,.45);font-size:13.5px;line-height:1.55;font-weight:700}
${S} .civic-notdecided .ph-icon{width:28px;height:28px;color:#f1d79c}
${S} .civic-note{font-size:13.5px;line-height:1.55;color:#596574}

/* cover: municipal briefing column + custom canal-path illustration */
${S} .slide.civic-cover-slide{padding:0;grid-template-columns:minmax(0,54%) minmax(0,46%);grid-template-rows:1fr;background:
  radial-gradient(ellipse 78% 82% at 8% 8%,rgba(31,63,114,.62),transparent 62%),
  radial-gradient(ellipse 55% 70% at 50% 100%,rgba(139,30,45,.26),transparent 68%),
  linear-gradient(145deg,#09182e,#122d51 55%,#07162b)!important;color:#fff9eb}
${S} .civic-cover-slide::before{inset:14px;border-color:rgba(241,215,156,.42);background:
  repeating-linear-gradient(90deg,rgba(255,249,235,.035) 0 1px,transparent 1px 48px),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 48px);z-index:4;pointer-events:none}
${S} .civic-cover-slide::after{right:auto;left:32px;bottom:-40px;-webkit-text-stroke-color:rgba(241,215,156,.10)}
${S} .civic-cover-panel{position:relative;z-index:2;display:grid;grid-template-rows:auto 1fr auto;min-width:0;padding:38px 38px 26px 58px}
${S} .civic-cover-slide .header .kicker{background:transparent!important}
${S} .civic-cover-slide :is(.header,.footer){--ink:#fff9eb;--hdr-ink:#fff9eb;--hdr-muted:#f1e7d5;--bg1:#122d51}
${S} .civic-cover-slide .header{border-bottom-color:rgba(249,239,218,.55)}
${S} .civic-cover-slide .header::after{background:#c5a15a}
${S} .civic-cover-slide .brand-text strong,${S} .civic-cover-slide .brand-text span,${S} .civic-cover-slide .kicker{color:#fff9eb!important}
${S} .civic-cover-slide .kicker b{color:#f1d79c!important;background:transparent!important;-webkit-text-fill-color:currentColor}
${S} .civic-cover-slide .mark{background:#fbf4e5;color:#1f3f72;box-shadow:inset 0 0 0 4px #1f3f72,0 8px 20px rgba(0,0,0,.28)}
${S} .civic-cover-slide .footer{border-top-color:rgba(249,239,218,.4)}
${S} .civic-cover-slide .footer span{background:transparent!important;color:#f1e7d5!important}
${S} .civic-cover{display:flex;flex-direction:column;justify-content:center;gap:18px;max-width:none;padding:18px 0 8px;min-height:0}
${S} .civic-cover-copy h1{color:#fffaf0;font-size:clamp(40px,4.9vw,64px);line-height:1.24}
${S} .civic-cover-copy .eyebrow{color:#f1d79c!important;-webkit-text-fill-color:currentColor}
${S} .civic-cover-copy .eyebrow::before{background:#c5a15a}
${S} .civic-cover-copy .lead{color:#f1e7d5!important;font-size:clamp(16px,1.55vw,20px);line-height:1.62;max-width:560px}
${S} .civic-cover-meta{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:18px;font-size:13.5px;line-height:1.5;color:#f1e7d5}
${S} .civic-cover-meta b{color:#f1d79c}
${S} .civic-cover-notice{align-self:flex-start;max-width:440px;padding:16px 18px;background:linear-gradient(165deg,#fbf4e5,#ecdbbd);color:#14243a;border:1px solid #f1d79c;box-shadow:10px 12px 28px rgba(0,0,0,.28);position:relative}
${S} .civic-cover-notice::before{content:"";position:absolute;inset:6px;border:1px solid rgba(20,36,58,.22);pointer-events:none}
${S} .civic-cover-notice .civic-notice-label{display:block;font-size:13.5px;line-height:1.45;letter-spacing:.1em;font-weight:800;color:#8b1e2d}
${S} .civic-cover-notice b{display:block;margin:8px 0 6px;font-family:var(--display);font-size:25px;line-height:1.25;color:#14243a}
${S} .civic-cover-notice small{display:block;font-size:13.5px;line-height:1.5;color:#4e5a69}
${S} .civic-cover-art{position:relative;z-index:1;min-width:0;overflow:hidden;border-left:1px solid rgba(197,161,90,.75);background:#122d50}
${S} .civic-cover-art svg{display:block;width:100%;height:100%}
${S} .civic-cover-art::after{content:"";position:absolute;inset:14px;border:1px solid rgba(241,215,156,.38);pointer-events:none;z-index:2}
${S} .civic-cover-art-label{position:absolute;left:22px;bottom:20px;z-index:3;display:inline-flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(8,24,45,.88);color:#f1d79c;border:1px solid rgba(241,215,156,.48);font-size:13.5px;line-height:1.35;font-weight:700;letter-spacing:.02em}
${S} .civic-cover-art-label::before{content:"";width:8px;height:8px;background:#8b1e2d;border:1px solid #f1d79c}

/* purpose */
${S} .civic-purpose{align-items:center;gap:38px}
${S} .purpose-num{display:grid;grid-template-columns:46px 1fr;gap:12px;padding:10px 0;border-top:1px solid rgba(31,63,114,.24)}
${S} .purpose-num b{font-family:var(--display);font-size:34px;line-height:1;color:#8b1e2d}
${S} .purpose-num strong{display:block;font-size:17px;line-height:1.45;color:#14243a}
${S} .purpose-num .purpose-detail{display:block;font-size:13.5px;line-height:1.45;color:#4e5a69;margin-top:2px}
${S} .civic-purpose .civic-notdecided{margin-top:13px;padding:10px 12px;line-height:1.45}
${S} .civic-purpose-photo{position:relative;padding:14px 16px 18px 0}
${S} .civic-purpose-photo::before{content:"";position:absolute;left:-16px;bottom:-12px;width:55%;height:56%;background:#1f3f72;z-index:-1}
${S} .civic-purpose-photo::after{content:"";position:absolute;right:0;top:0;width:72px;height:8px;background:#8b1e2d}
${S} .civic-purpose-photo .media{--ar:4/3}

/* map */
${S} .civic-map-page{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(260px,.82fr);gap:30px;align-items:center}
${S} .civic-map-wrap{padding:12px;background:linear-gradient(145deg,#fbf4e5,#ead9b9);border:1px solid #1f3f72;box-shadow:10px 11px 0 rgba(31,63,114,.14),0 22px 48px rgba(20,36,58,.16);position:relative}
${S} .civic-map-wrap::before{content:"แผนที่พื้นที่ / ๐๑";position:absolute;left:20px;top:18px;z-index:5;font-size:13.5px;line-height:1.2;letter-spacing:.1em;font-weight:800;color:#1f3f72;background:#fbf4e5;padding:4px 7px;border:1px solid rgba(31,63,114,.32)}
${S} .hotspots.civic-map{height:390px;border-radius:0;overflow:hidden;background:#ddd1b8;border:1px solid rgba(31,63,114,.34)}
${S} .civic-map>svg{width:100%;height:100%;display:block}
${S} .civic-map-label{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);z-index:2;padding:2px 6px;background:rgba(251,244,229,.94);color:#1f3f72;border:1px solid rgba(31,63,114,.42);border-radius:2px;font-size:12.5px;line-height:1.25;font-weight:700;white-space:nowrap;pointer-events:none}
${S} .civic-map .hotspot{z-index:4;width:32px;height:32px;margin:-16px;border:3px solid #fbf4e5;background:#8b1e2d;color:#fff;box-shadow:0 5px 14px rgba(20,36,58,.35);line-height:1.25}
${S} .civic-map .hotspot::after{border-color:#8b1e2d}
${S} .civic-map .hotspot[aria-expanded="true"]{background:#14243a;color:#fff9eb}
${S} .civic-map .hs-pop{background:#fbf4e5;border:2px solid #1f3f72;box-shadow:8px 8px 0 rgba(139,30,45,.18),0 18px 38px rgba(20,36,58,.22);border-radius:0;width:min(250px,48%)}
${S} .civic-map .hs-pop h3{font-size:16px;color:#14243a}
${S} .civic-map .hs-pop p{font-size:15px;line-height:1.5;color:#4e5a69}
${S} .map-legend{display:grid;gap:8px;margin-top:14px}
${S} .map-legend div{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.45;color:#4e5a69}
${S} .map-legend i{flex:none;width:13px;height:13px;background:#c5a15a;border:1px solid #1f3f72;margin-top:3px}
${S} .civic-map-facts{display:grid;gap:12px}
${S} .map-fact{padding:15px 16px;background:#fbf4e5;border-left:4px solid #1f3f72;box-shadow:5px 5px 0 rgba(31,63,114,.09)}
${S} .map-fact:nth-child(2n){border-left-color:#8b1e2d}
${S} .map-fact b{display:block;font-size:22px;color:#14243a;font-variant-numeric:tabular-nums}
${S} .map-fact .map-fact-detail{display:block;font-size:13.5px;line-height:1.45;color:#4e5a69;margin-top:2px}
${S} .civic-map-facts .civic-band{justify-content:center;margin-top:2px}

/* before / after */
${S} .civic-ba-page .ba{--ar:16/8.3;border:1px solid #1f3f72;border-radius:0;box-shadow:10px 11px 0 rgba(31,63,114,.13),0 22px 48px rgba(20,36,58,.15);margin-top:6px}
${S} .civic-ba-page .ba>.ba-pane{background:#d9ccb0}
${S} .civic-ba-page .ba svg{width:100%;height:100%;display:block}
${S} .civic-ba-page .ba .ba-label{top:12px;border-radius:0;background:#14243a;border:1px solid #fbf4e5;padding:5px 11px;font-size:13.5px}
${S} .civic-ba-page .ba .ba-label.r{background:#1f3f72}
${S} .civic-ba-page .ba::after{width:4px;background:#fbf4e5;box-shadow:0 0 0 1px rgba(20,36,58,.45),0 0 18px rgba(0,0,0,.3)}
${S} .ba-notes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}
${S} .ba-notes div{padding:10px 12px;border-top:3px solid #c5a15a;background:rgba(251,244,229,.7)}
${S} .ba-notes b{display:block;font-size:15px;color:#14243a}
${S} .ba-notes .ba-note-detail{display:block;font-size:15px;line-height:1.5;color:#4e5a69}
${S} .ba-disclaimer{margin-top:9px;font-size:15px;line-height:1.5;color:#33475f}

/* impacts */
${S} .civic-impact .era{min-height:255px;padding:22px 24px}
${S} .civic-impact .era.old{border-color:rgba(139,30,45,.42);background:linear-gradient(145deg,#fbf4e5,#efdece)}
${S} .civic-impact .era.now{border-color:rgba(31,63,114,.48);background:linear-gradient(145deg,#fbf4e5,#e6eadf)}
${S} .civic-impact .era h3{font-size:23px;display:flex;align-items:center;gap:9px}
${S} .civic-impact .era h3 .ph-icon{width:24px;height:24px;color:#8b1e2d}
${S} .civic-impact .era.now h3 .ph-icon{color:#1f3f72}
${S} .civic-impact .era ul{margin-top:10px;font-size:15px;line-height:1.58}
${S} .civic-impact .era li{margin:6px 0;color:#3f4c5f}
${S} .impact-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:16px;font-size:15px;line-height:1.5;color:#4e5a69}
${S} .impact-foot strong{color:#8b1e2d}

/* timeline */
${S} .civic-time-layout{display:grid;grid-template-columns:minmax(0,1.34fr) minmax(240px,.66fr);gap:28px;align-items:center}
${S} .civic-time-main{min-width:0}
${S} .civic-time-card{position:relative;padding:25px 24px 22px;background:
  radial-gradient(circle at 50% 28%,rgba(197,161,90,.22),transparent 34%),
  linear-gradient(145deg,#1f3f72,#132845);color:#fff9eb;border:1px solid #c5a15a;box-shadow:10px 11px 0 rgba(139,30,45,.16),0 24px 48px rgba(20,36,58,.2);overflow:hidden}
${S} .civic-time-card::before{content:"๒๕๗๐";position:absolute;right:-6px;bottom:-26px;font-family:var(--display);font-size:118px;line-height:1;font-weight:800;color:rgba(241,215,156,.10)}
${S} .civic-time-card .time-orbit{display:grid;place-items:center;width:112px;height:112px;margin:0 auto 16px;border:1px solid rgba(241,215,156,.62);border-radius:50%;box-shadow:inset 0 0 0 7px rgba(255,249,235,.05),0 0 0 9px rgba(197,161,90,.11)}
${S} .civic-time-card .time-orbit .ph-icon{width:42px;height:42px;color:#f1d79c}
${S} .civic-time-card b{display:block;text-align:center;font-family:var(--display);font-size:34px;line-height:1.2;color:#fff9eb}
${S} .civic-time-card p{text-align:center;font-size:15px;line-height:1.55;color:#e7dfcf;margin-top:5px}
${S} .civic-time-card .civic-band{display:flex;justify-content:center;background:#8b1e2d;margin-top:16px;box-shadow:none}
${S} .civic-timeline{padding-top:34px;gap:18px}
${S} .civic-timeline::before{background:linear-gradient(90deg,#1f3f72,#c5a15a 52%,#8b1e2d);height:3px}
${S} .civic-timeline li::before{top:-32px;width:15px;height:15px;border:3px solid #1f3f72;background:#fbf4e5;border-radius:50%}
${S} .civic-timeline li:nth-child(2)::before{border-color:#c5a15a}
${S} .civic-timeline li:nth-child(3)::before{border-color:#8b1e2d}
${S} .civic-timeline time{color:#1f3f72;font-size:20px}
${S} .civic-timeline strong{color:#14243a;font-size:16px}
${S} .civic-timeline .timeline-detail{color:#4e5a69;font-size:13.5px;line-height:1.5}
${S} .consult-status{grid-column:1/-1;margin-top:0;display:flex;flex-wrap:wrap;gap:10px}

/* FAQ flips */
${S} .faq-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:6px;padding:12px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 85% 12%,rgba(197,161,90,.22),transparent 42%),linear-gradient(145deg,#132845,#1f3f72 56%,#2b2431);border:1px solid #c5a15a;box-shadow:10px 11px 0 rgba(139,30,45,.14),0 24px 48px rgba(20,36,58,.2)}
${S} .faq-grid::before{content:"ถาม–ตอบ";position:absolute;left:18px;bottom:-20px;font-family:var(--display);font-size:116px;line-height:1;font-weight:800;color:rgba(241,215,156,.07);letter-spacing:-.04em;pointer-events:none}
${S} .faq-grid>.flip{position:relative;z-index:1}
${S} .flip.card{min-height:258px;padding:0;background:transparent;border:0;box-shadow:none;overflow:visible}
${S} .flip.card::before,.flip.card::after{display:none}
${S} .flip .flip-front,.flip .flip-back{padding:22px 20px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(145deg,#fbf4e5,#ecdbbd);border:1px solid #1f3f72;box-shadow:7px 8px 0 rgba(31,63,114,.13),0 18px 38px rgba(20,36,58,.12);position:relative;overflow:hidden}
${S} .flip .flip-front::before,.flip .flip-back::before{content:"";position:absolute;left:0;top:0;width:100%;height:5px;background:linear-gradient(90deg,#1f3f72 0 55%,#c5a15a 55% 76%,#8b1e2d 76%)}
${S} .flip .flip-back{visibility:hidden;background:linear-gradient(145deg,#1f3f72,#142c4f);color:#fff9eb}
${S} .flip.flipped .flip-back{visibility:visible}
${S} .flip.flipped .flip-front{visibility:hidden}
${S} .flip .flip-back h3,.flip .flip-back p{color:#fff9eb}
${S} .faq-num{font-family:var(--display);font-size:48px;line-height:1;color:#8b1e2d;-webkit-text-stroke:0}
${S} .flip-back .faq-num{color:#f1d79c}
${S} .flip h3{font-size:20px;line-height:1.4;margin-top:12px}
${S} .flip p{font-size:15px;line-height:1.58;margin-top:12px}
${S} .flip .faq-hint{font-size:13.5px;line-height:1.4;color:#6f2435;font-weight:700;letter-spacing:.02em}
${S} .flip-back .faq-hint{color:#f1d79c}
${S} .flip:focus-visible{outline-color:#8b1e2d}

/* channels */
${S} .channel-layout{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(220px,.85fr);gap:28px;align-items:center}
${S} .channel-side{padding:22px 22px 20px;background:linear-gradient(155deg,#1f3f72,#142c4f);color:#fff9eb;border:1px solid #c5a15a;box-shadow:9px 10px 0 rgba(197,161,90,.25),0 22px 44px rgba(20,36,58,.18);position:relative}
${S} .channel-side::before{content:"๐๘";position:absolute;right:14px;top:4px;font-family:var(--display);font-size:88px;line-height:1;font-weight:800;color:rgba(241,215,156,.14)}
${S} .channel-side h3{color:#f1d79c;font-size:24px;margin-top:8px}
${S} .channel-side p,.channel-side li{color:#e8e4d7;font-size:15px;line-height:1.55}
${S} .channel-side ul{margin:14px 0 0;padding-left:20px}
${S} .channel-side .ph-icon{width:30px;height:30px;color:#f1d79c}
${S} .channel-side .civic-band{background:#8b1e2d;margin-top:18px;font-size:13.5px}

/* closing */
${S} .civic-close{grid-template-columns:minmax(0,1fr) minmax(250px,.72fr);gap:36px;align-items:center}
${S} .civic-close-copy{padding:20px 22px;background:linear-gradient(145deg,rgba(251,244,229,.95),rgba(236,219,189,.92));border:1px solid #1f3f72;box-shadow:9px 10px 0 rgba(31,63,114,.13);position:relative}
${S} .civic-close-copy::before{content:"";position:absolute;inset:7px;border:1px solid rgba(31,63,114,.22);pointer-events:none}
${S} .civic-close-copy h2{font-size:clamp(34px,4vw,50px);margin-bottom:12px}
${S} .civic-close .media{--ar:16/15;max-height:360px;border-color:#1f3f72}
${S} .close-dates{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;margin-top:12px;position:relative;z-index:1}
${S} .close-dates .qr{width:102px;border:1px solid #1f3f72;border-radius:0;box-shadow:4px 4px 0 rgba(139,30,45,.18)}
${S} .close-dates ul{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:15px;line-height:1.5;color:#344458}${S} .civic-close .civic-notdecided{font-size:15px;line-height:1.55}
${S} .close-dates li{display:flex;gap:8px;align-items:flex-start;color:#344458}
${S} .close-dates .ph-icon{width:17px;height:17px;color:#8b1e2d;margin-top:2px}
${S} .close-credit{position:absolute;right:10px;top:10px;z-index:3;background:#14243a;color:#fff9eb;font-size:13.5px;border:1px solid rgba(197,161,90,.4)}

/* round 5: civic field notes need real material weight, not cream boxes on cream stock */
html${S} .civic-purpose{align-items:center}
html${S} .civic-purpose-copy{position:relative;isolation:isolate;padding:16px 22px 15px;background:
  radial-gradient(ellipse 62% 54% at 100% 0%,rgba(197,161,90,.22),transparent 53%),
  radial-gradient(ellipse 52% 40% at 0% 100%,rgba(139,30,45,.24),transparent 64%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.04) 0 1px,transparent 1px 29px),
  linear-gradient(145deg,#1f3f72,#132845 60%,#0e2039);color:#fff9eb;border:1px solid #c5a15a;box-shadow:14px 15px 0 rgba(31,63,114,.18),0 28px 54px rgba(20,36,58,.22)}
html${S} .civic-purpose-copy::before{content:"";position:absolute;inset:9px;border:1px solid rgba(241,215,156,.26);pointer-events:none;z-index:-1}
html${S} .civic-purpose-copy::after{content:"๐๒";position:absolute;right:-4px;bottom:-28px;z-index:-1;font-family:var(--display);font-size:150px;line-height:1;font-weight:800;letter-spacing:-.06em;color:rgba(241,215,156,.07);pointer-events:none}
html${S} .civic-purpose-copy .eyebrow{color:#f1d79c!important}
html${S} .civic-purpose-copy .eyebrow::before{background:#f1d79c}
html${S} .civic-purpose-copy h2{color:#fff9eb;font-size:clamp(34px,3.7vw,44px);line-height:1.26;margin-bottom:10px}
html${S} .civic-purpose-copy .purpose-num{padding:7px 0;border-top-color:rgba(241,215,156,.24)}
html${S} .civic-purpose-copy .purpose-num b{font-size:31px;line-height:1.25;color:#f1d79c}
html${S} .civic-purpose-copy .purpose-num strong{color:#fff9eb;font-size:16px;line-height:1.42}
html${S} .civic-purpose-copy .purpose-detail{color:#dce5f2;font-size:13.5px;line-height:1.5;margin-top:3px}
html${S} .civic-purpose-copy .civic-notdecided{margin-top:9px;padding:8px 11px;background:linear-gradient(90deg,#8b1e2d,#671522);border-color:#c5a15a;box-shadow:5px 5px 0 rgba(241,215,156,.18);line-height:1.5}
html${S} .civic-purpose-copy .civic-notdecided .ph-icon{color:#f1d79c}
html${S} .civic-purpose-photo{display:flex;min-width:0;padding:12px 16px 16px 0}
html${S} .civic-purpose-photo::before{left:-18px;bottom:-14px;background:linear-gradient(145deg,#8b1e2d,#681522);box-shadow:12px 14px 0 rgba(20,36,58,.14)}
html${S} .civic-purpose-photo::after{right:0;top:0;width:88px;height:10px;background:#c5a15a;box-shadow:7px 8px 0 rgba(31,63,114,.18)}
html${S} .civic-purpose-photo .media{width:100%;height:402px;min-height:0;--ar:auto;border-color:#c5a15a;box-shadow:12px 14px 0 rgba(31,63,114,.18),0 24px 48px rgba(20,36,58,.2)}
html${S} .civic-purpose-photo .media::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(145deg,rgba(31,63,114,.32),rgba(139,30,45,.18) 60%,rgba(20,36,58,.26));mix-blend-mode:multiply;pointer-events:none}
html${S} .civic-purpose-photo .media img{filter:saturate(.7) contrast(1.05)}

html${S} .civic-impact-slide .matrix.civic-impact{position:relative;isolation:isolate;padding:16px;background:
  radial-gradient(ellipse 45% 90% at 100% 50%,rgba(197,161,90,.16),transparent 58%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 31px),
  linear-gradient(145deg,#1b355b,#10243f);border:1px solid #c5a15a;box-shadow:12px 14px 0 rgba(31,63,114,.16),0 28px 54px rgba(20,36,58,.22)}
html${S} .civic-impact-slide .matrix.civic-impact::before{content:"ผลกระทบ / ประโยชน์";position:absolute;right:22px;bottom:-12px;z-index:-1;font-family:var(--display);font-size:46px;line-height:1.1;font-weight:800;letter-spacing:-.04em;color:rgba(241,215,156,.07);pointer-events:none}
html${S} .civic-impact-slide .era{min-height:280px;padding:22px 23px;border-color:rgba(241,215,156,.46);box-shadow:7px 8px 0 rgba(0,0,0,.2);overflow:hidden}
html${S} .civic-impact-slide .era.old{background:
  radial-gradient(ellipse at 100% 0%,rgba(241,215,156,.14),transparent 44%),
  linear-gradient(145deg,#8b1e2d,#5f1420)}
html${S} .civic-impact-slide .era.now{background:
  radial-gradient(ellipse at 100% 0%,rgba(241,215,156,.17),transparent 44%),
  linear-gradient(145deg,#284d84,#17335b)}
html${S} .civic-impact-slide .era::before{content:"แฟ้มสาธารณะ";color:#f1d79c;opacity:.9}
html${S} .civic-impact-slide .era h3,${S} .civic-impact-slide .era h3 .ph-icon{color:#fff9eb}
html${S} .civic-impact-slide .era ul{color:#f0e8d9;font-size:15px;line-height:1.6;margin-top:10px}
html${S} .civic-impact-slide .era li{color:#f0e8d9;margin:7px 0}
html${S} .civic-impact-slide .impact-foot{margin-top:12px;padding:11px 14px;background:#14243a;color:#fff4dd;border:1px solid #c5a15a;box-shadow:6px 7px 0 rgba(139,30,45,.16);line-height:1.55}
html${S} .civic-impact-slide .impact-foot strong{color:#f1d79c}
html${S} .civic-impact-slide .impact-foot .tag{background:#fbf4e5;color:#14243a;border-color:#c5a15a}

html${S} .civic-channels-slide .channel-main{position:relative;isolation:isolate;padding:22px 24px 24px;background:
  radial-gradient(ellipse 60% 50% at 100% 0%,rgba(197,161,90,.2),transparent 56%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 31px),
  linear-gradient(145deg,#1f3f72,#10243f);color:#fff9eb;border:1px solid #c5a15a;box-shadow:12px 14px 0 rgba(31,63,114,.16),0 26px 48px rgba(20,36,58,.2)}
html${S} .civic-channels-slide .channel-main::before{content:"";position:absolute;inset:9px;border:1px solid rgba(241,215,156,.24);pointer-events:none;z-index:-1}
html${S} .civic-channels-slide .channel-main::after{content:"๐๘";position:absolute;right:12px;bottom:-28px;z-index:-1;font-family:var(--display);font-size:118px;line-height:1;font-weight:800;letter-spacing:-.06em;color:rgba(241,215,156,.07);pointer-events:none}
html${S} .civic-channels-slide .channel-main .eyebrow{color:#f1d79c!important}
html${S} .civic-channels-slide .channel-main .eyebrow::before{background:#f1d79c}
html${S} .civic-channels-slide .channel-main h2{color:#fff9eb;font-size:clamp(32px,3.2vw,43px);line-height:1.27;margin-bottom:14px}
html${S} .civic-channels-slide .mini-table{background:#14243a;border-color:#c5a15a;box-shadow:6px 7px 0 rgba(0,0,0,.2)}
html${S} .civic-channels-slide .mini-table th{background:#8b1e2d;color:#fff9eb;border-bottom-color:#c5a15a;font-size:14px}
html${S} .civic-channels-slide .mini-table td{background:rgba(20,36,58,.94);color:#f4eee1;border-bottom-color:rgba(241,215,156,.22);font-size:15px;line-height:1.5}
html${S} .civic-channels-slide .mini-table tr:nth-child(even) td{background:rgba(255,249,235,.055)}
html${S} .civic-channels-slide .mini-table strong{color:#fff9eb}
html${S} .civic-channels-slide .channel-side{background:
  radial-gradient(ellipse at 100% 0%,rgba(241,215,156,.16),transparent 44%),
  linear-gradient(155deg,#8b1e2d,#5c1421);border-color:#f1d79c;box-shadow:9px 10px 0 rgba(197,161,90,.24),0 22px 44px rgba(20,36,58,.18)}
html${S} .civic-channels-slide .channel-side h3,html${S} .civic-channels-slide .channel-side p,html${S} .civic-channels-slide .channel-side li{color:#fff9eb}
html${S} .civic-channels-slide .channel-side h3{color:#f1d79c}
html${S} .civic-channels-slide .channel-side .civic-band{background:#14243a;border:1px solid rgba(241,215,156,.36);box-shadow:none}

/* round 6: ink-ground sequence and FAQ print/watermark corrections */
html${S} .slide.civic-ink{--slide-bg:#10243f;--ink:#fff9eb;--muted:#d7e0ec;--hdr-ink:#fff9eb;--hdr-muted:#d7e0ec;--hdr-accent:#f1d79c;--th-ink:#fff9eb;background:
  radial-gradient(ellipse 58% 62% at 92% 4%,rgba(197,161,90,.25),transparent 62%),
  radial-gradient(ellipse 48% 56% at 2% 100%,rgba(139,30,45,.30),transparent 68%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 31px),
  linear-gradient(145deg,#18375f,#10243f 56%,#09182c)!important;background-color:#10243f}
html${S} .slide.civic-ink::before{border-color:rgba(241,215,156,.38);background:
  repeating-linear-gradient(90deg,rgba(255,249,235,.04) 0 1px,transparent 1px 48px),
  repeating-linear-gradient(0deg,rgba(255,249,235,.04) 0 1px,transparent 1px 48px)}
html${S} .slide.civic-ink::after{-webkit-text-stroke-color:rgba(241,215,156,.11)}
html${S} .civic-ink .header{border-bottom-color:rgba(241,215,156,.68)}
html${S} .civic-ink .header::after{background:#c5a15a}
html${S} .civic-ink .mark{background:#fbf4e5;color:#1f3f72;box-shadow:inset 0 0 0 4px #1f3f72,0 8px 20px rgba(0,0,0,.28)}
html${S} .civic-ink .brand-text strong{color:#fff9eb}
html${S} .civic-ink .brand-text span{color:#cbd8e9}
html${S} .civic-ink .kicker{color:#d6dfeb}
html${S} .civic-ink .kicker b{color:#f1d79c}
html${S} .civic-ink .kicker{background:#081b32!important;color:#fff9eb!important;padding:5px 10px!important;border-radius:2px!important;box-shadow:0 0 0 1px rgba(241,215,156,.30)}
html${S} .civic-ink .footer span:last-child{background:#f1d79c!important;color:#14243a!important;padding:3px 8px!important;border-radius:2px!important}
html${S} .civic-ink h2{color:#fff9eb}
html${S} .civic-ink .eyebrow{color:#f1d79c!important}
html${S} .civic-ink .eyebrow::before{background:#c5a15a}
html${S} .civic-ink .lead{color:#e9e1d2}
html${S} .civic-ink .footer{border-top-color:rgba(241,215,156,.36);color:#d6dfeb}
html${S} .civic-ink .footer span:first-child{color:#f1d79c}
html${S} .civic-ink .civic-band{background:#f1d79c;color:#14243a;border:1px solid rgba(20,36,58,.34);box-shadow:5px 5px 0 rgba(0,0,0,.24)}
html${S} .civic-ink .civic-band .ph-icon{color:#8b1e2d}
html${S} .civic-ink .civic-notdecided{box-shadow:6px 6px 0 rgba(0,0,0,.22)}

/* map on navy: cream map plate with dark glass facts */
html${S} .civic-map-slide .civic-map-wrap{background:linear-gradient(145deg,#fbf4e5,#e7d6b6);border-color:#c5a15a;box-shadow:11px 13px 0 rgba(0,0,0,.24),0 26px 52px rgba(0,0,0,.28)}
html${S} .civic-map-slide .civic-map-wrap::before{background:#14243a;color:#f1d79c;border-color:rgba(241,215,156,.55)}
html${S} .civic-map-slide .map-fact{background:linear-gradient(145deg,rgba(26,54,89,.96),rgba(10,27,49,.98));border:1px solid rgba(241,215,156,.38);border-left:4px solid #c5a15a;box-shadow:6px 7px 0 rgba(0,0,0,.22)}
html${S} .civic-map-slide .map-fact:nth-child(2n){border-left-color:#e7bd68}
html${S} .civic-map-slide .map-fact b{color:#fff9eb}
html${S} .civic-map-slide .map-fact-detail{color:#d7e0ec}
html${S} .civic-map-slide .map-legend div{color:#e3e9f1}
html${S} .civic-map-slide .map-legend i{border-color:#f1d79c}

/* impact and channels on ink fields */
html${S} .civic-ink.civic-impact-slide .matrix.civic-impact{background:
  radial-gradient(ellipse 45% 90% at 100% 50%,rgba(197,161,90,.20),transparent 58%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 31px),
  linear-gradient(145deg,#244b7e,#0c2039);border-color:#c5a15a;box-shadow:12px 14px 0 rgba(0,0,0,.24),0 28px 54px rgba(0,0,0,.26)}
html${S} .civic-ink.civic-impact-slide .impact-foot{background:rgba(6,17,32,.96);box-shadow:6px 7px 0 rgba(197,161,90,.20)}
html${S} .civic-ink.civic-channels-slide .channel-main{background:
  radial-gradient(ellipse 60% 50% at 100% 0%,rgba(197,161,90,.22),transparent 56%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 31px),
  linear-gradient(145deg,#234b80,#0d213b);border-color:#c5a15a;box-shadow:12px 14px 0 rgba(0,0,0,.24),0 26px 48px rgba(0,0,0,.24)}
html${S} .civic-ink.civic-channels-slide .channel-side .civic-band{background:#f1d79c!important;color:#14243a!important;border:1px solid #c5a15a!important;box-shadow:none!important}
html${S} .civic-ink.civic-channels-slide .channel-side .civic-band .ph-icon{color:#8b1e2d}
html${S} .civic-ink.civic-channels-slide .channel-side{background:
  radial-gradient(ellipse at 100% 0%,rgba(241,215,156,.18),transparent 44%),
  linear-gradient(155deg,#9a2534,#641625);border-color:#f1d79c;box-shadow:9px 10px 0 rgba(0,0,0,.24),0 22px 44px rgba(0,0,0,.22)}

/* FAQ: large subtle question watermark, self-contained printed backs */
html${S} .slide.civic-faq-slide::after{display:none}
html${S} .civic-faq-slide .faq-grid{padding:14px;background:
  radial-gradient(ellipse at 85% 12%,rgba(197,161,90,.22),transparent 42%),
  repeating-linear-gradient(0deg,rgba(255,249,235,.035) 0 1px,transparent 1px 30px),
  linear-gradient(145deg,#15335a,#0b1d35);border-color:#c5a15a;box-shadow:12px 14px 0 rgba(0,0,0,.24),0 26px 50px rgba(0,0,0,.26)}
html${S} .civic-faq-slide .flip.card{min-height:272px}
html${S} .civic-faq-slide .flip .flip-front,html${S} .civic-faq-slide .flip .flip-back{padding:20px 19px}
html${S} .civic-faq-slide .faq-watermark{position:absolute;right:10px;bottom:-34px;z-index:0;font-family:var(--display);font-size:128px;line-height:1;font-weight:800;color:rgba(139,30,45,.10);letter-spacing:-.08em;pointer-events:none}
html${S} .civic-faq-slide .flip-front .faq-num,html${S} .civic-faq-slide .flip-front h3,html${S} .civic-faq-slide .flip-front .faq-hint{position:relative;z-index:1}
html${S} .civic-faq-slide .flip-back .faq-back-q{position:relative;z-index:1;display:block;margin-top:8px;font-size:15px;line-height:1.4;font-weight:700;color:#f1d79c}
html${S} .civic-faq-slide .flip-back h3{margin-top:3px}
html${S} .civic-faq-slide .flip p{font-size:15px;line-height:1.56}
@media(max-width:1000px){
  ${S} .civic-cover,${S} .civic-map-page,${S} .channel-layout,${S} .civic-close{grid-template-columns:1fr}
  ${S} .faq-grid{grid-template-columns:1fr 1fr}
  ${S} .hotspots.civic-map{height:340px}
  ${S} .civic-impact .era{min-height:0}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 24px;background:radial-gradient(ellipse at 95% 4%,rgba(197,161,90,.34),transparent 40%),linear-gradient(155deg,#f7eedc,#efe3ca)}
  ${S} .slide::before{inset:9px}
  ${S} .content::before{display:none}
  ${S} .slide.civic-cover-slide{display:flex!important;flex-direction:column;padding:0}
  ${S} .civic-cover-art{order:-1;height:270px;min-height:270px;border-left:0;border-bottom:1px solid rgba(197,161,90,.75)}
  ${S} .civic-cover-art::after{inset:10px}
  ${S} .civic-cover-art-label{left:16px;bottom:14px;font-size:12px}
  ${S} .civic-cover-panel{padding:24px 22px 22px}
  ${S} .civic-cover{display:flex;gap:14px;padding:16px 0 8px}
  ${S} .civic-cover-copy h1{font-size:clamp(36px,11vw,50px)}
  ${S} .civic-cover-notice{max-width:none}
  ${S} .civic-purpose{padding-top:4px;gap:12px}
  ${S} .civic-purpose-photo{padding:0 0 10px}
  ${S} .civic-purpose-photo::before,${S} .civic-purpose-photo::after{display:none}
  ${S} .civic-purpose-photo .media{--ar:2/1}
  ${S} .civic-purpose h2{margin-bottom:10px}
  ${S} .civic-purpose .purpose-num{padding:8px 0}
  ${S} .civic-purpose .civic-notdecided{margin-top:10px;padding:9px 10px;line-height:1.4}
  ${S} .civic-map-wrap{padding:8px}
  ${S} .hotspots.civic-map{height:310px}
  ${S} .civic-map .hs-pop{width:min(240px,82%)}
  ${S} .ba-notes{grid-template-columns:1fr}
  ${S} .faq-grid{grid-template-columns:1fr}
  ${S} .flip.card{min-height:230px}
  ${S} .civic-time-layout{grid-template-columns:1fr;gap:16px}
  ${S} .civic-time-card{padding:18px}
  ${S} .civic-time-card .time-orbit{width:82px;height:82px;margin-bottom:10px}
  ${S} .civic-timeline{padding-top:0;padding-left:30px}
  ${S} .civic-timeline::before{left:8px}
  ${S} .civic-timeline li::before{left:-30px;top:6px}
  ${S} .close-dates{grid-template-columns:1fr}
  ${S} .channel-side::before{display:none}
  ${S} .civic-close .media{--ar:16/10}
  html${S} .civic-purpose-copy{padding:18px 18px 16px;box-shadow:9px 10px 0 rgba(31,63,114,.16)}
  html${S} .civic-purpose-copy h2{font-size:clamp(31px,9vw,40px)}
  html${S} .civic-purpose-copy .purpose-num{padding:8px 0}
  html${S} .civic-purpose-copy .civic-notdecided{margin-top:10px;padding:9px 10px}
  html${S} .civic-purpose-photo{padding:0 0 8px}
  html${S} .civic-purpose-photo .media{height:220px;min-height:0;--ar:2/1}
  html${S} .civic-impact-slide .matrix.civic-impact{padding:10px;gap:12px;box-shadow:8px 10px 0 rgba(31,63,114,.14)}
  html${S} .civic-impact-slide .era{min-height:0;padding:18px}
  html${S} .civic-impact-slide .impact-foot{display:block;padding:10px 12px}
  html${S} .civic-impact-slide .impact-foot .tag{display:inline-block;margin-top:7px}
  html${S} .civic-channels-slide .channel-main{padding:18px 14px 20px;box-shadow:9px 10px 0 rgba(31,63,114,.16)}
  html${S} .civic-channels-slide .channel-main h2{font-size:clamp(30px,8.8vw,38px)}
  html${S} .civic-channels-slide .mini-table td{font-size:14px}
  html${S} .civic-channels-slide .channel-side{padding:18px}
  html${S} .civic-ink .footer span{background:#10243f!important;color:#f1d79c!important}
  html${S} .civic-ink .footer span:last-child{background:#8b1e2d!important;color:#fff9eb!important}
}
@media print{${S} .slide{background:#f7eedc;print-color-adjust:exact;-webkit-print-color-adjust:exact}${S} .flip .flip-back{visibility:visible!important}${S} .flip .flip-front{visibility:visible!important}}
`,
  slides: thaiText(String.raw`
<section class="slide civic-cover-slide active">
  <div class="civic-cover-panel">
    ${head("01", "การรับฟังความคิดเห็นสาธารณะ", "โครงการปรับปรุงทางเท้า")}
    <div class="content civic-cover">
      <div class="civic-cover-copy">
        <div class="eyebrow" data-animate>เทศบาลนครตัวอย่าง · ระยะที่ 1</div>
        <h1 data-words>ปรับทางเท้าริมคลอง<br>ให้เดินได้ทุกคน</h1>
        <p class="lead" data-animate>รับฟังความคิดเห็นต่อแนวทางปรับปรุงทางเท้า ทางข้าม และจุดเชื่อมต่อรถโดยสาร ก่อนจัดทำแบบก่อสร้าง</p>
        <div class="civic-cover-meta" data-animate><span><b>รับฟัง</b> 12–26 มกราคม 2570</span><span><b>พื้นที่</b> ถนนตัวอย่าง 1.8 กิโลเมตร</span><span><b>ช่องทาง</b> เวทีสาธารณะ · ออนไลน์ · อีเมล</span></div>
      </div>
      <aside class="civic-cover-notice" data-animate>
        <span class="civic-notice-label">สถานะโครงการ</span>
        <b>ยังไม่มีการตัดสินใจ<br>เลือกแนวทาง</b>
        <small>ภาพและแบบที่แสดงเป็นข้อเสนอเบื้องต้น เพื่อรับฟังความคิดเห็นเท่านั้น</small>
      </aside>
    </div>
    ${foot("เทศบาลนครตัวอย่าง · เอกสารรับฟังความคิดเห็น", "01")}
  </div>
  <div class="civic-cover-art">
    <svg viewBox="0 0 620 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="civicCoverSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06162d"/><stop offset=".42" stop-color="#163a66"/><stop offset=".72" stop-color="#275e72"/><stop offset="1" stop-color="#0b223c"/></linearGradient>
        <radialGradient id="civicCoverGlow" cx="78%" cy="22%" r="55%"><stop offset="0" stop-color="#f1d79c" stop-opacity=".58"/><stop offset=".42" stop-color="#c5a15a" stop-opacity=".18"/><stop offset="1" stop-color="#0b1f39" stop-opacity="0"/></radialGradient>
        <linearGradient id="civicCoverWater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b344c"/><stop offset=".5" stop-color="#1b6570"/><stop offset="1" stop-color="#071d34"/></linearGradient>
        <linearGradient id="civicCoverPathGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b99c62"/><stop offset=".42" stop-color="#f3e4c4"/><stop offset=".78" stop-color="#dab977"/><stop offset="1" stop-color="#f8efd9"/></linearGradient>
        <pattern id="civicCoverGrid" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M52 0H0V52" fill="none" stroke="#fbf4e5" stroke-width="1" opacity=".16"/></pattern>
      </defs>
      <rect width="620" height="720" fill="url(#civicCoverSky)"/>
      <rect width="620" height="720" fill="url(#civicCoverGrid)" opacity=".45"/>
      <rect width="620" height="720" fill="url(#civicCoverGlow)"/>
      <circle cx="486" cy="166" r="38" fill="#eed595" opacity=".9"/>
      <g fill="#0a1a30">
        <rect x="0" y="194" width="58" height="190"/><rect x="62" y="154" width="70" height="230"/><rect x="138" y="210" width="46" height="174"/><rect x="188" y="176" width="84" height="208"/><rect x="276" y="219" width="56" height="165"/><rect x="340" y="188" width="78" height="196"/><rect x="426" y="230" width="48" height="154"/>
      </g>
      <g fill="#f1d79c" opacity=".52">
        <rect x="74" y="178" width="10" height="14"/><rect x="96" y="178" width="10" height="14"/><rect x="74" y="208" width="10" height="14"/><rect x="108" y="208" width="10" height="14"/><rect x="202" y="202" width="12" height="15"/><rect x="230" y="202" width="12" height="15"/><rect x="202" y="234" width="12" height="15"/><rect x="244" y="234" width="12" height="15"/><rect x="354" y="216" width="12" height="15"/><rect x="382" y="216" width="12" height="15"/><rect x="354" y="246" width="12" height="15"/><rect x="396" y="246" width="12" height="15"/><rect x="452" y="254" width="9" height="13"/>
      </g>
      <g>
        <rect x="-8" y="348" width="118" height="158" fill="#1d3b65"/>
        <rect x="-8" y="432" width="132" height="18" fill="#8b1e2d"/>
        <rect x="10" y="372" width="28" height="34" fill="#f1d79c" opacity=".78"/>
        <rect x="54" y="372" width="28" height="34" fill="#f1d79c" opacity=".58"/>
        <rect x="10" y="456" width="32" height="34" fill="#f1d79c" opacity=".46"/>
        <rect x="58" y="456" width="32" height="34" fill="#f1d79c" opacity=".62"/>
      </g>
      <path d="M128 720 C244 604 348 486 452 368 C502 311 558 268 620 240 L620 720 Z" fill="url(#civicCoverWater)"/>
      <path d="M0 596 C170 514 305 399 432 266 C494 203 552 177 620 152 L620 240 C558 268 502 311 452 368 C348 486 244 604 128 720 L0 720 Z" fill="url(#civicCoverPathGrad)"/>
      <path d="M128 720 C244 604 348 486 452 368 C502 311 558 268 620 240" fill="none" stroke="#f8efd9" stroke-width="10"/>
      <path d="M128 720 C244 604 348 486 452 368 C502 311 558 268 620 240" fill="none" stroke="#8b1e2d" stroke-width="3" transform="translate(6 9)"/>
      <path d="M0 596 C170 514 305 399 432 266 C494 203 552 177 620 152" fill="none" stroke="#6f5425" stroke-width="2" opacity=".65"/>
      <g fill="none" stroke="#f1d79c" stroke-linecap="round" opacity=".38">
        <path d="M520 660 C550 648 580 652 610 642" stroke-width="3"/><path d="M468 576 C506 560 548 570 589 552" stroke-width="2.5"/><path d="M512 484 C543 471 572 482 604 464" stroke-width="2"/><path d="M556 388 C578 378 598 386 620 372" stroke-width="2"/><path d="M424 692 C458 675 500 684 544 666" stroke-width="2"/>
      </g>
      <path d="M36 648 C188 566 314 452 431 331 C488 272 548 230 614 201" fill="none" stroke="#c5a15a" stroke-width="5" stroke-dasharray="14 12" opacity=".9"/>
      <g stroke="#8f7648" stroke-width="1.2" opacity=".42">
        <path d="M84 640L118 668"/><path d="M138 595L174 622"/><path d="M194 550L232 576"/><path d="M250 501L290 527"/><path d="M304 451L346 475"/><path d="M356 396L398 418"/><path d="M406 338L448 358"/><path d="M456 282L496 300"/><path d="M508 226L548 243"/>
      </g>
      <g fill="none" stroke="#f8efd9" stroke-width="2" opacity=".78">
        <path d="M152 688 C260 580 357 478 458 366 C508 310 563 272 620 247"/>
        <path d="M164 648L159 690"/><path d="M210 608L205 650"/><path d="M256 565L251 606"/><path d="M302 519L297 560"/><path d="M347 471L342 511"/><path d="M391 419L386 458"/><path d="M434 364L430 401"/><path d="M477 306L473 342"/><path d="M520 259L516 292"/><path d="M563 220L560 250"/><path d="M604 193L601 222"/>
      </g>
      <g>
        <circle cx="286" cy="478" r="30" fill="#f4d78e" opacity=".15"/><path d="M286 512V438" stroke="#14243a" stroke-width="3"/><circle cx="286" cy="434" r="7" fill="#ffe4a3"/>
        <circle cx="392" cy="360" r="24" fill="#f4d78e" opacity=".15"/><path d="M392 388V328" stroke="#14243a" stroke-width="3"/><circle cx="392" cy="324" r="6" fill="#ffe4a3"/>
        <circle cx="492" cy="264" r="19" fill="#f4d78e" opacity=".15"/><path d="M492 286V236" stroke="#14243a" stroke-width="3"/><circle cx="492" cy="232" r="5" fill="#ffe4a3"/>
      </g>
      <g>
        <rect x="70" y="518" width="8" height="112" fill="#192c2b"/><circle cx="74" cy="506" r="52" fill="#1c493f"/><circle cx="48" cy="488" r="35" fill="#286253"/><circle cx="96" cy="482" r="33" fill="#32715e"/><circle cx="76" cy="532" r="30" fill="#163c35"/>
        <rect x="216" y="398" width="7" height="86" fill="#192c2b"/><circle cx="220" cy="388" r="39" fill="#245646"/><circle cx="198" cy="376" r="26" fill="#34705c"/><circle cx="242" cy="370" r="24" fill="#2b6352"/><circle cx="224" cy="408" r="23" fill="#1a4037"/>
        <rect x="346" y="286" width="6" height="66" fill="#192c2b"/><circle cx="349" cy="278" r="30" fill="#2c6857"/><circle cx="331" cy="268" r="20" fill="#3d7a66"/><circle cx="367" cy="266" r="19" fill="#32715e"/>
      </g>
      <g fill="#102440">
        <rect x="222" y="508" width="72" height="10" rx="2"/><rect x="230" y="516" width="5" height="17"/><rect x="282" y="516" width="5" height="17"/>
        <rect x="388" y="410" width="54" height="8" rx="2"/><rect x="394" y="416" width="4" height="14"/><rect x="434" y="416" width="4" height="14"/>
      </g>
      <g>
        <circle cx="148" cy="605" r="11" fill="#f1d79c"/><path d="M134 646 L139 618 L157 618 L163 646 Z" fill="#8b1e2d"/><path d="M140 646L132 680 M157 646L166 680" stroke="#10243f" stroke-width="9" stroke-linecap="round"/><path d="M134 626L120 642 M158 625L173 636" stroke="#10243f" stroke-width="7" stroke-linecap="round"/>
        <circle cx="322" cy="492" r="10" fill="#f1d79c"/><path d="M310 530 L314 505 L330 505 L335 530 Z" fill="#1f3f72"/><circle cx="332" cy="538" r="20" fill="none" stroke="#f1d79c" stroke-width="4"/><path d="M310 530L294 548 M326 530L350 552" stroke="#10243f" stroke-width="8" stroke-linecap="round"/>
        <circle cx="470" cy="331" r="8" fill="#f1d79c"/><path d="M461 360 L464 342 L477 342 L481 360 Z" fill="#c5a15a"/><path d="M465 360L459 386 M477 360L484 386" stroke="#10243f" stroke-width="7" stroke-linecap="round"/>
      </g>
      <g fill="#8b1e2d" stroke="#f1d79c" stroke-width="3">
        <circle cx="248" cy="566" r="12"/><circle cx="365" cy="438" r="11"/><circle cx="477" cy="310" r="10"/>
      </g>
      <g fill="#fff9eb"><circle cx="248" cy="566" r="4"/><circle cx="365" cy="438" r="3.5"/><circle cx="477" cy="310" r="3"/></g>
      <g fill="none" stroke="#0a1b32" stroke-width="7"><path d="M462 212L620 158"/></g>
      <g fill="none" stroke="#d9b56e" stroke-width="2"><path d="M462 204L620 150"/><path d="M484 203V220"/><path d="M528 188V205"/><path d="M572 173V190"/><path d="M610 160V177"/></g>
    </svg>
    <span class="civic-cover-art-label">ภาพประกอบแนวคิด · ทางเดินริมคลอง</span>
  </div>
</section>

<section class="slide civic-purpose-slide">
  ${head("02", "วัตถุประสงค์", "เรากำลังรับฟังเรื่องอะไร")}
  <div class="content l-split wide civic-purpose">
    <div class="civic-purpose-copy">
      <div class="eyebrow" data-animate>ขอบเขตการรับฟัง</div>
      <h2 data-words>ถนนสายนี้ควร<br>ปรับอย่างไรให้ดีกับทุกคน</h2>
      <div class="purpose-num" data-animate><b>01</b><div><strong>พื้นที่ทางเท้าและทางข้าม</strong><span class="purpose-detail">ความกว้าง จุดพัก และความปลอดภัยในการเดิน</span></div></div>
      <div class="purpose-num" data-animate><b>02</b><div><strong>ร่มเงาและภูมิทัศน์</strong><span class="purpose-detail">ต้นไม้ วัสดุปูพื้น แสงสว่าง และทางระบายน้ำ</span></div></div>
      <div class="purpose-num" data-animate><b>03</b><div><strong>การเข้าถึงและผลกระทบ</strong><span class="purpose-detail">ทางลาด จุดจอดรถโดยสาร และผลต่อร้านค้าริมทาง</span></div></div>
      <div class="civic-notdecided" data-animate>${I("info")}<span>การรับฟังครั้งนี้ยังไม่ใช่การลงมติ หน่วยงานจะสรุปความเห็นและเสนอทางเลือกต่อคณะกรรมการหลังสิ้นสุดการรับฟัง</span></div>
    </div>
    <div class="civic-purpose-photo" data-animate>
      <figure class="media">
        <img class="kb" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Krabi%2C_Thailand_April_2025_street_and_covered_sidewalk.jpg/1280px-Krabi%2C_Thailand_April_2025_street_and_covered_sidewalk.jpg" alt="ถนนและทางเดินมีหลังคาในจังหวัดกระบี่ ประเทศไทย" loading="lazy">
        <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Krabi%2C_Thailand_April_2025_street_and_covered_sidewalk.jpg" target="_blank" rel="noopener">ภาพ: Sharon Hahn Darlin / Wikimedia Commons (CC BY 2.0)</a></figcaption>
      </figure>
    </div>
  </div>
  ${foot("วัตถุประสงค์และขอบเขตการรับฟัง", "02")}
</section>

<section class="slide civic-ink civic-map-slide">
  ${head("03", "พื้นที่โครงการ", "แผนที่โดยสังเขป")}
  <div class="content civic-map-page">
    <div>
      <div class="eyebrow" data-animate>จุดสำคัญที่ต้องพิจารณา</div>
      <h2 data-words>พื้นที่โครงการ<br>และจุดเชื่อมต่อหลัก</h2>
      <div class="civic-map-wrap" data-animate>
        <div class="hotspots civic-map" aria-label="แผนที่โครงการพร้อมจุดข้อมูล">
          <svg viewBox="0 0 760 390" preserveAspectRatio="none" role="img" aria-label="แผนที่ถนนตัวอย่างพร้อมทางเท้า ทางข้าม และจุดเชื่อมรถโดยสาร">
            <rect width="760" height="390" fill="#e9ddc5"/>
            <path d="M0 95 C130 70 240 120 360 98 C500 72 640 110 760 82 L760 0 L0 0Z" fill="#c9d5c2"/>
            <path d="M0 292 C130 260 260 310 410 286 C560 262 650 300 760 278 L760 390 L0 390Z" fill="#d8c9a7"/>
            <path d="M-30 236 C120 205 245 245 400 214 C570 180 640 220 790 190" fill="none" stroke="#fbf4e5" stroke-width="24"/>
            <path d="M-30 236 C120 205 245 245 400 214 C570 180 640 220 790 190" fill="none" stroke="#1f3f72" stroke-width="52" opacity=".9"/>
            <path d="M-30 222 C120 191 245 231 400 200 C570 166 640 206 790 176" fill="none" stroke="#1f3f72" stroke-width="8"/>
            <path d="M-30 250 C120 219 245 259 400 228 C570 194 640 234 790 204" fill="none" stroke="#c5a15a" stroke-width="7"/>
            <path d="M115 44 L150 360" fill="none" stroke="#fbf4e5" stroke-width="28"/>
            <path d="M115 44 L150 360" fill="none" stroke="#8b1e2d" stroke-width="18" opacity=".22"/>
            <path d="M500 40 L470 365" fill="none" stroke="#fbf4e5" stroke-width="28"/>
            <path d="M500 40 L470 365" fill="none" stroke="#1f3f72" stroke-width="18" opacity=".18"/>
            <path d="M250 95 C270 150 260 210 280 300" fill="none" stroke="#fbf4e5" stroke-width="14"/>
            <path d="M610 84 C600 145 625 220 604 300" fill="none" stroke="#fbf4e5" stroke-width="14"/>
            <g fill="#7b916f">
              <circle cx="200" cy="130" r="16"/><circle cx="214" cy="151" r="18"/><circle cx="183" cy="158" r="14"/>
              <circle cx="340" cy="305" r="18"/><circle cx="366" cy="318" r="14"/><circle cx="683" cy="115" r="17"/><circle cx="705" cy="138" r="13"/>
            </g>
            <g fill="#fbf4e5" stroke="#1f3f72" stroke-width="2">
              <rect x="335" y="170" width="60" height="50"/><rect x="520" y="245" width="48" height="42"/><rect x="160" y="112" width="42" height="36"/>
            </g>
            <g stroke="#fbf4e5" stroke-width="5" opacity=".88">
              <path d="M446 182L442 248"/><path d="M458 181L454 247"/><path d="M470 180L466 246"/><path d="M482 179L478 245"/>
            </g>
            <g fill="#fbf4e5" stroke="#1f3f72" stroke-width="2">
              <rect x="104" y="276" width="48" height="26"/><rect x="340" y="316" width="38" height="28"/><rect x="384" y="316" width="38" height="28"/>
            </g>
            <path d="M70 235 L690 178" stroke="#fbf4e5" stroke-width="3" stroke-dasharray="8 9" opacity=".9"/>
          </svg>
          <span class="civic-map-label" style="--x:23.7%;--y:33.8%" aria-hidden="true">ชุมชน</span>
          <span class="civic-map-label" style="--x:48%;--y:50.8%" aria-hidden="true">ตลาด</span>
          <span class="civic-map-label" style="--x:71.6%;--y:68.2%" aria-hidden="true">โรงเรียน</span>
          <button class="hotspot" style="--x:18.4%;--y:74.9%" aria-controls="civic-hs1" aria-label="จุดเชื่อมรถโดยสาร">1</button>
          <div class="hs-pop" id="civic-hs1" style="--x:18.4%;--y:74.9%" hidden><h3>จุดเชื่อมรถโดยสาร</h3><p>ปรับป้ายและพื้นที่รอให้พ้นแนวทางเดิน พร้อมทางลาดจากระดับถนน</p></div>
          <button class="hotspot" style="--x:61.8%;--y:55.1%" aria-controls="civic-hs2" aria-label="ทางข้ามหลัก">2</button>
          <div class="hs-pop" id="civic-hs2" style="--x:61.8%;--y:55.1%" hidden><h3>ทางข้ามหลัก</h3><p>เพิ่มเกาะพักกลางถนนและสัญญาณไฟที่มองเห็นได้ชัดในเวลากลางคืน</p></div>
          <button class="hotspot" style="--x:55.9%;--y:84.6%" aria-controls="civic-hs3" aria-label="ทางเท้าหน้าร้าน">3</button>
          <div class="hs-pop" id="civic-hs3" style="--x:55.9%;--y:84.6%" hidden><h3>ทางเท้าหน้าร้าน</h3><p>รักษาทางเข้าอาคารและกำหนดพื้นที่วางสินค้าไม่ให้กีดขวางทางเดิน</p></div>
        </div>
      </div>
    </div>
    <aside class="civic-map-facts">
      <div class="map-fact" data-animate><b>1.8 กม.</b><span class="map-fact-detail">แนวทางเท้าและทางข้ามที่อยู่ในขอบเขตการศึกษา</span></div>
      <div class="map-fact" data-animate><b>3 จุด</b><span class="map-fact-detail">จุดเชื่อมต่อหลักที่อาจต้องปรับตำแหน่งหรือรูปแบบ</span></div>
      <div class="map-fact" data-animate><b>2 ทางเลือก</b><span class="map-fact-detail">แนวทางเบื้องต้นที่ยังต้องทดลองกับสภาพหน้างาน</span></div>
      <div class="map-legend" data-animate>
        <div><i></i><span>ทางเท้าและทางข้ามที่เสนอ</span></div>
        <div><i style="background:#1f3f72"></i><span>ถนนและจุดเชื่อมรถโดยสาร</span></div>
        <div><i style="background:#8b1e2d"></i><span>จุดที่ต้องเก็บความคิดเห็นเพิ่มเติม</span></div>
      </div>
      <div class="civic-band" data-animate>${I("cursor-click")}<span>กดหมายเลขบนแผนที่เพื่อดูรายละเอียด</span></div>
    </aside>
  </div>
  ${foot("พื้นที่โครงการ · แผนที่และจุดข้อมูลโดยสังเขป", "03")}
</section>

<section class="slide">
  ${head("04", "แนวทางที่เสนอ", "ก่อนและหลัง")}
  <div class="content civic-ba-page">
    <div class="eyebrow" data-animate>ภาพจำลองแนวคิด · ไม่ใช่แบบก่อสร้าง</div>
    <h2 data-words>ทางเท้าเดิม<br>และทางเลือกที่เสนอ</h2>
    <div class="ba" data-label="เปรียบเทียบทางเท้าก่อนและหลังการปรับปรุง" data-animate>
      <div class="ba-pane" aria-label="สภาพทางเท้าปัจจุบัน">
        <svg viewBox="0 0 900 430" role="img">
          <rect width="900" height="430" fill="#d9ccb0"/>
          <rect y="0" width="900" height="120" fill="#b9c9b0"/>
          <rect y="120" width="900" height="72" fill="#6f7476"/>
          <rect y="192" width="900" height="88" fill="#8f9697"/>
          <path d="M0 170 H900 M0 194 H900 M0 218 H900" stroke="#f4e9d4" stroke-width="5" stroke-dasharray="30 24"/>
          <rect y="280" width="900" height="150" fill="#c2b291"/>
          <rect x="0" y="268" width="900" height="16" fill="#9ca4a0"/>
          <g fill="#3f4b53"><rect x="100" y="137" width="128" height="46" rx="8"/><rect x="390" y="132" width="160" height="48" rx="8"/><rect x="700" y="138" width="112" height="44" rx="8"/></g>
          <g fill="#f4e9d4"><circle cx="132" cy="160" r="12"/><circle cx="164" cy="160" r="12"/><circle cx="430" cy="156" r="13"/><circle cx="474" cy="156" r="13"/><circle cx="722" cy="160" r="11"/><circle cx="750" cy="160" r="11"/></g>
          <g fill="#52655b"><circle cx="805" cy="100" r="42"/><rect x="797" y="102" width="16" height="78"/></g>
          <g stroke="#5d5144" stroke-width="5" fill="none"><path d="M40 285 V390"/><path d="M75 285 V390"/><path d="M835 285 V390"/></g>
          <text x="50" y="330" font-family="Sarabun, sans-serif" font-size="22" fill="#4b4035">ทางเดินแคบ</text>
          <text x="50" y="362" font-family="Sarabun, sans-serif" font-size="18" fill="#5f554b">ไม่มีร่มเงา · ต้องหลบรถ</text>
        </svg>
      </div>
      <div class="ba-pane" aria-label="ข้อเสนอทางเท้าหลังปรับปรุง">
        <svg viewBox="0 0 900 430" role="img">
          <rect width="900" height="430" fill="#d9ccb0"/>
          <rect y="0" width="900" height="120" fill="#8eae86"/>
          <rect y="120" width="900" height="66" fill="#6f7476"/>
          <rect y="186" width="900" height="88" fill="#8f9697"/>
          <path d="M0 166 H900 M0 190 H900 M0 213 H900" stroke="#f4e9d4" stroke-width="5" stroke-dasharray="30 24"/>
          <rect y="274" width="900" height="156" fill="#cbb995"/>
          <path d="M0 320 H900" stroke="#fbf4e5" stroke-width="4" stroke-dasharray="24 16"/>
          <rect x="0" y="274" width="900" height="14" fill="#c5a15a"/>
          <g fill="#3f4b53"><rect x="100" y="137" width="128" height="40" rx="8"/><rect x="390" y="134" width="160" height="42" rx="8"/><rect x="700" y="139" width="112" height="38" rx="8"/></g>
          <g fill="#52655b"><circle cx="120" cy="74" r="25"/><rect x="116" y="74" width="9" height="52"/><circle cx="265" cy="70" r="28"/><rect x="260" y="73" width="10" height="55"/><circle cx="575" cy="72" r="25"/><rect x="571" y="73" width="9" height="54"/><circle cx="780" cy="70" r="28"/><rect x="775" y="73" width="10" height="55"/></g>
          <g fill="#f1d79c"><rect x="307" y="342" width="174" height="8" rx="4"/><rect x="330" y="326" width="128" height="8" rx="4"/></g>
          <g fill="none" stroke="#1f3f72" stroke-width="3"><circle cx="460" cy="362" r="10"/><path d="M440 385h40l8 18h-56z"/></g>
          <text x="50" y="345" font-family="Sarabun, sans-serif" font-size="22" fill="#2f4054">ทางเดินกว้างและต่อเนื่อง</text>
          <text x="50" y="385" font-family="Sarabun, sans-serif" font-size="18" fill="#4e5a69">มีร่มเงา · ทางลาด · พื้นที่พัก</text>
        </svg>
      </div>
      <span class="ba-label l">ก่อนปรับปรุง</span><span class="ba-label r">ข้อเสนอเบื้องต้น</span>
    </div>
    <div class="ba-notes" data-animate>
      <div><b>ทางเดินต่อเนื่อง</b><span class="ba-note-detail">เว้นพื้นที่ว่างอย่างน้อย 1.5 เมตรสำหรับผู้ใช้รถเข็นและรถเด็ก</span></div>
      <div><b>ร่มเงาและที่นั่ง</b><span class="ba-note-detail">ทดลองตำแหน่งต้นไม้และที่นั่งโดยไม่บดบังทางเข้าอาคาร</span></div>
      <div><b>จุดข้ามปลอดภัย</b><span class="ba-note-detail">เพิ่มไฟส่องสว่างและเกาะพัก โดยยังต้องตรวจวัดการมองเห็นหน้างาน</span></div>
    </div>
    <p class="ba-disclaimer" data-animate>ภาพจำลองใช้เพื่อสื่อแนวคิดเท่านั้น วัสดุ ตำแหน่งต้นไม้ และรายละเอียดทางวิศวกรรมจะปรับตามผลการรับฟัง</p>
  </div>
  ${foot("แนวทางเบื้องต้น · เลื่อนแถบเพื่อเปรียบเทียบ", "04")}
</section>

<section class="slide civic-impact-slide civic-ink">
  ${head("05", "ผลกระทบและประโยชน์", "ข้อควรพิจารณา")}
  <div class="content">
    <div class="eyebrow" data-animate>ผลลัพธ์ที่คาดหมายและสิ่งที่ต้องบริหาร</div>
    <h2 data-words>ประโยชน์ที่ชัดเจน<br>พร้อมผลกระทบที่ต้องดูแล</h2>
    <div class="matrix civic-impact">
      <div class="era old" data-animate>
        <h3>${I("warning-circle")}สิ่งที่ต้องบริหาร</h3>
        <ul>
          <li>ช่วงก่อสร้างอาจกระทบทางเข้าร้านค้าและที่จอดรถบางส่วน</li>
          <li>ตำแหน่งต้นไม้ต้องหลีกเลี่ยงระบบสาธารณูปโภคใต้ดิน</li>
          <li>การเปลี่ยนจุดจอดรถโดยสารต้องประสานผู้ให้บริการและผู้ใช้ประจำ</li>
        </ul>
      </div>
      <div class="era now" data-animate>
        <h3>${I("path")}ประโยชน์ที่คาดว่าจะได้รับ</h3>
        <ul>
          <li>ทางเดินต่อเนื่องและเข้าถึงได้สำหรับผู้ใช้รถเข็น</li>
          <li>ร่มเงาเพิ่มขึ้นและมีจุดพักระหว่างทาง</li>
          <li>ทางข้ามชัดเจนขึ้น ลดความเสี่ยงในการเดินข้ามถนน</li>
        </ul>
      </div>
    </div>
    <div class="impact-foot" data-animate><span><strong>หมายเหตุ:</strong> ตัวเลขผลกระทบเป็นค่าประมาณจากแบบเบื้องต้น ต้องตรวจสอบกับชุมชนและหน่วยงานเจ้าของพื้นที่ก่อนสรุป</span><span class="tag">ข้อเสนอเบื้องต้น / ยังไม่ได้รับอนุมัติ</span></div>
  </div>
  ${foot("ผลกระทบและประโยชน์ · ข้อมูลเบื้องต้นเพื่อรับฟัง", "05")}
</section>

<section class="slide">
  ${head("๐๖", "ลำดับเวลา", "การรับฟังถึงการก่อสร้าง")}
  <div class="content civic-time-layout">
    <div class="civic-time-main">
      <div class="eyebrow" data-animate>กระบวนการโดยสังเขป</div>
      <h2 data-words>จากเสียงของชุมชน<br>สู่การออกแบบที่ตรวจสอบได้</h2>
      <ol class="timeline civic-timeline">
        <li data-animate><time>ม.ค. ๒๕๗๐</time><strong>รับฟังความคิดเห็น</strong><span class="timeline-detail">เปิดรับทั้งเวทีสาธารณะ ออนไลน์ และช่องทางเขียน</span></li>
        <li data-animate><time>ก.พ. ๒๕๗๐</time><strong>สรุปและตอบกลับ</strong><span class="timeline-detail">เผยแพร่สรุปความเห็นและคำชี้แจงต่อสาธารณะ</span></li>
        <li data-animate><time>มี.ค.–มิ.ย. ๒๕๗๐</time><strong>ออกแบบรายละเอียด</strong><span class="timeline-detail">ปรับแบบและตรวจสอบกับหน้างานและผู้เกี่ยวข้อง</span></li>
        <li data-animate><time>ก.ค. ๒๕๗๐</time><strong>พิจารณาก่อสร้าง</strong><span class="timeline-detail">เสนอทางเลือกที่ปรับปรุงแล้วต่อคณะกรรมการ</span></li>
      </ol>
    </div>
    <aside class="civic-time-card" data-animate>
      <div class="time-orbit">${I("megaphone-simple")}</div>
      <b>๔ ช่วงเวลา</b>
      <p>ฟัง · สรุป · ออกแบบ · พิจารณา<br>ทุกช่วงมีเอกสารเผยแพร่ให้ตรวจสอบ</p>
      <div class="civic-band">${I("calendar-check")}เปิดรับถึง ๒๖ ม.ค. ๒๕๗๐</div>
    </aside>
    <div class="consult-status" data-animate><span class="civic-notdecided">${I("info")}ยังไม่มีการตัดสินใจเลือกแนวทางหรืออนุมัติงบประมาณ</span></div>
  </div>
  ${foot("ลำดับเวลา · ข้อมูลตัวอย่างเพื่อจัดวางเทมเพลต", "๐๖")}
</section>

<section class="slide civic-ink civic-faq-slide">
  ${head("07", "คำถามที่พบบ่อย", "กดการ์ดเพื่ออ่านคำตอบ")}
  <div class="content">
    <div class="eyebrow" data-animate>ข้อสงสัยก่อนแสดงความคิดเห็น</div>
    <h2 data-words>ตอบคำถามหลัก<br>ก่อนร่วมแสดงความเห็น</h2>
    <div class="faq-grid">
      <button class="flip card" data-animate data-print="back" aria-label="คำถาม: จะตัดสินใจแล้วหรือยัง">
        <span class="flip-front"><span class="faq-watermark" aria-hidden="true">?</span><span class="faq-num">01</span><h3>จะตัดสินใจแล้วหรือยัง</h3><span class="faq-hint" data-print="hide">กดเพื่ออ่านคำตอบ →</span></span>
        <span class="flip-back"><span class="faq-num">01</span><span class="faq-back-q">จะตัดสินใจแล้วหรือยัง</span><h3>ยังไม่มีการตัดสินใจ</h3><p>การรับฟังนี้เปิดไว้เพื่อรวบรวมความคิดเห็นและข้อกังวล หน่วยงานจะยังไม่เลือกแนวทางจนกว่าจะสรุปผลและเสนอต่อคณะกรรมการ</p><span class="faq-hint" data-print="hide">กดอีกครั้งเพื่อกลับ →</span></span>
      </button>
      <button class="flip card" data-animate data-print="back" aria-label="คำถาม: ร้านค้าจะได้รับผลกระทบหรือไม่">
        <span class="flip-front"><span class="faq-watermark" aria-hidden="true">?</span><span class="faq-num">02</span><h3>ร้านค้าจะได้รับผลกระทบหรือไม่</h3><span class="faq-hint" data-print="hide">กดเพื่ออ่านคำตอบ →</span></span>
        <span class="flip-back"><span class="faq-num">02</span><span class="faq-back-q">ร้านค้าจะได้รับผลกระทบหรือไม่</span><h3>มีแผนดูแลระหว่างก่อสร้าง</h3><p>แบบเบื้องต้นกำหนดให้คงทางเข้าอาคารและประสานงานเป็นรายจุด โดยยังต้องรับฟังข้อเสนอเรื่องเวลาก่อสร้างและทางเดินสำรอง</p><span class="faq-hint" data-print="hide">กดอีกครั้งเพื่อกลับ →</span></span>
      </button>
      <button class="flip card" data-animate data-print="back" aria-label="คำถาม: ความคิดเห็นจะถูกนำไปใช้อย่างไร">
        <span class="flip-front"><span class="faq-watermark" aria-hidden="true">?</span><span class="faq-num">03</span><h3>ความคิดเห็นจะถูกนำไปใช้อย่างไร</h3><span class="faq-hint" data-print="hide">กดเพื่ออ่านคำตอบ →</span></span>
        <span class="flip-back"><span class="faq-num">03</span><span class="faq-back-q">ความคิดเห็นจะถูกนำไปใช้อย่างไร</span><h3>สรุปและตอบกลับสาธารณะ</h3><p>ทุกช่องทางใช้ชุดคำถามเดียวกัน ทีมออกแบบจะจัดกลุ่มความเห็นและเผยแพร่คำตอบว่าข้อใดนำไปปรับแบบ ข้อใดต้องศึกษาเพิ่ม</p><span class="faq-hint" data-print="hide">กดอีกครั้งเพื่อกลับ →</span></span>
      </button>
    </div>
  </div>
  ${foot("คำถามที่พบบ่อย · แตะการ์ดเพื่ออ่านคำตอบ", "07")}
</section>

<section class="slide civic-channels-slide civic-ink">
  ${head("08", "ช่องทางการแสดงความคิดเห็น", "ร่วมแสดงความเห็น")}
  <div class="content channel-layout">
    <div class="channel-main">
      <div class="eyebrow" data-animate>เลือกช่องทางที่สะดวก</div>
      <h2 data-words>ส่งความเห็นได้<br>ถึง 26 มกราคม 2570</h2>
      <div class="table-scroll" data-animate>
        <table class="mini-table">
          <thead><tr><th>ช่องทาง</th><th>รายละเอียด</th><th>ช่วงเวลา</th></tr></thead>
          <tbody>
            <tr><td><strong>แบบฟอร์มออนไลน์</strong></td><td>example.org (ลิงก์ตัวอย่าง)</td><td>ตลอด 24 ชั่วโมง</td></tr>
            <tr><td><strong>เวทีรับฟัง</strong></td><td>ศูนย์ชุมชนตัวอย่าง อาคาร 2</td><td>18 ม.ค. 2570 · 17.00–20.00</td></tr>
            <tr><td><strong>อีเมล</strong></td><td>sidewalk@example.org</td><td>ภายใน 26 ม.ค. 2570</td></tr>
            <tr><td><strong>กล่องความเห็น</strong></td><td>สำนักงานเขตตัวอย่าง ชั้น 1</td><td>วันทำการ 08.30–16.30</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <aside class="channel-side" data-animate>
      ${I("chat-circle-dots")}
      <h3>ความคิดเห็นทุกช่องทาง<br>ถูกบันทึกในชุดเดียวกัน</h3>
      <p>ไม่ต้องเตรียมคำศัพท์เทคนิค เล่าเหตุการณ์ที่พบเห็นและสิ่งที่ต้องการให้ดีขึ้นได้ตามจริง</p>
      <ul><li>ระบุตำแหน่งหรือช่วงถนนหากทำได้</li><li>แจ้งว่าความเห็นเกี่ยวกับการเดินหรือการเข้าถึง</li><li>ไม่ต้องแนบข้อมูลส่วนบุคคลเกินจำเป็น</li></ul>
      <div class="civic-band">${I("shield-check")}ข้อมูลถูกใช้เพื่อการศึกษาโครงการนี้</div>
    </aside>
  </div>
  ${foot("ช่องทางการแสดงความคิดเห็น · ข้อมูลติดต่อเป็นตัวอย่าง", "08")}
</section>

<section class="slide">
  ${head("09", "สรุปและกำหนดการ", "เสียงของคุณมีความหมาย")}
  <div class="content l-split civic-close">
    <div class="civic-close-copy">
      <div class="eyebrow" data-animate>เชิญร่วมแสดงความคิดเห็น</div>
      <h2 data-words>ทางเดินที่ดีขึ้น<br>เริ่มจากการฟังกัน</h2>
      <p class="lead" data-animate>มาร่วมบอกว่าพื้นที่ใดใช้งานยาก จุดใดควรปรับ และสิ่งที่ต้องดูแลระหว่างการก่อสร้าง</p>
      <div class="close-dates" data-animate>
        <!-- SAMPLE_QR -->
        <ul>
          <li>${I("calendar-check")}รับฟังถึง <strong>26 มกราคม 2570</strong></li>
          <li>${I("map-pin")}เวทีสาธารณะ 18 มกราคม 2570</li>
          <li>${I("globe")}example.org (ลิงก์ตัวอย่าง)</li>
          <li>${I("phone")}โทร 02-000-0000 ต่อ 123</li>
        </ul>
      </div>
      <div class="civic-notdecided" data-animate style="margin-top:16px">${I("info")}<span>โครงการยังอยู่ในขั้นรับฟัง ความคิดเห็นจะถูกสรุปและเผยแพร่ก่อนการพิจารณาเลือกแนวทาง</span></div>
    </div>
    <figure class="media" data-zoom data-animate>
      <img class="kb" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/DZ6_4076_A_quiet_wooden_walkway_winds_beside_a_calm_river_in_Ban_Noen_Phra_Rayong_Thailand_shaded_by_overhanging_tree_branches_on_a_peaceful_morning.jpg/1920px-DZ6_4076_A_quiet_wooden_walkway_winds_beside_a_calm_river_in_Ban_Noen_Phra_Rayong_Thailand_shaded_by_overhanging_tree_branches_on_a_peaceful_morning.jpg" alt="ทางเดินไม้เลียบคลองที่ร่มรื่นในจังหวัดระยอง" loading="lazy">
      <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DZ6_4076_A_quiet_wooden_walkway_winds_beside_a_calm_river_in_Ban_Noen_Phra_Rayong_Thailand_shaded_by_overhanging_tree_branches_on_a_peaceful_morning.jpg" target="_blank" rel="noopener">ภาพ: PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
    </figure>
  </div>
  ${foot("เทศบาลนครตัวอย่าง · ขอบคุณสำหรับความคิดเห็น", "09")}
</section>
`),
};
