// Acid Pop upgrade: a two-day youth music festival launch. The catalog identity stays chartreuse, purple orbits,
// Unbounded + Mitr, heavy black outlines and fill icons. New signature: a ticket-shaped information system,
// a giant orbit dial and a map that feels like a screen-printed festival handout.
const S = '[data-style="acid"]';
const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>NEON ORBIT · ตัวอย่าง</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · 12–13 ธ.ค. 2026</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 09</span></div>`;

export default {
  id: "acid",
  extends: true,
  category: "event",
  register: "sales",
  transition: "iris",
  routing: {
    useWhen: "A youth music festival, cultural event, or energetic campaign launch needs loud poster energy, ticket logic, and explorable event information",
    fonts: "Unbounded EN · Mitr TH",
    grammar: "chartreuse gradient field, purple orbit discs, black screen-print outlines, chunky pill labels, ticket notches, map pins and sticker-like cards",
    avoid: "low-contrast neon, purple body text, formal corporate language, more than one exclamation per slide, fake sponsors or artist logos",
  },
  credits: "ภาพ: Shixart1985 / Wikimedia Commons (CC BY 2.0); PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)",
  css: String.raw`
html${S}{--a1:#6c2bd9;--a2:#111111;--a3:#ff5fa2;--grad:linear-gradient(90deg,#6c2bd9,#ff5fa2);--bg0:#d6f84c;--bg1:#f4ffd1;--ink:#111111;--muted:#2b3110;--line:#111111;--glass:#fff;--soft:#c3e436;--on-a1:#fff;--slide-bg:#d6f84c;--media-r:26px;--person-r:50%;--th-ink:#111;
  --sans:"Unbounded","Mitr","Leelawadee UI",Tahoma,sans-serif;--display:"Unbounded","Mitr","Arial Black",sans-serif}
${S} .bg{background:
  radial-gradient(circle at 92% 8%,rgba(255,95,162,.35),transparent 20%),
  radial-gradient(circle at 5% 92%,rgba(108,43,217,.26),transparent 30%),
  repeating-linear-gradient(135deg,rgba(17,17,17,.045) 0 1px,transparent 1px 16px),
  linear-gradient(135deg,#e5ff72 0%,#d6f84c 52%,#c1ef35 100%)}
${S} .bg::before{right:-17vh;top:24vh;width:48vh;height:48vh;background:linear-gradient(145deg,#7e42e9,#5520bb);box-shadow:inset 0 0 0 3px #111,inset 0 0 0 14px rgba(255,255,255,.14);transition:transform .7s cubic-bezier(.34,1.56,.64,1)}
${S} .bg::after{opacity:1;mask-image:none;background:
  radial-gradient(circle at 7% 90%,#6c2bd9 0 22px,transparent 23px),
  radial-gradient(circle at 48% 7%,#111 0 8px,transparent 9px),
  radial-gradient(circle at 65% 94%,#6c2bd9 0 11px,transparent 12px),
  radial-gradient(circle at 89% 18%,transparent 0 15px,#111 16px 18px,transparent 19px)}
html${S} body:not(:has(.slide.active:first-child)) .bg::before{transform:translate(7vh,3vh) scale(.78)}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:24px 46px 18px;isolation:isolate}
${S} .slide::before{left:auto;right:-18vh;top:24vh;width:52vh;height:52vh;border:3px solid #111;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.08),transparent 58%);opacity:1;box-shadow:0 0 0 7vh rgba(108,43,217,.06),0 0 0 14vh rgba(17,17,17,.03)}
${S} .slide::after{top:38%;right:38px;bottom:auto;font-family:var(--display);font-size:230px;font-weight:900;color:transparent;-webkit-text-stroke:2px rgba(17,17,17,.18);opacity:1}
${S} .header{padding:3px 0 9px}
${S} .mark{width:44px;height:44px;background:#6c2bd9;color:#fff;border:2px solid #111;box-shadow:4px 4px 0 #ff5fa2}
${S} .brand-text strong{font-size:13px;letter-spacing:.04em;text-transform:uppercase}
${S} .brand-text span{font-size:10px;letter-spacing:.09em}
${S} .kicker{font-size:11px;letter-spacing:.07em}
${S} .footer{border-top:2px solid #111;padding-top:7px;font-size:10.5px;letter-spacing:.05em}
${S} .content{padding:16px 0 4px}
${S} h1,${S} h2,${S} .big-number{font-family:var(--display);font-weight:900;letter-spacing:-.035em}
${S} :is(h1,h2):is(:lang(th),:has([lang="th"])){font-family:"Mitr",sans-serif;font-weight:700;letter-spacing:-.02em}
${S} h1{font-size:clamp(54px,7.3vw,106px);line-height:1.18}
${S} h2{font-size:clamp(32px,4vw,56px);line-height:1.22;margin-bottom:12px}
${S} h3{font-weight:600}
${S} .lead{max-width:760px;font-size:clamp(15px,1.42vw,18px);line-height:1.62;color:#111}
${S} .eyebrow{font-size:11.5px;font-weight:700;letter-spacing:.13em;color:#4d158f;-webkit-text-fill-color:currentColor;background:none}
${S} .eyebrow::before{width:12px;height:12px;border-radius:50%;background:#6c2bd9;border:2px solid #111}
${S} .card,${S} .era,${S} .flow-step,${S} .tier,${S} .mini-table{box-sizing:border-box}
${S} .card,${S} .era,${S} .flow-step,${S} .tier{position:relative;border-radius:26px;background:linear-gradient(145deg,#fff,#f7ffe4);border:2px solid #111;box-shadow:6px 6px 0 #111;backdrop-filter:none}
${S} .card::before{content:"";position:absolute;left:18px;right:18px;top:0;height:5px;background:linear-gradient(90deg,#6c2bd9 0 55%,#ff5fa2 55%);border-radius:0 0 6px 6px}
${S} .tag,${S} .pill{border-radius:999px;background:#111;color:#d6f84c;border:0;backdrop-filter:none;font-weight:600}
${S} .big-number,${S} .spot-num,${S} .banner .num{background:none;color:#6c2bd9;-webkit-text-fill-color:currentColor;font-family:var(--display);font-weight:900}
${S} .big-number{font-size:clamp(44px,5vw,72px);line-height:1.1}
${S} .mini-table{background:#fff;border:2px solid #111;box-shadow:6px 6px 0 #111;backdrop-filter:none}
${S} .tabs [role=tablist]{gap:8px;margin-bottom:14px}
${S} .tabs [role=tab]{border:2px solid #111;border-radius:999px;background:#fff;color:#111;font-size:14px;font-weight:700;padding:8px 15px}
${S} .tabs [role=tab][aria-selected=true]{background:#6c2bd9;border-color:#111;color:#fff;box-shadow:3px 3px 0 #111}
${S} .tier{padding:21px 19px 18px;min-height:255px}
${S} .tier.featured{background:linear-gradient(145deg,#6c2bd9,#4b159c);color:#fff;transform:translateY(-8px);box-shadow:8px 8px 0 #ff5fa2}
${S} .tier.featured :is(h3,.price,li,small){color:#fff}
${S} .tier.featured .tag{background:#d6f84c;color:#111}
${S} .tier .price{font-family:var(--display);font-weight:800;color:#111;font-size:clamp(32px,3.4vw,48px);line-height:1.12}
${S} .tier .price small{font-family:var(--sans);font-weight:500;font-size:13.5px;color:#2b3110}
${S} .flow-step .pill{width:unset}
${S} .slide.active [data-animate]{animation-name:acidBounce;animation-duration:.62s}
${S} .slide.active [data-words] .w{animation-name:acidWord;animation-duration:.75s}
@keyframes acidBounce{0%{opacity:0;transform:scale(.9) translateY(20px) rotate(-1.4deg)}62%{opacity:1;transform:scale(1.025) translateY(-2px) rotate(.3deg)}100%{opacity:1;transform:none}}
@keyframes acidWord{0%{opacity:0;transform:translateY(.4em) rotate(-2deg)}70%{opacity:1;transform:translateY(-.03em) rotate(.4deg)}100%{opacity:1;transform:none}}
/* cover */
${S} .acid-cover{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(320px,.72fr);gap:28px;align-items:center}
${S} .acid-cover h1{font-size:clamp(58px,7.5vw,112px);max-width:760px}
${S} .acid-cover h1 span{display:inline-block;background:#6c2bd9;color:#d6f84c;padding:0 .07em;border:2px solid #111;transform:rotate(-1deg)}
${S} .acid-cover .lead{max-width:640px;margin-top:10px}
${S} .acid-cover-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}
${S} .acid-cover-meta span{padding:7px 11px;border:2px solid #111;border-radius:999px;background:#fff;font-size:13.5px;font-weight:600}
${S} .acid-cover-photo{position:relative;min-height:400px}
${S} .acid-cover-photo .media{height:min(46vh,390px);border:2px solid #111;box-shadow:9px 9px 0 #111;transform:rotate(2deg);overflow:hidden}
${S} .acid-cover-photo::before{content:"";position:absolute;left:-24px;top:-24px;width:118px;height:118px;border-radius:50%;background:#ff5fa2;border:2px solid #111;z-index:-1}
${S} .acid-cover-photo::after{content:"2 DAYS";position:absolute;right:-7px;bottom:18px;padding:8px 13px;border-radius:999px;background:#d6f84c;border:2px solid #111;font-size:12px;font-weight:800;letter-spacing:.1em;transform:rotate(-5deg)}
${S} .acid-marquee{margin-top:17px;background:#111;color:#d6f84c;border-radius:999px;padding:7px 18px;font-size:13.5px;letter-spacing:.1em;border:2px solid #111}
${S} .acid-marquee span{animation-duration:20s}
/* lineup rail */
${S} .acid-lineup .rail{grid-auto-columns:minmax(250px,31%);gap:14px;padding:5px 4px 15px}
${S} .acid-lineup .artist{position:relative;border:2px solid #111;border-radius:25px;background:#fff;box-shadow:5px 5px 0 #111;padding:8px;overflow:visible}
${S} .acid-lineup .artist .media{height:205px;border-radius:17px;border:2px solid #111;--ar:auto}
${S} .acid-lineup .artist:nth-child(2){background:#ff5fa2;color:#111}
${S} .acid-lineup .artist:nth-child(3){background:#6c2bd9;color:#fff}${S} .acid-lineup .artist:nth-child(2) :is(b,span){color:#111}
${S} .acid-lineup .artist-meta{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 4px 4px}
${S} .acid-lineup .artist-meta b{font-family:var(--display);font-size:23px;line-height:1.3;font-weight:800}
${S} .acid-lineup .artist-meta span{font-size:13.5px;line-height:1.35}
${S} .acid-lineup .chip{position:absolute;right:17px;top:17px;z-index:2;padding:5px 9px;border-radius:999px;background:#d6f84c;color:#111;border:2px solid #111;font-size:13.5px;font-weight:800}
${S} .acid-lineup .rail-hint{font-size:15.5px;color:#2b3110;margin-top:6px}
/* spotlight */
${S} .acid-countdown{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:30px;align-items:center;position:relative}
${S} .acid-days{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:380px}
${S} .acid-days::before,${S} .acid-days::after{content:"";position:absolute;border-radius:50%;border:3px solid #111}
${S} .acid-days::before{inset:8%;background:radial-gradient(circle at 44% 30%,#8a57ec,#5a20c8 58%,#43098f);box-shadow:10px 12px 0 rgba(17,17,17,.22)}
${S} .acid-days::after{inset:17% 8% 17% 8%;border-color:rgba(214,248,76,.75);transform:rotate(-18deg) scaleY(.72)}
${S} .acid-days b{position:relative;z-index:2;font-family:var(--display);font-size:clamp(150px,23vw,280px);line-height:1;color:#d6f84c;text-shadow:6px 6px 0 #111}
${S} .acid-days span{position:relative;z-index:3;display:block;margin-top:28px;padding:7px 13px;background:#ff5fa2;border:2px solid #111;border-radius:999px;font-size:13.5px;font-weight:700;transform:rotate(-4deg)}
${S} .acid-countdown-copy{padding:16px 18px;border-left:3px solid #6c2bd9;background:rgba(244,255,209,.90);border-radius:0 24px 24px 0;box-shadow:5px 5px 0 rgba(17,17,17,.16)}
${S} .acid-countdown-copy h2{font-size:clamp(34px,4vw,54px)}
${S} .acid-countdown-copy p{font-size:15px;line-height:1.62;color:#2b3110;margin-top:12px}
${S} .acid-mini-facts{display:grid;gap:8px;margin-top:16px}
${S} .acid-mini-facts span{display:block;padding:9px 12px;border:2px solid #111;border-radius:14px;background:#fff;font-size:13.5px;font-weight:600}
/* itinerary tabs */
${S} .acid-day .itinerary{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
${S} .acid-day .itinerary li{border-radius:22px;background:#fff;border:2px solid #111;box-shadow:4px 4px 0 #111;padding:15px 15px 16px}
${S} .acid-day .itinerary .day{display:inline-block;width:max-content;padding:4px 8px;border-radius:999px;background:#6c2bd9;color:#fff;border:2px solid #111;font-size:13.5px;letter-spacing:.06em}
${S} .acid-day .itinerary h3{font-size:18px;line-height:1.35}
${S} .acid-day .itinerary p{font-size:15px;line-height:1.52}
${S} .acid-day .tabs [role=tabpanel]{background:rgba(255,255,255,.42);border:2px dashed #111;border-radius:26px;padding:12px}
${S} .acid-day-note{margin-top:12px;font-size:15px;line-height:1.45;font-weight:600;color:#2b3110}
/* tickets */
${S} .acid-tickets .tier{clip-path:polygon(0 0,100% 0,100% 42%,calc(100% - 12px) 47%,100% 52%,100% 100%,0 100%,0 52%,12px 47%,0 42%)}
${S} .acid-tickets .tier::after{content:"";position:absolute;left:18px;right:18px;bottom:12px;border-top:2px dashed rgba(17,17,17,.28)}
${S} .acid-tickets .tier.featured::after{border-color:rgba(255,255,255,.4)}
${S} .acid-tickets .tier ul{padding-left:18px;font-size:15px;line-height:1.52}
${S} .acid-tickets .tier.featured{transform:translateY(-8px) rotate(-1deg)}
${S} .acid-tickets .note{font-size:15.5px;color:#111;margin-top:12px}
/* map */
${S} .acid-map-grid{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,.78fr);gap:22px;align-items:center}
${S} .acid-map{position:relative;aspect-ratio:16/10;border:3px solid #111;border-radius:34px;background:#f4ffd1;box-shadow:8px 8px 0 #111;overflow:hidden}
${S} .acid-map>svg{position:absolute;inset:0;width:100%;height:100%}
${S} .acid-map .hotspot{width:40px;height:40px;margin:-20px 0 0 -20px;border:3px solid #111;background:#6c2bd9;color:#fff;font-size:13.5px;box-shadow:3px 3px 0 #111}
${S} .acid-map .hotspot:nth-of-type(2){background:#ff5fa2;color:#111}
${S} .acid-map .hotspot:nth-of-type(3){background:#d6f84c;color:#111}
${S} .acid-map .hotspot:nth-of-type(4){background:#111;color:#d6f84c}
${S} .acid-map .hs-pop{border:2px solid #111;box-shadow:6px 6px 0 #111;border-radius:18px}
${S} .acid-map-side{display:grid;gap:10px}
${S} .acid-map-side div{padding:12px 14px;border:2px solid #111;border-radius:18px;background:#fff;box-shadow:4px 4px 0 #111}
${S} .acid-map-side b{display:block;font-size:15px}${S} .acid-map-side span{display:block;font-size:13.5px;line-height:1.45;margin-top:3px}
/* flip cards */
${S} .acid-flips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
${S} .acid-flip{min-height:245px}
${S} .acid-flip .flip-front,${S} .acid-flip .flip-back{height:100%;padding:20px;border:2px solid #111;border-radius:26px;box-shadow:6px 6px 0 #111;display:flex;flex-direction:column;justify-content:center}
${S} .acid-flip .flip-front{background:#fff}
${S} .acid-flip:nth-child(2) .flip-front{background:#ff5fa2}
${S} .acid-flip:nth-child(3) .flip-front{background:#6c2bd9;color:#fff}
${S} .acid-flip .flip-back{background:#d6f84c;transform:rotateY(180deg);padding:8px;overflow:hidden}${S} .acid-flip-art{display:block;width:100%;height:100%;border-radius:18px;border:2px solid #111}
${S} .acid-flip.flipped .flip-back{transform:none}
${S} .acid-flip .flip-no{font-size:13.5px;font-weight:800;letter-spacing:.12em;margin-bottom:10px}
${S} .acid-flip h3{font-size:22px;line-height:1.35}
${S} .acid-flip p{font-size:15px;line-height:1.55;margin-top:7px;color:#111}${S} .acid-flip:nth-child(3) .flip-front p{color:#fff}
${S} .acid-flip .flip-hint{font-size:13.5px;font-weight:700;margin-top:16px;border-top:2px dashed rgba(17,17,17,.25);padding-top:8px}
${S} .acid-flip .ph-icon{width:42px;height:42px;margin-bottom:10px}
/* partners */
${S} .acid-partners{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr);gap:26px;align-items:center}
${S} .acid-partner-hero{position:relative;min-height:330px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 40% 34%,#8a57ec,#5314b9 58%,#390780);border:3px solid #111;box-shadow:9px 9px 0 #111;transform:rotate(-3deg)}
${S} .acid-partner-hero::before{content:"ORBIT";position:absolute;font-family:var(--display);font-size:clamp(56px,7vw,88px);color:#d6f84c;text-shadow:4px 4px 0 #111}
${S} .acid-partner-hero::after{content:"";position:absolute;inset:12%;border:2px dashed rgba(214,248,76,.7);border-radius:50%;transform:rotate(22deg) scaleY(.63)}
${S} .acid-sponsors{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${S} .acid-sponsors div{padding:14px 15px;border:2px solid #111;border-radius:18px;background:#fff;box-shadow:4px 4px 0 #111;font-family:var(--display);font-size:16px;font-weight:800;line-height:1.3}
${S} .acid-sponsors div:nth-child(2){background:#ff5fa2}${S} .acid-sponsors div:nth-child(3){background:#6c2bd9;color:#fff}${S} .acid-sponsors div:nth-child(6){background:#d6f84c}
${S} .acid-sponsors small{display:block;font-family:var(--sans);font-size:13.5px;font-weight:500;margin-top:2px}
${S} .acid-sponsor-note{font-size:15.5px;color:#2b3110;margin-top:14px}
/* closing */
${S} .acid-close{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(300px,.62fr);gap:28px;align-items:center}
${S} .acid-close h2{font-size:clamp(44px,6vw,84px);line-height:1.16;max-width:760px}
${S} .acid-close .lead{font-size:15.5px;margin-top:10px}
${S} .acid-close-card{position:relative;padding:20px;border:3px solid #111;border-radius:30px;background:#fff;box-shadow:9px 9px 0 #111;transform:rotate(2deg)}
${S} .acid-close-card::before{content:"";position:absolute;left:22px;right:22px;top:12px;border-top:2px dashed #111}
${S} .acid-close-card .qr{width:132px;margin:12px auto;border:2px solid #111;border-radius:20px;background:#fff}
${S} .acid-close-card h3{text-align:center;font-family:var(--display);font-size:25px;line-height:1.15;margin-top:8px}
${S} .acid-close-card p{text-align:center;font-size:15px;line-height:1.5;margin-top:5px;color:#2b3110}
@media(max-width:1000px){
  ${S} .slide::before{display:none}
  ${S} .acid-lineup .rail{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .acid-lineup .artist-meta{align-items:start;flex-direction:column}
  ${S} .acid-cover-photo{width:94%}
  ${S} .acid-cover,${S} .acid-countdown,${S} .acid-map-grid,${S} .acid-partners,${S} .acid-close{grid-template-columns:1fr}
  ${S} .acid-cover-photo{min-height:320px;max-width:600px;margin:0 auto}
  ${S} .acid-day .itinerary{grid-template-columns:1fr 1fr}
  ${S} .acid-flips{grid-template-columns:1fr 1fr}
  ${S} .acid-tickets .pricing{grid-template-columns:1fr 1fr}
  ${S} .acid-partner-hero{max-width:500px;width:100%;margin:0 auto}
}
@media(max-width:720px){
  ${S} .slide{padding:18px 16px 18px}
  ${S} .content{padding-top:14px}
  ${S} .acid-cover h1{font-size:clamp(45px,14vw,72px);line-height:1.2}
  ${S} .acid-cover-photo .media{height:240px;transform:none}
  ${S} .acid-cover-photo::before{display:none}
  ${S} .acid-marquee{margin-top:12px}
  ${S} .acid-lineup .rail{grid-template-columns:1fr}
  ${S} .acid-lineup .artist .media{height:235px}
  ${S} .acid-days{min-height:300px}
  ${S} .acid-days::before{inset:8%}
  ${S} .acid-day .itinerary,${S} .acid-flips,${S} .acid-sponsors,${S} .acid-tickets .pricing{grid-template-columns:1fr!important}
  ${S} .acid-map{aspect-ratio:auto;height:360px}
  ${S} .acid-flip{min-height:215px}
  ${S} .acid-tickets .tier.featured{transform:none}
  ${S} .acid-close-card{transform:none}
}
@media (prefers-reduced-motion:reduce){${S} .slide.active,${S} .bg::before{transition:none!important;transform:none!important}}
@media print{${S} .bg::before,${S} .acid-marquee span{animation:none}${S} .slide::before{print-color-adjust:exact;-webkit-print-color-adjust:exact}}

@media(max-width:720px){
  html${S} .slide .acid-flip-art{height:224px;align-self:center}
  html${S} .slide .acid-flip .flip-front{padding:19px}
}
@media(min-width:721px) and (max-width:1099px){
  html${S} .slide .acid-lineup .rail{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row!important}
  html${S} .slide .acid-lineup .artist .media{height:197px}
  html${S} .slide .acid-flips{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px}
  html${S} .slide .acid-flip:last-child{grid-column:1/-1}
  html${S} .slide .acid-flip:last-child .flip-front{background:radial-gradient(circle at 87% 51%,#d6f84c 0 4%,#111 4.2% 4.7%,transparent 4.9%),repeating-radial-gradient(circle at 87% 51%,transparent 0 20px,#ffffff26 21px 22px),#6c2bd9}
}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Festival launch", "สองวัน เสียงใหม่ กลางทะเล")}
  <div class="content acid-cover">
    <div>
      <div class="eyebrow" data-animate>Neon Orbit Festival · 2026</div>
      <h1 data-words>NEON<br>ORBIT<br><span>FEST</span></h1>
      <p class="lead" data-animate>สองวัน เสียงใหม่ กลางทะเล กับศิลปินที่คุณยังไม่รู้จัก แต่จะจำชื่อได้ก่อนพระอาทิตย์ขึ้น</p>
      <div class="acid-cover-meta" data-animate><span>12–13 ธ.ค. 2026</span><span>หาดอรุโณทัย</span><span>2 stages</span></div>
      <div class="marquee acid-marquee" aria-hidden="true"><span>DAY 1 · DAY 2 · LIVE · DJ · MARKET · CAMP</span></div>
    </div>
    <div class="acid-cover-photo" data-animate>
      <figure class="media kb" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg/1280px-Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg" alt="วงดนตรีแสดงบนเวทีกลางคืนท่ามกลางแสงสีของเทศกาล" loading="eager" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg" target="_blank" rel="noopener">ภาพ: Shixart1985 / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure>
    </div>
  </div>
  ${foot("Neon Orbit Festival · ตัวอย่างงานอีเวนต์", "01")}
</section>

<section class="slide">
  ${head("02", "Line up", "ศิลปินและเวที")}
  <div class="content acid-lineup">
    <div class="eyebrow" data-animate>The line-up</div>
    <h2 data-animate>ชื่อใหม่<br>ที่ควรได้ยิน<br>ก่อนใคร</h2>
    <div class="rail" data-animate>
      <article class="artist"><span class="chip">DAY 1</span><figure class="media kb"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg/1280px-Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg" alt="วงร็อกเล่นสดใต้แสงไฟสีม่วง" loading="eager" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Local_rock_band_performs_under_vibrant_stage_lights_during_outdoor_festival_at_night.jpg" target="_blank" rel="noopener">ภาพ: Shixart1985 / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure><div class="artist-meta"><b>NOVA KID</b><span>21:00 · Orbit Stage</span></div></article>
      <article class="artist"><span class="chip">DAY 1</span><figure class="media kb"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Live_music_performance_at_a_summer_festival_with_energetic_crowd_and_talented_musicians_on_stage.jpg/1280px-Live_music_performance_at_a_summer_festival_with_energetic_crowd_and_talented_musicians_on_stage.jpg" alt="วงดนตรีเล่นต่อหน้าฝูงชนในเทศกาลฤดูร้อน" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Live_music_performance_at_a_summer_festival_with_energetic_crowd_and_talented_musicians_on_stage.jpg" target="_blank" rel="noopener">ภาพ: Shixart1985 / Wikimedia Commons (CC BY 2.0)</a></figcaption></figure><div class="artist-meta"><b>ซอยห้า</b><span>18:30 · Main Stage</span></div></article>
      <article class="artist"><span class="chip">DAY 2</span><figure class="media kb"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/DFC_3794_Thousands_gather_on_a_beachfront_at_night_for_a_large_outdoor_concert_or_festival_with_a_brightly_lit_stage_tents_and_city_high-rises_glowing_in_the_background.jpg/1280px-DFC_3794_Thousands_gather_on_a_beachfront_at_night_for_a_large_outdoor_concert_or_festival_with_a_brightly_lit_stage_tents_and_city_high-rises_glowing_in_the_background.jpg" alt="ผู้ชมหลายพันคนรวมตัวหน้าเวทีริมหาดยามค่ำคืน" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:DFC_3794_Thousands_gather_on_a_beachfront_at_night_for_a_large_outdoor_concert_or_festival_with_a_brightly_lit_stage_tents_and_city_high-rises_glowing_in_the_background.jpg" target="_blank" rel="noopener">ภาพ: PattayaPatrol / Wikimedia Commons (CC BY-SA 4.0)</a></figcaption></figure><div class="artist-meta"><b>MISS MONSOON</b><span>20:30 · Main Stage</span></div></article>
      <article class="artist"><span class="chip">DAY 2</span><div class="media" style="display:grid;place-items:center;background:linear-gradient(145deg,#ff5fa2,#6c2bd9)"><div style="font-family:var(--display);font-size:40px;color:#d6f84c;text-align:center;line-height:1;text-shadow:4px 4px 0 #111">DJ<br>PALM</div></div><div class="artist-meta"><b>DJ PALM</b><span>23:00 · Orbit Stage</span></div></article>
    </div>
    <p class="rail-hint" data-animate>พบกับสี่ศิลปินบนสองเวทีตลอดสองคืน</p>
  </div>
  ${foot("Line up · Nova Kid / ซอยห้า / Miss Monsoon / DJ Palm", "02")}
</section>

<section class="slide">
  ${head("03", "Countdown", "วันก่อนประตูเปิด")}
  <div class="content acid-countdown">
    <div class="acid-days" data-animate><b>12</b><span>วันก่อนประตูเปิด</span></div>
    <div class="acid-countdown-copy">
      <div class="eyebrow" data-animate>Save the date</div>
      <h2 data-animate>อีก 12 วัน<br>ทะเลจะดังขึ้น</h2>
      <p data-animate>วันแรกเปิดประตู 15:00 น. วันที่สองเปิดเร็วขึ้นหนึ่งชั่วโมง แวะตลาดริมทะเลก่อนฟังดนตรีกันได้เลย</p>
      <div class="acid-mini-facts" data-animate><span>12 ธ.ค. · ประตู 15:00</span><span>13 ธ.ค. · ประตู 14:00</span><span>รถรับส่งจากสถานีกลางทุก 30 นาที</span></div>
    </div>
  </div>
  ${foot("Countdown · 12 ธ.ค. เวลา 15:00 น. และ 13 ธ.ค. เวลา 14:00 น.", "03")}
</section>

<section class="slide">
  ${head("04", "Programme", "เลือกวันและจัดเส้นทางของคุณ")}
  <div class="content acid-day">
    <div class="eyebrow" data-animate>Two-day programme</div>
    <h2 data-animate>วันเดียวก็คุ้ม<br>สองวันคือตำนาน</h2>
    <div class="tabs" data-animate>
      <div role="tablist" aria-label="เลือกวันของเทศกาล">
        <button role="tab" id="acid-t1" aria-controls="acid-p1" aria-selected="true">Day 1</button>
        <button role="tab" id="acid-t2" aria-controls="acid-p2">Day 2</button>
      </div>
      <div role="tabpanel" id="acid-p1" aria-labelledby="acid-t1">
        <ol class="itinerary">
          <li><span class="day">15:00</span><h3>Open Ground</h3><p>ตั้งเต็นท์ กินของทะเล และเลือกจุดชมพระอาทิตย์</p></li>
          <li><span class="day">18:30</span><h3>Sunset Session</h3><p>ซอยห้าเปิดเวทีด้วยเซ็ตอะคูสติกข้างทะเล</p></li>
          <li><span class="day">21:00</span><h3>Nova Kid</h3><p>โชว์เต็มวงที่ Orbit Stage พร้อมแสงใหม่ทั้งชุด</p></li>
        </ol>
      </div>
      <div role="tabpanel" id="acid-p2" aria-labelledby="acid-t2" hidden>
        <ol class="itinerary">
          <li><span class="day">14:00</span><h3>Beach Market</h3><p>ตลาดศิลปินอิสระและเวิร์กช็อปทำป้ายไฟ</p></li>
          <li><span class="day">20:30</span><h3>Miss Monsoon</h3><p>ซินธ์ป็อปกับลมทะเลที่ Main Stage</p></li>
          <li><span class="day">23:00</span><h3>DJ Palm</h3><p>ปิดคืนด้วยเซ็ตเต้นยาวจนเที่ยงคืน</p></li>
        </ol>
      </div>
    </div>
    <p class="acid-day-note" data-animate>เลือกวันที่อยากมา แล้ววางแผนเดินระหว่างเวทีได้เลย</p>
  </div>
  ${foot("Programme · Day 1 / Day 2", "04")}
</section>

<section class="slide">
  ${head("05", "Tickets", "เลือกทางเข้าและจองก่อนเต็ม")}
  <div class="content acid-tickets">
    <div class="eyebrow" data-animate>Ticket drop</div>
    <h2 data-animate>ราคาเดียว<br>ไม่มีค่าธรรมเนียมแอบแฝง</h2>
    <div class="pricing">
      <div class="tier" data-animate><span class="tag">EARLY BIRD</span><h3>One Day</h3><div class="price">฿1,290</div><ul><li>เข้าได้ 1 วัน</li><li>โซนยืนทั่วไป</li><li>น้ำดื่ม 1 ขวด</li><li>จำนวนจำกัด 500 ใบ</li></ul></div>
      <div class="tier featured" data-animate><span class="tag">BEST VALUE</span><h3>Weekender</h3><div class="price">฿2,290</div><ul><li>เข้าได้ 2 วัน</li><li>โซนหน้าเวที</li><li>รถรับส่งไปกลับ</li><li>ของที่ระลึก 1 ชิ้น</li></ul></div>
      <div class="tier" data-animate><span class="tag">CAMP PASS</span><h3>Tent + Two</h3><div class="price">฿1,890</div><ul><li>สำหรับ 2 คน</li><li>พื้นที่ตั้งเต็นท์</li><li>ห้องน้ำส่วนกลาง</li><li>เพิ่มอาหารเช้าได้</li></ul></div>
    </div>
    <p class="note" data-animate>เลือกบัตรให้ตรงกับวันที่มา แล้วเตรียมบัตรประจำตัวไว้แสดงหน้างาน</p>
  </div>
  ${foot("Tickets · ราคาตัวอย่างสำหรับงานสมมติ", "05")}
</section>

<section class="slide">
  ${head("06", "Festival map", "เลือกโซนที่ใช่")}
  <div class="content acid-map-grid">
    <div class="hotspots acid-map" data-animate>
      <svg viewBox="0 0 720 450" aria-label="แผนที่เทศกาล Neon Orbit" role="img">
        <rect width="720" height="450" fill="#f4ffd1"/>
        <path d="M0 325C95 284 144 303 225 270S374 220 459 250 597 334 720 306V450H0Z" fill="#c7f1ff" stroke="#111" stroke-width="3"/>
        <path d="M0 169C118 144 198 160 281 127S465 64 544 92 635 152 720 130" fill="none" stroke="#6c2bd9" stroke-width="18" stroke-dasharray="2 17" stroke-linecap="round"/>
        <path d="M74 28v390M646 34v374" stroke="#111" stroke-width="3" stroke-dasharray="8 8"/>
        <rect x="95" y="65" width="176" height="92" rx="16" fill="#ff5fa2" stroke="#111" stroke-width="3"/>
        <rect x="337" y="58" width="164" height="84" rx="16" fill="#d6f84c" stroke="#111" stroke-width="3"/>
        <rect x="522" y="152" width="128" height="83" rx="16" fill="#6c2bd9" stroke="#111" stroke-width="3"/>
        <rect x="113" y="223" width="145" height="85" rx="16" fill="#fff" stroke="#111" stroke-width="3"/>
        <text x="115" y="94" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#111">MAIN STAGE</text>
        <text x="352" y="86" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#111">ORBIT</text>
        <text x="352" y="111" font-family="Arial, sans-serif" font-size="15" fill="#111">STAGE</text>
        <text x="538" y="185" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#fff">CAMP</text>
        <text x="129" y="255" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#111">MARKET</text>
      </svg>
      <button class="hotspot" style="--x:20%;--y:21%" aria-controls="acid-hs1" aria-expanded="false">1</button>
      <div class="hs-pop" id="acid-hs1" style="--x:20%;--y:21%" hidden><h3>Main Stage</h3><p>เวทีหลักจุ 8,000 คน เปิดพื้นที่ยืนหน้าเวทีตั้งแต่ 15:00 น.</p></div>
      <button class="hotspot" style="--x:61%;--y:23%" aria-controls="acid-hs2" aria-expanded="false">2</button>
      <div class="hs-pop" id="acid-hs2" style="--x:61%;--y:23%" hidden><h3>Orbit Stage</h3><p>เวทีทดลองสำหรับศิลปินใหม่ ใกล้โซนอาหารและจุดชาร์จไฟ</p></div>
      <button class="hotspot" style="--x:84%;--y:41%" aria-controls="acid-hs3" aria-expanded="false">3</button>
      <div class="hs-pop left" id="acid-hs3" style="--x:84%;--y:41%" hidden><h3>Camp Ground</h3><p>พื้นที่ตั้งเต็นท์และลานกิจกรรมกลางคืน เข้าถึงด้วยสายรัดข้อมือ Camp Pass</p></div>
      <button class="hotspot" style="--x:29%;--y:63%" aria-controls="acid-hs4" aria-expanded="false">4</button>
      <div class="hs-pop" id="acid-hs4" style="--x:29%;--y:63%" hidden><h3>Beach Market</h3><p>ตลาดศิลปินอิสระ อาหารทะเล และเวิร์กช็อปทำป้ายไฟ</p></div>
    </div>
    <aside class="acid-map-side" data-animate>
      <div><b>1 · Main Stage</b><span>โชว์ใหญ่ที่สุดของทั้งสองวัน</span></div>
      <div><b>2 · Orbit Stage</b><span>ศิลปินหน้าใหม่และดีเจ เซ็ตทดลอง</span></div>
      <div><b>3 · Camp Ground</b><span>ตั้งเต็นท์พักค้าง เปิดตลอดคืน</span></div>
      <div><b>4 · Beach Market</b><span>อาหาร ของฝาก และงานทำมือ</span></div>
    </aside>
  </div>
  ${foot("Map · กดหมุดเพื่อดูรายละเอียดโซน", "06")}
</section>

<section class="slide">
  ${head("07", "Know before you go", "กฎสั้น ๆ ที่ช่วยให้สนุกกว่า")}
  <div class="content">
    <div class="eyebrow" data-animate>Festival tips</div>
    <h2 data-animate>รู้ก่อนเข้า<br>สนุกได้ทั้งสองวัน</h2>
    <div class="acid-flips">
      <div class="flip card acid-flip" tabindex="0" aria-label="บัตรหนึ่งใบใช้ได้หนึ่งคน แต่โอนสิทธิ์ได้ก่อนวันงาน 24 ชั่วโมง">
        <div class="flip-front"><div class="flip-no">01 / เข้าได้ไหม</div><h3>บัตรหนึ่งใบ<br>ใช้ได้หนึ่งคน</h3><p>แสดง QR ที่หน้าประตู ยืมบัตรเพื่อนไม่ได้</p><div class="flip-hint">แตะเพื่อดูสิ่งที่ควรรู้</div></div>
        <div class="flip-back" aria-hidden="true"><svg viewBox="0 0 360 240" class="acid-flip-art" role="img"><rect width="360" height="240" fill="#d6f84c"/><circle cx="292" cy="45" r="64" fill="#ff5fa2" stroke="#111" stroke-width="3"/><path d="M28 34h138M28 204h300" stroke="#111" stroke-width="3"/><text x="28" y="82" font-family="Unbounded, Arial Black, sans-serif" font-size="18" font-weight="800" fill="#111">ANSWER / 01</text><text x="28" y="122" font-family="Mitr, Arial, sans-serif" font-size="30" font-weight="700" fill="#111">โอนสิทธิ์ได้</text><text x="28" y="158" font-family="Mitr, Arial, sans-serif" font-size="25" fill="#111">ก่อนวันงาน 24 ชม.</text><text x="28" y="190" font-family="Mitr, Arial, sans-serif" font-size="15" fill="#111">รับ QR ใหม่ทางอีเมล</text></svg></div>
      </div>
      <div class="flip card acid-flip" tabindex="0" aria-label="อนุญาตกระเป๋าเล็กและขวดน้ำเปล่า มีจุดเติมน้ำฟรีสามจุด">
        <div class="flip-front"><div class="flip-no">02 / เอาอะไรเข้าได้</div><h3>กระเป๋าเล็ก<br>พกง่ายกว่า</h3><p>อนุญาตกระเป๋าขนาดไม่เกิน A4 และขวดน้ำเปล่า</p><div class="flip-hint">แตะเพื่อดูรายละเอียด</div></div>
        <div class="flip-back" aria-hidden="true"><svg viewBox="0 0 360 240" class="acid-flip-art" role="img"><rect width="360" height="240" fill="#ff5fa2"/><circle cx="288" cy="46" r="60" fill="#d6f84c" stroke="#111" stroke-width="3"/><path d="M28 34h130M28 204h300" stroke="#111" stroke-width="3"/><text x="28" y="82" font-family="Unbounded, Arial Black, sans-serif" font-size="18" font-weight="800" fill="#111">ANSWER / 02</text><text x="28" y="122" font-family="Mitr, Arial, sans-serif" font-size="30" font-weight="700" fill="#111">มีจุดเติมน้ำ</text><text x="28" y="158" font-family="Mitr, Arial, sans-serif" font-size="25" fill="#111">ฟรี 3 จุด</text><text x="28" y="190" font-family="Mitr, Arial, sans-serif" font-size="15" fill="#111">แยกขยะทุกโซน</text></svg></div>
      </div>
      <div class="flip card acid-flip" tabindex="0" aria-label="รถรับส่งรอบสุดท้ายเวลา 00:30 น. จากประตูเหนือ">
        <div class="flip-front"><div class="flip-no">03 / กลับบ้านยังไง</div><h3>รถรับส่งวิ่ง<br>ถึงเที่ยงคืนครึ่ง</h3><p>ขึ้นที่ประตูเหนือ แสดงบัตรเพื่อใช้บริการ</p><div class="flip-hint">แตะเพื่อดูรอบสุดท้าย</div></div>
        <div class="flip-back" aria-hidden="true"><svg viewBox="0 0 360 240" class="acid-flip-art" role="img"><rect width="360" height="240" fill="#6c2bd9"/><circle cx="288" cy="46" r="60" fill="#ffbf38" stroke="#111" stroke-width="3"/><path d="M28 34h130M28 204h300" stroke="#d6f84c" stroke-width="3"/><text x="28" y="82" font-family="Unbounded, Arial Black, sans-serif" font-size="18" font-weight="800" fill="#d6f84c">ANSWER / 03</text><text x="28" y="122" font-family="Mitr, Arial, sans-serif" font-size="30" font-weight="700" fill="#fff">รอบสุดท้าย</text><text x="28" y="158" font-family="Mitr, Arial, sans-serif" font-size="25" fill="#fff">00:30 น.</text><text x="28" y="190" font-family="Mitr, Arial, sans-serif" font-size="15" fill="#d6f84c">ออกทุก 30 นาที</text></svg></div>
      </div>
    </div>
  </div>
  ${foot("Know before you go · ข้อมูลตัวอย่าง", "07")}
</section>

<section class="slide">
  ${head("08", "Partners", "พาร์ตเนอร์ที่ทำให้ค่ำคืนดังขึ้น")}
  <div class="content acid-partners">
    <div class="acid-partner-hero" data-animate aria-hidden="true"></div>
    <div>
      <div class="eyebrow" data-animate>Made together</div>
      <h2 data-animate>คนเดียวเปิดเวที<br>หลายคนทำให้ทั้งหาดขยับ</h2>
      <div class="acid-sponsors" data-animate>
        <div>WAVE CO.<small>Sound partner</small></div>
        <div>HYPER ICE<small>Hydration partner</small></div>
        <div>LOCAL LOOP<small>Community partner</small></div>
        <div>NIGHT BUS<small>Transport partner</small></div>
        <div>STRIPES<small>Merch partner</small></div>
        <div>SEA YOU<small>Beach partner</small></div>
      </div>
      <p class="acid-sponsor-note" data-animate>ร่วมเป็นพาร์ตเนอร์ได้ทั้งโซนดนตรี ตลาด และพื้นที่พักแรม</p>
    </div>
  </div>
  ${foot("Partners · พื้นที่สำหรับแขกและผู้สนับสนุนสมมติ", "08")}
</section>

<section class="slide">
  ${head("09", "See you there", "เจอกันที่หน้าประตู")}
  <div class="content acid-close">
    <div>
      <div class="eyebrow" data-animate>12–13 DEC 2026</div>
      <h2 data-words>เจอกันที่<br>หน้าประตู<br>แล้วไปเชียร์<br>ด้วยกัน</h2>
      <p class="lead" data-animate>จองบัตรก่อนเต็ม แล้วพกเพื่อนที่พร้อมเต้นไปด้วยกัน</p>
    </div>
    <aside class="acid-close-card" data-animate>
      <!-- SAMPLE_QR -->
      <h3>จองบัตร<br>NEON ORBIT</h3>
      <p>ลิงก์ตัวอย่าง · example.org</p>
    </aside>
  </div>
  ${foot("Neon Orbit Festival · งานสมมติ", "09")}
</section>
`,
};
