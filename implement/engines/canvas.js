/* canvas: all slides lie on one large board and a camera travels between them. Zoom out to see the whole story, click a slide to go there. */
(()=>{
  const P=Presgen;if(P.role!=='audience')return;
  const GX=1280+220,GY=720+220,doc=document.documentElement;let pos=[],out=false,cam=null;
  P.css(`.pe-map{position:fixed;right:18px;bottom:18px;z-index:70;border:1px solid var(--line);border-radius:10px;opacity:0;transition:opacity .2s}.pe-map:focus-within,body.ui .pe-map,.pe-out .pe-map{opacity:1}
@media ${P.STAGE}{html[data-engine] body>.deck{left:50%;top:50%;transform-origin:0 0;isolation:auto;transform:var(--cam)}
html[data-engine] .slide{box-shadow:0 0 0 2px var(--line)}html[data-engine] .deck>.progress{display:none}
.pe-out .slide.slide{pointer-events:none!important}.pe-out .deck{cursor:zoom-in}.pe-out .slide.active{box-shadow:0 0 0 14px var(--a1)!important}}
.pe-route{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:0}
@media print{.pe-route{display:none}}
@media screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px){.pe-map,.pe-route{display:none}}`);
  const NS='http://www.w3.org/2000/svg',route=document.createElementNS(NS,'svg'),line=document.createElementNS(NS,'polyline');
  route.setAttribute('class','pe-route');route.setAttribute('width','1');route.setAttribute('height','1');route.setAttribute('aria-hidden','true');
  for(const [k,v] of Object.entries({fill:'none',stroke:'var(--a1)','stroke-width':10,'stroke-dasharray':'2 34','stroke-linecap':'round'}))line.setAttribute(k,v);
  route.append(line);deck.prepend(route);
  function layout(){
    /* a snake path keeps neighbours in the story next to each other on the board */
    const cols=Math.ceil(Math.sqrt(slides.length*1.15));
    pos=slides.map((s,i)=>{const r=Math.floor(i/cols),c=i%cols;return{x:(r%2?cols-1-c:c)*GX,y:r*GY}});
    if(!P.phone)P.board(i=>pos[i]);
    line.setAttribute('points',pos.map(p=>`${p.x+640},${p.y+360}`).join(' '));
  }
  const view=(x,y,z)=>({x,y,z}),css=v=>`scale(${v.z}) translate(${-v.x}px,${-v.y}px)`;
  function target(){
    if(!out){const p=pos[cur];return view(p.x+640,p.y+360,Math.min(innerWidth/1280,innerHeight/720))}
    const w=Math.max(...pos.map(p=>p.x))+1280,h=Math.max(...pos.map(p=>p.y))+720;
    return view(w/2,h/2,Math.min(innerWidth/(w+240),innerHeight/(h+240)));
  }
  function fly(jump){
    if(P.phone)return;
    const to=target(),from=cam;cam=to;doc.style.setProperty('--stage',to.z);doc.style.setProperty('--cam',css(to));
    deck.getAnimations().filter(a=>a.id==='cam').forEach(a=>a.cancel());
    if(jump||!from||P.calm)return;
    /* pull back in proportion to the distance, so a long jump reads as a move across the board */
    const d=Math.hypot(to.x-from.x,to.y-from.y),pull=d&&from.z===to.z?Math.max(.45,.86-d/16000):1;
    const mid=view((from.x+to.x)/2,(from.y+to.y)/2,Math.min(from.z,to.z)*pull);
    deck.animate(pull<1?[{transform:css(from),easing:'cubic-bezier(.45,0,.75,.6)'},{transform:css(mid),easing:'cubic-bezier(.25,.4,.3,1)'},{transform:css(to)}]:[{transform:css(from)},{transform:css(to)}],{duration:pull<1?Math.min(1300,820+d/12):620,easing:pull<1?'linear':'cubic-bezier(.5,0,.15,1)',id:'cam'});
  }
  const zoom=v=>{if(P.phone||v===out)return;out=v;document.body.classList.toggle('pe-out',v);if(v)hideHud();fly();mapB.setAttribute('aria-pressed',v)};
  const mapB=P.button('ดูแผนที่ทั้งหมด (G)',P.icons.map,()=>zoom(!out));
  document.body.append(P.el('div',{className:'pe-map pe-chrome'},mapB));
  addEventListener('click',e=>{
    if(!out||e.target.closest('button,dialog'))return;e.stopImmediatePropagation();
    const x=(e.clientX-innerWidth/2)/cam.z+cam.x,y=(e.clientY-innerHeight/2)/cam.z+cam.y,i=pos.findIndex(p=>x>=p.x&&x<=p.x+1280&&y>=p.y&&y<=p.y+720);
    if(i<0)return;out=false;document.body.classList.remove('pe-out');mapB.setAttribute('aria-pressed','false');i===cur?fly():show(i);
  },true);
  P.keys({g:()=>zoom(!out),Escape:()=>out?zoom(false):false,Enter:()=>out?zoom(false):false});
  addEventListener('resize',()=>{if(!P.phone)layout();fly(true)});
  /* a flight must not carry its transform into the phone layout */
  mobileMode.addEventListener('change',()=>{deck.getAnimations().forEach(a=>a.id==='cam'&&a.cancel());out=false;document.body.classList.remove('pe-out');mapB.setAttribute('aria-pressed','false')});
  layout();let set=slides[0],last=-1;
  P.on(i=>{if(set!==slides[0]){set=slides[0];layout()}if(i!==last){last=i;fly(cam===null)}});
})();
