// Classic Archive upgrade: a fiftieth-anniversary ceremony for a fictional foundation.
// Ivory engraving, oxblood/navy ceremony fields, gilded arches and archive photography.
// All people, milestones, honours and the founder quotation are clearly marked sample content.
const S = '[data-style="classic"]';
const I = (name, weight = "thin") => `<span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span>`;
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>มูลนิธิแสงส่องอนาคต (ตัวอย่าง)</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · ครบรอบ ๕๐ ปี</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n}</span></div>`;

export default {
  id: "classic",
  extends: true,
  category: "event",
  register: "storytelling",
  transition: "fade",
  routing: {
    useWhen: "An institution marks an anniversary, honours its history and thanks the people who carried its mission forward",
    fonts: "Cormorant Garamond EN · Pridi TH",
    grammar: "centred ceremonial proportions, ivory engraving, oxblood and navy fields, gilded arches, archive photography, numbered chapters, a founder sample quotation",
    avoid: "fake parchment, excessive gold, invented real people or approvals, novelty crests, modern dashboard card grids",
  },
  credits: "ภาพ: Topher / WordPress Photo (CC0 1.0); Suresh Shinde / WordPress Photo (CC0 1.0); Yam B Chhetri / WordPress Photo (CC0 1.0); Tomek Lach / WordPress Photo (CC0 1.0); bdthemes / WordPress Photo (CC0 1.0)",
  css: String.raw`
html${S}{--a1:#9b2335;--a2:#13233f;--a3:#b48a3a;--grad:linear-gradient(90deg,#9b2335,#b48a3a);--bg0:#e9ddc7;--bg1:#f8f0df;--ink:#202238;--muted:#62574f;--line:rgba(32,34,56,.26);--glass:#f8f0df;--soft:#e5d7bd;--on-a1:#fff9ec;--slide-bg:#f3ead9;--media-r:1px;--person-r:50%;--th-ink:#fff5dc;
  --sans:"Cormorant Garamond","Pridi","Noto Serif Thai",Georgia,serif;--display:"Cormorant Garamond","Pridi","Noto Serif Thai",Georgia,serif}
${S} .bg{background:#e9ddc7}
${S} .bg::after{opacity:.28;background-image:radial-gradient(circle at center,rgba(180,138,58,.58) 1px,transparent 1.5px);background-size:28px 28px;mask-image:linear-gradient(to bottom,transparent,#000 20%,#000 80%,transparent)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:46px 72px 30px;background:
  radial-gradient(ellipse 52% 70% at 96% 7%,rgba(180,138,58,.25),transparent 64%),
  radial-gradient(ellipse 40% 52% at 2% 93%,rgba(155,35,53,.10),transparent 68%),
  linear-gradient(120deg,#f6eedf,#fbf5e9 48%,#ecdfc8);
  background-color:#f3ead9}
${S} .slide::before{inset:17px;height:auto;background:
  repeating-linear-gradient(45deg,rgba(180,138,58,.035) 0 1px,transparent 1px 36px),
  repeating-linear-gradient(-45deg,rgba(19,35,63,.025) 0 1px,transparent 1px 42px);
  border:1px solid rgba(180,138,58,.7);opacity:1;box-shadow:inset 0 0 0 4px #f8f0df,inset 0 0 0 5px rgba(155,35,53,.18)}
${S} .slide::after{right:44px;bottom:-40px;color:transparent;-webkit-text-stroke:1px rgba(155,35,53,.13);font-family:var(--display);font-size:220px;font-weight:600;letter-spacing:-.08em}
${S} .header{position:relative;z-index:4;margin:0;padding:5px 0 11px;border-bottom:1px solid rgba(180,138,58,.56);background:transparent;min-width:0}
${S} .header::after{content:"✦";position:absolute;left:46%;bottom:-12px;padding:0 7px;background:transparent;color:#b48a3a;font-size:15px}
${S} .header .brand{min-width:0;gap:13px}
${S} .header .brand-text{min-width:0}
${S} .header .kicker{min-width:0;max-width:300px;text-align:right;line-height:1.5;color:#5d5048;font-size:11.5px;text-transform:none;letter-spacing:.04em}
${S} .header .kicker b{white-space:normal;background:none;color:#8a2031;-webkit-text-fill-color:currentColor}
${S} .mark{width:47px;height:47px;border-radius:50%;background:#f8f0df;color:#8a2031;border:1px solid #b48a3a;box-shadow:inset 0 0 0 4px #f8f0df,inset 0 0 0 5px rgba(155,35,53,.28),0 8px 20px rgba(32,34,56,.12);font-family:var(--display);font-size:14px;position:relative}
${S} .mark::after{content:"✦";position:absolute;right:-5px;top:-8px;font-size:12px;color:#b48a3a}
${S} .brand-text strong{color:#202238;font-size:14px;letter-spacing:.02em}
${S} .brand-text span{color:#51483f;font-size:10.5px;letter-spacing:.1em}
html${S} .slide:not(.classic-dark) .header .brand-text span{color:#4f453c!important}
@media(min-width:721px){html${S}{--hdr-ink:#202238;--hdr-muted:#6f645a;--hdr-accent:#8a2031}}
${S} .footer{border-top:1px solid rgba(180,138,58,.50);padding-top:8px;color:#6b5f56;font-size:11.5px;position:relative;z-index:4}
${S} .footer span:first-child{color:#8a2031}
${S} h1,${S} h2,${S} h3{font-family:var(--display);color:#202238;letter-spacing:.01em}
${S} h1{font-size:clamp(42px,5vw,66px);line-height:1.26;font-weight:600;max-width:950px}
${S} h2{font-size:clamp(31px,3.4vw,46px);line-height:1.3;font-weight:600;margin-bottom:17px}
${S} h3{font-size:19px;line-height:1.42;font-weight:600}
${S} p,${S} li{color:#62574f;line-height:1.65}
${S} .lead{color:#3d3c4b;font-size:clamp(17px,1.8vw,22px);max-width:880px}
${S} .eyebrow{background:none;color:#8a2031;-webkit-text-fill-color:currentColor;letter-spacing:.18em;font-size:11.5px;font-weight:600;text-transform:uppercase}
${S} .eyebrow::before{content:"✦";width:auto;height:auto;background:none;color:#b48a3a;font-size:12px;margin:0 9px 2px 0}
${S} .grad,${S} .big-number,${S} .banner .num,${S} .quote::before{background:none;color:#9b2335;-webkit-text-fill-color:currentColor;animation:none}
${S} .content{padding:18px 0 6px}
${S} .content::before{content:"";position:absolute;left:-15px;top:8%;bottom:8%;width:1px;background:linear-gradient(180deg,transparent,#b48a3a 16%,#b48a3a 84%,transparent);pointer-events:none}
${S} .content::after{content:"";position:absolute;left:-18px;top:6%;width:7px;height:7px;border:1px solid #b48a3a;transform:rotate(45deg);background:#f8f0df;pointer-events:none}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{border-radius:0;background:linear-gradient(145deg,rgba(250,244,232,.96),rgba(235,222,199,.94));border:1px solid rgba(180,138,58,.6);box-shadow:0 15px 34px rgba(32,34,56,.11),inset 0 0 0 4px rgba(248,240,223,.74),inset 0 0 0 5px rgba(155,35,53,.09);backdrop-filter:none;position:relative;overflow:hidden}
${S} .card::before,${S} .era::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,#b48a3a 18%,#f0dfb9 50%,#b48a3a 82%,transparent)}
${S} .card:hover{transform:translateY(-3px);border-color:#9b2335}
${S} .mini-table{border-radius:0;background:#f8f0df;border:1px solid #b48a3a;box-shadow:0 16px 38px rgba(32,34,56,.12),inset 0 0 0 4px #f8f0df,inset 0 0 0 5px rgba(155,35,53,.12);backdrop-filter:none}
${S} .mini-table th{background:#13233f;color:#f7e6bd;text-transform:none;letter-spacing:.08em;font-size:13.5px;border-bottom:1px solid #b48a3a}
${S} .mini-table td{color:#414353;border-bottom-color:rgba(180,138,58,.28);font-size:15px}
${S} .mini-table tr:nth-child(even) td{background:rgba(180,138,58,.08)}
${S} .mini-table strong{color:#202238}
${S} .media{border-radius:0;border:1px solid #b48a3a;box-shadow:0 18px 42px rgba(32,34,56,.17),inset 0 0 0 5px rgba(248,240,223,.88);overflow:hidden;background:#d8c9ad}
${S} .media::after{content:"";position:absolute;inset:6px;border:1px solid rgba(255,247,225,.62);pointer-events:none}
${S} .media .credit{left:7px;bottom:7px;background:rgba(19,35,63,.9);color:#fff9ec;border:1px solid rgba(180,138,58,.5);font-size:13.5px;line-height:1.35;max-width:calc(100% - 14px)}
${S} .slide.active [data-animate]{animation-name:classicBloom;animation-duration:.9s}
${S} .slide.active [data-words] .w{animation-name:classicWord;animation-duration:1s}
@keyframes classicBloom{from{opacity:0;transform:scale(.975) translateY(12px);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes classicWord{from{opacity:0;transform:translateY(.24em);filter:none}to{opacity:1;transform:none;filter:none}}
${S} .classic-rule{position:relative;height:1px;margin:18px 0;background:linear-gradient(90deg,transparent,#b48a3a 20%,#e7c67d 50%,#b48a3a 80%,transparent);overflow:hidden}
${S} .classic-rule::after{content:"✦";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:0 12px;background:#f8f0df;color:#9b2335;font-size:13px}
${S} .classic-rule.dark::after{background:#13233f;color:#f0dfb9}
${S} .classic-draw{transform:scaleX(0);transform-origin:center;transition:transform 1.15s cubic-bezier(.2,.7,.2,1) .2s}
${S} .slide.active .classic-draw{transform:scaleX(1)}
${S} .classic-crest{display:grid;place-items:center;width:94px;height:94px;margin:0 auto;border:1px solid rgba(180,138,58,.7);border-radius:50%;background:#f8efd9;box-shadow:inset 0 0 0 5px #f8f0df,inset 0 0 0 6px rgba(155,35,53,.2),0 12px 28px rgba(32,34,56,.13);color:#8a2031;position:relative}
${S} .classic-crest::before,${S} .classic-crest::after{content:"";position:absolute;inset:-11px;border:1px solid rgba(180,138,58,.35);border-radius:50%}
${S} .classic-crest::after{inset:-18px;border-style:dashed;opacity:.55}
${S} .classic-crest .ph-icon{width:40px;height:40px}
${S} .classic-dark{--ink:#fff7e7;--muted:#d9c9af;background:radial-gradient(ellipse 66% 74% at 50% 48%,rgba(155,35,53,.30),transparent 68%),linear-gradient(135deg,#0d1b32,#13233f 55%,#281c2a)!important;color:#fff7e7}
${S} .classic-dark::before{border-color:rgba(240,223,185,.62);box-shadow:inset 0 0 0 4px #13233f,inset 0 0 0 5px rgba(180,138,58,.36);background:repeating-linear-gradient(45deg,rgba(240,223,185,.035) 0 1px,transparent 1px 44px)}
${S} .classic-dark::after{-webkit-text-stroke-color:rgba(240,223,185,.10)}
${S} .classic-dark .header{border-bottom-color:rgba(240,223,185,.34)}
${S} .classic-dark .brand-text strong,${S} .classic-dark h1,${S} .classic-dark h2,${S} .classic-dark h3{color:#fff7e7}
${S} .classic-dark .brand-text span,${S} .classic-dark .kicker,${S} .classic-dark .footer{color:#d9c9af!important}
${S} .classic-dark .kicker b{color:#f0dfb9!important}
${S} .classic-dark .mark{background:#13233f;color:#f0dfb9;box-shadow:inset 0 0 0 4px #13233f,inset 0 0 0 5px rgba(240,223,185,.55),0 8px 20px rgba(0,0,0,.25)}
${S} .classic-dark .footer{border-top-color:rgba(240,223,185,.34)}
${S} .classic-dark .footer span{background:transparent!important;color:#f0dfb9!important}
${S} .classic-dark .header .kicker{background:transparent!important}
${S} .classic-dark .footer span:first-child{color:#f0dfb9}
${S} .classic-dark .eyebrow{color:#f0dfb9!important}
${S} .classic-dark .eyebrow::before{color:#b48a3a}
${S} .classic-dark .lead,${S} .classic-dark p,${S} .classic-dark li{color:#e6dac8}
${S} .classic-dark .classic-crest{background:#13233f;box-shadow:inset 0 0 0 5px #13233f,inset 0 0 0 6px rgba(240,223,185,.4),0 12px 28px rgba(0,0,0,.23);color:#f0dfb9}

/* cover */
${S} .classic-cover-slide{--cover-ink:#fff7e7;--cover-muted:#f0dfb9;--hdr-ink:#fff7e7;--hdr-muted:#d9c9af;--hdr-accent:#f0dfb9;--scrim:linear-gradient(180deg,rgba(13,27,50,.48),rgba(13,27,50,.82) 60%,rgba(13,27,50,.9))}
${S} .classic-cover-slide .cover-media::before{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at center,transparent 25%,rgba(13,27,50,.48) 82%),repeating-linear-gradient(90deg,rgba(240,223,185,.045) 0 1px,transparent 1px 88px);pointer-events:none}
${S} .classic-cover-slide .header .kicker{color:#f0dfb9!important}
${S} .classic-cover-slide .header .kicker{background:transparent!important;padding:0;border:0}
${S} .classic-cover-slide h1,${S} .classic-cover-slide h2{color:#fff7e7!important;text-align:center;margin-left:auto;margin-right:auto}
${S} .classic-cover-slide .footer span{background:transparent!important;color:#f0dfb9!important}
${S} .classic-cover{display:grid;place-items:center;text-align:center;max-width:1020px;margin:0 auto;padding-top:20px}
${S} .classic-cover-frame{position:relative;padding:34px 48px 28px;border:1px solid rgba(240,223,185,.66);box-shadow:inset 0 0 0 8px rgba(13,27,50,.40),inset 0 0 0 9px rgba(180,138,58,.58);background:linear-gradient(180deg,rgba(13,27,50,.20),rgba(13,27,50,.48))}
${S} .classic-cover-frame::before,${S} .classic-cover-frame::after{content:"✦";position:absolute;top:-11px;font-size:22px;color:#f0dfb9}
${S} .classic-cover-frame::before{left:20px}
${S} .classic-cover-frame::after{right:20px}
${S} .classic-cover h1{max-width:850px;font-size:clamp(44px,5.8vw,78px);line-height:1.24;text-shadow:0 2px 20px rgba(0,0,0,.25)}
${S} .classic-cover .lead{color:#f4e7d1!important;margin:14px auto 0;text-align:center}
${S} .classic-cover-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 28px;margin-top:22px;color:#f0dfb9;font-size:13.5px}
${S} .classic-cover-credit{left:auto;right:74px;top:116px;bottom:auto;width:max-content;max-width:calc(100% - 148px);background:rgba(13,27,50,.94);color:#fff7e7;font-size:13.5px;line-height:1.35;white-space:normal;border:1px solid rgba(180,138,58,.6);box-sizing:border-box;z-index:3}

/* chapter */
${S} .classic-chapter{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.72fr);align-items:center;gap:48px}
${S} .chapter-fifty{position:relative;display:grid;place-items:center;min-height:360px;text-align:center}
${S} .chapter-fifty b{font-size:clamp(160px,22vw,280px);line-height:.8;font-weight:500;color:transparent;-webkit-text-stroke:1px rgba(240,223,185,.64);letter-spacing:-.08em}
${S} .chapter-fifty span{position:absolute;bottom:32px;font-size:13.5px;line-height:1.5;letter-spacing:.19em;color:#f0dfb9}
${S} .chapter-fifty::before{content:"";position:absolute;inset:18% 5%;border:1px solid rgba(240,223,185,.26);transform:rotate(45deg)}
${S} .chapter-copy h1{font-size:clamp(40px,5.4vw,72px);line-height:1.24;max-width:700px}
${S} .chapter-copy .lead{color:#e6dac8!important}

/* milestones */
${S} .milestone-layout{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(230px,.85fr);gap:44px;align-items:center}
${S} .classic-timeline{padding:0 0 0 34px;gap:13px}
${S} .classic-timeline::before{left:9px;right:auto;top:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,#b48a3a 8%,#9b2335 94%,transparent);transform:scaleY(0);transform-origin:top}
${S} .slide.active .classic-timeline::before{transform:scaleY(1)}
${S} .classic-timeline li{padding:1px 0 4px;border-bottom:1px solid rgba(180,138,58,.20)}
${S} .classic-timeline li::before{top:6px;left:-30px;width:12px;height:12px;background:#f8f0df;border:2px solid #9b2335;box-shadow:0 0 0 4px rgba(180,138,58,.15)}
${S} .classic-timeline time{font-size:22px;color:#8a2031}
${S} .classic-timeline strong{font-size:17px;color:#202238}
${S} .classic-timeline span{font-size:13.5px;line-height:1.55;color:#62574f}
${S} .milestone-emblem{position:relative;min-height:350px;display:grid;place-items:center;text-align:center;border:1px solid #b48a3a;background:#13233f;box-shadow:inset 0 0 0 7px #13233f,inset 0 0 0 8px rgba(240,223,185,.30),0 20px 44px rgba(32,34,56,.2)}
${S} .milestone-emblem .classic-crest{width:116px;height:116px;margin-bottom:18px;background:#13233f;box-shadow:inset 0 0 0 5px #13233f,inset 0 0 0 6px rgba(240,223,185,.4),0 12px 28px rgba(0,0,0,.23);color:#f0dfb9}
${S} .milestone-emblem b{display:block;font-family:var(--display);font-size:82px;line-height:1;color:#f0dfb9;font-weight:500}
${S} .milestone-emblem span{display:block;margin-top:10px;font-size:13.5px;line-height:1.55;color:#e6dac8;max-width:230px}
${S} .milestone-emblem::before,.milestone-emblem::after{content:"✦";position:absolute;color:#b48a3a;font-size:18px}
${S} .milestone-emblem::before{left:12px;top:10px}
${S} .milestone-emblem::after{right:12px;bottom:10px}

/* archive mosaic */
${S} .archive-mosaic{height:min(55vh,470px);gap:10px}
${S} .archive-mosaic .media{border-radius:0;box-shadow:0 16px 32px rgba(32,34,56,.18),inset 0 0 0 5px rgba(248,240,223,.85)}
${S} .archive-mosaic .media::after{inset:5px}
${S} .archive-labels{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:13.5px;line-height:1.5;color:#51483f}
${S} .archive-labels b{color:#8a2031;font-weight:600}
${S} .archive-label{display:flex;align-items:center;gap:7px;padding:5px 9px;background:rgba(248,240,223,.88);border:1px solid rgba(180,138,58,.45)}
${S} .archive-label .ph-icon{width:15px;height:15px;color:#8a2031}

/* founder quote */
${S} .founder-quote{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:48px;align-items:center}
${S} .founder-quote .quote{color:#fff7e7;font-size:clamp(27px,3.3vw,44px);line-height:1.55;font-weight:500}
${S} .founder-quote .quote::before{color:#b48a3a;font-size:110px;line-height:.5}
${S} .founder-mark{padding:24px;border:1px solid rgba(240,223,185,.35);background:rgba(13,27,50,.28);text-align:center}
${S} .founder-mark .classic-crest{margin:0 auto 20px}
${S} .founder-mark b{display:block;font-size:19px;color:#f0dfb9;line-height:1.45}
${S} .founder-mark span{display:block;font-size:13.5px;color:#d9c9af;line-height:1.55;margin-top:5px}
${S} .sample-label{display:inline-block;margin-top:16px;padding:5px 8px;border:1px solid rgba(240,223,185,.4);font-size:13.5px;line-height:1.35;color:#f0dfb9;letter-spacing:.02em}
${S} .quote-signature{margin-top:20px;font-size:15px;line-height:1.55;color:#d9c9af}

/* people */
${S} .people-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;padding:20px 18px;background:radial-gradient(ellipse at 50% 0,rgba(155,35,53,.26),transparent 52%),linear-gradient(145deg,#0d1b32,#13233f 66%,#211b2b);border:1px solid #b48a3a;box-shadow:inset 0 0 0 6px #13233f,inset 0 0 0 7px rgba(240,223,185,.28),0 20px 44px rgba(32,34,56,.19)}
${S} .person .avatar{width:112px;height:128px;margin:0 auto;border-radius:56px 56px 2px 2px;background:#ead6ad;border:1px solid #b48a3a;box-shadow:inset 0 0 0 5px #f8f0df,inset 0 0 0 6px rgba(155,35,53,.16),0 12px 26px rgba(32,34,56,.16);color:#8a2031;font-family:var(--display);font-size:30px;position:relative}
${S} .person .avatar::before{content:"✦";position:absolute;top:10px;left:50%;transform:translateX(-50%);color:#b48a3a;font-size:12px}
${S} .person figcaption{text-align:center;padding:0 5px}
${S} .person strong{font-size:17px;color:#fff7e7}
${S} .person span{font-size:13.5px;line-height:1.5;color:#d9c9af}
${S} .team-note{margin-top:17px;font-size:15.5px;line-height:1.55;color:#51483f}

/* spotlight */
${S} .classic-spot{grid-template-columns:minmax(0,1.1fr) minmax(280px,.9fr);gap:48px}
${S} .classic-spot .spot-num{color:#8a2031;font-size:clamp(80px,11vw,154px);line-height:1.08;font-weight:500;letter-spacing:-.04em}
${S} .classic-spot .spot-num small{display:block;font-size:13.5px;line-height:1.5;letter-spacing:.12em;color:#62574f;margin-top:12px;font-weight:600}
${S} .classic-stat-panel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:18px;background:radial-gradient(ellipse at 50% 0,rgba(180,138,58,.20),transparent 50%),linear-gradient(145deg,#0d1b32,#13233f 66%,#211b2b);border:1px solid #b48a3a;box-shadow:inset 0 0 0 6px #13233f,inset 0 0 0 7px rgba(240,223,185,.25),0 20px 44px rgba(32,34,56,.18)}
${S} .classic-stat{padding:12px 12px;border-top:1px solid rgba(240,223,185,.6);border-bottom:1px solid rgba(240,223,185,.18);background:rgba(13,27,50,.28)}
${S} .classic-stat b{display:block;font-family:var(--display);font-size:29px;line-height:1.1;color:#f0dfb9;font-weight:600}
${S} .classic-stat span{display:block;font-size:13.5px;line-height:1.5;color:#e6dac8;margin-top:3px}
${S} .spot-note{font-size:15.5px;line-height:1.55;color:#62574f;margin-top:16px}

/* honours */
${S} .honours-page .mini-table th{text-align:left}
${S} .honours-page .mini-table td{line-height:1.5}
${S} .honour-caption{display:flex;justify-content:space-between;gap:14px;margin-top:14px;font-size:13.5px;line-height:1.5;color:#62574f}
${S} .honour-caption strong{color:#8a2031}

/* closing */
${S} .classic-gratitude{display:grid;place-items:center;text-align:center;max-width:1000px;margin:0 auto;padding-top:18px}
${S} .classic-gratitude .classic-crest{width:118px;height:118px;margin-bottom:22px;background:#13233f;box-shadow:inset 0 0 0 5px #13233f,inset 0 0 0 6px rgba(240,223,185,.42),0 12px 28px rgba(0,0,0,.25);color:#f0dfb9}
${S} .classic-gratitude h1{color:#fff7e7!important;font-size:clamp(48px,6vw,82px);line-height:1.2;text-align:center}
${S} .classic-gratitude .lead{color:#e6dac8!important;text-align:center;margin:16px auto 0}
${S} .classic-gratitude .classic-rule{width:min(600px,80%);margin:22px auto}
${S} .gratitude-meta{font-size:13.5px;line-height:1.65;color:#f0dfb9;letter-spacing:.06em}
${S} .gratitude-note{font-size:15.5px;line-height:1.55;color:#d9c9af;margin-top:14px}
@media(max-width:1000px){
  ${S} .classic-chapter,${S} .milestone-layout,${S} .founder-quote,${S} .classic-spot{grid-template-columns:1fr}
  ${S} .people-grid{grid-template-columns:repeat(2,1fr)}
  ${S} .folder-fifty{min-height:250px}
  ${S} .chapter-fifty{min-height:250px}
}
@media(max-width:720px){
  ${S} .slide{padding:28px 22px 24px;background:radial-gradient(ellipse at 94% 5%,rgba(180,138,58,.26),transparent 40%),linear-gradient(155deg,#f7efdf,#eee1c9)}
  ${S} .slide::before{inset:9px}
  ${S} .content::before,${S} .content::after{display:none}
  ${S} .classic-cover .content{max-width:none}
  ${S} .classic-cover-frame{padding:24px 18px;background:rgba(13,27,50,.45)}
  ${S} .classic-cover h1{font-size:clamp(38px,12vw,54px)}
  ${S} .classic-cover-credit{right:18px;top:98px;bottom:auto;left:auto;max-width:calc(100% - 36px);font-size:12.5px;line-height:1.35}
  ${S} .classic-chapter{padding-top:4px}
  ${S} .chapter-fifty{display:none}
  ${S} .classic-timeline{padding-top:0}
  ${S} .classic-dark .brand-text strong,${S} .classic-dark .brand-text span,${S} .classic-dark .kicker{color:#fff7e7!important}
  ${S} .classic-stat-panel{grid-template-columns:1fr}
  ${S} .archive-mosaic{height:auto;grid-template-columns:1fr!important}
  ${S} .archive-mosaic .media{aspect-ratio:4/3;height:auto}
  ${S} .archive-labels{display:grid;gap:7px}
  ${S} .people-grid{grid-template-columns:1fr}
  ${S} .person{display:grid;grid-template-columns:110px 1fr;align-items:center;text-align:left}
  ${S} .person .avatar{width:82px;height:94px;margin:0}
  ${S} .person figcaption{text-align:left;padding:0 0 0 8px}
  ${S} .classic-stat-panel{grid-template-columns:1fr}
  ${S} .honour-caption{display:block}
  ${S} .classic-gratitude{padding-top:4px}
  ${S} .classic-gratitude h1{font-size:clamp(40px,13vw,62px)}
}
@media print{${S} .slide{print-color-adjust:exact;-webkit-print-color-adjust:exact}${S} .classic-timeline::before{transform:none!important}}
`,
  slides: String.raw`
<section class="slide s-cover classic-cover-slide classic-dark active">
  <div class="cover-media"><img class="kb" src="https://pd.w.org/2022/12/31263a0cc368565a9.07619361-2048x1536.jpg" alt="อาคารมหาวิทยาลัยสถาปัตยกรรมคลาสสิกสำหรับภาพประกอบงานครบรอบ" fetchpriority="high"></div>
  <span class="credit classic-cover-credit">ภาพ: Topher / WordPress Photo (CC0 1.0)</span>
  ${head("๐๑", "พิธีครบรอบ", "ห้าทศวรรษแห่งการดูแล")}
  <div class="content classic-cover">
    <div class="classic-cover-frame" data-animate>
      <div class="classic-crest" role="img" aria-label="ตำแหน่งตราสัญลักษณ์ของมูลนิธิ (แทนที่ด้วยตราจริงขององค์กร)">${I("seal-check", "light")}</div>
      <div class="eyebrow">๒๕๒๖–๒๕๗๖ · ห้าทศวรรษ</div>
      <h1 data-words>แสงส่องอนาคต<br>ห้าทศวรรษแห่งการดูแล</h1>
      <div class="classic-rule" data-animate></div>
      <p class="lead" data-animate>พิธีครบรอบ ๕๐ ปีมูลนิธิแสงส่องอนาคต (ตัวอย่าง) ขอเชิญร่วมระลึกถึงผู้ก่อตั้ง ผู้สนับสนุน และผู้ได้รับโอกาสตลอดห้าทศวรรษ</p>
      <div class="classic-cover-meta" data-animate><span><b>วันพิธี</b> ๑๔ ธันวาคม ๒๕๗๖</span><span><b>สถานที่</b> หอประชุมกิตติคุณ</span><span><b>เวลา</b> ๑๗.๐๐ น.</span></div>
    </div>
  </div>
  ${foot("มูลนิธิแสงส่องอนาคต (ตัวอย่าง) · พิธีครบรอบ ๕๐ ปี", "๐๑")}
</section>

<section class="slide classic-dark">
  ${head("๐๒", "บทที่หนึ่ง", "ประวัติและความต่อเนื่อง")}
  <div class="content classic-chapter">
    <div class="chapter-copy">
      <div class="eyebrow" data-animate>บทที่หนึ่ง · จุดเริ่มต้น</div>
      <h1 data-words>จากห้องเรียนเล็ก ๆ<br>สู่ห้าทศวรรษ<br>ของโอกาส</h1>
      <p class="lead" data-animate>เรื่องราวของคนที่เชื่อว่าการศึกษาและความเมตตา จะเติบโตเป็นอนาคตที่ถูกส่งต่อจากรุ่นสู่รุ่น</p>
      <div class="classic-rule dark" data-animate></div>
    </div>
    <div class="chapter-fifty" data-animate aria-hidden="true">
      <b>๕๐</b>
      <span>YEARS OF CONTINUITY</span>
    </div>
  </div>
  ${foot("บทที่หนึ่ง · จุดเริ่มต้น", "๐๒")}
</section>

<section class="slide">
  ${head("๐๓", "เส้นทางของเรา", "เหตุการณ์สำคัญ")}
  <div class="content milestone-layout">
    <div>
      <div class="eyebrow" data-animate>เส้นทางห้าทศวรรษ</div>
      <h2 data-words>ทุกก้าวเดิน<br>ที่มีผู้ส่งต่อความหวัง</h2>
      <ol class="timeline vertical classic-timeline">
        <li data-animate data-step="1"><time>๒๕๒๖</time><strong>ก่อตั้งมูลนิธิ</strong><span>เริ่มจากกองทุนการศึกษาขนาดเล็กสำหรับนักเรียนในพื้นที่ห่างไกล</span></li>
        <li data-animate data-step="2"><time>๒๕๔๐</time><strong>ขยายสู่การเรียนรู้ตลอดชีวิต</strong><span>เปิดหลักสูตรวิชาชีพและศูนย์แนะแนวสำหรับเยาวชน</span></li>
        <li data-animate data-step="3"><time>๒๕๕๔</time><strong>สร้างเครือข่ายอาสาสมัคร</strong><span>เชื่อมครู พี่เลี้ยง และศิษย์เก่าใน ๑๘ จังหวัด</span></li>
        <li data-animate data-step="4"><time>๒๕๖๙</time><strong>เปิดบ้านการเรียนรู้แห่งใหม่</strong><span>พื้นที่พบปะสำหรับทุกวัยและทุกเส้นทางการเรียนรู้</span></li>
      </ol>
    </div>
    <aside class="milestone-emblem" data-animate>
      <div class="classic-crest">${I("tree-evergreen", "light")}</div>
      <b>๕๐</b>
      <span>ปีแห่งการดูแล<br>และส่งต่อโอกาส</span>
    </aside>
  </div>
  ${foot("เส้นทางของเรา · ห้าเหตุการณ์สำคัญในห้าทศวรรษ", "๐๓")}
</section>

<section class="slide">
  ${head("๐๔", "จดหมายเหตุ", "ภาพความทรงจำ")}
  <div class="content">
    <div class="eyebrow" data-animate>จากหอจดหมายเหตุของมูลนิธิ (ตัวอย่าง)</div>
    <h2 data-words>บทบันทึกที่ยังมีลมหายใจ</h2>
    <div class="mosaic archive-mosaic" data-animate>
      <figure class="media" data-zoom>
        <img class="kb" src="https://pd.w.org/2022/05/111627d1ee5a7b753.04602229-2048x1152.jpg" alt="อาคารมหาวิทยาลัยแบบคลาสสิกในจดหมายเหตุภาพ" loading="lazy">
        <figcaption class="credit">ภาพ: Suresh Shinde / WordPress Photo (CC0 1.0)</figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img class="kb" src="https://pd.w.org/2025/05/3236819c064b7b493.59274750-1536x2048.jpeg" alt="ชั้นหนังสือในหอสมุดจากภาพจดหมายเหตุ" loading="lazy">
        <figcaption class="credit">ภาพ: Yam B Chhetri / WordPress Photo (CC0 1.0)</figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img class="kb" src="https://pd.w.org/2023/05/12645e1af362b730.61678295-2048x1365.jpg" alt="นักเรียนเดินลงบันไดในอาคารเรียน" loading="lazy">
        <figcaption class="credit">ภาพ: Tomek Lach / WordPress Photo (CC0 1.0)</figcaption>
      </figure>
      <figure class="media" data-zoom>
        <img class="kb" src="https://pd.w.org/2024/02/8865cef2bbb06072.41463607-2048x1421.jpg" alt="อาคารประวัติศาสตร์ท่ามกลางสนามหญ้า" loading="lazy">
        <figcaption class="credit">ภาพ: bdthemes / WordPress Photo (CC0 1.0)</figcaption>
      </figure>
    </div>
    <div class="archive-labels" data-animate>
      <span class="archive-label">${I("images")}<b>ภาพประกอบตัวอย่าง</b> · คลิกภาพเพื่อขยาย</span>
      <span>บันทึกของห้องสมุดและพื้นที่การเรียนรู้ · หอจดหมายเหตุตัวอย่าง</span>
    </div>
  </div>
  ${foot("จดหมายเหตุ · ภาพประกอบเพื่อจัดวางเทมเพลต", "๐๔")}
</section>

<section class="slide classic-dark">
  ${head("๐๕", "เสียงของผู้ก่อตั้ง", "ข้อความตัวอย่าง")}
  <div class="content founder-quote">
    <div class="founder-mark" data-animate>
      <div class="classic-crest">${I("quotes", "light")}</div>
      <b>ศาสตราจารย์ ดร. ปริญญา เมตตาธรรม</b>
      <span>ผู้ก่อตั้งมูลนิธิ (ชื่อและข้อความตัวอย่าง)<br>ไม่ใช่บุคคลหรือคำกล่าวอ้างอิงจริง</span>
      <div class="sample-label">SAMPLE QUOTATION</div>
    </div>
    <div>
      <div class="eyebrow" data-animate>สิ่งที่เราส่งต่อ</div>
      <blockquote class="quote" data-words>“เราไม่ได้สร้างอาคารเพื่อให้คนจดจำเรา แต่สร้างที่ที่ทำให้คนหนึ่งคนกล้าฝันต่อได้”</blockquote>
      <p class="quote-signature" data-animate>ข้อความสมมติสำหรับแสดงรูปแบบ · หอจดหมายเหตุมูลนิธิ</p>
      <div class="classic-rule dark" data-animate></div>
    </div>
  </div>
  ${foot("เสียงของผู้ก่อตั้ง · ข้อความตัวอย่างที่ระบุที่มา", "๐๕")}
</section>

<section class="slide">
  ${head("๐๖", "ผู้สืบสาน", "คณะกรรมการและผู้สนับสนุน")}
  <div class="content">
    <div class="eyebrow" data-animate>ผู้อยู่เบื้องหลังความต่อเนื่อง</div>
    <h2 data-words>คณะผู้สืบสาน<br>และผู้ร่วมดูแล</h2>
    <div class="team people-grid">
      <figure class="person" data-animate><div class="avatar" aria-hidden="true">ศร</div><figcaption><strong>ศาสตราจารย์ ศรีรัตน์</strong><span>ประธานกรรมการ (ตัวอย่าง)</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true">อา</div><figcaption><strong>อาจารย์อาทิตยา</strong><span>กรรมการผู้ทรงคุณวุฒิ (ตัวอย่าง)</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true">ธน</div><figcaption><strong>นายธนวัฒน์</strong><span>ผู้แทนศิษย์เก่า (ตัวอย่าง)</span></figcaption></figure>
      <figure class="person" data-animate><div class="avatar" aria-hidden="true">พร</div><figcaption><strong>นางสาวพรทิพย์</strong><span>ผู้แทนอาสาสมัคร (ตัวอย่าง)</span></figcaption></figure>
    </div>
    <p class="team-note" data-animate>ชื่อ ตำแหน่ง และภาพบุคคลทั้งหมดเป็นตัวอย่างสำหรับการจัดวาง ไม่ได้แสดงถึงบุคคลจริงหรือผู้ดำรงตำแหน่งในองค์กรใด</p>
    <div class="classic-rule" data-animate></div>
  </div>
  ${foot("ผู้สืบสาน · ข้อมูลบุคคลเป็นตัวอย่าง", "๐๖")}
</section>

<section class="slide">
  ${head("๐๗", "ผลลัพธ์แห่งการดูแล", "ตัวเลขที่ส่งต่อ")}
  <div class="content l-spotlight classic-spot">
    <div>
      <div class="eyebrow" data-animate>ผู้ได้รับโอกาสจากทุนการศึกษา</div>
      <div class="spot-num" data-animate data-digits="thai"><span data-count="12480">๑๒,๔๘๐</span><small>คน ตลอดห้าทศวรรษ · ข้อมูลตัวอย่าง</small></div>
      <p class="lead" data-animate>ทุกตัวเลขแทนเรื่องราวของคนหนึ่งคนที่ได้รับแรงสนับสนุน และเลือกส่งต่อโอกาสนั้นให้ผู้อื่น</p>
      <p class="spot-note" data-animate>ตัวอย่างการสรุปผลลัพธ์สำหรับปีครบรอบ ตัวเลขจริงควรมาจากทะเบียนและรายงานที่ตรวจสอบได้</p>
    </div>
    <aside class="classic-stat-panel">
      <div class="classic-stat" data-animate><b>๑๘ จังหวัด</b><span>เครือข่ายอาสาสมัครและครูที่ร่วมดูแลต่อเนื่อง</span></div>
      <div class="classic-stat" data-animate><b>๒๘๐ ทุน</b><span>ทุนการศึกษาใหม่ที่ตั้งเป้าหมายในปีครบรอบ</span></div>
      <div class="classic-stat" data-animate><b>๙๐%</b><span>ผู้รับทุนที่เข้าสู่การศึกษาต่อหรือการทำงานหลังเรียนจบ</span></div>
      <div class="classic-stat" data-animate><b>๕๐ ปี</b><span>ความต่อเนื่องของภารกิจที่ได้รับการส่งต่อ</span></div>
    </aside>
  </div>
  ${foot("ผลลัพธ์แห่งการดูแล · ตัวเลขประกอบตัวอย่าง", "๐๗")}
</section>

<section class="slide honours-page">
  ${head("๐๘", "เกียรติคุณ", "ผู้ที่เราขอบคุณ")}
  <div class="content">
    <div class="eyebrow" data-animate>รางวัลและผู้มีอุปการคุณ · ตัวอย่าง</div>
    <h2 data-words>เกียรติคุณ<br>แห่งการส่งต่อ</h2>
    <table class="mini-table" data-animate>
      <thead><tr><th>รางวัล / เกียรติคุณ</th><th>ผู้รับ (ตัวอย่าง)</th><th>สาขา</th><th>ปี</th></tr></thead>
      <tbody>
        <tr><td><strong>ผู้สืบสานปณิธาน</strong></td><td>ศิษย์เก่าตัวอย่าง ๑</td><td>การศึกษาและชุมชน</td><td>๒๕๗๖</td></tr>
        <tr><td><strong>ครูผู้สร้างโอกาส</strong></td><td>ครูตัวอย่าง ๒</td><td>การเรียนรู้ตลอดชีวิต</td><td>๒๕๗๖</td></tr>
        <tr><td><strong>อาสาสมัครแห่งปี</strong></td><td>อาสาสมัครตัวอย่าง ๓</td><td>การมีส่วนร่วมของเยาวชน</td><td>๒๕๗๖</td></tr>
        <tr><td><strong>ผู้มีอุปการคุณกิตติมศักดิ์</strong></td><td>ผู้สนับสนุนตัวอย่าง ๔</td><td>ทุนการศึกษา</td><td>๒๕๗๖</td></tr>
      </tbody>
    </table>
    <div class="honour-caption" data-animate><span>รายชื่อและปีทั้งหมดเป็นตัวอย่างสำหรับการจัดวางเทมเพลต</span><strong>ขอขอบคุณทุกการส่งต่อ</strong></div>
  </div>
  ${foot("เกียรติคุณ · ข้อมูลตัวอย่าง", "๐๘")}
</section>

<section class="slide classic-dark">
  ${head("๐๙", "คำขอบคุณ", "ครบรอบ ๕๐ ปี")}
  <div class="content classic-gratitude">
    <div class="classic-crest" data-animate>${I("heart-straight", "light")}</div>
    <div class="eyebrow" data-animate>จากรุ่นหนึ่ง สู่รุ่นต่อไป</div>
    <h1 data-words>ขอขอบพระคุณ<br>สำหรับทุกแสงสว่าง</h1>
    <div class="classic-rule dark" data-animate></div>
    <p class="lead" data-animate>ขอบคุณผู้ก่อตั้ง ผู้สนับสนุน ครู อาสาสมัคร และศิษย์เก่าทุกคน ที่ร่วมกันทำให้ห้าทศวรรษนี้มีความหมาย</p>
    <div class="gratitude-meta" data-animate>มูลนิธิแสงส่องอนาคต (ตัวอย่าง)<br>พิธีครบรอบ ๕๐ ปี · ๑๔ ธันวาคม ๒๕๗๖</div>
    <p class="gratitude-note" data-animate>ภาพ บุคคล และเหตุการณ์ในเอกสารนี้เป็นตัวอย่างสำหรับจัดวางเทมเพลต</p>
  </div>
  ${foot("ขอขอบพระคุณ · ครบรอบ ๕๐ ปี", "๐๙")}
</section>
`,
};
