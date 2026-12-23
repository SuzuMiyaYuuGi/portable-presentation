// The stage, keys, touch, overview and focus ownership belong to the v2 engine.
// This optional index exists only alongside the HUD, never under resting content.
(() => {
  const stage = document.querySelector('.deck');
  const pages = [...stage.querySelectorAll('.slide')];
  const nav = document.createElement('nav');
  nav.className = 'fr-side';
  nav.lang = 'th';
  nav.setAttribute('aria-label','เลือกหน้าสไลด์');
  const links = pages.map((slide,i) => {
    const number = String(i+1).padStart(2,'0');
    const page = slide.querySelector('.fr-page');
    if(page) page.textContent = number+' / '+String(pages.length).padStart(2,'0');
    const label = slide.dataset.frLabel || slide.querySelector('h1,h2,.quote')?.textContent.trim() || number;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label','เปิดหน้าที่ '+(i+1)+' '+label);
    const n = document.createElement('b');
    n.textContent = number;
    const title = document.createElement('span');
    title.textContent = label;
    button.append(n,title);
    button.addEventListener('click', () => {
      button.blur();
      document.body.classList.remove('ui');
      if(!slide.classList.contains('active')) location.hash=String(i+1);
    });
    nav.append(button);
    return button;
  });
  document.body.append(nav);
  const sync = () => {
    const i = pages.findIndex(s=>s.classList.contains('active'));
    links.forEach((el,k)=>k===i ? el.setAttribute('aria-current','page') : el.removeAttribute('aria-current'));
    if(i>=0 && nav.scrollHeight>nav.clientHeight) nav.scrollTop = links[i].offsetTop - nav.clientHeight/2;
  };
  const observer = new MutationObserver(sync);
  pages.forEach(s=>observer.observe(s,{attributes:true,attributeFilter:['class']}));
  sync();
  nav.addEventListener('keydown', e => {
    if(e.key==='Escape') {
      document.activeElement.blur();
      document.body.classList.remove('ui');
    }
  });
  // Narrow screens turn each risk row into its own labelled entry.
  const compact = matchMedia('screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px)');
  const reflowTables = () => stage.querySelectorAll('.fr-table').forEach(t=>{
    if(!t.tHead) return;
    const labels = [...t.tHead.rows[0].cells].map(c => c.textContent.trim());
    t.tHead.hidden = compact.matches;
    for(const row of t.tBodies[0].rows) [...row.cells].forEach((c,k)=>{
      if(compact.matches) c.setAttribute('aria-label',labels[k]+' '+c.textContent.trim());
      else c.removeAttribute('aria-label');
    });
  });
  reflowTables();
  compact.addEventListener('change',reflowTables);
  // A cover can be reused for a short identifier or a Thai topic. Keep longer
  // names in the copy column without shrinking the entire slide.
  const titles = [...stage.querySelectorAll('.fr-title h1')];
  const fitTitle = () => titles.forEach(el=>{
    el.style.removeProperty('font-size');
    el.style.removeProperty('white-space');
    if(/[ก-๛]/.test(el.textContent)) el.lang='th';
    const limit=el.parentElement.clientWidth;
    if(!limit) return;
    const actual=el.scrollWidth;
    if(actual <= limit + 2) return;
    const desired = parseFloat(getComputedStyle(el).fontSize)*limit/actual;
    const floor = compact.matches ? 30 : 52;
    if(desired < floor) el.style.whiteSpace='normal';
    el.style.fontSize=Math.max(floor,Math.floor(desired))+'px';
  });
  document.fonts.ready.then(fitTitle);
  let resizeFrame;
  window.addEventListener('resize',()=>{
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(fitTitle);
  });
  // Reading the deck never requires a hover. Motion here is optional and finite.
  const spec = stage.querySelector('.fr-specimen');
  if(!spec) return;
  const motion = matchMedia('(prefers-reduced-motion:no-preference) and (pointer:fine) and (orientation:landscape) and (min-width:721px)');
  let frame;
  const reset = () => {
    cancelAnimationFrame(frame);
    spec.style.removeProperty('--jx');
    spec.style.removeProperty('--jy');
  };
  spec.addEventListener('pointermove', e => {
    if(!motion.matches || document.hidden || document.documentElement.dataset.motion==='light') return;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const rect=spec.getBoundingClientRect();
      spec.style.setProperty('--jx',(((e.clientX-rect.left)/rect.width-.5)*12).toFixed(2)+'px');
      spec.style.setProperty('--jy',(((e.clientY-rect.top)/rect.height-.5)*9).toFixed(2)+'px');
    });
  }, {passive:true});
  spec.addEventListener('pointerleave', reset);
  motion.addEventListener('change',reset);
  document.addEventListener('visibilitychange',reset);
})();
// Stagger by semantic group. Entries remain movable between files and views.
(() => {
  const ui = document.querySelector('.deck');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const numberChildren = (parent, selector) => parent.querySelectorAll(selector).forEach((e,i)=>e.style.setProperty('--row',i));
  numberChildren(document,'.fr-side button');
  const ov = document.querySelector('.ov-grid');
  if(ov) numberChildren(ov,'.ov-item');
  ui.querySelectorAll('.slide').forEach(page=>{
    numberChildren(page,'.bar,.fr-facts>div,tbody tr,.fr-team b,.fr-timeline li');
    const title = page.querySelector('.fr-story h2');
    if(title?.querySelector('br')){
      const lines = [document.createElement('span')];
      for(const el of [...title.childNodes]){
        if(el.nodeName==='BR')lines.push(document.createElement('span'));
        else lines.at(-1).append(el);
      }
      lines.forEach(el=>el.className='fr-line');
      title.replaceChildren(...lines);
    }
    const btn = page.querySelector('.fr-repeat');
    const scope = page.querySelector('.fr-tuner');
    if(btn && scope){
      const scanLabel=btn.textContent;
      btn.addEventListener('click',()=>{
        if(reduce.matches){
          btn.textContent='พบสัญญาณแล้ว';
          btn.setAttribute('aria-live','polite');
          clearTimeout(btn.resetTimer);btn.resetTimer=setTimeout(()=>btn.textContent=scanLabel,1200);
          return;
        }

        // CSS animations with no forwards fill are released after playback.
        scope.classList.remove('fr-searching');
        void scope.offsetWidth;
        scope.classList.add('fr-searching');

      });
    }
    const tabs = page.querySelector('.tabs');
    if(tabs){
      tabs.addEventListener('click',()=>page.dataset.picked='1',true);
      tabs.addEventListener('keydown',e=>{
        if(e.key.startsWith('Arrow'))page.dataset.picked='1';
      },true);
      new MutationObserver(()=>{if(!page.classList.contains('active'))delete page.dataset.picked}).observe(page,{attributeFilter:['class']});
    }
  });
})();
// Navigation references live layouts, so a moved or repeated page keeps its own picture.
(() => {
  const images = {cover:'peak',opening:'horizon',mission:'pass',sector:'basin',atlas:'basin',vehicle:'crawler',supply:'core',crew:'cabin',profile:'mina',skill:'mina',clock:'pass',risk:'horizon',choice:'basin',field:'pass',repair:'core',signal:'cabin',voice:'anon',closing:'night'};
  const grid = document.getElementById('ovgrid');
  if(!grid) return;
  const cards = [...grid.children];
  const rail = [...document.querySelectorAll('.fr-side button')];
  document.querySelectorAll('.deck .slide').forEach((slide,i)=>{
    const lay = Object.keys(images).find(x=>slide.classList.contains('fr-'+x));
    const card = cards[i];
    if (!card||!lay) return;
    for (const button of [card,rail[i]]) {
      if(!button)continue;
      button.style.setProperty('--fr-thumb','var(--fr-'+images[lay]+')');
      if(['mina','anon'].includes(images[lay]))button.style.setProperty('--fr-eye','50% 13%');
    }
    const label=slide.dataset.frLabel;
    if(label)card.querySelector('span').textContent=label;
  });
  grid.addEventListener('keydown',event=>{
    const i=cards.indexOf(event.target.closest('button'));
    if(i<0)return;
    const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const moves={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns,Home:-i,End:cards.length-i-1};
    if(event.key==='Tab'){
      if((i===0&&event.shiftKey)||(i===cards.length-1&&!event.shiftKey)){
        event.preventDefault();
        cards[event.shiftKey?cards.length-1:0].focus();
      }
    }else if(Object.hasOwn(moves,event.key)){
      event.preventDefault();
      cards[Math.max(0,Math.min(i+moves[event.key],cards.length-1))].focus();
    }
  });
})();
// Freeze the width at the final reading. The numeral tape is a CSS pseudo-element,
// so neither assistive technology nor the layout engine receives a new number each frame.
(() => {
  for (const source of document.querySelectorAll('.fr-value strong[data-count],.fr-fraction strong[data-count]')) {
    const value=source.dataset.count;
    if(!/^\d{1,3}$/.test(value))continue;
    const reading=source.cloneNode(false);
    const n=Number(value);
    reading.removeAttribute('data-count');
    reading.textContent=value;
    if(n>0)reading.dataset.drum=[0,.22,.48,.73,.9,1].map(t=>Math.round(n*t)).join('\n');
    source.replaceWith(reading);
  }
})();
