/* presenter: a second window for the speaker with the current slide, the next one, notes and a timer. Add-on: works with any view engine.
   Notes: <template data-notes>…</template> inside a slide. The audience never sees them. */
(()=>{
  const P=Presgen,{el,button,icons}=P;
  if(P.role==='audience'){
    let win=null,token;
    /* the token lets a reloaded deck find its speaker window again */
    try{token=sessionStorage.presgenLink||=crypto.randomUUID?.()||String(Math.random())}catch{token=String(Math.random())}
    const black=el('div',{className:'pe-black pe-over',hidden:true}),dot=el('div',{className:'pe-dot pe-over',hidden:true});
    P.css(`.pe-black{position:fixed;inset:0;z-index:200;background:#000}.pe-dot{position:fixed;z-index:190;width:22px;height:22px;margin:-11px;border-radius:50%;background:#ff2d2d;box-shadow:0 0 18px 6px rgba(255,45,45,.55);pointer-events:none}.pe-black[hidden],.pe-dot[hidden]{display:none}`);
    document.body.append(black,dot);
    const say=m=>win&&!win.closed&&win.postMessage({presgen:1,...m},'*');
    const state=()=>say({at:cur,black:!black.hidden,lang:P.lang,hidden:slides[cur]?.querySelectorAll('.step-hidden').length||0});
    const open=()=>{const u=new URL(location.href);u.searchParams.set('role','presenter');u.searchParams.set('link',token);win=window.open(u,'presgen-presenter','width=1180,height=760');if(!win)document.getElementById('sr-status').textContent='เบราว์เซอร์บล็อกหน้าต่างผู้นำเสนอ'};
    const curtain=v=>{black.hidden=v===undefined?!black.hidden:!v;state()};
    addEventListener('message',e=>{
      if(!e.data?.presgen||e.data.token!==token)return;const m=e.data;win=e.source;
      if(m.hello)state();else if(m.go==='next')next();else if(m.go==='prev')prev();else if(Number.isInteger(m.go))show(m.go);
      if(m.black)curtain();
      if('laser' in m){const r=slides[cur].getBoundingClientRect();dot.hidden=!m.laser;if(m.laser){dot.style.left=r.left+m.laser.x*r.width+'px';dot.style.top=r.top+m.laser.y*r.height+'px'}}
      state();
    });
    P.keys({p:open,b:()=>curtain(),Escape:()=>black.hidden?false:curtain(false)});
    P.on(()=>{if(win){dot.hidden=true;state()}});
    document.getElementById('hud').insertBefore(button('หน้าต่างผู้นำเสนอ (P)',icons.screen,open),document.getElementById('preferences'));
    const bar=document.querySelector('.pe-bar');if(bar)bar.append(button('หน้าต่างผู้นำเสนอ (P)',icons.screen,open,'pe-wide'));
    return;
  }
  if(P.role!=='presenter')return;
  /* speaker window: the same deck, staged as current + next */
  P.css(`html[data-engine] body{background:#12151b!important}html[data-engine] body>:not(.deck,.pe-desk,dialog,script,style){display:none!important}html[data-engine] :is(#hud,.bg){display:none!important}.pe-desk :focus-visible{outline-color:#8ab4ff}
.pe-desk{position:fixed;inset:0;z-index:80;pointer-events:none;font:400 17px/1.7 var(--sans);color:#f2f4f8}.pe-desk>*{position:absolute;pointer-events:auto}
.pe-lab{font:600 14px/1.4 var(--sans);color:#aeb8c8}.pe-notes{overflow:auto;padding-right:10px;font-size:var(--nz,20px);line-height:1.75}.pe-desk .pe-notes *{color:#f2f4f8!important;font-size:inherit!important}.pe-notes p{margin:0 0 .7em}
.pe-foot{left:0;right:0;bottom:0;height:64px;display:flex;align-items:center;gap:8px;padding:0 20px;background:#1a1f28}.pe-foot .gap{flex:1}@media(max-width:819px){.pe-foot{overflow-x:auto;padding:0 8px}.pe-foot>*{flex:none}.pe-time{font-size:22px;padding:0 6px}}.pe-time{font:700 28px/1 var(--sans);font-variant-numeric:tabular-nums;padding:0 14px}.pe-foot [aria-pressed=true]{background:#ff2d2d;color:#fff}
.pe-hit{cursor:crosshair}.pe-end{display:grid;place-items:center;border:1px dashed #465063;color:#aeb8c8}
@media ${P.STAGE}{html[data-engine] body>.deck{left:0;top:0;transform:none;isolation:auto}html[data-engine] .slide.slide{transform-origin:0 0!important}html[data-board][data-board] .deck.deck .slide.slide:not([data-pv]){visibility:hidden!important}}`);
  const token=P.query.get('link'),link=m=>opener?.postMessage({presgen:1,token,...m},'*');let heard=0;
  const notes=el('div',{className:'pe-notes',tabIndex:0}),lab1=el('div',{className:'pe-lab'}),lab2=el('div',{className:'pe-lab',textContent:'ถัดไป'}),lab3=el('div',{className:'pe-lab',textContent:'โน้ต'}),end=el('div',{className:'pe-end',textContent:'จบสไลด์'}),hit=el('div',{className:'pe-hit'}),time=el('span',{className:'pe-time',textContent:'00:00'}),clock=el('span',{className:'pe-lab'});
  let laser=false,nz=20,from=Date.now(),held=0,run=true;
  const size=d=>{nz=Math.max(14,Math.min(40,nz+d));notes.style.setProperty('--nz',nz+'px')};
  const lb2=button('เลเซอร์ (L)','เลเซอร์',()=>beam(!laser)),bb=button('จอดำ (B)','จอดำ',()=>link({black:1})),pb=button('หยุดหรือเดินเวลา (T)','หยุดเวลา',()=>tick());
  const beam=v=>{laser=v;lb2.setAttribute('aria-pressed',v);if(!v)link({laser:null})};
  const tick=()=>{run?held=Date.now()-from:from=Date.now()-held;run=!run;pb.textContent=run?'หยุดเวลา':'เดินเวลาต่อ'};
  const foot=el('div',{className:'pe-foot'},button('ก่อนหน้า',icons.prev,()=>link({go:'prev'})),button('ถัดไป',icons.next,()=>link({go:'next'})),time,pb,button('เริ่มจับเวลาใหม่','เริ่มใหม่',()=>{from=Date.now();held=0}),el('span',{className:'gap'}),clock,lb2,bb,button('ตัวอักษรเล็กลง','ก−',()=>size(-2)),button('ตัวอักษรใหญ่ขึ้น','ก+',()=>size(2)));
  document.body.append(el('div',{className:'pe-desk'},lab1,hit,lab2,end,lab3,notes,foot));
  setInterval(()=>{const s=Math.floor((run?Date.now()-from:held)/1000);time.textContent=[s/3600|0,(s/60|0)%60,s%60].filter((v,i)=>i||v).map(v=>String(v).padStart(2,'0')).join(':');clock.textContent=new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'})},500);
  const box=(n,x,y,w,h)=>Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px',height:h?h+'px':''});
  function layout(){
    /* a narrow window stacks: current slide, then next and notes side by side below */
    const W=innerWidth,H=innerHeight-64,m=20,thin=W<820,w1=thin?Math.min(W-2*m,(H*.5)*16/9):Math.min(W*.62,(H-70)*16/9),h1=w1*9/16,x2=thin?m:m+w1+24,w2=thin?Math.min(180,W*.4):W-x2-m,h2=w2*9/16,y2=thin?m+26+h1+34:m+26;
    P.board(i=>i===cur+1?{x:x2,y:y2,s:w2/1280}:{x:m,y:m+26,s:w1/1280});
    slides.forEach((s,i)=>s.toggleAttribute('data-pv',i===cur||i===cur+1));
    box(lab1,m,m-4,w1);box(hit,m,m+26,w1,h1);box(lab2,x2,y2-30,w2);box(end,x2,y2,w2,h2);end.style.display=cur+1<slides.length?'none':'';
    const nx=thin?m+w2+20:x2,ny=thin?y2-30:y2+h2+16,nw=thin?W-nx-m:w2;box(lab3,nx,ny,nw);box(notes,nx,ny+28,nw,Math.max(60,H-ny-44));
  }
  hit.onpointermove=e=>{if(!laser)return;const r=hit.getBoundingClientRect();link({laser:{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}})};
  hit.onpointerleave=()=>laser&&link({laser:null});
  addEventListener('message',e=>{
    if(e.source!==opener||!e.data?.presgen)return;const m=e.data;heard=Date.now();
    if(m.lang&&m.lang!==P.lang)P.setLang(m.lang,m.at);
    if(Number.isInteger(m.at)&&m.at!==cur)show(m.at);
    if('hidden' in m)lab1.textContent=`หน้า ${cur+1} จาก ${slides.length}`+(m.hidden?` · เหลืออีก ${m.hidden} ขั้นในหน้านี้`:'');
    if('black' in m)bb.setAttribute('aria-pressed',m.black);
  });
  const go=d=>()=>link({go:d});
  P.keys({ArrowRight:go('next'),PageDown:go('next'),' ':go('next'),ArrowLeft:go('prev'),PageUp:go('prev'),Home:go(0),End:()=>link({go:slides.length-1}),b:()=>link({black:1}),l:()=>beam(!laser),t:tick,f:()=>toggleFS(),g:()=>{}});
  addEventListener('resize',layout);
  P.on(()=>{layout();const n=slides[cur].querySelector('template[data-notes]');notes.replaceChildren(n?n.content.cloneNode(true):el('p',{className:'pe-lab',textContent:'หน้านี้ไม่มีโน้ต'}));notes.scrollTop=0});
  /* keep the link alive: the deck may be reloaded while this window stays open */
  if(opener){link({hello:1});setInterval(()=>{link({hello:1});if(heard&&Date.now()-heard>5000)lab1.textContent='ขาดการเชื่อมต่อกับเด็คหลัก'},1500)}else lab1.textContent='เปิดหน้าต่างนี้จากเด็คหลักด้วยปุ่ม P';
})();
