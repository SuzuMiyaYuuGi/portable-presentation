/* proposal: a fixed control bar for a meeting where people jump back and ask questions. Modelled on the AIIT × Greenline deck:
   contents, sources, language switch, chapter progress, PDF, and a spotlight on the item being discussed. */
(()=>{
  const P=Presgen;if(P.role!=='audience')return;
  const {el,button,icons}=P,BAR=58;
  P.css(`.pe-bar{position:fixed;inset:auto 0 0;height:${BAR}px;z-index:90;display:flex;align-items:center;gap:4px;padding:0 14px;border-top:1px solid var(--line)}
.pe-bar .gap{flex:1}.pe-bar [hidden]{display:none}.pe-count{min-width:5.4em;text-align:center;font:600 15px/1 var(--sans);font-variant-numeric:tabular-nums}
.pe-seg{position:absolute;inset:-5px 0 auto;height:10px;display:flex;gap:2px}.pe-seg{pointer-events:none}.pe-seg i{flex:1;position:relative}
.pe-seg i::before{content:"";position:absolute;inset:4px 0 3px;background:color-mix(in srgb,var(--ink) 22%,transparent);transition:background .2s}
.pe-seg i.done::before{background:var(--a1)}
.pe-lang[aria-pressed=true]{text-decoration:underline;text-decoration-color:var(--a1);text-decoration-thickness:3px;text-underline-offset:7px}
.pe-dlg{width:min(92vw,560px);max-height:80vh;margin:auto;padding:0;border:1px solid var(--line);border-radius:10px;overflow:auto}.pe-dlg::backdrop{background:rgba(5,8,14,.62)}
.pe-dlg header{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:8px 8px 8px 18px;background:inherit;border-bottom:1px solid var(--line);font:700 17px/1.5 var(--sans)}
.pe-src{margin:0;padding:14px 18px 20px 40px;font:400 15px/1.7 var(--sans)}.pe-src a{color:inherit}
@media ${P.STAGE}{html[data-engine] :is(#hud,.deck>.progress){display:none}
/* outranks the core's light-motion rule, which forces opacity:1 */
html[data-engine][data-engine] .slide.slide.slide .pe-dim.pe-dim{opacity:.26!important;transition:opacity .25s}.pe-lit{transition:opacity .25s}}
@media screen and (max-width:720px){.pe-wide{display:none}.pe-bar{padding:0 4px;gap:0}}
@media screen and (max-width:720px), screen and (orientation:portrait) and (max-width:1199px){html[data-engine] body{padding-bottom:${BAR}px}html[data-engine] #hud{display:none}}`);

  const th=()=>P.lang==='th',t=(a,b)=>th()?a:b;
  const dlg=el('dialog',{className:'pe-dlg pe-chrome'}),dTitle=el('span'),dBody=el('div');
  dlg.append(el('header',{},dTitle,button('ปิด','✕',()=>dlg.close())),dBody);dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
  const toc=P.list(i=>{dlg.close();show(i)});
  const open=(title,node)=>{dTitle.textContent=title;dBody.replaceChildren(node);dlg.showModal();dlg.scrollTop=0};
  const contents=()=>open(t('สารบัญ','Contents'),toc);
  /* sources: whatever the deck already credits, plus an optional data-source on a slide */
  function sources(){
    const seen=new Set(),ol=el('ol',{className:'pe-src'});
    slides.forEach(s=>{
      const add=(text,href)=>{text=text.trim().replace(/\s+/g,' ');if(!text||seen.has(text+href))return;seen.add(text+href);const li=el('li');if(href)li.append(el('a',{href,target:'_blank',rel:'noopener',textContent:text}));else li.append(text);li.append(t(' · หน้า ',' · slide ')+Number(s.dataset.n));ol.append(li)};
      if(s.dataset.source)add(s.dataset.source,'');
      s.querySelectorAll('a.credit,.credit a,.credit').forEach(a=>{if(a.matches('.credit')&&a.querySelector('a'))return;add(a.textContent,a.href||'')});
    });
    return ol;
  }
  const count=el('span',{className:'pe-count'}),seg=el('div',{className:'pe-seg',ariaHidden:'true'});let shown;
  const back=button('ก่อนหน้า',icons.prev,()=>prev()),fwd=button('ถัดไป',icons.next,()=>next());
  const bar=el('div',{className:'pe-bar pe-chrome'},seg,button('สารบัญ (G)',icons.list,contents));
  bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','แถบควบคุมการนำเสนอ');
  const srcB=button('ที่มา','ที่มา',()=>open(t('ที่มาและเครดิต','Sources and credits'),sources()));bar.append(srcB);
  const focusB=button('เน้นทีละหัวข้อ (S)',icons.focus,()=>step(),'pe-wide');
  const langB=P.langs.length>1?P.langs.map(l=>button({th:'ภาษาไทย',en:'English'}[l]||l,l.toUpperCase(),()=>P.setLang(l),'pe-lang')):[];
  bar.append(...langB,el('span',{className:'gap'}),back,count,fwd,el('span',{className:'gap'}),focusB,button('พิมพ์หรือบันทึก PDF',icons.print,()=>print(),'pe-wide'));
  if(document.fullscreenEnabled)bar.append(button('เต็มจอ (F)',icons.full,()=>toggleFS(),'pe-wide'));
  document.body.append(bar,dlg);P.reserve({bottom:BAR});

  /* spotlight: any repeated block (cards, rows, steps) can take the focus while the rest dims */
  const sig=n=>n.tagName+'.'+([...n.classList].find(c=>!c.startsWith('pe-'))||'');
  const kin=n=>[...(n.parentElement?.children||[])].filter(x=>sig(x)===sig(n)&&x.textContent.trim()&&x.getAttribute('aria-hidden')!=='true');
  const block=n=>!n.closest('svg')&&!n.matches('span,b,i,em,strong,small,a,br,t-w,p,h1,h2,h3')&&n.offsetWidth*n.offsetHeight>5000;
  function itemAt(n){for(;n&&!n.matches('.content,.slide');n=n.parentElement)if(block(n)&&kin(n).length>1)return n}
  let lit=null;
  function clear(){document.querySelectorAll('.pe-dim,.pe-lit').forEach(n=>n.classList.remove('pe-dim','pe-lit'));lit=null}
  function spot(n){const again=n===lit;clear();if(again||!n)return;lit=n;n.classList.add('pe-lit');kin(n).forEach(x=>x!==n&&x.classList.add('pe-dim'))}
  const group=()=>[...slides[cur].querySelectorAll('.content *')].filter(n=>block(n)&&kin(n).length>1).map(kin).sort((a,b)=>b.length-a.length)[0];
  function step(){
    if(P.phone)return;
    const list=lit?kin(lit):group();
    if(!list)return;const i=list.indexOf(lit)+1;i>=list.length?clear():spot(list[i]);
  }
  deck.addEventListener('click',e=>{if(P.phone||e.target.closest('a,button,input,[role=button],[role=tab],.flip,[data-zoom],.hotspot,.ba,.rail'))return;const n=itemAt(e.target);n?spot(n):clear()});

  const paint=i=>{
    if(seg.children.length!==slides.length)seg.replaceChildren(...slides.map(()=>el('i')));
    if(shown!==slides[0]){shown=slides[0];srcB.hidden=!sources().children.length}
    [...seg.children].forEach((b,k)=>b.classList.toggle('done',k<=i));
    count.textContent=(i+1)+' / '+slides.length;back.disabled=i<=0;fwd.disabled=i>=slides.length-1;focusB.disabled=!P.phone&&!group();
    langB.forEach((b,k)=>b.setAttribute('aria-pressed',P.langs[k]===P.lang));
  };
  let last=-1;P.on(i=>{if(i!==last){clear();last=i}paint(i)});
  P.keys({g:contents,s:step,Escape:()=>lit?clear():false,...(langB.length?{l:()=>P.setLang(P.langs[(P.langs.indexOf(P.lang)+1)%P.langs.length])}:{})});
})();
