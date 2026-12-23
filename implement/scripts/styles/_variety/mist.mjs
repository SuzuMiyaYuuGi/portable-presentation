// Gradient Mist upgrade: a light, investable SaaS pitch built around orbiting data, glass-framed evidence,
// and a product console that can be explored. Catalog identity is preserved: Plus Jakarta Sans + Anuphan,
// cool white field, blue signal, blush accent, hairline geometry and restrained regular icons.
const S = '[data-style="mist"]';
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>คลาวด์ไลน์ · ตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · Investor pitch 2026</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;

export default {
  id: "mist",
  extends: true,
  category: "product",
  register: "corporate",
  transition: "fade",
  routing: {
    useWhen: "A SaaS startup, product-led business, or early-stage company needs an investor pitch that feels light, precise, and fundable",
    fonts: "Plus Jakarta Sans EN · Anuphan TH",
    grammar: "cool atmospheric field, orbital gradient halos, hairline glass frames, one luminous product console, generous whitespace, soft blue-to-blush signals",
    avoid: "flat white slides, rainbow gradients, gradient headline text, generic three-card pitches, heavy glassmorphism or decorative charts without a business point",
  },
  credits: "ภาพ: Startup Stock Photos / Rawpixel (CC0 1.0) ผ่าน Openverse",
  css: String.raw`
html${S}{--a1:#365df5;--a2:#101828;--a3:#ff7fa7;--grad:linear-gradient(90deg,#365df5,#6c8bff 62%,#ff8fb2);--bg0:#edf3fb;--bg1:#f9fbff;--ink:#101828;--muted:#475467;--line:rgba(0,0,0,.13);--glass:rgba(255,255,255,.88);--soft:#e8eef9;--on-a1:#fff;--slide-bg:#eff5fd;--media-r:24px;--person-r:50%;
  --th-ink:#fff;--sans:"Plus Jakarta Sans","Anuphan","Leelawadee UI",Tahoma,sans-serif;--display:"Plus Jakarta Sans","Anuphan","Leelawadee UI",sans-serif}
${S} .bg{background:
  radial-gradient(circle at 86% 8%,rgba(255,127,167,.30),transparent 24%),
  radial-gradient(circle at 8% 76%,rgba(54,93,245,.22),transparent 34%),
  linear-gradient(145deg,#f8fbff 0%,#e9f0fb 54%,#f7ecf4 100%)}
${S} .bg::before{inset:-22vh -12vw auto auto;width:58vw;height:58vw;background:conic-gradient(from 212deg,transparent 0 44%,rgba(54,93,245,.16) 52%,transparent 64%);filter:none;border-radius:50%;opacity:1;animation:mistOrbit 30s linear infinite}
${S} .bg::after{inset:auto auto -28vh -8vw;width:56vw;height:44vh;background:radial-gradient(closest-side,rgba(255,127,167,.28),transparent);filter:none;opacity:.9;mask-image:none}
html${S} body:not(:has(.slide.active:first-child)) .bg::before{opacity:.54}
html${S} body:not(:has(.slide.active:first-child)) .bg::after{opacity:.58}
@keyframes mistOrbit{to{transform:rotate(1turn)}}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 60px 22px;isolation:isolate}
${S} .slide::before{content:"";inset:12px;height:auto;background:
  linear-gradient(135deg,rgba(255,255,255,.58),rgba(255,255,255,.16) 54%,rgba(255,255,255,.44)),
  linear-gradient(180deg,rgba(54,93,245,.035),transparent 62%);
  border:1px solid rgba(255,255,255,.86);border-radius:28px;box-shadow:inset 0 1px 0 rgba(255,255,255,.92),0 26px 80px rgba(0,0,0,.08);opacity:1}
${S} .slide::after{top:42%;right:22px;bottom:auto;font-size:210px;color:transparent;-webkit-text-stroke:1px rgba(54,93,245,.09)}
${S} .header{height:58px;padding:8px 14px 8px 10px;border:1px solid rgba(255,255,255,.9);border-radius:20px;background:linear-gradient(90deg,rgba(255,255,255,.88),rgba(255,255,255,.58));box-shadow:0 10px 30px rgba(0,0,0,.06)}
${S} .mark{width:40px;height:40px;background:#253f9c;color:#fff;border:0;box-shadow:0 8px 18px rgba(0,0,0,.18)}
${S} .brand-text strong{font-size:14px;letter-spacing:-.01em}
${S} .brand-text span{text-transform:none;letter-spacing:.02em;font-size:12px}
${S} .kicker{text-transform:none;letter-spacing:.03em;font-size:12.5px}
${S} .footer{margin:7px 12px 0;padding-top:8px;border-top:1px solid rgba(0,0,0,.11);font-size:12.5px}
html${S} .content{padding:16px 16px 4px}
${S} h1,${S} h2{font-weight:600;letter-spacing:-.045em;color:#101828}
${S} h1{font-size:clamp(48px,6.4vw,92px);line-height:1.16}
${S} h2{font-size:clamp(31px,3.9vw,53px);line-height:1.22;margin-bottom:14px}
${S} h3{font-weight:600}
${S} .lead{max-width:780px;margin-top:14px;font-size:clamp(16px,1.55vw,20px);line-height:1.68;color:#344054}
${S} .eyebrow{font-size:12.5px;font-weight:700;letter-spacing:.16em;color:#2846bd;-webkit-text-fill-color:currentColor;background:none}
${S} .eyebrow::before{width:26px;height:1px;background:#365df5}
${S} .card,${S} .era,${S} .flow-step,${S} .tier,${S} .mini-table{box-sizing:border-box}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{border:1px solid rgba(54,93,245,.14);background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(243,247,255,.90));box-shadow:0 18px 44px rgba(0,0,0,.09),inset 0 1px 0 #fff;backdrop-filter:none}
${S} .card::before{content:"";position:absolute;inset:0 auto auto 0;width:52px;height:3px;background:var(--grad);border-radius:999px}
${S} .card{position:relative}
${S} .pill,${S} .tag{border-color:rgba(54,93,245,.18);background:rgba(255,255,255,.78);color:#22345c;backdrop-filter:none}
${S} .big-number,${S} .spot-num,${S} .banner .num{background:none;color:#365df5;-webkit-text-fill-color:currentColor;font-weight:600}
${S} .big-number{font-size:clamp(42px,4.6vw,66px);letter-spacing:-.06em}
${S} .mini-table{background:rgba(255,255,255,.92);border:1px solid rgba(54,93,245,.15);box-shadow:0 18px 48px rgba(0,0,0,.08);backdrop-filter:none}
${S} .mini-table th{background:#101828;color:#fff;text-transform:none;letter-spacing:.02em;padding:11px 14px}
${S} .mini-table td{padding:10px 14px}
${S} .tier.featured{background:linear-gradient(155deg,#101828,#17316d 60%,#3150c8);border-color:rgba(255,255,255,.18);box-shadow:0 24px 56px rgba(0,0,0,.22)}
${S} .tier.featured :is(h3,.price,li,small,.tag){color:#fff}
${S} .tier.featured .price small{color:#fff;font-size:12px;line-height:1.4}
${S} .tier .price small{font-size:12px;line-height:1.4}
${S} .tier .price{color:#101828;font-size:clamp(30px,3.2vw,46px)}
${S} .fill{background:linear-gradient(90deg,#365df5,#6c8bff)}
${S} .bar:nth-child(2n) .fill{background:linear-gradient(90deg,#ff7fa7,#ffa4bf)}
${S} .ring{background:conic-gradient(var(--rc,var(--a1)) calc(var(--p,0)*1%),#dfe7f6 0);box-shadow:inset 0 0 0 1px rgba(54,93,245,.10),0 14px 28px rgba(0,0,0,.10)}
${S} .ring::before{background:#f7faff}
${S} .rail>*{scroll-snap-align:start}
${S} .slide.active [data-animate]{animation-name:mistLift;animation-duration:.78s}
${S} .slide.active [data-words] .w{animation-name:mistWord;animation-duration:.9s}
@keyframes mistLift{from{opacity:0;transform:translateY(18px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
@keyframes mistWord{from{opacity:0;transform:translateY(.32em);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
/* poster hero */
${S} .mist-poster{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(320px,.72fr);gap:clamp(30px,5vw,72px);align-items:center;min-height:0}
${S} .mist-poster h1{max-width:780px}
${S} .mist-poster .lead{max-width:650px}
${S} .mist-kpis{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
${S} .mist-kpis span{padding:8px 12px;border-radius:999px;border:1px solid rgba(54,93,245,.17);background:rgba(255,255,255,.70);font-size:13.5px;color:#344054}
${S} .mist-sigil{position:relative;aspect-ratio:1/1.06;min-height:360px;border-radius:32px;background:
  radial-gradient(circle at 66% 27%,rgba(255,255,255,.46),transparent 12%),
  radial-gradient(circle at 42% 52%,rgba(255,127,167,.42),transparent 32%),
  linear-gradient(155deg,#14245a,#365df5 56%,#8fa7ff 100%);
  box-shadow:0 30px 70px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.6)}
${S} .mist-sigil::before{content:"";position:absolute;inset:7%;border:1px solid rgba(255,255,255,.26);border-radius:50%;transform:rotate(-18deg) scaleY(.62);box-shadow:0 0 0 22px rgba(255,255,255,.03),0 0 0 52px rgba(255,255,255,.025)}
${S} .mist-sigil::after{content:"CLEAR SIGNAL";position:absolute;right:16px;bottom:24px;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 14px;border:1px solid rgba(255,255,255,.28);background:rgba(7,18,50,.82);color:#eaf0ff;font-size:11px;letter-spacing:.18em;border-radius:999px;white-space:nowrap}
${S} .mist-orbit{position:absolute;inset:18%;border-radius:50%;border:1px dashed rgba(255,255,255,.36);animation:mistSpin 19s linear infinite}
${S} .mist-orbit::before,${S} .mist-orbit::after{content:"";position:absolute;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(255,255,255,.13)}
${S} .mist-orbit::before{left:8%;top:16%}${S} .mist-orbit::after{right:-5px;top:52%;background:#ffc4d6}
@keyframes mistSpin{to{transform:rotate(1turn)}}
${S} .mist-score{position:absolute;left:9%;top:14%;width:54%;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.92);box-shadow:0 16px 38px rgba(0,0,0,.25)}
${S} .mist-score .lbl{font-size:11px;letter-spacing:.14em;color:#475467}${S} .mist-score b{display:block;margin-top:4px;font-size:27px;color:#101828}${S} .mist-score small{font-size:12.5px;color:#475467}
${S} .mist-score.two{left:auto;right:6%;top:42%;bottom:auto;width:46%}
${S} .mist-score.three{left:10%;top:69%;bottom:auto;width:48%;background:rgba(0,0,0,.82);color:#fff;border:1px solid rgba(255,255,255,.18)}
${S} .mist-score.three b,${S} .mist-score.three small{color:#fff}
/* problem */
${S} .mist-problem{align-items:center}
${S} .mist-photo-frame{position:relative;padding:9px;border:1px solid rgba(255,255,255,.94);border-radius:28px;background:linear-gradient(145deg,rgba(255,255,255,.88),rgba(215,225,246,.62));box-shadow:0 28px 70px rgba(0,0,0,.18)}
${S} .mist-photo-frame .media{height:min(48vh,390px);--ar:auto;border-radius:21px}
${S} .mist-photo-frame::before{content:"";position:absolute;inset:auto -16px -18px auto;width:55%;height:38%;border-radius:22px;background:linear-gradient(145deg,rgba(54,93,245,.22),rgba(255,127,167,.25));z-index:-1;filter:none}
${S} .mist-photo-note{position:absolute;left:-22px;bottom:36px;width:208px;padding:16px 18px;border-radius:18px;background:#101828;color:#fff;box-shadow:0 20px 44px rgba(0,0,0,.25)}
${S} .mist-photo-note b{display:block;font-size:34px;line-height:1.2}${S} .mist-photo-note small{display:block;margin-top:5px;font-size:13.5px;line-height:1.5;color:#f2f4f7}
${S} .mist-check{list-style:none;padding:0;margin:18px 0 0;display:grid;gap:10px}
${S} .mist-check li{display:grid;grid-template-columns:32px 1fr;gap:11px;align-items:start;font-size:15px;line-height:1.55;color:#344054}
${S} .mist-check .ph-icon{width:30px;height:30px;padding:6px;border-radius:10px;background:#e9efff;color:#365df5;border:1px solid rgba(54,93,245,.13)}
/* solution console */
${S} .mist-solution{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)}${S} .mist-solution>div:first-child>p:last-of-type{color:#101828;font-size:15px!important;font-weight:600}
${S} .mist-console-wrap{position:relative;padding:12px;border-radius:30px;background:linear-gradient(140deg,rgba(0,0,0,.96),rgba(35,57,107,.96));box-shadow:0 30px 72px rgba(0,0,0,.28)}
${S} .mist-console-wrap::before{content:"";position:absolute;width:130px;height:130px;right:-22px;top:-24px;border-radius:50%;background:radial-gradient(circle,rgba(255,127,167,.75),transparent 68%);z-index:-1}
${S} .mist-console{background:#f8faff;border-radius:20px;border:1px solid rgba(255,255,255,.72);overflow:hidden;transform-style:preserve-3d;padding:4px;box-sizing:border-box}
${S} .tabs [role=tablist]{margin:0 0 10px;gap:5px}
${S} .tabs [role=tab]{padding:7px 11px;font-size:13.5px;border-radius:8px;color:#d9e2ff;border-color:rgba(255,255,255,.17);background:rgba(255,255,255,.07)}
${S} .tabs [role=tab][aria-selected=true]{background:#ff8fb2;color:#101828;border-color:#ff8fb2}
${S} .mist-console-bar{height:34px;display:flex;align-items:center;gap:5px;padding:4px 10px;background:#eef3ff;border-bottom:1px solid rgba(0,0,0,.08)}
${S} .mist-console-bar i{width:6px;height:6px;border-radius:50%;background:#aebde0}${S} .mist-console-bar i:nth-child(2){background:#9fd4e8}${S} .mist-console-bar i:nth-child(3){background:#ffb4c9}
${S} .mist-console-bar span{margin-left:auto;font-size:10px;color:#344054;letter-spacing:.05em}
${S} .mist-console-grid{display:grid;grid-template-columns:88px 1fr;min-height:238px}
${S} .mist-console-side{padding:12px 9px;background:#101828;color:#cdd8f8;display:flex;flex-direction:column;gap:8px}
${S} .mist-console-side b{font-size:11px;letter-spacing:.1em;color:#fff}${S} .mist-console-side span{padding:6px 7px;border-radius:7px;font-size:10px;background:rgba(255,255,255,.06)}${S} .mist-console-side span:first-of-type{background:#365df5;color:#fff}
${S} .mist-console-main{padding:12px}
${S} .mist-console-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:9px}
${S} .mist-console-head b{font-size:14px}${S} .mist-console-head span{font-size:10px;color:#5f6b7c}
${S} .mist-mini-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
${S} .mist-mini-stats div{padding:8px;border:1px solid rgba(54,93,245,.12);border-radius:9px;background:#fff}${S} .mist-mini-stats small{display:block;font-size:10px;color:#5f6b7c}${S} .mist-mini-stats strong{font-size:15px;color:#101828}
${S} .mist-mini-chart{height:91px;margin-top:8px;border:1px solid rgba(54,93,245,.10);border-radius:10px;background:linear-gradient(180deg,#fff,#f2f6ff);position:relative;padding:9px 8px}
${S} .mist-mini-chart svg{width:100%;height:100%;overflow:visible}${S} .mist-mini-chart .line{stroke:#365df5;stroke-width:2.5}${S} .mist-mini-chart .area{fill:rgba(54,93,245,.12)}
${S} .mist-console-note{margin-top:8px;display:flex;gap:7px;align-items:center;font-size:10px;color:#475467}${S} .mist-console-note::before{content:"";width:8px;height:8px;border-radius:50%;background:#ff8fb2}
/* traction */
${S} .mist-traction{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:34px;align-items:center}
${S} .mist-traction-chart{position:relative;padding:18px 20px 10px;border-radius:28px;border:1px solid rgba(54,93,245,.16);background:linear-gradient(155deg,rgba(255,255,255,.98),rgba(235,242,255,.92));box-shadow:0 26px 70px rgba(0,0,0,.12)}
${S} .mist-traction-chart .chart{height:min(44vh,330px);min-height:230px}
${S} .mist-traction-chart .chart .line{stroke:#365df5;stroke-width:4}
${S} .mist-traction-chart .chart .area{fill:rgba(54,93,245,.14)}
${S} .mist-traction-chart .dot{fill:#ff7fa7;stroke:#fff;stroke-width:4}
${S} .mist-axis{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;font-size:13.5px;color:#101828;margin-top:2px}
${S} .mist-growth{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}${S} .mist-growth span{padding:8px 11px;border-radius:10px;background:#fff;border:1px solid rgba(54,93,245,.14);font-size:13.5px;font-weight:600;color:#2846bd}
/* market */
${S} .mist-market-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:6px}
${S} .mist-market-card{position:relative;padding:18px 18px 16px;border-radius:24px;border:1px solid rgba(54,93,245,.14);background:linear-gradient(155deg,rgba(255,255,255,.97),rgba(238,244,255,.88));box-shadow:0 18px 42px rgba(0,0,0,.09)}
${S} .mist-market-card:nth-child(2){background:linear-gradient(155deg,#16295f,#2848b8);color:#fff;border-color:transparent;transform:translateY(-8px)}
${S} .mist-market-card:nth-child(2) :is(h3,p,.stat-label,.ring-label){color:#eef3ff}
${S} .mist-market-card .ring{width:124px}
${S} .mist-market-card:nth-child(2) .ring{--rc:#ff8fb2;background:conic-gradient(#ff8fb2 calc(var(--p,0)*1%),rgba(255,255,255,.20) 0)}${S} .mist-market-card:nth-child(2) .ring::before{background:#1b3e9b}
${S} .mist-market-card .ring span{font-size:19px}${S} .mist-market-card .ring-label{font-size:13.5px;color:#344054}
${S} .mist-market-value{font-size:31px;font-weight:600;letter-spacing:-.04em;margin-top:8px}
${S} .mist-market-card p{font-size:15px;line-height:1.52;margin-top:6px}
${S} .mist-market-bottom{display:flex;gap:10px;align-items:center;margin-top:16px;padding:12px 15px;border-radius:15px;background:rgba(255,255,255,.72);border:1px solid rgba(54,93,245,.13);font-size:13.5px;color:#344054}
/* pricing */
${S} .mist-pricing{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}
${S} .mist-pricing .tier{border-radius:24px;padding:20px 20px 18px}
${S} .mist-pricing .tier .tag{margin-bottom:4px;font-size:13.5px}${S} .mist-pricing .tier .price small{font-size:13.5px}
${S} .mist-pricing .tier ul{padding-left:18px;font-size:15px;line-height:1.55}
${S} .mist-pricing .tier li{margin:4px 0}
${S} .mist-pricing .tier.featured{transform:translateY(-10px)}${S} .mist-pricing .tier.featured .tag{background:#ffb4c9;border-color:#ffb4c9;color:#101828}
${S} .mist-price-note{margin-top:16px;font-size:15px;color:#344054}
/* competition */
${S} .mist-compare{display:grid;grid-template-columns:minmax(0,.42fr) minmax(0,1fr);gap:28px;align-items:center}
${S} .mist-compare-copy .lead{font-size:16px}
${S} .mist-compare .mini-table td{font-size:15px}${S} .mist-compare .mini-table td:first-child{font-weight:600;color:#101828}${S} .mist-checkmark{font-size:14px}
${S} .mist-checkmark{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fff;color:#2446c7;font-size:15px;font-weight:800}
${S} .mist-cross{color:#344054;font-weight:800}
${S} .mist-verdict{display:flex;gap:10px;align-items:center;margin-top:12px;font-size:13.5px;color:#344054}${S} .mist-verdict b{color:#2846bd}
/* team */
${S} .mist-team{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:34px;align-items:center}
${S} .mist-team .team{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
${S} .mist-team .person{flex-direction:row;align-items:center;padding:12px;border:1px solid rgba(54,93,245,.13);border-radius:18px;background:rgba(255,255,255,.76);box-shadow:0 14px 34px rgba(0,0,0,.07)}
${S} .mist-team .person .avatar{width:68px;min-width:68px;font-size:20px;background:#dae5ff;color:#273c8d;border:1px solid rgba(54,93,245,.14)}
${S} .mist-team .person strong{font-size:14.5px}${S} .mist-team .person span{font-size:13.5px}
${S} .mist-team-note{margin-top:16px;padding:13px 15px;border-left:3px solid #ff8fb2;background:rgba(255,255,255,.72);font-size:13.5px;line-height:1.58;color:#344054}
/* funds */
${S} .mist-funds{display:grid;grid-template-columns:minmax(0,.58fr) minmax(0,1fr);gap:34px;align-items:center}
${S} .mist-funds-total{position:relative;padding:26px;border-radius:28px;background:linear-gradient(155deg,#101828,#1a336f 65%,#2848b8);color:#fff;box-shadow:0 24px 56px rgba(0,0,0,.22)}
${S} .mist-funds-total .big-number{color:#fff;font-size:clamp(52px,7vw,84px);line-height:1.16}${S} .mist-funds-total p{color:#eef3ff;font-size:15px;line-height:1.58}
${S} .mist-funds-total::after{content:"";position:absolute;right:18px;top:18px;width:70px;height:70px;border:1px solid rgba(255,255,255,.22);border-radius:50%;box-shadow:0 0 0 12px rgba(255,255,255,.035)}
${S} .mist-funds .card{padding:18px 20px;border-radius:24px}
${S} .mist-funds .bar{grid-template-columns:150px 1fr 54px;gap:12px}
${S} .mist-funds .track{height:11px}${S} .mist-funds .bar label{font-size:14px;color:#344054}${S} .mist-funds .bar strong{font-size:13.5px;color:#344054}
/* ask */
${S} .mist-ask{display:grid;grid-template-columns:minmax(0,.94fr) minmax(0,1.06fr);gap:24px;align-items:center}${S} .mist-ask h2{font-size:clamp(30px,3.3vw,45px);margin-bottom:8px}${S} .mist-ask .lead{font-size:15px;line-height:1.54;margin-top:8px}
${S} .mist-ask-list{display:grid;gap:7px;margin-top:13px}${S} .mist-ask-list>div>div{min-width:0}
${S} .mist-ask-list>div{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:start;padding:7px 9px;border:1px solid rgba(54,93,245,.13);border-radius:14px;background:rgba(255,255,255,.74)}
${S} .mist-ask-list b{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#fff;color:#2446c7;font-size:15px}
${S} .mist-ask-list strong{display:block;font-size:13.5px}${S} .mist-ask-list span{display:block;font-size:13.5px;color:#344054;line-height:1.42}
${S} .mist-memo{position:relative;padding:24px;border-radius:30px;background:linear-gradient(145deg,#fff,rgba(238,244,255,.94));border:1px solid rgba(54,93,245,.16);box-shadow:0 30px 75px rgba(0,0,0,.16)}
${S} .mist-memo::after{content:"SEED / SERIES A";position:absolute;right:18px;top:18px;padding:7px 10px;border-radius:999px;background:#101828;color:#fff;font-size:10px;letter-spacing:.13em}
${S} .mist-memo h3{font-size:15px;color:#344054;margin-bottom:4px}${S} .mist-memo .big-number{color:#101828;font-size:54px}${S} .mist-memo p{font-size:15px;line-height:1.52;margin-top:8px}
${S} .mist-contact{display:grid;gap:5px;margin-top:12px;padding-top:10px;border-top:1px solid rgba(54,93,245,.14);font-size:13.5px;color:#344054}
@media(max-width:1000px){
  ${S} .mist-poster,${S} .mist-solution,${S} .mist-traction,${S} .mist-compare,${S} .mist-team,${S} .mist-funds,${S} .mist-ask{grid-template-columns:1fr}
  ${S} .mist-sigil{min-height:300px;max-width:560px;margin:0 auto}
  ${S} .mist-solution .mist-console-wrap{max-width:650px}${S} .mist-solution{margin-top:4px}
  ${S} .mist-market-grid{grid-template-columns:1fr 1fr}
  ${S} .mist-market-card:nth-child(2){transform:none}
  ${S} .mist-pricing{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:20px 16px 18px}
  ${S} .slide::before{inset:6px;border-radius:20px}
  ${S} .header{height:auto;padding:8px 10px;border-radius:14px}
  html${S} .content{padding:16px 8px 4px}
  ${S} .footer{margin:8px 4px 0}
  ${S} .mist-poster{display:flex;gap:16px!important}
  ${S} .mist-poster h1{font-size:42px;line-height:1.12;letter-spacing:-.04em}
  ${S} .mist-poster .lead{font-size:15px;line-height:1.52;margin-top:8px}
  ${S} .mist-kpis{margin-top:10px;gap:6px}
  ${S} .mist-sigil{display:flex;flex-direction:column;gap:7px;height:auto;min-height:0;aspect-ratio:auto;width:100%;margin-top:4px;padding:12px;overflow:hidden}
  ${S} .mist-orbit{inset:8%;opacity:.5}
  ${S} .mist-score,${S} .mist-score.two,${S} .mist-score.three{position:relative;left:auto;right:auto;top:auto;bottom:auto;width:100%;padding:7px 9px;border-radius:12px;box-shadow:none}
  ${S} .mist-score b{font-size:18px;line-height:1.15}
  ${S} .mist-score small{font-size:9.5px;line-height:1.3}
  ${S} .mist-score .lbl{font-size:9px;line-height:1.3}
  ${S} .mist-photo-frame .media{height:110px}${S} .mist-photo-frame::before{display:none}${S} .mist-problem .lead{font-size:15px;line-height:1.52;margin-top:6px}${S} .mist-problem{gap:0!important}${S} .mist-photo-note{padding:10px 13px}${S} .mist-check{gap:2px;margin-top:4px}${S} .mist-check li{font-size:15px;line-height:1.46}
  ${S} .mist-photo-note{position:relative;left:auto;bottom:auto;width:100%;margin-top:10px}
  ${S} .mist-market-grid,${S} .mist-pricing,${S} .mist-team .team{grid-template-columns:1fr!important}
  ${S} .mist-traction-chart .chart{min-height:220px;height:auto}
  ${S} .mist-pricing .tier.featured{transform:none}
  ${S} .mist-compare .mini-table{min-width:640px}
}
@media print{${S} .bg::before,${S} .mist-orbit{animation:none}${S} .slide::before{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Investor pitch", "Seed / Series A")}
  <div class="content mist-poster">
    <div>
      <h1 data-words><span class="nobr">ข้อมูล</span>ที่ชัด<br>คือข้อได้เปรียบ</h1>
      <p class="lead" data-animate>คลาวด์ไลน์รวมสัญญาณจาก CRM การเงิน และทีมบริการไว้ในภาพเดียว เพื่อให้ทุกการตัดสินใจมีบริบทครบก่อนลงมือ</p>
      <div class="mist-kpis" data-animate><span>SaaS · B2B</span><span>ประเทศไทย</span><span>ระดมทุน ฿45 ล้าน</span></div>
    </div>
    <div class="mist-sigil" data-animate aria-hidden="true">
      <div class="mist-orbit"></div>
      <div class="mist-score"><span class="lbl">TIME TO INSIGHT</span><b>12 นาที</b><small>จากข้อมูลดิบถึงข้อสรุปที่ทีมใช้ร่วมกัน</small></div>
      <div class="mist-score two"><span class="lbl">WEEKLY ADOPTION</span><b>92%</b><small>หลังใช้งานครบ 30 วัน</small></div>
      <div class="mist-score three"><span class="lbl">SIGNAL COVERAGE</span><b>14 แหล่ง</b><small>ในพื้นที่ทำงานเดียว</small></div>
    </div>
  </div>
  ${foot("คลาวด์ไลน์ · Investor deck 2026", "01")}
</section>

<section class="slide">
  ${head("02", "ปัญหา", "ต้นทุนของข้อมูลที่กระจัดกระจาย")}
  <div class="content l-split wide mist-problem">
    <div>
      <div class="eyebrow" data-animate>The daily bottleneck</div>
      <h2 data-animate>ข้อมูลมีทุกที่<br>แต่คำตอบยังอยู่คนละทีม</h2>
      <p class="lead" data-animate>ทีมปฏิบัติการต้องเปิด 5 หน้าต่างข้อมูล ก่อนตอบคำถามลูกค้าหนึ่งครั้ง</p>
      <p class="lead" data-animate style="margin-top:6px">ต้นทุนจริงจึงไม่ใช่ซอฟต์แวร์ แต่คือเวลาที่ตัดสินใจช้า</p>
      <ul class="mist-check">
        <li data-animate><span class="ph-icon" data-phosphor-icon="path" data-phosphor-weight="regular" aria-hidden="true"></span><span>ข้อมูลลูกค้าและยอดขายอยู่คนละระบบ ทำให้ไม่เห็นผลกระทบปลายทาง</span></li>
        <li data-animate><span class="ph-icon" data-phosphor-icon="arrows-left-right" data-phosphor-weight="regular" aria-hidden="true"></span><span>ทีมต้องประชุมซ้ำเพื่อกระทบยอดตัวเลขก่อนตัดสินใจ</span></li>
        <li data-animate><span class="ph-icon" data-phosphor-icon="chart-line-up" data-phosphor-weight="regular" aria-hidden="true"></span><span>ผู้บริหารเห็น KPI ช้าเกินกว่าจะแก้เกมระหว่างไตรมาส</span></li>
      </ul>
    </div>
    <div class="mist-photo-frame" data-animate>
      <figure class="media kb" data-zoom>
        <img src="https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJzdGFydHVwc3RvY2swMDAxNS1pbWFnZS1rd3lzamtwdi5qcGc.jpg" alt="ทีมรุ่นใหม่ประชุมร่วมกันในออฟฟิศ" loading="eager" decoding="async">
        <figcaption class="credit">ภาพ: Startup Stock Photos / Rawpixel (CC0 1.0)</figcaption>
      </figure>
      <div class="mist-photo-note"><b>38%</b><small>ของทีมนำร่องรอข้อมูลนานกว่า 1 วันต่อคำถาม (ผลทดสอบภายในตัวอย่าง 84 ทีม)</small></div>
    </div>
  </div>
  ${foot("ปัญหา · ข้อมูลไม่ได้ขาด แต่ขาดการเชื่อมกัน", "02")}
</section>

<section class="slide">
  ${head("03", "ผลิตภัณฑ์", "หนึ่งหน้าจอสำหรับการตัดสินใจ")}
  <div class="content l-split mist-solution">
    <div>
      <div class="eyebrow" data-animate>The product</div>
      <h2 data-animate>หนึ่งหน้าจอ<br>พาทีมไปถึงคำตอบ</h2>
      <p class="lead" data-animate>เลือกมุมมองตามงานจริง ตั้งแต่หาลูกค้าใหม่ ขยายบัญชีเดิม ไปจนถึงรักษาการเติบโต โดยไม่ต้องรอ report จากอีกทีม</p>
      <div class="mist-growth" data-animate><span>เชื่อมข้อมูล 14 แหล่ง</span><span>ตั้งค่าภายใน 1 วัน</span><span>ใช้งานได้ทั้งทีม</span></div>
      <p data-animate style="font-size:13.5px;color:#101828;font-weight:600;margin-top:14px">แดชบอร์ดตัวอย่าง · การเติบโตสามมุมมอง</p>
    </div>
    <div class="mist-console-wrap" data-tilt="8" data-animate>
      <div class="tabs">
        <div role="tablist" aria-label="เลือกมุมมองผลิตภัณฑ์">
          <button role="tab" id="mist-t1" aria-controls="mist-p1" aria-selected="true">Acquire</button>
          <button role="tab" id="mist-t2" aria-controls="mist-p2">Expand</button>
          <button role="tab" id="mist-t3" aria-controls="mist-p3">Retain</button>
        </div>
        <div role="tabpanel" id="mist-p1" aria-labelledby="mist-t1">
          <div class="mist-console" aria-hidden="true">
            <div class="mist-console-bar"><i></i><i></i><i></i><span>cloudline / pipeline health</span></div>
            <div class="mist-console-grid">
              <div class="mist-console-side"><b>CLOUDLINE</b><span>Overview</span><span>Pipeline</span><span>Signals</span><span>Teams</span></div>
              <div class="mist-console-main">
                <div class="mist-console-head"><b>โอกาสที่ควรโฟกัส</b><span>อัปเดต 2 นาทีที่แล้ว</span></div>
                <div class="mist-mini-stats"><div><small>QUALIFIED</small><strong>146</strong></div><div><small>WIN RATE</small><strong>31%</strong></div><div><small>NEXT 30D</small><strong>฿8.4 ล้าน</strong></div></div>
                <div class="mist-mini-chart"><svg viewBox="0 0 300 72" aria-hidden="true"><path class="area" d="M0 60C28 54 44 58 68 43S107 38 132 30s35 6 57-10 39 4 63-8 37-4 48-9V72H0z"></path><path class="line" pathLength="1" d="M0 60C28 54 44 58 68 43S107 38 132 30s35 6 57-10 39 4 63-8 37-4 48-9"></path></svg></div>
                <div class="mist-console-note">สัญญาณเสี่ยงต่ำ · ทีมขาย 6 คนพร้อมลงมือ</div>
              </div>
            </div>
          </div>
        </div>
        <div role="tabpanel" id="mist-p2" aria-labelledby="mist-t2" hidden>
          <div class="mist-console" aria-hidden="true">
            <div class="mist-console-bar"><i></i><i></i><i></i><span>cloudline / account expansion</span></div>
            <div class="mist-console-grid">
              <div class="mist-console-side"><b>CLOUDLINE</b><span>Overview</span><span>Accounts</span><span>Signals</span><span>Teams</span></div>
              <div class="mist-console-main">
                <div class="mist-console-head"><b>บัญชีที่พร้อมขยาย</b><span>จัดลำดับจากพฤติกรรมใช้งาน</span></div>
                <div class="mist-mini-stats"><div><small>EXPANSION</small><strong>64</strong></div><div><small>NRR</small><strong>118%</strong></div><div><small>UPSIDE</small><strong>฿3.1 ล้าน</strong></div></div>
                <div class="mist-mini-chart"><svg viewBox="0 0 300 72" aria-hidden="true"><path class="area" d="M0 61C25 53 46 55 70 40s34 2 58-12 45 8 65-6 42 4 62-9 31-5 45-11V72H0z"></path><path class="line" pathLength="1" d="M0 61C25 53 46 55 70 40s34 2 58-12 45 8 65-6 42 4 62-9 31-5 45-11"></path></svg></div>
                <div class="mist-console-note">ทีม Customer Success เห็นสัญญาณก่อนต่ออายุ 45 วัน</div>
              </div>
            </div>
          </div>
        </div>
        <div role="tabpanel" id="mist-p3" aria-labelledby="mist-t3" hidden>
          <div class="mist-console" aria-hidden="true">
            <div class="mist-console-bar"><i></i><i></i><i></i><span>cloudline / retention pulse</span></div>
            <div class="mist-console-grid">
              <div class="mist-console-side"><b>CLOUDLINE</b><span>Overview</span><span>Retention</span><span>Signals</span><span>Teams</span></div>
              <div class="mist-console-main">
                <div class="mist-console-head"><b>สุขภาพลูกค้าปัจจุบัน</b><span>อัปเดตทุก 15 นาที</span></div>
                <div class="mist-mini-stats"><div><small>HEALTHY</small><strong>89%</strong></div><div><small>AT RISK</small><strong>11</strong></div><div><small>SAVED</small><strong>฿2.7 ล้าน</strong></div></div>
                <div class="mist-mini-chart"><svg viewBox="0 0 300 72" aria-hidden="true"><path class="area" d="M0 62C28 50 43 55 66 49s35-18 55-8 35 14 57-2 41-5 61-18 38 2 61-13V72H0z"></path><path class="line" pathLength="1" d="M0 62C28 50 43 55 66 49s35-18 55-8 35 14 57-2 41-5 61-18 38 2 61-13"></path></svg></div>
                <div class="mist-console-note">แจ้งเตือนเฉพาะบัญชีที่ต้องลงมือ ไม่มี noise</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  ${foot("ผลิตภัณฑ์ · Acquire / Expand / Retain", "03")}
</section>

<section class="slide">
  ${head("04", "Traction", "การเติบโตที่วัดได้")}
  <div class="content mist-traction">
    <div>
      <div class="eyebrow" data-animate>18 months of signal</div>
      <h2 data-animate>การเติบโต<br>จากทีมที่กลับมาใช้ทุกสัปดาห์</h2>
      <p class="lead" data-animate>ARR เพิ่มจาก ฿1.8 ล้าน เป็น ฿8.6 ล้าน ขณะที่ gross retention อยู่ที่ 94% และทีมใช้งานมากกว่า 5 วันต่อสัปดาห์</p>
      <div class="mist-growth" data-animate><span>ARR 4.8×</span><span>40 ทีม</span><span>NRR 118%</span></div>
    </div>
    <div class="mist-traction-chart" data-animate>
      <div class="eyebrow">ARR growth · ล้านบาท</div>
      <svg class="chart" viewBox="0 0 620 285" role="img" aria-label="กราฟ ARR เพิ่มจาก ฿1.8 ล้าน เป็น ฿8.6 ล้านใน 18 เดือน">
        <path class="area" d="M30 236C78 224 111 213 154 205S226 184 274 170 343 148 391 123 482 84 590 52V266H30z"></path>
        <path class="line" pathLength="1" d="M30 236C78 224 111 213 154 205S226 184 274 170 343 148 391 123 482 84 590 52"></path>
        <circle class="dot" cx="30" cy="236" r="5"></circle><circle class="dot" cx="274" cy="170" r="5"></circle><circle class="dot" cx="590" cy="52" r="6"></circle>
      </svg>
      <div class="mist-axis"><span>M1</span><span>M4</span><span>M7</span><span>M10</span><span>M13</span><span>M18</span></div>
    </div>
  </div>
  ${foot("Traction · ตัวเลขฉบับตัวอย่างสำหรับ investor narrative", "04")}
</section>

<section class="slide">
  ${head("05", "Market", "ตลาดที่เลือกได้และชนะได้")}
  <div class="content">
    <div class="eyebrow" data-animate>Market map</div>
    <h2 data-animate>ตลาดรวมใหญ่พอ<br>และเราโฟกัสจุดที่ชนะได้</h2>
    <div class="mist-market-grid">
      <div class="mist-market-card" data-animate>
        <div class="ring" data-ring="82"><span><b data-count="82">82</b>%</span></div>
        <div class="ring-label">TAM · ทีม B2B ในเอเชียตะวันออกเฉียงใต้</div>
        <div class="mist-market-value">฿18.4 พันล้าน</div>
        <p>ทีมที่มีข้อมูลหลายระบบและต้องตัดสินใจร่วมกันทุกสัปดาห์</p>
      </div>
      <div class="mist-market-card" data-animate>
        <div class="ring" data-ring="48"><span><b data-count="48">48</b>%</span></div>
        <div class="ring-label">SAM · SaaS และบริการดิจิทัล</div>
        <div class="mist-market-value">฿3.2 พันล้าน</div>
        <p>ธุรกิจที่พร้อมจ่ายเพื่อลดรอบตัดสินใจและเพิ่มรายได้ต่อบัญชี</p>
      </div>
      <div class="mist-market-card" data-animate>
        <div class="ring" data-ring="21"><span><b data-count="21">21</b>%</span></div>
        <div class="ring-label">SOM · 250 ทีมใน 36 เดือน</div>
        <div class="mist-market-value">฿420 ล้าน</div>
        <p>เป้าหมายส่วนแบ่งที่เข้าถึงได้ด้วยช่องทางขายปัจจุบัน</p>
      </div>
    </div>
    <div class="mist-market-bottom" data-animate><span class="ph-icon" data-phosphor-icon="sparkle" data-phosphor-weight="regular" aria-hidden="true"></span><span>โฟกัสเริ่มต้น: ทีมรายได้ 20–200 คน ที่ใช้ CRM และ BI อยู่แล้ว แต่ยังขาดชั้นตัดสินใจที่ใช้งานร่วมกัน</span></div>
  </div>
  ${foot("Market · TAM / SAM / SOM", "05")}
</section>

<section class="slide">
  ${head("06", "Business model", "รายได้โตตามคุณค่าที่ทีมได้รับ")}
  <div class="content">
    <div class="eyebrow" data-animate>Pricing architecture</div>
    <h2 data-animate>โมเดลรายได้ที่โต<br>ตามการใช้งานจริง</h2>
    <div class="pricing mist-pricing">
      <div class="tier" data-animate><span class="tag">START</span><h3>Team</h3><div class="price">฿12,900<small>/เดือน</small></div><ul><li>สูงสุด 15 ผู้ใช้</li><li>4 data sources</li><li>dashboard 5 ชุด</li><li>อีเมลซัพพอร์ต</li></ul></div>
      <div class="tier featured" data-animate><span class="tag">GROWTH ENGINE</span><h3>Scale</h3><div class="price">฿34,900<small>/เดือน</small></div><ul><li>สูงสุด 60 ผู้ใช้</li><li>12 data sources</li><li>dashboard ไม่จำกัด</li><li>success plan รายไตรมาส</li></ul></div>
      <div class="tier" data-animate><span class="tag">MULTI-TEAM</span><h3>Enterprise</h3><div class="price">ตามขอบเขต</div><ul><li>ผู้ใช้ไม่จำกัด</li><li>SSO และ audit log</li><li>data residency</li><li>ทีม implementation</li></ul></div>
    </div>
    <p class="mist-price-note" data-animate>ราคาตัวอย่างสำหรับเด็ค · รายได้หลัก 78% มาจากแพ็กเกจ Scale และ Enterprise</p>
  </div>
  ${foot("Business model · land, expand, retain", "06")}
</section>

<section class="slide">
  ${head("07", "Competition", "ตำแหน่งที่เราเลือกยืน")}
  <div class="content mist-compare">
    <div class="mist-compare-copy">
      <div class="eyebrow" data-animate>Why we win</div>
      <h2 data-animate>ไม่ใช่ BI อีกตัว<br>แต่เป็นชั้นตัดสินใจ<br>สำหรับทีมปฏิบัติการ</h2>
      <p class="lead" data-animate>เครื่องมือเดิมตอบว่า “เกิดอะไรขึ้น” คลาวด์ไลน์ตอบต่อว่า “ควรทำอะไรต่อ” และใครต้องลงมือ</p>
      <div class="mist-verdict" data-animate><span class="ph-icon" data-phosphor-icon="path" data-phosphor-weight="regular" aria-hidden="true"></span><span>⚑ <b>จุดต่าง:</b> สัญญาณ + บริบท + owner ในระนาบเดียว</span></div>
    </div>
    <div data-animate>
      <table class="mini-table">
        <thead><tr><th>ความสามารถ</th><th>คลาวด์ไลน์</th><th>BI ทั่วไป</th><th>สเปรดชีต</th></tr></thead>
        <tbody>
          <tr><td>รวมข้อมูลหลายระบบ</td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-cross">—</span></td></tr>
          <tr><td>แนะนำ action ตามบริบท</td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-cross">—</span></td><td><span class="mist-cross">—</span></td></tr>
          <tr><td>มอบหมาย owner ในหน้าเดียว</td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-cross">—</span></td><td><span class="mist-cross">—</span></td></tr>
          <tr><td>ตั้งค่าและใช้งานภายใน 1 วัน</td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-cross">—</span></td><td><span class="mist-checkmark">✓</span></td></tr>
          <tr><td>ติดตามผลกระทบหลังลงมือ</td><td><span class="mist-checkmark">✓</span></td><td><span class="mist-cross">—</span></td><td><span class="mist-cross">—</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  ${foot("Competition · เปรียบเทียบตามงานที่ต้องตัดสินใจ", "07")}
</section>

<section class="slide">
  ${head("08", "Team", "ทีมที่สร้างจากงานจริง")}
  <div class="content mist-team">
    <div>
      <div class="eyebrow" data-animate>The operating team</div>
      <h2 data-animate>ทีมที่เคยนั่งอยู่<br>ในปัญหานี้จริง</h2>
      <p class="lead" data-animate>ผสานประสบการณ์ SaaS, data platform และงาน revenue operations เพื่อสร้างผลิตภัณฑ์ที่ทีมใช้ทุกวัน ไม่ใช่แค่เปิดดูตอนประชุม</p>
      <div class="mist-team-note" data-animate><strong>4 คน · 32 ปีประสบการณ์รวม</strong><br>three functions, one operating rhythm: product, go-to-market, customer outcomes</div>
    </div>
    <div class="team" data-animate>
      <figure class="person"><div class="avatar">นภ</div><figcaption><strong>นภัส จิรวัฒน์</strong><span>CEO · SaaS GTM 11 ปี</span></figcaption></figure>
      <figure class="person"><div class="avatar">ธน</div><figcaption><strong>ธนากร พูลสวัสดิ์</strong><span>CTO · Data platform 9 ปี</span></figcaption></figure>
      <figure class="person"><div class="avatar">มิว</div><figcaption><strong>มิว สิริอร</strong><span>Product · Research 7 ปี</span></figcaption></figure>
      <figure class="person"><div class="avatar">เจ</div><figcaption><strong>เจตน์ อานนท์</strong><span>Revenue · Customer outcomes 5 ปี</span></figcaption></figure>
    </div>
  </div>
  ${foot("Team · สมาชิกสมมติสำหรับ template", "08")}
</section>

<section class="slide">
  ${head("09", "Use of funds", "฿45 ล้าน เพื่อ 3 สมรรถนะหลัก")}
  <div class="content mist-funds">
    <div class="mist-funds-total" data-animate>
      <div class="eyebrow" style="color:#fff">Runway 24 เดือน</div>
      <div class="big-number">฿45 ล้าน</div>
      <p>ระดมทุนรอบ Seed / Series A เพื่อขยายทีมขายและ product depth ให้พร้อมกับลูกค้าองค์กรที่อยู่ในไปป์ไลน์ 27 ราย</p>
    </div>
    <div class="card" data-animate>
      <div class="bars">
        <div class="bar"><label>ขยายทีมขายและพาร์ตเนอร์</label><div class="track"><div class="fill" style="--w:100%"></div></div><strong>฿20.5 ล้าน</strong></div>
        <div class="bar"><label>R&amp;D และ data connectors</label><div class="track"><div class="fill" style="--w:68%"></div></div><strong>฿14.0 ล้าน</strong></div>
        <div class="bar"><label>Customer success</label><div class="track"><div class="fill" style="--w:51%"></div></div><strong>฿10.5 ล้าน</strong></div>
      </div>
      <p class="stat-label" style="margin-top:15px">ตัวเลขงบประมาณตัวอย่าง · 78% ของการลงทุนไปที่รายได้และความสามารถของผลิตภัณฑ์</p>
    </div>
  </div>
  ${foot("Use of funds · Seed / Series A", "09")}
</section>

<section class="slide">
  ${head("10", "The ask", "ร่วมสร้างชั้นตัดสินใจใหม่")}
  <div class="content mist-ask">
    <div>
      <div class="eyebrow" data-animate>Join the round</div>
      <h2 data-animate>ขอร่วมลงทุน ฿45 ล้าน<br>เพื่อขยายจาก 40 สู่ 250 ทีม</h2>
      <p class="lead" data-animate>เรามีสัญญาณของ product-market fit แล้ว<br>ก้าวต่อไปคือทำให้ทีมขายทำซ้ำได้ และผลิตภัณฑ์กลายเป็นระบบปฏิบัติการของทีมรายได้</p>
      <div class="mist-ask-list">
        <div data-step="1"><b>01</b><div><strong>ลงทุนในรอบ ฿45 ล้าน</strong><span>ใช้ 24 เดือน เพื่อไปถึง ARR ฿30 ล้าน</span></div></div>
        <div data-step="2"><b>02</b><div><strong>ร่วมกำหนดหมุดหมายการเติบโต</strong><span>quarterly board cadence และ customer council</span></div></div>
        <div data-step="3"><b>03</b><div><strong>ต่อยอดด้วย strategic partnership</strong><span>เข้าถึง ecosystem ของ CRM และ data platform</span></div></div>
      </div>
    </div>
    <div class="mist-memo" data-animate>
      <h3>Investment memo / 2026</h3>
      <div class="big-number">฿45 ล้าน</div>
      <p>Seed / Series A · 24 เดือน runway · เป้าหมาย 250 ทีมที่ใช้งานประจำ</p>
      <div class="mist-contact"><span><b>hello@cloudline.example</b></span><span>Bangkok · ประเทศไทย</span><span> سرمایهگذارที่สนใจนัดคุย 30 นาทีได้ทันที</span></div>
    </div>
  </div>
  ${foot("ขอบคุณ · พร้อมเปิดห้องข้อมูลให้ตรวจสอบ", "10")}
</section>
`,
};
