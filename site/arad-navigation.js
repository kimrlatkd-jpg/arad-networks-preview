(() => {
  const header = document.querySelector('.arad-header');
  if (!header) return;
  const menus = [...header.querySelectorAll('details')];

  function closeMenus(keep) {
    for (const menu of menus) if (menu !== keep) menu.open = false;
  }

  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if (menu.open) closeMenus(menu);
    });
  }

  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('.arad-submenu a')) closeMenus();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const opened = menus.find(menu => menu.open);
    if (!opened) return;
    opened.open = false;
    opened.querySelector('summary').focus();
  });

  const updateBusiness = key => {
    header.querySelector('.arad-connect-menu')?.toggleAttribute('data-current', key === 'connect');
    for (const link of header.querySelectorAll('[data-topic-link]')) {
      if (link.dataset.topicLink === key) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const currentBusiness = window.ARADHomeV49?.getState().active;
  if (currentBusiness) updateBusiness(currentBusiness);
  document.addEventListener('arad:business-change', event => updateBusiness(event.detail.key));

  const partners = document.querySelector('.arad-partner-band');
  if (partners) {
    const track = partners.querySelector('.arad-logo-track');
    const sequence = partners.querySelector('.arad-logo-set');
    const pause = partners.querySelector('.arad-logo-pause');
    const setSpeed = () => {
      const width = sequence.getBoundingClientRect().width;
      track.style.setProperty('--logo-duration', `${width / 36}s`);
    };
    setSpeed();
    new ResizeObserver(setSpeed).observe(sequence);
    track.classList.add('is-moving');
    pause.hidden = false;
    pause.addEventListener('click', () => {
      const paused = pause.getAttribute('aria-pressed') !== 'true';
      pause.setAttribute('aria-pressed', String(paused));
      partners.classList.toggle('is-paused', paused);
    });
  }

  const opening = document.querySelector('.arad-opening-copy');
  const business = document.getElementById('business');
  if (!opening || !business) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let cancelScroll;
  opening.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || reducedMotion.matches) return;

    event.preventDefault();
    cancelScroll?.();
    const from = window.scrollY;
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const to = Math.max(0, from + business.getBoundingClientRect().top - inset);
    const distance = to - from;
    const duration = Math.min(1120, 620 + Math.abs(distance) * .4);
    const start = performance.now();
    const interrupt = new AbortController();
    let frame;

    if (location.hash !== opening.hash) history.pushState(null, '', opening.hash);
    function stop() {
      cancelAnimationFrame(frame);
      interrupt.abort();
      cancelScroll = undefined;
    }
    function scroll(now) {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      const ease = (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo(0, from + distance * ease);
      if (progress < 1) {
        frame = requestAnimationFrame(scroll);
      } else {
        stop();
        business.focus({ preventScroll: true });
      }
    }
    cancelScroll = stop;
    window.addEventListener('wheel', stop, { passive: true, signal: interrupt.signal });
    window.addEventListener('touchstart', stop, { passive: true, signal: interrupt.signal });
    window.addEventListener('popstate', stop, { signal: interrupt.signal });
    window.addEventListener('keydown', event => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape', 'Tab'].includes(event.key)) stop();
    }, { signal: interrupt.signal });
    frame = requestAnimationFrame(scroll);
  });
})();
