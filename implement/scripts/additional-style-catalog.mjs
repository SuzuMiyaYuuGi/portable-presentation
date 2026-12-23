import { frontier } from "./frontier-style.mjs";
export const additionalStyles = {
  cartoon: {
    name: "Cartoon Pop",
    fonts: "https://fonts.googleapis.com/css2?family=Bangers&family=Mali:wght@400;600;700&display=swap",
    decorations: [["chat-circle-dots","fill"],["lightning","fill"],["star-four","fill"]],
    icons: [["smiley","fill"],["paint-brush","bold"],["chat-circle-dots","fill"],["star-four","fill"],["squares-four","bold"],["confetti","fill"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="cartoon"]{--a1:#ff3d71;--a2:#1649ff;--a3:#ffd52a;--grad:linear-gradient(90deg,#ff3d71,#ff3d71);--bg0:#fff7df;--bg1:#fffdf7;--ink:#111827;--muted:#384152;--line:#111827;--glass:#fff;--soft:#ffe98b;--sans:"Mali","Leelawadee UI",sans-serif;--display:"Bangers","Mali","Leelawadee UI",sans-serif;--raster-hero:.5;--raster-rest:.05}
[data-style="cartoon"] .bg{background:#fff7df}
[data-style="cartoon"] .bg::after{opacity:.18;background-image:radial-gradient(#1649ff 1.4px,transparent 1.5px);background-size:18px 18px;mask-image:linear-gradient(120deg,#000,transparent 72%)}
[data-style="cartoon"] .orb,[data-style="cartoon"] .aurora,[data-style="cartoon"] .spot,[data-style="cartoon"] .pt,[data-style="cartoon"] .grain,[data-style="cartoon"] .vignette{display:none}
[data-style="cartoon"] .slide{padding:38px 54px 28px}
[data-style="cartoon"] .hero-grid{grid-template-columns:1.08fr .92fr;transform:rotate(-.25deg)}
[data-style="cartoon"] .grid-4{grid-template-columns:1.15fr .85fr 1.15fr .85fr}
[data-style="cartoon"] .slide.active [data-animate]{animation-name:cartoonPop}
[data-style="cartoon"] .slide.active [data-words] .w{animation-name:cartoonWord}
[data-style="cartoon"] [data-dir] .slide.active{animation-name:cartoonSlide}
@keyframes cartoonPop{from{opacity:0;transform:translate(8px,14px) rotate(1.5deg) scale(.96)}to{opacity:1;transform:none}}
@keyframes cartoonWord{from{opacity:0;transform:translateY(.45em) rotate(-5deg) scale(.82);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes cartoonSlide{from{opacity:0;clip-path:circle(12% at 50% 52%)}to{clip-path:circle(80%)}}
[data-style="cartoon"] .slide::before{height:12px;background:linear-gradient(90deg,#ff3d71 0 33%,#ffd52a 33% 66%,#1649ff 66%)}
[data-style="cartoon"] .slide::after{font-family:var(--display);font-size:230px;color:#ffd52a;-webkit-text-stroke:4px #111827;transform:rotate(-8deg)}
[data-style="cartoon"] h1,[data-style="cartoon"] h2,[data-style="cartoon"] h3{font-family:var(--display);letter-spacing:.015em;line-height:1.02}
[data-style="cartoon"] .mark{border-radius:50%;background:#ffd52a;color:#111827;border:3px solid #111827;box-shadow:5px 5px 0 #1649ff}
[data-style="cartoon"] .card,[data-style="cartoon"] .era,[data-style="cartoon"] .flow-step,[data-style="cartoon"] .mini-table{border:3px solid #111827;border-radius:18px 10px 20px 12px;background:#fff;box-shadow:7px 7px 0 #111827;backdrop-filter:none}
[data-style="cartoon"] .card:nth-child(3n+2){background:#ffd52a;transform:rotate(1deg)}
[data-style="cartoon"] .banner{border:3px solid #111827;border-radius:18px;background:#ff3d71;box-shadow:8px 8px 0 #1649ff}
[data-style="cartoon"] .banner h3,[data-style="cartoon"] .banner p{color:#fff}
[data-style="cartoon"] .tag,[data-style="cartoon"] .pill{border:2px solid #111827;background:#fff;color:#111827;box-shadow:3px 3px 0 #ffd52a}
[data-style="cartoon"] .grad,[data-style="cartoon"] .big-number,[data-style="cartoon"] .banner .num,[data-style="cartoon"] .quote::before{background:none;color:#ff3d71}
[data-style="cartoon"] .scene-decor{color:#111827}
[data-style="cartoon"] .decor-1{width:180px;right:4%;top:13%;color:#fff;-webkit-text-stroke:2px #111827;filter:drop-shadow(6px 6px 0 #ff3d71);transform:rotate(9deg)}
[data-style="cartoon"] .decor-2{width:92px;left:43%;bottom:6%;color:#ffd52a;filter:drop-shadow(4px 4px 0 #111827);transform:rotate(-12deg)}
[data-style="cartoon"] .decor-3{width:70px;right:38%;top:8%;color:#1649ff;filter:drop-shadow(3px 3px 0 #111827)}
`,
  },
  anime: {
    name: "Anime Frame",
    fonts: "https://fonts.googleapis.com/css2?family=Kodchasan:wght@400;600;700&family=M+PLUS+Rounded+1c:wght@400;700;900&display=swap",
    decorations: [["sparkle","fill"],["lightning","fill"],["star-four","fill"]],
    icons: [["sparkle","fill"],["eye","bold"],["lightning","fill"],["circles-three-plus","bold"],["path","regular"],["book-open","bold"],["star","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="anime"]{--a1:#ff5f87;--a2:#2d3cff;--a3:#56d8ff;--grad:linear-gradient(90deg,#ff5f87,#2d3cff);--bg0:#fff5f8;--bg1:#fff;--ink:#151832;--muted:#4d526e;--line:#151832;--glass:#fff;--soft:#dfe6ff;--sans:"M PLUS Rounded 1c","Kodchasan","Leelawadee UI",sans-serif;--display:"M PLUS Rounded 1c","Kodchasan","Leelawadee UI",sans-serif;--raster-hero:.46;--raster-rest:.05}
[data-style="anime"] .bg{background:linear-gradient(135deg,#fff 0 58%,#dff5ff 58%)}
[data-style="anime"] .bg::before{content:"";position:absolute;inset:-20%;background:repeating-conic-gradient(from 15deg at 82% 22%,rgba(45,60,255,.11) 0 2deg,transparent 2deg 8deg);mask-image:radial-gradient(circle at 82% 22%,#000,transparent 60%)}
[data-style="anime"] .bg::after,[data-style="anime"] .orb,[data-style="anime"] .aurora,[data-style="anime"] .spot,[data-style="anime"] .pt,[data-style="anime"] .grain,[data-style="anime"] .vignette{display:none}
[data-style="anime"] .slide{padding:36px 48px 24px}
[data-style="anime"] .hero-grid{grid-template-columns:1.1fr .9fr;gap:32px}
[data-style="anime"] .grid-4{grid-template-columns:repeat(2,1fr)}
[data-style="anime"] .slide.active [data-animate],[data-style="anime"] .slide.active [data-words] .w{animation-name:animeCut}
[data-style="anime"] [data-dir] .slide.active{animation-name:animeSlide}
@keyframes animeCut{from{opacity:0;transform:translateX(22px);clip-path:polygon(18% 0,100% 0,82% 100%,0 100%);filter:brightness(1.3)}to{opacity:1;transform:none;clip-path:polygon(-4% -40%,104% -40%,104% 140%,-4% 140%);filter:none}}
@keyframes animeSlide{from{opacity:0;transform:translateX(3%);clip-path:inset(0 0 0 45%)}to{clip-path:inset(-.45em)}}
[data-style="anime"] .slide::before{height:5px;background:linear-gradient(90deg,#ff5f87,#2d3cff 55%,#56d8ff)}
[data-style="anime"] .slide::after{right:25px;bottom:-30px;font-family:var(--display);font-size:220px;color:transparent;-webkit-text-stroke:2px rgba(45,60,255,.15);transform:skew(-10deg)}
[data-style="anime"] h1,[data-style="anime"] h2{font-family:var(--display);font-weight:900;letter-spacing:-.02em;line-height:1.02}
[data-style="anime"] .mark{border-radius:8px 24px 8px 24px;background:#151832;color:#fff;box-shadow:5px 5px 0 #ff5f87}
[data-style="anime"] .card,[data-style="anime"] .era,[data-style="anime"] .flow-step,[data-style="anime"] .mini-table{border:2px solid #151832;border-radius:4px;background:#fff;box-shadow:8px 8px 0 rgba(45,60,255,.15);backdrop-filter:none}
[data-style="anime"] .banner{border:0;border-radius:0;background:#2d3cff;box-shadow:12px 12px 0 #ff5f87}
[data-style="anime"] .banner h3,[data-style="anime"] .banner p{color:#fff}
[data-style="anime"] .tag,[data-style="anime"] .pill{border-radius:5px;background:#fff;color:#151832;border:2px solid #151832}
[data-style="anime"] .grad,[data-style="anime"] .big-number,[data-style="anime"] .banner .num,[data-style="anime"] .quote::before{background:none;color:#ff5f87}
[data-style="anime"] .decor-1{width:110px;right:5%;top:11%;color:#ff5f87;filter:drop-shadow(5px 5px 0 #151832);transform:rotate(12deg)}
[data-style="anime"] .decor-2{width:150px;right:31%;bottom:4%;color:#2d3cff;opacity:.18;transform:skew(-14deg)}
[data-style="anime"] .decor-3{width:72px;left:4%;top:35%;color:#56d8ff;filter:drop-shadow(3px 3px 0 #151832)}
`,
  },
  retro: {
    name: "Retro Broadcast",
    fonts: "https://fonts.googleapis.com/css2?family=Chonburi&family=Righteous&family=Mitr:wght@400;500&display=swap",
    decorations: [["vinyl-record","fill"],["radio","bold"]],
    icons: [["vinyl-record","fill"],["radio","bold"],["television-simple","fill"],["cassette-tape","bold"],["wave-sine","bold"],["table","regular"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
[data-style="retro"] :is(.big-number,.banner .num,.ring span,.pill,.tag,kbd,.kicker,.footer){font-family:var(--display)}
html[data-style="retro"]{--a1:#e75d2f;--a2:#18706a;--a3:#e8b83f;--grad:linear-gradient(90deg,#e75d2f,#e8b83f);--bg0:#f0d49a;--bg1:#f6e2b2;--ink:#39261d;--muted:#654b3c;--line:#39261d;--glass:#f6e2b2;--soft:#d5b56f;--sans:"Mitr","Leelawadee UI",sans-serif;--display:"Righteous","Chonburi","Leelawadee UI",sans-serif;--raster-hero:.38;--raster-rest:.06;--raster-saturation:.9}
[data-style="retro"] .bg{background:#f0d49a}
[data-style="retro"] .bg::before{content:"";position:absolute;right:-4vw;top:8vh;width:48vw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#e8b83f 0 15%,#e75d2f 15% 28%,#f0d49a 28% 40%,#18706a 40% 52%,transparent 52%)}
[data-style="retro"] .bg::after{opacity:.13;background-image:linear-gradient(#39261d 1px,transparent 1px);background-size:100% 5px}
[data-style="retro"] .orb,[data-style="retro"] .aurora,[data-style="retro"] .spot,[data-style="retro"] .pt,[data-style="retro"] .grain,[data-style="retro"] .vignette{display:none}
[data-style="retro"] .slide{padding:44px 62px 28px}
[data-style="retro"] .hero-grid{grid-template-columns:1.38fr .62fr}
[data-style="retro"] .grid-4{grid-template-columns:1.4fr 1fr 1fr .8fr}
[data-style="retro"] .slide.active [data-animate]{animation-name:retroTune}
[data-style="retro"] [data-dir] .slide.active{animation-name:retroSlide}
@keyframes retroTune{from{opacity:0;transform:translateY(14px) skewX(-2deg);filter:saturate(.4)}to{opacity:1;transform:none;filter:none}}
@keyframes retroSlide{from{opacity:0;filter:sepia(1) contrast(1.25)}to{filter:none}}
[data-style="retro"] .slide::before{height:8px;background:linear-gradient(90deg,#39261d 0 18%,#e75d2f 18% 46%,#e8b83f 46% 72%,#18706a 72%)}
[data-style="retro"] .slide::after{font-family:var(--display);font-size:220px;color:#18706a;-webkit-text-stroke:0;opacity:.12}
[data-style="retro"] h1,[data-style="retro"] h2,[data-style="retro"] h3{font-family:var(--display);letter-spacing:.01em;line-height:1.02}
[data-style="retro"] .mark{border-radius:50%;background:#e75d2f;color:#f6e2b2;border:3px solid #39261d;box-shadow:4px 4px 0 #39261d}
[data-style="retro"] .card,[data-style="retro"] .era,[data-style="retro"] .flow-step,[data-style="retro"] .mini-table{border:3px solid #39261d;border-radius:28px;background:#f6e2b2;box-shadow:6px 7px 0 #18706a;backdrop-filter:none}
[data-style="retro"] .card:nth-child(even){border-radius:8px 34px}
[data-style="retro"] .banner{border:3px solid #39261d;border-radius:36px;background:#18706a;box-shadow:7px 7px 0 #39261d}
[data-style="retro"] .banner h3,[data-style="retro"] .banner p{color:#fff5cf}
[data-style="retro"] .tag,[data-style="retro"] .pill{background:#e8b83f;color:#39261d;border:2px solid #39261d}
[data-style="retro"] .grad,[data-style="retro"] .big-number,[data-style="retro"] .banner .num,[data-style="retro"] .quote::before{background:none;color:#e75d2f}
[data-style="retro"] .decor-1{width:250px;right:-3%;bottom:-7%;color:#39261d;opacity:.15}
[data-style="retro"] .decor-2{width:110px;right:32%;top:10%;color:#18706a;transform:rotate(5deg)}
`,
  },
  formal: {
    name: "Formal Protocol",
    fonts: "https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;600;700;800&family=Sarabun:wght@400;600;700;800&display=swap",
    decorations: [["seal-check","regular"]],
    icons: [["briefcase","regular"],["chart-line-up","regular"],["buildings","regular"],["scales","regular"],["list-checks","regular"],["table","regular"],["quotes","regular"],["arrow-right","regular"]],
    css: String.raw`
html[data-style="formal"]{--a1:#14345c;--a2:#791f32;--a3:#b28b45;--grad:linear-gradient(90deg,#14345c,#14345c);--bg0:#f4f5f7;--bg1:#fff;--ink:#152235;--muted:#536071;--line:rgba(20,52,92,.25);--glass:#fff;--soft:#e7eaf0;--sans:"Libre Franklin","Sarabun","Leelawadee UI",sans-serif;--display:"Libre Franklin","Sarabun","Leelawadee UI",sans-serif;--raster-hero:.22;--raster-rest:.05;--raster-saturation:.82}
[data-style="formal"] .bg{background:#f4f5f7}
[data-style="formal"] .bg::before{content:"";position:absolute;left:0;right:0;top:0;height:140px;background:#14345c}
[data-style="formal"] .bg::after,[data-style="formal"] .orb,[data-style="formal"] .aurora,[data-style="formal"] .spot,[data-style="formal"] .pt,[data-style="formal"] .grain,[data-style="formal"] .vignette{display:none}
[data-style="formal"] .slide{padding:48px 74px 32px}
[data-style="formal"] .hero-grid{grid-template-columns:1fr;text-align:center;max-width:1050px;margin:0 auto;min-height:0;width:100%}
[data-style="formal"] .hero-grid>.grid-2{grid-template-columns:repeat(3,1fr)!important}
[data-style="formal"] .slide.active [data-animate],[data-style="formal"] .slide.active [data-words] .w{animation-name:formalReveal}
[data-style="formal"] [data-dir] .slide.active{animation-name:formalSlide}
@keyframes formalReveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes formalSlide{from{opacity:0}to{opacity:1}}
[data-style="formal"] .slide::before{top:20px;left:74px;right:74px;height:1px;background:#b28b45}
[data-style="formal"] .slide::after{font-family:var(--display);font-size:150px;color:#14345c;-webkit-text-stroke:0;opacity:.04}
[data-style="formal"] h1,[data-style="formal"] h2{font-family:var(--display);letter-spacing:-.02em}
[data-style="formal"] .header{color:#fff;background:#14345c;margin:0 -74px;padding:14px 74px 12px;border-bottom:1px solid rgba(255,255,255,.45)}
[data-style="formal"] .header .brand-text span,[data-style="formal"] .header .kicker{color:#d9e2ee}
[data-style="formal"] .mark{border-radius:0;background:#fff;color:#14345c;box-shadow:none}
[data-style="formal"] .card,[data-style="formal"] .era,[data-style="formal"] .flow-step,[data-style="formal"] .mini-table{border-radius:0;background:#fff;box-shadow:none;backdrop-filter:none;border-color:#b5bfca}
[data-style="formal"] .banner{border-radius:0;background:#14345c;border:0;border-top:4px solid #b28b45;box-shadow:none}
[data-style="formal"] .banner h3,[data-style="formal"] .banner p{color:#fff}
[data-style="formal"] .tag,[data-style="formal"] .pill{border-radius:2px;background:#fff;color:#14345c}
[data-style="formal"] .grad,[data-style="formal"] .big-number,[data-style="formal"] .banner .num,[data-style="formal"] .quote::before{background:none;color:#791f32}
[data-style="formal"] .decor-1{width:170px;right:4%;bottom:4%;color:#b28b45;opacity:.08}
@media(max-width:720px){[data-style="formal"] .hero-grid>.grid-2{grid-template-columns:1fr!important}[data-style="formal"] .header{color:var(--ink);background:transparent;margin:0;padding:0 0 10px}[data-style="formal"] .header :is(.brand-text strong,.brand-text span,.kicker){background:transparent}}
`,
  },
  civic: {
    name: "Civic Dossier",
    fonts: "https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600;700;800&family=Sarabun:wght@400;600;700;800&display=swap",
    decorations: [["bank","fill"],["stamp","bold"]],
    icons: [["bank","fill"],["file-text","regular"],["stamp","bold"],["scales","regular"],["flow-arrow","regular"],["table","regular"],["quotes","regular"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="civic"]{--a1:#1f3f72;--a2:#8b1e2d;--a3:#c5a15a;--grad:linear-gradient(90deg,#1f3f72,#1f3f72);--bg0:#eee9db;--bg1:#faf7ee;--ink:#19283c;--muted:#5c6270;--line:#8992a0;--glass:#faf7ee;--soft:#ded7c6;--sans:"Public Sans","Sarabun","Leelawadee UI",sans-serif;--display:"Public Sans","Sarabun","Leelawadee UI",sans-serif;--raster-hero:.32;--raster-rest:.04;--raster-saturation:.78}
[data-style="civic"] .bg{background:#eee9db}
[data-style="civic"] .bg::after{opacity:.18;background-image:linear-gradient(#1f3f72 1px,transparent 1px),linear-gradient(90deg,#1f3f72 1px,transparent 1px);background-size:100% 32px,32px 100%;mask-image:linear-gradient(to bottom,transparent,#000 28%,#000 78%,transparent)}
[data-style="civic"] .orb,[data-style="civic"] .aurora,[data-style="civic"] .spot,[data-style="civic"] .pt,[data-style="civic"] .grain,[data-style="civic"] .vignette{display:none}
[data-style="civic"] .slide{padding:42px 58px 28px}
[data-style="civic"] .hero-grid{grid-template-columns:1.12fr .88fr;gap:28px}
[data-style="civic"] .matrix{grid-template-columns:1.25fr .75fr}
[data-style="civic"] .slide.active [data-animate]{animation-name:civicFile}
[data-style="civic"] [data-dir] .slide.active{animation-name:civicSlide}
@keyframes civicFile{from{opacity:0;transform:translateY(5px);clip-path:inset(-.45em -.45em 100% -.45em)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes civicSlide{from{opacity:0;filter:grayscale(1)}to{filter:none}}
[data-style="civic"] .slide::before{height:6px;background:linear-gradient(90deg,#1f3f72 0 70%,#c5a15a 70% 84%,#8b1e2d 84%)}
[data-style="civic"] .slide::after{font-family:var(--display);font-size:180px;color:transparent;-webkit-text-stroke:2px rgba(31,63,114,.09)}
[data-style="civic"] h1,[data-style="civic"] h2{font-family:var(--display);letter-spacing:-.015em}
[data-style="civic"] .header{border-bottom:2px solid #1f3f72;padding-bottom:10px}
[data-style="civic"] .footer{border-top:1px solid #8992a0;padding-top:8px}
[data-style="civic"] .mark{border-radius:0;background:#1f3f72;color:#fff;box-shadow:inset 0 0 0 3px #faf7ee;border:1px solid #1f3f72}
[data-style="civic"] .card,[data-style="civic"] .era,[data-style="civic"] .flow-step,[data-style="civic"] .mini-table{border-radius:0;background:#faf7ee;box-shadow:none;backdrop-filter:none;border:1px solid #8992a0}
[data-style="civic"] .card{position:relative}
[data-style="civic"] .card::before{content:"FILE";position:absolute;right:10px;top:8px;font-size:13px;line-height:1;letter-spacing:.12em;color:#8b1e2d}
[data-style="civic"] .banner{border-radius:0;background:#1f3f72;border:3px double #c5a15a;box-shadow:none}
[data-style="civic"] .banner h3,[data-style="civic"] .banner p{color:#fff}
[data-style="civic"] .tag,[data-style="civic"] .pill{border-radius:0;background:#faf7ee;color:#1f3f72;border:1px solid #1f3f72}
[data-style="civic"] .grad,[data-style="civic"] .big-number,[data-style="civic"] .banner .num,[data-style="civic"] .quote::before{background:none;color:#8b1e2d}
[data-style="civic"] .decor-1{width:220px;right:1%;bottom:-2%;color:#1f3f72;opacity:.07}
[data-style="civic"] .decor-2{width:100px;right:15%;top:16%;color:#8b1e2d;opacity:.18;transform:rotate(-14deg)}
`,
  },
  playful: {
    name: "Playful Parade",
    fonts: "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Mali:wght@400;600;700&display=swap",
    decorations: [["balloon","fill"],["confetti","fill"],["heart","fill"]],
    icons: [["confetti","fill"],["balloon","fill"],["smiley-wink","fill"],["shapes","fill"],["steps","bold"],["table","bold"],["heart","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="playful"]{--a1:#ff5b62;--a2:#7457ff;--a3:#14b8a6;--grad:linear-gradient(90deg,#ff5b62,#7457ff);--bg0:#fff9ed;--bg1:#fff;--ink:#27233f;--muted:#5d5873;--line:rgba(39,35,63,.25);--glass:#fff;--soft:#ece6ff;--sans:"Fredoka","Mali","Leelawadee UI",sans-serif;--display:"Fredoka","Mali","Leelawadee UI",sans-serif;--raster-hero:.52;--raster-rest:.06}
[data-style="playful"] .bg{background:#fff9ed}
html[data-style="playful"] body:has(.slide.active .quote) .bg::before{background:radial-gradient(circle at 2% 104%,#ffcf4a 0 5vw,transparent 5.1vw),radial-gradient(circle at 104% 96%,#14b8a6 0 8vw,transparent 8.1vw),radial-gradient(circle at 78% 6%,#7457ff 0 3vw,transparent 3.1vw)}
[data-style="playful"] .bg::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 6% 88%,#ffcf4a 0 5vw,transparent 5.1vw),radial-gradient(circle at 92% 78%,#14b8a6 0 8vw,transparent 8.1vw),radial-gradient(circle at 78% 12%,#7457ff 0 3vw,transparent 3.1vw)}
[data-style="playful"] .bg::after,[data-style="playful"] .orb,[data-style="playful"] .aurora,[data-style="playful"] .spot,[data-style="playful"] .pt,[data-style="playful"] .grain,[data-style="playful"] .vignette{display:none}
[data-style="playful"] .slide{padding:38px 50px 26px}
[data-style="playful"] .hero-grid{grid-template-columns:1.2fr .8fr;gap:38px}
[data-style="playful"] .grid-4{grid-template-columns:1fr 1.2fr .8fr 1fr}
[data-style="playful"] .slide.active [data-animate]{animation-name:playfulBounce}
[data-style="playful"] .slide.active [data-words] .w{animation-name:playfulWord}
[data-style="playful"] [data-dir] .slide.active{animation-name:playfulSlide}
@keyframes playfulBounce{from{opacity:0;transform:translateY(20px) scale(.94) rotate(-1deg)}to{opacity:1;transform:none}}
@keyframes playfulWord{from{opacity:0;transform:translateY(.5em) rotate(4deg) scale(.88);filter:none}to{opacity:1;transform:none;filter:none}}
@keyframes playfulSlide{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
[data-style="playful"] .slide::before{width:70px;height:10px;left:50px;top:18px;border-radius:20px;background:#ff5b62}
[data-style="playful"] .slide::after{font-family:var(--display);font-size:210px;color:#7457ff;-webkit-text-stroke:0;opacity:.08;transform:rotate(7deg)}
[data-style="playful"] h1,[data-style="playful"] h2,[data-style="playful"] h3{font-family:var(--display);letter-spacing:-.015em;line-height:1.04}
[data-style="playful"] .mark{border-radius:34% 66% 54% 46%;background:#ffcf4a;color:#27233f;box-shadow:5px 7px 0 #7457ff}
[data-style="playful"] .card,[data-style="playful"] .era,[data-style="playful"] .flow-step,[data-style="playful"] .mini-table{border-radius:28px 14px 30px 18px;background:#fff;border:2px solid #27233f;box-shadow:6px 7px 0 rgba(116,87,255,.28);backdrop-filter:none}
[data-style="playful"] .card:nth-child(2n){background:#fff4c9}
@media(min-width:721px){[data-style="playful"] .card:nth-child(2n){rotate:.65deg}}
[data-style="playful"] .banner{border-radius:30px 12px;background:#7457ff;border:2px solid #27233f;box-shadow:8px 8px 0 #ff5b62}
[data-style="playful"] .banner h3,[data-style="playful"] .banner p{color:#fff}
[data-style="playful"] .tag,[data-style="playful"] .pill{background:#fff;border:2px solid #27233f;color:#27233f}
[data-style="playful"] .grad,[data-style="playful"] .big-number,[data-style="playful"] .banner .num,[data-style="playful"] .quote::before{background:none;color:#ff5b62}
[data-style="playful"] .decor-1{width:150px;right:4%;top:10%;color:#7457ff;transform:rotate(8deg)}
[data-style="playful"] .decor-2{width:120px;left:4%;bottom:3%;color:#ff5b62;opacity:.55}
[data-style="playful"] .decor-3{width:70px;right:35%;bottom:7%;color:#14b8a6;transform:rotate(-9deg)}
`,
  },
  ancient: {
    name: "Ancient Relic",
    fonts: "https://fonts.googleapis.com/css2?family=Marcellus&family=Noto+Serif+Thai:wght@400;600;700&display=swap",
    decorations: [["columns","fill"],["scroll","duotone"]],
    icons: [["columns","fill"],["scroll","duotone"],["compass","duotone"],["hourglass","fill"],["path","duotone"],["table","regular"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="ancient"]{--a1:#b4762d;--a2:#21445a;--a3:#7d3028;--grad:linear-gradient(90deg,#b4762d,#b4762d);--bg0:#cbb98e;--bg1:#dbcaa1;--ink:#2e281d;--muted:#5d513c;--line:rgba(46,40,29,.45);--glass:#dbcaa1;--soft:#b8a476;--sans:"Marcellus","Noto Serif Thai","Th Sarabun New",serif;--display:"Marcellus","Noto Serif Thai","Th Sarabun New",serif;--raster-hero:.44;--raster-rest:.06;--raster-saturation:.82}
[data-style="ancient"] .bg{background:radial-gradient(circle at 45% 35%,#e0cfa5,#bca87b)}
[data-style="ancient"] .bg::after{opacity:.25;background-image:radial-gradient(#634e2f 1px,transparent 1px);background-size:31px 29px;mask-image:linear-gradient(90deg,#000,transparent 80%)}
[data-style="ancient"] .orb,[data-style="ancient"] .aurora,[data-style="ancient"] .spot,[data-style="ancient"] .pt,[data-style="ancient"] .grain,[data-style="ancient"] .vignette{display:none}
[data-style="ancient"] .slide{padding:52px 72px 34px}
[data-style="ancient"] .hero-grid{grid-template-columns:1.1fr .9fr;gap:44px}
[data-style="ancient"] .grid-4{grid-template-columns:repeat(2,1fr)}
[data-style="ancient"] .slide.active [data-animate],[data-style="ancient"] .slide.active [data-words] .w{animation-name:ancientReveal}
[data-style="ancient"] [data-dir] .slide.active{animation-name:ancientSlide}
@keyframes ancientReveal{from{opacity:0;transform:translateY(12px);clip-path:inset(-.45em -.45em 24% -.45em);filter:sepia(.8)}to{opacity:1;transform:none;clip-path:inset(-.45em);filter:none}}
@keyframes ancientSlide{from{opacity:0;filter:brightness(.72) sepia(.6)}to{filter:none}}
[data-style="ancient"] .slide::before{inset:17px;height:auto;border:8px double rgba(89,69,36,.48);background:none}
[data-style="ancient"] .slide::after{font-family:var(--display);font-size:200px;color:rgba(33,68,90,.08);-webkit-text-stroke:0}
[data-style="ancient"] h1,[data-style="ancient"] h2,[data-style="ancient"] h3{font-family:var(--display);letter-spacing:.015em;line-height:1.08}
[data-style="ancient"] .mark{border-radius:50%;background:#21445a;color:#dbcaa1;border:4px double #b4762d;box-shadow:0 6px 16px rgba(46,40,29,.28)}
[data-style="ancient"] .card,[data-style="ancient"] .era,[data-style="ancient"] .flow-step,[data-style="ancient"] .mini-table{border-radius:2px;background:#d9c79b;border:1px solid #7f6a43;box-shadow:5px 8px 14px rgba(46,40,29,.18);backdrop-filter:none}
[data-style="ancient"] .banner{border-radius:2px;background:#21445a;border:6px double #b4762d;box-shadow:none}
[data-style="ancient"] .banner h3,[data-style="ancient"] .banner p{color:#f1e2bd}
[data-style="ancient"] .tag,[data-style="ancient"] .pill{border-radius:2px;background:transparent;color:#2e281d;border:1px solid #7f6a43}
[data-style="ancient"] .grad,[data-style="ancient"] .big-number,[data-style="ancient"] .banner .num,[data-style="ancient"] .quote::before{background:none;color:#7d3028}
[data-style="ancient"] .decor-1{width:260px;right:-1%;bottom:-4%;color:#21445a;opacity:.09}
[data-style="ancient"] .decor-2{width:120px;right:20%;top:9%;color:#7d3028;opacity:.2;transform:rotate(7deg)}
`,
  },
  heritage: {
    name: "Heritage Ledger",
    fonts: "https://fonts.googleapis.com/css2?family=Old+Standard+TT:wght@400;700&family=Pridi:wght@400;600;700&display=swap",
    decorations: [["camera","regular"],["archive","fill"]],
    icons: [["archive","fill"],["clock-counter-clockwise","regular"],["camera","regular"],["books","fill"],["path","regular"],["table","regular"],["quotes","fill"],["arrow-right","regular"]],
    css: String.raw`
html[data-style="heritage"]{--a1:#7d3948;--a2:#35493f;--a3:#9a743e;--grad:linear-gradient(90deg,#7d3948,#7d3948);--bg0:#d8c7a5;--bg1:#eadfc8;--ink:#302b25;--muted:#655b4e;--line:rgba(48,43,37,.34);--glass:#eadfc8;--soft:#cbb994;--sans:"Old Standard TT","Pridi","Noto Serif Thai",serif;--display:"Old Standard TT","Pridi","Noto Serif Thai",serif;--raster-hero:.24;--raster-rest:.06;--raster-saturation:.75}
[data-style="heritage"] .bg{background:#d8c7a5}
[data-style="heritage"] .bg::before{content:"";position:absolute;inset:18px 30px;border:1px solid rgba(48,43,37,.18);box-shadow:0 0 0 18px rgba(234,223,200,.45)}
[data-style="heritage"] .bg::after{opacity:.16;background-image:linear-gradient(90deg,transparent 49%,#302b25 50%,transparent 51%);background-size:42px 100%}
[data-style="heritage"] .orb,[data-style="heritage"] .aurora,[data-style="heritage"] .spot,[data-style="heritage"] .pt,[data-style="heritage"] .grain,[data-style="heritage"] .vignette{display:none}
[data-style="heritage"] .slide{padding:46px 66px 30px}
[data-style="heritage"] .hero-grid{grid-template-columns:1.42fr .58fr}
[data-style="heritage"] .matrix{grid-template-columns:.68fr 1.32fr}
[data-style="heritage"] .slide.active [data-animate]{animation-name:heritageReveal}
[data-style="heritage"] [data-dir] .slide.active{animation-name:heritageSlide}
@keyframes heritageReveal{from{opacity:0;transform:translateY(7px);filter:sepia(.45) contrast(.9)}to{opacity:1;transform:none;filter:none}}
@keyframes heritageSlide{from{opacity:0;transform:scale(.995);filter:sepia(.4)}to{filter:none}}
[data-style="heritage"] .slide::before{top:25px;left:66px;right:66px;height:1px;background:#7d3948}
[data-style="heritage"] .slide::after{font-family:var(--display);font-size:165px;color:#35493f;-webkit-text-stroke:0;opacity:.08}
[data-style="heritage"] h1,[data-style="heritage"] h2,[data-style="heritage"] .quote{font-family:var(--display);letter-spacing:-.01em}
[data-style="heritage"] .mark{border-radius:0;background:#7d3948;color:#eadfc8;box-shadow:4px 4px 0 #9a743e}
[data-style="heritage"] .card,[data-style="heritage"] .era,[data-style="heritage"] .flow-step,[data-style="heritage"] .mini-table{border-radius:0;background:#eadfc8;border:1px solid #8f7f65;box-shadow:4px 6px 12px rgba(48,43,37,.16);backdrop-filter:none}
[data-style="heritage"] .card{border-top:7px solid #7d3948}
[data-style="heritage"] .banner{border-radius:0;background:#35493f;border:1px solid #302b25;box-shadow:6px 6px 0 #9a743e}
[data-style="heritage"] .banner h3,[data-style="heritage"] .banner p{color:#f2e7d1}
[data-style="heritage"] .tag,[data-style="heritage"] .pill{border-radius:0;background:#eadfc8;color:#302b25;border:1px solid #8f7f65}
[data-style="heritage"] .grad,[data-style="heritage"] .big-number,[data-style="heritage"] .banner .num,[data-style="heritage"] .quote::before{background:none;color:#7d3948}
[data-style="heritage"] .decor-1{width:130px;right:6%;top:10%;color:#7d3948;opacity:.2;transform:rotate(-7deg)}
[data-style="heritage"] .decor-2{width:210px;right:-2%;bottom:-3%;color:#35493f;opacity:.07}
`,
  },
  deepsea: {
    name: "Deep Sea Observatory",
    fonts: "https://fonts.googleapis.com/css2?family=Krona+One&family=Prompt:wght@400;600;700&display=swap",
    decorations: [["fish-simple","fill"],["fish","fill"],["drop","duotone"],["waves","bold"]],
    icons: [["waves","bold"],["fish","fill"],["drop","duotone"],["navigation-arrow","fill"],["path","regular"],["table","regular"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="deepsea"]{--a1:#43e6d8;--a2:#7c6cff;--a3:#b9f7ff;--grad:linear-gradient(90deg,#43e6d8,#7c6cff);--bg0:#020b1b;--bg1:#061a32;--ink:#e6fbff;--muted:#9fc4d3;--line:rgba(67,230,216,.3);--glass:#0a2742;--soft:#123653;--sans:"Krona One","Prompt","Leelawadee UI",sans-serif;--display:"Krona One","Prompt","Leelawadee UI",sans-serif;--raster-hero:.62;--raster-rest:.14}
[data-style="deepsea"] .bg{background:radial-gradient(ellipse at 50% -10%,#0b4d6d,#031429 48%,#010713 90%)}
[data-style="deepsea"] .bg::before{content:"";position:absolute;inset:-20% 0 0;background:repeating-radial-gradient(ellipse at 50% 0,rgba(67,230,216,.08) 0 2px,transparent 3px 52px);transform:perspective(700px) rotateX(58deg);transform-origin:top}
[data-style="deepsea"] .bg::after{opacity:.35;background-image:radial-gradient(circle,#43e6d8 1px,transparent 2px);background-size:83px 97px;mask-image:linear-gradient(to bottom,transparent,#000 38%,#000)}
[data-style="deepsea"] .orb,[data-style="deepsea"] .aurora,[data-style="deepsea"] .spot,[data-style="deepsea"] .pt,[data-style="deepsea"] .grain{display:none}
[data-style="deepsea"] .vignette{z-index:0;background:radial-gradient(circle at center,transparent 44%,rgba(0,4,12,.72))}
[data-style="deepsea"] .slide{padding:46px 62px 30px}
[data-style="deepsea"] .hero-grid{grid-template-columns:1.1fr .9fr;gap:38px}
[data-style="deepsea"] .grid-4{grid-template-columns:repeat(2,1fr)}
[data-style="deepsea"] .slide.active [data-animate]{animation-name:deepRise}
[data-style="deepsea"] .slide.active [data-words] .w{animation-name:deepWord}
[data-style="deepsea"] [data-dir] .slide.active{animation-name:deepSlide}
@keyframes deepRise{from{opacity:0;transform:translateY(28px) scale(.98);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes deepWord{from{opacity:0;transform:translateY(.6em);filter:blur(7px)}to{opacity:1;transform:none;filter:none}}
@keyframes deepSlide{from{opacity:0;filter:brightness(.45) saturate(.5)}to{filter:none}}
[data-style="deepsea"] .slide::before{height:1px;background:linear-gradient(90deg,transparent,#43e6d8,transparent)}
[data-style="deepsea"] .slide::after{font-family:var(--display);font-size:190px;color:rgba(67,230,216,.05);-webkit-text-stroke:1px rgba(67,230,216,.18)}
[data-style="deepsea"] h1,[data-style="deepsea"] h2{font-family:var(--display);letter-spacing:-.02em;line-height:1.08}
[data-style="deepsea"] .mark{border-radius:50%;background:#43e6d8;color:#020b1b;box-shadow:0 12px 30px rgba(0,0,0,.45)}
[data-style="deepsea"] .card,[data-style="deepsea"] .era,[data-style="deepsea"] .flow-step,[data-style="deepsea"] .mini-table{border-radius:50% 50% 18px 18px/20px 20px 18px 18px;background:#0a2742;border:1px solid #2d7484;box-shadow:0 18px 30px rgba(0,3,12,.35);backdrop-filter:none}
html[data-style="deepsea"] .mini-table tr th{padding-top:20px}
[data-style="deepsea"] .banner{border-radius:80px 18px;background:#133559;border:1px solid #43e6d8;box-shadow:0 18px 40px rgba(0,3,12,.4)}
[data-style="deepsea"] .tag,[data-style="deepsea"] .pill{background:#0a2742;color:#b9f7ff;border-color:#2d7484}
[data-style="deepsea"] .grad,[data-style="deepsea"] .big-number,[data-style="deepsea"] .banner .num,[data-style="deepsea"] .quote::before{background:none;color:#43e6d8}
[data-style="deepsea"] .decor-1{width:420px;right:1%;top:17%;color:#43e6d8;opacity:.12;transform:rotate(-5deg);filter:drop-shadow(0 18px 24px rgba(0,0,0,.45))}
[data-style="deepsea"] .decor-2{width:82px;left:39%;bottom:12%;color:#b9f7ff;opacity:.35;transform:rotate(-10deg)}
[data-style="deepsea"] .decor-3{width:110px;right:28%;bottom:5%;color:#7c6cff;opacity:.3}
[data-style="deepsea"] .decor-4{width:480px;right:-5%;bottom:-7%;color:#43e6d8;opacity:.1}
`,
  },
  forest: {
    name: "Forest Canopy",
    fonts: "https://fonts.googleapis.com/css2?family=Bree+Serif&family=Mitr:wght@400;600;700&display=swap",
    decorations: [["tree-evergreen","fill"],["tree","fill"],["leaf","duotone"]],
    icons: [["tree","fill"],["leaf","duotone"],["mountains","fill"],["sun","duotone"],["path","regular"],["table","regular"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="forest"]{--a1:#9bc53d;--a2:#1f5d42;--a3:#d2a84a;--grad:linear-gradient(90deg,#9bc53d,#1f5d42);--bg0:#102d22;--bg1:#173c2c;--ink:#f1f5d7;--muted:#c0c9a8;--line:rgba(155,197,61,.35);--glass:#1b4633;--soft:#2a5842;--sans:"Bree Serif","Mitr","Leelawadee UI",serif;--display:"Bree Serif","Mitr","Leelawadee UI",serif;--raster-hero:.5;--raster-rest:.1;--raster-saturation:.85}
[data-style="forest"] .bg{background:linear-gradient(140deg,#0d271d,#1e4c35 55%,#112f23)}
[data-style="forest"] .bg::before{content:"";position:absolute;inset:-15%;background:radial-gradient(ellipse at 10% 10%,rgba(155,197,61,.24) 0 9%,transparent 10%),radial-gradient(ellipse at 85% 18%,rgba(155,197,61,.18) 0 12%,transparent 13%),radial-gradient(ellipse at 70% 88%,rgba(210,168,74,.12) 0 11%,transparent 12%);transform:rotate(-8deg)}
[data-style="forest"] .bg::after,[data-style="forest"] .orb,[data-style="forest"] .aurora,[data-style="forest"] .spot,[data-style="forest"] .pt,[data-style="forest"] .grain{display:none}
[data-style="forest"] .vignette{background:radial-gradient(circle at 48% 40%,transparent 48%,rgba(5,18,12,.58))}
[data-style="forest"] .slide{padding:48px 66px 32px}
[data-style="forest"] .hero-grid{grid-template-columns:1.28fr .72fr;gap:50px}
[data-style="forest"] .grid-4{grid-template-columns:1.3fr .7fr 1.1fr .9fr}
[data-style="forest"] .slide.active [data-animate]{animation-name:forestGrow}
[data-style="forest"] [data-dir] .slide.active{animation-name:forestSlide}
@keyframes forestGrow{from{opacity:0;transform:translateY(18px) scaleY(.94);transform-origin:bottom;clip-path:inset(18% -.45em -.45em)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes forestSlide{from{opacity:0;filter:saturate(.4) brightness(.75)}to{filter:none}}
[data-style="forest"] .slide::before{left:0;top:0;bottom:0;width:10px;height:auto;background:#9bc53d}
[data-style="forest"] .slide::after{font-family:var(--display);font-size:210px;color:rgba(155,197,61,.06);-webkit-text-stroke:0}
[data-style="forest"] h1,[data-style="forest"] h2,[data-style="forest"] h3{font-family:var(--display);letter-spacing:-.01em;line-height:1.08}
[data-style="forest"] .mark{border-radius:4px 26px 4px 26px;background:#9bc53d;color:#102d22;box-shadow:6px 8px 0 #0a2118}
[data-style="forest"] .card,[data-style="forest"] .era,[data-style="forest"] .flow-step,[data-style="forest"] .mini-table{border-radius:4px 26px 4px 26px;background:#1b4633;border:1px solid #5f7d3e;box-shadow:7px 9px 0 rgba(6,24,16,.45);backdrop-filter:none}
[data-style="forest"] .banner{border-radius:28px 4px;background:#d2a84a;border:0;box-shadow:8px 10px 0 #0a2118}
[data-style="forest"] .banner h3,[data-style="forest"] .banner p{color:#102d22}
[data-style="forest"] .fill{background:var(--a1)}
[data-style="forest"] .tag,[data-style="forest"] .pill{background:#1b4633;color:#f1f5d7;border-color:#5f7d3e}
[data-style="forest"] .grad,[data-style="forest"] .big-number,[data-style="forest"] .banner .num,[data-style="forest"] .quote::before{background:none;color:#9bc53d}
[data-style="forest"] .decor-1{width:360px;left:-5%;bottom:-12%;color:#06140e!important;fill:#06140e;opacity:.9}
[data-style="forest"] .decor-2{width:420px;right:-8%;bottom:-14%;color:#081a12!important;fill:#081a12;opacity:.9}
[data-style="forest"] .decor-3{width:150px;right:32%;top:3%;color:#9bc53d;opacity:.2;transform:rotate(25deg)}
`,
  },
  urban: {
    name: "Urban Grid",
    fonts: "https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Prompt:wght@400;600;700&display=swap",
    decorations: [["buildings","fill"],["traffic-sign","bold"]],
    icons: [["buildings","fill"],["traffic-sign","bold"],["subway","fill"],["map-pin","bold"],["path","regular"],["table","bold"],["quotes","fill"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="urban"]{--a1:#ff5a1f;--a2:#1b1d1f;--a3:#d8ff3e;--grad:linear-gradient(90deg,#ff5a1f,#ff5a1f);--bg0:#bfc2c2;--bg1:#e2e3df;--ink:#161719;--muted:#45494b;--line:#161719;--glass:#e2e3df;--soft:#a9adad;--sans:"Oswald","Prompt","Leelawadee UI",sans-serif;--display:"Oswald","Prompt","Leelawadee UI",sans-serif;--raster-hero:.43;--raster-rest:.07;--raster-saturation:.9}
[data-style="urban"] .bg{background:#bfc2c2}
[data-style="urban"] .bg::after{opacity:.22;background-image:linear-gradient(90deg,#161719 1px,transparent 1px);background-size:64px 100%;mask-image:linear-gradient(90deg,#000,transparent 72%)}
[data-style="urban"] .orb,[data-style="urban"] .aurora,[data-style="urban"] .spot,[data-style="urban"] .pt,[data-style="urban"] .grain,[data-style="urban"] .vignette{display:none}
[data-style="urban"] .slide{padding:34px 44px 22px}
[data-style="urban"] .hero-grid{grid-template-columns:1.52fr .48fr;gap:22px}
[data-style="urban"] .grid-4{grid-template-columns:1.6fr .7fr 1fr .7fr}
[data-style="urban"] .matrix{grid-template-columns:.85fr 1.15fr}
[data-style="urban"] .slide.active [data-animate],[data-style="urban"] .slide.active [data-words] .w{animation-name:urbanShift}
[data-style="urban"] [data-dir] .slide.active{animation-name:urbanSlide}
@keyframes urbanShift{from{opacity:0;transform:translate(-18px,10px);clip-path:inset(-.45em 100% -.45em -.45em)}to{opacity:1;transform:none;clip-path:inset(-.45em)}}
@keyframes urbanSlide{from{opacity:0;transform:translateX(5%)}to{opacity:1;transform:none}}
[data-style="urban"] .slide::before{height:16px;background:repeating-linear-gradient(90deg,#161719 0 70px,#d8ff3e 70px 100px)}
[data-style="urban"] .slide::after{right:18px;bottom:-50px;font-family:var(--display);font-size:270px;color:#ff5a1f;-webkit-text-stroke:4px #161719}
[data-style="urban"] h1,[data-style="urban"] h2,[data-style="urban"] h3{font-family:var(--display);text-transform:uppercase;letter-spacing:-.035em;line-height:.98}
[data-style="urban"] .mark{border-radius:0;background:#161719;color:#d8ff3e;border:3px solid #161719;box-shadow:7px 7px 0 #ff5a1f}
[data-style="urban"] .card,[data-style="urban"] .era,[data-style="urban"] .flow-step,[data-style="urban"] .mini-table{border-radius:0;background:#e2e3df;border:3px solid #161719;box-shadow:8px 8px 0 #161719;backdrop-filter:none}
[data-style="urban"] .card:nth-child(odd){background:#d8ff3e}
[data-style="urban"] .banner{border-radius:0;background:#ff5a1f;border:4px solid #161719;box-shadow:10px 10px 0 #161719}
[data-style="urban"] .banner h3,[data-style="urban"] .banner p{color:#161719}
[data-style="urban"] .tag,[data-style="urban"] .pill{border-radius:0;background:#161719;color:#fff;border:2px solid #161719}
[data-style="urban"] .grad,[data-style="urban"] .big-number,[data-style="urban"] .banner .num,[data-style="urban"] .quote::before{background:none;color:#ff5a1f}
[data-style="urban"] .decor-1{width:360px;right:-2%;bottom:-8%;color:#161719;opacity:.12}
[data-style="urban"] .decor-2{width:105px;right:29%;top:7%;color:#d8ff3e;filter:drop-shadow(5px 5px 0 #161719);transform:rotate(6deg)}
`,
  },
  sky: {
    name: "Open Sky",
    fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@400;600;700&family=Prompt:wght@400;600;700&display=swap",
    decorations: [["cloud","fill"],["bird","fill"],["cloud-sun","duotone"]],
    icons: [["cloud-sun","duotone"],["wind","regular"],["bird","fill"],["paper-plane-tilt","fill"],["path","regular"],["table","regular"],["quotes","regular"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="sky"]{--a1:#1769e0;--a2:#f47558;--a3:#f6bf45;--grad:linear-gradient(90deg,#1769e0,#1769e0);--bg0:#dff2ff;--bg1:#f8fcff;--ink:#17304e;--muted:#4f6981;--line:rgba(23,48,78,.2);--glass:#fff;--soft:#cbe5f5;--sans:"Jost","Prompt","Leelawadee UI",sans-serif;--display:"Jost","Prompt","Leelawadee UI",sans-serif;--raster-hero:.62;--raster-rest:.1}
[data-style="sky"] .bg{background:linear-gradient(#bde6ff 0 62%,#fff2d9 100%)}
[data-style="sky"] .bg::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 18% 24%,rgba(255,255,255,.88) 0 8%,transparent 9%),radial-gradient(ellipse at 30% 27%,rgba(255,255,255,.7) 0 7%,transparent 8%),radial-gradient(ellipse at 82% 70%,rgba(255,255,255,.72) 0 10%,transparent 11%)}
[data-style="sky"] .bg::after,[data-style="sky"] .orb,[data-style="sky"] .aurora,[data-style="sky"] .spot,[data-style="sky"] .pt,[data-style="sky"] .grain,[data-style="sky"] .vignette{display:none}
[data-style="sky"] .slide{padding:38px 64px 24px}
[data-style="sky"] .hero-grid{grid-template-columns:1fr;text-align:center;max-width:1080px;margin:auto}
[data-style="sky"] .hero-grid>.grid-2{grid-template-columns:repeat(3,1fr)!important}
[data-style="sky"] .slide.active [data-animate]{animation-name:skyFloat}
[data-style="sky"] .slide.active [data-words] .w{animation-name:skyWord}
[data-style="sky"] [data-dir] .slide.active{animation-name:skySlide}
@keyframes skyFloat{from{opacity:0;transform:translateY(18px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes skyWord{from{opacity:0;transform:translateY(.4em);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes skySlide{from{opacity:0;transform:translateY(2%)}to{opacity:1;transform:none}}
[data-style="sky"] .slide::before{width:96px;height:4px;left:50%;transform:translateX(-50%);background:#1769e0;border-radius:8px}
[data-style="sky"] .slide::after{font-family:var(--display);font-size:200px;color:#1769e0;-webkit-text-stroke:0;opacity:.06}
[data-style="sky"] h1,[data-style="sky"] h2{font-family:var(--display);letter-spacing:-.025em;line-height:1.04}
[data-style="sky"] .mark{border-radius:50%;background:#fff;color:#1769e0;box-shadow:0 10px 26px rgba(23,105,224,.18)}
[data-style="sky"] .card,[data-style="sky"] .era,[data-style="sky"] .flow-step,[data-style="sky"] .mini-table{border-radius:38px 38px 16px 16px;background:#fff;border:0;box-shadow:0 14px 30px rgba(23,70,112,.14);backdrop-filter:none}
[data-style="sky"] .banner{border-radius:60px;background:#1769e0;border:0;box-shadow:0 16px 32px rgba(23,105,224,.25)}
[data-style="sky"] .banner h3,[data-style="sky"] .banner p{color:#fff}
[data-style="sky"] .tag,[data-style="sky"] .pill{background:#fff;color:#17304e;border-color:#8bbce0}
[data-style="sky"] .grad,[data-style="sky"] .big-number,[data-style="sky"] .banner .num,[data-style="sky"] .quote::before{background:none;color:#1769e0}
[data-style="sky"] .scene-decor{display:none}
[data-style="sky"] .decor-1{width:300px;left:-7%;top:16%;color:#fff!important;fill:#fff;opacity:.34;filter:drop-shadow(0 12px 22px rgba(48,113,162,.1))}
[data-style="sky"] .decor-2{width:84px;right:12%;top:12%;color:#17304e;opacity:.48;transform:rotate(-8deg)}
[data-style="sky"] .decor-3{width:190px;right:-2%;bottom:0;color:#f6bf45;opacity:.4}
@media(max-width:720px){[data-style="sky"] .hero-grid>.grid-2{grid-template-columns:1fr!important}}
`,
  },
  hightech: {
    name: "High-Tech Control",
    fonts: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Exo+2:wght@400;600;700;800&display=swap",
    decorations: [["cpu","fill"],["circuitry","bold"],["scan","regular"]],
    icons: [["cpu","fill"],["circuitry","bold"],["scan","regular"],["database","fill"],["git-branch","bold"],["table","regular"],["quotes","bold"],["arrow-right","bold"]],
    css: String.raw`
html[data-style="hightech"]{--a1:#6d39ff;--a2:#00b8a9;--a3:#ffb000;--grad:linear-gradient(90deg,#6d39ff,#00b8a9);--bg0:#edf0f5;--bg1:#fff;--ink:#111725;--muted:#566074;--line:rgba(17,23,37,.24);--glass:#fff;--soft:#dfe4ec;--sans:"Exo 2","Chakra Petch","Leelawadee UI",sans-serif;--display:"Exo 2","Chakra Petch","Leelawadee UI",sans-serif;--raster-hero:.42;--raster-rest:.07;--raster-saturation:.88}
[data-style="hightech"] .bg{background:#edf0f5}
[data-style="hightech"] .bg::before{content:"";position:absolute;right:0;top:0;width:42vw;height:100vh;background:linear-gradient(145deg,#111725,color-mix(in srgb,var(--a1) 32%,#111725));clip-path:polygon(22% 0,100% 0,100% 100%,0 100%)}
[data-style="hightech"] .bg::after{opacity:.3;background-image:linear-gradient(90deg,transparent 49%,#6d39ff 50%,transparent 51%),linear-gradient(transparent 49%,#00b8a9 50%,transparent 51%);background-size:64px 64px;mask-image:linear-gradient(90deg,transparent 55%,#000)}
[data-style="hightech"] .orb,[data-style="hightech"] .aurora,[data-style="hightech"] .spot,[data-style="hightech"] .pt,[data-style="hightech"] .grain,[data-style="hightech"] .vignette{display:none}
[data-style="hightech"] .slide{padding:38px 52px 24px}
[data-style="hightech"] .hero-grid{grid-template-columns:1fr 1fr;gap:28px}
[data-style="hightech"] .grid-4{grid-template-columns:1.5fr .85fr .85fr .8fr}
[data-style="hightech"] .matrix{grid-template-columns:.82fr 1.18fr}
[data-style="hightech"] .slide.active [data-animate],[data-style="hightech"] .slide.active [data-words] .w{animation-name:techLock}
[data-style="hightech"] [data-dir] .slide.active{animation-name:techSlide}
@keyframes techLock{from{opacity:0;transform:translateX(14px);clip-path:inset(-.45em 100% -.45em -.45em);filter:contrast(1.4)}to{opacity:1;transform:none;clip-path:inset(-.45em);filter:none}}
@keyframes techSlide{from{opacity:0;transform:scale(.985);filter:brightness(1.25)}to{opacity:1;transform:none;filter:none}}
[data-style="hightech"] .slide::before{height:5px;background:linear-gradient(90deg,#6d39ff 0 52%,#00b8a9 52% 82%,#ffb000 82%)}
[data-style="hightech"] .slide::after{font-family:var(--display);font-size:210px;color:rgba(109,57,255,.08);-webkit-text-stroke:1px rgba(109,57,255,.2)}
[data-style="hightech"] h1,[data-style="hightech"] h2{font-family:var(--display);letter-spacing:-.025em;line-height:1.02}
[data-style="hightech"] .mark{border-radius:0;background:#111725;color:#00b8a9;box-shadow:5px 5px 0 #6d39ff;clip-path:polygon(0 0,82% 0,100% 18%,100% 100%,18% 100%,0 82%)}
[data-style="hightech"] .card,[data-style="hightech"] .era,[data-style="hightech"] .flow-step,[data-style="hightech"] .mini-table{border-radius:0;background:#fff;border:1px solid #9da7b8;box-shadow:none;backdrop-filter:none;clip-path:polygon(0 0,calc(100% - 15px) 0,100% 15px,100% 100%,0 100%)}
[data-style="hightech"] .card:nth-child(2n){background:#111725;color:#fff;border-color:#6d39ff}
@media(min-width:721px){[data-style="hightech"] .content>h2,[data-style="hightech"] .content>h1{max-width:min(1150px,54vw)}}
[data-style="hightech"] .kicker,[data-style="hightech"] .kicker b,[data-style="hightech"] .footer span:last-child{color:#e6e9f2}
[data-style="hightech"] .card:nth-child(2n) p,[data-style="hightech"] .card:nth-child(2n) .stat-label{color:#c7d0e1}
[data-style="hightech"] .banner{border-radius:0;background:#6d39ff;border:0;box-shadow:9px 9px 0 #111725}
[data-style="hightech"] .banner h3,[data-style="hightech"] .banner p{color:#fff}
@keyframes techPlate{from{opacity:0;transform:translateX(14px);clip-path:polygon(0 0,0 0,0 15px,0 100%,0 100%);filter:contrast(1.4)}}
[data-style="hightech"] .slide.active :is(.card,.era,.flow-step,.mini-table)[data-animate]{animation-name:techPlate;background-image:linear-gradient(225deg,transparent 9.4px,#9da7b8 9.4px 10.6px,transparent 10.6px)}
[data-style="hightech"] .tag,[data-style="hightech"] .pill{border-radius:0;background:#fff;color:#111725;border-color:#111725}
[data-style="hightech"] .grad,[data-style="hightech"] .big-number,[data-style="hightech"] .banner .num,[data-style="hightech"] .quote::before{background:none;color:#6d39ff}
[data-style="hightech"] .decor-1{width:210px;right:5%;top:13%;color:#00b8a9;opacity:.18}
[data-style="hightech"] .decor-2{width:330px;right:-4%;bottom:-8%;color:#6d39ff;opacity:.16}
[data-style="hightech"] .decor-3{width:110px;right:32%;bottom:8%;color:#ffb000;opacity:.5}
`,
  },
  frontier: frontier,
};
