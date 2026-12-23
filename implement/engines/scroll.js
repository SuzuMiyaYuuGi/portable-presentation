/* scroll: the deck becomes one long page with a table of contents, for a file people open and read on their own. */
(()=>{
  const P=Presgen;if(P.role!=='audience')return;
  const GAP=40,WIDE=1080;
  P.css(`.pe-side{position:fixed;inset:0 auto 0 0;width:270px;z-index:60;padding:22px 0;overflow:auto;border-right:1px solid var(--line)}.pe-side strong{display:block;padding:0 18px 14px;font:700 16px/1.6 var(--sans)}
.pe-read{position:fixed;inset:0 0 auto;height:3px;z-index:61;background:var(--a1);transform-origin:left;transform:scaleX(var(--read,0))}
@media ${P.STAGE}{html[data-engine],html[data-engine] body{height:auto;min-height:100%;overflow:visible}html[data-engine]{overflow-y:auto;scroll-behavior:auto}
html[data-engine] body>.deck{position:absolute;top:0;transform-origin:0 0;transform:scale(var(--stage,1));isolation:auto}
html[data-engine] .slide{outline:1px solid var(--line)}html[data-engine] :is(#hud,.deck>.progress){display:none}}
@media (max-width:${WIDE-1}px){.pe-side{display:none}}
@media screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px){.pe-side{display:none}}`);
  const side=P.el('aside',{className:'pe-side pe-chrome'},P.el('strong',{textContent:document.title.replace(/\s+—.*$/,'')}),P.list(i=>show(i)));
  const read=P.el('div',{className:'pe-read pe-over'}),size=P.el('div');size.setAttribute('aria-hidden','true');
  document.body.append(side,read,size);
  const doc=document.documentElement;let pitch=1,top=0,quiet=0,byScroll=false,held=null,heldT;
  function layout(){
    if(P.phone){size.style.height='';deck.style.left='';return}
    const left=innerWidth>=WIDE?270:0,w=innerWidth-left,s=Math.min((w-64)/1280,(innerHeight-GAP)/720);
    pitch=720*s+GAP;top=(innerHeight-720*s)/2;
    doc.style.setProperty('--stage',s);
    deck.style.left=left+(w-1280*s)/2+'px';deck.style.top=top+'px';
    P.board(i=>({x:0,y:i*pitch/s}));
    size.style.cssText=`height:${pitch*slides.length-GAP+top*2}px`;
  }
  const at=()=>Math.max(0,Math.min(slides.length-1,Math.round(doc.scrollTop/pitch)));
  addEventListener('scroll',()=>{
    doc.style.setProperty('--read',doc.scrollTop/Math.max(1,doc.scrollHeight-innerHeight));
    if(P.phone||held!==null||performance.now()<quiet)return;
    const i=at();if(i!==cur){byScroll=true;show(i)}
  },{passive:true});
  addEventListener('scrollend',()=>{quiet=0});
  /* the core scrolls to the top when a phone layout becomes a stage: hold the slide through the change */
  const hold=()=>{held??=cur;quiet=performance.now()+700;clearTimeout(heldT);heldT=setTimeout(()=>{held=null},700);layout();if(!P.phone){doc.scrollTop=held*pitch;requestAnimationFrame(()=>{doc.scrollTop=(held??cur)*pitch})}};
  addEventListener('resize',hold);mobileMode.addEventListener('change',hold);
  layout();let first=true,set=slides[0];
  P.on(i=>{
    if(set!==slides[0]){set=slides[0];layout()}
    if(P.phone)return;
    /* two slides can share the screen, so none of them is switched off */
    slides.forEach(s=>{s.inert=false;s.removeAttribute('aria-hidden')});
    if(!byScroll){quiet=performance.now()+(first?80:900);doc.scrollTo({top:i*pitch,behavior:first||P.calm?'instant':'smooth'})}
    byScroll=first=false;
  });
})();
