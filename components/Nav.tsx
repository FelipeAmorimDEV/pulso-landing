'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '@/lib/site';
import logo from '@/public/img/logo-pulso.png';

const links = [
  ['02', 'Manifesto', '#manifesto'],
  ['03', 'Ecossistema', '#ecossistema'],
  ['04', 'Experiência', '#experiencia'],
  ['05', 'Operação', '#operacao'],
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Scroll spy: marca o link da seção que cruza a linha de 40% da viewport.
  // Calculado por posição (não IntersectionObserver) para funcionar com os pins do ScrollTrigger.
  useEffect(() => {
    const ids = links.map(([, , href]) => href.slice(1));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) { current = id; break; }
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
    };
    const mq = window.matchMedia('(min-width: 1180px)');
    const onMq = (e: MediaQueryListEvent) => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  return (
    <header className="nav" data-nav data-open={open ? '' : undefined}>
      <div className="nav__in">
        <a className="nav__logo" href="#topo" aria-label="Pulso, início">
          <Image src={logo} alt="Pulso" width={78} height={26} priority style={{ width: 'auto' }} />
        </a>
        <button ref={toggle} className="nav__toggle mo" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav className="nav__links" id="nav-links" aria-label="Seções">
          {links.map(([n, label, href]) => (
            <a
              key={href}
              className="mo"
              href={href}
              aria-current={active === href.slice(1) ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="tx-gray">{n}</span>&nbsp;&nbsp;{label}
            </a>
          ))}
        </nav>
        <span className="nav__status mo tx-gray"><span className="dot" />Sistema online</span>
        <a className="nav__cta cta cta--tech mo" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-cta="whatsapp-nav">
          Fale no WhatsApp ↗
        </a>
      </div>
    </header>
  );
}
