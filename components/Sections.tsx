import Image from 'next/image';
import { Fragment } from 'react';
import { cv } from '@/lib/cv';
import { donutArc, transactionBars } from '@/lib/chart';
import { RESPONSE_TIME, WHATSAPP_DISPLAY, demoEvent, faq, feedInitial, site, whatsappLink } from '@/lib/site';
import HeroGL from './HeroGL';
import manifestoImg from '@/public/img/manifesto-publico.jpg';
import palcoImg from '@/public/img/experiencia-palco.jpg';
import nfcImg from '@/public/img/experiencia-nfc.jpg';
import barImg from '@/public/img/experiencia-bar.jpg';
import logo from '@/public/img/logo-pulso.png';

const PULSE_HERO =
  '0,81 29,80 58,81 86,90 115,17 144,150 173,56 202,78 230,81 259,81 288,77 317,80 346,78 374,90 403,17 432,150 461,56 490,78 518,80 547,79 576,79 605,82 634,79 662,79 691,90 720,17 749,150 778,56 806,79 835,78 864,79 893,78 922,81 950,78 979,90 1008,17 1037,150 1066,56 1094,82 1123,82 1152,77 1181,80 1210,79 1238,81 1267,90 1296,17 1325,150 1354,56 1382,80 1411,78 1440,79';
const PULSE_CONTACT =
  '0,40 18,40 36,41 54,45 72,11 90,72 108,29 126,41 144,40 162,40 180,41 198,40 216,39 234,45 252,11 270,72 288,29 306,41 324,40 342,39 360,40 378,39 396,40 414,45 432,11 450,72 468,29 486,39 504,40 522,41 540,41 558,41 576,41 594,45 612,11 630,72 648,29 666,41 684,40 702,40 720,41 738,40 756,39 774,45 792,11 810,72 828,29 846,39 864,41 882,41 900,41 918,40 936,41 954,45 972,11 990,72 1008,29 1026,40 1044,40 1062,41 1080,40 1098,41 1116,40 1134,45 1152,11 1170,72 1188,29 1206,41 1224,41 1242,39 1260,39 1278,41 1296,39 1314,45 1332,11 1350,72 1368,29 1386,40 1404,40 1422,40 1440,39';

const MARQUEE = 'Ninguém vai a um festival para ficar na fila';
const QR: [number, number][] = [
  [150, 70], [200, 70], [150, 80], [170, 80], [190, 80], [200, 80], [150, 90], [180, 90], [190, 90], [200, 90],
  [150, 100], [160, 100], [170, 100], [180, 100], [200, 100], [150, 110], [170, 110], [180, 110], [190, 110],
  [160, 120], [180, 120], [190, 120],
];
const MONO = { fontFamily: 'var(--f-mono)' };
const DISPLAY = { fontFamily: 'var(--f-display)' };
const brl = (n: number) => 'R$ ' + n.toLocaleString('pt-BR');

export function Hero() {
  return (
    <section id="topo" className="sec sec--dark hero" style={cv({ sh: 980 })} aria-label="Início">
      <HeroGL />
      <div className="wrap">
        <svg className="deco hero__rings" aria-hidden="true" viewBox="0 0 1100 1100" style={cv({ r: -640, y: -330, w: 1100, hh: 1100 })}>
          <g fill="none" stroke="currentColor" strokeWidth="1">
            {[90, 142, 194, 246, 298, 350, 402, 454, 506, 558].map((r, i) => (
              <circle key={r} cx="550" cy="550" r={r} opacity={(0.9 - i * 0.075).toFixed(2)} />
            ))}
          </g>
          <circle cx="550" cy="550" r="64" fill="currentColor" />
        </svg>

        <div className="ab hero__meta grid12" style={cv({ x: 64, y: 44, r: 64 })}>
          <span className="mo" style={{ gridColumn: '1/3' }}>[ Pulso® ]</span>
          <span className="mo tx-gray" style={{ gridColumn: '3/6' }}>Tecnologia para eventos ao vivo</span>
          <span className="mo tx-gray" style={{ gridColumn: '6/9' }}>Ingressos / Cashless NFC / PDV</span>
          <span className="mo tx-gray" style={{ gridColumn: '9/11' }}>Sertão PE, BR · 2026</span>
        </div>

        <h1 className="hero__title" aria-label="O futuro dos eventos começa aqui.">
          <span className="px ab" style={cv({ x: 52, y: 150, fs: 206 })}>O futuro</span>
          <span className="px ab hero__indent" style={cv({ x: 236, y: 322, fs: 206 })}>dos eventos</span>
          <span className="px ab tx-green" style={cv({ x: 36, y: 494, fs: 206 })}>começa aqui.</span>
        </h1>

        <svg className="deco hero__pulse" aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" style={cv({ x: 0, y: 690, w: 1440, hh: 160 })}>
          <polyline className="pulse-base" points={PULSE_HERO} />
          <polyline className="pulse-run" points={PULSE_HERO} />
        </svg>

        <div className="ab hero__lead" style={cv({ x: 954.67, r: 64, b: 116 })}>
          <p className="in">A tecnologia por trás dos grandes eventos. Ingresso, pagamento e operação num só pulso.</p>
          <div className="tags">
            {['Ingressos', 'Cashless', 'PDV', 'Gestão'].map((t) => <span key={t} className="mo tx-gray">→ {t}</span>)}
          </div>
        </div>

        <div className="ab hero__scroll" style={cv({ x: 64, b: 120 })} aria-hidden="true">
          <span className="hero__scroll-line" />
          <div className="stack-6"><span className="mo">Role ↓</span><span className="mo tx-gray">01 / 07</span></div>
        </div>

        <span className="ab hero__freq mo tx-green" style={cv({ r: 64, y: 330 })}>Freq. 128 bpm</span>
      </div>

      <div className="marquee" role="marquee" aria-label={MARQUEE}>
        <div className="marquee__track">
          {[0, 1].map((g) => (
            <div key={g} className="marquee__group" aria-hidden={g === 1 || undefined}>
              {Array.from({ length: 8 }, (_, i) => (
                <Fragment key={i}><span>{MARQUEE}</span><i>●</i></Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section id="manifesto" className="sec sec--paper manifesto" style={cv({ sh: 1320 })} aria-labelledby="manifesto-title">
      <div className="wrap">
        <div className="ab idx idx--dark" style={cv({ x: 64, y: 72, r: 64 })}>
          <span className="mo">02 · Manifesto</span><span className="mo tx-ink2">Pulso / Filosofia</span><span className="mo tx-ink2">p. 02</span>
        </div>

        <figure className="ab manifesto__fig" style={cv({ r: -60, y: 250, w: 620 })}>
          <Image src={manifestoImg} alt="Público com as mãos e celulares para cima sob feixes de luz verde em festival" sizes="(min-width: 1180px) 43vw, 100vw" style={cv({ hh: 830 })} />
        </figure>
        <span className="ab manifesto__cap mo tx-ink2" style={cv({ r: 64, y: 1092 })}>Fig. 01 · Pista principal, {demoEvent.photoTime}</span>

        <h2 id="manifesto-title" className="manifesto__title" aria-label="Ninguém vai a um festival para ficar na fila.">
          <span className="px ab blend" style={cv({ x: 52, y: 160, fs: 236 })}>Ninguém</span>
          <span className="px ab blend manifesto__small" style={cv({ x: 560, y: 352, fs: 120 })}>vai a um</span>
          <span className="px ab" style={cv({ x: 44, y: 500, fs: 236 })}><span className="hl">festival</span></span>
          <span className="px ab blend manifesto__small" style={cv({ x: 150, y: 740, fs: 120 })}>para ficar</span>
          <span className="px ab blend" style={cv({ x: 52, y: 860, fs: 236 })}>na fila.</span>
        </h2>
        <span className="ab strike" aria-hidden="true" style={cv({ x: 520, y: 945, w: 520, hh: 22 })} />

        <div className="ab manifesto__body" style={cv({ x: 64, y: 1130 })}>
          <p className="in">Tecnologia boa é a que some. Enquanto o público dança, a Pulso cuida do ingresso, do pagamento e do consumo. Quem organiza acompanha tudo ao vivo.</p>
          <div className="tags"><span className="mo">→ Entrada por QR</span><span className="mo">→ Pagamento na pulseira</span><span className="mo">→ Operação ao vivo</span></div>
        </div>
        <aside className="ab manifesto__note" style={cv({ x: 640, y: 1138 })}>
          <span className="mo tx-ink2">Nota do editor</span>
          <span className="in">A fila é o único momento do evento que ninguém quer lembrar.</span>
        </aside>
      </div>
    </section>
  );
}

function Ticket() {
  return (
    <svg aria-hidden="true" className="ticket" viewBox="0 0 230 300">
      <rect x="0" y="0" width="230" height="300" fill="#F2F0E9" />
      <circle cx="0" cy="200" r="12" fill="#121212" /><circle cx="230" cy="200" r="12" fill="#121212" />
      <line x1="18" y1="200" x2="212" y2="200" stroke="#0B0B0B" strokeDasharray="4 5" />
      <text x="18" y="34" style={MONO} fontSize="10" fill="#0B0B0B" letterSpacing="1">PULSO · INGRESSO</text>
      <text x="18" y="74" style={DISPLAY} fontWeight="700" fontSize="30" fill="#0B0B0B" letterSpacing="-1.5">PISTA</text>
      <text x="18" y="96" style={MONO} fontSize="10" fill="#555">{demoEvent.name.toUpperCase()}</text>
      <text x="18" y="112" style={MONO} fontSize="10" fill="#555">{demoEvent.ticketDate} · {demoEvent.ticketTime}</text>
      {QR.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" fill="#0B0B0B" />)}
      <text x="18" y="236" style={MONO} fontSize="10" fill="#0B0B0B">{demoEvent.ticketCode}</text>
      <rect x="18" y="250" width="194" height="30" fill="#B6F90A" />
      <text x="28" y="270" style={MONO} fontSize="11" fill="#0B0B0B" letterSpacing="1">VÁLIDO ✓</text>
    </svg>
  );
}

export function Ecossistema() {
  return (
    <section id="ecossistema" className="sec sec--dark eco" style={cv({ sh: 1560 })} aria-labelledby="eco-title">
      <div className="wrap">
        <div className="ab idx" style={cv({ x: 64, y: 72, r: 64 })}>
          <span className="mo">03 · Ecossistema</span><span className="mo tx-gray">3 produtos · 1 plataforma</span><span className="mo tx-gray">p. 03</span>
        </div>

        <h2 id="eco-title" className="eco__title" aria-label="Um sistema. Um evento. Tudo conectado.">
          <span className="px ab" style={cv({ x: 52, y: 150, fs: 128 })}>Um sistema.</span>
          <span className="px ab" style={cv({ x: 420, y: 262, fs: 128 })}>Um evento.</span>
          <span className="px ab ol" style={cv({ x: 150, y: 374, fs: 128 })}>Tudo conectado.</span>
        </h2>

        <svg className="deco eco__links" aria-hidden="true" viewBox="0 0 1440 1000" style={cv({ x: 0, y: 560, w: 1440, hh: 1000 })}>
          <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="6 6">
            <path d="M760 210 C 840 210, 840 300, 900 300" /><path d="M560 520 C 560 600, 520 620, 520 660" /><path d="M1000 860 C 1080 860, 1120 820, 1120 780" />
          </g>
          <g fill="currentColor"><circle cx="900" cy="300" r="6" /><circle cx="520" cy="660" r="6" /><circle cx="1120" cy="780" r="6" /></g>
        </svg>

        <article className="ab card card--dark" style={cv({ x: 64, y: 560, w: 700, hh: 520 })}>
          <span className="px deco ol card__ghost" aria-hidden="true" style={cv({ x: -14, y: -40, fs: 400 })}>01</span>
          <div className="ab card__body" style={cv({ x: 40, y: 40, w: 360 })}>
            <span className="mo tx-green">01 · Ingressos</span>
            <h3 className="px" style={cv({ fs: 84 })}>Ingressos</h3>
            <p className="in">Venda, emissão e validação. Do primeiro lote à leitura do QR na portaria.</p>
          </div>
          <ul className="ab list tx-gray" style={cv({ x: 40, r: 300, b: 36 })}>
            {['Venda online', 'Lotes e regras', 'App da portaria'].map((t) => (
              <li key={t} className="mo"><span>{t}</span><span aria-hidden="true">→</span></li>
            ))}
          </ul>
          <div className="ab card__ticket" style={cv({ r: 36, y: 190 })}><Ticket /></div>
        </article>
        <span className="ab eco__label mo tx-green" style={cv({ x: 780, y: 752 })}>◉ Mesma conta do cliente</span>

        <article className="ab card card--green" style={cv({ x: 880, y: 740, w: 620, hh: 560 })}>
          <span className="px deco card__ghost" aria-hidden="true" style={cv({ r: 60, b: -110, fs: 360 })}>02</span>
          <svg className="deco card__rings" aria-hidden="true" viewBox="0 0 220 220" style={cv({ r: 150, y: 170, w: 220, hh: 220 })}>
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="110" cy="110" r="30" /><circle cx="110" cy="110" r="55" opacity=".83" /><circle cx="110" cy="110" r="80" opacity=".67" /><circle cx="110" cy="110" r="105" opacity=".5" />
            </g>
            <rect x="92" y="96" width="36" height="28" rx="6" fill="currentColor" />
          </svg>
          <div className="ab card__body" style={cv({ x: 40, y: 40, w: 300 })}>
            <span className="mo">02 · Cashless</span>
            <h3 className="px" style={cv({ fs: 84 })}>Cashless</h3>
            <p className="in">Pulseiras NFC, carteiras digitais e recargas. Pagar vira um gesto.</p>
          </div>
          <ul className="ab list list--ink" style={cv({ x: 40, w: 300, b: 180 })}>
            {['Pulseira NFC', 'Recarga Pix', 'Saldo no app'].map((t) => (
              <li key={t} className="mo"><span>{t}</span><span aria-hidden="true">◉</span></li>
            ))}
          </ul>
        </article>
        <span className="ab eco__label mo tx-green" style={cv({ x: 300, y: 1180 })}>◉ Sync em tempo real</span>

        <article className="ab card card--paper" style={cv({ x: 300, y: 1220, w: 620, hh: 300 })}>
          <span className="px deco card__ghost card__ghost--ink" aria-hidden="true" style={cv({ r: -20, y: -30, fs: 300 })}>03</span>
          <div className="ab card__body card__body--tight" style={cv({ x: 40, y: 36, w: 300 })}>
            <span className="mo">03 · PDV</span>
            <h3 className="px" style={cv({ fs: 72 })}>PDV</h3>
            <p className="in">Vendas rápidas, pagamentos e controle operacional para bares, restaurantes e operações.</p>
          </div>
          <div className="ab tags mo card__tags" style={cv({ x: 40, b: 28 })}><span>Venda</span><span>Estorno</span><span>Fechamento de caixa</span></div>
        </article>
        <span className="ab eco__label mo tx-green" style={cv({ x: 1010, y: 1440 })}>◉ Um caixa, um relatório</span>
      </div>
    </section>
  );
}

export function Experiencia() {
  return (
    <section id="experiencia" className="sec sec--dark exp" style={cv({ sh: 1520 })} aria-labelledby="exp-title">
      <div className="wrap">
        <Image className="ab exp__hero" src={palcoImg} alt="Palco de festival com lasers verdes sobre o público" sizes="100vw" style={cv({ x: -1, y: 0, w: 1442, hh: 700 })} />
        <div className="deco exp__fade" aria-hidden="true" style={cv({ x: 0, r: 0, y: 420, hh: 280 })} />
        <div className="ab exp__idx" style={cv({ x: 64, y: 40, r: 64 })}><span className="mo">04 · Experiência</span><span className="mo tx-gray">Fig. 02 · Palco principal</span></div>

        <h2 id="exp-title" className="exp__title" aria-label="Menos fila. Mais festival.">
          <span className="px ab" style={cv({ x: 44, y: 520, fs: 250 })}>Menos fila.</span>
          <span className="px ab tx-green" style={cv({ x: 84, y: 730, fs: 178 })}>Mais festival.</span>
        </h2>

        <figure className="ab fig exp__fig1" style={cv({ x: 64, y: 980, w: 420 })}>
          <Image src={nfcImg} alt="Pulseira cashless encostando no leitor NFC aceso em verde" sizes="(min-width: 1180px) 30vw, 100vw" style={cv({ hh: 470 })} />
          <figcaption className="mo tx-gray"><span>Fig. 03 · Pagamento por aproximação</span><span>NFC</span></figcaption>
        </figure>
        <span className="ab exp__rule" aria-hidden="true" style={cv({ x: 484, y: 980, w: 56 })} />

        <div className="ab exp__copy" style={cv({ x: 540, y: 1010, w: 280 })}>
          <p className="px exp__quote" style={cv({ fs: 44 })}>Entrar, pagar e recarregar num gesto.</p>
          <p className="in">Sem dinheiro na mão, sem troco, sem voltar para o fim da fila. O público sente a diferença; o organizador vê os números.</p>
        </div>

        <figure className="ab fig exp__fig2" style={cv({ x: 870, y: 1040, w: 640 })}>
          <Image src={barImg} alt="Maquininha PDV com a tela acesa no balcão do bar do evento" sizes="(min-width: 1180px) 45vw, 100vw" style={cv({ hh: 400 })} />
          <figcaption className="mo tx-gray">Fig. 04 · Bar do palco, PDV 06</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Operacao() {
  const bars = transactionBars();
  const { drinks, food, other } = demoEvent.consumption;
  return (
    <section id="operacao" className="sec sec--dark sec--grid ops" style={cv({ sh: 1320 })} aria-labelledby="ops-title">
      <div className="wrap">
        <div className="ab idx" style={cv({ x: 64, y: 72, r: 64 })}>
          <span className="mo">05 · Tecnologia e controle</span><span className="mo tx-dim">Dados ilustrativos</span><span className="mo tx-gray">p. 05</span>
        </div>

        <h2 id="ops-title" className="ops__title" aria-label="Toda a operação. Em um só lugar.">
          <span className="px ab" style={cv({ x: 52, y: 150, fs: 150 })}>Toda a operação.</span>
          <span className="px ab tx-green ops__right" style={cv({ r: 52, y: 280, fs: 150 })}>Em um só lugar.</span>
        </h2>

        <div className="ab ops__revenue" style={cv({ x: 64, y: 500 })}>
          <span className="mo tx-green"><span className="dot dot--fast" />Faturamento ao vivo · {demoEvent.name}</span>
          <span className="ops__amount" data-amount={demoEvent.revenue}>{brl(demoEvent.revenue)}</span>
          <div className="tags tags--wide">
            {demoEvent.revenueSplit.map(([k, v]) => <span key={k} className="mo tx-gray">{k} {v}%</span>)}
          </div>
        </div>

        <figure className="ab chart" style={cv({ x: 64, y: 760, w: 820 })}>
          <figcaption className="chart__head">
            <span className="mo">Transações por minuto</span>
            <span className="mo tx-gray">Pico {demoEvent.peak.time} · {demoEvent.peak.perMinute}/min</span>
          </figcaption>
          <svg className="chart__svg" role="img" aria-label={`Transações por minuto entre 20:00 e 04:00, com pico às ${demoEvent.peak.time} de ${demoEvent.peak.perMinute} por minuto`} viewBox="0 0 820 220" preserveAspectRatio="none">
            {bars.map((b) => <rect key={b.x} x={b.x} y={b.y} width="6.5" height={b.h} style={cv({ d: b.d, dl: b.dl })} />)}
          </svg>
          <div className="chart__axis">
            {['20:00', '22:00', '00:00', '02:00', '04:00'].map((t) => <span key={t} className="mo tx-gray">{t}</span>)}
          </div>
        </figure>

        <div className="ab feed" style={cv({ x: 930, y: 470, w: 446 })}>
          <div className="feed__head"><span className="mo">Feed de transações</span><span className="mo tx-green">● Live</span></div>
          <div className="feed__scroll">
            <ol className="feed__list">
              {feedInitial.map((t, i) => (
                <li key={t.time} className={`txn mo${i === 0 ? ' txn--now' : ''}`}>
                  <span>{t.time}</span><span>{t.where}</span><span>{t.what}</span>
                  <span className={`r${t.value.startsWith('+') ? ' tx-green' : ''}`}>{t.value}</span>
                  <span className={`r ${t.status === 'OK' ? 'tx-green' : 'tx-red'}`}>{t.status}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="ab donut" style={cv({ x: 930, y: 860, w: 446 })}>
          <svg className="donut__svg" role="img" aria-label={`Consumo por categoria: bebidas ${drinks}%, comida ${food}%, outros ${other}%`} viewBox="0 0 200 200">
            <path d={donutArc(0, drinks / 100)} stroke="#0B0B0B" strokeWidth="22" fill="none" />
            <path d={donutArc(drinks / 100, (drinks + food) / 100)} stroke="#777777" strokeWidth="22" fill="none" />
            <path d={donutArc((drinks + food) / 100, 1)} stroke="#B6F90A" strokeWidth="22" fill="none" />
            <text x="100" y="96" textAnchor="middle" style={DISPLAY} fontWeight="700" fontSize="34" fill="#0B0B0B" letterSpacing="-1">{drinks}%</text>
            <text x="100" y="118" textAnchor="middle" style={MONO} fontSize="9" fill="#0B0B0B" letterSpacing="1">BEBIDAS</text>
          </svg>
          <div className="stack-12">
            <span className="mo">Consumo por categoria</span>
            <div className="mo stack-6"><span>■ Bebidas {drinks}%</span><span className="tx-ink2">■ Comida {food}%</span><span>□ Outros {other}%</span></div>
          </div>
        </div>

        <dl className="ab stats" style={cv({ x: 64, y: 1150, r: 64 })}>
          {demoEvent.stats.map((s) => (
            <div key={s.label}><dt className="mo tx-gray">{s.label}</dt><dd className={s.accent ? 'tx-green' : undefined}>{s.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Perguntas() {
  return (
    <section id="perguntas" className="sec sec--dark faq" aria-labelledby="faq-title">
      <div className="faq__wrap">
        <div className="idx"><span className="mo">06 · Perguntas frequentes</span><span className="mo tx-gray">Ingressos · Cashless · PDV</span><span className="mo tx-gray">p. 06</span></div>
        <div className="faq__grid">
          <h2 id="faq-title" className="px faq__title">Antes de<br /><span className="tx-green">começar.</span></h2>
          <div className="faq__list">
            {faq.map((item, i) => (
              <details key={item.q} className="faq__item" open={i === 0}>
                <summary><span className="mo tx-gray">{String(i + 1).padStart(2, '0')}</span><span className="faq__q">{item.q}</span><span className="faq__icon" aria-hidden="true">+</span></summary>
                <p className="in">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contato() {
  return (
    <section id="contato" className="sec sec--green contact" style={cv({ sh: 1060 })} aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ab idx idx--dark" style={cv({ x: 64, y: 72, r: 64 })}><span className="mo">07 · Contato</span><span className="mo">Vamos conversar</span><span className="mo">p. 07</span></div>

        <h2 id="contact-title" className="contact__title" aria-label="Seu evento pulsa com a gente.">
          <span className="px ab" style={cv({ x: 52, y: 150, fs: 180 })}>Seu evento</span>
          <span className="px ab contact__big" style={cv({ x: 240, y: 290, fs: 420, fsm: 300 })}>pulsa</span>
          <span className="px ab" style={cv({ x: 52, y: 640, fs: 180 })}>com a gente.</span>
        </h2>

        <svg className="deco contact__pulse" aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" style={cv({ x: 0, y: 600, w: 1440, hh: 80 })}>
          <polyline points={PULSE_CONTACT} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="ab contact__row grid12" style={cv({ x: 64, r: 64, y: 880 })}>
          <a className="cta cta--primary-ink contact__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-cta="whatsapp-contato">
            Falar no WhatsApp <span aria-hidden="true">→</span>
          </a>
          <p className="in contact__copy">Ingressos, cashless e PDV para o seu próximo evento. A gente responde em {RESPONSE_TIME}.</p>
          <a className="mo contact__mail" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sec sec--dark footer" style={cv({ sh: 520 })}>
      <div className="wrap">
        <div className="ab footer__grid grid12" style={cv({ x: 64, y: 64, r: 64 })}>
          <div className="footer__brand">
            <Image src={logo} alt="Pulso" width={102} height={34} style={{ width: 'auto' }} />
            <span className="in">A tecnologia por trás dos grandes eventos.</span>
          </div>
          <nav className="footer__col footer__col--prod" aria-label="Produto">
            <span className="mo tx-gray">Produto</span>
            {['Ingressos', 'Cashless', 'PDV', 'Recargas', 'Gestão'].map((t) => <a key={t} className="in" href="#ecossistema">{t}</a>)}
          </nav>
          <div className="footer__col footer__col--contact">
            <span className="mo tx-gray">Contato</span>
            <a className="footer__contact" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <span className="mo footer__contact-k">WhatsApp</span>
              <span className="in footer__contact-v">{WHATSAPP_DISPLAY}</span>
            </a>
            <a className="footer__contact" href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer">
              <span className="mo footer__contact-k">Instagram</span>
              <span className="in footer__contact-v">@{site.instagram}</span>
            </a>
            <div className="footer__contact">
              <span className="mo footer__contact-k">Base</span>
              <span className="in footer__contact-v footer__city"><i aria-hidden="true" />{site.region.city} ({site.region.state}), Brasil</span>
            </div>
          </div>
          <nav className="footer__col footer__col--idx" aria-label="Índice">
            <span className="mo tx-gray">Índice</span>
            {[['#topo', '01 · Início'], ['#manifesto', '02 · Manifesto'], ['#ecossistema', '03 · Ecossistema'], ['#experiencia', '04 · Experiência'], ['#operacao', '05 · Operação'], ['#perguntas', '06 · Perguntas']].map(([h, t]) => (
              <a key={h} className="mo" href={h}>{t}</a>
            ))}
          </nav>
        </div>
        <span className="px deco footer__ghost" aria-hidden="true" style={cv({ x: 30, b: -120, fs: 430 })}>Pulso</span>
        <div className="ab footer__base" style={cv({ x: 64, r: 64, b: 28 })}>
          <span className="mo tx-mute">© {year} Pulso. Todos os direitos reservados</span>
          <span className="mo tx-mute">Termos · Privacidade</span>
          <a className="mo tx-green" href="#topo">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
