(() => {
 'use strict';
 const wrap=document.querySelector('.v48-business'),tabs=[...document.querySelectorAll('[role=tab]')],panels=[...document.querySelectorAll('[data-panel]')];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let active='isolate',started=false,cleanup,inView=false;
 function draw(key){const mount=document.querySelector(`[data-diagram="${key}"]`);if(mount&&window.ARADDiagramsV49)window.ARADDiagramsV49.render(key,mount);}
 function select(key,focus=false,instant=false){
  if(!panels.some(p=>p.dataset.panel===key))return;
  if(started&&key===active){if(focus)document.querySelector('#tab-'+key).focus();return;}
  clearTimeout(cleanup);
  const old=panels.find(p=>p.dataset.panel===active),next=panels.find(p=>p.dataset.panel===key);
  panels.forEach(p=>{p.classList.remove('is-entering','is-leaving','is-active');p.style.position='';p.style.inset='';p.removeAttribute('inert');p.hidden=p!==old;p.setAttribute('aria-hidden',String(p!==old));});
  active=key;started=true;
  tabs.forEach(t=>{const yes=t.dataset.business===key;t.setAttribute('aria-selected',String(yes));t.tabIndex=yes?0:-1;});
  next.hidden=false;next.setAttribute('aria-hidden','false');next.classList.add('is-active');draw(key);window.ARADChaptersV49?.select(key);
  if(old!==next&&!instant&&!reduced.matches){old.style.position='absolute';old.style.inset='0';old.setAttribute('inert','');old.setAttribute('aria-hidden','true');old.classList.add('is-leaving');next.classList.add('is-entering');cleanup=setTimeout(()=>{panels.forEach(p=>{p.hidden=p!==next;p.style.position='';p.style.inset='';p.classList.remove('is-leaving','is-entering');p.removeAttribute('inert')});},850);}
  else panels.forEach(p=>p.hidden=p!==next);
  if(focus)document.querySelector('#tab-'+key).focus();
  document.dispatchEvent(new CustomEvent('arad:business-change',{detail:{key}}));
 }
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(t.dataset.business));t.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();select(tabs[n].dataset.business,true);});});
 document.querySelector('.diagram-replay')?.addEventListener('click',()=>draw(active));
 const param=new URLSearchParams(location.search).get('business'),hashKey=location.hash.match(/^#chapter-(isolate|accelerate|connect)-/)?.[1];select(hashKey||param||'isolate',false,true);
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;wrap.classList.toggle('motion-paused',!inView||document.hidden);if(inView&&!wrap.dataset.seen){wrap.dataset.seen='true';draw(active)}},{threshold:.12}).observe(wrap);
 document.addEventListener('visibilitychange',()=>wrap.classList.toggle('motion-paused',!inView||document.hidden));
 window.addEventListener('arad:intro-arrive',e=>{if(e.detail?.composed)return;wrap.classList.add('business-arriving');draw(active);setTimeout(()=>wrap.classList.remove('business-arriving'),1300)});
 matchMedia('(max-width:760px)').addEventListener('change',()=>draw(active));
 addEventListener('hashchange',()=>{const key=location.hash.match(/^#chapter-(isolate|accelerate|connect)-/)?.[1];if(key&&key!==active)select(key,false,true)});
 const menu=document.querySelector('#home-menu'),trigger=document.querySelector('.menu-toggle');
 trigger?.addEventListener('click',()=>{menu.showModal();trigger.setAttribute('aria-expanded','true')});document.querySelector('.menu-close')?.addEventListener('click',()=>menu.close());menu?.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
 const partners=(window.ARADPartners||[]).filter(p=>p.name&&p.src);if(partners.length){const target=document.querySelector('.partner-track');[false,true].forEach(duplicate=>partners.forEach(p=>{const img=document.createElement('img');img.src=p.src;img.alt=duplicate?'':p.name;img.width=140;img.height=44;target.append(img)}));document.querySelector('.partner-section').hidden=false;}
 window.ARADHomeV49={select,replay:()=>draw(active),getState:()=>({version:'49.0.0',active,visiblePanels:panels.filter(p=>!p.hidden).map(p=>p.dataset.panel),chapters:!!document.querySelector('#business-chapters')})};
})();
