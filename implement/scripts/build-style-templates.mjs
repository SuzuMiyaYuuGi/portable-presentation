#!/usr/bin/env node
import { modeMedia, TABLET } from "./media-modes.mjs";
import { embedIcons } from "./embed-phosphor-icons.mjs";
import { createHash } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { additionalStyles } from "./additional-style-catalog.mjs";
import { loadStyleModules } from "./style-modules.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "..");
const baseFile = path.join(skill, "template.html");
const outputDir = path.join(skill, "assets", "templates");
const artDir = path.join(skill, "assets", "art");

const googleFontLinks = (href) => `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${href}">`;

const commonStyleCss = String.raw`
html[data-style] .content{padding:14px 0 6px}
html[data-style] .mini-table th,html[data-style] .mini-table td{padding:9px 14px;font-size:15px;line-height:1.45}
html[data-style] .mini-table th{font-size:11px}
html[data-style] .ph-icon{display:block;flex:none;color:currentColor}
html[data-style] .lead,html[data-style] .bar label,html[data-style] .mini-table th,html[data-style] kbd{color:var(--muted)}
html[data-style] .scene-decor{position:absolute;inset:0;overflow:hidden;pointer-events:none}
html[data-style] .scene-decor .decor{position:absolute;display:block;color:currentColor}
html[data-style] .theme-raster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right bottom;pointer-events:none;opacity:var(--raster-rest,.12);filter:saturate(var(--raster-saturation,1));z-index:0}
body:has(.slide.active:first-child) .theme-raster{opacity:var(--raster-hero,.48)}
html[data-style] h1:lang(th),html[data-style] h2:lang(th),html[data-style] h1 [lang="th"],html[data-style] h2 [lang="th"]{letter-spacing:0}
html[data-style] .eyebrow:lang(th),html[data-style] .kicker:lang(th){letter-spacing:.06em}
@media(max-width:720px){
  html[data-style] .slide{padding:28px 24px 24px}
  html[data-style] .slide::before,html[data-style] .bg::before{display:none}
  html[data-style] .slide::after{opacity:.05}
  html[data-style] .header{align-items:flex-start;gap:10px}
  html[data-style] .mark{width:42px;height:42px;min-width:42px}
  html[data-style] .mark .ph-icon{width:22px;height:22px}
  html[data-style] .brand{gap:9px}
  html[data-style] .brand-text strong{font-size:12px}
  html[data-style] .brand-text span{font-size:9px}
  html[data-style] .kicker{font-size:9px;max-width:38%;text-align:right}
  html[data-style] .content{padding-top:24px}
  html[data-style] .scene-decor,html[data-style] .theme-raster{display:none}
  html[data-style] .hero-grid,html[data-style] .grid-2,html[data-style] .grid-3,html[data-style] .grid-4,
  html[data-style] .matrix,html[data-style] .flow,html[data-style] .rings{grid-template-columns:1fr!important}
  html[data-style] h1{font-size:clamp(38px,13vw,58px)}
  html[data-style] h2{font-size:clamp(30px,10vw,46px)}
  html[data-style] h3{overflow-wrap:anywhere}
}
`;

// Preserve side-by-side comparisons and the editorial lead image where space allows.
const tabletCss = `
@media ${TABLET}{
 html[data-style] .slide{padding:clamp(30px,5cqw,56px) clamp(32px,6cqw,68px)}
 html[data-style] .slide :is(.grid-2,.grid-4,.flow,.itinerary,.pricing,.mosaic,.bento){grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row}
 html[data-style] .slide .mosaic{height:auto!important;grid-template-rows:none!important}
 html[data-style] .slide .mosaic>.media{height:auto!important;aspect-ratio:4/3!important}
 html[data-style] .slide .mosaic:has(>:nth-child(odd):last-child)>.media:first-child{aspect-ratio:2.5!important}
 html[data-style] .slide .hs-pop{left:3%!important;right:3%;width:auto!important;top:auto!important;bottom:3%;transform:none!important}
 html[data-style] .slide .price:lang(th),html[data-style] .slide .price small{line-height:1.4}
 html[data-style] .slide .brand-text strong{font-size:15px}
 html[data-style] .slide :is(.kicker,.brand-text span){font-size:12px}
}
`;

const styles = {
  modern: {
    name: "Modern Studio",
    fonts: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&family=Prompt:wght@400;700;800&display=swap",
    icons: [["sparkle", "bold"], ["chart-line-up", "regular"], ["strategy", "regular"], ["arrows-out-cardinal", "regular"], ["steps", "regular"], ["table", "regular"], ["quotes", "bold"], ["arrow-right", "bold"]],
    css: String.raw`
html[data-style="modern"]{--a1:#185adb;--a2:#111827;--a3:#e94f37;--grad:linear-gradient(90deg,#185adb,#185adb);--bg0:#eef2f7;--bg1:#ffffff;--ink:#111827;--muted:#566070;--line:rgba(17,24,39,.20);--glass:#fff;--soft:#e3e7ed;--sans:"Manrope","Prompt","Leelawadee UI",Tahoma,sans-serif;--display:"Manrope","Prompt","Leelawadee UI",sans-serif}
[data-style="modern"] .bg{background:#eef2f7}
[data-style="modern"] .bg::before{display:none}
[data-style="modern"] .bg::after,[data-style="modern"] .orb,[data-style="modern"] .aurora,[data-style="modern"] .spot,[data-style="modern"] .pt,[data-style="modern"] .grain,[data-style="modern"] .vignette{display:none}
[data-style="modern"] .slide{padding:42px 64px 28px;background:#eef2f7}
[data-style="modern"] .content{max-width:74vw}
[data-style="modern"] .hero-grid{grid-template-columns:minmax(0,1.45fr) minmax(300px,.55fr)}
[data-style="modern"] .grid-4{grid-template-columns:1.4fr repeat(3,minmax(0,1fr))}
[data-style="modern"] .slide.active [data-animate]{animation-name:modernReveal}
[data-style="modern"] [data-dir] .slide.active{animation-name:modernSlide}
@keyframes modernReveal{from{opacity:0;transform:translateX(-18px);clip-path:inset(-.45em 100% -.45em -.45em)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes modernSlide{from{opacity:0;transform:translateX(2.5%)}}
[data-style="modern"] .slide::before{left:auto;right:-6vw;top:-18vh;bottom:auto;width:22vw;height:138vh;background:#185adb;transform:rotate(8deg)}
[data-style="modern"] .slide::after{right:4vw;bottom:-50px;font-size:250px;color:rgba(255,255,255,.12);-webkit-text-stroke:0}
[data-style="modern"] h1,[data-style="modern"] h2{letter-spacing:-.035em}
[data-style="modern"] .lead,[data-style="modern"] .bar label,[data-style="modern"] .mini-table th,[data-style="modern"] kbd{color:#364152}
[data-style="modern"] .grad,[data-style="modern"] .big-number,[data-style="modern"] .banner .num,[data-style="modern"] .quote::before{background:none;color:#185adb}
[data-style="modern"] .mark{width:48px;height:48px;border-radius:4px;background:#111827;color:#fff;box-shadow:none}
[data-style="modern"] .card,[data-style="modern"] .era,[data-style="modern"] .flow-step,[data-style="modern"] .mini-table{border-radius:4px;box-shadow:none;backdrop-filter:none;background:#fff}
[data-style="modern"] .card.a1,[data-style="modern"] .card.a2,[data-style="modern"] .card.a3{border-top:1px solid var(--line)}
[data-style="modern"] .banner{border-radius:4px;background:#111827;border:0;box-shadow:none}
[data-style="modern"] .banner h3,[data-style="modern"] .banner p{color:#fff}
[data-style="modern"] .tag{border-radius:4px;background:transparent;color:var(--ink);backdrop-filter:none}
[data-style="modern"] .ph-icon{width:25px;height:25px}
@media(max-width:720px){[data-style="modern"] .content{max-width:none}}
@media(min-width:721px){[data-style="modern"] :is(.header .kicker,.footer>span:last-child){margin-right:-30px}}
@media(min-width:721px){[data-style="modern"] .content>h2,[data-style="modern"] .content>h1{max-width:58vw}}
[data-style="modern"] .kicker,[data-style="modern"] .kicker b,[data-style="modern"] .footer span:last-child{color:#fff}
`,
  },
  classic: {
    name: "Classic Archive",
    fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Pridi:wght@400;600;700&display=swap",
    icons: [["seal-check", "thin"], ["chart-line-up", "light"], ["columns", "thin"], ["scales", "thin"], ["path", "light"], ["table", "thin"], ["quotes", "light"], ["arrow-right", "light"]],
    css: String.raw`
html[data-style="classic"]{--a1:#9b2335;--a2:#13233f;--a3:#b48a3a;--grad:linear-gradient(90deg,#9b2335,#b48a3a);--bg0:#eee7d8;--bg1:#f8f3e8;--ink:#172139;--muted:#625d55;--line:rgba(23,33,57,.24);--glass:#f8f3e8;--soft:#e6dcc8;--sans:"Cormorant Garamond","Pridi","Noto Serif Thai",Georgia,serif;--display:"Cormorant Garamond","Pridi","Noto Serif Thai",Georgia,serif}
[data-style="classic"] .bg{background:#f4eedf}
[data-style="classic"] .bg::after{opacity:.28;background-image:radial-gradient(circle at center,#b48a3a 1px,transparent 1px);background-size:28px 28px;mask-image:linear-gradient(to bottom,transparent,#000 28%,#000 72%,transparent)}
[data-style="classic"] .orb,[data-style="classic"] .aurora,[data-style="classic"] .spot,[data-style="classic"] .pt,[data-style="classic"] .grain,[data-style="classic"] .vignette{display:none}
[data-style="classic"] .slide{padding:50px 76px 34px}
[data-style="classic"] .hero-grid{grid-template-columns:1fr;text-align:center}
[data-style="classic"] .hero-grid>div:first-child{max-width:980px;margin:0 auto}
[data-style="classic"] .hero-grid>.grid-2{grid-template-columns:repeat(3,minmax(0,1fr))!important}
[data-style="classic"] .slide.active [data-animate],[data-style="classic"] .slide.active [data-words] .w{animation-name:classicReveal}
[data-style="classic"] [data-dir] .slide.active{animation-name:classicSlide}
@keyframes classicReveal{from{opacity:0;transform:translateY(10px);filter:blur(1px)}to{opacity:1;transform:none;filter:none}}
@keyframes classicSlide{from{opacity:0;transform:scale(.992)}}
[data-style="classic"] .slide::before{inset:18px;height:auto;border:1px solid #b48a3a;background:none}
[data-style="classic"] .slide::after{right:46px;bottom:-30px;font-family:var(--display);color:transparent;-webkit-text-stroke:1px rgba(155,35,53,.16)}
[data-style="classic"] h1,[data-style="classic"] h2,[data-style="classic"] h3{font-family:var(--display)}
[data-style="classic"] .quote{font-weight:700}
[data-style="classic"] :is(h1,h2){font-weight:600}
[data-style="classic"] .hero-grid .tagrow{justify-content:center}
[data-style="classic"] h1,[data-style="classic"] h2{text-align:center;letter-spacing:-.015em}
[data-style="classic"] .lead,[data-style="classic"] .bar label,[data-style="classic"] .mini-table th,[data-style="classic"] kbd{color:#4b453d}
[data-style="classic"] .eyebrow,[data-style="classic"] .kicker{color:#9b2335;background:none;text-align:center}
[data-style="classic"] .grad,[data-style="classic"] .big-number,[data-style="classic"] .banner .num,[data-style="classic"] .quote::before{background:none;color:#9b2335}
[data-style="classic"] .mark{border-radius:50%;background:transparent;color:#9b2335;border:1px solid #9b2335;box-shadow:none}
[data-style="classic"] .card,[data-style="classic"] .era,[data-style="classic"] .flow-step,[data-style="classic"] .mini-table{border-radius:0;box-shadow:none;backdrop-filter:none;background:#f8f3e8;border-color:#b48a3a}
[data-style="classic"] .card.a1,[data-style="classic"] .card.a2,[data-style="classic"] .card.a3{border-top:1px solid #b48a3a}
[data-style="classic"] .banner{border-radius:0;background:#13233f;border:3px double #b48a3a;box-shadow:none}
[data-style="classic"] .banner h3,[data-style="classic"] .banner p{color:#f8f3e8}
[data-style="classic"] .tag,[data-style="classic"] .pill{border-radius:0;color:#172139;background:transparent}
[data-style="classic"] .ph-icon{width:28px;height:28px}
@media(max-width:720px){[data-style="classic"] .hero-grid>.grid-2{grid-template-columns:1fr!important}}
`,
  },
  fantasy: {
    name: "Fantasy Codex",
    fonts: "https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700;800&family=Mitr:wght@400;600;700&display=swap",
    icons: [["map-trifold", "duotone"], ["sparkle", "fill"], ["moon-stars", "duotone"], ["sword", "duotone"], ["path", "duotone"], ["scroll", "duotone"], ["crown", "fill"], ["flag-banner-fold", "duotone"]],
    css: String.raw`
html[data-style="fantasy"]{--a1:#d8b75b;--a2:#4ab08a;--a3:#9d4edd;--grad:linear-gradient(90deg,#d8b75b,#4ab08a);--bg0:#071b17;--bg1:#102c24;--ink:#f7edcf;--muted:#c7bfa8;--line:rgba(216,183,91,.34);--glass:#15382d;--soft:#23483c;--sans:"Alegreya","Mitr","Leelawadee UI",serif;--display:"Alegreya","Mitr","Noto Serif Thai",serif}
[data-style="fantasy"] .bg{background:radial-gradient(circle at 50% 22%,#19483a,#071b17 70%)}
[data-style="fantasy"] .bg::after{opacity:.36;background-image:radial-gradient(circle,#d8b75b 1px,transparent 1.5px),radial-gradient(circle,#4ab08a 1px,transparent 1.5px);background-position:0 0,31px 47px;background-size:83px 79px,97px 91px;mask-image:radial-gradient(circle,#000,transparent 78%)}
[data-style="fantasy"] .orb,[data-style="fantasy"] .aurora,[data-style="fantasy"] .spot,[data-style="fantasy"] .pt,[data-style="fantasy"] .grain{display:none}
[data-style="fantasy"] .vignette{z-index:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.68))}
[data-style="fantasy"] .slide{padding:52px 72px 34px}
[data-style="fantasy"] .hero-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
[data-style="fantasy"] .grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}
[data-style="fantasy"] .slide.active [data-animate]{animation-name:fantasyReveal}
[data-style="fantasy"] .slide.active [data-words] .w{animation-name:fantasyWord}
[data-style="fantasy"] [data-dir] .slide.active{animation-name:fantasySlide}
@keyframes fantasyReveal{from{opacity:0;transform:translateY(18px) rotate(-.35deg);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes fantasyWord{from{opacity:0;transform:translateY(.45em) rotate(-2deg);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes fantasySlide{from{opacity:0;clip-path:inset(4% round 20px)}}
[data-style="fantasy"] .slide::before{inset:14px;height:auto;border:1px solid #d8b75b;background:none;clip-path:polygon(20px 0,calc(100% - 20px) 0,100% 20px,100% calc(100% - 20px),calc(100% - 20px) 100%,20px 100%,0 calc(100% - 20px),0 20px)}
[data-style="fantasy"] .slide::after{font-family:var(--display);color:rgba(216,183,91,.08);-webkit-text-stroke:0}
[data-style="fantasy"] h1,[data-style="fantasy"] h2,[data-style="fantasy"] h3{font-family:var(--display);letter-spacing:0}
[data-style="fantasy"] .eyebrow,[data-style="fantasy"] .big-number,[data-style="fantasy"] .banner .num,[data-style="fantasy"] .ring span{font-weight:700}
[data-style="fantasy"] .lead,[data-style="fantasy"] .bar label,[data-style="fantasy"] .mini-table th,[data-style="fantasy"] kbd{color:#d9d1b9}
[data-style="fantasy"] .grad,[data-style="fantasy"] .big-number,[data-style="fantasy"] .banner .num,[data-style="fantasy"] .quote::before{background:none;color:#d8b75b}
[data-style="fantasy"] .mark{border-radius:50% 50% 46% 54%;background:#d8b75b;color:#071b17;box-shadow:0 12px 30px rgba(0,0,0,.35)}
[data-style="fantasy"] .card,[data-style="fantasy"] .era,[data-style="fantasy"] .flow-step,[data-style="fantasy"] .mini-table{border-radius:2px 22px 2px 22px;background:#15382d;border-color:#6f6135;box-shadow:8px 10px 0 rgba(0,0,0,.22);backdrop-filter:none}
[data-style="fantasy"] .card.a1,[data-style="fantasy"] .card.a2,[data-style="fantasy"] .card.a3{border-top:1px solid #d8b75b}
[data-style="fantasy"] .banner{border-radius:22px 2px;background:#3a2249;border:1px solid #d8b75b;box-shadow:8px 10px 0 rgba(0,0,0,.25)}
[data-style="fantasy"] .tag,[data-style="fantasy"] .pill{border-radius:50% 45% 52% 48%;color:#f7edcf;background:#15382d}
[data-style="fantasy"] .ph-icon{width:30px;height:30px}
`,
  },
  futuristic: {
    name: "Futuristic Signal Lab",
    fonts: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Oxanium:wght@400;600;700&display=swap",
    icons: [["circuitry", "light"], ["pulse", "regular"], ["scan", "light"], ["intersect", "light"], ["git-branch", "regular"], ["table", "light"], ["broadcast", "regular"], ["rocket-launch", "light"]],
    css: String.raw`
html[data-style="futuristic"]{--a1:#49d6ff;--a2:#ffb000;--a3:#e5f4ff;--grad:linear-gradient(90deg,#49d6ff,#ffb000);--bg0:#05080d;--bg1:#0b1119;--ink:#e5f4ff;--muted:#91a7b8;--line:rgba(73,214,255,.28);--glass:#0d1720;--soft:#142735;--sans:"Oxanium","Chakra Petch","Leelawadee UI",Tahoma,sans-serif;--display:"Oxanium","Chakra Petch","Leelawadee UI",sans-serif}
[data-style="futuristic"] .bg{background:#05080d}
[data-style="futuristic"] .bg::after{opacity:.58;background-image:linear-gradient(rgba(73,214,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(73,214,255,.13) 1px,transparent 1px);background-size:42px 42px;mask-image:linear-gradient(90deg,#000,transparent 88%)}
[data-style="futuristic"] .orb,[data-style="futuristic"] .aurora,[data-style="futuristic"] .spot,[data-style="futuristic"] .pt,[data-style="futuristic"] .grain{display:none}
[data-style="futuristic"] .vignette{background:linear-gradient(90deg,transparent 65%,rgba(73,214,255,.06))}
[data-style="futuristic"] .slide::before{height:4px;background:linear-gradient(90deg,#49d6ff 0 72%,#ffb000 72%)}
[data-style="futuristic"] .hero-grid{grid-template-columns:1fr 1fr}
[data-style="futuristic"] .grid-4{grid-template-columns:2fr repeat(3,minmax(0,1fr))}
[data-style="futuristic"] .slide.active [data-animate],[data-style="futuristic"] .slide.active [data-words] .w{animation-name:futureScan}
[data-style="futuristic"] [data-dir] .slide.active{animation-name:futureSlide}
@keyframes futureScan{from{opacity:0;clip-path:inset(-.45em 100% -.45em -.45em);filter:brightness(1.8)}to{opacity:1;clip-path:inset(-.45em);filter:none}}
@keyframes futureSlide{from{opacity:0;transform:translateX(1.5%);filter:contrast(1.35)}}
[data-style="futuristic"] .slide::after{font-family:var(--display);font-size:190px;color:rgba(73,214,255,.05);-webkit-text-stroke:1px rgba(73,214,255,.24)}
[data-style="futuristic"] h1,[data-style="futuristic"] h2{letter-spacing:-.02em}
[data-style="futuristic"] .kicker,[data-style="futuristic"] .footer,[data-style="futuristic"] .stat-label{font-family:"Consolas","Courier New","Chakra Petch",monospace}
[data-style="futuristic"] .grad,[data-style="futuristic"] .big-number,[data-style="futuristic"] .banner .num,[data-style="futuristic"] .quote::before{background:none;color:#49d6ff}
[data-style="futuristic"] .mark{border-radius:0;background:#49d6ff;color:#05080d;box-shadow:none;clip-path:polygon(0 0,80% 0,100% 20%,100% 100%,20% 100%,0 80%)}
[data-style="futuristic"] .card,[data-style="futuristic"] .era,[data-style="futuristic"] .flow-step,[data-style="futuristic"] .mini-table{border-radius:0;background:#0d1720;border-color:#296071;box-shadow:none;backdrop-filter:none;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))}
[data-style="futuristic"] .card.a1,[data-style="futuristic"] .card.a2,[data-style="futuristic"] .card.a3{border-top:1px solid #49d6ff}
[data-style="futuristic"] .banner{border-radius:0;background:#102a34;border:1px solid #49d6ff;box-shadow:none;clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)}
@keyframes futurePlate{from{opacity:0;clip-path:polygon(0 0,0 0,0 14px,0 100%,0 100%,0 calc(100% - 14px));filter:brightness(1.8)}}
[data-style="futuristic"] .slide.active :is(.card,.era,.flow-step,.mini-table)[data-animate]{animation-name:futurePlate;background-image:linear-gradient(225deg,transparent 9px,#296071 9px 10px,transparent 10px),linear-gradient(45deg,transparent 9px,#296071 9px 10px,transparent 10px)}
[data-style="futuristic"] .tag,[data-style="futuristic"] .pill{border-radius:0;color:#49d6ff;background:transparent}
[data-style="futuristic"] .ph-icon{width:27px;height:27px}
`,
  },
  editorial: {
    name: "Editorial Review",
    fonts: "https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=Prompt:wght@400;600;700&display=swap",
    icons: [["article", "regular"], ["chart-bar", "regular"], ["camera", "regular"], ["columns", "regular"], ["list-numbers", "regular"], ["table", "regular"], ["quotes", "regular"], ["arrow-right", "regular"]],
    css: String.raw`
html[data-style="editorial"]{--a1:#d62828;--a2:#111111;--a3:#777;--grad:linear-gradient(90deg,#d62828,#d62828);--bg0:#f8f7f2;--bg1:#fff;--ink:#111;--muted:#565656;--line:rgba(17,17,17,.25);--glass:transparent;--soft:#e8e5dc;--sans:"Lora","Prompt","Leelawadee UI",Georgia,serif;--display:"Lora","Prompt","Noto Serif Thai",Georgia,serif}
[data-style="editorial"] .bg{background:#f8f7f2}
[data-style="editorial"] .bg::after,[data-style="editorial"] .orb,[data-style="editorial"] .aurora,[data-style="editorial"] .spot,[data-style="editorial"] .pt,[data-style="editorial"] .grain,[data-style="editorial"] .vignette{display:none}
[data-style="editorial"] .slide{padding:34px 52px 24px}
[data-style="editorial"] .hero-grid{grid-template-columns:minmax(0,1.65fr) minmax(260px,.35fr)}
[data-style="editorial"] .matrix{grid-template-columns:1fr 1fr}
[data-style="editorial"] .slide.active [data-animate]{animation-name:editorialReveal}
[data-style="editorial"] .slide.active [data-words] .w{animation-name:editorialWord}
[data-style="editorial"] [data-dir] .slide.active{animation-name:editorialSlide}
@keyframes editorialReveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes editorialWord{from{opacity:0;transform:translateX(-.18em);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
@keyframes editorialSlide{from{opacity:0}}
[data-style="editorial"] .slide::before{top:22px;left:52px;right:52px;height:1px;background:#111}
[data-style="editorial"] .slide::after{right:48px;bottom:-12px;font-family:var(--display);font-size:160px;color:#d62828;-webkit-text-stroke:0;opacity:.1}
[data-style="editorial"] h1,[data-style="editorial"] h2,[data-style="editorial"] .quote{font-family:var(--display);letter-spacing:-.025em}
[data-style="editorial"] .quote{font-weight:700}
[data-style="editorial"] .lead,[data-style="editorial"] .bar label,[data-style="editorial"] .mini-table th,[data-style="editorial"] kbd{color:#333}
[data-style="editorial"] .grad,[data-style="editorial"] .big-number,[data-style="editorial"] .banner .num,[data-style="editorial"] .quote::before{background:none;color:#d62828}
[data-style="editorial"] .mark{width:44px;height:44px;border-radius:0;background:#111;color:#fff;box-shadow:none}
[data-style="editorial"] .header{border-bottom:4px solid #111;padding-bottom:10px}
[data-style="editorial"] .footer{border-top:1px solid #111;padding-top:8px;color:#565656}
[data-style="editorial"] .card,[data-style="editorial"] .era,[data-style="editorial"] .flow-step{border-radius:0;background:transparent;border:0;border-top:1px solid #111;box-shadow:none;backdrop-filter:none;padding-left:0;padding-right:12px}
[data-style="editorial"] .card.a1,[data-style="editorial"] .card.a2,[data-style="editorial"] .card.a3{border-top-color:#d62828}
[data-style="editorial"] .mini-table{border-radius:0;background:transparent;box-shadow:none;backdrop-filter:none}
[data-style="editorial"] .banner{border-radius:0;background:#d62828;border:0;box-shadow:none}
[data-style="editorial"] .banner h3,[data-style="editorial"] .banner p{color:#fff}
[data-style="editorial"] .tag,[data-style="editorial"] .pill{border-radius:0;background:transparent;color:#111;border-color:#111}
[data-style="editorial"] .ph-icon{width:24px;height:24px}
`,
  },
  brutalist: {
    name: "Brutalist Manifesto",
    fonts: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&family=Mitr:wght@400;600;700&display=swap",
    icons: [["lightning", "fill"], ["chart-bar", "bold"], ["megaphone", "fill"], ["arrows-left-right", "bold"], ["steps", "bold"], ["table", "bold"], ["quotes", "fill"], ["arrow-right", "bold"]],
    css: String.raw`
html[data-style="brutalist"]{--a1:#e32b22;--a2:#111;--a3:#1557ff;--grad:linear-gradient(90deg,#e32b22,#e32b22);--bg0:#f0e62c;--bg1:#f0e62c;--ink:#111;--muted:#292929;--line:#111;--glass:#fff;--soft:#d7cf25;--sans:"Archivo","Mitr","Leelawadee UI",Tahoma,sans-serif;--display:"Archivo","Mitr","Arial Black",Impact,sans-serif}
[data-style="brutalist"] .bg{background:#f0e62c}
[data-style="brutalist"] .bg::before{content:"";position:absolute;right:-8vw;bottom:-15vh;width:42vw;height:82vh;background:#1557ff;transform:rotate(-8deg)}
[data-style="brutalist"] .bg::after,[data-style="brutalist"] .orb,[data-style="brutalist"] .aurora,[data-style="brutalist"] .spot,[data-style="brutalist"] .pt,[data-style="brutalist"] .grain,[data-style="brutalist"] .vignette{display:none}
[data-style="brutalist"] .slide{padding:34px 44px 22px}
[data-style="brutalist"] .hero-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
[data-style="brutalist"] .grid-4{grid-template-columns:1.6fr repeat(3,minmax(0,1fr))}
[data-style="brutalist"] .matrix{grid-template-columns:1.3fr .7fr}
[data-style="brutalist"] .slide.active [data-animate]{animation-name:brutalPop}
[data-style="brutalist"] .slide.active [data-words] .w{animation-name:brutalWord}
[data-style="brutalist"] [data-dir] .slide.active{animation-name:brutalSlide}
@keyframes brutalPop{from{opacity:0;transform:translate(10px,10px)}to{opacity:1;transform:none}}
@keyframes brutalWord{from{opacity:0;transform:scale(1.12);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes brutalSlide{from{opacity:0;transform:translateX(4%)}}
[data-style="brutalist"] .slide::before{height:14px;background:#111}
[data-style="brutalist"] .slide::after{right:22px;bottom:-52px;font-family:var(--display);font-size:260px;color:#e32b22;-webkit-text-stroke:5px #111}
[data-style="brutalist"] h1,[data-style="brutalist"] h2,[data-style="brutalist"] h3,[data-style="brutalist"] .quote{font-family:var(--display);letter-spacing:0;line-height:1.08}
[data-style="brutalist"] .eyebrow,[data-style="brutalist"] .kicker{font-weight:600}
[data-style="brutalist"] .lead,[data-style="brutalist"] .bar label,[data-style="brutalist"] .mini-table th,[data-style="brutalist"] kbd{color:#111}
[data-style="brutalist"] .grad,[data-style="brutalist"] .big-number,[data-style="brutalist"] .banner .num,[data-style="brutalist"] .quote::before{background:none;color:#e32b22}
[data-style="brutalist"] .mark{border-radius:0;background:#111;color:#f0e62c;border:3px solid #111;box-shadow:6px 6px 0 #e32b22}
[data-style="brutalist"] .card,[data-style="brutalist"] .era,[data-style="brutalist"] .flow-step,[data-style="brutalist"] .mini-table{border-radius:0;background:#fff;border:3px solid #111;box-shadow:8px 8px 0 #111;backdrop-filter:none}
[data-style="brutalist"] .card.a1,[data-style="brutalist"] .card.a2,[data-style="brutalist"] .card.a3{border-top:3px solid #111}
[data-style="brutalist"] .card:nth-child(even){background:#e32b22;color:#fff}
[data-style="brutalist"] .card:nth-child(even) p,[data-style="brutalist"] .card:nth-child(even) .stat-label,[data-style="brutalist"] .card:nth-child(even) .big-number{color:#fff}
[data-style="brutalist"] .banner{border-radius:0;background:#1557ff;border:4px solid #111;box-shadow:10px 10px 0 #111}
[data-style="brutalist"] .banner h3,[data-style="brutalist"] .banner p{color:#fff}
[data-style="brutalist"] .tag,[data-style="brutalist"] .pill{border-radius:0;background:#fff;color:#111;border:2px solid #111}
[data-style="brutalist"] .slide::after{display:none}
[data-style="brutalist"] .slide{transition-duration:.18s}
[data-style="brutalist"] .footer span:last-child{background:#f2e82d;color:#111;padding:4px 8px}
[data-style="brutalist"] .ph-icon{width:28px;height:28px}
`,
  },
  mist: {
    name: "Gradient Mist",
    fonts: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=Anuphan:wght@400;600;700&display=swap",
    icons: [["sparkle", "regular"], ["chart-line-up", "regular"], ["rocket-launch", "regular"], ["arrows-left-right", "regular"], ["path", "regular"], ["table", "regular"], ["quotes", "regular"], ["arrow-up-right", "regular"]],
    css: String.raw`
html[data-style="mist"]{--a1:#4361ee;--a2:#101828;--a3:#ff8fab;--grad:linear-gradient(90deg,#4361ee,#4361ee);--bg0:#f8f9fc;--bg1:#ffffff;--ink:#101828;--muted:#475467;--line:rgba(16,24,40,.12);--glass:#fff;--soft:#eef1f8;--sans:"Plus Jakarta Sans","Anuphan","Leelawadee UI",Tahoma,sans-serif;--display:"Plus Jakarta Sans","Anuphan","Leelawadee UI",sans-serif}
[data-style="mist"] .bg{background:#f8f9fc}
[data-style="mist"] .bg::before{content:"";position:absolute;right:-16vw;top:-26vh;width:64vw;height:84vh;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--a1) 62%,#fff),color-mix(in srgb,var(--a1) 30%,transparent) 55%,transparent);opacity:.8;animation:mistDrift 28s ease-in-out infinite alternate;transition:opacity .8s ease}
[data-style="mist"] .bg::after{inset:auto auto -30vh 18vw;width:44vw;height:60vh;border-radius:50%;opacity:.75;mask-image:none;background:radial-gradient(closest-side,color-mix(in srgb,var(--a3) 70%,#fff),transparent);transition:opacity .8s ease}
html[data-style="mist"] body:not(:has(.slide.active:first-child)) .bg::before{opacity:.42}
html[data-style="mist"] body:not(:has(.slide.active:first-child)) .bg::after{opacity:.35}
@keyframes mistDrift{to{transform:translate(-4vw,5vh) scale(1.08)}}
[data-style="mist"] .orb,[data-style="mist"] .aurora,[data-style="mist"] .spot,[data-style="mist"] .pt,[data-style="mist"] .grain,[data-style="mist"] .vignette{display:none}
[data-style="mist"] .slide{padding:44px 80px 30px}
[data-style="mist"] .hero-grid{grid-template-columns:minmax(0,1.5fr) minmax(280px,.62fr);gap:64px}
[data-style="mist"] .grid-2,[data-style="mist"] .grid-3,[data-style="mist"] .grid-4,[data-style="mist"] .matrix{gap:20px}
[data-style="mist"] .slide.active [data-animate],[data-style="mist"] .slide.active [data-words] .w{animation-name:mistReveal;animation-duration:.9s}
[data-style="mist"] [data-dir] .slide.active{animation-name:mistSlide}
@keyframes mistReveal{from{opacity:0;transform:translateY(14px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}
@keyframes mistSlide{from{opacity:0;filter:blur(6px)}}
@media (prefers-reduced-motion: reduce){[data-style="mist"] .bg::before{animation:none}}
[data-style="mist"] .slide::before{display:none}
[data-style="mist"] .slide::after{right:64px;bottom:-26px;font-weight:300;color:transparent;-webkit-text-stroke:1px rgba(16,24,40,.12)}
[data-style="mist"] h1{font-weight:600;letter-spacing:-.045em;line-height:1.02}
[data-style="mist"] h2{font-weight:600;letter-spacing:-.035em}
[data-style="mist"] h3,[data-style="mist"] .big-number,[data-style="mist"] .quote{font-weight:600}
[data-style="mist"] .big-number{letter-spacing:-.04em}
[data-style="mist"] .eyebrow,[data-style="mist"] .kicker{font-weight:600;letter-spacing:.08em}
[data-style="mist"] .eyebrow::before{width:8px;height:8px;border-radius:50%;margin-bottom:2px}
[data-style="mist"] .lead,[data-style="mist"] .kicker{color:#344054}
[data-style="mist"] .grad,[data-style="mist"] .big-number,[data-style="mist"] .banner .num,[data-style="mist"] .quote::before{background:none;color:#4361ee}
[data-style="mist"] .mark{width:44px;height:44px;border-radius:50%;background:#fff;color:#101828;border:1px solid rgba(16,24,40,.12);box-shadow:none}
[data-style="mist"] .card,[data-style="mist"] .era,[data-style="mist"] .flow-step,[data-style="mist"] .mini-table{border-radius:20px;background:#fff;border:1px solid rgba(16,24,40,.1);box-shadow:none;backdrop-filter:none}
[data-style="mist"] .card.a1,[data-style="mist"] .card.a2,[data-style="mist"] .card.a3{border-top:1px solid rgba(16,24,40,.1)}
[data-style="mist"] .era.now{border-color:#4361ee}
[data-style="mist"] .banner{border-radius:20px;background:#4361ee;border:0;box-shadow:none}
[data-style="mist"] .banner h3,[data-style="mist"] .banner p{color:#fff}
[data-style="mist"] .tag,[data-style="mist"] .pill{border-radius:999px;background:#fff;color:#101828;border:1px solid rgba(16,24,40,.14);backdrop-filter:none;font-weight:600}
[data-style="mist"] .ph-icon{width:22px;height:22px}
`,
  },
  megatype: {
    name: "Mega Type",
    fonts: "https://fonts.googleapis.com/css2?family=Anton&family=Kanit:wght@400;600;800&display=swap",
    icons: [["arrow-up-right", "bold"], ["chart-bar", "bold"], ["trend-up", "bold"], ["arrows-left-right", "bold"], ["steps", "bold"], ["table", "bold"], ["quotes", "fill"], ["arrow-right", "bold"]],
    css: String.raw`
html[data-style="megatype"]{--a1:#ff8fa3;--a2:#f6e7d8;--a3:#ffc145;--grad:linear-gradient(90deg,#ff8fa3,#ff8fa3);--bg0:#5c0a14;--bg1:#6f1220;--ink:#fbefe6;--muted:#ecd0c9;--line:rgba(251,239,230,.24);--glass:#6f1220;--soft:#7d1c2a;--sans:"Kanit","Leelawadee UI",Tahoma,sans-serif;--display:"Anton","Kanit","Arial Narrow",Impact,sans-serif}
[data-style="megatype"] .bg{background:#5c0a14}
[data-style="megatype"] .bg::before{content:"";position:absolute;right:0;top:0;bottom:0;width:46vw;background:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 6.4vw,transparent 6.4vw 7.6vw);-webkit-mask-image:linear-gradient(to left,#000 20%,transparent);mask-image:linear-gradient(to left,#000 20%,transparent)}
[data-style="megatype"] .bg::after,[data-style="megatype"] .orb,[data-style="megatype"] .aurora,[data-style="megatype"] .spot,[data-style="megatype"] .pt,[data-style="megatype"] .grain,[data-style="megatype"] .vignette{display:none}
[data-style="megatype"] .slide{padding:30px 52px 22px}
[data-style="megatype"] .header{border-bottom:1px solid rgba(251,239,230,.3);padding-bottom:12px}
[data-style="megatype"] .footer{border-top:1px solid rgba(251,239,230,.3);padding-top:9px;text-transform:uppercase;letter-spacing:.14em;font-size:11px}
[data-style="megatype"] .hero-grid{grid-template-columns:minmax(0,1fr) minmax(200px,240px);gap:48px;align-items:end}
[data-style="megatype"] .hero-grid>.grid-2{gap:22px}
html[data-style="megatype"] .slide h1:lang(th){font-size:clamp(48px,7.5vw,96px)}
[data-style="megatype"] .grid-4{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
[data-style="megatype"] .grid-3,[data-style="megatype"] .matrix{gap:28px}
[data-style="megatype"] .slide.active [data-animate]{animation-name:megaRise}
[data-style="megatype"] .slide.active [data-words] .w{animation-name:megaWord}
[data-style="megatype"] [data-dir] .slide.active{animation-name:megaCut}
@keyframes megaRise{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes megaWord{from{opacity:0;transform:translateY(.5em) scaleY(1.2);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes megaCut{from{opacity:0;transform:scale(1.035)}}
[data-style="megatype"] .slide::before{display:none}
[data-style="megatype"] .slide::after{display:none}
[data-style="megatype"] h1,[data-style="megatype"] h2,[data-style="megatype"] .big-number,[data-style="megatype"] .banner .num{font-family:var(--display);font-weight:400;font-synthesis:none;text-transform:uppercase;letter-spacing:0}
[data-style="megatype"] h1{font-size:clamp(64px,10.5vw,168px);line-height:.94;max-width:none}
[data-style="megatype"] h2{font-size:clamp(40px,5vw,72px);line-height:1}
[data-style="megatype"] :is(h1,h2):is(:lang(th),:has([lang="th"])){font-weight:800}
[data-style="megatype"] h3{text-transform:uppercase;font-weight:600;letter-spacing:.03em}
[data-style="megatype"] .big-number{font-size:64px;line-height:1.16}
[data-style="megatype"] .eyebrow,[data-style="megatype"] .kicker{font-weight:600;letter-spacing:.18em}
[data-style="megatype"] .eyebrow::before{width:40px;height:3px;border-radius:0}
[data-style="megatype"] .lead,[data-style="megatype"] .bar label,[data-style="megatype"] .mini-table th,[data-style="megatype"] kbd{color:#f3dcd5}
[data-style="megatype"] .grad,[data-style="megatype"] .big-number,[data-style="megatype"] .quote::before{background:none;color:#ff8fa3}
[data-style="megatype"] .quote{font-weight:800;text-transform:uppercase}
[data-style="megatype"] .quote::before{font-family:"Anton",Impact,sans-serif;font-size:140px}
[data-style="megatype"] .mark{width:44px;height:44px;border-radius:0;background:#ff8fa3;color:#5c0a14;box-shadow:none}
[data-style="megatype"] .card,[data-style="megatype"] .era{border-radius:0;background:transparent;border:0;border-top:2px solid #fbefe6;box-shadow:none;backdrop-filter:none;padding:16px 4px 0}
[data-style="megatype"] .card.a1,[data-style="megatype"] .card.a2,[data-style="megatype"] .card.a3{border-top:2px solid #fbefe6}
[data-style="megatype"] .era.now{border-top-color:#ff8fa3}
[data-style="megatype"] .flow-step,[data-style="megatype"] .mini-table{border-radius:0;background:transparent;border:1px solid rgba(251,239,230,.34);box-shadow:none;backdrop-filter:none}
[data-style="megatype"] .banner{border-radius:0;background:#ff8fa3;border:0;box-shadow:none}
[data-style="megatype"] .banner h3,[data-style="megatype"] .banner p{color:#2a0409}
[data-style="megatype"] .tag,[data-style="megatype"] .pill{border-radius:0;background:transparent;color:#fbefe6;border:1px solid rgba(251,239,230,.5);backdrop-filter:none;text-transform:uppercase;letter-spacing:.08em}
[data-style="megatype"] .ph-icon{width:24px;height:24px}
@media(max-width:720px){[data-style="megatype"] h1:not(:lang(th)){font-size:clamp(52px,17vw,88px)}}
`,
  },
  blush: {
    name: "Blush Minimal",
    fonts: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500&family=Pinyon+Script&family=Noto+Serif+Thai:wght@400;600&family=Sarabun:wght@300;400;600&display=swap",
    icons: [["flower-lotus", "light"], ["chart-line-up", "light"], ["heart", "light"], ["scales", "light"], ["path", "light"], ["list-checks", "light"], ["quotes", "light"], ["arrow-right", "light"]],
    css: String.raw`
html[data-style="blush"]{--a1:#9c4a5a;--a2:#3d2a2e;--a3:#c7a07a;--grad:linear-gradient(90deg,#9c4a5a,#9c4a5a);--bg0:#f5e6e0;--bg1:#fbf3ef;--ink:#3d2a2e;--muted:#6d5459;--line:rgba(61,42,46,.2);--glass:#fbf3ef;--soft:#ecd8d0;--sans:"Sarabun","Leelawadee UI",Tahoma,sans-serif;--display:"Bodoni Moda","Noto Serif Thai",Georgia,serif;--script:"Pinyon Script","Noto Serif Thai",cursive}
[data-style="blush"] .bg{background:#f5e6e0}
[data-style="blush"] .bg::before{content:"";position:absolute;right:8vw;bottom:0;width:29vw;height:74vh;border-radius:29vw 29vw 0 0;background:#ecd3c9}
[data-style="blush"] .bg::after{inset:auto 4.2vw 0 auto;width:34.6vw;height:82vh;opacity:1;mask-image:none;border:1px solid #c7a07a;border-bottom:0;border-radius:34.6vw 34.6vw 0 0}
html[data-style="blush"] body:not(:has(.slide.active:first-child)) .bg::before{opacity:.55}
[data-style="blush"] .bg::before,[data-style="blush"] .bg::after{transition:opacity .9s ease}
[data-style="blush"] .orb,[data-style="blush"] .aurora,[data-style="blush"] .spot,[data-style="blush"] .pt,[data-style="blush"] .grain,[data-style="blush"] .vignette{display:none}
[data-style="blush"] .slide{padding:48px 76px 36px}
[data-style="blush"] .hero-grid{grid-template-columns:minmax(0,1.25fr) minmax(260px,.75fr);gap:56px}
[data-style="blush"] .grid-2,[data-style="blush"] .grid-3,[data-style="blush"] .grid-4,[data-style="blush"] .matrix{gap:22px}
[data-style="blush"] .slide.active [data-animate],[data-style="blush"] .slide.active [data-words] .w{animation-name:blushFade;animation-duration:1.1s}
[data-style="blush"] [data-dir] .slide.active{animation-name:blushSlide}
@keyframes blushFade{from{opacity:0;transform:translateY(8px);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes blushSlide{from{opacity:0}}
[data-style="blush"] .slide::before{inset:20px;height:auto;border:1px solid rgba(156,74,90,.38);background:none;opacity:1}
[data-style="blush"] .slide::after{display:none}
[data-style="blush"] h1,[data-style="blush"] h2,[data-style="blush"] .quote,[data-style="blush"] .big-number{font-family:var(--display);font-weight:400}
[data-style="blush"] h1,[data-style="blush"] h2{text-transform:uppercase;letter-spacing:.12em;line-height:1.12}
[data-style="blush"] h1{font-size:clamp(40px,5.4vw,78px)}
[data-style="blush"] h3{font-weight:600}
[data-style="blush"] p,[data-style="blush"] .stat-label{font-weight:400}
[data-style="blush"] .lead{font-weight:300;color:#4f3a3e}
[data-style="blush"] .eyebrow,[data-style="blush"] .kicker{font-weight:400;letter-spacing:.24em}
[data-style="blush"] .eyebrow::before{width:36px;height:1px}
[data-style="blush"] .kicker b{font-family:var(--script);font-size:22px;font-weight:400;letter-spacing:0;text-transform:none}
[data-style="blush"] .grad,[data-style="blush"] .big-number,[data-style="blush"] .quote::before{background:none;color:#9c4a5a}
[data-style="blush"] .quote::before{font-family:var(--script);font-size:120px}
[data-style="blush"] .mark{width:42px;height:50px;border-radius:21px 21px 3px 3px;background:#9c4a5a;color:#fbf3ef;box-shadow:none}
[data-style="blush"] .card,[data-style="blush"] .era,[data-style="blush"] .flow-step,[data-style="blush"] .mini-table{border-radius:2px;background:#fbf3ef;border:1px solid rgba(61,42,46,.14);box-shadow:none;backdrop-filter:none}
[data-style="blush"] .card.a1,[data-style="blush"] .card.a2,[data-style="blush"] .card.a3{border-top:1px solid rgba(61,42,46,.14)}
[data-style="blush"] .era.now{border-color:#c7a07a}
[data-style="blush"] .banner{border-radius:2px;background:#9c4a5a;border:0;box-shadow:none}
[data-style="blush"] .banner h3,[data-style="blush"] .banner p{color:#fbf3ef}
[data-style="blush"] .banner .num{font-family:var(--script);font-size:46px}
[data-style="blush"] .tag,[data-style="blush"] .pill{border-radius:999px;background:transparent;color:#3d2a2e;border:1px solid rgba(61,42,46,.3);backdrop-filter:none;font-weight:400;letter-spacing:.06em}
[data-style="blush"] .ph-icon{width:24px;height:24px}
@media(max-width:720px){[data-style="blush"] .bg::after{display:none}[data-style="blush"] h1,[data-style="blush"] h2{letter-spacing:.06em}}
`,
  },
  geometric: {
    name: "Bold Geometric",
    fonts: "https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;700;900&family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap",
    icons: [["buildings", "bold"], ["chart-bar", "bold"], ["target", "bold"], ["columns", "bold"], ["flow-arrow", "bold"], ["table", "bold"], ["quotes", "bold"], ["arrow-right", "bold"]],
    css: String.raw`
html[data-style="geometric"]{--a1:#d62839;--a2:#0b1f3a;--a3:#f4a3ab;--grad:linear-gradient(90deg,#d62839,#d62839);--bg0:#ffffff;--bg1:#f3f4f7;--ink:#0b1f3a;--muted:#4a5568;--line:rgba(11,31,58,.16);--glass:#fff;--soft:#e8ebf1;--sans:"Red Hat Display","IBM Plex Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:"Red Hat Display","IBM Plex Sans Thai","Leelawadee UI",sans-serif}
[data-style="geometric"] .bg{background:#ffffff}
[data-style="geometric"] .bg::before{content:"";position:absolute;right:-36vh;top:21vh;width:70vh;height:70vh;border-radius:6vh;background:#d62839;transform:rotate(45deg);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
[data-style="geometric"] .bg::after{inset:auto;right:10vh;top:78vh;width:28vh;height:28vh;opacity:1;mask-image:none;border-radius:3vh;background:color-mix(in srgb,var(--a1) 30%,#fff);transform:rotate(45deg);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
html[data-style="geometric"] body:not(:has(.slide.active:first-child)) .bg::before{transform:translate(17vh,12vh) rotate(45deg) scale(.56)}
html[data-style="geometric"] body:not(:has(.slide.active:first-child)) .bg::after{transform:translate(8vh,6vh) rotate(45deg) scale(.6)}
[data-style="geometric"] .orb,[data-style="geometric"] .aurora,[data-style="geometric"] .spot,[data-style="geometric"] .pt,[data-style="geometric"] .grain,[data-style="geometric"] .vignette{display:none}
[data-style="geometric"] .slide{padding:40px 64px 28px}
[data-style="geometric"] .hero-grid{grid-template-columns:minmax(0,1.3fr) minmax(280px,.7fr);gap:56px}
[data-style="geometric"] .grid-4{grid-template-columns:repeat(4,minmax(0,1fr))}
[data-style="geometric"] .slide.active [data-animate],[data-style="geometric"] .slide.active [data-words] .w{animation-name:geoSlide}
[data-style="geometric"] [data-dir] .slide.active{animation-name:geoWipe}
@keyframes geoSlide{from{opacity:0;transform:translateX(-26px);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes geoWipe{from{opacity:0;transform:translateX(-2%)}}
[data-style="geometric"] .slide::before{left:44%;right:auto;top:0;width:18vh;height:9vh;border-radius:0 0 9vh 9vh;background:#0b1f3a;opacity:1}
[data-style="geometric"] .slide::after{left:64px;right:auto;bottom:-40px;font-weight:900;color:transparent;-webkit-text-stroke:1px rgba(11,31,58,.14)}
[data-style="geometric"] h1,[data-style="geometric"] h2{font-weight:900;letter-spacing:-.02em}
[data-style="geometric"] h1{text-transform:uppercase;line-height:1}
[data-style="geometric"] :is(h1,h2):is(:lang(th),:has([lang="th"])){font-weight:700}
[data-style="geometric"] h1::after,[data-style="geometric"] .content>h2::after{content:"";display:block;width:72px;height:7px;margin-top:18px;background:#d62839}
[data-style="geometric"] h3,[data-style="geometric"] .big-number{font-weight:900}
[data-style="geometric"] .eyebrow,[data-style="geometric"] .kicker{font-weight:700;letter-spacing:.16em}
[data-style="geometric"] .eyebrow::before{width:12px;height:12px;border-radius:0;transform:rotate(45deg);margin-right:14px}
[data-style="geometric"] .lead{color:#2d3a4f}
[data-style="geometric"] .grad,[data-style="geometric"] .big-number,[data-style="geometric"] .banner .num,[data-style="geometric"] .quote::before{background:none;color:#d62839}
[data-style="geometric"] .mark{width:40px;height:40px;margin:4px;border-radius:6px;background:#d62839;color:#fff;box-shadow:none;transform:rotate(45deg)}
[data-style="geometric"] .mark:not(.brand-initials,.brand-logo) .ph-icon{transform:rotate(-45deg)}
[data-style="geometric"] .card,[data-style="geometric"] .era,[data-style="geometric"] .flow-step,[data-style="geometric"] .mini-table{border-radius:0;background:#fff;border:1px solid rgba(11,31,58,.16);box-shadow:none;backdrop-filter:none}
[data-style="geometric"] .card,[data-style="geometric"] .era{border-left:6px solid #0b1f3a}
[data-style="geometric"] .card.a1,[data-style="geometric"] .card.a2,[data-style="geometric"] .card.a3{border-top:1px solid rgba(11,31,58,.16)}
[data-style="geometric"] .card.a1,[data-style="geometric"] .era.now{border-left-color:#d62839}
[data-style="geometric"] .banner{border-radius:0;background:#0b1f3a;border:0;box-shadow:none}
[data-style="geometric"] .banner h3,[data-style="geometric"] .banner p{color:#fff}
[data-style="geometric"] .tag,[data-style="geometric"] .pill{border-radius:0;background:#0b1f3a;color:#fff;border:0;backdrop-filter:none}
[data-style="geometric"] .ph-icon{width:24px;height:24px}
@media(min-width:721px){[data-style="geometric"] .content :is(h1,h2,.lead,.quote){max-width:60vw}}
@media(max-width:720px){[data-style="geometric"] .bg::after{display:none}}
`,
  },
  acid: {
    name: "Acid Pop",
    fonts: "https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;900&family=Mitr:wght@400;600;700&display=swap",
    icons: [["smiley-wink", "fill"], ["chart-pie-slice", "fill"], ["lightning", "fill"], ["arrows-left-right", "bold"], ["steps", "bold"], ["table", "bold"], ["star-four", "fill"], ["arrow-right", "bold"]],
    css: String.raw`
html[data-style="acid"]{--a1:#6c2bd9;--a2:#111111;--a3:#ff5fa2;--grad:linear-gradient(90deg,#6c2bd9,#6c2bd9);--bg0:#d6f84c;--bg1:#f4ffd1;--ink:#111111;--muted:#2b3110;--line:#111111;--glass:#fff;--soft:#c3e436;--sans:"Mitr","Leelawadee UI",Tahoma,sans-serif;--display:"Unbounded","Mitr","Arial Black",sans-serif}
[data-style="acid"] .bg{background:#d6f84c}
[data-style="acid"] .bg::before{content:"";position:absolute;right:-16vh;top:30vh;width:42vh;height:42vh;border-radius:50%;background:#6c2bd9;transition:transform .7s cubic-bezier(.34,1.56,.64,1)}
[data-style="acid"] .bg::after{opacity:1;mask-image:none;background:radial-gradient(circle at 7% 90%,#6c2bd9 0 26px,transparent 27px),radial-gradient(circle at 47% 8%,#6c2bd9 0 13px,transparent 14px),radial-gradient(circle at 62% 95%,#6c2bd9 0 9px,transparent 10px),radial-gradient(circle at 90% 18%,transparent 0 17px,#6c2bd9 18px 21px,transparent 22px)}
html[data-style="acid"] body:not(:has(.slide.active:first-child)) .bg::before{transform:translate(8vh,4vh) scale(.72)}
[data-style="acid"] .orb,[data-style="acid"] .aurora,[data-style="acid"] .spot,[data-style="acid"] .pt,[data-style="acid"] .grain,[data-style="acid"] .vignette{display:none}
[data-style="acid"] .slide{padding:38px 56px 26px}
[data-style="acid"] .hero-grid{grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);gap:44px}
[data-style="acid"] .grid-4{grid-template-columns:1.2fr .9fr 1.2fr .9fr}
[data-style="acid"] .slide.active [data-animate],[data-style="acid"] .slide.active [data-words] .w{animation-name:acidPop;animation-duration:.6s}
[data-style="acid"] [data-dir] .slide.active{animation-name:acidSlide}
@keyframes acidPop{0%{opacity:0;transform:scale(.86) rotate(-2deg);filter:none}60%{opacity:1;transform:scale(1.03) rotate(.5deg)}100%{opacity:1;transform:none;filter:none}}
@keyframes acidSlide{from{opacity:0;transform:scale(.97)}}
[data-style="acid"] .slide::before{left:auto;right:-20vh;top:26vh;width:50vh;height:50vh;border:3px solid #111;border-radius:50%;background:none;opacity:1}
[data-style="acid"] .slide::after{right:60px;bottom:-30px;font-family:var(--display);font-weight:900;color:transparent;-webkit-text-stroke:2px #111}
[data-style="acid"] h1,[data-style="acid"] h2,[data-style="acid"] .big-number,[data-style="acid"] .banner .num{font-family:var(--display);font-weight:900;letter-spacing:-.03em}
[data-style="acid"] h1{line-height:1.02}
[data-style="acid"] :is(h1,h2):is(:lang(th),:has([lang="th"])){font-weight:700}
[data-style="acid"] h3,[data-style="acid"] .quote{font-weight:600}
[data-style="acid"] .eyebrow,[data-style="acid"] .kicker{font-weight:600;letter-spacing:.1em}
[data-style="acid"] .eyebrow::before{width:12px;height:12px;border-radius:50%;margin-bottom:2px}
[data-style="acid"] .lead,[data-style="acid"] .bar label,[data-style="acid"] .mini-table th,[data-style="acid"] kbd{color:#111}
[data-style="acid"] .grad,[data-style="acid"] .big-number,[data-style="acid"] .quote::before{background:none;color:#6c2bd9}
[data-style="acid"] .mark{width:50px;height:50px;border-radius:50%;background:#6c2bd9;color:#fff;border:2px solid #111;box-shadow:none}
[data-style="acid"] .card,[data-style="acid"] .era,[data-style="acid"] .flow-step,[data-style="acid"] .mini-table{border-radius:28px;background:#fff;border:2px solid #111;box-shadow:none;backdrop-filter:none}
[data-style="acid"] .card.a1,[data-style="acid"] .card.a2,[data-style="acid"] .card.a3{border-top:2px solid #111}
[data-style="acid"] .era.now{background:#111;color:#d6f84c}
[data-style="acid"] .era.now :is(h3,ul,li,strong){color:#f4ffd1}
[data-style="acid"] .banner{border-radius:999px;background:#6c2bd9;border:2px solid #111;box-shadow:none;padding:22px 40px}
[data-style="acid"] .banner h3,[data-style="acid"] .banner p{color:#fff}
[data-style="acid"] .tag,[data-style="acid"] .pill{border-radius:999px;background:#111;color:#d6f84c;border:0;backdrop-filter:none}
[data-style="acid"] .slide::after{display:none}
[data-style="acid"] .ph-icon{width:26px;height:26px}
@media(min-width:721px){[data-style="acid"] .content :is(h2,.lead,.quote){max-width:66vw}}
@media(max-width:720px){[data-style="acid"] .bg::after,[data-style="acid"] .slide::after{display:none}[data-style="acid"] .banner{border-radius:28px}}
`,
  },
  bento: {
    name: "Bento Grid",
    fonts: "https://fonts.googleapis.com/css2?family=Geist:wght@400;600;800&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
    icons: [["squares-four", "regular"], ["chart-donut", "regular"], ["chart-bar", "regular"], ["columns", "regular"], ["steps", "regular"], ["table", "regular"], ["quotes", "regular"], ["arrow-right", "regular"]],
    css: String.raw`
html[data-style="bento"]{--a1:#2f5bea;--a2:#18181b;--a3:#f97316;--grad:linear-gradient(90deg,#2f5bea,#2f5bea);--bg0:#ecebe7;--bg1:#ffffff;--ink:#18181b;--muted:#52525b;--line:rgba(24,24,27,.1);--glass:#fff;--soft:#f1f0ec;--sans:"Geist","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif;--display:"Geist","Noto Sans Thai","Leelawadee UI",sans-serif}
[data-style="bento"] .bg{background:#ecebe7}
[data-style="bento"] .bg::after,[data-style="bento"] .orb,[data-style="bento"] .aurora,[data-style="bento"] .spot,[data-style="bento"] .pt,[data-style="bento"] .grain,[data-style="bento"] .vignette{display:none}
[data-style="bento"] .slide{padding:26px 40px 20px}
[data-style="bento"] .header{background:#fff;border-radius:18px;padding:10px 16px 10px 10px}
[data-style="bento"] .footer{padding:0 6px}
[data-style="bento"] .grid-2,[data-style="bento"] .grid-3,[data-style="bento"] .grid-4,[data-style="bento"] .matrix,[data-style="bento"] .flow,[data-style="bento"] .hero-grid{gap:14px}
[data-style="bento"] .hero-grid{grid-template-columns:minmax(0,1.4fr) minmax(260px,.6fr);align-items:stretch}
[data-style="bento"] .hero-grid>div:first-child{border-radius:28px;padding:40px 44px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
[data-style="bento"] .grid-4{grid-template-columns:1.25fr 1fr 1fr}
[data-style="bento"] .grid-4>.card:first-child{grid-row:span 2;display:flex;flex-direction:column;justify-content:flex-end}
[data-style="bento"] .grid-4>.card:first-child .big-number{font-size:76px}
[data-style="bento"] .grid-4>.card:nth-child(4){grid-column:span 2}
[data-style="bento"] .grid-3{grid-template-columns:1.4fr 1fr 1fr}
[data-style="bento"] .matrix{grid-template-columns:.85fr 1.15fr}
[data-style="bento"] .slide.active [data-animate]{animation-name:bentoRise}
[data-style="bento"] [data-dir] .slide.active{animation-name:bentoSlide}
@keyframes bentoRise{from{opacity:0;transform:translateY(14px) scale(.98);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes bentoSlide{from{opacity:0;transform:scale(.99)}}
[data-style="bento"] .slide::before,[data-style="bento"] .slide::after{display:none}
[data-style="bento"] h1,[data-style="bento"] h2{font-weight:600;letter-spacing:-.035em}
[data-style="bento"] h1{line-height:1.04}
[data-style="bento"] h3,[data-style="bento"] .big-number{font-weight:600}
[data-style="bento"] .eyebrow,[data-style="bento"] .kicker{font-weight:600;letter-spacing:.08em}
[data-style="bento"] .eyebrow::before{width:10px;height:10px;border-radius:3px;margin-bottom:2px}
[data-style="bento"] .lead{color:#3f3f46}
[data-style="bento"] .grad,[data-style="bento"] .big-number,[data-style="bento"] .quote::before{background:none;color:#2f5bea}
[data-style="bento"] .mark{width:42px;height:42px;border-radius:12px;background:#18181b;color:#fff;box-shadow:none}
[data-style="bento"] .card,[data-style="bento"] .era,[data-style="bento"] .flow-step,[data-style="bento"] .mini-table,[data-style="bento"] .hero-grid>div:first-child{border-radius:24px;background:#fff;border:0;box-shadow:none;backdrop-filter:none}
[data-style="bento"] .card.a1,[data-style="bento"] .card.a2,[data-style="bento"] .card.a3{border-top:0}
[data-style="bento"] .flow-step{border-radius:20px}
[data-style="bento"] .flow-step:not(:last-child)::after{right:-14px;width:14px;text-align:center;font-size:14px;line-height:1}
[data-style="bento"] :is(.hero-grid>div:first-child,.content>.grid-4>.card:first-child,.grid-2>.grid-2>.card:first-child,.grid-3>.card:first-child,.era.now),[data-style="bento"] .content:not(:has(.card,.era)) .banner,[data-style="bento"] .content:has(>.quote){background:color-mix(in srgb,var(--a1) 13%,#fff)}
[data-style="bento"] .banner{border-radius:24px;background:#fff;border:0;box-shadow:none}
[data-style="bento"] .banner h3,[data-style="bento"] .banner p{color:#18181b}
[data-style="bento"] .banner p{color:#52525b}
[data-style="bento"] .content:has(>.quote){border-radius:32px;padding:44px 56px;margin:12px 0 10px}
[data-style="bento"] .tag,[data-style="bento"] .pill{border-radius:999px;background:#fff;color:#18181b;border:0;backdrop-filter:none;font-weight:600}
[data-style="bento"] .ph-icon{width:22px;height:22px}
@media(max-width:720px){[data-style="bento"] :is(.grid-4>.card,.grid-3>.card){grid-row:auto!important;grid-column:auto!important}[data-style="bento"] .hero-grid>div:first-child,[data-style="bento"] .content:has(>.quote){padding:28px 22px}}
`,
  },
};

Object.assign(styles, additionalStyles);
// scripts/styles/<id>.mjs: a new style, or `extends: true` to upgrade a catalog style (css is appended, other keys override).
const onlyIds = (() => { const i = process.argv.indexOf("--only"); return i < 0 ? null : new Set(process.argv[i + 1].split(",")); })();
for (const mod of await loadStyleModules(onlyIds)) {
  if (mod.extends) {
    if (!styles[mod.id]) throw new Error(`${mod.id}: extends an unknown style`);
    const baseStyle = styles[mod.id];
    styles[mod.id] = { ...baseStyle, ...mod, css: baseStyle.css + (mod.css || "") };
  } else {
    if (styles[mod.id]) throw new Error(`${mod.id}: style id already exists`);
    styles[mod.id] = mod;
  }
}
const only = onlyIds;

// Appended after every style block for shared ornaments and readability safeguards.
const safetyCss = String.raw`
html[data-style] :is(.grad,.kicker b,.eyebrow){padding-block:.12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* Ornament never sits on reading content: hero only, as a faint watermark. */
html[data-style] .scene-decor .decor{opacity:.08!important;filter:none!important}
body:not(:has(.slide.active:first-child)) .scene-decor{display:none}
/* the content row clips at its edge: leave room for hard card shadows without moving the grid */
@media(min-width:721px){html:is([data-style="cartoon"],[data-style="retro"],[data-style="playful"],[data-style="urban"],[data-style="brutalist"],[data-style="anime"],[data-style="hightech"]) .content{margin-right:-14px;padding-right:14px}}
/* Raster art lives on the right edge and fades out before the copy column. */
html[data-style] .theme-raster{-webkit-mask-image:linear-gradient(to left,#000 0%,#000 30%,transparent 72%);mask-image:linear-gradient(to left,#000 0%,#000 30%,transparent 72%)}
/* Second ring/bar color must separate from the card it sits on. */
html[data-style] .ring{background:var(--bg1)}
html[data-style] .ring::after{background:conic-gradient(var(--rc,var(--a1)) calc(var(--p,0)*1%),color-mix(in srgb,var(--ink) 14%,transparent) 0)}
html[data-style] .ring[style*="--rc"]{--rc:var(--a2)!important}
/* Mobile: the dark side panels are hidden, so header and footer text must use page ink. */
@media(max-width:720px){
  html[data-style] .footer span{color:var(--ink)!important}
  html[data-style] :is(.kicker,.kicker b,.header .brand-text span){color:var(--muted)!important;-webkit-text-fill-color:currentColor;background:none!important}
  html[data-style] .header .brand-text strong{color:var(--ink)!important}
  html[data-style] .bar{grid-template-columns:1fr auto;row-gap:6px}
  html[data-style] .bar label{grid-column:1/-1}
}
/* Accent text that failed 3:1 on its own field: darker shade of the same hue (large text only). */
html[data-style="urban"] :is(.grad,.big-number){color:color-mix(in srgb,var(--a1) 60%,#000)!important}
html[data-style="urban"] .card:nth-child(odd) .big-number{color:#161719!important}
html[data-style="retro"] :is(.grad,.big-number,.quote::before){color:#a24320!important}
html[data-style="retro"] :is(.eyebrow,.kicker b){color:#7a2e13!important}
html[data-style="retro"] .banner .num{color:#f6e2b2!important}
html[data-style="cartoon"] .card:nth-child(3n+2) .big-number{color:#111827!important}
html[data-style="cartoon"] .banner p{color:#fff!important;font-weight:600}
html[data-style="cartoon"] .banner{background:color-mix(in srgb,var(--a1) 82%,#000)}
html[data-style="forest"] .banner :is(h3,p,.num,strong){color:#0b2219!important}
html[data-style="urban"] .banner{background:color-mix(in srgb,var(--a1) 88%,#fff)}
html[data-style] :is(.banner) strong{color:inherit!important}
html[data-style=ancient] kbd,html[data-style=heritage] kbd,html[data-style=ancient] .mini-table th,html[data-style=heritage] .mini-table th{color:var(--ink)!important}
html[data-style] .footer span:first-child{color:var(--ink)}
html[data-style=ancient] .footer span,html[data-style=heritage] :is(.footer span,.kicker){color:var(--ink)!important}
/* Copy column must end before the right-side ornament (retro sun disc, urban collage). */
@media(min-width:721px){
  html[data-style="retro"] .slide:first-child .content :is(h1,.lead){max-width:60vw}
  body:not(:has(.slide.active:first-child)) [data-style="retro"] .bg::before,html[data-style="retro"] body:not(:has(.slide.active:first-child)) .bg::before{opacity:.18}
  html[data-style="urban"] .slide:first-child .content :is(.lead,h1){max-width:62vw}
}
/* The edge vignette darkens text that sits near the viewport edge in mobile scroll mode. */
@media(max-width:720px){html[data-style] .vignette{display:none}html[data-style] .footer span{background:var(--bg1);padding:3px 8px;border-radius:4px}}
/* Thai display type: balanced lines, a slightly smaller ceiling, and readable minimum sizes for projection. */
html[data-style] :is(h1,h2,.quote){text-wrap:balance}
/* balance splits Thai compounds; pretty only fixes short last lines */
html[data-style] :is(h1,h2,.quote):is(:lang(th),:has([lang="th"])){text-wrap:pretty}
html[data-style] h1:lang(th){font-size:clamp(38px,5.2vw,72px)}
html[data-style] .stat-label{font-size:15px}
html[data-style] .flow-step span{font-size:14.5px}
html[data-style] .mini-table td{font-size:15px}
html[data-style] .mini-table th{font-size:12.5px}
html[data-style] .kicker{font-size:13px}
html[data-style] .brand-text span{font-size:11px}
html[data-style][data-style] .slide::after{font-size:min(200px,22vh);opacity:.06;z-index:0}
@media(max-width:600px){html[data-style][data-style] .slide::after{display:none}}
/* body copy on textured or dark grounds: one weight step up so thin strokes do not fade (Mitr / Noto Serif Thai / Pridi ship 400 and 600 only) */
html:is([data-style="ancient"],[data-style="heritage"],[data-style="fantasy"],[data-style="forest"]) :is(.lead,.card p,.stat-label,.flow-step span,.era li,.mini-table td):lang(th){font-weight:500}
/* phones: the header kicker competes with the brand name for one line; the slide title already says the same */
@media(max-width:420px){html[data-style] .header .kicker{display:none}}
html[data-style] .slide:is(:first-child,:has(.quote))::after{display:none}
/* Copy must stop before the dark side panels on every slide (modern blue band, hightech panel). */
@media(min-width:721px){
  html[data-style="hightech"] .content :is(h1,h2){max-width:58vw}
  html[data-style="hightech"] .content :is(.lead,.quote){max-width:54vw}
  html[data-style="modern"] .content :is(h1,h2,.lead,.quote){max-width:60vw}
}
/* Centered heroes (formal, sky, civic) need the artwork gone before the middle of the slide. */
html:is([data-style="formal"],[data-style="sky"],[data-style="civic"]) .theme-raster{-webkit-mask-image:linear-gradient(to left,#000 0%,#000 12%,transparent 40%);mask-image:linear-gradient(to left,#000 0%,#000 12%,transparent 40%)}
html[data-style="urban"] kbd{color:var(--ink)}
@media(min-width:721px){html[data-style="hightech"][data-style] .footer span:last-child{color:#fff!important;background:#111725;padding:3px 8px;border-radius:3px}}
html[data-style="civic"] .lead{color:var(--ink)}
html[data-style="urban"] .slide:first-child .content .lead{max-width:56vw;color:var(--ink)}
html[data-style="retro"] .slide:last-child .content>h2{max-width:56vw}
html[data-style="retro"] .grad{color:color-mix(in srgb,var(--a1) 55%,#000)!important}
html[data-style="playful"] :is(.grad,.big-number,.quote::before){color:#a93e4b!important}
html[data-style="playful"] :is(.eyebrow,.kicker b){color:#8f3240!important}
html[data-style="playful"] .banner .num{color:#fff!important}
html[data-style="anime"] .grad{color:color-mix(in srgb,var(--a1) 78%,#000)!important}
html[data-style="cartoon"] .grad{color:color-mix(in srgb,var(--a1) 80%,#000)!important}
/* The content row must never push into the footer row: overflow is measured and auto-fit instead. */
html[data-style] .content{min-height:0;padding-top:18px}
@media(max-width:720px){html[data-style] .content{overflow:visible}}
html[data-style="cartoon"] .hero-grid{transform:none}
html[data-style="sky"] .hero-grid{margin:0 auto}
html:is([data-style="ancient"],[data-style="sky"],[data-style="forest"],[data-style="formal"]) .lead{color:var(--ink)}
/* body copy over edge artwork: one step closer to ink so it never dips under 4.5:1 */
html:is([data-style="formal"],[data-style="forest"]) .content :is(.card p,.flow-step span){color:color-mix(in srgb,currentColor 80%,var(--ink))}
/* forest banner sits on gold: dark text, full strength */
html[data-style="forest"] .banner p{opacity:1;color:#0b2219!important}
/* the edge vignette darkens the right end of light panels; forest has its own dusk gradient */
html[data-style="forest"] .vignette{display:none}
html[data-style="urban"] .eyebrow{color:var(--ink)!important}
@media(max-width:720px){html[data-style="deepsea"] .grid-4{grid-template-columns:1fr!important}html[data-style] .big-number{font-size:clamp(30px,10vw,52px);overflow-wrap:anywhere}html[data-style] :is(.card,.era,.flow-step){min-width:0}}
html[data-style="hightech"] .card:nth-child(2n) .big-number{color:color-mix(in srgb,var(--a1) 45%,#fff)!important}
/* rings inside filled cards need an arc that stands off the fill, not the accent the card is painted with */
html[data-style="hightech"] .card:nth-child(2n) .ring{--rc:color-mix(in srgb,var(--a1) 50%,#fff)!important}
html[data-style="hightech"] .card:nth-child(2n) .ring[style*="--rc"]{--rc:color-mix(in srgb,var(--a2) 50%,#fff)!important}
html[data-style="brutalist"] .card:nth-child(even) .ring{--rc:#fff!important}
html[data-style="brutalist"] .card:nth-child(even) .ring[style*="--rc"]{--rc:#111!important}
html[data-style="formal"] .header .kicker b{background:none;color:inherit;-webkit-text-fill-color:currentColor}
html[data-style="forest"] .ring[style*="--rc"]{--rc:var(--a3)!important}
/* hightech hero: copy column sits on a solid field; the art stays behind the cards only */
html[data-style="hightech"] .theme-raster{-webkit-mask-image:linear-gradient(to left,#000 0%,#000 22%,transparent 46%);mask-image:linear-gradient(to left,#000 0%,#000 22%,transparent 46%)}
/* Long numbers stay on one line and never spill into the next card. */
html[data-style] .big-number{white-space:nowrap;max-width:100%}
/* Print: the rotated, viewport-tall modern band breaks across PDF pages. Draw it per slide instead. */
@media print{
  html[data-style="modern"] .bg::before{display:none}
  html[data-style="modern"] .slide{background:linear-gradient(98deg,transparent 0 67%,#185adb 67.1%)}
}
/* Small accent labels (eyebrow, first kicker word) need 4.5:1. Keep the hue, mix toward the ink. */
html[data-style] :is(.eyebrow,.kicker b){background:none!important;-webkit-text-fill-color:currentColor;color:color-mix(in srgb,var(--a1) 62%,var(--ink))}html[data-style] .kicker b{color:var(--hdr-accent,color-mix(in srgb,var(--a1) 62%,var(--ink)))}
html:is([data-style="ancient"],[data-style="urban"],[data-style="retro"],[data-style="cartoon"],[data-style="playful"],[data-style="anime"],[data-style="brutalist"]) :is(.eyebrow,.kicker b){color:color-mix(in srgb,var(--a1) 45%,var(--ink))}
html:is([data-style="modern"],[data-style="hightech"]) .header .kicker b{color:inherit}
html[data-style="formal"] .header .kicker b{color:inherit}
html[data-style="classic"]{font-variant-numeric:lining-nums}
html:is([data-style="ancient"],[data-style="fantasy"]){--muted:color-mix(in srgb,var(--ink) 78%,var(--bg1))}
@media(max-width:720px){html[data-style] .brand-text strong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
html[data-style="formal"] .slide:first-child .content{padding-top:30px}
/* Phones: wide tables scroll sideways instead of crushing Thai cells. */
/* Small UI labels (key caps, table heads, brand subtitle, kicker) carry information: page ink, not muted. */
html[data-style] kbd{color:var(--ink)!important}html[data-style] .mini-table th{color:var(--th-ink,var(--ink))!important}html[data-style] .brand-text span{color:var(--hdr-muted,var(--ink))!important}
html[data-style] .kicker{color:var(--hdr-ink,color-mix(in srgb,var(--ink) 88%,transparent))}
html[data-style="ancient"] :is(.eyebrow,.kicker b){color:color-mix(in srgb,var(--a1) 25%,var(--ink))!important}
/* frontier: signal-yellow is a fill, never a text color. Labels stay ink on a yellow chip; table heads sit on the dark slab; the first ring uses the readable tertiary. */
html[data-style="frontier"] .eyebrow{color:var(--ink)!important}
html[data-style="frontier"] .header .kicker b{background:var(--a1)!important;color:var(--ink)!important}
html[data-style="frontier"] .slide .mini-table th{color:#f2f2ee!important}
html[data-style="frontier"] .ring:not([style*="--rc"]){--rc:var(--a3)}
html[data-style="cartoon"] .banner p{text-shadow:0 1px 0 rgba(0,0,0,.25)}
html[data-style="cartoon"] .banner{background:color-mix(in srgb,var(--a1) 78%,#000)}
html[data-style="hightech"] .footer span:first-child{color:var(--ink)}
@media(max-width:720px){html[data-style] :is(.kicker,.kicker b,.footer span,.header .brand-text span){color:var(--ink)!important}html:is([data-style="heritage"],[data-style="ancient"]) .lead{color:var(--ink)}}
@media(min-width:721px){html[data-style="formal"] .header :is(.kicker,.brand-text span){color:#e6ecf4!important}}
html:is([data-style="modern"],[data-style="hightech"]) .header .kicker{color:#fff}
/* Accent numerals that sat under 3:1 on light fields. */
html:is([data-style="retro"],[data-style="cartoon"],[data-style="playful"],[data-style="sky"],[data-style="anime"]) .big-number{color:color-mix(in srgb,var(--a1) 70%,var(--ink))!important}
@media(min-width:721px){html[data-style="blush"] .content :is(h1,h2,.quote,.lead){max-width:56vw}}
html[data-style="megatype"] .quote{font-size:clamp(40px,6vw,88px)}
html[data-style] .flow-step{justify-content:flex-start}
html[data-style] .slide::after{bottom:auto;top:46%}
html[data-style] .brand-text strong{line-height:1.3}
@media(max-height:760px) and (min-width:721px){html[data-style] .mini-table :is(th,td){padding-top:7px;padding-bottom:7px}html[data-style] .content>h2{margin-bottom:12px}}
/* formal: the navy header band is a fixed 140px; at 16:9 a dense slide's heading can ride up into it */
html[data-style="formal"] .content{margin-top:22px}
html[data-style="formal"] .footer span:last-child{color:var(--ink)}
html[data-style="megatype"] .content{padding-top:24px}
@media(min-width:721px){
  html[data-style="brutalist"] .content :is(h1,h2,.lead){max-width:62vw}
  html[data-style="retro"] .slide:first-child .content :is(h1,.lead){max-width:54vw}
  html[data-style="cartoon"] .content :is(h1,h2){max-width:60vw}
}
html:is([data-style="heritage"],[data-style="retro"]) .lead{color:var(--ink)}
html[data-style] .footer{position:relative;z-index:3}
html[data-style] .footer span{color:var(--ink)}
html[data-style] .brand-text strong{color:var(--hdr-ink,var(--ink))}
@media(min-width:721px){html[data-style="formal"] .header .brand-text strong{color:#fff!important}}
/* formal header band keeps white text readable whatever a1 becomes */
html[data-style="formal"] .bg::before{background:color-mix(in srgb,var(--a1) 55%,#0b1424)!important}
html[data-style="futuristic"] :is(.tag,.pill){color:color-mix(in srgb,var(--a1) 80%,#fff)}
@media(min-width:721px){html[data-style="brutalist"] .content .quote{max-width:60vw}}
html[data-style="heritage"] .era ul{margin-top:6px}html[data-style="heritage"] .era li{margin:3px 0}html[data-style="heritage"] .matrix{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
html[data-style="megatype"] .slide:has(.presenter-credit) .hero-grid>:last-child{padding-bottom:48px}
/* phones: a fade on the right edge tells the reader a wide table scrolls */
@media(max-width:720px){html[data-style] .table-scroll.scrolls{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent)}html[data-style] .table-scroll.scrolls.end{-webkit-mask-image:none;mask-image:none}}
html[data-style] .mini-table td{color:color-mix(in srgb,var(--ink) 86%,var(--bg1))}
html[data-style="classic"] .banner{background:color-mix(in srgb,var(--a2) 80%,#000)}
html[data-style="urban"] .card:nth-child(odd) :is(p,.stat-label,label,li,h3,strong){color:#161719}
/* Centered single-column heroes: pack rows instead of stretching them apart. */
html:is([data-style="formal"],[data-style="classic"],[data-style="sky"]) .hero-grid{align-content:center;row-gap:28px}
/* Ring labels sit on the --bg1 disc, not on the card: use the matching ink. */
html[data-style] .ring span{color:var(--ink)}
/* Header kicker and page number sit over artwork on raster styles: give them a quiet backing chip. */
html[data-style]:not([data-style="formal"]):has(.theme-raster) .kicker,html[data-style]:not([data-style="formal"],[data-style="hightech"]):has(.theme-raster) .footer span:last-child{background:var(--bg1);color:var(--ink);padding:5px 10px;border-radius:4px}
body:not(:has(.slide.active:first-child)) .theme-raster{-webkit-mask-image:linear-gradient(to left,#000 0%,transparent 38%);mask-image:linear-gradient(to left,#000 0%,transparent 38%)}
`;

// The banner glyph used the accent colour, which is often the banner fill itself. Match the banner text instead.
function bannerNumCss(id, css) {
  const m = css.match(/\.banner h3,\[data-style="[a-z]+"\] \.banner p\{color:([^;}]+)/);
  return m ? `html[data-style="${id}"] .banner .num{background:none;color:${m[1]};-webkit-text-fill-color:currentColor}\n` : "";
}

// data-hero / data-rest on the SVG root set the opening-slide and resting opacity.
function artSvg(svg) {
  svg = svg.replace(/<\?xml[^>]*>\s*/, "").trim();
  const hero = svg.match(/data-hero="([\d.]+)"/)?.[1], rest = svg.match(/data-rest="([\d.]+)"/)?.[1];
  const vars = [hero && `--raster-hero:${hero}`, rest && `--raster-rest:${rest}`].filter(Boolean).join(";");
  return svg.replace(/^<svg\b/, `<svg class="theme-raster" aria-hidden="true" focusable="false"${vars ? ` style="${vars}"` : ""}`);
}

// safetyCss has flat rules inside optional @media blocks. Resolve the style
// conditions at build time, preserving selector specificity and source order.
function safetyFor(id) {
  const attr = /\[data-style=["']?([\w-]+)["']?\]/g;
  return safetyCss.replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/([^{}]+)\{([^{}]*)\}/g, (all, head, declarations) => {
      if (!head.includes("data-style=")) return all;
      const expanded = head.replace(/:(is|not)\((\[data-style=[^)]+)\)/g, (raw, op, list) => {
        const matches = [...list.matchAll(attr)].some(m => m[1] === id);
        return matches === (op === "is") ? "[data-style]" : "[data-style=excluded]";
      });
      const keep = expanded.split(/,(?![^()]*\))/).filter(selector =>
        [...selector.matchAll(attr)].every(m => m[1] === id));
      return keep.length ? keep.join(",") + "{" + declarations + "}" : "";
    }).replace(/@media[^{]+\{\s*\}/g, "").replace(/\n\s*\n/g, "\n");
}

// Each slide is its own labelled region. Retain display typography on section
// titles while exposing the hierarchy to assistive technology.
function sampleMarkup(slides) {
  let cover = true;
  return slides.replace(/<section\b[^>]*class="slide\b[\s\S]*?<\/section>/g, section => {
    const isCover = cover;
    cover = false;
    if (!isCover) section = section.replace(/<h1\b/g, '<h2 data-display-title').replaceAll('</h1>', '</h2>');
    if (isCover || !/<h2\b/.test(section)) section = section.replace(/<h3\b/g, '<h3 aria-level="2"');
    const subjects = new Map([...section.matchAll(/<div class="hs-pop[^"]*"[^>]*\bid="([^"]+)"[^>]*>\s*<h[23][^>]*>([^<]+)</g)].map(m=>[m[1],m[2]]));
    section = section.replace(/<button\b[^>]*class="hotspot(?: [^"]*)?"[^>]*>/g, tag => {
      if (/aria-label(?:ledby)?=/.test(tag)) return tag;
      const subject = subjects.get(tag.match(/aria-controls="([^"]+)"/)?.[1]);
      return subject ? tag.slice(0,-1) + ' aria-label="' + subject.replaceAll('"','&quot;') + '">' : tag;
    });
    return section.replaceAll('<!-- SAMPLE_QR -->',
      () => '<a class="qr" data-sample-qr href="https://example.org" target="_blank" rel="noopener" aria-label="คิวอาร์โค้ดตัวอย่าง เปิด example.org">'+sampleQR+'</a>');
  });
}

// Precomputed scannable sample. Replace this link and its QR together when authoring.
const sampleQR = await readFile(path.join(skill, "assets", "sample-qr.svg"), "utf8");
// Only verified local copies are embedded. The module keeps the complete source
// URL and the rendered credit stays linked to the photographer or licence page.
const photoRoot = path.join(skill, "assets", "photos");
async function embedSamplePhotos(html) {
  const urls = new Set([...html.matchAll(/<img\b[^>]*?\ssrc="(https?:\/\/[^"]+)"/gi)].map(m=>m[1]));
  const background = /(url\(\s*["']?)(https?:\/\/[^"'()\s]+)(["']?\s*\))/gi;
  for (const match of html.matchAll(background)) urls.add(match[2]);
  const data = new Map();
  for (const url of urls) {
    const key = createHash("sha256").update(url.replaceAll("&amp;", "&")).digest("hex").slice(0,18);
    const photo = path.join(photoRoot, key + ".webp");
    if (!await exists(photo)) {
      throw new Error("Run prepare-sample-photo.mjs for " + url);
    }
    const bytes = await readFile(photo);
    if (bytes.length > 450*1024 || bytes.toString("ascii",8,12) !== "WEBP") throw new Error("Invalid or oversized photo: " + photo);
    data.set(url, "data:image/webp;base64," + bytes.toString("base64"));
  }
  return html.replace(/(<img\b[^>]*?\ssrc=")(https?:\/\/[^"]+)"/gi,
    (tag,prefix,url)=>prefix + data.get(url) + '"')
    .replace(background, (tag,prefix,url,suffix)=>prefix + data.get(url) + suffix);
}

const base = await readFile(baseFile, "utf8");
await mkdir(outputDir, { recursive: true });

const exists = (f) => access(f).then(() => true, () => false);
const SAMPLE_START = "<!-- ================= SLIDE 1 · HERO ================= -->";
const SAMPLE_END = '<div class="progress">';
for (const [id, style] of Object.entries(styles)) {
  if (only && !only.has(id)) continue;
  let iconIndex = 0;
  // Edge artwork is inline vector SVG colored by the style tokens, so client palettes recolor it too.
  const artFile = path.join(artDir, `${id}.svg`);
  const raster = (Object.hasOwn(additionalStyles, id) || (style.art && await exists(artFile))) ? artSvg(await readFile(artFile, "utf8")) : "";
  // Style-owned sample slides replace the engine showcase before chrome substitution, so their .mark icons resolve too.
  let source = base;
  if (style.slides) {
    const a = base.indexOf(SAMPLE_START), b = base.indexOf(SAMPLE_END);
    source = base.slice(0, a) + SAMPLE_START.replace("SLIDE 1 · HERO", `SAMPLE SLIDES · ${id}`) + "\n" + style.slides.trim() + "\n\n" + base.slice(b);
  }
  const meta = [style.register && `<meta name="presgen:register" content="${style.register}">`, style.category && `<meta name="presgen:category" content="${style.category}">`].filter(Boolean).join("\n");
  const decorations = style.decorations?.length
    ? `<div class="scene-decor" aria-hidden="true">${style.decorations.map(([name, weight], index) => `<span class="ph-icon decor decor-${index + 1}" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span>`).join("")}</div>`
    : "";
  // the desktop stage scales a 1280x720 canvas (see .deck in template.html): viewport units would scale twice, so styles use container units
  // width breakpoints become display modes (stage / phone, see media-modes.mjs)
  const toCq = (t) => modeMedia(t.replace(/(\d(?:\.\d+)?)(vw|vh|vmin|vmax)\b/g, (_, n, u) => n + { vw: "cqw", vh: "cqh", vmin: "cqmin", vmax: "cqmax" }[u]));
  if (style.slides) source = source.replace(style.slides.trim(), toCq(sampleMarkup(style.slides.trim())));
  // a missing template field renders as "undefined"; fail the build instead of shipping it
  if (/\b(undefined|NaN)\b/.test(style.slides || "")) throw new Error(`${id}: sample slides contain undefined/NaN text`);
  let html = source
    .replace(/<!doctype html>/i, '<!doctype html>\n<!-- GENERATED by scripts/rebuild-templates.mjs. Edit template.html or build-style-templates.mjs, then rebuild. -->')
    .replace('<html lang="en">', `<html lang="th" data-style="${id}"${style.transition ? ` data-transition="${style.transition}"` : ""}>`)
    .replace(/<title>[^<]*<\/title>/, `<title lang="en">${style.name} — HTML Presentation Template</title>`)
    .replace("</head>", `${meta ? meta + "\n" : ""}${googleFontLinks(style.fonts)}\n</head>`)
    .replace('<div class="bg">', `<div class="bg">${raster}${decorations}`)
    .replace("/* ENGINE_END */", `/* ENGINE_END */\n/* STYLE_START:${id} */${toCq(commonStyleCss + style.css + bannerNumCss(id, style.css) + safetyFor(id))}${tabletCss}\n/* STYLE_END:${id} */`)
    .replace(/<div class="mark">.*?<\/div>/g, () => {
      const [name, weight] = style.icons[iconIndex++ % style.icons.length];
      return `<div class="mark"><span class="ph-icon" data-phosphor-icon="${name}" data-phosphor-weight="${weight}" aria-hidden="true"></span></div>`;
    })
    .replaceAll("<strong>UG Slides</strong>", `<strong>${style.name}</strong>`)
    .replace(/<!-- ================= (SLIDE 1 · HERO|SAMPLE SLIDES · [a-z0-9-]+) ================= -->/, (m) => `<!-- STYLE CONTRACT\nTHESIS: ${style.name} is a complete visual world, not a palette swap.\nFORM: preserve this file's typography, geometry, icon weights, ornament, and motion.${style.register ? `\nVOICE: write every slide in the "${style.register}" register; see references/copy-register.md.` : ""}${style.credits ? `\nIMAGES: ${style.credits}` : ""}\nPHOSPHOR: icons are sourced from @phosphor-icons/core 2.1.1 under the MIT License.\n-->\n\n${m}`);

  // Style-owned sample markup and runtime script live outside the shared engine block, so engine parity holds.
  if (style.markup) html = style.markup(html);
  if (style.script) html = html.replace("</body>", () => `<script>/* STYLE_SCRIPT:${id} */${style.script}</script>\n</body>`);
  html = html.replace(/<button\b(?![^>]*\stype=)/gi, '<button type="button"');
  // Give display headings the same specificity as the source selectors.
  html = html.replace(/<style>([\s\S]*?)<\/style>/, (_, css) =>
    "<style>" + css.replace(/(?<![\w.#-])h[12]\b(?=[^{}]*\{)/g, tag => tag === "h1"
      ? ":is(h1,h2:where([data-display-title]))"
      : "h2:where(:not([data-display-title]))") + "</style>");
  // Resolve all dependencies in memory. A failed fetch must leave the last
  // complete presentation intact. Preserve timestamps for unchanged outputs.
  html = (await embedIcons(html,id)).html;
  html = await embedSamplePhotos(html);
  const file = path.join(outputDir, id + ".html");
  if (await exists(file) && await readFile(file, "utf8") === html) continue;
  await writeFile(file, html, "utf8");
  console.log(`built ${id}.html`);
}
