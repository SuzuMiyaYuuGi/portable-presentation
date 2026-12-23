// Formal Protocol upgrade: an executive board dossier on deep navy, ivory paper,
// burgundy seals and engraved gold rules. Images are illustrative; organisations,
// figures and resolutions are fictional samples.
const S = '[data-style="formal"]';
const I = (name, weight = "regular") => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span>`;
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>บรรษัทโครงสร้างพื้นฐานแห่งชาติ (ตัวอย่าง)</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · คณะกรรมการลงทุน</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "formal",
  extends: true,
  category: "corporate",
  register: "corporate",
  transition: "wipe",
  routing: {
    useWhen: "An executive board or state-enterprise committee considers a major capital project, financing package or formal resolution",
    fonts: "Libre Franklin EN · Sarabun TH",
    grammar: "deep navy field, ivory board-paper sheets, burgundy seal marks, engraved gold rules, docket numerals, framed photography, explicit decision options",
    avoid: "flat white card grids, fake approvals, decorative gradients without hierarchy, sales urgency, Garuda or real institutional seals",
  },
  credits: "ภาพ: Takeshi Aida / Wikimedia Commons (CC BY-SA 2.0); Michael Burridge / WordPress Photo (CC0 1.0)",
  css: String.raw`
html${S}{--a1:#d9b56e;--a2:#8d3143;--a3:#f1dfb5;--grad:linear-gradient(90deg,#d9b56e,#f1dfb5);--bg0:#07182d;--bg1:#0d2849;--ink:#f7f1e6;--muted:#c8d1dc;--line:rgba(217,181,110,.42);--glass:#102c4e;--soft:#1a3b5b;--on-a1:#07182d;--slide-bg:#07182d;--media-r:2px;--person-r:2px;--th-ink:#fff8e8;
  --sans:"Libre Franklin","Sarabun","Leelawadee UI",Tahoma,sans-serif;--display:"Libre Franklin","Sarabun","Leelawadee UI",sans-serif}
${S} .bg{background:#07182d}
${S} .bg::before{display:none}
${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:38px 66px 26px;background:
  radial-gradient(ellipse 58% 72% at 88% 12%,rgba(141,49,67,.30),transparent 66%),
  radial-gradient(ellipse 50% 80% at 11% 96%,rgba(27,90,116,.30),transparent 70%),
  linear-gradient(115deg,#07182d 0 57%,#0d2849 57% 100%);
  background-color:#07182d}
${S} .slide::before{inset:14px;height:auto;background:none;border:1px solid rgba(217,181,110,.58);opacity:1;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px))}
${S} .slide::after{right:42px;bottom:-34px;color:transparent;-webkit-text-stroke:1px rgba(217,181,110,.14);font-family:var(--display);font-size:220px;font-weight:800;letter-spacing:-.08em}
${S} .slide::before,${S} .slide::after{pointer-events:none}
${S} .slide::selection{background:var(--a2)}
${S} .header{margin:-6px -13px 0;padding:9px 13px 14px;border-bottom:1px solid rgba(217,181,110,.3);background:linear-gradient(90deg,rgba(6,22,42,.96) 0%,rgba(8,29,54,.82) 52%,rgba(8,29,54,.24) 88%,rgba(8,29,54,0) 100%);min-width:0}
${S} .header .brand{min-width:0}
${S} .header .brand-text{min-width:0}
${S} .header .kicker{min-width:0;max-width:310px;text-align:right;white-space:normal;line-height:1.45}
${S} .header .kicker b{white-space:normal}
${S} .brand{gap:13px}
${S} .mark{width:46px;height:46px;border-radius:0;background:#e5c785;color:#10223c;border:1px solid #f7e9c9;box-shadow:0 8px 24px rgba(0,0,0,.3);font-family:var(--display);font-size:14px;letter-spacing:.01em}
${S} .mark::after{content:"";position:absolute;width:52px;height:52px;border:1px solid rgba(217,181,110,.5);transform:rotate(45deg);pointer-events:none}
${S} .brand-text strong{color:#fffaf0;font-size:14px;letter-spacing:.02em;background:transparent!important;padding:0;box-shadow:none}
${S} .brand-text span{color:#d8c6a1;font-size:10.5px;letter-spacing:.1em;background:transparent!important;padding:0;box-shadow:none}
${S} .kicker{color:#d8c6a1;font-size:11.5px;letter-spacing:.1em;text-transform:none}
${S} .kicker b{background:none!important;color:#f1dfb5;-webkit-text-fill-color:currentColor;padding:0;box-shadow:none}
@media(min-width:721px){html${S}{--hdr-ink:#fffaf0;--hdr-muted:#d8c6a1;--hdr-accent:#f1dfb5}}
${S} .footer{border-top:1px solid rgba(217,181,110,.24);padding-top:9px;color:#b9c6d3;font-size:11.5px}
${S} .footer span:first-child{color:#d8c6a1}
${S} h1,${S} h2,${S} h3{font-family:var(--display);color:#fffaf0}
${S} h1{font-size:clamp(42px,5.2vw,68px);line-height:1.22;letter-spacing:-.025em;max-width:900px}
${S} h2{font-size:clamp(30px,3.4vw,46px);line-height:1.28;letter-spacing:-.018em;margin-bottom:16px}
${S} h3{font-size:18px;line-height:1.4;letter-spacing:-.01em}
${S} p,${S} li{color:#c8d1dc;line-height:1.62}
${S} .lead{color:#e6e2d6;font-size:clamp(17px,1.8vw,22px);max-width:920px}
${S} .eyebrow{background:none;color:#f1dfb5;-webkit-text-fill-color:currentColor;letter-spacing:.13em;font-size:11.5px;font-weight:700}
${S} .eyebrow::before{width:34px;height:1px;background:#d9b56e;margin-bottom:4px}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#f1dfb5;-webkit-text-fill-color:currentColor;animation:none}
${S} .content{position:relative;z-index:1;padding:18px 0 6px}
${S} .content::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,#f1dfb5,#b98a40 55%,transparent);opacity:.7;pointer-events:none}
${S} .content::after{content:"";position:absolute;left:11px;top:0;width:1px;bottom:12%;background:rgba(217,181,110,.25);pointer-events:none}
${S} .tag,${S} .pill{border-radius:0;background:rgba(7,24,45,.55);color:#f1dfb5;border:1px solid rgba(217,181,110,.55);backdrop-filter:none;letter-spacing:.04em}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{border-radius:2px;background:
  linear-gradient(145deg,rgba(18,52,84,.96),rgba(8,28,51,.96));
  border:1px solid rgba(217,181,110,.3);box-shadow:0 16px 38px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.05);backdrop-filter:none;position:relative;overflow:hidden}
${S} .card::before,${S} .era::before,${S} .flow-step::before{content:"";position:absolute;left:0;top:0;width:100%;height:3px;background:linear-gradient(90deg,#d9b56e,transparent 75%)}
${S} .card::after{content:"";position:absolute;right:-42px;bottom:-42px;width:108px;height:108px;border:1px solid rgba(217,181,110,.16);transform:rotate(45deg)}
${S} .card:hover{transform:translateY(-4px);border-color:rgba(241,223,181,.7)}
${S} .mini-table{border-radius:2px;background:rgba(7,24,45,.56);border:1px solid rgba(217,181,110,.3);box-shadow:0 16px 34px rgba(0,0,0,.2);backdrop-filter:none}
${S} .mini-table th{background:#7d571f;color:#fff8e8;letter-spacing:.05em;text-transform:none;font-size:13.5px;border-bottom:1px solid #f1dfb5}
${S} .mini-table td{color:#e8e1d2;border-bottom-color:rgba(217,181,110,.2);font-size:15px}
${S} .mini-table tr:nth-child(even) td{background:rgba(255,255,255,.025)}
${S} .mini-table tr:last-child td{border-bottom:0}
${S} .mini-table strong{color:#fffaf0}
${S} .fill{background:linear-gradient(90deg,#c79a4e,#f1dfb5)}
${S} .track{background:rgba(255,255,255,.12)}
${S} .bar label{color:#e9dfcb}
${S} .bar strong{color:#f1dfb5}
${S} .status{color:#e9dfcb}
${S} .status::before{box-shadow:0 0 0 3px rgba(255,255,255,.08)}
${S} .media{border-radius:2px;border:1px solid rgba(217,181,110,.62);box-shadow:0 24px 55px rgba(0,0,0,.36);background:#102c4e;overflow:hidden}
${S} .media::after{content:"";position:absolute;inset:7px;border:1px solid rgba(255,246,224,.28);pointer-events:none}
${S} .media .credit{left:auto;right:8px;top:8px;bottom:auto;background:#06162a;color:#fff;border:1px solid rgba(217,181,110,.25);font-size:13.5px;line-height:1.4}
${S} .slide.active [data-animate]{animation-name:formalFileIn;animation-duration:.82s}
${S} .slide.active [data-words] .w{animation-name:formalWordIn;animation-duration:.9s}
@keyframes formalFileIn{from{opacity:0;transform:translateY(20px);clip-path:inset(0 0 100% 0)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes formalWordIn{from{opacity:0;transform:translateY(.38em);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
${S} .formal-rule{position:relative;height:1px;background:linear-gradient(90deg,transparent,#d9b56e 18%,#f1dfb5 50%,#d9b56e 82%,transparent);overflow:hidden;margin:18px 0}
${S} .formal-rule::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent);transform:translateX(-110%)}
${S} .slide.active .formal-rule::after{animation:formalSheen 1.5s cubic-bezier(.2,.7,.2,1) .35s both}
@keyframes formalSheen{to{transform:translateX(110%)}}

/* cover: board dossier with a framed rail transit evidence plate on the left */
${S} .formal-cover-slide{--cover-ink:#fffaf0;--cover-muted:#e0d7c5;background:
  radial-gradient(ellipse 48% 58% at 90% 8%,rgba(141,49,67,.34),transparent 62%),
  radial-gradient(ellipse 52% 65% at 5% 100%,rgba(27,90,116,.28),transparent 68%),
  linear-gradient(115deg,#07182d 0 55%,#0d2849 55% 100%)!important;padding-top:34px}
${S} .formal-cover-slide::before{inset:14px;height:auto;background:
  repeating-linear-gradient(90deg,rgba(241,223,181,.035) 0 1px,transparent 1px 76px);border:1px solid rgba(217,181,110,.58);opacity:1;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px))}
${S} .formal-cover-slide .content{max-width:none;padding:12px 0 6px}
${S} .formal-cover{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);grid-template-rows:1fr auto;gap:14px 36px;align-items:center;padding:8px 4px 10px 18px}
${S} .formal-cover-copy{grid-column:2;grid-row:1;align-self:end;padding:0}
${S} .formal-cover-copy .eyebrow{margin-bottom:6px}
${S} .formal-cover h1{font-size:clamp(38px,4.1vw,51px);line-height:1.26;margin:0}
${S} .formal-cover .formal-rule{height:1px;margin:12px 0}
${S} .formal-cover .lead{font-size:clamp(16px,1.55vw,19px);line-height:1.55;margin-top:0;max-width:680px}
${S} .formal-cover-meta{display:flex;flex-wrap:wrap;gap:10px 24px;margin-top:14px;font-size:13.5px;line-height:1.45;color:#eee5d3}
${S} .formal-cover-meta b{color:#f1dfb5;font-weight:700}
${S} .formal-doc-card{grid-column:2;grid-row:2;align-self:start;justify-self:start;position:relative;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:14px;align-items:center;width:min(100%,440px);min-height:0;padding:14px 18px 13px;background:linear-gradient(160deg,rgba(247,241,230,.97),rgba(231,216,187,.95));color:#122744;border:1px solid #f1dfb5;box-shadow:12px 14px 34px rgba(0,0,0,.34);transform:rotate(.35deg)}
${S} .formal-doc-card::before{content:"";position:absolute;inset:6px;border:1px solid rgba(18,39,68,.24);pointer-events:none}
${S} .formal-doc-card .formal-doc-kicker{grid-column:1/-1;display:block;margin:0 0 5px;font-size:12px;line-height:1.35;letter-spacing:.14em;font-weight:800;color:#6f2435}
${S} .formal-doc-card b{display:block;font-family:var(--display);font-size:50px;line-height:1;color:#122744;letter-spacing:-.06em}
${S} .formal-doc-card span{display:block;font-size:13.5px;line-height:1.35;font-weight:700;color:#6f2435}
${S} .formal-doc-card small{display:block;font-size:13px;line-height:1.45;color:#304159;margin-top:2px}
${S} .formal-doc-card i{display:none}
${S} .formal-rail-exhibit{grid-column:1;grid-row:1/3;align-self:center;position:relative;margin:0;width:100%;height:368px;overflow:hidden;border:1px solid rgba(217,181,110,.62);box-shadow:0 22px 46px rgba(0,0,0,.36);background:#0a233f}
${S} .formal-rail-exhibit::before{content:"";position:absolute;inset:7px;z-index:2;border:1px solid rgba(255,246,224,.28);pointer-events:none}
${S} .formal-rail-exhibit::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(5,19,36,.38),transparent 42%,rgba(5,19,36,.22)),linear-gradient(0deg,rgba(5,19,36,.74),transparent 46%);pointer-events:none}
${S} .formal-rail-exhibit img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 54%;filter:saturate(.9) contrast(1.03)}
${S} .formal-rail-exhibit .credit{position:absolute;left:auto;right:12px;top:12px;bottom:auto;z-index:4;background:#06162a;color:#fff;border:1px solid rgba(217,181,110,.32);font-size:13px;line-height:1.35;max-width:calc(100% - 24px)}
${S} .formal-rail-plate{position:absolute;left:0;bottom:0;z-index:4;max-width:min(360px,84%);padding:11px 16px 12px;background:linear-gradient(90deg,#06162a 0%,rgba(6,22,42,.92) 78%,rgba(6,22,42,0));color:#fff;line-height:1.35}
${S} .formal-rail-plate b{display:block;font-family:var(--display);font-size:12px;letter-spacing:.12em;color:#f1dfb5}
${S} .formal-rail-plate span{display:block;font-size:13.5px;color:#e3dac9;margin-top:2px}

/* agenda as a board paper with a megalithic docket number */
${S} .formal-agenda-page{display:grid;grid-template-columns:minmax(220px,.55fr) minmax(0,1.45fr);gap:48px;align-items:center}
${S} .formal-agenda-hero{position:relative;align-self:stretch;display:flex;flex-direction:column;justify-content:center;padding-left:22px;border-left:1px solid rgba(217,181,110,.3)}
${S} .formal-agenda-hero strong{display:block;font-family:var(--display);font-size:clamp(100px,13vw,174px);line-height:.74;color:rgba(241,223,181,.18);-webkit-text-stroke:0;letter-spacing:-.09em;margin-bottom:22px}
${S} .formal-agenda-hero span{margin-top:0;font-size:13.5px;letter-spacing:.16em;color:#f1dfb5;line-height:1.45}
${S} .formal-agenda-page .agenda{grid-template-columns:1fr;gap:0}
${S} .formal-agenda-page .agenda li{padding:15px 18px;border-bottom:1px solid rgba(217,181,110,.22);background:linear-gradient(90deg,rgba(16,44,78,.75),transparent);transition:background .25s ease,transform .25s ease}
${S} .formal-agenda-page .agenda li:hover{background:linear-gradient(90deg,rgba(141,49,67,.34),transparent);transform:translateX(5px)}
${S} .formal-agenda-page .agenda li>b{color:#f1dfb5;font-family:var(--display);font-size:30px}
${S} .formal-agenda-page .agenda li>span{color:#fffaf0;font-size:19px}
${S} .formal-agenda-page .agenda li>small{color:#c8d1dc}
${S} .formal-note{font-size:13.5px;line-height:1.55;color:#c8d1dc;margin-top:16px}

/* executive spotlight */
${S} .formal-spot{grid-template-columns:minmax(0,1.14fr) minmax(0,.86fr);gap:54px}
${S} .formal-spot .spot-num{display:flex;align-items:flex-end;flex-wrap:wrap;gap:12px;color:#f1dfb5;font-size:clamp(92px,12vw,176px);line-height:1.06;letter-spacing:-.07em}
${S} .formal-spot .spot-num small{display:block;max-width:220px;font-size:13.5px;line-height:1.5;letter-spacing:.02em;color:#d8c6a1;margin:0 0 14px;font-weight:600}
${S} .formal-fact-stack{display:grid;gap:12px}
${S} .formal-fact{display:grid;grid-template-columns:54px 1fr;gap:14px;align-items:center;padding:17px 18px;background:linear-gradient(100deg,rgba(13,40,73,.96),rgba(10,32,58,.9));border:1px solid rgba(217,181,110,.28);box-shadow:0 14px 34px rgba(0,0,0,.2)}
${S} .formal-fact .ph-icon{width:27px;height:27px;color:#f1dfb5}
${S} .formal-fact strong{display:block;font-size:21px;color:#fffaf0;font-variant-numeric:tabular-nums}
${S} .formal-fact span{font-size:13.5px;line-height:1.5;color:#d2dae3}
${S} .formal-fact small{display:block;margin-top:3px;color:#b9c6d3;font-size:13.5px;line-height:1.4}
${S} .formal-margin-note{font-size:13.5px;line-height:1.5;color:#b9c6d3;margin-top:14px;letter-spacing:.01em}

/* docket and photo plate */
${S} .formal-docket-page{align-items:center;gap:48px}
${S} .formal-docket-page .docket{gap:0}
${S} .formal-docket-page .dk{padding:13px 0;border-top-color:rgba(217,181,110,.25)}
${S} .formal-docket-page .dk-no{color:#f1dfb5;font-family:var(--display);font-size:24px}
${S} .formal-docket-page .dk h3{color:#fffaf0}
${S} .formal-docket-page .dk p{color:#c8d1dc;font-size:15px;line-height:1.6}
${S} .formal-photo-stack{position:relative;padding:16px 0 22px 20px}
${S} .formal-photo-stack::before{content:"";position:absolute;left:0;top:0;bottom:32px;width:6px;background:linear-gradient(180deg,#f1dfb5,#8d3143)}
${S} .formal-photo-stack::after{content:"";position:absolute;right:-18px;bottom:0;width:62%;height:46%;border:1px solid rgba(217,181,110,.32);z-index:-1}
${S} .formal-photo-stack .media{--ar:4/5;max-height:388px}
${S} .formal-photo-plate{position:absolute;left:2px;bottom:4px;z-index:3;padding:11px 16px;background:#f1dfb5;color:#10223c;border:1px solid #fff8e8;box-shadow:0 12px 26px rgba(0,0,0,.34)}
${S} .formal-photo-plate b{display:block;font-size:13.5px;line-height:1.35;letter-spacing:.08em;color:#6f2435}
${S} .formal-photo-plate span{font-size:13.5px;line-height:1.4;color:#20334e}

/* options: tab strips as filing tabs */
${S} .formal-options .tabs [role=tablist]{gap:0;margin-bottom:18px;border-bottom:1px solid rgba(217,181,110,.24)}
${S} .formal-options .tabs [role=tab]{border-radius:0;border:1px solid rgba(217,181,110,.24);border-bottom:0;background:rgba(7,24,45,.42);color:#d8c6a1;padding:11px 20px;margin-right:6px}
${S} .formal-options .tabs [role=tab][aria-selected=true]{background:#f1dfb5;color:#10223c;border-color:#f1dfb5}
${S} .option-grid{display:grid;grid-template-columns:150px 1fr;gap:26px;align-items:stretch;padding:20px;background:linear-gradient(125deg,rgba(16,44,78,.92),rgba(7,24,45,.88));border:1px solid rgba(217,181,110,.3);box-shadow:0 24px 52px rgba(0,0,0,.3);position:relative;overflow:hidden}
${S} .option-grid::after{content:"";position:absolute;right:-60px;top:-75px;width:230px;height:230px;border:1px solid rgba(217,181,110,.17);border-radius:50%}
${S} .option-mark{display:flex;flex-direction:column;justify-content:center;border-right:1px solid rgba(217,181,110,.28);padding-right:20px}
${S} .option-mark b{display:block;font-family:var(--display);font-size:98px;line-height:.78;color:#f1dfb5;letter-spacing:-.08em;margin-bottom:20px}
${S} .option-mark span{margin-top:0;font-size:13.5px;line-height:1.4;letter-spacing:.11em;color:#d8c6a1}
${S} .option-body h3{font-size:27px;color:#fffaf0;margin-bottom:6px}
${S} .option-body>p{font-size:15px;color:#c8d1dc;max-width:720px}
${S} .option-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:15px 0 4px}
${S} .option-facts>div{padding:11px 12px;border-top:1px solid rgba(217,181,110,.48);background:rgba(255,255,255,.025)}
${S} .option-facts b{display:block;font-size:20px;color:#fffaf0;font-variant-numeric:tabular-nums}
${S} .option-facts span{font-size:13.5px;line-height:1.45;color:#c8d1dc}
${S} .option-grid ul{display:flex;flex-wrap:wrap;gap:6px 18px;padding-left:18px;font-size:13.5px;line-height:1.45;color:#d4dbe2;margin-top:12px}
${S} .option-grid li{color:#d4dbe2}

/* finance */
${S} .formal-finance{gap:34px;align-items:center}
${S} .formal-finance .mini-table{font-size:15px}
${S} .formal-return{display:flex;align-items:flex-end;gap:14px;margin:4px 0 15px}
${S} .formal-return b{font-family:var(--display);font-size:58px;line-height:1;color:#f1dfb5;letter-spacing:-.04em}
${S} .formal-return span{max-width:170px;font-size:15px;line-height:1.5;color:#d2dae3;padding-bottom:4px}
${S} .formal-bars{padding:22px;background:linear-gradient(135deg,rgba(16,44,78,.98),rgba(7,24,45,.94));border:1px solid rgba(217,181,110,.3);box-shadow:0 26px 58px rgba(0,0,0,.3);position:relative}
${S} .formal-bars::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,#f1dfb5,#8d3143)}
${S} .formal-bars .bars{margin-top:0}
${S} .formal-bars .bar{grid-template-columns:128px 1fr 46px}
${S} .formal-bars .bar label{font-size:15px}
${S} .formal-bars .bar strong{font-size:15px}
${S} .formal-bars h3{font-size:16px;margin-bottom:18px;color:#f1dfb5;letter-spacing:.06em;text-transform:uppercase}
${S} .formal-bars .footnote{font-size:15px;line-height:1.5;color:#b9c6d3;margin-top:14px}

/* risk bento */
${S} .formal-risk{display:grid;flex:1;min-height:0;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:12px}
${S} .formal-risk .card{min-height:0}
${S} .formal-risk .formal-risk-lead{grid-column:span 2;grid-row:span 2;padding:22px 24px;background:
  radial-gradient(circle at 86% 18%,rgba(141,49,67,.48),transparent 32%),
  linear-gradient(140deg,#173b60,#091f3a 70%)}
${S} .formal-risk .formal-risk-lead .ph-icon{width:36px;height:36px;color:#f1dfb5}
${S} .formal-risk .formal-risk-lead h3{font-size:24px;margin-top:12px}
${S} .formal-risk .formal-risk-lead p{max-width:680px;font-size:15px;line-height:1.5}
${S} .risk-big{display:flex;align-items:baseline;gap:8px;margin-top:18px}
${S} .risk-big b{font-family:var(--display);font-size:56px;line-height:1;color:#f1dfb5}
${S} .risk-big span{font-size:13.5px;line-height:1.4;color:#c8d1dc}
${S} .risk-card .ph-icon{width:24px;height:24px;color:#f1dfb5;margin-bottom:10px}
${S} .risk-card h3{font-size:16px;line-height:1.35}
${S} .risk-card p{font-size:15px;line-height:1.45}
${S} .risk-level{display:inline-block;margin-top:8px;padding:3px 7px;font-size:13.5px;line-height:1.3;font-weight:800;letter-spacing:.06em;border:1px solid rgba(217,181,110,.42);color:#f1dfb5}

/* decision: a document sheet that makes the unresolved choice explicit */
${S} .formal-decision{display:grid;gap:16px;padding:22px 24px;background:linear-gradient(155deg,#f7f1e6,#e9d9bd);color:#10223c;border:2px solid #f1dfb5;box-shadow:16px 20px 46px rgba(0,0,0,.38);position:relative}
${S} .formal-decision::before{content:"";position:absolute;inset:7px;border:1px solid rgba(16,34,60,.23);pointer-events:none}
${S} .formal-decision::after{content:"PROPOSAL / PENDING";position:absolute;right:16px;top:12px;font-size:9px;letter-spacing:.18em;color:#8d3143;font-weight:800}
${S} .formal-decision h3{color:#10223c;font-size:25px}
${S} .formal-decision p{color:#445469;font-size:15px}
${S} .formal-decision .dk{border-top-color:rgba(16,34,60,.18)}
${S} .formal-decision .dk h3{font-size:16px}
${S} .formal-decision .dk p{font-size:12.5px}
${S} .formal-decision .dk-no{color:#8d3143}
${S} .formal-votes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:2px}
${S} .formal-vote{padding:13px 14px;background:rgba(255,255,255,.5);border:1px solid rgba(16,34,60,.23);position:relative}
${S} .formal-vote .ph-icon{width:22px;height:22px;color:#8d3143;margin-bottom:9px}
${S} .formal-vote b{display:block;font-size:15px;color:#10223c;margin-bottom:3px}
${S} .formal-vote span{display:block;font-size:13.5px;line-height:1.45;color:#465366}
${S} .formal-vote small{display:block;margin-top:8px;font-size:13.5px;line-height:1.3;letter-spacing:.08em;color:#6f2435;font-weight:800}
${S} .formal-decision-note{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid rgba(16,34,60,.2);padding-top:12px;font-size:13.5px;line-height:1.45;color:#344154}
${S} .formal-decision-note strong{color:#6f2435;font-size:13.5px}

/* next steps */
${S} .formal-timeline{grid-auto-columns:1fr;gap:16px;padding-top:36px}
${S} .formal-timeline::before{background:linear-gradient(90deg,#f1dfb5,#b98a40 55%,rgba(217,181,110,.2));height:1px}
${S} .formal-timeline li::before{background:#07182d;border-color:#f1dfb5;top:-32px;width:13px;height:13px;box-shadow:0 0 0 5px rgba(217,181,110,.1)}
${S} .formal-timeline time{color:#f1dfb5;font-size:21px}
${S} .formal-timeline strong{color:#fffaf0;font-size:16px;line-height:1.4}
${S} .formal-timeline span{color:#c8d1dc;font-size:13.5px;line-height:1.45}
${S} .formal-step-num{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border:1px solid rgba(217,181,110,.45);color:#f1dfb5;font-size:11px;margin-bottom:10px}

/* closing */
${S} .formal-close{grid-template-columns:minmax(0,1fr) 322px;gap:46px;align-items:center}
${S} .formal-close-copy h2{font-size:clamp(34px,4vw,54px)}
${S} .formal-close-copy{padding:18px 18px 16px;background:linear-gradient(135deg,rgba(10,32,58,.92),rgba(11,35,64,.68));border-left:1px solid rgba(217,181,110,.56);box-shadow:0 20px 42px rgba(0,0,0,.18)}
${S} .formal-contact{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;margin-top:24px;padding:16px 18px;background:rgba(7,24,45,.55);border:1px solid rgba(217,181,110,.3)}
${S} .formal-contact .qr{width:94px;border:1px solid rgba(217,181,110,.55);border-radius:0}
${S} .formal-contact ul{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:15px;line-height:1.5;color:#f1ece2}
${S} .formal-contact li{display:flex;gap:9px;align-items:center}
${S} .formal-contact .ph-icon{width:17px;height:17px;color:#f1dfb5}
${S} .formal-close .media{--ar:4/5;border-color:rgba(217,181,110,.42)}
${S} .formal-thanks{font-family:var(--display);font-size:13.5px;line-height:1.4;letter-spacing:.14em;color:#d8c6a1;margin-top:16px}
${S} .formal-small{font-size:15px;line-height:1.5;color:#b9c6d3}
${S} .formal-corner{position:absolute;width:88px;height:88px;pointer-events:none;opacity:.6}
${S} .formal-corner.tl{left:32px;top:100px;border-left:1px solid #d9b56e;border-top:1px solid #d9b56e}
${S} .formal-corner.br{right:32px;bottom:58px;border-right:1px solid #d9b56e;border-bottom:1px solid #d9b56e}
/* readability pass: keep the engraved board-paper system, but give every content column a true gutter */
html${S} .content{padding-left:18px}
html${S} .content::before{left:0}
html${S} .content::after{left:11px}
${S} .mini-table td{font-size:15px}
${S} .formal-note,${S} .formal-margin-note,${S} .formal-fact span,${S} .formal-fact small,
${S} .formal-return span,${S} .formal-bars .bar label,${S} .formal-bars .bar strong,
${S} .formal-risk .formal-risk-lead p,${S} .risk-big span,${S} .risk-card p,
${S} .formal-decision p,${S} .formal-decision .dk p,${S} .formal-vote span,
${S} .formal-decision-note,${S} .formal-decision-note strong,${S} .formal-timeline span,
${S} .formal-contact ul{font-size:15px;line-height:1.55}
${S} .formal-docket-page .dk p{font-size:15px;line-height:1.58}
${S} .option-body>p{font-size:15.5px;line-height:1.58}
${S} .option-facts span,${S} .option-grid ul{font-size:15px;line-height:1.5}
${S} .formal-finance .mini-table{font-size:15px}
${S} .formal-bars .footnote{font-size:15px;line-height:1.5}
${S} .risk-level{font-size:13.5px}
${S} .formal-fact{padding:15px 18px}
@media(max-width:1000px){
  ${S} .formal-cover,${S} .formal-close{grid-template-columns:1fr}
  ${S} .formal-cover{grid-template-rows:auto;gap:18px}
  ${S} .formal-agenda-page{grid-template-columns:1fr;gap:18px}
  ${S} .formal-agenda-hero{display:flex;padding-left:0;border-left:0}
  ${S} .formal-agenda-hero strong{font-size:100px;margin-bottom:12px}
  ${S} .option-grid{grid-template-columns:120px 1fr}
  ${S} .formal-risk{grid-template-columns:repeat(2,1fr);grid-template-rows:none}
  ${S} .formal-risk .formal-risk-lead{grid-column:span 2;grid-row:auto}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 24px;background:radial-gradient(ellipse at 92% 6%,rgba(141,49,67,.32),transparent 45%),linear-gradient(155deg,#07182d,#0b2440)}
  ${S} .header{margin:-4px -10px 0;padding:8px 10px 12px;background:linear-gradient(90deg,rgba(6,22,42,.97),rgba(8,29,54,.56) 78%,rgba(8,29,54,.18))}
  ${S} .slide::before{inset:10px}
  html${S} .content{padding-left:0}
  ${S} .content::before,${S} .content::after{display:none}
  ${S} .formal-cover{display:flex!important;flex-direction:column;align-items:stretch;gap:16px;padding:4px 0 8px}
  ${S} .formal-rail-exhibit{order:-1;height:236px;min-height:236px;align-self:stretch}
  ${S} .formal-cover h1{font-size:clamp(36px,10.8vw,50px)}
  ${S} .formal-doc-card{order:2;transform:none;min-height:0;width:100%}
  ${S} .formal-rail-exhibit .credit{right:10px;top:10px;font-size:12px;max-width:calc(100% - 20px)}
  ${S} .formal-rail-plate{max-width:90%;padding:9px 12px 10px}
  ${S} .formal-spot{grid-template-columns:1fr}
  ${S} .formal-fact-stack{grid-template-columns:1fr}
  ${S} .option-grid{grid-template-columns:1fr}
  ${S} .option-mark{border-right:0;border-bottom:1px solid rgba(217,181,110,.28);padding:0 0 12px;display:block}
  ${S} .option-mark b{font-size:64px}
  ${S} .option-facts{grid-template-columns:1fr}
  ${S} .formal-risk{grid-template-columns:1fr;grid-template-rows:auto;flex:none}
  ${S} .formal-risk .formal-risk-lead{grid-column:auto;grid-row:auto}
  ${S} .formal-votes{grid-template-columns:1fr}
  ${S} .formal-decision-note{display:block}
  ${S} .formal-timeline{padding-top:0;padding-left:28px}
  ${S} .formal-timeline li::before{left:-26px;top:6px}
  ${S} .formal-close .media{--ar:16/10}
  ${S} .formal-contact{grid-template-columns:1fr}
  ${S} .formal-corner{display:none}
}
@media print{${S} .slide{background:#07182d;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`,
  slides: String.raw`
<section class="slide s-cover formal-cover-slide active">
  ${head("01", "วาระที่ 4 · เรื่องเพื่อพิจารณา", "การอนุมัติโครงการลงทุน")}
  <div class="content formal-cover">
    <figure class="formal-rail-exhibit" data-animate>
      <img class="kb" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Bangkok_BTS_Skytrain_EMU-A2%2C_Phaya_Thai_%2820240701%29_%2854222548016%29.jpg/1920px-Bangkok_BTS_Skytrain_EMU-A2%2C_Phaya_Thai_%2820240701%29_%2854222548016%29.jpg" alt="รถไฟฟ้าบีทีเอส EMU-A2 ใกล้สถานีพญาไท กรุงเทพมหานคร" width="1920" height="1280" fetchpriority="high">
      <figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Bangkok_BTS_Skytrain_EMU-A2,_Phaya_Thai_(20240701)_(54222548016).jpg" target="_blank" rel="noopener">ภาพ: Takeshi Aida / Wikimedia Commons (CC BY-SA 2.0)</a></figcaption>
      <div class="formal-rail-plate"><b>ระบบขนส่งมวลชนทางราง</b><span>ภาพประกอบรถไฟฟ้าบริเวณสถานีพญาไท</span></div>
    </figure>
    <div class="formal-cover-copy">
      <div class="eyebrow" data-animate>เอกสารประกอบการประชุมคณะกรรมการ</div>
      <h1 data-words>โครงการ<br><span class="nobr">รถไฟฟ้ารางเบา</span><br>ส่วนต่อขยายตะวันออก</h1>
      <div class="formal-rule" data-animate></div>
      <p class="lead" data-animate>ขออนุมัติกรอบวงเงินลงทุน 3,850 ล้านบาท<br>และเริ่มกระบวนการจัดซื้อจัดจ้าง<span class="nobr">แบบสองขั้นตอน</span></p>
      <div class="formal-cover-meta" data-animate>
        <span><b>เสนอ</b> คณะกรรมการลงทุน</span>
        <span><b>ครั้งที่</b> 4/2569</span>
        <span><b>วันที่</b> 18 ธันวาคม 2569</span>
      </div>
    </div>
    <aside class="formal-doc-card" data-animate>
      <span class="formal-doc-kicker">เอกสารประกอบการประชุม</span>
      <b>04</b>
      <div><span>เอกสารตัวอย่าง</span><small>ข้อมูลและองค์กรเป็นสมมติ<br>ยังไม่มีการอนุมัติโครงการ</small></div>
    </aside>
  </div>
  ${foot("บรรษัทโครงสร้างพื้นฐานแห่งชาติ (ตัวอย่าง) · เอกสารเพื่อการพิจารณา", "01")}
</section>

<section class="slide">
  ${head("02", "ระเบียบวาระ", "ลำดับการพิจารณา")}
  <div class="content formal-agenda-page">
    <div class="formal-agenda-hero" data-animate aria-hidden="true">
      <strong>04</strong>
      <span>AGENDA · BOARD DECISION</span>
    </div>
    <div>
      <div class="eyebrow" data-animate>คณะกรรมการลงทุน</div>
      <h2 data-words>ระเบียบวาระการพิจารณา</h2>
      <ol class="agenda" data-animate>
        <li><b>01</b><span>บทสรุปผู้บริหาร</span><small>กรอบวงเงิน ผลตอบแทนที่คาดหมาย และเงื่อนไขสำคัญ</small></li>
        <li><b>02</b><span>ข้อเท็จจริงและทางเลือก</span><small>ความเป็นมา ทางเลือกการลงทุน และผลเปรียบเทียบ</small></li>
        <li><b>03</b><span>ผลกระทบทางการเงินและความเสี่ยง</span><small>โครงสร้างเงินลงทุน ความอ่อนไหว และแนวทางบริหาร</small></li>
        <li><b>04</b><span>ข้อเสนอเพื่อพิจารณา</span><small>มติที่เป็นไปได้ และแผนดำเนินการหลังการพิจารณา</small></li>
      </ol>
      <p class="formal-note" data-animate>เอกสารนี้จัดทำเพื่อประกอบการพิจารณาเท่านั้น มติของคณะกรรมการจะถูกบันทึกภายหลังการประชุม</p>
    </div>
  </div>
  ${foot("ระเบียบวาระการพิจารณา", "02")}
</section>

<section class="slide">
  ${head("03", "บทสรุปผู้บริหาร", "ข้อเสนอหลัก")}
  <div class="content l-spotlight formal-spot">
    <div>
      <div class="eyebrow" data-animate>กรอบเงินลงทุนที่ขออนุมัติ</div>
      <div class="spot-num" data-animate><span data-count="3850">3,850</span><small>ล้านบาท · รวมภาษีและเงินสำรอง</small></div>
      <p class="lead" data-animate>ส่วนต่อขยาย 7.4 กิโลเมตร 6 สถานี เชื่อมศูนย์บริการประชาชนกับย่านพาณิชย์หลัก และเปิดให้บริการตามแผนในปี 2573</p>
      <p class="formal-margin-note" data-animate>ตัวเลขและผลการศึกษาทั้งหมดเป็นข้อมูลตัวอย่างสำหรับจัดวางเทมเพลต</p>
    </div>
    <div class="formal-fact-stack">
      <div class="formal-fact" data-animate>${I("users-three")}<div><strong>86,000 คน/วัน</strong><span>ปริมาณผู้โดยสารที่คาดหมายในปีแรก</span><small>ประมาณการตามแบบจำลองตัวอย่าง</small></div></div>
      <div class="formal-fact" data-animate>${I("clock-countdown")}<div><strong>48 เดือน</strong><span>ระยะเวลาก่อสร้างและทดสอบระบบ</span><small>เริ่มนับถัดจากลงนามสัญญา</small></div></div>
      <div class="formal-fact" data-animate>${I("chart-line-up")}<div><strong>9.8%</strong><span>อัตราผลตอบแทนภายในที่คาดหมาย</span><small>กรณีฐาน ไม่รวมผลตอบแทนภายนอก</small></div></div>
      <div class="formal-fact" data-animate>${I("shield-check")}<div><strong>84%</strong><span>ความพร้อมของแบบและสิทธิที่ดิน</span><small>คงเหลือการรื้อย้าย 2 จุด</small></div></div>
    </div>
  </div>
  ${foot("บทสรุปผู้บริหาร", "03")}
</section>

<section class="slide">
  ${head("04", "ข้อเท็จจริงและข้อพิจารณา", "วาระที่ 2")}
  <div class="content l-split wide formal-docket-page">
    <div>
      <div class="eyebrow" data-animate>สาระสำคัญของเรื่อง</div>
      <h2 data-words>ทำไมโครงการนี้<br>จึงควรเข้าสู่การพิจารณา</h2>
      <div class="docket">
        <div class="dk" data-animate><span class="dk-no">01</span><h3>บริบทของปัญหา</h3><p>พื้นที่ตะวันออกมีผู้เดินทางเพิ่มขึ้นต่อเนื่อง แต่ระบบขนส่งหลักยังรองรับได้จำกัดในช่วงเร่งด่วน</p></div>
        <div class="dk" data-animate><span class="dk-no">02</span><h3>ข้อเท็จจริงจากการศึกษา</h3><p>ผลศึกษาความเหมาะสมชี้ว่าเส้นทางนี้ลดเวลาการเดินทางเฉลี่ย 18 นาที และเชื่อมพื้นที่บริการใหม่ 9 แห่ง</p></div>
        <div class="dk" data-animate><span class="dk-no">03</span><h3>เงื่อนไขการพิจารณา</h3><p>ผลตอบแทนขึ้นกับจำนวนผู้โดยสาร การส่งมอบพื้นที่ และต้นทุนระบบที่ยังต้องสรุปเป็นเงื่อนไขในสัญญา</p></div>
      </div>
    </div>
    <div class="formal-photo-stack" data-animate data-tilt="4">
      <figure class="media">
        <img class="kb" src="https://pd.w.org/2022/03/2796228e39dde0ff6.79896736-2048x1536.jpg" alt="เครนก่อสร้างโครงการโครงสร้างพื้นฐาน" loading="lazy">
        <figcaption class="credit">ภาพ: Michael Burridge / WordPress Photo (CC0 1.0)</figcaption>
      </figure>
      <div class="formal-photo-plate"><b>01 / SITE READINESS</b><span>พื้นที่หลักพร้อมเข้าสู่การสำรวจและออกแบบรายละเอียด</span></div>
    </div>
  </div>
  ${foot("ข้อเท็จจริงและข้อพิจารณา", "04")}
</section>

<section class="slide">
  ${head("05", "ทางเลือกการลงทุน", "วาระที่ 2")}
  <div class="content formal-options">
    <div class="eyebrow" data-animate>เปรียบเทียบสามทางเลือก</div>
    <h2 data-words>เลือกกรอบการลงทุน<br>ที่เหมาะกับภาระผูกพัน</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกทางเลือกการลงทุน">
        <button role="tab" id="formal-t1" aria-controls="formal-p1" aria-selected="true">ทางเลือก A</button>
        <button role="tab" id="formal-t2" aria-controls="formal-p2">ทางเลือก B</button>
        <button role="tab" id="formal-t3" aria-controls="formal-p3">ทางเลือก C</button>
      </div>
      <div role="tabpanel" id="formal-p1" aria-labelledby="formal-t1" class="option-grid">
        <div class="option-mark"><b>A</b><span>STATE FUNDED</span></div>
        <div class="option-body">
          <h3>ลงทุนเต็มจำนวนด้วยงบลงทุน</h3>
          <p>ควบคุมต้นทุนและกำหนดมาตรฐานการให้บริการได้ชัดเจน แต่ใช้งบประมาณแผ่นดินต่อเนื่องและมีภาระก่อสร้างเต็มรูปแบบ</p>
          <div class="option-facts"><div><b>3,850</b><span>ล้านบาท วงเงินรวม</span></div><div><b>9.8%</b><span>IRR กรณีฐาน</span></div><div><b>11.4 ปี</b><span>ระยะคืนทุน</span></div></div>
          <ul><li>ควบคุมสัญญาได้ตรงที่</li><li>ความเสี่ยงด้านงบประมาณสูง</li><li>เริ่มงานได้เร็วที่สุด</li></ul>
        </div>
      </div>
      <div role="tabpanel" id="formal-p2" aria-labelledby="formal-t2" class="option-grid" hidden>
        <div class="option-mark"><b>B</b><span>PPP HYBRID</span></div>
        <div class="option-body">
          <h3>ร่วมลงทุนกับภาคเอกชน</h3>
          <p>กระจายภาระเงินลงทุนและรับความเชี่ยวชาญด้านปฏิบัติการ แต่ใช้เวลาคัดเลือกคู่สัญญานานและมีข้อผูกพันระยะยาว</p>
          <div class="option-facts"><div><b>2,310</b><span>ล้านบาท เงินสนับสนุน</span></div><div><b>10.6%</b><span>IRR กรณีฐาน</span></div><div><b>14.2 ปี</b><span>ระยะคืนทุน</span></div></div>
          <ul><li>กระจายความเสี่ยงก่อสร้าง</li><li>โครงสร้างสัญญาซับซ้อน</li><li>ต้องกำหนดระดับการให้บริการให้ชัด</li></ul>
        </div>
      </div>
      <div role="tabpanel" id="formal-p3" aria-labelledby="formal-t3" class="option-grid" hidden>
        <div class="option-mark"><b>C</b><span>PHASED PILOT</span></div>
        <div class="option-body">
          <h3>ลงทุนเป็นเฟสและทดสอบความต้องการ</h3>
          <p>ลดภาระเงินลงทุนเริ่มต้นและใช้ข้อมูลจริงก่อนขยายเพิ่ม แต่ยังไม่แก้ปัญหาคอขวดครบทั้งเส้นทางและอาจเพิ่มต้นทุนรวม</p>
          <div class="option-facts"><div><b>1,420</b><span>ล้านบาท เฟสแรก</span></div><div><b>8.1%</b><span>IRR เฟสแรก</span></div><div><b>7.8 ปี</b><span>ระยะคืนทุน</span></div></div>
          <ul><li>เรียนรู้จากผู้โดยสารจริง</li><li>ผลประโยชน์รวมช้ากว่า</li><li>เสี่ยงต้นทุนก่อสร้างภายหลัง</li></ul>
        </div>
      </div>
    </div>
  </div>
  ${foot("ทางเลือกการลงทุน · เลือกแท็บเพื่อเปรียบเทียบ", "05")}
</section>

<section class="slide">
  ${head("06", "กรอบการเงิน", "วาระที่ 3")}
  <div class="content l-split formal-finance">
    <div>
      <div class="eyebrow" data-animate>ความสมเหตุสมผลทางการเงิน</div>
      <h2 data-words>งบลงทุนและสมมติฐาน<br>ที่คณะกรรมการต้องเห็นชอบ</h2>
      <div class="formal-return" data-animate><b>9.8%</b><span>อัตราผลตอบแทนภายใน<br>กรณีฐาน ก่อนผลกระทบภายนอก</span></div>
      <div class="table-scroll" data-animate>
        <table class="mini-table">
          <thead><tr><th>รายการ</th><th>กรณีฐาน</th><th>กรณีระวัง</th></tr></thead>
          <tbody>
            <tr><td><strong>รายได้โดยสาร</strong></td><td>486 ล้านบาท/ปี</td><td>411 ล้านบาท/ปี</td></tr>
            <tr><td><strong>ค่าใช้จ่ายปฏิบัติการ</strong></td><td>138 ล้านบาท/ปี</td><td>154 ล้านบาท/ปี</td></tr>
            <tr><td><strong>NPV @ 6%</strong></td><td>1,260 ล้านบาท</td><td>540 ล้านบาท</td></tr>
            <tr><td><strong>ระยะคืนทุน</strong></td><td>11.4 ปี</td><td>13.9 ปี</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <aside class="formal-bars" data-animate>
      <h3>โครงสร้างเงินลงทุน</h3>
      <div class="bars">
        <div class="bar"><label>งานโยธา</label><div class="track"><div class="fill" style="--w:48.31%"></div></div><strong>1,860</strong></div>
        <div class="bar"><label>ระบบรถไฟฟ้า</label><div class="track"><div class="fill" style="--w:31.69%"></div></div><strong>1,220</strong></div>
        <div class="bar"><label>สถานีและเชื่อมต่อ</label><div class="track"><div class="fill" style="--w:14.03%"></div></div><strong>540</strong></div>
        <div class="bar"><label>สำรองความเสี่ยง</label><div class="track"><div class="fill" style="--w:5.97%"></div></div><strong>230</strong></div>
      </div>
      <p class="footnote">หน่วย: ล้านบาท · สัดส่วนจากกรอบวงเงิน 3,850 ล้านบาท</p>
    </aside>
  </div>
  ${foot("กรอบการเงินและผลตอบแทน · ตัวเลขตัวอย่าง", "06")}
</section>

<section class="slide">
  ${head("07", "ความเสี่ยง", "วาระที่ 3")}
  <div class="content">
    <div class="eyebrow" data-animate>คณะกรรมการควรให้ความสำคัญ</div>
    <h2 data-words>ความเสี่ยงหลักและ<br>มาตรการควบคุม</h2>
    <div class="bento formal-risk">
      <div class="card formal-risk-lead" data-animate>
        ${I("gauge", "light")}
        <h3>ระดับความเสี่ยงโครงการโดยรวม</h3>
        <div class="risk-big"><b>7.2</b><span>/ 10<br>ต้องบริหารอย่างใกล้ชิด</span></div>
        <p>ความเสี่ยงสูงสุดอยู่ที่การส่งมอบพื้นที่และจำนวนผู้โดยสาร จึงต้องมีเงื่อนไขหยุด ตรวจรับ และปรับสัญญาให้ชัดเจน</p>
      </div>
      <div class="card risk-card" data-animate>${I("map-pin-line")}<h3>การส่งมอบพื้นที่</h3><p>เหลือ 2 จุดที่ยังเจรจา ต้องมีเส้นทางสำรองและวันส่งมอบตามสัญญา</p><span class="risk-level">HIGH</span></div>
      <div class="card risk-card" data-animate>${I("trend-down")}<h3>จำนวนผู้โดยสาร</h3><p>ทดสอบ ±15% และกำหนดเกณฑ์ทบทวนหลังเปิดบริการ 12 เดือน</p><span class="risk-level">MEDIUM</span></div>
      <div class="card risk-card" data-animate>${I("currency-circle-dollar")}<h3>ต้นทุนวัสดุ</h3><p>ล็อกราคาส่วนสำคัญและใช้ดัชนีปรับราคาที่ตรวจสอบได้</p><span class="risk-level">MEDIUM</span></div>
      <div class="card risk-card" data-animate>${I("handshake")}<h3>ขีดความสามารถคู่สัญญา</h3><p>คัดเลือกสองขั้นตอนและกำหนดหลักประกันผลงานตลอดสัญญา</p><span class="risk-level">WATCH</span></div>
    </div>
  </div>
  ${foot("การบริหารความเสี่ยง", "07")}
</section>

<section class="slide">
  ${head("08", "ข้อเสนอเพื่อพิจารณา", "วาระที่ 4")}
  <div class="content">
    <div class="eyebrow" data-animate>มติที่ขอรับการพิจารณา</div>
    <h2 data-words>เลือกแนวทางดำเนินการ<br>ต่อโครงการลงทุน</h2>
    <div class="formal-decision" data-animate>
      <div>
        <h3>ข้อเสนอ: เห็นชอบทางเลือก A และกรอบวงเงิน 3,850 ล้านบาท</h3>
        <p>มอบฝ่ายโครงการจัดทำแผนจัดซื้อจัดจ้างและรายงานความคืบหน้าต่อคณะกรรมการทุกไตรมาส</p>
      </div>
      <div class="formal-votes">
        <div class="formal-vote" data-step="1">${I("check-circle")}<b>เห็นชอบ</b><span>อนุมัติกรอบวงเงินและเริ่มจัดซื้อจัดจ้าง</span><small>OPTION 01</small></div>
        <div class="formal-vote" data-step="2">${I("x-circle")}<b>ไม่เห็นชอบ</b><span>ยุติการศึกษาหรือทบทวนทางเลือกใหม่</span><small>OPTION 02</small></div>
        <div class="formal-vote" data-step="3">${I("arrows-clockwise")}<b>ให้ปรับปรุง</b><span>นำข้อสังเกตกลับไปปรับแบบและเสนอใหม่</span><small>OPTION 03</small></div>
      </div>
      <div class="formal-decision-note" data-step="4"><span>สถานะ: รอการพิจารณาของคณะกรรมการ · ยังไม่มีมติ</span><strong>PROPOSAL / PENDING</strong></div>
    </div>
  </div>
  ${foot("ข้อเสนอเพื่อพิจารณา · ทางเลือกและสถานะการพิจารณา", "08")}
</section>

<section class="slide">
  ${head("09", "แผนดำเนินการ", "หลังการพิจารณา")}
  <div class="content">
    <div class="eyebrow" data-animate>หากรอบการลงทุนได้รับความเห็นชอบ</div>
    <h2 data-words>เส้นทางสี่ช่วง<br>สู่การเริ่มงานก่อสร้าง</h2>
    <ol class="timeline formal-timeline">
      <li data-animate><span class="formal-step-num">01</span><time>ม.ค. 2570</time><strong>จัดทำขอบเขตงาน</strong><span>สรุป Technical Specification และเงื่อนไขสัญญา</span></li>
      <li data-animate><span class="formal-step-num">02</span><time>มี.ค. 2570</time><strong>คัดเลือกคู่สัญญา</strong><span>ดำเนินการสองขั้นตอนและประกาศผลตามระเบียบ</span></li>
      <li data-animate><span class="formal-step-num">03</span><time>มิ.ย. 2570</time><strong>ลงนามและเริ่มก่อสร้าง</strong><span>ส่งมอบพื้นที่และเริ่มงานโยธาตามลำดับ</span></li>
      <li data-animate><span class="formal-step-num">04</span><time>ก.ย. 2573</time><strong>ทดสอบและเปิดบริการ</strong><span>ทดสอบระบบ 120 วันก่อนเปิดให้ประชาชนใช้</span></li>
    </ol>
    <p class="formal-note" data-animate>กำหนดการข้างต้นเป็นกรอบตัวอย่าง ขึ้นอยู่กับมติ เงื่อนไขสัญญา และผลการจัดซื้อจัดจ้าง</p>
  </div>
  ${foot("แผนดำเนินการหลังการพิจารณา", "09")}
</section>

<section class="slide">
  ${head("10", "การติดต่อประสานงาน", "ข้อมูลประกอบ")}
  <div class="content l-split formal-close">
    <div class="formal-close-copy">
      <div class="eyebrow" data-animate>ฝ่ายเลขานุการคณะกรรมการลงทุน</div>
      <h2 data-words>พร้อมรับข้อสังเกต<br>และคำถามเพิ่มเติม</h2>
      <p class="lead" data-animate>เอกสารฉบับเต็ม เอกสารแนบทางกฎหมาย และแบบจำลองทางการเงินเผยแพร่ผ่านช่องทางภายในขององค์กร</p>
      <div class="formal-contact" data-animate>
        <!-- SAMPLE_QR -->
        <ul>
          <li>${I("phone")}<span>โทรศัพท์ภายใน 2200 ต่อ 414</span></li>
          <li>${I("envelope-simple")}<span>board.secretariat@example.org</span></li>
          <li>${I("clock")}<span>ตอบกลับภายใน 2 วันทำการ</span></li>
        </ul>
      </div>
      <div class="formal-thanks">เอกสารเพื่อการพิจารณา · ไม่ใช่หนังสืออนุมัติ</div>
      <p class="formal-small">ข้อมูล ภาพ และบุคคลในเอกสารเป็นตัวอย่างสำหรับจัดวางเทมเพลต</p>
    </div>
    <figure class="media" data-zoom data-animate>
      <img class="kb" src="https://pd.w.org/2022/02/94461fd10a129ab21.38582480-2048x1536.jpg" alt="ห้องประชุมสำหรับการประชุมคณะกรรมการ" loading="lazy">
      <figcaption class="credit">ภาพ: Michael Burridge / WordPress Photo (CC0 1.0)</figcaption>
    </figure>
  </div>
  ${foot("ฝ่ายเลขานุการคณะกรรมการลงทุน", "10")}
</section>
`,
};
