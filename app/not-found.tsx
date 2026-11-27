import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="notfound">
      <span className="mo tx-gray">Erro 404</span>
      <h1 className="px">Fora do <span className="tx-green">pulso.</span></h1>
      <a className="cta cta--primary mo" href="/">Voltar ao início →</a>
    </main>
  );
}
