(() => {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

  function label(x, y, value, size = 27, anchor = 'middle') {
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="diagram-label" style="font-size:${size}px">${escape(value)}</text>`;
  }

  function box(x, y, width, height, value, delay = 1.1, size = 27) {
    return `<g class="diagram-node" style="--delay:${delay}s"><rect x="${x + 5}" y="${y + 7}" width="${width}" height="${height}" rx="5" class="diagram-depth"/><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="5" class="diagram-box"/>${label(x + width / 2, y + height / 2 + 9, value, size)}</g>`;
  }

  function line(path, delay, extra = '') {
    return `<path d="${path}" class="diagram-route diagram-line ${extra}" pathLength="1" style="--delay:${delay}s"/>`;
  }

  function bundle(path, delay = 1.4, vertical = false) {
    let result = `<path d="${path}" class="diagram-halo diagram-line" pathLength="1" style="--delay:${delay}s;stroke-width:14;stroke-opacity:.18"/>`;
    for (let index = 0; index < 7; index++) {
      const offset = (index - 3) * 1.35;
      result += `<g transform="translate(${vertical ? offset : 0},${vertical ? 0 : offset})">${line(path, delay + index * .025, index === 3 ? '' : 'diagram-hair')}</g>`;
    }
    return result + `<path d="${path}" class="diagram-flow" style="stroke-width:2.8;stroke-dasharray:5 62"/>`;
  }

  function contact(x, y, key, delay = 1.8) {
    return `<g class="diagram-node" style="--delay:${delay}s"><circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#adcae3" stroke-opacity=".25"/><circle cx="${x}" cy="${y}" r="3.8" fill="#e2eef9" filter="url(#mobile-glow-${key})"/></g>`;
  }

  function isolate() {
    let routes = '', nodes = '';
    const rows = [142, 236, 330];
    rows.forEach((y, index) => {
      const name = String.fromCharCode(65 + index);
      routes += bundle(`M208 ${y + 28}H286`, 1.35 + index * .13);
      routes += bundle(`M478 ${y + 28}H558`, 1.6 + index * .13);
      routes += line(`M390 84V112H250V${y + 28}H286`, 1.15 + index * .12, 'diagram-subtle');
      const anchorX = 237 + index * 139;
      const departureX = 310 + index * 70;
      routes += bundle(`M${departureX} ${y + 56}V404C${departureX} 448 ${anchorX} 451 ${anchorX} 530`, 1.85 + index * .1, true);
      routes += contact(anchorX, 530, 'isolate', 2 + index * .1);
      nodes += box(28, y, 180, 56, `Devices ${name}`, 1.05 + index * .12, 26);
      nodes += box(286, y, 192, 56, `VRF ${name}`, 1.25 + index * .12, 28);
      nodes += box(558, y, 194, 56, `Service ${name}`, 1.5 + index * .12, 26);
    });
    return `<path d="M262 124H495L520 410H238Z" class="diagram-floor diagram-node" style="--delay:1s"/>${routes}${nodes}${box(222, 24, 336, 60, 'SPN Controller', .95, 29)}`;
  }

  function accelerate() {
    const layers = ['L1  Fabric', 'L2  NIC', 'L3  Storage', 'L4  Host', 'L5  GPU'];
    const columns = [420, 532, 644];
    let planes = '', routes = '', nodes = '';
    layers.forEach((name, index) => {
      const y = 176 + index * 49;
      planes += `<g class="diagram-node" style="--delay:${1.15 + index * .1}s"><path d="M58 ${y}H710L724 ${y + 40}H44Z" class="diagram-floor"/><path d="M58 ${y + 8}H710L724 ${y + 48}H44Z" class="diagram-depth"/>${label(88, y + 29, name, 27, 'start')}</g>`;
      columns.forEach((x, column) => {
        nodes += `<rect x="${x - 22}" y="${y + 13}" width="44" height="16" rx="3" class="diagram-node" style="--delay:${1.65 + index * .1 + column * .08}s" fill="#94b8d7" fill-opacity="${.12 + column * .07}" stroke="#c5dbed" stroke-opacity=".65" stroke-width="1.2"/>`;
      });
    });
    columns.forEach((x, index) => {
      const endX = 285 + index * 105;
      routes += bundle(`M${x} 159V426C${x} 463 ${endX} 461 ${endX} 538`, 1.35 + index * .16, true);
      nodes += label(x, 151, String.fromCharCode(65 + index), 26);
      nodes += contact(endX, 538, 'accelerate', 2.1 + index * .1);
    });
    return `${planes}${routes}${nodes}${box(142, 20, 496, 60, 'AMLI Control Plane', .95, 29)}<g class="diagram-node" style="--delay:1.1s">${label(390, 116, 'BIND · RECLAIM · ATTEST', 24)}${label(88, 151, 'Tenants', 26, 'start')}</g>`;
  }

  function connect() {
    const branches = [
      { x: 132, name: 'PLC', endX: 112, endY: 665 },
      { x: 390, name: 'Wi-Fi mesh', endX: 364, endY: 539 },
      { x: 648, name: 'Private 5G', endX: 627, endY: 533 }
    ];
    let routes = bundle('M390 126V82', 1.8, true), nodes = '';
    branches.forEach((branch, index) => {
      routes += bundle(`M${branch.endX} ${branch.endY}C${branch.endX} 438 ${branch.x} 412 ${branch.x} 326`, 1.15 + index * .15, true);
      routes += bundle(`M${branch.x} 266C${branch.x} 222 390 228 390 186`, 1.55 + index * .15, true);
      routes += contact(branch.endX, branch.endY, 'connect', 1.45 + index * .15);
      nodes += box(branch.x - 104, 266, 208, 60, branch.name, 1.05 + index * .15, 26);
    });
    return `<path d="M62 240H718L746 350H34Z" class="diagram-floor diagram-node" style="--delay:1.15s"/><path d="M62 248H718L746 358H34Z" class="diagram-depth diagram-node" style="--delay:1.15s"/>${routes}${nodes}${box(182, 126, 416, 60, 'IoT data collection', 1.1, 29)}${box(236, 22, 308, 60, 'AI analysis', .95, 29)}`;
  }

  const diagrams = { isolate, accelerate, connect };
  const descriptions = {
    isolate: 'SPN Controller manages three device paths through independent VRF routing spaces to services.',
    accelerate: 'Three tenants have distinct paths through Fabric, NIC, Storage, Host and GPU. AMLI manages binding, reclaim and attestation.',
    connect: 'PLC, Wi-Fi mesh and Private 5G connect field devices for IoT data collection and AI analysis.'
  };

  window.ARADMobileDiagramV48 = key => {
    if (!diagrams[key]) return '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 760" role="img" aria-label="${escape(descriptions[key])}" focusable="false"><defs><filter id="mobile-glow-${key}" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${diagrams[key]()}</svg>`;
  };
})();
