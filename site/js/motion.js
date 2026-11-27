// Pulso — direção de movimento (GSAP + ScrollTrigger + SplitText + DrawSVG + Lenis).
// Só roda com html.motion (o usuário não pediu movimento reduzido).
function pulsoMotion() {
  const root = document.documentElement;
  const done = () => root.classList.remove('is-loading');
  if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) { done(); return; }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger, window.SplitText, window.DrawSVGPlugin);
  gsap.defaults({ ease: 'expo.out', duration: 1.2 });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const mm = gsap.matchMedia();
  const DESKTOP = '(min-width: 1180px)';

  // --- Smooth scroll (Lenis) -------------------------------------------------
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = a.getAttribute('href') === '#topo' ? 0 : $(a.getAttribute('href'));
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    });
  }

  // --- Preloader + intro ---------------------------------------------------
  const split = (el, type = 'words,chars') =>
    window.SplitText ? new window.SplitText(el, { type, wordsClass: 'word', charsClass: 'char', tag: 'span' }) : null;

  const heroLines = $$('.hero__title .px');
  const heroSplits = heroLines.map((l) => split(l));
  const heroChars = heroSplits.flatMap((s) => (s ? s.chars : []));

  const loader = $('[data-loader]');
  const count = { v: 0 };
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (loader) {
    intro
      .to(count, {
        v: 100, duration: 1.4, ease: 'power2.inOut',
        onUpdate: () => { $('[data-loader-count]').textContent = String(Math.round(count.v)).padStart(3, '0'); },
      }, 0)
      .to('[data-loader-bar]', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '+=.15')
      .set(loader, { display: 'none' });
  }

  intro
    .add(() => { done(); window.dispatchEvent(new Event('pulso:intro')); }, loader ? '-=0.9' : 0)
    .from('.nav', { yPercent: -100, duration: 1 }, '<')
    .from(heroChars, {
      yPercent: 105, rotationX: -88, opacity: 0, duration: 1.4,
      stagger: { each: 0.028, from: 'start' },
    }, '<+0.1')
    .from('.hero__meta > *', { y: 16, opacity: 0, stagger: 0.07, duration: 0.9 }, '<+0.2')
    .from('.pulse-base', { drawSVG: '0%', duration: 2.2, ease: 'power2.inOut' }, '<')
    .from(['.hero__lead p', '.hero__lead .tags > *', '.hero__scroll', '.hero__freq'], {
      y: 24, opacity: 0, stagger: 0.06, duration: 1,
    }, '<+0.5')
    .add(() => lenis && lenis.start(), '<');

  // --- Helpers de cena -----------------------------------------------------
  const reveal = (targets, vars = {}, trigger) =>
    gsap.from(targets, {
      y: 40, opacity: 0, duration: 1.1, stagger: 0.08, ...vars,
      scrollTrigger: { trigger: trigger || targets, start: 'top 85%', toggleActions: 'play none none reverse' },
    });

  // Índices de seção: a régua corre da esquerda para a direita
  $$('.idx, .exp__idx').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'expo.inOut',
      scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
    });
  });

  // Títulos display: linhas sobem de dentro, letra por letra
  ['.eco__title', '.exp__title', '.ops__title', '.contact__title'].forEach((sel) => {
    const h = $(sel);
    if (!h) return;
    const chars = $$('.px', h).flatMap((l) => { const s = split(l); return s ? s.chars : [l]; });
    gsap.from(chars, {
      yPercent: 100, rotationX: -70, opacity: 0, duration: 1.2, stagger: 0.018,
      scrollTrigger: { trigger: h, start: 'top 80%', toggleActions: 'play none none reverse' },
    });
  });

  // --- 01 Hero: a composição se desmonta ao rolar ------------------------------
  mm.add(DESKTOP, () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#topo', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    tl.to(heroLines[0], { xPercent: -14, ease: 'none' }, 0)
      .to(heroLines[1], { xPercent: 10, ease: 'none' }, 0)
      .to(heroLines[2], { xPercent: -6, yPercent: 30, ease: 'none' }, 0)
      .to('.hero__title', { opacity: 0.15, ease: 'none' }, 0)
      .to(['.hero__lead', '.hero__scroll', '.hero__freq', '.hero__meta'], { y: -80, opacity: 0, ease: 'none' }, 0)
      .to('.hero__pulse', { scaleY: 2.4, opacity: 0.2, ease: 'none' }, 0);
  });

  // Marquee reage à velocidade do scroll
  const skew = gsap.quickTo('.marquee__group', 'skewX', { duration: 0.4, ease: 'power3' });
  ScrollTrigger.create({
    onUpdate: (self) => skew(gsap.utils.clamp(-14, 14, self.getVelocity() / -160)),
  });

  // --- 02 Manifesto --------------------------------------------------------
  const mLines = $$('.manifesto__title .px');
  mm.add(DESKTOP, () => {
    const offsets = [-260, 340, -420, 280, -200];
    gsap.timeline({ scrollTrigger: { trigger: '#manifesto', start: 'top 85%', end: 'top 5%', scrub: 0.8 } })
      .from(mLines, { x: (i) => offsets[i], opacity: 0, ease: 'power2.out', stagger: 0.05 }, 0);
    gsap.from('.manifesto__fig img', {
      yPercent: -12, ease: 'none',
      scrollTrigger: { trigger: '#manifesto', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  mm.add('(max-width: 1179px)', () => {
    gsap.from(mLines, {
      x: (i) => (i % 2 ? 60 : -60), opacity: 0, stagger: 0.08, duration: 1.1,
      scrollTrigger: { trigger: '.manifesto__title', start: 'top 80%', toggleActions: 'play none none reverse' },
    });
  });
  gsap.timeline({ scrollTrigger: { trigger: '.manifesto__fig', start: 'top 85%', end: 'top 25%', scrub: 0.8 } })
    .fromTo('.manifesto__fig', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
    .from('.manifesto__fig img', { scale: 1.35, ease: 'none' }, 0);
  gsap.from('.strike', {
    scaleX: 0, transformOrigin: '0% 50%', duration: 1, ease: 'expo.inOut',
    scrollTrigger: { trigger: '.strike', start: 'top 75%', toggleActions: 'play none none reverse' },
  });
  reveal(['.manifesto__body > *', '.manifesto__note'], {}, '.manifesto__body');

  // --- 03 Ecossistema --------------------------------------------------------
  $$('.eco .card').forEach((card, i) => {
    gsap.from(card, {
      y: 180, rotation: i % 2 ? 4 : -4, opacity: 0, duration: 1.4,
      scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' },
    });
    gsap.from($$('.card__body > *, .list li, .card__tags > *', card), {
      y: 24, opacity: 0, stagger: 0.05, duration: 0.9, delay: 0.25,
      scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
    });
    const ghost = $('.card__ghost', card);
    if (ghost) {
      gsap.fromTo(ghost, { yPercent: 25 }, {
        yPercent: -20, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
  });
  gsap.fromTo('.card__ticket', { rotation: 22, y: 120 }, {
    rotation: 6, y: 0, ease: 'none',
    scrollTrigger: { trigger: '.card--dark', start: 'top 90%', end: 'center 45%', scrub: 0.8 },
  });
  gsap.to('.card__rings circle', {
    scale: 1.12, transformOrigin: '50% 50%', opacity: 0.25, duration: 60 / 128, ease: 'sine.inOut',
    repeat: -1, yoyo: true, stagger: { each: 0.06 },
  });
  mm.add(DESKTOP, () => {
    gsap.from('.eco__links path', {
      opacity: 0, x: -30, stagger: 0.3, duration: 1.2,
      scrollTrigger: { trigger: '.eco__links', start: 'top 70%', toggleActions: 'play none none reverse' },
    });
    gsap.from('.eco__links circle', {
      scale: 0, transformOrigin: '50% 50%', stagger: 0.3, duration: 0.8, ease: 'back.out(3)',
      scrollTrigger: { trigger: '.eco__links', start: 'top 70%', toggleActions: 'play none none reverse' },
    });
  });
  $$('.eco__label').forEach((l) => reveal(l, { x: -20, y: 0 }));

  // --- 04 Experiência: plano fixo, a imagem recua --------------------------------
  mm.add(DESKTOP, () => {
    gsap.timeline({
      scrollTrigger: { trigger: '#experiencia', start: 'top top', end: '+=70%', pin: true, scrub: 0.8, anticipatePin: 1 },
    })
      .fromTo('.exp__hero', { scale: 1.35, filter: 'brightness(.55)' }, { scale: 1, filter: 'brightness(1)', ease: 'none' }, 0)
      .from('.exp__title .px:first-child', { xPercent: -8, ease: 'none' }, 0)
      .from('.exp__title .px:last-child', { xPercent: 12, ease: 'none' }, 0);
    gsap.from('.exp__fig2 img', {
      yPercent: 14, ease: 'none',
      scrollTrigger: { trigger: '.exp__fig2', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  mm.add('(max-width: 1179px)', () => {
    gsap.fromTo('.exp__hero', { scale: 1.25 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: '#experiencia', start: 'top bottom', end: 'top top', scrub: true },
    });
  });
  $$('.exp .fig').forEach((fig) => {
    gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 90%', toggleActions: 'play none none reverse' } })
      .from(fig, { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'expo.inOut' })
      .from($('img', fig), { scale: 1.3, duration: 1.8 }, 0);
  });
  gsap.from('.exp__rule', {
    scaleX: 0, transformOrigin: 'left', duration: 1,
    scrollTrigger: { trigger: '.exp__rule', start: 'top 85%', toggleActions: 'play none none reverse' },
  });
  reveal('.exp__copy > *', {}, '.exp__copy');

  // --- 05 Operação -----------------------------------------------------------
  const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
  const amount = $('.ops__amount');
  if (amount) {
    const v = { n: 0 };
    gsap.to(v, {
      n: 1284930, duration: 2.6, ease: 'power3.out',
      onUpdate: () => { amount.textContent = 'R$ ' + fmt(v.n); },
      scrollTrigger: { trigger: amount, start: 'top 85%', toggleActions: 'play none none reverse' },
    });
  }
  reveal('.ops__revenue .tags > *, .ops__revenue > .mo', { y: 16 }, '.ops__revenue');
  gsap.from('.chart__svg', {
    clipPath: 'inset(0 100% 0 0)', duration: 2.2, ease: 'power3.inOut',
    scrollTrigger: { trigger: '.chart', start: 'top 80%', toggleActions: 'play none none reverse' },
  });
  reveal('.feed', { y: 60 });
  gsap.from('.feed .txn', {
    x: 30, opacity: 0, stagger: 0.07, duration: 0.8, delay: 0.3,
    scrollTrigger: { trigger: '.feed', start: 'top 85%', toggleActions: 'play none none reverse' },
  });
  reveal('.donut', { y: 60 });
  gsap.from('.donut__svg path', {
    drawSVG: '0%', stagger: 0.25, duration: 1.4, ease: 'power3.inOut',
    scrollTrigger: { trigger: '.donut', start: 'top 85%', toggleActions: 'play none none reverse' },
  });
  $$('.stats dd').forEach((dd) => {
    const m = dd.textContent.match(/[\d.]+/);
    if (!m) return;
    const target = parseInt(m[0].replace(/\./g, ''), 10);
    const suffix = dd.textContent.slice(m.index + m[0].length);
    const v = { n: 0 };
    gsap.to(v, {
      n: target, duration: 2, ease: 'power3.out',
      onUpdate: () => { dd.textContent = fmt(v.n) + suffix; },
      scrollTrigger: { trigger: '.stats', start: 'top 90%', toggleActions: 'play none none reverse' },
    });
  });

  // Feed ao vivo: uma transação nova a cada ~2,4 s enquanto a seção está na tela
  const list = $('.feed__list');
  if (list) {
    const pool = [
      ['PDV 04', 'Bar central', '− R$ 36,00', 'OK'], ['Portão A', 'Pista · ingresso', 'Validado', 'OK'],
      ['Recarga', 'Pix', '+ R$ 100,00', 'OK'], ['PDV 11', 'Food truck', '− R$ 24,00', 'OK'],
      ['PDV 02', 'Bar pista', '− R$ 18,00', 'OK'], ['Portão C', 'Camarote', 'Validado', 'OK'],
      ['Recarga', 'Cartão', '+ R$ 50,00', 'OK'], ['PDV 07', 'Lounge', '− R$ 42,00', 'OK'],
      ['Portão B', 'Pista · ingresso', 'Já usado', 'NEG'],
    ];
    let clock = 1 * 3600 + 54 * 60 + 12, k = 0, timer = null;
    const hhmmss = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, '0')).join(':');
    const tick = () => {
      const [pdv, place, val, st] = pool[k++ % pool.length];
      clock += 2 + (k % 3);
      const li = document.createElement('li');
      li.className = 'txn mo txn--now txn--flash';
      const valCls = val.startsWith('+') ? 'r tx-green' : 'r';
      li.innerHTML = `<span>${hhmmss(clock)}</span><span>${pdv}</span><span>${place}</span><span class="${valCls}">${val}</span><span class="r ${st === 'OK' ? 'tx-green' : 'tx-red'}">${st}</span>`;
      $$('.txn--now', list).forEach((n) => n.classList.remove('txn--now'));
      list.prepend(li);
      gsap.fromTo(li, { height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }, {
        height: 'auto', opacity: 1, paddingTop: 11, paddingBottom: 11, duration: 0.6, ease: 'power3.out', clearProps: 'height,paddingTop,paddingBottom',
        onComplete: () => gsap.delayedCall(0.6, () => li.classList.remove('txn--flash')),
      });
      const items = $$('.txn', list);
      if (items.length > 7) items.slice(7).forEach((n) => n.remove());
    };
    ScrollTrigger.create({
      trigger: '.feed', start: 'top bottom', end: 'bottom top',
      onToggle: (self) => {
        clearInterval(timer);
        if (self.isActive) timer = setInterval(tick, 2400);
      },
    });
  }

  // --- 06 Contato ---------------------------------------------------------
  gsap.from('.contact__pulse polyline', {
    drawSVG: '0%', ease: 'none',
    scrollTrigger: { trigger: '#contato', start: 'top 60%', end: 'center 40%', scrub: 0.6 },
  });
  mm.add(DESKTOP, () => {
    gsap.fromTo('.contact__big', { scale: 0.82, transformOrigin: '0% 50%' }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: '#contato', start: 'top 80%', end: 'top 10%', scrub: 0.6 },
    });
  });
  reveal(['.contact__copy', '.contact__mail', '.contact__cta'], {}, '.contact__row');

  // CTAs magnéticos (mouse)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.cta').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.18);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  // --- Footer --------------------------------------------------------------
  gsap.from('.footer__ghost', {
    yPercent: 45, ease: 'none',
    scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
  });
  reveal('.footer__grid > *', { y: 30 }, '.footer__grid');

  // Recalcula depois que fontes e imagens assentarem
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

// SplitText mede as letras: espera as fontes (no máximo 1,5 s) antes de montar as cenas.
(function () {
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  let started = false;
  const go = () => { if (!started) { started = true; pulsoMotion(); } };
  fonts.then(go);
  setTimeout(go, 1500);
})();
