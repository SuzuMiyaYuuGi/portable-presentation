// Cartoon Pop upgrade: a bright, original water-saving explainer for kids and teens. The droplet
// mascot, panel drawings and comic ornaments are newly drawn; no existing character or logo is used.
const S = '[data-style="cartoon"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>ชมรมหยดน้ำฮีโร่</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ชุดเรียนรู้ตัวอย่าง</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 9</span></div>`;
const drop = (id, cls = "") => `<svg class="${cls}" viewBox="0 0 220 260" role="img" aria-label="มาสคอตหยดน้ำต้นฉบับ">
  <path d="M110 12C92 55 43 101 38 157c-6 62 31 91 72 91s78-29 72-91C177 101 128 55 110 12z" fill="#2160e6" stroke="#111827" stroke-width="7" stroke-linejoin="round"/>
  <path d="M82 61c-17 24-31 47-34 74" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".72"/>
  <ellipse cx="82" cy="166" rx="12" ry="15" fill="#fff" stroke="#111827" stroke-width="4"/><ellipse cx="139" cy="166" rx="12" ry="15" fill="#fff" stroke="#111827" stroke-width="4"/>
  <circle cx="84" cy="169" r="5" fill="#111827"/><circle cx="137" cy="169" r="5" fill="#111827"/>
  <path d="M78 204c19 18 43 18 65 0" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
  <path d="M59 145c-20 2-32 18-37 37M161 145c20 2 32 18 37 37" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
  <path d="M40 199c-22 13-31 30-29 49l62-14M180 199c22 13 31 30 29 49l-62-14" fill="#ff3d71" stroke="#111827" stroke-width="6" stroke-linejoin="round"/>
</svg>`;

export default {
  id: "cartoon",
  extends: true,
  category: "education",
  register: "education",
  transition: "iris",
  routing: {
    useWhen: "A kids or teen audience needs a friendly explainer with clear steps, a quiz, and one memorable takeaway",
    fonts: "Bangers EN · Mali TH",
    grammar: "thick ink outlines, halftone fields, speech bursts, comic panels, offset shadows, bright saving-water prompts, iris motion",
    avoid: "borrowed cartoon characters, babyish stickers, soft pastel UI, too many jokes over the lesson",
  },
  credits: "ภาพ: Amos777eligius / Wikimedia Commons (CC BY 4.0); ภาพ: Shiva Theerthagiri / Wikimedia Commons (CC BY 4.0)",
  css: String.raw`
html${S}{--a1:#ff3d71;--a2:#1649ff;--a3:#ffd52a;--grad:linear-gradient(100deg,#ff3d71 0 38%,#ffd52a 38% 65%,#1649ff 65%);--bg0:#fff1b8;--bg1:#fffdf7;--ink:#111827;--muted:#384152;--line:#111827;--glass:#fff;--soft:#ffe98b;--on-a1:#fff;--slide-bg:#fff7df;--media-r:10px;--person-r:12px;--hdr-ink:#111827;--hdr-muted:#384152;--hdr-accent:#b21d47;--th-ink:#111827;
  --sans:"Mali","Leelawadee UI",sans-serif;--display:"Bangers","Mali","Leelawadee UI",sans-serif}
${S} .bg{background:#fff1b8}
${S} .bg::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 92% 8%,rgba(22,73,255,.16),transparent 31%),radial-gradient(circle at 6% 92%,rgba(255,61,113,.16),transparent 29%),conic-gradient(from 30deg at 50% 50%,transparent 0 12%,rgba(255,213,42,.24) 12.5% 16%,transparent 16.5% 30%,transparent 55%,rgba(255,61,113,.13) 55.5% 59%,transparent 59.5%)}
${S} .bg::after{opacity:.18;background-image:radial-gradient(#1649ff 1.4px,transparent 1.5px);background-size:18px 18px;mask-image:linear-gradient(120deg,#000,transparent 72%)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:22px 48px 18px;background:
  radial-gradient(circle at 93% 6%,rgba(255,213,42,.60) 0 8%,transparent 8.5%),
  radial-gradient(circle at 7% 93%,rgba(86,216,255,.22),transparent 28%),
  radial-gradient(circle,#1649ff 1px,transparent 1.5px) 0 0/18px 18px,
  repeating-linear-gradient(118deg,transparent 0 30px,rgba(255,61,113,.055) 30px 34px,transparent 34px 62px),
  #fff7df}
${S} .slide:nth-of-type(3n+2){background:
  radial-gradient(circle at 7% 6%,rgba(255,61,113,.18),transparent 30%),
  radial-gradient(circle at 94% 90%,rgba(22,73,255,.13),transparent 28%),
  repeating-linear-gradient(32deg,rgba(255,213,42,.22) 0 15px,transparent 15px 36px),
  #fffdf7}
${S} .slide::before{left:0;right:0;top:0;height:13px;background:linear-gradient(90deg,#ff3d71 0 31%,#ffd52a 31% 64%,#1649ff 64%);border-bottom:3px solid #111827;z-index:5}
${S} .slide::after{content:attr(data-n);right:34px;top:39%;font-family:var(--display);font-size:210px;color:#ffd52a;-webkit-text-stroke:4px #111827;opacity:.11;transform:rotate(-8deg);z-index:0}
${S} .header{min-height:48px;padding-bottom:6px;border-bottom:3px solid #111827}
${S} .mark{width:48px;height:48px;border:3px solid #111827;border-radius:50%;background:#ffd52a;color:#111827;box-shadow:5px 5px 0 #1649ff;font-size:18px}
${S} .brand-text strong{font-weight:800;font-size:15px;color:#111827}
${S} .brand-text span{color:#384152;font-size:10px;letter-spacing:.03em;text-transform:none;font-weight:700}
${S} .kicker{color:#384152;font-size:11px;letter-spacing:.02em;text-transform:none;font-weight:800}
${S} .kicker b{background:none;color:#b21d47;-webkit-text-fill-color:currentColor}
${S} .footer{border-top:3px solid #111827;padding-top:6px;font-size:11px;font-weight:700;color:#384152}
${S} .content{padding-top:10px;padding-bottom:2px}
${S} h1,${S} h2,${S} h3{font-family:var(--display);color:#111827;letter-spacing:.01em}
${S} h1{font-weight:400;line-height:1.24}
${S} h2{font-weight:400;line-height:1.27;margin-bottom:12px}
${S} h3{font-weight:400;line-height:1.35}
${S} p,${S} .lead{color:#384152;line-height:1.62}
${S} .eyebrow{background:#ffd52a;color:#111827;-webkit-text-fill-color:currentColor;border:2px solid #111827;border-radius:6px;padding:4px 9px;box-shadow:3px 3px 0 #111827;display:inline-block;font-weight:800;letter-spacing:.04em;text-transform:none}
${S} .eyebrow::before{display:none}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#b21d47;-webkit-text-fill-color:currentColor;animation:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier,${S} .itinerary li{border:4px solid #111827;border-radius:18px 10px 20px 12px;background:#fff;box-shadow:8px 8px 0 #111827;backdrop-filter:none;position:relative}
${S} .card:nth-child(even){transform:rotate(.5deg)}
${S} .card:hover,${S} .tier:hover{transform:translate(-2px,-3px) rotate(-.4deg);box-shadow:11px 11px 0 #1649ff}
${S} .card::before{content:"";display:block;width:44px;height:7px;margin:-5px 0 12px;background:#ff3d71;border:2px solid #111827;border-radius:8px}
${S} .mini-table{overflow:hidden;border-radius:14px;box-shadow:7px 7px 0 #1649ff}
${S} .mini-table th{background:#111827;color:#fff;text-transform:none;letter-spacing:.03em;font-size:12px}
${S} .mini-table td{color:#303849;border-color:#111827;background:#fff}
${S} .tag,${S} .pill{border:3px solid #111827;border-radius:10px 16px 8px 14px;background:#fff;color:#111827;box-shadow:3px 3px 0 #ffd52a;font-weight:800;backdrop-filter:none}
${S} .ph-icon{width:27px;height:27px}
${S} .fill{background:linear-gradient(90deg,#ff3d71,#ffd52a);border-right:2px solid #111827}
${S} .track{background:#ffe98b;border:2px solid #111827;border-radius:99px}
${S} .bar label{color:#303849}
${S} .tabs [role=tablist]{gap:10px;margin-bottom:16px}
${S} .tabs [role=tab]{border:3px solid #111827;border-radius:10px 16px 8px 14px;background:#fff;color:#111827;box-shadow:3px 3px 0 #111827;font-family:var(--display);font-size:17px;padding:8px 17px}
${S} .tabs [role=tab][aria-selected=true]{background:#ffd52a;box-shadow:5px 5px 0 #1649ff}
${S} .slide.active [data-animate]{animation-name:ctPop}
${S} .slide.active [data-words] .w{animation-name:ctWord}
${S} .slide.active [data-dir] .slide.active{animation-name:ctTurn}
@keyframes ctPop{from{opacity:0;transform:translate(11px,17px) rotate(1.7deg) scale(.955)}to{opacity:1;transform:none}}
@keyframes ctWord{from{opacity:0;transform:translateY(.43em) rotate(-4deg) scale(.83)}to{opacity:1;transform:none}}
@keyframes ctTurn{from{opacity:0;transform:scale(.94) rotate(-1deg)}to{opacity:1;transform:none}}
${S} .ct-rule{display:block;height:10px;margin:0 0 14px;border:3px solid #111827;border-radius:99px;background:linear-gradient(90deg,#ff3d71 0 34%,#ffd52a 34% 68%,#1649ff 68%);box-shadow:3px 3px 0 #111827;transform:scaleX(.08);transform-origin:left}
${S} .slide.active .ct-rule{animation:ctDraw .8s cubic-bezier(.2,.8,.2,1) both}
@keyframes ctDraw{from{transform:scaleX(.05)}to{transform:scaleX(1)}}
/* cover */
${S} .ct-cover{--cover-ink:#111827;--cover-muted:#303849;--scrim:linear-gradient(90deg,rgba(255,253,247,.97) 0%,rgba(255,247,223,.90) 45%,rgba(255,247,223,.24) 74%,rgba(255,247,223,.74) 100%);padding:22px 48px 18px}
${S} .ct-cover .eyebrow{margin-bottom:32px}
${S} .ct-cover .cover-media img{object-position:50% 50%;filter:saturate(.9) contrast(1.06)}
${S} .ct-cover .cover-media::after{background:var(--scrim)}
${S} .ct-cover .content{max-width:735px;position:relative;z-index:3;align-items:flex-start}
${S} .ct-cover h1{font-size:clamp(58px,7.8vw,100px)}
${S} .ct-burst{display:inline-block;padding:12px 20px 10px;border:4px solid #111827;border-radius:16px 9px 18px 10px;background:#ffd52a;box-shadow:7px 7px 0 #1649ff;transform:rotate(-2deg);font-family:var(--display);font-size:20px;line-height:1.3;color:#111827;margin:12px 0 4px}
${S} .ct-cover .lead{max-width:590px;font-size:18px;background:rgba(255,253,247,.82);padding:10px 12px;border-left:6px solid #ff3d71}
${S} .ct-mascot{position:absolute;right:5.2vw;bottom:7vh;z-index:3;width:210px}
${S} .ct-mascot svg{display:block;width:100%;height:auto}
${S} .ct-cover .credit{left:auto;right:20px;top:88px;bottom:auto;width:max-content;max-width:min(500px,calc(100% - 36px));background:#07111f!important;color:#fff!important;border:2px solid rgba(255,255,255,.65);font-weight:700;box-shadow:0 8px 22px rgba(0,0,0,.3)}
/* comic panels */
${S} .ct-bento{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(136px,auto);gap:13px}
${S} .ct-panel{overflow:hidden;padding:14px 16px 13px;background:#fff}
${S} .ct-panel.w2{grid-column:span 2}.ct-panel.h2{grid-row:span 2}
${S} .ct-panel::before{display:none}
${S} .ct-panel:nth-child(3n+2){background:#fff7c8}
${S} .ct-panel-art{height:78px;display:flex;align-items:center;gap:13px;margin-bottom:6px;border-bottom:3px solid #111827}
${S} .ct-panel-art .ph-icon{width:52px;height:52px;color:#1649ff;filter:drop-shadow(3px 3px 0 #ffd52a)}
${S} .ct-panel-art span{font-family:var(--display);font-size:18px;color:#111827;line-height:1.2}
${S} .ct-panel h3{font-size:17px;margin-bottom:3px}
${S} .ct-panel p{font-size:15px;line-height:1.5}
${S} .ct-caption{position:static;display:inline-block;align-self:flex-start;margin-top:6px;padding:2px 7px;background:#111827;color:#fff;font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}
${S} .ct-panel.w2 .ct-panel-art{height:104px}
${S} .ct-panel.w2 .ph-icon{width:68px;height:68px}
/* mission flow */
${S} .ct-mission{display:grid;grid-template-columns:minmax(210px,.32fr) minmax(0,1fr);gap:24px;align-items:center}
${S} .ct-mascot-card{position:relative;border:4px solid #111827;border-radius:20px 12px 22px 14px;background:#ffd52a;box-shadow:9px 9px 0 #1649ff;padding:16px 15px 14px;text-align:center;transform:rotate(-1deg)}
${S} .ct-mascot-card svg{width:134px;height:158px;margin:auto;display:block;filter:drop-shadow(5px 5px 0 rgba(17,24,39,.2))}
${S} .ct-mascot-card strong{display:block;font-family:var(--display);font-size:19px;line-height:1.35;color:#111827;margin-top:4px}
${S} .ct-mascot-card span{display:block;font-size:12px;line-height:1.5;color:#303849;margin-top:3px}
${S} .ct-mission .flow{grid-auto-columns:minmax(0,1fr)}
${S} .ct-mission .flow-step{min-height:205px;padding:18px 14px 15px;text-align:center;background:#fff;border-radius:18px 10px 20px 12px}
${S} .ct-mission .flow-step:nth-child(2){background:#fff7c8}
${S} .ct-mission .flow-step .ph-icon{width:52px;height:52px;margin:5px auto 9px;color:#1649ff;filter:drop-shadow(3px 3px 0 #ffd52a)}
${S} .ct-mission .flow-step .pill{font-family:var(--display);font-size:15px}
${S} .ct-mission .flow-step strong{font-family:var(--display);font-size:19px;line-height:1.35;color:#111827}
${S} .ct-mission .flow-step span{font-size:13px;line-height:1.55}
${S} [data-step]{position:relative}
/* quiz flips */
${S} .ct-quiz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
${S} .ct-flip{min-height:260px;perspective:1200px}
${S} .ct-flip .flip-front,${S} .ct-flip .flip-back{min-height:260px;border:4px solid #111827;border-radius:18px 10px 20px 12px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
${S} .ct-flip .flip-back{visibility:hidden;opacity:0}
${S} .ct-flip.flipped .flip-back{visibility:visible;opacity:1}
${S} .ct-flip .flip-front{background:#ffd52a;box-shadow:8px 8px 0 #1649ff}
${S} .ct-flip:nth-child(2) .flip-front{background:#fff}
${S} .ct-flip .flip-back{background:#1649ff;color:#fff;box-shadow:8px 8px 0 #111827}
${S} .ct-flip .flip-back h3,${S} .ct-flip .flip-back p{color:#fff}
${S} .ct-flip .ph-icon{width:58px;height:58px;color:#111827}
${S} .ct-flip .flip-back .ph-icon{color:#ffd52a}
${S} .ct-flip h3{font-size:25px;line-height:1.3}
${S} .ct-flip p{font-size:15px;line-height:1.6}
${S} .ct-flip small{font-size:13.5px;font-weight:800;color:#a10f42;letter-spacing:.05em}
${S} .ct-flip .flip-front::after{content:"แตะเพื่อพลิก";font-size:11px;font-weight:800;color:#1649ff}
/* spotlight */
${S} .ct-spot .spot-num{font-family:var(--display);font-size:clamp(120px,16vw,220px);color:#111827;text-shadow:7px 7px 0 #ffd52a;line-height:1}
${S} .ct-spot .spot-num small{font-size:.27em;color:#b21d47;letter-spacing:.03em}
${S} .ct-spot-photo{position:relative;padding:8px;border:4px solid #111827;background:#fff;border-radius:14px;box-shadow:9px 9px 0 #1649ff;transform:rotate(1deg)}
${S} .ct-spot-photo .media{--ar:4/3;border:2px solid #111827;border-radius:7px}
${S} .ct-spot-photo .credit{background:#fff;color:#111827;border:1px solid #111827}
${S} .ct-note{display:inline-block;margin-top:10px;padding:5px 8px;background:#fff;border:2px dashed #111827;color:#303849;font-size:13.5px;line-height:1.45}
/* compare tabs */
${S} .ct-compare .matrix{gap:16px}
${S} .ct-compare .era{padding:20px;box-shadow:7px 7px 0 #111827}
${S} .ct-compare .era.old{background:#fff;border-color:#111827}
${S} .ct-compare .era.now{background:#fff7c8;border-color:#111827;box-shadow:7px 7px 0 #1649ff}
${S} .ct-compare .era h3{font-size:24px;display:flex;align-items:center;gap:9px}
${S} .ct-compare .era h3 .ph-icon{width:31px;height:31px}
${S} .ct-compare .era li{font-size:15px;line-height:1.55;color:#303849}
/* bars */
${S} .ct-bars{display:grid;grid-template-columns:minmax(0,1.14fr) minmax(250px,.86fr);gap:24px;align-items:center}
${S} .ct-bar-panel{padding:20px 22px;border:4px solid #111827;background:#fff;border-radius:18px 10px 20px 12px;box-shadow:9px 9px 0 #111827}
${S} .ct-bar-panel .bar{grid-template-columns:130px 1fr 68px}
${S} .ct-water-hero{position:relative;min-height:300px;border:4px solid #111827;border-radius:28px 12px 28px 12px;background:
  radial-gradient(circle at 50% 50%,#e5fbff 0 26%,transparent 27%),
  repeating-conic-gradient(from 12deg,#1649ff 0 2deg,transparent 2deg 12deg),#ffe98b;box-shadow:9px 9px 0 #ff3d71;overflow:hidden;display:grid;place-items:center}
${S} .ct-water-hero::before{content:"";position:absolute;width:190px;height:48px;border-radius:50%;border:4px solid #111827;background:#56d8ff;top:74px;left:50%;transform:translateX(-50%) rotate(-5deg);box-shadow:inset 0 -15px 0 rgba(255,255,255,.35)}
${S} .ct-water-hero::after{content:"";position:absolute;width:190px;height:10px;border-radius:50%;background:#111827;top:85px;left:50%;transform:translateX(-50%) rotate(-5deg);opacity:.2}
${S} .ct-water-hero .ph-icon{position:relative;z-index:2;width:100px;height:100px;color:#111827;margin-top:52px}
${S} .ct-water-hero span{position:absolute;z-index:3;left:14px;bottom:12px;padding:4px 8px;background:#111827;color:#fff;font-size:11px;font-weight:800}
/* checklist */
${S} .ct-checks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
${S} .ct-check{padding:19px 18px;background:#fff;border:4px solid #111827;border-radius:16px 9px 20px 10px;box-shadow:7px 7px 0 #1649ff;position:relative}
${S} .ct-check:nth-child(3n+2){background:#fff7c8;transform:rotate(.9deg);box-shadow:7px 7px 0 #ff3d71}
${S} .ct-check:nth-child(3n+3){transform:rotate(-.8deg)}
${S} .ct-check-badge{width:54px;height:54px;border:3px solid #111827;border-radius:50%;display:grid;place-items:center;background:#ffd52a;box-shadow:3px 3px 0 #111827;margin-bottom:10px}
${S} .ct-check-badge .ph-icon{width:31px;height:31px;color:#111827}
${S} .ct-check h3{font-size:18px;line-height:1.35}
${S} .ct-check p{font-size:15px;line-height:1.55}
/* closing */
${S} .ct-end{grid-template-columns:minmax(0,1.08fr) minmax(280px,.92fr);gap:38px}
${S} .ct-end h2{font-size:clamp(42px,5.3vw,70px)}
${S} .ct-pledge{display:inline-flex;align-items:center;gap:10px;margin-top:20px;padding:10px 15px;border:3px solid #111827;border-radius:12px 19px 10px 16px;background:#ffd52a;box-shadow:6px 6px 0 #1649ff;color:#111827;font-weight:800;font-size:14px}
${S} .ct-end-seal{position:relative;min-height:295px;display:grid;place-items:center;border:4px solid #111827;border-radius:50% 50% 24px 24px;background:#ffd52a;box-shadow:10px 10px 0 #1649ff;overflow:hidden}
${S} .ct-end-seal svg{width:180px;height:212px;filter:drop-shadow(6px 6px 0 #111827)}
${S} :is(.ct-mascot-card span,.ct-mission .flow-step span,.ct-compare .era li,.ct-check p,.ct-note){font-size:15px}
${S} .ct-end-seal::after{content:"สัญญาน้ำ";position:absolute;right:12px;bottom:12px;padding:5px 9px;background:#111827;color:#fff;font-family:var(--display);font-size:14px;letter-spacing:.04em}
@media(max-width:1000px){
  ${S} .ct-mission,.ct-bars,.ct-end{grid-template-columns:1fr}
  ${S} .ct-mascot{display:none}
  ${S} .ct-quiz,.ct-checks{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:20px 18px 20px;background:radial-gradient(circle at 93% 0%,rgba(255,213,42,.52) 0 9%,transparent 9.5%),radial-gradient(circle,#1649ff 1px,transparent 1.5px) 0 0/20px 20px,#fff7df}
  ${S} .slide::after{display:none}
  ${S} .ct-cover{padding:20px 18px 20px}
  ${S} .ct-cover .content{max-width:none}
  ${S} .ct-cover .lead{background:rgba(255,253,247,.9)}
  ${S} .ct-bento,.ct-quiz,.ct-checks{grid-template-columns:1fr!important}
  ${S} .ct-panel.w2{grid-column:auto!important}
  ${S} .ct-mascot-card svg{width:114px;height:134px}
  ${S} .ct-flip,.ct-flip .flip-front,.ct-flip .flip-back{min-height:220px}
  ${S} .ct-spot-photo{transform:none}
  ${S} .ct-bar-panel .bar{grid-template-columns:1fr auto}
  ${S} .ct-bar-panel .bar label,${S} .ct-bar-panel .bar strong{display:inline-block;justify-self:start;color:#111827!important;background:#fff!important;padding:2px 5px;border:1px solid #111827}
  ${S} .ct-bar-panel .bar strong{justify-self:end}
  ${S} .ct-end-seal{max-width:300px;min-height:260px}
  ${S} .ct-end-seal svg{width:150px;height:178px}
}
@media print{${S} .ct-cover .cover-media{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide active s-cover ct-cover" data-n="01">
  <div class="cover-media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Water_drop_ripple.jpg/1920px-Water_drop_ripple.jpg" alt="หยดน้ำกลมบนผิวน้ำเกิดวงระลอก" loading="eager" decoding="async"><span class="credit"><a href="https://commons.wikimedia.org/wiki/File:Water_drop_ripple.jpg" target="_blank" rel="noopener">ภาพ: Amos777eligius / Wikimedia Commons (CC BY 4.0)</a></span></div>
  ${head("1", "ค่ายฮีโร่น้ำ", "นโยบายน้ำสะอาด")}
  <div class="content">
    <span class="eyebrow" data-animate>ภารกิจสำหรับนักสำรวจวัยเรียน</span>
    <h1 data-words>หยดน้ำฮีโร่<br>ภารกิจปิดก๊อก</h1>
    <div class="ct-burst" data-animate>ทุกหยดมีพลัง!</div>
    <p class="lead" data-animate>มาฝึกสามทักษะง่าย ๆ ที่ช่วยให้ทุกคนในบ้านใช้น้ำอย่างรู้คุณค่า แล้วชวนเพื่อน ๆ ทำภารกิจเดียวกัน</p>
    <span class="ct-rule" data-animate></span>
  </div>
  <div class="ct-mascot" data-animate aria-hidden="true">${drop("hero")}</div>
  ${foot("ชุดเรียนรู้ตัวอย่าง · ข้อมูลในเด็คเป็นตัวอย่างสำหรับกิจกรรม", "01")}
</section>

<section class="slide" data-n="02">
  ${head("2", "การ์ตูนช่อง", "เรื่องเล่าสี่ช่อง")}
  <div class="content">
    <h2 data-animate>คืนหนึ่งของหยดน้ำ<br>ที่เกือบไม่เหลือเพื่อน</h2>
    <div class="bento ct-bento">
      <div class="card ct-panel w2 h2" data-animate><div class="ct-panel-art"><span class="ph-icon" data-phosphor-icon="drop" data-phosphor-weight="duotone" aria-hidden="true"></span><span>ปลายทางของหยดน้ำ</span></div><h3>น้ำไหลจากท่อ<br>สู่บ้านของเรา</h3><p>เด็กหญิงคนหนึ่งเปิดก๊อกทิ้งไว้ระหว่างแปรงฟัน หยดน้ำจึงต้องวิ่งผ่านท่ออีกไกลกว่าจะกลับมา</p><span class="ct-caption" aria-hidden="true">CH. 01</span></div>
      <div class="card ct-panel" data-animate><div class="ct-panel-art"><span class="ph-icon" data-phosphor-icon="drop-half-bottom" data-phosphor-weight="duotone" aria-hidden="true"></span><span>หยดน้อย</span></div><h3>ปิดให้สนิท</h3><p>ทุกครั้งที่ปิดก๊อกหลังใช้ หยดน้ำจะได้พักและกลับไปหาเพื่อน</p><span class="ct-caption" aria-hidden="true">CH. 02</span></div>
      <div class="card ct-panel" data-animate><div class="ct-panel-art"><span class="ph-icon" data-phosphor-icon="wrench" data-phosphor-weight="duotone" aria-hidden="true"></span><span>ช่างซ่อม</span></div><h3>ซ่อมรอยรั่ว</h3><p>บอกผู้ใหญ่เมื่อเห็นน้ำหยดจากท่อ ไม่ปล่อยให้รั่วทั้งวัน</p><span class="ct-caption" aria-hidden="true">CH. 03</span></div>
      <div class="card ct-panel w2" data-animate><div class="ct-panel-art"><span class="ph-icon" data-phosphor-icon="users-three" data-phosphor-weight="duotone" aria-hidden="true"></span><span>ทีมฮีโร่</span></div><h3>ชวนกันทำภารกิจ</h3><p>เมื่อทุกคนช่วยกัน ปิดก๊อก ซ่อมรอยรั่ว และบอกต่อ หยดน้ำก็กลับบ้านได้พร้อมกัน</p><span class="ct-caption" aria-hidden="true">CH. 04</span></div>
    </div>
  </div>
  ${foot("การ์ตูนช่อง · เรื่องเล่าตัวอย่างสำหรับเด็กและวัยรุ่น", "02")}
</section>

<section class="slide" data-n="03">
  ${head("3", "สามก้าว", "ภารกิจวันนี้")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:8px">
      <h2 data-animate style="margin-bottom:0">ทำตามได้ใน<br>หนึ่งนาที</h2>
      <span class="tag" data-animate>ทุกขั้นใช้เวลาไม่ถึงหนึ่งนาที</span>
    </div>
    <div class="ct-mission">
      <div class="ct-mascot-card" data-animate>${drop("mission")}<strong>ฮีโร่พร้อมหรือยัง?</strong><span>เริ่มจากก๊อกที่ใกล้ที่สุด แล้วฟังเสียงน้ำว่ายังไหลอยู่ไหม</span></div>
      <div class="flow">
        <div class="flow-step" data-step="1"><span class="pill">ขั้น 1</span><span class="ph-icon" data-phosphor-icon="hand-soap" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>เปียกมือให้พอ</strong><span>เปิดน้ำเฉพาะตอนทำให้มือเปียก แล้วปิดก่อนถูสบู่</span></div>
        <div class="flow-step" data-step="2"><span class="pill">ขั้น 2</span><span class="ph-icon" data-phosphor-icon="drop" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>ปิดก๊อกให้สุด</strong><span>หมุนให้สนิท ฟังเสียง และเช็กว่าไม่มีหยดน้ำค้าง</span></div>
        <div class="flow-step" data-step="3"><span class="pill">ขั้น 3</span><span class="ph-icon" data-phosphor-icon="megaphone" data-phosphor-weight="duotone" aria-hidden="true"></span><strong>บอกเพื่อนหนึ่งคน</strong><span>ชวนเพื่อนทำภารกิจเดียวกัน แล้วบันทึกว่าใครช่วยได้บ้าง</span></div>
      </div>
    </div>
  </div>
  ${foot("ภารกิจทีละขั้น · เปียกมือ ปิดก๊อก บอกต่อ", "03")}
</section>

<section class="slide" data-n="04">
  ${head("4", "แบบทดสอบ", "การ์ดพลิก")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:18px">
      <h2 data-animate style="margin-bottom:0">ทายให้ครบ<br>แล้วพลิกดูคำตอบ</h2>
      <span class="tag" data-animate>แตะการ์ดเพื่อพลิก</span>
    </div>
    <div class="ct-quiz">
      <button class="flip ct-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>คำถาม 01</small><span class="ph-icon" data-phosphor-icon="tooth" data-phosphor-weight="duotone" aria-hidden="true"></span><h3>ขณะแปรงฟัน<br>ควรทำอะไรกับก๊อก?</h3><p>เปิดตลอดเวลาหรือปิดไว้ก่อน?</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="check-circle" data-phosphor-weight="fill" aria-hidden="true"></span><div><h3>ปิดไว้ก่อน</h3><p>เปิดน้ำเฉพาะตอนบ้วนปาก บิดก๊อกให้สนิทหลังใช้ และไม่ปล่อยน้ำไหลทิ้ง</p></div></div>
      </button>
      <button class="flip ct-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>คำถาม 02</small><span class="ph-icon" data-phosphor-icon="wrench" data-phosphor-weight="duotone" aria-hidden="true"></span><h3>เห็นน้ำหยดจากท่อ<br>ควรทำอย่างไร?</h3><p>ปล่อยไว้ก่อนหรือบอกผู้ใหญ่?</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="warning-circle" data-phosphor-weight="fill" aria-hidden="true"></span><div><h3>บอกผู้ใหญ่</h3><p>เก็บถังรองใต้จุดรั่วชั่วคราว และแจ้งผู้ใหญ่หรือช่างให้ซ่อมโดยเร็ว</p></div></div>
      </button>
      <button class="flip ct-flip" type="button" aria-pressed="false" data-animate>
        <div class="flip-front"><small>คำถาม 03</small><span class="ph-icon" data-phosphor-icon="recycle" data-phosphor-weight="duotone" aria-hidden="true"></span><h3>น้ำที่ล้างผัก<br>นำไปใช้ต่อได้ไหม?</h3><p>เททิ้งหรือรดต้นไม้?</p></div>
        <div class="flip-back"><span class="ph-icon" data-phosphor-icon="plant" data-phosphor-weight="fill" aria-hidden="true"></span><div><h3>นำไปรดต้นไม้ได้</h3><p>ถ้าไม่มีสารทำความสะอาดหรือน้ำมัน ให้ใช้รดต้นไม้ที่ไม่ใช้อาหารและเช็กกับผู้ใหญ่ก่อน</p></div></div>
      </button>
    </div>
  </div>
  ${foot("แบบทดสอบสั้น · เนื้อหาเป็นคำแนะนำตัวอย่างสำหรับกิจกรรม", "04")}
</section>

<section class="slide" data-n="05">
  ${head("5", "รู้หรือไม่", "ตัวเลขสำคัญ")}
  <div class="content l-spotlight ct-spot">
    <div>
      <div class="eyebrow" data-animate>ตัวเลขตัวอย่างสำหรับกิจกรรม</div>
      <div class="spot-num" data-animate><span data-count="6" data-dec="0">6</span><small>ลิตร</small></div>
      <p class="lead" data-animate style="font-size:19px">น้ำประมาณหนึ่งถังเล็ก อาจไหลทิ้งได้ระหว่างปล่อยก๊อกเปิดไว้หนึ่งนาที</p>
      <span class="ct-note" data-animate>ตัวเลขนี้เป็นค่าตัวอย่างเพื่อสาธิตเทมเพลต ไม่ใช่ผลวัดจากทุกบ้าน โปรดวัดจริงในกิจกรรมของคุณ</span>
    </div>
    <div class="ct-spot-photo" data-animate>
      <figure class="media"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Water_droplets_from_tap.jpg/960px-Water_droplets_from_tap.jpg" alt="หยดน้ำไหลจากก๊อกน้ำ" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Water_droplets_from_tap.jpg" target="_blank" rel="noopener">ภาพ: Shiva Theerthagiri / Wikimedia Commons (CC BY 4.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("ตัวเลขตัวอย่าง · กิจกรรมควรวัดปริมาณน้ำจริงก่อนสรุป", "05")}
</section>

<section class="slide" data-n="06">
  ${head("6", "ทำหรือไม่ทำ", "เปรียบเทียบ")}
  <div class="content ct-compare">
    <h2 data-animate>เลือกวิธีที่ช่วยหยดน้ำ<br>ได้มากกว่า</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกสถานที่">
        <button role="tab" id="ct-t1" aria-controls="ct-p1" aria-selected="true">ที่บ้าน</button>
        <button role="tab" id="ct-t2" aria-controls="ct-p2">ที่โรงเรียน</button>
      </div>
      <div role="tabpanel" id="ct-p1" aria-labelledby="ct-t1">
        <div class="matrix">
          <div class="era old"><h3><span class="ph-icon" data-phosphor-icon="x-circle" data-phosphor-weight="fill" aria-hidden="true"></span>แบบไม่ช่วยน้ำ</h3><ul><li>เปิดก๊อกค้างไว้ระหว่างแปรงฟัน</li><li>ปล่อยให้น้ำหยดจากท่อทั้งคืน</li><li>เทน้ำที่ล้างผักทิ้งทันที</li></ul></div>
          <div class="era now"><h3><span class="ph-icon" data-phosphor-icon="check-circle" data-phosphor-weight="fill" aria-hidden="true"></span>แบบฮีโร่น้ำ</h3><ul><li>ปิดก๊อกก่อนถูสบู่</li><li>วางถังรองและแจ้งผู้ใหญ่ให้ซ่อม</li><li>นำน้ำที่ใช้แล้วไปรดต้นไม้ตามความเหมาะสม</li></ul></div>
        </div>
      </div>
      <div role="tabpanel" id="ct-p2" aria-labelledby="ct-t2" hidden>
        <div class="matrix">
          <div class="era old"><h3><span class="ph-icon" data-phosphor-icon="x-circle" data-phosphor-weight="fill" aria-hidden="true"></span>แบบไม่ช่วยน้ำ</h3><ul><li>ล้างมือด้วยน้ำไหลตลอดเวลา</li><li>ทิ้งน้ำจากขวดที่ดื่มไม่หมดในอ่าง</li><li>ไม่บอกครูเมื่อเห็นก็อกเสีย</li></ul></div>
          <div class="era now"><h3><span class="ph-icon" data-phosphor-icon="check-circle" data-phosphor-weight="fill" aria-hidden="true"></span>แบบฮีโร่น้ำ</h3><ul><li>เปียกมือ ปิดน้ำ ถูสบู่ แล้วค่อยล้าง</li><li>เทน้ำเหลือใส่ต้นไม้หรือถังที่กำหนด</li><li>แจ้งครูหรือเจ้าหน้าที่เมื่อพบรอยรั่ว</li></ul></div>
        </div>
      </div>
    </div>
  </div>
  ${foot("เลือกแท็บตามสถานที่ · เป็นตัวอย่างสำหรับชวนคุย ไม่ใช่คำตัดสิน", "06")}
</section>

<section class="slide" data-n="07">
  ${head("7", "ใช้น้ำที่ไหน", "กราฟแท่ง")}
  <div class="content">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:14px">
      <h2 data-animate style="margin-bottom:0">ส่องดูจุดที่ใช้<br>น้ำมากที่สุดในบ้าน</h2>
      <span class="tag" data-animate>ข้อมูลตัวอย่าง</span>
    </div>
    <div class="ct-bars">
      <div class="ct-bar-panel" data-animate>
        <div class="bars">
          <div class="bar"><label>อาบน้ำ</label><div class="track"><div class="fill" style="--w:84%"></div></div><strong>42%</strong></div>
          <div class="bar"><label>ห้องน้ำ</label><div class="track"><div class="fill" style="--w:56%"></div></div><strong>28%</strong></div>
          <div class="bar"><label>ซักผ้า</label><div class="track"><div class="fill" style="--w:34%"></div></div><strong>17%</strong></div>
          <div class="bar"><label>รดต้นไม้</label><div class="track"><div class="fill" style="--w:26%"></div></div><strong>13%</strong></div>
        </div>
        <p class="ct-note">สัดส่วนนี้เป็นข้อมูลสมมติเพื่อฝึกอ่านกราฟ ไม่ใช่ผลสำรวจครัวเรือนจริง</p>
      </div>
      <div class="ct-water-hero" data-animate aria-hidden="true"><span class="ph-icon" data-phosphor-icon="drop-half-bottom" data-phosphor-weight="duotone"></span><span> ฮีโร่น้ำ</span></div>
    </div>
  </div>
  ${foot("กราฟตัวอย่าง · อ่านสัดส่วนแล้วชวนกันหาจุดที่ลดได้", "07")}
</section>

<section class="slide" data-n="08">
  ${head("8", "เช็กลิสต์", "ภารกิจประจำวัน")}
  <div class="content">
    <h2 data-animate>เก็บครบสามดาว<br>ก่อนจบวัน</h2>
    <div class="ct-checks">
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="drop" data-phosphor-weight="duotone" aria-hidden="true"></span></div><h3>ปิดก๊อกทุกครั้ง</h3><p>ตรวจก๊อกในห้องน้ำและห้องครัวก่อนออกจากห้อง</p></article>
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="magnifying-glass" data-phosphor-weight="duotone" aria-hidden="true"></span></div><h3>หาจุดรั่วหนึ่งจุด</h3><p>มองหาหยดน้ำ คันบิด หรือเสียงน้ำไหลที่ไม่มีคนใช้</p></article>
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="megaphone" data-phosphor-weight="duotone" aria-hidden="true"></span></div><h3>ชวนเพื่อนหนึ่งคน</h3><p>อธิบายภารกิจให้ฟัง และชวนทำเช็กลิสต์เดียวกัน</p></article>
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="broom" data-phosphor-weight="duotone" aria-hidden="true"></span></div><h3>เก็บน้ำที่ใช้ซ้ำ</h3><p>ใช้น้ำล้างผักรดต้นไม้ตามคำแนะนำของผู้ใหญ่</p></article>
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="clipboard-text" data-phosphor-weight="duotone" aria-hidden="true"></span></div><h3>บันทึกหนึ่งผลลัพธ์</h3><p>จดสิ่งที่ทำได้จริงในวันนี้ เช่น ปิดก๊อกได้ครบทุกครั้ง</p></article>
      <article class="ct-check" data-animate><div class="ct-check-badge"><span class="ph-icon" data-phosphor-icon="star-four" data-phosphor-weight="fill" aria-hidden="true"></span></div><h3>รับดาวฮีโร่</h3><p>ให้เพื่อนหรือครูตรวจเช็กลิสต์ แล้วฉลองความสำเร็จด้วยกัน</p></article>
    </div>
  </div>
  ${foot("เช็กลิสต์กิจกรรม · ปรับรายการให้เหมาะกับวัยและสถานที่จริง", "08")}
</section>

<section class="slide" data-n="09">
  ${head("9", "สัญญาของเรา", "ปิดท้าย")}
  <div class="content l-split rev ct-end">
    <div class="ct-end-seal" data-animate aria-hidden="true">${drop("end")}</div>
    <div>
      <div class="eyebrow" data-animate>ภารกิจสุดท้าย</div>
      <h2 data-words>หนึ่งหยดที่ปิด<br>คือหนึ่งก้าวของทุกคน</h2>
      <p class="lead" data-animate style="font-size:18px">เริ่มจากก๊อกที่อยู่ใกล้ตัว บอกผู้ใหญ่เมื่อพบรอยรั่ว และชวนเพื่อนอีกหนึ่งคนทำภารกิจน้ำในวันพรุ่งนี้</p>
      <span class="ct-pledge" data-animate><span class="ph-icon" data-phosphor-icon="hand-heart" data-phosphor-weight="duotone" aria-hidden="true"></span>ฉันจะเป็นฮีโร่น้ำของบ้าน</span>
    </div>
  </div>
  ${foot("จบภารกิจ · ปรับคำสัญญาและกิจกรรมให้เหมาะกับผู้เรียน", "09")}
</section>
`,
};
