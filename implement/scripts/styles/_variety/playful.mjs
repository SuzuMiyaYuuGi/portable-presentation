// Playful Parade: a warm community-learning festival with buoyant blob geometry,
// confetti fields, giant friendly numerals, and tactile workshop cards. Photos via Openverse/Wikimedia.
const S = '[data-style="playful"]';

const head = (n, section, topic) => `<div class="header">
    <div class="brand"><div class="mark">${n}</div><div class="brand-text"><strong>บ้านเรียนรู้สีสัน</strong><span>${section}</span></div></div>
    <div class="kicker"><b>${topic}</b> · 14 ก.พ. 2570</div>
  </div>`;
const foot = (label, n) => `<div class="footer"><span>${label}</span><span>${n} / 10</span></div>`;
const icon = (name, cls = '') => `<span class="ph-icon ${cls}" data-phosphor-icon="${name}" data-phosphor-weight="fill" aria-hidden="true"></span>`;

const playArt = (label, body) => `<svg class="play-art-svg" viewBox="0 0 960 760" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
const artCover = playArt("ภาพประกอบสวนการเรียนรู้: ครอบครัวและผู้ใหญ่ล้อมโต๊ะกิจกรรมท่ามกลางต้นไม้และธงสีสัน", `
  <defs><linearGradient id="plCoverSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9ea"/><stop offset="1" stop-color="#c8f0e2"/></linearGradient></defs>
  <rect width="960" height="760" fill="url(#plCoverSky)"/>
  <circle cx="788" cy="132" r="106" fill="#ffe08f" opacity=".58"/><circle cx="788" cy="132" r="52" fill="#ffc94a"/>
  <path d="M0 438c136-78 267-67 394-22 145 53 329 61 566-20v364H0z" fill="#bde9da"/>
  <path d="M0 532c165-68 325-64 477-15 164 55 310 48 483-25v268H0z" fill="#7fd1af"/>
  <path d="M0 630c215-47 363-46 510-7 150 40 287 37 450-13v150H0z" fill="#52ba90"/>
  <g><rect x="80" y="222" width="28" height="280" rx="13" fill="#6b4935"/><circle cx="94" cy="210" r="92" fill="#69c69f"/><circle cx="34" cy="268" r="58" fill="#8ad8b7"/><circle cx="154" cy="266" r="64" fill="#57b590"/></g>
  <g><rect x="852" y="232" width="28" height="270" rx="13" fill="#6b4935"/><circle cx="866" cy="218" r="88" fill="#69c69f"/><circle cx="914" cy="278" r="56" fill="#8ad8b7"/><circle cx="806" cy="282" r="62" fill="#57b590"/></g>
  <path d="M132 102Q484 166 828 102" fill="none" stroke="#28233e" stroke-width="4" stroke-linecap="round"/>
  <g><path d="M196 118l30 4-10 36z" fill="#e34f5f"/><path d="M276 131l30 3-10 36z" fill="#ffc94a"/><path d="M356 140l30 1-10 36z" fill="#6750dc"/><path d="M438 144h30l-10 36z" fill="#069b91"/><path d="M520 141l30-1-9 36z" fill="#e34f5f"/><path d="M602 133l30-3-8 36z" fill="#ffc94a"/><path d="M684 121l30-4-7 35z" fill="#6750dc"/></g>
  <circle cx="292" cy="330" r="36" fill="#e7b08a"/><path d="M256 318c6-29 18-44 38-44 19 0 32 15 36 44-18-10-54-10-74 0z" fill="#4c3428"/>
  <path d="M236 520c7-78 24-128 56-128s49 50 56 128z" fill="#069b91"/><path d="M337 448c45 4 73 24 92 58" fill="none" stroke="#069b91" stroke-width="24" stroke-linecap="round"/><circle cx="430" cy="506" r="14" fill="#e7b08a"/>
  <circle cx="682" cy="326" r="36" fill="#b97850"/><path d="M646 314c7-27 19-42 38-42 20 0 32 15 36 42-19-10-54-10-74 0z" fill="#28233e"/>
  <path d="M626 520c7-78 24-128 56-128s49 50 56 128z" fill="#6750dc"/><path d="M623 448c-43 5-69 24-88 54" fill="none" stroke="#6750dc" stroke-width="24" stroke-linecap="round"/><circle cx="534" cy="504" r="14" fill="#b97850"/>
  <circle cx="492" cy="366" r="30" fill="#f4c7a1"/><path d="M463 356c5-24 15-36 30-36 16 0 26 12 30 36-16-8-44-8-60 0z" fill="#3a2a2b"/>
  <path d="M452 520c5-62 17-108 40-108s35 46 40 108z" fill="#e34f5f"/>
  <ellipse cx="480" cy="562" rx="198" ry="48" fill="#d7a85e" stroke="#28233e" stroke-width="4"/><rect x="316" y="562" width="328" height="28" rx="12" fill="#b98348"/>
  <path d="M348 590l-16 122M612 590l16 122" stroke="#8d6138" stroke-width="22" stroke-linecap="round"/>
  <path d="M404 544c50-18 102-18 152 0l-8 50c-44-15-86-15-136 0z" fill="#fffdf6" stroke="#28233e" stroke-width="4" stroke-linejoin="round"/>
  <path d="M480 540v52" stroke="#d7a85e" stroke-width="4"/><path d="M426 556c16-2 29 0 38 5M500 561c12-4 24-6 38-5M426 574c16-2 29 0 38 5M500 579c12-4 24-6 38-5" stroke="#6750dc" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  <rect x="318" y="532" width="42" height="38" rx="8" fill="#e34f5f" stroke="#28233e" stroke-width="3"/><circle cx="339" cy="530" r="13" fill="#ffc94a" stroke="#28233e" stroke-width="3"/>
  <rect x="598" y="532" width="42" height="38" rx="8" fill="#069b91" stroke="#28233e" stroke-width="3"/><circle cx="619" cy="530" r="13" fill="#e34f5f" stroke="#28233e" stroke-width="3"/>
  <path d="M660 542l34 25-22 20-38-21z" fill="#ffc94a" stroke="#28233e" stroke-width="3"/>
  <path d="M694 250l70-36-22 34 20 8-30 2-12 20-6-24z" fill="#fffdf6" stroke="#28233e" stroke-width="3" stroke-linejoin="round"/>
  <g><ellipse cx="120" cy="710" rx="112" ry="70" fill="#3f9d75"/><ellipse cx="850" cy="718" rx="118" ry="68" fill="#3f9d75"/></g>
  <g><path d="M110 706v-50" stroke="#2b6c52" stroke-width="5"/><circle cx="110" cy="646" r="18" fill="#ffc94a"/><circle cx="110" cy="646" r="7" fill="#e34f5f"/></g>
  <g><path d="M850 707v-45" stroke="#2b6c52" stroke-width="5"/><circle cx="850" cy="652" r="18" fill="#ffc94a"/><circle cx="850" cy="652" r="7" fill="#e34f5f"/></g>
  <g fill="#e34f5f"><circle cx="240" cy="190" r="6"/><circle cx="700" cy="196" r="5"/></g><g fill="#ffc94a"><circle cx="620" cy="230" r="7"/><circle cx="320" cy="240" r="5"/></g>
`);
const artReading = playArt("ภาพประกอบมุมอ่านหนังสือใต้ต้นไม้: ผู้ใหญ่และเด็กนั่งอ่านหนังสือด้วยกันบนผ้าปูหญ้า", `
  <defs><linearGradient id="plReadSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e8"/><stop offset="1" stop-color="#d9f4ea"/></linearGradient></defs>
  <rect width="960" height="760" fill="url(#plReadSky)"/>
  <circle cx="786" cy="126" r="74" fill="#ffc94a"/><circle cx="786" cy="126" r="118" fill="#ffe19a" opacity=".48"/>
  <path d="M0 446c144-76 291-66 430-16 154 56 324 52 530-20v350H0z" fill="#b9e7d8"/>
  <path d="M0 566c176-62 333-59 489-13 153 45 300 42 471-17v224H0z" fill="#7bcfa9"/>
  <g><rect x="106" y="210" width="42" height="340" rx="20" fill="#6d4a33"/><path d="M126 300l-82-64M128 286l86-76" stroke="#6d4a33" stroke-width="24" stroke-linecap="round"/><circle cx="130" cy="202" r="128" fill="#66c39d"/><circle cx="28" cy="274" r="76" fill="#8bd8b7"/><circle cx="238" cy="284" r="84" fill="#55b28d"/><circle cx="138" cy="92" r="72" fill="#78cfaa"/></g>
  <path d="M152 620h656l58 140H94z" fill="#fffdf6" stroke="#28233e" stroke-width="4" stroke-linejoin="round"/>
  <g stroke="#e34f5f" stroke-width="18" opacity=".75"><path d="M216 638h516M186 690h576M158 742h632"/></g>
  <circle cx="334" cy="412" r="42" fill="#e7b08a"/><path d="M292 400c7-33 20-49 42-49 24 0 37 16 42 49-22-11-62-11-84 0z" fill="#3b2b27"/>
  <path d="M236 638c14-112 38-184 98-184s84 72 98 184z" fill="#6750dc"/>
  <circle cx="642" cy="424" r="36" fill="#f4c7a1"/><path d="M606 414c6-28 17-42 36-42 20 0 31 14 36 42-19-10-53-10-72 0z" fill="#2f2427"/>
  <path d="M562 638c12-103 30-169 80-169s68 66 80 169z" fill="#e34f5f"/>
  <path d="M432 504c44-24 95-24 142 0l-10 84c-41-21-81-21-122 0z" fill="#fffdf6" stroke="#28233e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M508 492v88" stroke="#d7a85e" stroke-width="5"/><path d="M448 526c14-2 26 0 34 5M534 531c12-4 23-6 34-5M448 552c14-2 26 0 34 5M534 557c12-4 23-6 34-5" stroke="#069b91" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <path d="M748 300c42-10 66 4 84 34M760 352c45-5 74 8 96 36" fill="none" stroke="#28233e" stroke-width="4" stroke-linecap="round"/>
  <g fill="#e34f5f"><circle cx="266" cy="188" r="7"/><circle cx="704" cy="254" r="5"/></g><g fill="#ffc94a"><circle cx="553" cy="210" r="8"/><circle cx="822" cy="424" r="6"/></g>
  <g><path d="M70 742v-66" stroke="#286a50" stroke-width="5"/><circle cx="70" cy="654" r="22" fill="#ffc94a"/><circle cx="70" cy="654" r="8" fill="#e34f5f"/><path d="M878 748v-68" stroke="#286a50" stroke-width="5"/><circle cx="878" cy="660" r="22" fill="#ffc94a"/><circle cx="878" cy="660" r="8" fill="#e34f5f"/></g>
`);
const artMaking = playArt("ภาพประกอบโต๊ะประดิษฐ์กลางแจ้ง: เด็กสองคนช่วยกันลงสีบ้านกระดาษและประดับชิ้นงาน", `
  <defs><linearGradient id="plMakeBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7e5"/><stop offset="1" stop-color="#e4f5ed"/></linearGradient></defs>
  <rect width="960" height="760" fill="url(#plMakeBg)"/>
  <circle cx="182" cy="138" r="94" fill="#ffc94a" opacity=".55"/><circle cx="182" cy="138" r="42" fill="#ffc94a"/>
  <path d="M0 490c168-74 332-68 492-15 153 51 308 46 468-20v305H0z" fill="#9ddcc5"/>
  <path d="M0 610c190-54 361-52 523-8 149 40 289 35 437-14v172H0z" fill="#67c39d"/>
  <path d="M116 96Q480 158 844 98" fill="none" stroke="#28233e" stroke-width="4"/>
  <g><path d="M206 112l28 4-10 34z" fill="#e34f5f"/><path d="M346 130l28 3-10 35z" fill="#069b91"/><path d="M486 138l28 1-10 35z" fill="#ffc94a"/><path d="M626 130l28-3-9 35z" fill="#6750dc"/><path d="M766 115l28-4-8 34z" fill="#e34f5f"/></g>
  <rect x="230" y="560" width="500" height="42" rx="14" fill="#b98348" stroke="#28233e" stroke-width="4"/>
  <ellipse cx="480" cy="558" rx="254" ry="54" fill="#d8aa60" stroke="#28233e" stroke-width="4"/>
  <path d="M286 600l-20 132M674 600l20 132" stroke="#8d6138" stroke-width="26" stroke-linecap="round"/>
  <path d="M406 404h146v148H406z" fill="#e8c38b" stroke="#28233e" stroke-width="5"/><path d="M406 404l73-70 73 70z" fill="#d4554b" stroke="#28233e" stroke-width="5" stroke-linejoin="round"/>
  <rect x="448" y="466" width="60" height="86" rx="26" fill="#6750dc" stroke="#28233e" stroke-width="4"/><circle cx="478" cy="454" r="20" fill="#ffc94a" stroke="#28233e" stroke-width="4"/>
  <circle cx="354" cy="378" r="36" fill="#f4c7a1"/><path d="M318 366c6-28 17-42 36-42 20 0 31 14 36 42-19-10-53-10-72 0z" fill="#3a2a2b"/>
  <path d="M286 560c10-82 30-138 72-138 40 0 58 56 66 138z" fill="#069b91"/><path d="M402 494c33-12 55-10 74 1" fill="none" stroke="#069b91" stroke-width="22" stroke-linecap="round"/><circle cx="485" cy="495" r="13" fill="#f4c7a1"/>
  <circle cx="628" cy="382" r="34" fill="#b97850"/><path d="M593 372c6-27 16-40 35-40 20 0 30 13 35 40-19-9-51-9-70 0z" fill="#28233e"/>
  <path d="M558 560c8-80 29-132 72-132 42 0 62 52 70 132z" fill="#e34f5f"/><path d="M572 492c-29-12-48-11-66 0" fill="none" stroke="#e34f5f" stroke-width="22" stroke-linecap="round"/><circle cx="497" cy="492" r="13" fill="#b97850"/>
  <rect x="318" y="522" width="52" height="46" rx="9" fill="#fffdf6" stroke="#28233e" stroke-width="3" transform="rotate(-7 344 545)"/><rect x="588" y="522" width="52" height="46" rx="9" fill="#ffc94a" stroke="#28233e" stroke-width="3" transform="rotate(6 614 545)"/>
  <g><circle cx="724" cy="534" r="24" fill="#6750dc" stroke="#28233e" stroke-width="3"/><circle cx="774" cy="540" r="22" fill="#e34f5f" stroke="#28233e" stroke-width="3"/><path d="M706 512l16 14M760 512l-8 20" stroke="#28233e" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M702 660l22-114c5-24 16-34 36-34M792 664l-12-92" stroke="#8d6138" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <g fill="#e34f5f"><circle cx="260" cy="222" r="7"/><circle cx="752" cy="242" r="6"/></g><g fill="#ffc94a"><circle cx="582" cy="228" r="7"/><circle cx="856" cy="452" r="5"/></g>
`);
const artGarden = playArt("ภาพประกอบสวนผักชุมชน: เด็กและผู้ใหญ่ช่วยกันรดน้ำต้นกล้าและสังเกตใบไม้ในแปลงปลูก", `
  <defs><linearGradient id="plGardenBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e9"/><stop offset="1" stop-color="#ddf4e8"/></linearGradient></defs>
  <rect width="960" height="760" fill="url(#plGardenBg)"/>
  <circle cx="778" cy="122" r="104" fill="#ffe199" opacity=".52"/><circle cx="778" cy="122" r="48" fill="#ffc94a"/>
  <path d="M0 438c152-76 286-68 426-18 157 55 331 55 534-22v362H0z" fill="#b7e7d8"/>
  <path d="M0 566c174-61 333-58 488-12 154 45 303 42 472-18v224H0z" fill="#78cfa9"/>
  <g><rect x="76" y="250" width="30" height="258" rx="14" fill="#6b4935"/><circle cx="91" cy="236" r="88" fill="#64c39b"/><circle cx="36" cy="292" r="56" fill="#86d6b4"/><circle cx="148" cy="292" r="60" fill="#54b18c"/></g>
  <g><rect x="862" y="252" width="30" height="248" rx="14" fill="#6b4935"/><circle cx="877" cy="240" r="84" fill="#64c39b"/><circle cx="924" cy="296" r="54" fill="#86d6b4"/><circle cx="820" cy="296" r="58" fill="#54b18c"/></g>
  <path d="M180 560h600l72 168H108z" fill="#b98348" stroke="#28233e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M206 596h548M182 652h596" stroke="#8d6138" stroke-width="4" opacity=".55"/>
  <g><path d="M290 592c0-42 17-78 40-78s40 36 40 78z" fill="#3f9d75"/><path d="M250 592c8-30 21-50 42-50s34 20 42 50z" fill="#67c39d"/><path d="M530 592c0-42 17-78 40-78s40 36 40 78z" fill="#3f9d75"/><path d="M612 592c9-32 23-54 45-54s37 22 45 54z" fill="#67c39d"/><path d="M748 592c0-40 15-74 36-74s36 34 36 74z" fill="#3f9d75"/></g>
  <circle cx="362" cy="358" r="36" fill="#e7b08a"/><path d="M326 346c6-28 17-42 36-42 20 0 31 14 36 42-19-10-53-10-72 0z" fill="#4c3428"/>
  <path d="M288 558c12-100 34-162 76-162 42 0 62 62 72 162z" fill="#6750dc"/><path d="M402 488c42 2 68 20 86 48" fill="none" stroke="#6750dc" stroke-width="22" stroke-linecap="round"/><circle cx="494" cy="540" r="13" fill="#e7b08a"/>
  <circle cx="646" cy="396" r="34" fill="#f4c7a1"/><path d="M611 386c6-27 16-40 35-40 20 0 30 13 35 40-19-9-51-9-70 0z" fill="#2f2427"/>
  <path d="M578 558c10-88 29-142 68-142 40 0 59 54 68 142z" fill="#e34f5f"/><path d="M612 494c-34 1-57 17-76 40" fill="none" stroke="#e34f5f" stroke-width="22" stroke-linecap="round"/><circle cx="530" cy="538" r="13" fill="#f4c7a1"/>
  <circle cx="762" cy="454" r="28" fill="none" stroke="#28233e" stroke-width="7"/><path d="M784 476l38 38" stroke="#28233e" stroke-width="10" stroke-linecap="round"/>
  <g><path d="M402 630c24-18 48-1 48 32 0 29-23 48-48 36z" fill="#bfe5f4" stroke="#28233e" stroke-width="5"/><path d="M416 632h-3v68M402 630c-24-9-40 3-42 27 22 3 37-2 46-13" fill="#6750dc" stroke="#28233e" stroke-width="5" stroke-linejoin="round"/></g>
  <g fill="#e34f5f"><circle cx="270" cy="218" r="6"/><circle cx="724" cy="246" r="6"/></g><g fill="#ffc94a"><circle cx="606" cy="226" r="7"/><circle cx="208" cy="394" r="5"/></g>
  <g><circle cx="274" cy="322" r="8" fill="#e34f5f"/><circle cx="274" cy="322" r="18" fill="none" stroke="#28233e" stroke-width="3"/><circle cx="286" cy="322" r="8" fill="#ffc94a"/></g>
  <g><circle cx="806" cy="374" r="8" fill="#6750dc"/><circle cx="806" cy="374" r="18" fill="none" stroke="#28233e" stroke-width="3"/><circle cx="818" cy="374" r="8" fill="#069b91"/></g>
`);


export default {
  id: "playful",
  extends: true,
  category: "education",
  register: "community",
  transition: "zoom",
  routing: {
    useWhen: "A family learning day, community celebration, or inclusive workshop needs buoyant energy and clear, playful wayfinding",
    fonts: "Fredoka EN · Mali TH",
    grammar: "cream confetti fields, soft lozenge shapes, tilted workshop cards, giant friendly numerals, illustrated map pins, elastic but readable motion",
    avoid: "toddler UI, rainbow on every object, purposeless confetti, dense paragraphs, crowding out Thai line-height",
  },
  credits: "ภาพประกอบต้นฉบับสำหรับแม่แบบ; ภาพ: Shixart1985 via Wikimedia Commons (CC BY 2.0); Nick Ares via Wikimedia Commons (CC BY-SA 2.0)",
  css: String.raw`
html${S}{--a1:#e34f5f;--a2:#6750dc;--a3:#069b91;--sun:#ffc94a;--mint:#dff6ed;--cream:#fff7e8;--grad:linear-gradient(90deg,#e34f5f,#6750dc);--bg0:#fff1d8;--bg1:#fffaf0;--ink:#28233e;--muted:#5a536e;--line:rgba(40,35,62,.25);--glass:#fffdf6;--soft:#f3e7ff;--on-a1:#fff;--slide-bg:#fff5df;--media-r:24px;--person-r:46% 54% 50% 50%;--hdr-ink:#28233e;--hdr-muted:#3f374f;--hdr-accent:#87334b;
  --sans:"Fredoka","Mali","Leelawadee UI",sans-serif;--display:"Fredoka","Mali","Leelawadee UI",sans-serif}
${S} .bg{background:
  radial-gradient(circle at 7% 12%,rgba(255,201,74,.48) 0 4.5vw,transparent 4.6vw),
  radial-gradient(circle at 91% 84%,rgba(6,155,145,.24) 0 8vw,transparent 8.1vw),
  radial-gradient(circle at 78% 8%,rgba(103,80,220,.22) 0 5vw,transparent 5.1vw),
  linear-gradient(135deg,#fffaf0,#ffeedc 55%,#f6e9ff)}
${S} .bg::before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,rgba(40,35,62,.16) 1.2px,transparent 1.3px);background-size:24px 24px;mask-image:linear-gradient(120deg,#000,transparent 55%,#000)}
${S} .bg::after{content:"";inset:auto 4vw 3vh auto;width:34vw;height:60vh;opacity:1;background:radial-gradient(70% 70% at 50% 50%,rgba(227,79,95,.16),transparent 66%);border-radius:50%}
${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:34px 50px 23px;background:
  radial-gradient(circle at 92% 12%,rgba(255,201,74,.25),transparent 29%),
  radial-gradient(circle at 8% 92%,rgba(6,155,145,.16),transparent 31%),
  linear-gradient(120deg,rgba(255,255,255,.38),rgba(103,80,220,.04) 55%,rgba(227,79,95,.055)),
  var(--slide-bg);
  box-shadow:inset 0 0 0 1px rgba(40,35,62,.045)}
${S} .slide::before{width:106px;height:14px;left:50px;top:13px;border-radius:20px;background:linear-gradient(90deg,#e34f5f,#ffc94a 55%,#069b91);box-shadow:0 4px 0 rgba(40,35,62,.12)}
${S} .slide::after{display:block;content:"PLAY";right:2.5vw;top:28%;font-family:var(--display);font-size:clamp(90px,13vw,170px);letter-spacing:-.08em;color:rgba(103,80,220,.055);-webkit-text-stroke:0;transform:rotate(7deg);opacity:1}
${S} .slide:nth-child(3n+2)::after{content:"MAKE";color:rgba(227,79,95,.05);transform:rotate(-7deg)}
${S} .slide:nth-child(3n)::after{content:"SHARE";color:rgba(6,155,145,.055);transform:rotate(4deg)}
${S} .header{height:56px;align-items:flex-start;padding-bottom:10px}
${S} .mark{border-radius:34% 66% 54% 46%;background:#ffc94a;color:#28233e;border:2px solid #28233e;box-shadow:5px 7px 0 #6750dc,0 12px 22px rgba(40,35,62,.13);font-family:var(--display);font-size:18px;font-weight:700;transform:rotate(-4deg)}
${S} .brand-text strong{font-size:16px;font-weight:700;letter-spacing:.01em;color:#28233e}
${S} .brand-text span{font-size:11.5px;color:#171321!important;background:rgba(255,253,246,.94);padding:2px 6px;border-radius:5px;text-transform:uppercase;letter-spacing:.06em;width:max-content}
${S} .kicker{font-size:12.5px;font-weight:600;letter-spacing:.03em;text-transform:none;color:#5f5575}
${S} .kicker b{font-size:14px;color:#87334b}
${S} .footer{padding-top:8px;font-size:12.5px;color:#5a536e;border-top:2px dashed rgba(40,35,62,.15)}
${S} .footer span:last-child{background:#ffc94a;color:#28233e;padding:4px 10px;border-radius:999px;font-weight:700}
${S} h1,${S} h2,${S} h3{font-family:var(--display);letter-spacing:-.018em;color:#28233e;line-height:1.26}
${S} h1{font-size:clamp(43px,5.2vw,74px);line-height:1.2}
${S} h2{font-size:clamp(31px,3.8vw,49px);line-height:1.26;margin-bottom:12px}
${S} h3{font-weight:700;line-height:1.38}
${S} p,${S} li{font-family:var(--sans);color:#5a536e;line-height:1.62}
${S} .lead{font-family:var(--sans);font-size:clamp(17px,1.7vw,21px);font-weight:500;color:#4d465f;line-height:1.64}
${S} .eyebrow{display:flex;align-items:center;gap:14px;font-family:var(--sans);font-size:13px;font-weight:700;letter-spacing:.08em;line-height:1.4;text-transform:uppercase;color:#87334b;margin-bottom:10px}
${S} .eyebrow::before{content:"";flex:0 0 10px;width:10px;height:10px;border-radius:4px;background:#ffc94a;box-shadow:3px 3px 0 #e34f5f;margin:0}
${S} .grad,${S} .big-number,${S} .quote::before{background:none;color:#a93e4b;-webkit-text-fill-color:currentColor;animation:none}
${S} .tag,${S} .pill{border-radius:999px;background:#fffdf6;border:2px solid #28233e;box-shadow:3px 4px 0 rgba(103,80,220,.2);color:#28233e;font-family:var(--sans);font-weight:600;letter-spacing:.02em;backdrop-filter:none}
${S} .card,${S} .era,${S} .flow-step,${S} .mini-table,${S} .tier{border-radius:28px 14px 30px 18px;background:linear-gradient(145deg,#fffdf6,#fff5d8);border:2px solid #28233e;box-shadow:7px 9px 0 rgba(103,80,220,.2),0 18px 36px rgba(40,35,62,.08);backdrop-filter:none;transition:transform .3s ease,box-shadow .3s ease}
${S} .card:hover,${S} .flow-step:hover,${S} .tier:hover{transform:translateY(-5px) rotate(-.3deg);box-shadow:9px 12px 0 rgba(103,80,220,.2),0 24px 42px rgba(40,35,62,.11)}
${S} .card:nth-child(2n){background:linear-gradient(145deg,#fffdf6,#fff0bd)}
${S} .mini-table th{background:#6750dc;color:#fff;border-bottom:2px solid #28233e;letter-spacing:.04em;text-transform:none;font-size:13px}
${S} .mini-table td{color:#4f4862;background:#fffdf6}
${S} .fill{background:linear-gradient(90deg,#e34f5f,#ffc94a)}
${S} .track{background:#f0e4fc;border:1px solid rgba(40,35,62,.12)}
${S} .slide.active [data-animate]{animation-name:playPop}
${S} .slide.active [data-words] .w{animation-name:playWord}
${S} .slide.active .play-map-frame[data-animate]{animation-name:playMapEnter}
@keyframes playMapEnter{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes playPop{from{opacity:0;transform:translateY(24px) scale(.91) rotate(-1.5deg)}to{opacity:1;transform:none}}
@keyframes playWord{from{opacity:0;transform:translateY(.55em) rotate(3deg) scale(.9)}to{opacity:1;transform:none}}
${S} .ph-icon{width:26px;height:26px}
${S} .play-cover{display:grid;grid-template-columns:minmax(0,1.03fr) minmax(340px,.97fr);gap:clamp(28px,4.2vw,58px);align-items:center;position:relative;overflow:visible}
${S} .play-cover .eyebrow{margin-bottom:34px}
${S} .play-cover h1{max-width:640px}
${S} .play-cover .lead{max-width:560px;margin-top:17px}
${S} .play-meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
${S} .play-meta span{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:rgba(255,253,246,.84);border:1.5px solid rgba(40,35,62,.22);font-size:13.5px;font-weight:600;color:#28233e}
${S} .play-photo-blob{position:relative;min-height:445px;isolation:isolate}
${S} .play-photo-blob::before{content:"";position:absolute;inset:7% 1% 4% 7%;border-radius:46% 54% 34px 34px / 52% 42% 34px 34px;background:linear-gradient(145deg,#6750dc,#e34f5f 70%);transform:rotate(-5deg);box-shadow:16px 22px 0 rgba(255,201,74,.72),0 28px 54px rgba(40,35,62,.15)}
${S} .play-photo-blob .media{position:absolute;inset:3% 4% 8% 2%;border-radius:48% 52% 28px 28px / 52% 46% 28px 28px;border:9px solid #fffdf6;box-shadow:0 22px 44px rgba(40,35,62,.17);transform:rotate(2deg);--ar:auto;background:linear-gradient(145deg,#6750dc,#e34f5f)}${S} .play-art-svg{display:block;width:100%;height:100%}
${S} .play-photo-blob .credit{left:20px;right:auto;bottom:16px;max-width:calc(100% - 40px);white-space:normal;line-height:1.35;background:#121018!important;color:#fff!important;font-weight:600;transform:none}
${S} .credit{background:#000!important;color:#fff!important;border:1px solid #fff}
${S} .play-badge{position:absolute;left:-8px;top:7%;z-index:4;width:124px;min-height:124px;padding:9px;border-radius:50%;background:#ffc94a;border:3px solid #28233e;box-shadow:5px 6px 0 #069b91;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:13.5px;line-height:1.28;font-weight:700;color:#171321;transform:rotate(-9deg)}
${S} .play-badge,${S} .play-badge span{color:#171321!important;line-height:1.28}
${S} .play-badge span{display:block;background:#ffc94a;padding:2px;border-radius:8px}
${S} .play-badge strong{display:block;font-size:24px;line-height:1.15;color:#171321!important}
${S} .play-spark{position:absolute;right:-4px;bottom:5%;z-index:4;width:64px;aspect-ratio:1;border-radius:32% 68% 58% 42%;background:#069b91;border:3px solid #28233e;display:grid;place-items:center;color:#fff;box-shadow:4px 5px 0 #e34f5f}
${S} .play-agenda-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(260px,.48fr);gap:clamp(26px,4vw,50px);align-items:center}
${S} .play-agenda-grid .agenda{grid-template-columns:1fr;gap:4px}
${S} .play-agenda-grid .agenda li{grid-template-columns:96px 1fr;gap:1px 14px;padding:8px 0;border-bottom:2px dashed rgba(40,35,62,.14)}
${S} .play-agenda-grid .agenda li>b{grid-row:span 2;font-size:24px;color:#a93e4b;background:#ffc94a;border-radius:18px 8px 16px 10px;width:84px;height:48px;display:grid;place-items:center;border:1.5px solid #28233e;box-shadow:3px 4px 0 rgba(103,80,220,.2)}
${S} .play-agenda-grid .agenda li>span{font-size:18px;color:#28233e}
${S} .play-agenda-grid .agenda li>small{font-size:13.5px;color:#5a536e}
${S} .play-day-card{position:relative;padding:34px 38px 40px;border-radius:38% 62% 45% 55% / 53% 42% 58% 47%;background:linear-gradient(145deg,#3f2aae,#5139c8);color:#fff;border:3px solid #28233e;box-shadow:12px 15px 0 rgba(255,201,74,.8),0 24px 46px rgba(40,35,62,.16);text-align:center;transform:rotate(2deg)}
@media screen and (max-width:720px){${S} .play-day-card{border-radius:46px;padding:30px 24px 40px}}
${S} .play-day-card .ph-icon{width:54px;height:54px;margin:0 auto 12px;color:#ffc94a}
${S} .play-day-card strong{display:block;font-family:var(--display);font-size:34px;line-height:1.32;color:#fff}
${S} .play-day-card span{display:block;margin-top:8px;font-size:14px;line-height:1.55;color:#fff!important}
${S} .play-day-card::after{content:"09:00–16:30";position:absolute;left:50%;bottom:-16px;transform:translateX(-50%) rotate(-3deg);background:#ffc94a;color:#28233e;border:2px solid #28233e;padding:7px 13px;border-radius:999px;font-size:13.5px;font-weight:700;white-space:nowrap}
${S} .play-map-grid{display:grid;grid-template-columns:minmax(0,1.36fr) minmax(250px,.5fr);gap:clamp(24px,3.6vw,45px);align-items:center}
${S} .play-map-frame{position:relative;height:min(410px,50vh);border-radius:42px 18px 38px 22px;border:3px solid #28233e;background:linear-gradient(145deg,#dff6ed,#fff6cb);box-shadow:10px 12px 0 rgba(103,80,220,.18),0 24px 44px rgba(40,35,62,.1);overflow:hidden}
${S} .hotspots{width:100%;height:100%;border-radius:0}
${S} .play-map{width:100%;height:100%;display:block}
${S} .play-map .ground{fill:#fff9e9}
${S} .play-map .water{fill:#bdebe9;stroke:#069b91;stroke-width:3}
${S} .play-map .path{fill:none;stroke:#6750dc;stroke-width:8;stroke-linecap:round;stroke-dasharray:1 14;opacity:.55}
${S} .play-map .hill{fill:#ffe59c;stroke:#28233e;stroke-width:2.5}
${S} .play-map .tree{fill:#7ad6a5;stroke:#28233e;stroke-width:2.5}
${S} .play-map text{font-family:var(--display);font-weight:700;fill:#28233e;font-size:15px}
${S} .hotspot{width:42px;height:42px;margin:-21px 0 0 -21px;border:3px solid #15111f;background:#a92b3b!important;color:#fff!important;box-shadow:4px 5px 0 rgba(40,35,62,.22);font-size:15px}
${S} .hotspot::after{border:3px solid #e34f5f;inset:-11px}
${S} .hotspot:nth-of-type(2n){background:#4d36c9!important}.hotspot:nth-of-type(3n){background:#056c66!important}
${S} .hs-pop{border-radius:22px 10px 24px 14px;border:2px solid #28233e;background:#fffdf6;box-shadow:7px 9px 0 rgba(40,35,62,.16);padding:13px 15px}
${S} .hs-pop h3{font-size:17px}.hs-pop p{font-size:15px;line-height:1.55;color:#4f4862}
${S} .play-map-copy{display:grid;gap:11px}
${S} .play-map-fact{display:grid;grid-template-columns:42px 1fr;gap:10px;align-items:start;padding:10px 12px;border-radius:18px 8px 20px 10px;background:rgba(255,253,246,.8);border:1.5px solid rgba(40,35,62,.16)}
${S} .play-map-fact .ph-icon{width:32px;height:32px;color:#069b91}
${S} .play-map-fact strong{display:block;font-size:14.5px;color:#28233e;line-height:1.35}
${S} .play-map-fact span{display:block;font-size:13.5px;color:#5a536e;line-height:1.45;margin-top:2px}
${S} .play-quiz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:2px}
${S} .play-flip{min-height:285px;perspective:1200px}
${S} .play-flip .flip-front,${S} .play-flip .flip-back{height:100%;padding:20px 20px 22px;border-radius:30px 13px 28px 17px;border:2.5px solid #28233e;box-shadow:7px 9px 0 rgba(103,80,220,.2),0 20px 36px rgba(40,35,62,.09);display:flex;flex-direction:column;justify-content:center;backface-visibility:hidden}
${S} .play-flip .flip-front{background:linear-gradient(145deg,#fffdf6,#fff2bd)}
${S} .play-flip:nth-child(2) .flip-front{background:linear-gradient(145deg,#f3efff,#e5dcff)}
${S} .play-flip:nth-child(3) .flip-front{background:linear-gradient(145deg,#e8fff7,#c9f1e8)}
${S} .play-flip .flip-back{background:linear-gradient(145deg,#b62b41,#861a2c);color:#fff;transform:rotateY(180deg);visibility:hidden}
${S} .play-flip.flipped .flip-front{transform:rotateY(-180deg);visibility:hidden}
${S} .play-flip.flipped .flip-back{transform:none;visibility:visible}
${S} .play-flip .quiz-no{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#ffc94a;border:2px solid #28233e;font-family:var(--display);font-size:15px;font-weight:700;margin-bottom:12px}
${S} .play-flip h3{font-size:21px;line-height:1.34}
${S} .play-flip p{font-size:15px;line-height:1.55;margin-top:7px}
${S} .play-flip .flip-back p{color:#fff}
${S} .play-flip .flip-back strong{font-family:var(--display);font-size:22px;color:#fff;display:block;margin-bottom:4px}
${S} .play-flip .flip-back .ph-icon{width:34px;height:34px;margin-bottom:10px;color:#ffc94a}
${S} .play-hint{font-size:13.5px;color:#5a536e;margin-top:10px;text-align:center}
${S} .play-flow .flow-step{min-height:190px;text-align:left;padding:18px 18px 20px;position:relative;overflow:visible}
${S} .play-flow .flow-step:nth-child(2){background:linear-gradient(145deg,#fffdf6,#e9e2ff);transform:rotate(.5deg)}
${S} .play-flow .flow-step:nth-child(3){background:linear-gradient(145deg,#fffdf6,#cff3ea);transform:rotate(-.4deg)}
${S} .play-flow .flow-step:nth-child(4){background:linear-gradient(145deg,#fffdf6,#ffe2a3);transform:rotate(.5deg)}
${S} .play-flow .flow-step .pill{width:42px;height:42px;display:grid;place-items:center;margin:0 0 12px;background:#6750dc;color:#fff;border-color:#28233e;box-shadow:3px 4px 0 #ffc94a;font-size:15px}
${S} .play-flow .flow-step .ph-icon{width:31px;height:31px;color:#e34f5f;margin-bottom:8px}
${S} .play-flow .flow-step:not(:last-child)::after{content:"✺";right:-17px;top:78px;font-size:27px;color:#069b91;background:none;-webkit-text-fill-color:currentColor}
${S} .play-flow .flow-step strong{font-size:16.5px;line-height:1.4;color:#28233e}
${S} .play-flow .flow-step span{font-size:13.5px;line-height:1.5;color:#5a536e}
${S} .play-team-grid{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(240px,.38fr);gap:32px;align-items:center}
${S} .play-team{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
${S} .play-team .person{display:grid;grid-template-columns:70px 1fr;gap:13px;align-items:center;padding:13px;border-radius:24px 10px 22px 12px;border:2px solid #28233e;background:linear-gradient(145deg,#fffdf6,#fff4cb);box-shadow:5px 7px 0 rgba(103,80,220,.16)}
${S} .play-team .person:nth-child(2){background:linear-gradient(145deg,#fffdf6,#e9e1ff)}
${S} .play-team .person:nth-child(3){background:linear-gradient(145deg,#fffdf6,#d9f6ee)}
${S} .play-team .person:nth-child(4){background:linear-gradient(145deg,#fffdf6,#ffe3dd)}
${S} .play-team .avatar{width:70px;aspect-ratio:1;border-radius:42% 58% 53% 47%;border:2px solid #28233e;background:#ffc94a;color:#28233e;font-size:23px;box-shadow:4px 5px 0 rgba(40,35,62,.12)}
${S} .play-team strong{font-size:15px;line-height:1.35}.play-team span{font-size:13.5px;line-height:1.4;color:#5a536e}
${S} .play-team-side{position:relative;padding:24px 22px;border-radius:48% 52% 38% 62% / 45% 39% 61% 55%;background:linear-gradient(145deg,#4530b7,#5d45d0);color:#fff!important;border:3px solid #28233e;box-shadow:8px 10px 0 #ffc94a;text-align:center;transform:rotate(-2deg)}
${S} .play-team-side .ph-icon{width:48px;height:48px;color:#ffc94a;margin:0 auto 10px}
${S} .play-team-side strong{display:block;font-family:var(--display);font-size:25px;line-height:1.25;color:#fff}
${S} .play-team-side span{display:block;font-size:13.5px;line-height:1.5;color:#fff!important;margin-top:8px;background:#34228f;padding:8px 10px;border-radius:12px}
${S} .play-mosaic-wrap{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(230px,.44fr);gap:24px;align-items:stretch}
${S} .play-mosaic{height:min(405px,48vh);gap:10px}
${S} .play-mosaic .media{border:5px solid #fffdf6;box-shadow:0 12px 24px rgba(40,35,62,.12);border-radius:22px 9px 18px 12px}${S} .play-mosaic .play-art-svg{width:100%;height:100%}
${S} .play-mosaic-copy{display:flex;flex-direction:column;justify-content:center;padding:20px 20px 22px;border-radius:30px 12px 26px 14px;background:linear-gradient(145deg,#fffdf6,#fff0bc);border:2px solid #28233e;box-shadow:7px 9px 0 rgba(103,80,220,.18)}
${S} .play-mosaic-copy h2{font-size:34px}
${S} .play-mosaic-copy p{font-size:15px;line-height:1.58}
${S} .play-mosaic-copy .ph-icon{width:42px;height:42px;color:#e34f5f;margin-bottom:12px}
${S} .play-quote-card{position:relative;padding:34px 42px;border-radius:52px 18px 44px 24px;background:linear-gradient(145deg,rgba(255,253,246,.92),rgba(243,231,255,.85));border:2.5px solid rgba(40,35,62,.23);box-shadow:12px 14px 0 rgba(255,201,74,.72),0 28px 50px rgba(40,35,62,.09);max-width:990px;margin:auto}
${S} .play-quote-card .quote{font-family:var(--display);font-weight:700;font-size:clamp(31px,4vw,54px);line-height:1.48;color:#28233e;max-width:780px}
${S} .play-quote-card .quote::before{font-size:86px;line-height:.65;margin-bottom:8px;color:#e34f5f}
${S} .play-quote-card .play-quote-sign{display:flex;align-items:center;gap:12px;margin-top:20px;font-size:14px;color:#5a536e}
${S} .play-quote-card .play-quote-sign .ph-icon{width:38px;height:38px;color:#069b91}
${S} .play-quote-orbit{position:absolute;right:-22px;top:-28px;width:104px;aspect-ratio:1;border-radius:50%;border:3px solid #28233e;background:#ffc94a;display:grid;place-items:center;font-family:var(--display);font-weight:700;font-size:15px;text-align:center;line-height:1.2;box-shadow:5px 7px 0 #6750dc;transform:rotate(8deg)}
${S} .play-bento{grid-template-columns:1.2fr .9fr 1fr;grid-auto-rows:minmax(142px,auto);gap:14px}
${S} .play-bento .card{padding:20px;display:flex;flex-direction:column;justify-content:space-between}
${S} .play-bento .card.w2{grid-column:span 1}
${S} .play-bento .card h3{font-size:19px;margin:9px 0 4px}
${S} .play-bento .card p{font-size:15px;line-height:1.56}
${S} .play-bento .ph-icon{width:36px;height:36px;color:#e34f5f}
${S} .play-bento .card:nth-child(2) .ph-icon{color:#6750dc}.play-bento .card:nth-child(3) .ph-icon{color:#069b91}.play-bento .card:nth-child(4) .ph-icon{color:#a93e4b}
${S} .play-check{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:#28233e;margin-top:8px}
${S} .play-check::before{content:"";width:20px;height:20px;border-radius:7px;border:2px solid #28233e;background:#ffc94a;box-shadow:2px 2px 0 rgba(40,35,62,.12);flex:none}
${S} .play-closing{display:grid;grid-template-columns:minmax(0,.92fr) minmax(320px,.82fr);gap:clamp(30px,4.6vw,64px);align-items:center}
${S} .play-closing .lead{max-width:520px}
${S} .play-closing-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
${S} .play-closing-actions span{padding:9px 13px;border-radius:999px;background:#fffdf6;border:2px solid #28233e;font-size:13.5px;font-weight:600;color:#28233e;box-shadow:3px 4px 0 rgba(103,80,220,.16)}
${S} .play-credit-line{font-size:13.5px;line-height:1.45;color:#4f4862;margin-top:12px}
${S} .play-closing-photo{position:relative;min-height:385px}
${S} .play-closing-photo::before{content:"";position:absolute;inset:7% -1% 1% 8%;border-radius:52% 48% 38% 62% / 45% 39% 61% 55%;background:linear-gradient(145deg,#069b91,#6750dc);transform:rotate(5deg);box-shadow:12px 15px 0 #ffc94a}
${S} .play-closing-photo .media{position:absolute;inset:2% 4% 7% 0;border-radius:45% 55% 43% 57% / 54% 43% 57% 46%;border:8px solid #fffdf6;box-shadow:0 24px 44px rgba(40,35,62,.16);--ar:auto}
${S} .play-thanks{position:absolute;right:-12px;top:-12px;z-index:3;width:104px;aspect-ratio:1;border-radius:50%;background:#a92b3b;color:#fff!important;border:3px solid #28233e;box-shadow:5px 7px 0 #ffc94a;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:18px;line-height:1.3;transform:rotate(8deg)}
${S} .play-confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden}
${S} .play-confetti i{position:absolute;width:13px;height:24px;border-radius:5px;background:var(--c,#e34f5f);transform:translateY(-18px) rotate(var(--r,0deg));animation:playCelebrate 2.2s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
${S} .play-confetti i:nth-child(1){left:8%;top:18%;--c:#ffc94a;--r:22deg;--d:.2s}.play-confetti i:nth-child(2){left:16%;top:9%;--c:#069b91;--r:-18deg;--d:.35s}.play-confetti i:nth-child(3){right:12%;top:7%;--c:#6750dc;--r:33deg;--d:.25s}.play-confetti i:nth-child(4){right:7%;top:22%;--c:#e34f5f;--r:-30deg;--d:.45s}.play-confetti i:nth-child(5){right:22%;bottom:10%;--c:#ffc94a;--r:12deg;--d:.4s}
@keyframes playCelebrate{from{opacity:0;transform:translateY(-28px) rotate(var(--r,0deg)) scale(.65)}to{opacity:.9;transform:translateY(0) rotate(var(--r,0deg)) scale(1)}}
@media(max-width:1000px){
  ${S} .play-cover,${S} .play-agenda-grid,${S} .play-map-grid,${S} .play-team-grid,${S} .play-mosaic-wrap,${S} .play-closing{grid-template-columns:1fr}
  ${S} .play-photo-blob{min-height:410px}
  ${S} .play-day-card{max-width:360px;margin:16px auto 0}
  ${S} .play-team{grid-template-columns:repeat(2,minmax(0,1fr))}
  ${S} .play-quiz{grid-template-columns:1fr 1fr}
  ${S} .play-flow{grid-template-columns:1fr 1fr}
  ${S} .play-bento{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
  ${S} .slide{padding:26px 20px 22px;grid-template-rows:auto auto auto;align-content:start;background:linear-gradient(180deg,#fff8ea,#fff0da)}
  ${S} .slide::before{left:22px;top:12px;width:82px;height:10px}
  ${S} .slide::after{display:none}
  ${S} .header{height:auto;padding-bottom:9px}
  ${S} .play-cover{grid-template-columns:1fr!important;gap:20px}
  ${S} .play-cover h1{font-size:clamp(36px,10vw,46px);line-height:1.24}
  ${S} .play-photo-blob{min-height:350px;margin:8px 0 0}
  ${S} .play-meta{gap:7px;margin-top:14px}.play-meta span{font-size:13.5px;padding:7px 10px}
  ${S} .play-agenda-grid{grid-template-columns:1fr!important}
  ${S} .play-day-card{margin-top:20px}
  ${S} .play-map-grid{grid-template-columns:1fr!important}
  ${S} .play-map-frame{height:360px}
  ${S} .play-quiz{grid-template-columns:1fr!important}
  ${S} .play-flip{min-height:220px}
  ${S} .play-flow{grid-template-columns:1fr!important}
  ${S} .play-flow .flow-step:not(:last-child)::after{display:none}
  ${S} .play-team-grid{grid-template-columns:1fr!important}
  ${S} .play-team{grid-template-columns:1fr!important}
  ${S} .play-team-side{max-width:360px;margin:12px auto 0}
  ${S} .play-mosaic-wrap{grid-template-columns:1fr!important}
  ${S} .play-mosaic{height:auto}
  ${S} .play-mosaic-copy{order:-1}
  ${S} .play-quote-card{padding:28px 24px;border-radius:32px 14px 30px 16px}
  ${S} .play-quote-orbit{width:78px;right:-8px;top:-22px;font-size:12px}
  ${S} .play-bento{grid-template-columns:1fr!important}
  ${S} .play-closing{grid-template-columns:1fr!important}
  ${S} .play-closing-photo{min-height:340px;margin-top:12px}
  ${S} .play-confetti{display:none}
  html${S} .content{padding-bottom:20px!important}
}
@media print{${S} .play-flip .flip-front{display:none}${S} .play-flip .flip-back{visibility:visible!important}${S} .play-confetti{display:none}}

@media(max-width:720px){
  ${S} .play-quote-card .quote{margin-inline:0;font-size:clamp(25px,7.3vw,31px);text-wrap:balance}
  ${S} .play-quote-card{padding-inline:16px}
}
`,
  slides: String.raw`
<section class="slide active">
  ${head("01", "Family learning day", "มหกรรมเรียนรู้ครอบครัว")}
  <div class="play-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="content play-cover">
    <div>
      <div class="eyebrow" data-animate>ทุกวัย · ทุกครอบครัว · มาสนุกด้วยกัน</div>
      <h1 data-words>ชวนกันมาเล่น<br><span style="color:#a93e4b">เรียนรู้ทั้งบ้าน</span></h1>
      <p class="lead" data-animate>ชวนเด็ก ๆ และผู้ใหญ่มาลองทำสิ่งใหม่ด้วยกันในสวนชุมชน เลือกกิจกรรมที่ชอบแล้วเล่นได้เลย</p>
      <div class="play-meta" data-animate><span>${icon("calendar-heart")} 14 กุมภาพันธ์ 2570</span><span>${icon("map-pin")} สวนชุมชนบ้านสีสัน</span><span>${icon("ticket")} เข้าร่วมฟรี</span></div>
    </div>
    <div class="play-photo-blob" data-animate>
      <figure class="media">${artCover}<figcaption class="credit">ภาพประกอบต้นฉบับสำหรับแม่แบบ</figcaption></figure>
      <div class="play-badge"><span><strong>01</strong>วันเต็ม<br>ของความอยากรู้</span></div>
      <div class="play-spark">${icon("sparkle")}</div>
    </div>
  </div>
  ${foot("บ้านเรียนรู้สีสัน · มหกรรมเรียนรู้ครอบครัว 2570", "01")}
</section>

<section class="slide">
  ${head("02", "Programme", "ตารางกิจกรรม")}
  <div class="content play-agenda-grid">
    <div>
      <div class="eyebrow" data-animate>Choose your own rhythm</div>
      <h2 data-animate>วันนี้มีอะไรให้<br>ลองทำกันบ้าง</h2>
      <ol class="agenda" data-animate>
        <li><b>09:00</b><span>เปิดสวนและรับสมุดกิจกรรม</span><small>รับแผนที่ประจำวันและดวงตราประทับแรก</small></li>
        <li><b>09:45</b><span>Story corner</span><small>เล่านิทานสองภาษาและทำหุ่นมือจากกระดาษ</small></li>
        <li><b>11:15</b><span>Make &amp; taste</span><small>ทำขนมง่าย ๆ จากวัตถุดิบในชุมชน</small></li>
        <li><b>13:30</b><span>Playground lab</span><small>ทดลองของเล่นลม แสง และเสียง</small></li>
        <li><b>15:15</b><span>Share circle</span><small>นั่งล้อมวงเล่าสิ่งที่เรียนรู้ร่วมกัน</small></li>
      </ol>
    </div>
    <div class="play-day-card" data-animate>${icon("sun-horizon")}<strong>09:00<br>ถึง 16:30</strong><span>เดินเข้าออกได้<br>ไม่ต้องอยู่ครบทุกช่วง</span></div>
  </div>
  ${foot("Programme · เลือกช่วงกิจกรรมที่เหมาะกับครอบครัว", "02")}
</section>

<section class="slide">
  ${head("03", "Play map", "แผนที่กิจกรรม")}
  <div class="content play-map-grid">
    <div class="play-map-frame" data-animate>
      <div class="hotspots">
        <svg class="play-map" viewBox="0 0 760 460" role="img" aria-label="แผนที่สวนชุมชนบ้านสีสัน">
          <rect width="760" height="460" class="ground"></rect>
          <path d="M-20 320 C120 280 180 360 310 305 S500 240 790 300 L790 470 L-20 470Z" class="water"></path>
          <path d="M45 90 C180 150 230 70 350 125 S560 210 740 140" class="path"></path>
          <path d="M100 390 C180 250 280 215 420 205 S585 120 720 80" class="path"></path>
          <circle cx="165" cy="150" r="48" class="hill"></circle><circle cx="604" cy="260" r="62" class="hill"></circle>
          <circle cx="300" cy="340" r="19" class="tree"></circle><circle cx="340" cy="360" r="17" class="tree"></circle><circle cx="560" cy="120" r="20" class="tree"></circle>
          <text x="54" y="50">ENTRY</text><text x="655" y="400">PICNIC</text><text x="300" y="440">POND</text><text x="490" y="95">MAKER</text>
        </svg>
        <button class="hotspot" style="--x:25%;--y:30%" aria-controls="pl-hs1" aria-label="จุดที่ 1 Story tent">1</button>
        <div class="hs-pop" id="pl-hs1" style="--x:25%;--y:30%" hidden><h3>Story tent</h3><p>เล่านิทาน 09:45 และ 14:00 เหมาะกับเด็กอายุ 3 ปีขึ้นไป</p></div>
        <button class="hotspot" style="--x:67%;--y:42%" aria-controls="pl-hs2" aria-label="จุดที่ 2 Maker table">2</button>
        <div class="hs-pop" id="pl-hs2" style="--x:67%;--y:42%" hidden><h3>Maker table</h3><p>ประดิษฐ์ของเล่นจากวัสดุเหลือใช้ มีอาสาสมัครช่วยตลอดช่วง</p></div>
        <button class="hotspot" style="--x:43%;--y:75%" aria-controls="pl-hs3" aria-label="จุดที่ 3 Pond deck">3</button>
        <div class="hs-pop left" id="pl-hs3" style="--x:43%;--y:75%" hidden><h3>Pond deck</h3><p>จุดพักร่มไม้และพื้นที่สงบสำหรับผู้ที่อยากนั่งพัก</p></div>
        <button class="hotspot" style="--x:85%;--y:69%" aria-controls="pl-hs4" aria-label="จุดที่ 4 Picnic lawn">4</button>
        <div class="hs-pop left" id="pl-hs4" style="--x:85%;--y:69%" hidden><h3>Picnic lawn</h3><p>ปูเสื่อกินข้าวและแลกเปลี่ยนของว่างกับเพื่อนบ้าน</p></div>
      </div>
    </div>
    <div class="play-map-copy">
      <div class="play-map-fact" data-animate>${icon("book-open-text")}<div><strong>Story tent</strong><span>นิทานสองภาษา · 09:45 / 14:00</span></div></div>
      <div class="play-map-fact" data-animate>${icon("hand-heart")}<div><strong>Maker table</strong><span>ประดิษฐ์และทดลอง · เปิดตลอดวัน</span></div></div>
      <div class="play-map-fact" data-animate>${icon("tree")}<div><strong>Pond deck</strong><span>พื้นที่พักเงียบ · มีทางลาดและที่นั่ง</span></div></div>
      <div class="play-map-fact" data-animate>${icon("picnic-table")}<div><strong>Picnic lawn</strong><span>พื้นที่กินข้าว · 13:00–14:00</span></div></div>
      <p data-animate style="font-size:13.5px;margin-top:2px;color:#5a536e">กดหมุดบนแผนที่เพื่อดูรายละเอียดแต่ละจุด</p>
    </div>
  </div>
  ${foot("Play map · กดหมุดเพื่อสำรวจจุดกิจกรรม", "03")}
</section>

<section class="slide">
  ${head("04", "Wonder quiz", "ลองทายกันดู")}
  <div class="content">
    <div class="eyebrow" data-animate>A little curiosity check</div>
    <h2 data-animate>ทายก่อน แล้วค่อย<br>เปิดคำตอบด้วยกัน</h2>
    <div class="play-quiz" data-animate>
      <div class="flip play-flip" tabindex="0" role="button" aria-label="เปิดคำตอบข้อที่ 1"><div class="flip-front"><div class="quiz-no">01</div><h3>ทำไมใบไม้<br>จึงมีสีเขียว?</h3><p>ใบไม้ทำงานด้วยคลอโรฟิลล์เพื่อรับแสง<br>แล้วเปลี่ยนเป็นอาหารให้ต้นไม้</p></div><div class="flip-back">${icon("leaf")}<strong>คลอโรฟิลล์</strong><p>เม็ดสีเขียวที่ดูดซับแสงและช่วยให้พืชสร้างอาหาร</p></div></div>
      <div class="flip play-flip" tabindex="0" role="button" aria-label="เปิดคำตอบข้อที่ 2"><div class="flip-front"><div class="quiz-no">02</div><h3>ของเล่นลม<br>ใช้แรงอะไร?</h3><p>เมื่อเราเป่า ลมจะดันใบพัดให้หมุน<br>และเก็บพลังงานจากการเคลื่อนที่ได้</p></div><div class="flip-back">${icon("wind")}<strong>แรงดันลม</strong><p>ลมที่ถูกบังคับให้ผ่านใบพัดทำให้เกิดการหมุน</p></div></div>
      <div class="flip play-flip" tabindex="0" role="button" aria-label="เปิดคำตอบข้อที่ 3"><div class="flip-front"><div class="quiz-no">03</div><h3>ทำไมทุกคน<br>ต้องมีเสียง?</h3><p>การฟังทุกเสียงทำให้เราเลือกได้<br>ว่าอยากลองอะไรต่อไป</p></div><div class="flip-back">${icon("chat-circle-dots")}<strong>เพราะการเรียนรู้<br>ไม่ต้องมีคำตอบเดียว</strong><p>ทุกคำถามมีคุณค่า แม้จะยังไม่มีคำตอบที่ชัดเจน</p></div></div>
    </div>
    <p class="play-hint" data-animate>แตะการ์ดเพื่อพลิกดูคำตอบ</p>
  </div>
  ${foot("Wonder quiz · เกมเปิด curiosities สำหรับทุกวัย", "04")}
</section>

<section class="slide">
  ${head("05", "Workshop steps", "กิจกรรมฐานเรียนรู้")}
  <div class="content">
    <div class="eyebrow" data-animate>Make it yours</div>
    <h2 data-animate>สี่ขั้นตอน<br>จากความอยากรู้สู่ของที่ได้ลงมือทำ</h2>
    <div class="flow play-flow">
      <div class="flow-step" data-step="1">${icon("eye")}<span class="pill">1</span><strong>สังเกต</strong><span data-step="1">เลือกวัสดุหนึ่งชิ้น แล้วถามว่ามันเปลี่ยนได้อย่างไร</span></div>
      <div class="flow-step" data-step="2">${icon("cursor-click")}<span class="pill">2</span><strong>ทดลอง</strong><span data-step="2">ลองประกอบหรือเป่าลม แล้วจดสิ่งที่เกิดขึ้นจริง</span></div>
      <div class="flow-step" data-step="3">${icon("users-three")}<span class="pill">3</span><strong>แลกเปลี่ยน</strong><span data-step="3">เล่าให้เพื่อนข้าง ๆ ฟังว่าสิ่งที่ทำได้ผลหรือไม่</span></div>
      <div class="flow-step" data-step="4">${icon("sparkle")}<span class="pill">4</span><strong>กลับไปลองต่อ</strong><span data-step="4">เลือกคำถามใหม่กลับบ้าน พร้อมของเล่นที่ทำเอง</span></div>
    </div>
    <p class="play-hint" data-animate>จากความสงสัยถึงต้นแบบในสี่ขั้นตอน</p>
  </div>
  ${foot("Workshop steps · เรียนรู้ด้วยการลงมือทำ", "05")}
</section>

<section class="slide">
  ${head("06", "Facilitators", "ทีมพี่เลี้ยง")}
  <div class="content play-team-grid">
    <div>
      <div class="eyebrow" data-animate>People who make space</div>
      <h2 data-animate>พี่เลี้ยงที่พร้อม<br>อยู่ข้าง ๆ ไม่ได้นำหน้า</h2>
      <div class="team play-team" data-animate>
        <figure class="person"><div class="avatar">น</div><figcaption><strong>น้องน้ำ</strong><span>Story &amp; play · อาสาสมัครชุมชน</span></figcaption></figure>
        <figure class="person"><div class="avatar">อ</div><figcaption><strong>พี่อ๋อย</strong><span>Maker lab · ชอบซ่อมของเก่า</span></figcaption></figure>
        <figure class="person"><div class="avatar">จ</div><figcaption><strong>พี่จูน</strong><span>ต้อนรับและ accessibility</span></figcaption></figure>
        <figure class="person"><div class="avatar">ต</div><figcaption><strong>ลุงต้อย</strong><span>สวนและเรื่องเล่าในชุมชน</span></figcaption></figure>
      </div>
    </div>
    <div class="play-team-side" data-animate>${icon("hand-heart")}<strong>ไม่ต้องรู้ทุกอย่าง<br>ถึงจะเริ่มได้</strong><span>พี่เลี้ยงทุกคนพร้อมช่วยเหลือ ไม่ตัดสิน และเปิดพื้นที่ให้ทุกคนได้ลอง</span></div>
  </div>
  ${foot("Facilitators · ทีมอาสาสมัครและพี่เลี้ยงประจำฐาน", "06")}
</section>

<section class="slide">
  ${head("07", "Photo diary", "วันของทุกคน")}
  <div class="content play-mosaic-wrap">
    <div class="mosaic m5 play-mosaic" data-animate>
      <figure class="media">${artReading}<figcaption class="credit">ภาพประกอบต้นฉบับสำหรับแม่แบบ</figcaption></figure>
      <figure class="media">${artMaking}<figcaption class="credit">ภาพประกอบต้นฉบับสำหรับแม่แบบ</figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Craft_activity_at_a_workshop_where_children_make_colorful_soap_and_use_molds.jpg/1280px-Craft_activity_at_a_workshop_where_children_make_colorful_soap_and_use_molds.jpg" alt="เด็กกำลังทำสบู่หลากสีในเวิร์กช็อป" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Craft_activity_at_a_workshop_where_children_make_colorful_soap_and_use_molds.jpg" target="_blank" rel="noopener">Shixart1985 / Wikimedia (CC BY 2.0)</a></figcaption></figure>
      <figure class="media">${artGarden}<figcaption class="credit">ภาพประกอบต้นฉบับสำหรับแม่แบบ</figcaption></figure>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Auburn_Community_Festival_2008.jpg/1280px-Auburn_Community_Festival_2008.jpg" alt="บรรยากาศงานเทศกาลชุมชนกลางแจ้ง" loading="lazy" decoding="async"><figcaption class="credit"><a href="https://commons.wikimedia.org/wiki/File:Auburn_Community_Festival_2008.jpg" target="_blank" rel="noopener">Nick Ares / Wikimedia (CC BY-SA 2.0)</a></figcaption></figure>
    </div>
    <div class="play-mosaic-copy" data-animate>${icon("camera")}<h2>พื้นที่เล็ก ๆ<br>ที่ทุกคนได้เป็น<br>ส่วนหนึ่ง</h2><p>ภาพประกอบต้นฉบับและภาพกิจกรรมชุมชน ใช้เพื่อสื่อบรรยากาศการเรียนรู้แบบมีส่วนร่วม</p><div class="play-check">กดภาพเพื่อดูขนาดใหญ่</div></div>
  </div>
  ${foot("Photo diary · ภาพตัวอย่างบรรยากาศกิจกรรมชุมชน", "07")}
</section>

<section class="slide">
  ${head("08", "Our promise", "คำสัญญาของวันนี้")}
  <div class="content l-center">
    <div class="play-quote-card" data-animate>
      <div class="play-quote-orbit" aria-hidden="true">ALL<br>WELCOME</div>
      <blockquote class="quote" data-words>“ทุกคำถามมีที่อยู่<br>ทุกคนมีเสียง<br>และทุกบ้านมีวิธีเรียนรู้ของตัวเอง”</blockquote>
      <div class="play-quote-sign">${icon("heart")}<span>หลักการของบ้านเรียนรู้สีสัน · ใช้ในทุกกิจกรรม</span></div>
    </div>
  </div>
  ${foot("Our promise · ความอบอุ่นต้องเริ่มจากพื้นที่ที่ปลอดภัย", "08")}
</section>

<section class="slide">
  ${head("09", "What to bring", "เตรียมตัวง่าย ๆ")}
  <div class="content">
    <div class="eyebrow" data-animate>Pack light, stay curious</div>
    <h2 data-animate>สิ่งที่ควรพกมา<br>ในวันงาน</h2>
    <div class="bento play-bento" data-animate>
      <div class="card">${icon("drop")}<div><h3>ขวดน้ำส่วนตัว</h3><p>มีจุดเติมน้ำดื่มฟรีตลอดวัน ลดขยะจากขวดพลาสติก</p><div class="play-check">เติมน้ำได้ที่ entry</div></div></div>
      <div class="card">${icon("footprints")}<div><h3>รองเท้าที่เดินสบาย</h3><p>พื้นที่กิจกรรมเป็นสนามหญ้าและทางเดินสั้น ๆ ในสวน</p><div class="play-check">มีทางลาดทุกฐาน</div></div></div>
      <div class="card">${icon("smiley")}<div><h3>ความอยากรู้</h3><p>ไม่ต้องเตรียมคำตอบมา มีคำถามก็เพียงพอสำหรับเริ่มต้น</p><div class="play-check">มาได้ทุกวัย</div></div></div>
      <div class="card">${icon("cookie")}<div><h3>ของว่างแบ่งกัน</h3><p>ถ้าสะดวก นำของว่างที่ไม่มีถั่วมาหารกับเพื่อนบ้านได้</p><div class="play-check">แจ้งข้อมูลอาหารที่ entry</div></div></div>
    </div>
  </div>
  ${foot("What to bring · เตรียมตัวเบา ๆ แล้วมาเจอกัน", "09")}
</section>

<section class="slide">
  ${head("10", "Thank you", "ขอบคุณที่มา")}
  <div class="content play-closing">
    <div>
      <div class="eyebrow" data-animate>See you in the garden</div>
      <h2 data-words>แล้วเจอกัน<br><span style="color:#a93e4b">ในสวนของเรา</span></h2>
      <p class="lead" data-animate>ขอบคุณทุกครอบครัวที่ร่วมสร้างวันนี้ให้อบอุ่น กิจกรรมครั้งหน้าจะกลับมาพร้อมคำถามใหม่ ๆ และพื้นที่ให้ทุกคนได้ลองอีกครั้ง</p>
      <div class="play-closing-actions" data-animate><span>${icon("calendar-plus")} ปฏิทินกิจกรรม</span><span>${icon("envelope-simple")} hello@baan-sisan.example</span></div>
      <p class="play-credit-line" data-animate><a href="https://commons.wikimedia.org/wiki/File:Auburn_Community_Festival_2008.jpg" target="_blank" rel="noopener">ภาพ: Nick Ares / Wikimedia (CC BY-SA 2.0)</a></p>
    </div>
    <div class="play-closing-photo" data-animate>
      <figure class="media" data-zoom><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Auburn_Community_Festival_2008.jpg/1280px-Auburn_Community_Festival_2008.jpg" alt="ผู้คนในเทศกาลชุมชนกำลังเดินและพูดคุยกัน" loading="lazy" decoding="async"></figure>
      <div class="play-thanks">ขอบคุณ<br>ทุกคน</div>
    </div>
  </div>
  ${foot("บ้านเรียนรู้สีสัน · พบกันใหม่ที่สวนชุมชน", "10")}
</section>
`,
};
