// Retro Broadcast: a warm analog music-label world of sun discs, vinyl grooves,
// print registration marks, chunky receivers, and nostalgic broadcast typography.
const S = '[data-style="retro"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>Orange Signal Records</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · 10th anniversary</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;
const icon = (name, cls = '') => `<span class="ph-icon ${cls}" data-phosphor-icon="${name}" data-phosphor-weight="fill" aria-hidden="true"></span>`;

const monthlyListeners = [
  ["Spotify", 8200], ["Apple Music", 6400], ["YouTube", 4800],
  ["Bandcamp", 2900], ["แผ่นเสียง", 1500],
];
const listenersK = n => (n / 1000).toFixed(1) + "K";
const listenerTotal = monthlyListeners.reduce((total, [, n]) => total + n, 0);

export default {
  id: "retro",
  extends: true,
  category: "culture",
  register: "storytelling",
  transition: "curtain",
  routing: {
    useWhen: "A music label, radio anniversary, vinyl launch, or analog culture story needs warmth, memory, and broadcast personality",
    fonts: "Righteous + Chonburi EN · Mitr TH",
    grammar: "sun-disc geometry, concentric vinyl grooves, halftone print bands, chunky rounded cards, tracklist leaders, warm orange-teal-yellow print palette",
    avoid: "sepia-only nostalgia, fake VHS noise everywhere, illegible retro type, uncredited period photography, generic music-note icons",
  },
  credits: "M. Johnson, ProtoplasmaKid, Melikamp, Yossipik and PinkBeachPlanet via Wikimedia Commons (CC BY 2.0 / CC BY-SA 3.0–4.0)",
  css: String.raw`
html${S}{--a1:#d84f26;--a2:#176962;--a3:#e7b53c;--ink:#37241b;--muted:#634a3b;--cream:#f7e4b4;--paper:#f2d69c;--grad:linear-gradient(90deg,#d84f26,#e7b53c);--bg0:#ebcb8e;--bg1:#f8e8bf;--line:rgba(55,36,27,.38);--glass:#f8e8bf;--soft:#e0c27f;--on-a1:#fff8df;--slide-bg:#f2d79f;--media-r:26px;--person-r:50%;--hdr-ink:#37241b;--hdr-muted:#5b4032;--hdr-accent:#8c351c;--th-ink:#fff8df;
  --sans:"Righteous","Mitr","Leelawadee UI",sans-serif;--display:"Righteous","Chonburi","Leelawadee UI",sans-serif}
${S} .bg{background:
  radial-gradient(circle at 88% 18%,rgba(231,181,60,.46) 0 18vw,transparent 18.1vw),
  radial-gradient(circle at 6% 93%,rgba(23,105,98,.25) 0 22vw,transparent 22.1vw),
  linear-gradient(135deg,#f7e5b5,#e8c680 56%,#f3d89f)}
${S} .bg::before{content:"";position:absolute;right:-5vw;top:5vh;width:47vw;aspect-ratio:1;border-radius:50%;background:
  radial-gradient(circle,transparent 0 17%,#e7b53c 17.2% 28%,#d84f26 28.2% 39%,#f0d49a 39.2% 49%,#176962 49.2% 59%,transparent 59.2%);transform:rotate(8deg);opacity:.9}
${S} .bg::after{content:"";opacity:.18;inset:0;background-image:repeating-linear-gradient(0deg,rgba(55,36,27,.5) 0 1px,transparent 1px 5px),radial-gradient(circle at 1px 1px,rgba(55,36,27,.35) 1.3px,transparent 1.4px);background-size:100% 5px,23px 23px}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:36px 62px 24px;background:
  radial-gradient(circle at 88% 20%,rgba(231,181,60,.2),transparent 31%),
  radial-gradient(circle at 8% 88%,rgba(23,105,98,.12),transparent 33%),
  linear-gradient(90deg,rgba(255,248,223,.28),rgba(216,79,38,.04) 52%,rgba(23,105,98,.05)),
  var(--slide-bg);box-shadow:inset 0 0 0 2px rgba(55,36,27,.08)}
${S} .slide::before{height:11px;background:linear-gradient(90deg,#37241b 0 16%,#d84f26 16% 37%,#e7b53c 37% 58%,#176962 58% 79%,#37241b 79%)}
${S} .slide::after{display:block;content:attr(data-n);right:2vw;top:24%;font-family:var(--display);font-size:clamp(110px,16vw,210px);letter-spacing:-.06em;color:rgba(23,105,98,.1);-webkit-text-stroke:0;opacity:1}
${S} .slide:nth-child(3n+1)::after{color:rgba(216,79,38,.1)}
${S} .slide:nth-child(3n)::after{color:rgba(231,181,60,.22)}
${S} .header{height:58px;align-items:flex-start;padding-bottom:10px;border-bottom:2px solid rgba(55,36,27,.26)}
${S} .mark{width:50px;height:50px;border-radius:50%;background:#ffb14d;color:#37241b;border:3px solid #37241b;box-shadow:4px 4px 0 #176962,0 12px 20px rgba(55,36,27,.14);font-family:var(--display);font-size:13px}
${S} .brand-text strong{font-family:var(--display);font-size:16px;letter-spacing:.03em;color:#37241b}
${S} .brand-text span{font-size:11px;color:#5b4032;text-transform:uppercase;letter-spacing:.1em;font-family:var(--sans);font-weight:500}
${S} .kicker{font-family:var(--display);font-size:12.5px;letter-spacing:.02em;text-transform:none;color:#5b4032}
${S} .kicker b{font-size:14px;color:#8c351c}
${S} .footer{border-top:2px solid rgba(55,36,27,.24);padding-top:8px;color:#5b4032;font-size:12.5px}
${S} .footer span:last-child{background:#e7b53c;color:#37241b;padding:4px 10px;border-radius:999px;border:1.5px solid #37241b;font-family:var(--display)}
${S} h1,${S} h2,${S} h3,${S} .quote{font-family:var(--display);color:#37241b;letter-spacing:.005em;line-height:1.28}
${S} h1{font-size:clamp(43px,5.4vw,76px);line-height:1.24}
${S} h2{font-size:clamp(31px,3.9vw,50px);line-height:1.3;margin-bottom:12px}
${S} h3{font-size:20px;line-height:1.38}
${S} p,${S} li{font-family:var(--sans);color:#584032;line-height:1.62}
${S} .lead{font-family:var(--sans);font-size:clamp(17px,1.7vw,21px);font-weight:400;line-height:1.66;color:#4b352a}
${S} .eyebrow{font-family:var(--display);font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:#8c351c;margin-bottom:10px}
${S} .eyebrow::before{width:26px;height:6px;border-radius:999px;background:#e7b53c;box-shadow:3px 2px 0 #d84f26;margin-bottom:2px}
${S} .grad,${S} .big-number,${S} .spot-num,${S} .quote::before{background:none;color:#8c351c;-webkit-text-fill-color:currentColor;animation:none}
${S} .tag,${S} .pill{background:#e7b53c;color:#37241b;border:2px solid #37241b;border-radius:999px;font-family:var(--sans);font-weight:600;box-shadow:3px 3px 0 rgba(23,105,98,.28);backdrop-filter:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{border:3px solid #37241b;border-radius:28px;background:linear-gradient(145deg,#f8e8bf,#f1d394);box-shadow:7px 8px 0 #176962,0 18px 34px rgba(55,36,27,.09);backdrop-filter:none}
${S} .card:nth-child(even){border-radius:9px 34px 12px 30px;background:linear-gradient(145deg,#f8e8bf,#f5dfaa)}
${S} .mini-table th{background:#176962;color:#fff8df;border-bottom:3px solid #37241b;text-transform:none;letter-spacing:.04em;font-size:13px;font-family:var(--sans)}
${S} .mini-table td{background:#f8e8bf;color:#584032}
${S} .mini-table tr:nth-child(even) td{background:#f3dca5}
${S} .fill{background:linear-gradient(90deg,#d84f26,#e7b53c)}
${S} .track{background:#e1c683;border:2px solid rgba(55,36,27,.2);height:14px}
${S} .slide.active [data-animate]{animation-name:retroWow}
${S} .slide.active [data-words] .w{animation-name:retroWord}
${S} .slide.active .retro-bars-grid [data-animate]{animation-name:retroCharts}
@keyframes retroCharts{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes retroWow{from{opacity:0;transform:translateY(20px) rotate(-1.2deg) scale(.98);clip-path:inset(0 0 22% 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes retroWord{from{opacity:0;transform:translateY(.45em) skewX(-5deg)}to{opacity:1;transform:none}}
${S} .ph-icon{width:24px;height:24px}
${S} .retro-cover{display:grid;grid-template-columns:minmax(0,.92fr) minmax(360px,.8fr);gap:clamp(30px,4.7vw,64px);align-items:center;position:relative}
${S} .retro-cover h1{max-width:600px}
${S} .retro-cover .lead{max-width:550px;margin-top:17px}
${S} .retro-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:20px}
${S} .retro-meta span{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border-radius:999px;border:1.5px solid rgba(55,36,27,.38);background:rgba(248,232,191,.76);font-size:13.5px;color:#37241b}
${S} .retro-record-scene{position:relative;min-height:455px;display:grid;place-items:center;isolation:isolate}
${S} .retro-record-scene::before{content:"";position:absolute;inset:0;border-radius:50%;background:
  repeating-radial-gradient(circle,transparent 0 8px,rgba(55,36,27,.12) 9px 10px),
  radial-gradient(circle,#e7b53c 0 14%,#d84f26 14.2% 26%,#f0d49a 26.2% 36%,#176962 36.2% 48%,transparent 48.2%);transform:rotate(5deg);opacity:.9}
${S} .retro-disc{position:relative;z-index:1;width:min(350px,78%);aspect-ratio:1;border-radius:50%;border:11px solid #37241b;box-shadow:0 0 0 7px #f0d49a,0 0 0 9px #37241b,17px 22px 0 rgba(23,105,98,.45),0 28px 48px rgba(55,36,27,.2);overflow:hidden}
${S} .retro-disc img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.9) contrast(1.05);transition:transform .5s ease}
${S} .retro-disc:hover img{transform:scale(1.04)}
${S} .retro-disc::after{content:"";position:absolute;left:50%;top:50%;width:19%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#f0d49a;border:7px solid #37241b}
@keyframes retroSpin{to{transform:rotate(1turn)}}
${S} .retro-sticker{position:absolute;right:-4px;bottom:6%;z-index:3;width:110px;aspect-ratio:1;border-radius:50%;background:#8c351c;color:#fff8df;border:3px solid #37241b;box-shadow:5px 6px 0 #e7b53c;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:14px;line-height:1.22;transform:rotate(10deg)}
${S} .retro-sticker strong{display:block;font-size:28px;line-height:1}
${S} .retro-credit-chip a{color:inherit;text-decoration:underline;text-decoration-color:rgba(255,248,223,.65);text-underline-offset:2px}
${S} .retro-credit-chip{position:absolute;left:0;bottom:0;z-index:3;max-width:88%;padding:5px 8px;background:rgba(18,12,9,.96);color:#fff8df;font-size:13.5px;line-height:1.35;border-radius:5px}
${S} .retro-track-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(300px,.64fr);gap:clamp(28px,4vw,52px);align-items:center}
${S} .retro-track-grid .tabs [role=tablist]{gap:8px;margin-bottom:10px}
${S} .retro-track-grid .tabs [role=tab]{background:#f8e8bf;border:2px solid #37241b;color:#37241b;border-radius:999px;font:600 14px/1.4 var(--sans);padding:7px 17px}
${S} .retro-track-grid .tabs [role=tab][aria-selected=true]{background:#176962;color:#fff8df;box-shadow:3px 3px 0 #d84f26}
${S} .menu{gap:6px}
${S} .menu li{padding:2px 0;border-bottom:1px dashed rgba(55,36,27,.22)}
${S} .menu .dish{font-size:17.5px;line-height:1.3;color:#37241b}
${S} .menu .price{font-family:var(--sans);font-size:14px;color:#8c351c}
${S} .menu .dots{border-bottom:2px dotted rgba(55,36,27,.5);transform:translateY(-5px)}
${S} .menu small{font-size:13.5px;line-height:1.35;color:#634a3b}
${S} .retro-sleeve{position:relative;padding:10px;background:#37241b;border-radius:5px;box-shadow:13px 16px 0 rgba(23,105,98,.48),0 26px 44px rgba(55,36,27,.18);transform:rotate(2deg)}
${S} .retro-sleeve .media{--ar:1;border-radius:2px;border:1px solid rgba(248,232,191,.28)}
${S} .retro-sleeve-copy{padding:13px 8px 6px;color:#fff8df}
${S} .retro-sleeve-copy strong{display:block;font-family:var(--display);font-size:21px;line-height:1.2;color:#fff8df}
${S} .retro-sleeve-copy span{display:block;font-size:13.5px;color:#e7cda6;line-height:1.4;margin-top:4px}
${S} .retro-rail-card{padding:11px;background:linear-gradient(145deg,#f8e8bf,#f0d094);border:3px solid #37241b;border-radius:34px 10px 30px 12px;box-shadow:6px 8px 0 #176962;position:relative}
${S} .retro-rail-card:nth-child(2){background:linear-gradient(145deg,#f8e8bf,#dce9d8);border-radius:10px 30px 12px 34px}
${S} .retro-rail-card .media{--ar:4/3;border-radius:24px 5px 22px 7px}
${S} .retro-rail-card .credit{left:auto;right:10px;bottom:10px;font-size:10px}
${S} .retro-rail-copy{padding:11px 8px 6px}
${S} .retro-rail-copy strong{display:block;font-family:var(--display);font-size:17px;color:#37241b;line-height:1.25}
${S} .retro-rail-copy span{display:block;font-size:13.5px;color:#634a3b;line-height:1.4;margin-top:3px}
${S} .retro-rail-card .year{position:absolute;right:18px;top:18px;z-index:3;background:#e7b53c;border:2px solid #37241b;border-radius:999px;padding:4px 8px;font-size:13.5px;font-weight:700;color:#37241b}
${S} .retro-rail{grid-auto-columns:minmax(230px,31%);padding:4px 44px 22px 3px;margin-right:22px;margin-bottom:14px}
${S} .retro-timeline-wrap{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(230px,.48fr);gap:32px;align-items:center}
${S} .retro-timeline{padding-top:30px;gap:14px}
${S} .retro-timeline::before{height:4px;background:linear-gradient(90deg,#d84f26,#e7b53c 50%,#176962)}
${S} .retro-timeline li::before{top:-35px;width:17px;height:17px;background:#f8e8bf;border:4px solid #d84f26;box-shadow:0 0 0 4px rgba(231,181,60,.32)}
${S} .retro-timeline time{font-size:23px;color:#8c351c}
${S} .retro-timeline strong{font-size:15px;line-height:1.4;color:#37241b}
${S} .retro-timeline span{font-size:13.5px;line-height:1.45;color:#584032}
${S} .retro-timeline-side{position:relative;min-height:300px}
${S} .retro-timeline-side .media{position:absolute;inset:2% 0 6% 8%;border-radius:24px 6px 24px 6px;border:7px solid #f8e8bf;box-shadow:8px 10px 0 #d84f26;transform:rotate(-3deg)}
${S} .retro-timeline-side .timeline-note{position:absolute;left:0;bottom:0;padding:12px 14px;background:#176962;color:#fff8df;border:2px solid #37241b;box-shadow:4px 5px 0 #e7b53c;font-size:13.5px;line-height:1.45;max-width:180px;transform:rotate(3deg)}
${S} .retro-ba-wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(280px,.5fr);gap:clamp(28px,4vw,50px);align-items:center}
${S} .retro-ba{--ar:16/10;border:8px solid #f8e8bf;border-radius:21px;box-shadow:11px 13px 0 #176962;outline:3px solid #37241b}
${S} .retro-ba img:first-of-type{filter:sepia(.72) grayscale(.35) contrast(.8) brightness(.86)}
${S} .retro-ba img:nth-of-type(2){filter:saturate(1.16) contrast(1.06)}
${S} .retro-ba .ba-label{background:#37241b;border:1px solid #f8e8bf;font-family:var(--display);letter-spacing:.03em;font-size:13.5px}
${S} .retro-ba .ba-label.r{background:#176962;color:#fff8df}
${S} .retro-ba-copy{padding:19px 20px;border-left:7px solid #e7b53c;background:linear-gradient(135deg,rgba(248,232,191,.9),rgba(240,208,148,.7));box-shadow:6px 8px 0 rgba(55,36,27,.11)}
${S} .retro-ba-copy h3{font-size:22px;line-height:1.35}
${S} .retro-ba-copy p{font-size:15px;line-height:1.57;margin-top:7px;color:#584032}
${S} .retro-ba-copy .retro-mini-credit{display:block;font-size:13.5px;line-height:1.45;color:#5b4032;margin-top:10px}
${S} .retro-bars-grid{display:grid;grid-template-columns:minmax(220px,.42fr) minmax(0,1fr);gap:clamp(26px,4vw,52px);align-items:center}
${S} .retro-listener-hero{position:relative;padding:24px 20px;background:#a9361b;border:3px solid #37241b;border-radius:42% 58% 48% 52% / 49% 44% 56% 51%;box-shadow:9px 11px 0 #e7b53c;text-align:center;color:#fff8df}
${S} .retro-listener-hero .ph-icon{width:50px;height:50px;margin:0 auto 8px;color:#fff8df}
${S} .retro-listener-hero .big-number{font-family:var(--display);font-size:62px;line-height:1;color:#fff8df!important}
${S} .retro-listener-hero span{display:block;font-size:13.5px;line-height:1.45;margin-top:6px;color:#fff8df}
${S} .retro-listener-hero b{display:inline-block;margin-top:6px;padding:3px 7px;border-radius:5px;background:#37241b;color:#fff8df!important;font-size:13.5px}
${S} .retro-bars{padding:21px 23px;background:linear-gradient(145deg,rgba(248,232,191,.94),rgba(240,208,148,.8));border:3px solid #37241b;box-shadow:7px 9px 0 #176962}
${S} .retro-bars .bar label{color:#37241b;font-size:14px}
${S} .retro-bars .bar strong{color:#8c351c;font-size:14px}
${S} .retro-quote-wrap{display:grid;grid-template-columns:minmax(260px,.45fr) minmax(0,1fr);gap:clamp(28px,4.5vw,58px);align-items:center}
${S} .retro-quote-photo{position:relative;margin:0;min-height:330px}
${S} .retro-quote-photo .credit{inset:auto auto 0 50%;transform:translateX(-50%);width:max-content;max-width:100%;text-align:center;white-space:normal;font-size:13px;line-height:1.5;color:#fff8df;background:#37241b}
${S} .retro-quote-photo .media{position:absolute;inset:0 7% 5% 0;border-radius:50%;border:8px solid #f8e8bf;box-shadow:9px 11px 0 #d84f26;filter:sepia(.12) saturate(.9)}
${S} .retro-quote-photo::after{content:"";position:absolute;inset:12% 0 14% 15%;pointer-events:none;border:3px solid #176962;border-radius:50%;transform:rotate(-9deg)}
${S} .retro-quote{font-family:var(--display);font-weight:400;font-size:clamp(29px,3.8vw,50px);line-height:1.48;color:#37241b;max-width:770px}
${S} .retro-quote::before{font-size:78px;line-height:.62;margin-bottom:8px;color:#d84f26}
${S} .retro-byline{margin-top:20px;padding-top:11px;border-top:1px solid rgba(55,36,27,.3);font-size:15px;line-height:1.5;color:#4b352a}
${S} .retro-byline strong{display:block;font-family:var(--display);font-size:16px;color:#37241b}
${S} .retro-byline .fictional{display:inline-block;margin-top:5px;background:#e7b53c;color:#37241b;padding:3px 8px;border-radius:999px;font-size:13.5px;border:1px solid #37241b}
${S} .retro-table-scene{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(220px,.4fr);gap:26px;align-items:center}
${S} .retro-ticket{position:relative;padding:19px 19px 20px;background:linear-gradient(145deg,#e7b53c,#d59c29);border:3px solid #37241b;border-radius:5px;box-shadow:8px 10px 0 #d84f26;transform:rotate(2.5deg);text-align:center}
${S} .retro-ticket::before,.retro-ticket::after{content:"";position:absolute;top:50%;width:18px;height:18px;background:var(--slide-bg);border:3px solid #37241b;border-radius:50%;transform:translateY(-50%)}
${S} .retro-ticket::before{left:-12px}.retro-ticket::after{right:-12px}
${S} .retro-ticket .ph-icon{width:44px;height:44px;color:#37241b;margin:0 auto 8px}
${S} .retro-ticket strong{display:block;font-family:var(--display);font-size:25px;line-height:1.15;color:#37241b}
${S} .retro-ticket span{display:block;font-size:13.5px;line-height:1.4;margin-top:5px;color:#4b352a}
html${S} .retro-tour-table th{background:#37241b!important;color:#fff8df!important;border-bottom:3px solid #e7b53c!important}
html${S} .retro-tour-table td{font-size:15px;vertical-align:middle;background:#f8e8bf!important;color:#584032!important}
${S} .retro-status{display:inline-block;padding:3px 8px;border-radius:999px;background:#176962;color:#fff8df;font-size:13.5px;line-height:1.35;font-weight:600}
${S} .retro-status.soon{background:#8c351c;color:#fff8df}
${S} .retro-closing{display:grid;grid-template-columns:minmax(0,.86fr) minmax(330px,.74fr);gap:clamp(28px,4.5vw,60px);align-items:center}
${S} .retro-closing .lead{max-width:520px}
${S} .retro-invite{position:relative;padding:23px 24px;background:#37241b;color:#fff8df;border:3px solid #e7b53c;box-shadow:10px 12px 0 #176962;transform:rotate(1.5deg)}
${S} .retro-invite::before{content:"SIGNAL";position:absolute;right:-8px;top:-24px;background:#d84f26;border:2px solid #37241b;padding:6px 10px;font-family:var(--display);font-size:14px;color:#fff8df;transform:rotate(-4deg)}
${S} .retro-invite h3{font-size:25px;color:#fff8df;line-height:1.3}
${S} .retro-invite p{color:#ead5b2;font-size:15px;line-height:1.55;margin-top:7px}
${S} .retro-invite dl{display:grid;grid-template-columns:auto 1fr;gap:7px 15px;margin:16px 0 0;font-size:15px;line-height:1.5}
${S} .retro-invite dt{color:#d8bf97}.retro-invite dd{margin:0;color:#fff8df}
${S} .retro-invite .media{margin-top:16px;--ar:16/10;border:4px solid #f8e8bf;border-radius:9px;box-shadow:4px 5px 0 rgba(231,181,60,.55)}
@media(max-width:1000px){
  ${S} .retro-cover,${S} .retro-track-grid,${S} .retro-timeline-wrap,${S} .retro-ba-wrap,${S} .retro-bars-grid,${S} .retro-quote-wrap,${S} .retro-table-scene,${S} .retro-closing{grid-template-columns:1fr}
  ${S} .retro-record-scene{min-height:400px}
  ${S} .retro-timeline{grid-auto-flow:row;padding:0 0 0 34px}
  ${S} .retro-timeline::before{left:9px;right:auto;top:0;bottom:0;width:4px;height:auto}
  ${S} .retro-timeline li::before{left:-31px;top:5px}
  ${S} .retro-quote-photo{min-height:390px;width:min(100%,420px);margin:auto}
  ${S} .retro-timeline-side{min-height:240px}
  ${S} .retro-timeline-side .media{height:220px}
}
@media(max-width:720px){
  ${S} .slide{padding:26px 20px 22px;grid-template-rows:auto auto auto;align-content:start;background:linear-gradient(180deg,#f6e5b8,#f0d29b)}
  ${S} .slide::after{display:none}
  ${S} .header{height:auto;padding-bottom:9px}
  ${S} .retro-cover{grid-template-columns:1fr!important;gap:18px}
  ${S} .retro-cover h1{font-size:clamp(36px,10vw,48px)}
  ${S} .retro-record-scene{min-height:305px;margin-top:2px}
  ${S} .retro-disc{width:min(290px,82%)}
  ${S} .retro-sticker{width:92px;font-size:12.5px}
  ${S} .retro-track-grid{grid-template-columns:1fr!important}
  ${S} .retro-sleeve{max-width:360px;margin:12px auto 0;transform:none}
  ${S} .retro-rail{grid-auto-columns:82%;padding-right:18px;margin-right:0;margin-bottom:8px}
  ${S} .retro-timeline-wrap{grid-template-columns:1fr!important}
  ${S} .retro-timeline{grid-auto-flow:row!important;padding:0 0 0 34px!important}
  ${S} .retro-timeline::before{left:9px!important;right:auto!important;top:0!important;bottom:0!important;width:4px!important;height:auto!important}
  ${S} .retro-timeline li::before{left:-31px!important;top:5px!important}
  ${S} .retro-timeline-side{min-height:360px}
  ${S} .retro-ba-wrap{grid-template-columns:1fr!important}
  ${S} .retro-bars-grid{grid-template-columns:1fr!important}
  ${S} .retro-listener-hero{max-width:330px;margin:0 auto}
  ${S} .retro-quote-wrap{grid-template-columns:1fr!important}
  ${S} .retro-quote-photo{min-height:clamp(265px,82vw,320px);width:min(340px,90%)}
  ${S} .retro-quote-wrap .retro-quote{margin-inline:0;text-wrap:balance}
  ${S} .retro-table-scene{grid-template-columns:1fr!important}
  ${S} .retro-ticket{max-width:330px;margin:8px auto;transform:none}
  ${S} .retro-closing{grid-template-columns:1fr!important}
  html${S} .content{padding-bottom:20px!important}
}
@media print{${S} .retro-disc{animation:none}.retro-rail{overflow:visible}}
`,
  slides: String.raw`
<section class="slide active">
  ${head("10", "Anniversary edition", "สิบปีคลื่นเสียงสีส้ม")}
  <div class="content retro-cover">
    <div>
      <div class="eyebrow" data-animate>2016 · 2019 · 2022 · 2026</div>
      <h1 data-words>สิบปีของเสียง<br><span style="color:#8c351c">ที่ยังหมุนอยู่</span></h1>
      <p class="lead" data-animate>Orange Signal Records ชวนกลับไปฟังรอยขีดข่วน ความเงียบระหว่างแทร็ก และเพลงที่ทำให้ห้องเล็ก ๆ กลายเป็นโลกทั้งใบ</p>
      <div class="retro-meta" data-animate><span>${icon("vinyl-record")} ฉบับครบรอบ 10 ปี</span><span>${icon("broadcast")} 12 เพลงที่ถูกเลือกใหม่</span><span>${icon("calendar-star")} 20 มีนาคม 2570</span></div>
    </div>
    <div class="retro-record-scene" data-animate>
      <figure class="retro-disc" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Audio-Technica_turntable_playing_coloured_vinyl.jpg/1920px-Audio-Technica_turntable_playing_coloured_vinyl.jpg" alt="เครื่องเล่นแผ่นเสียงกำลังเล่นไวนิลสีสัน" loading="eager" decoding="async"></figure>
      <div class="retro-sticker"><strong>10</strong>years<br>on rotation</div>
      <div class="retro-credit-chip">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Audio-Technica_turntable_playing_coloured_vinyl.jpg" target="_blank" rel="noopener">M. Johnson / Wikimedia (CC BY 2.0)</a></div>
    </div>
  </div>
  ${foot("Orange Signal Records · Ten years in the grooves", "01")}
</section>

<section class="slide">
  ${head("11", "Tracklist", "สองด้านของคลื่น")}
  <div class="content retro-track-grid">
    <div>
      <div class="eyebrow" data-animate>Side A / Side B</div>
      <h2 data-animate>เลือกฟังทีละด้าน<br>เหมือนพลิกแผ่นจริง</h2>
      <div class="tabs" data-animate>
        <div role="tablist" aria-label="เลือกด้านของแผ่นเสียง">
          <button role="tab" id="rt-t1" aria-controls="rt-p1" aria-selected="true">Side A · 06 tracks</button>
          <button role="tab" id="rt-t2" aria-controls="rt-p2">Side B · 06 tracks</button>
        </div>
        <div role="tabpanel" id="rt-p1" aria-labelledby="rt-t1">
          <ul class="menu">
            <li><span class="dish">A1 · ฝั่งตรงข้ามของคลื่น</span><span class="dots"></span><span class="price">3:42</span><small>เปิดแผ่นด้วยเสียงวิทยุและคอร์ดกีตาร์สีอุ่น</small></li>
            <li><span class="dish">A2 · สัญญาณจากห้องเช่า</span><span class="dots"></span><span class="price">4:08</span><small>เพลงช้าที่บันทึกในห้องขนาดสี่ตารางเมตร</small></li>
            <li><span class="dish">A3 · สีส้มตอนเย็น</span><span class="dots"></span><span class="price">3:17</span><small>อ้างอิงบรรยากาศรายการวิทยุช่วงพระอาทิตย์ตก</small></li>
            <li><span class="dish">A4 · แถบแม่เหล็ก</span><span class="dots"></span><span class="price">2:58</span><small>เสียงซินธ์และริทึมแบบเครื่องกลและเทปคาสเซ็ต</small></li>
            <li><span class="dish">A5 · สองนาทีก่อนเที่ยงคืน</span><span class="dots"></span><span class="price">5:01</span><small>ช่วง bridge ที่ดังขึ้นเหมือนวิทยุกลับมาเล่นอีกครั้ง</small></li>
            <li><span class="dish">A6 · กลับบ้านผ่านซอยเดิม</span><span class="dots"></span><span class="price">3:36</span><small>ปิดด้าน A ด้วยเสียงจักรยานและฝนเบา ๆ</small></li>
          </ul>
        </div>
        <div role="tabpanel" id="rt-p2" aria-labelledby="rt-t2" hidden>
          <ul class="menu">
            <li><span class="dish">B1 · สัญญาณรบกวน</span><span class="dots"></span><span class="price">4:21</span><small>เสียงรบกวนตั้งใจที่กลายเป็นท่อนฮุก</small></li>
            <li><span class="dish">B2 · ห้องส่งสีเขียว</span><span class="dots"></span><span class="price">3:54</span><small>บันทึกพร้อมนักดนตรีสี่คนในเทกเดียว</small></li>
            <li><span class="dish">B3 · ต่อสายถึงกัน</span><span class="dots"></span><span class="price">3:28</span><small>คำถามเรื่องความห่างไกลและคลื่นวิทยุ</small></li>
            <li><span class="dish">B4 · ระหว่างสถานี</span><span class="dots"></span><span class="price">2:46</span><small>อินเทอร์ลูดที่ใช้เสียงวิทยุจริงจากจังหวัดชายทะเล</small></li>
            <li><span class="dish">B5 · ขีดข่วนบนแผ่นเดิม</span><span class="dots"></span><span class="price">6:12</span><small>เพลงยาวที่ปล่อยให้เสียงรอยขีดข่วนอยู่ต่อ</small></li>
            <li><span class="dish">B6 · ส่งสัญญาณอีกครั้ง</span><span class="dots"></span><span class="price">4:05</span><small>ปิดอัลบั้มด้วยเสียงเครื่องส่งที่ค่อย ๆ จางหาย</small></li>
          </ul>
        </div>
      </div>
    </div>
    <aside class="retro-sleeve" data-animate>
      <figure class="media" data-zoom><img src="https://live.staticflickr.com/5516/9759224905_691c071e19_b.jpg" alt="หัวเข็มบนแผ่นเสียงไวนิล" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://www.flickr.com/photos/97402086@N00/9759224905" target="_blank" rel="noopener">nan palmero / Flickr (CC BY 2.0)</a></figcaption></figure>
      <div class="retro-sleeve-copy"><strong>Signal / 10</strong><span>Anniversary edition · 180g amber vinyl · gatefold sleeve</span></div>
    </aside>
  </div>
  ${foot("Tracklist · เลือกแท็บ A/B เพื่อดูรายชื่อเพลง", "02")}
</section>

<section class="slide">
  ${head("12", "Catalogue", "Albums on rotation")}
  <div class="content">
    <div class="eyebrow" data-animate>From the shelf</div>
    <h2 data-animate>สามแผ่นที่พาเรา<br>มาถึงวันนี้</h2>
    <div class="rail retro-rail" data-animate aria-label="คลังอัลบั้มของ Orange Signal Records">
      <article class="retro-rail-card"><span class="year">2018</span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Yair_Nitzani_HaShem_Tamid_Album_Launch_At_The_Third_Ear_Record_Store_1.jpg/1280px-Yair_Nitzani_HaShem_Tamid_Album_Launch_At_The_Third_Ear_Record_Store_1.jpg" alt="บรรยากาศงานเปิดตัวอัลบั้มในร้านแผ่นเสียง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Yair_Nitzani_HaShem_Tamid_Album_Launch_At_The_Third_Ear_Record_Store_1.jpg" target="_blank" rel="noopener">Yossipik / Wikimedia (CC BY-SA 4.0)</a></figcaption></figure><div class="retro-rail-copy"><strong>ห้องเล็กที่ดังที่สุด</strong><span>อัลบั้มเปิดตัว · live room recordings</span></div></article>
      <article class="retro-rail-card"><span class="year">2022</span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg/1280px-Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg" alt="ชั้นวางแผ่นไวนิลจำนวนมากในคลังเพลง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg" target="_blank" rel="noopener">Melikamp / Wikimedia (CC BY-SA 4.0)</a></figcaption></figure><div class="retro-rail-copy"><strong>คลื่นที่ไม่มีวันหลับ</strong><span>12 นิทานจากห้องส่งกลางคืน</span></div></article>
      <article class="retro-rail-card"><span class="year">2026</span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Beach-Please-2022-main-stage-green-lights.jpg/1920px-Beach-Please-2022-main-stage-green-lights.jpg" alt="แสงไฟเวทีคอนเสิร์ตกลางงานดนตรี" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Beach-Please-2022-main-stage-green-lights.jpg" target="_blank" rel="noopener">PinkBeachPlanet / Wikimedia (CC BY-SA 4.0)</a></figcaption></figure><div class="retro-rail-copy"><strong>สิบปีบนเวทีเดียวกัน</strong><span>Anniversary live session · new masters</span></div></article>
    </div>
  </div>
  ${foot("Catalogue · เลื่อนการ์ดเพื่อดูอัลบั้ม", "03")}
</section>

<section class="slide">
  ${head("13", "Timeline", "Four chapters")}
  <div class="content retro-timeline-wrap">
    <div>
      <div class="eyebrow" data-animate>How the signal traveled</div>
      <h2 data-animate>จากห้องเช่า<br>ถึงเวทีครบรอบ</h2>
      <ol class="timeline retro-timeline" data-animate>
        <li><time>2016</time><strong>เริ่มอัดในห้องเช่า</strong><span>เครื่องสี่แชเนลและเพื่อนสามคน</span></li>
        <li><time>2019</time><strong>ออกอากาศครั้งแรก</strong><span>รายการวิทยุชุมชนทุกวันศุกร์</span></li>
        <li><time>2022</time><strong>อัลบั้มที่สอง</strong><span>บันทึกเสียงสดทั้งวงในเทกเดียว</span></li>
        <li><time>2026</time><strong>สิบปีบนร่องเสียง</strong><span>ฉบับครบรอบและทัวร์เล็ก ๆ สี่เมือง</span></li>
      </ol>
    </div>
    <div class="retro-timeline-side" data-animate>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg/1280px-Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg" alt="คลังแผ่นเสียงที่เรียงรายบนชั้น" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Vinyl_record_collection_in_The_Stacks_of_KDVS.jpg" target="_blank" rel="noopener">Melikamp / Wikimedia (CC BY-SA 4.0)</a></figcaption></figure>
      <div class="timeline-note">ทุกอัลบั้มเริ่มจากคำถามเดียว: เสียงแบบไหนที่ทำให้เราอยากกลับมาฟังอีกครั้ง</div>
    </div>
  </div>
  ${foot("Timeline · สี่บทจากห้องอัดสู่เวที", "04")}
</section>

<section class="slide">
  ${head("14", "Remaster", "Then / now")}
  <div class="content retro-ba-wrap">
    <div class="ba retro-ba" data-label="เปรียบเทียบมาสเตอร์เดิมกับฉบับรีมาสเตอร์" data-animate>
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Vinyl_record_close_up.jpg/1280px-Vinyl_record_close_up.jpg" alt="ร่องแผ่นเสียงในมาสเตอร์โทนเก่า">
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Vinyl_record_close_up.jpg/1280px-Vinyl_record_close_up.jpg" alt="ร่องแผ่นเสียงในฉบับรีมาสเตอร์ที่ชัดขึ้น">
      <span class="ba-label l">Original</span><span class="ba-label r">2026 remaster</span>
    </div>
    <div class="retro-ba-copy" data-animate>
      <div class="eyebrow">Before / after</div>
      <h3>เก็บความอบอุ่นไว้<br>แต่เปิดให้รายละเอียดหายใจ</h3>
      <p>ฉบับรีมาสเตอร์ลดฮิสส์ที่รบกวนเสียงร้อง โดยยังคงความอิ่มของเบสและรอยขีดข่วนที่ทำให้แผ่นนี้มีตัวตน</p>
      <small class="retro-mini-credit">ภาพประกอบ: <a href="https://commons.wikimedia.org/wiki/File:Vinyl_record_close_up.jpg" target="_blank" rel="noopener">ProtoplasmaKid / Wikimedia (CC BY-SA 3.0)</a> · ลากเส้นเปรียบเทียบ</small>
    </div>
  </div>
  ${foot("Remaster · ลากเส้นเพื่อเทียบต้นฉบับและฉบับใหม่", "05")}
</section>

<section class="slide">
  ${head("15", "Listeners", "Signals in numbers")}
  <div class="content retro-bars-grid">
    <div class="retro-listener-hero" data-animate>${icon("headphones")}<div class="big-number">${listenersK(listenerTotal)}</div><span>ผู้ฟังต่อเดือน<br><b>ข้อมูลตัวอย่างสำหรับแม่แบบ</b></span></div>
    <div class="retro-bars" data-animate>
      <h3 style="font-size:19px;margin-bottom:14px">ผู้ฟังแต่ละช่องทาง</h3>
      <div class="bars">
        ${monthlyListeners.map(([label, n]) => `<div class="bar"><label>${label}</label><div class="track"><div class="fill" style="--w:${n / 100}%"></div></div><strong>${listenersK(n)}</strong></div>`).join("")}
      </div>
      <p style="font-size:15px;line-height:1.5;color:#4b352a;margin-top:12px">ตัวเลขสมมติเพื่อสาธิตกราฟิก ไม่ใช่ข้อมูลของศิลปินหรือค่ายจริง</p>
    </div>
  </div>
  ${foot("ผู้ฟังรายเดือน · ข้อมูลสมมติ", "06")}
</section>

<section class="slide">
  ${head("16", "A note", "From the studio")}
  <div class="content retro-quote-wrap">
    <figure class="retro-quote-photo" data-animate>
      <div class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Audio-Technica_turntable_playing_coloured_vinyl.jpg/1920px-Audio-Technica_turntable_playing_coloured_vinyl.jpg" alt="เครื่องเล่นแผ่นเสียงในห้องส่ง" loading="lazy" decoding="async"></div>
      <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Audio-Technica_turntable_playing_coloured_vinyl.jpg" target="_blank" rel="noopener">M. Johnson / Wikimedia (CC BY 2.0)</a></figcaption>
    </figure>
    <div>
      <blockquote class="quote retro-quote" data-words>“เสียงของแผ่นเสียงไม่ได้ย้อนอดีต<br>แต่มันทำให้เราจำได้ว่า<br><span style="color:#8c351c">เราเคยรู้สึกอย่างไร</span>”</blockquote>
      <div class="retro-byline" data-animate><strong>อารีย์ วงศ์คลื่น</strong>ศิลปินและโปรดิวเซอร์ · Orange Signal Records<br><span class="fictional">คำกล่าวสมมติสำหรับแม่แบบ</span></div>
    </div>
  </div>
  ${foot("A note · เสียงจากห้องส่งของเรา", "07")}
</section>

<section class="slide">
  ${head("17", "Tour dates", "Four small rooms")}
  <div class="content retro-table-scene">
    <div class="table-scroll table-scene" data-animate>
      <table class="mini-table retro-tour-table">
        <thead><tr><th>วันที่</th><th>เมือง</th><th>สถานที่</th><th>สถานะ</th></tr></thead>
        <tbody>
          <tr><td><strong>20 มี.ค. 2570</strong></td><td>กรุงเทพฯ</td><td>The Listening Room</td><td><span class="retro-status soon">เร็ว ๆ นี้</span></td></tr>
          <tr><td><strong>27 มี.ค. 2570</strong></td><td>เชียงใหม่</td><td>Studio 108</td><td><span class="retro-status">เปิดจอง</span></td></tr>
          <tr><td><strong>03 เม.ย. 2570</strong></td><td>ขอนแก่น</td><td>Vinyl Corner</td><td><span class="retro-status">เปิดจอง</span></td></tr>
          <tr><td><strong>10 เม.ย. 2570</strong></td><td>หาดใหญ่</td><td>Sound Garden</td><td><span class="retro-status">เปิดจอง</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="retro-ticket" data-animate>${icon("ticket")}<strong>ON ROTATION</strong><span>รอบละ 120 ที่นั่ง<br>พร้อมฟังอัลบั้มทั้งแผ่น</span><span style="margin-top:12px;font-family:var(--display);font-size:17px;color:#37241b">เริ่ม 19:30</span></div>
  </div>
  ${foot("Tour dates · ตารางแสดงตัวอย่างสำหรับ template", "08")}
</section>

<section class="slide">
  ${head("18", "Encore", "ขอบคุณที่ยังฟัง")}
  <div class="content retro-closing">
    <div>
      <div class="eyebrow" data-animate>Still transmitting</div>
      <h2 data-words>วางเข็มลงบนแผ่น<br><span style="color:#8c351c">แล้วเจอกันอีกครั้ง</span></h2>
      <p class="lead" data-animate>ขอบคุณคนฟังทุกคนที่ทำให้เสียงเล็ก ๆ จากห้องเช่าเดินทางมาได้ถึงวันนี้ เราจะส่งสัญญาณต่อไปด้วยเพลงที่ยังอยากเล่า</p>
      <p class="retro-byline" data-animate style="max-width:460px">ติดตามอัลบั้มฉบับครบรอบและรอบแสดงได้ที่ <strong>hello@orangesignal.example</strong></p>
    </div>
    <div class="retro-invite" data-animate>
      <h3>Orange Signal<br>Ten Years Live</h3>
      <p>ฟังอัลบั้มเต็มพร้อมเรื่องเล่าเบื้องหลังในห้องแสดงเล็ก ๆ ที่ออกแบบให้เสียงเป็นพระเอก</p>
      <dl><dt>รอบแรก</dt><dd>20 มีนาคม 2570</dd><dt>สถานที่</dt><dd>The Listening Room</dd><dt>ประตูเปิด</dt><dd>18:30</dd></dl>
    </div>
  </div>
  ${foot("Orange Signal Records · Ten years in the grooves", "09")}
</section>
`,
};
