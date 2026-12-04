(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = document.querySelector('.v48-business');
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  let active = 'isolate', cleanup, started = false, inView = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function line(d, delay=1.1, extra='') {return `<path d="${d}" class="diagram-route diagram-line ${extra}" pathLength="1" style="--delay:${delay}s"/>`;}
  function flow(d) {return `<path d="${d}" class="diagram-flow"/>`;}
  function box(x,y,w,h,label,delay=1.1,minor='') {return `<g class="diagram-node" style="--delay:${delay}s"><rect x="${x+6}" y="${y+7}" width="${w}" height="${h}" rx="5" class="diagram-depth"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="diagram-box"/><text x="${x+w/2}" y="${y+h/2+(minor?-5:6)}" text-anchor="middle" class="diagram-label">${esc(label)}</text>${minor?`<text x="${x+w/2}" y="${y+h/2+17}" text-anchor="middle" class="diagram-minor">${esc(minor)}</text>`:''}</g>`;}
  function bundle(d, delay=1.2, n=7, spacing=1.5) {
    let r=`<path d="${d}" class="diagram-halo diagram-line" pathLength="1" style="--delay:${delay}s"/>`; for(let i=0;i<n;i++)r+=`<g transform="translate(0,${(i-(n-1)/2)*spacing})">${line(d,delay+i*.035,i===Math.floor(n/2)?'':'diagram-hair')}</g>`;
    return r+flow(d);
  }
  const point=(x,y)=>`<circle class="diagram-root diagram-node" style="--delay:1.7s" cx="${x}" cy="${y}" r="3.4"/><circle class="diagram-node" style="--delay:1.6s" cx="${x}" cy="${y}" r="10" fill="none" stroke="#97b7d4" stroke-opacity=".25"/>`;
  function isolate(){
    let a = `<path d="M510 70H1020L1090 326H454Z" class="diagram-floor diagram-node" style="--delay:1s"/><path d="M510 84H1020L1090 340H454Z" class="diagram-depth diagram-node" style="--delay:1s"/>`;
    a+=box(620,52,260,46,'SPN Controller',.95);
    const ys=[148,228,308], sources=[118,198,278], colors=['#e1edf8','#a8c6e0','#769bbc'];
    ys.forEach((y,i)=>{
      const label=String.fromCharCode(65+i); a+=box(83,sources[i],220,50,`Devices ${label}`,1+i*.13);
      a+=box(609,y-24,267,49,`Routing space ${label}`,1.2+i*.13);
      a+=box(1267,y-25,280,50,`Service ${label}`,1.45+i*.13);
      const d=`M303 ${sources[i]+25}C440 ${sources[i]+25} 474 ${y} 609 ${y}`;
      const out=`M876 ${y}C1018 ${y} 1120 ${y} 1267 ${y}`;
      a+=`<g style="color:${colors[i]}">${bundle(d,1.15+i*.18,9)}${bundle(out,1.6+i*.18,9)}</g>`;
      a+=line(`M750 98V${y-25}`,1.1+i*.12,'diagram-subtle');
      const px=510+i*300, py=450;
      a+=bundle(`M${720+i*25} ${y+25}C${720+i*25} 375 ${px} 366 ${px} ${py}`,1.6+i*.15,5,1.25)+point(px,py);
    });
    a+=line('M876 148C1110 148 1090 308 1267 308',2.05,'diagram-subtle');
    a+=line('M876 228C1140 228 1140 308 1267 308',2.1,'diagram-subtle');
    return a;
  }
  function accelerate(){
    let a=box(610,38,450,60,'AMLI Control Plane',.9,'BIND   /   RECLAIM   /   ATTEST');
    const xs=[374,595,816,1037,1258], labels=['Fabric','NIC','Storage','Host','GPU'];
    xs.forEach((x,i)=>{
      a+=`<path d="M${x} 154L${x+175} 154L${x+195} 352L${x-15} 352Z" class="diagram-floor diagram-node" style="--delay:${1.1+i*.09}s"/>`;
      a+=box(x,141,175,50,labels[i],1.1+i*.1);
      a+=line(`M835 98C835 124 ${x+87} 118 ${x+87} 141`,1.15+i*.08,'diagram-subtle');
      a+=line(`M${x+87} 348V${415+i*9}`,2+i*.09,'diagram-subtle');
      a+=point(x+87,415+i*9);
    });
    [228,280,332].forEach((y,i)=>{
      a+=box(77,y-20,194,40,`Tenant ${String.fromCharCode(65+i)}`,1.3+i*.1);
      const d=`M271 ${y}C330 ${y} 334 ${y} 374 ${y}H1433`;
      a+=bundle(d,1.5+i*.2,7,1.3);
      xs.forEach((x,j)=>a+=`<rect class="diagram-node" style="--delay:${1.7+i*.13+j*.08}s" x="${x+60}" y="${y-9}" width="54" height="18" rx="2" fill="#95b5d3" fill-opacity="${.07+i*.05}" stroke="#b9d0e7" stroke-opacity=".45"/>`);
    });
    return a;
  }
  function connect(){
    let a=box(622,18,430,54,'AI analysis',.95);
    a+=box(622,100,430,54,'IoT data collection',1.1);
    a+=bundle('M837 100V72',1.8,9,1.2);
    a+=`<path d="M260 188L1420 188L1520 360H160Z" class="diagram-floor diagram-node" style="--delay:1.15s"/><path d="M260 198L1420 198L1520 370H160Z" class="diagram-depth diagram-node" style="--delay:1.15s"/>`;
    const branches=[{x:290,label:'PLC',sub:'Existing power lines',end:[240,742]},{x:829,label:'Wi-Fi mesh',sub:'Connected field nodes',end:[784,470]},{x:1367,label:'Private 5G',sub:'Mobile field devices',end:[1350,456]}];
    branches.forEach((b,i)=>{
      a+=box(b.x-145,220,290,67,b.label,1.05+i*.15,b.sub);
      const d=`M${b.x} 220C${b.x} 178 837 194 837 154`;
      a+=bundle(d,1.55+i*.15,11,1.6);
      const down=`M${b.x} 287C${b.x} 390 ${b.end[0]} 370 ${b.end[0]} ${b.end[1]}`;
      a+=bundle(down,1.15+i*.16,7,1.35)+point(...b.end);
    });
    a+=line('M435 254H684',2.1,'diagram-subtle')+line('M974 254H1222',2.3,'diagram-subtle');
    return a;
  }
  const diagrams={isolate,accelerate,connect};
  function draw(key) {
    const mount=document.querySelector(`[data-diagram="${key}"]`);
    mount.innerHTML=window.matchMedia('(max-width:760px)').matches&&window.ARADMobileDiagramV48?window.ARADMobileDiagramV48(key):`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1680 945" focusable="false"><defs><filter id="route-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${diagrams[key]()}</svg>`;
  }
  function select(key,focus=false,instant=false) {
    if(!diagrams[key])return;
    if(key===active && started){if(focus)document.querySelector(`#tab-${key}`).focus();return;}
    clearTimeout(cleanup);
    const old=document.querySelector(`[data-panel="${active}"]`), next=document.querySelector(`[data-panel="${key}"]`);
    panels.forEach(p=>{p.classList.remove('is-entering','is-leaving');p.style.position='';p.style.inset='';p.removeAttribute('inert');p.hidden=p!==old;p.setAttribute('aria-hidden',String(p!==old));});
    active=key;started=true;
    tabs.forEach(t=>{const selected=t.dataset.business===key;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    next.hidden=false;next.setAttribute('aria-hidden','false');draw(key);
    if(old!==next && !instant && !reduced.matches){
      old.style.position='absolute';old.style.inset='0';old.setAttribute('inert','');old.setAttribute('aria-hidden','true');old.classList.add('is-leaving');
      next.classList.add('is-entering');
      cleanup=setTimeout(()=>{old.hidden=true;old.style.position='';old.style.inset='';old.classList.remove('is-leaving');old.removeAttribute('inert');next.classList.remove('is-entering');},850);
    }else{panels.forEach(p=>p.hidden=p!==next);}
    if(focus)document.querySelector(`#tab-${key}`).focus();
  }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>select(t.dataset.business));
    t.addEventListener('keydown',e=>{
      let n;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;
      e.preventDefault();select(tabs[n].dataset.business,true);
    });
  });
  document.querySelector('.diagram-replay')?.addEventListener('click',()=>draw(active));
  const initial=new URLSearchParams(location.search).get('business');
  select(diagrams[initial]?initial:'isolate',false,true);
  window.matchMedia('(max-width:760px)').addEventListener('change',()=>draw(active));
  const observer=new IntersectionObserver(entries=>{
    const visible=entries[0].isIntersecting;inView=visible;wrap.classList.toggle('motion-paused',!visible||document.hidden);
    if(visible&&!wrap.dataset.seen){wrap.dataset.seen='true';draw(active);}
  },{threshold:.15});observer.observe(wrap);
  document.addEventListener('visibilitychange',()=>wrap.classList.toggle('motion-paused',document.hidden||!inView));
  const menu=document.querySelector('#home-menu'), trigger=document.querySelector('.menu-toggle');
  trigger?.addEventListener('click',()=>{menu.showModal();trigger.setAttribute('aria-expanded','true');});
  document.querySelector('.menu-close')?.addEventListener('click',()=>menu.close());
  menu?.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
  const partners=(window.ARADPartners||[]).filter(p=>p.name&&p.src);
  if(partners.length){
    const target=document.querySelector('.partner-track');
    [false,true].forEach(duplicate=>partners.forEach(p=>{const img=document.createElement('img');img.src=p.src;img.alt=duplicate?'':p.name;img.width=140;img.height=44;if(duplicate)img.setAttribute('aria-hidden','true');target.append(img);}));
    document.querySelector('.partner-section').hidden=false;
  }
  window.ARADHomeV48={select,replay:()=>draw(active),getState:()=>({version:'48.0.0',active,tabs:tabs.map(t=>({key:t.dataset.business,selected:t.getAttribute('aria-selected')})),visiblePanels:panels.filter(p=>!p.hidden).map(p=>p.dataset.panel),reducedMotion:reduced.matches,partners:partners.length})};
})();
