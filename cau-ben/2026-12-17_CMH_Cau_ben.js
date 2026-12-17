(() => {
  const header = document.querySelector('.port-header');
  const toggle = header.querySelector('.menu-toggle');
  const links = [...header.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const hero = document.querySelector('.port-hero');
  const images = [...hero.querySelectorAll('.panorama img')];
  const controls = hero.querySelector('.controls');
  const keys = [...controls.querySelectorAll('.slide-key')];
  const playback = controls.querySelector('.playback');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let slide = 0;

  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !toggle.contains(event.target)) menu(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) menu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 739px)').addEventListener('change', () => menu(false));

  // Follow the section at the top of the reading area, even after an accordion resizes.
  function updateHeader() {
    const marker = header.offsetHeight + Math.min(160, innerHeight * .24);
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
    if (atEnd) {
      const target = document.getElementById(location.hash.slice(1));
      const index = sections.findIndex(section => section.contains(target));
      current = index >= 0 && target.getBoundingClientRect().top >= header.offsetHeight - 2
        ? index : sections.length - 1;
    }
    header.classList.toggle('solid', scrollY > 18);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  let pending = false;
  function refresh() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      updateHeader();
    });
  }
  window.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  new ResizeObserver(refresh).observe(document.body);
  updateHeader();

  function showSlide(index) {
    slide = (index + images.length) % images.length;
    images.forEach((image, i) => {
      const selected = i === slide;
      image.classList.toggle('active', selected);
      image.setAttribute('aria-hidden', String(!selected));
      keys[i].setAttribute('aria-pressed', String(selected));
    });
  }

  // Let the visible progress bar drive the slideshow so pauses stay in sync.
  controls.hidden = false;
  controls.addEventListener('animationend', event => {
    if (event.animationName === 'bar-draw' && event.target === keys[slide] && !reduceMotion.matches) {
      showSlide(slide + 1);
    }
  });
  keys.forEach((key, i) => key.addEventListener('click', () => showSlide(i)));
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(slide + (event.key === 'ArrowLeft' ? -1 : 1));
    keys[slide].focus();
  });
  playback.addEventListener('click', () => {
    const paused = hero.classList.toggle('paused');
    playback.setAttribute('aria-label', paused ? 'Tiếp tục trình chiếu' : 'Tạm dừng trình chiếu');
  });

  let touchStart;
  hero.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.4)) {
      if (event.cancelable) event.preventDefault();
      showSlide(slide + (dx < 0 ? 1 : -1));
    }
    touchStart = null;
  });

  let inView = true;
  function syncVisibility() {
    hero.classList.toggle('offscreen', !inView || document.hidden);
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncVisibility();
  }).observe(hero);
  document.addEventListener('visibilitychange', syncVisibility);

  // Open nested service links and customer shortcuts before the browser scrolls.
  function openTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.matches('details')) return;
    const service = target.closest('[name="service"]');
    if (service) service.open = true;
    target.open = true;
  }
  document.querySelector('.shortcuts').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) openTarget(link.hash);
  });
  window.addEventListener('hashchange', () => {
    openTarget(location.hash);
    refresh();
  });
  openTarget(location.hash);
})();
