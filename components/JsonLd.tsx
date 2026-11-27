import { SITE_URL, WHATSAPP_NUMBER, faq, site, whatsappLink } from '@/lib/site';

export default function JsonLd() {
  const org = `${SITE_URL}/#organizacao`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: site.name,
        legalName: site.legalName,
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}/img/og-pulso-1200x630.jpg`,
        description: site.description,
        sameAs: [`https://www.instagram.com/${site.instagram}/`],
        address: { '@type': 'PostalAddress', addressLocality: site.region.city, addressRegion: site.region.state, addressCountry: site.region.country },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        contactPoint: [{
          '@type': 'ContactPoint',
          telephone: `+${WHATSAPP_NUMBER}`,
          contactType: 'sales',
          url: whatsappLink(),
          areaServed: 'BR',
          availableLanguage: ['Portuguese'],
        }],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#site`,
        url: SITE_URL,
        name: site.name,
        description: site.description,
        inLanguage: 'pt-BR',
        publisher: { '@id': org },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#pagina`,
        url: SITE_URL,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE_URL}/#site` },
        about: { '@id': org },
        primaryImageOfPage: `${SITE_URL}/img/og-pulso-1200x630.jpg`,
      },
      {
        '@type': 'Service',
        name: 'Tecnologia para eventos: ingressos, cashless NFC e PDV',
        serviceType: 'Plataforma de ingressos, pagamentos cashless e PDV para eventos',
        provider: { '@id': org },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Produtos Pulso',
          itemListElement: [
            ['Ingressos', 'Venda online, lotes e regras, e validação por QR code na portaria.'],
            ['Cashless', 'Pulseiras NFC, carteira digital e recarga via Pix ou cartão.'],
            ['PDV', 'Vendas, estornos e fechamento de caixa para bares e restaurantes do evento.'],
          ].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#perguntas`,
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
