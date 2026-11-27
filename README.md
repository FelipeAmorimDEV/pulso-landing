# Pulso — site

Landing page da Pulso em **Next.js 16 (App Router) + React 19 + TypeScript**, gerada como página estática.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Onde editar

- `lib/site.ts`: **tudo que é conteúdo**: SEO (título, descrição, palavras-chave), WhatsApp, prazo de resposta,
  dados de demonstração (evento, faturamento, feed de transações, estatísticas) e perguntas frequentes.
- `components/Sections.tsx`: marcação das seções (Hero, Manifesto, Ecossistema, Experiência, Operação, Perguntas, Contato, Footer).
- `components/Motion.tsx`: GSAP + ScrollTrigger + SplitText + DrawSVG + Lenis.
- `components/HeroGL.tsx`: cena Three.js do hero (carregada sob demanda).
- `app/styles/`: `styles.css` (tokens e layout), `motion.css` (camada cinematográfica), `extras.css` (FAQ, botão do WhatsApp, 404).

## SEO

- Metadata API (`app/layout.tsx`): title/description, canonical, Open Graph e Twitter (imagem 1200×630), robots, keywords.
- JSON-LD (`components/JsonLd.tsx`): Organization com ContactPoint do WhatsApp, WebSite, WebPage, Service e FAQPage.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, ícones (`app/icon.png`, `app/apple-icon.png`).
- Fontes via `next/font` (sem requisições ao Google no carregamento) e imagens via `next/image` (AVIF/WebP).

Defina o domínio de produção em `NEXT_PUBLIC_SITE_URL` (padrão: `https://pulso.cash`); ele é usado em canonical, OG, sitemap e JSON-LD.

## Contato

Todos os CTAs abrem o WhatsApp **+55 (87) 99658-0688** com uma mensagem pronta (`whatsappLink()` em `lib/site.ts`).

Com "reduzir movimento" ativado no sistema, todas as animações são desligadas.
