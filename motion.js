(() => {
  'use strict';
  const medium = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (medium.matches || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  const observed = new WeakSet();
  const targets = new WeakMap();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      (targets.get(target)||[]).forEach(el => el.classList.add('entered'));
      observer.unobserve(target);
      targets.delete(target);
    });
  }, {threshold: 0.1, rootMargin: '0px 0px -28px 0px'});
  function reveal(el, kind, delay = 0) {
    if (!el || observed.has(el)) return;
    observed.add(el);
    el.dataset.motion = kind;
    el.style.setProperty('--delay', delay + 'ms');
    const proxy = /^(heading|image|card)$/.test(kind) ? el.parentElement : el;
    const group = targets.get(proxy) || [];
    group.push(el);
    targets.set(proxy,group);
    observer.observe(proxy);
  }
  document.querySelectorAll('.section h2').forEach(el => reveal(el, 'heading'));
  document.querySelectorAll('.section-kicker, .section-desc, .tour-controls, .tour-foot').forEach(el => reveal(el, 'text', 80));
  reveal(document.querySelector('.about-photo'), 'image');
  document.querySelectorAll('.about-copy>p, .about-copy>.button').forEach((el,i) => reveal(el,'text',Math.min(i*85,240)));
  document.querySelectorAll('.report-card').forEach((el,i) => reveal(el,'card',i*115));
  document.querySelectorAll('.contact-grid>div').forEach((el,i) => reveal(el,'text',i*130));
  const list = document.querySelector('#tour-list');
  function rows() {
    list.querySelectorAll('.tour-row').forEach((el,i) => {
      reveal(el,'row',Math.min(i*45,180));
    });
  }
  rows();
  new MutationObserver(rows).observe(list,{childList:true});
  root.classList.add('motion-ready');

  const rail = document.querySelector('.scroll-progress');
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.about-photo');
  let scheduled = false;
  function paint() {
    scheduled = false;
    const y = window.scrollY, viewport = window.innerHeight;
    const scrollable = document.documentElement.scrollHeight - viewport;
    rail.style.transform = 'scaleX(' + Math.min(1, Math.max(0,scrollable > 0 ? y/scrollable : 0)) + ')';
    header.classList.toggle('scrolled',y > 24);
    const heroRect = hero.getBoundingClientRect();
    if (heroRect.bottom > 0) {
      const travel = Math.max(0, -heroRect.top);
      hero.style.setProperty('--hero-shift',Math.min(96,travel*.18)+'px');
      hero.style.setProperty('--copy-shift',Math.min(42,travel*.07)+'px');
      hero.style.setProperty('--copy-opacity',Math.max(.5,1-travel/1200).toFixed(3));
    }
    const rect = portrait.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < viewport) {
      const t = Math.max(-1, Math.min(1, (rect.top + rect.height/2 - viewport/2) / viewport));
      portrait.style.setProperty('--about-image-shift', Math.round(t*30)+'px');
    }
  }
  function queue() { if (!scheduled) { scheduled = true; requestAnimationFrame(paint); } }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize',queue,{passive:true});
  paint();
  // Keyboard navigation must never leave the focused control visually hidden.
  document.addEventListener('focusin', e => {
    const target = e.target.closest('[data-motion]');
    if(target) { target.classList.add('entered'); }
  });
})();
