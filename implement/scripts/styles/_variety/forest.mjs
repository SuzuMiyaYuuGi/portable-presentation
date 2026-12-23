// Forest Canopy upgrade: an ecotourism and conservation programme for a fictional national-park community.
// The visual grammar keeps the moss, canopy and gold identity, then adds mist layers, trail seals, map contours and growth motion.
const S = '[data-style="forest"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>อุทยานตัวอย่าง · ป่าดงฝน</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · 12–14 ธันวาคม 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

const forestPhoto = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&h=900&q=72";
const trailPhoto = "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=72";
const restoreBefore = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Deforested_land_at_Woodside_of_Mulderie_-_geograph.org.uk_-_5965069.jpg/1280px-Deforested_land_at_Woodside_of_Mulderie_-_geograph.org.uk_-_5965069.jpg";
const restoreAfter = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Scioto_Grove_-_Reforestation_Area_1.jpg/1280px-Scioto_Grove_-_Reforestation_Area_1.jpg";
const canopyPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Sunbeams_Filtering_Through_the_Forest_Canopy_at_National_Botanical_Garden%2C_Bangladesh.jpg/1280px-Sunbeams_Filtering_Through_the_Forest_Canopy_at_National_Botanical_Garden%2C_Bangladesh.jpg";

export default {
  id: "forest",
  extends: true,
  category: "travel",
  register: "tourism",
  transition: "fade",
  credits: "Unsplash photos by Sebastian Unrau and Luca Bravo (Unsplash License). Wikimedia Commons photos by Peter Wood (CC BY-SA 2.0), Sixflashphoto (CC BY-SA 4.0) and Mahbub Hasan Mreedul (CC BY-SA 4.0). Trail illustration is original inline SVG.",
  routing: {
    useWhen: "An ecotourism operator, national park or conservation programme needs a warm, evidence-led visitor journey",
    fonts: "Bree Serif EN · Mitr TH",
    grammar: "misty canopy fields, organic arch frames, moss and gold trail seals, contour maps, growth reveals, photo-led itineraries",
    avoid: "generic leaf badges on every card, wellness beige, random green gradients, turning local residents into scenery",
  },
  css: String.raw`
html${S}{--a1:#b7db55;--a2:#235d42;--a3:#e0b15b;--grad:linear-gradient(90deg,#b7db55,#e0b15b);--bg0:#0b2118;--bg1:#143827;--ink:#f4f5d4;--muted:#c7d1ae;--line:rgba(183,219,85,.34);--glass:#173f2d;--soft:#244f3a;--on-a1:#0b2118;--slide-bg:#0e291d;--media-r:24px 5px 24px 5px;--person-r:50%;--th-ink:#f4f5d4;
  --sans:"Bree Serif","Mitr","Leelawadee UI",serif;--display:"Bree Serif","Mitr","Leelawadee UI",serif}
${S} .bg{background:radial-gradient(ellipse at 78% 12%,rgba(183,219,85,.13),transparent 37%),linear-gradient(145deg,#071c13,#113624 48%,#071710)}
${S} .bg::before{content:"";position:absolute;inset:-20%;opacity:.9;background:radial-gradient(ellipse at 12% 22%,rgba(183,219,85,.16) 0 6%,transparent 6.5%),radial-gradient(ellipse at 78% 18%,rgba(224,177,91,.1) 0 9%,transparent 9.5%),radial-gradient(ellipse at 70% 86%,rgba(183,219,85,.1) 0 11%,transparent 11.5%);transform:rotate(-7deg)}
${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain{display:none}
${S} .vignette{display:none}
${S} .slide{padding:37px 56px 23px;background:
  radial-gradient(ellipse at 81% 12%,rgba(183,219,85,.1),transparent 25%),
  radial-gradient(ellipse at 15% 86%,rgba(224,177,91,.09),transparent 28%),
  linear-gradient(145deg,#0b2419 0%,#123622 52%,#0a2118 100%)}
${S} .slide::before{left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#b7db55 0 21%,#e0b15b 21% 29%,transparent 29%);opacity:1}
${S} .slide::after{right:-2vw;top:12%;bottom:auto;font-family:var(--display);font-size:min(210px,23vh);color:rgba(183,219,85,.045);-webkit-text-stroke:0;letter-spacing:-.08em}
${S} .header{height:58px;border-bottom:1px solid rgba(183,219,85,.2);padding-bottom:11px}
${S} .footer{border-top:1px solid rgba(183,219,85,.18);padding-top:9px;font-size:12.5px;color:#c7d1ae}
${S} .brand-text strong{color:#f4f5d4;font-size:15px}
${S} .brand-text span{color:#bcd0a2;font-size:11px;letter-spacing:.12em}
${S} .kicker{color:#d9e2c1;font-size:12.5px;letter-spacing:.09em}
${S} .kicker b{color:#f0cd83}
${S} .mark{width:49px;height:49px;border-radius:5px 24px 5px 24px;background:#b8dc5e;color:#0a2118;box-shadow:6px 8px 0 #06160e,0 0 0 1px rgba(255,255,255,.16) inset;transform:rotate(-2deg)}
${S} .mark .ph-icon{width:27px;height:27px}
@media(min-width:721px){html${S}{--hdr-ink:#f4f5d4;--hdr-muted:#c7d1ae;--hdr-accent:#f0cd83}}
${S} h1,${S} h2,${S} h3{color:#f4f5d4;font-family:var(--display);letter-spacing:-.015em}
${S} h1{font-size:clamp(42px,5vw,70px);line-height:1.24}
${S} h2{font-size:clamp(31px,3.2vw,45px);line-height:1.28;margin-bottom:11px}
${S} h3{line-height:1.34}
${S} p,${S} .lead,${S} .stat-label,${S} .card p,${S} .timeline span,${S} .itinerary p{color:#c7d1ae}
${S} .lead{color:#ecf1d7;font-size:clamp(18px,1.7vw,22px);line-height:1.58}
${S} .eyebrow{color:#dbeaa8;letter-spacing:.13em;font-weight:700}
${S} .eyebrow::before{width:30px;height:3px;background:linear-gradient(90deg,#b7db55,#e0b15b);border-radius:99px}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#c9e86d;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .itinerary li,${S} .tier{border-radius:5px 27px 5px 27px;background:linear-gradient(145deg,rgba(26,67,47,.98),rgba(13,43,29,.98));border:1px solid rgba(183,219,85,.36);box-shadow:8px 10px 0 rgba(4,18,11,.46),0 20px 42px rgba(0,0,0,.18);backdrop-filter:none}
${S} .card::before{content:"";position:absolute;inset:8px;border:1px solid rgba(224,177,91,.15);border-radius:3px 21px 3px 21px;pointer-events:none}
${S} .card{position:relative;overflow:hidden}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid rgba(183,219,85,.36)}
${S} .card.a1::after,${S} .card.a2::after,${S} .card.a3::after{content:"";position:absolute;left:0;top:0;width:6px;height:56px;background:linear-gradient(#b7db55,#235d42);border-radius:0 0 6px}
${S} .card.a2::after{background:linear-gradient(#e0b15b,#8a6a2e)}
${S} .banner{border-radius:30px 5px 30px 5px;background:linear-gradient(135deg,#d9b061,#b48736);border:0;box-shadow:9px 11px 0 #071b12;color:#10281b}
${S} .banner :is(h3,p,.num,strong){color:#10281b!important}
${S} .tag,${S} .pill{border-radius:4px 13px 4px 13px;background:rgba(13,42,28,.88);color:#edf3d2;border:1px solid rgba(183,219,85,.4);backdrop-filter:none}
${S} .mini-table th{background:#1c4a34;color:#eff5d4;letter-spacing:.06em;text-transform:none}
${S} .mini-table td{color:#d8e0c1;border-color:rgba(183,219,85,.18)}
${S} .fill{background:linear-gradient(90deg,#b7db55,#e0b15b)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#e0b15b,#b7db55)}
${S} .timeline::before{background:linear-gradient(90deg,#b7db55,#e0b15b)}
${S} .timeline li::before{border-color:#b7db55;background:#0d2b1d;box-shadow:0 0 0 5px rgba(183,219,85,.1)}
${S} .timeline time{color:#d9ef9a}
${S} .itinerary .day{color:#e0c982;letter-spacing:.09em}
${S} .itinerary h3{font-size:19px}
${S} .pricing{gap:16px}
${S} .tier{padding:21px 21px 19px;position:relative;overflow:hidden}
${S} .tier::before{content:"";position:absolute;right:-20px;top:-20px;width:85px;height:85px;border:1px solid rgba(224,177,91,.24);border-radius:50%}
${S} .tier.featured{background:linear-gradient(145deg,#2b5d40,#163c2a);border:1px solid #d7ef8b;transform:translateY(-7px);box-shadow:10px 13px 0 #071b12,0 0 0 1px rgba(255,255,255,.06) inset}
${S} .tier .price{color:#dff29d}
${S} .tier .price small{color:#c7d1ae}
${S} .tier ul{color:#c7d1ae}
${S} .status{color:#e6efcd}
${S} .status::before{background:#b7db55}
${S} .ph-icon{width:25px;height:25px}
${S} .slide.active [data-animate]{animation-name:forestSprout;animation-duration:.78s}
${S} .slide.active [data-words] .w{animation-name:forestWord;animation-duration:.86s}
/* The canopy stays still while the headline and cards unfurl. */
html${S}[data-transition="fade"] .deck[data-dir] .slide.active{animation-duration:.34s}
html${S} .deck .slide.leaving{visibility:hidden}
@keyframes forestSprout{0%{opacity:0;transform:translateY(22px)}62%{opacity:1;transform:translateY(-3px)}100%{opacity:1;transform:none;filter:none}}
@keyframes forestWord{0%{opacity:0;transform:translateY(.45em) rotate(-1.2deg)}68%{opacity:1;transform:translateY(-.03em);filter:none}100%{opacity:1;transform:none;filter:none}}

@keyframes forestGlint{0%,100%{opacity:.2;transform:translate(0,0)}48%{opacity:.86;transform:translate(34px,-24px)}74%{opacity:.55;transform:translate(11px,-39px)}}
@keyframes forestPulse{0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.08);opacity:.82}}

/* Hold both comparison photos still and draw the handle between them. */
${S} .slide.active .impact-photo[data-animate]{animation-delay:.45s}
@media screen and (min-width:721px) and (prefers-reduced-motion:no-preference){
  ${S} .slide.active .forest-ba::after{animation:forestDivider .56s cubic-bezier(.16,1,.3,1) .36s both}
  @keyframes forestDivider{from{transform:scaleY(.08)}to{transform:scaleY(1)}}
}
/* layered mist and canopy scene, used inside each slide so the deck never sits on a flat field */
${S} .fx{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
${S} .fx::before{content:"";position:absolute;inset:-12% -8%;background:
  radial-gradient(ellipse at 16% 24%,rgba(230,243,194,.13) 0 5%,transparent 14%),
  radial-gradient(ellipse at 54% 28%,rgba(200,225,167,.12) 0 8%,transparent 19%),
  radial-gradient(ellipse at 85% 70%,rgba(224,177,91,.08) 0 9%,transparent 20%);
  opacity:.62}
${S} .fx::after{content:"";position:absolute;left:-4%;right:-4%;bottom:-18%;height:50%;background:
  radial-gradient(ellipse at 15% 72%,rgba(7,23,15,.94) 0 22%,transparent 23%),
  radial-gradient(ellipse at 39% 84%,rgba(5,18,12,.96) 0 20%,transparent 21%),
  radial-gradient(ellipse at 71% 75%,rgba(4,16,10,.96) 0 25%,transparent 26%),
  radial-gradient(ellipse at 93% 84%,rgba(4,16,10,.94) 0 18%,transparent 19%);transform:rotate(-2deg)}
${S} .fx i{position:absolute;display:block;border:1px solid rgba(183,219,85,.13);border-radius:50%}
${S} .fx i:nth-child(1){width:320px;height:320px;right:-90px;top:-130px}
${S} .fx i:nth-child(2){width:180px;height:180px;left:28%;top:-110px;border-color:rgba(224,177,91,.13)}
${S} .fx i:nth-child(3){width:6px;height:6px;left:14%;top:32%;background:#dbeaa8;border:0;box-shadow:0 0 16px #b7db55,48px 92px 0 rgba(224,177,91,.7),210px 18px 0 rgba(183,219,85,.8),720px 120px 0 rgba(224,177,91,.65);animation:forestPulse 4.8s ease-in-out infinite}
${S} .fx b{position:absolute;left:12%;right:12%;top:22%;height:1px;background:linear-gradient(90deg,transparent,rgba(224,177,91,.22),transparent);box-shadow:0 210px rgba(183,219,85,.1),0 360px rgba(224,177,91,.08)}
/* Move small lights independently of the full-bleed canopy. */
${S} .fx b::after{content:"";position:absolute;left:78%;top:-30px;width:5px;height:5px;border-radius:50%;background:#e5f9a7;box-shadow:0 0 10px 3px #b7db5577,36px 12px 3px #f9ce77,-26px 31px 2px #d0e98e;animation:forestGlint 8.5s ease-in-out infinite}

/* cover, trail and map compositions */
${S} .s-cover{--cover-ink:#f7f7df;--cover-muted:#e0e7ca;--scrim:linear-gradient(90deg,rgba(4,18,11,.92) 0%,rgba(4,18,11,.72) 38%,rgba(4,18,11,.22) 70%,rgba(4,18,11,.04) 100%)}
${S} .s-cover .content{max-width:min(780px,64vw)}
${S} .s-cover .cover-media img{filter:saturate(.86) contrast(1.06)}
${S} .forest-cover .content{justify-content:center;gap:10px;width:min(820px,68vw);padding:24px 28px 23px;background:linear-gradient(90deg,rgba(4,18,11,.86),rgba(4,18,11,.54) 72%,rgba(4,18,11,.06));border-left:3px solid #b7db55;border-radius:0 30px 5px 0}
${S} .forest-cover h1{max-width:760px;text-shadow:0 3px 24px rgba(0,0,0,.35)}
${S} .forest-cover .lead{max-width:600px}
${S} .forest-cover .header{border-bottom-color:rgba(255,255,255,.2)}
${S} .forest-cover .footer{border-top-color:rgba(255,255,255,.18)}
html${S} .forest-cover .kicker,html${S} .forest-cover .kicker b,html${S} .closing .kicker,html${S} .closing .kicker b{color:#fff!important;-webkit-text-fill-color:#fff!important}
html${S} .forest-cover .kicker,html${S} .forest-cover .kicker b,html${S} .closing .kicker,html${S} .closing .kicker b{background:rgba(4,18,11,.88)!important;padding:3px 6px}
html${S} .forest-cover .header .kicker b,html${S} .closing .header .kicker b{color:#fff!important;-webkit-text-fill-color:#fff!important}
html${S} .slide.s-cover .header .kicker{background:#07120b!important;color:#fff!important}
html${S} .slide.s-cover .header .kicker b{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
${S} .cover-rule{display:flex;align-items:center;gap:12px;margin-top:15px;color:#f1f4df;font-size:13.5px;letter-spacing:.06em}
${S} .cover-rule::before{content:"";width:70px;height:1px;background:linear-gradient(90deg,#b7db55,#e0b15b)}
${S} .cover-rule .ph-icon{width:20px;height:20px;color:#dceb9a}
${S} .cover-credit{position:absolute;right:0;bottom:78px;z-index:4;max-width:330px;color:#e6e9db;background:rgba(4,18,11,.68);border:1px solid rgba(255,255,255,.18);border-radius:18px 3px 18px 3px;padding:7px 12px;font-size:11px;line-height:1.45}
${S} .cover-facts{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}
${S} .cover-facts span{padding:10px 15px;border:1px solid rgba(229,239,201,.26);background:rgba(10,33,21,.54);border-radius:22px 4px 22px 4px;font-size:13.5px;color:#f5f7e5}
${S} .trail-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.75fr);gap:24px;align-items:stretch;min-height:0}
${S} .forest-days{grid-auto-flow:row;grid-template-columns:1fr;gap:10px;align-content:stretch}
${S} .forest-days li{position:relative;padding:14px 18px 14px 64px;min-height:92px;justify-content:center}
${S} .forest-days li::before{content:"";position:absolute;left:22px;top:25px;width:19px;height:19px;border-radius:50%;border:2px solid #d9ee91;background:#0c291b;box-shadow:0 0 0 6px rgba(183,219,85,.1)}
${S} .forest-days li:not(:last-child)::after{content:"";position:absolute;left:31px;top:45px;bottom:-12px;width:1px;background:linear-gradient(#b7db55,rgba(183,219,85,.15))}
${S} .forest-days .day{position:static;width:auto;font-size:13.5px;color:#ffe3a0;letter-spacing:.06em;text-align:left;line-height:1.3}
${S} .forest-days h3{margin:0 0 3px;font-size:20px}
${S} .forest-days p{font-size:15px;line-height:1.52}
${S} .trail-media{position:relative;min-height:0;height:100%;border:1px solid rgba(224,177,91,.32);box-shadow:12px 15px 0 rgba(4,18,11,.5);transform:translateY(5px) rotate(.35deg)}
${S} .trail-media::before{content:"";position:absolute;inset:9px;z-index:2;border:1px solid rgba(255,255,255,.22);border-radius:17px 2px 17px 2px;pointer-events:none}
${S} .trail-media .credit{max-width:calc(100% - 18px)}
${S} .trail-badge{position:absolute;left:18px;top:18px;z-index:3;display:flex;align-items:center;gap:8px;padding:7px 11px;background:rgba(8,29,18,.82);border:1px solid rgba(224,177,91,.5);border-radius:18px 3px 18px 3px;color:#f8efd8;font-size:13.5px}
${S} .forest-map-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(280px,.45fr);gap:22px;align-items:stretch;min-height:0}
${S} .forest-map{height:100%;min-height:382px;overflow:hidden;border:1px solid rgba(224,177,91,.34);background:linear-gradient(145deg,#123a27,#092419);box-shadow:11px 14px 0 rgba(3,14,9,.48);border-radius:24px 4px 24px 4px}
${S} .forest-map::before{content:"";position:absolute;inset:10px;border:1px solid rgba(224,177,91,.18);border-radius:18px 2px 18px 2px;z-index:1;pointer-events:none}
${S} .forest-map .map-art{position:absolute;inset:0;width:100%;height:100%}
${S} .forest-map .contour{stroke:rgba(222,238,183,.17);stroke-width:1.2;fill:none}
${S} .forest-map .ridge{fill:rgba(10,33,21,.72);stroke:rgba(183,219,85,.28);stroke-width:1.2}
${S} .forest-map .river{fill:none;stroke:rgba(110,190,180,.72);stroke-width:8;stroke-linecap:round}
${S} .forest-map .route{fill:none;stroke:#d9eb91;stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round;pathLength:1;stroke-dasharray:1;stroke-dashoffset:1}
${S} .slide.active .forest-map .route{animation:forestDraw 2s cubic-bezier(.62,0,.2,1) .3s both}
@keyframes forestDraw{to{stroke-dashoffset:0}}
${S} .forest-map .camp{fill:#e0b15b;stroke:#10281b;stroke-width:2}
${S} .forest-map .trees{fill:rgba(183,219,85,.16)}
${S} .forest-map .hotspot{width:38px;height:38px;margin:-19px 0 0 -19px;border:2px solid #f7f4d8;background:#d7a850;color:#10281b;box-shadow:0 6px 16px rgba(0,0,0,.4),0 0 0 6px rgba(224,177,91,.13)}
${S} .forest-map .hotspot::after{border-color:#d9eb91}
${S} .forest-map .hs-pop{width:min(260px,58%);background:#f3f0d9;color:#122a1d;border:1px solid #b28b40;box-shadow:9px 10px 0 rgba(3,15,9,.48)}
${S} .forest-map .hs-pop h3{color:#183424;font-size:16px}
${S} .forest-map .hs-pop p{color:#415844;font-size:15px}
${S} .map-notes{display:flex;flex-direction:column;gap:12px}
${S} .map-note{padding:15px 17px;border-left:3px solid #b7db55;background:linear-gradient(90deg,rgba(26,67,47,.96),rgba(13,43,29,.7));border-radius:0 18px 4px 0;box-shadow:7px 8px 0 rgba(3,14,9,.32)}
${S} .map-note b{display:block;font-family:var(--display);color:#e4f1b1;font-size:16px;margin-bottom:3px}
${S} .map-note span{font-size:13.5px;line-height:1.5;color:#c7d1ae}
${S} .map-key{display:flex;gap:9px;align-items:center;font-size:13.5px;color:#e6ecd2;margin-top:2px}
${S} .map-key i{width:9px;height:9px;border-radius:50%;background:#d7a850;box-shadow:0 0 0 4px rgba(215,168,80,.12)}

/* before/after, wildlife and impact */
${S} .ba-wrap{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(260px,.6fr);gap:22px;align-items:center;min-height:0}
${S} .forest-ba{height:min(48vh,345px);min-height:0;--ar:auto;border:1px solid rgba(224,177,91,.5);box-shadow:13px 15px 0 rgba(3,14,9,.52);background:#0c271a}
${S} .forest-ba::before{content:"";position:absolute;inset:9px;z-index:2;border:1px solid rgba(255,255,255,.22);border-radius:18px 2px 18px 2px;pointer-events:none}
${S} .forest-ba .ba-label{background:rgba(7,24,15,.82);border:1px solid rgba(224,177,91,.42);border-radius:16px 3px 16px 3px;color:#f8f2d8;padding:6px 11px;font-size:13.5px}
${S} .ba-credit{font-size:12.5px;line-height:1.34;color:#eef3da;margin-top:5px;max-width:660px}
${S} .ba-credit a{color:#f6f8e8;text-decoration:underline;text-decoration-color:rgba(246,248,232,.6);text-underline-offset:2px}
${S} .ba-credit-note{font-size:12.5px;color:#cfd8b9;margin-top:2px}
${S} .regrowth-panel{position:relative;padding:20px 22px;border:1px solid rgba(224,177,91,.34);background:linear-gradient(145deg,rgba(28,74,52,.93),rgba(11,37,24,.95));border-radius:26px 5px 26px 5px;box-shadow:9px 11px 0 rgba(3,14,9,.42)}
${S} .regrowth-panel .regrowth-num{display:block;font-family:var(--display);font-size:64px;line-height:1.08;color:#dff09e;letter-spacing:-.04em;padding:0 0 12px}
${S} .regrowth-panel .regrowth-num small{font-size:22px;color:#e0b15b}
${S} .regrowth-panel h3{font-size:21px;margin-top:16px;line-height:1.35}
${S} .regrowth-panel p{font-size:15px;line-height:1.56;color:#f1f5df}
${S} .regrowth-panel::after{content:"";position:absolute;right:-20px;top:-18px;width:82px;height:82px;border:1px solid rgba(224,177,91,.26);border-radius:50%}
${S} .wild-intro{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:12px;flex-wrap:wrap}
${S} .wild-intro p{max-width:620px}
${S} .wild-note{font-size:13.5px;color:#f1e6c9;border:1px solid rgba(224,177,91,.42);padding:7px 11px;border-radius:16px 3px 16px 3px;max-width:310px;line-height:1.45}
${S} .forest-wild{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px;min-height:355px}
${S} .forest-wild .flip{border-radius:24px 5px 24px 5px;min-height:345px;box-shadow:8px 10px 0 rgba(3,14,9,.44)}
${S} .forest-wild .flip-front,${S} .forest-wild .flip-back{position:relative;display:flex;flex-direction:column;justify-content:space-between;height:100%;padding:22px;border:1px solid rgba(183,219,85,.4);border-radius:24px 5px 24px 5px;background:linear-gradient(145deg,#1d5036,#0d2d1e);overflow:hidden}
${S} .forest-wild .flip-back{background:linear-gradient(145deg,#d8b462,#a77e34);border-color:#f1e1b9;color:#10281b}
${S} .forest-wild .flip-back :is(.fact-title,.fact-copy){color:#10281b}
${S} .forest-wild .flip-front::after,${S} .forest-wild .flip-back::after{content:"";position:absolute;right:-28px;bottom:-34px;width:150px;height:150px;border:1px solid rgba(239,243,214,.2);border-radius:50%;box-shadow:0 0 0 18px rgba(239,243,214,.035)}
${S} .animal-medallion{width:116px;height:116px;border-radius:50%;display:grid;place-items:center;margin:5px auto 4px;background:#163a29;border:1px solid rgba(224,177,91,.44);box-shadow:0 0 0 12px rgba(183,219,85,.045)}
${S} .animal-medallion .ph-icon{width:64px;height:64px;color:#e3efbd}
${S} .flip-front .animal-name{text-align:center}
${S} .flip-front .animal-name b{display:block;font-family:var(--display);font-size:25px;color:#f4f5d4}
${S} .flip-front .animal-name span{font-size:13.5px;color:#e3ebca;letter-spacing:.05em}
${S} .flip-front .flip-hint,${S} .flip-back .flip-hint{display:flex;align-items:center;gap:7px;font-size:13.5px;color:#ebf1d4;border-top:1px solid rgba(183,219,85,.2);padding-top:10px}
${S} .flip-back .flip-hint{color:#07160d;border-top-color:rgba(16,40,27,.28)}
${S} .flip-back .fact-title{display:block;font-family:var(--display);font-size:21px;line-height:1.35;margin-bottom:8px;color:#10281b}
${S} .flip-back .fact-copy{display:block;font-size:14px;line-height:1.56;color:#203b2b}
${S} .impact-grid{display:grid;grid-template-columns:minmax(310px,1.03fr) repeat(2,minmax(0,.78fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:14px;min-height:375px}
${S} .impact-photo{grid-row:span 2;position:relative;border-radius:35px 5px 35px 5px;overflow:hidden;border:1px solid rgba(224,177,91,.36);box-shadow:11px 13px 0 rgba(3,14,9,.46)}
${S} .impact-photo img{width:100%;height:100%;object-fit:cover}
${S} .impact-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,20,12,.94),rgba(5,20,12,.36) 54%,rgba(5,20,12,.12))}
${S} .impact-photo .impact-cap{position:absolute;left:20px;right:20px;bottom:18px;z-index:2;color:#fffbe9}
${S} .impact-photo .credit{left:16px;top:16px;right:auto;bottom:auto;max-width:calc(100% - 32px);font-size:12.5px;line-height:1.35;padding:4px 7px;background:rgba(4,18,11,.92);color:#f6f9e8;white-space:normal;z-index:3}
${S} .impact-photo .credit a{color:inherit}
${S} .impact-cap b{display:block;font-family:var(--display);font-size:22px}
${S} .impact-cap span{font-size:13.5px;color:#fffbe9}
${S} .impact-stat{display:flex;flex-direction:column;justify-content:center;padding:19px 20px}
${S} .impact-stat .big-number{font-size:clamp(40px,4.6vw,61px);line-height:1;letter-spacing:-.04em}
${S} .impact-stat .stat-label{font-size:14px;margin-top:8px;line-height:1.48;color:#f2f4df}
${S} .impact-stat .ph-icon{color:#e0b15b;margin-bottom:8px}
${S} .impact-stat:last-child{background:linear-gradient(145deg,#d7b25f,#a77b2e);border-color:#e8d2a1}
${S} .impact-stat:last-child :is(.big-number,.stat-label){color:#06140d!important}
${S} .forest-regrowth .content{padding-top:9px}${S} .forest-regrowth h2{margin-bottom:7px}

/* rules, packages and close */
${S} .rules-layout{display:grid;grid-template-columns:minmax(280px,.62fr) minmax(0,1.38fr);gap:20px;min-height:0;align-items:stretch}
${S} .rules-hero{position:relative;overflow:hidden;border-radius:30px 5px 30px 5px;border:1px solid rgba(224,177,91,.36);box-shadow:10px 12px 0 rgba(3,14,9,.42);min-height:352px}
${S} .rules-hero img{width:100%;height:100%;object-fit:cover}
${S} .rules-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,20,12,.92),rgba(5,20,12,.12) 58%,rgba(5,20,12,.35))}
${S} .rules-hero .credit{position:absolute;left:12px;top:12px;right:auto;bottom:auto;z-index:2;max-width:calc(100% - 24px);width:fit-content;background:#0b251bea;color:#fff;font-size:12px;line-height:1.4;padding:4px 8px;white-space:normal}
${S} .rules-hero .rules-stamp{position:absolute;z-index:2;left:20px;right:20px;bottom:20px;padding:18px;background:rgba(8,29,18,.82);border:1px solid rgba(224,177,91,.44);border-radius:22px 4px 22px 4px}
${S} .rules-stamp h3{font-size:23px;margin-bottom:5px}
${S} .rules-stamp p{font-size:15px}
${S} .rules-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
${S} .rule-card{position:relative;padding:18px 18px 17px;border-radius:4px 24px 4px 24px;background:linear-gradient(145deg,rgba(29,76,53,.96),rgba(10,35,22,.98));border:1px solid rgba(183,219,85,.32);box-shadow:6px 8px 0 rgba(3,14,9,.32);overflow:hidden}
${S} .rule-card .rule-icon{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(224,177,91,.42);background:rgba(224,177,91,.1);color:#e6c984;margin-bottom:12px}
${S} .rule-card .rule-icon .ph-icon{width:25px;height:25px}
${S} .rule-card h3{font-size:17px;margin-bottom:5px}
${S} .rule-card p{font-size:15px;line-height:1.52}
${S} .rule-card::after{content:attr(data-n);position:absolute;right:9px;top:2px;font-family:var(--display);font-size:62px;color:rgba(183,219,85,.06)}
${S} .pricing-head{display:flex;justify-content:space-between;gap:20px;align-items:end;margin-bottom:12px}
${S} .pricing-head p{font-size:15px;max-width:610px}
${S} .forest-pricing{grid-template-columns:repeat(3,minmax(0,1fr));min-height:354px}
${S} .forest-pricing .tier h3{font-size:23px;margin-bottom:0}
${S} .forest-pricing .tier .price{font-size:46px;color:#e1f49c}
${S} .forest-pricing .tier .price small{font-size:14px}
${S} .forest-pricing .tier ul{padding-left:19px}
${S} .forest-pricing .tier li{margin:5px 0}
${S} .forest-pricing .tier.featured .tag{background:#d8b361;color:#10281b;border-color:#f5e5ba}
${S} .pricing-foot{display:flex;justify-content:space-between;gap:18px;align-items:center;margin-top:11px;font-size:13.5px;color:#e1e7d0}
${S} .closing .s-cover .content,${S} .closing .content{max-width:min(850px,68vw)}
${S} .closing-card{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(230px,.9fr);gap:22px;align-items:center;padding:24px 25px;background:rgba(7,26,16,.76);border:1px solid rgba(224,177,91,.46);border-radius:32px 5px 32px 5px;box-shadow:13px 15px 0 rgba(3,14,9,.48);margin-top:19px}
${S} .closing-card h3{font-size:24px;margin-bottom:6px}
${S} .closing-card p{font-size:15px}
${S} .closing-meta{display:grid;gap:8px;font-size:13.5px;color:#f2f4df}
${S} .closing-meta span{display:flex;align-items:center;gap:8px}
${S} .closing-meta .ph-icon{color:#dfc177;width:19px;height:19px}
@media(max-width:1000px){
  ${S} .trail-layout,${S} .forest-map-grid,${S} .ba-wrap,${S} .rules-layout{grid-template-columns:1fr}
  ${S} .impact-grid{grid-template-columns:1fr 1fr;grid-template-rows:auto}
  ${S} .impact-photo{grid-column:1/-1;grid-row:auto;min-height:260px}
}
@media(max-width:720px){
  ${S} .slide{padding:29px 22px 25px;min-height:100svh;height:auto;overflow:visible}
  ${S} .header{height:auto;padding-bottom:12px}
  ${S} .trail-layout,${S} .forest-map-grid,${S} .ba-wrap,${S} .rules-layout{grid-template-columns:1fr!important}
  ${S} .trail-media{height:310px}
  ${S} .forest-map{min-height:430px}
  ${S} .forest-wild,${S} .impact-grid,${S} .rules-grid,${S} .forest-pricing{grid-template-columns:1fr!important}
  ${S} .forest-wild .flip{min-height:300px}
  ${S} .impact-photo{grid-column:auto;grid-row:auto;height:290px}
  ${S} .impact-stat{min-height:150px}
  ${S} .closing-card{grid-template-columns:1fr}
  ${S} .cover-credit{position:static;max-width:none;margin-top:16px}
  ${S} .fx{display:none}
  ${S} .content{overflow:visible}
  ${S} .forest-ba{height:auto;min-height:0;aspect-ratio:16/10}
  ${S} .forest-cover .content,.closing .content{width:100%;padding:20px 18px;background:rgba(4,18,11,.86);border-left:2px solid #b7db55}
  ${S} .forest-days li{padding-left:54px}
  ${S} .forest-days li::before{left:16px}.forest-days li:not(:last-child)::after{left:25px}.forest-days .day{left:auto}
  ${S} .wild-intro{align-items:flex-start}${S} .wild-note{max-width:none}
}
@media print{
  ${S} .fx{display:block}
  ${S} .cover-credit,${S} .trail-badge{print-color-adjust:exact;-webkit-print-color-adjust:exact}
  ${S} .flip .flip-back{display:flex!important;margin-top:8px;transform:none!important;position:relative!important}
  ${S} .flip .flip-front{display:none!important}
}
`,
  slides: String.raw`
<section class="slide s-cover forest-cover active">
  <div class="cover-media"><img src="${forestPhoto}" alt="ป่าไม้เขียวชอุ่มและลำต้นสูงในป่าดงฝน" loading="eager" fetchpriority="high" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("01", "เส้นทางท่องเที่ยวเชิงนิเวศ", "เปิดฤดูเดินป่า 2570")}
  <div class="content">
    <div class="eyebrow" data-animate>ป่าดงฝน · ชุมชนบ้านเนินสาย</div>
    <h1 data-words>ตื่นขึ้นในหมอก<br>และเดินไปกับป่า</h1>
    <p class="lead" data-animate>เส้นทาง 3 วัน 2 คืน ที่พาไปรู้จักระบบนิเวศดิบดี ผ่านชุมชนที่ดูแลผืนป่ามาก่อนเรา</p>
    <div class="cover-rule" data-animate><span class="ph-icon" data-phosphor-icon="path" data-phosphor-weight="regular" aria-hidden="true"></span><span>เส้นทางศึกษาธรรมชาติ 7.8 กม. · วิทยากรท้องถิ่นทุกวัน</span></div>
    <div class="cover-facts" data-animate><span>ธ.ค.–ก.พ. หมอกและนกอพยพ</span><span>รับกลุ่ม 6–12 คน</span><span>รายได้ 12% กลับสู่กองทุนอนุรักษ์</span></div>
  </div>
  <div class="cover-credit">ภาพ: Sebastian Unrau / Unsplash (Unsplash License)</div>
  ${foot("โปรแกรมท่องเที่ยวเชิงนิเวศ · ตัวอย่างเพื่อการเรียนรู้", "01")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("02", "ลำดับการเดินทาง", "แผน 3 วัน 2 คืน")}
  <div class="content">
    <div class="trail-layout">
      <div>
        <div class="eyebrow" data-animate>ออกแบบจังหวะให้ป่าเป็นผู้นำ</div>
        <h2 data-animate>เส้นทาง 3 วัน<br>จากเนินหญ้าถึงริมธาร</h2>
        <ol class="itinerary forest-days">
          <li data-animate><span class="day">วันที่ 1</span><h3>เนินหมอก · ป่าฟื้นตัว</h3><p>เดินเบา 2.1 กม. เรียนรู้การปลูกป่าแบบมีสายพันธุ์แม่ และพักที่แคมป์ชุมชน</p></li>
          <li data-animate><span class="day">วันที่ 2</span><h3>สันเขาร่วม · ธารน้ำใส</h3><p>เดิน 3.6 กม. พบจุดชมนกก่อนพระอาทิตย์ขึ้น และกิจกรรมตรวจน้ำกับนักวิจัยชุมชน</p></li>
          <li data-animate><span class="day">วันที่ 3</span><h3>แปลงเพาะกล้า · กลับบ้าน</h3><p>ร่วมเพาะกล้าท้องถิ่น 1 ชั่วโมง ก่อนสรุปเส้นทางและเดินทางกลับช่วงบ่าย</p></li>
        </ol>
      </div>
      <figure class="media tall kb trail-media" data-animate>
        <img src="${trailPhoto}" alt="ชายป่าโปร่งและแสงเช้าที่ลอดผ่านต้นไม้" loading="lazy" decoding="async">
        <div class="trail-badge"><span class="ph-icon" data-phosphor-icon="sneaker-move" data-phosphor-weight="regular" aria-hidden="true"></span>ระดับเดินง่าย–ปานกลาง</div>
        <figcaption class="credit">ภาพ: Luca Bravo / Unsplash (Unsplash License)</figcaption>
      </figure>
    </div>
  </div>
  ${foot("ตารางเดินทาง · ระยะทางและเวลาเป็นข้อมูลตัวอย่าง", "02")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("03", "แผนที่เส้นทาง", "แตะหมุดเพื่อดูรายละเอียด")}
  <div class="content">
    <div class="forest-map-grid">
      <div class="hotspots forest-map" data-animate>
        <svg class="map-art" viewBox="0 0 720 430" role="img" aria-label="แผนที่เส้นทางศึกษาธรรมชาติ ป่าดงฝน">
          <defs><linearGradient id="forestRidge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#143d2a"/><stop offset="1" stop-color="#082117"/></linearGradient></defs>
          <path class="contour" d="M20 88C89 20 174 34 233 81s126 40 180 5 124-48 193-7 100 51 96 102"/>
          <path class="contour" d="M-20 146C47 88 117 107 171 145s91 33 142 4 106-38 169 12 120 31 216-12"/>
          <path class="contour" d="M-30 315c92-59 173-55 236-7s131 35 191-5 126-32 183 18 104 46 170 9"/>
          <path class="ridge" d="M-20 256 96 124l82 78 75-112 103 130 85-78 102 99 85-54 82 91v132H-20z"/>
          <path class="river" d="M24 383c88-16 108-65 176-70 71-6 76 41 141 18 57-20 72-90 141-84 68 7 93 59 150 39 37-13 60-38 88-48"/>
          <g class="trees" aria-hidden="true"><path d="M74 211l12-30 12 30h-7l13 27H68l13-27zM118 188l10-25 10 25h-6l11 23h-30l11-23zM183 229l14-34 14 34h-8l15 32h-42l15-32zM264 201l11-27 11 27h-6l12 25h-34l12-25zM349 223l13-32 13 32h-7l14 29h-40l14-29zM448 185l10-25 10 25h-6l11 23h-30l11-23zM527 208l12-30 12 30h-7l13 27h-37l13-27zM612 184l10-25 10 25h-6l11 23h-30l11-23z"/></g>
          <g data-draw><path class="route" pathLength="1" d="M104 341c61-32 57-68 122-74 53-5 62-50 101-51 42-1 58-40 99-53 34-11 60-31 90-40"/></g>
          <g aria-hidden="true"><circle class="camp" cx="104" cy="341" r="5"/><circle class="camp" cx="326" cy="216" r="5"/><circle class="camp" cx="516" cy="123" r="5"/></g>
          <path d="M104 341h612" stroke="#e0b15b" stroke-width="1" stroke-dasharray="4 7" opacity=".28"/>
          <text x="40" y="47" fill="#d9e8b0" font-family="Bree Serif, Mitr, serif" font-size="23">DONG FON</text>
          <text x="41" y="67" fill="#adc495" font-family="Bree Serif, Mitr, serif" font-size="11" letter-spacing="3">TRAIL MAP · 7.8 KM</text>
          <text x="584" y="397" fill="#adc495" font-family="Bree Serif, Mitr, serif" font-size="10">N ↑</text>
        </svg>
        <button class="hotspot" style="--x:18%;--y:79%" aria-controls="forest-hs1" aria-expanded="false">1</button>
        <div class="hs-pop" id="forest-hs1" style="--x:18%;--y:79%" hidden><h3>แคมป์เนินหมอก</h3><p>จุดเริ่มต้นและศูนย์เรียนรู้ชุมชน มีลานกางเต็นท์ น้ำใช้ และห้องน้ำแห้ง</p></div>
        <button class="hotspot" style="--x:45%;--y:50%" aria-controls="forest-hs2" aria-expanded="false">2</button>
        <div class="hs-pop" id="forest-hs2" style="--x:45%;--y:50%" hidden><h3>จุดชมนกสันเขา</h3><p>ควรไปถึงก่อน 06:15 น. เพื่อฟังเสียงนกและเห็นแนวหมอกเหนือหุบเขา</p></div>
        <button class="hotspot" style="--x:72%;--y:29%" aria-controls="forest-hs3" aria-expanded="false">3</button>
        <div class="hs-pop left" id="forest-hs3" style="--x:72%;--y:29%" hidden><h3>แปลงกล้าไม้พื้นถิ่น</h3><p>เพาะกล้า 5 สายพันธุ์สำหรับฟื้นฟูพื้นที่รอบแนวกันชนของอุทยาน</p></div>
      </div>
      <aside class="map-notes" data-animate>
        <div class="map-note"><b>เริ่มจากชุมชน ไม่ใช่ลานจอดรถ</b><span>ทุกกลุ่มเดินพร้อมไกด์ท้องถิ่น เพื่อให้การกระจายผู้เยี่ยมชมไม่กดทับจุดเดียวกัน</span></div>
        <div class="map-note"><b>3 จุดหลักในเส้นทางเดียว</b><span>แคมป์เนินหมอก · จุดชมนกสันเขา · แปลงกล้าไม้พื้นถิ่น</span></div>
        <div class="map-key"><i></i><span>แตะหมุดเพื่ออ่านข้อมูลแต่ละจุด</span></div>
        <p class="stat-label">ระยะทางรวม 7.8 กม. · ระดับความสูงเพิ่มขึ้น 210 ม. · ใช้เวลาเดินรวม 5 ชั่วโมง</p>
      </aside>
    </div>
  </div>
  ${foot("แผนที่เส้นทาง · ข้อมูลประกอบตัวอย่าง", "03")}
</section>

<section class="slide forest-regrowth">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("04", "การฟื้นฟูป่า", "ลากเพื่อเทียบภาพ")}
  <div class="content">
    <h2 data-animate>จากทุ่งหญ้ารกร้าง<br>สู่เรือนยอดที่กลับมา</h2>
    <div class="ba-wrap">
      <div>
        <div class="ba forest-ba" data-label="แปลงฟื้นฟูป่าก่อนและหลังการดูแล">
          <img src="${restoreBefore}" alt="พื้นที่ป่าที่ถูกเปิดโล่งก่อนเริ่มการฟื้นฟู" loading="lazy" decoding="async">
          <img src="${restoreAfter}" alt="แปลงปลูกฟื้นฟูที่ต้นไม้เริ่มปกคลุมพื้นที่" loading="lazy" decoding="async">
          <span class="ba-label l">ก่อนฟื้นฟู</span><span class="ba-label r">เป้าหมาย 5 ปี</span>
        </div>
        <div class="ba-credit">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Deforested_land_at_Woodside_of_Mulderie_-_geograph.org.uk_-_5965069.jpg" target="_blank" rel="noopener">Peter Wood / Wikimedia Commons (CC BY-SA 2.0)</a> · <a href="https://commons.wikimedia.org/wiki/File:Scioto_Grove_-_Reforestation_Area_1.jpg" target="_blank" rel="noopener">Sixflashphoto / Wikimedia Commons (CC BY-SA 4.0)</a></div>
        <div class="ba-credit ba-credit-note">ภาพจำลองแนวทาง ไม่ใช่แปลงเดียวกัน</div>
      </div>
      <aside class="regrowth-panel" data-animate>
        <div class="regrowth-num"><span data-count="72">72</span><small>%</small></div>
        <h3>เป้าความหนาแน่นเรือนยอด</h3>
        <p>วัดจากแปลงตัวอย่าง 12 แปลง ร่วมกับชุมชนและนักศึกษาภาคสนาม ทุก ๆ 6 เดือน</p>
        <div class="tagrow"><span class="tag">กล้าไม้ 18,000 ต้น</span><span class="tag">5 สายพันธุ์หลัก</span></div>
        <div class="cover-rule"><span class="ph-icon" data-phosphor-icon="plant" data-phosphor-weight="duotone" aria-hidden="true"></span><span>เริ่มปลูกปี 2563</span></div>
      </aside>
    </div>
  </div>
  ${foot("การฟื้นฟูระบบนิเวศ · เลื่อนแถบตรงกลางเพื่อเทียบภาพ", "04")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("05", "เพื่อนร่วมป่า", "เปิดการ์ดเพื่ออ่านข้อเท็จจริง")}
  <div class="content">
    <div class="wild-intro">
      <div><div class="eyebrow" data-animate>พบได้ตามช่วงเวลาและฤดูกาล</div><h2 data-animate>สัตว์ที่ทำให้ป่าทำงาน</h2></div>
      <div class="wild-note">ไม่ให้อาหาร · ไม่ใช้เสียงเลียนแบบ · เก็บระยะอย่างน้อย 10 เมตร</div>
    </div>
    <div class="forest-wild">
      <button class="flip card" data-animate aria-pressed="false" aria-label="เปิดข้อเท็จจริงเกี่ยวกับนกเงือก">
        <span class="flip-front"><span class="animal-medallion"><span class="ph-icon" data-phosphor-icon="bird" data-phosphor-weight="duotone" aria-hidden="true"></span></span><span class="animal-name"><b>นกเงือก</b><span>ผู้กระจายเมล็ดพันธุ์</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="arrows-clockwise" data-phosphor-weight="regular" aria-hidden="true"></span>แตะเพื่ออ่านข้อมูล</span></span>
        <span class="flip-back" aria-hidden="true"><span><b class="fact-title">ต้นไม้หนึ่งต้น เลี้ยงสัตว์ได้ทั้งป่า</b><span class="fact-copy">นกเงือกกินผลไม้และคายเมล็ดออกห่างจากต้นแม่ ช่วยให้พรรณไม้ใหม่เกิดขึ้นในพื้นที่ที่เหมาะสม</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="eye" data-phosphor-weight="regular" aria-hidden="true"></span>ข้อเท็จจริงภาคสนาม</span></span>
      </button>
      <button class="flip card" data-animate aria-pressed="false" aria-label="เปิดข้อเท็จจริงเกี่ยวกับเก้งหม้อ">
        <span class="flip-front"><span class="animal-medallion"><span class="ph-icon" data-phosphor-icon="paw-print" data-phosphor-weight="duotone" aria-hidden="true"></span></span><span class="animal-name"><b>เก้งหม้อ</b><span>ผู้เก็บกวาดใต้เรือนยอด</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="arrows-clockwise" data-phosphor-weight="regular" aria-hidden="true"></span>แตะเพื่ออ่านข้อมูล</span></span>
        <span class="flip-back" aria-hidden="true"><span><b class="fact-title">ผู้ย่อยสลายที่เงียบที่สุด</b><span class="fact-copy">การกินผลไม้และยอดอ่อนช่วยควบคุมการเติบโตของพืชบางชนิด ทำให้แสงลงถึงพื้นป่าและกล้าไม้เล็กอยู่รอด</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="eye" data-phosphor-weight="regular" aria-hidden="true"></span>ข้อเท็จจริงภาคสนาม</span></span>
      </button>
      <button class="flip card" data-animate aria-pressed="false" aria-label="เปิดข้อเท็จจริงเกี่ยวกับผีเสื้อกลางคืน">
        <span class="flip-front"><span class="animal-medallion"><span class="ph-icon" data-phosphor-icon="butterfly" data-phosphor-weight="duotone" aria-hidden="true"></span></span><span class="animal-name"><b>ผีเสื้อกลางคืน</b><span>ผู้ช่วยผสมเกสรยามค่ำ</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="arrows-clockwise" data-phosphor-weight="regular" aria-hidden="true"></span>แตะเพื่ออ่านข้อมูล</span></span>
        <span class="flip-back" aria-hidden="true"><span><b class="fact-title">กลางคืนคือกะทำงานอีกชุด</b><span class="fact-copy">พืชหลายชนิดอาศัยแมลงกลางคืนผสมเกสร การลดแสงจากแคมป์จึงช่วยให้วัฏจักรนี้ไม่หยุดชะงัก</span></span><span class="flip-hint"><span class="ph-icon" data-phosphor-icon="eye" data-phosphor-weight="regular" aria-hidden="true"></span>ข้อเท็จจริงภาคสนาม</span></span>
      </button>
    </div>
  </div>
  ${foot("สัตว์ป่าและระบบนิเวศ · แตะการ์ดเพื่ออ่านข้อเท็จจริง", "05")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("06", "ผลลัพธ์ที่วัดได้", "ผลลัพธ์โครงการตัวอย่าง")}
  <div class="content">
    <h2 data-animate>ดูแลป่าให้วัดผลได้<br>ไม่ใช่แค่เล่าให้ฟัง</h2>
    <div class="impact-grid">
      <figure class="impact-photo" data-animate>
        <img src="${canopyPhoto}" alt="แสงลอดผ่านเรือนยอดไม้ในป่าเขตร้อน" loading="lazy" decoding="async">
        <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Sunbeams_Filtering_Through_the_Forest_Canopy_at_National_Botanical_Garden,_Bangladesh.jpg" target="_blank" rel="noopener">ภาพ: Mahbub Hasan Mreedul / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption>
        <div class="impact-cap"><b>พื้นที่ฟื้นฟู 120 ไร่</b><span>แปลงติดตามผลร่วมกับชุมชนบ้านเนินสาย</span></div>
      </figure>
      <div class="card impact-stat" data-animate><span class="ph-icon" data-phosphor-icon="tree" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="18">18</span>K</div><div class="stat-label">กล้าไม้พื้นถิ่นที่ปลูกและรอดถึงปีแรก</div></div>
      <div class="card impact-stat" data-animate><span class="ph-icon" data-phosphor-icon="bird" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="42">42</span></div><div class="stat-label">ชนิดนกที่บันทึกในเส้นทางสำรวจ</div></div>
      <div class="card impact-stat" data-animate><span class="ph-icon" data-phosphor-icon="users-three" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="36">36</span></div><div class="stat-label">ครอบครัวในชุมชนที่ร่วมเป็นเจ้าของเส้นทาง</div></div>
      <div class="card impact-stat" data-animate><span class="ph-icon" data-phosphor-icon="hand-coins" data-phosphor-weight="duotone" aria-hidden="true"></span><div class="big-number"><span data-count="12">12</span>%</div><div class="stat-label">ของรายได้ทริปกลับเข้ากองทุนอนุรักษ์</div></div>
    </div>
  </div>
  ${foot("ผลลัพธ์โครงการ · ตัวเลขตัวอย่างสำหรับเทมเพลต", "06")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("07", "ก่อนออกเดิน", "กฎการเยี่ยมชม")}
  <div class="content">
    <h2 data-animate>ป่าที่ดี เริ่มจากผู้มาเยือนที่รู้กติกา</h2>
    <div class="rules-layout">
      <figure class="rules-hero" data-animate>
        <img src="${trailPhoto}" alt="ทางเดินธรรมชาติในป่าโปร่งยามเช้า" loading="lazy" decoding="async">
        <figcaption class="credit">ภาพ: Luca Bravo / Unsplash (Unsplash License)</figcaption>
        <div class="rules-stamp"><h3>ไม่ทิ้งร่องรอย</h3><p>เราจำกัดกลุ่มละ 12 คน เพื่อให้เสียงและรอยเท้าไม่รบกวนสัตว์ในระยะใกล้</p></div>
      </figure>
      <div class="rules-grid">
        <article class="rule-card" data-n="01" data-animate><div class="rule-icon"><span class="ph-icon" data-phosphor-icon="sneaker" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>อยู่ในเส้นทาง</h3><p>ไม่ตัดผ่านพื้นที่ฟื้นฟูหรือเนินดินอ่อน และเดินตามไกด์ทุกช่วง</p></article>
        <article class="rule-card" data-n="02" data-animate><div class="rule-icon"><span class="ph-icon" data-phosphor-icon="camera" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>ถ่ายภาพอย่างรับผิดชอบ</h3><p>ปิดแฟลชในโซนสัตว์ป่า และไม่ใช้เสียงเรียกสัตว์เพื่อให้ได้ภาพ</p></article>
        <article class="rule-card" data-n="03" data-animate><div class="rule-icon"><span class="ph-icon" data-phosphor-icon="trash" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>นำทุกอย่างกลับ</h3><p>รวมขยะและเศษอาหารกลับลงมา เพราะพื้นที่แคมป์ไม่มีบริการกำจัดขยะ</p></article>
        <article class="rule-card" data-n="04" data-animate><div class="rule-icon"><span class="ph-icon" data-phosphor-icon="house-line" data-phosphor-weight="regular" aria-hidden="true"></span></div><h3>ให้เกียรติชุมชน</h3><p>ขออนุญาตก่อนถ่ายบุคคลหรือบ้านเรือน และเลือกซื้อสินค้าจากครัวเรือนในพื้นที่</p></article>
      </div>
    </div>
  </div>
  ${foot("แนวทางผู้เยี่ยมชม · ใช้ทุกเส้นทางของโครงการ", "07")}
</section>

<section class="slide">
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("08", "แพ็กเกจ", "เลือกประสบการณ์ที่เหมาะกับคุณ")}
  <div class="content">
    <div class="pricing-head"><div><div class="eyebrow" data-animate>ราคารวมไกด์ท้องถิ่นและอาหาร</div><h2 data-animate>ไปป่าในจังหวะของคุณ</h2></div><p data-animate>ทุกแพ็กเกจมีค่ากองทุนฟื้นฟูป่า 12% และประกันกลุ่มเล็ก รวมอยู่ในราคาแล้ว</p></div>
    <div class="pricing forest-pricing">
      <article class="tier" data-animate><span class="tag">วันเดียว</span><h3>เส้นทางครึ่งวัน</h3><div class="price">฿1,850<small>/ท่าน</small></div><ul><li>เดิน 2.1 กม. กับไกด์ชุมชน</li><li>อาหารกลางวันจากวัตถุดิบท้องถิ่น</li><li>อุปกรณ์ตรวจน้ำ 1 ชุดต่อกลุ่ม</li></ul><p class="stat-label">รับกลุ่ม 6–12 คน</p></article>
      <article class="tier featured" data-animate><span class="tag">แนะนำ</span><h3>3 วัน 2 คืน</h3><div class="price">฿6,900<small>/ท่าน</small></div><ul><li>เส้นทางเต็ม 7.8 กม.</li><li>ที่พักแคมป์ชุมชน 2 คืน</li><li>กิจกรรมเพาะกล้าไม้ 1 ชั่วโมง</li><li>ภาพบันทึกเส้นทางสำหรับกลุ่ม</li></ul><p class="stat-label">รวมทุกอย่าง ไม่มีค่าใช้จ่ายแอบแฝง</p></article>
      <article class="tier" data-animate><span class="tag">องค์กร</span><h3>ค่ายอาสาภาคสนาม</h3><div class="price">฿18,000<small>/กลุ่ม</small></div><ul><li>ออกแบบกิจกรรม 1 วัน</li><li>วิทยากรระบบนิเวศ 2 คน</li><li>แปลงฟื้นฟูขนาด 2 ไร่</li><li>รายงานผลกิจกรรมให้องค์กร</li></ul><p class="stat-label">สูงสุด 12 คนต่อรอบ</p></article>
    </div>
    <div class="pricing-foot"><span>ราคาเป็นตัวอย่างสำหรับเทมเพลต · ควรยืนยันกับผู้ให้บริการจริง</span><span>เดินทางจากตัวเมือง 45 นาที</span></div>
  </div>
  ${foot("แพ็กเกจท่องเที่ยว · เลือกเส้นทางตามเวลาที่มี", "08")}
</section>

<section class="slide s-cover closing">
  <div class="cover-media"><img src="${forestPhoto}" alt="แสงเช้าผ่านเรือนยอดป่าดงฝน" loading="lazy" decoding="async"></div>
  <div class="fx" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
  ${head("09", "จองเส้นทาง", "เปิดฤดู 1 พฤศจิกายน 2570")}
  <div class="content">
    <div class="eyebrow" data-animate>กลับมาพร้อมเรื่องเล่า ไม่ใช่แค่ภาพสวย</div>
    <h1 data-words>ให้ป่าเป็นเจ้าภาพ<br>ทริปถัดไปของคุณ</h1>
    <div class="closing-card" data-animate>
      <div><h3>จองกลุ่มเล็กสำหรับฤดูหมอก</h3><p>ทีมชุมชนจะติดต่อกลับภายใน 1 วันทำการ เพื่อยืนยันวันเดินทาง สภาพเส้นทาง และข้อจำกัดด้านอาหาร</p></div>
      <div class="closing-meta"><span><span class="ph-icon" data-phosphor-icon="calendar-check" data-phosphor-weight="regular" aria-hidden="true"></span>รอบเดิน 12–14 ธ.ค. 2570</span><span><span class="ph-icon" data-phosphor-icon="phone" data-phosphor-weight="regular" aria-hidden="true"></span>โทร. 0 2000 0000</span><span><span class="ph-icon" data-phosphor-icon="envelope-simple" data-phosphor-weight="regular" aria-hidden="true"></span>trail@example.org</span></div>
    </div>
  </div>
  <div class="cover-credit">ภาพ: Sebastian Unrau / Unsplash (Unsplash License)</div>
  ${foot("ป่าดงฝน · ชุมชนบ้านเนินสาย", "09")}
</section>
`,
  script: String.raw`
deck.querySelectorAll(".flip").forEach((f)=>{const back=f.querySelector(".flip-back");if(!back)return;const sync=()=>back.setAttribute("aria-hidden",f.classList.contains("flipped")?"false":"true");f.addEventListener("click",()=>requestAnimationFrame(sync));sync()});
`,
};
