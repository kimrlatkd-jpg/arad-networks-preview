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
    if (!header.contains(event.target) || event.target.closest('.arad-submenu a, .arad-contact-link')) closeMenus();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const opened = menus.find(menu => menu.open);
    if (!opened) return;
    opened.open = false;
    opened.querySelector('summary').focus();
  });

  const newsletter = document.querySelector('[data-newsletter]');
  newsletter?.addEventListener('submit', event => {
    event.preventDefault();
    const email = newsletter.elements.email.value.trim();
    const isEnglish = document.documentElement.lang === 'en';
    const subject = isEnglish ? 'ARAD newsletter subscription request' : '아라드 뉴스레터 구독 요청';
    const body = (isEnglish ? 'Please send the ARAD newsletter to ' : '아라드 뉴스레터 구독 이메일 주소입니다. ') + email;
    window.location.href = newsletter.getAttribute('action') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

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
