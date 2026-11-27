// Pulso — interações mínimas: menu da navegação no mobile.
(function () {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Fechar' : 'Menu';
  };

  toggle.addEventListener('click', () => setOpen(!nav.hasAttribute('data-open')));
  nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.hasAttribute('data-open')) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1180px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();
