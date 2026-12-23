// Runtime for styles with a playable scene. It holds no look: a style passes its drawing and gets clean behaviour back.
// Use: script: liveJs + String.raw`live.scene(".gw-1", {...})`. Everything rests when its slide is off screen, in light motion,
// in reduced motion and in the static view; controls work by mouse, touch and keyboard, and never turn the page.
export const liveJs = String.raw`
const live=(()=>{
  const root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)');
  const still=()=>rm.matches||root.dataset.motion==='light'||root.hasAttribute('data-static');
  const phone=matchMedia('screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px)');
  const scenes=[];
  const seen=new Set(),io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?seen.add(e.target):seen.delete(e.target);sync()});
  const on=s=>seen.has(s.el)&&(phone.matches||s.slide.classList.contains('active')||root.dataset.engine?.startsWith('scroll'));
  let raf=0,last=0;
  function tick(now){
    raf=0;const dt=Math.max(0,Math.min(50,now-last));last=now;let more=false;
    for(const s of scenes)if(s.on&&s.frame&&!still()){s.t+=dt/1000;s.frame(s.el,s.t,dt/1000);more=true}
    if(more&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function sync(){
    for(const s of scenes){
      const was=s.on;s.on=on(s);
      if(s.on&&!was){s.t=0;s.enter?.(s.el);if(s.frame&&!still())s.frame(s.el,0,0)}
      if(!s.on&&was)s.leave?.(s.el);
      const rests=still()||!s.on;if(s.frame&&rests&&!s.rested)s.frame(s.el,s.rest,0);s.rested=rests;   /* a finished picture for light motion, print and overview */
    }
    if(!raf&&!document.hidden&&!still()&&scenes.some(s=>s.on&&s.frame)){last=performance.now();raf=requestAnimationFrame(tick)}
  }
  const mo=new MutationObserver(sync);
  mo.observe(root,{attributes:true,attributeFilter:['data-motion','data-static','data-engine']});
  document.querySelectorAll('.slide').forEach(s=>mo.observe(s,{attributes:true,attributeFilter:['class']}));
  rm.addEventListener('change',sync);phone.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  /* scene(selector or element,{enter,leave,frame(el,seconds,dt),rest}): rest = the time that shows the finished picture */
  function scene(sel,o){for(const el of typeof sel==='string'?document.querySelectorAll(sel):[sel]){
    const s={el,slide:el.closest('.slide'),t:0,rest:o.rest??4,on:false,...o};scenes.push(s);io.observe(el)}sync()}
  /* canvas(selector,draw(ctx,w,h,seconds,pointer,dt),{rest,fit}): sharp on any screen; pointer = {x,y,on} in css px.
     fit:true = the scene is drawn in 1280x720 stage px and scaled into its box, so a phone shows the whole picture */
  function canvas(sel,draw,o={}){for(const c of document.querySelectorAll(sel)){
    const x=c.getContext('2d'),p={x:0,y:0,on:false};let w=0,h=0,t=o.rest??4;
    const paint=(sec,dt)=>{if(!w||!h)return;t=sec;x.setTransform(c.width/w,0,0,c.height/h,0,0);x.clearRect(0,0,w,h);draw(x,w,h,sec,p,dt)};
    new ResizeObserver(()=>{w=c.clientWidth;h=c.clientHeight;const k=Math.min(2,devicePixelRatio*Math.max(1,c.getBoundingClientRect().width/(w||1)));c.width=Math.round(w*k);c.height=Math.round(h*k);if(o.fit&&w&&h){w=1280;h=720}paint(t,0)}).observe(c);
    const at=e=>{const r=c.getBoundingClientRect();if(!r.width||!r.height||!w)return;p.x=(e.clientX-r.left)*w/r.width;p.y=(e.clientY-r.top)*h/r.height;p.on=true;if(still())paint(o.rest??4,0)};
    c.addEventListener('pointermove',at);c.addEventListener('pointerdown',at);c.addEventListener('pointerleave',()=>{p.on=false;if(still())paint(o.rest??4,0)});
    scene(c,{rest:o.rest,enter:o.enter,leave:o.leave,frame:(_,sec,dt)=>paint(sec,dt)});c.redraw=()=>paint(t,0)}}
  /* keep(el): presses, drags, swipes and arrow keys inside el stay there */
  function keep(el){el.dataset.noHud='';el.style.touchAction='pan-y';
    for(const n of ['touchstart','touchend'])el.addEventListener(n,e=>e.stopPropagation(),{passive:true});
    el.addEventListener('keydown',e=>{if(/^(Arrow|Home|End| |Enter)/.test(e.key))e.stopPropagation()})}
  /* drag(el,{label,min,max,step,value,text(v),axis:'x'|'y'|'turn',track,input(v)}): el becomes an accessible slider.
     axis x/y reads the pointer against track (default: el's parent); turn reads the angle around el's centre */
  function drag(el,o){
    if(typeof el==='string')el=document.querySelector(el);
    const {min=0,max=100,step=1,axis='x',text=v=>String(v)}=o;let v;
    keep(el);if(axis!=='x')el.style.touchAction='none';el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',o.label);el.setAttribute('aria-valuemin',min);el.setAttribute('aria-valuemax',max);if(axis==='y')el.setAttribute('aria-orientation','vertical');
    const set=(n,quiet)=>{if(!Number.isFinite(n))return;n=Math.min(max,Math.max(min,min+Math.round((n-min)/step)*step));n=+n.toFixed(4);if(n===v)return;v=n;el.setAttribute('aria-valuenow',v);el.setAttribute('aria-valuetext',text(v));o.input(v,!!quiet)};
    const read=e=>{const r=(axis==='turn'?el:o.track??el.parentElement).getBoundingClientRect();
      if(axis==='turn'){const a=(Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI+360)%360,s=o.from??225,n=o.sweep??270;let q=(a-s+360)%360;if(q>n)q=q>n+(360-n)/2?0:n;return min+q/n*(max-min)}
      const q=axis==='x'?(e.clientX-r.left)/r.width:1-(e.clientY-r.top)/r.height;return min+q*(max-min)};
    let down=false;const hit=axis==='turn'?el:o.track??el;if(hit!==el){keep(hit);hit.style.touchAction=axis==='x'?'pan-y':'none'}
    hit.addEventListener('pointerdown',e=>{if(e.button)return;down=true;hit.setPointerCapture(e.pointerId);el.focus({preventScroll:true});set(read(e))});
    hit.addEventListener('pointermove',e=>{if(down)set(read(e))});
    for(const n of ['pointerup','pointercancel'])hit.addEventListener(n,()=>down=false);
    el.addEventListener('keydown',e=>{const big=(max-min)/10,k={ArrowRight:step,ArrowUp:step,ArrowLeft:-step,ArrowDown:-step,PageUp:big,PageDown:-big}[e.key];
      if(k){e.preventDefault();e.stopPropagation();set(v+k)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();e.stopPropagation();set(e.key==='Home'?min:max)}});
    set(o.value??min,true);return{set,get value(){return v}}}
  /* pick(container,fn(index,button)): its buttons become a one-of-many choice */
  function pick(box,fn,start=0){
    if(typeof box==='string')box=document.querySelector(box);keep(box);const b=[...box.querySelectorAll('button')];
    const go=i=>{b.forEach((n,j)=>n.setAttribute('aria-pressed',j===i));fn(i,b[i])};
    b.forEach((n,i)=>{n.type='button';n.addEventListener('click',()=>go(i));n.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const j=(i+d+b.length)%b.length;b[j].focus();go(j)}})});
    go(start);return go}
  /* say(text): tell screen readers what a move changed */
  const say=t=>{document.getElementById('sr-status').textContent=t};
  const rand=(s=1)=>()=>(s=(s*16807)%2147483647)/2147483647,mix=(a,b,k)=>a+(b-a)*k,ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
  return{scene,canvas,drag,pick,keep,say,still,rand,mix,ease};
})();
`;
