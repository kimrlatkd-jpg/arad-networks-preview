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
    let s=`<ellipse cx="690" cy="420" rx="420" ry="280" fill="url(#${id}-pool)"/>`;
    s+=text(27,42,'Device-level connections','v49d-heading');
    s+=hardware('controller',538,44,288,66)+text(681,143,'SPN Controller','v49d-label','middle');
    s+=text(681,171,'Policy & tunnel control','v49d-small','middle');
    s+=line('M681 183V217M681 196H256V217','v49d-control');
    s+=text(25,201,'Devices','v49d-heading')+text(194,201,'Point Gateway','v49d-heading')+text(1030,201,'Services','v49d-heading');
    s+=plate(187,217,139,448,id)+plate(483,217,408,448,id);
    s+=hardware('gateway',537,239,300,49)+text(687,322,'Service Gateway','v49d-label','middle');
    s+=text(687,348,'One VRF per device','v49d-small','middle');
    const labels=['Camera A','Camera B','Sensor A','Sensor B','Control A','Control B'];
    labels.forEach((label,i)=>{
      const y=240+i*70,cy=y+24,vy=384+i*46,c=colors[Math.floor(i/2)];
      s+=plate(25,y,133,48,id)+text(91,cy+7,label,'v49d-small','middle');
      s+=route(`M158 ${cy}H204`,id,7,.45+i*.07,c,5);
      s+=plate(204,y,105,48,id)+text(256,cy+7,`PG ${i+1}`,'v49d-small','middle');
      s+=route(`M309 ${cy}C391 ${cy} 406 ${vy} 505 ${vy}`,id,11,.6+i*.07,c,8);
      s+=plate(505,vy-17,364,34,id,.25+i*.06);
      s+=line(`M519 ${vy}H607M768 ${vy}H856`,'v49d-guide')+text(686,vy+6,`VRF ${i+1}`,'v49d-small','middle');
      s+=dot(505,vy,c)+dot(869,vy,c);
    });
    const services=[{y:305,label:'Operations'},{y:443,label:'Telemetry'},{y:581,label:'Management'}];
    services.forEach(n=>s+=serverIcon(1030,n.y,n.label,id,225));
    [0,1,2,3,4,5].forEach(i=>{const from=384+i*46,to=services[Math.floor(i/2)].y+46;s+=route(`M869 ${from}C938 ${from} 972 ${to} 1030 ${to}`,id,9,1+i*.08,colors[Math.floor(i/2)],7);});
    s+=route('M869 384C969 384 958 627 1030 627',id,5,1.7,colors[0],3);
    s+=text(404,707,'Encrypted tunnels','v49d-small','middle');
    s+=text(1045,707,'Permitted destinations','v49d-small','middle');
    s+=text(27,742,'Equipment illustrations · functional architecture','v49d-note');
    return s;
  }
  function workload(x,y,label,sub,id,w=205){return `${plate(x,y,w,83,id)}${text(x+24,y+35,label)}${text(x+24,y+61,sub,'v49d-small')}`;}
  function accelerate(id){
    let s=`<ellipse cx="745" cy="405" rx="480" ry="280" fill="url(#${id}-pool)"/>`;
    s+=text(29,43,'AI workloads','v49d-heading')+text(1249,43,'Software-defined isolation','v49d-heading','end');
    s+=plate(493,70,553,122,id);
    s+=text(769,109,'AMLI software control plane','v49d-label','middle');
    s+=text(769,144,'Bind · Reclaim · Attest','v49d-small','middle');
    s+=text(769,173,'Tenant policy, reservations & evidence','v49d-small','middle');
    s+=line('M769 201V218H1210M769 218H343','v49d-control');
    const layerX=[343,524,705,886,1067];
    const names=['Fabric','NIC','Storage','Host','GPU'];
    layerX.forEach((x,j)=>{
      s+=line(`M${x+84} 218V237`,'v49d-control');
      s+=plate(x,237,168,384,id,.2+j*.05);
      s+=text(x+84,274,names[j],'v49d-label','middle');
    });
    [324,436,548].forEach((y,i)=>{
      const c=colors[i],letter=String.fromCharCode(65+i);
      s+=workload(29,y-12,`Workload ${letter}`,`Tenant ${letter}`,id,207);
      s+=route(`M236 ${y+29}C283 ${y+29} 286 ${y-17} 327 ${y-17}H1245`,id,12,.65+i*.18,c,7);
      layerX.forEach((x,j)=>{
        s+=line(`M${x+84} ${y-17}V${y}`,'v49d-guide');
        s+=plate(x+13,y,142,65,id,.35+i*.1+j*.025);
        s+=`<rect x="${x+19}" y="${y+6}" width="130" height="53" rx="2" fill="${c}" fill-opacity=".035"/>`;
        s+=text(x+84,y+28,`Tenant ${letter}`,'v49d-small','middle');
        s+=text(x+84,y+50,'Reserved','v49d-tiny','middle');
        s+=dot(x+84,y,c);
      });
    });
    s+=text(345,669,'One reservation spans all five resource layers.','v49d-small');
    s+=text(345,699,'Allocate together. Recover together. Record the evidence.','v49d-small');
    s+=line('M29 724H1251','v49d-guide');
    s+=text(29,746,'Tenant resource reservations','v49d-note');
    s+=hardware('gpu',1050,636,158,71);
    s+=`<a href="https://furiosa.ai/rngd" target="_blank" rel="noopener noreferrer" aria-label="Furiosa RNGD NPU illustration only, integration not specified">${text(1251,746,'Furiosa RNGD · NPU reference only ↗','v49d-note','end')}</a>`;
    return s;
  }
  function connect(id){
    let s=`<ellipse cx="642" cy="391" rx="490" ry="327" fill="url(#${id}-pool)"/>`;
    s+=text(40,39,'From connectivity to software services','v49d-heading');
    s+=plate(400,68,480,94,id)+text(640,107,'AI application services','v49d-label','middle')+text(640,137,'Video · Environment · Operations','v49d-small','middle');
    s+=plate(292,238,696,94,id)+text(640,276,'IoT data collection','v49d-label','middle')+text(640,307,'Data services above the connectivity infrastructure','v49d-small','middle');
    s+=verticalRoute('M640 238V162',id,1.3,colors[0],15);
    const nodes=[{x:36,mid:210,label:'Power-line access',sub:'PLC · Master & remote units',type:'plc',field:'Existing power lines',c:colors[2]},{x:466,mid:640,label:'Wi-Fi mesh access',sub:'Interconnected wireless nodes',type:'wifi',field:'Wireless mesh links',c:colors[1]},{x:896,mid:1070,label:'Private 5G access',sub:'Core · Radio · Terminals',type:'edge',field:'Dedicated site network',c:colors[0]}];
    nodes.forEach((n,i)=>{
      s+=plate(n.x,466,348,200,id);
      s+=hardware(n.type,n.x+88,517,172,112);
      s+=text(n.mid,498,n.label,'v49d-label','middle')+text(n.mid,651,n.sub,'v49d-small','middle');
      s+=verticalRoute(`M${n.mid} 466V415C${n.mid} 366 ${i===0?450:i===1?640:830} 383 ${i===0?450:i===1?640:830} 332`,id,.7+i*.14,n.c,12);
      s+=dot(n.mid,466,n.c);
      s+=line(`M${n.mid} 666V689`,'v49d-control');
      s+=text(n.mid,718,n.field,'v49d-small','middle');
    });
    s+=text(40,746,'Equipment illustrations · connectivity methods, not specific product models','v49d-note');
    return s;
  }
  function mobileIsolate(id){
    let s=plate(24,14,592,101,id)+hardware('controller',42,30,224,57);
    s+=text(435,57,'SPN Controller','v49d-label','middle')+text(435,87,'Policy & tunnel control','v49d-small','middle');
    s+=line('M605 115H630V425H616M630 269H607','v49d-control');
    s+=text(24,160,'Field devices','v49d-heading');
    const cols=[{x:24,mid:112,device:'Camera',service:'Operations'},{x:232,mid:320,device:'Sensor',service:'Telemetry'},{x:440,mid:528,device:'Control device',service:'Management'}];
    cols.forEach((n,i)=>{
      s+=plate(n.x,185,176,63,id)+text(n.mid,224,n.device,'v49d-small','middle');
      s+=verticalRoute(`M${n.mid} 248V287`,id,.4+i*.1,colors[i],7);
      s+=plate(n.x,287,176,65,id)+text(n.mid,315,'Point Gateway','v49d-small','middle')+text(n.mid,339,`PG ${i+1}`,'v49d-tiny','middle');
      s+=verticalRoute(`M${n.mid} 352V431`,id,.65+i*.1,colors[i],8);
    });
    s+=text(320,399,'Dedicated encrypted tunnels','v49d-small','middle');
    s+=plate(24,431,592,252,id)+hardware('gateway',166,454,308,51);
    s+=text(320,540,'Service Gateway · Independent VRFs','v49d-small','middle');
    cols.forEach((n,i)=>{
      s+=dot(n.mid,431,colors[i])+verticalRoute(`M${n.mid} 552V570`,id,.9+i*.1,colors[i],8);
      s+=plate(n.x+12,570,152,65,id)+text(n.mid,609,`VRF ${i+1}`,'v49d-label','middle');
      s+=verticalRoute(`M${n.mid} 635V804`,id,1.2+i*.1,colors[i],9);
      s+=dot(n.mid,635,colors[i]);
      s+=plate(n.x,804,176,80,id)+text(n.mid,838,n.service,'v49d-small','middle')+text(n.mid,867,'Permitted service','v49d-tiny','middle');
    });
    s+=text(320,930,'Equipment illustrations · functional architecture','v49d-note','middle');
    return s;
  }
  function mobileAccelerate(id){
    let s=plate(24,16,592,118,id)+text(320,57,'AMLI software control plane','v49d-label','middle');
    s+=text(320,91,'Bind · Reclaim · Attest','v49d-small','middle')+text(320,119,'Tenant policy, reservations & evidence','v49d-small','middle');
    s+=line('M320 142V163H600M320 163H40','v49d-control');
    [24,232,440].forEach((x,i)=>{
      const c=colors[i],l=String.fromCharCode(65+i);
      s+=line(`M${x+88} 163V190`,'v49d-control');
      s+=plate(x,190,176,72,id)+text(x+88,220,`Workload ${l}`,'v49d-label','middle')+text(x+88,247,`Tenant ${l}`,'v49d-small','middle');
      s+=verticalRoute(`M${x+88} 271C${x+88} 289 ${276+i*132} 295 ${276+i*132} 329V795`,id,.55+i*.15,c,6);
    });
    s+=text(24,315,'Five resource layers','v49d-heading');
    ['Fabric','NIC','Storage','Host','GPU'].forEach((label,j)=>{
      const y=343+j*91;
      s+=plate(24,y,592,70,id,.25+j*.08)+text(54,y+42,label,'v49d-label');
      [220,352,484].forEach((x,i)=>{
        const c=colors[i];
        s+=plate(x,y+10,112,48,id,.3+j*.08+i*.035);
        s+=`<rect x="${x+6}" y="${y+16}" width="100" height="36" rx="2" fill="${c}" fill-opacity=".045"/>`;
        s+=text(x+56,y+41,`Tenant ${String.fromCharCode(65+i)}`,'v49d-tiny','middle');
        s+=dot(x+56,y+10,c);
      });
    });
    s+=text(24,838,'One reservation, all five layers.','v49d-label');
    s+=text(24,872,'Allocate · Recover · Record','v49d-small');
    s+=hardware('gpu',467,815,145,64);
    s+=line('M24 899H616','v49d-guide');
    s+=`<a href="https://furiosa.ai/rngd" target="_blank" rel="noopener noreferrer" aria-label="Furiosa RNGD NPU illustration only, integration not specified">${text(320,933,'Furiosa RNGD · NPU reference only ↗','v49d-note','middle')}</a>`;return s;
  }
  function mobileConnect(id){
    let s=plate(100,20,440,102,id)+text(320,63,'AI application services','v49d-label','middle')+text(320,96,'Video · Environment · Operations','v49d-small','middle');
    s+=plate(68,204,504,91,id)+text(320,247,'IoT data collection','v49d-label','middle')+text(320,278,'Data services above the network','v49d-small','middle');
    s+=verticalRoute('M320 204V122',id,1.35,colors[0],13);
    const nodes=[{y:400,label:'Power-line access',sub:'PLC · Master & remote units',type:'plc'},{y:591,label:'Wi-Fi mesh access',sub:'Wireless mesh nodes',type:'wifi'},{y:782,label:'Private 5G access',sub:'Core · Radio · Terminals',type:'edge'}];
    nodes.forEach((n,i)=>{s+=plate(135,n.y-42,481,147,id)+hardware(n.type,146,n.y-29,147,120)+text(310,n.y+9,n.label,'v49d-label')+text(310,n.y+45,n.sub,'v49d-small');s+=verticalRoute(`M135 ${n.y+29}H104C74 ${n.y+29} 73 ${n.y+10} 73 ${n.y-12}V346C73 316 145 317 188 295`,id,.65+i*.18,colors[i],9);s+=dot(135,n.y+29,colors[i]);});
    s+=text(320,933,'Equipment illustrations · connectivity methods','v49d-note','middle');
    return s;
  }
  const desktop = {isolate,accelerate,connect};
  const mobile = {isolate:mobileIsolate,accelerate:mobileAccelerate,connect:mobileConnect};
  function render(key,mount){
    if(!mount||!desktop[key])return;
    mounted.set(mount,key);mount.classList.add('v49-diagram-scene');mount.dataset.scene=key;
    const narrow=matchMedia('(max-width:760px)').matches;const id='arad49d-'+(++serial);
    const title={isolate:'SPN: field devices through Point Gateways and encrypted tunnels to independent Service Gateway VRFs and permitted services. SPN Controller manages policy through a separate control plane.',accelerate:'AMLI software: tenant reservations span fabric, NIC, storage, host and GPU resources. Furiosa RNGD is a separate NPU illustration, not a confirmed AMLI integration.',connect:'Connectivity methods illustrated by conceptual equipment, with separate IoT data collection and AI application services. PLC means power-line communication.'}[key];
    mount.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${narrow?'0 0 640 950':'0 0 1280 750'}" role="img" aria-labelledby="${id}-title"><title id="${id}-title">${title}</title>${defs(id)}${(narrow?mobile:desktop)[key](id)}</svg>`;
    mount.dataset.layout=narrow?'mobile':'desktop';
    return {key,layout:mount.dataset.layout,id};
  }
  const mq=matchMedia('(max-width:760px)');mq.addEventListener('change',()=>{for(const [el,key] of mounted){if(el.isConnected)render(key,el);else mounted.delete(el);}});
  window.ARADDiagramsV49={render};
})();
