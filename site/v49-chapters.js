/* V49: complete server-rendered chapters, selected alongside the business diagram. */
(()=>{
 'use strict';
 const mount=document.getElementById('business-chapters');
 if(!mount)return;
 const sets=[...mount.querySelectorAll('[data-chapters]')];
 let active=sets.find(s=>!s.hidden)?.dataset.chapters||'isolate';
 function select(key){
  if(!sets.some(s=>s.dataset.chapters===key))return false;
  active=key;
  for(const set of sets){const isActive=set.dataset.chapters===key;set.hidden=!isActive;set.setAttribute('aria-hidden',String(!isActive));}
  mount.dataset.activeBusiness=key;
  return true;
 }
 function readHash(initial=false){
  const hit=location.hash.match(/^#chapter-(isolate|accelerate|connect)-/);
  if(!hit)return;
  const key=hit[1],changed=key!==active;select(key);
  const home=window.ARADHomeV49||window.ARADHomeV48;
  home?.select?.(key,false,true);
  if(initial||changed)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start',behavior:initial||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
 }
 const pause=()=>mount.querySelectorAll('.chapter-flow-packet').forEach(p=>p.style.animationPlayState=document.hidden?'paused':'');
 document.addEventListener('visibilitychange',pause);
 window.addEventListener('hashchange',()=>readHash(false));
 window.ARADChaptersV49={select,getState:()=>({active,visible:sets.filter(s=>!s.hidden).map(s=>s.dataset.chapters),sections:mount.querySelectorAll(`[data-chapters="${active}"] .story-chapter`).length})};
 select(active);
 if(document.readyState==='complete')readHash(true);else window.addEventListener('load',()=>readHash(true),{once:true});
})();
