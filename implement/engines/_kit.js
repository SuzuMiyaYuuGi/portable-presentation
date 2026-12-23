/* Shared by every engine. Runs after the core script of a deck and uses its globals:
   slides, cur, show, next, prev, slideTitle, toggleOv, toggleFS, mobileMode, stageMode, reduceMotion, deck, hud.
   An engine only changes how the slides are staged and navigated. It never edits slide markup or theme CSS. */
const Presgen=(()=>{
  const root=document.documentElement,all=[...slides],subs=[],q=new URLSearchParams(location.search);
  const css=t=>{const s=document.createElement('style');s.textContent=t;document.head.append(s)};
  const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
  const button=(label,icon,run,cls='')=>{const b=el('button',{type:'button',className:'pe-b '+cls,title:label});b.setAttribute('aria-label',label);b.innerHTML=icon;b.onclick=e=>{e.stopPropagation();run(e);if(e.detail)b.blur()}; /* after a mouse click the letter keys go back to the deck */
   return b};
  const svg=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const icons={prev:svg('<path d="M15 5l-7 7 7 7"/>'),next:svg('<path d="M9 5l7 7-7 7"/>'),list:svg('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'),full:svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),print:svg('<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>'),map:svg('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),pause:svg('<path d="M8 5v14M16 5v14"/>'),play:svg('<path d="M7 4l12 8-12 8z"/>'),screen:svg('<path d="M3 5h18v11H3zM8 20h8M12 16v4"/>'),focus:svg('<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3"/>')};
  /* chrome takes its colours from the theme, so it belongs to whatever deck it lands on */
  css(`.pe-b{display:inline-grid;grid-auto-flow:column;gap:8px;place-items:center;min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:8px;background:none;color:inherit;font:600 15px/1 var(--sans);cursor:pointer}
.pe-b:hover{background:color-mix(in srgb,currentColor 12%,transparent)}.pe-b:disabled{opacity:.38;cursor:default}
.pe-b:focus-visible,.pe-list button:focus-visible{outline:3px solid var(--a1);outline-offset:2px;box-shadow:0 0 0 2px var(--bg0)}
.pe-chrome{background:var(--bg1);color:var(--ink);font-family:var(--sans)}
.pe-list button{min-height:44px;align-items:center;display:grid;grid-template-columns:2.4em 1fr;gap:8px;width:100%;padding:9px 12px;border:0;border-left:3px solid transparent;background:none;color:inherit;font:500 15px/1.5 var(--sans);text-align:left;cursor:pointer}
.pe-list button:hover{background:color-mix(in srgb,currentColor 9%,transparent)}.pe-list button[aria-current]{border-left-color:var(--a1);font-weight:700;background:color-mix(in srgb,currentColor 7%,transparent)}
.pe-list b{font-variant-numeric:tabular-nums;opacity:.72}
.slide[data-off]{display:none!important}
@media print{.pe-chrome,.pe-over{display:none!important}}`);

  /* ---- languages: a bilingual deck repeats its slides, in the same order, as <section class="slide" lang="en"> ---- */
  const home=(root.lang||'th').split('-')[0],langOf=s=>(s.getAttribute('lang')||home).split('-')[0],langs=[...new Set(all.map(langOf))];
  let lang=langs[0];
  function setLang(l,at=cur){
    lang=l;root.lang=l;
    all.forEach(s=>{s.toggleAttribute('data-off',langOf(s)!==l);s.classList.remove('active','leaving')});
    slides.splice(0,slides.length,...all.filter(s=>langOf(s)===l));
    slides.forEach((s,i)=>s.dataset.n=String(i+1).padStart(2,'0'));
    const grid=document.getElementById('ovgrid');grid.replaceChildren(...slides.map((s,i)=>{const b=el('button',{type:'button',className:'ov-item'},el('b',{textContent:s.dataset.n}),el('span',{textContent:slideTitle(s)}));b.onclick=()=>{show(i);toggleOv(false)};return b}));
    cur=-1;show(Math.min(Math.max(0,at),slides.length-1));
    /* this set was hidden when the core measured it */
    document.fonts.ready.then(()=>{adaptMobileCompoundWrap();if(!mobileMode.matches)fitAll()});
  }

  /* ---- change events: core writes #cnt on every slide change, by key, touch, hash or phone scroll ---- */
  const emit=()=>subs.forEach(f=>f(cur));
  new MutationObserver(emit).observe(cnt,{childList:true,characterData:true,subtree:true});

  /* ---- stage: reserve room for chrome at the window edges ---- */
  let room={top:0,right:0,bottom:0,left:0};
  function fit(){
    const w=innerWidth-room.left-room.right,h=innerHeight-room.top-room.bottom;
    root.style.setProperty('--stage',Math.min(w/1280,h/720));
    root.style.setProperty('--cx',room.left+w/2+'px');root.style.setProperty('--cy',room.top+h/2+'px');
  }
  const STAGE='screen and (min-width:721px) and (orientation:landscape), screen and (min-width:1200px)';
  css(`@media ${STAGE}{html[data-engine] body>.deck{left:var(--cx,50%);top:var(--cy,50%)}}`);
  addEventListener('resize',fit);

  /* ---- board: every slide visible at once, each at its own place. translate/scale leave the theme's transforms alone ---- */
  function board(place){
    root.dataset.board='';
    if(!board.on){board.on=true;css(`@media ${STAGE}{
:where(html[data-board]) .slide{background:var(--slide-bg,var(--bg0))}
html[data-board][data-board] .deck.deck .slide.slide{visibility:visible!important;opacity:1!important;transform:none!important;animation:none!important;transition:none!important;translate:var(--bx,0) var(--by,0);scale:var(--bs,1)}
html[data-board] .slide:not(.active) .fill{transform:scaleX(1)!important}html[data-board] .slide:not(.active) .timeline::before{transform:none!important}
html[data-board] .slide:not(.active) .step-hidden{opacity:1!important;transform:none!important}
html[data-board] .slide.seen [data-animate],html[data-board] .slide.seen [data-words] .w{animation:none!important}
html[data-board] .deck>.bg,html[data-board] .deck>:is(.vignette,.grain,.progress){display:none}}`);
      /* an entrance plays once: the audience has already seen the slide from the board */
      let was;subs.push(()=>{if(was&&was!==slides[cur])was.classList.add('seen');was=slides[cur]});}
    slides.forEach((s,i)=>{const p=place(i,s);s.style.setProperty('--bx',p.x+'px');s.style.setProperty('--by',p.y+'px');s.style.setProperty('--bs',p.s??1)});
  }

  function list(run){
    const box=el('nav',{className:'pe-list'});box.setAttribute('aria-label','สารบัญ');
    const fill=()=>{box.replaceChildren(...slides.map((s,i)=>{const b=el('button',{type:'button'},el('b',{textContent:s.dataset.n}),el('span',{textContent:slideTitle(s)}));b.onclick=()=>run(i);return b}));mark()};
    const mark=()=>[...box.children].forEach((b,i)=>i===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
    let n=slides[0];subs.push(()=>{if(n!==slides[0]){n=slides[0];fill()}else mark()});fill();return box;
  }
  /* keys an engine adds. Typing, open dialogs and controls that own the key come first. */
  const keys=map=>addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||panelOpen()||document.querySelector('dialog[open]')||!lb.hidden||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
    /* a focused control keeps its keys, as in the core */
    if(e.key.length===1||e.key==='Enter'){if(!letterKeys.checked&&/[a-z]/i.test(e.key))return;if(e.target.closest?.('button,a,[role=button],[role=tab],.flip,.hotspot,.rail,.ba'))return}
    const run=map[e.key.length===1?e.key.toLowerCase():e.key];if(run&&run(e)!==false){e.preventDefault();e.stopImmediatePropagation()}
  },true);

  if(langs.length>1)setLang(langs.includes(q.get('lang'))?q.get('lang'):lang,(parseInt(location.hash.slice(1))||1)-1);
  fit();
  return {css,el,button,icons,langs,get lang(){return lang},setLang,on:f=>{subs.push(f);f(cur)},fit,reserve:r=>{Object.assign(room,r);fit()},room,board,list,keys,STAGE,query:q,
    role:q.get('role')||'audience',get phone(){return mobileMode.matches},get calm(){return reduceMotion.matches||root.dataset.motion==='light'||root.hasAttribute('data-static')}};
})();
