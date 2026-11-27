import Motion from '@/components/Motion';
import Nav from '@/components/Nav';
import JsonLd from '@/components/JsonLd';
import { Contato, Ecossistema, Experiencia, Footer, Hero, Manifesto, Operacao, Perguntas } from '@/components/Sections';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <JsonLd />
      <a className="skip mo" href="#topo">Pular para o conteúdo</a>

      {/* Preloader (só com movimento ativo) */}
      <div className="loader" aria-hidden="true" data-loader>
        <div className="loader__top mo"><span>[ Pulso® ]</span><span className="tx-gray">Sincronizando sistema</span></div>
        <div className="loader__count px" data-loader-count>000</div>
        <div className="loader__bar"><span data-loader-bar /></div>
        <div className="loader__bottom mo"><span className="tx-green">● 128 bpm</span><span className="tx-gray">Ingressos / Cashless / PDV</span></div>
      </div>

      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Ecossistema />
        <Experiencia />
        <Operacao />
        <Perguntas />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Motion />
    </>
  );
}
