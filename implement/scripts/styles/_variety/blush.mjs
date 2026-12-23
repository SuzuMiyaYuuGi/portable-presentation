// Blush Atelier: a boutique wedding-proposal world of arched photography, rose-beige silk fields,
// engraved rules, and restrained editorial typography. Photos are Openverse/WordPress/Wikimedia assets.
const S = '[data-style="blush"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>Atelier Lavande</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · Private celebration</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;
const iconGlyph = { 'flower-lotus':'✦', sparkle:'✧', heart:'♡', 'seal-check':'✓', sun:'☼', users:'♧', 'moon-stars':'☾', wine:'◇', 'calendar-heart':'♡', 'map-pin':'⌖', 'envelope-simple':'✉', phone:'⌕', 'chat-circle-dots':'…' };
const icon = (name, cls = '') => `<span class="ph-icon ${cls} ph-${name}" aria-hidden="true">${iconGlyph[name] || '·'}</span>`;
const floral = `<span class="blush-floral" aria-hidden="true"><i></i><i></i><i></i></span>`;

export default {
  id: "blush",
  extends: true,
  category: "event",
  register: "luxury",
  transition: "fade",
  routing: {
    useWhen: "A boutique wedding, private celebration, or refined lifestyle proposal needs a quiet but cinematic editorial world",
    fonts: "Bodoni Moda + Pinyon Script EN · Noto Serif Thai / Sarabun TH",
    grammar: "rose-beige silk fields, tall arches and oval framed photography, engraved hairlines, oversized serif chapter numerals, restrained metallic shimmer",
    avoid: "discount language, crowded copy, glitter, heavy shadows, script for Thai text, generic white proposal cards",
  },
  credits: "KevinMena / WordPress Photos (CC0 1.0); freestocks.org / Wikimedia Commons (CC0 1.0); Jina Lee / Wikimedia Commons (CC BY-SA 3.0); Riversdale Estate / Wikimedia Commons (CC BY 2.0); Jason Hutchens / Wikimedia Commons (CC BY 2.0); Jubair1985 / Wikimedia Commons (CC BY-SA 3.0); Joseph Mischyshyn / Wikimedia Commons (CC BY-SA 2.0); Simple Maui Wedding / Wikimedia Commons (CC BY 2.5); Len Williams / Wikimedia Commons (CC BY-SA 2.0)",
  css: String.raw`
html${S}{--a1:#8f4152;--a2:#4a2931;--a3:#bd9064;--grad:linear-gradient(90deg,#8f4152,#bd9064);--bg0:#f0ddd5;--bg1:#fbf3ef;--ink:#3b252a;--muted:#60484d;--line:rgba(74,41,49,.24);--glass:#fff8f4;--soft:#ead6ce;--on-a1:#fff;--slide-bg:#f7eae4;--media-r:2px;--person-r:50%;--th-ink:#fff;--hdr-ink:#3b252a;--hdr-muted:#755d62;--hdr-accent:#7d3345;
  --sans:"Bodoni Moda","Sarabun","Leelawadee UI",Tahoma,serif;--display:"Bodoni Moda","Noto Serif Thai",Georgia,serif;--script:"Pinyon Script","Noto Serif Thai",cursive}
${S} .bg{background:
  radial-gradient(65% 75% at 92% 10%,rgba(189,144,100,.34),transparent 62%),
  radial-gradient(70% 70% at 0% 92%,rgba(143,65,82,.22),transparent 68%),
  linear-gradient(115deg,#f8ede8 0%,#ecd9d1 48%,#f4e8e1 100%)}
${S} .bg::before{content:"";position:absolute;right:3vw;top:5vh;width:46vw;height:92vh;border:1px solid rgba(143,65,82,.25);border-radius:23vw 23vw 0 0;background:linear-gradient(180deg,rgba(255,248,244,.42),rgba(222,190,176,.12));transform:rotate(3deg)}
${S} .bg::after{content:"";inset:auto 9vw 3vh auto;width:32vw;height:68vh;border-radius:50%;border:1px solid rgba(74,41,49,.16);background:radial-gradient(circle at 50% 25%,rgba(189,144,100,.18),transparent 62%)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 72px 25px;background:
  linear-gradient(90deg,rgba(255,255,255,.38),transparent 36%,rgba(143,65,82,.045) 100%),
  repeating-linear-gradient(0deg,rgba(74,41,49,.025) 0 1px,transparent 1px 7px),
  var(--slide-bg);box-shadow:inset 0 0 0 1px rgba(74,41,49,.05)}
${S} .slide::before{inset:16px;height:auto;border:1px solid rgba(143,65,82,.34);background:
  linear-gradient(90deg,transparent 0 12px,rgba(189,144,100,.7) 12px 13px,transparent 13px calc(100% - 13px),rgba(189,144,100,.7) calc(100% - 13px) calc(100% - 12px),transparent calc(100% - 12px)),
  linear-gradient(0deg,transparent 0 12px,rgba(189,144,100,.62) 12px 13px,transparent 13px calc(100% - 13px),rgba(189,144,100,.62) calc(100% - 13px) calc(100% - 12px),transparent calc(100% - 12px));
  opacity:1;pointer-events:none}
${S} .slide::after{display:block;content:"LAVANDE";right:2.5vw;top:31%;font-family:var(--display);font-size:clamp(58px,8vw,110px);letter-spacing:.22em;color:rgba(143,65,82,.055);-webkit-text-stroke:0;opacity:1;white-space:nowrap}
${S} .header{height:54px;border-bottom:1px solid rgba(74,41,49,.16);align-items:flex-start;padding-bottom:10px}
${S} .mark{width:40px;height:48px;border-radius:20px 20px 2px 2px;background:#7d354a;color:#fff8f4;border:1px solid rgba(255,248,244,.6);box-shadow:0 8px 18px rgba(74,41,49,.16);font-family:var(--script);font-size:22px;font-weight:400;letter-spacing:0}
${S} .brand-text strong{font-family:var(--display);font-size:16px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:#321d22}
${S} .brand-text span{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#755d62}
${S} .kicker{font-size:11px;letter-spacing:.14em;font-weight:400;text-transform:uppercase;color:#755d62}
${S} .kicker b{font-family:var(--script);font-size:20px;font-weight:400;letter-spacing:.02em;text-transform:none;color:#743146}
${S} .footer{border-top:1px solid rgba(74,41,49,.16);padding-top:8px;color:#755d62;font-size:11.5px;letter-spacing:.06em}
${S} h1,${S} h2{font-family:var(--display);font-weight:400;letter-spacing:.025em;color:#3b252a;text-wrap:pretty}
${S} h1{font-size:clamp(42px,5.1vw,72px);line-height:1.24}
${S} h2{font-size:clamp(31px,3.7vw,48px);line-height:1.28;margin-bottom:12px}
${S} h3{font-family:var(--display);font-weight:500;letter-spacing:.015em;line-height:1.42;color:#3b252a}
${S} p,${S} li{color:#5a4247;line-height:1.62}
${S} .lead{font-weight:400;color:#4e363c;font-size:clamp(17px,1.65vw,21px);line-height:1.68}
${S} .eyebrow{font-size:11.5px;font-weight:600;letter-spacing:.24em;color:#7d3345;text-transform:uppercase;margin-bottom:11px}
${S} .eyebrow::before{width:34px;height:1px;background:#a36a78;border-radius:0;margin-bottom:4px}
${S} .grad,${S} .big-number,${S} .spot-num,${S} .quote::before{background:none;color:#7d3345;-webkit-text-fill-color:currentColor;animation:none}
${S} .script{font-family:var(--script);font-weight:400;letter-spacing:0;text-transform:none;color:#8f4152;font-size:1.1em;line-height:1.28}
${S} .rule{height:1px;background:linear-gradient(90deg,transparent,#bd9064 14%,#bd9064 86%,transparent);position:relative;overflow:hidden}
${S} .rule::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 0 25%,rgba(255,255,255,.9) 48%,transparent 70%);transform:translateX(-130%);animation:blushShimmer 2.4s .7s ease both}
@keyframes blushShimmer{from{transform:translateX(-130%)}to{transform:translateX(130%)}}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{border-radius:2px;background:linear-gradient(145deg,rgba(255,250,247,.98),rgba(245,231,224,.94));border:1px solid rgba(74,41,49,.16);box-shadow:0 18px 36px rgba(74,41,49,.075),0 2px 0 rgba(255,255,255,.8) inset;backdrop-filter:none}
${S} .card:hover,${S} .tier:hover{transform:translateY(-4px);border-color:rgba(143,65,82,.32);box-shadow:0 24px 42px rgba(74,41,49,.11)}
${S} .tag,${S} .pill{border-radius:999px;background:rgba(255,248,244,.8);border:1px solid rgba(74,41,49,.22);color:#4a2931;font-weight:500;letter-spacing:.05em;backdrop-filter:none}
${S} .mini-table{border-radius:2px}
${S} .mini-table th{background:#4a2931;color:#fff8f4;letter-spacing:.08em;text-transform:uppercase;font-size:11px;font-weight:500}
${S} .mini-table td{background:rgba(255,248,244,.82);color:#5a4247}
${S} .fill{background:linear-gradient(90deg,#8f4152,#bd9064)}
${S} .track{background:#ead8d1;height:10px}
${S} .slide.active [data-animate]{animation-name:blushBloom}
${S} .slide.active [data-words] .w{animation-name:blushWord}
@keyframes blushBloom{from{opacity:0;transform:translateY(20px) scale(.985);clip-path:inset(0 0 18% 0)}45%{opacity:1}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes blushWord{from{opacity:0;transform:translateY(.45em);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
${S} .ph-icon{width:22px;height:22px;display:inline-grid;place-items:center;font-family:Georgia,serif;font-size:18px;line-height:1;font-style:normal}
${S} .blush-cover-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(360px,.88fr);gap:clamp(34px,5vw,70px);align-items:center}
${S} .blush-cover-copy{position:relative;z-index:2;padding:18px 0 10px}
${S} .blush-cover h1{max-width:600px}
${S} .blush-cover .lead{max-width:560px;margin-top:20px}
${S} .blush-signature{display:flex;align-items:center;gap:18px;margin-top:26px;font-size:13.5px;letter-spacing:.08em;color:#60484d}
${S} .blush-signature .ph-icon{filter:none;color:#8f4152}
${S} .blush-arch-scene{position:relative;height:min(530px,61vh);display:flex;align-items:flex-end;justify-content:center;isolation:isolate}
${S} .blush-arch-scene::before{content:"";position:absolute;inset:0 4% 0 7%;border-radius:999px 999px 4px 4px;background:linear-gradient(160deg,#d8b9a6,#9e666e);transform:rotate(-5deg);box-shadow:24px 30px 48px rgba(74,41,49,.16)}
${S} .blush-arch-scene::after{content:"est. 2018";position:absolute;right:16px;bottom:10px;font-family:var(--script);font-size:30px;line-height:1;white-space:nowrap;color:#7d3345;transform:rotate(-7deg)}
${S} .blush-arch-frame{position:relative;z-index:1;width:88%;height:95%;padding:10px;border:1px solid rgba(255,248,244,.9);border-radius:999px 999px 2px 2px;background:#f7e9e2;box-shadow:0 28px 55px rgba(74,41,49,.2)}
${S} .blush-arch-frame .media{height:100%;width:100%;border-radius:999px 999px 2px 2px;--ar:auto;background:linear-gradient(145deg,#b3877d,#47313a)}
${S} .blush-arch-frame .media img{object-position:50% 52%}
${S} .blush-arch-frame .credit{left:auto;right:14px;top:auto;bottom:14px;max-width:58%;background:rgba(59,37,42,.95);color:#fff8f4;border:1px solid rgba(255,248,244,.35);letter-spacing:.02em;line-height:1.38;padding:4px 7px;white-space:normal}
${S} .blush-monogram{position:absolute;left:0;bottom:26px;z-index:3;width:90px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:#e7c5a0;border:1px solid rgba(255,248,244,.85);box-shadow:0 14px 24px rgba(74,41,49,.2);font-family:var(--script);font-size:32px;color:#4a2931;text-align:center;line-height:1}
${S} .blush-chapter{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(230px,.55fr);gap:clamp(24px,3.6vw,48px);align-items:center;position:relative}
${S} .blush-chapter .chapter-no{font-family:var(--display);font-size:clamp(112px,14vw,176px);line-height:.85;color:#a35b6b;letter-spacing:-.08em;position:relative;z-index:0}
${S} .blush-chapter .chapter-no::after{content:"";position:absolute;left:18%;bottom:-6px;width:70%;height:1px;background:#bd9064}
${S} .blush-chapter-copy{position:relative;z-index:2}
${S} .blush-chapter-copy p{max-width:500px;margin-top:14px}
${S} .blush-chapter-photo{position:relative;transform:rotate(2.5deg)}
${S} .blush-chapter-photo::before{content:"";position:absolute;inset:-9px 12px 14px -9px;border:1px solid rgba(143,65,82,.35);border-radius:120px 120px 2px 2px;z-index:-1}
${S} .blush-chapter-photo .media{--ar:3/4;border-radius:120px 120px 2px 2px;box-shadow:0 22px 42px rgba(74,41,49,.17)}
${S} .blush-monogram-photo{display:grid;place-items:center;background:#4a2931;color:#fff8f4;font-family:var(--script);font-size:clamp(64px,8vw,110px);text-shadow:0 5px 20px rgba(74,41,49,.35);border:10px solid rgba(255,250,246,.86)}
${S} .blush-venue-tabs [role=tablist]{gap:8px;border-bottom:1px solid rgba(74,41,49,.15);padding-bottom:10px;margin-bottom:14px}
${S} .blush-venue-tabs [role=tab]{border-radius:999px;background:rgba(255,248,244,.72);border-color:rgba(74,41,49,.2);font:600 14px/1.4 var(--sans);letter-spacing:.04em;color:#4a2931;padding:8px 16px}
${S} .blush-venue-tabs [role=tab][aria-selected=true]{background:#4a2931;border-color:#4a2931;color:#fff8f4}
${S} .blush-venue-panel{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(250px,.62fr);gap:28px;align-items:stretch}
${S} .blush-venue-panel .media{height:min(372px,45vh);--ar:auto;border-radius:140px 140px 2px 2px;border:8px solid #fff8f4;box-shadow:0 24px 48px rgba(74,41,49,.16)}
${S} .blush-venue-note{position:relative;display:flex;flex-direction:column;justify-content:center;padding:24px 26px;border-left:1px solid #bd9064;background:linear-gradient(135deg,rgba(255,248,244,.82),rgba(235,214,204,.45));box-shadow:0 18px 36px rgba(74,41,49,.07)}
${S} .blush-venue-note .eyebrow{margin-bottom:8px}
${S} .blush-venue-note h3{font-size:26px;margin-bottom:8px}
${S} .blush-venue-note p{font-size:15px}
${S} .blush-venue-meta{display:grid;gap:8px;margin-top:16px;font-size:13.5px;color:#60484d}
${S} .blush-venue-meta span{display:flex;align-items:center;gap:9px;border-top:1px solid rgba(74,41,49,.12);padding-top:8px}
${S} .blush-day-grid{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(270px,.62fr);gap:clamp(28px,4vw,52px);align-items:center}
${S} .blush-day-grid .lead{max-width:620px;margin-bottom:4px}
${S} .timeline.vertical{gap:4px;padding-left:38px}
${S} .timeline.vertical::before{background:linear-gradient(#8f4152,#bd9064);width:1px;left:10px}
${S} .timeline.vertical li{display:grid;grid-template-columns:52px 1fr;grid-template-rows:auto auto;column-gap:10px;padding:2px 0 5px;border-bottom:1px solid rgba(74,41,49,.1)}
${S} .timeline.vertical li::before{left:-34px;width:11px;height:11px;background:#f7eae4;border:2px solid #8f4152;box-shadow:0 0 0 5px rgba(189,144,100,.14)}
${S} .timeline time{grid-row:1/3;align-self:center;font-size:15px;color:#7d3345;letter-spacing:.03em}
${S} .timeline strong{font-size:14px;line-height:1.38}
${S} .timeline span{font-size:13.5px;line-height:1.35}
${S} .blush-day-visual{position:relative;min-height:390px}
${S} .blush-day-visual .media{position:absolute;width:78%;height:76%;right:0;top:4%;border-radius:999px 999px 3px 3px;border:9px solid #fff8f4;box-shadow:0 24px 46px rgba(74,41,49,.18);transform:rotate(3deg)}
${S} .blush-day-visual .credit{left:auto;right:16px;top:16px;bottom:auto}
${S} .blush-day-note{position:absolute;left:0;bottom:9%;width:55%;padding:19px 20px;background:linear-gradient(145deg,#fffaf7,#ead3ca);border:1px solid rgba(74,41,49,.17);box-shadow:0 16px 28px rgba(74,41,49,.14);text-align:center}
${S} .blush-day-note .ph-icon{width:34px;height:34px;color:#8f4152;margin:0 auto 8px}
${S} .blush-day-note strong{display:block;font-family:var(--display);font-size:19px;font-weight:500;line-height:1.4}
${S} .blush-day-note span{display:block;font-size:13.5px;color:#60484d;margin-top:4px}
${S} .blush-pricing{position:relative;align-items:stretch;margin-top:6px}
${S} .tier{padding:21px 22px;gap:8px;background:linear-gradient(155deg,rgba(255,251,248,.98),rgba(240,220,211,.96));position:relative;overflow:hidden}
${S} .tier::before{content:"";position:absolute;inset:8px;border:1px solid rgba(189,144,100,.35);pointer-events:none}
${S} .tier .tier-icon{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#4a2931;color:#fff8f4;margin-bottom:1px}
${S} .tier h3{font-size:21px;margin:0}
${S} .tier .tier-en{font-family:var(--script);font-size:23px;color:#8f4152;line-height:1}
${S} .tier .price{font-size:clamp(30px,3.2vw,44px);color:#4a2931;font-family:var(--display);font-weight:400;letter-spacing:-.02em}
${S} .tier .price small{font-family:var(--sans);font-weight:400;color:#60484d;font-size:13.5px;letter-spacing:.03em}
${S} .tier ul{padding-left:17px;font-size:14px;line-height:1.58}
${S} .tier.featured{transform:translateY(-6px);background:linear-gradient(155deg,#4a2931,#6d3748);border-color:#bd9064;box-shadow:0 26px 48px rgba(74,41,49,.24)}
${S} .tier.featured h3,${S} .tier.featured .price{color:#fff8f4}
${S} .tier.featured .tier-en,${S} .tier.featured .price small,${S} .tier.featured li{color:#f0d9cf}
${S} .tier.featured .tier-icon{background:#bd9064;color:#3b252a}
${S} .tier.featured::before{border-color:rgba(255,248,244,.28)}
${S} .blush-mood-grid{display:grid;grid-template-columns:minmax(250px,.52fr) minmax(0,1.48fr);gap:26px;align-items:center;padding-right:28px}
${S} .blush-mood-copy h2{max-width:390px}
${S} .blush-swatches{display:flex;gap:9px;margin:18px 0 14px}
${S} .blush-swatch{width:44px;height:44px;border-radius:50%;background:var(--sw);border:4px solid #fff8f4;box-shadow:0 0 0 1px rgba(74,41,49,.18),0 7px 14px rgba(74,41,49,.12)}
${S} .rail{grid-auto-columns:minmax(196px,41%);gap:14px;padding:4px 42px 16px 3px}
${S} .blush-mood-card{position:relative;padding:10px;background:linear-gradient(145deg,#fffaf7,#ecd8d0);border:1px solid rgba(74,41,49,.18);box-shadow:0 18px 34px rgba(74,41,49,.12)}
${S} .blush-mood-card .media{--ar:4/5;border-radius:2px}
${S} .blush-mood-card .media::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(59,37,42,.22))}
${S} .blush-mood-card .mood-swatch{position:absolute;right:17px;top:17px;width:40px;height:40px;border-radius:50%;background:var(--sw);border:5px solid #fff8f4;box-shadow:0 6px 16px rgba(59,37,42,.22)}
${S} .blush-mood-card .mood-copy{padding:11px 7px 4px}
${S} .blush-mood-card strong{font-family:var(--display);font-size:18px;font-weight:500;color:#3b252a}
${S} .blush-mood-card span{display:block;font-size:13.5px;color:#60484d;margin-top:3px;line-height:1.48}
${S} .blush-mood-card .credit{left:auto;right:16px;bottom:calc(29% + 8px);font-size:10px}
${S} .blush-testimonial{grid-template-columns:minmax(260px,.42fr) minmax(0,1fr);gap:clamp(34px,5vw,70px);position:relative}
${S} .blush-portrait-wrap{position:relative;padding:10px;background:linear-gradient(145deg,#fff8f4,#dcb9ad);border:1px solid rgba(74,41,49,.18);box-shadow:0 24px 46px rgba(74,41,49,.16);transform:rotate(-2deg)}
${S} .blush-portrait-wrap .media{--ar:3/4;border-radius:50% 50% 2px 2px}
${S} .blush-testimonial-avatar{display:grid;place-items:center;background:#4a2931;color:#fff8f4;font-family:var(--script);font-size:clamp(54px,7vw,88px);text-shadow:0 5px 20px rgba(74,41,49,.35);border:10px solid #fff8f4}
${S} .blush-testimonial .quote{font-family:var(--display);font-weight:400;font-size:clamp(28px,3.4vw,46px);line-height:1.55;color:#3b252a;max-width:760px}
${S} .blush-testimonial .quote::before{font-size:88px;margin-bottom:2px;color:#bd9064}
${S} .blush-testimonial .quote .script{display:block;font-size:.88em;margin-top:.15em}
${S} .blush-byline{margin-top:22px;padding-top:13px;border-top:1px solid rgba(74,41,49,.18);display:flex;gap:12px;align-items:center;font-size:13.5px;color:#60484d}
${S} .blush-byline strong{color:#4a2931;font-weight:600}
${S} .blush-seal{width:50px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;border:1px solid #bd9064;color:#8f4152;transform:rotate(7deg)}
${S} .blush-menu-scene{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(280px,.82fr);gap:clamp(28px,4.2vw,54px);align-items:center}
${S} .blush-menu-card{position:relative;padding:24px 30px 26px;background:
  radial-gradient(circle at 100% 0,rgba(189,144,100,.2),transparent 36%),
  linear-gradient(145deg,#fffaf7,#f1ded6);border:1px solid rgba(74,41,49,.2);box-shadow:0 22px 44px rgba(74,41,49,.13)}
${S} .blush-menu-card::before{content:"";position:absolute;inset:9px;border:1px solid rgba(189,144,100,.48);pointer-events:none}
${S} .blush-menu-head{text-align:center;position:relative;z-index:1;margin-bottom:12px}
${S} .blush-menu-head .script{font-size:34px;line-height:1;display:block}
${S} .blush-menu-head h3{font-size:19px;margin:3px 0 7px;text-transform:uppercase;letter-spacing:.15em}
${S} .blush-menu-head .rule{width:150px;margin:0 auto}
${S} .menu{gap:8px;position:relative;z-index:1}
${S} .menu .dish{font-size:18px}
${S} .menu .price{font-size:14px;color:#7d3345}
${S} .menu small{font-size:13.5px;line-height:1.45;color:#60484d}
${S} .menu .dots{border-bottom:1px dotted rgba(74,41,49,.42)}
${S} .blush-menu-visual{position:relative;min-height:390px}
${S} .blush-menu-visual .media{position:absolute;inset:4% 0 0 8%;border-radius:190px 190px 2px 2px;border:9px solid #fff8f4;box-shadow:0 24px 46px rgba(74,41,49,.18)}
${S} .blush-menu-visual::before{content:"à table";position:absolute;left:-8px;top:0;font-family:var(--script);font-size:38px;color:#8f4152;transform:rotate(-8deg);z-index:3}
${S} .blush-menu-visual .menu-note{position:absolute;right:-4px;bottom:4%;z-index:3;padding:14px 16px;background:#4a2931;color:#fff8f4;font-size:13.5px;line-height:1.5;max-width:200px;box-shadow:0 14px 24px rgba(74,41,49,.2)}
${S} .blush-closing{display:grid;grid-template-columns:minmax(0,.86fr) minmax(330px,.74fr);gap:clamp(30px,5vw,68px);align-items:center}
${S} .blush-closing .lead{max-width:540px}
${S} .blush-closing .rule{width:180px;margin:20px 0 16px}
${S} .blush-contact{display:grid;gap:9px;font-size:14px;color:#60484d}
${S} .blush-contact span{display:flex;align-items:center;gap:10px}
${S} .blush-contact .ph-icon{color:#8f4152}
${S} .blush-appointment{position:relative;padding:27px 28px;background:linear-gradient(145deg,#4a2931,#6f3747);color:#fff8f4;border:1px solid rgba(189,144,100,.75);box-shadow:0 28px 54px rgba(74,41,49,.28)}
${S} .blush-appointment::before{content:"";position:absolute;inset:9px;border:1px solid rgba(255,248,244,.26);pointer-events:none}
${S} .blush-appointment .script{font-size:40px;color:#f0d4c5;display:block;margin-bottom:6px}
${S} .blush-appointment h3{font-size:26px;color:#fff8f4;margin-bottom:16px}
${S} .blush-appointment .rule{background:rgba(255,248,244,.3)}
${S} .blush-appointment dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:18px 0 0;font-size:13.5px;line-height:1.52}
${S} .blush-appointment dt{color:#f2d9d2;letter-spacing:.05em}
${S} .blush-appointment dd{margin:0;color:#fff8f4}
${S} .blush-stamp{display:inline-flex;align-items:center;gap:8px;margin-top:20px;padding:7px 12px;border:1px solid rgba(255,248,244,.42);font-size:13.5px;letter-spacing:.08em;text-transform:uppercase}
@media(max-width:1000px){
  ${S} .blush-cover-grid,${S} .blush-day-grid,${S} .blush-mood-grid,${S} .blush-menu-scene,${S} .blush-closing{grid-template-columns:1fr}
  ${S} .blush-chapter{grid-template-columns:auto 1fr}
  ${S} .blush-chapter-photo{grid-column:2;width:min(300px,70%);justify-self:end}
  ${S} .blush-venue-panel{grid-template-columns:1fr}
  ${S} .blush-arch-scene{height:430px;margin-top:16px}
  ${S} .blush-day-visual,.blush-menu-visual{min-height:360px}
  ${S} .blush-menu-visual{min-height:315px}
  ${S} .blush-menu-visual .media{inset:4% 0 0 8%}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 22px;background:linear-gradient(180deg,#fbf2ed,#f0ded7);grid-template-rows:auto auto auto;align-content:start}
  html${S} .content{padding-bottom:20px!important}
  ${S} .slide::before{inset:10px}
  ${S} .slide::after{display:none}
  ${S} .header{height:auto;padding-bottom:9px}
  ${S} .blush-cover-grid{grid-template-columns:1fr!important;gap:10px}
  ${S} .blush-cover h1{font-size:clamp(34px,10vw,44px);line-height:1.3}
  ${S} .blush-cover .lead{margin-top:14px;font-size:16.5px}
  ${S} .blush-signature{margin-top:16px}
  ${S} .blush-cover .tagrow{margin-top:16px}
  ${S} .blush-arch-scene{height:338px;width:100%;margin:2px auto 0}
  ${S} .blush-arch-frame{width:92%}
  ${S} .blush-chapter{grid-template-columns:1fr!important;gap:18px;align-content:start}
  ${S} .blush-chapter .chapter-no{position:absolute;right:2px;top:4px;font-size:92px;line-height:.8;opacity:.36}
  ${S} .blush-chapter-copy{position:relative;z-index:1;padding-top:4px}
  ${S} .blush-chapter-photo{grid-column:auto;width:100%;margin-top:8px}
  ${S} .blush-venue-panel .media{height:320px}
  ${S} .blush-day-grid{grid-template-columns:1fr!important}
  ${S} .blush-day-visual{min-height:430px}
  ${S} .blush-pricing{grid-template-columns:1fr!important}
  ${S} .tier.featured{transform:none}
  ${S} .blush-mood-grid{grid-template-columns:1fr!important}
  ${S} .rail{grid-auto-columns:82%;padding-right:18px}
  ${S} .blush-cover .tagrow{display:none}
  ${S} .blush-testimonial{grid-template-columns:1fr!important}
  ${S} .blush-portrait-wrap{width:min(280px,80%);margin:0 auto}
  ${S} .blush-menu-scene{grid-template-columns:1fr!important}
  ${S} .blush-menu-visual{min-height:430px}
  ${S} .blush-closing{grid-template-columns:1fr!important}
}
@media print{${S} .slide{background:#f7eae4!important}.blush-arch-frame .media::after{display:none}}
/* Fix round 1: stronger plum fields, richer arches and florals, larger editorial type and fuller closing spreads. */
html${S}{--a1:#7e2f47;--a2:#3c1c27;--a3:#c29a6b;--bg0:#ecd8d1;--bg1:#fff8f3;--ink:#3a242a;--muted:#563d43;--line:rgba(74,41,49,.28);--slide-bg:#f6e9e3;--hdr-ink:#3a242a;--hdr-muted:#6e555b;--hdr-accent:#7d2e46}
${S} .slide{padding:37px 70px 24px;background:
  radial-gradient(circle at 92% 4%,rgba(194,154,107,.36) 0 8%,transparent 30%),
  radial-gradient(ellipse 52% 62% at 3% 82%,rgba(126,47,71,.18),transparent 66%),
  repeating-linear-gradient(0deg,rgba(74,41,49,.025) 0 1px,transparent 1px 7px),
  linear-gradient(118deg,#fff9f5 0%,#efdbd3 52%,#f7e9e2 100%)!important;color:#3a242a}
${S} .slide::before{inset:15px;border:1px solid rgba(164,104,86,.58);box-shadow:inset 0 0 0 4px rgba(255,250,246,.44),inset 0 0 0 5px rgba(126,47,71,.12),0 0 0 1px rgba(255,255,255,.5)}
${S} .slide::after{color:rgba(126,47,71,.07);-webkit-text-stroke:1px rgba(255,250,246,.22)}
${S} .header{border-bottom-color:rgba(74,41,49,.23)}
${S} .brand-text strong{font-size:17px;color:#321d22}
${S} .brand-text span,${S} .kicker{font-size:12.5px;color:#664c53}
${S} .kicker b{font-size:21px;color:#712c43}
${S} .footer{font-size:12.5px;color:#654c52;border-top-color:rgba(74,41,49,.22)}
${S} h1{font-size:clamp(48px,5.4vw,78px);line-height:1.23}
${S} h2{font-size:clamp(36px,3.9vw,54px);line-height:1.25;letter-spacing:.018em}
${S} h3{font-size:22px;line-height:1.4;color:#382329}
${S} p,${S} li{font-size:15.5px;line-height:1.62;color:#50363d}
${S} .lead{font-size:clamp(19px,1.75vw,22px);line-height:1.65;color:#482f36}
${S} .eyebrow{font-size:12.5px;letter-spacing:.22em;color:#7a2e46}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{background:
  radial-gradient(circle at 94% 6%,rgba(194,154,107,.2),transparent 26%),
  linear-gradient(145deg,rgba(255,251,248,.99),rgba(242,225,217,.96))!important;border-color:rgba(122,64,68,.25)!important;box-shadow:0 0 0 3px rgba(255,255,255,.34),0 20px 42px rgba(74,41,49,.10)!important}
${S} .tier.featured{background:linear-gradient(155deg,#4a2931,#6d3748)!important;border-color:#bd9064!important;box-shadow:0 26px 48px rgba(74,41,49,.24)!important}
${S} .tier.featured :is(h3,.price){color:#fff8f4!important}${S} .tier.featured :is(.tier-en,.price small,li){color:#f0d9cf!important}
${S} .blush-floral{position:absolute;z-index:0;width:210px;height:150px;color:#874158;opacity:.22;pointer-events:none;display:block}
${S} .blush-floral::before{content:"✽";position:absolute;left:12%;top:8%;font-size:54px;line-height:1;transform:rotate(-16deg)}
${S} .blush-floral::after{content:"❧";position:absolute;right:7%;bottom:6%;font-size:96px;line-height:.7;transform:rotate(18deg)}
${S} .blush-floral i{position:absolute;width:34px;height:34px;border:1px solid currentColor;border-radius:50% 50% 50% 0;transform:rotate(35deg)}
${S} .blush-floral i:nth-child(1){left:38%;top:22%}.blush-floral i:nth-child(2){left:58%;top:46%;transform:rotate(125deg)}.blush-floral i:nth-child(3){left:23%;top:58%;transform:rotate(-35deg)}
${S} .blush-arch-scene .blush-floral{width:168px;height:120px;left:-36px;bottom:8px;transform:rotate(-16deg);opacity:.42;z-index:2}
${S} .blush-chapter .blush-floral{width:190px;height:140px;right:-34px;top:-30px;transform:rotate(9deg);opacity:.20}
${S} .blush-day-visual .blush-floral{width:220px;height:158px;left:-20px;top:-18px;transform:rotate(-11deg);opacity:.16}
${S} .blush-menu-visual .blush-floral{width:250px;height:180px;left:-62px;top:-44px;transform:rotate(-12deg);opacity:.44;color:#e8c6b2;z-index:3}
${S} .blush-closing-wrap > .blush-floral{width:280px;height:200px;right:-70px;top:-38px;transform:rotate(12deg);opacity:.22;color:#e1b48e}
${S} .blush-arch-frame{padding:12px;background:linear-gradient(145deg,#fffaf6,#e7cfc3);border:1px solid rgba(118,51,65,.58);box-shadow:0 0 0 1px rgba(255,255,255,.9),0 0 0 9px rgba(255,248,244,.48),0 0 0 10px rgba(126,47,71,.24),0 34px 64px rgba(69,35,43,.24)}
${S} .blush-arch-frame::before{content:"";position:absolute;inset:20px;z-index:2;border:1px solid rgba(255,250,246,.76);border-radius:999px 999px 2px 2px;box-shadow:inset 0 0 0 5px rgba(89,43,53,.16);pointer-events:none}
${S} .blush-arch-frame .media{border-radius:999px 999px 2px 2px}
${S} .blush-arch-scene::after{bottom:10px}
${S} .blush-monogram{background:#7d3046;border-color:#fff8f3;color:#fff8f4;box-shadow:0 0 0 5px rgba(74,41,49,.32),0 18px 30px rgba(74,41,49,.24);text-shadow:0 1px 8px rgba(74,41,49,.38)}
${S} .blush-chapter-photo .media{border:10px solid rgba(255,250,246,.86);box-shadow:0 0 0 1px rgba(126,47,71,.32),0 0 0 8px rgba(194,154,107,.18),0 28px 52px rgba(69,35,43,.22)}
${S} .blush-chapter-copy p{font-size:16px}
${S} .blush-venue-note p,${S} .blush-mood-card span,${S} .menu small,${S} .blush-appointment dd,${S} .blush-contact span{font-size:15px;line-height:1.55}
${S} .blush-venue-meta{font-size:14px}
${S} .blush-day-grid .lead{font-size:19px}
${S} .timeline.vertical span{font-size:15px;line-height:1.45}
${S} .timeline.vertical strong{font-size:15.5px;line-height:1.4}
${S} .timeline time{font-size:16px}
${S} .tier ul{font-size:15.5px;line-height:1.58}
${S} .tier .price small{font-size:14px}
${S} .blush-mood-card strong{font-size:19px}
${S} .blush-mood-card .credit{font-size:10.5px}
${S} .blush-mood-copy p:not(.lead){font-size:15px!important;line-height:1.55!important;color:#443037!important}
${S} .menu .dish{font-size:19px}
${S} .menu .price{font-size:15px}
${S} .blush-day-visual{min-height:410px}
${S} .blush-day-visual .media{width:73%;height:76%;right:0;top:2%;border:9px solid #fff9f4;box-shadow:0 0 0 1px rgba(126,47,71,.3),0 0 0 8px rgba(194,154,107,.2),0 28px 48px rgba(74,41,49,.2)}
${S} .blush-day-detail{position:absolute;z-index:2;left:0;bottom:4%;width:48%;height:40%;margin:0;border:7px solid #fff9f4;border-radius:110px 110px 2px 2px;box-shadow:0 0 0 1px rgba(126,47,71,.25),0 18px 32px rgba(74,41,49,.2);transform:rotate(-3deg);--ar:auto;overflow:hidden;background:linear-gradient(150deg,#d5b1a6,#68404a)}
${S} .blush-day-detail img{width:100%;height:100%;object-fit:cover}
${S} .blush-day-visual > .media:first-of-type .credit{left:auto;right:12px;top:12px;bottom:auto;max-width:82%;background:rgba(59,37,42,.92);color:#fff8f4}
${S} .blush-day-detail .credit{left:8px;right:auto;top:auto;bottom:7px;max-width:88%;font-size:10.5px;line-height:1.3;padding:3px 6px;white-space:normal;overflow:visible;text-overflow:clip;background:rgba(59,37,42,.94);color:#fff8f4}
${S} .blush-day-note{left:25%;bottom:1%;width:47%;z-index:3;padding:18px 19px;background:linear-gradient(145deg,#fffaf6,#ead3c9);border:1px solid rgba(126,47,71,.25);box-shadow:0 0 0 3px rgba(255,255,255,.38),0 18px 30px rgba(74,41,49,.15)}
${S} .blush-day-note strong{font-size:20px}
${S} .blush-day-note span{font-size:14px}
${S} .blush-day-credits{display:block;margin-top:9px;padding-top:7px;border-top:1px solid rgba(74,41,49,.2);font-size:13.5px!important;line-height:1.42!important;color:#50353c!important}
${S} .blush-menu-scene{grid-template-columns:minmax(0,1.06fr) minmax(320px,.82fr);gap:clamp(30px,4.4vw,58px)}
${S} .blush-menu-card{padding:30px 32px 30px;box-shadow:0 0 0 4px rgba(255,255,255,.3),0 0 0 5px rgba(126,47,71,.18),0 30px 56px rgba(55,22,31,.24)}
${S} .blush-menu-head .script{font-size:38px}
${S} .blush-menu-head h3{font-size:20px}
${S} .menu{gap:10px}
${S} .blush-menu-visual{min-height:430px}
${S} .blush-menu-visual .media{inset:5% 0 0 6%;border:10px solid #fff9f4;box-shadow:0 0 0 1px rgba(126,47,71,.3),0 0 0 8px rgba(194,154,107,.2),0 30px 54px rgba(55,22,31,.2)}
${S} .blush-menu-visual::before{left:9px;top:4px;color:#fff3e8;text-shadow:0 2px 12px rgba(58,25,33,.4)}
${S} .menu-note{font-size:14px;line-height:1.55;max-width:220px}
${S} .slide.blush-rose{background:
  radial-gradient(circle at 87% 2%,rgba(238,206,163,.5),transparent 28%),
  radial-gradient(circle at 12% 87%,rgba(126,47,71,.4),transparent 42%),
  linear-gradient(140deg,#6e3548 0%,#955565 50%,#cf9b91 100%)!important;color:#fff9f5;--ink:#fff9f5;--bg1:#3d1825;--hdr-ink:#fff9f5;--hdr-muted:#f0d8cc;--hdr-accent:#ffe0bb}
${S} .slide.blush-rose::before{border-color:rgba(240,205,166,.72);box-shadow:inset 0 0 0 4px rgba(58,28,39,.2),inset 0 0 0 5px rgba(255,247,239,.15)}
${S} .slide.blush-rose::after{color:rgba(255,247,239,.08);-webkit-text-stroke:1px rgba(255,247,239,.11)}
${S} .blush-rose .brand-text{background:#4c2330;box-shadow:0 0 0 5px #4c2330;border-radius:2px}
${S} .blush-rose .blush-menu-visual .media .credit{top:16%;bottom:auto;left:50%;right:auto;transform:translateX(-50%);width:max-content;max-width:65%;text-align:center;white-space:normal;line-height:1.4;font-size:12px;background:#24151b!important;color:white!important}
${S} .blush-rose .header{border-bottom-color:rgba(255,247,239,.28)}
${S} .blush-rose .brand-text strong,${S} .blush-rose .brand-text span,${S} .blush-rose .kicker,${S} .blush-rose .footer{color:#fff9f5!important}
${S} .blush-rose .kicker b{color:#ffe0bb}
html${S} .slide.blush-rose .kicker{background:rgba(49,23,32,.84)!important;padding:5px 9px;border:1px solid rgba(255,247,239,.18);color:#fff9f5!important}
html${S} .slide.blush-rose .footer span{color:#fff9f5!important}
html${S} .slide.blush-rose .footer{background:rgba(41,18,27,.86)!important;border-radius:3px;box-shadow:0 0 0 7px rgba(41,18,27,.86);border-top-color:transparent!important}
${S} .blush-rose .footer{border-top-color:rgba(255,247,239,.25)}
${S} .blush-rose .mark{background:#ffdaca;color:#4c2230;border-color:#fff7ef}
${S} .slide.blush-plum{background:
  radial-gradient(circle at 93% 5%,rgba(220,174,121,.3),transparent 27%),
  radial-gradient(circle at 3% 88%,rgba(137,61,82,.34),transparent 43%),
  repeating-linear-gradient(0deg,rgba(255,247,239,.025) 0 1px,transparent 1px 8px),
  linear-gradient(140deg,#3a1c28 0%,#622d40 54%,#331923 100%)!important;color:#fff9f5;--ink:#fff9f5;--bg1:#1f0d14;--hdr-ink:#fff9f5;--hdr-muted:#f0d8cc;--hdr-accent:#ffd7b3}
${S} .slide.blush-plum::before{border-color:rgba(236,198,157,.72);box-shadow:inset 0 0 0 4px rgba(26,12,19,.34),inset 0 0 0 5px rgba(255,247,239,.12)}
${S} .slide.blush-plum::after{color:rgba(255,244,235,.075);-webkit-text-stroke:1px rgba(255,244,235,.1)}
${S} .blush-plum .header{border-bottom-color:rgba(255,247,239,.26)}
${S} .blush-plum .brand-text strong,${S} .blush-plum .brand-text span,${S} .blush-plum .kicker,${S} .blush-plum .footer{color:#fff9f5!important}
${S} .blush-plum .kicker b{color:#f3cba9}
html${S} .slide.blush-plum .kicker{background:rgba(38,17,25,.78)!important;padding:5px 9px;border:1px solid rgba(255,247,239,.16);color:#fff9f5!important}
html${S} .slide.blush-plum .footer span{color:#fff9f5!important}
html${S} .slide.blush-plum .footer{background:rgba(31,13,20,.88)!important;border-radius:3px;box-shadow:0 0 0 7px rgba(31,13,20,.88);border-top-color:transparent!important}
${S} .blush-plum .footer{border-top-color:rgba(255,247,239,.24)}
${S} .blush-plum .mark{background:#efcda8;color:#401e2a;border-color:#fff7ef}
${S} .blush-plum :is(h2,h3,.lead,p,li,.timeline strong,.timeline span,.blush-contact span,.blush-appointment h3){color:#fff9f5}
${S} .blush-plum .eyebrow{color:#f0c8a7}
${S} .blush-plum .script{color:#f3c9ac}
${S} .blush-plum .timeline.vertical::before{background:linear-gradient(#e1b18b,#f4dcc5)}
${S} .blush-plum .timeline.vertical li{border-bottom-color:rgba(255,247,239,.18)}
${S} .blush-plum .timeline.vertical li::before{background:#5d2b3c;border-color:#f1c7a4;box-shadow:0 0 0 5px rgba(241,199,164,.14)}
${S} .blush-plum .timeline time{color:#f0c6a4}
${S} .blush-plum .timeline strong{color:#fff9f5}
${S} .blush-plum .timeline span{color:#f2ded5}
${S} .blush-plum .blush-day-detail{border-color:#fff6ef;box-shadow:0 0 0 1px rgba(255,247,239,.35),0 20px 36px rgba(20,9,14,.3)}
${S} .blush-plum .blush-day-note{background:linear-gradient(145deg,#fff9f3,#ead1c6)!important;border-color:#d3a37e!important;box-shadow:0 0 0 3px rgba(255,255,255,.18),0 20px 36px rgba(20,9,14,.28)!important}
${S} .blush-plum .blush-day-note strong{color:#321d24!important}
${S} .blush-plum .blush-day-note span{color:#50353c!important}
${S} .blush-plum .blush-day-note .ph-icon{color:#7b3046}
${S} .blush-plum .blush-appointment{background:linear-gradient(145deg,#fff8f1,#e8cec4);border-color:#e0b28a;box-shadow:0 0 0 4px rgba(255,247,239,.1),0 30px 56px rgba(17,8,13,.35)}
${S} .blush-plum .blush-appointment :is(h3,.script){color:#46242f!important}
${S} .blush-plum .blush-appointment dt{color:#5b303c}
${S} .blush-plum .blush-appointment dd{color:#4d3037!important}
${S} .blush-plum .blush-appointment .rule{background:rgba(109,55,67,.28)}
${S} .blush-plum .blush-appointment .rule::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent)}
${S} .blush-plum .blush-stamp{border-color:rgba(95,48,61,.4);color:#5a303b}
${S} .blush-closing-wrap{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:18px;align-content:stretch;position:relative}
${S} .blush-closing{min-height:0}
${S} .blush-closing h2{font-size:clamp(38px,4.3vw,58px)}
${S} .blush-closing .lead{font-size:19px;max-width:560px}
${S} .blush-closing-process{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;border-top:1px solid rgba(240,205,166,.42);padding-top:14px}
${S} .blush-process-step{display:flex;align-items:center;gap:11px;padding:10px 13px;background:rgba(255,249,244,.075);border:1px solid rgba(240,205,166,.28);min-height:64px}
${S} .blush-process-step .ph-icon{width:28px;height:28px;color:#f0c7a2;flex:none}
${S} .blush-process-step b{display:block;font-family:var(--display);font-size:16px;line-height:1.3;color:#fff9f5;font-weight:500}
${S} .blush-process-step span{display:block;font-size:13.5px;line-height:1.4;color:#edd6cc}
@media(max-width:1000px){
  ${S} .blush-day-detail{width:54%}
  ${S} .blush-closing-process{grid-template-columns:1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 22px!important;background:radial-gradient(circle at 92% 0%,rgba(194,154,107,.28),transparent 32%),linear-gradient(180deg,#fff9f5,#eddbd4)!important}
  ${S} .slide.blush-plum{background:radial-gradient(circle at 90% 0%,rgba(220,174,121,.26),transparent 32%),linear-gradient(155deg,#3a1c28,#622d40 60%,#331923)!important}
  ${S} .slide.blush-rose{background:radial-gradient(circle at 86% 2%,rgba(238,206,163,.4),transparent 30%),linear-gradient(145deg,#6e3548,#955565 55%,#c89289)!important}
  ${S} .slide.active .blush-cover-grid{gap:6px}${S} .slide.active .blush-cover-copy{padding:0}${S} .slide.active .blush-cover .lead{margin-top:10px}${S} .slide.active .blush-signature{margin-top:12px}${S} .slide.active .blush-cover-grid .blush-arch-scene{height:316px;margin-top:14px}
  ${S} .blush-day-visual{min-height:500px}
  ${S} .blush-day-visual .media{width:84%;height:66%}
  ${S} .blush-day-detail{width:64%;height:34%;bottom:7%}
  ${S} .blush-day-note{left:18%;bottom:0;width:62%}
  ${S} .blush-menu-visual{min-height:470px}
  ${S} .blush-closing-process{grid-template-columns:1fr!important}
  ${S} .blush-floral{opacity:.14!important}
}

@media(min-width:721px) and (max-width:1099px){
  html${S} .slide.active .blush-cover-grid .blush-arch-scene{height:470px;max-width:490px;margin:22px auto 0}
}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Wedding atelier", "Proposal")}
  <div class="content blush-cover-grid">
    <div class="blush-cover-copy">
      <div class="eyebrow" data-animate>A quiet kind of grandeur</div>
      <h1 data-words>wedding ที่เหมือน<br><span class="script">ความทรงจำส่วนตัว</span></h1>
      <p class="lead" data-animate>สำหรับคู่รักที่อยากให้งานสะท้อนเรื่องราวของตนเอง และให้แขกรู้สึกเป็นส่วนหนึ่ง</p>
      <div class="rule" data-animate></div>
      <div class="blush-signature" data-animate>${icon("flower-lotus")} <span>วางแผนเฉพาะบุคคล · จำกัด 8 งานต่อปี</span></div>
      <div class="tagrow" data-animate><span class="tag">Private estate</span><span class="tag">Fine dining</span><span class="tag">Floral direction</span></div>
    </div>
    <div class="blush-arch-scene" data-animate>
      <div class="blush-arch-frame">
        <figure class="media arch" data-zoom>
          <img src="https://pd.w.org/2026/11/4126afdd985415455.88088500-1536x2048.jpg" alt="ซุ้มแต่งงานประดับผ้าสีขาวและดอกไม้กลางสวน" loading="eager" decoding="async">
          <figcaption class="credit">ภาพ: KevinMena / WordPress Photos (CC0 1.0)</figcaption>
        </figure>
      </div>
      ${floral}
      <div class="blush-monogram" aria-hidden="true">AL</div>
    </div>
  </div>
  ${foot("Atelier Lavande · Proposal for a private celebration", "01")}
</section>

<section class="slide">
  ${head("02", "Love story", "Chapter one")}
  <div class="content blush-chapter">
    <div class="chapter-no" data-animate aria-hidden="true">01</div>
    <div class="blush-chapter-copy">
      <div class="eyebrow" data-animate>จุดเริ่มต้น</div>
      <h2 data-words>เรื่องราวเริ่มจาก<br>บทสนทนาที่จริงใจ</h2>
      <p class="lead" data-animate>เราเริ่มจากสิ่งที่คุณสองคนชอบ ไม่ใช่แบบงานสำเร็จรูป จากนั้นจึงเลือกสถานที่และแสงให้ตรงกับความทรงจำที่อยากสร้าง</p>
      <div class="rule" data-animate></div>
      <p data-animate style="font-size:15px;margin-top:12px;color:#50393f">ทุกงานเริ่มด้วยการนั่งคุย 90 นาที และส่ง mood direction ฉบับเดียวที่ทีมใช้ทำงานร่วมกัน</p>
    </div>
    <div class="media tall blush-chapter-photo blush-monogram-photo" role="img" aria-label="อักษรย่อของคู่รักตัวอย่าง" data-animate>AL</div>
    ${floral}
  </div>
  ${foot("Love story · บทแรกของแผนงาน", "02")}
</section>

<section class="slide">
  ${head("03", "Venues", "Three settings")}
  <div class="content">
    <div class="eyebrow" data-animate>Choose the atmosphere</div>
    <h2 data-animate>สถานที่ที่เลือกได้<br>ตามอารมณ์ของเรื่อง</h2>
    <div class="tabs blush-venue-tabs" data-animate>
      <div role="tablist" aria-label="เลือกบรรยากาศสถานที่">
        <button role="tab" id="bl-t1" aria-controls="bl-p1" aria-selected="true">สวนตะวันตก</button>
        <button role="tab" id="bl-t2" aria-controls="bl-p2">เรือนกระจก</button>
        <button role="tab" id="bl-t3" aria-controls="bl-p3">โต๊ะดินเนอร์</button>
      </div>
      <div role="tabpanel" id="bl-p1" aria-labelledby="bl-t1" class="blush-venue-panel">
        <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg/1280px-Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg" alt="ทางเดินสวนของสถานที่จัดงานแต่งโทนอบอุ่น" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg" target="_blank" rel="noopener">ภาพ: Riversdale Estate / Wikimedia (CC BY 2.0)</a></figcaption></figure>
        <div class="blush-venue-note"><div class="eyebrow">Garden ceremony</div><h3>งานกลางสวน<br>ที่แสงบ่ายเป็นพระเอก</h3><p>พิธีสั้นที่รายล้อมด้วยภูมิทัศน์ของสถานที่ ตามด้วย reception ใต้ pergola และไฟราวสวย ๆ ยามค่ำ</p><div class="blush-venue-meta"><span>${icon("sun")} ช่วงที่เหมาะ: 16:00–20:00</span><span>${icon("users")} 80–140 แขก</span></div></div>
      </div>
      <div role="tabpanel" id="bl-p2" aria-labelledby="bl-t2" class="blush-venue-panel" hidden>
        <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Rose_hydrangea_calla_wedding_bouquet.jpg/1280px-Rose_hydrangea_calla_wedding_bouquet.jpg" alt="ช่อดอกกุหลาบและไฮเดรนเยียสำหรับงานแต่ง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Rose_hydrangea_calla_wedding_bouquet.jpg" target="_blank" rel="noopener">ภาพ: Jina Lee / Wikimedia (CC BY-SA 3.0)</a></figcaption></figure>
        <div class="blush-venue-note"><div class="eyebrow">Glasshouse</div><h3>เรือนกระจก<br>ที่ดอกไม้เป็นสถาปัตยกรรม</h3><p>เหมาะกับงานที่อยากได้บรรยากาศสว่าง โปร่ง และเป็นส่วนตัว พร้อมเส้นสายของดอกไม้ที่จัดวางเหมือนงานศิลปะ</p><div class="blush-venue-meta"><span>${icon("flower-lotus")} Floral installation</span><span>${icon("moon-stars")} Evening candlelight</span></div></div>
      </div>
      <div role="tabpanel" id="bl-p3" aria-labelledby="bl-t3" class="blush-venue-panel" hidden>
        <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Wedding_table_set_%2828922718921%29.jpg/1280px-Wedding_table_set_%2828922718921%29.jpg" alt="โต๊ะดินเนอร์งานแต่งที่จัดจานและดอกไม้อย่างประณีต" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: freestocks.org / Wikimedia (CC0 1.0)</figcaption></figure>
        <div class="blush-venue-note"><div class="eyebrow">Dinner table</div><h3>โต๊ะยาว<br>ที่ทุกคนยังคุยกันได้</h3><p>ออกแบบที่นั่งให้บทสนทนาไหลลื่น พร้อม menu card และการจัดจานที่เรียบหรูโดยไม่ทำให้โต๊ะดูแน่นเกินไป</p><div class="blush-venue-meta"><span>${icon("wine")} Wine pairing</span><span>${icon("calendar-heart")} Custom table styling</span></div></div>
      </div>
    </div>
  </div>
  ${foot("Venue directions · เลือกแท็บเพื่อดูแต่ละบรรยากาศ", "03")}
</section>

<section class="slide blush-plum">
  ${head("04", "Day of", "A gentle rhythm")}
  <div class="content blush-day-grid">
    <div>
      <div class="eyebrow" data-animate>Day-of timeline</div>
      <h2 data-animate>หนึ่งวัน<br>ที่ทุกจังหวะมีที่ว่าง</h2>
      <p class="lead" data-animate>เราเว้นเวลาให้การรอคอย การพูดคุย และแสงธรรมชาติ ไม่ใช่ตารางที่แน่นจนไม่มีที่ให้หายใจ</p>
      <ol class="timeline vertical" data-animate>
        <li><time>15:00</time><strong>Welcome &amp; scent bar</strong><span>แขกมาถึงพร้อมเครื่องดื่มและกลิ่นประจำงาน</span></li>
        <li><time>16:20</time><strong>Ceremony</strong><span>พิธีสั้น 20 นาทีที่โฟกัสคำสัญญา</span></li>
        <li><time>17:10</time><strong>Golden-hour portraits</strong><span>เก็บภาพคู่รักในแสงนุ่มก่อนพระอาทิตย์ตก</span></li>
        <li><time>18:30</time><strong>Dinner &amp; speeches</strong><span>ดินเนอร์ 5 คอร์ส พร้อมคำอวยพรจากคนสำคัญ</span></li>
        <li><time>21:00</time><strong>Dance &amp; farewell</strong><span>ปิดคืนด้วยเพลงโปรดและของขวัญเล็ก ๆ</span></li>
      </ol>
    </div>
    <div class="blush-day-visual" data-animate>
      ${floral}
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Rose_hydrangea_calla_wedding_bouquet.jpg/1280px-Rose_hydrangea_calla_wedding_bouquet.jpg" alt="ช่อดอกไม้เจ้าสาวโทนชมพูอ่อน" loading="lazy" decoding="async"></figure>
      <figure class="media blush-day-detail" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg/1280px-Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg" alt="ทางเดินในสวนของสถานที่จัดงานยามบ่าย" loading="lazy" decoding="async"></figure>
      <div class="blush-day-note">${icon("sparkle")}<strong>Light first</strong><span>ทุกช่วงเวลาออกแบบจากแสงจริงของสถานที่</span><small class="blush-day-credits">ภาพ: <a href="https://commons.wikimedia.org/wiki/File:Rose_hydrangea_calla_wedding_bouquet.jpg" target="_blank" rel="noopener">Jina Lee / Wikimedia (CC BY-SA 3.0)</a> · <a href="https://commons.wikimedia.org/wiki/File:Riversdale_Estate_garden_urns_and_pathway_with_38ha_vineyard_beyond_2016.jpg" target="_blank" rel="noopener">Riversdale Estate / Wikimedia (CC BY 2.0)</a></small></div>
    </div>
  </div>
  ${foot("Day-of timeline · แผนเวลาที่ออกแบบจากประสบการณ์จริง", "04")}
</section>

<section class="slide">
  ${head("05", "Collection", "Packages")}
  <div class="content">
    <div class="eyebrow" data-animate>Three ways to begin</div>
    <h2 data-animate>เลือกจุดเริ่มต้น<br>ที่เหมาะกับเรื่องของคุณ</h2>
    <div class="pricing blush-pricing" data-animate>
      <div class="tier">
        <div class="tier-icon">${icon("heart")}</div><span class="tier-en">la promesse</span><h3>Intimate</h3>
        <div class="price">฿180k <small>starting</small></div>
        <ul><li>วางแนวคิดและ mood direction</li><li>พิธีและดินเนอร์สำหรับ 60 แขก</li><li>ประสานงานวันงาน 8 ชั่วโมง</li></ul>
      </div>
      <div class="tier featured">
        <div class="tier-icon">${icon("flower-lotus")}</div><span class="tier-en">la signature</span><h3>Signature</h3>
        <div class="price">฿320k <small>starting</small></div>
        <ul><li>Creative direction ทั้งงาน</li><li>Floral และ table styling</li><li>ทีมประสานงานวันงาน 12 ชั่วโมง</li><li>Menu tasting สำหรับ 4 ท่าน</li></ul>
      </div>
      <div class="tier">
        <div class="tier-icon">${icon("sparkle")}</div><span class="tier-en">le grand jour</span><h3>Full atelier</h3>
        <div class="price">฿520k <small>starting</small></div>
        <ul><li>ออกแบบงาน 360°</li><li>Lighting และ sound direction</li><li>Guest experience และ transportation</li><li>ทีมดูแลตลอดวัน</li></ul>
      </div>
    </div>
  </div>
  ${foot("Collection · ราคาเป็นตัวอย่างสำหรับแม่แบบ", "05")}
</section>

<section class="slide">
  ${head("06", "Moodboard", "Materials & light")}
  <div class="content blush-mood-grid">
    <div class="blush-mood-copy">
      <div class="eyebrow" data-animate>Material study</div>
      <h2 data-animate>สีที่อยู่กับ<br>แสงได้ทั้งวัน</h2>
      <p class="lead" data-animate>จานสีของงานไม่ได้เลือกจากกระดาษ แต่เลือกจากวิธีที่ผ้า ดอกไม้ และแสงเปลี่ยนสีเมื่อเวลาผ่านไป</p>
      <div class="blush-swatches" data-animate aria-label="สีหลักของ moodboard">
        <span class="blush-swatch" style="--sw:#a95c6e"></span><span class="blush-swatch" style="--sw:#e5c7b8"></span><span class="blush-swatch" style="--sw:#bd9064"></span><span class="blush-swatch" style="--sw:#6a4a43"></span>
      </div>
      <div class="rule" data-animate></div>
      <p data-animate style="font-size:13.5px;margin-top:12px;color:#755d62">ลากการ์ดด้านขวาเพื่อดูวัสดุ และเลือกภาพเพื่อเปิดรายละเอียด</p>
    </div>
    <div class="rail" data-animate aria-label="คลังแรงบันดาลใจงานแต่ง">
      <article class="blush-mood-card"><span class="mood-swatch" style="--sw:#bd9064"></span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Bunratty_Castle_Hotel_-_Table_Setting_for_Wedding_Reception_Dinner_-_geograph.org.uk_-_3779894.jpg/1280px-Bunratty_Castle_Hotel_-_Table_Setting_for_Wedding_Reception_Dinner_-_geograph.org.uk_-_3779894.jpg" alt="โต๊ะจัดเลี้ยงงานแต่งที่จัดวางอย่างประณีต" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/w/index.php?curid=122824622" target="_blank" rel="noopener">ภาพ: Joseph Mischyshyn / Wikimedia (CC BY-SA 2.0)</a></figcaption></figure><div class="mood-copy"><strong>Ivory linen</strong><span>ผ้าลินินธรรมชาติ · แสงนุ่ม · งานเย็บมือ</span></div></article>
      <article class="blush-mood-card"><span class="mood-swatch" style="--sw:#b57583"></span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Beach_Wedding_Bouquet.jpg/1280px-Beach_Wedding_Bouquet.jpg" alt="ช่อดอกไม้เจ้าสาวโทนอบอุ่นสำหรับงานริมทะเล" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/w/index.php?curid=89574706" target="_blank" rel="noopener">ภาพ: Simple Maui Wedding / Wikimedia (CC BY 2.5)</a></figcaption></figure><div class="mood-copy"><strong>Garden roses</strong><span>กลีบหนานุ่ม · กลิ่นอ่อน · ตัดกับใบไม้สีเข้ม</span></div></article>
      <article class="blush-mood-card"><span class="mood-swatch" style="--sw:#8f4152"></span><figure class="media" data-zoom><img src="https://pd.w.org/2026/11/4126afdd985415455.88088500-1536x2048.jpg" alt="ซุ้มงานแต่งสีขาวกลางสวน" loading="lazy" decoding="async"><figcaption class="credit">KevinMena / WordPress Photos (CC0 1.0)</figcaption></figure><div class="mood-copy"><strong>Soft architecture</strong><span>ซุ้มสูง · เส้นโค้ง · กรอบภาพที่เรียบง่าย</span></div></article>
      <article class="blush-mood-card"><span class="mood-swatch" style="--sw:#6a4a43"></span><figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/The_Garden_at_Rivervale_Barn_wedding_venue_-_geograph.org.uk_-_4405017.jpg/1280px-The_Garden_at_Rivervale_Barn_wedding_venue_-_geograph.org.uk_-_4405017.jpg" alt="สวนของสถานที่จัดงานแต่งในแสงบ่าย" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/w/index.php?curid=128605333" target="_blank" rel="noopener">ภาพ: Len Williams / Wikimedia (CC BY-SA 2.0)</a></figcaption></figure><div class="mood-copy"><strong>Late-afternoon green</strong><span>สีเขียวธรรมชาติ · เงายาว · แสงทองก่อนค่ำ</span></div></article>
    </div>
  </div>
  ${foot("Moodboard · เลื่อนการ์ดหรือเลือกภาพเพื่อดูใกล้ขึ้น", "06")}
</section>

<section class="slide">
  ${head("07", "Words", "A note from the couple")}
  <div class="content testimonial blush-testimonial">
    <div class="blush-portrait-wrap" data-animate>
      <div class="media circle blush-testimonial-avatar" role="img" aria-label="อักษรย่อของคู่รักตัวอย่าง">AL</div>
    </div>
    <div>
      <blockquote class="quote" data-words>“เราไม่ได้อยากได้งานที่ใหญ่ที่สุด<br>แต่อยากได้งานที่ทุกคนรู้ว่า<br><span class="script">นี่คือเรื่องของเรา</span>”</blockquote>
      <div class="blush-byline" data-animate><div class="blush-seal">${icon("heart")}</div><span><strong>คำกล่าวตัวอย่างสำหรับแม่แบบ</strong><br>คู่รักเจ้าของงาน · กรุงเทพฯ</span></div>
    </div>
  </div>
  ${foot("Words · บันทึกความประทับใจจากคู่รัก", "07")}
</section>

<section class="slide blush-rose">
  ${head("08", "Dinner", "The table")}
  <div class="content blush-menu-scene">
    <div class="blush-menu-card" data-animate>
      <div class="blush-menu-head"><span class="script">Le jardin</span><h3>Dinner menu</h3><div class="rule"></div></div>
      <ul class="menu">
        <li><span class="dish">Amuse-bouche</span><span class="dots"></span><span class="price">1</span><small>คาเวียร์ มันฝรั่ง และครีมสมุนไพร</small></li>
        <li><span class="dish">Heirloom tomato</span><span class="dots"></span><span class="price">2</span><small>มะเขือเทศหลากสี น้ำมันใบโหระพา และเกลือสมุนไพร</small></li>
        <li><span class="dish">River fish</span><span class="dots"></span><span class="price">3</span><small>ปลาแม่น้ำย่าง ซอสเบอร์บลังก์ และผักย่าง</small></li>
        <li><span class="dish">Garden dessert</span><span class="dots"></span><span class="price">4</span><small>พาร์เฟต์ดอกไม้กินได้ ครีมวานิลลา และผลไม้ตามฤดู</small></li>
      </ul>
    </div>
    <div class="blush-menu-visual" data-animate>
      ${floral}
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Wedding_table_set_%2828922718921%29.jpg/1280px-Wedding_table_set_%2828922718921%29.jpg" alt="โต๊ะอาหารมื้อค่ำที่จัดวางสำหรับงานแต่ง" loading="lazy" decoding="async"><figcaption class="credit">ภาพ: freestocks.org / Wikimedia (CC0 1.0)</figcaption></figure>
      <div class="menu-note">เมนูตัวอย่าง<br>ปรับตามฤดูกาลและข้อจำกัดด้านอาหารของแขก</div>
    </div>
  </div>
  ${foot("Dinner menu · รายการอาหารค่ำในวันงาน", "08")}
</section>

<section class="slide blush-plum">
  ${head("09", "Appointment", "Begin quietly")}
  <div class="content blush-closing-wrap">
    ${floral}
    <div class="blush-closing">
      <div>
        <div class="eyebrow" data-animate>Private consultation</div>
        <h2 data-words>นัดคุยกัน<br><span class="script">ในวันที่คุณพร้อม</span></h2>
        <p class="lead" data-animate>เราจะฟังเรื่องราวของคุณก่อน แล้วค่อยพูดถึงรายละเอียด ไม่มีการนำเสนอแบบขายของ และไม่มีคำตอบที่ต้องรีบ</p>
        <div class="rule" data-animate></div>
        <div class="blush-contact" data-animate><span>${icon("map-pin")} สตูดิโอส่วนตัว · สาทร กรุงเทพฯ</span><span>${icon("envelope-simple")} hello@atelier-lavande.example</span><span>${icon("phone")} 02 000 0000</span></div>
      </div>
      <div class="blush-appointment" data-animate>
        <span class="script">merci</span><h3>จองช่วงเวลาที่เหมาะกับคุณ</h3>
        <div class="rule"></div>
        <dl><dt>ช่วงเวลา</dt><dd>อังคาร–เสาร์ · 10:00–17:00</dd><dt>รูปแบบ</dt><dd>In-person หรือ video call</dd><dt>ระยะเวลา</dt><dd>90 นาที</dd><dt>จำนวนงาน</dt><dd>8 งานต่อปี</dd></dl>
        <span class="blush-stamp">${icon("seal-check")} By appointment only</span>
      </div>
    </div>
    <div class="blush-closing-process" data-animate>
      <div class="blush-process-step">${icon("chat-circle-dots")}<div><b>ฟังเรื่องราว</b><span>เริ่มจากบทสนทนาที่จริงใจ</span></div></div>
      <div class="blush-process-step">${icon("flower-lotus")}<div><b>ออกแบบร่วมกัน</b><span>เลือกสถานที่ แสง และรายละเอียด</span></div></div>
      <div class="blush-process-step">${icon("seal-check")}<div><b>ดูแลวันงาน</b><span>ทีมเดียวอยู่กับคุณตลอดวัน</span></div></div>
    </div>
  </div>
  ${foot("Atelier Lavande · ขอบคุณที่ให้เราได้ฟังเรื่องราวของคุณ", "09")}
</section>
`,
};
