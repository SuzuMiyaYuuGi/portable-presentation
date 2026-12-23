/* kiosk: an unattended screen in a lobby or booth. Add-on: loops by reading time, opens tabs by itself, waits while someone is touching it, then starts over. */
(()=>{
  const P=Presgen;if(P.role!=='audience')return;
  const WAIT=(+P.query.get('wait')||30)*1000,fixed=+P.query.get('dwell')||0;
  P.css(`.pe-kiosk{position:fixed;left:50%;bottom:16px;translate:-50% 0;z-index:95;display:flex;align-items:center;gap:6px;padding:4px;border:1px solid var(--line);border-radius:999px;opacity:0;pointer-events:none;transition:opacity .3s}.pe-touch .pe-kiosk{opacity:1;pointer-events:auto}
.pe-kiosk .pe-b{min-width:64px;min-height:64px;border-radius:50%}.pe-kiosk svg{width:28px;height:28px}
.pe-tick{position:fixed;inset:auto 0 0;height:4px;z-index:94;background:var(--a1);transform-origin:left}
html[data-engine] #hud{display:none}.pe-touch .pe-tick{display:none}`);
  const tickB=P.el('div',{className:'pe-tick pe-over'}),box=P.el('div',{className:'pe-kiosk pe-chrome'},P.button('ก่อนหน้า',P.icons.prev,()=>prev()),P.button('เล่นต่อ',P.icons.play,()=>resume()),P.button('ถัดไป',P.icons.next,()=>show((cur+1)%slides.length)));
  document.body.append(tickB,box);
  let timer,idle,beat,held=false;
  /* about 14 Thai or Latin characters a second, never under 7 s or over 26 s */
  const dwell=()=>fixed*1000||Math.max(7000,Math.min(26000,2500+(slides[cur].querySelector('.content')?.innerText.replace(/\s+/g,'').length||0)/14*1000));
  function stop(){clearTimeout(timer);clearInterval(beat);tickB.getAnimations().forEach(a=>a.cancel())}
  function run(){
    stop();if(held||document.hidden)return;
    const tabs=[...slides[cur].querySelectorAll('[role=tab]')],ms=dwell()*Math.max(1,tabs.length*.6);
    tickB.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,fill:'forwards'});
    if(tabs.length>1){let k=0;tabs[0].click();beat=setInterval(()=>{if(++k<tabs.length)tabs[k].click()},ms/tabs.length)}
    timer=setTimeout(()=>show((cur+1)%slides.length),ms);
  }
  function resume(){held=false;clearTimeout(idle);document.body.classList.remove('pe-touch');run()}
  function hold(e){if(!e.isTrusted)return;held=true;stop();document.body.classList.add('pe-touch');clearTimeout(idle);idle=setTimeout(()=>{resume();if(cur)show(0)},WAIT)}
  for(const t of ['pointerdown','keydown','wheel'])addEventListener(t,e=>{if(!e.target.closest?.('.pe-kiosk [aria-label="เล่นต่อ"]'))hold(e)},{capture:true,passive:true});
  /* an unattended screen must not leave the deck */
  addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&!a.getAttribute('href').startsWith('#'))e.preventDefault()},true);
  addEventListener('contextmenu',e=>e.preventDefault());
  let lock;const awake=()=>{if(!document.hidden)navigator.wakeLock?.request('screen').then(l=>lock=l,()=>{})};awake();
  document.addEventListener('visibilitychange',()=>{document.hidden?stop():(awake(),run())});
  P.on(run);
})();
