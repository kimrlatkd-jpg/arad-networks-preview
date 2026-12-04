/* V48: ordinary vertical document flow. No wheel interception, pinning or scroll-linked transforms. */
(()=>{
 const menu=document.querySelector('#site-menu');
 const opener=document.querySelector('.menu-open');
 const closer=document.querySelector('.menu-close');
 if(menu&&opener&&closer){opener.addEventListener('click',()=>menu.showModal());closer.addEventListener('click',()=>menu.close());menu.addEventListener('click',e=>{if(e.target===menu)menu.close()});menu.addEventListener('close',()=>opener.focus())}
 const nav=[...document.querySelectorAll('.page-nav a')];
 const sections=nav.map(a=>document.querySelector(a.hash)).filter(Boolean);
 if('IntersectionObserver' in window){
  const active=new Map();const io=new IntersectionObserver(entries=>{for(const e of entries){active.set(e.target.id,e.isIntersecting);if(e.target.id==='architecture')e.target.classList.toggle('in-view',e.isIntersecting)}const first=sections.find(s=>active.get(s.id));if(first)nav.forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+first.id)));},{rootMargin:'-160px 0px -55% 0px',threshold:0});sections.forEach(s=>io.observe(s));
  const diagramIO=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{rootMargin:'100px'});document.querySelectorAll('.architecture-section').forEach(s=>diagramIO.observe(s));
 }
 document.addEventListener('visibilitychange',()=>document.querySelectorAll('.signal-travel').forEach(p=>p.style.animationPlayState=document.hidden?'paused':''));
})();
