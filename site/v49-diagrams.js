(() => {
  'use strict';
  const scriptURL = document.currentScript?.src || location.href;
  const base = new URL('assets/', scriptURL).href;
  let serial = 0;
  const mounted = new Map();
  const colors = ['#dce9f3', '#9abbd7', '#678eae'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const text = (x,y,label,cls='v49d-label',anchor='start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${esc(label)}</text>`;
  const line = (d,cls='v49d-guide') => `<path d="${d}" class="${cls}"/>`;
  const dot = (x,y,c='#dce9f3')=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" fill-opacity=".10"/><circle cx="${x}" cy="${y}" r="2.8" fill="${c}"/>`;
  function defs(id){return `<defs><linearGradient id="${id}-plane" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#18283a" stop-opacity=".75"/><stop offset=".5" stop-color="#09121d" stop-opacity=".7"/><stop offset="1" stop-color="#111e2d" stop-opacity=".78"/></linearGradient><linearGradient id="${id}-edge"><stop stop-color="#6586a2" stop-opacity=".3"/><stop offset=".42" stop-color="#dceaf4" stop-opacity=".8"/><stop offset="1" stop-color="#48647e" stop-opacity=".25"/></linearGradient><radialGradient id="${id}-pool"><stop stop-color="#9dc4e3" stop-opacity=".12"/><stop offset="1" stop-color="#4c7699" stop-opacity="0"/></radialGradient><filter id="${id}-glow" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;}
  function plate(x,y,w,h,id,delay=.15){return `<g class="v49d-reveal" style="--d:${delay}s"><path d="M${x} ${y+9}H${x+w}V${y+h+9}H${x}Z" fill="#02060c" stroke="#1a2c3f"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#${id}-plane)" stroke="url(#${id}-edge)"/><path d="M${x+12} ${y+1}H${x+w-12}" stroke="#c5d8e8" stroke-opacity=".2"/></g>`;}
  function route(d,id,n=13,delay=.65,color=colors[0],width=13){
    let s=`<g class="v49d-light" style="color:${color};--d:${delay}s"><path d="${d}" class="v49d-bloom" stroke-width="${width}" filter="url(#${id}-glow)"/>`;
    for(let i=0;i<n;i++){const offset=(i-(n-1)/2)*width/n;const alpha=.15+.25*(1-Math.abs(offset)/(width/2));s+=`<path d="${d}" transform="translate(0 ${offset.toFixed(2)})" class="v49d-fiber" pathLength="1" style="--d:${delay+i*.011}s;opacity:${alpha.toFixed(2)}"/>`;}
    s+=`<path d="${d}" class="v49d-core" pathLength="1"/><path d="${d}" class="v49d-packet" pathLength="1" style="--p:${delay+1.2}s"/></g>`;return s;
  }
  function verticalRoute(d,id,delay=.65,color=colors[0],width=11){return `<g class="v49d-light" style="color:${color};--d:${delay}s"><path d="${d}" class="v49d-bloom" stroke-width="${width}" filter="url(#${id}-glow)"/>${Array.from({length:9},(_,i)=>`<path d="${d}" transform="translate(${(i-4)*1.2} 0)" class="v49d-fiber" pathLength="1" style="--d:${delay+i*.018}s;opacity:.3"/>`).join('')}<path d="${d}" class="v49d-core" pathLength="1"/><path d="${d}" class="v49d-packet" pathLength="1" style="--p:${delay+1.2}s"/></g>`;}
  function hardware(type,x,y,w,h,extra=''){
    const crops={controller:['v48/isolate.webp','120 548 1440 329'],gateway:['v48/isolate.webp','120 321 1440 226'],server:['v48/accelerate.webp','30 275 1610 650'],plc:['v48/connect.webp','51 455 397 390'],wifi:['v48/connect.webp','480 401 591 440'],edge:['v48/connect.webp','1083 420 551 425'],gpu:['v49/furiosa-rngd-cutout.webp','0 0 1873 840']};
    const [src,crop]=crops[type];const [cx,cy,cw,ch]=crop.split(' ').map(Number);const clip='v49d-crop-'+(++serial);
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${crop}" preserveAspectRatio="xMidYMid meet" class="v49d-hardware ${extra}"><defs><clipPath id="${clip}"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}"/></clipPath></defs><image href="${base+src}" width="${type==='gpu'?1873:1680}" height="${type==='gpu'?840:945}" clip-path="url(#${clip})"/></svg>`;
  }
  function device(x,y,kind,label,id){
    let art=kind==='camera'?`<path d="M${x+18} ${y+26}h27v19h-27zM${x+45} ${y+31}l10-5v19l-10-5M${x+31} ${y+45}v9m-9 0h18"/>`:kind==='sensor'?`<circle cx="${x+35}" cy="${y+35}" r="7"/><path d="M${x+22} ${y+24}a17 17 0 0 0 0 23m26-23a17 17 0 0 1 0 23M${x+35} ${y+45}v10"/>`:`<rect x="${x+15}" y="${y+22}" width="40" height="26" rx="2"/><path d="M${x+35} ${y+48}v8m-12 0h24"/>`;
    return `${plate(x,y,190,72,id)}<g class="v49d-icon">${art}</g>${text(x+72,y+43,label)}`;
  }
  function serverIcon(x,y,label,id,w=228){return `${plate(x,y,w,93,id)}<g class="v49d-icon"><rect x="${x+17}" y="${y+24}" width="40" height="13" rx="2"/><rect x="${x+17}" y="${y+43}" width="40" height="13" rx="2"/><circle cx="${x+23}" cy="${y+30}" r="1.5"/><circle cx="${x+23}" cy="${y+49}" r="1.5"/></g>${text(x+72,y+42,label)}${text(x+72,y+65,'Permitted service','v49d-small')}`;}
  function isolate(id){
    let s=`<ellipse cx="670" cy="410" rx="410" ry="290" fill="url(#${id}-pool)"/>`;
    s+=text(28,40,'Field devices','v49d-heading')+text(530,40,'ARAD virtual routing','v49d-heading')+text(1038,40,'Services','v49d-heading');
    s+=plate(463,217,425,361,id,.1);
    s+=`<path d="M450 202H900V592H450Z" fill="none" stroke="#4b6b87" stroke-opacity=".25"/>`;
    const groups=[{y:252,c:colors[0],label:'Routing space A'},{y:372,c:colors[1],label:'Routing space B'},{y:492,c:colors[2],label:'Routing space C'}];
    groups.forEach((g,i)=>{
      s+=`<path d="M482 ${g.y-9}H864V${g.y+58}H482Z" fill="${g.c}" fill-opacity=".035" stroke="${g.c}" stroke-opacity=".18"/>`;
      s+=text(677,g.y+11,`VRF ${String.fromCharCode(65+i)}1`,'v49d-small','middle')+text(677,g.y+45,`VRF ${String.fromCharCode(65+i)}2`,'v49d-small','middle');
      s+=`<path d="M518 ${g.y+24}H832" stroke="${g.c}" stroke-opacity=".13"/><path d="M506 ${g.y+5}H576M506 ${g.y+42}H576M778 ${g.y+5}C812 ${g.y+5} 814 ${g.y+24} 849 ${g.y+24}M778 ${g.y+42}C812 ${g.y+42} 814 ${g.y+24} 849 ${g.y+24}" fill="none" stroke="${g.c}" stroke-opacity=".4"/>`;s+=dot(499,g.y+5,g.c)+dot(499,g.y+42,g.c)+dot(849,g.y+24,g.c);
    });
    const ys=[200,280,360,440,520,600], kinds=['camera','camera','sensor','sensor','device','device'];
    ys.forEach((y,i)=>{s+=device(28,y,kinds[i],['Camera A','Camera B','Sensor A','Sensor B','Control A','Control B'][i],id);const gi=Math.floor(i/2),dy=groups[gi].y+(i%2?42:5);s+=route(`M218 ${y+36}C322 ${y+36} 360 ${dy} 499 ${dy}`,id,11,.6+i*.08,colors[gi],9);});
    s+=serverIcon(1038,236,'Operations',id)+serverIcon(1038,390,'Telemetry',id)+serverIcon(1038,544,'Management',id);
    [[276,282,0],[396,436,1],[516,590,2],[276,590,0],[396,590,1]].forEach(([a,b,i],n)=>s+=route(`M849 ${a}C952 ${a} 983 ${b} 1038 ${b}`,id,n>2?7:13,1+n*.09,colors[i],n>2?5:10));
    s+=hardware('controller',526,67,300,71)+text(677,163,'SPN Controller','v49d-label','middle');
    s+=line('M677 177V217','v49d-control')+dot(677,217);
    s+=hardware('gateway',528,616,300,49)+text(678,695,'Service Gateway · Independent VRFs','v49d-small','middle');
    s+=line('M678 578V609','v49d-control');
    s+=text(295,691,'Dedicated encrypted paths','v49d-small','middle');
    return s;
  }
  function workload(x,y,label,sub,id,w=205){return `${plate(x,y,w,83,id)}${text(x+24,y+35,label)}${text(x+24,y+61,sub,'v49d-small')}`;}
  function accelerate(id){
    let s=`<ellipse cx="711" cy="365" rx="450" ry="330" fill="url(#${id}-pool)"/>`;
    s+=text(35,43,'AI workloads','v49d-heading')+text(527,43,'ARAD isolation layer','v49d-heading')+text(1060,43,'AI compute','v49d-heading');
    s+=hardware('controller',500,76,280,72)+text(640,179,'AMLI control plane','v49d-label','middle')+text(640,207,'Bind / Reclaim / Attest','v49d-small','middle');
    s+=line('M640 219V253','v49d-control');
    const ys=[280,409,538];
    ys.forEach((y,i)=>{
      s+=workload(35,y-35,`Workload ${String.fromCharCode(65+i)}`,`Tenant ${String.fromCharCode(65+i)}`,id);
      s+=`<path d="M355 ${y-42}H931L951 ${y-25}V${y+45}H375L355 ${y+28}Z" fill="#03080e" stroke="${colors[i]}" stroke-opacity=".18"/><path d="M355 ${y-42}H931V${y+28}H355Z" fill="url(#${id}-plane)" stroke="${colors[i]}" stroke-opacity=".32"/>`;
      s+=route(`M240 ${y+5}C298 ${y+5} 310 ${y-7} 355 ${y-7}H931C995 ${y-7} 1005 ${y+5} 1063 ${y+5}`,id,17,.8+i*.17,colors[i],13);
      [432,529,626,723,820].forEach((x,j)=>{s+=`<path d="M${x} ${y-40}V${y+28}" stroke="${colors[i]}" stroke-opacity=".10"/>`;s+=text(x+48,y+16,['Fabric','NIC','Storage','Host','GPU'][j],'v49d-tiny','middle');});
      s+=text(381,y-21,`Reserved path ${String.fromCharCode(65+i)}`,'v49d-small');
      s+=dot(1063,y+5,colors[i]);
    });
    s+=plate(1063,232,189,398,id);
    s+=hardware('gpu',1076,249,163,117)+hardware('gpu',1076,378,163,117)+hardware('gpu',1076,507,163,117);
    s+=text(1158,665,'GPU / accelerator','v49d-small','middle');s+=`<a href="https://furiosa.ai/rngd" target="_blank" rel="noopener noreferrer" aria-label="Compute reference: Furiosa RNGD">${text(1158,695,'Reference: Furiosa RNGD ↗','v49d-small','middle')}</a>`;
    s+=text(645,683,'Separate reservations across five resource layers','v49d-small','middle');
    return s;
  }
  function connect(id){
    let s=`<ellipse cx="642" cy="391" rx="490" ry="327" fill="url(#${id}-pool)"/>`;
    s+=text(40,39,'From the field to AI','v49d-heading');
    s+=plate(400,68,480,94,id)+text(640,107,'AI analysis','v49d-label','middle')+text(640,137,'Video · Environment · Operations','v49d-small','middle');
    s+=plate(292,238,696,94,id)+text(640,276,'IoT data collection','v49d-label','middle')+text(640,307,'Connect field data with the services that use it','v49d-small','middle');
    s+=verticalRoute('M640 238V162',id,1.3,colors[0],15);
    const nodes=[{x:36,mid:210,label:'PLC',sub:'Power-line connectivity',type:'plc',field:'Fixed equipment',c:colors[2]},{x:466,mid:640,label:'Wi-Fi mesh',sub:'Connected field nodes',type:'wifi',field:'Mobile equipment',c:colors[1]},{x:896,mid:1070,label:'Private 5G',sub:'Site-wide wireless',type:'edge',field:'Field operations',c:colors[0]}];
    nodes.forEach((n,i)=>{
      s+=plate(n.x,466,348,200,id);
      s+=hardware(n.type,n.x+88,486,172,130);
      s+=text(n.mid,449,n.label,'v49d-label','middle')+text(n.mid,648,n.sub,'v49d-small','middle');
      s+=verticalRoute(`M${n.mid} 466V415C${n.mid} 366 ${i===0?450:i===1?640:830} 383 ${i===0?450:i===1?640:830} 332`,id,.7+i*.14,n.c,12);
      s+=dot(n.mid,466,n.c);
      s+=line(`M${n.mid} 666V689`,'v49d-control');
      s+=text(n.mid,718,n.field,'v49d-small','middle');
    });
    return s;
  }
  function mobileIsolate(id){
    let s=hardware('controller',173,20,294,73)+text(320,124,'SPN Controller','v49d-label','middle')+line('M320 138V187','v49d-control');
    s+=plate(32,191,576,559,id)+text(320,229,'ARAD virtual routing','v49d-heading','middle');
    ['A','B','C'].forEach((letter,i)=>{const y=281+i*157,c=colors[i];s+=plate(58,y,201,60,id)+text(158,y+38,`Devices ${letter}`,'v49d-label','middle');s+=plate(382,y,201,60,id)+text(482,y+38,`Service ${letter}`,'v49d-label','middle');s+=route(`M259 ${y+18}C295 ${y+18} 297 ${y+18} 382 ${y+18}`,id,7,.6+i*.2,c,5)+route(`M259 ${y+42}C295 ${y+42} 297 ${y+42} 382 ${y+42}`,id,7,.66+i*.2,c,5);s+=text(320,y+98,`Independent VRFs · ${letter}1 / ${letter}2`,'v49d-small','middle');s+=dot(320,y+18,c)+dot(320,y+42,c);});
    s+=hardware('gateway',135,799,370,63)+text(320,902,'Service Gateway · Dedicated VRFs','v49d-small','middle')+line('M320 750V788','v49d-control');
    return s;
  }
  function mobileAccelerate(id){
    let s=hardware('controller',166,16,308,77)+text(320,123,'AMLI control plane','v49d-label','middle')+text(320,157,'Bind / Reclaim / Attest','v49d-small','middle');
    s+=line('M320 176V207','v49d-control');
    ['A','B','C'].forEach((l,i)=>{const y=251+i*191,c=colors[i];s+=plate(24,y-29,166,76,id)+text(107,y+3,`Workload ${l}`,'v49d-label','middle')+text(107,y+31,`Tenant ${l}`,'v49d-small','middle');s+=plate(226,y-29,208,76,id);s+=route(`M190 ${y+8}H461`,id,15,.7+i*.2,c,14);s+=text(330,y-8,`Reserved path ${l}`,'v49d-small','middle');s+=hardware('gpu',459,y-53,155,123);s+=text(330,y+92,'Fabric · NIC · Storage · Host · GPU','v49d-small','middle');});
    s+=text(320,853,'Separate paths. Shared compute.','v49d-heading','middle');s+=`<a href="https://furiosa.ai/rngd" target="_blank" rel="noopener noreferrer" aria-label="Compute reference: Furiosa RNGD">${text(320,909,'Compute reference · Furiosa RNGD ↗','v49d-small','middle')}</a>`;return s;
  }
  function mobileConnect(id){
    let s=plate(100,20,440,102,id)+text(320,63,'AI analysis','v49d-label','middle')+text(320,96,'Video · Environment · Operations','v49d-small','middle');
    s+=plate(68,204,504,91,id)+text(320,247,'IoT data collection','v49d-label','middle')+text(320,278,'Field data to services','v49d-small','middle');
    s+=verticalRoute('M320 204V122',id,1.35,colors[0],13);
    const nodes=[{y:400,label:'PLC',sub:'Power-line connectivity',type:'plc'},{y:591,label:'Wi-Fi mesh',sub:'Connected field nodes',type:'wifi'},{y:782,label:'Private 5G',sub:'Site-wide wireless',type:'edge'}];
    nodes.forEach((n,i)=>{s+=plate(155,n.y-42,448,147,id)+hardware(n.type,167,n.y-29,147,120)+text(338,n.y+9,n.label,'v49d-label')+text(338,n.y+45,n.sub,'v49d-small');s+=verticalRoute(`M155 ${n.y+29}H104C74 ${n.y+29} 73 ${n.y+10} 73 ${n.y-12}V346C73 316 145 317 188 295`,id,.65+i*.18,colors[i],9);s+=dot(155,n.y+29,colors[i]);});
    return s;
  }
  const desktop = {isolate,accelerate,connect};
  const mobile = {isolate:mobileIsolate,accelerate:mobileAccelerate,connect:mobileConnect};
  function render(key,mount){
    if(!mount||!desktop[key])return;
    mounted.set(mount,key);mount.classList.add('v49-diagram-scene');mount.dataset.scene=key;
    const narrow=matchMedia('(max-width:760px)').matches;const id='arad49d-'+(++serial);
    const title={isolate:'SPN: independent device paths to permitted services',accelerate:'AMLI: separate workload paths across five resource layers',connect:'Connect AI: field connectivity, IoT collection and AI analysis'}[key];
    mount.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${narrow?'0 0 640 950':'0 0 1280 750'}" role="img" aria-labelledby="${id}-title"><title id="${id}-title">${title}</title>${defs(id)}${(narrow?mobile:desktop)[key](id)}</svg>`;
    mount.dataset.layout=narrow?'mobile':'desktop';
    return {key,layout:mount.dataset.layout,id};
  }
  const mq=matchMedia('(max-width:760px)');mq.addEventListener('change',()=>{for(const [el,key] of mounted){if(el.isConnected)render(key,el);else mounted.delete(el);}});
  window.ARADDiagramsV49={render};
})();
