// Fantasy Codex upgrade: an original world-building pitch for a publisher. The map, sigils,
// factions and cast are all original; no game characters, logos, UI or borrowed lore.
const S = '[data-style="fantasy"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>สำนักแผนที่ลมหายใจ</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ฉบับนำเสนอสำนักพิมพ์</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;

export default {
  id: "fantasy",
  extends: true,
  category: "story",
  register: "storytelling",
  transition: "page",
  routing: {
    useWhen: "An original game, novel, or world-building pitch needs a publisher to feel the journey, factions, and commercial shape",
    fonts: "Alegreya EN · Mitr TH",
    grammar: "illuminated gilt frames, jewel-green and violet fields, engraved maps, sigil medallions, chapter ledgers, page-turn motion",
    avoid: "borrowed game UI or characters, generic purple glow, unreadable display type, fake seals or publisher marks",
  },
  credits: "ภาพ: Ssemmanda will / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{--a1:#e4c678;--a2:#58c7a1;--a3:#b68be8;--grad:linear-gradient(110deg,#f0d78f 0%,#d8b75b 38%,#8a742f 70%,#f4e3ae 100%);--bg0:#061813;--bg1:#102b23;--ink:#fff5d6;--muted:#dfd5bc;--line:rgba(228,198,120,.55);--glass:#12352b;--soft:#214b3e;--on-a1:#071b17;--slide-bg:#071b17;--media-r:3px;--person-r:48%;
  --sans:"Alegreya","Mitr","Leelawadee UI",serif;--display:"Alegreya","Mitr","Noto Serif Thai",serif;--hdr-ink:#fff5d6;--hdr-muted:#e9d7a1;--hdr-accent:#f3d77e;--th-ink:#fff5d6}
${S} .bg{background:radial-gradient(circle at 72% 16%,#245b45 0%,#0b2820 35%,#061813 74%)}
${S} .bg::before{content:"";position:absolute;inset:0;background:conic-gradient(from 210deg at 80% 12%,transparent 0 12%,rgba(228,198,120,.08) 12.4% 13%,transparent 13.4% 19%,rgba(88,199,161,.06) 19.4% 20%,transparent 20.4%);opacity:.9}
${S} .bg::after{opacity:.32;background-image:radial-gradient(circle,#e4c678 1px,transparent 1.5px),radial-gradient(circle,#58c7a1 1px,transparent 1.5px);background-position:0 0,31px 47px;background-size:83px 79px,97px 91px;mask-image:radial-gradient(circle,#000,transparent 78%)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain{display:none}
${S} .vignette{background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,.48))}
${S} .slide{padding:30px 54px 22px;background:
  radial-gradient(ellipse 58% 48% at 89% 9%,rgba(182,139,232,.18),transparent 66%),
  radial-gradient(ellipse 50% 60% at 8% 92%,rgba(88,199,161,.13),transparent 72%),
  repeating-linear-gradient(112deg,rgba(228,198,120,.035) 0 1px,transparent 1px 26px),
  linear-gradient(150deg,#0b2b21,#061813 62%,#0b241e)}
${S} .slide:nth-of-type(even){background:
  radial-gradient(ellipse 62% 42% at 12% 8%,rgba(228,198,120,.12),transparent 66%),
  radial-gradient(ellipse 56% 70% at 92% 76%,rgba(88,199,161,.15),transparent 70%),
  repeating-linear-gradient(24deg,rgba(228,198,120,.04) 0 1px,transparent 1px 22px),
  linear-gradient(140deg,#09231c,#071b17 55%,#102b24)}
${S} .slide::before{inset:11px;height:auto;border:1px solid rgba(228,198,120,.48);background:
  linear-gradient(90deg,transparent 0 18px,#e4c678 18px 46px,transparent 46px calc(100% - 46px),#e4c678 calc(100% - 46px) calc(100% - 18px),transparent calc(100% - 18px)) top left/100% 1px no-repeat,
  linear-gradient(90deg,transparent 0 18px,#e4c678 18px 46px,transparent 46px calc(100% - 46px),#e4c678 calc(100% - 46px) calc(100% - 18px),transparent calc(100% - 18px)) bottom left/100% 1px no-repeat;
  clip-path:none;pointer-events:none;z-index:4}
${S} .slide::after{content:attr(data-n);right:55px;bottom:28px;top:auto;font-size:118px;color:rgba(228,198,120,.055);-webkit-text-stroke:0;z-index:0}
${S} .header{height:54px;border-bottom:1px solid rgba(228,198,120,.35);padding-bottom:8px}
${S} .mark{width:48px;height:48px;border:1px solid #f0d78f;background:#dfbc59;color:#071b17;box-shadow:0 0 0 4px rgba(7,27,23,.9),0 0 0 5px rgba(228,198,120,.4),0 9px 24px rgba(0,0,0,.45)}
${S} .brand-text strong{font-family:var(--display);font-size:16px;letter-spacing:.01em;color:#fff5d6}
${S} .brand-text span{color:#e9d7a1;letter-spacing:.06em;text-transform:none;font-size:11px}
${S} .kicker{color:#e9d7a1;letter-spacing:.08em;text-transform:none;font-size:12px}
${S} .kicker b{background:none;color:#f3d77e;-webkit-text-fill-color:currentColor}
${S} .footer{border-top:1px solid rgba(228,198,120,.22);padding-top:8px;color:#e9d7a1;font-size:11.5px}
${S} .content{justify-content:center;padding-top:13px;padding-bottom:4px}
${S} h1,${S} h2,${S} h3{color:#fff5d6;font-family:var(--display)}
${S} h1{font-weight:800;letter-spacing:-.015em;line-height:1.24}
${S} h2{font-weight:800;line-height:1.26;margin-bottom:14px}
${S} h3{letter-spacing:.005em}
${S} p,${S} .lead,${S} .stat-label,${S} .flow-step span,${S} .era li{color:#dfd5bc}
${S} .lead{line-height:1.65}
${S} .eyebrow{color:#f3d77e;background:none;font-weight:800;letter-spacing:.1em}
${S} .eyebrow::before{background:linear-gradient(90deg,#f0d78f,#8a742f);box-shadow:0 0 10px rgba(228,198,120,.28)}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#f0d78f;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier,${S} .itinerary li{background:
  radial-gradient(circle at 89% 10%,rgba(228,198,120,.12),transparent 36%),
  linear-gradient(145deg,rgba(22,61,49,.97),rgba(9,37,29,.97));border:1px solid rgba(228,198,120,.52);border-radius:2px 22px 2px 22px;box-shadow:7px 9px 0 rgba(0,0,0,.24),inset 0 0 0 4px rgba(7,27,23,.52);backdrop-filter:none}
${S} .card:hover,${S} .tier:hover{transform:translateY(-4px);border-color:#f0d78f}
${S} .card::before{content:"";display:block;width:38px;height:2px;margin:-4px 0 12px;background:linear-gradient(90deg,#f0d78f,transparent);box-shadow:0 0 9px rgba(228,198,120,.3)}
${S} .card.a1,${S} .card.a2,${S} .card.a3{border-top:1px solid #e4c678}
${S} .tag,${S} .pill{border:1px solid rgba(228,198,120,.48);border-radius:50% 45% 52% 48%;background:#153b2f;color:#f3d77e;box-shadow:inset 0 0 0 2px rgba(7,27,23,.5);backdrop-filter:none}
${S} .ph-icon{width:27px;height:27px}
${S} .mini-table th{background:#173d31;color:#fff5d6;font-weight:800;letter-spacing:.06em}
${S} .mini-table td{color:#e8deca;border-color:rgba(228,198,120,.22)}
${S} .fill{background:linear-gradient(90deg,#58c7a1,#e4c678);box-shadow:0 0 14px rgba(228,198,120,.2)}
${S} .track{background:#203f35}
${S} .bar label{color:#e8deca}
${S} .timeline::before{background:linear-gradient(90deg,#58c7a1,#e4c678);box-shadow:0 0 12px rgba(228,198,120,.28)}
${S} .timeline li::before{background:#071b17;border-color:#f0d78f;box-shadow:0 0 0 4px rgba(7,27,23,.9)}
${S} .timeline time{color:#f0d78f}
${S} .timeline strong{color:#fff5d6}
${S} .timeline span{color:#dfd5bc}
${S} .tabs [role=tablist]{gap:10px;margin-bottom:16px}
${S} .tabs [role=tab]{border:1px solid rgba(228,198,120,.48);border-radius:2px 18px 2px 18px;background:rgba(7,27,23,.56);color:#fff5d6;font-family:var(--display);padding:9px 18px;box-shadow:inset 0 0 0 3px rgba(228,198,120,.04)}
${S} .tabs [role=tab][aria-selected=true]{background:#e7c56f;border-color:#f6e5a8;color:#071b17;box-shadow:0 4px 0 #614b16}
${S} .hotspots{border:1px solid rgba(228,198,120,.74);box-shadow:0 0 0 5px rgba(7,27,23,.65),0 0 0 6px rgba(228,198,120,.28),0 20px 44px rgba(0,0,0,.38);background:#0a211a}
${S} .hotspot{border:2px solid #fff5d6;background:#e6c878;color:#071b17;box-shadow:0 0 0 4px rgba(7,27,23,.8),0 0 18px rgba(228,198,120,.42)}
${S} .hotspot[aria-expanded=true]{background:#58c7a1;color:#071b17}
${S} .hotspot::after{border-color:#f0d78f}
${S} .hs-pop{background:linear-gradient(145deg,#f7e9bd,#e8d292);color:#071b17;border:2px solid #fff5d6;box-shadow:8px 10px 0 rgba(0,0,0,.34),inset 0 0 0 3px rgba(7,27,23,.16)}
${S} .hs-pop h3{color:#071b17}.hs-pop p{color:#243d34}
${S} .rail{gap:18px;padding:8px 2px 18px;scrollbar-color:#e4c678 #102b23}
${S} .rail .card{min-height:244px;padding:20px 20px 18px}
${S} .fx-rule{display:block;width:100%;height:2px;margin:0 0 18px;background:linear-gradient(90deg,#f6e6ad,#a98633 44%,#e4c678 54%,#5c4717);box-shadow:0 0 12px rgba(228,198,120,.20);transform-origin:left;transform:scaleX(.15);opacity:.3}
${S} .slide.active .fx-rule{animation:fxDraw .9s cubic-bezier(.2,.75,.2,1) both}
${S} .slide.active [data-animate]{animation-name:fxReveal}
${S} .slide.active [data-words] .w{animation-name:fxWord}
/* Turn the page from the binding, without a second perspective layer. */
@media screen and (prefers-reduced-motion:no-preference){
  html${S}[data-transition="page"] .deck[data-dir] .slide.active{animation-name:fxTurn;animation-duration:.54s}
  html${S}[data-transition="page"] .deck[data-dir=prev] .slide.active{transform-origin:right center}
  html${S}[data-transition="page"] .deck .slide.leaving{animation:none}
  @keyframes fxTurn{from{opacity:0;transform:scaleX(.92)}to{opacity:1;transform:none}}
}
@keyframes fxReveal{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes fxWord{from{opacity:0;transform:translateY(.4em)}to{opacity:1;transform:none}}
@keyframes fxDraw{from{transform:scaleX(.05);opacity:.15}to{transform:scaleX(1);opacity:1}}
@keyframes fxPulse{from{opacity:.35;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
/* cover */
${S} .fx-cover{--cover-ink:#fff8dc;--cover-muted:#f0e5c2;--scrim:linear-gradient(90deg,rgba(4,20,16,.94) 0%,rgba(5,24,18,.83) 42%,rgba(5,24,18,.18) 76%,rgba(5,24,18,.48) 100%);padding:30px 54px 22px}
${S} .fx-cover .cover-media img{object-position:50% 44%;filter:saturate(.72) hue-rotate(18deg) contrast(1.08)}
${S} .fx-cover .cover-media::before{content:"";position:absolute;inset:18px;z-index:2;border:1px solid rgba(240,215,143,.62);pointer-events:none}
${S} .fx-cover .cover-media .credit{top:94px;bottom:auto;right:28px;left:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#04120e!important;color:#fff!important;border:1px solid rgba(228,198,120,.58);font-weight:600;box-shadow:0 8px 22px rgba(0,0,0,.38)}
${S} .fx-cover .header{position:relative;z-index:3}
${S} .fx-cover .content{max-width:740px;position:relative;z-index:3;align-items:flex-start}
${S} .fx-cover h1{font-size:clamp(52px,6.2vw,82px);max-width:760px}
${S} .fx-cover .lead{max-width:620px;font-size:clamp(18px,1.7vw,23px);color:#fff!important;background:rgba(5,24,18,.82);border-left:3px solid #e4c678;padding:10px 12px}
${S} .fx-kicker{display:inline-flex;align-items:center;gap:12px;color:#fff5d6;font-size:13px;letter-spacing:.13em;font-weight:800;text-transform:uppercase}
${S} .fx-kicker::before{content:"";width:42px;height:1px;background:#f0d78f;box-shadow:0 0 9px rgba(240,215,143,.7)}
${S} .fx-cover-meta{display:flex;gap:14px;flex-wrap:wrap;margin-top:20px}
${S} .fx-coin{display:inline-flex;align-items:center;gap:9px;border:1px solid rgba(228,198,120,.54);border-radius:2px 16px 2px 16px;padding:8px 13px;background:rgba(5,24,18,.72);color:#f7edcf;font-size:13px;font-weight:700}
${S} .fx-seal{position:absolute;right:6.4vw;bottom:9vh;z-index:3;width:178px;aspect-ratio:1;border:1px solid #e4c678;border-radius:50%;display:grid;place-items:center;background:#12392c;box-shadow:0 0 0 10px rgba(5,24,18,.34),0 0 0 11px rgba(228,198,120,.45),0 24px 54px rgba(0,0,0,.4)}
${S} .fx-seal::before,.fx-seal::after{content:"";position:absolute;inset:14px;border:1px dashed rgba(228,198,120,.64);border-radius:50%}
${S} .fx-seal::after{inset:27px;border-style:solid;opacity:.36}
${S} .fx-seal svg{width:88px;height:88px;color:#f0d78f;filter:drop-shadow(0 0 8px rgba(240,215,143,.34))}
/* chapter */
${S} .fx-chapter{grid-template-columns:minmax(0,.76fr) minmax(0,1.24fr);gap:48px}
${S} .fx-chapter .chapter-no{font-family:var(--display);font-size:clamp(112px,12vw,164px);line-height:1.05;color:#e4c678;margin-bottom:34px;position:relative}
${S} .fx-chapter-copy{padding:12px 0 12px 40px;border-left:1px solid rgba(228,198,120,.48);position:relative}
${S} .fx-chapter-copy::before{content:"";position:absolute;left:-4px;top:0;width:7px;height:96px;background:linear-gradient(#f0d78f,transparent);box-shadow:0 0 14px rgba(240,215,143,.24)}
${S} .fx-chapter-copy h2{font-size:clamp(36px,4.1vw,58px)}
${S} .fx-orbit{position:relative;width:min(230px,100%);aspect-ratio:1;margin:auto;border:1px solid rgba(228,198,120,.28);border-radius:50%}
${S} .fx-orbit::before,.fx-orbit::after{content:"";position:absolute;border:1px solid rgba(228,198,120,.2);border-radius:50%}
${S} .fx-orbit::before{inset:12%}.fx-orbit::after{inset:28%}
${S} .fx-orbit .ph-icon{position:absolute;inset:0;margin:auto;width:82px;height:82px;color:#f0d78f}
${S} .fx-orbit .o1,.fx-orbit .o2,.fx-orbit .o3{position:absolute;border-radius:50%;background:#58c7a1;box-shadow:0 0 18px rgba(88,199,161,.5)}
${S} .fx-orbit .o1{width:10px;height:10px;left:14%;top:30%}.fx-orbit .o2{width:8px;height:8px;right:13%;top:52%;background:#e4c678}.fx-orbit .o3{width:7px;height:7px;left:48%;bottom:10%;background:#b68be8}
/* map */
${S} .fx-map-wrap{display:grid;grid-template-columns:minmax(0,1.33fr) minmax(270px,.67fr);gap:28px;align-items:center}
${S} .fx-map{height:min(52vh,390px);aspect-ratio:16/10;background:linear-gradient(145deg,#0d3428,#061813)}
${S} .fx-map svg{width:100%;height:100%}
${S} .fx-map .hotspot::before{content:attr(data-n);position:relative;z-index:2;font-size:14px;font-weight:800;color:#071b17;-webkit-text-fill-color:#071b17}
${S} .fx-map-legend{display:grid;gap:12px}
${S} .fx-map-legend .card{padding:14px 16px;box-shadow:4px 5px 0 rgba(0,0,0,.24)}
${S} .fx-map-legend .card::before{display:none}
${S} .fx-map-legend strong{display:block;color:#fff5d6;font-family:var(--display);font-size:18px}
${S} .fx-map-legend span{display:block;color:#dfd5bc;font-size:14px;line-height:1.5;margin-top:3px}
${S} .fx-map-key{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
/* faction panels / roster / rail */
${S} .fx-faction{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:26px;align-items:center}
${S} .fx-faction-medal{display:grid;place-items:center;min-height:285px;border:1px solid rgba(228,198,120,.45);border-radius:50% 50% 4px 4px;background:#173d31;box-shadow:inset 0 0 0 10px rgba(7,27,23,.45),inset 0 0 0 11px rgba(228,198,120,.28),0 20px 36px rgba(0,0,0,.3);position:relative}
${S} .fx-faction-medal::after{content:"";position:absolute;inset:22% 14%;border:1px dashed rgba(228,198,120,.38);border-radius:50%}
${S} .fx-faction-medal .ph-icon{width:94px;height:94px;color:#f0d78f}
${S} .fx-faction-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}
${S} .fx-faction-stats .card{padding:13px 15px;box-shadow:none;background:rgba(7,27,23,.66)}
${S} .fx-faction-stats .card::before{display:none}
${S} .fx-faction-stats b{display:block;color:#f0d78f;font-size:25px;line-height:1.15}
${S} .fx-faction-stats span{color:#dfd5bc;font-size:12px}
${S} .fx-roster{gap:16px;grid-template-columns:repeat(4,minmax(0,1fr))}
${S} .fx-roster .person{background:linear-gradient(155deg,rgba(23,61,49,.7),rgba(7,27,23,.54));border:1px solid rgba(228,198,120,.35);border-radius:3px 22px 3px 22px;padding:13px 12px 15px;box-shadow:5px 7px 0 rgba(0,0,0,.2)}
${S} .fx-roster .avatar{position:relative;overflow:hidden;background:#275847;color:#fff5d6;border:1px solid rgba(228,198,120,.5);font-size:36px;box-shadow:inset 0 0 0 5px rgba(7,27,23,.5),inset 0 0 0 6px rgba(228,198,120,.2)}
${S} .fx-roster .person:nth-child(2) .avatar{background:#51345e}
${S} .fx-roster .person:nth-child(3) .avatar{background:#185442}
${S} .fx-roster .person:nth-child(4) .avatar{background:#493f24}
${S} .fx-roster .avatar span{position:relative;z-index:2}
${S} .fx-roster .person strong{color:#fff5d6;font-family:var(--display);font-size:15px}
${S} .fx-roster .person span{color:#dfd5bc;font-size:12px;line-height:1.45}
${S} .fx-quest-icon{height:76px;display:flex;align-items:center;justify-content:space-between;margin-bottom:11px;border-bottom:1px solid rgba(228,198,120,.32)}
${S} .fx-quest-icon .ph-icon{width:32px;height:32px;color:#f0d78f}
${S} .fx-quest-icon small{font-size:11px;letter-spacing:.11em;color:#e9d7a1;text-transform:uppercase}
${S} .fx-quests .card h3{font-size:17px;line-height:1.35;min-height:46px}
${S} .fx-quests .card p{font-size:15px;line-height:1.55;margin-bottom:12px}
${S} .fx-progress{height:6px;border:1px solid rgba(228,198,120,.35);background:#071b17;margin-top:auto}
${S} .fx-progress i{display:block;height:100%;width:var(--q);background:linear-gradient(90deg,#58c7a1,#e4c678)}
/* flow, spotlight, timeline, closing */
${S} .fx-flow .flow-step{min-height:178px;padding:19px 14px 16px;border-radius:2px 24px 2px 24px}
${S} .fx-flow .flow-step::before{content:"";position:absolute;inset:8px;border:1px solid rgba(228,198,120,.18);border-radius:2px 19px 2px 19px;pointer-events:none}
${S} .fx-flow .ph-icon{width:36px;height:36px;color:#f0d78f;margin:0 auto 10px}
${S} .fx-flow .pill{font-family:var(--display);font-size:12px}
${S} .fx-flow .flow-step strong{font-family:var(--display);font-size:16px;color:#fff5d6}
${S} .fx-flow .flow-step span{font-size:13px;line-height:1.55}
${S} .fx-spot .eyebrow{display:inline-block;margin-bottom:18px}
${S} .fx-spot .spot-num{font-size:clamp(110px,15.5vw,210px);color:#f0d78f;text-shadow:0 0 30px rgba(228,198,120,.2)}
${S} .fx-spot .spot-num small{color:#e4c678;font-size:.28em;letter-spacing:.04em}
${S} .fx-spot-bars{padding:22px 24px}
${S} .fx-spot-bars .bars{margin-top:12px}
${S} .fx-spot-bars .bar{grid-template-columns:132px 1fr 56px}
${S} .fx-note{color:#b9af98;font-size:11.5px;line-height:1.45;margin-top:10px}
${S} .fx-roadmap .timeline{padding-top:38px}
${S} .fx-roadmap .timeline strong{font-family:var(--display);font-size:16px;line-height:1.35}
${S} .fx-roadmap .timeline span{font-size:12.8px;line-height:1.55}
${S} .fx-end{grid-template-columns:minmax(0,1.1fr) minmax(260px,.9fr);gap:46px}
${S} .fx-end-copy{padding:22px 0}
${S} .fx-end-copy h2{font-size:clamp(36px,4.2vw,60px)}
${S} .fx-contact{display:inline-flex;align-items:center;gap:12px;margin-top:22px;padding:11px 16px;border:1px solid #e4c678;border-radius:2px 18px 2px 18px;background:#f5da93;color:#061610;font-weight:800;font-size:14px;box-shadow:5px 6px 0 rgba(0,0,0,.26)}
${S} .fx-end-seal{display:grid;place-items:center;aspect-ratio:1;max-width:360px;margin:auto;border-radius:50%;border:1px solid rgba(228,198,120,.52);background:#183e35;box-shadow:inset 0 0 0 14px rgba(7,27,23,.54),inset 0 0 0 15px rgba(228,198,120,.28),0 28px 54px rgba(0,0,0,.32)}
${S} .fx-end-seal .ph-icon{width:112px;height:112px;color:#f0d78f}
${S} .fx-mini-map{width:100%;height:100%;border:1px solid rgba(228,198,120,.25);border-radius:50%}
${S} :is(.fx-kicker,.fx-coin,.fx-note,.fx-faction-stats span,.fx-roster .person span,.fx-quest-icon small,.fx-quests .card p,.fx-flow .flow-step span,.fx-roadmap .timeline span){font-size:15px}
@media(max-width:1000px){
  ${S} .fx-chapter,.fx-faction,.fx-map-wrap,.fx-end{grid-template-columns:1fr}
  ${S} .fx-seal{display:none}
  ${S} .fx-cover .content{max-width:760px}
  ${S} .fx-faction-medal{min-height:220px}
}
@media(max-width:720px){
  ${S} .slide{padding:24px 20px 22px;background:radial-gradient(ellipse at 90% 0%,rgba(228,198,120,.12),transparent 38%),linear-gradient(150deg,#0b2b21,#071b17)}
  ${S} .slide::before{inset:7px;border-color:rgba(228,198,120,.3)}
  ${S} .content{padding-top:18px}
  ${S} .fx-cover{padding:24px 20px 22px}
  ${S} .fx-cover .cover-media::after{background:linear-gradient(180deg,rgba(3,18,14,.97),rgba(3,18,14,.88))!important}
  ${S} .fx-kicker{color:#fff!important;background:rgba(5,24,18,.92);border:1px solid #e4c678;padding:6px 9px}
  ${S} .fx-cover .lead{color:#fff5d6!important}
  ${S} .fx-map .hotspot{background:#071b17!important;color:#f0d78f!important;border-color:#f0d78f!important;box-shadow:0 0 0 3px #071b17,0 0 0 5px #f0d78f}
  ${S} .fx-map .hotspot::before{color:#f0d78f!important;-webkit-text-fill-color:#f0d78f!important}
  ${S} .fx-cover .cover-media::before{inset:8px}
  ${S} .fx-cover-meta{display:grid;gap:8px}
  ${S} .fx-chapter .chapter-no{font-size:clamp(110px,40vw,170px)}
  ${S} .fx-chapter-copy{padding-left:22px}
  ${S} .fx-map{height:auto;aspect-ratio:1/1}
  ${S} .fx-roster{grid-template-columns:1fr 1fr!important}
  ${S} .fx-faction-stats{grid-template-columns:1fr}
  ${S} .fx-spot-bars .bar{grid-template-columns:1fr auto}
  ${S} .fx-end-seal{max-width:280px}
}
@media print{${S} .slide::before{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
/* Fix round 1: brighter jewel fields, illuminated frames, parchment reading panels and a full finale spread. */
html${S}{--a1:#f2d17c;--a2:#69d6ae;--a3:#c59cf4;--bg0:#13252b;--bg1:#1b4147;--ink:#fff9e8;--muted:#eee4cf;--line:rgba(242,209,124,.66);--glass:#1b4a3e;--soft:#2b6254;--slide-bg:#17353b;--hdr-ink:#fff9e8;--hdr-muted:#f0ddb0;--hdr-accent:#ffe49b}
${S} .bg{background:
  radial-gradient(circle at 86% 8%,rgba(183,133,255,.34),transparent 34%),
  radial-gradient(circle at 7% 83%,rgba(70,202,160,.24),transparent 38%),
  linear-gradient(135deg,#173e3a,#172e3a 55%,#30213a)}
${S} .slide{padding:31px 56px 23px;background:
  radial-gradient(circle at 94% 3%,rgba(197,156,244,.34) 0 13%,transparent 40%),
  radial-gradient(circle at 3% 50%,rgba(69,201,158,.26),transparent 42%),
  radial-gradient(ellipse 62% 80% at 54% 112%,rgba(244,208,118,.16),transparent 66%),
  repeating-linear-gradient(113deg,rgba(247,215,139,.045) 0 1px,transparent 1px 28px),
  linear-gradient(132deg,#1b5048 0%,#18343f 48%,#392544 100%)!important;color:#fff9e8}
${S} .slide:nth-of-type(even){background:
  radial-gradient(circle at 7% 0%,rgba(244,208,118,.24) 0 12%,transparent 38%),
  radial-gradient(circle at 95% 72%,rgba(70,202,160,.30),transparent 42%),
  radial-gradient(circle at 45% 108%,rgba(174,117,235,.18),transparent 54%),
  repeating-linear-gradient(24deg,rgba(244,208,118,.045) 0 1px,transparent 1px 24px),
  linear-gradient(142deg,#203c47 0%,#2c2840 62%,#173f38 100%)!important}
${S} .slide::before{inset:12px;height:auto;border:2px solid rgba(244,208,118,.66);box-shadow:inset 0 0 0 3px rgba(10,29,29,.72),inset 0 0 0 4px rgba(242,209,124,.28),inset 0 0 34px rgba(242,209,124,.05),0 0 0 1px rgba(242,209,124,.14)}
${S} .slide::after{right:58px;bottom:24px;font-size:132px;color:rgba(255,228,155,.11);-webkit-text-stroke:1px rgba(242,209,124,.08)}
${S} .header{border-bottom-color:rgba(242,209,124,.52)}
${S} .brand-text strong{font-size:17px;color:#fff9e8}
${S} .brand-text span,${S} .kicker{font-size:12.5px;color:#f0ddb0}
${S} .footer{font-size:12.5px;color:#f0ddb0;border-top-color:rgba(242,209,124,.32)}
${S} h2{font-size:clamp(35px,3.7vw,54px);line-height:1.25;margin-bottom:16px;text-shadow:0 3px 24px rgba(0,0,0,.2)}
${S} h3{font-size:20px;line-height:1.36}
${S} p,${S} .lead{font-size:16.5px;line-height:1.62;color:#f2e8d8}
${S} .lead{font-size:clamp(18.5px,1.65vw,22px);line-height:1.62}
${S} .eyebrow{color:#ffe49b;font-size:13px}
${S} .fx-kicker{font-size:13.5px;color:#fff9e8}
/* parchment cards and folios */
${S} .card,${S} .fx-roster .person,${S} .fx-spot-bars{position:relative;background:
  radial-gradient(circle at 91% 8%,rgba(182,122,45,.18),transparent 28%),
  repeating-linear-gradient(0deg,rgba(87,65,31,.035) 0 1px,transparent 1px 7px),
  linear-gradient(145deg,#fff4d7 0%,#efdcb4 56%,#e0c489 100%)!important;border:1px solid #f4d88f!important;border-radius:3px 22px 3px 22px;box-shadow:0 0 0 3px rgba(11,35,31,.82),0 0 0 4px rgba(201,157,69,.7),10px 12px 0 rgba(0,0,0,.28),inset 0 0 0 1px rgba(255,255,255,.5)!important;color:#263128!important}
${S} .card::before{width:44px;height:3px;margin:-2px 0 12px;background:linear-gradient(90deg,#8d5f22,#edd080 55%,transparent);box-shadow:0 0 8px rgba(111,75,27,.25)}
${S} .card :is(h3,strong,b,label,.big-number,.stat-label,.price,.tier-en){color:#213126!important}
${S} .card :is(p,span,li,small){color:#4f4835!important}
${S} .card :is(.ph-icon){color:#7d4d25!important}
${S} .card .tag,${S} .card .pill{background:#4b3722;color:#fff1c9!important;border-color:#8b642d;box-shadow:none}
${S} .card .track{background:#bca779}
${S} .card .fill{background:linear-gradient(90deg,#1f856a,#c08b2c)}
${S} .fx-faction-stats .card{padding:14px 15px;box-shadow:inset 0 0 0 1px rgba(89,65,31,.18)!important;background:linear-gradient(145deg,#f9edcf,#e9d2a0)!important}
${S} .fx-faction-stats b{color:#1e3f35!important;font-size:28px}
${S} .fx-faction-stats span{color:#4f4835!important;font-size:14px}
${S} .fx-map-legend .card strong{color:#213126!important;font-size:19px}
${S} .fx-map-legend .card span{color:#342f21!important;font-size:15px;font-weight:500}
${S} .fx-map-key .tag{background:rgba(255,244,215,.92);color:#3e3323;border-color:#c59b50}
${S} .fx-roster .person{padding:12px 12px 16px}
${S} .fx-roster .person strong{color:#1d2a22!important;font-size:17px}
${S} .fx-roster .person figcaption span{color:#17170f!important;font-size:14.5px;line-height:1.5;font-weight:500}
${S} .fx-roster .avatar span{color:#fff6dc!important;font-size:36px;text-shadow:0 2px 10px rgba(0,0,0,.72)}
${S} .fx-roster .avatar{border-color:#b88432;box-shadow:inset 0 0 0 4px rgba(255,247,218,.36),0 6px 20px rgba(31,28,16,.22)}
/* jewel chapter, faction and quest panels */
${S} .fx-chapter-copy{padding:30px 36px;border:1px solid rgba(242,209,124,.7);border-left:4px solid #f0ce75;border-radius:3px 26px 3px 26px;background:
  radial-gradient(circle at 100% 0%,rgba(177,122,240,.2),transparent 40%),
  linear-gradient(145deg,rgba(25,74,62,.97),rgba(24,39,53,.98));box-shadow:0 0 0 4px rgba(10,30,28,.52),0 24px 54px rgba(0,0,0,.26),inset 0 0 0 1px rgba(255,239,186,.15)}
${S} .fx-chapter-copy h2{color:#fff9e8}
${S} .fx-chapter-copy p{color:#efe3c9}
${S} .fx-chapter-copy .fx-orbit{margin-top:20px;max-width:190px;background:#10342f;box-shadow:0 0 0 9px rgba(10,30,28,.4)}
${S} .fx-faction{position:relative;padding:22px 24px;border:1px solid rgba(242,209,124,.64);border-radius:3px 26px 3px 26px;background:radial-gradient(circle at 8% 10%,rgba(197,156,244,.22),transparent 33%),linear-gradient(140deg,rgba(23,74,61,.98),rgba(35,31,58,.98));box-shadow:0 0 0 4px rgba(11,30,29,.42),0 22px 44px rgba(0,0,0,.24)}
${S} .fx-faction h3{font-size:31px;color:#fff9e8}
${S} .fx-faction .lead{color:#f0e4cb}
${S} .fx-faction-medal{border-color:#f0ce75;background:#164436;box-shadow:inset 0 0 0 10px rgba(12,38,33,.54),inset 0 0 0 11px rgba(242,209,124,.40),0 22px 36px rgba(0,0,0,.3)}
${S} .tabs [role=tab]{font-size:14px;border-color:rgba(242,209,124,.64);background:rgba(14,38,35,.76);color:#fff9e8}
${S} .tabs [role=tab][aria-selected=true]{background:#f1d17d;color:#1d2c24;box-shadow:0 5px 0 #6b4c17}
${S} .fx-flow .flow-step{min-height:190px;padding:20px 16px 18px;background:radial-gradient(circle at 88% 8%,rgba(197,156,244,.22),transparent 34%),linear-gradient(145deg,rgba(24,75,62,.98),rgba(36,33,59,.98));border:1px solid rgba(242,209,124,.64);box-shadow:0 0 0 3px rgba(11,30,29,.38),0 18px 32px rgba(0,0,0,.2)}
${S} .fx-flow .flow-step strong{color:#fff9e8;font-size:17px}
${S} .fx-flow .flow-step span{color:#efe3cb;font-size:15px;line-height:1.56}
${S} .fx-flow .flow-step .pill{background:#e7c56f;color:#213126;border-color:#fff0c1}
${S} .fx-quest-icon small{color:#5c5037;font-size:12px}
${S} .fx-quests .card h3{font-size:18px;line-height:1.38;min-height:52px;color:#1f2d23!important}
${S} .fx-quests .card p{font-size:15px;line-height:1.56;color:#343123!important}
${S} .fx-quests .card small{color:#2b210e!important;font-weight:600}
${S} .fx-note{font-size:12.5px;color:#d8ccb4}
/* richer map, spotlight and roadmap */
${S} .fx-map{box-shadow:0 0 0 5px rgba(10,31,27,.62),0 0 0 6px rgba(242,209,124,.4),0 24px 48px rgba(0,0,0,.3)}
${S} .fx-spot .spot-num{display:block;font-size:clamp(102px,13.4vw,182px);line-height:1.08;margin:10px 0 3px;color:#ffe08c;text-shadow:0 0 34px rgba(255,211,107,.26)}
${S} .fx-spot-bars{padding:24px 26px}
${S} .fx-spot-bars .bar{grid-template-columns:135px 1fr 64px;font-size:15px}
${S} .fx-spot-bars .bar label{font-size:15px}
${S} .fx-roadmap .timeline{padding:30px 20px 18px;border:1px solid rgba(244,216,143,.7);border-radius:3px 28px 3px 28px;background:
  radial-gradient(circle at 92% 6%,rgba(182,122,45,.18),transparent 27%),
  repeating-linear-gradient(0deg,rgba(87,65,31,.035) 0 1px,transparent 1px 7px),
  linear-gradient(145deg,#fff4d7,#e7cf9e);box-shadow:0 0 0 4px rgba(10,31,27,.55),0 0 0 5px rgba(201,157,69,.55),0 24px 46px rgba(0,0,0,.24)}
${S} .fx-roadmap .timeline::before{background:linear-gradient(90deg,#8e5d24,#c79737);box-shadow:none}
${S} .fx-roadmap .timeline li{border-bottom-color:rgba(74,60,34,.2);background:transparent}
${S} .fx-roadmap .timeline li::before{background:#fff3d2;border-color:#8d5b24;box-shadow:0 0 0 4px rgba(125,90,34,.12)}
${S} .fx-roadmap .timeline time{color:#55301b;font-size:15px;font-weight:700}
${S} .fx-roadmap .timeline strong{color:#233127;font-size:17px}
${S} .fx-roadmap .timeline span{color:#302d22;font-size:15px;line-height:1.52;font-weight:500}
/* finale spread */
${S} .fx-end{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(380px,.96fr);gap:48px;align-items:stretch}
${S} .fx-end-copy{position:relative;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;padding:12px 0}
${S} .fx-end-copy::after{content:"";position:absolute;left:-36px;bottom:0;width:250px;height:250px;z-index:-1;border-radius:50%;border:1px solid rgba(242,209,124,.22);background:conic-gradient(from 20deg,transparent 0 8%,rgba(242,209,124,.13) 8.4% 9%,transparent 9.4% 18%,rgba(197,156,244,.12) 18.4% 19%,transparent 19.4% 32%,rgba(105,214,174,.1) 32.4% 33%,transparent 33.4%);box-shadow:0 0 0 18px rgba(242,209,124,.025),0 0 0 19px rgba(242,209,124,.12)}
${S} .fx-end-copy h2{font-size:clamp(44px,4.8vw,68px);line-height:1.24}
${S} .fx-end-copy .lead{max-width:630px}
${S} .fx-finale-ledger{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:24px;max-width:650px}
${S} .fx-finale-stat{padding:12px 13px;border:1px solid rgba(242,209,124,.5);background:linear-gradient(145deg,rgba(18,58,49,.88),rgba(38,32,58,.82));box-shadow:inset 0 0 0 1px rgba(255,240,195,.08)}
${S} .fx-finale-stat b{display:block;font-family:var(--display);font-size:26px;line-height:1.15;color:#ffe08c}
${S} .fx-finale-stat span{display:block;margin-top:3px;font-size:13.5px;line-height:1.4;color:#f0e5cf}
${S} .fx-finale-folio{position:relative;min-height:420px;display:grid;place-items:center;isolation:isolate}
${S} .fx-finale-folio::before{content:"";position:absolute;inset:4% 2% 2% 7%;border:1px solid rgba(242,209,124,.34);border-radius:50% 50% 6px 6px;background:radial-gradient(circle at 46% 24%,rgba(195,143,255,.2),transparent 40%),linear-gradient(150deg,rgba(18,62,51,.58),rgba(38,29,57,.48));transform:rotate(4deg)}
${S} .fx-finale-paper{position:relative;z-index:2;width:min(350px,92%);padding:30px 30px 25px;transform:rotate(-2deg);border:1px solid #f0d181;border-radius:2px 18px 2px 18px;background:
  radial-gradient(circle at 88% 8%,rgba(173,102,39,.18),transparent 27%),
  repeating-linear-gradient(0deg,rgba(87,65,31,.045) 0 1px,transparent 1px 8px),
  linear-gradient(145deg,#fff4d8,#e9d09a);box-shadow:0 0 0 5px rgba(11,32,29,.72),0 0 0 6px rgba(242,209,124,.58),18px 22px 0 rgba(0,0,0,.22),0 30px 58px rgba(0,0,0,.32)}
${S} .fx-finale-paper::before{content:"";position:absolute;inset:9px;border:1px solid rgba(121,81,29,.45);pointer-events:none}
${S} .fx-finale-paper small{display:block;font-size:16.2px;letter-spacing:.12em;text-transform:uppercase;color:#43280d;font-weight:700}
${S} .fx-finale-paper b{display:block;margin-top:8px;font-family:var(--display);font-size:31px;line-height:1.26;color:#203127}
${S} .fx-finale-paper p{margin:11px 0 0;font-size:15px;line-height:1.6;color:#504735}
${S} .fx-finale-list{list-style:none;display:grid;gap:7px;margin:17px 0 0;padding:0}
${S} .fx-finale-list li{display:flex;gap:8px;align-items:center;font-size:15px;color:#384334;border-top:1px solid rgba(91,71,39,.2);padding-top:7px}
${S} .fx-finale-list li::before{content:"";width:6px;height:6px;border-radius:50%;background:#9a6928;box-shadow:0 0 0 3px rgba(154,105,40,.14)}
${S} .fx-end-seal{position:absolute;z-index:3;right:-3px;bottom:-5px;max-width:150px;border-color:#f1d17d;background:#1c3441;box-shadow:0 0 0 8px rgba(11,32,29,.54),0 0 0 9px rgba(242,209,124,.56),0 24px 46px rgba(0,0,0,.35)}
${S} .fx-end-seal .ph-icon{width:76px;height:76px}
${S} .fx-contact{margin-top:auto;align-self:flex-start;font-size:14.5px}
${S} .fx-map{height:min(44vh,336px)!important}
${S} .fx-map-legend{gap:9px}
@media(max-width:1000px){
  ${S} .fx-end{grid-template-columns:1fr!important}
  ${S} .fx-end-copy{height:auto;min-height:0}
  ${S} .fx-contact{margin-top:20px}
  ${S} .fx-finale-folio{min-height:360px}
  ${S} .fx-end-seal{bottom:8px}
  ${S} .fx-end-seal{display:none}
  ${S} .fx-finale-folio{min-height:318px}
  ${S} .fx-end{min-height:0!important;max-height:calc(100% - 14px)!important;overflow:hidden!important}
  ${S} .fx-finale-folio{display:grid;min-height:100px!important;margin-top:0}
  ${S} .fx-finale-paper{width:250px;padding:10px 12px;transform:scale(.72);transform-origin:center}
  html${S} .fx-end-copy .eyebrow{color:#fff!important;-webkit-text-fill-color:#fff!important}
}
@media(max-width:720px){
  ${S} .slide{padding:25px 21px 23px!important;background:radial-gradient(circle at 90% 0%,rgba(197,156,244,.24),transparent 38%),linear-gradient(150deg,#1b4c44,#263244 58%,#382541)!important}
  ${S} .slide::before{inset:7px;border-width:1px}
  ${S} .slide::after{display:none}
  ${S} .content{padding-top:18px}
  ${S} .fx-chapter-copy{padding:22px 20px}
  ${S} .fx-faction{padding:18px 17px}
  ${S} .fx-faction h3{font-size:26px}
  ${S} .fx-map{height:auto!important;aspect-ratio:1/1}
  ${S} .fx-finale-ledger{grid-template-columns:1fr}
  ${S} .fx-finale-folio{min-height:260px;margin-top:4px}
  ${S} .fx-finale-paper{width:100%;padding:24px 22px}
  ${S} .fx-end-seal{right:0;bottom:-8px;max-width:112px}
  ${S} .fx-roadmap .timeline{padding:22px 14px 12px}
}
`,
  slides: String.raw`
<section class="slide active s-cover fx-cover" data-n="01">
  <div class="cover-media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Mighty_Cascade_Through_the_Forest_09.jpg/1920px-Mighty_Cascade_Through_the_Forest_09.jpg" alt="น้ำตกไหลผ่านป่าเขียวชอุ่มในบรรยากาศหมอก" loading="eager" decoding="async"><span class="credit"><a href="https://commons.wikimedia.org/wiki/File:Mighty_Cascade_Through_the_Forest_09.jpg" target="_blank" rel="noopener">ภาพ: Ssemmanda will / Wikimedia Commons (CC BY-SA 4.0)</a></span></div>
  ${head("1", "ต้นฉบับเกมและนิยาย", "โลกใหม่ · เล่มนำเสนอ")}
  <div class="content">
    <div class="fx-kicker" data-animate>ผลงานโลกแฟนตาซีต้นฉบับ</div>
    <h1 data-words>แผนที่<br>ลมหายใจสุดท้าย</h1>
    <p class="lead" data-animate>แผนที่ทุกใบจำชื่อผู้ถือได้ แต่สี่ดินแดนกลับลืมชื่อตัวเอง เด็กหญิงคนหนึ่งต้องคืนชื่อให้โลกก่อนรุ่งอรุณสุดท้าย</p>
    <div class="fx-cover-meta" data-animate>
      <span class="fx-coin"><span class="ph-icon" data-phosphor-icon="map-trifold" data-phosphor-weight="duotone" aria-hidden="true"></span>เกมผจญภัยเชิงเรื่องเล่าและนิยายภาพ</span>
      <span class="fx-coin">สำหรับอ่าน 3–5 ชั่วโมง</span>
      <span class="fx-coin">กลุ่มผู้อ่านอายุ 13+</span>
    </div>
    <span class="fx-rule" data-animate></span>
  </div>
  <div class="fx-seal" data-animate aria-hidden="true"><svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="37" stroke="currentColor" stroke-width="1"/><path d="M31 66l12-34 20 25-19-8-13 17z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M50 12v8M50 80v8M12 50h8M80 50h8" stroke="currentColor" stroke-width="1.4"/><circle cx="50" cy="50" r="4" fill="currentColor"/></svg></div>
  ${foot("ฉบับตัวอย่างสำหรับการนำเสนอ · ข้อมูลโลกและตัวเลขทั้งหมดเป็นข้อมูลสมมติ", "01")}
</section>

<section class="slide" data-n="02">
  ${head("2", "บทที่หนึ่ง", "ปฐมบท")}
  <div class="content l-chapter fx-chapter">
    <div data-animate>
      <div class="chapter-no">01</div>
      <div class="fx-kicker">บทที่หนึ่ง · เส้นทางที่ยังไม่มีชื่อ</div>
    </div>
    <div class="fx-chapter-copy">
      <h2 data-words>เมื่อแผนที่<br>เริ่มจำชื่อเราได้</h2>
      <p class="lead" data-animate>ความทรงจำของผู้เดินทางสร้างเส้นทางบนแผนที่ วันหนึ่งชื่อเมืองเริ่มเลือนหายทีละแห่ง เหลือรอยหมึกเต้นเหมือนหัวใจ</p>
      <div class="fx-orbit" data-animate aria-hidden="true">
        <span class="ph-icon" data-phosphor-icon="compass-rose" data-phosphor-weight="duotone"></span>
        <i class="o1"></i><i class="o2"></i><i class="o3"></i>
      </div>
    </div>
  </div>
  ${foot("ปฐมบท · หนึ่งการเดินทาง หนึ่งความจำที่ถูกขโมย", "02")}
</section>

<section class="slide" data-n="03">
  ${head("3", "แผนที่โลก", "สี่ดินแดน")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;gap:20px;align-items:end;margin-bottom:10px">
      <h2 data-animate style="margin-bottom:0">สี่ดินแดนที่กำลังลืมตัวเอง</h2>
      <span class="tag" data-animate>แตะหมุดเพื่อสำรวจ</span>
    </div>
    <div class="fx-map-wrap">
      <div class="fx-map hotspots" data-animate>
        <svg viewBox="0 0 900 560" role="img" aria-label="แผนที่ดินแดนสมมติสี่ภูมิภาค พร้อมเส้นทางหลัก">
          <defs>
            <linearGradient id="fxSea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3428"/><stop offset="1" stop-color="#061813"/></linearGradient>
            <linearGradient id="fxLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a45"/><stop offset="1" stop-color="#173d31"/></linearGradient>
            <radialGradient id="fxGlow"><stop offset="0" stop-color="#e4c678" stop-opacity=".28"/><stop offset="1" stop-color="#e4c678" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="900" height="560" fill="url(#fxSea)"/>
          <g opacity=".4" stroke="#8ec7ad" fill="none" stroke-width="1">
            <path d="M-20 90C140 64 221 130 370 104S640 68 920 117"/>
            <path d="M-20 165C160 142 279 205 418 174S666 129 920 181"/>
            <path d="M-20 403C148 373 246 432 402 406S666 361 920 417"/>
            <path d="M-20 478C157 447 258 507 430 477S686 435 920 491"/>
          </g>
          <path d="M118 224l48-95 95-34 89 38 39 93-36 81-96 35-102-31-37-87z" fill="url(#fxLand)" stroke="#e4c678" stroke-width="2"/>
          <path d="M385 157l64-49 106 17 52 78-37 74-97 22-74-52-14-90z" fill="#1d4a3b" stroke="#b68be8" stroke-width="2"/>
          <path d="M554 335l53-64 109 23 57 86-31 86-101 31-82-49-5-113z" fill="#174237" stroke="#58c7a1" stroke-width="2"/>
          <path d="M230 365l53-57 97 20 42 86-56 83-99-9-60-67 23-56z" fill="#12392f" stroke="#e4c678" stroke-width="2"/>
          <path d="M273 242c104 8 145 53 221 109s123 66 166 87" fill="none" stroke="#f0d78f" stroke-width="2.2" stroke-dasharray="8 9" opacity=".8"/>
          <circle cx="273" cy="242" r="8" fill="#58c7a1" stroke="#fff5d6" stroke-width="2"/>
          <circle cx="492" cy="349" r="8" fill="#b68be8" stroke="#fff5d6" stroke-width="2"/>
          <circle cx="662" cy="432" r="8" fill="#e4c678" stroke="#fff5d6" stroke-width="2"/>
          <circle cx="252" cy="422" r="8" fill="#58c7a1" stroke="#fff5d6" stroke-width="2"/>
          <circle cx="452" cy="236" r="120" fill="url(#fxGlow)"/>
          <g fill="#fff5d6" font-family="Alegreya,serif" font-size="16" opacity=".9">
            <text x="175" y="197">เวิ้งหญ้าเงา</text>
            <text x="454" y="143">หอคอยน้ำค้าง</text>
            <text x="644" y="367">ชายฝั่งกระซิบ</text>
            <text x="297" y="425">ป่ารากจำนรรจ์</text>
          </g>
          <g stroke="#e4c678" fill="none" opacity=".5">
            <circle cx="452" cy="275" r="36"/><circle cx="452" cy="275" r="48"/><path d="M452 214v-16M452 336v16M391 275h-16M513 275h16"/>
          </g>
        </svg>
        <button class="hotspot" style="--x:31%;--y:43%" aria-controls="fx-hs1" aria-expanded="false" data-n="1" aria-label="เปิดรายละเอียดจุดที่ 1"></button>
        <div class="hs-pop" id="fx-hs1" style="--x:31%;--y:43%" hidden><h3>เวิ้งหญ้าเงา</h3><p>ดินแดนของคนเลี้ยงฝูงลม เป็นจุดเริ่มต้นของแผนที่ที่เริ่มหายใจ</p></div>
        <button class="hotspot" style="--x:57%;--y:31%" aria-controls="fx-hs2" aria-expanded="false" data-n="2" aria-label="เปิดรายละเอียดจุดที่ 2"></button>
        <div class="hs-pop left" id="fx-hs2" style="--x:57%;--y:31%" hidden><h3>หอคอยน้ำค้าง</h3><p>หอสมุดกลางที่เก็บความจำของทุกเส้นทาง มีผู้เฝ้าอักษรเพียงคนเดียว</p></div>
        <button class="hotspot" style="--x:75%;--y:68%" aria-controls="fx-hs3" aria-expanded="false" data-n="3" aria-label="เปิดรายละเอียดจุดที่ 3"></button>
        <div class="hs-pop left" id="fx-hs3" style="--x:75%;--y:68%" hidden><h3>ชายฝั่งกระซิบ</h3><p>หมู่บ้านประมงที่แลกชื่อกับคลื่น เพื่อให้เรือยังจำทางกลับบ้าน</p></div>
        <button class="hotspot" style="--x:33%;--y:75%" aria-controls="fx-hs4" aria-expanded="false" data-n="4" aria-label="เปิดรายละเอียดจุดที่ 4"></button>
        <div class="hs-pop" id="fx-hs4" style="--x:33%;--y:75%" hidden><h3>ป่ารากจำนรรจ์</h3><p>ป่าที่ต้นไม้เติบโตตามจังหวะคำที่ผู้เดินทางพูด ก่อนกลืนกลายเป็นบทสนทนา</p></div>
      </div>
      <div class="fx-map-legend">
        <div class="card a1" data-animate><strong>เวิ้งหญ้าเงา</strong><span>ลมตะวันตก · ฝูงสัตว์เลี้ยง</span></div>
        <div class="card a2" data-animate><strong>หอคอยน้ำค้าง</strong><span>ความจำกลาง · แกนวิทยาศาสตร์</span></div>
        <div class="card a3" data-animate><strong>ชายฝั่งกระซิบ</strong><span>การค้าทางน้ำ · เสียงร้องใต้คลื่น</span></div>
        <div class="card a1" data-animate><strong>ป่ารากจำนรรจ์</strong><span>ระบบนิเวศมีชีวิต · ด่านสุดท้าย</span></div>
        <div class="fx-map-key"><span class="tag">แผนที่ต้นฉบับ</span><span class="tag">มีระบบค้นพบ</span></div>
      </div>
    </div>
  </div>
  ${foot("ข้อมูลดินแดนเป็นตัวอย่างสำหรับเกมเพลย์นำเสนอ", "03")}
</section>

<section class="slide" data-n="04">
  ${head("4", "ขั้วอำนาจ", "สามฝ่าย")}
  <div class="content">
    <h2 data-animate>สามฝ่ายที่ต้องการให้โลกจำต่างกัน</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกฝ่าย">
        <button role="tab" id="fx-t1" aria-controls="fx-p1" aria-selected="true">ผู้เฝ้าอักษร</button>
        <button role="tab" id="fx-t2" aria-controls="fx-p2">กองคาราวานหมึก</button>
        <button role="tab" id="fx-t3" aria-controls="fx-p3">คณะนักร้องป่า</button>
      </div>
      <div role="tabpanel" id="fx-p1" aria-labelledby="fx-t1" class="fx-faction">
        <div class="fx-faction-medal"><span class="ph-icon" data-phosphor-icon="book-open-text" data-phosphor-weight="duotone" aria-hidden="true"></span></div>
        <div>
          <div class="eyebrow">ฝ่ายแรก · สีทอง</div>
          <h3 style="font-size:30px;line-height:1.35">เก็บชื่อทุกชื่อไว้ในหอคอย</h3>
          <p class="lead" style="font-size:18px;margin-top:8px">เชื่อว่าความจำคือสมบัติที่ต้องถูกเก็บรักษา ไม่ใช่ของที่ใครจะหยิบยืมได้</p>
          <div class="fx-faction-stats"><div class="card"><b>12</b><span>หอสมุดย่อย</span></div><div class="card"><b>1</b><span>ผู้เฝ้าอักษรองค์สุดท้าย</span></div></div>
        </div>
      </div>
      <div role="tabpanel" id="fx-p2" aria-labelledby="fx-t2" class="fx-faction" hidden>
        <div class="fx-faction-medal"><span class="ph-icon" data-phosphor-icon="road-horizon" data-phosphor-weight="duotone" aria-hidden="true"></span></div>
        <div>
          <div class="eyebrow">ฝ่ายที่สอง · สีเขียว</div>
          <h3 style="font-size:30px;line-height:1.35">ขายเส้นทางให้คนที่กลัวการหลงทาง</h3>
          <p class="lead" style="font-size:18px;margin-top:8px">คาราวานที่รู้ทุกทางลับ แต่ไม่เคยบอกว่าแผนที่ทุกใบมีราคาที่ต้องจ่าย</p>
          <div class="fx-faction-stats"><div class="card"><b>36</b><span>เส้นทางค้าขาย</span></div><div class="card"><b>4</b><span>เมืองที่เชื่อมต่อ</span></div></div>
        </div>
      </div>
      <div role="tabpanel" id="fx-p3" aria-labelledby="fx-t3" class="fx-faction" hidden>
        <div class="fx-faction-medal"><span class="ph-icon" data-phosphor-icon="music-notes" data-phosphor-weight="duotone" aria-hidden="true"></span></div>
        <div>
          <div class="eyebrow">ฝ่ายที่สาม · สีม่วง</div>
          <h3 style="font-size:30px;line-height:1.35">ร้องชื่อต้นไม้เพื่อให้ป่ากลับมา</h3>
          <p class="lead" style="font-size:18px;margin-top:8px">คณะนักร้องที่ใช้เสียงเป็นแผนที่ แต่ทุกบทเพลงต้องแลกด้วยความจำหนึ่งช่วง</p>
          <div class="fx-faction-stats"><div class="card"><b>7</b><span>บทเพลงพื้นถิ่น</span></div><div class="card"><b>0</b><span>คำที่เขียนลงกระดาษ</span></div></div>
        </div>
      </div>
    </div>
  </div>
  ${foot("เลือกแท็บเพื่อดูแรงจูงใจของแต่ละฝ่าย · ข้อมูลตัวอย่าง", "04")}
</section>

<section class="slide" data-n="05">
  ${head("5", "นักเดินทาง", "ทีมตัวละคร")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:20px">
      <div><div class="eyebrow" data-animate>ทีมเริ่มต้น</div><h2 data-animate style="margin-bottom:0">สี่คนที่จำกันคนละครึ่ง</h2></div>
      <p data-animate style="max-width:330px;font-size:15px">ตัวละครทุกคนเป็นต้นฉบับสำหรับเด็คตัวอย่าง ไม่ได้อ้างอิงบุคคล เกม หรือแฟรนไชส์ใด</p>
    </div>
    <div class="team fx-roster">
      <figure class="person" data-animate><div class="avatar"><span>อ</span></div><figcaption><strong>อรุณ</strong><span>เด็กฝึกแผนที่ · จำทางจากกลิ่น</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar"><span>เซ</span></div><figcaption><strong>เซวา</strong><span>ช่างตีเหล็กเงา · ต่อรองกับไฟ</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar"><span>ลี</span></div><figcaption><strong>ลีออน</strong><span>นักร้องป่า · ขโมยเสียงก้อง</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar"><span>นภา</span></div><figcaption><strong>นภา</strong><span>ผู้เฝ้าอักษร · อ่านลายมือลม</span></figcaption></figure>
    </div>
  </div>
  ${foot("ภาพโปรไฟล์เป็นสัญลักษณ์นามธรรม ไม่ใช่ภาพบุคคลจริง", "05")}
</section>

<section class="slide" data-n="06">
  ${head("6", "เส้นทางภารกิจ", "หกแวดวง")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:4px">
      <h2 data-animate style="margin-bottom:0">ภารกิจที่เปิดพร้อมกัน<br>แต่เลือกได้ทีละเส้น</h2>
      <span class="tag" data-animate>ลากแนวนอนเพื่อดูทั้งหมด</span>
    </div>
    <div class="rail fx-quests" data-animate>
      <article class="card a1"><div class="fx-quest-icon"><span class="ph-icon" data-phosphor-icon="wind" data-phosphor-weight="duotone" aria-hidden="true"></span><small>ภารกิจ 01</small></div><h3>ตามลมที่หนีไปจากเนินหญ้า</h3><p>ตามรอยฝูงสัตว์ที่จำชื่อเจ้าของไม่ได้ และเลือกว่าจะปล่อยหรือผูกมันไว้</p><div class="fx-progress"><i style="--q:72%"></i></div></article>
      <article class="card a2"><div class="fx-quest-icon"><span class="ph-icon" data-phosphor-icon="drop-half-bottom" data-phosphor-weight="duotone" aria-hidden="true"></span><small>ภารกิจ 02</small></div><h3>ขโมยน้ำค้างหนึ่งหยดจากหอคอย</h3><p>แทรกเข้าไปในหอสมุดที่ไม่มีประตู และห้ามให้ผู้เฝ้าอักษรได้ยินเสียงฝีเท้า</p><div class="fx-progress"><i style="--q:46%"></i></div></article>
      <article class="card a3"><div class="fx-quest-icon"><span class="ph-icon" data-phosphor-icon="waveform" data-phosphor-weight="duotone" aria-hidden="true"></span><small>ภารกิจ 03</small></div><h3>ร้องเพลงให้คลื่นจำชื่อกลับบ้าน</h3><p>ใช้บทเพลงป่าแลกกับความจำช่วงสั้น ๆ เพื่อพาเรือลำสุดท้ายกลับฝั่ง</p><div class="fx-progress"><i style="--q:24%"></i></div></article>
      <article class="card a1"><div class="fx-quest-icon"><span class="ph-icon" data-phosphor-icon="tree-evergreen" data-phosphor-weight="duotone" aria-hidden="true"></span><small>ภารกิจ 04</small></div><h3>ปลูกชื่อของตัวเองที่รากต้นไม้</h3><p>บทสรุปที่ทำให้ผู้เล่นเลือกว่าโลกควรจำใคร และความจำใดควรถูกปล่อยไป</p><div class="fx-progress"><i style="--q:8%"></i></div></article>
    </div>
  </div>
  ${foot("ตัวอย่างระบบเควสต์ · เลื่อนแนวนอน · ความคืบหน้าเป็นข้อมูลสมมติ", "06")}
</section>

<section class="slide" data-n="07">
  ${head("7", "วงจรการเล่น", "ระบบหลัก")}
  <div class="content">
    <h2 data-animate>หนึ่งรอบการเดินทาง<br>ที่เปลี่ยนความสัมพันธ์ทุกครั้ง</h2>
    <div class="flow fx-flow">
      <div class="flow-step" data-animate><span class="pill">1</span><span class="ph-icon" data-phosphor-icon="magnifying-glass" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>ฟังสถานที่</strong><span>อ่านกลิ่น เสียง และชื่อที่ซ่อนในภูมิทัศน์</span></div>
      <div class="flow-step" data-animate><span class="pill">2</span><span class="ph-icon" data-phosphor-icon="path" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>เลือกเส้นทาง</strong><span>แลกความจำกับทรัพยากร หรือเก็บไว้ใช้ในภายหลัง</span></div>
      <div class="flow-step" data-animate><span class="pill">3</span><span class="ph-icon" data-phosphor-icon="scroll" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>จดชื่อใหม่</strong><span>เปลี่ยนแผนที่และความสัมพันธ์ของฝ่ายที่พบ</span></div>
      <div class="flow-step" data-animate><span class="pill">4</span><span class="ph-icon" data-phosphor-icon="sun-horizon" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>คืนหนึ่งชื่อ</strong><span>เลือกว่าจะคืนให้โลก คนอื่น หรือเก็บไว้เอง</span></div>
    </div>
    <p class="lead" data-animate style="font-size:17px;margin-top:18px;max-width:900px">ผลลัพธ์ของแต่ละรอบไม่ใช่แค่ไอเทม แต่คือความสัมพันธ์ที่ทำให้แผนที่ตอบสนองต่อผู้เล่นต่างกัน</p>
  </div>
  ${foot("วงจรการเล่นหลัก · ข้อมูลตัวอย่างสำหรับนำเสนอ", "07")}
</section>

<section class="slide" data-n="08">
  ${head("8", "โอกาสตลาด", "ภาพรวม")}
  <div class="content l-spotlight fx-spot">
    <div>
      <div class="eyebrow" data-animate>ศักยภาพของจักรวาลต้นฉบับ</div>
      <div class="spot-num" data-animate><span data-count="1.8" data-dec="1">1.8</span><small>M</small></div>
      <p class="lead" data-animate style="font-size:19px">ชั่วโมงเล่นและอ่านที่วางแผนไว้ในเนื้อหาแกนหลัก<br>ก่อนขยายสู่ภาคเสริมและชุดแผนที่นักสะสม</p>
      <div class="tagrow" data-animate><span class="tag">4 ภูมิภาค</span><span class="tag">3 ฝ่าย</span><span class="tag">24 เควสต์หลัก</span></div>
      <p class="fx-note" data-animate>ตัวเลขทั้งหมดเป็นข้อมูลตัวอย่างสำหรับเทมเพลต ไม่ใช่ผลสำรวจหรือคำรับรองจากสำนักพิมพ์</p>
    </div>
    <div class="card fx-spot-bars" data-animate>
      <div class="bars">
        <div class="bar"><label>เนื้อเรื่องหลัก</label><div class="track"><div class="fill" style="--w:88%"></div></div><strong>720 ชม.</strong></div>
        <div class="bar"><label>แผนที่สำรวจ</label><div class="track"><div class="fill" style="--w:64%"></div></div><strong>520 ชม.</strong></div>
        <div class="bar"><label>ภารกิจฝ่าย</label><div class="track"><div class="fill" style="--w:42%"></div></div><strong>340 ชม.</strong></div>
        <div class="bar"><label>ภาคเสริม</label><div class="track"><div class="fill" style="--w:22%"></div></div><strong>180 ชม.</strong></div>
      </div>
    </div>
  </div>
  ${foot("ภาพรวมศักยภาพ · ข้อมูลสมมติเพื่อสาธิตเลย์เอาต์", "08")}
</section>

<section class="slide" data-n="09">
  ${head("9", "แผนที่นำทาง", "โรดแมป")}
  <div class="content fx-roadmap">
    <h2 data-animate>จากต้นฉบับถึงชั้นวาง<br>ในสี่ช่วงที่ตรวจสอบได้</h2>
    <ol class="timeline">
      <li data-animate><time>ไตรมาส 1</time><strong>ปิดชุดต้นฉบับ</strong><span>ทดสอบเส้นทางเปิดและปรับแผนที่โลกให้จบใน 3 ชั่วโมง</span></li>
      <li data-animate><time>ไตรมาส 2</time><strong>สร้างเด็คตัวอย่าง</strong><span>บทที่หนึ่ง ชุดตัวละคร และระบบค้นพบสำหรับผู้อ่านกลุ่มแรก</span></li>
      <li data-animate><time>ไตรมาส 3</time><strong>ทดสอบกับผู้อ่าน</strong><span>เก็บข้อสังเกตเรื่องจังหวะ ความชัดของแผนที่ และความจำที่ผู้เล่นเลือก</span></li>
      <li data-animate><time>ไตรมาส 4</time><strong>ยื่นข้อเสนอสำนักพิมพ์</strong><span>ชุดนำเสนอ แผนที่ต้นฉบับ และตัวอย่างบทพร้อมวางจำหน่าย</span></li>
    </ol>
  </div>
  ${foot("แผนที่นำทางตัวอย่าง · ใช้เพื่อสาธิตโครงเรื่อง", "09")}
</section>

<section class="slide" data-n="10">
  ${head("10", "บทส่งท้าย", "ติดต่อ")}
  <div class="content fx-end">
    <div class="fx-end-copy">
      <div class="eyebrow" data-animate>ข้อเสนอพร้อมเปิดอ่าน</div>
      <h2 data-words>ทุกโลกต้องการ<br>คนที่จำชื่อมันได้</h2>
      <p class="lead" data-animate style="font-size:18px">ขอเชิญสำนักพิมพ์ร่วมเปิดแผนที่ฉบับสมบูรณ์ ตรวจบทตัวอย่าง และเลือกเส้นทางที่อยากให้โลกนี้ไปต่อ</p>
      <div class="fx-finale-ledger" data-animate>
        <div class="fx-finale-stat"><b>4</b><span>ภูมิภาค<br>ในแผนที่โลก</span></div>
        <div class="fx-finale-stat"><b>3</b><span>ฝ่าย<br>ที่เลือกเส้นทางได้</span></div>
        <div class="fx-finale-stat"><b>24</b><span>เควสต์หลัก<br>พร้อมตรวจบทตัวอย่าง</span></div>
      </div>
      <span class="fx-contact" data-animate><span class="ph-icon" data-phosphor-icon="envelope-simple" data-phosphor-weight="duotone" aria-hidden="true"></span>ติดต่อทีมสร้างสรรค์ตัวอย่าง</span>
    </div>
    <div class="fx-finale-folio" data-animate>
      <div class="fx-finale-paper">
        <small>Proposal folio · ฉบับตัวอย่าง</small>
        <b>แผนที่ลมหายใจสุดท้าย</b>
        <p>ชุดข้อเสนอสำหรับสำนักพิมพ์ พร้อมตัวอย่างโลก ตัวละคร และเส้นทางภารกิจที่ตรวจอ่านได้</p>
        <ul class="fx-finale-list">
          <li>บทตัวอย่างและชุดตัวละครต้นฉบับ</li>
          <li>แผนที่สี่ภูมิภาคพร้อมเส้นทางหลัก</li>
          <li>ภาพรวมระบบภารกิจและความจำ</li>
        </ul>
      </div>
      <div class="fx-end-seal" aria-hidden="true"><span class="ph-icon" data-phosphor-icon="seal-check" data-phosphor-weight="duotone"></span></div>
    </div>
  </div>
  ${foot("จบการนำเสนอ · ภาพและเรื่องราวทั้งหมดเป็นตัวอย่างต้นฉบับ", "10")}
</section>
`,
};
