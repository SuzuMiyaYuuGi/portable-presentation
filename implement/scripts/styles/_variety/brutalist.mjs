// Brutalist Manifesto: a rallying internal-culture campaign built from hard ink slabs,
// poster-scale claims, blue/yellow signal fields, and tactile pledge cards.
const S = '[data-style="brutalist"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>คณะทำงานวัฒนธรรมตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · MANIFESTO 01</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;
const icon = (name, cls = '') => `<span class="ph-icon ${cls}" data-phosphor-icon="${name}" data-phosphor-weight="fill" aria-hidden="true"></span>`;

export default {
  id: "brutalist",
  extends: true,
  category: "nonprofit",
  register: "storytelling",
  transition: "shutter",
  routing: {
    useWhen: "A campaign, internal-culture manifesto, rallying keynote, or activist brief needs direct language and unstoppable poster energy",
    fonts: "Archivo EN · Mitr TH",
    grammar: "hard black rules, poster-scale claims, offset primary-color slabs, oversized watermark numerals, bold icon stamps, abrupt shutter reveals",
    avoid: "fake mess, low-contrast collages, slurs or personal attacks, decorative chaos that hides meaning, soft corporate cards",
  },
  credits: "Stephen and Helen Jones via Wikimedia Commons (CC BY-SA 2.0); photos used as campaign illustration only",
  css: String.raw`
html${S}{--a1:#e32b22;--a2:#111;--a3:#1557ff;--yellow:#f0e62c;--paper:#f8f1d9;--grad:linear-gradient(90deg,#e32b22,#e32b22);--bg0:#f0e62c;--bg1:#f6eece;--ink:#111;--muted:#292929;--line:#111;--glass:#f8f1d9;--soft:#e0d535;--on-a1:#fff;--slide-bg:#f0e62c;--media-r:0px;--person-r:0px;--hdr-ink:#111;--hdr-muted:#292929;--hdr-accent:#a51f1a;--th-ink:#fff;
  --sans:"Archivo","Mitr","Leelawadee UI",Tahoma,sans-serif;--display:"Archivo","Mitr","Arial Black",Impact,sans-serif}
${S} .bg{background:
  radial-gradient(circle at 82% 10%,rgba(21,87,255,.42) 0 24vw,transparent 24.1vw),
  radial-gradient(circle at 11% 92%,rgba(227,43,34,.31) 0 23vw,transparent 23.1vw),
  linear-gradient(120deg,#f0e62c,#f7ed64 45%,#f0e62c)}
${S} .bg::before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,rgba(17,17,17,.22) 1.4px,transparent 1.5px);background-size:22px 22px;mask-image:linear-gradient(115deg,#000,transparent 60%,#000)}
${S} .bg::after{content:"";inset:auto -12vw -22vh auto;width:56vw;height:112vh;opacity:1;background:#1557ff;transform:rotate(-9deg);border-left:14px solid #111}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:32px 42px 20px;background:
  linear-gradient(90deg,rgba(255,255,255,.22),transparent 38%,rgba(21,87,255,.055)),
  repeating-linear-gradient(0deg,rgba(17,17,17,.045) 0 2px,transparent 2px 10px),
  var(--slide-bg);box-shadow:inset 0 0 0 2px rgba(17,17,17,.15)}
${S} .slide::before{height:16px;background:#111}
${S} .slide::after{display:block;content:"SAY";right:2vw;top:28%;font-family:var(--display);font-size:clamp(110px,16vw,220px);letter-spacing:-.08em;color:rgba(227,43,34,.11);-webkit-text-stroke:3px rgba(17,17,17,.08);opacity:1;transform:rotate(-7deg)}
${S} .slide:nth-child(3n+1)::after{content:"NOW";color:rgba(21,87,255,.1)}
${S} .slide:nth-child(3n)::after{content:"WE";color:rgba(17,17,17,.08)}
${S} .header{height:58px;align-items:flex-start;padding-bottom:10px;border-bottom:6px solid #111}
${S} .mark{width:52px;height:52px;border-radius:0;background:#111;color:#f0e62c;border:3px solid #111;box-shadow:7px 7px 0 #e32b22;font-size:19px;font-weight:900;transform:rotate(-2deg)}
${S} .brand-text strong{font-size:15px;font-weight:900;letter-spacing:.01em;color:#111;line-height:1.35}
${S} .brand-text span{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#292929}
${S} .kicker{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#292929}
${S} .kicker b{font-size:13px;color:#8f1d18}
${S} .footer{border-top:4px solid #111;padding-top:7px;color:#111;font-size:12.5px}
html${S} .slide .footer span:last-child{background:#111!important;color:#f0e62c!important;padding:4px 9px;border-radius:0;border:2px solid #111;font-weight:900}
${S} h1,${S} h2,${S} h3,${S} .quote{font-family:var(--display);color:#111;letter-spacing:-.015em;line-height:1.26}
${S} h1{font-size:clamp(48px,6.6vw,82px);line-height:1.22;font-weight:900}
${S} h2{font-size:clamp(35px,4.7vw,60px);line-height:1.27;margin-bottom:12px;font-weight:900}
${S} h3{font-weight:900;line-height:1.34}
${S} p,${S} li{font-family:var(--sans);color:#292929;line-height:1.6}
${S} .lead{font-size:clamp(17px,1.8vw,22px);font-weight:500;line-height:1.62;color:#1d1d1d}
${S} .eyebrow{font-size:12px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;color:#8f1d18;margin-bottom:9px}
${S} .eyebrow::before{width:18px;height:8px;border-radius:0;background:#111;box-shadow:5px 0 0 #e32b22;margin-bottom:2px}
${S} .grad,${S} .big-number,${S} .spot-num,${S} .quote::before{background:none;color:#a51f1a;-webkit-text-fill-color:currentColor;animation:none}
${S} .tag,${S} .pill{border-radius:0;background:#f8f1d9;color:#111;border:2px solid #111;box-shadow:3px 3px 0 #111;font-weight:800;backdrop-filter:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{border-radius:0;background:linear-gradient(145deg,#f8f1d9,#f1e6bd);border:3px solid #111;box-shadow:8px 8px 0 #111;backdrop-filter:none;transition:transform .24s ease,box-shadow .24s ease}
${S} .card:hover,${S} .era:hover,${S} .flow-step:hover{border-color:#111;transform:translate(-2px,-2px);box-shadow:10px 10px 0 #e32b22}
${S} .mini-table th{background:#111!important;color:#fff!important;border-bottom:3px solid #111;text-transform:uppercase;letter-spacing:.08em;font-size:12px}
${S} .mini-table td{background:#f8f1d9!important;color:#292929!important;border-bottom:2px solid #111}
${S} .fill{background:linear-gradient(90deg,#e32b22,#1557ff)}
${S} .track{background:#e6dba0;border:2px solid #111;border-radius:0;height:15px}
${S} .slide.active [data-animate]{animation-name:brutSlam}
${S} .slide.active [data-words] .w{animation-name:brutWord}
@keyframes brutSlam{from{opacity:0;transform:translate(-18px,-14px) scale(1.035) rotate(-.8deg)}to{opacity:1;transform:none}}
@keyframes brutWord{from{opacity:0;transform:scale(1.22) translateX(-.18em)}to{opacity:1;transform:none}}
${S} .ph-icon{width:28px;height:28px}
${S} .brut-stage{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(270px,.5fr);gap:clamp(28px,4.2vw,58px);align-items:center;position:relative}
${S} .brut-claim{position:relative;padding:26px 29px 28px;background:linear-gradient(145deg,#f8f1d9,#f0e2aa);border:4px solid #111;box-shadow:12px 12px 0 #e32b22;transform:rotate(-.7deg);isolation:isolate}
${S} .brut-claim::before{content:"";position:absolute;inset:8px;border:2px solid #111;pointer-events:none}
${S} .brut-claim::after{content:"NO PERMISSION NEEDED";position:absolute;right:-18px;bottom:14px;z-index:3;background:#1557ff;color:#fff;border:3px solid #111;padding:6px 10px;font:900 12px/1.2 var(--sans);letter-spacing:.06em;transform:rotate(-4deg);box-shadow:5px 5px 0 #111}
${S} .brut-claim h1{max-width:710px;font-size:clamp(46px,6.2vw,78px)}
${S} .brut-claim .lead{max-width:640px;margin-top:17px;font-weight:600}
${S} .brut-ticker{margin-top:18px;background:#111;color:#f0e62c;border:2px solid #111;padding:7px 0;font:900 12px/1.3 var(--sans);letter-spacing:.12em;text-transform:uppercase}
${S} .brut-side{position:relative;min-height:420px;display:grid;place-items:center}
${S} .brut-side::before{content:"01";position:absolute;font-family:var(--display);font-size:250px;line-height:1;color:#111;opacity:.1;transform:rotate(8deg)}
${S} .brut-side-card{position:relative;z-index:2;width:100%;min-height:330px;padding:22px;background:linear-gradient(160deg,#1557ff,#0d39a8);border:4px solid #111;box-shadow:11px 11px 0 #f0e62c;color:#fff;display:flex;flex-direction:column;justify-content:space-between;transform:rotate(2deg)}
${S} .brut-side-card .ph-icon{width:62px;height:62px;color:#f0e62c;filter:drop-shadow(4px 4px 0 #111)}
${S} .brut-side-card strong{display:block;font-family:var(--display);font-size:36px;line-height:1.18;color:#fff;margin-top:16px}
${S} .brut-side-card span{display:block;font-size:14px;line-height:1.5;color:#fff;margin-top:8px}
${S} .brut-agenda-layout{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(250px,.36fr);gap:clamp(24px,3.8vw,48px);align-items:center}
${S} .brut-agenda{grid-template-columns:1fr;gap:2px;counter-reset:ag}
${S} .brut-agenda li{grid-template-columns:62px 1fr;gap:2px 15px;padding:8px 0;border-bottom:3px solid #111}
${S} .brut-agenda li>b{grid-row:span 2;display:grid;place-items:center;width:50px;height:48px;background:#111;color:#f0e62c;font-family:var(--display);font-size:25px;transform:rotate(-2deg)}
${S} .brut-agenda li>span{font-family:var(--display);font-size:18px;color:#111;line-height:1.35}
${S} .brut-agenda li>small{font-size:13.5px;color:#292929;line-height:1.45}
${S} .brut-agenda-stamp{position:relative;min-height:360px;display:grid;place-items:center;isolation:isolate}
${S} .brut-seal{position:relative;z-index:1;width:268px;height:268px;overflow:visible;transform:rotate(-8deg);filter:drop-shadow(13px 13px 0 #1557ff)}
${S} .brut-seal-disc{fill:#e32b22;stroke:#111;stroke-width:5}
${S} .brut-seal-ring{fill:none;stroke:#111;stroke-width:4;stroke-dasharray:7 8}
${S} .brut-seal-text{fill:#111;font-family:var(--display);font-size:18px;font-weight:900;letter-spacing:.06em}
${S} .brut-stamp-icon{position:absolute;inset:0;z-index:2;display:grid;place-items:center;transform:rotate(8deg);pointer-events:none}
${S} .brut-stamp-icon .ph-icon{width:72px;height:72px;color:#fff;filter:drop-shadow(3px 3px 0 #111)}
${S} .brut-spotlight{--slide-bg:#a51f1a;--ink:#fff;--muted:#fff;--hdr-ink:#fff;--hdr-muted:#fff;--hdr-accent:#f0e62c;background:
  radial-gradient(circle at 78% 24%,rgba(240,230,44,.27),transparent 24%),
  linear-gradient(135deg,#a51f1a,#e32b22 65%,#b42720);border:5px solid #111;box-shadow:14px 14px 0 #111;color:#fff;overflow:hidden}
${S} .brut-spotlight::before{height:16px;background:#f0e62c}
${S} .brut-spotlight::after{content:"100";right:1vw;top:25%;color:rgba(17,17,17,.2);-webkit-text-stroke:3px rgba(240,230,44,.36);opacity:1}
${S} .brut-spotlight .header{background:#111;padding:8px 10px;margin:0 -10px;border-bottom:3px solid #f0e62c}
${S} .brut-spotlight .mark{background:#f0e62c;color:#111;box-shadow:7px 7px 0 #111}
${S} .brut-spotlight .brand-text strong,${S} .brut-spotlight .brand-text span,${S} .brut-spotlight .kicker{color:#fff!important}
${S} .brut-spotlight .kicker b{color:#f0e62c!important}
${S} .brut-spotlight .footer{border-top-color:#f0e62c;color:#fff}
html${S} .slide.brut-spotlight .footer span:last-child{background:#f0e62c!important;color:#111!important}
html${S} .slide.brut-spotlight .footer span:first-child{background:#111!important;color:#fff!important;padding:3px 7px}
${S} .brut-spotlight .eyebrow{color:#f0e62c!important}
${S} .brut-spotlight .eyebrow::before{background:#f0e62c;box-shadow:5px 0 0 #111}
${S} .brut-spotlight h2,${S} .brut-spotlight .lead,${S} .brut-spotlight p{color:#fff!important}
${S} .brut-spotlight .spot-num{color:#f0e62c!important;text-shadow:7px 7px 0 #111;font-size:clamp(115px,18vw,220px)}
${S} .brut-spotlight .spot-num small{color:#fff}
${S} .brut-spotlight .stat-label{color:#fff}
${S} .brut-spotlight .card{--ink:#111;--muted:#292929;background:#f8f1d9;color:#111;box-shadow:8px 8px 0 #f0e62c}
${S} .brut-spotlight .card h3,${S} .brut-spotlight .card p{color:#111!important}
${S} .brut-compare-layout{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(230px,.38fr);gap:26px;align-items:center}
${S} .brut-compare{grid-template-columns:1fr 1fr;gap:0;border:4px solid #111;box-shadow:11px 11px 0 #1557ff}
${S} .brut-compare .era{border:0;box-shadow:none;min-height:335px;padding:23px 24px;position:relative}
${S} .brut-compare .era.old{background:linear-gradient(145deg,#f8f1d9,#e4d7ae);border-right:4px solid #111}
${S} .brut-compare .era.now{background:#7c1713;color:#fff}
${S} .brut-compare .era.now li{color:#fff!important}
${S} .brut-compare .era h3{font-size:26px;margin-bottom:12px}
${S} .brut-compare .era.now h3,${S} .brut-compare .era.now li{color:#fff}
${S} .brut-compare .era ul{padding-left:0;list-style:none;font-size:15.5px;line-height:1.52}
${S} .brut-compare .era li{padding:8px 0 8px 24px;border-bottom:1px solid rgba(17,17,17,.22);position:relative}
${S} .brut-compare .era li::before{content:"×";position:absolute;left:0;top:5px;font-weight:900;color:#a51f1a}
${S} .brut-compare .era.now li{border-bottom-color:rgba(255,255,255,.3)}
${S} .brut-compare .era.now li::before{content:"→";color:#f0e62c}
${S} .brut-compare-side{position:relative;padding:22px;background:#111;color:#f0e62c;border:3px solid #111;box-shadow:8px 8px 0 #e32b22;text-align:center;transform:rotate(2deg)}
${S} .brut-compare-side .ph-icon{width:46px;height:46px;margin:0 auto 12px;color:#f0e62c}
${S} .brut-compare-side strong{display:block;font-family:var(--display);font-size:25px;line-height:1.3;color:#f0e62c}
${S} .brut-compare-side span{display:block;font-size:13.5px;line-height:1.5;color:#fff;margin-top:8px}
${S} .brut-photo{--scrim:linear-gradient(90deg,rgba(0,0,0,.94) 0%,rgba(0,0,0,.82) 42%,rgba(0,0,0,.18) 72%,rgba(0,0,0,.08) 100%);--cover-ink:#fff;--cover-muted:#f8f1d9}
${S} .brut-photo .cover-media::before{content:"";position:absolute;inset:0;z-index:2;background:repeating-linear-gradient(0deg,rgba(255,255,255,.055) 0 2px,transparent 2px 7px);pointer-events:none}
${S} .brut-photo .content{max-width:min(700px,62vw);z-index:3}
${S} .brut-photo .header{position:relative;z-index:4;background:#111;padding:8px 10px;margin:0 -10px;border-bottom:3px solid #f0e62c}
${S} .brut-photo .mark{background:#f0e62c;color:#111;box-shadow:7px 7px 0 #e32b22}
${S} .brut-photo .brand-text strong,${S} .brut-photo .brand-text span,${S} .brut-photo .kicker{color:#fff!important}
${S} .brut-photo .kicker b{color:#f0e62c!important;background:#111;padding:2px 5px}
${S} .brut-photo .footer{position:relative;z-index:4;border-top-color:#f0e62c;color:#fff}
html${S} .slide.brut-photo .footer span:first-child{background:#111!important;color:#fff!important;padding:3px 7px}
${S} .brut-photo h2{color:#fff;text-shadow:4px 4px 0 rgba(0,0,0,.5)}
${S} .brut-photo .lead{color:#fff}
${S} .brut-photo .eyebrow{color:#f0e62c!important}
${S} .brut-photo .ph-icon{color:#f0e62c}
${S} .brut-photo-caption a{color:inherit;text-decoration:underline;text-decoration-color:rgba(240,230,44,.75);text-underline-offset:2px}
${S} .brut-photo-caption{position:absolute;right:24px;bottom:16px;z-index:4;background:#111;color:#fff;padding:5px 8px;font-size:13.5px;line-height:1.35;border:1px solid #f0e62c}
${S} .brut-flow .flow-step{min-height:188px;text-align:left;padding:17px 17px 19px;background:linear-gradient(145deg,#f8f1d9,#efe2b4);position:relative;overflow:visible}
${S} .brut-flow .flow-step:nth-child(2){background:linear-gradient(145deg,#eef2ff,#dbe4ff)}
${S} .brut-flow .flow-step:nth-child(3){background:linear-gradient(145deg,#fff4e5,#ffddad)}
${S} .brut-flow .flow-step:nth-child(4){background:linear-gradient(145deg,#f9dfdd,#f4c9c6)}
${S} .brut-flow .flow-step .pill{width:40px;height:40px;display:grid;place-items:center;margin:0 0 11px;border-radius:0;background:#111;color:#f0e62c;border:2px solid #111;box-shadow:3px 3px 0 #e32b22;font-size:15px}
${S} .brut-flow .flow-step .ph-icon{width:32px;height:32px;color:#e32b22;margin-bottom:8px}
${S} .brut-flow .flow-step strong{font-family:var(--display);font-size:17px;color:#111;line-height:1.35}
${S} .brut-flow .flow-step span{font-size:13.5px;line-height:1.5;color:#292929}
${S} .brut-flow .flow-step:not(:last-child)::after{content:"→";right:-18px;top:80px;font-size:30px;color:#111;background:#f0e62c;border:2px solid #111;width:30px;height:30px;display:grid;place-items:center;-webkit-text-fill-color:currentColor}
${S} .brut-quote-layout{display:grid;grid-template-columns:minmax(250px,.38fr) minmax(0,1fr);gap:clamp(28px,4vw,54px);align-items:center}
${S} .brut-quote-stack{position:relative;min-height:350px}
${S} .brut-quote-stack::before{content:"";position:absolute;inset:3% 12% 7% 3%;background:#1557ff;border:4px solid #111;box-shadow:10px 10px 0 #e32b22;transform:rotate(-4deg)}
${S} .brut-quote-stack::after{content:"";position:absolute;inset:12% 2% 0 17%;background:#f8f1d9;border:4px solid #111;transform:rotate(4deg)}
${S} .brut-quote-stack .ph-icon{position:absolute;z-index:3;left:24%;top:24%;width:76px;height:76px;color:#111}
${S} .brut-quote-stack strong{position:absolute;z-index:3;right:9%;bottom:15%;font-family:var(--display);font-size:36px;line-height:1.15;color:#111;text-align:right;transform:rotate(2deg)}
${S} .brut-quote{font-family:var(--display);font-weight:900;font-size:clamp(31px,4.1vw,55px);line-height:1.4;color:#111;max-width:820px}
${S} .brut-quote::before{font-size:74px;line-height:.65;margin-bottom:10px;color:#a51f1a}
${S} .brut-byline{margin-top:20px;padding-top:10px;border-top:4px solid #111;font-size:13.5px;line-height:1.45;color:#292929}
${S} .brut-byline strong{display:block;font-family:var(--display);font-size:16px;color:#111}
${S} .brut-byline .fictional{display:inline-block;margin-top:4px;background:#111;color:#f0e62c;padding:3px 7px;font-size:13.5px;line-height:1.35}
${S} .brut-pledge-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}
${S} .brut-flip{min-height:300px;perspective:1200px}
${S} .brut-flip .flip-front,${S} .brut-flip .flip-back{height:100%;padding:22px;border:4px solid #111;display:flex;flex-direction:column;justify-content:center;backface-visibility:hidden}
${S} .brut-flip .flip-front{background:linear-gradient(145deg,#f8f1d9,#f0e2aa);box-shadow:9px 9px 0 #1557ff}
${S} .brut-flip:nth-child(2) .flip-front{background:linear-gradient(145deg,#f9dfdd,#f3c3bf);box-shadow:9px 9px 0 #e32b22}
${S} .brut-flip:nth-child(3) .flip-front{background:linear-gradient(145deg,#e9efff,#cfdcff);box-shadow:9px 9px 0 #111}
${S} .brut-flip .flip-back{background:#111;color:#f0e62c;transform:rotateY(180deg);visibility:hidden;box-shadow:9px 9px 0 #e32b22}
${S} .brut-flip.flipped .flip-front{transform:rotateY(-180deg);visibility:hidden}
${S} .brut-flip.flipped .flip-back{transform:none;visibility:visible}
${S} .brut-flip .pledge-no{font-family:var(--display);font-size:34px;line-height:1;color:#a51f1a;margin-bottom:14px}
${S} .brut-flip h3{font-size:24px;line-height:1.3}
${S} .brut-flip p{font-size:15px;line-height:1.55;margin-top:7px}
${S} .brut-flip .flip-back h3,${S} .brut-flip .flip-back p{color:#f0e62c}
${S} .brut-flip .flip-back .ph-icon{width:42px;height:42px;color:#f0e62c;margin-bottom:12px}
${S} .brut-hint{font-size:13.5px;line-height:1.45;color:#292929;margin-top:12px;text-align:center}
${S} .brut-closing{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(300px,.58fr);gap:clamp(28px,4.5vw,58px);align-items:center}
${S} .brut-closing h2{max-width:700px}
${S} .brut-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}
${S} .brut-action{padding:13px 12px;background:#f8f1d9;border:3px solid #111;box-shadow:5px 5px 0 #111;font-family:var(--display);font-size:15px;line-height:1.35;text-align:center;color:#111}
${S} .brut-action:nth-child(2){background:#f0e62c;box-shadow:5px 5px 0 #e32b22}
${S} .brut-action:nth-child(3){background:#971e18;color:#fff;box-shadow:5px 5px 0 #1557ff}
${S} .brut-signature-card{position:relative;padding:25px 25px 27px;background:linear-gradient(150deg,#111,#2a2a2a);color:#f0e62c;border:4px solid #111;box-shadow:12px 12px 0 #e32b22;transform:rotate(1.5deg)}
${S} .brut-signature-card .ph-icon{width:56px;height:56px;color:#f0e62c;margin-bottom:14px}
${S} .brut-signature-card h3{font-size:27px;line-height:1.3;color:#f0e62c}
${S} .brut-signature-card p{font-size:15px;line-height:1.55;color:#fff;margin-top:8px}
${S} .brut-signature-card .qr{width:96px;margin-top:16px;border:3px solid #f0e62c;border-radius:0;background:#f8f1d9;padding:6px}
${S} .brut-signature-card .qr svg{display:block}
@media(max-width:1000px){
  ${S} .brut-stage,${S} .brut-agenda-layout,${S} .brut-compare-layout,${S} .brut-quote-layout,${S} .brut-closing{grid-template-columns:1fr}
  ${S} .brut-side{min-height:360px}
  ${S} .brut-compare .era{min-height:300px}
  ${S} .brut-flow{grid-template-columns:1fr 1fr}
  ${S} .brut-pledge-grid{grid-template-columns:1fr 1fr}
  ${S} .brut-agenda-stamp{min-height:260px}
  ${S} .brut-stamp-icon{display:none}
}
@media(max-width:720px){
  ${S} .slide{padding:25px 19px 22px;grid-template-rows:auto auto auto;align-content:start;background:linear-gradient(180deg,#f5eb47,#f0e62c)}
  ${S} .slide::after{display:none}
  ${S} .header{height:auto;padding-bottom:9px}
  ${S} .brut-stage{grid-template-columns:1fr!important;gap:18px}
  ${S} .brut-claim{padding:22px 20px 24px;box-shadow:8px 8px 0 #e32b22}
  ${S} .brut-claim h1{font-size:clamp(38px,11vw,50px)}
  ${S} .brut-side{min-height:320px}
  ${S} .brut-side-card{min-height:280px}
  ${S} .brut-agenda-layout{grid-template-columns:1fr!important}
  ${S} .brut-agenda-stamp{min-height:300px;margin-top:10px}
  ${S} .brut-spotlight .spot-num{font-size:clamp(100px,29vw,150px)}
  ${S} .brut-compare{grid-template-columns:1fr!important}
  ${S} .brut-compare .era.old{border-right:0;border-bottom:4px solid #111}
  ${S} .brut-compare-side{max-width:340px;margin:14px auto 0}
  ${S} .brut-photo .content{max-width:none}
  ${S} .brut-photo{--scrim:linear-gradient(180deg,rgba(0,0,0,.93),rgba(0,0,0,.78) 55%,rgba(0,0,0,.88))}
  ${S} .brut-photo-caption{position:relative;right:auto;bottom:auto;display:inline-block;margin-top:12px;font-size:13.5px}
  ${S} .brut-flow{grid-template-columns:1fr!important}
  ${S} .brut-flow .flow-step:not(:last-child)::after{display:none}
  ${S} .brut-quote-layout{grid-template-columns:1fr!important}
  ${S} .brut-quote-stack{min-height:300px}
  ${S} .brut-pledge-grid{grid-template-columns:1fr!important}
  ${S} .brut-flip{min-height:240px}
  ${S} .brut-closing{grid-template-columns:1fr!important}
  ${S} .brut-actions{grid-template-columns:1fr!important}
  ${S} .brut-signature-card{max-width:360px;margin:16px auto 0;transform:none}
  html${S} .content{padding-bottom:20px!important}
}
@media print{${S} .brut-flip .flip-front{display:none}${S} .brut-flip .flip-back{visibility:visible!important}.brut-ticker *{animation:none!important}}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Manifesto", "วัฒนธรรมไม่ใช่ของประดับ")}
  <div class="content brut-stage">
    <div class="brut-claim" data-animate data-tilt="6">
      <div class="eyebrow">A call to the people inside</div>
      <h1 data-words>วัฒนธรรมไม่ใช่ของประดับ<br><span style="color:#a51f1a">มันคือวิธีที่เราทำงานด้วยกัน</span></h1>
      <p class="lead" data-animate>ถ้าองค์กรอยากมีวัฒนธรรมที่ดี ต้องเริ่มจากการฟังคนที่อยู่ข้างใน ไม่ใช่เขียนคำสวย ๆ ใส่ผนังแล้วเดินจากไป</p>
      <div class="brut-ticker marquee" aria-hidden="true"><div>ฟังก่อน · เปิดข้อมูล · แบ่งอำนาจ · ตรวจสอบได้ · ทำจริง</div></div>
    </div>
    <aside class="brut-side" data-animate>
      <div class="brut-side-card">${icon("megaphone")}<div><strong>ไม่ต้องรอ<br>ให้ใครอนุญาต<br>ให้เราพูด</strong><span>เปิดวงคุยในทีม สรุปข้อเรียกร้อง แล้วนัดวันติดตามผล</span></div></div>
    </aside>
  </div>
  ${foot("คณะทำงานวัฒนธรรมตัวอย่าง · Manifesto 01", "01")}
</section>

<section class="slide">
  ${head("02", "Demands", "ข้อเรียกร้องห้าข้อ")}
  <div class="content brut-agenda-layout">
    <div>
      <div class="eyebrow" data-animate>Our non-negotiables</div>
      <h2 data-animate>ขออะไร<br>ห้าข้อนี้ก่อน</h2>
      <ol class="agenda brut-agenda" data-animate>
        <li><b>01</b><span>ฟังก่อนตัดสิน</span><small>ให้คนที่ได้รับผลกระทบได้พูดก่อนที่แผนจะถูกปิด</small></li>
        <li><b>02</b><span>เปิดข้อมูลที่ควรรู้</span><small>ข้อมูลเรื่องงานควรไปถึงคนที่ต้องใช้มัน ไม่ใช่ค้างอยู่ที่ชั้นบน</small></li>
        <li><b>03</b><span>ปกป้องคนที่กล้าพูด</span><small>ความเห็นต่างไม่ใช่ความผิด และไม่ควรมีใครต้องจ่ายราคาเพื่อมัน</small></li>
        <li><b>04</b><span>แบ่งอำนาจให้ชัด</span><small>บอกให้ชัดว่าใครตัดสินใจ ใครรับผิดชอบ และใครตรวจสอบ</small></li>
        <li><b>05</b><span>ทบทวนและแก้จริง</span><small>วัดผลจากสิ่งที่เปลี่ยน ไม่ใช่จากจำนวนสไลด์ที่สวยขึ้น</small></li>
      </ol>
    </div>
    <div class="brut-agenda-stamp" data-animate>
      <svg class="brut-seal" viewBox="0 0 280 280" aria-hidden="true">
        <defs>
          <path id="brutSealTop" d="M40 140 A100 100 0 0 1 240 140"/>
          <path id="brutSealBottom" d="M240 140 A100 100 0 0 1 40 140"/>
        </defs>
        <circle class="brut-seal-disc" cx="140" cy="140" r="124"/>
        <circle class="brut-seal-ring" cx="140" cy="140" r="88"/>
        <text class="brut-seal-text"><textPath href="#brutSealTop" startOffset="50%" text-anchor="middle">DEMAND</textPath></text>
        <text class="brut-seal-text"><textPath href="#brutSealBottom" startOffset="50%" text-anchor="middle">THE BASICS</textPath></text>
      </svg>
      <span class="brut-stamp-icon">${icon("hand-fist")}</span>
    </div>
  </div>
  ${foot("Demands · บทสรุปข้อเรียกร้องสำหรับทีมตัวอย่าง", "02")}
</section>

<section class="slide brut-spotlight">
  ${head("03", "Spotlight", "สิทธิ์ในการพูด")}
  <div class="content l-spotlight">
    <div data-animate>
      <div class="eyebrow">Non-negotiable #1</div>
      <div class="spot-num">100<small>%</small></div>
      <h2 style="font-size:clamp(30px,3.2vw,44px);margin-top:8px">สิทธิ์ในการพูด<br>ไม่มีเงื่อนไข</h2>
      <p class="lead">ไม่ต้องเป็นหัวหน้า ไม่ต้องมีตำแหน่งใหญ่ และไม่ต้องรอให้ห้องประชุมว่าง เพื่อบอกว่าบางอย่างควรเปลี่ยน</p>
    </div>
    <div class="grid-2" style="grid-template-columns:1fr">
      <div class="card" data-animate>${icon("eye")}<h3>มองเห็นปัญหา</h3><p>คนที่ทำงานใกล้ปัญหาที่สุดมักเห็นรายละเอียดที่คนข้างบนมองไม่เห็น</p></div>
      <div class="card" data-animate>${icon("lock-open")}<h3>พูดได้โดยไม่ถูกปิดปาก</h3><p>พื้นที่ปลอดภัยต้องมีจริง ไม่ใช่แค่คำในแบบสอบถามประจำปี</p></div>
    </div>
  </div>
  ${foot("Right to speak · ข้อเรียกร้องพื้นฐานของทีม", "03")}
</section>

<section class="slide">
  ${head("04", "Compare", "จากตอนนี้สู่อนาคต")}
  <div class="content brut-compare-layout">
    <div>
      <div class="eyebrow" data-animate>Now / demand</div>
      <h2 data-animate>วัฒนธรรมที่ดี<br>ไม่ได้เกิดจากโปสเตอร์สวย</h2>
      <div class="matrix brut-compare" data-animate>
        <div class="era old"><h3>ตอนนี้</h3><ul><li>ฟังเฉพาะตอนมีปัญหาใหญ่</li><li>ข้อมูลถูกเก็บไว้ในห้องประชุม</li><li>ความเห็นต่างถูกอ่านเป็นความขัดแย้ง</li><li>วัดผลจากภาพลักษณ์ภายนอก</li></ul></div>
        <div class="era now"><h3>สิ่งที่ต้องการ</h3><ul><li>ฟังอย่างสม่ำเสมอและตอบกลับได้</li><li>เปิดข้อมูลที่จำเป็นต่อการทำงาน</li><li>ความเห็นต่างคือข้อมูล ไม่ใช่ภัยคุกคาม</li><li>วัดผลจากสิ่งที่เปลี่ยนจริง</li></ul></div>
      </div>
    </div>
    <aside class="brut-compare-side" data-animate>${icon("arrows-left-right")}<strong>เลิกเปรียบเทียบ<br>แค่คำพูดกับคำพูด</strong><span>ให้ดูว่าอำนาจ ข้อมูล และความปลอดภัยเปลี่ยนไปแค่ไหน</span></aside>
  </div>
  ${foot("Compare · ตอนนี้กับสิ่งที่ต้องเปลี่ยน", "04")}
</section>

<section class="slide s-cover brut-photo">
  <div class="cover-media"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/March_St_Mary_Street_-_COP26_Coalition_Rally_%2851660705302%29.jpg/1920px-March_St_Mary_Street_-_COP26_Coalition_Rally_%2851660705302%29.jpg" alt="ผู้คนเดินขบวนร่วมกันกลางเมืองในงานรณรงค์" loading="lazy" decoding="async"></div>
  ${head("05", "Culture is built", "คนคือโครงสร้าง")}
  <div class="content">
    <div class="eyebrow" data-animate>Beyond the wall</div>
    <h2 data-words>วัฒนธรรมไม่ใช่ของประดับ<br><span style="color:#f0e62c">คนคือโครงสร้าง</span></h2>
    <p class="lead" data-animate>ทุกคนที่ทำงานอยู่ตรงนี้คือส่วนหนึ่งของการเมืองในที่ทำงาน การเงียบไม่ใช่ความเป็นกลาง และไม่มีเสียงใดสำคัญกว่าเสียงอื่น</p>
  </div>
  <div class="brut-photo-caption">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:March_St_Mary_Street_-_COP26_Coalition_Rally_%2851660705302%29.jpg" target="_blank" rel="noopener">Stephen and Helen Jones / Wikimedia (CC BY-SA 2.0)</a></div>
  ${foot("Culture is built · แคมเปญวัฒนธรรมภายในตัวอย่าง", "05")}
</section>

<section class="slide">
  ${head("06", "Actions", "สี่การกระทำที่เริ่มได้เลย")}
  <div class="content">
    <div class="eyebrow" data-animate>From words to work</div>
    <h2 data-animate>เริ่มจากสี่อย่างนี้<br>ก่อนจะเขียนค่านิยมใหม่</h2>
    <div class="flow brut-flow">
      <div class="flow-step" data-step="1">${icon("eye")}<span class="pill">1</span><strong>ฟังก่อน</strong><span data-step="1">เปิดวงพูดคุยกับคนที่ได้รับผลกระทบ ก่อนประกาศทางแก้</span></div>
      <div class="flow-step" data-step="2">${icon("lock-open")}<span class="pill">2</span><strong>เปิดข้อมูล</strong><span data-step="2">แชร์บริบท ข้อจำกัด และผู้รับผิดชอบให้ชัดเจน</span></div>
      <div class="flow-step" data-step="3">${icon("scales")}<span class="pill">3</span><strong>แบ่งอำนาจ</strong><span data-step="3">ให้คนที่ทำงานหน้างานมีสิทธิ์ตัดสินใจในเรื่องที่กระทบเขาโดยตรง</span></div>
      <div class="flow-step" data-step="4">${icon("check-circle")}<span class="pill">4</span><strong>ตรวจสอบได้</strong><span data-step="4">กำหนดวันทบทวนและเปิดผลว่าอะไรเปลี่ยน อะไรยังไม่เปลี่ยน</span></div>
    </div>
    <p class="brut-hint" data-animate>เริ่มจากสิ่งที่ทีมลงมือทำได้วันนี้</p>
  </div>
  ${foot("Actions · จากคำพูดสู่การทำงานจริง", "06")}
</section>

<section class="slide">
  ${head("07", "Quote", "เสียงจากทีม")}
  <div class="content brut-quote-layout">
    <div class="brut-quote-stack" data-animate>${icon("quotes")}<strong>LISTEN<br>FIRST</strong></div>
    <div>
      <blockquote class="quote brut-quote" data-words>“ถ้าองค์กรอยากมีวัฒนธรรมที่ดี<br>ต้องเริ่มจากการฟังคน<br><span style="color:#a51f1a">ที่อยู่ข้างใน”</span></blockquote>
      <div class="brut-byline" data-animate><strong>ทีมวัฒนธรรมตัวอย่าง</strong>เสียงจากวงสนทนาภายใน · กรุงเทพฯ<br><span class="fictional">คำกล่าวสมมติสำหรับแม่แบบ</span></div>
    </div>
  </div>
  ${foot("Quote · เสียงที่ควรถูกฟังก่อนคำโฆษณา", "07")}
</section>

<section class="slide">
  ${head("08", "Pledge", "คำมั่นที่กดยืนยันได้")}
  <div class="content">
    <div class="eyebrow" data-animate>Pick your first move</div>
    <h2 data-animate>ไม่ต้องเปลี่ยนทั้งองค์กร<br>เริ่มจากคำมั่นหนึ่งข้อ</h2>
    <div class="brut-pledge-grid" data-animate>
      <div class="flip brut-flip" tabindex="0" role="button" aria-label="เปิดรายละเอียดคำมั่นข้อที่ 1"><div class="flip-front"><div class="pledge-no">01</div><h3>ฉันจะฟัง<br>โดยไม่รีบแก้</h3><p>ให้พื้นที่กับคนที่กำลังเล่าปัญหาก่อนเสนอทางออก</p></div><div class="flip-back">${icon("ear")}<h3>ฟังให้จบ<br>ก่อนตอบ</h3><p>ถามเพิ่มหนึ่งคำถาม และสรุปสิ่งที่ได้ยินก่อนแสดงความเห็น</p></div></div>
      <div class="flip brut-flip" tabindex="0" role="button" aria-label="เปิดรายละเอียดคำมั่นข้อที่ 2"><div class="flip-front"><div class="pledge-no">02</div><h3>ฉันจะบอก<br>ข้อมูลที่จำเป็น</h3><p>แชร์บริบทและข้อจำกัดที่ทำให้ทุกคนตัดสินใจได้ดีขึ้น</p></div><div class="flip-back">${icon("lock-open")}<h3>ความโปร่งใส<br>ไม่ใช่ของแถม</h3><p>ระบุผู้ตัดสินใจ วันตัดสินใจ และช่องทางถามกลับให้ชัด</p></div></div>
      <div class="flip brut-flip" tabindex="0" role="button" aria-label="เปิดรายละเอียดคำมั่นข้อที่ 3"><div class="flip-front"><div class="pledge-no">03</div><h3>ฉันจะปกป้อง<br>คนที่กล้าพูด</h3><p>ไม่ทำให้ความเห็นต่างกลายเป็นความผิดหรือเรื่องส่วนตัว</p></div><div class="flip-back">${icon("hand-heart")}<h3>ปลอดภัย<br>ถึงจะพูดจริง</h3><p>ตอบกลับด้วยความเคารพ และไม่ใช้ตำแหน่งเพื่อปิดบทสนทนา</p></div></div>
    </div>
    <p class="brut-hint" data-animate>กดการ์ดเพื่อดูคำมั่นที่ขยายความแล้ว</p>
  </div>
  ${foot("Pledge · เลือกหนึ่งข้อที่พร้อมเริ่มวันนี้", "08")}
</section>

<section class="slide">
  ${head("09", "Join", "เริ่มจากตรงนี้")}
  <div class="content brut-closing">
    <div>
      <div class="eyebrow" data-animate>No audience. Only participants.</div>
      <h2 data-words>วัฒนธรรมที่ดี<br>ไม่ต้องการผู้ชม<br><span style="color:#a51f1a">ต้องการคนร่วมสร้าง</span></h2>
      <p class="lead" data-animate>ชวนเพื่อนร่วมงานหนึ่งคน เปิดบทสนทนาหนึ่งครั้ง และเขียนสิ่งที่ทุกคนตกลงว่าจะเปลี่ยนให้ชัดเจน</p>
      <div class="brut-actions" data-animate><div class="brut-action">ฟัง<br>หนึ่งวง</div><div class="brut-action">เปิด<br>หนึ่งข้อมูล</div><div class="brut-action">ทำ<br>หนึ่งข้อ</div></div>
    </div>
    <div class="brut-signature-card" data-animate>${icon("signature")}<h3>ลงชื่อเข้าร่วม<br>หรือเริ่มวงคุยของคุณเอง</h3><p>ชวนเพื่อนร่วมทีมมาคุยกันคนละ 5 นาที<br>hello@culture-manifesto.example</p><!-- SAMPLE_QR --></div>
  </div>
  ${foot("คณะทำงานวัฒนธรรมตัวอย่าง · ขอบคุณที่เลือกเป็นส่วนหนึ่ง", "09")}
</section>
`,
};
