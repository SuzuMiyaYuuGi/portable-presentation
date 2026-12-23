// Anime Frame upgrade: launch deck for an original anime series and fan event. All characters,
// names, sigils and episode imagery are invented for this template; no existing IP is referenced.
const S = '[data-style="anime"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>โปรเจกต์ NEXT FRAME</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ประกาศตัวอย่าง</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;

export default {
  id: "anime",
  extends: true,
  category: "event",
  register: "storytelling",
  transition: "curtain",
  routing: {
    useWhen: "An original anime launch or fan event needs kinetic drama, episode discovery, character reveals, and a clear stream date",
    fonts: "M PLUS Rounded 1c EN · Kodchasan TH",
    grammar: "diagonal ink cuts, speed-line frames, poster typography, sticker labels, episode rails, sparkle accents, curtain motion",
    avoid: "borrowed characters or Japanese text as decoration, cosplay chrome, random neon, illegible angles",
  },
  credits: "ภาพ: Romain Guy / Wikimedia Commons (CC0 1.0); ภาพ: Nesnad / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{--a1:#ff5f87;--a2:#2d3cff;--a3:#56d8ff;--grad:linear-gradient(105deg,#ff5f87 0%,#ff8a9f 28%,#2d3cff 72%,#56d8ff 100%);--bg0:#fff1f6;--bg1:#ffffff;--ink:#151832;--muted:#4d526e;--line:rgba(21,24,50,.32);--glass:#ffffff;--soft:#e4e8ff;--on-a1:#fff;--slide-bg:#fff5f8;--media-r:6px;--person-r:8px;--hdr-ink:#151832;--hdr-muted:#4d526e;--hdr-accent:#c1265a;--th-ink:#fff;
  --sans:"M PLUS Rounded 1c","Kodchasan","Leelawadee UI",sans-serif;--display:"M PLUS Rounded 1c","Kodchasan","Leelawadee UI",sans-serif}
${S} .bg{background:linear-gradient(135deg,#fff 0 58%,#dff5ff 58%)}
${S} .bg::before{content:"";position:absolute;inset:-20%;background:repeating-conic-gradient(from 15deg at 82% 22%,rgba(45,60,255,.12) 0 2deg,transparent 2deg 8deg);mask-image:radial-gradient(circle at 82% 22%,#000,transparent 60%)}
${S} .bg::after,[data-style="anime"] .orb,[data-style="anime"] .aurora,[data-style="anime"] .spot,[data-style="anime"] .pt,[data-style="anime"] .grain,[data-style="anime"] .vignette{display:none}
${S} .slide{padding:26px 48px 20px;background:
  radial-gradient(circle at 92% 4%,rgba(255,95,135,.20),transparent 28%),
  radial-gradient(circle at 7% 94%,rgba(45,60,255,.13),transparent 31%),
  repeating-linear-gradient(116deg,transparent 0 22px,rgba(45,60,255,.038) 22px 23px,transparent 23px 47px),
  linear-gradient(138deg,#fffafd,#fff 52%,#eef7ff)}
${S} .slide:nth-of-type(3n+2){background:
  radial-gradient(circle at 9% 8%,rgba(86,216,255,.22),transparent 28%),
  radial-gradient(circle at 91% 78%,rgba(255,95,135,.15),transparent 34%),
  repeating-linear-gradient(24deg,transparent 0 19px,rgba(21,24,50,.04) 19px 20px),
  linear-gradient(145deg,#fff,#fbf7ff 48%,#edf8ff)}
${S} .slide::before{left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#ff5f87 0 37%,#2d3cff 37% 70%,#56d8ff 70%);box-shadow:0 4px 18px rgba(45,60,255,.12);opacity:1}
${S} .slide::after{content:attr(data-n);right:24px;top:44%;bottom:auto;font-size:210px;font-weight:900;color:transparent;-webkit-text-stroke:2px rgba(45,60,255,.09);transform:skew(-10deg);z-index:0}
${S} .header{min-height:54px;padding-bottom:8px;border-bottom:1px solid rgba(21,24,50,.16)}
${S} .mark{width:48px;height:48px;border-radius:7px 22px 7px 22px;background:#151832;color:#fff;box-shadow:5px 5px 0 #ff5f87,0 10px 20px rgba(45,60,255,.15)}
${S} .brand-text strong{font-size:15px;font-weight:900;letter-spacing:-.01em}
${S} .brand-text span{text-transform:none;letter-spacing:.06em;font-size:10px;color:#35406a;font-weight:700}
${S} .kicker{text-transform:none;letter-spacing:.04em;font-size:12px;color:#35406a;font-weight:800}
${S} .kicker b{background:linear-gradient(90deg,#c1265a,#2d3cff);-webkit-background-clip:text;background-clip:text;color:transparent;padding-block:.1em}
${S} .footer{border-top:1px solid rgba(21,24,50,.2);padding-top:8px;color:#3f4667;font-size:11.5px;font-weight:600}
${S} .content{padding-top:12px;padding-bottom:3px}
${S} h1,${S} h2,${S} h3{font-family:var(--display);color:#151832}
${S} h1{font-weight:900;letter-spacing:-.035em;line-height:1.24}
${S} h2{font-weight:900;letter-spacing:-.028em;line-height:1.25;margin-bottom:14px}
${S} h3{font-weight:900;letter-spacing:-.015em;line-height:1.35}
${S} p,${S} .lead{color:#4d526e;line-height:1.62}
${S} .eyebrow{background:none;color:#c1265a;-webkit-text-fill-color:currentColor;letter-spacing:.1em;font-weight:900}
${S} .eyebrow::before{background:linear-gradient(90deg,#ff5f87,#2d3cff);box-shadow:0 0 10px rgba(45,60,255,.16)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#c1265a;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .tier,${S} .itinerary li{background:
  radial-gradient(circle at 94% 8%,rgba(255,95,135,.13),transparent 32%),
  linear-gradient(145deg,#fff,#f7f8ff);border:2px solid #151832;border-radius:6px;box-shadow:8px 8px 0 rgba(45,60,255,.14),0 15px 30px rgba(21,24,50,.08);backdrop-filter:none}
${S} .card:hover,${S} .tier:hover{transform:translateY(-4px) rotate(-.2deg);box-shadow:11px 12px 0 rgba(255,95,135,.16),0 18px 30px rgba(21,24,50,.10)}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:2px solid #151832;position:relative;overflow:hidden}
${S} .card.a1::after,${S} .card.a2::after,${S} .card.a3::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#ff5f87,#2d3cff,#56d8ff)}
${S} .mini-table{background:#fff;border:2px solid #151832;border-radius:5px;box-shadow:8px 8px 0 rgba(255,95,135,.13);backdrop-filter:none;overflow:hidden}
${S} .mini-table th{background:#151832;color:#fff;text-transform:none;letter-spacing:.04em;font-weight:900;font-size:12px}
${S} .mini-table td{color:#343a5d;border-color:rgba(21,24,50,.14);font-weight:500}
${S} .mini-table tr:nth-child(even) td{background:#f8f8ff}
${S} .tag,${S} .pill{border:2px solid #151832;border-radius:5px;background:#fff;color:#151832;box-shadow:3px 3px 0 #ffd0de;backdrop-filter:none;font-weight:800}
${S} .ph-icon{width:27px;height:27px}
${S} .tabs [role=tab]{border:2px solid #151832;border-radius:5px;font-weight:900;background:#fff;color:#151832}
${S} .tabs [role=tab][aria-selected=true]{background:#2d3cff;color:#fff;border-color:#151832;box-shadow:4px 4px 0 #ff5f87}
${S} .rail{gap:16px;padding:8px 2px 18px;scrollbar-color:#2d3cff #eef1ff}
${S} .rail .card{min-height:265px;padding:18px;overflow:hidden}
${S} .fill{background:linear-gradient(90deg,#ff5f87,#2d3cff);box-shadow:0 0 12px rgba(45,60,255,.19)}
${S} .track{background:#e5e8fa}
${S} .bar label{color:#3e4567}
${S} .slide.active [data-animate]{animation-name:anCut}
${S} .slide.active [data-words] .w{animation-name:anWord}
${S} .slide.active [data-dir] .slide.active{animation-name:anTurn}
@keyframes anCut{from{opacity:0;transform:translateX(26px) skewX(-4deg) scale(.97)}to{opacity:1;transform:none}}
@keyframes anWord{from{opacity:0;transform:translateX(-.28em) skewX(7deg);filter:brightness(1.25)}to{opacity:1;transform:none;filter:none}}
@keyframes anTurn{from{opacity:0;transform:translateX(5%) skewX(-3deg)}to{opacity:1;transform:none}}
${S} .an-rule{display:block;height:4px;width:100%;margin:0 0 15px;background:linear-gradient(90deg,#ff5f87,#2d3cff 55%,#56d8ff);transform:scaleX(.08);transform-origin:left;box-shadow:0 2px 10px rgba(45,60,255,.14)}
${S} .slide.active .an-rule{animation:anDraw .82s cubic-bezier(.2,.8,.2,1) both}
@keyframes anDraw{from{transform:scaleX(.06);opacity:.2}to{transform:scaleX(1);opacity:1}}
/* cover */
${S} .an-cover{--cover-ink:#fff;--cover-muted:#e9ecff;--hdr-ink:#fff;--hdr-muted:#fff;--hdr-accent:#ffd7e3;--th-ink:#fff;--scrim:linear-gradient(90deg,rgba(11,13,38,.95) 0%,rgba(15,18,52,.86) 38%,rgba(18,22,64,.35) 69%,rgba(18,22,64,.55) 100%);padding:26px 48px 20px}
${S} .an-cover .cover-media img{object-position:50% 48%;filter:saturate(.82) contrast(1.08)}
${S} .an-cover .header{position:relative;z-index:4;border-bottom-color:rgba(255,255,255,.3);background:rgba(10,13,40,.92);padding:10px 14px;margin:-10px -14px 0}
${S} .an-cover .brand-text strong,${S} .an-cover .brand-text span,${S} .an-cover .kicker{color:#fff}
${S} .an-cover .kicker b{color:#ffd7e3}
${S} .an-cover .content{max-width:760px;position:relative;z-index:3}
${S} .an-cover h1{font-size:clamp(58px,7.2vw,96px);line-height:1.2;color:#fff}
${S} .an-cover .lead{color:#e9ecff;max-width:610px;font-size:19px}
${S} .an-cover .an-upper{display:inline-flex;align-items:center;gap:10px;padding:7px 12px;border:1px solid rgba(255,255,255,.55);background:rgba(26,29,78,.55);color:#fff;font-weight:900;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
${S} .an-cover .an-upper::before{content:"";width:24px;height:3px;background:#ff5f87}
${S} .an-cover .tagrow .tag{background:rgba(20,24,67,.9);color:#fff;border-color:rgba(255,255,255,.65);box-shadow:3px 3px 0 #ff5f87}
${S} .an-cover .footer{background:rgba(10,13,40,.92);padding:8px 12px;margin:0 -12px -4px;color:#fff}
${S} .an-cover .kicker{display:inline-block;padding:7px 11px;border-radius:4px;background:#0b0d26!important;color:#fff!important}
${S} .an-cover .kicker b{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
${S} .an-cover .footer span:last-child{display:inline-block;padding:4px 8px;border-radius:4px;background:#0b0d26!important;color:#fff!important}
${S} .an-cover :is(.header *,.footer *){color:#fff!important;-webkit-text-fill-color:#fff!important}
${S} .an-sticker{position:absolute;right:6vw;top:23%;z-index:3;width:190px;padding:16px 17px;transform:rotate(4deg);background:#fff;color:#151832;border:3px solid #151832;box-shadow:10px 10px 0 #2d3cff,15px 15px 0 rgba(255,95,135,.3);font-weight:900;line-height:1.3}
${S} .an-sticker b{display:block;color:#c1265a;font-size:28px;letter-spacing:-.04em;line-height:1}
${S} .an-sticker small{display:block;margin-top:7px;font-size:12px;line-height:1.45}
${S} .an-sticker::before{content:"NEW";position:absolute;right:-15px;top:-13px;padding:5px 10px;background:#ff5f87;color:#fff;border:2px solid #151832;font-size:11px;letter-spacing:.08em;transform:rotate(7deg)}
${S} .an-speed{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}
${S} .an-speed svg{width:100%;height:100%;opacity:.45}
${S} .an-cover .credit{top:96px;bottom:auto;right:22px;left:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#07111f!important;color:#fff!important;border:1px solid rgba(255,255,255,.42);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.32)}
/* chapter */
${S} .an-chapter{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:42px}
${S} .an-chapter-copy{padding:18px 6px}
${S} .an-chapter-no{font-size:clamp(100px,12vw,156px);font-weight:900;line-height:.9;letter-spacing:-.08em;color:#2d3cff;text-shadow:8px 8px 0 rgba(255,95,135,.18);position:relative;margin-bottom:16px}
${S} .an-chapter-no small{display:block;position:static;margin-top:10px;font-size:13.5px;letter-spacing:.16em;color:#a10f42;text-shadow:none}
${S} .an-chapter h2{font-size:clamp(36px,4.2vw,58px)}
${S} .an-frame-photo{position:relative;padding:10px;border:2px solid #151832;background:#fff;box-shadow:12px 12px 0 #2d3cff;transform:rotate(1.5deg)}
${S} .an-frame-photo .media{--ar:4/3;border:1px solid #151832;border-radius:2px}
${S} .an-frame-photo::before{content:"";position:absolute;left:-18px;top:20%;width:46px;height:44%;background:repeating-linear-gradient(90deg,#ff5f87 0 3px,transparent 3px 8px);opacity:.45;z-index:-1}
${S} .an-frame-photo .credit{background:rgba(10,13,40,.8)}
/* people */
${S} .an-roster{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
${S} .an-roster .person{position:relative;padding:12px 11px 14px;border:2px solid #151832;background:#fff;border-radius:4px;box-shadow:6px 6px 0 rgba(45,60,255,.12);overflow:hidden}
${S} .an-roster .person::after{content:"";position:absolute;right:-30px;bottom:-26px;width:92px;height:92px;background:repeating-conic-gradient(from 14deg,#ff5f87 0 3deg,transparent 3deg 11deg);opacity:.15}
${S} .an-roster .avatar{position:relative;border-radius:6px;overflow:hidden;background:#343cc5;color:#fff;border:2px solid #151832;font-size:40px;text-shadow:3px 3px 0 #151832;z-index:1}
${S} .an-roster .person:nth-child(2) .avatar{background:#2666b2}
${S} .an-roster .person:nth-child(3) .avatar{background:#aa305a}
${S} .an-roster .person:nth-child(4) .avatar{background:#056b76}
${S} .an-roster .avatar span{position:relative;z-index:1}
${S} .an-roster .person strong{font-size:15px;font-weight:900;color:#151832;position:relative;z-index:1}
${S} .an-roster .person span{font-size:12px;line-height:1.45;color:#4d526e;position:relative;z-index:1}
${S} .an-role{display:inline-block;margin-top:2px;padding:2px 6px;background:#f0f3ff;border:1px solid #151832;color:#2d3cff;font-size:10px;font-weight:900;letter-spacing:.04em}
/* episode rail */
${S} .an-episode-art{position:relative;height:105px;margin:-18px -18px 14px;background:
  linear-gradient(135deg,transparent 0 45%,rgba(255,255,255,.62) 45% 47%,transparent 47%),
  repeating-linear-gradient(116deg,rgba(255,255,255,.19) 0 2px,transparent 2px 14px),
  linear-gradient(140deg,#151832,#2d3cff 58%,#ff5f87);overflow:hidden;border-bottom:2px solid #151832}
${S} .an-episode-art::before{content:"";position:absolute;left:20%;top:-35%;width:30%;height:170%;background:rgba(255,255,255,.88);transform:rotate(20deg);opacity:.2}
${S} .an-episode-art::after{content:"EP";position:absolute;right:12px;bottom:-13px;font-size:54px;font-weight:900;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.7);letter-spacing:-.08em}
${S} .an-episode-card h3{font-size:17px;min-height:46px}
${S} .an-episode-card p{font-size:15px;line-height:1.5}
${S} .an-ep-meta{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:9px;border-top:1px solid rgba(21,24,50,.2);font-size:11px;font-weight:900;color:#2d3cff}
/* spotlight */
${S} .an-spot .eyebrow{display:inline-block;margin-bottom:18px}
${S} .an-spot .spot-num{font-size:clamp(120px,16vw,220px);padding-top:14px;line-height:1.16;color:#151832;text-shadow:7px 7px 0 rgba(255,95,135,.22);letter-spacing:-.06em}
${S} .an-spot .spot-num small{color:#c1265a;font-size:.24em;letter-spacing:.02em}
${S} .an-spot-panel{padding:22px 24px;position:relative;overflow:hidden}
${S} .an-spot-panel::before{content:"";position:absolute;right:-30px;top:-38px;width:150px;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ff5f87 0 28%,transparent 29%)}
${S} .an-date-list{display:grid;gap:9px;margin-top:15px}
${S} .an-date-list div{display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center;padding:9px 10px;background:#f2f4ff;border-left:4px solid #2d3cff}
${S} .an-date-list b{font-size:19px;color:#151832;font-weight:900}
${S} .an-date-list span{font-size:13px;color:#3f4667;line-height:1.4}
${S} .an-note{font-size:11.5px;color:#5a6080;margin-top:10px}
/* flip */
${S} .an-flips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
${S} .an-flip{min-height:280px;perspective:1200px}
${S} .an-flip .flip-front,${S} .an-flip .flip-back{min-height:280px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
${S} .an-flip .flip-back{visibility:hidden;opacity:0}
${S} .an-flip.flipped .flip-back{visibility:visible;opacity:1}
${S} .an-flip .flip-front{background:linear-gradient(150deg,#fff,#fff4f8);border:2px solid #151832;border-radius:4px;box-shadow:9px 9px 0 #ff5f87}
${S} .an-flip .flip-back{background:linear-gradient(150deg,#151832,#26337c);color:#fff;border:2px solid #151832;border-radius:4px;box-shadow:9px 9px 0 #56d8ff}
${S} .an-flip .flip-back h3,${S} .an-flip .flip-back p,${S} .an-flip .flip-back strong{color:#fff}
${S} .an-flip .flip-back p{font-size:15px;line-height:1.6;color:#e6e9ff}
${S} .an-flip .ph-icon{width:50px;height:50px;color:#2d3cff}
${S} .an-flip .flip-back .ph-icon{color:#56d8ff}
${S} .an-flip small{display:inline-block;font-size:10px;font-weight:900;letter-spacing:.1em;color:#c1265a}
${S} .an-flip h3{font-size:24px}
${S} .an-flip .flip-front::after{content:"แตะเพื่อเฉลย";font-size:11px;font-weight:900;color:#2d3cff;letter-spacing:.06em}
/* event map */
${S} .an-map-wrap{display:grid;grid-template-columns:minmax(0,1.36fr) minmax(260px,.64fr);gap:24px;align-items:center}
${S} .an-map{height:min(51vh,380px);aspect-ratio:16/10;border:2px solid #151832;background:#fff;box-shadow:8px 8px 0 rgba(255,95,135,.16);border-radius:5px}
${S} .an-map svg{width:100%;height:100%}
${S} .an-map .hotspot::before{content:attr(data-n);position:relative;z-index:2;font-size:14px;font-weight:900;color:#111827;-webkit-text-fill-color:#111827}
${S} .an-map .hotspot{border:3px solid #fff;background:#ff5f87;color:#111827;box-shadow:0 0 0 4px #151832,0 6px 18px rgba(21,24,50,.3);font-weight:900}
${S} .an-map .hotspot[aria-expanded=true]{background:#2d3cff}
${S} .an-map .hotspot::after{border-color:#ff5f87}
${S} .an-map .hs-pop{background:#fff;color:#151832;border:2px solid #151832;box-shadow:7px 7px 0 #2d3cff}
${S} .an-map .hs-pop h3{color:#151832}.an-map .hs-pop p{color:#4d526e}
${S} .an-map-side{display:grid;gap:12px}
${S} .an-map-side .card{padding:14px 16px;box-shadow:5px 5px 0 rgba(45,60,255,.11)}
${S} .an-map-side strong{display:block;color:#151832;font-size:16px;font-weight:900}
${S} .an-map-side span{display:block;color:#4d526e;font-size:12.5px;line-height:1.5;margin-top:3px}
/* pricing */
${S} .an-pricing .tier{padding:20px 20px 18px;position:relative;overflow:hidden;border-radius:5px;box-shadow:8px 8px 0 rgba(45,60,255,.12)}
${S} .an-pricing .tier::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#ff5f87,#56d8ff)}
${S} .an-pricing .tier.featured{transform:translateY(-8px);border-color:#151832;box-shadow:10px 11px 0 #ff5f87}
${S} .an-pricing .tier.featured::after{content:"แนะนำ";position:absolute;right:-28px;top:16px;width:100px;text-align:center;padding:4px 0;transform:rotate(38deg);background:#2d3cff;color:#fff;font-size:10px;font-weight:900;letter-spacing:.08em}
${S} .an-price{font-family:var(--display);font-size:clamp(34px,3.4vw,50px);font-weight:900;line-height:1.1;color:#151832;margin:4px 0 2px}
${S} .an-price small{font-size:.33em;font-weight:700;color:#5a6080}
${S} .an-pricing .tier h3{font-size:19px}
${S} .an-pricing .tier ul{font-size:13.2px;line-height:1.55;color:#4d526e}
${S} .an-merch-icon{height:64px;display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;border-bottom:1px solid rgba(21,24,50,.18)}
${S} .an-merch-icon .ph-icon{width:34px;height:34px;color:#c1265a}
${S} .an-merch-icon small{font-size:10px;font-weight:900;color:#2d3cff;letter-spacing:.08em}
/* closing */
${S} .an-end{grid-template-columns:minmax(0,1fr) minmax(300px,.78fr);gap:42px}
${S} .an-end h2{font-size:clamp(40px,5vw,68px);line-height:1.22}
${S} .an-cta{display:inline-flex;align-items:center;gap:10px;margin-top:22px;padding:11px 17px;background:#151832;color:#fff;border:2px solid #151832;border-radius:5px;box-shadow:6px 6px 0 #ff5f87;font-weight:900;font-size:14px}
${S} .an-cta .ph-icon{width:22px;height:22px;color:#56d8ff}
${S} .an-emblem{position:relative;min-height:310px;display:grid;place-items:center;border:2px solid #151832;background:#fff4f7;box-shadow:12px 12px 0 #2d3cff;overflow:hidden}
${S} .an-emblem::before{content:"";position:absolute;width:210px;aspect-ratio:1;border-radius:50%;border:4px solid #151832;box-shadow:0 0 0 15px rgba(255,95,135,.18),0 0 0 16px #151832}
${S} .an-emblem::after{content:"";position:absolute;width:320px;height:70px;background:#ff5f87;transform:rotate(-25deg);opacity:.3}
${S} .an-emblem .ph-icon{position:relative;z-index:2;width:108px;height:108px;color:#151832}
${S} :is(.an-upper,.an-sticker small,.an-roster .person span,.an-role,.an-ep-meta,.an-date-list span,.an-note,.an-flip small,.an-map-side span,.an-pricing .tier ul,.an-merch-icon small,.an-chapter-no small,.an-episode-card p){font-size:13.5px}
html${S} .rail .an-episode-card p{font-size:15.5px}
html${S} .an-spot p.an-note{font-size:15.5px;line-height:1.55}
${S} .an-flip .flip-front p{font-size:15.5px;line-height:1.55}
${S} .an-pricing .tier ul{font-size:15px}
${S} .an-end-tag{position:absolute;right:12px;bottom:12px;z-index:3;padding:6px 10px;background:#151832;color:#fff;font-size:10px;font-weight:900;letter-spacing:.08em}
@media(max-width:1000px){
  ${S} .an-chapter,.an-map-wrap,.an-end{grid-template-columns:1fr}
  ${S} .an-sticker{display:none}
  ${S} .an-flips{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:22px 20px 21px;background:radial-gradient(circle at 92% 0%,rgba(255,95,135,.14),transparent 32%),linear-gradient(145deg,#fffafd,#eef7ff)}
  ${S} .slide::after{display:none}
  ${S} .an-cover{padding:22px 20px 21px}
  ${S} .an-cover .cover-media::after{background:linear-gradient(180deg,rgba(10,13,40,.97),rgba(10,13,40,.88))!important}
  ${S} .an-cover .lead{color:#fff!important}
  ${S} .an-cover .footer span{background:#0b0d26!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
  ${S} .an-map .hotspot{background:#151832!important;color:#fff!important;border-color:#fff!important;box-shadow:0 0 0 3px #151832,0 0 0 5px #ff5f87}
  ${S} .an-map .hotspot::before{color:#fff!important;-webkit-text-fill-color:#fff!important}
  ${S} .an-cover .content{max-width:none}
  ${S} .an-chapter-no{font-size:clamp(105px,38vw,170px)}
  ${S} .an-frame-photo{transform:none}
  ${S} .an-roster{grid-template-columns:1fr 1fr!important}
  ${S} .an-flips{grid-template-columns:1fr!important}
  ${S} .an-flip,.an-flip .flip-front,.an-flip .flip-back{min-height:230px}
  ${S} .an-map{height:auto;aspect-ratio:1/1}
  ${S} .an-pricing .tier.featured{transform:none}
  ${S} .an-pricing{grid-template-columns:1fr!important;grid-auto-flow:row}
  ${S} .an-emblem{min-height:250px}
}
@media print{${S} .an-cover .cover-media{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active s-cover an-cover" data-n="01">
  <div class="cover-media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Night_street_in_Udagawach%C5%8D%2C_Tokyo_%2853335292514%29.jpg/1920px-Night_street_in_Udagawach%C5%8D%2C_Tokyo_%2853335292514%29.jpg" alt="ถนนในโตเกียวตอนกลางคืนกับแสงไฟหลากสี" loading="eager" decoding="async"><span class="credit">ภาพ: Romain Guy / Wikimedia Commons (CC0 1.0)</span></div>
  <div class="an-speed" aria-hidden="true"><svg viewBox="0 0 1280 720" preserveAspectRatio="none"><g fill="none" stroke="#fff" stroke-width="1"><path d="M770 720L1110 0M820 720L1160 0M880 720L1210 0M950 720L1270 0"/><path d="M740 40L1270 220M780 0L1270 160M700 130L1270 330"/></g></svg></div>
  ${head("๑", "ซีรีส์ต้นฉบับ", "ฤดูกาลแรก")}
  <div class="content">
    <span class="an-upper" data-animate>Original anime announcement</span>
    <h1 data-words>ลมผลัดใบ<br>ในคืนสุดท้าย</h1>
    <p class="lead" data-animate>เด็กสาวที่ได้ยินเสียงของเมือง ต้องส่งข้อความสุดท้ายไปถึงคนที่หายไป ก่อนรถไฟขบวนแรกของเช้าวันใหม่จะออกจากชานชาลา</p>
    <div class="tagrow" data-animate><span class="tag">12 ตอน</span><span class="tag">แฟนอีเวนต์ 1 วัน</span><span class="tag">เรื่องราวต้นฉบับ</span></div>
  </div>
  <div class="an-sticker" data-animate><b>09.01</b><small>สตรีมตอนแรก<br>พร้อมกัน 20:00 น.</small></div>
  ${foot("NEXT FRAME ORIGINAL · ภาพและข้อความใช้สาธิตเทมเพลต", "01")}
</section>

<section class="slide" data-n="02">
  ${head("๒", "ตอนที่หนึ่ง", "เรื่องย่อ")}
  <div class="content l-chapter an-chapter">
    <div class="an-chapter-copy">
      <div class="an-chapter-no">01<small>CHAPTER ONE</small></div>
      <h2 data-words>เสียงที่ไม่มีใคร<br>ได้ยินอีกแล้ว</h2>
      <p class="lead" data-animate>ทุกเย็น มินะได้ยินเสียงกระซิบชื่อสถานีที่ไม่มีในแผนที่ เธอตามไปพบรถไฟที่จอดรอเธอมาตั้งแต่วันเกิด</p>
      <span class="an-rule" data-animate></span>
      <p data-animate style="font-size:15px">ซีรีส์ต้นฉบับว่าด้วยการฟัง การจากลา และการเลือกส่งข้อความให้ถูกคนก่อนถึงรุ่งเช้า</p>
    </div>
    <div class="an-frame-photo" data-animate>
      <figure class="media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Mikawashima-station-sunset-aug2013.jpg/960px-Mikawashima-station-sunset-aug2013.jpg" alt="ชานชาลารถไฟยามพระอาทิตย์ตก" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Mikawashima-station-sunset-aug2013.jpg" target="_blank" rel="noopener">ภาพ: Nesnad / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("ตอนที่หนึ่ง · ภาพและเรื่องย่อเป็นตัวอย่างต้นฉบับ", "02")}
</section>

<section class="slide" data-n="03">
  ${head("๓", "ตัวละคร", "ทีมหลัก")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:18px">
      <div><div class="eyebrow" data-animate>ทีมหลักสี่คน</div><h2 data-animate style="margin-bottom:0">ทุกคนได้ยินเสียงคนละความถี่</h2></div>
      <span class="tag" data-animate>นามธรรม · ต้นฉบับ</span>
    </div>
    <div class="team an-roster">
      <figure class="person" data-animate><div class="avatar" aria-hidden="true"><span>มิ</span></div><figcaption><strong>มินะ</strong><span>ได้ยินเสียงที่ไม่มีอยู่</span><span class="an-role">ผู้ส่งสาร</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true"><span>เร</span></div><figcaption><strong>เรย์</strong><span>ช่างซ่อมนาฬิกาสถานี</span><span class="an-role">ผู้รักษาเวลา</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true"><span>อา</span></div><figcaption><strong>อาโออิ</strong><span>นักเขียนป้ายทางออก</span><span class="an-role">ผู้ทำแผนที่</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true"><span>คิ</span></div><figcaption><strong>คิระ</strong><span>เด็กส่งหนังสือพิมพ์กลางคืน</span><span class="an-role">ผู้ฟังคนใหม่</span></figcaption></figure>
    </div>
  </div>
  ${foot("ตัวละครและภาพโปรไฟล์เป็นนามธรรมทั้งหมด ไม่มีภาพบุคคลจริง", "03")}
</section>

<section class="slide" data-n="04">
  ${head("๔", "ตอน", "เรียงลำดับ")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px">
      <h2 data-animate style="margin-bottom:8px">สี่ตอนแรก<br>ที่พาไปสู่เสียงสุดท้าย</h2>
      <span class="tag" data-animate>ลากแนวนอน</span>
    </div>
    <div class="rail" data-animate>
      <article class="card a1 an-episode-card"><div class="an-episode-art" aria-hidden="true"></div><span class="eyebrow">EP. 01</span><h3>สถานีที่ไม่มีชื่อ</h3><p>มินะได้ยินเสียงเรียกจากชานชาลาร้าง และพบตั๋วรถไฟที่พิมพ์ชื่อเธอไว้แล้ว</p><div class="an-ep-meta"><span>24 นาที</span><span>9 ม.ค.</span></div></article>
      <article class="card a2 an-episode-card"><div class="an-episode-art" aria-hidden="true"></div><span class="eyebrow">EP. 02</span><h3>ป้ายทางออกสีแดง</h3><p>เรย์พบว่าป้ายทางออกทุกป้ายเปลี่ยนชื่อทุกครั้งที่รถไฟแล่นผ่าน</p><div class="an-ep-meta"><span>24 นาที</span><span>16 ม.ค.</span></div></article>
      <article class="card a3 an-episode-card"><div class="an-episode-art" aria-hidden="true"></div><span class="eyebrow">EP. 03</span><h3>ข้อความที่ไม่ได้ส่ง</h3><p>อาโออิพยายามเขียนแผนที่ใหม่ แต่ทุกเส้นทางกลับจบที่ประตูห้องรอผู้โดยสาร</p><div class="an-ep-meta"><span>24 นาที</span><span>23 ม.ค.</span></div></article>
      <article class="card a1 an-episode-card"><div class="an-episode-art" aria-hidden="true"></div><span class="eyebrow">EP. 04</span><h3>ก่อนไฟขบวนแรก</h3><p>ทั้งสี่คนต้องเลือกระหว่างส่งข้อความถึงคนหนึ่ง หรือเปิดประตูให้ทุกคนได้ยิน</p><div class="an-ep-meta"><span>24 นาที</span><span>30 ม.ค.</span></div></article>
    </div>
  </div>
  ${foot("รายชื่อตอนและกำหนดการเป็นข้อมูลตัวอย่าง", "04")}
</section>

<section class="slide" data-n="05">
  ${head("๕", "ผังออกอากาศ", "ตาราง")}
  <div class="content">
    <h2 data-animate>ปฏิทินออกอากาศ<br>สำหรับผู้ชมและงานแฟนมีต</h2>
    <div class="table-scroll" data-animate>
      <table class="mini-table">
        <thead><tr><th>วันที่</th><th>รายการ</th><th>ช่องทาง</th><th>เวลา</th><th>สถานะ</th></tr></thead>
        <tbody>
          <tr><td><strong>9 ม.ค.</strong></td><td>ตอนที่ 1–2</td><td>แพลตฟอร์มสตรีม</td><td>20:00</td><td><span class="status">เปิดให้ชม</span></td></tr>
          <tr><td><strong>16 ม.ค.</strong></td><td>ตอนที่ 3</td><td>แพลตฟอร์มสตรีม</td><td>20:00</td><td><span class="status">ตามกำหนด</span></td></tr>
          <tr><td><strong>24 ม.ค.</strong></td><td>แฟนมีต “เสียงจากชานชาลา”</td><td>ฮอลล์ตัวอย่าง</td><td>13:00</td><td><span class="status warn">จองที่นั่ง</span></td></tr>
          <tr><td><strong>30 ม.ค.</strong></td><td>ตอนที่ 4 + ทอล์กทีมงาน</td><td>แพลตฟอร์มสตรีม</td><td>20:30</td><td><span class="status">ตามกำหนด</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  ${foot("ตารางตัวอย่าง · วันเวลาและช่องทางเป็นข้อมูลสมมติ", "05")}
</section>

<section class="slide" data-n="06">
  ${head("๖", "จุดที่คนรอ", "ไฮไลต์")}
  <div class="content l-spotlight an-spot">
    <div>
      <div class="eyebrow" data-animate>ฤดูกาลแรก</div>
      <div class="spot-num" data-animate><span data-count="12" data-dec="0">12</span><small>ตอน</small></div>
      <p class="lead" data-animate style="font-size:19px">เรื่องราวจบในฤดูกาลเดียว แต่ทุกตอนทิ้งข้อความหนึ่งประโยคไว้ให้ผู้ชมกลับไปฟังซ้ำ</p>
      <span class="an-rule" data-animate></span>
      <p data-animate style="font-size:15.5px">รวมความยาวประมาณ 288 นาที เผยแพร่สัปดาห์ละตอนหลังงานแฟนมีตเปิดตัว</p>
    </div>
    <div class="card an-spot-panel" data-animate>
      <h3>ไทม์ไลน์การเปิดตัว</h3>
      <div class="an-date-list">
        <div><b>01</b><span>โปสเตอร์หลักและตัวอย่างตอนแรก</span></div>
        <div><b>02</b><span>แฟนมีตเปิดตัวพร้อมกิจกรรมสถานีจำลอง</span></div>
        <div><b>03</b><span>สตรีมสองตอนแรกพร้อมกัน</span></div>
        <div><b>04</b><span>ตอนจบและบทสัมภาษณ์ทีมสร้าง</span></div>
      </div>
      <p class="an-note">ตัวเลขตอนและกำหนดการเป็นข้อมูลตัวอย่างสำหรับเทมเพลต</p>
    </div>
  </div>
  ${foot("ไฮไลต์การเปิดตัว · ข้อมูลตัวอย่าง", "06")}
</section>

<section class="slide" data-n="07">
  ${head("๗", "ความลับ", "การ์ดพลิก")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:18px">
      <h2 data-animate style="margin-bottom:0">ความลับที่ตัวละครไม่ได้พูด</h2>
      <span class="tag" data-animate>แตะการ์ดเพื่อเฉลย</span>
    </div>
    <div class="an-flips">
      <button class="flip an-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>ความลับ 01</small><span class="ph-icon" data-phosphor-icon="headphones" data-phosphor-weight="bold" aria-hidden="true"></span><h3>มินะได้ยินเสียงนี้<br>ตั้งแต่ก่อนเกิด?</h3><p style="font-size:15.5px">หรือมีคนเปิดสถานีให้เธอฟังทุกคืนโดยไม่รู้ตัว</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="waveform" data-phosphor-weight="bold" aria-hidden="true"></span><div><h3>เฉลย</h3><p>เสียงนั้นไม่ใช่ความทรงจำของมินะ แต่เป็นข้อความที่แม่ของเธออัดไว้บนเทปม้วนสุดท้าย</p></div></div>
      </button>
      <button class="flip an-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>ความลับ 02</small><span class="ph-icon" data-phosphor-icon="clock" data-phosphor-weight="bold" aria-hidden="true"></span><h3>ทำไมนาฬิกาสถานี<br>เดินช้ากว่าปกติ?</h3><p style="font-size:15.5px">เพราะรอใครบางคน หรือเพราะไม่มีใครกล้าปล่อยเวลาเดิน</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="hourglass" data-phosphor-weight="bold" aria-hidden="true"></span><div><h3>เฉลย</h3><p>เรย์หยุดเข็มวินาทีไว้หนึ่งนาที เพื่อให้ทุกคนที่พลาดรถขบวนสุดท้ายยังมีโอกาสบอกลา</p></div></div>
      </button>
      <button class="flip an-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>ความลับ 03</small><span class="ph-icon" data-phosphor-icon="signpost" data-phosphor-weight="bold" aria-hidden="true"></span><h3>ป้ายสีแดงพาไปที่ไหน<br>ถ้าไม่มีทางออก?</h3><p style="font-size:15.5px">ทุกป้ายเขียนชื่อคนที่ผู้โดยสารยังไม่ได้พบเป็นครั้งสุดท้าย</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="door-open" data-phosphor-weight="bold" aria-hidden="true"></span><div><h3>เฉลย</h3><p>ป้ายสีแดงเปิดประตูสู่ห้องรอที่ทุกคนต้องเลือกว่าจะรอ หรือเดินกลับไปส่งข้อความด้วยตัวเอง</p></div></div>
      </button>
    </div>
  </div>
  ${foot("การ์ดพลิก · เนื้อหาเป็นความลับตัวอย่างของซีรีส์ต้นฉบับ", "07")}
</section>

<section class="slide" data-n="08">
  ${head("๘", "แผนที่งาน", "แฟนมีต")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:10px">
      <h2 data-animate style="margin-bottom:0">ฮอลล์ตัวอย่าง<br>แฟนมีตหนึ่งวัน</h2>
      <span class="tag" data-animate>แตะหมุดบนแผนที่</span>
    </div>
    <div class="an-map-wrap">
      <div class="an-map hotspots" data-animate>
        <svg viewBox="0 0 900 560" role="img" aria-label="แผนที่ฮอลล์งานแฟนมีตสมมติ">
          <defs><linearGradient id="anFloor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eef2ff"/></linearGradient><linearGradient id="anLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5f87"/><stop offset="1" stop-color="#2d3cff"/></linearGradient></defs>
          <rect width="900" height="560" fill="url(#anFloor)"/>
          <g fill="none" stroke="#151832" stroke-width="3"><rect x="72" y="65" width="756" height="424" rx="8"/><path d="M72 335h756M535 65v424M535 235h293"/></g>
          <g fill="#f0f3ff" stroke="#151832" stroke-width="2"><rect x="110" y="104" width="190" height="86" rx="3"/><rect x="325" y="104" width="168" height="86" rx="3"/><rect x="110" y="224" width="168" height="78" rx="3"/><rect x="305" y="224" width="188" height="78" rx="3"/><rect x="574" y="104" width="214" height="84" rx="3"/><rect x="574" y="267" width="214" height="40" rx="3"/><rect x="110" y="382" width="385" height="68" rx="3"/></g>
          <path d="M85 438h740" stroke="url(#anLine)" stroke-width="20" opacity=".17"/>
          <g fill="#151832" font-family="M PLUS Rounded 1c,sans-serif" font-size="15"><text x="132" y="154">MAIN STAGE</text><text x="348" y="154">PHOTO SET</text><text x="132" y="268">MERCH</text><text x="326" y="268">TALK LOUNGE</text><text x="600" y="154">STATION CAFÉ</text><text x="600" y="294">ENTRY</text><text x="135" y="423">ทางเดินสำหรับผู้เข้าชม</text></g>
          <g fill="none" stroke="#ff5f87" stroke-width="2" opacity=".55"><path d="M485 95v410M90 195h730M90 468h730"/></g>
        </svg>
        <button class="hotspot" style="--x:22%;--y:31%" aria-controls="an-hs1" aria-expanded="false" data-n="1" aria-label="เปิดรายละเอียดจุดที่ 1"></button>
        <div class="hs-pop" id="an-hs1" style="--x:22%;--y:31%" hidden><h3>Main Stage</h3><p>ฉายตอนแรก เปิดตัวนักพากย์ และกิจกรรมตอบคำถามเวลา 14:00 น.</p></div>
        <button class="hotspot" style="--x:46%;--y:28%" aria-controls="an-hs2" aria-expanded="false" data-n="2" aria-label="เปิดรายละเอียดจุดที่ 2"></button>
        <div class="hs-pop left" id="an-hs2" style="--x:46%;--y:28%" hidden><h3>Photo Set</h3><p>ฉากชานชาลาจำลองและไฟล์ภาพสำหรับผู้เข้าร่วมงาน เปิดให้ถ่ายทุก 10 นาที</p></div>
        <button class="hotspot" style="--x:78%;--y:24%" aria-controls="an-hs3" aria-expanded="false" data-n="3" aria-label="เปิดรายละเอียดจุดที่ 3"></button>
        <div class="hs-pop left" id="an-hs3" style="--x:78%;--y:24%" hidden><h3>Station Café</h3><p>เมนูธีมงานและที่พักคอยก่อนรอบฉาย เปิดตลอดงาน</p></div>
        <button class="hotspot" style="--x:28%;--y:71%" aria-controls="an-hs4" aria-expanded="false" data-n="4" aria-label="เปิดรายละเอียดจุดที่ 4"></button>
        <div class="hs-pop" id="an-hs4" style="--x:28%;--y:71%" hidden><h3>Merch &amp; Talk Lounge</h3><p>ตารางราคาสินค้าตัวอย่างและห้องพูดคุยทีมสร้าง มีทางลาดและทางเข้าแบบกว้าง</p></div>
      </div>
      <div class="an-map-side">
        <div class="card" data-animate><strong>13:00 · เปิดประตู</strong><span>รับป้ายชื่อและแผนที่งาน พร้อมเจ้าหน้าที่ดูแลทางเข้า</span></div>
        <div class="card" data-animate><strong>14:00 · รอบฉาย</strong><span>ตอนแรกบนจอหลัก พร้อมคำบรรยายภาษาไทย</span></div>
        <div class="card" data-animate><strong>16:30 · ทอล์กทีมสร้าง</strong><span>ฟังเบื้องหลังการออกแบบเสียงและฉากชานชาลา</span></div>
        <div class="tagrow"><span class="tag">ทางลาด</span><span class="tag">พื้นที่พัก</span><span class="tag">ข้อมูลตัวอย่าง</span></div>
      </div>
    </div>
  </div>
  ${foot("แผนที่งานสมมติ · โปรดตรวจเส้นทางจริงก่อนใช้งาน", "08")}
</section>

<section class="slide" data-n="09">
  ${head("๙", "สินค้าที่ระลึก", "ราคา")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:16px">
      <h2 data-animate style="margin-bottom:0">สามแพ็กเกจ<br>สำหรับผู้ชมงานแฟนมีต</h2>
      <span class="tag" data-animate>ราคาตัวอย่าง</span>
    </div>
    <div class="pricing an-pricing">
      <div class="tier" data-animate><div class="an-merch-icon"><span class="ph-icon" data-phosphor-icon="ticket" data-phosphor-weight="duotone" aria-hidden="true"></span><small>ENTRY</small></div><h3>ตั๋วชมงาน</h3><div class="an-price">฿390<small> / คน</small></div><ul><li>เข้าชมรอบฉาย</li><li>แผนที่งานพิมพ์</li><li>ตราประทับสะสม 1 ดวง</li></ul></div>
      <div class="tier featured" data-animate><div class="an-merch-icon"><span class="ph-icon" data-phosphor-icon="tote-simple" data-phosphor-weight="duotone" aria-hidden="true"></span><small>CREW</small></div><h3>แพ็กทีมผู้ฟัง</h3><div class="an-price">฿890<small> / คน</small></div><ul><li>สิทธิ์เหมือนแพ็กเริ่มต้น</li><li>โปสเตอร์และเข็มกลัดต้นฉบับ</li><li>คิวล่วงหน้าห้องถ่ายภาพ</li></ul></div>
      <div class="tier" data-animate><div class="an-merch-icon"><span class="ph-icon" data-phosphor-icon="star-four" data-phosphor-weight="fill" aria-hidden="true"></span><small>STATION</small></div><h3>แพ็กผู้โดยสารกลางคืน</h3><div class="an-price">฿1,490<small> / คน</small></div><ul><li>สิทธิ์ทุกอย่างในแพ็ก CREW</li><li>ของสะสมหมายเลขเฉพาะ</li><li>วงสนทนากับทีมออกแบบเสียง</li></ul></div>
    </div>
  </div>
  ${foot("ราคาและสิทธิ์เป็นข้อมูลตัวอย่าง ไม่ใช่ข้อเสนอขายจริง", "09")}
</section>

<section class="slide" data-n="10">
  ${head("๑๐", "พบกันที่ชานชาลา", "ปิดท้าย")}
  <div class="content l-split rev an-end">
    <div class="an-emblem" data-animate aria-hidden="true"><span class="ph-icon" data-phosphor-icon="train" data-phosphor-weight="duotone"></span><span class="an-end-tag">NEXT FRAME · 2027</span></div>
    <div>
      <div class="eyebrow" data-animate>ซีรีส์ต้นฉบับ · แฟนมีต</div>
      <h2 data-words>ฟังให้สุด<br>ก่อนรถไฟออก</h2>
      <p class="lead" data-animate style="font-size:18px">ติดตามตัวอย่างตอนแรก ปฏิทินสตรีม และรายละเอียดงานแฟนมีตผ่านช่องทางทางการของ NEXT FRAME</p>
      <span class="an-cta" data-animate><span class="ph-icon" data-phosphor-icon="bell-ringing" data-phosphor-weight="bold" aria-hidden="true"></span>เปิดการแจ้งเตือนกำหนดฉาย</span>
    </div>
  </div>
  ${foot("จบการประกาศ · เรื่อง ตัวละคร และภาพประกอบเป็นต้นฉบับตัวอย่าง", "10")}
</section>
`,
};
